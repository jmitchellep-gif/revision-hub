/* Wave basics, new version (preview): one wave drawn across the whole lab bench.
   A wave is {k: 'rope' | 'spring' | 'pond', A: cm, f: Hz, t: s since the motor started, xm: where the marker is, in m}.
   The wave leaves the motor at x = 0 and travels at WV.v, so the far end is still until the wave reaches it. The first half wave grows from nothing.
   The motor, stand, rail, tank and duck are stand-ins until ChatGPT draws them (docs/IMAGES-TO-REPLACE.md). */
const wbTau = (o, x) => o.t - x/WV.v;
/* the displacement in cm of the piece that rests at x metres */
const wbY = (o, x) => { const u = wbTau(o, x); return u <= 0 ? 0 : o.A*Math.min(1, u*o.f*2)*Math.sin(2*Math.PI*o.f*u); };
/* places from lo to hi that are a fraction q through their cycle (¼ crest, ¾ trough). The first half wave is left out */
function wbAt(o, q, lo, hi){ const out = [], n = Math.ceil(o.f*o.t); for(let i = n; i >= 1; i--){ const x = WV.v*(o.t - (i + q)/o.f); if(x >= lo && x <= hi) out.push(x); } return out; }
/* complete waves that have passed the marker */
const wbPast = o => Math.max(0, Math.floor(o.f*wbTau(o, o.xm) + 1e-6));

/* where things go. full: the wave has the bench to itself; otherwise a graph sits below it */
function wbGeo(o, full, B, H0){ const L = 74, w = W - L - 34, X = x => L + w*x/WV.wide, top = full ? 0 : 4, h = H0 || (full ? B : Math.round(B*(o.k === 'pond' ? .4 : .37))), g = {L, w, X, B, full, h, end:W};
  if(o.k === 'pond'){ g.dx = Math.min(54, W*.06); g.dy = -h*(full ? .3 : .34); g.base = full ? B - 28 : h; g.m = g.base - h*(full ? .27 : .3); g.s = h*(full ? .0165 : .022); }
  else { g.m = top + h*.5; g.s = h*(full ? .26 : .36)/40; g.base = full ? B : h; }
  g.y = x => g.m - wbY(o, x)*g.s; g.sx = x => o.k === 'spring' ? X(x + wbY(o, x)/100) : X(x); return g; }

function wbMotor(g, y0, y1){ const x = g.L - 60; rr(x, y0, 38, y1 - y0, 8); stShape(LT.cream, 2.2); rr(x + 8, y0 + 9, 22, 13, 4); stShape(LT.amber, 1.6); for(let i = 0; i < 3; i++) if(y0 + 31 + i*7 < y1 - 6) wvLine([[x + 10, y0 + 31 + i*7], [x + 28, y0 + 31 + i*7]], LT.shade, 2.4); }
const wbShadow = (pts, dy = 12) => wvLine(pts.map(([x, y]) => [x + 7, y + dy]), 'rgba(3,10,14,.28)', 9);

function wbRope(g, o, xs){ const p = xs.map(x => [g.X(x), g.y(x)]), y0 = g.y(0), post = g.full ? g.B : g.h;
  if(g.full){ rr(g.L - 47, g.m + 70, 12, post - g.m - 70, 3); stShape(LT.metal, 1.8); rr(g.L - 66, post - 12, 50, 12, 4); stShape(LT.dark, 1.8); }
  wvLine([[g.L - 4, g.m], [g.end, g.m]], 'rgba(207,224,230,.38)', 1.6, [7, 7]); if(g.full) wbShadow(p);
  const my = g.full ? g.m + 24 : Math.min(g.m + 14, g.h - 48); wvLine([[g.L - 41, my + 4], [g.L - 41, y0], [g.L, y0]], LT.ink, 9); wvLine([[g.L - 41, my + 4], [g.L - 41, y0], [g.L, y0]], '#b9c3ca', 5); wbMotor(g, my, my + (g.full ? 62 : 46));
  const fat = g.full ? 13 : 10; wvLine(p, LT.ink, fat); wvLine(p, LT.cream, fat - 4); 
  /* the twists stay on the same piece of rope, so they show that the rope goes up and down but not along */
  ctx.save(); ctx.strokeStyle = '#c9a77f'; ctx.lineWidth = 1.7; ctx.beginPath(); const hw = (fat - 5)/2; for(let x = .02; x < xs[xs.length - 1]; x += .03){ const X = g.X(x), Y = g.y(x); ctx.moveTo(X - 2.2, Y + hw); ctx.lineTo(X + 2.2, Y - hw); } ctx.stroke(); ctx.restore(); dot(g.L, y0, 5, LT.metal, LT.ink, 1.8); }

