// Layout check for the core skill stars (skills/checks-*.js): for each built star, its Learn questions with their feedback, the Star
// check's start, questions and marked result, and a quick check, with the shared check (tools/check-page.js) at its sizes.
// Serve mockups/lightkeeper on port 8765 (or the repo root and set SKILLS_BASE), then:
//   node tools/skills/check-checks.js [star ...] [--out dir]      e.g. node tools/skills/check-checks.js K3
// SKILLS_BASE overrides the folder address (default http://localhost:8765/skills/).
const { checkPage } = require('../check-page.js');
const args = process.argv.slice(2), oi = args.indexOf('--out'), OUT = oi >= 0 ? args.splice(oi, 2)[1] : '/tmp/shots-checks';
global.window = {}; for (const f of ['graph-draw.js', 'rung-8-3.js', 'rung-8-4.js', 'checks-s1.js', 'checks-s2.js', 'checks-s3.js', 'checks-s4.js']) require('../../mockups/lightkeeper/skills/' + f);
const STARS = args.length ? args : Object.keys(window.COSMOS_CHECK.STARS);
const BASE = process.env.SKILLS_BASE || 'http://localhost:8765/skills/';
const answer = async (p, j) => { if (await p.$('#main [data-place]')) { const b = await p.locator('#main [data-place]').boundingBox(); await p.mouse.click(b.x + b.width * 0.37, b.y + b.height * 0.52); }
  else if (await p.$('#main input.tx:not([disabled])')) await p.fill('#main input.tx', j % 3 ? '7' : '0.25'); else await p.click(`#main [data-pick^="${j}:${j % 2 ? 'B' : 'A'}"]`); };
(async () => {
  let all = 0;
  for (const k of STARS) {
    const found = [];
    // Learn: each question, then its feedback, then the score
    found.push(...await checkPage(BASE + 'index.html#star/' + k, { out: OUT + '/' + k + '-learn', steps: async (p, shot) => {
      await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForTimeout(400);
      for (let j = 0; j < 5; j++) {
        if (j < 2) await shot('q' + (j + 1));
        await answer(p, j); const c = await p.$('#main [data-act=check]'); if (c) await c.click();
        if (j < 3) await shot('q' + (j + 1) + '-marked');
        await p.click('#main [data-act=nextq]');
      }
      await shot('score');
    } }));
    // the Star check: start, questions, the marked result with every row open
    found.push(...await checkPage(BASE + 'index.html#star/' + k + '/check', { out: OUT + '/' + k + '-check', steps: async (p, shot) => {
      await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForTimeout(400);
      await shot('0-start'); await p.click('[data-act=start]');
      for (let j = 0; await p.$('#main [data-act=tnext]'); j++) {
        await answer(p, j); if (j < 2 || j === 9) await shot('q' + (j + 1));
        await p.click('#main [data-act=tnext]');
      }
      await shot('result');
      for (const d of await p.$$('#main details.ritem')) await d.evaluate(e => { e.open = true; });
      await shot('result-open');
    } }));
    // a lit star from yesterday: the quick check is open
    found.push(...await checkPage(BASE + 'index.html#star/' + k + '/check', { out: OUT + '/' + k + '-quick', steps: async (p, shot) => {
      await p.evaluate(k => { const t = Date.now() - 86400000 * 1.2; localStorage.clear();
        localStorage.setItem('lk-skills-results', JSON.stringify([{ id: k + '-test', star: k, kind: 'Star check', part: k, got: 6, of: 10, auto: true, date: '', t, asked: [] }])); }, k);
      await p.reload(); await p.waitForTimeout(400);
      await shot('0-start'); await p.click('[data-act=start]');
      for (let j = 0; await p.$('#main [data-act=tnext]'); j++) { await answer(p, j); await p.click('#main [data-act=tnext]'); }
      await shot('result');
    } }));
    found.forEach(f => console.log(k + ' ' + f)); all += found.length;
  }
  console.log(all ? all + ' problems' : 'all layout checks passed');
})();
