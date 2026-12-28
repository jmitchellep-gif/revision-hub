/* Make a test (John, 24 Dec: "make me a test for a topic", or a mix of topics, with the number of marks chosen).
   Built from WHOLE released questions, never loose parts, so every part keeps its own set-up and the parts before it,
   as on the real paper. A part answered on paper, or one that needs a part that isn't there, is left out (and so is
   anything after it that needs it). Questions not done yet come first, the mix of calculation marks follows the
   questions available, and two questions whose short recall parts ask nearly the same thing are never both picked
   unless the marks can't be reached without.
   The same seed always gives the same test. tools/topic/gen_exam.py counts the marks available the same way
   (exam-index.js "_test"; questions of 3 marks or more), so the student site can tell when a choice can't be filled.
   GRADE (John, 24 Dec): true = a test of 30 marks or more ends with an estimated grade; under 30, marks and % only.
   CHALLENGE (John, 28 Dec, from "challenge me"): whole questions with the most marks rated 4 or 5 first (focus = hard()).
  KINDS (John, 26 Dec: "choose the right kind of test"): a fair paper (balanced like the real thing, as above) or my weak spots
   (whole questions on what this student has lost marks on, flagged or done badly first) or reattempt questions (only
   questions they lost marks on before, or flagged), each with the notes for every question beside it or not. John: with notes on, or on my weak spots, the grade shows on screen but isn't recorded; only a fair paper without notes counts. */
