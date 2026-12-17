/**
 * Life Ledger: setup, the Sheet menu, starter categories and rules, importing your own starting data, and SAMPLE data.
 *
 * setup()            creates the tabs, the owner account, a starter set of categories and rules (common South African
 *                    payees only), the statements folder and the statement-day reminder.
 * importStarter_()   loads a private "starting data" JSON file (your accounts, categories, rules, budgets and goals)
 *                    from the Settings page. That file is created on your own computer and is never put on GitHub.
 * loadDemo_()        invented sample accounts, six months of statements, goals and tasks for demonstrations.
 *                    Every sample row has Demo = yes, is labelled "Sample" in the app, and removeDemo_() deletes it.
 */

function setup() {
  Object.keys(TABS).forEach(name => {
    const sh = sheet_(name);
    sh.getRange(1, 1, 1, TABS[name].length).setValues([TABS[name]]).setFontWeight('bold').setBackground('#064e3b').setFontColor('#ffffff');
    sh.setFrozenRows(1);
  });
  const props = PropertiesService.getScriptProperties();
  const me = String(Session.getEffectiveUser().getEmail() || '').toLowerCase();
  if (!props.getProperty('OWNER_EMAIL') && me) props.setProperty('OWNER_EMAIL', me);
  if (!props.getProperty('SITE_URL')) props.setProperty('SITE_URL', 'https://mathonsimm.github.io/Life-Ledger');
  pepper_();
  dataKey_();
  const starter = starterSetup_();
  const owner = props.getProperty('OWNER_EMAIL');
  if (owner) upsertUser_(owner, { provider: 'owner', name: 'Owner' });
  ['Sessions', 'Codes', 'Counters'].forEach(n => { try { sheet_(n).hideSheet(); } catch (e) { /* mock */ } });
  try { setupFolders(); } catch (e) { /* asks for Drive permission the first time; run "Create statements folders" from the menu */ }
  try { installReminder_(); } catch (e) { /* needs the trigger permission */ }
  try { syncCalendar_(); } catch (e) { /* needs the calendar permission */ }
  log_(me || 'setup', 'setup', 'Life Ledger', 'v' + APP.version);
  try { MailApp.getRemainingDailyQuota(); } catch (e) { /* asks for the email permission during setup */ }
  return 'Setup complete. Owner: ' + owner + '. ' + starter + ' Next: open the Life Ledger sign-in page and use "Forgot or set password" with this email.';
}

function onOpen() {
  SpreadsheetApp.getUi().createMenu('Life Ledger')
    .addItem('Run setup', 'menuSetup_')
    .addItem('Create statements folders', 'menuFolders_')
    .addItem('Import statements from Drive now', 'menuScan_')
    .addItem('Put my money date in Google Calendar', 'menuCalendar_')
    .addItem('Set app address', 'menuSiteUrl_')
    .addSeparator()
    .addItem('Rotate data-encryption key', 'menuRotateKey_')
    .addSeparator()
    .addItem('Load sample data (to try the app)', 'menuLoadDemo_')
    .addItem('Remove sample data', 'menuRemoveDemo_')
    .addToUi();
}
function menuCalendar_() { SpreadsheetApp.getUi().alert(syncCalendar_()); }
function menuSetup_() { SpreadsheetApp.getUi().alert(setup()); }
function menuFolders_() { SpreadsheetApp.getUi().alert('Ready: ' + setupFolders() + ' (next to this Sheet in Google Drive), with one folder per account.'); }
function menuScan_() {
  const owner = PropertiesService.getScriptProperties().getProperty('OWNER_EMAIL');
  const res = scanStatements_({ token: systemToken_(owner) });
  SpreadsheetApp.getUi().alert(res.imported + ' statement(s) imported, ' + res.added + ' transactions added.\n\n' + res.results.map(r => r.file + ': ' + r.status).join('\n'));
}
function menuLoadDemo_() {
  const ui = SpreadsheetApp.getUi();
  if (readTable_('Transactions').some(t => t.Demo !== 'yes')) { ui.alert('Your own transactions are already here, so sample data is not added.'); return; }
  ui.alert(loadDemo_());
}
function menuRemoveDemo_() { SpreadsheetApp.getUi().alert(removeDemo_()); }
function menuRotateKey_() {
  const ui = SpreadsheetApp.getUi();
  if (ui.alert('Rotate the data-encryption key?', 'Stored secrets are re-encrypted with a new key.', ui.ButtonSet.OK_CANCEL) !== ui.Button.OK) return;
  ui.alert('Done. Now using key version ' + rotateDataKey_() + '.');
}
function menuSiteUrl_() {
  const ui = SpreadsheetApp.getUi();
  const r = ui.prompt('App address', 'Used for links in emails, e.g. https://mathonsimm.github.io/Life-Ledger', ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() === ui.Button.OK && r.getResponseText().trim()) { PropertiesService.getScriptProperties().setProperty('SITE_URL', r.getResponseText().trim()); ui.alert('Saved.'); }
}
/** A short-lived session for menu actions run by the owner inside the Sheet. */
function systemToken_(email) { return startSession_(email, { provider: 'sheet menu', mfa: true }).token; }
function installReminder_() {
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'statementDayReminder').forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('statementDayReminder').timeBased().everyDays(1).atHour(7).create();
}

