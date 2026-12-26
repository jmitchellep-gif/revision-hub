/* Follows a plan day by day with a made-up student: the live planner, or the trial rules (rules.js) with o.rules = {}. */
const B = require('./base.js');
module.exports.run = async function (o) {
  const [b, p] = await B.page(o.as || 'sam', o.route, o.start); await p.addScriptTag({ path: __dirname + '/student.js' }); await p.addScriptTag({ path: __dirname + '/rules.js' }); await p.evaluate(x => Object.assign(Rules.R, x || {}), o.R);
  const out = await p.evaluate(o => {
    const S = Stu, DAY = 864e5, st = Sim.make(o.type, o.seed || 1, S.STARS.map(x => x.id).concat(Array.from({ length: 15 }, (_, i) => 'K' + (i + 1)))), t0 = Date.now(), log = [], end = Date.parse(o.end + 'T01:00:00Z');
    Object.values(st.k).forEach(x => { x.half = o.half || 10; }); const V = {}; S.STARS.forEach(s => V[s.id] = { learn: 0, check: 0, quick: 0, exam: 0, marks: 0 });
    S.mine.target = { strong: 8, middle: 6, weak: 4 }[o.type]; S.mine.topic = 0; S.STARS.forEach(s => s.pts.forEach(q => { S.mine.ratings[q] = 3; }));
    if (o.test) { Plan.kit.P().tests = [Object.assign({ id: 't1', time: [0, 1, 2, 3, 4, 5, 6].map(d => o.days.includes(d) ? o.len : 0), from: Plan.kit.iso(Plan.kit.midnight()) }, o.test)]; }
    if (S.setExamYear) S.setExamYear(+o.end.slice(0, 4)); const sit = (got, of) => { const l = JSON.parse(localStorage.getItem('lk-papers') || '[]'); l.push({ id: 'TEST-0-' + st.n++, name: 'Mixed', who: S.id, got, of, t: Date.now() }); localStorage.setItem('lk-papers', JSON.stringify(l)); };
    Plan.kit.P().goals.phys = o.days.length * o.len;
    /* a point lost on a quiz becomes a weak point, as in player.js, until its corrections page is done */
    const weak = (s, got, of) => { if (o.weak === false) return; S.mine.weak = (got < of ? S.by[s].pts.slice(0, 1).map(pt => ({ pt, star: s, lost: of - got, of })) : []).concat(S.mine.weak.filter(w => w.star !== s)).slice(0, 6); };
    S.save(); if (o.examDate) Plan.kit.P().exams.forEach(e => { if (e.sj === 'phys') e.d = o.examDate; }); let early = {}; const mins = {}, mem = {}; let sess = 0;
    const row = (star, kind, got, of, more) => S.mine.results.push(Object.assign({ id: 'x' + st.n++, star, kind, got, of, t: Date.now(), auto: true }, more));
    function due(k, m) { mins[k] = (mins[k] || 0) + m; }
    function doStep(x, i) {
      const k = x.k, s = x.star; if (o.taught && s && (Date.now() - t0) / DAY < o.taught[S.by[s].t]) early[s] = 1; due(x.core ? 'core' : k, x.m); __set(Date.now() + x.m * 6e4);
      if (k === 'rest' || k === 'end' || k === 'rate') return;
      if (x.core) { const kk = /K\d+$/.exec(x.key)[0]; Sim.touch(st, kk, .5); if (k !== 'learn') { const n = x.m >= 10 ? 10 : 5, l = JSON.parse(localStorage.getItem('lk-skills-results') || '[]'); l.push({ id: 'k' + st.n++, star: kk, kind: 'Star check', got: Sim.score(st, kk, n), of: n, t: Date.now(), who: S.id }); localStorage.setItem('lk-skills-results', JSON.stringify(l)); } else { const l = JSON.parse(localStorage.getItem('lk-skills-results') || '[]'); l.push({ id: 'k' + st.n++, star: kk, kind: 'Star check', got: Sim.score(st, kk, 10), of: 10, t: Date.now(), who: S.id }); localStorage.setItem('lk-skills-results', JSON.stringify(l)); } return; }
      if (k === 'learn' || k === 'improve') { if (k === 'improve') { S.mine.weak = S.mine.weak.filter(w => w.star !== s); Sim.touch(st, s, st.T.learn * .6); V[s].learn++; return; } Sim.touch(st, s, st.T.learn); S.mine.learned[s] = Date.now(); V[s].learn++; return; }
      if (k === 'check' || k === 'review' || k === 'lab' && s) { if (k === 'lab') Sim.touch(st, s, st.T.learn * .4); const n = k === 'lab' ? 10 : S.checkLength(s), g = Sim.score(st, s, n); row(s, k === 'lab' ? 'Lab check' : 'Star check', g, n); weak(s, g, n); Sim.touch(st, s, o.back || .2); V[s][n > 5 ? 'check' : 'quick']++; return; }
      if (k === 'mixed') { x.run.stars.forEach(s => { const g = Sim.score(st, s, 5); row(s, 'Mixed practice', g, 5); weak(s, g, 5); Sim.touch(st, s, o.back || .2); V[s].quick++; }); return; }
      if (k === 'exam') { let n = Math.max(2, Math.floor(x.m / 2)), mk = Plan.marksOn(s); for (let j = 0; j < n; j += 2) { const w = Math.min(2, n - j); st.parts[s] = (st.parts[s] || 0) + 1; const g = Sim.score(st, s, w); row(s, 'Exam question', g, w, { part: s + '-1P-' + (st.parts[s] % Math.max(1, Math.floor(mk / 2))), auto: st.parts[s] % 4 !== 3 }); V[s].marks += w; } V[s].exam++; Sim.touch(st, s, o.back || .2); return; }
      if (k === 'set') { sit(8, 15); x.ids.forEach((q, i) => { row(q, 'Exam question', Sim.score(st, q, 2), 2, { part: q + '-1P-s' + st.n }); V[q].marks += 2; V[q].exam++; Sim.touch(st, q, .1); }); return; }
      if (k === 'diagnostic') { S.starsOf(x.t).forEach(q => { const g = Sim.score(st, q.id, 3); row(q.id, 'Diagnostic test', g, 3); V[q.id].quick++; }); return; }
      if (k === 'paper') { sit(15, 30); if (x.weak || window.PlanRules) { const X = Object.values(Rules.look()).sort((a, b) => a.tried - b.tried).slice(0, 40); for (let j = 0; j < 15; j++) { const q = X[Math.floor(st.r() * X.length)].s; row(q, 'Topic review', Sim.score(st, q, 2), 2); V[q].marks += 2; V[q].exam++; } return; } TestPlan.sat(); const l = (x.t ? S.starsOf(x.t) : S.STARS).slice(); for (let j = 0; j < 15; j++) { const q = l[Math.floor(st.r() * l.length)].id; row(q, 'Topic review', Sim.score(st, q, 2), 2); V[q].marks += 2; V[q].exam++; } return; }
      log.push('?' + k);
    }
    for (let d = 0; ; d++) {
      const day = t0 + d * DAY; if (day >= end) break; const dow = (new Date(day).getDay() + 6) % 7; if (!o.days.includes(dow)) continue; if (o.skip && o.skip.some(r => d >= r[0] && d < r[1])) continue;
      __set(day); if (o.taught && window.StudentSchool) { S.mine.school = {}; for (const t in o.taught) if (d >= o.taught[t]) S.mine.school[t] = { from: Plan.kit.iso(new Date(t0)), to: Plan.kit.iso(new Date(t0 + Math.max(0, o.taught[t]) * DAY)) }; } S.save(); const seq = o.rules && o.test ? Rules.test(o.len, { topic: o.test.topic, total: o.total }, mem) : o.rules ? Rules.build(o.len, Object.assign({ exam: end, from: t0, taught: o.taught }, o.rules), mem) : Plan.build(o.len); sess++; if (o.verbose && (o.vfrom ? d >= o.vfrom : sess <= o.verbose)) log.push(new Date().toDateString().slice(0, 10) + ': ' + seq.map(x => x.k + ' ' + (x.star || x.name || '') + ' ' + x.m).join(' | '));
      seq.forEach(doStep); if (S.mine.sessions === undefined) S.mine.sessions = []; S.mine.sessions.push(Plan.kit.iso(new Date(day))); S.save();
    }
    __set(end); S.save(); const L = S.life(), M = Plan.marksOn;
    return { early: Object.keys(early).length, V, mins, sess, log, L: Object.fromEntries(S.STARS.map(s => [s.id, { t: s.t, n: s.n, stage: L[s.id].stage, fading: L[s.id].fading, open: L[s.id].open, know: Sim.know(st, s.id), marks: M(s.id), last: Math.max(0, ...S.onStar(s.id).map(r => r.t)) }])), end };
  }, o); await b.close(); return out;
};
module.exports.sum = function (r) {
  const S = Object.entries(r.L), tot = S.reduce((n, [, x]) => n + x.marks, 0), W = f => Math.round(100 * S.filter(f).reduce((n, [, x]) => n + x.marks, 0) / tot), N = f => S.filter(f).length, v = s => r.V[s];
  return { sess: r.sess, kept: N(([s, x]) => x.know >= .7), ideas: S.length, visited: N(([s]) => v(s).learn + v(s).check + v(s).quick + v(s).exam > 0), checked: N(([s]) => v(s).check > 0), past5: N(([, x]) => x.stage >= 2), strong: N(([, x]) => x.stage === 3), exam5: N(([s]) => v(s).marks >= 5), covered: N(([s, x]) => x.stage >= 2 && v(s).marks >= 5), visitedMarks: W(([s]) => v(s).learn + v(s).check + v(s).quick + v(s).exam > 0), coveredMarks: W(([s, x]) => x.stage >= 2 && v(s).marks >= 5), over: N(([s, x]) => v(s).marks > x.marks), last4wk: N(([, x]) => x.last > r.end - 28 * 864e5), know: +(100 * S.reduce((n, [, x]) => n + x.know * x.marks, 0) / tot).toFixed(0), byTopic: [1, 2, 3, 4, 5, 6, 7, 8].map(t => N(([s, x]) => x.t === t && v(s).learn + v(s).check + v(s).quick + v(s).exam > 0) + '/' + N(([, x]) => x.t === t)).join(' '), mins: r.mins, odd: r.log.filter(x => x[0] === '?').length };
};
