/* The student view's memory and rules: who is signed in, their results and ratings, each star's stage, and what to do next.
   Everything is kept in this browser under cs-<student>. Results have the same shape as the hub's (docs/hub.md), so the page can be
   wired to it later. Star stages come from CosmosStars; the marks and gaps are never repeated here. */
window.Stu = (function () {
  'use strict';
  var DAY = CosmosStars.DAY, RULES = CosmosStars.RULES, J = RULES.judge, STARS = LK_STARS;
  var TOPICS = ['', 'Forces', 'Electricity', 'Waves', 'Energy', 'Matter', 'Magnetism', 'Radioactivity', 'Astrophysics'], SLUGS = LK_TOPIC_PAGES;
  var LABS = [{ t: 1, n: 'Forces Lab', f: 'forces-lab.html' }, { t: 2, n: 'Electricity Lab', f: 'electricity-lab.html' }, { t: 3, n: 'Waves Lab', f: 'waves-lab.html' }, { t: 4, n: 'Energy Lab', f: 'energy-lab.html' }, { t: 5, n: 'Matter Lab', f: 'matter-lab.html' }, { t: 6, n: 'Magnetism Lab', f: 'magnetism-lab.html' }, { t: 7, n: 'Radioactivity Lab', f: 'radioactivity-lab.html' }, { t: 8, n: 'Astrophysics Lab', f: 'astrophysics-lab.html' }];
  var SKILLS = ['Calculations', 'Data and graphs', 'Practical skills', 'Exam technique'];
  /* LK_JOIN: work saved for a star that has since joined another (stars.js) counts for the star it is part of now */
  function get(k, d) { try { var v = JSON.parse(LK_JOIN(localStorage.getItem(k))); return v == null ? d : v; } catch (e) { return d; } }
  function set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  var asked = (/[?&]as=(\w+)/.exec(location.search) || [])[1];
  if (StudentDemo.WHO[asked]) set('cs-who', asked);
  var id = get('cs-who', 'chloe'), story = get('cs-story', true);
  if (/[?&]story=off/.test(location.search)) story = false; if (/[?&]story=on/.test(location.search)) story = true;
  if (window.COSMOS_DASHBOARD) CosmosStars.PLAIN[2] = CosmosStars.PLAIN[1];     // the dashboard has three stages: Not started, Started, Strong
  if (window.COSMOS_DASHBOARD) story = false; else set('cs-story', story);     // the new dashboard is designed with the story off only, and leaves the student's own choice alone
  if (/[?&]route=/.test(location.search)) try { localStorage.setItem('lk-route', LK_ROUTE); } catch (e) {}
  var mine = get('cs-' + id, {}), base = StudentDemo.build(id, STARS, Date.now());
  mine.results = mine.results || []; mine.weak = mine.weak || []; mine.seen = mine.seen || {}; mine.learned = mine.learned || {}; mine.rest = mine.rest || {};
  if (!mine.ratings) mine.ratings = base.ratings;
  if (!mine.confLog) mine.confLog = base.confLog || {};     // each topic's average confidence on the days it changed (progress.js)
  if (!mine.skillRatings && window.SKILL_POINTS) mine.skillRatings = base.skillRatings;     // skill point: 1 to 5
  if (mine.target === undefined) mine.target = base.target;
  /* One target grade on both Homes (3 Jan 2027): the story Home keeps it in lk-profile, with the time it was chosen. The later choice counts, when both show the same demo student (lk-as). Signed in, hub.js does this */
  function sameOne() { try { return !window.COSMOS_HUB && localStorage.getItem('lk-as') === id; } catch (e) { return false; } }
  function takeTarget() { var p = profile(); if (!sameOne() || !p.target || !(p.targetAt > (mine.targetAt || 0))) return false; mine.target = held = p.target; mine.targetAt = p.targetAt; return true; }
  function giveTarget() { if (mine.target === held) return; held = mine.target; mine.targetAt = Date.now(); if (!sameOne()) return; var p = profile(); p.target = mine.target; p.targetAt = mine.targetAt; set('lk-profile', p); }
  var held = mine.target; takeTarget();
  /* the tools drawer keeps ratings under its own name. Ratings this student made there (on Home or the rocket) come back first, or loading here would wipe them (31 Dec) */
  if (get('lk-rate5-who', null) === id) { var r5 = get('lk-rate5', null); if (r5 && JSON.stringify(r5) !== JSON.stringify(mine.ratings)) { mine.ratings = r5; set('cs-' + id, mine); } }
  try { localStorage.setItem('lk-rate5', JSON.stringify(mine.ratings)); localStorage.setItem('lk-rate5-who', JSON.stringify(id)); if (!window.COSMOS_DASHBOARD || !localStorage.getItem('lk-game')) localStorage.setItem('lk-game', story ? 'on' : 'off'); } catch (e) {}     // the dashboard is always drawn with the story off, and that isn't the student's own choice

  /* Extra time (John, 23 Dec): 25% unless the student changes it. The timed exam pages read it from lk-profile as extra and extraPct, and may change
     it there, so what they left counts if it was this student's. mine.extra is the percentage, 0 for none. */
  function profile() { try { return JSON.parse(localStorage.getItem('lk-profile')) || {}; } catch (e) { return {}; } }
  function setExtra(pct) {
    mine.extra = pct; var p = profile(); p.extra = pct > 0; if (pct) p.extraPct = pct; else if (p.who !== id) delete p.extraPct; p.who = id;
    try { localStorage.setItem('lk-profile', JSON.stringify(p)); } catch (e) {}
  }
  /* The year a student sits their exams, asked at sign-up and changed from their menu (John, 26 Dec: "it could also be year 10, year 9"). A summer, such
     as 2028, or null. lk-profile keeps it as examYear, beside the target. Signed in while the hub can't keep it yet, it is as it was before: the
     year of the Sheet's exam date, or 2027.
     SUMMERS holds the science papers' dates, written down only here, from Pearson's final International GCSE summer 2027 timetable, checked 22 Dec 2026:
     https://qualifications.pearson.com/content/dam/pdf/Support/Examination-timetables-for-Edexcel-International-GCSE/int-gcse-summer-2027-final.pdf
     Add a year when its final timetable is out. */
  var SUMMERS = { 2027: [['1B', '2027-05-11'], ['1C', '2027-05-18', 'Afternoon'], ['1P', '2027-05-25'], ['2B', '2027-06-10'], ['2C', '2027-06-15'], ['2P', '2027-06-18']] };
  function examYear() { return mine.examYear || (window.COSMOS_HUB && base.examYear === undefined ? base.exam ? new Date(base.exam).getFullYear() : 2027 : null); }
  function examYears() { var n = new Date(), y = n.getFullYear() + (n.getMonth() > 5 ? 1 : 0), l = [y, y + 1, y + 2]; if (mine.examYear && l.indexOf(mine.examYear) < 0) l.unshift(mine.examYear); return l; }
  /** The school year someone sitting exams in the summer of y is in today: "Year 11" from the September before. Only y is kept, so it moves up by itself (John, 26 Dec). */
  function yearGroup(y) { var n = new Date(); return 'Year ' + (11 - y + n.getFullYear() + (n.getMonth() > 7 ? 1 : 0)); }
  /** That summer's science papers with their dates, or none if they aren't out yet. The second papers are for the separate sciences only. */
  function examPapers() { return (SUMMERS[examYear()] || []).filter(function (e) { return e[0].charAt(0) === '1' || LK_ROUTE === '4PH1'; }).map(function (e) { return { id: e[0], date: e[1], at: e[2] || 'Morning' }; }); }
  /** How long until Paper 1P, or until the middle of May when that year has no dates yet: "21 weeks". Nothing once it has gone or if there is no year. */
  function examWait() {
    var y = examYear(), p = examPapers().filter(function (e) { return e.id === '1P'; })[0], a = (p ? p.date : y + '-05-15').split('-'), n = new Date(), d = Math.round((Date.UTC(a[0], a[1] - 1, a[2]) - Date.UTC(n.getFullYear(), n.getMonth(), n.getDate())) / 864e5);
    return !y || d < 1 ? '' : d < 22 ? d + (d === 1 ? ' day' : ' days') : p && d < 365 ? Math.round(d / 7) + ' weeks' : 'about ' + Math.round(d / 30.44) + ' months';
  }
  function keepYear() { var p = profile(); if (p.who !== id) return; if (mine.examYear) p.examYear = mine.examYear; else delete p.examYear; try { localStorage.setItem('lk-profile', JSON.stringify(p)); } catch (e) {} }
  /** The Sheet's exam date, unless the student sits their exams in another year. */
  function examDate() { return base.exam && (!mine.examYear || new Date(base.exam).getFullYear() === mine.examYear) ? base.exam : null; }
  var before = profile().who || id;     // whose work the exam pages were last doing
  (function () {
    var p = profile(), pct = p.extra ? +p.extraPct || 25 : 0, o = p.who && p.who !== id && get('cs-' + p.who, null);
    if (o) { o.extra = pct; set('cs-' + p.who, o); }
    mine.examYear = p.who === id && p.examYear || mine.examYear || base.examYear || null;
    setExtra(p.who === id ? pct : mine.extra || 0); keepYear(); set('cs-' + id, mine);
  })();

  var by = {}; STARS.forEach(function (s) { by[s.id] = s; });
  function save() { giveTarget(); set('cs-' + id, mine); fresh = null; if (JSON.stringify(mine.ratings) !== localStorage.getItem('lk-rate5')) { set('lk-rate5', mine.ratings); set('lk-rate5-who', id); } }     // Home and the rocket count ratings from lk-rate5 (31 Dec)
  addEventListener('storage', function (e) { if (e.key === 'lk-profile' && takeTarget()) save(); });
  /** Another tab has saved this student's work: take it up here, or the next save from this tab would undo it. */
  addEventListener('storage', function (e) { if (e.key !== 'cs-' + id || !e.newValue) return; var now = get('cs-' + id, null); if (!now) return; Object.keys(mine).forEach(function (k) { delete mine[k]; }); Object.assign(mine, now); held = mine.target; fresh = null; });
  /** Everything done, without Paper 2P questions on Double Award. */
  /** Marks earned with the notes open show nothing about what the student knows, so they stay out of every figure (26 Dec). */
  function noted(r) { return !!r.notes || / TEST-\S*-notes /.test(' ' + (r.part || '') + ' '); }
  function results() { var l = base.results.concat(mine.results).filter(function (r) { return !noted(r); }); return LK_ROUTE === '4SD0' ? l.filter(function (r) { return !/-2P-/.test(r.part || ''); }) : l; }
  function target() { return mine.target || 6; }
  var fresh = null;
  function life() { return fresh || (fresh = CosmosStars.all(STARS, results(), mine.ratings, target(), Date.now(), examDate())); }
  function sum(l) { var g = 0, o = 0; l.forEach(function (r) { g += r.got; o += r.of; }); return { got: g, of: o, pct: o ? Math.round(100 * g / o) : null }; }
  function onStar(s) { return results().filter(function (r) { return r.star === s; }).sort(function (a, b) { return a.t - b.t; }); }
  function starsOf(t) { return STARS.filter(function (s) { return s.t === t; }); }
  var WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  /* A moment, such as a finished quiz, shows the day on the student's own clock, as the planner does. A due date or a test is a whole school day,
     kept as midnight (star-rules.js dayStart) or noon in Malaysia, and is the same day everywhere. */
  function local(t) { var day = (t + 8 * 3600000) % DAY; return day === 0 || day === DAY / 2 ? new Date(t + 8 * 3600000) : new Date(t - new Date(t).getTimezoneOffset() * 60000); }
  function date(t) { var x = local(t); return WD[x.getUTCDay()] + ' ' + x.getUTCDate() + ' ' + MON[x.getUTCMonth()]; }
  function when(t) { var d = Math.floor(local(Date.now()) / DAY) - Math.floor(local(t) / DAY); return d === 0 ? 'today' : d === 1 ? 'yesterday' : 'on ' + date(t); }

  /** A star's newest checked result: its last piece, or its last few if one piece has fewer than five answers. */
  function latest(s) {
    var l = onStar(s).filter(function (r) { return r.auto || r.kind === 'Lab check' || r.kind === 'Teacher exam'; }), use = [], n = 0;
    for (var i = l.length - 1; i >= 0 && n < J.star; i--) { use.push(l[i]); n += l[i].of; }
    if (!use.length) return { state: 'none' };
    var x = sum(use); return { state: x.of >= J.star ? 'judged' : 'early', pct: x.pct, answers: x.of, t: use[0].t };
  }
  /** Stretch questions right out of those answered, on one star or a whole topic, in words; nothing until one has been answered. A fact only: never a grade. */
  function stretch(of) { var x = CosmosStars.stretch(results().filter(function (r) { return typeof of === 'number' ? by[r.star] && by[r.star].t === of : r.star === of; }), window.COSMOS_STRETCH); return x.of ? 'Stretch questions: ' + x.got + ' of ' + x.of + ' right' : ''; }
  function lastCheck(s) { return onStar(s).filter(function (r) { return r.kind === 'Star check' || r.kind === 'Lab check' || r.kind === CosmosStars.DIAGNOSTIC; }).pop(); }
  /** The newest check or quick check on a star outside its simulation, and the newest in it. */
  function lastQuiz(s) { return onStar(s).filter(function (r) { return r.kind === 'Star check' || r.kind === CosmosStars.DIAGNOSTIC || r.kind === 'Lab check' && !CosmosStars.labTest(r); }).pop(); }
  function lastTest(s) { return onStar(s).filter(CosmosStars.labTest).pop(); }
  /** Stars whose newest result is a diagnostic test that fell short: unlit ones first, then in course order. start = the one to begin with. */
  function shorts(t) {
    var L = life(), l = starsOf(t).filter(function (s) { var r = onStar(s.id).pop(); return r && r.kind === CosmosStars.DIAGNOSTIC && !CosmosStars.passedDiagnostic(r); }).map(function (s) { return s.id; });
    return l.filter(function (s) { return L[s].stage < 2; }).concat(l.filter(function (s) { return L[s].stage >= 2; }));
  }
  function start(t) { return shorts(t)[0]; }
  /** Learn it, or check it once it has been learnt since the test. */
  function lesson(s) { return task(mine.learned[s] > onStar(s).pop().t ? 'check' : 'learn', s); }
  /** Exam marks: an exam question, or a key idea's marks in a topic review (3 Jan 2027: a finished review showed nowhere). */
  function isExam(r) { return r.kind === 'Exam question' || r.kind === 'Topic review'; }
  /** A topic review as one result, newest first: its marks over every key idea. t 0 or nothing: every topic. */
  function reviews(t) {
    var by1 = {}; results().forEach(function (r) { if (r.kind !== 'Topic review' || !by[r.star] || t && by[r.star].t !== t) return; var k = by[r.star].t + '/' + r.t, x = by1[k] = by1[k] || { name: 'Topic review: ' + TOPICS[by[r.star].t], topic: by[r.star].t, got: 0, of: 0, t: r.t, loose: true }; x.got += r.got; x.of += r.of; });     // loose: no grade, as on the review's own page
    return Object.keys(by1).map(function (k) { return by1[k]; }).sort(function (a, b) { return b.t - a.t; });
  }
  /** A topic's four measures. */
  function topic(t) {
    var st = starsOf(t), L = life(), ids = {}, lv = []; st.forEach(function (s) { ids[s.id] = 1; if (L[s.id].level) lv.push(L[s.id].level); });
    var all = results().filter(function (r) { return ids[r.star]; }), ex = all.filter(isExam), auto = ex.filter(function (r) { return r.auto; });
    var seen = {}; auto.forEach(function (r) { seen[r.star] = 1; });
    var e = sum(ex), a = sum(auto), teach = all.filter(function (r) { return r.kind === 'Teacher exam'; }), last = Math.max.apply(null, [0].concat(teach.map(function (r) { return r.t; })));
    var te = sum(teach.filter(function (r) { return r.t === last; }));
    return { lit: st.filter(function (s) { return L[s.id].stage >= 2; }).length, of: st.length, fading: st.filter(function (s) { return L[s.id].fading; }).length,
      conf: lv.length ? lv.reduce(function (x, y) { return x + y; }, 0) / lv.length : null, rated: lv.length,
      exam: !e.of ? { state: 'none' } : { state: a.of >= J.topic && Object.keys(seen).length >= J.topicStars ? 'judged' : 'early', pct: e.pct, answers: e.of, got: e.got, few: a.of >= J.topic ? Object.keys(seen).length : 0 },
      teacher: !te.of ? { state: 'none' } : { state: te.of >= J.teacher ? 'judged' : 'early', pct: te.pct, answers: te.of, t: last } };
  }
  function exams() { var l = results().filter(isExam), s = sum(l); s.last = l.length ? Math.max.apply(null, l.map(function (r) { return r.t; })) : null; return s; }

  /* ---- words: with the story off, a star is a key idea ---- */
  var W = {
    stage: function (x) { return x.fading ? (story ? 'Fading' : 'Due for review') : CosmosStars.word(x, story); },
    lit: function () { return story ? 'Stars lit' : 'Key ideas at ' + RULES.light + '%'; },
    star: function (n) { return n === 1 ? (story ? 'star' : 'key idea') : (story ? 'stars' : 'key ideas'); },
    check: function () { return story ? 'Star check' : 'Check'; }
  };
  function short(n) { return n.replace(/ \(F = ma\)$/, ''); }
  function name(s) { return short(by[s].n); }
  function point(p) { return STUDENT_POINTS[p] || p; }
  function need(n, pct) { return Math.ceil(n * (pct || RULES.light) / 100) + '/' + n; }
  /** What it takes, said before a check starts. */
  function pass(s) {
    var L = life()[s], n = checkLength(s);
    if (L.fading) return need(n, RULES.review) + (story ? ' restores it' : ' keeps it strong');
    return L.stage === 3 || L.full ? '' : L.quick ? need(n, 100) + strong() : need(n, RULES.strong) + strong();
  }
  function strong() { return story ? ' makes it main-sequence' : ' makes it strong'; }
  /** What comes next for a star that isn't strong, said on its result: a quick check from tomorrow, once it has had its check. */
  function then(s) { var L = life()[s]; return L.wait ? 'From tomorrow, ' + need(RULES.quick, 100) + ' on a quick check' + strong() : L.full && L.stage < 3 ? 'From tomorrow, ' + need(RULES.check, RULES.strong) + strong() : pass(s); }
  /** A quick check where one would count now; if not, the check itself. */
  function checkLength(s) { return life()[s].quick ? RULES.quick : RULES.check; }
  /** The simulation for a star, or null. */
  function lab(s) {
    var m = (window.COSMOS_LAB_MAP || {})[SLUGS[by[s].t]], l = m && m.stars[s] && m.stars[s][0]; if (!l) return null;
    return { name: l.name, url: '../lightkeeper/sims/' + (l.file || m.file) + '?route=' + LK_ROUTE + '#sim=' + l.sim + '&mode=explore&from=' + s };
  }
  /** Where a star's check is, if it is in a simulation (John, 24 Dec): null for one whose simulation has no test of its own, one that is strong, or one ready for a quick check. */
  /** The address of the lab where a key idea is learned (John, 24 Dec: one place to learn), or null for a lesson that is on this website's own pages. */
  var NIGHT = false; try { NIGHT = sessionStorage.getItem('cosmos-steps') === 'on'; } catch (e) {}     // the preview: more key ideas are learned in their simulation (sims/core/night.js)
  function learnLab(s) { return (/^S5[35]$/.test(s) || NIGHT && (window.COSMOS_LAB_LESSONS || {})[s]) && lab(s) ? lab(s).url.replace('mode=explore', 'mode=learn') : null; }
  function labFirst(s) { var L = life()[s]; return L.stage < 3 && !L.quick && (window.COSMOS_LAB_TESTS || []).indexOf(s) >= 0 ? lab(s) : null; }
  /** The quiz to offer on some stars, best first, after flashcards or notes: a quick check on the ones ready for one, or else the first check not taken yet. Null if there is nothing to gain today. */
  function offer(l) {
    var L = life(), q = l.filter(function (s) { return L[s].quick && !resting(s); }).slice(0, 3), s = l.filter(function (x) { return L[x].stage < 3 && !L[x].wait; })[0];
    if (q.length) return { btn: 'Quick check', run: q.length === 1 ? { type: 'check', star: q[0] } : { type: 'mixed', stars: q } };
    return s ? Object.assign(task('check', s), { btn: 'Check ' + name(s) }) : null;
  }
  /** Minutes for a lesson: our estimates, longer for the stars that have a full one (learn-radioactivity.js). */
  var LESSON = { S51: 8, S52: 14, S53: 12, S55: 14, S56: 8, S57: 8, S58: 8, S59: 8 };
  function learnMins(s) { var n = NIGHT && learnLab(s) && (window.COSMOS_LAB_LESSONS || {})[s]; return n && n.length ? n.length : LESSON[s] || 2 * by[s].pts.length + 1; }
  function mins(n) { return 'About ' + n + ' minutes'; }
  function questions(n) { return n + ' questions · ' + mins(n); }

  /* ---- tests the student has added (test-plan.js). They are kept with the planner's things, so one Undo covers both ---- */
  function isoDay(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  /** Every test, soonest first, each with t (midday on its date) and days (how many until it). A made-up student can come with one. */
  function tests() {
    var l = mine.plan && mine.plan.tests || base.tests || (base.test ? [{ id: 'demo-' + id, topic: base.test.topic, date: isoDay(new Date(base.test.t)) }] : []), now = isoDay(new Date());
    return l.map(function (x) { return Object.assign({}, x, { t: Date.parse(x.date + 'T04:00:00Z'), days: Math.round((Date.parse(x.date) - Date.parse(now)) / DAY) }); }).sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; });
  }
  /** The next one, or null. */
  function nextTest() { return tests().filter(function (x) { return x.days >= 0; })[0] || null; }

  /* ---- what to do next, best first. go = an address on this page, or run = a set of questions to start ---- */
  function task(kind, s, why) {
    var L = life()[s], c = lastCheck(s), n = name(s), T = TOPICS[by[s].t], lv = L.level;
    var said = c ? (c.kind === CosmosStars.DIAGNOSTIC ? 'Your diagnostic test was ' : 'Your last quiz was ') + c.got + '/' + c.of + ' ' + when(c.t) : '';
    if (kind === 'review') return { kind: kind, star: s, title: 'Review ' + n, why: why === 'missed' || !c ? said : (story ? 'This star is fading. ' : 'Due for review. ') + 'You last passed it ' + when(c.t), len: questions(checkLength(s)), pass: pass(s), btn: 'Start the check', run: { type: 'check', star: s }, or: 'Or review ' + n };
    if (kind === 'learn') return { kind: kind, star: s, title: 'Learn ' + n, why: said || (lv ? 'You rated this ' + lv : ''), len: mins(learnMins(s)), m: learnMins(s), btn: 'Start learning', run: { type: 'learn', star: s }, or: 'Or learn ' + n };
    if (kind === 'lab') { var b = lab(s); if (NIGHT) return { kind: kind, star: s, title: 'Quiz: ' + n, why: said || 'Next in ' + T, len: questions(RULES.check), pass: pass(s), m: 8, btn: 'Start the quiz', href: b.url.replace('mode=explore', 'mode=check'), or: 'Or the quiz on ' + n }; return { kind: kind, star: s, title: b.name + ' simulation', why: 'For ' + n + ', with ' + RULES.check + ' questions under Check', len: 'With its quiz: ' + RULES.check + ' questions', pass: pass(s), m: 15, btn: 'Open the simulation', href: b.url, or: 'Or open the ' + b.name + ' simulation' }; }
    if (kind === 'exam') return { kind: kind, star: s, title: 'Exam questions on ' + n, why: CosmosStars.word(L, story) + ' in ' + T, len: '', btn: 'Open the questions', href: examUrl(s), or: 'Or try exam questions on ' + n };
    if (!L.fading && labFirst(s)) return task('lab', s);     // its check is in the simulation
    var y = kind === 'confirm' && lv ? 'You rated this ' + lv + (L.tries && latest(s).state === 'judged' ? '. Your latest result is ' + latest(s).pct + '%' : L.tries && latest(s).answers ? '. ' + latest(s).answers + (latest(s).answers === 1 ? ' answer' : ' answers') + ' so far' : L.stage ? '' : ', with no results yet')
      : c ? said : 'Next in ' + T;
    return { kind: 'check', star: s, title: (L.quick ? 'Quick check: ' : 'Check ') + n, why: y, len: questions(checkLength(s)), pass: pass(s), btn: 'Start the check', run: { type: 'check', star: s }, or: 'Or check ' + n };
  }
  /** Start a task: its questions, or its page when it is somewhere else, as a check in a simulation is. */
  function begin(t) { if (t.run) Run.start(t.run); else location.href = t.href; }
  function improve(w) {
    return { kind: 'improve', star: w.star, title: point(w.pt), why: 'You lost ' + (w.of === 1 ? 'the mark' : w.lost + ' of ' + w.of + ' marks') + ' here ' + when(w.t), len: '5 steps · ' + mins(5), btn: 'Improve this now', run: { type: 'improve', star: w.star, pt: w.pt, missed: w.missed }, or: 'Or improve ' + point(w.pt) };
  }
  /** A lesson on this star stopped today (player.js), so the star is left alone until tomorrow, even if a review is due. */
  function resting(s) { return !!mine.rest[s] && CosmosStars.dayOf(mine.rest[s]) === CosmosStars.dayOf(Date.now()); }
  function tasks() {
    var out = [], L = life(), held = Run.held(true);
    if (held) out.push({ kind: 'held', star: held.star, title: Run.title(held), why: (held.type === 'learn' || held.type === 'improve' ? 'Step ' : 'Question ') + (held.pos + 1) + ' of ' + held.steps.length, len: '', btn: 'Carry on', resume: true, or: '' });
    if (!mine.target) { out.push({ kind: 'target', title: 'Set your target grade', why: 'It sets how hard your questions start', len: '', btn: 'Choose a grade', act: 'target', or: 'Or set your target grade' }); }
    if (!Object.keys(mine.ratings).length) out.push({ kind: 'rate', title: 'Rate your confidence in Forces', why: starsOf(1).length + ' ' + W.star(2) + ' · ' + mins(2), len: '', btn: 'Start rating', go: '#rate/1', or: 'Or rate Forces' });
    var test = nextTest(), days = test ? test.days : 99;
    if (test && test.topic && days <= 2 && !window.TestPlan) {     // the dashboard plans for the test itself
      var low = starsOf(test.topic).filter(function (s) { return !L[s.id].full && latest(s.id).state === 'judged'; }).sort(function (a, b) { return latest(a.id).pct - latest(b.id).pct; });
      low.slice(0, 2).forEach(function (s, i) { var x = task('check', s.id, 'low'); x.why = (i ? 'Low' : 'Your lowest result') + ' in ' + TOPICS[test.topic] + ': ' + latest(s.id).pct + '%'; x.label = TOPICS[test.topic] + ' test ' + ['today', 'tomorrow', 'on ' + date(test.t)][days]; out.push(x); });
      if (low[2]) { var e = task('exam', low[0].id); e.or = 'Or try exam questions on ' + TOPICS[test.topic]; out.push(e); }
    }
    mine.weak.slice(0, 1).forEach(function (w) { out.push(improve(w)); });
    var steps = CosmosStars.nextSteps(STARS.filter(function (x) { return !resting(x.id); }), L, Date.now()), rev = steps.filter(function (x) { return x.kind === 'review'; });
    if (rev.length === 3) out.push({ kind: 'mixed', title: 'Mixed review', why: rev.map(function (x) { return name(x.star); }).join(', '), len: questions(15), pass: '4/5 on each ' + (story ? 'star restores it' : 'keeps it strong'), btn: 'Start the review', run: { type: 'mixed', stars: rev.map(function (x) { return x.star; }) }, or: 'Or do a mixed review' });
    steps.forEach(function (x) { var first = /^(learn|check|confirm)$/.test(x.kind) && start(by[x.star].t); if (first) return out.push(lesson(first)); if (!(rev.length === 3 && x.kind === 'review')) out.push(task(x.kind !== 'review' && x.kind !== 'exam' && L[x.star].level && L[x.star].level <= 2 && !L[x.star].tries && !mine.learned[x.star] ? 'learn' : x.kind, x.star, x.why)); });
    var seen = {}, awake = out.filter(function (x) { return !(/^(learn|check|exam)$/.test(x.kind) && resting(x.star)); }); if (!awake.length) awake = out.slice(0, 1);
    return awake.filter(function (x) { var k = x.star || x.kind; if (seen[k]) return false; seen[k] = 1; return true; });
  }
  /** Three to show on Home: the best, then two of other kinds where there are any. */
  function three() {
    var l = tasks(), a = l[0], rest = l.slice(1).filter(function (x) { return x.or; }), pick = [], kinds = {}; kinds[a.kind] = 1;
    rest.forEach(function (x) { if (pick.length < 2 && !kinds[x.kind]) { kinds[x.kind] = 1; pick.push(x); } });
    rest.forEach(function (x) { if (pick.length < 2 && pick.indexOf(x) < 0) pick.push(x); });
    return [a].concat(pick);
  }
  function examUrl(s) { return '../lightkeeper/topic/' + SLUGS[by[s].t] + '.html?student=' + StudentDemo.WHO[id].old + '&who=' + id + '&route=' + LK_ROUTE + '#' + s + '/exam'; }
  /* papers (John, 23 Dec): whole questions against a timer. The address names the student, and the paper page saves that with the result. One opened
     another way has no name, so it goes to the student whose extra time those pages were given. */
  function sat() { try { return JSON.parse(localStorage.getItem('lk-papers')) || []; } catch (e) { return []; } }
  function putSat(l) { try { localStorage.setItem('lk-papers', JSON.stringify(l)); } catch (e) {} }
  if (sat().some(function (r) { return !r.who; })) putSat(sat().map(function (r) { r.who = r.who || before; return r; }));
  /** Whole past papers and tests the student made, the latest sitting of each. t = the topic, when a made test is on just one ("TEST-<topics>-<marks>-<seed>"). */
  function sittings() {
    var by = {}, own = (window.COSMOS_PAPERS || []).map(function (p) { return p.id; });
    sat().forEach(function (r) { if (r.who === id && r.of && own.indexOf(r.id) < 0 && !(by[r.id] && by[r.id].t > r.t)) by[r.id] = r; });
    return Object.keys(by).map(function (k) { var r = by[k], m = /^TEST-([1-8])-/.exec(k); return { name: r.name, topic: m ? +m[1] : 0, got: r.got, of: r.of, t: r.t, part: r.part || '', counts: r.counts }; });
  }
  /** The papers on a topic, each with this student's own time for it (the real exam's rate, plus any extra time) and latest result. */
  function papers(t) {
    return (window.COSMOS_PAPERS || []).filter(function (p) { return p.topic === t && (p.route === 'both' || p.route === LK_ROUTE); }).map(function (p) {
      var u = p.url.split('#'), last = sat().filter(function (r) { return r.id === p.id && r.who === id; }).sort(function (a, b) { return b.t - a.t; })[0];
      return { name: p.name, marks: p.marks, mins: paperMins(p.marks), url: '../lightkeeper/' + u[0] + '?student=' + StudentDemo.WHO[id].old + '&who=' + id + '&route=' + LK_ROUTE + '#' + u[1], last: last };
    });
  }
  /** Minutes for a test or paper of ours at the real exam's rate, with this student's extra time (or pct, to show another). */
  function paperMins(marks, pct) { return minutes(Math.ceil(marks * RULES.paper.mins / RULES.paper.marks - 1e-9), pct); }
  function minutes(marks, pct) { return Math.ceil(marks * (100 + (pct == null ? mine.extra : pct)) / 100); }
  function reviewUrl(t) { return '../lightkeeper/topic/' + SLUGS[t] + '.html?student=' + StudentDemo.WHO[id].old + '&who=' + id + '&route=' + LK_ROUTE + '#review'; }

  /* ---- a topic's questions and lesson cards, loaded when first needed ---- */
  var LEARN = {}, waiting = {};
  function script(src) { return new Promise(function (ok, no) { var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = function () { s.remove(); no(new Error(src)); }; document.head.appendChild(s); }); }
  function load(t) {
    var g = SLUGS[t];
    return waiting[g] || (waiting[g] = Promise.all([script('../lightkeeper/questions/' + g + '-data.js'), script('../lightkeeper/topic/' + g + '-learn.js').then(function () { Object.assign(LEARN, window.COSMOS_LEARN); })])
      .catch(function (e) { delete waiting[g]; throw e; }));
  }
  return {
    id: id, who: base.name, mine: mine, base: base, story: function () { return story; }, STARS: STARS, TOPICS: TOPICS, SLUGS: SLUGS, LABS: LABS, SKILLS: SKILLS, by: by, W: W, RULES: RULES,
    save: save, life: life, latest: latest, lastCheck: lastCheck, lastQuiz: lastQuiz, lastTest: lastTest, offer: offer, then: then, stretch: stretch, noted: noted, onStar: onStar, topic: topic, isExam: isExam, reviews: reviews, exams: exams, starsOf: starsOf, date: date, when: when, name: name, point: point, target: target, setExtra: function (pct) { setExtra(pct); save(); }, extra: function () { return mine.extra; },
    examYear: examYear, examYears: examYears, yearGroup: yearGroup, examPapers: examPapers, examWait: examWait, examDate: examDate, setExamYear: function (y) { mine.examYear = y; keepYear(); save(); },
    night: NIGHT, learnMins: learnMins, tasks: tasks, tests: tests, test: nextTest, resting: resting, start: start, shorts: shorts, lesson: lesson, three: three, task: task, begin: begin, improve: improve, checkLength: checkLength, lab: lab, learnLab: learnLab, labFirst: labFirst, questions: questions, pass: pass, need: need, examUrl: examUrl, reviewUrl: reviewUrl, papers: papers, sittings: sittings, minutes: minutes, paperMins: paperMins, load: load, LEARN: LEARN,
    setStory: function (v) { set('cs-story', v); }, setWho: function (v) { set('cs-who', v); }, reset: function () { setExtra(0); mine.examYear = null; keepYear(); putSat(sat().filter(function (r) { return r.who !== id; })); try { localStorage.removeItem('cs-' + id); localStorage.removeItem('cs-run-' + id); localStorage.removeItem('cs-run-' + id + '-kept'); set('lk-added', get('lk-added', []).filter(function (r) { return r.who !== id; })); } catch (e) {} }
  };
})();
