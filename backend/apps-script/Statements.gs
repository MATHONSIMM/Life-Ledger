/**
 * Life Ledger: reading bank statements.
 *
 * Handles the CSV exports of the South African banks (ABSA, Standard Bank, FNB, Capitec, TymeBank, Nedbank, Discovery)
 * and OFX / QFX files from any bank. The parser finds the columns itself, so a bank changing its layout rarely breaks
 * an import:
 *   - delimiter: comma, semicolon, tab or pipe
 *   - header row: found by its words (date, description, amount, debit, credit, balance); files with no header use
 *     the shape Date, Description, Amount, Balance (the layout of the old Excel reconciler)
 *   - dates: 20260131, 2026-01-31, 2026/01/31, 31/01/2026, 31-01-2026, 31 Jan 2026, 31 Jan 26, Jan 31, 2026
 *   - amounts: -1234.56, 1 234,56, R1,234.56, (123.45), 123.45-, 123.45 Cr / Dr, separate Debit and Credit columns
 * PDF statements are not read (most banks offer CSV or OFX downloads next to the PDF).
 */

const MONTHS3 = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, sept: 9, oct: 10, nov: 11, dec: 12 };

/** Parses a statement file. Returns { format, rows: [{ date, desc, amount, balance }], opening, closing, warnings }. */
function parseStatement_(text, fileName, account) {
  text = String(text || '').replace(/^﻿/, '');
  if (!text.trim()) throw userError_('The file is empty.');
  const isOfx = /\.(ofx|qfx)$/i.test(fileName || '') || /<OFX>|OFXHEADER/i.test(text.slice(0, 2000));
  const out = isOfx ? parseOfx_(text) : parseCsv_(text);
  if (account && account.AmountsAs === 'Money out is positive') out.rows.forEach(r => { r.amount = -r.amount; });
  out.rows = out.rows.filter(r => r.date && r.desc !== undefined && isFinite(r.amount) && r.amount !== 0);
  if (!out.rows.length) throw userError_('No transactions were found in ' + (fileName || 'the file') + '. Check that it is a CSV or OFX statement download.');
  out.rows.sort((a, b) => a.date.localeCompare(b.date) || a.i - b.i);
  const first = out.rows[0], last = out.rows[out.rows.length - 1];
  if (out.opening === undefined && first.balance !== '') out.opening = round2_(first.balance - first.amount);
  if (out.closing === undefined && last.balance !== '') out.closing = last.balance;
  out.from = first.date; out.to = last.date;
  return out;
}
function round2_(n) { return Math.round(n * 100) / 100; }

/* ---------------- CSV ---------------- */
function splitCsvLine_(line, d) {
  const out = []; let cur = '', q = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (q) { if (c === '"') { if (line[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += c; }
    else if (c === '"') q = true;
    else if (c === d) { out.push(cur.trim()); cur = ''; }
    else cur += c;
  }
  out.push(cur.trim());
  return out;
}
function detectDelimiter_(lines) {
  const cands = [',', ';', '\t', '|'];
  let best = ',', score = -1;
  cands.forEach(d => {
    const counts = lines.slice(0, 30).map(l => splitCsvLine_(l, d).length).filter(n => n > 1);
    if (!counts.length) return;
    const mode = counts.sort((a, b) => counts.filter(x => x === b).length - counts.filter(x => x === a).length)[0];
    const s = counts.filter(n => n === mode).length * Math.min(mode, 8);
    if (s > score) { score = s; best = d; }
  });
  return best;
}

/** 'YYYY-MM-DD' or '' */
function parseDate_(s) {
  s = String(s || '').trim().replace(/^'/, '');
  if (!s) return '';
  let m;
  const ok = (y, mo, d) => { y = Number(y); mo = Number(mo); d = Number(d); if (y < 100) y += 2000; if (!(mo >= 1 && mo <= 12 && d >= 1 && d <= 31 && y > 1990 && y < 2100)) return ''; return y + '-' + ('0' + mo).slice(-2) + '-' + ('0' + d).slice(-2); };
  if ((m = s.match(/^(\d{4})(\d{2})(\d{2})(\d{6})?(\.\d+)?(\[.*\])?$/))) return ok(m[1], m[2], m[3]);
  if ((m = s.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/))) return ok(m[1], m[2], m[3]);
  if ((m = s.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{2,4})/))) return ok(m[3], m[2], m[1]); // South African order: day first
  if ((m = s.match(/^(\d{1,2})[\s-]+([A-Za-z]{3,9})[\s-,]+(\d{2,4})/))) { const mo = MONTHS3[m[2].slice(0, 3).toLowerCase()]; return mo ? ok(m[3], mo, m[1]) : ''; }
  if ((m = s.match(/^([A-Za-z]{3,9})\s+(\d{1,2}),?\s+(\d{4})/))) { const mo = MONTHS3[m[1].slice(0, 3).toLowerCase()]; return mo ? ok(m[3], mo, m[2]) : ''; }
  return '';
}

