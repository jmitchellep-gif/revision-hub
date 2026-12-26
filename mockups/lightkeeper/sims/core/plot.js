/* Record and plot: a results table and graph paper that students fill in themselves. Shared by every lab.
   Load after core/labs.js. This file is written by hand (labs.js and labs.css are generated).

   const P = labPlot({x:{name, unit, lo, hi, big, n, dp}, y:{...}, rows:[[x, y], ...]})
     big = value of one big square, n = small squares in a big square, dp = decimal places in the table.
   P.draw(table box, graph box)   both are {x, y, w, h} on the stage
   P.pointer(kind, x, y)          pass the lab's own pointer events on; returns true or a cursor name
   P.key(event)                   arrow keys move the cross, Enter places it
   P.check()                      marks every cross; P.msg says what to look at first
   P.done                         true once every reading is plotted correctly
   P.pickOdd = row number         instead of plotting: the student clicks the reading that does not fit; P.odd is the one picked
   P.line = rows => [[x, y], ...] the best-fit line or curve, drawn once every point is right

   plotMark(axes, reading, cross, reach) is the marking on its own, with no drawing, so other pages can use the same rule:
   right means within half a small square each way (or `reach`, the few pixels a finger or mouse can miss by). */

/* what is wrong with one cross: '' when it is right */
function plotMark(ax, want, got, reach = [0, 0]){
  const sq = a => a.big/a.n, dx = got[0] - want[0], dy = got[1] - want[1], tol = (a, r) => Math.max(sq(a)*.5, r) + 1e-9;
  const near = (d, a, r) => Math.abs(d) <= tol(a, r), okX = near(dx, ax.x, reach[0]), okY = near(dy, ax.y, reach[1]);
  if(okX && okY) return '';
  const zero = (v, a) => Math.abs(v) < sq(a)*.5, show = a => `${+sq(a).toPrecision(6)}${a.unit ? ' ' + a.unit : ''}`;
  if(okY && !zero(want[0], ax.x) && near(got[0] + want[0], ax.x, reach[0])) return `Check the sign of the ${ax.x.name.toLowerCase()}.`;
  if(okX && !zero(want[1], ax.y) && near(got[1] + want[1], ax.y, reach[1])) return `Check the sign of the ${ax.y.name.toLowerCase()}.`;
  if(near(got[0] + want[0], ax.x, reach[0]) && near(got[1] + want[1], ax.y, reach[1])) return 'Check both signs.';
  if(okX) return `${ax.x.name} is right. Check the ${ax.y.name.toLowerCase()}: one small square is ${show(ax.y)}.`;
  if(okY) return `${ax.y.name} is right. Check the ${ax.x.name.toLowerCase()}: one small square is ${show(ax.x)}.`;
  return `Read both scales again: one small square is ${show(ax.x)} across and ${show(ax.y)} up.`; }
const plotNum = (v, dp) => { const s = (Math.abs(v) < .5*Math.pow(10, -dp) ? 0 : v).toFixed(dp); return s.replace('-', '−'); };

