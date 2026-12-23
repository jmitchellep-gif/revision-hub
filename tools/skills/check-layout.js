// Layout check for a core-skill rung: walks every step of Learn and Test with the shared check (tools/check-page.js)
// at the shared sizes (check-page.js SIZES), saving a screenshot of each state.
// Serve mockups/lightkeeper on port 8765 (see docs/standards/review.md), then:
//   node tools/skills/check-layout.js [rung] [outdir]            e.g. node tools/skills/check-layout.js 8.3 /tmp/shots-full
// SKILLS_BASE overrides the folder address (default http://localhost:8765/skills/).
const { checkPage } = require('../check-page.js');
const RUNG = process.argv[2] || '8.3', OUT = process.argv[3] || '/tmp/shots-full';
const URL = (process.env.SKILLS_BASE || 'http://localhost:8765/skills/') + 'index.html#' + RUNG;

async function steps(p, shot, ctx) {
  const base = URL, click = async sel => { const el = await p.$(sel); if (el) await el.click(); };
  // answer whatever the question asks for: a choice, a typed reading or a cross on the grid
  const answer = async (j, wrong) => {
    if (await p.$('#main [data-place]')) { const b = await p.locator('#main [data-place]').boundingBox(); await p.mouse.click(b.x + b.width * 0.37, b.y + b.height * 0.52); }
    else if (await p.$('input.tx')) await p.fill('input.tx', wrong ? '0.4' : '7');
    else await click(`[data-pick^="${j}:${wrong ? 'B' : 'A'}"]`);
  };
  await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForTimeout(500);
  await shot('1-rule'); await click('[data-act=next]');
  for (let h = 1; await p.$('[data-act=hnext]'); h++) { await shot('2-how-' + h); await click('[data-act=hnext]'); }
  await shot('2-how-last'); await click('[data-act=next]');
  const names = ['3-recognise', '4-spot', '5-doit'];
  const onStep = () => p.evaluate(() => { const e = document.querySelector('.step.on .sn'); return e ? +e.textContent - 1 : -1; });
  for (let step = 2; step <= 4; step++) {
    const nm = names[step - 2];
    for (let j = 0; (await onStep()) === step && await p.$('#main [data-check=question]'); j++) {
      if (j === 0) await shot(nm);
      // nothing beside the question may move when it is answered (correction from the revision exercises, 22 Dec)
      const before = await ctx.pos('#main .qside .q');
      await answer(j, step === 4 && j < 2);
      if (j === 0 && await p.$('#main [data-place]')) await shot(nm + '-placed');
      await click('[data-act=check]');
      if (j === 0) { await shot(nm + '-answered'); await ctx.same(nm + ' answered', before, '#main .qside .q'); }
      if (!(await p.$('[data-act=nextq]'))) break;
      await click('[data-act=nextq]');
    }
  }
  await shot('6-learn-result');
  await p.goto(base + '/test'); await p.waitForTimeout(300);
  await shot('7-test-start'); await click('[data-act=start]');
  for (let q = 0; q < 8; q++) {
    await shot('8-test-q' + (q + 1));
    await answer(q, true);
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
