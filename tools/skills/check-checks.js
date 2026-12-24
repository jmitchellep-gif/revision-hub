// Layout check for the Skill checks (skills/checks-*.js): for each point, the start, every question and the marked
// result, with the shared check (tools/check-page.js) at its sizes. Serve the repo on port 8765, then:
//   node tools/skills/check-checks.js [point ...] [--out dir]      e.g. node tools/skills/check-checks.js S1.13
// SKILLS_BASE overrides the folder address (default http://localhost:8765/skills/).
const { checkPage } = require('../check-page.js');
const args = process.argv.slice(2), oi = args.indexOf('--out'), OUT = oi >= 0 ? args.splice(oi, 2)[1] : '/tmp/shots-checks';
global.window = {}; require('../../mockups/lightkeeper/skills/checks-s1.js');
const POINTS = args.length ? args : window.COSMOS_CHECK.S1.points;
const BASE = process.env.SKILLS_BASE || 'http://localhost:8765/skills/';
(async () => {
  let all = 0;
  for (const pt of POINTS) {
    const found = await checkPage(BASE + 'index.html#check/' + pt, { out: OUT + '/' + pt, steps: async (p, shot) => {
      await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForTimeout(400);
      await shot('0-start'); await p.click('[data-act=start]');
      for (let j = 0; await p.$('#main [data-act=tnext]'); j++) {
        if (await p.$('input.tx')) await p.fill('input.tx', j % 3 ? '7' : '0.25'); else await p.click(`[data-pick^="${j}:${j % 2 ? 'B' : 'A'}"]`);
        if (j < 2 || j === 9) await shot('q' + (j + 1));
        await p.click('#main [data-act=tnext]');
      }
      await shot('result');
      for (const d of await p.$$('#main details.ritem')) await d.evaluate(e => { e.open = true; });
      await shot('result-open');
    } });
    found.forEach(f => console.log(pt + ' ' + f)); all += found.length;
  }
  console.log(all ? all + ' problems' : 'all layout checks passed');
})();
