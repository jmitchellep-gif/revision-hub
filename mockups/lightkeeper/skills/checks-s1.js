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
    const o = shuffle(r, opts.map((x, i) => ({ t: x[0], why: x[1], ok: i === 0, n: i })));   // n: its place in the template's own list, 0 = right
    // a value or an equation never breaks; a sentence may, but never between a number and its unit
    const keep = t => /[=×÷]/.test(t) && !/[a-z]{4,} [a-z]{3,}/i.test(t) || /\d/.test(t) && t.length <= 20 ? t.replace(/ /g, '\u00a0')
      : t.replace(/(\d) (?=\S)/g, '$1\u00a0').replace(/(\S+(?: [=×÷+−] \S+)+)/g, m => m.replace(/ /g, '\u00a0'));
    return { id, type: 'choice', stem, opts: o.map((x, i) => ({ k: 'ABCD'[i], n: x.n, t: x.t, fig: '<span class="ctext">' + supHTML(esc(keep(x.t))) + '</span>', why: x.why })),
      answer: 'ABCD'[o.findIndex(x => x.ok)], say, texts: true };
  }
  /** superscript digits drawn as <sup>, so every digit of a power has the same size (some fonts lack ⁻ and ⁴ to ⁹) */
  const SUPS = '⁻⁰¹²³⁴⁵⁶⁷⁸⁹', PLAIN = '−0123456789';
  function supHTML(h) { return h.replace(/[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, p => '<sup>' + [...p].map(c => PLAIN[SUPS.indexOf(c)]).join('') + '</sup>')
    .replace(/\b([xy])-(axis|axes)\b/g, '<span class="eqn">$1-$2</span>'); }   // "y-axis" never breaks at its hyphen   // every raised figure drawn one way: 10³, 20², m/s², sin⁻¹
  C.supHTML = supHTML;
  function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
  /* ---- S1.1 symbols and units from the equation sheet ---- */
  // [symbol, quantity, unit, unit name]
  const PLURAL = { hertz: 'hertz' }, unitTxt = s => s[2] + (s[3] ? ' (' + s[3] + ')' : '');
  // quantities too close to offer as the wrong choice for each other
  const NEAR = [['t', 'T'], ['d', 'h'], ['d', 'λ'], ['h', 'λ'], ['v', 'a'], ['W', 'E'], ['a', 'g']];
  const near = (a, b) => NEAR.some(n => n.indexOf(a) >= 0 && n.indexOf(b) >= 0);
  const SYM = [
    ['I', 'current', 'A', 'ampere'], ['V', 'voltage', 'V', 'volt'], ['R', 'resistance', 'Ω', 'ohm'], ['P', 'power', 'W', 'watt'],
    ['Q', 'charge', 'C', 'coulomb'], ['E', 'energy transferred', 'J', 'joule'], ['t', 'time', 's', 'second'],
    ['F', 'force', 'N', 'newton'], ['m', 'mass', 'kg', 'kilogram'], ['a', 'acceleration', 'm/s²', ''], ['g', 'gravitational field strength', 'N/kg', ''],
    ['f', 'frequency', 'Hz', 'hertz'], ['λ', 'wavelength', 'm', 'metre'], ['T', 'time period', 's', 'second'], ['v', 'wave speed', 'm/s', ''],
    ['ρ', 'density', 'kg/m³', ''], ['p', 'pressure', 'Pa', 'pascal'], ['A', 'area', 'm²', ''], ['d', 'distance moved', 'm', 'metre'], ['h', 'height', 'm', 'metre']];
  // the equation each symbol is asked from, so the letter has one meaning
  const IN = { I: 'P = I × V', V: 'V = I × R', R: 'V = I × R', P: 'P = I × V', Q: 'Q = I × t', E: 'E = Q × V', t: 'Q = I × t', F: 'F = m × a', m: 'F = m × a', a: 'F = m × a',
    g: 'W = m × g', f: 'v = f × λ', λ: 'v = f × λ', T: 'f = 1 ÷ T', v: 'v = f × λ', ρ: 'ρ = m ÷ V', p: 'p = F ÷ A', A: 'p = F ÷ A', d: 'W = F × d', h: 'GPE = m × g × h' };
  // each equation's own letters, so a letter is named as it is in that equation (V is volume in ρ = m ÷ V)
  const LETTERS = [
    ['V = I × R', [['V', 'voltage'], ['I', 'current'], ['R', 'resistance']]], ['P = I × V', [['P', 'power'], ['I', 'current'], ['V', 'voltage']]],
    ['E = I × V × t', [['E', 'energy transferred'], ['I', 'current'], ['V', 'voltage'], ['t', 'time']]], ['Q = I × t', [['Q', 'charge'], ['I', 'current'], ['t', 'time']]],
    ['F = m × a', [['F', 'force'], ['m', 'mass'], ['a', 'acceleration']]], ['W = m × g', [['W', 'weight'], ['m', 'mass'], ['g', 'gravitational field strength']]],
    ['W = F × d', [['W', 'work done'], ['F', 'force'], ['d', 'distance moved']]], ['ρ = m ÷ V', [['ρ', 'density'], ['m', 'mass'], ['V', 'volume']]],
    ['p = F ÷ A', [['p', 'pressure'], ['F', 'force'], ['A', 'area']]], ['v = f × λ', [['v', 'wave speed'], ['f', 'frequency'], ['λ', 'wavelength']]],
    ['P = W ÷ t', [['P', 'power'], ['W', 'work done'], ['t', 'time taken']]], ['p = m × v', [['p', 'momentum'], ['m', 'mass'], ['v', 'velocity']]],
    ['a = (v − u) ÷ t', [['a', 'acceleration'], ['v', 'final speed'], ['u', 'initial speed'], ['t', 'time taken']]]];
  const OUTSIDE = [['T', 'time period'], ['h', 'height'], ['f', 'frequency'], ['d', 'distance moved'], ['Q', 'charge'], ['R', 'resistance'], ['g', 'gravitational field strength'], ['s', 'distance moved'], ['k', 'spring constant']];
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
      },
      letter(r) {   // the reverse: which letter is this quantity? the other letters come from the same equation first
        const [e, ls] = pick(r, LETTERS), q = pick(r, ls), names = ls.map(x => x[1]);
        const fill = shuffle(r, OUTSIDE.filter(x => !ls.some(y => y[0] === x[0]) && names.indexOf(x[1]) < 0 && x[1] !== q[1]));
        const wrong = shuffle(r, ls.filter(x => x !== q)).slice(0, 3).map(x => [x[0], x[0] + ' stands for ' + x[1] + ' here']);
        while (wrong.length < 3) { const x = fill.shift(); wrong.push([x[0], x[0] + ' is not in this equation']); }
        return Object.assign(choice(r, 'S1.1-letter', 'In ⟦' + e + '⟧, which letter stands for ' + q[1] + '?', [[q[0], q[0] + ' stands for ' + q[1] + ' in this equation']].concat(wrong), ''), { key: 'lt' + e + q[0] });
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
  /** an expression with the known values put in; the asked symbol stays (T3a: formula, substitute, rearrange, answer) */
  const subIn = (x, v, keep) => x.replace(/KE|GPE|[A-Za-zλρ]/g, k => k !== keep && v[k] != null ? num(v[k]) : k);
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
          unit: s[2], answer: v[s[0]], say: '', work: [E.e.split(' = '), subIn(E.e, v, s[0]).split(' = '), [s[0], rhs], [s[0], num(v[s[0]]) + ' ' + s[2]]] };
      },
      find2(r) { return this.find(r); },
      which(r) {
        const E = pick(r, EQ), s = pick(r, E.q.slice(1)), f = forms(E, s[0]), [y, a, b] = E.q.map(q => q[0]);
        const why = E.op === '×' ? 'Divide both sides by ' + (s[0] === a ? b : a) + ', and ' + s[0] + ' is left on its own'
          : s[0] === a ? 'Multiply both sides by ' + b + ', and ' + a + ' is left on its own'
          : 'Multiply both sides by ' + b + ', then divide both sides by ' + y;
        return choice(r, 'S1.10-which', 'Rearrange ⟦' + E.e + '⟧ to make ' + s[0] + ' the subject.',
          [[f[0][0], why]].concat(f.slice(1)), '');
      },
      three(r) {
        const m = pick(r, [0.5, 2, 4, 50, 60]), g = 10, h = pick(r, [1.5, 2, 3, 4, 12, 20]), E = sf(m * g * h, 6), ask = pick(r, ['m', 'h']);
        const rhs = ask === 'h' ? num(E) + ' ÷ (' + num(m) + ' × 10)' : num(E) + ' ÷ (10 × ' + num(h) + ')';
        return { key: 'gpe' + E, id: 'S1.10-three', type: 'num', stem: '⟦GPE = m × g × h⟧. Find ' + ask + ' when ⟦GPE = ' + num(E) + ' J⟧, ⟦' + (ask === 'h' ? 'm = ' + num(m) + ' kg' : 'h = ' + num(h) + ' m') + '⟧ and ⟦g = 10 N/kg⟧.',
          unit: ask === 'h' ? 'm' : 'kg', answer: ask === 'h' ? h : m, say: '',
          work: [['GPE', 'm × g × h'], [num(E), (ask === 'h' ? num(m) + ' × 10 × h' : 'm × 10 × ' + num(h))], [ask, rhs], [ask, num(ask === 'h' ? h : m) + ' ' + (ask === 'h' ? 'm' : 'kg')]] };
      }
    }
  };


