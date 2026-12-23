/* The diagnostic test: one topic, five questions on each star, mixed together and unmarked until the end (John, 23 Dec).
   It is taken once a topic, which is read from the saved results. How many questions, and what a score does to a star, are in star-rules.js.
   player.js shows the questions and keeps a test that is part done; this file chooses them and draws the ending. */
window.Diagnostic = (function () {
  'use strict';
  var S = Stu, D = S.RULES.diagnostic, KIND = CosmosStars.DIAGNOSTIC, TOPICS = [7];

  /** This topic's saved rows, one for each star tested. */
  function rows(t) { return [].concat.apply([], S.starsOf(t).map(function (s) { return S.onStar(s.id).filter(function (r) { return r.kind === KIND; }).slice(-1); })); }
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
      var l = LKMark.buildCheck(free, s, S.by[s].pts, { length: D.each, seen: seen }), pts = {}, hard = 0;
      l.forEach(function (x) { pts[x.item.spec] = 1; if (x.item.level > 1) hard++; });
      var score = 100 * l.length + 10 * Object.keys(pts).length + Math.min(hard, 3);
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

  /* ---- the end: saved as question ids with right or wrong, never what was typed or picked ---- */
  function save(run) {
    var o = tally(run), now = Date.now(), weak = [], short = false;
    Object.keys(o).forEach(function (s, n) {
      var mine = run.steps.map(function (x, i) { return { x: x, d: run.done[i] }; }).filter(function (z) { return z.x.star === s && z.d; }), row;
      if (!mine.length) return;
      S.mine.results.push(row = { id: 'g' + now + '-' + n, star: s, kind: KIND, got: o[s].got, of: o[s].of, auto: true, t: now,
        miss: S.by[s].pts.filter(function (p) { return !mine.some(function (z) { return z.x.pt === p && z.d.ok; }); }), asked: mine.map(function (z) { return [z.x.id + '#' + z.x.v, z.d.ok ? 1 : 0]; }) });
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
  var esc = QText.esc, I = Art.icon;
  /** The button on the topic page. */
  function button(t) {
    var i = info(t);
    if (i) return i.open ? '<button class="line" data-act="diagnostic-go" data-t="' + t + '">Carry on with the test</button>' : '<button class="line" data-act="diagnostic" data-t="' + t + '">Diagnostic test</button>';
    return rows(t).length ? '<a class="line" href="#diagnostic/' + t + '">Diagnostic result</a>' : '';
  }
  function ask(t) {
    var i = info(t), story = S.story(), low = Math.min.apply(null, stars(t).map(function (s) { return S.life()[s].stage; })), of = function (pct) { return Math.ceil(D.each * pct / 100) + '/' + D.each; }; if (!i) return;
    Pages.pop('Diagnostic test: ' + S.TOPICS[t], '<ul class="facts"><li>' + S.questions(i.n).replace(' · About', ', about') + '</li><li>Stop at any time and carry on later</li><li>' +
      (low > 2 ? of(S.RULES.review) + (story ? ' restores a fading star' : ' keeps a key idea Strong') : of(S.RULES.strong) + ' on a ' + S.W.star(1) + ' makes it ' + (story ? 'main-sequence' : 'Strong')) + (low < 2 ? ', ' + of(S.RULES.light) + (story ? ' igniting' : ' Getting there') : '') + '</li></ul>',
      '<button class="line" data-act="shut">Cancel</button><button class="gold" data-act="diagnostic-go" data-t="' + t + '">Start' + I('arrow') + '</button>');
  }
  function next(t) {
    var s = S.start(t); if (s) return [s].concat(S.shorts(t).filter(function (x) { return x !== s; }).slice(0, 2)).map(function (x) { return S.lesson(x); });
    var l = S.tasks().filter(function (x) { return x.star && S.by[x.star].t === t && !x.resume; }); return l.length ? l.slice(0, 1) : [S.task('exam', S.starsOf(t)[0].id)];
  }
  /** What they already know and where to start. No overall score, and nothing about the stars that fell short. */
  function draw(t, parts) {
    if (!rows(t).length) return null;
    var L = S.life(), passed = rows(t).filter(CosmosStars.passedDiagnostic).map(function (r) { return r.star; }), short = S.shorts(t),
      known = S.starsOf(t).filter(function (s) { return passed.indexOf(s.id) >= 0 || L[s.id].stage === 3 && !L[s.id].fading && short.indexOf(s.id) < 0; }), n = next(t), a = n[0], on = Plan.next();
    var main = '<p class="lab">' + (S.start(t) ? 'Start here' : 'Next') + '</p><h2>' + esc(a.title) + '</h2><p class="why">' + [a.kind === 'learn' ? '' : a.why, a.len, a.pass].filter(Boolean).map(esc).join('<br>') + '</p>' + parts.gold(a) + '<div class="ors">' + n.slice(1).map(parts.other).join('') + '</div>';
    var list = function (h, l) { return l.length ? '<h3>' + h + '</h3><ul class="pts' + (known.length > 4 ? ' two' : '') + '">' + l.map(function (s) { var l = L[s.id]; return '<li><a href="#star/' + s.id + '">' + Art.stage(l) + '<span><b>' + esc(S.name(s.id)) + '</b><span>' + S.W.stage(l) + '</span></span>' + I('go') + '</a></li>'; }).join('') + '</ul>' : ''; };
    var side = list('What you already know', known.filter(function (s) { return L[s.id].stage === 3 && !L[s.id].fading; })) + list('What you partly know', known.filter(function (s) { return L[s.id].stage < 3 || L[s.id].fading; }));
    return parts.head('Diagnostic test', '<a href="#topic/' + t + '">' + Art.topic(t) + S.TOPICS[t] + '</a>', '<span class="tag">Finished</span>') + '<main class="wrap" id="main"><section class="panel result diag"><div class="dn' + (side ? '' : ' solo') + '"><div class="mn">' + main + '</div>' + (side ? '<div class="sd">' + side + '</div>' : Art.picture(a.star, t)) + '</div>' +
      '<div class="end">' + (S.story() && known.length ? '<a class="quiet" href="#galaxy/' + t + '">See it in your galaxy' + I('go') + '</a>' : '') + '<a class="line" href="' + (on ? '#plan">Your session' : '#topic/' + t + '">Back to ' + S.TOPICS[t]) + '</a></div></section></main>';
  }
  return { sisters: sisters, info: info, open: open, build: build, coming: coming, save: save, button: button, ask: ask, draw: draw };
})();
