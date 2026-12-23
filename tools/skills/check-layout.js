// Layout check for a core-skill rung: walks every step of Learn and Test with the shared check (tools/check-page.js)
// at the shared sizes (check-page.js SIZES), saving a screenshot of each state.
// Serve mockups/lightkeeper on port 8765 (see docs/standards/review.md), then:
//   node tools/skills/check-layout.js [rung] [outdir]            e.g. node tools/skills/check-layout.js 8.3 /tmp/shots-full
// SKILLS_BASE overrides the folder address (default http://localhost:8765/skills/).
const { checkPage } = require('../check-page.js');
const RUNG = process.argv[2] || '8.3', OUT = process.argv[3] || '/tmp/shots-full';
const URL = (process.env.SKILLS_BASE || 'http://localhost:8765/skills/') + 'index.html#' + RUNG;

async function steps(p, shot) {
  const base = URL;
    const click = async sel => { const el = await p.$(sel); if (el) await el.click(); };
    await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForTimeout(500);
    await shot('1-rule'); await click('[data-act=next]');
    for (let h = 1; await p.$('[data-act=hnext]'); h++) { await shot('2-how-' + h); await click('[data-act=hnext]'); }
    await shot('2-how-last'); await click('[data-act=next]');
    for (let j = 0; j < 3; j++) {
      if (j === 0) await shot('3-recognise');
      await click(`[data-pick^="${j}:A"]`);
      if (j === 0) await shot('3-recognise-answered');
      await click('[data-act=nextq]');
    }
    await shot('4-spot'); await click('[data-pick="0:B"]');
    await shot('4-spot-answered'); await click('[data-act=nextq]');
    for (let q = 0; q < 5; q++) {
      if (q === 0) await shot('5-doit');
      await p.fill('input.tx', q < 2 ? '0.4' : '7'); await click('[data-act=check]');
      if (q === 0) await shot('5-doit-wrong');
      await click('[data-act=nextq]');
    }
    await shot('6-learn-result');
    await p.goto(base + '/test'); await p.waitForTimeout(300);
    await shot('7-test-start'); await click('[data-act=start]');
    for (let q = 0; q < 8; q++) {
      await shot('8-test-q' + (q + 1));
      if (await p.$('input.tx')) await p.fill('input.tx', '2'); else await click('[data-pick="' + q + ':B"]');
      await click('[data-act=tnext]');
    }
    for (const s of await p.$$('details.ritem summary')) await s.click();
    await shot('9-test-result');
    await p.goto(base + '/test'); await p.reload(); await p.waitForTimeout(300);   // same address, so reload to reach the locked start screen
    await shot('10-test-locked');
}

(async () => {
  const found = await checkPage(URL, { steps, out: OUT });
  found.forEach(f => console.log(f));
  console.log(found.length ? found.length + ' problems' : 'all layout checks passed');
  process.exit(found.length ? 1 : 0);
})();
