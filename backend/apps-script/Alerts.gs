/* =====================================================================
 * Life Ledger: dashboard, reports (charts + tables + CSV) and the bell.
 * ===================================================================== */

function dashboard_(b) {
  const user = requireUser_(b.token);
  const C = p => can_(user, p);
  const now = new Date(), today = startOfToday_(), todayS = ymd_(now);
  const out = { name: setting_('owner_name'), theme: setting_('year_theme'), kpis: {}, charts: {}, attention: [], actions: [], today: todayS };
  if (C('money.view')) {
    const txs = readTable_('Transactions');
    const month = /^\d{4}-\d{2}$/.test(String(b.month || '')) ? String(b.month) : period_(now);
    const prevM = monthShift_(month, -1);
    out.month = month; out.monthLabel = monthLabel_(month); out.months = dataMonths_();
    const s = monthSummary_(month, txs), p = monthSummary_(prevM, txs);
    const rep = monthReport_({ token: b.token, month });
    const exp = rep.lines.filter(l => l.kind === 'Expense');
    const budgetExp = round2_(exp.reduce((a, l) => a + l.budget, 0));
    // 1. where do I stand: assets, liabilities, net worth at month end, and the month before
    const nw = netWorthSeries_([prevM, month]);
    Object.assign(out.kpis, { netWorth: nw[1].net, netWorthPrev: nw[0].net, netWorthChange: round2_(nw[1].net - nw[0].net),
      netWorthPct: nw[0].net ? Math.round((nw[1].net - nw[0].net) / Math.abs(nw[0].net) * 1000) / 10 : 0,
      assets: nw[1].assets, liabilities: nw[1].debts, spent: s.expenses, prevSpent: p.expenses, budgetSpend: budgetExp,
      spendVsBudgetPct: budgetExp ? Math.round((s.expenses - budgetExp) / budgetExp * 1000) / 10 : 0,
      budgetUsedPct: budgetExp ? Math.round(s.expenses / budgetExp * 100) : 0, income: s.income, saved: s.savings, left: s.left, savingsRate: s.savingsRate });
    // 2. spending against budget per group
    const groups = {};
    exp.forEach(l => { const g = groups[l.group] || (groups[l.group] = { name: l.group, actual: 0, budget: 0 }); g.actual += l.actual; g.budget += l.budget; });
    if (rep.uncategorised.amount) groups['Not mapped yet'] = { name: 'Not mapped yet', actual: rep.uncategorised.amount, budget: 0 };
    out.budgetGroups = Object.keys(groups).map(k => ({ name: k, actual: round2_(groups[k].actual), budget: round2_(groups[k].budget), pct: groups[k].budget ? Math.round(groups[k].actual / groups[k].budget * 100) : null }))
      .filter(g => g.actual || g.budget).sort((a, c) => c.budget - a.budget || c.actual - a.actual);
    // money flow for the small chart
    out.charts.flow = monthKeys_(6, month).map(k => { const x = monthSummary_(k, txs); return { k, label: monthLabel_(k), income: Math.round(x.income), spent: Math.round(x.expenses), saved: Math.round(x.savings + x.debt) }; });
    // 3. what needs my attention
    const accs = readTable_('Accounts').filter(a => a.Status !== 'Closed');
    const recMonth = month < period_(now) ? month : prevM;
    const notRec = accs.filter(a => txs.some(t => t.AccountID === a.AccountID && period_(t.Date) === recMonth) && !isClosed_(a.AccountID, recMonth));
    if (notRec.length) out.attention.push({ kind: 'reconcile', icon: 'alert', text: notRec.length + ' account' + (notRec.length === 1 ? '' : 's') + ' not yet reconciled for ' + monthLabel_(recMonth), href: '#/reconcile?m=' + recMonth });
    const unc = txs.filter(t => !t.CategoryID);
    if (unc.length) out.attention.push({ kind: 'map', icon: 'tag', text: unc.length + ' unmapped transaction' + (unc.length === 1 ? '' : 's') + ' (' + zar_(Math.abs(unc.reduce((a, t) => a + num_(t.Amount), 0))) + ')', href: '#/map' });
    const up = upcoming_(30);
    const pays = up.filter(x => x.kind === 'payment' && day_(x.date) <= today + 14 * 864e5);
    if (pays.length) out.attention.push({ kind: 'payments', icon: 'money', text: 'Upcoming payments in the next 14 days (' + zar_(pays.reduce((a, x) => a + x.amount, 0)) + ')', href: '#/calendar' });
    const over = rep.lines.filter(l => l.status === 'Over' && l.kind === 'Expense');
    if (over.length) out.attention.push({ kind: 'budget', icon: 'alert', text: over.length + ' categor' + (over.length === 1 ? 'y' : 'ies') + ' over budget: ' + over.slice(0, 3).map(l => l.name).join(', '), href: '#/month?m=' + month });
    out.upcomingMoney = up;
    out.statementDay = statementDayInfo_();
    const end = new Date(Number(month.slice(0, 4)), Number(month.slice(5)), 0);
    out.thisMonth = { label: monthLabel_(month), reconciled: accs.length > 0 && !accs.some(a => txs.some(t => t.AccountID === a.AccountID && period_(t.Date) === month) && !isClosed_(a.AccountID, month)),
      daysToEnd: Math.max(0, Math.round((end.getTime() - today) / 864e5)) };
    if (notRec.length) out.actions.push({ text: 'Reconcile ' + notRec.map(a => plain_(a.Name)).slice(0, 2).join(' and '), href: '#/reconcile?m=' + recMonth });
    if (unc.length) out.actions.push({ text: 'Map ' + unc.length + ' unmapped transaction' + (unc.length === 1 ? '' : 's'), href: '#/map' });
    pays.slice(0, 2).forEach(x => out.actions.push({ text: 'Make sure ' + zar_(x.amount) + ' is there for ' + x.name, href: '#/calendar', due: x.date, soon: day_(x.date) - today <= 2 * 864e5 }));
  }
  if (C('goals.view')) {
    const goals = readTable_('Goals').filter(g => g.Status !== 'Done' && g.Status !== 'Dropped' && g.Horizon !== 'Life vision');
    const prog = goals.map(g => Object.assign({ id: g.GoalID, title: plain_(g.Title), area: g.Area, horizon: g.Horizon, due: ymd_(g.Due), color: g.Color || AREA_COLORS[g.Area] || '' }, goalProgress_(g)));
    out.goals = prog.slice().sort((a, c) => (c.Progress - a.Progress)).slice(0, 5);
    const behind = prog.filter(g => g.Pace === 'Behind' || g.Pace === 'Past due' || g.Pace === 'A little behind');
    Object.assign(out.kpis, { goalsActive: goals.length, goalsBehind: behind.length, goalsOnTrack: goals.length - behind.length });
    if (behind.length) out.attention.push({ kind: 'goals', icon: 'target', text: behind.length + ' goal' + (behind.length === 1 ? '' : 's') + ' behind pace', href: '#/goals' });
    const tasks = readTable_('Tasks').filter(t => t.Status !== 'Done');
    const dueBy = n => tasks.filter(t => t.Due && day_(t.Due) < today + n * 864e5);
    const eom = new Date(now.getFullYear(), now.getMonth() + 1, 1).getTime();
    out.next = { today: dueBy(1).length, week: dueBy(7).length, month: tasks.filter(t => t.Due && day_(t.Due) < eom).length, late: tasks.filter(t => t.Due && day_(t.Due) < today).length };
    out.kpis.tasksWeek = out.next.week; out.kpis.tasksLate = out.next.late;
    out.tasks = dueBy(7).sort((a, c) => day_(a.Due) - day_(c.Due)).slice(0, 12).map(t => view_('tasks', t, user));
    dueBy(3).sort((a, c) => day_(a.Due) - day_(c.Due)).slice(0, 4).forEach(t => out.actions.push({ text: plain_(t.Title), taskId: t.TaskID, due: ymd_(t.Due), soon: day_(t.Due) < today + 864e5 }));
    behind.slice(0, 1).forEach(g => out.actions.push({ text: 'Update progress: ' + g.title, href: '#/goals/' + g.id }));
    const lastMonth = period_(new Date(now.getFullYear(), now.getMonth() - 1, 1));
    if (!readTable_('Reviews').some(r => r.Type === 'Monthly' && plain_(r.Period) === lastMonth && r.Status === 'Done')) out.actions.push({ text: 'Review ' + monthLabel_(lastMonth), href: '#/review?type=Monthly&period=' + lastMonth });
    if (now.getDay() >= 5 || now.getDay() === 0) out.actions.push({ text: 'Plan next week\'s priorities', href: '#/tasks' });
  }
  out.upcoming = upcomingDates_(user, 21).slice(0, 8);
  out.names = namesMap_(user); out.colors = colorsMap_();
  return out;
}

