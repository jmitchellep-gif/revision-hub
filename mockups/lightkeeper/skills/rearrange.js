/* Rearranging, hands-on (John, 29 Dec 2026): Explore = move any letter or number across the = and see the same step done to both sides;
   Make it the subject = reach a given form by your own moves; then Mixed practice and the Star check.
   An equation side is a tree: s symbol, n number, mul [factors], div {n, d}, add [{s: +1|-1, e}], sq {e} (squared), rt {e} (square root).
   Only the outermost layer of a side can move, as on paper; a move inside it snaps back with the reason (the misconceptions John listed). */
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
      case 'mul': t = e.a.map(f => txt(f, 'mul')).join(' × '); return ctx === 'mul' || ctx === 'den' || ctx === 'sq' || ctx === 'num' || ctx === 'add' ? '(' + t + ')' : t;   // u² + (2 × a × s), as the Star check writes it
      case 'div': t = txt(e.n, 'num') + ' ÷ ' + txt(e.d, 'den'); return ctx && ctx !== 'add' && ctx !== 'top' ? '(' + t + ')' : t;
      case 'add': t = e.a.map((x, i) => (i ? (x.s < 0 ? ' − ' : ' + ') : x.s < 0 ? '−' : '') + txt(x.e, 'add')).join(''); return ctx && ctx !== 'top' ? '(' + t + ')' : t;
      case 'sq': return txt(e.e, 'sq') + '²';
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
        const nums = a.filter(f => f.k === 'n'), rest = a.filter(f => f.k !== 'n'), p = nums.reduce((x, f) => x * f.v, 1);
        a = (p === 1 && rest.length ? [] : nums.length > 1 && tidyNum(p) ? [N(p)] : nums).concat(rest);
        return a.length === 1 ? a[0] : MUL(...a);
      }
      case 'div': {
        let n = fold(e.n), d = fold(e.d);
        if (d.k === 'n' && d.v === 1) return n;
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
      case 'rt': { const b = fold(e.e); if (b.k === 'sq') return b.e; if (b.k === 'n' && tidyNum(Math.sqrt(b.v))) return N(Math.sqrt(b.v)); return RT(b); }
      default: return e;
    }
  }

  /* ---- a move: the part of a side picked by its path, carried to the other side ---- */
  const at = (e, p) => p.reduce((x, i) => (i === 'n' || i === 'd' || i === 'e' ? x[i] : x.k === 'add' ? x.a[i].e : x.a[i]), e);
  /** what moving the tile at path from side would do: {part, op: '−'|'+'|'÷'|'×'|'√'|'²', left (what stays)} or {no: reason} */
  function plan(side, p) {
    const top = side;
    if (top.k === 'sq') return { part: null, op: '√', left: top.e, path: [] };
    if (top.k === 'rt') return { part: null, op: '²', left: top.e, path: [] };
    if (tok(top) || !p.length) return { no: txt(top, 'top') + ' is already on its own on this side.' };
    if (top.k === 'add') {
      const i = p[0], term = top.a[i], others = top.a.filter((_, k) => k !== i);
      if (!others.length) {   // a side that is one negative term, e.g. −2 × x: × −1 on both sides
        if (p.length > 1) return { no: 'First multiply both sides by −1, using the − sign.' };
        return { part: N(-1), op: 'neg', left: term.e, path: [i] };
      }
      if (p.length > 1 && !tok(term.e) && term.e.k !== 'sq') {   // a squared term moves whole; a letter inside a product waits for the rest of the side
        const o = others[0], first = o.s > 0 ? 'take away ' + txt(o.e, 'add') + ' from' : 'add ' + txt(o.e, 'add') + ' to';
        return { no: 'First ' + first + ' both sides, so ' + txt(term.e, 'add') + ' is on its own. Or move all of ' + txt(term.e, 'add') + ' by its bracket.' };
      }
      const rest = top.a.filter((_, k) => k !== i), left = rest.length === 1 && rest[0].s > 0 ? rest[0].e : { k: 'add', a: rest };
      return { part: term.e, op: term.s > 0 ? '−' : '+', left, path: [i] };
    }
    if (top.k === 'mul') {
      const i = p[0], f = top.a[i];
      if (p.length > 1 && !tok(f)) { const o = top.a.find((_, k) => k !== i); return { no: 'First divide both sides by ' + txt(o, 'den') + ', so ' + txt(f, 'mul') + ' is on its own.' }; }
      const rest = top.a.filter((_, k) => k !== i);
      return { part: f, op: '÷', left: rest.length === 1 ? rest[0] : MUL(...rest), path: [i] };
    }
    if (top.k === 'div') {
      if (p[0] === 'd') return { part: top.d, op: '×', left: top.n, path: ['d'] };
      return { no: txt(top.n, 'num') + ' is divided by ' + txt(top.d, 'den') + '. First multiply both sides by ' + txt(top.d, 'den') + '.' };
    }
    return { no: 'That can\'t move yet.' };
  }
  /** both sides with the step done to the whole of each, before tidying */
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
  const opTxt = (op, part) => op === '√' ? 'square root of' : op === '²' ? 'square' : op + ' ' + txt(part, op === '÷' || op === '×' ? 'den' : 'add');
  /** written out with the step on each whole side, e.g. (I × R) ÷ I */
  function wrote(e, op, part) {
    const w = txt(e, op === '÷' || op === '×' ? 'mul' : op === '−' || op === '+' ? 'top' : 'sq');
    if (op === '√') return '√' + (tok(e) ? w : '(' + txt(e, 'top') + ')');
    if (op === '²') return (tok(e) ? w : '(' + txt(e, 'top') + ')') + '²';
    if (op === 'neg') return '−1 × ' + txt(e, 'mul');
    return w + ' ' + op + ' ' + txt(part, op === '÷' || op === '×' ? 'den' : 'add');
  }
  const SAY = { '−': p => 'Take away ' + p + ' from both sides.', '+': p => 'Add ' + p + ' to both sides.', '÷': p => 'Divide both sides by ' + p + '.', '×': p => 'Multiply both sides by ' + p + '.',
    '√': () => 'Take the square root of both sides.', '²': () => 'Square both sides.', neg: () => 'Multiply both sides by −1.' };

  /* ---- the equations: from the 4PH1 and 4SD0 equation list, plus John's 24 = 12 + 2x ---- */
  const half = N(0.5), two = N(2);
  const EQS = [
    { id: 'vir', L: S('V'), R: MUL(S('I'), S('R')) },
    { id: 'pw', L: S('P'), R: DIV(S('W'), S('t')) },
    { id: 'rho', L: S('ρ'), R: DIV(S('m'), S('V')) },
    { id: 'fma', L: S('F'), R: MUL(S('m'), S('a')) },
    { id: 'wave', L: S('v'), R: MUL(S('f'), S('λ')) },
    { id: 'gpe', L: S('GPE'), R: MUL(S('m'), S('g'), S('h')) },
    { id: 'acc', L: S('a'), R: DIV(ADD(S('v'), NEG(S('u'))), S('t')) },
    { id: 'ke', L: S('KE'), R: MUL(half, S('m'), SQ(S('v'))) },
    { id: 'suvs', L: SQ(S('v')), R: ADD(SQ(S('u')), MUL(two, S('a'), S('s'))) },
    { id: 'john', L: N(24), R: ADD(N(12), MUL(N(2), S('x'))) }
  ];
  const EQ = id => EQS.find(e => e.id === id);
  // make-it-the-subject goals, easiest first; each names the slip it is there to meet
  const GOALS = [
    ['vir', 'I'], ['rho', 'm'], ['pw', 't'], ['rho', 'V'], ['john', 'x'], ['gpe', 'h'], ['acc', 'v'], ['ke', 'm'], ['ke', 'v'], ['suvs', 's'], ['suvs', 'u']
  ];
  const rnd = (L, R) => ({ L: JSON.parse(JSON.stringify(L)), R: JSON.parse(JSON.stringify(R)) });

  /* ---- state ---- */
  const R = window.COSMOS_REARRANGE = { tab: 'explore', eq: 'vir', g: 0, st: null, say: '', bad: '', pend: null };
  function fresh(id) { const e = EQ(id); R.st = Object.assign(rnd(e.L, e.R), { hist: [], redo: [] }); R.st.rows = [[txt(e.L, 'top'), txt(e.R, 'top'), '', 'tidy']]; R.say = ''; R.bad = ''; }
  function ensure() { if (!R.st) fresh(R.tab === 'goal' ? GOALS[R.g][0] : R.eq); }
  const subj = () => (R.tab === 'goal' ? GOALS[R.g][1] : null);
  const solved = () => { const v = subj(), st = R.st; return v && ((st.L.k === 's' && st.L.v === v && !has(st.R, v)) || (st.R.k === 's' && st.R.v === v && !has(st.L, v))); };

  function move(sideKey, path) {
    ensure();
    const st = R.st, from = st[sideKey], otherKey = sideKey === 'L' ? 'R' : 'L', pl = plan(from, path);
    if (pl.no) { R.bad = pl.no; R.say = ''; return false; }
    if (pl.op === '÷' && pl.part && pl.part.k === 'n' && pl.part.v === 0.5) { pl.op = '×'; pl.part = N(2); }   // ÷ ½ is written × 2
    const part = pl.part, both = { [sideKey]: wrote(from, pl.op, part), [otherKey]: wrote(st[otherKey], pl.op, part) };
    st.hist.push({ L: st.L, R: st.R, rows: st.rows.slice() }); st.redo = [];
    const newOther = fold(apply(st[otherKey], pl.op, part)), newFrom = fold(pl.left);
    st.rows.push([both.L, both.R, SAY[pl.op](part ? txt(part, 'top') : ''), 'both', pl.op === '√' && newFrom.k === 's' && /^[uv]$/.test(newFrom.v) ? 'root' : '']);
    st[sideKey] = newFrom; st[otherKey] = newOther;
    st.rows.push([txt(st.L, 'top'), txt(st.R, 'top'), '', 'tidy']);
    R.bad = ''; R.say = SAY[pl.op](part ? txt(part, 'top') : '');
    if (R.tab === 'goal' && solved()) saveGoal();
    return true;
  }
  function undo(back) {
    const st = R.st; if (!st) return;
    if (back && st.hist.length) { st.redo.push({ L: st.L, R: st.R, rows: st.rows.slice() }); Object.assign(st, st.hist.pop()); }
    else if (!back && st.redo.length) { st.hist.push({ L: st.L, R: st.R, rows: st.rows.slice() }); Object.assign(st, st.redo.pop()); }
    R.bad = ''; R.say = '';
  }
  function swap() { const st = R.st; st.hist.push({ L: st.L, R: st.R, rows: st.rows.slice() }); st.redo = []; [st.L, st.R] = [st.R, st.L]; st.rows.push([txt(st.L, 'top'), txt(st.R, 'top'), 'Sides swapped', 'tidy']); R.bad = ''; R.say = ''; }

  /* ---- saving: goals reached, by day (lesson-K3 in lk-skills progress, through the page's own helpers) ---- */
  let H = null;   // helpers from skills.js: esc, sup, prog, setProg, key, today, recordLearned, star, render
  function saveGoal() {
    if (!H) return;
    H.setProg(H.key, p => { p.goals = Object.assign(p.goals || {}, { [GOALS[R.g].join('-')]: H.today() }); return p; });
    const got = H.prog(H.key).goals || {};
    if (GOALS.every(g => got[g.join('-')])) H.recordLearned();
  }

  /* ---- drawing ---- */
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const supH = s => esc(s).replace(/²/g, '<sup>2</sup>').replace(/\bI\b/g, '<span class="ii">I</span>');   // a capital I with serifs, so it is never read as 1 or l
  /** a side as tiles: every letter and number is a button carrying its path; a term's sign, and a product's brackets inside a sum, carry the whole term */
  function tiles(e, side, path, ctx) {
    const P = p => p.join('.');
    const b = (inner, p, cls) => '<button type="button" class="rqt' + (cls ? ' ' + cls : '') + '" data-side="' + side + '" data-path="' + P(p) + '">' + inner + '</button>';
    const br = (h, c, p) => (c ? '<span class="rqb" data-of="' + P(p) + '">(</span>' + h + '<span class="rqb" data-of="' + P(p) + '">)</span>' : h);
    switch (e.k) {
      case 's': return b(supH(e.v), path);
      case 'n': return b(esc(numTxt(e.v)), path, 'num');
      case 'mul': {
        const inner = e.a.map((f, i) => (i ? '<span class="rqo" data-of="' + P(path.concat(i)) + '" data-of2="' + P(path.concat(i - 1)) + '">×</span>' : '') + tiles(f, side, path.concat(i), 'mul')).join('');
        if (ctx === 'add') return b('(', path, 'grip') + inner + b(')', path, 'grip');   // the brackets are a handle for the whole product
        return br(inner, ctx === 'mul' || ctx === 'den' || ctx === 'sq' || ctx === 'num', path);
      }
      case 'div': return br(tiles(e.n, side, path.concat('n'), 'num') + '<span class="rqo" data-of="' + P(path.concat('d')) + '">÷</span>' + tiles(e.d, side, path.concat('d'), 'den'), ctx && ctx !== 'add' && ctx !== 'top', path);
      case 'add': return br(e.a.map((x, i) => (i || x.s < 0 ? b(x.s < 0 ? '−' : '+', path.concat(i), 'sign') : '') + tiles(x.e, side, path.concat(i), 'add')).join(''), ctx && ctx !== 'top', path);
      case 'sq': return tok(e.e) ? b(supH(txt(e.e)) + '<sup>2</sup>', path) : br(tiles(e.e, side, path.concat('e'), 'sq'), true, path) + b('<sup>2</sup>', path, 'pow');   // v² is one tile
      case 'rt': return b('√', path, 'root') + br(tiles(e.e, side, path.concat('e'), 'top'), !tok(e.e), path.concat('e'));
    }
  }
  function rowsHTML(rows) {
    return '<div class="rqw" data-check="working">' + rows.map((r, i) => '<div class="rql' + (r[3] === 'both' ? ' both' : '') + (i >= rows.length - 2 ? ' now' : '') + '"><span class="l">' + supH(r[0]) + '</span><span class="e">=</span><span class="r">' + supH(r[1]) + '</span><span class="n">' + supH(r[2] || '') + (r[4] === 'root' ? ' A speed is the positive root.' : '') + '</span></div>').join('') + '</div>';
  }
  const stageHTML = st => '<div class="rqside" data-drop="L">' + tiles(st.L, 'L', [], 'top') + '</div><span class="rqeq">=</span><div class="rqside" data-drop="R">' + tiles(st.R, 'R', [], 'top') + '</div>';
  const UNDO = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/></svg>';
  const REDO = UNDO.replace('<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>', '<path d="m15 14 5-5-5-5"/><path d="M20 9H9a5 5 0 0 0 0 10h3"/>');
  const SWAP = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4 3 8l4 4"/><path d="M3 8h14"/><path d="m17 20 4-4-4-4"/><path d="M21 16H7"/></svg>';
  const mod = /Mac|iPhone|iPad/.test(navigator.platform) ? 'Cmd' : 'Ctrl';
  function tools(st) {
    return '<div class="rqtools"><button type="button" class="btn ico" data-rq="undo" title="Undo (' + mod + '+Z)" aria-label="Undo"' + (st.hist.length ? '' : ' disabled') + '>' + UNDO + '</button>' +
      '<button type="button" class="btn ico" data-rq="redo" title="Redo (' + mod + '+Shift+Z)" aria-label="Redo"' + (st.redo.length ? '' : ' disabled') + '>' + REDO + '</button>' +
      '<button type="button" class="btn ico" data-rq="swap" title="Swap sides" aria-label="Swap sides">' + SWAP + '</button></div>';
  }
  // Explore first (coordinator, 29 Dec): one simple and one harder equation for John to try; the rest follow once the dragging feels right
  const EXPLORE = ['vir', 'suvs'];
  function view(h) {
    H = h; if (R.tab !== 'explore') { R.tab = 'explore'; R.st = null; } if (EXPLORE.indexOf(R.eq) < 0) { R.eq = EXPLORE[0]; R.st = null; } ensure(); setTimeout(fit, 0);
    const st = R.st;
    const pick = '<div class="rqpick" role="group" aria-label="Equation">' + EXPLORE.map(id => { const e = EQ(id); return '<button type="button" class="rqp' + (R.eq === id ? ' on' : '') + '" data-rq-eq="' + id + '">' + supH(txt(e.L, 'top') + ' = ' + txt(e.R, 'top')) + '</button>'; }).join('') + '</div>';
    const msg = R.bad ? '<div class="rqmsg no" role="status"><span>' + supH(R.bad) + '</span></div>' : '<div class="rqmsg" role="status"><span>' + supH(R.say) + '</span></div>';
    return '<div class="rq">' + pick + '<div class="rqs" data-check="equation">' + stageHTML(st) + '</div>' + msg +
      '<div class="rqbar">' + tools(st) + '<div class="rqnext"><button type="button" class="btn" data-rq="reset">' + UNDO + 'Start again</button></div></div>' + rowsHTML(st.rows) + '</div>';
  }

  /* ---- the step shown while it happens: the moved part and its opposite fade out on its own side, the opposite step lands on the other side ---- */
  const pathOf = t => (t.dataset.path ? t.dataset.path.split('.').map(x => (/^\d+$/.test(x) ? +x : x)) : []);
  function opLabel(pl) {
    if (pl.op === 'neg') return '−1 ×';
    if (pl.op === '√') return '√';
    if (pl.op === '²') return '²';
    if (pl.op === '÷' && pl.part.k === 'n' && pl.part.v === 0.5) return '× 2';
    return pl.op + ' ' + txt(pl.part, pl.op === '÷' || pl.op === '×' ? 'den' : 'add');
  }
  function showStep(sideKey, path) {
    const box = document.querySelector('.rq .rqs'); if (!box) return null;
    const pl = plan(R.st[sideKey], path);
    if (pl.no) return pl;
    const lab = '<span class="rqop">' + supH(opLabel(pl)) + '</span>', o = sideKey === 'L' ? 'R' : 'L';
    const wrapOther = e => (pl.op === '÷' || pl.op === '×' ? txt(e, 'mul') : pl.op === 'neg' ? txt(e, 'mul') : pl.op === '√' || pl.op === '²' ? (tok(e) ? txt(e) : '(' + txt(e, 'top') + ')') : txt(e, 'top'));
    const before = pl.op === '√' || pl.op === 'neg', after = pl.op !== 'neg' && pl.op !== '√';
    const other = (before ? lab : '') + '<span class="rqv">' + supH(wrapOther(R.st[o])) + '</span>' + (after ? lab : '');
    const mine = box.querySelector('.rqside[data-drop="' + sideKey + '"]');
    box.querySelector('.rqside[data-drop="' + o + '"]').innerHTML = other;
    const key = path.length ? pl.path.join('.') : '';
    if (pl.op === '÷' || pl.op === '−' || pl.op === '+') {   // the part and its opposite cancel on this side
      mine.querySelectorAll('[data-path]').forEach(t => { const q = t.dataset.path; if (q === key || q.indexOf(key + '.') === 0) t.classList.add('gone'); });
      mine.querySelectorAll('[data-of]').forEach(t => { if (t.dataset.of === key || (pl.path[0] === 0 && t.dataset.of2 === key && t.dataset.of === '1')) t.classList.add('gone'); });
      mine.insertAdjacentHTML('beforeend', lab.replace('rqop', 'rqop gone'));
    } else if (pl.op === '×') {   // ÷ d then × d cancel
      mine.querySelectorAll('[data-path]').forEach(t => { const q = t.dataset.path; if (q === 'd' || q.indexOf('d.') === 0) t.classList.add('gone'); });
      mine.querySelectorAll('[data-of="d"]').forEach(t => t.classList.add('gone'));
      mine.insertAdjacentHTML('beforeend', lab.replace('rqop', 'rqop gone'));
    } else if (pl.op === '√') mine.insertAdjacentHTML('afterbegin', lab.replace('rqop', 'rqop gone'));   // √ of a square
    else if (pl.op === '²') mine.insertAdjacentHTML('beforeend', lab.replace('rqop', 'rqop gone'));
    else if (pl.op === 'neg') {   // −1 × (−…): the two minus signs cancel
      mine.querySelectorAll('[data-path="' + key + '"].sign').forEach(t => t.classList.add('gone'));
      mine.insertAdjacentHTML('afterbegin', '<span class="rqop gone">−1 ×</span><span class="rqb gone">(</span>'); mine.insertAdjacentHTML('beforeend', '<span class="rqb gone">)</span>');
    }
    box.classList.add('step');
    document.querySelector('.rq .rqmsg').className = 'rqmsg'; document.querySelector('.rq .rqmsg').innerHTML = '<span>' + supH(SAY[pl.op === '÷' && pl.part && pl.part.k === 'n' && pl.part.v === 0.5 ? '×' : pl.op](pl.part ? txt(pl.op === '÷' && pl.part.k === 'n' && pl.part.v === 0.5 ? N(2) : pl.part, 'top') : '')) + '</span>';
    fit();
    return pl;
  }
  function hideStep(html) { const box = document.querySelector('.rq .rqs'); if (box && box.classList.contains('step')) { box.innerHTML = html; box.classList.remove('step'); const m = document.querySelector('.rq .rqmsg'); if (m) { m.className = 'rqmsg' + (R.bad ? ' no' : ''); m.innerHTML = '<span>' + supH(R.bad || R.say) + '</span>'; } fit(); } }
  function showNo(pl) { const m = document.querySelector('.rq .rqmsg'); if (m) { m.className = 'rqmsg no'; m.innerHTML = '<span>' + supH(pl.no) + '</span>'; } }

  /** the equation never breaks: a side too wide for its box makes the whole equation smaller, never below 18px */
  function fit() {
    const st = document.querySelector('.rq .rqs'); if (!st) return;
    st.style.fontSize = '';
    let fs = parseFloat(getComputedStyle(st).fontSize);
    const wide = sd => { const k = sd.children; if (!k.length) return 0; const cs = getComputedStyle(sd); return k[k.length - 1].getBoundingClientRect().right - k[0].getBoundingClientRect().left - (sd.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)); };
    const over = () => st.scrollWidth > st.clientWidth + 1 || [...st.querySelectorAll('.rqside')].some(sd => wide(sd) > 1);
    const floor = st.classList.contains("step") && innerWidth <= 760 ? 12 : 16;   // a step written out on a phone may go a little smaller for a moment
    while (over() && fs > floor) { fs -= 1; st.style.fontSize = fs + "px"; }
    const w = document.querySelector('.rq .rqw'); if (w) { w.style.fontSize = ''; let f = parseFloat(getComputedStyle(w).fontSize); while (w.scrollWidth > w.clientWidth + 1 && f > 13) { f -= 1; w.style.fontSize = f + 'px'; } w.scrollTop = w.scrollHeight; }   // working rows never break; the newest step in view
  }
  addEventListener('resize', fit);

  /* ---- input: drag a tile to the other side and the step shows as you go; let go there and it happens; a tap shows the step, then does it ---- */
  const rerender = () => H && H.render();
  let busy = false;
  function commit(side, path) {
    move(side, path); rerender();
    const f = document.querySelector('.rq .rqside[data-drop="' + (side === 'L' ? 'R' : 'L') + '"] .rqt'); if (f && !R.bad) f.focus({ preventScroll: true });
  }
  function tap(t) {
    if (busy) return;
    const side = t.dataset.side, path = pathOf(t), keep = document.querySelector('.rq .rqs').innerHTML, pl = showStep(side, path);
    if (!pl) return;
    if (pl.no) { R.bad = pl.no; R.say = ''; showNo(pl); t.classList.add('stuck'); return; }
    busy = true; setTimeout(() => { busy = false; commit(side, path); }, 900);
  }
  let drag = null;
  document.addEventListener('pointerdown', e => {
    const t = e.target.closest('.rq .rqt'); if (!t || e.button > 0 || busy) return;
    drag = { t, side: t.dataset.side, path: pathOf(t), x: e.clientX, y: e.clientY, on: false, ghost: null, id: e.pointerId, keep: null, shown: false, pl: null };
  });
  document.addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return;
    if (!drag.on && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 6) {
      drag.on = true; drag.ghost = drag.t.cloneNode(true); drag.ghost.classList.add('rqghost'); document.body.appendChild(drag.ghost);
      drag.ghost.style.fontSize = getComputedStyle(document.querySelector('.rq .rqs')).fontSize;
      drag.keep = document.querySelector('.rq .rqs').innerHTML; drag.t.classList.add('lift');
      drag.pl = plan(R.st[drag.side], drag.path); if (drag.pl.no) { drag.t.classList.add('stuck'); showNo(drag.pl); }
    }
    if (!drag.on) return;
    drag.ghost.style.left = e.clientX + 'px'; drag.ghost.style.top = e.clientY + 'px';
    if (drag.pl.no) return;
    const over = document.elementFromPoint(e.clientX, e.clientY), zone = over && over.closest('.rq [data-drop]'), there = !!zone && zone.dataset.drop !== drag.side;
    if (there && !drag.shown) { showStep(drag.side, drag.path); drag.shown = true; document.querySelector('.rq .rqside[data-drop="' + (drag.side === 'L' ? 'R' : 'L') + '"]').classList.add('over'); }
    else if (!there && drag.shown) { hideStep(drag.keep); drag.shown = false; const t2 = document.querySelector('.rq .rqt[data-side="' + drag.side + '"][data-path="' + drag.path.join('.') + '"]'); if (t2) { t2.classList.add('lift'); drag.t = t2; } }
  });
  const endDrag = (e, cancel) => {
    if (!drag || (e && e.pointerId !== drag.id)) return;
    const d = drag; drag = null;
    if (!d.on) return;   // a tap: the click handler does it
    d.ghost.remove(); document.querySelectorAll('.rq .rqt.lift').forEach(x => x.classList.remove('lift', 'stuck'));
    d.t.dataset.dragged = '1'; setTimeout(() => { delete d.t.dataset.dragged; }, 0); window.__rqDragged = Date.now();
    if (d.pl.no) { R.bad = d.pl.no; R.say = ''; return; }
    if (!cancel && d.shown) { commit(d.side, d.path); return; }
    hideStep(d.keep);
  };
  document.addEventListener('pointerup', e => endDrag(e, false));
  document.addEventListener('pointercancel', e => endDrag(e, true));
  document.addEventListener('click', e => {
    const q = e.target.closest('.rq'); if (!q) return;
    const t = e.target.closest('.rqt'); if (t) { if (!t.dataset.dragged && !(window.__rqDragged && Date.now() - window.__rqDragged < 400)) tap(t); return; }
    if (busy) return;
    const p = e.target.closest('[data-rq-eq]'); if (p) { R.eq = p.dataset.rqEq; fresh(R.eq); rerender(); return; }
    const b = e.target.closest('[data-rq]'); if (!b || b.disabled) return;
    const a = b.dataset.rq;
    if (a === 'undo') undo(true); else if (a === 'redo') undo(false); else if (a === 'swap') swap();
    else if (a === 'reset') fresh(R.eq);
    rerender();
  });
  document.addEventListener('keydown', e => {
    if (!document.querySelector('.rq') || !R.st || busy) return;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); undo(!e.shiftKey); rerender(); }
  });

  R.engine = { EQS, GOALS, plan, move, fold, txt, fresh, solved, undo, swap, state: () => R.st, S, N, MUL, DIV, ADD, NEG, SQ, RT };
  R.view = view;
})();
