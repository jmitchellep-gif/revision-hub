/* Background radiation in other places: a step inside Penetration (John, 23 Dec). The counter is carried to the sea, a granite house,
   a cellar and a plane, so the student sees that background radiation comes from Earth and from space. The counting and the results are
   John's (Penetration); only this scene, its places and its controls are here.
   Count rates: the classroom is the lab's own background. The others are estimates scaled from published readings, see docs/labs-plan.md. */
"use strict";
/* space and earth: counts per minute from cosmic rays, and from rocks, buildings and radon gas */
const PLACES = {
  class:{label:'Classroom', space:8, earth:16},
  sea:{label:'At sea', space:9, earth:1},
  granite:{label:'Granite house', space:8, earth:32},
  cellar:{label:'Cellar', space:5, earth:47},
  plane:{label:'Plane', space:700, earth:0}};
for(const k in PLACES) if(k !== 'class') SOURCES['pl_' + k] = {label:PLACES[k].label, mix:[]};
const placeOf = src => src.startsWith('pl_') ? src.slice(3) : 'class';
const SPACEC = '#F4F7FF', EARTHC = '#009E73', INK = '#3b1440', CREAM = '#fdf0e1';

/* ---- flat backdrops: b is the top of the surface the counter stands on ---- */
const PLACEART = {
  block(x, y, w, h, c, r = 0, line){ rr(x, y, w, h, r); ctx.fillStyle = c; ctx.fill(); if(line){ ctx.strokeStyle = line; ctx.lineWidth = 2; ctx.stroke(); } },
  sky(x, y, w, h, a, z){ const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, a); g.addColorStop(1, z); ctx.fillStyle = g; ctx.fillRect(x, y, w, h); },
  cloud(x, y, s, c = '#fff'){ ctx.fillStyle = c; ctx.beginPath(); for(const [dx, dy, r] of [[-26, 0, 13], [-8, -9, 18], [14, -5, 15], [30, 1, 11]]){ ctx.moveTo(x + (dx + r)*s, y + dy*s); ctx.arc(x + dx*s, y + dy*s, r*s, 0, 7); } ctx.fill(); ctx.fillRect(x - 34*s, y, 70*s, 12*s); },
  hills(x, y, w, h, c, n, seed){ ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x, y + h); for(let i = 0; i <= 40; i++) ctx.lineTo(x + w*i/40, y + h*(.45 - .3*Math.sin(seed + i/40*n) - .12*Math.sin(seed*2 + i/40*n*2.3))); ctx.lineTo(x + w, y + h); ctx.fill(); },
  /* the front of the desk, shelf or deck, down to the bottom of the picture */
  front(b, top, face, line){ ctx.fillStyle = face; ctx.fillRect(0, b, W, H - b); ctx.fillStyle = top; ctx.fillRect(0, b, W, 16); ctx.fillStyle = line; ctx.fillRect(0, b + 16, W, 3); },
  class(b){ const A = PLACEART, u = b/300; ctx.fillStyle = '#d9e4dc'; ctx.fillRect(0, 0, W, b); ctx.fillStyle = '#b9cfc8'; ctx.fillRect(0, b*.72, W, b*.28); ctx.fillStyle = '#8fb0a8'; ctx.fillRect(0, b*.72, W, 4);
    /* window */
    const wx = W*.05, wy = 78*u, ww = W*.26, wh = b*.42; A.block(wx - 8, wy - 8, ww + 16, wh + 16, '#fff', 5, '#8a9c98'); ctx.save(); ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip(); A.sky(wx, wy, ww, wh, '#8fcdf0', '#d9f0fb'); A.cloud(wx + ww*.3, wy + wh*.28, u*.8); A.hills(wx, wy + wh*.4, ww, wh*.6, '#7fb069', 5, 1); A.hills(wx, wy + wh*.6, ww, wh*.4, '#5c9150', 7, 3); ctx.restore(); A.block(wx + ww/2 - 3, wy, 6, wh, '#fff'); A.block(wx - 14, wy + wh + 8, ww + 28, 9, '#fff', 2, '#8a9c98');
    /* whiteboard, shelf with books, clock */
    const bx = W*.4, bw = W*.33, bh = b*.36, by = 78*u; A.block(bx, by, bw, bh, '#fbfdfd', 5, '#7d8f97'); A.block(bx + bw*.3, by + bh + 1, bw*.4, 6, '#7d8f97', 2); trefoil(bx + bw/2, by + bh*.48, bh*.26, '#c9c2d6');
    const sx = W*.79, sw = W*.18, sy = b*.5; A.block(sx, sy, sw, 7, '#9a6b3f'); let x = sx + 5; const cs = ['#7a4b8f', '#E69F00', '#2f6f9f', '#c9c2d6', '#a65238', '#7a4b8f', '#e9c46a']; for(let i = 0; x < sx + sw - 12; i++){ const w = 8 + (i*5 % 6), h = (34 + (i*11 % 16))*u; A.block(x, sy - h, w, h, cs[i % 7], 1, 'rgba(40,20,45,.35)'); x += w + 1; }
    dot(sx + sw/2, 104*u, 21*u, '#fff', '#54656b', 4); ctx.strokeStyle = '#54656b'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(sx + sw/2, 90*u); ctx.lineTo(sx + sw/2, 104*u); ctx.lineTo(sx + sw/2 + 10*u, 109*u); ctx.stroke();
    A.front(b, '#c98f56', '#8a5a33', '#5d3a20'); },
  sea(b){ const A = PLACEART, hz = b*.6; A.sky(0, 0, W, hz, '#6fbdea', '#dff3fc'); dot(W*.8, hz*.52, 26, '#ffe08a'); A.cloud(W*.2, hz*.6, 1.1); A.cloud(W*.55, hz*.42, .8); A.cloud(W*.93, hz*.8, .7);
    A.sky(0, hz, W, b - hz, '#3d8fc0', '#155a86'); ctx.lineWidth = 3; ctx.lineCap = 'round'; for(let r = 0; r < 6; r++){ const y = hz + 10 + r*r*3.4 + r*5; if(y > b - 6) break; ctx.strokeStyle = `rgba(225,243,252,${.35 + r*.06})`; const st = 90 + r*26; for(let x = (r*47) % st - st; x < W; x += st){ ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + st*.16, y - 4 - r, x + st*.32, y); ctx.stroke(); } } ctx.lineCap = 'butt';
    ctx.strokeStyle = '#46606e'; ctx.lineWidth = 2.5; for(const [x, y] of [[.36, .5], [.41, .43], [.68, .62]]){ ctx.beginPath(); ctx.arc(W*x - 7, hz*y, 8, Math.PI*1.1, Math.PI*1.9); ctx.stroke(); ctx.beginPath(); ctx.arc(W*x + 8, hz*y, 8, Math.PI*1.1, Math.PI*1.9); ctx.stroke(); }
    /* the boat's rail and lifebuoy */
    ctx.fillStyle = '#f2f5f6'; for(let x = W*.04; x < W; x += W*.23) ctx.fillRect(x, b - b*.2, 7, b*.2); ctx.fillRect(0, b - b*.21, W, 8); const lx = W*.89, ly = b - b*.12, R = b*.085; ctx.lineWidth = R*.55; ctx.strokeStyle = '#fff'; ctx.beginPath(); ctx.arc(lx, ly, R, 0, 7); ctx.stroke(); ctx.strokeStyle = '#D55E00'; for(let i = 0; i < 4; i++){ ctx.beginPath(); ctx.arc(lx, ly, R, i*Math.PI/2 - .32, i*Math.PI/2 + .32); ctx.stroke(); }
    A.front(b, '#e2b678', '#b07b43', '#7c5229'); ctx.strokeStyle = 'rgba(90,55,25,.45)'; ctx.lineWidth = 2; for(let y = b + 48; y < H; y += 32){ ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); } },
  granite(b){ const A = PLACEART, cs = ['#a9a6a8', '#b7b2b0', '#9c9aa0', '#c0b8b3', '#a49fa6']; ctx.fillStyle = '#7d7a80'; ctx.fillRect(0, 0, W, b); const rh = b/6; let q = 7;
    for(let r = 0; r < 6; r++){ let x = -((r*53) % 70); for(let i = 0; x < W; i++){ q = (q*37 + 11) % 101; const w = 86 + q*.7; A.block(x + 2, r*rh + 2, w - 4, rh - 4, cs[(q + r) % 5], 5); for(let k = 0; k < 16; k++){ const a = (q*(k + 3)*17) % 97/97, c = (q*(k + 5)*29) % 89/89; ctx.fillStyle = ['#59565e', '#efe9e4', '#d8a79a'][k % 3]; ctx.fillRect(x + 8 + a*(w - 18), r*rh + 7 + c*(rh - 16), 3, 2.5); } x += w; } }
    /* deep window on to a moor with a granite tor */
    const ww = Math.min(W*.3, 250), wx = W*.06, wy = b*.27, wh = b*.45; A.block(wx - 14, wy - 14, ww + 28, wh + 28, '#5f5c63', 6); A.block(wx - 6, wy - 6, ww + 12, wh + 12, '#f3ead9', 3); ctx.save(); ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip(); A.sky(wx, wy, ww, wh, '#a8cfe4', '#eef6f8'); A.cloud(wx + ww*.72, wy + wh*.24, .7); A.hills(wx, wy + wh*.35, ww, wh*.65, '#8d9c5b', 4, 5.2); for(const [x, y, w, h] of [[.3, .42, .26, .12], [.34, .32, .19, .12], [.38, .24, .12, .1]]) A.block(wx + ww*x, wy + wh*y, ww*w, wh*h, '#8b878d', 4, '#625e65'); A.hills(wx, wy + wh*.62, ww, wh*.4, '#a9803f', 6, 2); ctx.restore(); A.block(wx + ww/2 - 3, wy, 6, wh, '#f3ead9'); A.block(wx, wy + wh/2 - 3, ww, 6, '#f3ead9');
    /* fireplace */
    const fw = Math.min(W*.24, 210), fx = W*.72, fh = b*.42; A.block(fx - 16, b - fh - 22, fw + 32, 20, '#8a5a33', 3, '#5d3a20'); A.block(fx, b - fh, fw, fh, '#6b676e', 2); ctx.fillStyle = '#231a20'; ctx.beginPath(); ctx.moveTo(fx + fw*.16, b); ctx.lineTo(fx + fw*.16, b - fh*.5); ctx.quadraticCurveTo(fx + fw/2, b - fh*.98, fx + fw*.84, b - fh*.5); ctx.lineTo(fx + fw*.84, b); ctx.fill(); for(const [dx, s, c] of [[.42, 1, '#D55E00'], [.58, .85, '#D55E00'], [.5, .7, '#f3b33d']]){ const X = fx + fw*dx, hh = fh*.42*s; ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(X, b - hh); ctx.quadraticCurveTo(X + hh*.4, b - hh*.35, X + hh*.2, b); ctx.lineTo(X - hh*.2, b); ctx.quadraticCurveTo(X - hh*.4, b - hh*.35, X, b - hh); ctx.fill(); }
    A.front(b, '#a8744a', '#6f4527', '#472a16'); },
  cellar(b){ const A = PLACEART; ctx.fillStyle = '#3d3846'; ctx.fillRect(0, 0, W, b); const rh = b/9; for(let r = 0; r < 9; r++) for(let x = -((r % 2)*34), i = 0; x < W; x += 68, i++){ const k = (i*7 + r*13) % 5; ctx.fillStyle = ['#4a4454', '#524b5c', '#453f4e', '#575062', '#4e4757'][k]; rr(x + 1.5, r*rh + 1.5, 65, rh - 3, 4); ctx.fill(); }
    /* light from the hatch down the steps */
    const g = ctx.createRadialGradient(W*.47, b*.3, 8, W*.47, b*.3, W*.42); g.addColorStop(0, 'rgba(255,214,140,.55)'); g.addColorStop(1, 'rgba(255,214,140,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, b);
    const n = 6, sx = W*.02, sw = W*.27; A.block(sx, b*.2, sw*.42, b*.24, '#e9f4fa', 0, '#231f2b'); for(let i = 0; i < n; i++){ const y = b*.42 + i*(b*.58/n), w = sw*(.42 + .58*(i + 1)/n); ctx.fillStyle = '#8c8496'; ctx.fillRect(sx, y, w, b - y); ctx.fillStyle = '#b1a9bb'; ctx.fillRect(sx, y, w, 6); }
    /* bulb */
    ctx.strokeStyle = '#1b1722'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(W*.47, 0); ctx.lineTo(W*.47, b*.25); ctx.stroke(); A.block(W*.47 - 7, b*.25, 14, 10, '#1b1722', 2); dot(W*.47, b*.25 + 19, 11, '#ffe7a8');
    /* barrels */
    const R = b*.155; for(const [x, y] of [[W*.76, b - R], [W*.76 + R*2.04, b - R], [W*.76 + R*1.02, b - R*2.76]]){ dot(x, y, R, '#8a5a33', '#3f2513', 4); dot(x, y, R*.76, '#a8744a', '#5d3a20', 3); ctx.strokeStyle = '#5d3a20'; ctx.lineWidth = 2; for(const d of [-.4, -.13, .13, .4]){ const hh = Math.sqrt(.76*.76 - d*d)*R; ctx.beginPath(); ctx.moveTo(x + d*R, y - hh); ctx.lineTo(x + d*R, y + hh); ctx.stroke(); } }
    A.front(b, '#7b5a41', '#4a3324', '#2e1e14'); },
  plane(b){ const A = PLACEART; A.sky(0, 0, W, b, '#e9edf1', '#c5ced6'); ctx.fillStyle = '#f7f9fa'; ctx.fillRect(0, 0, W, b*.2); ctx.fillStyle = '#aab6c0'; ctx.fillRect(0, b*.2, W, 3); const n = W < 520 ? 3 : 4, ww = W/n*.52, wh = b*.46, wy = b*.27;
    for(let i = 0; i < n; i++){ const x = W/n*(i + .5) - ww/2; A.block(x - 9, wy - 9, ww + 18, wh + 18, '#fff', ww*.42, '#9aa8b3'); ctx.save(); rr(x, wy, ww, wh, ww*.36); ctx.clip(); A.sky(x, wy, ww, wh, '#0b2a5c', '#8cc8ee'); ctx.fillStyle = '#f4f9fc'; ctx.beginPath(); ctx.moveTo(x, wy + wh); for(let k = 0; k <= 20; k++){ const X = x + ww*k/20; ctx.lineTo(X, wy + wh*(.76 + .05*Math.sin(X/17) + .03*Math.sin(X/7))); } ctx.lineTo(x + ww, wy + wh); ctx.fill();
      if(i === n - 1){ ctx.fillStyle = '#d4dce2'; ctx.beginPath(); ctx.moveTo(x + ww, wy + wh*.6); ctx.lineTo(x + ww*.12, wy + wh*.5); ctx.lineTo(x + ww*.12, wy + wh*.55); ctx.lineTo(x + ww, wy + wh*.8); ctx.fill(); } ctx.restore(); }
    A.front(b, '#dfe5ea', '#7f8e9b', '#5f6d79'); }};

