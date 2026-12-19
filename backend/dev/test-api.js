#!/usr/bin/env node
/**
 * End-to-end API tests for Life Ledger, against the local mock server.
 *   node backend/dev/mock-server.js &   then   node backend/dev/test-api.js [http://127.0.0.1:8787]
 * Covers sign-in and MFA, statement parsing in every supported layout, duplicates, rules and categorising,
 * the month report (no double counting), budgets, reconcile and close, undo, insights, forecast, debt plan,
 * goals, repeating tasks, reviews, starting-data import, shared access profiles and security checks.
 */
const BASE = process.argv[2] || 'http://127.0.0.1:8787';
let pass = 0, fail = 0;
const ok = (cond, msg) => { if (cond) { pass++; console.log('  ok  ' + msg); } else { fail++; console.log('  FAIL ' + msg); } };
function shiftM(k, n) { const [a, b] = k.split('-').map(Number); const d = new Date(a, b - 1 + n, 1); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); }
async function call(action, body) { const r = await fetch(BASE, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(Object.assign({ action }, body || {})) }); return r.json(); }
async function get(p) { return (await fetch(BASE + p)).json(); }
async function must(action, body) { const r = await call(action, body); if (!r.ok) throw new Error(action + ': ' + r.error); return r.data; }
const refused = async (action, body) => { const r = await call(action, body); return !r.ok ? r.error : false; };
const OWNER = 'owner@example.com';
const ym = (y, m) => y + '-' + String(m).padStart(2, '0');
async function firstSignIn(email, temp, pw) {
  const f = await must('signIn', { email, password: temp });
  const r = await must('setFirstPassword', { challenge: f.challenge, password: pw });
  if (r.token) return r.token;
  const code = (await get('/__totp?secret=' + r.secret)).code;
  return (await must('mfaSetupConfirm', { challenge: r.challenge, code })).token;
}

