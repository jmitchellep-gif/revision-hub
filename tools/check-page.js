// Shared layout check for every Cosmos page (owner: core skills strand; rules in docs/standards/common.md, "The layout check").
// Loads a page at each laptop and phone size, saves a full-page screenshot of every state, and fails on the faults John
// has had to point out (docs/standards/corrections.md): small text, markers away from their scale, off-centre axis titles,
// = signs out of line, clipped or spilling text, text on top of text, and figures too small for their panel.
//
//   node tools/check-page.js <page address> [--steps file.js] [--out dir] [--sizes 1470x956,390x844]
//   node tools/check-page.js --self-test       (must report every kind of fault on a deliberately broken page)
//
// A steps file walks a page through its states:  module.exports = async (page, shot, ctx) => { await shot('start'); ... }
//   ctx.pos(selector) records where those elements are; ctx.same(name, recorded, selector) fails if any has moved since
// Exit code 1 if anything fails. What each check measures:
//   size     text a student reads is at least 16 px (14-16 px on the caption size --fs-cap is only a note; under 14 always fails); questions (data-check="question") at least 20 px; figure text
//            at least 15 px as shown on screen (a figure shrunk on a phone shrinks its text)
//   marker   an arrow's tip (.g-mark) is within 3 px of its axis; its letter sits on the grid side
//   title    an axis title (.g-title) is centred on its axis within 3 px
//   equation an equation never wraps: no line break next to an operator, one word from one, or between a number and its unit
//   equals   every = in a block of working (.work or data-check="working", the = in .weq; Spot the error .eqs) lines up within 1.5 px
//   fit      no sideways scroll; nothing clipped; nothing past the right edge; text never on top of other text; graph text
//            never cut off by the figure's edge; a working label never wraps. Text that can't be seen (the back of a flip card,
//            a page inside a closed book) is left out: overlaps and clipping count only where both can be seen on screen
//   figure   small squares (and scope ticks) at least 12 px on laptops, 8 px on phones
//   title    (also) an axis title within 16 px of its numbers, x and y
//   page     the address that opened is the one asked for (a redirect fails)
//   figure   a lone graph (svg.gfig) uses at least 45% of its panel on laptops and 85% on phones
//   fit      (also) on a laptop a question page needs no scrolling: question, figure, answer (input, textarea, choices), feedback,
//            button (.after .btn, [data-commit], [data-done]) all in the first screen; text hidden in a box that scrolls doesn't count
//   fit      (also) a selected typing box's outline touches no text but its own; with ctx.same, nothing moves on answering
// Pages mark their own parts with these classes, or with data-check attributes, so the check knows what to measure.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
// laptop heights are what a real browser leaves once its own bars and the Dock are taken off (correction P15)
const SIZES = [[1470, 720], [1280, 700], [1180, 640], [390, 844]];

/* A question page must work without scrolling on a laptop (correction P15): with the page at the top, the question,
   its figure, the answer (box or choices), any feedback and the main button all end inside the screen. */
function noScroll() {
  if (innerWidth <= 760) return [];
  const qs = [...document.querySelectorAll('[data-check=question]')].filter(e => e.getBoundingClientRect().height > 0);
  if (qs.length !== 1) return [];
  scrollTo(0, 0);
  const box = qs[0].closest('.qitem, section, main') || document.body, bad = [];
  const parts = [['question', qs[0]], ['figure', box.querySelector('svg.gfig, .qfig')], ['answer', box.querySelector('input, textarea, .copts')], ['written answer', document.querySelector('main textarea, #main textarea')],
    ['feedback', [...box.querySelectorAll('.fb, .say')].pop()], ['button', [...document.querySelectorAll('#main .after .btn, main .after .btn')].pop()],
    ['commit button', [...document.querySelectorAll('[data-commit]')].find(e => e.getBoundingClientRect().height)],
    ['done button', [...document.querySelectorAll('[data-done]')].find(e => e.getBoundingClientRect().height)]];
  for (const [name, el] of parts) {
    if (!el) continue;
    // a part inside a box that scrolls on its own is read by scrolling that box, not the page: only the box's own edge counts
    const r0 = el.getBoundingClientRect(); let bottom = r0.bottom;
    for (let e = el.parentElement; e && e !== document.body; e = e.parentElement) if (/(auto|scroll|hidden|clip)/.test(getComputedStyle(e).overflowY)) bottom = Math.min(bottom, e.getBoundingClientRect().bottom);
    const r = { height: r0.height, bottom };
    if (r.height && r.bottom > innerHeight + 1) bad.push('fit: needs scrolling: the ' + name + ' ends at ' + Math.round(r.bottom) + 'px on a ' + innerHeight + 'px screen');
  }
  return bad;
}

