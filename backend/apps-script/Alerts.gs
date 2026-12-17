/* =====================================================================
 * Life Ledger: dashboard, reports (charts + tables + CSV) and the bell.
 * ===================================================================== */

function dashboard_(b) {
  const user = requireUser_(b.token);
  const C = p => can_(user, p);
  const out = { name: setting_('owner_name'), theme: setting_('year_theme'), kpis: {}, charts: {}, attention: [], today: ymd_(new Date()) };
  const today = startOfToday_();
  if (C('money.view')) {
    const txs = readTable_('Transactions'), month = latestMonth_();
    const s = monthSummary_(month, txs), p = monthSummary_(monthShift_(month, -1), txs);
    out.month = month; out.monthLabel = monthLabel_(month);
    Object.assign(out.kpis, { income: s.income, spent: s.expenses, saved: s.savings, debt: s.debt, left: s.left, savingsRate: s.savingsRate, budgetOut: s.budgetOut,
      prevSpent: p.expenses, prevIncome: p.income, savingsTarget: Number(setting_('savings_target_pct')) || 0 });
    const months = monthKeys_(6, month);
    out.charts.flow = months.map(k => { const x = monthSummary_(k, txs); return { k, label: monthLabel_(k), income: Math.round(x.income), spent: Math.round(x.expenses), saved: Math.round(x.savings + x.debt) }; });
    const nw = netWorthSeries_(monthKeys_(12, month));
    out.charts.netWorth = nw.map(x => ({ k: x.month, label: monthLabel_(x.month), net: Math.round(x.net), assets: Math.round(x.assets), debts: Math.round(x.debts) }));
    out.kpis.netWorth = nw[nw.length - 1].net; out.kpis.netWorthChange = round2_(nw[nw.length - 1].net - nw[nw.length - 2].net);
    const rep = monthReport_({ token: b.token, month });
    const groups = {}; rep.lines.filter(l => l.kind === 'Expense').forEach(l => { groups[l.group] = (groups[l.group] || 0) + l.actual; });
    if (rep.uncategorised.amount) groups['Not categorised'] = rep.uncategorised.amount;
    out.charts.groups = Object.keys(groups).map(k => ({ name: k, amount: round2_(groups[k]) })).filter(x => x.amount > 0).sort((a, c) => c.amount - a.amount);
    out.budget = rep.lines.filter(l => l.kind !== 'Income' && l.budget).sort((a, c) => (c.pct || 0) - (a.pct || 0)).slice(0, 8);
    out.accounts = readTable_('Accounts').filter(a => a.Status !== 'Closed').map(a => Object.assign({ id: a.AccountID, name: plain_(a.Name), bank: a.Bank, type: a.Type, color: a.Color || '' }, accountState_(a)));
    const unc = txs.filter(t => !t.CategoryID).length;
    if (unc) out.attention.push({ kind: 'money', text: unc + ' transaction' + (unc === 1 ? ' has' : 's have') + ' no category', href: '#/transactions?uncategorised=1', action: 'Sort them' });
    const over = rep.lines.filter(l => l.status === 'Over' && l.kind === 'Expense');
    if (over.length) out.attention.push({ kind: 'budget', text: over.length + ' categor' + (over.length === 1 ? 'y is' : 'ies are') + ' over budget in ' + monthLabel_(month) + ': ' + over.slice(0, 3).map(l => l.name).join(', '), href: '#/month?m=' + month, action: 'See the month' });
    const prevM = monthShift_(period_(new Date()), -1);
    const openPrev = readTable_('Accounts').filter(a => a.Status !== 'Closed' && txs.some(t => t.AccountID === a.AccountID && period_(t.Date) === prevM) && !isClosed_(a.AccountID, prevM));
    if (openPrev.length && new Date().getDate() >= Number(setting_('statement_day') || 1)) out.attention.push({ kind: 'reconcile', text: monthLabel_(prevM) + ' is not closed for ' + openPrev.length + ' account' + (openPrev.length === 1 ? '' : 's'), href: '#/reconcile?m=' + prevM, action: 'Reconcile' });
    const stale = out.accounts.filter(a => a.TxCount && a.LastStatement && day_(a.LastStatement) < today - 40 * 864e5);
    if (stale.length) out.attention.push({ kind: 'import', text: 'No statement in the last 40 days for ' + stale.map(a => a.name).slice(0, 3).join(', '), href: '#/import', action: 'Import' });
    out.statementDay = statementDayInfo_();
  }
  if (C('goals.view')) {
    const goals = readTable_('Goals').filter(g => g.Status !== 'Done' && g.Status !== 'Dropped' && g.Horizon !== 'Life vision');
    out.goals = goals.map(g => Object.assign({ id: g.GoalID, title: plain_(g.Title), area: g.Area, horizon: g.Horizon, due: ymd_(g.Due), color: g.Color || AREA_COLORS[g.Area] || '' }, goalProgress_(g)))
      .sort((a, c) => (HORIZONS.indexOf(a.horizon) - HORIZONS.indexOf(c.horizon)) || (a.Progress - c.Progress)).slice(0, 8);
    const tasks = readTable_('Tasks').filter(t => t.Status !== 'Done');
    const week = today + 7 * 864e5;
    out.tasks = tasks.filter(t => t.Due && day_(t.Due) < week).sort((a, c) => day_(a.Due) - day_(c.Due)).slice(0, 10).map(t => view_('tasks', t, user));
    out.kpis.tasksOpen = tasks.length; out.kpis.tasksLate = tasks.filter(t => t.Due && day_(t.Due) < today).length;
    out.kpis.goalsActive = goals.length;
    const year = new Date().getFullYear();
    const yearGoals = readTable_('Goals').filter(g => Number(g.Year) === year && g.Status !== 'Dropped');
    out.kpis.yearProgress = yearGoals.length ? Math.round(yearGoals.reduce((s, g) => s + goalProgress_(g).Progress, 0) / yearGoals.length) : 0;
    if (out.kpis.tasksLate) out.attention.push({ kind: 'tasks', text: out.kpis.tasksLate + ' task' + (out.kpis.tasksLate === 1 ? ' is' : 's are') + ' overdue', href: '#/tasks?late=1', action: 'Open tasks' });
    const behind = out.goals.filter(g => g.Pace === 'Behind' || g.Pace === 'Past due');
    if (behind.length) out.attention.push({ kind: 'goals', text: behind.length + ' goal' + (behind.length === 1 ? ' is' : 's are') + ' behind: ' + behind.slice(0, 2).map(g => g.title).join(', '), href: '#/goals', action: 'Look at goals' });
    const lastMonth = period_(new Date(new Date().getFullYear(), new Date().getMonth() - 1, 1));
    if (!readTable_('Reviews').some(r => r.Type === 'Monthly' && plain_(r.Period) === lastMonth && r.Status === 'Done')) out.attention.push({ kind: 'review', text: 'Your review of ' + monthLabel_(lastMonth) + ' is waiting', href: '#/review?type=Monthly&period=' + lastMonth, action: 'Start the review' });
  }
  out.names = namesMap_(user); out.colors = colorsMap_();
  return out;
}