(async () => {
  console.log('Sign-in and owner');
  ok((await call('ping')).ok, 'ping');
  ok(!(await call('dashboard', { token: 'nope' })).ok, 'protected action needs a session');
  await must('requestCode', { email: OWNER });
  const mail = await get('/__mail');
  const code = /letter-spacing:4px">(\d{6})</.exec(mail[mail.length - 1].htmlBody)[1];
  const r1 = await must('resetPassword', { email: OWNER, code, password: 'Owner-pass-2026' });
  ok(r1.mfa === 'setup', 'owner must set up an authenticator (money is private)');
  const T = (await must('mfaSetupConfirm', { challenge: r1.challenge, code: (await get('/__totp?secret=' + r1.secret)).code })).token;
  const me = await must('me', { token: T });
  ok(me.role === 'SUPER_ADMIN' && me.permissions.indexOf('money.view') !== -1 && me.permissions.indexOf('goals.edit') !== -1, 'owner has everything');

  console.log('Starter set');
  const cats = (await must('list', { token: T, entity: 'categories' })).rows;
  ok(cats.length >= 25, 'starter categories (' + cats.length + ')');
  const C = n => cats.find(c => c.Name === n).id;
  ok(cats.some(c => c.Kind === 'Transfer') && cats.some(c => c.Kind === 'Debt repayment'), 'transfer and debt-repayment kinds exist');
  const rules = (await must('list', { token: T, entity: 'rules' })).rows;
  ok(rules.length >= 60, 'starter rules (common South African payees only)');

  console.log('Accounts');
  const today = new Date(), y = today.getFullYear(), m = today.getMonth() + 1;
  const prev = new Date(y, m - 2, 1), PM = ym(prev.getFullYear(), prev.getMonth() + 1), pmY = prev.getFullYear(), pmM = String(prev.getMonth() + 1).padStart(2, '0');
  const chq = (await must('save', { token: T, entity: 'accounts', data: { Name: 'Test Cheque', Bank: 'ABSA', Type: 'Cheque / current', OpeningBalance: 1000, OpeningDate: pmY + '-' + pmM + '-01', Last4: '1234' } })).id;
  const card = (await must('save', { token: T, entity: 'accounts', data: { Name: 'Test Card', Bank: 'Standard Bank', Type: 'Credit card', OpeningBalance: -2000, OpeningDate: pmY + '-' + pmM + '-01', CreditLimit: 10000, InterestRate: 21, Instalment: 800 } })).id;
  ok(await refused('save', { token: T, entity: 'accounts', data: { Name: 'Bad', Last4: '123456789' } }), 'full account numbers are refused (last 4 only)');
  ok(await refused('save', { token: T, entity: 'accounts', data: { Name: 'Bad', Type: 'Spaceship' } }), 'unknown account kind refused');

  console.log('Statement parsing');
  const D = d => pmY + pmM + String(d).padStart(2, '0');
  const absa = [[D(1), 'SALARY ACME (PTY) LTD', '20000.00', '21000.00'], [D(2), 'IMMEDIATE PAYMENT RENT LANDLORD', '-6000.00', '15000.00'], [D(3), 'POS PURCHASE SHOPRITE BRAAMFONTEIN', '-512.40', '14487.60'],
    [D(5), 'CREDIT CARD PAYMENT', '-800.00', '13687.60'], [D(6), 'MONTHLY ACCOUNT FEE', '-75.00', '13612.60'], [D(7), 'PAYSHAP TO A FRIEND', '-300.00', '13312.60'], [D(8), 'DEBIT ORDER DECLINED FEE', '-100.00', '13212.60']].map(r => r.join(',')).join('\n');
  const pv = await must('previewStatement', { token: T, accountId: chq, fileName: 'absa.csv', content: absa });
  ok(pv.total === 7 && pv.fresh === 7 && pv.format.indexOf('without headings') !== -1, 'headerless ABSA layout read (yyyymmdd, amount, balance)');
  ok(pv.opening === 1000 && pv.closing === 13212.6, 'opening and closing balances worked out from the running balance');
  ok(pv.rows.find(r => /SHOPRITE/.test(r.desc)).category === 'Groceries' && pv.rows.find(r => /SALARY/.test(r.desc)).category === 'Salary', 'rules applied in the preview');
  ok((await must('list', { token: T, entity: 'transactions', all: 1 })).rows.length === 0, 'preview saves nothing');
  const im1 = await must('importStatement', { token: T, accountId: chq, fileName: 'absa.csv', content: absa });
  ok(im1.added === 7 && im1.duplicates === 0, 'import adds 7');
  ok(/^Test Cheque \/ \d{4} \/ Test Cheque - [A-Z][a-z]{2}( \d{4})?( to [A-Z][a-z]{2})? \d{4}\.csv$/.test(im1.savedAs || ''), 'upload saved in Drive as <account>/<year>/<account> - <month>.csv: ' + im1.savedAs);
  const im1b = await must('importStatement', { token: T, accountId: chq, fileName: 'absa-again.csv', content: absa });
  ok(im1b.added === 0 && im1b.duplicates === 7, 'importing the same statement again adds nothing (duplicates)');
  const cc = 'Date,Description,Debit,Credit,Balance\n' + [['04/' + pmM + '/' + pmY, 'WOOLWORTHS FOOD SANDTON', '420.00', '', '-2420.00'], ['05/' + pmM + '/' + pmY, '"PAYMENT RECEIVED, THANK YOU"', '', '800.00', '-1620.00'], ['09/' + pmM + '/' + pmY, 'NETFLIX.COM', '199.00', '', '-1819.00'], ['20/' + pmM + '/' + pmY, 'INTEREST CHARGED', '35.50', '', '-1854.50']].map(r => r.join(',')).join('\n');
  const im2 = await must('importStatement', { token: T, accountId: card, fileName: 'card.csv', content: cc });
  ok(im2.added === 4 && im2.closing === -1854.5, 'debit/credit column card statement with dd/mm/yyyy and quoted commas');
  const ofx = 'OFXHEADER:100\n<OFX><BANKTRANLIST>\n<STMTTRN><TRNTYPE>DEBIT<DTPOSTED>' + D(12) + '120000<TRNAMT>-89.00<FITID>1<NAME>SPOTIFY P1</STMTTRN>\n</BANKTRANLIST><LEDGERBAL><BALAMT>13123.60</LEDGERBAL></OFX>';
  const po = await must('previewStatement', { token: T, accountId: chq, fileName: 'x.ofx', content: ofx });
  ok(po.format === 'OFX' && po.rows[0].amount === -89 && po.closing === 13123.6 && po.opening === 13212.6, 'OFX read, balances walked back from the ledger balance');
  const semi = 'Transaction Date;Description;Amount;Balance\n3 ' + ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][Number(pmM) - 1] + ' ' + pmY + ';SPOTIFY;-1 234,50;100,00';
  const ps = await must('previewStatement', { token: T, accountId: chq, fileName: 's.csv', content: semi });
  ok(ps.rows[0].amount === -1234.5 && ps.rows[0].date === pmY + '-' + pmM + '-03', 'semicolon file with "3 Mon yyyy" and comma decimals');
  const flipped = (await must('save', { token: T, entity: 'accounts', data: { Name: 'Positive Out Card', Type: 'Credit card', AmountsAs: 'Money out is positive' } })).id;
  const pf = await must('previewStatement', { token: T, accountId: flipped, fileName: 'f.csv', content: 'Date,Description,Amount\n' + pmY + '-' + pmM + '-10,KFC ROSEBANK,150.00' });
  ok(pf.rows[0].amount === -150, '"money out is positive" accounts are flipped');
  ok(await refused('previewStatement', { token: T, accountId: chq, fileName: 'x.csv', content: 'hello\nworld' }), 'a file without dates and amounts is refused with a message');
  ok(await refused('importStatement', { token: T, accountId: chq, fileName: 'x.pdf', base64: Buffer.from('%PDF-1.4').toString('base64') }), 'PDF statements refused with a clear message');

  console.log('Categorising');
  let txs = (await must('list', { token: T, entity: 'transactions', month: PM })).rows;
  const friend = txs.find(t => /PAYSHAP/.test(t.Description));
  ok(!friend.CategoryID && friend.Flag === 'Review', 'unknown payee left for review');
  ok(txs.find(t => /DECLINED/.test(t.Description)).Flag === 'Declined', 'declined fee flagged');
  ok(txs.find(t => /PAYMENT RECEIVED/.test(t.Description)).Flag === 'Card payment', 'card payment flagged as a transfer on the card');
  const sc = await must('setCategory', { token: T, id: friend.id, categoryId: C('Family support'), always: true, keyword: 'PAYSHAP TO A FRIEND' });
  ok(!!sc.ruleId, 'choosing "always" creates a rule');
  const pre2 = await must('previewStatement', { token: T, accountId: chq, fileName: 'n.csv', content: D(20) + ',PAYSHAP TO A FRIEND,-50.00,1.00' });
  ok(pre2.rows[0].category === 'Family support', 'the new rule sorts the next statement');
  ok(await refused('setCategory', { token: T, id: friend.id, categoryId: 'CAT-9999' }), 'unknown category refused');
  const rr = await must('recategorise', { token: T });
  ok(typeof rr.changed === 'number' && (await must('get', { token: T, entity: 'transactions', id: friend.id })).record.CategoryID === C('Family support'), 'running rules again keeps categories set by hand');
  ok(await refused('save', { token: T, entity: 'transactions', data: { id: friend.id, Amount: 1 } }), 'imported amounts cannot be edited');

  console.log('The month: nothing counted twice');
  const rep = await must('monthReport', { token: T, month: PM });
  const s = rep.summary;
  ok(s.income === 20000, 'income R20 000');
  // spending: rent 6000 + groceries 512.40 + fees 75 + 100 + family 300 + woolworths 420 + netflix 199 + interest 35.50; the 800 card payment counted on neither side
  ok(Math.abs(s.expenses - (6000 + 512.4 + 75 + 100 + 300 + 420 + 199 + 35.5)) < 0.01, 'spending excludes the card payment on both accounts (' + s.expenses + ')');
  ok(Math.abs(s.left - (20000 - s.expenses)) < 0.01, 'left over = income - spending - saving - debt');
  await must('saveBudgets', { token: T, month: '', lines: [{ categoryId: C('Groceries'), amount: 400 }, { categoryId: C('Salary'), amount: 20000 }, { categoryId: C('Rent or bond'), amount: 6000 }] });
  await must('saveBudgets', { token: T, month: PM, lines: [{ categoryId: C('Groceries'), amount: 1500 }] });
  const rep2 = await must('monthReport', { token: T, month: PM });
  const g = rep2.lines.find(l => l.name === 'Groceries');
  ok(g.budget === 1500 && g.status === 'Within', 'a month budget overrides the usual budget');
  ok(rep2.lines.find(l => l.name === 'Rent or bond').status === 'Near limit' && rep2.lines.find(l => l.name === 'Salary').status === 'Received', 'statuses: near limit and received');
  ok(await refused('saveBudgets', { token: T, month: '2027-13', lines: [] }), 'bad month refused');
  ok(await refused('saveBudgets', { token: T, month: '', lines: [{ categoryId: C('Groceries'), amount: -5 }] }), 'negative budget refused');
  console.log('Monthly expenses');
  const ex1 = (await must('save', { token: T, entity: 'expenses', data: { Name: 'Rent', CategoryID: C('Rent or bond'), Amount: 6200, Day: 2, Match: 'landlord', Month: PM } })).id;
  ok(await refused('save', { token: T, entity: 'expenses', data: { Name: 'Bad', CategoryID: C('Rent or bond'), Amount: 1, Day: 40 } }), 'a day after 31 is refused');
  let ep = await must('expensePlan', { token: T, month: PM });
  let it = ep.items.find(i => i.id === ex1);
  ok(it.amount === 6200 && it.paid === 6000 && it.status === 'Part paid', 'expense matched to its payment by the payee words (paid ' + it.paid + ', ' + it.status + ')');
  ok(ep.lines.find(l => l.name === 'Rent or bond').budget === 6200 && ep.lines.find(l => l.name === 'Rent or bond').fromExpenses, 'the expense is the budget for its category (not the usual budget or the average)');
  await must('setExpenseMonth', { token: T, id: ex1, month: PM, amount: 6000 });
  ep = await must('expensePlan', { token: T, month: PM }); it = ep.items.find(i => i.id === ex1);
  ok(it.amount === 6000 && it.usual === 6200 && it.changed && it.status === 'Paid', 'a one-month amount changes only that month');
  ok((await must('expensePlan', { token: T, month: shiftM(PM, 1) })).items.find(i => i.id === ex1).amount === 6200, 'the next month keeps the usual amount');
  ok((await must('expensePlan', { token: T, month: shiftM(PM, -1) })).items.every(i => i.id !== ex1), 'not planned before the month it starts');
  await must('save', { token: T, entity: 'expenses', data: { Name: 'Car service', CategoryID: C('Transport'), Amount: 2500, Repeat: 'One month only', Month: shiftM(PM, 1) } });
  ok((await must('expensePlan', { token: T, month: shiftM(PM, 1) })).items.some(i => i.name === 'Car service') && !(await must('expensePlan', { token: T, month: shiftM(PM, 2) })).items.some(i => i.name === 'Car service'), 'a once-off expense shows in its month only');
  await must('setExpenseMonth', { token: T, id: ex1, month: PM, date: PM + '-05' });
  ep = await must('expensePlan', { token: T, month: PM }); it = ep.items.find(i => i.id === ex1);
  ok(it.payDate === PM + '-05' && it.dayChanged && it.usualDay === 2, 'pay date moved for one month only');
  ok((await must('expensePlan', { token: T, month: shiftM(PM, 1) })).items.find(i => i.id === ex1).payDate === shiftM(PM, 1) + '-02', 'next month keeps the usual day');
  ok(await refused('setExpenseMonth', { token: T, id: ex1, month: PM, date: shiftM(PM, 1) + '-05' }), 'a pay date outside the month is refused');
  const car = (await must('expensePlan', { token: T, month: shiftM(PM, 1) })).items.find(i => i.name === 'Car service');
  await must('setExpenseMonth', { token: T, id: car.id, month: shiftM(PM, 1), paid: shiftM(PM, 1) + '-09' });
  let c2 = (await must('expensePlan', { token: T, month: shiftM(PM, 1) })).items.find(i => i.name === 'Car service');
  ok(c2.status === 'Paid' && c2.paid === 2500 && c2.paidOn === shiftM(PM, 1) + '-09' && c2.marked, 'marked as paid before the statement is in');
  await must('setExpenseMonth', { token: T, id: car.id, month: shiftM(PM, 1), paid: '' });
  ok((await must('expensePlan', { token: T, month: shiftM(PM, 1) })).items.find(i => i.name === 'Car service').status !== 'Paid', 'undo marked as paid');
  await must('setExpenseMonth', { token: T, id: ex1, month: PM, amount: '' });
  ok((await must('expensePlan', { token: T, month: PM })).items.find(i => i.id === ex1).amount === 6200, 'blank goes back to the usual amount');
  const bs = await must('budgetSheet', { token: T, month: PM });
  ok(bs.lines.find(l => l.name === 'Groceries').month === 1500 && bs.lines.find(l => l.name === 'Groceries').usual === 400, 'budget sheet shows usual and month amounts');

  console.log('Reconcile and close');
  let rec = await must('reconcile', { token: T, month: PM });
  const rc = rec.accounts.find(a => a.accountId === chq);
  ok(rc.opening === 1000 && rc.closing === 13212.6 && rc.difference === 0 && rc.status === 'Balanced', 'cheque balances (opening + movements = closing)');
  const bad = await must('saveReconciliation', { token: T, accountId: chq, month: PM, closing: '13300.00' });
  ok(bad.accounts.find(a => a.accountId === chq).difference === 87.4, 'a typed statement balance shows the difference');
  ok(await refused('closeMonth', { token: T, accountId: chq, month: PM, closing: '13300.00' }), 'cannot close with a difference');
  ok(await refused('closeMonth', { token: T, accountId: chq, month: PM, closing: '13300.00', acceptDifference: true, notes: '' }), 'closing with a difference needs a note');
  await must('closeMonth', { token: T, accountId: chq, month: PM, closing: '13212.60' });
  ok(await refused('setCategory', { token: T, id: friend.id, categoryId: C('Groceries') }), 'a closed month cannot be changed');
  ok(await refused('undoImport', { token: T, id: im1.importId }), 'an import in a closed month cannot be undone');
  const pc = await must('previewStatement', { token: T, accountId: chq, fileName: 'late.csv', content: D(28) + ',LATE ITEM,-10.00,1.00' });
  ok(pc.closed === 1 && pc.fresh === 0, 'new lines in a closed month are skipped');
  await must('reopenMonth', { token: T, accountId: chq, month: PM });
  ok(!(await refused('setCategory', { token: T, id: friend.id, categoryId: C('Family support') })), 'reopened month can change again');
  const gap = await must('importStatement', { token: T, accountId: card, fileName: 'gap.csv', content: 'Date,Description,Debit,Credit,Balance\n25/' + pmM + '/' + pmY + ',TAKEALOT.COM,100.00,,-2100.00' });
  rec = await must('reconcile', { token: T, month: PM });
  ok(rec.accounts.find(a => a.accountId === card).gaps.length === 1, 'a jump in the running balance is pointed out');
  await must('undoImport', { token: T, id: gap.importId });
  ok(!(await must('list', { token: T, entity: 'transactions', month: PM })).rows.some(t => /TAKEALOT/.test(t.Description)), 'undo removes the import\'s transactions');
  ok(await refused('undoImport', { token: T, id: gap.importId }), 'cannot undo twice');

  console.log('Mapping page');
  await must('importStatement', { token: T, accountId: chq, fileName: 'map.csv', content: [D(21) + ',POS PURCHASE MAKERS MARKET 01,-120.00,', D(22) + ',POS PURCHASE MAKERS MARKET 02,-80.00,'].join('\n') });
  const um = await must('unmapped', { token: T });
  const mk = um.groups.find(g => /MAKERS MARKET/.test(g.keyword));
  ok(mk && mk.count === 2 && mk.ids.length === 2 && mk.lines.length === 2, 'unmapped transactions grouped by payee');
  ok((await must('counts', { token: T })).map === um.count, 'menu count matches');
  const mg = await must('mapGroup', { token: T, ids: mk.ids, categoryId: C('Shopping'), keyword: mk.keyword, remember: true });
  ok(mg.mapped === 2 && !!mg.ruleId && mg.left === um.count - 2, 'mapping a payee maps all its transactions and remembers it');
  ok((await must('previewStatement', { token: T, accountId: chq, fileName: 'n.csv', content: D(23) + ',POS PURCHASE MAKERS MARKET 77,-50.00,' })).rows[0].category === 'Shopping', 'the next statement maps itself');
  ok(await refused('mapGroup', { token: T, ids: mk.ids, categoryId: '' }), 'a category is required');

  console.log('Transfers and bulk');
  const sav = (await must('save', { token: T, entity: 'accounts', data: { Name: 'Test Savings', Type: 'Savings', OpeningBalance: 0, OpeningDate: pmY + '-' + pmM + '-01' } })).id;
  await must('importStatement', { token: T, accountId: chq, fileName: 'mv.csv', content: D(15) + ',MOVE MONEY,-500.00,12712.60' });
  await must('importStatement', { token: T, accountId: sav, fileName: 'mv2.csv', content: 'Date,Description,Amount\n' + pmY + '-' + pmM + '-16,MOVE MONEY IN,500.00' });
  const ft = await must('findTransfers', { token: T });
  ok(ft.pairs === 1, 'a matching out/in pair between own accounts becomes a transfer');
  const ids = (await must('list', { token: T, entity: 'transactions', month: PM })).rows.filter(t => /SPOTIFY|NETFLIX/.test(t.Description)).map(t => t.id);
  const bk = await must('bulkCategory', { token: T, ids, categoryId: C('Subscriptions') });
  ok(bk.updated === ids.length, 'bulk category');

  console.log('Insights, forecast and debt plan');
  const ins = await must('insights', { token: T });
  ok(ins.fees.count >= 2 && ins.declined.count === 1, 'fees and declined debit orders counted');
  ok(Array.isArray(ins.suggestions) && ins.emergency.target === 3, 'rule suggestions and emergency fund');
  const fc = await must('forecast', { token: T });
  ok(fc.months.length === 3 && fc.basedOn.length === 3, 'three-month forecast');
  const dp = await must('debtPlan', { token: T, extra: 500 });
  ok(dp.debts.length >= 1 && dp.avalanche && dp.avalanche.months > 0 && dp.snowball, 'debt plan with avalanche and snowball');
  const dp0 = await must('debtPlan', { token: T, extra: 0 }), dp2 = await must('debtPlan', { token: T, extra: 2000 });
  ok(dp2.avalanche.months < dp0.avalanche.months, 'paying extra gets you debt-free sooner');

  console.log('Goals, tasks and reviews');
  const goal = (await must('save', { token: T, entity: 'goals', data: { Title: 'Finish CFA level 1', Area: 'Learning', Horizon: 'This year', Measure: 'Tasks completed', Start: ymd0(-30), Due: ymd0(200) } })).id;
  const t1 = (await must('save', { token: T, entity: 'tasks', data: { GoalID: goal, Title: 'Study 6 hours', Due: ymd0(3), Repeat: 'Weekly' } })).id;
  await must('save', { token: T, entity: 'tasks', data: { GoalID: goal, Title: 'Book the exam', Due: ymd0(-2) } });
  let gg = (await must('get', { token: T, entity: 'goals', id: goal })).record;
  ok(gg.Progress === 0 && gg.TasksOpen === 2, 'new goal at 0% with 2 open tasks');
  await must('setTaskStatus', { token: T, id: t1, status: 'Done' });
  const tasks = (await must('list', { token: T, entity: 'tasks', filter: { GoalID: goal } })).rows;
  ok(tasks.length === 3 && tasks.some(t => t.Title === 'Study 6 hours' && t.Status === 'To do' && t.Due === ymd0(10)), 'finishing a weekly task creates next week\'s');
  gg = (await must('get', { token: T, entity: 'goals', id: goal })).record;
  ok(gg.Progress === 33 && gg.Expected !== null && gg.Pace, 'progress 1 of 3 with an expected line and pace');
  const run = (await must('save', { token: T, entity: 'goals', data: { Title: 'Run 10 km', Area: 'Health & fitness', Measure: 'Number I track', StartValue: 2, Target: 10, Due: ymd0(100) } })).id;
  await must('addCheckIn', { token: T, goalId: run, value: 6 });
  ok((await must('get', { token: T, entity: 'goals', id: run })).record.Progress === 50, 'a check-in moves a number goal (2 → 6 of 10 = 50%)');
  const fund = (await must('save', { token: T, entity: 'goals', data: { Title: 'Emergency fund', Measure: 'Money saved in an account', AccountID: sav, Target: 1000, Due: ymd0(100) } })).id;
  ok((await must('get', { token: T, entity: 'goals', id: fund })).record.Progress === 50, 'a money goal follows the account balance (R500 of R1 000)');
  const debtG = (await must('save', { token: T, entity: 'goals', data: { Title: 'Clear the card', Measure: 'Money saved in an account', AccountID: card, StartValue: -4000, Due: ymd0(300) } })).id;
  const dg = (await must('get', { token: T, entity: 'goals', id: debtG })).record;
  ok(dg.Progress > 0 && /owed/.test(dg.Detail), 'a debt goal counts down what is owed');
  ok(await refused('save', { token: T, entity: 'goals', data: { id: goal, ParentID: goal } }), 'a goal cannot be part of itself');
  const yp = await must('yearPlan', { token: T, year: new Date(ymd0(200)).getFullYear() });
  ok(yp.months.length === 12 && yp.areas.length >= 1, 'year plan with areas and 12 months');
  const rp = await must('reviewPrepare', { token: T, type: 'Monthly', period: PM });
  ok(rp.data.money.income === 20000 && Array.isArray(rp.data.tasks.done), 'review figures filled in');
  ok(await refused('save', { token: T, entity: 'reviews', data: { Type: 'Quarterly', Period: '2027-05' } }), 'quarterly review needs 2027-Q1 style');
  const rv = await must('save', { token: T, entity: 'reviews', data: { Type: 'Monthly', Period: PM, Wins: 'Kept to groceries', Score: 8, Status: 'Done' } });
  ok(JSON.parse(rv.record.Snapshot).money.income === 20000, 'finished review keeps a snapshot of the figures');
  ok(await refused('save', { token: T, entity: 'reviews', data: { Type: 'Monthly', Period: PM, Score: 11 } }), 'score must be 1 to 10');
  const roll = await must('rollYear', { token: T, from: yp.year, goalIds: [goal] });
  ok(roll.created.length === 1, 'goal carried into next year');

  console.log('Dashboard, reports and the bell');
  const dash = await must('dashboard', { token: T });
  ok(dash.kpis.netWorth !== undefined && dash.goals && dash.tasks && dash.statementDay, 'dashboard has money, goals, tasks and the money date');
  ok(dash.kpis.assets !== undefined && dash.kpis.liabilities !== undefined && Array.isArray(dash.budgetGroups) && dash.next && Array.isArray(dash.actions) && Array.isArray(dash.upcoming) && dash.thisMonth, 'dashboard answers the five questions (stand, budget, attention, goals, next) with actions and dates');
  const tcal = (await must('save', { token: T, entity: 'tasks', data: { Title: 'Pay medical aid', Due: ymd0(2) } })).id;
  await must('taskToCalendar', { token: T, id: tcal });
  const calm = await must('calendar', { token: T, month: ymd0(2).slice(0, 7) });
  ok(calm.items.some(i => i.kind === 'event' && i.title === 'Pay medical aid') && calm.items.some(i => i.kind === 'task' && i.title === 'Pay medical aid'), 'a task put in Google Calendar shows as a calendar event');
  ok(calm.items.some(i => i.kind === 'moneydate'), 'the money date shows on the calendar');
  const noDate = (await must('save', { token: T, entity: 'tasks', data: { Title: 'Someday' } })).id;
  ok(await refused('taskToCalendar', { token: T, id: noDate }), 'a task needs a date before it goes in the calendar');
  const reps = await must('report', { token: T, months: 6 });
  ok(['flow', 'netWorth', 'groups', 'categories', 'goals', 'tasks'].every(id => reps.sections.some(x => x.id === id)), 'reports: flow, net worth, groups, categories, goals, tasks');
  const al = await must('alerts', { token: T });
  ok(al.items.some(i => i.kind === 'task'), 'the bell lists overdue tasks');
  const sr = await must('search', { token: T, q: 'CFA' });
  ok(sr.results.some(x => x.entity === 'goals'), 'search finds goals');

  console.log('Starting data (private file)');
  const st = await must('importStarter', { token: T, data: JSON.stringify({ settings: { statement_day: '25', owner_name: 'Test' }, accounts: [{ name: 'Starter Bank', bank: 'Capitec', type: 'Savings', openingBalance: 100 }],
    categories: [{ name: 'Stokvel', kind: 'Savings', group: 'Savings & investments', budget: 3600 }, { name: 'Hair', group: 'Personal', kind: 'Expense', need: 'Want', budget: 80 }],
    rules: [{ keyword: 'HPY*CUT PRICE', category: 'Hair' }, { keyword: 'X', category: 'Nope' }], goals: [{ title: 'Starter goal', area: 'Finance', tasks: [{ title: 'Starter task', repeat: 'Monthly' }] }],
    statements: [{ account: 'Starter Bank', fileName: 's.csv', content: 'Date,Description,Amount\n' + pmY + '-' + pmM + '-11,HPY*CUT PRICE ROSEBANK,-80.00' }] }) });
  ok(st.accounts === 1 && st.categories === 1 && st.rules === 1 && st.goals === 1 && st.tasks === 1 && st.transactions === 1 && st.skipped.length === 1, 'starter file: new items added, existing category updated, bad rule skipped');
  const st2 = await must('importStarter', { token: T, data: JSON.stringify({ accounts: [{ name: 'Starter Bank' }], rules: [{ keyword: 'HPY*CUT PRICE', category: 'Hair' }], goals: [{ title: 'Starter goal' }] }) });
  ok(st2.accounts === 0 && st2.rules === 0 && st2.goals === 0, 'loading it twice does not create doubles');
  ok((await must('settings', { token: T })).values.statement_day === '25', 'settings from the starter file');
  ok((await must('list', { token: T, entity: 'transactions', month: PM })).rows.find(t => /CUT PRICE/.test(t.Description)).Category === 'Hair', 'starter statements are categorised by starter rules');
  ok(await refused('importStarter', { token: T, data: '{not json' }), 'invalid JSON refused');
  ok(await refused('saveSettings', { token: T, values: { statement_day: '40' } }), 'statement day must be 1 to 28');
  const cal = await must('saveSettings', { token: T, values: { statement_day: '24', reminder_time: '19:30', calendar_reminder: 'yes' } });
  ok(/day 24 of every month at 19:30/.test(cal.calendar), 'money date put in Google Calendar (day 24, 19:30)');
  ok(await refused('saveSettings', { token: T, values: { reminder_time: '7pm' } }), 'reminder time must look like 18:00');
  const daily = (await must('save', { token: T, entity: 'tasks', data: { Title: 'Read 20 pages', Due: ymd0(0), Repeat: 'Daily' } })).id;
  await must('setTaskStatus', { token: T, id: daily, status: 'Done' });
  ok((await must('list', { token: T, entity: 'tasks' })).rows.some(t => t.Title === 'Read 20 pages' && t.Status === 'To do' && t.Due === ymd0(1)), 'a daily task comes back tomorrow');

  console.log('Shared access');
  await must('saveUser', { token: T, email: 'partner@example.com', name: 'My Partner', profiles: ['partner'], tempPassword: 'Temp-pass-123' });
  await must('saveUser', { token: T, email: 'coach@example.com', name: 'My Coach', profiles: ['accountability'], tempPassword: 'Temp-pass-123' });
  await must('saveUser', { token: T, email: 'adviser@example.com', name: 'My Adviser', profiles: ['adviser'], tempPassword: 'Temp-pass-123' });
  const PT = await firstSignIn('partner@example.com', 'Temp-pass-123', 'Partner-own-pass-77');
  const CT = await firstSignIn('coach@example.com', 'Temp-pass-123', 'Coach-own-pass-777');
  const AT = await firstSignIn('adviser@example.com', 'Temp-pass-123', 'Advis-own-pass-777');
  ok((await must('me', { token: PT })).mfaEnabled, 'partner (sees money) had to set up an authenticator');
  ok(!(await must('me', { token: CT })).mfaRequired, 'accountability partner (goals only) does not need one');
  ok(await refused('list', { token: CT, entity: 'transactions' }), 'accountability partner cannot see transactions');
  ok(await refused('monthReport', { token: CT }), 'accountability partner cannot see the month');
  ok(!(await refused('list', { token: CT, entity: 'goals' })), 'accountability partner sees goals');
  ok(await refused('save', { token: CT, entity: 'goals', data: { Title: 'x' } }), 'accountability partner cannot change goals');
  const cd = await must('dashboard', { token: CT });
  ok(cd.kpis.income === undefined && cd.accounts === undefined, 'accountability partner\'s dashboard has no money');
  ok(!(await refused('list', { token: AT, entity: 'transactions', month: PM })), 'adviser can read transactions');
  ok(await refused('setCategory', { token: AT, id: friend.id, categoryId: C('Groceries') }), 'adviser cannot change anything');
  ok(await refused('importStatement', { token: AT, accountId: chq, fileName: 'a.csv', content: absa }), 'adviser cannot import');
  ok(!(await refused('setCategory', { token: PT, id: friend.id, categoryId: C('Family support') })), 'partner can categorise');
  ok(await refused('closeMonth', { token: PT, accountId: chq, month: PM }), 'partner cannot close months');
  ok(await refused('saveSettings', { token: PT, values: { owner_name: 'x' } }), 'partner cannot change settings');
  ok(await refused('saveUser', { token: PT, email: 'x@example.com', name: 'X Y', profiles: ['owner'], tempPassword: 'Temp-pass-123' }), 'partner cannot add people');
  ok(await refused('remove', { token: PT, entity: 'accounts', id: chq }), 'partner cannot delete accounts');

  console.log('Security');
  ok(await refused('save', { token: T, entity: 'transactions', data: { AccountID: chq, Date: ymd0(0), Description: 'x', Amount: 'abc' } }), 'non-numeric amount refused');
  const inj = await must('save', { token: T, entity: 'transactions', data: { AccountID: chq, Date: ymd0(0), Description: '=HYPERLINK("http://evil")', Amount: -1 } });
  ok((await get('/__safe?v=' + encodeURIComponent('=HYPERLINK("x")'))).v === "'=HYPERLINK(\"x\")" && inj.record.Description === '=HYPERLINK("http://evil")', 'formula injection neutralised (stored as text, shown as typed)');
  ok(await refused('get', { token: T, entity: 'transactions', id: 'TX-999999' }), 'unknown record: not found');
  ok(await refused('list', { token: T, entity: 'Users' }), 'unknown entity refused');
  ok(await refused('save', { token: T, entity: 'imports', data: { FileName: 'x' } }), 'imports cannot be created by hand');
  const m2 = await must('save', { token: T, entity: 'transactions', data: { id: inj.id, Key: 'hacked', ImportID: 'IMP-1', Note: 'ok' } });
  ok(m2.record.ImportID === '' && m2.record.Note === 'ok', 'system fields cannot be set (no mass assignment)');
  ok(await refused('remove', { token: T, entity: 'categories', id: C('Groceries') }), 'a category in use cannot be deleted');
  ok(await refused('remove', { token: T, entity: 'accounts', id: chq }), 'an account with transactions cannot be deleted');


  console.log('Pay month, red flags, money date');
  let fl = await must('flags', { token: T, month: PM });
  ok(Array.isArray(fl.flags), 'red flags for a month (' + fl.flags.length + ': ' + fl.flags.slice(0, 3).map(f => f.kind).join(', ') + ')');
  ok(fl.flags.every(f => ['red', 'amber', 'blue'].indexOf(f.level) !== -1 && f.title && f.href), 'every flag has a level, a title and a link');
  let md = await must('moneyDate', { token: T });
  ok(md.steps.length === 6 && md.steps.every(x => typeof x.done === 'boolean'), 'money date: six steps with done state');
  await must('markMoneyDate', { token: T, month: md.month, step: 'plan' });
  ok((await must('moneyDate', { token: T, month: md.month })).steps.find(x => x.key === 'plan').done, 'ticking "next month planned" sticks');
  const rr1 = await must('setupRoutine', { token: T, payday: 20 });
  const rr2 = await must('setupRoutine', { token: T, payday: 20 });
  ok(rr1.added === 6 && rr2.added === 0, 'routine tasks added once (' + rr1.added + ', then ' + rr2.added + ')');
  const rt = (await must('list', { token: T, entity: 'tasks', all: 1 })).rows.filter(t => /bank statements|Money date:/.test(t.Title));
  ok(rt.length === 2 && rt.every(t => t.Repeat === 'Monthly') && rt.some(t => /-20$/.test(t.Due)) && rt.some(t => /-21$/.test(t.Due)), 'import on the 20th and review on the 21st, monthly');
  const stg = await must('settings', { token: T });
  ok(stg.values.month_start_day === '20' && stg.values.statement_day === '20', 'pay month and money date set to payday');
  const cyc = new Date(); const curM = cyc.getDate() >= 20 ? shiftM(cyc.getFullYear() + '-' + String(cyc.getMonth() + 1).padStart(2, '0'), 1) : cyc.getFullYear() + '-' + String(cyc.getMonth() + 1).padStart(2, '0');
  const ep20 = await must('expensePlan', { token: T, month: curM });
  ok(ep20.start === shiftM(curM, -1) + '-20' && ep20.end === curM + '-19' && /20 .* to 19 /.test(ep20.range), 'a pay month runs from the 20th to the 19th: ' + ep20.range);
  const exR = ep20.items.find(i => i.id === ex1);
  ok(exR && exR.payDate === curM + '-02', 'day 2 falls in the month it ends in');
  const fam = (await must('save', { token: T, entity: 'expenses', data: { Name: 'Money for home', CategoryID: C('Rent or bond'), Amount: 500, Day: 25, Month: curM } })).id;
  ok((await must('expensePlan', { token: T, month: curM })).items.find(i => i.id === fam).payDate === shiftM(curM, -1) + '-25', 'day 25 falls in the month the pay month starts in');
  await must('saveSettings', { token: T, values: { month_start_day: '1' } });
  ok((await must('expensePlan', { token: T, month: curM })).start === curM + '-01', 'back to calendar months');
  console.log('Sample data');
  await get('/__seed?what=demo');
  const accs = (await must('list', { token: T, entity: 'accounts' })).rows;
  ok(accs.filter(a => a.Demo === 'yes').length === 4, 'four sample accounts, marked Demo');
  const sampleTx = (await must('list', { token: T, entity: 'transactions', all: 1 })).rows.filter(t => t.Demo === 'yes');
  ok(sampleTx.length > 200, 'sample statements imported through the real parsers (' + sampleTx.length + ')');
  await get('/__seed?what=removedemo');
  ok(!(await must('list', { token: T, entity: 'accounts' })).rows.some(a => a.Demo === 'yes') && !(await must('list', { token: T, entity: 'transactions', all: 1 })).rows.some(t => t.Demo === 'yes'), 'sample data removed completely; own data kept');
  ok((await must('list', { token: T, entity: 'accounts' })).rows.some(a => a.id === chq), 'own account still there');

  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error('ERROR', e); process.exit(1); });

function ymd0(days) { const d = new Date(Date.now() + days * 864e5); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
