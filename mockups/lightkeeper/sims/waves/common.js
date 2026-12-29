/* Waves Lab: the pictures and graphs its sections share. Load after electricity/circuits.js, which has eSec() and the control boxes.
   One wave is {k: 'rope' | 'spring' | 'pond', A: amplitude in cm, f: frequency in Hz, v: speed in m/s, t: time in s}. The marked particle is at WV.xm and its displacement is A sin(2πft).
   The motor, rope, spring, pond, duck, tank, loudspeaker and aerials are stand-ins until ChatGPT draws them (docs/IMAGES-TO-REPLACE.md). */
const LT = {ink:'#681858', cream:'#f8e8d0', shade:'#e9d0b0', amber:'#d98a00', metal:'#7d8792', dark:'#4d5761', screen:'#141e3c'};
const stShape = (fill, w = 2) => { ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = LT.ink; ctx.lineWidth = w; ctx.lineJoin = 'round'; ctx.stroke(); };
/* a meter with a screen. The label is under the reading */
function ltMeter(x, y, w, h, name, text, bar){ rr(x, y, w, h, 9); stShape(LT.cream); rr(x + 8, y + 8, w - 16, h - 36, 5); stShape(LT.screen, 1.5); let z = 20; while(z > 15 && tw(text, z, 800) > w - 40) z--; txt(text, x + w/2 + 3, y + 8 + (h - 36)/2 + 1, {size:z, w:800, align:'center', color:'#fff'}); ctx.fillStyle = bar; rr(x + 13, y + 14, 4, h - 48, 2); ctx.fill(); txt(name, x + w/2, y + h - 14, {size:15, w:750, align:'center', color:LT.ink}); }

const WC = {wave:C.orange, len:C.sky, amp:C.yellow, per:C.purple, water:'#2f6f93', deep:'#1d4d6b', crest:'#c9ecfa'};
const WV = {xm:1.5, wide:3, v:1.2};
const wvLine = (pts, c, w, dash) => { ctx.save(); ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; if(dash) ctx.setLineDash(dash); ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.restore(); };
/* a number written as in the exam: 5000, but 20 000 */
const wvN = v => v >= 1e4 ? String(Math.round(v)).replace(/\B(?=(\d{3})+$)/g, '\u00a0') : String(v);
const wvLam = o => (o.v || WV.v)/o.f;
/* the displacement in cm of the particle that rests at x metres */
const wvY = (o, x) => o.A*Math.sin(2*Math.PI*(o.f*o.t - (x - WV.xm)/wvLam(o)));
/* every place from lo to hi that is a fraction q through its cycle: q = ¼ is a crest, ¾ a trough, 0 a compression, ½ a rarefaction */
function wvAt(o, q, lo, hi){ const L = wvLam(o), out = []; let x = WV.xm + L*(o.f*o.t - q); x -= Math.floor((x - lo)/L)*L; for(; x <= hi + 1e-9; x += L) out.push(x); return out; }
/* a line with an arrowhead at both ends */
function wvArrow2(x0, y0, x1, y1, c, w = 2.6){ const m = [(x0 + x1)/2, (y0 + y1)/2]; fArrow(m[0], m[1], x0, y0, c, {lw:w, h:9}); fArrow(m[0], m[1], x1, y1, c, {lw:w, h:9}); }
/* the distance between two places on a wave, with its name */
function wvSpan(x0, x1, y, text, c, o = {}){ for(const x of [x0, x1]) wvLine([[x, y - 8], [x, o.to == null ? y + 8 : o.to]], c, 1.6, o.to == null ? null : [4, 4]); wvArrow2(x0, y, x1, y, c); if(text) pill(text, clamp((x0 + x1)/2, (o.lo || 0) + tw(text, 15, 800)/2 + 12, (o.hi || W) - tw(text, 15, 800)/2 - 12), y + (o.dy || -18), {size:15, w:800, align:'center', bar:c}); }
/* a rule along the bottom of a picture. marks: [[place from 0 to 1, text], ...]; n = small divisions in all */
function wvRule(x, y, w, marks, n, unit){ rr(x - 8, y, w + 16, 30, 4); stShape(LT.cream, 1.8); for(let i = 0; i <= n; i++){ const X = x + w*i/n, big = marks.some(m => Math.abs(m[0] - i/n) < 1e-6); wvLine([[X, y + 1], [X, y + (big ? 11 : 6)]], LT.ink, big ? 2 : 1.2); } marks.forEach(([f, t], i) => txt(t + (i === marks.length - 1 && unit ? ' ' + unit : ''), x + w*f, y + 20, {size:14, w:750, align:i === marks.length - 1 && unit ? 'right' : i ? 'center' : 'left', color:LT.ink})); }

