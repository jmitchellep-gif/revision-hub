/* Cosmos star rules. One copy, used in two places: the Apps Script project (teacher view) and the student pages.
   Works out each star's stage from a student's saved results. Rules come from docs/revision-activities-plan.md
   ("Review timing" and "Evidence rules"). John, 22 Dec 2026: 40% lights a star (target grade 6), 70% is needed for the main sequence.

   A result: {id, t (ms), star:"S51", kind:"Star check"|"Exam question"|"Topic review"|"Lab check"|"Teacher exam",
              part, got, of, auto (true = marked for the student), miss:[spec points with no right answer], stop} */
var CosmosStars = (function () {
  'use strict';
  var DAY = 86400000;
  var GAPS = [1, 7, 14, 30, 60, 90];   // days until the next check, by ladder step; step 0 = rescue
  var EXAM_MARKS = 3;                  // exam-question marks needed on a star before they count
  var EXAM_WINDOW = 7 * DAY, FRESH = 14 * DAY;
  var STAGES = ['Nebula', 'Protostar', 'Igniting star', 'Main-sequence star'];
  var PLAIN = ['Not started', 'Started', 'Secure', 'Strong'];

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  /** Marks (%) for a target grade: 5% either side of grade 6 per grade. */
  function lightMark(target) { return clamp(40 + 5 * ((target || 6) - 6), 25, 55); }
  function strongMark(target) { return clamp(70 + 5 * ((target || 6) - 6), 55, 85); }
  function dayOf(t) { return Math.floor((t + 8 * 3600000) / DAY); }   // school days run on Malaysian time

  /** One star's history (any order) -> where it stands at time `now`. */
  function star(results, target, now) {
    var P = lightMark(target) / 100, STRONG = strongMark(target) / 100;
    var s = { step: -1, lit: false, main: false, due: null, tries: 0, last: null, failedAt: null, everLit: null };
    var window = [], seenPart = {}, checksOn = {};
    var list = (results || []).filter(function (r) { return r.of > 0; }).sort(function (a, b) { return a.t - b.t; });

    function pass(t, frac) {
      var strong = frac >= STRONG;
      if (!s.lit) { s.lit = true; s.everLit = t; s.step = s.failedAt != null && dayOf(s.failedAt) === dayOf(t) ? 0 : 1; }
      else if (s.failedAt != null) { s.step = dayOf(s.failedAt) === dayOf(t) ? 0 : 1; }
      else {
        var gap = GAPS[s.step] * DAY;
        if (t < s.due - 0.15 * gap) return;      // not due yet: practice, nothing changes
        if (strong) { s.main = true; s.step = Math.min(GAPS.length - 1, s.step + (frac === 1 && t > s.due && s.step > 0 ? 2 : 1)); }
        else s.step = Math.max(1, s.step);       // lit but not strong: the same gap again
      }
      s.failedAt = null;
      s.due = t + GAPS[s.step] * DAY;
    }
    function fail(t) { s.failedAt = t; if (s.lit) s.due = Math.min(s.due, t); }

    list.forEach(function (r) {
      var frac = r.got / r.of;
      s.tries++; s.last = r.t;
      if (r.kind === 'Exam question' || r.kind === 'Topic review') {
        if (r.kind === 'Exam question') {        // the same part again within 14 days is not fresh evidence
          if (seenPart[r.part] != null && r.t - seenPart[r.part] < FRESH) return;
          seenPart[r.part] = r.t;
        }
        if (!r.auto && !s.lit) return;           // self-marked work keeps a star lit; it never lights one
        window = window.filter(function (x) { return r.t - x.t <= EXAM_WINDOW; });
        window.push(r);
        var g = 0, o = 0;
        window.forEach(function (x) { g += x.got; o += x.of; });
        if (o >= EXAM_MARKS && g / o >= P) { pass(r.t, g / o); window = []; }
        return;
      }
      if (r.kind === 'Teacher exam') {
        if (r.of >= EXAM_MARKS) { if (frac >= P) pass(r.t, frac); else fail(r.t); }
        return;
      }
      // Star check or lab check: two a day count, the rest are practice
      var d = dayOf(r.t);
      checksOn[d] = (checksOn[d] || 0) + 1;
      if (checksOn[d] > 2) return;
      var whole = !(r.miss && r.miss.length) && !r.stop;
      if (frac >= P && whole) pass(r.t, frac); else fail(r.t);
    });

    var recent = list.slice(-3), g3 = 0, o3 = 0;
    recent.forEach(function (r) { g3 += r.got; o3 += r.of; });
    return {
      stage: !s.tries ? 0 : !s.lit ? 1 : s.main ? 3 : 2,
      fading: s.lit && (s.failedAt != null || now >= s.due),
      due: s.lit ? s.due : null, step: s.step, tries: s.tries, last: s.last,
      failed: s.failedAt != null,
      pct: o3 ? Math.round(100 * g3 / o3) : null    // the last three results together, always the real score
    };
  }

  /** Lowest rating among a star's points (John: the star takes its weakest point); null if none rated. */
  function rating(points, ratings) {
    var v = points.map(function (p) { return ratings[p]; }).filter(function (x) { return x > 0; });
    return v.length ? Math.min.apply(null, v) : null;
  }

  /** 'over': rated 4 or 5 but results 10 points or more below the main-sequence mark. 'under': rated 1 or 2 but at or above it. */
  function flag(level, state, target) {
    if (level == null || state.pct == null) return '';
    if (level >= 4 && state.pct <= strongMark(target) - 10) return 'over';
    if (level <= 2 && state.stage >= 2 && !state.failed && state.pct >= strongMark(target)) return 'under';
    return '';
  }

  /** Every star on a student's route. stars: [{id, pts, route}], results: all of the student's results. */
  function all(stars, results, ratings, target, now) {
    var by = {}, out = {};
    results.forEach(function (r) { (by[r.star] = by[r.star] || []).push(r); });
    stars.forEach(function (s) {
      var st = star(by[s.id], target, now);
      st.level = rating(s.pts, ratings);
      st.flag = flag(st.level, st, target);
      out[s.id] = st;
    });
    return out;
  }

  /** What to do next, best first. Follows the six next-step rules in docs/revision-activities-plan.md. */
  function nextSteps(stars, state, now, checksToday) {
    var steps = [], used = {};
    function add(kind, s, why) { if (!used[s.id]) { used[s.id] = 1; steps.push({ kind: kind, star: s.id, why: why }); } }
    function pick(test, sort) { var l = stars.filter(function (s) { return !used[s.id] && test(state[s.id], s); }); return sort ? l.sort(sort) : l; }
    function late(a, b) { return state[a.id].due - state[b.id].due; }
    if ((checksToday || 0) < 2) pick(function (x) { return x.fading; }, late).slice(0, 2).forEach(function (s) { add('review', s, state[s.id].failed ? 'missed' : 'due'); });
    pick(function (x) { return x.flag === 'over' || (x.level >= 4 && !x.tries); }, function (a, b) { return (state[b.id].tries ? 1 : 0) - (state[a.id].tries ? 1 : 0); })
      .slice(0, 1).forEach(function (s) { add('confirm', s, state[s.id].tries ? 'over' : 'untested'); });
    pick(function (x) { return x.stage === 1 && x.pct < 50; }).slice(0, 1).forEach(function (s) { add('learn', s, 'weak'); });
    pick(function (x) { return x.stage === 1; }, function (a, b) { return state[b.id].last - state[a.id].last; }).slice(0, 1).forEach(function (s) { add('check', s, 'started'); });
    // carry on along the topic the student last worked on, else the first topic with anything left
    var lastT = null, lastAt = 0;
    stars.forEach(function (s) { if (state[s.id].last > lastAt) { lastAt = state[s.id].last; lastT = s.t; } });
    var fresh = pick(function (x) { return x.stage === 0; });
    var here = fresh.filter(function (s) { return s.t === lastT; });
    (here.length ? here : fresh).slice(0, 2).forEach(function (s) { add('check', s, 'new'); });
    pick(function (x) { return x.stage >= 2; }, function (a, b) { return state[a.id].step - state[b.id].step; }).slice(0, 1).forEach(function (s) { add('exam', s, 'stretch'); });
    return steps;
  }

  return { DAY: DAY, STAGES: STAGES, PLAIN: PLAIN, lightMark: lightMark, strongMark: strongMark, dayOf: dayOf, star: star, rating: rating, flag: flag, all: all, nextSteps: nextSteps };
})();
if (typeof module !== 'undefined') module.exports = CosmosStars;
