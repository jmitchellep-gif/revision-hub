// Layout check for core-skill rungs: walks every step of Learn and Test at each screen size,
// saves a screenshot of every state and measures the faults John has had to point out.
// Run from the repo root with the site served:  (cd mockups/lightkeeper && python3 -m http.server 8765)
//   node tools/skills/check-layout.js [rung] [outdir]      e.g. node tools/skills/check-layout.js 8.3 /tmp/shots-full
// Exits 1 if any check fails. Checks (each a past correction, 22 Dec):
//   size    student text at least 16 px; questions at least 20 px; graph numbers at least 15 px as shown
//   marker  an arrow's tip touches its axis, and its letter is on the grid side, not under the numbers
//   title   an axis title is centred under its scale (within 3 px)
//   equals  every "=" in a block of working (and in Spot the error lines) lines up (within 1.5 px)
//   fit     no sideways scroll, nothing clipped inside the box, no text overlapping other text in a figure
//   figure  a lone graph uses at least 45% of the box width on laptop sizes (at least 85% on phones)
const { chromium } = require('playwright');
const fs = require('fs');
const RUNG = process.argv[2] || '8.3', OUT = process.argv[3] || '/tmp/shots-full';
const BASE = (process.env.SKILLS_BASE || 'http://localhost:8765/skills/') + 'index.html#';
const SIZES = [[1470, 956], [1280, 700], [1180, 700], [390, 844]];
fs.mkdirSync(OUT, { recursive: true });

function audit() {
  const bad = [], main = document.querySelector('#main') || document.body;
  const vis = el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const W = innerWidth, laptop = W > 760;
  if (document.documentElement.scrollWidth > W + 1) bad.push('fit: page scrolls sideways (' + document.documentElement.scrollWidth + ' > ' + W + ')');
  // size: html text
  for (const el of main.querySelectorAll('p,span,b,label,button,a,li,div,h1,h2,h3,summary,input')) {
    if (!vis(el) || el.closest('svg')) continue;
    const own = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
    if (!own && el.tagName !== 'INPUT') continue;
    const fs = parseFloat(getComputedStyle(el).fontSize);
    if (fs < 16) bad.push('size: ' + fs + 'px text "' + el.textContent.trim().slice(0, 30) + '"');
  }
  for (const q of main.querySelectorAll('.q')) if (vis(q) && parseFloat(getComputedStyle(q).fontSize) < 20) bad.push('size: question under 20px');
  // svg figures
  for (const svg of main.querySelectorAll('svg.gfig')) {
    if (!vis(svg)) continue;
    const sr = svg.getBoundingClientRect(), scale = sr.width / svg.viewBox.baseVal.width;
    const texts = [...svg.querySelectorAll('text')];
    for (const t of texts) {
      const shown = parseFloat(getComputedStyle(t).fontSize) * scale;
      if (shown < 15) bad.push('size: graph text "' + t.textContent + '" shows at ' + shown.toFixed(1) + 'px');
    }
    const boxes = texts.map(t => ({ t: t.textContent, r: t.getBoundingClientRect() }));
    for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
      const a = boxes[i].r, b = boxes[j].r;
      if (a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1) bad.push('fit: graph text "' + boxes[i].t + '" overlaps "' + boxes[j].t + '"');
    }
    const ax = [...svg.querySelectorAll('line.g-ax')].find(l => l.getAttribute('y1') === l.getAttribute('y2'));
    for (const m of svg.querySelectorAll('.g-mark')) {
      if (!ax) break;
      const ay = ax.getBoundingClientRect().top, mr = m.getBoundingClientRect();
      if (Math.abs(mr.bottom - ay) > 3) bad.push('marker: arrow tip is ' + (mr.bottom - ay).toFixed(1) + 'px from its axis');
    }
    for (const l of svg.querySelectorAll('.g-let')) {
      if (!ax || !svg.querySelector('.g-arrow')) continue;
      if (l.getBoundingClientRect().top > ax.getBoundingClientRect().top) bad.push('marker: letter ' + l.textContent + ' sits below the axis');
    }
    const title = svg.querySelector('.g-title:not([transform])'), grid = svg.querySelector('.g-b, .g-s');
    if (title && ax) {
      const tr = title.getBoundingClientRect(), xr = ax.getBoundingClientRect();
      const d = (tr.left + tr.right) / 2 - (xr.left + xr.right) / 2;
      if (Math.abs(d) > 3) bad.push('title: axis title is ' + d.toFixed(1) + 'px off centre');
    }
    // figure size: a lone figure (not an option card)
    if (!svg.closest('.copt')) {
      const box = svg.closest('.rb, .box') || main, bw = box.getBoundingClientRect().width;
      const need = laptop ? 0.45 : 0.85;
      if (sr.width < need * bw - 1) bad.push('figure: graph is ' + Math.round(100 * sr.width / bw) + '% of the box width (need ' + need * 100 + '%)');
    }
  }
  // equals line up
  const eqx = sel => [...main.querySelectorAll(sel)].filter(vis).map(e => { const r = e.getBoundingClientRect(); return (r.left + r.right) / 2; });
  for (const w of main.querySelectorAll('.work')) {
    if (!vis(w)) continue;
    const xs = [...w.querySelectorAll('.weq')].filter(vis).map(e => { const r = e.getBoundingClientRect(); return (r.left + r.right) / 2; });
    if (xs.length > 1 && Math.max(...xs) - Math.min(...xs) > 1.5) bad.push('equals: working "=" spread ' + (Math.max(...xs) - Math.min(...xs)).toFixed(1) + 'px');
  }
  for (const ol of main.querySelectorAll('ol.lines')) {
    const xs = [...ol.querySelectorAll('.eqs')].filter(vis).map(e => { const r = e.getBoundingClientRect(); return (r.left + r.right) / 2; });
    if (xs.length > 1 && Math.max(...xs) - Math.min(...xs) > 1.5) bad.push('equals: Spot the error "=" spread ' + (Math.max(...xs) - Math.min(...xs)).toFixed(1) + 'px');
  }
  // clipped: an element whose content is wider than it is and hides the rest
  for (const el of main.querySelectorAll('*')) {
    if (!vis(el) || el.closest('svg')) continue;
    const cs = getComputedStyle(el);
    if (el.scrollWidth > el.clientWidth + 1 && /(hidden|auto|scroll|clip)/.test(cs.overflowX) && el.clientWidth > 0)
      bad.push('fit: clipped "' + el.textContent.trim().slice(0, 30) + '" (' + el.scrollWidth + ' > ' + el.clientWidth + ')');
  }
  // anything poking out of the main box
  const mr = main.getBoundingClientRect();
  for (const el of main.querySelectorAll('svg, .btn, .lbtn, .copt, .work, input')) {
    if (!vis(el)) continue;
    const r = el.getBoundingClientRect();
    if (r.right > mr.right + 1 || r.right > W) bad.push('fit: ' + el.tagName.toLowerCase() + '.' + (el.className.baseVal ?? el.className) + ' spills past the right edge');
  }
  return [...new Set(bad)];
}

