/**
 * Life Ledger: one generic record engine (list / get / save / delete with validation and permissions) for every
 * table, plus settings, lists, search. Money workflows live in Money.gs and Statements.gs, life planning in Life.gs.
 */

/* =====================================================================
 * Lists of values
 * ===================================================================== */
const BANKS = ['ABSA', 'Standard Bank', 'FNB', 'Nedbank', 'Capitec', 'TymeBank', 'Discovery Bank', 'African Bank', 'Investec', 'Old Mutual', 'EasyEquities / Satrix', 'Stokvel', 'Store account', 'Other'];
const ACCOUNT_KINDS = ['Cheque / current', 'Savings', 'Credit card', 'Personal loan', 'Home loan', 'Vehicle finance', 'Store account', 'Buy now, pay later', 'Investment', 'Retirement', 'Stokvel', 'Cash', 'Property', 'Other asset'];
const DEBT_KINDS = ['Credit card', 'Personal loan', 'Home loan', 'Vehicle finance', 'Store account', 'Buy now, pay later'];
const IMPORT_FORMATS = ['Auto-detect', 'ABSA CSV', 'Standard Bank CSV', 'FNB CSV', 'Capitec CSV', 'TymeBank CSV', 'Nedbank CSV', 'Discovery CSV', 'OFX / QFX', 'Generic CSV'];
const AMOUNTS_AS = ['Money out is negative', 'Money out is positive'];
const GROUPS = ['Income', 'Housing', 'Food', 'Transport', 'Personal', 'Family', 'Subscriptions', 'Health', 'Education', 'Giving', 'Loans & credit', 'Savings & investments', 'Bank charges', 'Transfers', 'Other'];
const KINDS = ['Income', 'Expense', 'Savings', 'Debt repayment', 'Transfer', 'Ignore'];
const NEEDS = ['Need', 'Want', 'Savings', 'Debt', 'Income', 'Transfer'];
const CAT_FLAGS = ['', 'Debit order', 'Reduce', 'Watch', 'Essential'];
const MATCHES = ['Contains', 'Starts with', 'Whole word', 'Exact'];
const DIRECTIONS = ['Any', 'Money in', 'Money out'];
const ACTIVE = ['Active', 'Hidden'];
const EXPENSE_REPEATS = ['Every month', 'One month only'];
const RULE_STATUSES = ['Active', 'Off'];
const ACC_STATUSES = ['Active', 'Closed'];
const YESNO = ['yes', 'no'];
const REC_STATUSES = ['Open', 'Balanced', 'Difference', 'Closed'];
const AREAS = ['Finance', 'Career', 'Learning', 'Business (M-Tech)', 'Health & fitness', 'Faith & spirit', 'Family & relationships', 'Personal growth', 'Home & lifestyle', 'Giving & community'];
const HORIZONS = ['Life vision', 'Long term (3-5 years)', 'This year', 'This quarter', 'This month'];
const MEASURES = ['Tasks completed', 'Number I track', 'Money saved in an account', 'Spending kept under budget', 'Done / not done'];
const GOAL_STATUSES = ['Not started', 'On track', 'At risk', 'Behind', 'Done', 'Dropped'];
const QUARTERS = ['', 'Q1', 'Q2', 'Q3', 'Q4'];
const TASK_STATUSES = ['To do', 'In progress', 'Waiting', 'Done'];
const REPEATS = ['Never', 'Daily', 'Weekly', 'Monthly', 'Quarterly', 'Yearly'];
const PRIORITIES = ['Low', 'Normal', 'High', 'Urgent'];
const REVIEW_TYPES = ['Monthly', 'Quarterly', 'Yearly'];
const REVIEW_STATUSES = ['Draft', 'Done'];

