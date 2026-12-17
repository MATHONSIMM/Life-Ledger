/* Tests for the speech-to-goals parser (LifeLedger/wwwroot/js/ll-parse.js). node backend/dev/test-parse.js */
const P = require('../../LifeLedger/wwwroot/js/ll-parse.js');
const now = new Date(2026, 11, 17);
const ctx = { now, accounts: [{ id: 'ACC-1', name: 'ABSA Credit Card', type: 'Credit card' }, { id: 'ACC-2', name: 'TymeBank', type: 'Savings' }, { id: 'ACC-3', name: 'Payflex', type: 'Buy now, pay later' }],
  debtKinds: ['Credit card', 'Personal loan', 'Buy now, pay later'], categories: [{ id: 'CAT-1', name: 'Dining Out', kind: 'Expense' }, { id: 'CAT-2', name: 'Groceries', kind: 'Expense' }] };
let pass = 0, fail = 0; const ok = (c, m) => { c ? pass++ : fail++; console.log((c ? '  ok  ' : '  FAIL ') + m); };
let r = P.parse('Okay so I want to save R30 000 for an emergency fund by June, and remind me to move R2 000 to TymeBank every payday. Also I want to run 10 km by the end of the year and gym every Monday.', ctx);
console.log(JSON.stringify(r, null, 0));
ok(r.length === 4, '4 items from one recording');
ok(r[0].type === 'goal' && r[0].kind === 'save' && r[0].target === 30000 && r[0].due === '2027-06-30' && r[0].area === 'Finance', 'save R30 000 by June 2027');
ok(r[1].type === 'task' && r[1].repeat === 'Monthly' && r[1].goalRef === 0, 'payday task, monthly, linked to the fund');
ok(r[2].type === 'goal' && r[2].kind === 'number' && r[2].target === 10 && r[2].unit === 'km' && r[2].due === '2027-12-31' && r[2].area === 'Health & fitness', 'run 10 km by year end');
ok(r[3].type === 'task' && r[3].repeat === 'Weekly' && r[3].due === '2026-12-21' && r[3].goalRef === 2, 'gym every Monday, linked to the run');
r = P.parse('My goal is to pay off my ABSA credit card by August. I want to spend less than R600 on dining out.', ctx);
ok(r[0].kind === 'debt' && r[0].accountId === 'ACC-1' && r[0].due === '2027-08-31', 'pay off the ABSA card by August');
ok(r[1].kind === 'limit' && r[1].target === 600 && r[1].categoryId === 'CAT-1', 'spend less than R600 on dining out');
r = P.parse('remind me to call mom tomorrow and read twenty pages every day', ctx);
ok(r.length === 2 && r[0].type === 'task' && r[0].due === '2026-12-18' && r[0].title === 'Call mom', 'call mom tomorrow');
ok(r[1].repeat === 'Daily' && /Read 20 pages/.test(r[1].title), 'read 20 pages every day (words to numbers)');
r = P.parse('I want to read 12 books next year and pass my CFA level one exam by June', ctx);
ok(r[0].kind === 'number' && r[0].target === 12 && r[0].due === '2027-12-31' && r[0].area === 'Learning', '12 books next year');
ok(r[1].type === 'goal' && r[1].area === 'Learning' && r[1].due === '2027-06-30', 'pass the CFA exam by June');
ok(P.amountIn(' save 30k ') === 30000 && P.amountIn(' r2.5k ') === 2500 && P.amountIn(' thirty thousand rand '.replace(/thirty thousand/, P.wordsToNumbers('thirty thousand'))) === 30000, 'amounts: 30k, R2.5k, thirty thousand rand');
ok(P.parse('get three paying clients for M-Tech by March', ctx)[0].area === 'Business (M-Tech)', 'business area');
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