/* ---- the counter, and the GM tube held over the source tray ---- */
function drawCounter(cx, by, k, digits, live){ const w = 176*k, h = 122*k, x = cx - w/2, y = by - h, A = PLACEART;
  ctx.strokeStyle = INK; ctx.lineWidth = 11*k; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(cx - 46*k, y + 2); ctx.lineTo(cx - 46*k, y - 18*k); ctx.lineTo(cx + 46*k, y - 18*k); ctx.lineTo(cx + 46*k, y + 2); ctx.stroke(); ctx.strokeStyle = '#E69F00'; ctx.lineWidth = 6*k; ctx.stroke(); ctx.lineCap = 'butt';
  A.block(x, y, w, h - 5*k, CREAM, 13*k, INK); A.block(x + 16*k, by - 6*k, 26*k, 6*k, INK, 2); A.block(x + w - 42*k, by - 6*k, 26*k, 6*k, INK, 2);
  A.block(x + 13*k, y + 13*k, w - 26*k, 44*k, '#141b33', 7*k, INK); txt(String(digits), x + w - 24*k, y + 36*k, {size:Math.round(31*k), w:800, color:C.yellow, align:'right'});
  /* the rate meter */
  const dx = cx - 22*k, dy = by - 17*k, r = 42*k; ctx.beginPath(); ctx.arc(dx, dy, r, Math.PI, 0); ctx.closePath(); ctx.fillStyle = '#fff'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke(); ctx.lineWidth = 1.5; for(let i = 1; i < 8; i++){ const a = Math.PI + i*Math.PI/8; ctx.beginPath(); ctx.moveTo(dx + Math.cos(a)*r*.8, dy + Math.sin(a)*r*.8); ctx.lineTo(dx + Math.cos(a)*r*.96, dy + Math.sin(a)*r*.96); ctx.stroke(); }
  const an = Math.PI*(1.04 + .92*clamp(Math.sqrt(live/2000), 0, 1)); ctx.strokeStyle = C.verm; ctx.lineWidth = 3*k; ctx.beginPath(); ctx.moveTo(dx, dy); ctx.lineTo(dx + Math.cos(an)*r*.84, dy + Math.sin(an)*r*.84); ctx.stroke(); dot(dx, dy, 4*k, INK); dot(cx + 56*k, by - 36*k, 13*k, '#E69F00', INK, 2); ctx.beginPath(); ctx.moveTo(cx + 56*k, by - 36*k); ctx.lineTo(cx + 56*k, by - 46*k); ctx.stroke(); }
