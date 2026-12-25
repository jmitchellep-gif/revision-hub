/* What the teacher pages (class.js) show, worked out from students' saved results. No page code and no browser needed, so the hub can run this file
   on the Google side and send only the answers. Uses CosmosStars (star-rules.js) and TeacherRules (rules.js).
   lists: {stars: every topic star, core: the 15 core skill stars, parts: exam part id -> skill points (part-skills.js), grades: COSMOS_GRADES, stretch: COSMOS_STRETCH}
   a student: {id, name, cls, route, target, exam: exam date or null, ratings: {point: 1 to 5}, results, core,
               lessons: [times], exams: [{name, t, got, of, counts}]}   lessons: when each lesson was finished; exams: every school exam and paper, with the paper's real total; counts: false keeps it out of the average grade
   results and core are rows as the hub keeps them; a paper (Topic review) carries parts: [[part id, marks, out of]]. docs/teacher-view.md */
var TeacherData = (function () {
  'use strict';
  var DAY = 86400000, R = TeacherRules, NEED = 10, OLD = 28;      // NEED: exam marks before there is an exam bar, as on the student dashboard
  var QUIZ = { 'Star check': 1, 'Lab check': 1, 'Diagnostic test': 1 }, WORK = { 'Star check': 'Quiz', 'Lab check': 'Simulation quiz', 'Diagnostic test': 'Diagnostic test', 'Exam question': 'Exam question', 'Topic review': 'Test paper', 'Mixed practice': 'Mixed practice' };
  function mean(v) { return v.length ? v.reduce(function (a, x) { return a + x; }, 0) / v.length : null; }
  /** Papers as the exam questions in them, as the student website counts them. */
  function apart(results) {
    var out = []; results.forEach(function (r) {
      if (r.kind === 'Topic review' && r.parts && r.parts.length) r.parts.forEach(function (x) { out.push({ star: r.star, t: r.t, kind: 'Exam question', part: x[0], got: x[1], of: x[2], auto: r.auto }); });
      else out.push(r);
    }); return out;
  }
  function grade(G, pct) { for (var i = 0; i < G.pct.length; i++) if (pct >= G.pct[i]) return G.grades[i]; return 'U'; }
  /** The student dashboard's three bars, each 0 to 100 or null: confidence, the latest quiz on each key idea, and every exam question mark. */
  function bars(rows, own, levels) {
    var last = {}, m = R.sum(own.filter(function (r) { return r.kind === 'Exam question'; })), got = m.got, of = m.of;
    rows.forEach(function (r) { if (QUIZ[r.kind] && r.of && !(last[r.star] && last[r.star].t > r.t)) last[r.star] = r; });
    var q = mean(Object.keys(last).map(function (k) { return 100 * last[k].got / last[k].of; })), c = mean(levels);
    return { conf: c === null ? null : Math.round(c * 20), quiz: q === null ? null : Math.round(q), exam: of < NEED ? null : Math.round(100 * got / of), marks: [got, of] };
  }

  /** A core skill's score, from the last three pieces of checked work on each of its key ideas, or more where that is under ten marks. each = key idea -> its rows, and a question on two of them is one row in both. */
  function skillBox(each, ideas) {
    var J = CosmosStars.RULES.judge, lists, use, n, m, got = 0, of = 0, at = 0;
    lists = Object.keys(each).map(function (k) { return each[k].filter(function (r) { return r.auto && r.of > 0; }).sort(function (a, b) { return b.t - a.t; }); });
    n = lists.filter(function (l) { return l.length; }).length;
    var most = Math.max.apply(null, [3].concat(lists.map(function (l) { return l.length; })));
    for (var deep = 3; deep <= most && of < J.topic; deep++) {
      use = []; lists.forEach(function (l) { l.slice(0, deep).forEach(function (r) { if (use.indexOf(r) < 0) use.push(r); }); });
      m = R.sum(use); got = m.got; of = m.of; use.forEach(function (r) { at = Math.max(at, r.t); });
    }
    return { state: !of ? 'none' : of >= J.topic && n >= Math.min(J.topicStars, ideas) ? 'judged' : 'early', pct: of ? Math.round(100 * got / of) : null, answers: of, ideas: n, need: J.topic, from: 'website', at: at || null, teacher: null, since: null };
  }
  /** Pieces of work, newest first. A paper is saved as a row for each key idea, all at one time: here it is one piece. */
  function latest(rows, name) {
    var out = [], by = {};
    rows.forEach(function (r) {
      if (r.kind === 'Teacher exam' || !r.of) return; var k = r.kind === 'Topic review' && r.t; if (k && by[k]) { by[k].rows.push(r); return; }
      var x = { t: r.t, n: k ? r.name || '' : name[r.star] || '', kind: WORK[r.kind] || r.kind, got: r.got, of: r.of }; if (k) { by[k] = x; x.rows = [r]; } out.push(x);
    });
    Object.keys(by).forEach(function (k) { var m = R.sum(by[k].rows); by[k].got = m.got; by[k].of = m.of; delete by[k].rows; });
    return out.sort(function (a, b) { return b.t - a.t; }).slice(0, 12);
  }

  /** One student. full adds what the student's own page needs: each key idea, the bars and the latest work. */
  function student(s, taught, now, lists, full) {
    var stars = lists.stars.filter(function (x) { return !x.route || x.route === s.route; }), res = apart(s.results), core = apart(s.core || []), G = lists.grades[s.route];
    var o = R.student({ id: s.id, name: s.name, cls: s.cls, target: s.target, ratings: s.ratings, results: res.concat(core) }, stars, taught, now), seen = {};
    res.concat(core).forEach(function (r) { seen[r.star] = 1; });      // tried = any result, a teacher's exam included, as on the student's own dashboard
    (s.lessons || []).forEach(function (t) {      // a finished lesson is work too
      if (t > (o.last || 0)) o.last = t; [0, 1].forEach(function (i) { var end = now - i * 7 * DAY; if (t > end - 7 * DAY && t <= end) o.weeks[i] = true; });
    });
    o.quiet = !o.last || now - o.last >= 14 * DAY;
    var out = { id: s.id, name: s.name, cls: s.cls, route: s.route, target: s.target || null, last: o.last, quiet: o.quiet, weeks: o.weeks, cols: {} };
    var ex = (s.exams || []).filter(function (e) { return e.counts !== false && e.of >= CosmosStars.RULES.graded; });
    out.pct = mean(ex.map(function (e) { return 100 * e.got / e.of; })); out.grade = out.pct === null ? null : grade(G, out.pct); out.graded = ex.length;
    function col(key, b, ideas, rows, own) {
      b.total = ideas.length; b.tried = ideas.filter(function (x) { return x.tried; }).length; b.old = b.state === 'judged' && now - b.at > OLD * DAY;
      b.conf = mean(ideas.filter(function (x) { return x.conf; }).map(function (x) { return x.conf; }));
      if (full) { b.ideas_ = ideas; b.bars = bars(rows, own, ideas.filter(function (x) { return x.conf; }).map(function (x) { return x.conf; })); }
      out.cols[key] = b;
    }
    taught.forEach(function (t) {
      var mine = stars.filter(function (x) { return x.t === t; }), on = {}; mine.forEach(function (x) { on[x.id] = 1; });
      var rows = res.filter(function (r) { return on[r.star]; });
      col('t' + t, o.topics[t], mine.map(function (x) { return { n: x.n, box: o.stars[x.id], conf: o.stars[x.id].level || 0, tried: !!seen[x.id] }; }), rows, rows);
      if (full) out.cols['t' + t].stretch = CosmosStars.stretch(rows, lists.stretch);
    });
    // A core skill: its own quizzes, and every exam question that tests it. A question counts once for the skill, and once for each of its key ideas that it tests.
    [1, 2, 3, 4].forEach(function (k) {
      var mine = lists.core.filter(function (x) { return x.skill === k; }), each = {}, done = {}, own = core.filter(function (r) { return mine.some(function (x) { return x.id === r.star; }); });
      own.forEach(function (r) { (each[r.star] = each[r.star] || []).push(r); });
      res.forEach(function (r) {
        var pts = r.kind === 'Exam question' && lists.parts[r.part], key = r.t + '|' + r.part; if (!pts || done[key]) return; done[key] = 1;
        var hit = mine.filter(function (x) { return x.pts.some(function (p) { return pts.indexOf(p) >= 0; }); }); if (!hit.length) return;
        own.push(r); hit.forEach(function (x) { (each[x.id] = each[x.id] || []).push(r); });
      });
      col('k' + k, skillBox(each, mine.length), mine.map(function (x) {
        return { n: x.n, box: R.box(each[x.id] || [], false), conf: CosmosStars.rating(x.pts, s.ratings) || 0, tried: !!each[x.id] };
      }), own, own);
    });
    if (full) {
      var name = {}; lists.stars.concat(lists.core).forEach(function (x) { name[x.id] = x.n; });
      out.exams = (s.exams || []).slice().sort(function (a, b) { return b.t - a.t; }).map(function (e) { return { name: e.name, t: e.t, got: e.got, of: e.of, grade: ex.indexOf(e) < 0 ? null : grade(G, 100 * e.got / e.of) }; });
      out.latest = latest(s.results.concat(s.core || []), name);
    }
    return out;
  }

  /** One class: its students, and the class averages. An average needs at least half the class to have a score. */
  function group(c, students, now, lists) {
    var l = students.map(function (s) { return student(s, c.taught, now, lists); }), G = lists.grades[c.route], cols = {};
    c.taught.map(function (t) { return 't' + t; }).concat(['k1', 'k2', 'k3', 'k4']).forEach(function (k) {
      var b = l.map(function (s) { return s.cols[k]; }), j = b.filter(function (x) { return x.state === 'judged'; }), enough = j.length > 0 && j.length * 2 >= l.length;
      var m = mean((enough ? j : b.filter(function (x) { return x.state !== 'none'; })).map(function (x) { return x.pct; }));      // a provisional average takes in the provisional scores
      var full = b.filter(function (x, i) { return l[i].route === c.route; })[0];
      cols[k] = { pct: m === null ? null : Math.round(m), scores: j.length, enough: enough, tried: Math.round(mean(b.map(function (x) { return x.tried; })) || 0), total: full ? full.total : 0 };
    });
    var pct = mean(l.filter(function (s) { return s.pct !== null && s.route === c.route; }).map(function (s) { return s.pct; })), tg = mean(l.filter(function (s) { return s.target; }).map(function (s) { return s.target; }));
    return { id: c.id, route: c.route, taught: c.taught.slice(), students: l, cols: cols, grade: pct === null ? null : grade(G, pct), target: tg === null ? null : Math.round(tg) };
  }
  return { student: student, group: group };
})();
if (typeof module !== 'undefined') module.exports = TeacherData;
