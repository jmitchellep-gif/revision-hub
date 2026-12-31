/* What the teacher pages (class.js) show, worked out from students' saved results. No page code and no browser needed, so the hub can run this file
   on the Google side and send only the answers. Uses CosmosStars (star-rules.js) and TeacherRules (rules.js).
   lists: {stars: every topic star, core: the 15 core skill stars, parts: exam part id -> skill points (part-skills.js), grades: COSMOS_GRADES, stretch: COSMOS_STRETCH}
   a student: {id, name, cls, route, target, exam: exam date or null, ratings: {point: 1 to 5}, results, core,
               lessons: [times], exams: [{name, t, got, of, counts}], lost: {exam part id: {why, by}}}   lessons: when each lesson was finished; exams: every school exam and paper, with the paper's real total; counts: false keeps it out of the average grade; lost: why marks were lost, as Code.js keeps it
   for the Usage tab, on one student's page only: acts: [{t, act, how, topic, star, item}] and days: [{d: '2026-12-31', min, paper}] as the hub records them, recorded: when that began, learned: [{star, t}] finished lessons.
               days alone, on a class too, makes a day of 10 active minutes count as work
   results and core are rows as the hub keeps them; a paper (Topic review) carries parts: [[part id, marks, out of]]. docs/teacher-view.md */
