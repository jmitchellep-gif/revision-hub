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

  /* worked method lines: [left, right] aligned on = (a single string is a full-width line).
     Each calculation is set out as John teaches it: the formula in words, the numbers put in, then the answer with its unit. */
  function stepsSmall(sc, u) {
    return [['one big square', 'label − label before it = ' + G.lab(sc[0], sc[0]) + ' − ' + G.lab(0, sc[0]) + ' = ' + num(sc[0]) + ' ' + u],
      ['small squares', String(sc[1])],
      ['one small square', 'one big square ÷ small squares = ' + num(sc[0]) + ' ÷ ' + sc[1] + ' = ' + num(small(sc)) + ' ' + u]];
  }
  function stepsRead(sc, k, u, what) {
    const s = small(sc), base = Math.floor(k / sc[1]) * sc[0], m = k % sc[1];
    return stepsSmall(sc, u).concat([
      [what, (base ? 'label before ' + what + ' + squares after it × one small square = ' + G.lab(base, sc[0]) + ' + ' : 'squares from 0 × one small square = ') +
        m + ' × ' + num(s) + ' = ' + num(Number((base + m * s).toPrecision(10))) + ' ' + u]]);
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
      // the asked axis gets a scale of the kind wanted: a whole number above 1, or a decimal, per small square
      const n = 5, ai = which === 'x' ? 0 : 1, fits = v => { const s = Number((v / n).toPrecision(10)), w = Number.isInteger(s); return kind === 'whole' ? w && s > 1 : !w; };
      const pr = pick(r, PAIRS.filter(p => p[ai][2].some(fits))), qx = pr[0], qy = pr[1];
      const sx = [pick(r, ai === 0 ? qx[2].filter(fits) : qx[2]), n], sy = [pick(r, ai === 1 ? qy[2].filter(fits) : qy[2]), n];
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
      return { type: 'num', stem: 'One division across is ' + num(t) + ' ms. What is the time for one wave?',
        fig: G.scope({ periodTicks: p }), answer: Number((p * tick).toPrecision(10)), unit: 'ms',
        steps: [['one small division', 'one division ÷ 5 = ' + num(t) + ' ÷ 5 = ' + num(tick) + ' ms'],
          ['small divisions', String(p)],
          ['time for one wave', 'small divisions × one small division = ' + p + ' × ' + num(tick) + ' = ' + num(Number((p * tick).toPrecision(10))) + ' ms']] };
    },
    /* Spot the error: a student's reading with one mistake. Later lines wrong only because of it are marked as carried.
       Each line is worked from the line before as shown, so every sum on the page is true apart from the mistake. */
    spot(r) {
      const err = pick(r, ['label', 'lines', 'div', 'base']);   // the slip is chosen first, so each line is equally often the answer
      for (;;) { const it = spotOnce(r, err); if (it) return it; }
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
        [fix(sw / 10), num(big) + ' ÷ ' + n + ' = ' + num(sw) + ' ' + u + ', not ' + num(fix(sw / 10)) + ' ' + u],
        [fix(sw * 10), num(big) + ' ÷ ' + n + ' = ' + num(sw) + ' ' + u + ', not ' + num(fix(sw * 10)) + ' ' + u]]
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
  /** one item from each maker, redrawn until no two share any key (the same scale or the same answer would give the next one away) */
  function distinct(r, makers, keys) {
    const seen = new Set();
    return makers.map(f => { for (let t = 0; ; t++) { const it = f(r), ks = keys(it); if (t > 50 || ks.every(k => !seen.has(k))) { ks.forEach(k => seen.add(k)); return it; } } });
  }
  function shuffle(r, a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  /* One planted slip, each in a different line: 'label' line 1, 'lines' line 2, 'div' line 3, 'base' line 4.
     Returns null when the version would mislead (the slip gives the right answer, the reading runs off the axis,
     or rounding would make a sum look false), and spot() makes another. */
  function spotOnce(r, err) {
    const kind = r() < 0.5 ? 'dec' : 'whole', [sc, q] = scaleQ(r, kind), u = q[1];
    const n = sc[1], big = sc[0];
    let k = kOff(r, n, 3); if (err === 'base' || err === 'label') while (k < n) k = kOff(r, n, 3);
    const fix = x => Number(x.toPrecision(10)), r3 = x => Number(x.toPrecision(3)), B = x => G.lab(x, big);
    const base = Math.floor(k / n) * big, m = k % n, s = small(sc), right = fix(base + m * s);
    let exact = true;
    const sum = (a, s1) => { const t = fix(a + m * s1), v = r3(t); if (v !== t) exact = false;
      return [(a ? B(a) + ' + ' : '') + m + ' × ' + num(s1) + ' = ' + num(v) + ' ' + u, v]; };
    const first = [['one big square', B(big) + ' − ' + B(0) + ' = ' + B(big) + ' ' + u], ['small squares', String(n)]];
    let L, bad, why, carry = [], got, p;
    if (err === 'label') {
      const b = fix(base + big), s2 = r3(b / n); p = sum(base, s2); got = p[1];
      L = [['one big square', B(b) + ' − ' + B(0) + ' = ' + B(b) + ' ' + u], ['small squares', String(n)],
        ['one small square', num(b) + ' ÷ ' + n + ' = ' + num(s2) + ' ' + u], ['P', p[0]]];
      bad = 1; carry = [3, 4]; why = 'Use two labels next to each other: ' + B(b) + ' − ' + B(base) + ' = ' + num(big) + ' ' + u + '.';
    } else if (err === 'lines') {
      const s2 = r3(big / (n + 1)); p = sum(base, s2); got = p[1];
      L = [first[0], ['small squares', String(n + 1)], ['one small square', num(big) + ' ÷ ' + (n + 1) + ' = ' + num(s2) + ' ' + u], ['P', p[0]]];
      bad = 2; carry = [3, 4]; why = 'Count the gaps, not the lines: ' + n + ' small squares, not ' + (n + 1) + '.';
    } else if (err === 'div') {
      const s2 = r3(n / big); if (s2 !== fix(n / big)) return null; p = sum(base, s2); got = p[1];
      L = first.concat([['one small square', n + ' ÷ ' + num(big) + ' = ' + num(s2) + ' ' + u], ['P', p[0]]]);
      bad = 3; carry = [4]; why = 'Divide the big square by the number of small squares: ' + num(big) + ' ÷ ' + n + ', not ' + n + ' ÷ ' + num(big) + '.';
    } else {
      p = sum(0, s); got = p[1];
      L = first.concat([['one small square', num(big) + ' ÷ ' + n + ' = ' + num(s) + ' ' + u], ['P', p[0]]]);
      bad = 4; why = 'Start from ' + B(base) + ' ' + u + ', not ' + B(0) + '.';
    }
    if (!exact || got < 0 || got > 3 * big || Math.abs(got - right) <= Math.abs(right) * 0.005) return null;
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
      steps: stepsRead([0.5, 10], 16, 'A', 'P')
    },
    recognise: r => distinct(r, [T.which, T.which, T.which], it => ['scale ' + it.steps[0][1].split(' = ').pop().split(' ')[0] + '/' + it.steps[1][1], 'value ' + it.steps[2][1].split(' = ').pop().split(' ')[0]]),
    spot: r => [T.spot(r)],
    doit: r => [T.small(r, 'whole'), T.small(r, 'dec'), T.axis(r, 'dec'), T.point(r, 'y', 'whole'), T.scope(r)],
    test: r => distinct(r, [r => T.small(r, 'whole'), r => T.small(r, 'dec'), r => T.axis(r, 'whole'), r => T.axis(r, 'dec'),
      r => T.point(r, 'x', 'whole'), r => T.point(r, 'y', 'dec'), T.scope, T.spot], it => [it.stem + ' ' + it.answer]),
    templates: T
  };
})();
