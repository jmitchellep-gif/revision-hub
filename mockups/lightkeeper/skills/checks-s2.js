/* Questions for the S2 Data and graphs skill points, and the four core skill stars built from them (K7 to K10).
   Same shape as checks-s1.js: COSMOS_CHECK[point].T[name](r) -> one skills.js item, COSMOS_CHECK.STARS[K].items(r, mix).
   Graphs and tables are drawn by graph-draw.js (COSMOS_GRAPH.chart, .table); reading a scale and plotting reuse the
   rung 8.3 and 8.4 templates. Values read off a graph sit on grid lines, so every key is exact.
   Skills done by eye (reading a graph, plotting) are taught on the figure with one short sentence, never as written
   working (correction T3b); calculations such as a gradient get working lines (formula, substitute, answer). */
(function () {
  'use strict';
  const C = window.COSMOS_CHECK, G = window.COSMOS_GRAPH, R3 = (window.COSMOS_RUNG || {})['8.3'], R4 = (window.COSMOS_RUNG || {})['8.4'];
  const { pick, shuffle, num, sf, choice, typed, fixed, esc } = C.lib;
  const fix = v => +(+v).toPrecision(10);
  const rint = (r, lo, hi) => lo + Math.floor(r() * (hi - lo + 1));
  const U = '\u00a0';
  /** a figure question: a typed or choice item with its figure, a figure for feedback and one spoken sentence */
  const withFig = (it, fig, figT, say, key) => Object.assign(it, { fig, figT: figT || fig, key }, say != null ? { say } : {});

  /* ================= K7 Reading data ================= */
  /* repeat readings: [quantity, unit, base values, step between close readings, how far the anomaly is] */
  const REPEATS = [
    ['Time for 10 swings', 's', [12.4, 15.2, 18.6, 14.1], 0.1, 1.6], ['Extension', 'cm', [3.2, 4.6, 5.8, 6.4], 0.1, 1.3],
    ['Current', 'A', [0.42, 0.56, 0.64, 0.38], 0.01, 0.14], ['Bounce height', 'cm', [46, 52, 61, 38], 1, 12],
    ['Time to fall', 's', [0.62, 0.71, 0.84], 0.01, 0.2], ['Temperature rise', '°C', [8.4, 9.6, 11.2], 0.1, 2.5]];
  const dpOf = v => (String(v).split('.')[1] || '').length;
  function repeats(r, anomaly) {
    const [q, u, bases, st, gap] = pick(r, REPEATS), b = pick(r, bases), d = dpOf(st);
    for (;;) {
      const close = [rint(r, -1, 1), rint(r, -1, 1), rint(r, -1, 1)].map(k => +(b + k * st).toFixed(d));
      if (new Set(close).size < 2) continue;
      const vals = close.slice(), at = anomaly ? rint(r, 0, 3) : -1, odd = +(b + (r() < 0.5 ? gap : -gap)).toFixed(d);
      if (anomaly) vals.splice(at, 0, odd);
      const raw = close.reduce((a, v) => a + v, 0) / 3, mean = raw.toFixed(d);
      if (Math.abs(+mean - raw) < 1e-9 && r() < 0.7) continue;   // mostly a mean that needs rounding
      const to = d ? 'to ' + d + ' decimal place' + (d > 1 ? 's' : '') : 'to the nearest whole number';
      return { q, u, d, to, vals, at, close, raw, mean, fig: G.table(['Trial', q + ' (' + u + ')'], vals.map((v, i) => [String(i + 1), v.toFixed(d)])) };
    }
  }
  C['S2.1'] = {
    id: 'S2.1', name: 'Means and anomalies', point: 'S2.1',
    T: {
      mean(r) {
        const D = repeats(r, false);
        return withFig(typed('S2.1-mean', 'Find the mean, ' + D.to + '.', D.u, +D.mean,
          [['mean', '(' + D.close.map(v => v.toFixed(D.d)).join(' + ') + ') ÷ 3'], ['mean', num(+D.raw.toPrecision(6)) + ' ' + D.u], ['mean', D.mean + ' ' + D.u]], { exact: D.mean }), D.fig, null, null, 'm' + D.vals.join());
      },
      anomaly(r) {
        const D = repeats(r, true);
        return withFig(typed('S2.1-anom', 'Find the mean without the anomaly, ' + D.to + '.', D.u, +D.mean,
          [['anomaly', 'trial ' + (D.at + 1) + ', ' + D.vals[D.at].toFixed(D.d) + ' ' + D.u], ['mean', '(' + D.close.map(v => v.toFixed(D.d)).join(' + ') + ') ÷ 3'], ['mean', num(+D.raw.toPrecision(6)) + ' ' + D.u], ['mean', D.mean + ' ' + D.u]], { exact: D.mean }),
          D.fig, null, null, 'a' + D.vals.join());
      },
      which(r) {
        const D = repeats(r, true), opts = D.vals.map((v, i) => ['Trial ' + (i + 1), i === D.at ? '' : 'Trial ' + (i + 1) + ' is close to the other readings']);
        const right = opts.splice(D.at, 1)[0];
        return withFig(choice(r, 'S2.1-which', 'Which reading is the anomaly?', [right].concat(opts.slice(0, 3)), 'Trial ' + (D.at + 1) + ' is far from the other readings.'), D.fig, null, null, 'w' + D.vals.join());
      }
    }
  };

  C['S2.2'] = {
    id: 'S2.2', name: 'Sense-check data, bar or line', point: 'S2.2',
    T: {
      chart(r) { return fixed(r, 'S2.2-chart', [
        ['Results: the metal and the time ice takes to melt on it. Which graph?', [['A bar chart'], ['A line graph', 'The metal is a name, not a number, so the points can\'t be joined'], ['A scatter graph with a curve', 'A curve needs numbers on both axes']]],
        ['Results: the voltage and the current. Which graph?', [['A line graph'], ['A bar chart', 'Both are numbers that change smoothly, so plot points and draw a line'], ['A pie chart', 'A pie chart shows parts of a whole']]],
        ['Results: the type of surface and how far a trolley rolls. Which graph?', [['A bar chart'], ['A line graph', 'The surface is a type, not a number'], ['A graph with a curve of best fit', 'A curve needs numbers on both axes']]],
        ['Results: the time and the temperature of cooling water. Which graph?', [['A line graph'], ['A bar chart', 'Time and temperature are numbers that change smoothly'], ['A pie chart', 'A pie chart shows parts of a whole']]],
        ['Results: the colour of light and the current from a solar cell. Which graph?', [['A bar chart'], ['A line graph', 'Colour names are categories, so the bars stand apart'], ['A pie chart', 'A pie chart shows parts of a whole']]],
        ['Results: the length of a wire and its resistance. Which graph?', [['A line graph'], ['A bar chart', 'Length and resistance are both numbers'], ['A pie chart', 'A pie chart shows parts of a whole']]]]); },
      sense(r) { return fixed(r, 'S2.2-sense', [
        ['A student times a pendulum swing as 15 s, 1.6 s and 1.5 s. What should they do?', [['Repeat the 15 s reading: it is about ten times too big'], ['Use all three in the mean', 'The 15 s reading is far from the others, so it is an anomaly'], ['Leave out 1.5 s', '1.5 s and 1.6 s agree; 15 s is the odd one']]],
        ['A student records a walking speed of 140 m/s. What does this show?', [['A slip: walking is about 1.5 m/s'], ['A fast walker', 'That is faster than a racing car'], ['A sensible value', 'People walk at about 1.5 m/s']]],
        ['A thermometer in tap water reads 85 °C. What does this show?', [['Check it: tap water is about 20 °C'], ['The water is safe to drink', 'That doesn\'t answer whether the reading is right'], ['A sensible value', 'Water at 85 °C would scald you']]],
        ['A student finds a 30 cm ruler has a mass of 3 kg. What does this show?', [['A slip: a ruler is about 30 g'], ['A heavy ruler', 'A 3 kg ruler would be as heavy as a big bag of flour'], ['A sensible value', 'A plastic ruler is a few tens of grams']]],
        ['A lamp\'s current reads 20 A on a 1.5 V cell. What does this show?', [['Check it: a small lamp takes well under 1 A'], ['A bright lamp', 'A cell can\'t drive 20 A through a lamp'], ['A sensible value', 'That much current would melt the wires']]]]); }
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
        ['A fair dice is rolled. What is the chance of a 6?', [['1 in 6'], ['1 in 2', 'There are six faces, and only one is a 6'], ['6 in 1', 'A chance can\'t be more than certain']]],
        ['What is the chance that a nucleus decays during one half-life?', [['1 in 2'], ['1 in 4', '1 in 4 is the chance it is still there after two half-lives'], ['Certain', 'Decay is random: only half the nuclei decay in one half-life']]],
        ['A coin is tossed twice. What is the chance of two heads?', [['1 in 4'], ['1 in 2', 'That is for one toss; two tosses give ½ × ½'], ['1 in 3', 'There are four outcomes: HH, HT, TH, TT']]],
        ['A bag holds 3 red and 1 blue counter. What is the chance of blue?', [['1 in 4'], ['1 in 3', 'There are 4 counters in all, not 3'], ['1 in 2', 'Red and blue aren\'t equally likely']]]]); }
    }
  };

  /* data tables: [name, unit, value per row] with real values */
  const MATERIALS = [['aluminium', 2700, 900], ['copper', 8960, 385], ['iron', 7870, 450], ['lead', 11340, 130], ['water', 1000, 4200], ['glass', 2500, 840]];
  const PLANETS = [['Mercury', 3.7, 58], ['Venus', 8.9, 108], ['Earth', 9.8, 150], ['Mars', 3.7, 228], ['Jupiter', 24.8, 778], ['Saturn', 10.4, 1430]];
  function tableOf(r) {
    if (r() < 0.5) { const rows = shuffle(r, MATERIALS.slice()).slice(0, 4);
      return { rows, fig: G.table(['Material', 'Density (kg/m³)', 'Specific heat capacity (J/kg °C)'], rows.map(m => [m[0], num(m[1]), num(m[2])])),
        cols: [['density', 'kg/m³'], ['specific heat capacity', 'J/kg °C']], what: 'material' }; }
    const rows = shuffle(r, PLANETS.filter(p => p[0] !== 'Mars').slice()).slice(0, 4);
    return { rows, fig: G.table(['Planet', 'g (N/kg)', 'Distance from the Sun (million km)'], rows.map(p => [p[0], num(p[1]), num(p[2])])),
      cols: [['g', 'N/kg'], ['distance from the Sun', 'million km']], what: 'planet' };
  }
  C['S2.4'] = {
    id: 'S2.4', name: 'Values from tables', point: 'S2.4',
    T: {
      look(r) {
        const D = tableOf(r), row = pick(r, D.rows), c = rint(r, 0, 1), [name, unit] = D.cols[c];
        return withFig(typed('S2.4-look', 'What is the ' + name + ' for ' + row[0] + '?', unit, row[c + 1], null, { exact: String(row[c + 1]) }), D.fig, null,
          'Find the ' + row[0] + ' row, then read across to the ' + name + ' column: ' + num(row[c + 1]) + ' ' + unit + '.', 'l' + row[0] + c);
      },
      most(r) {
        const D = tableOf(r), c = rint(r, 0, 1), hi = r() < 0.5, [name] = D.cols[c], sorted = D.rows.slice().sort((a, b) => a[c + 1] - b[c + 1]);
        const best = hi ? sorted[3] : sorted[0];
        if (sorted.filter(x => x[c + 1] === best[c + 1]).length > 1) return this.most(r);
        const opts = [[best[0], '']].concat(D.rows.filter(x => x !== best).map(x => [x[0], 'Its ' + name + ' is ' + num(x[c + 1]) + ', ' + (x[c + 1] < best[c + 1] ? 'smaller' : 'larger') + ' than ' + best[0] + '\'s']));
        return withFig(choice(r, 'S2.4-most', 'Which ' + D.what + ' has the ' + (hi ? 'largest ' : 'smallest ') + name + '?', opts, 'Down the ' + name + ' column, ' + best[0] + ' has the ' + (hi ? 'largest' : 'smallest') + ', ' + num(best[c + 1]) + '.'), D.fig, null, null, 'h' + D.rows.map(x => x[0]).join() + c + hi);
      },
      diff(r) {
        const D = tableOf(r), c = rint(r, 0, 1), [name, unit] = D.cols[c], [a, b] = shuffle(r, D.rows.slice()).slice(0, 2), hi = a[c + 1] >= b[c + 1] ? a : b, lo = hi === a ? b : a;
        const v = fix(hi[c + 1] - lo[c + 1]);
        if (!v) return this.diff(r);
        return withFig(typed('S2.4-diff', 'How much bigger is the ' + name + ' for ' + hi[0] + ' than for ' + lo[0] + '?', unit, v,
          [['difference', num(hi[c + 1]) + ' − ' + num(lo[c + 1])], ['difference', num(v) + ' ' + unit]], { exact: String(v) }), D.fig, null, null, 'd' + hi[0] + lo[0] + c);
      }
    }
  };

  /* ================= K8 Drawing graphs ================= */
  /* experiments: [what is changed, what is measured, a control], each [name, unit] */
  const EXPTS = [
    [['voltage', 'V'], ['current', 'A'], 'the length of the wire'], [['force', 'N'], ['extension', 'cm'], 'the spring'],
    [['length of wire', 'cm'], ['resistance', 'Ω'], 'the thickness of the wire'], [['height of the ramp', 'cm'], ['speed', 'm/s'], 'the trolley'],
    [['mass', 'kg'], ['acceleration', 'm/s²'], 'the force'], [['time', 's'], ['temperature', '°C'], 'the mass of water'],
    [['distance from the lamp', 'cm'], ['current', 'A'], 'the solar cell'], [['thickness of absorber', 'mm'], ['count rate', 'counts/min'], 'the source']];
  const cap = s => s[0].toUpperCase() + s.slice(1);
  const WRONGU = { V: 'A', A: 'V', N: 'kg', cm: 'cm²', 'Ω': 'V', 'm/s': 'm', 'm/s²': 'm/s', s: 'm', '°C': '°', 'kg': 'N', '°': '°C', mm: 'mm²', 'counts/min': 'counts' };
  C['S2.5'] = {
    id: 'S2.5', name: 'Axes and labels', point: 'S2.5',
    T: {
      axis(r) {
        const [iv, dv, ctl] = pick(r, EXPTS);
        return Object.assign(choice(r, 'S2.5-axis', 'You change the ' + iv[0] + ' and measure the ' + dv[0] + '. Which goes on the x-axis?',
          [[cap(iv[0]), ''], [cap(dv[0]), 'The ' + dv[0] + ' is measured, so it goes up the y-axis'], [cap(ctl), 'That is kept the same, so it isn\'t plotted']], 'What you change goes along the x-axis.'), { key: 'ax' + iv[0] });
      },
      label(r) {
        const [iv, dv] = pick(r, EXPTS), q = r() < 0.5 ? iv : dv;
        return Object.assign(choice(r, 'S2.5-label', 'Which is the best label for the ' + q[0] + ' axis?',
          [[cap(q[0]) + ' (' + q[1] + ')', ''], [cap(q[0]), 'The label needs the unit too'], [q[1], 'Name the quantity as well as its unit'], [cap(q[0]) + ' (' + WRONGU[q[1]] + ')', cap(q[0]) + ' is measured in ' + q[1] + ', not ' + WRONGU[q[1]]]], 'A label gives the quantity and its unit.'), { key: 'lb' + q[0] });
      }
    }
  };
  // reading a scale and plotting, from rungs 8.3 and 8.4
  const rungItem = (it, id, key) => Object.assign(it, { id, key });
  C['S2.6'] = {
    id: 'S2.6', name: 'Read scales and plot points', point: 'S2.6',
    T: {
      read(r) { const it = R3.templates.point(r, r() < 0.5 ? 'x' : 'y', r() < 0.5 ? 'whole' : 'dec'); return rungItem(it, 'S2.6-read', 'rd' + it.stem + it.answer + it.sc); },
      small(r) { const it = R3.templates.small(r, 'dec'); return rungItem(it, 'S2.6-small', 'sm' + it.sc + it.unit); },
      plot(r) { return Object.assign(R4.templates.place(r), { id: 'S2.6-plot' }); }   // its key is the right cross, which marks it
    }
  };

  /* best fit: three small copies of the same points, each with one line */
  function bestFitSet(r) {
    const m = pick(r, [1, 1.5, 2]), c = pick(r, [0, 1, 2]), noise = shuffle(r, [0.5, -0.5, 0.4, -0.4, 0.3]).map(v => v * (r() < 0.5 ? 1 : -1));
    const pts = [1, 2, 3, 4, 5].map((x, i) => [x, +(m * x + c + noise[i]).toFixed(1)]);
    // least squares line
    const mx = 3, my = pts.reduce((a, p) => a + p[1], 0) / 5, sxy = pts.reduce((a, p) => a + (p[0] - mx) * (p[1] - my), 0), sxx = 10, b = sxy / sxx, a0 = my - b * mx;
    const ends = f => [[0.5, f(0.5)], [5.5, f(5.5)]];
    const best = ends(x => a0 + b * x), dots = pts.slice(), fl = (p, q) => ends(x => p[1] + (q[1] - p[1]) / (q[0] - p[0]) * (x - p[0]));
    const firstLast = fl(pts[0], pts[4]), origin = [[0, 0], [5.5, 5.5 * my / mx]];
    return { pts, best, slips: [[dots, 'It joins the dots: a line of best fit is one smooth line'], [firstLast, 'It goes through the first and last points, not the middle of them all'],
      [origin, c ? 'It is forced through the origin, but the points don\'t head for 0' : null]].filter(s => s[1]), key: pts.join() };
  }
  function triple(lines) {
    const ax = { mini: true, x: { big: 1, n: 2, nBig: 6, label: '' }, y: { big: 2, n: 2, nBig: 7, label: '' } };
    return '<div class="trio">' + lines.map(l => '<figure><figcaption>' + l.letter + '</figcaption>' +
      G.chart(Object.assign({}, ax, { pts: l.pts, lines: [{ pts: l.line, cls: 'g-line' }] })) + '</figure>').join('') + '</div>';
  }
  C['S2.7'] = {
    id: 'S2.7', name: 'Lines and curves of best fit', point: 'S2.7',
    T: {
      best(r) {
        const D = bestFitSet(r), two = shuffle(r, D.slips.slice()).slice(0, 2), all = shuffle(r, [[D.best, '']].concat(two)), L = 'ABC';
        const k = all.findIndex(x => x[1] === ''), it = { id: 'S2.7-best', type: 'choice', stem: 'Which graph shows the line of best fit?', answer: L[k], texts: false, say: 'A line of best fit runs through the middle of the points, with about as many above as below.',
          opts: all.map((x, i) => ({ k: L[i], t: L[i], fig: '', why: x[1] })) };
        return withFig(it, triple(all.map((x, i) => ({ letter: L[i], pts: D.pts, line: x[0] }))), null, null, 'b' + D.key);
      },
      shape(r) { return fixed(r, 'S2.7-shape', [
        ['The points rise steeply, then level off. What line do you draw?', [['A smooth curve through the middle of the points'], ['A straight line of best fit', 'The points bend, so a straight line misses most of them'], ['Straight lines joining each point', 'Join-the-dots lines aren\'t a line of best fit']]],
        ['The points lie close to a straight line. What line do you draw?', [['One straight line through the middle of the points'], ['A smooth curve through every point', 'A best fit line doesn\'t have to pass through every point'], ['Straight lines joining each point', 'Join-the-dots lines aren\'t a line of best fit']]],
        ['One point is far from the line the others make. What do you do?', [['Draw the line through the others and ignore that one'], ['Bend the line to pass through it', 'An anomaly shouldn\'t pull the line away from the rest'], ['Start again with new axes', 'The axes are fine: only the line needs care']]]]); }
    }
  };

  /* choosing a scale: the biggest value, the big squares there are, and the easy step (1, 2 or 5 × a power of ten) that fits */
  const NICE = [0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500];
  C['S2.8'] = {
    id: 'S2.8', name: 'Choose a scale', point: 'S2.8',
    T: {
      scale(r) {
        const [q, u] = pick(r, [['force', 'N'], ['current', 'A'], ['time', 's'], ['temperature', '°C'], ['distance', 'cm'], ['voltage', 'V']]);
        const nb = pick(r, [5, 6, 8]), step = pick(r, NICE.filter(v => v >= 1 || u === 'A' || u === 'V')), max = fix(step * (nb - 1) + step * pick(r, [0.2, 0.4, 0.6]));
        const raw = fix(max / nb), lo = NICE[NICE.indexOf(step) - 1], hi = NICE[NICE.indexOf(step) + 1];
        if (!lo || !hi || Math.abs(raw - step) < 1e-9 || max <= step * (nb - 1)) return this.scale(r);
        const opts = [[num(step) + ' ' + u, ''], [num(hi) + ' ' + u, 'Then ' + num(max) + ' ' + u + ' fills less than half the grid'], [num(lo) + ' ' + u, 'Then ' + nb + ' squares only reach ' + num(fix(lo * nb)) + ' ' + u]];
        if (Math.abs(raw - Math.round(raw)) > 1e-9) opts.push([num(+raw.toPrecision(3)) + ' ' + u, 'Use an easy step, such as 1, 2 or 5, so points are easy to plot']);
        return Object.assign(choice(r, 'S2.8-scale', 'The data go up to ' + num(max) + ' ' + u + '. What should each of the ' + nb + ' big squares be worth?', opts,
          'Choose the smallest easy step (1, 2, 5, 10 …) that still fits ' + num(max) + ' ' + u + ' on ' + nb + ' squares.'), { key: 'sc' + max + nb });
      },
      rule(r) { return fixed(r, 'S2.8-rule', [
        ['What makes a good scale on a graph?', [['The points fill more than half the grid'], ['Each big square is worth 3', 'Steps of 3 are hard to read: use 1, 2 or 5'], ['The scale changes part way along the axis', 'A scale goes up in equal steps all the way along']]],
        ['Why are steps of 3 a poor choice for a scale?', [['Points between the lines are hard to place'], ['They make the graph too big', 'The step doesn\'t change the size of the grid'], ['Exams don\'t allow them', 'They are allowed, but they make plotting slips likely']]]]); }
    }
  };

  /* ================= K9 Describing and explaining graphs ================= */
  /* lines on a grid: [x quantity, y quantity, x axis, y axis, f, kind] where f gives y on grid points */
  const LINES = [
    { x: ['time', 's'], y: ['distance', 'm'], ax: { big: 1, n: 5, nBig: 5 }, ay: { big: 5, n: 5, nBig: 5 }, f: x => 5 * x, kind: 'prop', to: 5 },
    { x: ['force', 'N'], y: ['extension', 'cm'], ax: { big: 2, n: 5, nBig: 5 }, ay: { big: 1, n: 5, nBig: 5 }, f: x => 0.5 * x, kind: 'prop', to: 10 },
    { x: ['time', 's'], y: ['speed', 'm/s'], ax: { big: 1, n: 5, nBig: 5 }, ay: { big: 5, n: 5, nBig: 6 }, f: x => 2 + 5 * x, kind: 'lin', to: 5 },
    { x: ['length', 'cm'], y: ['resistance', 'Ω'], ax: { big: 20, n: 5, nBig: 5 }, ay: { big: 1, n: 5, nBig: 6 }, f: x => 1 + 0.05 * x, kind: 'lin', to: 100 },
    { x: ['time', 's'], y: ['temperature', '°C'], ax: { big: 100, n: 5, nBig: 5 }, ay: { big: 10, n: 5, nBig: 6 }, f: x => 60 - 0.1 * x, kind: 'dec', to: 500 },
    { x: ['time', 's'], y: ['distance', 'm'], ax: { big: 1, n: 5, nBig: 5 }, ay: { big: 5, n: 5, nBig: 6 }, f: x => x * x, kind: 'curveUp', to: 5 },
    { x: ['current', 'A'], y: ['voltage', 'V'], ax: { big: 0.2, n: 5, nBig: 5 }, ay: { big: 2, n: 5, nBig: 6 }, f: x => 10 * x, kind: 'prop', to: 1 }];
  const lab = q => cap(q[0]) + ' (' + q[1] + ')';
  const lineFig = (D, extra) => G.chart(Object.assign({ x: Object.assign({ label: lab(D.x) }, D.ax), y: Object.assign({ label: lab(D.y) }, D.ay),
    lines: [{ pts: Array.from({ length: 41 }, (_, i) => { const x = D.to * i / 40; return [x, D.f(x)]; }), cls: 'g-line' }] }, extra || {}));
  const onGrid = (v, ax) => Math.abs(v / (ax.big / ax.n) - Math.round(v / (ax.big / ax.n))) < 1e-9;
  C['S2.9'] = {
    id: 'S2.9', name: 'Read values off a graph', point: 'S2.9',
    T: {
      read(r) {
        const D = pick(r, LINES), xs = []; for (let k = 1; k < D.to / (D.ax.big / D.ax.n); k++) { const x = fix(k * D.ax.big / D.ax.n), y = fix(D.f(x)); if (onGrid(y, D.ay)) xs.push(x); }
        if (!xs.length) return this.read(r);
        const x = pick(r, xs), y = fix(D.f(x));
        return withFig(typed('S2.9-read', 'Use the graph. What is the ' + D.y[0] + ' when the ' + D.x[0] + ' is ' + num(x) + ' ' + D.x[1] + '?', D.y[1], y, null),
          lineFig(D), lineFig(D, { guides: [[x, y]] }), 'Go up from ' + num(x) + ' ' + D.x[1] + ' to the line, then across: ' + num(y) + ' ' + D.y[1] + '.', 'r' + D.y[0] + x);
      },
      back(r) {
        const D = pick(r, LINES.filter(l => l.kind !== 'dec')), ys = []; for (let k = 1; k < D.to / (D.ax.big / D.ax.n); k++) { const x = fix(k * D.ax.big / D.ax.n), y = fix(D.f(x)); if (onGrid(y, D.ay)) ys.push([x, y]); }
        if (!ys.length) return this.back(r);
        const [x, y] = pick(r, ys);
        return withFig(typed('S2.9-back', 'Use the graph. What is the ' + D.x[0] + ' when the ' + D.y[0] + ' is ' + num(y) + ' ' + D.y[1] + '?', D.x[1], x, null),
          lineFig(D), lineFig(D, { guides: [[x, y]] }), 'Go across from ' + num(y) + ' ' + D.y[1] + ' to the line, then down: ' + num(x) + ' ' + D.x[1] + '.', 'b' + D.y[0] + y);
      },
      extend(r) {
        const D = pick(r, LINES.filter(l => l.kind === 'prop' || l.kind === 'lin')), stop = fix(D.to * 0.6), sm = D.ax.big / D.ax.n, xs = [];
        for (let k = Math.ceil(stop / sm) + 2; k < D.to / sm; k++) { const x = fix(k * sm), y = fix(D.f(x)); if (onGrid(y, D.ay)) xs.push(x); }
        if (!xs.length) return this.extend(r);
        const x = pick(r, xs), y = fix(D.f(x)), drawn = Array.from({ length: 2 }, (_, i) => { const v = stop * i; return [v, D.f(v)]; });
        const fig = G.chart({ x: Object.assign({ label: lab(D.x) }, D.ax), y: Object.assign({ label: lab(D.y) }, D.ay), lines: [{ pts: drawn, cls: 'g-line' }] });
        const figT = G.chart({ x: Object.assign({ label: lab(D.x) }, D.ax), y: Object.assign({ label: lab(D.y) }, D.ay), lines: [{ pts: drawn, cls: 'g-line' }, { pts: [[stop, D.f(stop)], [D.to, D.f(D.to)]], cls: 'g-alt' }], guides: [[x, y]] });
        return withFig(typed('S2.9-extend', 'Extend the line. What is the ' + D.y[0] + ' at ' + num(x) + ' ' + D.x[1] + '?', D.y[1], y, null), fig, figT,
          'Carry the straight line on with a ruler, then read it at ' + num(x) + ' ' + D.x[1] + ': ' + num(y) + ' ' + D.y[1] + '.', 'e' + D.y[0] + x);
      }
    }
  };

  const DESCRIBE = {
    prop: (D) => [['The ' + D.y[0] + ' is directly proportional to the ' + D.x[0], ''], ['As the ' + D.x[0] + ' increases, the ' + D.y[0] + ' increases less and less', 'The line is straight, so it rises by the same amount each time'], ['The ' + D.y[0] + ' is inversely proportional to the ' + D.x[0], 'Inversely proportional would fall as the ' + D.x[0] + ' rises']],
    lin: (D) => [['As the ' + D.x[0] + ' increases, the ' + D.y[0] + ' increases steadily', ''], ['The ' + D.y[0] + ' is directly proportional to the ' + D.x[0], 'The line doesn\'t go through the origin, so it isn\'t proportional'], ['The ' + D.y[0] + ' increases faster and faster', 'The line is straight, so the rise is the same each time']],
    dec: (D) => [['As the ' + D.x[0] + ' increases, the ' + D.y[0] + ' decreases steadily', ''], ['The ' + D.y[0] + ' is inversely proportional to the ' + D.x[0], 'Inversely proportional gives a curve, not a straight line'], ['The ' + D.y[0] + ' decreases more and more slowly', 'The line is straight, so it falls by the same amount each time']],
    curveUp: (D) => [['As the ' + D.x[0] + ' increases, the ' + D.y[0] + ' increases faster and faster', ''], ['The ' + D.y[0] + ' is directly proportional to the ' + D.x[0], 'Proportional needs a straight line through the origin'], ['The ' + D.y[0] + ' increases steadily', 'The line gets steeper, so the rise grows each time']]
  };
  C['S2.10'] = {
    id: 'S2.10', name: 'Describe a relationship', point: 'S2.10',
    T: {
      describe(r) {
        const D = pick(r, LINES);
        return withFig(choice(r, 'S2.10-describe', 'Which describes the graph best?', DESCRIBE[D.kind](D), ''), lineFig(D), null, null, 'd' + D.y[0] + D.kind + D.x[0]);
      },
      words(r) { return fixed(r, 'S2.10-words', [
        ['What does "directly proportional" need on a graph?', [['A straight line through the origin'], ['Any straight line', 'A straight line that misses the origin is linear, not proportional'], ['A line that goes up', 'A curve can go up without being proportional']]],
        ['Doubling the force doubles the extension. Which word fits?', [['Directly proportional'], ['Inversely proportional', 'Inversely would halve the extension'], ['Exponential', 'That is for things that multiply by the same factor each step']]],
        ['A graph is straight but crosses the y-axis at 4. Which word fits?', [['Linear'], ['Directly proportional', 'Proportional lines go through the origin'], ['Inversely proportional', 'Inversely proportional falls as x rises, in a curve']]]]); }
    }
  };

  C['S2.11'] = {
    id: 'S2.11', name: 'Explain and conclude', point: 'S2.11',
    T: {
      conclude(r) {
        const set = pick(r, [
          [['Length of wire (cm)', 'Resistance (Ω)'], [['20', '0.6'], ['40', '1.2'], ['60', '1.8'], ['80', '2.4']], [['Resistance is directly proportional to length'], ['Longer wires have less resistance', 'The resistance rises as the length rises'], ['Resistance doesn\'t depend on length', 'It changes each time the length changes']]],
          [['Mass (kg)', 'Acceleration (m/s²)'], [['1', '6.0'], ['2', '3.0'], ['3', '2.0'], ['4', '1.5']], [['Doubling the mass halves the acceleration'], ['Acceleration is directly proportional to mass', 'The acceleration falls as the mass rises'], ['The mass has no effect', 'The acceleration changes with each mass']]],
          [['Surface', 'Stopping distance (m)'], [['ice', '42'], ['wet road', '24'], ['dry road', '18']], [['The less grip, the further the car slides'], ['Dry roads give the longest stopping distance', 'Dry road gave the shortest distance'], ['The surface makes no difference', 'The distances are very different']]],
          [['Thickness of aluminium (mm)', 'Count rate (counts/min)'], [['0', '820'], ['1', '410'], ['2', '205'], ['3', '102']], [['Each extra 1 mm halves the count rate'], ['The count rate falls by 410 each time', 'It falls by 410, then 205, then 103: it halves'], ['Aluminium has no effect', 'The count rate falls as the aluminium gets thicker']]]]);
        return withFig(choice(r, 'S2.11-conclude', 'Which conclusion do these results support?', set[2], ''), G.table(set[0], set[1]), null, null, 'c' + set[0][0]);
      },
      explain(r) { return fixed(r, 'S2.11-explain', [
        ['A speed-time graph is flat. What is the object doing?', [['Moving at a steady speed'], ['Standing still', 'A flat distance-time graph means still; a flat speed-time graph means steady speed'], ['Slowing down', 'Slowing down would make the line fall']]],
        ['A distance-time graph gets steeper. What is the object doing?', [['Speeding up'], ['Slowing down', 'A steeper line covers more distance each second'], ['Moving at a steady speed', 'Steady speed gives a straight line']]],
        ['A current-voltage graph for a lamp curves over. What does this show?', [['Its resistance rises as it gets hotter'], ['Its resistance falls', 'Each extra volt gives less extra current, so resistance rises'], ['It obeys Ohm\'s law', 'Ohm\'s law gives a straight line through the origin']]]]); }
    }
  };

  /* ================= K10 Gradient and area ================= */
  /* straight lines whose two read points sit on grid lines: [x, y, gradient unit, what the gradient means] */
  const GRADS = [
    { x: ['time', 's'], y: ['distance', 'm'], gu: 'm/s', ax: { big: 2, n: 5, nBig: 5 }, ay: { big: 10, n: 5, nBig: 5 }, m: [2, 3, 4, 5], c: [0, 4, 6] },
    { x: ['time', 's'], y: ['speed', 'm/s'], gu: 'm/s²', ax: { big: 2, n: 5, nBig: 5 }, ay: { big: 5, n: 5, nBig: 5 }, m: [1, 1.5, 2], c: [0, 2, 4] },
    { x: ['current', 'A'], y: ['voltage', 'V'], gu: 'Ω', ax: { big: 0.1, n: 5, nBig: 5 }, ay: { big: 2, n: 5, nBig: 5 }, m: [10, 20], c: [0] }];
  function gradLine(r) {
    for (;;) {
      const D = pick(r, GRADS), m = pick(r, D.m), c = pick(r, D.c), sx = D.ax.big / D.ax.n, xmax = D.ax.big * D.ax.nBig, ymax = D.ay.big * D.ay.nBig;
      const f = x => fix(m * x + c), xs = []; for (let k = 1; k * sx <= xmax; k++) { const x = fix(k * sx); if (f(x) <= ymax && onGrid(f(x), D.ay)) xs.push(x); }
      if (xs.length < 3) continue;
      const x1 = xs[Math.floor(xs.length * 0.2)], x2 = xs[xs.length - 1], y1 = f(x1), y2 = f(x2), xe = Math.min(xmax, fix((ymax - c) / m));
      return { D, m, c, f, x1, x2, y1, y2, xe, base: { x: Object.assign({ label: lab(D.x) }, D.ax), y: Object.assign({ label: lab(D.y) }, D.ay), lines: [{ pts: [[0, c], [xe, f(xe)]], cls: 'g-line' }] } };
    }
  }
  C['S2.12'] = {
    id: 'S2.12', name: 'Gradient and intercept', point: 'S2.12',
    T: {
      grad(r) {
        const g = gradLine(r), D = g.D, tri = [{ pts: [[g.x1, g.y1], [g.x2, g.y1], [g.x2, g.y2]], cls: 'g-alt' }];
        return withFig(typed('S2.12-grad', 'Find the gradient of the line.', D.gu, g.m,
          [['gradient', 'change in y ÷ change in x'], ['gradient', '(' + num(g.y2) + ' − ' + num(g.y1) + ') ÷ (' + num(g.x2) + ' − ' + num(g.x1) + ')'], ['gradient', num(g.m) + ' ' + D.gu]]),
          G.chart(g.base), G.chart(Object.assign({}, g.base, { lines: g.base.lines.concat(tri), marks: [{ x: g.x1, y: g.y1 }, { x: g.x2, y: g.y2 }] })), null, 'g' + D.y[0] + g.m + g.c);
      },
      icept(r) {
        let g; do { g = gradLine(r); } while (!g.c);
        return withFig(typed('S2.12-icept', 'What is the intercept on the y-axis?', g.D.y[1], g.c, null), G.chart(g.base), G.chart(Object.assign({}, g.base, { marks: [{ x: 0, y: g.c }] })),
          'The line crosses the y-axis at ' + num(g.c) + ' ' + g.D.y[1] + '.', 'i' + g.D.y[0] + g.m + g.c);
      },
      means(r) { return fixed(r, 'S2.12-means', [
        ['What does the gradient of a distance-time graph give?', [['The speed'], ['The acceleration', 'That comes from a speed-time graph'], ['The distance travelled', 'You read distance straight off the graph']]],
        ['What does the gradient of a speed-time graph give?', [['The acceleration'], ['The distance travelled', 'That is the area under the line'], ['The speed', 'You read speed straight off the graph']]],
        ['Voltage is plotted against current for a resistor. What does the gradient give?', [['The resistance'], ['The power', 'Power is voltage × current, not voltage ÷ current'], ['The charge', 'Charge is current × time']]]]); }
    }
  };

  /* speed-time graphs whose corners sit on grid lines */
  C['S2.13'] = {
    id: 'S2.13', name: 'Area under a graph', point: 'S2.13',
    T: {
      area(r) {
        const v = pick(r, [4, 6, 8, 10]), t1 = pick(r, [2, 4]), t2 = t1 + pick(r, [2, 4, 6]), ax = { big: 2, n: 5, nBig: 5, label: 'Time (s)' }, ay = { big: 2, n: 5, nBig: 6, label: 'Speed (m/s)' };
        if (t2 > 10) return this.area(r);
        const shape = [[0, 0], [t1, v], [t2, v]], tri = fix(0.5 * t1 * v), rect = fix((t2 - t1) * v), d = fix(tri + rect);
        return withFig(typed('S2.13-area', 'Find the distance travelled in the first ' + t2 + ' s.', 'm', d,
          [['distance', 'triangle + rectangle'], ['distance', '(½ × ' + t1 + ' × ' + v + ') + (' + (t2 - t1) + ' × ' + v + ')'], ['distance', num(tri) + ' + ' + num(rect)], ['distance', num(d) + ' m']]),
          G.chart({ x: ax, y: ay, lines: [{ pts: shape, cls: 'g-line' }] }), G.chart({ x: ax, y: ay, area: shape, lines: [{ pts: shape, cls: 'g-line' }, { pts: [[t1, 0], [t1, v]], cls: 'g-alt' }] }), null, 'a' + v + t1 + t2);
      },
      steady(r) {
        const v = pick(r, [3, 5, 6, 8, 10]), t = pick(r, [4, 6, 8, 10]), ax = { big: 2, n: 5, nBig: 5, label: 'Time (s)' }, ay = { big: 2, n: 5, nBig: 6, label: 'Speed (m/s)' }, line = [[0, v], [t, v]];
        return withFig(typed('S2.13-steady', 'Find the distance travelled in ' + t + ' s.', 'm', v * t, [['distance', 'area under the line'], ['distance', t + ' × ' + v], ['distance', num(v * t) + ' m']]),
          G.chart({ x: ax, y: ay, lines: [{ pts: line, cls: 'g-line' }] }), G.chart({ x: ax, y: ay, area: line, lines: [{ pts: line, cls: 'g-line' }] }), null, 's' + v + t);
      },
      means(r) { return fixed(r, 'S2.13-means', [
        ['What does the area under a speed-time graph give?', [['The distance travelled'], ['The acceleration', 'That is the gradient of a speed-time graph'], ['The average speed', 'You need the distance and the time for that']]],
        ['How do you find the area under a sloping straight line from 0?', [['½ × base × height'], ['base × height', 'That is a rectangle: the triangle is half of it'], ['height ÷ base', 'That is the gradient, not the area']]]]); }
    }
  };

  /* tangents to d = k × t², drawn between two points on grid lines */
  C['S2.14'] = {
    id: 'S2.14', name: 'Gradient of a curve', point: 'S2.14',
    T: {
      tangent(r) {
        const t0 = pick(r, [2, 3, 4]), k = pick(r, [1, 0.5]), d0 = fix(k * t0 * t0), g = fix(2 * k * t0), dt = pick(r, [1, 2].filter(v => d0 - g * v >= 0 && t0 + v <= 5));
        if (!dt) return this.tangent(r);
        const ax = { big: 1, n: 5, nBig: 5, label: 'Time (s)' }, ay = { big: 5, n: 5, nBig: 6, label: 'Distance (m)' }, a = [t0 - dt, fix(d0 - g * dt)], b = [t0 + dt, fix(d0 + g * dt)];
        if (b[1] > 30 || !onGrid(a[1], ay) || !onGrid(b[1], ay)) return this.tangent(r);
        const curve = Array.from({ length: 41 }, (_, i) => { const x = 5 * i / 40; return [x, k * x * x]; }).filter(p => p[1] <= 30);
        const base = { x: ax, y: ay, lines: [{ pts: curve, cls: 'g-line' }, { pts: [a, b], cls: 'g-tan' }], marks: [{ x: t0, y: d0, letter: 'P' }] };
        return withFig(typed('S2.14-tangent', 'The dashed line is the tangent at P. Find the speed at P.', 'm/s', g,
          [['speed', 'gradient of the tangent'], ['speed', '(' + num(b[1]) + ' − ' + num(a[1]) + ') ÷ (' + num(b[0]) + ' − ' + num(a[0]) + ')'], ['speed', num(g) + ' m/s']]),
          G.chart(base), G.chart(Object.assign({}, base, { lines: base.lines.concat([{ pts: [a, [b[0], a[1]], b], cls: 'g-alt' }]) })), null, 't' + t0 + k + dt);
      },
      how(r) { return fixed(r, 'S2.14-how', [
        ['How do you find the gradient of a curve at one point?', [['Draw a tangent there and find its gradient'], ['Join the point to the origin', 'That gives an average from the start, not the gradient at the point'], ['Read the value at that point', 'That gives the y-value, not how steep the curve is']]],
        ['What is a tangent to a curve?', [['A straight line that just touches the curve at one point'], ['A line that crosses the curve twice', 'That is a chord: it gives an average gradient'], ['A line along the x-axis', 'A tangent follows the slope of the curve at the point']]]]); }
    }
  };

  C.S2 = { name: 'Data and graphs', points: ['S2.1', 'S2.2', 'S2.3', 'S2.4', 'S2.5', 'S2.6', 'S2.7', 'S2.8', 'S2.9', 'S2.10', 'S2.11', 'S2.12', 'S2.13', 'S2.14'] };
  Object.assign(C.LEVEL, {
    'S2.1': { mean: 1, which: 1, anomaly: 2 }, 'S2.2': { chart: 1, sense: 2 }, 'S2.3': { mode: 1, median: 2, freq: 2, chance: 2 }, 'S2.4': { look: 1, most: 2, diff: 3 },
    'S2.5': { axis: 1, label: 1 }, 'S2.6': { read: 2, small: 1, plot: 2 }, 'S2.7': { shape: 2, best: 3 }, 'S2.8': { rule: 2, scale: 3 },
    'S2.9': { read: 1, back: 2, extend: 3 }, 'S2.10': { words: 2, describe: 2 }, 'S2.11': { explain: 2, conclude: 3 },
    'S2.12': { means: 1, icept: 1, grad: 2 }, 'S2.13': { means: 1, steady: 2, area: 3 }, 'S2.14': { how: 2, tangent: 3 } });
  const S = (id, name, points, o) => C.star(id, name, points, o, 'Data and graphs');
  Object.assign(C.STARS, {
    K7: S('K7', 'Reading data', ['S2.1', 'S2.2', 'S2.3', 'S2.4'], { choice: 0.5 }),
    K8: S('K8', 'Drawing graphs', ['S2.5', 'S2.6', 'S2.7', 'S2.8'], { choice: 0.7, idCap: 3 }),
    K9: S('K9', 'Describing and explaining graphs', ['S2.9', 'S2.10', 'S2.11'], { choice: 0.5 }),
    K10: S('K10', 'Gradient and area', ['S2.12', 'S2.13', 'S2.14'], { choice: 0.4 })
  });
})();
