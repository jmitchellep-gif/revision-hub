/* Cosmos core skills: graph paper, axes and an oscilloscope screen drawn as SVG for the graph rungs.
   Colours come from skills.css (which uses tokens.css), never from here. Numbers are worked in whole small squares,
   so every value on a drawing is exact. */
(function () {
  'use strict';

  /** Tidy a number for display: no float noise, no trailing zeros (0.30000000000000004 -> 0.3). */
  function num(v) {
    let s = String(Number(Number(v).toPrecision(10)));
    if (/e/.test(s)) s = Number(v).toFixed(12).replace(/0+$/, '').replace(/\.$/, '');
    return s.replace('-', '−');
  }

  /** Axis label with the same number of decimal places all along (0, 0.5, 1.0, 1.5), as exam graphs print them. */
  function dp(v) { const t = num(v); return t.indexOf('.') < 0 ? 0 : t.length - t.indexOf('.') - 1; }
  function lab(v, step) { return Number(v) === 0 ? '0' : Number(v).toFixed(dp(step)); }   // zero is always printed 0

  function el(tag, attrs, inner) {
    return '<' + tag + Object.keys(attrs).map(k => ' ' + k + '="' + attrs[k] + '"').join('') + (inner == null ? '/>' : '>' + inner + '</' + tag + '>');
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

  /** Graph-paper rectangle: w x h big squares of size px, n small squares per big square. */
  function paper(x0, y0, w, h, n, px) {
    const sp = px / n, out = [];
    for (let i = 0; i <= w * n; i++) out.push(el('line', { x1: x0 + i * sp, y1: y0, x2: x0 + i * sp, y2: y0 + h * px, class: i % n ? 'g-s' : 'g-b' }));
    for (let j = 0; j <= h * n; j++) out.push(el('line', { x1: x0, y1: y0 + j * sp, x2: x0 + w * px, y2: y0 + j * sp, class: j % n ? 'g-s' : 'g-b' }));
    return out.join('');
  }

  function arrowDown(x, top, axis, letter) {   // an arrow down through the grid, its tip on the axis at x
    return el('line', { x1: x, y1: top, x2: x, y2: axis - 12, class: 'g-arrow' }) +
      el('path', { d: `M${x} ${axis} l-7 -14 h14 z`, class: 'g-mark' }) +
      el('text', { x: x, y: top - 6, class: 'g-let', 'text-anchor': 'middle' }, esc(letter));
  }

  /** A strip of graph paper along a labelled axis.
      o: {big, n, nBig, start, label, marks:[{k, letter}]}  (k = small squares from the start) */
  function strip(o) {
    const hasM = o.marks && o.marks.length;
    const px = o.px || (o.n === 5 ? 220 : 240), L = 34, T = hasM ? 34 : 8, H = o.h || 1, W = o.nBig;
    const w = L * 2 + W * px, h = T + H * px + (o.title === false ? 48 : 92);
    let s = paper(L, T, W, H, o.n, px);
    s += el('line', { x1: L, y1: T + H * px, x2: L + W * px, y2: T + H * px, class: 'g-ax' });
    for (let i = 0; i <= W; i++) {
      const x = L + i * px, y = T + H * px;
      s += el('line', { x1: x, y1: y, x2: x, y2: y + 6, class: 'g-ax' });
      s += el('text', { x: x, y: y + 10, class: 'g-num', 'text-anchor': 'middle', 'dominant-baseline': 'hanging' }, lab(o.start + i * o.big, o.big));
    }
    if (o.title !== false) s += el('text', { x: L + W * px / 2, y: T + H * px + 50, class: 'g-title', 'text-anchor': 'middle', 'dominant-baseline': 'hanging' }, esc(o.label));
    (o.marks || []).forEach(m => { s += arrowDown(L + m.k * px / o.n, T - 2, T + H * px, m.letter); });
    return { svg: el('svg', { viewBox: `0 0 ${w} ${h}`, width: w, height: h, class: 'gfig', role: 'img', 'aria-label': esc(o.label + ' scale') }, s), label: o.label };
  }

  /** A graph with both axes and one plotted point.
      o: {x:{big,n,nBig,label}, y:{...}, p:{kx, ky, letter}} (both axes start at 0; k = small squares) */
  function graph(o) {
    const px = 125, L = 130, T = 14, W = o.x.nBig, H = o.y.nBig, ax = o.x, ay = o.y;
    const nx = ax.n, ny = ay.n;
    // one paper, small squares sized for each axis separately (both are drawn with the same big square)
    let s = '';
    for (let i = 0; i <= W * nx; i++) { const x = L + i * px / nx; s += el('line', { x1: x, y1: T, x2: x, y2: T + H * px, class: i % nx ? 'g-s' : 'g-b' }); }
    for (let j = 0; j <= H * ny; j++) { const y = T + j * px / ny; s += el('line', { x1: L, y1: y, x2: L + W * px, y2: y, class: j % ny ? 'g-s' : 'g-b' }); }
    s += el('line', { x1: L, y1: T, x2: L, y2: T + H * px, class: 'g-ax' }) + el('line', { x1: L, y1: T + H * px, x2: L + W * px, y2: T + H * px, class: 'g-ax' });
    for (let i = 0; i <= W; i++) s += el('text', { x: L + i * px, y: T + H * px + 10, class: 'g-num', 'text-anchor': 'middle', 'dominant-baseline': 'hanging' }, lab(i * ax.big, ax.big));
    for (let j = 0; j <= H; j++) s += el('text', { x: L - 12, y: T + (H - j) * px, class: 'g-num', 'text-anchor': 'end', 'dominant-baseline': 'central' }, lab(j * ay.big, ay.big));
    s += el('text', { x: L + W * px / 2, y: T + H * px + 50, class: 'g-title', 'text-anchor': 'middle', 'dominant-baseline': 'hanging' }, esc(ax.label));
    s += el('text', { x: 24, y: T + H * px / 2, class: 'g-title', 'text-anchor': 'middle', transform: `rotate(-90 24 ${T + H * px / 2})` }, esc(ay.label));
    const cx = L + o.p.kx * px / nx, cy = T + H * px - o.p.ky * px / ny, d = 7;
    s += el('path', { d: `M${cx - d} ${cy - d}L${cx + d} ${cy + d}M${cx - d} ${cy + d}L${cx + d} ${cy - d}`, class: 'g-pt' });
    s += el('text', { x: cx + 10, y: cy - 10, class: 'g-let' }, esc(o.p.letter));
    const w = L + W * px + 44, h = T + H * px + 92;
    return el('svg', { viewBox: `0 0 ${w} ${h}`, width: w, height: h, class: 'gfig', role: 'img', 'aria-label': esc(ay.label + ' against ' + ax.label) }, s);
  }

  /** Oscilloscope screen, 10 x 8 divisions (6 x 6 on a phone, so the minor ticks stay far enough apart to count),
      5 minor ticks per division on the centre lines.
      o: {periodTicks} the time for one wave in minor ticks (0.2 division each). */
  function scope(o) {
    const d = 52, W = narrow() ? 6 : 10, H = narrow() ? 6 : 8, L = 10, T = 10, w = L * 2 + W * d, h = T * 2 + H * d;
    let s = el('rect', { x: L, y: T, width: W * d, height: H * d, rx: 10, class: 'sc-bg' });
    for (let i = 0; i <= W; i++) s += el('line', { x1: L + i * d, y1: T, x2: L + i * d, y2: T + H * d, class: 'sc-g' });
    for (let j = 0; j <= H; j++) s += el('line', { x1: L, y1: T + j * d, x2: L + W * d, y2: T + j * d, class: 'sc-g' });
    const cy = T + H * d / 2, cx = L + W * d / 2;
    for (let i = 0; i <= W * 5; i++) s += el('line', { x1: L + i * d / 5, y1: cy - 4, x2: L + i * d / 5, y2: cy + 4, class: 'sc-t' });
    for (let j = 0; j <= H * 5; j++) s += el('line', { x1: cx - 4, y1: T + j * d / 5, x2: cx + 4, y2: T + j * d / 5, class: 'sc-t' });
    const per = o.periodTicks * d / 5, amp = (H / 2 - 1.4) * d;
    let p = '';
    for (let x = 0; x <= W * d; x += 2) p += (x ? 'L' : 'M') + (L + x).toFixed(1) + ' ' + (cy - amp * Math.sin(2 * Math.PI * x / per)).toFixed(1);
    s += el('path', { d: p, class: 'sc-tr' });
    return el('svg', { viewBox: `0 0 ${w} ${h}`, width: w, height: h, class: 'gfig', role: 'img', 'aria-label': 'Oscilloscope trace' }, s);
  }

  /** True on a phone-width screen: the oscilloscope then draws fewer divisions so its ticks stay countable. */
  function narrow() { return typeof matchMedia === 'function' && matchMedia('(max-width: 760px)').matches; }

  window.COSMOS_GRAPH = { narrow, num, lab, strip, graph, scope, esc };
})();