/* a duck, seen from the side or from above. (x, y) is where it sits on the water */
function wvDuck(x, y, k, above){ ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  if(above){ ctx.beginPath(); ctx.ellipse(0, 0, 20, 12, 0, 0, 7); stShape(LT.cream); ctx.beginPath(); ctx.moveTo(24, -4); ctx.lineTo(35, 0); ctx.lineTo(24, 4); ctx.closePath(); stShape(LT.amber, 1.6); dot(18, 0, 8, LT.shade, LT.ink, 2); }
  else { ctx.beginPath(); ctx.moveTo(-26, -13); ctx.quadraticCurveTo(-16, -9, -8, -13); ctx.quadraticCurveTo(8, -18, 20, -7); ctx.quadraticCurveTo(17, 7, 0, 7); ctx.quadraticCurveTo(-20, 7, -26, -13); ctx.closePath(); stShape(LT.cream); ctx.beginPath(); ctx.moveTo(24, -25); ctx.lineTo(36, -21); ctx.lineTo(24, -17); ctx.closePath(); stShape(LT.amber, 1.6); dot(16, -22, 10, LT.cream, LT.ink, 2); dot(19, -25, 1.8, LT.ink); ctx.beginPath(); ctx.ellipse(-4, -5, 11, 5, -.15, 0, 7); stShape(LT.shade, 1.5); }
  ctx.restore(); }

/* the three waves. o: a wave, with lab: show names; mark: false for no marked particle; rule: false for no rule. Returns a function from metres to the stage */
function wvScene(r, o){ const L = r.x + 46, w = r.w - 62, X = x => L + w*x/WV.wide, ruled = o.rule !== false, hh = r.h - (ruled ? 38 : 0), T = r.y, end = r.x + r.w - 2, xe = WV.wide*(end - L)/w, xs = Array.from({length:161}, (_, i) => xe*i/160), z = {size:15, w:750};
  ctx.save(); ctx.beginPath(); ctx.rect(r.x, r.y, r.w, r.h); ctx.clip();
  if(ruled) wvRule(L, r.y + r.h - 32, w, [[0, '0'], [1/3, '1'], [2/3, '2'], [1, '3']], 30, 'm');
  const motor = (y0, y1) => { rr(r.x + 4, y0, 32, y1 - y0, 6); stShape(LT.metal); rr(r.x + 11, y0 + 9, 18, Math.max(10, (y1 - y0)*.35), 4); stShape(LT.amber, 1.5); };
  if(o.k === 'rope'){ const m = T + hh*.54, s = hh*.34/40, y = x => m - wvY(o, x)*s, p = xs.map(x => [X(x), y(x)]); wvLine([[L, m], [end, m]], 'rgba(207,224,230,.4)', 1.5, [6, 6]); motor(m + 22, T + hh - 2); wvLine([[r.x + 20, m + 24], [r.x + 20, y(0)], [L, y(0)]], LT.metal, 5);
    wvLine(p, LT.ink, 9); wvLine(p, LT.cream, 5); if(o.lab){ const c = wvAt(o, .25, .02, WV.wide - .02); if(c.length > 1){ const i = Math.max(0, c.length - 2 - (c.length > 2 ? 1 : 0)); wvSpan(X(c[i]), X(c[i + 1]), T + 26, 'Wavelength', WC.len, {to:m - o.A*s, lo:r.x, hi:end, dy:0}); } }
    if(o.mark !== false){ const px = X(WV.xm); wvArrow2(px, m - o.A*s - 12, px, m + o.A*s + 12, WC.amp); dot(px, y(WV.xm), 9, LT.amber, LT.ink, 2.2); if(o.lab) txt('Rope moves', px - 14, m + o.A*s + 8, Object.assign({color:WC.amp, align:'right'}, z)); } }
  if(o.k === 'spring'){ const m = T + hh*.54, q = Math.min(38, hh*.17), n = Math.max(36, Math.min(66, Math.round(w/8))), D = x => X(x + wvY(o, x)/100); motor(m - 22, m + 22);
    wvLine([[r.x + 36, m], [D(0), m]], LT.metal, 5); for(let i = 0; i <= n*xe/WV.wide + 1; i++){ const x = i === Math.round(n/2) ? WV.xm : WV.wide*i/n, a = D(x), hit = o.mark !== false && i === Math.round(n/2); ctx.beginPath(); ctx.ellipse(a, m, 4.5, q, .1, 0, 7); ctx.strokeStyle = hit ? LT.amber : '#cbd5da'; ctx.lineWidth = hit ? 5 : 2.2; ctx.stroke(); }
    if(o.lab){ const c = wvAt(o, 0, .12, WV.wide - .12), g = wvAt(o, .5, .12, WV.wide - .12); if(c.length > 1) wvSpan(X(c[0]), X(c[1]), T + 26, 'Wavelength', WC.len, {to:m - q - 5, lo:r.x, hi:end, dy:0}); const yb = m + q + 40, a = c.find(x => X(x) > r.x + 60 && X(x) < end - 60), b = a == null ? g[0] : g.find(x => X(x) - X(a) > 118 || X(a) - X(x) > 118);
      if(a != null) txt('Compression', X(a), yb, Object.assign({align:'center'}, z)); if(b != null && X(b) > r.x + 50 && X(b) < end - 50) txt('Rarefaction', X(b), yb, Object.assign({align:'center'}, z)); }
    if(o.mark !== false){ const px = X(WV.xm), d = X(o.A/100) - X(0); wvArrow2(px - d - 12, m + q + 14, px + d + 12, m + q + 14, WC.amp); } }
  if(o.k === 'pond'){ const T0 = T + (o.lab ? 34 : 0), h1 = hh*.46 - (T0 - T), y1 = T0 + h1 + 12, m = y1 + (hh - h1 - 12 - (T0 - T))*.52, s = Math.min(5, hh*.02)*1.15, y = x => m - wvY(o, x)*s; rr(L - 6, T0 + 1, end - L + 6, h1, 6); ctx.fillStyle = WC.water; ctx.fill(); ctx.save(); ctx.clip();
    for(const x of wvAt(o, .25, 0, xe)) wvLine([[X(x), T0], [X(x), T0 + h1]], WC.crest, 5); ctx.restore(); rr(r.x + 28, T0 + 4, 12, h1 - 6, 4); stShape(LT.metal);
    ctx.beginPath(); ctx.moveTo(L - 6, T + hh - 3); ctx.lineTo(L - 6, y(-.05)); xs.forEach(x => ctx.lineTo(X(x), y(x))); ctx.lineTo(end, T + hh - 3); ctx.closePath(); ctx.fillStyle = WC.deep; ctx.fill(); wvLine(xs.map(x => [X(x), y(x)]), WC.crest, 3); rr(r.x + 28, y(0) - 12, 12, 26, 4); stShape(LT.metal);
    if(o.lab){ const c = wvAt(o, .25, .02, WV.wide - .02); if(c.length > 1){ const i = c.length - 2; wvSpan(X(c[i]), X(c[i + 1]), T + 24, 'Wavelength', WC.len, {to:T0, lo:r.x, hi:end, dy:0}); } if(c.length) pill('Wavefront', clamp(X(c[0]), L + 46, end - 50), T0 + h1 - 18, {size:15, w:800, align:'center', bar:WC.crest}); }
    if(o.mark !== false){ const k = clamp(hh/230, .7, 1.25); wvDuck(X(WV.xm), T0 + h1*(o.lab ? .42 : .55), k*.9, true); wvDuck(X(WV.xm), y(WV.xm), k); } }
  if(o.lab || o.way){ const yy = o.k === 'pond' ? T + hh - 18 : T + hh - 16, xr = end - 10, t = 'Wave travels'; const w0 = tw(t, 15, 750); txt(t, xr - 46 - w0, yy, Object.assign({color:'#fff'}, z)); fArrow(xr - 38, yy, xr, yy, '#fff', {lw:3, h:10}); }
  ctx.restore(); return X; }