/** The monthly money date: when it is, and what is still to do for last month. */
function statementDayInfo_() {
  const day = Math.max(1, Math.min(28, Number(setting_('statement_day')) || 1));
  const now = new Date(); let next = new Date(now.getFullYear(), now.getMonth(), day);
  if (next.getTime() < startOfToday_()) next = new Date(now.getFullYear(), now.getMonth() + 1, day);
  return { day, next: ymd_(next), daysAway: Math.round((next.getTime() - startOfToday_()) / 864e5) };
}

/** Reports for the Reports page. Each section has a chart hint and a table; the browser draws them and makes the CSV. */
function report_(b) {
  const user = requirePerm_(b.token, 'reports.view');
  const C = p => can_(user, p);
  const endM = /^\d{4}-\d{2}$/.test(String(b.to || '')) ? String(b.to) : latestMonth_();
  const n = Math.max(3, Math.min(24, Number(b.months) || 12));
  const months = monthKeys_(n, endM);
  const out = { from: months[0], to: endM, generated: iso_(new Date()), sections: [] };
  if (C('money.view')) {
    const txs = readTable_('Transactions'), cats = catMap_();
    const sums = months.map(m => monthSummary_(m, txs));
    out.sections.push({ id: 'flow', title: 'Income, spending and saving by month', chart: 'bars', money: true, columns: ['Month', 'Income', 'Spending', 'Saved', 'Debt repaid', 'Left over'],
      rows: sums.map(s => [monthLabel_(s.month), s.income, s.expenses, s.savings, s.debt, s.left]), totals: ['Total', round2_(sums.reduce((a, s) => a + s.income, 0)), round2_(sums.reduce((a, s) => a + s.expenses, 0)), round2_(sums.reduce((a, s) => a + s.savings, 0)), round2_(sums.reduce((a, s) => a + s.debt, 0)), round2_(sums.reduce((a, s) => a + s.left, 0))] });
    out.sections.push({ id: 'savingsRate', title: 'Savings rate by month (%)', chart: 'line', columns: ['Month', 'Savings rate %', 'Target %'], rows: sums.map(s => [monthLabel_(s.month), s.savingsRate, Number(setting_('savings_target_pct')) || 0]) });
    const nw = netWorthSeries_(months);
    out.sections.push({ id: 'netWorth', title: 'Net worth', chart: 'line', money: true, columns: ['Month', 'Net worth', 'What you own', 'What you owe'], rows: nw.map(x => [monthLabel_(x.month), x.net, x.assets, x.debts]) });
    const groupT = {}; GROUPS.forEach(g => { groupT[g] = months.map(() => 0); });
    months.forEach((m, i) => { const t = monthTotals_(m, txs); Object.keys(t).forEach(id => { const c = cats[id]; if (!c || c.Kind !== 'Expense') return; groupT[c.Group][i] += -t[id]; }); });
    const gRows = GROUPS.filter(g => groupT[g].some(v => v)).map(g => [g].concat(groupT[g].map(round2_)).concat([round2_(groupT[g].reduce((a, v) => a + v, 0))]));
    out.sections.push({ id: 'groups', title: 'Spending by group', chart: 'stacked', money: true, columns: ['Group'].concat(months.map(monthLabel_)).concat(['Total']), rows: gRows });
    const catRows = readTable_('Categories').filter(c => c.Kind === 'Expense').map(c => {
      const v = months.map(m => used_(c, monthTotals_(m, txs)[c.CategoryID] || 0)); const tot = v.reduce((a, x) => a + x, 0);
      return [plain_(c.Name), c.Group, round2_(tot), round2_(tot / months.length), c.Budget === '' ? '' : num_(c.Budget)];
    }).filter(r => r[2]).sort((a, c) => c[2] - a[2]);
    out.sections.push({ id: 'categories', title: 'Spending per category', chart: 'hbar', money: true, columns: ['Category', 'Group', 'Total', 'Average a month', 'Usual budget'], rows: catRows });
    const merch = {}; txs.forEach(t => { if (months.indexOf(period_(t.Date)) === -1 || num_(t.Amount) >= 0) return; const c = cats[t.CategoryID]; if (c && c.Kind !== 'Expense') return; const k = plain_(t.Merchant) || titleCase_(merchantKey_(t.Description)); const x = merch[k] || (merch[k] = [k, 0, 0]); x[1]++; x[2] += -num_(t.Amount); });
    out.sections.push({ id: 'merchants', title: 'Where the money went (top 20 payees)', chart: 'hbar', money: true, valueCol: 2, columns: ['Payee', 'Times', 'Total'], rows: Object.keys(merch).map(k => [merch[k][0], merch[k][1], round2_(merch[k][2])]).sort((a, c) => c[2] - a[2]).slice(0, 20) });
    const needs = sums.map(s => [monthLabel_(s.month), s.income ? Math.round(s.needs / s.income * 100) : 0, s.income ? Math.round(s.wants / s.income * 100) : 0, s.income ? Math.round((s.savings + s.debt) / s.income * 100) : 0]);
    out.sections.push({ id: 'rule503020', title: 'Needs, wants and saving as % of income (50/30/20)', chart: 'stackedCols', columns: ['Month', 'Needs %', 'Wants %', 'Saving and debt %'], rows: needs });
    out.sections.push({ id: 'accounts', title: 'Accounts', chart: 'none', money: true, columns: ['Account', 'Bank', 'Type', 'Balance', 'Last statement', 'Transactions'],
      rows: readTable_('Accounts').filter(a => a.Status !== 'Closed').map(a => { const s = accountState_(a); return [plain_(a.Name), a.Bank, a.Type, s.Balance, s.LastStatement, s.TxCount]; }) });
  }
  if (C('goals.view')) {
    const goals = readTable_('Goals').filter(g => g.Status !== 'Dropped' && g.Horizon !== 'Life vision');
    out.sections.push({ id: 'goals', title: 'Goals: progress against where you should be', chart: 'progress', columns: ['Goal', 'Area', 'Horizon', 'Progress %', 'Expected %', 'Pace', 'Status', 'Due'],
      rows: goals.map(g => { const p = goalProgress_(g); return [plain_(g.Title), g.Area, g.Horizon, p.Progress, p.Expected === null ? '' : p.Expected, p.Pace, g.Status, ymd_(g.Due)]; }) });
    const area = {}; goals.forEach(g => { const a = area[g.Area] || (area[g.Area] = [g.Area, 0, 0, 0]); a[1]++; if (g.Status === 'Done') a[2]++; a[3] += goalProgress_(g).Progress; });
    out.sections.push({ id: 'areas', title: 'Goals by area of life', chart: 'hbar', valueCol: 3, columns: ['Area', 'Goals', 'Done', 'Average progress %'], rows: Object.keys(area).map(k => [k, area[k][1], area[k][2], Math.round(area[k][3] / area[k][1])]) });
    const tasks = readTable_('Tasks');
    out.sections.push({ id: 'tasks', title: 'Tasks finished and due by month', chart: 'bars', columns: ['Month', 'Finished', 'Due', 'Still open'], rows: months.map(m => [monthLabel_(m), tasks.filter(t => t.Status === 'Done' && period_(t.Completed) === m).length, tasks.filter(t => period_(t.Due) === m).length, tasks.filter(t => period_(t.Due) === m && t.Status !== 'Done').length]) });
  }
  // money columns as indexes (the browser formats those as rands)
  out.sections.forEach(sec => { if (sec.money === true) sec.money = sec.columns.map((c, i) => i).filter(i => i > 0 && !/Times|Transactions|%|Last statement|Bank|Type|Group/.test(sec.columns[i])); else if (!sec.money) sec.money = []; });
  return out;
}