(async () => {
  const b = await chromium.launch(); let fails = 0; const errs = [];
  for (const [w, h] of SIZES) {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    p.on('console', m => { if (m.type() === 'error') errs.push(w + ': ' + m.text()); });
    p.on('pageerror', e => errs.push(w + ': ' + e.message));
    const shot = async name => {
      await p.waitForTimeout(120);
      await p.screenshot({ path: `${OUT}/${w}-${name}.png`, fullPage: true });
      const bad = await p.evaluate(audit);
      bad.forEach(x => console.log(`${w} ${name}: ${x}`)); fails += bad.length;
    };
    const click = async sel => { const el = await p.$(sel); if (el) await el.click(); };
    await p.goto(BASE + RUNG); await p.evaluate(() => localStorage.clear()); await p.goto(BASE + RUNG); await p.waitForTimeout(500);
    await shot('1-rule'); await click('[data-act=next]');
    await shot('2-how'); await click('[data-act=next]');
    await shot('3-recognise');
    for (let j = 0; j < 3; j++) await click(`[data-pick^="${j}:A"]`);
    await shot('3-recognise-answered'); await click('[data-act=next]');
    await shot('4-spot'); await click('[data-pick="0:2"]'); await click('[data-act=check]');
    await shot('4-spot-answered'); await click('[data-act=next]');
    for (let q = 0; q < 5; q++) {
      if (q === 0) await shot('5-doit');
      await p.fill('input.tx', q < 2 ? '0.4' : '7'); await click('[data-act=check]');
      if (q === 0) await shot('5-doit-wrong');
      await click('[data-act=nextq]');
    }
    await shot('6-learn-result');
    await p.goto(BASE + RUNG + '/test'); await p.waitForTimeout(300);
    await shot('7-test-start'); await click('[data-act=start]');
    for (let q = 0; q < 8; q++) {
      await shot('8-test-q' + (q + 1));
      if (await p.$('input.tx')) await p.fill('input.tx', '2'); else await click('[data-pick="' + q + ':2"]');
      await click('[data-act=tnext]');
    }
    for (const s of await p.$$('details.ritem summary')) await s.click();
    await shot('9-test-result');
    await p.goto(BASE + RUNG + '/test'); await p.waitForTimeout(300);
    await shot('10-test-locked');
    await p.close();
  }
  await b.close();
  errs.forEach(e => console.log('console: ' + e));
  console.log((fails + errs.length) ? (fails + errs.length) + ' problems' : 'all layout checks passed');
  process.exit(fails + errs.length ? 1 : 0);
})();
