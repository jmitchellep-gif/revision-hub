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

  /* ---- tidying: fold numbers, cancel what undoes itself ---- */
  const tidyNum = v => Math.abs(v - Math.round(v * 1e4) / 1e4) < 1e-9;
  function fold(e) {
    switch (e.k) {
      case 'mul': {
        let a = []; e.a.map(fold).forEach(f => (f.k === 'mul' ? a.push(...f.a) : a.push(f)));
        if (a.some(f => f.k === 'n' && f.v === 0)) return N(0);
        const dv = a.findIndex(f => f.k === 'div');
        if (dv >= 0) { const q = a[dv], o = a.filter((_, k) => k !== dv); return fold(DIV(o.concat(q.n.k === 'n' && q.n.v === 1 ? [] : [q.n]).length > 1 ? MUL(...o, ...(q.n.k === 'n' && q.n.v === 1 ? [] : [q.n])) : o.concat(q.n.k === 'n' && q.n.v === 1 ? [] : [q.n])[0], q.d)); }   // (x ÷ d) × y = (x × y) ÷ d, so a factor that matches d cancels
        const nums = a.filter(f => f.k === 'n'), rest = a.filter(f => f.k !== 'n'), p = nums.reduce((x, f) => x * f.v, 1);
        a = (p === 1 && rest.length ? [] : nums.length > 1 && tidyNum(p) ? [N(p)] : nums).concat(rest);
        return a.length === 1 ? a[0] : MUL(...a);
      }
      case 'div': {
        {   // first cancel what is the same above and below, as written, before any numbers are worked out: (½ × 4 × v²) ÷ 4 is ½ × v²
          const raw = x => (x.k === 'mul' ? x.a.slice() : [x]), rn = raw(e.n), rd = raw(e.d); let hit = false;
          for (let i = rn.length - 1; i >= 0; i--) { if (rn[i].k === 'n' && rn[i].v === 1) continue; const j = rd.findIndex(f => same(f, rn[i])); if (j >= 0) { rn.splice(i, 1); rd.splice(j, 1); hit = true; } }
          if (hit) { const g = a => (!a.length ? N(1) : a.length === 1 ? a[0] : MUL(...a)); return fold(DIV(g(rn), g(rd))); }
        }
        let n = fold(e.n), d = fold(e.d);
        if (d.k === 'n' && d.v === 1) return n;
        if (n.k === 'n' && n.v === 0) return N(0);
        if (n.k === 'n' && d.k === 'n' && tidyNum(n.v / d.v)) return N(n.v / d.v);
        if (d.k === 'n' && d.v === 0.5) return fold(MUL(N(2), n));   // ÷ ½ is × 2
        if (same(n, d)) return N(1);
        const nf = n.k === 'mul' ? n.a.slice() : [n], df = d.k === 'mul' ? d.a.slice() : [d];   // the same factor above and below cancels
        for (let i = nf.length - 1; i >= 0; i--) { const j = df.findIndex(f => same(f, nf[i])); if (j >= 0) { nf.splice(i, 1); df.splice(j, 1); } }
        if (nf.length + df.length < (n.k === 'mul' ? n.a.length : 1) + (d.k === 'mul' ? d.a.length : 1)) {
          const nn = nf.length ? (nf.length === 1 ? nf[0] : MUL(...nf)) : N(1), dd = df.length ? (df.length === 1 ? df[0] : MUL(...df)) : N(1);
          return fold(DIV(nn, dd));
        }
        if (n.k === 'div') return fold(DIV(n.n, MUL(n.d, d)));
        if (d.k === 'div') return fold(DIV(MUL(n, d.d), d.n));
        if (n.k === 'n' && d.k === 'n' && tidyNum(n.v / d.v)) return N(n.v / d.v);
        return DIV(n, d);
      }
      case 'add': {
        let a = []; e.a.forEach(x => { const f = fold(x.e); if (f.k === 'add' && x.s > 0) a.push(...f.a); else a.push({ s: x.s, e: f }); });
        for (let i = a.length - 1; i >= 0; i--) { const j = a.findIndex((y, k) => k !== i && y.s === -a[i].s && same(y.e, a[i].e)); if (j >= 0) { a = a.filter((_, k) => k !== i && k !== j); i = a.length; } }
        const nums = a.filter(x => x.e.k === 'n'), rest = a.filter(x => x.e.k !== 'n'), sum = nums.reduce((t, x) => t + x.s * x.e.v, 0);
        if (nums.length > 1 || (nums.length === 1 && sum === 0)) a = (sum ? [{ s: sum < 0 ? -1 : 1, e: N(Math.abs(sum)) }] : []).concat(rest);
        a = a.filter(x => x.s > 0).concat(a.filter(x => x.s < 0));   // a side never starts with a minus while it has a plus term
        if (!a.length) return N(0);
        return a.length === 1 && a[0].s > 0 ? a[0].e : { k: 'add', a };
      }
      case 'sq': { const b = fold(e.e); if (b.k === 'rt') return b.e; if (b.k === 'n' && tidyNum(b.v * b.v)) return N(b.v * b.v); return SQ(b); }
      case 'rt': { const b = fold(e.e); if (b.k === 'sq') return b.e; if (b.k === 'n' && b.v >= 0 && tidyNum(Math.sqrt(b.v))) return N(Math.sqrt(b.v)); return RT(b); }   // the positive root only: a speed or a length
      default: return e;
    }
  }


  /* ---- a move: the tile at path q (h = the ² or √ handle) is carried to the other side ---- */
  const at = (e, p) => p.reduce((x, i) => (i === 'n' || i === 'd' || i === 'e' ? x[i] : x.k === 'add' ? x.a[i].e : x.a[i]), e);
  /** {op: '−'|'+'|'÷'|'×'|'√'|'²'|'neg', part, cancel (the step undoes how the part is joined to its side, so the two strike out)} */
  function plan(side, q, h) {
    const pl = plan0(side, q, h);
    if (pl.op === '√' && CUR && (val(side, CUR) < -1e-9)) return Object.assign(pl, { no: 'This side is less than zero, and a number less than zero has no square root.' });
    if (pl.op === '√' && CUR && (val(otherOf(side), CUR) < -1e-9)) return Object.assign(pl, { no: 'The other side is less than zero, and a number less than zero has no square root.' });
    if ((pl.op === '−' || pl.op === '+') && CUR && Math.abs(val(pl.part, CUR)) < 1e-9) return Object.assign(pl, { no: 'That is worth zero, so taking it away changes nothing.' });
    if (LONG(side, pl) || LONG(OTHER, pl)) return Object.assign(pl, { no: 'That would make the equation too long to show.' });
    if ((pl.op === '÷' || pl.op === '×') && ((fold(pl.part).k === 'n' && fold(pl.part).v === 0) || (CUR && Math.abs(val(pl.part, CUR)) < 1e-9))) return Object.assign(pl, { no: pl.op === '÷' ? 'That is worth zero, and you can’t divide by zero.' : 'Multiplying by zero loses the equation: 0 = 0.' });
    return pl;
  }
  let CUR = null, OTHER = null;
  const LONG = (e, pl) => e && txt(fold(apply(e, pl.op, pl.part)), 'top').replace(/ /g, '').length > (typeof innerWidth !== 'undefined' && innerWidth <= 760 ? 15 : 20);   // past this a side can't be drawn big enough to read   // the letters' true values, so a square root of a negative side is refused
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
      case '−': return ADD(e, NEG(part));
      case '+': return ADD(e, part);
      case '÷': return DIV(e, part);
      case '×': return MUL(e, part);
      case '√': return RT(e);
      case '²': return SQ(e);
      case 'neg': return e.k === 'add' ? { k: 'add', a: e.a.map(x => ({ s: -x.s, e: x.e })) } : ADD(NEG(e));
    }
  }
  /** a whole side written with the step on it, e.g. (I × R) ÷ R; as pieces so the step can be marked */
  function wroteParts(e, op, part) {
    const p = part && txt(part, op === '÷' || op === '×' ? 'den' : 'add');
    if (op === '√') return ['√', tok(e) ? txt(e) : '(' + txt(e, 'top') + ')', ''];
    if (op === '²') return ['', tok(e) ? txt(e) : '(' + txt(e, 'top') + ')', '²'];
    if (op === 'neg') return ['−1 × ', txt(e, 'mul'), ''];
    if (op === '÷' || op === '×') return ['', txt(e, 'mul'), ' ' + op + ' ' + p];
    return ['', txt(e, e.k === 'mul' || e.k === 'div' ? 'add' : 'top'), ' ' + op + ' ' + p];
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
  function next(st, side, q, h, id) {   // the state after a move, tidied
    if (id || R.eq) { const e = EQ(id || R.eq); CUR = Object.assign({ [e.unk]: e.ans }, e.val); }
    OTHER = st[side === 'L' ? 'R' : 'L'];
    const pl = plan(st[side], q, h), o = side === 'L' ? 'R' : 'L';
    if (pl.no) return { pl, L: st.L, R: st.R, o };
    return { pl, L: fold(apply(st.L, pl.op, pl.part)), R: fold(apply(st.R, pl.op, pl.part)), o };
  }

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
  const isDone = (st, v) => (st.L.k === 's' && st.L.v === v && !has(st.R, v)) || (st.R.k === 's' && st.R.v === v && !has(st.L, v));
  /** fewest moves from the start to the unknown on its own (searched once per equation; moves that make a side longer than 40 characters are not followed) */
  const best = {};
  function fewest(id, letters) {
    const k = id + (letters ? 'L' : 'N'); if (k in best) return best[k];
    const v = EQ(id).unk; let fr = [start(id, letters)]; const seen = new Set([txt(fr[0].L, 'top') + '=' + txt(fr[0].R, 'top')]);
    for (let d = 1; d <= 6; d++) {
      const nx = [];
      for (const st of fr) for (const side of ['L', 'R']) for (const [q, h] of tilesOf(st[side], [])) {
        const n = next(st, side, q, h, id), key = txt(n.L, 'top') + '=' + txt(n.R, 'top');
        if (seen.has(key) || key.length > 80) continue; seen.add(key);
        if (isDone(n, v)) return (best[k] = d);
        nx.push({ L: n.L, R: n.R });
      }
      fr = nx; if (fr.length > 4000) break;
    }
    return (best[k] = null);
  }

  /* ---- state ---- */
  const R = window.COSMOS_REARRANGE = { tab: 'explore', eq: 'vir', letters: false, st: null, msg: '', g: 0 };
  const rowOf = (L, Rr, note, kind, pre) => ({ l: txt(L, 'top'), r: txt(Rr, 'top'), note: note || '', kind, at: kind === 'tidy' ? { L, R: Rr } : null, pre });
  const kept = {};   // each equation, in numbers and in letters, keeps its own work while the page is open
  function open() { if (R.st) kept[R.st.id] = R.st; const lt = R.tab === 'learn' ? false : R.letters, id = R.eq + (lt ? 'L' : 'N'); if (kept[id]) { R.st = kept[id]; R.msg = ''; } else fresh(); }
  function fresh() {
    const lt = R.tab === 'learn' ? false : R.letters, s = start(R.eq, lt), e = EQ(R.eq);
    const rows = [rowOf(s.L, s.R, '', 'tidy')];
    if (e.unit) rows.unshift({ l: txt(e.L, 'top'), r: txt(e.R, 'top'), note: '', kind: 'formula' });   // Learn: the formula first, then the numbers in, as on paper
    R.st = { id: R.eq + (lt ? 'L' : 'N'), L: s.L, R: s.R, hist: [], redo: [], rows, old: [], moves: 0, hint: 0 }; R.msg = '';
  }
  const snap = st => ({ id: st.id, L: st.L, R: st.R, rows: st.rows.slice(), old: st.old.slice(), moves: st.moves, hint: st.hint });
  function keep() { const st = R.st; st.hist.push(snap(st)); st.redo = []; }
  function move(side, q, h) {
    const st = R.st, n = next(st, side, q, h), pl = n.pl;
    if (pl.no) { R.msg = pl.no; return false; }
    keep();
    const both = { L: wrote(st.L, pl.op, pl.part), R: wrote(st.R, pl.op, pl.part) };
    st.rows.push({ l: both.L, r: both.R, note: say(pl), kind: 'both' });
    st.L = n.L; st.R = n.R; st.moves++;
    st.rows.push(rowOf(st.L, st.R, '', 'tidy'));
    R.msg = say(pl);
    if (R.tab === 'learn') learnAfter();
  }
  /* Learn: help fades in only when it's needed. Two moves more than the shortest route: a question. Four more: the piece to move is ringed. */
  function bestMove(st) {
    const v = EQ(R.eq).unk, key = x => txt(x.L, 'top') + '=' + txt(x.R, 'top');
    let fr = [{ L: st.L, R: st.R, first: null }]; const seen = new Set([key(st)]);
    for (let d = 1; d <= 5; d++) {
      const nx = [];
      for (const x of fr) for (const side of ['L', 'R']) for (const [q, h] of tilesOf(x[side], [])) {
        const n = next(x, side, q, h, R.eq); if (n.pl.no) continue;
        const k = key(n); if (seen.has(k)) continue; seen.add(k);
        const first = x.first || [side, q, h];
        if (isDone(n, v)) return { first, d };
        nx.push({ L: n.L, R: n.R, first });
      }
      fr = nx; if (fr.length > 3000) break;
    }
    return null;
  }
  function learnAfter() {
    const st = R.st, e = EQ(R.eq);
    if (isDone(st, e.unk)) {
      const ans = txt(st.L.k === 's' ? st.R : st.L, 'top');
      st.rows.push({ l: e.unk, r: ans + ' ' + e.unit, note: '', kind: 'answer' });   // the answer with its unit, as the last line on paper
      st.hint = 0; saveGoal(); return;
    }
    const f0 = fewest(R.eq, false) || 3;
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
    R.msg = '';
  }
  function swap() { const st = R.st; keep(); [st.L, st.R] = [st.R, st.L]; st.rows.push(rowOf(st.L, st.R, 'Sides swapped', 'tidy')); R.msg = ''; }
  function goBack(i) {   // tap an earlier line: carry on from there; the route left behind stays, faint, to compare
    const st = R.st, row = st.rows[i]; if (!row || !row.at || i === st.rows.length - 1) return;
    keep(); st.old = st.rows.slice(i + 1); st.rows = st.rows.slice(0, i + 1); st.L = row.at.L; st.R = row.at.R;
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
  function tiles(e, side, path, ctx) {
    const b = (inner, p, cls, h) => '<button type="button" class="rqt' + (cls ? ' ' + cls : '') + '" data-side="' + side + '" data-path="' + P(p) + '"' + (h ? ' data-h="1"' : '') + '>' + inner + '</button>';
    const br = (h, c, p) => (c ? b('(', p, 'grip') + h + b(')', p, 'grip') : h);   // every bracket is a handle for what it holds
    const grip = (h, p) => b('(', p, 'grip') + h + b(')', p, 'grip');   // a bracket round a term is a handle for the whole term
    switch (e.k) {
      case 's': return b(supH(e.v), path);
      case 'n': return b(esc(numTxt(e.v)), path, 'num');
      case 'mul': {
        const inner = e.a.map((f, i) => (i ? '<span class="rqo" data-of="' + P(path.concat(i)) + '" data-of2="' + P(path.concat(i - 1)) + '">×</span>' : '') + tiles(f, side, path.concat(i), 'mul')).join('');
        return ctx === 'add' ? grip(inner, path) : br(inner, ctx === 'mul' || ctx === 'den' || ctx === 'sq' || ctx === 'num', path);
      }
      case 'div': { const inner = tiles(e.n, side, path.concat('n'), 'num') + '<span class="rqo" data-of="' + P(path.concat('d')) + '">÷</span>' + tiles(e.d, side, path.concat('d'), 'den'); return ctx === 'add' ? grip(inner, path) : br(inner, ctx && ctx !== 'top', path); }
      case 'add': return br(e.a.map((x, i) => (i || x.s < 0 ? b(x.s < 0 ? '−' : '+', path.concat(i), 'sign') : '') + tiles(x.e, side, path.concat(i), 'add')).join(''), ctx && ctx !== 'top', path);
      case 'sq': return (tok(e.e) && !(e.e.k === 'n' && e.e.v < 0) ? b(e.e.k === 's' ? supH(e.e.v) : esc(numTxt(e.e.v)), path, e.e.k === 'n' ? 'num base' : 'base') : b('(', path.concat('e'), 'grip') + tiles(e.e, side, path.concat('e'), 'top') + b(')', path.concat('e'), 'grip')) + b('2', path, 'pow', 1);
      case 'rt': return b('√', path, 'root', 1) + br(tiles(e.e, side, path.concat('e'), 'top'), !tok(e.e), path.concat('e'));
    }
  }

  function rowsHTML(st) {
    const row = (r, i, cls) => '<div class="rql' + (r.kind === 'both' ? ' both' : '') + (r.kind === 'answer' ? ' ans' : '') + (r.kind === 'formula' ? ' form' : '') + cls + '"' + (cls === '' && r.at && i < st.rows.length - 1 ? ' data-back="' + i + '" title="Go back to this line"' : '') + '><span class="l">' + supH(r.l) + '</span><span class="e">=</span><span class="r">' + supH(r.r) + '</span><span class="n">' + supH(r.note) + '</span></div>';
    return '<div class="rqw" data-check="working">' + st.rows.map((r, i) => row(r, i, i >= st.rows.length - 2 ? ' now' : '')).join('').replace(/ now"/, ' now"') +
      (st.old.length ? '<div class="rqcut"></div>' + st.old.map((r, i) => row(r, i, ' old')).join('') : '') + '</div>';
  }
  const side = (st, k) => '<div class="rqside" data-drop="' + k + '"><span class="rqin">' + tiles(st[k], k, [], 'top') + '</span><span class="rqpv" aria-hidden="true"></span></div>';
  const UNDO = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/></svg>';
  const REDO = UNDO.replace('<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>', '<path d="m15 14 5-5-5-5"/><path d="M20 9H9a5 5 0 0 0 0 10h3"/>');
  const SWAP = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4 3 8l4 4"/><path d="M3 8h14"/><path d="m17 20 4-4-4-4"/><path d="M21 16H7"/></svg>';
  const AGAIN = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>';
  const OK = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>';
  const mod = /Mac|iPhone|iPad/.test(navigator.platform) ? 'Cmd' : 'Ctrl';
  function msgHTML() {
    const st = R.st, e = EQ(R.eq), v = e.unk;
    if (R.tab === 'learn' && done()) {
      const ans = txt(st.L.k === 's' && st.L.v === v ? st.R : st.L, 'top'), f = fewest(R.eq, false), more = f && st.moves > f;
      return '<div class="rqmsg ok" role="status">' + OK + '<span><b>' + supH(v + ' = ' + ans + ' ' + e.unit) + '</b>' + (more ? '<span class="rqfew">' + st.moves + ' steps. Can you do it in ' + f + '?</span>' : '') + '</span></div>';
    }
    if (R.tab === 'learn' && st.hint && !R.msg.startsWith('That') && !/less than zero|worth zero/.test(R.msg)) return '<div class="rqmsg" role="status"><span>' + supH(st.hint === 1 ? 'What is furthest from ' + v + '?' : 'Try moving the ringed piece.') + '</span></div>';
    if (done()) {
      const ans = st.L.k === 's' && st.L.v === v ? txt(st.L, 'top') + ' = ' + txt(st.R, 'top') : txt(st.R, 'top') + ' = ' + txt(st.L, 'top');
      const f = fewest(R.eq, R.letters), more = f && st.moves > f;
      return '<div class="rqmsg ok" role="status">' + OK + '<span><b>' + supH(ans) + '</b>' + (more ? '<span class="rqfew">' + st.moves + ' steps. Can you do it in ' + f + '?</span>' : '') + '</span></div>';
    }
    return '<div class="rqmsg" role="status"><span>' + supH(R.msg) + '</span></div>';
  }
  const MODE = () => '<span class="seg rqmode" role="group" aria-label="Show"><button type="button" class="' + (R.letters ? '' : 'on') + '" data-rq-mode="n">Numbers</button><button type="button" class="' + (R.letters ? 'on' : '') + '" data-rq-mode="l">Letters</button></span>';
  let H = null;
  const TABS = () => '<span class="seg rqtabs" role="tablist"><button type="button" role="tab" class="' + (R.tab === 'explore' ? 'on' : '') + '" data-rq-tab="explore">Explore</button><button type="button" role="tab" class="' + (R.tab === 'learn' ? 'on' : '') + '" data-rq-tab="learn">Practise</button></span>';
  function learnHead() {
    const e = EQ(R.eq);
    return '<div class="rqtop">' + TABS() + '</div><div class="rqpick rqgoals" role="group" aria-label="Question">' + GOALS.map((g, i) => { const d = goalDone(g.id); return '<button type="button" class="rqg' + (R.eq === g.id ? ' on' : '') + (d ? ' done' : '') + '" data-rq-goal="' + i + '" aria-label="Question ' + (i + 1) + (d ? ', done' : '') + '">' + (d ? OK : '') + '<span>' + (i + 1) + '</span></button>'; }).join('') +
      '<h3 class="rqfind">Find ' + supH(e.unk) + '<span class="rqform">' + supH(txt(e.L, 'top') + ' = ' + txt(e.R, 'top')) + '</span></h3></div>';
  }
  function ring() {   // Learn, still stuck: ring the piece the shortest route moves next
    if (R.tab !== 'learn' || !R.st || R.st.hint < 2 || done()) return;
    const b = bestMove(R.st); if (!b) return;
    const [sd, q, h] = b.first, t = [...document.querySelectorAll('.rq .rqin .rqt[data-side="' + sd + '"]')].find(x => x.dataset.path === P(q) && !!x.dataset.h === !!h);
    if (t) t.classList.add('hint');
  }
  function view(h) {
    H = h; if (!R.st) open(); requestAnimationFrame(() => { fit(); ring(); });
    const st = R.st, learn = R.tab === 'learn', solved = learn && done(), last = learn && R.g === GOALS.length - 1;
    const right = learn ? (solved ? (last ? '<button type="button" class="btn rqagain" data-rq="reset" title="Start again" aria-label="Start again">' + AGAIN + '<span>Start again</span></button>' : '<button type="button" class="btn main" data-rq="next">Next</button>') : '<button type="button" class="btn rqagain" data-rq="reset" title="Start again" aria-label="Start again">' + AGAIN + '<span>Start again</span></button>') : null;
    if (learn) return '<div class="rq learn">' + learnHead() + '<div class="rqs" data-check="equation">' + side(st, 'L') + '<span class="rqeq">=</span>' + side(st, 'R') + '</div>' + msgHTML() +
      '<div class="rqbar"><div class="rqtools"><button type="button" class="btn ico" data-rq="undo" title="Undo (' + mod + '+Z)" aria-label="Undo"' + (st.hist.length ? '' : ' disabled') + '>' + UNDO + '</button>' +
      '<button type="button" class="btn ico" data-rq="redo" title="Redo (' + mod + '+Shift+Z)" aria-label="Redo"' + (st.redo.length ? '' : ' disabled') + '>' + REDO + '</button>' +
      '<button type="button" class="btn ico" data-rq="swap" title="Swap sides" aria-label="Swap sides">' + SWAP + '</button></div><div class="rqnext">' + right + '</div></div>' + rowsHTML(st) + '</div>';
    const pick = '<div class="rqtop">' + TABS() + MODE() + '</div><div class="rqpick" role="group" aria-label="Equation">' + EQS.map(e => { const s = start(e.id, R.letters); return '<button type="button" class="rqp' + (R.eq === e.id ? ' on' : '') + '" data-rq-eq="' + e.id + '">' + supH(txt(s.L, 'top') + ' = ' + txt(s.R, 'top')) + '</button>'; }).join('') +
      '</div>';
    return '<div class="rq">' + pick + '<div class="rqs" data-check="equation">' + side(st, 'L') + '<span class="rqeq">=</span>' + side(st, 'R') + '</div>' + msgHTML() +
      '<div class="rqbar"><div class="rqtools"><button type="button" class="btn ico" data-rq="undo" title="Undo (' + mod + '+Z)" aria-label="Undo"' + (st.hist.length ? '' : ' disabled') + '>' + UNDO + '</button>' +
      '<button type="button" class="btn ico" data-rq="redo" title="Redo (' + mod + '+Shift+Z)" aria-label="Redo"' + (st.redo.length ? '' : ' disabled') + '>' + REDO + '</button>' +
      '<button type="button" class="btn ico" data-rq="swap" title="Swap sides" aria-label="Swap sides">' + SWAP + '</button></div>' +
      '<div class="rqnext"><button type="button" class="btn rqagain" data-rq="reset" title="Start again" aria-label="Start again">' + AGAIN + '<span>Start again</span></button></div></div>' + rowsHTML(st) + '</div>';
  }

  /** at rest: each side gets room in proportion to what it holds, and the equation is as big as fits (never under 16px); while a step shows nothing is resized */
  function fit() {
    const st = document.querySelector('.rq .rqs'); if (!st || st.classList.contains('pv')) return;
    st.style.fontSize = ''; st.style.gridTemplateColumns = ''; st.classList.remove('stack'); st.querySelectorAll('.rqin').forEach(i => { i.style.transform = ''; });
    let fs = parseFloat(getComputedStyle(st).fontSize);
    const ins = [...st.querySelectorAll('.rqin')], w = () => ins.map(i => i.scrollWidth);
    const room = () => st.clientWidth - st.querySelector('.rqeq').offsetWidth - 2 * parseFloat(getComputedStyle(st).columnGap) - 4 * 12;
    const share = () => { const [a, b] = w(), t = a + b || 1, fa = Math.min(.65, Math.max(.35, a / t)); st.style.gridTemplateColumns = 'minmax(0,' + fa + 'fr) auto minmax(0,' + (1 - fa) + 'fr)'; };
    const over = () => [...st.querySelectorAll('.rqside')].some(sd => sd.querySelector('.rqin').scrollWidth > sd.clientWidth - 2 * parseFloat(getComputedStyle(sd).paddingLeft) + 1);
    const fs0 = fs; share();
    while ((over() || w()[0] + w()[1] > room()) && fs > 16) { fs = Math.max(16, fs - 1); st.style.fontSize = fs + 'px'; share(); }
    if (fs < 26 && innerWidth <= 760) {   // a phone: a long equation goes on two lines, = at the start of the second, as on paper, so the tiles stay big enough to hold
      st.classList.add('stack'); st.style.gridTemplateColumns = ''; fs = fs0; st.style.fontSize = '';
      while (over() && fs > 16) { fs = Math.max(16, fs - 1); st.style.fontSize = fs + 'px'; }
    }
    ins.forEach(i => { i.style.transform = ''; const room = i.parentNode.clientWidth - 24; if (i.scrollWidth > room) i.style.transform = 'scale(' + (room / i.scrollWidth).toFixed(3) + ')'; });   // a very messy side: drawn smaller rather than spill
    const wk = document.querySelector('.rq .rqw'); if (wk) { wk.style.fontSize = ''; let f = parseFloat(getComputedStyle(wk).fontSize); while (wk.scrollWidth > wk.clientWidth + 1 && f > 16) { f -= 1; wk.style.fontSize = f + 'px'; } const cur = wk.querySelectorAll('.rql.now .l'), lastRow = cur[cur.length - 1]; wk.scrollTop = lastRow ? lastRow.offsetTop + lastRow.offsetHeight - wk.clientHeight + 4 : wk.scrollHeight; }   // the newest line of the route being followed in view   // working lines never break: smaller, then scroll sideways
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
    box.querySelector('.rqside[data-drop="' + o + '"] .rqpv').innerHTML = pvText(R.st[o], pl);
    const mine = box.querySelector('.rqside[data-drop="' + m.side + '"] .rqpv');
    if (!pl.cancel) mine.innerHTML = pvText(R.st[m.side], pl);   // a messy step: written on the whole side, nothing cancels
    else {   // the step undoes how the part is joined on: the part and the step strike out together
      mine.innerHTML = box.querySelector('.rqside[data-drop="' + m.side + '"] .rqin').innerHTML;
      const g = el => el.classList.add('gone');
      const lab = '<span class="rqop gone">' + supH(labelOf(pl)) + '</span>';
      if (pl.op === '√') { mine.querySelectorAll('[data-h]').forEach(t => { if (t.dataset.path === key) g(t); }); mine.insertAdjacentHTML('afterbegin', lab); }
      else if (pl.op === '²') { mine.querySelectorAll('[data-h]').forEach(t => { if (t.dataset.path === key) g(t); }); mine.insertAdjacentHTML('beforeend', lab); }
      else if (pl.op === 'neg') { mine.querySelectorAll('.sign').forEach(g); mine.insertAdjacentHTML('afterbegin', '<span class="rqop gone">−1 ×</span><span class="rqb">(</span>'); mine.insertAdjacentHTML('beforeend', '<span class="rqb">)</span>'); }
      else {
        const k2 = pl.op === '×' && !pl.half ? 'd' : key;
        mine.querySelectorAll('[data-path]').forEach(t => { if (inPart(k2, t.dataset.path)) g(t); });
        mine.querySelectorAll('[data-of]').forEach(t => { if (t.dataset.of === k2 || (m.q[0] === 0 && t.dataset.of2 === k2 && t.dataset.of === '1')) g(t); });
        mine.insertAdjacentHTML('beforeend', lab);
      }
    }
    box.classList.add('pv');
    box.querySelectorAll('.rqpv').forEach(pv => {   // too long for its box: drawn smaller for the moment, never reflowed
      pv.style.transform = ''; const sd = pv.parentNode, room = sd.clientWidth - 20, wd = pv.offsetWidth;
      if (wd > room) pv.style.transform = 'scale(' + (room / wd).toFixed(3) + ')';
    });
    const msg = document.querySelector('.rq .rqmsg'); msg.className = 'rqmsg'; msg.innerHTML = '<span>' + supH(say(pl)) + '</span>';
    return pl;
  }
  function hide() {
    const box = document.querySelector('.rq .rqs'); if (!box) return;
    box.classList.remove('pv', 'no'); box.querySelectorAll('.rqpv').forEach(pv => { pv.innerHTML = ''; pv.style.transform = ''; });
    box.querySelectorAll('.rqside.over').forEach(s => s.classList.remove('over'));
    const m = document.querySelector('.rq .rqmsg'); if (m) m.outerHTML = msgHTML();
  }

  /* ---- input: drag a tile (or a whole term by its sign or bracket) to the other side; a tap shows the step, then does it ---- */
  const rerender = () => { if (!H) return; const y = scrollY; H.render(); if (scrollY !== y) scrollTo(0, y); requestAnimationFrame(() => { if (scrollY !== y) scrollTo(0, y); }); };   // the page stays where it is after a step
  let busy = false, drag = null, dragged = false;
  function commit(m) { move(m.side, m.q, m.h); rerender(); }
  const partTiles = (m) => [...document.querySelectorAll('.rq .rqin .rqt[data-side="' + m.side + '"]')].filter(t => m.h ? t.dataset.path === P(m.q) && t.dataset.h : inPart(P(m.q), t.dataset.path) && !t.dataset.h || (!m.h && P(m.q) !== '' && t.dataset.path === P(m.q)));
  function tap(t) {
    if (busy) return;
    const m = parse(t); show(m); partTiles(m).forEach(x => x.classList.add('lift'));
    busy = setTimeout(() => { busy = false; commit(m); }, 900);
  }
  document.addEventListener('pointerdown', e => {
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
    if (busy) { clearTimeout(busy); busy = false; hide(); }   // another control ends a tap's step without doing it
    const tb = e.target.closest('[data-rq-tab]'); if (tb) { setTab(tb.dataset.rqTab); rerender(); return; }
    const gl = e.target.closest('[data-rq-goal]'); if (gl) { goTo(+gl.dataset.rqGoal); rerender(); return; }
    const back = e.target.closest('[data-back]'); if (back) { goBack(+back.dataset.back); rerender(); return; }
    const p = e.target.closest('[data-rq-eq]'); if (p) { R.eq = p.dataset.rqEq; open(); rerender(); return; }
    const md = e.target.closest('[data-rq-mode]'); if (md) { const l = md.dataset.rqMode === 'l'; if (l !== R.letters) { R.letters = l; open(); rerender(); } return; }
    const b = e.target.closest('[data-rq]'); if (!b || b.disabled) return;
    const a = b.dataset.rq;
    if (a === 'next') { goTo(Math.min(GOALS.length - 1, R.g + 1)); rerender(); return; }
    if (a === 'undo') undo(true); else if (a === 'redo') undo(false); else if (a === 'swap') swap(); else if (a === 'reset') reset();
    rerender();
  });
  document.addEventListener('keydown', e => {
    if (!document.querySelector('.rq') || !R.st || busy) return;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); undo(!e.shiftKey); rerender(); }
  });

  R.engine = { EQS, GOALS, bestMove, setTab, goTo, plan, move, next, fold, txt, tilesOf, start, fewest, isDone, fresh, undo, swap, goBack, reset, done, S, N, MUL, DIV, ADD, NEG, SQ, RT };
  R.view = view;
})();
