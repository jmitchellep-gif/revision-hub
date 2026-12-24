/* The diagnostic test: one topic, five questions on each star, mixed together and unmarked until the end (John, 23 Dec).
   It is taken once a topic, which is read from the saved results. How many questions, and what a score does to a star, are in star-rules.js.
   player.js shows the questions and keeps a test that is part done; this file chooses them and draws the ending. */
window.Diagnostic = (function () {
  'use strict';
  var S = Stu, D = S.RULES.diagnostic, KIND = CosmosStars.DIAGNOSTIC, TOPICS = [1, 2, 3, 4, 5, 6, 7, 8];

  /** This topic's saved rows, one for each star tested. A star that another has joined since then has two rows from the same test, which are added together. */
  function rows(t) {
    return [].concat.apply([], S.starsOf(t).map(function (s) {
      var l = S.onStar(s.id).filter(function (r) { return r.kind === KIND; }), last = l[l.length - 1]; if (!last) return [];
      l = l.filter(function (r) { return r.t === last.t; });
      return [{ star: s.id, kind: KIND, t: last.t, got: l.reduce(function (n, r) { return n + r.got; }, 0), of: l.reduce(function (n, r) { return n + r.of; }, 0), asked: [].concat.apply([], l.map(function (r) { return r.asked || []; })) }];
    }));
  }
  function open(t) { return (S.mine.diagnostic || {})[t] || null; }
  /** Stars with something to gain: a main-sequence star is already as high as it goes, unless it is fading. */
  function stars(t) { var L = S.life(); return S.starsOf(t).filter(function (s) { return L[s.id].stage < 3 || L[s.id].fading; }).map(function (s) { return s.id; }); }
  /** For the topic page and the planner: null if this topic has no test to take. m = minutes and n = questions still to answer. */
  function info(t) {
    if (TOPICS.indexOf(t) < 0 || rows(t).length) return null;
    var o = open(t), n = o ? coming(o).length : stars(t).length * D.each;
    return n ? { m: n, n: n, run: { type: 'diagnostic', t: t }, open: !!o } : null;
  }

  /* ---- choosing the questions ---- */
  function fam(id) { return id.replace(/[abc]$/, ''); }
  /** These questions and their easier or harder versions, so the next day's review doesn't bring one back in another form. */
  function sisters(pool, ids) { var f = {}, o = {}; ids.forEach(function (i) { f[fam(i)] = 1; }); pool.forEach(function (x) { if (f[fam(x.id)]) o[x.id] = true; }); return o; }
  function clash(a, b) { return (a.not_with || []).indexOf(fam(b.id)) >= 0 || (b.not_with || []).indexOf(fam(a.id)) >= 0; }
  /** One star's questions, easiest first, none giving away an answer in `others`: the best of several draws, so every spec point is covered and they aren't all easy. */
  function pick(pool, s, seen, others) {
    var free = pool.filter(function (x) { return x.star === s && !others.some(function (o) { return clash(o, x); }); }), best = null, top = -1;
    for (var k = 0; k < 30; k++) {
      var l = LKMark.buildCheck(free, s, S.by[s].pts, { length: D.each, seen: seen }), pts = {}, kinds = {}, hard = 0;
      l.forEach(function (x) { pts[x.item.spec] = 1; kinds[x.item.type] = 1; if (x.item.level > 1) hard++; });
      var score = 100 * l.length + 10 * Object.keys(pts).length + 5 * Object.keys(kinds).length + Math.min(hard, 3);     // a mix of kinds, not five calculations
      if (score > top) { top = score; best = l; }
    }
    return best.sort(function (a, b) { return a.item.level - b.item.level; });
  }
  /** Every star's questions, in rounds of one a star, so no star comes twice running. */
  function build(t, pool, seen) {
    var ids = stars(t), all = [], sets = {}, out = [];
    LKMark.shuffle(ids.slice()).forEach(function (s) { sets[s] = pick(pool, s, seen(s), all); all = all.concat(sets[s].map(function (x) { return x.item; })); });
    for (var r = 0; r < D.each; r++) {
      var round = LKMark.shuffle(ids.filter(function (s) { return sets[s][r]; }));
      if (out.length && round.length > 1 && out[out.length - 1].item.star === round[0]) round.push(round.shift());
      round.forEach(function (s) { out.push(sets[s][r]); });
    }
    return out;
  }

  /* ---- during the test ---- */
  function tally(run) { var o = {}; run.steps.forEach(function (s, i) { var c = o[s.star] = o[s.star] || { got: 0, of: 0 }, d = run.done[i]; if (d && !d.suggest) { c.of++; if (d.ok) c.got++; } }); return o; }
  /** Questions still to come. Every star gets all of its questions, so nothing during the test hints at how it is going. */
  function coming(run) { return run.steps.map(function (s, i) { return i; }).filter(function (i) { return !run.done[i] || run.done[i].suggest; }); }

  /* ---- the end: saved as question ids with right or wrong, and the option chosen or number typed, never words (docs/hub.md, "Answers") ---- */
  function save(run) {
    var o = tally(run), now = Date.now(), weak = [], short = false;
    Object.keys(o).forEach(function (s, n) {
      var mine = run.steps.map(function (x, i) { return { x: x, d: run.done[i] }; }).filter(function (z) { return z.x.star === s && z.d; }), row;
      if (!mine.length) return;     // submitted before this star came up
      S.mine.results.push(row = { id: 'g' + now + '-' + n, star: s, kind: KIND, got: o[s].got, of: run.steps.filter(function (x) { return x.star === s; }).length, auto: true, t: now,
        miss: S.by[s].pts.filter(function (p) { return !mine.some(function (z) { return z.x.pt === p && z.d.ok; }); }), asked: mine.map(function (z) { return [z.x.id + '#' + z.x.v, z.d.ok ? 1 : 0].concat(z.d.a ? [z.d.a] : []); }) });
      if (!CosmosStars.passedDiagnostic(row)) { short = true; return; }
      S.by[s].pts.forEach(function (p) {
        var on = mine.filter(function (z) { return z.x.pt === p; }), bad = on.filter(function (z) { return !z.d.ok; });
        if (bad.length) weak.push({ pt: p, star: s, lost: bad.length, of: on.length, t: now, missed: bad.map(function (z) { return { id: z.x.id, v: z.x.v }; }) });
      });
    });
    /* slips on a star that lit are only worth improving once no star needs learning */
    weak.sort(function (a, b) { return b.lost - a.lost; });
    if (!short) S.mine.weak = weak.concat(S.mine.weak).slice(0, 6);
    delete S.mine.diagnostic[run.t]; S.save();
    Plan.after({ type: 'diagnostic', t: now, topic: run.t });
  }

  /* ---- pages ---- */
  var esc = QText.esc, I = Art.icon, named = function (t) { return esc(t).replace(/\S+ = \S+/g, '<span class="nw">$&</span>'); };     // named: an equation in a name stays on one line
  /** The button on the topic page. */
  function button(t) {
    var i = info(t);
    if (i) return i.open ? '<button class="line" data-act="diagnostic-go" data-t="' + t + '">Carry on with the test</button>' : '<button class="line" data-act="diagnostic" data-t="' + t + '">Diagnostic test</button>';
    return rows(t).length ? '<a class="line" href="#diagnostic/' + t + '">Diagnostic result</a>' : '';
  }
  function ask(t) {
    var i = info(t), story = S.story(), low = Math.min.apply(null, stars(t).map(function (s) { return S.life()[s].stage; })), of = function (pct) { return Math.ceil(D.each * pct / 100) + '/' + D.each; }; if (!i) return;
    Pages.pop('Diagnostic test: ' + S.TOPICS[t], '<ul class="facts"><li>' + S.questions(i.n).replace(' · About', ', about') + '</li><li>Pause at any time and carry on later</li><li>' +
      (low > 2 ? of(S.RULES.review) + (story ? ' restores a fading star' : ' keeps a key idea Strong') : of(S.RULES.strong) + ' on a ' + S.W.star(1) + ' makes it ' + (story ? 'main-sequence' : 'Strong')) + (low < 2 && !window.Dash ? ', ' + of(S.RULES.light) + (story ? ' igniting' : ' Getting there') : '') + '</li></ul>',
      '<button class="line" data-act="shut">Cancel</button><button class="gold" data-act="diagnostic-go" data-t="' + t + '">Start' + I('arrow') + '</button>');
  }
  function next(t) {
    var s = S.start(t); if (s) return [s].concat(S.shorts(t).filter(function (x) { return x !== s; }).slice(0, 2)).map(function (x) { return S.lesson(x); });
    var l = S.tasks().filter(function (x) { return x.star && S.by[x.star].t === t && !x.resume; }); return l.length ? l.slice(0, 1) : [S.task('exam', S.starsOf(t)[0].id)];
  }
  function crumbs(t, star) { return '<a href="#' + (star ? 'diagnostic/' : 'topic/') + t + '">' + Art.topic(t) + (star ? 'Diagnostic result' : S.TOPICS[t]) + '</a>'; }
  /** Every star tested, best first, with its score and its stage, then where to start. No overall score. */
  function draw(t, parts) {
    var l = rows(t); if (!l.length) return null;
    var one = LK_STAR(location.hash.split('/')[2]), row = l.filter(function (r) { return r.star === one; })[0]; if (row) return answers(t, row, parts);
    var L = S.life(), n = next(t), a = n[0], on = Plan.next(), lit = l.some(function (r) { return L[r.star].stage > 1; });
    l = l.map(function (r, i) { return { r: r, i: i }; }).sort(function (x, y) { return y.r.got / y.r.of - x.r.got / x.r.of || x.i - y.i; });
    var main = '<p class="lab">' + (S.start(t) ? 'Start here' : 'Next') + '</p><h2>' + esc(a.title) + '</h2><p class="why">' + [a.kind === 'learn' ? '' : a.why, a.len, a.pass].filter(Boolean).map(esc).join('<br>') + '</p>' + parts.gold(a) + '<div class="ors">' + n.slice(1).map(parts.other).join('') + '</div>';
    var missed = stars(t).filter(function (s) { return !S.onStar(s).length; });     // a test submitted before these came up
    var side = '<h2 class="hl">Your ' + S.W.star(2) + '</h2><ul class="pts' + (l.length + missed.length > 4 ? ' two' : '') + '">' + l.map(function (x) {
      var s = x.r.star; return '<li><a href="#diagnostic/' + t + '/' + s + '">' + Art.stage(L[s]) + '<span><b>' + named(S.name(s)) + '</b><span>' + (L[s].stage ? [S.W.stage(L[s])] : []).concat(x.r.asked.length && x.r.asked.length < x.r.of ? '<span class="nw">' + (x.r.of - x.r.asked.length) + ' not answered</span>' : []).join(' · ') + '</span></span><b class="sc">' + x.r.got + '/' + x.r.of + '</b>' + I('go') + '</a></li>'; }).concat(missed.map(function (s) {
      return '<li><a href="#star/' + s + '">' + Art.stage(L[s]) + '<span><b>' + named(S.name(s)) + '</b><span>Not answered</span></span><b class="sc"></b>' + I('go') + '</a></li>'; })).join('') + '</ul>';
    return parts.head('Diagnostic result', crumbs(t), '<span class="tag">Finished ' + S.when(l[0].r.t) + '</span>') + '<main class="wrap" id="main"><section class="panel result diag"><div class="dn"><div class="sd">' + side + '</div><div class="mn">' + main + '</div></div>' +
      '<div class="end">' + (S.story() && lit ? '<a class="quiet" href="#galaxy/' + t + '">See it in your galaxy' + I('go') + '</a>' : '') + '<a class="line" href="' + (on ? '#plan">Your session' : '#topic/' + t + '">Back to ' + S.TOPICS[t]) + '</a></div></section></main>';
  }

  /* ---- one star's questions, with the right answers. What the student answered is saved for reviewing the questions, but never comes back from the school Sheet, so it isn't shown ---- */
  function right(l) { return (l || []).filter(function (o) { return o.ok; }); }
  function line(l, n, it, v) {
    var k = l.indexOf('= '), e = function (x) { return QText.rich(x, v); };
    return '<li><div class="ln ' + (n === it.wrong ? 'truth' : '') + '"><i>' + (n + 1) + '</i>' + (k < 0 ? '<span class="say">' + e(l) + '</span>' : '<span class="lhs">' + e(l.slice(0, k).trim()) + '</span><span class="weq">=</span><span class="rhs">' + e(l.slice(k + 2)) + '</span>') + '<span class="mk">' + (n === it.wrong ? '<em>' + (it.kind === 'Spot the misconception' ? 'The misconception is here' : 'The error was made here') + '</em>' : '') + '</span></div></li>';
  }
  /** An equation inside a sentence is kept together, so fit() can hold it on one line at any width (corrections T4). */
  function whole(html) {
    var d = document.createElement('div'), n, l = []; d.innerHTML = html; var w = document.createTreeWalker(d, NodeFilter.SHOW_TEXT);
    while ((n = w.nextNode())) if (/ [=÷×−+→<>] /.test(n.data) && !n.parentNode.closest('.fbw,.lhs,.rhs,.eq,svg')) l.push(n);
    l.forEach(function (n) {
      var x = document.createElement('span'); x.innerHTML = n.data.split(/(?<=[.:;,?])(?=\s)/).map(function (c) {
        if (!/ [=÷×−+→<>] /.test(c)) return esc(c);
        return c.length <= 45 ? c.replace(/^(\s*)(.*)$/, function (_, a, b) { return a + '<span class="onl">' + esc(b) + '</span>'; }) : esc(c).replace(/[^\s]+(?: (?:[=÷×−+→]|&lt;|&gt;) [^\s]+)+/g, '<span class="onl">$&</span>');
      }).join(''); n.replaceWith.apply(n, [].slice.call(x.childNodes));
    });
    return d.innerHTML;
  }
  /** Anything that must stay on one line is made smaller until it fits, down to 12 px. */
  function fit() {
    [].forEach.call(document.querySelectorAll('.qa .onl,.qa .eq,.qa .fbw'), function (e) {
      if (e.closest('.lhs,.rhs') || e.parentNode.closest('.onl')) return;
      e.style.cssText = ''; var box = e.closest('.t,.say,.q,.aq'), c = getComputedStyle(box), room = box.clientWidth - parseFloat(c.paddingLeft) - parseFloat(c.paddingRight), size = parseFloat(getComputedStyle(e).fontSize);
      while (e.getBoundingClientRect().width > room + .5 && size > 12) e.style.fontSize = (size -= .5) + 'px';
      if (e.getBoundingClientRect().width > room + .5) { e.style.fontSize = ''; e.style.whiteSpace = 'normal'; }
    });
    [].forEach.call(document.querySelectorAll('.qa .lines'), function (l) {
      var bad = function () { var end = l.parentNode.getBoundingClientRect().right - 5; return [].some.call(l.querySelectorAll('.lhs,.rhs'), function (e) { var g = document.createRange(); g.selectNodeContents(e); return g.getBoundingClientRect().right > end; }); }, size = 19;
      l.classList.add('tight'); do l.style.setProperty('--ln', size + 'px'); while (bad() && (size -= .5) >= 12); if (bad()) { l.classList.remove('tight'); l.style.removeProperty('--ln'); }
    });
  }
  addEventListener('resize', function () { if (document.querySelector('.qa')) fit(); });
  /** The right answer to any kind of question. */
  function answer(it, v) {
    var eq = Run.eq, box = function (h, q) { return (q ? '<p class="aq">' + eq(q, v) + '</p>' : '') + '<div class="ans truth"><span class="t">' + h + '</span><span class="missed">Answer</span></div>'; }, all = function (l, q) { return right(l).map(function (o, i) { return box(eq(o.t, v), i ? '' : q); }).join(''); };
    if (it.type === 'columns') return it.columns.map(function (c) { return all(c.options, c.q); }).join('');
    if (it.type === 'twotier') return all(it.tier1.options, it.tier1.q) + all(it.tier2.options, it.tier2.q);
    if (it.type === 'spot') return '<p class="aq">' + (it.kind === 'Spot the misconception' ? 'In which line does the misconception first appear?' : 'In which line was the error made?') + '</p><ol class="lines">' + it.lines.map(function (l, n) { return line(l, n, it, v); }).join('') + '</ol>' + all(it.fix.options, it.fix.q);
    if (it.type === 'order') return '<p class="aq">The right order</p><ol class="ord">' + it.statements.map(function (x, n) { return '<li class="ans truth"><i>' + (n + 1) + '</i><span class="t">' + eq(x.t, v) + '</span></li>'; }).join('') + '</ol>';
    if (it.type === 'numeric') { var u = Run.unitOf(it, v), x = LKMark.markItem(it, it.variants ? it.variants.indexOf(v) : 0, {}).answer; return box(QText.fmtNum(x, it.sf) + (u ? '&nbsp;' + esc(u) : '')); }
    if (it.type === 'nuclide') { var w = v.answer || it.answer; return box(QText.rich('[[' + (w.A + '|' + w.Z).replace(/-/g, '−') + '|' + LKMark.fill(it.symbol, v) + ']]')); }
    if (it.type === 'typed') return box(esc(Run.model(it)));
    return all(it.options);
  }
  function answers(t, row, parts) {
    var bank = window.LK_QUESTIONS && LK_QUESTIONS[S.SLUGS[t]], s = row.star, h = '', L = S.life()[s], go = S.shorts(t).indexOf(s) >= 0 && S.lesson(s);
    if (!bank) { S.load(t).then(function () { Pages.draw(); }).catch(function () {}); h = '<div class="load" aria-busy="true" aria-label="Loading"><i></i><i></i></div>'; }
    else [['Wrong', 0], ['Right', 1]].forEach(function (g) {
      var l = row.asked.filter(function (a) { return a[1] === g[1]; }).map(function (a) { var k = a[0].split('#'), it = bank.items.filter(function (i) { return i.id === k[0]; })[0]; return it && { it: it, v: LKMark.variantOf(it, +k[1]) }; }).filter(Boolean);     // a question the bank has dropped since is left out
      if (l.length) h += '<h2 class="qh ' + (g[1] ? 'yes' : 'no') + '">' + I(g[1] ? 'tick' : 'cross') + g[0] + '</h2>' + l.map(function (x) {
        var long = !x.it.graph && String(x.it.stem).split(/(?<=[.:?]) /).concat(x.it.lines || []).some(function (c) { return / → /.test(c) && LKMark.fill(c, x.v).length > 44; });     // a long equation gets the full width
        return '<article class="qa' + (long ? ' wide' : '') + '"><div><h3 class="q">' + whole(Run.eq(String(x.it.stem).replace(/^Spot the error\.\s*/, '').replace(/\s*Choose (one answer in each column|all that apply|two|three)\.$/, ''), x.v)) + '</h3>' + (x.it.graph ? '<div class="gfx">' + QText.graph(x.it, x.v) + '</div>' : '') + '</div><div class="an">' + whole(answer(x.it, x.v)) + (x.it.feedback ? '<div class="say on">' + whole(QText.fbRich(x.it.feedback, x.v)) + '</div>' : '') + '</div></article>'; }).join('');
    });
    Promise.resolve().then(fit); if (document.fonts) document.fonts.ready.then(function () { if (document.querySelector('.qa')) fit(); });     // once the page is drawn, and again with its own font
    return parts.head(esc(S.name(s)), crumbs(t, true), '<span class="tag">' + Art.stage(L) + row.got + '/' + row.of + '</span>') + '<main class="wrap" id="main"><section class="panel result qs1">' + (row.asked.length && row.asked.length < row.of ? '<p class="stop">' + S.questions(row.of - row.asked.length).replace(/ · .*/, '') + ' not answered</p>' : '') + h +
      '<div class="end"><a class="line" href="#diagnostic/' + t + '">Back to your result</a>' + (go ? parts.gold(go) : '<a class="line" href="#star/' + s + '">Open ' + esc(S.name(s)) + '</a>') + '</div></section></main>';
  }
  return { sisters: sisters, info: info, open: open, build: build, coming: coming, save: save, button: button, ask: ask, draw: draw };
})();