function wbSpring(g, o){ const q = g.full ? Math.min(56, g.h*.15) : g.h*.2, n = Math.round(g.w/15), xe = WV.wide*(g.end - g.L)/g.w, rail = g.m - q - (g.full ? 62 : 22), N = Math.ceil(n*xe/WV.wide) + 1, D = x => g.sx(x), base = i => WV.wide*i/n;
  if(g.full){ rr(g.L - 47, rail, 12, g.B - rail, 3); stShape(LT.metal, 1.8); rr(g.L - 66, g.B - 12, 50, 12, 4); stShape(LT.dark, 1.8); } rr(g.L - 50, rail - 5, g.end - g.L + 60, 9, 3); stShape(LT.metal, 1.8);
  ctx.save(); ctx.strokeStyle = 'rgba(226,236,240,.4)'; ctx.lineWidth = 1.2; ctx.beginPath(); for(let i = 0; i <= N; i += 5){ ctx.moveTo(g.X(base(i)), rail + 4); ctx.lineTo(D(base(i)), g.m - q); } ctx.stroke(); ctx.restore();
  wbMotor(g, g.m - 27, g.m + 27); wvLine([[g.L - 22, g.m], [D(0), g.m]], LT.ink, 9); wvLine([[g.L - 22, g.m], [D(0), g.m]], '#b9c3ca', 5);
  const mk = Math.round(o.xm/WV.wide*n), half = (front, c, lw) => { ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.beginPath(); for(let i = 0; i <= N; i++) if(o.mark === false || i !== mk){ const x = D(base(i)), x1 = D(base(i + .5)), x2 = D(base(i + 1)); if(front){ ctx.moveTo(x, g.m - q); ctx.bezierCurveTo(x + 9, g.m - q, x1 + 7, g.m + q, x1, g.m + q); } else { ctx.moveTo(x1, g.m + q); ctx.bezierCurveTo(x1 - 7, g.m + q, x2 - 9, g.m - q, x2, g.m - q); } } ctx.stroke(); };
  ctx.save(); ctx.lineCap = 'round'; half(false, '#66757f', 2.6); half(true, LT.ink, 5.4); half(true, '#dfe7ea', 3); if(o.mark !== false){ const x = D(base(mk)), x1 = D(base(mk + .5)); for(const [c, lw] of [[LT.ink, 10], [LT.amber, 6.5]]){ ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(x, g.m - q); ctx.bezierCurveTo(x + 9, g.m - q, x1 + 7, g.m + q, x1, g.m + q); ctx.stroke(); } } ctx.restore(); g.q = q; g.mk = base(mk); }

