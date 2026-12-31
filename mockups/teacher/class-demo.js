/* The made-up classes for the teacher pages, in the shape the hub's rows have (teacher-data.js). Added to demo-data.js: a course for each class,
   real exam part ids, core skill quizzes and ratings, and the gaps a real class has. No real names or results.
   TeacherSource is where class.js gets everything. The hub puts its own in place of this one:
     classes(fn)            fn({now, classes: [TeacherData.group(...)]})
     student(id, fn)        fn(TeacherData.student(..., true))
     taught(class, list, fn)  keeps which topics a class has been taught, then as classes() */
var TeacherSource = (function () {
  'use strict';
  var ROUTE = { '11B': '4PH1', '10A': '4SD0' }, NOW = TeacherDemo.NOW, LISTS = { stars: LK_STARS_ALL, core: LK_SKILL_STARS, parts: COSMOS_PART_SKILLS, grades: COSMOS_GRADES, stretch: COSMOS_STRETCH };
  var seed = 11;
  function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
  var ids = Object.keys(COSMOS_PART_SKILLS), only = {}; LK_STARS_ALL.forEach(function (x) { if (x.route) only[x.id] = 1; });
  function part() { return ids[Math.floor(rnd() * ids.length)]; }
  function hard(p) { return COSMOS_PART_SKILLS[p].some(function (x) { return /^S[34]/.test(x); }); }
  var size = {};      // each exam has the same marks on each key idea for everyone
  var all = TeacherDemo.build(LK_STARS_ALL).map(function (s) {
    s.results.forEach(function (r) { if (r.kind !== 'Teacher exam') return; var k = s.cls + r.name + r.star, of = size[k] = size[k] || r.of; r.got = Math.round(r.got / r.of * of); r.of = of; });
    s.route = ROUTE[s.cls]; s.core = []; s.exam = null;
    if (s.route === '4SD0') s.results = s.results.filter(function (r) { return !only[r.star]; });
    if (s.name === 'Sam' || s.name === 'Will') s.results = s.results.filter(function (r) { return r.kind !== 'Teacher exam'; });     // away for every exam
    if (s.name === 'Idris' || s.name === 'Pablo') s.target = null;                                                                  // not entered yet
    var by = {}, work = s.results.filter(function (r) { return r.kind !== 'Teacher exam'; }), good = work.length ? work.reduce(function (n, r) { return n + r.got / r.of; }, 0) / work.length : 0;
    s.results.forEach(function (r) {
      if (r.kind === 'Teacher exam') { var e = by[r.name] = by[r.name] || { name: r.name, t: r.t, got: 0, of: 0 }; e.got += r.got; e.of += r.of; return; }
      if (r.kind === 'Exam question') { var a = part(), b = part(); r.part = r.got / r.of < .5 && !hard(a) ? b : a; }      // Practical and Exam technique come out a little lower
      else if (COSMOS_STRETCH[r.star]) r.asked = COSMOS_STRETCH[r.star].slice(0, 1 + Math.floor(rnd() * 2)).map(function (q) { return [q, rnd() < r.got / r.of - .15 ? 1 : 0]; });
    });
    s.lost = {}; s.results.forEach(function (r) { if (r.kind === 'Exam question' && r.got < r.of && rnd() < .75) s.lost[r.part] = { why: ['knowledge', 'application', 'technique'][Math.floor(rnd() * 3)], by: rnd() < .7 ? 'student' : 'site' }; });
    s.exams = Object.keys(by).map(function (k) { return by[k]; });
    LK_SKILL_STARS.forEach(function (k) {
      if (!work.length) return;
      if (rnd() < .45) k.pts.forEach(function (p) { s.ratings[p] = Math.max(1, Math.min(5, Math.round(1 + good * 4 + (rnd() - .5) * 2))); });
      if (rnd() < .22) s.core.push({ id: s.id + k.id, star: k.id, t: work[Math.floor(rnd() * work.length)].t, kind: 'Star check', got: Math.max(1, Math.min(10, Math.round(10 * (good + (rnd() - .5) * .4)))), of: 10, auto: true });
    });
    return s;
  });
  // How much each of them uses the website (usage-demo.js). Time has been recorded since 2 Nov, so earlier weeks have none
  all.forEach(function (s) { usageDemo(s, LK_STARS_ALL, Date.UTC(2026, 10, 2, 1)); });
  var classes = TeacherDemo.CLASSES.map(function (c) { return { id: c.id, route: ROUTE[c.id], taught: c.taught }; });
  function load(fn) { fn({ now: NOW, classes: classes.map(function (c) { return TeacherData.group(c, all.filter(function (s) { return s.cls === c.id; }), NOW, LISTS); }) }); }
  return {
    classes: load,
    student: function (id, fn) { var s = all.filter(function (x) { return x.id === id; })[0]; fn(s ? TeacherData.student(s, classes.filter(function (c) { return c.id === s.cls; })[0].taught, NOW, LISTS, true) : null); },
    taught: function (id, list, fn) { classes.filter(function (c) { return c.id === id; })[0].taught = list; load(fn); }
  };
})();
