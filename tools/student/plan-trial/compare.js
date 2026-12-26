/* The table in docs/plans/revision-plan-rules.md: today's planner beside the proposed rules, the average of three made-up students.
   Needs a server on the repo root, port 8123.   Run: node tools/student/plan-trial/compare.js */
const T = require('./run.js'), D3 = [0, 2, 5], base = { type: 'middle', start: '2026-12-28', end: '2027-05-25', R: { share: .25, first: 1 }, back: .35, half: 14 };
const Y10 = { end: '2028-05-23', examDate: '2028-05-23', taught: { 1: -1, 2: -1, 3: 45, 4: 110, 5: 180, 6: 270, 7: 330, 8: 390 } };     // days until school finishes each topic (made up)
const CASES = [['1 h (3 x 20 min)', { days: [0, 2, 4], len: 20 }], ['2 h (3 x 40 min)', { days: D3, len: 40 }], ['3 h (3 x 60 min)', { days: D3, len: 60 }], ['4 h 40 (40 min a day)', { days: [0, 1, 2, 3, 4, 5, 6], len: 40 }],
  ['weaker, 2 h', { type: 'weak', days: D3, len: 40 }], ['Double Award, 2 h', { route: '4SD0', days: D3, len: 40 }], ['six weeks missed, 2 h', { days: D3, len: 40, skip: [[45, 87]] }], ['Year 10, 2 x 40 min', Object.assign({ days: [2, 5], len: 40 }, Y10)]];
(async () => {
  for (const [name, o] of CASES) for (const rules of [null, {}]) {
    const l = (await Promise.all([1, 2, 3].map(seed => T.run(Object.assign({}, base, o, { rules, seed }))))).map(T.sum), av = k => Math.round(l.reduce((n, s) => n + s[k], 0) / 3);
    console.log(name.padEnd(24), rules ? 'new rules' : 'today    ', 'covered', av('covered'), 'of', l[0].ideas, '| marks', av('coveredMarks') + '%', '| strong', av('strong'), '|', l[0].byTopic);
  }
})();
