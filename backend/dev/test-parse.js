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

console.log('Speech the way people talk');
r = P.parse('Hi, um, I think I want you to remind me to to pay the rent on Friday because the landlord asked for it early. He said he is travelling next week.', ctx);
console.log(JSON.stringify(r));
ok(r.length === 1 && r[0].type === 'task' && r[0].title === 'Pay the rent', 'greeting, um, "I think", "I want you to" and the stutter are dropped; subject is short: ' + (r[0] && r[0].title));
ok(r[0] && /landlord asked for it early/.test(r[0].description || '') && /travelling/.test(r[0].description || ''), 'the explanation goes into the description, including the follow-on sentence');
ok(r[0] && /^The landlord asked/.test(r[0].why || ''), 'the reason is picked up: ' + (r[0] && r[0].why));
r = P.parse('hello claude, okay so basically my goal is to save R5 000 for my mom\'s birthday present by March, you know, so that I can buy her something nice', ctx);
ok(r.length === 1 && r[0].type === 'goal' && r[0].title === "Save R5 000 for my mom's birthday present" && r[0].target === 5000 && r[0].due === '2027-03-31', 'goal subject without the filler: ' + (r[0] && r[0].title));
ok(r[0] && /buy her something nice/i.test(r[0].why || ''), 'goal why from "so that…"');
r = P.parse('I I want I want to finish the the dissertation chapter two draft and send it to my supervisor and the external examiner before the end of January', ctx);
ok(r[0] && r[0].title.split(' ').length <= 8 && /^Finish the dissertation chapter 2 draft/.test(r[0].title) && !!r[0].description, 'repeated words removed, long clause gets a short subject and a description: ' + (r[0] && r[0].title));
ok(P.tidy('can you please, um, remind me to call home').indexOf('um') === -1 && P.tidy('i would like to read') === 'i would like to read', 'tidy keeps "would like to" (only "like" as filler goes)');
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
