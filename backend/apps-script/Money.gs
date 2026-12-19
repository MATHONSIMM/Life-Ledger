/**
 * Life Ledger: money. Importing statements, categorising, budgets, the month report, reconciling, insights,
 * forecast, debt payoff and net worth.
 *
 * Sign convention: every transaction Amount is signed from your point of view: money in is positive, money out is
 * negative. On a credit card, a purchase is negative and a payment to the card is positive; the account balance of a
 * card or loan is negative while you owe on it.
 *
 * Category kinds decide how money counts in the month:
 *   Income            counts as income
 *   Expense           counts as spending
 *   Savings           money put away (stokvel, Satrix, savings account)
 *   Debt repayment    loan and card instalments paid from your cheque account
 *   Transfer          moves between your own accounts (a card payment, moving to savings you track) and never counts,
 *                     so nothing is counted twice
 *   Ignore            left out of every total
 * This fixes the old workbook, which counted credit card payments and the card purchases both as spending.
 */

/* =====================================================================
 * Categorising
 * ===================================================================== */
let RULES_ = null;
function activeRules_() {
  if (RULES_ && RULES_.ver === TABLE_CACHE_) return RULES_.list;
  const cats = catMap_();
  const list = readTable_('Rules').filter(r => r.Status !== 'Off' && plain_(r.Keyword) && cats[r.CategoryID])
    .map(r => ({ id: r.RuleID, kw: plain_(r.Keyword).toUpperCase().trim(), match: r.Match || 'Contains', cat: r.CategoryID, acc: r.AccountID || '', dir: r.Direction || 'Any', pri: num_(r.Priority) }))
    .sort((a, b) => (b.pri - a.pri) || (b.kw.length - a.kw.length));
  RULES_ = { list, ver: TABLE_CACHE_ };
  return list;
}
function ruleMatches_(rule, descU, amount, accountId) {
  if (rule.acc && rule.acc !== accountId) return false;
  if (rule.dir === 'Money in' && amount < 0) return false;
  if (rule.dir === 'Money out' && amount > 0) return false;
  const kw = rule.kw;
  switch (rule.match) {
    case 'Exact': return descU.trim() === kw;
    case 'Starts with': return descU.indexOf(kw) === 0;
    case 'Whole word': return new RegExp('(^|[^A-Z0-9])' + kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^A-Z0-9])').test(descU);
    default: return descU.indexOf(kw) !== -1;
  }
}
/** First matching rule (highest priority, then the longest keyword). */
function categorise_(desc, amount, accountId) {
  const d = plain_(desc).toUpperCase();
  const rule = activeRules_().find(r => ruleMatches_(r, d, amount, accountId));
  return rule ? { CategoryID: rule.cat, RuleID: rule.id } : { CategoryID: '', RuleID: '' };
}
/** Short label shown next to a transaction (replaces the workbook's FLAG column). */
function flagFor_(t, cat, account) {
  const d = plain_(t.Description).toUpperCase();
  if (/DECLIN/.test(d)) return 'Declined';
  if (!cat) return 'Review';
  if (cat.Kind === 'Transfer') return account && DEBT_KINDS.indexOf(account.Type) !== -1 && num_(t.Amount) > 0 ? 'Card payment' : 'Transfer';
  if (cat.Kind === 'Income') return 'Income';
  if (cat.Flag) return cat.Flag;
  if (cat.Group === 'Bank charges') return 'Fee';
  return '';
}

/** Creates or reuses rules; returns the rule ID. */
function addRule_(keyword, categoryId, user, opts) {
  const kw = String(keyword || '').trim().toUpperCase();
  if (kw.length < 3) throw userError_('A rule needs at least 3 letters to look for.');
  const existing = readTable_('Rules').find(r => plain_(r.Keyword).toUpperCase() === kw && (r.AccountID || '') === ((opts && opts.accountId) || ''));
  const e = entity_('rules');
  if (existing) { writeCells_(e, existing.RuleID, { CategoryID: categoryId, Status: 'Active' }); return existing.RuleID; }
  const id = nextId_(e.prefix);
  withLock_(() => sheet_('Rules').appendRow(TABS.Rules.map(h => nz_(({ RuleID: id, Created: new Date(), Keyword: safe_(kw, 80), Match: (opts && opts.match) || 'Contains', CategoryID: categoryId,
    AccountID: (opts && opts.accountId) || '', Direction: (opts && opts.direction) || 'Any', Priority: 0, Hits: 0, Status: 'Active', Updated: new Date(), Demo: (opts && opts.demo) ? 'yes' : '' })[h]))));
  log_(user ? user.Email : 'system', 'rule_created', id, kw + ' → ' + plain_((catMap_()[categoryId] || {}).Name));
  return id;
}

/** Set a transaction's category; optionally always (adds a rule) and for the same payee everywhere. */
function setCategory_(b) {
  const user = requirePerm_(b.token, 'money.edit');
  const e = entity_('transactions');
  const tx = mustFind_(e, b.id);
  const cat = b.categoryId ? catMap_()[b.categoryId] : null;
  if (b.categoryId && !cat) throw userError_('That category no longer exists.');
  assertOpen_(tx.AccountID, period_(tx.Date));
  const ups = {};
  const acc = findRow_(entity_('accounts'), tx.AccountID);
  ups[tx.TxID] = { CategoryID: b.categoryId || '', Manual: b.categoryId ? 'yes' : '', RuleID: '', Flag: flagFor_(tx, cat, acc), Reviewed: 'yes' };
  let ruleId = '', similar = 0;
  if (b.always && b.categoryId) {
    ruleId = addRule_(b.keyword || merchantKey_(tx.Description), b.categoryId, user, { accountId: b.ruleAccountOnly ? tx.AccountID : '' });
    RULES_ = null;
  }
  if (b.similar && b.categoryId) {
    const key = merchantKey_(tx.Description);
    readTable_('Transactions').forEach(t => {
      if (t.TxID === tx.TxID || t.Manual === 'yes' && !b.overrideManual) return;
      if (merchantKey_(t.Description) !== key || isClosed_(t.AccountID, period_(t.Date))) return;
      const a = findRow_(entity_('accounts'), t.AccountID);
      ups[t.TxID] = { CategoryID: b.categoryId, RuleID: ruleId, Manual: ruleId ? '' : 'yes', Flag: flagFor_(t, cat, a) }; similar++;
    });
  }
  writeMany_(e, ups);
  log_(user.Email, 'transaction_categorised', tx.TxID, (cat ? plain_(cat.Name) : 'none') + (ruleId ? ' (rule ' + ruleId + ')' : '') + (similar ? ', ' + similar + ' similar' : ''));
  return { updated: 1 + similar, ruleId, record: view_('transactions', findRow_(e, tx.TxID), user) };
}

/** Bulk: set one category on many transactions. */
function bulkCategory_(b) {
  const user = requirePerm_(b.token, 'money.edit');
  const ids = (Array.isArray(b.ids) ? b.ids : []).map(String).slice(0, 500);
  if (!ids.length) throw userError_('Select transactions first.');
  const cat = b.categoryId ? catMap_()[b.categoryId] : null;
  if (b.categoryId && !cat) throw userError_('That category no longer exists.');
  const ups = {}; let skipped = 0;
  readTable_('Transactions').forEach(t => {
    if (ids.indexOf(String(t.TxID)) === -1) return;
    if (isClosed_(t.AccountID, period_(t.Date))) { skipped++; return; }
    ups[t.TxID] = { CategoryID: b.categoryId || '', Manual: b.categoryId ? 'yes' : '', RuleID: '', Flag: flagFor_(t, cat, findRow_(entity_('accounts'), t.AccountID)), Reviewed: 'yes' };
  });
  const n = writeMany_(entity_('transactions'), ups);
  log_(user.Email, 'transactions_categorised', n + ' transactions', cat ? plain_(cat.Name) : 'none');
  return { updated: n, skipped };
}

/** Runs the rules again on everything not set by hand (optionally one month). */
function recategorise_(b) {
  const user = requirePerm_(b.token, 'money.edit');
  RULES_ = null;
  const month = String(b.month || ''), cats = catMap_(), accs = {}; readTable_('Accounts').forEach(a => { accs[a.AccountID] = a; });
  const ups = {}, hits = {};
  readTable_('Transactions').forEach(t => {
    if (t.Manual === 'yes') return;
    if (month && period_(t.Date) !== month) return;
    if (isClosed_(t.AccountID, period_(t.Date))) return;
    const c = categorise_(t.Description, num_(t.Amount), t.AccountID);
    if (c.RuleID) hits[c.RuleID] = (hits[c.RuleID] || 0) + 1;
    const flag = flagFor_(t, cats[c.CategoryID], accs[t.AccountID]);
    if (c.CategoryID !== t.CategoryID || c.RuleID !== t.RuleID || flag !== t.Flag) ups[t.TxID] = { CategoryID: c.CategoryID, RuleID: c.RuleID, Flag: flag };
  });
  const n = writeMany_(entity_('transactions'), ups);
  updateRuleHits_(hits, !month);
  log_(user.Email, 'recategorised', month || 'all months', n + ' changed');
  return { changed: n, uncategorised: readTable_('Transactions').filter(t => !t.CategoryID && (!month || period_(t.Date) === month)).length };
}
function updateRuleHits_(hits, replace) {
  const ups = {}; const now = new Date();
  readTable_('Rules').forEach(r => { const h = hits[r.RuleID] || 0; if (replace || h) ups[r.RuleID] = { Hits: replace ? h : num_(r.Hits) + h, LastHit: h ? now : r.LastHit }; });
  writeMany_(entity_('rules'), ups);
}