async function audit() {
  const bad = [], notes = [], main = document.querySelector('#main, main') || document.body;
  // the closed part of a <details> is laid out but never painted, so it counts as hidden
  const shut = el => { const d = el.closest('details:not([open])'); return !!d && !el.closest('summary'); };
  const vis = el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden' && !shut(el); };
  const W = innerWidth, laptop = W > 760;
  const txt = el => el.textContent.trim().replace(/\s+/g, ' ').slice(0, 30);
  const textRect = el => { const rg = document.createRange(); rg.selectNodeContents(el); return rg.getBoundingClientRect(); };
  // Is any part of this element actually on screen, not hidden behind something (the back of a flip card, a page inside a
  // closed book)? Scrolls it into view and asks the browser what is on top at a few points.
  async function seen(el) {
    const col = getComputedStyle(el).color; if (/^rgba\(.*,\s*0\)$/.test(col) || col === 'transparent') return false;   // text drawn elsewhere (e.g. on a canvas)
    for (let e = el; e && e.nodeType === 1; e = e.parentElement) { const cs = getComputedStyle(e); if (+cs.opacity === 0 || cs.visibility === 'hidden') return false; }
    el.scrollIntoView({ block: 'center', inline: 'nearest' });
    const r = textRect(el);
    for (const [fx, fy] of [[0.5, 0.5], [0.15, 0.5], [0.85, 0.5], [0.5, 0.2], [0.5, 0.8]]) {
      const hit = document.elementFromPoint(r.left + fx * r.width, r.top + fy * r.height);
      if (hit && (hit === el || el.contains(hit) || hit.contains(el))) return true;
    }
    return false;
  }
  if (document.documentElement.scrollWidth > W + 1) bad.push('fit: page scrolls sideways (' + document.documentElement.scrollWidth + ' > ' + W + ')');
  // size: html text. Under 14 px always fails; 14-16 px on the site's caption size (--fs-cap) is a note, as tokens.css allows it.
  const cap = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--fs-cap')) || 0;
  for (const el of main.querySelectorAll('p,span,b,strong,em,label,button,a,li,div,h1,h2,h3,h4,summary,input,td,th,dt,dd')) {
    if (!vis(el) || el.closest('svg')) continue;
    const own = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
    if (!own && el.tagName !== 'INPUT') continue;
    const fs = parseFloat(getComputedStyle(el).fontSize);
    if (fs < 14 || (fs < 16 && fs !== cap)) bad.push('size: ' + fs + 'px text "' + txt(el) + '"');
    else if (fs < 16) notes.push('caption at ' + fs + 'px: "' + txt(el) + '"');
  }
  for (const q of main.querySelectorAll('[data-check=question]')) if (vis(q) && parseFloat(getComputedStyle(q).fontSize) < 20) bad.push('size: question under 20px "' + txt(q) + '"');
  // a label in a line of working must stay on one line
  for (const l of main.querySelectorAll('.wlhs, .lhs, [data-check=label]')) {
    if (!vis(l) || !l.textContent.trim()) continue;
    const lh = parseFloat(getComputedStyle(l).lineHeight) || parseFloat(getComputedStyle(l).fontSize) * 1.3;
    if (textRect(l).height > lh * 1.5) bad.push('fit: working label wraps "' + txt(l) + '"');
  }
  // svg figures
  for (const svg of main.querySelectorAll('svg')) {
    if (!svg.viewBox || !svg.viewBox.baseVal || !svg.viewBox.baseVal.width || !svg.querySelector('text, line.g-s, line.sc-t')) continue;   // a figure with no words (an oscilloscope) still has squares to count
    if (!vis(svg)) continue;
    const sr = svg.getBoundingClientRect(), scale = sr.width / svg.viewBox.baseVal.width;
    const texts = [...svg.querySelectorAll('text')].filter(t => getComputedStyle(t).display !== 'none');
    for (const t of texts) {
      const shown = parseFloat(getComputedStyle(t).fontSize) * scale;
      if (shown < 15) bad.push('size: graph text "' + t.textContent + '" shows at ' + shown.toFixed(1) + 'px');
      const tr = t.getBoundingClientRect();
      if (tr.left < sr.left - 1 || tr.right > sr.right + 1 || tr.top < sr.top - 1 || tr.bottom > sr.bottom + 1) bad.push('fit: graph text "' + t.textContent + '" cut off at the edge of its figure');
    }
    const boxes = texts.map(t => ({ t: t.textContent, r: t.getBoundingClientRect() }));
    for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
      const a = boxes[i].r, b = boxes[j].r;
      if (a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1) bad.push('fit: graph text "' + boxes[i].t + '" overlaps "' + boxes[j].t + '"');
    }
    // small squares (and an oscilloscope's minor ticks, .sc-t) big enough to count: 12 px on laptops, 8 px on phones
    const sm = [...svg.querySelectorAll('line.g-s, line.sc-t')].filter(l => l.getAttribute('y1') !== l.getAttribute('y2')).map(l => l.getBoundingClientRect().left).sort((a, b) => a - b);
    if (sm.length > 2) {
      let gap = Infinity; for (let i = 1; i < sm.length; i++) if (sm[i] - sm[i - 1] > 0.5) gap = Math.min(gap, sm[i] - sm[i - 1]);
      const need = laptop ? 12 : 8;
      if (gap < need) bad.push('figure: small squares are ' + gap.toFixed(1) + 'px wide (need ' + need + ')');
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
    const title = svg.querySelector('.g-title:not([transform])');
    if (title && ax) {
      const tr = title.getBoundingClientRect(), xr = ax.getBoundingClientRect();
      const d = (tr.left + tr.right) / 2 - (xr.left + xr.right) / 2;
      if (Math.abs(d) > 3) bad.push('title: axis title is ' + d.toFixed(1) + 'px off centre');
      const nums = texts.filter(t => t.classList.contains('g-num') && t.getAttribute('text-anchor') === 'middle');
      if (nums.length) { const gap = tr.top - Math.max(...nums.map(n => n.getBoundingClientRect().bottom)); if (gap > 16) bad.push('title: axis title is ' + gap.toFixed(0) + 'px below its numbers'); }
    }
    const yt = svg.querySelector('.g-title[transform]');
    if (yt) {
      const yn = texts.filter(t => t.classList.contains('g-num') && t.getAttribute('text-anchor') === 'end');
      if (yn.length) { const gap = Math.min(...yn.map(n => n.getBoundingClientRect().left)) - yt.getBoundingClientRect().right; if (gap > 16) bad.push('title: y-axis title is ' + gap.toFixed(0) + 'px from its numbers'); }
    }
    // figure size: a lone figure (not an option card)
    if (svg.classList.contains('gfig') && !svg.closest('.copt')) {
      const box = svg.closest('.rb, .box') || main, bw = box.getBoundingClientRect().width;
      const need = laptop ? 0.45 : 0.85;
      const fw = svg.closest('.trio') ? svg.closest('.trio').getBoundingClientRect().width : sr.width;   // small graphs side by side count as one figure
      if (fw < need * bw - 1) bad.push('figure: graph is ' + Math.round(100 * fw / bw) + '% of the box width (need ' + need * 100 + '%)');
    }
  }
  // overlaps: text-holding elements that sit on top of each other (outside figures), when both can really be seen
  const leaves = [...main.querySelectorAll('*')].filter(el => vis(el) && !el.closest('svg') && [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()));
  const tb = leaves.map(el => ({ el, r: textRect(el) })).filter(o => o.r.width && o.r.height);
  // the part of some text left showing once its own box and every parent that scrolls or clips have cut it down
  function cut(el, r) {
    let o = { left: r.left, right: r.right, top: r.top, bottom: r.bottom };
    for (let e = el; e && e !== document.body; e = e.parentElement) {
      const cs = getComputedStyle(e); if (!/(hidden|auto|scroll|clip)/.test(cs.overflowX + cs.overflowY)) continue;
      const p = e.getBoundingClientRect();
      o = { left: Math.max(o.left, p.left), right: Math.min(o.right, p.right), top: Math.max(o.top, p.top), bottom: Math.min(o.bottom, p.bottom) };
    }
    return o;
  }
  const shown = (el, r) => { const c = cut(el, r); return c.right - c.left > 2 && c.bottom - c.top > 2; };
  const pairs = [];
  for (let i = 0; i < tb.length; i++) for (let j = i + 1; j < tb.length; j++) {
    const a = tb[i], b = tb[j]; if (a.el.contains(b.el) || b.el.contains(a.el)) continue;
    // a text box reaches well above and below the letters (line height), so compare the letters themselves: about
    // 0.4 of the font size either side of the box's middle. Stacked lines set tight, like a nuclide's numbers, then pass.
    const ink = o => { const f = 0.4 * parseFloat(getComputedStyle(o.el).fontSize), m = (o.r.top + o.r.bottom) / 2; return { top: Math.max(o.r.top, m - f), bottom: Math.min(o.r.bottom, m + f) }; };
    const ia = ink(a), ib = ink(b), slack = 1;
    const ov = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left), oh = Math.min(ia.bottom, ib.bottom) - Math.max(ia.top, ib.top);
    if (ov > 2 && oh > slack && shown(a.el, a.r) && shown(b.el, b.r)) {   // only where both can be seen: a box that scrolls or clips hides the rest
      const ca = cut(a.el, a.r), cb = cut(b.el, b.r);
      if (Math.min(ca.right, cb.right) - Math.max(ca.left, cb.left) > 2 && Math.min(ca.bottom, cb.bottom, ia.bottom, ib.bottom) - Math.max(ca.top, cb.top, ia.top, ib.top) > slack) pairs.push([a.el, b.el]);
    }
  }
  // clipped: an element whose content is wider than it is and hides the rest
  const clipped = [...main.querySelectorAll('*')].filter(el => {
    if (!vis(el) || el.closest('svg') || !el.textContent.trim()) return false;
    const cs = getComputedStyle(el);
    return el.scrollWidth > el.clientWidth + 1 && /(hidden|auto|scroll|clip)/.test(cs.overflowX) && el.clientWidth > 0;
  });
  const y0 = scrollY;
  // while testing what is on top, everything must answer the test, including layers set to ignore the mouse
  const pe = document.createElement('style'); pe.textContent = '*{pointer-events:auto!important}'; document.head.appendChild(pe);
  for (const [a, b] of pairs.slice(0, 200)) if (await seen(a) && await seen(b)) bad.push('fit: text "' + txt(a) + '" overlaps "' + txt(b) + '"');
  for (const el of clipped.slice(0, 200)) if (await seen(el)) bad.push('fit: clipped "' + txt(el) + '" (' + el.scrollWidth + ' > ' + el.clientWidth + ')');
  pe.remove(); scrollTo(0, y0);
  // an equation never breaks across lines, at any width (John, 15, 16 and 23 Dec: "any equations always must be on one
  // line"). A line break is in an equation when an operator sits next to it, or one word away (the number or name it
  // joins), or it parts a number from its unit.
  const OPS = /^[=+−×÷→≈<>≤≥-]$/, NUMB = /^\(?[−-]?\d[\d.,]*\)?[.,]?$/, UNIT = new RegExp('^(?:' + ['[kMGmcµμn]?(?:m|g|s|A|V|W|J|N|Hz|Pa|Ω|C|K|eV|Bq|Wh)', 'kWh', 'h', 'min', 'mol', 'Sv', 'dB', 'ly', 'pc', 'AU',
    '°C?', '%', 'm\\/s²?', 'm\\/s\\/s', 'km\\/h', 'mph', 'kg\\/m³', 'g\\/cm³', 'N\\/kg', 'N\\/m²?', 'J\\/kg(?: ?°C)?', 'J\\/s', 'm²', 'm³', 'cm²', 'cm³', 'mm²'].join('|') + ')[.,;:)]?$');
  const wk2 = document.createTreeWalker(main, NodeFilter.SHOW_TEXT); let tn;
  while ((tn = wk2.nextNode())) {
    const tx = tn.data; if (!/[=+−×÷→]|\d \S/.test(tx) || tn.parentElement.closest('svg, script, style, textarea') || !vis(tn.parentElement)) continue;
    const toks = []; tx.replace(/\S+/g, (w, at) => { toks.push({ w, at }); return w; });
    if (toks.length < 2) continue;
    const top = i => { const R = document.createRange(); R.setStart(tn, toks[i].at); R.setEnd(tn, toks[i].at + 1); const q = R.getClientRects()[0]; return q ? q.top : null; };
    let prev = top(0);
    for (let i = 1; i < toks.length; i++) {
      const t = top(i); if (t == null || prev == null) { prev = t; continue; }
      if (t > prev + 4) {   // the line breaks between token i-1 and token i
        const w = k => (toks[k] ? toks[k].w : ''), op = k => OPS.test(w(k).replace(/[(),.]/g, ''));
        const ends = k => /[.:;!?]$/.test(w(k));   // a sentence ends here, so the equation starts on the new line
        // a short symbol starting a new line after a word ("when | P = 24 W") is where the equation begins, not a break in it
        const starts = (/^[A-Za-zλρΔ]{1,3}$/.test(w(i)) || NUMB.test(w(i))) && !NUMB.test(w(i - 1)) && !op(i - 1) && /[a-z,:]$/.test(w(i - 1));
        if (op(i - 1) || op(i) || (op(i - 2) && !ends(i - 1)) || (op(i + 1) && !ends(i - 1) && !starts) || (NUMB.test(w(i - 1)) && UNIT.test(w(i)))) {
          bad.push('equation: breaks across lines at "' + toks.slice(Math.max(0, i - 3), i).map(o => o.w).join(' ') + ' | ' + toks.slice(i, i + 3).map(o => o.w).join(' ') + '"'); break; }
      }
      prev = t;
    }
  }
  // equals line up: measured on the = glyph itself, not its box
  const glyphX = e => { const r = textRect(e); return (r.left + r.right) / 2; };
  for (const w of main.querySelectorAll('.work, [data-check=working]')) {
    if (!vis(w)) continue;
    const xs = [...w.querySelectorAll('.weq')].filter(vis).map(glyphX);
    if (xs.length > 1 && Math.max(...xs) - Math.min(...xs) > 1.5) bad.push('equals: working "=" spread ' + (Math.max(...xs) - Math.min(...xs)).toFixed(1) + 'px');
  }
  for (const ol of main.querySelectorAll('ol.lines')) {
    const xs = [...ol.querySelectorAll('.eqs')].filter(vis).map(glyphX);
    if (xs.length > 1 && Math.max(...xs) - Math.min(...xs) > 1.5) bad.push('equals: Spot the error "=" spread ' + (Math.max(...xs) - Math.min(...xs)).toFixed(1) + 'px');
  }
  // a selected box's outline never reaches the words beside it (correction, revision exercises 22 Dec): focus each
  // typing box in turn and look for any text, other than its own, that its outline would touch
  const was = document.activeElement;
  for (const i of main.querySelectorAll('input[type=text], input:not([type]), input[inputmode], textarea')) {
    if (!vis(i) || i.disabled) continue;
    i.focus({ preventScroll: true });
    const cs = getComputedStyle(i), g = cs.outlineStyle === 'none' ? 0 : (parseFloat(cs.outlineWidth) || 0) + (parseFloat(cs.outlineOffset) || 0), b = i.getBoundingClientRect();
    const wk = document.createTreeWalker(main, NodeFilter.SHOW_TEXT); let t;
    while ((t = wk.nextNode())) {
      if (!t.data.trim() || i.contains(t) || t.parentElement.closest('svg, option, script, style') || !vis(t.parentElement)) continue;
      const R = document.createRange(); R.selectNodeContents(t);
      for (const q0 of R.getClientRects()) { const q = cut(t.parentElement, q0);   // only the part not hidden by a box that scrolls
        if (q.right - q.left > 1 && q.bottom - q.top > 1 && q.left < b.right + g + 1 && q.right > b.left - g - 1 && q.top + 3 < b.bottom + g && q.bottom - 3 > b.top - g) {
          bad.push('fit: the outline of a selected box touches "' + t.data.trim().slice(0, 25) + '"'); break; } }
    }
  }
  if (was && was.focus) was.focus({ preventScroll: true }); else document.activeElement && document.activeElement.blur();
  // anything poking out of the main box
  const mr = main.getBoundingClientRect();
  for (const el of main.querySelectorAll('svg, .btn, .lbtn, .copt, .work, input')) {
    if (!vis(el)) continue;
    const r = el.getBoundingClientRect();
    if (r.right > mr.right + 1 || r.right > W) bad.push('fit: ' + el.tagName.toLowerCase() + '.' + (el.className.baseVal ?? el.className) + ' spills past the right edge');
  }
  return { bad: [...new Set(bad)], notes: [...new Set(notes)] };
}