/* tx: the tube's centre line; the mouth points down */
function drawTube(tx, by, k, cableTo, cable = '#2a2233'){ const A = PLACEART, top = by - 158*k, my = by - 40*k, px = tx + 50*k;
  if(cableTo){ ctx.strokeStyle = cable; ctx.lineWidth = 4*k; ctx.beginPath(); ctx.moveTo(tx, top + 6); ctx.bezierCurveTo(tx, top - 46*k, cableTo[0] + 40*k, top - 30*k, cableTo[0], cableTo[1]); ctx.stroke(); }
  A.block(px - 4*k, by - 166*k, 8*k, 160*k, CREAM, 3, INK); A.block(tx - 44*k, by - 9*k, 112*k, 9*k, CREAM, 3, INK); A.block(tx + 8*k, by - 112*k, 48*k, 9*k, '#E69F00', 3, INK);
  A.block(tx - 13*k, top, 26*k, 118*k - 8*k, CREAM, 6*k, INK); A.block(tx - 13*k, top + 18*k, 26*k, 9*k, '#E69F00', 0, INK); A.block(tx - 17*k, by - 116*k, 34*k, 17*k, '#c9c2d6', 4, INK); A.block(tx - 15*k, my - 10*k, 30*k, 10*k, '#2a2233', 3, INK); }