/** Most frequent payees that have no category, with a suggested keyword: one click turns each into a rule. */
function ruleSuggestions_(user, limit) {
  const groups = {};
  readTable_('Transactions').filter(t => !t.CategoryID).forEach(t => {
    const k = merchantKey_(t.Description);
    const g = groups[k] || (groups[k] = { keyword: k, count: 0, total: 0, example: plain_(t.Description), last: '', ids: [], lines: [] });
    g.count++; g.total += num_(t.Amount); const d = ymd_(t.Date); if (d > g.last) g.last = d;
    g.ids.push(String(t.TxID)); if (g.lines.length < 5) g.lines.push({ id: String(t.TxID), date: d, desc: plain_(t.Description), amount: num_(t.Amount), account: t.AccountID });
  });
  return Object.keys(groups).map(k => Object.assign(groups[k], { total: round2_(groups[k].total), guess: guessCategory_(k, groups[k].total) }))
    .sort((a, b) => b.count - a.count || Math.abs(b.total) - Math.abs(a.total)).slice(0, limit || 12);
}
/** The mapping page: every unmapped payee group with its transactions, plus the groups already mapped by hand often. */
function unmapped_(b) {
  const user = requirePerm_(b.token, 'money.view');
  const groups = ruleSuggestions_(user, 1000);
  return { groups, count: groups.reduce((s, g) => s + g.count, 0), total: round2_(groups.reduce((s, g) => s + g.total, 0)), canEdit: can_(user, 'money.edit') };
}
/** Maps a whole payee group in one go; with remember, a rule is added so next month's statements map themselves. */
function mapGroup_(b) {
  const user = requirePerm_(b.token, 'money.edit');
  const cat = catMap_()[b.categoryId]; if (!cat) throw userError_('Choose a category.');
  const ids = (Array.isArray(b.ids) ? b.ids : []).map(String).slice(0, 2000);
  if (!ids.length) throw userError_('Nothing to map.');
  let ruleId = '';
  if (b.remember) { ruleId = addRule_(b.keyword, b.categoryId, user); RULES_ = null; }
  const accs = {}; readTable_('Accounts').forEach(a => { accs[a.AccountID] = a; });
  const ups = {}; let skipped = 0;
  readTable_('Transactions').forEach(t => {
    if (ids.indexOf(String(t.TxID)) === -1) return;
    if (isClosed_(t.AccountID, period_(t.Date))) { skipped++; return; }
    ups[t.TxID] = { CategoryID: b.categoryId, RuleID: ruleId, Manual: ruleId ? '' : 'yes', Flag: flagFor_(t, cat, accs[t.AccountID]), Reviewed: 'yes' };
  });
  const n = writeMany_(entity_('transactions'), ups);
  log_(user.Email, 'payee_mapped', ruleId || plain_(cat.Name), String(b.keyword).slice(0, 60) + ' → ' + plain_(cat.Name) + ' (' + n + ')');
  return { mapped: n, skipped, ruleId, left: readTable_('Transactions').filter(t => !t.CategoryID).length };
}
/** A first guess from common South African payees, only among categories that exist. */
const KNOWN_PAYEES = [
  [/SHOPRITE|CHECKERS|PICK N PAY|PNP|SPAR|WOOLWORTHS|USAVE|BOXER|FOOD LOVER|MAKRO|OK FOODS|CAMBRIDGE/, 'Groceries'],
  [/KFC|MCD|MCDONALD|NANDO|STEERS|DEBONAIRS|WIMPY|BURGER|ROMAN|HUNGRY LION|CHICKEN LICKEN|KING PIE|UBER EATS|MR D|STARBUCKS|VIDA/, 'Dining out'],
  [/UBER|BOLT|GAUTRAIN|TAXI|SHELL|ENGEN|SASOL|CALTEX|BP |TOTAL/, 'Transport'],
  [/VODACOM|MTN|CELL C|TELKOM|RAIN/, 'Phone and data'],
  [/NETFLIX|SHOWMAX|SPOTIFY|DSTV|YOUTUBE|APPLE|GOOGLE|MICROSOFT|OPENAI|ANTHROPIC|CANVA|QUILLBOT/, 'Subscriptions'],
  [/CLICKS|DIS-CHEM|DISCHEM|PHARM/, 'Health and pharmacy'],
  [/PREPAID ELEC|ELECTRICITY|ESKOM|CITY POWER|PREPAID/, 'Electricity'],
  [/FEE|CHARGE|COMMISSION/, 'Bank charges'],
  [/SALARY|PAYROLL/, 'Salary'],
  [/VIRGIN ACTIVE|PLANET FITNESS|GYM/, 'Gym'],
];
function guessCategory_(key, total) {
  const cats = readTable_('Categories').filter(c => c.Status !== 'Hidden');
  for (let i = 0; i < KNOWN_PAYEES.length; i++) if (KNOWN_PAYEES[i][0].test(key)) {
    const c = cats.find(x => plain_(x.Name).toLowerCase() === KNOWN_PAYEES[i][1].toLowerCase());
    if (c) return { id: c.CategoryID, name: plain_(c.Name) };
  }
  return null;
}
function createRules_(b) {
  const user = requirePerm_(b.token, 'money.edit');
  const list = (Array.isArray(b.rules) ? b.rules : []).slice(0, 50);
  if (!list.length) throw userError_('Nothing to add.');
  list.forEach(r => { if (!catMap_()[r.categoryId]) throw userError_('Choose a category for "' + String(r.keyword).slice(0, 40) + '".'); addRule_(r.keyword, r.categoryId, user); });
  RULES_ = null;
  const res = recategorise_({ token: b.token });
  return { added: list.length, changed: res.changed, uncategorised: res.uncategorised };
}

/** Earlier transactions from the same payee. */
function similarTransactions_(t, user) {
  const key = merchantKey_(t.Description);
  return readTable_('Transactions').filter(x => x.TxID !== t.TxID && merchantKey_(x.Description) === key).slice(-12).reverse().map(x => view_('transactions', x, user));
}

/* =====================================================================
 * Importing statements
 * ===================================================================== */
function txKey_(accountId, r) { return [accountId, r.date, r.amount.toFixed(2), plain_(r.desc).toUpperCase().replace(/\s+/g, ' ').trim(), r.balance === '' ? '' : Number(r.balance).toFixed(2)].join('|'); }

/** Reads a file without saving: what was found, which rows are new, how they will be categorised. */
function previewStatement_(b) {
  const user = requirePerm_(b.token, 'imports.run');
  const acc = mustFind_(entity_('accounts'), b.accountId);
  const text = statementText_(b);
  const p = parseStatement_(text, b.fileName, acc);
  const keys = existingKeys_(acc.AccountID);
  const cats = catMap_();
  const rows = p.rows.map(r => { const c = categorise_(r.desc, r.amount, acc.AccountID); const k = txKey_(acc.AccountID, r); return { date: r.date, desc: r.desc, amount: r.amount, balance: r.balance, duplicate: !!keys[k], closed: isClosed_(acc.AccountID, r.date.slice(0, 7)), category: c.CategoryID ? plain_(cats[c.CategoryID].Name) : '' }; });
  return { account: plain_(acc.Name), format: p.format, from: p.from, to: p.to, opening: nz_(p.opening), closing: nz_(p.closing), warnings: p.warnings,
    total: rows.length, fresh: rows.filter(r => !r.duplicate && !r.closed).length, duplicates: rows.filter(r => r.duplicate).length, closed: rows.filter(r => r.closed && !r.duplicate).length,
    uncategorised: rows.filter(r => !r.duplicate && !r.category).length, moneyIn: round2_(rows.filter(r => r.amount > 0).reduce((s, r) => s + r.amount, 0)),
    moneyOut: round2_(rows.filter(r => r.amount < 0).reduce((s, r) => s + r.amount, 0)), rows: rows.slice(0, 400) };
}
function statementText_(b) {
  if (typeof b.content === 'string' && b.content) { if (b.content.length > 3000000) throw userError_('That file is too large (3 MB of text at most).'); return b.content; }
  if (b.base64) {
    const name = String(b.fileName || '');
    if (!/\.(csv|txt|ofx|qfx|tsv)$/i.test(name)) throw userError_('Choose a CSV or OFX statement file. PDF statements cannot be read yet: download the CSV version from your bank.');
    const bytes = Utilities.base64Decode(String(b.base64));
    if (bytes.length > 3 * 1024 * 1024) throw userError_('That file is too large (3 MB at most).');
    return Utilities.newBlob(bytes).getDataAsString();
  }
  throw userError_('Choose a statement file.');
}
function existingKeys_(accountId) { const m = {}; readTable_('Transactions').forEach(t => { if (t.AccountID === accountId) m[plain_(t.Key)] = 1; }); return m; }

/** Imports one statement. Duplicates (already imported) and rows in closed months are skipped. */
function importStatement_(b) {
  const user = requirePerm_(b.token, 'imports.run');
  const acc = mustFind_(entity_('accounts'), b.accountId);
  if (acc.Status === 'Closed') throw userError_('This account is closed. Open it again to import.');
  const text = statementText_(b), name = String(b.fileName || 'statement.csv').slice(0, 120);
  const res = importText_(user, acc, text, name, 'Upload', '', false);
  if (res.added) { const saved = archiveUpload_(acc, name, text, res.to, res.from); if (saved) { writeCell_(entity_('imports'), res.importId, 'FileID', saved.id); res.savedAs = saved.path; } }
  return res;
}
function importText_(user, acc, text, fileName, source, fileId, demo) {
  const p = parseStatement_(text, fileName, acc);
  const keys = existingKeys_(acc.AccountID), cats = catMap_();
  const fresh = []; let dups = 0, closed = 0;
  p.rows.forEach(r => {
    const k = txKey_(acc.AccountID, r);
    if (keys[k]) { dups++; return; }
    if (isClosed_(acc.AccountID, r.date.slice(0, 7))) { closed++; return; }
    keys[k] = 1; fresh.push(Object.assign({ key: k }, r));
  });
  const impE = entity_('imports'), impId = nextId_(impE.prefix), now = new Date();
  const ids = nextIds_('TX-', fresh.length), hits = {};
  const rows = fresh.map((r, i) => {
    const c = categorise_(r.desc, r.amount, acc.AccountID); if (c.RuleID) hits[c.RuleID] = (hits[c.RuleID] || 0) + 1;
    const t = { TxID: ids[i], Created: now, AccountID: acc.AccountID, Date: r.date, Description: safe_(r.desc, 300), Amount: r.amount, Balance: r.balance, CategoryID: c.CategoryID,
      Merchant: safe_(titleCase_(merchantKey_(r.desc)), 80), ImportID: impId, Key: "'" + r.key, RuleID: c.RuleID, Manual: '', Reviewed: 'no', Updated: now, Demo: demo ? 'yes' : '' };
    t.Flag = flagFor_(t, cats[c.CategoryID], acc);
    return TABS.Transactions.map(h => nz_(t[h]));
  });
  withLock_(() => {
    if (rows.length) { const sh = sheet_('Transactions'); sh.getRange(sh.getLastRow() + 1, 1, rows.length, TABS.Transactions.length).setValues(rows); }
    sheet_('Imports').appendRow(TABS.Imports.map(h => nz_(({ ImportID: impId, Created: now, Source: source, FileName: safe_(fileName, 120), FileID: fileId, AccountID: acc.AccountID, Format: p.format,
      Rows: p.rows.length, Added: rows.length, Duplicates: dups, Skipped: closed, DateFrom: p.from, DateTo: p.to, OpeningBalance: nz_(p.opening), ClosingBalance: nz_(p.closing),
      Status: rows.length ? 'Imported' : 'Nothing new', Message: p.warnings.join(' '), By: user.Email, Demo: demo ? 'yes' : '' })[h])));
    if (p.closing !== undefined && p.closing !== '') sheet_('Balances').appendRow(TABS.Balances.map(h => nz_(({ BalanceID: 'BAL-I' + impId.slice(4), Created: now, AccountID: acc.AccountID, Date: p.to, Balance: p.closing, Source: 'Statement', Notes: 'From ' + safe_(fileName, 80), Demo: demo ? 'yes' : '' })[h])));
  });
  updateRuleHits_(hits, false);
  log_(user.Email, 'statement_imported', impId, plain_(acc.Name) + ': ' + rows.length + ' added, ' + dups + ' already there');
  return { importId: impId, account: plain_(acc.Name), added: rows.length, duplicates: dups, skippedClosed: closed, from: p.from, to: p.to, closing: nz_(p.closing), format: p.format, warnings: p.warnings,
    uncategorised: fresh.filter((r, i) => !rows[i][TABS.Transactions.indexOf('CategoryID')]).length };
}
function titleCase_(s) { return String(s || '').toLowerCase().replace(/\b[a-z]/g, c => c.toUpperCase()); }