async function checkPage(url, opts = {}) {
  const sizes = opts.sizes || SIZES, out = opts.out || '/tmp/check-page', steps = opts.steps || (async (p, shot) => shot('page'));
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch(), found = [], notes = [];
  for (const [w, h] of sizes) {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    p.on('console', m => { if (m.type() === 'error') found.push(w + ' console: ' + m.text() + (m.location() && m.location().url ? ' (' + m.location().url.replace(/^https?:\/\/[^/]+/, '') + ')' : '')); });
    p.on('pageerror', e => found.push(w + ' console: ' + e.message));
    p.on('response', r => { if (r.status() >= 400) found.push(w + ' missing file: ' + r.url().replace(/^https?:\/\/[^/]+/, '') + ' (' + r.status() + ')'); });
    const shot = async name => {
      await p.waitForTimeout(150);
      (await p.evaluate(noScroll)).forEach(x => found.push(w + ' ' + name + ': ' + x));
      await p.screenshot({ path: path.join(out, w + '-' + name + '-screen.png') });   // what a student sees first, no scrolling
      await p.screenshot({ path: path.join(out, w + '-' + name + '.png'), fullPage: true });
      const res = await p.evaluate(audit);
      res.bad.forEach(x => found.push(w + ' ' + name + ': ' + x));
      res.notes.forEach(x => notes.push(w + ' ' + name + ': ' + x));
    };
    // nothing a student is reading or about to press may move when they answer (correction, revision exercises 22 Dec):
    // const a = await ctx.pos(sel) before a click, then await ctx.same(name, a, sel) after it
    const pos = sel => p.evaluate(q => [...document.querySelectorAll(q)].map(e => { const r = e.getBoundingClientRect(); return [Math.round(r.x), Math.round(r.y + scrollY)]; }), sel);
    const same = async (name, before, sel) => { const now = await pos(sel);
      if (JSON.stringify(before) !== JSON.stringify(now)) found.push(w + ' ' + name + ': moved: "' + sel + '" was at ' + JSON.stringify(before).slice(0, 60) + ', now ' + JSON.stringify(now).slice(0, 60)); };
    await p.goto(url); await p.waitForTimeout(400);
    // a page that sends you somewhere else would be checked instead of the one asked for
    const strip = u => u.replace(/[?#].*$/, '');
    if (strip(p.url()) !== strip(url)) found.push(w + ' page: opened ' + p.url() + ' instead of ' + url);
    await steps(p, shot, { width: w, url, pos, same });
    await p.close();
  }
  await b.close();
  found.notes = notes;
  return found;
}

module.exports = { checkPage, audit, SIZES };

if (require.main === module) (async () => {
  const a = process.argv.slice(2), opt = k => { const i = a.indexOf(k); return i >= 0 ? a.splice(i, 2)[1] : undefined; };
  if (a[0] === '--self-test') {
    const page = 'file://' + path.join(__dirname, 'check-page-selftest.html');
    const found = await checkPage(page, { sizes: [[1180, 700]], out: '/tmp/check-page-selftest',
      steps: async (p, shot, ctx) => { await shot('page'); const a = await ctx.pos('#mover'); await p.click('#reveal'); await ctx.same('reveal', a, '#mover'); } });
    const kinds = ['size:', 'marker:', 'title:', 'equals:', 'equation: breaks', 'fit: page scrolls', 'fit: clipped', 'fit: text', 'figure: graph is', 'figure: small squares', 'cut off at the edge', 'label wraps', 'below its numbers', 'needs scrolling'];
    const missed = kinds.filter(k => !found.some(f => f.includes(k)));
    if (found.some(f => /Back of a flip card|Hidden hover name|Hidden text drawn|scroll box|More scrolled|"234" overlaps|plain words/.test(f))) missed.push('(false alarm on something that cannot be seen)');
    if (!found.some(f => f.includes('the commit button'))) missed.push('a Commit button below the first screen');
    if (!found.some(f => f.includes('outline of a selected box touches "Right beside'))) missed.push('a focus outline touching text');
    if (!found.some(f => f.includes('moved: "#mover"'))) missed.push('text that moves on answering');
    if (found.some(f => f.includes('outline of a selected box touches "Well clear'))) missed.push('(false alarm on a focus outline with room)');
    if (!found.some(f => f.includes('the written answer'))) missed.push('a written answer box below the first screen');
    found.forEach(f => console.log('  caught  ' + f));
    console.log(missed.length ? 'SELF-TEST FAILED: no fault reported for ' + missed.join(', ') : 'self-test passed: every kind of fault was caught');
    process.exit(missed.length ? 1 : 0);
  }
  const steps = opt('--steps'), out = opt('--out'), sizes = opt('--sizes');
  const found = await checkPage(a[0], {
    steps: steps ? require(path.resolve(steps)) : undefined, out,
    sizes: sizes ? sizes.split(',').map(s => s.split('x').map(Number)) : undefined });
  (found.notes || []).forEach(f => console.log('note  ' + f));
  found.forEach(f => console.log(f));
  console.log(found.length ? found.length + ' problems' : 'all layout checks passed' + (found.notes.length ? ' (' + found.notes.length + ' notes)' : ''));
  process.exit(found.length ? 1 : 0);
})();
