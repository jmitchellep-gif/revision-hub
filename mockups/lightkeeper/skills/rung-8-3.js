/* Rung 8.3 Read the scale (S2 Data and graphs, topic 8 Drawing graphs, Mk I, skill spec point S2.6).
   Every question is made from a template with fresh numbers. Values are counted in whole small squares, so the
   key is exact. Read by skills.js. */
(function () {
  'use strict';
  const G = window.COSMOS_GRAPH, num = G.num, esc = G.esc;

  /* ---- scales seen on exam graph paper: one big square, and small squares in it ---- */
  const WHOLE = [[10, 5], [20, 5], [50, 5], [20, 10], [50, 10], [100, 10], [200, 10], [500, 10]];
  const DEC = [[1, 10], [2, 10], [5, 10], [0.5, 10], [0.2, 10], [1, 5], [2, 5], [0.5, 5]];
  /* quantities that suit each size of scale: [name, unit] */
  const Q_WHOLE = [['force', 'N'], ['temperature', '°C'], ['mass', 'g'], ['distance', 'm'], ['energy', 'J'], ['height', 'cm'], ['pressure', 'kPa'], ['frequency', 'Hz']];
  const Q_DEC = [['current', 'A'], ['voltage', 'V'], ['time', 's'], ['extension', 'cm'], ['speed', 'm/s'], ['length', 'm'], ['weight', 'N'], ['resistance', 'Ω']];

  function pick(r, a) { return a[Math.floor(r() * a.length)]; }
  function rint(r, lo, hi) { return lo + Math.floor(r() * (hi - lo + 1)); }
  function lab(q) { return q[0][0].toUpperCase() + q[0].slice(1) + ' in ' + q[1]; }
  function small(sc) { return Number((sc[0] / sc[1]).toPrecision(10)); }
  /** k small squares beyond the start, never on a big line */
  function kOff(r, n, nBig) { let k; do { k = rint(r, 1, nBig * n - 1); } while (k % n === 0); return k; }
  function scaleOf(r, kind) { return kind === 'dec' ? pick(r, DEC) : pick(r, WHOLE); }
  function quantOf(r, kind) { return kind === 'dec' ? pick(r, Q_DEC) : pick(r, Q_WHOLE); }

  /* worked method lines: [left, right] aligned on = (a single string is a full-width line) */
  function stepsSmall(sc, u) {
    return [['one big square', num(sc[0]) + ' − 0 = ' + num(sc[0]) + ' ' + u],
      ['small squares in one big square', String(sc[1])],
      ['one small square', num(sc[0]) + ' ÷ ' + sc[1] + ' = ' + num(small(sc)) + ' ' + u]];
  }
  function stepsRead(sc, k, u, what) {
    const s = small(sc), base = Math.floor(k / sc[1]) * sc[0], m = k % sc[1];
    return stepsSmall(sc, u).concat([
      what + ' is ' + m + ' small square' + (m === 1 ? '' : 's') + ' past the ' + num(base) + ' line',
      [what, num(base) + ' + ' + m + ' × ' + num(s) + ' = ' + num(base + m * s) + ' ' + u]]);
  }

  /* ---- templates: each returns {type, stem, fig, answer, unit, steps} or a choice item ---- */
  const T = {
    small(r, kind) {
      const sc = scaleOf(r, kind), q = quantOf(r, kind);
      return { type: 'num', stem: 'What is one small square worth on this ' + q[0] + ' scale?',
        fig: G.strip({ big: sc[0], n: sc[1], nBig: 4, start: 0, label: lab(q) }).svg + '<p class="axl">' + esc(lab(q)) + '</p>',
        answer: small(sc), unit: q[1], steps: stepsSmall(sc, q[1]) };
    },
    axis(r, kind) {
      const sc = scaleOf(r, kind), q = quantOf(r, kind), k = kOff(r, sc[1], 4);
      return { type: 'num', stem: 'What ' + q[0] + ' does arrow P point to?',
        fig: G.strip({ big: sc[0], n: sc[1], nBig: 4, start: 0, label: lab(q), marks: [{ k, letter: 'P' }] }).svg + '<p class="axl">' + esc(lab(q)) + '</p>',
        answer: Number((k * small(sc)).toPrecision(10)), unit: q[1], steps: stepsRead(sc, k, q[1], 'P') };
    },
    point(r, which, kind) {
      const kx0 = r() < 0.5 ? 'dec' : 'whole', ky0 = kind === 'dec' ? 'dec' : (r() < 0.5 ? 'dec' : 'whole');
      const sx = scaleOf(r, kx0), sy = scaleOf(r, ky0), qx = quantOf(r, kx0);
      let qy; do { qy = quantOf(r, ky0); } while (qy[0] === qx[0]);
      const ax = { big: sx[0], n: sx[1], nBig: 6, label: lab(qx) }, ay = { big: sy[0], n: sy[1], nBig: 5, label: lab(qy) };
      const kx = kOff(r, sx[1], 6), ky = kOff(r, sy[1], 5);
      const a = which === 'x' ? [sx, kx, qx] : [sy, ky, qy];
      return { type: 'num', stem: 'What is the ' + a[2][0] + ' at point P?',
        fig: G.graph({ x: ax, y: ay, p: { kx, ky, letter: 'P' } }),
        answer: Number((a[1] * small(a[0])).toPrecision(10)), unit: a[2][1], steps: stepsRead(a[0], a[1], a[2][1], a[2][0]) };
    },
    scope(r) {
      const t = pick(r, [1, 2, 5, 10, 0.5, 20]);
      let p; do { p = rint(r, 8, 22); } while (p % 5 === 0);   // one wave in minor ticks: not a whole number of squares
      const tick = Number((t / 5).toPrecision(10));
      return { type: 'num', stem: 'This is an oscilloscope trace. Each horizontal square is ' + num(t) + ' ms. How long does one complete wave take?',
        fig: G.scope({ periodTicks: p }), answer: Number((p * tick).toPrecision(10)), unit: 'ms',
        steps: [['one small division', num(t) + ' ÷ 5 = ' + num(tick) + ' ms'],
          'one complete wave is ' + Math.floor(p / 5) + ' squares and ' + (p % 5) + ' small division' + (p % 5 === 1 ? '' : 's') + ', so ' + p + ' small divisions',
          ['time', p + ' × ' + num(tick) + ' = ' + num(p * tick) + ' ms']] };
    },
    /* Spot the error: a student's reading with one mistake. Later lines wrong only because of it are marked as carried. */
    spot(r) {
      const kind = r() < 0.5 ? 'dec' : 'whole', sc = scaleOf(r, kind), q = quantOf(r, kind), u = q[1];
      const err = pick(r, ['lines', 'base', 'label']), n = sc[1], big = sc[0];
      let k = kOff(r, n, 4); if (err === 'base' || err === 'label') while (k < n) k = kOff(r, n, 4);
      const base = Math.floor(k / n) * big, m = k % n, s = small(sc), right = Number((base + m * s).toPrecision(10));
      const r3 = x => num(Number(x.toPrecision(3)));
      let L, bad, why, carry = [];
      if (err === 'lines') {
        const s2 = big / (n + 1);
        L = [['one big square', num(big) + ' − 0 = ' + num(big) + ' ' + u], ['small squares in one big square', String(n + 1)],
          ['one small square', num(big) + ' ÷ ' + (n + 1) + ' = ' + r3(s2) + ' ' + u], ['P', num(base) + ' + ' + m + ' × ' + r3(s2) + ' = ' + r3(base + m * s2) + ' ' + u]];
        bad = 2; carry = [3, 4]; why = 'There are ' + (n + 1) + ' lines across one big square but only ' + n + ' gaps. Count the small squares (the gaps), not the lines.';
      } else if (err === 'base') {
        L = [['one big square', num(big) + ' − 0 = ' + num(big) + ' ' + u], ['small squares in one big square', String(n)],
          ['one small square', num(big) + ' ÷ ' + n + ' = ' + num(s) + ' ' + u], ['P', m + ' × ' + num(s) + ' = ' + num(m * s) + ' ' + u]];
        bad = 4; why = 'P is ' + m + ' small squares past the ' + num(base) + ' line, not past 0. Start from the labelled line just below P.';
      } else {
        const a = base, b = Number((base + big).toPrecision(10));
        L = [['one big square', num(b) + ' ' + u], ['small squares in one big square', String(n)],
          ['one small square', num(b) + ' ÷ ' + n + ' = ' + r3(b / n) + ' ' + u], ['P', num(a) + ' + ' + m + ' × ' + r3(b / n) + ' = ' + r3(a + m * b / n) + ' ' + u]];
        bad = 1; carry = [3, 4]; why = 'One big square is the difference between two labelled lines next to each other: ' + num(b) + ' − ' + num(a) + ' = ' + num(big) + ' ' + u + ', not ' + num(b) + ' ' + u + '.';
      }
      return { type: 'spot', stem: 'A student read the ' + q[0] + ' at arrow P. In which line was the error made?',
        fig: G.strip({ big, n, nBig: 4, start: 0, label: lab(q), marks: [{ k, letter: 'P' }] }).svg + '<p class="axl">' + esc(lab(q)) + '</p>',
        lines: L, bad, carried: L.map((_, i) => carry.indexOf(i + 1) >= 0), why, answer: bad, steps: stepsRead(sc, k, u, 'P'), right, unit: u };
    },
    /* Recognise: which of three scales has a given small square? */
    which(r) {
      const pool = WHOLE.concat(DEC), want = pick(r, pool), sw = small(want), opts = [want];
      while (opts.length < 3) {
        const c = pick(r, pool);
        if (opts.every(o => small(o) !== small(c) && o[0] !== c[0] && !(o[1] === c[1] && o[0] === c[0]))) opts.push(c);
      }
      for (let i = opts.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [opts[i], opts[j]] = [opts[j], opts[i]]; }
      const key = 'ABC'[opts.indexOf(want)];
      return { type: 'choice', stem: 'On which scale is one small square worth ' + num(sw) + '?',
        opts: opts.map((o, i) => ({ k: 'ABC'[i], fig: G.strip({ big: o[0], n: o[1], nBig: 2, h: 1, start: 0, label: 'Scale ' + 'ABC'[i] }).svg,
          why: 'One small square on scale ' + 'ABC'[i] + ' is ' + num(o[0]) + ' ÷ ' + o[1] + ' = ' + num(small(o)) + '.' })),
        answer: key, steps: stepsSmall(want, '').map(l => Array.isArray(l) ? [l[0], l[1].replace(/ $/, '')] : l) };
    }
  };

  window.COSMOS_RUNG = window.COSMOS_RUNG || {};
  window.COSMOS_RUNG['8.3'] = {
    id: '8.3', name: 'Read the scale', topic: '8', mk: 'I', point: 'S2.6',
    rule: 'One small square is worth the value of one big square divided by the number of small squares in it.',
    hook: 'Count the gaps, not the lines.',
    how: {
      q: 'What is the current at P?',
      fig: () => G.strip({ big: 0.5, n: 10, nBig: 3, start: 0, label: 'Current in A', marks: [{ k: 16, letter: 'P' }] }).svg + '<p class="axl">Current in A</p>',
      steps: ['Take two labelled lines next to each other: 0.5 and 1.0',
        ['one big square', '1.0 − 0.5 = 0.5 A'],
        'Count the gaps (small squares) between them, not the lines: 10',
        ['one small square', '0.5 ÷ 10 = 0.05 A'],
        'P is 6 small squares past the 0.5 line',
        ['current', '0.5 + 6 × 0.05 = 0.80 A']]
    },
    recognise: r => [T.which(r), T.which(r), T.which(r)],
    spot: r => [T.spot(r)],
    doit: r => [T.small(r, 'whole'), T.small(r, 'dec'), T.axis(r, 'dec'), T.point(r, 'y', 'whole'), T.scope(r)],
    test: r => [T.small(r, 'whole'), T.small(r, 'dec'), T.axis(r, 'whole'), T.axis(r, 'dec'), T.point(r, 'x', 'whole'), T.point(r, 'y', 'dec'), T.scope(r), T.spot(r)],
    templates: T
  };
})();
