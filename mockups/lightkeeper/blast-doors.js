/* The blast doors: two leaves, a three-ring lock, two bars, light along the seam.
   const d = LK_BLAST(host, places.laptop, 'path/laptop-');   host = a box covering the page at the room's page size
   d.open(done), d.close(done), d.set(t)   t in ms, 0 = locked, d.T = open. Everything moves by transform and opacity. */
window.LK_BLAST = function (host, J, src) {
  const [x0, y0, x1, y1] = J.box, W = x1 - x0, H = y1 - y0, cx = J.lock[0] - x0, cy = J.lock[1] - y0, T = 6400;
  const el = (p, css, tag) => { const e = document.createElement(tag || 'div'); e.style.cssText = 'position:absolute;' + css; p.appendChild(e); return e; };
  const img = (p, n, css) => { const e = el(p, `left:0;top:0;width:${W}px;height:${H}px;max-width:none;` + (css || ''), 'img'); e.src = src + n + '.webp'; e.alt = ''; return e; };
  const root = el(host, `left:${x0}px;top:${y0}px;width:${W}px;height:${H}px;overflow:hidden;pointer-events:none`);
  const c = J.cut || 0, ins = J.glass;                                   // the glass outline, page px
  if (ins) { const [a, b, d, e] = ins.map((v, i) => v - (i % 2 ? y0 : x0)); root.style.clipPath = `polygon(${[[a + c, b], [d - c, b], [d, b + c], [d, e - c], [d - c, e], [a + c, e], [a, e - c], [a, b + c]].map(p => p[0] + 'px ' + p[1] + 'px').join(',')})`; }
  const full = `left:0;top:0;width:${W}px;height:${H}px;`;
  const leaf = [img(root, 'left'), img(root, 'right')];
  const pts = a => a.map(p => (p[0] - x0) + ',' + (p[1] - y0)).join(' ');
  const seam = el(root, full); seam.innerHTML = `<svg width="${W}" height="${H}" style="position:absolute;left:0;top:0;overflow:visible"><g fill="none" stroke-linejoin="round">${[['#ffd9a0', 9, .22], ['#ffe9c8', 4, .5], ['#fffaf0', 1.8, 1]].map(s => [J.seamTop, J.seamBottom.slice().reverse()].map(q => `<polyline pathLength="1" stroke-dasharray="1 2" points="${pts(q)}" stroke="${s[0]}" stroke-width="${s[1]}" opacity="${s[2]}"/>`).join('')).join('')}</g></svg>`;
  const lines = [...seam.querySelectorAll('polyline')];
  const lock = [img(root, 'lock-left'), img(root, 'lock-right')];
  const half = [0, 1].map(i => el(root, full + `clip-path:inset(0 ${i ? 0 : W - cx}px 0 ${i ? cx : 0}px)`));
  /* the light: a bar behind the rings, top and bottom, reaching further in as each ring lines up */
  const R = J.radii, beam = [0, 1].map(i => { const e = el(root, `left:${cx - J.gap / 2 - 1}px;top:${i ? cy : cy - R[0]}px;width:${J.gap + 2}px;height:${R[0]}px;overflow:hidden`); root.insertBefore(e, half[0]); return el(e, `left:0;top:0;width:100%;height:100%;background:linear-gradient(90deg,#ffcf8a,#fffaf0 32%,#fffaf0 68%,#ffcf8a);transform-origin:50% ${i ? 100 : 0}%`); });
  const bars = ['left', 'right'].map(s => { const [a, b] = J.bars[s], l = a[0] - x0, t = a[1] - y0, w = b[0] - a[0], h = b[1] - a[1], bx = el(root, `left:${l}px;top:${t}px;width:${w}px;height:${h}px;overflow:hidden`); const im = img(bx, 'bars', `left:${-l}px;top:${-t}px;`); return { bx, im, w: (w + 2) * (s === 'left' ? -1 : 1) }; });
  const ring = ['ringA', 'ringB', 'hub'].map(n => half.map(h => img(h, n, `transform-origin:${cx}px ${cy}px;`)));
  const glow = (w, h, o) => el(root, `left:${cx - w / 2}px;top:${cy - h / 2}px;width:${w}px;height:${h}px;background:radial-gradient(closest-side,rgba(255,236,200,${o}),rgba(255,205,135,${o * .35}) 50%,transparent);mix-blend-mode:screen;pointer-events:none`);
  const head = [glow(R[0] * .9, R[0] * .9, .8), glow(R[0] * .9, R[0] * .9, .8)], bloom = glow(R[0] * 3, R[0] * 3, .9);
  const k = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a))), sm = u => u * u * (3 - 2 * u), io = u => u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
  /* a ring: eases away, swings a little past the line, drops back and locks */
  const over = 5;
  const ang = (r, u) => u < .8 ? r + (-Math.sign(r) * over - r) * sm(u / .8) : -Math.sign(r) * over * (1 - sm((u - .8) / .2));
  const rest = [118, -148, 90], when = [[60, 1060], [640, 1640], [1300, 2200]], hit = when.map(w => w[1]), dist = W / 2 + (J.reach || 30), SPLIT = 3000;
  /* the doors are heavy: they crack open, stick and shudder against the load, then creep and slowly gather way */
  const CRACK = .016, FREE = SPLIT + 900, part = t => t < FREE ? CRACK * (1 - Math.pow(1 - k(t, SPLIT, SPLIT + 260), 3)) : CRACK + (1 - CRACK) * (u => { const p = Math.pow(u, 2.3); return p / (p + .8 * Math.pow(1 - u, 1.5)); })(k(t, FREE, T));
  const strain = t => t < SPLIT + 200 || t > FREE + 700 ? 0 : Math.sin(t / 15.5) * Math.sin(t / 47) * (t < FREE ? .35 + .65 * k(t, SPLIT + 200, FREE) : 1 - k(t, FREE, FREE + 700));
  let now = 0, raf = 0;
  function set(t) {
    now = t = Math.max(0, Math.min(T, t));
    const s = part(t) * dist, off = [-s, s], P = hit.map(c => k(t, c, c + 200));
    const jolt = [...hit, SPLIT].reduce((v, c, i) => v + (t >= c && t < c + 130 ? Math.sin((t - c) / 130 * Math.PI * 2) * (1 - (t - c) / 130) * (i > 1 ? 1.2 : .7) : 0), 0);
    leaf.forEach((e, i) => { e.style.transform = lock[i].style.transform = half[i].style.transform = `translate(${off[i]}px,${jolt + strain(t) * (i ? -1 : 1)}px)`; });
    ring.forEach((p, i) => { const a = ang(rest[i], k(t, ...when[i])), f = t >= hit[i] ? 1 - k(t, hit[i], hit[i] + 380) : 0, lit = .1 * P[i]; p.forEach(e => { e.style.transform = `rotate(${a.toFixed(3)}deg)`; e.style.filter = f || lit ? `brightness(${(1 + lit + .55 * f).toFixed(3)})` : ''; }); });
    const F = 1 - k(t, FREE - 150, FREE + 250), inner = R[1] - (R[1] - R[2]) * sm(P[0]) - (R[2] - R[3]) * sm(P[1]) - R[3] * sm(P[2]), on = .55 + .45 * k(t, 0, 300);
    beam.forEach((b, i) => { b.style.transform = `scaleY(${(R[0] - inner) / R[0]})`; b.parentNode.style.opacity = on * F; b.parentNode.style.visibility = F ? '' : 'hidden'; });
    const q = Math.max(...P.map((p, i) => p > 0 && t < hit[i] + 700 ? 1 - k(t, hit[i] + 100, hit[i] + 700) : 0)); head.forEach((h, i) => { h.style.transform = `translateY(${(i ? 1 : -1) * inner}px)`; h.style.opacity = (.16 * on + .7 * q) * F; });
    bloom.style.opacity = sm(k(t, hit[2], hit[2] + 220)) * (1 - .55 * k(t, hit[2] + 220, hit[2] + 620)) * F;
    const G = sm(k(t, hit[2] + 180, hit[2] + 520)); seam.style.opacity = G ? 1 - k(t, FREE - 150, FREE + 200) : 0; lines.forEach(l => l.setAttribute('stroke-dashoffset', 1 - G));
    const B = io(k(t, 2480, 2920)); bars.forEach((b, i) => { b.bx.style.transform = `translate(${off[i]}px,${jolt + strain(t) * (i ? -1 : 1)}px)`; b.im.style.transform = `translateX(${b.w * B}px)`; });
    root.style.visibility = t >= T ? 'hidden' : '';
  }
  const stop = () => cancelAnimationFrame(raf);
  function go(to, speed, done) { stop(); let p = performance.now(); const f = n => { const d = Math.max(0, n - p) * speed; p = n; set(to > now ? Math.min(to, now + d) : Math.max(to, now - d)); if (now !== to) raf = requestAnimationFrame(f); else if (done) done(); }; raf = requestAnimationFrame(f); }
  const pics = [...root.querySelectorAll('img')], ready = done => Promise.all(pics.map(p => p.decode().catch(() => 0))).then(() => done && done());
  set(0);
  return { T, set, stop, ready, root, get t() { return now; }, open: (done, speed) => go(T, speed || 1, done), close: (done, speed) => go(0, speed || 2.2, done) };
};