const dp2 = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-9;   // at most two decimal places, so the exact answer can be typed
  /* ---- S1.11 rearranging with squares and roots ---- */
  // KE = ½ × m × v² and v² = u² + (2 × a × s), from the 4PH1 equation sheet
  C['S1.11'] = {
    id: 'S1.11', name: 'Squares, roots and ratios', point: 'S1.11',
    T: {
      keM(r) {
        const m = pick(r, [0.5, 2, 4, 5, 10, 50, 800]), v = pick(r, [2, 3, 4, 5, 6, 10, 20]), E = sf(0.5 * m * v * v, 6);
        if (!typable(E)) return this.keM(r);
        return { key: 'ke' + m + ',' + v, group: 'KE', id: 'S1.11-ke-m', type: 'num', stem: '⟦KE = ½ × m × v²⟧. Find m when ⟦KE = ' + num(E) + ' J⟧ and ⟦v = ' + num(v) + ' m/s⟧.',
          unit: 'kg', answer: m, say: '', work: [['KE', '½ × m × v²'], [num(E), '½ × m × ' + num(v) + '²'], ['m', '(2 × ' + num(E) + ') ÷ ' + num(v) + '²'], ['m', num(m) + ' kg']] };
      },
      keV(r) {
        const m = pick(r, [2, 4, 5, 10, 50, 800]), v = pick(r, [2, 3, 4, 5, 6, 10, 20]), E = sf(0.5 * m * v * v, 6);
        if (!typable(E)) return this.keV(r);
        return { key: 'ke' + m + ',' + v, group: 'KE', id: 'S1.11-ke-v', type: 'num', stem: '⟦KE = ½ × m × v²⟧. Find v when ⟦KE = ' + num(E) + ' J⟧ and ⟦m = ' + num(m) + ' kg⟧.',
          unit: 'm/s', answer: v, say: '', work: [['KE', '½ × m × v²'], [num(E), '½ × ' + num(m) + ' × v²'], ['v', '√((2 × ' + num(E) + ') ÷ ' + num(m) + ')'], ['v', num(v) + ' m/s']] };
      },
      v2v(r) {
        const u = pick(r, [0, 2, 3, 4, 5, 6]), v = pick(r, [8, 10, 12, 15, 20].filter(x => x > u)), a = pick(r, [0.5, 1, 2, 4, 5]), s = sf((v * v - u * u) / (2 * a), 6);
        if (!typable(s) || !dp2(s)) return this.v2v(r);
        return { key: 'v2' + [u, a, v].join(), group: 'V2', id: 'S1.11-v2-v', type: 'num', stem: '⟦v² = u² + (2 × a × s)⟧. Find v when ⟦u = ' + num(u) + ' m/s⟧, ⟦a = ' + num(a) + ' m/s²⟧ and ⟦s = ' + num(s) + ' m⟧.',
          unit: 'm/s', answer: v, say: '', work: [['v²', 'u² + (2 × a × s)'], ['v²', num(u) + '² + (2 × ' + num(a) + ' × ' + num(s) + ')'], ['v', '√(' + num(u) + '² + (2 × ' + num(a) + ' × ' + num(s) + '))'], ['v', num(v) + ' m/s']] };
      },
      gasT(r) {   // a ratio equation: p₁ ÷ T₁ = p₂ ÷ T₂, temperatures in kelvin
        const p1 = pick(r, [100, 120, 150, 200]), T1 = pick(r, [250, 300, 320, 400]), k = pick(r, [1.5, 2, 0.5, 1.2, 0.75]), p2 = sf(p1 * k, 6), T2 = sf(T1 * k, 6);
        if (!dp2(p2) || !dp2(T2) || sf(p2, 3) !== p2 || sf(T2, 3) !== T2) return this.gasT(r);
        return { key: 'gT' + [p1, T1, k].join(), group: 'gas', id: 'S1.11-gas-T', type: 'num', stem: '⟦p₁ ÷ T₁ = p₂ ÷ T₂⟧. Find T₂ when ⟦p₁ = ' + num(p1) + ' kPa⟧, ⟦T₁ = ' + num(T1) + ' K⟧ and ⟦p₂ = ' + num(p2) + ' kPa⟧.',
          unit: 'K', answer: T2, say: '', work: [['p₁ ÷ T₁', 'p₂ ÷ T₂'], [num(p1) + ' ÷ ' + num(T1), num(p2) + ' ÷ T₂'], ['T₂', '(' + num(p2) + ' × ' + num(T1) + ') ÷ ' + num(p1)], ['T₂', num(T2) + ' K']] };
      },
      gasP(r) {
        const p1 = pick(r, [100, 120, 150, 200]), T1 = pick(r, [250, 300, 320, 400]), k = pick(r, [1.5, 2, 0.5, 1.2, 0.75]), p2 = sf(p1 * k, 6), T2 = sf(T1 * k, 6);
        if (!dp2(p2) || !dp2(T2) || sf(p2, 3) !== p2 || sf(T2, 3) !== T2) return this.gasP(r);
        return { key: 'gP' + [p1, T1, k].join(), group: 'gas', id: 'S1.11-gas-p', type: 'num', stem: '⟦p₁ ÷ T₁ = p₂ ÷ T₂⟧. Find p₂ when ⟦p₁ = ' + num(p1) + ' kPa⟧, ⟦T₁ = ' + num(T1) + ' K⟧ and ⟦T₂ = ' + num(T2) + ' K⟧.',
          unit: 'kPa', answer: p2, say: '', work: [['p₁ ÷ T₁', 'p₂ ÷ T₂'], [num(p1) + ' ÷ ' + num(T1), 'p₂ ÷ ' + num(T2)], ['p₂', '(' + num(p1) + ' ÷ ' + num(T1) + ') × ' + num(T2)], ['p₂', num(p2) + ' kPa']] };
      },
      which(r) {
        if (r() < 0.5) return choice(r, 'S1.11-which', 'Rearrange ⟦KE = ½ × m × v²⟧ to make v the subject.',
          [['v = √((2 × KE) ÷ m)', 'Multiply by 2, divide by m, then take the square root'], ['v = (2 × KE) ÷ m', 'That gives v², so you still need the square root'], ['v = √(KE ÷ (2 × m))', 'To undo ½ you multiply by 2, not divide'], ['v = √(2 × KE × m)', 'To undo × m you divide by m, not multiply']], '');
        return choice(r, 'S1.11-which', 'Rearrange ⟦v² = u² + (2 × a × s)⟧ to make v the subject.',
          [['v = √(u² + (2 × a × s))', 'Take the square root of the whole right-hand side'], ['v = u² + (2 × a × s)', 'That gives v², so you still need the square root'], ['v = u + √(2 × a × s)', 'The square root is of the whole right-hand side, not of each part'], ['v = √(u² − (2 × a × s))', 'Nothing has moved across, so the + stays']], '');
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
          unit: 'm/s', answer: v, say: '', work: [['a', '(v − u) ÷ t'], [num(a), '(v − ' + num(u) + ') ÷ ' + num(t)], ['v', num(u) + ' + (' + num(a) + ' × ' + num(t) + ')'], ['v', num(v) + ' m/s']] };
      },
      suvU(r) {
        const u = pick(r, [2, 4, 5, 10, 15]), a = pick(r, [0.5, 2, 3, 4]), t = pick(r, [2, 3, 4, 5, 10]), v = sf(u + a * t, 6);
        return { key: 'a' + [u, a, t].join(), group: 'A', id: 'S1.12-a-u', type: 'num', stem: '⟦a = (v − u) ÷ t⟧. Find u when ⟦v = ' + num(v) + ' m/s⟧, ⟦a = ' + num(a) + ' m/s²⟧ and ⟦t = ' + num(t) + ' s⟧.',
          unit: 'm/s', answer: u, say: '', work: [['a', '(v − u) ÷ t'], [num(a), '(' + num(v) + ' − u) ÷ ' + num(t)], ['u', num(v) + ' − (' + num(a) + ' × ' + num(t) + ')'], ['u', num(u) + ' m/s']] };
      },
      suvT(r) {
        const u = pick(r, [0, 2, 4, 5, 10]), a = pick(r, [0.5, 2, 4, 5]), t = pick(r, [2, 3, 4, 5, 8, 10]), v = sf(u + a * t, 6);
        return { key: 'a' + [u, a, t].join(), group: 'A', id: 'S1.12-a-t', type: 'num', stem: '⟦a = (v − u) ÷ t⟧. Find t when ⟦v = ' + num(v) + ' m/s⟧, ⟦u = ' + num(u) + ' m/s⟧ and ⟦a = ' + num(a) + ' m/s²⟧.',
          unit: 's', answer: t, say: '', work: [['a', '(v − u) ÷ t'], [num(a), '(' + num(v) + ' − ' + num(u) + ') ÷ t'], ['t', '(' + num(v) + ' − ' + num(u) + ') ÷ ' + num(a)], ['t', num(t) + ' s']] };
      },
      v2s(r) {
        const u = pick(r, [0, 2, 4, 5, 10]), a = pick(r, [0.5, 2, 4, 5, 10]), v = pick(r, [6, 8, 10, 12, 20, 30].filter(x => x > u)), s = sf((v * v - u * u) / (2 * a), 6);
        if (!typable(s) || !dp2(s) || sf(s, 3) !== s) return this.v2s(r);   // at most 3 significant figures, so a rounded answer is the answer
        return { key: 'v2' + [u, a, v].join(), group: 'V2', id: 'S1.12-v2-s', type: 'num', stem: '⟦v² = u² + (2 × a × s)⟧. Find s when ⟦v = ' + num(v) + ' m/s⟧, ⟦u = ' + num(u) + ' m/s⟧ and ⟦a = ' + num(a) + ' m/s²⟧.',
          unit: 'm', answer: s, say: '', work: [['v²', 'u² + (2 × a × s)'], [num(v) + '²', num(u) + '² + (2 × ' + num(a) + ' × s)'], ['s', '(' + num(v) + '² − ' + num(u) + '²) ÷ (2 × ' + num(a) + ')'], ['s', num(s) + ' m']] };
      },
      which(r) {
        if (r() < 0.5) return choice(r, 'S1.12-which', 'Rearrange ⟦a = (v − u) ÷ t⟧ to make v the subject.',
          [['v = u + (a × t)', 'Multiply both sides by t, then add u'], ['v = (a × t) − u', 'The u moves across as + u, not − u'], ['v = (a + u) × t', 'Only a is multiplied by t, so u is added after'], ['v = (a ÷ t) + u', 'To undo ÷ t you multiply by t, not divide']], '');
        return choice(r, 'S1.12-which', 'Rearrange ⟦v² = u² + (2 × a × s)⟧ to make a the subject.',
          [['a = (v² − u²) ÷ (2 × s)', 'Take away u², then divide by 2 × s'], ['a = v² − u² ÷ (2 × s)', 'Without the bracket only u² is divided by 2 × s'], ['a = (v² + u²) ÷ (2 × s)', 'The u² moves across as − u², not + u²'], ['a = (v² − u²) × (2 × s)', 'To undo × 2 × s you divide, not multiply']], '');
      }
    }
  };


  /* ---- helpers for the questions below ---- */
  const T3 = v => sf(v, 3);
  /** a value rounded to n significant figures as it is written, zeros kept: 1.4049 → "1.40", 34560 → "34 600" */
  const sfText = (x, n) => { const t = (+x).toPrecision(n); return /e/.test(t) ? num(+t) : t; };                                                      // to 3 significant figures
  const deg = x => x * Math.PI / 180, ndeg = x => x * 180 / Math.PI;
  /** a typed question: y = the asked symbol, lines = the working [[lhs, rhs], ...], the last line the answer with its unit */
  const neg = v => num(v).replace('-', '−');   // a printed minus sign
  const typed = (id, stem, unit, answer, work, extra) => Object.assign({ id, type: 'num', stem, unit, answer, say: '', work }, extra || {});
  /** a choice question built from a fixed list: [stem, [[right], [wrong, why], ...]] */
  const fixed = (r, id, list) => { const [stem, opts, say] = pick(r, list); return Object.assign(choice(r, id, stem, opts, say || ''), { key: id + stem }); };

  /* ---- S1.2 choose the equation from a worded question ---- */
  const PICK_EQ = [
    ['A motor does 54 000 J of work in 180 s. Which equation gives its power?', [['P = W ÷ t', 'Power is work done ÷ time, and both are given'], ['E = I × V × t', 'This needs a current and a voltage, which you aren\'t given'], ['W = F × d', 'This needs a force and a distance'], ['P = I × V', 'This needs a current and a voltage']]],
    ['A current of 2 A flows for 30 s. Which equation gives the charge?', [['Q = I × t', 'Charge is current × time, and both are given'], ['E = Q × V', 'This needs a voltage, and it gives energy'], ['V = I × R', 'This gives voltage, and needs a resistance'], ['P = I × V', 'This gives power, and needs a voltage']]],
    ['A 5 kg box accelerates at 2 m/s². Which equation gives the resultant force?', [['F = m × a', 'Force is mass × acceleration, and both are given'], ['W = m × g', 'This gives weight, from g, not the acceleration'], ['W = F × d', 'This gives work done, and needs a distance'], ['p = F ÷ A', 'This gives pressure, and needs an area']]],
    ['A wave has a frequency of 50 Hz. Which equation gives its speed?', [['v = f × λ', 'Wave speed is frequency × wavelength'], ['f = 1 ÷ T', 'This links frequency and time period, not speed'], ['v² = u² + (2 × a × s)', 'This is for an object speeding up, not a wave'], ['a = (v − u) ÷ t', 'This gives an acceleration']]],
    ['A 60 kg climber goes up 20 m. Which equation gives the energy gained?', [['GPE = m × g × h', 'Energy gained going up is m × g × h'], ['KE = ½ × m × v²', 'This needs a speed, which you aren\'t given'], ['W = m × g', 'This gives weight, not energy'], ['p = h × ρ × g', 'This gives a pressure difference in a liquid']]],
    ['A lamp has 3 V across it and 0.5 A in it. Which equation gives its resistance?', [['V = I × R', 'V = I × R links voltage, current and resistance'], ['P = I × V', 'This gives power, not resistance'], ['E = Q × V', 'This needs a charge'], ['Q = I × t', 'This needs a time']]],
    ['A force of 400 N acts on 0.02 m². Which equation gives the pressure?', [['p = F ÷ A', 'Pressure is force ÷ area, and both are given'], ['p = h × ρ × g', 'This is for the pressure at a depth in a liquid'], ['W = F × d', 'This needs a distance'], ['ρ = m ÷ V', 'This gives density']]],
    ['A car speeds up from 5 m/s to 25 m/s in 4 s. Which equation gives a?', [['a = (v − u) ÷ t', 'Acceleration is the change in velocity ÷ time'], ['v² = u² + (2 × a × s)', 'This needs a distance, which you aren\'t given'], ['F = m × a', 'This needs a force and a mass'], ['v = f × λ', 'This is for waves']]],
    ['A 2 kg ball moves at 3 m/s. Which equation gives its kinetic energy?', [['KE = ½ × m × v²', 'Kinetic energy needs the mass and the speed'], ['GPE = m × g × h', 'This needs a height, and gives stored energy from height'], ['F = m × a', 'This gives a force'], ['W = m × g', 'This gives weight']]],
    ['A 12 V battery moves 30 C of charge. Which equation gives the energy?', [['E = Q × V', 'Energy transferred is charge × voltage'], ['Q = I × t', 'This gives charge, which you already have'], ['V = I × R', 'This needs a current and a resistance'], ['E = I × V × t', 'This needs a current and a time']]]];
  const NEED = [
    ['You know a motor\'s power. What else do you need to find the work it does?', [['the time it runs for', 'Work done is power × time'], ['the current in it', 'P = W ÷ t links power and work done with time'], ['the force it gives', 'Work done = force × distance needs a distance too'], ['its mass', 'Mass isn\'t in any equation for power']]],
    ['You know the current in a lamp. What else do you need to find the charge?', [['the time it is on for', 'Charge is current × time'], ['the voltage across it', 'Q = I × t: charge needs current and time'], ['its resistance', 'V = I × R gives a voltage, not a charge'], ['its power', 'Power doesn\'t lead to charge without more values']]],
    ['You know a wave\'s speed. What else do you need to find its wavelength?', [['its frequency', 'Wavelength is wave speed ÷ frequency'], ['its amplitude', 'Amplitude isn\'t in v = f × λ'], ['the time it travels for', 'With time you\'d find a distance, not a wavelength'], ['its energy', 'Energy isn\'t in v = f × λ']]],
    ['You know an object\'s mass. What else do you need to find its kinetic energy?', [['its speed', 'KE = ½ × m × v² needs the speed too'], ['its height', 'Height gives gravitational potential energy'], ['its weight', 'Weight comes from mass, so it adds nothing new'], ['its density', 'Density isn\'t in KE = ½ × m × v²']]],
    ['You know the force on a box. What else do you need to find the pressure under it?', [['the area it presses on', 'Pressure is force ÷ area'], ['its mass', 'p = F ÷ A: pressure needs force and area'], ['its volume', 'Volume isn\'t in p = F ÷ A'], ['the distance it moves', 'That gives work done, not pressure']]],
    ['You know a block\'s volume. What else do you need to find its mass?', [['its density', 'Mass is density × volume'], ['its speed', 'Speed isn\'t in ρ = m ÷ V'], ['its area', 'ρ = m ÷ V needs density, not area'], ['its temperature', 'Temperature isn\'t in ρ = m ÷ V']]]];
  C['S1.2'] = { id: 'S1.2', name: 'Choose the equation', point: 'S1.2', T: { which(r) { return fixed(r, 'S1.2-which', PICK_EQ); }, need(r) { return fixed(r, 'S1.2-need', NEED); } } };

  /* ---- S1.3 derived units, and two equations linked ---- */
  const DERIVED = [
    ['Which unit is the same as the joule (J)?', [['N × m'], ['N ÷ m', 'Work done = force × distance moved, so J = N × m, not N ÷ m'], ['W ÷ s', 'Energy = power × time, so J = W × s, not W ÷ s'], ['A × V', 'Power = current × voltage, so A × V is the watt']], 'W = F × d, so a joule is a newton × metre.'],
    ['Which unit is the same as the watt (W)?', [['J ÷ s'], ['J × s', 'Power = work done ÷ time taken, so W = J ÷ s'], ['N × m', 'Force × distance is work done: that is the joule'], ['A ÷ V', 'P = I × V, so W = A × V, not A ÷ V']], 'P = W ÷ t, so a watt is a joule per second.'],
    ['Which unit is the same as the ohm (Ω)?', [['V ÷ A'], ['V × A', 'P = I × V, so V × A is the watt'], ['A ÷ V', 'R = V ÷ I, so Ω = V ÷ A, the other way up'], ['C ÷ s', 'Q = I × t, so C ÷ s is the amp']], 'R = V ÷ I, so an ohm is a volt per amp.'],
    ['Which unit is the same as the coulomb (C)?', [['A × s'], ['A ÷ s', 'Q = I × t, so C = A × s, not A ÷ s'], ['J × V', 'E = Q × V, so C = J ÷ V, not J × V'], ['V ÷ A', 'R = V ÷ I, so V ÷ A is the ohm']], 'Q = I × t, so a coulomb is an amp × second.'],
    ['Which unit is the same as the pascal (Pa)?', [['N ÷ m²'], ['N × m²', 'p = F ÷ A, so Pa = N ÷ m², not N × m²'], ['N ÷ m', 'Pressure is force per area, so the metre is squared'], ['kg ÷ m³', 'That is the unit of density']], 'p = F ÷ A, so a pascal is a newton per square metre.'],
    ['Which unit is the same as the volt (V)?', [['J ÷ C'], ['J × C', 'E = Q × V, so V = J ÷ C, not J × C'], ['C ÷ J', 'V = E ÷ Q, so the joule goes on top'], ['W × A', 'P = I × V, so V = W ÷ A, not W × A']], 'E = Q × V, so a volt is a joule per coulomb.'],
    ['Which unit is the same as the newton (N)?', [['kg × m/s²'], ['kg ÷ m/s²', 'F = m × a, so N = kg × m/s², not kg ÷ m/s²'], ['J × m', 'W = F × d, so N = J ÷ m, not J × m'], ['kg × m/s', 'F = m × a, and acceleration is in m/s², not m/s']], 'F = m × a, so a newton is a kilogram × metre per second squared.']];
  DERIVED.push(
    ['Which unit is the same as N/kg?', [['m/s²', 'W = m × g, and F = m × a, so g is an acceleration: N/kg = m/s²'], ['m/s', 'That is the unit of speed'], ['kg/N', 'That is N/kg the wrong way up'], ['N × kg', 'g = W ÷ m, so the newton is divided by the kilogram']], ''],
    ['Which unit is the same as the hertz (Hz)?', [['1 ÷ s', 'f = 1 ÷ T, so a hertz is one per second'], ['s', 'That is the unit of the time period, T'], ['m/s', 'That is the unit of wave speed'], ['m', 'That is the unit of wavelength']], ''],
    ['Which unit is the same as the unit of momentum?', [['N × s', 'p = m × v is kg m/s, and N × s = kg × m/s² × s = kg m/s'], ['N ÷ s', 'Force × time gives momentum, not force ÷ time'], ['kg × m/s²', 'That is the newton, the unit of force'], ['J ÷ m', 'W = F × d, so J ÷ m is the newton']], ''],
    ['Which unit is the same as J/s?', [['W', 'P = W ÷ t, so a joule per second is a watt'], ['N', 'J ÷ m is the newton, not J ÷ s'], ['C', 'Q = I × t, so the coulomb is A × s'], ['V', 'A volt is a joule per coulomb, not per second']], '']);
  C['S1.3'] = {
    id: 'S1.3', name: 'Derived units and two equations', point: 'S1.3',
    T: {
      unit(r) { return fixed(r, 'S1.3-unit', DERIVED); },
      twoIR(r) {   // V = I × R, then P = I × V
        const I = pick(r, [0.5, 2, 3, 4]), R = pick(r, [5, 6, 10, 12, 20]), V = sf(I * R, 6), P = sf(I * V, 6);
        return typed('S1.3-twoir', 'A current of ⟦' + num(I) + ' A⟧ flows through a ⟦' + num(R) + ' Ω⟧ resistor. Find its power.', 'W', P,
          [['V', 'I × R'], ['V', num(I) + ' × ' + num(R)], ['V', num(V) + ' V'], ['P', 'I × V'], ['P', num(I) + ' × ' + num(V)], ['P', num(P) + ' W']], { key: 'ir' + I + R });
      },
      twoRho(r) {   // m = ρ × V, then W = m × g
        const rho = pick(r, [800, 1000, 2700, 7800]), V = pick(r, [0.01, 0.02, 0.05, 0.1]), m = sf(rho * V, 6), W = sf(m * 10, 6);
        return typed('S1.3-tworho', 'A block: ⟦' + num(V) + ' m³⟧, density ⟦' + num(rho) + ' kg/m³⟧. Find its weight. ⟦g = 10 N/kg⟧', 'N', W,
          [['ρ', 'm ÷ V'], [num(rho), 'm ÷ ' + num(V)], ['m', num(rho) + ' × ' + num(V)], ['m', num(m) + ' kg'], ['W', 'm × g'], ['W', num(m) + ' × 10'], ['W', num(W) + ' N']], { key: 'rho' + rho + V });
      },
      twoWave(r) {  // f = 1 ÷ T, then v = f × λ
        const T = pick(r, [0.02, 0.05, 0.1, 0.25, 0.5]), lam = pick(r, [0.4, 1.5, 2, 3, 6]), f = sf(1 / T, 6), v = sf(f * lam, 6);
        return typed('S1.3-twowave', 'A wave has a time period of ⟦' + num(T) + ' s⟧ and a wavelength of ⟦' + num(lam) + ' m⟧. Find its wave speed.', 'm/s', v,
          [['f', '1 ÷ T'], ['f', '1 ÷ ' + num(T)], ['f', num(f) + ' Hz'], ['v', 'f × λ'], ['v', num(f) + ' × ' + num(lam)], ['v', num(v) + ' m/s']], { key: 'wv' + T + lam });
      },
      twoQ(r) {     // F = m × a, then W = F × d
        const m = pick(r, [2, 4, 5]), a = pick(r, [0.5, 1.5, 2, 3]), d = pick(r, [2, 5, 10, 20]), F = sf(m * a, 6), W = sf(F * d, 6);
        if (!typable(W)) return this.twoQ(r);
        return typed('S1.3-twoq', 'A ⟦' + num(m) + ' kg⟧ trolley accelerates at ⟦' + num(a) + ' m/s²⟧ over ⟦' + num(d) + ' m⟧. Find the work done on it.', 'J', W,
          [['F', 'm × a'], ['F', num(m) + ' × ' + num(a)], ['F', num(F) + ' N'], ['W', 'F × d'], ['W', num(F) + ' × ' + num(d)], ['W', num(W) + ' J']], { key: 'fw' + m + a + d });
      }
    }
  };

  /* ---- S1.14 convert every value before substituting, time and temperature too ---- */
  C['S1.14'] = {
    id: 'S1.14', name: 'Convert, then substitute', point: 'S1.14',
    T: {
      mA(r) {
        const ImA = pick(r, [50, 200, 250, 400, 500]), R = pick(r, [10, 12, 20, 40, 60]), I = ImA / 1000, V = sf(I * R, 6);
        return typed('S1.14-ma', '⟦V = I × R⟧. Find V when ⟦I = ' + num(ImA) + ' mA⟧ and ⟦R = ' + num(R) + ' Ω⟧.', 'V', V,
          [[num(ImA) + ' mA', num(I) + ' A'], ['V', 'I × R'], ['V', num(I) + ' × ' + num(R)], ['V', num(V) + ' V']], { key: 'ma' + ImA + R, group: 'VIR' });
      },
      kJmin(r) {
        const kJ = pick(r, [3, 6, 9, 12, 18, 30]), min = pick(r, [1, 2, 5, 10]), P = sf(kJ * 1000 / (min * 60), 6);
        if (!dp2(P)) return this.kJmin(r);
        return typed('S1.14-kjmin', '⟦P = W ÷ t⟧. Find P when ⟦W = ' + num(kJ) + ' kJ⟧ and ⟦t = ' + num(min) + ' min⟧.', 'W', P,
          [[num(kJ) + ' kJ', num(kJ * 1000) + ' J'], [num(min) + ' min', num(min * 60) + ' s'], ['P', 'W ÷ t'], ['P', num(kJ * 1000) + ' ÷ ' + num(min * 60)], ['P', num(P) + ' W']], { key: 'kj' + kJ + min, group: 'PWt' });
      },
      minQ(r) {
        const I = pick(r, [0.2, 0.5, 1.5, 2, 3]), min = pick(r, [2, 3, 5, 10]), Q = sf(I * min * 60, 6);
        return typed('S1.14-minq', '⟦Q = I × t⟧. Find Q when ⟦I = ' + num(I) + ' A⟧ and ⟦t = ' + num(min) + ' min⟧.', 'C', Q,
          [[num(min) + ' min', num(min * 60) + ' s'], ['Q', 'I × t'], ['Q', num(I) + ' × ' + num(min * 60)], ['Q', num(Q) + ' C']], { key: 'mq' + I + min, group: 'QIt' });
      },
      kHz(r) {
        const [f, lam] = pick(r, [[2, 0.17], [5, 0.068], [20, 0.017], [5, 0.3], [2, 0.75], [10, 0.15], [10, 0.5], [4, 1.25], [20, 0.25]]), v = sf(f * 1000 * lam, 6);   // sound in air, water and steel
        return typed('S1.14-khz', '⟦v = f × λ⟧. Find v when ⟦f = ' + num(f) + ' kHz⟧ and ⟦λ = ' + num(lam) + ' m⟧.', 'm/s', v,
          [[num(f) + ' kHz', num(f * 1000) + ' Hz'], ['v', 'f × λ'], ['v', num(f * 1000) + ' × ' + num(lam)], ['v', num(v) + ' m/s']], { key: 'khz' + f + lam, group: 'vfl' });
      },
      kelvin(r) {   // p₁ ÷ T₁ = p₂ ÷ T₂ with temperatures in °C
        const [c1, c2] = pick(r, [[27, 327], [-73, 127], [27, 177], [7, 147], [-23, 227]]), p1 = pick(r, [100, 120, 150, 200]), T1 = c1 + 273, T2 = c2 + 273, p2 = sf(p1 * T2 / T1, 6);
        return typed('S1.14-kelvin', '⟦p₁ ÷ T₁ = p₂ ÷ T₂⟧. A sealed can at ⟦' + num(p1) + ' kPa⟧, ⟦' + neg(c1) + ' °C⟧ is heated to ⟦' + neg(c2) + ' °C⟧. Find p₂.', 'kPa', p2,
          [['T₁', neg(c1) + ' + 273'], ['T₁', num(T1) + ' K'], ['T₂', neg(c2) + ' + 273'], ['T₂', num(T2) + ' K'], ['p₁ ÷ T₁', 'p₂ ÷ T₂'], [num(p1) + ' ÷ ' + num(T1), 'p₂ ÷ ' + num(T2)], ['p₂', '(' + num(p1) + ' ÷ ' + num(T1) + ') × ' + num(T2)], ['p₂', num(p2) + ' kPa']], { key: 'k' + c1 + c2 + p1 });
      }
    }
  };

  /* ---- S1.15 area and volume units, and two conversions in one question ---- */
  C['S1.15'] = {
    id: 'S1.15', name: 'Area, volume and two conversions', point: 'S1.15',
    T: {
      area(r) {
        const [x, from, to, k] = pick(r, [[25, 'cm²', 'm²', 1e-4], [400, 'cm²', 'm²', 1e-4], [0.5, 'm²', 'cm²', 1e4], [0.02, 'm²', 'cm²', 1e4], [300, 'mm²', 'm²', 1e-6], [2000, 'cm³', 'm³', 1e-6], [0.03, 'm³', 'cm³', 1e6], [500, 'cm³', 'm³', 1e-6]]);
        const v = sf(x * k, 6), step = from[0] === 'c' || to[0] === 'c' ? '100' : '1000', pw = from.slice(-1) === '³' ? 3 : 2;
        return typed('S1.15-area', 'Write ⟦' + num(x) + ' ' + from + '⟧ in ' + to + '.', to, v,
          [['1 ' + (k < 1 ? to : from), (pw === 2 ? step + ' × ' + step : step + ' × ' + step + ' × ' + step) + ' ' + (k < 1 ? from : to)], ['1 ' + (k < 1 ? to : from), num(Math.pow(+step, pw)) + ' ' + (k < 1 ? from : to)], [num(x) + ' ' + from, num(v) + ' ' + to]], { key: 'ar' + x + from, say: '' });
      },
      howMany(r) {
        return fixed(r, 'S1.15-many', [
          ['How many cm² are in 1 m²?', [['10 000', '100 cm × 100 cm = 10 000 cm²'], ['100', 'There are 100 cm in a metre, but an area is squared: 100 × 100'], ['1000', 'That is the number of mm in a metre'], ['1 000 000', 'That is the number of cm³ in 1 m³']]],
          ['How many cm³ are in 1 m³?', [['1 000 000', '100 × 100 × 100 = 1 000 000 cm³'], ['100', 'There are 100 cm in a metre, but a volume is cubed: 100 × 100 × 100'], ['10 000', 'That is the number of cm² in 1 m²'], ['1000', 'That is the number of cm³ in a litre']]],
          ['How many mm² are in 1 m²?', [['1 000 000', '1000 mm × 1000 mm = 1 000 000 mm²'], ['1000', 'There are 1000 mm in a metre, but an area is squared: 1000 × 1000'], ['10 000', 'That is the number of cm² in 1 m²'], ['100', 'That is the number of mm² in 1 cm²']]]]);
      },
      kNcm(r) {   // p = F ÷ A with F in kN and A in cm²
        const kN = pick(r, [1, 2, 3, 5, 6]), cm2 = pick(r, [20, 50, 100, 200]), p = sf(kN * 1000 / (cm2 / 1e4), 6);
        if (!typable(p)) return this.kNcm(r);
        return typed('S1.15-kn', '⟦p = F ÷ A⟧. Find p when ⟦F = ' + num(kN) + ' kN⟧ and ⟦A = ' + num(cm2) + ' cm²⟧.', 'Pa', p,
          [[num(kN) + ' kN', num(kN * 1000) + ' N'], [num(cm2) + ' cm²', num(sf(cm2 / 1e4, 6)) + ' m²'], ['p', 'F ÷ A'], ['p', num(kN * 1000) + ' ÷ ' + num(sf(cm2 / 1e4, 6))], ['p', num(p) + ' Pa']], { key: 'kn' + kN + cm2, group: 'pFA' });
      },
      gcm(r) {    // ρ = m ÷ V with m in g and V in cm³, answer in kg/m³
        const rho = pick(r, [800, 1000, 2700, 7800, 1200]), Vc = pick(r, [50, 100, 200, 500]), g = sf(rho * Vc / 1000, 6), kg = sf(g / 1000, 6), V = sf(Vc / 1e6, 6);
        if (!typable(kg) || !typable(V)) return this.gcm(r);
        return typed('S1.15-gcm', '⟦ρ = m ÷ V⟧. Find ρ in kg/m³ when ⟦m = ' + num(g) + ' g⟧ and ⟦V = ' + num(Vc) + ' cm³⟧.', 'kg/m³', rho,
          [[num(g) + ' g', num(kg) + ' kg'], [num(Vc) + ' cm³', num(V) + ' m³'], ['ρ', 'm ÷ V'], ['ρ', num(kg) + ' ÷ ' + num(V)], ['ρ', num(rho) + ' kg/m³']], { key: 'g' + rho + Vc, group: 'rho' });
      }
    }
  };

  /* ---- S1.4 substitute and calculate ---- */
  // [equation, subject, unit, [symbol, value list, unit] x n, f(values) -> answer, level]
  const SUBS = [
    ['v = f × λ', 'v', 'm/s', [['f', [2, 5, 50, 200], 'Hz'], ['λ', [0.5, 1.5, 3, 4], 'm']], x => x.f * x.λ, 1],
    ['P = I × V', 'P', 'W', [['I', [0.5, 2, 2.5, 4], 'A'], ['V', [6, 12, 230], 'V']], x => x.I * x.V, 1],
    ['F = m × a', 'F', 'N', [['m', [2, 4, 50, 800, 1200], 'kg'], ['a', [0.5, 1.5, 2, 3], 'm/s²']], x => x.m * x.a, 1],
    ['W = F × d', 'W', 'J', [['F', [15, 40, 120, 250], 'N'], ['d', [0.5, 2, 3, 8], 'm']], x => x.F * x.d, 1],
    ['ρ = m ÷ V', 'ρ', 'kg/m³', [['m', [], 'kg'], ['V', [0.02, 0.05, 0.2, 0.5], 'm³']], x => x.m / x.V, 1, r => { const V = pick(r, [0.02, 0.05, 0.2, 0.5]); return { m: sf(pick(r, [800, 1000, 2700, 7800]) * V, 6), V }; }],   // real densities
    ['E = I × V × t', 'E', 'J', [['I', [0.5, 2, 3], 'A'], ['V', [6, 12, 230], 'V'], ['t', [10, 30, 60], 's']], x => x.I * x.V * x.t, 2],
    ['KE = ½ × m × v²', 'KE', 'J', [['m', [2, 4, 50, 800], 'kg'], ['v', [3, 4, 5, 10, 20], 'm/s']], x => 0.5 * x.m * x.v * x.v, 2],
    ['p = h × ρ × g', 'p', 'Pa', [['h', [0.5, 2, 5, 10], 'm'], ['ρ', [800, 1000, 1030], 'kg/m³'], ['g', [10], 'N/kg']], x => x.h * x.ρ * x.g, 2],
    ['GPE = m × g × h', 'GPE', 'J', [['m', [0.5, 2, 60, 75], 'kg'], ['g', [10], 'N/kg'], ['h', [1.5, 4, 12, 20], 'm']], x => x.m * x.g * x.h, 1]];
  function subsItem(r, lv) {
    const E = pick(r, SUBS.filter(e => e[5] === lv)), x = E[6] ? E[6](r) : {}; if (!E[6]) E[3].forEach(q => { x[q[0]] = pick(r, q[1]); });
    const ans = sf(E[4](x), 6); if (!typable(ans) || !dp2(ans) || sf(ans, 3) !== ans) return subsItem(r, lv);
    const rhs = E[0].split(' = ')[1], sub = rhs.replace(/(KE|GPE|[A-Za-zλρ](?![a-z]))/g, k => x[k] != null ? (k === 'v' && /v²/.test(rhs) ? num(x[k]) : num(x[k])) : k);
    return typed('S1.4-sub' + lv, '⟦' + E[0] + '⟧. Find ' + E[1] + ' when ' + E[3].map(q => '⟦' + q[0] + ' = ' + num(x[q[0]]) + ' ' + q[2] + '⟧').join(E[3].length > 2 ? ', ' : ' and ').replace(/, (?=[^,]*$)/, ' and ') + '.', E[2], ans,
      [[E[1], rhs], [E[1], sub], [E[1], num(ans) + ' ' + E[2]]], { key: E[0] + JSON.stringify(x), group: E[0] });
  }
  C['S1.4'] = { id: 'S1.4', name: 'Substitute and calculate', point: 'S1.4', T: { one(r) { return subsItem(r, 1); }, two(r) { return subsItem(r, 2); } } };

  /* ---- S1.5 percentages and efficiency ---- */
  C['S1.5'] = {
    id: 'S1.5', name: 'Percentages, ratios and efficiency', point: 'S1.5',
    T: {
      eff(r) {
        const tot = pick(r, [200, 400, 500, 800, 1000, 2000]), pc = pick(r, [20, 25, 40, 60, 75, 80, 90]), use = sf(tot * pc / 100, 6);
        return typed('S1.5-eff', 'A motor is given ⟦' + num(tot) + ' J⟧ and transfers ⟦' + num(use) + ' J⟧ usefully. Find its efficiency.', '%', pc,
          [['efficiency', '(useful ÷ total) × 100%'], ['efficiency', '(' + num(use) + ' ÷ ' + num(tot) + ') × 100%'], ['efficiency', num(pc) + '%']], { key: 'e' + tot + pc, group: 'eff' });
      },
      useful(r) {
        const tot = pick(r, [200, 300, 500, 800, 1200]), pc = pick(r, [10, 20, 25, 40, 60]), use = sf(tot * pc / 100, 6);
        return typed('S1.5-useful', 'A lamp is ⟦' + num(pc) + '%⟧ efficient. It is given ⟦' + num(tot) + ' J⟧. How much energy does it transfer usefully?', 'J', use,
          [['efficiency', '(useful ÷ total) × 100%'], [num(pc) + '%', '(useful ÷ ' + num(tot) + ') × 100%'], ['useful', '(' + num(pc) + ' ÷ 100) × ' + num(tot)], ['useful', num(use) + ' J']], { key: 'e' + tot + pc, group: 'eff' });
      },
      change(r) {
        const [a, b] = pick(r, [[2, 2.5], [4, 5], [20, 23], [50, 60], [8, 6], [40, 30], [5, 4], [25, 30]]), up = b > a, pc = sf(Math.abs(b - a) / a * 100, 6), w = up ? 'rise' : 'fall';
        return typed('S1.5-change', 'A current goes from ⟦' + num(a) + ' A⟧ to ⟦' + num(b) + ' A⟧. Find the percentage ' + w + '.', '%', pc,
          [[w, (up ? '(new − old)' : '(old − new)') + ' ÷ old × 100%'], [w, '(' + (up ? num(b) + ' − ' + num(a) : num(a) + ' − ' + num(b)) + ') ÷ ' + num(a) + ' × 100%'], [w, num(pc) + '%']], { key: 'c' + a + b });
      },
      ratio(r) {   // a ratio in the form n : 1
        const [unit, P, Q, end] = pick(r, [['A', 'Wire P carries ', 'Wire Q carries ', ''], ['m/s', 'Car P moves at ', 'Car Q moves at ', ''], ['kg', 'Block P has a mass of ', 'Block Q has a mass of ', ''], ['V', 'Lamp P has ', 'Lamp Q has ', ' across it']]);
        const [a, b] = pick(r, [[6, 2], [1.5, 0.5], [12, 4], [10, 2.5], [4.5, 1.5], [20, 8], [9, 6], [7, 2]]), n = sf(a / b, 6);
        return typed('S1.5-ratio', P + '⟦' + num(a) + ' ' + unit + '⟧' + end + '. ' + Q + '⟦' + num(b) + ' ' + unit + '⟧' + end + '. Write ⟦P : Q⟧ as ⟦n : 1⟧.', ': 1', n,
          [['n', 'P ÷ Q'], ['n', num(a) + ' ÷ ' + num(b)], ['n', num(n)]], { key: 'ra' + a + b, group: 'ratio' });
      }
    }
  };

  /* ---- S1.6 areas of rectangles and triangles, volumes of cuboids ---- */
  C['S1.6'] = {
    id: 'S1.6', name: 'Areas and volumes', point: 'S1.6',
    T: {
      rectP(r) {   // area of a rectangular base, then p = F ÷ A
        const a = pick(r, [0.2, 0.4, 0.5, 2]), b = pick(r, [0.1, 0.5, 0.25, 1]), F = pick(r, [100, 200, 400, 600, 1000]), A = sf(a * b, 6), p = sf(F / A, 6);
        if (!typable(p) || !dp2(p)) return this.rectP(r);
        return typed('S1.6-rect', '⟦p = F ÷ A⟧. A ⟦' + num(F) + ' N⟧ crate rests on a ⟦' + num(a) + ' m⟧ by ⟦' + num(b) + ' m⟧ base. Find p.', 'Pa', p,
          [['A', num(a) + ' × ' + num(b)], ['A', num(A) + ' m²'], ['p', 'F ÷ A'], ['p', num(F) + ' ÷ ' + num(A)], ['p', num(p) + ' Pa']], { key: 'r' + a + b + F });
      },
      tri(r) {
        const b = pick(r, [2, 3, 4, 6, 8]), h = pick(r, [1.5, 3, 4, 5, 7]), A = sf(0.5 * b * h, 6);
        return typed('S1.6-tri', 'A triangular sail has a base of ⟦' + num(b) + ' m⟧ and a height of ⟦' + num(h) + ' m⟧. Find its area.', 'm²', A,
          [['area', '½ × base × height'], ['area', '½ × ' + num(b) + ' × ' + num(h)], ['area', num(A) + ' m²']], { key: 't' + b + h });
      },
      cube(r) {
        const [a, b, c] = r() < 0.5 ? (s => [s, s, s])(pick(r, [0.1, 0.2, 0.5, 2, 3])) : [pick(r, [2, 0.5, 1.5]), pick(r, [0.4, 0.5, 0.2]), pick(r, [0.1, 0.2, 3])], V = sf(a * b * c, 6);
        if (!typable(V)) return this.cube(r);
        return typed('S1.6-vol', (a === b && b === c ? 'A cube has sides of ⟦' + num(a) + ' m⟧.' : 'A block measures ⟦' + num(a) + ' m⟧ by ⟦' + num(b) + ' m⟧ by ⟦' + num(c) + ' m⟧.') + ' Find its volume.', 'm³', V,
          [['V', num(a) + ' × ' + num(b) + ' × ' + num(c)], ['V', num(V) + ' m³']], { key: 'v' + a + b + c });
      },
      surf(r) {   // surface area of a cube: six square faces
        const [x, u] = pick(r, [[2, 'cm'], [3, 'cm'], [5, 'cm'], [10, 'cm'], [0.5, 'm'], [0.2, 'm'], [1.5, 'm'], [4, 'cm']]), f = sf(x * x, 6), A = sf(6 * f, 6);
        return typed('S1.6-surf', 'A cube has sides of ⟦' + num(x) + ' ' + u + '⟧. Find its total surface area.', u + '²', A,
          [['one face', num(x) + ' × ' + num(x)], ['one face', num(f) + ' ' + u + '²'], ['surface area', '6 × ' + num(f)], ['surface area', num(A) + ' ' + u + '²']], { key: 'sa' + x + u });
      }
    }
  };

  /* ---- S1.7 sin and inverse sin with angles in degrees (n = sin i ÷ sin r, sin c = 1 ÷ n) ---- */
  C['S1.7'] = {
    id: 'S1.7', name: 'sin and inverse sin', point: 'S1.7',
    T: {
      findN(r) {
        const [i, rr] = pick(r, [[40, 25], [45, 28], [50, 30], [60, 35], [35, 22]]), n = T3(Math.sin(deg(i)) / Math.sin(deg(rr)));
        return typed('S1.7-n', '⟦n = sin i ÷ sin r⟧. Find n when ⟦i = ' + i + '°⟧ and ⟦r = ' + rr + '°⟧. Give it to 3 significant figures.', '', n,
          [['n', 'sin i ÷ sin r'], ['n', 'sin ' + i + '° ÷ sin ' + rr + '°'], ['n', num(sf(Math.sin(deg(i)), 4)) + ' ÷ ' + num(sf(Math.sin(deg(rr)), 4))], ['n', sfText(n, 3)]], { key: 'n' + i + rr, group: 'snell', exact: sfText(n, 3) });
      },
      findR(r) {
        const n = pick(r, [1.33, 1.5, 1.6, 2.4]), i = pick(r, [30, 40, 50, 60]), rr = T3(ndeg(Math.asin(Math.sin(deg(i)) / n)));
        return typed('S1.7-r', '⟦n = sin i ÷ sin r⟧. Find r when ⟦n = ' + num(n) + '⟧ and ⟦i = ' + i + '°⟧. Give it to 3 significant figures.', '°', rr,
          [['n', 'sin i ÷ sin r'], [num(n), 'sin ' + i + '° ÷ sin r'], ['sin r', 'sin ' + i + '° ÷ ' + num(n)], ['r', 'sin⁻¹(sin ' + i + '° ÷ ' + num(n) + ')'], ['r', sfText(rr, 3) + '°']], { key: 'r' + n + i, group: 'snell', exact: sfText(rr, 3) });
      },
      crit(r) {
        const n = pick(r, [1.33, 1.5, 1.6, 2.4]), c = T3(ndeg(Math.asin(1 / n)));
        return typed('S1.7-c', '⟦sin c = 1 ÷ n⟧. Find the critical angle c when ⟦n = ' + num(n) + '⟧. Give it to 3 significant figures.', '°', c,
          [['sin c', '1 ÷ n'], ['sin c', '1 ÷ ' + num(n)], ['c', 'sin⁻¹(1 ÷ ' + num(n) + ')'], ['c', sfText(c, 3) + '°']], { key: 'c' + n, exact: sfText(c, 3) });
      }
    }
  };

  /* ---- S1.8 several steps, and a change rather than a final value ---- */
  C['S1.8'] = {
    id: 'S1.8', name: 'Several steps and changes', point: 'S1.8',
    T: {
      dKE(r) {
        const [m, what] = pick(r, [[2, 'trolley'], [4, 'trolley'], [60, 'cyclist'], [800, 'car'], [1000, 'car']]), [u, v] = pick(r, m < 10 ? [[1, 2], [1, 3], [2, 3], [2, 4]] : [[4, 10], [5, 15], [10, 20], [6, 8]]), k1 = sf(0.5 * m * u * u, 6), k2 = sf(0.5 * m * v * v, 6), d = sf(k2 - k1, 6);
        if (!typable(d)) return this.dKE(r);
        return typed('S1.8-dke', (m === 800 ? 'An ⟦' : 'A ⟦') + num(m) + ' kg⟧ ' + what + ' goes from ⟦' + u + ' m/s⟧ to ⟦' + v + ' m/s⟧. Find the ' + what + '\'s gain in KE.', 'J', d,
          [['KE before', '½ × ' + num(m) + ' × ' + u + '²'], ['KE before', num(k1) + ' J'], ['KE after', '½ × ' + num(m) + ' × ' + v + '²'], ['KE after', num(k2) + ' J'], ['gain', num(k2) + ' − ' + num(k1)], ['gain', num(d) + ' J']], { key: 'dk' + m + u + v });
      },
      dGPE(r) {
        const [m, what] = pick(r, [[0.5, 'ball'], [2, 'ball'], [4, 'rock'], [60, 'diver']]), [h1, h2] = pick(r, [[20, 5], [12, 2], [30, 10], [8, 3]]), d = sf(m * 10 * (h1 - h2), 6);
        return typed('S1.8-dgpe', 'A ⟦' + num(m) + ' kg⟧ ' + what + ' falls from ⟦' + h1 + ' m⟧ to ⟦' + h2 + ' m⟧. Find the ' + what + '\'s loss of GPE. ⟦g = 10 N/kg⟧', 'J', d,
          [['drop', h1 + ' − ' + h2], ['drop', (h1 - h2) + ' m'], ['GPE lost', 'm × g × h'], ['GPE lost', num(m) + ' × 10 × ' + (h1 - h2)], ['GPE lost', num(d) + ' J']], { key: 'dg' + m + h1 + h2 });
      },
      steps(r) {
        const m = pick(r, [2, 4, 5]), a = pick(r, [0.5, 1, 1.5]), t = pick(r, [2, 3, 4]), v = a * t, KE = sf(0.5 * m * v * v, 6);
        if (sf(KE, 3) !== KE) return this.steps(r);   // at most 3 significant figures, so a rounded answer is the answer
        return typed('S1.8-steps', 'A ⟦' + num(m) + ' kg⟧ trolley accelerates from rest at ⟦' + a + ' m/s²⟧ for ⟦' + t + ' s⟧. Find the trolley\'s KE.', 'J', KE,
          [['u', '0 m/s (it starts from rest)'], ['a', '(v − u) ÷ t'], [String(a), '(v − 0) ÷ ' + t], ['v', a + ' × ' + t], ['v', v + ' m/s'], ['KE', '½ × m × v²'], ['KE', '½ × ' + num(m) + ' × ' + v + '²'], ['KE', num(KE) + ' J']], { key: 's' + m + a + t });
      }
    }
  };

  /* ---- S1.9 say what a calculated value shows ---- */
  C['S1.9'] = { id: 'S1.9', name: 'What a value shows', point: 'S1.9', T: { shows(r) { return fixed(r, 'S1.9-shows', [
    ['A student works out an efficiency of 120%. What does this show?', [['A mistake: no device is more than 100% efficient', 'Energy can\'t be made, so efficiency can\'t be over 100%'], ['The device makes extra energy', 'Energy can\'t be made, so the useful output can\'t be more than the total'], ['The device is very efficient', 'Above 100% isn\'t possible, so something has gone wrong'], ['It wastes 20% of its energy', 'Wasting energy would give less than 100%, not more']]],
    ['A block\'s density is 800 kg/m³. Water\'s is 1000 kg/m³. What does this show?', [['The block floats in water', 'Less dense than water, so it floats'], ['The block sinks in water', 'Only things denser than water sink'], ['A mistake: no solid is less dense than water', 'Wood and many plastics are less dense than water'], ['The block is lighter than any water', 'Density is mass per volume: a big block can still be heavy']]],
    ['A kettle\'s efficiency works out at 90%. What does this show?', [['Most of the energy goes into heating the water', '90% of the energy supplied is useful, so only 10% is wasted'], ['A mistake: nothing is 90% efficient', 'Heaters can be very efficient: the wasted energy is small'], ['90% of the energy is wasted', 'Efficiency is the useful part, so 10% is wasted'], ['The kettle makes 10% more energy', 'Energy can\'t be made']]],
    ['A ball\'s speed works out at 12 m/s after falling. What does this show?', [['A sensible answer for a fall of a few metres', 'Falling from about 7 m gives about 12 m/s, so it makes sense'], ['A mistake: balls can\'t fall that fast', 'Falling from about 7 m gives about 12 m/s'], ['The ball is speeding up at 12 m/s²', 'That is a speed, not an acceleration'], ['The ball is falling at the speed of sound', 'Sound travels at about 340 m/s']]],
    ['A lamp\'s resistance works out at 0.5 Ω, then 12 Ω when hot. What does this show?', [['Its resistance rises as it heats up', 'A filament gets hotter as the current rises, and its resistance goes up'], ['A mistake: resistance never changes', 'A filament lamp\'s resistance rises as it gets hotter'], ['The current rises as it heats up', 'More resistance means less current for the same voltage'], ['Its voltage falls to zero', 'Resistance alone says nothing about that']]],
    ['A person\'s walking speed works out at 140 m/s. What does this show?', [['A mistake, such as a unit not converted: walking is about 1.5 m/s', 'Walking is about 1.5 m/s, so 140 m/s must be a slip'], ['The person walks fast', '140 m/s is faster than a racing car, so it can\'t be right'], ['The answer needs rounding', 'Rounding won\'t fix a value about 100 times too big'], ['The unit should be km/h', '140 km/h is still far too fast for walking']]],
    ['A resistor\'s resistance works out at −20 Ω. What does this show?', [['A mistake: a resistance can\'t be negative', 'Resistance is never negative, so something went wrong'], ['The current flows backwards', 'Turning the current round doesn\'t make resistance negative'], ['The resistor supplies energy to the circuit', 'A resistor only takes energy from the circuit'], ['The resistor is very good', 'A negative value means something has gone wrong']]]]); } } };

  /* ---- S1.16 read and write standard form, and work with it on a calculator ---- */
  C['S1.16'] = {
    id: 'S1.16', name: 'Standard form', point: 'S1.16',
    T: {
      write(r) {
        const m = pick(r, [2.4, 3.6, 5.2, 6.8, 7.5, 1.5]), p = pick(r, [-6, -5, -4, -3, 3, 4, 5, 6]), v = m * Math.pow(10, p), ord = num(sf(v, 6));
        const s = num(m) + ' × ' + pow10(p), big = p > 0;
        return Object.assign(choice(r, 'S1.16-write', 'Write ⟦' + ord + '⟧ in standard form.',
          [[s, 'The decimal point moves ' + Math.abs(p) + ' places, and ' + (big ? 'a big number has a positive power' : 'a small number has a negative power')], [num(m) + ' × ' + pow10(-p), big ? 'A big number has a positive power of ten' : 'A small number has a negative power of ten'],
           [num(m) + ' × ' + pow10(big ? p - 1 : p + 1), 'Count again: the decimal point moves ' + Math.abs(p) + ' places'], [num(m * 10) + ' × ' + pow10(big ? p - 1 : p - 1), 'The first number must be between 1 and 10']], ''), { key: 'sf' + m + p });
      },
      order(r) { return fixed(r, 'S1.16-order', [
        ['Which is the largest?', [['2.1 × 10⁴', 'The biggest power of ten wins: 2.1 × 10⁴ is 21 000'], ['9.8 × 10³', '9.8 × 10³ is 9800, less than 21 000'], ['5.0 × 10⁻⁴', 'A negative power makes a small number: 0.0005'], ['7.5 × 10²', '7.5 × 10² is only 750']]],
        ['Which is the smallest?', [['8 × 10⁻⁶', '10⁻⁶ is the smallest power here: 0.000 008'], ['2 × 10⁻⁵', '2 × 10⁻⁵ is 0.000 02, more than 0.000 008'], ['1 × 10⁻³', '1 × 10⁻³ is 0.001'], ['5 × 10⁻⁴', '5 × 10⁻⁴ is 0.0005']]],
        ['Which is the largest?', [['3 × 10⁻²', '−2 is the highest power here, so 0.03 is the largest'], ['9 × 10⁻³', '9 × 10⁻³ is 0.009, less than 0.03'], ['6 × 10⁻⁴', '6 × 10⁻⁴ is 0.0006'], ['8 × 10⁻⁵', '8 × 10⁻⁵ is 0.000 08']]],
        ['Which is the smallest?', [['4.5 × 10²', '4.5 × 10² is 450'], ['9.9 × 10²', '9.9 × 10² is 990, more than 450'], ['1.2 × 10³', '1.2 × 10³ is 1200'], ['3.0 × 10⁴', '3.0 × 10⁴ is 30 000']]],
        ['Which wavelength is the longest?', [['1 × 10⁻² m', '−2 is the highest power here: 1 cm, a microwave'], ['3 × 10⁻⁵ m', '3 × 10⁻⁵ m is 0.03 mm'], ['5 × 10⁻⁷ m', '5 × 10⁻⁷ m is visible light, far shorter'], ['1 × 10⁻¹⁰ m', '1 × 10⁻¹⁰ m is an X-ray, the shortest here']]],
        ['Which distance is the greatest?', [['1.5 × 10¹¹ m', '10¹¹ is the biggest power here: Earth to the Sun'], ['9.5 × 10⁹ m', '9.5 × 10⁹ m is less: compare the powers before the first numbers'], ['3.8 × 10⁸ m', '3.8 × 10⁸ m is Earth to the Moon'], ['6.4 × 10⁶ m', '6.4 × 10⁶ m is the Earth\'s radius']]]]); },
      fix(r) {   // a number × a power of ten that isn't standard form yet: the power moves the other way to the first number
        const m = pick(r, [34, 52, 68, 47, 0.56, 0.72, 0.25]), p = pick(r, [3, 4, 6, -3, -4, -6]), big = m >= 10, d = big ? 1 : -1, mm = sf(big ? m / 10 : m * 10, 6);
        return Object.assign(choice(r, 'S1.16-fix', 'Write ⟦' + num(m) + ' × ' + pow10(p) + '⟧ in standard form.',
          [[num(mm) + ' × ' + pow10(p + d), big ? 'The first number gets 10 times smaller, so the power goes up by one' : 'The first number gets 10 times bigger, so the power goes down by one'],
           [num(mm) + ' × ' + pow10(p - d), big ? 'The first number got smaller, so the power must go up, not down' : 'The first number got bigger, so the power must go down, not up'],
           [num(mm) + ' × ' + pow10(p), 'Changing the first number changes the value unless the power changes too'],
           [num(sf(big ? m / 100 : m * 100, 6)) + ' × ' + pow10(p + 2 * d), big ? 'The first number must be at least 1' : 'The first number must be less than 10']], ''), { key: 'fx' + m + p });
      },
      calcStd(r) { return fixed(r, 'S1.16-std', [
        ['Work out ⟦(6 × 10⁸) × (4 × 10³)⟧ in standard form.', [['2.4 × 10¹²', '6 × 4 = 24 and 8 + 3 = 11, then 24 × 10¹¹ = 2.4 × 10¹²'], ['24 × 10¹¹', 'The first number must be less than 10'], ['2.4 × 10¹¹', '24 is 2.4 × 10, so the power goes up by one'], ['2.4 × 10²⁴', 'Multiplying adds the powers; it doesn\'t multiply them']]],
        ['Work out ⟦(5 × 10⁻³) × (3 × 10⁻⁴)⟧ in standard form.', [['1.5 × 10⁻⁶', '5 × 3 = 15 and −3 + −4 = −7, then 15 × 10⁻⁷ = 1.5 × 10⁻⁶'], ['15 × 10⁻⁷', 'The first number must be less than 10'], ['1.5 × 10⁻⁸', '15 is 1.5 × 10, so the power goes up by one: −7 + 1 = −6'], ['1.5 × 10¹²', 'Multiplying adds the powers; it doesn\'t multiply them']]],
        ['Work out ⟦(3 × 10⁴) ÷ (6 × 10⁻²)⟧ in standard form.', [['5 × 10⁵', '3 ÷ 6 = 0.5 and 4 − (−2) = 6, then 0.5 × 10⁶ = 5 × 10⁵'], ['0.5 × 10⁶', 'The first number must be at least 1'], ['5 × 10¹', 'Dividing by 10⁻² adds 2 to the power: 4 − (−2) = 6'], ['5 × 10⁶', '0.5 is 5 × 10⁻¹, so the power goes down by one']]],
        ['Work out ⟦(8 × 10⁶) ÷ (2 × 10²)⟧ in standard form.', [['4 × 10⁴', '8 ÷ 2 = 4 and 6 − 2 = 4'], ['4 × 10³', 'Divide powers by taking them away: 6 − 2 = 4, not 6 ÷ 2'], ['4 × 10⁸', 'Dividing takes the powers away; it doesn\'t add them'], ['1.6 × 10⁹', 'That multiplies; the question divides']]],
        ['Work out ⟦(2.5 × 10³) × (4 × 10⁵)⟧ in standard form.', [['1 × 10⁹', '2.5 × 4 = 10 and 3 + 5 = 8, then 10 × 10⁸ = 1 × 10⁹'], ['10 × 10⁸', 'The first number must be less than 10'], ['1 × 10⁸', '10 is 1 × 10¹, so the power goes up by one'], ['1 × 10¹⁵', 'Multiplying adds the powers; it doesn\'t multiply them']]],
        ['Work out ⟦(9 × 10⁻⁵) ÷ (3 × 10²)⟧ in standard form.', [['3 × 10⁻⁷', '9 ÷ 3 = 3 and −5 − 2 = −7'], ['3 × 10⁻³', 'Dividing takes the powers away: −5 − 2 = −7'], ['3 × 10⁷', 'A minus sign was lost: −5 − 2 = −7'], ['2.7 × 10⁻²', 'That multiplies; the question divides']]],
        ['Light from the Sun takes ⟦5 × 10² s⟧ to reach Earth at ⟦3 × 10⁸ m/s⟧. How far away is the Sun?', [['1.5 × 10¹¹ m', 'distance = speed × time: 3 × 5 = 15 and 8 + 2 = 10, then 15 × 10¹⁰ = 1.5 × 10¹¹'], ['15 × 10¹⁰ m', 'The first number must be less than 10'], ['1.5 × 10¹⁰ m', '15 is 1.5 × 10, so the power goes up by one'], ['6 × 10⁵ m', 'That divides; distance = speed × time multiplies']]]]); },
      read(r) {
        const m = pick(r, [2.5, 3.2, 6.1, 4.8, 1.25]), p = pick(r, [-4, -3, -2, 3, 4, 5]), v = sf(m * Math.pow(10, p), 6);
        if (!typable(v)) return this.read(r);
        return typed('S1.16-read', 'Write ⟦' + num(m) + ' × ' + pow10(p) + '⟧ as an ordinary number.', '', v, [[num(m) + ' × ' + pow10(p), num(v)]], { key: 'sf' + m + p });
      },
      calc(r) {
        const [a, pa, b, pb, op] = pick(r, [[3, 8, 2, -3, '×'], [6, 5, 3, 2, '÷'], [4, 6, 2, 3, '÷'], [1.5, 3, 4, 2, '×'], [8, -2, 2, -5, '÷'], [2.5, -3, 4, 5, '×']]);
        const v = sf(op === '×' ? a * b * Math.pow(10, pa + pb) : a / b * Math.pow(10, pa - pb), 6);
        if (!typable(v)) return this.calc(r);
        return typed('S1.16-calc', 'Work out ⟦(' + num(a) + ' × ' + pow10(pa) + ') ' + op + ' (' + num(b) + ' × ' + pow10(pb) + ')⟧. Write it as an ordinary number.', '', v,
          [['answer', num(sf(op === '×' ? a * b : a / b, 6)) + ' × ' + pow10(op === '×' ? pa + pb : pa - pb)], ['answer', num(v)]], { key: 'sx' + a + pa + b + pb });
      }
    }
  };

  /* ---- S1.17 estimate, and sense-check the size of an answer ---- */
  C['S1.17'] = {
    id: 'S1.17', name: 'Estimate and sense-check', point: 'S1.17',
    T: {
      sensible(r) { return fixed(r, 'S1.17-size', [
        ['Which is a sensible mass for a car?', [['1 × 10³ kg', '1000 kg, about a tonne, is a car'], ['1 × 10⁶ kg', 'That is 1000 tonnes, more like a ship'], ['1 × 10¹ kg', 'That is about a bag of shopping'], ['1 × 10⁻³ kg', 'That is 1 g, about a paper clip']]],
        ['Which is a sensible mass for an apple?', [['1 × 10⁻¹ kg', '0.1 kg is 100 g, about an apple'], ['1 × 10¹ kg', 'That is 10 kg, a heavy suitcase'], ['1 × 10⁻³ kg', 'That is 1 g, about a paper clip'], ['1 × 10² kg', 'That is 100 kg, more than a person']]],
        ['Which is a sensible diameter for an atom?', [['1 × 10⁻¹⁰ m', 'An atom is about 0.1 nm across'], ['1 × 10⁻³ m', 'That is 1 mm, big enough to see'], ['1 × 10⁻⁶ m', 'That is about the size of a bacterium'], ['1 × 10⁻¹⁵ m', 'That is about the size of a nucleus']]],
        ['Which is a sensible wavelength for visible light?', [['5 × 10⁻⁷ m', 'Visible light is about 400 to 700 nm'], ['5 × 10⁻² m', 'That is 5 cm, a microwave'], ['5 × 10⁻¹¹ m', 'That is an X-ray or gamma ray'], ['5 × 10² m', 'That is a radio wave']]],
        ['Which is the speed of light?', [['3 × 10⁸ m/s', 'That is 300 000 km every second'], ['3 × 10² m/s', 'That is about the speed of sound'], ['3 × 10⁵ m/s', 'That is 3 × 10⁵ km/s written as m/s by mistake'], ['3 × 10¹² m/s', 'Nothing travels faster than light']]],
        ['Which is a sensible height for a mountain?', [['5 × 10³ m', '5000 m is a high mountain'], ['5 × 10⁵ m', 'That is 500 km, higher than the space station orbits'], ['5 × 10¹ m', 'That is 50 m, a small hill'], ['5 × 10⁻³ m', 'That is 5 mm']]],
        ['Which is a sensible thickness for a sheet of paper?', [['1 × 10⁻⁴ m', '0.1 mm is a sheet of paper'], ['1 × 10⁻² m', 'That is 1 cm, a thick book'], ['1 × 10⁻⁷ m', 'That is less than the wavelength of light'], ['1 × 10¹ m', 'That is 10 m']]],
        ['Which is a sensible frequency for a sound you can hear?', [['1 × 10³ Hz', 'People hear about 20 Hz to 20 000 Hz'], ['1 × 10⁶ Hz', 'That is ultrasound, far above hearing'], ['1 × 10⁻¹ Hz', 'That is one vibration every 10 s, far too low'], ['1 × 10⁹ Hz', 'That is a microwave frequency']]],
        ['Which is a sensible density for water?', [['1 × 10³ kg/m³', 'A cubic metre of water has a mass of 1000 kg'], ['1 × 10¹ kg/m³', 'Only 10 kg in a cubic metre: closer to a gas'], ['1 × 10⁶ kg/m³', 'That is far denser than any metal'], ['1 × 10⁻³ kg/m³', 'That is less dense than air']]],
        ['Which is the speed of sound in air?', [['3.4 × 10² m/s', 'About 340 m/s'], ['3.0 × 10⁸ m/s', 'That is the speed of light'], ['3.4 × 10⁴ m/s', 'That is 34 km every second, faster than any rocket'], ['3.4 × 10⁻¹ m/s', 'That is slower than walking']]],
        ['Which is a sensible distance from the Earth to the Sun?', [['1.5 × 10¹¹ m', 'About 150 million km'], ['1.5 × 10⁸ m', 'That is 150 000 km, less than the distance to the Moon'], ['1.5 × 10¹⁶ m', 'That is more than a light-year; sunlight takes about 8 minutes'], ['1.5 × 10⁵ m', 'That is 150 km']]],
        ['Which is a sensible mass for a person?', [['7 × 10¹ kg', '70 kg is a typical adult'], ['7 × 10³ kg', 'That is 7 tonnes, an elephant'], ['7 × 10⁻¹ kg', 'That is 700 g, less than a bag of sugar'], ['7 × 10⁵ kg', 'That is 700 tonnes, more than a loaded jumbo jet']]]]); },
      estimate(r) {
        const [a, pa, b, pb, m, w] = pick(r, [[5.8, 6, 2.1, 2, 3, 6], [3.9, 8, 2.1, 3, 2, 4], [8.2, 5, 4.1, 2, 2, 1], [6.1, 7, 2.9, 4, 2, 1], [9.2, 9, 3.1, 6, 3, 9], [7.9, 4, 2.1, 1, 4, 2]]), p = pa - pb, q = r() < 0.5 ? p + 1 : p - 1;
        return Object.assign(choice(r, 'S1.17-est', 'Without a calculator, which is closest to ⟦(' + num(a) + ' × ' + pow10(pa) + ') ÷ (' + num(b) + ' × ' + pow10(pb) + ')⟧?',
          [[m + ' × ' + pow10(p), ''], [m + ' × ' + pow10(q), 'Dividing the powers of ten gives ' + pow10(p)], [w + ' × ' + pow10(p), 'Divide the first numbers too: ' + num(a) + ' ÷ ' + num(b) + ' is about ' + m], [w + ' × ' + pow10(q), 'Divide both parts: ' + num(a) + ' ÷ ' + num(b) + ' is about ' + m + ', and the powers give ' + pow10(p)]],
          'Round: ' + num(a) + ' ÷ ' + num(b) + ' is about ' + m + ', and ' + pow10(pa) + ' ÷ ' + pow10(pb) + ' = ' + pow10(p) + '.'), { key: 'est' + a + b });
      }
    }
  };

  /* ---- S1.18 significant figures ---- */
  C['S1.18'] = {
    id: 'S1.18', name: 'Significant figures', point: 'S1.18',
    T: {
      round(r) {
        const [x, n] = pick(r, [[0.004572, 2], [34560, 3], [2.6666667, 3], [0.08136, 2], [1.4049, 3], [56.78, 2], [0.3547, 2], [12.346, 3], [7.0083, 3], [905.6, 2], [0.0599, 2], [3.996, 3], [2.0349, 2], [61.97, 3], [0.00506, 2], [4.4449, 2], [0.7071, 2], [6.0249, 3], [0.01995, 2], [149.6, 2]]), v = sf(x, n), t = sfText(x, n);
        return typed('S1.18-round', 'Write ⟦' + num(x) + '⟧ to ' + n + ' significant figures.', '', v, [['to ' + n + ' significant figures', t]], { key: 'rd' + x, exact: t });
      },
      dp(r) { return fixed(r, 'S1.18-dp', [
        ['Write ⟦0.04567⟧ to 2 significant figures.', [['0.046', 'The first figure that counts is 4; the 6 after the 5 rounds it up'], ['0.05', 'That is 1 significant figure'], ['0.045', 'Round, don\'t cut: the next figure is 6'], ['0.0457', 'That is 3 significant figures']]],
        ['Write ⟦3.0482⟧ to 3 significant figures.', [['3.05', 'Keep 3, 0 and 4; the next figure, 8, rounds the 4 up'], ['3.048', 'That is 4 significant figures'], ['3.04', 'Round, don\'t cut: the next figure is 8'], ['3.0', 'That is 2 significant figures']]],
        ['Write ⟦0.0019⟧ to 1 significant figure.', [['0.002', 'The first figure that counts is 1; the 9 rounds it up'], ['0.001', 'Round, don\'t cut: the next figure is 9'], ['0.0', 'The zeros at the start don\'t count, so this loses the value'], ['0.0020', 'That is 2 significant figures']]],
        ['Write ⟦72 480⟧ to 2 significant figures.', [['72 000', 'Keep the size: the other places fill with zeros'], ['72', 'That changes the size: 72 is not 72 thousand'], ['73 000', 'The next figure is 4, so the 2 stays'], ['72 500', 'That is 3 significant figures']]],
        ['Write ⟦0.996⟧ to 2 significant figures.', [['1.0', '0.996 rounds up to 1.00; to 2 figures that is 1.0'], ['0.99', 'Round, don\'t cut: the next figure is 6'], ['1', 'That is 1 significant figure; 1.0 shows 2'], ['1.00', 'That is 3 significant figures']]],
        ['Write ⟦5649⟧ to 1 significant figure.', [['6000', 'The next figure after 5 is 6, so it rounds up; zeros keep the size'], ['5000', 'Round, don\'t cut: the next figure is 6'], ['6', 'That changes the size: write 6000'], ['5600', 'That is 2 significant figures']]]]); },
      count(r) {
        const [x, n, why] = pick(r, [['0.300', 3, 'the first zero doesn\'t count; the two at the end do'], ['105', 3, 'a zero between other figures counts'], ['0.0047', 2, 'the zeros before 4 don\'t count'], ['6.020', 4, 'a zero between figures counts, and so does one at the end after the point'], ['0.0705', 3, 'the zeros before 7 don\'t count; the 0 between 7 and 5 does'], ['2.40', 3, 'a zero at the end after the point counts'], ['0.006', 1, 'the zeros before 6 don\'t count'],
          ['1500.0', 5, 'zeros after the point count, so the zeros before it do too'], ['3.08', 3, 'a zero between other figures counts'], ['0.0120', 3, 'the first two zeros don\'t count; the last one does'],
          ['45', 2, 'both figures count'], ['0.50', 2, 'the first zero doesn\'t count; the last one does'], ['7.0', 2, 'a zero at the end after the point counts'], ['2.0040', 5, 'every zero after the 2 counts'], ['0.8', 1, 'the zero before the point doesn\'t count'], ['30.06', 4, 'zeros between other figures count']]);
        return Object.assign(typed('S1.18-count', 'How many significant figures does ⟦' + x + '⟧ have?', '', n, null, { key: 'ct' + x }), { say: n + ': ' + why + '.' });
      },
      calc(r) {
        const [a, op, b, n] = pick(r, [[7.3, '÷', 2.9, 2], [4.6, '×', 3.7, 2], [12, '÷', 7, 3], [0.82, '×', 9.5, 2], [5.2, '÷', 0.37, 3], [230, '÷', 13, 2], [6.4, '×', 0.29, 3], [9.81, '×', 2.5, 3], [1.6, '÷', 0.45, 2], [15, '÷', 4.2, 3], [0.25, '×', 0.36, 2]]), x = op === '×' ? a * b : a / b, t = sfText(x, n);
        return typed('S1.18-calc', 'Work out ⟦' + num(a) + ' ' + op + ' ' + num(b) + '⟧. Give it to ' + n + ' significant figures.', '', sf(x, n), [['answer', num(+x.toPrecision(7))], ['answer', t]], { key: 'sc' + a + b, exact: t });
      },
      data(r) { return fixed(r, 'S1.18-data', [
        ['Data: 4.20 V, 0.340 A. Calculator: 12.352941 Ω. How should you write the answer?', [['12.4 Ω', 'The data have 3 significant figures, so the answer has 3'], ['12 Ω', 'That is only 2 significant figures; the data have 3'], ['12.352941 Ω', 'Far more figures than the data can support'], ['12.35 Ω', 'That is 4 significant figures; the data have 3']]],
        ['Data: 2.5 kg, 3.0 m/s². Calculator: 7.5 N. How should you write the answer?', [['7.5 N', 'The data have 2 significant figures, so the answer has 2'], ['7.50 N', 'That adds a figure the data don\'t have'], ['8 N', 'That rounds away a figure the data do have'], ['7 N', 'That is rounded down, and to 1 figure']]],
        ['Data: 1.75 m, 0.80 s. Calculator: 2.1875 m/s. How should you write the answer?', [['2.2 m/s', 'The least precise value, 0.80 s, has 2 significant figures'], ['2.1875 m/s', 'Far more figures than the data can support'], ['2.19 m/s', 'The least precise value, 0.80 s, has 2 significant figures'], ['2 m/s', 'That is 1 figure: the data have at least 2']]]]); }
    }
  };

  /* ---- S1.19 show-that answers, and a mean to the readings' decimal places ---- */
  C['S1.19'] = {
    id: 'S1.19', name: 'Show that, means and readings', point: 'S1.19',
    T: {
      show(r) {   // a show-that answer is given to one more figure than the value to show
        const [shown, calc, unit, right, cut, q] = pick(r, [[0.4, 0.4167, 'A', '0.42', '0.41', 'the current'], [3, 2.857, 'm/s', '2.9', '2.8', 'the speed'], [50, 48.6, 'N', '49', '48', 'the force'], [1.5, 1.4583, 'm', '1.46', '1.45', 'the height'], [6, 6.25, 'W', '6.3', '6.2', 'the power'], [2, 1.96, 'kg', '2.0', '1.9', 'the mass'], [0.8, 0.786, 'J', '0.79', '0.78', 'the energy'], [12, 11.68, 'Ω', '11.7', '11.6', 'the resistance'], [4, 3.87, 's', '3.9', '3.8', 'the time']]);
        const stem = 'Show that ' + q + ' is about ' + num(shown) + ' ' + unit + '. Your calculator shows ' + num(calc) + '. What do you write?';
        const opts = [[right + ' ' + unit, ''], [num(shown) + ' ' + unit, 'That only copies the value you were asked to show'], [cut + ' ' + unit, 'Round, don\'t just cut off the last figures']];
        return Object.assign(choice(r, 'S1.19-show', stem, opts, 'Give one more significant figure than the value you were asked to show.'), { key: 'sh' + shown });
      },
      read(r) {   // a reading is written with every figure the instrument shows, trailing zeros included
        const [inst, shows, unit, cut, more] = pick(r, [['A balance', '12.40', 'g', '12.4', '12.400'], ['A stopwatch', '3.50', 's', '3.5', '3.500'], ['A voltmeter', '6.0', 'V', '6', '6.00'], ['An ammeter', '0.20', 'A', '0.2', '0.200'], ['A digital thermometer', '25.0', '°C', '25', '25.00'], ['A balance', '8.30', 'g', '8.3', '8.300'], ['A digital force meter', '2.50', 'N', '2.5', '2.500'], ['A digital ammeter', '1.20', 'A', '1.2', '1.200'], ['A digital voltmeter', '12.0', 'V', '12', '12.00']]);
        const opts = [[shows + ' ' + unit, 'Every figure on the display is part of the reading, zeros too'], [cut + ' ' + unit, 'Dropping the last 0 hides how precisely it was measured'], [more + ' ' + unit, 'That adds a figure the display never showed']];
        return Object.assign(choice(r, 'S1.19-read', inst + ' shows ⟦' + shows + '⟧. How do you write the reading?', opts, ''), { key: 'rd' + shows + unit, group: 'read' });
      },
      mean(r) {
        const set = pick(r, [[2.4, 2.6, 2.6], [1.3, 1.5, 1.5], [3.2, 3.5, 3.4], [12.1, 12.4, 12.3], [0.52, 0.55, 0.57], [4.6, 4.9, 4.8], [2.1, 2.2, 2.4], [8.4, 8.9, 8.6], [5.2, 5.5, 5.4], [1.42, 1.47, 1.45], [9.6, 9.9, 9.8]]), dp = (String(set[0]).split('.')[1] || '').length;
        const raw = (set[0] + set[1] + set[2]) / 3, m = +raw.toFixed(dp);
        if (Math.abs(raw - m) < 1e-9) return this.mean(r);
        return typed('S1.19-mean', 'Find the mean of ⟦' + set.slice(0, 2).map(v => num(v) + ' s').join(', ') + '⟧ and ⟦' + num(set[2]) + ' s⟧. Give it as precisely as the readings.', 's', m,
          [['mean', '(' + set.map(num).join(' + ') + ') ÷ 3'], ['mean', num(+raw.toPrecision(5)) + ' s'], ['mean', m.toFixed(dp) + ' s']], { key: 'mn' + set.join(), exact: m.toFixed(dp) });
      }
    }
  };

  C.S1 = { name: 'Calculations', points: ['S1.1', 'S1.2', 'S1.3', 'S1.4', 'S1.5', 'S1.6', 'S1.7', 'S1.8', 'S1.9', 'S1.10', 'S1.11', 'S1.12', 'S1.13', 'S1.14', 'S1.15', 'S1.16', 'S1.17', 'S1.18', 'S1.19'] };   // the skill points with questions so far

  /* ---- core skill stars (John, 24 Dec): a star's 10-question Star check and 5-question quick checks mix its skill points ----
     Each question template has a level (1 recall, 2 apply, 3 stretch), so the star rules' mix for the student's target grade sets how many of each. */
  const LEVEL = {
    'S1.1': { unit: 1, means: 1, letter: 1 }, 'S1.2': { which: 2, need: 1 }, 'S1.3': { unit: 2, twoQ: 2, twoIR: 3, twoRho: 3, twoWave: 3 },
    'S1.4': { one: 1, two: 2 }, 'S1.5': { eff: 1, ratio: 1, useful: 2, change: 3 }, 'S1.6': { tri: 1, cube: 1, surf: 2, rectP: 2 }, 'S1.7': { findN: 2, crit: 2, findR: 3 },
    'S1.8': { dGPE: 2, dKE: 3, steps: 3 }, 'S1.9': { shows: 2 },
    'S1.13': { toBase: 1, toBase2: 1, fromBase: 2, tiny: 2 }, 'S1.14': { mA: 1, minQ: 1, kHz: 2, kJmin: 2, kelvin: 3 }, 'S1.15': { howMany: 1, area: 2, kNcm: 3, gcm: 3 },
    'S1.16': { write: 1, read: 1, order: 1, calc: 2, fix: 2, calcStd: 3 }, 'S1.17': { sensible: 2, estimate: 3 },
    'S1.18': { round: 1, count: 1, calc: 2, data: 2, dp: 2 }, 'S1.19': { read: 1, mean: 2, show: 3 },
 'S1.10': { find: 1, find2: 1, which: 1, three: 2 }, 'S1.11': { keM: 2, which: 2, gasP: 2, gasT: 3, keV: 3, v2v: 3 }, 'S1.12': { suvV: 2, which: 3, suvU: 3, suvT: 3, v2s: 3 } };
  /** n questions: counts = how many at each level [1, 2, 3]; a level with no templates passes its places on to the next */
  /** one question with its own seed, so the version a student saw can be made again: saved as "S1.10-three#48213" */
  function seeded(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function make(p, k, r) { const seed = Math.floor(r() * 1e9), it = C[p].T[k](seeded(seed)); it.seed = seed; return it; }
  /** a saved id such as "S1.11-ke-m#885056683" gives the same question again (an id is not always its template's key, so each is tried) */
  C.remake = saved => { const [id, seed] = String(saved).split('#'), p = id.slice(0, id.indexOf('-')), T = C[p] && C[p].T;
    if (!T || seed == null) return null;
    for (const k of Object.keys(T)) { const it = T[k](seeded(+seed)); if (it.id === id) return Object.assign(it, { seed: +seed }); }
    return null; };
  function mixed(r, points, counts, o) {
    o = o || {};
    const pool = [[], [], []], n = counts[0] + counts[1] + counts[2], maxChoice = Math.ceil(n * (o.choice || 0.4));
    let idCap = o.idCap || 2;
    points.forEach(p => Object.keys(C[p].T).forEach(k => { const l = (LEVEL[p] || {})[k] || 2; pool[l - 1].push([p, k]); }));
    const want = counts.slice(); for (let l = 0; l < 3; l++) if (!pool[l].length) { const to = l < 2 ? l + 1 : 1; want[to] += want[l]; want[l] = 0; }
    const out = [], used = {}, seen = {};
    const seenIt = it => it.key ? seen['k:' + it.key] : seen[it.stem];   // graph questions share a stem, so they are told apart by their key
    const ok = (p, k, it, cap) => !(seenIt(it) || (used[p + k] || 0) >= cap || it.group && (used['g:' + it.group] || 0) >= (o.groupCap || 2) ||
      (used[it.id] || 0) >= idCap || it.type === 'choice' && (used.choice || 0) >= maxChoice);
    const take = (p, k, it) => { used[p + k] = (used[p + k] || 0) + 1; used[it.id] = (used[it.id] || 0) + 1; if (it.group) used['g:' + it.group] = (used['g:' + it.group] || 0) + 1;
      if (it.type === 'choice') used.choice = (used.choice || 0) + 1; seen[it.stem] = 1; if (it.key) seen['k:' + it.key] = 1; it.lv = it.lv || 0; };
    for (const l of o.hardFirst ? [2, 1, 0] : [0, 1, 2]) {   // hardFirst: the hard places are filled before the choice share runs out
      let got = 0; const cap = Math.max(1, Math.ceil(want[l] / pool[l].length));
      for (let tries = 0; got < want[l] && tries < 600; tries++) {
        const [p, k] = pool[l][Math.floor(r() * pool[l].length)], it = make(p, k, r);
        if (!ok(p, k, it, tries < 300 ? cap : cap + 1)) continue;
        take(p, k, it); it.lv = l + 1; out.push(it); got++;
      }
      if (got < want[l] && o.hardFirst) { if (l > 0) want[l - 1] += want[l] - got; }
      else if (got < want[l]) want[l < 2 ? l + 1 : 1] += want[l] - got;   // not enough different questions at this level: the next takes the rest
    }
    const all = pool[0].concat(pool[1], pool[2]);   // still short (the hardest level ran out): any level fills the gap
    for (let tries = 0; out.length < n && tries < 600; tries++) {
      const [p, k] = all[Math.floor(r() * all.length)], it = make(p, k, r);
      if (ok(p, k, it, 3)) { take(p, k, it); it.lv = (LEVEL[p] || {})[k] || 2; out.push(it); }
      if (tries === 400 && out.length < n) idCap++;   // still short with one of each kind: a kind may come twice
    }
    // every skill point is asked at least once (when there are enough questions): swap in a question for a point that is missing, in place of one from the point asked most
    const ptOf = it => it.id.split('-')[0];
    if (n >= points.length && o.cover !== false) points.forEach(p => {   // cover: false (the diagnostic) keeps the level mix exact instead
      if (out.some(it => ptOf(it) === p)) return;
      const tally = {}; out.forEach(it => { tally[ptOf(it)] = (tally[ptOf(it)] || 0) + 1; });
      const most = Object.keys(tally).sort((a, b) => tally[b] - tally[a])[0], ks = Object.keys(C[p].T);
      for (let tries = 0; tries < 100; tries++) {
        const k = ks[Math.floor(r() * ks.length)], it = make(p, k, r);
        const lv = (LEVEL[p] || {})[k] || 2, at = out.findIndex(x => ptOf(x) === most && x.lv === lv), same = at >= 0 ? at : out.findIndex(x => tally[ptOf(x)] > 1 && x.lv === lv);   // like for like, from the point asked most or else any point asked twice
        if (same < 0 && tries < 90) continue;   // a star that keeps its mix exactly swaps like for like (easy for easy)
        let gone = same >= 0 ? same : out.findIndex(x => ptOf(x) === most);
        if (seenIt(it)) continue;
        if (o.hardFirst && it.group && out.some((x, i) => i !== gone && x.group === it.group)) continue;   // the swap keeps each fact to one question
        if (it.type === 'choice' && out[gone].type !== 'choice' && (used.choice || 0) >= maxChoice) {   // the choice questions are used up: swap out a choice question from a point asked twice
          gone = out.findIndex(x => x.type === 'choice' && tally[ptOf(x)] > 1); if (gone < 0) continue; }
        if (out[gone].type === 'choice') used.choice--;
        take(p, k, it); it.lv = lv; out[gone] = it; break;
      }
    });
    return shuffle(r, out);
  }
  // shared parts for the other skills' question files (checks-s2.js …)
  C.lib = { pick, shuffle, num, sf, sfText, choice, typed, fixed, esc, neg, dp2, typable, pow10 };
  /** the diagnostic's order: an easy question first, then mixed, never three hard ones running and never one star twice running (one star left: only the hard rule).
   *  One pass takes the first question that fits; it is tried again on a fresh shuffle until the whole order keeps the rules. */
  function diagOrder(r, items) {
    const one = new Set(items.map(it => it.k)).size < 2, hard = it => it.lv === 3;
    const ok = o => o.length && o[0].lv === 1 ? o.every((it, i) => (one || !i || o[i - 1].k !== it.k) && !(i > 1 && hard(it) && hard(o[i - 1]) && hard(o[i - 2]))) : false;
    const once = pool => { const out = []; const first = pool.findIndex(it => it.lv === 1); if (first >= 0) out.push(pool.splice(first, 1)[0]);
      while (pool.length) { const prev = out[out.length - 1], run = out.length >= 2 && hard(out[out.length - 1]) && hard(out[out.length - 2]);
        let j = pool.findIndex(it => (one || !prev || it.k !== prev.k) && !(run && hard(it))); if (j < 0) j = 0; out.push(pool.splice(j, 1)[0]); }
      return out; };
    let o = [];
    for (let t = 0; t < 200; t++) { o = once(shuffle(r, items.slice())); if (ok(o)) break; }
    return o;
  }
  C.diagOrderOk = (o) => { const one = new Set(o.map(it => it.k)).size < 2, hard = it => it.lv === 3; return !o.length || (o[0].lv === 1 && o.every((it, i) => (one || !i || o[i - 1].k !== it.k) && !(i > 1 && hard(it) && hard(o[i - 1]) && hard(o[i - 2])))); };
  C.LEVEL = LEVEL; C.mixed = mixed; C.diagOrder = diagOrder;
  // the six Calculations stars; choice = the most of a check that may be choice questions, idCap = the most of one kind of question
  const star = C.star = (id, name, points, o, skill) => ({ id, name, skill: skill || 'Calculations', points, o: o || {}, items(r, counts) { return mixed(r, this.points, counts, this.o); } });
  C.STARS = {
    K1: star('K1', 'Equation-sheet symbols and units', ['S1.1', 'S1.2', 'S1.3'], { choice: 0.7 }),
    K2: star('K2', 'Substituting and calculating', ['S1.4', 'S1.5', 'S1.6', 'S1.7', 'S1.8', 'S1.9']),
    K3: star('K3', 'Rearranging', ['S1.10', 'S1.11', 'S1.12']),
    K4: star('K4', 'Prefixes and conversions', ['S1.13', 'S1.14', 'S1.15']),
    K5: star('K5', 'Standard form', ['S1.16', 'S1.17'], { choice: 0.6, idCap: 3 }),
    K6: star('K6', 'Significant figures and rounding', ['S1.18', 'S1.19'], { choice: 0.5 })
  };
})();
