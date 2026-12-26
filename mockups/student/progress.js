/* Progress over time, the fourth view of My results (dashboard.html#results/progress/<topic, core skill, or nothing for all>), John, 26 Dec:
   key ideas started and made strong, average confidence for each topic, and exam results, each against the date. results.js draws the page round it.
   Results carry their own dates, so the first and last parts are worked out each time and nothing extra is saved. Ratings don't, so each day one
   changes the topic's new average is kept in Stu.mine.confLog: {"2026-12-26": {"1": 3.4, "s2": 4}}, 0 when a topic has no rating left. */
window.Progress = (function () {
  'use strict';
  var S = Stu, D = Dash, DAY = 86400000, TOPICS = [1, 2, 3, 4, 5, 6, 7, 8], SKILLS = ['s1', 's2', 's3', 's4'], SHOWN = 6, LAST = 12, all = false;
  function esc(t) { return QText.esc(t).replace(/\S+ = \S+/g, '<span class="nw">$&</span>'); }
  function short(t) { return S.date(t).replace(/^\S+ /, ''); }
  function n1(x) { return (Math.round(x * 10) / 10).toFixed(1); }
  function count(n, what) { return n + ' ' + what + (n === 1 ? '' : 's'); }
  function facts(t) { return t.charAt ? D.skill(+t.charAt(1)) : D.facts(t); }
  function named(id) { return S.by[id] ? S.name(id) : D.CORE[id].n; }

  /* ---- when each key idea was started and first made strong. A strong one stays strong here, as on the Map ---- */
  function reached(t) {
    var core = !!t.charAt, stars = core ? LK_SKILL_STARS.filter(function (s) { return s.skill === +t.charAt(1); }) : t ? S.starsOf(t) : S.STARS.filter(function (s) { return S.starsOf(s.t).indexOf(s) >= 0; });
    var ev = [], begun = 0, strong = 0;
    stars.forEach(function (s) {
      var l = (core ? D.skillChecks(s.id) : S.onStar(s.id)).slice().sort(function (a, b) { return a.t - b.t; }), on = 0, got = 0;
      l.forEach(function (r, i) {
        if (got || (l[i + 1] && l[i + 1].t === r.t)) return;
        var x = CosmosStars.star(l.slice(0, i + 1), S.target(), r.t, S.examDate());
        if (!on && (x.stage || x.tries || x.tested)) { on = 1; begun++; ev.push({ t: r.t, id: s.id, on: 1 }); }
        if (x.stage === 3) { got = 1; strong++; ev.push({ t: r.t, id: s.id, strong: 1 }); }
      });
    });
    /* a core skill also counts as tried from its first exam question, as on Home */
    if (core) { var P = facts(t).points; stars.forEach(function (s) { var l = (P[s.id] || { l: [] }).l, first = Math.min.apply(null, l.map(function (r) { return r.t; })), e = ev.filter(function (v) { return v.id === s.id && v.on; })[0]; if (!l.length) return; if (e) e.t = Math.min(e.t, first); else { begun++; ev.push({ t: first, id: s.id, on: 1 }); } }); }
    var days = {}, l = [];
    ev.sort(function (a, b) { return a.t - b.t; }).forEach(function (e) { var k = S.date(e.t) + Math.floor(e.t / DAY / 90), d = days[k]; if (!d) l.push(d = days[k] = { t: e.t, on: 0, strong: [] }); if (e.on) d.on++; else d.strong.push(e.id); });
    var a = 0, b = 0; l.forEach(function (d) { d.begun = a += d.on; d.all = b += d.strong.length; });
    return { of: stars.length, begun: begun, strong: strong, days: l };
  }

  /* ---- average confidence ---- */
  function today() { return new Date(Date.now() + 8 * 3600000).toISOString().slice(0, 10); }
  function at(day) { return Date.parse(day + 'T04:00:00Z'); }
  function trail(t) { var o = S.mine.confLog || {}; return Object.keys(o).sort().filter(function (d) { return o[d][t] !== undefined; }).map(function (d) { return { t: at(d), v: o[d][t] }; }); }
  /** Keep today's average for any topic or core skill whose ratings have changed since the last one kept. */
  function log() {
    var o = S.mine.confLog || {}, d = today(), was = JSON.stringify(o);
    TOPICS.concat(SKILLS).forEach(function (t) {
      var l = trail(t), last = l.length ? l[l.length - 1].v : 0, m = Math.round((facts(t).mean || 0) * 10) / 10;
      if (Math.abs(m - last) > .05) (o[d] = o[d] || {})[t] = m;
      if (o[d] && o[d][t] !== undefined) { l = trail(t); if (l.length > 1 && l[l.length - 2].v === o[d][t]) delete o[d][t]; if (!Object.keys(o[d]).length) delete o[d]; }     // changed and changed back on one day
    });
    /* the newest 100 days: this shares its room in the Sheet with the planner and paused quizzes (hub thread, 26 Dec) */
    Object.keys(o).sort().slice(0, -100).forEach(function (k) { delete o[k]; });
    if (JSON.stringify(o) !== was) { S.mine.confLog = o; S.save(); }
  }

  /* ---- drawing: places are percentages, so the chart fits any width and its words keep their size ---- */
  function plot(o) {
    var w = Math.max(1, o.to - o.from), x = function (t) { return Math.max(0, Math.min(100, 100 * (t - o.from) / w)); }, y = function (v) { return 100 - 100 * (v - o.low) / (o.high - o.low); };
    var ticks = o.names ? [] : o.few ? [0, 1] : [0, 1 / 3, 2 / 3, 1], p = o.draw(x, y);
    if (!o.names && w < 5 * DAY) ticks = [0, 1];
    return '<div class="pg-ch' + (o.few ? ' pg-mini' : '') + '"><div class="pg-pl" style="height:' + o.tall + 'px" role="img" tabindex="0" aria-label="' + esc(o.say) + '">' +
      o.grid.map(function (g) { return '<i class="pg-gd" style="top:' + y(g[0]) + '%"></i><span class="pg-y" style="top:' + y(g[0]) + '%">' + g[1] + '</span>'; }).join('') +
      '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' + p.lines + '</svg><i class="pg-at" hidden></i>' + (p.marks || '') +
      '<div class="pg-tip" hidden></div>' + o.tips.map(function (q) { return '<i class="pg-pt" data-x="' + x(q.t).toFixed(2) + '"' + (q.low ? ' data-low="1"' : '') + ' hidden>' + q.say + '</i>'; }).join('') + '</div>' +
      '<div class="pg-x">' + ticks.map(function (k) { return '<span style="left:' + 100 * k + '%">' + (k === 1 ? 'Today' : short(o.from + k * w)) + '</span>'; }).join('') + (o.names || []).map(function (g, i) { return '<span class="pg-nm' + ((o.names.length - 1 - i) % Math.ceil(o.names.length / 4) ? ' pg-hide' : '') + '" style="left:' + x(i) + '%">' + g + '</span>'; }).join('') + '</div></div>';
  }
  function path(c, d) { return '<path class="' + c + '" d="' + d + '" vector-effect="non-scaling-stroke"/>'; }
  function key(l) { return '<ul class="r-key pg-key">' + l.map(function (k) { return '<li><i class="' + k[0] + '"></i>' + k[1] + '</li>'; }).join('') + '</ul>'; }
  function part(title, sum, keys, body) { return '<section class="pg"><div class="pg-hd"><h3>' + title + '</h3>' + (sum ? '<p>' + sum + '</p>' : '') + (keys || '') + '</div>' + body + '</section>'; }
  function none(text, go) { return '<div class="pg-no"><p>' + text + '</p>' + (go || '') + '</div>'; }

  function ideas(t) {
    var r = reached(t), what = t.charAt ? 'Core skills' : 'Key ideas', now = Date.now();
    if (!r.days.length) return part(what, '', '', none('No quizzes yet', t.charAt ? '' : '<a class="line" href="#map' + (t ? '/' + t : '') + '">Choose a key idea</a>'));
    var from = Math.min(r.days[0].t - DAY / 2, now - 3 * DAY), top = [2, 4, 6, 8, 10, 16, 20, 30, 40, 60, 80, 100].filter(function (n) { return n >= r.begun; })[0], won = r.days.filter(function (d) { return d.strong.length; }).reverse();
    function steps(k, x, y) { var d = 'M0 ' + y(0); r.days.forEach(function (q) { d += 'H' + x(q.t).toFixed(2) + 'V' + y(q[k]).toFixed(2); }); return d + 'H100'; }
    return part(what, '<b>' + r.strong + '</b> strong and <b>' + (r.begun - r.strong) + '</b> started, out of ' + r.of, key([['pg-k1', 'Strong'], ['pg-k2', 'Started']]),
      plot({ from: from, to: now, low: 0, high: top, tall: 170, grid: [[0, 0], [top / 2, top / 2], [top, top]], say: what + ' over time: ' + r.strong + ' strong and ' + (r.begun - r.strong) + ' started now, from ' + S.date(r.days[0].t),
        draw: function (x, y) { var a = steps('begun', x, y), b = steps('all', x, y); return { lines: path('pg-f2', a + 'V100H0Z') + (r.strong ? path('pg-f1', b + 'V100H0Z') + path('pg-l1', b) : '') + path('pg-l2', a) }; },
        tips: r.days.map(function (q) { return { t: q.t, say: '<b>' + S.date(q.t) + '</b>' + (q.strong.length ? '<span>Made strong: ' + q.strong.slice(0, 3).map(named).map(esc).join(', ') + (q.strong.length > 3 ? ' and ' + (q.strong.length - 3) + ' more' : '') + '</span>' : '') + (q.on ? '<span>' + q.on + ' newly started</span>' : '') + '<span>In all: ' + q.all + ' strong, ' + (q.begun - q.all) + ' started</span>' }; }) }) +
      (won.length ? '<h4>Made strong</h4><ul class="pg-won">' + (all ? won : won.slice(0, SHOWN)).map(function (d) { return '<li><b>' + S.date(d.t) + '</b><span>' + d.strong.map(function (id) { var u = S.by[id] ? '#star/' + id : D.coreUrl(id); return u ? '<a href="' + u + '">' + esc(named(id)) + '</a>' : '<span>' + esc(named(id)) + '</span>'; }).join('') + '</span></li>'; }).join('') + '</ul>' + (won.length > SHOWN ? '<button class="line" data-progress="all" aria-expanded="' + all + '">' + (all ? 'Show fewer' : 'Show all ' + won.length + ' days') + '</button>' : '') : ''));
  }

  function change(l) { var a = l[0], b = l[l.length - 1], d = Math.round(b.v * 10) - Math.round(a.v * 10); return l.length < 2 ? 'First rated ' + short(a.t) : (d ? (d > 0 ? 'Up ' : 'Down ') + n1(Math.abs(d) / 10) : 'Same') + ' since ' + short(a.t); }
  function confLine(l, from, tall, name, few) {
    var now = Date.now(), end = l[l.length - 1];
    return plot({ from: from, to: now, low: 1, high: 5, tall: tall, few: few, grid: few ? [[1, 1], [5, 5]] : [[1, 1], [2, 2], [3, 3], [4, 4], [5, 5]], say: name + ': average confidence ' + n1(end.v) + ' out of 5. ' + change(l),
      draw: function (x, y) { return { lines: path('pg-lc', l.map(function (p, i) { return (i ? 'L' : 'M') + x(p.t).toFixed(2) + ' ' + y(p.v).toFixed(2); }).join('') + 'H100'), marks: (few ? [end] : l).map(function (p) { return '<i class="pg-dc" style="left:' + x(p.t) + '%;top:' + y(p.v) + '%"></i>'; }).join('') }; },
      tips: l.map(function (p) { return { t: p.t, say: '<b>' + S.date(p.t) + '</b><span>' + n1(p.v) + ' out of 5</span>' }; }) });
  }
  function conf(t) {
    function live(k) { return trail(k).filter(function (p) { return p.v; }); }
    var by = {}, on = (t ? [t] : TOPICS).filter(function (k) { by[k] = live(k); return by[k].length && facts(k).mean; }), title = 'Average confidence', rate = '<a class="line" href="#results/conf' + (t ? '/' + t : '') + '">Rate your confidence</a>';
    if (!on.length) return part(title, '', '', none('Not rated yet', rate));
    var from = Math.min.apply(null, on.map(function (k) { return by[k][0].t; }).concat(Date.now() - 3 * DAY));
    if (t) return part(title, '<b>' + n1(by[t][by[t].length - 1].v) + '</b> out of 5. ' + change(by[t]), '', confLine(by[t], from, 150, title));
    return part(title, 'Out of 5', '', '<div class="pg-8">' + TOPICS.map(function (k) {
      var l = by[k], ok = on.indexOf(k) >= 0;
      return '<div class="pg-t"><a href="#results/' + (ok ? 'progress' : 'conf') + '/' + k + '"><b>' + S.TOPICS[k] + '</b><span>' + (ok ? n1(l[l.length - 1].v) : '–') + '</span></a><small>' + (ok ? change(l) : 'Not rated yet') + '</small>' + (ok ? confLine(l, from, 76, S.TOPICS[k], true) : '') + '</div>';
    }).join('') + '</div>');
  }

  function exams(t) {
    if (t.charAt) return '';
    var l = D.tests().map(function (x) { return Object.assign({}, x); }).filter(function (x) { return x.of && (!t || x.topic === t); }).sort(function (a, b) { return a.t - b.t; }), title = 'Exam results', G = COSMOS_GRADES[LK_ROUTE], goal = -1;
    if (!l.length) return part(title, '', '', none('No exams or papers yet', '<a class="line" href="#exams' + (t ? '/' + t : '') + '">' + (t ? S.TOPICS[t] + ' exam questions' : 'Exams') + '</a>'));
    function counts(x) { return x.of >= S.RULES.graded && !x.loose; }
    function pct(x) { return 100 * x.got / x.of; }
    if (S.mine.target) G.grades.forEach(function (g, i) { if (parseInt(g, 10) === S.mine.target && goal < 0) goal = i; });
    var sum = 0, n = 0, run = [], a = D.average(), some;
    l.forEach(function (x) { if (counts(x)) { sum += pct(x); n++; } x.avg = n ? sum / n : null; });
    l = l.slice(-LAST); some = l.some(function (x) { return !counts(x); });     // one column each, in order: dates alone would pile up the tests of one month
    l.forEach(function (x, i) { x.i = i; if (x.avg != null) run.push({ t: i, v: x.avg }); });
    var line = !t && n > 1;
    return part(title, !t && a ? 'Average grade <b>' + a.grade + '</b> from ' + count(a.n, 'exam') : '', key([].concat(l.some(counts) ? [['pg-k3', 'Estimated grade']] : [], some ? [['pg-k4', 'Not in your average']] : [], line ? [['pg-k5', 'Average so far']] : [], goal >= 0 ? [['pg-k6', 'Target grade ' + G.grades[goal]]] : [])),
      plot({ from: -.5, to: l.length - .5, names: l.map(function (x) { return short(x.t); }), low: 0, high: 100, tall: 210, grid: [[0, '0%'], [50, '50%'], [100, '100%']], say: 'Exam results over time: ' + l.map(function (x) { return x.name + ', ' + S.date(x.t) + ', ' + Math.round(pct(x)) + '%' + (counts(x) ? ', grade ' + D.grade(Math.round(pct(x))) : ''); }).join('; '),
        draw: function (x, y) { return { lines: (goal >= 0 ? path('pg-lg', 'M0 ' + y(G.pct[goal]) + 'H100') : '') + (line ? path('pg-la', run.map(function (p, i) { return (i ? 'L' : 'M') + x(p.t).toFixed(2) + ' ' + y(p.v).toFixed(2); }).join('')) : ''),
          marks: l.map(function (e) { return '<i class="' + (counts(e) ? 'pg-ex' : 'pg-lo') + '" style="left:' + x(e.i) + '%;top:' + y(pct(e)) + '%">' + (counts(e) ? D.grade(Math.round(pct(e))) : '') + '</i>'; }).join('') }; },
        tips: l.map(function (x) { return { t: x.i, low: pct(x) > 50, say: '<b>' + S.date(x.t) + '</b><span>' + esc(x.name) + '</span><span>' + x.got + ' / ' + x.of + ', ' + Math.round(pct(x)) + '%' + (counts(x) ? ', grade ' + D.grade(Math.round(pct(x))) : '') + '</span>' + (counts(x) ? '' : '<span>' + (x.of < S.RULES.graded ? 'Under ' + S.RULES.graded + ' marks' : 'Untimed or part finished') + '</span>') }; }) }));
  }

  function body(t) { log(); return ideas(t) + conf(t) + exams(t); }

  /* ---- using it: the nearest date to the mouse, finger or arrow keys ---- */
  function show(pl, i) {
    var pts = pl.querySelectorAll('.pg-pt'), here = pts[i], tip = pl.querySelector('.pg-tip'), line = pl.querySelector('.pg-at'), x = +here.dataset.x;
    pl.dataset.i = i; tip.innerHTML = [].filter.call(pts, function (p) { return p.dataset.x === here.dataset.x; }).map(function (p) { return p.innerHTML; }).join(''); tip.hidden = line.hidden = false; tip.style.top = here.dataset.low ? 'auto' : ''; tip.style.bottom = here.dataset.low ? '8px' : ''; line.style.left = x + '%';
    var w = pl.clientWidth, c = x / 100 * w, tw = tip.offsetWidth, left = c + 12 + tw <= w ? c + 12 : c - 12 - tw >= -40 ? c - 12 - tw : Math.max(-40, Math.min(w - tw, c - tw / 2)); tip.style.left = left + 'px';
  }
  function hide(pl) { pl.querySelector('.pg-tip').hidden = pl.querySelector('.pg-at').hidden = true; delete pl.dataset.i; }
  function near(e) {
    var pl = e.target.closest && e.target.closest('.pg-pl'); document.querySelectorAll('.pg-pl[data-i]').forEach(function (o) { if (o !== pl && o !== document.activeElement) hide(o); }); if (!pl) return;
    var b = pl.getBoundingClientRect(), x = 100 * (e.clientX - b.left) / b.width, best = 0, d = 1e9; pl.querySelectorAll('.pg-pt').forEach(function (p, i) { var g = Math.abs(p.dataset.x - x); if (g < d) { d = g; best = i; } }); if (String(best) !== pl.dataset.i) show(pl, best);
  }
  document.addEventListener('pointermove', near); document.addEventListener('pointerdown', near);
  document.addEventListener('focusout', function (e) { if (e.target.classList.contains('pg-pl')) hide(e.target); });
  document.addEventListener('keydown', function (e) {
    var pl = e.target; if (!pl.classList || !pl.classList.contains('pg-pl')) return; var n = pl.querySelectorAll('.pg-pt').length, i = pl.dataset.i === undefined ? n : +pl.dataset.i;
    if (e.key === 'ArrowLeft') show(pl, Math.max(0, i - 1)); else if (e.key === 'ArrowRight') show(pl, Math.min(n - 1, i + 1)); else if (e.key === 'Escape') hide(pl); else return; e.preventDefault();
  });
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-progress]'); if (b) { all = !all; var y = scrollY, s = b.closest('.pg'), o = document.createElement('div'); o.innerHTML = ideas(topic); s.replaceWith(o.firstChild); document.querySelector('[data-progress]').focus({ preventScroll: true }); if (all) scrollTo(0, y); } else if (e.target.closest('[data-rate],[data-act],.veil,.drawer')) setTimeout(log, 50); });
  var topic = 0;
  addEventListener('DOMContentLoaded', log); addEventListener('hashchange', log);
  return { body: function (t) { if (t !== topic) all = false; topic = t; return body(t); }, reached: reached, log: log };
})();