function wbPond(g, o, xs){ const f = xs.map(x => [g.X(x), g.y(x)]), l = g.L - 18, y0 = g.y(0), n = f.length, back = g.base - 6;
  f.unshift([l, y0]); const dx = g.dx, dy = g.dy, bot = g.base - 4;
  /* back glass, the surface in strips, then the front glass */
  ctx.beginPath(); ctx.moveTo(l + dx, g.m + dy - (g.full ? 44 : 20)); ctx.lineTo(g.end, g.m + dy - (g.full ? 44 : 20)); ctx.lineTo(g.end, g.m + dy + 30); ctx.lineTo(l + dx, g.m + dy + 30); ctx.closePath(); ctx.fillStyle = 'rgba(170,215,232,.08)'; ctx.fill();
  for(let i = 0; i < n; i++){ const a = f[i], b = f[i + 1], up = clamp((g.m - (a[1] + b[1])/2)/(g.s*4), -1, 1), sl = clamp((b[1] - a[1])/(b[0] - a[0] || 1)*2.2, -1, 1), k = clamp(.45 + up*.3 + sl*.3, 0, 1), c = [38 + 78*k, 104 + 92*k, 142 + 84*k].map(Math.round); ctx.fillStyle = `rgb(${c})`; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0] + .8, b[1]); ctx.lineTo(b[0] + dx + .8, b[1] + dy); ctx.lineTo(a[0] + dx, a[1] + dy); ctx.closePath(); ctx.fill(); }
  for(const x of wbAt(o, .25, 0, xs[xs.length - 1])) wvLine([[g.X(x), g.y(x)], [g.X(x) + dx, g.y(x) + dy]], '#effaff', 3.4);
  /* the bar the motor moves up and down */
  wvLine([[l + 6, y0 - 5], [l + 6 + dx, y0 - 5 + dy]], LT.ink, 13); wvLine([[l + 6, y0 - 5], [l + 6 + dx, y0 - 5 + dy]], '#b9c3ca', 8);
  g.duck = () => { if(o.mark === false) return; wvDuck(g.X(o.xm) + dx*.5, g.y(o.xm) + dy*.5 + 5, g.full ? 1.35 : .85); };
  g.duck(); ctx.beginPath(); ctx.moveTo(l, bot); f.forEach(p => ctx.lineTo(p[0], p[1])); ctx.lineTo(g.end, bot); ctx.closePath(); const gr = ctx.createLinearGradient(0, g.m, 0, bot); gr.addColorStop(0, '#2f7ea6'); gr.addColorStop(1, '#153f59'); ctx.fillStyle = gr; ctx.globalAlpha = .93; ctx.fill(); ctx.globalAlpha = 1; wvLine(f, '#d8f2fc', 3);
  wvLine([[l, g.m - (g.full ? 44 : 20)], [l, bot], [g.end, bot]], '#cfe6ee', 4); wvLine([[l, g.m - (g.full ? 44 : 20)], [l + dx, g.m + dy - (g.full ? 44 : 20)]], 'rgba(207,230,238,.55)', 2.4); wvLine([[l, g.m - (g.full ? 44 : 20)], [g.end, g.m - (g.full ? 44 : 20)]], 'rgba(207,230,238,.45)', 2.4);
  const my = clamp(y0 - 40, 4, 1e4); wvLine([[g.L - 41, g.m - 46], [g.L - 41, y0 - 5], [l + 6, y0 - 5]], LT.ink, 8); wvLine([[g.L - 41, g.m - 46], [g.L - 41, y0 - 5], [l + 6, y0 - 5]], '#b9c3ca', 4.5); const h = g.full ? 58 : 40; wbMotor(g, g.m - 48 - h, g.m - 48); if(g.full){ rr(g.L - 66, g.m - 54, 10, g.B - g.m + 54, 3); stShape(LT.metal, 1.8); } }

