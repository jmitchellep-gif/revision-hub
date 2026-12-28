/* The Rearranging lesson (core skill star K3), taught before its Star check (John, 28 Dec: "we're actually going to need the learn step").
   Short parts, so a weak student starts at the top and a stronger one picks the part they need. Each part teaches,
   then shows a worked example line by line, then one with help, then some on their own.
   Method as John teaches it (his "Using formulae practice" sheet): the equation, the numbers put in, rearranged, the
   answer with its unit. The numbers go in first, then the equation is rearranged by doing the same to both sides
   (balance model; no formula triangles, no "change side, change sign").
   Screens are skills.js items: 'info' (lines shown one at a time with a note each), 'choice', 'num', and 'lab'
   (move a step across the equation, by drag or tap). Fresh numbers every time.
   window.COSMOS_LESSONS.K3 = { parts: [{ id, name, eg, screens(r) }] } */
(function () {
  'use strict';
  const C = window.COSMOS_CHECK, L = C.lib, num = L.num, pick = L.pick;
  const sf = (v, n) => +(+v).toPrecision(n || 6);
  const choice = (r, id, stem, opts, extra) => Object.assign(L.choice(r, id, stem, opts, ''), extra || {});
  const info = (stem, lines, extra) => Object.assign({ type: 'info', stem, lines }, extra || {});
  const typed = (id, stem, unit, answer, work) => ({ id, type: 'num', stem, unit, answer, say: '', work });

  /* equations where the letter is multiplied: [equation, product, first, second], each [symbol, unit, values] */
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

  const parts = [
    { id: 'equal', name: 'Keep both sides equal', eg: '3 × 4 = 12', screens(r) {
      const a = pick(r, [3, 4, 5, 6]), b = pick(r, [2, 4, 5, 10]), c = a * b, d = pick(r, [2, 3, 5]), k = pick(r, [3, 4, 5, 8]), x = pick(r, [0.5, 2, 4]);
      return [
        info('An equation says that both sides are equal.', [
          [a + ' × ' + b, String(c), 'Both sides are ' + c],
          [a + ' × ' + b + ' ÷ ' + b, c + ' ÷ ' + b, 'Divide both sides by ' + b],
          [String(a), String(a), 'Both sides are still equal']], { reveal: true }),
        choice(r, 'L3-equal', '⟦' + a + ' × ' + b + ' = ' + c + '⟧. Which is still true?', [
          ['(' + a + ' × ' + b + ') + ' + d + ' = ' + c + ' + ' + d, 'The same was done to both sides'],
          ['(' + a + ' × ' + b + ') + ' + d + ' = ' + c, d + ' was added to one side only'],
          [a + ' × ' + b + ' = ' + c + ' × ' + d, 'Only one side was multiplied by ' + d],
          ['(' + a + ' × ' + b + ') × ' + d + ' = ' + c + ' ÷ ' + d, 'One side was multiplied, the other divided']]),
        info('Each step has an opposite that undoes it.', [
          ['n × ' + k + ' ÷ ' + k, 'n', '÷ undoes ×'],
          ['n + ' + k + ' − ' + k, 'n', '− undoes +'],
          ['√(n²)', 'n', '√ undoes a square']], { reveal: true }),
        choice(r, 'L3-undo', 'What undoes ⟦× ' + k + '⟧?', [
          ['÷ ' + k, 'Dividing undoes multiplying'], ['− ' + k, 'Taking away undoes adding, not multiplying'],
          ['× ' + k, 'That does it again'], ['+ ' + k, 'Adding undoes taking away, not multiplying']]),
        choice(r, 'L3-both', '⟦' + num(x) + ' × R = 12⟧. What do you do to both sides to leave R on its own?', [
          ['Divide by ' + num(x), 'R is multiplied by ' + num(x) + ', and dividing undoes it'],
          ['Multiply by ' + num(x), 'That multiplies R by ' + num(x) + ' again'],
          ['Take away ' + num(x), 'R is multiplied by ' + num(x) + ', not added to it'],
          ['Divide by 12', 'Nothing is divided by 12: it is R that needs freeing']]),
        info('Divide every part of a side, not just one. Taking away first is simpler.', [
          ['24', '12 + (2 × x)', 'x is doubled, then 12 is added'],
          ['24 ÷ 2', '12 + x', 'Wrong: only the 2 × x was halved'],
          ['12', '12 + x', 'This gives x = 0, and 12 + (2 × 0) is 12, not 24'],
          ['24 − 12', '2 × x', 'Right: take 12 from both sides first'],
          ['12 ÷ 2', 'x', 'Then divide both sides by 2'],
          ['x', '6', 'Check: 12 + (2 × 6) = 24']], { reveal: true }),
        choice(r, 'L3-first', '⟦' + (2 * c + 6) + ' = 6 + (2 × x)⟧. Which first step keeps both sides equal?', [
          ['Take 6 from both sides: ' + 2 * c + ' = 2 × x', 'Undo the + 6 first, then the × 2'],
          ['Divide by 2: ' + c + ' = 6 + x', 'Only part of the right side was halved: the 6 must be halved too'],
          ['Take 2 from both sides: ' + (2 * c + 4) + ' = 6 + x', 'The 2 multiplies x, so it is undone by dividing, not taking away']])];
    } },
    { id: 'move', name: 'Move a step across', eg: '0.5 × R = 12', screens() { return [{ type: 'lab', stem: 'Move a step across', id: 'L3-lab' }]; } },
    { id: 'one', name: 'Undo one step', eg: 'V = I × R', screens(r) {
      const w = mul(r), h = mul(r), g = mul(r), al = [mul(r), mul(r)];
      const ws = w.s[0], wo = num(w.vo);
      const rho = pick(r, [2.5, 4, 8, 0.8]), V = pick(r, [10, 20, 25, 50]), m = sf(rho * V);
      return [
        info(w.stem, [
          [w.y[0], w.e.split(' = ')[1], 'The equation'],
          [num(w.vy), w.sub, 'The numbers put in'],
          [num(w.vy) + ' ÷ ' + wo, w.sub + ' ÷ ' + wo, ws + ' is multiplied by ' + wo + ', so divide both sides by ' + wo],
          [num(w.vs), ws, wo + ' ÷ ' + wo + ' is 1, so ' + ws + ' is left on its own'],
          [ws, num(w.vs) + ' ' + w.s[1], 'The answer, with its unit']], { reveal: true }),
        choice(r, 'L3-one', h.stem, [
          [h.s[0] + ' = ' + num(h.vy) + ' ÷ ' + num(h.vo), 'Divide both sides by ' + num(h.vo)],
          [h.s[0] + ' = ' + num(h.vo) + ' ÷ ' + num(h.vy), 'Upside down: it is ' + num(h.vy) + ' that is divided'],
          [h.s[0] + ' = ' + num(h.vy) + ' × ' + num(h.vo), 'Multiplying by ' + num(h.vo) + ' does it again, not undo it'],
          [h.s[0] + ' = ' + num(h.vy) + ' − ' + num(h.vo), h.s[0] + ' is multiplied by ' + num(h.vo) + ', not added to it']],
          { lines: [[h.y[0], h.e.split(' = ')[1]], [num(h.vy), h.sub]], then: [[h.s[0], num(h.vs) + ' ' + h.s[1]]] }),
        choice(r, 'L3-one-div', '⟦ρ = m ÷ V⟧. Find m when ⟦ρ = ' + num(rho) + ' g/cm³⟧ and ⟦V = ' + V + ' cm³⟧.', [
          ['m = ' + num(rho) + ' × ' + V, 'm is divided by ' + V + ', so multiply both sides by ' + V],
          ['m = ' + num(rho) + ' ÷ ' + V, 'Dividing again does not undo ÷ ' + V],
          ['m = ' + V + ' ÷ ' + num(rho), 'That would find V, not m']],
          { lines: [['ρ', 'm ÷ V'], [num(rho), 'm ÷ ' + V]], then: [['m', num(m) + ' g']] })]
        .concat(al.map(q => typed('L3-one-own', q.stem, q.s[1], q.vs, [[q.y[0], q.e.split(' = ')[1]], [num(q.vy), q.sub], [q.s[0], num(q.vy) + ' ÷ ' + num(q.vo)], [q.s[0], num(q.vs) + ' ' + q.s[1]]])));
    } },
    { id: 'two', name: 'Undo two steps', eg: 'ρ = m ÷ V', screens(r) {
      const rho = pick(r, [2.5, 4, 8, 0.8]), V = pick(r, [10, 20, 25, 50]), m = sf(rho * V);
      const P = pick(r, [50, 200, 400, 2000]), t = pick(r, [3, 5, 10, 30]), E = sf(P * t);
      const gm = pick(r, [2, 4, 5]), gh = pick(r, [3, 6, 12, 15]), G = gm * 10 * gh;
      const r2 = pick(r, [2.5, 4, 8].filter(x => x !== rho)), V2 = pick(r, [10, 20, 50]), m2 = sf(r2 * V2);
      const P2 = pick(r, [100, 500, 1500]), t2 = pick(r, [4, 20, 60]), E2 = sf(P2 * t2);
      return [
        info('⟦ρ = m ÷ V⟧. Find V when ⟦ρ = ' + num(rho) + ' g/cm³⟧ and ⟦m = ' + num(m) + ' g⟧.', [
          ['ρ', 'm ÷ V', 'The equation'],
          [num(rho), num(m) + ' ÷ V', 'The numbers put in'],
          [num(rho) + ' × V', num(m), 'V is on the bottom, so multiply both sides by V'],
          ['V', num(m) + ' ÷ ' + num(rho), 'V is multiplied by ' + num(rho) + ', so divide both sides by ' + num(rho)],
          ['V', num(V) + ' cm³', 'The answer, with its unit']], { reveal: true }),
        info('⟦GPE = m × g × h⟧. Find h when ⟦GPE = ' + G + ' J⟧, ⟦m = ' + gm + ' kg⟧ and ⟦g = 10 N/kg⟧.', [
          ['GPE', 'm × g × h', 'The equation'],
          [String(G), gm + ' × 10 × h', 'The numbers put in'],
          [String(G), gm * 10 + ' × h', 'Work out the numbers first: ' + gm + ' × 10 = ' + gm * 10],
          ['h', G + ' ÷ ' + gm * 10, 'Divide both sides by ' + gm * 10],
          ['h', gh + ' m', 'The answer, with its unit']], { reveal: true }),
        choice(r, 'L3-two', '⟦P = E ÷ t⟧. Find t when ⟦P = ' + num(P) + ' W⟧ and ⟦E = ' + num(E) + ' J⟧.', [
          ['t = ' + num(E) + ' ÷ ' + num(P), 'Multiply both sides by t, then divide both sides by ' + num(P)],
          ['t = ' + num(P) + ' ÷ ' + num(E), 'Upside down: it is ' + num(E) + ' that is divided'],
          ['t = ' + num(E) + ' × ' + num(P), 'Multiplying does not undo ÷ t']],
          { lines: [['P', 'E ÷ t'], [num(P), num(E) + ' ÷ t']], then: [['t', num(t) + ' s']] }),
        typed('L3-two-own', '⟦ρ = m ÷ V⟧. Find V when ⟦ρ = ' + num(r2) + ' g/cm³⟧ and ⟦m = ' + num(m2) + ' g⟧.', 'cm³', V2,
          [['ρ', 'm ÷ V'], [num(r2), num(m2) + ' ÷ V'], ['V', num(m2) + ' ÷ ' + num(r2)], ['V', V2 + ' cm³']]),
        typed('L3-two-own', '⟦P = E ÷ t⟧. Find t when ⟦P = ' + num(P2) + ' W⟧ and ⟦E = ' + num(E2) + ' J⟧.', 's', t2,
          [['P', 'E ÷ t'], [num(P2), num(E2) + ' ÷ t'], ['t', num(E2) + ' ÷ ' + num(P2)], ['t', t2 + ' s']]),
        C['S1.10'].T.three(r)];
    } },
    { id: 'square', name: 'Squares and roots', eg: 'KE = ½ × m × v²', screens(r) {
      const m = pick(r, [4, 6, 8, 10]), v = pick(r, [3, 4, 5, 6, 10]), E = sf(0.5 * m * v * v), h = m / 2;
      const m2 = pick(r, [4, 6, 10].filter(x => x !== m)), v2 = pick(r, [2, 3, 5, 6].filter(x => x !== v)), E2 = sf(0.5 * m2 * v2 * v2), h2 = m2 / 2, N = v2 * v2;
      return [
        info('A square is undone by a square root, so take the root last, once v² is on its own.', [
          ['5²', '25', '5 × 5, not 5 × 2'], ['√25', '5', '√ undoes the square'],
          ['(−5)²', '25', 'A minus number squared is positive too, so √25 could be −5'],
          ['v', '5 m/s', 'v here is a speed, a size with no direction, so take the positive root']], { reveal: true }),
        info('⟦KE = ½ × m × v²⟧. Find v when ⟦KE = ' + num(E) + ' J⟧ and ⟦m = ' + m + ' kg⟧.', [
          ['KE', '½ × m × v²', 'The equation'],
          [num(E), '½ × ' + m + ' × v²', 'The numbers put in'],
          [num(E), num(h) + ' × v²', 'Work out the numbers first: ½ × ' + m + ' = ' + num(h)],
          ['v²', num(E) + ' ÷ ' + num(h), 'Divide both sides by ' + num(h)],
          ['v²', num(v * v), ''],
          ['v', '√' + num(v * v), 'Take the square root of both sides'],
          ['v', v + ' m/s', 'The answer, with its unit']], { reveal: true }),
        choice(r, 'L3-root-first', '⟦' + num(E2) + ' = ' + num(h2) + ' × v²⟧. Which first step is right?', [
          ['Divide both sides by ' + num(h2), 'Get v² on its own first, then take the square root'],
          ['Square root both sides: √' + num(E2) + ' = ' + num(h2) + ' × v', 'The root would have to be of the whole side, √(' + num(h2) + ' × v²): get v² on its own first'],
          ['Take ' + num(h2) + ' from both sides', num(h2) + ' multiplies v², so it is undone by dividing']]),
        choice(r, 'L3-root', '⟦KE = ½ × m × v²⟧. Find v when ⟦KE = ' + num(E2) + ' J⟧ and ⟦m = ' + m2 + ' kg⟧.', [
          ['v = √' + N, 'A square root undoes the square'],
          ['v = ' + N + ' ÷ 2', 'Squaring is not × 2: ' + v2 + '² is ' + N + ', not ' + 2 * v2],
          ['v = ' + N + '²', 'Squaring again does not undo it']],
          { lines: [['KE', '½ × m × v²'], [num(E2), num(h2) + ' × v²'], ['v²', num(E2) + ' ÷ ' + num(h2)], ['v²', String(N)]], then: [['v', v2 + ' m/s']] }),
        C['S1.11'].T.keV(r), C['S1.11'].T.keM(r)];
    } },
    { id: 'brackets', name: 'Brackets and minus signs', eg: 'a = (v − u) ÷ t', screens(r) {
      const u = pick(r, [2, 4, 5, 10]), a = pick(r, [2, 3, 4]), t = pick(r, [2, 4, 5]), v = u + a * t;
      const u2 = pick(r, [3, 6, 8].filter(x => x !== u)), a2 = pick(r, [2, 3, 5]), t2 = pick(r, [2, 4, 6]), v2 = u2 + a2 * t2;
      const T = C['S1.12'].T;
      return [
        info('Undo the last thing done to the letter first. In ⟦a = (v − u) ÷ t⟧, u is taken from v, then that is divided by t.', [
          ['a', '(v − u) ÷ t', 'The equation'],
          [String(a), '(v − ' + u + ') ÷ ' + t, 'The numbers put in'],
          [a + ' × ' + t, 'v − ' + u, '÷ ' + t + ' was done last, so undo it first: multiply both sides by ' + t],
          [a * t + ' + ' + u, 'v', 'Then undo − ' + u + ': add ' + u + ' to both sides'],
          ['v', v + ' m/s', 'The answer, with its unit']], { reveal: true }),
        choice(r, 'L3-minus', '⟦a = (v − u) ÷ t⟧. Find u when ⟦a = ' + a2 + ' m/s²⟧, ⟦v = ' + v2 + ' m/s⟧ and ⟦t = ' + t2 + ' s⟧.', [
          ['u = ' + v2 + ' − ' + a2 * t2, 'Add u to both sides, then take ' + a2 * t2 + ' from both sides'],
          ['u = ' + a2 * t2 + ' − ' + v2, 'u is taken from ' + v2 + ', so it is ' + v2 + ' − ' + a2 * t2],
          ['u = ' + v2 + ' + ' + a2 * t2, 'u is taken away, so the answer is less than ' + v2]],
          { lines: [['a', '(v − u) ÷ t'], [String(a2), '(' + v2 + ' − u) ÷ ' + t2], [String(a2 * t2), v2 + ' − u']], then: [['u', u2 + ' m/s']] }),
        T.suvV(r), T.suvU(r), T.suvT(r)];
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
