/* My results (dashboard.html#results/<quiz|conf|exam|progress>/<topic, or nothing for all>; progress over time is drawn by progress.js): the detail behind Home's three bars, one page for all three.
   Its Confidence view is the one place ratings are changed: #results/conf/<topic>/<key idea> brings that idea's row up,
   the other two open every result for it under its row, without leaving the page (#results/quiz/<topic>/<key idea>); #results/conf/session has the ideas in today's session.
   Topics down the side with their result, the key ideas of the one chosen beside them, what needs work first. The figures come from Dash.facts. */
window.Results = (function () {
  'use strict';
  var S = Stu, I = Art.icon, esc = function (t) { return QText.esc(t).replace(/\S+ = \S+/g, '<span class="nw">$&</span>'); }, D = Dash, ALL = [1, 2, 3, 4, 5, 6, 7, 8], BARS = D.BARS, at = { v: 'quiz', t: 0, ses: false, star: '' };
  var SURE = 20, UNSURE = 10, SCALE = { quiz: 'Quizzes', conf: 'Confidence', exam: 'Exam questions', progress: 'Progress over time' };
  function pct(x) { return Math.round(100 * x.got / x.of); }
  function out(x) { return x.got + ' / ' + x.of; }
  function isQuiz(r) { return r.kind === 'Star check' || r.kind === 'Lab check' || r.kind === CosmosStars.DIAGNOSTIC; }
  function quizzes(s) { return S.by[s] ? S.onStar(s).filter(isQuiz) : D.skillChecks(s); }
  /** The name of a key idea, or of a core skill star such as K3. */
  function called(id) { return S.by[id] ? S.name(id) : D.CORE[id].n; }
  function to(v, t, id) { return '#results/' + v + (t || id ? '/' + (t || 0) : '') + (id ? '/' + id : ''); }
  /** A topic is a number, a core skill s1 to s4. */
  function of(t) { return t.charAt ? D.skill(+t.charAt(1)) : t ? D.facts(t) : whole(); }

  /* ---- figures for a topic, or for the whole course ---- */
  function whole() {
    var f = ALL.map(D.facts), ideas = [].concat.apply([], f.map(function (m) { return m.ideas; })), tried = ideas.filter(function (x) { return x.quiz; }), rated = ideas.filter(function (x) { return x.conf; });
    var e = f.reduce(function (o, m) { return { got: o.got + m.marks.got, of: o.of + m.marks.of }; }, { got: 0, of: 0 });
    var mean = rated.length ? rated.reduce(function (n, x) { return n + x.conf; }, 0) / rated.length : null;
    return { ideas: ideas, of: ideas.length, tried: tried.length, marks: e, mean: mean, conf: mean == null ? null : Math.round(mean * 20), exam: e.of < D.NEED ? null : pct(e),
      quiz: tried.length ? Math.round(tried.reduce(function (n, x) { return n + 100 * x.quiz.got / x.quiz.of; }, 0) / tried.length) : null };
  }
  /** How many of its key ideas are strong, out of how many. */
  function strong(m) { var L = S.life(), C = m.ideas.length && !S.by[m.ideas[0].id] ? D.coreLife() : L; return [m.ideas.filter(function (x) { return C[x.id].stage === 3; }).length, m.of]; }
  function figure(m, v) { return v === 'progress' ? strong(m).join(' / ') : v === 'quiz' ? m.quiz == null ? '–' : m.quiz + '%' : v === 'conf' ? m.mean == null ? '–' : m.mean.toFixed(1) + ' / 5' : m.exam == null ? m.marks.of ? out(m.marks) : '–' : m.exam + '%'; }

  /* ---- the frame ---- */
  function measures() {
    var m = of(at.t);
    return BARS.map(function (b) { return '<a href="' + to(b[0], at.t, at.star) + '"' + (b[0] === at.v ? ' aria-current="true"' : '') + '><span><i class="d-sw d-' + b[0] + '"></i>' + b[1] + '</span><b>' + figure(m, b[0]) + '</b></a>'; }).join('') + '<a class="pg-tab" href="' + to('progress', at.t) + '"' + (at.v === 'progress' ? ' aria-current="true"' : '') + '>Progress over time</a>';
  }
  function topics() {
    function link(t) { var m = of(t); return '<a href="' + to(at.v, t) + '"' + (t === at.t ? ' aria-current="true"' : '') + '><span>' + (t.charAt ? S.SKILLS[t.charAt(1) - 1] : t ? S.TOPICS[t] : 'All topics') + '</span><b>' + figure(m, at.v) + '</b>' + D.track(at.v, at.v === 'progress' ? Math.round(100 * strong(m)[0] / m.of) || null : m[at.v]) + '</a>'; }
    function pick(t) { return '<option value="' + (t || 0) + '"' + (t === at.t ? ' selected' : '') + '>' + (t.charAt ? S.SKILLS[t.charAt(1) - 1] : t ? S.TOPICS[t] : 'All topics') + '</option>'; }
    return '<label class="r-pk"><span class="sr">Topic or core skill</span><select data-results="pick">' + [0].concat(ALL).map(pick).join('') + '<optgroup label="Core skills">' + ['s1', 's2', 's3', 's4'].map(pick).join('') + '</optgroup></select>' + I('down') + '</label>' +
      '<div>' + [0].concat(ALL).map(link).join('') + '</div><div class="r-sk"><h2>Core skills</h2>' + ['s1', 's2', 's3', 's4'].map(link).join('') + '</div>';
  }
  function page(v, t, star) {
    opened = false;
    at = { v: SCALE[v] ? v : 'quiz', ses: v === 'conf' && t === 'session', star: star || '', t: /^s[1-4]$/.test(t) ? t : S.TOPICS[+t] ? +t : 0 };
    if (at.ses) return session();
    return '<main class="dsh r-pg" id="main"><div class="r-top"><div class="r-tt"><a class="r-back" href="#home">' + I('back') + 'Home</a><h1>' + (at.v === 'conf' ? 'Confidence' : 'My results') + '</h1></div><nav class="r-ms r-4" aria-label="Results">' + measures() + '</nav></div><div class="r-two"><nav class="r-ts" aria-label="Topics">' + topics() + '</nav><section class="r-main r-' + at.v + '">' + (at.v === 'progress' ? head(at.t ? at.t.charAt ? S.SKILLS[at.t.charAt(1) - 1] : S.TOPICS[at.t] : 'All topics') + Progress.body(at.t) : (at.t.charAt ? SKILL : at.t ? TOPIC : COURSE)[at.v](at.t && of(at.t), at.t)) + '</section></div></main>';
  }

  /* ---- parts of the main panel ---- */
  function head(title, note, act) { return '<div class="r-hd"><div><h2>' + title + '</h2>' + (note ? '<p>' + note + '</p>' : '') + '</div>' + (act || '') + '</div>'; }
  function key(l) { return '<ul class="r-key">' + l.map(function (x) { return '<li><i class="' + x[0] + '"></i>' + x[1] + '</li>'; }).join('') + '</ul>'; }
  function group(title, l, side) { return l.length ? '<div class="r-gp"><h3>' + title + '</h3>' + (side || '') + '</div><ul class="r-ls">' + l.join('') + '</ul>' : ''; }
  /** One result: its name, a line about it, its bar and its marks. was: the result before, as a mark on the bar. */
  function result(o) {
    var h = '<span class="r-nm"><b>' + esc(o.name) + '</b>' + (o.note ? '<small>' + o.note + '</small>' : '') + '</span><span class="r-br">' + (o.bare ? '' : D.track(o.v || at.v, o.x ? pct(o.x) : null)) + (o.was ? '<i class="r-was" style="left:' + pct(o.was) + '%"></i>' : '') + '</span><span class="r-sc">' + (o.x ? out(o.x) : '') + (o.grade ? '<small>' + o.grade + '</small>' : '') + '</span>';
    if (o.more) { var on = o.more === at.star && !opened; if (on) opened = true; return '<li><button class="r-rw" data-more="' + o.more + '" aria-expanded="' + on + '">' + h + I('down') + '</button>' + (on ? every(o.more) : '') + '</li>'; }
    if (o.edit) return '<li><button class="r-rw" data-ad="open" data-id="' + o.edit + '">' + h + I('pen') + '</button></li>';     // a result the student added: opens its editor (added.js)
    return '<li>' + (o.href ? '<a class="r-rw" href="' + o.href + '"' + (o.away ? ' target="_blank" rel="noopener"' : '') + '>' + h + I('go') + '</a>' : '<div class="r-rw">' + h + '</div>') + '</li>';
  }
  var opened = false;     // one key idea can have two rows in a list of recent results: only the first opens with the page
  /** A question's place in its paper, from its part id: IG-PH-1P-2201-R-Q4aii is Jan 2022, Paper 1PR, Q4(a)(ii). */
  function where(part) {
    var m = /^IG-PH-(\dP)-(\d\d)(\d\d)(-R)?-Q(\d+)([a-h]?)([ivx]*)$/.exec(part || ''); if (!m) return 'Exam question';
    return ({ '01': 'Jan', '06': 'June', 11: 'Nov' }[m[3]] || '') + ' 20' + m[2] + ' · Paper\u00a0' + m[1] + (m[4] ? 'R' : '') + ' · <span class="nw">Q' + m[5] + (m[6] ? '(' + m[6] + ')' : '') + (m[7] ? '(' + m[7] + ')' : '') + '</span>';
  }
  function asked(r, name) { return result({ name: S.date(r.t), note: (name ? esc(S.name(r.star)) + ' · ' : '') + (r.kind === 'Topic review' ? 'Topic review' : where(r.part)), x: r, v: 'exam', href: S.examUrl(r.star) + (r.part ? '/' + r.part : ''), away: true }); }
  /** Exam questions on a core skill star: the topic and skill point with most of them, { t, href }, or null. */
  function coreExams(k) {
    var X = window.COSMOS_EXAM_INDEX || {}, way = LK_ROUTE === '4SD0' ? 1 : 0, best = 0, t, p;
    Dash.CORE[k].pts.forEach(function (x) { Object.keys(X).forEach(function (y) { var n = (X[y][x] || [])[way] || 0; if (n > best) { best = n; t = y; p = x; } }); });
    return best ? { t: +t, href: S.examUrl(S.starsOf(+t)[0].id).replace(/#.*$/, '#go/' + p) } : null;
  }
  function practise(k) { var x = coreExams(k); return x ? '<div class="r-go"><a class="line" href="' + x.href + '" target="_blank" rel="noopener">Exam questions in ' + S.TOPICS[x.t] + '</a></div>' : '<p>No exam questions yet</p>'; }
  /** Every result behind a row, newest first, with a way to go and work on it. id is a key idea, or a core skill star such as K3. */
  function every(id) {
    var idea = S.by[id], l = [], go = '', exam = idea ? S.onStar(id).filter(function (r) { return S.isExam(r); }) : (of(at.t).points[id] || { l: [] }).l;
    if (at.v !== 'exam') l = quizzes(id).slice().sort(newest).map(function (r) { return result({ name: S.date(r.t), note: (/^(Star|Skill) check$/.test(r.kind) ? S.W.check() : r.kind === 'Lab check' ? 'Simulation quiz' : r.kind) + (r.miss && r.miss.length ? ' · lost marks on ' + r.miss.map(function (p) { return esc(S.point(p)); }).join('; ') : ''), x: r, v: 'quiz' }); });
    if (at.v === 'exam' || at.v === 'conf' && !idea) l = l.concat(exam.slice().sort(newest).map(function (r) { return asked(r, !idea); }));
    if (idea) go = '<div class="r-go">' + (at.v === 'exam' ? '<a class="line" href="' + S.examUrl(id) + '" target="_blank" rel="noopener">' + (l.length ? 'More exam questions' : 'Exam questions') + '</a>' : '') + '<a class="line" href="#star/' + id + '">Revise ' + esc(S.name(id)) + '</a></div>';
    else if (at.v === 'exam') go = practise(id); else if (D.coreUrl(id)) go = '<div class="r-go"><a class="line" href="' + D.coreUrl(id) + '">Revise ' + esc(called(id)) + '</a></div>';
    return '<div class="r-all">' + (at.v === 'conf' ? '<p class="r-cv">' + STUDENT_COVERS.say(id) + '</p>' : '') + (l.length ? '<ul>' + l.join('') + '</ul>' : '') + go + '</div>';
  }
  function start(k, s) { var x = S.task(k, s); return '<button class="gold" data-results="start" data-k="' + k + '" data-s="' + s + '">' + esc(x.title) + '</button>'; }
  function open(t) { return '<a href="#topic/' + t + '">Open ' + S.TOPICS[t] + '</a>'; }
  function awake(l) { return l.filter(function (x) { return !S.resting(x.id); }); }
  function share(x) { return x.got / x.of; }

  /** How far their confidence is above their latest quiz (or, with v 'exam', their exam marks), in whole points out of 100. */
  function gap(x, v) { return x.conf * 20 - pct(x[v || 'quiz']); }
  /** One rating to change, beside what it is compared with: the latest quiz, or with v 'exam' the exam marks. */
  function rating(x, topic, v, learn) {     // learn: the topic is part-way in school, and this key idea is learnt ('now') or not yet ('later')
    var c = x[v || 'quiz']; c = c && c.of ? c : null; var name = '<b>' + esc(called(x.id)) + '</b><small>' + (topic ? S.TOPICS[S.by[x.id].t] : c ? (v === 'exam' ? 'Exam ' : 'Quiz ') + out(c) : 'Not tried') + '</small>';
    return '<li class="r-rw r-rt' + (learn ? ' r-lt' : '') + (learn === 'later' ? ' r-off' : '') + '" data-id="' + x.id + (x.id === at.star ? '" aria-current="true' : '') + '"><span class="r-nm">' + '<button data-more="' + x.id + '" aria-expanded="false"><span>' + name + '</span>' + I('down') + '</button></span><span class="r-br r-2">' + D.track('conf', x.conf ? x.conf * 20 : null) + D.track(v || 'quiz', c ? pct(c) : null) + '</span>' + (learn === 'later' ? Pages.rate(0, x.id, true) : Pages.rate(x.conf, x.id, true)) + (learn ? '<label class="r-ny"><input type="checkbox" data-sc="later" data-t="' + S.by[x.id].t + '" data-k="' + x.id + '"' + (learn === 'later' ? ' checked' : '') + '><span>Not learnt yet</span></label>' : '') + '</li>';
  }
  /** When rating this topic is the step a session has reached, Done takes the session on. */
  function step(t) { var g = Plan.live(), s = g && g.steps[g.i]; return s && s.k === 'rate' && s.t === t ? '<button class="blue" data-pl="rated" data-t="' + t + '">Done</button>' : ''; }
  /** What an idea or core skill scored in the session: its latest quiz, and all its exam questions together. */
  function scored(id, g) {
    function today(r) { return r.t >= g.t0; }
    var q = quizzes(id).filter(today).sort(newest)[0] || g.did.filter(function (d) { return d.star === id && d.of; }).pop(), e = !S.by[id] ? [] : S.onStar(id).filter(function (r) { return S.isExam(r) && today(r); });
    function one(v, name, x) { return '<span><i class="d-sw d-' + v + '"></i>' + name + '<b>' + out(x) + '</b></span>'; }
    return (q ? one('quiz', 'Quiz', q) : '') + (e.length ? one('exam', 'Exam questions', e.reduce(function (o, r) { return { got: o.got + r.got, of: o.of + r.of }; }, { got: 0, of: 0 })) : '');
  }
  /** The last minute of a session (John, 26 Dec): the confidence ratings for what it covered and nothing else, each beside today's score. Before the end, the same page for what the session will cover. */
  function session() {
    var g = Plan.live(), end = g && g.steps[g.i].k === 'end' && g.did.length;
    return '<main class="dsh r-pg r-end" id="main"><div class="r-top"><div class="r-tt"><a class="r-back" href="#home">' + I('back') + 'Home</a><h1>Review confidence</h1></div>' + (end ? '<button class="blue" data-pl="close">Finish session</button>' : '') + '</div><section class="r-main">' + D.ratingKey() + '<ul class="r-ls">' + D.ideas().map(function (id) {
      var k = !S.by[id], x = k ? D.coreLife()[id] : S.life()[id];
      return '<li class="r-rw r-se" data-id="' + id + '"><span class="r-nm"><b>' + esc(called(id)) + '</b><small>' + (k ? S.SKILLS[D.CORE[id].skill - 1] : S.TOPICS[S.by[id].t]) + '</small></span><span class="r-td">' + (g ? scored(id, g) : '') + '</span>' + Pages.rate(x.level || 0, id, true) + '</li>'; }).join('') + '</ul></section></main>';
  }
  var RATED = [['d-sw d-conf', 'Confidence'], ['d-sw d-quiz', 'Latest quiz']];

  /** Nothing to compare yet: rate the topic they are on, or once that is rated, take a quiz on it. */
  function begin() { var t = TopicMap.first(); return !StudentSchool.rated(t).all ? '<a class="gold" href="' + to('conf', t) + '">Rate ' + S.TOPICS[t] + '</a>' : TopicSpace.next(t); }
  /** The quiz to do next: one due for review, then where the diagnostic test says to start, then the lowest score, then the first not tried. */
  function next(tried, rest) {
    var l = awake(tried), weak = l[0] && S.start(S.by[l[0].id].t), x = l.filter(function (x) { return x.due; })[0] || l.filter(function (x) { return x.id === weak; })[0] || l.filter(function (x) { return share(x.quiz) < .9; })[0], y = awake(rest)[0];
    return x ? start(x.due ? 'review' : x.id === weak ? S.lesson(weak).kind : share(x.quiz) < .5 ? 'learn' : 'check', x.id) : y ? start('learn', y.id) : '';
  }
  function low(a, b) { return (b.due ? 1 : 0) - (a.due ? 1 : 0) || share(a.quiz) - share(b.quiz); }

  var TOPIC = {
    quiz: function (m, t) {
      var l = m.ideas.filter(function (x) { return x.quiz; }).sort(low), rest = m.ideas.filter(function (x) { return !x.quiz; });
      return head(S.TOPICS[t], 'Quizzes on ' + m.tried + ' of ' + m.of + (m.due ? ' · <strong>' + m.due + ' to review</strong>' : '') + ' · ' + open(t), TopicSpace.next(t)) +
        (l.length ? key([['d-sw d-quiz', 'Latest quiz'], ['r-was', 'Quiz before']]) : '') +
        '<ul class="r-ls">' + l.map(function (x) { var q = quizzes(x.id); return result({ name: S.name(x.id), note: (x.due ? '<strong>To review</strong> · ' : '') + S.date(x.quiz.t), x: x.quiz, was: q[q.length - 2], more: x.id }); }).concat(rest.map(function (x) { return result({ name: S.name(x.id), note: 'No quiz yet', more: x.id }); })).join('') + '</ul>';
    },
    conf: function (m, t) {     // surest compared with the quiz first; on a tie, the lower quiz
      function order(x) { return x.conf ? x.quiz ? gap(x) : -200 : -300; }
      var l = m.ideas.slice().sort(function (a, b) { return order(b) - order(a) || (a.quiz && b.quiz ? share(a.quiz) - share(b.quiz) : 0); }), sure = awake(l).filter(function (x) { return x.conf && x.quiz && gap(x) >= SURE; })[0];
      /* where school is with this topic decides what there is to rate (John, 26 Dec): nothing yet, all but the ones marked not learnt yet, or all of them. In a topic not started, ones already worked on stay in view */
      var C = StudentSchool, on = C.state(t), no = C.later(t), r = C.rated(t), none = C.asked(t) && on === 'none', now = on === 'started' ? m.ideas : l.filter(function (x) { return !none || x.id === at.star || x.conf || x.quiz || x.exam.of; });     // part-way, the rows stay in the order they are taught, so a tick never moves one
      return head(S.TOPICS[t], (none ? '' : r.n + ' of ' + r.of + ' rated · ') + open(t), step(t) || (sure ? start('check', sure.id) : '')) + '<div class="r-in"><b>In school:</b>' + C.choice(t) + '</div>' +
        (now.length ? D.ratingKey() + key(RATED) + '<ul class="r-ls">' + now.map(function (x) { return rating(x, false, '', on === 'started' ? no.indexOf(x.id) >= 0 ? 'later' : 'now' : ''); }).join('') + '</ul>' : '');
    },
    exam: function (m, t) {
      var tried = m.ideas.filter(function (x) { return x.exam.of; }).sort(function (a, b) { return share(a.exam) - share(b.exam); }), rest = m.ideas.filter(function (x) { return !x.exam.of; }), next = tried.filter(function (x) { return share(x.exam) < .9; })[0] || rest[0];
      var q = tried.reduce(function (o, x) { return { got: o.got + x.exam.got, of: o.of + x.exam.of }; }, { got: 0, of: 0 }), all = D.tests().filter(function (x) { return x.topic === t && !x.url; }), tests = all.filter(function (x) { return !x.made && x.added !== 'self'; }).map(sat), made = all.filter(function (x) { return x.made; }).sort(newest).map(sat);
      return head(S.TOPICS[t], open(t), adds() + (next ? ask(next.id) : '')) +
        group('School tests', tests) + group('Topic reviews', S.reviews(t).map(sat)) + group('Papers', all.filter(function (x) { return x.added === 'self'; }).map(sat).concat(S.papers(t).map(function (p) { return p.last ? sat({ name: p.name, got: p.last.got, of: p.last.of, t: p.last.t, url: p.url, loose: / (untimed|paused)/.test(p.last.part || '') || p.last.counts === false }) : result({ name: p.name, note: p.marks + ' marks · ' + p.mins + ' minutes', href: p.url, away: true }); })).concat(made)) +
        group('Questions', tried.map(function (x) { return result({ name: S.name(x.id), note: S.date(x.exam.t), x: x.exam, more: x.id }); }).concat(rest.map(function (x) { return result({ name: S.name(x.id), note: 'Not tried', more: x.id }); })), q.of ? '<b>' + out(q) + ' marks</b>' : '');
    }
  };
  /** Add a result (added.js), beside the page's one gold button. */
  function adds() { return window.StudentAdded ? StudentAdded.button() : ''; }
  function ask(s) { return '<a class="gold" href="' + S.examUrl(s) + '" target="_blank" rel="noopener">Exam questions on ' + esc(S.name(s)) + '</a>'; }
  /** A test, exam or paper that has been sat. */
  function sat(x) { return result({ name: x.name, note: S.date(x.t) + (x.addedId ? ' · ' + StudentAdded.note(x) : ''), x: x, edit: x.addedId, grade: x.of >= S.RULES.graded && !x.loose ? 'Grade ' + D.grade(pct(x)) : '', href: x.url, away: true }); }
  function newest(a, b) { return b.t - a.t; }
  function empty(text) { return '<p class="r-no">' + text + '</p>'; }

  /* Core skills: the same three views, with the core skill stars in place of key ideas. Exam marks come from the skills each question is tagged with.
     Until a skill has quizzes, its ratings are compared with its exam marks. */
  var LESSON = '<button class="gold" data-dash="lesson">Read the scale</button>';
  /** Stars where marks went on more than one question come first: a single question says little. */
  function often(x) { var n = x.l.filter(function (r) { return r.got < r.of; }).length; return n > 1 ? 0 : n ? 1 : 2; }
  function skillName(t) { return S.SKILLS[t.charAt(1) - 1]; }
  var SKILL = {
    quiz: function (m, t) {
      var l = m.ideas.filter(function (x) { return x.quiz; }).sort(low), rest = m.ideas.filter(function (x) { return !x.quiz; }), two = t === 's2';
      return head(skillName(t), l.length ? 'Quizzes on ' + m.tried + ' of ' + m.of : '', D.coreNext(m) || (two ? LESSON : '')) + (!l.length && !m.ideas.some(function (x) { return D.coreUrl(x.id); }) ? empty('Quizzes are under construction') :
        (l.length ? key([['d-sw d-quiz', 'Latest quiz'], ['r-was', 'Quiz before']]) : '') + '<ul class="r-ls">' + l.map(function (x) { var q = quizzes(x.id); return result({ name: called(x.id), note: (x.due ? '<strong>To review</strong> · ' : '') + S.date(x.quiz.t), x: x.quiz, was: q[q.length - 2], more: x.id }); }).concat(rest.map(function (x) { return result({ name: called(x.id), note: 'No quiz yet', more: D.coreUrl(x.id) ? x.id : '' }); })).join('') + '</ul>');
    },
    conf: function (m, t) {
      var v = m.tried ? 'quiz' : 'exam', order = function (x) { return x.conf ? x[v] && x[v].of ? gap(x, v) : -200 : -300; };
      return head(skillName(t), m.rated + ' of ' + m.of + ' rated') + D.ratingKey() + key([RATED[0], v === 'quiz' ? RATED[1] : ['d-sw d-exam', 'Exam questions']]) +
        '<ul class="r-ls">' + m.ideas.slice().sort(function (a, b) { return order(b) - order(a); }).map(function (x) { return rating(x, false, v); }).join('') + '</ul>';
    },
    exam: function (m, t) {
      var ids = m.ideas.map(function (x) { return x.id; }), on = ids.filter(function (p) { return m.points[p]; }).sort(function (a, b) { return often(m.points[a]) - often(m.points[b]) || share(m.points[a]) - share(m.points[b]); });
      return head(S.SKILLS[t.charAt(1) - 1], m.n ? out(m.marks) + ' marks on ' + m.n + (m.n === 1 ? ' question' : ' questions') : 'No marks yet', t === 's2' ? LESSON : '') + '<ul class="r-ls">' +
        on.map(function (p) { var x = m.points[p]; return result({ name: called(p), note: x.n + (x.n === 1 ? ' question' : ' questions') + (x.lost ? ' · lost marks on ' + esc(S.name(x.lost)) : ' · ' + S.date(x.t)), x: x, more: p }); }).concat(ids.filter(function (p) { return !m.points[p]; }).map(function (p) { return result({ name: called(p), note: 'Not tried', more: p }); })).join('') + '</ul>';
    }
  };

  var COURSE = {
    quiz: function () {
      var l = [].concat.apply([], S.STARS.map(function (s) { var q = quizzes(s.id); return q.map(function (r, i) { return { r: r, was: q[i - 1], s: s }; }); })).sort(function (a, b) { return b.r.t - a.r.t; }), seen = {};
      l = l.filter(function (x) { if (x.r.kind !== CosmosStars.DIAGNOSTIC) return true; var k = x.s.t + '/' + x.r.t; x.test = 1; return !seen[k] && (seen[k] = 1); }).slice(0, 10);     // a diagnostic test is one row, which opens its result with every mark
      var all = whole().ideas;
      return head('Most recent quizzes', '', TopicSpace.step() || next(all.filter(function (x) { return x.quiz; }).sort(low), all.filter(function (x) { return !x.quiz; }))) + (l.length ? key([['d-sw d-quiz', 'Score'], ['r-was', 'Quiz before']]) + '<ul class="r-ls">' + l.map(function (x) { return result(x.test ? { name: 'Diagnostic test', note: S.TOPICS[x.s.t] + ' · ' + S.date(x.r.t), bare: 1, href: '#diagnostic/' + x.s.t } : { name: S.name(x.s.id), note: S.TOPICS[x.s.t] + ' · ' + S.date(x.r.t), x: x.r, was: x.was, more: x.s.id }); }).join('') + '</ul>' : empty('No quizzes yet'));
    },
    conf: function () {
      var l = whole().ideas.filter(function (x) { return x.conf && x.quiz && !(StudentSchool.asked(S.by[x.id].t) && StudentSchool.state(S.by[x.id].t) === 'none'); }), over = l.filter(function (x) { return gap(x) >= SURE; }).sort(function (a, b) { return gap(b) - gap(a) || pct(a.quiz) - pct(b.quiz); }).slice(0, 5), under = l.filter(function (x) { return gap(x) <= -UNSURE; }).sort(function (a, b) { return gap(a) - gap(b); }).slice(0, 5);
      function rows(a) { return a.map(function (x) { return rating(x, true); }); }
      var sure = awake(over)[0]; return head('Confidence and quizzes', '', sure ? start('check', sure.id) : l.length ? '' : begin()) + (l.length ? D.ratingKey() + key(RATED) + group('Worth checking again', rows(over)) + group('Better than you think', rows(under)) + (over.length || under.length ? '' : empty('Your confidence matches your quizzes')) : empty('Nothing to compare yet'));
    },
    exam: function () {
      var l = D.tests().concat(S.reviews()).sort(newest), a = D.average(), q = [].concat.apply([], S.STARS.map(function (s) { return S.onStar(s.id).filter(function (r) { return S.isExam(r); }); })).sort(newest).slice(0, 6);
      return head('Exams and papers', a ? 'Average grade ' + a.grade + ' · estimated' + (S.mine.target ? ' · target ' + S.mine.target : '') : '', adds() + ask((whole().ideas.filter(function (x) { return x.exam.of; }).sort(function (a, b) { return share(a.exam) - share(b.exam); })[0] || { id: S.STARS[0].id }).id)) + (l.length ? '<ul class="r-ls">' + l.map(sat).join('') + '</ul>' : empty('No school tests or papers yet')) +
        group('Recent questions', q.map(function (r) { return result({ name: S.name(r.star), note: S.TOPICS[S.by[r.star].t] + ' · ' + S.date(r.t), x: r, more: r.star }); }));
    }
  };

  /* ---- using it ---- */
  var went = '';
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.r-pg a,.r-pg button'); if (!b) return;
    went = b.closest('.r-ms') ? '.r-ms' : b.closest('.r-ts') ? '.r-ts' : '';
    if (b.dataset.results === 'start') S.begin(S.task(b.dataset.k, b.dataset.s));
    if (b.dataset.more) more(b);
    if (b.dataset.rate && !at.ses && b.closest('.r-rt')) setTimeout(function () { var fresh = document.createElement('div'); fresh.innerHTML = page(at.v, at.t, at.star); document.querySelector('.r-ms').innerHTML = measures(); document.querySelector('.r-ts').innerHTML = topics(); b.closest('.r-rt').querySelector('.d-conf').outerHTML = D.track('conf', b.dataset.rate * 20); document.querySelector('.r-hd').outerHTML = fresh.querySelector('.r-hd').outerHTML; });
  });
  /** Open or close the results behind a row. The address keeps the one opened last, so Back and the other two measures come back to it. */
  function more(b) {
    var li = b.closest('li'), on = b.getAttribute('aria-expanded') !== 'true', id = b.dataset.more, all = li.querySelector('.r-all');
    b.setAttribute('aria-expanded', on); if (all) all.remove(); if (on) { li.insertAdjacentHTML('beforeend', every(id)); li.scrollIntoView({ block: 'nearest' }); }
    at.star = on ? id : ''; history.replaceState(null, '', to(at.v, at.t, at.star)); document.querySelector('.r-ms').innerHTML = measures();
  }
  document.addEventListener('change', function (e) { if (e.target.dataset.results === 'pick') { went = '.r-pk'; location.hash = to(at.v, /^s/.test(e.target.value) ? e.target.value : +e.target.value); } });
  /** The key idea they came from: its row in the middle of the window, ready to change. */
  function find() { var r = document.querySelector('.r-rt[aria-current]'), b = r && (r.querySelector('[aria-checked=true]') || r.querySelector('[data-rate]')); if (b) { r.scrollIntoView({ block: 'center' }); b.focus({ preventScroll: true }); }
    var o = document.querySelector('button.r-rw[aria-expanded=true]'); if (o) { o.parentNode.scrollIntoView({ block: 'nearest' }); if (!went) o.focus({ preventScroll: true }); } }
  addEventListener('hashchange', function () { if (!/^#results/.test(location.hash)) return; var a = went && document.querySelector(went === '.r-pk' ? '.r-pk select' : went + ' [aria-current]'); if (a) a.focus({ preventScroll: true }); find(); went = ''; });
  addEventListener('cosmos-drawn', find);
  return { page: page, coreExams: coreExams };
})();