/** Number or NaN. Understands spaces as thousands, comma decimals, R prefix, brackets, trailing minus and Cr/Dr. */
function parseAmount_(s) {
  let t = String(s === undefined || s === null ? '' : s).trim().replace(/^'/, '');
  if (!t) return NaN;
  let sign = 1;
  if (/\bDR\b\.?$/i.test(t)) { sign = -1; t = t.replace(/\s*DR\.?$/i, ''); }
  else if (/\bCR\b\.?$/i.test(t)) { t = t.replace(/\s*CR\.?$/i, ''); }
  if (/^\(.*\)$/.test(t)) { sign = -sign; t = t.slice(1, -1); }
  if (/-$/.test(t)) { sign = -sign; t = t.slice(0, -1); }
  t = t.replace(/^R\s*/i, '').replace(/^ZAR\s*/i, '').replace(/[\s ']/g, '');
  if (/^-/.test(t)) { sign = -sign; t = t.slice(1); }
  if (/^\+/.test(t)) t = t.slice(1);
  t = t.replace(/^R/i, '');
  if (/^\d{1,3}(\.\d{3})+,\d{1,2}$/.test(t)) t = t.replace(/\./g, '').replace(',', '.');      // 1.234,56
  else if (/^\d+,\d{1,2}$/.test(t)) t = t.replace(',', '.');                                     // 1234,56
  else t = t.replace(/,/g, '');                                                                  // 1,234.56
  if (!/^\d*\.?\d+$/.test(t)) return NaN;
  return round2_(sign * Number(t));
}

const COL_WORDS = {
  date: /^(transaction |trans\.? |posting |posted |value |txn )?date$|^date ?(posted|of transaction)?$|^datum$/i,
  desc: /description|narrative|details|transaction$|^reference$|payee|merchant|particulars|^memo$/i,
  amount: /^(transaction )?amount( ?\(?zar\)?| ?\(?r\)?)?$|^amt$|^value$/i,
  debit: /debit|money out|withdrawal|paid out/i,
  credit: /credit|money in|deposit|paid in/i,
  balance: /balance|^bal$/i,
};
function findHeader_(rows) {
  for (let i = 0; i < Math.min(rows.length, 40); i++) {
    const r = rows[i].map(c => String(c).toLowerCase().trim());
    const has = k => r.findIndex(c => c && COL_WORDS[k].test(c));
    const date = has('date');
    if (date === -1) continue;
    const amount = has('amount'), debit = r.findIndex(c => c && COL_WORDS.debit.test(c) && !/card/.test(c)), credit = r.findIndex(c => c && COL_WORDS.credit.test(c) && !/card/.test(c));
    if (amount === -1 && (debit === -1 || credit === -1)) continue;
    let desc = r.findIndex((c, j) => j !== date && c && COL_WORDS.desc.test(c));
    const desc2 = r.findIndex((c, j) => j !== desc && j !== date && /reference|description 2|details 2/.test(c));
    return { row: i, date, amount, debit: amount === -1 ? debit : -1, credit: amount === -1 ? credit : -1, desc, desc2, balance: has('balance') };
  }
  return null;
}
/** No header: guess the columns from the data (first date column, the longest text column, the last two numbers). */
function guessColumns_(rows) {
  const sample = rows.filter(r => r.length >= 3).slice(0, 40);
  if (!sample.length) return null;
  const n = Math.max.apply(null, sample.map(r => r.length));
  const score = (j, fn) => sample.filter(r => fn(r[j])).length;
  let date = -1;
  for (let j = 0; j < n; j++) if (score(j, v => parseDate_(v)) >= sample.length * 0.6) { date = j; break; }
  if (date === -1) return null;
  const nums = [];
  for (let j = 0; j < n; j++) if (j !== date && score(j, v => isFinite(parseAmount_(v))) >= sample.length * 0.6) nums.push(j);
  if (!nums.length) return null;
  let desc = -1, best = -1;
  for (let j = 0; j < n; j++) { if (j === date || nums.indexOf(j) !== -1) continue; const len = sample.reduce((s, r) => s + String(r[j] || '').length, 0); if (len > best) { best = len; desc = j; } }
  const amount = nums.length >= 2 ? nums[nums.length - 2] : nums[0];
  const balance = nums.length >= 2 ? nums[nums.length - 1] : -1;
  return { row: -1, date, amount, debit: -1, credit: -1, desc, desc2: -1, balance };
}
function parseCsv_(text) {
  const lines = text.split(/\r\n|\n|\r/).filter(l => l.trim());
  const d = detectDelimiter_(lines);
  const rows = lines.map(l => splitCsvLine_(l, d));
  const h = findHeader_(rows) || guessColumns_(rows);
  if (!h) throw userError_('Could not find the date and amount columns. Download the statement as CSV (or OFX) from your bank and try again.');
  const out = { format: (h.row === -1 ? 'CSV without headings' : 'CSV') + (d === ';' ? ' (semicolon)' : d === '\t' ? ' (tab)' : ''), rows: [], warnings: [] };
  let skipped = 0;
  rows.slice(h.row + 1).forEach((r, i) => {
    const date = parseDate_(r[h.date]);
    if (!date) { if (r.join('').trim()) skipped++; return; }
    let amount;
    if (h.amount !== -1) amount = parseAmount_(r[h.amount]);
    else { const dr = parseAmount_(r[h.debit]), cr = parseAmount_(r[h.credit]); amount = (isFinite(cr) ? Math.abs(cr) : 0) - (isFinite(dr) ? Math.abs(dr) : 0); }
    if (!isFinite(amount)) { skipped++; return; }
    let desc = String(h.desc !== -1 ? r[h.desc] || '' : '').trim();
    if (h.desc2 !== -1 && r[h.desc2] && String(r[h.desc2]).trim() !== desc) desc = (desc + ' ' + String(r[h.desc2]).trim()).trim();
    const bal = h.balance !== -1 ? parseAmount_(r[h.balance]) : NaN;
    out.rows.push({ i, date, desc: desc.replace(/\s+/g, ' ').slice(0, 300) || '(no description)', amount, balance: isFinite(bal) ? bal : '' });
  });
  if (skipped) out.warnings.push(skipped + ' line' + (skipped === 1 ? ' was' : 's were') + ' not transactions and were left out (titles, totals or blank amounts).');
  return out;
}

/* ---------------- OFX / QFX ---------------- */
function parseOfx_(text) {
  const tag = (block, t) => { const m = block.match(new RegExp('<' + t + '>([^<\\r\\n]*)', 'i')); return m ? m[1].trim() : ''; };
  const out = { format: 'OFX', rows: [], warnings: [] };
  const blocks = text.split(/<STMTTRN>/i).slice(1);
  blocks.forEach((b, i) => {
    b = b.split(/<\/STMTTRN>/i)[0];
    const date = parseDate_(tag(b, 'DTPOSTED'));
    const amount = parseAmount_(tag(b, 'TRNAMT'));
    const name = tag(b, 'NAME'), memo = tag(b, 'MEMO');
    const desc = (name && memo && memo !== name ? name + ' ' + memo : name || memo || '(no description)').replace(/&amp;/g, '&').replace(/\s+/g, ' ');
    out.rows.push({ i, date, desc: desc.slice(0, 300), amount, balance: '', fitid: tag(b, 'FITID') });
  });
  const lb = text.match(/<LEDGERBAL>[\s\S]*?<BALAMT>([^<\r\n]+)/i);
  if (lb && isFinite(parseAmount_(lb[1]))) out.closing = parseAmount_(lb[1]);
  if (out.closing !== undefined && out.rows.length) {
    // running balances backwards from the closing balance
    const sorted = out.rows.slice().sort((a, b) => a.date.localeCompare(b.date) || a.i - b.i);
    let bal = out.closing;
    for (let k = sorted.length - 1; k >= 0; k--) { sorted[k].balance = round2_(bal); bal = round2_(bal - sorted[k].amount); }
    out.opening = bal;
  }
  return out;
}

/** Cleaned text used to group the same shop or payee: "POS PURCHASE 1234 SHOPRITE BRAAMFONTEIN 12/01" → "SHOPRITE BRAAMFONTEIN". */
function merchantKey_(desc) {
  let s = plain_(desc).toUpperCase();
  s = s.replace(/\b(POS|CARD|PURCHASE|PURCH|DEBIT ORDER|DEBIT|CREDIT|PAYMENT|PMT|IMMEDIATE|IMDTE|DIGITAL|INETBNK|INTERNET|BANKING|TRF|TRANSFER|NOTIFIC\w*|SETTLEMENT|ACB|DEBICHECK|SYSTEM|ACCT|ACC|TO|FROM|REF|ZA|ZAF|RSA)\b/g, ' ');
  s = s.replace(/\*+/g, ' ').replace(/\d{2}[/.-]\d{2}([/.-]\d{2,4})?/g, ' ').replace(/\b\d+\b/g, ' ').replace(/[^A-Z&' ]/g, ' ').replace(/\s+/g, ' ').trim();
  return s.split(' ').filter(w => w.length > 1).slice(0, 3).join(' ') || plain_(desc).toUpperCase().slice(0, 20);
}
