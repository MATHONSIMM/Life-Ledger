/**
 * Life Ledger: the statements folder in Google Drive (private, next to the Sheet, never shared).
 *
 *   Life Ledger Statements/                       (name set in Settings → statements_folder)
 *     <Account folder>/                           one per account (the account's "Folder name", else its name)
 *       statement-2027-01.csv                     drop new statements here each month
 *       2027/<account> - Jan 2027.csv             moved and renamed here after a successful import (uploads are saved here too)
 *     anything-else.csv                           files dropped in the top folder are matched to an account
 *                                                 by the account's folder name, name or last 4 digits in the file name
 *
 * Monthly routine: download every account's statement as CSV or OFX into its folder, then "Import from Drive".
 */
const STATEMENT_EXT = /\.(csv|ofx|qfx|txt|tsv)$/i;

function statementsRoot_() {
  const props = PropertiesService.getScriptProperties();
  const name = setting_('statements_folder') || 'Life Ledger Statements';
  const known = props.getProperty('STATEMENTS_ROOT_ID');
  if (known) { try { const f = DriveApp.getFolderById(known); if (!f.isTrashed() && f.getName() === name) return f; } catch (e) { /* recreate below */ } }
  const ssFile = DriveApp.getFileById(SpreadsheetApp.getActiveSpreadsheet().getId());
  const parents = ssFile.getParents();
  const parent = parents.hasNext() ? parents.next() : DriveApp.getRootFolder();
  const root = subfolder_(parent, name);
  props.setProperty('STATEMENTS_ROOT_ID', root.getId());
  return root;
}
function subfolder_(folder, name) { const it = folder.getFoldersByName(name); return it.hasNext() ? it.next() : folder.createFolder(name); }
function accountFolderName_(a) { return plain_(a.FolderName) || plain_(a.Name).replace(/[\\/:*?"<>|]+/g, ' ').trim(); }

/** Run once from the Sheet menu (or the app's Import page): creates the statements folder and one folder per account. */
function setupFolders() {
  const root = statementsRoot_();
  readTable_('Accounts').filter(a => a.Status !== 'Closed').forEach(a => subfolder_(root, accountFolderName_(a)));
  return root.getName();
}
function setupFolders_(b) {
  requirePerm_(b.token, 'imports.run');
  const name = setupFolders();
  return { folder: name, url: statementsRoot_().getUrl(), accounts: readTable_('Accounts').filter(a => a.Status !== 'Closed').map(accountFolderName_) };
}

/** Which account a loose file in the top folder belongs to. */
function matchAccount_(fileName, accounts) {
  const n = fileName.toLowerCase();
  return accounts.find(a => { const l4 = plain_(a.Last4); return (l4 && n.indexOf(l4) !== -1) || n.indexOf(accountFolderName_(a).toLowerCase()) !== -1 || n.indexOf(plain_(a.Name).toLowerCase()) !== -1; }) || null;
}

/** Lists what is waiting in the folder (dry run) or imports it all. */
function scanStatements_(b) {
  const user = requirePerm_(b.token, 'imports.run');
  const root = statementsRoot_();
  const accounts = readTable_('Accounts').filter(a => a.Status !== 'Closed');
  const doneIds = {}; readTable_('Imports').forEach(i => { if (i.FileID && i.Status !== 'Undone') doneIds[i.FileID] = 1; });
  const found = [];
  const collect = (folder, acc) => { const it = folder.getFiles(); while (it.hasNext()) { const f = it.next(); if (!f.isTrashed()) found.push({ file: f, account: acc || matchAccount_(f.getName(), accounts) }); } };
  collect(root, null);
  accounts.forEach(a => { const it = root.getFoldersByName(accountFolderName_(a)); if (it.hasNext()) collect(it.next(), a); });
  const results = [];
  found.forEach(x => {
    const name = x.file.getName(), id = x.file.getId();
    const r = { file: name, account: x.account ? plain_(x.account.Name) : '', status: '' };
    if (doneIds[id]) { r.status = 'Already imported'; results.push(r); return; }
    if (!STATEMENT_EXT.test(name)) { r.status = /\.pdf$/i.test(name) ? 'PDF: download the CSV or OFX version from the bank' : 'Not a statement file'; results.push(r); return; }
    if (!x.account) { r.status = 'Put it in an account folder (or add the account name or last 4 digits to the file name)'; results.push(r); return; }
    if (b.dryRun) { r.status = 'Ready'; results.push(r); return; }
    try {
      const res = importText_(user, x.account, x.file.getBlob().getDataAsString(), name, 'Google Drive', id, false);
      Object.assign(r, { status: 'Imported', added: res.added, duplicates: res.duplicates, uncategorised: res.uncategorised, from: res.from, to: res.to, importId: res.importId });
      try { const yf = yearFolder_(x.account, res.to); x.file.moveTo(yf); x.file.setName(freeName_(yf, statementFileName_(x.account, name, res.from, res.to))); } catch (e) { /* stays where it is; the FileID stops a second import */ }
    } catch (e) { r.status = 'Could not read: ' + (e && e.userMessage || 'unexpected error'); }
    results.push(r);
  });
  const imported = results.filter(r => r.status === 'Imported');
  if (!b.dryRun) log_(user.Email, 'drive_scan', root.getName(), imported.length + ' files imported, ' + imported.reduce((s, r) => s + r.added, 0) + ' transactions');
  return { folder: root.getName(), url: root.getUrl(), results, imported: imported.length, added: imported.reduce((s, r) => s + (r.added || 0), 0), dryRun: !!b.dryRun };
}

/** "ABSA Debit Card - Dec 2026.csv", or "... - Oct to Dec 2026.csv" when the statement covers several months. */
const MONTHS_SHORT_ = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
function statementFileName_(acc, fileName, from, to) {
  const ext = (String(fileName).match(STATEMENT_EXT) || ['.csv'])[0].toLowerCase();
  const lab = d => { const m = /^(\d{4})-(\d{2})/.exec(String(d || '')); return m ? { y: m[1], m: MONTHS_SHORT_[Number(m[2]) - 1] } : null; };
  const a = lab(from), z = lab(to) || a || lab(ymd_(new Date()));
  const when = a && (a.y !== z.y || a.m !== z.m) ? a.m + (a.y !== z.y ? ' ' + a.y : '') + ' to ' + z.m + ' ' + z.y : z.m + ' ' + z.y;
  return (accountFolderName_(acc) + ' - ' + when).replace(/[\\/:*?"<>|]+/g, ' ').slice(0, 110) + ext;
}
/** The year folder inside the account's folder: Life Ledger Statements / <account> / <year>. */
function yearFolder_(acc, to) { return subfolder_(subfolder_(statementsRoot_(), accountFolderName_(acc)), String(to || ymd_(new Date())).slice(0, 4)); }
function freeName_(folder, name) {
  if (!folder.getFilesByName(name).hasNext()) return name;
  const dot = name.lastIndexOf('.'); for (let i = 2; i < 50; i++) { const n = name.slice(0, dot) + ' (' + i + ')' + name.slice(dot); if (!folder.getFilesByName(n).hasNext()) return n; }
  return name;
}

/** Saves an uploaded statement in the account's folder, named by account and month (best effort). */
function archiveUpload_(acc, fileName, text, to, from) {
  try {
    const folder = yearFolder_(acc, to), name = freeName_(folder, statementFileName_(acc, fileName, from, to));
    return { id: folder.createFile(name, text, 'text/plain').getId(), path: accountFolderName_(acc) + ' / ' + String(to || ymd_(new Date())).slice(0, 4) + ' / ' + name };
  } catch (e) { return null; }
}

/** Makes the account's folder as soon as the account is added (best effort). */
function accountFolder_(acc) { try { subfolder_(statementsRoot_(), accountFolderName_(acc)); } catch (e) { /* made later by Create the folders */ } }

Object.assign(ACTIONS, {
  scanStatements: scanStatements_,
  setupFolders: setupFolders_,
});