function labPlot(o){
  const dpOf = v => { const s = String(+v.toPrecision(8)); return s.includes('.') ? s.split('.')[1].length : 0; };
  const P = {x:o.x, y:o.y, rows:o.rows.map(r => [r[0], r[1]]), at:[], bad:[], cur:0, done:false, msg:'', tries:0, line:o.line || null, pickOdd:o.pickOdd == null ? null : o.pickOdd, odd:null, hov:null, kb:null, drag:false, colX:o.colX, colY:o.colY};
  P.at = P.rows.map(r => P.pickOdd != null || o.plotted ? r.slice() : null);
  if(o.plotted) P.done = true;
  P.left = () => P.at.filter(a => !a).length;
  const next = () => { const n = P.rows.length; for(let k = 1; k <= n; k++){ const i = (P.cur + k) % n; if(!P.at[i]) return i; } return P.cur; };
  const g = () => P.g, inG = (x, y, m = 12) => g() && x >= g().L - m && x <= g().L + g().Wd + m && y >= g().T - m && y <= g().T + g().Ht + m;
  const val = (x, y) => { const G = g(), c = (v, a) => Math.max(a.lo, Math.min(a.hi, v)); return [c(G.vx(x), P.x), c(G.vy(y), P.y)]; };
  const hit = (x, y) => { let b = -1, d = P.pickOdd == null && !P.at[P.cur] ? 6 : 15; P.at.forEach((a, i) => { if(!a) return; const e = Math.hypot(g().X(a[0]) - x, g().Y(a[1]) - y); if(e < d){ d = e; b = i; } }); return b; };
  P.place = (i, v) => { if(P.done) return; P.at[i] = v; P.bad[i] = ''; P.msg = ''; };
  P.pointer = (kind, x, y) => {
    if(!g()) return false; if(kind === 'up'){ const d = P.drag; P.drag = false; if(d) P.cur = P.left() ? next() : P.cur; return d; }
    const row = P.t && x >= P.t.x && x <= P.t.x + P.t.w ? Math.floor((y - P.t.y0)/P.t.rh) : -1, on = row >= 0 && row < P.rows.length && P.pickOdd == null && !P.done;
    if(kind === 'move'){ P.hov = null; if(P.drag){ P.place(P.cur, val(x, y)); P.hov = [x, y]; return 'grabbing'; } if(on) return 'grab'; if(P.pickOdd != null) return !P.done && hit(x, y) >= 0 ? 'grab' : false; if(P.done || !inG(x, y)) return false; P.kb = null; if(hit(x, y) >= 0) return 'grab'; P.hov = [x, y]; return 'cross'; }
    if(P.done) return false;
    if(on){ P.cur = row; blip(640, .04, .04); return true; }
    if(!inG(x, y)) return false; const h = hit(x, y);
    if(P.pickOdd != null){ if(h >= 0){ P.odd = h; P.msg = ''; blip(640, .04, .04); } return true; }
    if(h >= 0 && h !== P.cur) P.cur = h; /* a click beside the chosen cross moves it there */ else if(h < 0 && !P.left() && !P.bad.some(Boolean)){ return true; } else P.place(P.cur, val(x, y));
    P.drag = true; blip(520, .05, .05); return true; };
  P.key = e => { if(P.done || P.pickOdd != null || !g()) return false; const d = {ArrowLeft:[-1, 0], ArrowRight:[1, 0], ArrowUp:[0, 1], ArrowDown:[0, -1]}[e.key], sx = P.x.big/P.x.n/2, sy = P.y.big/P.y.n/2;
    if(d){ const k = P.kb || (P.at[P.cur] || [Math.max(0, P.x.lo), Math.max(0, P.y.lo)]).slice(), q = (v, s) => Math.round(v/s)*s; P.kb = [Math.max(P.x.lo, Math.min(P.x.hi, q(k[0] + d[0]*sx, sx))), Math.max(P.y.lo, Math.min(P.y.hi, q(k[1] + d[1]*sy, sy)))]; P.hov = null; return true; }
    if(e.key === 'Enter' && P.kb){ P.place(P.cur, P.kb); P.cur = P.left() ? next() : P.cur; blip(520, .05, .05); return true; } return false; };
  P.check = () => {
    if(P.pickOdd != null){ if(P.odd != null) P.tries++; P.done = P.odd === P.pickOdd; P.msg = P.done ? '' : P.odd == null ? (innerWidth > 760 ? 'Click' : 'Tap') + ' a point on the graph.' : 'That one fits the pattern of the others.'; return P.done; }
    const n = P.left(); if(n){ P.msg = n === 1 ? '1 reading still to plot.' : `${n} readings still to plot.`; P.cur = P.at[P.cur] ? next() : P.cur; return false; }
    P.tries++; const reach = [5/g().px, 5/g().py]; P.bad = P.rows.map((r, i) => plotMark(P, r, P.at[i], reach)); const i = P.bad.findIndex(Boolean);
    if(i >= 0){ P.cur = i; P.msg = `Reading ${i + 1}. ${P.bad[i]}`; return false; }
    P.at = P.rows.map(r => r.slice()); P.done = true; P.msg = ''; P.kb = P.hov = null; return true; };
  /* the results table: one row for each reading, the next one to plot picked out */
  P.table = b => labTable(b, {x:P.x, y:P.y, rows:P.rows, colX:P.colX, colY:P.colY, cur:P.done || P.pickOdd != null ? -1 : P.cur, state:i => P.pickOdd != null ? (P.odd === i ? 'ring' : '') : P.bad[i] ? 'bad' : P.at[i] ? 'on' : '', into:P});
  P.graph = b => { const {x:ax, y:ay} = P, zx = Math.max(ax.lo, 0), zy = Math.max(ay.lo, 0), negX = ax.lo < 0, negY = ay.lo < 0;
    const L = b.x + (negX ? 50 : 64), Wd = b.x + b.w - 20 - L, T = b.y + 16, Ht = b.y + b.h - (negY ? 38 : 56) - T, px = Wd/(ax.hi - ax.lo), py = Ht/(ay.hi - ay.lo);
    const G = P.g = {L, T, Wd, Ht, px, py, X:v => L + (v - ax.lo)*px, Y:v => T + Ht - (v - ay.lo)*py, vx:x => ax.lo + (x - L)/px, vy:y => ay.lo + (T + Ht - y)/py};
    const nx = Math.round((ax.hi - ax.lo)/ax.big*ax.n), ny = Math.round((ay.hi - ay.lo)/ay.big*ay.n);
    ctx.save(); for(const big of [0, 1]){ ctx.strokeStyle = big ? 'rgba(159,195,208,.46)' : 'rgba(159,195,208,.17)'; ctx.lineWidth = 1; ctx.beginPath();
      for(let i = 0; i <= nx; i++) if((i % ax.n === 0) === !!big){ const X = Math.round(L + i*Wd/nx) + .5; ctx.moveTo(X, T); ctx.lineTo(X, T + Ht); }
      for(let j = 0; j <= ny; j++) if((j % ay.n === 0) === !!big){ const Y = Math.round(T + Ht - j*Ht/ny) + .5; ctx.moveTo(L, Y); ctx.lineTo(L + Wd, Y); } ctx.stroke(); }
    ctx.strokeStyle = '#eef4f6'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(L, G.Y(zy)); ctx.lineTo(L + Wd, G.Y(zy)); ctx.moveTo(G.X(zx), T); ctx.lineTo(G.X(zx), T + Ht); ctx.stroke(); ctx.restore();
    const lab = (t, x, y, al) => { const w = tw(t, 15, 650), x0 = al === 'right' ? x - w : x - w/2; ctx.fillStyle = 'rgba(8,18,23,.85)'; ctx.fillRect(x0 - 2, y - 8, w + 4, 16); txt(t, x, y, {size:15, w:650, align:al, color:'#dbe7ec'}); };
    for(let v = ax.lo; v <= ax.hi + 1e-9; v += ax.big) if(!(negX && negY && Math.abs(v) < 1e-9)) lab(plotNum(v, dpOf(ax.big)), G.X(v), G.Y(zy) + 14, 'center');
    for(let v = ay.lo; v <= ay.hi + 1e-9; v += ay.big) if(!(negX && Math.abs(v) < 1e-9)) lab(plotNum(v, dpOf(ay.big)), G.X(zx) - 7, G.Y(v), 'right');
    const named = a => a.unit ? `${a.name} (${a.unit})` : a.name, xt = named(ax), yt = named(ay);
    txt(xt, L + Wd/2, T + Ht + (negY ? 22 : 40), {size:15, w:700, align:'center', color:P.colX}); ctx.save(); ctx.translate(b.x + 16, T + Ht/2); ctx.rotate(-Math.PI/2); txt(yt, 0, 0, {size:15, w:700, align:'center', color:P.colY}); ctx.restore();
    if(P.done && P.line && P.pickOdd == null){ const p = P.line(P.rows); if(p){ ctx.save(); ctx.beginPath(); ctx.rect(L, T, Wd, Ht); ctx.clip(); ctx.strokeStyle = C.orange; ctx.lineWidth = 2.6; ctx.lineJoin = 'round'; ctx.beginPath(); p.forEach(([x, y], i) => i ? ctx.lineTo(G.X(x), G.Y(y)) : ctx.moveTo(G.X(x), G.Y(y))); ctx.stroke(); ctx.restore(); } }
    /* guide lines from the cross to both axes, with no numbers: reading the scale is the student's job */
    const aim = P.done || P.pickOdd != null ? null : P.kb ? [G.X(P.kb[0]), G.Y(P.kb[1])] : P.hov && inG(...P.hov) ? [G.X(val(...P.hov)[0]), G.Y(val(...P.hov)[1])] : null;
    if(aim){ ctx.save(); ctx.strokeStyle = 'rgba(240,228,66,.75)'; ctx.lineWidth = 1.2; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(aim[0], G.Y(zy)); ctx.lineTo(...aim); ctx.lineTo(G.X(zx), aim[1]); ctx.stroke(); ctx.restore(); if(!P.drag) xMark(aim[0], aim[1], 6, 'rgba(240,228,66,.8)', 2); }
    P.at.forEach((a, i) => { if(!a) return; const x = G.X(a[0]), y = G.Y(a[1]), bad = P.bad[i]; xMark(x, y, 6.5, bad ? C.yellow : C.sky, 2.8); if(bad || P.odd === i){ ctx.strokeStyle = C.yellow; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(x, y, 13, 0, 7); ctx.stroke(); } }); };
  P.draw = (tb, gb) => { P.table(tb); P.graph(gb); };
  return P; }