/* graph paper with a middle line: displacement above and below. o: {xmax, xbig, xn, ymax, ybig, yn, xl, yl, xdp}. Returns {X, Y, L, T, Wd, Ht} */
function wvAxes(r, o){ const L = r.x + 62, T = r.y + 12, Wd = r.x + r.w - 18 - L, Ht = r.h - 58, X = v => L + v/o.xmax*Wd, Y = v => T + Ht/2 - v/o.ymax*Ht/2, nx = Math.round(o.xmax/o.xbig*o.xn), ny = Math.round(2*o.ymax/o.ybig*o.yn), dp = o.xdp == null ? (o.xbig % 1 ? 1 : 0) : o.xdp;
  for(const big of [0, 1]){ ctx.strokeStyle = big ? 'rgba(159,195,208,.46)' : 'rgba(159,195,208,.17)'; ctx.lineWidth = 1; ctx.beginPath(); for(let i = 0; i <= nx; i++) if((i % o.xn === 0) === !!big){ const x = L + i*Wd/nx; ctx.moveTo(x, T); ctx.lineTo(x, T + Ht); } for(let j = 0; j <= ny; j++) if((j % o.yn === 0) === !!big){ const y = T + j*Ht/ny; ctx.moveTo(L, y); ctx.lineTo(L + Wd, y); } ctx.stroke(); }
  wvLine([[L, T], [L, T + Ht]], '#eef4f6', 2); wvLine([[L, Y(0)], [L + Wd, Y(0)]], '#eef4f6', 2);
  for(let v = 0; v <= o.xmax + 1e-9; v += o.xbig) txt(fmt(v, dp), X(v), T + Ht + 13, {size:15, w:650, align:'center', color:'#dbe7ec'});
  if(!o.noY) for(let v = -o.ymax; v <= o.ymax + 1e-9; v += o.ybig) txt(eN(v), L - 7, Y(v), {size:15, w:650, align:'right', color:'#dbe7ec'});
  txt(o.xl, L + Wd/2, T + Ht + 35, {size:15, w:700, align:'center', color:'#e6f0f3'}); ctx.save(); ctx.translate(r.x + 13, T + Ht/2); ctx.rotate(-Math.PI/2); txt(o.yl == null ? 'Displacement (cm)' : o.yl, 0, 0, {size:15, w:700, align:'center', color:'#e6f0f3'}); ctx.restore(); return {X, Y, L, T, Wd, Ht}; }
