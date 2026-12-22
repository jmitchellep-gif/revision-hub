/* Rung 8.3 Read the scale (S2 Data and graphs, topic 8 Drawing graphs, Mk I, skill spec point S2.6).
   Every question is made from a template with fresh numbers. Values are counted in whole small squares, so the
   key is exact. Read by skills.js. */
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

  /* worked method lines: [left, right] aligned on = (a single string is a full-width line) */
  function stepsSmall(sc, u) {
    return [['one big square', G.lab(sc[0], sc[0]) + ' − ' + G.lab(0, sc[0]) + ' = ' + num(sc[0]) + ' ' + u],
      ['small squares', String(sc[1])],
      ['one small square', num(sc[0]) + ' ÷ ' + sc[1] + ' = ' + num(small(sc)) + ' ' + u]];
  }
  function stepsRead(sc, k, u, what) {
    const s = small(sc), base = Math.floor(k / sc[1]) * sc[0], m = k % sc[1];
    return stepsSmall(sc, u).concat([
      [what, G.lab(base, sc[0]) + ' + ' + m + ' × ' + num(s) + ' = ' + num(Number((base + m * s).toPrecision(10))) + ' ' + u]]);
  }

  /* ---- templates: each returns {type, stem, fig, answer, unit, steps} or a choice item ---- */
  const T = {
    small(r, kind) {
      const [sc, q] = scaleQ(r, kind);
      return { type: 'num', stem: 'What is one small square worth?',
        fig: G.strip({ big: sc[0], n: sc[1], nBig: 3, start: 0, label: lab(q) }).svg,
        answer: small(sc), unit: q[1], steps: stepsSmall(sc, q[1]) };
    },
    axis(r, kind) {
      const [sc, q] = scaleQ(r, kind), k = kOff(r, sc[1], 3);
      return { type: 'num', stem: 'What is the ' + q[0] + ' at P?',
        fig: G.strip({ big: sc[0], n: sc[1], nBig: 3, start: 0, label: lab(q), marks: [{ k, letter: 'P' }] }).svg,
        answer: Number((k * small(sc)).toPrecision(10)), unit: q[1], steps: stepsRead(sc, k, q[1], 'P') };
    },
    point(r, which, kind) {
      // n = 5 small squares to a big square on both axes, so every small square can be counted on any screen
      const pr = pick(r, PAIRS), n = 5, qx = pr[0], qy = pr[1];
      const sx = [pick(r, qx[2]), n], sy = [pick(r, qy[2]), n];
      const ax = { big: sx[0], n, nBig: 4, label: lab(qx) }, ay = { big: sy[0], n, nBig: 4, label: lab(qy) };
      let kx, ky;   // keep P clear of the edges so it and its letter sit inside the grid
      do { kx = kOff(r, n, 4); } while (kx < 3 || kx > 4 * n - 3);
      do { ky = kOff(r, n, 4); } while (ky < 3 || ky > 4 * n - 3);
      const a = which === 'x' ? [sx, kx, qx] : [sy, ky, qy];
      return { type: 'num', stem: 'What is the ' + a[2][0] + ' at P?', kind,
        fig: G.graph({ x: ax, y: ay, p: { kx, ky, letter: 'P' } }),
        answer: Number((a[1] * small(a[0])).toPrecision(10)), unit: a[2][1], steps: stepsRead(a[0], a[1], a[2][1], 'P') };
    },
    scope(r) {
      const t = pick(r, [1, 2, 5, 10, 0.5, 20]);
      let p; do { p = rint(r, 8, 22); } while (p % 5 === 0);   // one wave in minor ticks: not a whole number of squares
      const tick = Number((t / 5).toPrecision(10));
      return { type: 'num', stem: 'Each division across = ' + num(t) + ' ms. What is the time for one wave?',
        fig: G.scope({ periodTicks: p }), answer: Number((p * tick).toPrecision(10)), unit: 'ms',
        steps: [['one small division', num(t) + ' ÷ 5 = ' + num(tick) + ' ms'],
          ['small divisions', Math.floor(p / 5) + ' × 5 + ' + (p % 5) + ' = ' + p],
          ['time for one wave', p + ' × ' + num(tick) + ' = ' + num(Number((p * tick).toPrecision(10))) + ' ms']] };
    },
    /* Spot the error: a student's reading with one mistake. Later lines wrong only because of it are marked as carried.
       Each line is worked from the line before as shown, so every sum on the page is true apart from the mistake. */
    spot(r) {
      for (;;) { const it = spotOnce(r); if (it) return it; }
    },
    /* Recognise: one scale, three values. The wrong ones are real slips, picked so the right answer is equally
       often the smallest, middle or largest value. */
    which(r) {
      const kind = r() < 0.5 ? 'dec' : 'whole', [sc, q] = scaleQ(r, kind), big = sc[0], n = sc[1], u = q[1];
      const fix = x => Number(x.toPrecision(10)), sw = small(sc), on = n === 5 ? 10 : 5;
      const slips = [[big, num(big) + ' ' + u + ' is one big square, not one small square'],
        [fix(2 * big / n), 'One big square is ' + num(big) + ' ' + u + ', not ' + num(2 * big) + ' ' + u],
        [fix(big / on), 'There are ' + n + ' small squares in one big square, not ' + on],
        [fix(big / (2 * n)), 'There are ' + n + ' small squares between labels next to each other, not ' + 2 * n],
        [fix(big / (n * n)), 'Count the small squares along the axis: ' + n + ', not ' + n + ' × ' + n]]
        .filter((v, i, a) => v[0] !== sw && a.findIndex(w => w[0] === v[0]) === i);
      const lo = shuffle(r, slips.filter(v => v[0] < sw)), hi = shuffle(r, slips.filter(v => v[0] > sw));
      const rank = pick(r, [0, 1, 2].filter(k => lo.length >= k && hi.length >= 2 - k));
      const vals = lo.slice(0, rank).concat([[sw, num(big) + ' ÷ ' + n + ' = ' + num(sw) + ' ' + u]], hi.slice(0, 2 - rank)).sort((x, y) => x[0] - y[0]);
      shuffle(r, vals);
      const key = 'ABC'[vals.findIndex(v => v[0] === sw)];
      return { type: 'choice', stem: 'What is one small square worth?',
        fig: G.strip({ big, n, nBig: 3, start: 0, label: lab(q) }).svg,
        opts: vals.map((v, i) => ({ k: 'ABC'[i], fig: '<span class="cval">' + esc(num(v[0]) + ' ' + u) + '</span>', why: v[1] })),
        answer: key, rank, steps: stepsSmall(sc, u) };
    }
  };
  function shuffle(r, a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  function spotOnce(r) {
    const kind = r() < 0.5 ? 'dec' : 'whole', [sc, q] = scaleQ(r, kind), u = q[1];
    const err = pick(r, ['lines', 'base', 'label']), n = sc[1], big = sc[0];
    let k = kOff(r, n, 3); if (err === 'base' || err === 'label') while (k < n) k = kOff(r, n, 3);
    const fix = x => Number(x.toPrecision(10)), r3 = x => Number(x.toPrecision(3));
    const base = Math.floor(k / n) * big, m = k % n, s = small(sc), right = fix(base + m * s);
    const sum = (a, s1) => { const v = r3(fix(a + m * s1)); return [num(a) + ' + ' + m + ' × ' + num(s1) + ' = ' + num(v) + ' ' + u, v]; };
    let L, bad, why, carry = [], got;
    if (err === 'lines') {
      const s2 = r3(big / (n + 1)), p = sum(base, s2); got = p[1];
      L = [['one big square', num(big) + ' − 0 = ' + num(big) + ' ' + u], ['small squares', String(n + 1)],
        ['one small square', num(big) + ' ÷ ' + (n + 1) + ' = ' + num(s2) + ' ' + u], ['P', p[0]]];
      bad = 2; carry = [3, 4]; why = 'Count the gaps, not the lines: ' + n + ' small squares, not ' + (n + 1) + '.';
    } else if (err === 'base') {
      got = fix(m * s);
      L = [['one big square', num(big) + ' − 0 = ' + num(big) + ' ' + u], ['small squares', String(n)],
        ['one small square', num(big) + ' ÷ ' + n + ' = ' + num(s) + ' ' + u], ['P', m + ' × ' + num(s) + ' = ' + num(got) + ' ' + u]];
      bad = 4; why = 'Start from ' + num(base) + ' ' + u + ', not 0.';
    } else {
      const a = base, b = fix(base + big), s2 = r3(b / n), p = sum(a, s2); got = p[1];
      L = [['one big square', num(b) + ' − 0 = ' + num(b) + ' ' + u], ['small squares', String(n)],
        ['one small square', num(b) + ' ÷ ' + n + ' = ' + num(s2) + ' ' + u], ['P', p[0]]];
      bad = 1; carry = [3, 4]; why = 'Use two labels next to each other: ' + num(b) + ' − ' + num(a) + ' = ' + num(big) + ' ' + u + '.';
    }
    if (Math.abs(got - right) <= Math.abs(right) * 0.005) return null;   // the slip must change the answer
    return { type: 'spot', stem: 'In which line is the first error?',
      fig: G.strip({ big, n, nBig: 3, start: 0, label: lab(q), marks: [{ k, letter: 'P' }] }).svg,
      lines: L, bad, carried: L.map((_, i) => carry.indexOf(i + 1) >= 0), why, answer: bad, steps: stepsRead(sc, k, u, 'P'), right, got, unit: u };
  }

  window.COSMOS_RUNG = window.COSMOS_RUNG || {};
  window.COSMOS_RUNG['8.3'] = {
    id: '8.3', name: 'Read the scale', topic: '8', mk: 'I', point: 'S2.6',
    rule: 'One small square = one big square ÷ number of small squares',
    hook: 'Count the gaps, not the lines.',
    how: {
      q: 'What is the current at P?',
      fig: () => G.strip({ big: 0.5, n: 10, nBig: 3, start: 0, label: 'Current (A)', marks: [{ k: 16, letter: 'P' }] }).svg,
      steps: [['one big square', '1.0 − 0.5 = 0.5 A'], ['small squares', '10'], ['one small square', '0.5 ÷ 10 = 0.05 A'], ['P', '0.5 + 6 × 0.05 = 0.8 A']]
    },
    recognise: r => [T.which(r), T.which(r), T.which(r)],
    spot: r => [T.spot(r)],
    doit: r => [T.small(r, 'whole'), T.small(r, 'dec'), T.axis(r, 'dec'), T.point(r, 'y', 'whole'), T.scope(r)],
    test: r => [T.small(r, 'whole'), T.small(r, 'dec'), T.axis(r, 'whole'), T.axis(r, 'dec'), T.point(r, 'x', 'whole'), T.point(r, 'y', 'dec'), T.scope(r), T.spot(r)],
    templates: T
  };
})();
