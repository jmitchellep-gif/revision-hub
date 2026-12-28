/* The student site signed in through the school hub. Does nothing outside it, so the made-up students (demo.js) are untouched.
   Loaded just before state.js, after ../lightkeeper/live.js, which keeps lk-* and cs-* in this tab, holds what the Sheet sent and sends
   what is new. Here the signed-in student takes the place of the made-up one:
   - before state.js starts, everything the Sheet knows is put into what it reads (cs-hub), in the shapes it uses;
   - each time Stu.save() runs, live.js passes the new copy to sent(), which hands on whatever the Sheet hasn't had.
   S.base is empty but for the teacher's exams: all of a student's own results are in Stu.mine.results. docs/hub.md, "The student site". */
(function () {
  'use strict';
  var H = window.COSMOS_HUB; if (!H || !window.StudentDemo) return;
  var ID = 'hub', d = H.read(), skew = d.skew, had = {}, lessons = {};
  function get(k, x) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? x : v; } catch (e) { return x; } }
  function put(k, v) { localStorage.setItem(k, JSON.stringify(v)); }
  function here(t) { return t - skew; }     // the hub's times, by this laptop's clock

  /* ---- results: one list, with each exam part of a paper or topic review as its own exam question, as takeMarks() in dashboard.js makes them ---- */
  var all = [], school = [], whole = {}, base = { id: ID, name: d.student.name, target: d.target, results: [], ratings: {}, skillRatings: {}, test: null, tests: [], exams: [], labs: {}, skills: [0, 0, 0, 0], exam: d.student.exam, examYear: d.student.examYear };
  d.results.forEach(function (r) {
    var o = Object.assign({}, r, { t: here(r.t) }); delete o.date;
    if (r.kind === 'Teacher exam') school.push(o);
    else if (r.kind === 'Topic review' && r.parts && r.parts.length) r.parts.forEach(function (x) { all.push({ id: r.id + '/' + x[0], star: r.star, kind: 'Exam question', part: x[0], got: x[1], of: x[2], auto: r.auto, t: o.t, sat: o.t, notes: CosmosStars.noted(r) || undefined }); });
    else all.push(o);
  });
  /* a question on two key ideas is in both their rows, so the exam's own total (r.total) is the one shown. A school exam on several topics is one exam; one on a single topic is that topic's test, which dashboard.js lists from base.results */
  school.forEach(function (r) { var k = r.t + '/' + r.name, w = whole[k] = whole[k] || { name: r.name, got: 0, of: 0, t: r.t, on: {}, rows: [] }, s = d.stars.filter(function (x) { return x.id === r.star; })[0]; if (!s) return; w.got += r.got; w.of += r.of; w.on[s.t] = 1; w.rows.push(r); w.total = r.total; });
  Object.keys(whole).forEach(function (k) { var w = whole[k], on = Object.keys(w.on), T = w.total || [w.got, w.of], e = { name: w.name, got: T[0], of: T[1], t: w.t }; if (on.length === 1) e.topic = +on[0]; if (on.length > 1 || on.length && T[1] !== w.of) { base.exams.push(e); all = all.concat(w.rows); } else base.results = base.results.concat(w.rows); });
  all.sort(function (a, b) { return a.t - b.t; }).forEach(function (r) { had[r.id] = 1; });

  /* ---- everything else ---- */
  /* the planner and half-finished quizzes: this tab's own, with anything newer that the Sheet has kept. A part of the wrong kind is left out */
  function obj(x) { return !!x && typeof x === 'object' && !Array.isArray(x); }
  function num(x) { return typeof x === 'number'; }
  function quiz(r) { return obj(r) && (r.type === 'diagnostic' && !r.steps ? num(r.t) : Array.isArray(r.steps) && r.steps.length > 0 && r.steps.every(obj) && num(r.pos) && obj(r.done) && obj(r.resp) && obj(r.part) && obj(r.order)); }
  var KIND = { topic: num, len: num, away: obj, noTest: obj, confLog: function (x) { return obj(x) && Object.keys(x).every(function (d) { return /^\d{4}-\d\d-\d\d$/.test(d) && obj(x[d]) && Object.keys(x[d]).every(function (t) { return /^([1-8]|s[1-4])$/.test(t) && num(x[d][t]); }); }); }, own: function (x) { return obj(x) && Array.isArray(x.seq); }, sessions: Array.isArray, done: obj, off: obj, rest: obj, weak: function (x) { return Array.isArray(x) && x.every(obj); },
    session: function (x) { return obj(x) && Array.isArray(x.steps) && Array.isArray(x.did) && !!x.steps[x.i]; }, diagnostic: function (x) { return obj(x) && Object.keys(x).every(function (t) { return quiz(x[t]); }); }, school: function (x) { return obj(x) && Object.keys(x).every(function (t) { var o = x[t], day = function (d) { return /^\d{4}-\d\d-\d\d$/.test(d); };
      return /^[1-8]$/.test(t) && obj(o) && (o.none === undefined || day(o.none)) && (o.from === undefined || day(o.from)) && (o.to === undefined || o.to === '' || day(o.to)) && [o.ideas, o.not].every(function (l) { return l === undefined || obj(l) && Object.keys(l).every(function (s) { return /^S\d+$/.test(s) && day(l[s]); }); }); }); },
    plan: function (x) { return obj(x) && Array.isArray(x.exams) && Array.isArray(x.blocks) && Array.isArray(x.free) && x.free.length === 7 && x.free.every(Array.isArray) && obj(x.goals) && obj(x.marks) && (!x.tests || Array.isArray(x.tests)); } };
  var KEEP = Object.keys(KIND), RUN = 'cs-run-' + ID, tabs = get('cs-' + ID, {}), sheet = get('cs-kept', {});
  KEEP.forEach(function (k) { if (sheet[k] === undefined) return; if (KIND[k](sheet[k])) tabs[k] = sheet[k]; else delete tabs[k]; });
  if (sheet.run !== undefined) if (quiz(sheet.run)) put(RUN, sheet.run); else localStorage.removeItem(RUN);
  if (sheet.runs !== undefined) put(RUN + '-kept', (Array.isArray(sheet.runs) ? sheet.runs : []).filter(quiz));
  put('cs-' + ID, tabs); localStorage.removeItem('cs-kept');
  var mine = get('cs-' + ID, {}), was = get('cs-learned-who', {}), spec = {}, skill = {};
  Object.keys(d.ratings).forEach(function (p) { (/^S/.test(p) ? skill : spec)[p] = d.ratings[p]; });
  mine.results = all; mine.ratings = spec; mine.skillRatings = skill; mine.target = d.target; mine.learned = {}; mine.steps = {};
  Object.keys(get('lk-skills', {})).forEach(function (k) { if (get('lk-skills', {})[k].pass) mine.steps[k] = 1; });
  // a lesson finished in a simulation a moment ago is left for learn.js to find, so that it ticks the step in today's session
  get('lk-learned', []).forEach(function (x) { if (was.who === ID && was.had.indexOf(x.id) < 0 || !/^S/.test(x.star)) return; mine.learned[x.star] = Math.max(mine.learned[x.star] || 0, here(x.t)); });
  Object.assign(lessons, mine.learned);
  base.tests = get('lk-tests', []);
  if (mine.plan) {     // the Sheet decides which tests there are and when; this tab may know more about each, such as its times
    var known = {}; (mine.plan.tests || []).forEach(function (x) { known[x.id] = x; });
    mine.plan.tests = base.tests.map(function (x) { return Object.assign(known[x.id] || {}, x); });
  }
  [1, 2, 3, 4, 5, 6, 7, 8].forEach(function (t) {     // a simulation's best check on a topic
    all.forEach(function (r) { var s = r.kind === 'Lab check' && d.stars.filter(function (x) { return x.id === r.star && x.t === t; })[0], b = base.labs[t]; if (s && (!b || r.got / r.of > b[0] / b[1])) base.labs[t] = [r.got, r.of]; });
  });
  put('cs-who', ID); put('cs-' + ID, mine);
  localStorage.removeItem('cs-exam-who'); localStorage.removeItem('cs-skills-who');     // what the other pages saved is in mine already, so dashboard.js must not add it again

  /* papers come back from the Sheet without their names */
  var MON = { '01': 'Jan', '06': 'Jun', '11': 'Nov' }, TOPIC = ['', 'Forces and motion', 'Electricity', 'Waves', 'Energy', 'Solids, liquids and gases', 'Magnetism', 'Radioactivity', 'Astrophysics'];
  function paperName(id) {
    var own = (window.COSMOS_PAPERS || []).filter(function (p) { return p.id === id; })[0], m = /^IG-PH-(\dP)-(\d\d)(\d\d)(-R)?$/.exec(id), t = /^TEST-((?:[1-8]-)+)\d+-\w+?(?:-(weak|redo|challenge))?(-long|-calc)?(-notes)?$/.exec(id), kind = '';
    if (t) { kind = (t[2] ? { weak: ', weak spots', redo: ', reattempt', challenge: ', challenge' }[t[2]] : '') + (t[3] ? t[3] === '-long' ? ', long answers' : ', calculations' : '') + (t[4] ? ', notes on' : ''); t = t[1].slice(0, -1).split('-'); }
    return own ? own.name : m ? (MON[m[3]] || m[3]) + ' 20' + m[2] + ' Paper ' + m[1] + (m[4] ? 'R' : '') : t && t.length < 3 ? t.map(function (x) { return TOPIC[x]; }).join(' and ') + ' test' + kind : t ? 'Mixed topic test' + kind : 'Paper';
  }
  var G = (window.COSMOS_GRADES || {})[d.student.route];
  put('lk-papers', get('lk-papers', []).map(function (p) {
    p.name = p.name || paperName(p.id); p.who = ID;
    if (p.back && G && p.counts && p.of >= CosmosStars.RULES.graded && !/^TEST-/.test(p.id)) { var i = 0; while (i < G.pct.length && 100 * p.got / p.of < G.pct[i]) i++; p.grade = G.grades[i] || 'U'; p.route = d.student.route; }
    return p;
  }));

  StudentDemo = { WHO: {}, ORDER: [], build: function () { return base; } };
  StudentDemo.WHO[ID] = { name: d.student.name, label: '', target: d.target, old: ID };

  /* ---- what Stu.save() has just kept: hand on what is new ---- */
  H.sent = function (now) {
    var by = {}, R = get('lk-rate5', {}), r2 = Object.assign({}, R), P = get('lk-profile', {}), L = get('lk-learned', []), more = 0;
    (now.results || []).forEach(function (r) { if (had[r.id] || /\//.test(r.id)) return; had[r.id] = 1; var k = H.slugOf(r.star); if (k) (by[k] = by[k] || []).push(r); });
    Object.keys(by).forEach(function (k) { put('lk-' + k + '-results', get('lk-' + k + '-results', []).concat(by[k])); });
    [now.ratings, now.skillRatings].forEach(function (o, i) { Object.keys(o || {}).forEach(function (p) { if (/^S/.test(p) === !!i) r2[p] = o[p]; }); });
    if (Object.keys(r2).some(function (p) { return r2[p] !== R[p]; })) { H.skills = true; try { put('lk-rate5', r2); } finally { H.skills = false; } }
    if (now.target && now.target !== P.target) { P.target = now.target; put('lk-profile', P); }
    Object.keys(now.learned || {}).forEach(function (s) {
      var t = now.learned[s]; if (!(t > (lessons[s] || 0))) return; lessons[s] = t;
      if (!L.some(function (x) { return x.star === s && x.t === t; })) { L.push({ id: 'learn-' + s + '-' + t.toString(36), star: s, t: t }); more = 1; }     // one from a simulation is there already
    });
    if (more) put('lk-learned', L);
    H.changed();
  };

  /** A quiz left half way: its questions and which were right. The answer being typed is left out, and so is a lesson, which is quick to start again. */
  function half(r) {
    if (!r || r.over || r.type === 'learn') return null; if (!r.steps) return r;
    var o = Object.assign({}, r, { resp: {}, part: {}, order: {}, done: {} });
    Object.keys(r.done || {}).forEach(function (i) { var x = r.done[i]; if (!x.suggest) o.done[i] = x.a ? { ok: !!x.ok, a: x.a } : { ok: !!x.ok }; });
    while (r.type !== 'diagnostic' && o.done[o.pos] && o.pos < o.steps.length - 1) o.pos++;
    return o;
  }
  var MOST = 28000;     // Code.js keeps up to 30,000 characters
  function doc() {
    var now = get('cs-' + ID, {}), o = {}; KEEP.forEach(function (k) { if (now[k] !== undefined && now[k] !== null) o[k] = now[k]; });
    if (o.diagnostic) { o.diagnostic = Object.assign({}, o.diagnostic); Object.keys(o.diagnostic).forEach(function (t) { o.diagnostic[t] = half(o.diagnostic[t]); if (!o.diagnostic[t]) delete o.diagnostic[t]; }); }
    if (o.sessions) o.sessions = o.sessions.slice(-60);
    var r = half(get(RUN, null)), l = get(RUN + '-kept', []).map(half).filter(Boolean); if (r) o.run = r;
    while (l.length && JSON.stringify([o, l]).length > MOST) l.pop();     // newest first, so the oldest go if there are too many
    if (l.length) o.runs = l;
    return o;
  }
  /* at most once a minute, and at once when the page is left, so a class working at the same time doesn't fill the queue */
  function parts() { var o = doc(), p = {}; Object.keys(o).forEach(function (k) { p[k] = JSON.stringify(o[k]); }); return p; }
  var last = parts(), due = 0;
  function flush() {     // only the parts that changed, so that another laptop's changes to the others stay
    clearTimeout(due); due = 0; var now = parts(), out = {}, n = 0;
    Object.keys(Object.assign({}, last, now)).forEach(function (k) { if (now[k] !== last[k]) { out[k] = now[k] === undefined ? null : JSON.parse(now[k]); n++; } });
    if (!n || JSON.stringify(out).length > MOST + 1000) return; last = now; H.keepPlan(out);
  }
  H.changed = function () { if (!due) due = setTimeout(flush, 60000); };
  document.addEventListener('visibilitychange', function () { if (document.hidden && due) flush(); });
  addEventListener('pagehide', function () { if (due) flush(); });

  /* ---- a new tab would be outside the hub and couldn't save, so the website's own pages open in this one ---- */
  function ours(u) { try { return new URL(u, location.href).origin === location.origin; } catch (e) { return false; } }
  var open = window.open;
  window.open = function (u) { if (!ours(u)) return open.apply(window, arguments); setTimeout(function () { location.href = u; }); return null; };
  document.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[target=_blank]'); if (a && ours(a.href)) a.removeAttribute('target'); }, true);

  /* ---- by the student's name: is it saved? ---- */
  function words(s) { return s.readOnly ? 'Not saving' : s.problem ? 'Not saved yet' : s.waiting ? 'Saving…' : s.refused ? s.refused + ' not saved' : 'Saved'; }
  function place() {
    var me = document.querySelector('#bar .me'), s = H.status(), w = words(s), b = document.querySelector('#bar .h-sv'); if (!me) return;
    if (!b) { b = document.createElement('span'); b.className = 'h-sv'; b.setAttribute('role', 'status'); var n = me.querySelector('[data-act=me]'); me.insertBefore(b, n); }
    if (b.textContent !== w) b.textContent = w; b.classList.toggle('no', !!(s.problem || s.refused));
  }
  document.addEventListener('DOMContentLoaded', function () { new MutationObserver(place).observe(document.getElementById('bar'), { childList: true }); place(); H.watch(place); });
})();