/** Removes an import and every transaction it added (not allowed once a month it touches is closed). */
function undoImport_(b) {
  const user = requirePerm_(b.token, 'imports.run');
  const e = entity_('imports'), imp = mustFind_(e, b.id);
  if (imp.Status === 'Undone') throw userError_('This import was already undone.');
  const txs = readTable_('Transactions').filter(t => t.ImportID === imp.ImportID);
  if (txs.some(t => isClosed_(t.AccountID, period_(t.Date)))) throw userError_('A month in this import is closed. Reopen the month first.');
  withLock_(() => {
    deleteRowsWhere_(sheet_('Transactions'), r => r[TABS.Transactions.indexOf('ImportID')] === imp.ImportID);
    deleteRowsWhere_(sheet_('Balances'), r => r[0] === 'BAL-I' + String(imp.ImportID).slice(4));
  });
  writeCells_(e, imp.ImportID, { Status: 'Undone', Message: 'Undone ' + ymd_(new Date()) + ' (' + txs.length + ' removed)' });
  log_(user.Email, 'import_undone', imp.ImportID, txs.length + ' transactions removed');
  return { removed: txs.length };
}

/* =====================================================================
 * Accounts, balances, net worth
 * ===================================================================== */
function isDebt_(a) { return DEBT_KINDS.indexOf(a.Type) !== -1; }
/** Balance on a date: the latest statement/manual balance on or before it, plus transactions after that. */
function balanceAt_(a, date, txs, bals) {
  const d = date || ymd_(new Date());
  const mine = (bals || readTable_('Balances')).filter(x => x.AccountID === a.AccountID && ymd_(x.Date) <= d).sort((x, y) => ymd_(x.Date).localeCompare(ymd_(y.Date)));
  const anchor = mine.length ? mine[mine.length - 1] : null;
  let base = anchor ? num_(anchor.Balance) : num_(a.OpeningBalance), from = anchor ? ymd_(anchor.Date) : (a.OpeningDate ? ymd_(new Date(day_(a.OpeningDate) - 86400000)) : '');
  (txs || readTable_('Transactions')).forEach(t => { if (t.AccountID !== a.AccountID) return; const td = ymd_(t.Date); if (td > from && td <= d) base += num_(t.Amount); });
  return round2_(base);
}
function accountState_(a) {
  const txs = readTable_('Transactions').filter(t => t.AccountID === a.AccountID);
  const bal = balanceAt_(a, '', txs);
  const last = txs.reduce((m, t) => { const d = ymd_(t.Date); return d > m ? d : m; }, '');
  const lastImp = readTable_('Imports').filter(i => i.AccountID === a.AccountID && i.Status !== 'Undone').reduce((m, i) => { const d = ymd_(i.DateTo); return d > m ? d : m; }, '');
  const o = { Balance: bal, LastTransaction: last, LastStatement: lastImp, TxCount: txs.length, Owed: isDebt_(a) ? Math.max(0, -bal) : 0, IsDebt: isDebt_(a) };
  if (num_(a.CreditLimit)) { o.Available = round2_(num_(a.CreditLimit) + Math.min(0, bal)); o.Utilisation = Math.round(Math.max(0, -bal) / num_(a.CreditLimit) * 100); }
  return o;
}
function netWorthSeries_(months) {
  const accs = readTable_('Accounts').filter(a => a.IncludeInNetWorth !== 'no'), txs = readTable_('Transactions'), bals = readTable_('Balances');
  return months.map(k => {
    const end = monthEnd_(k);
    let assets = 0, debts = 0;
    accs.forEach(a => { if (a.OpeningDate && ymd_(a.OpeningDate) > end) return; const v = balanceAt_(a, end, txs, bals); if (v >= 0 && !isDebt_(a)) assets += v; else debts += Math.min(v, 0) + (isDebt_(a) && v > 0 ? v : 0); });
    return { month: k, assets: round2_(assets), debts: round2_(debts), net: round2_(assets + debts) };
  });
}

/* =====================================================================
 * The month: budget against actual
 * ===================================================================== */
/** Totals per category for one month (signed sums, as the bank shows them). */
function monthTotals_(month, txs) {
  const t = {}; (txs || readTable_('Transactions')).forEach(x => { if (period_(x.Date) !== month) return; const k = x.CategoryID || '_none'; t[k] = (t[k] || 0) + num_(x.Amount); });
  return t;
}
/** Budget per category for a month: a month's own budget line, otherwise the category's usual budget. */
/* =====================================================================
 * Monthly expenses: the bills you expect to pay (rent R3 350, phone R399 ...), typed in once.
 * They are the budget for their category; a one-month amount changes just that month.
 * ===================================================================== */
/** One month's changes: a = amount, d = day it is paid, p = marked paid on (date). Old rows hold a plain amount. */
function monthOv_(o, month) { const v = o[month]; return v === undefined ? {} : typeof v === 'object' && v ? v : { a: v }; }
function overrides_(x) { try { const o = JSON.parse(String(x.Overrides || '{}')); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } }
/** The expenses that apply in a month, with that month's amount. */
function expensesFor_(month) {
  return readTable_('Expenses').filter(x => x.Status !== 'Hidden').map(x => {
    const from = plain_(x.Month), once = x.Repeat === 'One month only';
    if (once ? from !== month : (from && from > month)) return null;
    const v = monthOv_(overrides_(x), month), amount = 'a' in v ? num_(v.a) : num_(x.Amount);
    return { x, amount, usual: num_(x.Amount), changed: 'a' in v && !once, day: Number(v.d || x.Day) || 0, dayChanged: !!v.d && Number(v.d) !== Number(x.Day), marked: v.p || '' };
  }).filter(Boolean);
}
function plannedFor_(month) { const m = {}; expensesFor_(month).forEach(e => { m[e.x.CategoryID] = (m[e.x.CategoryID] || 0) + e.amount; }); return m; }

function budgetsFor_(month) {
  const m = {}; readTable_('Categories').forEach(c => { if (num_(c.Budget)) m[c.CategoryID] = num_(c.Budget); });
  const pl = plannedFor_(month); Object.keys(pl).forEach(k => { m[k] = round2_(pl[k]); });
  readTable_('Budgets').forEach(b => { if (plain_(b.Month) === month) m[b.CategoryID] = num_(b.Amount); });
  return m;
}
/** How much of a category's signed total counts (income positive, spending positive). */
function used_(cat, signed) { return cat && cat.Kind === 'Income' ? signed : -signed; }

function monthSummary_(month, txs) {
  const cats = catMap_(), tot = monthTotals_(month, txs), bud = budgetsFor_(month);
  const s = { month, income: 0, expenses: 0, savings: 0, debt: 0, uncategorisedOut: 0, uncategorisedIn: 0, needs: 0, wants: 0, budgetIncome: 0, budgetOut: 0 };
  Object.keys(tot).forEach(id => {
    const c = cats[id], v = tot[id];
    if (!c) { if (v < 0) s.uncategorisedOut += -v; else s.uncategorisedIn += v; return; }
    if (c.Kind === 'Income') s.income += v;
    else if (c.Kind === 'Expense') { s.expenses += -v; if (c.Need === 'Want') s.wants += -v; else s.needs += -v; }
    else if (c.Kind === 'Savings') s.savings += -v;
    else if (c.Kind === 'Debt repayment') s.debt += -v;
  });
  Object.keys(bud).forEach(id => { const c = cats[id]; if (!c || c.Status === 'Hidden') return; if (c.Kind === 'Income') s.budgetIncome += bud[id]; else if (c.Kind !== 'Transfer' && c.Kind !== 'Ignore') s.budgetOut += bud[id]; });
  s.expenses += s.uncategorisedOut;
  s.outflow = s.expenses + s.savings + s.debt;
  s.left = s.income + s.uncategorisedIn - s.outflow;
  s.savingsRate = s.income > 0 ? Math.round(s.savings / s.income * 1000) / 10 : 0;
  Object.keys(s).forEach(k => { if (typeof s[k] === 'number') s[k] = round2_(s[k]); });
  return s;
}

