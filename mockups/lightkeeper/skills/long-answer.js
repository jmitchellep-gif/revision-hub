/* Long-answer practice: one question at a time (#<part id>). John's flow, 28 Dec: start with the idea only -> revise first if they like -> first draft ->
   walk through the mark scheme -> mark two exemplars (then more if they like) and see how our marking compares -> the perfect answer -> improve the draft -> mark the final answer (29 Dec).
   Words, marks and reasons come from long-answers-data.js (tools/topic/make-long-answers.py); none are written here.
   Saved after every change, so a student can stop anywhere and carry on:
     lk-long-answers  {"<part>" or "<part>@<who>": {step, n, first, now, paper, blurt, ticks: {A: [1, 9], me: [..]}, seen: {A: 1}, past: [{got, of, t}]}}
   The final mark also adds one row to lk-skills-results, kind "Long answer". It shows as practice and never moves the star (docs/hub.md, "Long-answer practice"). */
(function () {
  'use strict';
  var FIRST = 2;   // how many answers everyone marks before the choice to mark another. 4 = all of them, with no choice.
  var Qs = window.COSMOS_LONG, main = document.getElementById('main'), KEY = 'lk-long-answers';
  var WHO = (location.search.match(/[?&]who=(\w+)/) || [])[1], Q = Qs.filter(function (q) { return q.id === location.hash.slice(1); })[0] || Qs[0], MUST = Math.min(FIRST, Q.answers.length);
  var ID = Q.id + (WHO ? '@' + WHO : ''), pane = 'a', keyOpen = false, since = 0;
  var S = load(KEY, {})[ID] || fresh([]);
  if (WHO) { document.getElementById('back').href = 'index.html?who=' + WHO + '#star/K12'; document.getElementById('home').href += '?as=' + WHO; }

  function fresh(past) { return { step: 'start', n: 0, first: '', now: '', paper: false, blurt: '', ticks: {}, seen: {}, past: past }; }
  function load(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function save() { try { var all = load(KEY, {}); all[ID] = S; localStorage.setItem(KEY, JSON.stringify(all)); } catch (e) {} }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function rich(t) { return esc(t).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/\+\+(.+?)\+\+/g, '<u class="msu">$1</u>').replace(/'/g, '’').replace(/&#34;([^&]*)&#34;/g, '“$1”'); }
  function $(s) { return main.querySelector(s); }
  function all(s) { return [].slice.call(main.querySelectorAll(s)); }
  var TICK = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg>', CROSS = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  var CHEV = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>', openP = 0;   // openP: the point that is open in the scheme
  var NOS = Object.keys(Q.points).map(Number), MARK = /\{(x?)(\d+):([^{}]*)\}/g;

  /* ---- marks ---- */
  function total(yes, penalty) {   // the same sum as make-long-answers.py: shared limits first, then the question's own
    var score = 0, left = yes.length;
    Q.caps.forEach(function (c) { var n = yes.filter(function (y) { return c[0].indexOf(y) >= 0; }).length; score += Math.min(n, c[1]); left -= n; });
    return Math.max(0, Math.min(score + left, Q.of) - (penalty || 0));
  }
  function ours(a) { var y = {}; a.text.join('\n').replace(MARK, function (m, x, n) { if (!x) y[n] = 1; }); return Object.keys(y).map(Number); }
  function words(a, n) { var w = []; a.text.join('\n').replace(MARK, function (m, x, k, t) { if (!x && +k === n) w.push(/[ad]\.c\.$/.test(t) ? t : t.replace(/\.$/, '')); }); return w; }
  function why(a, n) { var w = a.why.filter(function (x) { return x[0].indexOf(n) >= 0; })[0]; return w ? w[1] : ''; }
  function ticks(k) { return S.ticks[k] = S.ticks[k] || []; }

  /* ---- pieces ---- */
  function lines(L, f) {   // paragraphs, and bullet points as a list
    var h = '', on = false;
    L.forEach(function (x) {
      var b = /^- /.test(x); if (b !== on) { h += b ? '<ul>' : '</ul>'; on = b; }
      if (x.trim()) h += b ? '<li>' + f(x.slice(2)) + '</li>' : '<p>' + f(x) + '</p>';
    });
    return h + (on ? '</ul>' : '');
  }
  function plain(t) { return rich(t.replace(MARK, '$3')); }
  function shown(t) {   // our marking: what earns a point is filled, a near miss has a dashed line, and both carry the point's number
    var last = {}; t.replace(MARK, function (m, x, n, w, at) { last[x + n] = at; });
    return rich(t.replace(MARK, function (m, x, n, w, at) { return '\u0001' + (x ? 'n' : 'y') + '\u0002' + w + '\u0003' + (last[x + n] === at ? n : '') + '\u0004'; }))
      .replace(/\u0001(.)\u0002([^\u0003]*)\u0003(\d*)\u0004/g, function (m, c, w, n) { 
        var k = w.lastIndexOf(' ') + 1, hl = function (x) { return x ? '<span class="hl ' + c + '">' + x + '</span>' : ''; };   // the number stays beside the last word
        return !n ? hl(w) : hl(w.slice(0, k)) + '<span class="nw">' + hl(w.slice(k)) + '<span class="no ' + c + '"><span class="sr">' + (c === 'y' ? 'earns point ' : 'doesn’t earn point ') + '</span>' + n + (c === 'y' ? TICK : CROSS) + '</span></span>'; });
  }
  function own(t) { return t.trim() ? '<div class="own">' + esc(t.trim()) + '</div>' : ''; }
  function question() {
    var stem = Q.q.slice(), fig = Q.fig ? '<img src="../topic/fig/' + Q.fig + '.webp" alt="' + esc(Q.alt) + '">' : '';
    return '<div class="q" data-check="question"><p>' + rich(stem[0]) + '</p>' + fig + lines(stem.slice(1), rich) + '<p class="src">' + esc(Q.paper) + ' <b>' + Q.of + ' marks</b></p></div>';
  }
  var KEYS = [['bold', 'your answer must make this point clearly. Using these exact words is the safest way', /\*\*/], ['(brackets)', 'you don’t need to say what’s in the brackets', /\((?!allow|ignore|condone|reject)/],
    ['/ or “or”', 'either one scores', /\w\/\w| or /], ['any six from', 'only that many of the points count', /./], ['allow, condone', 'this scores as well', /allow|condone/], ['<u class="msu">underlined</u>', 'this exact word must be there', /\+\+/], ['ignore', 'no mark, but it does no harm', /ignore/], ['reject', 'wrong: if you write it, you don’t get that mark', /reject/]];
  var NOTE = / \(((?:allow|condone|ignore|reject)[^()]*)\)$/;
  /** Our note on one point (WALK> in the source file says which kinds there are). A point without a note doesn't open. */
  function note(w) {
    function two(c, name, t) { return '<div class="' + c + '"><dt>' + (c === 'y' ? TICK : CROSS) + name + '</dt><dd>“' + rich(t) + '”</dd></div>'; }
    return w.report ? '<b class="nt">From the examiners’ report</b><p>' + rich(w.report) + '</p>' : w.one ? '<b class="nt">One sentence that scores points ' + w['for'] + '</b><p>“' + rich(w.one) + '”</p>' :
      '<b class="nt">Compare two answers</b><dl>' + two('n', 'Misses this point', w.no) + two('y', 'Scores this point', w.yes) + '</dl><p>' + rich(w.why) + '</p>';
  }
  /** The mark scheme, all of it, set out as Pearson sets out its own; our point numbers and the yellow buttons sit outside its border. A click on a point with a note opens it, and closes the one before.
      k: whose ticks to show in a box beside each point; none while they are only reading it. */
  function scheme(k) {
    var t = k && ticks(k), any = /^any (\w+) from/i.exec(Q.rule);
    return '<div class="ph"><h2>Mark scheme</h2><button class="mskey-b" id="key" aria-expanded="' + keyOpen + '">How to read this</button></div><div class="keybox"' + (keyOpen ? '' : ' hidden') + '>' + keyList() + '</div>' +
      '<div class="ms' + (k ? ' tk' : '') + '"><div class="mh" aria-hidden="true"><i></i><span>Answer</span><span>Notes</span><span>Marks</span></div><ol>' +
      '<li class="ru"><i></i><span>' + (any ? 'any ' + any[1].toUpperCase() + ' from:' : rich(Q.rule)) + '</span><span></span><span>' + Q.of + '</span></li>' + NOS.map(function (n) {
        var p = Q.points[n], m = NOTE.exec(p), w = Q.walk[n], open = w && n === openP;
        var cells = '<span id="pt' + n + '">' + rich(p.replace(NOTE, '')).replace(/(\w)\/(\w)/g, '$1/<wbr>$2') + '</span><span>' + (m ? rich(m[1]) : '') + '</span><span></span>';
        return (Q.heads[n] ? '<li class="ru"><i></i><span>' + rich(Q.heads[n]) + '</span><span></span><span></span></li>' : '') + '<li class="mp' + (open ? ' open' : '') + '"><div class="mg"><b class="nn">' + n + '</b>' + (k ? '<button class="tick" data-n="' + n + '" aria-pressed="' + (t.indexOf(n) >= 0) + '" aria-labelledby="pt' + n + '">' + TICK + '</button>' : '') + '</div>' +
          (w ? '<button class="ln" data-x="' + n + '" aria-expanded="' + !!open + '">' + cells + '<i class="cv">' + CHEV + '</i></button><div class="say"' + (open ? '' : ' hidden') + '><div class="nb">' + note(w) + '</div></div>' : '<div class="ln">' + cells + '</div>') + '</li>';
      }).join('') + '</ol></div><p class="tot">Total = ' + Q.of + ' marks</p>' + (Q.after ? '<p>' + rich(Q.after) + '</p>' : '');
  }
  function keyList() {   // the marks this scheme uses, in the same words as the exam pages' key (topic-views.js MS_KEY)
    var all = Q.rule + NOS.map(function (n) { return Q.points[n]; }).join(' ');
    return '<dl>' + KEYS.filter(function (x) { return x[2].test(all); }).map(function (x) { return '<div><dt>' + (x[0] === 'bold' ? '<b>bold</b>' : x[0] === 'any six from' ? rich((/any \w+ from/i.exec(Q.rule) || [''])[0].toLowerCase()) : x[0]) + '</dt><dd>' + x[1] + '</dd></div>'; }).join('') + '</dl><a href="../topic/mark-schemes.html" target="_blank" rel="noopener" data-newtab>See the full guide<span class="sr">, opens in a new tab</span></a>';
  }
  var STEPS = ['First draft', 'Mark scheme', 'Mark answers', 'Improve your draft', 'Final mark'];
  function head() {
    var at = { revise: -1, recall: -1, check: -1, write: 0, walk: 1, mark: 2, compare: 2, perfect: 3, improve: 3, final: 4, result: 5 }[S.step];
    return '<div class="hd"><h1>' + esc(Q.idea) + '</h1>' + (at < 0 ? '' : '<ol class="steps">' + STEPS.map(function (s, i) { return '<li class="' + (i < at ? 'past' : i === at ? 'now' : '') + '"' + (i === at ? ' aria-current="step"' : '') + '><i>' + (i < at ? TICK : i + 1) + '</i><span>' + s + '</span></li>'; }).join('') + '</ol>') + (S.step === 'result' ? '' : '<button class="btn stop" id="leave">Leave</button>') + '</div>';
  }
  /** Two panels side by side on a laptop. On a phone, tabs. panes: [id, name, html]; the last one, m, is the right-hand panel. */
  var BACK = {   // one step back, from anywhere but Improve: the perfect answer stays closed while they write
    mark: function () { S.n ? to('compare', S.n - 1) : to('walk'); }, walk: function () { to('write'); }, compare: function () { to('mark'); }, perfect: function () { to('compare'); }, final: function () { to('improve'); }, revise: function () { to('start'); }, recall: function () { to('revise'); }, check: function () { to('recall'); }, write: function () { to('start'); } };
  function two(panes, foot, cls) {
    var left = panes.filter(function (p) { return p[0] !== 'm'; }), right = panes.filter(function (p) { return p[0] === 'm'; })[0];
    if (!panes.some(function (p) { return p[0] === pane; })) pane = panes[0][0];
    main.className = 'run ' + (cls || '');
    main.innerHTML = head() + '<div class="tabs' + (panes.length > 3 ? ' four' : '') + '" role="group" aria-label="Show">' + panes.map(function (p) { return '<button data-p="' + p[0] + '" aria-pressed="' + (p[0] === pane) + '">' + p[1] + '</button>'; }).join('') + '</div><div class="two' + (left.length > 1 ? ' many' : '') + '"><section class="pl" id="left">' +
      (left.length > 1 ? '<div class="seg" role="group" aria-label="Show">' + left.map(function (p) { return '<button data-p="' + p[0] + '">' + p[1] + '</button>'; }).join('') + '</div>' : '') +
      left.map(function (p) { return '<div class="pn" data-pane="' + p[0] + '">' + p[2] + '</div>'; }).join('') + '</section><section class="pl" id="right">' + right[2] + '</section></div><div class="foot">' + (BACK[S.step] ? b('prev', 'Back', 'goback') : '') + foot + '</div>';
    show();
  }
  function show() {
    var l = pane === 'm' ? 'a' : pane; if (!$('[data-pane="' + l + '"]')) l = $('[data-pane]').dataset.pane;
    main.dataset.pane = pane;
    all('[data-pane]').forEach(function (d) { if (d !== main) d.hidden = d.dataset.pane !== l; });
    all('.tabs button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.p === pane); }); all('.seg [data-p]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.p === l); });
  }
  function one(html, foot) { main.className = 'one'; main.innerHTML = head() + '<div class="card">' + html + '</div>' + (foot ? '<div class="foot">' + (BACK[S.step] ? b('prev', 'Back', 'goback') : '') + foot + '</div>' : ''); }
  function b(id, text, cls) { return '<button class="btn ' + (cls || '') + '" id="' + id + '">' + text + '</button>'; }
  function to(step, n) { since = Date.now(); S.step = step; if (n != null) S.n = n; pane = 'a'; save(); draw(); scrollTo(0, 0); var h = $('h1'); h.tabIndex = -1; h.focus({ preventScroll: true }); }
  function on(id, f) { var e = document.getElementById(id); if (e) e.onclick = f; }

  /* ---- what the student already has on this key idea ---- */
  function known() {
    var rate = load('lk-rate5', {}), pts = ((window.LK_STARS || []).filter(function (s) { return s.id === Q.star; })[0] || { pts: [] }).pts, rows = [], out = {};
    try { if (WHO && window.StudentDemo && StudentDemo.WHO[WHO]) { var d = StudentDemo.build(WHO, window.LK_STARS, Date.now()); rate = Object.assign({}, d.ratings, rate); rows = d.results; } } catch (e) {}
    var r = pts.map(function (p) { return +rate[p]; }).filter(Boolean); if (r.length) out.conf = Math.round(r.reduce(function (x, y) { return x + y; }, 0) / r.length);
    var q = rows.concat(load('lk-results', [])).filter(function (x) { return x && x.star === Q.star && x.kind === 'Star check' && x.of; }).sort(function (x, y) { return x.t - y.t; }).pop(); if (q) out.quiz = q.got + ' out of ' + q.of;
    return out;
  }
  var CONF = ['', 'not learnt yet', 'seen it but can’t do it yet', 'can do it with notes or help', 'can do it from memory', 'exam-ready'];
  var NOTES = (function () { var T = (window.COSMOS_TOPIC_NOTES || {})[Q.topic], s = T && T.sections.filter(function (x) { return x.star === Q.star; })[0]; return s; })();

  var V = {
    start: function () {
      var k = known(), last = S.past[S.past.length - 1];
      one('<div class="st"><h1>' + esc(Q.idea) + '</h1><p>' + Q.of + ' marks</p>' + (k.conf || k.quiz || last ? '<dl>' + (k.conf ? '<div><dt>Your confidence</dt><dd>' + k.conf + ', ' + CONF[k.conf] + '</dd></div>' : '') + (k.quiz ? '<div><dt>Latest quiz</dt><dd>' + k.quiz + '</dd></div>' : '') +
        (last ? '<div><dt>Last long answer</dt><dd>' + last.got + ' out of ' + last.of + '</dd></div>' : '') + '</dl>' : '') + '<ol class="steps">' + STEPS.map(function (s, i) { return '<li><i>' + (i + 1) + '</i><span>' + s + '</span></li>'; }).join('') + '</ol><div class="acts">' + b('go', 'Write my first draft', 'main') + (NOTES ? b('rev', 'Revise first') : '') + '</div></div>');
      $('.hd h1').remove(); $('.hd .steps') && $('.hd .steps').remove(); main.className = 'one begin';
      on('go', function () { to('write'); }); on('rev', function () { to('revise'); });
    },
    revise: function () { notes(b('go', 'Write my first draft') + b('hide', 'Write what I remember', 'main')); on('hide', function () { to('recall'); }); on('go', function () { to('write'); }); },
    recall: function () {
      one('<label class="ask" for="bl">Write down everything you can remember.</label><textarea id="bl">' + esc(S.blurt) + '</textarea>', b('chk', 'Check the notes', 'main'));
      $('#bl').oninput = function () { S.blurt = this.value; save(); }; on('chk', function () { to('check'); });
    },
    check: function () { notes(b('go', 'Write my first draft', 'main'), own(S.blurt)); on('go', function () { to('write'); }); },
    write: function () { sheet('first', 'Write your first draft', 'Save first draft', function () { S.now = S.first; to('walk'); }); },
    walk: function () {   // the whole scheme at once; points with a note open (John, 29 Dec). The first of them starts open, so it is clear that they do
      openP = NOS.filter(function (n) { return Q.walk[n]; })[0]; pane = 'm';
      two([['a', 'Your draft', '<h2>Your first draft <small>saved</small></h2>' + (S.paper ? '<p class="onp">On paper</p>' : '<div class="ans">' + own(S.first) + '</div>')], ['q', 'Question', question()], ['m', 'Mark scheme', scheme()]], b('next', 'Mark ' + MUST + ' answers', 'main'), 'sch');
      schemeOn(); on('next', function () { to('mark', 0); });
    },
    mark: function () {
      var a = Q.answers[S.n]; openP = 0;
      two([['a', 'Answer ' + (S.n + 1), '<h2>Answer ' + (S.n + 1) + (S.n < MUST ? ' <small>of ' + MUST + '</small>' : '') + '</h2><div class="ans">' + lines(a.text, plain) + '</div>'], ['q', 'Question', question()], ['m', 'Mark scheme', scheme(a.letter)]],
        '<b class="score" id="sc"></b>' + b('open', 'Mark it', 'done') + b('done', 'Done', 'done'), 'sch');
      marking(a.letter); on('done', function () { S.seen[a.letter] = 1; to('compare'); });
    },
    compare: function () {
      pane = 'm'; var a = Q.answers[S.n], yes = ours(a), t = ticks(a.letter), mine = total(t, 0), next = S.n + 1 < MUST, left = Q.answers.length - S.n - 1;
      function row(n) {
        var y = yes.indexOf(n) >= 0, m = t.indexOf(n) >= 0, w = words(a, n).map(function (x) { return '“' + rich(x) + '”'; }).join(' and ');
        return '<li><b class="nn">' + n + '</b><div><p class="pt">' + rich(Q.points[n].replace(/ \((allow|condone|ignore)[^)]*\)$/, '')) + '</p><p class="vd ' + (y ? 'y' : 'n') + '">' + (y ? TICK + 'Scores' : CROSS + 'No mark') + (y === m ? '' : '<span>' + (y ? 'You missed this' : 'You gave a mark') + '</span>') + '</p><p>' + (y ? w : rich(why(a, n))) + '</p></div></li>';
      }
      var differ = NOS.filter(function (n) { return (yes.indexOf(n) >= 0) !== (t.indexOf(n) >= 0); }), same = NOS.filter(function (n) { return differ.indexOf(n) < 0; });
      two([['a', 'Answer ' + (S.n + 1), '<h2>Answer ' + (S.n + 1) + ' <small>' + a.mark + ' out of ' + Q.of + '</small></h2><p class="teach">' + rich(a.teaches) + '</p><div class="ans">' + lines(a.text, shown) + '</div><p class="lg"><span><span class="no y">1' + TICK + '</span> earns point 1</span>' + (/\{x/.test(a.text.join('')) ? '<span><span class="no n">1' + CROSS + '</span> doesn’t earn point 1</span>' : '') + '</p>'], ['q', 'Question', question()],
        ['m', 'Marking', '<div class="ph"><h2>' + (differ.length ? 'Where we differ' : 'We agree on every point') + '</h2><p class="both">You gave <b>' + mine + '</b>, we gave <b>' + a.mark + '</b></p></div>' + (differ.length ? '<ol class="cmp">' + differ.map(row).join('') + '</ol>' : '') + '<details' + (differ.length ? '' : ' open') + '><summary>' + (differ.length ? 'Where we agree' : 'Point by point') + ' <small>' + same.length + ' points</small></summary><ol class="cmp">' + same.map(row).join('') + '</ol></details>']],
        next ? b('next', 'Next answer', 'main') : (left ? b('more', 'Mark another answer (' + left + ' left)') : '') + b('next', 'Improve my draft', 'main'), 'cmpv');
      on('more', function () { to('mark', S.n + 1); }); on('next', function () { next ? to('mark', S.n + 1) : to('perfect'); });
    },
    perfect: function () {
      var R = (window.COSMOS_REPEATS || []).filter(function (r) { return r.parts && r.parts[Q.id]; });
      two([['a', 'Perfect answer', '<h2>The perfect answer</h2>' + best()], ['m', 'What earns marks', '<h2>What the examiners said</h2><p>' + rich(Q.er) + '</p>' + R.map(function (r) {
        return '<h2 class="ag">Words that keep earning marks</h2><p>' + rich(r.q) + ' has been asked ' + Object.keys(r.parts).length + ' times.</p><ul class="rep">' + r.rows.map(function (x) { return '<li><span>' + rich(x.t) + '</span><b>' + x.n + ' of ' + x.of + '</b></li>'; }).join('') + '</ul>'; }).join('')]], b('next', 'Edit my draft', 'main'));
      on('next', function () { to('improve'); });
    },
    improve: function () { sheet('now', 'Improve your draft', 'Save final answer', function () { to('final'); }); },
    final: function () {
      if (S.paper && pane === 'a') pane = 'p'; openP = 0;
      two([['a', 'Final answer', '<h2>Your final answer</h2>' + (S.paper ? '<p class="onp">On paper</p>' : '<div class="ans">' + own(S.now) + '</div>')], ['p', 'Perfect answer', best()], ['q', 'Question', question()], ['m', 'Mark scheme', scheme('me')]], '<b class="score" id="sc"></b>' + b('open', 'Mark it', 'done') + b('done', 'Done', 'done'), 'sch');
      marking('me'); on('done', function () { var g = total(ticks('me')), t = Date.now(), rows = load('lk-skills-results', []), row = { star: 'K12', kind: 'Long answer', part: Q.id, got: g, of: Q.of, auto: false, t: t, date: new Date(t + 8 * 3600000).toISOString().slice(0, 10) };
        if (WHO) row.who = WHO; rows.push(row); try { localStorage.setItem('lk-skills-results', JSON.stringify(rows)); } catch (e) {}
        S.past.push({ got: g, of: Q.of, t: t }); to('result'); });
    },
    result: function () {
      var t = ticks('me'), miss = NOS.filter(function (n) { return t.indexOf(n) < 0; }), r = S.past[S.past.length - 1];
      one('<div class="res"><h2>' + r.got + ' out of ' + r.of + '</h2>' + (S.paper ? '' : '<div class="vs"><section><h3>First draft</h3><div class="ans">' + own(S.first) + '</div></section><section><h3>Final answer' + (S.now.trim() !== S.first.trim() ? ' <small><ins>added words</ins></small>' : '') + '</h3><div class="ans"><div class="own">' + added(S.first.trim(), S.now.trim()) + '</div></div></section></div>') +
        (r.got < r.of ? '<h3>' + (Q.caps.length > 1 || r.of - r.got >= miss.length ? 'Points you didn’t make' : (r.of - r.got > 1 ? 'Any ' + NUM[r.of - r.got] + ' of these would make it ' : 'Any one of these would make it ') + r.of) + '</h3><ol class="miss">' + miss.map(function (n) { return '<li><b class="nn">' + n + '</b><span>' + Q.perfect.filter(function (p) { return p[1].indexOf(n) >= 0; }).map(function (p) { return rich(p[0]); }).join(' ') + '</span></li>'; }).join('') + '</ol>' : '') + '</div>', b('again', 'Do it again') + '<a class="btn main" href="' + document.getElementById('back').href + '">Finish</a>');
      on('again', function () { S = fresh(S.past); to('start'); });
    }
  };
  var NUM = ['', 'one', 'two', 'three', 'four', 'five', 'six'];
  function added(a, z) {   // their final answer, with the words that weren't in the first one marked
    var A = a.split(/\s+/), Z = z.split(/(\s+)/), W = Z.filter(function (x, i) { return i % 2 === 0; }), L = [], i, j;
    for (i = A.length; i >= 0; i--) { L[i] = []; for (j = W.length; j >= 0; j--) L[i][j] = i === A.length || j === W.length ? 0 : A[i] === W[j] ? 1 + L[i + 1][j + 1] : Math.max(L[i + 1][j], L[i][j + 1]); }
    var h = '', on = false; i = 0;
    for (j = 0; j < W.length; j++) {
      while (i < A.length && A[i] !== W[j] && L[i + 1][j] >= L[i][j + 1]) i++;
      var old = i < A.length && A[i] === W[j]; if (old) i++;
      if (old && on) { h += '</ins>'; on = false; } h += j ? esc(Z[2 * j - 1]) : ''; if (!old && !on) { h += '<ins>'; on = true; } h += esc(W[j]);
    }
    return h + (on ? '</ins>' : '');
  }
  function best() { return '<ul class="best">' + Q.perfect.map(function (p) { return '<li>' + rich(p[0]).replace(/\S+$/, function (w) { return '<span class="nw">' + w + p[1].map(function (n) { return '<span class="no y">' + n + TICK + '</span>'; }).join('') + '</span>'; }) + '</li>'; }).join('') + '</ul>'; }
  function notes(foot, wrote) {
    var h = '<h2>Notes</h2>' + NOTES.notes.map(function (n) { return '<p>' + n.html + '</p>'; }).join('') + NOTES.formulas.map(function (f) { return '<p class="eq"><b>' + f.eq + '</b> <span>' + (f.where || '') + '</span></p>'; }).join(''),
      m = '<h2>Common mistakes</h2><ul class="mist">' + NOTES.mistakes.map(function (x) { return '<li><p class="n">' + CROSS + '<span>' + x.wrong + '</span></p><p class="y">' + TICK + '<span>' + x.right + '</span></p></li>'; }).join('') + '</ul>';
    two(wrote ? [['a', 'You wrote', '<h2>You wrote</h2>' + wrote], ['m', 'Notes', h + m]] : [['a', 'Notes', h], ['m', 'Common mistakes', m]], foot);
  }
  function sheet(k, title, next, go) {   // the question on the left, somewhere to write on the right
    var first = k === 'first';
    two([['a', 'Question', question()], ['m', 'Answer', '<div class="ph"><h2>' + title + '</h2>' + (first ? '<div class="seg w" role="group" aria-label="Where to write"><button id="here" aria-pressed="' + !S.paper + '">Write here</button><button id="pap" aria-pressed="' + S.paper + '">On paper</button></div>' : '') + (S.paper ? '' : '<button class="btn clr" id="clr">Clear all</button>') + '</div>' + (S.paper ? '<p class="onp">' + (first ? 'Write your first draft on paper.' : 'Improve your draft on paper.') + '</p>' : '<textarea id="tx" aria-label="' + title + '">' + esc(S[k]) + '</textarea>')]], b('go', next, 'main'), 'write');
    var t = $('#tx'), g = $('#go'), c = $('#clr'), was = null, set = function () { g.disabled = !S.paper && !S[k].trim(); if (c) { c.textContent = was == null ? 'Clear all' : 'Undo'; c.style.visibility = was == null && !S[k] ? 'hidden' : ''; } }; set();
    var grow = function () { if (innerWidth <= 800) { t.style.height = 'auto'; t.style.height = t.scrollHeight + 6 + 'px'; } };
    if (t) { t.oninput = function () { was = null; S[k] = t.value; save(); set(); grow(); }; grow();
      var at = 0; c.onclick = function () {   // as if typed, so that Ctrl+Z still brings the words back later; a double-click counts once
        if (Date.now() - at < 400) return; at = Date.now(); var old = was, had = S[k], next = old == null ? '' : old; t.focus(); t.select();
        try { document.execCommand(next ? 'insertText' : 'delete', false, next); } catch (e) {} if (t.value !== next) t.value = next;
        was = old == null ? had : null; S[k] = next; save(); set(); grow(); }; }
    on('go', go); on('here', function () { S.paper = false; save(); draw(); }); on('pap', function () { S.paper = true; save(); draw(); });
  }
  function marking(k) {
    function sum() { $('#sc').textContent = total(ticks(k)) + ' of ' + Q.of + ' marks'; $('#done').textContent = ticks(k).length ? 'Done' : 'Give 0 marks'; } sum();
    on('open', function () { pane = 'm'; show(); scrollTo(0, 0); });
    $('.ms ol').onclick = function (e) {
      var x = e.target.closest('[data-n]'); if (!x) return; var n = +x.dataset.n, t = ticks(k), i = t.indexOf(n); i < 0 ? t.push(n) : t.splice(i, 1);
      $('.tick[data-n="' + n + '"]').setAttribute('aria-pressed', i < 0); save(); sum();
    };
    schemeOn();
  }
  /** One point open at a time. The one just clicked stays where it is on the screen, though one above it may have closed. */
  function schemeOn() {
    keyToggle();
    $('.ms').addEventListener('click', function (e) {
      var s = e.target.closest('.say'), b = s ? s.previousSibling : e.target.closest('button.ln'); if (!b) return; var n = +b.dataset.x, box = innerWidth > 800 ? $('#right') : document.scrollingElement, y = b.getBoundingClientRect().top; openP = openP === n ? 0 : n;
      all('button.ln').forEach(function (l) { var li = l.parentNode, o = +l.dataset.x === openP; li.classList.toggle('open', o); l.setAttribute('aria-expanded', o); li.querySelector('.say').hidden = !o; });
      box.scrollTop += b.getBoundingClientRect().top - y; if (openP) b.nextSibling.scrollIntoView({ block: 'nearest' });
    });
  }
  function keyToggle() { $('#key').onclick = function () { keyOpen = !keyOpen; this.setAttribute('aria-expanded', keyOpen); $('.keybox').hidden = !keyOpen; }; }
  main.addEventListener('click', function (e) { if (Date.now() - since < 400) { e.stopPropagation(); e.preventDefault(); } }, true);   // a double-click never skips a step
  document.addEventListener('click', function (e) { var a = e.target.closest('a[data-newtab]'); if (a && !e.metaKey && !e.ctrlKey) { e.preventDefault(); window.open(a.href, '_blank', 'noopener'); } }, true);   // a tab of its own inside the menu too (frame.js)
  main.addEventListener('click', function (e) { var p = e.target.closest('[data-p]'); if (p) { pane = p.dataset.p; show(); } });
  /* ---- leaving part-way (John, 29 Dec): it never counts as completed, because only the final mark saves a row ---- */
  function id(x) { return document.getElementById(x); }
  function begun() { return S.first.trim() || S.blurt.trim() || S.paper || ['start', 'revise', 'recall', 'check', 'write', 'result'].indexOf(S.step) < 0; }
  function ask(title, text, stay, act, f) {   // the site's pop-up: Esc or a click outside keeps things as they are
    var m = document.createElement('div'), from = document.activeElement; m.className = 'modal open lv';
    m.innerHTML = '<div class="mbox" role="dialog" aria-modal="true" aria-labelledby="lvT"><div class="mbody"><h2 id="lvT">' + title + '</h2>' + text.map(function (x) { return '<p>' + x + '</p>'; }).join('') + '</div><div class="mfoot">' + b('act', act) + b('stay', stay, 'main') + '</div></div>';
    document.body.appendChild(m);
    var end = function () { m.remove(); document.removeEventListener('keydown', key); if (from && from.focus) from.focus(); };
    var key = function (e) { if (e.key === 'Escape') end(); if (e.key === 'Tab') { e.preventDefault(); id(document.activeElement.id === 'stay' ? 'act' : 'stay').focus(); } };
    var t0 = Date.now(); document.addEventListener('keydown', key); m.onclick = function (e) { if (e.target === m && Date.now() - t0 > 400) end(); };
    on('stay', end); on('act', function () { end(); f(); }); id('stay').focus();
  }
  function leave() {
    var kept = S.first.trim() && !S.paper ? ['Your draft is saved, so you can carry on later.'] : begun() ? ['Your place is saved, so you can carry on later.'] : [];
    ask('Leave this activity?', ['It won’t count as completed.'].concat(kept), 'Keep going', 'Leave', function () {
      if (S.step === 'compare' && S.n + 1 < MUST) { S.n++; S.step = 'mark'; save(); }
      var here = false; try { here = document.referrer && new URL(document.referrer).origin === location.origin && history.length > 1; } catch (e) {}
      if (here) history.back(); else location.href = id('back').href;
    });
  }
  function resume() {   // coming back to one that isn't finished
    V.start(); if ($('.st dl')) $('.st dl').remove();
    var at = { walk: 1, mark: 2, compare: 2, perfect: 3, improve: 3, final: 4 }[S.step] || 0;
    all('.st .steps li').forEach(function (li, i) { if (i < at) { li.className = 'past'; li.querySelector('i').innerHTML = TICK; } if (i === at) { li.className = 'now'; li.setAttribute('aria-current', 'step'); } });
    $('.acts').innerHTML = b('carry', 'Carry on', 'main') + b('anew', 'Start again');
    on('carry', function () { if (S.step === 'improve' && !S.now.trim()) S.now = S.first; since = Date.now(); draw(); }); on('leave', leave);
    on('anew', function () { ask('Start again?', [S.first.trim() && !S.paper ? 'Your draft will be deleted.' : 'You will go back to the beginning.'], 'Keep it', 'Start again', function () { S = fresh(S.past); to('start'); }); });
  }
  function draw() {
    (V[S.step] || V.start)(); on('prev', BACK[S.step]);
    on('leave', leave);
  }
  if (begun() && S.step !== 'result') resume(); else draw();
})();
