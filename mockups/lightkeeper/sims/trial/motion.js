/* The trial Motion graphs page: one layout for Explore, Learn and Check. The car, the readings and both graphs all come from one clock (R). */
(function () {
  'use strict';
  var M = window.MOTION, I = Art.icon, $ = function (q) { return document.querySelector(q); }, el = $('#lab');
  var T = 10, GA = 5, GB = 25, CAR = 4.2, AXLE = .8, SHOW = 40;
  var phone = function () { return el.classList.contains('slim'); };
  var R = { u: 4, a: 0, gates: false, t: 0, on: false };
  var P = { mode: 'explore', idea: 0, ref: -1, pick: false, tab: 'd', set: false, learn: { i: 0, got: {} }, check: null };
  var IC = { play: '<path class="f" d="M7 4.5v15l12-7.500z"/>', pause: '<path d="M8 5v14M16 5v14" stroke-width="4"/>', reset: '<path d="M5 5v5h5"/><path d="M5.600 10a7.500 7.500 0 11-.6 5"/>', dots: '<path d="M4 7h16M4 17h16"/><circle class="k" cx="9" cy="7" r="2.600"/><circle class="k" cx="15" cy="17" r="2.600"/>', lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>' };
  function ic(n) { return IC[n] ? '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + IC[n] + '</svg>' : I(n); }

  /* ---- the motion ---- */
  function stopT() { return R.a < 0 ? Math.min(T, R.u / -R.a) : T; }
  function vAt(t) { return t >= stopT() && R.a < 0 ? Math.max(0, R.u + R.a * stopT()) : R.u + R.a * t; }
  function xAt(t) { var k = Math.min(t, stopT()); return R.u * k + R.a * k * k / 2; }
  function when(x) { if (xAt(T) < x) return null; var lo = 0, hi = T; for (var i = 0; i < 50; i++) { var m = (lo + hi) / 2; if (xAt(m) < x) lo = m; else hi = m; } return hi; }
  function done() { return R.t >= T - 1e-9; }
  function f1(v) { return (Math.round(v * 10) / 10 + 0).toFixed(1).replace('-', '−'); }
  function fa(v) { return (v > 0 ? '+' : '') + f1(v); }
  function setRun(o) { R.u = o.u; R.a = o.a; R.gates = !!o.gates; R.t = 0; R.on = false; }

  /* ---- which task is on ---- */
  function step() { return M.LEARN[P.learn.i]; }
  function ask() { return P.mode === 'learn' ? step() : P.mode === 'check' ? P.check && P.check.q[P.check.i] : null; }
  function st() { return P.mode === 'learn' ? P.learn : P.check; }
  function finished() { var s = st(); return s && s.end; }
  /** Learn and Check: 'pick' (choose an answer), 'run' (use the experiment), 'type' (a number), 'ok' (solved). */
  function phase() {
    var k = ask(), s = st(); if (!k || s.end) return 'end'; if (s.solved) return 'ok';
    if (k.goal) return 'run';
    if (k.o && !s.picked) return 'pick';
    if (k.run && !done()) return 'run';
    return k.num ? (k.needs && !done() ? 'run' : 'type') : 'ok';
  }
  function free() { return P.mode === 'explore' || (P.mode === 'check' && ask() && ask().goal && !st().solved); }
  function showGates() { return R.gates || (P.mode === 'explore' && !!M.IDEAS[P.idea].gates); }
  /** Something the question asks for is not given away by a reading or a graph. */
  function hidden(w) { var k = ask(); return !!k && phase() !== 'ok' && phase() !== 'end' && ((w === 'v' && k.hideV) || (w === 'd' && k.hide)); }

  /* ---- parts ---- */
  function bar() {
    var L = [['home', 'Home'], ['topics', 'Topics'], ['exams', 'Exam questions'], ['labs', 'Labs'], ['skills', 'Skills']], root = '../../../student/index.html#';
    $('#bar').innerHTML = '<a class="brand" href="' + root + 'home">' + Art.LOGO + 'Cosmos</a><nav class="nav" aria-label="Main">' + L.map(function (x) { return '<a href="' + root + x[0] + '"' + (x[0] === 'labs' ? ' aria-current="page"' : '') + '>' + x[1] + '</a>'; }).join('') + '<a href="../../planner.html">Plan</a></nav><div class="me"><button class="line tools" data-act="tools">' + ic('calc') + 'Tools</button><button class="who more" data-act="nav" aria-expanded="false">Menu' + ic('menu') + '</button></div>';
  }
  function frame() {
    el.innerHTML = '<header class="lb-h"><h1>Forces Lab</h1><button class="lb-pick" data-act="pick" aria-expanded="false">Motion graphs' + ic('down') + '</button><div class="lb-modes" role="tablist" aria-label="Mode">' + ['explore', 'learn', 'check'].map(function (m) { return '<button role="tab" data-mode="' + m + '">' + m[0].toUpperCase() + m.slice(1) + '</button>'; }).join('') + '</div></header>' +
      '<div class="lb-main"><div class="lb-left"><div class="lb-view" id="view"><div class="far"></div><div class="road"></div><svg class="over" aria-hidden="true"></svg><img class="car" src="img/car.webp" alt=""></div>' +
      '<div class="lb-ctl" id="ctl"></div><div class="lb-read" id="read"></div><div class="lb-tabs" id="tabs"></div><div class="lb-graphs" id="graphs"></div><div class="lb-fig" id="fig"></div></div><aside class="lb-teach" id="teach" aria-live="polite"></aside></div>';
  }
  function slider(k, name, min, max, step, val, show, locked) {
    var p = (val - min) / (max - min) * 100, zero = min < 0 ? 50 : 0, a = Math.min(p, zero), b = Math.max(p, zero);
    return '<label class="lb-sl' + (locked ? ' lk' : '') + '"><span><span>' + name + '</span><b id="v-' + k + '">' + show + '</b></span><span class="trkw' + (min < 0 ? ' mid' : '') + '"><input type="range" data-k="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '" aria-valuetext="' + show + '" style="--a:' + a + '%;--b:' + b + '%"' + (locked ? ' disabled' : '') + '></span></label>';
  }
  function startWords() { return R.on ? ['pause', 'Pause'] : done() ? ['reset', 'Run again'] : R.t > 0 ? ['play', 'Carry on'] : ['play', 'Start']; }
  function goldStart() { return P.mode === 'explore' || (phase() === 'run' && !(ask().goal && done())); }
  function controls() {
    var w = startWords(), off = P.mode !== 'explore' && (phase() === 'pick' || phase() === 'end' || (phase() === 'type' && !ask().run && !ask().needs)), lk = !free() || R.on, mask = hidden('v') || (!!ask() && ask().hideA && phase() !== 'ok');
    $('#ctl').innerHTML = '<button class="' + (goldStart() ? 'gold' : 'line') + ' go" data-act="start"' + (off ? ' disabled' : '') + '>' + ic(w[0]) + w[1] + '</button><button class="line sq" data-act="reset" aria-label="Reset" title="Reset"' + (off || !R.t ? ' disabled' : '') + '>' + ic('reset') + '</button>' +
      (mask ? '' : '<button class="line setb" data-act="settings" aria-expanded="' + P.set + '">' + (P.set ? 'Graphs' : 'Settings') + '</button>') + '<div class="lb-sls' + (P.set ? ' on' : '') + '">' + (mask ? '' : slider('u', 'Starting speed', 0, 10, .5, R.u, f1(R.u) + ' m/s', lk) + slider('a', 'Acceleration', -2, 2, .5, R.a, fa(R.a) + ' m/s²', lk)) + '</div>';
  }
  function readings() {
    var c = [['Time', f1(R.t) + ' s'], ['Distance', hidden('d') ? '?' : f1(xAt(R.t)) + ' m'], ['Velocity', hidden('v') ? '?' : f1(vAt(R.t)) + ' m/s']];
    if (showGates()) { var a = when(GA), b = when(GB); c.push([phone() ? 'A to B' : 'Gate A to B', b != null && R.t >= b - 1e-9 ? (b - a).toFixed(2) + ' s' : '–']); }
    var h = c.map(function (x) { return '<div><span>' + x[0] + '</span><b>' + x[1] + '</b></div>'; }).join(''); if ($('#read').innerHTML !== h) $('#read').innerHTML = h;
  }
  var DX = [[40, 10], [50, 10], [60, 20], [80, 20], [100, 20], [125, 25], [150, 25], [200, 50]], VX = [[8, 2], [10, 2], [20, 4], [30, 10]];
  function areaOn() { return P.mode === 'explore' ? !!M.IDEAS[P.idea].area : P.mode === 'learn' && !!(step() || {}).area; }
  function graphs() {
    var box = $('#graphs'), w = box.clientWidth, h = box.clientHeight; if (!w || !h) return; var one = phone(), gw = Math.floor(one ? w : (w - 16) / 2);
    var noV = hidden('v') || (!!ask() && ask().hideG && phase() !== 'ok'), N = 80, dp = [], vp = [], i, t, stop = stopT();
    for (i = 0; i <= N; i++) { t = R.t * i / N; dp.push([t, xAt(t)]); vp.push([t, vAt(t)]); }
    if (R.t > stop && R.a < 0) { vp = [[0, R.u], [stop, 0], [R.t, 0]]; }
    if (!R.t) { dp = [[0, 0]]; vp = [[0, R.u]]; }
    var dx = LabGraph.axis(xAt(T), DX), vx = LabGraph.axis(Math.max(R.u, vAt(T)), VX), out = '';
    if (!one || P.tab === 'd') out += LabGraph.draw({ w: gw, h: h, cls: 'd', title: one ? false : 'Distance–time', yName: 'Distance', yUnit: 'm', top: dx[0], big: dx[1], pts: hidden('d') ? [[0, 0]] : dp, end: hidden('d') ? '' : 'circle', label: 'Distance–time graph' });
    if (!one || P.tab === 'v') out += LabGraph.draw({ w: gw, h: h, cls: 'v', title: one ? false : 'Velocity–time', yName: 'Velocity', yUnit: 'm/s', top: vx[0], big: vx[1], pts: noV ? [[0, 0]] : vp, area: areaOn() && R.t > 0, end: noV ? '' : 'square', label: 'Velocity–time graph' });
    box.innerHTML = out;
  }
  /** The road: one scale on the page, so the car is always 4.2 m long against the marks. Runs past the last mark are followed. */
  function road() {
    var v = $('#view'), W = v.clientWidth, H = v.clientHeight, seen = phone() ? 20 : SHOW; if (!W) return;
    var L = Math.round(phone() ? 62 : 74), px = (W - L - 26) / seen, x = xAt(R.t), far = xAt(T), cam = far > seen + .01 ? Math.max(0, Math.min(x - seen * .55, far - seen)) : 0, X = function (m) { return L + (m - cam) * px; };
    var RH = 58, y = H - RH, s = '', cw = CAR * px, ch = cw * 156 / 415, m;
    for (m = Math.max(0, Math.floor(cam - 5)); m <= cam + seen + 4; m++) { if (m % 5 && px < 9) continue; var mx = X(m); if (mx < 8 || mx > W - 8) continue; var big = m % 10 === 0;
      if (big || m % 5 === 0 || px > 12) s += '<path class="' + (big ? 'tk10' : 'tk1') + '" d="M' + mx.toFixed(1) + ' ' + (y + 22) + 'v' + (big ? 12 : m % 5 ? 5 : 8) + '"/>';
      if (big && !hidden('d') && mx > 18 && mx < W - 22) s += '<text class="mk" x="' + mx.toFixed(1) + '" y="' + (y + 51) + '" text-anchor="middle">' + m + ' m</text>'; }
    s = '<path class="base" d="M0 ' + (y + 22) + 'h' + W + '"/>' + s;
    if (showGates()) [['A', GA], ['B', GB]].forEach(function (g) { var gx = X(g[1]); if (gx < 15 || gx > W - 15) return; var hit = when(g[1]) != null && R.t >= when(g[1]);
      s += '<path class="post" d="M' + gx + ' ' + (y + 22) + 'V' + (y - ch * 1.500 - 10) + '"/><path class="beam' + (hit ? ' hit' : '') + '" d="M' + gx + ' ' + (y + 18) + 'V' + (y - ch * 1.500) + '"/><g class="gl"><circle cx="' + gx + '" cy="' + (y - ch * 1.500 - 22) + '" r="13"/><text x="' + gx + '" y="' + (y - ch * 1.500 - 16.500) + '" text-anchor="middle">' + g[0] + '</text></g>'; });
    var ax = X(x); s += '<path class="ptr" d="M' + ax + ' ' + (y + 21) + 'l-6 -9h12z"/>';
    var o = v.querySelector('.over'); o.setAttribute('viewBox', '0 0 ' + W + ' ' + H); o.innerHTML = s;
    var c = v.querySelector('.car'); c.style.width = cw + 'px'; c.style.transform = 'translate(' + (ax - cw * AXLE) + 'px,' + (y + 14 - ch) + 'px)';
    var sh = H - RH + 2, sw = sh * 1062 / 224, f = v.querySelector('.far'), over = Math.max(0, Math.max(sw, W + 40) - W);
    f.style.height = sh + 'px'; f.style.backgroundSize = Math.max(sw, W + 40) + 'px auto'; f.style.backgroundPosition = -Math.min(over, cam * .6) + 'px 100%';
    v.querySelector('.road').style.height = RH + 'px';
  }
  function work(w) { return '<div class="lb-work">' + w.map(function (r) { return '<span class="l">' + r[0] + '</span><span>=</span><span>' + r[1] + '</span>'; }).join('') + '</div>'; }

  /* ---- the teaching column ---- */
  function ran() {
    var d = xAt(T), k = P.idea, V = vAt(T);
    if (k === 5) { var a = when(GA), b = when(GB); return b == null ? '' : work([['Average speed', 'distance ÷ time'], ['', '20 ÷ ' + (b - a).toFixed(2)], ['', M.n(20 / +(b - a).toFixed(2)) + ' m/s']]); }
    if (k === 4) return R.a === 0 ? work([['Distance', 'area of the rectangle'], ['', M.n(R.u) + ' × 10'], ['', M.n(d) + ' m']]) : R.u === 0 && R.a > 0 ? work([['Distance', 'area of the triangle'], ['', '½ × 10 × ' + M.n(V)], ['', M.n(d) + ' m']]) : '';
    if (k === 6) { var q = R.u * R.u + 50 * R.a; return xAt(T) >= 25 && q >= 0 ? work([['v²', 'u² + 2as'], ['', M.n(R.u) + '² + (2 × ' + (R.a < 0 ? '(' + M.n(R.a) + ')' : M.n(R.a)) + ' × 25)'], ['', M.n(q)], ['v', '√' + M.n(q)], ['', M.n(Math.sqrt(q)) + ' m/s']]) : ''; }
    if (R.a === 0 && k < 2) return work([['Speed', 'distance ÷ time'], ['', M.n(d) + ' ÷ 10'], ['', M.n(R.u) + ' m/s']]);
    if (k > 1 && stopT() >= T) return work([['a', '(v − u) ÷ t'], ['', '(' + M.n(V) + ' − ' + M.n(R.u) + ') ÷ 10'], ['', M.n(R.a) + ' m/s²']]);
    return '';
  }
  function explore() {
    var d = M.IDEAS[P.idea];
    if (P.ref >= 0) { var r = M.REF[P.ref]; return '<div class="lb-b"><div class="lb-seg">' + M.REF.map(function (x, i) { return '<button data-ref="' + i + '" aria-pressed="' + (i === P.ref) + '">' + x[0] + '</button>'; }).join('') + '</div><dl>' + r[1].map(function (x) { return '<dt>' + x[0] + '</dt><dd>' + x[1] + '</dd>'; }).join('') + '</dl></div><div class="lb-f"><button class="line" data-act="unref">' + ic('back') + 'Back</button></div>'; }
    var w = done() ? ran() : '';
    return '<div class="lb-b"><h2>' + d.name + '</h2>' + (d.eq ? '<p class="eqn1">' + d.eq + '</p>' : '') + d.html + (w ? '<div class="box">' + w + '</div>' : '<div class="box"><b>Try it</b><p>' + d.tryit + '</p></div>') + '</div>' +
      '<div class="lb-f"><button class="line" data-act="ref">Reference</button><button class="line nxt" data-act="idea">Next idea' + ic('arrow') + '</button></div>';
  }
  function opts(k, s) {
    var ord = s.ord || (s.ord = k.o.map(function (_, i) { return i; }).sort(function () { return Math.random() - .5; }));
    return '<div class="answers">' + ord.map(function (i, n) { var bad = s.wrong && s.wrong[i], ok = (s.picked || s.solved) && i === 0; return '<button class="ans' + (bad ? ' wrong' : ok ? ' right' : s.picked || s.solved ? ' faded' : '') + '" data-o="' + i + '"' + (bad || s.picked || s.solved ? ' disabled' : '') + '><i>' + 'ABCD'[n] + '</i><span class="t">' + k.o[i] + '</span><span class="mk">' + (bad ? ic('cross') : ok ? ic('tick') : '') + '</span></button>'; }).join('') + '</div>';
  }
  function task() {
    var k = ask(), s = st(), ph = phase(), n = P.mode === 'learn' ? M.LEARN.length : s.q.length, h, f = '';
    if (s.end) return ending();
    h = '<div class="lb-b"><div class="lb-pr"><span class="prog"><i style="width:' + 100 * (s.i + (ph === 'ok' ? 1 : 0)) / n + '%"></i></span><span>' + (P.mode === 'learn' ? 'Step ' : '') + (s.i + 1) + ' of ' + n + '</span></div>';
    var msg = s.msg ? '<p class="say no">' + s.msg + '</p>' : s.hint ? '<p class="say">' + s.hint + '</p>' : '';
    if (ph === 'pick') h += '<p class="q">' + k.q + '</p>' + opts(k, s) + msg;
    if (ph === 'run') h += k.goal || k.needs ? '<p class="q">' + (k.q || k.num.q) + '</p>' + msg : '<p class="q">Press Start.</p>' + (k.o ? '<p class="sub">' + (R.t ? 'Watch the ' : 'Then watch the ') + (/velocity/.test(k.q) ? 'velocity–time' : 'distance–time') + ' graph.</p>' : '<p class="sub">' + k.say + '</p>') + msg;
    if (ph === 'type') h += '<p class="q">' + (k.q || k.num.q) + '</p>' + (k.say ? '<p class="sub">' + k.say + '</p>' : '') + '<form class="type" data-form="1"><label class="sr" for="num">' + k.num.label + ' in ' + k.num.unit + '</label><input class="big" id="num" data-at="' + P.mode + s.i + '" inputmode="decimal" autocomplete="off" value="' + (s.typed || '') + '"><span>' + k.num.unit + '</span></form>' + msg;
    if (ph === 'ok') h += '<p class="vd ok">' + ic('tick') + (s.passed ? 'The answer' : s.solved || s.picked ? 'Correct' : '') + '</p>' + (P.mode === 'check' ? '<p class="q sm">' + (k.q || k.num.q) + '</p>' : k.num ? '<p class="q sm">' + (k.q || k.num.q) + '</p>' : '') + (k.o && P.mode === 'check' ? '<p class="ansis"><b>' + k.o[0] + '</b></p>' : '') + (k.work ? work(k.work) : '') + (k.ok ? '<p>' + k.ok + '</p>' : '');
    if (ph === 'ok') f = '<button class="gold" data-act="next">' + (s.i + 1 < n ? 'Continue' : 'Finish') + ic('arrow') + '</button>';
    else { f = '<button class="quiet" data-act="skip">Skip</button>' + (k.hint ? '<button class="quiet" data-act="hint">Hint</button>' : '');
      if (ph === 'type') f += '<button class="gold" data-act="submit">Submit</button>'; if (k.goal) f += '<button class="' + (done() ? 'gold' : 'line') + '" data-act="submit"' + (done() ? '' : ' disabled') + '>Submit</button>'; }
    return h + '</div><div class="lb-f">' + f + '</div>';
  }
  function ending() {
    var s = st(), learn = P.mode === 'learn', n = learn ? M.LEARN.length : s.q.length, g = Object.keys(s.got).filter(function (i) { return s.got[i]; }).length;
    return '<div class="lb-b"><h2>' + (learn ? 'All the steps are done' : g + ' of ' + n + ' right first time') + '</h2>' + (learn ? '<p>' + g + ' of ' + n + ' right first time.</p>' : '<p>' + (g === n ? 'Every question was right first time.' : 'To practise: ' + ['reading graphs', 'using the experiment'].filter(function (_, j) { return s.q.some(function (q, i) { return !s.got[i] && !!q.graph === !j; }); }).join(' and ') + '.') + '</p>') + '</div><div class="lb-f"><button class="line" data-act="again">' + (learn ? 'Start again' : 'New questions') + '</button><button class="gold" data-mode="' + (learn ? 'check' : 'explore') + '">' + (learn ? 'Start Check' : 'Explore') + ic('arrow') + '</button></div>';
  }
  function chooser() { return '<div class="lb-b lb-ch">' + M.LABS.map(function (l, i) { return i ? '<a href="../forces-lab.html#sim=' + l[0] + '&mode=explore"><span>' + l[1] + (l[2] ? ' <small>Physics only</small>' : '') + '</span>' + ic('go') + '</a>' : '<button data-act="pick" aria-current="true"><span>' + l[1] + '</span>' + ic('tick') + '</button>'; }).join('') + '</div>'; }
  function teach() { var t = $('#teach'); t.innerHTML = P.pick ? chooser() : P.mode === 'explore' ? explore() : task(); }

  /** The control in use, so that redrawing the page does not lose the keyboard's place. */
  function held() {
    var a = document.activeElement; if (!a || !el.contains(a)) return null; if (a.id === 'num') return '#num';
    for (var n in a.dataset) if (/^(act|mode|tab|ref|o|k)$/.test(n)) return '[data-' + n + '="' + a.dataset[n] + '"]'; return null;
  }
  function hold(q) {
    if (!q) return; var a = el.querySelector(q + ':not(:disabled)');
    if (!a && phone() && phase() === 'type') return;
    a = a || [].find.call(el.querySelectorAll('.lb-teach .gold,#num,.lb-ctl .gold,.ans,.lb-f button'), function (x) { return !x.disabled && x.offsetParent; }); if (a) a.focus({ preventScroll: true });
  }
  function draw() {
    var was = held(), box = $('#num'); if (box && st() && box.dataset.at === P.mode + st().i) st().typed = box.value.replace(/["<>&]/g, '');
    var k = ask(), fig = P.mode === 'check' && k && k.graph && !st().end;
    el.dataset.mode = P.mode; el.dataset.phase = P.mode === 'explore' ? 'explore' : phase(); el.classList.toggle('figs', !!fig); el.classList.toggle('told', !!k && !!(k.goal || k.needs) && phase() === 'run'); el.classList.toggle('norun', !!k && !k.run && !k.keep && !k.goal && !k.needs && !k.graph); el.classList.toggle('sets', P.set); el.classList.toggle('picking', P.pick);
    el.querySelectorAll('.lb-modes button').forEach(function (b) { b.setAttribute('aria-selected', b.dataset.mode === P.mode); });
    $('.lb-pick').setAttribute('aria-expanded', P.pick);
    $('#tabs').innerHTML = [['d', 'Distance–time'], ['v', 'Velocity–time']].map(function (x) { return '<button data-tab="' + x[0] + '" aria-pressed="' + (P.tab === x[0]) + '">' + x[1] + '</button>'; }).join('');
    teach(); controls(); live();
    if (fig) { var b = $('#fig'), g = k.graph, w = Math.min(b.clientWidth, 860), d = g[0] === 'd'; b.innerHTML = LabGraph.draw({ w: w, h: Math.min(b.clientHeight || 260, w * .72), cls: g[0], title: d ? 'Distance–time' : 'Velocity–time', yName: d ? 'Distance' : 'Velocity', yUnit: d ? 'm' : 'm/s', top: g[2], big: g[3], pts: g[1], label: d ? 'Distance–time graph' : 'Velocity–time graph' }); }
    hold(was); if (window.LabTrial) LabTrial.phase = el.dataset.phase;
  }
  function live() { readings(); road(); graphs(); }

  /* ---- running ---- */
  var last = 0, raf = 0;
  function tick(now) {
    if (!R.on) return; R.t = Math.min(T, R.t + Math.min(.1, (now - last) / 1000) * (LabTrial.speed || 1)); last = now;
    if (done()) { R.t = T; R.on = false; draw(); if (P.mode !== 'explore' && !phone()) { var i = $('#num') || $('.lb-teach .gold'); if (i) i.focus({ preventScroll: true }); } return; }
    live(); raf = requestAnimationFrame(tick);
  }
  function start() { if (R.on) R.on = false; else { if (done()) R.t = 0; if (st()) st().msg = ''; R.on = true; P.set = false; last = performance.now(); raf = requestAnimationFrame(tick); } draw(); }
  function load() { var k = ask(), s = st(); if (k && k.set && !(P.mode === 'learn' && k.keep && R.u === k.set.u && R.a === k.set.a && done())) { setRun(k.set); if (k.keep) R.t = T; } if (k) P.tab = k.num && !k.hideV && k.graph == null && P.mode === 'learn' ? 'v' : /velocity/.test(k.q || '') ? 'v' : 'd'; if (s) s.ord = s.wrong = s.picked = s.solved = s.msg = s.hint = s.typed = s.passed = null; if (s) s.missed = false; P.set = false; }
  function mode(m) { if (m === P.mode && !P.pick) return; R.on = false; if (st()) st().R = { u: R.u, a: R.a, gates: R.gates, t: R.t, on: false }; P.mode = m; P.pick = false; P.ref = -1; P.set = false; if (m === 'check' && !P.check) P.check = { i: 0, q: M.round(), got: {} }; if (m === 'explore') setRun({ u: 4, a: 0 }); else if (st().R) { Object.assign(R, st().R); st().R = null; } else load(); draw(); }
  function next() { var s = st(), n = P.mode === 'learn' ? M.LEARN.length : s.q.length; R.on = false; if (s.i + 1 >= n) s.end = true; else { s.i++; load(); } draw(); var t = $('#teach'); t.scrollTop = 0; if (phone()) scrollTo(0, 0); }
  function win() { var s = st(); s.solved = true; s.msg = ''; if (!s.missed) s.got[s.i] = 1; R.on = false; draw(); }
  function lose(m) { var s = st(); s.msg = m; s.missed = true; draw(); }
  /** One number, with the question's own unit or none: thousands spaces or commas and any minus sign are fine. Gives [number, unit is wrong]. */
  var UNITS = { 'm': /^(m|met(re|er)s?)$/i, 'm/s': /^(m\/s|ms\^?-1|ms⁻¹|metres?persecond)$/i, 'm/s²': /^(m\/s(²|\^?2)|ms\^?-2|ms⁻²)$/i };
  function number(t, unit) {
    t = String(t).trim().replace(/[−–]/g, '-').replace(/^(-?[1-9]\d{0,2})((?:[, ]\d{3})+)(?![\d,])/, function (_, a, b) { return a + b.replace(/\D/g, ''); });
    var m = t.match(/^([-+]?(?:\d+\.?\d*|\.\d+))\s*([a-zA-Z][^,+=×÷]*)?$/); if (!m) return [NaN];
    var u = (m[2] || '').replace(/\s/g, ''); return /\d\s*(or|to|and)\s*\d/i.test(t) ? [NaN] : [+m[1], !!u && !UNITS[unit].test(u)];
  }
  function submit() {
    var k = ask(), s = st(); if (k.goal) { if (!done()) return; var why = k.goal({ u: R.u, a: R.a, x: xAt(T) }); return why ? lose(why) : win(); }
    var raw = $('#num').value, got = number(raw, k.num.unit), v = got[0]; s.typed = raw.replace(/["<>&]/g, '');
    if (isNaN(v)) { s.msg = !raw.trim() ? 'Type a number first.' : /\d\s*,\s*\d/.test(raw) ? 'Use a point for decimals, such as 2.5.' : 'Type one number, such as 2.5.'; draw(); }
    else if (got[1]) { s.msg = 'Give the answer in ' + k.num.unit + '.'; draw(); }
    else if (Math.abs(v - k.num.v) <= (k.num.tol || 1e-6)) win(); else lose((k.num.bad && k.num.bad[v]) || k.num.no);
    var i = $('#num'); if (i) { i.focus({ preventScroll: true }); i.select(); }
  }
  function menu(b) { var m = $('.menu'); if (m) { m.remove(); b.setAttribute('aria-expanded', false); return; } b.setAttribute('aria-expanded', true); b.closest('.me').insertAdjacentHTML('beforeend', '<div class="menu">' + $('.nav').innerHTML + '</div>'); }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!e.target.closest('.me') && $('.menu')) $('.menu').remove(); if (!b || b.disabled) return; var d = b.dataset, s = st(), k = ask();
    if (d.mode) return mode(d.mode); if (d.tab) { P.tab = d.tab; return draw(); } if (d.ref) { P.ref = +d.ref; return draw(); }
    if (d.o != null) { var i = +d.o; if (i === 0) { s.msg = s.hint = ''; s.picked = true; if (k.run) { if (!s.missed) s.got[s.i] = 1; draw(); } else win(); } else { s.wrong = s.wrong || {}; s.wrong[i] = 1; lose(k.w[i]); } return; }
    switch (d.act) {
      case 'start': return start();
      case 'reset': R.on = false; R.t = 0; if (s) s.msg = ''; return draw();
      case 'settings': P.set = !P.set; return draw();
      case 'pick': R.on = false; P.pick = !P.pick; return draw();
      case 'idea': P.idea = (P.idea + 1) % M.IDEAS.length; R.on = false; R.t = 0; return draw();
      case 'ref': P.ref = 0; return draw(); case 'unref': P.ref = -1; return draw();
      case 'submit': return submit(); case 'next': return next();
      case 'hint': s.hint = k.hint; s.msg = ''; return draw();
      case 'skip': s.missed = true; if (P.mode === 'check') { s.passed = true; s.solved = true; R.on = false; return draw(); } return next();
      case 'again': if (P.mode === 'learn') P.learn = { i: 0, got: {} }; else P.check = { i: 0, q: M.round(), got: {} }; load(); return draw();
      case 'tools': return LKT.open(0); case 'nav': return menu(b);
    }
  });
  document.addEventListener('submit', function (e) { e.preventDefault(); submit(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { if ($('.menu')) $('.menu').remove(); if (P.pick) { P.pick = false; draw(); } } });
  document.addEventListener('input', function (e) {
    var k = e.target.dataset.k; if (!k) return; R[k] = +e.target.value; R.t = 0; R.on = false; if (st()) st().msg = '';
    var i = e.target, p = (i.value - i.min) / (i.max - i.min) * 100, z = i.min < 0 ? 50 : 0, t = k === 'u' ? f1(R.u) + ' m/s' : fa(R.a) + ' m/s²';
    i.style.setProperty('--a', Math.min(p, z) + '%'); i.style.setProperty('--b', Math.max(p, z) + '%'); i.setAttribute('aria-valuetext', t); $('#v-' + k).textContent = t; live(); teach();
    var g = $('[data-act=start]'); g.innerHTML = ic('play') + 'Start'; g.className = 'gold go'; $('[data-act=reset]').disabled = true;
  });
  /** A new width can change the layout; a new height (a phone's keyboard) must leave the typing box alone. */
  var wide = 0;
  function fit() { var w = el.clientWidth, was = phone(); el.classList.toggle('slim', w <= 760); if (w === wide && was === phone()) return live(); wide = w; draw(); }
  addEventListener('resize', fit); if (window.ResizeObserver) new ResizeObserver(function () { if (el.clientWidth !== wide) fit(); }).observe(el);
  window.LabTrial = { R: R, P: P, draw: draw, speed: 1 };
  bar(); frame(); fit(); var h = /mode=(\w+)/.exec(location.hash); if (h && /^(learn|check)$/.test(h[1])) mode(h[1]); else draw(); document.fonts && document.fonts.ready.then(draw);
})();