/* ---------- helpers that write rows directly (no session needed) ---------- */
function seedRow_(entity, data) {
  const e = entity_(entity);
  const id = e.prefix ? nextId_(e.prefix) : data[e.id];
  const now = new Date();
  const row = TABS[e.tab].map(h => (h === e.id ? id : h === 'Created' ? (data.Created || now) : h === 'Updated' ? now : data[h] !== undefined ? data[h] : ''));
  withLock_(() => sheet_(e.tab).appendRow(row));
  return id;
}

/* ---------- starter categories and rules ---------- */
// [name, group, kind, need, usual budget, flag, colour]
const STARTER_CATEGORIES = [
  ['Salary', 'Income', 'Income', 'Income', '', '', '#047857'], ['Other income', 'Income', 'Income', 'Income', '', '', '#10b981'], ['Interest received', 'Income', 'Income', 'Income', '', '', '#34d399'],
  ['Rent or bond', 'Housing', 'Expense', 'Need', '', 'Debit order', '#1d4ed8'], ['Electricity', 'Housing', 'Expense', 'Need', '', '', '#2563eb'], ['Phone and data', 'Housing', 'Expense', 'Need', '', 'Debit order', '#3b82f6'],
  ['Groceries', 'Food', 'Expense', 'Need', '', '', '#d97706'], ['Dining out', 'Food', 'Expense', 'Want', '', 'Reduce', '#f59e0b'], ['Lunch at work', 'Food', 'Expense', 'Want', '', '', '#fbbf24'],
  ['Transport', 'Transport', 'Expense', 'Need', '', '', '#7c3aed'],
  ['Clothing', 'Personal', 'Expense', 'Want', '', '', '#db2777'], ['Personal care', 'Personal', 'Expense', 'Need', '', '', '#ec4899'], ['Gym', 'Personal', 'Expense', 'Want', '', 'Debit order', '#f472b6'], ['Shopping', 'Personal', 'Expense', 'Want', '', 'Watch', '#be185d'],
  ['Family support', 'Family', 'Expense', 'Need', '', '', '#ea580c'],
  ['Subscriptions', 'Subscriptions', 'Expense', 'Want', '', 'Watch', '#0891b2'],
  ['Health and pharmacy', 'Health', 'Expense', 'Need', '', '', '#dc2626'], ['Insurance', 'Health', 'Expense', 'Need', '', 'Debit order', '#b91c1c'],
  ['Courses and books', 'Education', 'Expense', 'Need', '', '', '#4f46e5'],
  ['Tithes and giving', 'Giving', 'Expense', 'Need', '', '', '#0d9488'],
  ['Loan repayments', 'Loans & credit', 'Debt repayment', 'Debt', '', 'Debit order', '#475569'], ['Interest and fees on debt', 'Loans & credit', 'Expense', 'Need', '', 'Reduce', '#64748b'],
  ['Savings account', 'Savings & investments', 'Savings', 'Savings', '', '', '#059669'], ['Stokvel', 'Savings & investments', 'Savings', 'Savings', '', 'Debit order', '#065f46'], ['Investments', 'Savings & investments', 'Savings', 'Savings', '', '', '#0f766e'],
  ['Bank charges', 'Bank charges', 'Expense', 'Need', '', 'Reduce', '#9ca3af'],
  ['Cash withdrawals', 'Other', 'Expense', 'Want', '', 'Watch', '#a8a29e'],
  ['Credit card payment', 'Transfers', 'Transfer', 'Transfer', '', '', '#cbd5e1'], ['Between my accounts', 'Transfers', 'Transfer', 'Transfer', '', '', '#e2e8f0'],
];
// [keyword, category, match]: common South African payees only (nothing personal)
const STARTER_RULES = [
  ['SALARY', 'Salary'], ['INTEREST RECEIVED', 'Interest received'], ['CREDIT INTEREST', 'Interest received'],
  ['RENT', 'Rent or bond', 'Whole word'], ['BOND REPAYMENT', 'Rent or bond'], ['PREPAID ELEC', 'Electricity'], ['ELECTRICITY', 'Electricity'], ['CITY POWER', 'Electricity'],
  ['VODACOM', 'Phone and data'], ['MTN', 'Phone and data', 'Whole word'], ['TELKOM', 'Phone and data'], ['CELL C', 'Phone and data'],
  ['SHOPRITE', 'Groceries'], ['CHECKERS', 'Groceries'], ['PICK N PAY', 'Groceries'], ['PNP', 'Groceries', 'Whole word'], ['SPAR', 'Groceries', 'Whole word'], ['SUPERSPAR', 'Groceries'], ['WOOLWORTHS', 'Groceries'], ['USAVE', 'Groceries'], ['BOXER', 'Groceries'], ['FOOD LOVER', 'Groceries'],
  ['KFC', 'Dining out', 'Whole word'], ['NANDOS', 'Dining out'], ['MCD', 'Dining out', 'Whole word'], ['STEERS', 'Dining out'], ['DEBONAIRS', 'Dining out'], ['UBER EATS', 'Dining out'], ['MR D', 'Dining out', 'Whole word'], ['HUNGRY LION', 'Dining out'], ['WIMPY', 'Dining out'],
  ['UBER', 'Transport', 'Whole word'], ['BOLT', 'Transport', 'Whole word'], ['GAUTRAIN', 'Transport'], ['ENGEN', 'Transport'], ['SHELL', 'Transport', 'Whole word'], ['SASOL', 'Transport'],
  ['MR PRICE', 'Clothing'], ['PEP', 'Clothing', 'Whole word'], ['ACKERMANS', 'Clothing'], ['EDGARS', 'Clothing'], ['TRUWORTHS', 'Clothing'], ['TAKEALOT', 'Shopping'],
  ['CLICKS', 'Health and pharmacy'], ['DIS-CHEM', 'Health and pharmacy'], ['DISCHEM', 'Health and pharmacy'],
  ['VIRGIN ACTIVE', 'Gym'], ['PLANET FITNESS', 'Gym'],
  ['NETFLIX', 'Subscriptions'], ['SPOTIFY', 'Subscriptions'], ['SHOWMAX', 'Subscriptions'], ['DSTV', 'Subscriptions'], ['YOUTUBE', 'Subscriptions'], ['APPLE.COM', 'Subscriptions'], ['GOOGLE', 'Subscriptions', 'Whole word'],
  ['INSURANCE', 'Insurance'], ['UDEMY', 'Courses and books'], ['COURSERA', 'Courses and books'], ['UNISA', 'Courses and books'],
  ['TITHE', 'Tithes and giving'], ['OFFERING', 'Tithes and giving'],
  ['LOAN INSTALMENT', 'Loan repayments'], ['INTEREST CHARGED', 'Interest and fees on debt'], ['SERVICE FEE', 'Interest and fees on debt'],
  ['STOKVEL', 'Stokvel'], ['SATRIX', 'Investments'], ['EASYEQUITIES', 'Investments'], ['TRANSFER TO SAVINGS', 'Savings account'],
  ['MONTHLY ACCOUNT FEE', 'Bank charges'], ['NOTIFICATION FEE', 'Bank charges'], ['ADMIN FEE', 'Bank charges'], ['TRANSACTION CHARGE', 'Bank charges'], ['DECLINED', 'Bank charges'], ['CASH DEPOSIT FEE', 'Bank charges'],
  ['ATM', 'Cash withdrawals', 'Whole word'], ['CASH WITHDRAWAL', 'Cash withdrawals'],
  ['CREDIT CARD PAYMENT', 'Credit card payment'], ['PAYMENT RECEIVED', 'Credit card payment'], ['TRANSFER FROM CHEQUE', 'Between my accounts'], ['INSTALMENT RECEIVED', 'Between my accounts'], ['INTERNAL TRANSFER', 'Between my accounts'],
];
function starterSetup_() {
  if (readTable_('Categories').length) return 'Categories were already there.';
  const ids = {};
  STARTER_CATEGORIES.forEach((c, i) => { ids[c[0]] = seedRow_('categories', { Name: c[0], Group: c[1], Kind: c[2], Need: c[3], Budget: c[4], Flag: c[5], Color: c[6], Order: i + 1, Status: 'Active' }); });
  STARTER_RULES.forEach(r => seedRow_('rules', { Keyword: r[0], Match: r[2] || 'Contains', CategoryID: ids[r[1]], Direction: 'Any', Priority: 0, Hits: 0, Status: 'Active' }));
  return STARTER_CATEGORIES.length + ' starter categories and ' + STARTER_RULES.length + ' rules added.';
}