window.CosmosTest = (function () {
  "use strict";
  var GRADE = true;   // John, 24 Dec (card): a made test of 30 marks or more shows an estimated grade, like every timed paper
  /** TYPES (John, 26 Dec: "only long answer questions or calculation questions"): a test of one type of question keeps only
      those parts of each question. Long answers = written answers worth 4 marks or more. gen_exam.py counts them the same way ("_types"). */
  var WRITTEN = /^(extended response|explanation|explanation \(1 to 4 marks\)|experimental method|deduce and conclude)$/;
  function isType(p, type) { return !type || (type === "calc" ? p.type === "calculation" : type === "long" ? p.marks >= 4 && WRITTEN.test(p.type || "") : true); }
  function qOf(id) { return id.replace(/(Q\d+).*/, "$1"); }
  /** whole questions from these parts: [{q, parts, skip, marks, calc}] */
  function groups(parts, onPaper, type) {
    var by = {}, order = [];
    parts.forEach(function (p) { var q = qOf(p.id); if (!by[q]) { by[q] = []; order.push(q); } by[q].push(p); });
    return order.map(function (q) {
      var ps = by[q], keep = ps.filter(function (p) { return !onPaper(p) && isType(p, type); }), skip = ps.filter(function (p) { return onPaper(p) || !isType(p, type); }).map(function (p) { return p.id; });
      // a part that uses an earlier part's answer needs that part in the test too
      for (var changed = true; changed;) {
        changed = false;
        var have = keep.map(function (p) { return p.label; });
        keep = keep.filter(function (p) { var ok = (p.prev || []).every(function (e) { return have.indexOf(e.label) >= 0; }); if (!ok) { skip.push(p.id); changed = true; } return ok; });
      }
      var marks = keep.reduce(function (a, p) { return a + p.marks; }, 0);
      var calc = keep.filter(function (p) { return p.type === "calculation"; }).reduce(function (a, p) { return a + p.marks; }, 0);
      var dm = [0, 0, 0, 0, 0, 0]; keep.forEach(function (p) { dm[p.d || 3] += p.marks; });   // marks at each difficulty (John's ratings, 1 easiest to 5 hardest)
      return { q: q, parts: keep, skip: skip, marks: marks, calc: calc, dm: dm };
    }).filter(function (g) { return g.marks > 0; });
  }
  function words(t) { return String(t || "").toLowerCase().replace(/\[\[[^\]]*\]\]|\*\*|[^a-z0-9 ]/g, " ").split(/\s+/).filter(function (w) { return w.length > 3; }); }
  function recall(g) { return g.parts.filter(function (p) { return p.marks <= 2 && /recall|definition/.test(p.type || ""); }).map(function (p) { return words(p.text); }); }
  function alike(a, b) { var s = {}, n = 0, u = 0; a.forEach(function (w) { s[w] = 1; }); b.forEach(function (w) { if (s[w] === 1) { n++; s[w] = 2; } }); u = a.length + b.length - n; return u ? n / u : 0; }
  function rnd(seed) { var x = 0; for (var i = 0; i < seed.length; i++) x = (x * 31 + seed.charCodeAt(i)) >>> 0; return function () { x = (x * 1664525 + 1013904223) >>> 0; return x / 4294967296; }; }
  /** pick whole questions to about `target` marks. done(id) says whether a part was answered before. not: key ideas that haven't been covered in
      school; a question with a part that needs one of them (its star, or also) is left out whole. gen_exam.py counts these the same way (exam-index.js "_sets"). */
  function build(parts, target, seed, onPaper, done, not, focus, type) {
    var best = null;
    for (var i = 0; i < 12; i++) {   // big questions picked first can leave a gap nothing fits: start again in another order (the same seed still gives the same test)
      var t = attempt(parts, target, i ? seed + "~" + i : seed, onPaper, done, not, i === 11, focus, type);   // last of all, two questions may ask for the same formula
      if (!best || t.marks > best.marks) best = t;
      if (best.marks >= least(target) || best.available < target) break;
    }
    return best;
  }
  function least(target) { return target >= (((window.CosmosStars || {}).RULES || {}).graded || 30) ? target : target - 1; }   // from 30 marks never short, so the grade rule is kept
  /** focus (weak spots): a question's score, 0 for nothing to work on; the highest come first and the mix of calculations matters less */
  function attempt(parts, target, seed, onPaper, done, not, repeats, focus, type) {
    var r = rnd(seed), gs = groups(parts, onPaper, type).filter(function (g) { return !(focus && focus.only) || focus(g) > 0; }).filter(function (g) { return g.marks >= (type ? 2 : 3) && !g.parts.some(function (p) { return [p.star].concat(p.also || []).some(function (s) { return (not || []).indexOf(s) >= 0; }); }); }), all = gs.reduce(function (a, g) { return a + g.marks; }, 0);
    var share = all ? gs.reduce(function (a, g) { return a + g.calc; }, 0) / all : 0;
    // DIFFICULTY (John, 28 Dec): a fair paper's marks follow the spread of ratings of the questions it is drawn from, like the real papers
    var dAll = [0, 0, 0, 0, 0, 0]; gs.forEach(function (g) { g.dm.forEach(function (m, k) { dAll[k] += m; }); });
    var dShare = dAll.map(function (m) { return all ? m / all : 0; }), dGot = [0, 0, 0, 0, 0, 0];
    function spread(g, n) { var e = 0; for (var k = 1; k <= 5; k++) e += Math.abs((dGot[k] + g.dm[k]) / n - dShare[k]); return e; }
    gs.forEach(function (g) { g.fresh = !g.parts.some(function (p) { return done(p.id); }); g.r = r(); g.rc = recall(g); g.f = focus ? focus(g) : 0; });
    var pick = [], got = 0, calc = 0, seen = [], over = 2;
    while (got < least(target)) {
      var best = null, bs = 1e9;
      gs.forEach(function (g) {
        if (g.used || got + g.marks > target + over) return;
        if (!repeats && g.rc.some(function (a) { return seen.some(function (b) { return alike(a, b) > 0.5; }); })) return;
        var sh = (calc + g.calc) / (got + g.marks), s = focus ? (g.f > 0 ? -g.f : 3) + 0.3 * Math.abs(sh - share) + g.r * (focus.fresh ? 2.5 : 1.2) + (focus.fresh && !g.fresh ? 2 : 0) : Math.abs(sh - share) + 0.8 * spread(g, got + g.marks) + (g.fresh ? 0 : 1) + g.r * 0.6;
        if (s < bs) { bs = s; best = g; }
      });
      if (!best) { if (over > 2) break; over = 10; continue; }   // few questions to choose from: a longer one rather than a test that falls short
      best.used = true; pick.push(best); got += best.marks; calc += best.calc; best.dm.forEach(function (m, k) { dGot[k] += m; }); seen = seen.concat(best.rc);
    }
    pick.sort(function (a, b) { return a.marks - b.marks || (a.q < b.q ? -1 : 1); });   // short questions first, as on a real paper
    return { qs: pick.map(function (g) { return g.q; }), skip: [].concat.apply([], pick.map(function (g) { return g.skip; })), marks: got, available: all, aimed: pick.filter(function (g) { return g.f > 0; }).reduce(function (a, g) { return a + g.marks; }, 0) };
  }
  /** a Challenge test's focus: the share of a question's marks rated 4 or 5, so the hardest come first */
  function hard() { var f = function (g) { return (g.dm[4] + g.dm[5]) / g.marks * 4; }; f.fresh = true; return f; }   // fresh: questions not done yet first, so each Challenge differs
  return { groups: groups, hard: hard, build: build, isType: isType, grade: function (kind) { return GRADE && (!kind || kind === "fair"); } };
})();
