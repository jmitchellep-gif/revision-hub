/* Copied from mockups/lightkeeper/star-rules.js by hub/tools/make-star-list.js. Change it there. */
/* Cosmos star rules, for the website and the hub's teacher view. After changing this file run
   node hub/tools/make-star-list.js, which copies it to hub/script/Stars.js for Google.
   Works out each star's stage from a student's saved results. John, 23 Dec 2026: one scale for checks, simulation quizzes and the
   diagnostic test. Out of 10: 0 is a nebula, 1 to 4 a protostar, 5 to 8 igniting, 9 or 10 main-sequence the same for every
   target grade. John, 24 Dec: a star's check is the ten-question test at the
   end of its simulation, and each test covers one star. A star whose simulation has no test of its own has a check of ten questions by itself. A quick check, five
   questions, is for afterwards: it brings back a star that has faded, and on a later day than the check all five right makes a star
   main-sequence. Quick checks open once the star has reached RULES.open on its check; until then it takes the check again (John, 24 Dec; the figure of 5 out of 10 and
   the later day are ours). On the diagnostic test all three questions right does it straight away, and anything less leaves the star as it was (John, 24 Dec); exam marks and teachers' exams can ignite a star but no more (ours). A main-sequence star then fades
   after 1 day, 3 days, 1 week, 1 month and so on. Every mark and gap is in RULES below and nowhere else. What John decided and what Claude suggested: docs/decisions.md, "Lighting a star".

   A result: {id, t (ms), star:"S51", kind:"Star check"|"Exam question"|"Topic review"|"Lab check"|"Diagnostic test"|"Mixed practice"|"Teacher exam",
              part, got, of, auto (true = marked for the student), miss:[spec points with no right answer], stop} */