/** The month report (budget against actual per category), fixed against the old workbook's copying bug. */
function monthReport_(b) {
  const user = requirePerm_(b.token, 'money.view');
  const month = /^\d{4}-\d{2}$/.test(String(b.month || '')) ? String(b.month) : latestMonth_();
  const txs = readTable_('Transactions'), cats = catMap_(), tot = monthTotals_(month, txs), bud = budgetsFor_(month);
  const prev = [1, 2, 3].map(n => monthTotals_(monthShift_(month, -n), txs));
  const lines = readTable_('Categories').filter(c => c.Kind !== 'Ignore' && c.Kind !== 'Transfer' && (c.Status !== 'Hidden' || tot[c.CategoryID]))
    .map(c => {
      const actual = round2_(used_(c, tot[c.CategoryID] || 0)), budget = bud[c.CategoryID] || 0;
      const avg3 = round2_(prev.reduce((s, p) => s + used_(c, p[c.CategoryID] || 0), 0) / 3);
      const count = txs.filter(t => t.CategoryID === c.CategoryID && period_(t.Date) === month).length;
      const diff = c.Kind === 'Income' ? round2_(actual - budget) : round2_(budget - actual);
      const status = !budget && !actual ? '' : c.Kind === 'Income' ? (actual >= budget ? 'Received' : 'Short') : !budget ? 'No budget' : actual > budget * 1.0001 ? 'Over' : actual >= budget * 0.9 ? 'Near limit' : 'Within';
      return { id: c.CategoryID, name: plain_(c.Name), group: c.Group, kind: c.Kind, need: c.Need, color: c.Color || '', budget, actual, diff, pct: budget ? Math.round(actual / budget * 100) : null, avg3, count, status, flag: c.Flag || '' };
    })
    .filter(l => l.budget || l.actual || l.avg3)
    .sort((x, y) => KINDS.indexOf(x.kind) - KINDS.indexOf(y.kind) || GROUPS.indexOf(x.group) - GROUPS.indexOf(y.group) || y.actual - x.actual);
  const uncOut = -Object.keys(tot).filter(k => !cats[k]).reduce((s, k) => s + Math.min(0, tot[k]), 0);
  const uncCount = txs.filter(t => !t.CategoryID && period_(t.Date) === month).length;
  const sum = monthSummary_(month, txs), prevSum = monthSummary_(monthShift_(month, -1), txs);
  const daily = {}; txs.forEach(t => { if (period_(t.Date) !== month) return; const c = cats[t.CategoryID]; if (c && c.Kind !== 'Expense') return; if (num_(t.Amount) < 0) { const d = ymd_(t.Date); daily[d] = (daily[d] || 0) - num_(t.Amount); } });
  const merchants = {}; txs.forEach(t => { if (period_(t.Date) !== month || num_(t.Amount) >= 0) return; const c = cats[t.CategoryID]; if (c && c.Kind !== 'Expense') return; const k = plain_(t.Merchant) || titleCase_(merchantKey_(t.Description)); merchants[k] = (merchants[k] || 0) - num_(t.Amount); });
  const closedAccs = readTable_('Reconciliations').filter(r => plain_(r.Month) === month && r.Status === 'Closed').map(r => r.AccountID);
  return { month, label: monthLabel_(month), summary: sum, previous: prevSum, lines, uncategorised: { amount: round2_(uncOut), count: uncCount },
    daily: Object.keys(daily).sort().map(d => ({ date: d, amount: round2_(daily[d]) })),
    merchants: Object.keys(merchants).map(k => ({ name: k, amount: round2_(merchants[k]) })).sort((a, b) => b.amount - a.amount).slice(0, 10),
    rule503020: { needs: sum.income ? Math.round(sum.needs / sum.income * 100) : 0, wants: sum.income ? Math.round(sum.wants / sum.income * 100) : 0, savings: sum.income ? Math.round((sum.savings + sum.debt) / sum.income * 100) : 0 },
    closedAccounts: closedAccs, months: dataMonths_(), canEdit: can_(user, 'money.edit') };
}
function dataMonths_() { const m = {}; readTable_('Transactions').forEach(t => { const k = period_(t.Date); if (k) m[k] = 1; }); m[period_(new Date())] = 1; return Object.keys(m).sort().reverse(); }
function latestMonth_() {
  const now = period_(new Date());
  const ms = dataMonths_().filter(k => k <= now);
  // the current month if it has transactions, otherwise the latest month that has some
  return readTable_('Transactions').some(t => period_(t.Date) === now) ? now : (ms.find(k => readTable_('Transactions').some(t => period_(t.Date) === k)) || now);
}

/** Budget editing: one call saves a month's budget lines (or the usual budgets on the categories). */
function saveBudgets_(b) {
  const user = requirePerm_(b.token, 'money.edit');
  const lines = Array.isArray(b.lines) ? b.lines : [];
  const month = String(b.month || '');
  if (month && !/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) throw userError_('Month looks like 2027-01.');
  const cats = catMap_();
  lines.forEach(l => { if (!cats[l.categoryId]) throw userError_('A category in the list no longer exists.'); const n = Number(l.amount); if (l.amount !== '' && l.amount !== null && !(isFinite(n) && n >= 0)) throw userError_('Budgets are amounts of 0 or more.'); });
  if (!month) {
    const ups = {}; lines.forEach(l => { ups[l.categoryId] = { Budget: l.amount === '' || l.amount === null ? '' : round2_(Number(l.amount)) }; });
    writeMany_(entity_('categories'), ups);
  } else {
    const existing = {}; readTable_('Budgets').forEach(x => { if (plain_(x.Month) === month) existing[x.CategoryID] = x; });
    const ups = {}, add = [], del = [];
    lines.forEach(l => {
      const ex = existing[l.categoryId];
      if (l.amount === '' || l.amount === null) { if (ex) del.push(ex.BudgetID); return; }
      if (ex) ups[ex.BudgetID] = { Amount: round2_(Number(l.amount)) }; else add.push(l);
    });
    writeMany_(entity_('budgets'), ups);
    const ids = nextIds_('BUD-', add.length), now = new Date();
    withLock_(() => {
      if (add.length) { const sh = sheet_('Budgets'); sh.getRange(sh.getLastRow() + 1, 1, add.length, TABS.Budgets.length).setValues(add.map((l, i) => TABS.Budgets.map(h => nz_(({ BudgetID: ids[i], Created: now, Month: "'" + month, CategoryID: l.categoryId, Amount: round2_(Number(l.amount)), Updated: now })[h])))); }
      if (del.length) deleteRowsWhere_(sheet_('Budgets'), r => del.indexOf(r[0]) !== -1);
    });
  }
  log_(user.Email, 'budgets_saved', month || 'usual budgets', lines.length + ' lines');
  return { saved: lines.length };
}
/** Budget lines for editing: usual budget, this month's, last 3 months' average. */
function budgetSheet_(b) {
  requirePerm_(b.token, 'money.view');
  const month = /^\d{4}-\d{2}$/.test(String(b.month || '')) ? String(b.month) : period_(new Date());
  const own = {}; readTable_('Budgets').forEach(x => { if (plain_(x.Month) === month) own[x.CategoryID] = num_(x.Amount); });
  const txs = readTable_('Transactions'), prev = [1, 2, 3].map(n => monthTotals_(monthShift_(month, -n), txs));
  const lines = readTable_('Categories').filter(c => c.Status !== 'Hidden' && c.Kind !== 'Transfer' && c.Kind !== 'Ignore')
    .sort((x, y) => KINDS.indexOf(x.Kind) - KINDS.indexOf(y.Kind) || GROUPS.indexOf(x.Group) - GROUPS.indexOf(y.Group) || (num_(x.Order) - num_(y.Order)))
    .map(c => ({ id: c.CategoryID, name: plain_(c.Name), group: c.Group, kind: c.Kind, usual: c.Budget === '' ? '' : num_(c.Budget), month: c.CategoryID in own ? own[c.CategoryID] : '',
      avg3: round2_(prev.reduce((s, p) => s + used_(c, p[c.CategoryID] || 0), 0) / Math.max(1, prev.filter(p => Object.keys(p).length).length)) }));
  const pl = plannedFor_(month); lines.forEach(l => { l.planned = l.id in pl ? round2_(pl[l.id]) : ''; });
  return { month, lines };
}

