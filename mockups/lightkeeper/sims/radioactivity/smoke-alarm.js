/* The smoke alarm (John, 31 Dec): a whole alarm on a ceiling, then a zoom into it, so it is clear what is being looked at.
   Both lab pages load this. It replaces the scene in Uses and dangers and the small drawing on cards and questions. */
(() => { const u = SIMS.find(s => s.id === 'uses'), oldDraw = u.draw, oldBox = u.alarmBox;
/* two ways to show the inside: a zoom (live), or the cover fading off in the same place (preview page, for John to compare) */
const COVER = /alarm=cover/.test(location.search) || (/preview/.test(location.pathname) && !/alarm=zoom/.test(location.search)), CALM = matchMedia('(prefers-reduced-motion:reduce)').matches;
u.ceilY = () => narrow() ? 20 : 26;
u.geo = function(g){ const n = narrow(), cy = this.ceilY(); if(COVER){ const w = Math.min(W - (n ? 24 : 60), 720), x = (W - w)/2; return {n, P:{x:2, y:cy, w:W - 4, h:g.bench - cy - 2}, s:{x, y:cy, w, h:60}}; } const P = n ? {x:8, y:cy + 62, w:W - 16, h:g.bench - cy - 68} : {x:W*.27, y:cy + 18, w:W*.73 - 18, h:g.bench - cy - 34};
  const s = n ? {x:W/2 - 52, y:cy, w:104, h:36} : {x:W*.128 - Math.min(170, W*.2)/2, y:cy, w:Math.min(170, W*.2), h:Math.min(60, W*.075)}; return {n, P, s}; };
u.alarmBox = function(g){ const {n, P, s:A} = this.geo(g), m = n ? 12 : 22, cw = n ? 92 : 126; if(COVER) return {x:A.x + m, y:P.y + (n ? 20 : 30), w:A.w - 2*m - cw + (n ? 8 : 16), h:Math.min(n ? 132 : 168, P.h - (n ? 108 : 150)), cw}; const w = P.w - 2*(n ? 14 : 26) - 2*m - cw, h = Math.min(190, P.h - (n ? 96 : 156)); return {x:P.x + (n ? 14 : 26) + m, y:P.y + (n ? 28 : 68), w, h, cw}; };
u.draw = function(){ if(this.scn !== 'smoke'){ this.cov = null; return oldDraw.call(this); } const g = this.G(); drawLab(g.bench, {deco:[], lamps:[], bench:[]}); this.drawSmoke(g); this.drawFocus(g); };
u.drawSmoke = function(g){ const n = narrow(), c = this.alarmBox(g), now = performance.now()/1000, f = clamp(this.smokeIons(), 0, 1), dt = Math.min(.05, now - (this._t || now)); this._t = now;
  const {P, s:A} = this.geo(g), cz = this.ceilY(), m = n ? 12 : 22, L = c.x - m, R = c.x + c.w + c.cw + (n ? 4 : 6), B = c.y + c.h + (n ? 13 : 20), cy0 = c.y - (n ? 20 : 30);
  // ceiling
  if(COVER) A.h = B - A.y;
  const cg = ctx.createLinearGradient(0, 0, 0, cz); cg.addColorStop(0, '#8d9aa0'); cg.addColorStop(1, '#b9c3c7'); ctx.fillStyle = cg; ctx.fillRect(0, 0, W, cz); ctx.fillStyle = '#5f6c72'; ctx.fillRect(0, cz - 3, W, 3);
  txt('Ceiling', 14, cz/2 - 1, {size:n ? 11 : 13, w:800, color:'#1b2a31'});
  // smoke in the room, rising to the alarm
  if(this.smoke > .05){ for(let i = 0; i < 9; i++){ const q = ((now*.35 + i/9) % 1), x = A.x + A.w/2 + Math.sin(i*2.1 + now)*A.w*(.32 - .1*q), y0 = n ? P.y - 2 : g.bench - 10, y1 = A.y + A.h + 2, y = y0 + (y1 - y0)*q, rad = (n ? 9 : 24)*(1 - .35*q); ctx.globalAlpha = Math.min(1, this.smoke*1.3)*.5*Math.min(1, q*5, (1 - q)*6); const sg = ctx.createRadialGradient(x, y, 1, x, y, rad); sg.addColorStop(0, 'rgba(205,209,212,.95)'); sg.addColorStop(1, 'rgba(160,166,170,0)'); ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(x, y, rad, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; }
  // the whole alarm, closed, on the ceiling
  const ink = '#6b0f45', cream = '#fdf4e7', lw = n ? 1.8 : 2.4; ctx.lineWidth = lw; ctx.strokeStyle = ink; ctx.lineJoin = 'round';
  const beep = this.alarmOn(), blink = (now*4 | 0) % 2, ax = A.x, aw = A.w, ay = A.y, ah = A.h, cap = ah*.22; ctx.fillStyle = cream;
  if(!COVER){
  ctx.beginPath(); ctx.moveTo(ax + 5, ay + cap); ctx.lineTo(ax + aw - 5, ay + cap); ctx.lineTo(ax + aw - 5, ay + ah*.52); ctx.quadraticCurveTo(ax + aw - 8, ay + ah, ax + aw - ah*.8, ay + ah); ctx.lineTo(ax + ah*.8, ay + ah); ctx.quadraticCurveTo(ax + 8, ay + ah, ax + 5, ay + ah*.52); ctx.closePath(); ctx.fill(); ctx.stroke();
  rr(ax, ay, aw, cap, 2); ctx.fill(); ctx.stroke();
  const ns = 7, sw = (aw - ah*1.1)/ns; ctx.lineWidth = lw*1.5; ctx.lineCap = 'round'; for(const [k, yy] of [[0, .44], [1, .62]]) for(let i = 0; i < ns; i++){ const x = ax + ah*.55 + i*sw; ctx.beginPath(); ctx.moveTo(x + 3, ay + ah*yy); ctx.lineTo(x + sw - 4, ay + ah*yy); ctx.stroke(); } ctx.lineCap = 'butt';
  dot(ax + aw/2, ay + ah*.82, n ? 2.6 : 3.6, beep && blink ? C.orange : '#c9bfae', ink, 1);
  }
  if(beep){ ctx.strokeStyle = C.orange; ctx.lineWidth = 2.5; for(const d of [1, -1]) for(let i = 1; i <= 2 + blink; i++){ const X = ax + aw/2 + d*(aw/2 + 7), Y = ay + ah*.55; ctx.beginPath(); d > 0 ? ctx.arc(X, Y, i*6, -.7, .7) : ctx.arc(X, Y, i*6, Math.PI - .7, Math.PI + .7); ctx.stroke(); } }
  if(!COVER){
  n ? txt('Smoke alarm', ax - 30, ay + ah*.6, {size:12, w:800, color:'#eaf2f5', align:'right'}) : txt('Smoke alarm', ax + aw/2, ay + ah + 20, {size:14, w:800, color:'#eaf2f5', align:'center'});
  // zoom lines and the enlarged view
  const zc = '#8fd3f4'; ctx.fillStyle = 'rgba(143,211,244,.13)'; ctx.beginPath();
  if(n){ ctx.moveTo(ax - 4, ay + ah + 4); ctx.lineTo(ax + aw + 4, ay + ah + 4); ctx.lineTo(P.x + P.w, P.y); ctx.lineTo(P.x, P.y); } else { ctx.moveTo(ax + aw + 6, ay + 1); ctx.lineTo(P.x, P.y); ctx.lineTo(P.x, P.y + P.h); ctx.lineTo(ax + aw + 6, ay + ah + 5); } ctx.closePath(); ctx.fill();
  ctx.strokeStyle = zc; ctx.lineWidth = 1.8; ctx.beginPath(); if(n){ ctx.moveTo(ax - 4, ay + ah + 4); ctx.lineTo(P.x + 6, P.y); ctx.moveTo(ax + aw + 4, ay + ah + 4); ctx.lineTo(P.x + P.w - 6, P.y); } else { ctx.moveTo(ax + aw + 6, ay + 1); ctx.lineTo(P.x, P.y + 6); ctx.moveTo(ax + aw + 6, ay + ah + 5); ctx.lineTo(P.x, P.y + P.h - 6); } ctx.stroke();
  rr(ax - 6, ay - 1, aw + 12, ah + 7, 6); ctx.stroke();
  rr(P.x, P.y, P.w, P.h, 14); ctx.fillStyle = '#1a333e'; ctx.fill(); ctx.lineWidth = 2.5; ctx.stroke();
  if(!n) txt('Inside the smoke alarm', P.x + 20, P.y + 20, {size:15, w:800, color:'#eaf2f5'});
  }
  // case: a base plate against the ceiling, then the cover, cut open
  const qv = COVER && !n ? 46 : 34, qh = COVER && !n ? 58 : 40, body = () => { ctx.beginPath(); ctx.moveTo(L, cy0 + 8); ctx.lineTo(R, cy0 + 8); ctx.lineTo(R, B - qv); ctx.quadraticCurveTo(R - 2, B, R - qh, B); ctx.lineTo(L + qh, B); ctx.quadraticCurveTo(L + 2, B, L, B - qv); ctx.closePath(); };
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 6; body(); ctx.fillStyle = cream; ctx.fill(); ctx.restore();
  ctx.strokeStyle = ink; ctx.lineWidth = n ? 2 : 3; body(); ctx.stroke(); rr(L - 6, cy0, R - L + 12, n ? 8 : 11, 2); ctx.fillStyle = cream; ctx.fill(); ctx.stroke();
  // inside: the chamber and the circuit
  rr(c.x, c.y, c.w + c.cw - (n ? 6 : 14), c.h, 10); ctx.fillStyle = '#132229'; ctx.fill(); ctx.stroke();
  const sr = n ? 7.5 : 8.5, px0 = c.x + 46, px1 = c.x + c.w - 6, tpy = c.y + 8, bpy = c.y + c.h - 18, NG = n ? 4 : 6, gap = n ? 9 : 14, seg = (px1 - px0 - (NG - 1)*gap)/NG;
  // slots in the bottom of the cover, under the gaps in the lower plate
  for(let i = 0; i < NG - 1; i++){ const x = px0 + (i + 1)*seg + i*gap; ctx.fillStyle = '#132229'; ctx.fillRect(x, c.y + c.h - 2, gap, B - c.y - c.h + 4); ctx.beginPath(); ctx.moveTo(x, c.y + c.h); ctx.lineTo(x, B); ctx.moveTo(x + gap, c.y + c.h); ctx.lineTo(x + gap, B); ctx.stroke(); }
  const pg = y => { const q = ctx.createLinearGradient(0, y, 0, y + 10); q.addColorStop(0, '#dfe5e8'); q.addColorStop(1, '#8e9aa1'); return q; };
  ctx.fillStyle = pg(tpy); rr(px0, tpy, px1 - px0, 10, 3); ctx.fill(); ctx.fillStyle = pg(bpy); for(let i = 0; i < NG; i++){ rr(px0 + i*(seg + gap), bpy, seg, 10, 3); ctx.fill(); }
  ctx.fillStyle = '#77848b'; ctx.fillRect(px0, bpy + 8, px1 - px0, 2);
  dot(px0 - 11, tpy + 5, sr, '#ffd27a', '#7a5a10', 1.5); txt('+', px0 - 11, tpy + 5, {size:sr*1.7, w:900, color:'#3a2a00', align:'center'});
  dot(px0 - 11, bpy + 5, sr, '#9fd8f7', '#24546e', 1.5); txt('−', px0 - 11, bpy + 4.5, {size:sr*1.7, w:900, color:'#0b2a3a', align:'center'});
  // smoke rises through the slots
  ctx.save(); COVER ? rr(L, cz, R - L, P.h, 2) : rr(P.x + 2, P.y + 2, P.w - 4, P.h - 4, 12); ctx.clip();
  (this.puffs || []).forEach((s, i) => { if(!s.up){ s.up = 1; const q = i % (NG - 1); s.vx = 0; s.stop = -1e9; s.x = px0 + (q + 1)*seg + q*gap + gap/2; s.x1 = px0 + 40 + ((i*47) % (px1 - px0 - 80)); s.y = B + 24 + i*13; s.y1 = c.y + 36 + ((i*37) % (c.h - 72)); s.r *= n ? .8 : 1; }
    if(s.y > s.y1) s.y = Math.max(s.y1, s.y - 150*dt); if(s.y < bpy) s.x += (s.x1 - s.x)*Math.min(1, dt*3);
    ctx.globalAlpha = Math.min(1, s.a)*.75; const sg = ctx.createRadialGradient(s.x, s.y, 1, s.x, s.y, s.r); sg.addColorStop(0, 'rgba(196,200,204,.95)'); sg.addColorStop(1, 'rgba(160,166,170,0)'); ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 7); ctx.fill(); }); ctx.globalAlpha = 1; ctx.restore();
  if(this.smoke > .08) this.ions = this.ions.filter(() => Math.random() > dt*3);
  for(const o of this.ions){ const pos = o.s > 0; dot(o.x, o.y, 6, pos ? '#ffd27a' : '#9fd8f7'); txt(pos ? '+' : '−', o.x, o.y - .5, {size:11, w:900, color:pos ? '#3a2a00' : '#0b2a3a', align:'center'}); }
  for(const h of this.flash || []){ ctx.globalAlpha = Math.max(0, 1 - h.t/.35); dot(h.x, h.y, 4 + h.t*20, null, '#eaf2f5', 1.5); } ctx.globalAlpha = 1;
  if(typeof srcPic === 'undefined' || !srcPic(c.x + 21, c.y + c.h/2, 42, 0)){ rr(c.x + 6, c.y + c.h/2 - 18, 30, 36, 5); ctx.fillStyle = '#5b6a72'; ctx.fill(); rr(c.x + 32, c.y + c.h/2 - 8, 6, 16, 2); ctx.fillStyle = '#3c454b'; ctx.fill(); trefoil(c.x + 20, c.y + c.h/2, 8, C.yellow); }
  if(this.rad === 'alpha'){ ctx.save(); ctx.beginPath(); ctx.rect(c.x, tpy + 10, c.w, bpy - tpy - 10); ctx.clip(); this.rays(); ctx.restore(); }
  // circuit, inside the case
  const mx = c.x + c.w + (n ? 42 : 58), mr = n ? 27 : c.h < 150 ? 28 : 32, my = c.y + c.h*(c.h < 150 && !n ? .39 : .42), yT = tpy + 5, yB = bpy + 5, byy = c.y + c.h - (n || c.h < 150 ? 26 : 32);
  const path = [[px1, yT], [mx, yT], [mx, my - mr], null, [mx, my + mr], [mx, byy - 6], null, [mx, byy + 4], [mx, yB], [px1, yB]];
  ctx.strokeStyle = '#9aa6ad'; ctx.lineWidth = 3; ctx.beginPath(); let pen = false; for(const p of path){ if(!p){ pen = false; continue; } pen ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); pen = true; } ctx.stroke();
  ctx.strokeStyle = '#c9d1d6'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(mx - 15, byy - 6); ctx.lineTo(mx + 15, byy - 6); ctx.stroke(); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(mx - 8, byy + 4); ctx.lineTo(mx + 8, byy + 4); ctx.stroke();
  const segs = [[px1, yT, mx, yT], [mx, yT, mx, my - mr], [mx, my + mr, mx, byy - 6], [mx, byy + 4, mx, yB], [mx, yB, px1, yB]], tot = segs.reduce((s, q) => s + Math.hypot(q[2] - q[0], q[3] - q[1]), 0);
  this.flow = ((this.flow || 0) + f*.9) % 26; for(let i = 0; i < Math.floor(tot/26); i++){ let d = (i*26 + this.flow) % tot; for(const q of segs){ const l = Math.hypot(q[2] - q[0], q[3] - q[1]); if(d <= l){ dot(q[0] + (q[2] - q[0])*d/l, q[1] + (q[3] - q[1])*d/l, 3, rgba(C.sky, .25 + .75*f)); break; } d -= l; } }
  dot(mx, my, mr, '#f6f2e2', '#3a3a3a', 2); ctx.strokeStyle = '#555'; ctx.lineWidth = 1.5; for(let i = 0; i <= 6; i++){ const a = Math.PI*(1.15 + i*.7/6); ctx.beginPath(); ctx.moveTo(mx + Math.cos(a)*(mr - 10), my + 8 + Math.sin(a)*(mr - 10)); ctx.lineTo(mx + Math.cos(a)*(mr - 5), my + 8 + Math.sin(a)*(mr - 5)); ctx.stroke(); }
  const an = Math.PI*(1.15 + f*.7); ctx.strokeStyle = C.verm; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(mx, my + 8); ctx.lineTo(mx + Math.cos(an)*(mr - 8), my + 8 + Math.sin(an)*(mr - 8)); ctx.stroke(); dot(mx, my + 8, 3, '#333');
  if(this.rad !== 'alpha'){ ctx.save(); rr(P.x + 2, P.y + 2, P.w - 4, P.h - 4, 12); ctx.clip(); this.rays(); ctx.restore(); } /* beta and gamma go out through the case */
  // labels, all below the alarm
  if(COVER) ctx.globalAlpha = 1 - (this.cov == null ? 1 : this.cov);
  const S = n ? 12 : 13, ly = B + (n ? 17 : 24), lab = (s, x1, y1, x2, al) => { ctx.strokeStyle = 'rgba(234,242,245,.6)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, ly - 8); ctx.stroke(); dot(x1, y1, 2.2, '#eaf2f5'); txt(s, x2, ly, {size:S, w:700, color:'#dfe9ee', align:al || 'center'}); };
  const nm = RAD[this.rad].name;
  lab(nm + ' source', c.x + 20, c.y + c.h/2 + 12, n ? COVER ? 54 : Math.max(66, c.x + 24) : c.x + 20); lab('Metal plates', px0 + seg*(n ? 2.4 : 2.5) + gap*2, bpy + 5, px0 + seg*(n ? 2.4 : 2.5) + gap*2); lab('Battery', mx, byy + 5, mx);
  txt('A', mx, my + 19, {size:14, w:800, color:'#333', align:'center'});
  ctx.globalAlpha = 1; if(COVER) return this.cover(g, {n, c, L, R, B, cy0, body, ink, cream, dt, ly, beep, blink});
  const py = ly + (n ? 21 : 27); if(this.alarmOn()){ const on = (now*4 | 0) % 2; pill('BEEP!', n ? A.x + A.w + 62 : A.x + A.w/2, n ? A.y + A.h*.6 : A.y + A.h + 50, {align:'center', size:n ? 14 : 18, w:800, border:on ? C.orange : C.yellow}); } if(this.smoke > .08 && this.rad === 'alpha' && (this.puffs || []).some(s => s.y < bpy)) pill('Smoke absorbs the alpha', P.x + P.w/2, py, {align:'center', size:n ? 13 : 14, w:800}); };

/* the cover: on when the scene opens, then it fades to show the inside in the same place. The name stays underneath */
const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'btn'; btn.id = 'alarmCover'; btn.style.cssText = 'position:absolute;z-index:5;display:none;white-space:nowrap;padding:0 14px;font-size:14px;opacity:1;filter:none;pointer-events:auto';
document.getElementById('wrap').appendChild(btn); btn.addEventListener('click', e => { e.stopPropagation(); u.covOn = !u.covOn; if(CALM) u.cov = u.covOn ? 1 : 0; });
setInterval(() => { const on = COVER && app.sim === u && u.scn === 'smoke' && u._t && performance.now()/1000 - u._t < .5; if(!on && btn.style.display !== 'none' && !document.querySelector('#modal:not(.hidden),dialog[open]')) btn.style.display = 'none'; }, 300);
u.cover = function(g, o){ const {n, c, L, R, B, cy0, body, ink, cream, dt, ly, beep, blink} = o;
  if(this.cov == null){ this.cov = CALM ? 0 : 1; this.covOn = !CALM; this.covT = CALM ? null : 1.3; }
  if(this.covT != null){ this.covT -= dt; if(this.covT <= 0 || this.smoke > .5){ this.covT = null; this.covOn = false; } }
  this.cov = clamp(this.cov + (this.covOn ? 1 : -1)*dt/1.1, 0, 1); const a = this.cov;
  if(a > 0){ ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = cream; ctx.strokeStyle = ink; ctx.lineWidth = n ? 2 : 3; body(); ctx.fill(); ctx.stroke(); rr(L - 6, cy0, R - L + 12, n ? 8 : 11, 2); ctx.fill(); ctx.stroke();
    const N = 9, x0 = L + (R - L)*.14, sw = (R - L)*.72/N, H = B - cy0; ctx.lineWidth = n ? 5 : 8; ctx.lineCap = 'round'; for(const y of [.3, .43, .56]) for(let i = 0; i < N; i++){ ctx.beginPath(); ctx.moveTo(x0 + i*sw + sw*.16, cy0 + H*y); ctx.lineTo(x0 + (i + 1)*sw - sw*.16, cy0 + H*y); ctx.stroke(); } ctx.lineCap = 'butt';
    dot((L + R)/2, cy0 + H*.82, n ? 10 : 14, '#efe3d0', ink, 2); dot((L + R)/2 + (n ? 26 : 36), cy0 + H*.82, n ? 3.5 : 5, beep && blink ? C.orange : '#c9bfae', ink, 1.5); /* test button and light */ ctx.restore(); }
  const y = ly + (n ? 27 : 36); txt(a > .5 ? 'Smoke alarm' : 'Smoke alarm, cover off', L, y, {size:n ? 14 : 18, w:800, color:'#eaf2f5'});
  const py = y + (n ? 30 : 33); if(beep) pill('BEEP!', n ? L + 32 : L + 40, py, {align:'center', size:n ? 14 : 18, w:800, border:blink ? C.orange : C.yellow}); if(a < .5 && this.smoke > .08 && this.rad === 'alpha' && (this.puffs || []).some(s => s.y < c.y + c.h)) pill('Smoke absorbs the alpha', n ? L + 172 : (L + R)/2, py, {align:'center', size:n ? 13 : 14, w:800});
  const stage = document.getElementById('stage'); if(btn.parentElement !== stage.parentElement) stage.parentElement.appendChild(btn);
  const r = stage.getBoundingClientRect(), kx = r.width/W, t = this.covOn ? 'Take cover off' : 'Put cover on'; if(btn.textContent !== t) btn.textContent = t; btn.style.display = 'block'; const w0 = (btn.offsetParent || stage.parentElement).getBoundingClientRect(), hh = n ? 34 : 36; btn.style.height = btn.style.minHeight = hh + 'px'; const X = Math.round(r.left - w0.left + R*kx), Y = Math.round(r.top - w0.top + y*kx - hh/2); if(btn._p !== X + ',' + Y){ btn._p = X + ',' + Y; btn.style.left = X + 'px'; btn.style.top = Y + 'px'; btn.style.transform = 'translateX(-100%)'; } };

/* the small drawing on cards and questions: the same alarm, on a ceiling, cut open */
window.figSmokeAlarm = function(r){ const k = Math.min(r.w/380, r.h/216, 1.5), ox = r.x + (r.w - 380*k)/2, oy = r.y + (r.h - 216*k)/2, ink = '#6b0f45', cream = '#fdf4e7'; ctx.save(); ctx.translate(ox, oy); ctx.scale(k, k); ctx.lineJoin = 'round';
  ctx.fillStyle = '#a9b4b9'; ctx.fillRect(0, 0, 380, 16); ctx.fillStyle = '#5f6c72'; ctx.fillRect(0, 14, 380, 3);
  ctx.strokeStyle = ink; ctx.lineWidth = 2.5; ctx.fillStyle = cream; ctx.beginPath(); ctx.moveTo(26, 24); ctx.lineTo(354, 24); ctx.lineTo(354, 138); ctx.quadraticCurveTo(352, 172, 316, 172); ctx.lineTo(64, 172); ctx.quadraticCurveTo(28, 172, 26, 138); ctx.closePath(); ctx.fill(); ctx.stroke(); rr(20, 17, 340, 10, 2); ctx.fill(); ctx.stroke();
  rr(44, 42, 292, 112, 9); ctx.fillStyle = '#132229'; ctx.fill(); ctx.stroke();
  const px0 = 88, px1 = 252, T = 50, Q = 136, seg = 34, gap = (px1 - px0 - 4*seg)/3; for(let i = 0; i < 3; i++){ const x = px0 + (i + 1)*seg + i*gap; ctx.fillStyle = '#132229'; ctx.fillRect(x, 152, gap, 22); ctx.beginPath(); ctx.moveTo(x, 154); ctx.lineTo(x, 172); ctx.moveTo(x + gap, 154); ctx.lineTo(x + gap, 172); ctx.stroke(); }
  ctx.fillStyle = '#b9c4c9'; rr(px0, T, px1 - px0, 9, 3); ctx.fill(); for(let i = 0; i < 4; i++){ rr(px0 + i*(seg + gap), Q, seg, 9, 3); ctx.fill(); } ctx.fillStyle = '#77848b'; ctx.fillRect(px0, Q + 7, px1 - px0, 2);
  rr(50, 80, 28, 34, 5); ctx.fillStyle = '#5b6a72'; ctx.fill(); trefoil(64, 97, 8, C.yellow);
  for(const [x, y] of [[176, 70], [198, 90], [196, 107], [170, 124]]) fArrow(82, 97, x, y, rgba(C.alpha, .85), {lw:2, h:7});
  [[128, 74, 0], [150, 97, 1], [214, 74, 0], [216, 118, 1], [142, 121, 1], [182, 80, 0], [232, 96, 0], [186, 120, 1]].forEach(([x, y, p]) => fIon(x, y, p, 6.5));
  ctx.strokeStyle = '#9aa6ad'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(px1, T + 4); ctx.lineTo(300, T + 4); ctx.lineTo(300, 64); ctx.moveTo(300, 116); ctx.lineTo(300, Q + 5); ctx.lineTo(px1, Q + 5); ctx.stroke(); dot(300, 90, 26, '#f6f2e2', '#3a3a3a', 2); txt('A', 300, 91, {size:24, w:800, color:'#333', align:'center'});
  fLead('Alpha source', 64, 108, 64, 188, 'center'); fLead('Metal plates', 190, 141, 190, 188, 'center'); ctx.restore(); };
const L = [['Alpha source', 84, 202, '', 64, 108], ['A', 300, 91, '', null, 0, '#333'], ['Metal plates', 252, 202, '', 194, 141]];
Object.defineProperties(LDGU, {smoke:{configurable:true, get(){ return cardArt('smokeC', r => window.figSmokeAlarm(r), 380, 216, L); }}, smokeL:{configurable:true, get(){ return cardArt('smokeCL', r => window.figSmokeAlarm(r), 380, 216, L, 1.04); }}});
})();