/* the names on the picture: wavelength, amplitude, and the parts of a spring or a pond */
function wbNames(g, o){ const hi = WV.wide*.985, z = {size:15, w:800, align:'center'}, sp = o.k === 'spring', c = wbAt(o, sp ? 0 : .25, .1, hi), top = o.k === 'pond' ? 0 : g.m - (sp ? g.q : o.A*g.s) - (g.full ? 34 : 22);
  if(sp){ const r = wbAt(o, .5, .1, hi), y = g.m + g.q + (g.full ? 34 : 20), a = c.find(x => g.X(x) > g.L + 60 && g.X(x) < g.end - 66); if(a != null){ pill('Compression', g.X(a), y, Object.assign({bar:C.sky}, z)); const b = r.find(x => Math.abs(g.X(x) - g.X(a)) > 122 && g.X(x) > g.L + 60 && g.X(x) < g.end - 60); if(b != null) pill('Rarefaction', g.X(b), y, Object.assign({bar:LT.metal}, z)); } }
  if(o.k === 'pond'){ const a = c.find(x => g.X(x) + g.dx < g.end - 60 && Math.abs(g.X(x) - g.X(o.xm)) > 70 && g.X(x) > g.L + 90); if(a != null){ const x = g.X(a) + g.dx, y = g.y(a) + g.dy; wvLine([[x, y - 2], [x + 8, y - 20]], '#effaff', 1.8); pill('Wavefront', x + 8, y - 33, Object.assign({bar:'#effaff'}, z)); } }
  if(c.length > 1){ const i = c.length > 2 && g.X(c[c.length - 1]) > g.end - 90 ? c.length - 3 : c.length - 2, a = g.X(c[i]), b = g.X(c[i + 1]); if(o.k === 'pond') wvSpan(a, b, g.base - (g.full ? 60 : 22), 'Wavelength', WC.len, {to:g.m, lo:0, hi:g.end, dy:.01}); else wvSpan(a, b, Math.max(16, top), 'Wavelength', WC.len, {to:g.m - (sp ? g.q + 4 : o.A*g.s), lo:0, hi:g.end, dy:.01});
    if(o.k === 'rope' && g.full){ const j = i ? c[i - 1] : c[i + 1], x = g.X(j) + 0, yy = g.m - o.A*g.s; if(o.A*g.s > 26){ wvArrow2(x, g.m, x, yy + 7, WC.amp); pill('Amplitude', clamp(x + 10, 0, g.end - 110), g.m + 20, {size:15, w:800, bar:WC.amp}); } } } }

/* the piece the student is watching, and the handle that moves it along the ruler */
function wbMark(g, o){ const x = g.X(o.xm), sp = o.k === 'spring'; if(o.k === 'rope'){ wvArrow2(x, g.m - o.A*g.s - 14, x, g.m + o.A*g.s + 14, WC.amp, 2.4); dot(x, g.y(o.xm), g.full ? 13 : 9, LT.amber, LT.ink, 2.6); dot(x - 3, g.y(o.xm) - 4, 3.2, 'rgba(255,255,255,.75)'); }
  if(sp){ const d = g.w*o.A/300, yy = g.m + g.q + (g.full ? 14 : 8); wvArrow2(g.X(g.mk) - d - 10, yy, g.X(g.mk) + d + 10, yy, WC.amp, 2.4); }
  if(o.k === 'pond'){ const cx = x + g.dx*.5 + 44, cy = g.m + g.dy*.5 - 8; wvArrow2(cx, cy - o.A*g.s - 9, cx, cy + o.A*g.s + 9, WC.amp, 2.4); } }
function wbRule(g, o, hand){ const y = g.B - 24; wvRule(g.L, y, g.w, [[0, '0'], [1/3, '1'], [2/3, '2'], [1, '3']], 30, 'm'); if(hand && o.mark !== false){ const x = g.X(o.xm); ctx.beginPath(); ctx.moveTo(x, y + 1); ctx.lineTo(x - 11, y - 16); ctx.lineTo(x + 11, y - 16); ctx.closePath(); stShape(LT.amber, 2); pill(`↔ ${fmt(o.xm, 2)} m`, clamp(x, 46, W - 46), y - 33, {size:15, w:800, align:'center'}); } }

/* the picture on a question's board */
const wbFig = (title, o) => () => { const r = boardBg(title), W0 = W; ctx.save(); ctx.beginPath(); ctx.rect(r.x, r.y, r.w, r.h); ctx.clip(); ctx.translate(r.x, r.y + (o.rule ? 0 : r.h*.08)); W = r.w; const h = r.h*(o.rule ? .84 : .8); wbDraw(Object.assign({A:o.k === 'spring' ? 7 : o.k === 'pond' ? 3 : 25, f:1, t:5.12, xm:1.5, lab:false}, o), false, h, h); W = W0; ctx.restore(); };

