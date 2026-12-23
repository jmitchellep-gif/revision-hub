/* Rung 8.4 Plot points (S2 Data and graphs, topic 8 Drawing graphs, Mk I, skill spec point S2.6, with 8.3).
   Every question is made from a template with fresh numbers. Points sit on whole or half small squares, and a cross
   scores if it is within half a small square of the point, as exam mark schemes allow. Read by skills.js.
   Plotting is done by eye, so it is taught on the grid (John, 22 Dec, T3b): the squares counted along each axis are
   shaded beside the axis, with a dashed line to the point, and one short sentence. Students place the cross. */
(function () {
  'use strict';
  const G = window.COSMOS_GRAPH, num = G.num, PAIRS = window.COSMOS_RUNG['8.3'].pairs;
  const N = 5, NB = 4, TOP = N * NB;   // 5 small squares to a big square, 4 big squares on each axis

  function pick(r, a) { return a[Math.floor(r() * a.length)]; }
  function rint(r, lo, hi) { return lo + Math.floor(r() * (hi - lo + 1)); }
  function shuffle(r, a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  const fix = x => Number(x.toPrecision(10)), lab = q => q[0][0].toUpperCase() + q[0].slice(1) + ' (' + q[1] + ')';
  const U = '\u00a0';

  /** a graph from a real experiment and a point on it: whole small squares, or half way on one axis (est) */
  function setup(r, est) {
    const pr = pick(r, PAIRS), qx = pr[0], qy = pr[1], bx = pick(r, qx[2]), by = pick(r, qy[2]);
    const k = () => { let v; do { v = rint(r, 3, TOP - 3); } while (v % N === 0); return v; };   // 3 squares in from each axis, so the ring clears the shading
    let kx, ky;
    for (;;) {   // voltage and current together give a resistance from 1 Ω to 50 Ω, as real circuits do
      kx = k() + (est === 'x' ? 0.5 : 0); ky = k() + (est === 'y' ? 0.5 : 0);
      const v = { [qx[0]]: kx * bx / N, [qy[0]]: ky * by / N };
      if (!(v.voltage && v.current) || (v.voltage / v.current >= 1 && v.voltage / v.current <= 50)) break;
    }
    const ax = { big: bx, n: N, nBig: NB, label: lab(qx) }, ay = { big: by, n: N, nBig: NB, label: lab(qy) };
    return { qx, qy, bx, by, kx, ky, ax, ay, sx: fix(bx / N), sy: fix(by / N) };
  }
  const val = (P, a, k) => fix(k * (a === 'x' ? P.sx : P.sy));
  const show = (P, a, k) => num(val(P, a, k)) + U + (a === 'x' ? P.qx[1] : P.qy[1]);
  const plotWhat = P => show(P, 'x', P.kx) + ', ' + show(P, 'y', P.ky);   // the axes name the quantities, so the words stay short
  const half = m => (m % 1 ? Math.floor(m) + '½' : String(m));
  /** "2.6 V is 3 small squares past 2" for one axis */
  function along(P, a, k) {
    const b = Math.floor(k / N) * N, m = fix(k - b), big = a === 'x' ? P.bx : P.by;
    return show(P, a, k) + ' is ' + half(m) + ' small square' + (m === 1 ? '' : 's') + (b ? ' past ' + G.lab(b / N * big, big) : a === 'x' ? ' across' : ' up');
  }
  const sayOf = P => along(P, 'x', P.kx) + ', and ' + along(P, 'y', P.ky) + '.';
  const guideOf = P => ({ kx: P.kx, ky: P.ky, bx: Math.floor(P.kx / N) * N, by: Math.floor(P.ky / N) * N });
  const parse = a => { const m = /^(-?[\d.]+),(-?[\d.]+)$/.exec(a || ''); return m ? [+m[1], +m[2]] : null; };

  /** the slips students make plotting, each moving the cross a way you can see: [axis, kind, where it lands, choice, why] */
  function slips(P) {
    const out = [];
    ['x', 'y'].forEach(a => {
      const k = a === 'x' ? P.kx : P.ky, b = Math.floor(k / N) * N, m = k - b, big = a === 'x' ? P.bx : P.by, s = a === 'x' ? P.sx : P.sy;
      const u = a === 'x' ? P.qx[1] : P.qy[1], dir = a === 'x' ? 'across' : 'up', B = i => G.lab(i / N * big, big) + U + u;
      // each small square taken as one tenth of a big square, as if there were 10
      out.push([a, 'small', b + 2 * m, 'Took each small square as ' + num(fix(big / 10)) + U + u,
        'Each small square ' + dir + ' is ' + num(s) + U + u + ', not ' + num(fix(big / 10)) + U + u]);
      // counted on from the big line before the right one
      out.push([a, 'line', k - N, 'Counted on from ' + B(b - N) + ', not ' + B(b), 'Count on from ' + B(b) + ', not ' + B(b - N)]);
      // one small square too many
      out.push([a, 'one', k + 1, 'Went one small square too far ' + dir, 'Count ' + half(m) + ' small square' + (m === 1 ? '' : 's') + ' ' + dir + ', not ' + half(m + 1)]);
    });
    return out.filter(v => v[2] >= 2 && v[2] <= TOP - 1 && v[2] !== (v[0] === 'x' ? P.kx : P.ky))
      .map(v => ({ axis: v[0], kind: v[1], kx: v[0] === 'x' ? v[2] : P.kx, ky: v[0] === 'y' ? v[2] : P.ky, opt: v[3], why: v[4] }));
  }
  const apart = (a, b, d) => Math.max(Math.abs(a.kx - b.kx), Math.abs(a.ky - b.ky)) >= d;

  const T = {
    /** place a cross for one row of data; est = 'x' or 'y' puts the point half way across a small square */
    place(r, est) {
      const P = setup(r, est), key = [P.kx, P.ky];
      return { type: 'place', stem: 'Plot ' + plotWhat(P) + '.', key, est: !!est, P,
        fig: (a, done) => G.plot({ x: P.ax, y: P.ay, pts: parse(a) ? [{ kx: parse(a)[0], ky: parse(a)[1], cls: 'g-mine' }] : [], place: !done }),
        // the student's cross stays in the feedback unless it would sit on the right one (a near miss is told in words)
        figT: a => { const p = parse(a), far = p && Math.max(Math.abs(p[0] - P.kx), Math.abs(p[1] - P.ky)) > 1;
          // no dashed lines if the student's cross sits on the way to the point
          const onLine = far && ((Math.abs(p[0] - P.kx) <= 1 && p[1] < P.ky) || (Math.abs(p[1] - P.ky) <= 1 && p[0] < P.kx));
          return G.plot({ x: P.ax, y: P.ay, guide: Object.assign(guideOf(P), onLine ? { lines: false } : {}), pts: [{ kx: P.kx, ky: P.ky, ring: true }].concat(far ? [{ kx: p[0], ky: p[1], cls: 'g-mine' }] : []) }); },
        say: sayOf(P), shown: a => { const p = parse(a); return p ? show(P, 'x', p[0]) + ', ' + show(P, 'y', p[1]) : 'no answer'; },
        keyText: show(P, 'x', P.kx) + ', ' + show(P, 'y', P.ky) };
    },
    /** Recognise: three crosses on one grid, the wrong two from different slips, far enough apart to tell */
    which(r) {
      for (;;) {
        const P = setup(r), right = { kx: P.kx, ky: P.ky, why: '' }, sl = shuffle(r, slips(P).filter(v => v.kind !== 'one'));
        const two = [];
        for (const v of sl) if (apart(v, right, 4) && two.every(w => w.kind + w.axis !== v.kind + v.axis && apart(v, w, 4))) two.push(v);
        if (two.length < 2) continue;
        const pts = shuffle(r, [right, two[0], two[1]]), L = 'ABC';
        return { type: 'choice', stem: 'Which cross is at ' + plotWhat(P) + '?', P,
          fig: G.plot({ x: P.ax, y: P.ay, pts: pts.map((p, i) => ({ kx: p.kx, ky: p.ky, letter: L[i], cls: 'g-mine' })) }),
          figT: G.plot({ x: P.ax, y: P.ay, guide: Object.assign(guideOf(P), { lines: false }), pts: pts.map((p, i) => ({ kx: p.kx, ky: p.ky, letter: L[i], cls: p === right ? 'g-pt' : 'g-mine', ring: p === right })) }),
          opts: pts.map((p, i) => ({ k: L[i], fig: '', why: p === right ? sayOf(P) : p.why })),
          answer: L[pts.indexOf(right)], say: sayOf(P) };
      }
    },
    /** Spot the error: a student's cross and three slips in words; only the planted one puts the cross there */
    spot(r) {
      for (;;) {
        const P = setup(r), all = shuffle(r, slips(P)), planted = all[0];
        if (planted.kind === 'one') continue;   // a cross one square out would touch the right one in the feedback
        const others = [];
        const at = v => v.kx + ',' + v.ky;   // every choice puts the cross somewhere different, so only the planted one explains it
        for (const v of all.slice(1)) if (v.kind !== planted.kind && others.every(w => w.kind !== v.kind && at(w) !== at(v)) && at(v) !== at(planted)) others.push(v);
        if (others.length < 2) continue;
        const opts = shuffle(r, [planted, others[0], others[1]]), L = 'ABC';
        const mine = { kx: planted.kx, ky: planted.ky, cls: 'g-mine' };
        return { type: 'choice', spot: true, stem: 'This cross should be at ' + plotWhat(P) + '. What went wrong?', P,
          fig: G.plot({ x: P.ax, y: P.ay, pts: [mine] }),
          figT: G.plot({ x: P.ax, y: P.ay, guide: Object.assign(guideOf(P), { lines: false }), pts: [mine, { kx: P.kx, ky: P.ky, ring: true }] }),
          opts: opts.map((v, i) => ({ k: L[i], fig: '<span class="ctext">' + v.opt + '</span>', why: '', at: [v.kx, v.ky] })),
          answer: L[opts.indexOf(planted)], at: [planted.kx, planted.ky], say: planted.why + '.' };
      }
    }
  };
  /** within half a small square on both axes (exam mark schemes: "±½ small square") */
  function near(p, key) { return Math.abs(p[0] - key[0]) <= 0.5 + 1e-9 && Math.abs(p[1] - key[1]) <= 0.5 + 1e-9; }

  function distinct(r, makers) {
    const seen = new Set();
    return makers.map(f => { for (let t = 0; ; t++) { const it = f(r), ks = [it.stem, it.P.qx[0] + '/' + it.P.qy[0]];
      if (t > 50 || ks.every(k => !seen.has(k))) { ks.forEach(k => seen.add(k)); return it; } } });   // a new experiment for each grid where there are enough
  }

  window.COSMOS_RUNG['8.4'] = {
    id: '8.4', name: 'Plot points', topic: '8', mk: 'I', point: 'S2.6',
    rule: 'Go across to the first value, then up to the second. Mark a small, neat cross.',
    hook: 'Along the corridor, then up the stairs.',
    how: {
      q: 'Plot 2.6' + U + 'V, 0.34' + U + 'A.',
      fig: () => G.plot({ x: { big: 1, n: N, nBig: NB, label: 'Voltage (V)' }, y: { big: 0.1, n: N, nBig: NB, label: 'Current (A)' },
        guide: { kx: 13, ky: 17, bx: 10, by: 15, staged: true } }),
      says: ['Each small square across is 0.2 V, so 2.6 V is 3 small squares past 2.',
        'Each small square up is 0.02 A, so 0.34 A is 2 small squares past 0.3.',
        'Mark a small cross where the two lines meet.']
    },
    recognise: r => distinct(r, [T.which, T.which, T.which]),
    spot: r => [T.spot(r)],
    doit: r => distinct(r, [q => T.place(q), q => T.place(q), q => T.place(q, 'x'), q => T.place(q, 'y'), q => T.place(q)]),
    test: r => distinct(r, [q => T.place(q), q => T.place(q), q => T.place(q, pick(q, ['x', 'y'])), q => T.place(q), q => T.place(q),
      T.which, q => T.place(q, pick(q, ['x', 'y'])), T.spot]),
    near, parse, templates: T
  };
})();
