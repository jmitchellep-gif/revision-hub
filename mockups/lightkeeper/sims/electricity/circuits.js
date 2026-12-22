/* Electricity Lab: circuit symbols and current–voltage axes, shared by every section.
   Symbols follow the Pearson Edexcel 4PH1 list. Current, voltage and resistance keep one colour each. */
const EC = {I:C.orange, V:C.sky, R:C.yellow, wire:'#cfe0e6'};
/* a number with a real minus sign */
const eN = (v, d = 0) => fmt(v, d).replace('-', '−');
{ const st = document.createElement('style'); st.textContent = '.ovbox .tiles.sm2{display:grid;grid-template-columns:1fr 1fr}.ecbtn{display:grid;gap:8px}.ecbtn.two{grid-template-columns:1fr 1fr}.ecbtn.two>:last-child{grid-column:1/-1}'; document.head.appendChild(st); }
I.iv = '<path d="M3 3v14h14"/><path d="M4 16C8 7 11 6 17 5"/>';

function eLine(...p){ ctx.strokeStyle = EC.wire; ctx.lineWidth = 2.6; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.beginPath(); p.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); }
/* a symbol centred on (x, y) in a horizontal wire; each hides the wire behind it. Returns its half width. */
function eSym(kind, x, y, o = {}){
  const bg = o.bg || '#0b1a20', st = () => { ctx.strokeStyle = o.c || EC.wire; ctx.lineWidth = 2.6; ctx.lineJoin = 'round'; ctx.stroke(); }, box = w => { ctx.fillStyle = bg; ctx.fillRect(x - w, y - 9, 2*w, 18); };
  ctx.save();
  if(kind === 'resistor' || kind === 'variable'){ rr(x - 27, y - 10, 54, 20, 1); ctx.fillStyle = bg; ctx.fill(); st(); if(kind === 'variable') fArrow(x - 24, y + 22, x + 24, y - 22, o.c || EC.wire, {lw:2.4, h:10}); ctx.restore(); return 27; }
  if(kind === 'wire'){ ctx.strokeStyle = '#c9935a'; ctx.lineWidth = 3.5; ctx.beginPath(); for(let k = 0; k <= 60; k++){ const a = k/60; ctx.lineTo(x - 34 + a*68, y - Math.sin(a*Math.PI*6)*9); } box(34); ctx.stroke(); ctx.restore(); return 34; }
  if(kind === 'lamp'){ ctx.beginPath(); ctx.arc(x, y, 17, 0, 7); ctx.fillStyle = bg; ctx.fill(); if(o.glow){ ctx.fillStyle = rgba(C.yellow, o.glow*.75); ctx.fill(); } st(); const d = 12; ctx.beginPath(); ctx.moveTo(x - d, y - d); ctx.lineTo(x + d, y + d); ctx.moveTo(x + d, y - d); ctx.lineTo(x - d, y + d); st(); ctx.restore(); return 17; }
  if(kind === 'diode'){ const f = o.flip ? -1 : 1; box(12); eLine([x - 13, y], [x + 13, y]); ctx.beginPath(); ctx.moveTo(x - 11*f, y - 13); ctx.lineTo(x - 11*f, y + 13); ctx.lineTo(x + 11*f, y); ctx.closePath(); ctx.fillStyle = bg; ctx.fill(); st(); ctx.beginPath(); ctx.moveTo(x + 11*f, y - 13); ctx.lineTo(x + 11*f, y + 13); st(); ctx.restore(); return 13; }
  if(kind === 'A' || kind === 'V'){ ctx.beginPath(); ctx.arc(x, y, 18, 0, 7); ctx.fillStyle = bg; ctx.fill(); st(); if(!o.blank) txt(kind, x, y + 1, {size:19, w:800, align:'center', color:kind === 'A' ? EC.I : EC.V}); ctx.restore(); return 18; }
  if(kind === 'battery'){ const f = o.flip ? -1 : 1; box(22); for(const [dx, h, w] of [[-20, 17, 2.4], [-11, 8, 5], [11, 17, 2.4], [20, 8, 5]]){ ctx.strokeStyle = EC.wire; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x + dx*f, y - h); ctx.lineTo(x + dx*f, y + h); ctx.stroke(); } ctx.setLineDash([4, 4]); ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(x - 9*f, y); ctx.lineTo(x + 9*f, y); ctx.stroke(); ctx.restore(); return 21; }
  if(kind === 'supply'){ box(24); for(const [dx, s] of [[-24, o.flip ? '−' : '+'], [24, o.flip ? '+' : '−']]){ ctx.beginPath(); ctx.arc(x + dx, y, 5.5, 0, 7); ctx.fillStyle = bg; ctx.fill(); st(); txt(s, x + dx, y - 19, {size:17, w:800, align:'center'}); } ctx.restore(); return 24; }
  ctx.restore(); return 0; }

