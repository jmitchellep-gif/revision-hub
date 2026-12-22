/* Electricity Lab: circuit symbols and current–voltage axes, shared by every section.
   Symbols follow the Pearson Edexcel 4PH1 list. Current, voltage and resistance keep one colour each. */
const EC = {I:C.orange, V:C.sky, R:C.yellow, wire:'#cfe0e6'};
/* a number with a real minus sign */
const eN = (v, d = 0) => fmt(v, d).replace('-', '−');
{ const st = document.createElement('style'); st.textContent = '.ovbox .tiles.one3{display:grid;grid-template-columns:1fr;gap:5px}.ovbox .tiles.one3 .tile{min-height:30px;padding:3px 6px}.ovbox .tiles.sm2{display:grid;grid-template-columns:1fr 1fr}.ecbtn{display:grid;gap:8px}.ecbtn.two{grid-template-columns:1fr 1fr}.ecbtn.two>:last-child{grid-column:1/-1}'; document.head.appendChild(st); }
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
  if(kind === 'ac'){ box(24); for(const dx of [-24, 24]){ ctx.beginPath(); ctx.arc(x + dx, y, 5.5, 0, 7); ctx.fillStyle = bg; ctx.fill(); st(); } ctx.beginPath(); for(let k = 0; k <= 24; k++) ctx.lineTo(x - 11 + k*22/24, y - 6*Math.sin(k*Math.PI/12)); st(); ctx.restore(); return 24; }
  if(kind === 'supply'){ box(24); for(const [dx, s] of [[-24, o.flip ? '−' : '+'], [24, o.flip ? '+' : '−']]){ ctx.beginPath(); ctx.arc(x + dx, y, 5.5, 0, 7); ctx.fillStyle = bg; ctx.fill(); st(); txt(s, x + dx, y - 19, {size:17, w:800, align:'center'}); } ctx.restore(); return 24; }
  ctx.restore(); return 0; }

/* axes that can go negative. o: {vmax, imax, vstep, istep, idp, neg, vl, il, title}. Returns {X, Y, L, T, Wd, Ht}. */
function ivAxes(r, o){
  const lo = o.neg ? -1 : 0, L = r.x + (o.neg ? 54 : 74), T = r.y + 14, Wd = r.x + r.w - 16 - L, Ht = r.h - (o.neg ? 50 : 62), X = v => L + (v - lo*o.vmax)/(o.vmax*(1 - lo))*Wd, Y = i => T + Ht - (i - lo*o.imax)/(o.imax*(1 - lo))*Ht;
  ctx.save(); ctx.strokeStyle = 'rgba(159,195,208,.16)'; ctx.lineWidth = 1; ctx.beginPath();
  const vs = [], is = []; for(let v = lo*o.vmax; v <= o.vmax + 1e-9; v += o.vstep) vs.push(+v.toFixed(6)); for(let i = lo*o.imax; i <= o.imax + 1e-9; i += o.istep) is.push(+i.toFixed(6));
  if(!o.sketch){ for(const v of vs){ ctx.moveTo(X(v) + .5, T); ctx.lineTo(X(v) + .5, T + Ht); } for(const i of is){ ctx.moveTo(L, Y(i) + .5); ctx.lineTo(L + Wd, Y(i) + .5); } ctx.stroke(); }
  ctx.strokeStyle = '#cfe0e6'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(L, Y(0)); ctx.lineTo(L + Wd, Y(0)); ctx.moveTo(X(0), T); ctx.lineTo(X(0), T + Ht); ctx.stroke(); ctx.restore();
  const z = o.size || 15;
  if(!o.sketch){ for(const v of vs) if(v || !o.neg) txt(eN(v), X(v), Y(0) + 12, {size:z, color:'#cfe0e6', align:'center'}); for(const i of is) if(i) txt(eN(i, o.idp == null ? 1 : o.idp), X(0) - 7, Y(i), {size:z, color:'#cfe0e6', align:'right'}); }
  txt('Voltage (V)', L + Wd/2, T + Ht + (o.neg ? 20 : 34), {size:15, w:700, align:'center', color:EC.V}); ctx.save(); ctx.translate(L - (o.neg ? 33 : 58), T + Ht/2); ctx.rotate(-Math.PI/2); txt('Current (A)', 0, 0, {size:15, w:700, align:'center', color:EC.I}); ctx.restore();
  return {X, Y, L, T, Wd, Ht}; }