/** The bell: what needs attention now. Stable keys let the browser tell new items from seen ones. */
function alerts_(b) {
  const user = requireUser_(b.token);
  const C = p => can_(user, p), out = [];
  const t = v => { const d = v instanceof Date ? v : new Date(v); return isNaN(d) ? '' : iso_(d); };
  const push = o => out.push(Object.assign({ priority: 'normal' }, o));
  const today = startOfToday_();
  if (C('money.view')) {
    const sd = statementDayInfo_();
    if (sd.daysAway <= 1) push({ key: 'statementday:' + sd.next, kind: 'money', icon: 'calendar', priority: 'high', title: sd.daysAway === 0 ? 'Statement day is today' : 'Statement day is tomorrow',
      text: 'Download this month\'s statements into your statements folder, then import, sort and close the month.', time: t(sd.next), href: '#/import', action: 'Start' });
    const unc = readTable_('Transactions').filter(x => !x.CategoryID);
    if (unc.length) push({ key: 'uncat:' + unc.length, kind: 'money', icon: 'tag', title: unc.length + ' transaction' + (unc.length === 1 ? '' : 's') + ' to sort', text: 'Give them a category. Choosing "always" teaches Life Ledger the payee for next month.', time: t(new Date()), href: '#/transactions?uncategorised=1', action: 'Sort' });
    const month = latestMonth_(), rep = monthReport_({ token: b.token, month });
    rep.lines.filter(l => l.kind === 'Expense' && l.status === 'Over').forEach(l => push({ key: 'over:' + month + ':' + l.id, kind: 'budget', icon: 'alert', title: l.name + ' is over budget',
      text: zar_(l.actual) + ' of ' + zar_(l.budget) + ' in ' + monthLabel_(month) + '.', time: t(new Date()), href: '#/categories/' + l.id, action: 'Open' }));
    const declined = readTable_('Transactions').filter(x => /DECLIN/i.test(plain_(x.Description)) && day_(x.Date) >= today - 30 * 864e5);
    if (declined.length) push({ key: 'declined:' + declined.length + ':' + month, kind: 'money', icon: 'info', title: declined.length + ' declined transaction fee' + (declined.length === 1 ? '' : 's'), text: 'Declined debit orders cost money. Check the balance before debit order days.', time: t(new Date()), href: '#/transactions?q=declin', action: 'See them' });
  }
  if (C('goals.view')) {
    readTable_('Tasks').filter(x => x.Status !== 'Done' && x.Due && day_(x.Due) <= today + 3 * 864e5).forEach(x => {
      const late = day_(x.Due) < today;
      push({ key: 'task:' + x.TaskID + ':' + ymd_(x.Due), kind: 'task', icon: 'checksquare', priority: late ? 'high' : 'normal', title: late ? 'Task overdue' : 'Task due soon', text: plain_(x.Title) + ' (due ' + ymd_(x.Due) + ').', time: t(x.Due), href: '#/tasks/' + x.TaskID, action: 'Open task' });
    });
    readTable_('Goals').filter(g => g.Status !== 'Done' && g.Status !== 'Dropped' && g.Horizon !== 'Life vision').forEach(g => { const p = goalProgress_(g); if (p.Pace === 'Behind' || p.Pace === 'Past due') push({ key: 'goal:' + g.GoalID + ':' + p.Pace, kind: 'goal', icon: 'target', title: 'Goal ' + p.Pace.toLowerCase() + ': ' + plain_(g.Title), text: p.Progress + '% done, ' + p.Expected + '% expected by now. ' + (p.NextTask ? 'Next: ' + p.NextTask + '.' : 'Add the next task.'), time: t(new Date()), href: '#/goals/' + g.GoalID, action: 'Open goal' }); });
  }
  out.sort((a, c) => (a.priority === c.priority ? 0 : a.priority === 'high' ? -1 : 1) || String(c.time).localeCompare(String(a.time)));
  return { items: out.slice(0, 40), total: out.length, at: iso_(new Date()) };
}

