/* Life Ledger: personal finance and life planning (one page, screens chosen by the address after #).
   Data comes from the backend through OpsApi (js/ops-api.js). The backend checks every permission;
   this script only hides what a person can't use. Built from frontend/ops-app.src.js by scripts/build_backend.py (icons inlined). */
(function () {
  'use strict';
  var A = window.OpsApi, BASE = A.base;
  var ICONS = {"dot": "<circle cx=\"12\" cy=\"12\" r=\"3\"/>", "monitor": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M8 20h8M12 16v4\"/><path d=\"M3 9h18\" opacity=\".5\"/>", "code": "<path d=\"m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14\"/>", "chart": "<path d=\"M4 20V10M10 20V4M16 20v-7M22 20H2\"/>", "cpu": "<rect x=\"7\" y=\"7\" width=\"10\" height=\"10\" rx=\"1.5\"/><path d=\"M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4\"/><path d=\"M10 10h4v4h-4z\"/>", "compass": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"m15.5 8.5-2 5-5 2 2-5z\"/>", "arrow": "<path d=\"M5 12h14M13 6l6 6-6 6\"/>", "info": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 16v-4M12 8h.01\"/>", "chevron": "<path d=\"m6 9 6 6 6-6\"/>", "check": "<path d=\"m5 12.5 4.5 4.5L19 7.5\"/>", "phone": "<path d=\"M5 3h3l2 5-2.5 1.5a11 11 0 0 0 7 7L16 14l5 2v3a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2Z\"/>", "mail": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"m3 7 9 6 9-6\"/>", "pin": "<path d=\"M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12Z\"/><circle cx=\"12\" cy=\"9\" r=\"2.5\"/>", "clock": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>", "bulb": "<path d=\"M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V17h5v-1.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3Z\"/>", "shield": "<path d=\"M12 3 5 6v6c0 4.2 3 7.6 7 9 4-1.4 7-4.8 7-9V6z\"/><path d=\"m9 12 2 2 4-4\"/>", "star": "<path d=\"m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z\"/>", "handshake": "<path d=\"m11 17 2 2a2 2 0 0 0 3-3\"/><path d=\"m14 14 2.5 2.5a2 2 0 0 0 3-3l-3.9-3.9a3 3 0 0 0-4.2 0l-.9.9a2 2 0 1 1-3-3L10.5 4.5a3 3 0 0 1 3.7-.4l.5.3a3 3 0 0 0 2.2.4L21 4\"/><path d=\"m3 4 4 .8M3 13l5 5 2-2\"/>", "growth": "<path d=\"M3 17l6-6 4 4 8-8\"/><path d=\"M14 7h7v7\"/>", "users": "<circle cx=\"9\" cy=\"8\" r=\"3.5\"/><path d=\"M2.5 20a6.5 6.5 0 0 1 13 0\"/><path d=\"M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6\"/>", "layers": "<path d=\"m12 3 9 5-9 5-9-5z\"/><path d=\"m3 13 9 5 9-5\"/>", "calendar": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M3 10h18M8 3v4M16 3v4\"/>", "search": "<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m20 20-3.5-3.5\"/>", "menu": "<path d=\"M4 7h16M4 12h16M4 17h16\"/>", "close": "<path d=\"M6 6l12 12M18 6 6 18\"/>", "whatsapp": "<path d=\"M4 20l1.3-4A8 8 0 1 1 8.3 19Z\"/><path d=\"M9.2 8.6c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.6 1.5c.1.2 0 .4-.1.6l-.5.6c.6 1.2 1.6 2.1 2.8 2.7l.6-.6c.2-.2.4-.2.6-.1l1.5.7c.2.1.3.3.3.5v.5c0 .3-.1.6-.5.8-.6.4-1.5.6-2.6.2a8.6 8.6 0 0 1-4.6-4.4c-.4-1-.3-2 .1-2.9Z\"/>", "linkedin": "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"3\"/><path d=\"M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7\"/>", "facebook": "<path d=\"M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v7h4v-7h3l1-4h-4V8.5a.5.5 0 0 1 .5-.5Z\"/>", "youtube": "<rect x=\"2.5\" y=\"6\" width=\"19\" height=\"12\" rx=\"3.5\"/><path d=\"m10 9.5 5 2.5-5 2.5z\"/>", "instagram": "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M17.5 6.5v.01\"/>", "external": "<path d=\"M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5\"/>", "rocket": "<path d=\"M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2\"/><path d=\"M9 15l-3-3c1-4 5-9 12-9 0 7-5 11-9 12z\"/><circle cx=\"14.5\" cy=\"9.5\" r=\"1.5\"/>", "target": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"1\"/>", "globe": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18M12 3c2.5 3 3.5 6 3.5 9s-1 6-3.5 9c-2.5-3-3.5-6-3.5-9s1-6 3.5-9Z\"/>", "sun": "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4\"/>", "moon": "<path d=\"M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z\"/>", "lock": "<rect x=\"4\" y=\"11\" width=\"16\" height=\"10\" rx=\"2\"/><path d=\"M8 11V7a4 4 0 0 1 8 0v4\"/>", "grid": "<rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/>", "briefcase": "<rect x=\"3\" y=\"7\" width=\"18\" height=\"13\" rx=\"2\"/><path d=\"M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18\"/>", "list": "<path d=\"M9 6h11M9 12h11M9 18h11\"/><path d=\"M4 6h.01M4 12h.01M4 18h.01\"/>", "receipt": "<path d=\"M6 3h12v18l-3-2-3 2-3-2-3 2z\"/><path d=\"M9 8h6M9 12h6M9 16h3\"/>", "checksquare": "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"3\"/><path d=\"m8 12 3 3 5-6\"/>", "settings": "<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z\"/>", "folder": "<path d=\"M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/>", "bell": "<path d=\"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9\"/><path d=\"M10.3 21a1.9 1.9 0 0 0 3.4 0\"/>", "logout": "<path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9\"/>", "user": "<circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21a8 8 0 0 1 16 0\"/>", "money": "<rect x=\"2\" y=\"6\" width=\"20\" height=\"12\" rx=\"2\"/><circle cx=\"12\" cy=\"12\" r=\"2.5\"/><path d=\"M6 12h.01M18 12h.01\"/>", "install": "<path d=\"M12 4v11M7 10l5 5 5-5\"/><path d=\"M5 19h14\"/>", "file": "<path d=\"M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z\"/><path d=\"M14 3v5h5M9 13h6M9 17h6\"/>", "image": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><circle cx=\"9\" cy=\"10\" r=\"2\"/><path d=\"m21 16-5-5-9 9\"/>", "home": "<path d=\"M3 11 12 4l9 7\"/><path d=\"M5 10v10h14V10\"/><path d=\"M10 20v-6h4v6\"/>", "heart": "<path d=\"M20.8 5.6a5 5 0 0 0-7.1 0L12 7.3l-1.7-1.7a5 5 0 0 0-7.1 7.1L12 21.5l8.8-8.8a5 5 0 0 0 0-7.1z\"/>", "gift": "<rect x=\"3\" y=\"8\" width=\"18\" height=\"4\" rx=\"1\"/><path d=\"M12 8v13M5 12v9h14v-9\"/><path d=\"M12 8S10.5 3 8 4s.5 4 4 4zM12 8s1.5-5 4-4-.5 4-4 4z\"/>", "tag": "<path d=\"M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z\"/><circle cx=\"7.5\" cy=\"7.5\" r=\"1.5\"/>", "repeat": "<path d=\"M17 2l4 4-4 4\"/><path d=\"M3 11V9a3 3 0 0 1 3-3h15\"/><path d=\"M7 22l-4-4 4-4\"/><path d=\"M21 13v2a3 3 0 0 1-3 3H3\"/>", "wallet": "<path d=\"M20 7H5a2 2 0 0 1 0-4h13v4\"/><path d=\"M3 5v14a2 2 0 0 0 2 2h15V7\"/><circle cx=\"16\" cy=\"14\" r=\"1.5\"/>", "scale": "<path d=\"M12 3v18M5 21h14M6 7h12\"/><path d=\"M6 7l-3 7a3 3 0 0 0 6 0L6 7zM18 7l-3 7a3 3 0 0 0 6 0l-3-7z\"/>", "book": "<path d=\"M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14z\"/><path d=\"M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5\"/>", "flag": "<path d=\"M4 22V4\"/><path d=\"M4 4h12l-2 4 2 4H4\"/>", "alert": "<path d=\"M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z\"/><path d=\"M12 9v4M12 17h.01\"/>", "pie": "<path d=\"M21.2 15.9A10 10 0 1 1 8 2.8\"/><path d=\"M22 12A10 10 0 0 0 12 2v10z\"/>", "upload": "<path d=\"M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3\"/>", "trash": "<path d=\"M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3\"/>"};
  var S = { me: null, lists: null, names: {}, colors: {}, refCache: {}, settings: null };
  var view = document.getElementById('ops-view');

  /* ---------------- helpers ---------------- */
  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function ic(n, cls) { return '<svg class="ic ' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[n] || '') + '</svg>'; }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function can(p) { if (Array.isArray(p)) return p.some(can); return !!(S.me && S.me.permissions.indexOf(p) !== -1); }
  function money(n, dec) { var v = Math.round((Number(n) || 0) * 100) / 100; var p = Math.abs(v).toFixed(2).split('.'); return (v < 0 ? '-' : '') + 'R\u00a0' + p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (dec || p[1] !== '00' ? '.' + p[1] : ''); }
  function moneyShort(n) { n = Number(n) || 0; if (n >= 1e6) return 'R ' + (n / 1e6).toFixed(1).replace('.0', '') + 'm'; if (n >= 1e4) return 'R ' + Math.round(n / 1e3) + 'k'; return money(n); }
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function date(d) { if (!d) return ''; var t = new Date(String(d).length === 10 ? d + 'T00:00:00' : d); if (isNaN(t)) return esc(d); return t.getDate() + ' ' + MON[t.getMonth()] + ' ' + t.getFullYear(); }
  function ago(d) { var t = new Date(d).getTime(); if (!t) return ''; var s = (Date.now() - t) / 1000; if (s < 60) return 'just now'; if (s < 3600) return Math.floor(s / 60) + ' min ago'; if (s < 86400) return Math.floor(s / 3600) + ' h ago'; if (s < 172800) return 'yesterday'; return date(d); }
  function today() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function nm(id) { return id ? (S.names[id] || id) : ''; }
  /* Colour tags: a client, project or system has a colour; everything linked to it shows the same one. */
  var SWATCHES = [['#2563eb', 'Blue'], ['#4f46e5', 'Indigo'], ['#7c3aed', 'Violet'], ['#c026d3', 'Magenta'], ['#db2777', 'Pink'], ['#dc2626', 'Red'],
    ['#ea580c', 'Orange'], ['#d97706', 'Amber'], ['#65a30d', 'Lime'], ['#16a34a', 'Green'], ['#0d9488', 'Teal'], ['#0891b2', 'Cyan'], ['#475569', 'Slate'], ['#92400e', 'Brown']];
  function okColor(c) { return /^#[0-9a-f]{6}$/i.test(String(c || '')) ? String(c).toLowerCase() : ''; }
  function mergeRefs(d) { if (!d) return; Object.assign(S.names, d.names || {}); if (d.colors) S.colors = d.colors; }
  /** [colour, the name it belongs to] for any record. */
  function tagOf(entity, r) {
    if (!r) return ['', ''];
    if (['accounts', 'categories', 'goals'].indexOf(entity) !== -1) { var own = okColor(r.Color) || okColor(S.colors[r.id]); return own ? [own, r.Name || r.Title] : ['', '']; }
    var keys = entity === 'transactions' ? ['CategoryID', 'AccountID'] : ['GoalID', 'CategoryID', 'AccountID'];
    for (var i = 0; i < keys.length; i++) { var c = okColor(S.colors[r[keys[i]]]); if (c) return [c, nm(r[keys[i]])]; }
    return ['', ''];
  }
  function tagStyle(c) { return c ? ' style="--tag:' + c + '"' : ''; }
  function tagDot(c, title) { return c ? '<i class="tag-dot"' + tagStyle(c) + (title ? ' title="' + esc(title) + '"' : '') + '></i>' : ''; }
  function initials(n) { return String(n || '?').replace(/\(.*?\)/g, '').trim().split(/[\s@.]+/).filter(Boolean).slice(0, 2).map(function (w) { return w[0]; }).join('').toUpperCase(); }
  var BADGE = { active: ['Paid', 'Active', 'Done', 'On track', 'Balanced', 'Imported', 'Closed', 'Within', 'Received', 'Live', 'On'],
    pending: ['Part paid', 'Due', 'Not paid yet', 'Draft', 'Waiting', 'At risk', 'To do', 'Not started', 'Near limit', 'No statement balance', 'Pending', 'Reduce', 'Watch', 'Required'],
    error: ['Overdue', 'Behind', 'Difference', 'Over', 'Short', 'Urgent', 'Suspended', 'Declined'],
    info: ['In progress', 'Open', 'High', 'Debit order', 'Essential', 'Nothing new', 'Demo'],
    inactive: ['Skipped', 'See category', 'Hidden', 'Off', 'Dropped', 'Undone', 'Low', 'Normal', 'No transactions', 'No budget'] };
  function badge(s) { if (!s) return ''; var k = 'inactive'; Object.keys(BADGE).forEach(function (x) { if (BADGE[x].indexOf(s) !== -1) k = x; }); return '<span class="badge badge--' + k + '">' + esc(s) + '</span>'; }
  function toast(msg, kind) { var w = $('#toasts'); var t = document.createElement('div'); t.className = 'toast toast--' + (kind || 'ok'); t.textContent = msg; w.appendChild(t); setTimeout(function () { t.classList.add('out'); setTimeout(function () { t.remove(); }, 400); }, 3200); }
  function fail(e) { toast((e && e.message) || 'Something went wrong.', 'bad'); }
  function link(entity, id, text) { return id ? '<a href="#/' + entity + '/' + encodeURIComponent(id) + '">' + esc(text || nm(id)) + '</a>' : ''; }
  function ext(url, text) { return url ? '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(text || url.replace(/^https?:\/\//, '').replace(/\/$/, '')) + ' ' + ic('external', 'ic-xs') + '</a>' : ''; }
  var READ_ONLY = { list: 1, get: 1, dashboard: 1, report: 1, search: 1, settings: 1, alerts: 1, listUsers: 1, listProfiles: 1, me: 1, boot: 1, monthReport: 1, budgetSheet: 1, reconcile: 1, insights: 1, forecast: 1, debtPlan: 1, yearPlan: 1, reviewPrepare: 1, previewStatement: 1 };
  function api(action, payload) { var p = A.call(action, payload); if (!READ_ONLY[action] && typeof bellSoon === 'function' && S.me) p.then(function () { bellSoon(); }, function () { }); return p; }
  function csv(rows) { return rows.map(function (r) { return r.map(function (c) { c = String(c == null ? '' : c); return /[",\n]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c; }).join(','); }).join('\r\n'); }
  function download(name, text) { var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['﻿' + text], { type: 'text/csv' })); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500); }

  /* ---------------- menu: top-level links and groups that open and close ---------------- */
  var NAV = [
    { top: ['dashboard', 'Dashboard', 'grid', 'dashboard.view'] },
    { top: ['goals', 'Goals', 'target', 'goals.view'] },
    { top: ['tasks', 'Tasks', 'check', 'goals.view'] },
    { top: ['moneydate', 'Money date', 'flag', 'money.view'] },
    { top: ['calendar', 'Calendar', 'calendar', 'dashboard.view'] },
    { g: 'Finances', icon: 'money', items: [['month', 'This month', 'pie', 'money.view'], ['import', 'Import statements', 'upload', 'imports.run'], ['map', 'Map transactions', 'tag', 'money.view'], ['transactions', 'Transactions', 'receipt', 'money.view'], ['expenses', 'Monthly expenses', 'list', 'money.view'], ['budget', 'Budget', 'scale', 'money.view'],
      ['reconcile', 'Reconcile and close', 'checksquare', 'money.view'], ['accounts', 'Accounts', 'wallet', 'money.view'], ['insights', 'Insights and plans', 'bulb', 'money.view'], ['reports', 'Reports', 'chart', 'reports.view'], ['categories', 'Categories', 'tag', 'money.view'], ['rules', 'Mapping rules', 'repeat', 'money.view']] },
    { g: 'Plan ahead', icon: 'scale', items: [['calculator', 'Savings calculator', 'scale', 'goals.view'], ['plan', 'Year plan', 'flag', 'goals.view'], ['reviews', 'Reviews', 'book', 'goals.view']] },
    { g: 'Settings', icon: 'settings', items: [['settings', 'Settings', 'settings', 'settings.view'], ['activity', 'Activity log', 'clock', 'audit.view']] },
  ];
  function navOpen() { try { return JSON.parse(localStorage.getItem('ll-nav-open') || '{"Finances":1}'); } catch (e) { return {}; } }
  function drawNav() {
    var open = navOpen();
    var link = function (i, sub) { return '<a href="#/' + i[0] + '" data-nav="' + i[0] + '"' + (sub ? ' class="sub"' : '') + '>' + ic(i[2]) + ' <span>' + i[1] + '</span><span class="count" data-count="' + i[0] + '" hidden></span></a>'; };
    $('#ops-nav').innerHTML = NAV.map(function (g) {
      if (g.top) return can(g.top[3]) ? link(g.top) : '';
      var items = g.items.filter(function (i) { return can(i[3]); }); if (!items.length) return '';
      return '<div class="nav-group' + (open[g.g] ? ' is-open' : '') + '" data-group="' + esc(g.g) + '"><button type="button" class="nav-head" aria-expanded="' + (open[g.g] ? 'true' : 'false') + '">' + ic(g.icon) + ' <span>' + g.g + '</span><span class="count" data-gcount hidden></span><svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button><div class="nav-items">' + items.map(function (i) { return link(i, true); }).join('') + '</div></div>';
    }).join('');
    $('#ops-nav').addEventListener('click', function (e) {
      var h = e.target.closest('.nav-head'); if (!h) return;
      var grp = h.parentNode, on = !grp.classList.contains('is-open'); grp.classList.toggle('is-open', on); h.setAttribute('aria-expanded', on ? 'true' : 'false');
      var o = navOpen(); o[grp.getAttribute('data-group')] = on ? 1 : 0; try { localStorage.setItem('ll-nav-open', JSON.stringify(o)); } catch (x) { /* storage blocked */ }
    });
  }
  function setActive(r) {
    $$('#ops-nav a').forEach(function (a) { var on = a.getAttribute('data-nav') === r; a.classList.toggle('is-active', on); if (on) { var g = a.closest('.nav-group'); if (g && !g.classList.contains('is-open')) { g.classList.add('is-open'); g.firstChild.setAttribute('aria-expanded', 'true'); } } });
    $$('#ops-nav .nav-group').forEach(function (g) { g.classList.toggle('has-active', !!$('a.is-active', g)); });
  }
  function setTitle(t) { $('#ops-title').textContent = t; document.title = t + ' | Life Ledger'; }

  /* ---------------- field definitions (forms and detail pages) ---------------- */
  function L(k) { return (S.lists && S.lists[k]) || []; }
  function accOpts() { return L('accounts').map(function (a) { return [a.id, a.name]; }); }
  function catOpts() { return L('categories').map(function (c) { return [c.id, c.name + ' · ' + c.group]; }); }
  var F = {
    accounts: function () { return [
      { k: 'Name', l: 'Account name (as you call it)', req: 1 }, { k: 'Bank', l: 'Bank', t: 'select', o: L('banks') }, { k: 'Type', l: 'Kind of account', t: 'select', o: L('accountKinds') },
      { k: 'Last4', l: 'Last 4 digits (only these are kept)' }, { k: 'OpeningBalance', l: 'Opening balance (owed on a card or loan: a minus amount)', t: 'amount' }, { k: 'OpeningDate', l: 'Opening balance date', t: 'date' },
      { k: 'CreditLimit', l: 'Credit limit', t: 'money' }, { k: 'InterestRate', l: 'Interest rate (% a year)', t: 'pct' }, { k: 'Instalment', l: 'Monthly instalment', t: 'money' },
      { k: 'AmountsAs', l: 'On this bank\'s statement', t: 'select', o: L('amountsAs') }, { k: 'Format', l: 'Statement format', t: 'select', o: L('importFormats') }, { k: 'FolderName', l: 'Folder name in Drive (blank = account name)' },
      { k: 'IncludeInNetWorth', l: 'Count in net worth', t: 'select', o: L('yesno') }, { k: 'Status', l: 'Status', t: 'select', o: L('accStatuses') },
      { k: 'Color', l: 'Colour', t: 'color', full: 1 }, { k: 'Notes', l: 'Notes', t: 'textarea', full: 1 }]; },
    transactions: function () { return [
      { k: 'AccountID', l: 'Account', t: 'select', o: accOpts(), req: 1 }, { k: 'Date', l: 'Date', t: 'date', req: 1 }, { k: 'Description', l: 'Description', req: 1, full: 1 },
      { k: 'Amount', l: 'Amount (money out is a minus amount)', t: 'amount', req: 1 }, { k: 'CategoryID', l: 'Category', t: 'select', o: catOpts() }, { k: 'Merchant', l: 'Payee' },
      { k: 'Tags', l: 'Tags (comma separated)' }, { k: 'Note', l: 'Note', t: 'textarea', full: 1 }]; },
    categories: function () { return [
      { k: 'Name', l: 'Category name', req: 1 }, { k: 'Group', l: 'Group', t: 'select', o: L('groups') }, { k: 'Kind', l: 'How it counts', t: 'select', o: L('kinds') },
      { k: 'Budget', l: 'Usual monthly budget', t: 'money' }, { k: 'Need', l: 'Need, want or saving', t: 'select', o: L('needs') }, { k: 'Flag', l: 'Label', t: 'select', o: L('catFlags') },
      { k: 'Order', l: 'Order in lists', t: 'number' }, { k: 'Status', l: 'Status', t: 'select', o: L('active') }, { k: 'Color', l: 'Colour', t: 'color', full: 1 }, { k: 'Notes', l: 'Notes', t: 'textarea', full: 1 }]; },
    rules: function () { return [
      { k: 'Keyword', l: 'Words to look for in the description', req: 1 }, { k: 'Match', l: 'How to match', t: 'select', o: L('matches') }, { k: 'CategoryID', l: 'Category', t: 'select', o: catOpts(), req: 1 },
      { k: 'AccountID', l: 'Only for this account (optional)', t: 'select', o: accOpts() }, { k: 'Direction', l: 'Money in or out', t: 'select', o: L('directions') },
      { k: 'Priority', l: 'Priority (higher wins)', t: 'number' }, { k: 'Status', l: 'Status', t: 'select', o: L('ruleStatuses') }, { k: 'Notes', l: 'Notes', t: 'textarea', full: 1 }]; },
    imports: function () { return [{ k: 'AccountID', l: 'Account', t: 'select', o: accOpts() }, { k: 'Source', l: 'From' }, { k: 'Format', l: 'Format' }, { k: 'Rows', l: 'Lines read' }, { k: 'Added', l: 'Added' }, { k: 'Duplicates', l: 'Already there' },
      { k: 'DateFrom', l: 'From', t: 'date' }, { k: 'DateTo', l: 'To', t: 'date' }, { k: 'OpeningBalance', l: 'Opening balance', t: 'amount' }, { k: 'ClosingBalance', l: 'Closing balance', t: 'amount' }, { k: 'Status', l: 'Status', t: 'select', o: [] }, { k: 'Message', l: 'Notes', full: 1 }]; },
    balances: function () { return [{ k: 'AccountID', l: 'Account', t: 'select', o: accOpts(), req: 1 }, { k: 'Date', l: 'Date', t: 'date', req: 1 }, { k: 'Balance', l: 'Balance on that date (owed = minus)', t: 'amount', req: 1 }, { k: 'Notes', l: 'Notes', full: 1 }]; },
    goals: function () { return [
      { k: 'Title', l: 'Goal', req: 1, full: 1 }, { k: 'Area', l: 'Area of life', t: 'select', o: L('areas') }, { k: 'Horizon', l: 'Horizon', t: 'select', o: L('horizons') },
      { k: 'Year', l: 'Year', t: 'number' }, { k: 'Quarter', l: 'Quarter', t: 'select', o: L('quarters') }, { k: 'ParentID', l: 'Part of a bigger goal', t: 'select', o: L('goals').map(function (g) { return [g.id, g.name]; }) },
      { k: 'Why', l: 'Why it matters to me', t: 'textarea', full: 1 },
      { k: 'Measure', l: 'How I measure progress', t: 'select', o: L('measures') }, { k: 'Target', l: 'Target (number, amount, or monthly limit)', t: 'amount' }, { k: 'Unit', l: 'Unit (km, books, clients)' },
      { k: 'StartValue', l: 'Starting value', t: 'amount' }, { k: 'Current', l: 'Where I am now', t: 'amount' },
      { k: 'AccountID', l: 'Account (for money goals)', t: 'select', o: accOpts() }, { k: 'CategoryID', l: 'Category (for spending goals)', t: 'select', o: catOpts() },
      { k: 'Start', l: 'Start', t: 'date' }, { k: 'Due', l: 'Finish by', t: 'date' }, { k: 'Status', l: 'Status', t: 'select', o: L('goalStatuses') }, { k: 'Priority', l: 'Priority', t: 'select', o: L('priorities') },
      { k: 'Color', l: 'Colour (blank = the area\'s colour)', t: 'color', full: 1 }, { k: 'Notes', l: 'Notes', t: 'textarea', full: 1 }]; },
    tasks: function () { return [
      { k: 'Title', l: 'Task', req: 1, full: 1 }, { k: 'GoalID', l: 'Goal', t: 'select', o: L('goals').map(function (g) { return [g.id, g.name]; }) }, { k: 'Due', l: 'Due', t: 'date' },
      { k: 'Repeat', l: 'Repeats (the next one is created when you finish it)', t: 'select', o: L('repeats') }, { k: 'Priority', l: 'Priority', t: 'select', o: L('priorities') }, { k: 'Status', l: 'Status', t: 'select', o: L('taskStatuses') },
      { k: 'Notes', l: 'Notes', t: 'textarea', full: 1 }]; },
    checkIns: function () { return [{ k: 'GoalID', l: 'Goal', t: 'select', o: L('goals').map(function (g) { return [g.id, g.name]; }), req: 1 }, { k: 'Date', l: 'Date', t: 'date', req: 1 }, { k: 'Value', l: 'Value now', t: 'amount', req: 1 }, { k: 'Note', l: 'Note', t: 'textarea', full: 1 }]; },
    reviews: function () { return [
      { k: 'Type', l: 'Review', t: 'select', o: L('reviewTypes') }, { k: 'Period', l: 'Period (2027-01, 2027-Q1 or 2027)', req: 1 }, { k: 'Score', l: 'How was it, out of 10', t: 'number' },
      { k: 'Wins', l: 'Wins', t: 'textarea', full: 1 }, { k: 'Lessons', l: 'Lessons', t: 'textarea', full: 1 }, { k: 'Focus', l: 'Focus for next time', t: 'textarea', full: 1 },
      { k: 'MoneyNotes', l: 'Money notes', t: 'textarea', full: 1 }, { k: 'Gratitude', l: 'Grateful for', t: 'textarea', full: 1 }, { k: 'Status', l: 'Status', t: 'select', o: L('reviewStatuses') }]; },
  };
  var LABEL = { accounts: 'account', transactions: 'transaction', categories: 'category', rules: 'rule', imports: 'import', balances: 'balance', budgets: 'budget line', reconciliations: 'reconciliation', goals: 'goal', tasks: 'task', checkIns: 'check-in', reviews: 'review' };
  var TITLE = { accounts: 'Accounts', transactions: 'Transactions', categories: 'Categories', rules: 'Rules', imports: 'Imports', balances: 'Balances', budgets: 'Budget lines', reconciliations: 'Reconciliations', goals: 'Goals', tasks: 'Tasks', checkIns: 'Check-ins', reviews: 'Reviews' };

  /* ---------------- reference pickers ---------------- */
  function refOptions(entity) {
    if (S.refCache[entity]) return Promise.resolve(S.refCache[entity]);
    return api('list', { entity: entity }).then(function (d) {
      S.refCache[entity] = d.rows.map(function (r) { return [r.id, r.Name || r.Title || r.id]; });
      mergeRefs(d);
      return S.refCache[entity];
    }).catch(function () { return []; });
  }
  function invalidate(entity) { delete S.refCache[entity]; }

  /* ---------------- modal form ---------------- */
  function modal(html, cls) {
    var wrap = document.createElement('div'); wrap.className = 'modal-wrap';
    wrap.innerHTML = '<div class="modal ' + (cls || '') + '" role="dialog" aria-modal="true">' + html + '</div>';
    document.body.appendChild(wrap); document.body.classList.add('modal-open');
    var close = function () { wrap.remove(); if (!$('.modal-wrap')) document.body.classList.remove('modal-open'); document.removeEventListener('keydown', onKey); };
    var onKey = function (e) { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onKey);
    wrap.addEventListener('mousedown', function (e) { if (e.target === wrap) close(); });
    $$('[data-close]', wrap).forEach(function (b) { b.addEventListener('click', close); });
    setTimeout(function () { var f = $('input:not([type=hidden]),select,textarea', wrap); if (f) f.focus(); }, 30);
    return { el: wrap, close: close };
  }
  function confirmBox(msg, okText) {
    return new Promise(function (res) {
      var m = modal('<h2 class="modal-title">' + esc(msg) + '</h2><div class="modal-actions"><button class="btn btn--ghost" data-close>Cancel</button><button class="btn btn--primary" id="cf-ok">' + esc(okText || 'Yes') + '</button></div>', 'modal--sm');
      $('#cf-ok', m.el).addEventListener('click', function () { m.close(); res(true); });
      m.el.addEventListener('click', function (e) { if (e.target.hasAttribute('data-close')) res(false); });
    });
  }
  function inputFor(f, v) {
    var id = 'f-' + f.k, req = f.req ? ' required' : '', val = v == null ? '' : v;
    var t = f.t || 'text';
    if (t === 'textarea') return '<textarea id="' + id + '" name="' + f.k + '" class="form-control" rows="3"' + req + '>' + esc(val) + '</textarea>';
    if (t === 'select') return '<select id="' + id + '" name="' + f.k + '" class="form-control"' + req + '>' + (f.req ? '' : '<option value=""></option>') + (f.o || []).map(function (o) { var v2 = Array.isArray(o) ? o[0] : o, l2 = Array.isArray(o) ? o[1] : o; return '<option value="' + esc(v2) + '"' + (String(v2) === String(val) ? ' selected' : '') + '>' + esc(l2) + '</option>'; }).join('') + '</select>';
    if (t === 'staff') return '<select id="' + id + '" name="' + f.k + '" class="form-control"><option value="">Nobody yet</option>' + (S.me.staff || []).map(function (u) { return '<option value="' + esc(u.email) + '"' + (u.email === String(val).toLowerCase() ? ' selected' : '') + '>' + esc(u.name) + '</option>'; }).join('') + '</select>';
    if (t === 'ref') return '<select id="' + id + '" name="' + f.k + '" class="form-control" data-ref="' + f.ref + '" data-val="' + esc(val) + '"' + req + '><option value="">' + (val ? esc(nm(val)) : 'Loading…') + '</option></select>';
    if (t === 'multi') {
      var on = Array.isArray(val) ? val : String(val || '').split(',').filter(Boolean);
      return '<div class="chips-pick" data-multi="' + f.k + '">' + (f.o || []).map(function (o) { var v2 = Array.isArray(o) ? o[0] : o, l2 = Array.isArray(o) ? o[1] : o;
        return '<label class="chip-pick"><input type="checkbox" value="' + esc(v2) + '"' + (on.indexOf(String(v2)) !== -1 ? ' checked' : '') + ' /><span>' + esc(l2) + '</span></label>'; }).join('') + (f.o && f.o.length ? '' : '<span class="text-muted">None set up yet.</span>') + '</div>';
    }
    if (t === 'member') return '<div class="member-pick" data-member="' + f.k + '"><input type="hidden" name="' + f.k + '" value="' + esc(val) + '" /><input class="form-control" data-member-q placeholder="Type 3 letters of a name" autocomplete="off" value="' + esc(val ? nm(val) : '') + '" />' +
      '<div class="member-results" hidden></div></div>';
    if (t === 'incomepick') return '<div class="income-pick" data-incomepick="' + f.k + '"><p class="text-muted">Loading collections…</p></div>';
    if (t === 'color') {
      var cv = okColor(val), none = 'None';
      return '<div class="swatches" role="radiogroup" aria-label="' + esc(f.l) + '"><input type="hidden" name="' + f.k + '" value="' + esc(cv) + '" />' +
        '<button type="button" class="swatch swatch--none' + (cv ? '' : ' on') + '" data-sw="" role="radio" aria-checked="' + !cv + '" title="' + none + '">' + none + '</button>' +
        SWATCHES.map(function (w) { return '<button type="button" class="swatch' + (w[0] === cv ? ' on' : '') + '" data-sw="' + w[0] + '" role="radio" aria-checked="' + (w[0] === cv) + '" title="' + w[1] + '" aria-label="' + w[1] + '"' + tagStyle(w[0]) + '></button>'; }).join('') +
        '<label class="swatch swatch--custom' + (cv && !SWATCHES.some(function (w) { return w[0] === cv; }) ? ' on' : '') + '" title="Pick any colour"' + tagStyle(cv || '#888888') + '><input type="color" data-sw-custom value="' + esc(cv || '#888888') + '" aria-label="Pick any colour" /></label></div>';
    }
    var type = { email: 'email', tel: 'tel', url: 'url', date: 'date', number: 'number', money: 'number', amount: 'number', pct: 'number' }[t] || 'text';
    var extra = t === 'money' ? ' step="0.01" min="0" inputmode="decimal"' : t === 'amount' ? ' step="0.01" inputmode="decimal"' : t === 'pct' ? ' min="0" max="100" step="0.01"' : t === 'number' ? ' min="0"' : t === 'url' ? ' placeholder="https://"' : '';
    return '<input id="' + id + '" name="' + f.k + '" type="' + type + '" class="form-control" value="' + esc(val) + '"' + extra + req + ' />';
  }

  /** Opens the create/edit form for an entity. preset = values for a new record. Resolves with the saved record id. */
  /* pickers inside forms */
  function wirePickers(root, record) {
    $$('[data-member]', root).forEach(function (box) {
      var q = $('[data-member-q]', box), hid = $('input[type=hidden]', box), res = $('.member-results', box), timer;
      q.addEventListener('input', function () {
        clearTimeout(timer); hid.value = ''; var v = q.value.trim(); if (v.length < 3) { res.hidden = true; return; }
        timer = setTimeout(function () { api('memberLookup', { q: v }).then(function (d) {
          res.innerHTML = d.results.length ? d.results.map(function (m) { return '<button type="button" data-pick="' + esc(m.id) + '" data-name="' + esc(m.name) + '"><b>' + esc(m.name) + '</b><small>' + esc(m.id) + ' · ' + esc(m.group) + '</small></button>'; }).join('') : '<p class="text-muted">No active member found.</p>';
          res.hidden = false; }); }, 250);
      });
      res.addEventListener('click', function (e) { var b = e.target.closest('[data-pick]'); if (!b) return; hid.value = b.getAttribute('data-pick'); q.value = b.getAttribute('data-name'); S.names[hid.value] = q.value; res.hidden = true; });
    });
    $$('[data-incomepick]', root).forEach(function (box) {
      if (record) { box.innerHTML = '<p class="text-muted">The collections in a recorded deposit cannot be changed.</p>'; return; }
      api('list', { entity: 'income', filter: { Status: 'Recorded' } }).then(function (d) {
        var rows = d.rows.filter(function (r) { return r.Method === 'Cash' || r.Method === 'Cheque'; });
        if (!rows.length) { box.innerHTML = '<p class="text-muted">There are no cash or cheque collections waiting to be deposited.</p>'; return; }
        box.innerHTML = '<div class="income-list">' + rows.map(function (r) { return '<label class="income-row"><input type="checkbox" value="' + esc(r.id) + '" data-amt="' + Number(r.Amount) + '" /><span><b>' + esc(r.Category) + '</b> ' + esc(r.id) + '<small>' + date(r.Date) + (r.Service ? ' · ' + esc(r.Service) : '') + ' · ' + esc(r.Method) + '</small></span><b>' + money(r.Amount) + '</b></label>'; }).join('') + '</div>' +
          '<p class="income-total">Selected: <b data-sel>R 0</b> <button type="button" class="btn btn--ghost btn--sm" data-all>Select all</button></p>';
        var amount = $('[name=Amount]', root);
        var upd = function () { var t = $$('input:checked', box).reduce(function (s2, x) { return s2 + Number(x.getAttribute('data-amt')); }, 0); $('[data-sel]', box).textContent = money(t); if (amount && (!amount.value || amount.getAttribute('data-auto'))) { amount.value = t ? t.toFixed(2) : ''; amount.setAttribute('data-auto', '1'); } };
        box.addEventListener('change', upd);
        $('[data-all]', box).addEventListener('click', function () { $$('input', box).forEach(function (x) { x.checked = true; }); upd(); });
        if (amount) amount.addEventListener('input', function () { amount.removeAttribute('data-auto'); });
      });
    });
  }
  /* ---------------- quick goal and task forms: only what this kind of goal needs ---------------- */
  var GOAL_KINDS = {
    tasks: { label: 'Steps to tick off', hint: 'Progress = tasks done', measure: 'Tasks completed' },
    number: { label: 'Reach a number', hint: 'e.g. 10 km, 12 books, 3 clients', measure: 'Number I track' },
    save: { label: 'Save an amount', hint: 'Follows an account\'s balance', measure: 'Money saved in an account' },
    debt: { label: 'Pay off a debt', hint: 'Counts down what you owe', measure: 'Money saved in an account' },
    limit: { label: 'Spend less on…', hint: 'A monthly limit on a category', measure: 'Spending kept under budget' },
    once: { label: 'Just get it done', hint: 'Done or not done', measure: 'Done / not done' },
  };
  var AREA_KINDS = { 'Finance': ['save', 'debt', 'limit', 'tasks'], 'Health & fitness': ['number', 'tasks', 'once'], 'Learning': ['tasks', 'number', 'once'], 'Career': ['tasks', 'once', 'number'],
    'Business (M-Tech)': ['number', 'tasks', 'once'], 'Personal growth': ['tasks', 'number', 'once'] };
  function kindsFor(area) { return AREA_KINDS[area] || ['tasks', 'once', 'number']; }
  function kindOf(g) { if (!g) return ''; if (g.Measure === 'Number I track') return 'number'; if (g.Measure === 'Spending kept under budget') return 'limit'; if (g.Measure === 'Done / not done') return 'once';
    if (g.Measure === 'Money saved in an account') { var a = L('accounts').find(function (x) { return x.id === g.AccountID; }); return a && L('debtKinds').indexOf(a.type) !== -1 ? 'debt' : 'save'; } return 'tasks'; }
  function endOf(what) { var n = new Date(), y = n.getFullYear(), m = n.getMonth(), d;
    if (what === 'month') d = new Date(y, m + 1, 0); else if (what === 'quarter') d = new Date(y, Math.floor(m / 3) * 3 + 3, 0); else if (what === 'year') d = new Date(m === 11 ? y + 1 : y, 12, 0); else d = new Date(y + 3, 11, 31);
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function horizonFor(due) { if (!due) return 'This year'; var days = (new Date(due) - new Date()) / 864e5; return days <= 31 ? 'This month' : days <= 95 ? 'This quarter' : days <= 400 ? 'This year' : 'Long term (3-5 years)'; }
  function quickGoal(g, preset) {
    g = g || null; var p = Object.assign({}, preset || {}, g || {});
    var area = p.Area || 'Finance', kind = kindOf(g) || kindsFor(area)[0], vision = p.Horizon === 'Life vision';
    var areas = L('areas'), ac = S.lists.areaColors || {};
    var debts = L('accounts').filter(function (a) { return L('debtKinds').indexOf(a.type) !== -1; }), saves = L('accounts').filter(function (a) { return L('debtKinds').indexOf(a.type) === -1; });
    var opt = function (list, v) { return '<option value="">Choose…</option>' + list.map(function (a) { return '<option value="' + esc(a.id) + '"' + (a.id === v ? ' selected' : '') + '>' + esc(a.name) + '</option>'; }).join(''); };
    var body = '<div class="qg">' +
      '<div class="form-group"><label>What do you want?</label><input class="form-control form-control--lg" name="Title" value="' + esc(p.Title || '') + '" placeholder="e.g. Build a R30 000 emergency fund" required autofocus></div>' +
      '<div class="form-group"><label>Area of life</label><div class="pick-row" data-area>' + areas.map(function (a) { return '<button type="button" class="pick' + (a === area ? ' on' : '') + '" data-v="' + esc(a) + '"' + tagStyle(ac[a]) + '>' + esc(a) + '</button>'; }).join('') + '</div></div>' +
      '<div class="form-group"><label>How will you know you are getting there?</label><div class="pick-row" data-kind></div></div>' +
      '<div class="qg-fields" data-fields></div>' +
      (vision ? '' : '<div class="form-group"><label>By when?</label><div class="pick-row" data-due>' + [['month', 'End of this month'], ['quarter', 'End of the quarter'], ['year', 'End of ' + (new Date().getMonth() === 11 ? new Date().getFullYear() + 1 : new Date().getFullYear())], ['pick', 'Pick a date']].map(function (x) { return '<button type="button" class="pick" data-v="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div><input class="form-control" type="date" name="Due" value="' + esc(p.Due || endOf('year')) + '"></div>') +
      '<details class="qg-more"><summary>More (optional): why it matters, priority</summary><div class="form-group"><label>Why it matters to me</label><textarea class="form-control" rows="2" name="Why">' + esc(p.Why || '') + '</textarea></div>' +
      '<div class="form-group"><label>Priority</label><select class="form-control" name="Priority">' + L('priorities').map(function (x) { return '<option' + (x === (p.Priority || 'Normal') ? ' selected' : '') + '>' + esc(x) + '</option>'; }).join('') + '</select></div></details>' +
      (g ? '' : '<div class="form-group"><label>First steps (optional, one per line)</label><textarea class="form-control" rows="3" name="steps" placeholder="Open a 32-day notice account&#10;Move R2 000 on payday"></textarea></div>') + '</div>';
    return new Promise(function (res) {
      var m = promptModal(g ? 'Edit goal' : vision ? 'Your life vision' : 'New goal', body, g ? 'Save' : 'Create goal', function (f) {
        var data = g ? { id: g.id } : {};
        data.Title = f.Title.value.trim(); data.Area = area; data.Measure = GOAL_KINDS[kind].measure; data.Why = f.Why.value; data.Priority = f.Priority.value;
        if (!vision) { data.Due = f.Due.value; data.Horizon = horizonFor(data.Due); data.Year = data.Due ? Number(data.Due.slice(0, 4)) : ''; } else data.Horizon = 'Life vision';
        if (!g) { data.Start = today(); data.Status = 'Not started'; }
        if (kind === 'number') { data.Target = f.Target.value; data.Unit = f.Unit.value; data.StartValue = f.StartValue.value || 0; if (!g) data.Current = data.StartValue; }
        if (kind === 'save') { data.AccountID = f.AccountID.value; data.Target = f.Target.value; data.StartValue = 0; if (!data.AccountID) return Promise.reject(new Error('Choose the account the money is in.')); }
        if (kind === 'debt') { data.AccountID = f.AccountID.value; if (!data.AccountID) return Promise.reject(new Error('Choose the debt.')); var bal = (L('accounts').find(function (a) { return a.id === data.AccountID; }) || {}); if (!g) data.StartValue = ''; }
        if (kind === 'limit') { data.CategoryID = f.CategoryID.value; data.Target = f.Target.value; if (!data.CategoryID) return Promise.reject(new Error('Choose the category.')); }
        if (kind !== 'save' && kind !== 'debt') data.AccountID = ''; if (kind !== 'limit') data.CategoryID = '';
        Object.keys(preset || {}).forEach(function (k) { if (!(k in data) && !g) data[k] = preset[k]; });
        var steps = !g && f.steps ? f.steps.value.split('\n').map(function (s) { return s.trim(); }).filter(Boolean) : [];
        return api('save', { entity: 'goals', data: data }).then(function (r) {
          if (kind === 'debt' && !g) api('get', { entity: 'goals', id: r.id }).then(function (x) { return api('save', { entity: 'goals', data: { id: r.id, StartValue: -Math.abs(Number(x.record.CurrentValue) || 0) } }); });
          return steps.reduce(function (pr, s) { return pr.then(function () { return api('save', { entity: 'tasks', data: { GoalID: r.id, Title: s } }); }); }, Promise.resolve()).then(function () { refreshLists(); toast(g ? 'Goal saved' : 'Goal created' + (steps.length ? ' with ' + steps.length + ' steps' : '')); res(r.id); });
        });
      });
      var f = $('form', m.el);
      var drawKinds = function () {
        var ks = kindsFor(area); if (ks.indexOf(kind) === -1 && !g) kind = ks[0];
        $('[data-kind]', m.el).innerHTML = ks.concat(ks.indexOf(kind) === -1 ? [kind] : []).map(function (k) { return '<button type="button" class="pick pick--card' + (k === kind ? ' on' : '') + '" data-v="' + k + '"><b>' + GOAL_KINDS[k].label + '</b><small>' + GOAL_KINDS[k].hint + '</small></button>'; }).join('');
        var h = '';
        if (kind === 'number') h = '<div class="form-grid"><div class="form-group"><label>Target</label><input class="form-control" type="number" step="any" name="Target" value="' + esc(p.Target || '') + '" placeholder="10" required></div><div class="form-group"><label>Of what</label><input class="form-control" name="Unit" value="' + esc(p.Unit || '') + '" placeholder="km, books, clients"></div><div class="form-group"><label>Where you are now</label><input class="form-control" type="number" step="any" name="StartValue" value="' + esc(p.StartValue || '') + '" placeholder="0"></div></div>';
        if (kind === 'save') h = '<div class="form-grid"><div class="form-group"><label>Amount to reach (R)</label><input class="form-control" type="number" step="0.01" min="0" name="Target" value="' + esc(p.Target || '') + '" placeholder="30000" required></div><div class="form-group"><label>In which account</label><select class="form-control" name="AccountID">' + opt(saves, p.AccountID) + '</select></div></div>';
        if (kind === 'debt') h = '<div class="form-group"><label>Which debt</label><select class="form-control" name="AccountID">' + opt(debts, p.AccountID) + '</select><small class="text-muted">Progress counts down from what you owe today.</small></div>';
        if (kind === 'limit') h = '<div class="form-grid"><div class="form-group"><label>Category</label><select class="form-control" name="CategoryID">' + opt(L('categories').filter(function (c) { return c.kind === 'Expense'; }), p.CategoryID) + '</select></div><div class="form-group"><label>At most per month (R)</label><input class="form-control" type="number" step="0.01" min="0" name="Target" value="' + esc(p.Target || '') + '" placeholder="600" required></div></div>';
        if (kind === 'tasks') h = '<p class="text-muted qg-note">Add the steps below or on the goal page. Repeating steps (daily, weekly, monthly) come back on their own.</p>';
        $('[data-fields]', m.el).innerHTML = h;
      };
      drawKinds();
      m.el.addEventListener('click', function (e) {
        var a = e.target.closest('[data-area] .pick'); if (a) { area = a.getAttribute('data-v'); $$('[data-area] .pick', m.el).forEach(function (b) { b.classList.toggle('on', b === a); }); drawKinds(); }
        var k = e.target.closest('[data-kind] .pick'); if (k) { kind = k.getAttribute('data-v'); drawKinds(); }
        var d = e.target.closest('[data-due] .pick'); if (d) { var v = d.getAttribute('data-v'); $$('[data-due] .pick', m.el).forEach(function (b) { b.classList.toggle('on', b === d); }); if (v === 'pick') { f.Due.focus(); try { f.Due.showPicker(); } catch (x) { /* older browsers */ } } else f.Due.value = endOf(v); }
      });
      m.el.addEventListener('click', function (e) { if (e.target.hasAttribute('data-close')) res(null); });
    });
  }
  function dayPlus(n) { var d = new Date(Date.now() + n * 864e5); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function quickTask(t, preset) {
    t = t || null; var p = Object.assign({}, preset || {}, t || {});
    var whens = [['', 'No date'], [dayPlus(0), 'Today'], [dayPlus(1), 'Tomorrow'], [dayPlus((7 - new Date().getDay()) % 7 || 7), 'This Sunday']];
    var reps = [['Never', 'Once'], ['Daily', 'Every day'], ['Weekly', 'Every week'], ['Monthly', 'Every month']];
    var body = '<div class="qg"><div class="form-group"><label>Task</label><input class="form-control form-control--lg" name="Title" value="' + esc(p.Title || '') + '" placeholder="e.g. Read 20 pages" required autofocus></div>' +
      '<div class="form-group"><label>When</label><div class="pick-row" data-when>' + whens.map(function (w) { return '<button type="button" class="pick' + ((p.Due || '') === w[0] ? ' on' : '') + '" data-v="' + w[0] + '">' + w[1] + '</button>'; }).join('') + '<input class="form-control form-control--sm" type="date" name="Due" value="' + esc(p.Due || '') + '"></div></div>' +
      '<div class="form-group"><label>Repeat</label><div class="pick-row" data-rep>' + reps.concat(['Quarterly', 'Yearly'].indexOf(p.Repeat) !== -1 ? [[p.Repeat, p.Repeat]] : []).map(function (r) { return '<button type="button" class="pick' + ((p.Repeat || 'Never') === r[0] ? ' on' : '') + '" data-v="' + r[0] + '">' + r[1] + '</button>'; }).join('') + '</div><input type="hidden" name="Repeat" value="' + esc(p.Repeat || 'Never') + '"></div>' +
      (A.demo ? '' : '<label class="choice-inline qt-cal"><input type="checkbox" name="cal"' + (t && t.CalEventID ? ' checked' : '') + '> Put it in my Google Calendar (reminds my phone)</label>') +
      '<div class="form-group"><label>For a goal (optional)</label><select class="form-control" name="GoalID"><option value="">No goal</option>' + L('goals').map(function (g) { return '<option value="' + esc(g.id) + '"' + (g.id === p.GoalID ? ' selected' : '') + '>' + esc(g.name) + '</option>'; }).join('') + '</select></div>' +
      (t ? '<details class="qg-more"><summary>More: notes, priority</summary><div class="form-group"><label>Priority</label><select class="form-control" name="Priority">' + L('priorities').map(function (x) { return '<option' + (x === (p.Priority || 'Normal') ? ' selected' : '') + '>' + esc(x) + '</option>'; }).join('') + '</select></div><div class="form-group"><label>Notes</label><textarea class="form-control" rows="2" name="Notes">' + esc(p.Notes || '') + '</textarea></div></details>' : '') + '</div>';
    return new Promise(function (res) {
      var m = promptModal(t ? 'Edit task' : 'New task', body, t ? 'Save' : 'Add task', function (f) {
        var data = { Title: f.Title.value.trim(), Due: f.Due.value, Repeat: f.Repeat.value, GoalID: f.GoalID.value };
        if (t) { data.id = t.id; data.Priority = f.Priority.value; data.Notes = f.Notes.value; }
        if (data.Repeat !== 'Never' && !data.Due) data.Due = dayPlus(0);
        return api('save', { entity: 'tasks', data: data }).then(function (r) {
          var addCal = f.cal && f.cal.checked && data.Due && !(t && t.CalEventID && t.Due === data.Due);
          return (addCal ? api('taskToCalendar', { id: r.id }).then(function () { toast('Task added and put in Google Calendar'); }, function (x) { toast('Task saved. ' + x.message, 'bad'); }) : Promise.resolve(toast(t ? 'Task saved' : 'Task added'))).then(function () { res(r.id); });
        });
      });
      var f = $('form', m.el);
      m.el.addEventListener('click', function (e) {
        var w = e.target.closest('[data-when] .pick'); if (w) { f.Due.value = w.getAttribute('data-v'); $$('[data-when] .pick', m.el).forEach(function (b) { b.classList.toggle('on', b === w); }); }
        var r = e.target.closest('[data-rep] .pick'); if (r) { f.Repeat.value = r.getAttribute('data-v'); $$('[data-rep] .pick', m.el).forEach(function (b) { b.classList.toggle('on', b === r); }); }
        if (e.target.hasAttribute('data-close')) res(null);
      });
      f.Due.addEventListener('input', function () { $$('[data-when] .pick', m.el).forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-v') === f.Due.value); }); });
    });
  }
  function editForm(entity, record, preset) {
    if (entity === 'goals') return quickGoal(record, preset).then(function (id) { if (!id) return new Promise(function () {}); return id; });
    if (entity === 'tasks') return quickTask(record, preset).then(function (id) { if (!id) return new Promise(function () {}); return id; });
    var fields = F[entity]().map(function (f) { f.ent = entity; return f; }), data = Object.assign({}, preset || {}, record || {});
    var isNew = !record;
    if (['transactions', 'checkIns'].indexOf(entity) !== -1 && isNew && !data.Date) data.Date = today();
    var m = modal('<form class="ops-form" novalidate><div class="modal-head"><h2 class="modal-title">' + (isNew ? 'New ' : 'Edit ') + LABEL[entity] + (record ? ' <span class="ref">' + esc(record.id) + '</span>' : '') + '</h2><button type="button" class="icon-btn" data-close aria-label="Close">' + ic('close') + '</button></div>' +
      '<p class="form-error alert alert--error" hidden></p><div class="form-grid">' + fields.map(function (f) { return '<div class="form-group' + (f.full ? ' full' : '') + '"><label for="f-' + f.k + '">' + esc(f.l) + (f.req ? ' <i class="req">*</i>' : '') + '</label>' + inputFor(f, data[f.k]) + '</div>'; }).join('') +
      '</div><div class="modal-actions"><button type="button" class="btn btn--ghost" data-close>Cancel</button><button type="submit" class="btn btn--primary">' + (isNew ? 'Create ' + LABEL[entity] : 'Save changes') + '</button></div></form>', 'modal--lg');
    $$('select[data-ref]', m.el).forEach(function (sel) {
      refOptions(sel.getAttribute('data-ref')).then(function (opts) {
        var v = sel.getAttribute('data-val');
        sel.innerHTML = (sel.required ? '<option value="">Choose…</option>' : '<option value="">None</option>') + opts.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (o[0] === v ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('');
      });
    });
    wirePickers(m.el, record);
    $$('.swatches', m.el).forEach(function (box) {
      var hid = $('input[type=hidden]', box), cust = $('[data-sw-custom]', box);
      var pick = function (c, btn) { hid.value = c; $$('.swatch', box).forEach(function (b) { var on = b === btn; b.classList.toggle('on', on); if (b.tagName === 'BUTTON') b.setAttribute('aria-checked', on); }); };
      box.addEventListener('click', function (e) { var b = e.target.closest('[data-sw]'); if (b) pick(b.getAttribute('data-sw'), b); });
      cust.addEventListener('input', function () { var lab = cust.parentNode; lab.style.setProperty('--tag', cust.value); pick(okColor(cust.value), lab); });
    });
    return new Promise(function (res) {
      $('form', m.el).addEventListener('submit', function (e) {
        e.preventDefault();
        var out = record ? { id: record.id } : {};
        fields.forEach(function (f) {
          if (f.t === 'multi' || f.t === 'incomepick') { var box = $('[data-multi="' + f.k + '"],[data-incomepick="' + f.k + '"]', m.el); if (box) out[f.k] = $$('input:checked', box).map(function (x) { return x.value; }); }
          else { var inp = $('[name="' + f.k + '"]', m.el); if (inp) out[f.k] = inp.value; } });
        Object.keys(preset || {}).forEach(function (k) { if (!(k in out)) out[k] = preset[k]; });
        var btn = $('button[type=submit]', m.el); btn.disabled = true;
        api('save', { entity: entity, data: out }).then(function (r) {
          invalidate(entity); S.names[r.id] = r.record.Name || r.record.Title || r.id; if (['accounts', 'categories', 'goals'].indexOf(entity) !== -1) refreshLists();
          m.close(); toast((isNew ? 'Created ' : 'Saved ') + LABEL[entity] + ' ' + r.id); res(r.id);
        }).catch(function (x) { btn.disabled = false; var er = $('.form-error', m.el); er.textContent = x.message; er.hidden = false; er.scrollIntoView({ block: 'nearest' }); });
      });
    });
  }

  /* ---------------- generic list page ---------------- */
  function person(r) { return '<b>' + esc(r.Name || ((r.PreferredName || r.FirstName || '') + ' ' + (r.Surname || ''))) + '</b>'; }
  function sample(r) { return r.Demo === 'yes' ? ' <span class="sample-tag" title="Invented sample record">Sample</span>' : ''; }
  var COLS = {
    accounts: [['Name', 'Account', function (r) { return '<b>' + esc(r.Name) + '</b>' + sample(r) + '<small>' + esc(r.Bank) + (r.Last4 ? ' ···' + esc(r.Last4) : '') + '</small>'; }], ['Type', 'Kind'],
      ['Balance', 'Balance', function (r) { return amt(r.Balance) + (r.Utilisation !== undefined ? '<small>' + r.Utilisation + '% of limit used</small>' : ''); }, 'num'], ['LastStatement', 'Last statement', 'date'], ['TxCount', 'Transactions'], ['Status', 'Status', 'badge']],
    transactions: [['Date', 'Date', 'date'], ['Description', 'Description', function (r) { return '<b>' + esc(r.Merchant || r.Description) + '</b>' + sample(r) + '<small>' + esc(r.Description) + '</small>'; }], ['Category', 'Category', function (r) { return r.Category ? esc(r.Category) : '<span class="late">None</span>'; }], ['Amount', 'Amount', function (r) { return amt(r.Amount); }, 'num']],
    categories: [['Name', 'Category', function (r) { return '<b>' + esc(r.Name) + '</b>' + sample(r) + '<small>' + esc(r.Group) + '</small>'; }], ['Kind', 'Counts as'], ['Need', 'Need / want'], ['Budget', 'Usual budget', 'money'], ['Flag', 'Label', 'badge'], ['Status', 'Status', 'badge']],
    rules: [['Keyword', 'Looks for', function (r) { return '<b>' + esc(r.Keyword) + '</b>' + sample(r) + '<small>' + esc(r.Match) + (r.AccountID ? ' · only ' + esc(nm(r.AccountID)) : '') + (r.Direction && r.Direction !== 'Any' ? ' · ' + esc(r.Direction.toLowerCase()) : '') + '</small>'; }], ['Category', 'Category'], ['Hits', 'Matched', 'num'], ['Status', 'Status', 'badge']],
    imports: [['Created', 'Imported', 'date'], ['FileName', 'File', function (r) { return '<b>' + esc(r.FileName) + '</b>' + sample(r) + '<small>' + esc(r.Source) + ' · ' + esc(r.Format) + '</small>'; }], ['AccountID', 'Account', function (r) { return esc(nm(r.AccountID)); }], ['DateFrom', 'Covers', function (r) { return date(r.DateFrom) + ' to ' + date(r.DateTo); }], ['Added', 'Added', 'num'], ['Duplicates', 'Already there', 'num'], ['Status', 'Status', 'badge']],
    reconciliations: [['Month', 'Month'], ['AccountID', 'Account', function (r) { return esc(nm(r.AccountID)); }], ['Difference', 'Difference', 'money'], ['Status', 'Status', 'badge']],
    balances: [['Date', 'Date', 'date'], ['Balance', 'Balance', function (r) { return amt(r.Balance); }, 'num'], ['Source', 'From'], ['Notes', 'Notes']],
    budgets: [['Month', 'Month'], ['Category', 'Category'], ['Amount', 'Budget', 'money']],
    goals: [['Title', 'Goal', function (r) { return '<b>' + esc(r.Title) + '</b>' + sample(r) + '<small>' + esc(r.Area) + ' · ' + esc(r.Horizon) + '</small>'; }], ['Progress', 'Progress', function (r) { return progress(r.Progress) + (r.Pace ? '<small>' + esc(r.Pace) + '</small>' : ''); }], ['Due', 'Finish by', 'date'], ['Status', 'Status', 'badge']],
    tasks: [['Title', 'Task', function (r) { return '<b>' + esc(r.Title) + '</b>' + sample(r) + (r.Repeat && r.Repeat !== 'Never' ? ' <span class="tag" title="Repeats">' + ic('repeat', 'ic-xs') + esc(r.Repeat) + '</span>' : '') + '<small>' + esc(nm(r.GoalID)) + '</small>'; }], ['Due', 'Due', function (r) { return r.Due ? '<span class="' + (r.Overdue ? 'late' : '') + '">' + date(r.Due) + '</span>' : ''; }], ['Priority', 'Priority', 'badge'], ['Status', 'Status', 'taskstatus']],
    checkIns: [['Date', 'Date', 'date'], ['Value', 'Value'], ['Note', 'Note']],
    reviews: [['Period', 'Period', function (r) { return '<b>' + esc(r.Type) + ' review ' + esc(r.Period) + '</b>' + sample(r); }], ['Score', 'Score', function (r) { return r.Score ? esc(r.Score) + '/10' : ''; }], ['Focus', 'Focus', function (r) { return '<small class="clip">' + esc(String(r.Focus || '').slice(0, 120)) + '</small>'; }], ['Status', 'Status', 'badge']],
  };
  var FILTERS = { accounts: ['Type', 'Bank', 'Status'], categories: ['Group', 'Kind', 'Need', 'Status'], rules: ['Category', 'Match', 'Status'], imports: ['Status', 'Source'], goals: ['Area', 'Horizon', 'Status'], tasks: ['Status', 'Priority', 'GoalID'], reviews: ['Type', 'Status'] };
  /* Board view: [field to group by, columns in order, can drag cards to change it] */
  var BOARD = {
    tasks: ['Status', function () { return L('taskStatuses'); }, true],
    goals: ['Status', function () { return L('goalStatuses'); }, true],
  };
  var BOARD_DEFAULT = { tasks: 0 };
  function boardPref(entity) { try { var v = localStorage.getItem('ll-view-' + entity); if (v) return v === 'board'; } catch (e) { /* storage blocked */ } return !!BOARD_DEFAULT[entity]; }
  var CAL = { tasks: ['Due'], goals: ['Start', 'Due'] };
  function viewPref(entity) {
    var v = ''; try { v = localStorage.getItem('ll-view-' + entity) || ''; } catch (e) { /* storage blocked */ }
    if (v === 'cal' && CAL[entity]) return 'cal'; if (v === 'time' && entity === 'projects') return 'time';
    return BOARD[entity] && boardPref(entity) ? 'board' : 'table';
  }
  function fdate(d) { return d instanceof Date ? d.getDate() + ' ' + MON[d.getMonth()] + ' ' + d.getFullYear() : date(d); }
  function ymd(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function dayOf(v) { if (!v) return null; var d = new Date(v); if (isNaN(d)) return null; return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function calItems(entity, rows) {
    var keys = CAL[entity], out = [];
    rows.forEach(function (r) {
      var a = dayOf(r[keys[0]]), b = keys[1] ? dayOf(r[keys[1]]) : null;
      if (!a && b) a = b; if (!a) return; if (!b || b < a) b = a;
      var span = Math.round((b - a) / 864e5); if (span > 120) { b = a; span = 0; }
      out.push({ r: r, a: a, b: b, tag: tagOf(entity, r)[0], title: cardTitle(entity, r), done: /^(Done|Paid|Completed|Cancelled|Accepted|Declined|Won|Lost)$/.test(r.Status || r.Stage || r.Shown || '') });
    });
    return out;
  }
  function calendar(entity, rows, st) {
    var items = calItems(entity, rows), now = new Date(), today = ymd(now);
    var m = st.month || new Date(now.getFullYear(), now.getMonth(), 1), first = new Date(m.getFullYear(), m.getMonth(), 1);
    var start = new Date(first); start.setDate(1 - ((first.getDay() + 6) % 7));
    var undated = rows.length - items.length, cells = '';
    for (var i = 0; i < 42; i++) {
      var d = new Date(start); d.setDate(start.getDate() + i); var key = ymd(d);
      var here = items.filter(function (it) { return d >= it.a && d <= it.b; });
      var late = function (it) { return !it.done && it.b < dayOf(now) && entity !== 'payments'; };
      cells += '<div class="cal-day' + (d.getMonth() !== m.getMonth() ? ' cal-day--out' : '') + (key === today ? ' cal-day--today' : '') + ((d.getDay() + 6) % 7 > 4 ? ' cal-day--wkend' : '') + '"><span class="cal-num">' + d.getDate() + '</span>' +
        here.slice(0, st.openDay === key ? 99 : 4).map(function (it) { return '<a class="cal-item' + (it.tag ? ' tagged' : '') + (it.done ? ' cal-item--done' : '') + (late(it) ? ' cal-item--late' : '') + '"' + tagStyle(it.tag) + ' href="#/' + entity + '/' + encodeURIComponent(it.r.id) + '" title="' + esc(it.title + (it.a < it.b ? ' (' + fdate(it.a) + ' to ' + fdate(it.b) + ')' : '')) + '">' + esc(it.title) + '</a>'; }).join('') +
        (here.length > 4 && st.openDay !== key ? '<button type="button" class="cal-more" data-calday="' + key + '">+' + (here.length - 4) + ' more</button>' : '') + '</div>';
    }
    var title = m.toLocaleDateString('en-ZA', { month: 'long', year: 'numeric' });
    var inMonth = items.filter(function (it) { return it.b >= first && it.a < new Date(m.getFullYear(), m.getMonth() + 1, 1); }).length;
    return '<div class="cal"><div class="cal-head"><div class="cal-nav"><button type="button" class="btn btn--ghost btn--sm" data-calmove="-1" aria-label="Previous month">‹</button><h3>' + esc(title) + '</h3><button type="button" class="btn btn--ghost btn--sm" data-calmove="1" aria-label="Next month">›</button><button type="button" class="btn btn--ghost btn--sm" data-calmove="0">Today</button></div>' +
      '<span class="text-muted">' + inMonth + ' this month' + (undated ? ' · ' + undated + ' without a ' + CAL[entity].map(function (k) { return k === 'NextDate' ? 'next action date' : k === 'ValidUntil' ? 'valid-until date' : k.toLowerCase() + ' date'; }).join(' or ') : '') + '</span></div>' +
      '<div class="cal-grid" role="grid">' + ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(function (w) { return '<div class="cal-wd">' + w + '</div>'; }).join('') + cells + '</div></div>';
  }
  /* Timeline: one bar per project from start to due date, across the months */
  function progress(p) { p = Number(p) || 0; return '<span class="prog"><i style="width:' + Math.min(100, p) + '%"></i></span><small>' + p + '%</small>'; }
  function health(r) { if (!r.LastChecked) return '<span class="text-muted">Not checked</span>'; return '<span class="dot dot--' + (r.Health === 'Up' ? 'up' : 'down') + '"></span>' + esc(r.Health) + ' <small>' + ago(r.LastChecked) + '</small>'; }
  function cell(c, r) {
    var v = r[c[0]], t = c[2];
    if (typeof t === 'function') return t(r);
    if (t === 'ref') return '<span class="ref">' + esc(v) + '</span>';
    if (t === 'money') return money(v);
    if (t === 'badge') return badge(v);
    if (t === 'date') return date(v);
    if (t === 'staff') return v ? '<span class="cell-person"><span class="avatar">' + initials(nm(v)) + '</span>' + esc(nm(v).split(' ')[0]) + '</span>' : '<span class="text-muted">–</span>';
    if (t === 'taskstatus') return r._canEdit ? '<select class="form-control form-control--sm" data-task-status="' + esc(r.id) + '">' + L('taskStatuses').map(function (s) { return '<option' + (s === v ? ' selected' : '') + '>' + s + '</option>'; }).join('') + '</select>' : badge(v);
    return esc(v);
  }
  function table(entity, rows, opts) {
    opts = opts || {};
    var cols = opts.cols || COLS[entity];
    if (!rows.length) return '<div class="empty">' + ic('folder') + '<p>' + esc(opts.empty || 'Nothing here yet.') + '</p></div>';
    return '<div class="table-scroll"><table class="data-table"><thead><tr>' + cols.map(function (c) { return '<th' + (c[2] === 'money' ? ' class="num"' : '') + '>' + c[1] + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) { var tg = tagOf(entity, r); return '<tr data-href="#/' + entity + '/' + encodeURIComponent(r.id) + '" tabindex="0"' + (tg[0] ? ' class="tagged"' + tagStyle(tg[0]) : '') + '>' + cols.map(function (c, i) { return '<td' + (c[2] === 'money' ? ' class="num"' : '') + '>' + (i === 0 ? tagDot(tg[0], tg[1]) : '') + cell(c, r) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
  }
  function listPage(entity, extra) {
    extra = extra || {};
    setTitle(TITLE[entity]);
    var st = (S.listState[entity] = S.listState[entity] || { q: '', f: {}, view: viewPref(entity) }); if (!st.view) st.view = viewPref(entity); st.board = st.view === 'board';
    return api('list', Object.assign({ entity: entity }, extra.query || {})).then(function (d) {
      mergeRefs(d);
      var rows = d.rows.map(function (r) { r._canEdit = d.canEdit; return r; });
      if (extra.prefilter) rows = rows.filter(extra.prefilter);
      var fl = FILTERS[entity] || [];
      var opts = {}; fl.forEach(function (k) { opts[k] = Array.from(new Set(rows.map(function (r) { return r[k]; }).filter(Boolean))).sort(); });
      var canNew = d.canEdit && ['journal', 'applications'].indexOf(entity) === -1 && extra.canNew !== false;
      view.innerHTML = '<div class="page-intro"><div><h1>' + TITLE[entity] + '</h1><p>' + esc(extra.intro || '') + '</p></div><div class="toolbar-right">' + (extra.buttons || '') +
        (BOARD[entity] || CAL[entity] ? '<div class="seg view-seg">' + [['table', 'List', 1], ['board', 'Board', BOARD[entity]], ['cal', 'Calendar', CAL[entity]], ['time', 'Timeline', entity === 'projects']].filter(function (v) { return v[2]; }).map(function (v) { return '<button class="seg-btn' + (st.view === v[0] ? ' on' : '') + '" data-view="' + v[0] + '">' + v[1] + '</button>'; }).join('') + '</div>' : '') +
        '<button class="btn btn--ghost btn--sm" data-export>' + ic('file') + ' Export CSV</button>' + (canNew ? '<button class="btn btn--primary btn--sm" data-new>+ ' + (extra.newLabel || 'New ' + LABEL[entity]) + '</button>' : '') + '</div></div>' +
        (extra.top || '') +
        '<section class="card"><div class="toolbar list-toolbar"><div class="toolbar-left"><input type="search" class="form-control" data-q placeholder="Filter ' + TITLE[entity].toLowerCase() + '" value="' + esc(st.q) + '" />' +
        fl.map(function (k) { return '<select class="form-control" data-f="' + k + '"><option value="">' + ({ Owner: 'Owner', MinistryID: 'Ministry', AgeGroup: 'Age group', JobSeeking: 'Looking for work', MaritalStatus: 'Marital status', BankAccount: 'Account' }[k] || k.replace(/([a-z])([A-Z])/g, '$1 $2')) + ': all</option>' + opts[k].map(function (o) { return '<option value="' + esc(o) + '"' + (st.f[k] === o ? ' selected' : '') + '>' + esc(k === 'Owner' || k === 'MinistryID' ? nm(o) : o) + '</option>'; }).join('') + '</select>'; }).join('') +
        '</div><span class="text-muted" data-count-label></span></div><div class="tag-key" data-tagkey hidden></div><div data-list></div></section>';
      var draw = function () {
        var q = st.q.toLowerCase();
        var shown = rows.filter(function (r) {
          if (q && JSON.stringify(r).toLowerCase().indexOf(q) === -1 && nm(r.MinistryID).toLowerCase().indexOf(q) === -1) return false;
          if (st.tag && tagOf(entity, r)[0] !== st.tag) return false;
          return Object.keys(st.f).every(function (k) { return !st.f[k] || String(r[k]) === st.f[k]; });
        });
        // colour key: one chip per colour in this list; click to show only that colour
        var keys = {}; rows.forEach(function (r) { var tg = tagOf(entity, r); if (tg[0]) { keys[tg[0]] = keys[tg[0]] || { n: 0, names: {} }; keys[tg[0]].n++; if (tg[1]) keys[tg[0]].names[tg[1]] = 1; } });
        var kl = Object.keys(keys), kb = $('[data-tagkey]');
        if (st.tag && !keys[st.tag]) st.tag = '';
        kb.hidden = !kl.length;
        kb.innerHTML = kl.length ? '<span class="tag-key-label">Colours</span>' + kl.map(function (c) { var names = Object.keys(keys[c].names); return '<button type="button" class="tag-chip' + (st.tag === c ? ' on' : '') + '" data-tag="' + c + '"' + tagStyle(c) + ' aria-pressed="' + (st.tag === c) + '">' + esc(names.slice(0, 2).join(', ') + (names.length > 2 ? ' +' + (names.length - 2) : '') || 'Tagged') + ' <small>' + keys[c].n + '</small></button>'; }).join('') + (st.tag ? '<button type="button" class="btn btn--ghost btn--sm" data-tag="">Show all</button>' : '') : '';
        $('[data-count-label]').textContent = shown.length + ' of ' + rows.length;
        $('[data-list]').innerHTML = st.view === 'board' && BOARD[entity] ? board(entity, shown) : st.view === 'cal' && CAL[entity] ? calendar(entity, shown, st) : table(entity, shown, { empty: rows.length ? 'Nothing matches the filter.' : 'No ' + TITLE[entity].toLowerCase() + ' yet.' });
        S.lastRows = shown;
      };
      draw();
      // drag a card to another column to change its status (desktop)
      if (BOARD[entity] && BOARD[entity][2] && d.canEdit) {
        var dragId = null;
        view.addEventListener('dragstart', function (e) { var c = e.target.closest('.board-card'); if (!c) return; dragId = c.getAttribute('data-id'); c.classList.add('dragging'); e.dataTransfer.effectAllowed = 'move'; try { e.dataTransfer.setData('text/plain', dragId); } catch (x) { /* old browsers */ } });
        view.addEventListener('dragend', function (e) { var c = e.target.closest('.board-card'); if (c) c.classList.remove('dragging'); $$('.board-col.drop').forEach(function (x) { x.classList.remove('drop'); }); });
        view.addEventListener('dragover', function (e) { var col = e.target.closest('.board-col'); if (!col || !dragId) return; e.preventDefault(); $$('.board-col.drop').forEach(function (x) { if (x !== col) x.classList.remove('drop'); }); col.classList.add('drop'); });
        view.addEventListener('drop', function (e) {
          var col = e.target.closest('.board-col'); if (!col || !dragId) return; e.preventDefault();
          var to = col.getAttribute('data-group'), key = BOARD[entity][0], r = rows.find(function (x) { return x.id === dragId; }); dragId = null;
          col.classList.remove('drop');
          if (!r || r[key] === to) return;
          var from = r[key], data = { id: r.id }; data[key] = to; r[key] = to; draw();
          api('save', { entity: entity, data: data }).then(function () { invalidate(entity); toast(esc(r.Name || r.Title || r.Subject || r.id) + ' moved to ' + to); })
            .catch(function (err) { r[key] = from; draw(); fail(err); });
        });
      }
      view.addEventListener('input', function (e) { if (e.target.matches('[data-q]')) { st.q = e.target.value; draw(); } });
      view.addEventListener('change', function (e) {
        if (e.target.matches('[data-f]')) { st.f[e.target.getAttribute('data-f')] = e.target.value; draw(); }
        var ts = e.target.closest('[data-task-status]');
        if (ts) { api('save', { entity: 'tasks', data: { id: ts.getAttribute('data-task-status'), Status: ts.value } }).then(function () { toast('Task updated'); var r = rows.find(function (x) { return x.id === ts.getAttribute('data-task-status'); }); if (r) r.Status = ts.value; }).catch(fail); }
      });
      view.addEventListener('click', function (e) {
        if (e.target.closest('[data-new]')) editForm(entity, null, extra.preset).then(function (id) { go('#/' + entity + '/' + id); });
        var tb = e.target.closest('[data-tag]'); if (tb) { var tc = tb.getAttribute('data-tag'); st.tag = st.tag === tc ? '' : tc; draw(); return; }
        var cm = e.target.closest('[data-calmove]'); if (cm) { var dlt = +cm.getAttribute('data-calmove'), base = st.month || new Date(new Date().getFullYear(), new Date().getMonth(), 1); st.month = dlt ? new Date(base.getFullYear(), base.getMonth() + dlt, 1) : null; draw(); return; }
        var cd = e.target.closest('[data-calday]'); if (cd) { st.openDay = cd.getAttribute('data-calday'); draw(); return; }
        var vb = e.target.closest('[data-view]'); if (vb) { st.view = vb.getAttribute('data-view'); st.board = st.view === 'board'; try { localStorage.setItem('ll-view-' + entity, st.view === 'table' ? 'list' : st.view); } catch (x) { /* storage blocked */ } $$('[data-view]').forEach(function (b) { b.classList.toggle('on', b === vb); }); draw(); }
        if (e.target.closest('[data-export]')) {
          var cols = Object.keys(rows[0] || {}).filter(function (k) { return k[0] !== '_' && k !== 'Lines' && k !== 'id'; });
          download(entity + '-' + today() + '.csv', csv([cols].concat(S.lastRows.map(function (r) { return cols.map(function (k) { return r[k]; }); }))));
        }
      });
      if (extra.after) extra.after(rows, d);
    });
  }
  function cardTitle(entity, r) { return r.Name || r.Title || r.Description || (r.Category ? r.Category + ' ' + money(r.Amount) : '') || r.id; }
  function cardSub(entity, r) {
    if (entity === 'tasks') return r.GoalID ? nm(r.GoalID) : '';
    if (entity === 'goals') return r.Area + ' · ' + r.Progress + '%';
    return '';
  }
  function cardMeta(entity, r) {
    var out = [];
    if (r.Amount) out.push('<b>' + money(r.Amount) + '</b>');
    if (r.Priority && r.Priority !== 'Normal') out.push(badge(r.Priority));
    var due = r.Due || r.Start || r.Date || (entity === 'applications' ? r.Created : '');
    if (due) out.push('<span>' + ic('calendar', 'ic-xs') + date(due) + '</span>');
    var who = r.Owner || r.Coordinator || r.Requester;
    if (who) out.push('<span class="avatar avatar--xs" title="' + esc(nm(who)) + '">' + esc(initials(nm(who))) + '</span>');
    if (r.Demo === 'yes') out.push('<span class="sample-tag">Sample</span>');
    return '<span class="board-meta">' + out.join('') + '</span>';
  }
  function board(entity, rows) {
    var cfg = BOARD[entity], key = cfg[0], groups = cfg[1]().slice(), drag = cfg[2] && rows.length && rows[0]._canEdit;
    rows.forEach(function (r) { if (r[key] && groups.indexOf(r[key]) === -1) groups.push(r[key]); });
    return '<div class="board' + (drag ? ' board--drag' : '') + '">' + groups.map(function (g) {
      var items = rows.filter(function (r) { return r[key] === g; });
      var sum = items.reduce(function (s, r) { return s + (Number(r.Value || r.Total || r.Amount || 0) || 0); }, 0);
      return '<div class="board-col" data-group="' + esc(g) + '"><div class="board-head"><b>' + esc(g) + '</b><span>' + items.length + (sum ? ' · ' + moneyShort(sum) : '') + '</span></div>' +
        items.map(function (r) {
          var tg = tagOf(entity, r);
          return '<a class="board-card' + (tg[0] ? ' tagged' : '') + '"' + tagStyle(tg[0]) + ' data-id="' + esc(r.id) + '"' + (drag ? ' draggable="true"' : '') + ' href="#/' + entity + '/' + encodeURIComponent(r.id) + '"><span class="board-top"><span class="board-id">' + esc(r.id) + '</span>' + (tg[0] && tg[1] && tg[1] !== cardTitle(entity, r) ? '<span class="board-tag">' + esc(tg[1]) + '</span>' : '') + '</span><b>' + esc(cardTitle(entity, r)) + '</b><small>' + esc(cardSub(entity, r) || '') + '</small>' +
            cardMeta(entity, r) + '</a>';
        }).join('') + (items.length ? '' : '<p class="board-empty">' + (drag ? 'Drop here' : 'None') + '</p>') + '</div>';
    }).join('') + '</div>';
  }

  /* ---------------- generic detail page ---------------- */
  function fieldValue(f, r) {
    var v = r[f.k];
    if (v === '' || v == null || (Array.isArray(v) && !v.length)) return '<span class="text-muted">–</span>';
    switch (f.t) {
      case 'money': return money(v);
      case 'amount': return amt(v);
      case 'date': return date(v);
      case 'staff': return esc(nm(v));
      case 'ref': return link(f.ref, v);
      case 'member': return link('members', v, nm(v));
      case 'multi': return String(v).split(',').filter(Boolean).map(function (x) { return '<span class="chip">' + esc(f.o && f.o.length && Array.isArray(f.o[0]) ? nm(x) : x) + '</span>'; }).join(' ');
      case 'incomepick': return String(v).split(',').filter(Boolean).map(function (x) { return link('income', x, x); }).join(', ');
      case 'url': return ext(v);
      case 'email': return '<a href="mailto:' + esc(v) + '">' + esc(v) + '</a>';
      case 'tel': return '<a href="tel:' + esc(String(v).replace(/\s/g, '')) + '">' + esc(v) + '</a>';
      case 'select': return f.o && f.o.length && Array.isArray(f.o[0]) ? esc((f.o.find(function (o) { return o[0] === v; }) || [0, v])[1]) : badge(v);
      case 'pct': return esc(v) + '%';
      case 'color': return okColor(v) ? '<span class="tag-chip"' + tagStyle(okColor(v)) + '>' + esc((SWATCHES.find(function (w) { return w[0] === okColor(v); }) || [0, okColor(v)])[1]) + '</span>' : '<span class="text-muted">–</span>';
      case 'textarea': return '<span class="pre">' + esc(v) + '</span>';
    }
    return esc(v);
  }
  var RELATED_LABEL = { imports: 'Imports', reconciliations: 'Reconciliations', balances: 'Balances', goals: 'Goals', rules: 'Rules', budgets: 'Budgets for single months', transactions: 'Transactions', tasks: 'Tasks', checkIns: 'Check-ins' };
  function detailPage(entity, id) {
    return api('get', { entity: entity, id: id }).then(function (d) {
      mergeRefs(d);
      var r = d.record;
      var title = r.Name || r.Title || (entity === 'transactions' ? (r.Merchant || r.Description) : entity === 'rules' ? 'Rule: "' + r.Keyword + '"' : entity === 'imports' ? r.FileName : entity === 'reviews' ? r.Type + ' review ' + r.Period : r.Description) || r.id;
      setTitle(title);
      var fields = F[entity]().filter(function (f) { return ['Title', 'Name'].indexOf(f.k) === -1 && !(entity === 'goals' && f.k === 'Why'); });
      var hook = DETAIL[entity] ? DETAIL[entity](r, d) : {};
      var status = r.Status;
      view.innerHTML = '<a class="back" href="#/' + entity + '">' + ic('arrow', 'flip') + ' ' + TITLE[entity] + '</a>' +
        '<div class="detail-header"><div><span class="ref">' + esc(r.id) + '</span><h1 class="detail-title">' + (function () { var tg = tagOf(entity, r); return tg[0] ? '<span class="tag-chip tag-chip--head"' + tagStyle(tg[0]) + ' title="Colour">' + esc(tg[1] || '') + '</span>' : ''; })() + esc(title) + '</h1><div class="detail-badges">' + badge(status) + (r.Health && entity === 'projects' ? badge(r.Health) : '') + (r.Priority ? badge(r.Priority) : '') + (r.Demo === 'yes' ? '<span class="badge badge--violet">Demo record</span>' : '') + '</div></div>' +
        '<div class="detail-actions">' + (hook.actions || '') + (d.canEdit && !hook.noEdit ? '<button class="btn btn--primary btn--sm" data-edit>' + 'Edit' + '</button>' : '') + (can('data.erase') || (d.canEdit && ['tasks', 'rules', 'transactions'].indexOf(entity) !== -1 && !(entity === 'transactions' && r.ImportID)) ? '<button class="btn btn--ghost btn--sm danger" data-delete>Delete</button>' : '') + '</div></div>' +
        (hook.top || '') +
        '<div class="detail-grid"><div class="detail-main">' + (hook.main || '') +
        '<section class="card"><div class="card-header"><h2 class="card-title">Details</h2></div><div class="detail-fields">' + fields.map(function (f) { return '<div class="' + (f.full ? 'full' : '') + '"><div class="detail-field-label">' + esc(f.l) + '</div><div class="detail-field-value">' + fieldValue(f, r) + '</div></div>'; }).join('') + '</div></section>' +
        Object.keys(d.related || {}).filter(function (k) { return !(hook.skipRelated || []).includes(k); }).map(function (k) {
          var rows = d.related[k];
          var add = hook.add && hook.add[k] ? '<button class="btn btn--ghost btn--sm" data-add="' + k + '">+ Add</button>' : '';
          if (!rows.length) return '<section class="card card--empty"><div class="card-header"><h2 class="card-title">' + RELATED_LABEL[k] + ' <span class="count-pill">0</span></h2><span class="text-muted">None yet</span>' + add + '</div></section>';
          return '<section class="card"><div class="card-header"><h2 class="card-title">' + RELATED_LABEL[k] + ' <span class="count-pill">' + rows.length + '</span></h2>' + add + '</div>' + table(k, rows.map(function (x) { x._canEdit = false; return x; }), { empty: 'None yet.' }) + '</section>';
        }).join('') +
        '</div><div class="detail-sidebar">' + (hook.side || '') +
        '<section class="card"><div class="card-header"><h2 class="card-title">History</h2></div><ul class="timeline-list">' +
        (d.activity.length ? d.activity.map(function (a) { return '<li><b>' + esc(prettyAction(a.action)) + '</b><small>' + esc(a.actor) + ' · ' + ago(a.time) + '</small>' + (a.details ? '<span>' + esc(a.details) + '</span>' : '') + '</li>'; }).join('') : '<li class="text-muted">No changes recorded yet.</li>') +
        '</ul><p class="card-sub">Created ' + date(r.Created) + (r.Updated ? ' · updated ' + ago(r.Updated) : '') + '</p></section></div></div>';
      view.addEventListener('click', function (e) {
        if (e.target.closest('[data-edit]')) editForm(entity, r).then(rerender);
        if (e.target.closest('[data-edit]') && entity === 'goals') { /* lists refresh in editForm */ }
        if (e.target.closest('[data-delete]')) confirmBox('Delete ' + LABEL[entity] + ' ' + r.id + '? This cannot be undone.', 'Delete').then(function (yes) { if (yes) api('remove', { entity: entity, id: r.id }).then(function () { invalidate(entity); toast('Deleted ' + r.id); go('#/' + entity); }).catch(fail); });
        var add = e.target.closest('[data-add]'); if (add && hook.add) { var k = add.getAttribute('data-add'); editForm(k, null, hook.add[k]).then(rerender); }
        if (hook.click) hook.click(e, r, d);
      });
      if (hook.after) hook.after();
    });
  }
  var SING = { accounts: 'account', transactions: 'transaction', categories: 'category', rules: 'rule', imports: 'import', balances: 'balance', budgets: 'budget', reconciliations: 'reconciliation', goals: 'goal', tasks: 'task', checkins: 'check-in', reviews: 'review' };
  function prettyAction(a) { var m = /^([a-zA-Z]+)_(created|updated|deleted)$/.exec(a); if (m) m[1] = m[1].toLowerCase(); if (m && SING[m[1]]) return m[2][0].toUpperCase() + m[2].slice(1) + ' ' + SING[m[1]]; return String(a).replace(/_/g, ' ').replace(/^(\w)/, function (c) { return c.toUpperCase(); }); }

  /* ---------------- files: pick, send, open (private; contents come from the backend) ---------------- */
  var UPLOAD_MAX = 10 * 1024 * 1024;
  function fsize(n) { n = Number(n) || 0; return n >= 1048576 ? (n / 1048576).toFixed(1) + ' MB' : n >= 1024 ? Math.round(n / 1024) + ' KB' : n + ' B'; }
  function readB64(file) { return new Promise(function (res, rej) { var fr = new FileReader(); fr.onload = function () { res(String(fr.result).replace(/^data:[^,]*,/, '')); }; fr.onerror = function () { rej(new Error('Could not read the file.')); }; fr.readAsDataURL(file); }); }
  function pickFile(accept) {
    return new Promise(function (res) {
      var inp = document.createElement('input'); inp.type = 'file'; inp.accept = accept || ''; inp.style.display = 'none';
      inp.addEventListener('change', function () { var f = inp.files[0]; inp.remove(); if (!f) return; if (f.size > UPLOAD_MAX) { toast('Files can be up to 10 MB.', 'bad'); return; } res(f); });
      document.body.appendChild(inp); inp.click();
    });
  }
  function openFile(d) {
    var bin = atob(d.data), arr = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    var url = URL.createObjectURL(new Blob([arr], { type: d.mime || 'application/octet-stream' }));
    if (/^(image\/|application\/pdf)/.test(d.mime)) { var w = window.open(url, '_blank', 'noopener'); if (!w) { var a0 = document.createElement('a'); a0.href = url; a0.download = d.name; a0.click(); } }
    else { var a = document.createElement('a'); a.href = url; a.download = d.name || 'file'; document.body.appendChild(a); a.click(); a.remove(); }
    setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
  }
  function attach(kind, id, accept) {
    return pickFile(accept || '.pdf,.png,.jpg,.jpeg,.webp,.heic').then(function (f) {
      toast('Uploading ' + f.name + '…');
      return readB64(f).then(function (b64) { return api('attachProof', { kind: kind, id: id, name: f.name, data: b64 }); }).then(function () { toast('Attached ' + f.name); rerender(); }, fail);
    });
  }
  /** Upload a document; meta = { Title, Category, LinkType, LinkID, Confidential } or { id } for a new version. */
  function uploadDoc(meta) {
    if (meta.id) return pickFile().then(function (f) { toast('Uploading ' + f.name + '…'); return readB64(f).then(function (b64) { return api('uploadDocument', { meta: { id: meta.id }, name: f.name, data: b64 }); }).then(function (r) { toast('Version ' + r.version + ' uploaded'); rerender(); }, fail); });
    var m = modal('<form novalidate><div class="modal-head"><h2 class="modal-title">Upload a document</h2><button type="button" class="icon-btn" data-close aria-label="Close">' + ic('close') + '</button></div><p class="form-error alert alert--error" hidden></p><div class="form-grid">' +
      '<div class="form-group full"><label>File (PDF, Word, Excel, PowerPoint, images, up to 10 MB) *</label><input class="form-control" type="file" name="file" required /></div>' +
      '<div class="form-group full"><label>Title</label><input class="form-control" name="Title" value="' + esc(meta.Title || '') + '" placeholder="Taken from the file name if empty" /></div>' +
      '<div class="form-group"><label>Category</label><select class="form-control" name="Category">' + L('docCategories').map(function (c) { return '<option' + (c === (meta.Category || 'Other') ? ' selected' : '') + '>' + esc(c) + '</option>'; }).join('') + '</select></div>' +
      '<div class="form-group"><label>Confidential</label><select class="form-control" name="Confidential"><option value="no">No</option>' + (can('documents.confidential') ? '<option value="yes">Yes: only people with confidential access</option>' : '') + '</select></div>' +
      (meta.LinkType ? '<div class="form-group full"><p class="text-muted">Linked to ' + esc(LABEL[meta.LinkType] || meta.LinkType) + ' ' + esc(nm(meta.LinkID) || meta.LinkID) + '</p></div>' : '') +
      '</div><div class="modal-actions"><button type="button" class="btn btn--ghost" data-close>Cancel</button><button class="btn btn--primary">Upload</button></div></form>');
    var f = $('form', m.el);
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var file = f.file.files[0], er = $('.form-error', m.el);
      if (!file) { er.textContent = 'Choose a file.'; er.hidden = false; return; }
      if (file.size > UPLOAD_MAX) { er.textContent = 'Files can be up to 10 MB.'; er.hidden = false; return; }
      var btn = $('button.btn--primary', m.el); btn.disabled = true; btn.textContent = 'Uploading…';
      readB64(file).then(function (b64) { return api('uploadDocument', { name: file.name, data: b64, meta: { Title: f.Title.value.trim(), Category: f.Category.value, Confidential: f.Confidential.value, LinkType: meta.LinkType || '', LinkID: meta.LinkID || '' } }); })
        .then(function (r) { m.close(); invalidate('documents'); toast('Uploaded ' + r.id); rerender(); }, function (x) { btn.disabled = false; btn.textContent = 'Upload'; er.textContent = x.message; er.hidden = false; });
    });
  }
  /* small helpers for the detail screens */
  function card(title, body, extraHead) { return '<section class="card"><div class="card-header"><h2 class="card-title">' + title + '</h2>' + (extraHead || '') + '</div>' + body + '</section>'; }
  function promptModal(title, body, okText, onOk) {
    var m = modal('<form novalidate><div class="modal-head"><h2 class="modal-title">' + esc(title) + '</h2><button type="button" class="icon-btn" data-close aria-label="Close">' + ic('close') + '</button></div><p class="form-error alert alert--error" hidden></p>' + body +
      '<div class="modal-actions"><button type="button" class="btn btn--ghost" data-close>Cancel</button><button class="btn btn--primary">' + esc(okText) + '</button></div></form>');
    var f = $('form', m.el);
    wirePickers(m.el);
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var btn = $('button.btn--primary', m.el); btn.disabled = true;
      Promise.resolve(onOk(f, m)).then(function () { m.close(); }, function (x) { btn.disabled = false; var er = $('.form-error', m.el); er.textContent = x.message; er.hidden = false; });
    });
    return m;
  }
  function chipsPick(name, opts, on) { return '<div class="chips-pick" data-multi="' + name + '">' + opts.map(function (o) { return '<label class="chip-pick"><input type="checkbox" value="' + esc(o[0]) + '"' + (on.indexOf(o[0]) !== -1 ? ' checked' : '') + ' /><span>' + esc(o[1]) + '</span></label>'; }).join('') + '</div>'; }
  function checked(root, name) { return $$('[data-multi="' + name + '"] input:checked', root).map(function (x) { return x.value; }); }
  function stepTrack(steps, current) {
    var i = steps.indexOf(current);
    return '<ol class="stage-track">' + steps.map(function (s, k) { return '<li class="' + (k < i ? 'done' : k === i ? 'now' : '') + '"><span></span><small>' + esc(s) + '</small></li>'; }).join('') + '</ol>';
  }
  function hbars(parts, drill) {
    var max = Math.max.apply(null, parts.map(function (p) { return p[1]; }).concat([1]));
    return '<div class="hbars">' + parts.map(function (p) { var inner = '<span>' + esc(p[0]) + '</span><div><i style="width:' + (p[1] / max * 100) + '%"></i></div><b>' + p[1] + '</b>';
      return drill && p[1] ? '<button type="button" class="hbar hbar--btn" data-drill="' + esc(drill) + '" data-val="' + esc(p[0]) + '" title="Show these members">' + inner + '</button>' : '<div class="hbar">' + inner + '</div>'; }).join('') + '</div>';
  }
  function objParts(o) { return Object.keys(o || {}).map(function (k) { return [k, o[k]]; }); }

  /* ---------------- Life Ledger screens ---------------- */
  function amt(n) { var v = Number(n) || 0; return '<span class="' + (v < 0 ? 'amt-out' : v > 0 ? 'amt-in' : '') + '">' + (v > 0 ? '+' : '') + money(v) + '</span>'; }
  function monthLabel(k) { var p = String(k || '').split('-'); return p.length > 1 ? MON[Number(p[1]) - 1] + ' ' + p[0] : k; }
  function startDay() { var n = Number(S.settings && S.settings.values && S.settings.values.month_start_day) || 1; return Math.min(28, Math.max(1, n)); }
  /** The money month we are in: with a pay month from the 20th, 20 Dec to 19 Jan is "2027-01". */
  function thisMonth() { var d = new Date(), s = startDay(); if (s > 1 && d.getDate() >= s) d = new Date(d.getFullYear(), d.getMonth() + 1, 1); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2); }
  function calMonth() { return today().slice(0, 7); }
  function monthRange(k) { var s = startDay(); if (s === 1) return ''; var p = k.split('-').map(Number), a = new Date(p[0], p[1] - 2, s), b = new Date(p[0], p[1] - 1, s - 1); return a.getDate() + ' ' + MON[a.getMonth()] + ' to ' + b.getDate() + ' ' + MON[b.getMonth()]; }
  function shiftMonth(k, n) { var p = k.split('-').map(Number), d = new Date(p[0], p[1] - 1 + n, 1); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2); }
  function q(k) { return (S.query || {})[k]; }
  function pct(a, b) { return b ? Math.round(a / b * 100) : 0; }
  function meter(p, opts) {
    opts = opts || {}; p = Math.max(0, Number(p) || 0);
    var cls = opts.cls || (p > 100 ? 'over' : p >= 90 ? 'near' : 'ok');
    return '<span class="meter meter--' + cls + '"><i style="width:' + Math.min(100, p) + '%"></i>' + (opts.mark !== undefined && opts.mark !== null ? '<b class="meter-mark" style="left:' + Math.min(100, opts.mark) + '%" title="Where you should be by now: ' + opts.mark + '%"></b>' : '') + '</span>';
  }
  function paceBadge(p) { return p ? '<span class="pace pace--' + p.toLowerCase().replace(/[^a-z]+/g, '-') + '">' + esc(p) + '</span>' : ''; }
  function monthPicker(months, cur, attr) { var list = months.indexOf(cur) === -1 ? [cur].concat(months) : months; return '<select class="form-control form-control--sm" ' + attr + ' aria-label="Month">' + list.map(function (m) { return '<option value="' + m + '"' + (m === cur ? ' selected' : '') + '>' + monthLabel(m) + (monthRange(m) ? ' · ' + monthRange(m) : '') + '</option>'; }).join('') + '</select>'; }
  function refreshLists() { return api('settings').then(function (s) { S.settings = s; S.lists = s.lists; }); }
  function kpi(icon, value, label, sub, href, cls) { return '<a class="kpi kpi--' + (cls || 0) + '" href="' + (href || '#/dashboard') + '"><div class="kpi-icon">' + ic(icon) + '</div><div class="kpi-value">' + value + '</div><div class="kpi-label">' + esc(label) + '</div><div class="kpi-sub">' + sub + '</div></a>'; }

  /* ---- dashboard: five questions, next actions, upcoming dates, quick actions ---- */
  function pctChip(v, goodWhenUp) { if (v === null || v === undefined || !isFinite(v)) return ''; var up = v >= 0, good = goodWhenUp ? up : !up; return '<span class="chip-pct ' + (good ? 'good' : 'bad') + '">' + (up ? '↑' : '↓') + ' ' + Math.abs(v).toFixed(1) + '%</span>'; }
  function sideMonth(tm) { var el = $('#side-month'); if (!el || !tm) return; el.hidden = false; el.href = '#/reconcile';
    el.innerHTML = '<span class="sm-ic">' + ic('calendar') + '</span><span><b>This month</b><small>' + esc(tm.label) + '</small></span><span class="sm-st ' + (tm.reconciled ? 'ok' : 'no') + '">' + ic(tm.reconciled ? 'check' : 'clock', 'ic-xs') + (tm.reconciled ? ' Reconciled' : ' Not closed yet') + '</span><span class="sm-days"><b>' + tm.daysToEnd + '</b> days to month-end</span>'; }
  var GROUP_IC = { Housing: 'home', Food: 'receipt', Transport: 'arrow', Personal: 'user', Family: 'users', Subscriptions: 'repeat', Health: 'heart', Education: 'book', Giving: 'gift', 'Loans & credit': 'scale', 'Bank charges': 'info', Other: 'tag', 'Not mapped yet': 'tag' };
  var AREA_IC = { 'Finance': 'money', 'Career': 'growth', 'Learning': 'book', 'Business (M-Tech)': 'chart', 'Health & fitness': 'heart', 'Faith & spirit': 'star', 'Family & relationships': 'users', 'Personal growth': 'target', 'Home & lifestyle': 'home', 'Giving & community': 'gift' };
  function dashboard() {
    setTitle('Dashboard');
    var pre = S.bootDash; S.bootDash = null;
    var month = S.listState.dashMonth || '';
    return (pre && !month ? Promise.resolve(pre) : api('dashboard', { month: month })).then(function (d) {
      mergeRefs(d); sideMonth(d.thisMonth);
      var k = d.kpis, money_ = k.netWorth !== undefined, life = k.goalsActive !== undefined;
      var months = (d.months || []).slice(0, 18);
      var head = '<div class="dash-head"><div><h1>Dashboard</h1><p>' + (d.theme ? 'Word for the year: <b class="theme-word">' + esc(d.theme) + '</b> · ' : '') + 'Your financial position, progress and next actions at a glance.</p></div>' +
        (money_ ? '<label class="month-pick">' + ic('calendar') + '<select data-dmonth aria-label="Month">' + months.map(function (m) { return '<option value="' + m + '"' + (m === d.month ? ' selected' : '') + '>' + esc(monthLabelLong(m)) + (monthRange(m) ? ' · ' + monthRange(m) : '') + '</option>'; }).join('') + '</select></label>' : '') + '</div>';
      var kp = '';
      if (money_) {
        kp += '<a class="kp kp--nw" href="#/reports"><span class="kp-h">' + ic('scale') + ' Net worth</span><b>' + money(Math.round(k.netWorth)) + '</b><span class="kp-s">' + pctChip(k.netWorthPct, true) + ' vs ' + esc(monthLabel(shiftMonth(d.month, -1)).slice(0, 3)) + ' (' + moneyShort(k.netWorthPrev) + ')</span></a>';
        kp += '<a class="kp kp--sp" href="#/month?m=' + d.month + '"><span class="kp-h">' + ic('receipt') + ' Monthly spending</span><b>' + money(Math.round(k.spent)) + '</b><span class="kp-s">vs budget ' + money(Math.round(k.budgetSpend)) + ' ' + (k.budgetSpend ? pctChip(k.spendVsBudgetPct, false) : '') + '</span></a>';
        kp += '<a class="kp kp--bs" href="#/budget"><span class="kp-h">' + ic('pie') + ' Budget status</span><b>' + k.budgetUsedPct + '%</b><span class="kp-s">of budget used</span>' + meter(k.budgetUsedPct) + '</a>';
      }
      if (life) {
        kp += '<a class="kp kp--gl" href="#/goals"><span class="kp-h">' + ic('target') + ' Active goals</span><b>' + k.goalsActive + '</b><span class="kp-s">' + k.goalsOnTrack + ' on track · <span class="' + (k.goalsBehind ? 'late' : '') + '">' + k.goalsBehind + ' behind</span></span></a>';
        kp += '<a class="kp kp--tk" href="#/tasks"><span class="kp-h">' + ic('checksquare') + ' Tasks due</span><b>' + k.tasksWeek + '</b><span class="kp-s">this week' + (k.tasksLate ? ' · <span class="late">' + k.tasksLate + ' overdue</span>' : '') + '</span></a>';
      }
      var q = [];
      if (money_) {
        q.push('<section class="q q-1"><div class="q-head"><span class="q-n">1</span><div><h2>Where do I stand financially?</h2><p>Overview of my money, assets and liabilities.</p></div></div>' +
          '<div class="stand"><a href="#/accounts"><span>' + ic('wallet') + ' Total assets</span><b>' + money(Math.round(k.assets)) + '</b></a><a href="#/insights"><span>' + ic('scale') + ' Total liabilities</span><b>(' + money(Math.round(Math.abs(k.liabilities))) + ')</b></a><a class="is-total" href="#/reports"><span>= Net worth</span><b>' + money(Math.round(k.netWorth)) + '</b></a></div></section>');
        q.push('<section class="q q-2"><div class="q-head"><span class="q-n">2</span><div><h2>Am I spending according to my budget?</h2><p>Actual spending against budget by group (' + esc(d.monthLabel) + ').</p></div></div>' +
          (d.budgetGroups.length ? '<div class="bg-list">' + d.budgetGroups.slice(0, 7).map(function (g) { return '<a class="bg-row" href="#/month?m=' + d.month + '"><span class="bg-name">' + ic(GROUP_IC[g.name] || 'tag') + ' ' + esc(g.name) + '</span>' + (g.budget ? meter(g.pct) : '<span class="meter meter--near"><i style="width:100%"></i></span>') + '<span class="bg-amt"><b>' + money(Math.round(g.actual)) + '</b>' + (g.budget ? ' / ' + money(Math.round(g.budget)) : '') + '</span><span class="bg-pct">' + (g.pct === null ? '–' : g.pct + '%') + '</span></a>'; }).join('') + '</div>' : '<p class="text-muted">No spending yet this month.</p>') + '</section>');
      }
      q.push('<section class="q q-3"><div class="q-head"><span class="q-n">3</span><div><h2>What needs my attention?</h2><p>Items that need action or follow-up.</p></div></div>' +
        (d.attention.length ? '<div class="att-list">' + d.attention.map(function (a) { return '<a class="att att--' + a.kind + '" href="' + a.href + '">' + ic(a.icon || 'info') + '<span>' + esc(a.text) + '</span><svg class="chev-r" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></a>'; }).join('') + '</div>' : '<div class="empty empty--sm">' + ic('check') + '<p>All clear. Nothing needs you.</p></div>') + '</section>');
      if (life) q.push('<section class="q q-4"><div class="q-head"><span class="q-n">4</span><div><h2>Am I making progress towards my goals?</h2><p>Key goals and where they stand.</p></div></div>' +
        (d.goals.length ? '<div class="gp-list">' + d.goals.map(function (g) { var col = okColor(g.color) || '#047857'; return '<a class="gp" href="#/goals/' + encodeURIComponent(g.id) + '"' + tagStyle(col) + '><span class="gp-ic">' + ic(AREA_IC[g.area] || 'target') + '</span><span class="gp-t">' + esc(g.title) + '</span>' + meter(g.Progress, { cls: g.Pace === 'Behind' || g.Pace === 'Past due' ? 'near' : 'ok', mark: g.Expected }) + '<span class="gp-p">' + g.Progress + '%</span><span class="gp-d">' + ic('calendar', 'ic-xs') + ' ' + (g.due ? esc(monthLabel(g.due.slice(0, 7))) : '–') + '</span></a>'; }).join('') + '</div>' : '<div class="empty empty--sm"><p>No goals yet.</p><button class="btn btn--primary btn--sm" data-q-new="goals">Add a goal</button></div>') + '</section>');
      if (life) q.push('<section class="q q-5 span-all"><div class="q-head"><span class="q-n">5</span><div><h2>What must I do next?</h2><p>A focused plan for the next few days.</p></div></div><div class="next-row">' +
        [['today', 'check', 'Today', d.next.today, 'Tasks due today' + (d.next.late ? ', ' + d.next.late + ' overdue' : '')], ['week', 'calendar', 'This week', d.next.week, 'Payments, tasks, goal updates'], ['month', 'flag', 'This month', d.next.month, 'Close, review and set next month']].map(function (x, i) {
          return '<a class="nx-card' + (i === 0 ? ' is-main' : '') + '" href="#/tasks?due=' + x[0] + '">' + ic(x[1]) + '<span><b>' + x[2] + ' (' + x[3] + ')</b><small>' + x[4] + '</small></span><svg class="chev-r" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></a>'; }).join('') + '</div></section>');
      var right = '<aside class="dash-side"><section class="card side-card"><div class="sc-head">' + ic('check') + '<div><h2>Your next actions</h2><p>What to do now and next.</p></div></div><ul class="na-list">' +
        (d.actions.length ? d.actions.slice(0, 7).map(function (a) { return '<li>' + (a.taskId && can('goals.edit') ? '<label class="check"><input type="checkbox" data-done="' + esc(a.taskId) + '"><span></span></label>' : '<span class="na-dot"></span>') + '<a href="' + (a.href || '#/tasks/' + a.taskId) + '">' + esc(a.text) + (a.due ? '<small class="' + (a.soon ? 'due-soon' : '') + '">' + (a.due < d.today ? 'Overdue · ' : a.due === d.today ? 'Today · ' : 'Due ') + date(a.due) + '</small>' : '') + '</a></li>'; }).join('') : '<li class="text-muted">Nothing waiting. Enjoy the day.</li>') + '</ul></section>' +
        '<section class="card side-card"><div class="sc-head">' + ic('calendar') + '<div><h2>Upcoming dates</h2><p>Next three weeks · <a href="#/calendar">Calendar</a></p></div></div>' + (d.upcoming.length ? '<ul class="ud-list">' + d.upcoming.map(function (u) { return '<li><i class="ud-dot ud--' + u.kind + '"></i><a href="' + (u.href || '#/calendar') + '">' + esc(u.title) + (u.amount ? ' <small>' + money(u.amount) + '</small>' : '') + '</a><span>' + esc(dayShort(u.date)) + (u.time ? ' ' + esc(u.time) : '') + '</span></li>'; }).join('') + '</ul>' : '<p class="text-muted">Nothing in the next three weeks.</p>') + '</section>' +
        '<section class="card side-card"><div class="sc-head">' + ic('bulb') + '<div><h2>Quick actions</h2></div></div><div class="qa-grid">' +
        (can('money.edit') ? '<button class="qa" data-qa="tx">' + ic('receipt') + '<span>Add transaction</span></button>' : '') + (can('goals.edit') ? '<button class="qa" data-qa="goal">' + ic('target') + '<span>Add goal</span></button><button class="qa" data-qa="task">' + ic('checksquare') + '<span>Add task</span></button>' : '') +
        (can('reports.view') ? '<a class="qa" href="#/reports">' + ic('chart') + '<span>Run reports</span></a>' : '') + (can('imports.run') ? '<a class="qa" href="#/import">' + ic('upload') + '<span>Import statements</span></a>' : '') + (can('goals.edit') ? '<button class="qa" data-qa="voice"><svg viewBox="0 0 24 24" class="ic" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg><span>Say it</span></button>' : '') + '</div></section></aside>';
      var byN = {}; q.forEach(function (h) { var m = /class="q q-(\d)/.exec(h); if (m) byN[m[1]] = h; });
      var flags = d.flags || [], reds = flags.filter(function (f) { return f.level === 'red'; }).length;
      var sideCards = right.split('<section class="card side-card">');
      var tabs = [];
      if (money_) tabs.push({ id: 'flags', label: 'Red flags', count: flags.length, hot: reds, html: '<section class="q q-flags"><div class="q-head"><span class="q-n">' + ic('flag') + '</span><div><h2>Where did my money go wrong?</h2><p>Over budget, more than usual, things you are watching, and payments to automate (' + esc(d.monthLabel) + ').</p></div></div><div data-dflags>' + flagList(flags, d.month, { max: 8 }) + '</div>' + (flags.length > 8 ? '<a class="q-more" href="#/moneydate">All ' + flags.length + ' on the money date</a>' : '') + '</section>' });
      if (byN[2]) tabs.push({ id: 'budget', label: 'Budget', html: byN[2] });
      if (byN[1]) tabs.push({ id: 'stand', label: 'Where I stand', html: byN[1] });
      if (byN[4]) tabs.push({ id: 'goals', label: 'Goals', html: byN[4] });
      if (byN[3]) tabs.push({ id: 'attention', label: 'Attention', count: d.attention.length, html: byN[3] });
      if (byN[5]) tabs.push({ id: 'next', label: 'Next', html: byN[5] });
      if (sideCards[1]) tabs.push({ id: 'todo', label: 'To do', phone: 1, html: '<section class="card side-card">' + sideCards[1] });
      if (sideCards[2]) tabs.push({ id: 'dates', label: 'Coming up', phone: 1, html: '<section class="card side-card">' + sideCards[2] });
      var saved = (function () { try { return localStorage.getItem('ll-dash-tab'); } catch (e) { return ''; } })();
      var cur = tabs.some(function (t) { return t.id === saved; }) ? saved : (reds && money_ ? 'flags' : tabs.length ? tabs[0].id : '');
      var tabBar = '<div class="dtabs" role="tablist" aria-label="Dashboard sections">' + tabs.map(function (t) { return '<button type="button" role="tab" id="dt-' + t.id + '" class="dtab' + (t.phone ? ' dtab--phone' : '') + (t.id === cur ? ' on' : '') + '" aria-selected="' + (t.id === cur) + '" aria-controls="dp-' + t.id + '" data-dtab="' + t.id + '">' + esc(t.label) + (t.count ? '<span class="dtab-n' + (t.hot ? ' hot' : '') + '">' + t.count + '</span>' : '') + '</button>'; }).join('') + '</div>';
      var panels = tabs.map(function (t) { return '<div class="dpanel' + (t.phone ? ' dpanel--phone' : '') + '" role="tabpanel" id="dp-' + t.id + '" aria-labelledby="dt-' + t.id + '"' + (t.id === cur ? '' : ' hidden') + '>' + t.html + '</div>'; }).join('');
      view.innerHTML = head + '<div class="dash2"><div class="dash-main"><div class="kp-row">' + kp + '</div>' + tabBar + panels + '</div>' + right + '</div>';
      var dfb = $('[data-dflags]'); if (dfb) wireFlags(dfb, flags, d.month);
      view.addEventListener('click', function (e) { var b = e.target.closest('[data-dtab]'); if (!b) return; var id = b.getAttribute('data-dtab');
        $$('.dtab', view).forEach(function (x) { var on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-selected', on); });
        $$('.dpanel', view).forEach(function (p2) { p2.hidden = p2.id !== 'dp-' + id; }); try { localStorage.setItem('ll-dash-tab', id); } catch (er) { /* private mode */ } });
      var dm = $('[data-dmonth]'); if (dm) dm.addEventListener('change', function () { S.listState.dashMonth = dm.value === thisMonth() ? '' : dm.value; rerender(); });
      wireTaskChecks(view);
      view.addEventListener('click', function (e) {
        var qa = e.target.closest('[data-qa]'), qn = e.target.closest('[data-q-new]');
        var what = qa ? qa.getAttribute('data-qa') : qn ? (qn.getAttribute('data-q-new') === 'goals' ? 'goal' : 'task') : '';
        if (what === 'tx') editForm('transactions', null, { Date: today() }).then(rerender);
        if (what === 'goal') editForm('goals').then(function (id) { go('#/goals/' + id); });
        if (what === 'task') editForm('tasks').then(rerender);
        if (what === 'voice') openVoice();
      });
    });
  }
  function monthLabelLong(k) { var p = String(k).split('-'); return ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][Number(p[1]) - 1] + ' ' + p[0]; }
  function dayShort(s) { var d = new Date(s + 'T00:00:00'); return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d.getDay()] + ', ' + d.getDate() + ' ' + MON[d.getMonth()]; }

  /* ---- calendar: Google Calendar events plus everything dated in Life Ledger ---- */
  function calendarPage() {
    setTitle('Calendar');
    var st = S.listState.cal = S.listState.cal || { month: calMonth() };
    return api('calendar', { month: st.month }).then(function (d) {
      var by = {}; d.items.forEach(function (i) { (by[i.date] = by[i.date] || []).push(i); });
      var p = d.month.split('-').map(Number), first = new Date(p[0], p[1] - 1, 1), startDow = (first.getDay() + 6) % 7, days = new Date(p[0], p[1], 0).getDate(), t = today();
      var cells = ''; for (var i = 0; i < startDow; i++) cells += '<div class="lc-cell is-empty"></div>';
      for (var dd = 1; dd <= days; dd++) { var key = d.month + '-' + ('0' + dd).slice(-2), list = by[key] || [];
        cells += '<div class="lc-cell' + (key === t ? ' is-today' : key < t ? ' is-past' : '') + '"><span class="lc-day">' + dd + '</span>' + list.slice(0, 4).map(function (x) { return '<a class="lc-item ci--' + x.kind + '" href="' + (x.href || '#/calendar') + '" title="' + esc(x.title) + '">' + (x.time ? '<b>' + esc(x.time) + '</b> ' : '') + esc(x.title) + '</a>'; }).join('') + (list.length > 4 ? '<small class="lc-more">+' + (list.length - 4) + ' more</small>' : '') + '</div>'; }
      var agenda = d.items.filter(function (x) { return x.date >= (d.month === calMonth() ? t : d.month + '-01'); });
      view.innerHTML = '<div class="page-intro"><div><h1>' + esc(monthLabelLong(d.month)) + '</h1><p>' + (d.googleConnected ? 'Your Google Calendar events together with tasks, goal deadlines, your money date and the payments and income Life Ledger expects.' : 'Tasks, goal deadlines, your money date and expected payments. Your Google Calendar appears here once the backend is connected.') + '</p></div><div class="toolbar-right"><div class="seg"><button class="seg-btn" data-cm="-1">‹</button><button class="seg-btn on" data-cm="0">Today</button><button class="seg-btn" data-cm="1">›</button></div>' + (can('goals.edit') ? '<button class="btn btn--primary btn--sm" data-newtask>+ Task</button>' : '') + '</div></div>' +
        '<div class="lc-legend">' + [['event', 'Google Calendar'], ['task', 'Task'], ['goal', 'Goal deadline'], ['payment', 'Expected payment'], ['income', 'Expected income'], ['moneydate', 'Money date']].map(function (x) { return '<span><i class="ud-dot ud--' + x[0] + '"></i>' + x[1] + '</span>'; }).join('') + '</div>' +
        '<div class="lc-wrap"><div class="lc-grid"><div class="lc-dow">Mon</div><div class="lc-dow">Tue</div><div class="lc-dow">Wed</div><div class="lc-dow">Thu</div><div class="lc-dow">Fri</div><div class="lc-dow">Sat</div><div class="lc-dow">Sun</div>' + cells + '</div>' +
        '<section class="card lc-agenda"><div class="card-header"><h2 class="card-title">Coming up</h2></div>' + (agenda.length ? '<ul class="ud-list">' + agenda.slice(0, 30).map(function (u) { return '<li><i class="ud-dot ud--' + u.kind + '"></i><a href="' + (u.href || '#/calendar') + '">' + esc(u.title) + (u.amount ? ' <small>' + money(u.amount) + '</small>' : '') + '</a><span>' + esc(dayShort(u.date)) + (u.time ? ' ' + esc(u.time) : '') + '</span></li>'; }).join('') + '</ul>' : '<p class="text-muted">Nothing else this month.</p>') + '</section></div>';
      view.addEventListener('click', function (e) {
        var c = e.target.closest('[data-cm]'); if (c) { var n = Number(c.getAttribute('data-cm')); st.month = n ? shiftMonth(st.month, n) : calMonth(); rerender(); }
        if (e.target.closest('[data-newtask]')) editForm('tasks').then(rerender);
      });
    });
  }
  function goalRow(g) {
    var col = okColor(g.color) || okColor(S.colors[g.id]) || '#047857';
    return '<a class="goal-row" href="#/goals/' + encodeURIComponent(g.id || g.GoalID) + '"' + tagStyle(col) + '><span class="goal-main"><b>' + esc(g.title || g.Title) + '</b><small>' + esc(g.area || g.Area) + ' · ' + esc(g.Detail || '') + (g.NextTask ? ' · next: ' + esc(g.NextTask) : '') + '</small></span>' +
      '<span class="goal-prog">' + meter(g.Progress, { cls: 'goal', mark: g.Expected }) + '<small>' + g.Progress + '% ' + paceBadge(g.Pace) + '</small></span></a>';
  }
  function taskCheck(t) {
    return '<li class="' + (t.Status === 'Done' ? 'is-done' : '') + '"><label class="check"><input type="checkbox" data-done="' + esc(t.id) + '"' + (t.Status === 'Done' ? ' checked' : '') + (can('goals.edit') ? '' : ' disabled') + ' /><span></span></label><a href="#/tasks/' + encodeURIComponent(t.id) + '"><b>' + esc(t.Title) + '</b><small>' + (t.Due ? '<span class="' + (t.Overdue ? 'late' : '') + '">' + date(t.Due) + '</span>' : '') + (t.GoalID ? ' · ' + esc(nm(t.GoalID)) : '') + (t.Repeat && t.Repeat !== 'Never' ? ' · ' + ic('repeat', 'ic-xs') + esc(t.Repeat.toLowerCase()) : '') + '</small></a></li>';
  }
  function wireTaskChecks(root) {
    root.addEventListener('change', function (e) {
      var cb = e.target.closest('[data-done]'); if (!cb) return;
      var li = cb.closest('li'); if (li) li.classList.toggle('is-done', cb.checked);
      api('setTaskStatus', { id: cb.getAttribute('data-done'), status: cb.checked ? 'Done' : 'To do' }).then(function () { toast(cb.checked ? 'Done. Well done.' : 'Opened again'); }).catch(function (x) { cb.checked = !cb.checked; fail(x); });
    });
  }

  /* ---- the month: budget against actual ---- */
  function monthPage() {
    setTitle('This month');
    return api('monthReport', { month: q('m') || '' }).then(function (d) {
      var s = d.summary, p = d.previous, ch = function (a, b) { var x = Math.round(a - b); return x ? '<small class="' + (x > 0 ? 'up' : 'down') + '">' + (x > 0 ? '+' : '') + moneyShort(x) + ' vs ' + monthLabel(p.month) + '</small>' : ''; };
      var kinds = ['Income', 'Expense', 'Savings', 'Debt repayment'], KN = { Income: 'Income', Expense: 'Spending', Savings: 'Saving', 'Debt repayment': 'Debt repayments' };
      var html = '<div class="page-intro"><div><h1>' + esc(d.label) + '</h1><p>Budget against what actually happened. Card payments and moves between your own accounts are left out, so nothing is counted twice.</p></div><div class="toolbar-right">' + monthPicker(d.months, d.month, 'data-month') +
        '<a class="btn btn--ghost btn--sm" href="#/budget?m=' + d.month + '">Edit budget</a><a class="btn btn--ghost btn--sm" href="#/reconcile?m=' + d.month + '">Reconcile</a><a class="btn btn--primary btn--sm" href="#/review?type=Monthly&period=' + d.month + '">Review the month</a></div></div>' +
        '<div class="sum-strip">' + [['Income', s.income, ch(s.income, p.income), 'in'], ['Spending', s.expenses, ch(s.expenses, p.expenses), 'out'], ['Saved', s.savings, '', 'save'], ['Debt repaid', s.debt, '', 'debt'], ['Left over', s.left, s.budgetIncome ? '<small>planned ' + moneyShort(s.budgetIncome - s.budgetOut) + '</small>' : '', s.left < 0 ? 'neg' : 'left'], ['Savings rate', s.savingsRate + '%', '<small>target ' + esc(S.settings.values.savings_target_pct || 20) + '%</small>', 'rate']]
          .map(function (x) { return '<div class="sum sum--' + x[3] + '"><small>' + x[0] + '</small><b>' + (typeof x[1] === 'number' ? money(x[1]) : esc(x[1])) + '</b>' + x[2] + '</div>'; }).join('') + '</div>' +
        (d.uncategorised.count ? '<div class="note note--warn">' + ic('tag') + '<span><b>' + d.uncategorised.count + ' transaction' + (d.uncategorised.count === 1 ? '' : 's') + ' (' + money(d.uncategorised.amount) + ') have no category</b>, so the month is not complete yet.</span><a class="btn btn--sm btn--primary" href="#/map">Map them</a></div>' : '') +
        '<div class="dash-grid"><section class="card span-2"><div class="card-header"><div><h2 class="card-title">Budget against actual</h2><span class="card-sub">Tap a line to see its transactions</span></div><div class="legend-inline"><span class="dot-ok"></span>within <span class="dot-near"></span>near <span class="dot-over"></span>over</div></div>' +
        kinds.map(function (kind) {
          var lines = d.lines.filter(function (l) { return l.kind === kind; }); if (!lines.length) return '';
          var tb = lines.reduce(function (a, l) { return a + l.budget; }, 0), ta = lines.reduce(function (a, l) { return a + l.actual; }, 0);
          return '<div class="bud-group"><div class="bud-head"><b>' + KN[kind] + '</b><span>' + money(ta) + (tb ? ' of ' + money(tb) : '') + '</span></div>' + lines.map(function (l) {
            return '<a class="bud-line" href="#/transactions?m=' + d.month + '&cat=' + l.id + '"' + tagStyle(okColor(l.color)) + '><span class="bud-name"><b>' + esc(l.name) + '</b><small>' + esc(l.group) + (l.count ? ' · ' + l.count + ' transaction' + (l.count === 1 ? '' : 's') : '') + (l.avg3 ? ' · 3-month average ' + money(l.avg3) : '') + '</small></span>' +
              '<span class="bud-bar">' + (l.budget ? meter(l.pct, { cls: kind === 'Income' ? 'goal' : undefined }) : '<span class="text-muted">no budget</span>') + '</span><span class="bud-num"><b>' + money(l.actual) + '</b><small>' + (l.budget ? 'of ' + money(l.budget) : '') + '</small></span>' +
              '<span class="bud-diff ' + (l.diff < 0 ? 'neg' : '') + '">' + (l.budget ? (l.diff < 0 ? '-' : '') + money(Math.abs(l.diff)) + '<small>' + (kind === 'Income' ? (l.diff < 0 ? 'short' : 'extra') : (l.diff < 0 ? 'over' : 'left')) + '</small>' : '') + '</span></a>';
          }).join('') + '</div>';
        }).join('') + '</section>' +
        '<section class="card"><div class="card-header"><div><h2 class="card-title">50 / 30 / 20</h2><span class="card-sub">Needs, wants and saving as % of income</span></div></div><div class="split">' + [['Needs', d.rule503020.needs, 50], ['Wants', d.rule503020.wants, 30], ['Saving and debt', d.rule503020.savings, 20]].map(function (x) { return '<div><span><b>' + x[0] + '</b><small>' + x[1] + '% · aim ' + (x[0] === 'Saving and debt' ? 'at least ' : 'at most ') + x[2] + '%</small></span>' + meter(x[1] / x[2] * 100, { cls: (x[0] === 'Saving and debt' ? x[1] >= x[2] : x[1] <= x[2]) ? 'ok' : 'over' }) + '</div>'; }).join('') + '</div>' +
        '<h3 class="mini-h">Top payees</h3><div id="ch-merch"></div></section>' +
        '<section class="card span-2"><div class="card-header"><div><h2 class="card-title">Spending day by day</h2><span class="card-sub">Debit orders and card swipes, excluding saving and transfers</span></div></div><div id="ch-daily"></div></section></div>';
      view.innerHTML = html;
      var P = pal();
      if (d.merchants.length) hbarChart($('#ch-merch'), d.merchants.map(function (m) { return m.name; }), [{ name: 'Spent', color: P[0], money: true, data: d.merchants.map(function (m) { return m.amount; }) }]);
      if (d.daily.length) colChart($('#ch-daily'), d.daily.map(function (x) { return String(Number(x.date.slice(8))); }), [{ name: 'Spent', color: P[0], money: true, data: d.daily.map(function (x) { return x.amount; }) }], false, true); else $('#ch-daily').innerHTML = '<div class="empty empty--sm"><p>No spending yet.</p></div>';
      $('[data-month]').addEventListener('change', function (e) { go('#/month?m=' + e.target.value); });
    });
  }

  /* ---- budget editor ---- */
  /* ---- monthly expenses: the bills you expect to pay, against what you actually paid ---- */
  function expenseForm(x, month, rng) {
    x = x || {}; rng = rng || { start: month + '-01', end: lastDay(month) };
    return new Promise(function (res) {
      var cats = L('categories').filter(function (c) { return c.kind !== 'Transfer' && c.kind !== 'Ignore' && c.kind !== 'Income'; });
      var m = modal('<h2 class="modal-title">' + (x.id ? 'Change expense' : 'Add an expense') + '</h2><form class="form-grid" data-exf>' +
        '<div class="form-group"><label for="ex-name">What is it?</label><input id="ex-name" name="name" class="form-control" maxlength="80" required placeholder="Rent, phone contract, school fees" value="' + esc(x.name || '') + '"></div>' +
        '<div class="form-group"><label for="ex-amt">Amount</label><input id="ex-amt" name="amount" class="form-control" type="number" step="0.01" min="0" inputmode="decimal" required value="' + esc(x.id ? x.usual : '') + '"></div>' +
        '<div class="form-group"><label for="ex-cat">Category</label><select id="ex-cat" name="cat" class="form-control" required><option value="">Choose…</option>' + cats.map(function (c) { return '<option value="' + esc(c.id) + '"' + (c.id === x.categoryId ? ' selected' : '') + '>' + esc(c.name) + '</option>'; }).join('') + '</select></div>' +
        '<div class="form-group"><label for="ex-rep">How often</label><select id="ex-rep" name="rep" class="form-control"><option value="Every month">Every month</option><option value="One month only"' + (x.repeat === 'One month only' ? ' selected' : '') + '>Only in ' + esc(monthLabel(month)) + '</option></select></div>' +
        '<div class="form-group"><label for="ex-day">Pay date <small>(optional)</small></label><input id="ex-day" name="day" class="form-control" type="date" min="' + esc(rng.start) + '" max="' + esc(rng.end) + '" value="' + esc(x.payDate || '') + '"><small class="text-muted">Every month it is planned on the same day.</small></div>' +
        '<div class="form-group"><label for="ex-acc">Paid from <small>(optional)</small></label><select id="ex-acc" name="acc" class="form-control"><option value=""></option>' + L('accounts').map(function (a) { return '<option value="' + esc(a.id) + '"' + (a.id === x.accountId ? ' selected' : '') + '>' + esc(a.name) + '</option>'; }).join('') + '</select></div>' +
        '<div class="form-group span-2"><label for="ex-match">Words on your statement <small>(optional)</small></label><input id="ex-match" name="match" class="form-control" maxlength="60" placeholder="For example the landlord\'s name" value="' + esc(x.match || '') + '"><small class="text-muted">Use this when one category has several expenses, so each payment is matched to the right one.</small></div>' +
        '<div class="modal-actions">' + (x.id ? '<button type="button" class="btn btn--ghost btn--danger" data-exdel>Remove</button>' : '') + '<button type="button" class="btn btn--ghost" data-close>Cancel</button><button class="btn btn--primary">' + (x.id ? 'Save' : 'Add expense') + '</button></div></form>', 'modal--sm');
      var f = $('[data-exf]', m.el);
      m.el.addEventListener('click', function (e) {
        if (e.target.hasAttribute('data-close')) res(false);
        if (e.target.closest('[data-exdel]')) confirmBox('Remove ' + x.name + ' from your monthly expenses?', 'Remove').then(function (y) { if (y) api('remove', { entity: 'expenses', id: x.id }).then(function () { m.close(); toast(x.name + ' removed'); res(true); }).catch(fail); });
      });
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var d = { Name: f.name.value.trim(), Amount: f.amount.value, CategoryID: f.cat.value, Repeat: f.rep.value, Day: f.day.value ? Number(f.day.value.slice(8, 10)) : '', AccountID: f.acc.value, Match: f.match.value.trim() };
        if (!x.id || d.Repeat === 'One month only') d.Month = month;
        if (x.id) d.id = x.id;
        f.querySelector('.btn--primary').disabled = true;
        api('save', { entity: 'expenses', data: d }).then(function () { m.close(); toast(d.Name + (x.id ? ' saved' : ' added')); res(true); }).catch(function (err) { f.querySelector('.btn--primary').disabled = false; fail(err); });
      });
    });
  }
  function lastDay(m) { return m + '-' + String(new Date(Number(m.slice(0, 4)), Number(m.slice(5, 7)), 0).getDate()); }
  function expensesPage() {
    setTitle('Monthly expenses');
    var month = q('m') || thisMonth();
    return api('expensePlan', { month: month }).then(function (d) {
      var t = d.totals, canEdit = d.canEdit, months = [shiftMonth(thisMonth(), 2), shiftMonth(thisMonth(), 1), thisMonth(), shiftMonth(thisMonth(), -1), shiftMonth(thisMonth(), -2), shiftMonth(thisMonth(), -3)];
      var left = t.budgetIn - t.budgetOut;
      var diffCell = function (v) { return '<td class="num ' + (v < -0.5 ? 'neg' : v > 0.5 ? 'pos' : '') + '">' + (Math.abs(v) < 0.5 ? '–' : (v > 0 ? '+' : '') + money(v)) + '</td>'; };
      view.innerHTML = '<div class="page-intro"><div><h1>Monthly expenses</h1><p>Type in what you expect to pay each month. These amounts are your budget, not the average of past months. Change the date or amount right in the list: it changes only ' + esc(d.label) + '. Tap <b>Paid</b> when you have paid, if the statement is not in yet.</p></div><div class="toolbar-right">' + monthPicker(months, d.month, 'data-emonth') + (canEdit ? '<button class="btn btn--primary btn--sm" data-exnew>+ Add an expense</button>' : '') + '</div></div>' +
        '<div class="sum-strip">' + [['Planned this month', t.planned, 'out'], ['Paid so far', t.paid, 'save'], ['Still to pay', Math.max(0, t.planned - t.paid), 'debt'], ['Income planned', t.budgetIn, 'in'], ['Left after the plan', left, left < 0 ? 'neg' : 'left']]
          .map(function (x) { return '<div class="sum sum--' + x[2] + '"><small>' + x[0] + '</small><b>' + money(x[1]) + '</b></div>'; }).join('') + '</div>' +
        '<section class="card"><div class="card-header"><div><h2 class="card-title">' + ic('list') + ' Your expenses for ' + esc(d.label) + '</h2><span class="card-sub">' + (d.range ? esc(d.range) + ' · ' : '') + d.items.length + ' expense' + (d.items.length === 1 ? '' : 's') + ' · paid is read from your imported statements</span></div></div>' +
        (d.items.length ? '<div class="table-scroll"><table class="data-table ex-table"><thead><tr><th>Expense</th><th>Pay date</th><th class="num">Amount</th><th class="num">Paid</th><th>Status</th><th></th></tr></thead><tbody>' +
          d.items.map(function (i) {
            var paidOk = i.status === 'Paid' || i.status === 'Over';
            return '<tr><td><b>' + esc(i.name) + '</b><small>' + esc(i.category) + (i.accountId ? ' · ' + esc(nm(i.accountId) || '') : '') + (i.repeat === 'One month only' ? ' · once-off' : '') + '</small></td>' +
              '<td><input class="form-control form-control--sm ex-date" type="date" min="' + esc(d.start) + '" max="' + esc(d.end) + '" data-exd="' + esc(i.id) + '" value="' + esc(i.payDate) + '" aria-label="Pay date for ' + esc(i.name) + '"' + (canEdit ? '' : ' disabled') + '>' + (i.dayChanged ? '<small class="ex-changed">usually day ' + esc(i.usualDay) + '</small>' : '') + '</td>' +
              '<td class="num"><input class="form-control form-control--sm num-input" type="number" step="0.01" min="0" inputmode="decimal" data-exm="' + esc(i.id) + '" value="' + esc(i.amount) + '" aria-label="' + esc(i.name) + ' in ' + esc(d.label) + '"' + (canEdit ? '' : ' disabled') + '>' + (i.changed ? '<small class="ex-changed">usually ' + money(i.usual) + ' · <button type="button" class="link-btn" data-exreset="' + esc(i.id) + '">reset</button></small>' : '') + '</td>' +
              '<td class="num">' + (i.paid === null ? '<span class="text-muted">–</span>' : money(i.paid)) + (i.paidOn ? '<small>' + date(i.paidOn) + (i.marked ? ' · marked' : '') + '</small>' : '') + '</td><td>' + badge(i.status) + '</td>' +
              '<td class="ex-act">' + (canEdit ? (i.marked ? '<button class="btn btn--ghost btn--sm" data-exunpaid="' + esc(i.id) + '" title="Undo marked as paid">Undo paid</button>' : paidOk ? '' : '<button class="btn btn--ghost btn--sm" data-expaid="' + esc(i.id) + '" title="Mark as paid today, before the statement is in">' + ic('check', 'ic-xs') + ' Paid</button>') + '<button class="btn btn--ghost btn--sm" data-exedit="' + esc(i.id) + '">Edit</button>' : '') + '</td></tr>';
          }).join('') + '</tbody></table></div>' :
          '<div class="empty">' + ic('list') + '<p>No expenses yet. Add your rent, phone, insurance, school fees and anything else you pay each month.</p>' + (canEdit ? '<button class="btn btn--primary btn--sm" data-exnew>+ Add an expense</button>' : '') + '</div>') + '</section>' +
        (canEdit && d.suggestions && d.suggestions.length ? '<section class="card card--note"><div class="card-header"><div><h2 class="card-title">' + ic('repeat') + ' Regular payments we found</h2><span class="card-sub">These went off every month at about the same amount. Add them in one tap.</span></div>' + (d.suggestions.length > 1 ? '<button class="btn btn--primary btn--sm" data-sugall>Add all ' + d.suggestions.length + '</button>' : '') + '</div><ul class="sugg-list">' +
          d.suggestions.map(function (g, n) { return '<li data-sug="' + n + '"><span><b>' + esc(g.name) + '</b><small>' + esc(g.category) + (g.day ? ' · around day ' + g.day : '') + '</small></span><span class="num">' + money(g.amount) + '</span><button class="btn btn--ghost btn--sm" data-sugadd="' + n + '">Add</button></li>'; }).join('') + '</ul></section>' : '') +
        '<section class="card"><div class="card-header"><div><h2 class="card-title">' + ic('scale') + ' Planned against actual, ' + esc(d.label) + '</h2><span class="card-sub">Planned comes from your expenses (or the Budget page); the average is the last 3 months you have data for</span></div><a class="card-sub" href="#/month?m=' + esc(d.month) + '">Open the month</a></div>' +
        (d.lines.length ? '<div class="table-scroll"><table class="data-table"><thead><tr><th>Category</th><th class="num">Planned</th><th class="num">Actual</th><th class="num">Difference</th><th class="num">3-month average</th></tr></thead><tbody>' +
          d.lines.map(function (l, n) { var prev = n ? d.lines[n - 1] : null;
            return (!prev || prev.kind !== l.kind ? '<tr class="grp"><td colspan="5">' + esc(l.kind === 'Expense' ? 'Spending' : l.kind) + '</td></tr>' : '') +
              '<tr data-href="#/transactions?m=' + esc(d.month) + '&cat=' + encodeURIComponent(l.id) + '"><td><b>' + esc(l.name) + '</b>' + (l.fromExpenses ? '<small>from your expenses</small>' : '') + '</td><td class="num">' + (l.budget ? money(l.budget) : '<span class="text-muted">–</span>') + '</td><td class="num">' + money(l.actual) + '</td>' + diffCell(l.diff) + '<td class="num text-muted">' + money(l.avg3) + '</td></tr>'; }).join('') +
          '</tbody><tfoot><tr><th>Total spending</th><th class="num">' + money(t.budgetOut) + '</th><th class="num">' + money(t.actualOut) + '</th>' + diffCell(t.budgetOut - t.actualOut).replace('<td', '<th').replace('</td>', '</th>') + '<th class="num">' + money(t.avgOut) + '</th></tr></tfoot></table></div>' : '<p class="text-muted">Nothing planned or spent in this month yet.</p>') +
        '<p class="text-muted ex-note">Difference: plus means less spent than planned (or more income than planned); minus means over.</p></section>';
      var byId = {}; d.items.forEach(function (i) { byId[i.id] = i; });
      var em = $('[data-emonth]'); if (em) em.addEventListener('change', function () { go('#/expenses?m=' + em.value); });
      view.addEventListener('change', function (e) {
        var dt = e.target.closest('[data-exd]');
        if (dt) { var it = byId[dt.getAttribute('data-exd')]; api('setExpenseMonth', { id: it.id, month: d.month, date: dt.value }).then(function () { toast(it.name + ': ' + (dt.value ? 'pay on ' + date(dt.value) : 'back to the usual day')); rerender(); }).catch(fail); return; }
        var inp = e.target.closest('[data-exm]'); if (!inp) return;
        var i = byId[inp.getAttribute('data-exm')], v = inp.value;
        if (v !== '' && Number(v) === i.amount) return;
        api('setExpenseMonth', { id: i.id, month: d.month, amount: v === '' || (Number(v) === i.usual && i.repeat !== 'One month only') ? '' : v }).then(function () { toast(i.name + ': ' + (v === '' ? 'back to the usual amount' : money(v) + ' for ' + d.label)); rerender(); }).catch(fail);
      });
      view.addEventListener('click', function (e) {
        if (e.target.closest('[data-exnew]')) expenseForm(null, d.month, d).then(function (ok) { if (ok) rerender(); });
        var ed = e.target.closest('[data-exedit]'); if (ed) expenseForm(byId[ed.getAttribute('data-exedit')], d.month, d).then(function (ok) { if (ok) rerender(); });
        var addSug = function (n) { var g = d.suggestions[n]; return api('save', { entity: 'expenses', data: { Name: g.name, CategoryID: g.categoryId, Amount: g.amount, Repeat: 'Every month', Day: g.day, Match: g.keyword, Month: d.month } }); };
        var sa = e.target.closest('[data-sugadd]'); if (sa) { sa.disabled = true; addSug(Number(sa.getAttribute('data-sugadd'))).then(function () { toast(d.suggestions[Number(sa.getAttribute('data-sugadd'))].name + ' added'); rerender(); }).catch(function (x) { sa.disabled = false; fail(x); }); }
        if (e.target.closest('[data-sugall]')) { e.target.closest('[data-sugall]').disabled = true; d.suggestions.reduce(function (p, g, n) { return p.then(function () { return addSug(n); }); }, Promise.resolve()).then(function () { toast(d.suggestions.length + ' regular payments added'); rerender(); }).catch(fail); }
        var pd = e.target.closest('[data-expaid]'); if (pd) { var ip = byId[pd.getAttribute('data-expaid')], on = d.month === thisMonth() ? today() : ip.payDate || d.end; api('setExpenseMonth', { id: ip.id, month: d.month, paid: on }).then(function () { toast(ip.name + ' marked as paid on ' + date(on)); rerender(); }).catch(fail); }
        var up = e.target.closest('[data-exunpaid]'); if (up) api('setExpenseMonth', { id: up.getAttribute('data-exunpaid'), month: d.month, paid: '' }).then(function () { toast('No longer marked as paid'); rerender(); }).catch(fail);
        var rs = e.target.closest('[data-exreset]'); if (rs) api('setExpenseMonth', { id: rs.getAttribute('data-exreset'), month: d.month, amount: '' }).then(function () { toast('Back to the usual amount'); rerender(); }).catch(fail);
      });
    });
  }

  /* ---- red flags: where the money went wrong, with one-tap fixes ---- */
  var FLAG_IC = { over: 'alert', up: 'chart', watch: 'flag', instalment: 'repeat', automate: 'repeat', repeat: 'receipt' };
  function flagList(flags, month, opts) {
    opts = opts || {};
    if (!flags.length) return '<div class="empty empty--sm">' + ic('check') + '<p><b>No red flags.</b> Nothing over budget, up sharply or paid by hand every month.</p></div>';
    return '<ul class="rf-list">' + flags.slice(0, opts.max || 15).map(function (f, i) {
      var act = '';
      if (can('money.edit')) {
        if (f.kind === 'automate') act = '<button class="btn btn--ghost btn--sm" data-fl-exp="' + i + '">Add to monthly expenses</button>';
        else if (f.categoryId && f.watching) act = '<button class="btn btn--ghost btn--sm" data-fl-watch="' + i + '" data-on="0">Stop watching</button>';
        else if (f.categoryId) act = '<button class="btn btn--ghost btn--sm" data-fl-watch="' + i + '" data-on="1" title="Mark this category to avoid or limit this month">Watch it</button>';
      }
      return '<li class="rf rf--' + f.level + '"><span class="rf-ic">' + ic(FLAG_IC[f.kind] || 'alert') + '</span><a class="rf-t" href="' + esc(f.href) + '"><b>' + esc(f.title) + '</b><small>' + esc(f.detail) + '</small></a><span class="rf-amt">' + money(Math.round(f.amount)) + '</span><span class="rf-act">' + act + '</span></li>';
    }).join('') + '</ul>';
  }
  function wireFlags(box, flags, month) {
    box.addEventListener('click', function (e) {
      var w = e.target.closest('[data-fl-watch]'), x = e.target.closest('[data-fl-exp]');
      if (w) { var f = flags[Number(w.getAttribute('data-fl-watch'))], on = w.getAttribute('data-on') === '1'; w.disabled = true;
        api('save', { entity: 'categories', data: { id: f.categoryId, Flag: on ? 'Watch' : '' } }).then(function () { toast(on ? 'Watching ' + (nm(f.categoryId) || 'it') + ': it shows here every month until you stop' : 'No longer watching'); refreshLists(); rerender(); }).catch(function (er) { w.disabled = false; fail(er); }); }
      if (x) { var g = flags[Number(x.getAttribute('data-fl-exp'))]; x.disabled = true;
        api('save', { entity: 'expenses', data: { Name: g.payee, CategoryID: g.categoryId, Amount: g.amountEach || g.amount, Repeat: 'Every month', Day: g.day || '', Match: String(g.payee).toUpperCase(), Month: month || thisMonth() } }).then(function () { toast(g.payee + ' added to monthly expenses. Next: set it up as a debit order in your banking app.'); }).catch(function (er) { x.disabled = false; fail(er); }); }
    });
  }

  /* ---- money date: the monthly routine on one screen ---- */
  function moneyDatePage() {
    setTitle('Money date');
    return api('moneyDate', { month: q('m') || '' }).then(function (d) {
      var months = [shiftMonth(thisMonth(), 0), shiftMonth(thisMonth(), -1), shiftMonth(thisMonth(), -2), shiftMonth(thisMonth(), -3)];
      var setup = d.setUp ? '' : '<section class="card card--note md-setup"><div class="card-header"><div><h2 class="card-title">' + ic('flag') + ' Set up your monthly routine</h2><span class="card-sub">One tap. You can change any of it later.</span></div></div>' +
        '<ul class="mdy-what"><li>Your money month runs from payday to the day before the next payday.</li><li>Repeating tasks: <b>download and import statements</b> on payday morning, and <b>money date</b> the day after, both in your Google Calendar.</li><li>One-off tasks: list your fixed payments, set up debit orders, open an emergency-fund account, and schedule the payday transfer.</li></ul>' +
        '<form class="mdy-form" data-mdsetup><label>Payday <input class="form-control form-control--sm" type="number" min="1" max="28" name="payday" value="' + esc(d.payday || 20) + '" inputmode="numeric"></label><button class="btn btn--primary btn--sm">Set up my routine</button></form></section>';
      view.innerHTML = '<div class="page-intro"><div><h1>Money date</h1><p>Once a month, on payday. Go through the steps from top to bottom: about 30 minutes.</p></div><div class="toolbar-right">' + monthPicker(months, d.month, 'data-mdmonth') + '</div></div>' + setup +
        '<section class="card mdy-card"><div class="card-header"><div><h2 class="card-title">' + esc(d.label) + (d.range ? ' <small class="text-muted">' + esc(d.range) + '</small>' : '') + '</h2><span class="card-sub">' + d.done + ' of ' + d.steps.length + ' done</span></div>' + meter(Math.round(d.done / d.steps.length * 100)) + '</div>' +
        '<ol class="mdy-steps">' + d.steps.map(function (s2, i) {
          var btn = s2.mark && d.canEdit ? (s2.key === 'flags' ? '<button class="btn btn--ghost btn--sm" data-mdflags>' + (S.mdOpen ? 'Hide' : 'See') + ' red flags</button>' : '') + (s2.href ? '<a class="btn btn--ghost btn--sm" href="' + s2.href + '">' + esc(s2.action) + '</a>' : '') + '<button class="btn btn--' + (s2.done ? 'ghost' : 'primary') + ' btn--sm" data-mdmark="' + s2.mark + '" data-on="' + (s2.done ? 0 : 1) + '">' + (s2.done ? 'Undo' : 'Done') + '</button>'
            : s2.href ? '<a class="btn btn--' + (s2.done ? 'ghost' : 'primary') + ' btn--sm" href="' + s2.href + '">' + esc(s2.action) + '</a>' : '';
          return '<li class="mdy-step' + (s2.done ? ' is-done' : '') + '"><span class="mdy-n">' + (s2.done ? ic('check') : (i + 1)) + '</span><span class="mdy-t"><b>' + esc(s2.title) + '</b><small>' + esc(s2.text) + '</small></span><span class="mdy-act">' + btn + '</span></li>' +
            (s2.key === 'flags' && S.mdOpen ? '<li class="mdy-flags" data-mdfl>' + flagList(d.flags, d.month) + '</li>' : '');
        }).join('') + '</ol></section>' +
        '<div class="mdy-grid"><section class="card"><div class="card-header"><h2 class="card-title">' + ic('wallet') + ' Statements</h2><a class="card-sub" href="#/import">Import</a></div><ul class="mdy-accs">' +
          (d.accounts.length ? d.accounts.map(function (a) { return '<li><span>' + esc(a.name) + '</span><small>' + (a.last ? 'up to ' + date(a.last) : 'nothing yet') + '</small>' + badge(a.closed ? 'Closed' : a.upToDate ? 'Imported' : a.last ? 'Waiting' : 'No transactions') + '</li>'; }).join('') : '<li class="text-muted">No accounts yet.</li>') + '</ul></section>' +
        '<section class="card"><div class="card-header"><h2 class="card-title">' + ic('repeat') + ' Your routine</h2><a class="card-sub" href="#/tasks">Tasks</a></div><ul class="mdy-accs">' +
          (d.routine.length ? d.routine.map(function (t) { return '<li><a href="#/tasks/' + encodeURIComponent(t.id) + '">' + esc(t.title) + '</a><small>' + (t.repeat === 'Monthly' ? 'every month · next ' : '') + date(t.due) + '</small>' + badge(t.done ? 'Done' : t.repeat === 'Monthly' ? 'Monthly' : 'To do') + '</li>'; }).join('') : '<li class="text-muted">Set up your routine above.</li>') + '</ul></section></div>';
      var mm = $('[data-mdmonth]'); if (mm) mm.addEventListener('change', function () { go('#/moneydate?m=' + mm.value); });
      var fb = $('[data-mdfl]'); if (fb) wireFlags(fb, d.flags, d.month);
      var sf = $('[data-mdsetup]'); if (sf) sf.addEventListener('submit', function (e) { e.preventDefault(); var b2 = sf.querySelector('button'); b2.disabled = true;
        api('setupRoutine', { payday: sf.payday.value }).then(function (r) { return refreshLists().then(function () { toast('Routine set: ' + r.added + ' tasks added, your month now starts on the ' + r.payday + 'th'); rerender(); }); }).catch(function (er) { b2.disabled = false; fail(er); }); });
      view.addEventListener('click', function (e) {
        if (e.target.closest('[data-mdflags]')) { S.mdOpen = !S.mdOpen; rerender(); }
        var mk = e.target.closest('[data-mdmark]'); if (mk) { mk.disabled = true; api('markMoneyDate', { month: d.month, step: mk.getAttribute('data-mdmark'), done: mk.getAttribute('data-on') === '1' }).then(function () { rerender(); }).catch(fail); }
      });
    });
  }

  /* ---- savings calculator ---- */
  function calcSave(target, have, months, ratePct) {
    var r = (Number(ratePct) || 0) / 1200, n = Math.max(1, Math.round(months)), grow = Math.pow(1 + r, n), need = target - have * grow;
    if (need <= 0) return { monthly: 0, months: n, paidIn: 0, interest: Math.max(0, have * grow - have) };
    var pmt = r ? need * r / (grow - 1) : need / n;
    return { monthly: pmt, months: n, paidIn: pmt * n, interest: target - have - pmt * n };
  }
  function calcMonths(target, have, pmt, ratePct) {
    var r = (Number(ratePct) || 0) / 1200; if (have >= target) return 0; if (pmt <= 0) return Infinity;
    var n = r ? Math.log((pmt + target * r) / (pmt + have * r)) / Math.log(1 + r) : (target - have) / pmt;
    return Math.ceil(n - 1e-9);
  }
  function calculatorPage() {
    setTitle('Savings calculator');
    var st = S.calc = S.calc || { mode: 'monthly', target: 100000, have: 0, months: 24, monthly: 2000, rate: 0, name: 'Emergency fund' };
    view.innerHTML = '<div class="page-intro"><div><h1>Savings calculator</h1><p>How much to put away each month for something you want, or how long it takes at the amount you can afford. Banks pay different interest: leave it at 0 if you are not sure, and the answer is on the safe side.</p></div></div>' +
      '<div class="calc-grid"><form class="card calc-form" data-calc novalidate><div class="seg" role="tablist"><button type="button" class="seg-btn' + (st.mode === 'monthly' ? ' on' : '') + '" data-cmode="monthly">How much a month?</button><button type="button" class="seg-btn' + (st.mode === 'time' ? ' on' : '') + '" data-cmode="time">How long will it take?</button></div>' +
        '<div class="form-group"><label for="c-name">What for</label><input id="c-name" class="form-control" name="what" maxlength="80" value="' + esc(st.name) + '"></div>' +
        '<div class="form-group"><label for="c-t">Amount I want</label><input id="c-t" class="form-control" name="amt" type="number" min="0" step="100" inputmode="decimal" value="' + esc(st.target) + '"></div>' +
        '<div class="form-group"><label for="c-h">Already saved <small>(optional)</small></label><input id="c-h" class="form-control" name="have" type="number" min="0" step="100" inputmode="decimal" value="' + esc(st.have) + '"></div>' +
        (st.mode === 'monthly' ? '<div class="form-group"><label for="c-m">In how many months</label><input id="c-m" class="form-control" name="months" type="number" min="1" max="600" inputmode="numeric" value="' + esc(st.months) + '"></div>'
          : '<div class="form-group"><label for="c-p">I can put away each month</label><input id="c-p" class="form-control" name="monthly" type="number" min="0" step="50" inputmode="decimal" value="' + esc(st.monthly) + '"></div>') +
        '<div class="form-group"><label for="c-r">Interest per year, % <small>(optional)</small></label><input id="c-r" class="form-control" name="rate" type="number" min="0" max="30" step="0.25" inputmode="decimal" value="' + esc(st.rate) + '"></div></form>' +
      '<section class="card calc-out" data-cout aria-live="polite"></section></div>';
    var f = $('[data-calc]'), out = $('[data-cout]'), res = null;
    var draw = function () {
      st.name = f.what.value; st.target = Number(f.amt.value) || 0; st.have = Number(f.have.value) || 0; st.rate = Number(f.rate.value) || 0;
      if (f.months) st.months = Math.max(1, Number(f.months.value) || 1); if (f.monthly) st.monthly = Number(f.monthly.value) || 0;
      var n = st.mode === 'monthly' ? st.months : calcMonths(st.target, st.have, st.monthly, st.rate);
      if (!isFinite(n)) { out.innerHTML = '<p class="text-muted">Put in a monthly amount above 0.</p>'; res = null; return; }
      res = st.mode === 'monthly' ? calcSave(st.target, st.have, n, st.rate) : (function () { var x = calcSave(st.target, st.have, Math.max(1, n), st.rate); x.monthly = st.monthly; x.paidIn = st.monthly * n; x.interest = Math.max(0, st.target - st.have - x.paidIn); return x; })();
      var when = new Date(); when.setMonth(when.getMonth() + n); res.due = ymd(new Date(when.getFullYear(), when.getMonth() + 1, 0)); res.n = n;
      var yrs = n >= 12 ? ' (' + (Math.round(n / 12 * 10) / 10) + ' years)' : '';
      out.innerHTML = (st.mode === 'monthly' ? '<small class="calc-k">Put away each month</small><b class="calc-big">' + money(Math.ceil(res.monthly)) + '</b><p>for ' + n + ' months' + yrs + ' to reach ' + money(st.target) + ' by ' + date(res.due) + '.</p>'
          : n === 0 ? '<b class="calc-big">You are there already</b>' : '<small class="calc-k">It takes</small><b class="calc-big">' + n + ' months' + yrs + '</b><p>at ' + money(st.monthly) + ' a month, reaching ' + money(st.target) + ' around ' + date(res.due) + '.</p>') +
        '<ul class="calc-sum"><li><span>You put in</span><b>' + money(Math.round(res.paidIn)) + '</b></li>' + (st.have ? '<li><span>Already saved</span><b>' + money(st.have) + '</b></li>' : '') + '<li><span>Interest earned</span><b>' + money(Math.round(Math.max(0, res.interest))) + '</b></li></ul>' +
        (can('goals.edit') && n > 0 ? '<div class="btn-row"><button type="button" class="btn btn--primary btn--sm" data-cgoal>Make it a goal</button>' + (can('money.edit') ? '<button type="button" class="btn btn--ghost btn--sm" data-cexp>Add ' + money(Math.ceil(res.monthly)) + ' to monthly expenses</button>' : '') + '</div><p class="text-muted calc-tip">Then schedule a transfer of that amount on payday in your banking app, so it saves itself.</p>' : '');
    };
    f.addEventListener('input', draw); draw();
    view.addEventListener('click', function (e) {
      var m = e.target.closest('[data-cmode]'); if (m) { st.mode = m.getAttribute('data-cmode'); calculatorPage(); return; }
      if (!res) return;
      if (e.target.closest('[data-cgoal]')) api('save', { entity: 'goals', data: { Title: (st.name || 'Save') + ': ' + money(st.target), Area: 'Finance', Measure: 'Tasks completed', Due: res.due, Horizon: horizonFor(res.due), Year: Number(res.due.slice(0, 4)), Start: today(), Status: 'Not started', Why: 'Put away ' + money(Math.ceil(res.monthly)) + ' a month for ' + res.n + ' months.', Notes: 'From the savings calculator: target ' + money(st.target) + (st.have ? ', already saved ' + money(st.have) : '') + (st.rate ? ', ' + st.rate + '% interest a year' : '') + '. Link it to the savings account once it is open, to follow the balance.' } })
        .then(function (r) { toast('Goal added'); go('#/goals/' + r.id); }).catch(fail);
      if (e.target.closest('[data-cexp]')) { var sav = L('categories').find(function (c) { return c.kind === 'Savings'; });
        if (!sav) { toast('Add a category of kind Savings first.', 'bad'); return; }
        api('save', { entity: 'expenses', data: { Name: st.name || 'Savings', CategoryID: sav.id, Amount: Math.ceil(res.monthly), Repeat: 'Every month', Day: startDay() > 1 ? startDay() : '', Month: thisMonth() } }).then(function () { toast('Added to monthly expenses, on payday'); go('#/expenses'); }).catch(fail); }
    });
    return Promise.resolve();
  }

  function budgetPage() {
    setTitle('Budget');
    var mode = q('m') ? 'month' : (S.listState.budgetMode || 'usual');
    var month = q('m') || thisMonth();
    return api('budgetSheet', { month: month }).then(function (d) {
      var canEdit = can('money.edit');
      var head = mode === 'usual' ? 'Usual monthly budget' : 'Budget for ' + monthLabel(d.month);
      view.innerHTML = '<div class="page-intro"><div><h1>Budget</h1><p>For bills you know (rent, phone, insurance) use <a href="#/expenses">Monthly expenses</a>: they set the budget for their category. Here, set a usual amount for the rest (groceries, fuel) once. Change a single month when it is different (December, a holiday, a once-off). Give every rand a job: income minus everything planned should come to zero.</p></div><div class="toolbar-right"><div class="seg"><button class="seg-btn' + (mode === 'usual' ? ' on' : '') + '" data-mode="usual">Usual budget</button><button class="seg-btn' + (mode === 'month' ? ' on' : '') + '" data-mode="month">One month</button></div>' +
        (mode === 'month' ? monthPicker([shiftMonth(thisMonth(), 2), shiftMonth(thisMonth(), 1), thisMonth(), shiftMonth(thisMonth(), -1), shiftMonth(thisMonth(), -2)], d.month, 'data-bmonth') : '') + '</div></div>' +
        '<form class="card budget-form" novalidate><div class="card-header"><div><h2 class="card-title">' + esc(head) + '</h2><span class="card-sub">The 3-month average is what you actually spent: a realistic starting point.</span></div>' + (canEdit ? '<div class="toolbar-right"><button type="button" class="btn btn--ghost btn--sm" data-fill="avg">Use the 3-month averages</button>' + (mode === 'month' ? '<button type="button" class="btn btn--ghost btn--sm" data-fill="clear">Back to usual</button>' : '') + '<button class="btn btn--primary btn--sm">Save budget</button></div>' : '') + '</div>' +
        '<div class="zero-bar" data-zero></div><div class="table-scroll"><table class="data-table budget-table"><thead><tr><th>Category</th><th class="num">3-month average</th>' + (mode === 'month' ? '<th class="num">Usual</th>' : '') + '<th class="num">' + (mode === 'month' ? 'This month' : 'Monthly budget') + '</th></tr></thead><tbody>' +
        d.lines.map(function (l, i) { var prev = i ? d.lines[i - 1] : null, grp = !prev || prev.kind !== l.kind || prev.group !== l.group;
          var v = mode === 'month' ? l.month : l.usual;
          return (grp ? '<tr class="grp"><td colspan="4">' + esc(l.kind === 'Expense' ? l.group : l.kind === 'Income' ? 'Income' : l.kind) + '</td></tr>' : '') + '<tr><td><b>' + esc(l.name) + '</b>' + (l.planned !== '' && l.planned !== undefined ? '<small><a href="#/expenses' + (mode === 'month' ? '?m=' + esc(d.month) : '') + '">' + money(l.planned) + ' from your monthly expenses</a></small>' : '') + '</td><td class="num">' + money(l.avg3) + '</td>' + (mode === 'month' ? '<td class="num text-muted">' + (l.usual === '' ? '–' : money(l.usual)) + '</td>' : '') +
            '<td class="num"><input class="form-control form-control--sm num-input" type="number" step="0.01" min="0" inputmode="decimal" data-cat="' + esc(l.id) + '" data-kind="' + esc(l.kind) + '" data-avg="' + l.avg3 + '" data-usual="' + esc(l.usual) + '" value="' + esc(v === '' ? '' : v) + '" placeholder="' + (mode === 'month' && l.usual !== '' ? esc(l.usual) : '') + '"' + (canEdit ? '' : ' disabled') + ' /></td></tr>'; }).join('') +
        '</tbody></table></div></form>';
      var form = $('.budget-form');
      var zero = function () {
        var inc = 0, out = 0;
        $$('[data-cat]', form).forEach(function (i) { var v = i.value !== '' ? Number(i.value) : (mode === 'month' && i.getAttribute('data-usual') !== '' ? Number(i.getAttribute('data-usual')) : 0); if (i.getAttribute('data-kind') === 'Income') inc += v; else out += v; });
        var left = inc - out;
        $('[data-zero]').innerHTML = '<span>Income <b>' + money(inc) + '</b></span><span>Planned out <b>' + money(out) + '</b></span><span class="' + (Math.abs(left) < 1 ? 'is-zero' : left < 0 ? 'neg' : '') + '">' + (Math.abs(left) < 1 ? 'Every rand has a job' : left < 0 ? 'Over-planned by <b>' + money(-left) + '</b>' : 'Still to give a job: <b>' + money(left) + '</b>') + '</span>';
      };
      zero(); form.addEventListener('input', zero);
      view.addEventListener('click', function (e) {
        var m = e.target.closest('[data-mode]'); if (m) { S.listState.budgetMode = m.getAttribute('data-mode'); go(S.listState.budgetMode === 'month' ? '#/budget?m=' + thisMonth() : '#/budget'); }
        var f = e.target.closest('[data-fill]'); if (f) { $$('[data-cat]', form).forEach(function (i) { i.value = f.getAttribute('data-fill') === 'avg' ? (Number(i.getAttribute('data-avg')) ? Math.round(Number(i.getAttribute('data-avg'))) : '') : ''; }); zero(); }
      });
      var bm = $('[data-bmonth]'); if (bm) bm.addEventListener('change', function () { go('#/budget?m=' + bm.value); });
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var lines = $$('[data-cat]', form).map(function (i) { return { categoryId: i.getAttribute('data-cat'), amount: i.value === '' ? '' : i.value }; });
        api('saveBudgets', { month: mode === 'month' ? d.month : '', lines: lines }).then(function () { toast('Budget saved'); }).catch(fail);
      });
    });
  }

  /* ---- transactions ---- */
  function transactionsPage() {
    setTitle('Transactions');
    var st = S.listState.tx = S.listState.tx || {};
    if (S.query) { st.month = q('m') !== undefined ? q('m') : (q('uncategorised') ? '' : st.month); st.cat = q('cat') || ''; st.unc = !!q('uncategorised'); st.q = q('q') || ''; st.acc = q('acc') || ''; S.query = null; try { history.replaceState(null, '', '#/transactions'); } catch (e) { /* old browser */ } }
    if (st.month === undefined) st.month = thisMonth();
    var payload = { entity: 'transactions', month: st.month || '', uncategorised: st.unc || '', q: st.q || '', filter: {} };
    if (st.acc) payload.filter.AccountID = st.acc; if (st.cat) payload.filter.CategoryID = st.cat;
    return api('list', payload).then(function (d) {
      mergeRefs(d);
      var rows = d.rows, canEdit = d.canEdit, sel = {};
      var total = rows.reduce(function (a, r) { return a + Number(r.Amount); }, 0), inn = rows.filter(function (r) { return r.Amount > 0; }).reduce(function (a, r) { return a + Number(r.Amount); }, 0);
      var months = []; for (var i = 0; i < 18; i++) months.push(shiftMonth(thisMonth(), -i));
      var catSelect = function (r) { return '<select class="form-control form-control--sm cat-select' + (r.CategoryID ? '' : ' is-empty') + '" data-setcat="' + esc(r.id) + '"' + (canEdit ? '' : ' disabled') + '><option value="">Choose a category…</option>' + L('categories').map(function (c) { return '<option value="' + esc(c.id) + '"' + (c.id === r.CategoryID ? ' selected' : '') + '>' + esc(c.name) + '</option>'; }).join('') + '</select>'; };
      view.innerHTML = '<div class="page-intro"><div><h1>Transactions</h1><p>Everything from your statements. Give each one a category; tick "always" and Life Ledger remembers the payee next month.</p></div><div class="toolbar-right">' +
        (canEdit ? '<button class="btn btn--ghost btn--sm" data-rerun>' + ic('repeat') + ' Run rules again</button><button class="btn btn--ghost btn--sm" data-transfers>Find transfers</button>' : '') +
        '<button class="btn btn--ghost btn--sm" data-export>' + ic('file') + ' Export CSV</button>' + (canEdit ? '<button class="btn btn--primary btn--sm" data-new>+ Cash transaction</button>' : '') + '</div></div>' +
        '<section class="card"><div class="toolbar list-toolbar"><div class="toolbar-left">' +
        '<select class="form-control" data-tf="month"><option value="">All months (latest 1 500)</option>' + months.map(function (m) { return '<option value="' + m + '"' + (st.month === m ? ' selected' : '') + '>' + monthLabel(m) + '</option>'; }).join('') + '</select>' +
        '<select class="form-control" data-tf="acc"><option value="">All accounts</option>' + L('accounts').map(function (a) { return '<option value="' + esc(a.id) + '"' + (st.acc === a.id ? ' selected' : '') + '>' + esc(a.name) + '</option>'; }).join('') + '</select>' +
        '<select class="form-control" data-tf="cat"><option value="">All categories</option>' + L('categories').map(function (c) { return '<option value="' + esc(c.id) + '"' + (st.cat === c.id ? ' selected' : '') + '>' + esc(c.name) + '</option>'; }).join('') + '</select>' +
        '<label class="choice-inline"><input type="checkbox" data-tf="unc"' + (st.unc ? ' checked' : '') + '> No category</label>' +
        '<input type="search" class="form-control" data-tf="q" placeholder="Search descriptions" value="' + esc(st.q || '') + '" /></div><span class="text-muted">' + rows.length + ' · in ' + money(inn) + ' · out ' + money(total - inn) + '</span></div>' +
        (canEdit ? '<div class="bulk-bar" hidden><span data-bulkn></span><select class="form-control form-control--sm" data-bulkcat><option value="">Set category…</option>' + L('categories').map(function (c) { return '<option value="' + esc(c.id) + '">' + esc(c.name) + '</option>'; }).join('') + '</select><button class="btn btn--primary btn--sm" data-bulk>Apply</button><button class="btn btn--ghost btn--sm" data-bulkclear>Clear</button></div>' : '') +
        (rows.length ? '<div class="table-scroll"><table class="data-table tx-table"><thead><tr>' + (canEdit ? '<th class="cb"><input type="checkbox" data-all aria-label="Select all"></th>' : '') + '<th>Date</th><th>Description</th><th>Account</th><th>Category</th><th class="num">Amount</th></tr></thead><tbody>' +
          rows.map(function (r) { var col = okColor(S.colors[r.AccountID]); return '<tr data-href="#/transactions/' + encodeURIComponent(r.id) + '" tabindex="0">' + (canEdit ? '<td class="cb"><input type="checkbox" data-sel="' + esc(r.id) + '" aria-label="Select"></td>' : '') + '<td class="nowrap">' + date(r.Date) + '</td><td><b>' + esc(r.Merchant || r.Description) + '</b>' + sample(r) + (r.Flag ? ' <span class="flag flag--' + esc(r.Flag.toLowerCase().replace(/\s+/g, '-')) + '">' + esc(r.Flag) + '</span>' : '') + '<small>' + esc(r.Description) + (r.Note ? ' · ' + esc(r.Note) : '') + '</small></td><td class="nowrap">' + tagDot(col) + esc(nm(r.AccountID)) + '</td><td>' + catSelect(r) + '</td><td class="num">' + amt(r.Amount) + '</td></tr>'; }).join('') +
          '</tbody></table></div>' : '<div class="empty">' + ic('receipt') + '<p>' + (st.unc ? 'Nothing left to sort. Every transaction has a category.' : 'No transactions here yet. Import a statement to start.') + '</p>' + (st.unc ? '' : '<a class="btn btn--primary btn--sm" href="#/import">Import statements</a>') + '</div>') + '</section>';
      var reload = function () { rerender(); };
      view.addEventListener('change', function (e) {
        var tf = e.target.closest('[data-tf]');
        if (tf) { var k = tf.getAttribute('data-tf'); if (k === 'month') st.month = tf.value; if (k === 'acc') st.acc = tf.value; if (k === 'cat') st.cat = tf.value; if (k === 'unc') st.unc = tf.checked; if (k !== 'q') reload(); }
        var sc = e.target.closest('[data-setcat]'); if (sc) categorise(rows.find(function (r) { return r.id === sc.getAttribute('data-setcat'); }), sc.value, sc);
        var cb = e.target.closest('[data-sel]'); if (cb) { if (cb.checked) sel[cb.getAttribute('data-sel')] = 1; else delete sel[cb.getAttribute('data-sel')]; bulkBar(); }
        if (e.target.closest('[data-all]')) { var on = e.target.checked; $$('[data-sel]').forEach(function (x) { x.checked = on; if (on) sel[x.getAttribute('data-sel')] = 1; else delete sel[x.getAttribute('data-sel')]; }); bulkBar(); }
      });
      var qi = $('[data-tf="q"]'), qt; qi.addEventListener('input', function () { clearTimeout(qt); qt = setTimeout(function () { st.q = qi.value.trim(); reload(); }, 450); });
      var bulkBar = function () { var n = Object.keys(sel).length, b = $('.bulk-bar'); if (!b) return; b.hidden = !n; $('[data-bulkn]').textContent = n + ' selected'; };
      view.addEventListener('click', function (e) {
        if (e.target.closest('[data-new]')) editForm('transactions', null, { Date: today(), AccountID: st.acc || '' }).then(reload);
        if (e.target.closest('[data-rerun]')) api('recategorise', { month: st.month || '' }).then(function (r) { toast(r.changed + ' changed · ' + r.uncategorised + ' still without a category'); reload(); }).catch(fail);
        if (e.target.closest('[data-transfers]')) api('findTransfers').then(function (r) { toast(r.pairs ? r.pairs + ' transfer pair' + (r.pairs === 1 ? '' : 's') + ' found and marked' : 'No new transfers found'); reload(); }).catch(fail);
        if (e.target.closest('[data-bulkclear]')) { sel = {}; $$('[data-sel],[data-all]').forEach(function (x) { x.checked = false; }); bulkBar(); }
        if (e.target.closest('[data-bulk]')) { var c = $('[data-bulkcat]').value; if (!c) { toast('Choose a category first.', 'bad'); return; } api('bulkCategory', { ids: Object.keys(sel), categoryId: c }).then(function (r) { toast(r.updated + ' updated' + (r.skipped ? ', ' + r.skipped + ' in closed months left alone' : '')); reload(); }).catch(fail); }
        if (e.target.closest('[data-export]')) download('transactions-' + (st.month || 'all') + '.csv', csv([['Date', 'Account', 'Description', 'Payee', 'Category', 'Group', 'Amount', 'Balance', 'Flag', 'Note']].concat(rows.map(function (r) { return [r.Date, nm(r.AccountID), r.Description, r.Merchant, r.Category, r.Group, r.Amount, r.Balance, r.Flag, r.Note]; }))));
      });
    });
  }
  /** Category chosen on a transaction: ask once whether to remember the payee. */
  function categorise(r, catId, selectEl) {
    if (!catId) { api('setCategory', { id: r.id, categoryId: '' }).then(function () { toast('Category removed'); }).catch(fail); return; }
    var key = merchantKey(r.Description), cname = (L('categories').find(function (c) { return c.id === catId; }) || {}).name;
    var m = promptModal('Category: ' + cname, '<p class="text-muted">' + esc(r.Description) + ' · ' + money(r.Amount) + '</p><div class="form-grid">' +
      '<label class="choice full"><input type="checkbox" name="always" checked><span><b>Always put this payee in ' + esc(cname) + '</b><small>Creates a rule, so next month\'s statements sort themselves.</small></span></label>' +
      '<div class="form-group full"><label>Words to look for</label><input class="form-control" name="keyword" value="' + esc(key) + '"><small class="text-muted">Keep it short and specific to this payee.</small></div>' +
      '<label class="choice full"><input type="checkbox" name="similar" checked><span><b>Also set it on the other transactions from this payee</b><small>Only ones not set by hand, and not in closed months.</small></span></label></div>', 'Save', function (f) {
      return api('setCategory', { id: r.id, categoryId: catId, always: f.always.checked, keyword: f.keyword.value.trim(), similar: f.similar.checked }).then(function (res) {
        r.CategoryID = catId; if (selectEl) selectEl.classList.remove('is-empty');
        toast(res.updated > 1 ? res.updated + ' transactions set to ' + cname : 'Set to ' + cname); if (res.updated > 1 || res.ruleId) setTimeout(rerender, 300);
      });
    });
    m.el.addEventListener('click', function (e) { if (e.target.hasAttribute('data-close') && selectEl) selectEl.value = r.CategoryID || ''; });
  }
  function merchantKey(desc) {
    var s = String(desc || '').toUpperCase().replace(/\b(POS|CARD|PURCHASE|PURCH|DEBIT ORDER|DEBIT|CREDIT|PAYMENT|PMT|IMMEDIATE|IMDTE|DIGITAL|INETBNK|INTERNET|BANKING|TRF|TRANSFER|NOTIFIC\w*|SETTLEMENT|ACB|DEBICHECK|SYSTEM|ACCT|ACC|TO|FROM|REF|ZA|ZAF|RSA)\b/g, ' ');
    s = s.replace(/\*+/g, ' ').replace(/\d{2}[/.-]\d{2}([/.-]\d{2,4})?/g, ' ').replace(/\b\d+\b/g, ' ').replace(/[^A-Z&' ]/g, ' ').replace(/\s+/g, ' ').trim();
    return s.split(' ').filter(function (w) { return w.length > 1; }).slice(0, 2).join(' ');
  }

  /* ---- import statements ---- */
  /* ---- quick "add an account": bank + type, the name is made for you ---- */
  var TYPE_WORD = { 'Cheque / current': 'Debit Card', 'Credit card': 'Credit Card' };
  function addAccountModal() {
    return new Promise(function (res) {
      var m = modal('<h2 class="modal-title">Add an account</h2><form class="form-grid" data-qacc>' +
        '<div class="form-group"><label for="qa-bank">Bank</label><select id="qa-bank" name="bank" class="form-control">' + L('banks').map(function (b) { return '<option>' + esc(b) + '</option>'; }).join('') + '</select></div>' +
        '<div class="form-group"><label for="qa-type">Type</label><select id="qa-type" name="type" class="form-control">' + L('accountKinds').map(function (b) { return '<option value="' + esc(b) + '">' + esc(TYPE_WORD[b] ? b + ' (' + TYPE_WORD[b].toLowerCase() + ')' : b) + '</option>'; }).join('') + '</select></div>' +
        '<div class="form-group"><label for="qa-name">Name</label><input id="qa-name" name="name" class="form-control" maxlength="80"><small class="text-muted">This is also the name of its folder in your Drive.</small></div>' +
        '<div class="form-group"><label for="qa-l4">Last 4 digits <small>(optional)</small></label><input id="qa-l4" name="last4" class="form-control" inputmode="numeric" maxlength="4" pattern="\\d{4}"></div>' +
        '<div class="modal-actions"><button type="button" class="btn btn--ghost" data-close>Cancel</button><button class="btn btn--primary">Add account</button></div></form>', 'modal--sm');
      var f = $('[data-qacc]', m.el), touched = false;
      var auto = function () { if (!touched) f.name.value = f.bank.value + ' ' + (TYPE_WORD[f.type.value] || f.type.value); };
      f.bank.addEventListener('change', auto); f.type.addEventListener('change', auto); f.name.addEventListener('input', function () { touched = true; }); auto();
      m.el.addEventListener('click', function (e) { if (e.target.hasAttribute('data-close')) res(null); });
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var name = f.name.value.trim(); if (!name) return;
        var data = { Name: name, Bank: f.bank.value, Type: f.type.value }; if (f.last4.value) data.Last4 = f.last4.value;
        f.querySelector('.btn--primary').disabled = true;
        api('save', { entity: 'accounts', data: data }).then(function (r) { return refreshLists().then(function () { m.close(); toast(name + ' added, with its own Drive folder'); res(r.id); }); }).catch(function (x) { f.querySelector('.btn--primary').disabled = false; fail(x); });
      });
    });
  }
  function loadStarter() {
    return pickFile('.json').then(function (f) {
      return new Promise(function (res) { var fr = new FileReader(); fr.onload = function () { res(String(fr.result)); }; fr.readAsText(f); });
    }).then(function (txt) { toast('Loading your starting data…'); return api('importStarter', { data: txt }); }).then(function (r) { return refreshLists().then(function () { return r; }); });
  }

  function importPage() {
    setTitle('Import statements');
    return api('list', { entity: 'imports' }).then(function (d) {
      mergeRefs(d);
      var imps = d.rows.slice(0, 30), folder = (S.settings.values.statements_folder || 'Life Ledger Statements');
      var lastAcc = function () { try { return localStorage.getItem('ll-last-acc') || ''; } catch (e) { return ''; } };
      var accFor = function (name) {
        var n = name.toLowerCase().replace(/[_-]+/g, ' '), accs = L('accounts');
        var a = accs.find(function (x) { return n.indexOf(x.name.toLowerCase()) !== -1; }); if (a) return a.id;
        if (q('acc')) return q('acc'); if (accs.length === 1) return accs[0].id;
        var byBank = accs.filter(function (x) { return x.bank && n.indexOf(String(x.bank).toLowerCase().split(' ')[0]) !== -1; });
        if (byBank.length === 1) return byBank[0].id;
        if (byBank.length > 1) { var card = /credit|card/.test(n), hit = byBank.filter(function (x) { return /credit/i.test(x.type || x.name) === card; }); if (hit.length === 1) return hit[0].id; }
        var l = lastAcc(); return accs.some(function (x) { return x.id === l; }) ? l : '';
      };
      view.innerHTML = '<div class="page-intro"><div><h1>Import statements</h1><p>Download each account\'s statement as <b>CSV</b> or <b>OFX</b> from your bank (PDF cannot be read). Put them in your Drive folder and import them all at once, or upload them here.</p></div></div>' +
        (L('accounts').length ? '' : '<section class="card card--note"><div class="card-header"><div><h2 class="card-title">' + ic('wallet') + ' First, add your accounts</h2><span class="card-sub">Each statement belongs to an account, and each account gets its own folder in Drive.</span></div></div>' +
          '<p>Load your starting-data file (it has your accounts, categories, rules and your earlier statements), or add the accounts one by one.</p><div class="btn-row"><button class="btn btn--primary btn--sm" data-ld-starter>Load my starting data</button><button class="btn btn--ghost btn--sm" data-add-acc>Add an account</button></div></section>') +
        '<div class="import-grid"><section class="card"><div class="card-header"><div><h2 class="card-title">' + ic('folder') + ' From Google Drive</h2><span class="card-sub">' + esc(folder) + ' / <i>account name</i> / your files</span></div></div>' +
        '<p>One folder per account is made for you next to your Sheet. Each month, save the downloads into the right account folder, then press Import. After import each file is moved into a year folder and renamed, for example <b>ABSA Debit Card - Dec 2026.csv</b>. Uploads here are saved the same way. Nothing is imported twice.</p>' +
        '<div class="btn-row"><button class="btn btn--ghost btn--sm" data-scan="dry">Check the folder</button><button class="btn btn--primary btn--sm" data-scan="go">Import everything waiting</button><button class="btn btn--ghost btn--sm" data-folders>Create the folders</button></div><div data-scanres></div></section>' +
        '<section class="card"><div class="card-header"><div><h2 class="card-title">' + ic('upload') + ' Upload files</h2><span class="card-sub">CSV, OFX or QFX, up to 3 MB each</span></div></div>' +
        '<label class="drop" data-drop><input type="file" accept=".csv,.ofx,.qfx,.txt,.tsv" multiple data-files hidden><span>' + ic('upload') + '<b>Choose statement files</b><small>or drop them here</small></span></label><div data-uploads></div></section></div>' +
        '<section class="card"><div class="card-header"><h2 class="card-title">Recent imports</h2><a class="card-sub" href="#/map">Map new transactions</a></div>' +
        (imps.length ? '<div class="table-scroll"><table class="data-table"><thead><tr><th>Imported</th><th>File</th><th>Account</th><th>Covers</th><th class="num">Added</th><th class="num">Already there</th><th>Status</th><th></th></tr></thead><tbody>' +
          imps.map(function (r) { return '<tr data-href="#/imports/' + encodeURIComponent(r.id) + '"><td>' + date(r.Created) + '</td><td><b>' + esc(r.FileName) + '</b>' + sample(r) + '<small>' + esc(r.Source) + ' · ' + esc(r.Format) + '</small></td><td>' + esc(nm(r.AccountID)) + '</td><td class="nowrap">' + date(r.DateFrom) + ' to ' + date(r.DateTo) + '</td><td class="num">' + esc(r.Added) + '</td><td class="num">' + esc(r.Duplicates) + '</td><td>' + badge(r.Status) + '</td><td>' + (r.Status !== 'Undone' && can('imports.run') ? '<button class="btn btn--ghost btn--sm" data-undo="' + esc(r.id) + '">Undo</button>' : '') + '</td></tr>'; }).join('') + '</tbody></table></div>' : '<p class="text-muted">No imports yet.</p>') + '</section>';
      var box = $('[data-uploads]'), files = [];
      var drawFiles = function () {
        box.innerHTML = files.map(function (f, i) {
          var p = f.preview;
          return '<div class="up-file' + (f.done ? ' is-done' : '') + '"><div class="up-head"><span class="up-name">' + ic('receipt') + ' <b>' + esc(f.file.name) + '</b></span><label class="up-acc"><span>Account</span><select class="form-control form-control--sm" data-upacc="' + i + '"' + (f.done ? ' disabled' : '') + '><option value="">Choose…</option>' + L('accounts').map(function (a) { return '<option value="' + esc(a.id) + '"' + (a.id === f.acc ? ' selected' : '') + '>' + esc(a.name) + '</option>'; }).join('') + '<option value="__new">+ Add a new account…</option></select></label></div>' +
            (f.error ? '<p class="alert alert--error">' + esc(f.error) + '</p>' : '') +
            (f.done ? '<p class="up-ok">' + ic('check') + ' ' + f.done.added + ' added, ' + f.done.duplicates + ' already there' + (f.done.uncategorised ? ', <a href="#/map">' + f.done.uncategorised + ' to map</a>' : '') + '.</p>' :
              p ? '<p class="up-sum">' + esc(p.format) + ' · ' + date(p.from) + ' to ' + date(p.to) + ' · <b>' + p.fresh + ' new</b>' + (p.duplicates ? ', ' + p.duplicates + ' already imported' : '') + (p.closed ? ', ' + p.closed + ' in closed months (skipped)' : '') + ' · in ' + money(p.moneyIn) + ', out ' + money(p.moneyOut) + (p.closing !== '' ? ' · closing balance ' + money(p.closing) : '') + '</p>' +
                (p.warnings && p.warnings.length ? '<p class="text-muted">' + esc(p.warnings.join(' ')) + '</p>' : '') +
                '<details><summary>Show the lines (' + p.total + ')</summary><div class="table-scroll"><table class="data-table data-table--sm"><thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="num">Amount</th><th class="num">Balance</th></tr></thead><tbody>' +
                p.rows.map(function (r) { return '<tr class="' + (r.duplicate || r.closed ? 'is-dup' : '') + '"><td class="nowrap">' + date(r.date) + '</td><td>' + esc(r.desc) + (r.duplicate ? ' <small>already there</small>' : '') + '</td><td>' + (r.category ? esc(r.category) : '<span class="late">to sort</span>') + '</td><td class="num">' + amt(r.amount) + '</td><td class="num">' + (r.balance === '' ? '' : money(r.balance)) + '</td></tr>'; }).join('') + '</tbody></table></div></details>' +
                '<div class="btn-row"><button class="btn btn--primary btn--sm" data-upgo="' + i + '"' + (p.fresh ? '' : ' disabled') + '>Import ' + p.fresh + ' transaction' + (p.fresh === 1 ? '' : 's') + '</button></div>' : f.acc ? '<p class="text-muted">Reading…</p>' : '') + (f.done && f.done.savedAs ? '<p class="text-muted">Saved in Drive as ' + esc(f.done.savedAs) + '</p>' : '') + '</div>';
        }).join('') + (files.filter(function (f) { return f.preview && !f.done && f.preview.fresh; }).length > 1 ? '<div class="btn-row"><button class="btn btn--primary" data-upall>Import all</button></div>' : '');
      };
      var preview = function (f) {
        if (!f.acc) { drawFiles(); return Promise.resolve(); }
        f.error = ''; f.preview = null; drawFiles();
        return api('previewStatement', { accountId: f.acc, fileName: f.file.name, content: f.text }).then(function (p) { f.preview = p; drawFiles(); }, function (x) { f.error = x.message; drawFiles(); });
      };
      var add = function (list) {
        Array.prototype.forEach.call(list, function (file) {
          if (file.size > 3 * 1024 * 1024) { toast(file.name + ' is larger than 3 MB.', 'bad'); return; }
          if (/\.pdf$/i.test(file.name)) { toast('PDF statements cannot be read. Download the CSV version from your bank.', 'bad'); return; }
          var f = { file: file, acc: accFor(file.name) }; files.push(f);
          var fr = new FileReader(); fr.onload = function () { f.text = String(fr.result); preview(f); }; fr.readAsText(file);
        });
        drawFiles();
      };
      var doImport = function (i) {
        var f = files[i]; if (!f || f.done) return Promise.resolve();
        return api('importStatement', { accountId: f.acc, fileName: f.file.name, content: f.text }).then(function (r) { f.done = r; drawFiles(); toast(f.file.name + ': ' + r.added + ' added'); }, function (x) { f.error = x.message; drawFiles(); });
      };
      $('[data-files]').addEventListener('change', function (e) { add(e.target.files); e.target.value = ''; });
      var drop = $('[data-drop]');
      ['dragover', 'dragenter'].forEach(function (ev) { drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.add('over'); }); });
      ['dragleave', 'drop'].forEach(function (ev) { drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.remove('over'); }); });
      drop.addEventListener('drop', function (e) { add(e.dataTransfer.files); });
      view.addEventListener('change', function (e) { var s = e.target.closest('[data-upacc]'); if (!s) return; var f = files[s.getAttribute('data-upacc')];
        if (s.value === '__new') { s.value = f.acc || ''; addAccountModal().then(function (id) { if (id) { f.acc = id; preview(f); } }); return; }
        f.acc = s.value; try { localStorage.setItem('ll-last-acc', s.value); } catch (x) { /* private mode */ } preview(f); });
      view.addEventListener('click', function (e) {
        if (e.target.closest('[data-add-acc]')) addAccountModal().then(function (id) { if (id) rerender(); });
        if (e.target.closest('[data-ld-starter]')) loadStarter().then(function (r) { toast('Added ' + r.accounts + ' accounts, ' + r.rules + ' rules' + (r.statements ? ', ' + r.transactions + ' transactions' : '')); rerender(); }).catch(fail);
        var g = e.target.closest('[data-upgo]'); if (g) { g.disabled = true; doImport(Number(g.getAttribute('data-upgo'))); }
        if (e.target.closest('[data-upall]')) files.reduce(function (p, f, i) { return p.then(function () { return f.preview && f.preview.fresh ? doImport(i) : null; }); }, Promise.resolve());
        var u = e.target.closest('[data-undo]'); if (u) confirmBox('Undo import ' + u.getAttribute('data-undo') + '? Its transactions are removed.', 'Undo import').then(function (y) { if (y) api('undoImport', { id: u.getAttribute('data-undo') }).then(function (r) { toast(r.removed + ' transactions removed'); rerender(); }).catch(fail); });
        if (e.target.closest('[data-folders]')) api('setupFolders').then(function (r) { $('[data-scanres]').innerHTML = '<p class="up-ok">' + ic('check') + ' Ready: <b>' + esc(r.folder) + '</b> with folders ' + r.accounts.map(esc).join(', ') + '. ' + (r.url && !A.demo ? '<a href="' + esc(r.url) + '" target="_blank" rel="noopener">Open in Drive</a>' : '') + '</p>'; }).catch(fail);
        var sc = e.target.closest('[data-scan]'); if (sc) {
          var dry = sc.getAttribute('data-scan') === 'dry'; sc.disabled = true;
          api('scanStatements', { dryRun: dry }).then(function (r) {
            sc.disabled = false;
            $('[data-scanres]').innerHTML = (r.results.length ? '<ul class="scan-list">' + r.results.map(function (x) { return '<li class="' + (x.status === 'Imported' ? 'ok' : x.status === 'Ready' ? 'ready' : x.status === 'Already imported' ? 'muted' : 'warn') + '"><b>' + esc(x.file) + '</b><small>' + esc(x.account || 'no account') + ' · ' + esc(x.status) + (x.added !== undefined ? ': ' + x.added + ' added' + (x.uncategorised ? ', ' + x.uncategorised + ' to sort' : '') : '') + '</small></li>'; }).join('') + '</ul>' : '<p class="text-muted">The folder is empty. Save this month\'s statements into ' + esc(r.folder) + ' first.</p>') +
              (!dry && r.imported ? '<p class="up-ok">' + ic('check') + ' ' + r.imported + ' file' + (r.imported === 1 ? '' : 's') + ' imported, ' + r.added + ' transactions. <a href="#/transactions?uncategorised=1">Sort the new ones</a></p>' : '');
            if (!dry && r.imported) setTimeout(rerender, 2500);
          }, function (x) { sc.disabled = false; fail(x); });
        }
      });
    });
  }

  /* ---- reconcile and close ---- */
  function reconcilePage() {
    setTitle('Reconcile and close');
    return api('reconcile', { month: q('m') || '' }).then(function (d) {
      var canClose = d.canClose;
      view.innerHTML = '<div class="page-intro"><div><h1>Reconcile ' + esc(d.label) + '</h1><p>For each account: the statement\'s opening balance plus every transaction must equal the statement\'s closing balance. When they match, close the month so it cannot change by accident.</p></div><div class="toolbar-right">' + monthPicker(d.months, d.month, 'data-rmonth') + '</div></div>' +
        '<div class="rec-grid">' + d.accounts.map(function (a) {
          var closed = a.status === 'Closed', diff = a.difference;
          return '<section class="card rec-card rec--' + a.status.toLowerCase().replace(/\s+/g, '-') + '"' + tagStyle(okColor(a.color) || '#047857') + '><div class="card-header"><div><h2 class="card-title">' + esc(a.name) + '</h2><span class="card-sub">' + a.count + ' transactions' + (a.uncategorised ? ' · <a href="#/transactions?m=' + d.month + '&acc=' + a.accountId + '&uncategorised=1">' + a.uncategorised + ' to sort</a>' : '') + '</span></div>' + badge(a.status === 'Balanced' ? 'Balanced' : a.status) + '</div>' +
            '<form class="rec-form" data-acc="' + esc(a.accountId) + '"><div class="rec-sum"><label><span>Opening balance (statement)</span><input class="form-control form-control--sm num-input" name="opening" type="text" inputmode="decimal" value="' + (a.opening === null ? '' : a.opening.toFixed(2)) + '"' + (closed || !canClose ? ' disabled' : '') + '></label>' +
            '<div><span>Money in</span><b>' + money(a.moneyIn) + '</b></div><div><span>Money out</span><b>' + money(a.moneyOut) + '</b></div><div class="rec-calc"><span>Should close at</span><b>' + money(a.computed) + '</b></div>' +
            '<label><span>Closing balance (statement)</span><input class="form-control form-control--sm num-input" name="closing" type="text" inputmode="decimal" value="' + (a.closing === null ? '' : a.closing.toFixed(2)) + '"' + (closed || !canClose ? ' disabled' : '') + '></label>' +
            '<div class="rec-diff ' + (diff === null ? '' : Math.abs(diff) < 0.01 ? 'ok' : 'bad') + '"><span>Difference</span><b>' + (diff === null ? '–' : money(diff)) + '</b></div></div>' +
            (a.gaps.length ? '<div class="note note--warn">' + ic('alert') + '<span><b>The running balance jumps here</b>, so a line is missing or doubled:<br>' + a.gaps.map(function (g) { return date(g.date) + ' ' + esc(g.desc) + ': expected ' + money(g.expected) + ', statement shows ' + money(g.shown); }).join('<br>') + '</span></div>' : '') +
            '<div class="form-group"><label>Notes</label><input class="form-control form-control--sm" name="notes" value="' + esc(a.notes) + '"' + (closed || !canClose ? ' disabled' : '') + ' placeholder="Explain any difference"></div>' +
            (canClose ? '<div class="btn-row">' + (closed ? '<span class="text-muted">' + ic('lock', 'ic-xs') + ' Closed ' + date(a.closedAt) + '</span><button type="button" class="btn btn--ghost btn--sm" data-reopen>Reopen</button>' :
              '<button type="button" class="btn btn--ghost btn--sm" data-save>Save</button>' + (diff !== null && Math.abs(diff) >= 0.01 ? '<label class="choice-inline"><input type="checkbox" name="accept"> Close with this difference</label>' : '') + '<button type="button" class="btn btn--primary btn--sm" data-close-month' + (a.count || a.closing !== null ? '' : ' disabled') + '>Close ' + esc(d.label) + '</button>') + '</div>' : '') +
            '</form></section>';
        }).join('') + '</div>';
      $('[data-rmonth]').addEventListener('change', function (e) { go('#/reconcile?m=' + e.target.value); });
      view.addEventListener('click', function (e) {
        var f = e.target.closest('.rec-form'); if (!f) return;
        var body = { accountId: f.getAttribute('data-acc'), month: d.month, opening: f.opening.value, closing: f.closing.value, notes: f.notes.value, acceptDifference: f.accept ? f.accept.checked : false };
        var act = e.target.closest('[data-save]') ? 'saveReconciliation' : e.target.closest('[data-close-month]') ? 'closeMonth' : e.target.closest('[data-reopen]') ? 'reopenMonth' : null;
        if (!act) return;
        api(act, body).then(function () { toast(act === 'closeMonth' ? 'Closed' : act === 'reopenMonth' ? 'Reopened' : 'Saved'); rerender(); }).catch(fail);
      });
    });
  }

  /* ---- insights, forecast and debt plan ---- */
  function insightsPage() {
    setTitle('Insights and plans');
    var extra = S.listState.debtExtra || 500;
    return Promise.all([api('insights'), api('forecast'), api('debtPlan', { extra: extra })]).then(function (res) {
      var i = res[0], f = res[1], dp = res[2], e = i.emergency;
      var efPct = pct(e.months, e.target);
      var html = '<div class="page-intro"><div><h1>Insights and plans</h1><p>What your statements say about your habits, where to cut, the next three months, and the fastest way out of debt.</p></div></div><div class="dash-grid">' +
        '<section class="card"><div class="card-header"><div><h2 class="card-title">Emergency fund</h2><span class="card-sub">Savings, cash and stokvel against your monthly spending</span></div></div><div class="big-num"><b>' + e.months + '</b><span>months covered · aim for ' + e.target + '</span></div>' + meter(efPct, { cls: efPct >= 100 ? 'ok' : 'goal' }) + '<p class="text-muted">' + money(e.liquid) + ' put away, spending about ' + money(e.monthlyExpenses) + ' a month. ' + (e.months < e.target ? 'Another ' + money(Math.max(0, e.target * e.monthlyExpenses - e.liquid)) + ' gets you there.' : 'You are covered.') + '</p></section>' +
        '<section class="card"><div class="card-header"><div><h2 class="card-title">Bank fees this year</h2><span class="card-sub">Charges that buy nothing</span></div></div><div class="big-num"><b>' + money(i.fees.total) + '</b><span>' + i.fees.count + ' fees</span></div>' + (i.declined.count ? '<p class="note note--warn">' + ic('alert') + '<span><b>' + i.declined.count + ' declined debit order fee' + (i.declined.count === 1 ? '' : 's') + '</b> (' + money(i.declined.total) + '). Keep enough in the account before debit order days.</span></p>' : '<p class="text-muted">No declined debit orders. Good.</p>') + '</section>' +
        '<section class="card"><div class="card-header"><div><h2 class="card-title">Going up</h2><span class="card-sub">This month against your 3-month average</span></div></div>' + (i.rising.length ? '<ul class="plain-list">' + i.rising.map(function (r) { return '<li><b>' + esc(r.name) + '</b><span>' + money(r.now) + ' <small class="up">+' + r.up + '%</small></span></li>'; }).join('') + '</ul>' : '<p class="text-muted">Nothing unusual this month.</p>') + '</section>' +
        '<section class="card span-2"><div class="card-header"><div><h2 class="card-title">Payments that come back every month</h2><span class="card-sub">' + money(i.recurringTotal) + ' a month is already spoken for</span></div></div>' + (i.recurring.length ? '<div class="table-scroll"><table class="data-table"><thead><tr><th>Payee</th><th>Category</th><th class="num">A month</th><th class="num">A year</th><th>Last</th></tr></thead><tbody>' + i.recurring.map(function (r) { return '<tr><td><b>' + esc(r.name) + '</b>' + (r.steady ? '' : ' <small>varies</small>') + '</td><td>' + esc(r.category || 'not categorised') + '</td><td class="num">' + money(r.monthly) + '</td><td class="num">' + money(r.monthly * 12) + '</td><td>' + date(r.last) + '</td></tr>'; }).join('') + '</tbody></table></div>' : '<p class="text-muted">Import a few months of statements to see these.</p>') + '</section>' +
        '<section class="card"><div class="card-header"><div><h2 class="card-title">Subscriptions</h2><span class="card-sub">Worth a yearly check: still using them?</span></div></div>' + (i.subscriptions.length ? '<ul class="plain-list">' + i.subscriptions.map(function (r) { return '<li><b>' + esc(r.name) + '</b><span>' + money(r.monthly) + '<small> · ' + money(r.monthly * 12) + ' a year</small></span></li>'; }).join('') + '</ul>' : '<p class="text-muted">None found.</p>') + '</section>' +
        '<section class="card span-2"><div class="card-header"><div><h2 class="card-title">Where cutting back pays most</h2><span class="card-sub">Wants and "reduce" categories, with what a 25% cut saves in a year</span></div></div>' + (i.reduce.length ? '<div class="table-scroll"><table class="data-table"><thead><tr><th>Category</th><th class="num">Average a month</th><th class="num">Over budget</th><th class="num">A 25% cut saves a year</th></tr></thead><tbody>' + i.reduce.map(function (r) { return '<tr><td><b>' + esc(r.name) + '</b></td><td class="num">' + money(r.avg) + '</td><td class="num">' + (r.overMonths ? '<span class="late">' + r.overMonths + ' of 4 months</span>' : '–') + '</td><td class="num"><b>' + money(r.yearly * 0.25) + '</b></td></tr>'; }).join('') + '</tbody></table></div>' : '<p class="text-muted">Nothing to suggest yet.</p>') + '</section>' +
        '<section class="card"><div class="card-header"><div><h2 class="card-title">Teach Life Ledger these payees</h2><span class="card-sub">Most frequent payees without a category</span></div></div>' + (i.suggestions.length ? '<form data-sugg><div class="sugg-list">' + i.suggestions.map(function (s, k) { return '<div class="sugg"><input class="form-control form-control--sm" name="kw' + k + '" value="' + esc(s.keyword) + '"><small>' + s.count + '× · ' + money(s.total) + ' · e.g. ' + esc(s.example) + '</small><select class="form-control form-control--sm" name="cat' + k + '"><option value="">Skip</option>' + L('categories').map(function (c) { return '<option value="' + esc(c.id) + '"' + (s.guess && s.guess.id === c.id ? ' selected' : '') + '>' + esc(c.name) + '</option>'; }).join('') + '</select></div>'; }).join('') + '</div>' + (can('money.edit') ? '<button class="btn btn--primary btn--sm">Add these rules and sort</button>' : '') + '</form>' : '<p class="text-muted">Every payee has a category. Nice.</p>') + '</section>' +
        '<section class="card span-3"><div class="card-header"><div><h2 class="card-title">The next three months</h2><span class="card-sub">Based on ' + f.basedOn.join(', ') + ' and their trend</span></div></div><div class="fc-grid">' + f.months.map(function (m) { return '<div class="fc"><small>' + esc(m.label) + '</small><b class="' + (m.left < 0 ? 'amt-out' : '') + '">' + money(m.left) + '</b><span>left after ' + money(m.expenses) + ' spending, ' + money(m.savings) + ' saving, ' + money(m.debt) + ' debt</span></div>'; }).join('') + '</div>' +
        '<details><summary>Per category</summary><div class="table-scroll"><table class="data-table data-table--sm"><thead><tr><th>Category</th><th>Trend</th><th class="num">Average</th><th class="num">Budget</th>' + f.months.map(function (m) { return '<th class="num">' + esc(m.label) + '</th>'; }).join('') + '</tr></thead><tbody>' + f.lines.map(function (l) { return '<tr><td>' + esc(l.name) + '<small>' + esc(l.kind) + '</small></td><td>' + esc(l.trend) + '</td><td class="num">' + money(l.avg) + '</td><td class="num">' + (l.budget ? money(l.budget) : '–') + '</td>' + l.next.map(function (v) { return '<td class="num">' + money(v) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div></details></section>' +
        '<section class="card span-3"><div class="card-header"><div><h2 class="card-title">Debt-free plan</h2><span class="card-sub">' + money(dp.total) + ' owed · ' + money(dp.monthlyPayments) + ' a month in instalments</span></div><form class="toolbar-right" data-extra><label>Extra each month <input class="form-control form-control--sm num-input" name="extra" type="number" min="0" step="50" value="' + dp.extra + '"></label><button class="btn btn--ghost btn--sm">Work it out</button></form></div>' +
        (!dp.debts.length ? '<p class="text-muted">No debt on your accounts. Keep it that way.</p>' : dp.missing.length ? '<p class="note note--warn">' + ic('info') + '<span>Add the monthly instalment (and interest rate) on: ' + dp.missing.map(esc).join(', ') + '. <a href="#/accounts">Accounts</a></span></p>' :
          '<div class="debt-grid">' + [['Avalanche', 'Highest interest first: least interest paid', dp.avalanche], ['Snowball', 'Smallest balance first: quick wins', dp.snowball]].map(function (x) { var p = x[2]; return '<div class="debt-plan"><h3>' + x[0] + '</h3><small>' + x[1] + '</small>' + (p.warning ? '<p class="alert alert--error">' + esc(p.warning) + '</p>' : '<div class="big-num"><b>' + (p.months === null ? 'Never' : monthLabel(p.debtFree)) + '</b><span>' + (p.months === null ? '' : p.months + ' months · ' + money(p.interest) + ' interest') + '</span></div><ol>' + p.order.map(function (o) { return '<li><b>' + esc(o.name) + '</b> paid off ' + (o.when ? esc(monthLabel(o.when)) : 'never') + '</li>'; }).join('') + '</ol>') + '</div>'; }).join('') + '</div>' +
          '<p class="text-muted">When a debt is paid off, its instalment rolls into the next one. Change the extra amount to see the difference it makes.</p>') + '</section></div>';
      view.innerHTML = html;
      $('[data-extra]').addEventListener('submit', function (ev) { ev.preventDefault(); S.listState.debtExtra = Number(ev.target.extra.value) || 0; rerender(); });
      var sf = $('[data-sugg]'); if (sf) sf.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var rules = i.suggestions.map(function (s, k) { return { keyword: sf['kw' + k].value.trim(), categoryId: sf['cat' + k].value }; }).filter(function (r) { return r.keyword && r.categoryId; });
        if (!rules.length) { toast('Choose a category for at least one payee.', 'bad'); return; }
        api('createRules', { rules: rules }).then(function (r) { toast(r.added + ' rules added · ' + r.changed + ' transactions sorted'); rerender(); }).catch(fail);
      });
    });
  }

  /* ---- goals ---- */
  function goalsPage() {
    setTitle('Goals');
    var st = S.listState.goals = S.listState.goals || { area: '' };
    return api('list', { entity: 'goals' }).then(function (d) {
      mergeRefs(d);
      var rows = d.rows.filter(function (g) { return st.done || (g.Status !== 'Done' && g.Status !== 'Dropped'); }).filter(function (g) { return !st.area || g.Area === st.area; });
      var areas = Array.from(new Set(d.rows.map(function (g) { return g.Area; }))).sort();
      view.innerHTML = '<div class="page-intro"><div><h1>Goals</h1><p>From the life you want, down to this year, this quarter and this month. Each goal is a small project: why it matters, how you measure it, and the tasks that move it.</p></div><div class="toolbar-right"><a class="btn btn--ghost btn--sm" href="#/plan">Year plan</a>' + (d.canEdit ? '<button class="btn btn--primary btn--sm" data-new>+ New goal</button>' : '') + '</div></div>' +
        '<div class="chips-bar"><button class="tag-chip' + (!st.area ? ' on' : '') + '" data-area="">All areas</button>' + areas.map(function (a) { return '<button class="tag-chip' + (st.area === a ? ' on' : '') + '" data-area="' + esc(a) + '"' + tagStyle(okColor((L('areaColors') || {})[a] || (S.lists.areaColors || {})[a])) + '>' + esc(a) + '</button>'; }).join('') + '<label class="choice-inline"><input type="checkbox" data-showdone' + (st.done ? ' checked' : '') + '> Show done and dropped</label></div>' +
        L('horizons').map(function (h) {
          var list = rows.filter(function (g) { return g.Horizon === h; }); if (!list.length) return '';
          return '<section class="horizon"><h2 class="horizon-title">' + esc(h) + ' <span class="count-pill">' + list.length + '</span></h2><div class="goal-cards">' + list.map(function (g) {
            var col = okColor(g.Color) || okColor(S.colors[g.id]) || '#047857';
            return '<a class="goal-card" href="#/goals/' + encodeURIComponent(g.id) + '"' + tagStyle(col) + '><span class="goal-area">' + esc(g.Area) + (g.Quarter ? ' · ' + esc(g.Quarter) : '') + (g.Year ? ' · ' + esc(g.Year) : '') + '</span><b>' + esc(g.Title) + '</b>' + sample(g) +
              (g.Why ? '<p class="goal-why">' + esc(String(g.Why).slice(0, 140)) + '</p>' : '') + (h === 'Life vision' ? '' : meter(g.Progress, { cls: 'goal', mark: g.Expected }) + '<span class="goal-foot"><span>' + g.Progress + '% · ' + esc(g.Detail) + '</span>' + paceBadge(g.Pace) + '</span>') +
              (g.NextTask ? '<small class="goal-next">' + ic('arrow', 'ic-xs') + ' ' + esc(g.NextTask) + (g.NextDue ? ' · ' + date(g.NextDue) : '') + '</small>' : '') + (g.Due ? '<small class="goal-due">by ' + date(g.Due) + '</small>' : '') + '</a>';
          }).join('') + '</div></section>';
        }).join('') + (rows.length ? '' : '<div class="empty">' + ic('target') + '<p>No goals here yet. What would make next year a great year?</p></div>');
      view.addEventListener('click', function (e) {
        var a = e.target.closest('[data-area]'); if (a) { st.area = a.getAttribute('data-area'); rerender(); }
        if (e.target.closest('[data-new]')) editForm('goals', null, { Horizon: 'This year', Year: new Date().getMonth() === 11 ? new Date().getFullYear() + 1 : new Date().getFullYear(), Start: today() }).then(function (id) { refreshLists(); go('#/goals/' + id); });
      });
      view.addEventListener('change', function (e) { if (e.target.closest('[data-showdone]')) { st.done = e.target.checked; rerender(); } });
    });
  }

  /* ---- year plan ---- */
  function planPage() {
    setTitle('Year plan');
    var st = S.listState.plan = S.listState.plan || {};
    return api('yearPlan', { year: st.year || '' }).then(function (d) {
      st.year = d.year;
      var nowM = calMonth();
      view.innerHTML = '<div class="page-intro"><div><h1>' + d.year + '</h1><p>' + (d.theme ? 'Word for the year: <b class="theme-word">' + esc(d.theme) + '</b> · ' : '') + d.counts.goals + ' goals, ' + d.counts.done + ' done · ' + d.counts.tasksDone + ' of ' + d.counts.tasksTotal + ' tasks done.</p></div><div class="toolbar-right"><div class="seg"><button class="seg-btn" data-year="' + (d.year - 1) + '">‹ ' + (d.year - 1) + '</button><button class="seg-btn on">' + d.year + '</button><button class="seg-btn" data-year="' + (d.year + 1) + '">' + (d.year + 1) + ' ›</button></div>' +
        (can('goals.edit') ? '<button class="btn btn--ghost btn--sm" data-roll>Carry goals into ' + (d.year + 1) + '</button><button class="btn btn--primary btn--sm" data-new>+ Goal for ' + d.year + '</button>' : '') + '</div></div>' +
        '<div class="year-hero"><div class="pring" style="--p:' + d.overall + '"><b>' + d.overall + '%</b><small>of the way</small></div><div class="quarters">' + d.quarters.map(function (qq) { return '<div class="qtr"><h3>' + qq.quarter + '</h3>' + (qq.goals.length ? qq.goals.map(function (g) { return '<a href="#/goals/' + g.id + '">' + esc(g.title) + ' ' + badge(g.status) + '</a>'; }).join('') : '<span class="text-muted">No quarter goals</span>') + '</div>'; }).join('') + '</div></div>' +
        (d.areas.length ? '<div class="area-grid">' + d.areas.map(function (a) { return '<section class="card area-card"' + tagStyle(a.color) + '><div class="card-header"><h2 class="card-title"><i class="tag-dot"' + tagStyle(a.color) + '></i>' + esc(a.area) + '</h2></div>' + a.goals.map(function (g) { return goalRow({ id: g.id, title: g.Title, area: g.Horizon, color: g.Color, Detail: g.Detail, NextTask: g.NextTask, Progress: g.Progress, Expected: g.Expected, Pace: g.Pace }); }).join('') + '</section>'; }).join('') + '</div>' : '<div class="empty">' + ic('calendar') + '<p>No goals for ' + d.year + ' yet. Start with the 3 to 5 that matter most.</p></div>') +
        '<h2 class="section-h">Month by month</h2><div class="month-strip">' + d.months.map(function (m) { return '<section class="mcell' + (m.month === nowM ? ' is-now' : m.month < nowM ? ' is-past' : '') + '"><h3>' + esc(m.label.slice(0, 3)) + '</h3>' + (m.tasks.length ? '<ul>' + m.tasks.map(function (t) { return '<li class="' + (t.Status === 'Done' ? 'is-done' : t.Overdue ? 'is-late' : '') + '"' + tagStyle(okColor(S.colors[t.GoalID])) + '><a href="#/tasks/' + t.id + '">' + esc(t.Title) + '</a></li>'; }).join('') + '</ul>' : '<small class="text-muted">–</small>') + '</section>'; }).join('') + '</div>';
      view.addEventListener('click', function (e) {
        var y = e.target.closest('[data-year]'); if (y) { st.year = Number(y.getAttribute('data-year')); rerender(); }
        if (e.target.closest('[data-new]')) editForm('goals', null, { Horizon: 'This year', Year: d.year, Start: d.year + '-01-01', Due: d.year + '-12-31' }).then(function () { refreshLists(); rerender(); });
        if (e.target.closest('[data-roll]')) {
          var open = []; d.areas.forEach(function (a) { a.goals.forEach(function (g) { if (g.Status !== 'Done' && Number(g.Year) === d.year) open.push(g); }); });
          if (!open.length) { toast('No open goals with ' + d.year + ' as their year.', 'bad'); return; }
          promptModal('Carry goals into ' + (d.year + 1), '<p class="text-muted">Copies each goal (and its repeating tasks) into ' + (d.year + 1) + ', with the dates moved a year on. The ' + d.year + ' goals stay as they are.</p><div class="check-grid">' + open.map(function (g) { return '<label class="choice"><input type="checkbox" name="g" value="' + esc(g.id) + '" checked><span><b>' + esc(g.Title) + '</b><small>' + g.Progress + '% · ' + esc(g.Area) + '</small></span></label>'; }).join('') + '</div>', 'Carry them forward', function (f) {
            return api('rollYear', { from: d.year, goalIds: $$('[name=g]:checked', f).map(function (x) { return x.value; }) }).then(function (r) { toast(r.created.length + ' goals carried into ' + (d.year + 1)); st.year = d.year + 1; refreshLists(); rerender(); });
          });
        }
      });
    });
  }

  /* ---- reviews ---- */
  function reviewsPage() {
    return listPage('reviews', { intro: 'A short look back each month, quarter and year: wins, lessons and what to focus on next. The figures are kept with each finished review.', canNew: false,
      buttons: can('goals.edit') ? '<a class="btn btn--ghost btn--sm" href="#/review?type=Quarterly">Quarterly review</a><a class="btn btn--ghost btn--sm" href="#/review?type=Yearly">Yearly review</a><a class="btn btn--primary btn--sm" href="#/review?type=Monthly">Monthly review</a>' : '' });
  }
  function reviewFigures(x) {
    var out = '';
    if (x.money) out += '<div class="sum-strip sum-strip--sm">' + [['Income', x.money.income], ['Spending', x.money.expenses], ['Saved', x.money.savings], ['Debt repaid', x.money.debt], ['Left over', x.money.left], ['Net worth change', x.money.netWorthChange]].map(function (v) { return '<div class="sum"><small>' + v[0] + '</small><b>' + money(v[1]) + '</b></div>'; }).join('') + '<div class="sum"><small>Savings rate</small><b>' + x.money.savingsRate + '%</b></div></div>' +
      (x.money.overBudget.length ? '<p class="text-muted">Over budget: ' + x.money.overBudget.map(function (o) { return esc(o.name) + (o.months > 1 ? ' (' + o.months + ' months)' : ''); }).join(', ') + '</p>' : '');
    if (x.tasks) out += '<div class="rv-cols"><div><h3 class="mini-h">Done (' + x.tasks.done.length + ')</h3>' + (x.tasks.done.length ? '<ul class="plain-list plain-list--ok">' + x.tasks.done.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' : '<p class="text-muted">Nothing marked done.</p>') + '</div><div><h3 class="mini-h">Missed (' + x.tasks.missed.length + ')</h3>' + (x.tasks.missed.length ? '<ul class="plain-list plain-list--late">' + x.tasks.missed.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' : '<p class="text-muted">Nothing missed.</p>') + '</div></div>';
    if (x.goals) out += '<h3 class="mini-h">Goals</h3><div class="goal-list goal-list--sm">' + x.goals.map(function (g) { return '<div class="goal-row"><span class="goal-main"><b>' + esc(g.title) + '</b><small>' + esc(g.area) + ' · ' + esc(g.status) + '</small></span><span class="goal-prog">' + meter(g.progress, { cls: 'goal' }) + '<small>' + g.progress + '% ' + paceBadge(g.pace) + '</small></span></div>'; }).join('') + '</div>';
    return out;
  }
  function reviewPage() {
    setTitle('Review');
    return api('reviewPrepare', { type: q('type') || 'Monthly', period: q('period') || '' }).then(function (d) {
      var r = d.existing || {}, x = d.data, done = r.Status === 'Done';
      var label = d.type === 'Monthly' ? monthLabel(d.period) : d.period.replace('-', ' ');
      view.innerHTML = '<a class="back" href="#/reviews">' + ic('arrow', 'flip') + ' Reviews</a><div class="page-intro"><div><h1>' + esc(d.type) + ' review: ' + esc(label) + '</h1><p>Ten quiet minutes. Look at the figures, then write honestly. ' + (done ? 'This review is finished; you can still edit it.' : 'Save as you go; press Finish when done.') + '</p></div></div>' +
        '<div class="review-grid"><section class="card"><div class="card-header"><h2 class="card-title">The figures</h2><span class="card-sub">' + date(x.from) + ' to ' + date(x.to) + '</span></div>' + reviewFigures(x) + '</section>' +
        '<form class="card review-form" novalidate><div class="card-header"><h2 class="card-title">Your reflection</h2></div><p class="form-error alert alert--error" hidden></p>' +
        ['Wins', 'Lessons', 'Focus', 'MoneyNotes', 'Gratitude'].map(function (k) { return '<div class="form-group"><label>' + esc({ Wins: 'Wins', Lessons: 'Lessons', Focus: 'Focus', MoneyNotes: 'Money', Gratitude: 'Grateful for' }[k]) + '<small class="text-muted"> ' + esc(d.prompts[k]) + '</small></label><textarea class="form-control" rows="3" name="' + k + '">' + esc(r[k] || '') + '</textarea></div>'; }).join('') +
        '<div class="form-group"><label>How was it, out of 10?</label><div class="score">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (n) { return '<label><input type="radio" name="Score" value="' + n + '"' + (Number(r.Score) === n ? ' checked' : '') + '><span>' + n + '</span></label>'; }).join('') + '</div></div>' +
        (can('goals.edit') ? '<div class="btn-row"><button type="button" class="btn btn--ghost" data-save="Draft">Save draft</button><button type="button" class="btn btn--primary" data-save="Done">Finish review</button></div>' : '') + '</form></div>';
      view.addEventListener('click', function (e) {
        var b = e.target.closest('[data-save]'); if (!b) return;
        var f = $('.review-form'), data = { Type: d.type, Period: d.period, Status: b.getAttribute('data-save') };
        if (r.id) data.id = r.id;
        ['Wins', 'Lessons', 'Focus', 'MoneyNotes', 'Gratitude'].forEach(function (k) { data[k] = f[k].value; });
        var sc = $('[name=Score]:checked', f); data.Score = sc ? sc.value : '';
        api('save', { entity: 'reviews', data: data }).then(function (res) { toast(data.Status === 'Done' ? 'Review finished. Well done.' : 'Draft saved'); if (data.Status === 'Done') go('#/reviews/' + res.id); else { r.id = res.id; } }).catch(function (x2) { var er = $('.form-error', f); er.textContent = x2.message; er.hidden = false; });
      });
    });
  }

  /* ---- map transactions: every unmapped payee, grouped, mapped in one tap ---- */
  function mapPage() {
    setTitle('Map transactions');
    return api('unmapped').then(function (d) {
      setCount('map', d.count);
      var cats = L('categories');
      var catSel = function (g, i) { return '<select class="form-control form-control--sm" data-mcat="' + i + '"' + (d.canEdit ? '' : ' disabled') + '><option value="">Map to…</option>' + L('groups').map(function (gr) { var list = cats.filter(function (c) { return c.group === gr; }); return list.length ? '<optgroup label="' + esc(gr) + '">' + list.map(function (c) { return '<option value="' + esc(c.id) + '"' + (g.guess && g.guess.id === c.id ? ' selected' : '') + '>' + esc(c.name) + '</option>'; }).join('') + '</optgroup>' : ''; }).join('') + '</select>'; };
      view.innerHTML = '<div class="page-intro"><div><h1>Map transactions</h1><p>Transactions with no category, grouped by payee. Choose where each payee belongs; keep "remember" ticked and next month\'s statements map themselves.</p></div><div class="toolbar-right"><a class="btn btn--ghost btn--sm" href="#/rules">' + ic('repeat') + ' Mapping rules</a></div></div>' +
        (d.groups.length ? '<div class="map-sum"><b>' + d.count + '</b> unmapped transaction' + (d.count === 1 ? '' : 's') + ' from <b>' + d.groups.length + '</b> payee' + (d.groups.length === 1 ? '' : 's') + ' · ' + money(d.total) + (d.groups.some(function (g) { return g.guess; }) && d.canEdit ? '<button class="btn btn--primary btn--sm" data-mapall>Map all the suggested ones</button>' : '') + '</div>' +
          '<div class="map-list">' + d.groups.map(function (g, i) {
            return '<section class="map-card" data-g="' + i + '"><div class="map-head"><div class="map-who"><input class="form-control form-control--sm map-kw" data-mkw="' + i + '" value="' + esc(g.keyword) + '" title="Words that identify this payee" aria-label="Words that identify this payee"><small>' + g.count + ' transaction' + (g.count === 1 ? '' : 's') + ' · ' + amt(g.total) + ' · last ' + date(g.last) + (g.guess ? ' · <span class="map-guess">suggested: ' + esc(g.guess.name) + '</span>' : '') + '</small></div>' +
              '<div class="map-act">' + catSel(g, i) + '<label class="choice-inline" title="Adds a mapping rule"><input type="checkbox" data-mrem="' + i + '" checked> Remember</label><button class="btn btn--primary btn--sm" data-mgo="' + i + '"' + (d.canEdit ? '' : ' disabled') + '>Map ' + g.count + '</button></div></div>' +
              '<ul class="map-lines">' + g.lines.map(function (l) { return '<li><span>' + date(l.date) + '</span><span>' + esc(l.desc) + '</span><span>' + esc(nm(l.account)) + '</span><span class="num">' + amt(l.amount) + '</span></li>'; }).join('') + (g.count > g.lines.length ? '<li class="more">and ' + (g.count - g.lines.length) + ' more</li>' : '') + '</ul></section>';
          }).join('') + '</div>'
        : '<div class="empty">' + ic('check') + '<p><b>Everything is mapped.</b> Every transaction has a category.</p><a class="btn btn--ghost btn--sm" href="#/month">See the month</a></div>');
      var mapOne = function (i) {
        var g = d.groups[i], cat = $('[data-mcat="' + i + '"]').value; if (!cat) { toast('Choose a category for ' + g.keyword + '.', 'bad'); return Promise.resolve(false); }
        var card = $('[data-g="' + i + '"]'); card.classList.add('is-busy');
        return api('mapGroup', { ids: g.ids, categoryId: cat, keyword: $('[data-mkw="' + i + '"]').value.trim() || g.keyword, remember: $('[data-mrem="' + i + '"]').checked }).then(function (r) {
          card.classList.add('is-done'); card.innerHTML = '<p class="up-ok">' + ic('check') + ' ' + esc(g.keyword) + ': ' + r.mapped + ' mapped to ' + esc((cats.find(function (c) { return c.id === cat; }) || {}).name) + (r.ruleId ? ', remembered' : '') + '.</p>'; setCount('map', r.left); return true;
        }, function (x) { card.classList.remove('is-busy'); fail(x); return false; });
      };
      view.addEventListener('click', function (e) {
        var b = e.target.closest('[data-mgo]'); if (b) mapOne(Number(b.getAttribute('data-mgo')));
        if (e.target.closest('[data-mapall]')) d.groups.reduce(function (p, g, i) { return p.then(function () { return g.guess && $('[data-mcat="' + i + '"]') && $('[data-mcat="' + i + '"]').value ? mapOne(i) : null; }); }, Promise.resolve()).then(function () { toast('Suggested payees mapped'); });
      });
    });
  }
  function setCount(r, n) { var el = $('[data-count="' + r + '"]'); if (el) { el.textContent = n > 99 ? '99+' : n; el.hidden = !n; var g = el.closest('.nav-group'); if (g) { var gc = $('[data-gcount]', g); gc.textContent = el.textContent; gc.hidden = !n; } } }

  /* ---- speak (or type) goals and tasks: parsed on this device, confirmed before anything is saved ---- */
  var VOICE = { rec: null, on: false };
  function voiceSupported() { return !!(window.SpeechRecognition || window.webkitSpeechRecognition); }
  function setupVoice() {
    if (!can('goals.edit') || !window.LLParse) return;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'voice-fab'; b.id = 'voice-fab'; b.setAttribute('aria-label', 'Speak your goals and tasks'); b.title = 'Speak your goals and tasks';
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
    document.body.appendChild(b);
    b.addEventListener('click', function () { openVoice(); });
  }
  function openVoice(prefill) {
    var m = modal('<div class="voice"><div class="modal-head"><h2 class="modal-title">Say your goals and tasks</h2><button type="button" class="icon-btn" data-close aria-label="Close">' + ic('close') + '</button></div>' +
      '<p class="text-muted">Speak naturally, the way you talk: greetings, "um" and repeated words are left out. Each goal or task gets a short title, and the rest of what you said goes into its details.</p><p class="text-muted">Speak naturally, in English. For example: <i>"I want to save R30 000 by June, remind me to move R2 000 every payday, and run 10 km by the end of the year, gym every Monday."</i></p>' +
      '<div class="voice-rec"><button type="button" class="mic' + (voiceSupported() ? '' : ' is-off') + '" data-mic aria-label="Start recording"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button><span data-micstate>' + (voiceSupported() ? 'Tap the microphone and speak' : 'Type below, or use the microphone on your phone\'s keyboard') + '</span></div>' +
      '<textarea class="form-control" rows="4" data-said placeholder="Or type it here…">' + esc(prefill || '') + '</textarea>' +
      '<div class="btn-row"><button type="button" class="btn btn--primary" data-understand>Show me what you understood</button></div><div data-suggest></div></div>', 'modal--lg');
    var said = $('[data-said]', m.el), st = $('[data-micstate]', m.el), mic = $('[data-mic]', m.el), items = [];
    var stop = function () { if (VOICE.rec) try { VOICE.rec.stop(); } catch (e) { /* stopped */ } VOICE.on = false; mic.classList.remove('is-on'); };
    mic.addEventListener('click', function () {
      if (!voiceSupported()) { said.focus(); return; }
      if (VOICE.on) { stop(); return; }
      var R = window.SpeechRecognition || window.webkitSpeechRecognition, rec = VOICE.rec = new R(), base = said.value ? said.value.trim() + ' ' : '';
      rec.lang = 'en-ZA'; rec.continuous = true; rec.interimResults = true;
      rec.onresult = function (e) { var fin = '', tmp = ''; for (var i = 0; i < e.results.length; i++) { if (e.results[i].isFinal) fin += e.results[i][0].transcript + ' '; else tmp += e.results[i][0].transcript; } said.value = (base + fin + tmp).trim(); };
      rec.onerror = function (e) { st.textContent = e.error === 'not-allowed' ? 'Allow the microphone for this site, or type instead.' : 'Could not hear that. Try again or type.'; stop(); };
      rec.onend = function () { if (VOICE.on) { VOICE.on = false; mic.classList.remove('is-on'); st.textContent = 'Got it. Tap again to add more, or check below.'; understand(); } };
      try { rec.start(); VOICE.on = true; mic.classList.add('is-on'); st.textContent = 'Listening… tap again when you are done'; } catch (e) { st.textContent = 'The microphone could not start. Type instead.'; }
    });
    var KL = { tasks: 'Steps to tick off', number: 'Reach a number', save: 'Save an amount', debt: 'Pay off a debt', limit: 'Spend less', once: 'Get it done' };
    var understand = function () {
      items = LLParse.parse(said.value, { accounts: L('accounts'), debtKinds: L('debtKinds'), categories: L('categories') });
      var box = $('[data-suggest]', m.el);
      if (!items.length) { box.innerHTML = '<p class="text-muted">Nothing to add yet. Try "I want to…" for a goal or "remind me to…" for a task.</p>'; return; }
      box.innerHTML = '<h3 class="mini-h">Did you mean…</h3><div class="sugg-cards">' + items.map(function (it, i) {
        var extra = it.type === 'goal' ? (KL[it.kind] + (it.target ? ': ' + (it.kind === 'number' ? it.target + ' ' + (it.unit || '') : money(it.target)) : '') + (it.accountId ? ' · ' + nm(it.accountId) : '') + (it.categoryId ? ' · ' + nm(it.categoryId) : '')) : (it.repeat !== 'Never' ? 'repeats ' + it.repeat.toLowerCase() : 'once') + (it.goalRef !== undefined ? ' · for: ' + items[it.goalRef].title : '');
        return '<label class="sugg-card sugg-card--' + it.type + '"><input type="checkbox" data-take="' + i + '" checked><span class="sugg-body"><span class="sugg-type">' + (it.type === 'goal' ? ic('target', 'ic-xs') + ' Goal · ' + esc(it.area) : ic('check', 'ic-xs') + ' Task') + '</span>' +
          '<input class="form-control form-control--sm sugg-subject" data-title="' + i + '" value="' + esc(it.title) + '" aria-label="Title"><textarea class="form-control form-control--sm sugg-desc" rows="2" data-desc="' + i + '" placeholder="Details (optional)" aria-label="Details">' + esc(it.description || '') + '</textarea><small>' + esc(extra) + '</small><span class="sugg-when"><span>' + (it.type === 'goal' ? 'Finish by' : 'When') + '</span><input class="form-control form-control--sm" type="date" data-due="' + i + '" value="' + esc(it.due || '') + '"></span></span></label>';
      }).join('') + '</div><div class="btn-row"><button type="button" class="btn btn--primary" data-yes>Yes, add ' + (items.length === 1 ? 'it' : 'these') + '</button><span class="text-muted">You can change any of them later.</span></div>';
    };
    $('[data-understand]', m.el).addEventListener('click', understand);
    m.el.addEventListener('click', function (e) {
      if (e.target.closest('[data-close]')) stop();
      if (!e.target.closest('[data-yes]')) return;
      var btn = e.target.closest('[data-yes]'); btn.disabled = true;
      var ids = {}, added = { goal: 0, task: 0 };
      items.reduce(function (p, it, i) {
        return p.then(function () {
          if (!$('[data-take="' + i + '"]', m.el).checked) return;
          var title = $('[data-title="' + i + '"]', m.el).value.trim(), notes = $('[data-desc="' + i + '"]', m.el).value.trim(), due = $('[data-due="' + i + '"]', m.el).value; if (!title) return;
          if (it.type === 'goal') {
            var g = { Title: title, Notes: notes, Why: it.why || '', Area: it.area, Measure: GOAL_KINDS[it.kind].measure, Due: due, Horizon: horizonFor(due), Year: due ? Number(due.slice(0, 4)) : '', Start: today(), Status: 'Not started' };
            if (it.kind === 'number') { g.Target = it.target; g.Unit = it.unit; g.StartValue = 0; g.Current = 0; }
            if (it.kind === 'save') { g.Target = it.target; g.StartValue = 0; if (it.accountId) g.AccountID = it.accountId; else g.Measure = 'Tasks completed'; }
            if (it.kind === 'limit') { g.Target = it.target; if (it.categoryId) g.CategoryID = it.categoryId; else g.Measure = 'Tasks completed'; }
            if (it.kind === 'debt') { if (it.accountId) g.AccountID = it.accountId; else g.Measure = 'Tasks completed'; }
            return api('save', { entity: 'goals', data: g }).then(function (r) { ids[i] = r.id; added.goal++; });
          }
          return api('save', { entity: 'tasks', data: { Title: title, Notes: notes, Due: due, Repeat: it.repeat, GoalID: it.goalRef !== undefined && ids[it.goalRef] ? ids[it.goalRef] : '' } }).then(function () { added.task++; });
        });
      }, Promise.resolve()).then(function () {
        m.close(); refreshLists();
        toast('Added ' + [added.goal ? added.goal + ' goal' + (added.goal === 1 ? '' : 's') : '', added.task ? added.task + ' task' + (added.task === 1 ? '' : 's') : ''].filter(Boolean).join(' and '));
        rerender();
      }, function (x) { btn.disabled = false; fail(x); });
    });
  }
  /* ---------------- per-record screens ---------------- */
  var DETAIL = {
    accounts: function (r, d) {
      return { top: '<div class="sum-strip">' + [['Balance', amt(r.Balance)], ['Last statement', r.LastStatement ? date(r.LastStatement) : '–'], ['Transactions', esc(r.TxCount)]].concat(r.CreditLimit ? [['Available', money(r.Available)], ['Limit used', r.Utilisation + '%']] : []).map(function (x) { return '<div class="sum"><small>' + x[0] + '</small><b>' + x[1] + '</b></div>'; }).join('') + '</div>',
        actions: '<a class="btn btn--ghost btn--sm" href="#/transactions?acc=' + encodeURIComponent(r.id) + '&m=">Transactions</a>' + (can('imports.run') ? '<a class="btn btn--ghost btn--sm" href="#/import?acc=' + encodeURIComponent(r.id) + '">Import a statement</a>' : '') + (can('money.edit') ? '<button class="btn btn--ghost btn--sm" data-setbal>Set a balance</button>' : ''),
        click: function (e) { if (e.target.closest('[data-setbal]')) editForm('balances', null, { AccountID: r.id, Date: today(), Source: 'Manual' }).then(rerender); } };
    },
    transactions: function (r, d) {
      return { top: '<div class="sum-strip"><div class="sum"><small>Amount</small><b>' + amt(r.Amount) + '</b></div><div class="sum"><small>Category</small><b>' + esc(r.Category || 'None yet') + '</b></div><div class="sum"><small>Account</small><b>' + esc(nm(r.AccountID)) + '</b></div>' + (r.Balance !== '' ? '<div class="sum"><small>Balance after</small><b>' + money(r.Balance) + '</b></div>' : '') + '</div>' +
          (r.ImportID ? '<p class="text-muted">From import <a href="#/imports/' + esc(r.ImportID) + '">' + esc(r.ImportID) + '</a>' + (r.RuleID ? ', category by rule <a href="#/rules/' + esc(r.RuleID) + '">' + esc(r.RuleID) + '</a>' : r.Manual === 'yes' ? ', category set by hand' : '') + '.</p>' : ''),
        main: d.similar && d.similar.length ? card('Same payee <span class="count-pill">' + d.similar.length + '</span>', table('transactions', d.similar)) : '',
        actions: can('money.edit') ? '<button class="btn btn--ghost btn--sm" data-cat>Set category</button>' : '',
        click: function (e) { if (e.target.closest('[data-cat]')) promptModal('Set category', '<div class="form-group"><select class="form-control" name="c">' + L('categories').map(function (c) { return '<option value="' + esc(c.id) + '"' + (c.id === r.CategoryID ? ' selected' : '') + '>' + esc(c.name) + '</option>'; }).join('') + '</select></div>', 'Next', function (f) { setTimeout(function () { categorise(r, f.c.value); }, 50); }); } };
    },
    categories: function (r, d) {
      return { main: d.history ? '<section class="card"><div class="card-header"><div><h2 class="card-title">The last 12 months</h2><span class="card-sub">Actual against budget</span></div></div><div id="ch-cathist"></div></section>' : '',
        actions: '<a class="btn btn--ghost btn--sm" href="#/transactions?cat=' + encodeURIComponent(r.id) + '&m=">Transactions</a>', add: { rules: { CategoryID: r.id, Match: 'Contains', Direction: 'Any', Status: 'Active' } },
        after: function () { var P = pal(); if (d.history) colChart($('#ch-cathist'), d.history.map(function (h) { return h.label; }), [{ name: 'Actual', color: P[0], money: true, data: d.history.map(function (h) { return h.actual; }) }, { name: 'Budget', color: P[2], money: true, data: d.history.map(function (h) { return h.budget; }) }], false, true); } };
    },
    rules: function (r) { return { actions: can('money.edit') ? '<button class="btn btn--ghost btn--sm" data-rerun>Run all rules again</button>' : '', click: function (e) { if (e.target.closest('[data-rerun]')) api('recategorise').then(function (x) { toast(x.changed + ' transactions changed'); }).catch(fail); } }; },
    imports: function (r) { return { noEdit: true, actions: r.Status !== 'Undone' && can('imports.run') ? '<button class="btn btn--ghost btn--sm danger" data-undo>Undo this import</button>' : '', click: function (e) { if (e.target.closest('[data-undo]')) confirmBox('Undo this import? Its ' + r.Added + ' transactions are removed.', 'Undo import').then(function (y) { if (y) api('undoImport', { id: r.id }).then(function (x) { toast(x.removed + ' removed'); rerender(); }).catch(fail); }); } }; },
    goals: function (r, d) {
      var tasks = (d.related.tasks || []).slice().sort(function (a, b) { return (a.Status === 'Done') - (b.Status === 'Done') || String(a.Due || '9').localeCompare(String(b.Due || '9')); });
      var num = r.Measure === 'Number I track';
      return {
        top: (r.Horizon === 'Life vision' ? '' : '<section class="goal-hero"' + tagStyle(okColor(r.Color) || okColor(S.colors[r.id]) || '#047857') + '><div class="pring" style="--p:' + r.Progress + '"><b>' + r.Progress + '%</b></div><div><b>' + esc(r.Detail) + '</b>' + paceBadge(r.Pace) + (r.Expected !== null && r.Expected !== undefined ? '<small>By now you would be at about ' + r.Expected + '% (straight line from ' + date(r.Start || r.Created) + ' to ' + date(r.Due) + ').</small>' : '') + meter(r.Progress, { cls: 'goal', mark: r.Expected }) + '</div></section>') + (r.Why ? '<blockquote class="why">' + esc(r.Why) + '</blockquote>' : ''),
        main: '<section class="card"><div class="card-header"><h2 class="card-title">Tasks <span class="count-pill">' + tasks.length + '</span></h2><span class="card-sub">' + r.TasksDone + ' done</span></div><ul class="checklist">' + tasks.map(taskCheck).join('') + '</ul>' +
          (can('goals.edit') ? '<form class="quick-add" data-qa><input class="form-control" name="t" placeholder="Add a task, e.g. Book the exam" required><input class="form-control" type="date" name="due"><select class="form-control" name="rep">' + L('repeats').map(function (x) { return '<option>' + esc(x) + '</option>'; }).join('') + '</select><button class="btn btn--primary btn--sm">Add</button></form>' : '') + '</section>' +
          (num ? '<section class="card"><div class="card-header"><h2 class="card-title">Check-ins</h2></div>' + (can('goals.edit') ? '<form class="quick-add" data-ci><input class="form-control num-input" type="number" step="any" name="v" placeholder="Value now (' + esc(r.Unit || 'number') + ')" required><input class="form-control" name="n" placeholder="Note (optional)"><button class="btn btn--primary btn--sm">Log it</button></form>' : '') + table('checkIns', d.related.checkIns || [], { empty: 'No check-ins yet.' }) + '</section>' : ''),
        skipRelated: ['tasks', 'checkIns'],
        actions: can('goals.edit') && r.Status !== 'Done' ? '<button class="btn btn--ghost btn--sm" data-goaldone>Mark as done</button>' : '',
        add: { goals: { ParentID: r.id, Area: r.Area, Horizon: r.Horizon === 'Life vision' ? 'Long term (3-5 years)' : r.Horizon === 'Long term (3-5 years)' ? 'This year' : 'This quarter', Year: r.Year } },
        click: function (e) { if (e.target.closest('[data-goaldone]')) api('save', { entity: 'goals', data: { id: r.id, Status: 'Done' } }).then(function () { toast('Goal done. Celebrate it.'); refreshLists(); rerender(); }).catch(fail); },
        after: function () {
          wireTaskChecks(view);
          var qa = $('[data-qa]'); if (qa) qa.addEventListener('submit', function (e) { e.preventDefault(); api('save', { entity: 'tasks', data: { GoalID: r.id, Title: qa.t.value, Due: qa.due.value, Repeat: qa.rep.value } }).then(function () { toast('Task added'); rerender(); }).catch(fail); });
          var ci = $('[data-ci]'); if (ci) ci.addEventListener('submit', function (e) { e.preventDefault(); api('addCheckIn', { goalId: r.id, value: ci.v.value, note: ci.n.value }).then(function () { toast('Logged'); rerender(); }).catch(fail); });
        } };
    },
    tasks: function (r) { return { actions: r.GoalID ? '<a class="btn btn--ghost btn--sm" href="#/goals/' + encodeURIComponent(r.GoalID) + '">Open the goal</a>' : '' }; },
    reviews: function (r) { var x = null; try { x = JSON.parse(r.Snapshot || 'null'); } catch (e) { /* none */ } return { main: x ? '<section class="card"><div class="card-header"><h2 class="card-title">Figures at the time</h2></div>' + reviewFigures(x) + '</section>' : '', actions: '<a class="btn btn--ghost btn--sm" href="#/review?type=' + encodeURIComponent(r.Type) + '&period=' + encodeURIComponent(r.Period) + '">Open with the figures</a>' }; },
  };
  function tasksPage() {
    var late = q('late'), due = q('due'); S.query = null; if (late || due) try { history.replaceState(null, '', '#/tasks'); } catch (e) { /* old browser */ }
    var lim = due === 'today' ? dayPlus(1) : due === 'week' ? dayPlus(7) : due === 'month' ? (function () { var n = new Date(); return ymd(new Date(n.getFullYear(), n.getMonth() + 1, 1)); })() : '';
    return listPage('tasks', { intro: 'Every step toward your goals. Repeating tasks come back on their own when you finish them. Switch to the board to drag, or the calendar to see the month.', prefilter: late ? function (r) { return r.Overdue; } : lim ? function (r) { return r.Status !== 'Done' && r.Due && r.Due < lim; } : function (r) { return S.listState.showDone || r.Status !== 'Done'; },
      buttons: '<label class="choice-inline"><input type="checkbox" data-showdone' + (S.listState.showDone ? ' checked' : '') + '> Show done</label>',
      after: function () { var sd = $('[data-showdone]'); if (sd) sd.addEventListener('change', function () { S.listState.showDone = sd.checked; rerender(); }); } });
  }
  function lineChart(box, labels, series, isMoney) {
    if (!box) return;
    var W = box.clientWidth || 600, H = box.clientHeight || 240, pad = { l: isMoney ? 56 : 30, r: 12, t: 12, b: 26 };
    var all = []; series.forEach(function (s) { all = all.concat(s.data); });
    var lo = Math.min.apply(null, all.concat([0])), span = Math.max.apply(null, all.concat([isMoney ? 1000 : 4])) - lo;
    var raw = span / 3, mag = Math.pow(10, Math.floor(Math.log10(raw))), stepv = [1, 2, 2.5, 5, 10].map(function (m) { return m * mag; }).find(function (x) { return x >= raw; });
    var min = lo < 0 ? -Math.ceil(-lo / stepv) * stepv : 0, max = min + stepv * 3; while (max < Math.max.apply(null, all.concat([0]))) max += stepv;
    var steps = Math.round((max - min) / stepv);
    var x = function (i) { return pad.l + i * ((W - pad.l - pad.r) / Math.max(1, labels.length - 1)); };
    var y = function (v) { return pad.t + (1 - (v - min) / (max - min)) * (H - pad.t - pad.b); };
    var out = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Chart">';
    for (var g = 0; g <= steps; g++) { var v = min + stepv * g, yy = y(v); out += '<line x1="' + pad.l + '" x2="' + (W - pad.r) + '" y1="' + yy + '" y2="' + yy + '" stroke="currentColor" stroke-opacity=".08"/><text x="' + (pad.l - 6) + '" y="' + (yy + 4) + '" text-anchor="end" font-size="10.5" fill="currentColor" fill-opacity=".5">' + (isMoney ? moneyShort(v).replace('R ', 'R') : Math.round(v)) + '</text>'; }
    var every = Math.ceil(labels.length / Math.max(1, Math.floor((W - pad.l) / 52)));
    labels.forEach(function (l, i) { if (i % every === 0 || i === labels.length - 1) out += '<text x="' + x(i) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="11" fill="currentColor" fill-opacity=".55">' + esc(l) + '</text>'; });
    series.forEach(function (s, k) {
      var d = s.data.map(function (v, i) { return (i ? 'L' : 'M') + x(i) + ' ' + y(v); }).join(' ');
      out += '<defs><linearGradient id="g' + k + box.id + '" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="' + s.color + '" stop-opacity=".25"/><stop offset="1" stop-color="' + s.color + '" stop-opacity="0"/></linearGradient></defs>';
      out += '<path d="' + d + ' L' + x(s.data.length - 1) + ' ' + y(Math.max(min, 0)) + ' L' + x(0) + ' ' + y(Math.max(min, 0)) + 'Z" fill="url(#g' + k + box.id + ')"/><path d="' + d + '" fill="none" stroke="' + s.color + '" stroke-width="2.5" stroke-linejoin="round"/>';
      s.data.forEach(function (v, i) { out += '<circle cx="' + x(i) + '" cy="' + y(v) + '" r="3.5" fill="#fff" stroke="' + s.color + '" stroke-width="2"><title>' + esc(labels[i] + ' · ' + s.name + ': ' + (isMoney ? money(v) : v)) + '</title></circle>'; });
    });
    box.innerHTML = out + '</svg>';
  }
  function barChart(box, parts) {
    if (!box) return;
    var max = Math.max.apply(null, parts.map(function (p) { return p[1]; }).concat([1]));
    box.innerHTML = '<div class="hbars">' + parts.map(function (p) { return '<div class="hbar"><span>' + esc(p[0]) + '</span><div><i style="width:' + (p[1] / max * 100) + '%"></i></div><b>' + p[1] + '</b></div>'; }).join('') + '</div>';
  }

  /* ---------------- report charts: every report table can be shown as a chart (default) or a table ---------------- */
  // Categorical palettes checked for colour-blind separation (light and dark surfaces). Text never uses these colours.
  var PAL_LIGHT = ['#b91c1c', '#d4a017', '#0d9488', '#7c3aed', '#ea580c', '#2563eb', '#db2777', '#65a30d'];
  var PAL_DARK = ['#dc2626', '#c2850c', '#0d9488', '#8b5cf6', '#ea580c', '#3b82f6', '#db2777', '#65a30d'];
  function pal() { return document.documentElement.getAttribute('data-theme') === 'dark' ? PAL_DARK : PAL_LIGHT; }
  var IN_OUT = { flow: 1 };
  var CHART_SPEC = {
    flow: ['col', 'line'], savingsRate: ['line', 'col'], netWorth: ['line', 'col'], groups: ['stackh', 'hbar', 'donut'], categories: ['hbar', 'donut'], merchants: ['hbar', 'donut'],
    rule503020: ['stack', 'line'], accounts: ['hbar'], goals: ['hbar'], areas: ['hbar', 'donut'], tasks: ['col', 'line'],
  };
  var CHART_NAMES = { col: 'Columns', stack: 'Stacked columns', line: 'Line', hbar: 'Bars', stackh: 'Stacked bars', donut: 'Pie' };
  /** Which columns become series: the chosen measure(s), never the label or a "Total" column. */
  function chartCols(s) {
    var c = s.columns, idx = [];
    var pick = { flow: [1, 2, 3, 4], categories: [2], merchants: [2], accounts: [3], goals: [3, 4], areas: [3], groups: s.columns.map(function (c, i) { return i; }).slice(1, -1), tasks: [1, 2] }[s.id];
    if (pick) return pick.filter(function (i) { return i < c.length; });
    for (var i = 1; i < c.length; i++) if (c[i] !== 'Total') idx.push(i);
    return idx;
  }
  function chartTypes(s) {
    var t = CHART_SPEC[s.id]; if (t) return t;
    return /month/i.test(s.columns[0]) ? ['line', 'col'] : ['hbar', 'donut'];
  }
  function niceMax(v) { if (v <= 0) return 1; var mag = Math.pow(10, Math.floor(Math.log10(v))); var steps = [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]; for (var i = 0; i < steps.length; i++) if (steps[i] * mag >= v) return steps[i] * mag; return 10 * mag; }
  function fmtV(v, isMoney) { return isMoney ? moneyShort(v) : String(Math.round(v * 100) / 100); }
  function legend(series) { return series.length > 1 ? '<div class="chart-legend chart-legend--rep">' + series.map(function (sr) { return '<span><i style="background:' + sr.color + '"></i>' + esc(sr.name) + '</span>'; }).join('') + '</div>' : ''; }
  function drawReportChart(box, s, type) {
    var cols = chartCols(s), P = pal(), isMoney = function (j) { return !!(s.money && s.money.indexOf(j) !== -1); };
    var rows = s.rows.filter(function (r) { return cols.some(function (j) { return Number(r[j]); }); });
    if (!rows.length) { box.innerHTML = '<div class="empty empty--sm"><p>Nothing in this period.</p></div>'; return; }
    var labels = rows.map(function (r) { return String(r[0]); });
    var series = cols.map(function (j, k) {
      var color = IN_OUT[s.id] ? [P[2], P[0], P[1], P[3]][k] : P[k % P.length];
      return { name: s.columns[j], color: color, money: isMoney(j), data: rows.map(function (r) { return Number(r[j]) || 0; }) };
    });
    var money_ = series.some(function (x) { return x.money; });
    if (type === 'donut') return donutChart(box, labels, series[0], P);
    if (type === 'hbar' || type === 'stackh') return hbarChart(box, labels, series, type === 'stackh');
    if (type === 'line') { box.innerHTML = legend(series) + '<div class="chart-box chart-box--rep"></div>'; return lineChart($('.chart-box', box), labels.map(shortLabel), series.map(function (x) { return { name: x.name, data: x.data, color: x.color }; }), money_); }
    return colChart(box, labels, series, type === 'stack', money_);
  }
  function shortLabel(l) { var m = /^([A-Z][a-z]{2}) (\d{4})$/.exec(l); return m ? m[1] + ' ' + m[2].slice(2) : (l.length > 14 ? l.slice(0, 13) + '…' : l); }
  function colChart(box, labels, series, stacked, isMoney) {
    var W = Math.max(320, box.clientWidth || 560), H = 260, pad = { l: isMoney ? 54 : 34, r: 10, t: 14, b: 34 };
    var tot = labels.map(function (l, i) { return stacked ? series.reduce(function (t, sr) { return t + Math.max(0, sr.data[i]); }, 0) : Math.max.apply(null, series.map(function (sr) { return sr.data[i]; })); });
    var max = niceMax(Math.max.apply(null, tot.concat([0])) * 1.05); if (!isMoney) max = Math.max(4, Math.ceil(max / 4) * 4); var cw = (W - pad.l - pad.r) / labels.length, gap = Math.max(Math.min(8, cw * 0.2), cw - 40 * series.length - 12);
    var y = function (v) { return pad.t + (1 - v / max) * (H - pad.t - pad.b); };
    var out = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Column chart">';
    for (var g = 0; g <= 4; g++) { var v = max / 4 * g, yy = y(v); out += '<line x1="' + pad.l + '" x2="' + (W - pad.r) + '" y1="' + yy + '" y2="' + yy + '" stroke="currentColor" stroke-opacity=".09"/><text x="' + (pad.l - 6) + '" y="' + (yy + 4) + '" text-anchor="end" font-size="10.5" fill="currentColor" fill-opacity=".55">' + fmtV(v, isMoney) + '</text>'; }
    var every = Math.ceil(labels.length / Math.max(1, Math.floor((W - pad.l) / 56)));
    labels.forEach(function (l, i) {
      var x0 = pad.l + i * cw + gap / 2, w = cw - gap, base = 0;
      series.forEach(function (sr, k) {
        var v = Math.max(0, sr.data[i]); if (!v) return;
        var bx = stacked ? x0 : x0 + k * (w / series.length), bw = stacked ? w : w / series.length - (series.length > 1 ? 2 : 0);
        var top = y(base + v), bot = y(base), h = Math.max(1, bot - top);
        out += '<rect x="' + bx.toFixed(1) + '" y="' + top.toFixed(1) + '" width="' + Math.max(2, bw).toFixed(1) + '" height="' + h.toFixed(1) + '" rx="' + (stacked && k < series.length - 1 ? 0 : 4) + '" fill="' + sr.color + '" stroke="var(--surface)" stroke-width="' + (stacked ? 1 : 0) + '"><title>' + esc(l + ' · ' + sr.name + ': ' + (sr.money ? money(v) : v)) + '</title></rect>';
        if (stacked) base += v;
      });
      if (i % every === 0) out += '<text x="' + (x0 + w / 2).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".6">' + esc(shortLabel(l)) + '</text>';
    });
    box.innerHTML = legend(series) + '<div class="chart-svg">' + out + '</svg></div>';
  }
  function hbarChart(box, labels, series, stacked) {
    var max = Math.max.apply(null, labels.map(function (l, i) { return stacked ? series.reduce(function (t, sr) { return t + Math.max(0, sr.data[i]); }, 0) : Math.max.apply(null, series.map(function (sr) { return Math.abs(sr.data[i]); })); }).concat([1]));
    box.innerHTML = legend(series) + '<div class="rbars">' + labels.map(function (l, i) {
      var bars = stacked
        ? '<div class="rbar-track"><div class="rbar-stack">' + series.map(function (sr) { var v = Math.max(0, sr.data[i]); return v ? '<i style="width:' + (v / max * 100) + '%;background:' + sr.color + '" title="' + esc(sr.name + ': ' + (sr.money ? money(v) : v)) + '"></i>' : ''; }).join('') + '</div></div><b>' + (series[0].money ? moneyShort(series.reduce(function (t, sr) { return t + sr.data[i]; }, 0)) : series.reduce(function (t, sr) { return t + sr.data[i]; }, 0)) + '</b>'
        : series.map(function (sr) { var v = sr.data[i]; return '<div class="rbar-track"><i style="width:' + (Math.abs(v) / max * 100) + '%;background:' + sr.color + '" title="' + esc(sr.name) + '"></i></div><b>' + (sr.money ? moneyShort(v) : v) + '</b>'; }).join('');
      return '<div class="rbar-row' + (!stacked && series.length > 1 ? ' rbar-row--multi' : '') + '"><span title="' + esc(l) + '">' + esc(l) + '</span><div class="rbar-cells">' + bars + '</div></div>';
    }).join('') + '</div>';
  }
  function donutChart(box, labels, sr, P) {
    var parts = labels.map(function (l, i) { return [l, Math.max(0, sr.data[i])]; }).filter(function (p) { return p[1] > 0; }).sort(function (a, b) { return b[1] - a[1]; });
    if (parts.length > 7) { var rest = parts.slice(6).reduce(function (t, p) { return t + p[1]; }, 0); parts = parts.slice(0, 6).concat([['Other', rest]]); }
    var total = parts.reduce(function (t, p) { return t + p[1]; }, 0), R = 80, r = 50, cx = 100, cy = 100, a0 = -Math.PI / 2, out = '';
    parts.forEach(function (p, i) {
      var a1 = a0 + p[1] / total * Math.PI * 2, large = a1 - a0 > Math.PI ? 1 : 0, c = P[i % P.length];
      var pt = function (rad, a) { return (cx + rad * Math.cos(a)).toFixed(2) + ' ' + (cy + rad * Math.sin(a)).toFixed(2); };
      var d = parts.length === 1 ? 'M' + pt(R, 0) + ' A' + R + ' ' + R + ' 0 1 1 ' + pt(R, Math.PI) + ' A' + R + ' ' + R + ' 0 1 1 ' + pt(R, 0) + ' M' + pt(r, 0) + ' A' + r + ' ' + r + ' 0 1 0 ' + pt(r, Math.PI) + ' A' + r + ' ' + r + ' 0 1 0 ' + pt(r, 0) + 'Z'
        : 'M' + pt(R, a0) + ' A' + R + ' ' + R + ' 0 ' + large + ' 1 ' + pt(R, a1) + ' L' + pt(r, a1) + ' A' + r + ' ' + r + ' 0 ' + large + ' 0 ' + pt(r, a0) + 'Z';
      out += '<path d="' + d + '" fill="' + c + '" stroke="var(--surface)" stroke-width="2" fill-rule="evenodd"><title>' + esc(p[0] + ': ' + (sr.money ? money(p[1]) : p[1]) + ' (' + Math.round(p[1] / total * 100) + '%)') + '</title></path>';
      a0 = a1;
    });
    box.innerHTML = '<div class="donut-wrap"><svg viewBox="0 0 200 200" class="donut" role="img" aria-label="Pie chart">' + out + '<text x="100" y="96" text-anchor="middle" font-size="18" font-weight="800" fill="currentColor">' + (sr.money ? moneyShort(total) : total) + '</text><text x="100" y="116" text-anchor="middle" font-size="10" fill="currentColor" fill-opacity=".6">' + esc(sr.name) + '</text></svg>' +
      '<ul class="donut-legend">' + parts.map(function (p, i) { return '<li><i style="background:' + P[i % P.length] + '"></i><span>' + esc(p[0]) + '</span><b>' + (sr.money ? moneyShort(p[1]) : p[1]) + '</b><small>' + Math.round(p[1] / total * 100) + '%</small></li>'; }).join('') + '</ul></div>';
  }
  function repPref(id) { try { return JSON.parse(localStorage.getItem('ll-rep-' + id) || '{}'); } catch (e) { return {}; } }
  function setRepPref(id, v) { try { localStorage.setItem('ll-rep-' + id, JSON.stringify(Object.assign(repPref(id), v))); } catch (e) { /* storage blocked */ } }
  function reportTable(s) {
    var maxCol = s.money && s.money.length ? s.money[0] : 1, mx = Math.max.apply(null, s.rows.map(function (r) { return Number(r[maxCol]) || 0; }).concat([1]));
    return '<div class="table-scroll"><table class="data-table"><thead><tr>' + s.columns.map(function (c, j) { return '<th' + (j ? ' class="num"' : '') + '>' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      (s.rows.length ? s.rows.map(function (r) { return '<tr>' + r.map(function (v, j) { return '<td' + (j ? ' class="num"' : '') + '>' + (j === 0 ? esc(v) + (s.money && mx ? '<span class="rbar"><i style="width:' + ((Number(r[maxCol]) || 0) / mx * 100) + '%"></i></span>' : '') : s.money && s.money.indexOf(j) !== -1 ? money(v) : esc(v)) + '</td>'; }).join('') + '</tr>'; }).join('') : '<tr><td colspan="' + s.columns.length + '" class="text-muted">Nothing in this period.</td></tr>') +
      '</tbody>' + (s.totals ? '<tfoot><tr class="grand">' + s.totals.map(function (v, j) { return '<td' + (j ? ' class="num"' : '') + '>' + (s.money && s.money.indexOf(j) !== -1 ? money(v) : esc(v)) + '</td>'; }).join('') + '</tr></tfoot>' : '') + '</table></div>';
  }
  function reportCard(s, i) {
    var pref = repPref(s.id), types = chartTypes(s), type = types.indexOf(pref.type) !== -1 ? pref.type : types[0], asTable = pref.view === 'table';
    var tot = s.totals ? '<span class="card-sub">' + esc(s.totals[0]) + ': ' + s.totals.slice(1).map(function (v, j) { return (s.columns[j + 1] ? esc(s.columns[j + 1]) + ' ' : '') + (s.money && s.money.indexOf(j + 1) !== -1 ? money(v) : esc(v)); }).slice(0, 3).join(' · ') + '</span>' : '';
    return '<section class="card rep-card" data-rep="' + i + '"><div class="card-header rep-head"><div><h2 class="card-title">' + esc(s.title) + '</h2>' + tot + '</div><div class="rep-tools">' +
      '<div class="seg seg--sm" role="group" aria-label="Show as"><button type="button" class="seg-btn' + (asTable ? '' : ' on') + '" data-repview="chart">Chart</button><button type="button" class="seg-btn' + (asTable ? ' on' : '') + '" data-repview="table">Table</button></div>' +
      (types.length > 1 ? '<select class="form-control form-control--sm" data-reptype aria-label="Chart type"' + (asTable ? ' hidden' : '') + '>' + types.map(function (t) { return '<option value="' + t + '"' + (t === type ? ' selected' : '') + '>' + CHART_NAMES[t] + '</option>'; }).join('') + '</select>' : '') +
      '<button class="btn btn--ghost btn--sm" data-csv="' + i + '" title="Download as CSV (opens in Excel)">CSV</button></div></div>' +
      '<div class="rep-body">' + (asTable ? reportTable(s) : '<div class="rep-chart" data-chart-type="' + type + '"></div>') + '</div></section>';
  }
  function reportsPage() {
    setTitle('Reports');
    var st = S.listState.report = S.listState.report || { months: 12 };
    return api('report', { months: st.months, to: st.to || '' }).then(function (d) {
      view.innerHTML = '<div class="page-intro"><div><h1>Reports</h1><p>' + esc(monthLabel(d.from)) + ' to ' + esc(monthLabel(d.to)) + '. Switch any report to a table, change the chart, or download it as CSV.</p></div><div class="toolbar-right"><div class="seg seg--sm" role="group" aria-label="Show every report as"><button type="button" class="seg-btn" data-repall="chart">All as charts</button><button type="button" class="seg-btn" data-repall="table">All as tables</button></div><button class="btn btn--ghost btn--sm" data-print-rep>' + ic('file') + ' Print</button></div></div>' +
        '<section class="card report-range"><div class="toolbar"><div class="toolbar-left">' + [[3, '3 months'], [6, '6 months'], [12, '12 months'], [24, '24 months']].map(function (p) { return '<button type="button" class="btn btn--' + (st.months === p[0] ? 'primary' : 'ghost') + ' btn--sm" data-months="' + p[0] + '">' + p[1] + '</button>'; }).join('') + '</div></div></section>' +
        '<div class="report-grid">' + d.sections.map(reportCard).join('') + '</div>';
      var drawAll = function () { $$('.rep-card', view).forEach(function (c) { var box = $('.rep-chart', c); if (box) { box.id = 'rc' + c.getAttribute('data-rep'); drawReportChart(box, d.sections[c.getAttribute('data-rep')], box.getAttribute('data-chart-type')); } }); };
      drawAll();
      var redraw = function (card) { var i = card.getAttribute('data-rep'); var tmp = document.createElement('div'); tmp.innerHTML = reportCard(d.sections[i], i); card.replaceWith(tmp.firstChild); drawAll(); };
      view.addEventListener('change', function (e) { var t = e.target.closest('[data-reptype]'); if (t) { var card = t.closest('.rep-card'); setRepPref(d.sections[card.getAttribute('data-rep')].id, { type: t.value }); redraw(card); } });

      view.addEventListener('click', function (e) {
        var p = e.target.closest('[data-months]'); if (p) { st.months = Number(p.getAttribute('data-months')); rerender(); }
        var c = e.target.closest('[data-csv]'); if (c) { var s = d.sections[c.getAttribute('data-csv')]; download('report-' + s.id + '-' + d.from + '-to-' + d.to + '.csv', csv([s.columns].concat(s.rows).concat(s.totals ? [s.totals] : []))); }
        if (e.target.closest('[data-print-rep]')) window.print();
        var rv = e.target.closest('[data-repview]'); if (rv) { var card = rv.closest('.rep-card'); setRepPref(d.sections[card.getAttribute('data-rep')].id, { view: rv.getAttribute('data-repview') }); redraw(card); }
        var all = e.target.closest('[data-repall]'); if (all) { d.sections.forEach(function (sec) { setRepPref(sec.id, { view: all.getAttribute('data-repall') }); }); $$('.rep-card', view).forEach(redraw); }
      });
    });
  }



  /* ---------------- the bell: what needs this person, as a chat-style panel (bottom left) ---------------- */
  var BELL = { items: [], seen: {}, open: false, timer: null, lastUnseen: -1 };
  function seenKey() { return 'll-seen-' + (S.me && S.me.email || ''); }
  function loadSeen() { try { BELL.seen = JSON.parse(localStorage.getItem(seenKey()) || '{}'); } catch (e) { BELL.seen = {}; } }
  function saveSeen() { try { var keep = {}; BELL.items.forEach(function (i) { if (BELL.seen[i.key]) keep[i.key] = 1; }); BELL.seen = keep; localStorage.setItem(seenKey(), JSON.stringify(keep)); } catch (e) { /* storage blocked */ } }
  function beep() {
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext; if (!Ctx) return;
      var ctx = BELL.ctx = BELL.ctx || new Ctx(); if (ctx.state === 'suspended') return; // browsers allow sound only after the person has clicked something
      [0, 0.18].forEach(function (t, i) { var o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.value = i ? 1046 : 784; g.gain.setValueAtTime(0.0001, ctx.currentTime + t); g.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + t + 0.25); o.connect(g); g.connect(ctx.destination); o.start(ctx.currentTime + t); o.stop(ctx.currentTime + t + 0.3); });
    } catch (e) { /* no sound */ }
  }
  function bellUnseen() { return BELL.items.filter(function (i) { return !BELL.seen[i.key]; }); }
  function drawBell() {
    var b = $('#bell'); if (!b) return;
    var unseen = bellUnseen().length, total = BELL.items.length;
    b.classList.toggle('has-new', unseen > 0); b.classList.toggle('has-items', total > 0);
    $('.bell-count', b).textContent = unseen > 99 ? '99+' : unseen; $('.bell-count', b).hidden = !unseen;
    b.setAttribute('aria-label', unseen ? unseen + ' new item' + (unseen === 1 ? '' : 's') + ' need your attention' : total ? total + ' item' + (total === 1 ? '' : 's') + ' to look at' : 'Nothing needs you right now');
    if (BELL.lastUnseen >= 0 && unseen > BELL.lastUnseen) { beep(); b.classList.remove('ring'); void b.offsetWidth; b.classList.add('ring'); }
    BELL.lastUnseen = unseen;
    if (BELL.open) drawBellPanel();
  }
  function drawBellPanel() {
    var p = $('#bell-panel'); if (!p) return;
    var first = ((S.me.name || '').replace(/^Demo /, '').split(' ')[0]) || 'there', n = BELL.items.length, unseen = bellUnseen().length;
    var hello = n ? (unseen ? unseen + ' new thing' + (unseen === 1 ? '' : 's') + ' since you last looked, ' + n + ' in total that need' + (n === 1 ? 's' : '') + ' you.' : 'You have seen everything. ' + n + ' item' + (n === 1 ? ' still needs' : 's still need') + ' action.') : 'Nothing needs you right now. I will ring when something comes in.';
    $('.bell-body', p).innerHTML = '<div class="bell-msg bell-msg--me"><p><b>Hi ' + esc(/^Demo /.test(S.me.name || '') ? S.me.name.replace(/^Demo /, '') : first) + '.</b> ' + esc(hello) + '</p></div>' +
      BELL.items.map(function (i) {
        return '<a class="bell-msg' + (BELL.seen[i.key] ? '' : ' is-new') + (i.priority === 'high' ? ' is-high' : '') + '" href="' + esc(i.href) + '" data-bell-key="' + esc(i.key) + '"><span class="bell-ic">' + ic(i.icon || 'bell') + '</span><span class="bell-txt"><b>' + esc(i.title) + '</b><span>' + esc(i.text) + '</span><small>' + (i.time ? esc(ago(i.time)) + ' · ' : '') + '<u>' + esc(i.action || 'Open') + '</u></small></span></a>';
      }).join('');
    $('[data-bell-all]', p).hidden = !unseen;
  }
  function openBell(open) {
    BELL.open = open; var p = $('#bell-panel'), b = $('#bell');
    p.hidden = !open; b.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) { drawBellPanel(); if (BELL.ctx && BELL.ctx.state === 'suspended') BELL.ctx.resume(); }
  }
  function pollBell() {
    if (document.hidden) return;
    api('alerts').then(function (d) { BELL.items = d.items || []; saveSeen(); drawBell(); notifyDevice(); }, function () { /* try again later */ });
  }
  /* Notifications on this phone or PC: new bell items pop up as system notifications (permission asked in Settings). */
  function notifyKey() { return 'll-notified-' + (S.me && S.me.email || ''); }
  function notifyDevice() {
    if (!('Notification' in window) || Notification.permission !== 'granted' || !navigator.serviceWorker) return;
    var done = {}; try { done = JSON.parse(localStorage.getItem(notifyKey()) || '{}'); } catch (e) { /* none */ }
    var fresh = BELL.items.filter(function (i) { return !BELL.seen[i.key] && !done[i.key]; }).slice(0, 3);
    if (!fresh.length) return;
    navigator.serviceWorker.ready.then(function (reg) {
      fresh.forEach(function (i) { reg.showNotification(i.title, { body: i.text, tag: i.key, icon: BASE + '/images/brand/icon-192.png', badge: BASE + '/images/brand/icon-192.png', data: { url: BASE + '/portal/' + i.href } }); done[i.key] = 1; });
      try { var keep = {}; BELL.items.forEach(function (i) { if (done[i.key]) keep[i.key] = 1; }); localStorage.setItem(notifyKey(), JSON.stringify(keep)); } catch (e) { /* storage blocked */ }
    }).catch(function () { /* no service worker */ });
  }
  function setupBell() {
    loadSeen();
    var w = document.createElement('div'); w.className = 'bell-wrap';
    w.innerHTML = '<button type="button" class="bell" id="bell" aria-expanded="false" aria-controls="bell-panel">' + ic('bell') + '<span class="bell-count" hidden>0</span><span class="bell-pulse" aria-hidden="true"></span></button>' +
      '<section class="bell-panel" id="bell-panel" hidden aria-label="What needs you"><header><span class="bell-avatar">' + ic('bell') + '</span><div><b>What needs you</b><small>Updates every minute</small></div>' +
      '<button type="button" class="btn-link" data-bell-all hidden>Mark all as seen</button><button type="button" class="icon-btn" data-bell-close aria-label="Close">' + ic('close') + '</button></header><div class="bell-body"></div></section>';
    document.body.appendChild(w);
    try { var Ctx = window.AudioContext || window.webkitAudioContext; if (Ctx) BELL.ctx = new Ctx(); } catch (e) { /* no sound */ }
    document.addEventListener('click', function unlock() { if (BELL.ctx && BELL.ctx.state === 'suspended') BELL.ctx.resume(); }, { once: true });
    $('#bell').addEventListener('click', function () { openBell(!BELL.open); });
    w.addEventListener('click', function (e) {
      if (e.target.closest('[data-bell-close]')) openBell(false);
      if (e.target.closest('[data-bell-all]')) { BELL.items.forEach(function (i) { BELL.seen[i.key] = 1; }); saveSeen(); drawBell(); }
      var m = e.target.closest('[data-bell-key]'); if (m) { BELL.seen[m.getAttribute('data-bell-key')] = 1; saveSeen(); drawBell(); if (window.matchMedia('(max-width: 700px)').matches) openBell(false); }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && BELL.open) openBell(false); });
    pollBell();
    BELL.timer = setInterval(pollBell, A.demo ? 20000 : 60000);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) pollBell(); });
  }
  /* after any change this person makes, look again sooner */
  function bellSoon() { clearTimeout(BELL.soon); BELL.soon = setTimeout(pollBell, 1500); }

  /* ---------------- guided tour, built from what this person can open ---------------- */
  var TOUR_TEXT = {
    dashboard: 'Five questions answered at a glance: where you stand, whether you are on budget, what needs you, how your goals are going and what to do next.',
    calendar: 'Your Google Calendar together with tasks, goal deadlines, the money date and the payments Life Ledger expects.',
    month: 'The month in one page: every category\'s budget against what really happened, the 50/30/20 split and where the money went.',
    reports: 'Twelve months of charts: money in and out, savings rate, net worth, spending by group, payees, goals and tasks. Any report can become a table or a CSV.',
    import: 'Once a month: download each account\'s statement as CSV or OFX, drop them in your Drive folder, and import them all with one button. Duplicates are skipped.',
    transactions: 'Every transaction. Choose a category, tick "always", and next month the same payee sorts itself.',
    budget: 'A usual amount per category, and changes for a single month. Aim to give every rand a job.',
    reconcile: 'Check that each statement balances, then close the month so it cannot change by accident.',
    insights: 'Recurring payments, subscriptions, fees, where cutting back pays most, the next three months, and your debt-free date.',
    accounts: 'Your bank accounts, cards, loans, savings and stokvel, with balances from the statements.',
    categories: 'How money is grouped and counted. Card payments and moves between your own accounts are transfers, so nothing counts twice.',
    map: 'Transactions without a category, grouped by payee. Map a payee once and tick remember: next month it maps itself.',
    rules: 'Mapping rules: the words Life Ledger looks for to categorise. The longest match wins; priority breaks ties.',
    plan: 'Your year on one page: goals per area of life, the quarters, and tasks month by month.',
    goals: 'Goals from life vision to this month, each with a why, a measure and tasks. The line on each bar shows where you should be by now.',
    tasks: 'The steps. Repeating ones come back when you finish them.',
    reviews: 'Monthly, quarterly and yearly reviews with the figures filled in for you.',
    activity: 'Every change is logged: who did what, and when.',
    settings: 'Your name, statement day, savings target, the statements folder, and loading your own starting data.',
  };
  var TOUR = null;
  function tourSteps() {
    var steps = [{ title: 'Welcome to Life Ledger', text: 'Your money and your goals in one place. A one-minute tour of what is here.' }, { el: $('#voice-fab'), title: 'Just say it', text: 'Tap the microphone and say your goals and tasks. Life Ledger shows what it understood and adds them when you say yes.' }];
    $$('#ops-nav a[href^="#/"]').forEach(function (a) {
      var r = a.getAttribute('href').slice(2); if (!TOUR_TEXT[r]) return;
      steps.push({ el: a, title: a.textContent.trim(), text: TOUR_TEXT[r], nav: true });
    });
    steps.push({ el: $('#bell'), title: 'The bell', text: 'On statement day, when tasks are due, when a budget runs over or a goal falls behind, the bell rings. Tap an item to go straight there.' });
    if ($('#ops-search') && $('#ops-search').offsetParent) steps.push({ el: $('#ops-search'), title: 'Search everything', text: 'Find any goal, task, account, category, rule or transaction.' });
    steps.push({ el: $('.user-chip'), title: 'Your account', text: 'Change your password and two-step sign-in under My account. You can take this tour again from there.' });
    return steps;
  }
  function startTour() {
    if (TOUR) endTour();
    openBell(false);
    TOUR = { steps: tourSteps(), i: 0 };
    var o = document.createElement('div'); o.className = 'tour'; o.innerHTML = '<div class="tour-spot"></div><div class="tour-card" role="dialog" aria-live="polite"></div>';
    document.body.appendChild(o); TOUR.el = o;
    o.addEventListener('click', function (e) {
      if (e.target.closest('[data-tour-next]')) tourGo(TOUR.i + 1);
      if (e.target.closest('[data-tour-back]')) tourGo(TOUR.i - 1);
      if (e.target.closest('[data-tour-end]')) endTour();
    });
    TOUR.key = function (e) { if (!TOUR) return; if (e.key === 'Escape') endTour(); if (e.key === 'ArrowRight') tourGo(TOUR.i + 1); if (e.key === 'ArrowLeft') tourGo(TOUR.i - 1); };
    TOUR.resize = function () { if (TOUR) tourGo(TOUR.i); };
    document.addEventListener('keydown', TOUR.key); window.addEventListener('resize', TOUR.resize);
    tourGo(0);
  }
  function tourGo(i) {
    if (!TOUR) return;
    if (i >= TOUR.steps.length) return endTour(true);
    TOUR.i = Math.max(0, i);
    var st = TOUR.steps[TOUR.i], spot = $('.tour-spot', TOUR.el), card = $('.tour-card', TOUR.el), mobile = window.matchMedia('(max-width: 960px)').matches;
    document.body.classList.toggle('side-open', !!(st.nav && mobile));
    var el = st.el && st.el.getBoundingClientRect ? st.el : null;
    if (el) el.scrollIntoView({ block: 'nearest' });
    var r = el ? el.getBoundingClientRect() : null, visible = r && r.width > 0 && r.height > 0;
    var last = TOUR.i === TOUR.steps.length - 1;
    card.innerHTML = '<small class="tour-step">' + (TOUR.i + 1) + ' of ' + TOUR.steps.length + '</small><h3>' + esc(st.title) + '</h3><p>' + esc(st.text) + '</p><div class="tour-actions"><button type="button" class="btn-link" data-tour-end>' + (last ? '' : 'Skip the tour') + '</button><span>' +
      (TOUR.i ? '<button type="button" class="btn btn--ghost btn--sm" data-tour-back>Back</button>' : '') + '<button type="button" class="btn btn--primary btn--sm" data-tour-next>' + (last ? 'Finish' : TOUR.i ? 'Next' : 'Start') + '</button></span></div>';
    var doIt = function () {
      r = el ? el.getBoundingClientRect() : null; visible = r && r.width > 0 && r.height > 0;
      if (visible) {
        spot.style.cssText = 'top:' + (r.top - 6) + 'px;left:' + (r.left - 6) + 'px;width:' + (r.width + 12) + 'px;height:' + (r.height + 12) + 'px';
        spot.classList.remove('tour-spot--none');
        var cw = Math.min(340, window.innerWidth - 24), ch = card.offsetHeight || 180, x, y;
        if (r.right + 16 + cw < window.innerWidth) { x = r.right + 16; y = Math.min(Math.max(12, r.top - 10), window.innerHeight - ch - 12); }
        else if (r.top - ch - 16 > 0) { x = Math.min(Math.max(12, r.left), window.innerWidth - cw - 12); y = r.top - ch - 16; }
        else { x = Math.min(Math.max(12, r.left), window.innerWidth - cw - 12); y = Math.min(r.bottom + 16, window.innerHeight - ch - 12); }
        card.style.cssText = 'left:' + x + 'px;top:' + y + 'px;width:' + cw + 'px';
      } else {
        spot.classList.add('tour-spot--none'); spot.style.cssText = '';
        card.style.cssText = 'left:50%;top:50%;transform:translate(-50%,-50%);width:' + Math.min(380, window.innerWidth - 24) + 'px';
      }
      var btn = $('[data-tour-next]', card); if (btn) btn.focus({ preventScroll: true });
    };
    if (st.nav && mobile) setTimeout(doIt, 280); else doIt();
  }
  function endTour(done) {
    if (!TOUR) return;
    TOUR.el.remove(); document.removeEventListener('keydown', TOUR.key); window.removeEventListener('resize', TOUR.resize);
    document.body.classList.remove('side-open');
    try { localStorage.setItem('ll-tour-' + S.me.email, done ? 'done' : 'skipped'); } catch (e) { /* storage blocked */ }
    TOUR = null;
  }
  function maybeTour() { var v = null; try { v = localStorage.getItem('ll-tour-' + S.me.email); } catch (e) { /* storage blocked */ } if (!v) setTimeout(startTour, 700); }

  /* ---------------- team and access ---------------- */
  function teamPage() {
    setTitle('Users and access');
    return Promise.all([api('listUsers'), api('listProfiles')]).then(function (res) {
      var users = res[0], P = res[1];
      var pname = {}; P.profiles.forEach(function (p) { pname[p.id] = p.name; });
      var staff = users;
      view.innerHTML = '<div class="page-intro"><div><h1>Users and access</h1><p>Life Ledger is yours. If you want to, give a partner, a financial adviser or an accountability partner limited access. Anyone who can see money must use an authenticator app.</p></div><div class="toolbar-right">' + (can('users.manage') ? '<button class="btn btn--primary btn--sm" data-new-user>+ Give someone access</button>' : '') + '</div></div>' +
        '<section class="card"><div class="table-scroll"><table class="data-table"><thead><tr><th>Name</th><th>Username</th><th>Access</th><th>Status</th><th>Authenticator</th><th>Last sign-in</th><th></th></tr></thead><tbody>' +
        staff.map(function (u) { return '<tr><td><span class="cell-person"><span class="avatar">' + initials(u.name || u.email) + '</span><span><b>' + esc(u.name || u.email) + '</b><small>' + esc(u.email) + (u.jobTitle ? ' · ' + esc(u.jobTitle) : '') + '</small></span></span></td><td>' + esc(u.username) + '</td><td>' + (u.role === 'SUPER_ADMIN' ? badge('Owner') : u.profiles.map(function (p) { return '<span class="tag">' + esc(pname[p] || p) + '</span>'; }).join(' ')) + '</td><td>' + badge(u.status === 'active' ? (u.mustChangePassword ? 'Pending' : 'Active') : 'Suspended') + '</td><td>' + (u.mfa ? badge('On') : u.mfaRequired ? badge('Required') : '<span class="text-muted">Not needed</span>') + '</td><td>' + (u.lastLogin ? ago(u.lastLogin) : '<span class="text-muted">Never</span>') + '</td><td>' + (can('users.manage') && u.role !== 'SUPER_ADMIN' && u.email !== S.me.email ? '<button class="btn btn--ghost btn--sm" data-edit-user="' + esc(u.email) + '">Edit</button>' : '') + '</td></tr>'; }).join('') +
        '</tbody></table></div></section>' +
        '<div class="page-intro" style="margin-top:28px"><div><h2>Access profiles</h2><p>Built-in profiles can be edited (except Owner). A person can hold more than one.</p></div><div class="toolbar-right">' + (can('profiles.manage') ? '<button class="btn btn--ghost btn--sm" data-new-profile>+ New profile</button>' : '') + '</div></div>' +
        '<div class="profile-grid">' + P.profiles.map(function (p) { return '<section class="card profile-card"><div class="card-header"><div><h3 class="card-title">' + esc(p.name) + '</h3><span class="card-sub">' + p.users + ' person' + (p.users === 1 ? '' : 's') + (p.locked ? ' · fixed' : p.builtIn ? ' · built-in' : '') + '</span></div>' + (can('profiles.manage') && !p.locked ? '<button class="btn btn--ghost btn--sm" data-edit-profile="' + esc(p.id) + '">Edit</button>' : '') + '</div><p class="text-muted">' + esc(p.description) + '</p><div class="perm-tags">' + p.perms.map(function (x) { var c = P.catalog.find(function (k) { return k.id === x; }); return '<span class="tag' + (c && c.kind === 'action' ? ' tag--act' : '') + '">' + esc(c ? c.label : x) + '</span>'; }).join('') + '</div></section>'; }).join('') + '</div>';
      view.addEventListener('click', function (e) {
        if (e.target.closest('[data-new-user]')) userForm(null, P);
        var eu = e.target.closest('[data-edit-user]'); if (eu) userForm(users.find(function (u) { return u.email === eu.getAttribute('data-edit-user'); }), P);
        if (e.target.closest('[data-new-profile]')) profileForm(null, P);
        var ep = e.target.closest('[data-edit-profile]'); if (ep) profileForm(P.profiles.find(function (p) { return p.id === ep.getAttribute('data-edit-profile'); }), P);
      });
    });
  }
  function tempPassword() { var c = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789', s = ''; var a = new Uint32Array(12); crypto.getRandomValues(a); for (var i = 0; i < 12; i++) s += c[a[i] % c.length]; return s.slice(0, 4) + '-' + s.slice(4, 8) + '-' + s.slice(8) + '7'; }
  function userForm(u, P) {
    var m = modal('<form novalidate><div class="modal-head"><h2 class="modal-title">' + (u ? 'Edit ' + esc(u.name || u.email) : 'New user account') + '</h2><button type="button" class="icon-btn" data-close>' + ic('close') + '</button></div><p class="form-error alert alert--error" hidden></p><div class="form-grid">' +
      '<div class="form-group"><label>Name and surname *</label><input class="form-control" name="name" value="' + esc(u ? u.name : '') + '" required></div><div class="form-group"><label>Email *</label><input class="form-control" type="email" name="email" value="' + esc(u ? u.email : '') + '"' + (u ? ' readonly' : '') + ' required></div>' +
      '<div class="form-group"><label>Username (optional)</label><input class="form-control" name="username" value="' + esc(u ? u.username : '') + '"></div><div class="form-group"><label>Job title</label><input class="form-control" name="jobTitle" value="' + esc(u ? u.jobTitle : '') + '"></div>' +
      '<div class="form-group full"><label>What they may do *</label><div class="check-grid">' + P.profiles.map(function (p) { return '<label class="choice"><input type="checkbox" name="profiles" value="' + esc(p.id) + '"' + (u && u.profiles.indexOf(p.id) !== -1 ? ' checked' : '') + '><span><b>' + esc(p.name) + '</b><small>' + esc(p.description) + '</small></span></label>'; }).join('') + '</div></div>' +
      '<div class="form-group"><label>' + (u ? 'New temporary password (optional)' : 'Temporary password *') + '</label><div class="pw-wrap"><input class="form-control" name="tempPassword" value="' + (u ? '' : tempPassword()) + '"><button type="button" data-gen>New</button></div><small class="text-muted">Give it to them privately. They must change it at first sign-in; it expires after 7 days.</small></div>' +
      (u ? '<div class="form-group"><label>Status</label><select class="form-control" name="status"><option value="active"' + (u.status === 'active' ? ' selected' : '') + '>Active</option><option value="disabled"' + (u.status === 'disabled' ? ' selected' : '') + '>Disabled (cannot sign in)</option></select></div>' : '') +
      '</div><div class="modal-actions">' + (u && u.mfa ? '<button type="button" class="btn btn--ghost danger" data-reset-mfa>Reset authenticator</button>' : '') + '<button type="button" class="btn btn--ghost" data-close>Cancel</button><button class="btn btn--primary">' + (u ? 'Save' : 'Create account') + '</button></div></form>', 'modal--lg');
    var f = $('form', m.el);
    f.addEventListener('click', function (e) {
      if (e.target.closest('[data-gen]')) f.tempPassword.value = tempPassword();
      if (e.target.closest('[data-reset-mfa]')) confirmBox('Reset the authenticator for ' + u.email + '? They will set it up again at next sign-in.', 'Reset').then(function (y) { if (y) api('resetUserMfa', { email: u.email }).then(function () { toast('Authenticator reset'); m.close(); rerender(); }).catch(fail); });
    });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var body = { email: f.email.value.trim(), name: f.name.value.trim(), username: f.username.value.trim(), jobTitle: f.jobTitle.value.trim(), profiles: $$('[name=profiles]:checked', f).map(function (x) { return x.value; }), status: f.status ? f.status.value : 'active' };
      if (f.tempPassword.value) body.tempPassword = f.tempPassword.value;
      api('saveUser', body).then(function () { m.close(); toast(u ? 'Account saved' : 'Account created. Give them the temporary password: ' + (body.tempPassword || '')); rerender(); })
        .catch(function (x) { var er = $('.form-error', m.el); er.textContent = x.message; er.hidden = false; });
    });
  }
  function profileForm(p, P) {
    var groups = {}; P.catalog.forEach(function (c) { (groups[c.group] = groups[c.group] || []).push(c); });
    var m = modal('<form novalidate><div class="modal-head"><h2 class="modal-title">' + (p ? 'Edit profile' : 'New access profile') + '</h2><button type="button" class="icon-btn" data-close>' + ic('close') + '</button></div><p class="form-error alert alert--error" hidden></p><div class="form-grid">' +
      '<div class="form-group"><label>Name *</label><input class="form-control" name="name" value="' + esc(p ? p.name : '') + '"></div><div class="form-group"><label>Description</label><input class="form-control" name="description" value="' + esc(p ? p.description : '') + '"></div></div>' +
      Object.keys(groups).map(function (g) { return '<fieldset class="perm-group"><legend>' + esc(g) + '</legend>' + groups[g].map(function (c) { return '<label class="choice"><input type="checkbox" name="perm" value="' + c.id + '"' + (p && p.perms.indexOf(c.id) !== -1 ? ' checked' : '') + '><span><b>' + esc(c.label) + (c.kind === 'tab' ? ' <em>see</em>' : ' <em class="act">do</em>') + '</b><small>' + esc(c.help) + '</small></span></label>'; }).join('') + '</fieldset>'; }).join('') +
      '<div class="modal-actions">' + (p && !p.builtIn ? '<button type="button" class="btn btn--ghost danger" data-del-profile>Delete</button>' : '') + '<button type="button" class="btn btn--ghost" data-close>Cancel</button><button class="btn btn--primary">Save profile</button></div></form>', 'modal--lg');
    var f = $('form', m.el);
    f.addEventListener('click', function (e) { if (e.target.closest('[data-del-profile]')) api('deleteProfile', { id: p.id }).then(function () { m.close(); toast('Profile deleted'); rerender(); }).catch(fail); });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      api('saveProfile', { profile: { id: p ? p.id : '', name: f.name.value, description: f.description.value, permissions: $$('[name=perm]:checked', f).map(function (x) { return x.value; }) } })
        .then(function () { m.close(); toast('Profile saved'); rerender(); }).catch(function (x) { var er = $('.form-error', m.el); er.textContent = x.message; er.hidden = false; });
    });
  }

  /* ---------------- activity, settings, account ---------------- */
  function activityPage() {
    setTitle('Activity log');
    return api('activity').then(function (rows) {
      view.innerHTML = '<div class="page-intro"><div><h1>Activity log</h1><p>Every change, import and sign-in. The log cannot be edited.</p></div></div><section class="card"><div class="toolbar list-toolbar"><input type="search" class="form-control" data-q placeholder="Filter by person, action or record"></div><div data-list></div></section>';
      var draw = function (q) {
        var r = rows.filter(function (a) { return !q || JSON.stringify(a).toLowerCase().indexOf(q) !== -1; });
        $('[data-list]').innerHTML = '<div class="table-scroll"><table class="data-table"><thead><tr><th>When</th><th>Who</th><th>What</th><th>Record</th><th>Details</th></tr></thead><tbody>' + r.map(function (a) { return '<tr><td>' + date(a.time) + '<small>' + new Date(a.time).toTimeString().slice(0, 5) + '</small></td><td>' + esc(nm(a.actor) || a.actor) + '</td><td>' + esc(prettyAction(a.action)) + '</td><td><span class="ref">' + esc(a.target) + '</span></td><td class="wrap">' + esc(a.details) + '</td></tr>'; }).join('') + '</tbody></table></div>';
      };
      draw('');
      $('[data-q]').addEventListener('input', function (e) { draw(e.target.value.toLowerCase()); });
    });
  }
  function settingsPage() {
    setTitle('Settings');
    return api('settings').then(function (s) {
      S.settings = s;
      var groups = [['You', ['owner_name', 'year_theme']], ['Money date and reminders', ['month_start_day', 'statement_day', 'reminder_time', 'calendar_reminder', 'review_reminder']], ['Money', ['currency', 'savings_target_pct', 'emergency_months', 'statements_folder']]];
      view.innerHTML = '<div class="page-intro"><div><h1>Settings</h1><p>Kept in your private Google Sheet, never in the app\'s code.</p></div></div>' +
        '<form class="settings-form" novalidate><div class="settings-grid">' + groups.map(function (g) { return '<section class="card"><div class="card-header"><h2 class="card-title">' + g[0] + '</h2></div>' + g[1].filter(function (k) { return k in s.values; }).map(function (k) {
          var v = s.values[k];
          var input = (k === 'review_reminder' || k === 'calendar_reminder') ? '<select class="form-control" name="' + k + '"><option value="yes"' + (v !== 'no' ? ' selected' : '') + '>Yes</option><option value="no"' + (v === 'no' ? ' selected' : '') + '>No</option></select>' : '<input class="form-control" name="' + k + '" value="' + esc(v) + '">';
          return '<div class="form-group"><label>' + esc(s.labels[k]) + '</label>' + input + '</div>'; }).join('') + '</section>'; }).join('') +
        '<section class="card"><div class="card-header"><h2 class="card-title">Notifications on this phone or PC</h2></div><p>When the app is open (or was opened recently), anything new in the bell also pops up as a notification: statement day, tasks due, budgets running over. For a reminder that arrives even when the app is closed, keep <b>Google Calendar</b> on: the money date goes into your calendar with a reminder the day before and at your chosen time.</p><p data-notif-state class="text-muted"></p><button type="button" class="btn btn--primary btn--sm" data-notif>Turn on notifications here</button></section>' +
        '<section class="card"><div class="card-header"><h2 class="card-title">Your starting data</h2></div><p>Load your own accounts, categories, rules, budgets and goals from a <b>starting-data JSON file</b> made on your computer. Matching is by name, so loading it twice does not create doubles. The file is never stored in the app or on GitHub.</p>' +
        (s.canEdit ? '<button type="button" class="btn btn--ghost btn--sm" data-starter>Load a starting-data file</button><div data-starter-res></div>' : '') + '</section>' +
        '<section class="card"><div class="card-header"><h2 class="card-title">Connection</h2></div><p>' + (A.demo ? badge('Demo') + ' Running in this browser with invented sample data. Connect your Google Sheet to go live (backend/SETUP.md).' : badge('Live') + ' Connected to your Google Apps Script backend.') + '</p><p class="text-muted">Backend version ' + esc(s.version) + '</p>' + (A.demo ? '<button type="button" class="btn btn--ghost btn--sm" data-reset-demo>Reset the demo</button>' : '') + '</section></div>' +
        (s.canEdit ? '<div class="sticky-save"><button class="btn btn--primary">Save settings</button></div>' : '') + '</form>';
      if (!s.canEdit) $$('.settings-form input, .settings-form select, .settings-form textarea').forEach(function (i) { i.disabled = true; });
      $('.settings-form').addEventListener('submit', function (e) { e.preventDefault(); var vals = {}; $$('[name]', e.target).forEach(function (i) { vals[i.name] = i.value; }); api('saveSettings', { values: vals }).then(function (r) { toast(r.calendar ? r.calendar : 'Settings saved'); return refreshLists(); }).catch(fail); });
      var ns = $('[data-notif-state]'), nb = $('[data-notif]');
      var showState = function () { if (!('Notification' in window)) { ns.textContent = 'This browser cannot show notifications. On an iPhone, add Life Ledger to the Home Screen first, then open it from there.'; nb.hidden = true; return; }
        ns.textContent = Notification.permission === 'granted' ? 'Notifications are on for this device.' : Notification.permission === 'denied' ? 'Notifications are blocked for this site. Allow them in the browser or phone settings.' : 'Not turned on yet on this device.'; nb.hidden = Notification.permission !== 'default'; };
      showState();
      nb.addEventListener('click', function () { Notification.requestPermission().then(function (p) { showState(); if (p === 'granted' && navigator.serviceWorker) navigator.serviceWorker.ready.then(function (reg) { reg.showNotification('Life Ledger', { body: 'Notifications are on. You will see your money date, tasks and budget alerts here.', icon: BASE + '/images/brand/icon-192.png', tag: 'll-test' }); }); }); });
      view.addEventListener('click', function (e) {
        if (e.target.closest('[data-reset-demo]')) confirmBox('Reset the demo to its starting sample data?', 'Reset').then(function (y) { if (y) A.resetDemo().then(function () { location.href = BASE + '/portal/login/'; }); });
        if (e.target.closest('[data-starter]')) pickFile('.json').then(function (f) {
          var fr = new FileReader(); fr.onload = function () {
            toast('Loading ' + f.name + '…');
            api('importStarter', { data: String(fr.result) }).then(function (r) {
              $('[data-starter-res]').innerHTML = '<p class="up-ok">' + ic('check') + ' Added ' + r.accounts + ' accounts, ' + r.categories + ' categories, ' + r.rules + ' rules, ' + r.budgets + ' budget lines, ' + r.goals + ' goals, ' + r.tasks + ' tasks' + (r.statements ? ', ' + r.statements + ' statements (' + r.transactions + ' transactions)' : '') + '.</p>' + (r.skipped.length ? '<details><summary>' + r.skipped.length + ' skipped</summary><ul>' + r.skipped.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></details>' : '');
              refreshLists();
            }).catch(fail);
          }; fr.readAsText(f);
        });
      });
    });
  }
  function accountPage() {
    setTitle('My account');
    setTimeout(function () { var t = $('[data-tour-again]'); if (t) t.addEventListener('click', startTour); }, 0);
    var me = S.me;
    view.innerHTML = '<div class="page-intro"><div><h1>My account</h1><p>Your details and password.</p></div><div class="toolbar-right"><button type="button" class="btn btn--ghost btn--sm" data-tour-again>' + ic('compass') + ' Take the tour again</button></div></div><div class="settings-grid"><section class="card"><div class="card-header"><h2 class="card-title">' + esc(me.name || me.email) + '</h2></div><div class="detail-fields"><div><div class="detail-field-label">Email</div><div class="detail-field-value">' + esc(me.email) + '</div></div><div><div class="detail-field-label">Username</div><div class="detail-field-value">' + esc(me.username || '–') + '</div></div><div><div class="detail-field-label">Role</div><div class="detail-field-value">' + esc(roleLabel(me)) + '</div></div><div><div class="detail-field-label">Authenticator</div><div class="detail-field-value">' + (me.mfaEnabled ? 'On' : me.mfaRequired ? 'Required' : 'Not needed for your access') + '</div></div></div></section>' +
      '<section class="card"><div class="card-header"><h2 class="card-title">Change password</h2></div><form id="pw-form" novalidate><p class="form-error alert alert--error" hidden></p><div class="form-group"><label>Current password</label><input class="form-control" type="password" name="current" autocomplete="current-password"></div><div class="form-group"><label>New password</label><input class="form-control" type="password" name="password" autocomplete="new-password" minlength="10"></div><div class="form-group"><label>Type it again</label><input class="form-control" type="password" name="password2" autocomplete="new-password"></div><button class="btn btn--primary">Change password</button><p class="card-sub">Other devices are signed out when you change it.</p></form></section></div>';
    $('#pw-form').addEventListener('submit', function (e) {
      e.preventDefault(); var f = e.target, er = $('.form-error', f); er.hidden = true;
      if (f.password.value !== f.password2.value) { er.textContent = 'The two new passwords are not the same.'; er.hidden = false; return; }
      api('changeMyPassword', { current: f.current.value, password: f.password.value }).then(function () { f.reset(); toast('Password changed'); }).catch(function (x) { er.textContent = x.message; er.hidden = false; });
    });
    return Promise.resolve();
  }
  function roleLabel(me) { if (me.role === 'SUPER_ADMIN') return 'Owner'; return (me.jobTitle ? me.jobTitle + ' · ' : '') + (me.profiles || []).join(', '); }

  /* ---------------- search ---------------- */
  var ROUTE_OF = {};
  function wireSearch() {
    var inp = $('#ops-search'), box = $('#search-results'), timer;
    inp.addEventListener('input', function () {
      clearTimeout(timer); var q = inp.value.trim();
      if (q.length < 2) { box.hidden = true; return; }
      timer = setTimeout(function () {
        api('search', { q: q }).then(function (d) {
          box.innerHTML = d.results.length ? d.results.map(function (r) { return '<a href="#/' + (ROUTE_OF[r.entity] || r.entity) + '/' + encodeURIComponent(r.id) + '"><span class="tag">' + esc(LABEL[r.entity]) + '</span><b>' + esc(r.title) + '</b><small>' + esc(r.id) + (r.sub ? ' · ' + esc(r.sub) : '') + '</small></a>'; }).join('') : '<p class="text-muted">No matches.</p>';
          box.hidden = false;
        }).catch(function () { });
      }, 250);
    });
    box.addEventListener('click', function () { box.hidden = true; inp.value = ''; });
    document.addEventListener('click', function (e) { if (!e.target.closest('.top-search')) box.hidden = true; });
    inp.addEventListener('keydown', function (e) { if (e.key === 'Escape') { box.hidden = true; inp.blur(); } if (e.key === 'Enter') { var a = $('a', box); if (a) { a.click(); location.hash = a.getAttribute('href'); } } });
  }

  /* ---------------- router ---------------- */
  var ROUTES = {
    dashboard: [dashboard, 'dashboard.view'], month: [monthPage, 'money.view'], reports: [reportsPage, 'reports.view'],
    import: [importPage, 'imports.run'], map: [mapPage, 'money.view'], transactions: [transactionsPage, 'money.view'], expenses: [expensesPage, 'money.view'], moneydate: [moneyDatePage, 'money.view'], calculator: [calculatorPage, 'goals.view'], budget: [budgetPage, 'money.view'], reconcile: [reconcilePage, 'money.view'], insights: [insightsPage, 'money.view'],
    accounts: ['accounts', 'money.view'], categories: ['categories', 'money.view'], rules: ['rules', 'money.view'], imports: ['imports', 'money.view'],
    plan: [planPage, 'goals.view'], goals: [goalsPage, 'goals.view'], tasks: [tasksPage, 'goals.view'], reviews: [reviewsPage, 'goals.view'], review: [reviewPage, 'goals.view'],
    team: [teamPage, 'users.view'], calendar: [calendarPage, 'dashboard.view'], activity: [activityPage, 'audit.view'], settings: [settingsPage, 'settings.view'], account: [accountPage, null],
  };
  var INTRO = {
    accounts: 'Every account you want to track: cheque, cards, loans, savings, investments and stokvel. Owed amounts are minus amounts.',
    categories: 'How your money is grouped. "How it counts" decides whether a category is income, spending, saving, a debt repayment, or a transfer that is never counted.',
    rules: 'Words to look for in statement descriptions. New statements are sorted with these; the longest match wins, and a higher priority beats length.',
    imports: 'Every statement file imported. Undo one to remove its transactions.',
  };
  ROUTE_OF = { checkIns: 'goals', balances: 'accounts', budgets: 'budget', reconciliations: 'reconcile' };
  function go(h) { if (location.hash === h) rerender(); else location.hash = h; }
  function rerender() { route(true); }
  function route(keepQuery) {
    var raw = (location.hash || '#/dashboard').replace(/^#\/?/, ''), qs = '';
    var qi = raw.indexOf('?'); if (qi !== -1) { qs = raw.slice(qi + 1); raw = raw.slice(0, qi); }
    if (keepQuery !== true || qs) { S.query = null; if (qs) { S.query = {}; qs.split('&').forEach(function (kv) { var p = kv.split('='); if (p[0]) S.query[decodeURIComponent(p[0])] = decodeURIComponent(p[1] || ''); }); } }
    var parts = raw.split('/').map(decodeURIComponent);
    var name = parts[0] || 'dashboard', id = parts[1];
    var r = ROUTES[name];
    if (!r || (r[1] && !can(r[1]))) { var first = NAV.reduce(function (a, g) { return a.concat(g.items); }, []).find(function (i) { return can(i[3]); }); if (name !== (first && first[0])) { location.hash = '#/' + (first ? first[0] : 'account'); return; } }
    setActive(name === 'review' ? 'reviews' : name === 'imports' ? 'import' : name);
    document.body.classList.remove('side-open');
    var fresh = view.cloneNode(false); view.parentNode.replaceChild(fresh, view); view = fresh; // drop old listeners
    view.innerHTML = name === 'dashboard' || !name
      ? '<div class="skel"><div class="skel-line w40"></div><div class="skel-line w60"></div><div class="skel-grid"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="skel-row"><i></i><i></i></div></div>'
      : '<div class="skel"><div class="skel-line w30"></div><div class="skel-line w50"></div><div class="skel-table"><i></i><i></i><i></i><i></i><i></i><i></i></div></div>';
    var p = id && ENTITY_ROUTE[name] ? detailPage(ENTITY_ROUTE[name], id) : typeof r[0] === 'function' ? r[0](id) : listPage(r[0], { intro: INTRO[r[0]], canNew: r[0] !== 'imports' });
    Promise.resolve(p).then(function () { view.focus({ preventScroll: true }); if (keepQuery !== true) window.scrollTo(0, 0); }).catch(function (e) { view.innerHTML = /Unknown action/.test(e.message || '') ? '<div class="empty">' + ic('info') + '<h2>Your Google backend needs an update</h2><p>This page is newer than the code in your Apps Script (it is on version ' + esc(S.backendVersion || 'unknown') + '). In Apps Script paste the latest LifeLedger-Backend.gs, then Deploy → Manage deployments → pencil → Version: New version → Deploy. The link stays the same; then reload this page.</p><a class="btn btn--ghost btn--sm" href="#/dashboard">Back to the dashboard</a></div>' : '<div class="empty">' + ic('info') + '<p>' + esc(e.message || 'Could not load this page.') + '</p><a class="btn btn--ghost btn--sm" href="#/dashboard">Back to the dashboard</a></div>'; });
  }
  var ENTITY_ROUTE = { accounts: 'accounts', transactions: 'transactions', categories: 'categories', rules: 'rules', imports: 'imports', goals: 'goals', tasks: 'tasks', reviews: 'reviews' };

  /* ---------------- start ---------------- */
  S.listState = {};
  document.addEventListener('click', function (e) {
    var tr = e.target.closest('tr[data-href]');
    if (tr && !e.target.closest('a,button,select,input,label')) location.hash = tr.getAttribute('data-href');
  });
  document.addEventListener('keydown', function (e) { var tr = e.target.closest && e.target.closest('tr[data-href]'); if (tr && e.key === 'Enter' && !e.target.closest('select,input')) location.hash = tr.getAttribute('data-href'); });
  $('#side-toggle').addEventListener('click', function () { document.body.classList.toggle('side-open'); });
  $('#side-scrim').addEventListener('click', function () { document.body.classList.remove('side-open'); });

  var signedIn = A.token() ? Promise.resolve() : null;
  if (!signedIn) { location.href = BASE + '/portal/login/?next=' + encodeURIComponent(location.hash || ''); return; }
  signedIn.then(function () {
    return api('boot').then(function (b) { S.bootDash = b.dashboard; S.backendVersion = b.version || '1.0.0'; return [b.me, b.settings]; }, function () { S.backendVersion = 'old'; return Promise.all([api('me'), api('settings')]); });
  }).then(function (res) {
    S.me = res[0]; S.settings = res[1]; S.lists = res[1].lists; if (S.bootDash) setTimeout(function () { sideMonth(S.bootDash ? S.bootDash.thisMonth : null); }, 0);
    (S.me.staff || []).forEach(function (u) { S.names[u.email] = u.name; });
    if (!S.me.isStaff) { view.innerHTML = '<div class="empty"><p>This account has no access to Life Ledger.</p></div>'; return; }
    $('#ops-name').textContent = S.me.name || S.me.email; $('#ops-role').textContent = 'Owner';
    $('#ops-avatar').textContent = initials(S.me.name || S.me.email);
    if (A.demo) {
      $$('[data-demo-note]').forEach(function (n) { n.hidden = false; });
      var ban = document.createElement('div'); ban.className = 'showcase-bar';
      ban.innerHTML = '<span class="showcase-tag">Demo</span><span class="showcase-text"><b>Life Ledger</b> · Every account, amount and goal here is invented sample data. It is yours alone: no other accounts.</span>' +
        '<span class="showcase-acts"><a class="btn btn--sm btn--white" href="' + BASE + '/portal/login/?logout=1">Sign out</a></span>';
      var content = $('.app-content'); content.insertBefore(ban, content.firstChild);
    }
    var NEED = '1.0.0', cmp = function (a, b) { a = String(a).split('.').map(Number); b = b.split('.').map(Number); for (var i = 0; i < 3; i++) { if ((a[i] || 0) !== (b[i] || 0)) return (a[i] || 0) - (b[i] || 0); } return 0; };
    if (!A.demo && (S.backendVersion === 'old' || cmp(S.backendVersion, NEED) < 0) && can('settings.manage')) {
      var warn = document.createElement('div'); warn.className = 'backend-warn';
      warn.innerHTML = ic('info') + '<span><b>The backend needs updating.</b> In Apps Script: paste the latest LifeLedger-Backend.gs, Save, then Deploy, Manage deployments, Edit (pencil), Version: New version, Deploy.</span>';
      var ct = $('.app-content'); ct.insertBefore(warn, ct.firstChild);
    }
    drawNav(); wireSearch(); setupBell(); setupVoice(); maybeTour();
    if (can('money.view')) api('counts').then(function (c) { setCount('map', c.map); }, function () { /* older backend */ });
    $$('[data-start-tour]').forEach(function (b) { b.addEventListener('click', function (e) { e.preventDefault(); startTour(); }); });
    window.addEventListener('hashchange', function () { route(); });
    route();
  }).catch(function (e) { if (e.code !== 'auth') view.innerHTML = '<div class="empty"><p>' + esc(e.message) + '</p><a class="btn btn--primary btn--sm" href="' + BASE + '/portal/login/">Sign in again</a></div>'; });
})();