const ENTITIES = {
  accounts: { tab: 'Accounts', id: 'AccountID', prefix: 'ACC-', view: 'money.view', edit: 'money.edit', title: r => r.Name,
    fields: { Name: ['text', { req: 1, max: 80 }], Bank: ['enum', { opts: BANKS, def: 'Other' }], Type: ['enum', { opts: ACCOUNT_KINDS, def: 'Cheque / current' }],
      Last4: ['last4'], OpeningBalance: ['amount'], OpeningDate: ['date'], CreditLimit: ['money'], InterestRate: ['rate'], Instalment: ['money'],
      AmountsAs: ['enum', { opts: AMOUNTS_AS, def: 'Money out is negative' }], Format: ['enum', { opts: IMPORT_FORMATS, def: 'Auto-detect' }], FolderName: ['text', { max: 80 }],
      IncludeInNetWorth: ['enum', { opts: YESNO, def: 'yes' }], Color: ['color'], Status: ['enum', { opts: ACC_STATUSES, def: 'Active' }], Notes: ['long', { max: 1000 }] } },
  transactions: { tab: 'Transactions', id: 'TxID', prefix: 'TX-', view: 'money.view', edit: 'money.edit', title: r => String(r.Description).replace(/^'/, '').slice(0, 60),
    fields: { AccountID: ['ref', { to: 'accounts', req: 1 }], Date: ['date', { req: 1 }], Description: ['text', { req: 1, max: 300 }], Amount: ['amount', { req: 1 }],
      CategoryID: ['ref', { to: 'categories' }], Merchant: ['text', { max: 80 }], Note: ['long', { max: 500 }], Tags: ['text', { max: 120 }], Reviewed: ['enum', { opts: YESNO, def: 'no' }] } },
  categories: { tab: 'Categories', id: 'CategoryID', prefix: 'CAT-', view: 'money.view', edit: 'money.edit', title: r => r.Name,
    fields: { Name: ['text', { req: 1, max: 60 }], Group: ['enum', { opts: GROUPS, def: 'Other' }], Kind: ['enum', { opts: KINDS, def: 'Expense' }], Budget: ['money'],
      Need: ['enum', { opts: NEEDS, def: 'Need' }], Flag: ['enum', { opts: CAT_FLAGS }], Color: ['color'], Order: ['num'], Status: ['enum', { opts: ACTIVE, def: 'Active' }], Notes: ['long', { max: 500 }] } },
  rules: { tab: 'Rules', id: 'RuleID', prefix: 'RULE-', view: 'money.view', edit: 'money.edit', title: r => '"' + String(r.Keyword).replace(/^'/, '') + '"',
    fields: { Keyword: ['text', { req: 1, max: 80 }], Match: ['enum', { opts: MATCHES, def: 'Contains' }], CategoryID: ['ref', { to: 'categories', req: 1 }], AccountID: ['ref', { to: 'accounts' }],
      Direction: ['enum', { opts: DIRECTIONS, def: 'Any' }], Priority: ['num'], Status: ['enum', { opts: RULE_STATUSES, def: 'Active' }], Notes: ['long', { max: 300 }] } },
  expenses: { tab: 'Expenses', id: 'ExpenseID', prefix: 'EXP-', view: 'money.view', edit: 'money.edit', title: r => plain_(r.Name),
    fields: { Name: ['text', { req: 1, max: 80 }], CategoryID: ['ref', { to: 'categories', req: 1 }], Amount: ['money', { req: 1 }], Repeat: ['enum', { opts: EXPENSE_REPEATS, def: 'Every month' }],
      Month: ['month'], Day: ['num'], AccountID: ['ref', { to: 'accounts' }], Match: ['text', { max: 60 }], Status: ['enum', { opts: ACTIVE, def: 'Active' }], Notes: ['long', { max: 300 }] } },
  budgets: { tab: 'Budgets', id: 'BudgetID', prefix: 'BUD-', view: 'money.view', edit: 'money.edit', title: r => r.Month + ' budget',
    fields: { Month: ['month', { req: 1 }], CategoryID: ['ref', { to: 'categories', req: 1 }], Amount: ['money', { req: 1 }], Notes: ['long', { max: 300 }] } },
  imports: { tab: 'Imports', id: 'ImportID', prefix: 'IMP-', view: 'money.view', edit: '__never', title: r => String(r.FileName).replace(/^'/, ''), fields: {} },
  reconciliations: { tab: 'Reconciliations', id: 'RecID', prefix: 'REC-', view: 'money.view', edit: 'money.reconcile', title: r => r.Month + ' reconciliation',
    fields: { Notes: ['long', { max: 1000 }] } },
  balances: { tab: 'Balances', id: 'BalanceID', prefix: 'BAL-', view: 'money.view', edit: 'money.edit', title: r => 'Balance ' + ymd_(r.Date),
    fields: { AccountID: ['ref', { to: 'accounts', req: 1 }], Date: ['date', { req: 1 }], Balance: ['amount', { req: 1 }], Source: ['enum', { opts: ['Manual', 'Statement'], def: 'Manual' }], Notes: ['long', { max: 300 }] } },
  goals: { tab: 'Goals', id: 'GoalID', prefix: 'G-', view: 'goals.view', edit: 'goals.edit', title: r => r.Title,
    fields: { Title: ['text', { req: 1, max: 120 }], Area: ['enum', { opts: AREAS, def: 'Personal growth' }], Horizon: ['enum', { opts: HORIZONS, def: 'This year' }], Year: ['num'],
      Quarter: ['enum', { opts: QUARTERS }], ParentID: ['ref', { to: 'goals' }], Why: ['long', { max: 1000 }], Measure: ['enum', { opts: MEASURES, def: 'Tasks completed' }],
      Target: ['amount'], Unit: ['text', { max: 30 }], StartValue: ['amount'], Current: ['amount'], AccountID: ['ref', { to: 'accounts' }], CategoryID: ['ref', { to: 'categories' }],
      Start: ['date'], Due: ['date'], Status: ['enum', { opts: GOAL_STATUSES, def: 'Not started' }], Priority: ['enum', { opts: PRIORITIES, def: 'Normal' }], Color: ['color'], Notes: ['long', { max: 2000 }] } },
  tasks: { tab: 'Tasks', id: 'TaskID', prefix: 'TSK-', view: 'goals.view', edit: 'goals.edit', title: r => r.Title,
    fields: { GoalID: ['ref', { to: 'goals' }], Title: ['text', { req: 1, max: 160 }], Due: ['date'], Repeat: ['enum', { opts: REPEATS, def: 'Never' }], Status: ['enum', { opts: TASK_STATUSES, def: 'To do' }],
      Priority: ['enum', { opts: PRIORITIES, def: 'Normal' }], Notes: ['long', { max: 1000 }] } },
  checkIns: { tab: 'CheckIns', id: 'CheckID', prefix: 'CHK-', view: 'goals.view', edit: 'goals.edit', title: r => 'Check-in ' + ymd_(r.Date),
    fields: { GoalID: ['ref', { to: 'goals', req: 1 }], Date: ['date', { req: 1 }], Value: ['amount', { req: 1 }], Note: ['long', { max: 500 }] } },
  reviews: { tab: 'Reviews', id: 'ReviewID', prefix: 'RV-', view: 'goals.view', edit: 'goals.edit', title: r => r.Type + ' review ' + r.Period,
    fields: { Type: ['enum', { opts: REVIEW_TYPES, def: 'Monthly' }], Period: ['text', { req: 1, max: 10 }], Score: ['score'], Wins: ['long', { max: 3000 }], Lessons: ['long', { max: 3000 }],
      Focus: ['long', { max: 3000 }], MoneyNotes: ['long', { max: 3000 }], Gratitude: ['long', { max: 2000 }], Status: ['enum', { opts: REVIEW_STATUSES, def: 'Draft' }] } },
};

function entity_(name) {
  const e = ENTITIES[String(name || '')];
  if (!e) throw userError_('Unknown record type.');
  return e;
}
function canView_(user, e) { return [].concat(e.view).some(p => can_(user, p)); }
function requireView_(token, e) { const u = requireUser_(token); if (!canView_(u, e)) throw userError_('You do not have access to this.', 'forbidden'); return u; }
function scopeFn_(user, e) { return e.scope ? e.scope(user) : null; }
function inScope_(user, e, row) { const f = scopeFn_(user, e); return !f || !!f(row); }

/** Next readable ID per prefix (TX-1001 …), kept in the Counters tab. */
function nextId_(prefix) {
  return withLock_(() => {
    const sh = sheet_('Counters');
    const rows = sh.getDataRange().getValues();
    const idx = rows.findIndex((r, i) => i > 0 && r[0] === prefix);
    let n = 1001;
    if (idx > 0) { n = Number(rows[idx][1]) || 1001; sh.getRange(idx + 1, 2).setValue(n + 1); }
    else sh.appendRow([prefix, n + 1]);
    return prefix + n;
  });
}
/** Reserve a block of IDs in one write (imports add hundreds of rows). */
function nextIds_(prefix, count) {
  if (count <= 0) return [];
  return withLock_(() => {
    const sh = sheet_('Counters');
    const rows = sh.getDataRange().getValues();
    const idx = rows.findIndex((r, i) => i > 0 && r[0] === prefix);
    let n = 1001;
    if (idx > 0) { n = Number(rows[idx][1]) || 1001; sh.getRange(idx + 1, 2).setValue(n + count); }
    else sh.appendRow([prefix, n + count]);
    const out = []; for (let i = 0; i < count; i++) out.push(prefix + (n + i));
    return out;
  });
}

function findRow_(e, id) { return readTable_(e.tab).find(r => String(r[e.id]) === String(id)) || null; }
function mustFind_(e, id) { const r = findRow_(e, String(id || '')); if (!r) throw userError_('That record no longer exists.', 'notfound'); return r; }
function mustFindScoped_(user, e, id) { const r = mustFind_(e, id); if (!inScope_(user, e, r)) throw userError_('That record no longer exists.', 'notfound'); return r; }
function num_(v) { const n = Number(String(v === undefined || v === null ? '' : v).replace(/^'/, '').replace(/[\s,R]/g, '')); return isFinite(n) ? n : 0; }
function plain_(v) { return String(v === undefined || v === null ? '' : v).replace(/^'/, ''); }
function startOfToday_() { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); }

/** Validates and cleans one field value from the browser. */
function cleanField_(name, def, v, user) {
  const [type, o] = def; const opt = o || {};
  if (v === undefined || v === null) v = '';
  if (typeof v === 'string') v = v.trim();
  if (v === '' && opt.req) throw userError_(fieldLabel_(name) + ' is required.');
  if (v === '') return opt.def !== undefined && type === 'enum' ? opt.def : '';
  switch (type) {
    case 'text': case 'long': return safe_(v, opt.max || 200);
    case 'num': { const n = Number(String(v).replace(/[\s,]/g, '')); if (!isFinite(n) || n < 0) throw userError_(fieldLabel_(name) + ' must be a number.'); return n; }
    case 'money': { const n = Number(String(v).replace(/[\s,R]/g, '')); if (!isFinite(n) || n < 0) throw userError_(fieldLabel_(name) + ' must be an amount of 0 or more.'); return Math.round(n * 100) / 100; }
    case 'amount': { const n = Number(String(v).replace(/[\s,R]/g, '')); if (!isFinite(n)) throw userError_(fieldLabel_(name) + ' must be an amount.'); return Math.round(n * 100) / 100; }
    case 'rate': { const n = Number(String(v).replace(/[\s%]/g, '')); if (!isFinite(n) || n < 0 || n > 100) throw userError_(fieldLabel_(name) + ' is a yearly percentage from 0 to 100.'); return n; }
    case 'score': { const n = Math.round(Number(v)); if (!isFinite(n) || n < 1 || n > 10) throw userError_('Score is from 1 to 10.'); return n; }
    case 'last4': { const s = String(v).replace(/\D/g, ''); if (s.length !== 4) throw userError_('Only the last 4 digits of the account number are kept.'); return "'" + s; }
    case 'date': { const s = String(v).slice(0, 10); if (!/^\d{4}-\d{2}-\d{2}$/.test(s) || isNaN(new Date(s).getTime())) throw userError_(fieldLabel_(name) + ' must be a date.'); return s; }
    case 'month': { const s = String(v).slice(0, 7); if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(s)) throw userError_('Month looks like 2027-01.'); return "'" + s; }
    case 'enum': if (opt.opts.indexOf(v) === -1) throw userError_(fieldLabel_(name) + ': choose one of the options.'); return v;
    case 'ref': {
      const t = entity_(opt.to), r = findRow_(t, String(v));
      if (!r) throw userError_(fieldLabel_(name) + ' was not found.');
      return String(v);
    }
    case 'color': { const s = String(v).toLowerCase(); if (!/^#[0-9a-f]{6}$/.test(s)) throw userError_('Choose a colour from the list.'); return s; }
  }
  return safe_(v);
}
function fieldLabel_(n) {
  return { AccountID: 'Account', CategoryID: 'Category', GoalID: 'Goal', ParentID: 'Part of goal', Last4: 'Last 4 digits', InterestRate: 'Interest rate', AmountsAs: 'Amounts on the statement' }[n]
    || String(n).replace(/ID$/, '').replace(/([a-z])([A-Z])/g, '$1 $2');
}

/** Plain object for the browser, plus derived fields. */
function view_(name, r, user) {
  const e = entity_(name), o = {};
  TABS[e.tab].forEach(h => {
    let v = r[h];
    if (v instanceof Date) v = h === 'Created' || h === 'Updated' || /At$/.test(h) ? iso_(v) : ymd_(v);
    if (typeof v === 'string' && v[0] === "'") v = v.slice(1);
    o[h] = v;
  });
  o.id = String(r[e.id]);
  if (name === 'transactions') { const c = catMap_()[r.CategoryID]; o.Category = c ? plain_(c.Name) : ''; o.Group = c ? c.Group : ''; o.Kind = c ? c.Kind : ''; o.Month = period_(r.Date); }
  if (name === 'accounts') Object.assign(o, accountState_(r));
  if (name === 'budgets') { const c = catMap_()[r.CategoryID]; o.Category = c ? plain_(c.Name) : ''; o.Group = c ? c.Group : ''; }
  if (name === 'rules') { const c = catMap_()[r.CategoryID]; o.Category = c ? plain_(c.Name) : ''; }
  if (name === 'tasks') o.Overdue = o.Status !== 'Done' && !!o.Due && day_(o.Due) < startOfToday_();
  if (name === 'goals') Object.assign(o, goalProgress_(r));
  return o;
}

/** May this person change this record (or create one when row is null)? */
function canEditRecord_(user, name, row) {
  const e = entity_(name);
  if (row && !inScope_(user, e, row)) return false;
  return can_(user, e.edit);
}

/** List. Transactions are filtered on the server (month, account, category, uncategorised, text) to keep pages light. */
function listRecords_(b) {
  const name = String(b.entity), e = entity_(name);
  const user = requireView_(b.token, e);
  const f = scopeFn_(user, e);
  let rows = readTable_(e.tab).filter(r => !f || f(r));
  if (b.filter && typeof b.filter === 'object') Object.keys(b.filter).forEach(k => { if (TABS[e.tab].indexOf(k) !== -1 && b.filter[k] !== '') rows = rows.filter(r => plain_(r[k]) === String(b.filter[k])); });
  if (name === 'transactions') {
    if (b.month) rows = rows.filter(r => period_(r.Date) === String(b.month));
    if (b.from) rows = rows.filter(r => ymd_(r.Date) >= String(b.from));
    if (b.to) rows = rows.filter(r => ymd_(r.Date) <= String(b.to));
    if (b.uncategorised) rows = rows.filter(r => !r.CategoryID);
    if (b.q) { const q = String(b.q).toLowerCase(); rows = rows.filter(r => (plain_(r.Description) + ' ' + plain_(r.Note) + ' ' + plain_(r.Merchant)).toLowerCase().indexOf(q) !== -1); }
    rows = rows.slice().sort((x, y) => (ymd_(y.Date) + plain_(y.TxID).padStart(12, '0')).localeCompare(ymd_(x.Date) + plain_(x.TxID).padStart(12, '0')));
    if (!b.month && !b.from && !b.all) rows = rows.slice(0, 1500);
  } else rows = rows.slice().reverse();
  const out = rows.map(r => view_(name, r, user));
  return { rows: out, canEdit: canEditRecord_(user, name, null), names: namesMap_(user), colors: colorsMap_() };
}

/** One record with what is linked to it. */
function getRecord_(b) {
  const name = String(b.entity), e = entity_(name);
  const user = requireView_(b.token, e);
  const r = mustFindScoped_(user, e, b.id);
  const out = { record: view_(name, r, user), canEdit: canEditRecord_(user, name, r), names: namesMap_(user), colors: colorsMap_(), related: {} };
  const rel = (ent, key, val, limit) => { const t = entity_(ent); if (!canView_(user, t)) return; let list = readTable_(t.tab).filter(x => String(x[key]) === String(val)).reverse(); if (limit) list = list.slice(0, limit); out.related[ent] = list.map(x => view_(ent, x, user)); };
  if (name === 'accounts') { rel('imports', 'AccountID', r.AccountID, 24); rel('reconciliations', 'AccountID', r.AccountID, 24); rel('balances', 'AccountID', r.AccountID, 24); rel('goals', 'AccountID', r.AccountID); }
  if (name === 'categories') { rel('rules', 'CategoryID', r.CategoryID); rel('budgets', 'CategoryID', r.CategoryID, 24); rel('goals', 'CategoryID', r.CategoryID); out.history = categoryHistory_(r.CategoryID, 12); }
  if (name === 'imports') rel('transactions', 'ImportID', r.ImportID);
  if (name === 'transactions') { out.similar = similarTransactions_(r, user); }
  if (name === 'goals') { rel('tasks', 'GoalID', r.GoalID); rel('checkIns', 'GoalID', r.GoalID); rel('goals', 'ParentID', r.GoalID); }
  out.activity = readTable_('Activity').filter(a => a.Target === r[e.id]).slice(-30).reverse().map(a => ({ time: iso_(a.Time), actor: out.names[a.Actor] || a.Actor, action: a.Action, details: a.Details }));
  return out;
}

/** Create or update. Only fields defined for the table are written; system fields are set here. */
function saveRecord_(b) {
  const name = String(b.entity), e = entity_(name);
  const user = requireUser_(b.token);
  if (!canView_(user, e)) throw userError_('You do not have access to change this.', 'forbidden');
  if (name === 'imports') throw userError_('Imports are created by importing statements.');
  const d = b.data || {};
  const id = String(d.id || (e.prefix ? d[e.id] : '') || '');
  if (name === 'reconciliations' && !id) throw userError_('Start a reconciliation from the Reconcile page.');
  const existing = id ? mustFindScoped_(user, e, id) : null;
  if (!canEditRecord_(user, name, existing)) throw userError_('You do not have access to change this.', 'forbidden');
  const clean = {};
  Object.keys(e.fields).forEach(f => {
    const def = e.fields[f];
    if (!(f in d) && existing) return;
    clean[f] = cleanField_(f, def, d[f], user);
  });
  beforeSave_(name, clean, existing, user, d);
  const now = new Date();
  let recId = id;
  withLock_(() => {
    const sh = sheet_(e.tab);
    const head = TABS[e.tab];
    if (!existing) {
      recId = nextId_(e.prefix);
      const row = head.map(h => (h === e.id ? recId : h === 'Created' ? now : h === 'Updated' ? now : h === 'CreatedBy' ? user.Email : h === 'Demo' ? (d.Demo ? 'yes' : '') : (h in clean ? clean[h] : '')));
      sh.appendRow(row);
    } else {
      const rows = sh.getDataRange().getValues();
      const idx = rows.findIndex((r, i) => i > 0 && String(r[0]) === id);
      if (idx < 1) throw userError_('That record no longer exists.', 'notfound');
      const row = rows[idx];
      head.forEach((h, c) => { if (h in clean) row[c] = clean[h]; if (h === 'Updated') row[c] = now; });
      sh.getRange(idx + 1, 1, 1, row.length).setValues([row]);
    }
  });
  const changed = existing ? Object.keys(clean).filter(k => String(clean[k]) !== String(existing[k] instanceof Date ? ymd_(existing[k]) : existing[k])) : [];
  log_(user.Email, existing ? name + '_updated' : name + '_created', recId, existing ? changed.map(k => k + ': ' + plain_(clean[k]).slice(0, 60)).join('; ') : e.title(Object.assign({}, clean, { [e.id]: recId })));
  afterSave_(name, recId, clean, existing, user);
  return { id: recId, record: view_(name, findRow_(e, recId), user) };
}

/** Per-table rules applied before writing. */
function beforeSave_(name, c, existing, user, d) {
  if (name === 'transactions') {
    if (!existing) { c.Manual = c.CategoryID ? 'yes' : ''; c.Key = 'manual|' + Utilities.getUuid(); }
    if ('CategoryID' in c && (!existing || c.CategoryID !== existing.CategoryID)) { c.Manual = c.CategoryID ? 'yes' : ''; c.RuleID = ''; }
    if (existing && existing.ImportID && ['Date', 'Amount', 'AccountID'].some(k => k in c && String(c[k]) !== String(existing[k] instanceof Date ? ymd_(existing[k]) : existing[k])))
      throw userError_('Imported transactions keep the date, amount and account from the statement. Add a note, or undo the import.');
  }
  if (name === 'budgets') {
    const m = plain_(c.Month || (existing && existing.Month)), cat = c.CategoryID || (existing && existing.CategoryID);
    if (readTable_('Budgets').some(x => plain_(x.Month) === m && x.CategoryID === cat && (!existing || x.BudgetID !== existing.BudgetID))) throw userError_('There is already a budget for this category in ' + m + '. Change that one instead.');
  }
  if (name === 'expenses') {
    if ('Day' in c && c.Day !== '' && !(Number.isInteger(Number(c.Day)) && Number(c.Day) >= 1 && Number(c.Day) <= 31)) throw userError_('The day it goes off is a number from 1 to 31.');
    const rep = c.Repeat || (existing && existing.Repeat) || 'Every month';
    if (!c.Month && !(existing && plain_(existing.Month))) c.Month = period_(new Date());
    if (c.Month) c.Month = "'" + String(c.Month).replace(/^'/, '');
    if (rep === 'One month only' && !plain_(c.Month || (existing && existing.Month))) throw userError_('Choose the month for a once-off expense.');
  }
  if (name === 'goals' && c.ParentID && existing && c.ParentID === existing.GoalID) throw userError_('A goal cannot be part of itself.');
  if (name === 'goals' && !c.Year && !(existing && existing.Year) && (c.Horizon || (existing && existing.Horizon) || 'This year') !== 'Life vision') { const due = c.Due || (existing && ymd_(existing.Due)); c.Year = due ? Number(String(due).slice(0, 4)) : new Date().getFullYear(); }
  if (name === 'tasks') {
    if (existing && existing.CalEventID && ('Due' in c || 'Title' in c)) { /* the calendar copy keeps its own date; the user can re-add it */ }
    if ('Status' in c) c.Completed = c.Status === 'Done' ? (existing && existing.Completed ? existing.Completed : new Date()) : '';
  }
  if (name === 'reviews') {
    const t = c.Type || (existing && existing.Type), p = c.Period || plain_(existing && existing.Period);
    const ok = t === 'Monthly' ? /^\d{4}-(0[1-9]|1[0-2])$/.test(p) : t === 'Quarterly' ? /^\d{4}-Q[1-4]$/.test(p) : /^\d{4}$/.test(p);
    if (!ok) throw userError_(t === 'Monthly' ? 'A monthly review period looks like 2027-01.' : t === 'Quarterly' ? 'A quarterly review period looks like 2027-Q1.' : 'A yearly review period looks like 2027.');
    if ('Period' in c) c.Period = "'" + p;
    if (!existing || 'Status' in c && c.Status === 'Done' && existing.Status !== 'Done') c.Snapshot = JSON.stringify(reviewData_(t, p, user));
  }
  if (name === 'rules') { c.Keyword = String(c.Keyword || '').replace(/^'/, '') ? c.Keyword : c.Keyword; }
}

function afterSave_(name, id, c, existing, user) {
  if (name === 'tasks' && c.Status === 'Done' && (!existing || existing.Status !== 'Done')) repeatTask_(id, user);
  if (name === 'checkIns') { const g = findRow_(entity_('goals'), c.GoalID); if (g && g.Measure === 'Number I track') writeCell_(entity_('goals'), g.GoalID, 'Current', c.Value); }
  if (name === 'rules' || name === 'categories') { CAT_MAP_ = null; }
  if (name === 'accounts' && (!existing || existing.Name !== c.Name || existing.FolderName !== c.FolderName) && typeof accountFolder_ === 'function') accountFolder_(findRow_(entity_('accounts'), id) || c);
}

function deleteRecord_(b) {
  const name = String(b.entity), e = entity_(name);
  const user = requireUser_(b.token);
  if (!canView_(user, e)) throw userError_('You do not have access to delete records.', 'forbidden');
  const r = mustFindScoped_(user, e, b.id);
  if (name === 'imports') throw userError_('Use "Undo this import" to remove an import and its transactions.');
  if (name === 'transactions' && r.ImportID && !can_(user, 'data.erase')) throw userError_('Imported transactions are removed by undoing their import.');
  if (!can_(user, 'data.erase') && !(can_(user, e.edit) && ['tasks', 'checkIns', 'budgets', 'rules', 'balances', 'transactions'].indexOf(name) !== -1)) throw userError_('You do not have access to delete records.', 'forbidden');
  if (name === 'categories' && readTable_('Transactions').some(t => t.CategoryID === r.CategoryID)) throw userError_('Transactions use this category. Hide it instead (Status: Hidden), or move the transactions first.');
  if (name === 'accounts' && readTable_('Transactions').some(t => t.AccountID === r.AccountID)) throw userError_('This account has transactions. Close it instead (Status: Closed).');
  if (name === 'goals' && readTable_('Goals').some(g => g.ParentID === r.GoalID)) throw userError_('Other goals are part of this goal. Move them first, or mark this one Dropped.');
  withLock_(() => deleteRowsWhere_(sheet_(e.tab), row => String(row[0]) === String(r[e.id])));
  if (name === 'goals') withLock_(() => { deleteRowsWhere_(sheet_('Tasks'), row => row[TABS.Tasks.indexOf('GoalID')] === r.GoalID); deleteRowsWhere_(sheet_('CheckIns'), row => row[TABS.CheckIns.indexOf('GoalID')] === r.GoalID); });
  log_(user.Email, name + '_deleted', r[e.id], e.title(r));
  return { deleted: true };
}

function writeCell_(e, id, col, value) {
  withLock_(() => {
    const sh = sheet_(e.tab); const rows = sh.getDataRange().getValues();
    const idx = rows.findIndex((r, i) => i > 0 && String(r[0]) === String(id));
    if (idx < 1) throw userError_('That record no longer exists.', 'notfound');
    sh.getRange(idx + 1, TABS[e.tab].indexOf(col) + 1).setValue(value);
    const u = TABS[e.tab].indexOf('Updated'); if (u !== -1) sh.getRange(idx + 1, u + 1).setValue(new Date());
  });
}
function writeCells_(e, id, obj) { Object.keys(obj).forEach(k => writeCell_(e, id, k, obj[k])); }

/** Many rows in one sheet write: updates[id] = { Column: value }. */
function writeMany_(e, updates) {
  const ids = Object.keys(updates); if (!ids.length) return 0;
  return withLock_(() => {
    const sh = sheet_(e.tab), rows = sh.getDataRange().getValues(), head = TABS[e.tab], up = head.indexOf('Updated'), now = new Date();
    let n = 0;
    for (let i = 1; i < rows.length; i++) {
      const u = updates[String(rows[i][0])]; if (!u) continue;
      Object.keys(u).forEach(k => { const c = head.indexOf(k); if (c !== -1) rows[i][c] = u[k]; });
      if (up !== -1) rows[i][up] = now; n++;
    }
    if (n) sh.getRange(1, 1, rows.length, head.length).setValues(rows.map(r => head.map((_, c) => r[c] === undefined ? '' : r[c])));
    return n;
  });
}

/** ID → display name. */
let NAMES_ = null;
function namesMap_(user) {
  if (NAMES_ && NAMES_.ver === TABLE_CACHE_) return NAMES_.m;
  const m = {};
  if (!user || can_(user, 'money.view')) {
    readTable_('Accounts').forEach(r => { m[r.AccountID] = plain_(r.Name); });
    readTable_('Categories').forEach(r => { m[r.CategoryID] = plain_(r.Name); });
  }
  if (!user || can_(user, 'goals.view')) readTable_('Goals').forEach(r => { m[r.GoalID] = plain_(r.Title); });
  readTable_('Users').forEach(u => { m[u.Email] = u.Name || u.Email; });
  NAMES_ = { m, ver: TABLE_CACHE_ };
  return m;
}
/** Colour per account, category and goal (tasks take their goal's colour). */
let COLORS_ = null;
function colorsMap_() {
  if (COLORS_ && COLORS_.ver === TABLE_CACHE_) return COLORS_.m;
  const m = {};
  readTable_('Accounts').forEach(r => { if (r.Color) m[r.AccountID] = r.Color; });
  readTable_('Categories').forEach(r => { if (r.Color) m[r.CategoryID] = r.Color; });
  readTable_('Goals').forEach(r => { if (r.Color) m[r.GoalID] = r.Color; else if (AREA_COLORS[r.Area]) m[r.GoalID] = AREA_COLORS[r.Area]; });
  COLORS_ = { m, ver: TABLE_CACHE_ };
  return m;
}
const AREA_COLORS = { 'Finance': '#047857', 'Career': '#2563eb', 'Learning': '#7c3aed', 'Business (M-Tech)': '#0891b2', 'Health & fitness': '#dc2626', 'Faith & spirit': '#d97706',
  'Family & relationships': '#db2777', 'Personal growth': '#65a30d', 'Home & lifestyle': '#ea580c', 'Giving & community': '#0d9488' };

/** Categories by ID (cached per request). */
let CAT_MAP_ = null;
function catMap_() {
  if (CAT_MAP_ && CAT_MAP_.ver === TABLE_CACHE_) return CAT_MAP_.m;
  const m = {}; readTable_('Categories').forEach(c => { m[c.CategoryID] = c; });
  CAT_MAP_ = { m, ver: TABLE_CACHE_ };
  return m;
}

/* =====================================================================
 * Settings
 * ===================================================================== */
const SETTING_KEYS = { owner_name: 'Your name (shown on the dashboard)', currency: 'Currency symbol', month_start_day: 'My month starts on day (1 = calendar months; your payday, e.g. 20, to run each month from payday to payday)', statement_day: 'Statement day (day of the month you sit down with your statements)',
savings_target_pct: 'Savings target (% of income)',
  emergency_months: 'Emergency fund target (months of expenses)', review_reminder: 'Email me a reminder on statement day (yes / no)',
  calendar_reminder: 'Put my money date in Google Calendar, so my phone reminds me (yes / no)', show_google_calendar: 'Show my Google Calendar events in Life Ledger (yes / no)', reminder_time: 'Reminder time on the money date (e.g. 18:00)',
  statements_folder: 'Statements folder name in Google Drive', year_theme: 'Theme or word for the year' };
const SETTING_DEFAULTS = { currency: 'R', month_start_day: '1', statement_day: '1', savings_target_pct: '20', emergency_months: '3', review_reminder: 'yes',
  statements_folder: 'Life Ledger Statements', year_theme: '', calendar_reminder: 'yes', reminder_time: '18:00', show_google_calendar: 'yes' };

let SETTINGS_CACHE_ = null;
function setting_(k) {
  if (!SETTINGS_CACHE_) { SETTINGS_CACHE_ = {}; readTable_('Settings').forEach(r => { SETTINGS_CACHE_[r.Key] = String(r.Value).replace(/^'/, ''); }); }
  return SETTINGS_CACHE_[k] !== undefined && SETTINGS_CACHE_[k] !== '' ? SETTINGS_CACHE_[k] : (SETTING_DEFAULTS[k] || '');
}
function getSettings_(b) {
  const user = requireUser_(b.token);
  const values = {};
  Object.keys(SETTING_KEYS).forEach(k => { values[k] = setting_(k); });
  return { labels: SETTING_KEYS, values, canEdit: can_(user, 'settings.manage'), version: APP.version, lists: lists_(user) };
}
/** Writes one setting directly (setup and the demo; no session). */
function saveSettingRaw_(k, v) {
  withLock_(() => { const sh = sheet_('Settings'); const rows = sh.getDataRange().getValues(); const idx = rows.findIndex((r, i) => i > 0 && r[0] === k);
    if (idx > 0) sh.getRange(idx + 1, 2, 1, 3).setValues([[safe_(v, 300), new Date(), 'system']]); else sh.appendRow([k, safe_(v, 300), new Date(), 'system']); });
  SETTINGS_CACHE_ = null;
}
function saveSettings_(b) {
  const user = requirePerm_(b.token, 'settings.manage');
  const v = b.values || {};
  const numeric = { month_start_day: [1, 28], statement_day: [1, 28], savings_target_pct: [0, 90], emergency_months: [0, 24] };
  withLock_(() => {
    const sh = sheet_('Settings'); const rows = sh.getDataRange().getValues();
    Object.keys(SETTING_KEYS).forEach(k => {
      if (!(k in v)) return;
      const val = safe_(v[k], 300);
      if (numeric[k] && val !== '' && !(Number(val) >= numeric[k][0] && Number(val) <= numeric[k][1])) throw userError_(SETTING_KEYS[k] + ' must be a number from ' + numeric[k][0] + ' to ' + numeric[k][1] + '.');
      if ((k === 'review_reminder' || k === 'calendar_reminder' || k === 'show_google_calendar') && val && YESNO.indexOf(String(val).toLowerCase()) === -1) throw userError_('Reminders: yes or no.');
      if (k === 'reminder_time' && val && !/^([01]?\d|2[0-3]):[0-5]\d$/.test(val)) throw userError_('Reminder time looks like 18:00.');
      const idx = rows.findIndex((r, i) => i > 0 && r[0] === k);
      if (idx > 0) sh.getRange(idx + 1, 2, 1, 3).setValues([[val, new Date(), user.Email]]); else sh.appendRow([k, val, new Date(), user.Email]);
    });
  });
  SETTINGS_CACHE_ = null;
  let calendar = '';
  if (['statement_day', 'calendar_reminder', 'reminder_time'].some(k => k in v)) calendar = syncCalendar_();
  log_(user.Email, 'settings_saved', 'Settings', Object.keys(v).filter(k => k in SETTING_KEYS).join(', '));
  return { saved: true, calendar };
}
function lists_(user) {
  const money = !user || can_(user, 'money.view'), life = !user || can_(user, 'goals.view');
  return { banks: BANKS, accountKinds: ACCOUNT_KINDS, debtKinds: DEBT_KINDS, importFormats: IMPORT_FORMATS, amountsAs: AMOUNTS_AS, groups: GROUPS, kinds: KINDS, needs: NEEDS, catFlags: CAT_FLAGS,
    matches: MATCHES, directions: DIRECTIONS, active: ACTIVE, ruleStatuses: RULE_STATUSES, accStatuses: ACC_STATUSES, yesno: YESNO, recStatuses: REC_STATUSES, areas: AREAS, areaColors: AREA_COLORS,
    horizons: HORIZONS, measures: MEASURES, goalStatuses: GOAL_STATUSES, quarters: QUARTERS, taskStatuses: TASK_STATUSES, repeats: REPEATS, priorities: PRIORITIES, reviewTypes: REVIEW_TYPES, reviewStatuses: REVIEW_STATUSES,
    accounts: money ? readTable_('Accounts').filter(a => a.Status !== 'Closed').map(a => ({ id: a.AccountID, name: plain_(a.Name), type: a.Type, bank: plain_(a.Bank), color: a.Color || '' })) : [],
    categories: money ? readTable_('Categories').filter(c => c.Status !== 'Hidden').sort((x, y) => (num_(x.Order) - num_(y.Order)) || plain_(x.Name).localeCompare(plain_(y.Name)))
      .map(c => ({ id: c.CategoryID, name: plain_(c.Name), group: c.Group, kind: c.Kind, color: c.Color || '' })) : [],
    goals: life ? readTable_('Goals').filter(g => g.Status !== 'Dropped').map(g => ({ id: g.GoalID, name: plain_(g.Title), area: g.Area, horizon: g.Horizon })) : [] };
}

/* =====================================================================
 * Periods and search
 * ===================================================================== */
/** Calendar month of a date: 2027-01. */
function calPeriod_(d) { const t = d instanceof Date ? d : new Date(String(d).slice(0, 10) + 'T00:00:00'); return isNaN(t.getTime()) ? '' : t.getFullYear() + '-' + ('0' + (t.getMonth() + 1)).slice(-2); }
/** The day each money month starts (1 = calendar months; 20 = payday to payday). */
function startDay_() { let n = 1; try { n = Number(setting_('month_start_day')) || 1; } catch (e) { n = 1; } return Math.min(28, Math.max(1, Math.round(n))); }
/** Money month of a date. With a pay month starting on the 20th, 20 Dec to 19 Jan is "2027-01" (named after the month it ends in). */
function period_(d) {
  const t = d instanceof Date ? d : new Date(String(d).slice(0, 10) + 'T00:00:00'); if (isNaN(t.getTime())) return '';
  const s = startDay_(); return s > 1 && t.getDate() >= s ? calPeriod_(new Date(t.getFullYear(), t.getMonth() + 1, 1)) : calPeriod_(t);
}
function monthKeys_(n, end) { const out = [], d = end ? new Date(end + '-01T00:00:00') : new Date(period_(new Date()) + '-01T00:00:00'); d.setDate(1); for (let i = n - 1; i >= 0; i--) { const x = new Date(d.getFullYear(), d.getMonth() - i, 1); out.push(calPeriod_(x)); } return out; }
/** First and last day of a money month, and the date for "day N" in it. */
function monthStart_(k) { const [y, m] = String(k).split('-').map(Number), s = startDay_(); return s > 1 ? ymd_(new Date(y, m - 2, s)) : k + '-01'; }
function cycleDate_(k, day) {
  const [y, m] = String(k).split('-').map(Number), s = startDay_(), prev = s > 1 && day >= s;
  const yy = y, mm = prev ? m - 2 : m - 1, dim = new Date(yy, mm + 1, 0).getDate();
  return ymd_(new Date(yy, mm, Math.min(day, dim)));
}
function monthRange_(k) { const s = startDay_(); if (s === 1) return ''; const a = new Date(monthStart_(k) + 'T00:00:00'), b = new Date(monthEnd_(k) + 'T00:00:00'), M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']; return a.getDate() + ' ' + M[a.getMonth()] + ' to ' + b.getDate() + ' ' + M[b.getMonth()]; }
function monthLabel_(k) { const [y, m] = String(k).split('-').map(Number); return ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][m - 1] + ' ' + y; }
function monthShift_(k, n) { const [y, m] = String(k).split('-').map(Number); return calPeriod_(new Date(y, m - 1 + n, 1)); }
function monthEnd_(k) { const [y, m] = String(k).split('-').map(Number), s = startDay_(); return s > 1 ? ymd_(new Date(y, m - 1, s - 1)) : ymd_(new Date(y, m, 0)); }

function search_(b) {
  const user = requireUser_(b.token);
  const q = String(b.q || '').trim().toLowerCase();
  if (q.length < 2) return { results: [] };
  const out = [];
  const add = (name, label, text) => {
    const e = entity_(name); if (!canView_(user, e)) return;
    readTable_(e.tab).forEach(r => { if (out.length >= 30) return; const t = text(r); if (String(t).toLowerCase().indexOf(q) !== -1) out.push({ entity: name, id: String(r[e.id]), label, title: plain_(e.title(r)) }); });
  };
  add('goals', 'Goal', r => r.GoalID + ' ' + r.Title + ' ' + r.Area);
  add('tasks', 'Task', r => r.TaskID + ' ' + r.Title);
  add('accounts', 'Account', r => r.AccountID + ' ' + r.Name + ' ' + r.Bank);
  add('categories', 'Category', r => r.CategoryID + ' ' + r.Name + ' ' + r.Group);
  add('rules', 'Rule', r => r.RuleID + ' ' + r.Keyword);
  add('transactions', 'Transaction', r => r.TxID + ' ' + r.Description + ' ' + r.Note + ' ' + r.Merchant);
  return { results: out };
}

Object.assign(ACTIONS, {
  counts: b => { const u = requireUser_(b.token); return { map: can_(u, 'money.view') ? readTable_('Transactions').filter(t => !t.CategoryID).length : 0 }; },
  list: listRecords_,
  get: getRecord_,
  save: saveRecord_,
  remove: deleteRecord_,
  search: search_,
  settings: getSettings_,
  saveSettings: saveSettings_,
});
