/* Detection's own scene (John, 23 Dec: it looked the same as Penetration). One counter is carried between everyday places, so the
   student sees where background radiation comes from. In the classroom a source goes under the GM tube, or film takes its place.
   The counting, results and film sums are still John's (Penetration); only the scene, the places and the controls are here.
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
/* tx: the tube's centre line; the mouth points down at the tray. film: the badge lies on the tray's stand instead of the tube */
function drawTube(tx, by, k, cableTo, cable = '#2a2233'){ const A = PLACEART, top = by - 158*k, my = by - 40*k, px = tx + 50*k;
  if(cableTo){ ctx.strokeStyle = cable; ctx.lineWidth = 4*k; ctx.beginPath(); ctx.moveTo(tx, top + 6); ctx.bezierCurveTo(tx, top - 46*k, cableTo[0] + 40*k, top - 30*k, cableTo[0], cableTo[1]); ctx.stroke(); }
  A.block(px - 4*k, by - 166*k, 8*k, 160*k, CREAM, 3, INK); A.block(tx - 44*k, by - 9*k, 112*k, 9*k, CREAM, 3, INK); A.block(tx + 8*k, by - 112*k, 48*k, 9*k, '#E69F00', 3, INK);
  A.block(tx - 13*k, top, 26*k, 118*k - 8*k, CREAM, 6*k, INK); A.block(tx - 13*k, top + 18*k, 26*k, 9*k, '#E69F00', 0, INK); A.block(tx - 17*k, by - 116*k, 34*k, 17*k, '#c9c2d6', 4, INK); A.block(tx - 15*k, my - 10*k, 30*k, 10*k, '#2a2233', 3, INK); }