function ivCurve(g, pts, col, o = {}){ ctx.save(); ctx.beginPath(); ctx.rect(g.L - 1, g.T - 1, g.Wd + 2, g.Ht + 2); ctx.clip(); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.lineJoin = 'round'; if(o.dash) ctx.setLineDash([7, 6]); ctx.beginPath(); pts.forEach(([v, i], k) => k ? ctx.lineTo(g.X(v), g.Y(i)) : ctx.moveTo(g.X(v), g.Y(i))); ctx.stroke(); ctx.restore(); }

/* Check and Learn figure: one component with a supply, an ammeter and a voltmeter.
   o: {comp, V, I, R (labels), blank:'A'|'V'|'AV', supply, noV, variable} */
function figCircuit(r, o = {}){
  const cx = r.x + r.w/2, w = Math.min(330, r.w*.6), x0 = cx - w/2, x1 = cx + w/2, y0 = r.y + r.h*.2, y1 = r.y + r.h*(o.noV ? .74 : .58), yv = y1 + Math.min(62, r.h*.24);
  eLine([x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]); if(!o.noV){ const d = 58; eLine([cx - d, y1], [cx - d, yv], [cx + d, yv], [cx + d, y1]); dot(cx - d, y1, 4, EC.wire); dot(cx + d, y1, 4, EC.wire); }
  eSym(o.supply || 'battery', o.variable ? cx - w*.22 : cx, y0); if(o.variable) eSym('variable', cx + w*.22, y0);
  if(!o.noA){ const ay = (y0 + y1)/2; eSym('A', x1, ay, {blank:/A/.test(o.blank || '')}); if(o.I){ const b = eSide(o.I, x1, 'r', 26) === 'b'; pill(o.I, b ? x1 : x1 + 28, b ? ay + 36 : ay, {align:b ? 'center' : 'left', size:15, w:800, bar:EC.I}); } }
  eSym(o.comp || 'resistor', cx, y1); if(o.R) pill(o.R, cx, y1 - 30, {align:'center', size:15, w:800, bar:EC.R});
  if(!o.noV){ eSym('V', cx, yv, {blank:/V/.test(o.blank || '')}); if(o.V) pill(o.V, cx + 66, yv, {size:15, w:800, bar:EC.V}); }
  if(o.Vs) pill(o.Vs, cx, y0 - 32, {align:'center', size:15, w:800, bar:EC.V}); }
const circuitFig = (title, o) => () => figCircuit(boardBg(title), o);
/* an empty board, for questions with cards to drag or tick */
function boardB0(title){ boardBg(title); }

