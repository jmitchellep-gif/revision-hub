/* Questions for the S1 Calculations skill points, with fresh numbers each time, and the core skill stars built from them.
   window.COSMOS_CHECK[point].T = question templates, each T[name](r) -> one item   r = a seeded random number function (skills.js)
   window.COSMOS_CHECK.STARS[K3].items(r, [recall, apply, stretch]) -> that star's Star check (10) or quick check (5), mixing its points
   Each item is a skills.js item ('num' or 'choice') with an id of its own (point-template) so a missed question can
   come back later with new numbers, and no figure: these are worked without a graph.
   Equations and symbols follow Pearson's 4PH1 equation list (as in tools.js). */
(function () {
  'use strict';
  const C = window.COSMOS_CHECK = window.COSMOS_CHECK || {};
  C.fmt = v => num(v);
  const pick = (r, a) => a[Math.floor(r() * a.length)];
  function shuffle(r, a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  /** a number as written in an answer: no float noise, no trailing zeros */
  const num = v => { const s = (+(+v).toPrecision(12)).toString(), [w, d] = s.split('.');   // 6 800 000: groups of three past 9999, as in exam papers
    return (Math.abs(+v) >= 10000 ? w.replace(/\B(?=(\d{3})+$)/g, '\u00a0') : w) + (d ? '.' + d : ''); };
  const sf = (v, n) => +(+v).toPrecision(n);
  const sup = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  const pow10 = p => '10' + String(p).replace(/./g, c => sup[c]);
  /** standard form text, e.g. 6.5 × 10⁻⁷ */
  function sform(v) { const p = Math.floor(Math.log10(Math.abs(v)) + 1e-9), m = sf(v / Math.pow(10, p), 3); return num(m) + ' × ' + pow10(p); }
  /** a choice item: opts = [[text, why], ...], the first is right; letters are shuffled */
  function choice(r, id, stem, opts, say) {
    const o = shuffle(r, opts.map((x, i) => ({ t: x[0], why: x[1], ok: i === 0 })));
    return { id, type: 'choice', stem, opts: o.map((x, i) => ({ k: 'ABCD'[i], t: x.t, fig: '<span class="ctext">' + supHTML(esc(/\d/.test(x.t) ? x.t.replace(/ /g, '\u00a0') : x.t)) + '</span>', why: x.why })),
      answer: 'ABCD'[o.findIndex(x => x.ok)], say, texts: true };
  }
  /** superscript digits drawn as <sup>, so every digit of a power has the same size (some fonts lack ⁻ and ⁴ to ⁹) */
  const SUPS = '⁻⁰¹²³⁴⁵⁶⁷⁸⁹', PLAIN = '−0123456789';
  function supHTML(h) { return h.replace(/(?<![\d.])10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (m, p) => /^[²³]$/.test(p) ? m : '10<sup>' + [...p].map(c => PLAIN[SUPS.indexOf(c)]).join('') + '</sup>'); }
  C.supHTML = supHTML;
  function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
  /* ---- S1.1 symbols and units from the equation sheet ---- */
  // [symbol, quantity, unit, unit name]
  const PLURAL = { hertz: 'hertz' }, unitTxt = s => s[2] + (s[3] ? ' (' + s[3] + ')' : '');
  // quantities too close to offer as the wrong choice for each other
  const NEAR = [['t', 'T'], ['d', 'h'], ['d', 'λ'], ['h', 'λ'], ['v', 'a'], ['W', 'E'], ['a', 'g']];
  const near = (a, b) => NEAR.some(n => n.indexOf(a) >= 0 && n.indexOf(b) >= 0);
  const SYM = [
    ['I', 'current', 'A', 'amp'], ['V', 'voltage', 'V', 'volt'], ['R', 'resistance', 'Ω', 'ohm'], ['P', 'power', 'W', 'watt'],
    ['Q', 'charge', 'C', 'coulomb'], ['E', 'energy transferred', 'J', 'joule'], ['t', 'time', 's', 'second'],
    ['F', 'force', 'N', 'newton'], ['m', 'mass', 'kg', 'kilogram'], ['a', 'acceleration', 'm/s²', ''], ['g', 'gravitational field strength', 'N/kg', ''],
    ['f', 'frequency', 'Hz', 'hertz'], ['λ', 'wavelength', 'm', 'metre'], ['T', 'time period', 's', 'second'], ['v', 'wave speed', 'm/s', ''],
    ['ρ', 'density', 'kg/m³', ''], ['p', 'pressure', 'Pa', 'pascal'], ['A', 'area', 'm²', ''], ['d', 'distance moved', 'm', 'metre'], ['h', 'height', 'm', 'metre']];
  // the equation each symbol is asked from, so the letter has one meaning
  const IN = { I: 'P = I × V', V: 'V = I × R', R: 'V = I × R', P: 'P = I × V', Q: 'Q = I × t', E: 'E = Q × V', t: 'Q = I × t', F: 'F = m × a', m: 'F = m × a', a: 'F = m × a',
    g: 'W = m × g', f: 'v = f × λ', λ: 'v = f × λ', T: 'f = 1 ÷ T', v: 'v = f × λ', ρ: 'ρ = m ÷ V', p: 'p = F ÷ A', A: 'p = F ÷ A', d: 'W = F × d', h: 'GPE = m × g × h' };
  const UNIT_OF = { m: 'length or distance', s: 'time' };   // a unit shared by several quantities
  const UNITS = ['A', 'V', 'Ω', 'W', 'C', 'J', 's', 'N', 'kg', 'm/s²', 'N/kg', 'Hz', 'm', 'm/s', 'kg/m³', 'Pa', 'm²'];
  const mixUp = { I: 'C', Q: 'A', V: 'W', P: 'V', W: 'J', E: 'W', F: 'kg', m: 'N', f: 's', T: 'Hz', p: 'N', A: 'm', ρ: 'kg', R: 'V' };
  C['S1.1'] = {
    id: 'S1.1', name: 'Symbols and units', point: 'S1.1',
    T: {
      unit(r) {
        const s = pick(r, SYM), mix = mixUp[s[0]] && mixUp[s[0]] !== s[2] ? [mixUp[s[0]]] : [];
        const same = { 'm/s²': 'N/kg', 'N/kg': 'm/s²' }[s[2]];   // a and g share their units: N/kg is m/s²
        const others = shuffle(r, UNITS.filter(u => u !== s[2] && u !== same && mix.indexOf(u) < 0)).slice(0, 3 - mix.length);
        const of = u => (UNIT_OF[u] ? [0, UNIT_OF[u]] : SYM.find(x => x[2] === u)), txt = u => { const x = SYM.find(y => y[2] === u); return x ? unitTxt(x) : u; };
        return choice(r, 'S1.1-unit', 'In ⟦' + IN[s[0]] + '⟧, what is the unit of ' + s[0] + '?',
          [[unitTxt(s), '']].concat(mix.concat(others).map(u => [txt(u), 'That is the unit of ' + (of(u) || [0, 'another quantity'])[1]])),
          s[0] + ' is ' + s[1] + ', measured in ' + unitTxt(s) + '.');
      },
      means(r) {
        const s = pick(r, SYM), others = shuffle(r, SYM.filter(x => x[1] !== s[1] && x[0] !== s[0] && !near(x[0], s[0]) && x[1] !== 'time')).slice(0, 3);
        const cap = t => t[0].toUpperCase() + t.slice(1);
        return choice(r, 'S1.1-means', 'In ⟦' + IN[s[0]] + '⟧, what does ' + s[0] + ' stand for?',
          [[s[1], '']].concat(others.map(x => [x[1], cap(x[1]) + ' has the symbol ' + x[0]])), s[0] + ' stands for ' + s[1] + '.');
      }
    }
  };

  /* ---- S1.13 prefixes: nano to giga, to base units and back ---- */
  const PRE = { G: 9, M: 6, k: 3, c: -2, m: -3, 'µ': -6, n: -9 }, NAME = { G: 'giga', M: 'mega', k: 'kilo', c: 'centi', m: 'milli', 'µ': 'micro', n: 'nano' };
  const means = p => NAME[p][0].toUpperCase() + NAME[p].slice(1) + ' (' + p + ') means ' + pow10(PRE[p]) + '.';
  const BASE = { J: 'energy', W: 'power', A: 'current', V: 'voltage', m: 'length', Hz: 'frequency', Ω: 'resistance', g: 'mass' };
  const FITS = { G: ['W', 'Hz', 'J'], M: ['W', 'J', 'Hz', 'Ω'], k: ['J', 'W', 'm', 'Ω', 'g', 'V'], c: ['m'], m: ['A', 'm', 'V', 'g'], 'µ': ['A', 'm'], n: ['m'] };
  /** a value whose base-unit form is short enough to type: at most 7 figures and 5 decimal places */
  function typable(v) { const s = num(v).replace(/\u00a0/g, ''); return !/e/.test(s) && s.replace(/[-.]/g, '').length <= 7 && (s.split('.')[1] || '').length <= 5; }
  function prefixed(r, ps) {
    for (;;) {
      const p = pick(r, ps), u = pick(r, FITS[p]), x = sf(pick(r, VALS[p + u] || VALS[p] || [1.5, 2.4, 3.6, 4.5, 6.8, 7.2, 12, 25, 45, 68, 120, 250, 350, 820]), 3);
      const base = sf(x * Math.pow(10, PRE[p]), 6);
      if (typable(base) || ps === BIG) return { p, u, x, base };
    }
  }
  const SMALLISH = ['k', 'm', 'c', 'M'], BIG = ['G', 'n', 'µ'];
  // sizes that make sense: power stations are about 1 to 4 GW, wifi 2.4 or 5 GHz, light 400 to 700 nm
  const VALS = { GW: [1.2, 1.8, 2.4, 3.2], GHz: [1.8, 2.4, 5], GJ: [1.5, 4.5, 12, 68], n: [450, 520, 600, 650, 700, 1.5, 25], kg: [1.5, 2.4, 3.6, 4.5, 6.8, 12, 25, 45, 68, 120, 250],
    kV: [1.5, 2.4, 11, 25, 132, 400], MW: [1.5, 2.4, 3.6, 4.5, 6.8, 12, 25, 45, 120, 250] };
  C['S1.13'] = {
    id: 'S1.13', name: 'Prefixes and base units', point: 'S1.13',
    T: {
      toBase(r) {
        const q = prefixed(r, SMALLISH);
        return { key: q.base + q.u, id: 'S1.13-to', type: 'num', stem: 'Write ' + num(q.x) + ' ' + q.p + q.u + ' in ' + q.u + '.', unit: q.u, answer: q.base,
          say: means(q.p), work: [[num(q.x) + ' ' + q.p + q.u, num(q.base) + ' ' + q.u]] };
      },
      toBase2(r) { const it = this.toBase(r); it.id = 'S1.13-to'; return it; },
      fromBase(r) {
        const q = prefixed(r, ['k', 'm', 'M']);
        return { key: q.base + q.u, id: 'S1.13-from', type: 'num', stem: 'Write ' + num(q.base) + ' ' + q.u + ' in ' + q.p + q.u + '.', unit: q.p + q.u, answer: q.x,
          say: means(q.p), work: [[num(q.base) + ' ' + q.u, num(q.x) + ' ' + q.p + q.u]] };
      },
      tiny(r) {
        const q = prefixed(r, BIG), e = PRE[q.p], v = q.base;
        const off = [[sform(v * 1e3), 'That is 1000 times too big'], [sform(v / 1e3), 'That is 1000 times too small'],
          [sform(q.x * Math.pow(10, -e)), 'That uses ' + pow10(-e) + ' for ' + NAME[q.p] + ', not ' + pow10(e)]].map(o => [o[0] + ' ' + q.u, o[1]]);
        const it = choice(r, 'S1.13-big', 'Which is ' + num(q.x) + ' ' + q.p + q.u + ' in ' + q.u + '?', [[sform(v) + ' ' + q.u, '']].concat(off), means(q.p));
        it.key = q.base + q.u; it.work = [[num(q.x) + ' ' + q.p + q.u, sform(v) + ' ' + q.u]]; return it;
      }
    }
  };

  /* ---- S1.10 rearranging equations with two or three quantities ---- */
  // [equation, [symbol, name, unit, values to pick from] x 3], first = the subject as written; y = a × b, or y = a ÷ b
  const EQ = [
    { e: 'V = I × R', op: '×', q: [['V', 'voltage', 'V'], ['I', 'current', 'A', [0.2, 0.25, 0.4, 0.5, 1.5, 2]], ['R', 'resistance', 'Ω', [4, 6, 12, 20, 24, 30, 48]]] },
    { e: 'P = I × V', op: '×', q: [['P', 'power', 'W'], ['I', 'current', 'A', [0.5, 2, 2.5, 4, 5]], ['V', 'voltage', 'V', [6, 12, 230]]] },
    { e: 'F = m × a', op: '×', q: [['F', 'force', 'N'], ['m', 'mass', 'kg', [0.5, 2, 4, 50, 800, 1200]], ['a', 'acceleration', 'm/s²', [0.5, 1.5, 2, 3, 4]]] },
    { e: 'W = m × g', op: '×', q: [['W', 'weight', 'N'], ['m', 'mass', 'kg', [0.4, 2.5, 6, 60, 75]], ['g', 'gravitational field strength', 'N/kg', [10, 1.6, 3.7]]] },
    { e: 'Q = I × t', op: '×', q: [['Q', 'charge', 'C'], ['I', 'current', 'A', [0.2, 0.5, 1.5, 3]], ['t', 'time', 's', [20, 40, 60, 120, 300]]] },
    { e: 'v = f × λ', op: '×', q: [['v', 'wave speed', 'm/s'], ['f', 'frequency', 'Hz', [2, 5, 50, 200, 500]], ['λ', 'wavelength', 'm', [0.2, 0.5, 1.5, 3, 4]]] },
    { e: 'W = F × d', op: '×', q: [['W', 'work done', 'J'], ['F', 'force', 'N', [15, 40, 120, 250]], ['d', 'distance moved', 'm', [0.5, 2, 3, 8, 12]]] },
    { e: 'ρ = m ÷ V', op: '÷', q: [['ρ', 'density', 'kg/m³', [800, 1000, 2700, 7800]], ['m', 'mass', 'kg'], ['V', 'volume', 'm³', [0.02, 0.05, 0.2, 0.5, 2]]] },
    { e: 'p = F ÷ A', op: '÷', q: [['p', 'pressure', 'Pa', [200, 500, 2000, 25000]], ['F', 'force', 'N'], ['A', 'area', 'm²', [0.02, 0.04, 0.5, 2]]] },
    { e: 'P = W ÷ t', op: '÷', q: [['P', 'power', 'W', [40, 60, 500, 1200]], ['W', 'work done', 'J'], ['t', 'time taken', 's', [5, 20, 30, 120]]] }];
  /** values for one equation: the two that carry a list are picked, the third worked out */
  function vals(r, E) {
    const [y, a, b] = E.q;
    if (E.op === '×') { const va = pick(r, a[3]), vb = pick(r, b[3]); return { [y[0]]: sf(va * vb, 6), [a[0]]: va, [b[0]]: vb }; }
    const vy = pick(r, y[3]), vb = pick(r, b[3]); return { [y[0]]: vy, [a[0]]: sf(vy * vb, 6), [b[0]]: vb };
  }
  /** the right rearrangement for symbol s, and the slips students make */
  function forms(E, s) {
    const [y, a, b] = E.q.map(q => q[0]);
    // [form, why a student who picked it was wrong]; the first is right
    if (E.op === '×') {
      const o = s === a ? b : a;
      return [[s + ' = ' + y + ' ÷ ' + o, ''], [s + ' = ' + o + ' ÷ ' + y, 'That divides the wrong way round'], [s + ' = ' + y + ' × ' + o, 'To undo × you divide, not multiply'], [s + ' = ' + y + ' − ' + o, 'To undo × you divide, not subtract']];
    }
    // y = a ÷ b
    return s === a ? [[a + ' = ' + y + ' × ' + b, ''], [a + ' = ' + y + ' ÷ ' + b, 'To undo ÷ you multiply, not divide'], [a + ' = ' + b + ' ÷ ' + y, 'That divides, and turns the equation upside down'], [a + ' = ' + y + ' + ' + b, 'To undo ÷ you multiply, not add']]
      : [[b + ' = ' + a + ' ÷ ' + y, ''], [b + ' = ' + y + ' ÷ ' + a, 'That divides the wrong way round'], [b + ' = ' + a + ' × ' + y, 'To get ' + b + ' on its own you divide ' + a + ' by ' + y + ', not multiply'], [b + ' = ' + a + ' − ' + y, 'To get ' + b + ' on its own you divide, not subtract']];
  }
  C['S1.10'] = {
    id: 'S1.10', name: 'Rearrange an equation', point: 'S1.10',
    T: {
      find(r) {
        const E = pick(r, EQ), v = vals(r, E), s = pick(r, E.q.slice(1)), [, , ] = E.q, g = E.q.filter(q => q !== s);
        const f = forms(E, s[0])[0][0], rhs = f.split(' = ')[1].replace(/[A-Za-zλρ]+/g, k => num(v[k]));
        if (!typable(v[s[0]])) return this.find(r);
        return { key: E.e + Object.values(v).join(), group: E.e, id: 'S1.10-find', type: 'num', stem: '⟦' + E.e + '⟧. Find ' + s[0] + ' when ' + g.map(q => '⟦' + q[0] + ' = ' + num(v[q[0]]) + ' ' + q[2] + '⟧').join(' and ') + '.',
          unit: s[2], answer: v[s[0]], say: '', work: [[s[0], f.split(' = ')[1]], [s[0], rhs], [s[0], num(v[s[0]]) + ' ' + s[2]]] };
      },
      find2(r) { return this.find(r); },
      which(r) {
        const E = pick(r, EQ), s = pick(r, E.q.slice(1)), f = forms(E, s[0]);
        return choice(r, 'S1.10-which', 'Rearrange ⟦' + E.e + '⟧ to make ' + s[0] + ' the subject.',
          f, '');
      },
      three(r) {
        const m = pick(r, [0.5, 2, 4, 50, 60]), g = 10, h = pick(r, [1.5, 2, 3, 4, 12, 20]), E = sf(m * g * h, 6), ask = pick(r, ['m', 'h']);
        const rhs = ask === 'h' ? num(E) + ' ÷ (' + num(m) + ' × 10)' : num(E) + ' ÷ (10 × ' + num(h) + ')';
        return { key: 'gpe' + E, id: 'S1.10-three', type: 'num', stem: '⟦GPE = m × g × h⟧. Find ' + ask + ' when ⟦GPE = ' + num(E) + ' J⟧, ⟦' + (ask === 'h' ? 'm = ' + num(m) + ' kg' : 'h = ' + num(h) + ' m') + '⟧ and ⟦g = 10 N/kg⟧.',
          unit: ask === 'h' ? 'm' : 'kg', answer: ask === 'h' ? h : m, say: '',
          work: [[ask, ask === 'h' ? 'GPE ÷ (m × g)' : 'GPE ÷ (g × h)'], [ask, rhs], [ask, num(ask === 'h' ? h : m) + ' ' + (ask === 'h' ? 'm' : 'kg')]] };
      }
    }
  };


const dp2 = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-9;   // at most two decimal places, so the exact answer can be typed
  /* ---- S1.11 rearranging with squares and roots ---- */
  // KE = ½ × m × v² and v² = u² + (2 × a × s), from the 4PH1 equation sheet
  C['S1.11'] = {
    id: 'S1.11', name: 'Squares and roots', point: 'S1.11',
    T: {
      keM(r) {
        const m = pick(r, [0.5, 2, 4, 5, 10, 50, 800]), v = pick(r, [2, 3, 4, 5, 6, 10, 20]), E = sf(0.5 * m * v * v, 6);
        if (!typable(E)) return this.keM(r);
        return { key: 'ke' + m + ',' + v, group: 'KE', id: 'S1.11-ke-m', type: 'num', stem: '⟦KE = ½ × m × v²⟧. Find m when ⟦KE = ' + num(E) + ' J⟧ and ⟦v = ' + num(v) + ' m/s⟧.',
          unit: 'kg', answer: m, say: '', work: [['m', '(2 × KE) ÷ v²'], ['m', '(2 × ' + num(E) + ') ÷ ' + num(v) + '²'], ['m', num(m) + ' kg']] };
      },
      keV(r) {
        const m = pick(r, [2, 4, 5, 10, 50, 800]), v = pick(r, [2, 3, 4, 5, 6, 10, 20]), E = sf(0.5 * m * v * v, 6);
        if (!typable(E)) return this.keV(r);
        return { key: 'ke' + m + ',' + v, group: 'KE', id: 'S1.11-ke-v', type: 'num', stem: '⟦KE = ½ × m × v²⟧. Find v when ⟦KE = ' + num(E) + ' J⟧ and ⟦m = ' + num(m) + ' kg⟧.',
          unit: 'm/s', answer: v, say: '', work: [['v', '√((2 × KE) ÷ m)'], ['v', '√((2 × ' + num(E) + ') ÷ ' + num(m) + ')'], ['v', num(v) + ' m/s']] };
      },
      v2v(r) {
        const u = pick(r, [0, 2, 3, 4, 5, 6]), v = pick(r, [8, 10, 12, 15, 20].filter(x => x > u)), a = pick(r, [0.5, 1, 2, 4, 5]), s = sf((v * v - u * u) / (2 * a), 6);
        if (!typable(s) || !dp2(s)) return this.v2v(r);
        return { key: 'v2' + [u, a, v].join(), group: 'V2', id: 'S1.11-v2-v', type: 'num', stem: '⟦v² = u² + (2 × a × s)⟧. Find v when ⟦u = ' + num(u) + ' m/s⟧, ⟦a = ' + num(a) + ' m/s²⟧ and ⟦s = ' + num(s) + ' m⟧.',
          unit: 'm/s', answer: v, say: '', work: [['v', '√(u² + (2 × a × s))'], ['v', '√(' + num(u) + '² + (2 × ' + num(a) + ' × ' + num(s) + '))'], ['v', num(v) + ' m/s']] };
      },
      which(r) {
        if (r() < 0.5) return choice(r, 'S1.11-which', 'Rearrange ⟦KE = ½ × m × v²⟧ to make v the subject.',
          [['v = √((2 × KE) ÷ m)', ''], ['v = (2 × KE) ÷ m', 'That gives v², so you still need the square root'], ['v = √(KE ÷ (2 × m))', 'To undo ½ you multiply by 2, not divide'], ['v = √(2 × KE × m)', 'To undo × m you divide by m, not multiply']], '');
        return choice(r, 'S1.11-which', 'Rearrange ⟦v² = u² + (2 × a × s)⟧ to make v the subject.',
          [['v = √(u² + (2 × a × s))', ''], ['v = u² + (2 × a × s)', 'That gives v², so you still need the square root'], ['v = u + √(2 × a × s)', 'The square root is of the whole right-hand side, not of each part'], ['v = √(u² − (2 × a × s))', 'Nothing has moved across, so the + stays']], '');
      }
    }
  };

  /* ---- S1.12 rearranging with brackets and minus signs ---- */
  // a = (v − u) ÷ t and v² = u² + (2 × a × s), from the 4PH1 equation sheet
  C['S1.12'] = {
    id: 'S1.12', name: 'Brackets and minus signs', point: 'S1.12',
    T: {
      suvV(r) {
        const u = pick(r, [0, 2, 4, 5, 10, 15]), a = pick(r, [0.5, 2, 3, 4]), t = pick(r, [2, 3, 4, 5, 10]), v = sf(u + a * t, 6);
        return { key: 'a' + [u, a, t].join(), group: 'A', id: 'S1.12-a-v', type: 'num', stem: '⟦a = (v − u) ÷ t⟧. Find v when ⟦u = ' + num(u) + ' m/s⟧, ⟦a = ' + num(a) + ' m/s²⟧ and ⟦t = ' + num(t) + ' s⟧.',
          unit: 'm/s', answer: v, say: '', work: [['v', 'u + (a × t)'], ['v', num(u) + ' + (' + num(a) + ' × ' + num(t) + ')'], ['v', num(v) + ' m/s']] };
      },
      suvU(r) {
        const u = pick(r, [2, 4, 5, 10, 15]), a = pick(r, [0.5, 2, 3, 4]), t = pick(r, [2, 3, 4, 5, 10]), v = sf(u + a * t, 6);
        return { key: 'a' + [u, a, t].join(), group: 'A', id: 'S1.12-a-u', type: 'num', stem: '⟦a = (v − u) ÷ t⟧. Find u when ⟦v = ' + num(v) + ' m/s⟧, ⟦a = ' + num(a) + ' m/s²⟧ and ⟦t = ' + num(t) + ' s⟧.',
          unit: 'm/s', answer: u, say: '', work: [['u', 'v − (a × t)'], ['u', num(v) + ' − (' + num(a) + ' × ' + num(t) + ')'], ['u', num(u) + ' m/s']] };
      },
      suvT(r) {
        const u = pick(r, [0, 2, 4, 5, 10]), a = pick(r, [0.5, 2, 4, 5]), t = pick(r, [2, 3, 4, 5, 8, 10]), v = sf(u + a * t, 6);
        return { key: 'a' + [u, a, t].join(), group: 'A', id: 'S1.12-a-t', type: 'num', stem: '⟦a = (v − u) ÷ t⟧. Find t when ⟦v = ' + num(v) + ' m/s⟧, ⟦u = ' + num(u) + ' m/s⟧ and ⟦a = ' + num(a) + ' m/s²⟧.',
          unit: 's', answer: t, say: '', work: [['t', '(v − u) ÷ a'], ['t', '(' + num(v) + ' − ' + num(u) + ') ÷ ' + num(a)], ['t', num(t) + ' s']] };
      },
      v2s(r) {
        const u = pick(r, [0, 2, 4, 5, 10]), a = pick(r, [0.5, 2, 4, 5, 10]), v = pick(r, [6, 8, 10, 12, 20, 30].filter(x => x > u)), s = sf((v * v - u * u) / (2 * a), 6);
        if (!typable(s) || !dp2(s)) return this.v2s(r);
        return { key: 'v2' + [u, a, v].join(), group: 'V2', id: 'S1.12-v2-s', type: 'num', stem: '⟦v² = u² + (2 × a × s)⟧. Find s when ⟦v = ' + num(v) + ' m/s⟧, ⟦u = ' + num(u) + ' m/s⟧ and ⟦a = ' + num(a) + ' m/s²⟧.',
          unit: 'm', answer: s, say: '', work: [['s', '(v² − u²) ÷ (2 × a)'], ['s', '(' + num(v) + '² − ' + num(u) + '²) ÷ (2 × ' + num(a) + ')'], ['s', num(s) + ' m']] };
      },
      which(r) {
        if (r() < 0.5) return choice(r, 'S1.12-which', 'Rearrange ⟦a = (v − u) ÷ t⟧ to make v the subject.',
          [['v = u + (a × t)', ''], ['v = (a × t) − u', 'The u moves across as + u, not − u'], ['v = (a + u) × t', 'Only a is multiplied by t, so u is added after'], ['v = (a ÷ t) + u', 'To undo ÷ t you multiply by t, not divide']], '');
        return choice(r, 'S1.12-which', 'Rearrange ⟦v² = u² + (2 × a × s)⟧ to make a the subject.',
          [['a = (v² − u²) ÷ (2 × s)', ''], ['a = v² − u² ÷ (2 × s)', 'Without the bracket only u² is divided by 2 × s'], ['a = (v² + u²) ÷ (2 × s)', 'The u² moves across as − u², not + u²'], ['a = (v² − u²) × (2 × s)', 'To undo × 2 × s you divide, not multiply']], '');
      }
    }
  };

  C.S1 = { name: 'Calculations', points: ['S1.1', 'S1.10', 'S1.11', 'S1.12', 'S1.13'] };   // the skill points with questions so far

  /* ---- core skill stars (John, 24 Dec): a star's 10-question Star check and 5-question quick checks mix its skill points ----
     Each question template has a level (1 recall, 2 apply, 3 stretch), so the star rules' mix for the student's target grade sets how many of each. */
  const LEVEL = { 'S1.10': { find: 1, find2: 1, which: 1, three: 2 }, 'S1.11': { keM: 2, which: 2, keV: 3, v2v: 3 }, 'S1.12': { suvV: 2, which: 3, suvU: 3, suvT: 3, v2s: 3 } };
  /** n questions: counts = how many at each level [1, 2, 3]; a level with no templates passes its places on to the next */
  function mixed(r, points, counts) {
    const pool = [[], [], []], n = counts[0] + counts[1] + counts[2], maxChoice = Math.ceil(n * 0.4);
    points.forEach(p => Object.keys(C[p].T).forEach(k => { const l = (LEVEL[p] || {})[k] || 2; pool[l - 1].push([p, k]); }));
    const want = counts.slice(); for (let l = 0; l < 3; l++) if (!pool[l].length) { const to = l < 2 ? l + 1 : 1; want[to] += want[l]; want[l] = 0; }
    const out = [], used = {}, seen = {};
    const ok = (p, k, it, cap) => !(seen[it.stem] || it.key && seen['k:' + it.key] || (used[p + k] || 0) >= cap || it.group && (used['g:' + it.group] || 0) >= 2 ||
      (used[it.id] || 0) >= 2 || it.type === 'choice' && (used.choice || 0) >= maxChoice);
    const take = (p, k, it) => { used[p + k] = (used[p + k] || 0) + 1; used[it.id] = (used[it.id] || 0) + 1; if (it.group) used['g:' + it.group] = (used['g:' + it.group] || 0) + 1;
      if (it.type === 'choice') used.choice = (used.choice || 0) + 1; seen[it.stem] = 1; if (it.key) seen['k:' + it.key] = 1; it.lv = it.lv || 0; };
    for (let l = 0; l < 3; l++) {
      let got = 0; const cap = Math.max(1, Math.ceil(want[l] / pool[l].length));
      for (let tries = 0; got < want[l] && tries < 600; tries++) {
        const [p, k] = pool[l][Math.floor(r() * pool[l].length)], it = C[p].T[k](r);
        if (!ok(p, k, it, tries < 300 ? cap : cap + 1)) continue;
        take(p, k, it); it.lv = l + 1; out.push(it); got++;
      }
      if (got < want[l]) want[l < 2 ? l + 1 : 1] += want[l] - got;   // not enough different questions at this level: the next takes the rest
    }
    // every skill point is asked at least once: swap in a question for a point that is missing, in place of one from the point asked most
    const ptOf = it => it.id.split('-')[0];
    points.forEach(p => {
      if (out.some(it => ptOf(it) === p)) return;
      const tally = {}; out.forEach(it => { tally[ptOf(it)] = (tally[ptOf(it)] || 0) + 1; });
      const most = Object.keys(tally).sort((a, b) => tally[b] - tally[a])[0], ks = Object.keys(C[p].T);
      for (let tries = 0; tries < 100; tries++) {
        const k = ks[Math.floor(r() * ks.length)], it = C[p].T[k](r);
        if (seen[it.stem] || it.key && seen['k:' + it.key] || it.type === 'choice' && (used.choice || 0) >= maxChoice) continue;
        const lv = (LEVEL[p] || {})[k] || 2, gone = out.findIndex(x => ptOf(x) === most && x.lv === lv) >= 0 ? out.findIndex(x => ptOf(x) === most && x.lv === lv) : out.findIndex(x => ptOf(x) === most);
        if (out[gone].type === 'choice') used.choice--;
        take(p, k, it); it.lv = lv; out[gone] = it; break;
      }
    });
    return shuffle(r, out);
  }
  C.STARS = {
    K3: { id: 'K3', name: 'Rearranging', skill: 'Calculations', points: ['S1.10', 'S1.11', 'S1.12'], items: (r, counts) => mixed(r, C.STARS.K3.points, counts) }
  };
})();
