// Shared layout check for every Cosmos page (owner: core skills strand; rules in docs/standards/common.md, "The layout check").
// Loads a page at each laptop and phone size, saves a full-page screenshot of every state, and fails on the faults John
// has had to point out (docs/standards/corrections.md): small text, markers away from their scale, off-centre axis titles,
// = signs out of line, clipped or spilling text, text on top of text, and figures too small for their panel.
//
//   node tools/check-page.js <page address> [--steps file.js] [--out dir] [--sizes 1470x956,390x844]
//   node tools/check-page.js --self-test       (must report every kind of fault on a deliberately broken page)
//
// A steps file walks a page through its states:  module.exports = async (page, shot) => { await shot('start'); ... }
// Exit code 1 if anything fails. What each check measures:
//   size     text a student reads is at least 16 px; questions (.q or data-check="question") at least 20 px; figure text
//            at least 15 px as shown on screen (a figure shrunk on a phone shrinks its text)
//   marker   an arrow's tip (.g-mark) is within 3 px of its axis; its letter sits on the grid side
//   title    an axis title (.g-title) is centred on its axis within 3 px
//   equals   every = in a block of working (.work or data-check="working", the = in .weq; Spot the error .eqs) lines up within 1.5 px
//   fit      no sideways scroll; nothing clipped; nothing past the right edge; text never on top of other text
//   figure   a lone graph (svg.gfig) uses at least 45% of its panel on laptops and 85% on phones
// Pages mark their own parts with these classes, or with data-check attributes, so the check knows what to measure.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const SIZES = [[1470, 956], [1280, 700], [1180, 700], [390, 844]];

function audit() {
  const bad = [], main = document.querySelector('#main, main') || document.body;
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
  for (const q of main.querySelectorAll('.q, [data-check=question]')) if (vis(q) && parseFloat(getComputedStyle(q).fontSize) < 20) bad.push('size: question under 20px');
  // svg figures
  for (const svg of main.querySelectorAll('svg')) {
    if (!svg.viewBox || !svg.viewBox.baseVal || !svg.viewBox.baseVal.width || !svg.querySelector('text')) continue;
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
    if (svg.classList.contains('gfig') && !svg.closest('.copt')) {
      const box = svg.closest('.rb, .box') || main, bw = box.getBoundingClientRect().width;
      const need = laptop ? 0.45 : 0.85;
      if (sr.width < need * bw - 1) bad.push('figure: graph is ' + Math.round(100 * sr.width / bw) + '% of the box width (need ' + need * 100 + '%)');
    }
  }
  // overlaps: text-holding elements that sit on top of each other (outside figures)
  const leaves = [...main.querySelectorAll('*')].filter(el => vis(el) && !el.closest('svg') && [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()));
  const tb = leaves.map(el => { const rg = document.createRange(); rg.selectNodeContents(el); return { el, r: rg.getBoundingClientRect() }; }).filter(o => o.r.width && o.r.height);
  for (let i = 0; i < tb.length; i++) for (let j = i + 1; j < tb.length; j++) {
    const a = tb[i], b = tb[j]; if (a.el.contains(b.el) || b.el.contains(a.el)) continue;
    const ov = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left), oh = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
    if (ov > 2 && oh > 2) bad.push('fit: text "' + a.el.textContent.trim().slice(0, 25) + '" overlaps "' + b.el.textContent.trim().slice(0, 25) + '"');
  }
  // equals line up: measured on the = glyph itself, not its box
  const glyphX = e => { const rg = document.createRange(); rg.selectNodeContents(e); const r = rg.getBoundingClientRect(); return (r.left + r.right) / 2; };
  for (const w of main.querySelectorAll('.work, [data-check=working]')) {
    if (!vis(w)) continue;
    const xs = [...w.querySelectorAll('.weq')].filter(vis).map(glyphX);
    if (xs.length > 1 && Math.max(...xs) - Math.min(...xs) > 1.5) bad.push('equals: working "=" spread ' + (Math.max(...xs) - Math.min(...xs)).toFixed(1) + 'px');
  }
  for (const ol of main.querySelectorAll('ol.lines')) {
    const xs = [...ol.querySelectorAll('.eqs')].filter(vis).map(glyphX);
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

async function checkPage(url, opts = {}) {
  const sizes = opts.sizes || SIZES, out = opts.out || '/tmp/check-page', steps = opts.steps || (async (p, shot) => shot('page'));
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch(), found = [];
  for (const [w, h] of sizes) {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    p.on('console', m => { if (m.type() === 'error') found.push(w + ' console: ' + m.text()); });
    p.on('pageerror', e => found.push(w + ' console: ' + e.message));
    const shot = async name => {
      await p.waitForTimeout(150);
      await p.screenshot({ path: path.join(out, w + '-' + name + '.png'), fullPage: true });
      (await p.evaluate(audit)).forEach(x => found.push(w + ' ' + name + ': ' + x));
    };
    await p.goto(url); await p.waitForTimeout(400);
    await steps(p, shot, { width: w, url });
    await p.close();
  }
  await b.close();
  return found;
}

module.exports = { checkPage, audit, SIZES };

if (require.main === module) (async () => {
  const a = process.argv.slice(2), opt = k => { const i = a.indexOf(k); return i >= 0 ? a.splice(i, 2)[1] : undefined; };
  if (a[0] === '--self-test') {
    const page = 'file://' + path.join(__dirname, 'check-page-selftest.html');
    const found = await checkPage(page, { sizes: [[1180, 700]], out: '/tmp/check-page-selftest' });
    const kinds = ['size:', 'marker:', 'title:', 'equals:', 'fit: page scrolls', 'fit: clipped', 'fit: text', 'figure:'];
    const missed = kinds.filter(k => !found.some(f => f.includes(' ' + k)));
    found.forEach(f => console.log('  caught  ' + f));
    console.log(missed.length ? 'SELF-TEST FAILED: no fault reported for ' + missed.join(', ') : 'self-test passed: every kind of fault was caught');
    process.exit(missed.length ? 1 : 0);
  }
  const steps = opt('--steps'), out = opt('--out'), sizes = opt('--sizes');
  const found = await checkPage(a[0], {
    steps: steps ? require(path.resolve(steps)) : undefined, out,
    sizes: sizes ? sizes.split(',').map(s => s.split('x').map(Number)) : undefined });
  found.forEach(f => console.log(f));
  console.log(found.length ? found.length + ' problems' : 'all layout checks passed');
  process.exit(found.length ? 1 : 0);
})();
