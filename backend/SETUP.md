# Connect Life Ledger to Google (Apps Script + Sheet)

The app runs on GitHub Pages. Your data lives only in your own Google account: one private Google Sheet
(one tab per table) and a private Drive folder for statements. Nothing personal is in the code or on GitHub.

## 1. Create the Sheet and the script
1. In Google Drive, create a folder `Life Ledger` and inside it a blank Google Sheet called `Life Ledger`.
2. In the Sheet: **Extensions > Apps Script**. Delete the sample code in `Code.gs`.
3. Paste the whole of `backend/apps-script/dist/LifeLedger-Backend.gs`, then **Save**.

## 2. Run setup (once)
1. Choose the function `setup` and click **Run**. Allow the permissions Google asks for (Sheets, Drive, email,
   triggers). If it only asked for permission, click **Run** again.
2. Setup creates every tab, the starter categories and rules, the secret keys (Script Properties), the
   `Life Ledger Statements` folder next to the Sheet, and a daily trigger that emails you on statement day.
3. Reload the Sheet. A **Life Ledger** menu appears (statements folders, import from Drive, sample data).

The account that ran setup is the owner (`OWNER_EMAIL`). Never copy the Script Properties anywhere else.

## 3. Deploy the web app
1. **Deploy > New deployment > Web app**. Execute as: **Me**. Who has access: **Anyone**
   (the app still needs your password and authenticator; "Anyone" only lets the browser reach the script).
2. Copy the URL that ends in `/exec` and put it in `LifeLedger/appsettings.json` as `Site:ApiUrl`, commit,
   and let GitHub Pages publish again.

## 4. Updating the backend later
Paste the new `LifeLedger-Backend.gs`, **Save**, then **Deploy > Manage deployments > pencil (Edit) >
Version: New version > Deploy**. Do not choose "New deployment": that changes the URL.

## 5. First sign-in
Open `…/portal/login/`, choose **Forgot or set password**, use the owner email, set a password, then set up an
authenticator app. Keep the recovery codes safe.

## 6. Load your starting data
**Settings > Your starting data > Load a starting-data file** and choose `life-ledger-starting-data.json`
(kept in the `_private` folder on your PC, never on GitHub). It adds your accounts, categories with budgets,
rules and the statements from the old Excel reconciler. Loading it twice does not create doubles.

## 7. Every month (statement day)
Download each account's statement as **CSV or OFX** into `Life Ledger Statements/<account name>/`, then in the app:
**Import statements > Import everything waiting**, sort anything new, **Reconcile and close**, write the review.

## 8. Sample data
**Life Ledger > Load sample data** adds invented accounts, statements and goals (all `Demo = yes`, shown as
"Sample"); **Remove sample data** deletes exactly those rows and keeps yours.