/** Payments and income that come back every month, with the next expected date (from the last 4 months of statements). */
function upcoming_(days) {
  const txs = readTable_('Transactions'), cats = catMap_(), today = startOfToday_(), end = today + days * 864e5;
  const months = monthKeys_(4, latestMonth_()), g = {};
  txs.forEach(t => {
    const m = period_(t.Date); if (months.indexOf(m) === -1) return;
    const c = cats[t.CategoryID]; if (c && (c.Kind === 'Transfer' || c.Kind === 'Ignore')) return;
    const k = merchantKey_(t.Description) + (num_(t.Amount) > 0 ? '|in' : '|out');
    const x = g[k] || (g[k] = { name: titleCase_(merchantKey_(t.Description)), months: {}, last: '', amount: 0, income: num_(t.Amount) > 0, cat: c });
    x.months[m] = (x.months[m] || 0) + Math.abs(num_(t.Amount)); const d = ymd_(t.Date); if (d > x.last) { x.last = d; x.amount = Math.abs(num_(t.Amount)); }
  });
  const out = [], plannedCats = {};
  [period_(new Date(today)), monthShift_(period_(new Date(today)), 1)].forEach(m => expensesFor_(m).forEach(e => {
    plannedCats[e.x.CategoryID] = 1; const day = e.day; if (!day || !e.amount || e.marked) return;
    const [y, mo] = m.split('-').map(Number), d = new Date(y, mo - 1, Math.min(day, new Date(y, mo, 0).getDate()));
    if (d.getTime() >= today && d.getTime() <= end) out.push({ date: ymd_(d), name: plain_(e.x.Name), amount: round2_(e.amount), kind: 'payment' });
  }));
  Object.keys(g).forEach(k => {
    const x = g[k]; if (!x.income && x.cat && plannedCats[x.cat.CategoryID]) return; const vals = Object.keys(x.months).map(m => x.months[m]); if (vals.length < 3) return;
    const avg = vals.reduce((a, v) => a + v, 0) / vals.length; if (!vals.every(v => Math.abs(v - avg) <= Math.max(30, avg * 0.2))) return;
    if (!x.income && !(x.cat && (x.cat.Flag === 'Debit order' || x.cat.Kind === 'Debt repayment' || x.cat.Kind === 'Savings' || x.cat.Group === 'Subscriptions' || x.cat.Group === 'Housing'))) return;
    const ld = new Date(day_(x.last)); let nd = new Date(ld.getFullYear(), ld.getMonth() + 1, ld.getDate());
    while (nd.getTime() < today) nd = new Date(nd.getFullYear(), nd.getMonth() + 1, ld.getDate());
    if (nd.getTime() > end) return;
    out.push({ date: ymd_(nd), name: x.income && x.cat && x.cat.Kind === 'Income' ? plain_(x.cat.Name) + ' (' + x.name + ')' : x.name, amount: round2_(avg), kind: x.income ? 'income' : 'payment' });
  });
  return out.sort((a, b) => a.date.localeCompare(b.date));
}

