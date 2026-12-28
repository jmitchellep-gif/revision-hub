/* The Map (dashboard.html#map, its addresses are in topic.js), story off: the galaxy on the left, the panel (topic.js) beside it. On a phone the galaxy is shown for the whole course only, with the panel under it, and a topic is the panel alone (John, 28 Dec).
   galaxy-map.js draws the galaxy from data() once the page loads it (John, 24 Dec: one Map for story on and off). Until then the drawing here is used:
   a branch for each topic round a core of the four core skills, a point for every key idea, full once strong, half full once started, an outline before that.
   Colours: --map- in tokens.css. */
window.TopicMap = (function () {
  'use strict';
  var S = Stu, D = Dash, esc = function (t) { return QText.esc(t); }, ALL = [1, 2, 3, 4, 5, 6, 7, 8], PHONE = matchMedia('(max-width:900px)'), at = 0, sub = '';
  /* the drawing: size, middle, and how far out a branch begins (a, across; b, down) and ends */
  var BIG = { w: 900, h: 690, a: [172, 374], b: [138, 288], turn: .95, r: 9.5, side: 12, end: .93, tip: 1.14 };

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
  function state(L) { return L.stage === 3 ? 'strong' : L.stage || L.tries || L.tested ? 'started' : 'none'; }
  /** Everything on the Map, for the galaxy and the panel: each topic and core skill group with its key ideas or skills in teaching order. */
  function data() {
    var L = S.life(), C = D.coreLife(), tried = {}; [1, 2, 3, 4].forEach(function (k) { D.skill(k).ideas.forEach(function (x) { tried[x.id] = x.begun; }); });     // a skill used in exam questions has been started, as on Home
    function group(t, name, l, life) {
      var g = { t: t, name: name, of: l.length, strong: 0, started: 0, none: 0, due: 0, ideas: l.map(function (x) { return { id: x[0], name: x[1], state: state(life[x[0]]) === 'none' && tried[x[0]] ? 'started' : state(life[x[0]]), due: !!life[x[0]].fading }; }) };
      g.ideas.forEach(function (x) { g[x.state]++; if (x.due) g.due++; }); return g;
    }
    return { topics: ALL.map(function (t) { return group(t, S.TOPICS[t], S.starsOf(t).map(function (s) { return [s.id, S.name(s.id)]; }), L); }),
      skills: S.SKILLS.map(function (n, i) { return group('s' + (i + 1), n, LK_SKILL_STARS.filter(function (s) { return s.skill === i + 1; }).map(function (s) { return [s.id, s.n]; }), C); }) };
  }
  function pc(n, of) { return (100 * n / of).toFixed(2) + '%'; }

  function drawing() {
    var G = BIG, L = S.life();
    var arms = ALL.map(function (t) { return '<g class="m-arm' + (t === at ? ' on' : '') + '" data-t="' + t + '"><path class="m-gl" d="' + line(G, t) + '"/><path class="m-ln" d="' + line(G, t) + '"/>' + points(G, t).map(function (p) {
      var x = L[p.s.id]; return '<a href="' + '#map/' + t + '/' + p.s.id + '" tabindex="-1" data-id="' + p.s.id + '" class="' + (p.s.id === sub ? 'm-on ' : '') + 'm-' + state(x) + (x.fading ? ' m-due' : '') + '"><circle class="m-hit" cx="' + f(p.x) + '" cy="' + f(p.y) + '" r="' + (G.r + 5) + '"/>' + (x.fading ? '<circle class="m-ring" cx="' + f(p.x) + '" cy="' + f(p.y) + '" r="' + (G.r * 1.55).toFixed(1) + '"/>' : '') + '<circle class="m-pt" cx="' + f(p.x) + '" cy="' + f(p.y) + '" r="' + G.r + '"/></a>'; }).join('') + '</g>'; }).join('');
    var names = ALL.map(function (t) {
      var p = spot(G, t, G.tip + (t === 2 || t === 6 ? .05 : 0));
      return '<a class="m-nm" href="#map/' + t + '"' + (t === at ? ' aria-current="true"' : '') + ' style="' + (t === 2 ? 'left:auto;right:0;transform:translateY(-50%);' : 'left:' + pc(p[0], G.w) + ';') + 'top:' + pc(p[1], G.h) + '">' + S.TOPICS[t] + '</a>'; }).join('');
    var core = '<div class="m-core">' + S.SKILLS.map(function (n, i) { return '<a href="#map/s' + (i + 1) + '"' + (at === 's' + (i + 1) ? ' aria-current="true"' : '') + '><span>' + n + '</span></a>'; }).join('') + '</div>';
    return '<nav class="m-map" aria-label="Topics and core skills" style="aspect-ratio:' + G.w + '/' + G.h + '"><svg viewBox="0 0 ' + G.w + ' ' + G.h + '" aria-hidden="true"><defs><linearGradient id="m-half"><stop offset=".5"/><stop offset=".5" class="m-out"/></linearGradient></defs>' + arms + '</svg>' + core + names + '<span class="m-tip" hidden></span></nav>' +
      '<ul class="m-key"><li><i class="m-d m-strong"></i>Strong</li><li><i class="m-d m-started"></i>Started</li><li><i class="m-d m-none"></i>Not started</li><li><i class="m-d m-strong m-due"></i>To review</li></ul>';
  }

  /** The topic of the next thing to do. */
  function first() { var s = S.tasks()[0]; s = s && (s.star || s.run && (s.run.star || (s.run.stars || [])[0])); return s && S.by[s] ? S.by[s].t : 1; }
  var sky = null;     // the galaxy's box, kept from one page to the next so it isn't drawn from nothing each time
  function galaxy(M, v) {
    var box = document.querySelector('.m-l[data-sky]'); if (!box) return;
    if (sky) box.replaceWith(sky); else sky = box; GalaxyMap.draw(sky, v, M); galaxy.now = [M, v];
  }
  function page(t, idea) {
    var M = data(), v = { topic: /^s[1-4]$/.test(t) ? t : S.TOPICS[+t] ? +t : 0, idea: '', review: t === 'review', story: S.story(), launched: false }, g = M.topics.concat(M.skills).filter(function (g) { return g.t === v.topic; })[0];
    if (g && g.ideas.some(function (x) { return x.id === idea; })) v.idea = idea; at = v.topic; sub = v.idea;
    var show = window.GalaxyMap && (!PHONE.matches || !v.topic && !v.review);
    if (show) queueMicrotask(function () { galaxy(M, v); });     // once this page is in place, before it is shown
    return '<main class="dsh m-pg" id="main">' + (show ? '<section class="m-l" data-sky></section>' : PHONE.matches ? '' : '<section class="m-l">' + drawing() + '</section>') + TopicSpace.panel(M, v) + '</main>';
  }

  /* ---- using it ---- */
  /** Pointing at a key idea, on the map or in the list, marks it in both. For another topic the map shows its name beside that topic's own; the topic that is open has it in the list. */
  function mark(id, how) {
    document.querySelectorAll('.m-pg [data-id].hot').forEach(function (e) { e.classList.remove('hot'); }); var tip = document.querySelector('.m-tip'); if (tip) tip.hidden = true; if (!id) return;
    document.querySelectorAll('.m-pg [data-id="' + id + '"]').forEach(function (e) { e.classList.add('hot'); });
    var map = document.querySelector('.m-map'); if (!map || !S.by[id]) return; var p = map.querySelector('[data-id="' + id + '"] .m-pt'), t = S.by[id].t; if (!p || PHONE.matches) return;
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
    var arm = e.target.closest('.m-arm'); if (arm && !e.target.closest('a')) location.hash = 'map/' + arm.dataset.t;     // a branch opens its topic
  });
  /* the keyboard stays where it was: on the row, the name on the map, or the way back that was used */
  var went = ''; document.addEventListener('click', function (e) { var a = e.target.closest('.m-pg a[href^="#map"]'); went = !a ? '' : a.closest('.m-l') ? '.m-l' : '.m-r'; }, true);
  addEventListener('hashchange', function () { if (!went || !/^#map/.test(location.hash)) return; var a = document.querySelector(went + ' [aria-current]') || went === '.m-l' && document.querySelector('.m-l a[href="' + location.hash + '"]') || document.querySelector('.m-r a,.m-r button'); went = ''; if (a) a.focus({ preventScroll: true }); });
  addEventListener('resize', function () { if (sky && sky.isConnected) GalaxyMap.draw.apply(null, [sky, galaxy.now[1], galaxy.now[0]]); });
  PHONE.addEventListener('change', function () { if (/^#map/.test(location.hash)) Pages.draw(); });
  return { page: page, first: first, data: data };
})();
