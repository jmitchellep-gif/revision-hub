/* What the teacher view works out from a student's saved results. No page code here, so the hub can use the same file.
   Thresholds come from CosmosStars.RULES.judge. Why each thing is shown: docs/teacher-view.md
   A result: {star, t (ms), kind, got, of, auto, name}. kind "Teacher exam" = marked by a teacher; auto = marked by the website. */
var TeacherRules = (function () {
  'use strict';
  var DAY = 86400000, J = CosmosStars.RULES.judge;
  var BANDS = [40, 60, 80];              // red under 40, dark blue, light blue, green from 80 (starting guesses)
  var QUIET = 14, TRIES = 3, SLIP = 10, SURE = 4, SURE_UNDER = 50, OLD = 28;

  function sum(list) { var g = 0, o = 0; list.forEach(function (r) { g += r.got; o += r.of; }); return { got: g, of: o, pct: o ? Math.round(100 * g / o) : null }; }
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
    var need = isTopic ? J.topic : J.star, needStars = isTopic ? J.topicStars : 1, teacherNeed = isTopic ? J.teacher : J.star;
    var checked = results.filter(function (r) { return r.of > 0 && (r.auto || r.kind === 'Teacher exam'); }).sort(byTime);
    var out = { state: 'none', pct: null, answers: 0, need: need, teacher: null, since: null };
    if (!checked.length) return out;
    var exams = checked.filter(function (r) { return r.kind === 'Teacher exam'; });
    if (exams.length) {
      var t = exams[exams.length - 1].t, piece = sum(exams.filter(function (r) { return r.t === t; }));
      out.teacher = { t: t, name: exams[exams.length - 1].name, got: piece.got, of: piece.of, pct: piece.pct };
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
    stars.forEach(function (st) {
      var b = box(by[st.id] || [], false);
      b.lit = life[st.id].lit; b.stage = life[st.id].stage; b.level = life[st.id].level;
      b.tries = (by[st.id] || []).filter(function (r) { return r.auto && r.kind === 'Star check'; }).length;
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
    out.weak = stars.filter(function (x) { return taught.indexOf(x.t) >= 0 && out.stars[x.id].state === 'judged' && out.stars[x.id].pct < BANDS[1]; })
      .sort(function (a, b) { return out.stars[a.id].pct - out.stars[b.id].pct; });
    out.reason = reason(out, stars, taught, now);
    return out;
  }

  /** The one reason to check in with a student: the first that fits, worst first within it. */
  function reason(o, stars, taught, now) {
    if (!o.last) return { rank: 0, size: 999, kind: 'never', any: o.any };
    var days = Math.floor((now - o.last) / DAY);
    if (days >= QUIET) return { rank: 0, size: days, kind: 'quiet', t: o.last };
    var judged = taught.filter(function (t) { return o.topics[t].state === 'judged'; }), red = judged.filter(function (t) { return o.topics[t].pct < BANDS[0]; });
    if (red.length > 1 && red.length * 2 >= judged.length) return { rank: 1, size: red.length / judged.length, kind: 'red', n: red.length, of: judged.length };
    var stuck = stars.filter(function (x) { var b = o.stars[x.id]; return taught.indexOf(x.t) >= 0 && b.state === 'judged' && b.tries >= TRIES && b.pct < BANDS[0]; })
      .sort(function (a, b) { return o.stars[b.id].tries - o.stars[a.id].tries; })[0];
    if (stuck) return { rank: 2, size: o.stars[stuck.id].tries, kind: 'stuck', star: stuck, tries: o.stars[stuck.id].tries, topic: stuck.t };
    var slip = taught.filter(function (t) { var b = o.topics[t]; return b.state === 'judged' && b.from === 'website' && b.teacher && b.teacher.of >= J.teacher && b.teacher.pct - b.pct >= SLIP; })
      .sort(function (a, b) { return (o.topics[b].teacher.pct - o.topics[b].pct) - (o.topics[a].teacher.pct - o.topics[a].pct); })[0];
    if (slip) return { rank: 3, size: o.topics[slip].teacher.pct - o.topics[slip].pct, kind: 'slip', topic: slip, from: o.topics[slip].teacher.pct, to: o.topics[slip].pct };
    var sure = taught.filter(function (t) { var b = o.topics[t]; return b.state === 'judged' && b.conf >= SURE && b.pct < SURE_UNDER; })
      .sort(function (a, b) { return o.topics[a].pct - o.topics[b].pct; })[0];
    if (sure) return { rank: 4, size: 100 - o.topics[sure].pct, kind: 'sure', topic: sure, pct: o.topics[sure].pct };
    return null;
  }

  /** Students with a reason, most urgent first. One of each kind leads, so one kind of problem can't hide the rest. */
  function checkIn(list) {
    var used = {};
    return list.filter(function (s) { return s.reason; })
      .sort(function (a, b) { return a.reason.rank - b.reason.rank || b.reason.size - a.reason.size; })
      .map(function (s) { var k = s.reason.kind; used[k] = (used[k] || 0) + 1; return { s: s, turn: used[k] > 1 ? 1 : 0 }; })
      .sort(function (a, b) { return a.turn - b.turn; }).map(function (x) { return x.s; });
  }

  /** How many students are in the red on each key idea, out of those with enough answers. Worst first.
      common = at least half the class has enough answers, so it's fair to say what the class needs. */
  function ideas(list, stars) {
    return stars.map(function (x) {
      var seen = list.filter(function (s) { return s.stars[x.id].state === 'judged'; });
      return { star: x, red: seen.filter(function (s) { return s.stars[x.id].pct < BANDS[0]; }).length, seen: seen.length, common: seen.length * 2 >= list.length, avg: seen.length ? seen.reduce(function (a, s) { return a + s.stars[x.id].pct; }, 0) / seen.length : null };
    }).sort(function (a, b) { return b.red - a.red || (a.avg == null ? 999 : a.avg) - (b.avg == null ? 999 : b.avg); });
  }

  /** Lower = needs more help: how many topics are red, then the average of the judged ones. */
  function need(s, taught) {
    var b = taught.map(function (t) { return s.topics[t]; }).filter(function (x) { return x && x.state === 'judged'; });
    if (!b.length) return -1000;
    return b.reduce(function (a, x) { return a + x.pct; }, 0) / b.length - 100 * b.filter(function (x) { return x.pct < BANDS[0]; }).length;
  }
  /** Rated 4 or 5, scoring under 50%. */
  function sure(level, b) { return level >= SURE && b.state === 'judged' && b.pct < SURE_UNDER; }
  return { BANDS: BANDS, sure: sure, band: band, box: box, student: student, checkIn: checkIn, ideas: ideas, need: need };
})();
if (typeof module !== 'undefined') module.exports = TeacherRules;