/* the whole picture. Returns its measurements */
function wbDraw(o, full, B, H0){ const g = wbGeo(o, full, B, H0), xe = WV.wide*(g.end + 4 - g.L)/g.w, n = Math.round(clamp(W/4, 90, 260)), xs = Array.from({length:n + 1}, (_, i) => xe*i/n);
  if(!full && !H0){ rr(0, g.h, W, 7, 0); ctx.fillStyle = '#8a6645'; ctx.fill(); }
  if(o.k === 'rope') wbRope(g, o, xs); else if(o.k === 'spring') wbSpring(g, o); else wbPond(g, o, xs); if(o.mark !== false) wbMark(g, o); if(o.lab) wbNames(g, o); return g; }

/* two upright lines that the student drags. a, b: where they are; put: from a value to the stage */
function wbCallipers(X, a, b, y0, y1, text){ const xa = X(a), xb = X(b), yy = y0 + 13; for(const x of [xa, xb]){ wvLine([[x, y0 + 12], [x, y1]], 'rgba(6,16,22,.7)', 5); wvLine([[x, y0 + 12], [x, y1]], '#fff', 2.2); } if(Math.abs(xa - xb) > 34) wvArrow2(xa + (xb > xa ? 12 : -12), yy, xb + (xb > xa ? -12 : 12), yy, '#fff', 2.4); for(const x of [xa, xb]){ dot(x, yy, 12, LT.amber, LT.ink, 2.4); wvLine([[x - 3, yy - 4], [x - 3, yy + 4]], LT.ink, 1.8); wvLine([[x + 3, yy - 4], [x + 3, yy + 4]], LT.ink, 1.8); } if(text) pill(text, clamp((xa + xb)/2, 50, W - 50), yy + (Math.abs(xa - xb) > 130 ? 0 : 27), {size:16, w:800, align:'center'}); }

/* names on a graph: the distance or time of one wave, and the amplitude. first: the first crest; len: one wave; x runs from 0 to max; keep: where the amber dot is.
   One wave is marked between two crests, or two troughs, that are both on the graph. At crest height the space between two crests is empty, so the name goes there when there is no room above.
   The amplitude is marked on another crest, away from the dot, with its name under the middle line, where the space below a crest is empty */
function wbGraphNames(g, A, len, first, max, name, c, keep){ const at = q => { const out = []; for(let x = first + q*len - Math.ceil(first/len + q)*len; x <= max; x += len) if(x >= -1e-6) out.push(x); return out; }, cr = at(0), tr = at(.5), up = cr.length > 1, p = up ? cr : tr, z = {size:15, w:800, align:'center'};
  let a = null; if(p.length > 1){ a = p[p.length - 2]; const xa = g.X(a), xb = g.X(a + len), Y = v => g.Y(up ? v : -v), out = Y(A) + (up ? -16 : 16), room = up ? out > g.T + 8 : out < g.T + g.Ht - 8, y = room ? out : Y(A), wide = xb - xa > 132;
    for(const x of [xa, xb]) if(room) wvLine([[x, y], [x, Y(A)]], c, 1.6, [4, 4]); wvArrow2(xa, y, xb, y, c); pill(name, clamp((xa + xb)/2, g.L + 58, g.L + g.Wd - 58), wide ? y : y + (up ? -19 : 19), Object.assign({bar:c}, z)); }
  const free = cr.filter(x => a == null || !up || x < a - 1e-6), m = (free.length ? free : cr).slice().sort((x, y) => Math.abs(y - keep) - Math.abs(x - keep))[0]; if(m == null) return;
  wvArrow2(g.X(m), g.Y(0), g.X(m), g.Y(A), WC.amp); pill('Amplitude', clamp(g.X(m), g.L + 54, g.L + g.Wd - 54), g.Y(0) + 17, Object.assign({bar:WC.amp}, z)); }
