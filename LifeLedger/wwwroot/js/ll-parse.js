/* Life Ledger: turns what you say (or type) into goals and tasks, without AI and without sending your words anywhere.
   "I want to save R30 000 for an emergency fund by June, and remind me to move R2 000 every payday.
    Also run 10 km by end of the year and gym every Monday."
   → goal: Save R30 000 for an emergency fund (Finance, save an amount, due 30 June)
   → task: Move R2 000 (monthly) …
   The result is only a suggestion: the app shows "Did you mean…?" and nothing is saved until you say yes. */
(function (root) {
  'use strict';
  var MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
  var DAYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  var UNITS = { zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90, a: 1 };
  var AREA_WORDS = [
    ['Finance', /\b(save|saving|savings|money|rand|budget|debt|loan|credit|card|pay off|invest|investment|satrix|stokvel|emergency fund|spend|spending|expenses?|bond|deposit|retire|tfsa|easyequities|salary|income|net worth)\b|\br\s?\d/],
    ['Health & fitness', /\b(run|running|km|kilometres?|gym|walk|walking|weight|kg|kilos?|exercise|workout|train|training|water|sleep|diet|eat|healthy|fitness|marathon|steps|doctor|health)\b/],
    ['Learning', /\b(study|studies|studying|course|courses|exam|exams|read|reading|books?|learn|learning|certificate|certification|cfa|degree|dissertation|thesis|module|modules|chapter|unisa|masters?|phd|class)\b/],
    ['Business (M-Tech)', /\b(client|clients|business|m-?tech|website|websites|proposal|proposals|sales|invoice|invoices|company|startup|randsmart|opportunity hub|customers?|revenue)\b/],
    ['Career', /\b(job|career|promotion|cv|interview|work|boss|manager|salary increase|raise|linkedin)\b/],
    ['Faith & spirit', /\b(pray|prayer|church|bible|god|fast|fasting|worship|devotion|tithe|spiritual|faith)\b/],
    ['Family & relationships', /\b(family|mom|mother|dad|father|sister|brother|wife|girlfriend|partner|kids|children|friends?|visit|call home)\b/],
    ['Home & lifestyle', /\b(house|home|car|clean|cleaning|move|apartment|furniture|holiday|travel|trip)\b/],
    ['Giving & community', /\b(give|giving|donate|charity|volunteer|mentor|tutor|community)\b/],
  ];
  function pad(n) { return ('0' + n).slice(-2); }
  function ymd(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function endOfMonth(y, m) { return new Date(y, m + 1, 0); }

  /** "thirty thousand" → 30000, "two and a half thousand" → 2500 (simple cases; speech usually gives digits already). */
  function wordsToNumbers(t) {
    return t.replace(/\b((?:(?:zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|million|and|a)[\s-]+)*(?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|million))\b/g, function (m) {
      var words = m.split(/[\s-]+/).filter(function (w) { return w !== 'and'; });
      if (words.length === 1 && words[0] === 'a') return m;
      var total = 0, cur = 0, any = false;
      words.forEach(function (w) {
        if (w in UNITS) { cur += UNITS[w]; any = true; }
        else if (w === 'hundred') { cur = (cur || 1) * 100; any = true; }
        else if (w === 'thousand') { total += (cur || 1) * 1000; cur = 0; any = true; }
        else if (w === 'million') { total += (cur || 1) * 1000000; cur = 0; any = true; }
      });
      return any ? String(total + cur) : m;
    });
  }
  /** Amount in rand from "R30 000", "R 30,000", "30k", "R2.5k", "30 000 rand". */
  function amountIn(t) {
    var m = t.match(/\br\s?(\d[\d\s,]*(?:\.\d+)?)\s*(k|thousand|m|million)?\b/) || t.match(/\b(\d[\d\s,]*(?:\.\d+)?)\s*(k|thousand)?\s*(?:rand|zar)\b/) || t.match(/\b(\d+(?:\.\d+)?)\s*(k)\b/);
    if (!m) return null;
    var n = Number(String(m[1]).replace(/[\s,]/g, ''));
    if (m[2] === 'k' || m[2] === 'thousand') n *= 1000; if (m[2] === 'm' || m[2] === 'million') n *= 1000000;
    return isFinite(n) && n > 0 ? Math.round(n * 100) / 100 : null;
  }
  function nextWeekday(now, dow) { var d = new Date(now.getFullYear(), now.getMonth(), now.getDate()); var add = (dow - d.getDay() + 7) % 7 || 7; d.setDate(d.getDate() + add); return d; }

  /** Finish-by date for a goal. */
  function dueIn(t, now) {
    var y = now.getFullYear(), m;
    if ((m = t.match(/\b(?:by|before|in|until|end of)\s+(?:the\s+end\s+of\s+|end\s+of\s+)?(january|february|march|april|may|june|july|august|september|october|november|december)(?:\s+(\d{4}))?\b/))) {
      var mi = MONTHS.indexOf(m[1]), yy = m[2] ? Number(m[2]) : (mi < now.getMonth() || (mi === now.getMonth() && now.getDate() > 20) ? y + 1 : y);
      return ymd(endOfMonth(yy, mi));
    }
    if (/\b(?:by|before)?\s*(?:the\s+)?end of (?:the |this )?month\b|\bthis month\b/.test(t)) return ymd(endOfMonth(y, now.getMonth()));
    if (/\bnext month\b/.test(t)) return ymd(endOfMonth(y, now.getMonth() + 1));
    if (/\b(?:end of )?(?:the |this )?quarter\b/.test(t)) return ymd(endOfMonth(y, Math.floor(now.getMonth() / 3) * 3 + 2));
    if ((m = t.match(/\bin (\d+) (week|weeks|month|months|year|years)\b/))) { var d = new Date(now); if (/week/.test(m[2])) d.setDate(d.getDate() + 7 * Number(m[1])); else if (/month/.test(m[2])) d.setMonth(d.getMonth() + Number(m[1])); else d.setFullYear(d.getFullYear() + Number(m[1])); return ymd(d); }
    if ((m = t.match(/\b(?:by|in|before|end of)\s+(20\d\d)\b/))) return m[1] + '-12-31';
    if (/\bnext year\b/.test(t)) return (y + 1) + '-12-31';
    if (/\b(?:this year|end of the year|end of year|year end|by december)\b/.test(t)) return (now.getMonth() === 11 ? y + 1 : y) + '-12-31';
    return '';
  }
  /** When a task happens, and how often. */
  function whenIn(t, now) {
    var repeat = 'Never', due = '', m;
    if (/\b(every ?day|daily|each day|every morning|every evening|every night|each morning|each night)\b/.test(t)) repeat = 'Daily';
    else if ((m = t.match(/\bevery (sunday|monday|tuesday|wednesday|thursday|friday|saturday)\b/))) { repeat = 'Weekly'; due = ymd(nextWeekday(now, DAYS.indexOf(m[1]))); }
    else if (/\b(every week|weekly|each week|once a week)\b/.test(t)) repeat = 'Weekly';
    else if (/\b(every month|monthly|each month|once a month|every payday|on payday|month end)\b/.test(t)) repeat = 'Monthly';
    else if (/\b(every quarter|quarterly)\b/.test(t)) repeat = 'Quarterly';
    else if (/\b(every year|yearly|annually)\b/.test(t)) repeat = 'Yearly';
    if (!due) {
      if (/\btoday\b|\btonight\b/.test(t)) due = ymd(now);
      else if (/\btomorrow\b/.test(t)) { var d = new Date(now); d.setDate(d.getDate() + 1); due = ymd(d); }
      else if ((m = t.match(/\b(?:on |this |next )?(sunday|monday|tuesday|wednesday|thursday|friday|saturday)\b/))) due = ymd(nextWeekday(now, DAYS.indexOf(m[1])));
      else if (/\bthis weekend\b/.test(t)) due = ymd(nextWeekday(now, 6));
      else if (/\bnext week\b/.test(t)) { var w = new Date(now); w.setDate(w.getDate() + 7); due = ymd(w); }
      else if (repeat !== 'Never') due = ymd(now);
    }
    return { repeat: repeat, due: due };
  }
  function areaOf(t) { for (var i = 0; i < AREA_WORDS.length; i++) if (AREA_WORDS[i][1].test(t)) return AREA_WORDS[i][0]; return 'Personal growth'; }
  function findByName(t, list) {
    var best = null, score = 0;
    (list || []).forEach(function (x) {
      var words = String(x.name).toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(function (w) { return w.length > 2 && ['the', 'and', 'card', 'account', 'bank', 'sample'].indexOf(w) === -1; });
      var s = words.filter(function (w) { return t.indexOf(w) !== -1; }).length;
      if (String(x.name).toLowerCase().length > 2 && t.indexOf(String(x.name).toLowerCase()) !== -1) s += 3;
      if (s > score) { score = s; best = x; }
    });
    return best;
  }
  function cleanTitle(c) {
    var s = c.replace(/\b(okay|ok|um+|uh+|so|basically|please|like|you know|actually|just|also|then|and then)\b[, ]*/g, ' ')
      .replace(/^(?:\s*(?:i\s+(?:want|would like|wanna|need|have|plan|hope|aim)\s+to|i'd like to|i will|i'll|i must|i should|let me|let's|my (?:goal|plan|target) (?:is|for (?:next|this) year is) to|my (?:goal|plan|target) is|set (?:a|another) goal (?:to|for)|add (?:a )?(?:task|goal)(?: to)?|remind me to|remember to|the goal is to|goal:?|task:?|i want|i need)\s+)+/, '')
      .replace(/\b(?:by|before|until|in)\s+(?:the\s+)?(?:end\s+of\s+)?(?:(?:january|february|march|april|may|june|july|august|september|october|november|december)(?:\s+\d{4})?|this year|next year|the year|year end|this month|next month|the month|the quarter|this quarter|\d+ (?:weeks?|months?|years?)|20\d\d)\b/g, '')
      .replace(/\b(?:every ?day|daily|each day|every (?:morning|evening|night|week|month|quarter|year|payday)|weekly|monthly|quarterly|yearly|annually|once a (?:week|month)|on payday|every (?:sunday|monday|tuesday|wednesday|thursday|friday|saturday)|(?:on |this |next )?(?:sunday|monday|tuesday|wednesday|thursday|friday|saturday)|today|tonight|tomorrow|this weekend|next week)\b/g, '')
      .replace(/\s+/g, ' ').replace(/^[\s,.-]+|[\s,.-]+$/g, '').trim();
    s = s.replace(/\br\s?(\d)/g, 'R$1').replace(/\bkm\b/g, 'km');
    return s ? s.charAt(0).toUpperCase() + s.slice(1) : '';
  }
  /** Spoken filler out, meaning kept: greetings, um/uh, "you know", "I think", "can you", repeated words, cut-off words. */
  function tidy(t) {
    return String(t || '')
      .replace(/\b(\w{1,12})-\s+(?=\w)/g, ' ')                                   // "sa- save" (cut-off word)
      .replace(/\b(\w+(?:\s+\w+){0,2})(?:[\s,.]+\1\b)+/g, '$1')                   // "i i want", "i want i want", "to the to the"
      .replace(/(^|[.!?;\n,]\s*)(?:(?:hi|hello|hey|hie|morning|good (?:morning|afternoon|evening|day))(?:\s+(?:there|claude|life ledger|ledger|app))?)\b[\s,!.]*/g, '$1')
      .replace(/\b(?:u+m+|u+h+m*|e+r+m*|hm+|ah+|eh+|mm+)\b[\s,.]*/g, ' ')
      .replace(/,?\s*\b(?:you know|i mean|kind of|sort of|basically|literally|actually|you see|let me see|let me think|how can i put it|what do you call it|or something(?: like that)?|or whatever|and stuff)\b\s*,?/g, ' ')
      .replace(/,\s*like\s*,/g, ' ').replace(/\blike\s+(?=(?:um|uh|you know)\b)/g, ' ')
      .replace(/(^|[.!?;\n]\s*|,\s*|\b(?:and|also|then)\s+)(?:(?:so|okay|ok|alright|right|well|now|yeah|yes|no wait|anyway|anyways)\b[\s,]*)+/g, '$1')
      .replace(/\b(?:i think|i guess|i feel like|i believe|i was thinking(?: that)?|i suppose)\s+(?:that\s+)?/g, '')
      .replace(/\b(?:can you|could you|would you|will you|i want you to|i would like you to|i'd like you to|i need you to|please|kindly|help me to|help me)\s+/g, '')
      .replace(/\s+([,.!?])/g, '$1').replace(/([,.!?]){2,}/g, '$1').replace(/\s+/g, ' ').trim();
  }
  var REASON = /\s(?:because|cause|'cause|so that|so i can|so i could|so we can|since|as i|as it|which|that way|in order to|to make sure|but|otherwise|for example|for instance|especially|considering)\s/;
  var STOP_END = /\s+(?:and|or|to|the|a|an|for|of|on|in|at|with|my|by|from|that|this|is|be|it|so|but|then|i|we)$/;
  /** A short subject line from a clause, like the subject of an email. */
  function subject(title) {
    var s = ' ' + title + ' ', r = s.search(REASON); if (r > 0) s = s.slice(0, r);
    var c = s.indexOf(','); if (c > 0 && s.slice(0, c).trim().split(' ').length >= 3) s = s.slice(0, c);
    var w = s.trim().split(/\s+/); if (w.length > 8) w = w.slice(0, 8);
    s = w.join(' '); while (STOP_END.test(s)) s = s.replace(STOP_END, '');
    s = s.replace(/[\s,.;:-]+$/, '');
    return s ? s.charAt(0).toUpperCase() + s.slice(1) : '';
  }
  function sentence(c) { var s = c.replace(PREAMBLE, '').replace(/\s+/g, ' ').replace(/^[\s,.-]+|[\s,-]+$/g, '').replace(/\br\s?(\d)/g, 'R$1').replace(/\bi\b/g, 'I').replace(/\bi'(m|ll|d|ve)\b/g, "I'$1").replace(new RegExp('\\b(' + MONTHS.concat(DAYS).join('|') + ')\\b', 'g'), function (w) { return w.charAt(0).toUpperCase() + w.slice(1); }); if (!s) return ''; s = s.charAt(0).toUpperCase() + s.slice(1); return /[.!?]$/.test(s) ? s : s + '.'; }
  function reasonOf(c) { var m = (' ' + c + ' ').match(/\s(?:because|cause|'cause|so that|so i can|so i could|in order to)\s+(.+)$/); return m ? sentence(m[1].trim()) : ''; }
  /** A clause that only explains the one before it ("he said he needs it early") is added to that one's description. */
  var FOLLOW_ON = /^(?:he|she|it|they|this|that|these|those|because|cause|since|which|as|but|there|the reason|we|so that|otherwise|also because|for example|for instance|it's|that's|he's|she's|they're)\b/;
  var INTENT = /\b(?:i want|i need|i'd like|i would like|i will|i'll|i must|i should|remind me|remember to|my goal|my target|add a task|set a goal|every (?:day|week|month|morning|evening|night|payday|sunday|monday|tuesday|wednesday|thursday|friday|saturday))\b/;
  var PREAMBLE = /^(?:\s*(?:i\s+(?:want|would like|wanna|need|have|plan|hope|aim)\s+to|i'd like to|i will|i'll|i must|i should|let me|let's|my (?:goal|plan|target) is to|my (?:goal|plan|target) is|set (?:a|another) goal (?:to|for)|add (?:a )?(?:task|goal)(?: to)?|remind me to|remember to|the goal is to)\s+)+/;

  function splitClauses(text) {
    return text.replace(/\s+/g, ' ')
      .split(/[.!?;\n]+|,?\s+(?:and then|also|another (?:one|goal|thing) is|next(?: one)?,|plus|secondly|thirdly|lastly|finally|number (?:one|two|three|four|five))\s+|,?\s+and\s+(?=(?:i |i'll |i'd |remind |my |to |also |set |add |every |each |gym|run|read|pray|study|call|save|pay|go |pass|get|finish|buy|start|learn|lose|drink|walk|visit|launch|open|clear|spend|cut|build|write|complete|apply|book))/)
      .map(function (s) { return (s || '').trim(); }).filter(function (s) { return s.split(' ').length >= 2; });
  }

  /** Main entry: text → [{ type: 'goal'|'task', title, area, kind, target, unit, due, repeat, accountId, categoryId, goalRef, said }]. */
  function parse(text, ctx) {
    ctx = ctx || {}; var now = ctx.now || new Date();
    var t0 = tidy(wordsToNumbers(String(text || '').toLowerCase().replace(/[“”"]/g, '').replace(/(\d),(\d{3})/g, '$1$2')));
    var out = [], lastGoal = -1;
    splitClauses(t0).forEach(function (c) {
      var said = c, t = ' ' + c + ' ';
      if (out.length && FOLLOW_ON.test(c) && !INTENT.test(t)) { var prev = out[out.length - 1]; prev.description = (prev.description ? prev.description + ' ' : sentence(prev.said) + ' ') + sentence(c); if (!prev.why) prev.why = reasonOf(c) || (/^(?:because|cause|since|so that)\b/.test(c) ? sentence(c.replace(/^(?:because|cause|since|so that)\s+/, '')) : ''); return; }
      var w = whenIn(t, now), isTask = /\bremind me\b|\bremember to\b|\b(?:add|set) (?:a )?task\b/.test(t) || w.repeat !== 'Never' || (/\b(today|tonight|tomorrow|this weekend|next week)\b|\b(?:on|this|next) (sunday|monday|tuesday|wednesday|thursday|friday|saturday)\b/.test(t) && !/\bby\b/.test(t));
      if (/\b(?:my )?(?:goal|target|aim|plan)\b|\bi want\b|\bby (?:the )?end\b|\bby (?:january|february|march|april|may|june|july|august|september|october|november|december)\b/.test(t) && !/\bremind me\b/.test(t) && w.repeat === 'Never') isTask = false;
      var full = cleanTitle(c), item = { said: said, area: areaOf(t), title: subject(full) };
      if (!item.title) return;
      var desc = sentence(c);
      if (full.split(' ').length > item.title.split(' ').length + 1) item.description = desc;
      item.why = reasonOf(c);
      if (isTask) {
        item.type = 'task'; item.due = w.due; item.repeat = w.repeat;
        if (lastGoal !== -1 && (out[lastGoal].area === item.area || /\b(it|this|that goal|for it)\b/.test(t))) item.goalRef = lastGoal;
      } else {
        item.type = 'goal'; item.due = dueIn(t, now); item.kind = 'tasks';
        var amt = amountIn(t), m;
        if (/\b(pay off|pay back|clear|settle|get rid of|finish paying)\b/.test(t)) {
          item.kind = 'debt'; var acc = findByName(t, (ctx.accounts || []).filter(function (a) { return (ctx.debtKinds || []).indexOf(a.type) !== -1; })); if (acc) item.accountId = acc.id;
        } else if (/\b(spend less|spend at most|spend no more|no more than|cut (?:down|back)?|reduce|limit|under)\b/.test(t) && amt) {
          item.kind = 'limit'; item.target = amt; var cat = findByName(t, (ctx.categories || []).filter(function (x) { return x.kind === 'Expense'; })); if (cat) item.categoryId = cat.id;
        } else if (/\b(save|saving|put away|emergency fund|build (?:up )?(?:a|an|my) .*fund|invest)\b/.test(t) && amt) {
          item.kind = 'save'; item.target = amt; var sa = findByName(t, (ctx.accounts || []).filter(function (a) { return (ctx.debtKinds || []).indexOf(a.type) === -1; })); if (sa) item.accountId = sa.id;
        } else if ((m = t.match(/\b(\d+(?:\.\d+)?)\s*(km|kilometres?|kilometers?|books?|clients?|kg|kilos?|hours?|modules?|courses?|customers?|websites?|pages?|marathons?|certificates?|subscribers?|followers?)\b/))) {
          item.kind = 'number'; item.target = Number(m[1]); item.unit = m[2].replace(/kilomet(re|er)s?/, 'km').replace(/kilos?/, 'kg');
        } else if (/\b(get|pass|finish|complete|buy|open|launch|register|apply|start)\b/.test(t) && !/\bevery\b/.test(t)) item.kind = /\b(pass|finish|complete|launch|register|apply|buy|open)\b/.test(t) && item.title.split(' ').length <= 6 ? 'once' : 'tasks';
        if (!item.due) item.due = (now.getMonth() === 11 ? now.getFullYear() + 1 : now.getFullYear()) + '-12-31';
        out.push(item); lastGoal = out.length - 1; return;
      }
      out.push(item);
    });
    return out;
  }
  var api = { parse: parse, tidy: tidy, subject: subject, amountIn: amountIn, dueIn: dueIn, whenIn: whenIn, wordsToNumbers: wordsToNumbers, splitClauses: splitClauses };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.LLParse = api;
})(this);