/** The Monthly expenses page: each expense this month, what was paid, and planned against actual per category. */
function expensePlan_(b) {
  const user = requirePerm_(b.token, 'money.view');
  const month = /^\d{4}-\d{2}$/.test(String(b.month || '')) ? String(b.month) : period_(new Date());
  const txs = readTable_('Transactions'), cats = catMap_(), inMonth = txs.filter(t => period_(t.Date) === month);
  const list = expensesFor_(month), perCat = {}; list.forEach(e => { perCat[e.x.CategoryID] = (perCat[e.x.CategoryID] || 0) + (plain_(e.x.Match) ? 0 : 1); });
  const now = period_(new Date()), today = new Date().getDate();
  const items = list.map(e => {
    const x = e.x, c = cats[x.CategoryID], kw = plain_(x.Match).toUpperCase();
    let paid = null, paidOn = '';
    if (kw || perCat[x.CategoryID] === 1) {
      const hits = inMonth.filter(t => t.CategoryID === x.CategoryID && (!kw || String(t.Description).toUpperCase().indexOf(kw) !== -1));
      paid = round2_(hits.reduce((s, t) => s + used_(c, num_(t.Amount)), 0)); hits.forEach(t => { const d = ymd_(t.Date); if (d > paidOn) paidOn = d; });
    }
    const day = e.day, a = e.amount, pd = day ? cycleDate_(month, day) : '', todayS = ymd_(new Date());
    if (e.marked && !(paid >= a * 0.98)) { paid = paid > 0 ? paid : a; paidOn = paidOn || e.marked; }
    const status = e.marked && paid <= a * 1.02 ? 'Paid' : paid === null ? 'See category' : a && paid > a * 1.02 ? 'Over' : a && paid >= a * 0.98 ? 'Paid' : paid > 0 ? 'Part paid' : !a ? 'Skipped' : month < now || (month === now && pd && pd < todayS) ? 'Not paid yet' : 'Due';
    return { id: x.ExpenseID, name: plain_(x.Name), categoryId: x.CategoryID, category: c ? plain_(c.Name) : '', group: c ? c.Group : '', kind: c ? c.Kind : '', amount: round2_(a), usual: round2_(e.usual), changed: e.changed,
      repeat: x.Repeat || 'Every month', from: plain_(x.Month), day: day || '', usualDay: Number(x.Day) || '', dayChanged: e.dayChanged, payDate: day ? cycleDate_(month, day) : '', marked: e.marked, accountId: x.AccountID || '', match: plain_(x.Match), notes: plain_(x.Notes), paid, paidOn, status };
  }).sort((p, q) => String(p.payDate || '9').localeCompare(String(q.payDate || '9')) || q.amount - p.amount);
  const bud = budgetsFor_(month), tot = monthTotals_(month, txs), prev = [1, 2, 3].map(n => monthTotals_(monthShift_(month, -n), txs)), planned = plannedFor_(month);
  const lines = readTable_('Categories').filter(c => c.Kind !== 'Transfer' && c.Kind !== 'Ignore').map(c => {
    const id = c.CategoryID, budget = round2_(bud[id] || 0), actual = round2_(used_(c, tot[id] || 0));
    const used = prev.filter(p => Object.keys(p).length), avg3 = used.length ? round2_(used.reduce((s, p) => s + used_(c, p[id] || 0), 0) / used.length) : 0;
    return { id, name: plain_(c.Name), kind: c.Kind, group: c.Group, budget, fromExpenses: id in planned, actual, diff: c.Kind === 'Income' ? round2_(actual - budget) : round2_(budget - actual), avg3, avgMonths: used.length };
  }).filter(l => l.budget || l.actual || l.avg3).sort((p, q) => KINDS.indexOf(p.kind) - KINDS.indexOf(q.kind) || q.budget - p.budget || q.actual - p.actual);
  const sum = (f, k) => round2_(lines.filter(f).reduce((s, l) => s + l[k], 0));
  const out = l => l.kind !== 'Income', inc = l => l.kind === 'Income';
  return { month, label: monthLabel_(month), range: monthRange_(month), start: monthStart_(month), end: monthEnd_(month), items, lines, suggestions: month >= now ? regularPayments_(txs, cats, list) : [],
    totals: { planned: round2_(items.reduce((s, i) => s + i.amount, 0)), paid: round2_(items.reduce((s, i) => s + (i.paid || 0), 0)),
      budgetOut: sum(out, 'budget'), actualOut: sum(out, 'actual'), avgOut: sum(out, 'avg3'), budgetIn: sum(inc, 'budget'), actualIn: sum(inc, 'actual'), avgIn: sum(inc, 'avg3') },
    canEdit: can_(user, 'money.edit') };
}
/** Payments that came off every month for the last 3-4 months at about the same amount, and are not in the list yet. */
function regularPayments_(txs, cats, list) {
  const months = monthKeys_(4, latestMonth_()), g = {}, have = {}, kws = list.map(e => plain_(e.x.Match).toUpperCase()).filter(Boolean);
  list.forEach(e => { have[e.x.CategoryID] = 1; });
  txs.forEach(t => {
    const m = period_(t.Date); if (months.indexOf(m) === -1 || num_(t.Amount) >= 0) return;
    const c = cats[t.CategoryID]; if (!c || ['Expense', 'Debt repayment', 'Savings'].indexOf(c.Kind) === -1 || have[c.CategoryID]) return;
    const key = merchantKey_(t.Description); if (!key || kws.some(k => key.indexOf(k) !== -1 || k.indexOf(key) !== -1)) return;
    const x = g[key] || (g[key] = { key, cat: c, months: {}, last: '', amount: 0 });
    x.months[m] = (x.months[m] || 0) + Math.abs(num_(t.Amount)); const d = ymd_(t.Date); if (d > x.last) { x.last = d; x.amount = Math.abs(num_(t.Amount)); }
  });
  return Object.keys(g).map(k => g[k]).filter(x => {
    const v = Object.keys(x.months).map(m => x.months[m]); if (v.length < 3) return false;
    const avg = v.reduce((a, b) => a + b, 0) / v.length; return avg >= 20 && v.every(n => Math.abs(n - avg) <= Math.max(30, avg * 0.2));
  }).sort((p, q) => q.amount - p.amount).slice(0, 8)
    .map(x => ({ name: titleCase_(x.key), keyword: x.key, categoryId: x.cat.CategoryID, category: plain_(x.cat.Name), amount: round2_(x.amount), day: Number(x.last.slice(8, 10)) || '' }));
}
/** Change one month only: amount (blank = usual), pay date (blank = usual day), or mark it paid (blank = not marked). */
function setExpenseMonth_(b) {
  const user = requirePerm_(b.token, 'money.edit');
  const x = mustFind_(entity_('expenses'), b.id), month = String(b.month || '');
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) throw userError_('Month looks like 2027-01.');
  const o = overrides_(x), v = Object.assign({}, monthOv_(o, month)), once = x.Repeat === 'One month only';
  const blank = z => z === '' || z === null;
  if ('amount' in b) {
    if (blank(b.amount)) delete v.a;
    else { const n = Number(String(b.amount).replace(/[\s,R]/g, '')); if (!isFinite(n) || n < 0) throw userError_('Amounts are 0 or more.'); if (once) writeCell_(entity_('expenses'), x.ExpenseID, 'Amount', round2_(n)); else v.a = round2_(n); }
  }
  if ('date' in b) {
    if (blank(b.date)) delete v.d;
    else { const m = /^(\d{4}-\d{2})-(\d{2})$/.exec(String(b.date)); if (!m || period_(b.date) !== month) throw userError_('Choose a date from ' + (monthRange_(month) || monthLabel_(month)) + '.'); if (once || !num_(x.Day)) { writeCell_(entity_('expenses'), x.ExpenseID, 'Day', Number(m[2])); delete v.d; } else if (Number(m[2]) === Number(x.Day)) delete v.d; else v.d = Number(m[2]); }
  }
  if ('paid' in b) {
    if (blank(b.paid)) delete v.p;
    else { if (!/^\d{4}-\d{2}-\d{2}$/.test(String(b.paid))) throw userError_('Paid on needs a date.'); v.p = String(b.paid); }
  }
  if (Object.keys(v).length) o[month] = v; else delete o[month];
  const keep = Object.keys(o).sort().slice(-36), clean = {}; keep.forEach(k => { clean[k] = o[k]; });
  writeCell_(entity_('expenses'), x.ExpenseID, 'Overrides', JSON.stringify(clean));
  log_(user.Email, 'expense_month_set', x.ExpenseID, month + ' ' + JSON.stringify(v));
  return { ok: true };
}
Object.assign(ACTIONS, { expensePlan: expensePlan_, setExpenseMonth: setExpenseMonth_ });

/* =====================================================================
 * Reconcile and close a month
 * ===================================================================== */
function isClosed_(accountId, month) { return readTable_('Reconciliations').some(r => r.AccountID === accountId && plain_(r.Month) === month && r.Status === 'Closed'); }
function assertOpen_(accountId, month) { if (isClosed_(accountId, month)) throw userError_(monthLabel_(month) + ' is closed for this account. Reopen it on the Reconcile page to change it.'); }

/** Per account for one month: statement opening and closing (from imports or typed in) against the transactions. */
function reconcileState_(b) {
  const user = requirePerm_(b.token, 'money.view');
  const month = /^\d{4}-\d{2}$/.test(String(b.month || '')) ? String(b.month) : latestMonth_();
  const txs = readTable_('Transactions'), imps = readTable_('Imports').filter(i => i.Status !== 'Undone'), recs = readTable_('Reconciliations');
  const accounts = readTable_('Accounts').filter(a => a.Status !== 'Closed').map(a => {
    const mt = txs.filter(t => t.AccountID === a.AccountID && period_(t.Date) === month).sort((x, y) => ymd_(x.Date).localeCompare(ymd_(y.Date)) || String(x.TxID).localeCompare(String(y.TxID), undefined, { numeric: true }));
    const rec = recs.find(r => r.AccountID === a.AccountID && plain_(r.Month) === month);
    const sum = round2_(mt.reduce((s, t) => s + num_(t.Amount), 0));
    const withBal = mt.filter(t => t.Balance !== '' && t.Balance !== null && t.Balance !== undefined);
    let open = rec && rec.StatementOpening !== '' ? num_(rec.StatementOpening) : withBal.length ? round2_(num_(withBal[0].Balance) - num_(withBal[0].Amount) - mt.slice(0, mt.indexOf(withBal[0])).reduce((s, t) => s + num_(t.Amount), 0)) : null;
    let close = rec && rec.StatementClosing !== '' ? num_(rec.StatementClosing) : withBal.length ? round2_(num_(withBal[withBal.length - 1].Balance) + mt.slice(mt.indexOf(withBal[withBal.length - 1]) + 1).reduce((s, t) => s + num_(t.Amount), 0)) : null;
    if (open === null) open = balanceAt_(a, ymd_(new Date(day_(monthStart_(month)) - 86400000)), txs);
    const computed = round2_(open + sum);
    const diff = close === null ? null : round2_(close - computed);
    // gaps: a running balance that jumps means a missing or doubled line
    const gaps = []; let prevBal = null;
    mt.forEach(t => { if (t.Balance === '' || t.Balance === undefined) { prevBal = null; return; } const bal = num_(t.Balance); if (prevBal !== null && Math.abs(prevBal + num_(t.Amount) - bal) > 0.009) gaps.push({ date: ymd_(t.Date), desc: plain_(t.Description), expected: round2_(prevBal + num_(t.Amount)), shown: bal }); prevBal = bal; });
    return { accountId: a.AccountID, name: plain_(a.Name), color: a.Color || '', count: mt.length, moneyIn: round2_(mt.filter(t => num_(t.Amount) > 0).reduce((s, t) => s + num_(t.Amount), 0)),
      moneyOut: round2_(mt.filter(t => num_(t.Amount) < 0).reduce((s, t) => s + num_(t.Amount), 0)), opening: open, closing: close, computed, difference: diff,
      status: rec && rec.Status === 'Closed' ? 'Closed' : diff === null ? (mt.length ? 'No statement balance' : 'No transactions') : Math.abs(diff) < 0.01 ? 'Balanced' : 'Difference',
      recId: rec ? rec.RecID : '', closedBy: rec && rec.ClosedBy || '', closedAt: rec ? iso_(rec.ClosedAt) : '', notes: rec ? plain_(rec.Notes) : '', gaps: gaps.slice(0, 10),
      imports: imps.filter(i => i.AccountID === a.AccountID && (period_(i.DateFrom) <= month && period_(i.DateTo) >= month)).map(i => ({ id: i.ImportID, file: plain_(i.FileName), added: num_(i.Added) })),
      uncategorised: mt.filter(t => !t.CategoryID).length };
  });
  return { month, label: monthLabel_(month), accounts, months: dataMonths_(), canClose: can_(user, 'money.reconcile') };
}
function saveReconciliation_(b, status) {
  const user = requirePerm_(b.token, 'money.reconcile');
  const month = String(b.month || ''); if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) throw userError_('Choose a month.');
  const acc = mustFind_(entity_('accounts'), b.accountId);
  const e = entity_('reconciliations');
  let rec = readTable_('Reconciliations').find(r => r.AccountID === acc.AccountID && plain_(r.Month) === month);
  const fields = {};
  ['opening', 'closing'].forEach(k => { if (b[k] !== undefined) { const v = b[k] === '' || b[k] === null ? '' : parseAmount_(b[k]); if (v !== '' && !isFinite(v)) throw userError_('Statement balances are amounts.'); fields[k === 'opening' ? 'StatementOpening' : 'StatementClosing'] = v; } });
  if (b.notes !== undefined) fields.Notes = safe_(b.notes, 1000);
  if (!rec) {
    const id = nextId_(e.prefix), now = new Date();
    withLock_(() => sheet_('Reconciliations').appendRow(TABS.Reconciliations.map(h => nz_(Object.assign({ RecID: id, Created: now, AccountID: acc.AccountID, Month: "'" + month, Status: 'Open', Updated: now }, fields)[h]))));
    rec = findRow_(e, id);
  } else if (Object.keys(fields).length) { if (rec.Status === 'Closed') throw userError_('Reopen the month to change it.'); writeCells_(e, rec.RecID, fields); }
  const st = reconcileState_({ token: b.token, month }).accounts.find(a => a.accountId === acc.AccountID);
  const upd = { ComputedClosing: st.computed, Difference: st.difference === null ? '' : st.difference };
  if (status === 'Closed') {
    if (st.difference !== null && Math.abs(st.difference) >= 0.01 && !b.acceptDifference) throw userError_('There is a difference of ' + zar_(st.difference) + '. Find it first, or tick "Close with this difference" and add a note.');
    if (st.difference !== null && Math.abs(st.difference) >= 0.01 && !String(b.notes || plain_(rec.Notes)).trim()) throw userError_('Add a note explaining the difference before closing.');
    Object.assign(upd, { Status: 'Closed', ClosedBy: user.Email, ClosedAt: new Date() });
  } else if (status === 'Open') Object.assign(upd, { Status: 'Open', ClosedBy: '', ClosedAt: '' });
  else upd.Status = st.difference === null ? 'Open' : Math.abs(st.difference) < 0.01 ? 'Balanced' : 'Difference';
  writeCells_(e, rec.RecID, upd);
  log_(user.Email, status === 'Closed' ? 'month_closed' : status === 'Open' ? 'month_reopened' : 'reconciliation_saved', rec.RecID, plain_(acc.Name) + ' ' + month + (st.difference ? ' difference ' + st.difference : ''));
  return reconcileState_({ token: b.token, month });
}

