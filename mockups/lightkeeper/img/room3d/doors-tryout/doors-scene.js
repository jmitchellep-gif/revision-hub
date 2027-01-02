/* THE BLAST DOORS, drawn on one canvas from light passes, and the scene of their first opening.
   LK_DOORS(host, J, src)  the doors themselves. d.draw(state), d.ready()
   LK_DOOR_SCENE(opts)     the first opening: lights, lock, dark, the crack, the reveal. Returns {play, skip, set(t), T}
   Every moment is announced on document as "doors:moment", detail {name, t}; the names and times are in MOMENTS.
   One clock (t, in ms) moves the picture and fires the moments, so they can't drift apart. */
(function () {
  const k = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a))), sm = u => u * u * (3 - 2 * u), mix = (a, b, u) => a + (b - a) * u;
  const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  const say = (name, t, way = 'open') => document.dispatchEvent(new CustomEvent('doors:moment', { detail: { name, t, way } }));
  let pace = 0; const speed = v => { if (v || pace) document.dispatchEvent(new CustomEvent('doors:speed', { detail: { v: pace = v } })); };
  const GOT = {}, load = s => GOT[s] || (GOT[s] = fetchIt(s)), fetchIt = s => { const i = new Image(); i.decoding = 'async'; i.src = s; return i; };
  const ok = i => i.complete && i.naturalWidth;
  const LAMPS = ['N', 'O', 'I', 'R', 'S'];            /* room light, outer strips, inner strips, strips round the lock, spots */
  const REST = { ringA: 118, ringB: -148, hub: 90 };

  /* every picture the doors need: [name, file] */
  const pieces = J => { const o = []; for (const n of ['left', 'right', 'bars', 'ringA', 'ringB', 'hub']) for (const l of LAMPS) if (!(l === 'S' && J.turn[n])) o.push([n + l, n + '-' + l]); for (const n in J.turn) J.turn[n].forEach((a, i) => o.push([n + 'S' + i, n + '-S' + i])); return o; };
  /* call this while Open is waiting: everything is fetched and unpacked before the click */
  window.LK_DOOR_PRELOAD = (J, src) => Promise.all([...pieces(J).map(p => p[1]), 'room-on', ...J.gaps.map((v, i) => 'room-g' + i), 'win-glass', 'win-frame'].map(f => load(src + f + '.webp').decode().catch(() => 0)));
  window.LK_DOORS = function (host, J, src) {
    const [x0, y0, x1, y1] = J.box, W = x1 - x0, H = y1 - y0, K = J.scale, cx = J.lock[0] - x0, cy = J.lock[1] - y0, R = J.radii, Z = R[0] / 96.13 /* how big the doors are beside the laptop's */, TONGUE = Math.abs(J.seamTop[0][0] - J.lock[0]);
    const cv = document.createElement('canvas'); cv.width = W * K; cv.height = H * K;
    const c = J.cut, [ga, gb, gd, ge] = [J.glass[0] - x0, J.glass[1] - y0, J.glass[2] - x0, J.glass[3] - y0];
    cv.style.cssText = `position:absolute;left:${x0}px;top:${y0}px;width:${W}px;height:${H}px;pointer-events:none;max-width:none`; const OCT = new Path2D(); [[ga + c, gb], [gd - c, gb], [gd, gb + c], [gd, ge - c], [gd - c, ge], [ga + c, ge], [ga, ge - c], [ga, gb + c]].forEach((p, i) => OCT[i ? 'lineTo' : 'moveTo'](...p)); OCT.closePath();
    host.appendChild(cv); const g = cv.getContext('2d');
    const P = {}, all = []; pieces(J).forEach(([n, f]) => all.push(P[n] = load(src + f + '.webp')));
    const sil = {}, shape = n => { if (sil[n]) return sil[n]; const i = P[n + 'N'], s = document.createElement('canvas'); s.width = i.naturalWidth; s.height = i.naturalHeight; const q = s.getContext('2d'); q.drawImage(i, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillRect(0, 0, s.width, s.height); return sil[n] = s; };
    const rb = J.ringBox, warm = css('--bd-warm') || '#ffe2b4', pale = css('--bd-pale') || '#dce8ff';
    /* one piece: its dark shape first, then each lamp's light added */
    const LIT = {}, light = (n, L) => { const key = LAMPS.map(l => P[n + l] ? Math.round(L[l] * 1000) : 0).join(), i = P[n + 'N'], c = LIT[n] || (LIT[n] = { s: document.createElement('canvas') }); if (c.key === key) return c.s;   /* the lamps added together, kept until one of them changes */
      if (!c.key) { c.s.width = i.naturalWidth; c.s.height = i.naturalHeight; c.q = c.s.getContext('2d'); } c.key = key; const q = c.q; q.globalCompositeOperation = 'source-over'; q.globalAlpha = 1; q.clearRect(0, 0, c.s.width, c.s.height); q.globalCompositeOperation = 'lighter';
      for (const l of LAMPS) { const i = P[n + l]; if (!i || !(L[l] > .004)) continue; q.globalAlpha = Math.min(1, L[l]); q.drawImage(i, 0, 0, c.s.width, c.s.height); if (L[l] > 1) { q.globalAlpha = Math.min(1, L[l] - 1); q.drawImage(i, 0, 0, c.s.width, c.s.height); } } return c.s; };
    const piece = (n, L, x, y, w, h) => { g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.drawImage(shape(n), x, y, w, h); g.globalCompositeOperation = 'lighter'; g.drawImage(light(n, L), x, y, w, h); g.globalCompositeOperation = 'source-over'; };
    /* a turning part: the spots' light is drawn from the two nearest angles it was rendered at, so its shadows stay on the right side */
    function ring(n, a, L) {
      const [bx, by, bX, bY] = rb, x = bx - x0 - cx, y = by - y0 - cy, w = bX - bx, h = bY - by, rot = (d, f) => { g.save(); g.rotate(d * Math.PI / 180); f(); g.restore(); };
      rot(a, () => piece(n, L, x, y, w, h)); if (!(L.S > .004)) return;
      const A = J.turn[n], N = A.length - 1, u = Math.max(0, Math.min(N, (a - A[0]) / (A[N] - A[0]) * N)), i = Math.min(N - 1, Math.floor(u)), f = u - i;
      g.globalCompositeOperation = 'lighter'; [[i, 1 - f], [i + 1, f]].forEach(([j, v]) => { if (v < .01) return; g.globalAlpha = Math.min(1, L.S) * v; rot(a - A[j], () => g.drawImage(P[n + 'S' + j], x, y, w, h)); }); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    }
    const line = (p, dx, w, col, a) => { if (a <= .004) return; g.globalAlpha = Math.min(1, a); g.strokeStyle = col; g.lineWidth = w * Z; g.beginPath(); p.forEach((q, i) => g[i ? 'lineTo' : 'moveTo'](q[0] - x0 + dx, q[1] - y0)); g.stroke(); g.globalAlpha = 1; };
    const glow = (x, y, rx, ry, col, a) => { if (a <= .004) return; g.save(); g.translate(x, y); g.scale(rx, ry); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, col); q.addColorStop(.35, col.replace(/[\d.]+\)$/, '.35)')); q.addColorStop(1, col.replace(/[\d.]+\)$/, '0)')); g.globalAlpha = Math.min(1, a); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore(); g.globalAlpha = 1; };
    const WARM = css('--bd-warm-rgba') || 'rgba(255,222,170,1)', PALE = css('--bd-pale-rgba') || 'rgba(205,222,255,1)';
    const st = Math.sign(J.seamTop[0][0] - J.lock[0]) * TONGUE, b0 = J.seamBottom[0], t0 = J.seamTop[0], t1 = J.seamTop[1], b2 = J.seamBottom[2], b1 = J.seamBottom[1], my = J.lock[1], sl = TONGUE * .64;
    const EDGE = [[J.seamTop[2][0], J.seamTop[2][1] - 12], t1, t0, [J.lock[0] + st, my - sl], [J.lock[0] - st, my + sl], b2, b1, [b0[0], b0[1] + 12]];
    /* the face of each interlocking tongue: dark metal, a little lighter towards its lit edge */
    function tongue(o, jy, s, L) {
      const q = -s * TONGUE, y = s < 0 ? [t1[1], t0[1], my - sl, my] : [b1[1], b2[1], my + sl, my], a = Math.min(1, .35 + .65 * (L.S || 0)), P = new Path2D(); [[0, y[0]], [q, y[1]], [q, y[2]], [0, y[3]]].forEach((p, i) => P[i ? 'lineTo' : 'moveTo'](cx + o + p[0], p[1] - y0 + jy)); P.closePath();
      const f = g.createLinearGradient(cx + o, 0, cx + o + q, 0); f.addColorStop(0, css('--bd-tongue-0') || '#1d1a19'); f.addColorStop(1, css('--bd-tongue-1') || '#4a443f');
      g.save(); g.globalCompositeOperation = 'lighter'; g.clip(P); g.globalAlpha = a; g.fillStyle = f; g.fill(P); g.globalAlpha = a * .35; g.strokeStyle = css('--bd-tongue-2') || '#8a7c6c'; g.lineWidth = 2 * Z; g.stroke(P); g.restore(); g.globalAlpha = 1;
    }
    /* S: {lamps:{N,O,I,R,S}, a:{ringA,ringB,hub}, inner: how far in the lock's light reaches (px), beam, flare, seam 0..1, seamA, bars 0..1, l, r: each leaf's travel px, j: jolt px, pale: the galaxy's light in the gap, edge} */
    let was = '';
    function draw(S) {
      if (!all.every(ok)) return false; const now = JSON.stringify(S, (k, v) => typeof v === 'number' ? Math.round(v * 1000) / 1000 : v); if (now === was) return true; was = now;
      const L = S.lamps; g.setTransform(K, 0, 0, K, 0, 0); g.clearRect(0, 0, W, H); const jy = S.j || 0, l = -S.l, r = S.r, gap = S.l + S.r;
      if (S.hide) return true;
      if (S.pale > 0 && gap > .2) { /* the light that stands in the gap itself */
        g.save(); g.beginPath(); EDGE.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](p[0] - x0 + l, p[1] - y0)); [...EDGE].reverse().forEach(p => g.lineTo(p[0] - x0 + r, p[1] - y0)); g.clip();
        g.globalAlpha = Math.min(1, S.pale); const q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, PALE.replace('1)', '.35)')); q.addColorStop(.5, PALE); q.addColorStop(1, PALE.replace('1)', '.35)')); g.fillStyle = q; g.fillRect(0, 0, W, H); g.restore(); g.globalAlpha = 1;
      }
      /* once it parts, the left leaf ends cleanly at its own seam: the dark lip that closes the join is only needed while shut */
      if (gap > .2) { g.save(); g.beginPath(); g.moveTo(-W, -H); g.lineTo(EDGE[0][0] - x0 + l, -H); EDGE.forEach(p => g.lineTo(p[0] - x0 + l + .6, p[1] - y0 + jy)); g.lineTo(EDGE[7][0] - x0 + l, 2 * H); g.lineTo(-W, 2 * H); g.closePath(); g.clip(); }
      piece('left', L, l, jy, W, H); if (gap > .2) g.restore(); tongue(l, jy, -1, L); piece('right', L, r, jy, W, H); tongue(r, jy, 1, L);
      /* the left half of the lock stands in front of the right leaf's tongue */
      g.save(); g.beginPath(); g.arc(cx + l, cy + jy, R[0] + 1.5, Math.PI / 2, Math.PI * 1.5); g.closePath(); g.clip(); piece('left', L, l, jy, W, H); g.restore();
      /* light along the join, outwards from the lock */
      if (S.seam > 0 && S.seamA > 0) { g.save(); g.globalCompositeOperation = 'lighter'; g.lineJoin = 'round'; const q = S.seam, up = J.seamTop, dn = J.seamBottom, yT = mix(t1[1] + 10, 0, 0); g.beginPath(); g.rect(0, cy - R[0] - q * (cy - R[0] + 14), W, 2 * R[0] + q * 2 * (H - cy - R[0] + 14)); g.clip(); [[7, .16], [3, .45], [1.3, 1]].forEach(([w, a]) => { line(up, 0, w, warm, a * S.seamA); line(dn, 0, w, warm, a * S.seamA); }); g.restore(); }
      /* the light waiting behind the rings */
      if (S.beam > .004) { const w = J.gap + 2, len = R[0] - S.inner; g.globalAlpha = Math.min(1, S.beam); const q = g.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0); q.addColorStop(0, warm); q.addColorStop(.35, '#fffaf0'); q.addColorStop(.65, '#fffaf0'); q.addColorStop(1, warm); g.fillStyle = q; g.fillRect(cx - w / 2, cy - R[0] + jy, w, len); g.fillRect(cx - w / 2, cy + S.inner + jy, w, len); g.globalAlpha = 1; }
      /* the bolts, drawn back into their housings */
      ['left', 'right'].forEach((s, i) => { const [a, b] = J.bars[s], w = b[0] - a[0], d = (w + 3) * S.bars * (i ? 1 : -1), o = i ? r : l; g.save(); g.beginPath(); g.rect(a[0] - x0 + o, a[1] - y0 + jy, w, b[1] - a[1]); g.clip(); piece('bars', L, o + d, jy, W, H); g.restore(); });
      /* the rings: each half goes with its own leaf */
      [[l, -1], [r, 1]].forEach(([o, s]) => { if (gap < .2 && s > 0) return; g.save(); g.translate(cx + o, cy + jy); if (gap >= .2) { g.beginPath(); g.rect(s < 0 ? -W : 0, -H, W, 2 * H); g.clip(); } ring('ringA', S.a.ringA, L); ring('ringB', S.a.ringB, L); ring('hub', S.a.hub, L); g.restore(); });
      g.globalCompositeOperation = 'lighter';
      if (S.beam > 0) [-1, 1].forEach(s => glow(cx, cy + s * S.inner, R[0] * .42, R[0] * .42, WARM, S.beam * (.10 + .5 * (S.hit || 0))));
      if (S.flare > 0) glow(cx, cy, R[0] * .7, R[0] * 1.25, WARM, S.flare);
      /* the galaxy's light catches the thickness of each door, strongest level with the core, and spills round the gap while it is narrow */
      if (S.edge > 0 && gap > .2) { [[l, -1], [r, 1]].forEach(([o, s]) => { g.save(); g.translate(0, jy); g.beginPath(); g.rect(-W, -H, 3 * W, 3 * H); [[l, -1], [r, 1]].forEach(([O, q]) => { g.moveTo(cx + O, cy - R[0] - 1); g.arc(cx + O, cy, R[0] + 1, -Math.PI / 2, Math.PI / 2, q < 0); g.closePath(); }); g.clip('evenodd'); /* both halves of the lock stand in front of the light */ [[9, .07], [4, .16], [1.6, .5]].forEach(([w, a]) => line(EDGE, o + s * .6 * Z, w, pale, a * S.edge)); g.restore(); }); glow(cx, cy, 26 + gap * .8, H * .62, PALE, S.edge * .16 * Math.max(0, 1 - gap / (W * .45))); }
      g.globalCompositeOperation = 'destination-in'; g.fill(OCT); g.globalCompositeOperation = 'source-over'; return true;
    }
    return { cv, W, H, TONGUE, TIP: J.tip || 17, R, draw, ready: () => Promise.all(all.map(i => i.decode().catch(() => 0))) };
  };

  /* ---------- the first opening ---------- */
  const MOMENTS = window.LK_DOOR_MOMENTS = [['ring-1-start', 700], ['lock-start', 700], ['ring-1', 1600], ['ring-2-start', 1780], ['ring-2', 2620], ['ring-3-start', 2780], ['ring-3', 3600], ['bars-back', 4000], ['doors-start', 4600], ['doors-moving', 5050], ['doors-settle', 7900], ['grey-hold', 7950], ['arm-lights', 8000], ['lamps-back', 9700], ['card', 11100]];   /* John, 2 Jan: a shorter wait before the galaxy lights up (it was 1.3 s after the doors settled, at 9.2 s; now as they settle, at 8.0 s) */
  const AT = Object.fromEntries(MOMENTS), T = AT.card;
  const DIM = .33, FLARE = AT['lamps-back'] - 150;                 /* the room keeps two thirds of its light */
  /* room, doors and galaxy for any moment t */
  /* D.TIP: px from the side of the opening to the tip of each tongue at rest: against the window's frame, never over the glass */
  function pose(t, D, A = AT, T = A.card, dim = 1) {
    const rest = sm(k(t, A['lamps-back'], T - 300)), up = (a, d) => .6 + .4 * sm(k(t, a, a + d)) * (1 - rest), ease = ['ring-1', 'ring-2', 'ring-3'].reduce((v, n) => { const q = t - A[n]; return q < 0 || q > 500 ? v : v * (1 - .12 * Math.sin(Math.PI * q / 500)); }, 1);
    const lamps = { N: mix(.78, .52, dim * sm(k(t, 0, 800)) * (1 - rest)), O: 1.35 * up(0, 700) * ease, I: .72 * up(150, 700) * ease, R: .78 * up(300, 700) * ease, S: up(300, 900) };
    /* rings: ease away, pass the line a little, drop back and lock */
    const turn = (rest, a, b) => { const u = k(t, a, b), o = -Math.sign(rest) * 3; return u < .86 ? rest + (o - rest) * sm(u / .86) : o * (1 - sm((u - .86) / .14)); };
    const a = { ringA: turn(REST.ringA, A['ring-1-start'], A['ring-1']), ringB: turn(REST.ringB, A['ring-2-start'], A['ring-2']), hub: turn(REST.hub, A['ring-3-start'], A['ring-3']) };
    const p = [1, 2, 3].map(i => sm(k(t, A['ring-' + i], A['ring-' + i] + 260))), R = D.R, inner = R[1] - (R[1] - R[2]) * p[0] - (R[2] - R[3]) * p[1] - R[3] * p[2];
    const hit = Math.max(...[1, 2, 3].map(i => t >= A['ring-' + i] ? 1 - k(t, A['ring-' + i] + 60, A['ring-' + i] + 620) : 0));
    /* the doors: half a second taking up the load, then one slow roll that eases down to a soft stop */
    const home = D.W / 2 + D.TONGUE - D.TIP, leaf = t => home * roll(k(t, A['doors-start'], A['doors-settle']));
    const l = leaf(t), r = leaf(t - 45), gap = l + r, open = Math.min(1, gap / D.W), bar = k(t, A['bars-back'], A['bars-back'] + 520), born = k(t, A['doors-start'], A['doors-start'] + 220), off = 1 - sm(k(t, A['doors-start'], A['doors-start'] + 700));
    return { lamps, a, inner, hit: hit * .6, j: 0, l, r, gap, open, 
      beam: (.55 * sm(k(t, 300, 900)) + .25 * p[0]) * off, flare: .28 * sm(k(t, A['ring-3'], A['ring-3'] + 250)) * (1 - .6 * k(t, A['ring-3'] + 250, A['ring-3'] + 800)) * off, seam: sm(k(t, A['ring-3'] + 100, A['ring-3'] + 600)), seamA: .6 * off, bars: sm(bar),
      pale: born * .95 * (1 - sm(k(open, .04, .22))), edge: born * mix(.9, .16, sm(k(open, .1, 1))) };
  }
  /* how far along (0 to 1) after u of the time: speed climbs slowly from nothing, holds, then falls away to nothing */
  const SPEED = u => u <= 0 || u >= 1 ? 0 : u < .12 ? .10 * sm(u / .12) : u < .34 ? mix(.10, 1, sm((u - .12) / .22)) : u < .50 ? 1 : .5 * (1 - sm((u - .5) / .5)) + .5 * Math.pow(1 - (u - .5) / .5, 1.5);
  const SUM = [0]; for (let i = 1; i <= 400; i++) SUM.push(SUM[i - 1] + (SPEED((i - 1) / 400) + SPEED(i / 400)) / 800);
  const roll = u => { const x = u * 400, i = Math.min(399, Math.floor(x)); return (SUM[i] + (SUM[i + 1] - SUM[i]) * (x - i)) / SUM[400]; };
  /* ---------- every day ---------- the same doors and lights, quicker, with the room as it is.
     d.open(done), d.close(done), d.set(t), d.stop(), d.t, d.T: what home-7-ship.html already calls */
  const DAY = { 'ring-1-start': 0, 'ring-1': 700, 'ring-2-start': 350, 'ring-2': 1000, 'ring-3-start': 700, 'ring-3': 1300, 'bars-back': 1300, 'doors-start': 1600, 'doors-moving': 1780, 'doors-settle': 3480, 'lamps-back': 2800, card: 3550 }, DT = DAY.card;
  const SHUT = [['doors-start', 3480], ['doors-moving', 3300], ['doors-settle', 1600], ['bars-back', 1300], ['ring-3-start', 1299], ['ring-2-start', 1000], ['ring-1-start', 701], ['ring-3', 700], ['ring-2', 350], ['ring-1', 1]];   /* closing runs the same clock backwards */
  const OPENS = Object.entries(DAY).filter(([m]) => m !== 'card' && m !== 'lamps-back').sort((a, b) => a[1] - b[1]);
  window.LK_DOORS_DAILY = function (host, J, src) {
    const D = LK_DOORS(host, J, src); let now = 0, raf = 0, run = 0, alive = true;
    const set = t => { now = Math.max(0, Math.min(DT, t)); D.draw(pose(now, D, DAY, DT, 0)); };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; run++; speed(0); };
    const go = (to, rate, done) => { stop(); const me = run, up = to > now, way = up ? 'open' : 'close'; D.ready().then(() => { if (!alive || me !== run) return; let p = null;
      const f = n => { const was = now, d = p == null ? 0 : (n - p) * rate; p = n; set(up ? Math.min(to, now + d) : Math.max(to, now - d));
        for (const [m, a] of up ? OPENS : SHUT) if (d && (up ? was <= a && now > a : was > a && now <= a)) say(m, Math.round(up ? now : DT - now), way);
        speed(SPEED(k(now, DAY['doors-start'], DAY['doors-settle']))); if (now === to) { stop(); if (done) done(); } else raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f); }); };
    D.ready().then(() => { if (alive && !raf) set(now); });
    return { T: DT, set, stop() { alive = false; stop(); }, ready: D.ready, root: D.cv, get t() { return now; }, open: done => go(DT, 1, done), close: done => go(0, 1.2, done) };
  };
  /* o: {doors, places, src, sky (the galaxy's frame), room (the .st3 box), size [w,h], roomSrc, dim: f(0..1), rail, done} */
  /* the window itself, for every day as well as the scene: its own frame, and the room faintly in the glass. Put it straight after the room picture, before the doors */
  window.LK_DOOR_WINDOW = (J, src) => { const B = J.box, i = 'style="position:absolute;inset:0;width:100%;height:100%" alt=""'; return `<div id="bdwin" style="position:absolute;left:${B[0]}px;top:${B[1]}px;width:${B[2] - B[0]}px;height:${B[3] - B[1]}px;pointer-events:none"><img src="${src}win-glass.webp" ${i}><img src="${src}win-frame.webp" ${i}></div>`; };
  window.LK_DOOR_POSE = pose; window.LK_DOOR_SCENE = function (o) {
    const J = o.places, D = o.doors, [RW, RH] = o.size, G = J.glass;
    /* the room, lit only by what the window lets in: one picture for each width of the gap */
    const rc = document.createElement('canvas'), rk = RW < 600 ? 2 : 1; rc.width = RW * rk; rc.height = (RH + 60) * rk; /* a little past the room, for windows taller than it */ const c = J.cut, oct = [[G[0] + c, G[1]], [G[2] - c, G[1]], [G[2], G[1] + c], [G[2], G[3] - c], [G[2] - c, G[3]], [G[0] + c, G[3]], [G[0], G[3] - c], [G[0], G[1] + c]];
    rc.style.cssText = `position:absolute;left:0;top:0;width:${RW}px;height:${RH + 60}px;pointer-events:none`;
    o.roomAfter.after(rc); const q = rc.getContext('2d');
    const GAPS = J.gaps, RP = { on: load(o.src + 'room-on.webp') }; GAPS.forEach((v, i) => RP['g' + i] = load(o.src + 'room-g' + i + '.webp'));
    /* the galaxy: whole and grey, then the finished arm along its own length */
    const gw = G[2] - G[0], gh = G[3] - G[1], gk = Math.min(2, (window.devicePixelRatio || 1) * o.scale), gc = document.createElement('canvas'); gc.width = Math.round(gw * gk); gc.height = Math.round(gh * gk);
    gc.style.cssText = `position:absolute;left:${G[0]}px;top:${G[1]}px;width:${gw}px;height:${gh}px;pointer-events:none;background:#000`; o.roomAfter.after(gc);
    /* the window's frame and glass (LK_DOOR_WINDOW) stand between the galaxy and the doors */
    (o.roomLightAfter || document.getElementById('bdwin') || gc).after(rc);
    const u = gc.getContext('2d'); let M = null, GREY = null, tint = [150, 190, 255];
    async function galaxy() {
      const w = o.sky.contentWindow; for (let i = 0; i < 80; i++) { try { M = w.eval('ready>1&&AM&&W?({LIT,IW,IH,TOP,CORE,spread,flareOf,cam,W,H}):null'); } catch (e) { M = null; } if (M && Math.abs(M.W - o.sky.clientWidth) < 2) break; await new Promise(r => setTimeout(r, 100)); }
      if (!M) return; if (w.LK_HIDE) w.LK_HIDE();
      M.done = M.TOP.map((t, i) => t.nodes.length && t.lit === t.nodes.length ? i : -1).filter(i => i >= 0); if (o.newest != null && M.done.includes(o.newest)) M.done = [...M.done.filter(i => i !== o.newest), o.newest];
      const s = document.createElement('canvas'); s.width = gc.width; s.height = gc.height; const x = s.getContext('2d'); img(x, M.LIT); x.globalCompositeOperation = 'saturation'; x.fillStyle = '#000'; x.fillRect(0, 0, s.width, s.height); x.globalCompositeOperation = 'multiply'; x.fillStyle = css('--bd-grey') || '#8f97a8'; x.fillRect(0, 0, s.width, s.height);
      /* a soft, pale, colourless core from the start: the brightest part of the grey galaxy, well below a lit arm */
      const [cx, cy] = at(M.CORE), rg = x.createRadialGradient(cx, cy, 0, cx, cy, s.height * .34); rg.addColorStop(0, 'rgba(226,230,238,.44)'); rg.addColorStop(.12, 'rgba(214,220,232,.35)'); rg.addColorStop(.32, 'rgba(190,198,214,.17)'); rg.addColorStop(.62, 'rgba(170,180,200,.06)'); rg.addColorStop(1, 'rgba(160,170,190,0)'); x.globalCompositeOperation = 'screen'; x.fillStyle = rg; x.fillRect(0, 0, s.width, s.height); GREY = s;
      M.done.forEach(i => M.flareOf(i));
      if (M.done.length) { const m = document.createElement('canvas'); m.width = m.height = 24; const y = m.getContext('2d', { willReadFrequently: true }); y.drawImage(M.flareOf(M.done[M.done.length - 1]), 0, 0, 24, 24); const d = y.getImageData(0, 0, 24, 24).data; let a = [0, 0, 0], n = 0; for (let i = 0; i < d.length; i += 4) { const v = d[i + 3]; a[0] += d[i] * v; a[1] += d[i + 1] * v; a[2] += d[i + 2] * v; n += v; } const h = Math.max(...a) || 1; tint = a.map(v => Math.round(255 * Math.pow(v / h, .8))); }
    }
    const img = (x, im, a) => { const s = M.cam.s * gc.width / M.W; if (a != null) x.globalAlpha = a; x.drawImage(im, gc.width / 2 - M.cam.x * s, gc.height / 2 - M.cam.y * s, M.IW * s, M.IH * s); x.globalAlpha = 1; };
    const at = p => { const s = M.cam.s * gc.width / M.W; return [gc.width / 2 + (p[0] - M.cam.x) * s, gc.height / 2 + (p[1] - M.cam.y) * s]; };
    let gs = '', rs = '';
    function drawGalaxy(t) {
      if (!GREY) return; const n = M.done.length, span = FLARE - AT['arm-lights'] - 150, each = n > 1 ? span * .62 : span, lag = n > 1 ? (span - each) / (n - 1) : 0, arrive = 1;
      const fl = t < FLARE ? 0 : sm(k(t, FLARE, FLARE + 260)) * (1 - sm(k(t, FLARE + 300, FLARE + 1400))), away = k(t, FLARE + 300, T - 80), fr = M.done.map((_, i) => k(t, AT['arm-lights'] + lag * i, AT['arm-lights'] + lag * i + each)), key = [fr.map(v => v.toFixed(3)), fl.toFixed(3), away.toFixed(3), arrive.toFixed(2)].join(); if (key === gs) return; gs = key;
      u.globalCompositeOperation = 'source-over'; u.clearRect(0, 0, gc.width, gc.height); u.drawImage(GREY, 0, 0);
      M.done.forEach((i, j) => { const f = fr[j]; if (f <= 0) return; const e = f < 1 ? .5 * f + .5 * sm(f) : 1, full = f >= 1, a = full ? M.flareOf(i) : M.spread(i, e * 1.08);
        u.globalCompositeOperation = 'source-over'; img(u, a, .92); u.globalCompositeOperation = 'lighter'; img(u, a, .18 + .22 * fl);
        const T = M.TOP[i], s = M.cam.s * gc.width / M.W; T.nodes.forEach(nd => { const q = full ? 1 : k(e * 1.08 - nd.d / T.arm.len, 0, .07); if (q <= 0) return; const pop = full ? .35 : 1 - .65 * k(e * 1.08 - nd.d / T.arm.len, .07, .3), [x, y] = at([nd.x, nd.y]), r = (9 + 15 * pop + 7 * fl) * s, h = u.createRadialGradient(x, y, 0, x, y, r); h.addColorStop(0, `rgba(255,255,255,${q})`); h.addColorStop(.18, `rgba(255,255,255,${.75 * q})`); h.addColorStop(.4, `rgba(${tint},${.35 * q})`); h.addColorStop(1, `rgba(${tint},0)`); u.fillStyle = h; u.fillRect(x - r, y - r, 2 * r, 2 * r); }); });
      u.globalCompositeOperation = 'source-over'; gc.style.opacity = 1 - away; M.fl = fl; M.arm = Math.max(0, ...fr);
    }
    function drawRoom(t, P) {
      const dark = sm(k(t, 0, 800)) * (1 - sm(k(t, AT['lamps-back'], T - 200))), key = [dark, P.open, P.gap > 0, ...Object.values(P.lamps), P.gap > 0 ? sm(k(t, AT['lamps-back'] + 300, T - 200)) : 0, M && M.arm ? .30 * sm(M.arm) + .35 * (M.fl || 0) : 0].map(v => Math.round(v * 250)).join(); if (key === rs) return; rs = key;
      q.setTransform(rk, 0, 0, rk, 0, 0); q.globalCompositeOperation = 'source-over'; q.globalAlpha = 1; q.clearRect(0, 0, RW, RH + 60);
      if (dark > 0) { q.fillStyle = `rgba(2,3,8,${DIM * dark})`; q.fillRect(0, 0, RW, RH + 60); }
      q.globalCompositeOperation = 'lighter'; const add = (i, a) => { if (a > .004 && ok(i)) { q.globalAlpha = Math.min(1, a); q.drawImage(i, 0, 0, RW, RH); } };
      const L = P.lamps, lit = (L.O + L.I + L.R + L.S) / 4 * dark; add(RP.on, .3 * lit * (1 - P.open));
      if (P.gap > 0) { const fade = .8 * (1 - sm(k(t, AT['lamps-back'] + 300, T - 200))), x = P.open * 2 * GAPS[GAPS.length - 1]; let i = 0; while (i < GAPS.length - 2 && GAPS[i + 1] < x) i++; const f = k(x, GAPS[i], GAPS[i + 1]), first = Math.min(1, x / GAPS[0]); add(RP['g' + i], (1 - f) * fade * first); add(RP['g' + (i + 1)], f * fade);
        /* the arm's own light joins it on the floor, and swells with the flare */
        const wash = (M && M.arm ? .30 * sm(M.arm) + .35 * (M.fl || 0) : 0) * fade; if (wash > .01) { if (!RP.tint && ok(RP['g' + (GAPS.length - 1)])) { const s = document.createElement('canvas'); s.width = RW; s.height = RH; const y = s.getContext('2d'); y.drawImage(RP['g' + (GAPS.length - 1)], 0, 0, RW, RH); y.globalCompositeOperation = 'source-in'; y.fillStyle = `rgb(${tint})`; y.fillRect(0, 0, RW, RH); RP.tint = s; } if (RP.tint) { q.globalAlpha = Math.min(1, wash); q.drawImage(RP.tint, 0, 0, RW, RH); } } }
      q.globalAlpha = 1; q.globalCompositeOperation = 'destination-out'; q.fillStyle = '#000'; q.beginPath(); oct.forEach((p, i) => q[i ? 'lineTo' : 'moveTo'](...p)); q.fill();
    }
    let now = -1, raf = 0, over = false, next = 0;
    function set(t) { t = Math.max(0, Math.min(T, t)); const P = pose(t, D); D.draw(P); drawGalaxy(t); drawRoom(t, P); now = t;
      /* the website and the room's own objects ease back with the room, and stay readable */
{ const d = sm(k(t, 0, 800)) * (1 - sm(k(t, AT['lamps-back'], T - 300))); o.dim(d, d, 1 - sm(k(t, AT['lamps-back'], T - 300))); if (o.sign) o.sign(t < AT['doors-settle'] ? 'Opening' : 'Close'); } }
    const finish = why => { if (over) return; over = true; cancelAnimationFrame(raf); if (why) say(why, Math.round(now)); rc.remove(); gc.remove(); o.dim(0, 0, 0); try { o.sky.contentWindow.LK_SHOW(); } catch (e) { } o.done(why); };
    const ready = Promise.all([D.ready(), galaxy(), ...Object.values(RP).map(i => i.decode().catch(() => 0))]);
    const from = o.from || 0; next = MOMENTS.filter(m => from && m[1] <= from).length;   /* from: carry on part-way, when the page has redrawn itself */
    if (!from) gc.style.visibility = 'hidden'; if (!o.calm) set(from);
    /* for people who turn motion off: nothing slides or turns. The doors fade to the grey galaxy, which fades to the student's own */
    const CALM = [['doors-start', 300], ['doors-settle', 1100], ['grey-hold', 1100], ['arm-lights', 2100], ['lamps-back', 2900], ['card', 3200]];
    const calm = () => { drawGalaxy(AT['grey-hold']); D.draw(pose(0, D)); gc.style.visibility = ''; if (o.sign) o.sign('Opening'); const R2 = LK_DOORS(D.cv.parentNode, J, o.src); D.cv.before(R2.cv); R2.draw(pose(T, R2));   /* the doors at rest, waiting under the shut ones */
      let s = null, i = CALM.filter(m => from && m[1] <= from).length; const f = n => { if (over) return; if (s == null) s = n - from; const t = now = n - s; R2.cv.style.opacity = sm(k(t, 300, 1100)); D.cv.style.opacity = 1 - sm(k(t, 300, 1100)); gc.style.opacity = 1 - sm(k(t, 2100, 2900)); if (t >= 1100 && o.sign) o.sign('Close'); while (i < CALM.length && CALM[i][1] <= t) say(...CALM[i++]); if (t >= 3200) finish(''); else raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f); };
    return { T, set, ready, skip: () => finish('skip'), get now() { return Math.max(0, now); }, stop: () => { over = true; cancelAnimationFrame(raf); speed(0); try { o.sky.contentWindow.LK_SHOW(); } catch (e) { } }, show: () => { gc.style.visibility = ''; },
      play() { ready.then(() => { if (over) return; if (o.calm) return calm(); gc.style.visibility = ''; let s = null; const f = n => { if (over) return; if (s == null) s = n - from; const t = n - s; set(t); const v = SPEED(k(t, AT['doors-start'], AT['doors-settle'])); speed(v); while (next < MOMENTS.length && MOMENTS[next][1] <= t) { say(MOMENTS[next][0], MOMENTS[next][1]); next++; } if (t >= T) finish(''); else raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f); }); } };
  };
})();
