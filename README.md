# Life Ledger

Personal finance and life planning in one private app: every bank statement in one place, a budget that
balances, net worth over time, and goals run like small projects with tasks you tick off. Built by
M-Tech Business Solutions as a personal system (no public website).

- **App:** ASP.NET Core 8 MVC (`LifeLedger/`), exported to static pages for GitHub Pages. Open `LifeLedger.sln`.
- **Backend:** Google Apps Script + a private Google Sheet (one tab per table) + a private Drive folder for statements.
  One paste file: `backend/apps-script/dist/LifeLedger-Backend.gs`. Steps: `backend/SETUP.md`.
- **Without a backend** (`Site:ApiUrl` empty) the same backend code runs in the browser with invented sample data.
- **Your own data never goes into this repository.** Accounts, categories, rules, budgets and past statements are
  loaded from a private starting-data JSON file on the Settings page; `.gitignore` blocks `_private/`, `.xlsm`, `.ofx`.

## The monthly money date
1. Download each account's statement as **CSV or OFX** into `Life Ledger Statements/<account>/` in Google Drive.
2. **Import statements → Import everything waiting.** Duplicates and closed months are skipped; files move to `Imported/`.
3. **Transactions:** give anything new a category; tick "always" and the payee sorts itself next month.
4. **Reconcile and close:** opening + movements must equal the statement's closing balance. Close the month.
5. **Review:** wins, lessons and next month's focus, with the figures filled in.

## Modules
| Area | What it does |
|---|---|
| Dashboard | This month so far, money date countdown, net worth, goals against where you should be, tasks this week, what needs you |
| This month | Budget against actual per category, 50/30/20 split, top payees, spending day by day |
| Import | CSV (ABSA, Standard Bank, FNB, Capitec, TymeBank, Nedbank, Discovery; with or without headings, debit/credit columns, comma decimals, "Cr/Dr") and OFX/QFX; preview before import; undo |
| Transactions | Filters, inline categories, "always" rules, bulk category, transfer detection, CSV export |
| Budget | Usual budget plus single-month changes, 3-month averages, zero-based check |
| Reconcile | Statement balances, running-balance gap finder, close and reopen months |
| Insights | Recurring payments, subscriptions, fees and declined debit orders, rising categories, where cutting pays, rule suggestions, emergency fund, 3-month forecast, avalanche/snowball debt plan |
| Goals | Life vision → long term → year → quarter → month; measures: tasks, a number, an account balance (savings or debt), spending under budget, done/not done; pace line |
| Tasks | Repeating tasks (weekly, monthly, quarterly, yearly) that recreate themselves; board and calendar |
| Year plan | Goals per area of life, quarters, tasks month by month; carry goals into next year |
| Reviews | Monthly, quarterly, yearly, with a snapshot of the figures |
| Reports | 12 charts with table view and CSV |
| People | Optional limited access: partner, financial adviser (read only), accountability partner (goals only) |

## Counting rules
Amounts are signed (money in +, money out −). Category kinds decide how money counts: Income, Expense, Savings,
Debt repayment, Transfer (never counted: card payments, moves between your own accounts) and Ignore.

## Develop and test
```bash
python3 scripts/build_backend.py                 # paste file, browser demo, app script
node backend/dev/mock-server.js &                # the real .gs files on in-memory Google services
node backend/dev/test-api.js                     # API tests
Site__ApiUrl= bash scripts/run_local.sh "…"      # serve on 127.0.0.1:5300 in demo mode
```