const wvCurve = (g, f, xmax, c) => wvLine(Array.from({length:201}, (_, i) => [g.X(xmax*i/200), g.Y(f(xmax*i/200))]), c || WC.wave, 3);
/* the amplitude and the wavelength or time period, drawn on a graph. q: the first place the curve is at its highest */
function wvNames(g, A, first, len, xmax, names, c){ if(names[0]){ const x = first + len*Math.max(0, Math.floor((xmax - first)/len)), left = g.X(x) > g.L + g.Wd - 92; wvArrow2(g.X(x), g.Y(0), g.X(x), g.Y(A), WC.amp); pill(names[0], g.X(x) + (left ? -9 : 9), g.Y(A*.45), {size:15, w:800, align:left ? 'right' : 'left', bar:WC.amp}); }
  if(names[1]){ let a = first, up = true; if(a + len > xmax + 1e-6){ a = first + len/2 > xmax ? first - len/2 : first + len/2; up = false; if(a + len > xmax + 1e-6) a = first - len/2; if(a < 0) a = null; } if(a == null){ a = first - len/4; if(a < -1e-6 || a + len > xmax + 1e-6) return; wvSpan(g.X(a), g.X(a + len), g.Y(0), names[1], c, {lo:g.L, hi:g.L + g.Wd, dy:g.Ht*.3}); return; }
    wvSpan(g.X(a), g.X(a + len), g.Y(up ? A : -A), names[1], c, {lo:g.L, hi:g.L + g.Wd, dy:up ? -16 : g.Y(-A) + 32 > g.T + g.Ht ? -18 : 18}); } }
/* a graph for a question: a sine curve. o: axes, A, len (wavelength or period), at: where in the cycle it starts */
const wvGraphFig = (title, o) => () => { const r = boardBg(title), g = wvAxes({x:r.x + 4, y:r.y, w:r.w - 8, h:r.h - 4}, o); wvCurve(g, x => o.A*Math.sin(2*Math.PI*(x/o.len + (o.at || 0))), o.xmax); if(o.extra) o.extra(g); };
/* a rope, spring or pond for a question */
const wvFig = (title, o) => () => { const r = boardBg(title); wvScene({x:r.x + 6, y:r.y + 4, w:r.w - 12, h:r.h - 10}, Object.assign({A:o.k === 'spring' ? 7 : o.k === 'pond' ? 3 : 25, f:1, t:.12, rule:false}, o)); };
/* a section that runs by itself as soon as a step, question or mode opens. Pause stops it, so that students can measure */
function wvSec(o){ const s = eSec(Object.assign({grp:'Waves', noPlay:false, run:true, step(dt){ this.t += dt; }}, o)), cf = s.cfg; s.cfg = function(x, quiet){ cf.call(this, x, quiet); if(!quiet && this.run && !(x && x.still)){ app.playing = true; renderPlay(); } }; return s; }
/* ten sections: without icons their names all fit beside the picture on a 700 px tall screen */
{ const st = document.createElement('style'); st.textContent = '@media (min-width:761px){#rail{gap:5px;padding:7px}#rail .tile{padding:5px 4px;line-height:1.14}#rail .tile svg{display:none}#rail .tile[aria-pressed]::before{display:none}}@media (min-width:761px) and (max-height:770px){#rail{gap:3px !important;padding:5px !important}#rail .tile{padding:1px 2px 2px !important;min-height:0 !important}#rail .tile span{line-height:1.02}}'; document.head.appendChild(st); }
/* known wrong answers, at each way a student might round them (as in energy/common.js) */
const wvR = L => { const o = {}; for(const [v, t] of L) for(const k of [v.toFixed(0), v.toFixed(1), v.toFixed(2), v.toPrecision(2), v.toPrecision(3), v.toPrecision(4)]) if(Math.abs(k - v) <= Math.abs(v)*.04) o[+k] = t; return o; };