/* the table on its own: also used while readings are being recorded */
function labTable(b, o){ const n = Math.max(o.rows.length, Math.min(o.min || 0, Math.max(1, Math.floor((b.h - 40)/22)))) /* fewer empty rows where the table is short, so the numbers never overlap */, num = Math.min(34, b.w*.16), cw = (b.w - num)/2, nm = a => a.short && tw(a.name, 15, 750) > cw - 8 ? a.short : a.name /* a narrow table uses the short name, if there is one */, zh = Math.min(15, 15*(cw - 8)/Math.max(...[o.x, o.y].map(a => tw(nm(a), 15, 750)))), head = 40, rh = Math.min(28, Math.floor((b.h - head)/Math.max(n, 1))), y0 = b.y + head, dp = a => a.dp == null ? 2 : a.dp;
  [[o.x, o.colX], [o.y, o.colY]].forEach(([a, c], k) => { const x = b.x + num + cw*(k + .5); txt(nm(a), x, b.y + 10, {size:zh, w:750, align:'center', color:c}); if(a.unit) txt(`(${a.unit})`, x, b.y + 27, {size:15, w:650, align:'center', color:c}); });
  for(let i = 0; i < n; i++){ const y = y0 + i*rh, r = o.rows[i], st = o.state && r ? o.state(i) : ''; if(i === o.cur){ rr(b.x, y + 1, b.w, rh - 2, 5); ctx.fillStyle = 'rgba(86,180,233,.24)'; ctx.fill(); ctx.strokeStyle = C.sky; ctx.lineWidth = 1.6; ctx.stroke(); }
    ctx.strokeStyle = 'rgba(159,195,208,.25)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(b.x, y + .5); ctx.lineTo(b.x + b.w, y + .5); if(i === n - 1){ ctx.moveTo(b.x, y + rh + .5); ctx.lineTo(b.x + b.w, y + rh + .5); } ctx.stroke();
    if(!r) continue; const m = y + rh/2 + 1;
    if(st === 'on') xMark(b.x + num/2, m, 4.5, C.sky, 2.2); else if(st === 'bad' || st === 'ring'){ ctx.strokeStyle = C.yellow; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(b.x + num/2, m, 7.5, 0, 7); ctx.stroke(); if(st === 'bad') xMark(b.x + num/2, m, 3.5, C.yellow, 2); } else txt(String(i + 1), b.x + num/2, m, {size:15, w:600, align:'center', color:C.muted});
    txt(plotNum(r[0], dp(o.x)), b.x + num + cw*.5, m, {size:Math.min(15, rh - 6), w:700, align:'center'}); txt(plotNum(r[1], dp(o.y)), b.x + num + cw*1.5, m, {size:Math.min(15, rh - 6), w:700, align:'center'}); }
  if(o.into) o.into.t = {x:b.x, w:b.w, y0, rh}; }

/* arrow keys and Enter reach the graph of the section on screen, before the general keys do */
document.addEventListener('keydown', e => { const s = app.sim, P = s && s.plot; if(!P || app.popOpen || !$('#modal').classList.contains('hidden') || /INPUT|TEXTAREA|SELECT|BUTTON|A/.test(e.target.tagName) || (typeof curQ === 'function' && curQ() && curQ().kind === 'board')) return; if(P.key(e)){ e.preventDefault(); e.stopImmediatePropagation(); s.draw(); } }, true);