/* =====================================================================
 * Insights, forecast, debt plan
 * ===================================================================== */
/** Payees that come back month after month at a similar amount (subscriptions and debit orders). */
function recurring_(txs, monthsBack) {
  const months = monthKeys_(monthsBack || 4, monthShift_(latestMonth_(), 0));
  const g = {};
  txs.forEach(t => {
    const m = period_(t.Date); if (months.indexOf(m) === -1 || num_(t.Amount) >= 0) return;
    const k = merchantKey_(t.Description); const x = g[k] || (g[k] = { key: k, months: {}, amounts: [], cat: t.CategoryID, last: '' });
    x.months[m] = (x.months[m] || 0) - num_(t.Amount); x.amounts.push(-num_(t.Amount)); const d = ymd_(t.Date); if (d > x.last) { x.last = d; x.cat = t.CategoryID || x.cat; }
  });
  const cats = catMap_();
  return Object.keys(g).map(k => g[k]).filter(x => Object.keys(x.months).length >= Math.min(3, months.length - 1)).map(x => {
    const vals = Object.keys(x.months).map(m => x.months[m]); const avg = vals.reduce((s, v) => s + v, 0) / vals.length;
    const steady = vals.every(v => Math.abs(v - avg) <= Math.max(25, avg * 0.15));
    const c = cats[x.cat];
    return { name: titleCase_(x.key), monthly: round2_(avg), months: vals.length, steady, category: c ? plain_(c.Name) : '', group: c ? c.Group : '', kind: c ? c.Kind : '', want: c ? c.Need === 'Want' : false, debitOrder: c ? c.Flag === 'Debit order' : false, last: x.last };
  }).filter(x => x.kind !== 'Transfer' && x.kind !== 'Income').sort((a, b) => b.monthly - a.monthly);
}
function insights_(b) {
  const user = requirePerm_(b.token, 'money.view');
  const txs = readTable_('Transactions'), cats = catMap_(), month = latestMonth_();
  const last3 = [1, 2, 3].map(n => monthShift_(month, -n));
  const rec = recurring_(txs, 4);
  const yearStart = month.slice(0, 4) + '-01';
  const fees = txs.filter(t => period_(t.Date) >= yearStart && (cats[t.CategoryID] && cats[t.CategoryID].Group === 'Bank charges'));
  const declined = txs.filter(t => period_(t.Date) >= yearStart && /DECLIN/i.test(plain_(t.Description)));
  // categories rising: this month vs the 3 months before
  const now = monthTotals_(month, txs), before = last3.map(m => monthTotals_(m, txs));
  const rising = Object.keys(cats).map(id => { const c = cats[id]; if (c.Kind !== 'Expense') return null; const a = -(now[id] || 0), avg = -before.reduce((s, p) => s + (p[id] || 0), 0) / 3; return avg > 50 && a > avg * 1.25 ? { name: plain_(c.Name), now: round2_(a), avg: round2_(avg), up: Math.round((a / avg - 1) * 100) } : null; }).filter(Boolean).sort((a, b) => (b.now - b.avg) - (a.now - a.avg)).slice(0, 6);
  // wants that went over budget in 2 of the last 3 months
  const reduce = Object.keys(cats).map(id => { const c = cats[id]; if (c.Kind !== 'Expense' || !(c.Need === 'Want' || c.Flag === 'Reduce')) return null; const over = last3.concat([month]).filter(m => { const bud = budgetsFor_(m)[id] || 0; return bud && -(monthTotals_(m, txs)[id] || 0) > bud; }).length; const avg = -before.reduce((s, p) => s + (p[id] || 0), 0) / 3; return avg > 0 ? { name: plain_(c.Name), avg: round2_(avg), overMonths: over, yearly: round2_(avg * 12) } : null; }).filter(Boolean).sort((a, b) => b.overMonths - a.overMonths || b.avg - a.avg).slice(0, 6);
  const avgExpenses = last3.reduce((s, m) => s + monthSummary_(m, txs).expenses, 0) / 3;
  const liquid = readTable_('Accounts').filter(a => a.Status !== 'Closed' && ['Savings', 'Cash', 'Stokvel'].indexOf(a.Type) !== -1).reduce((s, a) => s + Math.max(0, balanceAt_(a, '', txs)), 0);
  return { month, recurring: rec.slice(0, 20), recurringTotal: round2_(rec.reduce((s, x) => s + x.monthly, 0)), subscriptions: rec.filter(x => x.steady && (x.group === 'Subscriptions' || (x.want && x.debitOrder))),
    fees: { count: fees.length, total: round2_(-fees.reduce((s, t) => s + num_(t.Amount), 0)) }, declined: { count: declined.length, total: round2_(-declined.reduce((s, t) => s + Math.min(0, num_(t.Amount)), 0)) },
    rising, reduce, suggestions: ruleSuggestions_(user, 10),
    emergency: { liquid: round2_(liquid), monthlyExpenses: round2_(avgExpenses), months: avgExpenses ? Math.round(liquid / avgExpenses * 10) / 10 : 0, target: Number(setting_('emergency_months')) || 3 } };
}

/** Next 3 months from the last 3 complete months: average plus trend, and what is left after the budget. */
function forecast_(b) {
  requirePerm_(b.token, 'money.view');
  const txs = readTable_('Transactions'), cats = catMap_();
  const base = latestMonth_(), hist = [3, 2, 1].map(n => monthShift_(base, -n)); // oldest first; complete months
  const totals = hist.map(m => monthTotals_(m, txs));
  const next = [0, 1, 2].map(n => monthShift_(base, n));
  const lines = readTable_('Categories').filter(c => c.Kind !== 'Transfer' && c.Kind !== 'Ignore').map(c => {
    const v = totals.map(t => used_(c, t[c.CategoryID] || 0));
    const avg = v.reduce((s, x) => s + x, 0) / 3, slope = (v[2] - v[0]) / 2;
    const bud = budgetsFor_(base)[c.CategoryID] || 0;
    const proj = next.map((m, i) => round2_(Math.max(0, avg + slope * (i + 2) * 0.5)));
    return { name: plain_(c.Name), kind: c.Kind, group: c.Group, history: v.map(round2_), avg: round2_(avg), trend: slope > avg * 0.1 ? 'Rising' : slope < -avg * 0.1 ? 'Falling' : 'Steady', budget: bud, next: proj };
  }).filter(l => l.avg || l.budget);
  const sumKind = (k, i) => round2_(lines.filter(l => l.kind === k).reduce((s, l) => s + l.next[i], 0));
  const months = next.map((m, i) => { const inc = sumKind('Income', i), out = sumKind('Expense', i) + sumKind('Savings', i) + sumKind('Debt repayment', i); return { month: m, label: monthLabel_(m), income: inc, expenses: sumKind('Expense', i), savings: sumKind('Savings', i), debt: sumKind('Debt repayment', i), left: round2_(inc - out) }; });
  return { basedOn: hist.map(monthLabel_), months, lines: lines.sort((a, b) => KINDS.indexOf(a.kind) - KINDS.indexOf(b.kind) || b.avg - a.avg), note: 'Average of the last 3 complete months, nudged by their trend. Budgets show what you planned; the gap is where to look.' };
}