/**
 * Your own starting data, from a JSON file you upload on the Settings page (created on your computer, never on GitHub):
 * { "settings": {...}, "accounts": [{ "name", "bank", "type", "last4", "openingBalance", "openingDate", "creditLimit", "interestRate", "instalment", "folderName", "color" }],
 *   "categories": [{ "name", "group", "kind", "need", "budget", "flag", "color" }], "rules": [{ "keyword", "category", "match", "account" }],
 *   "budgets": [{ "month", "category", "amount" }], "goals": [{ "title", "area", "horizon", "year", "measure", "target", "unit", "due", "why", "tasks": [{ "title", "due", "repeat" }] }],
 *   "statements": [{ "account", "fileName", "content" }] }
 * Matching is by name, so running it twice does not create doubles.
 */
function importStarter_(b) {
  const user = requirePerm_(b.token, 'settings.manage');
  let d; try { d = typeof b.data === 'string' ? JSON.parse(b.data) : b.data; } catch (e) { throw userError_('That file is not valid JSON.'); }
  if (!d || typeof d !== 'object') throw userError_('That file is empty.');
  const res = { settings: 0, accounts: 0, categories: 0, rules: 0, budgets: 0, goals: 0, tasks: 0, statements: 0, transactions: 0, skipped: [] };
  const byName = (tab, col) => { const m = {}; readTable_(tab).forEach(r => { m[plain_(r[col]).toLowerCase()] = r; }); return m; };
  const pick = (list, v, def) => list.indexOf(v) !== -1 ? v : def;
  if (d.settings && typeof d.settings === 'object') { const v = {}; Object.keys(d.settings).forEach(k => { if (k in SETTING_KEYS) { v[k] = String(d.settings[k]); res.settings++; } }); if (res.settings) saveSettings_({ token: b.token, values: v }); }
  let accs = byName('Accounts', 'Name');
  (d.accounts || []).slice(0, 50).forEach(a => {
    const name = String(a.name || '').trim(); if (!name) return;
    const data = { Name: name, Bank: pick(BANKS, a.bank, 'Other'), Type: pick(ACCOUNT_KINDS, a.type, 'Cheque / current'), OpeningBalance: a.openingBalance, OpeningDate: a.openingDate, CreditLimit: a.creditLimit,
      InterestRate: a.interestRate, Instalment: a.instalment, FolderName: a.folderName, Color: a.color, AmountsAs: pick(AMOUNTS_AS, a.amountsAs, 'Money out is negative'), Last4: a.last4, Notes: a.notes };
    Object.keys(data).forEach(k => { if (data[k] === undefined || data[k] === null) delete data[k]; });
    try { const ex = accs[name.toLowerCase()]; saveRecord_({ token: b.token, entity: 'accounts', data: Object.assign(ex ? { id: ex.AccountID } : {}, data) }); if (!ex) res.accounts++; } catch (e) { res.skipped.push('Account ' + name + ': ' + (e.userMessage || e.message)); }
  });
  let cats = byName('Categories', 'Name');
  (d.categories || []).slice(0, 300).forEach((c, i) => {
    const name = String(c.name || '').trim(); if (!name) return;
    const data = { Name: name, Group: pick(GROUPS, c.group, 'Other'), Kind: pick(KINDS, c.kind, 'Expense'), Need: pick(NEEDS, c.need, c.kind === 'Income' ? 'Income' : 'Need'), Flag: pick(CAT_FLAGS, c.flag || '', ''), Color: c.color, Budget: c.budget };
    Object.keys(data).forEach(k => { if (data[k] === undefined || data[k] === null) delete data[k]; });
    try { const ex = cats[name.toLowerCase()]; saveRecord_({ token: b.token, entity: 'categories', data: Object.assign(ex ? { id: ex.CategoryID } : { Order: 100 + i, Status: 'Active' }, data) }); if (!ex) res.categories++; } catch (e) { res.skipped.push('Category ' + name + ': ' + (e.userMessage || e.message)); }
  });
  cats = byName('Categories', 'Name'); accs = byName('Accounts', 'Name');
  const rulesHave = {}; readTable_('Rules').forEach(r => { rulesHave[plain_(r.Keyword).toUpperCase() + '|' + (r.AccountID || '')] = 1; });
  (d.rules || []).slice(0, 1000).forEach(r => {
    const c = cats[String(r.category || '').toLowerCase()], acc = r.account ? accs[String(r.account).toLowerCase()] : null;
    const kw = String(r.keyword || '').trim().toUpperCase();
    if (!c || kw.length < 2) { res.skipped.push('Rule ' + kw + ': unknown category ' + r.category); return; }
    if (rulesHave[kw + '|' + (acc ? acc.AccountID : '')]) return;
    seedRow_('rules', { Keyword: safe_(kw, 80), Match: pick(MATCHES, r.match, 'Contains'), CategoryID: c.CategoryID, AccountID: acc ? acc.AccountID : '', Direction: pick(DIRECTIONS, r.direction, 'Any'), Priority: Number(r.priority) || 0, Hits: 0, Status: 'Active' });
    rulesHave[kw + '|' + (acc ? acc.AccountID : '')] = 1; res.rules++;
  });
  const bl = {}; (d.budgets || []).forEach(x => { const c = cats[String(x.category || '').toLowerCase()]; if (!c || !/^\d{4}-\d{2}$/.test(String(x.month))) return; (bl[x.month] = bl[x.month] || []).push({ categoryId: c.CategoryID, amount: x.amount }); });
  Object.keys(bl).forEach(m => { saveBudgets_({ token: b.token, month: m, lines: bl[m] }); res.budgets += bl[m].length; });
  const goalsHave = byName('Goals', 'Title');
  (d.goals || []).slice(0, 100).forEach(g => {
    const title = String(g.title || '').trim(); if (!title || goalsHave[title.toLowerCase()]) return;
    const data = { Title: title, Area: pick(AREAS, g.area, 'Personal growth'), Horizon: pick(HORIZONS, g.horizon, 'This year'), Year: g.year, Quarter: pick(QUARTERS, g.quarter || '', ''), Why: g.why, Measure: pick(MEASURES, g.measure, 'Tasks completed'),
      Target: g.target, Unit: g.unit, StartValue: g.startValue, Current: g.current, Start: g.start, Due: g.due, Status: pick(GOAL_STATUSES, g.status, 'Not started'), Priority: pick(PRIORITIES, g.priority, 'Normal') };
    if (g.account && accs[String(g.account).toLowerCase()]) data.AccountID = accs[String(g.account).toLowerCase()].AccountID;
    if (g.category && cats[String(g.category).toLowerCase()]) data.CategoryID = cats[String(g.category).toLowerCase()].CategoryID;
    Object.keys(data).forEach(k => { if (data[k] === undefined || data[k] === null) delete data[k]; });
    try {
      const gid = saveRecord_({ token: b.token, entity: 'goals', data }).id; res.goals++;
      (g.tasks || []).slice(0, 50).forEach(t => { try { saveRecord_({ token: b.token, entity: 'tasks', data: { GoalID: gid, Title: String(t.title || '').slice(0, 160), Due: t.due || '', Repeat: pick(REPEATS, t.repeat, 'Never'), Priority: pick(PRIORITIES, t.priority, 'Normal') } }); res.tasks++; } catch (e) { res.skipped.push('Task ' + t.title + ': ' + (e.userMessage || e.message)); } });
    } catch (e) { res.skipped.push('Goal ' + title + ': ' + (e.userMessage || e.message)); }
  });
  (d.statements || []).slice(0, 60).forEach(s => {
    const acc = accs[String(s.account || '').toLowerCase()];
    if (!acc) { res.skipped.push('Statement ' + s.fileName + ': unknown account ' + s.account); return; }
    try { const r = importText_(user, acc, String(s.content || ''), String(s.fileName || 'statement.csv').slice(0, 120), 'Starting data', '', false); res.statements++; res.transactions += r.added; } catch (e) { res.skipped.push('Statement ' + s.fileName + ': ' + (e.userMessage || e.message)); }
  });
  log_(user.Email, 'starting_data_imported', 'Settings', JSON.stringify(res).slice(0, 300));
  return res;
}

