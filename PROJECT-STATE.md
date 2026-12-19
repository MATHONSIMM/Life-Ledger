# Project state: Life Ledger

**Owner:** personal app · **Built by:** M-Tech Business Solutions
**Backend version:** 1.0.0 (`APP.version` in Core.gs; the app expects `NEED = '1.0.0'`)
**PC folder:** `C:\M-Tech Business Solutions Projects\PERSONAL FINANCE HUB` (suggested rename: `LIFE LEDGER`)
**Backend (live):** Google Sheet "Life Ledger" in Drive folder "My budget"; Apps Script web app connected 17 Dec 2026
**GitHub repo / Pages URL:** https://github.com/MATHONSIMM/Life-Ledger · https://mathonsimm.github.io/Life-Ledger/ (repo to be created)

## Done (16 Dec 2026, v1.0.0)
- Built on the M-Tech engine (from the Church Operations Centre): sign-in, Argon2id, TOTP, sessions, audit, bell, tour, reports.
- Money: accounts, statement parsers (CSV layouts + OFX), import preview/undo, Drive folder scan, rules ("always"), bulk,
  transfers, month report, budgets, reconcile/close with gap finder, insights, forecast, debt plan, net worth.
- Life: goals (5 horizons, 5 measures, pace), repeating tasks, check-ins, year plan, carry forward, reviews with snapshots.
- Sample data: 4 sample accounts, 7 months of statements in 4 file layouts, 7 goals.
- Private starting data from the Excel reconciler: `_private/life-ledger-starting-data.json` (outside git):
  6 accounts, 23 categories with budgets, 63 rules, Dec 2025 to Mar 2026 ABSA statements (215 transactions).
  Fixed from the workbook: right-hand report columns copying actuals, forecast month -2 = month -1, the "ai" keyword
  matching everything (now whole word), card payments counted as spending.

## 17 Dec 2026
- Personal use only: no People page in the menu, one demo button (shared-access code kept in the backend, unused).
- Simpler goals: title, area, "how will you know" (choices depend on the area), by when; extra fields only for that choice.
  Horizon and year are worked out from the date. Optional first steps, one per line.
- Simpler tasks: title, when (today, tomorrow, Sunday, date), repeat (once, daily, weekly, monthly), goal. Daily tasks added.
- Reminders: money date put in Google Calendar (statement day + reminder time, pop-ups the day before and at the time);
  bell items also show as phone/PC notifications when allowed (Settings > Notifications).
- Map transactions page (#/map): unmapped transactions grouped by payee, one tap maps the group, "remember" adds a
  mapping rule; count in the menu; "Rules" renamed "Mapping rules".
- Speak your goals and tasks: microphone button (browser speech recognition, en-ZA) or typing; parsed on the device
  by `wwwroot/js/ll-parse.js` (no AI service, nothing sent away); "Did you mean…" cards, saved only on "Yes".
- Tests: API 113 passed; parser 13 passed (`node backend/dev/test-parse.js`); browser: mapping a payee and
  adding 2 goals + 3 tasks by text checked in Chrome (demo). Microphone itself not tested here (needs a real device).

## 17 Dec 2026 (afternoon)
- Dashboard redesigned around five questions (from the user's mock-up): where do I stand (assets, liabilities, net
  worth), am I on budget (per group), what needs attention, goal progress, what next (today / week / month); KPI row,
  month picker, "Your next actions" checklist, upcoming dates, quick actions.
- Menu: Dashboard, Finances (opens/closes), Goals and plan (opens/closes), Tasks, Calendar, Settings; state remembered;
  "This month" card in the sidebar (reconciled or not, days to month-end).
- Google Calendar: Calendar page (month grid + coming up) merges Google Calendar events (default calendar, read only),
  tasks, goal deadlines, money date, expected debit orders and income; a task can be put in Google Calendar
  (repeating tasks repeat there). Setting show_google_calendar.
- Tests: API 117 passed, parser 13 passed. Not tested against the real Google Calendar (needs the live backend).

## Tests (16 Dec 2026)
- API: 105 passed, 0 failed (`node backend/dev/test-api.js` against the mock server).
- Browser (demo, Chrome): dashboard, month, transactions, import, reconcile, budget, insights, goals, goal page,
  year plan, review open with no console errors.
- Private file loaded on the mock: Jan and Mar 2026 balance to the cent; Feb shows a R50 gap the workbook data also has.
- Not tested: the real Google runtime (Apps Script quotas, real Drive, email reminder trigger).

## Open items
- Create the GitHub repo `Life-Ledger` (private recommended) so the code can be pushed; turn on Pages (GitHub Actions).
- Create the Google Sheet + Apps Script, paste `LifeLedger-Backend.gs`, run setup, deploy, set `Site:ApiUrl`.
- Load `_private/life-ledger-starting-data.json` on Settings; then add 2027 goals.
- Later: PDF statement reading, payday-based budget months, investment holdings (Satrix/EasyEquities).

## 17 Dec (night)
- Import: add-an-account (bank + type, auto name) from the Import page and from the file row; "Load my starting data" card when there are no accounts.
- Drive: each account gets its folder when added; uploads and Drive imports saved as <account>/<year>/<account> - <Mon YYYY>.csv. Backend 1.1.0.
- Monthly expenses page (#/expenses): typed-in expected bills (every month or one month only, due day, payee words), one-month amounts, paid status from statements; expenses set their category budget; planned vs actual vs 3-month average. Backend 1.2.0 (new Expenses tab, made automatically). API tests 126.

## 19 Dec
- Monthly expenses: pay date per row (one month only, or the usual day), "Paid" button (marked paid until the statement shows it), regular payments found in statements added in one tap. Backend 1.3.0.
- Voice: filler removed (greetings, um, "I think", "can you", repeated and cut-off words); short subject as the title, the rest as details (Notes), reason as Why; follow-on sentences join the item before. test-parse 20.
- Import: account guessed from file name / bank / last used. Phone layout fixes (insights, reconcile, month picker). All 23 pages checked desktop + phone, no errors. API tests 131.
- Dark theme is now Graphite (neutral charcoal #0e1012/#16191c, green accent #34d399, gold #f5b544); old red/green-tinted dark colours replaced. Phone: month picker on its own line.

## 19 Dec (night)
- Money date page (#/moneydate): six steps for the month, one-tap routine setup (pay month from payday, import task on payday 07:00, review next day 18:00, four one-off tasks), red flags inline.
- Pay month: setting month_start_day (period_ is now the money month; calPeriod_ for calendar; monthStart_/monthEnd_/cycleDate_/monthRange_).
- Red flags (redFlags_): over budget, more than usual, watched categories, instalments (Payflex etc.), paid by hand every month (automate), paid 3+ times. On the dashboard and money date; Watch it / Add to monthly expenses.
- Dashboard tabs (less scrolling), KPI cards swipe on phone. Savings calculator (#/calculator). Menu: Goals, Tasks, Money date, Calendar at the top. Tables scroll inside their own box. Backend 1.4.0, API tests 142.
- Demo mode for showing the app: /portal/login/?demo=1 (go=1 opens it straight away) runs the browser demo with sample data even though the real backend is connected; signing out of the demo leaves the real session alone. Login page has "Open the demo with sample data". Phone: closed menu no longer casts a shadow.
