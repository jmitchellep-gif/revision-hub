/* Rearranging, hands-on (John, 29 Dec 2026; method: docs/standards/core-skill-lessons.md, agreed for this lesson).
   Explore: numbers in first, as in the exam; drag any letter, number, sign, bracket or the little ² across the =. While it is over the other side the big
   equation shows the same step done to both whole sides; let go and it happens. Every true move is allowed, however unhelpful, and the equation
   is drawn as messy as it really gets (John: students "through play, work out what the cleanest method is").
   An equation side is a tree: s symbol, n number, mul {a: factors}, div {n, d}, add {a: [{s: +1|-1, e}]}, sq {e} (squared), rt {e} (square root). */
(function () {
  'use strict';
  const S = v => ({ k: 's', v }), N = v => ({ k: 'n', v }), MUL = (...a) => ({ k: 'mul', a }), DIV = (n, d) => ({ k: 'div', n, d }),
    ADD = (...a) => ({ k: 'add', a: a.map(x => (x.s ? x : { s: 1, e: x })) }), NEG = e => ({ s: -1, e }), SQ = e => ({ k: 'sq', e }), RT = e => ({ k: 'rt', e });
  const tok = e => e.k === 's' || e.k === 'n';
  const numTxt = v => (v === 0.5 ? '½' : String(+(+v).toPrecision(10)).replace('-', '−'));

  /* ---- text ---- */
  function txt(e, ctx) {   // ctx: where the expression sits, so brackets go only where they are needed
    let t;
    switch (e.k) {
      case 's': return e.v;
      case 'n': return numTxt(e.v);
      case 'mul': t = e.a.map(f => txt(f, 'mul')).join(' × '); return ctx === 'mul' || ctx === 'den' || ctx === 'sq' || ctx === 'num' || ctx === 'add' ? '(' + t + ')' : t;   // u² + (2 × a × s), as the equation sheet writes it
      case 'div': t = txt(e.n, 'num') + ' ÷ ' + txt(e.d, 'den'); return ctx && ctx !== 'top' ? '(' + t + ')' : t;
      case 'add': t = e.a.map((x, i) => (i ? (x.s < 0 ? ' − ' : ' + ') : x.s < 0 ? '−' : '') + txt(x.e, 'add')).join(''); return ctx && ctx !== 'top' ? '(' + t + ')' : t;
      case 'sq': return (tok(e.e) && !(e.e.k === 'n' && e.e.v < 0) ? txt(e.e) : '(' + txt(e.e, 'top') + ')') + '²';
      case 'rt': return '√' + (tok(e.e) ? txt(e.e) : '(' + txt(e.e, 'top') + ')');
    }
  }
  const same = (a, b) => txt(a, 'top') === txt(b, 'top');
  const has = (e, v) => e.k === 's' ? e.v === v : e.k === 'n' ? false : e.k === 'mul' ? e.a.some(f => has(f, v)) : e.k === 'div' ? has(e.n, v) || has(e.d, v) : e.k === 'add' ? e.a.some(x => has(x.e, v)) : has(e.e, v);

  /* ---- simplifying, one piece at a time, only when the student asks (John, 29 Dec: "leave it and then give the option to simplify, and really clearly show how") ----
     Cancelling comes first (4 ÷ 4 = 1, 12 − 12 = 0, ½ × 2 = 1, a square root and a square), then working out numbers (12 ÷ 4 = 3, 13² = 169). */
  const tidyNum = v => Math.abs(v - Math.round(v * 1e4) / 1e4) < 1e-9;
  const flatF = (e, p) => (e.k === 'mul' ? e.a.flatMap((f, i) => flatF(f, p.concat(i))) : [{ e, p }]);   // factors, with any bracket of factors opened
  const flatT = (e, p) => e.a.flatMap((x, i) => (x.e.k === 'add' && x.s > 0 ? flatT(x.e, p.concat(i)) : [{ s: x.s, e: x.e, p: p.concat(i) }]));
  const mkMul = l => (!l.length ? N(1) : l.length === 1 ? l[0] : MUL(...l));
  const mkAdd = l => (!l.length ? N(0) : l.length === 1 && l[0].s > 0 ? l[0].e : { k: 'add', a: l.map(x => ({ s: x.s, e: x.e })) });
  const isN = (e, v) => e.k === 'n' && (v === undefined || Math.abs(e.v - v) < 1e-12);
  const tT = (s, e, first) => (first ? (s < 0 ? '−' : '') : s < 0 ? ' − ' : ' + ') + txt(e, 'add');
  function setAt(e, p, v) {
    if (!p.length) return v;
    const h = p[0], t = p.slice(1);
    switch (e.k) {
      case 'mul': { const a = e.a.slice(); a[h] = setAt(a[h], t, v); return MUL(...a); }
      case 'add': return { k: 'add', a: e.a.map((x, i) => (i === h ? { s: x.s, e: setAt(x.e, t, v) } : x)) };
      case 'div': return h === 'n' ? DIV(setAt(e.n, t, v), e.d) : DIV(e.n, setAt(e.d, t, v));
      default: return { k: e.k, e: setAt(e.e, t, v) };
    }
  }
  /** one rule at one node: {e (the new node), hit (tiles taking part), say} */
  function cancelAt(e, p) {
    if (e.k === 'div') {
      const fn = flatF(e.n, p.concat('n')), fd = flatF(e.d, p.concat('d'));
      for (let i = 0; i < fn.length; i++) { if (isN(fn[i].e, 1)) continue; const j = fd.findIndex(f => same(f.e, fn[i].e)); if (j < 0) continue;
        const rn = fn.filter((_, k) => k !== i).map(f => f.e), rd = fd.filter((_, k) => k !== j).map(f => f.e), w = txt(fn[i].e, 'den');
        return { e: rd.length ? DIV(mkMul(rn), mkMul(rd)) : mkMul(rn), hit: [fn[i].p, fd[j].p], say: w + ' ÷ ' + w + ' = 1, so they cancel.' }; }
    }
    if (e.k === 'mul') {
      const ff = flatF(e, p);
      for (let k = 0; k < ff.length; k++) { const dv = ff[k].e; if (dv.k !== 'div') continue; const fd = flatF(dv.d, ff[k].p.concat('d'));
        for (let j = 0; j < ff.length; j++) { if (j === k) continue; const m = fd.findIndex(f => same(f.e, ff[j].e)); if (m < 0) continue;
          const rd = fd.filter((_, x) => x !== m).map(f => f.e), nd = rd.length ? DIV(dv.n, mkMul(rd)) : dv.n, w = txt(ff[j].e, 'den');
          return { e: mkMul(ff.map((f, x) => (x === k ? nd : f.e)).filter((_, x) => x !== j)), hit: [ff[j].p, fd[m].p], say: w + ' ÷ ' + w + ' = 1, so they cancel.' }; } }
      for (let i = 0; i < ff.length; i++) for (let j = i + 1; j < ff.length; j++) if (isN(ff[i].e) && isN(ff[j].e) && Math.abs(ff[i].e.v * ff[j].e.v - 1) < 1e-12)
        return { e: mkMul(ff.filter((_, x) => x !== i && x !== j).map(f => f.e)), hit: [ff[i].p, ff[j].p], say: numTxt(ff[i].e.v) + ' × ' + numTxt(ff[j].e.v) + ' = 1, so they cancel.' };
    }
    if (e.k === 'add') {
      const tt = flatT(e, p);
      for (let i = 0; i < tt.length; i++) for (let j = i + 1; j < tt.length; j++) if (tt[i].s === -tt[j].s && same(tt[i].e, tt[j].e)) {
        const pos = tt[i].s > 0 ? tt[i] : tt[j], w = txt(pos.e, 'add');
        return { e: mkAdd(tt.filter((_, x) => x !== i && x !== j)), hit: [tt[i].p, tt[j].p], say: w + ' − ' + w + ' = 0, so they cancel.' }; }
    }
    if (e.k === 'sq' && e.e.k === 'rt') return { e: e.e.e, hit: [{ h: p }, { h: p.concat('e') }], say: 'Squaring undoes the square root.' };
    if (e.k === 'rt' && e.e.k === 'sq' && !(CUR && val(e.e.e, CUR) < 0)) return { e: e.e.e, hit: [{ h: p }, { h: p.concat('e') }], say: 'The square root undoes the square.' };   // the positive root only: a speed or a length
    return null;
  }
  function workAt(e, p) {
    if (e.k === 'mul') {
      const ff = flatF(e, p);
      if (ff.some(f => isN(f.e, 0))) return { e: N(0), hit: [p], say: 'Anything × 0 = 0.' };
      const m1 = ff.findIndex(f => isN(f.e, -1));
      if (m1 >= 0 && ff.length > 1) {   // −1 × (−8) = 8, −1 × (8 − u) = −8 + u, −1 × u = −u
        const o = ff.findIndex((f, x) => x !== m1 && f.e.k === 'add'), rest = ff.filter((_, x) => x !== m1 && x !== o).map(f => f.e);
        const was = numTxt(-1) + ' × ' + txt(o >= 0 ? ff[o].e : mkMul(ff.filter((_, x) => x !== m1).map(f => f.e)), 'mul');
        const flipped = o >= 0 ? mkAdd(ff[o].e.a.map(x => ({ s: -x.s, e: x.e }))) : { k: 'add', a: [{ s: -1, e: mkMul(rest) }] };
        const nw = o >= 0 ? mkMul(ff.map((f, x) => (x === o ? flipped : f.e)).filter((_, x) => x !== m1)) : flipped;
        return { e: nw, hit: ff.filter((_, x) => x === m1 || x === o).map(f => f.p).concat(o >= 0 ? [] : ff.filter((_, x) => x !== m1).map(f => f.p)), say: was + ' = ' + txt(o >= 0 ? flipped : nw, 'top') };
      }
      const one = ff.findIndex(f => isN(f.e, 1)); if (one >= 0) return { e: mkMul(ff.filter((_, x) => x !== one).map(f => f.e)), hit: [ff[one].p], say: '× 1 changes nothing.' };
      for (let i = 0; i < ff.length; i++) for (let j = i + 1; j < ff.length; j++) if (isN(ff[i].e) && isN(ff[j].e) && tidyNum(ff[i].e.v * ff[j].e.v)) {
        const v = ff[i].e.v * ff[j].e.v;
        return { e: mkMul(ff.map((f, x) => (x === i ? N(v) : f.e)).filter((_, x) => x !== j)), hit: [ff[i].p, ff[j].p], say: numTxt(ff[i].e.v) + ' × ' + numTxt(ff[j].e.v) + ' = ' + numTxt(v) };
      }
    }
    if (e.k === 'div') {
      if (isN(e.d, 1)) return { e: e.n, hit: [p.concat('d')], say: '÷ 1 changes nothing.' };
      if (isN(e.n, 0)) return { e: N(0), hit: [p], say: '0 ÷ anything = 0.' };
      if (isN(e.n) && isN(e.d) && tidyNum(e.n.v / e.d.v)) return { e: N(e.n.v / e.d.v), hit: [p], say: numTxt(e.n.v) + ' ÷ ' + numTxt(e.d.v) + ' = ' + numTxt(e.n.v / e.d.v) };
      const fn = flatF(e.n, p.concat('n')), fd = flatF(e.d, p.concat('d'));
      for (let i = 0; i < fn.length; i++) for (let j = 0; j < fd.length; j++) if (isN(fn[i].e) && isN(fd[j].e) && tidyNum(fn[i].e.v / fd[j].e.v)) {
        const v = fn[i].e.v / fd[j].e.v, rn = fn.map((f, x) => (x === i ? N(v) : f.e)), rd = fd.filter((_, x) => x !== j).map(f => f.e);
        return { e: rd.length ? DIV(mkMul(rn), mkMul(rd)) : mkMul(rn), hit: [fn[i].p, fd[j].p], say: numTxt(fn[i].e.v) + ' ÷ ' + numTxt(fd[j].e.v) + ' = ' + numTxt(v) };
      }
    }
    if (e.k === 'add') {
      const tt = flatT(e, p);
      if (tt.length === 1 && tt[0].s > 0) return { e: tt[0].e, hit: [p], say: '+ ' + txt(tt[0].e, 'add') + ' is just ' + txt(tt[0].e, 'top') + '.' };
      const z = tt.findIndex(x => isN(x.e, 0)); if (z >= 0 && tt.length > 1) return { e: mkAdd(tt.filter((_, x) => x !== z)), hit: [tt[z].p], say: tt[z].s > 0 ? 'Adding 0 changes nothing.' : 'Taking away 0 changes nothing.' };
      for (let i = 0; i < tt.length; i++) for (let j = i + 1; j < tt.length; j++) if (isN(tt[i].e) && isN(tt[j].e)) {
        const v = tt[i].s * tt[i].e.v + tt[j].s * tt[j].e.v, l = tt.map((x, k) => (k === i ? { s: v < 0 ? -1 : 1, e: N(Math.abs(v)) } : x)).filter((_, k) => k !== j);
        return { e: mkAdd(v === 0 ? l.filter((_, k) => k !== i) : l), hit: [tt[i].p, tt[j].p], say: tT(tt[i].s, tt[i].e, true) + tT(tt[j].s, tt[j].e) + ' = ' + numTxt(v) };
      }
    }
    if (e.k === 'sq' && isN(e.e) && tidyNum(e.e.v * e.e.v)) return { e: N(e.e.v * e.e.v), hit: [p], say: numTxt(e.e.v) + '² = ' + numTxt(e.e.v * e.e.v) };
    if (e.k === 'rt' && isN(e.e) && e.e.v >= 0 && tidyNum(Math.sqrt(e.e.v))) return { e: N(Math.sqrt(e.e.v)), hit: [p], say: '√' + numTxt(e.e.v) + ' = ' + numTxt(Math.sqrt(e.e.v)) };
    return null;
  }
  const kids = (e, p) => e.k === 'mul' ? e.a.map((f, i) => [f, p.concat(i)]) : e.k === 'add' ? e.a.map((x, i) => [x.e, p.concat(i)]) : e.k === 'div' ? [[e.n, p.concat('n')], [e.d, p.concat('d')]] : e.k === 'sq' || e.k === 'rt' ? [[e.e, p.concat('e')]] : [];
  function find(e, p, f, outer) {   // cancelling looks from the outside in; working out numbers from the inside out (2 × 3 first, then × 20)
    if (outer) { const r = f(e, p); if (r) return Object.assign(r, { at: p }); }
    for (const [c, q] of kids(e, p)) { const r = find(c, q, f, outer); if (r) return r; }
    if (!outer) { const r = f(e, p); if (r) return Object.assign(r, { at: p }); }
    return null;
  }
  /** the next piece to simplify on one side, or null; .side is the whole side afterwards */
  function simp1(e) { const r = find(e, [], cancelAt, true) || find(e, [], workAt, false); if (r) r.side = setAt(e, r.at, r.e); return r; }
  /** the next piece on either side: cancelling anywhere comes before working out numbers */
  function simpStep(st) {
    if (R.eq) { const q = EQ(R.eq); if (q) CUR = Object.assign({ [q.unk]: q.ans }, q.val); }
    for (const f of [[cancelAt, true], [workAt, false]]) for (const k of ['L', 'R']) { const r = find(st[k], [], f[0], f[1]); if (r) { r.which = k; r.whole = setAt(st[k], r.at, r.e); r.kind = f[0] === cancelAt ? 'cancel' : 'work'; return r; } }
    return null;
  }
  function simpAll(e) { for (let n = 0; n < 60; n++) { const r = simp1(e); if (!r) return e; e = r.side; } return e; }
  const fold = simpAll;

  /* ---- a move: the tile at path q (h = the ² or √ handle) is carried to the other side ---- */
  const at = (e, p) => p.reduce((x, i) => (i === 'n' || i === 'd' || i === 'e' ? x[i] : x.k === 'add' ? x.a[i].e : x.a[i]), e);
  /** {op: '−'|'+'|'÷'|'×'|'√'|'²'|'neg', part, cancel (the step undoes how the part is joined to its side, so the two strike out)} */
  function plan(side, q, h) {
    const pl = plan0(side, q, h);
    if (pl.op === '√' && CUR && (val(side, CUR) < -1e-9)) return Object.assign(pl, { no: 'This side is less than zero, and a number less than zero has no square root.' });
    if (pl.op === '√' && CUR && (val(otherOf(side), CUR) < -1e-9)) return Object.assign(pl, { no: 'The other side is less than zero, and a number less than zero has no square root.' });
    if ((pl.op === '−' || pl.op === '+') && CUR && Math.abs(val(pl.part, CUR)) < 1e-9) return Object.assign(pl, { no: 'That is worth zero, so taking it away changes nothing.' });
    if ((pl.cancel ? false : LONG(side, pl)) || LONG(OTHER, pl))   // the side a piece leaves tidies itself straight away, so only the other side has to fit return Object.assign(pl, { no: 'That would make the equation too long to show.' + (simp1(side) || simp1(OTHER) ? ' Simplify it first.' : '') });
    if ((pl.op === '÷' || pl.op === '×') && !pl.half && isN(simpAll(pl.part), 1)) return Object.assign(pl, { no: pl.op === '÷' ? 'Dividing by 1 changes nothing.' : 'Multiplying by 1 changes nothing.' });
    if ((pl.op === '÷' || pl.op === '×') && ((fold(pl.part).k === 'n' && fold(pl.part).v === 0) || (CUR && Math.abs(val(pl.part, CUR)) < 1e-9))) return Object.assign(pl, { no: pl.op === '÷' ? 'That is worth zero, and you can’t divide by zero.' : 'Multiplying by zero loses the equation: 0 = 0.' });
    return pl;
  }
  let CUR = null, OTHER = null;
  const LONG = (e, pl) => e && txt(apply(e, pl.op, pl.part), 'top').replace(/ /g, '').length > (typeof innerWidth !== 'undefined' && innerWidth <= 760 ? 13 : 22);   // past this a side can't be drawn big enough to read   // the letters' true values, so a square root of a negative side is refused
  const otherOf = sd => OTHER;
  function val(e, v) { switch (e.k) { case 's': return v[e.v]; case 'n': return e.v; case 'mul': return e.a.reduce((x, f) => x * val(f, v), 1); case 'div': return val(e.n, v) / val(e.d, v); case 'add': return e.a.reduce((x, t) => x + t.s * val(t.e, v), 0); case 'sq': return val(e.e, v) ** 2; case 'rt': return Math.sqrt(val(e.e, v)); } }
  function plan0(side, q, h) {
    const node = at(side, q);
    if (h) return node.k === 'sq' ? { op: '√', part: null, cancel: !q.length } : { op: '²', part: null, cancel: !q.length };
    if (!q.length) return { op: '−', part: node, cancel: false };   // the whole side: take it away from both sides (true, if not much use)
    const par = at(side, q.slice(0, -1)), last = q[q.length - 1], top = q.length === 1;
    switch (par.k) {
      case 'add': { const t = par.a[last]; if (par.a.length === 1 && t.s < 0) return { op: 'neg', part: N(-1), cancel: top }; return { op: t.s > 0 ? '−' : '+', part: t.e, cancel: top }; }
      case 'mul': return node.k === 'n' && node.v === 0.5 ? { op: '×', part: N(2), cancel: top, half: true } : { op: '÷', part: node, cancel: top };
      case 'div': return last === 'd' ? { op: '×', part: node, cancel: top } : { op: '÷', part: node, cancel: false };
      case 'rt': return { op: '²', part: null, cancel: q.length === 1 };
      case 'sq': return { op: '√', part: null, cancel: q.length === 1 };
    }
    return { op: '−', part: node, cancel: false };
  }
  /** both whole sides with the step done, before tidying */
  function apply(e, op, part) {
    switch (op) {
      case '−': return e.k === 'add' ? { k: 'add', a: e.a.concat([NEG(part)]) } : ADD(e, NEG(part));
      case '+': return e.k === 'add' ? { k: 'add', a: e.a.concat([{ s: 1, e: part }]) } : ADD(e, part);
      case '÷': return DIV(e, part);
      case '×': return MUL(e, part);
      case '√': return RT(e);
      case '²': return SQ(e);
      case 'neg': return MUL(N(-1), e);   // written as −1 × (…) on both sides; the signs change only when the student simplifies
    }
  }
  /** a whole side written with the step on it, e.g. (I × R) ÷ R; as pieces so the step can be marked */
  function wroteParts(e, op, part) {
    const p = part && txt(part, op === '÷' || op === '×' ? 'den' : 'add');
    if (op === '√') return ['√', tok(e) ? txt(e) : '(' + txt(e, 'top') + ')', ''];
    if (op === '²') return ['', tok(e) ? txt(e) : '(' + txt(e, 'top') + ')', '²'];
    if (op === 'neg') return ['−1 × ', txt(e, 'mul'), ''];
    if (op === '÷' || op === '×') return ['', txt(e, 'mul'), ' ' + op + ' ' + p];
    return ['', txt(e, e.k === 'mul' || e.k === 'div' ? 'add' : 'top'), ' ' + op + ' ' + p];   // matches apply(): a chain of + and − carries on without brackets
  }
  const wrote = (e, op, part) => wroteParts(e, op, part).join('');
  const SAY = { '−': p => 'Take away ' + p + ' from both sides.', '+': p => 'Add ' + p + ' to both sides.', '÷': p => 'Divide both sides by ' + p + '.', '×': p => 'Multiply both sides by ' + p + '.',
    '√': () => 'Take the square root of both sides.', '²': () => 'Square both sides.', neg: () => 'Multiply both sides by −1.' };
  const say = pl => SAY[pl.op](pl.part ? txt(pl.part, 'top') : '');
  /** every tile on a side, as [path, handle], in the order drawn */
  function tilesOf(e, p, out, ctx) {
    out = out || [];
    switch (e.k) {
      case 's': case 'n': out.push([p, 0]); break;
      case 'mul': if (p.length) out.push([p, 0]); e.a.forEach((f, i) => tilesOf(f, p.concat(i), out, 'mul')); break;
      case 'div': if (p.length) out.push([p, 0]); tilesOf(e.n, p.concat('n'), out); tilesOf(e.d, p.concat('d'), out); break;
      case 'add': e.a.forEach((x, i) => { if (!tok(x.e) && x.e.k !== 'sq' || x.s < 0 && i === 0) out.push([p.concat(i), 0]); tilesOf(x.e, p.concat(i), out, 'add'); }); break;   // a term's sign or bracket
      case 'sq': if (tok(e.e)) out.push([p, 0]); else tilesOf(e.e, p.concat('e'), out); out.push([p, 1]); break;
      case 'rt': out.push([p, 1]); tilesOf(e.e, p.concat('e'), out); break;
    }
    return out;
  }
  function next(st, side, q, h, id) {   // the state after a move, as written: nothing is simplified until the student asks
    if (id || R.eq) { const e = EQ(id || R.eq); CUR = Object.assign({ [e.unk]: e.ans }, e.val); }
    OTHER = st[side === 'L' ? 'R' : 'L'];
    const pl = plan(st[side], q, h), o = side === 'L' ? 'R' : 'L';
    if (pl.no) return { pl, L: st.L, R: st.R, o };
    return { pl, L: apply(st.L, pl.op, pl.part), R: apply(st.R, pl.op, pl.part), o };
  }
  function nextS(st, side, q, h, id) { const n = next(st, side, q, h, id); if (!n.pl.no) { n.L = simpAll(n.L); n.R = simpAll(n.R); } return n; }   // a move and then every piece simplified: for finding the shortest route

  /* ---- the equations: from the 4PH1 / 4SD0 equation list, numbers in first (John, 29 Dec), simple to harder ---- */
  const EQS = [
    { id: 'vir', L: S('V'), R: MUL(S('I'), S('R')), unk: 'R', ans: 3, val: { V: 12, I: 4 } },
    { id: 'acc', L: S('a'), R: DIV(ADD(S('v'), NEG(S('u'))), S('t')), unk: 't', ans: 6, val: { a: 2, v: 20, u: 8 } },
    { id: 'ke', L: S('KE'), R: MUL(N(0.5), S('m'), SQ(S('v'))), unk: 'v', ans: 5, val: { KE: 50, m: 4 } },
    { id: 'suvs', L: SQ(S('v')), R: ADD(SQ(S('u')), MUL(N(2), S('a'), S('s'))), unk: 'u', ans: 7, val: { v: 13, a: 3, s: 20 } }
  ];
  /* Learn: find the unknown, numbers in first as in the exam (formula, numbers in, rearrange, answer with its unit), simple to harder */
  const GOALS = [
    { id: 'g1', L: S('V'), R: MUL(S('I'), S('R')), unk: 'R', ans: 12, unit: 'Ω', val: { V: 24, I: 2 } },
    { id: 'g2', L: S('P'), R: DIV(S('W'), S('t')), unk: 't', ans: 20, unit: 's', val: { P: 60, W: 1200 } },
    { id: 'g3', L: S('ρ'), R: DIV(S('m'), S('V')), unk: 'V', ans: 3, unit: 'm³', val: { 'ρ': 800, m: 2400 } },
    { id: 'g4', L: S('GPE'), R: MUL(S('m'), S('g'), S('h')), unk: 'h', ans: 12, unit: 'm', val: { GPE: 600, m: 5, g: 10 } },
    { id: 'g5', L: S('a'), R: DIV(ADD(S('v'), NEG(S('u'))), S('t')), unk: 'u', ans: 8, unit: 'm/s', val: { a: 2, v: 20, t: 6 } },
    { id: 'g6', L: S('KE'), R: MUL(N(0.5), S('m'), SQ(S('v'))), unk: 'v', ans: 5, unit: 'm/s', val: { KE: 100, m: 8 } },
    { id: 'g7', L: SQ(S('v')), R: ADD(SQ(S('u')), MUL(N(2), S('a'), S('s'))), unk: 's', ans: 18, unit: 'm', val: { v: 13, u: 5, a: 4 } },
    { id: 'g8', L: SQ(S('v')), R: ADD(SQ(S('u')), MUL(N(2), S('a'), S('s'))), unk: 'u', ans: 7, unit: 'm/s', val: { v: 13, a: 3, s: 20 } }
  ];
  const EQ = id => EQS.find(e => e.id === id) || GOALS.find(e => e.id === id);
  const put = (e, val) => e.k === 's' ? (e.v in val ? N(val[e.v]) : e) : e.k === 'n' ? e : e.k === 'mul' ? MUL(...e.a.map(f => put(f, val))) : e.k === 'div' ? DIV(put(e.n, val), put(e.d, val)) : e.k === 'add' ? { k: 'add', a: e.a.map(x => ({ s: x.s, e: put(x.e, val) })) } : { k: e.k, e: put(e.e, val) };
  const start = (id, letters) => { const e = EQ(id); return letters ? { L: e.L, R: e.R } : { L: put(e.L, e.val), R: put(e.R, e.val) }; };
  const isDone = (st, v) => (st.L.k === 's' && st.L.v === v && !has(st.R, v) && !simp1(st.R)) || (st.R.k === 's' && st.R.v === v && !has(st.L, v) && !simp1(st.L));   // finished once the other side is as simple as it gets
  /** fewest moves from the start to the unknown on its own (searched once per equation; moves that make a side longer than 40 characters are not followed) */
  const best = {};
  function fewest(id, letters) {
    const k = id + (letters ? 'L' : 'N'); if (k in best) return best[k];
    const v = EQ(id).unk, s0 = start(id, letters); let fr = [{ L: simpAll(s0.L), R: simpAll(s0.R) }]; const seen = new Set([txt(fr[0].L, 'top') + '=' + txt(fr[0].R, 'top')]);
    for (let d = 1; d <= 6; d++) {
      const nx = [];
      for (const st of fr) for (const side of ['L', 'R']) for (const [q, h] of tilesOf(st[side], [])) {
        const n = nextS(st, side, q, h, id), key = txt(n.L, 'top') + '=' + txt(n.R, 'top');
        if (n.pl.no || seen.has(key) || key.length > 80) continue; seen.add(key);
        if (isDone(n, v)) return (best[k] = d);
        nx.push({ L: n.L, R: n.R });
      }
      fr = nx; if (fr.length > 4000) break;
    }
    return (best[k] = null);
  }

  /* ---- state ---- */
  const R = window.COSMOS_REARRANGE = { tab: 'explore', eq: 'vir', letters: false, st: null, msg: '', g: 0 };
  const rowOf = (L, Rr, note, kind) => ({ l: txt(L, 'top'), r: txt(Rr, 'top'), note: note || '', kind, at: { L, R: Rr } });
  const kept = {};   // each equation, in numbers and in letters, keeps its own work while the page is open
  function open() { if (R.st) kept[R.st.id] = R.st; const lt = R.tab === 'learn' ? false : R.letters, id = R.eq + (lt ? 'L' : 'N'); if (kept[id]) { R.st = kept[id]; R.msg = ''; } else fresh(); }
  function fresh() {
    const lt = R.tab === 'learn' ? false : R.letters, s = start(R.eq, lt), e = EQ(R.eq);
    const rows = [rowOf(s.L, s.R, '', 'tidy')];
    if (e.unit) rows.unshift({ l: txt(e.L, 'top'), r: txt(e.R, 'top'), note: '', kind: 'formula', at: { L: e.L, R: e.R } });   // Learn: the formula first, then the numbers in, as on paper
    R.st = { id: R.eq + (lt ? 'L' : 'N'), L: s.L, R: s.R, hist: [], redo: [], rows, old: [], moves: 0, hint: 0 }; R.msg = '';
  }
  const snap = st => ({ id: st.id, L: st.L, R: st.R, rows: st.rows.slice(), old: st.old.slice(), moves: st.moves, hint: st.hint, base: st.base });
  function keep() { const st = R.st; st.hist.push(snap(st)); st.redo = []; }
  function move(side, q, h) {
    const st = R.st, n = next(st, side, q, h), pl = n.pl;
    if (pl.no) { R.msg = pl.no; return false; }
    keep();
    unAnswer(st);
    if (R.tab === 'learn' && st.hint === 2) st.base = st.moves + 1;   // the ringed piece was moved: the help steps back
    st.last = { side, pl, nw: { L: newAt(st.L, pl), R: newAt(st.R, pl) } }; st.replay = null;
    st.L = n.L; st.R = n.R; st.moves++;
    st.rows.push(rowOf(st.L, st.R, say(pl), 'both'));   // the step on both whole sides
    R.msg = say(pl);
    if (R.tab === 'learn') learnAfter(true);
  }
  const unAnswer = st => { if (st.rows.length && st.rows[st.rows.length - 1].kind === 'answer') st.rows.pop(); };
  /** one piece simplified, in both the equation and the working (the line after a step is rewritten as it simplifies, as on paper) */
  function simplify(r, auto) {
    const st = R.st; r = r || simpStep(st); if (!r) return null;
    if (!auto) { keep(); st.replay = null; } unAnswer(st);
    st[r.which] = r.whole;
    const row = rowOf(st.L, st.R, '', 'tidy'), last = st.rows[st.rows.length - 1]; row.simp = true;
    if (last && last.simp) st.rows[st.rows.length - 1] = row; else st.rows.push(row);
    R.msg = auto ? say(st.last.pl) + '\n' + r.say : r.say;
    if (R.tab === 'learn') learnAfter(false);
    return r;
  }
  /* Learn: help fades in only when it's needed. Two moves more than the shortest route: a question. Four more: the piece to move is ringed. */
  function bestMove(st) {
    if (simpStep(st)) return { simp: true };
    const v = EQ(R.eq).unk, key = x => txt(x.L, 'top') + '=' + txt(x.R, 'top');
    let fr = [{ L: st.L, R: st.R, first: null }]; const seen = new Set([key(st)]);
    for (let d = 1; d <= 5; d++) {
      const nx = [];
      for (const x of fr) for (const side of ['L', 'R']) for (const [q, h] of tilesOf(x[side], [])) {
        const n = nextS(x, side, q, h, R.eq); if (n.pl.no) continue;
        const k = key(n); if (seen.has(k)) continue; seen.add(k);
        const first = x.first || [side, q, h];
        if (isDone(n, v)) return { first, d };
        nx.push({ L: n.L, R: n.R, first });
      }
      fr = nx; if (fr.length > 3000) break;
    }
    return null;
  }
  function learnAfter(moved) {
    const st = R.st, e = EQ(R.eq);
    if (isDone(st, e.unk)) {
      const ans = txt(st.L.k === 's' ? st.R : st.L, 'top');
      st.rows.push({ l: e.unk, r: ans + ' ' + e.unit, note: '', kind: 'answer' });   // the answer with its unit, as the last line on paper
      st.hint = 0; saveGoal(); return;
    }
    if (!moved) return;
    const f0 = st.base || fewest(R.eq, false) || 3;
    st.hint = st.moves >= f0 + 4 ? 2 : st.moves >= f0 + 2 ? 1 : 0;
  }
  function saveGoal() {
    if (!H || !H.setProg) return;
    H.setProg(H.key, p => { p = p || {}; p.goals = Object.assign(p.goals || {}, { [R.eq]: H.today() }); return p; });
    const got = (H.prog(H.key) || {}).goals || {};
    if (GOALS.every(g => got[g.id])) H.recordLearned();
  }
  const goalDone = id => { try { return !!((H.prog(H.key) || {}).goals || {})[id]; } catch (_) { return false; } };
  function undo(back) {
    const st = R.st; if (!st) return;
    if (back && st.hist.length) { st.redo.push(snap(st)); Object.assign(st, st.hist.pop()); }
    else if (!back && st.redo.length) { st.hist.push(snap(st)); Object.assign(st, st.redo.pop()); }
    st.replay = null;
    R.msg = '';
  }
  function swap() { const st = R.st; keep(); unAnswer(st); [st.L, st.R] = [st.R, st.L]; st.rows.push(rowOf(st.L, st.R, 'Sides swapped', 'tidy')); R.msg = ''; st.replay = null; if (R.tab === 'learn') learnAfter(false); }
  function goBack(i) {   // tap an earlier line: carry on from there; the route left behind stays, faint, to compare
    const st = R.st, row = st.rows[i]; if (!row || !row.at || i === st.rows.length - 1) return;
    keep(); st.replay = null; st.old = st.rows.slice(i + 1); st.rows = st.rows.slice(0, i + 1); st.L = row.at.L; st.R = row.at.R;
    st.moves = st.rows.filter(r => r.kind === 'both').length; R.msg = '';
  }
  function reset() { const st = R.st; const h = st.hist.concat([snap(st)]); fresh(); R.st.hist = h; }   // Start again can be undone
  const done = () => R.st && isDone(R.st, EQ(R.eq).unk);
  function setTab(t) { if (t === R.tab) return; if (R.st) kept[R.st.id] = R.st; R.tab = t; if (t === 'learn') { R.ex = R.eq; R.eq = GOALS[R.g].id; } else R.eq = R.ex || 'vir'; R.st = null; open(); }
  function goTo(i) { R.g = i; R.eq = GOALS[i].id; open(); }

  /* ---- drawing ---- */
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const supH = s => esc(s).replace(/²/g, '<sup>2</sup>').replace(/\bI\b/g, '<span class="ii">I</span>');   // a capital I with serifs, so it is never read as 1 or l
  const P = p => p.join('.');
  /** a side as tiles: every letter and number is a tile; a term's sign and a bracket carry the whole term; the little ² and the √ are handles of their own */
  let STAT = false;
  const stat = e => { STAT = true; const h = tiles(e, '', [], 'top'); STAT = false; return '<span class="rqx">' + h + '</span>'; };   // drawn, not draggable
  function tiles(e, side, path, ctx) {
    const b = (inner, p, cls, h) => STAT ? '<span class="rqt' + (cls ? ' ' + cls : '') + '" data-path="' + P(p) + '"' + (h ? ' data-h="1"' : '') + '>' + inner + '</span>'
      : '<button type="button" class="rqt' + (cls ? ' ' + cls : '') + '" data-side="' + side + '" data-path="' + P(p) + '"' + (h ? ' data-h="1"' : '') + '>' + inner + '</button>';
    const br = (h, c, p) => (c ? b('(', p, 'grip') + h + b(')', p, 'grip') : h);   // every bracket is a handle for what it holds
    const grip = (h, p) => b('(', p, 'grip') + h + b(')', p, 'grip');   // a bracket round a term is a handle for the whole term
    switch (e.k) {
      case 's': return b(supH(e.v), path);
      case 'n': return b(esc(numTxt(e.v)), path, 'num');
      case 'mul': {
        const inner = e.a.map((f, i) => (i ? '<span class="rqo" data-of="' + P(path.concat(i)) + '" data-of2="' + P(path.concat(i - 1)) + '">×</span>' : '') + tiles(f, side, path.concat(i), 'mul')).join('');
        return ctx === 'add' ? grip(inner, path) : br(inner, ctx === 'mul' || ctx === 'sq', path);
      }
      case 'div': {   // a stacked fraction, as on paper; its line is the handle for the whole fraction
        const bar = path.length && !STAT ? b('', path, 'frbar') : '<span class="frbar rqo" data-of="' + P(path.concat('d')) + '"></span>';
        return '<span class="rqfr"><span class="rqnu">' + tiles(e.n, side, path.concat('n'), 'top') + '</span>' + bar + '<span class="rqde">' + tiles(e.d, side, path.concat('d'), 'top') + '</span></span>';
      }
      case 'add': return br(e.a.map((x, i) => (i || x.s < 0 ? b(x.s < 0 ? '−' : '+', path.concat(i), 'sign') : '') + tiles(x.e, side, path.concat(i), 'add')).join(''), ctx && ctx !== 'top', path);
      case 'sq': return (tok(e.e) && !(e.e.k === 'n' && e.e.v < 0) ? b(e.e.k === 's' ? supH(e.e.v) : esc(numTxt(e.e.v)), path, e.e.k === 'n' ? 'num base' : 'base') : b('(', path.concat('e'), 'grip') + tiles(e.e, side, path.concat('e'), 'top') + b(')', path.concat('e'), 'grip')) + (STAT ? '<sup class="rqt pow" data-path="' + P(path) + '" data-h="1">2</sup>' : b('2', path, 'pow', 1));
      case 'rt': return '<span class="rqrt">' + b('√', path, 'root', 1) + '<span class="rqrad">' + tiles(e.e, side, path.concat('e'), 'top') + '</span></span>';   // the root's line runs over all it holds, as on paper
    }
  }

  function rowsHTML(st) {
    const row = (r, i, cls) => '<div class="rql' + (r.kind === 'both' ? ' both' : '') + (r.kind === 'answer' ? ' ans' : '') + (r.kind === 'formula' ? ' form' : '') + cls + '"' + (cls === '' && r.at && r.kind !== 'formula' && i < st.rows.length - 1 ? ' data-back="' + i + '" title="Go back to this line"' : '') + '><span class="l">' + (r.at ? stat(r.at.L) : supH(r.l)) + '</span><span class="e">=</span><span class="r">' + (r.at ? stat(r.at.R) : supH(r.r)) + '</span><span class="n">' + (r.note ? '<span>' + supH(r.note) + '</span>' : '') + '</span></div>';
    return '<div class="rqw" data-check="working">' + st.rows.map((r, i) => row(r, i, i >= st.rows.length - 2 ? ' now' : '')).join('').replace(/ now"/, ' now"') +
      (st.old.length ? '<div class="rqcut"></div>' + st.old.map((r, i) => row(r, i, ' old')).join('') : '') + '</div>';
  }
  const side = (st, k) => '<div class="rqside" data-drop="' + k + '"><span class="rqin">' + tiles(st[k], k, [], 'top') + '</span><span class="rqpv" aria-hidden="true"></span></div>';
  const UNDO = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/></svg>';
  const REDO = UNDO.replace('<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>', '<path d="m15 14 5-5-5-5"/><path d="M20 9H9a5 5 0 0 0 0 10h3"/>');
  const SWAP = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4 3 8l4 4"/><path d="M3 8h14"/><path d="m17 20 4-4-4-4"/><path d="M21 16H7"/></svg>';
  const AGAIN = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>';
  const PLAY = '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  const OK = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>';
  const mod = /Mac|iPhone|iPad/.test(navigator.platform) ? 'Cmd' : 'Ctrl';
  function msgHTML() {
    const st = R.st, e = EQ(R.eq), v = e.unk;
    if (R.tab === 'learn' && done()) {
      const ans = txt(st.L.k === 's' && st.L.v === v ? st.R : st.L, 'top'), f = fewest(R.eq, false), more = f && st.moves > f;
      return '<div class="rqmsg ok" role="status">' + OK + '<span><b>' + supH(v + ' = ' + ans + ' ' + e.unit) + '</b>' + (more ? '<span class="rqfew">' + st.moves + ' steps. Can you do it in ' + f + '?</span>' : '') + '</span></div>';
    }
    if (R.tab === 'learn' && st.hint && !/^That|less than zero|worth zero|changes nothing/.test(R.msg)) return '<div class="rqmsg" role="status"><span>' + (R.msg ? '<span class="rqsay">' + supH(R.msg.split('\n').pop()) + '</span>' : '') + '<span class="rqq">' + supH(hintQ(st, v)) + '</span></span></div>';
    if (done()) {
      const ans = '<span class="rqx">' + supH(v) + ' = </span>' + stat(st.L.k === 's' && st.L.v === v ? st.R : st.L);   // drawn as on paper: a fraction stacked
      const f = fewest(R.eq, R.letters), more = f && st.moves > f;
      return '<div class="rqmsg ok" role="status">' + OK + '<span><b class="rqans">' + ans + '</b>' + (more ? '<span class="rqfew">' + st.moves + ' steps. Can you do it in ' + f + '?</span>' : '') + '</span></div>';
    }
    const two = R.msg.split('\n'), again = st.replay && R.msg ? '<button type="button" class="btn rqre" data-rq="replay" title="Watch again" aria-label="Watch again">' + PLAY + '<span>Watch again</span></button>' : '';
    return '<div class="rqmsg" role="status"><span>' + (two.length > 1 ? '<span class="rqsay">' + supH(two[0]) + '</span><span class="rqq">' + supH(two[1]) + '</span>' : supH(R.msg)) + '</span>' + again + '</div>';
  }
  const MODE = () => '<span class="seg rqmode" role="group" aria-label="Show"><button type="button" class="' + (R.letters ? '' : 'on') + '" data-rq-mode="n">Numbers</button><button type="button" class="' + (R.letters ? 'on' : '') + '" data-rq-mode="l">Letters</button></span>';
  let H = null;
  const TABS = () => '<span class="seg rqtabs" role="tablist"><button type="button" role="tab" class="' + (R.tab === 'explore' ? 'on' : '') + '" data-rq-tab="explore">Explore</button><button type="button" role="tab" class="' + (R.tab === 'learn' ? 'on' : '') + '" data-rq-tab="learn">Practise</button></span>';
  function learnHead() {
    const e = EQ(R.eq);
    return '<div class="rqtop">' + TABS() + '</div><div class="rqpick rqgoals" role="group" aria-label="Question">' + GOALS.map((g, i) => { const d = goalDone(g.id); return '<button type="button" class="rqg' + (R.eq === g.id ? ' on' : '') + (d ? ' done' : '') + '" data-rq-goal="' + i + '" aria-label="Question ' + (i + 1) + (d ? ', done' : '') + '">' + (d ? OK : '') + '<span>' + (i + 1) + '</span></button>'; }).join('') +
      '<h3 class="rqfind">Find ' + supH(e.unk) + '<span class="rqform">' + stat(e.L) + '<span>=</span>' + stat(e.R) + '</span></h3></div>';
  }
  /** a question that fits where the student is (John: "What is furthest from R?"); with a ring, the piece or button the shortest route uses next */
  const count = (e, v) => (e.k === 's' ? +(e.v === v) : e.k === 'n' ? 0 : kids(e, []).reduce((t, [c]) => t + count(c, v), 0));
  const under = (e, v) => (e.k === 'div' ? has(e.d, v) || under(e.n, v) : kids(e, []).some(([c]) => under(c, v)));
  function hintQ(st, v) {
    const r = st.hint === 2 ? RING : null;
    if (r && r.simp) return 'Can anything be simplified?';
    if (r) return 'Try moving the ringed piece.';
    if (simpStep(st)) return 'Can anything be simplified?';
    if (count(st.L, v) + count(st.R, v) > 1) return 'Could Undo take you back to a simpler line?';
    if (under(st.L, v) || under(st.R, v)) return 'How can you get ' + v + ' off the bottom of the fraction?';
    return 'What is furthest from ' + v + '?';
  }
  let RING = null;
  function ring() {   // Learn, still stuck: ring the piece the shortest route moves next
    const b = RING; if (!b) return;
    if (b.simp) { const s = document.querySelector('.rq [data-rq="simp"]'); if (s) s.classList.add('hint'); return; }
    const [sd, q, h] = b.first, t = [...document.querySelectorAll('.rq .rqin .rqt[data-side="' + sd + '"]')].find(x => x.dataset.path === P(q) && !!x.dataset.h === !!h);
    if (t) t.classList.add('hint');
  }
  function view(h) {
    H = h; if (!R.st) open(); requestAnimationFrame(() => { fit(); ring(); });
    const st = R.st, learn = R.tab === 'learn', solved = learn && done(), last = learn && R.g === GOALS.length - 1;
    RING = learn && st.hint >= 2 && !solved ? bestMove(st) : null;
    const again = '<button type="button" class="btn rqagain" data-rq="reset" title="Start again" aria-label="Start again">' + AGAIN + '<span>Start again</span></button>';
    const simpB = '<button type="button" class="btn main rqsimp" data-rq="simp"' + (simpStep(st) ? '' : ' disabled') + '>Simplify</button>';
    const right = again + (learn && solved && !last ? '<button type="button" class="btn main rqsimp" data-rq="next">Next</button>' : simpB);   // Simplify and Next share one place, so nothing slides under the pointer
    if (learn) return '<div class="rq learn">' + learnHead() + '<div class="rqs" data-check="equation">' + side(st, 'L') + '<span class="rqeq">=</span>' + side(st, 'R') + '</div>' + msgHTML() +
      '<div class="rqbar"><div class="rqtools"><button type="button" class="btn ico" data-rq="undo" title="Undo (' + mod + '+Z)" aria-label="Undo"' + (st.hist.length ? '' : ' disabled') + '>' + UNDO + '</button>' +
      '<button type="button" class="btn ico" data-rq="redo" title="Redo (' + mod + '+Shift+Z)" aria-label="Redo"' + (st.redo.length ? '' : ' disabled') + '>' + REDO + '</button>' +
      '<button type="button" class="btn ico" data-rq="swap" title="Swap sides" aria-label="Swap sides">' + SWAP + '</button></div><div class="rqnext">' + right + '</div></div>' + rowsHTML(st) + '</div>';
    const pick = '<div class="rqtop">' + TABS() + MODE() + '</div><div class="rqpick" role="group" aria-label="Equation">' + EQS.map(e => { const s = start(e.id, R.letters); return '<button type="button" class="rqp' + (R.eq === e.id ? ' on' : '') + '" data-rq-eq="' + e.id + '">' + stat(s.L) + '<span>=</span>' + stat(s.R) + '</button>'; }).join('') +
      '</div>';
    return '<div class="rq">' + pick + '<div class="rqs" data-check="equation">' + side(st, 'L') + '<span class="rqeq">=</span>' + side(st, 'R') + '</div>' + msgHTML() +
      '<div class="rqbar"><div class="rqtools"><button type="button" class="btn ico" data-rq="undo" title="Undo (' + mod + '+Z)" aria-label="Undo"' + (st.hist.length ? '' : ' disabled') + '>' + UNDO + '</button>' +
      '<button type="button" class="btn ico" data-rq="redo" title="Redo (' + mod + '+Shift+Z)" aria-label="Redo"' + (st.redo.length ? '' : ' disabled') + '>' + REDO + '</button>' +
      '<button type="button" class="btn ico" data-rq="swap" title="Swap sides" aria-label="Swap sides">' + SWAP + '</button></div>' +
      '<div class="rqnext">' + right + '</div></div>' + rowsHTML(st) + '</div>';
  }

  /** at rest: each side gets room in proportion to what it holds, and the equation is as big as fits (never under 16px); while a step shows nothing is resized */
  function fit() {
    const st = document.querySelector('.rq .rqs'); if (!st || st.classList.contains('pv')) return;
    const wk0 = document.querySelector('.rq .rqw'), keepL = R.keepLayout && R.lay ? R.keepLayout : false; R.keepLayout = false;
    if (keepL) {   // while simplifying, the equation keeps its size and the = stays where it was, unless the new piece no longer fits
      st.style.fontSize = R.lay.fs; st.style.gridTemplateColumns = R.lay.cols; st.classList.toggle('stack', R.lay.stack || innerWidth <= 760); st.querySelectorAll('.rqin').forEach(i => { i.style.transform = ''; });
      if (![...st.querySelectorAll('.rqside')].some(sd => sd.querySelector('.rqin').scrollWidth > sd.clientWidth - 2 * parseFloat(getComputedStyle(sd).paddingLeft) + 1 || sd.querySelector('.rqin').offsetHeight > sd.clientHeight - 14) || keepL === 'soft') {
        const scaleAll = () => { let lo = 1; st.querySelectorAll('.rqin').forEach(i => { i.style.transform = ''; const room = i.parentNode.clientWidth - 24, hr = i.parentNode.clientHeight - 14, k = Math.min(1, room / i.scrollWidth, hr / i.offsetHeight); lo = Math.min(lo, k); if (k < 1) i.style.transform = 'scale(' + k.toFixed(3) + ')'; }); return lo; };   // for the moment a piece cancels: drawn smaller, nothing else moves
        scaleAll();
        if (wk0) fitWork(wk0); return;
      }
    }
    st.style.fontSize = ''; st.style.gridTemplateColumns = ''; st.classList.remove('stack'); st.querySelectorAll('.rqin').forEach(i => { i.style.transform = ''; });
    let fs = parseFloat(getComputedStyle(st).fontSize);
    const ins = [...st.querySelectorAll('.rqin')], w = () => ins.map(i => i.scrollWidth);
    const room = () => st.clientWidth - st.querySelector('.rqeq').offsetWidth - 2 * parseFloat(getComputedStyle(st).columnGap) - 4 * 12;
    const share = () => { st.style.gridTemplateColumns = 'minmax(0,1fr) auto minmax(0,1fr)'; };   // the = always in the middle, so it never moves (on phones each side has a line of its own)
    const over = () => [...st.querySelectorAll('.rqside')].some(sd => sd.querySelector('.rqin').scrollWidth > sd.clientWidth - 2 * parseFloat(getComputedStyle(sd).paddingLeft) + 1 || sd.querySelector('.rqin').offsetHeight > sd.clientHeight - 14);   // too wide, or a fraction too tall
    const fs0 = fs; share();
    while ((over() || w()[0] + w()[1] > room()) && fs > 16) { fs = Math.max(16, fs - 1); st.style.fontSize = fs + 'px'; share(); }
    if (innerWidth <= 760) {   // a phone: a long equation goes on two lines, = at the start of the second, as on paper, so the tiles stay big enough to hold
      st.classList.add('stack'); st.style.gridTemplateColumns = ''; fs = fs0; st.style.fontSize = '';
      while (over() && fs > 16) { fs = Math.max(16, fs - 1); st.style.fontSize = fs + 'px'; }
    }
    ins.forEach(i => { i.style.transform = ''; const room = i.parentNode.clientWidth - 24, hr = i.parentNode.clientHeight - 14, k = Math.min(1, room / i.scrollWidth, hr / i.offsetHeight); if (k < 1) i.style.transform = 'scale(' + k.toFixed(3) + ')'; });   // a very messy side: drawn smaller rather than spill
    R.lay = { fs: st.style.fontSize, cols: st.style.gridTemplateColumns, stack: st.classList.contains('stack') };
    const wk = document.querySelector('.rq .rqw'); if (wk) fitWork(wk);
  }
  /** the working: as many whole lines as the window has room for (never a sliver of one), notes beside the lines or under them, never cut off */
  function fitWork(wk) {
    wk.style.fontSize = ''; wk.classList.remove('nb'); wk.querySelectorAll('.rql.tall').forEach(r => r.classList.remove('tall'));
    const phone = innerWidth <= 760, notesCut = () => [...wk.querySelectorAll('.rql .n')].some(n => n.scrollWidth > n.clientWidth + 1);
    let f = parseFloat(getComputedStyle(wk).fontSize);
    while ((wk.scrollWidth > wk.clientWidth + 1 || notesCut()) && f > 16) { f -= 1; wk.style.fontSize = f + 'px'; }
    if (wk.scrollWidth > wk.clientWidth + 1 || notesCut()) wk.classList.add('nb');   // still too wide: each note goes on its own line under its step
    const rows = [...wk.querySelectorAll('.rql')];
    for (let k = 0; k < rows.length && wk.scrollWidth > wk.clientWidth + 1; k++) {   // a line still too wide: = and the right side go on the next line, as on paper
      const w = r => [...r.children].slice(0, 3).reduce((t, c) => t + c.scrollWidth, 0), r = rows.filter(x => !x.classList.contains('tall')).sort((x, y) => w(y) - w(x))[0]; if (!r) break; r.classList.add('tall');
    }
    const lh = parseFloat(getComputedStyle(wk).lineHeight) || f * 1.5;
    if (!phone) { const top = wk.getBoundingClientRect().top + scrollY, box = wk.closest('.rqbox') || wk.parentNode, pad = box ? parseFloat(getComputedStyle(box).paddingBottom) : 20; wk.style.setProperty('--rows', Math.max(3, Math.min(9, Math.floor((innerHeight - top - pad - 24) / lh)))); }
    else wk.style.setProperty('--rows', 6);
    const vis = [...wk.querySelectorAll('.rql:not(.old) > span')].filter(x => x.offsetParent);   // the newest line of the route being followed in view, whole lines only
    const end = vis.length ? Math.max(...vis.map(x => x.offsetTop + x.offsetHeight)) : wk.scrollHeight;
    const tops = [...new Set([...wk.querySelectorAll('.rql > span')].filter(x => x.offsetParent).map(x => x.offsetTop))].sort((a, b) => a - b);
    wk.scrollTop = tops.find(t => end - t <= wk.clientHeight) || 0;
  }
  addEventListener('resize', () => requestAnimationFrame(fit));

  /* ---- the step, shown while it happens ---- */
  const parse = t => ({ side: t.dataset.side, q: t.dataset.path ? t.dataset.path.split('.').map(x => (/^\d+$/.test(x) ? +x : x)) : [], h: !!t.dataset.h });
  const inPart = (q, p) => p === q || (q === '' ? true : p.indexOf(q + '.') === 0);
  function labelOf(pl) { return pl.op === 'neg' ? '−1 ×' : pl.op === '√' ? '√' : pl.op === '²' ? '²' : pl.op + ' ' + txt(pl.part, pl.op === '÷' || pl.op === '×' ? 'den' : 'add'); }
  const pvText = (e, pl) => { const [a, m, z] = wroteParts(e, pl.op, pl.part); return (a ? '<span class="rqop">' + supH(a.trim()) + '</span>' : '') + '<span class="rqv">' + supH(m) + '</span>' + (z ? '<span class="rqop">' + supH(z.trim()) + '</span>' : ''); };
  function show(m) {
    const box = document.querySelector('.rq .rqs'); if (!box) return null;
    const pl = next(R.st, m.side, m.q, m.h).pl, o = m.side === 'L' ? 'R' : 'L', key = P(m.q);
    if (pl.no) { box.classList.add('pv', 'no'); const msg = document.querySelector('.rq .rqmsg'); msg.className = 'rqmsg no'; msg.innerHTML = '<span>' + supH(pl.no) + '</span>'; return pl; }
    for (const k of ['L', 'R']) { const pv = box.querySelector('.rqside[data-drop="' + k + '"] .rqpv'); pv.innerHTML = stat(apply(R.st[k], pl.op, pl.part)); markNew(pv, R.st[k], pl); }   // the step on both whole sides, the piece it adds filled in
    box.classList.add('pv');
    box.querySelectorAll('.rqpv').forEach(pv => {   // too long for its box: drawn smaller for the moment, never reflowed
      pv.style.transform = ''; const sd = pv.parentNode, room = sd.clientWidth - 20, wd = pv.offsetWidth, k = Math.min(1, room / wd, (sd.clientHeight - 6) / pv.firstChild.offsetHeight);
      if (k < 1) pv.style.transform = 'scale(' + k.toFixed(3) + ')';
    });
    const msg = document.querySelector('.rq .rqmsg'); msg.className = 'rqmsg'; msg.innerHTML = '<span>' + supH(say(pl)) + '</span>';
    return pl;
  }
  /** where a step adds its piece: under the line for ÷, at the end for ×, + and −, the √ or ² handle, the −1 in front */
  function newAt(e, pl) {
    switch (pl.op) { case '÷': return { q: ['d'] }; case '×': return { q: [1] }; case '√': case '²': return { q: [], h: 1 }; case 'neg': return { q: [0] };
      default: return { q: [e.k === 'add' ? e.a.length : 1] }; }
  }
  function markNew(root, e, pl) {
    const n = newAt(e, pl), k = P(n.q);
    root.querySelectorAll('[data-path]').forEach(t => { if (n.h ? t.dataset.path === k && t.dataset.h : inPart(k, t.dataset.path)) t.classList.add('nw'); });
    root.querySelectorAll('.rqo[data-of]').forEach(o => { if (!n.h && (o.dataset.of === k || inPart(k, o.dataset.of))) o.classList.add('nw'); });
  }
  function hide() {
    const box = document.querySelector('.rq .rqs'); if (!box) return;
    box.classList.remove('pv', 'no'); box.querySelectorAll('.rqpv').forEach(pv => { pv.innerHTML = ''; pv.style.transform = ''; });
    box.querySelectorAll('.rqside.over').forEach(s => s.classList.remove('over'));
    box.querySelectorAll('.cx,.calc').forEach(t => t.classList.remove('cx', 'calc'));   // a simplify that was stopped part-way
    const m = document.querySelector('.rq .rqmsg'); if (m) m.outerHTML = msgHTML();
  }

  /* ---- input: drag a tile (or a whole term by its sign or bracket) to the other side; a tap shows the step, then does it ---- */
  const rerender = () => { if (!H) return; const y = scrollY; H.render(); if (scrollY !== y) scrollTo(0, y); requestAnimationFrame(() => { if (scrollY !== y) scrollTo(0, y); }); };   // the page stays where it is after a step
  let busy = false, drag = null, dragged = false;
  function commit(m) { const ok = move(m.side, m.q, m.h) !== false; if (ok && own(m.side, R.st.last.pl)) R.keepLayout = 'soft'; rerender(); if (ok) requestAnimationFrame(afterMove); }   // a move that cancels keeps the equation's size and the = where they were
  const piece = (side, q) => [...document.querySelectorAll('.rq .rqin .rqt[data-side="' + side + '"]')].filter(t => (Array.isArray(q) ? inPart(P(q), t.dataset.path) : t.dataset.path === P(q.h) && (t.dataset.h || t.classList.contains('grip'))));   // {h: path}: only the √ or ² and its brackets
  let pend = null, finish = null;
  let nextAt = 0;
  const AUTO = 1800;   // how long the cancelling after a move takes to watch
  function own(side, pl) {   // the piece moved and the step that undoes it, side by side where it was: they cancel (John, 29 Dec: "intuitively obvious what's happening to that number")
    if (!pl.cancel) return null;
    const e = R.st[side], r = pl.op === 'neg' ? workAt(e, []) : cancelAt(e, []);
    if (!r) return null;
    return Object.assign(r, { at: [], which: side, whole: r.e, kind: 'cancel', auto: true, before: e });
  }
  function marks(r) {
    r.hit.forEach(q => piece(r.which, q).forEach(t => t.classList.add(r.kind === 'cancel' ? 'cx' : 'calc')));
    if (r.kind === 'work') document.querySelectorAll('.rq .rqside[data-drop="' + r.which + '"] .rqin .rqo').forEach(o => { if (r.hit.some(q => Array.isArray(q) && inPart(P(q), o.dataset.of) && o.dataset.of !== P(q))) o.classList.add('calc'); });   // the sign inside a sum being worked out goes with it
  }
  function markNewLive(nw) { for (const k of ['L', 'R']) { const n = nw[k], key = P(n.q); document.querySelectorAll('.rq .rqside[data-drop="' + k + '"] .rqin [data-path], .rq .rqside[data-drop="' + k + '"] .rqin .rqo[data-of]').forEach(t => { const pth = t.dataset.path !== undefined ? t.dataset.path : t.dataset.of; if (n.h ? t.dataset.path === key && t.dataset.h : inPart(key, pth)) t.classList.add('nw'); }); } }
  function rescale() { document.querySelectorAll('.rq .rqs .rqin').forEach(i => { i.style.transform = ''; const room = i.parentNode.clientWidth - 24, hr = i.parentNode.clientHeight - 14, k = Math.min(1, room / i.scrollWidth, hr / i.offsetHeight); if (k < 1) i.style.transform = 'scale(' + k.toFixed(3) + ')'; }); }
  function afterMove() {
    const st = R.st, lm = st.last; if (!lm) return;
    markNewLive(lm.nw);
    const r = own(lm.side, lm.pl);
    if (!r) { setTimeout(() => document.querySelectorAll('.rq .nw').forEach(t => t.classList.remove('nw')), AUTO); return; }
    marks(r); rescale();
    const msg = document.querySelector('.rq .rqmsg'); if (msg) { msg.className = 'rqmsg'; msg.innerHTML = '<span><span class="rqsay">' + supH(say(lm.pl)) + '</span><span class="rqq">' + supH(r.say) + '</span></span>'; }
    pend = r; finish = simpEnd; busy = setTimeout(simpEnd, AUTO);
  }
  function replay() {   // Watch again: the side as it was just after the move, the cancelling, then back
    const st = R.st, rp = st.replay; if (!rp || busy) return;
    const after = st[rp.which], lay = R.lay && Object.assign({}, R.lay); st[rp.which] = rp.before; R.keepLayout = 'soft'; rerender();
    markNewLive(st.last.nw); marks(rp);
    const back = () => { finish = null; clearTimeout(busy); busy = false; st[rp.which] = after; R.lay = lay; R.keepLayout = true; rerender(); };   // back exactly as it was before Watch again
    finish = back; busy = setTimeout(back, AUTO);
  }
  function simpEnd() { nextAt = Date.now() + 1000; const r = pend; pend = null; finish = null; clearTimeout(busy); busy = false; R.keepLayout = true; simplify(r, r.auto); if (r.auto) R.st.replay = r; rerender(); requestAnimationFrame(() => { const nw = piece(r.which, r.at); nw.forEach(t => t.classList.add('fresh')); setTimeout(() => nw.forEach(t => t.classList.remove('fresh')), 900); }); }
  function simpGo() {
    if (busy && pend) { simpEnd(); return; }
    if (busy) return;
    const r = simpStep(R.st); if (!r) return;
    marks(r);
    const msg = document.querySelector('.rq .rqmsg'); if (msg) { msg.className = 'rqmsg'; msg.innerHTML = '<span>' + supH(r.say) + '</span>'; }
    pend = r; finish = simpEnd; busy = setTimeout(simpEnd, 2000);   // long enough to read the reason while the marks show
  }
  const partTiles = (m) => [...document.querySelectorAll('.rq .rqin .rqt[data-side="' + m.side + '"]')].filter(t => m.h ? t.dataset.path === P(m.q) && t.dataset.h : inPart(P(m.q), t.dataset.path) && !t.dataset.h || (!m.h && P(m.q) !== '' && t.dataset.path === P(m.q)));
  function tap(t) {
    if (busy) return;
    const m = parse(t); show(m); partTiles(m).forEach(x => x.classList.add('lift'));
    busy = setTimeout(() => { busy = false; commit(m); }, 900);
  }
  document.addEventListener('pointerdown', e => {
    if (busy && finish && e.target.closest('.rq .rqin .rqt')) { finish(); return; }
    const t = e.target.closest('.rq .rqin .rqt'); if (!t || e.button > 0 || busy) return;
    drag = { t, m: parse(t), x: e.clientX, y: e.clientY, on: false, ghost: null, id: e.pointerId, shown: false };
    try { t.setPointerCapture(e.pointerId); } catch (_) {}
    if (e.pointerType !== 'mouse') e.preventDefault();   // no focus scroll or page pan when a finger lands on a tile   // the drag keeps going even if the finger leaves the tile
  });
  document.addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return;
    if (!drag.on && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 6) {
      drag.on = true;
      const node = at(R.st[drag.m.side], drag.m.q), g = document.createElement('div');   // what moves is what you see move: the whole term for a sign or a bracket
      g.className = 'rqt rqghost'; const par = drag.m.q.length ? at(R.st[drag.m.side], drag.m.q.slice(0, -1)) : null, neg = par && par.k === 'add' && par.a[drag.m.q[drag.m.q.length - 1]].s < 0;
      g.innerHTML = drag.m.h ? (node.k === 'sq' ? '<sup>2</sup>' : '√') : supH((neg ? '−' : '') + txt(node, par && par.k === 'add' ? 'add' : 'top'));
      g.style.fontSize = getComputedStyle(document.querySelector('.rq .rqs')).fontSize; document.body.appendChild(g); drag.ghost = g;
      partTiles(drag.m).forEach(x => x.classList.add('lift'));
    }
    if (!drag.on) return;
    e.preventDefault();
    drag.ghost.style.left = e.clientX + 'px'; drag.ghost.style.top = e.clientY + 'px';
    const r = document.querySelector('.rq .rqside[data-drop="' + (drag.m.side === 'L' ? 'R' : 'L') + '"]').getBoundingClientRect();
    const there = e.clientX >= r.left - 12 && e.clientX <= r.right + 12 && e.clientY >= r.top - 40 && e.clientY <= r.bottom + 40;
    drag.ghost.classList.toggle('far', there);
    if (there && !drag.shown) { show(drag.m); drag.shown = true; document.querySelector('.rq .rqside[data-drop="' + (drag.m.side === 'L' ? 'R' : 'L') + '"]').classList.add('over'); }
    else if (!there && drag.shown) { hide(); drag.shown = false; }
  }, { passive: false });
  const endDrag = (e, cancel) => {
    if (!drag || (e && e.pointerId !== drag.id)) return;
    const d = drag; drag = null;
    if (!d.on) return;   // a tap: the click does it
    d.ghost.remove(); dragged = true; setTimeout(() => { dragged = false; }, 0);
    document.querySelectorAll('.rq .rqt.lift').forEach(x => x.classList.remove('lift'));
    if (!cancel && d.shown) { commit(d.m); return; }
    hide();
  };
  document.addEventListener('pointerup', e => endDrag(e, false));
  document.addEventListener('pointercancel', e => endDrag(e, true));
  document.addEventListener('touchmove', e => { if (drag && drag.on) e.preventDefault(); }, { passive: false });   // the page never scrolls under a drag
  document.addEventListener('click', e => {
    const q = e.target.closest('.rq'); if (!q) return;
    const t = e.target.closest('.rqin .rqt'); if (t) { if (!dragged) tap(t); return; }
    if (busy && pend && !pend.auto && e.target.closest('[data-rq="simp"]')) { simpGo(); return; }
    if (busy && finish) finish();   // a cancel or a replay that is showing is finished first, never left half done
    else if (busy) { clearTimeout(busy); busy = false; pend = null; hide(); }   // another control ends a tap's step without doing it
    const tb = e.target.closest('[data-rq-tab]'); if (tb) { setTab(tb.dataset.rqTab); rerender(); return; }
    const gl = e.target.closest('[data-rq-goal]'); if (gl) { goTo(+gl.dataset.rqGoal); rerender(); return; }
    const back = e.target.closest('[data-back]'); if (back) { goBack(+back.dataset.back); rerender(); return; }
    const p = e.target.closest('[data-rq-eq]'); if (p) { R.eq = p.dataset.rqEq; open(); rerender(); return; }
    const md = e.target.closest('[data-rq-mode]'); if (md) { const l = md.dataset.rqMode === 'l'; if (l !== R.letters) { R.letters = l; open(); rerender(); } return; }
    const b = e.target.closest('[data-rq]'); if (!b || b.disabled) return;
    const a = b.dataset.rq;
    if (a === 'next' && Date.now() < nextAt) return;   // Next has just taken Simplify's place: a quick extra press doesn't leave the answer unseen
    if (a === 'next') { goTo(Math.min(GOALS.length - 1, R.g + 1)); rerender(); return; }
    if (a === 'simp') { simpGo(); return; }
    if (a === 'replay') { replay(); return; }
    if (a === 'undo') undo(true); else if (a === 'redo') undo(false); else if (a === 'swap') swap(); else if (a === 'reset') reset();
    rerender();
  });
  document.addEventListener('keydown', e => {
    if (!document.querySelector('.rq') || !R.st || busy) return;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); undo(!e.shiftKey); rerender(); }
  });

  R.engine = { cancelAt, workAt, apply, setAt, simpStep, simp1, simpAll, simplify, nextS, hintQ, EQS, GOALS, bestMove, setTab, goTo, plan, move, next, fold, txt, tilesOf, start, fewest, isDone, fresh, undo, swap, goBack, reset, done, S, N, MUL, DIV, ADD, NEG, SQ, RT };
  R.view = view;
})();
