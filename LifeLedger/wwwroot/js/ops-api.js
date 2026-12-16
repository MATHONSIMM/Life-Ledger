/* Life Ledger: connection to the backend.
   With Site:ApiUrl set (data-api-url on <body>) every call goes to the your Google Apps Script web app.
   Without it, the same backend code runs in this browser (js/demo-backend.js) with invented sample data. */
(function () {
  'use strict';
  var root = document.documentElement;
  var BASE = root.getAttribute('data-base') || '';
  var API = (document.body && document.body.getAttribute('data-api-url')) || '';
  var KEY = API ? 'll-session' : 'll-demo-session';
  var demoLoading = null;

  function loadDemo() {
    if (window.LifeLedgerDemo) return Promise.resolve();
    if (!demoLoading) demoLoading = new Promise(function (res, rej) {
      var s = document.createElement('script'); s.src = BASE + '/js/demo-backend.js?v=1'; s.onload = res; s.onerror = function () { rej(new Error('demo')); }; document.head.appendChild(s);
    });
    return demoLoading;
  }

  function ApiError(message, code) { this.message = message; this.code = code || 'error'; }
  ApiError.prototype = Object.create(Error.prototype);

  function call(action, payload) {
    var body = Object.assign({}, payload || {}, { action: action });
    var t = token(); if (t && !body.token) body.token = t;
    var p;
    if (!API) {
      p = loadDemo().then(function () { return new Promise(function (r) { setTimeout(function () { r(window.LifeLedgerDemo.call(action, body)); }, 0); }); });
    } else {
      p = fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body), redirect: 'follow' })
        .catch(function () { throw new ApiError("We couldn't reach the server. Check your connection and try again.", 'network'); })
        .then(function (r) { return r.json().catch(function () { throw new ApiError('The server sent an unexpected reply. Please try again.', 'bad_response'); }); });
    }
    return p.then(function (data) {
      if (!data || !data.ok) {
        var err = new ApiError((data && data.error) || 'Something went wrong.', data && data.code);
        if (err.code === 'auth' && action !== 'signIn' && action !== 'submitRegistration' && action !== 'publicLists') { clear(); if (!/\/portal\/login/.test(location.pathname) && /\/portal/.test(location.pathname)) location.href = BASE + '/portal/login/?next=' + encodeURIComponent(location.hash || ''); }
        throw err;
      }
      return data.data;
    });
  }

  function token() { try { return sessionStorage.getItem(KEY) || localStorage.getItem(KEY) || ''; } catch (e) { return ''; } }
  function save(t, remember) { try { (remember ? localStorage : sessionStorage).setItem(KEY, t); } catch (e) { } }
  function clear() { try { sessionStorage.removeItem(KEY); localStorage.removeItem(KEY); } catch (e) { } }

  window.OpsApi = { call: call, token: token, save: save, clear: clear, demo: !API, base: BASE, loadDemo: loadDemo,
    resetDemo: function () { return loadDemo().then(function () { window.LifeLedgerDemo.reset(); clear(); }); } };
})();