function drawTray(tx, by, k, src){ const A = PLACEART; if(!src) return; A.block(tx - 15*k, by - 21*k, 30*k, 12*k, '#b8b1c4', 3, INK); A.block(tx - 10*k, by - 24*k, 20*k, 4*k, C.yellow, 1, INK); }
/* the apparatus on an information card */
function cardKit(r){ const by = r.y + 128, k = .72; PLACEART.block(r.x, by, r.w, 8, '#c98f56', 2); drawTube(r.x + 214, by, k, [r.x + 146, by - 42], '#8fa3b5'); drawCounter(r.x + 82, by, k, 24, 24); drawTray(r.x + 214, by, k, true); txt('Counter', r.x + 82, by + 24, {size:16, w:700, align:'center'}); txt('GM tube', r.x + 226, by + 24, {size:16, w:700, align:'center'}); }
/* the apparatus with its label lines, for the labelling question */
function figDetApp(r){ const by = 262, k = 1.02, A = PLACEART; A.block(0, by, r.w, 14, '#c98f56'); A.block(0, by + 14, r.w, 6, '#5d3a20'); drawTube(330, by, k, [206, by - 60], '#8fa3b5'); drawCounter(120, by, k, 24, 24); drawTray(330, by, k, true);
  for(const [a, b, c, d] of [[.215, .2, 120, by - 112], [.7, .2, 337, by - 134], [.77, .64, 342, by - 17]]){ ctx.strokeStyle = 'rgba(230,242,246,.85)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(a*r.w, b*r.h); ctx.lineTo(c, d); ctx.stroke(); dot(c, d, 3.5, '#e6f2f6', INK, 1); } return true; }

const detectScene = pen => ({
  place:'class', films:{},
  init(){ pen.init.call(this); this.place = 'class'; this.films = {}; }, modeChanged(){ pen.modeChanged.call(this); this.place = 'class'; this.films = {}; },
  learnSetup(){ pen.learnSetup.call(this); this.place = 'class'; this.films = {}; }, reset(){ pen.reset.call(this); this.place = 'class'; this.films = {}; this.film = false; },
  cfg(o){ this.place = 'class'; pen.cfg.call(this, o); }, away(){ return this.place !== 'class'; }, bgNow(){ const p = PLACES[this.place]; return p.space + p.earth; },
  set(k, v){ if(k !== 'place') return pen.set.call(this, k, v); if(v === this.place) return; this.restartIfCounting(); this.place = v; this.film = false; this.parts = []; this.hits = []; if(v !== 'class'){ this.src = 'none'; this.tong = null; } this.card = null; autoCard(this, 2); this.fresh(); app.playing = false; renderPlay(); renderInfo(); },
  setD(){},
  rateNow(){ return pen.rateNow.call(this) - BG + this.bgNow(); },
  autoRow(src, abs){ const p = this.place; this.place = 'class'; try{ return pen.autoRow.call(this, src, abs); } finally { this.place = p; } },
  wholeMean(){ if(!this.away()) pen.wholeMean.call(this); },
  step(dt){ const n = this.results.length, was = this.done; pen.step.call(this, dt); if(this.away()) for(const r of this.results.slice(n)) r.src = 'pl_' + this.place;
    if(this.results.length > n) renderControls(); if(this.film && this.done && !was){ this.films[this.src] = this.dark(); renderControls(); } },
  geo(){ const nar = narrow(), by = nar ? H - 40 : Math.round(H*.585), k = nar ? clamp(W/470, .68, 1) : clamp((by - 76)/205, .8, 1.35); return {by, bench:by, k, cx:nar ? 90*k : W*.27, tx:nar ? 254*k : W*.585, bx:nar ? W - 38 : W*.87, y:by - 40*k, sy:by - 22*k, top:nar ? 12 : 66}; },

  /* ---- controls: the places along the top, the source and detector under the desk ---- */
  latestHTML(){ return ''; },
  ctlParts(){ const off = this.away(), so = k => ({v:k, dis:off && k !== 'none', label:RAD[k] ? `<b class="sym" style="color:${RAD[k].c}">${RAD[k].sym}</b>` : 'ABCXP'.includes(k) ? `<b>${SOURCES[k].label.slice(-1)}</b>` : SOURCES[k].label, title:off && k !== 'none' ? 'Sources stay in the classroom' : SOURCES[k].label});
    const nm = this.src === 'none' ? 'None' : RAD[this.src] ? RAD[this.src].name : SOURCES[this.src].label.replace('Source ', ''), keys = this.srcKeys();
    let a = `<div class="oh">Source <b class="srcname">${nm}</b></div>${tilesHTML('src', keys.map(so), this.src, keys.length >= 5 ? 'five' : '')}`;
    if(app.mode !== 'check') a += `<div class="oh">Detector</div><div class="tiles"><button class="tile" data-act="det:gm" aria-pressed="${!this.film}">GM tube</button><button class="tile" data-act="det:film" aria-pressed="${this.film}"${off ? ' disabled title="Film stays in the classroom"' : ''}>Film</button></div>`;
    return {a, b:''}; },
  placeRows(){ const out = []; for(const k in PLACES){ const R = this.results.filter(r => r.src === (k === 'class' ? 'none' : 'pl_' + k)); if(R.length) out.push({k, n:R.length, rate:R.reduce((a, r) => a + r.rate, 0)/R.length}); } return out; },
  resBox(){ const L = app.mode === 'learn', hiN = L ? this.hiNums : false, bg = this.bgShown() ? this.bgMean() : null, cor = this.corrDone && bg != null && app.mode !== 'check', R = this.placeRows();
    if(this.film){ const F = ['none', 'alpha', 'beta', 'gamma', 'P'].filter(k => this.films[k] != null); return {t:'Developed films', h:F.length ? `<div class="filmrow">${F.map(k => { const sh = filmShade(this.films[k]); return `<span><i style="background:rgb(${sh},${sh},${Math.min(255, sh + 8)})"></i>${k === 'none' ? 'No source' : RAD[k] ? RAD[k].name : SOURCES[k].label}</span>`; }).join('')}</div>` : '<div class="hist">No films yet.</div>'}; }
    if(hiN === true && bg != null){ const P = this.results.filter(r => r.src === 'P').pop(); return {t:'Results <span class="u">counts/min</span>', h:`<table class="rtab2 srct"><tbody>${P ? `<tr class="hin"><td>With Source P</td><td class="n"><b>${fmt(P.rate)}</b></td></tr>` : ''}<tr class="hin"><td>Mean background</td><td class="n"><b>${fmtM(bg)}</b></td></tr></tbody></table>`}; }
    if(this.src === 'none' && !hiN && app.mode !== 'check' && (R.some(r => r.k !== 'class') || (app.mode === 'explore' && R.length)))
      return {t:'Background <span class="u">counts/min</span>', h:`<table class="rtab2 srct plt"><thead><tr><th></th><th class="n">Rate</th><th class="n">Space</th><th class="n">Earth</th></tr></thead><tbody>${R.map(r => { const p = PLACES[r.k], v = Math.round(r.rate), s = Math.round(v*p.space/(p.space + p.earth)); return `<tr${r.k === this.place ? ' class="now"' : ''}><td>${p.label}</td><td class="n"><b>${fmtM(r.rate)}</b></td><td class="n">${s}</td><td class="n">${v - s}</td></tr>`; }).join('')}</tbody></table>`};
    return {t:this.src === 'none' ? 'Background <span class="u">counts/min</span>' : `${RAD[this.src] ? RAD[this.src].name + ' source' : SOURCES[this.src].label} <span class="u">counts/min</span>`, h:this.srcTableHTML(bg, cor)}; },
  overlay(){ const G = this.geo(), P = this.ctlParts(), R = this.resBox(), w = W - 32, wl = Math.round((w - 10)*.45), y = G.by + 28, sh = H < 560 ? ' gshort' : '', nc = (W < 900 ? ' gnar' : '') + sh, boxes = [];
    if(app.mode !== 'check') boxes.push({id:'place', cls:'pnl gbox plbox', x:16, y:12, w, html:tilesHTML('place', Object.keys(PLACES).map(k => ({v:k, label:PLACES[k].label})), this.place, 'pl5').replace(/<\/div>$/, '<span class="pkey"><span><i class="sp"></i>From space</span><span><i class="ea"></i>From Earth</span></span></div>')});
    boxes.push({id:'src', cls:'pnl gbox' + nc, x:16, y, w:wl, html:P.a});
    boxes.push({id:'res', cls:'pnl gbox resbox' + sh + (this.lookRes() ? ' look' : ''), x:26 + wl, y, w:w - wl - 10, html:`<div class="oh"><span>${R.t}</span><button class="btn sm rvbtn" data-act="res">${ic('table')}All results</button></div>${R.h}`});
    return {boxes}; },
  pointer(){ return ''; },

  /* ---- what moves: background from space comes down, from Earth comes up; the source sends radiation up into the tube ---- */
  anim(dt){ const G = this.geo(), k = G.k, p = PLACES[this.place], mm = 'ABCXP'.includes(this.src), V = {alpha:200, beta:360, gamma:520};
    if(this.tong){ this.tong.t += dt/1.3; if(this.tong.t >= 1){ this.tong = null; renderControls(); } }
    for(const q of this.mixNow()) if(Math.random() < {alpha:26, beta:24, gamma:18}[q]*dt){ const a = rand(-.75, .75); this.parts.push({k:q, m:mm, h:mm && app.mode === 'check', x:G.tx + rand(-6, 6)*k, y:G.sy, vx:Math.sin(a)*V[q], vy:-Math.cos(a)*V[q], y0:G.sy, life:1}); }
    const bgp = (kind, rate) => { if(Math.random() < Math.min(26, rate/60*9)*dt){ const hit = Math.random() < .4, X = hit ? G.tx + rand(-10, 10)*k : rand(10, W - 10), up = kind === 'ea', y0 = up ? G.by + 4 : G.top, y1 = hit ? G.by - 100*k : up ? G.top - 30 : G.by - 2, x0 = X + rand(-120, 120), T = Math.hypot(X - x0, y1 - y0)/330; this.parts.push({k:kind, x:x0, y:y0, vx:(X - x0)/T, vy:(y1 - y0)/T, T, hit, life:1}); } };
    bgp('sp', p.space); bgp('ea', p.earth);
    for(const o of this.parts){ o.x += o.vx*dt; o.y += o.vy*dt; if(o.T != null){ o.T -= dt; if(o.T <= 0){ o.dead = true; if(o.hit && !this.film) this.hits.push({x:o.x, y:o.y, t:.25}); } continue; }
      const in_ = Math.abs(o.x - G.tx) < 14*k; if(!this.film && o.y <= G.y && in_){ o.dead = true; this.hits.push({x:o.x, y:G.y, t:.25}); continue; } if(this.film && o.y <= G.by - 44*k && Math.abs(o.x - G.tx) < 46*k){ o.dead = true; continue; }
      const far = (o.k === 'alpha' ? 90 : 170)*k; o.life = clamp((far - (o.y0 - o.y))/40, 0, 1); if(o.life <= 0) o.dead = true; }
    this.parts = this.parts.filter(o => !o.dead); for(const h of this.hits) h.t -= dt; this.hits = this.hits.filter(h => h.t > 0);
    this.live += (this.rateNow() - this.live)*Math.min(1, dt*1.5); },
  draw(){ const G = this.geo(), k = G.k, place = this.place; cached('place:' + place + ':' + G.by, () => PLACEART[place](G.by));
    const chk = app.mode === 'check';
    for(const o of this.parts) if(o.T != null){ const c = chk ? '#dfe5ea' : o.k === 'sp' ? SPACEC : EARTHC, v = Math.hypot(o.vx, o.vy); ctx.lineCap = 'round'; for(const [lw, col] of [[7, '#26313b'], [4, c]]){ ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(o.x, o.y); ctx.lineTo(o.x - o.vx/v*13, o.y - o.vy/v*13); ctx.stroke(); } ctx.lineCap = 'butt'; }
    if(!this.film){ drawTube(G.tx, G.by, k, [G.cx + 78*k, G.by - 60*k]); drawCounter(G.cx, G.by, k, this.count, this.live); }
    if(!this.away()) this.drawLead(G); if(this.src !== 'none' && !this.tong) drawTray(G.tx, G.by, k, true); if(this.film) this.drawFilmScene(G); if(this.tong) this.carry(G);
    for(const o of this.parts){ if(o.h || o.T != null) continue; ctx.globalAlpha = o.life;
      if(this.hid(o)) dot(o.x, o.y, 3.5, '#fff', '#333', 1.2); else if(o.k === 'gamma'){ ctx.save(); ctx.translate(o.x, o.y); ctx.rotate(Math.atan2(o.vy, o.vx)); for(const [lw, c] of [[5, INK], [2.6, RAD.gamma.c]]){ ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.beginPath(); for(let q = -11; q <= 11; q += 2){ const yy = Math.sin(q/2.6)*3.4; q === -11 ? ctx.moveTo(q, yy) : ctx.lineTo(q, yy); } ctx.stroke(); } ctx.restore(); } else dot(o.x, o.y, o.k === 'alpha' ? 5 : 3.4, RAD[o.k].c, INK, 1.3); }
    ctx.globalAlpha = 1; for(const h of this.hits){ ctx.globalAlpha = h.t/.25; dot(h.x, h.y, 13 - h.t*24, null, C.yellow, 3); } ctx.globalAlpha = 1;
    if(this.done && !chk && !this.film){ const t = `${fmt(this.count/this.dur*60)} counts/min`; pill(t, Math.max(G.cx, tw(t, 16, 800)/2 + 20), G.by - 166*k, {align:'center', size:15, w:800, border:C.yellow}); }
    if(this.tagWant && app.mode === 'learn' && lrn() && lrn().ph === 'do'){ this.tagWant = false; this.tagT = performance.now(); }
    if(this.tagT != null){ const a = clamp(1 - (performance.now() - this.tagT - 5000)/1500, 0, 1); if(a <= 0) this.tagT = null; else if(!this.film && !this.done){ ctx.save(); ctx.globalAlpha = a; pill('GM tube', G.tx - 24*k, G.by - 128*k, {align:'right', size:13, w:800, border:C.yellow}); pill('Counter', G.cx, G.by - 166*k, {align:'center', size:13, w:800, border:C.yellow}); ctx.restore(); } }
    this.drawFocus(G); },
  drawLead(G){ const open = this.src !== 'none' || this.tong, im = bImg(open ? 'g69b' : 'g69a'), w = 78*G.k; if(!im) return; const h = w*im.naturalHeight/im.naturalWidth; ctx.drawImage(im, G.bx - w/2, G.by + 6 - h, w, h); if(!narrow() || app.mode === 'learn') pill('Lead box', Math.min(G.bx, W - 48), G.by - h - 10, {align:'center', size:12}); },
  carry(G){ const u = this.tong.dir === 'in' ? this.tong.t : 1 - this.tong.t, e = u*u*(3 - 2*u), x = G.bx + (G.tx - G.bx)*e, y = G.by - 30*G.k - Math.sin(e*Math.PI)*46*G.k + 9*G.k; ctx.lineCap = 'round'; for(const [lw, c] of [[7, INK], [3.5, '#d5dbe0']]){ ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(x + 12, y); ctx.lineTo(x + 74, y - 62); ctx.moveTo(x + 16, y + 4); ctx.lineTo(x + 84, y - 54); ctx.stroke(); } ctx.lineCap = 'butt'; drawTray(x, y + 18*G.k, G.k, true); },
  /* film: the badge is held over the source, and the developed film is shown large */
  drawFilmScene(G){ const k = G.k, A = PLACEART, sh = filmShade(this.dark()), col = `rgb(${sh},${sh},${Math.min(255, sh + 8)})`, by = G.by, fy = by - 58*k;
    for(const s of [-1, 1]) A.block(G.tx + s*42*k - 4*k, fy, 8*k, 58*k, CREAM, 2, INK); A.block(G.tx - 52*k, by - 8*k, 104*k, 8*k, CREAM, 3, INK); A.block(G.tx - 52*k, fy, 104*k, 13*k, CREAM, 4, INK); A.block(G.tx - 40*k, fy + 3*k, 80*k, 7*k, col, 2, INK); pill('Film badge', G.tx, fy - 22*k, {align:'center', size:13, w:800});
    const w = (narrow() ? 172 : 200)*k, h = 132*k, x = narrow() ? 10 : G.cx - w/2, y = by - h - 10*k; A.block(x, y, w, h, CREAM, 10, INK); ctx.fillStyle = INK; for(let i = 0; i < 9; i++) for(const yy of [y + 7*k, y + h - 14*k]){ rr(x + 11*k + i*(w - 34*k)/8, yy, 11*k, 7*k, 2); ctx.fill(); } A.block(x + 12*k, y + 21*k, w - 24*k, h - 42*k, col, 3, INK); pill('Developed film', x + w/2, y - 20, {align:'center', size:13, w:800}); },
  drawFocus(G){ let f = this.focusOn && this.card && app.mode === 'explore' ? cardRaw(this, this.card) : 0;
    if(app.mode === 'learn' && !app.popOpen){ const L = lrn(), st = L && curStep(); if(st && L.ph === 'do' && st.look){ try{ f = typeof st.look === 'function' ? st.look(this, L) : st.look; }catch(e){ f = 0; } } }
    const k = G.k, kit = [8, G.by - 190*k, G.tx + 84*k, 196*k], keep = {1:[], 2:['place', 'res'], 7:['src', 'res'], 8:['src'], counter:[], res:['res']}[f]; if(!keep){ focusBoxes(false); return; } focusBoxes(true, keep); if(f !== 'res') drawFocus([kit]); else drawFocus([[0, 0, .1, .1]]); },
  info(){ return pen.info.call(this).replace(' in the console', '').replace('Each particle or ray that reaches it makes the <b>counter</b> click once.', 'The <b>counter</b> clicks once for each particle or ray it detects.').replace('Press <b>Expose film</b>. Then try another source.', 'Expose a film with one source. Then try another source.'); }
});
const filmShade = d => Math.round(232 - d*215);
{ const st = document.createElement('style'); st.textContent = `.plbox{padding:7px 8px!important}.gbox .tiles.pl5{grid-auto-flow:row;grid-template-columns:repeat(5,minmax(0,1fr)) auto}.gbox.plbox .tile{white-space:normal;line-height:1.1;text-align:center;justify-content:center;font-size:.95rem}
@media (max-width:600px){.gbox .tiles.pl5{grid-template-columns:repeat(3,minmax(0,1fr))}.gbox.plbox .tile{min-height:40px}.gbox.plbox .tile::before{display:none}}
.pkey{display:flex;flex-direction:column;justify-content:center;gap:2px;font-size:.86rem;line-height:1.15;padding-left:4px;white-space:nowrap}.pkey span{display:flex;align-items:center;gap:6px}.pkey i{width:11px;height:11px;border-radius:3px;border:1px solid rgba(255,255,255,.5)}i.sp{background:${SPACEC}}i.ea{background:${EARTHC}}
table.rtab2.srct.plt td{padding:1px 6px 1px 4px;line-height:1.25}table.plt tr.now td{background:rgba(86,180,233,.16)}
.filmrow{display:flex;gap:10px;flex-wrap:wrap}.filmrow span{display:flex;flex-direction:column;align-items:center;gap:4px;font-size:.88rem}.filmrow i{width:58px;height:40px;border-radius:5px;border:2px solid ${CREAM}}`; document.head.append(st); }
