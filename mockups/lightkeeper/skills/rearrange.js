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
      case 'mul': t = e.a.map(f => txt(f, 'mul')).join(' × '); return ctx === 'mul' || ctx === 'den' || ctx === 'sq' || ctx === 'num' ? '(' + t + ')' : t;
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
      const i = p[0], term = top.a[i];
      if (p.length > 1 && !tok(term.e) && term.e.k !== 'sq') {   // a squared term moves whole; a letter inside a product waits for the rest of the side
        const others = top.a.filter((_, k) => k !== i).map(x => (x.s < 0 ? '− ' : '+ ') + txt(x.e, 'add')).join(' and ');
        return { no: txt(at(top, p), 'top') + ' is inside ' + txt(term.e, 'top') + ', which has ' + others.replace(/^\+ /, '') + ' added to it. Move ' + others + ' across first.', hint: [i === 0 ? 1 : 0] };
      }
      const rest = top.a.filter((_, k) => k !== i), left = rest.length === 1 && rest[0].s > 0 ? rest[0].e : { k: 'add', a: rest };
      return { part: term.e, op: term.s > 0 ? '−' : '+', left, path: [i] };
    }
    if (top.k === 'mul') {
      const i = p[0], f = top.a[i];
      if (p.length > 1 && !tok(f)) return { no: txt(at(top, p), 'top') + ' is inside ' + txt(f, 'top') + '. Move the rest of this side across first, so ' + txt(f, 'top') + ' is on its own.' };
      const rest = top.a.filter((_, k) => k !== i);
      return { part: f, op: '÷', left: rest.length === 1 ? rest[0] : MUL(...rest), path: [i] };
    }
    if (top.k === 'div') {
      if (p[0] === 'd') return { part: top.d, op: '×', left: top.n, path: ['d'] };
      return { no: txt(top.n, 'num') + ' is divided by ' + txt(top.d, 'top') + '. Move ÷ ' + txt(top.d, 'den') + ' across first.' };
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
    }
  }
  const opTxt = (op, part) => op === '√' ? 'square root of' : op === '²' ? 'square' : op + ' ' + txt(part, op === '÷' || op === '×' ? 'den' : 'add');
  /** written out with the step on each whole side, e.g. (I × R) ÷ I */
  function wrote(e, op, part) {
    const w = txt(e, op === '÷' || op === '×' ? 'mul' : op === '−' || op === '+' ? 'top' : 'sq');
    if (op === '√') return '√' + (tok(e) ? w : '(' + txt(e, 'top') + ')');
    if (op === '²') return (tok(e) ? w : '(' + txt(e, 'top') + ')') + '²';
    return w + ' ' + op + ' ' + txt(part, op === '÷' || op === '×' ? 'den' : 'add');
  }
  const SAY = { '−': p => 'Take away ' + p + ' from both sides.', '+': p => 'Add ' + p + ' to both sides.', '÷': p => 'Divide both sides by ' + p + '.', '×': p => 'Multiply both sides by ' + p + '.',
    '√': () => 'Take the square root of both sides.', '²': () => 'Square both sides.' };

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
  /** a side as tiles: every letter and number is a button carrying its path; a term's sign carries the whole term */
  function tiles(e, side, path, ctx) {
    const b = (inner, p, cls) => '<button type="button" class="rqt' + (cls ? ' ' + cls : '') + '" data-side="' + side + '" data-path="' + p.join('.') + '">' + inner + '</button>';
    const br = (h, c) => (c ? '<span class="rqb">(</span>' + h + '<span class="rqb">)</span>' : h);
    switch (e.k) {
      case 's': return b(supH(e.v), path);
      case 'n': return b(esc(numTxt(e.v)), path, 'num');
      case 'mul': return br(e.a.map((f, i) => tiles(f, side, path.concat(i), 'mul')).join('<span class="rqo">×</span>'), ctx === 'mul' || ctx === 'den' || ctx === 'sq' || ctx === 'num');
      case 'div': return br(tiles(e.n, side, path.concat('n'), 'num') + '<span class="rqo">÷</span>' + tiles(e.d, side, path.concat('d'), 'den'), ctx && ctx !== 'add' && ctx !== 'top');
      case 'add': return br(e.a.map((x, i) => (i || x.s < 0 ? b(x.s < 0 ? '−' : '+', path.concat(i), 'sign') : '') + tiles(x.e, side, path.concat(i), 'add')).join(''), ctx && ctx !== 'top');
      case 'sq': return tok(e.e) ? b(supH(txt(e.e)) + '<sup>2</sup>', path) : br(tiles(e.e, side, path.concat('e'), 'sq'), true) + b('<sup>2</sup>', path, 'pow');   // v² is one tile
      case 'rt': return b('√', path, 'root') + br(tiles(e.e, side, path.concat('e'), 'top'), !tok(e.e));
    }
  }
  function rowsHTML(rows) {
    if (!rows.length) return '';
    const mark = (t, w) => supH(t);
    return '<div class="rqw" data-check="working">' + rows.map((r, i) => '<div class="rql' + (r[3] === 'both' ? ' both' : '') + (i >= rows.length - 2 ? ' now' : '') + '"><span class="l">' + mark(r[0]) + '</span><span class="e">=</span><span class="r">' + mark(r[1]) + '</span><span class="n">' + esc(r[2] || '') + (r[4] === 'root' ? ' A speed is the positive root.' : '') + '</span></div>').join('') + '</div>';
  }
  function stage() {
    const st = R.st;
    return '<div class="rqs" data-check="equation"><div class="rqside" data-drop="L">' + tiles(st.L, 'L', [], 'top') + '</div><span class="rqeq">=</span><div class="rqside" data-drop="R">' + tiles(st.R, 'R', [], 'top') + '</div></div>';
  }
  const UNDO = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/></svg>';
  const REDO = UNDO.replace('<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>', '<path d="m15 14 5-5-5-5"/><path d="M20 9H9a5 5 0 0 0 0 10h3"/>');
  const SWAP = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4 3 8l4 4"/><path d="M3 8h14"/><path d="m17 20 4-4-4-4"/><path d="M21 16H7"/></svg>';
  const mod = /Mac|iPhone|iPad/.test(navigator.platform) ? 'Cmd' : 'Ctrl';
  function tools(st) {
    return '<div class="rqtools"><button type="button" class="btn ico" data-rq="undo" title="Undo (' + mod + '+Z)" aria-label="Undo"' + (st.hist.length ? '' : ' disabled') + '>' + UNDO + '</button>' +
      '<button type="button" class="btn ico" data-rq="redo" title="Redo (' + mod + '+Shift+Z)" aria-label="Redo"' + (st.redo.length ? '' : ' disabled') + '>' + REDO + '</button>' +
      '<button type="button" class="btn ico" data-rq="swap" title="Swap sides" aria-label="Swap sides">' + SWAP + '</button></div>';
  }
  /** the equation never breaks: a side too wide for its box makes the whole equation smaller, never below 20px */
  function fit() {
    const st = document.querySelector('.rq .rqs'); if (!st) return;
    st.style.fontSize = '';
    let fs = parseFloat(getComputedStyle(st).fontSize);
    const wide = sd => { const k = sd.children; if (!k.length) return 0; const cs = getComputedStyle(sd); return k[k.length - 1].getBoundingClientRect().right - k[0].getBoundingClientRect().left - (sd.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)); };
    const over = () => [...st.querySelectorAll('.rqside')].some(sd => wide(sd) > 1);
    while (over() && fs > 20) { fs -= 2; st.style.fontSize = fs + 'px'; }
    const w = document.querySelector('.rq .rqw'); if (w) { w.style.fontSize = ''; let f = parseFloat(getComputedStyle(w).fontSize); while (w.scrollWidth > w.clientWidth + 1 && f > 14) { f -= 1; w.style.fontSize = f + 'px'; } w.scrollTop = w.scrollHeight; }   // working rows never break or spill; the newest step in view
  }
  addEventListener('resize', fit);
  function view(h) {
    H = h; ensure(); setTimeout(fit, 0);
    const st = R.st, got = h.prog(h.key).goals || {};
    const tab = (id, name) => '<a role="tab" href="#star/K3" data-rq-tab="' + id + '" class="' + (R.tab === id ? 'on' : '') + '">' + name + '</a>';
    let top = '', after = '';
    if (R.tab === 'explore') {
      top = '<div class="rqpick" role="group" aria-label="Equation">' + EQS.map(e => '<button type="button" class="rqp' + (R.eq === e.id ? ' on' : '') + '" data-rq-eq="' + e.id + '">' + supH(txt(e.L, 'top') + ' = ' + txt(e.R, 'top')) + '</button>').join('') + '</div>';
    } else {
      const [id, v] = GOALS[R.g], ok = solved();
      top = '<div class="rqgoal"><span class="rqgn">' + (R.g + 1) + ' of ' + GOALS.length + '</span><h3>Make ' + supH(v) + ' the subject</h3><span class="rqgt">' + supH(v) + ' = ?</span>' +
        '<span class="rqdots" aria-hidden="true">' + GOALS.map((g, i) => '<span class="' + (got[g.join('-')] ? 'd' : '') + (i === R.g ? ' at' : '') + '"></span>').join('') + '</span></div>';
      const other = st.L.k === 's' && st.L.v === v ? st.R : st.L;
      after = ok ? '<div class="rqmsg ok" role="status"><span class="fbi">' + h.icon + '</span><b>' + supH(v + ' = ' + txt(other, 'top')) + '</b></div>' : '';
    }
    const msg = after || (R.bad ? '<div class="rqmsg no" role="status">' + esc(R.bad) + '</div>' : '<div class="rqmsg" role="status">' + esc(R.say) + '</div>');
    const next = R.tab === 'goal' ? (solved() ? (R.g + 1 < GOALS.length ? '<button type="button" class="btn main" data-rq="next">Next</button>' : '<button type="button" class="btn main" data-part="mix">Mixed practice</button><a class="btn" href="#star/K3/check">Star check</a>') : '')
      : '<button type="button" class="btn" data-rq="reset">' + UNDO + 'Start again</button>';
    return '<div class="rq"><div class="rqhead"><div class="seg rqseg" role="tablist">' + tab('explore', 'Explore') + tab('goal', 'Make it the subject') + '<a role="tab" href="#star/K3" data-part="mix">Mixed practice</a></div></div>' +
      top + stage() + msg + '<div class="rqbar">' + tools(st) + '<div class="rqnext">' + next + '</div></div>' + rowsHTML(st.rows) + '</div>';
  }

  /* ---- input: tap a tile to move it across, or drag it to the other side; Enter on a focused tile moves it too ---- */
  const rerender = () => H && H.render();
  function act(t) {
    const side = t.dataset.side, path = t.dataset.path ? t.dataset.path.split('.').map(x => (/^\d+$/.test(x) ? +x : x)) : [];
    move(side, path); rerender();
    const f = document.querySelector('.rq .rqside[data-drop="' + (side === 'L' ? 'R' : 'L') + '"] .rqt'); if (f && !R.bad) f.focus({ preventScroll: true });
  }
  let drag = null;
  document.addEventListener('pointerdown', e => {
    const t = e.target.closest('.rq .rqt'); if (!t || e.button > 0) return;
    drag = { t, x: e.clientX, y: e.clientY, on: false, ghost: null, id: e.pointerId };
  });
  document.addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return;
    if (!drag.on && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 6) {
      drag.on = true; drag.ghost = drag.t.cloneNode(true); drag.ghost.classList.add('rqghost'); document.body.appendChild(drag.ghost); drag.t.classList.add('lift');
      const pl = plan(R.st[drag.t.dataset.side], drag.t.dataset.path ? drag.t.dataset.path.split('.').map(x => (/^\d+$/.test(x) ? +x : x)) : []);
      if (pl.no) drag.t.classList.add('stuck');
      else { const op = pl.op === '÷' && pl.part && pl.part.k === 'n' && pl.part.v === 0.5 ? '× 2' : pl.op === '√' ? '√' : pl.op === '²' ? '²' : pl.op + ' ' + txt(pl.part, pl.op === '÷' || pl.op === '×' ? 'den' : 'add');
        document.querySelectorAll('.rq .rqside').forEach(z => z.insertAdjacentHTML('beforeend', '<span class="rqpre">' + supH(op) + '</span>')); }   // the step that will happen, on both sides, while dragging
    }
    if (drag.on) { drag.ghost.style.left = e.clientX + 'px'; drag.ghost.style.top = e.clientY + 'px';
      const over = document.elementFromPoint(e.clientX, e.clientY), zone = over && over.closest('.rq [data-drop]');
      document.querySelectorAll('.rq [data-drop]').forEach(z => z.classList.toggle('over', z === zone && z.dataset.drop !== drag.t.dataset.side)); }
  });
  const endDrag = (e, cancel) => {
    if (!drag || (e && e.pointerId !== drag.id)) return;
    const d = drag; drag = null;
    if (!d.on) return;   // a tap: the click handler moves it
    d.ghost.remove(); d.t.classList.remove('lift', 'stuck'); document.querySelectorAll('.rq .rqpre').forEach(x => x.remove()); document.querySelectorAll('.rq [data-drop].over').forEach(z => z.classList.remove('over'));
    d.t.dataset.dragged = '1'; setTimeout(() => { delete d.t.dataset.dragged; }, 0);
    if (cancel) return;
    const over = document.elementFromPoint(e.clientX, e.clientY), zone = over && over.closest('.rq [data-drop]');
    if (zone && zone.dataset.drop !== d.t.dataset.side) act(d.t);
  };
  document.addEventListener('pointerup', e => endDrag(e, false));
  document.addEventListener('pointercancel', e => endDrag(e, true));
  document.addEventListener('click', e => {
    const q = e.target.closest('.rq'); if (!q) return;
    const t = e.target.closest('.rqt'); if (t) { if (!t.dataset.dragged) act(t); return; }
    const tb = e.target.closest('[data-rq-tab]'); if (tb) { e.preventDefault(); R.tab = tb.dataset.rqTab; R.st = null; ensure(); rerender(); return; }
    const p = e.target.closest('[data-rq-eq]'); if (p) { R.eq = p.dataset.rqEq; fresh(R.eq); rerender(); return; }
    const b = e.target.closest('[data-rq]'); if (!b || b.disabled) return;
    const a = b.dataset.rq;
    if (a === 'undo') undo(true); else if (a === 'redo') undo(false); else if (a === 'swap') swap();
    else if (a === 'reset') fresh(R.tab === 'goal' ? GOALS[R.g][0] : R.eq);
    else if (a === 'next') { R.g = Math.min(R.g + 1, GOALS.length - 1); fresh(GOALS[R.g][0]); }
    rerender();
  });
  document.addEventListener('keydown', e => {
    if (!document.querySelector('.rq') || !R.st) return;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); undo(!e.shiftKey); rerender(); }
  });

  // for the self-test: the engine on its own
  R.engine = { EQS, GOALS, plan, move, fold, txt, fresh, solved, undo, swap, state: () => R.st, S, N, MUL, DIV, ADD, NEG, SQ, RT };
  R.view = view;
})();
