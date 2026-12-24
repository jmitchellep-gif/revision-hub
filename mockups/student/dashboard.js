/* The student dashboard, story off: ChatGPT's design of 24 Dec, approved by John for a prototype
   (design-collaboration/approved/README.md). dashboard.html is the same website as index.html with this Home and top bar.
   Every number comes from the student's own results (Stu) and the session from the planner (Plan). Colours: --dash- in tokens.css. */
window.Dash = (function () {
  'use strict';
  var S = Stu, I = Art.icon, esc = QText.esc, LENS = [20, 40, 60], SKILL_STEPS = 27;     // steps planned for Data and graphs (draft ladder)
  var KIND = { review: 'Review', mixed: 'Review', check: 'Check', learn: 'Learn', improve: 'Improve', exam: 'Exam questions and review', lab: 'Simulation', diagnostic: 'Diagnostic test', practise: 'Practise', rate: 'Rate', rest: 'Break', end: 'Review confidence' };
  var PAUSE = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 7v10M15 7v10"/></svg>', UP = '<span class="d-up">' + I('down') + '</span>';
  function count(n, w) { return n + ' ' + w + (n === 1 ? '' : 's'); }
  function min(n) { return '<span class="nw">' + n + ' min</span>'; }
  function isPause(s) { return s.k === 'rest' || s.k === 'end'; }
  /** Text with its dates kept on one line. */
  function dated(t) { return esc(t).replace(/on (\w{3}) (\d+) (\w{3})/g, '<span class="nw">on $1 $2 $3</span>'); }

  /* ---- the top bar ---- */
  function bar(on) {
    var L = [['home', 'Home'], ['topics', 'Topics'], ['skills', 'Skills'], ['exams', 'Exams'], ['labs', 'Simulations'], ['plan', 'Plan'], ['results', 'My results']];
    return '<a class="brand" href="#home"><span class="gal" aria-hidden="true"></span>Cosmos</a><nav class="nav" aria-label="Main">' + L.map(function (x) { return '<a href="#' + x[0] + '"' + (on === x[0] ? ' aria-current="page"' : '') + '>' + x[1] + '</a>'; }).join('') + '<button class="navtools" data-act="tools">Tools</button></nav>' +
      '<div class="me"><button class="who tl2" data-act="tools">Tools</button><span class="sty" role="img" aria-label="Story, off">Story<i></i></span><button class="who" data-act="me" aria-expanded="false" aria-label="' + esc(S.who) + '"><span class="wn">' + esc(S.who) + '</span><span class="d-av" aria-hidden="true">' + esc(S.who.charAt(0)) + '</span></button><button class="who more" data-act="nav" aria-expanded="false">Menu</button></div>';
  }

  /* ---- today's session ---- */
  /** Steps as stops: a lesson and the check on the same key idea are one stop. The last stop goes if there is no time left for it. */
  function stops(seq) {
    var out = [], n = 0;
    for (var i = 0; i < seq.length; i++) {
      var s = seq[i]; if (s.k === 'end' && s.m < 2) continue;
      if (s.k === 'learn' && seq[i + 1] && seq[i + 1].k === 'check' && seq[i + 1].star === s.star) { out.push({ s: s, at: i, parts: [s, seq[i + 1]], n: ++n }); i++; }
      else out.push({ s: s, at: i, parts: [s], n: s.k === 'rest' ? null : ++n });
    }
    return out;
  }
  function total(seq) { return seq.reduce(function (n, s) { return n + s.m; }, 0); }
  function work(seq) { return seq.filter(function (s) { return s.k !== 'end'; }); }
  function doing(g) { return g.s.k === 'exam' ? KIND.exam + ' <span class="d-own">' + min(g.s.m) + '</span>' : g.parts.map(function (s) { return '<span class="nw">' + KIND[s.k] + ' ' + s.m + ' min</span>'; }).join(' · '); }
  /** Minutes for the last stop, and any left over, from the time chosen. A session under way has no spare time to show. */
  function last(seq, left) { var m = left == null ? seq[seq.length - 1].m : left; return min(Math.min(5, m)) + ' <span class="nw">· optional</span>' + (m > 5 ? ' <span class="d-own nw">' + (m - 5) + ' min spare</span>' : ''); }
  function name(s) { return s.name || (s.k === 'end' ? KIND.end : s.title); }
  function stop(g, seq, left) {
    var s = g.s, end = s.k === 'end', b = '<span class="d-dot">' + (s.k === 'rest' ? PAUSE : g.n) + '</span><span class="d-tx">' + (isPause(s) ? '<b>' + KIND[s.k] + '</b><span class="d-ty">' + (end ? last(seq, left) : min(s.m)) + '</span>' : '<span class="d-ty">' + doing(g) + '</span><b>' + esc(name(s)) + '</b>' + (s.k === 'exam' ? '<span class="d-nt">' + s.why + '</span>' : '')) + '</span>';
    return end ? '<button class="d-stop d-end" data-dash="confidence">' + b + '</button>' : s.k === 'rest' ? '<div class="d-stop d-rest">' + b + '</div>' : '<button class="d-stop" data-dash="open" data-n="' + g.at + '">' + b + '</button>';
  }
  function widths(l) { return l.map(function (g) { return g.s.k === 'end' ? 'minmax(112px,.7fr)' : g.s.k === 'rest' ? 'minmax(56px,.4fr)' : 'minmax(0,1.3fr)'; }).join(' '); }
  function path(l, seq, btn, left) {
    var a = l[0], s = a.s, why = s.k === 'rest' ? '' : s.k === 'end' ? 'How confident are you now?' : s.k === 'mixed' ? s.run.stars.map(S.name).join(' · ') : s.why || '';
    return '<div class="d-path' + (s.k === 'mixed' || name(s).length > 24 ? ' d-wide' : '') + '"><div class="d-first"><p class="d-ty"><span class="d-dot">' + (s.k === 'rest' ? PAUSE : a.n) + '</span><span>' + (isPause(s) ? '<span class="nw">' + Math.min(5, s.m) + ' min</span>' : doing(a)) + '</span></p><h2>' + esc(isPause(s) ? KIND[s.k] : name(s)) + '</h2>' + (why ? '<p class="d-rs">' + dated(why) + '</p>' : '') + '<div class="d-go2">' + btn + '</div></div>' +
      (l.length > 1 ? '<div class="d-route" style="--cols:' + widths(l.slice(1)) + '">' + l.slice(1).map(function (g) { return stop(g, seq, left); }).join('') + '</div>' : '') + '</div>';
  }
  function gold(words, act) { return '<button class="gold" ' + act + '>' + words + '</button>'; }
  function heading() {
    var t = S.mine.test || S.base.test, d = t ? CosmosStars.dayOf(t.t) - CosmosStars.dayOf(Date.now()) : 9;
    return d >= 0 && d <= 2 ? S.TOPICS[t.topic] + ' test ' + (['today', 'tomorrow'][d] || 'on ' + S.date(t.t)) : 'Recommended revision';
  }
  function session() {
    var g = Plan.live(); if (g && g.steps[g.i].k === 'end' && !g.did.length) { S.mine.session = null; S.save(); g = null; } if (g) return underWay(g);
    var choose = Plan.blank() && S.mine.topic == null, len = Plan.length(), seq = plan(), l = stops(seq), lens = LENS.indexOf(len) < 0 ? LENS.concat(len) : LENS;
    return '<section class="d-ses" aria-label="Session"><div class="d-sh"><h1>' + (choose ? 'What are you studying?' : heading()) + '</h1>' + (!choose && S.mine.topic != null ? '<button class="edt d-dif" data-pl="anytopic">Choose a different topic</button>' : '') + '<div class="d-seg" role="group" aria-label="Session length">' + lens.map(function (m) { return '<button data-pl="len" data-n="' + m + '" aria-pressed="' + (m === len) + '">' + (m === 60 ? '1 hour' : m + ' min') + '</button>'; }).join('') + '</div>' + (choose ? '' : '<button class="edt" data-dash="edit">Edit plan</button>') + '</div>' +
      (choose ? '<div class="d-picks">' + [1, 2, 3, 4, 5, 6, 7, 8].map(function (t) { return '<button data-pl="topic" data-n="' + t + '">' + S.TOPICS[t] + '</button>'; }).join('') + '<button data-pl="topic" data-n="0">Not sure</button></div>' :
        isPause(l[0].s) ? '<p class="d-nt">Nothing left in this session</p>' : path(l, seq, gold('Start session', 'data-pl="start"'))) + '</section>';
  }
  /** Today's plan, with the minutes left over at the end of it. */
  function plan() { var seq = Plan.plan(), e = seq[seq.length - 1], w = total(work(seq)), o = Plan.isOwn() ? total(work(S.mine.own.seq)) : w; e.m = Math.max(0, Plan.length() - o); return seq; }
  /** The stops still to do, with the numbers they had at the start. The last stop is always there, because finishing the session is on it. */
  function left(g) {
    var seq = g.steps.map(function (s) { return s.k === 'end' ? Object.assign({}, s, { m: Math.max(2, s.m) }) : s; });
    return stops(seq).filter(function (x) { var end = x.at + x.parts.length; if (x.at < g.i && end > g.i) { x.parts = x.parts.slice(g.i - x.at); x.at = g.i; x.s = x.parts[0]; } return end > g.i; });
  }
  function underWay(g) {
    var s = g.steps[g.i], l = left(g), held = Run.held(), same = held && s.run && held.type === s.run.type && (held.star || '') === (s.run.star || '');
    var skip = '<button class="edt d-lt" data-pl="skip">Skip</button>', btn = s.k === 'end' ? gold('Finish session', 'data-pl="go"') : s.k === 'rest' ? gold('Carry on', 'data-pl="skip"') : s.opened ? gold('Done', 'data-pl="did"') + '<button class="edt d-lt" data-pl="go">Open again</button>' + skip : gold(same || g.i ? 'Carry on' : 'Start', 'data-pl="go"') + skip;
    return '<section class="d-ses" aria-label="Session"><div class="d-sh"><h1>' + heading() + '</h1>' + (s.k === 'end' ? '' : '<button class="edt" data-pl="stop">End session</button>') + '</div>' + path(l, g.steps, btn, Math.min(5, g.steps[g.steps.length - 1].m) || 2) + '</section>';
  }
  /** Do one stop on its own, or go on to it if the session has reached it. */
  function open(n) {
    var g = Plan.live(), s = (g ? g.steps : Plan.plan())[n]; if (!s) return;
    if (g && g.i === n) return Plan.go(); if (s.run) return Run.start(s.run); if (s.href) window.open(s.href, '_blank');
  }

  /* ---- grades and totals ---- */
  /** School exams, and tests and timed papers of 30 marks or more (John, 24 Dec). Question practice doesn't count. */
  function exams() {
    var l = (S.base.exams || []).slice(), by = {};
    S.base.results.forEach(function (r) { if (r.kind !== 'Teacher exam') return; var k = r.t + '/' + S.by[r.star].t; (by[k] = by[k] || { got: 0, of: 0, t: r.t }).got += r.got; by[k].of += r.of; });
    Object.keys(by).forEach(function (k) { l.push(by[k]); });
    [1, 2, 3, 4, 5, 6, 7, 8].forEach(function (t) { S.papers(t).forEach(function (p) { if (p.last && !/ (untimed|paused)/.test(p.last.part)) l.push(p.last); }); });
    return l.filter(function (x) { return x.of >= 30; });
  }
  /** The grade for the average percentage, from Pearson's boundaries. An estimate, and it says so. */
  function average() {
    var l = exams(); if (!l.length) return null; var p = l.reduce(function (n, x) { return n + 100 * x.got / x.of; }, 0) / l.length, G = COSMOS_GRADES[LK_ROUTE], i = 0;
    while (i < G.pct.length && p < G.pct[i]) i++; return { grade: G.grades[i] || 'U', n: l.length };
  }
  function level(s) { var L = S.life()[s]; return L.stage || (L.tries ? 1 : 0); }
  function stats() {
    var a = average(), n = S.STARS.filter(function (s) { return level(s.id); }).length;
    function stat(label, value, note, act) { var h = '<span class="d-lb">' + label + '</span><span class="d-vl">' + value + (note ? ' <small>' + note + '</small>' : '') + '</span>'; return act ? '<button class="d-st ed2" ' + act + '>' + h + I('pen') + '</button>' : '<div class="d-st">' + h + '</div>'; }
    return '<section class="d-sts" aria-label="Grades and totals">' + stat('Target grade', S.mine.target || '–', S.mine.target ? '' : 'Not set', 'data-act="target"') + stat('Average exam grade', a ? a.grade : '–', a ? 'estimated · ' + count(a.n, 'exam') : 'No exams yet') + stat('Key ideas tried', n + ' of ' + S.STARS.length) + '</section>';
  }

  /* ---- physics knowledge and core skills ---- */
  /** The three bars, all from 0 to 100, in the order they are drawn. Exam questions need NEED marks before there is a bar. */
  var BARS = [['quiz', 'Quizzes'], ['conf', 'Confidence'], ['exam', 'Exam questions']], NEED = 10;
  function pc(got, of) { return Math.round(100 * got / of); }
  /** Exam questions on one key idea: every mark so far. */
  function marks(s) { return S.onStar(s).reduce(function (o, r) { if (r.kind === 'Exam question') { o.got += r.got; o.of += r.of; o.t = Math.max(o.t, r.t); } return o; }, { got: 0, of: 0, t: 0 }); }
  /** What the bars and the pop-up show for a topic. ideas: each key idea with its latest quiz, rating and exam marks. */
  function facts(t) {
    var L = S.life(), ideas = S.starsOf(t).map(function (s) { return { id: s.id, quiz: S.lastCheck(s.id), conf: L[s.id].level || 0, exam: marks(s.id), due: L[s.id].fading }; });
    var tried = ideas.filter(function (x) { return x.quiz; }), rated = ideas.filter(function (x) { return x.conf; }), papers = S.papers(t).filter(function (p) { return p.last; });
    var e = ideas.map(function (x) { return x.exam; }).concat(papers.map(function (p) { return p.last; })).reduce(function (o, x) { return { got: o.got + x.got, of: o.of + x.of }; }, { got: 0, of: 0 });
    function mean(l, f) { return l.length ? l.reduce(function (n, x) { return n + f(x); }, 0) / l.length : null; }
    var quiz = mean(tried, function (x) { return 100 * x.quiz.got / x.quiz.of; }), conf = mean(rated, function (x) { return x.conf; });
    return { ideas: ideas, of: ideas.length, tried: tried.length, rated: rated.length, due: ideas.filter(function (x) { return x.due; }).length, papers: papers, marks: e, mean: conf,
      quiz: quiz == null ? null : Math.round(quiz), conf: conf == null ? null : Math.round(conf * 20), exam: e.of < NEED ? null : pc(e.got, e.of) };
  }
  function track(k, v) { return '<span class="d-tk d-' + k + (v == null ? ' d-none' : v === 0 ? ' d-zero' : '') + '">' + (v === 0 ? '0' : v ? '<i style="width:' + v + '%"></i>' : '') + '</span>'; }
  function row(t) {
    var m = facts(t), test = S.mine.test || S.base.test, d = test && test.topic === t ? CosmosStars.dayOf(test.t) - CosmosStars.dayOf(Date.now()) : 9;
    var say = S.TOPICS[t] + ': ' + m.tried + ' of ' + m.of + ' tried' + (m.due ? ', ' + m.due + ' to review' : '') + '. Quizzes ' + (m.quiz == null ? 'none yet' : m.quiz + '%') + '. Confidence ' + (m.conf == null ? 'not rated' : m.mean.toFixed(1) + ' out of 5') + '. Exam questions ' + (m.exam == null ? m.marks.of ? count(m.marks.of, 'mark') + ' so far' : 'none yet' : m.exam + '%');
    return '<button class="d-tpw' + (d >= 0 && d <= 2 ? ' d-due' : '') + '" data-dash="topic" data-n="' + t + '" aria-label="' + esc(say) + '"><span class="d-tn"><b>' + S.TOPICS[t] + '</b><small>' + (m.tried ? m.tried + ' of ' + m.of + ' tried' : 'Not started') + '</small>' + (m.due ? '<small class="d-rv">' + m.due + ' to review</small>' : '') + '</span>' +
      '<span class="d-brs">' + BARS.map(function (b) { return '<span class="d-bw" data-v="' + b[0] + '">' + track(b[0], m[b[0]]) + '</span>'; }).join('') + '</span></button>';
  }
  function legend() { return '<ul class="d-lgd">' + BARS.map(function (b) { return '<li><i class="d-sw d-' + b[0] + '"></i>' + b[1] + '</li>'; }).join('') + '</ul>'; }
  /* The skills pages keep one record for the browser (lk-skills). What was passed after this student opened a lesson from here is theirs. */
  function get(k) { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } }
  function skillSteps() {
    var o = get('cs-skills-who'), now = get('lk-skills'), mine = S.mine.steps || {};
    if (o.who === S.id) { Object.keys(now).forEach(function (k) { if (now[k].pass && (o.had || []).indexOf(k) < 0) mine[k] = 1; }); if (JSON.stringify(mine) !== JSON.stringify(S.mine.steps || {})) { S.mine.steps = mine; S.save(); } }
    return Object.keys(mine).length;
  }
  function openSkill() { skillSteps(); var now = get('lk-skills'); try { localStorage.setItem('cs-skills-who', JSON.stringify({ who: S.id, had: Object.keys(now).filter(function (k) { return now[k].pass; }) })); } catch (e) {} location.href = '../lightkeeper/skills/index.html#8.3'; }
  function skills() {
    var n = skillSteps();
    return ['Calculations', 'Data and graphs', 'Practical skills', 'Exam technique'].map(function (w, i) { return '<div class="d-skw"><div><b>' + w + '</b>' + (i === 1 ? '<button data-dash="skill">Read the scale' + I('go') + '</button>' : '<small>Under construction</small>') + '</div>' + (i === 1 ? '<div class="d-skt"><small>' + n + ' of ' + SKILL_STEPS + ' steps</small><span class="d-tk"><i style="width:' + 100 * n / SKILL_STEPS + '%"></i></span></div>' : '') + '</div>'; }).join('');
  }
  /** On a phone each of these opens and closes; which are open is kept while the page is. */
  var shown = {};
  function part(k, cls, title, extra, inner) { return '<section class="' + cls + (shown[k] ? ' open' : '') + '"><div class="ph2"><h2><button class="d-fd" data-dash="fold" data-k="' + k + '" aria-expanded="' + !!shown[k] + '">' + title + I('down') + '</button><span>' + title + '</span></h2>' + extra + '</div>' + inner + '</section>'; }
  function home() {
    return '<main class="dsh" id="main">' + session() + stats() + '<div class="d-kno">' + part('know', 'd-phy', 'Physics knowledge', legend(), '<div class="tps2"><div>' + [1, 2, 3, 4].map(row).join('') + '</div><div>' + [5, 6, 7, 8].map(row).join('') + '</div></div>') + part('skill', 'd-skl', 'Core skills', '', '<div class="d-sks">' + skills() + '</div>') + '</div></main>';
  }
  function results() { return Pages.head('My results', '', '', true) + '<main class="wrap" id="main"><section class="panel pad"><p class="uc2">Under construction</p></section></main>'; }

  /* ---- pop-ups ---- */
  /** What is behind a topic's three bars, one at a time, with what needs work first. */
  function tabs(t, v) {
    var m = facts(t), val = { quiz: m.quiz == null ? '–' : m.quiz + '%', conf: m.mean == null ? '–' : m.mean.toFixed(1) + ' / 5', exam: m.exam == null ? m.marks.of ? m.marks.got + ' / ' + m.marks.of : '–' : m.exam + '%' };
    return BARS.map(function (b) { return '<button role="tab" data-dash="view" data-n="' + t + '" data-v="' + b[0] + '" aria-selected="' + (b[0] === v) + '"><span><i class="d-sw d-' + b[0] + '"></i>' + b[1] + '</span><b>' + val[b[0]] + '</b></button>'; }).join('');
  }
  function part2(title, l) { return l.length ? (title ? '<h3>' + title + '</h3>' : '') + '<ul class="d-dtl">' + l.join('') + '</ul>' : ''; }
  function line(name, note, value, href, away) {
    var h = '<span><b>' + esc(name) + '</b>' + (note ? '<small>' + note + '</small>' : '') + '</span><em>' + value + '</em>';
    return '<li>' + (href ? '<a href="' + href + '"' + (away ? ' target="_blank" rel="noopener"' : '') + '>' + h + I('go') + '</a>' : '<div>' + h + '</div>') + '</li>';
  }
  function ratingKey() { return '<ol class="ky">' + Pages.LEVELS.map(function (w, i) { return '<li><b class="r' + (i < 2 ? 'low' : i === 2 ? 'mid' : 'high') + '">' + (i + 1) + '</b>' + w + '</li>'; }).join('') + '</ol>'; }
  var VIEW = {
    quiz: function (m) {
      function low(a, b) { return (b.due ? 1 : 0) - (a.due ? 1 : 0) || a.quiz.got / a.quiz.of - b.quiz.got / b.quiz.of; }
      return part2('', m.ideas.filter(function (x) { return x.quiz; }).sort(low).map(function (x) { return line(S.name(x.id), (x.due ? '<strong>To review</strong> · ' : '') + S.date(x.quiz.t), x.quiz.got + ' / ' + x.quiz.of, '#star/' + x.id); })) +
        part2('Not tried', m.ideas.filter(function (x) { return !x.quiz; }).map(function (x) { return line(S.name(x.id), '', '', '#star/' + x.id); }));
    },
    conf: function (m) {     // the ideas they are surest of compared with their quiz come first
      function gap(x) { return x.conf ? x.quiz ? x.conf / 5 - x.quiz.got / x.quiz.of : -2 : -3; }
      return ratingKey() + m.ideas.slice().sort(function (a, b) { return gap(b) - gap(a) || (a.quiz && b.quiz ? a.quiz.got / a.quiz.of - b.quiz.got / b.quiz.of : 0); }).map(function (x) { return '<div class="rr"><span><b>' + esc(S.name(x.id)) + '</b><small>' + (x.quiz ? 'Quiz ' + x.quiz.got + ' / ' + x.quiz.of : 'Not tried') + '</small></span>' + Pages.rate(x.conf, x.id, true) + '</div>'; }).join('');
    },
    exam: function (m, t) {
      var s = S.topic(t).teacher, tests = S.papers(t).map(function (p) { var l = p.last; return line(p.name, l ? S.date(l.t) : p.marks + ' marks · ' + p.mins + ' minutes', l ? l.got + ' / ' + l.of : '', p.url, true); });
      var tried = m.ideas.filter(function (x) { return x.exam.of; }), all = tried.reduce(function (o, x) { return { got: o.got + x.exam.got, of: o.of + x.exam.of }; }, { got: 0, of: 0 });
      return part2('School tests', s.pct == null ? [] : [line('Test', S.date(s.t), s.pct + '%')]) + part2('Papers', tests) + part2('Questions<span>' + all.got + ' / ' + all.of + ' marks</span>', tried.sort(function (a, b) { return a.exam.got / a.exam.of - b.exam.got / b.exam.of; }).map(function (x) { return line(S.name(x.id), S.date(x.exam.t), x.exam.got + ' / ' + x.exam.of, S.examUrl(x.id), true); })) +
        part2(all.of ? 'Not tried' : 'Questions', m.ideas.filter(function (x) { return !x.exam.of; }).map(function (x) { return line(S.name(x.id), '', '', S.examUrl(x.id), true); }));
    }
  };
  function topicPop(t, v) {
    var n = S.TOPICS[t]; Pages.pop(n, '', '<button class="quiet" data-act="shut">Close</button><a class="blue" href="#topic/' + t + '">Open ' + n + '</a>');
    var p = document.querySelector('.pop'), h = document.createElement('div'); p.classList.add('tdp'); h.className = 'd-tabs'; h.setAttribute('role', 'tablist'); h.setAttribute('aria-label', n); p.insertBefore(h, p.querySelector('.pb')); p.querySelector('.pb').setAttribute('role', 'tabpanel'); view(t, v || 'quiz');
  }
  function view(t, v) {
    var p = document.querySelector('.tdp'), b = p.querySelector('.pb'); p.querySelector('.d-tabs').innerHTML = tabs(t, v); b.innerHTML = VIEW[v](facts(t), t); b.scrollTop = 0; b.setAttribute('aria-label', BARS.filter(function (x) { return x[0] === v; })[0][1]);
    p.dataset.t = t; p.querySelector('[aria-selected=true]').focus({ preventScroll: true });
  }
  function confidencePop() {
    var g = Plan.live(), seen = {}, L = S.life(), ids = [].concat.apply([], work(g ? g.steps : Plan.plan()).map(function (s) { return s.run && s.run.stars || (s.star ? [s.star] : []); })).filter(function (s) { return !seen[s] && (seen[s] = 1); });
    Pages.pop(KIND.end, ratingKey() + ids.map(function (s) { return '<div class="rr"><b>' + esc(S.name(s)) + '</b>' + Pages.rate(L[s].level, s, true) + '</div>'; }).join('')); document.querySelector('.pop').classList.add('cfp');
  }

  /* Edit plan: a copy of today's plan, kept when Done is pressed */
  var draft = null, asked = null, past = [];
  function balance() { return Plan.length() - total(work(draft)); }
  function most(s) { return Math.ceil(Plan.marksOn(s.star) * Plan.perMark()); }
  function budget() { var b = balance(); function kept(t) { return t.replace(/(\d+) min/g, '$1\u00a0min'); } return kept(b < 0 ? -b + ' min over budget' : Plan.length() + ' min · ' + (b < 2 ? b + ' min spare' : Math.min(5, b) + ' min for confidence review' + (b > 5 ? ' · ' + (b - 5) + ' min spare' : ''))); }
  function editor() {
    var l = work(draft), b = balance(), num = {}, acts = l.filter(function (s) { return !isPause(s); }).length; stops(l).forEach(function (g) { num[g.at] = g.n; });
    return '<p class="d-bud' + (b < 0 ? ' over' : '') + '" role="status">' + budget() + '</p><ol class="d-eds">' + l.map(function (s, i) {
      return '<li><span class="d-ix">' + (s.k === 'rest' ? PAUSE : num[i] || '') + '</span><span class="d-en"><b>' + KIND[s.k] + '</b>' + (s.name ? '<small>' + esc(s.name) + '</small>' : '') + '</span>' +
        (s.k === 'exam' ? '<span class="d-stp"><button data-dash="less" data-n="' + i + '" aria-label="2 minutes less"' + (s.m < 5 ? ' disabled' : '') + '>' + I('minus') + '</button><span>' + s.m + ' min</span><button data-dash="more" data-n="' + i + '" aria-label="2 minutes more"' + (s.m >= most(s) ? ' disabled' : '') + '>' + I('plus') + '</button></span>' : '<span class="d-pt">' + s.m + ' min · ' + (s.k === 'rest' ? 'suggested' : 'estimate') + '</span>') +
        (s.k === 'rest' ? '<span class="d-mu"></span>' : '<button class="d-mu" data-dash="up" data-n="' + i + '" title="Move earlier" aria-label="Move earlier"' + (i ? '' : ' disabled') + '>' + UP + '</button>') + '<button class="d-rm" data-dash="drop" data-n="' + i + '"' + (s.k !== 'rest' && acts < 2 ? ' disabled' : '') + '>' + (s.k === 'rest' ? 'Skip' : 'Remove') + '</button></li>'; }).join('') +
      '<li><span class="d-ix">' + (b < 2 ? '' : stops(l).filter(function (g) { return g.n; }).length + 1) + '</span><span class="d-en"><b>' + KIND.end + '</b></span><span class="d-pt">' + (b < 2 ? 0 : Math.min(5, b)) + ' min · optional</span><span class="d-mu"></span><span class="d-rm"></span></li></ol>';
  }
  function edit() { past = []; draft = Plan.plan(); asked = JSON.stringify(work(draft)); Pages.pop('Edit plan', editor(), '<button class="quiet" data-dash="reset">' + I('undo') + 'Reset<span class="d-xs">suggestion</span></button><span class="d-gap"></span><button class="quiet" data-act="shut">Cancel</button><button class="blue" data-dash="done">Done</button>'); document.querySelector('.pop').classList.add('edp'); }
  /** Draw the plan again after a change, with the same button in use, or the next best one if that has gone or can't be used now. */
  function redo(act, n) {
    if (act === 'reset') n = '';
    var b = document.querySelector('.edp .pb'), y = b.scrollTop; b.innerHTML = editor(); b.scrollTop = y; document.querySelector('.edp [data-dash=done]').disabled = balance() < 0;
    var f = [act === 'reset' ? '[data-dash=reset]' : act && '[data-dash=' + act + '][data-n="' + n + '"]', '[data-dash=' + ({ more: 'less', less: 'more', up: 'drop' }[act] || 'drop') + '][data-n="' + n + '"]', '[data-act=shut]'].map(function (q) { return q && document.querySelector('.edp ' + q); }).filter(function (x) { return x && !x.disabled; })[0]; if (f) f.focus();
  }
  function done() {
    var l = work(draft), same = JSON.stringify(l) === asked, sug = JSON.stringify(l) === JSON.stringify(work(Plan.build(Plan.length()))); if (balance() < 0) return; Pages.shut(); if (same) return;
    l.push({ k: 'end', m: Math.min(5, Math.max(0, balance())), name: '', title: 'Finish' }); setTimeout(function () { var b = document.querySelector('[data-dash=edit]'); if (b) b.focus({ preventScroll: true }); }); Plan.keep(l, sug ? 'Back to the suggested plan' : 'Changed your plan');
  }
  var ACT = {
    edit: edit, done: done, skill: openSkill, confidence: confidencePop, topic: function (d, b, e) { var x = e.target.closest('[data-v]'); topicPop(+d.n, x && x.dataset.v); }, view: function (d) { view(+d.n, d.v); }, open: function (d) { open(+d.n); },
    reset: function () { step(); draft = Plan.build(Plan.length()); redo('reset'); },
    less: function (d) { size(+d.n, -2, 'less'); }, more: function (d) { size(+d.n, 2, 'more'); },
    up: function (d) { step(); var i = +d.n; draft.splice(i - 1, 0, draft.splice(i, 1)[0]); redo('up', i - 1); }, drop: function (d) { step(); draft.splice(+d.n, 1); redo('drop', d.n); },
    fold: function (d, b) { shown[d.k] = !shown[d.k]; b.setAttribute('aria-expanded', shown[d.k]); b.closest('section').classList.toggle('open', shown[d.k]); }
  };
  function step() { past.push(JSON.stringify(draft)); }
  function size(i, by, act) { step(); var s = draft[i]; Plan.size(s, Math.max(3, s.m + by)); redo(act, i); }
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-dash]'); if (b && !b.disabled) ACT[b.dataset.dash](b.dataset, b, e);
    var p = document.querySelector('.tdp'); if (p && e.target.closest('.tdp [data-rate]')) setTimeout(function () { p.querySelector('.d-tabs').innerHTML = tabs(+p.dataset.t, 'conf'); }); });
  document.addEventListener('keydown', function (e) { var b = e.target.closest && e.target.closest('.d-tabs button'), o = b && { ArrowLeft: b.previousElementSibling, ArrowRight: b.nextElementSibling }[e.key]; if (o) { e.preventDefault(); o.click(); } });
  document.addEventListener('keydown', function (e) { if ((e.ctrlKey || e.metaKey) && !e.shiftKey && /^z$/i.test(e.key) && document.querySelector('.edp')) { e.preventDefault(); if (past.length) { draft = JSON.parse(past.pop()); redo(); } } });
  /* The exam question pages keep their marks for the browser, not for each made-up student (lk-<topic>-results). Marks made while this student is
     the one signed in are added to their results, once each; what was there before they came is somebody else's. */
  function marksNow() { var o = {}; Object.keys(S.SLUGS).map(function (t) { return S.SLUGS[t]; }).forEach(function (g) { var k = g === 'radioactivity' ? 'lk-rad-results' : 'lk-' + g + '-results', l; try { l = JSON.parse(LK_JOIN(localStorage.getItem(k))) || []; } catch (e) { l = []; } l.forEach(function (r) { if (r.kind === 'Exam question' && r.part) o[r.star + '/' + r.part + '/' + r.got + '/' + r.date] = r; }); }); return o; }
  function takeMarks() {
    var o = get('cs-exam-who'), now = marksNow(), new1 = 0;
    if (o.who !== S.id) { try { localStorage.setItem('cs-exam-who', JSON.stringify({ who: S.id, had: Object.keys(now) })); } catch (e) {} return; }
    Object.keys(now).forEach(function (k) { var r = now[k], id = 'exam/' + k; if (o.had.indexOf(k) >= 0 || !S.by[r.star] || S.mine.results.some(function (x) { return x.id === id; })) return;
      S.mine.results.push({ id: id, star: r.star, t: Date.now(), kind: 'Exam question', got: r.got, of: r.of, auto: !!r.auto, part: r.part }); new1 = 1; });
    if (new1) S.save();
  }
  takeMarks();
  addEventListener('storage', function (e) { if (/-results$/.test(e.key || '')) takeMarks(); if (/^(cs-|lk-papers|lk-skills|lk-.*-results)/.test(e.key || '') && /^(#home)?$/.test(location.hash) && !document.querySelector('.veil,.menu')) Pages.draw(); });     // work finished in another tab
  return { bar: bar, home: home, results: results };
})();
