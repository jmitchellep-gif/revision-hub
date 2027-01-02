/* The pages: Home, topics, a topic, a star, rating, results, and the lists of exam questions, labs and skills. The address after # says which. */
window.Pages = (function () {
  'use strict';
  var esc = QText.esc, I = Art.icon, S = Stu, $ = function (q) { return document.querySelector(q); };
  var LV = ["Can't do it yet", 'Can do parts of it', 'Can do it with notes or help', 'Can do it from memory', 'Exam-ready'];
  function link(go, inner, cls) { return '<a class="' + (cls || '') + '" href="' + go + '">' + inner + '</a>'; }
  function count(n, w) { return n + ' ' + w + (n === 1 ? '' : 's'); }

  /* ---- shared parts ---- */
  function bar(on) {
    if (window.Dash) { $('#bar').innerHTML = Dash.bar(on); return; }
    var L = [['home', 'Home'], ['topics', 'Topics']].concat(S.story() ? [['galaxy', 'Galaxy']] : [], [['exams', 'Exam questions'], ['labs', 'Labs'], ['skills', 'Skills'], ['plan', 'Plan']]);
    $('#bar').innerHTML = '<a class="brand" href="#home">' + Art.LOGO + 'Cosmos</a><nav class="nav" aria-label="Main">' + L.map(function (x) { return '<a href="#' + x[0] + '"' + (on === x[0] ? ' aria-current="page"' : '') + '>' + x[1] + '</a>'; }).join('') + '</nav>' +
      '<div class="me"><button class="line tools" data-act="tools">' + I('calc') + 'Tools</button><button class="who" data-act="me" aria-expanded="false">' + esc(S.who) + I('down') + '</button><button class="who more" data-act="nav" aria-expanded="false">Menu' + I('menu') + '</button></div>';
  }
  /** One box for marks: solid once there is enough to judge, pale with the number of answers before that, a dash for nothing. */
  function box(b, label, cls) {
    var c = 'none', t = '–', say = 'nothing yet';
    if (b.state === 'early') { var n = b.few ? b.few + ' ' + S.W.star(b.few) : count(b.answers, 'answer'); c = 'early'; t = '<i class="b' + TeacherRules.band(b.pct) + '"></i>' + n; say = 'early result, ' + n; }
    if (b.state === 'judged') { c = 'b' + TeacherRules.band(b.pct); t = b.pct + '%'; say = t; }
    return '<span class="bx ' + c + ' ' + (cls || '') + '" role="img" aria-label="' + esc(label + ', ' + say) + '">' + t + '</span>';
  }
  function track(n, of) { return '<span class="lit"><span class="trk"><i style="width:' + 100 * n / of + '%"></i></span><span class="n">' + n + '/' + of + '</span></span>'; }
  function gold(t, words) {
    var inner = words || (t.run && Run.paused(t.run) ? 'Carry on' : t.btn); inner = '<span>' + esc(inner) + '</span>' + I('arrow');
    if (t.href) return link(t.href, inner, 'gold'); if (t.go) return link(t.go, inner, 'gold');
    return '<button class="gold" ' + (t.act ? 'data-act="' + t.act + '"' : t.resume ? 'data-act="resume"' : 'data-run="' + put(t.run) + '"') + '>' + inner + '</button>';
  }
  var runs = []; function put(r) { runs.push(r); return runs.length - 1; }
  function other(t) {
    var inner = '<span>' + esc(t.or) + '</span>' + I('go');
    return t.href || t.go ? link(t.href || t.go, inner, 'or') : '<button class="or" ' + (t.act ? 'data-act="' + t.act + '"' : 'data-run="' + put(t.run) + '"') + '>' + inner + '</button>';
  }
  function head(title, trail, extra, small) { return '<header class="top' + (small ? ' small' : '') + '">' + Art.sky() + '<div class="wrap">' + (trail ? '<nav class="trail" aria-label="Where you are">' + trail + '</nav>' : '') + '<div class="tt"><h1 tabindex="-1">' + title + '</h1>' + (extra || '') + '</div></div></header>'; }
  function nextGlyph(t) { var L = t.star && S.life()[t.star]; return t.kind === 'mixed' ? Art.stage({ fading: true }) : L ? Art.stage(L) : Art.stage({ stage: 0 }); }

  /* ---- Home ---- */
  function rows(full) {
    var h = '<div class="tb ' + (full ? 'full' : 'home') + '" role="table"><div class="tr th" role="row"><span role="columnheader">Topics</span><span role="columnheader">' + S.W.lit() + '</span><span role="columnheader">Confidence</span><span role="columnheader">Exam questions</span>' + (full ? '<span role="columnheader">Teacher marks</span>' : '') + '<span></span></div>';
    for (var t = 1; t <= 8; t++) { var m = S.topic(t), n = S.TOPICS[t];
      h += '<a class="tr" role="row" href="#topic/' + t + '"><span class="nm" role="cell">' + Art.topic(t) + n + '</span><span role="cell" data-l="' + S.W.lit() + '">' + track(m.lit, m.of) + '</span><span role="cell" data-l="Confidence">' + Art.dots(m.conf, n + ' confidence') + '</span><span role="cell" data-l="Exam questions">' + box(m.exam, n + ' exam questions') + '</span>' + (full ? '<span role="cell">' + box(m.teacher, n + ' teacher marks') + '</span>' : '') + I('go') + '</a>'; }
    return h + '</div>';
  }
  function rail() {
    var e = S.exams(), done = S.LABS.filter(function (l) { return S.base.labs[l.t]; }), nl = S.LABS.filter(function (l) { return !S.base.labs[l.t]; })[0], sk = S.base.skills, low = sk.indexOf(Math.min.apply(null, sk));
    function r(go, ic, n, d) { return '<a href="' + go + '">' + I(ic) + '<span><b>' + n + '</b><span>' + d + '</span></span>' + I('go') + '</a>'; }
    return '<nav class="rail" aria-label="More to do">' + r('#exams', 'paper', 'Exam questions', e.of ? e.got + ' of ' + e.of + ' marks · ' + S.date(e.last) : 'None tried yet') +
      r('#labs', 'lab', 'Labs', done.length + ' of ' + S.LABS.length + ' done' + (nl ? ' · Next: ' + nl.n : '')) + r('#skills', 'skill', 'Skills', 'Work on: ' + S.SKILLS[low]) + '</nav>';
  }
  function scene() { return '<div class="scene ' + (S.story() ? 'dawn' : 'day') + '">' + (S.story() ? '<picture><source media="(max-width:760px)" srcset="img/home-sunrise-phone.webp"><img src="img/home-sunrise.webp" alt=""></picture>' : Art.sky()) + '</div>'; }
  function home() {
    var t = S.three(), a = t[0], full = /[?&]home=full/.test(location.search);
    return scene() +
      '<main class="wrap" id="main"><h1 class="sr">Home</h1><section class="panel home"><div class="nx"><p class="lab">' + nextGlyph(a) + (a.label ? esc(a.label) : 'Next') + '</p><h2>' + esc(a.title).replace(/\S+-\S+/g, '<span class="nw">$&</span>') + '</h2><p class="why">' + esc(a.why) + (a.len ? '<br>' + esc(a.len) : '') + (a.pass ? '<br>' + esc(a.pass) : '') + '</p>' + gold(a) + '<div class="ors">' + t.slice(1).map(other).join('') + '</div></div>' +
      '<div class="tpc"><button class="fold" data-act="fold" aria-expanded="false">' + I('book') + '<b>Topics</b>' + I('down') + '</button>' + rows(full) + '</div>' + rail() + '</section>' + key() + '</main>';
  }
  function key() { return '<ul class="key"><li><i class="b0"></i>Under 40%</li><li><i class="b1"></i>40–59%</li><li><i class="b2"></i>60–79%</li><li><i class="b3"></i>80% or more</li><li><i class="e"><i></i></i>Early result</li></ul>'; }
  function topics() { return head('Topics', '', '', true) + '<main class="wrap" id="main"><section class="panel pad">' + rows(true) + key() + '</section></main>'; }

  /* ---- one topic ---- */
  function topic(t) {
    var m = S.topic(t), L = S.life(), n = S.TOPICS[t], first = S.start(t), sugg = first ? S.lesson(first) : S.tasks().filter(function (x) { return x.star && S.by[x.star].t === t && x.run; })[0];
    var list = S.starsOf(t).map(function (s, i) { return { s: s, i: i, r: S.latest(s.id) }; }).sort(function (a, b) {
      if (sugg && a.s.id === sugg.star) return -1; if (sugg && b.s.id === sugg.star) return 1;
      return (a.r.pct == null ? 999 : a.r.pct) - (b.r.pct == null ? 999 : b.r.pct) || a.i - b.i; });
    var part = function (h, b, d) { return '<div><h2>' + h + '</h2>' + b + (d ? '<p>' + d + '</p>' : '') + '</div>'; };
    var early = function (b) { return b.state === 'early' ? b.pct + '% so far, from ' + count(b.answers, 'mark') : ''; };
    var h = head(Art.topic(t) + n, '', window.COSMOS_NOTES && COSMOS_NOTES[t] ? '<div class="res2">' + link('#notes/' + t, 'Topic notes', 'line') + link('#cards/' + t, 'Flashcards', 'line') + '</div>' : '') + '<main class="wrap" id="main"><section class="panel"><div class="four">' +
      part(S.W.lit(), track(m.lit, m.of), m.fading ? m.fading + (S.story() ? ' fading' : ' due for review') : '') + part('Confidence', Art.dots(m.conf, 'Confidence'), m.rated && m.rated < m.of ? m.rated + ' of ' + m.of + ' rated' : '') +
      part('Exam questions', box(m.exam, 'Exam questions', 'l'), early(m.exam) || (m.exam.pct != null ? m.exam.got + ' of ' + m.exam.answers + ' marks' : '')) + part('Teacher marks', box(m.teacher, 'Teacher marks', 'l'), early(m.teacher) || (m.teacher.t ? S.date(m.teacher.t) : '')) + '</div>' +
      '<div class="hd"><h2>' + (S.story() ? 'Stars' : 'Key ideas') + (S.stretch(t) ? '<small>' + S.stretch(t) + '</small>' : '') + '</h2>' + Diagnostic.button(t) + '<a class="line" href="#rate/' + t + '"><span>Rate <span class="xt">your </span>confidence</span></a><a class="line" href="' + S.reviewUrl(t) + '">Review ' + n + '</a></div>' +
      '<div class="tb stars" role="table"><div class="tr th" role="row"><span role="columnheader">' + (S.story() ? 'Star' : 'Key idea') + '</span><span role="columnheader">Stage</span><span role="columnheader">Confidence</span><span role="columnheader">Latest result</span><span></span></div>' +
      list.map(function (x) { var g = sugg && sugg.star === x.s.id, l = L[x.s.id];
        return '<div class="tr' + (g ? ' first' : '') + '" role="row"><span class="nm" role="cell"><a class="hit" href="#star/' + x.s.id + '">' + esc(S.name(x.s.id)) + '</a></span><span class="sgc" role="cell">' + Art.stage(l) + S.W.stage(l) + '</span><span role="cell">' + Art.dots(l.level, 'Confidence') + '</span><span role="cell">' + box(x.r, 'Latest result') + '</span>' + (g ? '<span class="go">' + gold(sugg, sugg.kind === 'review' ? 'Review' : sugg.kind === 'learn' ? 'Learn' : sugg.kind === 'improve' ? 'Improve' : 'Check') + '</span>' : I('go')) + '</div>'; }).join('') + '</div>' + key() + '</section></main>';
    return h;
  }

  /* ---- one star ---- */
  function rate(level, key, small) {
    return '<div class="rate' + (small ? ' sm' : '') + '" role="radiogroup" aria-label="Confidence">' + LV.map(function (w, i) { return '<div><button role="radio" class="r' + (i < 2 ? 'low' : i === 2 ? 'mid' : 'high') + '" data-rate="' + (i + 1) + '" data-key="' + key + '" aria-checked="' + (level === i + 1) + '" aria-label="' + (i + 1) + ', ' + w + '">' + (i + 1) + '</button>' + (small ? '' : '<span>' + w + '</span>') + '</div>'; }).join('') + '</div>';
  }
  /** One rating as it stands, opening the place it is changed. */
  function rated(level, id, t) { return '<a class="cfl" href="#results/conf/' + t + '/' + id + '">' + (level ? '<b class="r' + (level < 3 ? 'low' : level === 3 ? 'mid' : 'high') + '">' + level + '</b>' + LV[level - 1] : 'Not rated') + I('pen') + '</a>'; }
  function path(L) {     // the four stages, with where this star is now
    var words = S.story() ? CosmosStars.STAGES : CosmosStars.PLAIN, now = L.stage || (!S.story() && (L.tries || L.tested) ? 1 : 0), at3 = [0, 1, 1, 2];
    if (window.Dash) { words = [words[0], words[1], words[3]]; now = at3[now]; }     // three stages, in the same words as the Map and My results
    return '<ol class="path' + (S.story() ? '' : ' flat') + '" aria-label="Stages">' + words.map(function (w, i) { var at = i === now; return '<li class="' + (at ? 'at' : i < now ? 'past' : '') + '"' + (at ? ' aria-current="step"' : '') + '>' + (S.story() ? Art.night : Art.stage)({ stage: window.Dash && i === 2 ? 3 : i, fading: at && L.fading }) + '<span>' + w + '</span></li>'; }).join('') + '</ol>';
  }
  function star(id) {
    var s = S.by[id], L = S.life()[id], t = S.task(L.fading ? 'review' : 'check', id, L.fading ? (L.failed ? 'missed' : 'due') : L.stage === 2 ? 'raise' : ''), c = S.lastCheck(id), P = S.mine.open, lab = Pages.lab(s.t, id);
    var ex = S.onStar(id).filter(function (r) { return r.kind === 'Exam question'; }), g = 0, o = 0; ex.forEach(function (r) { g += r.got; o += r.of; });
    var weak = S.mine.weak.filter(function (w) { return w.star === id; })[0];
    var open = P && P.star === id && P.step !== 'practise' ? P.step : weak || window.Dash && !L.tries && !L.stage || (L.stage < 2 && L.tries && L.pct < 50) || S.shorts(s.t).indexOf(id) >= 0 && S.lesson(id).kind === 'learn' ? 'learn' : L.stage === 3 && !L.fading ? 'exam' : 'check';
    function step(k, name, inner) { var on = open === k; return '<section class="step' + (on ? ' on' : '') + '"><h2><button data-step="' + k + '" data-star="' + id + '" aria-expanded="' + on + '">' + I('go') + name + '</button></h2>' + (on ? k === 'check' ? '<div class="in">' + inner + '</div>' : '<div class="in art"><div>' + inner + '</div>' + Art.picture(id, s.t) + '</div>' : '') + '</section>'; }
    var facts = function (a) { return '<p class="why">' + a.filter(Boolean).map(esc).join('<br>') + '</p>'; };
    var learn = weak ? facts([S.point(weak.pt), S.improve(weak).why]) + gold(S.improve(weak)) + '<button class="quiet" data-run="' + put({ type: 'learn', star: id }) + '">All of ' + esc(S.name(id)) + '</button>' :
      '<ul class="plain">' + s.pts.map(function (p) { return '<li>' + esc(S.point(p)) + '</li>'; }).join('') + '</ul>' + gold({ btn: 'Start learning', run: { type: 'learn', star: id } });
    if (lab) learn += link(lab.url, esc(lab.name) + ' in the ' + S.TOPICS[s.t] + ' Lab' + I('go'), 'quiet');
    var due = L.stage === 3 && !L.fading ? 'Next review ' + S.date(L.due) : '';
    var chk = facts([c ? (c.kind === CosmosStars.DIAGNOSTIC ? 'Your diagnostic test was ' : 'Your last quiz was ') + c.got + '/' + c.of + ' ' + S.when(c.t) : 'No quizzes yet', S.stretch(id), due, L.full ? 'Two checks done today, so another is practice' : '', S.questions(S.checkLength(id)), S.pass(id)]) + gold(t.kind === 'lab' ? t : { btn: 'Start the check', run: { type: 'check', star: id } });
    var exm = facts([o ? g + ' of ' + o + ' marks so far' : 'None tried yet']) + gold({ btn: 'Open the questions', href: S.examUrl(id) });
    return head(esc(S.name(id)), '<a href="#topic/' + s.t + '">' + Art.topic(s.t) + S.TOPICS[s.t] + '</a>', '<span class="tag">' + Art.stage(L) + S.W.stage(L) + '</span>') +
      '<main class="wrap" id="main"><section class="panel star"><div class="cf"><h2>Confidence</h2>' + (window.Dash ? rated(L.level, id, s.t) : rate(L.level, id)) + (window.Dash ? link('#results/quiz/' + s.t + '/' + id, 'Your results' + I('go'), 'quiet res') : '<button class="quiet res" data-act="results" data-star="' + id + '">Your results' + I('go') + '</button>') + '</div>' +
      step('learn', 'Learn', learn) + step('check', 'Check', '<div class="ck"><div>' + chk + '</div>' + path(L) + '</div>') + step('exam', 'Exam questions', exm) + '</section></main>';
  }
  function lab(t, id) { return S.lab(id); }
  function rating(t) {
    var L = S.life(), st = S.starsOf(t);
    return head(S.TOPICS[t], '<a href="#topic/' + t + '">' + Art.topic(t) + S.TOPICS[t] + '</a>').replace('<h1 tabindex="-1">' + S.TOPICS[t], '<h1 tabindex="-1">Rate your confidence') +
      '<main class="wrap" id="main"><section class="panel pad rt"><ol class="ky">' + LV.map(function (w, i) { return '<li><b class="r' + (i < 2 ? 'low' : i === 2 ? 'mid' : 'high') + '">' + (i + 1) + '</b>' + w + '</li>'; }).join('') + '</ol>' +
      st.map(function (s) { return '<div class="rr"><b>' + esc(S.name(s.id)) + '</b>' + rate(L[s.id].level, s.id, true) + '</div>'; }).join('') + '<div class="end">' + (Plan.live() ? '<button class="blue" data-pl="rated" data-t="' + t + '">Done</button>' : link('#topic/' + t, 'Done', 'blue')) + '</div></section></main>';
  }

  /* ---- result ---- */
  function pips(marks, of) { var h = ''; for (var i = 0; i < of; i++) h += '<i class="' + (marks[i] ? 'y' : i < marks.length ? '' : 'skip') + '">' + (marks[i] ? I('tick') : '') + '</i>'; return h; }
  /** r = the quiz just done, {got, of} */
  function change(id, b, r) {
    var L = S.life()[id], story = S.story(), a = story ? (L.stage === 2 ? 'an ' : 'a ') : '', nm = (story ? CosmosStars.STAGES : CosmosStars.PLAIN)[L.stage].toLowerCase(), next = L.due && !L.fading ? 'Next review ' + S.date(L.due) : '';
    if (b.fading && !L.fading) return ['up', story ? 'Restored' : 'Strong again', next];
    if (b.fading) return ['', 'Review still due', Math.ceil(5 * S.RULES.review / 100) + '/5 ' + (story ? 'restores it. It stays lit until then' : 'keeps it strong')];
    /* an extra quiz on a strong idea is practice, so a low score changes nothing: say so, not just "Strong" (newcomer walk-through, 31 Dec) */
    if (L.stage === 3 && b.stage === 3 && r && r.got < r.of * S.RULES.review / 100) return ['', story ? 'Still a main-sequence star' : 'Still strong', 'A low score in extra practice doesn\u2019t change it' + (next ? '. ' + next : '')];
    if (L.stage === 3) return b.stage < 3 ? ['up', 'Now ' + a + nm, next] : ['', story ? 'Main-sequence star' : 'Strong', next];
    if (b.full) return ['', 'Practice', 'Two checks already done today'];
    if (L.stage === 2) return [L.stage > b.stage ? 'up' : '', (L.stage > b.stage && !(window.Dash && b.stage) ? 'Now ' : 'Still ') + a + nm, S.then(id)];
    return ['', story ? 'Not lit yet' : 'Started', S.then(id)];
  }
  function result() {
    var r = S.last; if (!r) try { r = S.last = JSON.parse(sessionStorage.getItem('cs-last-' + S.id)); } catch (e) {}
    if (!r) { location.replace('#home'); return ''; }
    Plan.after(r); var on = Plan.next(), onGold = on && '<button class="gold" data-pl="go"><span>' + (on.k === 'end' ? window.Dash && Dash.ideas().length ? 'Review confidence' : 'Finish session' : on.k === 'rest' ? 'Take a break' : 'Carry on') + '</span>' + I('arrow') + '</button>';
    var L = S.life(), one = r.star && r.type === 'check', lost = r.pts.filter(function (p) { return p.lost; }), next, side = '', big = '', isCheck = r.type === 'check' || r.type === 'mixed';
    var weak = isCheck ? lost.filter(function (p) { return S.mine.weak.some(function (w) { return w.pt === p.pt; }); }).slice(0, 3) : [];
    var name = r.type === 'mixed' ? Run.title(r) : r.type === 'improve' ? S.point(r.pt) : S.name(r.star);
    if (weak.length) {
      var w = weak[0], x = S.improve(w);
      big = '<p class="lab">' + (lost.length > 1 && lost[1].lost === w.lost && lost[0].lost === w.lost ? 'Improve next' : 'Most marks lost') + '</p><h2>' + esc(S.point(w.pt)) + '</h2><p class="why">' + (w.of === 1 ? '1 mark lost' : w.lost + ' of ' + w.of + ' marks lost') + (r.type === 'mixed' ? ' · ' + esc(S.name(w.star)) : '') + '</p>' + gold(x) + (on && on.pt === w.pt ? '<button class="or" data-pl="past"><span>' + (on.then.k === 'end' ? 'Or finish your session' : 'Or carry on: ' + esc(on.then.title)) + '</span>' + I('go') + '</button>' : on ? '<button class="or" data-pl="go"><span>' + (on.k === 'end' ? 'Or finish your session' : 'Or carry on: ' + esc(on.title)) + '</span>' + I('go') + '</button>' : window.Dash && S.labFirst(w.star) ? link(S.lab(w.star).url, '<span>Or open the ' + esc(S.lab(w.star).name) + ' simulation</span>' + I('go'), 'or') : '');
    } else if (on && on.k === 'end') {
      big = '<h2>That was the last step</h2>' + onGold;
    } else if (on) {
      big = '<p class="lab">Next in your session' + (on.k === 'end' ? '' : ' · ' + on.m + ' min') + '</p><h2>' + esc(on.title) + '</h2><p class="why">' + esc(on.why) + '</p>' + onGold;
    } else {
      var again = r.type !== 'check' && r.type !== 'mixed' && r.star && !(L[r.star].stage === 3 && !L[r.star].fading) && !L[r.star].full;
      next = again ? S.task(L[r.star].fading ? 'review' : 'check', r.star, L[r.star].failed ? 'missed' : L[r.star].stage === 2 ? 'raise' : '') : S.tasks().filter(function (z) { return z.star !== r.star; })[0];
      if (again && r.type === 'improve') next.title = next.title.replace(/^Review /, 'Quick check: ') + (next.kind === 'check' ? ' again' : '');
      big = '<p class="lab">Next</p><h2>' + esc(next.title) + '</h2><p class="why">' + esc(next.why) + (next.len ? '<br>' + esc(next.len) : '') + (next.pass ? '<br>' + esc(next.pass) : '') + '</p>' + gold(next);
    }
    if (r.type === 'mixed') side = '<h3>' + 'Your ' + ['', '', 'two ', 'three '][r.stars.length] + S.W.star(r.stars.length) + '</h3><ul class="pts">' + r.stars.map(function (s) { var c = S.lastCheck(s), ch = change(s, r.before[s], c); return '<li><a href="#star/' + s + '">' + Art.stage(L[s]) + '<span><b>' + esc(S.name(s)) + '</b><span>' + ch[1] + (ch[2] && ch[0] ? ' · ' + ch[2] : '') + '</span></span><b class="sc">' + c.got + '/' + c.of + '</b>' + I('go') + '</a></li>'; }).join('') + '</ul>';
    var rest = r.type === 'mixed' ? weak.slice(1) : r.pts;
    if (r.type === 'learn') side = '';
    else if (r.type !== 'improve' && rest.length) side += '<h3>' + (r.type === 'mixed' ? 'Also worth improving' : 'Marks for each part') + '</h3><ul class="pts">' + rest.map(function (p) {
      var m = []; for (var i = 0; i < p.of; i++) m.push(i < p.of - p.lost);
      var inner = '<span><b>' + esc(S.point(p.pt)) + '</b></span><span class="pips">' + pips(m, p.of) + '</span><b class="sc">' + (p.of - p.lost) + '/' + p.of + '</b>', can = isCheck && p.lost && S.mine.weak.some(function (w) { return w.pt === p.pt; });
      return '<li>' + (can ? '<button data-run="' + put(S.improve(p).run) + '" aria-label="Improve ' + esc(S.point(p.pt)) + ', ' + (p.of - p.lost) + ' of ' + p.of + '">' + inner + I('go') + '</button>' : '<div>' + inner + '<svg class="ic"></svg></div>') + '</li>'; }).join('') + '</ul>';
    if (r.type === 'improve') { var more = S.mine.weak.filter(function (z) { return z.star === r.star; }); if (more.length) side = '<h3>Also worth improving</h3><ul class="pts">' + more.slice(0, 2).map(function (p) { return '<li><button data-run="' + put(S.improve(p).run) + '"><span><b>' + esc(S.point(p.pt)) + '</b></span><b class="sc">' + p.lost + ' of ' + p.of + ' marks lost</b>' + I('go') + '</button></li>'; }).join('') + '</ul>'; }
    var ch = one ? change(r.star, r.before[r.star], r) : null, sum = r.type === 'learn' ? '<p class="score wd">Finished</p>' : '<p class="score" aria-label="' + r.got + ' out of ' + r.of + '">' + r.got + '/' + r.of + '</p><div class="pips big n' + r.of + '" aria-hidden="true">' + pips(r.marks, r.of) + '</div>';
    return head(esc(name), '<span>' + ({ check: window.Dash && r.of === S.RULES.quick ? 'Quick check' : S.W.check(), mixed: '', improve: 'Improving', learn: 'Learn', practise: 'Practice' }[r.type]) + '</span>') + '<main class="wrap" id="main"><section class="panel result"><div class="sum">' + sum +
      (ch ? '<div class="ch ' + ch[0] + '">' + (S.story() ? Art.night(L[r.star], ch[0]) : '<span class="stg">' + Art.stage(L[r.star]) + '</span>') + '<div><h2>' + ch[1] + '</h2><p>' + esc(ch[2]) + '</p>' + (S.story() && L[r.star].stage > r.before[r.star].stage && ch[0] === 'up' ? link('#galaxy/' + S.by[r.star].t, 'See it in your galaxy' + I('go'), 'quiet') : '') + '</div></div>' : '') + '</div>' + (r.left ? '<p class="stop">' + r.left + (r.left === 1 ? ' question' : ' questions') + ' not answered</p>' : '') +
      '<div class="dn' + (side ? '' : ' solo') + '"><div class="mn">' + big + '</div>' + (side ? '<div class="sd">' + side + (r.type === 'check' && r.pts.length <= 2 && weak[0] ? Art.figure(weak[0].pt) : '') + '</div>' : '') + '</div><div class="end">' + (one ? link('#star/' + r.star, 'Back to ' + esc(S.name(r.star)), 'quiet') : '') + (on ? link(window.Dash ? '#home' : '#plan', 'Your session', 'line') : link('#home', 'Finish', 'line')) + '</div></section></main>';
  }

  /* ---- lists ---- */
  function list(title, items, above) { return head(title, '', '', true) + '<main class="wrap" id="main"><section class="panel pad">' + (above || '') + links(items) + '</section></main>'; }
  function links(items) { return '<ul class="big">' + items.map(function (x) { return '<li><' + (x.go ? 'a href="' + x.go + '"' : 'div') + '>' + x.ic + '<span><b>' + esc(x.n) + '</b>' + (x.d ? '<span>' + esc(x.d) + '</span>' : '') + (x.d2 ? '<span class="d2">' + esc(x.d2) + '</span>' : '') + '</span>' + (x.r || '') + (x.go ? I('go') + '</a>' : '</div>') + '</li>'; }).join('') + '</ul>'; }
  function paperRow(p) {     // the grade is an estimate, so it always says so, and says when the clock wasn't kept to
    var l = p.last, how = l && (/ untimed/.test(l.part) ? ', untimed' : / paused/.test(l.part) ? ', paused' : '') + (/ late\b/.test(l.part) && !/ untimed/.test(l.part) ? ', over time' : '');
    return { go: p.url, ic: I('paper'), n: p.name, d: p.marks + '\u00a0marks · ' + p.mins + '\u00a0minutes', d2: l ? (l.grade && l.route === LK_ROUTE ? 'Estimated grade ' + l.grade : 'Last tried ' + S.date(l.t)) + how : '', r: l ? box({ state: 'judged', pct: Math.round(100 * l.got / l.of) }, p.name) : '' };
  }
  function examsPage(t) {
    var ps = t ? S.papers(t).map(paperRow) : [];
    if (t) return list('Exam questions', S.starsOf(t).map(function (s) { var g = 0, o = 0; S.onStar(s.id).forEach(function (r) { if (r.kind === 'Exam question') { g += r.got; o += r.of; } }); return { go: S.examUrl(s.id), ic: Art.stage(S.life()[s.id]), n: S.name(s.id), d: o ? g + ' of ' + o + ' marks' : 'None tried yet' }; }), ps.length ? '<h2 class="gp">' + (ps.length > 1 ? 'Papers' : 'Paper') + '</h2>' + links(ps) + '<h2 class="gp">Practice questions</h2>' : '').replace('<div class="tt">', '<nav class="trail"><a href="#exams">' + I('back') + 'All topics</a></nav><div class="tt">').replace('>Exam questions</h1>', '>Exam questions: ' + S.TOPICS[t] + '</h1>').replace('</section></main>', (ps.some(function (p) { return p.r; }) ? key() : '') + '</section></main>');
    var l = []; for (var i = 1; i <= 8; i++) { var m = S.topic(i).exam; l.push({ go: '#exams/' + i, ic: Art.topic(i), n: S.TOPICS[i], d: m.got != null ? m.got + ' of ' + m.answers + ' marks' : 'None tried yet', r: box(m, S.TOPICS[i]) }); }
    return list('Exam questions', l).replace('</section></main>', key() + '</section></main>');
  }
  function labs() { return list(window.Dash ? 'Simulations' : 'Labs', S.LABS.map(function (l) { var b = S.base.labs[l.t]; return { go: '../lightkeeper/sims/' + l.f + '?route=' + LK_ROUTE, ic: Art.topic(l.t), n: l.n, d: b ? 'Best check ' + b[0] + '/' + b[1] : 'Not tried yet' }; })); }
  function skills() {     // only Drawing graphs is built so far
    return list('Skills', S.SKILLS.map(function (n, i) { var k = S.base.skills[i]; return { go: i === 1 ? '../lightkeeper/skills/index.html#8.3' : '', ic: I(['calcs', 'graph', 'bench', 'pen'][i]), n: n, d: i === 1 ? (k ? 'Mk ' + ['', 'I', 'II', 'III'][k] + ' reached' : 'Drawing graphs') : 'Under construction' }; }));
  }

  /* ---- pop-ups and menus ---- */
  var back = null;
  /** Close the pop-up and draw the page again, with the button that opened it still in focus. */
  function shutDraw() {
    if (/^#plan/.test(location.hash)) return shut();
    var b = back, a = b && b.dataset ? Object.keys(b.dataset) : [], q = a.map(function (k) { return '[data-' + k.replace(/[A-Z]/g, function (c) { return '-' + c.toLowerCase(); }) + '="' + b.dataset[k] + '"]'; }).join('');
    shut(); var y = scrollY; draw(); scrollTo(0, y); var f = q && document.querySelector(q); if (f) f.focus({ preventScroll: true });
  }
  function shut() { var v = $('.veil'), m = $('.menu'); if (v) v.remove(); if (m) { m.previousElementSibling.setAttribute('aria-expanded', 'false'); m.remove(); } if ((v || m) && back && document.contains(back)) back.focus(); return !!(v || m); }
  function pop(title, inner, foot) { shut(); back = document.activeElement; var d = document.createElement('div'); d.className = 'veil'; d.innerHTML = '<div class="pop" role="dialog" aria-modal="true" aria-label="' + esc(title) + '"><h2>' + esc(title) + '</h2><div class="pb">' + inner + '</div><div class="pfoot">' + (foot || '<span></span><button class="blue" data-act="shut">Done</button>') + '</div></div>'; document.body.appendChild(d); (d.querySelector('[aria-checked=true]') || d.querySelector('button:not(:disabled)')).focus(); }
  /** The target grade. The first one is kept as it is picked. After that, lowering it warns and raising it asks first (John, 16 Dec). */
  function targetPop(to) {
    var now = S.mine.target, low = to < now, ask = to && now && to !== now;
    pop('Target grade', '<div class="grades" role="radiogroup" aria-label="Target grade">' + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (g) { return '<button role="radio" data-grade="' + g + '" aria-checked="' + ((to || now) === g) + '"><b>' + g + '</b><span>' + { easier: 'Easier', middle: 'Middle', harder: 'Harder' }[CosmosStars.mix([], g)] + ' start</span></button>'; }).join('') + '</div>' +
      (ask ? '<p class="tgq" role="alert"><b>' + (low ? 'Lower' : 'Raise') + ' your target from ' + now + ' to ' + to + '?</b> ' + (low ? 'Your questions will start easier, but the exam won\u2019t be any easier. Your teacher will see that you lowered it.' : 'Your questions will start harder.') + '</p>' : ''),
      ask ? '<button class="quiet" data-act="shut">Keep ' + now + '</button><button class="blue" data-act="target-set" data-g="' + to + '">' + (low ? 'Lower to ' : 'Raise to ') + to + '</button>' : '');
  }
  /** The summer a student sits their exams (John, 26 Dec), kept as it is picked. first: asked on a new student's first visit, and the target grade follows. */
  var first = false;
  function yearPop() {
    var now = S.mine.examYear, p = S.examPapers().filter(function (e) { return e.id === '1P'; })[0], w = S.examWait();
    pop('What year are you in?', '<div class="grades xy" role="radiogroup" aria-label="Exam year">' + S.examYears().map(function (y) { return '<button role="radio" data-year="' + y + '" aria-checked="' + (y === now) + '"><b>' + S.yearGroup(y) + '</b><span>Exams in summer ' + y + '</span></button>'; }).join('') + '</div>' +
      '<p class="xtl" role="status">' + (!now || !w ? '&nbsp;' : p ? 'Paper 1P is on ' + S.date(Date.parse(p.date + 'T12:00:00+08:00')) + ', ' + w + ' away' : w.charAt(0).toUpperCase() + w.slice(1) + ' away') + '</p>');
  }
  function welcome() {
    if (!window.Dash || S.mine.examYear || S.mine.asked || window.COSMOS_HUB && (S.base.examYear === undefined || COSMOS_HUB.readOnly === true) || !/^#?(home)?$/.test(location.hash.replace('#', '')) || $('.veil')) return;
    S.mine.asked = 1; S.save(); yearPop(); first = true;
  }
  var EXTRA = [0, 25, 50];
  function extraLine(pct) { var m = (window.COSMOS_PAPERS || [{ marks: 36 }])[0].marks; return 'A ' + m + '-mark paper: ' + S.paperMins(m, pct) + ' minutes'; }
  function extraPop(other) {
    var x = S.extra(), own = other || EXTRA.indexOf(x) < 0;
    pop('Extra time', '<div class="grades xt4" role="radiogroup" aria-label="Extra time">' + EXTRA.map(function (p) { return '<button role="radio" data-extra="' + p + '" aria-checked="' + (!own && x === p) + '"><b>' + (p ? p + '%' : 'None') + '</b></button>'; }).join('') +
      '<button role="radio" data-extra="other" aria-checked="' + own + '"><b>Other</b></button></div>' + (own ? '<label class="xtin"><input id="xtp" inputmode="numeric" maxlength="3" value="' + (EXTRA.indexOf(x) < 0 ? x : '') + '"><span>% extra</span></label>' : '') + '<p class="xtl" role="status">' + (own && EXTRA.indexOf(x) >= 0 ? '&nbsp;' : extraLine()) + '</p>');
    if (own) { $('#xtp').focus(); $('#xtp').select(); }
  }
  /** Read the box and say what it means. It is saved when the pop-up closes, which waits for a number it can use; Esc leaves things as they were. */
  function extraTyped(save) {
    var v = $('#xtp').value, n = /^\s*\d{1,3}\s*%?\s*$/.test(v) ? parseInt(v, 10) : 0, ok = n >= 1 && n <= 100, l = $('.xtl');
    l.classList.toggle('bad', !ok); l.textContent = ok ? extraLine(n) : 'Type a number from 1 to 100'; if (save) { if (ok) S.setExtra(n); else $('#xtp').focus(); } return ok;
  }
  function resultsPop(id) {
    var l = S.onStar(id).reverse(), L = S.life()[id];
    pop(S.name(id), (L.due && !L.fading ? '<p class="nr">Next review ' + S.date(L.due) + '</p>' : '') + (l.length ? '<ul class="hist">' + l.map(function (r) { return '<li><span>' + S.date(r.t) + '</span><b>' + (r.kind === 'Star check' ? S.W.check() : r.kind === 'Teacher exam' ? 'Teacher marks' : r.kind) + '</b><span class="n">' + r.got + '/' + r.of + '</span></li>'; }).join('') + '</ul>' : '<p>No results yet</p>'));
  }
  function menu(b, inner) { var was = b.getAttribute('aria-expanded') === 'true'; shut(); if (was) return; back = b; b.setAttribute('aria-expanded', 'true'); b.insertAdjacentHTML('afterend', '<div class="menu">' + inner + '</div>'); $('.menu a,.menu button').focus(); }
  function meMenu(b) {
    menu(b, '<button data-act="target"><span>Target grade</span><b>' + (S.mine.target || '–') + '</b></button>' + (window.Dash ? '<button data-act="examyear"><span>Exams</span><b>' + (S.mine.examYear ? 'Summer ' + S.mine.examYear : '–') + '</b></button>' : '') + '<button data-act="extra"><span>Extra time</span><b>' + (S.extra() ? S.extra() + '%' : 'None') + '</b></button>' + (window.Dash ? Dash.course() : '<button data-act="story" role="switch" aria-checked="' + S.story() + '"><span>Story</span><span class="sw"></span></button>') + (window.StudentSchool ? '<a href="#school"><span>Covered in school</span></a>' : '') + (window.COSMOS_HUB ? '' : '<p>Demo students</p>' +
      StudentDemo.ORDER.map(function (k) { var w = StudentDemo.WHO[k]; return '<button data-who="' + k + '"' + (k === S.id ? ' aria-current="true"' : '') + '><span>' + w.name + '</span><small>' + w.label + '</small></button>'; }).join('') + '<button data-act="reset"><span>Start ' + S.who + ' again</span></button><a href="../../index.html"><span>Front page</span></a>'));
  }

  /** Load afresh, without the demo options in the address, which would undo the change. */
  function again(hash) { if (location.search) location.href = location.pathname + hash; else { location.hash = hash; location.reload(); } }

  /** #start/task/<key>: a rocket part's task (lightkeeper/rocket-parts.js), opened where it is done: the lesson, quiz or exam questions themselves, never the page above them (3 Jan 2027).
      The key idea is the plan's next one, or the first in its topic with that activity to do. */
  function rocketTask(key) {
    var x = TopicSpace.now(), t = x && S.TOPICS[x.t] && x.t || TopicMap.first(), ids = (x ? x.ids : []).concat(S.starsOf(t).map(function (s) { return s.id; })).filter(function (s, i, l) { return S.by[s] && l.indexOf(s) === i && !S.resting(s); });
    function stay(hash) { history.replaceState(null, '', hash); draw(); }
    /** The key idea's own button: learn, quiz or exam. */
    function go(k, ok) {
      if (ok) ids = ids.concat(Object.keys(S.by).filter(function (s) { return S.by[s].t && ids.indexOf(s) < 0 && !S.resting(s); }));     // any topic will do
      for (var i = 0; i < ids.length; i++) { if (ok && !ok(ids[i])) continue; var b = (TopicSpace.acts(ids[i]) || { acts: [] }).acts.filter(function (y) { return y.k === k; })[0]; if (!b || b.go === 'none' || !b.go.run && !b.go.href) continue;
        history.replaceState(null, '', '#map/' + S.by[ids[i]].t + '/' + ids[i]); S.begin(b.go); return; }
      stay('#map/' + t);
    }
    var notes = window.COSMOS_NOTES || {}, n = notes[t] ? t : +Object.keys(notes)[0];
    if (key === 'learn') return go('learn');
    if (key === 'star') return go('quiz');
    if (key === 'main') return go('quiz', function (s) { return S.checkLength(s) === S.RULES.check; });
    if (key === 'exam' || key === 'marks30') return go('exam');
    if (key === 'skill') { var K = window.LK_SKILL_STARS.map(function (k) { return Dash.coreUrl(k.id, true); }).filter(Boolean)[0]; if (!K) return stay('#map/s1'); history.replaceState(null, '', '#map/s1'); location.href = K; return; }
    if (key === 'long') { history.replaceState(null, '', '#exams'); location.href = '../lightkeeper/skills/long-answer.html?who=' + S.id; return; }
    if (key === 'paper') { history.replaceState(null, '', '#map/' + t); location.href = S.reviewUrl(t); return; }
    if (key === 'flash') return stay('#cards/' + n);
    if (key === 'blurt') { var L = S.mine.learned || {}, last = Object.keys(L).filter(function (s) { return S.by[s] && notes[S.by[s].t] && notes[S.by[s].t].ready.indexOf(s) >= 0; }).sort(function (a, b) { return L[b] - L[a]; })[0]; n = last ? S.by[last].t : n; Learn.remember(n, last || ids[0]); return stay('#notes/' + n); }
    if (key === 'fix') { var w = S.mine.weak[0]; if (!w) return stay('#results/exam'); history.replaceState(null, '', '#results'); S.begin(S.improve(w)); return; }
    if (key === 'diag') { var T = [t].concat(Object.keys(S.TOPICS).map(Number)).filter(function (q) { return S.TOPICS[q] && Diagnostic.info(q); }), d = T[0]; if (!d) return stay('#map'); stay('#map/' + d); return Diagnostic.info(d).open ? Run.start({ type: 'diagnostic', t: d }) : Diagnostic.ask(d); }
    stay('#map');
  }

  /* #start: do the plan's next step, the one the Map shows; #start/S52/review: a quiz on that key idea, or /exam for its exam questions. The story Home's button comes here. Back leads to the page it was pressed on */
  function begin(a, h) {
    if (a === 'task') return rocketTask(h[2]);
    if (a === 'carry') { history.replaceState(null, '', '#map'); var left = Run.all()[0]; if (left) Run.start(Run.ask(left)); else draw(); return; }
    var to = S.by[a]; history.replaceState(null, '', '#map' + (to ? '/' + to.t + '/' + a : '')); if (to) { to = S.task(/^(review|exam)$/.test(h[2]) ? h[2] : 'check', a); if (to.kind === 'lab') to.href = to.href.replace('mode=explore', 'mode=check'); S.begin(to); } else if (!window.TopicSpace || !TopicSpace.begin()) draw();
  }

  /* ---- which page ---- */
  var shown = null;
  function draw() {
    var sent = Galaxy.address(location.hash); if (sent) { location.replace(sent); return; }
    if (window.Dash && /^#rate\//.test(location.hash)) { location.replace(location.hash.replace('rate', 'results/conf')); return; }     // ratings are changed in one place
    if (window.Dash && /^#(topics|topic|skills)\b/.test(location.hash)) { location.replace(location.hash.replace(/^#(topics|topic|skills)/, function (x, p) { return p === 'skills' ? '#map/s1' : '#map'; })); return; }     // the Map covers topics and skills
    if (window.Dash && /^#star\/S\d+$/.test(location.hash) && S.by[location.hash.slice(6)]) { location.replace('#map/' + S.by[location.hash.slice(6)].t + '/' + location.hash.slice(6)); return; }     // one page for a key idea, on the Map: never the older one (2 Jan 2027)
    if (window.Resources && location.hash === '#labs') { location.replace('#resources'); return; }     // the simulations are in Resources
    var h = location.hash.slice(1).split('/'), p = h[0] || 'home', a = LK_STAR(h[1]), out, on = 'topics'; runs = [];
    if (Stu.starting) { bar('topics'); $('#page').innerHTML = '<main class="wrap run" id="main"><section class="panel card load" aria-busy="true" aria-label="Loading"><i></i><i></i><i></i></section></main>'; return; }
    if (window.Later && !Later.home() && Later.wait()) { bar(p); $('#page').innerHTML = '<main class="wrap run" id="main"><section class="panel card load" aria-busy="true" aria-label="Loading"><i></i><i></i><i></i></section></main>'; return; }     // later.js: this page's files are on their way
    if (p === 'start') { S.via = true; try { begin(a, h); } finally { S.via = false; } return; }
    if (p === 'run') { if (!Run.now() && !Run.resume()) { location.replace('#home'); return; } if (Stu.starting) return draw(); out = Run.draw(); }
    else { if (Run.now()) { Run.leave(); if (window.Dash && p !== 'result' && Dash.paused) setTimeout(Dash.paused); }
      if (p === 'topics') out = topics(); else if (p === 'topic' && S.TOPICS[+a]) out = topic(+a); else if (p === 'star' && S.by[a]) out = star(a); else if (/^(notes|cards)$/.test(p) && COSMOS_NOTES[a]) out = Learn.page(p, a); else if (p === 'rate' && S.TOPICS[+a]) out = rating(+a); else if (p === 'result') out = result();
      else if (p === 'diagnostic' && S.TOPICS[+a]) { out = Diagnostic.draw(+a, { head: head, gold: gold, other: other }); if (!out) { location.replace('#topic/' + a); return; } } else if (p === 'exams') { out = window.Dash && window.StudentExams ? StudentExams.page(h.slice(1)) : examsPage(+a); on = 'exams'; } else if (p === 'labs') { out = labs(); on = 'labs'; } else if (p === 'skills') { out = skills(); on = 'skills'; } else if (p === 'plan') { out = Plan.draw(a); on = 'plan'; } else if (p === 'school' && window.StudentSchool) { out = StudentSchool.page(+h[1]); on = ''; } else if ((p === 'about' || p === 'how') && window.About) { out = About.page(h); on = 'about'; } else if (p === 'resources' && window.Resources) { out = Resources.page(a); on = 'resources'; } else if (p === 'practicals' && window.Practicals) { out = Practicals.page(h[1]); on = 'resources'; } else if (p === 'galaxy' && S.story()) { Galaxy.before(); out = Galaxy.draw(+a); on = 'galaxy'; } else if (window.Dash && p === 'map') { out = TopicMap.page(h[1], h[2]); on = 'map'; } else if (window.Dash && p === 'results') { out = Dash.results(h[1], h[2], LK_STAR(h[3])); on = 'results'; } else { out = window.Dash ? Dash.home() : home(); on = 'home'; } }
    if (Plan.live() && (p === 'run' || p === 'result' || p === 'rate')) on = window.Dash ? 'home' : 'plan';
    bar(on); document.body.className = 'p-' + p + (S.story() ? '' : ' plain') + (document.body.classList.contains('lt-open') ? ' lt-open' : ''); $('#page').innerHTML = out;
    if (p === 'run') { Run.fit(); var box = document.querySelector('.card input'); if (box && innerWidth > 760) box.focus({ preventScroll: true }); }
    if (shown !== location.hash) { scrollTo(0, 0); shown = location.hash; if (window.About && (p === 'about' || p === 'how')) About.show(h); }
    if ((p === 'home' || p === '') && (!window.Later || Later.here())) { var t = S.tasks()[0]; if (t.run) (t.run.stars || [t.run.star]).forEach(function (s) { S.load(S.by[s].t).catch(function () {}); }); }
    if (p === 'galaxy') Galaxy.ready(); if (/^(notes|cards)$/.test(p)) Learn.open();
    if (p === 'star') S.load(S.by[a].t).catch(function () {});
  }
  document.addEventListener('click', function (e) {
    var x = e.target;
    if (x.classList.contains('veil')) return !$('#xtp') || extraTyped(true) ? shutDraw() : undefined;
    var b = x.closest('button,a'), m = x.closest('.menu');
    if (!b || !m && !b.closest('.me')) { if ($('.menu') && !m) shut(); }
    if (e.composedPath().some(function (n) { return n.id === 'ltDrawer'; })) return;     // the button may be redrawn by now. It says when a rating has changed (lk-ratings, below)
    if (!b || b.closest('.card')) { if (b && b.dataset.act === 'reload') location.reload(); return; }
    var d = b.dataset, act = d.act;
    if (m && b.tagName === 'A') shut();
    if (d.run != null) return Run.start(runs[+d.run]);
    if (d.rate) { var k = S.by[d.key]; if (k) k.pts.forEach(function (p) { S.mine.ratings[p] = +d.rate; }); else (window.Dash ? Dash.CORE[d.key].pts : [d.key]).forEach(function (p) { S.mine.skillRatings[p] = +d.rate; }); S.save(); if (k) try { localStorage.setItem('lk-rate5', JSON.stringify(S.mine.ratings)); } catch (z) {}
      b.closest('.rate').querySelectorAll('button').forEach(function (o) { o.setAttribute('aria-checked', o === b); }); return; }
    if (d.step) { S.mine.open = { star: d.star, step: b.getAttribute('aria-expanded') === 'true' ? '' : d.step }; S.save(); draw(); var f = document.querySelector('[data-step=' + d.step + ']'); if (f) f.focus({ preventScroll: true }); return; }
    if (d.grade) { var f2 = first; if (S.mine.target) targetPop(+d.grade); else { S.mine.target = +d.grade; S.save(); targetPop(); } first = f2; return; }
    if (d.year) { var f1 = first; S.setExamYear(+d.year); if (window.Plan && Plan.newYear) Plan.newYear(); yearPop(); first = f1; return; }
    if (d.extra) { if (d.extra !== 'other') S.setExtra(+d.extra); extraPop(d.extra === 'other'); return; }
    if (d.who) { S.setWho(d.who); return again('#home'); }
    if (act === 'resume') { Run.resume(true, true); if (location.hash === '#run') draw(); else location.hash = '#run'; }
    if (act === 'reload') location.reload();
    if (act === 'tools') { shut(); LKT.open(0); }
    if (act === 'me') meMenu(b);
    if (act === 'diagnostic') Diagnostic.ask(+d.t);
    if (act === 'diagnostic-go') Run.start({ type: 'diagnostic', t: +d.t });
    if (act === 'nav') menu(b, $('.nav').innerHTML);
    if (act === 'target') { first = false; targetPop(); }
    if (act === 'target-set') { S.mine.target = +d.g; S.save(); shutDraw(); return; }
    if (act === 'examyear') { first = false; yearPop(); }
    if (act === 'extra') extraPop();
    if (act === 'results') resultsPop(d.star);
    if (act === 'story') { S.setStory(!S.story()); again(location.hash); }
    if (act === 'reset') { S.reset(); again('#home'); }
    if (act === 'shut' && first) {     // the target grade next, then what has been covered in school, which decides the new ideas in a plan (rule 9)
      if (first === true && !S.mine.target) { targetPop(); first = 2; return; } first = false;
      if (window.StudentSchool && !StudentSchool.asked()) { shut(); location.hash = '#school'; return; }
    }
    if (act === 'shut' && (!$('#xtp') || extraTyped(true))) shutDraw();
    if (act === 'fold') { var o = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', o); b.parentNode.classList.toggle('open', o); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !document.body.classList.contains('lt-open')) { var v = $('.veil'); if (v) shutDraw(); else shut(); return; }
    var box = $('.veil .pop,.menu'); if (!box) return;
    if (e.target.id === 'xtp' && e.key === 'Enter') { e.preventDefault(); if (extraTyped(true)) shutDraw(); return; }
    if (e.target.matches('input') && e.key !== 'Tab') return;
    var l = [].slice.call(box.querySelectorAll('button,a,input')), i = l.indexOf(document.activeElement);
    var step = e.key === 'Tab' ? (e.shiftKey ? -1 : 1) : /^Arrow(Down|Right)$/.test(e.key) ? 1 : /^Arrow(Up|Left)$/.test(e.key) ? -1 : 0; if (!step) return; e.preventDefault(); l[(i + step + l.length) % l.length].focus();
  });
  document.addEventListener('input', function (e) { if (e.target.id === 'xtp') extraTyped(); });
  /* back from an exam page: the browser may show this page as it was left, so read the saved results again */
  addEventListener('storage', function (e) { if (e.key === 'lk-rate5') dispatchEvent(new Event('lk-ratings')); });     // rated on another page of the site, such as Home, while this one waits in the frame
  addEventListener('lk-ratings', function () { setTimeout(function () { try { var r = JSON.parse(localStorage.getItem('lk-rate5')); if (r && JSON.stringify(r) !== JSON.stringify(S.mine.ratings)) { S.mine.ratings = r; S.save(); if (!Run.now()) draw(); } } catch (z) {} }); });     // rated, or undone, in the tools drawer
  addEventListener('pageshow', function (e) { if (e.persisted) location.reload(); });
  addEventListener('storage', function (e) { if (e.key === 'lk-papers' && /^#exams/.test(location.hash) && !$('.veil,.menu')) draw(); });     // a paper finished in another tab
  addEventListener('hashchange', function () { shut(); draw(); var h = $('#page h1'); if (h && !/^#(how|about\/why)\/./.test(location.hash)) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } });
  document.addEventListener('DOMContentLoaded', function () { draw(); welcome(); });
  return { draw: draw, lab: lab, pop: pop, shut: shut, rate: rate, scene: scene, head: head, LEVELS: LV };
})();
