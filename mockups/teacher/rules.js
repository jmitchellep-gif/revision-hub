/* What the teacher view works out from a student's saved results. No page code here, so the hub can use the same file.
   Thresholds come from CosmosStars.RULES.judge. Why each thing is shown: docs/teacher-view.md
   A result: {star, t (ms), kind, got, of, auto, name}. kind "Teacher exam" = marked by a teacher; auto = marked by the website. */
var TeacherRules = (function () {
  'use strict';
  var DAY = 86400000;
  var BANDS = [40, 60, 80];              // red under 40, dark blue, light blue, green from 80 (starting guesses)
  var QUIET = 14, WEEK = 7, OLD = 28;

  /** Marks added up. A question on two key ideas is saved under both, so the same question at the same moment counts once.
      parts: [[question, marks, out of]], on the rows of a paper or a teacher's exam. */
  function sum(list) {
    var g = 0, o = 0, seen = {};
    function add(key, got, of) { if (key && seen[key]) return; if (key) seen[key] = 1; g += got; o += of; }
    list.forEach(function (r) {
      var sat = r.t + '|' + (r.kind === 'Teacher exam' ? r.exam || r.name : '') + '|';
      if (r.parts && r.parts.length) r.parts.forEach(function (x) { add(sat + x[0], x[1], x[2]); });
      else add(r.kind === 'Exam question' && r.part ? sat + r.part : '', r.got, r.of);
    });
    return { got: g, of: o, pct: o ? Math.round(100 * g / o) : null };
  }
  function band(pct) { return pct == null ? -1 : BANDS.filter(function (b) { return pct >= b; }).length; }
  function starsIn(list) { var s = {}; list.forEach(function (r) { s[r.star] = 1; }); return Object.keys(s).length; }
  function byTime(a, b) { return a.t - b.t; }
  function newest(list) { return Math.max.apply(null, list.map(function (r) { return r.t; })); }
  /** The last three pieces of checked work on each star. */
  function latest(list) {
    var by = {};
    list.slice().sort(byTime).forEach(function (r) { (by[r.star] = by[r.star] || []).push(r); });
    return Object.keys(by).reduce(function (out, k) { return out.concat(by[k].slice(-3)); }, []);
  }

  /** Results on one star or one topic -> what its box shows.
      state: 'none' | 'early' | 'judged'; from: 'teacher' | 'website' | 'both'; at: when the newest work behind the score was done */
  function box(results, isTopic) {
    var J = CosmosStars.RULES.judge, need = isTopic ? J.topic : J.star, needStars = isTopic ? J.topicStars : 1, teacherNeed = isTopic ? J.teacher : J.star;
    var checked = results.filter(function (r) { return r.of > 0 && (r.auto || r.kind === 'Teacher exam'); }).sort(byTime);
    var out = { state: 'none', pct: null, answers: 0, need: need, teacher: null, since: null };
    if (!checked.length) return out;
    var exams = checked.filter(function (r) { return r.kind === 'Teacher exam'; });
    if (exams.length) {
      var t = exams[exams.length - 1].t, day = exams.filter(function (r) { return r.t === t; }), piece = sum(day), names = day.map(function (r) { return r.name; }).filter(function (n, i, l) { return l.indexOf(n) === i; });      // two papers on one day are one exam
      out.teacher = { t: t, name: names.join(' and '), got: piece.got, of: piece.of, pct: piece.pct };
      var newer = checked.filter(function (r) { return r.t > t; });
      var use = latest(newer), enough = sum(use).of >= need && starsIn(use) >= needStars;
      out.since = { state: !use.length ? 'none' : enough ? 'judged' : 'early', pct: sum(use).pct, answers: sum(use).of, ideas: starsIn(use), need: need };
      if (!enough && piece.of >= teacherNeed) { out.state = 'judged'; out.from = 'teacher'; out.at = t; out.pct = piece.pct; out.answers = piece.of; return out; }
      if (enough) { out.state = 'judged'; out.from = 'website'; out.at = newest(use); out.pct = sum(use).pct; out.answers = sum(use).of; return out; }
    }
    var all = latest(checked), s = sum(all);
    out.pct = s.pct; out.answers = s.of; out.ideas = starsIn(all); out.from = exams.length ? 'both' : 'website'; out.at = newest(all);
    out.state = s.of >= need && starsIn(all) >= needStars ? 'judged' : 'early';
    return out;
  }

  /** Everything the pages need about one student. */
  function student(s, stars, taught, now) {
    var by = {}, out = { id: s.id, name: s.name, cls: s.cls, topics: {}, stars: {}, last: null, any: s.results.length > 0 };
    s.results.forEach(function (r) { (by[r.star] = by[r.star] || []).push(r); if (r.kind !== 'Teacher exam' && (!out.last || r.t > out.last)) out.last = r.t; });
    var life = CosmosStars.all(stars, s.results, s.ratings, s.target, now, null);
    // Did they work in the last 7 days, and in the 7 before? Every topic counts, ticked as taught or not
    out.weeks = [0, 1].map(function (i) {
      var end = now - i * WEEK * DAY;
      return s.results.some(function (r) { return r.kind !== 'Teacher exam' && r.t > end - WEEK * DAY && r.t <= end; });
    });
    stars.forEach(function (st) {
      var b = box(by[st.id] || [], false);
      b.lit = life[st.id].lit; b.stage = life[st.id].stage; b.level = life[st.id].level;
      out.stars[st.id] = b;
    });
    taught.forEach(function (t) {
      var mine = stars.filter(function (x) { return x.t === t; }), res = [], lv = [];
      mine.forEach(function (x) { res = res.concat(by[x.id] || []); if (out.stars[x.id].level) lv.push(out.stars[x.id].level); });
      var b = box(res, true);
      b.lit = mine.filter(function (x) { return out.stars[x.id].stage >= 2; }).length; b.total = mine.length;
      b.conf = lv.length ? lv.reduce(function (a, c) { return a + c; }, 0) / lv.length : null;
      b.old = b.state === 'judged' && now - b.at > OLD * DAY;   // the score may no longer be true
      out.topics[t] = b;
    });
    out.quiet = !out.last || now - out.last >= QUIET * DAY;
    return out;
  }

  return { sum: sum, band: band, box: box, student: student };
})();
if (typeof module !== 'undefined') module.exports = TeacherRules;
