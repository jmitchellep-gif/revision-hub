/* Revise for a test (John, 24 Dec): the topic, the date, the time on each day and how many marks the timed test has make a plan for each day
   until the test. Home and the planner show today's part. It is worked out again from the student's results every time, so work done,
   a poor result or a missed day changes what comes next. The tests are kept in the planner's own things (Stu.mine.plan.tests):
   {id, topic (0 = whole course), date, time: [minutes, Mon to Sun], only: {date: minutes}, marks, auto, on: the day of the timed test, skip: [key ideas not on the test], from, left, miss: days missed before the tests last changed, sat, was: the topic chosen before}
   The date and topic, and nothing else, also go in lk-tests for the hub (docs/hub.md). */
window.TestPlan = (function () {
  'use strict';
  var S = Stu, K = Plan.kit, I = Art.icon, esc = QText.esc, $ = function (q) { return document.querySelector(q); };
  var TIMES = [0, 20, 30, 40, 60, 90], MARKS = [15, 30, 45, 60], WINDOW = 28;     // days before a test that its plan starts
  var FEW = 30;                                                                    // under this many minutes a session is a review and exam questions, or one idea
  function topicName(t) { return t ? S.TOPICS[t] : 'Physics'; }
  function name(T) { return topicName(T.topic) + ' test'; }
  function today() { return K.iso(K.midnight()); }
  function dow(d) { return (d.getDay() + 6) % 7; }
  function need(marks) { return S.paperMins(marks) + 10; }     // the timed part, then marking it

  /* ---- the days ---- */
  function starts(T) { return K.plus(K.fromIso(T.date), -WINDOW); }
  function first(T) { var a = K.midnight(), b = starts(T); return b > a ? b : a; }
  function gapDays(a, b) { return Math.round((K.fromIso(b.date) - K.fromIso(a.date)) / 86400000); }
  /** Which test a day is for: the next one, with the day before it always its own. Two tests fewer than four days apart take turns.
      The day of a test is for nothing else. */
  function owner(d, list) {
    var k = K.iso(d), l = list.some(function (T) { return T.date === k; }) ? [] : list.filter(function (T) { return T.date > k && starts(T) <= d; }).sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : a.id < b.id ? -1 : 1; });
    return l.length < 2 || gapDays(l[0], l[1]) >= 4 ? l[0] || null : l[(Math.round((K.fromIso(l[0].date) - d) / 86400000) + 1) % 2];
  }
  function withThis(T) { return S.tests().filter(function (x) { return x.id !== T.id; }).concat(T); }
  function dates(T) { var out = [], end = K.fromIso(T.date), all = withThis(T); for (var d = first(T); d < end; d = K.plus(d, 1)) if (owner(d, all) === T) out.push(d); return out; }
  /** The test today is for, or null. There is no plan on the day of a test. */
  function current() { var n = S.test(); return n && n.days ? owner(K.midnight(), S.tests()) : null; }
  /** Minutes on each day of the week to start from: the student's own physics blocks, or 40 minutes on most days. */
  function usual(T) {
    var ds = dates(T), out = [0, 0, 0, 0, 0, 0, 0]; K.P().blocks.forEach(function (b) { if (b.sj === 'phys' && b.rep && !b.until) out[b.d] += b.len; });
    out = out.map(function (m) { return m ? TIMES.reduce(function (a, b) { return b && b <= m ? b : a; }, 20) : 0; });
    var have = ds.filter(function (d) { return out[dow(d)]; }).length;
    if (ds.length <= 3) out = out.map(function (m) { return m || 40; }); else if (!have) [0, 2, 4, 6].forEach(function (i) { out[i] = 40; });
    return out;
  }
  function minutes(T, d) { var o = (T.only || {})[K.iso(d)]; return o != null ? o : (T.time || usual(T))[dow(d)]; }
  /** Was anything finished on this day? */
  function worked(k) { return S.mine.results.some(function (r) { return K.iso(new Date(r.t)) === k; }) || Object.keys(S.mine.learned).some(function (s) { return K.iso(new Date(S.mine.learned[s])) === k; }); }
  function finished(k) { return (S.mine.sessions || []).indexOf(k) >= 0; }

  /* ---- the plan ---- */
  /** What there is to do on this test, best first. gaps = key ideas to learn or improve, each with its check. */
  function material(T) {
    var L = S.life(), ok = function (s) { return !(T.skip || []).length || T.skip.indexOf(s) < 0; }, all = K.blocksFor(T.topic).filter(function (b) { return ok(b[0].star); });
    all = all.map(function (b) { var s = b[0].star; return b.length > 1 && b[0].k === 'learn' && !b[0].lost && S.mine.learned[s] && !L[s].tries ? b.slice(1) : b; });     // the lesson is done: only its quiz is left
    all = all.filter(function (b) { return !(b.length > 1 && b[0].k === 'learn' && !b[0].lost && L[b[0].star].stage >= 2); });     // passed already: straight to exam questions (rule 8)
    var gaps = all.filter(function (b) { return b.length > 1 || !(L[b[0].star].stage || L[b[0].star].tries || L[b[0].star].tested); });
    var secure = all.filter(function (b) { return gaps.indexOf(b) < 0; }), at = {}, weak = {}; S.STARS.forEach(function (x, i) { at[x.id] = i; }); gaps.forEach(function (b) { weak[b[0].star] = 1; });
    /* ideas already tried and found weak first, then new ones in the order they are taught, because later ones build on earlier ones */
    var isNew = function (b) { return !L[b[0].star].stage && !L[b[0].star].tries && !L[b[0].star].tested; }; var round = function (b) { return T.topic ? 0 : PlanRules.group(b[0].star); };     // the whole course: big ideas first in every topic (rule 3)
    gaps = gaps.filter(function (b) { return !isNew(b); }).concat(gaps.filter(isNew).sort(function (a, b) { return round(a) - round(b) || at[a[0].star] - at[b[0].star]; }));
    /* ideas to come back to: ones met once first, then the longest ago */
    var back = S.STARS.filter(function (x) { var l = L[x.id]; return (!T.topic || x.t === T.topic) && ok(x.id) && !weak[x.id] && l.tries && !l.full && !S.resting(x.id) && l.last < +K.midnight(); }).map(function (x) { return x.id; }).sort(function (a, b) { return (L[a].tries > 1) - (L[b].tries > 1) || L[a].last - L[b].last; });
    /* ideas tried before that aren't strong yet, or are due: each needs at least a review, a quiz or exam questions before the test */
    var known = S.STARS.filter(function (x) { var l = L[x.id]; return (!T.topic || x.t === T.topic) && ok(x.id) && !weak[x.id] && (l.stage || l.tries || l.tested) && (l.stage < 3 || l.fading) && !S.resting(x.id) && !(l.last >= +K.midnight()); }).map(function (x) { return x.id; });
    back = back.concat(known.filter(function (s) { return back.indexOf(s) < 0; }));
    /* exam questions go to ideas already tried, and to ones whose lesson is done. X.left: marks not tried yet; asked: when each idea last had exam questions */
    var X = PlanRules.look(), exam = K.examStars(T.topic), asked = {}; S.STARS.forEach(function (x) { asked[x.id] = S.onStar(x.id).reduce(function (t, r) { return r.kind === 'Exam question' || r.kind === 'Topic review' ? Math.max(t, r.t) : t; }, 0); });
    exam = exam.concat(S.STARS.filter(function (x) { return (!T.topic || x.t === T.topic) && S.mine.learned[x.id] && exam.indexOf(x.id) < 0 && !L[x.id].fading && !S.resting(x.id) && asked[x.id] < +K.midnight(); }).map(function (x) { return x.id; }));
    var done = T.from ? PlanRules.spent(+K.fromIso(T.from), T.topic) : { all: 0, exam: 0 };
    return { X: X, asked: asked, spent: done, gaps: gaps, secure: secure, back: back, known: known, exam: exam.filter(ok), ok: ok, L: L,
      tried: S.STARS.filter(function (x) { return (!T.topic || x.t === T.topic) && ok(x.id) && (L[x.id].stage || L[x.id].tries || L[x.id].tested); }).length, of: S.STARS.filter(function (x) { return (!T.topic || x.t === T.topic) && ok(x.id); }).length };
  }
  function sum(l) { return l.reduce(function (n, x) { return n + x.m; }, 0); }
  function paper(T, marks) {
    var url = window.StudentExams && StudentExams.testUrl && StudentExams.testUrl(T.topic || [1, 2, 3, 4, 5, 6, 7, 8], marks);
    if (!url) url = '#exams/test' + (T.topic ? '/' + T.topic : '');
    return { k: 'paper', t: T.topic, m: need(marks), title: 'Timed test', name: marks + ' marks' + (T.topic ? ' on ' + S.TOPICS[T.topic] : ''), why: S.paperMins(marks) + ' minutes, then marking', href: url, key: 'paper' };
  }
  /** The timed test's own day, once the plan has been kept, while that day is still to come and long enough; or -1. */
  function booked(T, l, marks) { if (!marks || T.sat || !T.on) return -1; for (var i = 0; i < l.length; i++) if (l[i].d === T.on && l[i].m >= need(marks)) return i; return -1; }
  /** Which session has the timed test: the last but one if it is long enough, so there is time to put right what it shows. -1 for none. */
  function sitting(T, l, marks) {
    var b = booked(T, l, marks); if (b >= 0) return b;
    if (!marks || !l.length || T.sat || T.auto !== false && l.length < 2) return -1;
    var n = l.length, order = []; for (var i = n - 2; i >= 0 && i >= Math.floor((n - 1) / 2); i--) order.push(i); order.push(n - 1); for (; i >= 0; i--) order.push(i);
    return order.filter(function (i) { return l[i].m >= need(marks); }).concat(-1)[0];
  }
  /** The most marks that fit a session in the second half of the plan, leaving one after it; none with fewer than three sessions. */
  function suggest(T, l) { var n = l.length; return n < 3 ? 0 : MARKS.slice(0, 2).filter(function (m) { return l.slice(Math.floor(n / 2), n - 1).some(function (x) { return x.m >= need(m); }); }).pop() || 0; }
  /** After the timed test: the key idea that lost most marks in it, from the rows its page saves, or null. */
  function lost(T) {
    if (!T.sat) return null; var by = {}, from = +K.fromIso(T.sat);
    Object.keys(S.SLUGS).forEach(function (t) { var g = S.SLUGS[t], l; try { l = JSON.parse(LK_JOIN(localStorage.getItem(g === 'radioactivity' ? 'lk-rad-results' : 'lk-' + g + '-results'))) || []; } catch (e) { l = []; }
      l.forEach(function (r) { if (r.kind === 'Topic review' && r.t >= from && S.by[r.star] && !S.noted(r)) { var x = by[r.star] = by[r.star] || { s: r.star, lost: 0, of: 0 }; x.lost += r.of - r.got; x.of += r.of; } }); });
    return Object.keys(by).map(function (s) { return by[s]; }).filter(function (x) { return x.lost && K.marksOn(x.s); }).sort(function (a, b) { return b.lost - a.lost; })[0] || null;
  }
  /** The session with the corrections: the one after the timed test. */
  function fixing(T, l, sit) { if (sit >= 0) return sit + 1; if (!T.sat || (S.mine.sessions || []).some(function (k) { return k > T.sat; })) return -1; for (var i = 0; i < l.length; i++) if (l[i].d > T.sat) return i; return -1; }
  function marksOf(T, l) { return T.marks != null ? T.marks : suggest(T, l); }

  /** One session. st = what the sessions before it have used. i of n; the first is ready to start, the rest are what is expected.
      st.tight: 0 there is time for everything, 1 shorter exam questions, 2 new ideas come before exam questions, except in every third session. The last session always has exam questions.
      st.short: { idea: its lesson on its own } when there isn't time for a lesson and a quiz on every idea, or null for an idea whose lesson is done and whose quiz there is no time for.
      st.cover: ideas tried before that no session so far comes back to are put in as reviews, ahead of more exam questions. */
  function session(T, M, st, len, i, n, sit, marks, fix) {
    var end = len < FEW ? 0 : 3, room = len - end, seq = [], since = 0, breaks = len < 60 ? 0 : 1 + Math.floor((len - 60) / 40), now = !i, last = i === n - 1, brief = st.short, tight = last && !brief ? 0 : st.tight === 2 && i % 3 === 2 && !brief ? 1 : st.tight;
    function put(x) { seq.push(x); room -= x.m; since += x.m; if (/^(exam|paper)$/.test(x.k)) st.exam += x.m; (x.run && x.run.stars || x.ids || [x.star]).forEach(function (s) { if (s) st.seen[s] = 1; }); }
    /* at least a quarter of the time so far goes on exam questions (rule 8, John, 26 Dec): these are the minutes still owed. The timed test counts. What has been done since the plan began counts too */
    st.time += len;
    function owed() { return Math.max(0, Math.ceil(PlanRules.R.examTest * st.time - st.exam)); }
    function hold() { var n = owed(); return n < 8 || !weakest() ? 0 : Math.min(n, room); }
    function unseen() { return st.cover ? M.known.filter(function (s) { return !st.seen[s]; }) : []; }
    function rest() { if (breaks && since >= 25 && room >= 15) { seq.push({ k: 'rest', m: 5, name: '', title: 'Break' }); room -= 5; since = 0; breaks--; } }
    function gap() {
      for (var j = 0; j < M.gaps.length; j++) { var b = M.gaps[j], s = b[0].star; if (st.used[s] || st.out[s]) continue; if (brief && s in brief) { b = brief[s]; if (!b) continue; } if (sum(b) > room - (seq.some(function (y) { return y.k !== 'mixed' && y.k !== 'review'; }) || brief ? hold() : 0)) { if (brief) continue; if (now && b[0].m <= room && !seq.length) { rest(); st.used[s] = 1; put(b[0]); return s; } if (!M.L[s].stage && !M.L[s].tries) return null; continue; }
        rest(); if (sum(b) > room) return null; b.forEach(put); st.used[s] = 1; if (sit >= 0 && i > sit) st.late++; st.met.unshift({ s: s, i: i }); return s; }
      return null;
    }
    function unused(s) { return Math.floor(M.X[s].left * K.perMark()) - (st.spent[s] || 0); }     // minutes of exam questions on this idea not planned yet
    function exams(s, most, why) { if (!s || room < 8 || unused(s) < 4 || st.ex[s] === i) return false; rest(); if (room < 8) return false; var x = K.exam(s, Math.min(most, room, 15, unused(s))); if (why) { x.why = why; x.fix = 1; } put(x); st.ex[s] = i; st.spent[s] = (st.spent[s] || 0) + x.m; return true; }
    function weakest() { var l = M.exam.concat(Object.keys(st.used)).filter(function (s, j, a) { return a.indexOf(s) === j && unused(s) >= 4 && st.ex[s] !== i; }); return l.sort(function (a, b) { return (st.ex[a] == null ? -1 : st.ex[a]) - (st.ex[b] == null ? -1 : st.ex[b]) || M.asked[a] - M.asked[b]; })[0]; }
    function checks() { for (var j = 0; j < M.secure.length; j++) { var b = M.secure[j]; if (!st.used[b[0].star] && sum(b) <= room) { rest(); if (sum(b) > room) return false; put(b[0]); st.used[b[0].star] = 1; return true; } } return false; }

    /* nothing known about the topic yet: its diagnostic test finds the gaps */
    var d = now && T.topic && !(T.skip || []).length && 2 * M.tried < M.of && K.diagnostic(T.topic); if (d && (d.m > len && 3 * d.m > M.time || brief && 4 * d.m > M.time || i === sit)) d = null;
    if (!now && st.diag && i !== sit) d = Object.assign({}, st.diag);     // a long one is paused and carried on over the next sessions
    if (d) { var whole = d.m; d.m = Math.min(whole, room); put(d); st.diag = whole > d.m ? Object.assign({}, d, { m: whole - d.m }) : null; if (st.diag && now) d.why = 'About ' + d.m + ' of ' + whole + ' questions today'; }
    /* something from before, first */
    function review(l) {
      st.met = st.met.filter(function (x) { return l.indexOf(x.s) < 0; }).concat(l.map(function (s) { return { s: s, i: i }; })); var n = l.length > 1 ? l.length + ' key ideas' : S.name(l[0]);
      return now ? K.item({ kind: 'mixed', title: 'Review ' + n, name: n, m: 5 * l.length, why: l.length > 1 ? l.map(S.name).join(', ') : '', run: { type: 'mixed', stars: l } }) : { k: 'mixed', over: 1, m: 5 * l.length, name: n, ids: l };     // a day to come: nobody knows yet what will be owed a review
    }
    var most = len < FEW || len < 50 && last ? 1 : len < 50 ? 2 : 3;
    if (tight > 1) most = Math.min(most, len < 50 || brief ? 1 : 2);
    if (i === sit) most = Math.min(most, Math.floor((room - need(marks)) / 5));
    if (brief && len < FEW && M.gaps.some(function (b) { var s = b[0].star; return !st.used[s] && !st.out[s] && !(s in brief) && sum(b) <= room && sum(b) > room - 5; })) most = 0;     // a short session is one whole visit or a review, not half of each
    var rev = null;
    if (room >= 13 && most > 0 && !d) {
      if (now) {
        rev = K.reviews(most, T.topic, M.ok); var had = rev ? rev.run.stars || [rev.run.star] : [], l = had.concat(tight ? [] : M.back.filter(function (s) { return had.indexOf(s) < 0; }), unseen().filter(function (s) { return had.indexOf(s) < 0; })).filter(function (s, j, a) { return a.indexOf(s) === j; }).slice(0, most);     // what is due, then what was met longest ago if there is time
        if (l.length > had.length) rev = review(l); else st.met = st.met.filter(function (x) { return l.indexOf(x.s) < 0; }).concat(l.map(function (s) { return { s: s, i: 0 }; }));
      }
      else { var first = unseen(), back = st.met.filter(function (x) { return x.i < i; }).sort(function (a, b) { return (first.indexOf(b.s) >= 0) - (first.indexOf(a.s) >= 0); }).slice(0, most); if (back.length) rev = review(back.map(function (x) { return x.s; })); }
      if (rev) put(rev);
    }
    function more() { var l = unseen().slice(0, Math.min(3, Math.floor(room / 5))); if (!l.length) return false; rest(); l = l.slice(0, Math.floor(room / 5)); if (!l.length) return false; put(review(l)); return true; }
    if (i === sit) { rest(); put(paper(T, marks)); if (st.cover) while (more()); while (room >= 8 && exams(weakest(), 15)); }
    else if (!d || room >= (now ? 20 : 8)) {     // after today's diagnostic test the first lessons are a forecast: the session is planned again from its result (Plan.after)
      if (i === fix) { var w = lost(T); if (sit >= 0) put({ k: 'fix', m: Math.min(10, room), name: 'Corrections' }); else if (w) exams(w.s, 15, 'You lost ' + w.lost + ' of ' + w.of + ' marks on this in your timed test'); }
      var s = len < FEW && rev && !brief || last && n > 1 && i ? null : gap();
      if (brief && last && i) exams(weakest(), 10); else if (!s || tight < 2) exams(s || weakest(), tight ? 8 : 15);
      while (owed() >= 8 && room >= 8 && exams(weakest(), 15));     // before any more new ideas
      if (brief) while (gap());
      if (st.cover) while (more());
      for (var j = 0; j < 12 && room >= 8; j++) if (!(last && exams(weakest(), 15) ? true : !(last && i) && (s = gap()) ? (tight > 1 || exams(s, tight ? 8 : 15), true) : exams(weakest(), 15) || checks())) break;
    }
    while (seq.length && seq[seq.length - 1].k === 'rest') seq.pop();
    if (!seq.length) { var b = M.gaps.concat(M.secure).filter(function (b) { return b[0].m <= room; })[0]; if (b) put(b[0]); }     // a very short session is one step
    seq.push({ k: 'end', m: Math.max(0, Math.min(5, end + room)), name: '', title: 'Finish' }); return seq;
  }
  /** Every session laid out, and the ideas none of them comes to: gaps first, then ones tried before. */
  function lay(T, M, l, sit, marks, out, tight, short, cover) {
    var st = { time: PlanRules.R.real * M.spent.all, exam: M.spent.exam, late: 0, used: {}, seen: {}, out: out, short: short, cover: cover, met: M.back.map(function (s) { return { s: s, i: -1 }; }), ex: {}, spent: {}, tight: tight }, fix = fixing(T, l, sit);
    l.forEach(function (x, i) { x.seq = session(T, M, st, x.m, i, l.length, sit, marks, fix); });
    M.late = st.late; return M.gaps.map(function (b) { return b[0].star; }).filter(function (s) { return !st.used[s] && !(short && short[s] === null); }).concat(M.known.filter(function (s) { return !st.seen[s]; }));
  }
  /** The whole plan: days = [{d, m, seq}], left = key ideas there is no time for, short = how many get a lesson but no quiz. len: minutes today, if
      not the ones kept. Every idea gets at least a short visit (coordinator, 26 Dec), and the time over goes to the weak ones first. */
  function plan(T, len) {
    var p = make(T, len, true), q; if (T.auto !== false && p.sit >= 0 && !p.booked && (p.left.length || 3 * p.short > p.of)) { q = make(T, len, false); if (q.left.length < p.left.length || q.short < p.short) { p = q; p.dropped = 1; } }     // a suggested test on the whole topic isn't worth the time when it takes it from many ideas
    return p;
  }
  function make(T, len, test) {
    var k = today(), l = dates(T).map(function (d) { var i = K.iso(d); return { d: i, m: i === k && len != null ? len : minutes(T, d), done: i === k && len == null && finished(k) }; }), done = l.filter(function (x) { return x.done; });
    l = l.filter(function (x) { return x.m && !x.done; }); if (!l.length && len != null) l = [{ d: k, m: len }];
    var M = material(T); M.time = l.reduce(function (n, x) { return n + x.m; }, 0); var marks = test ? marksOf(T, l) : 0, sit = sitting(T, l, marks), out = {}, short = null, tight = 0, cover = false, go = function () { return lay(T, M, l, sit, marks, out, tight, short, cover); }, left = l.length ? go() : M.gaps.map(function (b) { return b[0].star; });
    if (l.length && left.length) { cover = true; left = go(); }
    if (l.length) while ((left.length || M.late) && tight < 2) { tight++; left = go(); }     // shorter exam questions, then learning before exam questions
    if (left.length && l.length) {
      var ids = M.gaps.map(function (b) { return b[0].star; }), gone = function () { return left.filter(function (s) { return ids.indexOf(s) >= 0 && !out[s]; }).length; };
      [1, .75, .5, 0].some(function (f) { short = {}; M.gaps.forEach(function (b) { short[b[0].star] = visit(b, f); }); left = go(); return !left.length; });
      if (left.length) ids.slice().reverse().some(function (s) { if (gone() && short[s]) { out[s] = 1; left = go(); } return !gone(); });     // not even that fits: the last ideas are the first to go
      else share(ids, M.L).forEach(function (s) { var was = short[s]; delete short[s]; if (go().length) short[s] = was; });     // a full visit, quiz and all, wherever there is time: weak ideas first, then in teaching order
      left = go();
    }
    return { days: l, done: done, left: left, short: short ? Object.keys(short).filter(function (s) { return left.indexOf(s) < 0; }).length : 0, marks: marks, sit: sit, booked: booked(T, l, marks) >= 0, of: M.of };
  }
  /** Which ideas get a full visit first: ones tried and still weak, then the first new one of every topic, the second of every topic and so on. */
  function share(ids, L) {
    var n = {}, l = ids.map(function (s, i) { var t = S.by[s].t, weak = L[s].stage || L[s].tries || L[s].tested; return { s: s, i: i, r: weak ? -1 : n[t] = (n[t] || 0) + 1 }; });
    return l.sort(function (a, b) { return a.r - b.r || a.i - b.i; }).map(function (x) { return x.s; });
  }
  /** A short visit to a key idea: its lesson or improving page without the quiz, in the share f of its usual time but at least 3 minutes. */
  function visit(b, f) {
    var x = b[0], s = x.star; if (!/^(learn|improve)$/.test(x.k)) { if (S.mine.learned[s]) return null; x = K.item(S.task('learn', s)); }
    x = Object.assign({}, x); x.m = Math.min(x.m, Math.max(3, Math.round(x.m * f))); return [x];
  }
  /** Today's session for the test the plan follows, for the planner. */
  function build(T, len) { return plan(T, len).days[0].seq; }
  function length(T) { var m = minutes(T, K.midnight()); return m || S.mine.len || 20; }

  /** Days missed since the student last worked, and what no longer fits because of them; null if none. */
  function missed(T) {
    if (!T || !T.from || worked(today()) || finished(today())) return null;
    var l = [], all = S.tests(); for (var d = K.plus(K.midnight(), -1), a = K.fromIso(T.from); d >= a; d = K.plus(d, -1)) { if (worked(K.iso(d)) || finished(K.iso(d)) || T.sat === K.iso(d)) break; if (T.miss && K.iso(d) < T.miss.at ? T.miss.days.indexOf(K.iso(d)) >= 0 : (owner(d, all) || {}).id === T.id && minutes(T, d)) l.unshift(d); }
    if (!l.length) return null; var was = T.left || [], p = plan(T), ids = p.left.filter(function (s) { return was.indexOf(s) < 0; }), gone = ids.map(S.name); if (T.marks && !T.sat && p.sit < 0) gone.unshift('the timed test');
    return { days: l, ids: ids, gone: gone, all: !p.left.length };
  }
  function names(l, n) { var a = l.slice(0, n); return a.join(', ') + (l.length > n ? ' and ' + (l.length - n) + ' more' : ''); }     // commas only: some names have an "and" in them
  function missedLine(T) { var m = missed(T); if (!m) return ''; var l = m.days; return 'Missed ' + (l.length === 1 ? K.day(l[0]) : l.length + ' days') + '. ' + (m.gone.length ? 'No time now for ' + names(m.gone, 1) : m.all ? 'Everything still fits' : ''); }
  /** A session has begun: what fits now is what the next missed day is compared with. */
  function begun() { var T = own(current()); if (T) { settle(T, plan(T)); T.from = today(); delete T.miss; } }
  /** Keep what this plan promises: the day of the timed test, and what there is no time for. */
  function settle(T, p) { T.left = p.left; if (p.sit >= 0) T.on = p.days[p.sit].d; else delete T.on; }
  /** One test added, changed or deleted changes the days the others have. What they had already missed, and lost because of it, stays as it was. */
  function changeList(P, id, T) {
    var had = {}; S.tests().forEach(function (x) { if (x.date > today()) had[x.id] = missed(x); });
    P.tests = (P.tests || S.tests().map(bare)).filter(function (x) { return x.id !== id; }).concat(T || []);
    P.tests.forEach(function (x) { if (x.id === id || x.date <= today()) return; var m = had[x.id]; settle(x, plan(x)); if (!x.from) return; x.miss = { at: today(), days: m ? m.days.map(K.iso) : [] }; if (m) x.left = x.left.filter(function (s) { return m.ids.indexOf(s) < 0; }); });
  }

  /* ---- keeping it ---- */
  /** The kept record of a test. The made-up student who comes with one gets a record of it the first time it changes. */
  function own(T) { if (!T) return null; var l = K.P().tests = K.P().tests || S.tests().map(bare); return l.filter(function (x) { return x.id === T.id; })[0]; }
  function bare(T) { var o = {}; ['id', 'topic', 'date', 'time', 'only', 'marks', 'auto', 'skip', 'on', 'from', 'left', 'miss', 'sat', 'was'].forEach(function (k) { if (T[k] !== undefined) o[k] = T[k]; }); return JSON.parse(JSON.stringify(o)); }
  function tell() { try { localStorage.setItem('lk-tests', JSON.stringify((K.P().tests || []).map(function (T) { return { id: T.id, topic: T.topic, date: T.date }; }))); } catch (e) {} }
  /** The lengths offered on Home while a test is on: the usual three and the time kept for today, shortest first. */
  function lens(T, l, now) { return l.concat((T.time || usual(T))[dow(K.midnight())], now).filter(function (m, i, a) { return m && a.indexOf(m) === i; }).sort(function (a, b) { return a - b; }); }
  function setToday(T, m) { var o = own(T); o.only = o.only || {}; o.only[today()] = m; K.remember(T.id, 'only', o.only); }
  /** What Undo needs to put back today's time, and the putting back: it answers with what would undo that. */
  function time(T) { return { id: T.id, day: today(), m: (T.only || {})[today()] }; }
  function has(id) { return S.tests().some(function (y) { return y.id === id; }); }
  function putTime(x) { var T = own(S.tests().filter(function (y) { return y.id === x.id; })[0]),  now = { id: x.id, day: x.day, m: (T.only || {})[x.day] }; T.only = T.only || {}; if (x.m == null) delete T.only[x.day]; else T.only[x.day] = x.m; K.remember(T.id, 'only', T.only); return now; }
  function sat() { var o = own(current()); if (o) { o.sat = today(); K.remember(o.id, 'sat', o.sat); } }

  /* ---- the pop-up: one editor for a test, opened from Edit plan, Home and My exams ---- */
  var ed = null, was = '', ideas = false;
  function open(id) {
    var T = id && S.tests().filter(function (x) { return x.id === id; })[0]; ideas = false;
    ed = T ? bare(T) : { id: '', topic: Plan.topic() || Plan.lately(), date: '', skip: [] }; ed.skip = ed.skip || []; was = JSON.stringify(ed);
    Pages.pop('Revise for a test', body(), (T ? '<button class="quiet" data-test="del">Delete test</button>' : '') + '<span class="t-gap"></span><button class="quiet" data-act="shut">Cancel</button><button class="blue" data-test="save">Done</button>');
    $('.pop').classList.add('tpop'); ready(); var f = T ? $('.tpop select') : $('#td'); if (f) f.focus();
  }
  function opt(v, words, on) { return '<option value="' + v + '"' + (on ? ' selected' : '') + '>' + words + '</option>'; }
  function box(label, inner, cls) { return '<label class="tpc t-f' + (cls ? ' ' + cls : '') + '"><span>' + label + '</span>' + inner + '</label>'; }
  function goodDate() { return ed.date && ed.date > today(); }
  function body() {
    var p = goodDate() && plan(ed), all = S.starsOf(ed.topic), h = '<div class="t-fs">' + box('Topic', '<select data-t="topic">' + [1, 2, 3, 4, 5, 6, 7, 8, 0].map(function (t) { return opt(t, t ? S.TOPICS[t] : 'Whole course', t === ed.topic); }).join('') + '</select>') +
      box('Test date', '<input type="date" id="td" data-t="date" value="' + ed.date + '" min="' + K.iso(K.plus(K.midnight(), 1)) + '">') +
      (!p ? '' : box('Timed test', '<select data-t="marks">' + [0].concat(MARKS).map(function (m) { return opt(m, m ? m + ' marks' : 'None', m === p.marks); }).join('') + '</select>')) +
      (p && ed.topic ? '<div class="tpc t-f"><span>Key ideas</span><button class="t-ki" data-test="ideas" aria-expanded="' + ideas + '">' + (all.length - ed.skip.length === all.length ? 'All ' + all.length : all.length - ed.skip.length + ' of ' + all.length) + I('down') + '</button></div>' : '') + '</div>';
    if (p && ideas && ed.topic) h += '<div class="t-ids" role="group" aria-label="Key ideas on the test">' + all.map(function (s) { var on = ed.skip.indexOf(s.id) < 0; return '<label><input type="checkbox" data-t="idea" value="' + s.id + '"' + (on ? ' checked' : '') + '><span>' + esc(S.name(s.id)) + '</span></label>'; }).join('') + '</div>';
    if (!p) return h + '<p class="err" role="alert"></p>';
    var ds = dates(ed), wk = ds.length > 7, t = ed.time || usual(ed), cells = wk ? K.DAYS.map(function (w, i) { return [i, w]; }) : ds.map(function (d) { return [dow(d), K.iso(d) === today() ? 'Today' : K.DAYS[dow(d)] + ' ' + d.getDate()]; });
    h += '<h3 class="t-h">Time to revise</h3><div class="t-ds">' + cells.map(function (c) { var m = wk ? t[c[0]] : minutes(ed, ds[cells.indexOf(c)]); return '<label><span>' + c[1] + '</span><select data-t="time" data-n="' + c[0] + '" aria-label="Time on ' + c[1] + '"' + (m ? '' : ' class="no"') + '>' + (TIMES.indexOf(m) < 0 ? TIMES.concat(m).sort(function (a, b) { return a - b; }) : TIMES).map(function (x) { return opt(x, x ? K.dur(x) : 'None', x === m); }).join('') + '</select></label>'; }).join('') + '</div>';
    if (!ds.length) h = h.replace(/<h3 class="t-h">Time to revise.*$/, '');
    return h + '<h3 class="t-h">Your plan<span>' + (p.days.length ? p.days.length + (p.days.length === 1 ? ' session' : ' sessions') + ', ' + K.dur(p.days.reduce(function (n, x) { return n + fills(x); }, 0)) : '') + '</span></h3>' + notes(p) + '<ol class="t-pl">' + p.done.map(function (x) { return '<li><b>Today</b><span class="t-m">' + I('tick') + 'Done</span><span></span></li>'; }).join('') +
      p.days.map(function (x, i) { return '<li><b>' + (x.d === today() ? 'Today' : K.day(K.fromIso(x.d))) + '</b><span class="t-m">' + K.dur(fills(x)) + '</span><span>' + words(x.seq, i) + '</span></li>'; }).join('') + '<li class="t-end"><b>' + K.day(K.fromIso(ed.date)) + '</b><span class="t-m"></span><span>' + name(ed) + '</span></li></ol><p class="err" role="alert"></p>';
  }
  function notes(p) {
    var l = [], long = p.days.some(function (x) { return x.m >= need(p.marks); }); if (p.marks && p.sit < 0 && !ed.sat && p.days.length) l.push(long ? 'No time for the timed test' : 'A timed test of ' + p.marks + ' marks needs ' + need(p.marks) + ' min on one day');
    if (!p.days.length && !p.done.length) l.push('No time chosen yet'); else { if (p.short) l.push('Time is tight, so ' + p.short + ' key ' + (p.short === 1 ? 'idea gets' : 'ideas get') + ' a short visit without a quiz'); if (p.left.length) l.push('No time for ' + names(p.left.map(S.name), 3)); }
    return l.map(function (x) { return '<p class="t-no">' + esc(x) + '</p>'; }).join('');
  }
  /** The minutes a session fills: the time chosen for that day, or less when there isn't that much to do. */
  function fills(x) { var m = sum(x.seq); return x.m - m < 10 ? x.m : m; }
  /** One day in words. A lesson and its quiz are one thing to do, wherever the quiz is. */
  function words(seq, day) {
    var out = [], ex = 0; seq.forEach(function (s, i) { var n = esc(s.name || ''), c = seq[i - 1];
      if (s.k === 'rest' || s.k === 'end') return; if (s.fix) { out.push('Corrections'); return; } if (s.k === 'exam') { ex = 1; return; } if ((s.k === 'check' || s.k === 'lab') && c && s.star && c.star === s.star) { out[out.length - 1] += ', then its quiz'; return; }
      out.push(s.k === 'learn' ? 'Learn ' + n : s.k === 'improve' ? 'Improve ' + n.charAt(0).toLowerCase() + n.slice(1) : s.k === 'check' || s.k === 'lab' && s.star ? 'Quiz on ' + esc(s.star ? S.name(s.star) : s.name) : s.over ? 'Go over ' + n + ' again' : s.k === 'mixed' || s.k === 'review' ? 'Review ' + n.replace(' due', '') : s.k === 'paper' ? 'Timed test, ' + n.replace(/ on .*/, '') : s.k === 'fix' ? n : s.k === 'diagnostic' ? day ? 'Rest of the diagnostic test' : 'Diagnostic test' : n); });
    if (ex) out.push('Exam questions'); return out.map(function (x) { return '<i>' + x + '</i>'; }).join('');
  }
  function ready() { var b = $('.tpop [data-test=save]'); b.disabled = !goodDate(); var e = $('.tpop .err'); if (e) e.textContent = ed.date > '1900' && !goodDate() ? 'Choose a date after today' : ''; }
  /** The date is typed a part at a time, so its own box is never redrawn while it is in use: everything round it is. */
  function around() {
    var b = $('.tpop .pb'), y = b.scrollTop, box = $('#td').closest('label'), fs = box.parentNode, n = document.createElement('div'); n.innerHTML = body(); var nfs = n.querySelector('.t-fs'), nbox = nfs.querySelector('#td').closest('label'), x;
    while ((x = box.previousSibling)) x.remove(); while ((x = box.nextSibling)) x.remove(); while ((x = nfs.firstChild) !== nbox) fs.insertBefore(x, box); while ((x = nbox.nextSibling)) fs.appendChild(x);
    while ((x = fs.nextSibling)) x.remove(); while ((x = nfs.nextSibling)) b.appendChild(x); b.scrollTop = y; ready();
  }
  function redraw(q) { var b = $('.tpop .pb'), y = b.scrollTop; b.innerHTML = body(); b.scrollTop = y; ready(); var f = q && $('.tpop ' + q); if (f) f.focus({ preventScroll: true }); }
  document.addEventListener('change', function (e) {
    var k = e.target.dataset && e.target.dataset.t, v = e.target.value; if (!k || !e.target.closest('.tpop')) return;
    if (k !== 'idea') delete ed.on;
    if (k === 'topic') { ed.topic = +v; ed.skip = []; ideas = false; delete ed.sat; } if (k === 'marks') { ed.marks = +v; ed.auto = false; delete ed.sat; }
    if (k === 'date') { ed.date = v; around(); return; }
    if (k === 'time') { ed.time = (ed.time || usual(ed)).slice(); var d = +e.target.dataset.n; ed.time[d] = +v; if (ed.only) Object.keys(ed.only).forEach(function (x) { if (x >= today() && dow(K.fromIso(x)) === d) delete ed.only[x]; }); if (ed.auto !== false) delete ed.marks; }
    if (k === 'idea') { if (e.target.checked) ed.skip = ed.skip.filter(function (x) { return x !== v; }); else if (S.starsOf(ed.topic).length - ed.skip.length > 1) ed.skip.push(v); }
    redraw(k === 'time' ? '[data-t=time][data-n="' + e.target.dataset.n + '"]' : k === 'idea' ? '[value="' + v + '"]' : '[data-t=' + k + ']');
  });
  function save() {
    if (!goodDate()) return; if (ed.id && JSON.stringify(ed) === was) { Pages.shut(); return; } var p = plan(ed), T = bare(ed); T.time = T.time || usual(ed); T.auto = ed.auto !== false; T.marks = p.dropped ? undefined : p.marks; if (T.marks === undefined) delete T.marks; settle(T, p); T.from = today(); delete T.miss; if (!T.id) { var other = S.tests().filter(function (x) { return x.days >= 0 && x.was !== undefined; })[0]; T.was = other ? other.was : S.mine.topic == null ? null : S.mine.topic; } if (!T.skip.length) delete T.skip;
    if (!T.id) T.id = 't' + Date.now().toString(36) + 'x' + Math.random().toString(36).slice(2, 8); Pages.shut();
    K.changeTests((ed.id ? 'Saved ' : 'Added ') + name(T) + ', ' + K.day(K.fromIso(T.date)), function (P) { changeList(P, T.id, T); }); back(T.id);
  }
  /** The keyboard goes back to a button for this test. */
  function back(id) { var f = $('.d-sh [data-test=open]') || $('#page [data-test=open][data-id="' + id + '"]') || $('#page [data-test=open]'); if (f) f.focus({ preventScroll: true }); }
  function del() { var id = ed.id, T = ed; Pages.shut(); K.changeTests('Deleted ' + name(T), function (P) { changeList(P, id); }, T.was); back(''); }
  document.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.id === 'td' && goodDate()) { e.preventDefault(); save(); } });
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-test]'); if (!b || b.disabled) return; var a = b.dataset.test;
    if (a === 'open') { Pages.shut(); open(b.dataset.id); } else if (a === 'save') save(); else if (a === 'del') del(); else if (a === 'ideas') { ideas = !ideas; redraw('[data-test=ideas]'); }
  });
  return { fills: fills, bare: bare, build: build, plan: plan, current: current, length: length, minutes: minutes, setToday: setToday, time: time, putTime: putTime, has: has, lens: lens, begun: begun, sat: sat, tell: tell, name: name, missedLine: missedLine, open: open, topicName: topicName };
})();
