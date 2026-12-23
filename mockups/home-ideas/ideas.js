/* Shared parts for the ten Home ideas: the student, what to do next, icons, the menu, the galaxy and the strip that moves between ideas. */
window.H = (function () {
  'use strict';
  var T = CHLOE.topics, SITE = '../student/?as=chloe';
  var IDEAS = [['galaxy', 'Full-screen galaxy'], ['window', 'Galaxy beside the work'], ['islands', 'Topic islands'], ['trail', 'Trail'], ['cards', 'Three cards'],
    ['showcase', 'Topic showcase'], ['wheel', 'Progress wheel'], ['session', 'Session builder'], ['marks', 'Exam marks'], ['question', 'Straight to a question']];
  /* what the live student view offers Chloe, in its own order. min = its own time; the exam question's time is a guess */
  var TASKS = [
    { k: 'Review', s: 'S67', t: 1, n: 'Momentum and safety', why: 'Your last check was 2/5 on Sat\u00a019\u00a0Dec', len: '5 questions', min: 5, btn: 'Start the check' },
    { k: 'Learn', s: 'S32', t: 4, n: 'Conduction, convection and radiation', why: 'Your last check was 2/10 on Mon\u00a014\u00a0Dec', len: '7 steps', min: 7, btn: 'Start learning' },
    { k: 'Check', s: 'S18', t: 2, n: 'Series circuits', why: 'Your last check was 3/5 on Wed\u00a025\u00a0Nov', len: '10 questions', min: 10, btn: 'Start the check' },
    { k: 'Exam questions', s: 'S2', t: 1, n: 'Speed', why: 'Forces exam questions: 63%', len: '', min: 8, btn: 'Open the questions' },
    { k: 'Check', s: 'S1', t: 1, n: 'Scalars and vectors', why: 'Your latest result is 58%', len: '10 questions', min: 10, btn: 'Start the check' },
    { k: 'Check', s: 'S33', t: 4, n: 'Radiation and insulation', why: 'Next in Energy', len: '10 questions', min: 10, btn: 'Start the check' }];
  var I = {
    go: '<path d="M9 5l7 7-7 7"/>', arrow: '<path d="M4 12h16M14 6l6 6-6 6"/>', back: '<path d="M15 5l-7 7 7 7"/>', down: '<path d="M5 9l7 7 7-7"/>', tick: '<path d="M4.500 12.500l5 5L20 6.500"/>', cross: '<path d="M6 6l12 12M18 6L6 18"/>',
    calc: '<rect x="5" y="2.500" width="14" height="19" rx="2.500"/><path d="M8.500 7h7M8.500 12h.01M12 12h.01M15.500 12h.01M8.500 16.500h.01M12 16.500h.01M15.500 16.500h.01"/>',
    paper: '<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 8h8M8 12h8M8 16h5"/>', lab: '<path d="M9 3h6M10 3v6l-5.500 9.500a1.800 1.800 0 001.600 2.500h11.800a1.800 1.800 0 001.600-2.500L14 9V3M7.500 15h9"/>',
    skill: '<path d="M4 20h16M5 20v-6h4v6M10 20V9h4v11M15 20V4h4v16"/>', book: '<path d="M12 6c-2-1.500-5-2-9-2v14c4 0 7 .500 9 2 2-1.500 5-2 9-2V4c-4 0-7 .500-9 2zM12 6v14"/>', plan: '<rect x="3.500" y="5" width="17" height="15.500" rx="3"/><path d="M3.500 10h17M8 3v4M16 3v4"/>',
    star: '<path d="M12 2.500c.700 6 3.500 8.800 9.500 9.500-6 .700-8.800 3.500-9.500 9.500-.700-6-3.500-8.800-9.500-9.500 6-.700 8.800-3.500 9.500-9.500z"/>', swap: '<path d="M4 9h14M14 5l4 4-4 4M20 15H6M10 11l-4 4 4 4"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.500 2"/>', shuffle: '<path d="M4 7h3.500l9 10H20M4 17h3.500l2.700-3M13.700 10l2.800-3H20M17.500 4.500L20 7l-2.500 2.500M17.500 14.500L20 17l-2.500 2.500"/>'
  };
  function icon(n) { return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + I[n] + '</svg>'; }
  var LOGO = '<svg class="logo" viewBox="0 0 44 40" aria-hidden="true"><g transform="rotate(-24 22 20)"><ellipse class="o" cx="22" cy="20" rx="20" ry="11"/><ellipse class="o" cx="22" cy="20" rx="11" ry="6"/><circle class="d" cx="22" cy="20" r="4"/><circle class="m" cx="41" cy="17" r="3.400"/></g></svg>';
  var GALAXY = '../lightkeeper/map.html';
  var DOORS = [['Galaxy', 'star', GALAXY], ['Topics', 'book', SITE + '#topics'], ['Exam questions', 'paper', SITE + '#exams'], ['Labs', 'lab', SITE + '#labs'], ['Skills', 'skill', SITE + '#skills'], ['Plan', 'plan', SITE + '#plan']];
  function img(t, big) { return '<img class="em" src="../student/img/topic-' + t + (big ? '-big' : '') + '.webp" alt="">'; }
  function star(s) { return SITE + '#star/' + s; }
  function topic(t) { return SITE + '#topic/' + t; }
  function band(p) { return p == null ? 'n' : p < 40 ? 0 : p < 60 ? 1 : p < 80 ? 2 : 3; }
  function gold(x, words) { return '<a class="gold" href="' + star(x.s) + '"><span>' + (words || x.btn) + '</span>' + icon('arrow') + '</a>'; }
  /** What to do on a star: what the site already offers, or the usual step for its stage. */
  function kind(s) { var x = TASKS.filter(function (k) { return k.s === s.id && k.k !== 'Exam questions'; })[0]; return x ? x.k : s.f ? 'Review' : s.st < 2 ? 'Learn' : 'Check'; }
  function dots(v) { var h = ''; for (var i = 0; i < 5; i++) h += '<i><b style="width:' + Math.round(100 * Math.max(0, Math.min(1, (v || 0) - i))) + '%"></b></i>'; return '<span class="dots">' + h + '</span>'; }
  function doors(skip) { return DOORS.filter(function (d) { return (skip || []).indexOf(d[0]) < 0; }).map(function (d) { return '<a href="' + d[2] + '">' + icon(d[1]) + '<span>' + d[0] + '</span></a>'; }).join(''); }
  /** The usual menu along the top. */
  function top(cls) {
    return '<header class="bar ' + (cls || '') + '"><a class="brand" href="#">' + LOGO + 'Cosmos</a><nav class="nav" aria-label="Main"><a href="#" aria-current="page">Home</a>' + DOORS.map(function (d) { return '<a href="' + d[2] + '">' + d[0] + '</a>'; }).join('') + '</nav>' + me() + '</header>';
  }
  function me() { return '<div class="me"><button class="line">' + icon('calc') + 'Tools</button><button class="who">Chloe' + icon('down') + '</button></div>'; }

  /* ---- the galaxy, as Chloe has lit it ---- */
  function spark(R, r) { return 'M0 ' + -R + 'Q' + r + ' ' + -r + ' ' + R + ' 0Q' + r + ' ' + r + ' 0 ' + R + 'Q' + -r + ' ' + r + ' ' + -R + ' 0Q' + -r + ' ' + -r + ' 0 ' + -R + 'z'; }
  var TIP = [[588, 62, 'middle'], [1056, 148, 'start'], [1334, 428, 'end'], [1098, 590, 'start'], [828, 690, 'start'], [392, 676, 'start'], [34, 372, 'start'], [84, 176, 'start']];
  function galaxy(o) {
    o = o || {};
    var h = '<svg class="gx" viewBox="0 0 1344 756" preserveAspectRatio="' + (o.fit || 'xMidYMid slice') + '" role="group" aria-label="Your galaxy"><g class="zoom"><image href="img/galaxy.webp" width="1344" height="756"/>';
    T.forEach(function (t, i) {
      var p = TIP[i];
      h += '<g class="arm" data-t="' + t.t + '"><polyline class="hit" points="' + t.stars.map(function (s) { return s.x + ',' + s.y; }).join(' ') + '"/>';
      t.stars.forEach(function (s) {
        h += '<g class="st s' + s.st + (s.f ? ' due' : '') + '" data-s="' + s.id + '" transform="translate(' + s.x + ' ' + s.y + ')">' + (s.st < 2 ? '<circle r="' + (s.st ? 3 : 2.6) + '"/>' : '<path d="' + spark(s.st === 3 ? 13 : 8, 1.3) + '"/><circle r="' + (s.st === 3 ? 2.6 : 1.9) + '"/>') + (s.f ? '<circle class="ring" r="17"/>' : '') + '</g>';
      });
      h += '<text class="tip" x="' + p[0] + '" y="' + p[1] + '" text-anchor="' + p[2] + '"><tspan class="tn">' + t.n + '</tspan><tspan class="tc" dx="8">' + t.lit + '/' + t.of + '</tspan></text></g>';
    });
    return h + '<g class="names"></g></g></svg>';
  }
  /** Screen pixels for one unit of the galaxy picture, and arm names kept at one size on screen. */
  function unit(svg) { var b = svg.getBoundingClientRect(); return Math[/meet/.test(svg.getAttribute('preserveAspectRatio')) ? 'min' : 'max'](b.width / 1344, b.height / 756); }
  function label(svg) { var k = parseFloat((/scale\(([\d.]+)/.exec(svg.dataset.base || '') || [])[1] || 1); svg.style.setProperty('--tip', 18 / unit(svg) / k + 'px'); }
  /** Move in on one arm and name its stars; t = 0 goes back to the whole galaxy. */
  function look(svg, t, o) {
    o = o || {}; var z = svg.querySelector('.zoom'), nm = svg.querySelector('.names'), k = 1;
    svg.classList.toggle('near', !!t); nm.innerHTML = '';
    svg.querySelectorAll('.arm').forEach(function (a) { a.classList.toggle('on', +a.dataset.t === t); });
    if (!t) { z.style.transform = svg.dataset.base || ''; label(svg); return; }
    var s = T[t - 1].stars, xs = s.map(function (a) { return a.x; }), ys = s.map(function (a) { return a.y; }), x0 = Math.min.apply(0, xs), x1 = Math.max.apply(0, xs), y0 = Math.min.apply(0, ys), y1 = Math.max.apply(0, ys);
    /* box = the clear part of the screen to fill, as [left, top, right, bottom] pixels from the galaxy's own corner */
    var bx = svg.getBoundingClientRect(), u = unit(svg), vw = bx.width / u, vh = bx.height / u, q = o.box || [150, 70, bx.width - 150, bx.height - 60];
    function ux(px) { return 672 + (px - bx.width / 2) / u; } function uy(py) { return 378 + (py - bx.height / 2) / u; }
    k = Math.max(.7, Math.min(2.4, (ux(q[2]) - ux(q[0])) / (x1 - x0), (uy(q[3]) - uy(q[1])) / (y1 - y0)));
    var cx = (ux(q[0]) + ux(q[2])) / 2, cy = (uy(q[1]) + uy(q[3])) / 2, mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
    z.style.transform = 'translate(' + (cx - k * mx) + 'px,' + (cy - k * my) + 'px) scale(' + k + ')';
    /* names where they fit: to the right or left of their star, never on another name or star */
    var fs = 16 / u / k, taken = s.map(function (a) { return [a.x - 6, a.y - 6, a.x + 6, a.y + 6]; }), out = '';
    (o.avoid || []).forEach(function (e) { var b = e.getBoundingClientRect(), g = 8; if (b.width) taken.push([(ux(b.left - bx.left - g) - cx) / k + mx, (uy(b.top - bx.top - g) - cy) / k + my, (ux(b.right - bx.left + g) - cx) / k + mx, (uy(b.bottom - bx.top + g) - cy) / k + my]); });
    function first(a) { return a.f ? 0 : TASKS.some(function (x) { return x.s === a.id; }) ? 1 : 2; }
    s.slice().sort(function (a, b) { return first(a) - first(b); }).forEach(function (a) {
      var w = a.n.length * fs * .56, g = 15, c = [], left = a.x < mx ? 1 : 0;
      [0, .8, -.8, 1.5, -1.5, 2.2, -2.2].forEach(function (d) { [left, 1 - left].forEach(function (l) { c.push([a.x + (l ? -1 : 1) * (Math.abs(d) > 1 ? 4 : g), a.y + d * fs, l ? 'end' : 'start']); }); if (d) c.push([a.x, a.y + d * fs * 1.1, 'middle']); });
      for (var i = 0; i < c.length; i++) { var L = c[i][2] === 'start' ? c[i][0] : c[i][2] === 'end' ? c[i][0] - w : c[i][0] - w / 2, b = [L, c[i][1] - fs * .56, L + w, c[i][1] + fs * .56];
        var sx = cx + k * (L - mx), ex = cx + k * (L + w - mx), sy = cy + k * (b[1] - my), ey = cy + k * (b[3] - my);
        if (sx < 672 - vw / 2 + 10 || ex > 672 + vw / 2 - 10 || sy < 378 - vh / 2 + 6 || ey > 378 + vh / 2 - 6) continue;
        if (!taken.some(function (q) { return b[0] < q[2] && b[2] > q[0] && b[1] < q[3] && b[3] > q[1]; })) { taken.push(b); out += '<text x="' + c[i][0] + '" y="' + (c[i][1] + fs * .34) + '" text-anchor="' + c[i][2] + '" font-size="' + fs + '">' + a.n + '</text>'; return; } }
    });
    nm.innerHTML = out;
  }
  /** Puts the page in place, with the strip for moving between ideas along the bottom. */
  function page(n, html) {
    document.title = IDEAS[n - 1][1] + ' · Home ideas'; document.body.className = 'i-' + IDEAS[n - 1][0];
    var p = IDEAS[(n + 8) % 10], q = IDEAS[n % 10];
    document.body.innerHTML = '<div id="page">' + html + '</div><nav class="strip" aria-label="Home ideas"><a href="' + p[0] + '.html" aria-label="Previous idea">' + icon('back') + '</a><b>' + n + '. ' + IDEAS[n - 1][1] + '</b><a href="' + q[0] + '.html" aria-label="Next idea">' + icon('go') + '</a><a class="all" href="index.html">All ten</a></nav>';
  }
  addEventListener('keydown', function (e) { var n = IDEAS.findIndex(function (x) { return document.body.className === 'i-' + x[0]; }); if (n < 0 || /INPUT|BUTTON/.test((document.activeElement || {}).tagName)) return; if (e.key === 'ArrowRight') location.href = IDEAS[(n + 1) % 10][0] + '.html'; if (e.key === 'ArrowLeft') location.href = IDEAS[(n + 9) % 10][0] + '.html'; });
  return { T: T, TASKS: TASKS, IDEAS: IDEAS, SITE: SITE, GALAXY: GALAXY, icon: icon, LOGO: LOGO, img: img, star: star, kind: kind, topic: topic, band: band, gold: gold, dots: dots, doors: doors, top: top, me: me, galaxy: galaxy, look: look, page: page, spark: spark,
    lit: T.reduce(function (a, t) { return a + t.lit; }, 0), of: T.reduce(function (a, t) { return a + t.of; }, 0) };
})();
