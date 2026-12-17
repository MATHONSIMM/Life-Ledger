/**
 * Life Ledger: life planning. Goals are run like projects: each goal has a horizon (life vision down to this month),
 * an area of life, a measure, and tasks underneath. Tasks can repeat (weekly, monthly, quarterly, yearly): finishing
 * one creates the next. Reviews (monthly, quarterly, yearly) keep a snapshot of the money and goal figures at the time.
 *
 * Measures:
 *   Tasks completed             progress = done tasks / all tasks
 *   Number I track              progress from Start value to Target, updated by check-ins (books read, kg, marks)
 *   Money saved in an account   progress = the linked account's balance against the Target (emergency fund, deposit)
 *   Spending kept under budget  the linked category's spending each month this year against the Target per month
 *   Done / not done             0 or 100%
 */

function goalProgress_(g) {
  const tasks = readTable_('Tasks').filter(t => t.GoalID === g.GoalID);
  const done = tasks.filter(t => t.Status === 'Done').length;
  const open = tasks.filter(t => t.Status !== 'Done');
  const target = num_(g.Target), start = num_(g.StartValue);
  let progress = 0, current = num_(g.Current), detail = '';
  switch (g.Measure) {
    case 'Number I track': {
      progress = target === start ? (current >= target ? 100 : 0) : (current - start) / (target - start) * 100;
      detail = fmtNum_(current) + ' of ' + fmtNum_(target) + (g.Unit ? ' ' + plain_(g.Unit) : '');
      break;
    }
    case 'Money saved in an account': {
      const a = g.AccountID ? findRow_(entity_('accounts'), g.AccountID) : null;
      current = a ? balanceAt_(a, '') : 0;
      if (a && isDebt_(a)) { // paying off a debt: progress from the starting amount owed down to 0
        const owedNow = Math.max(0, -current), owedStart = start ? Math.abs(start) : owedNow;
        progress = owedStart ? (owedStart - owedNow) / owedStart * 100 : 100; detail = 'R' + fmtNum_(owedNow) + ' still owed';
      } else { progress = target ? (current - start) / ((target - start) || target) * 100 : 0; detail = 'R' + fmtNum_(current) + ' of R' + fmtNum_(target); }
      break;
    }
    case 'Spending kept under budget': {
      const year = Number(g.Year) || new Date().getFullYear();
      const nowM = period_(new Date());
      const txs = readTable_('Transactions');
      const first = txs.reduce((m, t) => { const k = period_(t.Date); return k && (!m || k < m) ? k : m; }, '');
      // complete months from the goal's start (or 1 January of its year) up to last month, and not before the first statement
      const from = period_(g.Start || (year + '-01-01')), end = g.Due && period_(g.Due) < nowM ? monthShift_(period_(g.Due), 1) : nowM;
      const months = []; for (let k = from; k < end && months.length < 120; k = monthShift_(k, 1)) if (first && k >= first) months.push(k);
      const c = g.CategoryID ? catMap_()[g.CategoryID] : null;
      const kept = c ? months.filter(m => used_(c, monthTotals_(m, txs)[c.CategoryID] || 0) <= target).length : 0;
      if (months.length) { progress = kept / months.length * 100; detail = kept + ' of ' + months.length + ' months at or under R' + fmtNum_(target); }
      else { const now = c ? used_(c, monthTotals_(nowM, txs)[c.CategoryID] || 0) : 0; progress = now <= target ? 100 : 0; detail = 'R' + fmtNum_(now) + ' so far this month, limit R' + fmtNum_(target); }
      break;
    }
    case 'Done / not done': progress = g.Status === 'Done' ? 100 : 0; detail = g.Status === 'Done' ? 'Done' : 'Not done yet'; break;
    default: progress = tasks.length ? done / tasks.length * 100 : (g.Status === 'Done' ? 100 : 0); detail = done + ' of ' + tasks.length + ' tasks done';
  }
  if (g.Status === 'Done') progress = 100;
  progress = Math.max(0, Math.min(100, Math.round(progress)));
  // where we should be by now, straight line from Start (or Created) to Due
  let expected = null, pace = '';
  const s = day_(g.Start || g.Created), e = day_(g.Due);
  if (s && e && e > s && g.Status !== 'Done' && g.Status !== 'Dropped' && g.Horizon !== 'Life vision') {
    expected = Math.max(0, Math.min(100, Math.round((Date.now() - s) / (e - s) * 100)));
    if (g.Measure === 'Spending kept under budget') expected = 100;
    pace = progress >= expected - 5 ? 'On pace' : progress >= expected - 20 ? 'A little behind' : 'Behind';
    if (Date.now() > e) pace = 'Past due';
  }
  const next = open.filter(t => t.Due).sort((a, b) => day_(a.Due) - day_(b.Due))[0] || open[0];
  return { Progress: progress, Expected: expected, Pace: pace, Detail: detail, CurrentValue: round2_(current), TasksDone: done, TasksOpen: open.length,
    NextTask: next ? plain_(next.Title) : '', NextDue: next ? ymd_(next.Due) : '', Children: readTable_('Goals').filter(x => x.ParentID === g.GoalID).length };
}
function fmtNum_(n) { n = Math.round(Number(n) * 100) / 100; const s = Math.abs(n).toFixed(n % 1 ? 2 : 0).split('.'); return (n < 0 ? '-' : '') + s[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (s[1] ? '.' + s[1] : ''); }

/** Finishing a repeating task creates the next one. */
function repeatTask_(id, user) {
  const e = entity_('tasks'), t = findRow_(e, id);
  if (!t || !t.Repeat || t.Repeat === 'Never') return;
  const base = t.Due ? new Date(day_(t.Due)) : new Date();
  const d = new Date(base.getFullYear(), base.getMonth(), base.getDate());
  if (t.Repeat === 'Daily') { d.setDate(d.getDate() + 1); const t0 = new Date(); t0.setHours(0, 0, 0, 0); if (d.getTime() <= t0.getTime()) { d.setTime(t0.getTime()); d.setDate(d.getDate() + 1); } }
  if (t.Repeat === 'Weekly') d.setDate(d.getDate() + 7);
  if (t.Repeat === 'Monthly') d.setMonth(d.getMonth() + 1);
  if (t.Repeat === 'Quarterly') d.setMonth(d.getMonth() + 3);
  if (t.Repeat === 'Yearly') d.setFullYear(d.getFullYear() + 1);
  const g = t.GoalID ? findRow_(entity_('goals'), t.GoalID) : null;
  if (g && (g.Status === 'Done' || g.Status === 'Dropped')) return;
  if (g && g.Due && day_(g.Due) < d.getTime()) return; // the goal ends before the next one
  const nid = nextId_(e.prefix), now = new Date();
  withLock_(() => sheet_('Tasks').appendRow(TABS.Tasks.map(h => nz_(({ TaskID: nid, Created: now, GoalID: t.GoalID, Title: t.Title, Due: ymd_(d), Repeat: t.Repeat, Status: 'To do', Priority: t.Priority, Notes: t.Notes, CreatedBy: user ? user.Email : '', Updated: now, Demo: t.Demo })[h]))));
  log_(user ? user.Email : 'system', 'task_repeated', nid, plain_(t.Title) + ' due ' + ymd_(d));
}
function nz_(v) { return v === undefined || v === null ? '' : v; }

/** Quick status change from the board or the checklist. */
function setTaskStatus_(b) {
  const user = requirePerm_(b.token, 'goals.edit');
  if (TASK_STATUSES.indexOf(b.status) === -1) throw userError_('Choose a status.');
  return saveRecord_({ token: b.token, entity: 'tasks', data: { id: b.id, Status: b.status } });
}
function addCheckIn_(b) {
  requirePerm_(b.token, 'goals.edit');
  return saveRecord_({ token: b.token, entity: 'checkIns', data: { GoalID: b.goalId, Date: b.date || ymd_(new Date()), Value: b.value, Note: b.note || '' } });
}

/** The year on one page: goals by area with progress, and the tasks month by month. */
function yearPlan_(b) {
  const user = requirePerm_(b.token, 'goals.view');
  const now = new Date(), year = Number(b.year) || (now.getMonth() === 11 ? now.getFullYear() + 1 : now.getFullYear()); // in December, plan next year
  const goals = readTable_('Goals').filter(g => g.Status !== 'Dropped' && (Number(g.Year) === year || (!g.Year && (ymd_(g.Due).slice(0, 4) === String(year) || g.Horizon === 'Life vision' || g.Horizon === 'Long term (3-5 years)'))));
  const ids = goals.map(g => g.GoalID);
  const tasks = readTable_('Tasks').filter(t => (ids.indexOf(t.GoalID) !== -1 || !t.GoalID) && ymd_(t.Due).slice(0, 4) === String(year));
  const areas = AREAS.map(a => ({ area: a, color: AREA_COLORS[a], goals: goals.filter(g => g.Area === a).map(g => view_('goals', g, user)) })).filter(a => a.goals.length);
  const months = []; for (let m = 1; m <= 12; m++) { const k = year + '-' + ('0' + m).slice(-2); months.push({ month: k, label: monthLabel_(k), tasks: tasks.filter(t => period_(t.Due) === k).map(t => view_('tasks', t, user)) }); }
  const quarters = ['Q1', 'Q2', 'Q3', 'Q4'].map(q => ({ quarter: q, goals: goals.filter(g => g.Quarter === q).map(g => ({ id: g.GoalID, title: plain_(g.Title), status: g.Status })) }));
  const all = goals.filter(g => g.Horizon !== 'Life vision').map(g => goalProgress_(g).Progress);
  return { year, theme: setting_('year_theme'), areas, months, quarters, overall: all.length ? Math.round(all.reduce((s, x) => s + x, 0) / all.length) : 0,
    counts: { goals: goals.length, done: goals.filter(g => g.Status === 'Done').length, tasksDone: tasks.filter(t => t.Status === 'Done').length, tasksTotal: tasks.length } };
}

/** Starts next year from this one: copies the yearly goals still open (and their repeating tasks) as drafts. */
function rollYear_(b) {
  const user = requirePerm_(b.token, 'goals.edit');
  const from = Number(b.from), to = from + 1;
  if (!(from > 2000)) throw userError_('Choose the year to carry forward.');
  const ids = (Array.isArray(b.goalIds) ? b.goalIds : []).map(String);
  const src = readTable_('Goals').filter(g => Number(g.Year) === from && ids.indexOf(String(g.GoalID)) !== -1);
  if (!src.length) throw userError_('Choose the goals to carry into ' + to + '.');
  const gE = entity_('goals'), out = [];
  src.forEach(g => {
    const nid = nextId_(gE.prefix), now = new Date();
    const shift = d => { if (!d) return ''; const x = new Date(day_(d)); x.setFullYear(x.getFullYear() + 1); return ymd_(x); };
    withLock_(() => sheet_('Goals').appendRow(TABS.Goals.map(h => nz_(Object.assign({}, g, { GoalID: nid, Created: now, Year: to, Start: shift(g.Start) || to + '-01-01', Due: shift(g.Due), Status: 'Not started', Current: g.Measure === 'Number I track' ? g.StartValue : g.Current, Updated: now, Notes: 'Carried forward from ' + g.GoalID + ' (' + from + ').' })[h]))));
    readTable_('Tasks').filter(t => t.GoalID === g.GoalID && t.Repeat && t.Repeat !== 'Never' && t.Status !== 'Done').forEach(t => {
      const tid = nextId_('TSK-');
      withLock_(() => sheet_('Tasks').appendRow(TABS.Tasks.map(h => nz_(({ TaskID: tid, Created: now, GoalID: nid, Title: t.Title, Due: shift(t.Due) || to + '-01-31', Repeat: t.Repeat, Status: 'To do', Priority: t.Priority, Notes: t.Notes, CreatedBy: user.Email, Updated: now })[h]))));
    });
    out.push(nid);
  });
  log_(user.Email, 'year_carried_forward', String(to), out.length + ' goals');
  return { created: out };
}

/** Figures for a review period: money, goals and tasks. Stored as the review's snapshot when it is finished. */
function reviewData_(type, period, user) {
  const p = String(period || '').replace(/^'/, '');
  let months = [];
  if (type === 'Monthly') months = [p];
  else if (type === 'Quarterly') { const y = p.slice(0, 4), q = Number(p.slice(-1)); months = [1, 2, 3].map(i => y + '-' + ('0' + ((q - 1) * 3 + i)).slice(-2)); }
  else for (let m = 1; m <= 12; m++) months.push(p.slice(0, 4) + '-' + ('0' + m).slice(-2));
  const from = months[0] + '-01', to = monthEnd_(months[months.length - 1]);
  const out = { type, period: p, from, to };
  if (!user || can_(user, 'money.view')) {
    const txs = readTable_('Transactions');
    const sums = months.map(m => monthSummary_(m, txs));
    const add = k => round2_(sums.reduce((s, x) => s + x[k], 0));
    const nw = netWorthSeries_([monthShift_(months[0], -1), months[months.length - 1]]);
    out.money = { income: add('income'), expenses: add('expenses'), savings: add('savings'), debt: add('debt'), left: add('left'),
      savingsRate: add('income') ? Math.round(add('savings') / add('income') * 1000) / 10 : 0, netWorthStart: nw[0].net, netWorthEnd: nw[1].net, netWorthChange: round2_(nw[1].net - nw[0].net) };
    const cats = catMap_(), over = [];
    months.forEach(m => { const t = monthTotals_(m, txs), bud = budgetsFor_(m); Object.keys(bud).forEach(id => { const c = cats[id]; if (c && c.Kind === 'Expense' && used_(c, t[id] || 0) > bud[id]) over.push(plain_(c.Name)); }); });
    const counts = {}; over.forEach(n => { counts[n] = (counts[n] || 0) + 1; });
    out.money.overBudget = Object.keys(counts).map(n => ({ name: n, months: counts[n] })).sort((a, b) => b.months - a.months).slice(0, 8);
  }
  if (!user || can_(user, 'goals.view')) {
    const inP = d => { const s = ymd_(d); return s && s >= from && s <= to; };
    const tasks = readTable_('Tasks');
    out.tasks = { done: tasks.filter(t => t.Status === 'Done' && inP(t.Completed)).map(t => plain_(t.Title)).slice(0, 40), missed: tasks.filter(t => t.Status !== 'Done' && inP(t.Due) && day_(t.Due) < startOfToday_()).map(t => plain_(t.Title)).slice(0, 40) };
    out.goals = readTable_('Goals').filter(g => g.Status !== 'Dropped' && g.Horizon !== 'Life vision').map(g => { const pr = goalProgress_(g); return { title: plain_(g.Title), area: g.Area, status: g.Status, progress: pr.Progress, pace: pr.Pace }; });
    out.goalsDone = readTable_('Goals').filter(g => g.Status === 'Done' && inP(g.Updated)).map(g => plain_(g.Title));
  }
  return out;
}
/** Opens (or prepares) the review for a period with the figures filled in. */
function reviewPrepare_(b) {
  const user = requirePerm_(b.token, 'goals.view');
  const type = REVIEW_TYPES.indexOf(b.type) !== -1 ? b.type : 'Monthly';
  const now = new Date();
  const lastMonth = period_(new Date(now.getFullYear(), now.getMonth() - 1, 1));
  const period = String(b.period || (type === 'Monthly' ? lastMonth : type === 'Quarterly' ? lastMonth.slice(0, 4) + '-Q' + Math.ceil(Number(lastMonth.slice(5)) / 3) : String(now.getMonth() < 2 ? now.getFullYear() - 1 : now.getFullYear())));
  const existing = readTable_('Reviews').find(r => r.Type === type && plain_(r.Period) === period);
  return { type, period, existing: existing ? view_('reviews', existing, user) : null, data: reviewData_(type, period, user),
    prompts: { Wins: 'What went well? What am I proud of?', Lessons: 'What did not work, and what did it teach me?', Focus: 'The 3 things that matter most next ' + (type === 'Monthly' ? 'month' : type === 'Quarterly' ? 'quarter' : 'year') + '.',
      MoneyNotes: 'Where did the money go? One change for next time.', Gratitude: 'Three things I am grateful for.' } };
}

Object.assign(ACTIONS, {
  setTaskStatus: setTaskStatus_,
  addCheckIn: addCheckIn_,
  yearPlan: yearPlan_,
  rollYear: rollYear_,
  reviewPrepare: reviewPrepare_,
});