/** Everything with a date coming up: Google Calendar events, tasks, goal deadlines, the money date, expected payments and income. */
function upcomingDates_(user, days, fromDate) {
  const from = fromDate ? day_(fromDate) : startOfToday_(), to = from + days * 864e5, out = [];
  const inR = d => { const t = day_(d); return t >= from && t < to; };
  if (can_(user, 'money.view')) {
    upcoming_(days + Math.round((from - startOfToday_()) / 864e5)).filter(x => inR(x.date)).forEach(x => out.push({ date: x.date, title: x.name, kind: x.kind, amount: x.amount, href: '#/insights' }));
    const sd = Math.max(1, Math.min(28, Number(setting_('statement_day')) || 1));
    for (let t = new Date(from); t.getTime() < to; t.setDate(t.getDate() + 1)) if (t.getDate() === sd) out.push({ date: ymd_(t), title: 'Monthly money date', kind: 'moneydate', href: '#/import' });
  }
  if (can_(user, 'goals.view')) {
    readTable_('Tasks').filter(t => t.Status !== 'Done' && t.Due && inR(t.Due)).forEach(t => out.push({ date: ymd_(t.Due), title: plain_(t.Title), kind: 'task', href: '#/tasks/' + t.TaskID, id: t.TaskID, repeat: t.Repeat }));
    readTable_('Goals').filter(g => g.Status !== 'Done' && g.Status !== 'Dropped' && g.Due && inR(g.Due)).forEach(g => out.push({ date: ymd_(g.Due), title: 'Goal due: ' + plain_(g.Title), kind: 'goal', href: '#/goals/' + g.GoalID }));
  }
  calendarEvents_(new Date(from), new Date(to)).forEach(e => out.push(e));
  const order = { moneydate: 0, income: 1, payment: 2, event: 3, goal: 4, task: 5 };
  return out.sort((a, b) => a.date.localeCompare(b.date) || String(a.time || '').localeCompare(String(b.time || '')) || order[a.kind] - order[b.kind]);
}
/** Events from your own Google Calendar (the default calendar), read only. Life Ledger's own money-date events are skipped. */
function calendarEvents_(from, to) {
  if (String(setting_('show_google_calendar')).toLowerCase() === 'no') return [];
  try {
    return CalendarApp.getDefaultCalendar().getEvents(from, to).filter(e => !/^Life Ledger:/.test(e.getTitle())).slice(0, 200).map(e => {
      const st = e.getStartTime(), all = e.isAllDayEvent();
      return { date: ymd_(st), time: all ? '' : ('0' + st.getHours()).slice(-2) + ':' + ('0' + st.getMinutes()).slice(-2), title: String(e.getTitle() || '(no title)').slice(0, 120), kind: 'event', where: String(e.getLocation ? e.getLocation() || '' : '').slice(0, 80) };
    });
  } catch (e) { return []; }
}
/** The Calendar page: one month (or any range) of everything dated. */
function calendar_(b) {
  const user = requireUser_(b.token);
  const month = /^\d{4}-\d{2}$/.test(String(b.month || '')) ? String(b.month) : period_(new Date());
  const first = new Date(Number(month.slice(0, 4)), Number(month.slice(5)) - 1, 1), last = new Date(first.getFullYear(), first.getMonth() + 1, 0);
  const days = Math.round((last.getTime() - first.getTime()) / 864e5) + 1;
  let connected = true; try { CalendarApp.getDefaultCalendar(); } catch (e) { connected = false; }
  return { month, label: monthLabel_(month), items: upcomingDates_(user, days, ymd_(first)), googleConnected: connected && String(setting_('show_google_calendar')).toLowerCase() !== 'no' };
}
/** Puts a task in Google Calendar (08:00, 30 minutes, reminder at the time; repeating tasks repeat there too). */
function taskToCalendar_(b) {
  const user = requirePerm_(b.token, 'goals.edit');
  const e = entity_('tasks'), t = mustFind_(e, b.id);
  if (!t.Due) throw userError_('Give the task a date first.');
  const tm = String(b.time || '08:00').split(':').map(Number);
  const d = new Date(day_(t.Due)); const start = new Date(d.getFullYear(), d.getMonth(), d.getDate(), tm[0] || 8, tm[1] || 0), end = new Date(start.getTime() + 30 * 60000);
  try {
    const cal = CalendarApp.getDefaultCalendar();
    if (t.CalEventID) { try { const old = cal.getEventSeriesById(t.CalEventID); if (old) old.deleteEventSeries(); } catch (x) { /* gone */ } }
    let ev;
    const rule = { Daily: r => r.addDailyRule(), Weekly: r => r.addWeeklyRule(), Monthly: r => r.addMonthlyRule(), Quarterly: r => r.addMonthlyRule().interval(3), Yearly: r => r.addYearlyRule() }[t.Repeat];
    if (rule) ev = cal.createEventSeries(plain_(t.Title), start, end, rule(CalendarApp.newRecurrence()), { description: 'From Life Ledger' + (t.GoalID ? ' · goal: ' + plain_((findRow_(entity_('goals'), t.GoalID) || {}).Title || '') : '') });
    else ev = cal.createEvent(plain_(t.Title), start, end, { description: 'From Life Ledger' });
    try { ev.addPopupReminder(0); } catch (x) { /* default reminders */ }
    writeCell_(e, t.TaskID, 'CalEventID', ev.getId());
    log_(user.Email, 'task_in_calendar', t.TaskID, plain_(t.Title));
    return { added: true };
  } catch (x) { if (x && x.userMessage) throw x; throw userError_('Could not reach Google Calendar. Run setup once from the Sheet to allow it.'); }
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
    if (unc.length) push({ key: 'uncat:' + unc.length, kind: 'money', icon: 'tag', title: unc.length + ' transaction' + (unc.length === 1 ? '' : 's') + ' to sort', text: 'Give them a category. Choosing "always" teaches Life Ledger the payee for next month.', time: t(new Date()), href: '#/map', action: 'Map' });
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

Object.assign(ACTIONS, { dashboard: dashboard_, report: report_, alerts: alerts_, syncCalendar: syncCalendarAction_, calendar: calendar_, taskToCalendar: taskToCalendar_ });
