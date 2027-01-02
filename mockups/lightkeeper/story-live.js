/* The story pages on a signed-in student's own progress (docs/hub.md, "Story mode"). live.js loads this inside the hub, straight after
   it has read the student's saved work, on the story's Homes (home-7, home-7-ground, home-7-ship), rocket, moment, map, chart, artefact and book-open. It fills window.LK_STUDENT in the
   shape student.js makes for the made-up students, so those pages don't need to know the difference.

   Nothing here is typed in: stars, core skills, labs, exam marks, next steps and rocket parts are worked out from saved results.
   What can't be worked out (the launch, the shutters, which tools have been used, which moments have been seen) is kept by
   COSMOS_HUB.note(), once each, and never taken back. */
(function () {
  'use strict';
  var H = window.COSMOS_HUB, D = H.read(), F = H.facts(), DAY = 86400000, now = Date.now() + D.skew, stars = window.LK_STARS_ALL || [], on = {}, page = location.pathname.split('/').pop();
  D.stars.forEach(function (s) { on[s.id] = 1; });
  function ago(t) { return Math.max(0, CosmosStars.dayOf(now) - CosmosStars.dayOf(t)); }
  function name(id) { return (stars.filter(function (s) { return s.id === id; })[0] || {}).n || ''; }
  function count(l, key) { var o = {}; l.forEach(function (r) { o[key(r)] = 1; }); return Object.keys(o).length; }
  function pct(l) { var g = 0, o = 0; l.forEach(function (r) { g += r.got; o += r.of; }); return o ? Math.round(100 * g / o) : null; }
  function plural(n, w) { return n + ' ' + w + (n === 1 ? '' : 's'); }

  /* ---- the stars: each topic as a string, as in student.js: 0 to 3, f and F for lit and main-sequence but fading ---- */
  var rows = ['', '', '', '', '', '', '', ''], C = { lit: 0, tp: 0, fade: 0, tot: 0, ms: 0 }, topics = {}, lists = { fade: [], bright: [] }, full = false;
  stars.forEach(function (s) {
    var x = on[s.id] ? D.state[s.id] : null, st = x ? x.stage : 0, T = topics[s.t] = topics[s.t] || { of: 0, lit: 0, any: 0 };
    rows[s.t - 1] += x && x.fading && st > 1 ? (st === 3 ? 'F' : 'f') : st;
    if (!x) return;
    C.tot++; T.of++; if (x.tries || x.tested) T.any = 1;
    if (st > 1) { C.lit++; T.lit++; } if (st === 3) { C.ms++; if (!x.fading) lists.bright.push(s); } if (x.fading) { C.fade++; lists.fade.push(s); }
  });
  Object.keys(topics).forEach(function (t) { if (topics[t].lit) C.tp++; if (topics[t].of && topics[t].lit === topics[t].of) full = true; });

  /* ---- the 15 core skill stars, in their four groups: 1 = one lit, 2 = finished (all lit), 3 = mastered (all main-sequence) ---- */
  var mk = [], sk = [], tried = [];
  [1, 2, 3, 4].forEach(function (g) {
    var l = D.core.stars.filter(function (s) { return s.skill === g; }).map(function (s) { return D.core.state[s.id]; }), at = function (n) { return l.filter(function (x) { return x.stage >= n; }).length; }, p = l.filter(function (x) { return x.pct != null; });
    mk.push(!l.length ? 0 : at(3) === l.length ? 3 : at(2) === l.length ? 2 : at(2) ? 1 : 0);
    sk.push(p.length ? Math.round(p.reduce(function (a, x) { return a + x.pct; }, 0) / p.length) : 0);
    tried.push(p.length > 0);
  });
  var kst = D.core.stars.map(function (s) { return D.core.state[s.id].stage; }).join(''), kms = kst.replace(/[^3]/g, '').length, core = { mk: mk, stars: kst, ms: kms, fade: some(D.core.stars, function (s) { return D.core.state[s.id].stage === 3 && D.core.state[s.id].fading; }), level: kst.length ? kms / kst.length : 0 };
  /* drives, in order: Calculations, then Data and graphs, then the other two, then the whole core (docs/rocket-plan.md, a draft) */
  var drive = mk[0] < 2 ? 0 : mk[1] < 2 ? 1 : mk[2] < 2 || mk[3] < 2 ? 2 : core.level < 1 ? 3 : 4;

  /* ---- results by kind ---- */
  var own = D.results.filter(function (r) { return r.kind !== 'Teacher exam'; }), quiz = own.filter(function (r) { return /^(Star check|Mixed practice|Diagnostic test)$/.test(r.kind); }), labs = own.filter(function (r) { return r.kind === 'Lab check'; });
  var exam = [], sits = {}; own.forEach(function (r) {
    if (CosmosStars.noted(r)) return;      // done with the notes open
    if (r.kind === 'Exam question') exam.push({ t: r.t, got: r.got, of: r.of, part: r.part });
    else if (r.kind === 'Topic review') { (r.parts && r.parts.length ? r.parts : [[r.id, r.got, r.of]]).forEach(function (p) { exam.push({ t: r.t, got: p[1], of: p[2], part: p[0] }); }); if (/^Paper /.test(r.part || '')) sits[r.t + r.part] = 1; }
  });
  function week(l) { return l.filter(function (r) { return now - r.t < 7 * DAY; }); }
  function sitting(r) { return r.kind === 'Star check' ? r.id : r.kind + r.t; }     // a mixed check or a diagnostic test saves a row for each star
  var weeks = [7, 6, 5, 4, 3, 2, 1, 0].map(function (w) { return exam.filter(function (r) { return Math.floor((now - r.t) / (7 * DAY)) === w; }); });
  var lastExam = exam.reduce(function (a, r) { return Math.max(a, r.t); }, 0);
  var best = [1, 2, 3, 4, 5, 6, 7, 8].map(function (t) {
    var l = labs.filter(function (r) { var s = stars.filter(function (x) { return x.id === r.star; })[0]; return s && s.t === t; });
    return { best: l.length ? Math.max.apply(null, l.map(function (r) { return Math.floor(10 * r.got / r.of); })) : null, tries: count(l, function (r) { return r.t; }), last: l.length ? ago(Math.max.apply(null, l.map(function (r) { return r.t; }))) : null };
  });
  var reviews = 0; D.stars.forEach(function (s) { (D.state[s.id].passes || []).forEach(function (p, i) { if (i && now - p.t < 7 * DAY) reviews++; }); });

  /* ---- what the points show on the map, the chart and Home. live.js has set the stage; here is the history: [day, kind, %], day 78 is today ---- */
  if (window.LK && LK.points) {
    var of = {}, KIND = { 'Lab check': 'simulation', 'Exam question': 'exam', 'Teacher exam': 'exam' }, hist = {};
    D.results.forEach(function (r) { if (!CosmosStars.noted(r)) (hist[r.star] = hist[r.star] || []).push([78 - ago(r.t), KIND[r.kind] || (r.kind === 'Topic review' ? (/^Paper /.test(r.part || '') ? 'past paper' : 'exam') : 'quiz'), Math.round(100 * r.got / r.of)]); });
    D.stars.forEach(function (s) { s.pts.forEach(function (p) { of[p] = s.id; }); });
    LK.points.forEach(function (p) { p.h = hist[of[p.id]] || []; });
    var LAB = ['Forces', 'Electricity', 'Waves', 'Energy', 'Matter', 'Magnetism', 'Radioactivity', 'Astrophysics'];
    LK.sims = LAB.map(function (n, i) { return { n: n + ' Lab', t: i + 1, real: 1, href: 'sims/' + n.toLowerCase() + '-lab.html', best: best[i].best, tries: best[i].tries, last: best[i].last }; }); LK.sims.fixed = 1;
  }

  /* ---- the rocket's 15 parts (rocket-parts.js: John, 26 Dec): shown by saved work, or by what a page said was done (LK_STUDENT.used) ---- */
  var PART = {}; (window.LK_PARTS || []).forEach(function (p) { PART[p.key] = p.id; }); var ALL = Object.keys(PART).map(function (k) { return PART[k]; });
  var mine = Object.assign({}, H.json('cs-hub', {}), H.json('cs-kept', {})), SCHOOL = mine.school || {}, waits = {};
  /* what is still to rate: nothing in a topic school hasn't started, and in one under way nothing the student has ticked as not learnt yet (as StudentSchool.rated) */
  function toRate(s) { var e = SCHOOL[s.t]; return D.state[s.id].level == null && !(e && (e.none || e.to === undefined && (e.not || {})[s.id])); }
  var unrated = D.stars.filter(toRate).length;
  D.stars.forEach(function (s) { waits[s.t] = waits[s.t] || toRate(s); });
  function some(l, f) { return l.some(f); }
  var done = { profile: D.target, rate1: some(Object.keys(waits), function (t) { return !waits[t]; }), learn: H.json('lk-learned', []).length, star: C.lit, skill: D.core.results.length, exam: exam.length,
    long: some(own, function (r) { return r.kind === 'Exam question' || r.kind === 'Long answer' ? r.of >= 5 : some(r.parts || [], function (p) { return p[2] >= 5; }); }), fix: some(H.json('lk-lost', []), function (x) { return x.fix === 'done'; }),
    diag: some(own.concat(D.core.results), function (r) { return r.kind === 'Diagnostic test'; }), rateall: !some(Object.keys(waits), function (t) { return waits[t]; }), main: some(D.stars, function (s) { return D.state[s.id].stage === 3 || (D.state[s.id].passes || []).length; }),
    marks30: exam.reduce(function (a, r) { return a + r.got; }, 0) >= 30, paper: some(own, function (r) { return r.kind === 'Topic review'; }) };      // flashcards and blurting leave nothing else behind, so only used() shows those
  function parts() { return F.launched ? ALL.slice() : Object.keys(PART).filter(function (k) { return done[k] || F['use' + k]; }).map(function (k) { return PART[k]; }); }

  /* ---- Home's next steps: the star rules choose them (CosmosStars.nextSteps), this puts them into Home's words ---- */
  var ART = { review: 'supernova-remnant', check: 'sun-like-star', learn: 'protostar-disc', confirm: 'storm-planet', exam: 'red-giant' };
  function step(x) {
    var s = stars.filter(function (y) { return y.id === x.star; })[0], a = D.state[x.star], n = s.n, S = function (rule, mins, kind, btn, title, sub, plain, why) { return { rule: rule, t: s.t, star: s.id, art: 'img/disc/' + ART[x.kind] + '.png', mins: mins, kind: kind, btn: btn, story: [title, sub], plain: [title, plain || sub], why: why, res: '', resS: '', resP: '' }; };
    var checks = plural(a.tries, 'result') + ' so far, ' + a.pct + '% on the latest.';
    if (x.kind === 'review') return S(2, 5, 'Quick check', 'Start the check', 'Review ' + n, 'This star is fading.', 'Due for review.', (a.failed ? 'The last review missed the mark. ' : a.last ? 'Last practised ' + (ago(a.last) ? plural(ago(a.last), 'day') + ' ago. ' : 'today. ') : '') + 'Four of five right keeps it bright.');
    if (x.kind === 'confirm') return S(3, 10, 'Rating check', 'Start the check', 'Check your rating: ' + n, '10 questions', '', a.tries ? 'You rated it ' + a.level + '. Your latest results are ' + a.pct + '%.' : 'You rated it ' + a.level + ' and haven\u2019t had a check on it yet.');
    if (x.kind === 'learn') return S(1, 10, 'Learn', 'Open the topic', 'Learn ' + n, s.pts.length === 1 ? '1 specification point' : s.pts.length + ' specification points', '', checks);
    if (x.kind === 'exam') return S(6, 15, 'Exam questions', 'Start the questions', 'Exam questions on ' + n, 'Real past-paper parts', '', n + ' is ' + (a.stage === 3 ? 'a main-sequence star.' : 'lit.'));
    return S(1, 10, 'Star check', 'Start the check', (x.why === 'new' ? 'Try ' : x.why === 'raise' ? 'Raise ' : 'Light ') + n, '10 questions', '', a.tries ? checks : 'Not started yet.');
  }
  var steps = D.steps.map(step), low = [0, 1, 2, 3].sort(function (a, b) { return tried[a] - tried[b] || sk[a] - sk[b] || a - b; })[0], SKILL = ['Calculations', 'Data and graphs', 'Practical skills', 'Exam technique'];
  function other(kind, mins, btn, title, sub, why, more) { return Object.assign({ rule: 4, t: 0, art: 'img/disc/comet.png', mins: mins, kind: kind, btn: btn, story: [title, sub], plain: [title, sub], why: why, res: '', resS: '', resP: '' }, more); }
  steps.splice(Math.min(3, steps.length), 0, other('Core skill builder', 10, 'Open core skills', 'Core skills: ' + SKILL[low].toLowerCase(), tried[low] ? 'Your lowest at ' + sk[low] + '%' : 'Not started yet', tried[low] ? 'Your lowest core skill, at ' + sk[low] + '%.' : 'No checks on it yet.', { skill: ['calc', 'graph', 'prac', 'exam'][low] }));
  if (unrated) steps.push(other('Confidence rating', 2, 'Rate them', 'Rate your confidence', plural(unrated, 'star') + ' not rated yet', plural(unrated, 'star') + ' not rated yet.', { rule: 5, t: (D.stars.filter(toRate)[0] || {}).t || 0 }));
  while (steps.length < 3) steps.push(other('Set-up', 3, 'Open it', 'Your equation sheet', 'The same list you get in the exam', 'The same list you get in the exam.', {}));

  var left = 15 - parts().length, fade = lists.fade.sort(function (a, b) { return D.state[a.id].due - D.state[b.id].due; }).slice(0, CosmosStars.RULES.reviewsADay), needs = [];
  if (fade.length) needs.push({ ic: 'warn', col: 'var(--fade)', t: plural(fade.length, 'star') + ' to review', d: fade.map(function (s) { return s.n; }).join(' · '), btn: 'Review', or: 2, go: { kind: 'Quick check', t: fade[0].t, star: fade[0].id } });
  if (unrated) needs.push({ ic: 'conf', col: 'var(--info)', t: plural(unrated, 'star') + ' not rated yet', d: 'Your confidence, 1 to 5', btn: 'Rate', or: 1, go: { kind: 'Confidence rating' } });
  if (!F.launched && left) needs.push({ ic: 'skills', col: 'var(--info)', t: 'Rocket: ' + plural(left, 'part') + ' to build', d: (15 - left) + ' of 15 built', btn: 'Open', or: 3, go: { kind: 'Rocket' } });
  else if (!F.launched) needs.push({ ic: 'skills', col: 'var(--info)', t: 'Your rocket is built', d: C.lit < 15 ? C.lit + ' of 15 stars of fuel' : 'The tanks are full', btn: 'Open', or: 3, go: { kind: 'Rocket' } });
  if (tried[low] && needs.length < 3) needs.push({ ic: 'skills', col: 'var(--notyet)', t: SKILL[low] + ' is your lowest core skill', d: sk[low] + '%', btn: 'Practise', or: 4, go: { kind: 'Core skill builder', skill: ['calc', 'graph', 'prac', 'exam'][low] } });

  var inClass = Object.keys(SCHOOL).filter(function (t) { return SCHOOL[t] && SCHOOL[t].from && SCHOOL[t].to === undefined; }).sort(function (a, b) { return SCHOOL[a].from < SCHOOL[b].from ? 1 : -1; })[0];
  var API = window.LK_STUDENT = {
    live: true, id: 'hub', students: {}, order: [], mod: { opened: !!F.momentopening }, moment: null,
    student: { name: D.student.name, cls: D.student.cls, target: D.target, stars: rows, mk: mk, rated: !unrated },
    launched: !!F.launched, shutters: !!F.doors, drive: F.launched ? drive : 0, core: core, counts: C, rocket: { p: parts(), lit: F.launched ? Math.max(15, C.lit) : C.lit },
    used: function (k) { if (PART[k] && !done[k]) H.note('use' + k); },
    addPart: function (id) { Object.keys(PART).forEach(function (k) { if (PART[k] === String(id)) API.used(k); }); },
    setLaunched: function () { if (parts().length === 15 && C.lit >= 15) H.note('launched'); }, setShutters: function () { H.note('doors'); },
    offURL: function () { return H.home; }, planURL: H.home + '#plan',
    home: { steps: steps, needs: needs, sk: sk, name: D.student.name, fog: [1, 2, 3, 4, 5, 6, 7, 8].filter(function (t) { return !topics[t] || !topics[t].any; }), labs: best.map(function (b) { return [b.best]; }), classT: +inClass || 0,
      weeks: D.student.exam > now ? Math.round((D.student.exam - now) / (7 * DAY)) : null,
      glance: { quiz: count(quiz, sitting), quizWeek: count(week(quiz), sitting), labRuns: count(labs, sitting), exam: exam.length, papers: Object.keys(sits).length, reviewsWeek: reviews },
      exam: { parts: weeks.map(function (l) { return l.length; }), pct: weeks.map(pct), lastAgo: lastExam ? ago(lastExam) : null, marked: exam.length, fixes: H.json('lk-lost', []).filter(function (x) { return x.fix === 'to do'; }).length, recent: [] } }
  };

  if (!/^home-7(-ground|-ship)?\.html$/.test(page) || !H.top && !window.parent.COSMOS_FRAME) return;
  if (!F.momentopening && !H.looking()) { location.replace('moment.html?m=opening'); return; }      // the first visit. Not for a teacher who has opened a student's website
  /* on board after the launch. The shutters open the first time a topic is finished after that */
  if (F.launched && full && !F.doors && F.momentopening && !H.looking() && !/[?&]doors=first/.test(location.search)) { location.replace('home-7-ship.html?doors=first'); return; }   // played in the room on board (1 Jan)
  if (F.launched && !/[?&](launched|scene)=/.test(location.search)) history.replaceState(null, '', location.pathname + (location.search ? location.search + '&' : '?') + 'launched=1' + (drive ? '&drive=' + drive : '') + location.hash);
})();
