/* How a daily session is chosen: the revision plan rules John agreed on 26 Dec 2026 (docs/plans/revision-plan-rules.md, where they are numbered).
   Everything is worked out again from the saved results each time, so work done, a low score or a missed day changes what comes next.
   The figures are ours and are written down only here; How it works (how.js) reads them. plan.js asks build() for every session that isn't for a school test (test-plan.js). */
window.PlanRules = (function () {
  'use strict';
  var S = Stu, K = Plan.kit, DAY = 86400000;
  var R = {
    pass: 5,          // out of 10 on its check: enough to move on (rule 1)
    marks: 5,         // marks of exam questions tried before an idea counts as covered
    halves: 2,        // each topic's ideas are taken in this many rounds, most exam marks first (rule 3)
    little: 90, quarters: 4,      // minutes of physics a week below which there are this many rounds instead (rule 13)
    lower: 5,         // target grades up to this one follow the three groups of idea-groups.js instead (rule 14)
    well: 8, wellBack: 2, open3: 3,     // rule 14: a group 1 idea comes back until this score out of 10, no sooner than so many days later, and before anything new once so many are waiting, or before a second-group idea if any is
    lateKeep: 2, setSmall: 10,          // rule 14: in the last weeks, so many group 1 ideas come before the mixed questions, which can then be this many marks
    low: 2, park: 7,  // low checks in a row, and the days the idea is then left alone (rule 2)
    share: 0.25,      // of the time, on reviews (rule 4)
    real: 1.3,        // a session takes about this many times the minutes its saved results stand for: reading, breaks and marking
    again: 3,         // days before an idea that isn't strong yet is reviewed. It doubles after each review
    examTest: 0.25,   // of the time before a school test, on exam questions (rule 8, test-plan.js)
    last: 28,         // days before the exam when mixed exam questions take over (rule 6)
    paper: 30, paperEvery: 7,     // marks in the timed paper of those weeks, and the days between two
    set: 15,          // marks in a set of mixed exam questions
    core: 180         // minutes of revision from one core skill to the next (rule 7)
  };
  function sum(l) { return l.reduce(function (n, x) { return n + x.m; }, 0); }
  function ago(t) { return t ? (Date.now() - t) / DAY : 999; }

  /* ---- each key idea: these two are looked up one idea at a time, so that a list can take their place ---- */
  var rounds = null, cut = 0;
  /** The student's three groups of key ideas, if their target grade is 5 or below: 1 to know very well, 2 worth a go, 3 to leave until last. */
  function groups() { return S.mine.target && S.mine.target <= R.lower && window.STUDENT_IDEA_GROUPS && STUDENT_IDEA_GROUPS[LK_ROUTE] || null; }
  /** Is there very little time for physics each week? No if they haven't said. */
  function little() { var m = K.weekly(); return m > 0 && m < R.little; }
  /** The round an idea belongs to: its group above, or 1 for the half (with little time, the quarter) of its topic with most exam marks, then 2 and so on. */
  function group(s) {
    var g = groups(), n = little() ? R.quarters : R.halves; if (g) return g[s] || 2;
    if (!rounds || cut !== n) { cut = n; rounds = {}; Object.keys(S.TOPICS).forEach(function (t) { var l = S.starsOf(+t).slice().sort(function (a, b) { return K.marksOn(b.id) - K.marksOn(a.id); }); l.forEach(function (x, i) { rounds[x.id] = 1 + Math.floor(i * n / l.length); }); }); }
    return rounds[s];
  }
  /** The score out of 10 to move on at. */
  function pass() { return R.pass; }

  function isExam(r) { return r.kind === 'Exam question' || r.kind === 'Topic review'; }
  function isCheck(r) { return /^((Star|Lab) check|Mixed practice)$/.test(r.kind); }
  /** What the saved results say about every key idea. */
  function look() {
    var L = S.life(), out = {}, no = taught();
    S.STARS.forEach(function (x) {
      var s = x.id, l = S.onStar(s), ex = l.filter(isExam), ch = l.filter(isCheck), big = ch.filter(function (r) { return r.of >= S.RULES.check; }), parts = {}, low = 0, tried = 0, got = 0, used = 0, i, best = Math.max.apply(null, [0].concat(big.map(function (r) { return 10 * r.got / r.of; })));
      for (i = big.length - 1; i >= 0 && 10 * big[i].got < pass(s) * big[i].of; i--) low++;
      ex.forEach(function (r, i) { tried += r.of; got += r.got; var k = r.kind === 'Exam question' && r.part || r.kind + r.t + i; if (!parts[k]) { parts[k] = 1; used += r.of; } });
      var y = out[s] = { s: s, t: x.t, L: L[s], ok: L[s].stage === 3 || L[s].stage === 2 && (!big.length || best >= pass(s)), strong: L[s].stage === 3 && !L[s].fading, due: L[s].fading, tried: tried, left: Math.max(0, K.marksOn(s) - used), ex: tried ? got / tried : null,
        last: l.length ? l[l.length - 1].t : 0, checked: ch.length ? ch[ch.length - 1].t : 0, low: low, quicks: ch.filter(function (r) { return r.of < S.RULES.check; }).length, met: !!(l.length || S.mine.learned[s]) };
      var quick = ch.filter(function (r) { return r.of < S.RULES.check; }).pop(), full = big[big.length - 1];
      y.well = y.strong || [quick, full].some(function (r) { return r && 10 * r.got >= R.well * r.of; });
      y.latest = ch.length > 0 && 10 * ch[ch.length - 1].got >= R.well * ch[ch.length - 1].of;
      y.covered = y.ok && tried >= Math.min(R.marks, K.marksOn(s)); y.taught = y.met || no.indexOf(s) < 0;
    });
    return out;
  }
  function values(X) { return S.STARS.map(function (x) { return X[x.id]; }); }
  /** Key ideas not covered in school yet, which wait (rule 9). None if the student hasn't said what they have covered. */
  function taught() { var c = window.StudentSchool && StudentSchool.covered(); return c && c.topics.length ? c.not : []; }

  /* ---- the time ---- */
  /** Days to the next physics paper of the student's own exams, or null if they haven't said when those are or the dates aren't out (rules 10 and 11). */
  function daysLeft() {
    var a = K.iso(K.midnight()), p = S.examPapers().filter(function (e) { return /P$/.test(e.id) && e.date >= a; })[0]; return p ? Math.round((K.fromIso(p.date) - K.midnight()) / DAY) : null;
  }
  /** Minutes of revision the saved work stands for, since a time and on topic t (0 or nothing for all of them): all of it, the part that was reviews and the part that was exam questions. */
  function spent(from, t) {
    var all = 0, rev = 0, exam = 0, had = {};
    S.STARS.forEach(function (x) { if (t && x.t !== t) return; S.onStar(x.id).forEach(function (r) { if (r.kind === 'Teacher exam') return; var m = isExam(r) ? r.of * K.perMark() : r.of, again = isCheck(r) && had[x.id]; if (isCheck(r) && 10 * r.got >= pass(x.id) * r.of) had[x.id] = 1; if (r.t < from) return; all += m; if (isExam(r)) exam += m; if (again) rev += m; }); });
    Object.keys(S.mine.learned).forEach(function (s) { if (S.by[s] && (!t || S.by[s].t === t) && S.mine.learned[s] >= from) all += S.learnMins(s); });
    return { all: all, rev: rev, exam: exam };
  }
  function cores() { return window.Dash ? [].concat.apply([], Object.keys(Dash.CORE).map(function (k) { return Dash.skillChecks(k); })) : []; }
  /** Is a core skill due: three hours of revision since the last one, however long each session is? */
  function coreDue() { return spent(cores().reduce(function (t, r) { return Math.max(t, r.t); }, 0)).all >= R.core; }

  /* ---- a session ---- */
  function name(l) { return l.length > 1 ? l.length + ' key ideas' : S.name(l[0]); }
  /** A set of mixed exam questions, or a timed paper, on the ideas the student has met. A new one every day. */
  function test(t, marks, X, timed) {
    var l = values(X).filter(function (x) { return !t || x.t === t; }), on = l.filter(function (x) { return x.met && x.left >= 2; }), ts = {}; if (on.length < 4) return null;
    on.forEach(function (x) { ts[x.t] = 1; }); var not = values(X).filter(function (x) { return !x.met; }).map(function (x) { return x.s; }), url = window.StudentExams && StudentExams.testUrl(Object.keys(ts), marks, !timed, { not: not }); if (!url) return null;
    url = url.replace('&school=1', '').replace('#paper', '&s=d' + K.iso(K.midnight()).replace(/-/g, '') + (timed ? 't' : '') + '#paper');
    var low = on.sort(function (a, b) { return a.tried - b.tried; })[0].t;
    return timed ? { k: 'paper', t: t || low, m: S.paperMins(marks) + 10, title: 'Timed test', name: marks + ' marks', why: S.paperMins(marks) + ' minutes, then marking', href: url, key: 'paper' }
      : { k: 'set', t: t || low, m: Math.ceil(marks * K.perMark()), title: 'Mixed exam questions', name: 'Mixed exam questions', why: 'About ' + marks + ' marks', href: url, key: 'set', ids: on.slice(0, Math.floor(marks / 2)).map(function (x) { return x.s; }) };
  }
  function lastPaper() { var at = 0; S.sittings().concat([].concat.apply([], Object.keys(S.TOPICS).map(function (t) { return S.papers(+t).map(function (p) { return p.last; }).filter(Boolean); }))).forEach(function (p) { if (p.of >= R.paper) at = Math.max(at, p.t); }); return at; }

  function lastSet() { return S.sittings().reduce(function (t, p) { return Math.max(t, p.t); }, 0); }

  /** Today's steps for len minutes: on topic t, or on every topic for 0. */
  function build(len, t) {
    var seq = pick(len, t, false); return seq.length > 1 ? seq : pick(len, t, true);     // with nothing left to do on what school has covered, new ideas are better than an empty session
  }
  function pick(len, t, any) {
    var X = look(), key = groups(), all = values(X), L = S.life(), left = daysLeft(), late = left != null && left <= R.last, end = len < 30 ? 0 : 3, room = len - end, seq = [], used = {}, since = 0, breaks = len < 60 ? 0 : 1 + Math.floor((len - 60) / 40), at = {}, now = {};
    all.forEach(function (x, i) { at[x.s] = i; if (S.onStar(x.s).some(function (r) { return r.kind === 'Exam question' && r.t >= +K.midnight(); })) now[x.s] = 1; });
    function here(x) { return (!t || x.t === t) && !S.resting(x.s); }
    function first1(x) { return key[x.s] === 1; }
    function put(x) { seq.push(x); room -= x.m; since += x.m; (x.run && x.run.stars || [x.star]).forEach(function (s) { if (s) used[s] = 1; }); }
    function rest() { if (breaks && since >= 25 && room >= 15) { seq.push({ k: 'rest', m: 5, name: '', title: 'Break' }); room -= 5; since = 0; breaks--; } }

    /* what comes first whatever its round: a lesson or quiz left half way, a key idea the student lost marks on for not knowing it, and where a chosen topic's diagnostic test says to start */
    var held = Run.held(true), lost = K.lost(t), first = [held && /^(learn|check)$/.test(held.type) && held.star, lost && lost.know && lost.star, t && S.start(t)].filter(Boolean), weak = {};
    S.mine.weak.forEach(function (w) { weak[w.star] = weak[w.star] || w; });
    function before(s) { var i = first.indexOf(s); return i < 0 ? 9 : i; }
    var fresh = all.filter(function (x) { return here(x) && !x.ok && (any || x.taught) && !(L[x.s].wait && L[x.s].stage) && !(x.low >= R.low && ago(x.checked) < R.park); })
      .sort(function (a, b) { return before(a.s) - before(b.s) || group(a.s) - group(b.s) || at[a.s] - at[b.s]; });
    var owed = all.filter(function (x) { return here(x) && x.ok && !x.covered && !now[x.s]; }).sort(function (a, b) { return a.last - b.last; });
    var poor = all.filter(function (x) { return here(x) && x.covered && x.left >= 4 && !now[x.s]; }).sort(function (a, b) { return a.ex - b.ex; });
    /* due first, then passed but not strong yet; the ones worth most marks first */
    var revs = all.filter(function (x) { return here(x) && x.ok && (x.due || !x.strong && L[x.s].quick && ago(x.checked) >= R.again * Math.pow(2, Math.max(0, x.quicks - 1))); }).sort(function (a, b) { return (key ? first1(b) - first1(a) : 0) || b.due - a.due || K.marksOn(b.s) - K.marksOn(a.s); });
    /* rule 14: ideas to know very well that aren't yet, longest ago first */
    var long = len >= 30, again = !key ? [] : all.filter(function (x) { return here(x) && x.ok && !(long ? x.latest : x.well) && first1(x) && ago(x.last) >= R.wellBack; }).sort(function (a, b) { return a.last - b.last; });
    var budget = Math.max(1, Math.round(R.share * len / S.RULES.quick)), given = 0;

    function review(n) {
      var l = revs.filter(function (x) { return !used[x.s]; }).slice(0, Math.min(n, 3, Math.floor(room / S.RULES.quick))); if (!l.length) return false; rest(); l = l.slice(0, Math.floor(room / S.RULES.quick)); if (!l.length) return false;
      var ids = l.map(function (x) { return x.s; }), one = ids.length === 1; given += ids.length;
      put(one ? K.item(S.task(l[0].due ? 'review' : 'check', ids[0])) : K.item({ kind: 'mixed', title: 'Review ' + name(ids), name: name(ids), m: S.RULES.quick * ids.length, why: ids.map(S.name).join(', '), run: { type: 'mixed', stars: ids } })); return true;
    }
    function some(n) { n = Math.min(n, budget - given); return n > 0 && review(n); }
    /** Exam questions on one key idea: no more than the marks it has left that the student hasn't tried (rule 5). */
    function exam(l, why) {
      var x = l.filter(function (x) { return !used['e' + x.s] && (x.left >= 2 || why); })[0]; if (!x || room < 8) return false; rest(); var m = Math.min(10, room, why ? 10 : Math.ceil(x.left * K.perMark())); if (m < 4 || room < 8) return false;
      var e = K.exam(x.s, m); if (why) { e.why = why; e.lost = 1; } put(e); used['e' + x.s] = 1; return true;
    }
    /** The steps a new or low key idea needs. A lesson already done since its last low score leaves only the quiz. */
    function steps(x) {
      var s = x.s, w = weak[s], quiz = K.item(S.task('check', s)), done = S.mine.learned[s] && (!x.low || S.mine.learned[s] > x.checked), sure = !x.met && L[s].level >= 4, know = lost && lost.know && lost.star === s;
      if (know && !(S.mine.learned[s] > lost.t)) { var a = K.item(S.task('learn', s)); a.why = lost.say; a.lost = 1; return [a, quiz]; }
      return done || sure ? [quiz] : [w ? K.item(S.improve(w)) : K.item(S.task('learn', s)), quiz];
    }
    /** One idea to know very well, again: the page on what was missed, or in a longer session its lesson, then five questions. */
    function back() {
      var x = again.filter(function (x) { return !used[x.s]; })[0]; if (!x) return false;
      var l = [K.item(S.task(x.due ? 'review' : 'check', x.s))]; if (weak[x.s]) l.unshift(K.item(S.improve(weak[x.s]))); else if (long) l.unshift(K.item(S.task('learn', x.s)));
      if (sum(l) > room) l = l.slice(-1); if (sum(l) > room) return false; rest(); if (sum(l) > room) return false; l.forEach(put); return true;
    }
    /** Every group 1 idea has been passed, so any that needs another go comes before a second-group idea. */
    function opened() { return key && long && !fresh.some(first1); }
    function keep() { return back() || revs.some(function (x) { return first1(x) && !used[x.s]; }) && some(1); }
    var half = false;
    function visit(more) {
      for (var i = 0; i < fresh.length; i++) {
        var x = fresh[i]; if (used[x.s]) continue; var l = steps(x);
        /* a lesson and quiz too long for any session this length: the lesson today, the quiz next time */
        if (sum(l) > room) { if (l.length > 1 && l[0].m <= room && (more || !half && (!seq.length || sum(l) > len - end - S.RULES.quick))) { rest(); if (l[0].m > room) return false; put(l[0]); half = true; return true; } return false; }
        rest(); if (sum(l) > room) return false; l.forEach(put); return true;
      }
      return false;
    }
    /** Points lost on a quiz the student still passed: one page of corrections. */
    function mend() { var w = S.mine.weak.filter(function (w) { var x = X[w.star]; return x && here(x) && x.ok && !used[w.star]; })[0]; if (!w) return false; var x = K.item(S.improve(w)); if (x.m > room) return false; put(x); return true; }
    function core() { if (t || room < 5) return false; var x = K.technique() || coreDue() && K.coreStep(); if (!x || x.m > room) return false; rest(); if (x.m > room) return false; put(x); return true; }
    function set() { var n = key && long && room < Math.ceil(R.set * K.perMark()) ? R.setSmall : R.set; if (now.set || room < Math.ceil(n * K.perMark())) return false; var x = test(t, n, X); if (!x) return false; rest(); if (x.m > room) return false; put(x); now.set = 1; return true; }
    function paper() { if (now.paper || ago(lastPaper()) < R.paperEvery || room < S.paperMins(R.paper) + 10) return false; var x = test(t, R.paper, X, true); if (!x || x.m > room) return false; put(x); now.paper = 1; return true; }

    var came = again.length >= (opened() ? 1 : R.open3) && back();
    var i, big = fresh.some(function (x) { return group(x.s) === 1; }), use = lost && !lost.know && !now[lost.star] && X[lost.star];
    if (late) {
      if (key && long) for (i = 0; i < R.lateKeep; i++) keep();
      /* a big idea that isn't covered yet takes turns with the mixed questions, day by day */
      if (!paper()) { some(1); if (len >= 30 && big && ago(lastSet()) < 2) visit(); set(); exam(owed); }
      for (i = 0; i < 12 && room >= 5; i++) if (!(exam(owed) || set() || exam(poor) || some(3) || big && visit() || review(3) || visit())) break;
    } else {
      var month = spent(Date.now() - 28 * DAY);
      if (len < 30) {
        if (use && !fresh.length) exam([use], lost.say);
        if (!core()) { if (!(fresh.length && owed.length < 2 && visit())) { some(1); if (!exam(owed)) exam(poor); some(1); exam(owed); } }
      } else {
        if (revs.length >= 3 && month.rev < R.share * R.real * month.all - 5) review(3); else if (!came) some(len >= 50 ? 2 : 1);
        if (!fresh.length) mend(); if (use) exam([use], lost.say); core(); visit(); exam(owed);     // the core skill before the lesson, or it never fits in 40 minutes
      }
      for (i = 0; i < 12 && room >= 5; i++) if (!(opened() && back() || visit() || exam(owed) || some(3) || !fresh.length && exam(poor) || review(3) || exam(poor) || mend() || visit(true))) break;
    }
    while (seq.length && seq[seq.length - 1].k === 'rest') seq.pop();
    seq.push({ k: 'end', m: Math.max(0, Math.min(5, end + room)), name: '', title: 'Finish' }); return seq;
  }

  /* ---- how much of the course is covered (rule 12) ---- */
  function marks(l) { return l.reduce(function (n, x) { return n + K.marksOn(x.s); }, 0); }
  function covered() { var l = values(look()), c = l.filter(function (x) { return x.covered; }); return { n: c.length, of: l.length, pct: Math.round(100 * marks(c) / marks(l)) }; }
  /** What so many minutes a week would cover by the exam, as a share of the exam marks: an estimate, or null with no exam date (rule 11). */
  function forecast(week) {
    var d = daysLeft(); if (d == null || !week) return null;
    var X = look(), l = values(X), min = week * Math.max(0, d - R.last / 2) / 7 * (1 - R.share) * 0.78, c = l.filter(function (x) { return x.covered; }), n = c.length;     // 0.78: core skills, breaks and lessons done twice. Set against the day-by-day trial (tools/student/plan-trial)
    l.filter(function (x) { return !x.covered; }).sort(function (a, b) { return b.ok - a.ok || group(a.s) - group(b.s); }).some(function (x) { min -= (x.ok ? 0 : S.learnMins(x.s) + 15) + 10; if (min < 0) return true; c.push(x); n++; });
    return { n: n, of: l.length, pct: Math.round(100 * marks(c) / marks(l)) };
  }
  return { R: R, build: build, look: look, group: group, groups: groups, little: little, pass: pass, covered: covered, forecast: forecast, daysLeft: daysLeft, taught: taught, test: test, spent: spent };
})();
