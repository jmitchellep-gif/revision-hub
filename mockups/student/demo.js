/* Five made-up students for the student view, one for each moment in docs/student-view-brief.md. No real names or results.
   Dates count back from today, so the page never looks out of date. */
window.StudentDemo = (function () {
  'use strict';
  var DAY = 86400000;
  var WHO = {
    chloe: { name: 'Chloe', label: 'A normal 20 minutes', target: 6, old: 'discovering' },
    sam: { name: 'Sam', label: 'First visit', target: null, old: 'new' },
    leo: { name: 'Leo', label: 'Back after a week', target: 7, old: 'halfway', launched: true },
    ella: { name: 'Ella', label: 'A little evidence', target: 5, old: 'discovering' },
    maya: { name: 'Maya', label: 'Night before a test', target: 8, old: 'ready', launched: true },
    god: { name: 'Leo', label: 'Change anything', target: 7, old: 'god', launched: true }
  };
  /* For each topic: stages out along its stars (0 not started, 1 tried, 2 igniting, 3 main-sequence, F main-sequence and fading),
     exam questions as [% , marks on each star], the teacher's test as [%, days ago], and ratings (0 = not rated) */
  var DATA = {
    chloe: [
      ['2233222322223F22', [64, 2], [58, 11], [4, 4, 5, 4, 3, 4, 4, 4, 5, 4, 3, 4, 4, 3, 3, 3]],
      ['322232223222', [71, 2], [66, 11], [4, 3, 4, 3, 3, 3, 4, 3, 3, 4, 4, 3]],
      ['2223222232', [48, 2], [35, 42], [4, 5, 4, 4, 5, 4, 4, 4, 4, 4]],
      ['22100000', [50, 4], null, [3, 2, 2, 0, 0, 0, 0, 0]],
      ['0000000000', null, null, []], ['00000000', null, null, []],
      ['33323332', [83, 3], [81, 25], [5, 4, 4, 4, 5, 4, 5, 4]],
      ['000000000', null, null, []]],
    sam: ['0000000000000000', '000000000000', '0000000000', '00000000', '0000000000', '00000000', '00000000', '000000000'].map(function (x) { return [x, null, null, []]; }),
    leo: [
      ['3322232223223F22', [68, 2], [71, 32], [4, 4, 4, 5, 4, 4, 3, 4, 4, 4, 4, 4, 3, 4, 4, 3]],
      ['322221100000', [55, 2], [47, 32], [4, 3, 3, 2, 3, 2, 2, 0, 0, 0, 0, 0]],
      ['0000000000', null, null, []], ['22310000', [62, 4], null, [4, 3, 4, 2, 0, 0, 0, 0]],
      ['0000000000', null, null, []], ['00000000', null, null, []],
      ['3FF23322', [77, 3], [74, 18], [5, 4, 4, 3, 4, 4, 3, 3]],
      ['000000000', null, null, []]],
    ella: [
      ['2110000000000000', [67, 2], null, [3, 2, 2, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]],
      ['100000000000', null, null, [2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]],
      ['0000000000', null, null, []], ['00000000', null, null, []], ['0000000000', null, null, []], ['00000000', null, null, []],
      ['00000000', null, null, []], ['000000000', null, null, []]],
    /* the same stars as the story's Maya (STUDENTS.ready in lightkeeper/student.js): the demo switches between the two */
    maya: [
      ['3333333333333333', [84, 3], [82, 25], [5, 5, 5, 4, 4, 5, 5, 4, 5, 4, 5, 4, 4, 4, 5, 4]],
      ['333333333333', [80, 3], [78, 18], [5, 4, 5, 4, 4, 5, 4, 4, 5, 5, 4, 4]],
      ['33333F3232', [79, 3], [76, 39], [5, 5, 4, 5, 5, 4, 4, 3, 5, 3]],
      ['33333333', [86, 3], [85, 53], [5, 5, 4, 5, 5, 4, 5, 4]],
      ['3333322F22', [74, 3], [72, 32], [5, 5, 4, 4, 4, 3, 3, 4, 3, 3]],
      ['33333333', [81, 3], [79, 60], [5, 4, 5, 4, 4, 5, 4, 4]],
      ['33333333', [88, 3], [87, 74], [5, 5, 4, 5, 5, 4, 5, 5]],
      ['333221100', [68, 2], null, [5, 4, 4, 3, 3, 2, 2, 0, 0]]]
  };
  /* Days since the first check on a strong star, in the order the topics were taught, so that progress over time has a past. A star is seen again 1, 4, 11
     and 41 days on: 34 to 41 is left out, or a review would be due about now */
  var FIRST = { chloe: { 7: 45.4, 1: 26.4, 2: 21.4, 3: 14.4 }, maya: { 1: 106.4, 2: 93.4, 7: 81.4, 4: 69.4, 3: 57.4, 5: 46.4, 6: 25.4, 8: 14.4 } };
  /* How average confidence got to where it is: days ago the ratings changed, and how far below today's average it was then. For a core skill, s1 to s4, the average itself */
  var CONF = { chloe: { 7: [[48, 1.4], [40, .6], [21, .2], [9, 0]], 1: [[46, .9], [28, .5], [15, .1], [10, 0]], 2: [[45, .5], [24, .7], [12, 0]], 3: [[44, -.3], [20, .4], [6, 0]], 4: [[14, .7], [5, 0]], s1: [[32, 2.3], [12, 3.2]], s2: [[25, 2.5], [11, 3]], s3: [[11, 2]] },
    leo: { 7: [[40, .9], [22, .3], [18, 0]], 1: [[39, .8], [30, .3], [16, 0]], 2: [[33, .2], [20, 0]], 4: [[21, .6], [9, 0]], s1: [[28, 2.9], [15, 3.5]], s2: [[15, 3]] }, ella: { 1: [[8, .5], [3, 0]], 2: [[3, 0]], s1: [[3, 2]] },
    maya: { 1: [[112, 1.6], [96, .7], [62, .3], [24, 0]], 2: [[110, 1.2], [84, .5], [17, 0]], 7: [[109, 1.7], [74, .6], [30, 0]], 4: [[108, 1.1], [66, .8], [52, 0]], 3: [[70, .9], [52, 1.2], [38, 0]], s1: [[95, 2.9], [40, 3.5], [21, 4]], s2: [[70, 3.1], [19, 4]], s3: [[60, 2.2], [18, 3]], s4: [[45, 3.4], [16, 4]], 5: [[60, 1], [44, .3], [31, 0]], 6: [[50, 1.3], [22, .4], [12, 0]], 8: [[30, .8], [15, .3], [4, 0]] } };
  /* Ratings on the points of the four core skills, given out in turn. An empty list is a skill not rated yet. */
  var SKILL_RATINGS = { chloe: [[4, 4, 3, 4, 5, 3, 3], [4, 3, 3, 4], [3, 4, 2], []], leo: [[4, 5, 4, 3], [4, 4, 3], [], []], ella: [[2, 3, 2], [], [], []], maya: [[5, 4, 5, 4], [4, 5, 4], [4, 3, 4], [4, 5, 4]] };
  /* GOD MODE (John, 28 Dec): a sixth made-up student whose record is whatever the panel in the one menu (mockups/frame/god.js) was last set to. It starts as a copy of
     one of the five, which never change. Kept in this browser as cs-god-set, read here and by lightkeeper/student.js:
     {like: the student it was copied from, target, topics: 8 rows as in DATA (stars counted over every star, Physics only included), core: 15 stages as in topics,
      skillConf: a rating for each core skill or null for the copied ones, exams: [[name, marks, out of, days ago]], parts: rocket parts built, off: parts taken away,
      launched, now: the 8 topics' stages with the work done since (god.js), for the story pages}. */
  var EXAMS = { chloe: [['Year 10 exam, Paper 1P', 66, 110, 180], ['November exam, Paper 1P', 60, 110, 33]], leo: [['Year 10 exam, Paper 1P', 71, 110, 180]], maya: [['Year 10 exam, Paper 1P', 78, 110, 180], ['November exam, Paper 1P', 87, 110, 33]] };
  var CORE = { maya: '333333333333323' }, PARTS = { sam: [], ella: ['10', '8', '2', '3'], chloe: ['10', '7', '8', '2', '1', '3', '9', '15', '12', '14', '4', '5', '6'] };
  function copy(k) {
    if (!DATA[k] || k === 'god') k = 'leo';
    return JSON.parse(JSON.stringify({ like: k, target: WHO[k].target, topics: DATA[k], core: CORE[k] || '000000000000000', skillConf: [null, null, null, null], exams: EXAMS[k] || [], launched: !!WHO[k].launched, off: [],
      parts: PARTS[k] || ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15'] }));
  }
  function god() {
    var g = null; try { g = JSON.parse(localStorage.getItem('cs-god-set')); } catch (e) {}
    if (!g || !DATA[g.like] || !Array.isArray(g.topics) || g.topics.length !== 8) g = copy('leo');
    WHO.god.name = WHO[g.like].name; WHO.god.target = g.target; WHO.god.launched = g.launched; DATA.god = g.topics; EXAMS.god = g.exams; CORE.god = g.core; return g;
  }
  god();
  /** The same number every time for the same words. */
  function pick(words, n) { var v = 7; for (var i = 0; i < words.length; i++) v = (v * 31 + words.charCodeAt(i)) % 99991; return v % n; }
  function weekday(t) { var d = new Date(t + 8 * 3600000).getUTCDay(); return t - (d === 0 ? 2 : d === 6 ? 1 : 0) * DAY; }

  function build(id, stars, now) {
    var G = id === 'god' ? god() : null, like = G ? G.like : id, place = {};     // place: a star's number along its topic, counted over every star, for God mode
    if (G) (window.LK_STARS_ALL || stars).forEach(function (s) { place[s.t] = place[s.t] || 0; place[s.id] = place[s.t]++; });
    var w = WHO[id], out = { id: id, name: w.name, target: w.target, examYear: w.target ? 2027 : null, results: [], ratings: {}, skillRatings: {}, test: null }, seen = {};
    Object.keys(window.SKILL_POINTS || {}).forEach(function (p) { var l = (SKILL_RATINGS[like] || [])[p.charAt(1) - 1] || []; if (G && G.skillConf[p.charAt(1) - 1] != null) l = [G.skillConf[p.charAt(1) - 1]].filter(Boolean); if (l.length) out.skillRatings[p] = l[(p.slice(3) - 1) % l.length]; });
    function add(star, ago, kind, got, of, more) {
      var r = { id: 'd' + out.results.length, star: star, t: now - ago * DAY, kind: kind, got: got, of: of, auto: kind !== 'Teacher exam' };
      for (var k in more || {}) r[k] = more[k];
      out.results.push(r);
    }
    stars.forEach(function (s) {
      var j = seen[s.t] = (seen[s.t] == null ? 0 : seen[s.t] + 1); if (G) j = place[s.id]; var T = DATA[id][s.t - 1], c = T[0][j], k = pick(id + s.id, 97), first, back = [1, 4, 11, 41], CK = (window.COSMOS_LAB_TESTS || []).indexOf(s.id) >= 0 ? 'Lab check' : 'Star check';     // where this star's check is
      if (c === '1') add(s.id, 3 + k % 12, CK, k % 2 ? 3 : 2, 10);
      if (c === '2') add(s.id, 6 + k % 30, CK, [5, 6, 6, 7, 8][k % 5], 10);
      if (c === '3') { first = (FIRST[like] || {})[s.t] ? FIRST[like][s.t] + k % 7 : [12.4, 13.4, 16.4, 20.4, 24.4][k % 5]; add(s.id, first, CK, 9 + k % 2, 10); back.filter(function (d) { return d < first; }).forEach(function (d, i) { add(s.id, first - d, 'Star check', i % 2 ? 5 : 4, 5); }); }
      if (c === 'F') {
        if (id === 'chloe') { add(s.id, 13.4, CK, 9, 10); add(s.id, 12.4, 'Star check', 4, 5); add(s.id, 4.2, 'Star check', 2, 5); }
        else { first = 20.4 + k % 3; add(s.id, first, CK, 9, 10); add(s.id, first - 1, 'Star check', 5, 5); add(s.id, first - 4, 'Star check', 4, 5); }     // the next review came round while they were away
      }
      if (T[3][j]) s.pts.forEach(function (p) { out.ratings[p] = T[3][j]; });
    });
    /* exam questions and the teacher's test: marks shared out so the topic comes to the percentage above */
    DATA[id].forEach(function (T, i) {
      var mine = stars.filter(function (s) { return s.t === i + 1; }), run = 0, sum = 0;
      function at(s, j) { return T[0][G ? place[s.id] : j]; }
      if (T[1]) mine.filter(function (s, j) { return at(s, j) !== '0' && at(s, j) !== 'F'; }).forEach(function (s, j) {
        for (var n = 0; n < (T[1][1] > 2 ? T[1][1] : 1); n++) { run += 2; var want = Math.round(run * T[1][0] / 100), g = Math.max(0, Math.min(2, want - sum)); sum += g;
          add(s.id, 4 + pick(id + s.id + n, 40) + n * 9, 'Exam question', g, 2, { part: ((window.STUDENT_DEMO_PARTS || {})[s.id] || [])[n] || s.id + '-' + n, auto: (j + n) % 4 !== 3 }); }
      });
      if (T[2]) { run = 0; sum = 0; var t = weekday(now - T[2][1] * DAY);
        mine.filter(function (s, j) { return !G || at(s, j) !== '0'; }).forEach(function (s) { run += 2; var want = Math.round(run * T[2][0] / 100), g = Math.max(0, Math.min(2, want - sum)); sum += g; add(s.id, (now - t) / DAY, 'Teacher exam', g, 2, { name: 'Test' }); }); }
    });
    /* whole school exams: name, marks, out of, days ago. With tests and papers of 30 marks or more, these make the average exam grade */
    out.exams = (EXAMS[id] || []).map(function (x) { return { name: x[0], got: x[1], of: x[2], t: weekday(now - x[3] * DAY) }; });
    /* what has been covered in school: [topic, days since it was started, days since it was finished, or 0 with how many key ideas so far] */
    out.school = {}; ({ chloe: [[1, 330, 260], [2, 255, 190], [7, 120, 60], [3, 58, 18], [4, 16, 0, 3]], leo: [[1, 330, 250], [2, 240, 165], [7, 110, 40], [4, 30, 0, 4]], ella: [[1, 40, 0, 4]], maya: [[1, 420, 350], [2, 345, 270], [7, 265, 210], [4, 200, 170], [3, 165, 120], [5, 115, 80], [6, 75, 40], [8, 35, 0, 7]] }[like] || []).concat(G ? started() : []).forEach(function (x) {
      function iso(ago) { return new Date(weekday(now - ago * DAY) + 8 * 3600000).toISOString().slice(0, 10); }
      if (out.school[x[0]]) return;
      out.school[x[0]] = x[2] ? { from: iso(x[1]), to: iso(x[2]) } : { from: iso(x[1]), ideas: {} };
      if (!x[2]) { out.school[x[0]].not = {}; stars.filter(function (s) { return s.t === x[0]; }).forEach(function (s, i) { if (i < x[3]) out.school[x[0]].ideas[s.id] = iso(x[1] - 3 * i); else out.school[x[0]].not[s.id] = iso(0); }); }
    });
    /** God mode: a topic with work in it has been taught, even if the copied student hadn't met it. */
    function started() { return DATA.god.map(function (T, i) { return /[^0]/.test(T[0]) ? [i + 1, 60, 20] : null; }).filter(Boolean); }
    out.confLog = {}; Object.keys(CONF[like] || {}).forEach(function (t) {
      var l = t > 0 ? DATA[id][t - 1][3].filter(function (v) { return v; }) : [], m = l.reduce(function (a, b) { return a + b; }, 0) / l.length; if (t > 0 && !l.length) return;
      CONF[like][t].forEach(function (c) { var d = new Date(now - c[0] * DAY + 8 * 3600000).toISOString().slice(0, 10); (out.confLog[d] = out.confLog[d] || {})[t] = t > 0 ? Math.min(5, Math.max(1, Math.round((m - c[1]) * 10) / 10)) : c[1]; });
    });
    if (like === 'maya') out.test = { topic: 1, t: now + DAY };
    out.labs = { chloe: { 7: [8, 10] }, sam: {}, leo: { 7: [9, 10], 1: [7, 10] }, ella: {}, maya: { 7: [10, 10], 1: [9, 10], 2: [9, 10] } }[like];
    out.skills = { chloe: [2, 0, 1, 0], sam: [0, 0, 0, 0], leo: [2, 1, 1, 1], ella: [0, 0, 0, 0], maya: [3, 3, 2, 3] }[like];
    /* checks on the core skill stars, 0 to 3 as above, in the order K1 to K15 */
    out.core = []; (CORE[id] || '').split('').forEach(function (c, i) {
      var k = 'K' + (i + 1), ago = 13.4 + i % 5 * 2; function row(d, got, of) { out.core.push({ id: 'dk' + out.core.length, star: k, t: now - d * DAY, kind: 'Star check', got: got, of: of, who: id }); }
      if (c === '0') return; if (c === '1') return row(ago, 3, 10); if (c === 'F') { row(20.4, 9, 10); row(19.4, 5, 5); row(16.4, 4, 5); return; }
      if (c === '3') { row(ago, 9 + i % 2, 10); [1, 4, 11].forEach(function (d) { row(ago - d, d === 4 ? 5 : 4, 5); }); } else row(ago, 6, 10);
    });
    return out;
  }
  return { WHO: WHO, ORDER: ['chloe', 'sam', 'ella', 'leo', 'maya'], build: build, copy: copy, god: god };
})();
