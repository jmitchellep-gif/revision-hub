/* runs INSIDE the page: a made-up student who does what the plan says. kb = knowledge per idea (chance of a right answer) */
window.Sim = (function () {
  function rng(seed) { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const DAY = 864e5, TYPES = { strong: { start: .55, cap: .97, learn: .75, floor: .5 }, middle: { start: .4, cap: .93, learn: .6, floor: .35 }, weak: { start: .25, cap: .85, learn: .45, floor: .22 } };
  function make(type, seed, stars) { const T = TYPES[type], r = rng(seed), k = {}; stars.forEach(s => { const v = Math.max(.1, Math.min(.9, T.start + (r() - .5) * .3)); k[s] = { v, peak: v, half: 10, last: Date.now(), floor: v }; }); return { T, r, k, parts: {}, n: 0 }; }
  /** what they'd score now: it fades towards where they started, slower after each time it comes back */
  function know(st, s, t) { const x = st.k[s], d = Math.max(0, (t || Date.now()) - x.last) / DAY; return x.floor + (x.v - x.floor) * Math.pow(.5, d / x.half); }
  function touch(st, s, share) { const v = know(st, s), x = st.k[s], gapDays = (Date.now() - x.last) / DAY; x.v = v + Math.max(0, st.T.cap - v) * share; if (gapDays >= .6) x.half = Math.min(200, x.half * (x.used ? 1.7 : 1)); x.used = 1; x.last = Date.now(); }
  function score(st, s, n) { const p = know(st, s); let g = 0; for (let i = 0; i < n; i++) if (st.r() < p) g++; return g; }
  return { make, know, touch, score, TYPES, rng };
})();