/* axes that can go negative. o: {vmax, imax, vstep, istep, idp, neg, vl, il, title}. Returns {X, Y, L, T, Wd, Ht}. */
function ivAxes(r, o){
  const lo = o.neg ? -1 : 0, L = r.x + (o.neg ? 16 : 62), T = r.y + 14, Wd = r.x + r.w - 16 - L, Ht = r.h - (o.neg ? 28 : 62), X = v => L + (v - lo*o.vmax)/(o.vmax*(1 - lo))*Wd, Y = i => T + Ht - (i - lo*o.imax)/(o.imax*(1 - lo))*Ht;
  ctx.save(); ctx.strokeStyle = 'rgba(159,195,208,.16)'; ctx.lineWidth = 1; ctx.beginPath();
  const vs = [], is = []; for(let v = lo*o.vmax; v <= o.vmax + 1e-9; v += o.vstep) vs.push(+v.toFixed(6)); for(let i = lo*o.imax; i <= o.imax + 1e-9; i += o.istep) is.push(+i.toFixed(6));
  if(!o.sketch){ for(const v of vs){ ctx.moveTo(X(v) + .5, T); ctx.lineTo(X(v) + .5, T + Ht); } for(const i of is){ ctx.moveTo(L, Y(i) + .5); ctx.lineTo(L + Wd, Y(i) + .5); } ctx.stroke(); }
  ctx.strokeStyle = '#cfe0e6'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(L, Y(0)); ctx.lineTo(L + Wd, Y(0)); ctx.moveTo(X(0), T); ctx.lineTo(X(0), T + Ht); ctx.stroke(); ctx.restore();
  const z = o.size || 11.5;
  if(!o.sketch){ for(const v of vs) if(v || !o.neg) txt(eN(v), X(v), Y(0) + 12, {size:z, color:'#cfe0e6', align:'center'}); for(const i of is) if(i) txt(eN(i, o.idp == null ? 1 : o.idp), X(0) - 7, Y(i), {size:z, color:'#cfe0e6', align:'right'}); }
  if(o.neg){ txt('Voltage (V)', L + Wd, Y(0) - 13, {size:12.5, w:700, align:'right', color:EC.V}); txt('Current (A)', X(0) - (o.sketch ? 10 : 40), T + 4, {size:12.5, w:700, align:'right', color:EC.I}); }
  else { txt('Voltage (V)', L + Wd/2, Y(0) + 32, {size:14, w:700, align:'center', color:EC.V}); ctx.save(); ctx.translate(L - 46, T + Ht/2); ctx.rotate(-Math.PI/2); txt('Current (A)', 0, 0, {size:14, w:700, align:'center', color:EC.I}); ctx.restore(); }
  return {X, Y, L, T, Wd, Ht}; }
function ivCurve(g, pts, col, o = {}){ ctx.save(); ctx.beginPath(); ctx.rect(g.L - 1, g.T - 1, g.Wd + 2, g.Ht + 2); ctx.clip(); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.lineJoin = 'round'; if(o.dash) ctx.setLineDash([7, 6]); ctx.beginPath(); pts.forEach(([v, i], k) => k ? ctx.lineTo(g.X(v), g.Y(i)) : ctx.moveTo(g.X(v), g.Y(i))); ctx.stroke(); ctx.restore(); }

/* Check and Learn figure: one component with a supply, an ammeter and a voltmeter.
   o: {comp, V, I, R (labels), blank:'A'|'V'|'AV', supply, noV, variable} */
function figCircuit(r, o = {}){
  const cx = r.x + r.w/2, w = Math.min(330, r.w*.6), x0 = cx - w/2, x1 = cx + w/2, y0 = r.y + r.h*.2, y1 = r.y + r.h*(o.noV ? .74 : .58), yv = y1 + Math.min(62, r.h*.24);
  eLine([x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]); if(!o.noV){ const d = 58; eLine([cx - d, y1], [cx - d, yv], [cx + d, yv], [cx + d, y1]); dot(cx - d, y1, 4, EC.wire); dot(cx + d, y1, 4, EC.wire); }
  eSym(o.supply || 'battery', o.variable ? cx - w*.22 : cx, y0); if(o.variable) eSym('variable', cx + w*.22, y0);
  if(!o.noA){ const ay = (y0 + y1)/2; eSym('A', x1, ay, {blank:/A/.test(o.blank || '')}); if(o.I) pill(o.I, x1 + 28, ay, {size:15, w:800, bar:EC.I}); }
  eSym(o.comp || 'resistor', cx, y1); if(o.R) pill(o.R, cx, y1 - 30, {align:'center', size:15, w:800, bar:EC.R});
  if(!o.noV){ eSym('V', cx, yv, {blank:/V/.test(o.blank || '')}); if(o.V) pill(o.V, cx + 28, yv + 12, {size:15, w:800, bar:EC.V}); }
  if(o.Vs) pill(o.Vs, cx, y0 - 32, {align:'center', size:15, w:800, bar:EC.V}); }
const circuitFig = (title, o) => () => figCircuit(boardBg(title), o);
/* an empty board, for questions with cards to drag or tick */
function boardB0(title){ boardBg(title); }