/** Optional: a daily trigger emails a reminder on statement day (installed by setup when review_reminder = yes). */
function statementDayReminder() {
  if (String(setting_('review_reminder')).toLowerCase() !== 'yes') return;
  if (new Date().getDate() !== (Number(setting_('statement_day')) || 1)) return;
  const owner = PropertiesService.getScriptProperties().getProperty('OWNER_EMAIL'); if (!owner) return;
  const site = PropertiesService.getScriptProperties().getProperty('SITE_URL') || '';
  sendMail_(owner, 'Statement day: ' + monthLabel_(period_(new Date(new Date().getFullYear(), new Date().getMonth() - 1, 1))),
    '<p>It is your money date.</p><ol><li>Download last month\'s statements (CSV or OFX) into your <strong>' + esc_(setting_('statements_folder')) + '</strong> folder in Google Drive.</li><li>Open Life Ledger and choose <strong>Import from Drive</strong>.</li><li>Sort anything without a category, reconcile, and close the month.</li><li>Write your monthly review.</li></ol>' + (site ? '<p><a href="' + esc_(site) + '/portal/">Open Life Ledger</a></p>' : ''));
}

/**
 * Phone reminders through Google Calendar: one repeating event on the money date (statement day) with pop-up
 * reminders the day before and at the chosen time. The Google Calendar app on the phone shows them as notifications.
 * Re-created whenever the statement day, reminder time or the yes/no setting changes.
 */
