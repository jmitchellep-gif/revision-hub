/* The panel beside the Map (John, 24 Dec: ChatGPT's panel with our changes, design-collaboration/reviews/2026-12-24-map-look-review-claude.md).
     #map            the whole course: how much is strong, the next step, then every topic and core skill group (on a phone this is the Map)
     #map/2          a topic: Learn, Quiz, Exam questions and Simulation, the suggested one open, then its key ideas
     #map/2/S17      one key idea and the same four things to do with it
     #map/s1[/K3]    a core skill group, or one of its skills
     #map/review     everything that is due for review
   Counts, states and order come from TopicMap.data() in map.js, so the panel and the galaxy always agree. */
window.TopicSpace = (function () {
  'use strict';
  var S = Stu, D = Dash, I = Art.icon, esc = function (t) { return QText.esc(String(t)).replace(/\S+ = \S+/g, '<span class="nw">$&</span>'); }, runs = [], opened = 0, tray = '', at = '', NAME = { learn: 'Learn', quiz: 'Quiz', exam: 'Exam questions', lab: 'Simulation' }, ICON = { learn: 'book', quiz: 'tick', exam: 'paper', lab: 'lab' };
  function count(n, w) { return n + ' ' + w + (n === 1 ? '' : 's'); }

  /* ---- parts every panel uses ---- */
  function back(go, words) { return '<a class="tp-b" href="#' + go + '">' + I('back') + words + '</a>'; }
  function dot(x) { return '<i class="m-d m-' + x.state + (x.due ? ' m-due' : '') + '"></i>'; }
  function word(x) { return { strong: 'strong', started: 'started', none: 'not started' }[x.state]; }
  /** How much is strong, started and not started, as one bar; its labels are the key to the marks in the lists. */
  function bar(g) {
    return '<div class="tp-sum"><div class="tp-bar" aria-hidden="true">' + ['strong', 'started', 'none'].map(function (k) { return g[k] ? '<i class="tp-' + k + '" style="flex:' + g[k] + '"></i>' : ''; }).join('') + '</div><ul>' +
      [['strong', 'Strong'], ['started', 'Started'], ['none', 'Not started']].map(function (k) { return '<li>' + dot({ state: k[0] }) + '<b>' + g[k[0]] + '</b> ' + k[1] + '</li>'; }).join('') + '</ul></div>';
  }
  /** The way to everything that is due. In a topic it is there for two or more, because a single one is already the suggested step. */
  function review(g) {
    return g.due < (g.t ? 2 : 1) ? '' : '<a class="tp-rv" href="#map/review">' + dot({ state: 'strong', due: 1 }) + '<span>' + g.due + ' to review</span>' + I('go') + '</a>';
  }
  /** One thing to do: a name, a line under it, and where it goes (an address, or a set of questions to start). cls: gold for the suggested one. */
  function item(name, note, go, cls) {
    var c = ' class="' + (cls || 'tp-i') + (go === 'none' ? ' tp-off' : '') + '"', half = go.run && Run.paused(go.run); if (half) note = 'Carry on from ' + Run.at(half).toLowerCase();
    var inner = '<b>' + esc(name) + '</b>' + (note ? '<small>' + note + '</small>' : '');
    if (go.href) return '<a' + c + ' href="' + go.href + '"' + (go.away ? ' target="_blank" rel="noopener"' : '') + '>' + inner + '</a>';
    if (go.act) return '<button' + c + ' data-act="' + go.act + '" data-t="' + go.t + '">' + inner + '</button>';
    if (go.run) { runs.push(go.run); return '<button' + c + ' data-tp="run" data-n="' + (runs.length - 1) + '">' + inner + '</button>'; }
    if (go.dash) return '<button' + c + ' data-dash="' + go.dash + '" data-n="' + go.n + '">' + inner + '</button>';
    return '<div' + c + '>' + inner + '</div>';
  }
  /** A list of key ideas or skills; the one that is open is marked. */
  function list(g, open, more) {
    return '<ul class="m-ls">' + g.ideas.map(function (x) { return '<li><a href="#map/' + (x.t || g.t) + '/' + x.id + '" data-id="' + x.id + '"' + (x.id === open ? ' aria-current="true"' : '') + '>' + dot(x) + '<span>' + esc(x.name) + (more ? '<small>' + more(x) + '</small>' : '') + '<span class="sr">, ' + word(x) + (x.due ? ', to review' : '') + '</span></span>' + (x.due && !more ? '<em>To review</em>' : I('go')) + '</a></li>'; }).join('') + '</ul>';
  }
  /** With the story on, the way to a topic's artefact up close, once it is found: when its first star is lit, or the first core skill star (LK_RULES in ../lightkeeper/artefacts.js). */
  function artefact(t) {
    if (!D.storyOn()) return ''; var a = (window.LK_ARTEFACTS || []).filter(function (a) { return a.t === (+t || 0); })[0], L = +t ? S.life() : D.coreLife();
    if (!a || !(+t ? S.starsOf(t).map(function (s) { return s.id; }) : Object.keys(L)).some(function (s) { return L[s].stage >= 2; })) return '';
    return '<a class="tp-art" href="../lightkeeper/artefact.html?a=' + a.id + '&from=map/' + t + '" title="' + esc(a.name) + '" aria-label="' + esc(a.name) + '"><img src="../lightkeeper/img/artefacts/thumb/' + a.id + '.webp" width="48" height="48" alt=""></a>';
  }
  function head(icon, name, extra) { return '<div class="m-hd">' + icon + '<h1>' + esc(name) + '</h1>' + (extra || '') + '</div>'; }

  /** How confident they are, and the way to change it. */
  function sure(where, m) { return '<a class="sc-ln tp-cf" href="#results/conf/' + where + '"><span>Confidence:</span><b>' + (m.mean == null ? 'Not rated' : m.mean.toFixed(1) + ' / 5') + '</b>' + I('go') + '</a>'; }

  /* ---- a topic ---- */
  function exams(t, k) { var c = ((window.COSMOS_EXAM_INDEX || {})[t] || {})[k]; return c ? c[LK_ROUTE === '4SD0' ? 1 : 0] : 0; }
  function paper(t, what) { return { href: S.examUrl(S.starsOf(t)[0].id).replace(/#.*$/, '#go/' + what), away: true }; }
  /** The timed topic review: one question on each specification point, then about as many exam marks, at the real exam's rate. */
  function reviewMins() { return Math.round(S.paperMins(36) / 5) * 5; }     // every topic review is 36 marks (the exam pages' COSMOS_REVIEW_MARKS)

  /** A quick check, five questions on each of up to three key ideas that have had their check (John, 24 Dec): due ones first, then the weakest. Every one of
      them can change (his rule: everything has an outcome). On a topic not started it is the diagnostic test. but: a key idea already offered on its own. */
  function quick(t, but) {
    var L = S.life(), F = D.facts(t).ideas, share = function (x) { return x.quiz ? x.quiz.got / x.quiz.of : 2; }, info = Diagnostic.info(t), l;
    if (info && (info.open || !Diagnostic.skipped(t) && !F.some(function (x) { return L[x.id].stage || L[x.id].tries; }))) return item('Diagnostic test', info.open ? 'Carry on' : 'Finds where to start', { act: info.open ? 'diagnostic-go' : 'diagnostic', t: t });
    l = F.filter(function (x) { return L[x.id].quick && !L[x.id].full && !S.resting(x.id); }).sort(function (a, b) { return !!b.due - !!a.due || share(a) - share(b); }).slice(0, 3);
    if (!l.length || l.length === 1 && l[0].id === but) return '';
    return item(l.length > 1 ? 'Mixed check' : 'Quick check', count(l.length, 'key idea') + ', ' + 5 * l.length + ' questions', { run: l.length === 1 ? { type: 'check', star: l[0].id } : { type: 'mixed', stars: l.map(function (x) { return x.id; }) } });
  }

  /** The next step on a topic and which of the four it belongs to: a review that is due, then where its diagnostic test says to start, then the lowest
      latest quiz, then the first key idea not started, then exam questions once everything is strong. */
  function next(t) {
    var L = S.life(), l = D.facts(t).ideas.filter(function (x) { return !S.resting(x.id); }), up = S.tasks().map(function (x) { return x.run && x.kind !== 'held' && (x.run.star || (x.run.stars || [])[0]); }).filter(function (s) { return s && S.by[s] && S.by[s].t === t; })[0], mine = function (a, b) { return (b.id === up) - (a.id === up); };
    var due = l.filter(function (x) { return x.due; }).sort(mine)[0], weak = S.start(t), low = l.filter(function (x) { return weak ? x.id === weak : x.quiz && L[x.id].stage < 3 && x.quiz.got / x.quiz.of < .9; }).sort(function (a, b) { return a.quiz.got / a.quiz.of - b.quiz.got / b.quiz.of || mine(a, b); })[0], x = due || low || l.filter(function (x) { return !x.quiz; })[0];
    if (!x) return { tile: 'exam', name: 'All ' + S.TOPICS[t] + ' questions', note: count(all(t), 'question'), go: paper(t, 'all') };
    var k = due ? 'review' : weak && low ? S.lesson(weak).kind : low && low.quiz.got / low.quiz.of >= .5 ? 'check' : 'learn', lab = !due && (k === 'check' || S.mine.learned[x.id] > ((S.lastCheck(x.id) || {}).t || 0)) && S.labFirst(x.id), n = S.name(x.id);
    if (lab && S.night) return { tile: 'quiz', star: x.id, name: 'Quiz: ' + n, note: S.checkLength(x.id) + ' questions', go: { href: lab.url.replace('mode=explore', 'mode=check') } };
    if (lab) return { tile: 'lab', star: x.id, name: lab.name, note: 'Ends with the quiz on ' + esc(n), go: { href: lab.url } };
    if (k === 'learn') return { tile: 'learn', star: x.id, name: 'Learn ' + n, note: S.learnMins(x.id) + ' min', go: { run: { type: 'learn', star: x.id } } };
    return { tile: 'quiz', star: x.id, name: (L[x.id].quick ? 'Quick check: ' : 'Check ') + n, note: S.checkLength(x.id) + ' questions' + (S.pass(x.id) ? ' · ' + S.pass(x.id) : ''), go: { run: { type: 'check', star: x.id } } };
  }
  function all(t) { return S.starsOf(t).reduce(function (a, s) { return a + exams(t, s.id); }, 0); }
  /** The diagnostic test, while the topic has one to take or to carry on with. */
  function placed(t) { var i = Diagnostic.info(t); return i ? item('Diagnostic test', i.open ? 'Carry on' : 'Finds where to start', { act: i.open ? 'diagnostic-go' : 'diagnostic', t: t }) : ''; }
  /** What is behind each of the four on a whole topic; the suggested step comes first, in gold. */
  function options(t, k, n) {
    var notes = window.COSMOS_NOTES && COSMOS_NOTES[t], lab = S.LABS.filter(function (l) { return l.t === t; })[0], done = Diagnostic.button(t);
    return (n.tile === k ? item(n.name, n.note, n.go, 'gold') : '') + ({
      learn: function () { return notes ? item('Topic notes', 'With a mind map', { href: '#notes/' + t }) + item('Flashcards', '', { href: '#cards/' + t }) : ''; },
      quiz: function () { var q = quick(t, n.star); return q + item('Topic review', 'Timed, ' + reviewMins() + ' min', { href: S.reviewUrl(t), away: true }) + (/#diagnostic/.test(done) ? item('Diagnostic result', '', { href: '#diagnostic/' + t }) : /data-act="diagnostic/.test(q) ? '' : placed(t)); },
      exam: function () { return (n.tile === 'exam' ? '' : item('All questions', count(all(t), 'question'), paper(t, 'all'))) + item('Make a test', '15 to 60 marks', { href: '#exams/test/' + t }); },
      lab: function () { return lab ? item(lab.n, '', { href: '../lightkeeper/sims/' + lab.f + '?route=' + LK_ROUTE }) : item('Under construction', '', 'none'); }
    })[k]();
  }
  /** Quiz always says what to press: when the suggested step is somewhere else, its first choice is the gold one. */
  function lead(html, k) { return k === 'quiz' && !/class="gold"/.test(html) ? html.replace(/^<(button|a)( class="[^"]*")?/, '<$1 class="gold"') : html; }
  function topic(g) {
    var t = g.t, F = D.facts(t), n = next(t), on = tray || n.tile, note = { learn: '', quiz: F.quiz == null ? '' : 'Average ' + F.quiz + '%', exam: F.marks.of ? F.marks.got + ' / ' + F.marks.of + ' marks' : '', lab: '' };
    return back('map', 'Whole course') + head('', g.name, artefact(t) + '<a class="tp-res" href="#results/quiz/' + t + '">Results</a>') + bar(g) + sure(t, F) + (window.StudentSchool ? StudentSchool.line(t) : '') + review(g) +
      '<div class="tp-four">' + ['learn', 'quiz', 'exam', 'lab'].map(function (k) { return '<button class="tp-t" data-tp="tray" data-k="' + k + '" aria-expanded="' + (k === on) + '">' + I(ICON[k]) + '<span><b>' + NAME[k] + '</b><small>' + (k === n.tile && k !== on ? 'Next step' : note[k]) + '</small></span></button>'; }).join('') + '</div>' +
      '<div class="tp-tray">' + (lead(options(t, on, n), on) || first(t)) + (on !== 'quiz' && !Diagnostic.skipped(t) && !g.ideas.some(function (x) { return x.state !== 'none'; }) ? placed(t) : '') + '</div>' + list(g);
  }
  /** A topic with no notes yet still has its key ideas to learn: the first that isn't strong. */
  function first(t) { var L = S.life(), s = S.starsOf(t).filter(function (s) { return L[s.id].stage < 3; })[0] || S.starsOf(t)[0]; return item('Learn ' + S.name(s.id), S.learnMins(s.id) + ' min', { run: { type: 'learn', star: s.id } }); }

  /* ---- one key idea ---- */
  function chip(where, level) { return '<a class="cfl" href="#results/conf/' + where + '">' + (level ? '<b class="r' + (level < 3 ? 'low' : level === 3 ? 'mid' : 'high') + '">' + level + '</b>Confidence' : 'Rate confidence') + '</a>'; }
  function tile(k, note, go, gold) { if (got4) got4.push({ k: k, name: NAME[k], note: note, go: go, gold: !!gold }); return item(NAME[k], note, go, 'tp-t' + (gold ? ' tp-f' : '')).replace(/><b>(.*?)<\/b>(<small>.*<\/small>)?</, function (x, b, s) { return '>' + I(ICON[k]) + '<span><b>' + b + '</b>' + (s || '') + '</span><'; }); }
  var got4 = null;
  /** The four things to do with a key idea or a core skill as data, for the strip along the top of an activity (frame/steps.js, a preview): where each goes, which is suggested, and its latest figure. */
  function acts(id) {
    var M = TopicMap.data(), x, g = M.topics.concat(M.skills).filter(function (g) { return g.ideas.some(function (y) { return y.id === id && (x = y); }); })[0], kept = runs, c = S.by[id] ? S.lastCheck(id) : D.skillChecks(id).pop(); if (!g) return null;
    got4 = []; try { (S.by[id] ? idea : core)(g, x); } finally { var l = got4; got4 = null; runs = kept; }
    return { name: x.name, home: 'map/' + g.t + '/' + id, acts: l.map(function (a) {
      var half = a.go.run && Run.paused(a.go.run), quiz = a.k === 'quiz', due = quiz && /^(Due|From)/.test(a.note);
      a.fact = half && half !== Run.now() ? 'Carry on' : quiz ? due ? a.note : c ? c.got + ' / ' + c.of : '' : a.k === 'learn' ? S.mine.learned[id] ? 'Done' : '' : a.k === 'exam' ? /marks$/.test(a.note) ? a.note : '' : ''; return a; }) };
  }
  /** The practicals the exam board names on this key idea, each a page of its own. */
  function practicals(id) { var l = window.Practicals ? Practicals.forStar(id) : []; return l.length ? '<div class="tp-tray tp-pr">' + l.map(function (p) { return item(p.name, 'Practical', { href: p.url }); }).join('') + '</div>' : ''; }
  function idea(g, x) {
    var t = g.t, id = x.id, L = S.life()[id], c = S.lastCheck(id), m = D.facts(t).ideas.filter(function (y) { return y.id === id; })[0].exam, lab = Pages.lab(t, id), own = lab && COSMOS_LAB_TESTS.indexOf(id) >= 0;
    var on = L.fading ? 'quiz' : L.stage === 3 ? 'exam' : (!c || c.got / c.of < .5) && !(S.mine.learned[id] > (c ? c.t : 0)) ? 'learn' : S.labFirst(id) && !S.night ? 'lab' : 'quiz', test = !own || L.stage === 3 || L.quick;
    if (S.start(t) === id && S.lesson(id).kind === 'learn') on = 'learn';
    return back('map/' + t, g.name) + head('', x.name) + '<div class="tp-is"><span>' + dot(x) + (x.due ? 'To review' : word(x).replace(/^./, function (a) { return a.toUpperCase(); })) + (c ? ' · last quiz ' + c.got + '/' + c.of : '') + '</span>' + chip(t + '/' + id, L.level) + '<a class="tp-res" href="#results/quiz/' + t + '/' + id + '">Results</a></div>' +
      '<div class="tp-four">' + tile('learn', S.learnMins(id) + ' min', { run: { type: 'learn', star: id } }, on === 'learn') +
      (!test ? tile('quiz', S.night ? '10 questions' : 'In the simulation', { href: lab.url.replace('mode=explore', 'mode=check') }, on === 'quiz') : L.stage === 3 && !L.fading ? tile('quiz', 'Due ' + S.date(L.due), 'none') : tile('quiz', S.checkLength(id) + ' questions', { run: { type: 'check', star: id } }, on === 'quiz')) +
      tile('exam', m.of ? m.got + ' / ' + m.of + ' marks' : count(exams(t, id), 'question'), paper(t, id), on === 'exam') +
      (lab ? tile('lab', esc(lab.name), { href: lab.url }, on === 'lab') : tile('lab', 'Under construction', 'none')) + '</div>' + practicals(id) + list(g, id);
  }

  /* ---- core skills ---- */
  function skill(g) {
    var k = +g.t.charAt(1);
    return back('map', 'Whole course') + head('', g.name, artefact(g.t) + '<a class="tp-res" href="#results/quiz/' + g.t + '">Results</a>') + bar(g) + sure(g.t, D.skill(k)) + review(g) + (D.coreNext(D.skill(k)) || item('Lessons', '', { href: D.coreUrl(g.ideas[0].id) })) + (D.coreTest() ? item('Diagnostic test', 'All the core skills', { href: D.coreTest() }) : '') + list(g);
  }
  function core(g, x) {
    var L = D.coreLife()[x.id], ex = Results.coreExams(x.id), c = D.skillChecks(x.id).pop(), url = D.coreUrl(x.id), learn = !x.due && (!c || c.got / c.of < .5);
    return back('map/' + g.t, g.name) + head('', x.name) + '<div class="tp-is"><span>' + dot(x) + (x.due ? 'To review' : word(x).replace(/^./, function (a) { return a.toUpperCase(); })) + (c ? ' · last quiz ' + c.got + '/' + c.of : '') + '</span>' + chip(g.t + '/' + x.id, L.level) + '<a class="tp-res" href="#results/quiz/' + g.t + '/' + x.id + '">Results</a></div>' +
      '<div class="tp-four">' + (url ? tile('learn', '', { href: url }, learn && L.stage < 3) + (L.wait ? tile('quiz', L.stage === 3 && L.due ? 'Due ' + S.date(L.due) : 'From tomorrow', 'none') : L.stage === 3 && !x.due ? tile('quiz', 'Due ' + S.date(L.due), 'none') : tile('quiz', (L.quick ? S.RULES.quick : S.RULES.check) + ' questions', { href: D.coreUrl(x.id, true) }, !learn)) : tile('learn', 'Under construction', 'none') + tile('quiz', 'Under construction', 'none')) + (ex ? tile('exam', 'In ' + S.TOPICS[ex.t], { href: ex.href, away: true }) : '') + '</div>' + list(g, x.id);
  }

  /* ---- PREVIEW (3 Jan 2027, after John: choosing a key idea only led to choosing again). One panel for a topic or a group of core skills: what to do next, then the key ideas.
     Pressing a key idea, here or on the galaxy, starts what it needs next, named at the end of its row; the one they have just been in (#map/2/S18) shows all four. ---- */
  function best(id) { var A = acts(id), l = A ? A.acts.filter(function (a) { return a.go !== 'none'; }) : []; return l.filter(function (a) { return a.gold; })[0] || l.filter(function (a) { return a.k === 'exam'; })[0] || l[0]; }
  function press(go, inner, cls) { var c = ' class="' + cls + '"'; if (go === 'none') return '<span' + c + '>' + inner + '</span>'; if (go.run) { runs.push(go.run); return '<button' + c + ' data-tp="run" data-n="' + (runs.length - 1) + '">' + inner + '</button>'; } return '<a' + c + ' href="' + go.href + '"' + (go.away ? ' target="_blank" rel="noopener"' : '') + '>' + inner + '</a>'; }
  function row(g, x, open) {
    var b = best(x.id), A = open && acts(x.id).acts, c = A && (S.by[x.id] ? S.life() : D.coreLife())[x.id];
    return '<li data-id="' + x.id + '"' + (open ? ' class="on" aria-current="true"' : '') + '>' + press(b ? b.go : 'none', dot(x) + '<span>' + esc(x.name) + '<span class="sr">, ' + word(x) + (x.due ? ', to review' : '') + '</span></span><em>' + (!b ? '' : b.fact === 'Carry on' ? 'Carry on' : x.due && b.k === 'quiz' ? 'Review' : b.name) + '</em>' + I('go'), 'tp-row') +
      (A ? '<div class="tp-do">' + A.map(function (a) { return press(a.go, '<b>' + a.name + '</b>' + (a.fact || a.go === 'none' ? '<small>' + esc(a.fact || a.note) + '</small>' : ''), 'tp-a' + (a.go === 'none' ? ' tp-off' : '')); }).join('') + '</div>' + (S.by[x.id] ? practicals(x.id) : '') + '<div class="tp-ln">' + chip(g.t + '/' + x.id, c && c.level) + '<a class="tp-res" href="#results/quiz/' + g.t + '/' + x.id + '">Results</a></div>' : '') + '</li>';
  }
  function one(g, x) {
    var sk = !!g.t.charAt, t = g.t, more, n, lk = function (name, go) { return press(go, name, 'tp-w'); };
    if (sk) { var k = +t.charAt(1); n = D.coreNext(D.skill(k)); more = D.coreTest() ? lk('Diagnostic test', { href: D.coreTest() }) : ''; }
    else { var w = next(t), i = Diagnostic.info(t); n = item(w.name, w.note, w.go, 'gold');
      more = (window.COSMOS_NOTES && COSMOS_NOTES[t] ? lk('Notes', { href: '#notes/' + t }) + lk('Flashcards', { href: '#cards/' + t }) : '') + lk('Topic review', { href: S.reviewUrl(t), away: true }) + lk('All questions', paper(t, 'all')) + lk('Make a test', { href: '#exams/test/' + t }) +
        (i ? '<button class="tp-w" data-act="' + (i.open ? 'diagnostic-go' : 'diagnostic') + '" data-t="' + t + '">Diagnostic test</button>' : ''); }
    return back('map', 'Whole course') + head('', g.name, artefact(t) + '<a class="tp-res" href="#results/quiz/' + t + '">Results</a>') + bar(g) + (x ? '' : n || '') + review(g) +
      '<ul class="m-ls tp-ls">' + g.ideas.map(function (y) { return row(g, y, x && y.id === x.id); }).join('') + '</ul><div class="tp-wh">' + more + '</div>' + (sk || !window.StudentSchool ? '' : StudentSchool.line(t));
  }
  /* a star, or its name on the galaxy, does what its row does */
  if (S.night) document.addEventListener('click', function (e) {
    var a = e.target.closest('.m-l a[href^="#map/"]'), m = a && /^#map\/\w+\/([SK]\d+)$/.exec(a.getAttribute('href')), b = m && best(m[1]); if (!b || e.metaKey || e.ctrlKey) return; e.preventDefault(); e.stopPropagation();
    if (b.go.run) return Run.start(b.go.run); var l = document.createElement('a'); l.href = b.go.href; if (b.go.away) l.target = '_blank'; document.body.appendChild(l); l.click(); l.remove();
  }, true);

  /* ---- everything ---- */
  var VERB = { learn: 'Learn ', check: 'Check ', review: 'Quick check: ', mixed: 'Review ', improve: 'Improve ', exam: 'Exam questions: ', diagnostic: 'Diagnostic test: ', lab: '', paper: '' };
  /** The step Home would start with, and its place in the plan, or null. Home asks a new student to pick a topic instead, and here the list below does that. */
  function first1() {
    var g = Plan.live(); if (!g && Plan.choosing() && !Object.keys(S.mine.ratings).length) return null;     // once they have rated something, the plan knows where to start: with a lesson
    var l = g ? g.steps : Plan.plan(), n = -1; l.some(function (s, i) { if ((!g || i >= g.i) && s.k !== 'rest' && s.k !== 'end') { n = i; return true; } return false; }); if (n < 0) return null;
    var s = l[n], ids = s.run && (s.run.stars || s.run.star && [s.run.star]) || (s.star ? [s.star] : []); return { n: n, s: s, ids: ids, name: s.over ? s.title : (s.k === 'mixed' && ids.length === 1 ? VERB.review : VERB[s.k] || '') + s.name };
  }
  /** The quiz or lesson left half way most recently, wherever it was started. */
  function left() { var r = Run.all()[0]; return r ? { r: r, ids: r.stars || (r.star ? [r.star] : []), name: r.type === 'diagnostic' ? S.TOPICS[r.t] + ' diagnostic test' : r.type === 'mixed' ? Run.title(r) + ': ' + r.stars.map(S.name).join(', ') : r.type === 'improve' ? S.point(r.pt) : Run.title(r) } : null; }
  function step(words) { var c = words && left(), x = first1(); return c ? '<p class="lab">Carry on</p>' + item(c.name, Run.at(c.r), { dash: 'carry', n: 0 }, 'gold') : !x ? '' : (words ? '<p class="lab">Next step</p>' : '') + item(x.name, words ? x.s.m + ' min' : '', { dash: 'open', n: x.n }, 'gold'); }
  /** The same step for the story Home (home.js), which shows it as its own next step. why = the reason in a sentence. */
  function now() {
    var x = first1(), T = x && Plan.following(), one = x && x.ids.length === 1 && S.by[x.ids[0]]; if (!x) return null;
    return { k: x.s.k, over: x.s.over, m: x.s.m, t: x.s.t || (S.by[x.ids[0]] || {}).t || 0, ids: x.ids, name: x.name, why: T && T.topic && one && one.t === T.topic ? 'Your ' + S.TOPICS[T.topic] + ' test is ' + (T.days === 0 ? 'today' : T.days === 1 ? 'tomorrow' : 'on ' + S.date(T.t)) + '.' : x.ids.length > 1 ? x.ids.map(S.name).join(', ') + '.' : one && /^(mixed|review)$/.test(x.s.k) ? S.task('review', one.id).why + '.' : x.s.why ? x.s.why.replace(/\.?$/, '.') : '' };
  }
  /** For the story Home: what was left half way, and each core skill's figure as My results has it (quizzes, or exam questions until there is one). */
  function carry() { var c = left(); return c ? { t: c.r.t || (S.by[c.ids[0]] || {}).t || 0, ids: c.ids, name: c.name, at: Run.at(c.r), m: Math.max(1, Math.round((c.r.steps.length - Object.keys(c.r.done).length) / 2)) } : null; }
  function skills() {
    var A = [1, 2, 3, 4].map(D.skill), by = A.some(function (m) { return m.quiz != null; }) ? 'quiz' : 'exam', v = A.map(function (m) { return m[by]; }), got = v.filter(function (x) { return x != null; });
    return { by: by, v: v, low: got.length ? v.indexOf(Math.min.apply(null, got)) : -1 };
  }
  function begin() { var x = first1(); if (x) D.open(x.n); return !!x; }
  function course(M) {
    var A = M.topics, sum = A.reduce(function (o, g) { ['strong', 'started', 'none', 'due'].forEach(function (k) { o[k] += g[k]; }); return o; }, { strong: 0, started: 0, none: 0, due: 0 }); sum.due += M.skills.reduce(function (n, g) { return n + g.due; }, 0);
    function row(g) { return '<a href="#map/' + g.t + '"><b>' + g.name + '</b><small>' + g.strong + ' of ' + g.of + ' strong</small>' + (g.due ? '<em>' + g.due + ' to review</em>' : '') + '</a>'; }
    return head('', 'Whole course', review(sum)) + bar(sum) + step(true) + '<div class="tp-all"><h2>Topics</h2><div>' + A.map(row).join('') + '</div><h2>Core skills</h2><div class="tp-sk">' + M.skills.map(row).join('') + '</div></div>';
  }
  function due(M) {
    var l = []; M.topics.concat(M.skills).forEach(function (g) { g.ideas.forEach(function (x) { if (x.due) l.push(Object.assign({ t: g.t, where: g.name }, x)); }); });
    var mix = l.filter(function (x) { return S.by[x.id] && !S.resting(x.id); }).slice(0, 3).map(function (x) { return x.id; }), one = l[0];
    return back('map', 'Whole course') + head('', l.length ? 'To review' : 'Nothing to review') + (!l.length ? '' : mix.length > 1 ? item('Review ' + mix.length + ' key ideas', 5 * mix.length + ' questions', { run: { type: 'mixed', stars: mix } }, 'gold') : mix.length ? item('Quick check: ' + S.name(mix[0]), S.checkLength(mix[0]) + ' questions', { run: { type: 'check', star: mix[0] } }, 'gold') : D.coreUrl(one.id) ? item('Quick check: ' + one.name, '', { href: D.coreUrl(one.id, true) }, 'gold') : '') + list({ ideas: l }, '', function (x) { return x.where; });
  }

  /** M: TopicMap.data(); v: { topic, idea, review } as the galaxy is given it. */
  function panel(M, v) {
    var here = v.topic + ''; if (here !== at) { tray = ''; at = here; } runs = [];
    var g = v.topic && M.topics.concat(M.skills).filter(function (g) { return g.t === v.topic; })[0], x = g && v.idea && g.ideas.filter(function (x) { return x.id === v.idea; })[0];
    setTimeout(function () { var l = document.querySelector('.m-r .m-ls'), a = l && l.querySelector('[aria-current]'); if (a && l.scrollHeight > l.clientHeight) l.scrollTop = a.offsetTop - l.clientHeight / 2 + a.offsetHeight / 2; });
    return '<section class="m-r' + (g && g.t.charAt ? ' m-rs' : '') + '" aria-live="polite">' + (v.review ? due(M) : !g ? course(M) : S.night ? one(g, x) : g.t.charAt ? x ? core(g, x) : skill(g) : x ? idea(g, x) : topic(g)) + '</section>';
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-tp]'); if (!b) return;
    if (b.dataset.tp === 'run') return Run.start(runs[+b.dataset.n]);
    /* the one already open: pressing it does its first thing, as it would on a key idea (2 Jan 2027: Learn on a new topic seemed to do nothing) */
    if (b.getAttribute('aria-expanded') === 'true') { var go1 = Date.now() - opened > 500 && document.querySelector('.tp-tray>a,.tp-tray>button'); if (go1) go1.click(); return; }
    opened = Date.now(); tray = b.dataset.k; Pages.draw(); var f = document.querySelector('.tp-t[data-k=' + tray + ']'); if (f) f.focus({ preventScroll: true });
  });
  return { panel: panel, acts: acts, step: step, now: now, carry: carry, skills: skills, begin: begin, next: function (t) { var n = next(t); return item(n.name, '', n.go, 'gold'); } };     // the same next step on My results
})();
