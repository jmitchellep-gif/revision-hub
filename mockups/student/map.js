/* The Map (dashboard.html#map/<topic 1 to 8, or s1 to s4>), story off: a branch for each topic round a core of the four core skills.
   Every key idea is a point on its branch, in teaching order from the middle out: full once strong, half full once started, an outline before that.
   The topic or skill chosen is open beside the map. Colours: --map- in tokens.css. */
window.TopicMap = (function () {
  'use strict';
  var S = Stu, D = Dash, I = Art.icon, esc = function (t) { return QText.esc(t).replace(/\S+ = \S+/g, '<span class="nw">$&</span>'); }, ALL = [1, 2, 3, 4, 5, 6, 7, 8], PHONE = matchMedia('(max-width:900px)'), at = 0, sub = '';
  /** The topic page John is choosing (topic.js), only with ?look=topic in the address until he has said yes. */
  function look() { return window.TopicSpace && TopicSpace.on; }
  /* the two drawings: size, middle, and how far out a branch begins (a, across; b, down) and ends */
  var BIG = { w: 900, h: 690, a: [172, 374], b: [138, 288], turn: .95, r: 9.5, side: 12, end: .93, tip: 1.14 }, SMALL = { w: 362, h: 430, a: [62, 134], b: [66, 172], turn: .66, r: 4.6, side: 6, end: .84, tip: 1.17 };

  /** A point on a branch: s runs from 0 at the core to 1 at its end. */
  function spot(G, t, s) { var q = (t - 1) * Math.PI / 4 - 3 * Math.PI / 8 - G.turn * (1 - s); return [G.w / 2 + Math.cos(q) * (G.a[0] + (G.a[1] - G.a[0]) * s), G.h / 2 + Math.sin(q) * (G.b[0] + (G.b[1] - G.b[0]) * s)]; }
  function f(n) { return n.toFixed(1); }
  function line(G, t) { var o = []; for (var i = 0; i <= 14; i++) o.push(spot(G, t, i / 14).map(f).join(' ')); return 'M' + o.join('L'); }
  /** Points sit either side of the middle of the branch, evenly spaced along it. */
  function points(G, t) {
    var l = S.starsOf(t), run = [spot(G, t, 0)], len = [0], n = l.length;
    for (var i = 1; i <= 60; i++) { var p = spot(G, t, i / 60), q = run[i - 1]; run.push(p); len.push(len[i - 1] + Math.hypot(p[0] - q[0], p[1] - q[1])); }
    return l.map(function (s, j) {
      var want = len[60] * (.01 + G.end * (j + .5) / n), k = 1; while (len[k] < want) k++;
      var a = run[k - 1], b = run[k], u = (want - len[k - 1]) / (len[k] - len[k - 1]), d = len[k] - len[k - 1], side = (j % 2 ? 1 : -1) * G.side;
      return { s: s, x: a[0] + (b[0] - a[0]) * u - (b[1] - a[1]) / d * side, y: a[1] + (b[1] - a[1]) * u + (b[0] - a[0]) / d * side };
    });
  }
  function state(L) { return L.stage === 3 ? 'strong' : L.stage || L.tries || L.tested ? 'begun' : 'none'; }
  function dot(L) { return '<i class="m-d m-' + state(L) + (L.fading ? ' m-due' : '') + '"></i>'; }
  function said(L) { return '<span class="sr">, ' + { strong: 'strong', begun: 'started', none: 'not started' }[state(L)] + (L.fading ? ', to review' : '') + '</span>'; }
  function pc(n, of) { return (100 * n / of).toFixed(2) + '%'; }

  function drawing() {
    var small = PHONE.matches || look() && at, G = small ? SMALL : BIG, L = S.life();
    var arms = ALL.map(function (t) { return '<g class="m-arm' + (t === at ? ' on' : '') + '" data-t="' + t + '"><path class="m-gl" d="' + line(G, t) + '"/><path class="m-ln" d="' + line(G, t) + '"/>' + points(G, t).map(function (p) {
      var x = L[p.s.id]; return '<a href="' + (look() ? '#map/' + t + '/' : '#star/') + p.s.id + '" tabindex="-1" data-id="' + p.s.id + '" class="' + (p.s.id === sub ? 'm-on ' : '') + 'm-' + state(x) + (x.fading ? ' m-due' : '') + '"><circle class="m-hit" cx="' + f(p.x) + '" cy="' + f(p.y) + '" r="' + (G.r + 5) + '"/>' + (x.fading ? '<circle class="m-ring" cx="' + f(p.x) + '" cy="' + f(p.y) + '" r="' + (G.r * 1.55).toFixed(1) + '"/>' : '') + '<circle class="m-pt" cx="' + f(p.x) + '" cy="' + f(p.y) + '" r="' + G.r + '"/></a>'; }).join('') + '</g>'; }).join('');
    var names = ALL.map(function (t) {     // on a phone the names at the sides sit against the edge, clear of the points
      var p = spot(G, t, G.tip + (t === 2 || t === 6 ? .05 : 0)), side = G === BIG && t === 2, edge = G === SMALL && Math.abs(p[0] - G.w / 2) > 100 ? p[0] < G.w / 2 ? ' m-e1' : ' m-e2' : '';
      return '<a class="m-nm' + edge + '" href="#map/' + t + '"' + (t === at ? ' aria-current="true"' : '') + ' style="' + (edge ? '' : side ? 'left:auto;right:0;transform:translateY(-50%);' : 'left:' + pc(p[0], G.w) + ';') + 'top:' + pc(p[1], G.h) + '">' + S.TOPICS[t] + '</a>'; }).join('');
    var core = '<div class="m-core">' + (small ? '<a href="#map/s1"' + (at.charAt ? ' aria-current="true"' : '') + '><span>Core skills</span></a>' : S.SKILLS.map(function (n, i) { return '<a href="#map/s' + (i + 1) + '"' + (at === 's' + (i + 1) ? ' aria-current="true"' : '') + '><span>' + n + '</span></a>'; }).join('')) + '</div>';
    return '<nav class="m-map' + (small ? ' m-sm' : '') + '" aria-label="Topics and core skills" style="aspect-ratio:' + G.w + '/' + G.h + '"><svg viewBox="0 0 ' + G.w + ' ' + G.h + '" aria-hidden="true"><defs><linearGradient id="m-half"><stop offset=".5"/><stop offset=".5" class="m-out"/></linearGradient></defs>' + arms + '</svg>' + core + names + '<span class="m-tip" hidden></span></nav>' +
      '<ul class="m-key"><li><i class="m-d m-strong"></i>Strong</li><li><i class="m-d m-begun"></i>Started</li><li><i class="m-d m-none"></i>Not started</li><li><i class="m-d m-strong m-due"></i>To review</li></ul>';
  }

  /* ---- beside the map ---- */
  function link(go, words) { return '<a href="' + go + '">' + words + '</a>'; }
  /** What to do next on a topic: a review that is due, then where its diagnostic test says to start, then the lowest latest quiz, then the first key idea not started. */
  function next(t) {
    var l = D.facts(t).ideas.filter(function (x) { return !S.resting(x.id); }), up = S.tasks().map(function (x) { return x.run && x.kind !== 'held' && (x.run.star || (x.run.stars || [])[0]); }).filter(function (s) { return s && S.by[s] && S.by[s].t === t; })[0], due = l.filter(function (x) { return x.due; }).sort(function (a, b) { return (b.id === up) - (a.id === up); })[0], weak = S.start(t), low = l.filter(function (x) { return weak ? x.id === weak : x.quiz && S.life()[x.id].stage < 3 && x.quiz.got / x.quiz.of < .9; }).sort(function (a, b) { return a.quiz.got / a.quiz.of - b.quiz.got / b.quiz.of || (b.id === up) - (a.id === up); })[0], first = l.filter(function (x) { return !x.quiz; })[0], x = due || low || first; if (!x) return '';
    var k = due ? 'review' : weak && low ? S.lesson(weak).kind : low && low.quiz.got / low.quiz.of >= .5 ? 'check' : 'learn', lab = !due && (k === 'check' || S.mine.learned[x.id] > ((S.lastQuiz(x.id) || {}).t || 0)) && S.labFirst(x.id);
    if (lab) return '<a class="gold" href="' + lab.url + '">' + esc(lab.name) + ' simulation</a>'; return '<button class="gold" data-map="start" data-k="' + k + '" data-s="' + x.id + '">' + esc(look() ? (k === 'learn' ? 'Learn ' : k === 'review' ? 'Quick check: ' : 'Check ') + S.name(x.id) : S.task(k, x.id).title) + '</button>';
  }
  function topic(t) {
    var L = S.life(), lab = S.LABS.filter(function (l) { return l.t === t; })[0], notes = window.COSMOS_NOTES && COSMOS_NOTES[t];
    return '<div class="m-hd">' + Art.topic(t) + '<h1>' + S.TOPICS[t] + '</h1></div>' + next(t) +
      '<div class="m-go">' + (notes ? link('#notes/' + t, 'Topic notes') + link('#cards/' + t, 'Flashcards') : '') + link('#exams/' + t, 'Exam questions') + (lab ? link('../lightkeeper/sims/' + lab.f + '?route=' + LK_ROUTE, 'Simulations') : '') + link('#results/quiz/' + t, 'Results') + Diagnostic.button(t) + '</div>' +
      '<ul class="m-ls">' + S.starsOf(t).map(function (s) { var x = L[s.id]; return '<li><a href="#star/' + s.id + '" data-id="' + s.id + '">' + dot(x) + '<span>' + esc(S.name(s.id)) + said(x) + '</span>' + I('go') + '</a></li>'; }).join('') + '</ul>';
  }
  function skill(t) {
    var k = +t.charAt(1), m = D.skill(k), L = D.coreLife();
    return (PHONE.matches || look() ? '<div class="m-tabs">' + S.SKILLS.map(function (n, i) { return '<a href="#map/s' + (i + 1) + '"' + (k === i + 1 ? ' aria-current="true"' : '') + '>' + n + '</a>'; }).join('') + '</div>' : '') +
      '<div class="m-hd"><h1>' + S.SKILLS[k - 1] + '</h1></div>' + (D.coreNext(m) || (k === 2 ? '<button class="gold" data-dash="lesson">Read the scale</button>' : '')) + '<div class="m-go">' + link('#results/exam/' + t, 'Results') + '</div>' +
      '<ul class="m-ls">' + m.ideas.map(function (x) { return '<li><a href="' + (D.coreUrl(x.id) || '#results/exam/' + t + '/' + x.id) + '">' + dot(L[x.id]) + '<span>' + esc(D.CORE[x.id].n) + said(L[x.id]) + '</span>' + I('go') + '</a></li>'; }).join('') + '</ul>';
  }
  /** With nothing chosen, the topic of the next thing to do. */
  function first() { var s = S.tasks()[0]; s = s && (s.star || s.run && (s.run.star || (s.run.stars || [])[0])); return s && S.by[s] ? S.by[s].t : 1; }
  function page(t, idea) {
    sub = idea || ''; if (look() && !t) { at = 0; return '<main class="dsh m-pg m-all" id="main"><h1 class="sr">Map</h1><section class="m-l">' + drawing() + '</section></main>'; }
    at = /^s[1-4]$/.test(t) ? t : S.TOPICS[+t] ? +t : first();
    if (look() && !at.charAt) return '<main class="dsh m-pg m-tp" id="main"><section class="m-l">' + drawing() + '</section>' + TopicSpace.panel(at, sub, { dot: dot, next: next }) + '</main>';
    return '<main class="dsh m-pg' + (look() ? ' m-tp' : '') + '" id="main"><section class="m-l">' + drawing() + '</section><section class="m-r' + (at.charAt ? ' m-rs' : '') + '" aria-live="polite">' + (look() ? TopicSpace.back : '') + (at.charAt ? skill(at) : topic(at)) + '</section></main>';
  }

  /* ---- using it ---- */
  /** Pointing at a key idea, on the map or in the list, marks it in both. For another topic the map shows its name beside that topic's own; the topic that is open has it in the list. */
  function mark(id, how) {
    document.querySelectorAll('.m-pg [data-id].hot').forEach(function (e) { e.classList.remove('hot'); }); var tip = document.querySelector('.m-tip'); if (!tip) return; tip.hidden = true; if (!id) return;
    document.querySelectorAll('.m-pg [data-id="' + id + '"]').forEach(function (e) { e.classList.add('hot'); });
    var map = document.querySelector('.m-map'), p = map.querySelector('[data-id="' + id + '"] .m-pt'), t = S.by[id].t; if (!p || PHONE.matches) return;
    if (t === at) { var row = !how && document.querySelector('.m-ls [data-id="' + id + '"]'); if (row) { var ul = row.closest('.m-ls'), a = row.getBoundingClientRect(), u = ul.getBoundingClientRect(); if (a.top < u.top) ul.scrollTop -= u.top - a.top; else if (a.bottom > u.bottom - 24) ul.scrollTop += a.bottom - u.bottom + 24; } return; }
    var box = map.parentNode.getBoundingClientRect(), from = map.getBoundingClientRect(), nm = map.querySelector('.m-nm[href="#map/' + t + '"]').getBoundingClientRect();
    tip.textContent = S.name(id); tip.hidden = false;
    var w = tip.offsetWidth, h = tip.offsetHeight, best = null, mid = (nm.left + nm.right) / 2;
    var pts = [].map.call(map.querySelectorAll('.m-pt,.m-nm,.m-core'), function (e) { var q = e.getBoundingClientRect(); return [q.left, q.top, q.right, q.bottom, e.classList.contains('m-pt') ? 1 : 9]; });
    for (var x = box.left; x <= box.right - w; x += 8) for (var y = box.top; y <= box.bottom - h; y += 8) {     // the clear space nearest the topic's name
      var over = pts.reduce(function (n, q) { return n + q[4] * Math.max(0, Math.min(x + w + 3, q[2]) - Math.max(x - 3, q[0])) * Math.max(0, Math.min(y + h + 3, q[3]) - Math.max(y - 3, q[1])); }, 0);
      var gapX = Math.max(0, nm.left - x - w, x - nm.right), gapY = Math.max(0, nm.top - y - h, y - nm.bottom), cost = over * 1000 + Math.hypot(gapX, gapY) * 4 + Math.abs(x + w / 2 - mid) / 8;
      if (!best || cost < best[0]) best = [cost, x - from.left, y - from.top];
    }
    tip.style.left = best[1] + 'px'; tip.style.top = best[2] + 'px';
  }
  ['mouseover', 'focusin'].forEach(function (n) { document.addEventListener(n, function (e) { if (!document.querySelector('.m-pg')) return; var a = e.target.closest && e.target.closest('.m-pg [data-id]'); mark(a && a.dataset.id, a && a.closest('.m-ls')); }); });
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-map=start]'), arm = !b && e.target.closest('.m-arm'); if (b) return S.begin(S.task(b.dataset.k, b.dataset.s));
    if (arm && (PHONE.matches || !e.target.closest('a'))) { e.preventDefault(); location.hash = 'map/' + arm.dataset.t; }     // a branch opens its topic; on a phone its points are too small to press one by one
  });
  var went = false; document.addEventListener('click', function (e) { went = !!e.target.closest('.m-map a.m-nm,.m-core a,.m-tabs a'); }, true);
  addEventListener('hashchange', function () { if (!went || !/^#map/.test(location.hash)) return; went = false; var a = document.querySelector('.m-tabs [aria-current],.m-map [aria-current]'); if (a) a.focus({ preventScroll: true }); });
  PHONE.addEventListener('change', function () { if (/^#map/.test(location.hash)) Pages.draw(); });
  return { page: page, first: first };
})();