var TeacherData = (function () {
  'use strict';
  var DAY = 86400000, R = TeacherRules, NEED = 10, OLD = 28;      // NEED: exam marks before there is an exam bar, as on the student dashboard
  var QUIZ = { 'Star check': 1, 'Lab check': 1, 'Diagnostic test': 1 }, WORK = { 'Star check': 'Quiz', 'Lab check': 'Simulation quiz', 'Diagnostic test': 'Diagnostic test', 'Exam question': 'Exam question', 'Topic review': 'Test paper', 'Mixed practice': 'Mixed practice', 'Long answer': 'Long answer practice' };
  function mean(v) { return v.length ? v.reduce(function (a, x) { return a + x; }, 0) / v.length : null; }
  /** Papers as the exam questions in them, as the student website counts them. */
  function apart(results) {
    var out = []; results.forEach(function (r) {
      if (r.kind === 'Topic review' && r.parts && r.parts.length) r.parts.forEach(function (x) { out.push({ star: r.star, t: r.t, kind: 'Exam question', part: x[0], got: x[1], of: x[2], auto: r.auto }); });
      else out.push(r);
    }); return out;
  }
  /** Done with the notes open: the marks stay out of every percentage, bar, lost mark and "tried" (26 Dec), but it is still work, and a paper still on the lists.
      The same goes for long-answer practice, which the student marks after seeing a perfect answer (29 Dec). */
  function open(r) { return r.notes === true || r.kind === 'Long answer' || r.kind === 'Topic review' && /-notes (timed|untimed|paused)/.test(r.part || ''); }
  function grade(G, pct) { for (var i = 0; i < G.pct.length; i++) if (pct >= G.pct[i]) return G.grades[i]; return 'U'; }
  /** The student dashboard's three bars, each 0 to 100 or null: confidence, the latest quiz on each key idea, and every exam question mark. */
  function bars(rows, own, levels) {
    var last = {}, m = R.sum(own.filter(function (r) { return r.kind === 'Exam question'; })), got = m.got, of = m.of;
    rows.forEach(function (r) { if (QUIZ[r.kind] && r.of && !(last[r.star] && last[r.star].t > r.t)) last[r.star] = r; });
    var q = mean(Object.keys(last).map(function (k) { return 100 * last[k].got / last[k].of; })), c = mean(levels);
    return { conf: c === null ? null : Math.round(c * 20), quiz: q === null ? null : Math.round(q), exam: of < NEED ? null : Math.round(100 * got / of), marks: [got, of] };
  }

  /** Marks lost on the website's exam questions, from the last try at each: [marks lost, out of, for knowledge, for application, for exam technique, for a reason the student chose].
      The rest have no reason. Null if no exam question was tried. A school exam has no reasons, so it isn't here. */
  function lost(rows, said) {
    var last = {}, out = [0, 0, 0, 0, 0, 0]; rows.forEach(function (r) { if (r.kind === 'Exam question' && r.of && r.part && !(last[r.part] && last[r.part].t > r.t)) last[r.part] = r; });
    Object.keys(last).forEach(function (p) {
      var n = last[p].of - last[p].got, x = said && said[p], i = n > 0 && x ? ['knowledge', 'application', 'technique'].indexOf(x.why) : -1;
      out[0] += n; out[1] += last[p].of; if (i >= 0) { out[2 + i] += n; if (x.by === 'student') out[5] += n; }
    });
    return out[1] ? out : null;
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
      var x = { t: r.t, n: k ? r.name || '' : name[r.star] || '', kind: WORK[r.kind] || r.kind, got: r.got, of: r.of, own: r.auto === false }; if (k) { by[k] = x; x.rows = [r]; } out.push(x);
    });
    Object.keys(by).forEach(function (k) { var m = R.sum(by[k].rows); by[k].got = m.got; by[k].of = m.of; delete by[k].rows; });
    return out.sort(function (a, b) { return b.t - a.t; }).slice(0, 12);
  }

  /* ---- how much a student uses the website (John, 31 Dec; docs/teacher-view.md, "Usage tab"). Weeks run Monday to Sunday, Malaysian time ---- */
  var KL = 8 * 3600000, USED = 10;      // active minutes that make a day one they used, with nothing finished
  function day(t) { return Math.floor((t + KL) / DAY); }
  function dayOf(d) { return Math.round(Date.parse(d + 'T00:00:00Z') / DAY); }
  function noon(n, now) { return Math.min(n * DAY + 12 * 3600000 - KL, now); }      // a day's total has no time of its own
  function monday(n) { return n - (n + 3) % 7; }
  /** Every finished activity: {d: day, k: 0 exam questions, 1 quizzes, 2 simulations, 3 revision activities, on: the topics it is about, 9 = core skills}. */
  function activities(s, topicOf) {
    var out = [], by = {}, seen = {};
    function add(key, t, k, topic) { var x = by[key]; if (!x) out.push(x = by[key] = { t: t, d: day(t), k: k, on: [] }); x.t = Math.max(x.t, t); if (topic && x.on.indexOf(topic) < 0) x.on.push(topic); }
    // the same thing, both opened and finished on one day, counts once: whichever there were more of
    function pair(name, t, k, topic, done, item) {
      var key = name + '|' + day(t) + '|' + topic, x = seen[key] = seen[key] || { t: t, k: k, topic: topic, done: {}, open: {} }; x.t = Math.max(x.t, t); x[done ? 'done' : 'open'][item] = 1;
    }
    s.results.concat(s.core || []).forEach(function (r) {
      var topic = topicOf[r.star] || 0; if (r.kind === 'Teacher exam') return;
      if (r.kind === 'Lab check') pair('Simulation', r.t, 2, topic, true, r.star + '|' + r.t);
      else if (r.kind === 'Exam question' || r.kind === 'Long answer') add('exam|' + day(r.t) + '|' + topic, r.t, 0, topic);      // questions on one topic in one day are one activity
      else add(r.kind + '|' + r.t + (r.kind === 'Star check' ? '|' + r.star : ''), r.t, r.kind === 'Topic review' ? 0 : 1, topic);      // a paper, mixed quiz or diagnostic test is a row for each key idea, all at one time
    });
    (s.learned || []).forEach(function (l) { add('lesson|' + l.star + '|' + day(l.t), l.t, 3, topicOf[l.star] || 0); });
    (s.acts || []).forEach(function (a) {
      var name = a.act === 'Mind map from memory' ? 'Mind map' : a.act, done = a.how === 'finished';
      if (a.how === 'started' || a.act === 'Video' || a.act === 'Blurt in a lesson') return;      // a video is only a click, and that lesson has its own row
      pair(name, a.t, name === 'Simulation' ? 2 : 3, a.topic || topicOf[a.star] || 0, done, done ? a.t : a.item || a.star || '');
    });
    Object.keys(seen).forEach(function (key) { var x = seen[key], n = Math.max(Object.keys(x.done).length, Object.keys(x.open).length); for (var i = 0; i < n; i++) add(key + '|' + i, x.t, x.k, x.topic); });
    return out;
  }
  /** weeks: [activities, active minutes or null if not recorded yet, days used], from the week of `from` to this one. topics: topic (9 = core skills) -> [exam questions, quizzes, simulations, revision activities]; a paper counts in every topic it covers. */
  function usage(s, lists, now, last) {
    var topicOf = {}; lists.stars.forEach(function (x) { topicOf[x.id] = x.t; }); lists.core.forEach(function (x) { topicOf[x.id] = 9; });
    var l = activities(s, topicOf), days = (s.days || []).map(function (x) { return { d: dayOf(x.d), min: x.min || 0, paper: x.paper || 0 }; }), on = {}, today = day(now), since = s.recorded ? day(s.recorded) : null;
    l.forEach(function (x) { on[x.d] = 1; last = Math.max(last || 0, x.t); }); days.forEach(function (x) { if (x.min >= USED) { on[x.d] = 1; last = Math.max(last || 0, noon(x.d, now)); } });
    var all = Object.keys(on).map(Number), first = all.concat(days.filter(function (x) { return x.min > 0; }).map(function (x) { return x.d; })), start = first.length ? monday(Math.min.apply(null, first)) : null, weeks = [];
    if (start !== null) for (var w = start; w <= monday(today); w += 7) weeks.push([0, since === null || w + 6 < since ? null : 0, 0]);
    function at(d) { return weeks[Math.min(weeks.length - 1, (monday(d) - start) / 7)]; }
    var kinds = [0, 0, 0, 0], topics = {}; l.forEach(function (x) { at(x.d)[0]++; kinds[x.k]++; x.on.forEach(function (t) { (topics[t] = topics[t] || [0, 0, 0, 0])[x.k]++; }); });
    all.forEach(function (d) { at(d)[2]++; }); days.forEach(function (x) { if (x.min > 0) { var y = at(x.d); y[1] = (y[1] || 0) + x.min; } }); weeks.forEach(function (x) { if (x[1]) x[1] = Math.round(x[1]); });
    function total(k) { return Math.round(days.reduce(function (n, x) { return n + x[k]; }, 0)); }
    return { all: l.length, kinds: kinds, topics: topics, weeks: weeks, from: start === null ? null : noon(start, now), min: since === null ? null : total('min'), paper: total('paper'), days: all.length, last: last || null, since: s.recorded || null };
  }
  /** One mark for the four core skills together: the average of the scores on the Progress tab, provisional while any of the four is missing or provisional. */
  function together(cols) {
    var b = [1, 2, 3, 4].map(function (k) { return cols['k' + k]; }), m = mean(b.filter(function (x) { return x.state !== 'none'; }).map(function (x) { return x.pct; }));
    return m === null ? { state: 'none' } : { state: b.every(function (x) { return x.state === 'judged'; }) ? 'judged' : 'early', pct: Math.round(m) };
  }

  /** One student. full adds what the student's own page needs: each key idea, the bars and the latest work. each adds only the key ideas. */
  function student(s, taught, now, lists, full, each) {
    var stars = lists.stars.filter(function (x) { return !x.route || x.route === s.route; }), res = apart(s.results.filter(function (r) { return !open(r); })), core = apart((s.core || []).filter(function (r) { return !open(r); })), G = lists.grades[s.route];
    var o = R.student({ id: s.id, name: s.name, cls: s.cls, target: s.target, ratings: s.ratings, results: res.concat(core) }, stars, taught, now), seen = {};
    res.concat(core).forEach(function (r) { seen[r.star] = 1; });      // tried = any result, a teacher's exam included, as on the student's own dashboard
    (s.lessons || []).concat((s.days || []).filter(function (x) { return x.min >= USED; }).map(function (x) { return noon(dayOf(x.d), now); }), s.results.concat(s.core || []).filter(open).map(function (r) { return r.t; })).forEach(function (t) {      // a finished lesson is work too, and so is a test with notes
      if (t > (o.last || 0)) o.last = t; [0, 1].forEach(function (i) { var end = now - i * 7 * DAY; if (t > end - 7 * DAY && t <= end) o.weeks[i] = true; });
    });
    o.quiet = !o.last || now - o.last >= 14 * DAY;
    var out = { id: s.id, name: s.name, cls: s.cls, route: s.route, target: s.target || null, last: o.last, quiet: o.quiet, weeks: o.weeks, cols: {} };
    var ex = (s.exams || []).filter(function (e) { return e.counts !== false && e.of >= CosmosStars.RULES.graded; });
    out.pct = mean(ex.map(function (e) { return 100 * e.got / e.of; })); out.grade = out.pct === null ? null : grade(G, out.pct); out.graded = ex.length;
    function col(key, b, ideas, rows, own, at) {      // at: key idea -> the rows on it
      b.total = ideas.length; b.tried = ideas.filter(function (x) { return x.tried; }).length; b.old = b.state === 'judged' && now - b.at > OLD * DAY;
      b.conf = mean(ideas.filter(function (x) { return x.conf; }).map(function (x) { return x.conf; }));
      if (full || each) { b.ideas_ = ideas; b.lost = lost(own, s.lost); ideas.forEach(function (x) { x.lost = lost(at(x.id), s.lost); }); }
      if (full) { b.bars = bars(rows, own, ideas.filter(function (x) { return x.conf; }).map(function (x) { return x.conf; })); }
      out.cols[key] = b;
    }
    taught.forEach(function (t) {
      var mine = stars.filter(function (x) { return x.t === t; }), on = {}; mine.forEach(function (x) { on[x.id] = 1; });
      var rows = res.filter(function (r) { return on[r.star]; });
      col('t' + t, o.topics[t], mine.map(function (x) { return { id: x.id, n: x.n, box: o.stars[x.id], conf: o.stars[x.id].level || 0, tried: !!seen[x.id] }; }), rows, rows, function (id) { return rows.filter(function (r) { return r.star === id; }); });
      if (full) out.cols['t' + t].stretch = CosmosStars.stretch(rows, lists.stretch);
    });
    // A core skill: its own quizzes, and every exam question that tests it. A question counts once for the skill, and once for each of its key ideas that it tests.
    [1, 2, 3, 4].forEach(function (k) {
      var mine = lists.core.filter(function (x) { return x.skill === k; }), on = {}, done = {}, own = core.filter(function (r) { return mine.some(function (x) { return x.id === r.star; }); });
      own.forEach(function (r) { (on[r.star] = on[r.star] || []).push(r); });
      res.forEach(function (r) {
        var pts = r.kind === 'Exam question' && lists.parts[r.part], key = r.t + '|' + r.part; if (!pts || done[key]) return; done[key] = 1;
        var hit = mine.filter(function (x) { return x.pts.some(function (p) { return pts.indexOf(p) >= 0; }); }); if (!hit.length) return;
        own.push(r); hit.forEach(function (x) { (on[x.id] = on[x.id] || []).push(r); });
      });
      col('k' + k, skillBox(on, mine.length), mine.map(function (x) {
        return { id: x.id, n: x.n, box: R.box(on[x.id] || [], false), conf: CosmosStars.rating(x.pts, s.ratings) || 0, tried: !!on[x.id] };
      }), own, own, function (id) { return on[id] || []; });
    });
    if (full) {
      var name = {}; lists.stars.concat(lists.core).forEach(function (x) { name[x.id] = x.n; });
      out.exams = (s.exams || []).slice().sort(function (a, b) { return b.t - a.t; }).map(function (e) { return { name: e.name, t: e.t, got: e.got, of: e.of, grade: ex.indexOf(e) < 0 ? null : grade(G, 100 * e.got / e.of) }; });
      out.latest = latest(s.results.concat(s.core || []), name);
      if (s.days) { out.use = usage(s, lists, now, out.last); out.use.core = together(out.cols); out.last = out.use.last; }
    }
    return out;
  }

  function people(l) { return [0, 1, 2, 3, 4].map(function (i) { return l.filter(function (x) { return x.lost && x.lost[i] > 0; }).length; }); }

  /** One class: its students, and the class averages. An average needs at least half the class to have a score. */
  function group(c, students, now, lists) {
    var l = students.map(function (s) { return student(s, c.taught, now, lists, false, true); }), G = lists.grades[c.route], cols = {};
    c.taught.map(function (t) { return 't' + t; }).concat(['k1', 'k2', 'k3', 'k4']).forEach(function (k) {
      var b = l.map(function (s) { return s.cols[k]; }), j = b.filter(function (x) { return x.state === 'judged'; }), enough = j.length > 0 && j.length * 2 >= l.length;
      var m = mean((enough ? j : b.filter(function (x) { return x.state !== 'none'; })).map(function (x) { return x.pct; }));      // a provisional average takes in the provisional scores
      var full = b.filter(function (x, i) { return l[i].route === c.route; })[0], has = {}; if (full) full.ideas_.forEach(function (x) { has[x.id] = 1; });
      var tried = mean(b.map(function (x) { return x.ideas_.filter(function (y) { return y.tried && has[y.id]; }).length; })) || 0;      // only the class's own course: a student on the other one may have more key ideas
      // Each key idea across the class. Lost marks are counted in students, so that one who does far more questions doesn't outweigh the rest: [lost any, tried any, for knowledge, for application, for exam technique]
      var ideas = !full ? [] : full.ideas_.map(function (x) {
        var on = b.map(function (y) { return y.ideas_.filter(function (z) { return z.id === x.id; })[0]; }).filter(Boolean), done = on.filter(function (y) { return y.box.state !== 'none'; }), judged = done.filter(function (y) { return y.box.state === 'judged'; });
        var ok = judged.length > 0 && judged.length * 2 >= l.length, p = mean((ok ? judged : done).map(function (y) { return y.box.pct; }));
        return { n: x.n, pct: p === null ? null : Math.round(p), enough: ok, tried: on.filter(function (y) { return y.tried; }).length, lost: people(on) };
      }), any = people(b), given = [0, 0, 0]; b.forEach(function (x) { if (x.lost) { given[0] += x.lost[2] + x.lost[3] + x.lost[4]; given[1] += x.lost[0]; given[2] += x.lost[5]; } });
      cols[k] = { ideas: ideas, lost: any, given: given, pct: m === null ? null : Math.round(m), scores: b.filter(function (x) { return x.state !== 'none'; }).length, enough: enough, tried: Math.round(tried), mean: tried, total: full ? full.total : 0 };
    });
    l.forEach(function (s) { Object.keys(s.cols).forEach(function (k) { delete s.cols[k].ideas_; delete s.cols[k].lost; }); });      // the class list stays small
    var pct = mean(l.filter(function (s) { return s.pct !== null && s.route === c.route; }).map(function (s) { return s.pct; })), tg = mean(l.filter(function (s) { return s.target; }).map(function (s) { return s.target; }));
    return { id: c.id, route: c.route, mixed: l.some(function (s) { return s.route !== c.route; }), taught: c.taught.slice(), students: l, cols: cols, grade: pct === null ? null : grade(G, pct), target: tg === null ? null : Math.round(tg) };
  }
  return { student: student, group: group };
})();
if (typeof module !== 'undefined') module.exports = TeacherData;