/** Avalanche (highest interest first) and snowball (smallest balance first) with an extra amount each month. */
function debtPlan_(b) {
  requirePerm_(b.token, 'money.view');
  const extra = Math.max(0, Number(b.extra) || 0);
  const txs = readTable_('Transactions');
  const debts = readTable_('Accounts').filter(a => a.Status !== 'Closed' && isDebt_(a)).map(a => ({ id: a.AccountID, name: plain_(a.Name), balance: Math.max(0, -balanceAt_(a, '', txs)), rate: num_(a.InterestRate), pay: num_(a.Instalment), color: a.Color || '' })).filter(d => d.balance > 0);
  const simulate = order => {
    const ds = debts.map(d => Object.assign({}, d, { paidOff: null, interest: 0 }));
    let month = 0, totalInterest = 0; const free0 = extra;
    while (ds.some(d => d.balance > 0.005) && month < 600) {
      month++;
      let pool = free0 + ds.filter(d => d.balance <= 0.005).reduce((s, d) => s + d.pay, 0);
      ds.forEach(d => { if (d.balance <= 0.005) return; const i = d.balance * d.rate / 1200; d.balance += i; d.interest += i; totalInterest += i; const p = Math.min(d.balance, d.pay); d.balance -= p; if (p < d.pay) pool += d.pay - p; });
      order(ds.filter(d => d.balance > 0.005)).forEach(d => { if (pool <= 0) return; const p = Math.min(pool, d.balance); d.balance -= p; pool -= p; });
      ds.forEach(d => { if (d.balance <= 0.005 && d.paidOff === null) d.paidOff = month; });
      if (month === 1 && ds.every(d => d.balance > 0.005) && ds.reduce((s, d) => s + d.pay, 0) + extra <= ds.reduce((s, d) => s + d.balance * d.rate / 1200, 0)) return { months: null, interest: null, order: [], warning: 'The instalments do not cover the interest, so these debts will not be paid off. Check the instalment and interest rate on each account.' };
    }
    const now = new Date();
    return { months: month >= 600 ? null : month, interest: round2_(totalInterest), debtFree: month >= 600 ? '' : period_(new Date(now.getFullYear(), now.getMonth() + month, 1)),
      order: ds.slice().sort((a, b) => (a.paidOff || 999) - (b.paidOff || 999)).map(d => ({ name: d.name, paidOff: d.paidOff, when: d.paidOff ? period_(new Date(now.getFullYear(), now.getMonth() + d.paidOff, 1)) : '', interest: round2_(d.interest) })) };
  };
  const missing = debts.filter(d => !d.pay).map(d => d.name);
  return { debts, extra, total: round2_(debts.reduce((s, d) => s + d.balance, 0)), monthlyPayments: round2_(debts.reduce((s, d) => s + d.pay, 0)), missing,
    avalanche: missing.length ? null : simulate(ds => ds.sort((a, b) => b.rate - a.rate || a.balance - b.balance)),
    snowball: missing.length ? null : simulate(ds => ds.sort((a, b) => a.balance - b.balance || b.rate - a.rate)) };
}

function categoryHistory_(catId, n) {
  const c = catMap_()[catId]; const txs = readTable_('Transactions');
  return monthKeys_(n, latestMonth_()).map(m => ({ month: m, label: monthLabel_(m), actual: round2_(used_(c, monthTotals_(m, txs)[catId] || 0)), budget: budgetsFor_(m)[catId] || 0 }));
}

/** Detect pairs that move money between two of your own accounts and mark both as Transfer. */
function findTransfers_(b) {
  const user = requirePerm_(b.token, 'money.edit');
  const tc = readTable_('Categories').find(c => c.Kind === 'Transfer' && c.Status !== 'Hidden');
  if (!tc) throw userError_('Add a category of kind Transfer first (for example "Between my accounts").');
  const txs = readTable_('Transactions').filter(t => t.Manual !== 'yes' && (!t.CategoryID || catMap_()[t.CategoryID] && catMap_()[t.CategoryID].Kind !== 'Transfer'));
  const used = {}, ups = {}, accs = {}; readTable_('Accounts').forEach(a => { accs[a.AccountID] = a; });
  txs.filter(t => num_(t.Amount) < 0).forEach(o => {
    if (used[o.TxID] || isClosed_(o.AccountID, period_(o.Date))) return;
    const m = txs.find(i => !used[i.TxID] && i.AccountID !== o.AccountID && Math.abs(num_(i.Amount) + num_(o.Amount)) < 0.005 && Math.abs(day_(i.Date) - day_(o.Date)) <= 3 * 86400000 && !isClosed_(i.AccountID, period_(i.Date)));
    if (!m) return;
    used[o.TxID] = used[m.TxID] = 1;
    ups[o.TxID] = { CategoryID: tc.CategoryID, RuleID: '', Flag: 'Transfer' };
    ups[m.TxID] = { CategoryID: tc.CategoryID, RuleID: '', Flag: flagFor_(m, tc, accs[m.AccountID]) };
  });
  const n = writeMany_(entity_('transactions'), ups);
  log_(user.Email, 'transfers_found', n / 2 + ' pairs', plain_(tc.Name));
  return { pairs: n / 2 };
}

Object.assign(ACTIONS, {
  previewStatement: previewStatement_,
  importStatement: importStatement_,
  undoImport: undoImport_,
  setCategory: setCategory_,
  bulkCategory: bulkCategory_,
  recategorise: recategorise_,
  createRules: createRules_,
  findTransfers: findTransfers_,
  unmapped: unmapped_,
  mapGroup: mapGroup_,
  monthReport: monthReport_,
  budgetSheet: budgetSheet_,
  saveBudgets: saveBudgets_,
  reconcile: reconcileState_,
  saveReconciliation: b => saveReconciliation_(b, ''),
  closeMonth: b => saveReconciliation_(b, 'Closed'),
  reopenMonth: b => saveReconciliation_(b, 'Open'),
  insights: insights_,
  forecast: forecast_,
  debtPlan: debtPlan_,
});

/* =====================================================================
 * Red flags: where the money went wrong this month, and what to automate.
 * ===================================================================== */
const BNPL_RE_ = /PAYFLEX|PAY ?JUST ?NOW|HAPPY ?PAY|MOBICRED|LAYBUY|SPOT ?MONEY|PAYINSTALL|FLOAT PAY/i;
const AUTO_RE_ = /\bACB\b|DEBIT ?ORDER|DEBIT ORD|DEBICHECK|NAEDO|\bD\/O\b|MAGTAPE|SCHEDULED|STOP ?ORDER|RECURRING|AUTO ?PAY/i;
function redFlags_(month, txs) {
  txs = txs || readTable_('Transactions');
  const cats = catMap_(), bud = budgetsFor_(month), tot = monthTotals_(month, txs), out = [], flagged = {};
  const prev = [1, 2, 3].map(n => monthTotals_(monthShift_(month, -n), txs)).filter(p => Object.keys(p).length);
  Object.keys(cats).forEach(id => {
    const c = cats[id]; if (c.Kind !== 'Expense' && c.Kind !== 'Debt repayment') return;
    const actual = round2_(used_(c, tot[id] || 0)), budget = round2_(bud[id] || 0);
    const avg = prev.length ? round2_(prev.reduce((s, p) => s + used_(c, p[id] || 0), 0) / prev.length) : 0, name = plain_(c.Name);
    if (budget && actual > budget * 1.02 && actual - budget >= 50) { out.push({ level: 'red', kind: 'over', categoryId: id, title: 'Over budget: ' + name, detail: zar_(actual) + ' spent of ' + zar_(budget) + ' planned', amount: round2_(actual - budget), href: '#/transactions?m=' + month + '&cat=' + encodeURIComponent(id) }); flagged[id] = 1; }
    else if (avg > 0 && actual > avg * 1.3 && actual - avg >= 200) { out.push({ level: 'amber', kind: 'up', categoryId: id, title: 'More than usual: ' + name, detail: zar_(actual) + ' this month, about ' + zar_(avg) + ' normally', amount: round2_(actual - avg), href: '#/transactions?m=' + month + '&cat=' + encodeURIComponent(id) }); flagged[id] = 1; }
    if (!flagged[id] && (c.Flag === 'Watch' || c.Flag === 'Reduce') && actual > 0) out.push({ level: 'amber', kind: 'watch', categoryId: id, watching: true, title: 'You are watching: ' + name, detail: zar_(actual) + ' spent' + (budget ? ' of a ' + zar_(budget) + ' limit' : ' (no limit set)'), amount: actual, href: '#/transactions?m=' + month + '&cat=' + encodeURIComponent(id) });
  });
  // instalments (Payflex and the like)
  const inst = {};
  txs.forEach(t => { if (period_(t.Date) !== month || num_(t.Amount) >= 0 || !BNPL_RE_.test(String(t.Description) + ' ' + String(t.Merchant || ''))) return; const k = merchantKey_(t.Description); const x = inst[k] || (inst[k] = { n: 0, total: 0, cat: t.CategoryID }); x.n++; x.total += -num_(t.Amount); });
  Object.keys(inst).forEach(k => { const x = inst[k]; out.push({ level: 'amber', kind: 'instalment', categoryId: x.cat || '', title: 'Instalments: ' + titleCase_(k), detail: x.n + ' payment' + (x.n === 1 ? '' : 's') + ' this month, ' + zar_(x.total) + '. Each is part of something already bought, so new purchases add to next month too.', amount: round2_(x.total), href: '#/transactions?m=' + month + '&q=' + encodeURIComponent(k) }); });
  // paid by hand every month → automate; paid 3+ times this month at the same amount → look at it
  const months = monthKeys_(4, month), g = {};
  txs.forEach(t => {
    const m = period_(t.Date); if (months.indexOf(m) === -1 || num_(t.Amount) >= 0) return;
    const c = cats[t.CategoryID]; if (c && (c.Kind === 'Transfer' || c.Kind === 'Ignore' || c.Kind === 'Income')) return;
    const d = String(t.Description) + ' ' + String(t.Merchant || ''); if (BNPL_RE_.test(d)) return;
    const k = merchantKey_(t.Description); const x = g[k] || (g[k] = { months: {}, count: {}, auto: false, cat: c, last: '', amount: 0, inMonth: {} });
    x.months[m] = (x.months[m] || 0) + -num_(t.Amount); x.count[m] = (x.count[m] || 0) + 1; if (AUTO_RE_.test(d)) x.auto = true;
    const dd = ymd_(t.Date); if (dd > x.last) { x.last = dd; x.amount = -num_(t.Amount); }
    if (m === month) { const a = round2_(-num_(t.Amount)); x.inMonth[a] = (x.inMonth[a] || 0) + 1; }
  });
  Object.keys(g).forEach(k => {
    const x = g[k], v = Object.keys(x.months).map(m => x.months[m]), avg = v.reduce((a, b) => a + b, 0) / (v.length || 1);
    const bill = !x.cat || x.cat.Kind !== 'Expense' || ['Food', 'Transport', 'Personal', 'Shopping', 'Lifestyle'].indexOf(x.cat.Group) === -1;
    const regular = bill && v.length >= 3 && avg >= 50 && Object.keys(x.count).every(m => x.count[m] <= 2) && v.every(n => Math.abs(n - avg) <= Math.max(30, avg * 0.2));
    if (regular && !x.auto && !(x.cat && x.cat.Flag === 'Debit order'))
      out.push({ level: 'blue', kind: 'automate', categoryId: x.cat ? x.cat.CategoryID : '', payee: titleCase_(k), amountEach: round2_(x.amount), day: Number(x.last.slice(8, 10)) || '', title: 'Paid by hand every month: ' + titleCase_(k), detail: 'About ' + zar_(avg) + ' a month. A debit order or scheduled payment in your banking app would pay it for you.', amount: round2_(avg), href: '#/expenses' });
    Object.keys(x.inMonth).forEach(a => { if (x.inMonth[a] >= 3 && Number(a) >= 20) out.push({ level: 'amber', kind: 'repeat', categoryId: x.cat ? x.cat.CategoryID : '', title: 'Paid ' + x.inMonth[a] + ' times this month: ' + titleCase_(k), detail: zar_(Number(a)) + ' each, ' + zar_(Number(a) * x.inMonth[a]) + ' in total', amount: round2_(Number(a) * x.inMonth[a]), href: '#/transactions?m=' + month + '&q=' + encodeURIComponent(k) }); });
  });
  const rank = { red: 0, amber: 1, blue: 2 };
  return out.sort((a, b) => rank[a.level] - rank[b.level] || b.amount - a.amount).slice(0, 15);
}
function flags_(b) { requirePerm_(b.token, 'money.view'); const month = /^\d{4}-\d{2}$/.test(String(b.month || '')) ? String(b.month) : period_(new Date()); return { month, label: monthLabel_(month), flags: redFlags_(month) }; }