var CosmosStars = (function () {
  'use strict';
  var DAY = 86400000;
  var RULES = {
    light: 50,                           // % that ignites a star. Below it, anything right makes a protostar and nothing right leaves a nebula
    strong: 90,                          // % on a check that makes a main-sequence star, the same for every target grade
    check: 10, quick: 5,                 // questions in a star's check, in its simulation or by itself, and in a quick check afterwards (John, 24 Dec)
    open: 50,                            // % on its check that opens quick checks on a star (John, 24 Dec: "a threshold"; the figure is ours)
    up: true,                            // all right on a quick check, on a later day than the last check, makes a main-sequence star
    strongBy: ['Diagnostic test'],       // what else can make a main-sequence star at the strong mark, besides a check. Exam marks and teachers' exams are left out (ours)
    strongMin: 5,                        // from at least this many questions or marks (the diagnostic test has its own number, below)
    settle: { from: 7, over: 6 },        // a star the diagnostic test makes main-sequence wasn't just learnt, so its first review is at least a week later (John, 24 Dec) and the next a
                                         // month after that. They come 7 to 12 days later, by the star's number, so a whole topic never fades at once (ours). Up to 18 stars numbered in a row make at most 3 a day
    review: 80,                          // % that restores a fading star: 4 out of 5
    gaps: [1, 3, 7, 30, 90, 180, 365],   // days until a main-sequence star fades; each passed review moves one along, a failed one goes back one.
                                         // Being late changes nothing (John): coming back after a month is still only the second time they've learnt it
    graded: 30,                          // marks: the shortest exam, paper or test that gets an estimated grade and counts in the average exam grade (John, 23 Dec)
    paper: { mins: 120, marks: 110 },    // the rate for our own timed papers and tests, from the real Paper 1P (John, 24 Dec)
    examLead: 21,                        // a star that would next fade after the exam fades this many days before it instead
    diagnostic: { each: 3 },             // a topic's diagnostic test: questions on each star. All of them right makes a main-sequence star, or restores a fading one.
                                         // Any wrong changes nothing: the star is offered as one to learn next (John, 24 Dec: 80 questions on Forces was "a lot")
    mix: {                               // how many of 10 questions are recall, apply and stretch (levels 1, 2 and 3), and the target grade each mix starts from
      easier: { from: 1, of10: [5, 4, 1] }, middle: { from: 5, of10: [3, 5, 2] }, harder: { from: 8, of10: [1, 5, 4] }
    },
    reviewsADay: 3,                      // most fading stars Home offers in a day
    checksADay: 2,                       // checks that count for one star in a day; reviews of a fading star and checks in a simulation always count
    judge: { star: 5, topic: 10, topicStars: 3, teacher: 10 },   // Shown as an early result until there are this many answers (questions or marks) on a star,
                                         // or on a topic across at least topicStars stars. One teacher-marked piece with this many marks on a topic judges it by itself
    good: { at6: 70, min: 55, max: 85, perGrade: 5 }     // only for comparing confidence with results, never for a stage
  };
  var DIAGNOSTIC = 'Diagnostic test';
  var CHECKS = ['Star check', 'Lab check', DIAGNOSTIC, 'Mixed practice'];     // work whose score moves the question mix
  var EXAM_MARKS = 3;                  // exam-question marks needed on a star before they count
  var EXAM_WINDOW = 7 * DAY, FRESH = 14 * DAY;
  var STAGES = ['Nebula', 'Protostar', 'Igniting star', 'Main-sequence star'];
  var PLAIN = ['Not started', 'Started', 'Getting there', 'Strong'];

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function mark(m, target) { return clamp(m.at6 + m.perGrade * ((target || 6) - 6), m.min, m.max); }
  /** The stage in words. With the story off, a star that has been tried with nothing right, or asked about in a diagnostic test, is Started, not Not started. */
  function word(x, story) { return story ? STAGES[x.stage] : PLAIN[x.stage || (x.tries || x.tested ? 1 : 0)]; }
  function lightMark() { return RULES.light; }     // Igniting star
  function goodMark(target) { return mark(RULES.good, target); }
  function reaches(got, of, pct) { return 100 * got >= pct * of; }
  /** Was every question on this star right in the diagnostic test? */
  function passedDiagnostic(r) { return r.of >= RULES.diagnostic.each && r.got === r.of; }
  function dayOf(t) { return Math.floor((t + 8 * 3600000) / DAY); }   // school days run on Malaysian time
  function dayStart(d) { return d * DAY - 8 * 3600000; }

  /** A star's check: ten questions, by itself or in its simulation. A shorter simulation row is a star's own share of one, saved before 24 Dec. */
  function labTest(r) { return r.kind === 'Lab check' && r.of >= RULES.check; }
  function quickOne(r) { return (r.kind === 'Star check' || r.kind === 'Mixed practice') && r.of < RULES.check; }
  function isCheck(r) { return labTest(r) || r.kind === 'Star check' && r.of >= RULES.check; }

  /** From a test done with the notes open, or long-answer practice, marked by the student after seeing a perfect answer (29 Dec)? Its marks count nowhere but in the lists of work: not on stars, percentages or lost marks (26 Dec). */
  function noted(r) { return !!r.notes || r.kind === 'Long answer' || r.kind === 'Topic review' && /^Paper TEST-\S*-notes /.test((r.part || '') + ' '); }
  /** The student site keeps each exam part of a paper or topic review as its own row, with the time it was sat (sat). For the stars they are one piece of
      evidence again, as in the hub, which has one row for the marks the website gave (auto) and one for those the student gave. */
  function sittings(rows) {
    var by = {}, out = [];
    rows.forEach(function (r) {
      if (!r.sat || r.kind !== 'Exam question') { out.push(r); return; }
      var k = r.sat + (r.auto ? 'a' : 's'), x = by[k];
      if (x) { x.got += r.got; x.of += r.of; } else out.push(by[k] = { star: r.star, kind: 'Topic review', t: r.t, got: r.got, of: r.of, auto: r.auto });
    });
    return out;
  }
  /** One star's history (any order) -> where it stands at time `now`. exam = the exam date in ms, if one is set. */
  function star(results, target, now, exam) {
    var s = { lit: false, checked: false, open: false, at: 0, main: false, gap: 0, due: null, passed: null, reviewed: null, failed: false, any: false, tries: 0, last: null, passes: [] };
    var recentExam = [], seenPart = {}, checksOn = {}, id = ((results || [])[0] || {}).star;
    var list = sittings(results || []).filter(function (r) { var on = r.of > 0 && !noted(r) && (r.kind !== DIAGNOSTIC || passedDiagnostic(r)); if (on && r.got > 0) s.any = true; return on; }).sort(function (a, b) { return a.t - b.t; });

    function fading(t) { return s.main && (s.failed || t >= s.due); }
    function setDue(t, days) {
      s.failed = false; s.passed = dayOf(t);
      var day = s.passed + (days || RULES.gaps[s.gap]), last = exam ? dayOf(exam) - RULES.examLead : 0;
      if (exam && day > dayOf(exam) && last > s.passed) day = last;
      s.due = dayStart(day); s.passes.push({ t: t, days: day - s.passed });
    }
    function back(t) { s.failed = true; s.gap = Math.max(-1, s.gap - 1); s.due = Math.min(s.due, t); s.passes.push({ t: t, back: true }); }
    /** May a quick check make the star main-sequence at time t? It has reached the threshold on its check, and the last check wasn't on this day. */
    function rise(t) { return RULES.up && s.open && !s.main && dayOf(t) > s.at; }
    function fullOn(t) { return !fading(t) && (checksOn[dayOf(t)] || 0) >= RULES.checksADay; }
    /** One piece of evidence. own = the student marked it: it can restore a fading star, but never light or raise one. True if it changed the star. */
    function count(t, got, of, own, kind) {
      if (fading(t)) {
        if (reaches(got, of, RULES.review)) { s.gap = Math.min(RULES.gaps.length - 1, s.gap + 1); setDue(t); s.reviewed = s.passed; return true; }
        if (!s.failed) back(t);     // back one gap, once each time it fades
        return false;
      }
      if (own) return false;
      if (s.main) return false;                  // not fading yet: practice
      if (quickOne({ kind: kind, of: of }) && s.checked) {
        if (!rise(t) || got < of || of < RULES.quick) return false;
        s.lit = s.main = true; s.gap = 0; setDue(t); return true;
      }
      if (isCheck({ kind: kind, of: of })) { s.checked = true; if (reaches(got, of, RULES.open)) s.open = true; s.at = dayOf(t); }
      if (reaches(got, of, RULES.light)) s.lit = true;
      if (reaches(got, of, RULES.strong) && (isCheck({ kind: kind, of: of }) || RULES.strongBy.indexOf(kind) >= 0 && (kind === DIAGNOSTIC || of >= RULES.strongMin))) {
        var test = kind === DIAGNOSTIC; s.lit = s.main = true; s.gap = test ? RULES.gaps.indexOf(RULES.settle.from) : 0; setDue(t, test && RULES.settle.from + (parseInt(String(id).slice(1), 10) || 0) % RULES.settle.over); return true;
      }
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
        if (o >= EXAM_MARKS && (!s.main || fading(r.t) && reaches(g, o, RULES.review)) && count(r.t, g, o, !r.auto, r.kind)) recentExam = [];
        return;
      }
      if (r.kind === 'Teacher exam') { if (r.of >= EXAM_MARKS) count(r.t, r.got, r.of, false, r.kind); return; }
      if (r.kind === DIAGNOSTIC) {               // taken once a topic, so it doesn't use up the day's checks
        count(r.t, r.got, r.of, false, r.kind);
        return;
      }
      if (!fading(r.t) && !labTest(r)) {         // the daily limit isn't for reviews of a fading star or checks in a simulation
        var d = dayOf(r.t);
        checksOn[d] = (checksOn[d] || 0) + 1;
        if (checksOn[d] > RULES.checksADay) return;     // practice
      }
      count(r.t, r.got, r.of, false, r.kind);
    });

    var recent = list.slice(-3), g3 = 0, o3 = 0;
    recent.forEach(function (r) { g3 += r.got; o3 += r.of; });
    return {
      checked: s.checked,                                // has had its check
      open: s.open,                                      // has reached the threshold on its check, so quick checks are open
      quick: fading(now) || rise(now) && !fullOn(now),   // a quick check would count now
      wait: s.open && !s.main && !(rise(now) && !fullOn(now)),     // passed the threshold today, or used up today's checks: the next step on it is tomorrow's
      stage: s.main ? 3 : s.lit ? 2 : s.any ? 1 : 0,     // nothing right yet: still a nebula, however many tries
      fading: fading(now),
      due: s.due, gap: s.main ? RULES.gaps[Math.max(0, s.gap)] : null, passes: s.passes,     // for drawing: each pass and the gap it set {t, days}, and each failed review {t, back}
      tested: (results || []).some(function (r) { return r.kind === DIAGNOSTIC && r.of > 0; }),     // asked about in a diagnostic test, whatever the score
      reviewed: s.reviewed, tries: s.tries, last: s.last,
      failed: s.failed,
      full: fullOn(now),     // today's checks are used up: another is practice
      pct: o3 ? Math.round(100 * g3 / o3) : null    // the last three results together, always the real score
    };
  }

  /** How hard a star's next questions should be: 'easier', 'middle' or 'harder'. It starts from the target grade (none set = middle), moves one
      step harder after each main-sequence score on this star and one easier after each score below half. results: this star's, any order.
      Nothing is stored: it is worked out from the saved results each time. */
  function mix(results, target) {
    var names = ['easier', 'middle', 'harder'], at = names.filter(function (n) { return RULES.mix[n].from <= (target || 6); }).length - 1;
    (results || []).filter(function (r) { return r.of > 0 && CHECKS.indexOf(r.kind) >= 0; }).sort(function (a, b) { return a.t - b.t; }).forEach(function (r) {
      if (r.of >= RULES.strongMin && reaches(r.got, r.of, RULES.strong)) at = Math.min(names.length - 1, at + 1);
      else if (!reaches(r.got, r.of, RULES.light)) at = Math.max(0, at - 1);
    });
    return names[at];
  }
  /** That mix as numbers of questions [recall, apply, stretch] adding up to n. Leftover places go to the biggest remainder, easier first in a tie. */
  function mixOf(name, n) {
    var want = RULES.mix[name].of10.map(function (x) { return x * n / 10; }), out = want.map(Math.floor), left = n - out[0] - out[1] - out[2];
    [0, 1, 2].sort(function (a, b) { return (want[b] - out[b]) - (want[a] - out[a]) || a - b; }).slice(0, left).forEach(function (i) { out[i]++; });
    return out;
  }
  /** Stretch questions answered and right, from the question ids saved with each result. A question met twice counts once, by its latest answer.
      list: the stretch question ids on each star, COSMOS_STRETCH in stretch-questions.js. */
  function stretch(results, list) {
    var last = {}, got = 0, of = 0;
    (results || []).slice().sort(function (a, b) { return a.t - b.t; }).forEach(function (r) {
      (r.asked || []).forEach(function (a) { var q = String(a[0]).split('#')[0]; if (((list || {})[r.star] || []).indexOf(q) >= 0) last[q] = a[1] ? 1 : 0; });
    });
    Object.keys(last).forEach(function (q) { of++; got += last[q]; });
    return { got: got, of: of };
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
    function pick(test, sort) { var l = stars.filter(function (s) { return !used[s.id] && !state[s.id].full && !(state[s.id].wait && state[s.id].stage) && test(state[s.id], s); }); return sort ? l.sort(sort) : l; }
    function late(a, b) { return state[a.id].due - state[b.id].due; }
    var today = dayOf(now), done = stars.filter(function (s) { return state[s.id].reviewed === today; }).length;
    pick(function (x) { return x.fading; }, late).slice(0, Math.max(0, RULES.reviewsADay - done)).forEach(function (s) { add('review', s, state[s.id].failed ? 'missed' : 'due'); });
    pick(function (x) { return x.flag === 'over' || (x.level >= 4 && !x.tries); }, function (a, b) { return (state[b.id].tries ? 1 : 0) - (state[a.id].tries ? 1 : 0); })
      .slice(0, 1).forEach(function (s) { add('confirm', s, state[s.id].tries ? 'over' : 'untested'); });
    pick(function (x) { return x.stage < 2 && x.tries && x.pct < 50; }).slice(0, 1).forEach(function (s) { add('learn', s, 'weak'); });
    pick(function (x) { return x.stage < 2 && x.tries; }, function (a, b) { return state[b.id].last - state[a.id].last; }).slice(0, 1).forEach(function (s) { add('check', s, 'started'); });
    pick(function (x) { return x.stage === 2; }, function (a, b) { return state[b.id].last - state[a.id].last; }).slice(0, 1).forEach(function (s) { add('check', s, 'raise'); });
    // carry on along the topic the student last worked on, else the first topic with anything left
    var lastT = null, lastAt = 0;
    stars.forEach(function (s) { if (state[s.id].last > lastAt) { lastAt = state[s.id].last; lastT = s.t; } });
    var fresh = pick(function (x) { return x.stage < 2 && !x.tries; });
    var here = fresh.filter(function (s) { return s.t === lastT; });
    (here.length ? here : fresh).slice(0, 2).forEach(function (s) { add('check', s, 'new'); });
    pick(function (x) { return x.stage >= 2; }, function (a, b) { return (state[a.id].gap || 0) - (state[b.id].gap || 0); }).slice(0, 1).forEach(function (s) { add('exam', s, 'stretch'); });
    return steps;
  }

  /** Exam results a student added themselves (John, 28 Dec): which count in the average exam grade? list: [{id, day: "2026-12-20", got, of, full, by, gone}]; exams: the teacher's own, [{t, got, of}].
      -> {id: ''} if it counts, or why not: 'teacher' (the teacher has it too: the same marks and total within 7 days), 'untimed' (one they marked themselves, not timed or with notes; one marked at school is taken as both) or 'short' (under RULES.graded marks).
      One teacher's exam stands for one added result only: one marked at school first, then the nearest in time. */
  function added(list, exams) {
    var out = {}, used = {}, pairs = [];
    list = list.filter(function (a) { return !a.gone; });
    list.forEach(function (a) {
      out[a.id] = a.by !== 'school' && !a.full ? 'untimed' : a.of < RULES.graded ? 'short' : '';
      var d = a.day.split('-'), t = new Date(d[0], d[1] - 1, d[2], 12).getTime();
      exams.forEach(function (e, i) { var far = Math.abs(e.t - t); if (Number(e.of) === Number(a.of) && Number(e.got) === Number(a.got) && far <= 7 * DAY) pairs.push({ a: a.id, e: i, own: a.by === 'school' ? 0 : 1, far: far }); });
    });
    var done = {}; pairs.sort(function (x, y) { return x.own - y.own || x.far - y.far; }).forEach(function (p) { if (done[p.a] || used[p.e]) return; done[p.a] = used[p.e] = true; out[p.a] = 'teacher'; });
    return out;
  }

  return { added: added, DAY: DAY, DIAGNOSTIC: DIAGNOSTIC, noted: noted, passedDiagnostic: passedDiagnostic, labTest: labTest, isCheck: isCheck, STAGES: STAGES, PLAIN: PLAIN, word: word, lightMark: lightMark, reaches: reaches, mix: mix, mixOf: mixOf, stretch: stretch, RULES: RULES, dayOf: dayOf, star: star, rating: rating, flag: flag, all: all, nextSteps: nextSteps };
})();
if (typeof module !== 'undefined') module.exports = CosmosStars;
