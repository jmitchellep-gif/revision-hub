/* Runs a set of steps, one on screen at a time: a Star check, a mixed review, practice, a lesson, or improving one weak point.
   A diagnostic test (diagnostic.js) shows no marking, and is kept until it is finished, on any day.
   A step is a question (k 'q'), a key idea ('idea') or a worked example ('ex'). A set left half way is kept, even if the page is closed.
   Stop, at the top of a question, offers three ways out (John, 24 Dec): pause and leave, submit now, or reset. */
window.Run = (function () {
  'use strict';
  var M = LKMark, T = QText, KEY = function () { return 'cs-run-' + Stu.id; }, run = null, items = {};
  var A = 'ABCDEFGH';
  function esc(s) { return T.esc(s); }
  /** Text with an equation in it: the equation stays on one line wherever it fits. */
  function eq(s, v) {
    s = String(s).replace(/(\d) × (10[⁰¹²³⁴-⁹⁻]+)(?: (?=(?:[kMGmcµn]?(?:g|m|s|A|V|W|J|N|C|K|Hz|Pa|Bq)|Ω|°C|km)(?![a-z])))?/g, function (m, a, b) { return a + '\u00a0×\u00a0' + b + (/ $/.test(m) ? '\u00a0' : ''); });     // a number in standard form, and its unit
    return s.split(/(?<=[.:;,?])\s+/).map(function (c) {
      if (/ = /.test(c) && c.length <= 40) return '<span class="eqn">' + T.rich(c, v) + '</span>';
      return T.rich(/ = /.test(c) ? c.replace(/ ([=÷×−+]) /g, (innerWidth > 760 ? '\u00a0' : ' ') + '$1\u00a0') : c, v);
    }).join(' ');
  }
  /** Worked steps, one to a line, lined up on =. */
  function working(steps, v) {
    return '<div class="work">' + steps.map(function (l) {
      l = String(l); var i = /^\s*= /.test(l) ? l.indexOf('=') : l.indexOf(' = ') + 1;
      if (!i && !/^\s*= /.test(l) || /, (so|and|because|which) /.test(l) || /:$/.test(l.trim())) return '<span class="say">' + eq(l, v) + '</span>';
      return '<span class="lhs">' + T.rich(l.slice(0, i).trim(), v) + '</span><span class="weq">=</span><span class="rhs">' + T.rich(l.slice(i + 1).trim(), v) + '</span>';
    }).join('') + '</div>';
  }

  /* ---- starting ---- */
  function isDiag(r) { return !!r && r.type === 'diagnostic'; }
  function key(o) { return isDiag(o) ? 'diagnostic/' + o.t : [o.type, o.star || '', (o.stars || []).join('+'), o.pt || ''].join('/'); }
  function begun(r) { return r && !r.over && (r.hold || r.pos > 0 || Object.keys(r.done).length > 0 || Object.keys(r.resp || {}).length > 0); }     // hold: paused, even with nothing answered yet
  /* other sets left half way, newest first: starting something else never loses them */
  function kept() { try { return (JSON.parse(LK_JOIN(localStorage.getItem(KEY() + '-kept'))) || []).filter(function (r) { return !inLab(r); }); } catch (e) { return []; } }
  /** An old lesson on a key idea that is now learned in its lab (learn.js) can't be carried on. */
  function inLab(r) { return !!r && r.type === 'learn' && !!Stu.learnLab(r.star); }
  function setKept(l) { try { localStorage.setItem(KEY() + '-kept', JSON.stringify(l.slice(0, 40))); } catch (e) {} }
  function current() {
    if (run) return run.over ? null : run;
    try { var r = JSON.parse(LK_JOIN(localStorage.getItem(KEY()))); if (isDiag(r)) return Diagnostic.open(r.t); return r && !r.over && !inLab(r) ? r : null; } catch (e) { return null; }
  }
  /** The set for this task that was left half way, if there is one. */
  function paused(o) { return [isDiag(o) ? Diagnostic.open(o.t) : current()].concat(kept()).filter(function (r) { return begun(r) && key(r) === key(o); })[0] || null; }
  /** Every set left half way, newest first, for the Paused list on Home. */
  function all() {
    var seen = {}, D = Stu.mine.diagnostic || {};
    return [current()].concat(kept(), Object.keys(D).map(function (t) { return D[t]; })).filter(function (r) { var k = r && key(r); if (!begun(r) || seen[k]) return false; return seen[k] = true; });
  }
  /** Where a set left half way carries on from. */
  function at(r) {
    var qs = r.steps.filter(function (x) { return x.k === 'q'; }).length, n = Object.keys(r.done).filter(function (i) { return !r.done[i].suggest; }).length;
    return r.type === 'learn' || r.type === 'improve' ? 'Step ' + (r.pos + 1) + ' of ' + r.steps.length : 'Question ' + Math.min(qs, n + 1) + ' of ' + qs;
  }
  function ask(r) { return { type: r.type, t: r.t, star: r.star, stars: r.stars, pt: r.pt, missed: r.missed }; }
  function held(notTest) { var c = current(); return (notTest && isDiag(c) ? null : c) || kept()[0] || null; }
  function keep() {
    if (run && from) run.from = from;
    if (isDiag(run) && !run.over) { (Stu.mine.diagnostic = Stu.mine.diagnostic || {})[run.t] = run; Stu.save(); try { localStorage.setItem(KEY(), JSON.stringify({ type: run.type, t: run.t })); } catch (e) {} return; }
    try { if (run && !run.over) localStorage.setItem(KEY(), JSON.stringify(run)); else localStorage.removeItem(KEY()); } catch (e) {}
  }
  function pool(s) {
    var d = LK_QUESTIONS[Stu.SLUGS[Stu.by[s].t]]; if (d !== items[Stu.by[s].t]) items[Stu.by[s].t] = d;
    /* examples waiting for John's yes (use "sample") are left out */
    return d.shown || (d.shown = d.items.filter(function (i) { return String(i.use) !== 'sample'; }));
  }
  function find(q) { return pool(q.star).filter(function (i) { return i.id === q.id; })[0]; }
  function stars(o) { return isDiag(o) ? [Stu.starsOf(o.t)[0].id] : o.stars || [o.star]; }
  function ready(o) { return Promise.all(stars(o).map(function (s) { return Stu.load(Stu.by[s].t); })); }
  function q(it, v) { return { k: 'q', id: it.id, star: it.star, pt: it.spec, v: v == null ? Math.floor(Math.random() * 1000) : v }; }
  /** What this student has been asked on a star, in checks and in practice. */
  function past(s) { var c = M.comebacks(pool(s), Stu.onStar(s), s, Date.now()); (Stu.mine.seen[s] || []).forEach(function (i) { c.seen[i] = true; });
    Object.assign(c.seen, Diagnostic.sisters(pool(s), [].concat.apply([], Stu.onStar(s).filter(function (r) { return r.kind === CosmosStars.DIAGNOSTIC; }).map(function (r) { return r.asked.map(function (a) { return a[0].replace(/#.*/, ''); }); })))); return c; }
  function check(s, n) { var p = past(s), mix = CosmosStars.mixOf(CosmosStars.mix(Stu.onStar(s), Stu.target()), n); return M.buildCheck(pool(s), s, Stu.by[s].pts, { length: n, back: p.back, seen: p.seen, mix: mix }).map(function (x) { return q(x.item, x.variant); }); }
  function lessonSteps(p, s) { var L = Stu.LEARN[p]; return [{ k: 'idea', pt: p, star: s }].concat(L.ex ? [{ k: 'ex', pt: p, star: s }] : []); }
  function make(o) {
    var r = { type: o.type, t: o.t, star: o.star, stars: o.stars, pt: o.pt, pos: 0, resp: {}, done: {}, part: {}, order: {}, at: Date.now() }, s = o.star;
    if (o.type === 'check') { r.steps = check(s, Stu.checkLength(s)); }
    if (o.type === 'mixed') r.steps = M.shuffle([].concat.apply([], o.stars.map(function (x) { return check(x, Stu.RULES.quick); })));
    if (isDiag(o)) Diagnostic.unskip(o.t);     // taken after all
    if (isDiag(o)) r.steps = Diagnostic.build(o.t, pool(stars(o)[0]), function (x) { return past(x).seen; }).map(function (x) { return q(x.item, x.variant); });
    if (o.type === 'learn' && Learn.has(s)) { r.steps = Learn.steps(s); r.learn = Learn.begin(s); }     // learn.js draws these
    else if (o.type === 'learn') r.steps = [].concat.apply([], Stu.by[s].pts.map(function (p) { return lessonSteps(p, s); }));
    if (o.type === 'practise') r.steps = M.shuffle(pool(s).filter(function (i) { return i.star === s && (i.type === 'spot' || (i.use || []).indexOf('practice') >= 0); })).slice(0, 5).map(function (i) { return q(i); });
    if (o.type === 'improve') {
      var set = M.improveSet(pool(s), s, o.pt, past(s).seen, o.missed);
      r.steps = lessonSteps(o.pt, s).concat(set.practice.slice(0, 2).concat(set.back).map(function (x) { return q(x.item, x.variant); }));
      r.missed = o.missed;
    }
    return r;
  }
  /** A dated record for the hub (John, 31 Dec): a set started, or a practice finished, which has no result of its own. Nothing shows it. */
  function did(how, got, of) { if (window.COSMOS_HUB && COSMOS_HUB.did) COSMOS_HUB.did({ what: { check: 'Quiz', mixed: 'Mixed quiz', diagnostic: 'Diagnostic test', learn: 'Lesson', practise: 'Practice', improve: 'Improve' }[run.type] || 'Quiz', how: how, topic: run.t || (Stu.by[run.star || (run.stars || [])[0]] || {}).t, star: run.star || ((run.stars || []).length === 1 ? run.stars[0] : ''), item: run.pt || '', got: got, of: of }); }
  var from = '';     // the page a set was started on, where pausing goes back to
  /** Stu.via: started from another page's button (#start in pages.js), so the browser's Back leads to that page, not to the Map in between. */
  function toRun() { if (Stu.via) location.replace('#run'); else location.hash = '#run'; }
  /** Start a set, or carry on with the same one if it was left half way. */
  function start(o) {
    if (o.type === 'learn' && Learn.lab(o.star)) { location.href = Learn.lab(o.star); return; }
    var was = current(), l = kept(); from = /^#(run|result)?$/.test(location.hash) ? '' : location.hash;
    if (was && key(was) === key(o) && begun(was)) { run = was; toRun(); return resume(false, true) && show(); }
    if (begun(was) && !isDiag(was)) l.unshift(was);
    var again = l.filter(function (r) { return key(r) === key(o); })[0]; setKept(l.filter(function (r) { return key(r) !== key(o); }));
    if (isDiag(o)) again = Diagnostic.open(o.t);
    if (again) { run = again; keep(); toRun(); return resume(false, true) && show(); }
    run = null; Stu.starting = true; toRun(); ready(o).then(function () { Stu.starting = false; run = make(o); keep(); show(); did('started'); }).catch(lost); show();
  }
  /** Carry on with a set. on: the student chose to, so it opens on the next question, not the one already marked. */
  function resume(notTest, on) { run = held(notTest); if (!run) return false; setKept(kept().filter(function (r) { return key(r) !== key(run); })); keep(); Stu.starting = true; ready(run).then(function () { Stu.starting = false; mend(); var d = on && !/^(learn|improve)$/.test(run.type) && !isDiag(run) && run.done[run.pos]; if (d && !d.suggest && run.pos < run.steps.length - 1) { run.pos++; keep(); } show(); }).catch(lost); return true; }
  /** A set kept from another day: a question the bank has dropped since is swapped for another on the same spec point. */
  function mend() {
    run.steps.forEach(function (s, i) {
      if (s.k !== 'q' || run.done[i] && !run.done[i].suggest && (isDiag(run) || i !== run.pos) || find(s)) return;
      var l = pool(s.star).filter(function (x) { return x.star === s.star && (x.use || []).indexOf('check') >= 0 && !run.steps.some(function (y) { return y.id === x.id; }); });
      run.steps[i] = q(M.shuffle(l.filter(function (x) { return x.spec === s.pt; }).concat())[0] || l[0]); delete run.done[i]; delete run.resp[i]; delete run.part[i]; Object.keys(run.order).forEach(function (k) { if (parseInt(k, 10) === i) delete run.order[k]; });
    }); keep();
  }
  function lost() { Stu.starting = false; document.getElementById('page').innerHTML = '<main class="wrap" id="main"><section class="panel lost"><h1>The questions didn\'t load</h1><p>Check your connection.</p><button class="gold" data-act="reload">Try again</button></section></main>'; }
  function title(r) { return { diagnostic: 'Diagnostic test', check: (r.type === 'check' && window.Dash && (r.steps ? r.steps.length : r.of) === Stu.RULES.quick ? 'Quick check' : Stu.W.check()) + ': ' + (r.star ? Stu.name(r.star) : ''), mixed: window.Dash ? r.stars && r.stars.length > 1 ? 'Mixed check' : 'Quick check' : 'Mixed review', learn: 'Learn ' + (r.star ? Stu.name(r.star) : ''), practise: 'Practise ' + (r.star ? Stu.name(r.star) : ''), improve: r.pt ? Stu.point(r.pt) : '' }[r.type]; }

  /* ---- marking ---- */
  function scored() { return run.steps.map(function (s, i) { return s.k === 'q' && run.done[i] && !run.done[i].suggest ? { i: i, s: s, ok: run.done[i].ok } : null; }).filter(Boolean); }
  function ended() { return run.pos >= run.steps.length - 1; }     // a check always runs to its last question
  function answered(it, r, part) {
    if (r == null) return false;
    if (it.type === 'mcq') return true; if (it.type === 'multi') return r.length > 0;
    if (it.type === 'twotier') return r[0] != null && r[1] != null;
    if (it.type === 'columns') return it.columns.every(function (c, k) { return r[k] != null; });
    if (it.type === 'order') return it.statements.every(function (_, k) { return r[k] != null; });
    if (it.type === 'spot') return part === 2 && !isDiag(run) ? r.fix != null : r.line != null;
    if (it.type === 'numeric') return !!String(r.value || '').trim(); if (it.type === 'nuclide') return !!(r.A && r.Z);
    return !!String(r).trim();
  }
  function unitOf(it, v) { return M.fill((it.unit && it.unit.show) || (it.unit && !/^[\d.]/.test(v.u || '') ? v.u : '') || (it.unit && it.unit.accept && it.unit.accept[0]) || '', v); }
  /** Why, in a sentence or two: what was wrong with this choice, then the physics. */
  var DULL = ['unit', 'units', 'rearranging', 'substitution', 'percentage', 'graph', 'direction', 'uses', 'answer'];     // tags that say nothing on their own (the same list as sims/core/labs.js)
  function reason(it, v, res, r) {
    var why = [].concat(res.why || []).filter(Boolean).map(function (w) { return M.fill(w, v); }).filter(function (w, k, l) { return l.indexOf(w) === k; }).slice(0, it.type === 'multi' ? 2 : 9), fb = it.feedback || '', say = [];
    if (it.type === 'numeric' && !res.ok) {
      if (res.numberOk && !res.unitOk) say.push('The number is right, but the unit is missing or wrong.');
      else if (res.numberOk && !res.sfOk) say.push('The number is right, but not to ' + it.sf + ' significant figures.');
      else if (res.unreadable) say.push("That isn't a number.");
      else if (res.tenWhy) say.push(res.tenWhy);
    }
    if (it.type === 'spot' && !res.lineOk && (it.carried || []).indexOf((r || {}).line) >= 0) say.push('Line ' + (r.line + 1) + ' is wrong only because of line ' + (it.wrong + 1) + '.');
    if (!res.ok) say = say.concat(why); else if (res.spelled) say.push('It\'s spelled ' + res.spelled + '.');
    var long = M.fill(say.join(' '), v).length > 90 && !/\n/.test(fb);
    if (fb && !long) say.push(fb);
    return say.map(function (t) { return '<div class="r">' + T.fbRich(M.fill(t, v), v) + '</div>'; }).join('') + ((it.key_terms = (it.key_terms || []).filter(function (w) { return DULL.indexOf(w) < 0; })).length ? '<div class="r kt' + (say.length ? '' : ' kt1') + '"><b>Key terms:</b> ' + it.key_terms.map(T.esc).join(', ') + '</div>' : '');     // after an answer, never during a question (John, 16 Dec)
  }
  /** Every reason this question could end with, so the space for the longest is kept from the start and nothing moves on marking. */
  function reasons(it, v) {
    var out = [reason(it, v, { ok: true }, {})], opts = function (l) { return (l || []).filter(function (o) { return !o.ok && o.why; }).map(function (o) { return M.fill(o.why, v); }); }, longest = function (l) { return l.sort(function (a, b) { return b.length - a.length; })[0]; };
    if (it.type === 'mcq') opts(it.options).forEach(function (w) { out.push(reason(it, v, { ok: false, why: [w] }, {})); });
    var sets = it.type === 'multi' ? [opts(it.options), opts(it.options)] : it.type === 'twotier' ? [opts(it.tier1.options), opts(it.tier2.options)] : it.type === 'columns' ? it.columns.map(function (c) { return opts(c.options); }) : it.type === 'spot' ? [opts(it.fix.options)] : [];
    var mix = [[]]; sets.forEach(function (l) { mix = [].concat.apply([], mix.map(function (m) { return [m].concat(l.filter(function (w) { return m.indexOf(w) < 0; }).map(function (w) { return m.concat(w); })); })); });
    mix.slice(1).forEach(function (m) { out.push(reason(it, v, { ok: false, lineOk: true, why: m }, {})); });
    if (it.type === 'spot') (it.carried || []).forEach(function (n) { mix.forEach(function (m) { out.push(reason(it, v, { ok: false, lineOk: false, why: m }, { line: n })); }); });
    if (it.type === 'numeric') out.push(reason(it, v, { ok: false, numberOk: true, unitOk: false }, {}));
    if (it.type === 'typed') Object.keys(it.reject_why || {}).forEach(function (k) { out.push(reason(it, v, { ok: false, why: [it.reject_why[k]] }, {})); });
    return out.filter(function (h, n) { return out.indexOf(h) === n; });
  }
  /** An answer that is wrong everywhere, for measuring the marked page. */
  function wrongAnswer(it) {
    var no = function (l) { return Math.max(0, l.findIndex(function (o) { return !o.ok; })); };
    return { mcq: function () { return no(it.options); }, multi: function () { return it.options.map(function (o, n) { return o.ok ? -1 : n; }).filter(function (n) { return n >= 0; }).slice(0, 2); }, twotier: function () { return [no(it.tier1.options), no(it.tier2.options)]; },
      columns: function () { return it.columns.map(function (c) { return no(c.options); }); }, spot: function () { return { line: it.wrong ? 0 : 1, fix: no(it.fix.options) }; }, order: function () { return it.statements.map(function (_, n, l) { return l.length - 1 - n; }); }, numeric: function () { return { value: '8.88', unit: 'm' }; }, nuclide: function () { return { A: '1', Z: '9' }; }, typed: function () { return 'xxxxxxxx'; } }[it.type]();
  }

  /* ---- drawing one question ---- */
  var inOrder = false;     // options that form a scale (Smaller, The same, Larger) stay in the order written
  function order(key, n) { if (!run.order[key]) { var l = Array.from({ length: n }, function (_, i) { return i; }); run.order[key] = inOrder ? l : M.shuffle(l); } return run.order[key]; }
  function choices(i, list, f, picked, res, v, multi, off) {
    return '<div class="answers" role="group">' + order(i + f, list.length).map(function (n, k) {
      var o = list[n], on = multi ? (picked || []).indexOf(n) >= 0 : picked === n, c = '', mark = '';
      if (res) {
        if (on && o.ok) { c = ' right'; mark = Art.icon('tick'); } else if (o.ok) { c = ' truth'; mark = '<span class="missed">' + (multi && !res.skipped ? 'Missed' : 'Answer') + '</span>'; } else if (on) { c = ' wrong'; mark = Art.icon('cross'); } else c = ' faded';
      } else if (on) c = ' on';
      return '<button class="ans' + c + (multi ? ' sq' : '') + '" data-f="' + f + '" data-i="' + n + '" aria-pressed="' + on + '"' + (res || off ? ' disabled' : '') + '><i>' + (multi ? (on ? Art.icon('tick') : '') : A[k]) + '</i><span class="t">' + eq(o.t, v) + '</span>' +
        '<span class="mk">' + (mark ? mark + '<span class="sr">' + (c === ' right' ? 'You were right' : c === ' truth' ? 'Right answer' : 'Not right') + '</span>' : '') + '</span></button>';
    }).join('') + '</div>';
  }
  /** The answer to show for a typed question: the usual wording, not the first of the unusual ones marking also accepts. */
  function model(it) { return it.model || it.accept[0]; }     // the bank lists its best wording first; later ones include spellings let through
  function given(it, v, r, res) {     // a typed answer after marking, and the right one under it
    var mine, right;
    if (it.type === 'numeric') { var u = unitOf(it, v); mine = esc(r && r.value || '') + ' ' + esc(it.unit && it.unit.ask ? r && r.unit || '' : /[a-zµΩ°%]/i.test(String(r && r.value || '').replace(/e[-+]?\d/i, '')) ? '' : u); right = (it.plus && res.answer > 0 ? '+' : '') + T.fmtNum(res.answer, it.sf) + (u ? '&nbsp;' + esc(u) : ''); }   // it.plus: a charge shown with its sign, +11
    else if (it.type === 'nuclide') { mine = T.rich('[[' + (r && r.A || '?') + '|' + (r && r.Z || '?') + '|' + M.fill(it.symbol, v) + ']]'); right = T.rich('[[' + res.answer.A + '|' + res.answer.Z + '|' + M.fill(it.symbol, v) + ']]'); }
    else { mine = esc(r || ''); right = esc(model(it)); }
    var row = function (c, t, m, w) { return '<div class="ans ' + c + '"><span class="t">' + t + '</span><span class="mk">' + m + '<span class="sr">' + w + '</span></span></div>'; };
    var said = mine.replace(/&nbsp;|\s/g, '') && !res.skipped;
    return '<div class="answers">' + (res.ok ? row('right', mine, Art.icon('tick'), 'You were right') : (said ? row('wrong', mine, Art.icon('cross'), 'Not right') : '') + row('truth', right, '<span class="missed">Answer</span>', '')) + '</div>';
  }
  /** Put in order: the statements on the left go into the numbered places on the right, by a click or by dragging. Once marked, one list in the right order. */
  function ordering(i, it, r, res, v) {
    r = r || [];
    if (res) return '<ol class="ord fin2">' + res.order.map(function (n, k) {
      var was = r.indexOf(n), ok = was === k, st = it.statements[n];
      return '<li class="ans ' + (ok ? 'right' : 'truth') + '"><i>' + (k + 1) + '</i><span class="t">' + eq(st.t, v) + (st.why ? '<small>' + eq(st.why, v) + '</small>' : '') + '</span><span class="mk">' + (ok ? Art.icon('tick') + '<span class="sr">You were right</span>' : was < 0 ? '' : '<span class="put">You put it ' + ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th'][was] + '</span>') + '</span></li>';
    }).join('') + '</ol>';
    var one = function (f, n, k) { return '<button class="ans mv1' + (f === 'take' ? ' on' : '') + '" data-f="' + f + '" data-i="' + n + '"' + (k == null ? '' : ' aria-label="' + (k + 1) + ': ' + esc(T.plain ? T.plain(it.statements[n].t) : it.statements[n].t.replace(/\[\[|\]\]/g, '').replace(/\|/g, ' ')) + '"') + '>' + (k == null ? '' : '<i>' + (k + 1) + '</i>') + '<span class="t">' + eq(it.statements[n].t, v) + '</span></button>'; };
    return '<div class="ordr"><div class="pile">' + order(i + 'o', it.statements.length).map(function (n) { return r.indexOf(n) >= 0 ? '<div class="ans gone1" aria-hidden="true"><span class="t">' + eq(it.statements[n].t, v) + '</span></div>' : one('put', n); }).join('') + '</div><ol class="ord">' +
      it.statements.map(function (_, k) { return '<li data-slot="' + k + '">' + (r[k] != null ? one('take', r[k], k) : '<div class="ans slot1"><i>' + (k + 1) + '</i></div>') + '</li>'; }).join('') + '</ol></div>';
  }
  function beside(fig, stem) { return stem + (fig ? '<div class="beside">' + fig : ''); }
  function body(i) {
    var s = run.steps[i], it = find(s), v = M.variantOf(it, s.v), r = run.resp[i], res = run.done[i] && !run.done[i].suggest ? run.done[i] : null, p = run.part[i], h = '';
    var stem = '<h2 class="stem" data-check="question">' + eq(String(it.stem).replace(/^Spot the error\.\s*/, ''), v) + '</h2>', fig = it.graph ? '<div class="gfx">' + T.graph(it, v, it.type === 'columns' || it.type === 'twotier') + '</div>' : '';
    inOrder = !!it.scale;
    if (it.type === 'mcq') h = choices(i, it.options, 'one', r, res, v);
    if (it.type === 'multi') h = (/\bchoose\b/i.test(it.stem) ? '' : '<p class="pick">Choose ' + (it.pick === 'all' ? 'all that apply' : { 2: 'two', 3: 'three' }[it.pick] || it.pick) + '</p>') + choices(i, it.options, 'multi', r, res, v, true);
    if (it.type === 'numeric' || it.type === 'typed' || it.type === 'nuclide') {
      if (res) h = given(it, v, r, res);
      else if (it.type === 'numeric') h = '<div class="type"><input class="big" data-f="value" inputmode="decimal" aria-label="Your answer" autocomplete="off" value="' + esc(r && r.value || '') + '">' + (it.unit && it.unit.ask ? '<input class="big unit" data-f="unit" placeholder="Unit" aria-label="Unit" autocomplete="off" value="' + esc(r && r.unit || '') + '">' : '<span class="u">' + esc(it.unit ? M.fill(it.unit.show || '', v) : '') + '</span>') + '</div>';
      else if (it.type === 'typed') h = '<div class="type"><input class="big wide" data-f="text" aria-label="Your answer" autocomplete="off" spellcheck="false" placeholder="' + esc(it.answer_hint || '') + '" value="' + esc(r || '') + '"' + (run.done[i] && run.done[i].suggest ? ' readonly' : '') + '></div>';
      else h = '<div class="type nucl"><span class="two"><input class="big" data-f="A" inputmode="numeric" aria-label="Top number" autocomplete="off" value="' + esc(r && r.A || '') + '"><input class="big" data-f="Z" inputmode="numeric" aria-label="Bottom number" autocomplete="off" value="' + esc(r && r.Z || '') + '"></span><b>' + esc(M.fill(it.symbol, v)) + '</b></div>';
    }
    if (it.type === 'order') return stem + ordering(i, it, r, res, v);
    if (it.type === 'columns') return beside(fig, stem) + '<div class="cols n' + it.columns.length + (res ? '' : ' turns') + '">' + it.columns.map(function (c, k) { return '<div><h3>' + eq(c.q, v) + '</h3>' + choices(i, c.options, 'c' + k, r && r[k], res, v) + '</div>'; }).join('') + '</div>' + (fig ? '</div>' : '');
    if (it.type === 'twotier') {
      var two = p === 2 || res || r && r[0] != null;     // the reasons show as soon as the first part is answered, in space kept for them (John, 24 Dec)
      return beside(fig, stem) + '<div class="cols n2' + (res ? '' : ' turns') + '"><div><h3>' + eq(it.tier1.q, v) + '</h3>' + choices(i, it.tier1.options, 't1', r && r[0], res, v, false) + '</div><div' + (two ? '' : ' class="later" inert') + '><h3>' + eq(it.tier2.q, v) + '</h3>' + choices(i, it.tier2.options, 't2', r && r[1], res, v, false, !two) + '</div></div>' + (fig ? '</div>' : '');
    }
    if (it.type === 'spot') {     // the line is marked first, then everyone corrects the line that is really wrong; a diagnostic test marks nothing until the end, so it asks for the line only
      var solo = isDiag(run), lock = !solo && (p === 2 || res), wrongIdea = it.kind === 'Spot the misconception';
      return stem + '<div class="cols ' + (solo ? 'solo' : 'n2') + ' spot"><div><h3>' + (wrongIdea ? 'In which line does the misconception first appear?' : 'In which line was the error made?') + '</h3><ol class="lines">' + it.lines.map(function (l, n) {
        var on = r && r.line === n, c = '', mk = '', say = '';
        if (lock) { if (n === it.wrong) { c = on ? 'right' : 'truth'; mk = on ? 'tick' : ''; say = wrongIdea ? 'The misconception is here' : 'The error was made here'; } else if (on) { c = 'wrong'; mk = 'cross'; } else c = 'faded'; } else if (on) c = 'on';
        var k = l.indexOf('= '), t = k < 0 ? '<span class="say">' + T.rich(l, v) + '</span>' : '<span class="lhs">' + T.rich(l.slice(0, k).trim(), v) + '</span><span class="weq">=</span><span class="rhs' + (M.fill(l.slice(k + 2), v).length > 24 ? '' : ' nw') + '">' + T.rich(l.slice(k + 2), v) + '</span>';
        return '<li><button class="ln ' + c + '" data-f="line" data-i="' + n + '" aria-pressed="' + !!on + '"' + (lock ? ' disabled' : '') + '><i>' + (n + 1) + '</i>' + t + '<span class="mk">' + (say ? '<em>' + say + '</em>' : '') + (mk ? Art.icon(mk) : '') + '</span></button></li>';
      }).join('') + '</ol></div>' + (solo ? '' : '<div>' + (lock ? '<h3>' + eq(it.fix.q, v) + '</h3>' + choices(i, it.fix.options, 'fix', r && r.fix, res, v) + (res ? '<div class="say on" role="status">' + reason(it, v, res, r) + '</div>' : '') : '') + '</div>') + '</div>';
    }
    return fig ? '<div class="cols fig">' + fig + '<div>' + stem + '<div class="as">' + h + '</div></div></div>' : '<div class="one"><div class="qs">' + stem + '</div><div class="as">' + h + '</div></div>';
  }
  function lesson(s) {
    var L = Stu.LEARN[s.pt];
    if (s.k === 'idea') {
      // the idea first, then the mistake people make with it; a picture of the idea stays beside it, on the left
      var fig = Art.figure(s.pt), pair = fig ? '' : '<div class="pair"><div class="bad">' + Art.icon('cross') + '<div><h3>Common mistake</h3><p>' + eq(L.wrong) + '</p></div></div><div class="ok">' + Art.icon('tick') + '<div><h3>Do this instead</h3><p>' + eq(L.right) + '</p></div></div></div>';
      return '<div class="cols idea">' + (fig ? '<div>' + fig + '</div>' : '') + '<div><h2 class="kick">Key idea</h2><p class="lead">' + eq(L.key[0]) + '</p>' + (L.key.length > 1 ? '<ul class="keys">' + L.key.slice(1).map(function (k) { return '<li>' + eq(k) + '</li>'; }).join('') + '</ul>' : '') + '</div>' + (fig ? '' : '<div>' + pair + '</div>') + '</div>';
    }
    return '<div class="cols idea ex"><div><h2 class="kick">Worked example</h2><p class="lead">' + eq(L.ex.q) + '</p></div><div class="sheet">' + working(L.ex.steps) + '</div></div>';
  }
  function verdict(d) { return d.skipped ? '' : '<b class="vd ' + (d.ok ? 'ok">' + Art.icon('tick') + 'Right' : 'no">' + Art.icon('cross') + 'Not this time') + '</b>'; }
  function foot(i) {
    var s = run.steps[i], end = ended(), h = '', btn;
    if (s.k !== 'q') {
      var nx = run.steps[i + 1];
      btn = '<button class="gold" data-act="next">' + (end ? 'Finish' : nx.k === 'ex' ? 'See worked example' : nx.k === 'q' ? 'Practise' : 'Next idea') + Art.icon('arrow') + '</button>';
      return '<div class="say">' + (i ? '<button class="quiet" data-act="prev">' + Art.icon('back') + 'Back</button>' : '') + '</div><div class="act">' + btn + '</div>';
    }
    var it = find(s), v = M.variantOf(it, s.v), d = run.done[i], half = it.type === 'spot' && !isDiag(run) && run.part[i] !== 2;
    if (d && d.suggest) return '<div class="say"><p class="mean">Did you mean <b>' + esc(d.suggest) + '</b>?</p></div><div class="act"><button class="line" data-act="no">No</button><button class="gold" data-act="yes">Yes</button></div>';
    if (d) return (it.type === 'spot' ? '<div class="say"></div>' : '<div class="say on" role="status">' + reason(it, v, d, run.resp[i]) + '</div>') + '<div class="act">' + verdict(d) + '<button class="gold" data-act="next">' + (end ? 'See your result' : 'Next question') + Art.icon('arrow') + '</button></div>';
    return '<div class="say">' + (isDiag(run) ? (run.last == null ? '' : '<button class="quiet" data-act="undo">' + Art.icon('back') + '<span>Previous question</span></button>') : '') + '</div><div class="act"><button class="quiet" data-act="skip">I don\'t know</button><button class="gold" data-act="' + (half ? 'part' : 'check') + '"' + (answered(it, run.resp[i], run.part[i]) ? '' : ' disabled') + '>' + (isDiag(run) ? (Diagnostic.coming(run).length > 1 ? 'Next question' : 'See your result') : 'Check') + '</button></div>';
  }
  function draw() {
    if (!run) return ''; if (run.learn) return Learn.frame();
    var i = run.pos, s = run.steps[i], n = run.steps.length, head = title(run), test = isDiag(run), gone = Object.keys(run.done).filter(function (k) { return !run.done[k].suggest; }).length, far = test ? gone / (gone + Diagnostic.coming(run).length) : (i + (run.done[i] || s.k !== 'q' ? 1 : 0)) / n;
    return '<main class="wrap run" id="main"><section class="panel card" data-type="' + (s.k === 'q' ? find(s).type : s.k) + '"' + (test ? ' data-test' : '') + '><header class="ph"><h1>' + (run.type === 'check' ? (window.Dash && n === Stu.RULES.quick ? 'Quick check' : Stu.W.check()) + '<span>' + esc(Stu.name(run.star)) + '</span>' : esc(head) + (test ? '<span>' + Stu.TOPICS[run.t] + '</span>' : '')) + '</h1>' +
      '<div class="prog"' + (test ? '' : ' style="--n:' + n + '"') + ' role="progressbar" aria-valuemin="0" aria-valuemax="' + (test ? 100 : n) + '" aria-valuenow="' + (test ? Math.round(100 * far) : i + 1) + '" aria-label="' + (test ? 'Progress' : (i + 1) + ' of ' + n) + '"><i style="width:' + 100 * far + '%"></i></div><b class="of">' + (test ? 'Question ' + (gone + 1) + ' of ' + (gone + Diagnostic.coming(run).length) : (i + 1) + ' of ' + n) + '</b><button class="line stp" data-act="stop">Stop</button></header>' +
      '<div class="bd">' + (s.k === 'q' ? body(i) : lesson(s)) + '</div><footer class="ft">' + foot(i) + '</footer></section></main>';
  }
  /** An equation inside a sentence moves to the next line whole. */
  var TERM = '(?:\\d{1,3}(?:\\s\\d{3})+(?!\\w)|[(−]?[\\w.,¹²³()µΩλρΔπ½₀-₉⁰-⁹⁻\\/°]{1,14})';
  var NAME = '(?:(?<=^|[.:;]\\s)(?:[A-Z][a-z]+\\s)(?:[a-z]+\\s)?(?=[a-z]+\\s=))?', NEXT = '(?:\\s[=+−×÷≈→\\/]\\s' + TERM + ')', EQN = new RegExp(NAME + '(?:\\([=+−×÷]\\s' + TERM + NEXT + '*|' + TERM + NEXT + '+)(?:(?<![,.;:])\\s(?:[kMGmcµ]?(?:g|m|s|A|V|W|J|N|C|K|Hz|Pa|Bq)(?:[\\/²³][\\w\\/²³]*)?|Ω|°C?|%)(?!\\w))?', 'g');
  function hold(l) {
    var w = document.createTreeWalker(l, NodeFilter.SHOW_TEXT), t, all = []; while ((t = w.nextNode())) if (/[=+−×÷≈→]\s/.test(t.data) && !t.parentElement.closest('.eq,.eqn:not(.wrap1),.t.nw,.fbw,svg')) all.push(t);
    all.forEach(function (t) { var b = document.createElement('span'); b.innerHTML = esc(t.data).replace(EQN, '<span class="eq">$&</span>'); t.replaceWith.apply(t, [].slice.call(b.childNodes)); });
  }
  /** Key ideas and worked examples: the same, and one too long for its column takes a smaller size, down to 14 px. */
  function holdLesson(bd) {
    [].forEach.call(bd.querySelectorAll('.lead,.keys li,.pair p,.work .say'), function (l) {
      [].forEach.call(l.querySelectorAll('.eqn'), function (e) { e.classList.add(SENTENCE.test(e.textContent) || e.querySelector('.eq') ? 'wrap1' : 'eq'); });
      hold(l); var R = l.getBoundingClientRect().right + 1, g = document.createRange(), out = function (e) { g.selectNodeContents(e); return g.getBoundingClientRect().right > R; };
      [].forEach.call(l.querySelectorAll('.eq'), function (e) {
        for (var px = parseFloat(getComputedStyle(e).fontSize); out(e) && px > 14; px -= .5) e.style.fontSize = px + 'px';
        if (out(e)) { e.style.fontSize = ''; e.style.whiteSpace = 'normal'; }
      });
    });
    [].forEach.call(bd.querySelectorAll('.sheet .work'), function (w) {
      var R = w.getBoundingClientRect().right + 1, cells = [].slice.call(w.querySelectorAll('.lhs,.rhs')), k = document.createRange(), px = parseFloat(getComputedStyle(w).fontSize);
      function wide() { return cells.some(function (c) { k.selectNodeContents(c); return k.getBoundingClientRect().right > R; }); }
      w.classList.add('one1'); while (wide() && px > 14) w.style.fontSize = (px -= .5) + 'px';
      if (wide()) { w.style.fontSize = ''; w.classList.add('words'); cells.forEach(function (c) { if (c.textContent.length > (c.matches('.lhs') ? 12 : 24)) c.style.whiteSpace = 'normal'; }); }     // a line of words wraps, the sums under it don't
    });
  }
  /** An equation stays on one line, on a phone too (John, 24 Dec): each list takes the largest size at which all its equations fit, the same size for the whole list. */
  var SENTENCE = /[,.;:?] |\b(?:is|are|was|the|an|so|because|gives|give|works|not|only|use|uses|it|its|than|and|that|to|by|has|have|a(?! [=+−×÷]))\b/i;
  /** Narrow columns: a phone, or a laptop with the tools open beside the question. */
  /** On a phone a long question closes up, in up to three steps, until it ends above the buttons fixed at the bottom of the screen. */
  function snug(c, bd, ft) {
    var i = run.pos, r = run.resp[i], it = find(run.steps[i]), folds = it.type === 'twotier' || it.type === 'columns', states = [body(i)];
    if (folds) { run.resp[i] = it.type === 'twotier' ? [0, null] : it.columns.slice(1).map(function () { return 0; }); states.push(body(i)); if (r === undefined) delete run.resp[i]; else run.resp[i] = r; }     // and as it will be with only the last part left
    function over() { return states.some(function (h) { if (folds) { bd.innerHTML = h; oneLine(); } return bd.getBoundingClientRect().bottom + scrollY + ft.offsetHeight > innerHeight; }); }
    c.style.minHeight = 0; for (var k = 1; k <= 3 && over(); k++) { c.classList.add('p' + k); oneLine(); }
    if (folds) { bd.innerHTML = states[0]; oneLine(); } c.style.minHeight = '';
  }
  function tight() { return innerWidth <= 760 || document.body.classList.contains('lt-open') && innerWidth > 1100; }
  function oneLine() {
    var folds = document.querySelectorAll('.card .turns'); [].forEach.call(folds, function (t) { t.classList.add('all'); });     // measured with every answer showing
    [].forEach.call(document.querySelectorAll('.card .lines,.card .answers,.card .ord,.card .pile,.card .stem,.card .say.on'), function (l) {
      l.classList.remove('fit1'); l.style.fontSize = ''; [].forEach.call(l.querySelectorAll('.t,.eqn,.eq,.fbw'), function (e) { e.classList.remove('wrap1'); e.style.fontSize = ''; });
      [].forEach.call(l.querySelectorAll('.t'), function (t) { t.classList.toggle('nw', /[=+−×÷→]/.test(t.textContent) && t.textContent.length <= 58 && !SENTENCE.test(t.textContent)); }); [].forEach.call(l.querySelectorAll('.eqn'), function (e) { e.classList.toggle('wrap1', e.textContent.length > 44); }); hold(l);
      var full = Math.round(parseFloat(getComputedStyle(l.querySelector('.ans,.ln') || l).fontSize)), px = full; l.classList.add('fit1'); l.style.fontSize = full + 'px';
      function wide() { return parts().some(out); }
      function parts() { return [].slice.call(l.matches('.lines') ? l.querySelectorAll('.ln') : l.querySelectorAll('.t.nw,.eqn:not(.wrap1),.eq:not(.wrap1),.fbw:not(.wrap1)')); }
      function out(e) {
        var box = e.closest('.ln,.ans') || l, q = box.getBoundingClientRect(), pad = parseFloat(getComputedStyle(box).paddingRight), k = document.createRange(); k.selectNodeContents(e.matches('.ln') ? e.querySelector('.rhs') || e.querySelector('.say') || e : e);
        return k.getBoundingClientRect().right > q.right - pad + 1; }
      while (wide() && px > (l.matches('.lines') ? 12 : 14)) l.style.fontSize = (px -= .5) + 'px';
      if (l.matches('.lines')) { if (wide()) { l.classList.remove('fit1'); l.style.fontSize = ''; } return; }
      parts().filter(out).forEach(function (e) { for (var q = px; out(e) && q > 12; q -= .5) e.style.fontSize = q + 'px'; if (out(e)) { e.classList.add('wrap1'); e.style.fontSize = ''; } });     // only the equation goes smaller still, never the words round it
    });
    [].forEach.call(folds, function (t) { t.classList.remove('all'); });
  }
  /** Keep room for the longest reason, then use the roomiest layout that fits the screen. */
  function fit() {
    if (run && run.learn) return Learn.show(run, { keep: keep, finish: finish, stop: stopLesson });
    var c = document.querySelector('.card'); if (!c || !run) return;
    var s = run.steps[run.pos], bd = c.querySelector('.bd'), ft = c.querySelector('.ft'); if (!s) return;
    c.classList.remove('f0', 'f1', 'f2', 'f3', 'f4', 'f5', 'f6', 'f7', 'p1', 'p2', 'p3'); ft.style.minHeight = ''; c.classList.toggle('tight', tight()); if (innerWidth <= 760) { if (s.k !== 'q') holdLesson(bd); oneLine(); return s.k === 'q' && !run.done[run.pos] && snug(c, bd, ft); }
    function measure() {
      if (s.k !== 'q' || find(s).type === 'spot' || isDiag(run)) return;
      var it = find(s), say = ft.querySelector('.say'), was = say.innerHTML, cls = say.className, act = ft.querySelector('.act'), acts = act.innerHTML, top = 0; say.className = 'say on'; ft.style.minHeight = '';
      act.innerHTML = verdict({ ok: true }) + '<button class="gold">Next question' + Art.icon('arrow') + '</button>';
      reasons(it, M.variantOf(it, s.v)).forEach(function (h) { say.innerHTML = h; top = Math.max(top, ft.offsetHeight); }); say.innerHTML = was; say.className = cls; act.innerHTML = acts;
      ft.style.minHeight = top + 'px';
    }
    /* a question is measured as it will be at its tallest: both parts showing, and marked wrong */
    var at = document.activeElement && bd.contains(document.activeElement) && document.activeElement.matches('input') && document.activeElement.dataset.f, i = run.pos, it = s.k === 'q' && find(s), was = bd.innerHTML, states = [was];
    if (it && !run.done[i]) {
      var part = run.part[i], resp = run.resp[i]; run.part[i] = 2; states = [body(i)]; if (isDiag(run)) run.part[i] = part; else {
      run.resp[i] = wrongAnswer(it); run.done[i] = M.markItem(it, s.v, run.resp[i]); delete run.done[i].suggest; states.push(body(i));
      if (it.type === 'spot') { var v = M.variantOf(it, s.v), cut = states[1].lastIndexOf('<div class="say on"'); reasons(it, v).forEach(function (h) { states.push(states[1].slice(0, cut) + '<div class="say on">' + h + '</div></div></div>'); }); }
      delete run.done[i]; run.part[i] = part; run.resp[i] = resp; }
    }
    function over() { return states.some(function (h) { if (states.length > 1) bd.innerHTML = h; return bd.scrollHeight > bd.clientHeight + 1 || c.classList.contains('f4') && (!c.classList.contains('f6') || c.classList.contains('f7')) && [].some.call(bd.querySelectorAll('.say .fbw'), function (w) { return w.getClientRects()[0].width > (w.closest('.say').clientWidth - 52) / 2; }); }); }
    c.classList.add('f0'); measure(); if (over()) { c.classList.remove('f0'); measure(); }
    for (var k = 1; k <= 7 && over(); k++) { c.classList.add('f' + k); measure(); }
    if (states.length > 1) { bd.innerHTML = was; if (at) { var box = bd.querySelector('input[data-f="' + at + '"]'); if (box) { box.focus({ preventScroll: true }); box.setSelectionRange(box.value.length, box.value.length); } } }
    if (s.k !== 'q') holdLesson(bd);
    if (tight()) oneLine();
    placeTags();
  }

  /** The green tags sit on a box's border. Each goes where it covers no words: top right, or further along, or on the bottom border. */
  function placeTags() {
    var c = document.querySelector('.card'), tags = c ? [].slice.call(c.querySelectorAll('.missed,.ln em')) : []; if (!tags.length) return;
    var words = []; [].forEach.call(c.querySelectorAll('.bd h3,.bd .pick,.stem,.ans .t,.ln .lhs,.ln .weq,.ln .rhs,.ln .say,.bd .say.on,.ans .mk .ic,.ln .mk .ic,.ans>i,.ln>i'), function (e) {
      var g = document.createRange(); g.selectNodeContents(e); [].forEach.call(e.matches('.ic,i') ? [e.getBoundingClientRect()] : g.getClientRects(), function (r) { if (r.width > 1) words.push([r.left - 3, r.right + 3, r.top + r.height * .2, r.bottom - r.height * .2]); });
    });
    tags.forEach(function (t) {
      t.style.cssText = ''; var row = t.closest('.ans,.ln'), R = row.getBoundingClientRect(), T0 = t.getBoundingClientRect(), up = T0.top - R.top, best = null;
      var spots = []; for (var x = 0; !x || x <= R.width - T0.width - 60; x += 12) spots.push(x);
      [0, 1].forEach(function (low) { spots.forEach(function (x) {
        var l = T0.left - x, y = low ? R.bottom - up - T0.height : T0.top, hit = words.reduce(function (n, w) { return n + Math.max(0, Math.min(w[1], l + T0.width) - Math.max(w[0], l)) * Math.max(0, Math.min(w[3], y + T0.height) - Math.max(w[2], y)); }, 0);
        if (!best || hit < best.hit) best = { hit: hit, x: x, low: low };
      }); });
      if (best.x) t.style.right = 14 + best.x + 'px'; if (best.low) { t.style.top = 'auto'; t.style.bottom = up - 1 + 'px'; } t.dataset.hit = Math.round(best.hit);
    });
  }

  /* ---- answering ---- */
  function paint(keepFocus) {
    var f = keepFocus && document.activeElement, sel = f && f.dataset && f.dataset.f ? '[data-f="' + f.dataset.f + '"]' + (f.dataset.i != null ? '[data-i="' + f.dataset.i + '"]' : '') : null;
    keep(); var c = document.querySelector('.card'), t = document.createElement('div'); t.innerHTML = draw();
    if (!c || !c.querySelector('.ft') || !t.querySelector('.card')) return;
    var had = c.querySelector('.ft').style.minHeight, cls = c.className;
    c.replaceWith(t.querySelector('.card')); c = document.querySelector('.card'); c.className = cls; c.querySelector('.ft').style.minHeight = had; if (tight()) oneLine(); placeTags();
    if (sel) { var e = c.querySelector(sel); if (e) e.focus(); }
  }
  /** The option chosen or the number typed, saved beside right or wrong so questions can be reviewed later; never words (John, 24 Dec; docs/hub.md, "Answers"). */
  function answer(it, r, skip) { var a = skip || r == null || it.type === 'typed' || it.type === 'spot' && r.line == null || !M.savedAnswer ? null : M.savedAnswer(it, r); return a == null || a === '' ? null : String(a); }
  function mark(skip) {
    var i = run.pos, s = run.steps[i], it = find(s), r = run.resp[i];
    var res = skip ? Object.assign(M.markItem(it, s.v, it.type === 'multi' || it.type === 'twotier' || it.type === 'columns' || it.type === 'order' ? [] : it.type === 'typed' ? '' : it.type === 'mcq' ? -1 : {}), { ok: false, skipped: true, why: [] }) : M.markItem(it, s.v, r);
    if (isDiag(run) && it.type === 'spot') return settle(!skip && r.line === it.wrong, answer(it, r, skip));
    if (isDiag(run)) { settle(!!res.ok || !!res.suggest && !skip, answer(it, r, skip)); return; }     // a sound-alike spelling counts without asking: "Did you mean" would say how it went
    if (skip) { if (it.type === 'spot') run.resp[i] = { line: r ? r.line : null }; else delete run.resp[i]; res.blank = res.unreadable = false; if (it.type === 'spot') res.lineOk = true; }
    var a = answer(it, r, skip); if (a) res.a = a;
    moved = Date.now(); run.done[i] = res; paint();
    var b = document.querySelector('.act .gold'); if (b) { b.focus({ preventScroll: true }); if (innerWidth <= 760) document.querySelector('.ft').scrollIntoView({ block: 'end' }); }
  }
  /** A diagnostic test keeps only right or wrong, then moves straight on. */
  var moved = 0;
  function settle(ok, a) {
    moved = Date.now(); var i = run.last = run.pos; run.done[i] = a ? { ok: ok, a: a } : { ok: ok }; delete run.resp[i]; delete run.part[i]; Object.keys(run.order).forEach(function (k) { if (parseInt(k, 10) === i) delete run.order[k]; });
    var l = Diagnostic.coming(run); if (l.length) { run.pos = l[0]; keep(); return show(); }
    handIn();
  }
  function handIn() { var t = run.t; Diagnostic.save(run); run.over = true; keep(); run = null; location.replace('#diagnostic/' + t); }
  /** On a phone the second part is below the first, so the page slides down to it. */
  function reveal() { document.querySelector('.cols>div:last-child').scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); }
  function onClick(e) {
    if (!run || !e.target.closest('.card') || Date.now() - dropped < 60) return;
    var b = e.target.closest('[data-f],[data-act]'); if (!b || b.matches('input') || b.disabled) return;
    var i = run.pos, s = run.steps[i], f = b.dataset.f, n = +b.dataset.i, r = run.resp[i], a = b.dataset.act;
    if (innerWidth <= 760 && b.matches('.turns .ans.on') && !b.closest('.turns>.again')) return b.closest('.turns>div').classList.add('again');     // on a phone a column folds to its answer, and a tap opens it again
    if (e.isTrusted && e.detail && Date.now() - moved < 450 && (a || f === 'fix')) return;     // a double-click never does the next step too
    if (f && run.done[i]) return;
    if (f) {
      var it = find(s), first = f === 't1' && !(r && r[0] != null);
      if (f === 'one') r = n;
      if (f === 'multi') { r = (r || []).slice(); var at = r.indexOf(n); if (at >= 0) r.splice(at, 1); else if (it.pick === 'all' || r.length < it.pick) r.push(n); }
      if (b.closest('.turns')) moved = Date.now();     // the list folds as it is answered, so a second tap does nothing
      if (f === 't1' && !(r && r[0] === n)) r = [n, null];     // the first answer can change until the question is checked; its reason is then chosen again (John, 24 Dec)
      if (f === 't2') r = [r[0], n];
      if (/^c\d$/.test(f)) { r = (r || it.columns.map(function () { return null; })).slice(); r[+f[1]] = n; }
      if (f === 'line') r = { line: n }; if (f === 'fix') r = { line: r.line, fix: n };
      if (f === 'put') { if (e.isTrusted && innerWidth <= 760 && Date.now() - put < 350) return; put = Date.now(); place(it, i, n, null); }     // on a phone the list moves up under the finger
      if (f === 'take') { r = r.slice(); r[r.indexOf(n)] = null; }
      if (f !== 'put') run.resp[i] = r; paint(true);
      if (first && innerWidth <= 760) reveal();
      if (f === 'put' || f === 'take') { var on = f === 'take' ? document.querySelector('.card [data-f=put][data-i="' + n + '"]') : document.querySelector('.card [data-f=put]') || document.querySelector('.act .gold'); if (on) on.focus({ preventScroll: true }); }
      return;
    }
    var spot = s.k === 'q' && find(s).type === 'spot' && !isDiag(run) && run.part[i] !== 2;
    if (a === 'part' || a === 'skip' && spot) {     // "I don't know" shows the line too, and the correction is still theirs to find
      if (a === 'skip') run.resp[i] = { line: null };
      moved = Date.now(); run.part[i] = 2; paint(); var fx = document.querySelector('.card [data-f=fix]'); if (fx) fx.focus({ preventScroll: true });
      if (innerWidth <= 760) reveal(); return;
    }
    if (a === 'check') mark(); if (a === 'skip') mark(true);
    if (a === 'undo') { run.pos = run.last; delete run.done[run.last]; delete run.last; keep(); return show(); }
    if (a === 'stop') return stopping();
    if ((a === 'yes' || a === 'no') && isDiag(run)) return settle(a === 'yes');
    if (a === 'yes' || a === 'no') { run.done[i] = a === 'yes' ? { ok: true, spelled: run.done[i].suggest } : { ok: false }; paint(); document.querySelector('.act .gold').focus({ preventScroll: true }); }
    if (a === 'prev') { run.pos--; keep(); show(); }
    if (a === 'next') { if (ended()) finish(); else { run.pos++; keep(); show(); } }
  }
  /* ---- leaving part way (John, 24 Dec): pause and leave, submit now, or reset ---- */
  function stopping(sure) {
    var sc = scored(), n = run.steps.filter(function (x) { return x.k === 'q'; }).length, got = sc.filter(function (x) { return x.ok; }).length, left = n - sc.length, set = run.type !== 'improve';
    var row = function (act, name, note, c) { return '<button class="stw' + (c || '') + '" data-stop="' + act + '"><b>' + name + '</b><span>' + note + '</span></button>'; };
    Pages.pop('Stop ' + (isDiag(run) ? 'the test' : 'here') + '?', row('pause', 'Pause and leave', run.steps[run.pos].k === 'q' ? 'Carry on from question ' + Math.min(n, sc.length + 1) : 'Carry on from here') +
      (set && sc.length ? row('submit', 'Submit now', (isDiag(run) ? sc.length + ' of ' + n + ' answered' : 'Score ' + got + ' / ' + n) + (left ? ', ' + left + ' not answered' : '')) : '') +
      (isDiag(run) ? row('skip', 'Skip the test', 'Saves nothing and starts learning') : '') +
      (sure ? row('reset', 'Reset and lose ' + sc.length + (sc.length === 1 ? ' answer' : ' answers'), 'Nothing is saved', ' red') : row(sc.length ? 'sure' : 'reset', 'Reset', 'Start again with new questions')), '<button class="line" data-act="shut">Cancel</button>');
    if (sure) document.querySelector('[data-stop=reset]').focus();
  }
  function onStop(e) {
    var b = e.target.closest && e.target.closest('[data-stop]'), a = b && b.dataset.stop; if (!run || !a) return;
    if (a === 'sure') return stopping(true);
    Pages.shut();
    if (a === 'pause') { if (run.type === 'check') { Stu.mine.open = { star: run.star, step: 'check' }; Stu.save(); } run.hold = true; if (!isDiag(run) && run.done[run.pos] && !run.done[run.pos].suggest && !ended()) run.pos++; keep(); location.hash = from || run.from || (Plan.live() || isDiag(run) || !run.star ? '#home' : '#star/' + run.star); }
    if (a === 'skip') { var t = run.t; run = null; try { localStorage.removeItem(KEY()); } catch (e) {} return Plan.skipTest(t); }
    if (a === 'submit') { if (isDiag(run)) handIn(); else finish(true); }
    if (a === 'reset') {
      var o = ask(run); from = from || run.from || '';
      run.steps.forEach(function (x, i) { if (x.k !== 'q' || !run.done[i] && i > run.pos) return; var l = Stu.mine.seen[x.star] = Stu.mine.seen[x.star] || []; if (l.indexOf(x.id) < 0) l.push(x.id); });     // so different questions come next
      if (isDiag(run)) delete Stu.mine.diagnostic[run.t]; Stu.save(); run = make(o); keep(); show(); var st = document.querySelector('.card .stem') || document.querySelector('.card h1,.card h2'); if (st && !document.querySelector('.card').contains(document.activeElement)) { st.tabIndex = -1; st.focus({ preventScroll: true }); }
    }
  }
  /** Put statement n in place k, or in the first empty place. A statement already there changes places with it, or goes back. */
  function place(it, i, n, k) {
    var r = it.statements.map(function (_, x) { var c = (run.resp[i] || [])[x]; return c == null ? null : c; }), from = r.indexOf(n);
    if (k == null) k = r.indexOf(null); if (k < 0) return;
    if (from >= 0) r[from] = r[k]; r[k] = n; run.resp[i] = r;
  }
  var lift = null, dropped = 0, put = 0;
  function onDown(e) { var b = run && e.target.closest('.card .mv1'); if (b && !e.button && e.pointerType !== 'touch') lift = { el: b, x: e.clientX, y: e.clientY, n: +b.dataset.i }; }
  function onMove(e) {
    if (!lift) return; var dx = e.clientX - lift.x, dy = e.clientY - lift.y; if (!lift.on && Math.abs(dx) + Math.abs(dy) < 8) return;
    lift.on = true; lift.el.classList.add('held1'); lift.el.style.transform = 'translate(' + dx + 'px,' + dy + 'px)'; var at = under(e);
    [].forEach.call(document.querySelectorAll('.card [data-slot]'), function (l) { l.classList.toggle('over1', l === at); });
  }
  function under(e) { return [].filter.call(document.querySelectorAll('.card [data-slot]'), function (l) { var q = l.getBoundingClientRect(); return e.clientX >= q.left && e.clientX <= q.right && e.clientY >= q.top - 5 && e.clientY <= q.bottom + 5; })[0]; }
  function onUp(e) {
    var g = lift; lift = null; if (!g || !g.on || !run) return; dropped = Date.now(); var at = e.type === 'pointerup' && under(e), i = run.pos, it = find(run.steps[i]);
    if (it.type !== 'order' || run.done[i]) return paint();
    if (at) place(it, i, g.n, +at.dataset.slot); else if (e.type === 'pointerup' && g.el.dataset.f === 'take') run.resp[i] = run.resp[i].map(function (x) { return x === g.n ? null : x; });
    paint();
  }
  function onInput(e) {
    if (!run || !e.target.matches('.card input[data-f]')) return;
    e.target.setAttribute('value', e.target.value);     // so it is still there when fit() puts the card back
    var i = run.pos, f = e.target.dataset.f; run.resp[i] = f === 'text' ? e.target.value : Object.assign({}, run.resp[i], (function () { var o = {}; o[f] = e.target.value; return o; })());
    var b = document.querySelector('[data-act=check]'); if (b) b.disabled = !answered(find(run.steps[i]), run.resp[i], run.part[i]); keep();
  }
  function onKey(e) {
    if (!run || run.over || !document.querySelector('.card') || (document.body.classList.contains('lt-open') && !e.target.matches('.card input')) || document.querySelector('.menu,.veil') || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.repeat && (e.key === 'Enter' || e.key === ' ') && !e.target.matches('input')) return e.preventDefault();     // a held key acts once
    if (isDiag(run) && e.repeat) return;
    if (e.key === 'Enter' && (!e.target.closest('button,a') || e.target.closest('.on[data-f]'))) { var g = document.querySelector('.act .gold:not([disabled])'); if (g) { e.preventDefault(); g.click(); } }
    var k = A.indexOf(e.key.toUpperCase()); if (e.key.length === 1 && k >= 0 && !e.target.matches('input') && !run.done[run.pos] && run.steps[run.pos].k === 'q' && find(run.steps[run.pos]).type === 'mcq') { var o = document.querySelectorAll('.card .answers .ans')[k]; if (o) o.click(); }
  }

  /* ---- the end of a set: save it, and work out what it showed ---- */
  /** early = handed in part way: questions with no answer get no marks, and a star with nothing answered in a mixed set is left as it was. */
  function finish(early) {
    var L0 = Stu.life(), sc = scored(), before = {}, now = Date.now(), byPt = {};
    stars(run).forEach(function (s) { if (s) before[s] = { stage: L0[s].stage, fading: L0[s].fading, full: L0[s].full }; });
    sc.forEach(function (x) { var p = byPt[x.s.pt] = byPt[x.s.pt] || { pt: x.s.pt, star: x.s.star, lost: 0, of: 0, t: now, missed: [] }; p.of++; if (!x.ok) { p.lost++; p.missed.push({ id: x.s.id, v: x.s.v }); } });
    var pts = Object.keys(byPt).map(function (k) { return byPt[k]; }).sort(function (a, b) { return b.lost - a.lost || b.lost / b.of - a.lost / a.of; });
    var res = { type: run.type, star: run.star, stars: run.stars, pt: run.pt, marks: sc.map(function (x) { return x.ok; }), of: run.type === 'check' || early ? run.steps.filter(function (x) { return x.k === 'q'; }).length : sc.length, left: early ? run.steps.filter(function (x) { return x.k === 'q'; }).length - sc.length : 0, before: before, pts: pts, t: now };
    res.got = res.marks.filter(Boolean).length; if (run.type === 'mixed') res.stars = run.stars.filter(function (s) { return sc.some(function (x) { return x.s.star === s; }); });
    if (run.type === 'check' || run.type === 'mixed') {
      stars(run).forEach(function (s, n) {
        var mine = sc.filter(function (x) { return x.s.star === s; }); if (!mine.length) return; var got = mine.filter(function (x) { return x.ok; }).length;
        Stu.mine.results.push({ id: 's' + now + '-' + n, star: s, kind: 'Star check', got: got, of: run.steps.filter(function (x) { return x.star === s; }).length, auto: true, t: now,
          miss: Stu.by[s].pts.filter(function (p) { return !mine.some(function (x) { return x.s.pt === p && x.ok; }); }), asked: mine.map(function (x) { var a = run.done[x.i].a; return [x.s.id + '#' + x.s.v, x.ok ? 1 : 0].concat(a ? [a] : []); }) });
      });
      Stu.mine.weak = pts.filter(function (p) { return p.lost; }).slice(0, 3).concat(Stu.mine.weak.filter(function (w) { return stars(run).indexOf(w.star) < 0; })).slice(0, 6);
    }
    else sc.forEach(function (x) { var l = Stu.mine.seen[x.s.star] = Stu.mine.seen[x.s.star] || []; if (l.indexOf(x.s.id) < 0) l.push(x.s.id); });
    if (run.type === 'learn') Stu.mine.learned[run.star] = now;
    if (run.type === 'improve') Stu.mine.weak = Stu.mine.weak.filter(function (w) { return w.pt !== run.pt; });
    if (run.type === 'improve' && res.got && window.LK_PART_DONE) LK_PART_DONE('fix');     // a rocket part in story mode (lightkeeper/rocket-parts.js), kept with the story off too
    if (/^(practise|improve)$/.test(run.type)) did('finished', sc.filter(function (x) { return x.ok; }).length, sc.length);
    run.over = true; keep(); run = null; Stu.save(); Stu.last = res;
    try { sessionStorage.setItem('cs-last-' + Stu.id, JSON.stringify(res)); } catch (e) {}
    location.replace('#result'); show();
  }
  /** A lesson that has stopped helping today: it closes without marking the star as learned, and rests until tomorrow. True if a planned session is waiting. */
  function stopLesson() { var s = run.star; Stu.mine.rest[s] = Date.now(); run.over = true; keep(); run = null; Stu.save(); return Plan.stopped(s); }
  function show() { Pages.draw(); if (innerWidth <= 760) scrollTo(0, 0); }
  document.addEventListener('pointerdown', onDown); document.addEventListener('pointermove', onMove); document.addEventListener('pointerup', onUp); document.addEventListener('pointercancel', onUp);
  document.addEventListener('click', onClick); document.addEventListener('click', onStop); document.addEventListener('input', onInput); document.addEventListener('keydown', onKey);
  addEventListener('resize', function () { if (run) fit(); });
  var side = false; new MutationObserver(function () { var on = document.body.classList.contains('lt-open'); if (on !== side) { side = on; if (run && document.querySelector('.card')) fit(); } }).observe(document.body, { attributes: true, attributeFilter: ['class'] });     // the tools opening or closing beside a question
  return { paused: paused, all: all, at: at, ask: ask, start: start, resume: resume, held: held, title: title, draw: draw, fit: fit, eq: eq, now: function () { return run; }, leave: function () { keep(); run = null; }, set: function (r) { run = r; }, make: make, ready: ready, model: model, unitOf: unitOf };
})();
