/* What the simulations in the new format share (docs/labs-plan.md, "Wave basics, new version"): drawings for the information cards, a row of values or readings under a picture, and the amber dot that marks what can be dragged.
   Written by hand. Load after core/labs.js. */
/* the drawings on the information cards */
const WB_D = {wave:(x0, x1, L, A, m, c = '#f8e8d0', w = 5) => `<path d="${Array.from({length:61}, (_, i) => { const x = x0 + (x1 - x0)*i/60; return (i ? 'L' : 'M') + x.toFixed(1) + ' ' + (m - A*Math.sin(2*Math.PI*(x - x0)/L)).toFixed(1); }).join('')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,
  arr:(x0, y0, x1, y1, c) => { const a = Math.atan2(y1 - y0, x1 - x0), h = (x, y, s) => `<path d="M${x} ${y}L${(x - s*11*Math.cos(a - .5)).toFixed(1)} ${(y - s*11*Math.sin(a - .5)).toFixed(1)}L${(x - s*11*Math.cos(a + .5)).toFixed(1)} ${(y - s*11*Math.sin(a + .5)).toFixed(1)}Z" fill="${c}"/>`; return `<path d="M${x0} ${y0}L${x1} ${y1}" stroke="${c}" stroke-width="3"/>` + h(x1, y1, 1); },
  two:(x0, y0, x1, y1, c) => { const x = (x0 + x1)/2, y = (y0 + y1)/2; return WB_D.arr(x, y, x0, y0, c) + WB_D.arr(x, y, x1, y1, c); },
  t:(x, y, s, c = '#eef4f6', a = 'middle') => `<text x="${x}" y="${y}" fill="${c}" font-size="16" font-weight="700" text-anchor="${a}">${s}</text>`,
  svg:(h, b) => `<svg class="dg" viewBox="0 0 280 ${h}" aria-hidden="true">${b}</svg>`, mid:(m, x1 = 270) => `<path d="M10 ${m}H${x1}" stroke="#8fabb6" stroke-width="1.5" stroke-dasharray="5 5"/>`,
  dot:(x, y) => `<circle cx="${x}" cy="${y}" r="7" fill="#E69F00" stroke="#fff" stroke-width="2"/>`};
const {wave:wbW, arr:wbA, two:wb2, t:wbT, svg:wbS, mid:wbM, dot:wbO} = WB_D, wbY1 = '#F0E442', wbB1 = '#56B4E9';
/* one row of values under a picture. L: [[name, short name for a phone, value, colour]] */
function wvVals(b, L){ panelBox(b.x, b.y, b.w, b.h, ''); const cw = b.w/L.length, ph = ePhone(); L.forEach(([t, s, v, c], j) => { const x = b.x + cw*(j + .5); if(j) wvLine([[b.x + cw*j, b.y + 8], [b.x + cw*j, b.y + b.h - 8]], 'rgba(159,195,208,.3)', 1); txt(ph ? s : t, x, b.y + 18, {size:15, w:650, align:'center', color:'#dbe7ec'}); txt(v, x, b.y + 43, {size:ph ? 16 : 19, w:800, align:'center', color:c}); }); }
/* the last few readings, one column each, under the picture. H: [[name, colour]], rows: [[text, …]] */
function haRow(b, H, rows, n){ const ph = ePhone(), hd = Math.max(...H.map(q => tw(q[0], 16, 800))) + 26, cw = (b.w - hd - 8)/n, rh = (b.h - 10)/H.length; panelBox(b.x, b.y, b.w, b.h, ''); H.forEach(([t, c], k) => { const y = b.y + 5 + rh*(k + .5); if(k) wvLine([[b.x + 10, y - rh/2], [b.x + b.w - 10, y - rh/2]], 'rgba(159,195,208,.25)', 1); txt(t, b.x + 14, y, {size:16, w:800, color:c}); rows.forEach((q, i) => txt(q[k], b.x + hd + cw*(i + .5), y, {size:ph && cw < 42 ? 15 : 17, w:700, align:'center', color:q.bad ? '#ffc58a' : '#fff'})); }); for(let i = 0; i < n; i++) wvLine([[b.x + hd + cw*i, b.y + 8], [b.x + hd + cw*i, b.y + b.h - 8]], 'rgba(159,195,208,.25)', 1); }
/* the amber dot on anything that can be dragged */
const labKnob = (x, y, r = 12) => { dot(x, y, r, LT.amber, LT.ink, 2.6); dot(x - r*.25, y - r*.33, r*.25, 'rgba(255,255,255,.75)'); };
/* the bench of a full-width picture, and the readings buttons on their own */
const labBench = B => drawLab(B, {deco:[], lamps:[]}), labDrawn = () => H - (ePhone() ? 156 : 190), labRead = s => `<div class="wrow">${s.readBox().replace(/^.*?<\/div>/, '')}</div>`;
