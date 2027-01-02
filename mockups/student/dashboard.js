/* The student dashboard, story off: ChatGPT's design of 24 Dec, approved by John for a prototype
   (design-collaboration/approved/README.md). dashboard.html is the same website as index.html with this Home and top bar.
   Every number comes from the student's own results (Stu) and the session from the planner (Plan). Colours: --dash- in tokens.css. */
window.Dash = (function () {
  'use strict';
  var S = Stu, I = Art.icon, esc = QText.esc, LENS = [20, 40, 60], SKILL_STEPS = 27;     // steps planned for Data and graphs (draft ladder)
  var KIND = { review: 'Review', mixed: 'Review', check: 'Quiz', learn: 'Learn', improve: 'Improve', exam: 'Exam questions and review', lab: 'Simulation', diagnostic: 'Diagnostic test', practise: 'Practise', rate: 'Rate', rest: 'Break', end: 'Review confidence', paper: 'Timed test', set: 'Exam questions and review' };
  var PAUSE = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 7v10M15 7v10"/></svg>', UP = '<span class="d-up">' + I('down') + '</span>';
  function count(n, w) { return n + ' ' + w + (n === 1 ? '' : 's'); }
  function min(n) { return '<span class="nw">' + n + ' min</span>'; }
  function isPause(s) { return s.k === 'rest' || s.k === 'end'; }
  /** Text with its dates kept on one line. */
  function dated(t) { return esc(t).replace(/on (\w{3}) (\d+) (\w{3})/g, '<span class="nw">on $1 $2 $3</span>'); }

  /* ---- the top bar ---- */
  /** The student's own story setting. The dashboard is drawn with the story off either way; with it on, the way back is story mode's Home. */
  function storyOn() { if (window.COSMOS_HUB) return COSMOS_HUB.storyOn(); try { return localStorage.getItem('lk-game') === 'on'; } catch (e) { return false; } }
  function storyHome() { var pg = 'home-7.html'; try { var m = sessionStorage.getItem('lk-ship-home'); if (m) pg = /^home-7-/.test(m) ? m : 'home-7-ship.html'; } catch (e) {} return '../lightkeeper/' + pg + (window.COSMOS_HUB ? '' : '?student=' + ({ sam: 'new', leo: 'halfway', maya: 'ready', ella: 'evidence', god: 'god' }[S.id] || 'discovering') + '&as=' + S.id + '&course=' + LK_ROUTE); }
  function bar(on) {
    var L = [['home', 'Home'], ['map', 'Map'], ['exams', 'Exams'], ['resources', 'Resources'], ['plan', 'Plan'], ['results/conf', 'Confidence'], ['results', 'My results']];
    if (/^(topics|skills)$/.test(on)) on = 'map'; if (/^#(notes|cards)\b/.test(location.hash)) on = 'resources'; if (/^#results\/conf/.test(location.hash)) on = 'results/conf';
    document.documentElement.classList.toggle('st-on', storyOn()); var back = storyOn() ? storyHome() : on === 'map' ? '#home' : '';     // one way back, in one place: on every page with the story on, and on the Map (John, 26 Dec)
    return (back ? '<a class="d-bk" href="' + back + '">' + Art.icon('back') + 'Back to Home</a>' : '<a class="brand" href="#home"><span class="gal" aria-hidden="true"></span>Cosmos</a>') + '<nav class="nav" aria-label="Main">' + L.map(function (x) { return '<a href="' + (x[0] === 'home' && storyOn() ? storyHome() : '#' + x[0]) + '"' + (on === x[0] ? ' aria-current="page"' : '') + '>' + x[1] + '</a>'; }).join('') + '<a class="navabt" href="#about"' + (on === 'about' ? ' aria-current="page"' : '') + '>About</a><button class="navtools" data-act="tools">Tools</button></nav>' +
      '<div class="me"><a class="who abt" href="#about"' + (on === 'about' ? ' aria-current="page"' : '') + '>About</a><button class="who tl2" data-act="tools">Tools</button>' + (window.COSMOS_HUB && !COSMOS_HUB.canStory() ? '' : '<button class="sty" data-dash="story" aria-pressed="' + storyOn() + '">Story<i></i></button>') + '<button class="who" data-act="me" aria-expanded="false" aria-label="' + esc(S.who) + '"><span class="wn">' + esc(S.who) + '</span><span class="d-av" aria-hidden="true">' + esc(S.who.charAt(0)) + '</span></button><button class="who more" data-act="nav" aria-expanded="false">Menu</button></div>';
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
  /** What a stop is ("Learn and quiz") and how long it takes. */
  function doing(g) { return g.s.k === 'rest' ? KIND.rest : g.s.k === 'end' ? 'Optional' : g.parts.map(function (s, i) { var k = Plan.kind(s); return i ? k.charAt(0).toLowerCase() + k.slice(1) : k; }).join(' and '); }
  function takes(g, seq, left) { return g.s.k === 'end' ? Math.min(5, left == null ? g.s.m : left) : total(g.parts); }
  function name(s) { return s.name || (s.k === 'end' ? KIND.end : s.title); }
  /** Where the longest words may break, with a hyphen, when a step is narrower than the word. */
  function soft(t) { return t.replace(/(electro)(magnet)|(trans)(former)|(gravi)(tation)|(conser)(vation)|(temper)(ature)|(oscillo)(scope)|(acceler)(ation)|(ther)(mistor)/gi, function (w) { return [].slice.call(arguments, 1, 17).filter(Boolean).join('&shy;'); }); }
  /** Why a step is in the plan, in a few words: its latest result, or how sure the student was. */
  function because(s) { return s.k !== 'learn' && s.k !== 'check' && s.k !== 'improve' ? '' : (s.why || '').replace(/^Your (last quiz|diagnostic test) was (\S+).*$/, function (x, a, b) { return (a === 'last quiz' ? 'Last quiz ' : 'Diagnostic test ') + b; }); }
  /** One stop after the first. Every stop is the same width and has the same rows, so the row reads straight across: number and minutes, what it is, the key idea, and a note if it has one. */
  function stop(g, seq, left) {
    var s = g.s, end = s.k === 'end', rest = s.k === 'rest', spare = end && left == null && s.m > 5 ? s.m - 5 + ' min spare' : '', note = s.k === 'exam' || s.lost ? dated(s.why) : because(s) || spare;     // a session under way has no spare time to show
    var b = '<span class="d-dot">' + (rest ? PAUSE : g.n) + '</span><span class="d-mn">' + takes(g, seq, left) + ' min</span><span class="d-tx"><span class="d-ty">' + doing(g) + '</span>' + (rest ? '' : '<span class="d-nm"><b>' + soft(esc(name(s))) + '</b>' + (note ? '<span class="d-nt">' + note + '</span>' : '') + '</span>') + '</span>';
    return end ? '<button class="d-stop d-end" data-dash="confidence">' + b + '</button>' : rest ? '<div class="d-stop d-rest">' + b + '</div>' : '<button class="d-stop" data-dash="open" data-n="' + g.at + '">' + b + '</button>';
  }
  function path(l, seq, btn, left) {
    var a = l[0], s = a.s, g = Plan.live(), q = g && s.opened && Plan.labScore(g, s), why = q ? 'Quiz: ' + q.got + '/' + q.of : s.k === 'rest' ? '' : s.k === 'end' ? ideas().length ? 'How confident are you now?' : '' : s.k === 'mixed' && s.run.stars.length > 1 ? (s.run.stars.every(function (x) { return S.life()[x].fading; }) ? 'Due for review: ' : s.run.stars.every(function (x) { return S.life()[x].stage >= 2; }) ? 'Passed before: ' : '') + s.run.stars.map(S.name).join(' · ') : s.why || '';
    return '<div class="d-path"><div class="d-first"><p class="d-hr"><span class="d-dot">' + (s.k === 'rest' ? PAUSE : a.n) + '</span>' + '<span class="d-go1">' + (g ? 'Now' : 'Start here') + '</span><span class="d-ty">' + (isPause(s) ? '' : doing(a) + ' · ') + min(takes(a, seq, left)) + '</span></p><h2>' + esc(isPause(s) ? KIND[s.k] : name(s)) + '</h2>' + (why ? '<p class="d-rs">' + dated(why) + '</p>' : '') + '<div class="d-go2">' + btn + '</div></div>' +
      (l.length > 1 ? '<div class="d-route' + (l.length > 7 ? ' d-many' : '') + '" style="--n:' + (l.length - 1) + '">' + l.slice(1).map(function (g) { return stop(g, seq, left); }).join('') + '</div>' : '') + '</div>';
  }
  function gold(words, act) { return '<button class="gold" ' + act + '>' + words + '</button>'; }
  function heading() {
    var t = Plan.following(), on = Plan.topic(), n = S.test(); if (!t && n && !n.days && (!on || on === n.topic)) t = n;     // on the day of the test there is no plan left to follow
    if (t) return TestPlan.name(t) + ' ' + (['today', 'tomorrow'][t.days] || '<span class="nw">on ' + S.date(t.t) + '</span>');
    return on ? S.TOPICS[on] + ' revision' : 'Recommended revision';     // a topic the student has chosen
  }
  /** Quizzes and lessons left half way: one button, one list, wherever they were started. */
  /* papers started and not finished (mockups/student/exams.js; the exam practice thread, agreed 24 Dec): links, as carry() reads Run.all() only */
  function openPapers() { return window.StudentExams && StudentExams.open ? StudentExams.open(Stu.id) : []; }
  function pausedBtn() { var n = Run.all().length + openPapers().length; return n ? '<button class="edt" data-dash="paused">Paused (' + n + ')</button>' : ''; }
  function pausedPop() { Pages.pop('Paused', Run.all().map(function (r, n) { return '<button class="stw" data-dash="carry" data-n="' + n + '"><b>' + QText.esc(Run.title(r) + (r.type === 'diagnostic' ? ': ' + S.TOPICS[r.t] : r.type === 'mixed' ? ': ' + r.stars.map(S.name).join(', ') : r.type === 'improve' ? ': improving' : '')).replace(/\S+ = \S+/g, '<span class="nw">$&</span>') + '</b><span>' + Run.at(r) + '</span></button>'; }).join('') +
    openPapers().map(function (p) { return '<a class="stw" href="' + QText.esc(p.href) + '"><b>' + QText.esc(p.name.replace(/^Jun /, 'June ').replace(/^Nov /, 'November ').replace(/^Jan /, 'January ')) + '</b><span>' + (p.marking ? 'Marking' : p.paused ? 'Paused' : 'Started ' + S.date(p.started)) + '</span></a>'; }).join(''), '<button class="line" data-act="shut">Cancel</button>'); }
  /** Leaving a quiz part-way, by the menu or Pause: say it was kept, with the way back in. */
  function kept() {
    var r = Run.held(), o = document.querySelector('.toast'); if (!r || !Run.all().some(function (x) { return x === r || Run.title(x) === Run.title(r); })) return; if (o) o.remove();
    document.body.insertAdjacentHTML('beforeend', '<div class="toast" role="status"><span>Paused at ' + Run.at(r).replace(/^./, function (c) { return c.toLowerCase(); }) + '</span><button data-dash="carry" data-n="0">Carry on</button></div>');
    var n = document.querySelector('.toast'); setTimeout(function () { n.remove(); }, 7000);
  }
  function carry(d) { var t = document.querySelector('.toast'); if (t) t.remove(); var r = Run.all()[+d.n]; Pages.shut(); if (r) Run.start(Run.ask(r)); }
  function session() {
    var g = Plan.live(); if (g && g.steps[g.i].k === 'end' && !g.did.length) { S.mine.session = null; S.save(); g = null; } if (g) return underWay(g);
    var T = Plan.following(), gone = T && TestPlan.missedLine(T), choose = Plan.choosing(), len = Plan.length(), seq = plan(), l = stops(seq), lens = T ? TestPlan.lens(T, LENS, len) : LENS.concat(LENS.indexOf(len) < 0 ? len : []).sort(function (a, b) { return a - b; }), next = S.test(), plans = T || (next && next.days ? next : null);
    return '<section class="d-ses" aria-label="Session"><div class="d-sh"><h1>' + (choose ? 'What are you studying?' : heading()) + '</h1>' + (!choose && !T && Plan.blank() ? '<button class="edt d-dif" data-pl="anytopic">Choose a different topic</button>' : '') + '<div class="d-seg" role="group" aria-label="Session length">' + lens.map(function (m) { return '<button data-pl="len" data-n="' + m + '" aria-pressed="' + (m === len) + '">' + (m === 60 ? '1 hour' : Plan.kit.dur(m)) + '</button>'; }).join('') + '</div>' + (choose ? pausedBtn() + '<button class="edt" data-test="open">Revise for a test</button>' : pausedBtn() + (plans ? '<button class="edt" data-test="open" data-id="' + plans.id + '">Test plan</button>' : '') + '<button class="edt" data-dash="edit">Edit plan</button>') + '</div>' +
      (choose ? '<div class="d-picks">' + [1, 2, 3, 4, 5, 6, 7, 8].map(function (t) { return '<button data-pl="topic" data-n="' + t + '">' + S.TOPICS[t] + '</button>'; }).join('') + '<button data-pl="topic" data-n="0">Not sure</button></div><p class="d-nt d-mix">Each session is a mix of learning and quizzes that fits the time you choose.</p>' :
        isPause(l[0].s) ? '<p class="d-nt">Nothing left in this session</p>' : path(l, seq, gold('Start session', 'data-pl="start"') + (l[0].s.k === 'diagnostic' ? '<button class="edt d-lt" data-pl="skiptest" data-t="' + l[0].s.t + '">Skip the test</button>' : ''))) + (gone ? '<p class="d-ms">' + dated(gone) + '</p>' : '') + '</section>';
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
    var skip = '<button class="edt d-lt" data-pl="skip">Skip</button>', btn = s.k === 'end' ? !ideas().length ? gold('Finish session', 'data-pl="close"') : gold('Start', 'data-pl="go"') + '<button class="edt d-lt" data-pl="close">Finish session</button>' : s.k === 'rest' ? gold('Carry on', 'data-pl="skip"') : s.opened ? gold('Done', 'data-pl="did"') + '<button class="edt d-lt" data-pl="go">Open again</button>' + skip : gold(same || g.i ? 'Carry on' : 'Start', 'data-pl="go"') + skip;
    return '<section class="d-ses" aria-label="Session"><div class="d-sh"><h1>' + heading() + '</h1>' + pausedBtn() + (s.k === 'end' ? '' : '<button class="edt" data-pl="stop">End session</button>') + '</div>' + path(l, g.steps, btn, Math.min(5, g.steps[g.steps.length - 1].m) || 2) + '</section>';
  }
  /** Do one stop on its own, or go on to it if the session has reached it. */
  function open(n) {
    var g = Plan.live(), s = (g ? g.steps : Plan.plan())[n]; if (!s) return;
    if (g && g.i === n) return Plan.go(); if (s.run) return Run.start(s.run); if (s.href) window.open(s.href, '_blank');
  }

  /* ---- grades and totals ---- */
  /** Every school exam, school test and paper sat on the website, each with its marks. topic is missing on a whole exam, url is there on the website's own. */
  function tests() {
    var l = (S.base.exams || []).slice(), by = {};
    S.base.results.forEach(function (r) { if (r.kind !== 'Teacher exam') return; var t = S.by[r.star].t, k = r.t + '/' + t; (by[k] = by[k] || { name: S.TOPICS[t] + ' test', topic: t, got: 0, of: 0, t: r.t }).got += r.got; by[k].of += r.of; });
    Object.keys(by).forEach(function (k) { l.push(by[k]); });
    [1, 2, 3, 4, 5, 6, 7, 8].forEach(function (t) { S.papers(t).forEach(function (p) { if (p.last) l.push({ name: p.name, topic: t, got: p.last.got, of: p.last.of, t: p.last.t, url: p.url, loose: / (untimed|paused)/.test(p.last.part) || p.last.counts === false }); }); });
    S.sittings().forEach(function (p) { l.push({ name: p.name, topic: p.topic, got: p.got, of: p.of, t: p.t, made: true, loose: / (untimed|paused)/.test(p.part) || p.counts === false }); });   // counts false: under half the marks answered (exam practice thread, 24 Dec)
    return window.StudentAdded ? l.concat(StudentAdded.tests()) : l;     // results the student typed in themselves (added.js; John, 28 Dec)
  }
  /** What counts towards the average exam grade: exams, tests and timed papers of 30 marks or more (John, 24 Dec). Question practice doesn't count. */
  function exams() { return tests().filter(function (x) { return x.of >= S.RULES.graded && !x.loose; }); }
  /** The grade for a percentage, from the average of Pearson's boundaries. An estimate, and every page says so. */
  function grade(p) { var G = COSMOS_GRADES[LK_ROUTE], i = 0; while (i < G.pct.length && p < G.pct[i]) i++; return G.grades[i] || 'U'; }
  function average() { var l = exams(); return l.length ? { grade: grade(l.reduce(function (n, x) { return n + 100 * x.got / x.of; }, 0) / l.length), n: l.length } : null; }
  function level(s) { var L = S.life()[s]; return L.stage || (L.tries || L.tested ? 1 : 0); }
  /* The exam board and course. */
  var COURSES = { '4PH1': 'Edexcel IGCSE Physics', '4SD0': 'Edexcel IGCSE Double Award' };
  /** The course, in the student menu (John, 24 Dec). */
  function course() { return window.COSMOS_HUB ? '<p>' + COURSES[LK_ROUTE] + '</p>' : '<button data-dash="course"><span>Course</span><b>' + COURSES[LK_ROUTE] + '</b></button>'; }
  function coursePop() { Pages.pop('Course', '<div class="d-cs" role="radiogroup" aria-label="Course">' + Object.keys(COURSES).map(function (k) { return '<button role="radio" data-dash="route" data-r="' + k + '" aria-checked="' + (k === LK_ROUTE) + '"><b>' + COURSES[k] + '</b><span>' + k + '</span></button>'; }).join('') + '</div>'); }
  function setRoute(r) { if (r === LK_ROUTE) return Pages.shut(); try { localStorage.setItem('lk-route', r); } catch (e) {} location.href = location.pathname + '#home'; if (!location.search) location.reload(); }
  function stats() {
    var a = average(), cov = PlanRules.covered();
    function stat(label, value, note, act, ic) { var h = '<span class="d-lb">' + label + '</span><span class="d-vl">' + value + (note ? ' <small>' + note + '</small>' : '') + '</span>'; return act ? '<button class="d-st ed2" ' + act + '>' + h + I(ic || 'pen') + '</button>' : '<div class="d-st">' + h + '</div>'; }
    return '<section class="d-sts" aria-label="Grades and totals">' + stat('Target grade', S.mine.target || '–', S.mine.target ? '' : 'Not set', 'data-act="target"') + stat('Average exam grade', a ? a.grade : '–', a ? 'estimated · ' + count(a.n, 'exam') + ' of ' + S.RULES.graded + '+\u00a0marks' : 'Needs an exam of ' + S.RULES.graded + '+\u00a0marks', 'data-dash="how"', 'go') + stat('Exam marks covered', cov.pct + '%', cov.n + ' of ' + cov.of + ' key ideas', 'data-dash="rules"', 'go') + '</section>';
  }

  /* ---- physics knowledge and core skills ---- */
  /** The three bars, all from 0 to 100, in the order they are drawn. Exam questions need NEED marks before there is a bar. */
  var BARS = [['conf', 'Confidence'], ['quiz', 'Quizzes'], ['exam', 'Exam questions']], NEED = 10;
  function pc(got, of) { return Math.round(100 * got / of); }
  /** Exam questions on one key idea: every mark so far. */
  function marks(s) { return S.onStar(s).reduce(function (o, r) { if (S.isExam(r)) { o.got += r.got; o.of += r.of; o.t = Math.max(o.t, r.t); } return o; }, { got: 0, of: 0, t: 0 }); }
  function mean(l, f) { return l.length ? l.reduce(function (n, x) { return n + f(x); }, 0) / l.length : null; }
  /** What the bars and My results show for a topic. tried: how many have had a quiz; begun: how many have any result, as on the Map. ideas: each key idea with its latest quiz, rating and exam marks. */
  function facts(t) {
    var L = S.life(), no = window.StudentSchool ? StudentSchool.later(t) : [], ideas = S.starsOf(t).map(function (s) { return { id: s.id, quiz: S.lastCheck(s.id), conf: no.indexOf(s.id) < 0 && L[s.id].level || 0, exam: marks(s.id), due: L[s.id].fading }; });
    var tried = ideas.filter(function (x) { return x.quiz; }), rated = ideas.filter(function (x) { return x.conf; }), papers = S.papers(t).filter(function (p) { return p.last; });
    var e = ideas.map(function (x) { return x.exam; }).concat(papers.filter(function (p) { return !S.mine.results.some(function (r) { return r.sat === p.last.t; }); }).map(function (p) { return p.last; })).reduce(function (o, x) { return { got: o.got + x.got, of: o.of + x.of }; }, { got: 0, of: 0 });
    var quiz = mean(tried, function (x) { return 100 * x.quiz.got / x.quiz.of; }), conf = mean(rated, function (x) { return x.conf; });
    return { ideas: ideas, of: ideas.length, tried: tried.length, begun: ideas.filter(function (x) { return level(x.id); }).length, rated: rated.length, due: ideas.filter(function (x) { return x.due; }).length, papers: papers, marks: e, mean: conf,
      quiz: quiz == null ? null : Math.round(quiz), conf: conf == null ? null : Math.round(conf * 20), exam: e.of < NEED ? null : pc(e.got, e.of) };
  }
  function track(k, v) { return '<span class="d-tk d-' + k + (v == null ? ' d-none' : v === 0 ? ' d-zero' : '') + '">' + (v === 0 ? '0' : v ? '<i style="width:' + v + '%"></i>' : '') + '</span>'; }
  /** The three bars, for a topic or a core skill. */
  function three(m) { return '<span class="d-brs">' + BARS.map(function (b) { return '<span class="d-bw" data-v="' + b[0] + '"' + (b[0] === 'conf' ? ' title="Rate confidence"' : '') + '>' + (b[0] === 'exam' && m.exam == null && m.marks.of ? '<span class="d-tk d-few">' + m.marks.got + ' / ' + m.marks.of + ' marks</span>' : track(b[0], m[b[0]])) + '</span>'; }).join('') + '</span>'; }
  function sayBars(m) { return 'Confidence ' + (m.conf == null ? 'not rated' : m.mean.toFixed(1) + ' out of 5') + '. Quizzes ' + (m.quiz == null ? 'none yet' : m.quiz + '%') + '. Exam questions ' + (m.exam == null ? m.marks.of ? count(m.marks.of, 'mark') + ' so far' : 'none yet' : m.exam + '%'); }
  function row(t) {
    var m = facts(t), test = S.test(), d = test && test.topic === t ? test.days : 9;
    var say = S.TOPICS[t] + ': ' + m.begun + ' of ' + m.of + ' tried' + (m.due ? ', ' + m.due + ' to review' : '') + '. ' + sayBars(m);
    return '<button class="d-tpw' + (d >= 0 && d <= 2 ? ' d-due' : '') + '" data-dash="topic" data-n="' + t + '" aria-label="' + esc(say) + '"><span class="d-tn"><b>' + S.TOPICS[t] + '</b><small>' + (m.begun ? m.begun + ' of ' + m.of + ' tried' : 'Not started') + '</small>' + (m.due ? '<small class="d-rv">' + m.due + ' to review</small>' : '') + '</span>' + three(m) + '</button>';
  }
  function legend() { return '<div class="d-lgd">' + BARS.map(function (b) { return '<button data-dash="all" data-v="' + b[0] + '"><i class="d-sw d-' + b[0] + '"></i>' + b[1] + '</button>'; }).join('') + '</div>'; }
  /* The skills pages keep one record for the browser (lk-skills). What was passed after this student opened a lesson from here is theirs. */
  function get(k) { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } }
  function skillSteps() {
    var o = get('cs-skills-who'), now = get('lk-skills'), mine = S.mine.steps || {};
    if (o.who === S.id) { Object.keys(now).forEach(function (k) { if (now[k].pass && (o.had || []).indexOf(k) < 0) mine[k] = 1; }); if (JSON.stringify(mine) !== JSON.stringify(S.mine.steps || {})) { S.mine.steps = mine; S.save(); } }
    return Object.keys(mine).length;
  }
  function openSkill() { skillSteps(); var now = get('lk-skills'); try { localStorage.setItem('cs-skills-who', JSON.stringify({ who: S.id, had: Object.keys(now).filter(function (k) { return now[k].pass; }) })); } catch (e) {} location.href = '../lightkeeper/skills/index.html#8.3'; }
  /* The 15 core skill stars, K1 to K15 (LK_SKILL_STARS), follow the same rules as the key ideas (John, 24 Dec). Their checks are done on the skills pages,
     which save them for the browser, each with the student's id. COSMOS_SKILL_READY lists the ones with a check to do. */
  var CORE = {}; LK_SKILL_STARS.forEach(function (s) { CORE[s.id] = s; });
  function coreRows() { var l = get('lk-skills-results'); return (S.base.core || []).concat(Array.isArray(l) ? l : []).filter(function (r) { return CORE[r.star] && (r.kind === 'Star check' || r.kind === CosmosStars.DIAGNOSTIC) && r.who === S.id && r.of; }).sort(function (a, b) { return a.t - b.t; }); }
  function skillChecks(k) { return coreRows().filter(function (r) { return r.star === k; }); }
  /** The core skills diagnostic test, while a skill that isn't strong hasn't been in it: each is tested once, and a test stopped early leaves the rest on offer. '' when there is nothing left to test. */
  function coreTest() {
    var L = coreLife(); return LK_SKILL_STARS.some(function (x) { var l = L[x.id]; return !(l.stage === 3 && !l.fading) && !skillChecks(x.id).some(function (r) { return r.kind === CosmosStars.DIAGNOSTIC; }); }) ? '../lightkeeper/skills/index.html?who=' + S.id + '#diagnostic' : '';
  }
  function coreLife() { return CosmosStars.all(LK_SKILL_STARS, coreRows(), S.mine.skillRatings, S.target(), Date.now(), S.examDate()); }
  function coreUrl(k, check) { return (window.COSMOS_SKILL_READY || []).indexOf(k) < 0 ? '' : '../lightkeeper/skills/index.html?who=' + S.id + '#star/' + k + (check ? '/check' : ''); }
  /** The core skill to do next out of some: a review that is due, then the lowest check, then the first not tried, out of those with a check to do. learn: start with its lesson. */
  function corePick(ideas) {
    var L = coreLife(), l = ideas.filter(function (x) { return coreUrl(x.id) && !L[x.id].wait; }), x = l.filter(function (x) { return x.due; })[0] || l.filter(function (x) { return x.quiz && L[x.id].stage < 3; }).sort(function (a, b) { return a.quiz.got / a.quiz.of - b.quiz.got / b.quiz.of; })[0] || l.filter(function (x) { return !x.quiz; })[0];
    return x ? Object.assign({ learn: !x.due && (!x.quiz || x.quiz.got / x.quiz.of < .5), quick: L[x.id].quick }, x) : null;
  }
  function coreNext(m) { var x = corePick(m.ideas); return x ? '<a class="gold" href="' + coreUrl(x.id, !x.learn) + '">' + esc((x.learn ? 'Learn ' : x.quick ? 'Quick check: ' : 'Check ') + CORE[x.id].n) + '</a>' : ''; }
  /** What the bars and My results show for a core skill (1 to 4): the same figures as facts(), with its stars as the ideas.
      An exam part counts once for the skill, with all its marks, and once for each star with a skill point it is tagged with. */
  function skill(k) {
    var tag = window.COSMOS_PART_SKILLS || {}, mine = LK_SKILL_STARS.filter(function (s) { return s.skill === k; }), got = 0, of = 0, n = 0, pts = {}, L = coreLife();
    S.STARS.forEach(function (s) { S.onStar(s.id).forEach(function (r) {
      if (r.kind !== 'Exam question') return; var has = tag[r.part] || [], on = mine.filter(function (x) { return x.pts.some(function (p) { return has.indexOf(p) >= 0; }); }); if (!on.length) return;
      got += r.got; of += r.of; n++;
      on.forEach(function (c) { var x = pts[c.id] = pts[c.id] || { got: 0, of: 0, n: 0, t: 0, l: [] }; x.l.push(r); x.got += r.got; x.of += r.of; x.n++; x.t = Math.max(x.t, r.t); if (r.got < r.of && r.t >= (x.lostAt || 0)) { x.lostAt = r.t; x.lost = r.star; } });
    }); });
    var ideas = mine.map(function (s) { var l = L[s.id]; return { id: s.id, begun: !!(l.stage || l.tries || (pts[s.id] || {}).of), quiz: skillChecks(s.id).pop(), conf: L[s.id].level || 0, exam: pts[s.id] || { got: 0, of: 0, t: 0 }, due: L[s.id].fading }; });
    var tried = ideas.filter(function (x) { return x.quiz; }), rated = ideas.filter(function (x) { return x.conf; }), quiz = mean(tried, function (x) { return 100 * x.quiz.got / x.quiz.of; }), conf = mean(rated, function (x) { return x.conf; });
    return { ideas: ideas, of: ideas.length, tried: tried.length, begun: ideas.filter(function (x) { return x.begun; }).length, rated: rated.length, due: ideas.filter(function (x) { return x.due; }).length, n: n, marks: { got: got, of: of }, points: pts, mean: conf,
      quiz: quiz == null ? null : Math.round(quiz), conf: conf == null ? null : Math.round(conf * 20), exam: of < NEED ? null : pc(got, of) };
  }
  function skills() {
    return S.SKILLS.map(function (w, i) { var m = skill(i + 1);
      return '<button class="d-skw" data-dash="skill" data-n="' + (i + 1) + '" aria-label="' + w + '. ' + sayBars(m) + '"><span class="d-tn"><b>' + w + '</b><small>' + (m.begun ? m.begun + ' of ' + m.of + ' tried' : m.n ? count(m.n, 'question') : 'Not started') + '</small>' + (m.due ? '<small class="d-rv">' + m.due + ' to review</small>' : '') + '</span>' + three(m) + '</button>'; }).join('');
  }
  /** On a phone each of these opens and closes; which are open is kept while the page is. */
  var shown = {};
  function part(k, cls, title, extra, inner) { return '<section class="' + cls + (shown[k] ? ' open' : '') + '"><div class="ph2"><h2><button class="d-fd" data-dash="fold" data-k="' + k + '" aria-expanded="' + !!shown[k] + '">' + title + I('down') + '</button><span>' + title + '</span></h2>' + extra + '</div>' + inner + '</section>'; }
  function home() {
    return '<main class="dsh" id="main">' + session() + stats() + '<div class="d-kno">' + part('know', 'd-phy', 'Physics knowledge', legend(), '<div class="tps2"><div>' + [1, 2, 3, 4].map(row).join('') + '</div><div>' + [5, 6, 7, 8].map(row).join('') + '</div></div>') + part('skill', 'd-skl', 'Core skills', '<ul class="d-kph">' + BARS.map(function (b) { return '<li><i class="d-sw d-' + b[0] + '"></i>' + b[1] + '</li>'; }).join('') + '</ul>', '<div class="d-sks">' + skills() + '</div>') + '</div></main>';
  }
  /* ---- pop-ups ---- */
  function ratingKey() { return '<ol class="ky">' + Pages.LEVELS.map(function (w, i) { return '<li><b class="r' + (i < 2 ? 'low' : i === 2 ? 'mid' : 'high') + '">' + (i + 1) + '</b>' + w + '</li>'; }).join('') + '</ol>'; }
  /** The key ideas and core skills in today's plan, or in the session under way; once it has ended, the ones it covered. */
  function starsIn(d) { var k = d.star || d.stars ? '' : Object.keys(CORE).filter(function (x) { return CORE[x].n === d.name; })[0]; return d.stars || d.run && d.run.stars || (d.star || k ? [d.star || k] : []); }
  function ideas() {
    var g = Plan.live(), over = g && g.steps[g.i].k === 'end' && g.did.length, seen = {}, l = (over ? g.did : work(g ? g.steps : Plan.plan())).map(starsIn);
    return [].concat.apply([], l).filter(function (s) { return !seen[s] && (seen[s] = 1); });
  }

  /* Edit plan: a copy of today's plan, kept when Done is pressed */
  var draft = null, asked = null, past = [], onT = 0, swapAt = null, alt = [];     // swapAt: the line whose other choices are showing; onT: the topic this copy is for, 0 for any
  function balance() { return Plan.length() - total(work(draft)); }
  function most(s) { return Math.ceil(Plan.marksOn(s.star) * Plan.perMark()); }
  function budget() { var b = balance(); function kept(t) { return t.replace(/(\d+) min/g, '$1\u00a0min'); } return kept(b < 0 ? -b + ' min over budget' : Plan.length() + ' min · ' + (b < 2 ? b + ' min spare' : Math.min(5, b) + ' min for confidence review' + (b > 5 ? ' · ' + (b - 5) + ' min spare' : ''))); }
  /** What could go in a line instead, under it. */
  function choices(l, s) { alt = Plan.others(l, s, onT); return '<ul class="swp d-alt">' + (alt.length ? alt.map(function (x, n) { return '<li><button data-dash="put" data-n="' + n + '"><b>' + Plan.kind(x) + '</b><span>' + esc(x.name) + '</span><i>' + x.m + ' min</i></button></li>'; }).join('') : '<li>Nothing else to swap in</li>') + '</ul>'; }
  function editor() {
    var l = work(draft), b = balance(), num = {}, acts = l.filter(function (s) { return !isPause(s); }).length; stops(l).forEach(function (g) { num[g.at] = g.n; });
    var T = Plan.following() || S.test(); return '<div class="d-tr"><label class="tpc d-tpc"><span>Topic</span><select data-dash-topic>' + S.TOPICS.map(function (w, t) { return '<option value="' + t + '"' + (t === onT ? ' selected' : '') + '>' + (w || 'Any topic') + '</option>'; }).join('') + '</select></label><button class="line" data-test="open"' + (T && T.days ? ' data-id="' + T.id + '">' + TestPlan.name(T) + ', ' + S.date(T.t) : '>Revise for a test') + '</button></div><p class="d-bud' + (b < 0 ? ' over' : '') + '" role="status">' + budget() + '</p><ol class="d-eds">' + l.map(function (s, i) {
      return '<li><span class="d-ix">' + (s.k === 'rest' ? PAUSE : num[i] || '') + '</span><span class="d-en"><b>' + Plan.kind(s) + '</b>' + (s.name ? '<small>' + esc(s.name) + '</small>' : '') + '</span>' +
        (s.k === 'exam' ? '<span class="d-stp"><button data-dash="less" data-n="' + i + '" aria-label="2 minutes less"' + (s.m < 5 ? ' disabled' : '') + '>' + I('minus') + '</button><span>' + s.m + ' min</span><button data-dash="more" data-n="' + i + '" aria-label="2 minutes more"' + (s.m >= most(s) ? ' disabled' : '') + '>' + I('plus') + '</button></span>' : '<span class="d-pt">' + s.m + ' min · ' + (s.k === 'rest' ? 'suggested' : 'estimate') + '</span>') +
        (s.k === 'rest' ? '<span class="d-sp"></span><span class="d-mu"></span>' : '<button class="d-sp" data-dash="swap" data-n="' + i + '" aria-expanded="' + (swapAt === i) + '">Swap</button><button class="d-mu" data-dash="up" data-n="' + i + '" title="Move earlier" aria-label="Move earlier"' + (i ? '' : ' disabled') + '>' + UP + '</button>') + '<button class="d-rm" data-dash="drop" data-n="' + i + '"' + (s.k !== 'rest' && acts < 2 ? ' disabled' : '') + '>' + (s.k === 'rest' ? 'Skip' : 'Remove') + '</button>' + (swapAt === i ? choices(l, s) : '') + '</li>'; }).join('') +
      '<li><span class="d-ix">' + (b < 2 ? '' : stops(l).filter(function (g) { return g.n; }).length + 1) + '</span><span class="d-en"><b>' + KIND.end + '</b></span><span class="d-pt">' + (b < 2 ? 0 : Math.min(5, b)) + ' min · optional</span><span class="d-sp"></span><span class="d-mu"></span><span class="d-rm"></span></li></ol>';
  }
  function edit(at) { swapAt = typeof at === 'number' && Plan.plan()[at].k !== 'rest' ? at : null; past = []; onT = Plan.topic(); draft = Plan.plan(); asked = JSON.stringify(work(draft)); Pages.pop('Edit plan', editor(), '<button class="quiet" data-dash="reset">' + I('undo') + 'Reset<span class="d-xs">suggestion</span></button><span class="d-gap"></span><button class="quiet" data-act="shut">Cancel</button><button class="blue" data-dash="done">Done</button>'); document.querySelector('.pop').classList.add('edp'); if (swapAt != null) { var b = document.querySelector('.edp [data-dash=swap][data-n="' + swapAt + '"]'); b.focus({ preventScroll: true }); b.closest('li').scrollIntoView({ block: 'nearest' }); } }
  /** Draw the plan again after a change, with the same button in use, or the next best one if that has gone or can't be used now. */
  function redo(act, n) {
    if (act === 'reset') n = '';
    var b = document.querySelector('.edp .pb'), y = b.scrollTop; b.innerHTML = editor(); b.scrollTop = y; document.querySelector('.edp [data-dash=done]').disabled = balance() < 0;
    var f = [act === 'reset' ? '[data-dash=reset]' : act && '[data-dash=' + act + '][data-n="' + n + '"]', '[data-dash=' + ({ more: 'less', less: 'more', up: 'drop' }[act] || 'drop') + '][data-n="' + n + '"]', '[data-act=shut]'].map(function (q) { return q && document.querySelector('.edp ' + q); }).filter(function (x) { return x && !x.disabled; })[0]; if (f) f.focus();
  }
  function done() {
    var l = work(draft), same = JSON.stringify(l) === asked, sug = JSON.stringify(l) === JSON.stringify(work(Plan.build(Plan.length(), onT))), moved = onT !== Plan.topic(); if (balance() < 0) return; Pages.shut(); if (same && !moved) return;
    if (moved && sug) { Plan.setTopic(onT, true); return; }
    l.push({ k: 'end', m: Math.min(5, Math.max(0, balance())), name: '', title: 'Finish' }); setTimeout(function () { var b = document.querySelector('[data-dash=edit]'); if (b) b.focus({ preventScroll: true }); }); Plan.keep(l, sug ? 'Back to the suggested plan' : 'Changed your plan', onT);
  }
  var ACT = {
    story: function () {     // on: Home with the story on, whose own switch comes back here. off: this page as it is, without the way back to it
      if (window.COSMOS_HUB) { COSMOS_HUB.setStory(!COSMOS_HUB.storyOn()); return; } var on = !storyOn(); try { localStorage.setItem('lk-game', on ? 'on' : 'off'); } catch (e) {}
      if (on) location.href = storyHome(); else Pages.draw();
    },
    edit: function () { edit(); }, done: done, paused: pausedPop, carry: carry, skill: function (d, b, e) { var x = e.target.closest('[data-v]'); location.hash = 'results/' + (x ? x.dataset.v : 'exam') + '/s' + d.n; }, lesson: openSkill, course: coursePop, how: function () { location.hash = 'how/grades'; }, rules: function () { location.hash = 'how/plan'; }, route: function (d) { setRoute(d.r); }, confidence: function () { location.hash = 'results/conf/session'; }, topic: function (d, b, e) { var x = e.target.closest('[data-v]'); location.hash = 'results/' + (x ? x.dataset.v : 'quiz') + '/' + d.n; }, all: function (d) { location.hash = 'results/' + d.v; }, open: function (d) { open(+d.n); },
    reset: function () { step(); draft = Plan.build(Plan.length(), onT); redo('reset'); },
    less: function (d) { size(+d.n, -2, 'less'); }, more: function (d) { size(+d.n, 2, 'more'); },
    up: function (d) { step(); var i = +d.n; draft.splice(i - 1, 0, draft.splice(i, 1)[0]); redo('up', i - 1); }, drop: function (d) { step(); draft.splice(+d.n, 1); redo('drop', d.n); },
    swap: function (d) { swapAt = swapAt === +d.n ? null : +d.n; redo('swap', d.n); var o = document.querySelector('.d-alt'); if (o) o.scrollIntoView({ block: 'nearest' }); },
    put: function (d) { var i = swapAt, x = alt[+d.n]; step(); Plan.swapIn(draft, i, x); redo('swap', i); },
    fold: function (d, b) { shown[d.k] = !shown[d.k]; b.setAttribute('aria-expanded', shown[d.k]); b.closest('section').classList.toggle('open', shown[d.k]); }
  };
  function step() { swapAt = null; past.push(JSON.stringify([draft, onT])); }
  function size(i, by, act) { step(); var s = draft[i]; Plan.size(s, Math.max(3, s.m + by)); redo(act, i); }
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-dash]'); if (b && !b.disabled) ACT[b.dataset.dash](b.dataset, b, e); });
  /* another topic: a new suggestion for the same length of time */
  document.addEventListener('change', function (e) { if (!e.target.matches('[data-dash-topic]')) return; step(); onT = +e.target.value; draft = Plan.build(Plan.length(), onT); redo(); document.querySelector('[data-dash-topic]').focus(); });
  document.addEventListener('keydown', function (e) { if ((e.ctrlKey || e.metaKey) && !e.shiftKey && /^z$/i.test(e.key) && document.querySelector('.edp')) { e.preventDefault(); if (past.length) { var was = JSON.parse(past.pop()); draft = was[0]; onT = was[1]; swapAt = null; redo(); } } });
  /* The exam question pages keep their marks for the browser, not for each made-up student (lk-<topic>-results). Marks made while this student is
     the one signed in are added to their results, once each; what was there before they came is somebody else's. */
  function marksNow() { var o = {}; Object.keys(S.SLUGS).map(function (t) { return S.SLUGS[t]; }).forEach(function (g) { var k = g === 'radioactivity' ? 'lk-rad-results' : 'lk-' + g + '-results', l; try { l = JSON.parse(LK_JOIN(localStorage.getItem(k))) || []; } catch (e) { l = []; } l.forEach(function (r) { if (S.noted(r)) return;
    if (r.kind === 'Exam question' && r.part) o[r.star + '/' + r.part + '/' + r.got + '/' + r.date] = r;
    else if (r.kind === 'Topic review' && r.parts) r.parts.forEach(function (x) { o[r.id + '/' + x[0]] = { star: r.star, kind: 'Exam question', part: x[0], got: x[1], of: x[2], auto: r.auto, sat: r.t, notes: CosmosStars.noted(r) || undefined }; });     // a paper or a test counts as the exam questions in it
    else if (r.kind === 'Lab check' && r.id) o['lab/' + r.id] = { star: r.star, kind: r.kind, got: r.got, of: r.of, auto: true, sat: r.t, miss: r.miss };     // a simulation's quiz counts like any other
    else if (r.kind === 'Topic review') { var q = 'review/' + r.star + '/' + r.got + '/' + r.of + '/' + r.date; o[o[q] ? q + '/' + r.id : q] = Object.assign({ sat: r.t }, r); } }); }); return o; }
  function takeMarks() {
    var o = get('cs-exam-who'), now = marksNow(), new1 = 0;
    if (o.who !== S.id) { try { localStorage.setItem('cs-exam-who', JSON.stringify({ who: S.id, had: Object.keys(now) })); } catch (e) {} return; }
    Object.keys(now).forEach(function (k) { var r = now[k], id = 'exam/' + k; if (o.had.indexOf(k) >= 0 || !S.by[r.star] || S.mine.results.some(function (x) { return x.id === id; })) return;
      S.mine.results.push({ id: id, star: r.star, t: r.sat || Date.now(), kind: r.kind, got: r.got, of: r.of, auto: !!r.auto, part: r.part, sat: r.sat, miss: r.miss, notes: r.notes || undefined }); new1 = 1; });
    if (new1) S.save();
  }
  takeMarks();
  addEventListener('storage', function (e) { if (/-results$/.test(e.key || '')) takeMarks(); if (/^(cs-|lk-profile|lk-papers|lk-skills|lk-.*-results)/.test(e.key || '') && /^(#home|#plan.*|#results.*|#map.*)?$/.test(location.hash) && !document.querySelector('.veil,.menu')) { var f = null; try { f = window.frameElement; } catch (z) {} if (f && f.hidden) stale = true; else Pages.draw(); } });     // work finished in another tab
  /* in the one menu, work is finished while this page is out of sight: it is drawn again as it is shown (frame.js, front) */
  var stale = false; addEventListener('cosmos-front', function () { if (stale && !document.querySelector('.veil,.menu')) { stale = false; Pages.draw(); } });
  return { paused: kept, storyOn: storyOn, open: open, bar: bar, course: course, home: home, skill: skill, steps: skillSteps, STEPS: SKILL_STEPS, ideas: ideas, skillChecks: skillChecks, CORE: CORE, coreLife: coreLife, coreTest: coreTest, storyHome: storyHome, storyOn: storyOn, coreUrl: coreUrl, coreNext: coreNext, corePick: corePick, edit: edit, results: function (v, t, star) { return Results.page(v, t, star); }, BARS: BARS, NEED: NEED, facts: facts, track: track, ratingKey: ratingKey, tests: tests, grade: grade, average: average };
})();
