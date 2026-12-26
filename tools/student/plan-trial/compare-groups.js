/* The three groups against the agreed rules, for weaker made-up students. Server on the repo root, port 8123.
   Run: node tools/student/plan-trial/compare-groups.js */
const T = require('./run.js'), { ideas } = require('./groups.js');
const CASES = [['1 h', '4PH1', [0, 2, 4], 20], ['1 h 20', '4PH1', [2, 5], 40], ['2 h', '4PH1', [0, 2, 5], 40], ['Double Award, 1 h', '4SD0', [0, 2, 4], 20], ['Double Award, 2 h', '4SD0', [0, 2, 5], 40]];
(async () => { await Promise.all(CASES.map(async ([name, route, days, len]) => {
  const l = ideas(route), group = Object.fromEntries(l.map(o => [o.id, o.group])), E = l.reduce((n, o) => n + o.easy, 0), out = [];
  for (const [rule, R] of [['agreed rules', days.length * len < 90 ? { tiers: 4 } : {}], ['three groups', { group, sec: 80, keep: 1, cap: 3 }]]) {
    const runs = await Promise.all([1, 2, 3].map(seed => T.run({ type: 'weak', route: route === '4SD0' ? route : undefined, start: '2026-12-28', end: '2027-05-25', R: Object.assign({ share: .25, first: 1 }, R), rules: {}, back: .35, half: 14, seed, days, len })));
    const av = f => runs.reduce((n, r) => n + l.reduce((m, o) => m + f(o, r.L[o.id], r.V[o.id]), 0), 0) / 3;
    out.push([name, rule, 'fundamentals known well', Math.round(av((o, k) => o.group === 1 && k.know >= .7)), '| ideas covered', Math.round(av((o, k, v) => k.stage >= 2 && v.marks >= 5)), '| easier marks', Math.round(100 * av((o, k) => o.easy * k.know) / E) + '%'].join(' '));
  } console.log(out.join('\n'));
})); process.exit(); })();
