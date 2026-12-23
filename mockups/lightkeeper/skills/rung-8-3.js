/* Rung 8.3 Read the scale (S2 Data and graphs, topic 8 Drawing graphs, Mk I, skill spec point S2.6).
   Every question is made from a template with fresh numbers. Values are counted in whole small squares, so the
   key is exact. Read by skills.js.
   Reading a scale is done by eye, never written out as working (John, 22 Dec: "not a method I want them to write
   out"). So each item teaches on its figure (figT: the gap between labels, one small square, the count to P) and in
   one short spoken sentence (say). Students give only the reading and its unit. */
(function () {
  'use strict';
  const G = window.COSMOS_GRAPH, num = G.num, esc = G.esc;

  /* ---- quantities for a single scale: [name, unit, values one big square can take] so the ranges are real
     (three big squares are drawn, so the scale ends at three times the value) ---- */
  const QUANT = [
    ['force', 'N', [1, 2, 5, 10, 20, 50]], ['temperature', '°C', [10, 20, 50]], ['mass', 'g', [10, 20, 50, 100, 200]],
    ['distance', 'm', [1, 2, 5, 10, 20, 50, 100]], ['energy', 'J', [10, 20, 50, 100, 200, 500]], ['height', 'cm', [1, 2, 5, 10, 20]],
    ['pressure', 'kPa', [10, 20, 50]], ['frequency', 'Hz', [10, 20, 50, 100, 200, 500]], ['current', 'A', [0.1, 0.2, 0.5, 1]],
    ['voltage', 'V', [0.5, 1, 2, 5]], ['time', 's', [0.5, 1, 2, 5, 10, 20]], ['extension', 'cm', [0.5, 1, 2, 5]],
    ['speed', 'm/s', [0.5, 1, 2, 5, 10]], ['resistance', 'Ω', [1, 2, 5, 10, 20]]];
  /** every [big, n] a quantity can take; 'whole' = one small square is a whole number above 1, 'dec' = a decimal */
  function scalesFor(q, kind) {
    const out = [];
    q[2].forEach(b => [5, 10].forEach(n => { const s = Number((b / n).toPrecision(10)), w = Number.isInteger(s);
      if (kind === 'whole' ? w && s > 1 : !w) out.push([b, n]); }));
    return out;
  }

  /* graphs from real experiments: [x, y], each [name, unit, values one big square can take] so the ranges are real */
  const PAIRS = [
    [['time', 's', [1, 2, 5]], ['distance', 'm', [1, 2, 5, 10]]],
    [['time', 's', [1, 2]], ['speed', 'm/s', [0.5, 1, 2]]],
    [['voltage', 'V', [0.5, 1, 2]], ['current', 'A', [0.1, 0.2, 0.5]]],
    [['current', 'A', [0.1, 0.2, 0.5]], ['voltage', 'V', [0.5, 1, 2]]],
    [['force', 'N', [0.5, 1, 2]], ['extension', 'cm', [0.5, 1, 2]]],
    [['time', 's', [50, 100]], ['temperature', '°C', [10, 20]]],
    [['energy', 'J', [500, 1000, 2000]], ['temperature rise', '°C', [2, 5]]],
    [['length', 'cm', [10, 20]], ['resistance', 'Ω', [0.5, 1, 2]]]];
  // no mass-weight or depth-pressure: their points lie on one fixed line (W = mg, p = ρgh), so a point placed at random is impossible

  function pick(r, a) { return a[Math.floor(r() * a.length)]; }
  function rint(r, lo, hi) { return lo + Math.floor(r() * (hi - lo + 1)); }
  function lab(q) { return q[0][0].toUpperCase() + q[0].slice(1) + ' (' + q[1] + ')'; }
  function small(sc) { return Number((sc[0] / sc[1]).toPrecision(10)); }
  /** k small squares beyond the start, never on a big line */
  function kOff(r, n, nBig) { let k; do { k = rint(r, 1, nBig * n - 1); } while (k % n === 0); return k; }
  /** a quantity and a scale that suits it: [sc, q] */
  function scaleQ(r, kind) { const q = pick(r, QUANT.filter(x => scalesFor(x, kind).length)); return [pick(r, scalesFor(q, kind)), q]; }

  const fix = x => Number(x.toPrecision(10)), r3 = x => Number(x.toPrecision(3));
  /** the marks drawn on a strip to teach it: the big square P is in, its value and one small square's value */
  function teachOf(sc, u, k) {
    const b = k == null ? 0 : Math.floor(k / sc[1]), m = k == null ? 0 : k % sc[1];
    return { b, m, labels: [sc[1] + ' small squares = ' + num(sc[0]) + ' ' + u, '1 small square = ' + num(small(sc)) + ' ' + u,
      m + ' small square' + (m === 1 ? '' : 's') + ' past ' + G.lab(b * sc[0], sc[0])] };
  }
  function saySmall(sc, u) { return sc[1] + ' small squares make ' + num(sc[0]) + ' ' + u + ', so each is ' + num(sc[0]) + ' ÷ ' + sc[1] + ' = ' + num(small(sc)) + ' ' + u + '.'; }
  /** one spoken-style sentence for a reading, with brackets round the counting (John, 22 Dec) */
  function sayRead(sc, k, u, unitWord) {
    const s = small(sc), base = Math.floor(k / sc[1]) * sc[0], m = k % sc[1], v = fix(base + m * s), w = unitWord || 'small square';
    return 'Each ' + w + ' is ' + num(s) + ' ' + u + ', so P is ' + (base ? G.lab(base, sc[0]) + ' + (' + m + ' × ' + num(s) + ')' : m + ' × ' + num(s)) + ' = ' + num(v) + ' ' + u + '.';
  }
  function stripOf(sc, q, k, teach) {
    return G.strip({ big: sc[0], n: sc[1], nBig: 3, start: 0, label: lab(q), marks: k == null ? [] : [{ k, letter: 'P' }], teach }).svg;
  }

  /* ---- templates: each returns {type, stem, fig, figT, say, answer, unit} or a choice item ---- */
  const T = {
    small(r, kind) {
      const [sc, q] = scaleQ(r, kind);
      return { type: 'num', stem: 'What is one small square worth?', sc,
        fig: stripOf(sc, q), figT: stripOf(sc, q, null, teachOf(sc, q[1])), say: saySmall(sc, q[1]), answer: small(sc), unit: q[1] };
    },
    axis(r, kind) {
      const [sc, q] = scaleQ(r, kind), k = kOff(r, sc[1], 3);
      return { type: 'num', stem: 'What is the ' + q[0] + ' at P?', sc,
        fig: stripOf(sc, q, k), figT: stripOf(sc, q, k, teachOf(sc, q[1], k)), say: sayRead(sc, k, q[1]),
        answer: fix(k * small(sc)), unit: q[1] };
    },
    point(r, which, kind) {
      // n = 5 small squares to a big square on both axes, so every small square can be counted on any screen;
      // the asked axis gets a scale of the kind wanted: a whole number above 1, or a decimal, per small square
      const n = 5, ai = which === 'x' ? 0 : 1, fits = v => { const s = fix(v / n), w = Number.isInteger(s); return kind === 'whole' ? w && s > 1 : !w; };
      const pr = pick(r, PAIRS.filter(p => p[ai][2].some(fits))), qx = pr[0], qy = pr[1];
      const sx = [pick(r, ai === 0 ? qx[2].filter(fits) : qx[2]), n], sy = [pick(r, ai === 1 ? qy[2].filter(fits) : qy[2]), n];
      const ax = { big: sx[0], n, nBig: 4, label: lab(qx) }, ay = { big: sy[0], n, nBig: 4, label: lab(qy) };
      let kx, ky;   // keep P clear of the edges so it and its letter sit inside the grid
      do { kx = kOff(r, n, 4); } while (kx < 3 || kx > 4 * n - 3);
      do { ky = kOff(r, n, 4); } while (ky < 3 || ky > 4 * n - 3);
      const a = which === 'x' ? [sx, kx, qx] : [sy, ky, qy], p = { kx, ky, letter: 'P' };
      return { type: 'num', stem: 'What is the ' + a[2][0] + ' at P?', kind, sc: a[0],
        fig: G.graph({ x: ax, y: ay, p }), figT: G.graph({ x: ax, y: ay, p, teach: { axis: which, b: Math.floor(a[1] / n), m: a[1] % n } }),
        say: sayRead(a[0], a[1], a[2][1]), answer: fix(a[1] * small(a[0])), unit: a[2][1] };
    },
    scope(r) {
      const t = pick(r, [1, 2, 5, 10, 0.5, 20]);
      let p; do { p = rint(r, 8, 22); } while (p % 5 === 0);   // one wave in minor ticks: not a whole number of squares
      const tick = fix(t / 5), v = fix(p * tick);
      return { type: 'num', stem: 'One division across is ' + num(t) + ' ms. What is the time for one wave?', sc: [t, 5],
        fig: G.scope({ periodTicks: p }), figT: G.scope({ periodTicks: p, teach: p + ' small divisions' }),
        say: 'Each small division is ' + num(tick) + ' ms, so one wave is ' + p + ' × ' + num(tick) + ' = ' + num(v) + ' ms.',
        answer: v, unit: 'ms' };
    },
    /* Spot the error: a student's wrong reading of P, and three possible slips in words. The figure is the one
       they read; after answering it shows the right reading taught on it. */
    spot(r) {
      for (;;) { const it = spotOnce(r); if (it) return it; }
    },
    /* Recognise: one scale, three values. The wrong ones are real slips, picked so the right answer is equally
       often the smallest, middle or largest value. */
    which(r, want) {
      // the right answer's place among the values (smallest, middle, largest) is chosen first, so each is equally common
      if (want == null) want = Math.floor(r() * 3);
      const kind = r() < 0.5 ? 'dec' : 'whole', [sc, q] = scaleQ(r, kind), big = sc[0], n = sc[1], u = q[1];
      const sw = small(sc), on = n === 5 ? 10 : 5;
      const slips = [[big, num(big) + ' ' + u + ' is one big square, not one small square'],
        [fix(2 * big / n), 'One big square is ' + num(big) + ' ' + u + ', not ' + num(2 * big) + ' ' + u],
        [fix(big / on), 'There are ' + n + ' small squares in one big square, not ' + on],
        [fix(big / (2 * n)), 'There are ' + n + ' small squares between labels next to each other, not ' + 2 * n],
        [1, 'Each small square is ' + num(big) + ' ÷ ' + n + ' = ' + num(sw) + ' ' + u + ', not 1 ' + u]]
        .filter((v, i, a) => v[0] !== sw && a.findIndex(w => w[0] === v[0]) === i);
      const lo = shuffle(r, slips.filter(v => v[0] < sw)), hi = shuffle(r, slips.filter(v => v[0] > sw));
      if (lo.length < want || hi.length < 2 - want) return T.which(r, want);
      const rank = want;
      const vals = lo.slice(0, rank).concat([[sw, saySmall(sc, u)]], hi.slice(0, 2 - rank));
      shuffle(r, vals);
      const key = 'ABC'[vals.findIndex(v => v[0] === sw)];
      return { type: 'choice', stem: 'What is one small square worth?', sc,
        fig: stripOf(sc, q), figT: stripOf(sc, q, null, teachOf(sc, u)),
        opts: vals.map((v, i) => ({ k: 'ABC'[i], fig: '<span class="cval">' + esc(num(v[0]) + ' ' + u) + '</span>', why: v[1] })),
        answer: key, rank, value: sw, unit: u };
    }
  };
  /** one item from each maker, redrawn until no two share any key (the same scale or the same answer would give the next one away) */
  function distinct(r, makers, keys) {
    const seen = new Set();
    return makers.map(f => { for (let t = 0; ; t++) { const it = f(r), ks = keys(it); if (t > 50 || ks.every(k => !seen.has(k))) { ks.forEach(k => seen.add(k)); return it; } } });
  }
  function shuffle(r, a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  /* Spot the error. The wrong reading comes from a slip students really make and can be seen on the graph (examiners
     report misread scales: a small square taken at the wrong value, a miscount, a wrong starting label). The three
     choices are one of each kind, short and clearly different, and only the planted one explains the reading. */
  function spotOnce(r) {
    const kind = r() < 0.5 ? 'dec' : 'whole', [sc, q] = scaleQ(r, kind), u = q[1], n = sc[1], big = sc[0], U = '\u00a0' + u;
    const k = (1 + Math.floor(r() * 2)) * n + 2 + Math.floor(r() * (n - 3));   // P in the second or third big square, 2 or more small squares past its label
    const base = Math.floor(k / n) * big, m = k % n, s = small(sc), right = fix(base + m * s), B = x => G.lab(x, big);
    const sv = s !== 1 && r() < 0.6 ? 1 : fix(big / (n === 5 ? 10 : 5));   // each small square taken as 1, or as if there were 10 (or 5) in a big square
    const dm = r() < 0.5 ? -1 : 1, from = base - big, sum = (b0, c, e) => (b0 ? B(b0) + ' + (' + c + ' × ' + num(e) + ')' : c + ' × ' + num(e));
    const tail = ' = ' + num(right) + U + '.';
    const kinds = [   // [the student's reading, the choice, what went wrong in one sentence with the right reading]
      [fix(base + m * sv), 'Took each small square as ' + num(sv) + U, 'Each small square is ' + num(s) + U + ', not ' + num(sv) + U + ', so P is ' + sum(base, m, s) + tail],
      [fix(base + (m + dm) * s), 'Counted one small square too ' + (dm > 0 ? 'many' : 'few'), 'From ' + B(base) + ' to P is ' + m + ' small squares, not ' + (m + dm) + ', so P is ' + sum(base, m, s) + tail],
      [fix(from + m * s), 'Counted on from ' + B(from) + ', not ' + B(base), 'Count on from ' + B(base) + ', not from ' + B(from) + ', so P is ' + sum(base, m, s) + tail]];
    const vals = kinds.map(v => v[0]);
    if (vals.some(v => Math.abs(v - right) < 1e-9 || v < 0 || v > 3 * big) || new Set(vals).size < 3) return null;
    const planted = kinds[Math.floor(r() * 3)], opts = shuffle(r, kinds.slice());
    return { type: 'choice', spot: true, stem: 'A student read P as ' + num(planted[0]) + ' ' + u + '. What went wrong?', sc,
      fig: stripOf(sc, q, k), figT: stripOf(sc, q, k, teachOf(sc, u, k)), say: planted[2],
      opts: opts.map((v, i) => ({ k: 'ABC'[i], fig: '<span class="ctext">' + esc(v[1]) + '</span>', why: '', v: v[0] })),
      answer: 'ABC'[opts.indexOf(planted)], got: planted[0], right, unit: u };
  }

  window.COSMOS_RUNG = window.COSMOS_RUNG || {};
  window.COSMOS_RUNG['8.3'] = {
    id: '8.3', name: 'Read the scale', topic: '8', mk: 'I', point: 'S2.6',
    rule: 'To find one small square, divide one big square by the number of small squares in it.',
    hook: 'Count the gaps, not the lines.',
    how: {
      q: 'What is the current at P?',
      fig: () => G.strip({ big: 0.5, n: 10, nBig: 3, start: 0, label: 'Current (A)', marks: [{ k: 16, letter: 'P' }], teach: teachOf([0.5, 10], 'A', 16) }).svg,
      say: sayRead([0.5, 10], 16, 'A'),
      says: ['From 0.5 to 1.0 is one big square: 10 small squares, worth 0.5 A.', 'So each small square is 0.5 ÷ 10 = 0.05 A.',
        'P is 6 small squares past 0.5, so 0.5 + (6 × 0.05) = 0.8 A.']
    },
    recognise: r => distinct(r, shuffle(r, [0, 1, 2]).map(w => q => T.which(q, w)), it => ['scale ' + it.sc.join('/'), 'value ' + it.value]),
    spot: r => [T.spot(r)],
    doit: r => [T.small(r, 'whole'), T.small(r, 'dec'), T.axis(r, 'dec'), T.point(r, 'y', 'whole'), T.scope(r)],
    test: r => distinct(r, [r => T.small(r, 'whole'), r => T.small(r, 'dec'), r => T.axis(r, 'whole'), r => T.axis(r, 'dec'),
      r => T.point(r, 'x', 'whole'), r => T.point(r, 'y', 'dec'), T.scope, T.spot], it => [it.stem + ' ' + it.answer]),
    templates: T, pairs: PAIRS
  };
})();
