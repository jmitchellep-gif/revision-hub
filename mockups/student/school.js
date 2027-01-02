/* Covered in school (dashboard.html#school; #school/3 brings that topic up). John, 25 Dec: students say when a topic was started and finished in school,
   so that a test can be built on only what they have covered, kept apart from what they have covered on the website.
   Kept in Stu.mine.school as {"3": {from: "2026-11-03", to: "2026-12-10", ideas: {"S22": "2026-11-05"}}}: to = finished, "" when they don't know the day;
   ideas = the key ideas done so far, while it is part-way, each with the day it was ticked. {none: "2026-12-26"} = they said it hasn't been started, that day; a topic with no entry hasn't been asked about.
   not = the key ideas they ticked "Not learnt yet" on Confidence, also with the day. While a topic is part-way, a key idea counts as covered when it is ticked or rated, unless it is in not.
   The same question is at the top of every topic on the Confidence page (results.js), and an answer in either place is the answer in both (John, 26 Dec).
   It never changes a star, a mark or a rating. Make a test (exams.js) reads covered(). The website column is worked out from results and can't be changed here. */
window.StudentSchool = (function () {
  'use strict';
  var S = Stu, I = Art.icon, WORD = { none: 'Topic not started', started: 'Learning it now', finished: 'Topic completed' }, put = {}, from = '', shown = 0;     // shown = the topic whose key ideas are open (-1: they closed it)
  function esc(t) { return QText.esc(String(t)); }
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function today() { return iso(new Date()); }
  function real(x) { return /^\d{4}-\d\d-\d\d$/.test(x || '') && !isNaN(new Date(x + 'T12:00')) && x >= '2020-01-01' && x <= today(); }
  function day(x) { return S.date(+new Date(x + 'T12:00')); }
  function all() { return S.mine.school || S.base.school || {}; }
  function of(t) { return all()[t] || null; }
  function state(t) { var o = of(t); return !o || o.none ? 'none' : o.to != null ? 'finished' : 'started'; }
  function ideas(t, L) { var o = of(t) || {}, l = o.ideas || {}, no = o.not || {}; L = L || S.life(); return S.starsOf(t).filter(function (s) { return !no[s.id] && (l[s.id] || L[s.id].level); }).map(function (s) { return s.id; }); }
  function keep(t, o) { var a = JSON.parse(JSON.stringify(all())); if (o) a[t] = o; else delete a[t]; S.mine.school = a; S.save(); }

  /** Has the student said where school is with this topic? With no topic: with any of them. */
  function asked(t) { return t ? !!of(t) : Object.keys(all()).length > 0; }
  /** While a topic is part-way: the key ideas they haven't learnt yet. They keep any rating they had, but it doesn't count (dashboard.js, facts). */
  function later(t) { var l = state(t) === 'started' && of(t).not || {}; return S.starsOf(t).filter(function (s) { return l[s.id]; }).map(function (s) { return s.id; }); }
  /** One key idea learnt (yes) or not learnt yet. */
  function learnt(o, s, yes) { o.ideas = Object.assign({}, o.ideas); o.not = Object.assign({}, o.not); delete o.ideas[s]; delete o.not[s]; (yes ? o.ideas : o.not)[s] = today(); return o; }
  /** Confidence on a topic, for the Confidence page and the rocket: n of the `of` key ideas to rate are rated. All of a topic's key ideas are to be rated, less the ones marked
      not learnt yet. all = they have said where school is with it and nothing is left to rate, as in a topic school hasn't started. */
  function rated(t) {
    var L = S.life(), on = state(t), no = later(t), l = asked(t) && on === 'none' ? [] : S.starsOf(t).map(function (s) { return s.id; }).filter(function (s) { return no.indexOf(s) < 0; }), n = l.filter(function (s) { return L[s].level; }).length;
    return { n: n, of: l.length, all: asked(t) && n === l.length };
  }

  /** What a test can be built on: the topics with something covered, and every key idea that hasn't been, in any topic. */
  function covered() {
    var out = { topics: [], not: [] }, L = S.life();
    for (var t = 1; t <= 8; t++) {
      var on = state(t), l = on === 'started' ? ideas(t, L) : []; if (on === 'finished') { out.topics.push(t); continue; }
      if (l.length) out.topics.push(t); S.starsOf(t).forEach(function (s) { if (l.indexOf(s.id) < 0) out.not.push(s.id); });
    }
    return out;
  }

  /** Changing the state keeps what was there for the rest of the visit, so a wrong press is put right by pressing the old one again. */
  function set(t, to) {
    var o = Object.assign({}, put[t], of(t)); if (of(t) && !of(t).none) put[t] = Object.assign({}, put[t], of(t));
    delete o.none; if (to === 'none') return keep(t, { none: today() });
    if (to === 'started') { delete o.to; if (!o.from && !put[t]) o.from = today(); } else if (o.to == null) o.to = today();
    keep(t, o);
  }
  /* ---- the page ---- */
  function choice(t) { return '<div class="sc-sg" role="radiogroup" aria-label="' + S.TOPICS[t] + ' in school">' + Object.keys(WORD).map(function (k) { return '<button role="radio" data-sc="set" data-t="' + t + '" data-k="' + k + '" aria-checked="' + (asked(t) && k === state(t)) + '">' + WORD[k] + '</button>'; }).join('') + '</div>'; }
  function tally(t) {
    var r = rated(t), of = S.starsOf(t).length, l = state(t) === 'started' ? ideas(t).length : of;
    return state(t) === 'finished' ? r.n + ' of ' + of + ' rated' : l + ' of ' + of + ' key ideas covered' + (l ? ' · ' + ideas(t).filter(function (s) { return S.life()[s].level; }).length + ' rated' : '');
  }
  /** Confidence under a topic school has started (John, 29 Dec: a new student couldn't find it): part-way, 1 to 5 is beside every key idea, faded until it is covered, and rating one ticks it; once completed, all of them are there to rate.
      One topic is open at a time, the one just answered. The buttons and the record are the Confidence page's own. */
  function ticks(t) {
    var on = state(t), l = ideas(t), L = S.life(), y = shown === t; if (on === 'none') return '';
    return '<div class="sc-ks"><button class="sc-op" data-sc="open" data-t="' + t + '" data-k="" aria-expanded="' + y + '"><b>Confidence</b><span>' + tally(t) + '</span>' + I('down') + '</button>' + (!y ? '' : Dash.ratingKey() + '<ul class="sc-cf">' + S.starsOf(t).map(function (s) {
      var has = on === 'finished' || l.indexOf(s.id) >= 0, name = '<span>' + esc(S.name(s.id)) + '</span>';
      return '<li' + (has ? '' : ' class="sc-off"') + '>' + (on === 'finished' ? '<b class="sc-id">' + name + '</b>' : '<button class="x-ch" data-sc="idea" data-t="' + t + '" data-k="' + s.id + '" aria-pressed="' + has + '">' + (has ? I('tick') : '') + name + '</button>') + Pages.rate(has ? L[s.id].level : 0, s.id, true).replace('aria-label="Confidence"', 'aria-label="Confidence in ' + esc(S.name(s.id)) + '"') + '</li>'; }).join('') + '</ul>') + '</div>';
  }
  function box(t, k, name) {
    var o = of(t) || {}, on = state(t), show = k === 'from' ? on !== 'none' : on === 'finished';
    return '<div class="sc-d sc-' + k + '">' + (show ? '<label><span>' + name + '</span><input type="date" data-sc="' + k + '" data-t="' + t + '" value="' + (o[k] || '') + '" max="' + today() + '" aria-label="' + S.TOPICS[t] + ', ' + name.toLowerCase() + '"></label>' : '') + '</div>';
  }
  function row(t, site) {
    var done = site.of - site.none;
    return '<li class="sc-rw" id="sc-' + t + '"><b class="sc-n">' + esc(S.TOPICS[t]) + '</b>' +
      choice(t) +
      box(t, 'from', 'Started on') + box(t, 'to', 'Finished on') +
      '<a class="sc-w" href="#map/' + t + '"><span class="sc-wl">On this website</span><b>' + (done ? done + ' of ' + site.of + ' started' : 'Not started') + '</b>' + (site.strong ? '<small>' + site.strong + ' strong</small>' : '') + '</a><p class="sc-e" role="alert"></p>' +
      ticks(t) + '</li>';
  }
  function page(t) {
    var M = TopicMap.data().topics, back = /^#exams/.test(from) ? ['Exams', '#exams/test'] : /^#map/.test(from) ? ['Map', from] : ['Home', '#home'];
    if (S.TOPICS[t] && t && !shown) shown = +t; if (!shown) shown = [1, 2, 3, 4, 5, 6, 7, 8].filter(function (t) { return state(t) === 'started'; })[0] || 0;
    if (S.TOPICS[t] && t) setTimeout(function () { var r = document.getElementById('sc-' + t); if (r) r.scrollIntoView({ block: 'nearest' }); });
    return '<main class="dsh r-pg x-pg" id="main"><div class="r-top"><div class="r-tt"><a class="r-back" href="' + back[1] + '">' + I('back') + back[0] + '</a><h1>Covered in school</h1></div><a class="blue" href="' + back[1] + '">Done</a></div>' +
      '<section class="r-main x-main x-solo sc-m"><div class="sc-h" aria-hidden="true"><span>Topic</span><span>In school</span><span>Started on</span><span>Finished on</span><span>On this website</span></div><ul>' +
      M.map(function (g) { return row(g.t, g); }).join('') + '</ul></section></main>';
  }
  /** The line on a topic's panel beside the Map. */
  function line(t) {
    var o = of(t), on = state(t), l = ideas(t);
    return '<a class="sc-ln" href="#school/' + t + '"><span>In school:</span><b>' + (asked(t) ? WORD[on] : '–') + (on === 'finished' ? o.to ? ' ' + day(o.to) : '' : on === 'started' && l.length ? ' · ' + l.length + ' of ' + S.starsOf(t).length + ' key ideas' : '') + '</b>' + I('go') + '</a>';
  }

  /* ---- using it ---- */
  /** Tick or untick one key idea. The ones left unticked are not learnt yet, so Confidence doesn't ask again. */
  function tick(t, k, yes) { var had = ideas(t), o = learnt(Object.assign({}, of(t)), k, yes); S.starsOf(t).forEach(function (s) { if (s.id !== k && had.indexOf(s.id) < 0) learnt(o, s.id, false); }); keep(t, o); }
  /** Draw again with what was pressed still under the finger, though a topic above it may have closed. */
  function again(q) { var b = document.querySelector(q), y = scrollY, a = b ? b.getBoundingClientRect().top : 0; Pages.draw(); scrollTo(0, y); var f = document.querySelector(q); if (f) { if (b) scrollBy(0, f.getBoundingClientRect().top - a); f.focus({ preventScroll: true }); } }
  /** Bring the ratings that have just opened into view, without losing the topic's name off the top. */
  function seen(t) {
    var r = document.getElementById('sc-' + t), k = r && r.querySelector('.sc-cf'); if (!k) return; var top = parseFloat(getComputedStyle(r).scrollMarginTop) || 0;
    scrollBy(0, Math.max(0, Math.min(k.getBoundingClientRect().bottom - innerHeight + (parseFloat(getComputedStyle(r).scrollMarginBottom) || 0), r.getBoundingClientRect().top - top)));
  }
  document.addEventListener('click', function (e) {
    var c = e.target.closest('.sc-cf [data-rate],.r-lt [data-rate]');
    if (c) {     // a rating means it has been covered (pages.js has just kept the rating itself)
      var s = c.dataset.key, u = S.by[s].t, w = c.closest('.sc-rw'), q = '[data-key="' + s + '"][data-rate="' + c.dataset.rate + '"]';
      if (c.closest('.sc-off')) { tick(u, s, true); again(q); } else if (c.closest('.r-off')) { keep(u, learnt(Object.assign({}, of(u)), s, true)); again(q); } else if (w) w.querySelector('.sc-op span').textContent = tally(u);
      return;
    }
    var b = e.target.closest('button[data-sc]'); if (!b) return; var t = +b.dataset.t, k = b.dataset.k;
    if (b.dataset.sc === 'set') { if (k !== state(t) || !asked(t)) set(t, k); if (k !== 'none') shown = t; }
    else if (b.dataset.sc === 'open') shown = shown === t ? -1 : t;
    else tick(t, k, ideas(t).indexOf(k) < 0);
    again('button[data-sc="' + b.dataset.sc + '"][data-t="' + t + '"][data-k="' + k + '"]');
    if (b.dataset.sc !== 'idea') seen(t);
  });
  document.addEventListener('keydown', function (e) {
    var b = e.target.closest && e.target.closest('.sc-sg button'), n = /^Arrow(Right|Down)$/.test(e.key) ? 1 : /^Arrow(Left|Up)$/.test(e.key) ? -1 : 0; if (!b || !n) return;
    e.preventDefault(); var l = [].slice.call(b.parentNode.children); l[(l.indexOf(b) + n + l.length) % l.length].focus();
  });
  /* Both dates in a row are read together, so they can be changed in either order. They are kept as soon as they make sense, without drawing the page again,
     so typing isn't interrupted. If they don't, what was typed stays, with the reason beside it, and nothing is kept. An empty box is a day they don't know. */
  function wrong(f, g) {
    var late = function (b) { return b && b.value > today(); }, a = f && f.value, z = g && g.value;
    return f && f.validity.badInput || g && g.validity.badInput ? 'Finish typing the date' : late(f) || late(g) ? 'Choose today or an earlier date' : a && !real(a) || z && !real(z) ? 'Check the year' : a && z && a > z ? 'Finished is before started' : '';
  }
  function dates(b, say) {
    var r = b.closest('.sc-rw'), t = +b.dataset.t, f = r.querySelector('[data-sc=from]'), g = r.querySelector('[data-sc=to]'), w = wrong(f, g), e = r.querySelector('.sc-e'), o = Object.assign({}, of(t));
    if (!w) { if (f.value) o.from = f.value; else delete o.from; if (g) o.to = g.value; if (JSON.stringify(o) !== JSON.stringify(of(t))) keep(t, o); }
    if (!w || say) { e.textContent = w; [f, g].forEach(function (x) { if (x) x.setAttribute('aria-invalid', !!w); }); }
  }
  document.addEventListener('change', function (e) {
    if (!e.target.matches) return; if (e.target.matches('input[type=date][data-sc]')) dates(e.target);
    if (e.target.matches('input[data-sc=later]')) { var b = e.target, t = +b.dataset.t; keep(t, learnt(Object.assign({}, of(t)), b.dataset.k, !b.checked)); again('input[data-sc=later][data-k="' + b.dataset.k + '"]'); }
  });
  document.addEventListener('focusout', function (e) { if (e.target.matches && e.target.matches('input[type=date][data-sc]') && document.contains(e.target)) dates(e.target, true); });
  function came() { if (!/^#school/.test(location.hash)) { from = location.hash; shown = 0; } }     // where Back goes: the page before this one
  addEventListener('hashchange', came); came();
  return { page: page, line: line, covered: covered, state: state, asked: asked, later: later, rated: rated, choice: choice };
})();