function syncCalendar_() {
  const props = PropertiesService.getScriptProperties();
  try {
    const cal = CalendarApp.getDefaultCalendar();
    const old = props.getProperty('CALENDAR_SERIES_ID');
    if (old) { try { const s = cal.getEventSeriesById(old); if (s) s.deleteEventSeries(); } catch (e) { /* already gone */ } props.deleteProperty('CALENDAR_SERIES_ID'); }
    if (String(setting_('calendar_reminder')).toLowerCase() === 'no') return 'Calendar reminder is off.';
    const day = Math.max(1, Math.min(28, Number(setting_('statement_day')) || 1));
    const tm = String(setting_('reminder_time') || '18:00').split(':').map(Number);
    const hh = isFinite(tm[0]) ? tm[0] : 18, mm = isFinite(tm[1]) ? tm[1] : 0;
    const now = new Date(); let start = new Date(now.getFullYear(), now.getMonth(), day, hh, mm);
    if (start.getTime() < now.getTime()) start = new Date(now.getFullYear(), now.getMonth() + 1, day, hh, mm);
    const end = new Date(start.getTime() + 60 * 60000);
    const site = props.getProperty('SITE_URL') || '';
    const series = cal.createEventSeries('Life Ledger: money date', start, end, CalendarApp.newRecurrence().addMonthlyRule().onlyOnMonthDay(day),
      { description: '1. Download last month\'s statements (CSV or OFX) into your ' + setting_('statements_folder') + ' folder.\n2. Open Life Ledger: import, sort, reconcile and close the month.\n3. Write the monthly review.' + (site ? '\n\n' + site + '/portal/' : '') });
    try { series.removeAllReminders(); } catch (e) { /* none */ }
    series.addPopupReminder(0); series.addPopupReminder(24 * 60);
    props.setProperty('CALENDAR_SERIES_ID', series.getId());
    return 'Your money date is in Google Calendar: day ' + day + ' of every month at ' + ('0' + hh).slice(-2) + ':' + ('0' + mm).slice(-2) + ', with a reminder the day before.';
  } catch (e) { return 'Could not reach Google Calendar yet. Run setup once from the Sheet to allow it.'; }
}
function syncCalendarAction_(b) { requirePerm_(b.token, 'settings.manage'); return { calendar: syncCalendar_() }; }

Object.assign(ACTIONS, { dashboard: dashboard_, report: report_, alerts: alerts_, syncCalendar: syncCalendarAction_ });
