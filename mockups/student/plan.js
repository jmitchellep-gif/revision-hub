/* The planner: today's session, my week, and exams and goals. Look: ChatGPT's light planner, 22 Dec.
   A session is made of the same things Home suggests, so Start opens the real questions. The plan is kept with the student's other
   things (Stu.mine.plan); every change can be undone. Colours are in ../lightkeeper/tokens.css (--stu-phys and so on). */
window.Plan = (function () {
  'use strict';
  var S = Stu, I = Art.icon, esc = QText.esc, $ = function (q) { return document.querySelector(q); };
  var DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var SUBJ = [['phys', 'Physics'], ['chem', 'Chemistry'], ['bio', 'Biology'], ['maths', 'Maths'], ['eng', 'English'], ['hist', 'History'], ['lang', 'French'], ['geog', 'Geography']];
  var AHEAD = 40, LENS = [20, 40, 60], MIN = 10, MAX = 180, EXAMS = 6;
  function subj(k) { return SUBJ.filter(function (s) { return s[0] === k; })[0][1]; }
  function two(n) { return (n < 10 ? '0' : '') + n; }
  function hm(m) { m = (m + 1440) % 1440; return two(Math.floor(m / 60)) + ':' + two(m % 60); }
  function dur(m) { return m < 60 ? m + ' min' : Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + two(m % 60) : ''); }
  function midnight() { var n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); }
  function plus(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
  function dayNo() { return (new Date().getDay() + 6) % 7; }
  function nowMin() { var n = new Date(); return n.getHours() * 60 + n.getMinutes(); }
  function iso(d) { return d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate()); }
  function fromIso(s) { var a = s.split('-').map(Number); return new Date(a[0], a[1] - 1, a[2]); }
  function day(d) { return DAYS[(d.getDay() + 6) % 7] + ' ' + d.getDate() + ' ' + MON[d.getMonth()]; }
  function monday(w) { return plus(midnight(), 7 * w - dayNo()); }
  /** 1730, 17:30, 5.30pm and 930 all work. */
  function readTime(v) {
    v = String(v).trim().toLowerCase(); var pm = /pm/.test(v), am = /am/.test(v), h, m; v = v.replace(/[^0-9:.]/g, ''); if (!v) return null;
    if (/[:.]/.test(v)) { h = +v.split(/[:.]/)[0]; m = +v.split(/[:.]/)[1]; } else if (v.length <= 2) { h = +v; m = 0; } else { h = +v.slice(0, -2); m = +v.slice(-2); }
    if (isNaN(h) || isNaN(m) || m > 59) return null; if (pm && h < 12) h += 12; if (am && h === 12) h = 0; if (!pm && !am && h >= 1 && h <= 6) h += 12; return h > 23 ? null : h * 60 + m;
  }
  /** "2 h 45", "1.5 h", "1:30", "2" (hours), "90" (minutes) or "45 min". */
  function readHours(v) {
    v = String(v).trim().toLowerCase(); var a = /^(\d+(?:\.\d+)?)\s*h[a-z]*\s*(\d+)?/.exec(v), c = /^(\d+):([0-5]\d)$/.exec(v), m = a ? Math.round(+a[1] * 60) + (+a[2] || 0) : c ? 60 * c[1] + +c[2] : /^\d+(\.\d+)?$/.test(v) ? (/\./.test(v) || +v <= 12 ? Math.round(60 * v) : +v) : /^\d+\s*min/.test(v) ? parseInt(v, 10) : null; return m == null || m > 2400 ? null : m;
  }

  /* ---- what is kept. The science papers' dates are in state.js. The other subjects' are from the same Pearson timetable.
     The free times, goals and blocks are made up, like the students. */
  function fresh() {
    /* signed in to the hub: nothing made up, only Pearson's dates for this course and the tests in the Sheet */
    if (window.COSMOS_HUB) return { exams: S.examPapers().filter(function (e) { return /P$/.test(e.id); }).map(function (e, i) { return { id: i + 1, sj: 'phys', p: (LK_ROUTE === '4PH1' ? 'Physics' : 'Science') + ' Paper ' + e.id, d: e.date }; }),
      free: [[], [], [], [], [], [], []], goals: { phys: 0 }, blocks: [], marks: {}, next: 100, tests: S.base.tests };
    var none = S.id === 'sam', phys = NEW && LK_ROUTE === '4PH1' ? 'Physics' : 'Science';     // the course on its own has its own papers
    return {
      exams: S.examPapers().map(function (e) { var k = { B: ['bio', 'Biology'], C: ['chem', 'Chemistry'], P: ['phys', 'Physics'] }[e.id.charAt(1)]; return [k[0], (phys === 'Physics' ? k[1] : 'Science') + ' Paper ' + e.id, e.date]; }).concat(S.examYear() === 2027 ? [['eng', 'English Literature Paper 1', '2027-05-12'], ['maths', 'Maths Paper 1H', '2027-05-14'], ['hist', 'History Paper 1', '2027-05-20'],
        ['eng', 'English Language Paper 1', '2027-05-24'], ['lang', 'French Paper 1', '2027-05-26'], ['maths', 'Maths Paper 2H', '2027-05-27']] : []).map(function (e, i) { return { id: i + 1, sj: e[0], p: e[1], d: e[2] }; }),
      free: [[[990, 1170]], [[990, 1170]], [[990, 1050]], [[990, 1170]], [[960, 1050]], [[570, 750]], [[840, 1020]]],
      goals: { phys: 165, chem: 90, bio: 90, maths: 120, eng: 90, hist: 60, lang: 60 },
      blocks: none ? [] : [['phys', 0, 1005, 45], ['maths', 0, 1065, 45], ['eng', 0, 1125, 30], ['phys', 1, 1020, 60], ['chem', 1, 1095, 45], ['bio', 2, 990, 45], ['maths', 3, 990, 45], ['hist', 3, 1050, 60], ['lang', 3, 1125, 30],
        ['phys', 4, 960, 30], ['chem', 5, 570, 45], ['eng', 5, 630, 60], ['phys', 6, 840, 45], ['bio', 6, 900, 45]].map(function (b, i) { return { id: i + 1, sj: b[0], d: b[1], s: b[2], len: b[3], rep: 1 }; }),
      marks: none ? {} : marks([[1, 'done'], [2, 'done'], [3, 'missed']]), next: 100
    };
  }
  function marks(l) { var o = {}, w = iso(monday(0)); l.forEach(function (x) { o[x[0] + '@' + w] = x[1]; }); return o; }
  function P() { return S.mine.plan || (S.mine.plan = fresh()); }
  /** Another exam year: its papers take the place of the old ones. Exams the student added (from 100) stay. */
  function newYear() { if (!S.mine.plan) return; var p = P(); p.exams = fresh().exams.concat(p.exams.filter(function (e) { return e.id >= 100; })); past = []; ahead = []; S.save(); if (/^#plan/.test(location.hash)) redraw(); }
  var past = [], ahead = [], week = 0, sel = dayNo(), exPage = 0, other = false;
  /** Change the plan, keeping the old one for Undo. */
  function snap() { var p = Object.assign({}, P()); delete p.tests; return JSON.stringify(p); }     // tests have their own place in Undo
  function change(say, fn) { past.push([snap(), say]); ahead = []; fn(P()); S.save(); redraw(); if (say) toast(say, true); }
  /* today's plan has its own Undo, apart from the week and goals */
  var past1 = [], ahead1 = [];
  function onDay() { return !/week|goals/.test(location.hash); }
  function now1() { return JSON.stringify([S.mine.own || null, S.mine.len || null, S.mine.topic == null ? null : S.mine.topic, S.mine.away || null, P().tests || null]); }
  function putTests(p, l) { if (l) p.tests = l; else delete p.tests; if (NEW && window.TestPlan) TestPlan.tell(); }
  /** tests: true if this change is to the tests themselves, or today's time for one (TestPlan.time). Any other Undo leaves them as they are now. */
  function keep1(say, tests) { past1.push([now1(), say, tests]); ahead1 = []; }
  function put1(a, tests) { S.mine.own = a[0]; S.mine.len = a[1]; S.mine.topic = a[2]; S.mine.away = a[3]; if (tests === true) putTests(P(), a[4]); }
  function swap1(from, to, word) { while (from.length && gone1(from[from.length - 1])) from.pop(); if (!from.length) { redraw(); return; } var x = from.pop(), a = JSON.parse(x[0]); var n = now1(); put1(a, x[2]); to.push([n, x[1], x[2] && x[2] !== true ? TestPlan.putTime(x[2]) : x[2]]); other = false; S.save(); redraw(); toast(word + ': ' + x[1].charAt(0).toLowerCase() + x[1].slice(1)); }
  /** Today's time was changed for a test that has since been deleted: there is nothing to put back. */
  function gone1(x) { return x[2] && x[2] !== true && !TestPlan.has(x[2].id); }
  /** What a student has done, or the time chosen for a day, is not part of a change to a test: every kept copy of the tests has it, so Undo can't lose it. */
  function remember(id, key, v) {
    function copy(s) { var a = JSON.parse(s); (a[4] || []).forEach(function (T) { if (T.id === id) T[key] = JSON.parse(JSON.stringify(v)); }); return JSON.stringify(a); }
    past1.concat(ahead1).forEach(function (x) { x[0] = copy(x[0]); }); past.concat(ahead).forEach(function (x) { if (x[2]) x[2] = copy(x[2]); });
  }
  function swap(from, to, word) { if (!from.length) return; var x = from.pop(); to.push([snap(), x[1], x[2] && now1()]); var ids = P().next, kept = P().tests; S.mine.plan = JSON.parse(x[0]); P().next = Math.max(ids, P().next); if (kept) P().tests = kept; if (x[2]) put1(JSON.parse(x[2]), true); S.save();     // a number is never used for two blocks
    redraw(); toast(word + (x[1] ? ': ' + x[1].charAt(0).toLowerCase() + x[1].slice(1) : '')); }
  function undo() { if (onDay()) swap1(past1, ahead1, 'Undone'); else swap(past, ahead, 'Undone'); } function redo() { if (onDay()) swap1(ahead1, past1, 'Redone'); else swap(ahead, past, 'Redone'); }
  var gone;
  function toast(t, back) { var o = $('.toast'); if (o) o.remove(); clearTimeout(gone); document.body.insertAdjacentHTML('beforeend', '<div class="toast" role="status"><span>' + esc(t) + '</span>' + (back ? '<button data-pl="undo">Undo</button>' : '') + '</div>'); gone = setTimeout(function () { var x = $('.toast'); if (x) x.remove(); }, 7000); }
  /** Draw again without losing the place on the page or the button in use. */
  function redraw() {
    var f = document.activeElement, k = f && f.dataset && f.dataset.pl, y = scrollY, q = k && '[data-pl="' + k + '"]' + ['k', 'n', 'd', 'id'].map(function (a) { return f.dataset[a] != null ? '[data-' + a + '="' + f.dataset[a] + '"]' : ''; }).join('');
    Pages.draw(); scrollTo(0, y); f = q && document.querySelector('#page ' + q); if (f) f.focus({ preventScroll: true });
  }

  /* ---- today's session ---- */
  var KIND = { check: ['Check'], review: ['Review'], mixed: ['Review'], learn: ['Learn'], improve: ['Improve'], practise: ['Practise'], diagnostic: ['Diagnostic'], rate: ['Rate'], exam: ['Exam questions'], lab: [window.Resources || window.COSMOS_DASHBOARD ? 'Simulation' : 'Lab'], rest: ['Break'], end: ['Finish'], paper: ['Timed test'], set: ['Exam questions'] };
  if (window.COSMOS_DASHBOARD) { KIND.exam = KIND.set = ['Exam questions and review']; KIND.end = ['Review confidence']; KIND.diagnostic = ['Diagnostic test']; KIND.check = ['Quiz']; }     // the same words as Home
  /** A step's kind in words. A simulation on one key idea ends with that idea's quiz, so it says so; and a lesson done again after a low score is not a new one. */
  function kind(s) { return s.over ? 'Go over again' : s.again ? 'Go back over' : NEW && s.k === 'lab' && s.star ? 'Simulation and quiz' : KIND[s.k][0]; }
  function tested(k) { return k === 'check' || k === 'review' || k === 'mixed'; }
  function item(t) {
    var s = t.star, k = t.kind === 'confirm' ? 'check' : t.kind, n = t.name || (k === 'lab' && s && !NEW ? t.title : k === 'improve' ? S.point(t.run.pt) : s ? S.name(s) : S.TOPICS[t.t]);
    var m = t.m || (k === 'check' || k === 'review' ? S.checkLength(s) : k === 'learn' ? 2 * S.by[s].pts.length + 1 : k === 'rate' ? 2 : k === 'exam' ? 10 : k === 'lab' ? 15 : 5);
    /* "Review" is only for key ideas owed a review, the ones Home and the Map count. A set with any others in it is going over them again (1 Jan 2027) */
    var L = S.life(), over = k === 'mixed' && !!t.run && t.run.stars.some(function (x) { return !L[x].fading; });
    return { k: k, over: over || undefined, star: s, t: s ? S.by[s].t : t.t || 0, m: m, title: k === 'improve' ? 'Improve ' + n.charAt(0).toLowerCase() + n.slice(1) : over ? 'Go over ' + n + ' again' : t.title, name: n, why: NEW && k === 'lab' && s ? (t.title === n + ' simulation' ? '' : t.title + ', with ') + S.RULES.check + ' questions under Check' : t.why, run: t.run, href: t.href, key: k + (k === 'improve' ? t.run.pt : s || t.t || '') };
  }
  function result(s) { var r = S.latest(s); return r.state === 'judged' ? 'Your latest result is ' + r.pct + '%' : r.state === 'early' ? r.answers + (r.answers === 1 ? ' answer' : ' answers') + ' so far' : 'No results yet'; }
  /* How a session is made: ChatGPT's session guidance, 23 Dec (design-collaboration/briefs/2026-12-23-session-guidance-chatgpt.md).
     Something due for review, one key idea learned and checked, the same idea in exam questions, then a look back. A shorter session
     has fewer steps, not shorter ones, because a check needs all its questions. Close to an exam, exam questions take most of the time. */
  var MARK = 1.5, SOON = 28, REST = 3;     // minutes for an exam mark, with marking; days before an exam that count as close; minutes for a break
  /* The new dashboard (dashboard.html) plans with the timings agreed on 23 and 24 Dec: design-collaboration/decisions.md. A minute to answer a mark
     (longer with extra time) and a minute to go over it, exam questions 15 minutes at a time, no break under an hour, 5 minutes at an hour and 5 more
     for each further 40, and spare time left spare. The planner on the live page keeps its own until John has tried the dashboard. */
  var NEW = !!window.COSMOS_DASHBOARD; if (NEW) REST = 5;
  function perMark() { return NEW ? 2 + (S.extra() || 0) / 100 : MARK; }
  var EM = window.STUDENT_EXAM_MARKS;
  function marksOn(s) { return (EM[s] || [0, 0])[LK_ROUTE === '4SD0' ? 1 : 0]; }
  /** Exam questions on a star, for up to m minutes. */
  function exam(s, m) { var x = item(S.task('exam', s)); x.name = S.name(s); return size(x, m); }
  function size(x, m) { var n = Math.min(marksOn(x.star), Math.floor(m / perMark())); if (NEW) { x.m = n < marksOn(x.star) ? m : Math.min(m, Math.ceil(n * perMark())); x.why = 'About ' + n + (n === 1 ? ' mark' : ' marks'); return x; } x.m = Math.min(m, Math.ceil(n * MARK)); x.why = 'About ' + n + ' marks, with time to mark them'; return x; }
  function checked(s) { return item(S.task('check', s)); }
  /** Why a step is there. A check that comes straight after its lesson says so, wherever the student has moved things. */
  function why(s, before) { return s.k === 'check' && before && before.star === s.star ? before.k === 'learn' ? 'Straight after the lesson' : before.k === 'improve' ? 'Straight after the improving page' : s.why : s.why; }
  /** The stars due for review, as one set of five questions a star: at most n of them. */
  function reviews(n, t, ok) {
    var due = CosmosStars.nextSteps(S.STARS.filter(function (x) { return !S.resting(x.id); }), S.life(), Date.now()).filter(function (x) { return x.kind === 'review' && (!t || S.by[x.star].t === t) && (!ok || ok(x.star)); }).slice(0, n || 3), w = S.story() ? 'fading stars' : 'key ideas due';
    if (due.length < 2) return due.length ? item(S.task('review', due[0].star, due[0].why)) : null;
    return item({ kind: 'mixed', title: 'Review ' + due.length + ' ' + w, name: due.length + ' ' + w, m: 5 * due.length, why: due.map(function (x) { return S.name(x.star); }).join(', '), run: { type: 'mixed', stars: due.map(function (x) { return x.star; }) } });
  }
  /** The next physics exam or test close enough to change the plan: its name, date and topic (0 = the whole course), or null. */
  function soon() {
    var a = iso(midnight()), b = iso(plus(midnight(), SOON)), e = P().exams.filter(function (x) { return x.sj === 'phys' && x.d >= a && x.d <= b; }).sort(byDate)[0], t = S.test(), d = t && t.date;
    if (t && d >= a && d <= b && !(e && e.d < d)) return { name: (S.TOPICS[t.topic] || 'Physics') + ' test', d: d, t: t.topic };
    return e ? { name: e.p, d: e.d, t: 0 } : null;
  }
  /** Has this student answered anything yet? If not, the page asks what they are studying. */
  /** A new student who hasn't said what they are studying, and has no test to revise for. */
  function choosing() { return blank() && S.mine.topic == null && !(NEW && window.TestPlan && TestPlan.current()); }
  function blank() { return !S.base.results.length && !S.mine.results.length; }
  /** The test today's plan is for: the next one, unless the student has chosen to do another topic since. */
  function following() { var T = NEW && window.TestPlan && TestPlan.current(), a = S.mine.away; return T && !(a && a.id === T.id && a.day === iso(midnight())) ? T : null; }
  function topicNow() { var T = following(); if (T) return T.topic; T = NEW && window.TestPlan && TestPlan.current(); return T ? S.mine.away.topic : S.mine.topic || 0; }
  /** The topic worked on last. */
  function lately() { var L = S.life(), at = 0, t = 1; S.STARS.forEach(function (x) { if (L[x.id].last > at) { at = L[x.id].last; t = x.t; } }); return t; }
  /** Another topic leaves the test's plan until tomorrow; its own topic goes back to it. */
  function putTopic(t) { var T = NEW && window.TestPlan && TestPlan.current(); if (T) S.mine.away = t === T.topic ? null : { id: T.id, day: iso(midnight()), topic: t }; else S.mine.topic = t; }
  function scored(s) { var x = S.latest(s); return x.state === 'judged' ? x.pct : null; }
  /** Why exam marks were lost guides the next session (John, 24 Dec; the rules are ours, docs/decisions.md): the newest reason still open, from the last
      four weeks, or null. Knowledge: learn the key idea, until a later quiz on it gets half right (or, if it is strong already, until the lesson is done).
      Application: different exam questions on it, until one gets full marks. No stars, grades or difficulty change. The exam pages keep lk-lost
      (docs/hub.md); each entry says whose it is (who) and when (t). */
  var LOST = 28;
  function marked() { var l = []; try { l = JSON.parse(localStorage.getItem('lk-lost')) || []; } catch (e) {} return l.filter(function (e) { return e.who === S.id; }); }
  function lost(t) {
    var L = S.life();
    return marked().map(function (e) {
      if (!/^(knowledge|application)$/.test(e.why) || !S.by[e.star] || t && S.by[e.star].t !== t) return null;
      var rows = S.onStar(e.star), row = rows.filter(function (r) { return r.kind === 'Exam question' && r.part === e.part; }).pop(), at = e.t || row && row.t; if (!at || at < +plus(midnight(), -LOST)) return null;
      var know = e.why === 'knowledge', over = know ? L[e.star].stage === 3 && S.mine.learned[e.star] > at || rows.some(function (r) { return /^(Star|Lab) check$/.test(r.kind) && r.t > at && r.got / r.of >= S.RULES.open / 100; }) : rows.some(function (r) { return r.kind === 'Exam question' && r.t > at && r.part !== e.part && r.got === r.of; });
      return over ? null : { star: e.star, know: know, t: at, say: (know && e.by === 'student' ? 'You said you didn\u2019t know this on ' : 'You lost marks on ') + S.date(at) };
    }).filter(Boolean).sort(function (a, b) { return b.t - a.t; })[0] || null;
  }
  /** Exam technique, three times in four weeks across all topics: one of the Exam technique skills (core skill group 4), the lowest or first not tried, until a
      check on one of them gets half right. It opens on the skills pages, so it is a step like a simulation. */
  function technique() {
    if (!window.Dash) return null; var L = Dash.coreLife(), l = Dash.skill(4).ideas.filter(function (x) { return Dash.coreUrl(x.id) && !L[x.id].wait && !(L[x.id].stage === 3 && !x.due); }), from = +plus(midnight(), -LOST);
    Dash.skill(4).ideas.forEach(function (x) { Dash.skillChecks(x.id).forEach(function (r) { if (r.got / r.of >= S.RULES.open / 100) from = Math.max(from, r.t); }); });
    if (!l.length || marked().filter(function (e) { return e.why === 'technique' && e.t > from; }).length < 3) return null;
    function low(x) { return x.quiz ? x.quiz.got / x.quiz.of : -1; } var x = l.sort(function (a, b) { return low(a) - low(b); })[0], check = x.quiz && low(x) >= .5;
    var o = item({ kind: check ? 'check' : 'learn', m: check ? 10 : 5, title: Dash.CORE[x.id].n, name: Dash.CORE[x.id].n, why: 'Exam technique has cost you marks lately', href: Dash.coreUrl(x.id, check) }); o.lost = 1; o.core = 1; o.key += x.id; return o;
  }
  /** The core skill that needs work most, as one step: a review that is due, then the lowest check, then the first not tried. It opens on the skills pages. */
  function coreStep() {
    var x = window.Dash && Dash.corePick([].concat.apply([], [1, 2, 3, 4].map(function (k) { return Dash.skill(k).ideas; }))); if (!x) return null; var c = Dash.CORE[x.id];
    var o = item({ kind: x.due ? 'review' : x.learn ? 'learn' : 'check', m: x.learn ? 5 : 10, title: c.n, name: c.n, why: x.due ? 'Due for review' : x.quiz ? 'Your last quiz was ' + x.quiz.got + '/' + x.quiz.of : 'No quiz yet', href: Dash.coreUrl(x.id, !x.learn) }); o.key += x.id; o.core = 1; return o;
  }
  /** Key ideas to work on, best first, each as the steps it needs: [improve or learn, check], or just a check. */
  function blocksFor(t) {
    var L = S.life(), out = [], seen = {}, here = function (s) { return !seen[s] && (!t || S.by[s].t === t) && !L[s].fading && !(L[s].wait && L[s].stage) && !S.resting(s); };
    function strong(s) { return NEW && L[s].stage === 3; }     // a check would change nothing until its review is due
    function add(s, steps) { if (here(s) && !(strong(s) && steps.some(function (x) { return x.k === 'check'; }))) { seen[s] = 1; out.push(steps); } }
    function study(s) { return [item(S.task('learn', s)), checked(s)]; }
    S.mine.weak.forEach(function (w) { add(w.star, strong(w.star) ? [item(S.improve(w))] : [item(S.improve(w)), checked(w.star)]); });
    var x = NEW && lost(t); if (x && x.know && here(x.star)) { var l = strong(x.star) ? [item(S.task('learn', x.star))] : S.mine.learned[x.star] > x.t ? [checked(x.star)] : study(x.star); l[0].why = x.say; l[0].lost = 1; add(x.star, l); }
    Object.keys(S.TOPICS).forEach(function (n) { if (!t || t === +n) S.shorts(+n).forEach(function (s) { if (!strong(s)) add(s, [item(S.lesson(s))].concat(S.lesson(s).kind === 'learn' ? checked(s) : [])); }); });     // what a diagnostic test found, in the order its result page gives
    var h = NEW && Run.held(true); if (h && h.star && /^(learn|check)$/.test(h.type)) add(h.star, h.type === 'learn' ? study(h.star) : [checked(h.star)]);     // one left half way stays in the plan
    S.tasks().sort(function (a, b) { return (a.kind === 'learn' ? 0 : 1) - (b.kind === 'learn' ? 0 : 1); }).forEach(function (x) { if (!x.star || !x.run || x.kind === 'review' || x.kind === 'improve' || x.kind === 'held') return; var l = L[x.star]; if (l.stage || l.tries || l.level >= 4) add(x.star, x.kind === 'learn' || l.stage < 2 && (l.stage || l.tries) ? study(x.star) : [item(x)]); });
    S.STARS.filter(function (x) { return (L[x.id].stage || L[x.id].tries) && !L[x.id].full && scored(x.id) != null; }).sort(function (a, b) { return scored(a.id) - scored(b.id); }).forEach(function (x) { add(x.id, L[x.id].stage < 2 || scored(x.id) < 70 ? study(x.id) : [checked(x.id)]); });
    var last = 0, at = 0; S.STARS.forEach(function (x) { if (L[x.id].last > at) { at = L[x.id].last; last = x.t; } });
    var fresh = S.STARS.filter(function (x) { return !L[x.id].stage && !L[x.id].tries && !L[x.id].tested; }); fresh.filter(function (x) { return x.t === last; }).concat(fresh).forEach(function (x) { add(x.id, L[x.id].level >= 4 ? [checked(x.id)] : study(x.id)); });
    return out;
  }
  /** On the new dashboard, key ideas whose exam questions were done today wait until tomorrow. */
  function examined(s) { return NEW && S.onStar(s).some(function (r) { return r.kind === 'Exam question' && r.t >= +midnight(); }); }
  /** Stars for exam questions: tried already, lowest results first, taking each topic in turn. */
  function examStars(t) {
    var L = S.life(), by = {}, out = [], low = [];
    Object.keys(S.TOPICS).forEach(function (n) { low = low.concat(S.shorts(+n)); });     // weak in the diagnostic: learn it before its exam questions
    var l = S.STARS.filter(function (x) { return (!t || x.t === t) && low.indexOf(x.id) < 0 && (L[x.id].stage || L[x.id].tries) && !L[x.id].fading && !S.resting(x.id) && marksOn(x.id) && !examined(x.id); }).sort(function (a, b) { return (scored(a.id) == null ? 101 : scored(a.id)) - (scored(b.id) == null ? 101 : scored(b.id)); });
    l.forEach(function (x) { (by[x.t] = by[x.t] || []).push(x.id); }); var ts = Object.keys(by); while (ts.some(function (k) { return by[k].length; })) ts.forEach(function (k) { if (by[k].length) out.push(by[k].shift()); });
    return out;
  }
  /** t: a topic to plan for, if not the one kept. */
  function build(len, t) {
    if (t == null) t = topicNow(); var T = NEW && window.TestPlan && TestPlan.current(); if (T && T.topic === t && (t || following())) return TestPlan.build(T, len);
    if (window.PlanRules) return PlanRules.build(len, t);     // the rules of 26 Dec: what follows is the older planner page's
    var near = soon(), end = NEW ? (len < 30 ? 0 : 3) : len < 30 ? 2 : len < 50 ? 3 : 4, room = len - end, seq = [], used = {}, since = 0, breaks = NEW ? (len < 60 ? 0 : 1 + Math.floor((len - 60) / 40)) : len < 50 ? 0 : Math.floor(len / 40);
    if (near && near.t && !t) t = near.t; else if (near && near.t && near.t !== t) near = null; if (near && examStars(t).length < 2) near = null;     // nothing much started here: learn it first; a test on another topic doesn't change a topic the student has picked
    function put(x) { seq.push(x); room -= x.m; since += x.m; (x.run && x.run.stars || [x.star]).forEach(function (s) { if (s) used[s] = 1; }); }
    function rest() { if (breaks && since >= 25 && room >= REST + 10) { seq.push({ k: 'rest', m: REST, name: '', title: 'Break' }); room -= REST; since = 0; breaks--; } }
    function sum(b) { return b.reduce(function (n, x) { return n + x.m; }, 0); }
    function study(most, tt) { var b = blocksFor(tt == null ? t : tt).filter(function (b) { return !used[b[0].star] && sum(b) <= Math.min(room, most); })[0]; if (!b) return null; rest(); if (sum(b) > room) return null; b.forEach(put); return b[0].star; }
    function test(s, m) { if (!s || room < (NEW ? 8 : 5) || !marksOn(s) || examined(s)) return false; rest(); put(exam(s, Math.min(m, room, NEW ? 15 : m))); return true; }
    function other(tt) { return examStars(tt).filter(function (s) { return !used[s]; })[0]; }
    var rev = room >= 13 && reviews(len < 30 || near && len < 50 ? 1 : len < 50 ? 2 : 3, len < 30 || near || NEW ? t : 0), star = null, i, two;
    if (rev) put(rev);
    var again = NEW && len >= 30 && lost(t); if (again && !again.know && !used[again.star] && !S.mine.weak.length && test(again.star, 15)) seq[seq.length - 1].why = again.say;     // different exam questions where one was known but not used, once any corrections are done
    var tech = NEW && len >= 30 && !t && !near && !lost(t) && !S.mine.weak.length && technique(); if (tech && tech.m <= room) put(tech);
    if (near) {
      /* close to an exam: go over the weakest idea, then exam questions on it and on others */
      var b = blocksFor(t).filter(function (b) { return b.length > 1; })[0]; if (b && len >= 30 && b[0].m <= 9) { put(b[0]); test(b[0].star, NEW ? 15 : 12); }
      for (i = 0; i < 12 && room >= 8 && test(other(t), 15); i++);
      for (i = 0; i < 8 && room >= 13; i++) { var more = study(99, t); if (!more) break; test(more, 15); }
    } else {
      if (len < 30 && rev) { var w = blocksFor(t)[0]; if (w && w[0].k === 'improve') { put(w[0]); star = w[0].star; } else star = rev.star; }     // too short for a review and a check: review, then exam questions
      else star = study(99);
      if (star && (len >= 30 || !blank())) test(star, len < 50 ? 25 : 15);
      two = S.by[star] ? S.by[star].t : t;
      /* the simulation for the idea just learned, if its quiz hasn't been taken; if it has none, the topic's lab */
      var own = star && !seq.some(function (x) { return x.k === 'lab'; }) && S.labFirst(star), lab = own || S.LABS.filter(function (l) { return l.t === two && !(S.base.labs || {})[two] && !S.starsOf(two).some(function (x) { return S.lastTest(x.id); }) && S.starsOf(two).some(function (x) { return S.life()[x.id].stage < 3; }) && !seq.some(function (x) { return x.k === 'lab'; }); })[0];
      var core = NEW && len >= 50 && !t && !blank() && !tech && coreStep(); if (core && core.m <= room) put(core);     // one core skill in a session of an hour with no topic chosen
      if (lab && len >= 50 && room >= 15 && !blank()) { rest(); put(item(own ? S.task('lab', star) : labStep(lab))); }
      for (i = 0; i < 8 && room >= 8; i++) if (!(i % 2 ? study(99, blank() ? two : t) || test(other(two) || other(t), 15) : test(other(two), 15) || study(99, two) || study(99, t))) break;
    }
    if (!NEW) seq.forEach(function (x) { if (x.k === 'exam' && room > 0) { var m = x.m; size(x, Math.min(25, x.m + room)); room -= x.m - m; } });     // spare minutes go to exam questions; if they can't, the session ends early instead of being padded
    if (!seq.length) { var one = reviews(1, t), l = blocksFor(t).filter(function (b) { return b[0].m <= room; })[0]; if (one) put(one); else if (!test(other(t), room) && l) put(l[0]); }     // a very short session is one step
    if (seq.length && seq[seq.length - 1].k === 'rest') seq.pop();
    seq.push({ k: 'end', m: Math.min(5, end + room), name: '', title: 'Finish' }); return seq;
  }
  function labStep(l) { var d = (S.base.labs || {})[l.t]; return { kind: 'lab', t: l.t, title: l.n, name: l.n, why: d ? 'Your last quiz in it was ' + d[0] + '/' + d[1] : 'Not tried yet', href: '../lightkeeper/sims/' + l.f + '?route=' + LK_ROUTE }; }
  /** A test of the whole topic, where there is one and the topic has few answers so far. */
  function diagnostic(t, asked) { var d = t && window.Diagnostic && Diagnostic.info && (asked || !Diagnostic.skipped(t)) && S.topic(t).exam.state !== 'judged' && Diagnostic.info(t); return d ? item({ kind: 'diagnostic', t: t, m: d.m, title: 'Diagnostic test on ' + S.TOPICS[t], name: S.TOPICS[t], why: d.open ? 'You have started this' : 'Not enough answers yet to suggest what to work on', run: d.run }) : null; }
  /** Today's plan: the suggestion, or the student's own version of it until they pick a time again or finish more work. */
  function plan() {
    var len = length(), seq = isOwn() ? ownSteps() : build(len), at = 0; seq.forEach(function (s) { s.at = at; at += s.m; }); return seq;
  }
  /** The student's own version of today's plan. On the new dashboard, steps they have finished since then are left out, and the rest stay as they chose. */
  function ownSteps() {
    var o = S.mine.own, seq = JSON.parse(JSON.stringify(o.seq)); if (!NEW) return seq;
    function after(t) { return t > o.at; }
    return tidy(seq.filter(function (s) {
      if (s.k === 'learn') return !after(S.mine.learned[s.star]);
      if (s.k === 'improve') return S.mine.weak.some(function (w) { return w.pt === s.run.pt; });
      if (s.k === 'lab' && s.star) { var test = S.lastTest(s.star); return !(test && after(test.t)); }
      return !(tested(s.k) && s.run && (s.run.stars || [s.star]).every(function (x) { var c = S.lastCheck(x); return c && after(c.t); }));
    }));
  }
  /** Breaks that no longer sit between two steps go. */
  function tidy(seq) { return seq.filter(function (s, i) { return s.k !== 'rest' || i && seq[i - 1].k !== 'rest' && seq[i + 1].k !== 'end'; }); }
  /** Keep a whole new version of today's plan, from the dashboard's Edit plan. */
  function keep(seq, say, t) { keep1(say); if (t != null && t !== topicNow()) putTopic(t); S.mine.own = { day: iso(midnight()), len: length(), n: S.mine.results.length, t: topicNow(), at: Date.now(), seq: tidy(seq) }; S.save(); redraw(); toast(say, true); }
  /** A step in words, for the one line that says what changed. */
  function said(s) { return s.again ? 'going back over ' + s.name : s.k === 'rest' ? 'the break' : ({ check: 'the quiz on ', review: 'the review of ', mixed: 'the review of ', learn: 'the lesson on ', improve: 'work on ', paper: 'the timed test, ', set: 'the ', practise: 'practice on ', rate: 'rating ', diagnostic: 'the diagnostic test on ', lab: s.star ? 'the simulation and quiz on ' : 'the ', exam: 'exam questions on ' }[s.k] || '') + s.name; }
  function total(seq) { return seq.reduce(function (n, s) { return n + s.m; }, 0); }
  /** Change today's plan. Breaks that no longer sit between two steps go. */
  function edit(say, fn) {
    var seq = plan(); keep1(say); fn(seq);
    S.mine.own = { day: iso(midnight()), len: length(), n: S.mine.results.length, t: topicNow(), at: Date.now(), seq: tidy(seq) }; S.save(); redraw(); toast(say, true);
  }
  function move(i, to) { var s = plan()[i]; edit('Moved ' + said(s), function (q) { q.splice(to, 0, q.splice(i, 1)[0]); }); }
  /** Other things that could go in this line, none already in the plan. */
  function others(seq, s, tt) {
    if (tt == null) tt = topicNow(); var t = tt || s.t, have = {}, had = seq.some(function (x) { return x.k === 'mixed' || x.k === 'review'; }), out = [], n = 0; seq.forEach(function (x) { if (x.star) have[x.star] = 1; });
    function add(x) { if (x && !(x.star && have[x.star])) { out.push(x); if (x.star) have[x.star] = 1; return true; } }
    if (!had) add(reviews(3)); if (!seq.some(function (x) { return x.k === 'diagnostic'; })) add(diagnostic(t, true));
    var B = blocksFor(t).concat(tt ? [] : blocksFor(0)); B.some(function (b) { return b.length > 1 && add(b[0]) && ++n === 2; }); B.some(function (b) { return b.length === 1 && add(b[0]); });
    n = 0; examStars(t).concat(tt ? [] : examStars(0)).some(function (x) { return !have[x] && add(exam(x, s.k === 'exam' ? s.m : 10)) && ++n === (s.k === 'exam' ? 2 : 1); });
    var l = S.LABS.filter(function (l) { return l.t === t; })[0]; if (l && !seq.some(function (x) { return x.k === 'lab'; })) add(item(labStep(l)));
    if (NEW && !tt && !seq.some(function (x) { return x.core; })) add(coreStep());
    return out.slice(0, 6);
  }
  /** Put step x in line i. A lesson's own check, and the exam questions on the same idea, go with it. */
  function swapIn(q, i, x) {
    var old = q[i], c = q[i + 1], pair = old.k === 'learn' || old.k === 'improve', to = x.k === 'learn' || x.k === 'improve'; q[i] = x; if (!pair) { if (x.k === 'learn') q.splice(i + 1, 0, checked(x.star)); return; }
    if (c.k === 'check' && c.star === old.star) { if (to) q[i + 1] = checked(x.star); else q.splice(i + 1, 1); }
    if (to) q.forEach(function (e, n) { if (n > i && e.k === 'exam' && e.star === old.star) q[n] = exam(x.star, e.m); });
    else if (!S.life()[old.star].stage) for (var n = q.length - 1; n > i; n--) if (q[n].k === 'exam' && q[n].star === old.star) q.splice(n, 1);     // no exam questions on an idea that is no longer taught
    if (x.k === 'diagnostic') while (total(q) > length() && q.length > i + 2) { var out = q.splice(q.length - 2, 1)[0]; if (out.k === 'check' && q[q.length - 2].k === 'learn' && q.length > i + 2) q.splice(q.length - 2, 1); }     // a long test takes the time of the steps after it
  }
  /** Why this order, saying only what is true of this session. */
  function reasons(seq) {
    var out = [], near = soon(), ex = seq.filter(function (s) { return s.k === 'exam' || NEW && /^(set|paper)$/.test(s.k); }), T = topicNow();
    function pair(k) { return seq.some(function (s, i) { return s.k === k && (seq[i + 1].k === 'check' || seq[i + 1].k === 'lab') && seq[i + 1].star === s.star; }); }
    if (near && 2 * total(ex) > total(seq) && (!near.t || !T || T === near.t)) out.push('Your ' + near.name + ' is on ' + day(fromIso(near.d)) + ', so exam questions get the most time.');
    if (/mixed|review/.test(seq[0].k)) out.push('Remembering something from before is a good way to start, and it keeps it in your memory.');
    if (pair('learn')) out.push('A quiz straight after a lesson shows what you understood.');
    if (window.PlanRules && !T && !following()) { if (seq.some(function (s) { return s.k === 'learn' && s.star && !s.lost && PlanRules.group(s.star) === 1; })) out.push(PlanRules.groups() ? 'New key ideas start with the ones that earn you the most marks.' : 'New key ideas start with the ones worth most exam marks.'); if (PlanRules.taught().length) out.push('Key ideas you haven\'t covered in school yet are left until later.'); }
    if (ex.some(function (e) { return e.star && seq.slice(0, seq.indexOf(e)).some(function (s) { return s.star === e.star; }); })) out.push('Exam questions on the same idea show whether you can use it.');
    if (seq.some(function (s) { return s.k === 'rest'; })) out.push('A short break helps you concentrate.');
    return out.length ? out : [isOwn() ? 'You chose this order.' : 'The step that helps you most comes first.'];
  }
  function todays() { var w = '@' + iso(monday(0)), did = S.mine.done || {}; return blocks(0).filter(function (b) { return b.sj === 'phys' && b.d === dayNo() && b.s + b.len > nowMin() && !P().marks[series(b) + w] && !did[series(b) + w]; })[0]; }
  function length() { var T = following(); if (T) return TestPlan.length(T); if (NEW) return S.mine.len || (blank() ? 20 : 60); var b = todays(); return S.mine.len || (b ? Math.max(MIN, b.len) : 20); }
  function begins() { return Math.ceil(nowMin() / 5) * 5; }
  function live() { var s = S.mine.session; return s && (s.day === iso(midnight()) || Date.now() - s.t0 < 4 * 3600000) ? s : null; }     // a session begun before midnight carries on after it
  function gold(act, word) { return '<button class="gold" data-pl="' + act + '"><span>' + word + '</span>' + I('arrow') + '</button>'; }
  function sentence(s) { var g = live(), d = g && g.did[g.did.length - 1], r = g && s.opened && labScore(g, s); if (r) return 'Quiz: ' + r.got + '/' + r.of; return s.k === 'rest' ? 'Up next: ' + g.steps[g.i + 1].title : why(s, d) || ''; }
  function first(s, label, times, btn, act, extra) {
    return '<div class="now1"><div class="pp">' + (s.k === 'rest' || s.core ? '<span class="cup">' + I(s.core ? 'skill' : 'cup') + '</span>' : s.t ? Art.picture(s.star, s.t) : Art.picture(s.run.stars[0], S.by[s.run.stars[0]].t)) + '</div><div class="pwh"><p class="lab">' + label + '</p><h2>' + esc(s.title) + '</h2><p class="why">' + esc(sentence(s)) + '</p><p class="tm">' + I('clock') + times + '</p>' + gold(act, btn) + (extra || '') + '</div></div>';
  }
  function today() {
    var g = live(); if (g) return going(g);
    var len = length(), seq = plan(), sum = total(seq), t0 = begins(), own = LENS.indexOf(len) < 0;
    var ask = '<div class="ask"><h1 id="howlong">How long have you got?</h1><div class="lens" role="radiogroup" aria-labelledby="howlong">' + LENS.map(function (m) { var on = m === len && !other; return '<button role="radio" aria-checked="' + on + '" data-pl="len" data-n="' + m + '">' + (on && !NEW ? I('tick') : '') + (NEW && m === 60 ? '1 hour' : dur(m)) + '</button>'; }).join('') +
      (other ? '<span class="oth"><input id="mins" inputmode="numeric" aria-label="Minutes" placeholder="Minutes" value="' + (own ? len : '') + '"><button class="blue" data-pl="mins">Done</button></span>' : '<button role="radio" aria-checked="' + own + '" data-pl="other">' + (own ? (NEW ? '' : I('tick')) + dur(len) : 'Other') + '</button>') + '</div>' + (other ? '<p class="err" role="alert"></p>' : '') + (choosing() ? '' : '<label class="tpc"><span>Topic</span><select id="tpc">' + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (t) { return '<option value="' + t + '"' + (t === topicNow() ? ' selected' : '') + '>' + (t ? S.TOPICS[t] : 'Any topic') + '</option>'; }).join('') + '</select></label>') + '</div>';
    if (choosing()) return ask + '<div class="tt2"><div class="pln studying"><h2>What are you studying?</h2><div class="tps">' + [1, 2, 3, 4, 5, 6, 7, 8].map(function (t) { return '<button data-pl="topic" data-n="' + t + '">' + Art.topic(t) + '<span>' + S.TOPICS[t] + '</span></button>'; }).join('') + '</div><button class="quiet" data-pl="topic" data-n="0">Not sure</button></div>' + mine() + '</div>';
    var none = seq[0].k === 'end';
    return ask + '<div class="tt2"><div class="go1">' + (none ? '' : '<b class="clk">' + hm(t0) + ' to ' + hm(t0 + sum) + '</b><p class="why">' + (sum === 60 ? '1 hour' : sum > 60 ? dur(sum) : sum + ' minutes') + '</p>' + gold('start', 'Start') + (NEW && seq[0].k === 'diagnostic' ? '<button class="quiet" data-pl="skiptest" data-t="' + seq[0].t + '">Skip the test</button>' : '')) + '</div>' +
      '<div class="pln">' + (none ? '<div class="nowt"><p>Nothing in this session</p></div>' : '<div class="tbl" role="table"><div class="tl th" role="row"><span role="columnheader">Time</span><span role="columnheader">Activity</span><span role="columnheader">Topic</span><span role="columnheader">Length</span></div>' +
      seq.map(function (s, i) { var c = '<span role="cell" class="t">' + hm(t0 + s.at) + '</span><b role="cell">' + kind(s) + '</b><span role="cell" class="nm1">' + (s.k === 'rest' ? I('cup') : s.core ? I('skill') : s.t ? Art.topic(s.t) : s.k === 'mixed' ? Art.stage({ fading: true }) : '') + '<i>' + esc(s.k === 'end' ? (none ? '' : 'How confident are you now?') : s.name) + (why(s, seq[i - 1]) && s.k !== 'rest' ? '<small>' + esc(why(s, seq[i - 1])) + '</small>' : '') + '</i></span><span role="cell" class="m">' + (NEW && s.k === 'end' && !s.m ? 'Optional' : s.m + ' min') + '</span>';
        return s.k !== 'end' ? '<button role="row" class="tl" data-pl="row" data-n="' + i + '">' + c + '</button>' : '<div role="row" class="tl fin1">' + c + '</div>'; }).join('') + '</div>') +
      '<div class="pf1">' + (none ? '' : '<button class="quiet" data-pl="why">Why this order?</button>') + (NEW ? none ? '' : '<button class="quiet" data-dash="edit">Edit plan</button>' : S.mine.own && seq.length && isOwn() ? '<button class="quiet" data-pl="again">Suggest again</button>' : '') + '<span class="gap"></span>' + backs() + '</div></div>' +
      mine() + '</div>';
  }
  /** The student's own choices, always there beside the plan. */
  function mine() {
    var n = reviews(), due = n ? (n.run.stars || [1]).length : 0;
    return '<nav class="own1" aria-labelledby="own1"><h2 id="own1">Choose for myself</h2>' + (due ? '<button data-pl="reviews">' + Art.stage({ fading: true }) + '<span>' + (S.story() ? 'Star reviews' : 'Reviews') + '</span><b>' + due + '</b>' + I('go') + '</button>' : '') +
      (NEW ? [['map', 'book', 'Map'], ['exams', 'paper', 'Exams'], ['resources', 'lab', 'Resources']] : [['topics', 'book', 'Topics'], ['exams', 'paper', 'Exam questions'], window.Resources ? ['resources', 'lab', 'Resources'] : ['labs', 'lab', 'Labs'], ['skills', 'skill', 'Skills']]).map(function (x) { return '<a href="#' + x[0] + '">' + I(x[1]) + '<span>' + x[2] + '</span>' + I('go') + '</a>'; }).join('') + '</nav>';
  }
  function isOwn() { var o = S.mine.own; return !!o && o.day === iso(midnight()) && o.len === length() && (o.t || 0) === topicNow() && (NEW ? ownSteps().length > 1 : o.n === S.mine.results.length); }
  /** One line of the plan: what it is, what could go there instead, and where it goes. */
  function row(i) {
    if (NEW) return Dash.edit(i);     // one Edit plan, wherever it is opened
    var seq = plan(), s = seq[i], last = seq.length - 2, o = s.k === 'rest' ? [] : others(seq, s); ed = { row: i, seq: o };
    Pages.pop(s.title, '<p class="why">' + (s.k === 'rest' || !why(s, seq[i - 1]) ? '' : esc(why(s, seq[i - 1])) + ' · ') + s.m + ' minutes</p><div class="mv"><button class="line" data-pl="mv" data-n="-1"' + (i ? '' : ' disabled') + '>' + '<span class="flip">' + I('down') + '</span>' + 'Earlier</button><button class="line" data-pl="mv" data-n="1"' + (i < last ? '' : ' disabled') + '>' + I('down') + 'Later</button></div>' +
      (o.length ? '<h3>Swap for</h3><ul class="swp">' + o.map(function (x, n) { return '<li><button data-pl="swap" data-n="' + n + '"><b>' + (x.over ? kind(x) : KIND[x.k][0]) + '</b><span>' + esc(x.name) + '</span><i>' + x.m + ' min</i></button></li>'; }).join('') + '</ul>' : ''),
      '<button class="quiet" data-pl="leave">Leave out</button><button class="blue" data-act="shut">Done</button>');
  }
  function pager(act, at, of, words) { return '<div class="pgr"><button data-pl="' + act + '" data-n="-1" aria-label="Previous"' + (at ? '' : ' disabled') + '>' + I('back') + '</button><span>' + words + '</span><button data-pl="' + act + '" data-n="1" aria-label="Next"' + (at < of - 1 ? '' : ' disabled') + '>' + I('go') + '</button></div>'; }

  /* ---- a session under way: one step at a time. Each step is a real set, and its result page leads to the next one ---- */
  function step(g) { return g.steps[g.i]; }
  function left(g) { return g.steps.slice(g.i).reduce(function (n, s) { return n + s.m; }, 0); }
  function begin() { var seq = plan(); if (following()) TestPlan.begun(); S.mine.session = { day: iso(midnight()), t0: Date.now(), i: 0, steps: seq.map(function (s, i) { var o = {}; ['k', 'star', 't', 'm', 'title', 'name', 'why', 'run', 'href', 'core', 'over'].forEach(function (f) { o[f] = s[f]; }); if (s.k === 'rest') o.next = seq[i + 1].title; return o; }), did: [] }; S.save(); go(); }
  /** Do the step the session has reached. */
  function go() {
    var g = live(), s = g && step(g), o = $('.toast'); if (!s) return; if (o) o.remove();     // an old Undo must not take back a finished step
    var out = s.href || s.k === 'learn' && Learn.lab(s.star); if (s.run && !out) return Run.start(s.run);
    if (out) { s.opened = 1; S.save(); window.open(out, '_blank'); if (location.hash === '#plan' || NEW && /^(#home)?$/.test(location.hash)) redraw(); else if (S.via) location.replace('#plan'); else location.hash = '#plan'; return; }     // exam questions and labs are pages of their own: they open in a new tab, and Done here moves on
    if (s.k === 'rate') { location.hash = '#rate/' + s.t; return; }
    if (NEW && s.k === 'end') { if (Dash.ideas().length) location.hash = '#results/conf/session'; else close(); return; }     // the last step: how confident are you now, on what this session was about (John, 26 Dec)
    if (location.hash === '#plan') redraw(); else location.hash = '#plan';
  }
  /** The result page asks this once for each finished set: was it the session's step? */
  function after(r) {
    var g = live(), s = g && step(g); if (!s || g.seen === r.t || r.t < g.t0) return; g.seen = r.t;
    if (s.run && r.type === s.run.type && (r.star || '') === (s.run.star || '') && (r.pt || '') === (s.run.pt || '') && (s.k !== 'diagnostic' || r.topic === s.run.t)) { g.did.push({ k: s.k, star: s.star, stars: s.run.stars, name: s.name, again: s.again, got: r.got, of: r.of }); g.i++; if (s.k === 'diagnostic') replan(g); else adapt(g, s, r); }
    else g.did.push({ k: r.type, star: r.star, stars: r.stars, name: r.type === 'diagnostic' ? S.TOPICS[r.topic] : r.type === 'improve' ? S.point(r.pt) : r.star ? S.name(r.star) : '', got: r.got, of: r.of });     // extra work, such as an improving page, is listed too
    S.save();
  }
  /** A lesson stopped (player.js): the check and exam questions on that star go too, with any break left first or last, and the session moves on. */
  function stopped(star) {
    var g = live(), s = g && step(g); if (!s) return false;
    if (s.k === 'learn' && s.star === star) {
      g.i++; g.steps = g.steps.filter(function (x, i) { return i < g.i || !(x.star === star && /^(check|exam)$/.test(x.k)); });
      g.steps = g.steps.filter(function (x, i) { return i < g.i || x.k !== 'rest' || i > g.i && g.steps[i - 1].k !== 'rest' && g.steps[i + 1].k !== 'end'; }); S.save();
    }
    return true;
  }
  /** The newest score on the quiz in this step's simulation, from this session, or undefined. */
  function labScore(g, s) { return s.k === 'lab' && s.star ? S.onStar(s.star).filter(function (r) { return r.kind === 'Lab check' && r.t >= g.t0; }).pop() : undefined; }
  function low(d) { return d.of && 100 * d.got / d.of < S.RULES.open; }
  /** A low score on the quiz in a simulation: go back over the idea next, on a point that was missed if some of it was right, and leave its exam questions for another day. */
  function backOver(g, s, r) {
    var pt = r.got && (r.miss || [])[0], x = item(pt ? S.improve({ star: s.star, pt: pt, lost: 1, of: 1, missed: [], t: r.t }) : S.task('learn', s.star));
    x.again = 1; x.title = 'Go back over ' + (pt ? S.point(pt).replace(/^[A-Z](?=[a-z])/, function (a) { return a.toLowerCase(); }) : S.name(s.star)); x.why = 'You got ' + r.got + '/' + r.of + ' on the quiz';
    g.steps = g.steps.filter(function (y, i) { return i < g.i || !(y.k === 'exam' && y.star === s.star); }); g.steps.splice(g.i, 0, x);
    g.steps = g.steps.filter(function (y, i) { return i <= g.i || y.k !== 'rest' || g.steps[i - 1].k !== 'rest' && g.steps[i + 1].k !== 'end'; });
  }
  /** The diagnostic test in a session is done or skipped: the rest of the session is planned again from what is known now. */
  function replan(g) {
    var m = left(g); if (isOwn() || !NEW || m < MIN) return;
    g.steps = g.steps.slice(0, g.i).concat(build(m)); g.steps.forEach(function (s, i) { if (s.k === 'rest' && g.steps[i + 1]) s.next = g.steps[i + 1].title; });
  }
  /** Skip a diagnostic test (John, 26 Dec: it is never compulsory) and go straight to learning. start: open the first lesson; otherwise stay on the page, with Undo. */
  function skipTest(t, stay) {
    var g = live(), s = g && step(g), on = s && s.k === 'diagnostic' && s.t === t, half = Diagnostic.open(t), o = $('.toast'); if (o) o.remove(); half = half && JSON.parse(JSON.stringify(half));
    if (stay) { kept = g ? JSON.stringify(g) : null; keptTest = [t, half]; } Diagnostic.skip(t);
    if (on) { g.i++; replan(g); } else if (S.mine.own && S.mine.own.seq.some(function (x) { return x.k === 'diagnostic' && x.t === t; })) S.mine.own = null; S.save();
    if (stay) { redraw(); toast('Skipped the diagnostic test'); return back('unskip'); }
    if (on && step(g).k === 'learn') return go(); if (on) { location.hash = '#home'; return; }
    var L = S.life(), l = S.starsOf(t).filter(function (x) { return L[x.id].stage < 3; })[0]; if (l) Run.start({ type: 'learn', star: l.id }); else location.hash = '#map/' + t;
  }
  /** A check that went badly: the point that lost most marks comes before the exam questions on the same idea, inside the same time. */
  function adapt(g, s, r) {
    var n = step(g).k === 'rest' ? g.steps[g.i + 1] : step(g), at = g.steps.indexOf(n), w = s.k === 'check' && r.of && 100 * r.got / r.of < S.RULES.light && S.mine.weak.filter(function (w) { return w.star === s.star; })[0];
    if (w && n.k === 'exam' && n.star === s.star) { var fits = n.m >= 11; if (fits) size(n, n.m - 5); else g.steps.splice(at, 1); g.steps.splice(g.i, 0, item(S.improve(w))); if (step(g).k !== 'end' && g.steps[g.i + 1].k === 'rest' && g.steps[g.i + 2].k === 'end') g.steps.splice(g.i + 1, 1); }
  }
  /** Done on the rating page. The step is only finished if something was rated. */
  function rated(t) { var g = live(), s = g && step(g); if (s && s.k === 'rate' && s.t === t && S.topic(t).rated) { g.did.push({ k: 'rate', name: s.name }); g.i++; S.save(); } location.hash = NEW ? '#home' : '#plan'; }
  function next() { var g = live(), s = g && step(g); return s ? { title: s.title, m: s.m, why: s.k === 'end' ? '' : sentence(s), k: s.k, pt: s.run && s.run.pt, then: g.steps[g.i + 1] } : null; }
  function going(g) {
    var s = step(g), n = g.steps.length, foot = '<div class="then live"><b>' + (g.i + 1) + ' of ' + n + '</b><span class="trk" role="img" aria-label="Step ' + (g.i + 1) + ' of ' + n + '"><i style="width:' + 100 * g.i / n + '%"></i></span><button class="quiet" data-pl="stop">End session</button></div>';
    var held = Run.held(), same = held && s.run && held.type === s.run.type && (held.star || '') === (s.run.star || '');
    if (s.k === 'end' && g.did.length) return over(g);
    if (s.k === 'end') { S.mine.session = null; S.save(); return today(); }
    return '<h1 class="sr">Today\'s session</h1>' + first(s, 'Now · ' + s.m + ' min', left(g) + ' min left', same ? 'Carry on' : s.k === 'rest' ? NEW ? 'Carry on' : 'Back to it' : s.opened ? 'Done' : 'Start', s.k === 'rest' ? 'skip' : s.opened ? 'did' : 'go', s.k === 'rest' ? '' : (s.opened ? '<button class="quiet" data-pl="go">Open again</button>' : '') + '<button class="quiet" data-pl="skip">Skip</button>') + foot;
  }
  /** The physics block this session was for is done. Its week is the one the session began in. */
  function finished(g) {
    var d = new Date(g.t0), n = (d.getDay() + 6) % 7, m = d.getHours() * 60 + d.getMinutes(), w = Math.round((plus(new Date(d.getFullYear(), d.getMonth(), d.getDate()), -n) - monday(0)) / 604800000);
    var b = blocks(w).filter(function (b) { return b.sj === 'phys' && b.d === n && m >= b.s - 30 && m < b.s + b.len; })[0]; S.mine.done = S.mine.done || {}; var k = b && series(b) + '@' + iso(monday(w)); if (b && !S.mine.done[k]) { g.kept = k; S.mine.done[k] = 'done'; } S.save();
  }
  /** Count the session as done, once. */
  function count(g) {
    if (!g.kept) { g.kept = 1; finished(g); if (NEW) { var k = iso(new Date(g.t0)), l = S.mine.sessions = S.mine.sessions || []; if (l.indexOf(k) < 0) { l.push(k); S.save(); } } }
  }
  function close() { var g = live(), o = $('.toast'); if (o) o.remove(); if (g && g.did.length) count(g); S.mine.session = null; S.save(); if (/^(#home)?$/.test(location.hash)) redraw(); else location.replace('#home'); }     // replace: Back must not reopen a finished session
  function over(g) {
    count(g);
    if (NEW) { var some = Dash.ideas().length; return '<h1 class="sr">Today\'s session</h1><div class="now1"><div class="pp"><span class="cup">' + I('tick') + '</span></div><div class="pwh"><p class="lab">' + (g.ended ? 'Session ended' : 'That was the last step') + '</p>' + (some ? '<h2>Review confidence</h2><p class="why">How confident are you now?</p>' + gold('go', 'Start') + '<button class="quiet" data-pl="close">Finish session</button>' : gold('close', 'Finish session')) + '</div></div>'; }
    var L = S.life(), seen = {}, did = g.did, st = [].concat.apply([], did.map(function (d) { return d.stars || (d.star ? [d.star] : []); })).filter(function (s) { return !seen[s] && (seen[s] = 1); });
    return '<div class="fin"><h1>' + (g.ended ? 'Session ended' : 'Session finished') + '</h1><div class="fg"><ul class="didl">' + did.map(function (d) { return '<li>' + (low(d) ? '<i class="todo"></i>' : I('tick')) + '<b>' + kind(d) + '</b><span>' + esc(d.name) + '</span><span class="m">' + (d.of ? d.got + '/' + d.of : '') + '</span></li>'; }).join('') + '</ul>' +
      (st.length ? '<div><h2>How confident are you now?</h2>' + st.slice(0, 6).map(function (x) { return '<div class="rr"><b>' + esc(S.name(x)) + '</b>' + Pages.rate(L[x].level, x, true) + '</div>'; }).join('') + '</div>' : '') + '</div><div class="end">' + '<button class="blue" data-pl="close">Done</button></div></div>';
  }

  /* ---- my week ---- */
  /* a weekly block (rep) runs from the week `from` until the week `until`, leaving out the weeks in `skip`; any other block is for the week `wk` */
  function blocks(w) { var m = iso(monday(w)); return P().blocks.filter(function (b) { return b.rep ? !(b.from > m) && !(b.until <= m) && !(b.skip && b.skip.indexOf(m) >= 0) : b.wk === m; }).sort(function (a, b) { return a.d - b.d || a.s - b.s; }); }
  function isPast(b, w) { return w < 0 || w === 0 && (b.d < dayNo() || b.d === dayNo() && b.s + b.len <= nowMin()); }
  function planned(k, w) { return blocks(w).reduce(function (n, b) { return n + (!k || b.sj === k ? b.len : 0); }, 0); }
  function firstExam() { var t = iso(midnight()); return P().exams.filter(function (e) { return e.d >= t; }).sort(byDate)[0]; }
  function byDate(a, b) { return a.d < b.d ? -1 : a.d > b.d ? 1 : 0; }
  function paper(e) { var n = subj(e.sj); return e.p.indexOf(n) === 0 ? e.p : n + ' · ' + e.p; }
  function span(w) { var a = monday(w), b = plus(a, 6); return a.getMonth() === b.getMonth() ? a.getDate() + '–' + b.getDate() + ' ' + MON[b.getMonth()] : a.getDate() + ' ' + MON[a.getMonth()] + ' – ' + b.getDate() + ' ' + MON[b.getMonth()]; }
  /** The exams and tests on a day of My week, each opening its own editor. */
  function dayTests(d) {
    if (!NEW) return ''; var k = iso(d);
    return P().exams.filter(function (e) { return e.d === k; }).map(function (e) { return '<button class="blk tst" data-pl="exam" data-id="' + e.id + '"><b>Exam</b><span>' + esc(paper(e)) + '</span></button>'; }).concat(S.tests().filter(function (T) { return T.date === k; }).map(function (T) { return '<button class="blk tst" data-test="open" data-id="' + T.id + '"><b>Test</b><span>' + esc(S.TOPICS[T.topic] || 'Physics') + '</span></button>'; })).join('');
  }
  /** The sessions still to come in the plans for tests, by day: { date: [the test, minutes] }. */
  function sessions() { var o = {}; if (NEW && window.TestPlan) S.tests().forEach(function (T) { if (T.days > 0) TestPlan.plan(T).days.forEach(function (x) { o[x.d] = [T, TestPlan.fills(x)]; }); }); return o; }
  function myWeek() {
    var due = week < 0 ? {} : sessions();
    var a = monday(week), all = blocks(week), m = iso(a), e = firstExam(), T = NEW && S.test(); if (T && e && e.d < T.date) T = null;
    return '<div class="wkb"><button class="line sqb" data-pl="wk" data-n="-1" aria-label="Week before">' + I('back') + '</button><h1>' + span(week) + '</h1><button class="line sqb" data-pl="wk" data-n="1" aria-label="Week after">' + I('go') + '</button>' + (week ? '<button class="line" data-pl="wk" data-n="0">This week</button>' : '') + '<span class="gap"></span>' + backs() + '<button class="line" data-pl="add" data-d="' + (week ? 0 : dayNo()) + '">' + I('plus') + 'Add block</button><button class="gold" data-pl="fill"' + (week < 0 ? ' disabled' : '') + '><span>Fill my week</span></button></div>' +
      '<div class="dsel" role="radiogroup" aria-label="Day">' + DAYS.map(function (d, i) { return '<button role="radio" aria-checked="' + (i === sel) + '" data-pl="day" data-n="' + i + '">' + d + '<b>' + plus(a, i).getDate() + '</b></button>'; }).join('') + '</div>' +
      '<div class="wk">' + DAYS.map(function (d, i) {
        var now = !week && i === dayNo(), x = due[iso(plus(a, i))], at = x && all.filter(function (b) { return b.d === i && b.sj === 'phys' && !isPast(b, week); })[0], says = x && '<span class="tses">' + esc(TestPlan.topicName(x[0].topic)) + ' revision, <span class="nw">' + dur(x[1]) + '</span></span>';     // on a day with a physics block the session is in it
        return '<section class="dy' + (now ? ' now' : '') + (i === sel ? ' sel' : '') + '" data-day="' + i + '"><h2>' + d + ' ' + plus(a, i).getDate() + (now ? '<span>Today</span>' : '') + '</h2>' + dayTests(plus(a, i)) + all.filter(function (b) { return b.d === i; }).map(function (b) {
          var st = mark(b);
          return '<button class="blk sj-' + b.sj + (isPast(b, week) ? ' was' : '') + '" data-pl="edit" data-id="' + b.id + '"><b>' + subj(b.sj) + '</b><span>' + hm(b.s) + '–' + hm(b.s + b.len) + '</span>' + (b === at ? says : '') + (st ? '<span class="st">' + I(st === 'done' ? 'tick' : 'minus') + (st === 'done' ? 'Done' : 'Missed') + '</span>' : '') + '</button>'; }).join('') + (x && !at ? '<button class="blk sj-phys" data-test="open" data-id="' + x[0].id + '"><b>' + subj('phys') + '</b>' + says + '</button>' : '') +
          '<button class="add" data-pl="add" data-d="' + i + '" aria-label="Add a block on ' + d + '">' + I('plus') + '</button></section>'; }).join('') + '</div>' +
      '<div class="wkf"><button class="quiet" data-pl="hours">Weekly hours' + I('go') + '</button>' + (T ? '<button class="ex1" data-test="open" data-id="' + T.id + '"><b>Next test</b><span>' + esc(TestPlan.name(T)) + ' · ' + day(fromIso(T.date)) + '</span>' + I('go') + '</button>' : e ? '<button class="ex1" data-pl="exam" data-id="' + e.id + '"><b>First exam</b><span>' + esc(paper(e)) + ' · ' + day(fromIso(e.d)) + '</span>' + I('go') + '</button>' : '') + '</div>';
  }
  function backs() { var u = onDay() ? past1 : past, d = onDay() ? ahead1 : ahead; return '<span class="bks"><button data-pl="undo" aria-label="Undo" title="Undo"' + (u.length ? '' : ' disabled') + '>' + I('undo') + '</button><button data-pl="redo" aria-label="Redo" title="Redo"' + (d.length ? '' : ' disabled') + '>' + I('redo') + '</button></span>'; }
  /* a weekly block and everything changed from it share one series */
  function series(b) { return b.of || b.id; }
  function key(b) { return series(b) + '@' + iso(monday(week)); }
  function mark(b) { return P().marks[key(b)] || (S.mine.done || {})[key(b)]; }     // `done` holds blocks finished by a session: real work, so Undo leaves it alone
  /** The week in which another block uses this time, looking n weeks ahead, or null. */
  function clash(d, s, len, id, w, n) { for (var i = w; i < w + (n || 1); i++) if (blocks(i).some(function (b) { return (n > 1 ? series(b) : b.id) !== id && b.d === d && s < b.s + b.len && b.s < s + len; })) return i; return null; }
  /** The first free time on a day that is long enough, in the student's free times. */
  function slot(d, len, id, w, from, n) {
    var l = P().free[d]; for (var i = 0; i < l.length; i++) for (var s = l[i][0]; s + len <= l[i][1]; s += 15) if (s >= (from || 0) && !(w === 0 && (d < dayNo() || d === dayNo() && s < nowMin())) && clash(d, s, len, id, w, n) == null) return s;
    return null;
  }
  /** The part of a block that is about to change: one week of it, or this week and every later one (which replaces changes made to later weeks). */
  function part(p, id, later) {
    var m = iso(monday(week)), b = p.blocks.filter(function (x) { return x.id === id; })[0], c = JSON.parse(JSON.stringify(b)), r = series(b);
    if (!later && !b.rep) return b;
    c.id = p.next++; c.of = r; delete c.skip; delete c.until; delete c.from; delete c.wk; c.rep = later ? 1 : 0;
    if (later) { c.from = m; p.blocks = p.blocks.filter(function (x) { return series(x) !== r || (x.rep ? !(x.from >= m) : x.wk < m); }); p.blocks.forEach(function (x) { if (series(x) === r && x.rep && !(x.until <= m)) x.until = m; }); }
    else { c.wk = m; b.skip = (b.skip || []).concat(m); }
    p.blocks.push(c); return c;
  }
  /** Spread each subject's goal over the free time left: one block a subject a day, as far from its other days as possible. */
  function fill() {
    var n = 0, short = 0; if (!SUBJ.some(function (s) { return P().goals[s[0]]; })) return toast('Set your weekly goals first'); if (!P().free.some(function (l) { return l.length; })) return toast('Add when you\'re free first');
    change('', function (p) {
      var need = SUBJ.filter(function (s) { return p.goals[s[0]]; }).map(function (s) { return { k: s[0], left: p.goals[s[0]] - planned(s[0], week) }; }).filter(function (x) { return x.left >= 15; }).sort(function (a, b) { return b.left - a.left; });
      var score = function (k, d) { var l = blocks(week), same = l.filter(function (b) { return b.sj === k; }).map(function (b) { return Math.abs(b.d - d); }); return -(same.length ? Math.min.apply(null, same) : 7) + l.filter(function (b) { return b.d === d; }).length * .3; };
      for (var round = 0; round < 6; round++) need.forEach(function (x) {
        if (x.left < 15) return; var len = x.left >= 45 ? 45 : x.left >= 30 ? 30 : 20, ds = [0, 1, 2, 3, 4, 5, 6].filter(function (d) { return !blocks(week).some(function (b) { return b.d === d && b.sj === x.k; }); }).sort(function (a, b) { return score(x.k, a) - score(x.k, b); });
        for (var i = 0; i < ds.length; i++) { var s = slot(ds[i], len, null, week); if (s != null) { p.blocks.push({ id: p.next++, sj: x.k, d: ds[i], s: s, len: len, rep: 0, wk: iso(monday(week)) }); x.left -= len; n++; return; } }
      });
      short = need.some(function (x) { return x.left >= 15; });
    });
    if (!n) { past.pop(); redraw(); }
    toast((n ? 'Added ' + n + (n === 1 ? ' block' : ' blocks') : '') + (short ? (n ? '. ' : '') + 'Some hours didn\'t fit your free time' : n ? '' : 'Your week already meets your goals'), !!n);
  }

  /* ---- exams and goals ---- */
  function share(n) { return n < 95 ? 'about <b>' + n + '%</b>' : '<b>almost all</b>'; }
  /** What the weekly physics goal would cover by the exam, and what another hour would do (rule 12). An estimate, and it says so. */
  function outlook(m) {
    var a = NEW && window.PlanRules && PlanRules.forecast(m); if (!a) return ''; var b = PlanRules.forecast(m + 60), e = S.examPapers().filter(function (x) { return /P$/.test(x.id) && x.date >= iso(midnight()); })[0];
    return '<p class="why otl">' + dur(m) + ' of physics a week should cover key ideas worth ' + share(a.pct) + ' of the exam marks by ' + day(fromIso(e.date)) + (a.pct < 95 && b.pct > a.pct ? '. Another hour a week: ' + share(b.pct) : '') + '</p>';
  }
  function goals() {
    var p = P(), ts = NEW && window.TestPlan ? S.tests().filter(function (T) { return T.days >= 0; }) : [], ex = p.exams.concat(ts.map(function (T) { return { id: T.id, d: T.date, test: T }; })).sort(byDate), pages = Math.max(1, Math.ceil(ex.length / EXAMS)); exPage = Math.min(exPage, pages - 1);
    var sum = 0, free = 0; Object.keys(p.goals).forEach(function (k) { sum += p.goals[k]; }); p.free.forEach(function (l) { l.forEach(function (r) { free += r[1] - r[0]; }); });
    var more = sum - free, rest = SUBJ.filter(function (s) { return p.goals[s[0]] == null; });
    return '<div class="al"><div><h1><b>' + dur(sum) + '</b> of goals, ' + dur(free) + ' free</h1><span class="trk"><i style="width:' + Math.min(100, free ? 100 * sum / free : sum ? 100 : 0) + '%"></i></span></div><p' + (more > 0 ? ' class="over"' : '') + '>' + (more > 0 ? dur(more) + ' more than your free time' : dur(-more) + ' to spare') + '</p>' + backs() + '</div>' +
      '<div class="g3"><section><div class="gh"><h2>My exams</h2>' + (NEW && window.TestPlan ? '<button class="line" data-test="open">' + I('plus') + 'Test</button>' : '<span>' + ex.length + (ex.length === 1 ? ' paper' : ' papers') + '</span>') + '<button class="line" data-pl="exam">' + I('plus') + (NEW && window.TestPlan ? 'Exam' : 'Add') + '</button></div>' + (ex.length ? '<ul>' + ex.slice(exPage * EXAMS, (exPage + 1) * EXAMS).map(function (e) { if (e.test) return '<li><button class="grw" data-test="open" data-id="' + e.id + '"><b>' + esc(TestPlan.name(e.test)) + '</b><span>' + day(fromIso(e.d)) + '</span></button></li>'; return '<li><button class="grw" data-pl="exam" data-id="' + e.id + '"><b>' + esc(paper(e)) + '</b><span>' + day(fromIso(e.d)) + '</span></button></li>'; }).join('') + '</ul>' : '<p class="why">' + (S.examYear() ? 'No dates added for summer ' + S.examYear() + ' yet' : 'No exams added') + '</p>') + outlook(p.goals.phys) +
        '<div class="gf">' + (pages > 1 ? pager('expage', exPage, pages, exPage * EXAMS + 1 + '–' + Math.min(ex.length, (exPage + 1) * EXAMS) + ' of ' + ex.length) : '<span></span>') + (NEW && !firstExam() ? '<button class="quiet" data-act="examyear">' + (S.examYear() ? 'Summer ' + S.examYear() : 'Exam year') + '</button>' : '') + (firstExam() ? '<button class="quiet" data-pl="stages">Revision stages' + I('go') + '</button>' : '') + '</div></section>' +
      '<section><div class="gh"><h2>When I\'m free</h2></div><ul>' + DAYS.map(function (d, i) { return '<li class="grw"><b>' + d + '</b><span class="tms">' + p.free[i].map(function (r, j) { return '<button class="ed" data-pl="free" data-d="' + i + '" data-n="' + j + '">' + hm(r[0]) + '–' + hm(r[1]) + '</button>'; }).join('') + '<button class="pl" data-pl="free" data-d="' + i + '" aria-label="Add a time on ' + d + '">' + I('plus') + '</button></span></li>'; }).join('') + '</ul></section>' +
      '<section><div class="gh"><h2>Weekly goals</h2></div><ul>' + SUBJ.filter(function (s) { return p.goals[s[0]] != null; }).map(function (s) { var g = p.goals[s[0]]; return '<li class="grw"><b>' + s[1] + '</b><span class="stp"><button data-pl="goal" data-k="' + s[0] + '" data-n="-15" aria-label="15 minutes less ' + s[1] + '"' + (g ? '' : ' disabled') + '>' + I('minus') + '</button><input data-goal="' + s[0] + '" value="' + dur(g) + '" aria-label="' + s[1] + ' hours a week"><button data-pl="goal" data-k="' + s[0] + '" data-n="15" aria-label="15 minutes more ' + s[1] + '">' + I('plus') + '</button></span></li>'; }).join('') + '</ul>' + (rest.length ? '<div class="gf"><button class="quiet" data-pl="subject">' + I('plus') + 'Add subject</button></div>' : '') + '</section></div>';
  }

  /* ---- the pop-ups: one editor each for a block, an exam and a free time ---- */
  var ed = null;
  function seg(act, list, on, name) { return '<div class="sg2" role="radiogroup" aria-label="' + name + '">' + list.map(function (x) { return '<button role="radio" aria-checked="' + (x[0] === on) + '" data-pl="' + act + '" data-k="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>'; }
  function field(name, inner) { return '<div class="fl"><span>' + name + '</span><div>' + inner + '</div></div>'; }
  function pop(title, body, del) { var o = $('.pop .pb'), top = o ? o.scrollTop : 0; Pages.pop(title, body + '<p class="err" role="alert"></p>', (del ? '<button class="quiet" data-pl="del">' + del + '</button><span class="gap"></span>' : '') + '<button class="quiet" data-pl="cancel">Cancel</button><button class="blue" data-pl="save">Done</button>'); if (top) $('.pop .pb').scrollTop = top; }
  function editBlock() {
    var b = ed.b, old = b.id && isPast(find(b.id), week), went = old ? field('How it went', seg('f-st', [['done', 'Done'], ['missed', 'Missed']], ed.st, 'How it went')) : '', days = DAYS.map(function (d, i) { return [i, d]; });
    pop(b.id ? 'Edit block' : 'Add block', went + field('Subject', seg('f-sj', SUBJ, b.sj, 'Subject')) + field('Day', seg('f-d', days, b.d, 'Day')) + field('Start', '<input id="fs" value="' + hm(b.s) + '" aria-label="Start time"><span class="to">to ' + hm(b.s + b.len) + '</span>') + field('Length', seg('f-len', [20, 30, 45, 60, 90].map(function (m) { return [m, dur(m)]; }), b.len, 'Length')) +
      (ed.was ? (old ? '' : field('Change', seg('f-for', [['one', 'This week'], ['later', 'Every week from now']], ed.scope, 'Change'))) : field('Every week', '<button class="swb" role="switch" aria-checked="' + !!b.rep + '" aria-label="Every week" data-pl="f-rep"><span class="sw"></span></button>')), b.id ? 'Delete block' : '');
  }
  function editExam() { var e = ed.e; pop(e.id ? 'Edit exam' : 'Add exam', field('Subject', seg('f-ex', SUBJ, e.sj, 'Subject')) + field('Paper', '<input id="fp" class="wide" value="' + esc(e.p) + '" aria-label="Paper">') + field('Date', '<input id="fd" type="date" value="' + e.d + '" aria-label="Date">'), e.id ? 'Delete exam' : ''); }
  function editFree() { var r = ed.r; pop('Free on ' + ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'][ed.d], field('From', '<input id="ff" value="' + hm(r[0]) + '" aria-label="From">') + field('To', '<input id="ft" value="' + hm(r[1]) + '" aria-label="To">'), ed.j != null ? 'Remove time' : ''); }
  function bad(t, more) { var p = $('.pop .err') || $('.ask .err'); p.innerHTML = esc(t) + (more || ''); p.scrollIntoView({ block: 'nearest' }); return false; }
  function keepFields() { var x = $('#fs'); if (x) { var t = readTime(x.value); if (t != null) ed.b.s = t; } x = $('#fp'); if (x) ed.e.p = x.value; x = $('#fd'); if (x) ed.e.d = x.value; }
  function saveBlock() {
    var b = ed.b, t = readTime($('#fs').value), m = iso(monday(week)); if (t == null) return bad('Type a time like 17:30');
    b.s = t; if (t + b.len > 1440) return bad('That runs past midnight');
    var many = ed.was ? ed.scope === 'later' : b.rep, n = many ? AHEAD : 1, me = many ? series(b) : b.id, c = clash(b.d, t, b.len, me, week, n), o = b.id && find(b.id), id;
    if (o && !(ed.was && many) && ['sj', 'd', 's', 'len', 'rep'].every(function (k) { return (b[k] || 0) === (o[k] || 0); })) {     // nothing moved: only how it went, or nothing at all
      Pages.shut(); if (ed.st && ed.st !== mark(o)) change('Saved ' + subj(b.sj) + ', ' + DAYS[b.d] + ' ' + hm(b.s), function (p) { p.marks[key(o)] = ed.st; }); return;
    }
    if (c != null) return bad('Another block uses this time' + (c > week ? ' on ' + day(plus(monday(c), b.d)) : ''), slot(b.d, b.len, me, week, 0, n) != null ? ' <button class="quiet" data-pl="find">Find a free time</button>' : '');
    Pages.shut();
    change((b.id ? 'Saved ' : 'Added ') + subj(b.sj) + ', ' + DAYS[b.d] + ' ' + hm(b.s) + (ed.was && !many ? ', this week only' : many ? ', every week from now' : ''), function (p) {
      var x; if (!b.id) { x = { id: p.next++ }; p.blocks.push(x); } else x = part(p, b.id, many);
      ['sj', 'd', 's', 'len'].forEach(function (k) { x[k] = b[k]; }); if (!ed.was) { x.rep = b.rep ? 1 : 0; if (x.rep) x.from = m; else x.wk = m; } if (ed.st) p.marks[key(x)] = ed.st; id = x.id; });
    var f = document.querySelector('[data-pl=edit][data-id="' + id + '"]'); if (f) f.focus({ preventScroll: true });
  }
  function saveExam() { var e = ed.e; keepFields(); e.p = e.p.trim(); if (!e.p) return bad('Type the paper\'s name'); if (!e.d) return bad('Choose the date'); if (e.d < iso(midnight())) return bad('That date has passed'); Pages.shut(); change((e.id ? 'Saved ' : 'Added ') + paper(e), function (p) { if (!e.id) e.id = p.next++; else p.exams = p.exams.filter(function (x) { return x.id !== e.id; }); p.exams.push(e); }); }
  function saveFree() {
    var a = readTime($('#ff').value), b = readTime($('#ft').value); if (a == null || b == null) return bad('Type times like 16:30'); if (b <= a) return bad('The end needs to be after the start');
    if (P().free[ed.d].some(function (r, j) { return j !== ed.j && a < r[1] && r[0] < b; })) return bad('This overlaps another free time');
    Pages.shut(); change('Saved ' + DAYS[ed.d] + ', ' + hm(a) + '–' + hm(b), function (p) { if (ed.j == null) p.free[ed.d].push([a, b]); else p.free[ed.d][ed.j] = [a, b]; p.free[ed.d].sort(function (x, y) { return x[0] - y[0]; }); });
  }
  function del() {
    Pages.shut(); if (ed.b) { var w = find(ed.b.id), all = ed.scope === 'later'; change('Deleted ' + subj(w.sj) + ', ' + DAYS[w.d] + ' ' + hm(w.s) + (ed.was ? all ? ', every week from now' : ', this week only' : ''), function (p) { var y = part(p, w.id, all); p.blocks = p.blocks.filter(function (x) { return x !== y; }); }); }
    else if (ed.e) change('Deleted ' + paper(ed.e), function (p) { p.exams = p.exams.filter(function (x) { return x.id !== ed.e.id; }); }); else change('Removed ' + DAYS[ed.d] + ', ' + hm(ed.r[0]) + '–' + hm(ed.r[1]), function (p) { p.free[ed.d].splice(ed.j, 1); });
  }
  function find(id) { return JSON.parse(JSON.stringify(P().blocks.filter(function (b) { return b.id === +id; })[0])); }

  /* ---- drag a block to another day: it lands in the first free gap at or after where it is dropped ---- */
  var drag = null, justDragged = false;
  document.addEventListener('pointerdown', function (e) { var b = e.target.closest('.blk[data-pl=edit]:not(.was)'); if (!b || e.button || innerWidth <= 760 || e.pointerType === 'touch') return; drag = { el: b, b: find(b.dataset.id), x: e.clientX, y: e.clientY }; });
  document.addEventListener('pointermove', function (e) {
    if (!drag) return; var dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (!drag.on && Math.abs(dx) + Math.abs(dy) < 8) return;
    drag.on = true; document.body.classList.add('dragging'); drag.el.classList.add('lift'); drag.el.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
    var col = [].filter.call(document.querySelectorAll('.dy'), function (c) { var r = c.getBoundingClientRect(); return e.clientX >= r.left && e.clientX < r.right; })[0], old = $('.drop'); if (old) old.remove(); drag.to = null; if (!col) return;
    var d = +col.dataset.day, above = [].filter.call(col.querySelectorAll('.blk[data-pl=edit]:not(.lift)'), function (x) { var r = x.getBoundingClientRect(); return r.top + r.height / 2 < e.clientY; }).pop(), a = above && find(above.dataset.id), s = slot(d, drag.b.len, drag.b.id, week, a ? a.s + a.len : 0);
    if (s == null) s = slot(d, drag.b.len, drag.b.id, week);
    var after = [].filter.call(col.querySelectorAll('.blk[data-pl=edit]:not(.lift)'), function (x) { return s != null && find(x.dataset.id).s < s; }).pop() || col.querySelector('h2');
    after.insertAdjacentHTML('afterend', '<div class="drop' + (s == null ? ' no' : '') + '">' + (s == null ? 'No free time' : hm(s) + '–' + hm(s + drag.b.len)) + '</div>'); if (s != null) drag.to = { d: d, s: s };
  });
  var dr = null;     // a line of today's plan, dragged up or down
  document.addEventListener('pointerdown', function (e) { var b = e.target.closest('.tl[data-pl=row]'); if (!b || e.button || e.pointerType === 'touch') return; dr = { el: b, i: +b.dataset.n, y: e.clientY }; });
  document.addEventListener('pointermove', function (e) {
    if (!dr) return; var dy = e.clientY - dr.y; if (!dr.on && Math.abs(dy) < 8) return; dr.on = true; document.body.classList.add('dragging'); dr.el.classList.add('lift'); dr.el.style.transform = 'translateY(' + dy + 'px)';
    var all = [].slice.call(document.querySelectorAll('.tl[data-pl=row]')), n = 0; all.forEach(function (x) { x.classList.remove('over', 'under'); if (x !== dr.el) { var r = x.getBoundingClientRect(); if (r.top + r.height / 2 < e.clientY) n++; } }); dr.to = n;
    if (n !== dr.i) { var rest = all.filter(function (x) { return x !== dr.el; }); if (rest[n]) rest[n].classList.add('over'); else rest[n - 1].classList.add('under'); }
  });
  function put(cancel) { if (!dr) return; var g = dr; dr = null; if (!g.on) return; justDragged = true; setTimeout(function () { justDragged = false; }, 50); document.body.classList.remove('dragging'); g.el.classList.remove('lift'); g.el.style.transform = ''; document.querySelectorAll('.over,.under').forEach(function (x) { x.classList.remove('over', 'under'); }); if (!cancel && g.to !== g.i) move(g.i, g.to); }
  function dropped(cancel) {
    put(cancel);
    if (!drag) return; var g = drag; drag = null; if (!g.on) return; justDragged = true; setTimeout(function () { justDragged = false; }, 50); document.body.classList.remove('dragging'); var o = $('.drop'); if (o) o.remove(); g.el.classList.remove('lift'); g.el.style.transform = '';
    if (!cancel && g.to && (g.to.d !== g.b.d || g.to.s !== g.b.s)) change('Moved ' + subj(g.b.sj) + ' to ' + DAYS[g.to.d] + ' ' + hm(g.to.s) + (g.b.rep ? ', this week only' : ''), function (p) { var b = part(p, g.b.id); b.d = g.to.d; b.s = g.to.s; });
  }
  document.addEventListener('pointerup', function () { dropped(); }); document.addEventListener('pointercancel', function () { dropped(true); });

  /* ---- clicks ---- */
  /** A new length or topic makes a new plan. It can be undone, and says so when it replaces the student's own version. */
  function renew(say, fn, tests) { var own = isOwn(); keep1(say, tests); fn(); S.mine.own = null; S.save(); redraw(); if (own) toast(say, true); }
  /** tell: always say so, with an Undo; without it only when the student's own version of the plan has gone. */
  function setTopic(t, tell) { var say = 'Changed to ' + (t ? S.TOPICS[t] : 'any topic'); renew(say, function () { putTopic(t); }); if (tell) toast(say, true); }
  document.addEventListener('change', function (e) { if (e.target.id === 'tpc') setTopic(+e.target.value); });
  function setLen(m) { var was = other; other = false; var T = following(); if (m === length() && (T || S.mine.len)) redraw(); else renew('Changed to ' + dur(m), function () { if (T) TestPlan.setToday(T, m); else S.mine.len = m; }, T && TestPlan.time(T)); if (was) $('[data-pl=other]').focus(); }
  function minutes() { var m = parseInt($('#mins').value, 10); if (!(m >= MIN && m <= MAX)) return bad('Enter ' + MIN + ' to ' + MAX + ' minutes'); setLen(m); }
  function leave(key) { var d = iso(midnight()); if (!S.mine.off || S.mine.off.day !== d) S.mine.off = { day: d, keys: [] }; S.mine.off.keys.push(key); S.save(); }
  var kept, keptTest = null; function back(act) { $('.toast').insertAdjacentHTML('beforeend', '<button data-pl="' + act + '">Undo</button>'); }
  var ACT = {
    len: function (d) { setLen(+d.n); }, other: function () { other = true; redraw(); $('#mins').focus(); }, mins: minutes,
    topic: function (d) { setTopic(+d.n); },
    start: begin, go: go, rated: function (d) { rated(+d.t); },
    skiptest: function (d) { Pages.shut(); skipTest(+d.t, true); }, skip: function () { var g = live(), s = step(g), o = $('.toast'); if (s.k === 'diagnostic') return skipTest(s.t, true); keptTest = null; if (o) o.remove(); kept = JSON.stringify(g); g.i++; S.save(); redraw(); if (s.k !== 'rest') { toast('Skipped ' + (NEW ? said(s) : s.title)); back('unskip'); } }, stop: function () { var g = live(); keptTest = null; kept = JSON.stringify(g); g.i = g.steps.length - 1; g.ended = 1; S.save(); redraw(); toast('Session ended'); back('unskip'); },
    unskip: function () { if (keptTest) Diagnostic.unskip(keptTest[0], keptTest[1]); keptTest = null; var g = S.mine.session; if (g && g.kept && S.mine.done) delete S.mine.done[g.kept]; S.mine.session = kept && JSON.parse(kept); S.save(); redraw(); toast('Undone'); }, close: close,
    why: function () { Pages.pop('Why this order?', '<ul class="plain why3">' + reasons(plan()).map(function (r) { return '<li>' + r + '</li>'; }).join('') + '</ul>'); },
    past: function () { var g = live(); g.i++; S.save(); go(); },
    did: function () { var o = $('.toast'); if (o) o.remove(); var g = live(), s = step(g); g.did.push({ k: s.k, star: s.star, name: s.name, again: s.again }); if (s.k === 'paper') TestPlan.sat(); g.i++; var d = g.did[g.did.length - 1], r = labScore(g, s); if (r) { d.got = r.got; d.of = r.of; if (low(d)) backOver(g, s, r); } else if (NEW && s.k === 'lab' && s.star) d.none = 1; S.save(); redraw(); },
    row: function (d) { if (!justDragged) row(+d.n); }, leave: function () { var i = ed.row, s = plan()[i]; Pages.shut(); edit('Left out ' + said(s), function (q) { q.splice(i, 1); }); },
    mv: function (d) { var to = ed.row + +d.n; Pages.shut(); move(ed.row, to); document.querySelector('[data-pl=row][data-n="' + to + '"]').focus(); row(to); var b = document.querySelector('.pop [data-pl=mv][data-n="' + d.n + '"]'); if (!b.disabled) b.focus(); },
    swap: function (d) { var i = ed.row, x = ed.seq[+d.n]; Pages.shut(); edit('Swapped in ' + said(x), function (q) { swapIn(q, i, x); }); },
    anytopic: function () { renew('Choose a topic', function () { S.mine.topic = null; }); },
    again: function () { renew('Back to the suggestion', function () {}); }, reviews: function () { Run.start(reviews().run); },
    wk: function (d) { week = +d.n ? week + +d.n : 0; redraw(); }, day: function (d) { sel = +d.n; redraw(); }, fill: fill, undo: undo, redo: redo,
    add: function (d) { var k = SUBJ.filter(function (s) { return P().goals[s[0]]; }).sort(function (a, b) { return planned(a[0], week) - P().goals[a[0]] - planned(b[0], week) + P().goals[b[0]]; })[0] || SUBJ[0], at = innerWidth <= 760 ? sel : +d.d, len = 45, s = slot(at, 45, null, week); [30, 20].forEach(function (l) { if (s == null && (s = slot(at, l, null, week)) != null) len = l; }); for (var x = 960; s == null && x <= 1320; x += 15) if (clash(at, x, 45, null, week) == null) s = x; ed = { b: { sj: k[0], d: at, s: s == null ? 1020 : s, len: len, rep: 0 } }; editBlock(); },
    edit: function (d) { if (justDragged) return; ed = { b: find(d.id), scope: 'one' }; ed.was = ed.b.rep || ed.b.of; ed.st = mark(ed.b); editBlock(); },
    hours: function () { Pages.pop('Weekly hours', '<div class="hrs"><div class="th"><span>Subject</span><span>Planned</span><span>Goal</span></div>' + SUBJ.filter(function (s) { return P().goals[s[0]] != null || planned(s[0], week); }).map(function (s) { return '<div><b>' + s[1] + '</b><span>' + dur(planned(s[0], week)) + '</span><span>' + dur(P().goals[s[0]] || 0) + '</span></div>'; }).join('') + '</div>'); },
    exam: function (d) { var e = d.id && P().exams.filter(function (x) { return x.id === +d.id; })[0]; ed = { e: e ? Object.assign({}, e) : { sj: 'phys', p: '', d: '' } }; editExam(); }, expage: function (d) { exPage += +d.n; redraw(); },
    free: function (d) { var j = d.n == null ? null : +d.n, l = P().free[+d.d], end = l.length ? l[l.length - 1][1] : 0; ed = { d: +d.d, j: j, r: j == null ? (end && end <= 1290 ? [end + 30, end + 90] : [990, 1050]) : l[j] }; editFree(); },
    goal: function (d) { change('', function (p) { p.goals[d.k] = Math.max(0, p.goals[d.k] + +d.n); }); },
    subject: function () { Pages.pop('Add subject', '<div class="sg2">' + SUBJ.filter(function (s) { return P().goals[s[0]] == null; }).map(function (s) { return '<button data-pl="subj" data-k="' + s[0] + '">' + s[1] + '</button>'; }).join('') + '</div>'); }, subj: function (d) { Pages.shut(); change('Added ' + subj(d.k), function (p) { p.goals[d.k] = 60; }); },
    stages: function () {
      var f = fromIso(firstExam().d), now = midnight(), l = [['Little and often', now, 'Every subject, every week'], ['Past papers', plus(f, -56)], ['Final review', plus(f, -21)]];
      l = l.filter(function (x, i) { return !l[i + 1] || l[i + 1][1] > now; });
      Pages.pop('Revision stages', '<ul class="stg3">' + l.map(function (x) { return '<li><b>' + x[0] + '</b><span>' + (x[2] || (x[1] <= now ? 'Now' : 'From ' + day(x[1]))) + '</span></li>'; }).join('') + '</ul>'); },
    'f-sj': function (d) { keepFields(); ed.b.sj = d.k; editBlock(); }, 'f-d': function (d) { keepFields(); ed.b.d = +d.k; editBlock(); }, 'f-len': function (d) { keepFields(); ed.b.len = +d.k; editBlock(); }, 'f-rep': function () { keepFields(); ed.b.rep = !ed.b.rep; editBlock(); }, 'f-for': function (d) { keepFields(); ed.scope = d.k; editBlock(); }, 'f-st': function (d) { keepFields(); ed.st = d.k; editBlock(); },
    'f-ex': function (d) { keepFields(); ed.e.sj = d.k; editExam(); }, find: function () { var many = ed.was ? ed.scope === 'later' : ed.b.rep; ed.b.s = slot(ed.b.d, ed.b.len, many ? series(ed.b) : ed.b.id, week, 0, many ? AHEAD : 1); editBlock(); },
    save: function () { return ed.b ? saveBlock() : ed.e ? saveExam() : saveFree(); }, del: del, cancel: function () { Pages.shut(); }
  };
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-pl]'); if (!b || b.disabled) return; var a = b.dataset.pl, inPop = b.closest('.pop'), key = b.dataset.k; ACT[a](b.dataset);
    if (/^f-/.test(a) && inPop) { var f = document.querySelector('.pop [data-pl="' + a + '"]' + (key ? '[data-k="' + key + '"]' : '')); if (f) f.focus(); }
  });
  document.addEventListener('change', function (e) { var k = e.target.dataset && e.target.dataset.goal; if (!k) return; var m = readHours(e.target.value); if (m == null || m === P().goals[k]) { e.target.value = dur(P().goals[k]); if (m == null) toast('Type hours like 1 h 30, up to 40 h'); return; } change('', function (p) { p.goals[k] = m; }); });
  document.addEventListener('input', function (e) { if (e.target.id === 'fs') { var t = readTime(e.target.value); if (t != null) $('.pop .to').textContent = 'to ' + hm(t + ed.b.len); } });
  document.addEventListener('keydown', function (e) {
    if (!(NEW ? /^(#plan.*|#home)?$/ : /^#plan/).test(location.hash)) return;
    if (e.key === 'Escape' && (drag || dr)) return dropped(true);
    if (e.key === 'Enter' && e.target.matches('input')) { e.preventDefault(); if (e.target.id === 'mins') return minutes(); if (e.target.dataset.goal) return e.target.blur(); if ($('.pop [data-pl=save]')) return ACT.save(); }
    if (e.key === 'Escape' && other) { other = false; redraw(); $('[data-pl=other]').focus(); }
    if ((e.ctrlKey || e.metaKey) && /^z$/i.test(e.key) && !e.target.matches('input') && !$('.veil') && !(onDay() && live())) { e.preventDefault(); (e.shiftKey ? redo : undo)(); }
  });

  addEventListener('hashchange', function () { var o = $('.toast'); if (o) o.remove(); });

  /* ---- the page ---- */
  function draw(view) {
    view = view === 'week' || view === 'goals' ? view : 'today'; var L = [['today', 'Today<span>\'s session</span>', '#plan'], ['week', 'My week', '#plan/week'], ['goals', 'Exams and goals', '#plan/goals']];
    if (NEW) {     // the same frame as Exams and My results
      var inner = view === 'week' ? myWeek() : view === 'goals' ? goals() : today();     // first, because it may close a session that has ended
      return '<main class="dsh r-pg" id="main"><div class="r-top"><div class="r-tt"><a class="r-back" href="#home">' + I('back') + 'Home</a><h1>Plan</h1></div><nav class="r-ms"' + (view === 'today' && live() ? ' hidden' : '') + ' aria-label="Plan">' + L.map(function (x) { return '<a href="' + x[2] + '"' + (x[0] === view ? ' aria-current="page"' : '') + '><span>' + x[1].replace(/<.?span>/g, '') + '</span></a>'; }).join('') + '</nav></div><section class="panel plan ' + view + '">' +
        inner.replace(/<h1 class="sr"/g, '<h2 class="sr"').replace(/<h1/g, '<h2 data-h').replace(/<\/h1>/g, '</h2>') + '</section></main>';
    }
    return Pages.scene() + '<main class="wrap" id="main"><section class="panel plan ' + view + '"><nav class="tabs"' + (NEW && view === 'today' && live() ? ' hidden' : '') + ' aria-label="Planner">' + L.map(function (x) { return '<a href="' + x[2] + '"' + (x[0] === view ? ' aria-current="page"' : '') + '>' + x[1] + '</a>'; }).join('') + '</nav>' + (view === 'week' ? myWeek() : view === 'goals' ? goals() : today()) + '</section></main>';
  }
  /** Change the tests, from whichever page the pop-up was opened on, with that page's own Undo. */
  function changeTests(say, fn, topic) {
    if (!P().tests) P().tests = Stu.tests().map(TestPlan.bare);
    if (onDay()) keep1(say, true); else { past.push([snap(), say, now1()]); ahead = []; }
    fn(P()); S.mine.away = null; S.mine.own = null; if (topic !== undefined && !following()) S.mine.topic = topic; else if (following() && S.mine.topic) S.mine.topic = 0;
    TestPlan.tell(); S.save(); redraw(); toast(say, true);
  }
  var kit = { weekly: function () { return P().goals.phys || planned('phys', 0); }, lost: lost, technique: technique, coreStep: coreStep, item: item, perMark: perMark, DAYS: DAYS, P: P, iso: iso, fromIso: fromIso, midnight: midnight, plus: plus, day: day, dur: dur, blocksFor: blocksFor, examStars: examStars, exam: exam, reviews: reviews, diagnostic: diagnostic, marksOn: marksOn, changeTests: changeTests, remember: remember };     // for test-plan.js
  return { kind: kind, labScore: labScore, kit: kit, following: following, lately: lately, rated: rated, draw: draw, after: after, stopped: stopped, next: next, go: go, skipTest: skipTest, newYear: newYear, live: live, choosing: choosing, build: build, plan: plan, isOwn: isOwn, keep: keep, length: length, blank: blank, topic: topicNow, setTopic: setTopic, size: size, marksOn: marksOn, perMark: perMark, others: others, swapIn: swapIn };
})();

/* A Learn finished in a lab is a finished lesson here too. The labs add {id, star, t} to lk-learned (docs/hub.md, "Finished lessons"), a list with no names
   in it, so what was already there when this student was chosen belongs to whoever was here before. Here and not in learn.js, because Home needs it at once. */
(function () {
  'use strict';
  function get(k, d) { try { return JSON.parse(LK_JOIN(localStorage.getItem(k))) || d; } catch (e) { return d; } }
  function fromLabs() {
    var l = get('lk-learned', []), o = get('cs-learned-who', {}), mine = Stu.mine.learned, more = false;
    if (o.who !== Stu.id) { try { localStorage.setItem('cs-learned-who', JSON.stringify({ who: Stu.id, had: l.map(function (x) { return x.id; }) })); } catch (e) {} return false; }
    l.forEach(function (x) { if (o.had.indexOf(x.id) < 0 && Stu.by[x.star] && x.t > (mine[x.star] || 0)) { mine[x.star] = x.t; more = true; Plan.after({ type: 'learn', star: x.star, t: x.t }); } });
    if (more) Stu.save(); return more;
  }
  /* so that a session's Learn step is ticked; and straight away if the lab is open in another tab */
  addEventListener('DOMContentLoaded', fromLabs);
  addEventListener('storage', function (e) { if (e.key === 'lk-learned' && fromLabs() && !Run.now() && !document.querySelector('.veil,.menu')) Pages.draw(); });
})();