/* numbers stay with their units and equations stay whole at line ends. Goes through a step, a question, or a list of either */
const eNbS = s => /<(svg|span class="ework)/.test(s) ? s : s.replace(/(\d) (?=(?:A|V|Ω|mA|mV|kV|C|mC|J|kJ|MJ|W|kW|s|ms|min|minutes|hours|lux|kΩ|°C)(?![a-z]))/g, '$1\u00a0').replace(/ ([=×÷]) /g, '\u00a0$1\u00a0');
function eNb(x){ if(typeof x === 'string') return eNbS(x); if(!x || typeof x !== 'object' || x.nodeType) return typeof x === 'function' && !x.length && !x.nb ? Object.assign(() => { const r = x(); return r && typeof r === 'object' && r.kind ? eNb(r) : r; }, {nb:1}) : x;
  for(const k of Object.keys(x)) if(!['setup', 'test', 'fig', 'prog', 'wrong', 'gate', 'check', 'ans', 'id', 'mode', 'type', 'allow', 'glow'].includes(k)) x[k] = eNb(x[k]); return x; }

/* the plotting view: the table on the left with its buttons, the graph on the right */
const ePlotW = () => Math.round((W - 36)*.34);
/* a phone has one column: two panels go one above the other, and the stage is drawn taller (core/phone.js asks phoneH) */
const ePhone = () => W < 600;
/* the space above the controls as two panels. f = the first one's share of the width; fh = its share of the height on a phone, where it goes below the other, next to the controls */
function eSplit(f, fh = .48, ctl = 164){ const h = H - ctl - 24; if(ePhone()){ const a = Math.round((h - 12)*fh); return [{x:12, y:h + 12 - a, w:W - 24, h:a}, {x:12, y:12, w:W - 24, h:h - 12 - a}]; } const w1 = Math.round((W - 36)*f); return [{x:12, y:12, w:w1, h}, {x:24 + w1, y:12, w:W - 36 - w1, h}]; }
const ePlotRows = P => 84 + Math.max(P.rows.length, 5)*28;
/* a message cut into lines that fit */
const wrapT = (s, w, z) => { const out = []; let l = ''; for(const x of s.split(' ')){ const t = l ? l + ' ' + x : x; if(l && tw(t, z, 700) > w){ out.push(l); l = x; } else l = t; } out.push(l); return out; };
function ePlotButtons(s){ const P = s.plot, chk = app.mode === 'check', ph = ePhone(), b = [P.done || chk ? '' : '<button class="btn go" data-act="marks">Check points</button>', s.given || (chk && P.done) ? '' : '<button class="btn" data-act="more">Back to the circuit</button>'].join(''); return b ? {boxes:[{id:'plt', x:ph ? 12 : 24, y:ph ? H - 120 : H - 24 - (b.split('<button').length - 1)*52, w:ph ? W - 24 : ePlotW() - 24, cls:'', html:`<div class="ecbtn">${b}</div>`}]} : null; }
function ePlotStage(s, title){ if(ePhone()){ const P = s.plot, a = ePlotRows(P), y = 24 + a, z = ePlotButtons(s) ? 120 : 14, h = H - z - 12 - y, live = app.mode !== 'check', say = P.msg && live ? wrapT(P.msg, W - 52, 16).slice(0, 2) : null; drawLab(H - z, {deco:[], lamps:[W*.5]}); panelBox(12, 12, W - 24, a, 'READINGS'); panelBox(12, y, W - 24, h, say ? '' : P.done && live ? 'All plotted correctly' : title);
    P.draw({x:24, y:44, w:W - 48, h:a - 40}, {x:14, y:y + 44, w:W - 30, h:h - 50}); if(say) say.forEach((t, i) => txt(t, 26, y + 17 + i*19, {size:16, w:700, color:C.yellow})); return; }
  const P = s.plot, w1 = ePlotW(), h = H - 24, live = app.mode !== 'check', say = P.msg && live; drawLab(H - 26, {deco:[], lamps:[W*.25, W*.75]}); panelBox(12, 12, w1, h, 'READINGS'); panelBox(24 + w1, 12, W - 36 - w1, h, say ? '' : title);
  P.draw({x:24, y:44, w:w1 - 24, h:h - 152}, {x:24 + w1, y:52, w:W - 36 - w1, h:h - 44});
  if(say) wrapT(P.msg, W - 64 - w1, 15).slice(0, 2).forEach((t, i) => txt(t, 38 + w1, 28 + i*18, {size:15, w:700, color:C.yellow})); else if(P.done && live) txt('All plotted correctly', W - 26, 29, {size:15, w:700, align:'right', color:C.sky}); }
/* a Check answer that marks a plotted graph. Pressing Submit before every point is on the paper costs nothing.
   ready(s): the right readings have been recorded; need: what to say if not */
const ePlotA = (ready, need) => ({type:'goal', submit:true, test:(s, dt, c) => { s.first0 = c.first; return !!s.plot && (!ready || ready(s)) && (s.plot.done || s.plot.check()); }, prog:s => !s.plot ? `Readings: ${s.pts.length}` : s.plot.pickOdd != null ? (s.plot.odd == null ? 'No reading chosen' : `Reading ${s.plot.odd + 1}`) : `Plotted: ${s.plot.rows.length - s.plot.left()} of ${s.plot.rows.length}`,
  wrong:s => { if(s.plot && s.plot.tries) s.marked = true; if(!s.marked) chk().first = s.first0; return ready && !ready(s) ? need : !s.plot ? 'Press Plot graph.' : s.plot.msg; }});

/* ----- one section of the lab, with the parts every section shares -----
   o: {id, name, icon, base: settings at the start of every step and question, cards: [[title, equation, text, try, control boxes to pick out]],
       fresh(), overlay(), draw(), learnSteps(), checks() -> [[level, star, question], ...], units: {setting: value => text}, onSet(k), acts: {name() {}} } */
function eSec(o){ const s = Object.assign({
  grp:'Circuits', noPlay:true, CARDS:o.cards.map(c => c[0]), phoneH(){ return this.plot ? ePlotRows(this.plot) + (ePlotButtons(this) ? 520 : 414) : (this.tallOn ? this.tallOn() : 0) || 540; },
  init(){ this.cfg(null, true); }, fresh(){},
  reset(){ this.plot = null; this.cfg(this.kept || null); this.card = null; this.autoCard = null; },
  /* settings a question or step starts with; Reset goes back to them */
  cfg(x, quiet){ this.kept = x; this.plot = null; Object.assign(this, JSON.parse(JSON.stringify(this.base)), x || {}); this.fresh(); app.playing = false; if(quiet) return; renderControls(); renderTools(); renderPlay(); if(app.mode !== 'explore') ovCache = '?'; },
  learnSetup(){ this.cfg(); }, modeChanged(){ this.cfg(); },
  play(){ app.playing = !app.playing; }, playBtn(){ return app.playing ? {label:'Pause', icon:'pause'} : {label:this.t > 0 ? 'Carry on' : 'Start', icon:'play'}; },
  set(k, v){ const n = this.units[k]; if(n){ this[k] = +v; if(this.onSet) this.onSet(k); return n(+v); } this[k] = v; if(this.onSet) this.onSet(k); renderTools(); renderPlay(); }, units:{},
  act(a){ if(cardAct(this, a)) return; if(this.acts && this.acts[a]) this.acts[a].call(this); },
  tools(){ return []; }, tool(id){ this[id] = !this[id]; }, controls(){ return ''; }, readouts(){ return []; },
  pointer(k, x, y){ return this.plot ? this.plot.pointer(k, x, y) : false; },
  auto(n){ if(app.mode === 'explore') autoCard(this, n); },
  cardNow(){ return this.card || this.autoCard || 1; },
  info(){ const n = this.cardNow(), c = o.cards[n - 1]; return infoCardsHTML(this.CARDS, n, (c[1] ? [].concat(c[1]) : []).map(e => `<div class="eqd" style="font-size:1.05rem">${e}</div>`).join(''), c[2], c[3]); },
  drawFocus(){ const f = this.focusOn && this.card && app.mode === 'explore' ? o.cards[this.card - 1][4] : null; focusBoxes(!!f, f || []); },
  checkGen(){ const T = eNb(this.checks()), M = {}; T.forEach((t, i) => (M['S' + t[1]] = M['S' + t[1]] || []).push(i + 1)); LAB.starsOf[this.id] = M; const l = T.map(t => t[2]); l.lv = T.map(t => t[0]).join(''); return makeSet(l, 10, 3); }}, o);
  /* sections with o.paper also record readings in a table and plot them: o.read() -> [x, y], o.paper(rows) -> {x, y, title, line} for core/plot.js */
  if(o.paper){ Object.assign(s, {
    max:12, take(quiet){ const p = this.read(), k = this.pts.findIndex(q => q[0] === p[0]); if(k >= 0) this.pts.splice(k, 1); else if(this.pts.length >= this.max) return; this.pts.push(p); if(!quiet) blip(520, .06, .05); },
    startPlot(rows, x = {}){ this.given = !!rows; const R = rows || this.pts.map(p => p.slice()), old = this.was; this.plot = labPlot(Object.assign({rows:R}, this.paper(R), x)); if(old) R.forEach((q, i) => { const k = old.rows.findIndex(w => w[0] === q[0] && w[1] === q[1]); if(k >= 0 && old.at[k]) this.plot.at[i] = old.at[k].slice(); }); this.plot.cur = Math.max(0, this.plot.at.findIndex(a => !a)); this.was = null; renderControls(); renderTools(); renderPlay(); },
    readBox(){ const n = this.pts.length; return `<div class="oh">Readings <span>${n}</span></div><div class="ecbtn two"><button class="btn go" data-act="take" ${n >= this.max ? 'disabled' : ''}>Record</button><button class="btn go" data-act="clear" ${n ? '' : 'disabled'}>Clear</button><button class="btn go" data-act="plot" ${n > 1 ? '' : 'disabled'}>Plot graph</button></div>`; },
    drawTable(b){ panelBox(b.x, b.y, b.w, b.h, 'READINGS'); const p = this.paper(this.pts.length ? this.pts : [[1, 1]]); labTable({x:b.x + 12, y:b.y + 30, w:b.w - 24, h:b.h - 40}, {x:p.x, y:p.y, rows:this.pts, min:Math.max(8, this.pts.length), colX:p.colX, colY:p.colY}); }});
    const act = s.act, ov = s.overlay, dr = s.draw, cf = s.cfg;
    s.cfg = function(x, quiet){ const take = x && x.take, y = x && Object.assign({}, x); if(y) delete y.take; this.pts = []; this.was = null; this.given = this.marked = false; cf.call(this, y, quiet); this.kept = x; for(const t of take || []){ Object.assign(this, t); this.take(true); } if(take) for(const k in this.base) if(k in take[0]) this[k] = (y && k in y ? y : this.base)[k]; };
    s.act = function(a){ if(a === 'take') return this.take(); if(a === 'clear'){ this.pts = []; return; } if(a === 'plot') return this.startPlot(); if(a === 'more'){ this.was = this.plot; this.plot = null; renderTools(); return; } if(a === 'marks'){ this.plot.check(); blip(this.plot.done ? 760 : 260, .12, .05); return; } act.call(this, a); };
    s.overlay = function(){ return this.plot ? ePlotButtons(this) : ov.call(this); };
    s.draw = function(){ if(this.plot) ePlotStage(this, this.plot.title); else dr.call(this); }; 
    s.reset = function(){ const P = this.plot; if(P){ P.at = P.at.map(a => P.pickOdd != null ? a : null); P.bad = []; P.odd = null; P.cur = 0; P.done = false; P.msg = ''; return; } this.cfg(this.kept || null); this.card = null; this.autoCard = null; }; }
  LAB.starsOf[o.id] = {}; SIMS.push(s); return s; }
/* the stage in two parts: a picture above the controls. Returns the picture's box. */
function eStage(title, ctl = 164){ drawLab(H - ctl, {deco:[], lamps:[W*.25, W*.75]}); const b = {x:12, y:12, w:W - 24, h:H - ctl - 24}; panelBox(b.x, b.y, b.w, b.h, title); return b; }
/* a row of control boxes along the bottom: [[id, share of the width, html], ...] */
function eBoxes(list, h = 142){ const w = W - 40 - 12*(list.length - 1), t = list.reduce((a, b) => a + b[1], 0); let x = 20; return {boxes:list.map(([id, f, html]) => { const bw = Math.round(w*f/t), b = {id, x, y:H - h, w:bw, cls:'pnl', html}; x += bw + 12; return b; })}; }
const eHead = (t, html) => `<div class="oh">${t}</div>${html}`;
const eTiles = (k, list, cur, cls = 'sm2') => tilesHTML(k, list.map(([v, label]) => ({v, label})), cur, cls);
/* a meter with its reading beside it */
/* beside a meter there may be no room on a phone: then its reading goes below it */
const eSide = (text, x, side, m = 14) => { const w = tw(text, 17, 800) + 24; return side === 'r' && x + 25 + w > W - m || side === 'l' && x - 25 - w < m ? 'b' : side; };
function eMeter(kind, x, y, text, side = 'r'){ side = eSide(text, x, side); eSym(kind, x, y); const o = {size:15, w:800, bar:kind === 'A' ? EC.I : EC.V}; if(side === 'r') pill(text, x + 25, y, o); else if(side === 'l') pill(text, x - 25, y, Object.assign(o, {align:'right'})); else pill(text, x, y + (side === 'b' ? 34 : -34), Object.assign(o, {align:'center'})); }
/* a voltmeter across the part of a wire from xa to xb, d below it */
function eVolt(xa, xb, y, d, text, o = {}){ eLine([xa, y], [xa, y + d], [xb, y + d], [xb, y]); dot(xa, y, 4, EC.wire); dot(xb, y, 4, EC.wire); if(text == null) eSym('V', (xa + xb)/2, y + d, o); else { eSym('V', (xa + xb)/2, y + d); pill(text, xb + 8, y + d, {size:15, w:800, bar:EC.V}); } }

/* working with every = in one column: eW('V = I × R = 0.30 × 20 = 6 V'), with | between separate lines of working */
const eW = t => `<span class="ework">${t.split('|').map(l => l.trim().split(' = ').map((p, i, a) => i ? `<span>${i === 1 ? a[0] : ''}</span><span>=</span><span>${p}</span>` : '').join('')).join('')}</span>`;
document.head.insertAdjacentHTML('beforeend', '<style>.ework{display:grid;grid-template-columns:max-content max-content 1fr;column-gap:8px;justify-content:start;margin:6px 0;line-height:1.5;font-weight:650;white-space:nowrap}.ework>span{text-align:left}.ework>span:nth-child(3n+1){text-align:right}.cc .ework{justify-content:center;grid-template-columns:max-content max-content max-content;font-size:1.15rem}</style>');
