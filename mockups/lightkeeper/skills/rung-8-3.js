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

  const PAIRS = [
    [['time', 's', 'dec'], ['distance', 'm', 'whole']], [['time', 's', 'whole'], ['speed', 'm/s', 'dec']],
    [['voltage', 'V', 'dec'], ['current', 'A', 'dec']], [['current', 'A', 'dec'], ['voltage', 'V', 'dec']],
    [['force', 'N', 'dec'], ['extension', 'cm', 'dec']], [['force', 'N', 'whole'], ['extension', 'mm', 'whole']],
    [['time', 's', 'whole'], ['temperature', '°C', 'whole']], [['energy', 'J', 'whole'], ['temperature rise', '°C', 'dec']],
    [['length', 'cm', 'whole'], ['resistance', 'Ω', 'dec']], [['mass', 'kg', 'dec'], ['weight', 'N', 'dec']],
    [['temperature', '°C', 'whole'], ['pressure', 'kPa', 'whole']], [['depth', 'm', 'dec'], ['pressure', 'kPa', 'whole']]];

  function pick(r, a) { return a[Math.floor(r() * a.length)]; }
  function rint(r, lo, hi) { return lo + Math.floor(r() * (hi - lo + 1)); }
  function lab(q) { return q[0][0].toUpperCase() + q[0].slice(1) + ' (' + q[1] + ')'; }
  function small(sc) { return Number((sc[0] / sc[1]).toPrecision(10)); }
  /** k small squares beyond the start, never on a big line */
  function kOff(r, n, nBig) { let k; do { k = rint(r, 1, nBig * n - 1); } while (k % n === 0); return k; }
  function scaleOf(r, kind) { return kind === 'dec' ? pick(r, DEC) : pick(r, WHOLE); }
  function quantOf(r, kind) { return kind === 'dec' ? pick(r, Q_DEC) : pick(r, Q_WHOLE); }

  /* worked method lines: [left, right] aligned on = (a single string is a full-width line) */
  function stepsSmall(sc, u) {
    return [['one big square', num(sc[0]) + ' − 0 = ' + num(sc[0]) + ' ' + u],
      ['small squares', String(sc[1])],
      ['one small square', num(sc[0]) + ' ÷ ' + sc[1] + ' = ' + num(small(sc)) + ' ' + u]];
  }
  function stepsRead(sc, k, u, what) {
    const s = small(sc), base = Math.floor(k / sc[1]) * sc[0], m = k % sc[1];
    return stepsSmall(sc, u).concat([
      [what, num(base) + ' + ' + m + ' × ' + num(s) + ' = ' + num(base + m * s) + ' ' + u]]);
  }

  /* ---- templates: each returns {type, stem, fig, answer, unit, steps} or a choice item ---- */
  const T = {
    small(r, kind) {
      const sc = scaleOf(r, kind), q = quantOf(r, kind);
      return { type: 'num', stem: 'What is one small square worth?',
        fig: G.strip({ big: sc[0], n: sc[1], nBig: 4, start: 0, label: lab(q) }).svg,
        answer: small(sc), unit: q[1], steps: stepsSmall(sc, q[1]) };
    },
    axis(r, kind) {
      const sc = scaleOf(r, kind), q = quantOf(r, kind), k = kOff(r, sc[1], 4);
      return { type: 'num', stem: 'What is the ' + q[0] + ' at P?',
        fig: G.strip({ big: sc[0], n: sc[1], nBig: 4, start: 0, label: lab(q), marks: [{ k, letter: 'P' }] }).svg,
        answer: Number((k * small(sc)).toPrecision(10)), unit: q[1], steps: stepsRead(sc, k, q[1], 'P') };
    },
    point(r, which, kind) {
      // pairs plotted against each other in real experiments, with the size of scale each suits: [x, y]
      const pairs = PAIRS.filter(p => !kind || p[which === 'x' ? 0 : 1][2] === kind), pr = pick(r, pairs);
      const qx = pr[0], qy = pr[1], n = r() < 0.7 ? 10 : 5;   // exam paper: same small squares both ways, usually 10
      const sx = pick(r, (qx[2] === 'dec' ? DEC : WHOLE).filter(c => c[1] === n)), sy = pick(r, (qy[2] === 'dec' ? DEC : WHOLE).filter(c => c[1] === n));
      const ax = { big: sx[0], n: sx[1], nBig: 6, label: lab(qx) }, ay = { big: sy[0], n: sy[1], nBig: 5, label: lab(qy) };
      let kx, ky;   // keep P clear of the edges so it and its letter sit inside the grid
      do { kx = kOff(r, sx[1], 6); } while (kx < sx[1] / 2 || kx > 5.5 * sx[1]);
      do { ky = kOff(r, sy[1], 5); } while (ky < sy[1] / 2 || ky > 4.5 * sy[1]);
      const a = which === 'x' ? [sx, kx, qx] : [sy, ky, qy];
      return { type: 'num', stem: 'What is the ' + a[2][0] + ' at P?',
        fig: G.graph({ x: ax, y: ay, p: { kx, ky, letter: 'P' } }),
        answer: Number((a[1] * small(a[0])).toPrecision(10)), unit: a[2][1], steps: stepsRead(a[0], a[1], a[2][1], a[2][0]) };
    },
    scope(r) {
      const t = pick(r, [1, 2, 5, 10, 0.5, 20]);
      let p; do { p = rint(r, 8, 22); } while (p % 5 === 0);   // one wave in minor ticks: not a whole number of squares
      const tick = Number((t / 5).toPrecision(10));
      return { type: 'num', stem: 'One square across = ' + num(t) + ' ms. What is the time for one wave?',
        fig: G.scope({ periodTicks: p }), answer: Number((p * tick).toPrecision(10)), unit: 'ms',
        steps: [['one small division', num(t) + ' ÷ 5 = ' + num(tick) + ' ms'],
          ['small divisions in one wave', Math.floor(p / 5) + ' × 5 + ' + (p % 5) + ' = ' + p],
          ['time for one wave', p + ' × ' + num(tick) + ' = ' + num(Number((p * tick).toPrecision(10))) + ' ms']] };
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
        L = [['one big square', num(big) + ' − 0 = ' + num(big) + ' ' + u], ['small squares', String(n + 1)],
          ['one small square', num(big) + ' ÷ ' + (n + 1) + ' = ' + r3(s2) + ' ' + u], ['P', num(base) + ' + ' + m + ' × ' + r3(s2) + ' = ' + r3(base + m * s2) + ' ' + u]];
        bad = 2; carry = [3, 4]; why = 'Count the gaps, not the lines: ' + n + ', not ' + (n + 1) + '.';
      } else if (err === 'base') {
        L = [['one big square', num(big) + ' − 0 = ' + num(big) + ' ' + u], ['small squares', String(n)],
          ['one small square', num(big) + ' ÷ ' + n + ' = ' + num(s) + ' ' + u], ['P', m + ' × ' + num(s) + ' = ' + num(m * s) + ' ' + u]];
        bad = 4; why = 'Start from ' + num(base) + ', not 0.';
      } else {
        const a = base, b = Number((base + big).toPrecision(10));
        L = [['one big square', num(b) + ' − 0 = ' + num(b) + ' ' + u], ['small squares', String(n)],
          ['one small square', num(b) + ' ÷ ' + n + ' = ' + r3(b / n) + ' ' + u], ['P', num(a) + ' + ' + m + ' × ' + r3(b / n) + ' = ' + r3(a + m * b / n) + ' ' + u]];
        bad = 1; carry = [3, 4]; why = 'Use two labels next to each other: ' + num(b) + ' − ' + num(a) + ' = ' + num(big) + ' ' + u + '.';
      }
      return { type: 'spot', stem: 'Which line has the error?',
        fig: G.strip({ big, n, nBig: 4, start: 0, label: lab(q), marks: [{ k, letter: 'P' }] }).svg,
        lines: L, bad, carried: L.map((_, i) => carry.indexOf(i + 1) >= 0), why, answer: bad, steps: stepsRead(sc, k, u, 'P'), right, unit: u };
    },
    /* Recognise: one scale, three values. The wrong ones are real slips: taking the label as the small square,
       and dividing by the wrong number of small squares (5 for 10, or 10 for 5). */
    which(r) {
      const kind = r() < 0.5 ? 'dec' : 'whole', sc = scaleOf(r, kind), q = quantOf(r, kind), big = sc[0], n = sc[1], u = q[1];
      const fix = x => Number(x.toPrecision(10));
      const vals = [[small(sc), num(big) + ' ÷ ' + n + ' = ' + num(small(sc))], [big, num(big) + ' is one big square'],
        [fix(big / (n === 5 ? 10 : 5)), num(big) + ' ÷ ' + (n === 5 ? 10 : 5) + ': there are ' + n + ' small squares, not ' + (n === 5 ? 10 : 5)]];
      for (let i = vals.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [vals[i], vals[j]] = [vals[j], vals[i]]; }
      const key = 'ABC'[vals.findIndex(v => v[0] === small(sc))];
      return { type: 'choice', stem: 'What is one small square worth?',
        fig: G.strip({ big, n, nBig: 4, start: 0, label: lab(q) }).svg,
        opts: vals.map((v, i) => ({ k: 'ABC'[i], fig: '<span class="cval">' + esc(num(v[0]) + ' ' + u) + '</span>', why: v[1] })),
        answer: key, steps: stepsSmall(sc, u) };
    }
  };

  window.COSMOS_RUNG = window.COSMOS_RUNG || {};
  window.COSMOS_RUNG['8.3'] = {
    id: '8.3', name: 'Read the scale', topic: '8', mk: 'I', point: 'S2.6',
    rule: 'One small square = one big square ÷ number of small squares',
    hook: 'Count the gaps, not the lines.',
    how: {
      q: 'What is the current at P?',
      fig: () => G.strip({ big: 0.5, n: 10, nBig: 4, start: 0, label: 'Current (A)', marks: [{ k: 16, letter: 'P' }] }).svg,
      steps: [['one big square', '1.0 − 0.5 = 0.5 A'],
        ['small squares', '10'],
        ['one small square', '0.5 ÷ 10 = 0.05 A'],
        ['current at P', '0.5 + 6 × 0.05 = 0.8 A']]
    },
    recognise: r => [T.which(r), T.which(r), T.which(r)],
    spot: r => [T.spot(r)],
    doit: r => [T.small(r, 'whole'), T.small(r, 'dec'), T.axis(r, 'dec'), T.point(r, 'y', 'whole'), T.scope(r)],
    test: r => [T.small(r, 'whole'), T.small(r, 'dec'), T.axis(r, 'whole'), T.axis(r, 'dec'), T.point(r, 'x', 'whole'), T.point(r, 'y', 'dec'), T.scope(r), T.spot(r)],
    templates: T
  };
})();
