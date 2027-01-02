/* Exams (dashboard.html#exams...): released exam questions, papers to sit on the website, and past papers to print.
   #exams                 questions on a topic (John, 24 Dec: "just go through and just do questions on a topic"), opening on the topic used last
   #exams/yours           the dates, what is in each paper and where the marks come from (your-exam.js; John, 26 Dec)
   #exams/<1 to 8>[/skills]   that topic: go through all of it, one key idea, or one core skill point
   #exams/test[/<topics>/<marks>[/untimed][/school][/weak|/redo][/notes]]   make a test, on everything or only what has been covered in school (school.js; John, 25 Dec): one topic or several, how many marks, timed or not (John, 24 Dec);
                          the doors elsewhere open #exams/test/<topic>. Ready-made topic papers sit under it.
   #exams/papers[/<year>] whole released past papers, a year at a time, sat on the website against a timer
   Questions open on the topic pages (topic/<topic>.html#go/all, #go/S51, #go/S1.3), which go straight through them;
   a test opens topic/test.html (StudentExams.testUrl). Counts come from topic/exam-index.js. Never an embargoed series. */
window.StudentExams = (function () {
  'use strict';
  var S = Stu, I = Art.icon, IDX = window.COSMOS_EXAM_INDEX || {}, ROUTE = window.LK_ROUTE === '4SD0' ? 1 : 0;
  function esc(t) { return QText.esc(String(t)); }
  function count(n, w) { return n + '\u00a0' + w + (n === 1 ? '' : 's'); }
  /** questions ready on this route for a topic and a key idea or skill point */
  function n(t, k) { var c = (IDX[t] || {})[k]; return c ? c[ROUTE] : 0; }
  function inTopic(t) { return S.starsOf(t).reduce(function (a, s) { return a + n(t, s.id); }, 0); }
  function go(t, what) { var s = S.starsOf(t)[0]; return S.examUrl(s.id).replace(/#.*$/, '#go/' + what); }
  function marks(l) { var g = 0, o = 0; l.forEach(function (r) { if (S.isExam(r)) { g += r.got; o += r.of; } }); return o ? g + ' / ' + o : ''; }
  function onTopic(t) { return [].concat.apply([], S.starsOf(t).map(function (s) { return S.onStar(s.id); })); }

  function top(v) {
    var tabs = [['yours', 'Your exam'], ['', 'Do questions'], ['test', 'Make a test'], ['papers', 'Past papers']];
    return '<div class="r-top"><div class="r-tt"><a class="r-back" href="#home">' + I('back') + 'Home</a><h1>Exams</h1></div><nav class="r-ms x-ms" aria-label="Exams">' +
      tabs.map(function (x) { return '<a href="#exams' + (x[0] ? '/' + x[0] : '') + '"' + (x[0] === v ? ' aria-current="true"' : '') + '><span>' + x[1] + '</span></a>'; }).join('') + '</nav></div>';
  }
  /** one row: name, a line under it, marks so far, and where it goes */
  function row(o) {
    return '<li><a class="x-rw" href="' + o.href + '"' + (o.away ? ' target="_blank" rel="noopener"' : '') + '><span class="r-nm"><b>' + esc(o.name) + '</b>' + (o.note ? '<small>' + o.note + '</small>' : '') + '</span>' +
      '<span class="r-sc">' + (o.score || '') + (o.sub ? '<small>' + o.sub + '</small>' : '') + '</span>' + I('go') + '</a></li>';
  }
  function topicNav(t, sk) { var l = []; for (var i = 1; i <= 8; i++) l.push('<a href="#exams/' + i + (sk ? '/skills' : '') + '"' + (i === t ? ' aria-current="true"' : '') + '><span>' + S.TOPICS[i] + '</span><b>' + inTopic(i) + '</b></a>'); return '<nav class="r-ts x-ts" aria-label="Topics"><div>' + l.join('') + '</div></nav>'; }

  /** phones hide the topic list down the side: the same choice as a drop-down (like My results) */
  /** a whole paper's real time (Paper 1P 2 hours, Paper 2P 1 hour 15 minutes), plus this student's extra time */
  function realMins(d) { return S.minutes(/-1P-/.test(d.id) ? 120 : 75); }
  function topicPick(t) {
    var o = []; for (var i = 1; i <= 8; i++) o.push('<option value="#exams/' + i + '"' + (i === t ? ' selected' : '') + '>' + esc(S.TOPICS[i]) + '</option>');
    return '<label class="r-pk x-pk"><span class="sr">Topic</span><select onchange="location.hash=this.value">' + o.join('') + '</select>' + I('down') + '</label>';
  }

  /* ---- Make a test ---- */
  var LENGTHS = [15, 30, 45, 60];
  /** marks a test on this topic can draw on; not: key ideas to leave out, with every whole question that has a part on one of them (test-maker.js does the same) */
  function room(t, not, ty) {
    var x = IDX[t] || {}; if (ty) x = (x._types || {})[ty] || {}; if (!not || !not.length) return (x._test || [0, 0])[ROUTE] || 0;
    return Object.keys(x._sets || {}).reduce(function (a, k) { return a + (k.split(' ').some(function (s) { return not.indexOf(s) >= 0; }) ? 0 : x._sets[k][ROUTE]); }, 0);
  }
  function marksOf(ts, not, ty) { return ts.reduce(function (a, t) { return a + room(t, not, ty); }, 0); }
  function canTest(ts, m, not, ty) { return ts.length > 0 && marksOf(ts, not, ty) >= (not && not.length ? 1.6 * m + 5 : ty ? m + 4 : m + 10); }     // with key ideas left out there are fewer questions to fit together
  /** the address of a made test, or null while these topics can't fill it */
  /** kind (John, 26 Dec): 'weak' = my weak spots, else a fair paper; notes: the notes for each question beside it */
  function testUrl(ts, m, untimed, school, kind, notes, type) {
    var not = school ? school.not : [];     // from every topic: a Matter question can need Weight
    ts = [].concat(ts).map(Number).filter(function (t) { return S.TOPICS[t]; });
    if (!canTest(ts, m, not, type)) return null;
    return S.examUrl(S.starsOf(ts[0])[0].id).replace(/[^\/]+\.html\?/, 'test.html?t=' + ts.join(',') + '&marks=' + m + '&').replace(/#.*$/, '') + (untimed ? '&timer=0' : '') + (school ? '&school=1' : '') + (not.length ? '&not=' + not.join(',') : '') + (kind === 'weak' || kind === 'redo' || kind === 'challenge' ? '&kind=' + kind : '') + (type === 'long' || type === 'calc' ? '&type=' + type : '') + (notes ? '&notes=1' : '') + '#paper';
  }
  var KW = 'fair', NT = false, TY = '';   // the kind of test and notes on or off, kept by every link on the page
  function testHash(ts, m, untimed, school, kind, notes, type) { kind = kind === undefined ? KW : kind; notes = notes === undefined ? NT : notes; type = type === undefined ? TY : type;
    return '#exams/test/' + (ts.length ? ts.join(',') : 'none') + '/' + m + (untimed ? '/untimed' : '') + (school ? '/school' : '') + (kind === 'fair' ? '' : '/' + kind) + (type ? '/' + type : '') + (notes ? '/notes' : ''); }
  /** whether there is anything to reattempt on these topics: a website question with marks lost, or one flagged (topic-views.js redoFocus picks the same way) */
  function again(ts) {
    var who = (S.examUrl(S.starsOf(1)[0].id).match(/[?&]who=(\w+)/) || [])[1] || '', on = function (s) { return S.by[s] && ts.indexOf(S.by[s].t) >= 0; }, fl = [];
    try { fl = JSON.parse(localStorage.getItem('lk-flags')) || []; } catch (e) {}
    return fl.some(function (f) { return !f.done && (f.who || '') === who && (!f.star || on(f.star)); }) ||
      [].concat.apply([], ts.map(onTopic)).some(function (r) { return (r.parts && r.parts.length ? r.parts.some(function (x) { return x[1] < x[2]; }) : /^IG-PH-/.test(r.part || '') && r.got < r.of); });
  }
  function test(a) {
    var ts = a[1] === 'none' ? [] : a[1] ? a[1].split(',').map(Number).filter(function (t) { return S.TOPICS[t]; }) : [1, 2, 3, 4, 5, 6, 7, 8];
    ts = ts.filter(function (t, i) { return ts.indexOf(t) === i; }).sort();
    KW = a.indexOf('weak') > 2 ? 'weak' : a.indexOf('redo') > 2 ? 'redo' : a.indexOf('challenge') > 2 ? 'challenge' : 'fair'; NT = a.indexOf('notes') > 2; TY = a.indexOf('long') > 2 ? 'long' : a.indexOf('calc') > 2 ? 'calc' : '';
    var m = LENGTHS.indexOf(+a[2]) >= 0 ? +a[2] : 30, un = a.indexOf('untimed') > 2, C = window.StudentSchool ? StudentSchool.covered() : { topics: [], not: [] };
    // covered in school is the starting choice once it can fill a test; a door to one topic starts with everything on it
    var sch = !!C.topics.length && (a.indexOf('school') > 2 || !a[1] && canTest(C.topics, LENGTHS[0], C.not)), not = sch ? C.not : [];
    if (sch) { ts = ts.filter(function (t) { return C.topics.indexOf(t) >= 0; }); if (!ts.length && a[1] !== 'none') ts = C.topics; if (!a[2] && !canTest(ts, m, not)) m = LENGTHS[0]; }
    var full = sch ? C.topics : [1, 2, 3, 4, 5, 6, 7, 8];
    var chips = [1, 2, 3, 4, 5, 6, 7, 8].map(function (t) {
      if (full.indexOf(t) < 0) return '<span class="x-ch x-no"><span>' + esc(S.TOPICS[t]) + '</span><small>Not covered</small></span>';
      var out = S.starsOf(t).filter(function (s) { return not.indexOf(s.id) >= 0; }).length, on = ts.indexOf(t) >= 0, nx = on ? ts.filter(function (x) { return x !== t; }) : ts.concat(t).sort();
      return '<a class="x-ch" href="' + testHash(nx, m, un, sch) + '" aria-pressed="' + on + '">' + (on ? I('tick') : '') + '<span>' + esc(S.TOPICS[t]) + '</span>' + (out ? '<small>' + (S.starsOf(t).length - out) + ' of ' + S.starsOf(t).length + ' key ideas</small>' : '') + '</a>';
    }).join('');
    var all = ts.length === full.length;
    var lens = LENGTHS.map(function (x) { var ok = canTest(ts, x, not, TY); return ok ? '<a href="' + testHash(ts, x, un, sch) + '"' + (x === m ? ' aria-current="true"' : '') + '><span>' + x + '\u00a0marks</span></a>' : '<span class="x-off"><span>' + x + '\u00a0marks</span></span>'; }).join('');
    var tim = [[false, 'Timed'], [true, 'Untimed']].map(function (x) { return '<a href="' + testHash(ts, m, x[0], sch) + '"' + (x[0] === un ? ' aria-current="true"' : '') + '><span>' + x[1] + '</span></a>'; }).join('');
    // the other choice keeps the topics picked, or takes all of them if all were picked
    var some = ts.filter(function (t) { return C.topics.indexOf(t) >= 0; }), kind = [[false, 'Everything', testHash(all ? [1, 2, 3, 4, 5, 6, 7, 8] : ts, m, un)], [true, 'Covered in school', C.topics.length ? testHash(some.length ? some : C.topics, m, un, true) : '#school']]
      .map(function (x) { return '<a href="' + x[2] + '"' + (x[0] === sch ? ' aria-current="true"' : '') + '><span>' + x[1] + '</span></a>'; }).join('');
    var none = KW === 'redo' && ts.length && !again(ts), url = none ? null : testUrl(ts, m, un, sch && C, KW, NT, TY);
    var qk = [['fair', 'Fair paper'], ['weak', 'My weak spots'], ['redo', 'Reattempt questions'], ['challenge', 'Challenge']].map(function (x) { return '<a href="' + testHash(ts, m, un, sch, x[0]) + '"' + (x[0] === KW ? ' aria-current="true"' : '') + '><span>' + x[1] + '</span></a>'; }).join('');
    var tk = [['', 'All types'], ['long', 'Long answers'], ['calc', 'Calculations']].map(function (x) { return '<a href="' + testHash(ts, m, un, sch, KW, NT, x[0]) + '"' + (x[0] === TY ? ' aria-current="true"' : '') + '><span>' + x[1] + '</span></a>'; }).join('');
    var nk = [[false, 'Off'], [true, 'On']].map(function (x) { return '<a href="' + testHash(ts, m, un, sch, KW, x[0]) + '"' + (x[0] === NT ? ' aria-current="true"' : '') + '><span>' + x[1] + '</span></a>'; }).join('');
    // ready-made topic papers: the quick choice
    var l = []; for (var t = 1; t <= 8; t++) if ((!a[1] && !sch || ts.indexOf(t) >= 0) && (!sch || StudentSchool.state(t) === 'finished')) l = l.concat(S.papers(t).map(function (p) {
      var x = p.last, how = x && (/ untimed/.test(x.part) ? ', untimed' : / paused/.test(x.part) ? ', paused' : '') + (/ late\b/.test(x.part) && !/ untimed/.test(x.part) ? ', over time' : '');
      return row({ href: p.url, name: p.name, note: S.TOPICS[t] + ' · ' + p.marks + '\u00a0marks · ' + p.mins + '\u00a0minutes', score: x ? x.got + ' / ' + x.of : '', sub: x ? (x.grade && x.route === window.LK_ROUTE ? 'Estimated grade ' + x.grade : S.date(x.t)) + how : '' });
    }));
    // tests already made and marked, the latest sitting of each, so the marking (and Add to my record) can be opened again (coordinator, 26 Dec)
    var mine = []; try { mine = JSON.parse(localStorage.getItem('lk-papers')) || []; } catch (e) {}
    var who = (S.examUrl(S.starsOf(1)[0].id).match(/[?&]who=(\w+)/) || [])[1], seen = {};
    var made = mine.filter(function (x) { return /^TEST-/.test(x.id || '') && x.href && (!who || x.who === who); }).sort(function (a, b) { return b.t - a.t; })
      .filter(function (x) { if (seen[x.id]) return false; seen[x.id] = 1; try { return !!localStorage.getItem('lk-paper-now-test-' + x.id.slice(5) + (who ? '-' + who : '') + '-done'); } catch (e) { return false; } }).slice(0, 6)
      .map(function (x) { var k = /-(weak|redo)(-notes)?$/.exec(x.id) || [], notes = /-notes$/.test(x.id);
        var sub = x.grade ? 'Estimated grade ' + x.grade + (k[1] === 'weak' ? ', on my record' : '') : k[1] === 'weak' && !notes && x.screen ? 'Not on my record' : '';
        return row({ href: '../lightkeeper/' + x.href + '#marked', name: x.name, note: S.date(x.t) + (notes ? ' · with notes' : ''), score: x.got + ' / ' + x.of, sub: sub }); });
    var graded = (CosmosStars.RULES || {}).graded || 30, counts = !un && KW === 'fair' && !TY && !NT && m >= graded;
    function seg(title, items, cls, more) { return '<div class="x-g"><h3>' + title + (more || '') + '</h3><div class="r-ms x-sg ' + (cls || '') + '">' + items + '</div></div>'; }
    // the paper at the side is the choice so far: what is on it, how long it takes, whether it counts, and Start
    var names = { weak: 'My weak spots', redo: 'Questions to reattempt', challenge: 'Challenge' }, types = { long: 'Long answers', calc: 'Calculations' };
    var lines = [names[KW], types[TY], NT && 'Notes beside each question', un && 'No timer'].filter(Boolean);
    var paper = '<aside class="x-pap" aria-label="Your test"><div class="x-sheet"><p class="x-kd">' + (KW === 'fair' && !TY ? 'Practice paper' : 'Practice questions') + '</p>' + (none || !ts.length ? '' : '<p class="x-big"><i>About</i> <b>' + m + '</b> marks</p>') + (un || none || !ts.length ? '' : '<p class="x-big x-min"><b>' + S.minutes(Math.ceil(m * 120 / 110 - 1e-9)) + '</b> minutes</p>') +
      '<ul class="x-on">' + (ts.length ? ts.map(function (x) { var o = S.starsOf(x).filter(function (s) { return not.indexOf(s.id) >= 0; }).length; return '<li>' + esc(S.TOPICS[x]) + (o ? '<small>' + (S.starsOf(x).length - o) + ' of ' + S.starsOf(x).length + ' key ideas</small>' : '') + '</li>'; }).join('') : '<li class="x-nil">No topics chosen</li>') + '</ul>' +
      (lines.length ? '<p class="x-ln">' + lines.join(' · ') + '</p>' : '') +
      (url ? '<p class="x-ct2">' + (counts ? I('tick') + 'Counts in your average grade' : 'Doesn\u2019t count in your average grade') + '</p><a class="gold" href="' + url + '">Start</a>' :
        ts.length ? '<p class="x-ct2">' + (none ? 'Nothing to reattempt yet. Questions you lose marks on, or flag, appear here once they are marked.' : TY && !canTest(ts, m, not, TY) ? (canTest(ts, LENGTHS[0], not, TY) ? 'Not enough ' : 'Too few ') + (TY === 'long' ? 'long answers' : 'calculations') + ' on ' + (ts.length === 1 ? 'this topic' : 'these topics') + (canTest(ts, LENGTHS[0], not, TY) ? ' for ' + m + '\u00a0marks' : ' for a test') : canTest(ts, LENGTHS[0], not) ? 'Not enough exam questions for ' + m + '\u00a0marks' : 'Not enough exam questions on this yet') + '</p>' : '') + '</div></aside>';
    return '<div class="x-make"><section class="x-tp"><div class="x-th"><h2>Topics</h2><a class="x-all" href="' + testHash(all ? [] : full, m, un, sch) + '">' + (all ? 'Clear' : 'Choose all') + '</a>' + (window.StudentSchool ? '<div class="r-ms x-sg x-sg2">' + kind + '</div>' : '') + '</div><div class="x-chs">' + chips + '</div>' + (window.StudentSchool && C.topics.length ? '<a class="x-chg" href="#school">Change what you\'ve covered</a>' : '') + '</section>' +
      '<section class="x-op">' + seg('Questions', qk, 'x-q4') + seg('Type of question', tk, 'x-q3') + seg('Length', lens, '', KW === 'fair' && !TY && !NT && !un ? '<a href="#how/grades">' + graded + ' marks or more gives an estimated grade</a>' : '') + '<div class="x-pr">' + seg('Timer', tim, 'x-sg2') + seg('Notes', nk, 'x-sg2') + '</div></section>' + paper + '</div>' +
      (made.length || l.length ? '<div class="x-more">' + (made.length ? '<section class="r-main x-main"><h2>Your tests</h2><ul class="r-ls">' + made.join('') + '</ul></section>' : '') +
      (l.length ? '<section class="r-main x-main"><h2>Ready-made topic papers</h2><ul class="r-ls">' + l.join('') + '</ul></section>' : '') + '</div>' : '');
  }

  /** The topic opened last on this page; before that, the one the next step on Home is about. */
  function usual() {
    var t = 0; try { t = +sessionStorage.getItem('lk-exams-topic'); } catch (e) {}
    if (S.TOPICS[t]) return t;
    var r = (S.tasks()[0] || {}).run || {}, s = S.by[r.star || (r.stars || [])[0]];
    return s && S.TOPICS[s.t] ? s.t : 1;
  }
  /** one key idea or core skill point: its name, how many questions, and the marks so far as a bar and in words */
  function card(o) {
    return '<li><a href="' + o.href + '">' + (o.pic ? '<img src="img/sims/' + o.pic + '.webp" alt="" width="760" height="475" decoding="async" onerror="this.remove()">' : '') + '<b>' + esc(o.name) + '</b><span class="x-ct"><span>' + count(o.n, 'question') + '</span>' + (o.m ? '<strong>' + o.m + '<span class="sr"> marks</span></strong>' : '') + '</span>' + (o.m ? '<i class="x-br" aria-hidden="true"><i style="width:' + Math.round(100 * o.m.split(' / ')[0] / o.m.split(' / ')[1]) + '%"></i></i>' : '<i class="x-br x-nb" aria-hidden="true"></i>') + '</a></li>';
  }
  /** the picture behind each topic's band: one of its own simulations (the same pictures as on Resources) */
  var BAND = { 1: 'forces-fma', 2: 'electricity-S19', 3: 'waves-ems', 4: 'energy-gen', 5: 'matter-gmp', 6: 'magnetism-mgf', 7: 'radioactivity-fission', 8: 'astrophysics-uni' };
  /** key ideas with a picture of their own, where several share a simulation (img/sims/<topic>-<key idea>.webp) */
  var OWN = ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S9', 'S66', 'S67', 'S68', 'S14', 'S16', 'S19', 'S20', 'S63'];
  function questions(t, skills) {
    if (!S.TOPICS[t]) t = usual(); try { sessionStorage.setItem('lk-exams-topic', t); } catch (e) {}
    var all = inTopic(t), m = marks(onTopic(t));
    var list = S.starsOf(t).filter(function (s) { return n(t, s.id); }), few = list.length < 11, lab = (window.COSMOS_LAB_MAP || {})[S.SLUGS[t]];
    function pic(s) { var x = OWN.indexOf(s.id) >= 0 ? s.id : lab && ((lab.stars[s.id] || [])[0] || {}).sim; return x ? S.SLUGS[t] + '-' + x : ''; }
    var ideas = list.map(function (s) { return card({ href: go(t, s.id), name: S.name(s.id), n: n(t, s.id), m: marks(S.onStar(s.id)), pic: pic(s) }); });
    // core skill points with at least 3 questions in this topic, under their skill, most questions first
    var pts = Object.keys(IDX[t] || {}).filter(function (k) { return /^S\d+\.\d+$/.test(k) && n(t, k) >= 3 && window.SKILL_POINTS && SKILL_POINTS[k]; });
    var sk = [1, 2, 3, 4].map(function (g) {
      var l = pts.filter(function (k) { return +k.charAt(1) === g; }).sort(function (a, b) { return n(t, b) - n(t, a); });
      return l.length ? '<section><h3>' + esc(S.SKILLS[g - 1]) + '</h3><ul>' + l.map(function (k) { return '<li><a href="' + go(t, k) + '"><span>' + esc(SKILL_POINTS[k]) + '</span><small>' + count(n(t, k), 'question') + '</small></a></li>'; }).join('') + '</ul></section>' : '';
    }).join('');
    skills = skills && !!sk;
    return topicNav(t, skills) + '<section class="x-do">' + topicPick(t) + '<div class="x-band x-b' + t + '"><img src="img/sims/' + BAND[t] + '.webp" alt="" width="760" height="475" onerror="this.remove()"><div><h2>' + esc(S.TOPICS[t]) + '</h2><p>' + count(all, 'question') + (m ? ' · ' + m + ' marks so far' : '') + '</p></div>' +
      '<a class="gold" href="' + go(t, 'all') + '">Go through all ' + all + '</a></div>' +
      '<div class="x-in">' + (sk ? '<nav class="r-ms x-two" aria-label="Group questions by"><a href="#exams/' + t + '"' + (skills ? '' : ' aria-current="true"') + '><span>Key ideas</span></a><a href="#exams/' + t + '/skills"' + (skills ? ' aria-current="true"' : '') + '><span>Core skills</span></a></nav>' : '') +
      (skills ? '<div class="x-sks">' + sk + '</div>' : '<ul class="x-ids' + (few ? ' x-few x-f' + Math.ceil(list.length / 2) : ' x-many') + '">' + ideas.join('') + '</ul>') + '</div></section>';
  }

  /** papers started and not yet finished, this student's, newest first (kept by topic/topic-views.js) */
  function openPapers(who) { var l = []; try { l = JSON.parse(localStorage.getItem('lk-papers-open')) || []; } catch (e) {}
    return l.filter(function (x) { return !who || !x.who || x.who === who; }).sort(function (a, b) { return b.started - a.started; }); }
  /** a marked sitting kept by the paper page (lk-paper-now-paper-<id>-<who>-done), so it can be looked at again */
  function marked(id, who) { try { return !!localStorage.getItem('lk-paper-now-paper-' + id + (who ? '-' + who : '') + '-done'); } catch (e) { return false; } }
  function papers(yr) {
    // whole released past papers (topic/paper.html), newest first; Double Award sits Paper 1P only
    var sat = []; try { sat = JSON.parse(localStorage.getItem('lk-papers')) || []; } catch (e) {}
    var base = S.examUrl(S.starsOf(1)[0].id).replace(/[^\/]+\.html\?/, 'paper.html?').replace(/#.*$/, '');
    var who = (base.match(/[?&]who=(\w+)/) || [])[1], open = openPapers(who);
    var added = window.StudentAdded ? StudentAdded.tests() : [];
    var MON = { '01': 'January', '06': 'June', '11': 'November' }, old = function (a, b) { return b.t - a.t; };
    var whole = (window.COSMOS_WHOLE_PAPERS || []).filter(function (d) { return !ROUTE || /-1P-/.test(d.id); });
    if (!whole.length) return '<section class="r-main x-main"><p class="r-no">No papers yet</p></section>';
    function code(d) { return d.id.split('-')[3]; }     // IG-PH-1P-2506-R: year and month
    var years = []; whole.forEach(function (d) { var y = '20' + code(d).slice(0, 2); if (years.indexOf(y) < 0) years.push(y); }); years.sort().reverse();
    try { yr = yr || sessionStorage.getItem('lk-exams-year'); } catch (e) {} if (years.indexOf(yr) < 0) yr = years[0]; try { sessionStorage.setItem('lk-exams-year', yr); } catch (e) {}
    function latest(d) {
      var x = sat.filter(function (r) { return r.id === d.id && (!who || r.who === who); }).sort(old)[0], ad = added.filter(function (r) { return r.paper === d.id; }).sort(old)[0];     // one the student marked away from the website, when it is the latest
      return ad && (!x || ad.t > x.t) ? { got: ad.got, of: ad.of, t: ad.t, mine: ad.addedId, mg: ad.why === '' && window.Dash ? Dash.grade(100 * ad.got / ad.of) : '' } : x;
    }
    /** where its marks come from, most first */
    function topicsOn(d) {
      var l = (d.topics || []).map(function (m, i) { return [m, S.TOPICS[i + 1]]; }).filter(function (x) { return x[0]; }).sort(function (a, b) { return b[0] - a[0]; });
      return '<ol class="x-tm" aria-label="Marks from each topic">' + l.map(function (x) { return '<li><span>' + esc(x[1]) + '</span><b>' + x[0] + '</b><i aria-hidden="true"><i style="width:' + Math.round(100 * x[0] / l[0][0]) + '%"></i></i></li>'; }).join('') + '</ol>';
    }
    /** one paper as a sheet: sit it here, or print our own copy and its mark scheme (only when we hold every picture of the paper) */
    function sheet(d) {
      var x = latest(d), u = base + '&id=' + d.id, pr = !(d.missing || []).length, o = open.filter(function (r) { return r.id === d.id; })[0];
      return '<li class="x-sh"><h3><small>Paper</small>' + esc(d.name.replace(/^.*Paper /, '')) + '</h3><p>' + d.marks + '\u00a0marks<br>' + realMins(d) + '\u00a0minutes</p>' +
        '<div class="x-rs">' + (o ? '<b>Started</b><small>' + (o.marking ? 'Marking' : o.paused ? 'Paused' : S.date(o.started)) + '</small>' : x ? '<b>' + x.got + ' / ' + x.of + '</b><small>' + (x.mine ? x.mg ? 'Estimated grade ' + x.mg : S.date(x.t) : x.aside ? 'Not counted' : x.grade && x.route === window.LK_ROUTE ? 'Estimated grade ' + x.grade : S.date(x.t)) + '</small>' : '') +
        (x && x.mine ? '<button class="x-lk" data-ad="open" data-id="' + x.mine + '">Your result</button>' : '') + (x && !x.mine && !o && marked(d.id, who) ? '<a class="x-lk" href="' + u + '#marked">Your marking</a>' : '') + '</div>' + topicsOn(d) +
        '<a class="blue" href="' + u + '#paper" aria-label="' + (o ? 'Carry on' : x ? 'Sit it again' : 'Sit it here') + ', ' + esc(d.name) + '">' + (o ? 'Carry on' : x ? 'Sit it again' : 'Sit it here') + '</a>' +
        (pr ? '<div class="x-pl"><a class="x-lk" href="' + u + '#print">Print</a>' + (o && !o.marking ? '' : '<a class="x-lk" href="' + u + '#scheme">Mark scheme</a>') + '</div>' : '') + '</li>';
    }
    var sets = ['11', '06', '01'].map(function (mo) {
      var l = whole.filter(function (d) { return code(d) === yr.slice(2) + mo; }).sort(function (a, b) { return a.id.split('-')[2] < b.id.split('-')[2] ? -1 : a.id.split('-')[2] > b.id.split('-')[2] ? 1 : a.id.length - b.id.length; });
      return l.length ? '<section class="x-set x-m' + mo + (l.length < 3 ? ' x-two2' : '') + '"><h2>' + MON[mo] + ' ' + yr + '</h2><ul>' + l.map(sheet).join('') + '</ul></section>' : '';
    }).join('');
    function has(y) { var l = whole.filter(function (d) { return code(d).slice(0, 2) === y.slice(2); }), k = l.filter(latest).length; return k ? k + ' of ' + l.length + ' done' : count(l.length, 'paper'); }
    return '<nav class="r-ts x-ts x-ys" aria-label="Year"><div>' + years.map(function (y) { return '<a href="#exams/papers/' + y + '"' + (y === yr ? ' aria-current="true"' : '') + '><span>' + y + '<small>' + has(y) + '</small></span></a>'; }).join('') + '</div>' + (window.StudentAdded ? StudentAdded.button() : '') + '</nav>' +
      '<label class="r-pk x-pk x-yp"><span class="sr">Year</span><select onchange="location.hash=this.value">' + years.map(function (y) { return '<option value="#exams/papers/' + y + '"' + (y === yr ? ' selected' : '') + '>' + y + '</option>'; }).join('') + '</select>' + I('down') + '</label><div class="x-sets' + (sets.split('<section').length === 2 ? ' x-solo' : '') + '">' + sets + (window.StudentAdded ? '<div class="x-ya">' + StudentAdded.button() + '</div>' : '') + '</div>';
  }

  function page(parts) {
    var a = (parts || [])[0] || '', v = a === 'papers' || a === 'test' || a === 'yours' && window.YourExam ? a : '';
    var body = v === 'yours' ? YourExam.page() : v === 'papers' ? papers(parts[1]) : v === 'test' ? test(parts) : questions(+a, (parts || [])[1] === 'skills');
    return '<main class="dsh r-pg x-pg' + (v ? ' x-v' + v : ' x-vq') + '" id="main">' + top(v) + '<div class="' + (v === 'yours' || v === 'test' ? 'x-one' : 'r-two') + '">' + body + '</div></main>';
  }
  return { page: page, testUrl: testUrl, open: openPapers };
})();