/* what the background card says in each place */
const PLACECARD = {sea:['<p><b>At sea</b>, the water blocks the radiation from the rocks below.</p><p>Almost all the background left is <b>cosmic rays from space</b>.</p>', 'Now try the <b>Plane</b>.'],
  granite:['<p><b>Granite</b> is a rock that contains more uranium than most rocks. The walls give out radiation.</p><p>Cosmic rays are about the same as in the classroom. The extra is from <b>Earth</b>.</p>', 'Now try the <b>Cellar</b>.'],
  cellar:['<p><b>Radon</b> is a radioactive gas. It seeps out of the rocks in the ground and collects in cellars, where there is little fresh air.</p><p>Fewer cosmic rays get down here.</p>', 'Now go <b>At sea</b>, away from the rocks.'],
  plane:['<p>The air absorbs most <b>cosmic rays</b> before they reach the ground.</p><p>A plane flies about 11 km up, with much less air above it, so far more cosmic rays reach the counter.</p>', 'Compare it with <b>At sea</b>.']};

/* adds the places to a simulation: while sim.out is true its scene is one of the places, otherwise it is the lab bench as before */
function addPlaces(sim){ const lab = Object.assign({}, sim), P = {
  set(k, v){ if(k !== 'place'){ this.goOut(false); lab.set.call(this, k, v); renderOv(); return; } if(v === this.place) return; this.place = v; this.parts = []; this.hits = []; this.card = null; autoCard(this, 2); this.fresh(); app.playing = false; renderPlay(); renderInfo(); renderOv(); },
  setD(){},
  rateNow(){ const p = PLACES[this.place]; return p.space + p.earth; },
  wholeMean(){ if(this.place === 'class') lab.wholeMean.call(this); },
  step(dt){ const n = this.results.length; lab.step.call(this, dt); if(this.place !== 'class') for(const r of this.results.slice(n)) r.src = 'pl_' + this.place; if(this.results.length > n) renderControls(); },
  geo(){ const nar = narrow(), by = nar ? H - 40 : benchTop(this, 26, 180), k = nar ? clamp(W/470, .68, 1) : clamp((by - 76)/205, .8, 1.6); return {by, bench:by, k, cx:nar ? 90*k : W*.3, tx:nar ? 254*k : W*.62, y:by - 40*k, top:nar ? 12 : 66}; },
  placeRows(){ const out = []; for(const k in PLACES){ const R = this.results.filter(r => r.src === (k === 'class' ? 'none' : 'pl_' + k)); if(R.length) out.push({k, n:R.length, rate:R.reduce((a, r) => a + r.rate, 0)/R.length}); } return out; },
  overlay(){ const G = this.geo(), R = this.placeRows(), at = Object.fromEntries(R.map(r => [r.k, r.rate]));
    const rows = Object.keys(PLACES).map(k => { const p = PLACES[k], v = at[k], n = Math.round(v), s = Math.round(n*p.space/(p.space + p.earth)); return `<tr${k === this.place ? ' class="now"' : ''}><td>${p.label}</td>${v == null ? '<td class="n">–</td><td class="n">–</td><td class="n">–</td>' : `<td class="n"><b>${fmtM(v)}</b></td><td class="n">${s}</td><td class="n">${n - s}</td>`}</tr>`; }).join('');
    return {boxes:[{id:'place', cls:'pnl gbox plbox', x:16, y:12, w:W - 32, html:tilesHTML('place', Object.keys(PLACES).map(k => ({v:k, label:PLACES[k].label})), this.place, 'pl5')},
      {id:'res', cls:'pnl gbox resbox plres', x:16, y:G.by + 26, w:W - 32, html:`<div class="oh"><span>Background <span class="u">counts/min</span></span></div><table class="rtab2 srct plt"><thead><tr><th>Place</th><th class="n">Count rate</th><th class="n"><i class="sp"></i>From space</th><th class="n"><i class="ea"></i>From Earth</th></tr></thead><tbody>${rows}</tbody></table>`}]}; },
  pointer(){ return ''; },
  /* background from space comes down, from Earth comes up */
  anim(dt){ const G = this.geo(), k = G.k, p = PLACES[this.place];
    const send = (kind, rate) => { if(Math.random() < Math.min(26, rate/60*9)*dt){ const hit = Math.random() < .4, X = hit ? G.tx + rand(-10, 10)*k : rand(10, W - 10), up = kind === 'ea', y0 = up ? G.by + 4 : G.top, y1 = hit ? G.by - 100*k : up ? G.top - 30 : G.by - 2, x0 = X + rand(-120, 120), T = Math.hypot(X - x0, y1 - y0)/330; this.parts.push({k:kind, x:x0, y:y0, vx:(X - x0)/T, vy:(y1 - y0)/T, T, hit}); } };
    send('sp', p.space); send('ea', p.earth);
    for(const o of this.parts){ o.x += o.vx*dt; o.y += o.vy*dt; o.T -= dt; if(o.T <= 0){ o.dead = true; if(o.hit) this.hits.push({x:o.x, y:o.y, t:.25}); } }
    this.parts = this.parts.filter(o => !o.dead); for(const h of this.hits) h.t -= dt; this.hits = this.hits.filter(h => h.t > 0);
    this.live += (this.rateNow() - this.live)*Math.min(1, dt*1.5); },
  draw(){ const G = this.geo(), k = G.k, place = this.place; cached('place:' + place + ':' + G.by, () => PLACEART[place](G.by));
    for(const o of this.parts){ const c = o.k === 'sp' ? SPACEC : EARTHC, v = Math.hypot(o.vx, o.vy); ctx.lineCap = 'round'; for(const [lw, col] of [[7, '#26313b'], [4, c]]){ ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(o.x, o.y); ctx.lineTo(o.x - o.vx/v*13, o.y - o.vy/v*13); ctx.stroke(); } ctx.lineCap = 'butt'; }
    drawTube(G.tx, G.by, k, [G.cx + 78*k, G.by - 60*k]); drawCounter(G.cx, G.by, k, this.count, this.live);
    for(const h of this.hits){ ctx.globalAlpha = h.t/.25; dot(h.x, h.y, 13 - h.t*24, null, C.yellow, 3); } ctx.globalAlpha = 1;
    if(this.done){ const t = `${fmt(this.count/this.dur*60)} counts/min`; pill(t, Math.max(G.cx, tw(t, 16, 800)/2 + 20), G.by - 166*k, {align:'center', size:15, w:800, border:C.yellow}); }
    this.drawFocus(G); },
  drawFocus(){ focusBoxes(false); }};
  for(const k in P){ const there = P[k], here = lab[k]; sim[k] = function(...a){ return (this.out ? there : here).apply(this, a); }; }
  Object.assign(sim, {out:false, place:'class',
    goOut(on){ if(on === this.out) return; this.out = on; this.place = 'class'; this.parts = []; this.hits = []; this.ions = []; this.ionOn = false; this.src = 'none'; this.abs = 'none'; this.tong = null; this.film = false; this.fresh(); app.playing = false; this.card = null; this.autoCard = null; if(on) autoCard(this, 2); renderPlay(); renderInfo(); },
    tool(id){ if(id === 'places'){ this.goOut(!this.out); renderTools(); renderOv(); return; } if(id === 'ion') this.goOut(false); lab.tool.call(this, id); renderTools(); renderOv(); },
    playBtn(){ return this.out ? app.playing ? {label:'Pause', icon:'pause'} : this.done ? {label:'New count', icon:'play'} : {label:this.t > 0 ? 'Carry on' : 'Start count', icon:'play'} : lab.playBtn.call(this); },
    OWNCARDS:{get 2(){ return sim.out && PLACECARD[sim.place] ? ['', ...PLACECARD[sim.place]] : undefined; }}});
  for(const k of ['init', 'modeChanged', 'learnSetup', 'reset', 'cfg']) sim[k] = function(...a){ this.out = false; this.place = 'class'; return lab[k].apply(this, a); }; }

{ const st = document.createElement('style'); st.textContent = `.plbox{padding:7px 8px!important}.gbox .tiles.pl5{grid-auto-flow:row;grid-template-columns:repeat(5,minmax(0,1fr))}.gbox.plbox .tile{white-space:normal;line-height:1.1;text-align:center;justify-content:center}
@media (max-width:600px){.gbox .tiles.pl5{grid-template-columns:repeat(3,minmax(0,1fr))}.gbox.plbox .tile{min-height:40px}.gbox.plbox .tile::before{display:none}}
.plt i{display:inline-block;width:12px;height:12px;border-radius:3px;border:1px solid rgba(255,255,255,.5);margin-right:6px;vertical-align:-1px}i.sp{background:${SPACEC}}i.ea{background:${EARTHC}}
table.rtab2.srct.plt td{padding:2px 6px 2px 4px;line-height:1.25}table.plt tr.now td{background:rgba(86,180,233,.16)}`; document.head.append(st); }
