/* The Rearranging lesson (core skill star K3), taught before its Star check (John, 28 Dec: "we're actually going to need the learn step").
   Short parts, so a weak student starts at the top and a stronger one picks the part they need. Each part teaches,
   then shows a worked example line by line, then one with help, then some on their own.
   Method as John teaches it (his "Using formulae practice" sheet): the equation, the numbers put in, rearranged, the
   answer with its unit. The numbers go in first, then the equation is rearranged by doing the same to both sides
   (balance model). No formula triangles (John, 28 Dec), no "change side, change sign".
   Screens are skills.js items: 'info' (lines shown one at a time with a note each), 'choice', 'num', and 'lab'
   (move a step across the equation, by drag or tap). Fresh numbers every time; the practice working follows the
   taught steps. Working rows are [left, right, note, 'no' for a wrong line].
   window.COSMOS_LESSONS.K3 = { parts: [{ id, name, eg, screens(r) }], lab } */
(function () {
  'use strict';
  const C = window.COSMOS_CHECK, L = C.lib, num = L.num, pick = L.pick;
  const sf = (v, n) => +(+v).toPrecision(n || 6);
  const choice = (r, id, stem, opts, extra) => Object.assign(L.choice(r, id, stem, opts, ''), extra || {});
  const info = (stem, lines, extra) => Object.assign({ type: 'info', stem, lines, reveal: true }, extra || {});
  const typed = (id, stem, unit, answer, work) => ({ id, type: 'num', stem, unit, answer, say: '', work });
  /** draws until the question differs from every one already used in this part */
  const fresh = (used, f) => { for (let i = 0; i < 40; i++) { const q = f(); if (!used.has(q.stem)) { used.add(q.stem); return q; } } const q = f(); used.add(q.stem); return q; };
  const list = g => g.slice(0, -1).join(', ') + ' and ' + g[g.length - 1];

  /* equations where the letter is multiplied (4PH1 equation sheet): [equation, product, first, second], each [symbol, unit, values] */
  const MUL = [
    ['V = I × R', ['V', 'V'], ['I', 'A', [0.2, 0.5, 2, 4]], ['R', 'Ω', [6, 12, 20, 30, 50]]],
    ['F = m × a', ['F', 'N'], ['m', 'kg', [2, 5, 20, 800]], ['a', 'm/s²', [0.5, 2, 3, 4]]],
    ['P = I × V', ['P', 'W'], ['I', 'A', [0.5, 2, 5]], ['V', 'V', [6, 12, 230]]],
    ['Q = I × t', ['Q', 'C'], ['I', 'A', [0.2, 0.5, 2, 3]], ['t', 's', [10, 20, 60, 120]]]];
  function mul(r) {
    const [e, y, a, b] = pick(r, MUL), va = pick(r, a[2]), vb = pick(r, b[2]), vy = sf(va * vb), findB = r() < 0.6;
    const s = findB ? b : a, o = findB ? a : b, vs = findB ? vb : va, vo = findB ? va : vb;
    const sub = findB ? num(va) + ' × ' + s[0] : s[0] + ' × ' + num(vb);
    return { e, y, s, o, vs, vo, vy, sub,
      stem: '⟦' + e + '⟧. Find ' + s[0] + ' when ⟦' + y[0] + ' = ' + num(vy) + ' ' + y[1] + '⟧ and ⟦' + o[0] + ' = ' + num(vo) + ' ' + o[1] + '⟧.' };
  }
  const rhs = e => e.split(' = ')[1];
  // KE = ½ × m × v², find v, in the taught steps
  function keV(r, ms, vs) {
    const m = pick(r, ms), v = pick(r, vs), E = sf(0.5 * m * v * v), h = m / 2;
    return { m, v, E, h, stem: '⟦KE = ½ × m × v²⟧. Find v when ⟦KE = ' + num(E) + ' J⟧ and ⟦m = ' + m + ' kg⟧.',
      lines: [['KE', '½ × m × v²'], [num(E), '½ × ' + m + ' × v²'], [num(E), num(h) + ' × v²'], ['v²', num(E) + ' ÷ ' + num(h)], ['v²', num(v * v)], ['v', '√' + num(v * v)], ['v', v + ' m/s']] };
  }
  // a = (v − u) ÷ t, any one of v, u, t, in the taught steps
  function suv(r, ask) {
    const u = pick(r, [2, 3, 4, 5, 10]), a = pick(r, [2, 3, 4]), t = pick(r, [2, 4, 5, 6]), v = u + a * t, at = a * t;
    const given = { v: [['u', u, 'm/s'], ['a', a, 'm/s²'], ['t', t, 's']], u: [['v', v, 'm/s'], ['a', a, 'm/s²'], ['t', t, 's']], t: [['v', v, 'm/s'], ['u', u, 'm/s'], ['a', a, 'm/s²']] }[ask];
    const stem = '⟦a = (v − u) ÷ t⟧. Find ' + ask + ' when ' + list(given.map(g => '⟦' + g[0] + ' = ' + g[1] + ' ' + g[2] + '⟧')) + '.';
    const lines = ask === 'v' ? [['a', '(v − u) ÷ t'], [String(a), '(v − ' + u + ') ÷ ' + t], [a + ' × ' + t, 'v − ' + u], [at + ' + ' + u, 'v'], ['v', v + ' m/s']]
      : ask === 'u' ? [['a', '(v − u) ÷ t'], [String(a), '(' + v + ' − u) ÷ ' + t], [a + ' × ' + t, v + ' − u'], [at + ' + u', String(v)], ['u', v + ' − ' + at], ['u', u + ' m/s']]
      : [['a', '(v − u) ÷ t'], [String(a), '(' + v + ' − ' + u + ') ÷ t'], [String(a), (v - u) + ' ÷ t'], [a + ' × t', String(v - u)], ['t', (v - u) + ' ÷ ' + a], ['t', t + ' s']];
    return { u, a, t, v, at, stem, lines, ans: { v, u, t }[ask], unit: ask === 't' ? 's' : 'm/s' };
  }

  // v² = u² + (2 × a × s), find s
  function v2s(r) {
    const u = pick(r, [2, 4, 6]), a = pick(r, [2, 4, 5]), v = pick(r, [8, 10, 12]), s = sf((v * v - u * u) / (2 * a)), d = v * v - u * u;
    if (sf(s, 3) !== s) return v2s(r);
    return { u, a, v, ans: s, stem: '⟦v² = u² + (2 × a × s)⟧. Find s when ⟦v = ' + v + ' m/s⟧, ⟦u = ' + u + ' m/s⟧ and ⟦a = ' + a + ' m/s²⟧.',
      lines: [['v²', 'u² + (2 × a × s)'], [v + '²', u + '² + (2 × ' + a + ' × s)'], [String(v * v), (u * u) + ' + (' + 2 * a + ' × s)'], [(v * v) + ' − ' + (u * u), 2 * a + ' × s'],
        [String(d), 2 * a + ' × s'], ['s', d + ' ÷ ' + 2 * a], ['s', num(s) + ' m']] };
  }
  // p₁ ÷ T₁ = p₂ ÷ T₂, find T₂ (temperatures in kelvin)
  function gas(r) {
    const p1 = pick(r, [100, 120, 150, 200]), T1 = pick(r, [250, 300, 400]), k = pick(r, [1.5, 2, 1.2, 0.5]), p2 = sf(p1 * k), T2 = sf(T1 * k);
    return { p1, T1, ans: T2, stem: '⟦p₁ ÷ T₁ = p₂ ÷ T₂⟧. Find T₂ when ⟦p₁ = ' + p1 + ' kPa⟧, ⟦T₁ = ' + T1 + ' K⟧ and ⟦p₂ = ' + num(p2) + ' kPa⟧.',
      lines: [['p₁ ÷ T₁', 'p₂ ÷ T₂'], [p1 + ' ÷ ' + T1, num(p2) + ' ÷ T₂'], ['(' + p1 + ' ÷ ' + T1 + ') × T₂', num(p2)], [p1 + ' × T₂', num(p2) + ' × ' + T1], ['T₂', '(' + num(p2) + ' × ' + T1 + ') ÷ ' + p1], ['T₂', num(T2) + ' K']] };
  }
  // p₁ ÷ T₁ = p₂ ÷ T₂, find p₂
  function gasP(r) {
    const p1 = pick(r, [100, 120, 150, 200]), T1 = pick(r, [250, 300, 400]), k = pick(r, [1.5, 2, 1.2, 0.5]), p2 = sf(p1 * k), T2 = sf(T1 * k);
    return { ans: p2, stem: '⟦p₁ ÷ T₁ = p₂ ÷ T₂⟧. Find p₂ when ⟦p₁ = ' + p1 + ' kPa⟧, ⟦T₁ = ' + T1 + ' K⟧ and ⟦T₂ = ' + num(T2) + ' K⟧.',
      lines: [['p₁ ÷ T₁', 'p₂ ÷ T₂'], [p1 + ' ÷ ' + T1, 'p₂ ÷ ' + num(T2)], ['(' + p1 + ' × ' + num(T2) + ') ÷ ' + T1, 'p₂'], ['p₂', num(p2) + ' kPa']] };
  }
  // v² = u² + (2 × a × s), find v
  function v2v(r) {
    const u = pick(r, [2, 3, 4, 6]), a = pick(r, [2, 4, 5]), v = pick(r, [8, 10, 12]), s = sf((v * v - u * u) / (2 * a));
    if (sf(s, 3) !== s || Math.round(s * 100) !== s * 100) return v2v(r);
    return { ans: v, stem: '⟦v² = u² + (2 × a × s)⟧. Find v when ⟦u = ' + u + ' m/s⟧, ⟦a = ' + a + ' m/s²⟧ and ⟦s = ' + num(s) + ' m⟧.',
      lines: [['v²', 'u² + (2 × a × s)'], ['v²', u + '² + (2 × ' + a + ' × ' + num(s) + ')'], ['v²', (u * u) + ' + ' + num(2 * a * s)], ['v²', String(v * v)], ['v', '√' + v * v], ['v', v + ' m/s']] };
  }
  // KE = ½ × m × v², find m
  function keM(r) {
    const m = pick(r, [2, 4, 5, 10, 50]), v = pick(r, [2, 4, 6, 10]), E = sf(0.5 * m * v * v), h = v * v / 2;
    return { ans: m, stem: '⟦KE = ½ × m × v²⟧. Find m when ⟦KE = ' + num(E) + ' J⟧ and ⟦v = ' + v + ' m/s⟧.',
      lines: [['KE', '½ × m × v²'], [num(E), '½ × m × ' + v + '²'], [num(E), num(h) + ' × m'], ['m', num(E) + ' ÷ ' + num(h)], ['m', m + ' kg']] };
  }

  const parts = [
    { id: 'equal', name: 'Keep both sides equal', eg: '3 × 4 = 12', screens(r) {
      const a = pick(r, [3, 4, 5, 6]), b = pick(r, [2, 4, 5, 10]), c = a * b, d = pick(r, [2, 3, 5]), k = pick(r, [3, 4, 5, 8]), x = pick(r, [0.5, 2, 4]);
      const y = pick(r, [4, 5, 7, 9]), n = 2 * y + 6;
      return [
        info('An equation says that both sides are equal.', [
          [a + ' × ' + b, String(c), 'Both sides are ' + c],
          [a + ' × ' + b + ' ÷ ' + b, c + ' ÷ ' + b, 'Divide both sides by ' + b],
          [String(a), String(a), 'Both sides are still equal']]),
        choice(r, 'L3-equal', '⟦' + a + ' × ' + b + ' = ' + c + '⟧. Which is still true?', [
          ['(' + a + ' × ' + b + ') + ' + d + ' = ' + c + ' + ' + d, 'The same was done to both sides'],
          ['(' + a + ' × ' + b + ') + ' + d + ' = ' + c, d + ' was added to one side only'],
          [a + ' × ' + b + ' = ' + c + ' × ' + d, 'Only one side was multiplied by ' + d],
          ['(' + a + ' × ' + b + ') × ' + d + ' = ' + c + ' ÷ ' + d, 'One side was multiplied, the other divided']]),
        info('Each step has an opposite that undoes it.', [
          ['n × ' + k + ' ÷ ' + k, 'n', '÷ undoes ×'],
          ['n + ' + k + ' − ' + k, 'n', '− undoes +'],
          ['√(n²)', 'n', '√ undoes a square']]),
        choice(r, 'L3-undo', 'What undoes ⟦× ' + k + '⟧?', [
          ['÷ ' + k, 'Dividing undoes multiplying'], ['− ' + k, 'Taking away undoes adding, not multiplying'],
          ['× ' + k, 'That does it again'], ['+ ' + k, 'Adding undoes taking away, not multiplying']]),
        choice(r, 'L3-both', '⟦' + num(x) + ' × R = 12⟧. What do you do to both sides to leave R on its own?', [
          ['Divide by ' + num(x), 'R is multiplied by ' + num(x) + ', and dividing undoes it'],
          ['Multiply by ' + num(x), 'That multiplies R by ' + num(x) + ' again'],
          ['Take away ' + num(x), 'R is multiplied by ' + num(x) + ', not added to it'],
          ['Divide by 12', 'Nothing is divided by 12: it is R that needs freeing']]),
        info('⟦24 = 12 + (2 × x)⟧. Dividing must be done to every part of a side.', [
          ['24', '12 + (2 × x)', 'x is doubled, then 12 is added'],
          ['24 ÷ 2', '12 + x', 'Only the 2 × x was halved', 'no'],
          ['12', '12 + x', 'This gives x = 0, but 12 + (2 × 0) is 12, not 24', 'no'],
          ['24 ÷ 2', '(12 ÷ 2) + x', 'Halve every part of the side'],
          ['12', '6 + x', 'Then take 6 from both sides'],
          ['x', '6', 'Check: 12 + (2 × 6) = 24']]),
        info('⟦24 = 12 + (2 × x)⟧. Taking away first is simpler.', [
          ['24', '12 + (2 × x)', '+ 12 was done last, so undo it first'],
          ['24 − 12', '2 × x', 'Take 12 from both sides'],
          ['12 ÷ 2', 'x', 'Then divide both sides by 2'],
          ['x', '6', 'The same answer, with less to get wrong']]),
        choice(r, 'L3-first', '⟦' + n + ' = 6 + (2 × x)⟧. Which first step is simplest?', [
          ['Take 6 from both sides', 'That leaves ' + 2 * y + ' = 2 × x, then halve both sides'],
          ['Divide only 2 × x by 2', 'Only part of the right side was halved: ' + (n / 2) + ' = 6 + x is not true'],
          ['Take 2 from both sides', 'The 2 multiplies x, so it is undone by dividing, not taking away']])];
    } },
    { id: 'move', name: 'Move a step across', eg: '0.5 × R = 12', screens() { return [{ type: 'lab', id: 'L3-lab' }]; } },
    { id: 'one', name: 'Undo one step', eg: 'V = I × R', screens(r) {
      const used = new Set(), w = fresh(used, () => mul(r)), h = fresh(used, () => { let q = mul(r); while (Math.abs(q.vy - q.vo - q.vs) < 1e-9) q = mul(r); return q; }), al = [fresh(used, () => mul(r)), fresh(used, () => mul(r))];
      const ws = w.s[0], wo = num(w.vo);
      const rho = pick(r, [2.5, 4, 8, 0.8]), V = pick(r, [10, 20, 25, 50]), m = sf(rho * V);
      return [
        info(w.stem, [
          [w.y[0], rhs(w.e), 'The equation'],
          [num(w.vy), w.sub, 'The numbers put in'],
          [num(w.vy) + ' ÷ ' + wo, w.sub + ' ÷ ' + wo, ws + ' is multiplied by ' + wo + ', so divide both sides by ' + wo],
          [num(w.vs), ws, wo + ' ÷ ' + wo + ' is 1, so ' + ws + ' is left on its own'],
          [ws, num(w.vs) + ' ' + w.s[1], 'The answer, with its unit']]),
        choice(r, 'L3-one', h.stem, [
          [h.s[0] + ' = ' + num(h.vy) + ' ÷ ' + num(h.vo), 'Divide both sides by ' + num(h.vo)],
          [h.s[0] + ' = ' + num(h.vo) + ' ÷ ' + num(h.vy), 'Upside down: it is ' + num(h.vy) + ' that is divided'],
          [h.s[0] + ' = ' + num(h.vy) + ' × ' + num(h.vo), 'Multiplying by ' + num(h.vo) + ' does it again, it does not undo it'],
          [h.s[0] + ' = ' + num(h.vy) + ' − ' + num(h.vo), h.s[0] + ' is multiplied by ' + num(h.vo) + ', not added to it']],
          { lines: [[h.y[0], rhs(h.e)], [num(h.vy), h.sub]], then: [[h.s[0], num(h.vs) + ' ' + h.s[1]]] }),
        choice(r, 'L3-one-div', '⟦ρ = m ÷ V⟧. Find m when ⟦ρ = ' + num(rho) + ' g/cm³⟧ and ⟦V = ' + V + ' cm³⟧.', [
          ['m = ' + num(rho) + ' × ' + V, 'm is divided by ' + V + ', so multiply both sides by ' + V],
          ['m = ' + num(rho) + ' ÷ ' + V, 'Dividing again does not undo ÷ ' + V],
          ['m = ' + V + ' ÷ ' + num(rho), 'm is divided by ' + V + ', so multiply both sides by ' + V + ': nothing is divided by ρ']],
          { lines: [['ρ', 'm ÷ V'], [num(rho), 'm ÷ ' + V]], then: [['m', num(m) + ' g']] })]
        .concat(al.map(q => typed('L3-one-own', q.stem, q.s[1], q.vs, [[q.y[0], rhs(q.e)], [num(q.vy), q.sub], [q.s[0], num(q.vy) + ' ÷ ' + num(q.vo)], [q.s[0], num(q.vs) + ' ' + q.s[1]]])));
    } },
    { id: 'two', name: 'Undo two steps', eg: 'ρ = m ÷ V', screens(r) {
      const rho = pick(r, [2.5, 4, 8, 0.8]), V = pick(r, [10, 20, 25, 50]), m = sf(rho * V);
      const P = pick(r, [50, 200, 400, 2000]), t = pick(r, [3, 5, 10, 30]), W = sf(P * t);
      const gm = pick(r, [2, 4, 5]), gh = pick(r, [3, 6, 12, 15]), G = gm * 10 * gh;
      const r2 = pick(r, [2.5, 4, 8].filter(x => x !== rho)), V2 = pick(r, [10, 20, 50].filter(x => x !== V)), m2 = sf(r2 * V2);
      const P2 = pick(r, [100, 500, 1500]), t2 = pick(r, [4, 20, 60]), W2 = sf(P2 * t2);
      const gm2 = pick(r, [0.5, 2, 4].filter(x => x !== gm)), gh2 = pick(r, [2, 5, 8, 20].filter(x => x !== gh)), G2 = sf(gm2 * 10 * gh2);
      return [
        info('⟦ρ = m ÷ V⟧. Find V when ⟦ρ = ' + num(rho) + ' g/cm³⟧ and ⟦m = ' + num(m) + ' g⟧.', [
          ['ρ', 'm ÷ V', 'The equation'],
          [num(rho), num(m) + ' ÷ V', 'The numbers put in'],
          [num(rho) + ' × V', num(m), 'V is on the bottom, so multiply both sides by V'],
          ['V', num(m) + ' ÷ ' + num(rho), 'V is multiplied by ' + num(rho) + ', so divide both sides by ' + num(rho)],
          ['V', num(V) + ' cm³', 'The answer, with its unit']]),
        info('⟦GPE = m × g × h⟧. Find h when ⟦GPE = ' + G + ' J⟧, ⟦m = ' + gm + ' kg⟧ and ⟦g = 10 N/kg⟧.', [
          ['GPE', 'm × g × h', 'The equation'],
          [String(G), gm + ' × 10 × h', 'The numbers put in'],
          [String(G), gm * 10 + ' × h', 'Work out the numbers first: ' + gm + ' × 10 = ' + gm * 10],
          ['h', G + ' ÷ ' + gm * 10, 'Divide both sides by ' + gm * 10],
          ['h', gh + ' m', 'The answer, with its unit']]),
        choice(r, 'L3-two', '⟦P = W ÷ t⟧. Find t when ⟦P = ' + num(P) + ' W⟧ and ⟦W = ' + num(W) + ' J⟧.', [
          ['t = ' + num(W) + ' ÷ ' + num(P), 'Multiply both sides by t, then divide both sides by ' + num(P)],
          ['t = ' + num(P) + ' ÷ ' + num(W), 'Upside down: it is ' + num(W) + ' that is divided'],
          ['t = ' + num(W) + ' × ' + num(P), 'Multiplying does not undo ÷ t']],
          { lines: [['P', 'W ÷ t'], [num(P), num(W) + ' ÷ t']], then: [[num(P) + ' × t', num(W)], ['t', t + ' s']] }),
        typed('L3-two-own', '⟦ρ = m ÷ V⟧. Find V when ⟦ρ = ' + num(r2) + ' g/cm³⟧ and ⟦m = ' + num(m2) + ' g⟧.', 'cm³', V2,
          [['ρ', 'm ÷ V'], [num(r2), num(m2) + ' ÷ V'], [num(r2) + ' × V', num(m2)], ['V', num(m2) + ' ÷ ' + num(r2)], ['V', V2 + ' cm³']]),
        typed('L3-two-own', '⟦P = W ÷ t⟧. Find t when ⟦P = ' + num(P2) + ' W⟧ and ⟦W = ' + num(W2) + ' J⟧.', 's', t2,
          [['P', 'W ÷ t'], [num(P2), num(W2) + ' ÷ t'], [num(P2) + ' × t', num(W2)], ['t', num(W2) + ' ÷ ' + num(P2)], ['t', t2 + ' s']]),
        typed('L3-two-own', '⟦GPE = m × g × h⟧. Find h when ⟦GPE = ' + num(G2) + ' J⟧, ⟦m = ' + num(gm2) + ' kg⟧ and ⟦g = 10 N/kg⟧.', 'm', gh2,
          [['GPE', 'm × g × h'], [num(G2), num(gm2) + ' × 10 × h'], [num(G2), num(gm2 * 10) + ' × h'], ['h', num(G2) + ' ÷ ' + num(gm2 * 10)], ['h', gh2 + ' m']]),
        (q => typed('L3-two-own', q.stem, 'kg', q.ans, q.lines))(keM(r))];
    } },
    { id: 'square', name: 'Squares and roots', eg: 'KE = ½ × m × v²', screens(r) {
      const used = new Set(), w = fresh(used, () => keV(r, [4, 6, 8, 10], [3, 4, 5, 6, 10])), h = fresh(used, () => keV(r, [4, 6, 10], [3, 5, 6]));
      const own = [fresh(used, () => keV(r, [4, 6, 8, 10, 50], [2, 3, 4, 5, 6, 10])), fresh(used, () => keV(r, [4, 6, 8, 10, 50], [2, 3, 4, 5, 6, 10]))];
      const N = h.v * h.v;
      return [
        info('A square is undone by a square root.', [
          ['5²', '25', '5 × 5, not 5 × 2'], ['√25', '5', '√ undoes the square'],
          ['(−5)²', '25', '−5 squared is 25 too, so v² = 25 has two answers, 5 and −5'],
          ['v', '5 m/s', 'v here is a speed, a size with no direction, so it is the positive one']]),
        info(w.stem, w.lines.map((l, i) => l.concat([['The equation', 'The numbers put in', 'Work out the numbers first: ½ × ' + w.m + ' = ' + num(w.h),
          'Divide both sides by ' + num(w.h), 'v² is on its own now', 'Then take the square root of both sides', 'The answer, with its unit'][i]]))),
        choice(r, 'L3-root-first', '⟦' + num(h.E) + ' = ' + num(h.h) + ' × v²⟧. Which first step is right?', [
          ['Divide both sides by ' + num(h.h), 'Get v² on its own first, then take the square root'],
          ['Square root both sides first', 'The root would be of the whole side, √(' + num(h.h) + ' × v²): get v² on its own first'],
          ['Take ' + num(h.h) + ' from both sides', num(h.h) + ' multiplies v², so it is undone by dividing']]),
        choice(r, 'L3-root', h.stem, [
          ['v = √' + N, 'A square root undoes the square'],
          ['v = ' + N + ' ÷ 2', 'Squaring is not × 2: ' + h.v + '² is ' + N + ', not ' + 2 * h.v],
          ['v = ' + N + '²', 'Squaring again does not undo it']],
          { lines: h.lines.slice(0, 5), then: h.lines.slice(5) })]
        .concat(own.map(q => typed('L3-root-own', q.stem, 'm/s', q.v, q.lines)));
    } },
    { id: 'brackets', name: 'Brackets and minus signs', eg: 'a = (v − u) ÷ t', screens(r) {
      const used = new Set(), w = fresh(used, () => suv(r, 'v')), h = fresh(used, () => suv(r, 'u'));
      const own = ['v', 'u', 't'].map(k => fresh(used, () => suv(r, k)));
      return [
        info('Undo the last thing done to the letter first.', [
          ['a', '(v − u) ÷ t', 'First u is taken from v, then that is divided by t'],
          ['a × t', 'v − u', 'So undo ÷ t first: multiply both sides by t'],
          ['(a × t) + u', 'v', 'Then undo − u: add u to both sides']]),
        info(w.stem,
          w.lines.map((l, i) => l.concat([['The equation', 'The numbers put in', '÷ ' + w.t + ' was done last, so undo it first: multiply both sides by ' + w.t,
            'Then undo − ' + w.u + ': add ' + w.u + ' to both sides', 'The answer, with its unit'][i]]))),
        choice(r, 'L3-minus', h.stem, [
          ['u = ' + h.v + ' − ' + h.at, 'Add u to both sides, then take ' + h.at + ' from both sides'],
          ['u = ' + h.at + ' − ' + h.v, 'u is taken from ' + h.v + ', so it is ' + h.v + ' − ' + h.at],
          ['u = ' + h.v + ' + ' + h.at, 'u is taken away, so it is less than ' + h.v]],
          { lines: h.lines.slice(0, 3), then: h.lines.slice(3) })]
        .concat(own.map(q => typed('L3-minus-own', q.stem, q.unit, q.ans, q.lines)));
    } },
    { id: 'harder', name: 'Harder equations', eg: 'v² = u² + (2 × a × s)', screens(r) {
      const used = new Set(), w = fresh(used, () => v2s(r)), wv = fresh(used, () => v2v(r)), g = fresh(used, () => gas(r));
      const o = [fresh(used, () => v2s(r)), fresh(used, () => v2v(r)), fresh(used, () => gas(r)), fresh(used, () => gasP(r))];
      const note = (q, n) => q.lines.map((l, i) => l.concat([n[i] || '']));
      let first = true; const aBranch = () => (first ? (first = false, 0.9) : r());   // the letters question on v² = u² + (2 × a × s), not the one worked on screen
      return [
        info(w.stem, note(w, ['The equation', 'The numbers put in', 'Work out the numbers first', '+ ' + w.u * w.u + ' was done last, so take ' + w.u * w.u + ' from both sides',
          'Work out the left side', 'Divide both sides by ' + 2 * w.a, 'The answer, with its unit'])),
        info(wv.stem, note(wv, ['The equation', 'The numbers put in', 'Work out the numbers', '', 'Take the square root of the whole side, not of each part', 'The answer, with its unit'])),
        info(g.stem, note(g, ['The equation', 'The numbers put in', 'T₂ is on the bottom: × T₂ on both sides', '× ' + g.T1 + ' on both sides', '÷ ' + g.p1 + ' on both sides', 'The answer, with its unit'])),
        info('With letters only, the steps are the same. Make v the subject of ⟦KE = ½ × m × v²⟧.', [
          ['KE', '½ × m × v²', 'The equation'],
          ['2 × KE', 'm × v²', 'Multiply both sides by 2'],
          ['(2 × KE) ÷ m', 'v²', 'Divide both sides by m'],
          ['v', '√((2 × KE) ÷ m)', 'Square root of the whole side']]),
        C['S1.12'].T.which(aBranch),
        typed('L3-hard-own', o[0].stem, 'm', o[0].ans, o[0].lines), typed('L3-hard-own', o[1].stem, 'm/s', o[1].ans, o[1].lines),
        typed('L3-hard-own', o[2].stem, 'K', o[2].ans, o[2].lines), typed('L3-hard-own', o[3].stem, 'kPa', o[3].ans, o[3].lines)];
    } }];

  /* the hands-on part: the letter's side is built step by step (ops, innermost first); the last step can be moved
     across, which does its opposite to both sides. [letter, value, ops, unit] with ops as [sign, number]. */
  const LAB = [
    ['R', 24, [['×', 0.5]], 'Ω'],
    ['m', 54, [['÷', 20]], 'g'],
    ['u', 8, [['+', 12]], 'm/s'],
    ['h', 15, [['×', 20]], 'm'],
    ['x', 6, [['×', 2], ['+', 12]], ''],
    ['v', 14, [['−', 4], ['÷', 5]], 'm/s'],
    ['v', 5, [['²'], ['×', 4]], 'm/s']];

  window.COSMOS_LESSONS = window.COSMOS_LESSONS || {};
  window.COSMOS_LESSONS.K3 = { parts, lab: LAB };
})();

/* The new hands-on lesson (rearrange.js, John 29 Dec) is tried at its own address, ?rq=new, until John is happy; this lesson stays the one students see until then. */
if (/[?&]rq=new\b/.test(location.search)) window.COSMOS_LESSONS.K3.rearrange = true;
/* John chose how pieces move on 30 Dec; the lesson rebuilt that way (rearrange2.js) is at ?rq=new too, and replaces the 29 Dec board there. */
if (/[?&]rq=new\b/.test(location.search)) window.COSMOS_LESSONS.K3.rearrange2 = true;