/* =====================================================================
 * Money date: the once-a-month routine on one screen.
 * ===================================================================== */
const ROUTINE_ = [
  { key: 'import', title: 'Download and import my bank statements', repeat: 'Monthly', offset: 0, prio: 'High', notes: 'Morning of payday, before the day starts. In each banking app download last month\'s statement as CSV, then Life Ledger → Money date → Import.' },
  { key: 'review', title: 'Money date: map, tick off expenses, check red flags, close the month', repeat: 'Monthly', offset: 1, prio: 'High', notes: 'About 30 minutes. Open Money date and follow the steps from top to bottom.' },
  { key: 'list', title: 'List my fixed monthly payments (rent, data, insurance and the rest)', repeat: 'Never', days: 3, notes: 'Add each one in Monthly expenses with its amount and pay date.' },
  { key: 'auto', title: 'Set up debit orders or scheduled payments for the fixed payments', repeat: 'Never', days: 10, notes: 'In the banking app: scheduled or future-dated payments, on the day after payday, so nothing has to be sent by hand.' },
  { key: 'open', title: 'Open a separate savings account for my emergency fund', repeat: 'Never', days: 14, notes: 'A small account just for emergencies, kept apart from day-to-day money.' },
  { key: 'save', title: 'Schedule a transfer to the emergency fund on payday', repeat: 'Never', days: 21, notes: 'Pay yourself first: the saving goes out on payday, before the spending starts. Use the savings calculator for the amount.' },
];
function nextDay_(day) { const n = new Date(), d = new Date(n.getFullYear(), n.getMonth(), day); if (d.getTime() < startOfToday_()) d.setMonth(d.getMonth() + 1); return d; }
/** Sets the pay month and money date to payday, and adds the routine tasks (once each). */
function setupRoutine_(b) {
  const user = requirePerm_(b.token, 'goals.edit');
  const payday = Math.round(Number(b.payday)); if (!(payday >= 1 && payday <= 28)) throw userError_('Payday is a day from 1 to 28.');
  if (can_(user, 'settings.manage')) saveSettings_({ token: b.token, values: { month_start_day: String(payday), statement_day: String(payday) } });
  const have = readTable_('Tasks').map(t => plain_(t.Title).toLowerCase()), fund = readTable_('Goals').find(g => /emergency/i.test(plain_(g.Title)) && g.Status !== 'Done');
  const added = [];
  ROUTINE_.forEach(r => {
    if (have.indexOf(r.title.toLowerCase()) !== -1) return;
    const due = r.repeat === 'Monthly' ? nextDay_(Math.min(28, payday + r.offset)) : new Date(startOfToday_() + r.days * 864e5);
    const res = saveRecord_({ token: b.token, entity: 'tasks', data: { Title: r.title, Due: ymd_(due), Repeat: r.repeat, Priority: r.prio || 'Normal', Notes: r.notes, GoalID: (r.key === 'open' || r.key === 'save') && fund ? fund.GoalID : '' } });
    added.push(res.id);
    if (r.repeat === 'Monthly' && !BROWSER_DEMO_ON_() && setting_('calendar_reminder') !== 'no') { try { taskToCalendar_({ token: b.token, id: res.id, time: r.key === 'import' ? '07:00' : '18:00' }); } catch (e) { /* calendar is optional */ } }
  });
  return { added: added.length, payday };
}
function BROWSER_DEMO_ON_() { return typeof BROWSER_DEMO_ !== 'undefined' && BROWSER_DEMO_; }
/** Where this month's routine stands. */
function moneyDate_(b) {
  const user = requirePerm_(b.token, 'money.view');
  const now = period_(new Date());
  const month = /^\d{4}-\d{2}$/.test(String(b.month || '')) ? String(b.month) : monthShift_(now, -1);
  const txs = readTable_('Transactions'), end = monthEnd_(month), accs = readTable_('Accounts').filter(a => a.Status !== 'Closed');
  const accSt = accs.map(a => { const mine = txs.filter(t => t.AccountID === a.AccountID); const last = mine.reduce((m, t) => { const d = ymd_(t.Date); return d > m ? d : m; }, ''); return { id: a.AccountID, name: plain_(a.Name), last, upToDate: !!last && last >= ymd_(new Date(day_(end) - 5 * 864e5)), closed: isClosed_(a.AccountID, month) }; });
  const used = accSt.filter(a => a.last);
  const unmapped = txs.filter(t => !t.CategoryID && period_(t.Date) <= month).length;
  const plan = expensePlan_({ token: b.token, month }), open = plan.items.filter(i => ['Due', 'Not paid yet', 'Part paid'].indexOf(i.status) !== -1);
  const next = expensePlan_({ token: b.token, month: monthShift_(month, 1) });
  const flags = redFlags_(month, txs), marks = (() => { try { return JSON.parse(setting_('md_' + month) || '{}'); } catch (e) { return {}; } })();
  const steps = [
    { key: 'import', title: 'Statements in', done: used.length > 0 && used.every(a => a.upToDate), text: used.length ? used.filter(a => a.upToDate).length + ' of ' + used.length + ' accounts imported to the end of ' + monthLabel_(month) : 'No statements imported yet', href: '#/import', action: 'Import statements' },
    { key: 'map', title: 'Every transaction has a category', done: unmapped === 0, text: unmapped ? unmapped + ' still to map' : 'All mapped', href: '#/map', action: 'Map transactions' },
    { key: 'expenses', title: 'Expenses ticked off', done: open.length === 0, text: open.length ? open.length + ' not paid in full: ' + open.slice(0, 3).map(i => i.name).join(', ') : 'All paid', href: '#/expenses?m=' + month, action: 'Open monthly expenses' },
    { key: 'flags', title: 'Red flags looked at', done: !!marks.flags || flags.length === 0, text: flags.length ? flags.filter(f => f.level === 'red').length + ' red, ' + flags.filter(f => f.level !== 'red').length + ' to look at' : 'Nothing flagged', mark: 'flags', action: 'See red flags' },
    { key: 'close', title: 'Balances match, month closed', done: used.length > 0 && used.every(a => a.closed), text: used.filter(a => a.closed).length + ' of ' + used.length + ' accounts closed for ' + monthLabel_(month), href: '#/reconcile?m=' + month, action: 'Reconcile and close' },
    { key: 'plan', title: 'Next month planned', done: !!marks.plan, text: next.items.length + ' expenses planned for ' + next.label + ', ' + zar_(next.totals.planned) + ' of ' + zar_(next.totals.budgetIn) + ' income', href: '#/expenses?m=' + next.month, action: 'Plan ' + next.label, mark: 'plan' },
  ];
  const routine = readTable_('Tasks').filter(t => ROUTINE_.some(r => r.title.toLowerCase() === plain_(t.Title).toLowerCase())).map(t => ({ id: t.TaskID, title: plain_(t.Title), due: ymd_(t.Due), repeat: t.Repeat, done: t.Status === 'Done' }));
  return { month, label: monthLabel_(month), range: monthRange_(month), steps, done: steps.filter(s => s.done).length, accounts: accSt, flags, routine, payday: startDay_() > 1 ? startDay_() : Number(setting_('statement_day')) > 1 ? Number(setting_('statement_day')) : 20, setUp: routine.length > 0, canEdit: can_(user, 'money.edit') };
}
function markMoneyDate_(b) {
  requirePerm_(b.token, 'money.edit');
  const month = String(b.month || ''); if (!/^\d{4}-\d{2}$/.test(month)) throw userError_('Month looks like 2027-01.');
  if (['flags', 'plan'].indexOf(b.step) === -1) throw userError_('Unknown step.');
  let m = {}; try { m = JSON.parse(setting_('md_' + month) || '{}'); } catch (e) { m = {}; }
  if (b.done === false) delete m[b.step]; else m[b.step] = ymd_(new Date());
  saveSettingRaw_('md_' + month, JSON.stringify(m));
  return { ok: true };
}
Object.assign(ACTIONS, { flags: flags_, moneyDate: moneyDate_, markMoneyDate: markMoneyDate_, setupRoutine: setupRoutine_ });
