/* Questions for the S2 Data and graphs skill points, and the four core skill stars built from them (K7 to K10).
   Same shape as checks-s1.js: COSMOS_CHECK[point].T[name](r) -> one skills.js item, COSMOS_CHECK.STARS[K].items(r, mix).
   Graphs and tables are drawn by graph-draw.js (COSMOS_GRAPH.chart, .table); reading a scale and plotting reuse the
   rung 8.3 and 8.4 templates. Values read off a graph sit on grid lines, so every key is exact.
   Skills done by eye (reading a graph, plotting) are taught on the figure with one short sentence, never as written
   working (correction T3b); calculations such as a gradient get working lines (formula, substitute, answer). */
(function () {
  'use strict';
  const C = window.COSMOS_CHECK, G = window.COSMOS_GRAPH, R3 = (window.COSMOS_RUNG || {})['8.3'], R4 = (window.COSMOS_RUNG || {})['8.4'];
  const { pick, shuffle, num, choice, typed, fixed } = C.lib;
  const fix = v => +(+v).toPrecision(10);
  const rint = (r, lo, hi) => lo + Math.floor(r() * (hi - lo + 1));
  const cap = s => s[0].toUpperCase() + s.slice(1);
  /** a figure question: a typed or choice item with its figure, a figure for feedback and one spoken sentence */
  const withFig = (it, fig, figT, say, key) => Object.assign(it, { fig, figT: figT || fig, key }, say != null ? { say } : {});
  const onGrid = (v, ax) => Math.abs(v / (ax.big / ax.n) - Math.round(v / (ax.big / ax.n))) < 1e-9;
  const onBig = (v, ax) => Math.abs(v / ax.big - Math.round(v / ax.big)) < 1e-9;
  /** a choice whose buttons keep the order given (letters on a figure, trials in order): opts = [[text, why]...], right = its index */
  function ordered(id, stem, opts, right, say, texts) {
    return { id, type: 'choice', stem, say, texts: !!texts, answer: 'ABCD'[right],
      opts: opts.map((x, i) => ({ k: 'ABCD'[i], t: x[0], fig: texts ? '<span class="ctext">' + C.lib.esc(x[0]) + '</span>' : '', why: x[1] })) };
  }
  /** a straight line y = f(x) drawn from x0 to x1, cut where it leaves 0 to yMax */
  function clipLine(f, x0, x1, yMax) {
    const m = (f(x1) - f(x0)) / (x1 - x0), xAt = y => x0 + (y - f(x0)) / m;
    let a = x0, b = x1;
    if (m) { const lo = xAt(0), hi = xAt(yMax); a = Math.max(a, Math.min(lo, hi)); b = Math.min(b, Math.max(lo, hi)); }
    return [[a, f(a)], [b, f(b)]];
  }

  /* ================= K7 Reading data ================= */
  /* repeat readings: [quantity, unit, base values, step between close readings, how far the anomaly is] */
  const REPEATS = [
    ['Time for 10 swings', 's', [12.4, 15.2, 18.6, 14.1], 0.1, 1.6], ['Extension', 'cm', [3.2, 4.6, 5.8, 6.4], 0.1, 1.3],
    ['Current', 'A', [0.42, 0.56, 0.64, 0.38], 0.01, 0.14], ['Bounce height', 'cm', [46, 52, 61, 38], 1, 12],
    ['Time to fall', 's', [0.62, 0.71, 0.84], 0.01, 0.2], ['Temperature rise', '°C', [8.4, 9.6, 11.2], 0.1, 2.5]];
  const dpOf = v => (String(v).split('.')[1] || '').length;
  /** three close readings around one value, with `odd` anomalies (one high, one low) put in among them */
  function repeats(r, odd) {
    const [q, u, bases, st, gap] = pick(r, REPEATS), b = pick(r, bases), d = dpOf(st);
    for (;;) {
      const close = [rint(r, -1, 1), rint(r, -1, 1), rint(r, -1, 1)].map(k => +(b + k * st).toFixed(d));
      if (new Set(close).size < 2) continue;
      const vals = close.map(v => ({ v })), sides = shuffle(r, [1, -1]);
      // two anomalies sit at different distances, so they never cancel out (fresh check, 29 Dec)
      for (let i = 0; i < odd; i++) vals.splice(rint(r, 0, vals.length), 0, { v: +(b + sides[i] * gap * (i ? 1.6 : 1)).toFixed(d), odd: true });
      const raw = close.reduce((a, v) => a + v, 0) / 3, mean = raw.toFixed(d), exact = Math.abs(+mean - raw) < 1e-9;
      if (odd && (vals.reduce((a, x) => a + x.v, 0) / vals.length).toFixed(d) === mean) continue;   // averaging every reading must never give the right answer
      if (exact && r() < 0.7) continue;   // mostly a mean that needs rounding
      const to = d ? 'to ' + d + ' decimal place' + (d > 1 ? 's' : '') : 'to the nearest whole number';
      const head = ['Trial', q + ' (' + u + ')'], rows = vals.map((x, i) => [String(i + 1), x.v.toFixed(d)]), at = vals.map((x, i) => x.odd ? i : -1).filter(i => i >= 0);
      const work = [['mean', 'total ÷ number of readings'], ['mean', '(' + close.map(v => v.toFixed(d)).join(' + ') + ') ÷ 3']].concat([['mean', mean + ' ' + u]]);   // the calculator's long answer is left out, so the page fits
      return { q, u, d, to, vals, at, mean, work, fig: G.table(head, rows), figT: G.table(head, rows, at), key: vals.map(x => x.v).join() };
    }
  }
  C['S2.1'] = {
    id: 'S2.1', name: 'Means and anomalies', point: 'S2.1',
    T: {
      mean(r) {
        const D = repeats(r, 0);
        return withFig(typed('S2.1-mean', 'Find the mean, ' + D.to + '.', D.u, +D.mean, D.work, { exact: D.mean, group: 'rep' }), D.fig, null, null, 'm' + D.key);
      },
      anomaly(r) {
        const D = repeats(r, 1);
        return withFig(typed('S2.1-anom', 'Find the mean without the anomaly, ' + D.to + '.', D.u, +D.mean, D.work, { exact: D.mean, group: 'rep' }), D.fig, D.figT, '', 'a' + D.key);
      },
      two(r) {
        const D = repeats(r, 2);
        return withFig(typed('S2.1-two', 'Find the mean without the anomalies, ' + D.to + '.', D.u, +D.mean, D.work, { exact: D.mean, group: 'rep' }), D.fig, D.figT, '', 't' + D.key);   // the struck rows show what was left out
      },
      which(r) {
        const D = repeats(r, 1), at = D.at[0], opts = D.vals.map((x, i) => ['Trial ' + (i + 1), i === at ? '' : 'Trial ' + (i + 1) + ' is close to the other readings']);
        return withFig(Object.assign(ordered('S2.1-which', 'Which reading is the anomaly?', opts, at, 'Trial ' + (at + 1) + ' is far from the other readings.', true), { two: true, group: 'rep' }), D.fig, D.figT, null, 'w' + D.key);
      }
    }
  };

  /* bar chart or line graph: the same three choices every time, so the right one is never given away */
  const BAR = 'A bar chart', LINE = 'A line graph with a best fit line', DOTS = 'A dot-to-dot line graph';
  const catQ = (stem, what) => [stem, [[BAR, cap(what) + ' is a name, not a number, so each gets its own bar'], [LINE, cap(what) + ' is a name, not a number, so the points can\'t be joined'], [DOTS, cap(what) + ' is a name, not a number, so there is no line to draw']]];
  const numQ = (stem, both) => [stem, [[LINE, cap(both) + ' are both numbers, so plot the points and draw one best-fit line'], [BAR, cap(both) + ' are both numbers, so plot points and draw a line'], [DOTS, 'Physics results get one line of best fit, not dot-to-dot']]];
  /* sense-checking: four values, one of them impossible: [the mistake, [sensible value, why]...] */
  const SENSE = [
    ['A person walking at 140 m/s', [['A person walking at 1.4 m/s', 'About right: people walk at 1 to 2 m/s'], ['A car on a motorway at 30 m/s', 'About right: 30 m/s is about 70 mph'], ['A sprinter running at 10 m/s', 'About right for a fast sprinter']], 'Walking is about 1.5 m/s'],
    ['A 30 cm ruler of mass 3 kg', [['An apple of mass 0.1 kg', 'About right: an apple is about 100 g'], ['A bag of sugar of mass 1 kg', 'About right: a bag of sugar is 1 kg'], ['A student of mass 60 kg', 'About right for a teenager']], 'A ruler is a few tens of grams'],
    ['Cold tap water at 85 °C', [['A cup of tea at 70 °C', 'About right: tea is drunk hot'], ['A classroom at 22 °C', 'About right for a room'], ['Ice melting at 0 °C', 'Right: ice melts at 0 °C']], 'Cold tap water is about 10 to 20 °C'],
    ['A pendulum swing lasting 15 minutes', [['A pendulum swing lasting 1.5 s', 'About right for a string a little over half a metre long'], ['A 100 m sprint lasting 12 s', 'About right for a fast runner'], ['A kettle boiling in 3 minutes', 'About right for a full kettle']], 'A swing takes a second or two'],
    ['A classroom door 20 m tall', [['A pencil 18 cm long', 'About right for a new pencil'], ['A room 3 m tall', 'About right for a ceiling'], ['A football pitch 100 m long', 'About right for a full-size pitch']], 'A door is about 2 m tall']];
  C['S2.2'] = {
    id: 'S2.2', name: 'Sense-check data, bar or line', point: 'S2.2',
    T: {
      chart(r) { return fixed(r, 'S2.2-chart', [
        catQ('Ice is timed melting on four different metals. Which graph shows the results best?', 'the metal'),
        numQ('The current is measured at six voltages. Which graph shows the results best?', 'voltage and current'),
        catQ('A trolley rolls across four kinds of surface. Which graph shows how far it goes?', 'the surface'),
        numQ('Cooling water\'s temperature is read every minute. Which graph shows the results best?', 'time and temperature'),
        catQ('A solar cell is lit by four colours of light. Which graph best shows its current?', 'colour'),
        numQ('Resistance is measured for six lengths of wire. Which graph shows the results best?', 'length and resistance')]); },
      sense(r) {
        const [bad, ok, real] = pick(r, SENSE);
        return Object.assign(choice(r, 'S2.2-sense', 'Which of these values must be a mistake?', [[bad, real]].concat(ok), ''), { key: 'se' + bad });
      }
    }
  };

  C['S2.3'] = {
    id: 'S2.3', name: 'Mode, median and chance', point: 'S2.3',
    T: {
      mode(r) {
        const m = rint(r, 3, 9), others = shuffle(r, [m - 2, m - 1, m + 1, m + 2, m + 3].filter(v => v > 0)).slice(0, 4), vals = shuffle(r, [m, m, m].concat(others));
        return typed('S2.3-mode', 'Counts per 10 s: ⟦' + vals.join(', ') + '⟧. Find the mode.', '', m, null, { key: 'mo' + vals.join(), say: 'The mode is the value that comes up most: ' + m + ' comes up three times.' });
      },
      median(r) {
        const vals = []; while (vals.length < 7) { const v = rint(r, 10, 40); if (vals.indexOf(v) < 0) vals.push(v); }
        const sorted = vals.slice().sort((a, b) => a - b), med = sorted[3];
        return typed('S2.3-median', 'Counts per minute: ⟦' + vals.join(', ') + '⟧. Find the median.', '', med,
          null, { key: 'me' + vals.join(), say: 'In order: ' + sorted.join(', ') + '. The middle value is ' + med + '.' });
      },
      freq(r) {
        const vals = [1, 2, 3, 4, 5].map(v => [v, rint(r, 1, 9)]), tot = vals.reduce((a, v) => a + v[1], 0);
        const big = vals.reduce((a, v) => (v[1] > a[1] ? v : a)), tie = vals.filter(v => v[1] === big[1]).length > 1;
        if (tie) return this.freq(r);
        const ask = r() < 0.5 ? 'mode' : 'total', fig = G.table(['Counts in 10 s', 'Frequency'], vals.map(v => [String(v[0]), String(v[1])]));
        return withFig(ask === 'mode'
          ? Object.assign(typed('S2.3-freq', 'What is the mode of the counts?', '', big[0], null), { say: big[0] + ' has the highest frequency, ' + big[1] + ', so it is the mode.' })
          : typed('S2.3-total', 'How many readings were taken?', '', tot, [['readings', vals.map(v => v[1]).join(' + ')], ['readings', String(tot)]]), fig, null, null, ask + vals.join());
      },
      chance(r) { return fixed(r, 'S2.3-chance', [
        ['A fair dice is rolled. What is the chance of a 6?', [['1 in 6', 'One of six equally likely faces'], ['1 in 5', 'A dice has six faces, not five'], ['1 in 3', 'That is the chance of a 5 or a 6']]],
        ['What is the chance that a nucleus decays during one half-life?', [['1 in 2', 'Half the nuclei decay in each half-life'], ['1 in 4', '1 in 4 is the chance it is still there after two half-lives'], ['1 in 1', 'Decay is random: only half the nuclei decay in one half-life']]],
        ['A coin is tossed twice. What is the chance of two heads?', [['1 in 4', '½ × ½ = ¼'], ['1 in 2', 'That is for one toss; two tosses give ½ × ½'], ['1 in 3', 'There are four outcomes: HH, HT, TH, TT']]],
        ['A bag holds 3 red and 1 blue counter. What is the chance of blue?', [['1 in 4', '1 blue out of 4 counters'], ['1 in 3', 'There are 4 counters in all, not 3'], ['1 in 2', 'Red and blue aren\'t equally likely']]]]); }
    }
  };

  /* data tables with real values; each column says how to ask about it in plain words */
  const MATERIALS = [['aluminium', 2700, 900], ['copper', 8960, 385], ['iron', 7870, 450], ['lead', 11340, 130], ['water', 1000, 4200], ['glass', 2500, 840]];
  const PLANETS = [['Mercury', 3.7, 0.24], ['Venus', 8.9, 0.62], ['Earth', 9.8, 1], ['Jupiter', 24.8, 11.9], ['Saturn', 10.4, 29.5]];   // orbit time in Earth years
  const MCOLS = [
    { name: 'density', u: 'kg/m³', look: a => 'What is the density of ' + a + '?', most: hi => 'Which material has the ' + (hi ? 'greatest' : 'smallest') + ' density?', diff: (a, b) => 'How much greater is the density of ' + a + ' than of ' + b + '?' },
    { name: 'specific heat capacity', u: 'J/kg °C', look: a => 'What is the specific heat capacity of ' + a + '?', most: hi => 'Which material has the ' + (hi ? 'greatest' : 'smallest') + ' specific heat capacity?', diff: (a, b) => 'How much greater is the specific heat capacity of ' + a + ' than of ' + b + '?' }];
  const PCOLS = [
    { name: 'gravitational field strength', u: 'N/kg', look: a => 'What is the gravitational field strength on ' + a + '?', most: hi => 'Which planet has the ' + (hi ? 'strongest' : 'weakest') + ' gravitational field?', diff: (a, b) => 'How much greater is the gravitational field strength on ' + a + ' than on ' + b + '?' },
    { name: 'orbit time', u: 'years', look: a => 'How long does ' + a + ' take to orbit the Sun?', most: hi => 'Which planet takes the ' + (hi ? 'longest' : 'shortest') + ' time to orbit the Sun?', diff: (a, b) => 'How much longer does ' + a + ' take to orbit the Sun than ' + b + '?' }];
  function tableOf(r, mat) {
    if (mat || r() < 0.5) { const rows = shuffle(r, MATERIALS.slice()).slice(0, 4);
      return { rows, cols: MCOLS, what: 'material', fig: G.table(['Material', 'Density (kg/m³)', 'Specific heat capacity (J/kg °C)'], rows.map(m => [cap(m[0]), num(m[1]), num(m[2])])) }; }
    const rows = shuffle(r, PLANETS.slice()).slice(0, 4);
    return { rows, cols: PCOLS, what: 'planet', fig: G.table(['Planet', 'Gravitational field strength (N/kg)', 'Orbit time (years)'], rows.map(p => [p[0], num(p[1]), num(p[2])])) };
  }
  C['S2.4'] = {
    id: 'S2.4', name: 'Values from tables', point: 'S2.4',
    T: {
      look(r) {
        const D = tableOf(r), row = pick(r, D.rows), c = rint(r, 0, 1), col = D.cols[c];
        return withFig(typed('S2.4-look', col.look(row[0]), col.u, row[c + 1], null, { exact: String(row[c + 1]) }), D.fig, null,
          'Find the ' + cap(row[0]) + ' row, then read across to the ' + col.name + ' column: ' + num(row[c + 1]) + ' ' + col.u + '.', 'l' + row[0] + c);
      },
      most(r) {
        const D = tableOf(r), c = rint(r, 0, 1), hi = r() < 0.5, col = D.cols[c], sorted = D.rows.slice().sort((a, b) => a[c + 1] - b[c + 1]);
        const best = hi ? sorted[3] : sorted[0];
        const opts = [[cap(best[0]), '']].concat(D.rows.filter(x => x !== best).map(x => [cap(x[0]), cap(x[0]) + ' has ' + num(x[c + 1]) + ' ' + (x[c + 1] === 1 ? 'year' : col.u) + ', ' + (x[c + 1] < best[c + 1] ? 'less' : 'more') + ' than ' + cap(best[0])]));
        return withFig(Object.assign(choice(r, 'S2.4-most', col.most(hi), opts, 'Down the ' + col.name + ' column, ' + cap(best[0]) + ' has the ' + (hi ? 'most' : 'least') + ', ' + num(best[c + 1]) + ' ' + col.u + '.'), { two: true }),
          D.fig, null, null, 'h' + D.rows.map(x => x[0]).join() + c + hi);
      },
      diff(r) {
        const D = tableOf(r), c = rint(r, 0, 1), col = D.cols[c], [a, b] = shuffle(r, D.rows.slice()).slice(0, 2), hi = a[c + 1] >= b[c + 1] ? a : b, lo = hi === a ? b : a;
        const v = fix(hi[c + 1] - lo[c + 1]);
        if (!v) return this.diff(r);
        return withFig(typed('S2.4-diff', col.diff(hi[0], lo[0]), col.u, v,
          [['difference', num(hi[c + 1]) + ' − ' + num(lo[c + 1])], ['difference', num(v) + ' ' + col.u]], { exact: String(v) }), D.fig, null, null, 'd' + hi[0] + lo[0] + c);
      },
      both(r) {
        // two conditions at once: exactly one material passes both
        for (;;) {
          const D = tableOf(r, true), A = pick(r, [2000, 3000, 5000, 8000]), B = pick(r, [300, 400, 500, 800]);
          const fits = D.rows.filter(m => m[1] > A && m[2] > B);
          if (fits.length !== 1) continue;
          const t = fits[0], why = m => cap(m[0]) + (m[1] <= A ? ' is only ' + num(m[1]) + ' kg/m³' : ' is only ' + m[2] + ' J/kg °C');
          return withFig(Object.assign(choice(r, 'S2.4-both', 'Density above ' + num(A) + ' kg/m³, specific heat capacity above ' + B + ' J/kg °C: which material?',
            [[cap(t[0]), '']].concat(D.rows.filter(m => m !== t).map(m => [cap(m[0]), why(m)])), cap(t[0]) + ' is the only one over both values.'), { two: true }), D.fig, null, null, 'b' + D.rows.map(x => x[0]).join() + A + B);
        }
      }
    }
  };

  /* ================= K8 Drawing graphs ================= */
  /* experiments: [what is changed, what is measured, a quantity kept the same], each [name, unit] */
  const EXPTS = [
    [['voltage', 'V'], ['current', 'A'], ['length of the wire', 'cm']], [['force', 'N'], ['extension', 'cm'], ['number of springs', '']],
    [['length of wire', 'cm'], ['resistance', 'Ω'], ['thickness of the wire', 'mm']], [['height of the ramp', 'cm'], ['speed', 'm/s'], ['mass of the trolley', 'kg']],
    [['mass', 'kg'], ['acceleration', 'm/s²'], ['force', 'N']], [['volume of water', 'cm³'], ['temperature rise', '°C'], ['energy supplied', 'J']],
    [['distance from the lamp', 'cm'], ['current', 'A'], ['area of the solar cell', 'cm²']], [['thickness of absorber', 'mm'], ['count rate', 'counts/min'], ['distance from the source', 'cm']]];
  const WRONGU = { V: 'A', A: 'V', N: 'kg', cm: 'cm²', 'Ω': 'V', 'm/s': 'm', 'm/s²': 'm/s', '°C': '°', kg: 'N', mm: 'mm²', 'counts/min': 'counts', 'cm³': 'cm' };
  C['S2.5'] = {
    id: 'S2.5', name: 'Axes and labels', point: 'S2.5',
    T: {
      axis(r) {
        const [iv, dv, ctl] = pick(r, EXPTS);
        return Object.assign(choice(r, 'S2.5-axis', 'You change the ' + iv[0] + ' and measure the ' + dv[0] + '. Which goes on the x-axis?',
          [[cap(iv[0]), ''], [cap(dv[0]), 'The ' + dv[0] + ' is measured, so it goes up the y-axis'], [cap(ctl[0]), 'That is kept the same, so it isn\'t plotted']], 'What you change goes along the x-axis.'), { key: 'ax' + iv[0] });
      },
      label(r) {
        const [iv, dv] = pick(r, EXPTS), q = r() < 0.5 ? iv : dv;
        return Object.assign(choice(r, 'S2.5-label', 'Which is the best axis label for ' + q[0] + '?',
          [[cap(q[0]) + ' (' + q[1] + ')', ''], [cap(q[0]), 'The label needs the unit too'], [q[1], 'Name the quantity as well as its unit'], [cap(q[0]) + ' (' + WRONGU[q[1]] + ')', cap(q[0]) + ' is measured in ' + q[1] + ', not ' + WRONGU[q[1]]]], 'A label gives the quantity and its unit.'), { key: 'lb' + q[0] });
      }
    }
  };
  // reading a scale and plotting, from rungs 8.3 and 8.4
  C['S2.6'] = {
    id: 'S2.6', name: 'Read scales and plot points', point: 'S2.6',
    T: {
      read(r) { const it = R3.templates.point(r, r() < 0.5 ? 'x' : 'y', r() < 0.5 ? 'whole' : 'dec'); return Object.assign(it, { id: 'S2.6-read', key: 'rd' + it.stem + it.answer + it.sc }); },
      small(r) { const it = R3.templates.small(r, 'dec'); return Object.assign(it, { id: 'S2.6-small', key: 'sm' + it.sc + it.unit }); },
      plot(r) { return Object.assign(R4.templates.place(r), { id: 'S2.6-plot' }); }   // its key is the right cross, which marks it
    }
  };

  /* best fit: three small copies of the same points, each with one line; every wrong line is clearly wrong */
  const MINI = { mini: true, x: { big: 1, n: 2, nBig: 6, label: '' }, y: { big: 2.5, n: 2, nBig: 4, label: '' } };
  function triple(lines) {
    return '<div class="trio">' + lines.map(l => '<figure><figcaption>' + l.letter + '</figcaption>' +
      G.chart(Object.assign({}, MINI, { pts: l.pts, lines: [{ pts: l.line, cls: 'g-line' }] })) + '</figure>').join('') + '</div>';
  }
  function bestFitSet(r) {
    const m = pick(r, [1, 1.4]), c = pick(r, [1, 1.5]), s0 = r() < 0.5 ? 1 : -1, noise = [1, 0.9, 1.1, 0.9, 1].map((v, i) => v * (i % 2 ? -s0 : s0));   // alternate above and below, so dot-to-dot is a clear zigzag
    const pts = [1, 2, 3, 4, 5].map((x, i) => [x, +(m * x + c + noise[i]).toFixed(1)]);
    const my = pts.reduce((a, p) => a + p[1], 0) / 5, b = pts.reduce((a, p) => a + (p[0] - 3) * (p[1] - my), 0) / 10, f = x => my + b * (x - 3), Y = 10;
    return { pts, best: clipLine(f, 0.5, 5.5, Y), key: pts.join(), slips: [
      [pts.slice(), 'It joins the dots: a line of best fit is one straight line'],
      [clipLine(x => my + 1.8 * b * (x - 3), 0.5, 5.5, Y), 'It is too steep: the points at each end are all on one side'],
      [clipLine(x => f(x) + 2, 0.5, 5.5, Y), 'It sits above the points: they should be spread on both sides']] };
  }
  /* points on a straight line with one anomaly, four of them lettered */
  function anomSet(r) {
    const m = pick(r, [1.2, 1.4, 1.6]), c = 0, xs = [0.5, 1.5, 2.5, 3.5, 4.5], bad = rint(r, 1, 3), off = r() < 0.5 && m * xs[bad] - 2 >= 0.6 ? -2 : 2;   // a spring: no force, no extension
    const pts = xs.map((x, i) => [x, +(m * x + c + (i === bad ? off : 0)).toFixed(1)]);
    return { m, c, pts, bad };
  }
  C['S2.7'] = {
    id: 'S2.7', name: 'Lines and curves of best fit', point: 'S2.7',
    T: {
      best(r) {
        const D = bestFitSet(r), two = shuffle(r, D.slips.slice()).slice(0, 2), all = shuffle(r, [[D.best, '']].concat(two)), L = 'ABC';
        const k = all.findIndex(x => x[1] === ''), it = { id: 'S2.7-best', type: 'choice', stem: 'Which graph shows the line of best fit?', answer: L[k], texts: false, say: 'A line of best fit runs through the middle of the points, with about as many above as below.',
          opts: all.map((x, i) => ({ k: L[i], t: L[i], fig: '', why: x[1] })), row: true };
        return withFig(it, triple(all.map((x, i) => ({ letter: L[i], pts: D.pts, line: x[0] }))), null, null, 'b' + D.key);
      },
      anom(r) {
        const D = anomSet(r), L = 'ABCD', keep = shuffle(r, [0, 1, 2, 3, 4].filter(i => i !== D.bad)).slice(0, 3).concat([D.bad]).sort((a, b) => a - b);
        const ax = { x: { big: 1, n: 5, nBig: 5, label: 'Force (N)' }, y: { big: 2, n: 5, nBig: 5, label: 'Extension (cm)' } };
        const tags = keep.map((i, j) => ({ x: D.pts[i][0], y: D.pts[i][1], letter: L[j] })), right = L[keep.indexOf(D.bad)];
        const line = clipLine(x => D.m * x + D.c, 0, 5, 10);
        return withFig(Object.assign(ordered('S2.7-anom', 'Which point is the anomaly?', keep.map((i, j) => [L[j], i === D.bad ? '' : 'Point ' + L[j] + ' sits on the line with the others']), keep.indexOf(D.bad),
          'Point ' + right + ' is far from the line the other points make.'), { row: true }),
          G.chart(Object.assign({}, ax, { pts: D.pts, tags })), G.chart(Object.assign({}, ax, { pts: D.pts, tags, lines: [{ pts: line, cls: 'g-line' }] })), null, 'an' + D.pts.join());
      },
      anomVal(r) {
        const D = anomSet(r), ax = { x: { big: 1, n: 5, nBig: 5, label: 'Force (N)' }, y: { big: 2, n: 5, nBig: 5, label: 'Extension (cm)' } }, p = D.pts[D.bad];
        if (!onGrid(p[1], ax.y)) return this.anomVal(r);
        const line = clipLine(x => D.m * x + D.c, 0, 5, 10);
        return withFig(typed('S2.7-anomval', 'One point is an anomaly. What extension does it show?', 'cm', p[1], null), G.chart(Object.assign({}, ax, { pts: D.pts })),
          G.chart(Object.assign({}, ax, { pts: D.pts, lines: [{ pts: line, cls: 'g-line' }], guides: [p] })), 'The point at ' + num(p[0]) + ' N is far from the line; it shows ' + num(p[1]) + ' cm.', 'av' + D.pts.join());
      },
      shape(r) { return fixed(r, 'S2.7-shape', [
        ['The points rise steeply, then level off. What line do you draw?', [['A smooth curve through the middle of the points', 'The points follow a curve, so the line does too'], ['A straight line of best fit', 'The points bend, so a straight line misses most of them'], ['Straight lines joining each point', 'Join-the-dots lines aren\'t a line of best fit']]],
        ['The points lie close to a straight line. What line do you draw?', [['One straight line through the middle of the points', 'One straight line with points either side fits them all best'], ['A smooth curve through every point', 'A best fit line doesn\'t have to pass through every point'], ['Straight lines joining each point', 'Join-the-dots lines aren\'t a line of best fit']]],
        ['One point is far from the line the others make. What do you do?', [['Draw the line through the others and ignore that one', 'An anomalous point is left out of the line'], ['Bend the line to pass through it', 'An anomaly shouldn\'t pull the line away from the rest'], ['Draw two lines, one each side of it', 'One odd point doesn\'t split the results in two']]],
        ['Two points sit just above a line and two just below. Is the line right?', [['Yes, points should lie on both sides', 'Two above and two below means the line runs through the middle'], ['No, it must pass through every point', 'A best fit line needn\'t touch any point'], ['No, all the points should sit above it', 'The points should be spread on both sides']]],
        ['Should a line of best fit always go through the origin?', [['Only if the points head towards it', 'The line follows the points, and many relationships are not zero at zero'], ['Yes, every graph starts at 0', 'Many lines cross an axis away from 0'], ['No, it never should', 'A proportional relationship does go through 0']]]]); }
    }
  };

  /* choosing a scale: realistic top values for each quantity, and the easy step (1, 2 or 5 × a power of ten) that fits */
  const NICE = [0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100, 200];
  const SCALES = [['force', 'N', [1, 2, 5, 10]], ['current', 'A', [0.1, 0.2, 0.5, 1]], ['time', 's', [10, 20, 50, 100]],
    ['temperature', '°C', [5, 10]], ['distance', 'cm', [5, 10, 20, 50]], ['voltage', 'V', [0.5, 1, 2]]];
  C['S2.8'] = {
    id: 'S2.8', name: 'Choose a scale', point: 'S2.8',
    T: {
      scale(r) {
        const [q, u, steps] = pick(r, SCALES), nb = pick(r, [5, 6, 8]), step = pick(r, steps), max = fix(step * (nb - 1) + step * pick(r, [0.2, 0.4, 0.6]));
        const lo = NICE[NICE.indexOf(step) - 1], hi = NICE[NICE.indexOf(step) + 1], raw = +(max / nb).toPrecision(3);
        const opts = [[num(step) + ' ' + u, ''], [num(hi) + ' ' + u, 'Then ' + num(max) + ' ' + u + ' fills less than half the grid'], [num(lo) + ' ' + u, 'Then ' + nb + ' squares only reach ' + num(fix(lo * nb)) + ' ' + u],
          [num(raw) + ' ' + u, 'Use an easy step, such as 1, 2 or 5, so points are easy to plot']];
        return Object.assign(choice(r, 'S2.8-scale', 'The ' + q + ' goes up to ' + num(max) + ' ' + u + '. What should each of the ' + nb + ' big squares be worth?', opts,
          'Choose the smallest easy step (0.1, 0.2, 0.5, 1, 2, 5 …) that still fits ' + num(max) + ' ' + u + ' on ' + nb + ' squares.'), { key: 'sc' + max + nb + u });
      },
      step(r) {
        const [q, u, steps] = pick(r, SCALES), nb = pick(r, [5, 6]), step = pick(r, steps), max = fix(step * (nb - 1) + step * pick(r, [0.2, 0.4, 0.6]));
        return typed('S2.8-step', 'The ' + q + ' reaches ' + num(max) + ' ' + u + ' on ' + nb + ' big squares. What is the smallest easy step per square?', u, step, null,
          { key: 'st' + max + nb + u, say: 'The smallest easy step (0.1, 0.2, 0.5, 1, 2, 5 …) that fits ' + num(max) + ' ' + u + ' on ' + nb + ' squares is ' + num(step) + ' ' + u + '.' });
      },
      rule(r) { return fixed(r, 'S2.8-rule', [
        ['What makes a good scale on a graph?', [['The points fill more than half the grid', 'A big graph makes points easier to plot and read'], ['Each big square is worth 3', 'Steps of 3 are hard to read: use 1, 2 or 5'], ['The scale changes part way along', 'A scale goes up in equal steps all the way along']]],
        ['Why are steps of 3 a poor choice for a scale?', [['Points between the lines are hard to place', 'Steps of 3 don\'t split into the squares easily'], ['They make the graph too big', 'The step doesn\'t change the size of the grid'], ['They can\'t reach the biggest value', 'Steps of 3 reach any value, but are hard to read']]],
        ['Your points fill only a quarter of the grid. What should you do?', [['Choose a smaller step for the scale', 'A smaller step spreads the points over the grid'], ['Choose a bigger step', 'A bigger step squeezes the points into less space'], ['Leave it as it is', 'The points should fill at least half the grid']]],
        ['Each big square has 5 small squares. Which scale is easiest to read?', [['2 N per big square', 'Each small square is then 0.4 N, easy to count in'], ['3 N per big square', 'Each small square would be 0.6 N, which is hard to count in'], ['7 N per big square', 'Each small square would be 1.4 N, which is hard to count in']]],
        ['Must every axis start at zero?', [['No, but it must go up in equal steps', 'Equal steps matter; the start can be any value'], ['Yes, always', 'An axis can start near the smallest value'], ['No, and the steps can change', 'The steps must stay equal all the way along']]]]); }
    }
  };

  /* ================= K9 Describing and explaining graphs ================= */
  /* lines on a grid: f gives y; every read point is on a grid line. kind = how the line is described */
  const LINES = [
    { x: ['time', 's'], y: ['distance', 'm'], ax: { big: 1, n: 5, nBig: 5 }, ay: { big: 5, n: 5, nBig: 5 }, f: x => 5 * x, kind: 'prop', to: 5 },
    { x: ['force', 'N'], y: ['extension', 'cm'], ax: { big: 2, n: 5, nBig: 5 }, ay: { big: 1, n: 5, nBig: 5 }, f: x => 0.5 * x, kind: 'prop', to: 10 },
    { x: ['time', 's'], y: ['velocity', 'm/s'], ax: { big: 1, n: 5, nBig: 5 }, ay: { big: 5, n: 5, nBig: 5 }, f: x => 2 + 4 * x, kind: 'lin', to: 5 },
    { x: ['force', 'N'], y: ['length of the spring', 'cm'], ax: { big: 2, n: 5, nBig: 5 }, ay: { big: 2, n: 5, nBig: 5 }, f: x => 4 + 0.5 * x, kind: 'lin', to: 10 },
    { x: ['time', 's'], y: ['velocity', 'm/s'], ax: { big: 1, n: 5, nBig: 5 }, ay: { big: 5, n: 5, nBig: 5 }, f: x => 25 - 5 * x, kind: 'dec', to: 5 },
    { x: ['current', 'A'], y: ['voltage', 'V'], ax: { big: 0.2, n: 5, nBig: 5 }, ay: { big: 2, n: 5, nBig: 5 }, f: x => 10 * x, kind: 'prop', to: 1 }];
  const CURVE = { x: ['time', 's'], y: ['distance', 'm'], ax: { big: 1, n: 5, nBig: 5 }, ay: { big: 5, n: 5, nBig: 5 }, f: x => x * x, kind: 'curveUp', to: 5 };
  const lab = q => cap(q[0]) + ' (' + q[1] + ')';
  const axes = D => ({ x: Object.assign({ label: lab(D.x) }, D.ax), y: Object.assign({ label: lab(D.y) }, D.ay) });
  const lineFig = (D, extra) => G.chart(Object.assign(axes(D), { lines: [{ pts: Array.from({ length: 41 }, (_, i) => { const x = D.to * i / 40; return [x, D.f(x)]; }), cls: 'g-line' }] }, extra || {}));
  /** points on the line where both values sit on grid lines (on a curve: on big grid lines only) */
  function gridPts(D, big) {
    const out = [], sm = D.ax.big / D.ax.n;
    for (let k = 1; k * sm < D.to - 1e-9; k++) { const x = fix(k * sm), y = fix(D.f(x)); if (y > 0 && (big ? onBig(x, D.ax) && onGrid(y, D.ay) : onGrid(y, D.ay))) out.push([x, y]); }
    return out;
  }
  const readIt = (id, D, x, y, back, k) => withFig(typed(id, back ? 'Use the graph. What is the ' + D.x[0] + ' when the ' + D.y[0] + ' is ' + num(y) + ' ' + D.y[1] + '?'
      : 'Use the graph. What is the ' + D.y[0] + ' when the ' + D.x[0] + ' is ' + num(x) + ' ' + D.x[1] + '?', back ? D.x[1] : D.y[1], back ? x : y, null),
    lineFig(D), lineFig(D, { guides: [[x, y]] }), back ? 'Go across from ' + num(y) + ' ' + D.y[1] + ' to the line, then down: ' + num(x) + ' ' + D.x[1] + '.'
      : 'Go up from ' + num(x) + ' ' + D.x[1] + ' to the line, then across: ' + num(y) + ' ' + D.y[1] + '.', k);
  C['S2.9'] = {
    id: 'S2.9', name: 'Read values off a graph', point: 'S2.9',
    T: {
      // reading off a line or a curve is one kind of question, and reading back another (group, at most one each in a check)
      read(r) { const D = pick(r, LINES), [x, y] = pick(r, gridPts(D)); return Object.assign(readIt('S2.9-read', D, x, y, false, 'r' + D.y[0] + D.kind + x), { group: 'rd' }); },
      back(r) { const D = pick(r, LINES), [x, y] = pick(r, gridPts(D)); return Object.assign(readIt('S2.9-back', D, x, y, true, 'b' + D.y[0] + D.kind + y), { group: 'bk' }); },
      curve(r) { const D = CURVE, [x, y] = pick(r, gridPts(D, true)); return Object.assign(readIt('S2.9-curve', D, x, y, false, 'c' + x), { group: 'rd' }); },
      curveBack(r) { const D = CURVE, [x, y] = pick(r, gridPts(D, true)); return Object.assign(readIt('S2.9-cback', D, x, y, true, 'cb' + y), { group: 'bk' }); },
      change(r) {
        const D = pick(r, LINES), ps = gridPts(D), i = rint(r, 0, ps.length - 2), j = rint(r, i + 1, ps.length - 1), [a, b] = [ps[i], ps[j]];
        const up = b[1] > a[1], v = fix(Math.abs(b[1] - a[1]));
        if (fix(b[0] - a[0]) < D.ax.big) return this.change(r);
        return withFig(typed('S2.9-change', (D.x[0] === 'time' ? 'Between ' + num(a[0]) + ' s and ' + num(b[0]) + ' s, by how much does the ' : 'The ' + D.x[0] + ' goes from ' + num(a[0]) + ' ' + D.x[1] + ' to ' + num(b[0]) + ' ' + D.x[1] + '. By how much does the ') + D.y[0] + (up ? ' increase?' : ' decrease?'), D.y[1], v,
          [['change', up ? num(b[1]) + ' − ' + num(a[1]) : num(a[1]) + ' − ' + num(b[1])], ['change', num(v) + ' ' + D.y[1]]]),
          lineFig(D), lineFig(D, { guides: [a, b] }), null, 'ch' + D.y[0] + D.kind + a + b);
      },
      extend(r) {
        const D = pick(r, LINES.filter(l => l.kind !== 'dec')), stop = fix(D.to * 0.6), ps = gridPts(D).filter(p => p[0] > stop + D.ax.big / 2);
        if (!ps.length) return this.extend(r);
        const [x, y] = pick(r, ps), drawn = [[0, D.f(0)], [stop, D.f(stop)]], ax = axes(D);
        const fig = G.chart(Object.assign({}, ax, { lines: [{ pts: drawn, cls: 'g-line' }] }));
        const figT = G.chart(Object.assign({}, ax, { lines: [{ pts: drawn, cls: 'g-line' }, { pts: [[stop, D.f(stop)], [D.to, D.f(D.to)]], cls: 'g-alt' }], guides: [[x, y]] }));
        return withFig(typed('S2.9-extend', 'The line carries on straight. What is the ' + D.y[0] + ' at ' + num(x) + ' ' + D.x[1] + '?', D.y[1], y, null), fig, figT,
          'The line carries on at the same slope: at ' + num(x) + ' ' + D.x[1] + ' it reaches ' + num(y) + ' ' + D.y[1] + '.', 'e' + D.y[0] + D.kind + x);
      }
    }
  };

  const DESCRIBE = {
    prop: D => [['It is directly proportional to the ' + D.x[0], 'The line is straight and goes through the origin'], ['It increases by less each time', 'The line is straight, so each rise is the same'], ['It is inversely proportional', 'Inversely proportional would fall as the ' + D.x[0] + ' rises']],
    lin: () => [['It increases steadily', 'The line is straight, so each rise is the same'], ['It is directly proportional', 'The line misses the origin, so it isn\'t proportional'], ['It increases faster and faster', 'The line is straight, so each rise is the same']],
    dec: () => [['It decreases steadily', 'The line is straight, so each fall is the same'], ['It is inversely proportional', 'Inversely proportional gives a curve, not a straight line'], ['It decreases more and more slowly', 'The line is straight, so each fall is the same']],
    curveUp: () => [['It increases faster and faster', 'The line gets steeper, so each rise is bigger'], ['It is directly proportional', 'Proportional needs a straight line through the origin'], ['It increases steadily', 'The line gets steeper, so each rise is bigger']]
  };
  C['S2.10'] = {
    id: 'S2.10', name: 'Describe a relationship', point: 'S2.10',
    T: {
      describe(r) {
        const D = r() < 0.2 ? CURVE : pick(r, LINES);
        return withFig(choice(r, 'S2.10-describe', 'How does the ' + D.y[0] + ' change as the ' + D.x[0] + ' increases?', DESCRIBE[D.kind](D), ''), lineFig(D), null, null, 'd' + D.y[0] + D.kind + D.x[0]);
      },
      split(r) {
        const v = pick(r, [10, 15, 20]), t1 = pick(r, [1, 2, 3]), ax = { x: { big: 1, n: 5, nBig: 5, label: 'Time (s)' }, y: { big: 5, n: 5, nBig: 5, label: 'Velocity (m/s)' } };
        return withFig(choice(r, 'S2.10-split', 'Describe how the velocity changes during the 5 s.', [['It rises steadily, then stays the same', 'The line slopes up in a straight line, then goes flat'],
          ['It rises faster and faster', 'The first part is straight, then flat'], ['It is proportional to the time', 'It stops rising after ' + t1 + ' s']], ''),
          G.chart(Object.assign({}, ax, { lines: [{ pts: [[0, 0], [t1, v], [5, v]], cls: 'g-line' }] })), null, null, 'sp' + v + t1);
      },
      levels(r) {
        const cool = r() < 0.5, ax = cool ? { x: { big: 100, n: 5, nBig: 5, label: 'Time (s)' }, y: { big: 20, n: 5, nBig: 5, label: 'Temperature (°C)' } }
          : { x: { big: 2, n: 5, nBig: 5, label: 'Time (s)' }, y: { big: 10, n: 5, nBig: 4, label: 'Velocity (m/s)' } };
        const f = cool ? t => 20 + 60 * Math.exp(-t / 150) : t => 30 * (1 - Math.exp(-t / 3)), to = cool ? 500 : 10;
        const pts = Array.from({ length: 41 }, (_, i) => [to * i / 40, f(to * i / 40)]);
        const opts = cool ? [['It decreases more and more slowly', 'The curve gets less steep, so each fall is smaller'], ['It decreases steadily', 'The curve gets less steep, so each fall is smaller'], ['It decreases faster and faster', 'The curve gets less steep, not steeper']]
          : [['It rises less and less, then levels off', 'The curve gets less steep, then goes flat'], ['It increases steadily', 'The curve gets less steep, so each rise is smaller'], ['It is directly proportional to the time', 'Proportional needs a straight line']];
        return withFig(choice(r, 'S2.10-levels', cool ? 'How does the temperature of the cooling water change?' : 'How does the velocity of the falling ball change?', opts, ''),
          G.chart(Object.assign({}, ax, { lines: [{ pts, cls: 'g-line' }] })), null, null, 'lv' + cool);
      },
      double(r) {
        const D = pick(r, LINES.filter(l => l.kind === 'prop')), ps = gridPts(D).filter(p => fix(2 * p[0]) <= D.to && onGrid(fix(2 * p[1]), D.ay)), [x, y] = pick(r, ps);
        return withFig(typed('S2.10-double', 'The ' + D.y[0] + ' is ' + num(y) + ' ' + D.y[1] + ' at ' + num(x) + ' ' + D.x[1] + '. What is it at ' + num(fix(2 * x)) + ' ' + D.x[1] + '?', D.y[1], fix(2 * y),
          [['' + D.y[0], '2 × ' + num(y)], ['' + D.y[0], num(fix(2 * y)) + ' ' + D.y[1]]]), lineFig(D), lineFig(D, { guides: [[x, y], [fix(2 * x), fix(2 * y)]] }),
          'It is directly proportional, so doubling the ' + D.x[0] + ' doubles the ' + D.y[0] + '.', 'db' + D.y[0] + x);
      },
      words(r) { return fixed(r, 'S2.10-words', [
        ['What does "directly proportional" need on a graph?', [['A straight line through the origin', 'Straight and through the origin is direct proportion'], ['Any straight line', 'A straight line that misses the origin is linear, not proportional'], ['A line that goes up', 'A curve can go up without being proportional']]],
        ['Doubling the force doubles the extension. Which words fit?', [['Directly proportional', 'Doubling one doubles the other'], ['Inversely proportional', 'Inversely would halve the extension'], ['Not related', 'The extension changes whenever the force does']]],
        ['A graph is straight but crosses the y-axis at 4. Which word fits?', [['Linear', 'Straight but not through the origin is linear, not proportional'], ['Directly proportional', 'Proportional lines go through the origin'], ['Inversely proportional', 'Inversely proportional falls as x rises, in a curve']]],
        ['Doubling the mass halves the acceleration. Which words fit?', [['Inversely proportional', 'Doubling one halves the other'], ['Directly proportional', 'Directly would double the acceleration'], ['Linear', 'A halving each time gives a curve, not a straight line']]],
        ['Which graph shows that y is directly proportional to x?', [['A straight line through the origin', 'Straight and through the origin is direct proportion'], ['A straight line crossing the y-axis at 2', 'It misses the origin, so it is linear, not proportional'], ['A curve through the origin', 'Proportional needs a straight line']]]]); }
    }
  };

  C['S2.11'] = {
    id: 'S2.11', name: 'Explain and conclude', point: 'S2.11',
    T: {
      conclude(r) {
        const set = pick(r, [
          [['Length of wire (cm)', 'Resistance (Ω)'], [['20', '0.6'], ['40', '1.2'], ['60', '1.8'], ['80', '2.4']], [['Resistance is directly proportional to length', 'Doubling the length doubles the resistance, from zero'], ['Longer wires have less resistance', 'The resistance rises as the length rises'], ['Resistance doesn\'t depend on length', 'It changes each time the length changes']]],
          [['Mass (kg)', 'Acceleration (m/s²)'], [['1', '6.0'], ['2', '3.0'], ['3', '2.0'], ['4', '1.5']], [['Doubling the mass halves the acceleration', 'From 1 kg to 2 kg the acceleration goes from 6.0 to 3.0 m/s²'], ['Acceleration is directly proportional to mass', 'The acceleration falls as the mass rises'], ['The mass has no effect', 'The acceleration changes with each mass']]],
          [['Surface', 'Braking distance (m)'], [['Ice', '42'], ['Wet road', '24'], ['Dry road', '18']], [['The car takes furthest to stop on ice', 'Ice gives 42 m, the longest distance in the table'], ['Dry roads give the longest braking distance', 'Dry road gave the shortest distance'], ['The surface makes no difference', 'The distances are very different']]],
          [['Thickness of aluminium (mm)', 'Count rate (counts/min)'], [['0', '800'], ['1', '400'], ['2', '200'], ['3', '100']], [['Each extra 1 mm halves the count rate', '800, 400, 200, 100: each 1 mm halves it'], ['The count rate falls by 400 each time', 'It falls by 400, then 200, then 100: it halves'], ['Aluminium has no effect', 'The count rate falls as the aluminium gets thicker']]]]);
        return withFig(choice(r, 'S2.11-conclude', 'Which conclusion do these results support?', set[2], ''), G.table(set[0], set[1]), null, null, 'c' + set[0][0]);
      },
      compare(r) {
        const ma = pick(r, [0.5, 0.8, 1]), mb = pick(r, [0.2, 0.3, 0.4]), aFirst = r() < 0.5, [kA, kB] = aFirst ? [ma, mb] : [mb, ma];
        const ax = { x: { big: 2, n: 5, nBig: 5, label: 'Force (N)' }, y: { big: 2, n: 5, nBig: 5, label: 'Extension (cm)' } }, Y = 10;
        const lines = [{ pts: clipLine(x => kA * x, 0, 10, Y), cls: 'g-line', letter: 'A' }, { pts: clipLine(x => kB * x, 0, 10, Y), cls: 'g-line', letter: 'B' }];
        const easy = aFirst ? 'A' : 'B', hard = aFirst ? 'B' : 'A';
        return withFig(choice(r, 'S2.11-compare', 'Two springs are stretched. Which spring is easier to stretch?', [['Spring ' + easy, ''], ['Spring ' + hard, 'Spring ' + hard + ' stretches less for each newton'], ['Both the same', 'The lines have different slopes']],
          'Its line is steeper: more stretch for each newton.'), G.chart(Object.assign({}, ax, { lines })), null, null, 'cp' + kA + kB);
      },
      explain(r) { return fixed(r, 'S2.11-explain', [
        ['A velocity-time graph is flat. What is the object doing?', [['Moving at a steady velocity', 'Flat means the velocity is not changing'], ['Standing still', 'A flat distance-time graph means still; a flat velocity-time graph means steady velocity'], ['Slowing down', 'Slowing down would make the line fall']]],
        ['A distance-time graph gets steeper. What is the object doing?', [['Speeding up', 'Steeper means the speed is rising'], ['Slowing down', 'A steeper line covers more distance each second'], ['Moving at a steady speed', 'Steady speed gives a straight line']]],
        ['A current-voltage graph for a lamp curves over. What does this show?', [['Its resistance rises as it gets hotter', 'Its gradient changes because the filament heats up'], ['Its resistance falls', 'Each extra volt gives less extra current, so resistance rises'], ['It obeys Ohm\'s law', 'Ohm\'s law gives a straight line through the origin']]],
        ['A distance-time graph is flat. What is the object doing?', [['Standing still', 'Flat means the distance is not changing'], ['Moving at a steady speed', 'Its distance isn\'t changing, so it isn\'t moving'], ['Speeding up', 'Speeding up makes the line get steeper']]],
        ['A velocity-time graph slopes down in a straight line. What is happening?', [['It slows down at a steady rate', 'A straight line down is a steady deceleration'], ['It is standing still', 'It still has a velocity until the line reaches 0'], ['It speeds up', 'Its velocity is falling']]]]); }
    }
  };

  /* ================= K10 Gradient and area ================= */
  /* straight lines whose two read points sit on grid lines (big grid lines where possible) */
  const GRADS = [
    { x: ['time', 's'], y: ['distance', 'm'], gu: 'm/s', ax: { big: 2, n: 5, nBig: 5 }, ay: { big: 10, n: 5, nBig: 5 }, m: [2, 3, 4, 5], c: [0, 4, 6] },
    { x: ['time', 's'], y: ['velocity', 'm/s'], gu: 'm/s²', ax: { big: 2, n: 5, nBig: 5 }, ay: { big: 5, n: 5, nBig: 5 }, m: [1, 1.5, 2], c: [0, 2, 4] },
    { x: ['current', 'A'], y: ['voltage', 'V'], gu: 'Ω', ax: { big: 0.1, n: 5, nBig: 5 }, ay: { big: 2, n: 5, nBig: 5 }, m: [10, 20], c: [0] }];
  function gradLine(r) {
    for (;;) {
      const D = pick(r, GRADS), m = pick(r, D.m), c = pick(r, D.c), sx = D.ax.big / D.ax.n, xmax = D.ax.big * D.ax.nBig, ymax = D.ay.big * D.ay.nBig;
      const f = x => fix(m * x + c), xs = []; for (let k = 1; k * sx <= xmax + 1e-9; k++) { const x = fix(k * sx); if (f(x) <= ymax && onGrid(f(x), D.ay)) xs.push(x); }
      if (xs.length < 3) continue;
      const bigs = xs.filter(x => onBig(x, D.ax) && onBig(f(x), D.ay)), use = bigs.length >= 2 ? bigs : xs;
      const x1 = use[0], x2 = use[use.length - 1], y1 = f(x1), y2 = f(x2);
      if (x2 - x1 < xmax / 2) continue;   // a big triangle, as examiners ask
      const xe = Math.min(xmax, fix((ymax - c) / m));
      return { D, m, c, f, x1, x2, y1, y2, base: { x: Object.assign({ label: lab(D.x) }, D.ax), y: Object.assign({ label: lab(D.y) }, D.ay), lines: [{ pts: [[0, c], [xe, f(xe)]], cls: 'g-line' }] } };
    }
  }
  const VT = { x: { big: 1, n: 5, nBig: 5, label: 'Time (s)' }, y: { big: 5, n: 5, nBig: 5, label: 'Velocity (m/s)' } };
  const VT2 = { x: { big: 2, n: 5, nBig: 5, label: 'Time (s)' }, y: { big: 2, n: 5, nBig: 5, label: 'Velocity (m/s)' } };
  C['S2.12'] = {
    id: 'S2.12', name: 'Gradient and intercept', point: 'S2.12',
    T: {
      grad(r) {
        const g = gradLine(r), D = g.D, dy = fix(g.y2 - g.y1), dx = fix(g.x2 - g.x1), tri = [{ pts: [[g.x1, g.y1], [g.x2, g.y1], [g.x2, g.y2]], cls: 'g-alt' }];
        return withFig(typed('S2.12-grad', 'Find the gradient of the line.', D.gu, g.m,
          [['gradient', 'change in y ÷ change in x'], ['gradient', '(' + num(g.y2) + ' − ' + num(g.y1) + ') ÷ (' + num(g.x2) + ' − ' + num(g.x1) + ')'], ['gradient', num(dy) + ' ÷ ' + num(dx)], ['gradient', num(g.m) + ' ' + D.gu]]),
          G.chart(g.base), G.chart(Object.assign({}, g.base, { lines: g.base.lines.concat(tri), marks: [{ x: g.x1, y: g.y1 }, { x: g.x2, y: g.y2 }] })), null, 'g' + D.y[0] + g.m + g.c);
      },
      decel(r) {
        const [v0, a] = pick(r, [[10, 2], [10, 2.5], [15, 5], [20, 4], [20, 5], [10, 5], [15, 3]]), t = fix(v0 / a), line = [[0, v0], [t, 0]];
        return withFig(typed('S2.12-decel', 'The graph shows a car braking. Find its deceleration.', 'm/s²', a,
          [['a', 'change in velocity ÷ time'], ['a', '(' + v0 + ' − 0) ÷ ' + num(t)], ['a', num(a) + ' m/s²']]),
          G.chart(Object.assign({}, VT, { lines: [{ pts: line, cls: 'g-line' }] })), G.chart(Object.assign({}, VT, { lines: [{ pts: line, cls: 'g-line' }], marks: [{ x: 0, y: v0 }, { x: t, y: 0 }] })), null, 'de' + v0 + a);
      },
      icept(r) {
        let g; do { g = gradLine(r); } while (!g.c);
        return withFig(typed('S2.12-icept', 'What is the intercept on the y-axis?', g.D.y[1], g.c, null), G.chart(g.base), G.chart(Object.assign({}, g.base, { marks: [{ x: 0, y: g.c }] })),
          'The line crosses the y-axis at ' + num(g.c) + ' ' + g.D.y[1] + '.', 'i' + g.D.y[0] + g.m + g.c);
      },
      means(r) { return fixed(r, 'S2.12-means', [
        ['What does the gradient of a distance-time graph give?', [['The speed', 'The gradient is distance per second: the speed'], ['The acceleration', 'That comes from a velocity-time graph'], ['The distance travelled', 'You read distance straight off the graph']]],
        ['What does the gradient of a velocity-time graph give?', [['The acceleration', 'The gradient is the change in velocity per second'], ['The distance travelled', 'That is the area under the line'], ['The velocity', 'You read velocity straight off the graph']]],
        ['Voltage is plotted against current for a resistor. What does the gradient give?', [['The resistance', 'The gradient is voltage per amp, which is R = V ÷ I'], ['The power', 'Power is voltage × current, not voltage ÷ current'], ['The charge', 'Charge is current × time']]],
        ['A velocity-time graph gets steeper. What does this show?', [['The acceleration is increasing', 'A steeper velocity-time graph means a bigger acceleration'], ['The object is slowing down', 'Its velocity is still rising'], ['The acceleration is steady', 'A steady acceleration gives a straight line']]]]); }
    }
  };

  C['S2.13'] = {
    id: 'S2.13', name: 'Area under a graph', point: 'S2.13',
    T: {
      area(r) {
        const v = pick(r, [4, 6, 8, 10]), t1 = pick(r, [2, 4]), t2 = t1 + pick(r, [2, 4, 6]);
        if (t2 > 10) return this.area(r);
        const shape = [[0, 0], [t1, v], [t2, v]], tri = fix(0.5 * t1 * v), rect = fix((t2 - t1) * v), d = fix(tri + rect);
        return withFig(typed('S2.13-area', 'Find the distance travelled in the first ' + t2 + ' s.', 'm', d,
          [['distance', 'triangle + rectangle'], ['distance', '(½ × ' + t1 + ' × ' + v + ') + (' + (t2 - t1) + ' × ' + v + ')'], ['distance', num(tri) + ' + ' + num(rect)], ['distance', num(d) + ' m']]),
          G.chart(Object.assign({}, VT2, { lines: [{ pts: shape, cls: 'g-line' }] })), G.chart(Object.assign({}, VT2, { area: shape, lines: [{ pts: shape, cls: 'g-line' }, { pts: [[t1, 0], [t1, v]], cls: 'g-alt' }] })), null, 'a' + v + t1 + t2);
      },
      fall(r) {
        const v = pick(r, [4, 6, 8, 10]), t1 = pick(r, [2, 4, 6]), t2 = t1 + pick(r, [2, 4]);
        if (t2 > 10) return this.fall(r);
        const shape = [[0, v], [t1, v], [t2, 0]], rect = fix(t1 * v), tri = fix(0.5 * (t2 - t1) * v), d = fix(rect + tri);
        return withFig(typed('S2.13-fall', 'Find the total distance travelled before it stops.', 'm', d,
          [['distance', 'rectangle + triangle'], ['distance', '(' + t1 + ' × ' + v + ') + (½ × ' + (t2 - t1) + ' × ' + v + ')'], ['distance', num(rect) + ' + ' + num(tri)], ['distance', num(d) + ' m']]),
          G.chart(Object.assign({}, VT2, { lines: [{ pts: shape, cls: 'g-line' }] })), G.chart(Object.assign({}, VT2, { area: shape, lines: [{ pts: shape, cls: 'g-line' }, { pts: [[t1, 0], [t1, v]], cls: 'g-alt' }] })), null, 'f' + v + t1 + t2);
      },
      steady(r) {
        const v = pick(r, [4, 6, 8, 10]), t = pick(r, [4, 6, 8, 10]), line = [[0, v], [t, v]];
        return withFig(typed('S2.13-steady', 'Find the distance travelled in ' + t + ' s.', 'm', v * t, [['distance', 'area under the line'], ['distance', t + ' × ' + v], ['distance', num(v * t) + ' m']]),
          G.chart(Object.assign({}, VT2, { lines: [{ pts: line, cls: 'g-line' }] })), G.chart(Object.assign({}, VT2, { area: line, lines: [{ pts: line, cls: 'g-line' }] })), null, 's' + v + t);
      },
      means(r) { return fixed(r, 'S2.13-means', [
        ['What does the area under a velocity-time graph give?', [['The distance travelled', 'Velocity × time is distance, and that is the area'], ['The acceleration', 'That is the gradient of a velocity-time graph'], ['The average speed', 'You need the distance and the time for that']]],
        ['A velocity-time graph rises in a straight line from 0. How do you find the area under it?', [['½ × base × height', 'The area under the line is a triangle'], ['base × height', 'That is a rectangle: the triangle is half of it'], ['height ÷ base', 'That is the gradient, not the area']]],
        ['How do you find the distance travelled from a velocity-time graph?', [['Find the area under the line', 'The area under a velocity-time graph is the distance'], ['Find the gradient', 'The gradient gives the acceleration'], ['Read the last value', 'That gives the final velocity']]],
        ['Under a velocity-time graph are 40 squares, each worth 5 m. What is the distance?', [['200 m', '40 × 5 m = 200 m'], ['40 m', 'Each square stands for 5 m, not 1 m'], ['8 m', 'Multiply by 5 m per square, don\'t divide']]]]); }
    }
  };

  /* tangents to d = k × t², drawn long, read between two points on grid lines */
  C['S2.14'] = {
    id: 'S2.14', name: 'Gradient of a curve', point: 'S2.14',
    T: {
      tangent(r) {
        const t0 = pick(r, [2, 3, 4]), k = pick(r, [1, 0.5]), d0 = fix(k * t0 * t0), g = fix(2 * k * t0), dt = pick(r, [2, 1].filter(v => d0 - g * v >= 0 && t0 + v <= 5 && d0 + g * v <= 25));
        if (!dt) return this.tangent(r);
        const ax = { big: 1, n: 5, nBig: 5, label: 'Time (s)' }, ay = { big: 5, n: 5, nBig: 5, label: 'Distance (m)' }, a = [t0 - dt, fix(d0 - g * dt)], b = [t0 + dt, fix(d0 + g * dt)];
        if (!onGrid(a[1], ay) || !onGrid(b[1], ay)) return this.tangent(r);
        const curve = Array.from({ length: 41 }, (_, i) => { const x = 5 * i / 40; return [x, k * x * x]; }).filter(p => p[1] <= 25);
        const tan = clipLine(x => d0 + g * (x - t0), 0, 5, 25);
        const base = { x: ax, y: ay, lines: [{ pts: curve, cls: 'g-line' }, { pts: tan, cls: 'g-tan' }], marks: [{ x: t0, y: d0, letter: 'P', pos: 'br' }] };
        return withFig(typed('S2.14-tangent', 'The dashed line is the tangent at P. Find the speed at P.', 'm/s', g,
          [['speed', 'gradient of the tangent'], ['speed', '(' + num(b[1]) + ' − ' + num(a[1]) + ') ÷ (' + num(b[0]) + ' − ' + num(a[0]) + ')'], ['speed', num(fix(b[1] - a[1])) + ' ÷ ' + num(fix(b[0] - a[0]))], ['speed', num(g) + ' m/s']]),
          G.chart(base), G.chart(Object.assign({}, base, { lines: base.lines.concat([{ pts: [a, [b[0], a[1]], b], cls: 'g-alt' }]) })), null, 't' + t0 + k + dt);
      },
      how(r) { return fixed(r, 'S2.14-how', [
        ['How do you find the gradient of a curve at one point?', [['Draw a tangent there and find its gradient', 'A tangent has the same slope as the curve at that point'], ['Join the point to the origin', 'That gives an average from the start, not the gradient at the point'], ['Read the value at that point', 'That gives the y-value, not how steep the curve is']]],
        ['What is a tangent to a curve?', [['A straight line that just touches the curve at one point', 'It touches the curve at one point without crossing it there'], ['A line that crosses the curve twice', 'That is a chord: it gives an average gradient'], ['A line along the x-axis', 'A tangent follows the slope of the curve at the point']]],
        ['Why draw a long tangent to find a gradient?', [['A big triangle gives a more accurate gradient', 'Reading errors are small next to a big triangle'], ['It must reach both axes', 'It only needs to be long enough for a big triangle'], ['A short one gives the wrong unit', 'The unit comes from the axes, not the length']]],
        ['A distance-time curve gets steeper. What does a tangent there give?', [['The speed at that moment', 'The gradient of a distance-time graph is the speed'], ['The distance travelled so far', 'That is read straight off the curve'], ['The average speed from the start', 'That comes from a line from the origin']]]]); }
    }
  };

  C.S2 = { name: 'Data and graphs', points: ['S2.1', 'S2.2', 'S2.3', 'S2.4', 'S2.5', 'S2.6', 'S2.7', 'S2.8', 'S2.9', 'S2.10', 'S2.11', 'S2.12', 'S2.13', 'S2.14'] };
  Object.assign(C.LEVEL, {
    'S2.1': { mean: 1, which: 1, anomaly: 2, two: 3 }, 'S2.2': { chart: 1, sense: 1 }, 'S2.3': { mode: 1, median: 2, freq: 2, chance: 2 }, 'S2.4': { look: 1, most: 2, diff: 2, both: 3 },
    'S2.5': { axis: 1, label: 1 }, 'S2.6': { read: 2, small: 1, plot: 2 }, 'S2.7': { shape: 2, anom: 2, anomVal: 2, best: 3 }, 'S2.8': { rule: 2, scale: 3, step: 3 },
    'S2.9': { read: 1, curve: 1, back: 2, curveBack: 2, change: 2, extend: 3 }, 'S2.10': { words: 1, describe: 2, split: 2, levels: 2, double: 2 }, 'S2.11': { explain: 2, compare: 3, conclude: 3 },
    'S2.12': { means: 1, icept: 1, grad: 2, decel: 2 }, 'S2.13': { means: 1, steady: 1, area: 2, fall: 3 }, 'S2.14': { how: 2, tangent: 3 } });
  const S = (id, name, points, o) => C.star(id, name, points, o, 'Data and graphs');
  Object.assign(C.STARS, {
    K7: S('K7', 'Reading data', ['S2.1', 'S2.2', 'S2.3', 'S2.4'], { choice: 0.5, idCap: 1, hardFirst: true }),
    K8: S('K8', 'Drawing graphs', ['S2.5', 'S2.6', 'S2.7', 'S2.8'], { choice: 0.5, idCap: 1, hardFirst: true }),
    K9: S('K9', 'Describing and explaining graphs', ['S2.9', 'S2.10', 'S2.11'], { choice: 0.5, idCap: 1, groupCap: 1 }),
    K10: S('K10', 'Gradient and area', ['S2.12', 'S2.13', 'S2.14'], { choice: 0.4, idCap: 1 })
  });
})();
