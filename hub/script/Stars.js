/* Copied from mockups/lightkeeper/star-rules.js by hub/tools/make-star-list.js. Change it there. */
/* Cosmos star rules, for the website and the hub's teacher view. After changing this file run
   node hub/tools/make-star-list.js, which copies it to hub/script/Stars.js for Google.
   Works out each star's stage from a student's saved results. John, 22 Dec 2026: a low score ignites a star; one pass at 90%
   makes it a main-sequence star, which then fades after 1 day, 3 days, 1 week, 1 month and so on. Every mark and gap is in RULES
   below and nowhere else. What John decided and what Claude suggested: docs/decisions.md, "Lighting a star".

   A result: {id, t (ms), star:"S51", kind:"Star check"|"Exam question"|"Topic review"|"Lab check"|"Diagnostic test"|"Mixed practice"|"Teacher exam",
              part, got, of, auto (true = marked for the student), miss:[spec points with no right answer], stop} */
var CosmosStars = (function () {
  'use strict';
  var DAY = 86400000;
  var RULES = {
    light: { at6: 40, min: 25, max: 55, perGrade: 5 },   // % that ignites a star: at target grade 6, then per grade
    strong: 90,                          // % that makes a main-sequence star, the same for every target grade
    strongMin: 5,                        // from at least this many questions or marks
    review: 80,                          // % that restores a fading star: 4 out of 5
    gaps: [1, 3, 7, 30, 90, 180, 365],   // days until a main-sequence star fades; each passed review moves one along, a failed one goes back one.
                                         // Being late changes nothing (John): coming back after a month is still only the second time they've learnt it
    examLead: 21,                        // a star that would next fade after the exam fades this many days before it instead
    diagnostic: { each: 5, pass: 80 },   // a topic's diagnostic test: questions on each star, and the % that counts. Below that, or with fewer answers,
                                         // it changes nothing: it can light, raise or restore a star, never lower one
    reviewsADay: 3,                      // most fading stars Home offers in a day
    checksADay: 2,                       // Star or lab checks that count for one star in a day; reviews of a fading star always count
    judge: { star: 5, topic: 10, topicStars: 3, teacher: 10 },   // Shown as an early result until there are this many answers (questions or marks) on a star,
                                         // or on a topic across at least topicStars stars. One teacher-marked piece with this many marks on a topic judges it by itself
    good: { at6: 70, min: 55, max: 85, perGrade: 5 }     // only for comparing confidence with results, never for a stage
  };
  var DIAGNOSTIC = 'Diagnostic test';
  var EXAM_MARKS = 3;                  // exam-question marks needed on a star before they count
  var EXAM_WINDOW = 7 * DAY, FRESH = 14 * DAY;
  var STAGES = ['Nebula', 'Protostar', 'Igniting star', 'Main-sequence star'];
  var PLAIN = ['Not started', 'Started', 'Getting there', 'Strong'];

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function mark(m, target) { return clamp(m.at6 + m.perGrade * ((target || 6) - 6), m.min, m.max); }
  function lightMark(target) { return mark(RULES.light, target); }     // Igniting star
  function goodMark(target) { return mark(RULES.good, target); }
  function reaches(got, of, pct) { return 100 * got >= pct * of; }
  function passedDiagnostic(r) { return r.of >= RULES.diagnostic.each && reaches(r.got, r.of, RULES.diagnostic.pass); }
  function dayOf(t) { return Math.floor((t + 8 * 3600000) / DAY); }   // school days run on Malaysian time
  function dayStart(d) { return d * DAY - 8 * 3600000; }

  /** One star's history (any order) -> where it stands at time `now`. exam = the exam date in ms, if one is set. */
  function star(results, target, now, exam) {
    var P = lightMark(target), s = { lit: false, main: false, gap: 0, due: null, passed: null, reviewed: null, failed: false, tries: 0, last: null, passes: [] };
    var recentExam = [], seenPart = {}, checksOn = {};
    var list = (results || []).filter(function (r) { return r.of > 0 && (r.kind !== DIAGNOSTIC || passedDiagnostic(r)); }).sort(function (a, b) { return a.t - b.t; });

    function fading(t) { return s.main && (s.failed || t >= s.due); }
    function setDue(t) {
      s.failed = false; s.passed = dayOf(t);
      var day = s.passed + RULES.gaps[s.gap], last = exam ? dayOf(exam) - RULES.examLead : 0;
      if (exam && day > dayOf(exam) && last > s.passed) day = last;
      s.due = dayStart(day); s.passes.push({ t: t, days: day - s.passed });
    }
    function back(t) { s.failed = true; s.gap = Math.max(-1, s.gap - 1); s.due = Math.min(s.due, t); s.passes.push({ t: t, back: true }); }
    /** One piece of evidence. own = the student marked it: it can restore a fading star, but never light or raise one. True if it changed the star. */
    function count(t, got, of, own) {
      if (fading(t)) {
        if (reaches(got, of, RULES.review)) { s.gap = Math.min(RULES.gaps.length - 1, s.gap + 1); setDue(t); s.reviewed = s.passed; return true; }
        if (!s.failed) back(t);     // back one gap, once each time it fades
        return false;
      }
      if (own) return false;
      if (s.main) return false;                  // not fading yet: practice
      if (reaches(got, of, P)) s.lit = true;
      if (of >= RULES.strongMin && reaches(got, of, RULES.strong)) { s.lit = s.main = true; s.gap = 0; setDue(t); return true; }
      return false;
    }

    list.forEach(function (r) {
      s.tries++; s.last = r.t;
      if (r.kind === 'Exam question' || r.kind === 'Topic review') {
        if (r.kind === 'Exam question') {        // the same part again within 14 days is not fresh evidence
          if (seenPart[r.part] != null && r.t - seenPart[r.part] < FRESH) return;
          seenPart[r.part] = r.t;
        }
        if (!r.auto && !s.main) return;
        recentExam = recentExam.filter(function (x) { return r.t - x.t <= EXAM_WINDOW; });
        recentExam.push(r);
        var g = 0, o = 0;
        recentExam.forEach(function (x) { g += x.got; o += x.of; });
        // a few exam marks never make a main-sequence star fade: only a check or a teacher's exam does
        if (o >= EXAM_MARKS && (!s.main || fading(r.t) && reaches(g, o, RULES.review)) && count(r.t, g, o, !r.auto)) recentExam = [];
        return;
      }
      if (r.kind === 'Teacher exam') { if (r.of >= EXAM_MARKS) count(r.t, r.got, r.of); return; }
      if (r.kind === DIAGNOSTIC) { count(r.t, r.got, r.of); return; }     // taken once a topic, so it doesn't use up the day's checks
      if (!fading(r.t)) {                        // the daily limit is for checks, not for reviews of a fading star
        var d = dayOf(r.t);
        checksOn[d] = (checksOn[d] || 0) + 1;
        if (checksOn[d] > RULES.checksADay) return;     // practice
      }
      count(r.t, r.got, r.of);
    });

    var recent = list.slice(-3), g3 = 0, o3 = 0;
    recent.forEach(function (r) { g3 += r.got; o3 += r.of; });
    return {
      stage: !s.tries ? 0 : !s.lit ? 1 : s.main ? 3 : 2,
      fading: fading(now),
      due: s.due, gap: s.main ? RULES.gaps[Math.max(0, s.gap)] : null, passes: s.passes,     // for drawing: each pass and the gap it set {t, days}, and each failed review {t, back}
      reviewed: s.reviewed, tries: s.tries, last: s.last,
      failed: s.failed,
      full: !fading(now) && (checksOn[dayOf(now)] || 0) >= RULES.checksADay,     // today's checks are used up: another is practice
      pct: o3 ? Math.round(100 * g3 / o3) : null    // the last three results together, always the real score
    };
  }

  /** Lowest rating among a star's points (John: the star takes its weakest point); null if none rated. */
  function rating(points, ratings) {
    var v = points.map(function (p) { return ratings[p]; }).filter(function (x) { return x > 0; });
    return v.length ? Math.min.apply(null, v) : null;
  }

  /** 'over': rated 4 or 5 but results 10 points or more below a good score. 'under': rated 1 or 2 but at or above it. */
  function flag(level, state, target) {
    if (level == null || state.pct == null) return '';
    if (level >= 4 && state.pct <= goodMark(target) - 10) return 'over';
    if (level <= 2 && state.stage >= 2 && !state.failed && state.pct >= goodMark(target)) return 'under';
    return '';
  }

  /** Every star on a student's route. stars: [{id, pts, route}], results: all of the student's results. */
  function all(stars, results, ratings, target, now, exam) {
    var by = {}, out = {};
    results.forEach(function (r) { (by[r.star] = by[r.star] || []).push(r); });
    stars.forEach(function (s) {
      var st = star(by[s.id], target, now, exam);
      st.level = rating(s.pts, ratings);
      st.flag = flag(st.level, st, target);
      out[s.id] = st;
    });
    return out;
  }

  /** What to do next, best first. Follows the six next-step rules in docs/revision-activities-plan.md. */
  function nextSteps(stars, state, now) {
    var steps = [], used = {};
    function add(kind, s, why) { if (!used[s.id]) { used[s.id] = 1; steps.push({ kind: kind, star: s.id, why: why }); } }
    function pick(test, sort) { var l = stars.filter(function (s) { return !used[s.id] && !state[s.id].full && test(state[s.id], s); }); return sort ? l.sort(sort) : l; }
    function late(a, b) { return state[a.id].due - state[b.id].due; }
    var today = dayOf(now), done = stars.filter(function (s) { return state[s.id].reviewed === today; }).length;
    pick(function (x) { return x.fading; }, late).slice(0, Math.max(0, RULES.reviewsADay - done)).forEach(function (s) { add('review', s, state[s.id].failed ? 'missed' : 'due'); });
    pick(function (x) { return x.flag === 'over' || (x.level >= 4 && !x.tries); }, function (a, b) { return (state[b.id].tries ? 1 : 0) - (state[a.id].tries ? 1 : 0); })
      .slice(0, 1).forEach(function (s) { add('confirm', s, state[s.id].tries ? 'over' : 'untested'); });
    pick(function (x) { return x.stage === 1 && x.pct < 50; }).slice(0, 1).forEach(function (s) { add('learn', s, 'weak'); });
    pick(function (x) { return x.stage === 1; }, function (a, b) { return state[b.id].last - state[a.id].last; }).slice(0, 1).forEach(function (s) { add('check', s, 'started'); });
    pick(function (x) { return x.stage === 2; }, function (a, b) { return state[b.id].last - state[a.id].last; }).slice(0, 1).forEach(function (s) { add('check', s, 'raise'); });
    // carry on along the topic the student last worked on, else the first topic with anything left
    var lastT = null, lastAt = 0;
    stars.forEach(function (s) { if (state[s.id].last > lastAt) { lastAt = state[s.id].last; lastT = s.t; } });
    var fresh = pick(function (x) { return x.stage === 0; });
    var here = fresh.filter(function (s) { return s.t === lastT; });
    (here.length ? here : fresh).slice(0, 2).forEach(function (s) { add('check', s, 'new'); });
    pick(function (x) { return x.stage >= 2; }, function (a, b) { return (state[a.id].gap || 0) - (state[b.id].gap || 0); }).slice(0, 1).forEach(function (s) { add('exam', s, 'stretch'); });
    return steps;
  }

  return { DAY: DAY, DIAGNOSTIC: DIAGNOSTIC, passedDiagnostic: passedDiagnostic, STAGES: STAGES, PLAIN: PLAIN, lightMark: lightMark, reaches: reaches, RULES: RULES, dayOf: dayOf, star: star, rating: rating, flag: flag, all: all, nextSteps: nextSteps };
})();
if (typeof module !== 'undefined') module.exports = CosmosStars;