/* ---------- SAMPLE data (invented, Demo = yes, removable) ---------- */
function sampleRand_(seed) { let s = seed; return () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; }; }

function loadDemo_() {
  if (readTable_('Accounts').some(a => a.Demo === 'yes')) return 'Sample data is already loaded.';
  if (!readTable_('Categories').length) starterSetup_();
  const owner = PropertiesService.getScriptProperties().getProperty('OWNER_EMAIL') || 'system';
  const user = findUser_(owner) || { Email: 'system' };
  const R = sampleRand_(20261216), today = new Date();
  const pad = n => ('0' + n).slice(-2);
  const months = monthKeys_(7).slice(0, 7); // six full months and this one
  const start = months[0] + '-01';
  const cat = n => (readTable_('Categories').find(c => plain_(c.Name) === n) || {}).CategoryID || '';
  const acc = (data) => seedRow_('accounts', Object.assign({ Status: 'Active', IncludeInNetWorth: 'yes', AmountsAs: 'Money out is negative', Format: 'Auto-detect', Demo: 'yes' }, data));
  const A = {
    chq: acc({ Name: 'Sample Cheque', Bank: 'ABSA', Type: 'Cheque / current', Last4: "'4021", OpeningBalance: 3200, OpeningDate: ymd_(new Date(day_(start) - 864e5)), Color: '#047857', FolderName: 'Sample Cheque' }),
    cc: acc({ Name: 'Sample Credit Card', Bank: 'Standard Bank', Type: 'Credit card', Last4: "'7310", OpeningBalance: -4800, OpeningDate: ymd_(new Date(day_(start) - 864e5)), CreditLimit: 15000, InterestRate: 20.75, Instalment: 2500, Color: '#2563eb', FolderName: 'Sample Credit Card' }),
    sav: acc({ Name: 'Sample Savings', Bank: 'TymeBank', Type: 'Savings', Last4: "'5566", OpeningBalance: 8000, OpeningDate: ymd_(new Date(day_(start) - 864e5)), InterestRate: 7.5, Color: '#d97706', FolderName: 'Sample Savings' }),
    loan: acc({ Name: 'Sample Personal Loan', Bank: 'Capitec', Type: 'Personal loan', OpeningBalance: -38000, OpeningDate: ymd_(new Date(day_(start) - 864e5)), InterestRate: 18.5, Instalment: 1450, Color: '#64748b', FolderName: 'Sample Personal Loan' }),
  };
  const accRow = id => findRow_(entity_('accounts'), id);
  const tx = { chq: [], cc: [], sav: [], loan: [] };
  const add = (k, d, desc, amt) => { if (d <= ymd_(today)) tx[k].push({ d, desc, amt: Math.round(amt * 100) / 100 }); };
  const r2 = (lo, hi) => Math.round((lo + R() * (hi - lo)) * 100) / 100;
  months.forEach((m, mi) => {
    const D = day => m + '-' + pad(day);
    add('chq', D(1), 'IMMEDIATE PAYMENT RENT SAMPLE PROPERTIES', -6500);
    add('chq', D(1), 'VODACOM DEBIT ORDER 8812', -399);
    add('chq', D(2), 'SAMPLE LIFE INSURANCE DEBIT ORDER', -350);
    add('chq', D(3), 'VIRGIN ACTIVE DEBIT ORDER', -549);
    add('chq', D(3), 'LOAN INSTALMENT SAMPLE CAPITEC', -1450); add('loan', D(3), 'INSTALMENT RECEIVED', 1450);
    add('loan', D(28), 'INTEREST CHARGED', -Math.round(38000 * 0.185 / 12 * (1 - mi * 0.03)));
    add('chq', D(5), 'NETFLIX.COM', -199); add('chq', D(7), 'SPOTIFY P1A2B3', -69);
    add('chq', D(5), 'STOKVEL CONTRIBUTION SAMPLE GROUP', -1000);
    add('chq', D(6), 'MONTHLY ACCOUNT FEE', -75); add('chq', D(6), 'NOTIFICATION FEE', -(4 + Math.floor(R() * 6)) * 1.5);
    add('chq', D(10), 'PREPAID ELECTRICITY 0412', -r2(450, 600));
    add('chq', D(26), 'TRANSFER TO SAVINGS', -2000); add('sav', D(26), 'TRANSFER FROM CHEQUE', 2000);
    add('sav', D(28), 'CREDIT INTEREST', Math.round((8000 + mi * 2000) * 0.075 / 12 * 100) / 100);
    add('chq', D(27), 'CREDIT CARD PAYMENT', -2500); add('cc', D(27), 'PAYMENT RECEIVED THANK YOU', 2500);
    add('cc', D(20), 'SERVICE FEE', -69);
    add('chq', D(25), 'SALARY SAMPLE EMPLOYER (PTY) LTD', 24500 + (mi === 3 ? 1800 : 0));
    add('chq', D(25), 'OFFERING SAMPLE COMMUNITY CHURCH', -500);
    [4, 11, 18, 24].forEach((day, i) => add(i % 2 ? 'chq' : 'cc', D(day), ['POS PURCHASE SHOPRITE BRAAMFONTEIN', 'POS PURCHASE PICK N PAY ROSEBANK', 'WOOLWORTHS FOOD SANDTON', 'CHECKERS HYPER'][i], -r2(320, 980)));
    for (let i = 0; i < 3 + Math.floor(R() * 4); i++) add(R() < 0.5 ? 'chq' : 'cc', D(2 + Math.floor(R() * 26)), ['KFC BRAAMFONTEIN', 'NANDOS MELROSE', 'UBER EATS ORDER', 'MCD ROSEBANK', 'STEERS PARK STATION'][Math.floor(R() * 5)], -r2(85, 340));
    for (let i = 0; i < 4 + Math.floor(R() * 4); i++) add('chq', D(2 + Math.floor(R() * 26)), [ 'UBER TRIP HELP.UBER.COM', 'BOLT RIDE', 'GAUTRAIN CARD TOP UP'][Math.floor(R() * 3)], -r2(45, 210));
    if (mi % 2 === 0) add('cc', D(14), 'MR PRICE CLOTHING', -r2(300, 900));
    if (mi % 3 === 1) add('cc', D(16), 'TAKEALOT.COM', -r2(400, 1600));
    if (mi % 2 === 1) add('chq', D(15), 'CLICKS ROSEBANK', -r2(120, 380));
    add('cc', D(12), 'ENGEN SAMPLE MOTORS', -r2(250, 450));
    if (mi === 2) add('chq', D(4), 'DEBIT ORDER DECLINED FEE', -100);
    if (mi >= 4) add('chq', D(17), 'PAYSHAP TO SAMPLE FRIEND', -r2(150, 400));            // left uncategorised on purpose
    if (mi >= 3) add('chq', D(21), 'POS PURCHASE SAMPLE MAKERS MARKET', -r2(120, 260));     // left uncategorised on purpose
    if (mi === 4) add('chq', D(9), 'UDEMY COURSE PURCHASE', -229);
  });
  // write the statements in four different bank layouts, one file per account per month, and import them like real files
  const money = n => n.toFixed(2);
  const files = [];
  Object.keys(tx).forEach(k => {
    const a = accRow(A[k]); let bal = num_(a.OpeningBalance);
    const rows = tx[k].sort((x, y) => x.d.localeCompare(y.d));
    months.forEach(m => {
      const mine = rows.filter(r => r.d.slice(0, 7) === m); if (!mine.length) return;
      let text;
      if (k === 'chq') text = mine.map(r => { bal += r.amt; return [r.d.replace(/-/g, ''), r.desc, money(r.amt), money(bal)].join(','); }).join('\n');               // no headings, yyyymmdd (old reconciler layout)
      else if (k === 'cc') text = 'Date,Description,Debit,Credit,Balance\n' + mine.map(r => { bal += r.amt; const p = r.d.split('-'); return [p[2] + '/' + p[1] + '/' + p[0], '"' + r.desc + '"', r.amt < 0 ? money(-r.amt) : '', r.amt > 0 ? money(r.amt) : '', money(bal)].join(','); }).join('\n');
      else if (k === 'sav') { const t = mine.map(r => { bal += r.amt; return '<STMTTRN><TRNTYPE>' + (r.amt > 0 ? 'CREDIT' : 'DEBIT') + '<DTPOSTED>' + r.d.replace(/-/g, '') + '<TRNAMT>' + money(r.amt) + '<FITID>' + r.d + r.amt + '<NAME>' + r.desc + '</STMTTRN>'; }).join('\n'); text = 'OFXHEADER:100\n<OFX><BANKTRANLIST>\n' + t + '\n</BANKTRANLIST><LEDGERBAL><BALAMT>' + money(bal) + '</LEDGERBAL></OFX>'; }
      else text = 'Transaction Date;Description;Amount;Balance\n' + mine.map(r => { bal += r.amt; const p = r.d.split('-'); return [Number(p[2]) + ' ' + ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][Number(p[1]) - 1] + ' ' + p[0], r.desc, money(r.amt).replace('.', ','), money(bal).replace('.', ',')].join(';'); }).join('\n');
      files.push({ a, name: 'sample-' + k + '-' + m + (k === 'sav' ? '.ofx' : '.csv'), text });
    });
  });
  files.forEach(f => importText_(user, f.a, f.text, f.name, 'Sample', '', true));
  // budgets on the sample categories (usual budgets)
  const budgets = { 'Salary': 24500, 'Rent or bond': 6500, 'Phone and data': 399, 'Electricity': 550, 'Groceries': 2600, 'Dining out': 600, 'Transport': 700, 'Gym': 549, 'Subscriptions': 270, 'Insurance': 350,
    'Loan repayments': 1450, 'Stokvel': 1000, 'Savings account': 2000, 'Bank charges': 90, 'Clothing': 400, 'Shopping': 500, 'Tithes and giving': 500, 'Health and pharmacy': 250, 'Interest and fees on debt': 650 };
  const bups = {}; Object.keys(budgets).forEach(n => { const id = cat(n); if (id) bups[id] = { Budget: budgets[n] }; }); writeMany_(entity_('categories'), bups);
  // the earliest two months reconciled and closed
  months.slice(0, 2).forEach(m => Object.keys(A).forEach(k => seedRow_('reconciliations', { AccountID: A[k], Month: "'" + m, Status: 'Closed', ClosedBy: owner, ClosedAt: new Date(day_(monthEnd_(m)) + 5 * 864e5), Notes: 'Sample: balanced', Demo: 'yes' })));
  // goals and tasks
  const ago = n => ymd_(new Date(today.getTime() - n * 864e5)), ahead = n => ymd_(new Date(today.getTime() + n * 864e5));
  const yearOf = d => Number(String(d).slice(0, 4)), yr = today.getFullYear();
  const goal = d => seedRow_('goals', Object.assign({ Status: 'On track', Priority: 'Normal', Demo: 'yes', Start: ago(120) }, d, { Year: d.Year === '' ? '' : yearOf(d.Due) }));
  const task = d => seedRow_('tasks', Object.assign({ Status: 'To do', Priority: 'Normal', Repeat: 'Never', Demo: 'yes', CreatedBy: owner }, d));
  const vision = goal({ Title: 'Sample: financially free and debt-free by 40', Area: 'Finance', Horizon: 'Life vision', Year: '', Measure: 'Done / not done', Status: 'Not started', Why: 'Sample life vision: work because I want to, not because I have to.', Due: (yr + 8) + '-12-31' });
  const g1 = goal({ Title: 'Sample: 3-month emergency fund', Area: 'Finance', Horizon: 'This year', ParentID: vision, Measure: 'Money saved in an account', AccountID: A.sav, Target: 45000, StartValue: 0, Start: ago(200), Due: ahead(200), Why: 'Never borrow for an emergency again.', Priority: 'High' });
  const g2 = goal({ Title: 'Sample: pay off the personal loan', Area: 'Finance', Horizon: 'Long term (3-5 years)', ParentID: vision, Measure: 'Money saved in an account', AccountID: A.loan, StartValue: -38000, Start: ago(200), Due: ahead(700), Why: 'Frees R1 450 a month for investing.' });
  const g3 = goal({ Title: 'Sample: keep dining out under R600 a month', Area: 'Finance', Horizon: 'This year', Measure: 'Spending kept under budget', CategoryID: cat('Dining out'), Target: 600, Start: ago(200), Due: ahead(160), Status: 'At risk' });
  const g4 = goal({ Title: 'Sample: finish a data science certificate', Area: 'Learning', Horizon: 'This year', Measure: 'Tasks completed', Due: ahead(240), Why: 'Next step in my career.', Priority: 'High' });
  const g5 = goal({ Title: 'Sample: run a 10 km race', Area: 'Health & fitness', Horizon: 'This year', Measure: 'Number I track', StartValue: 2, Target: 10, Current: 6, Unit: 'km', Due: ahead(120) });
  const g6 = goal({ Title: 'Sample: read 3 books this quarter', Area: 'Personal growth', Horizon: 'This quarter', Quarter: 'Q' + Math.ceil((today.getMonth() + 1) / 3), Measure: 'Number I track', StartValue: 0, Target: 3, Current: 1, Unit: 'books', Start: ymd_(new Date(yr, Math.floor(today.getMonth() / 3) * 3, 1)), Due: ymd_(new Date(yr, Math.floor(today.getMonth() / 3) * 3 + 3, 0)) });
  const g7 = goal({ Title: 'Sample: grow the side business to 3 paying clients', Area: 'Business (M-Tech)', Horizon: 'This year', Measure: 'Number I track', StartValue: 0, Target: 3, Current: 1, Unit: 'clients', Start: ago(60), Due: ahead(300) });
  task({ GoalID: g1, Title: 'Move R2 000 to savings on payday', Due: ahead(9), Repeat: 'Monthly', Priority: 'High' });
  task({ GoalID: g1, Title: 'Open a 32-day notice account for the fund', Due: ago(40), Status: 'Done', Completed: new Date(today.getTime() - 41 * 864e5) });
  task({ GoalID: g2, Title: 'Ask the bank for a lower interest rate', Due: ago(3), Priority: 'High' });
  task({ GoalID: g3, Title: 'Cook on Sundays for the week', Due: ahead(4), Repeat: 'Weekly' });
  ['Module 1: Python for data analysis', 'Module 2: Statistics', 'Module 3: Machine learning basics', 'Module 4: Capstone project'].forEach((t, i) => task({ GoalID: g4, Title: 'Sample: ' + t, Due: i === 0 ? ago(30) : ahead(i * 60), Status: i === 0 ? 'Done' : i === 1 ? 'In progress' : 'To do', Completed: i === 0 ? new Date(today.getTime() - 32 * 864e5) : '' }));
  task({ GoalID: g4, Title: 'Study for 4 hours', Due: ahead(2), Repeat: 'Weekly' });
  task({ GoalID: g5, Title: 'Three runs this week', Due: ahead(5), Repeat: 'Weekly' });
  task({ GoalID: g6, Title: 'Read 20 pages', Due: ahead(0), Repeat: 'Daily' });
  task({ GoalID: g5, Title: 'Drink 2 litres of water', Due: ahead(0), Repeat: 'Daily' });
  task({ GoalID: g7, Title: 'Send two proposals', Due: ago(6), Priority: 'High' });
  task({ Title: 'Statement day: import, sort and close the month', Due: ymd_(new Date(today.getFullYear(), today.getMonth() + 1, 1)), Repeat: 'Monthly', Priority: 'High' });
  [[g5, 40, 4], [g5, 20, 5], [g5, 5, 6], [g6, 12, 1], [g7, 60, 1]].forEach(c => seedRow_('checkIns', { GoalID: c[0], Date: ago(c[1]), Value: c[2], Note: 'Sample check-in', Demo: 'yes' }));
  const lm = monthShift_(period_(today), -2);
  seedRow_('reviews', { Type: 'Monthly', Period: "'" + lm, Score: 7, Wins: 'Sample: kept to the grocery budget; finished module 1.', Lessons: 'Sample: dining out crept up when work got busy.', Focus: 'Sample: cook on Sundays; move savings on payday; book the 10 km race.', MoneyNotes: 'Sample: R600 over on dining out.', Gratitude: 'Sample: family, health, a steady job.', Status: 'Done', Snapshot: JSON.stringify(reviewData_('Monthly', lm, null)), Demo: 'yes' });
  [['Sample: rent', 'Rent or bond', 6500, 1, 'RENT'], ['Sample: phone contract', 'Phone and data', 399, 3, ''], ['Sample: gym', 'Gym', 450, 5, ''], ['Sample: medical cover', 'Insurance', 1650, 1, ''], ['Sample: groceries', 'Groceries', 3200, '', ''], ['Sample: taxi and petrol', 'Transport', 1800, '', ''], ['Sample: money for home', 'Family support', 1500, 25, '']]
    .forEach(e => { if (cat(e[1])) seedRow_('expenses', { Name: e[0], CategoryID: cat(e[1]), Amount: e[2], Repeat: 'Every month', Month: "'" + monthShift_(period_(today), -6), Day: e[3], Match: e[4], Status: 'Active', Demo: 'yes' }); });
  // sample Google Calendar events, only in the in-browser demo (never written to a real calendar)
  if (typeof BROWSER_DEMO_ !== 'undefined') {
    const cal = CalendarApp.getDefaultCalendar(), at = (n, h, m) => { const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + n, h, m || 0); return d; };
    [[1, 9, 'Sample: dentist check-up'], [3, 18, 'Sample: small group meeting'], [6, 10, 'Sample: lunch with a client'], [9, 14, 'Sample: course webinar'], [12, 8, 'Sample: car service'], [20, 19, 'Sample: family dinner']]
      .forEach(e => cal.createEvent(e[2], at(e[0], e[1]), at(e[0], e[1] + 1)));
  }
  log_('system', 'demo_loaded', 'Sample data', files.length + ' sample statements');
  return 'Sample data loaded: 4 sample accounts, ' + files.length + ' statements, 7 goals with tasks. Every row is marked Demo = yes.';
}

function removeDemo_() {
  let n = 0;
  ['Transactions', 'Imports', 'Balances', 'Reconciliations', 'Accounts', 'Expenses', 'Budgets', 'Goals', 'Tasks', 'CheckIns', 'Reviews', 'Rules'].forEach(tab => {
    const col = TABS[tab].indexOf('Demo'); if (col === -1) return;
    withLock_(() => { n += deleteRowsWhere_(sheet_(tab), r => r[col] === 'yes') || 0; });
  });
  log_('system', 'demo_removed', 'Sample data', String(n));
  return 'Sample data removed (' + n + ' rows).';
}

Object.assign(ACTIONS, { importStarter: importStarter_ });
