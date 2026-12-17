# Project state: Life Ledger

**Owner:** personal app · **Built by:** M-Tech Business Solutions
**Backend version:** 1.0.0 (`APP.version` in Core.gs; the app expects `NEED = '1.0.0'`)
**PC folder:** `C:\M-Tech Business Solutions Projects\PERSONAL FINANCE HUB` (suggested rename: `LIFE LEDGER`)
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
