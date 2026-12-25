// Every question kind of the Data and graphs stars, forced one by one into Learn at the three laptop sizes: Next and the white panel
// stay on screen after a wrong answer, and nothing is cut off at the panel edge. Serve the repo root on 8766 (or set SKILLS_BASE), then:
//   node tools/skills/check-every-kind.js
const { chromium } = require('playwright');
const B = (process.env.SKILLS_BASE || 'http://localhost:8766/mockups/lightkeeper/skills/') + 'index.html';
const ALL = { K1: ['S1.1', 'S1.2', 'S1.3'], K2: ['S1.4', 'S1.5', 'S1.6', 'S1.7', 'S1.8', 'S1.9'], K3: ['S1.10', 'S1.11', 'S1.12'], K4: ['S1.13', 'S1.14', 'S1.15'], K5: ['S1.16', 'S1.17'], K6: ['S1.18', 'S1.19'], K7: ['S2.1', 'S2.2', 'S2.3', 'S2.4'], K8: ['S2.5', 'S2.6', 'S2.7', 'S2.8'], K9: ['S2.9', 'S2.10', 'S2.11'], K10: ['S2.12', 'S2.13', 'S2.14'], K11: ['S4.1', 'S4.2', 'S4.3'], K12: ['S4.4', 'S4.5', 'S4.6'], K15: ['S4.7', 'S4.8', 'S4.9'], K13: ['S3.1', 'S3.2', 'S3.3'], K14: ['S3.4', 'S3.5', 'S3.6'] };
const RIGHT = !!process.env.RIGHT;
const GROW = (process.env.GROW || 'K11,K12,K15,K13,K14').split(','), CHECK = (process.env.CHECK || 'K11,K12,K15,K13,K14').split(',');   // stars held to "the panel never grows" and walked in the Star check too
const STARS = process.env.STARS ? Object.fromEntries(process.env.STARS.split(',').map(k => [k, ALL[k]])) : ALL;   // STARS=K11,K12 SEEDS=12 SIZES='[[1180,640]]' to look harder at a few
(async () => {
  const b = await chromium.launch(); const bad = [];
  for (const [W, H] of (process.env.SIZES ? JSON.parse(process.env.SIZES) : [[1180, 640], [1280, 700], [1470, 720]])) {
    const p = await b.newPage({ viewport: { width: W, height: H } });
    for (const k of Object.keys(STARS)) {
      await p.goto(B + '#star/' + k); await p.waitForTimeout(300);
      const list = await p.evaluate(pts => { const C = window.COSMOS_CHECK, out = []; pts.forEach(pt => Object.keys(C[pt].T).forEach(t => out.push([pt, t]))); return out; }, STARS[k]);
      for (let seed = 0; seed < (+process.env.SEEDS || 3); seed++) for (let i = 0; i < list.length; i += 5) {
        const chunk = list.slice(i, i + 5);
        await p.evaluate(([k, chunk, seed]) => { localStorage.clear(); const C = window.COSMOS_CHECK; let s = 7 + seed * 101; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
          C.STARS[k].items = () => (window.__its = chunk.map(([pt, t]) => C[pt].T[t](r))); }, [k, chunk, seed]);
        await p.evaluate(() => { location.hash = '#x'; }); await p.waitForTimeout(50);
        await p.evaluate(k => { location.hash = '#star/' + k; }, k); await p.waitForTimeout(250);
        for (let j = 0; j < chunk.length; j++) {
          const m0 = await p.evaluate(() => { const bx = document.querySelector('#main .box'); return bx ? bx.getBoundingClientRect().bottom : 0; });
          if (await p.$('#main [data-place]')) { const bb = await p.locator('#main [data-place]').boundingBox(); await p.mouse.click(bb.x + bb.width * 0.37, bb.y + bb.height * 0.52); }
          else if (await p.$('#main input.tx:not([disabled])')) await p.fill('#main input.tx', '7');
          else { const opts = await p.$$('#main [data-pick]'), key = RIGHT && await p.evaluate(j => window.__its && window.__its[j] && window.__its[j].answer, j);
            const pick = key ? await p.$('#main [data-pick$=":' + key + '"]') : null;
            await (pick || opts[opts.length > 1 ? (j + seed + 1) % opts.length : 0]).click(); }   // RIGHT=1 always picks the right answer, so every reason is seen in place   // a different choice each time, first and last too
          const c = await p.$('#main [data-act=check]'); const y0 = c ? (await c.boundingBox()).y : null;
          if (c) await c.click(); await p.waitForTimeout(80);
          if (c && W > 760) { const n1 = await p.$('#main [data-act=nextq]'); const y1 = n1 ? (await n1.boundingBox()).y : y0;
            if (Math.abs(y1 - y0) > 2) bad.push(`${W} ${chunk[j].join('-')}: the button moves ${Math.round(y1 - y0)} px when feedback opens`); }   // P16
          const m = await p.evaluate(() => { const n = document.querySelector('#main [data-act=nextq]'), bx = document.querySelector('#main .box'), q = document.querySelector('#main .q');
            const clip = [...document.querySelectorAll('#main .wl, #main .copt, #main .dtab')].some(e => e.scrollWidth > e.clientWidth + 1 || e.getBoundingClientRect().right > bx.getBoundingClientRect().right + 1);
            return { next: n ? n.getBoundingClientRect().bottom : 0, box: bx.getBoundingClientRect().bottom, clip, stem: q ? q.textContent.slice(0, 50) : '' }; });
          const id = chunk[j].join('-');
          if (m.next > H) bad.push(`${W} ${id}: Next ends ${Math.round(m.next)} (${m.stem})`);
          if (m0 > H + 0.5) bad.push(`${W} ${id}: panel ends ${Math.round(m0)} before answering`);
          else if (m.box > H + 0.5) bad.push(`${W} ${id}: panel ends ${Math.round(m.box)} after answering`);
          if (m.clip) bad.push(`${W} ${id}: something cut off at the panel edge`);
          if (W > 760 && m.box > m0 + 2 && GROW.includes(k)) bad.push(`${W} ${id}: the panel grows ${Math.round(m.box - m0)} px when feedback opens`);   // P16
          if (await p.evaluate(() => [...document.querySelectorAll('#main .fbw')].some(f => { const R = f.getBoundingClientRect().right; return [...f.querySelectorAll('*')].some(e => e.getBoundingClientRect().right > R + 1); })))
            bad.push(`${W} ${id}: feedback text runs out of its box`);
          if (await p.evaluate(() => [...document.querySelectorAll('#main .copt .cmk')].some(m => { const t = m.parentElement.querySelector('.ctext'); return t && m.getBoundingClientRect().left - t.getBoundingClientRect().right < 8 && m.getBoundingClientRect().top < t.getBoundingClientRect().bottom; })))
            bad.push(`${W} ${id}: the tick or cross touches its choice`);
          const n = await p.$('#main [data-act=nextq]'); if (n) await n.click(); await p.waitForTimeout(80);
        }
        if (W > 760 && CHECK.includes(k)) {   // the same questions in the Star check, where the card and choices sit side by side with no feedback
          await p.evaluate(() => { location.hash = '#x'; }); await p.waitForTimeout(50);
          await p.evaluate(k => { location.hash = '#star/' + k + '/check'; }, k); await p.waitForTimeout(250);
          const st = await p.$('#main [data-act=start]'); if (st) { await st.click(); await p.waitForTimeout(150); }
          for (let j = 0; j < chunk.length; j++) {
            const opts = await p.$$('#main [data-pick]'); if (!opts.length) break; await opts[(j + seed) % opts.length].click(); await p.waitForTimeout(40);
            if (await p.evaluate(() => { const st = document.querySelector('#main .btn.stop'), q = document.querySelector('#main .qside > .q'); if (!st || !q) return false;
              const a = st.getBoundingClientRect(), b = q.getBoundingClientRect(); return b.top < a.bottom && b.right > a.left && b.left < a.right; }))
              bad.push(`${W} ${chunk[j].join('-')}: Stop sits on the question in the Star check`);
            const m = await p.evaluate(() => { const n = document.querySelector('#main [data-act=tnext]'), bx = document.querySelector('#main .box');
              return { next: n ? n.getBoundingClientRect().bottom : 0, box: bx.getBoundingClientRect().bottom }; });
            const id = chunk[j].join('-');
            if (m.next > H) bad.push(`${W} ${id}: Star check Next ends ${Math.round(m.next)}`);
            else if (m.box > H + 0.5) bad.push(`${W} ${id}: Star check panel ends ${Math.round(m.box)}`);
            const n = await p.$('#main [data-act=tnext]'); if (n) await n.click(); await p.waitForTimeout(60);
          }
        }
      }
    }
    await p.close();
  }
  const u = [...new Set(bad)]; console.log(u.length + ' problems'); u.forEach(x => console.log(x)); await b.close();
})();
