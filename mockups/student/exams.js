/* Exams (dashboard.html#exams...): released exam questions, papers to sit on the website, and past papers to print.
   #exams                 choose a topic (John, 24 Dec: "just go through and just do questions on a topic")
   #exams/yours           the dates, what is in each paper and where the marks come from (your-exam.js; John, 26 Dec)
   #exams/<1 to 8>        that topic: go through all of it, one key idea, or one core skill point
   #exams/test[/<topics>/<marks>[/untimed][/school][/weak|/redo][/notes]]   make a test, on everything or only what has been covered in school (school.js; John, 25 Dec): one topic or several, how many marks, timed or not (John, 24 Dec);
                          the doors elsewhere open #exams/test/<topic>. Ready-made topic papers sit under it.
   #exams/papers          whole released past papers, sat on the website against a timer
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
  function marks(l) { var g = 0, o = 0; l.forEach(function (r) { if (r.kind === 'Exam question') { g += r.got; o += r.of; } }); return o ? g + ' / ' + o : ''; }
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
  function topicRow(t) { var m = marks(onTopic(t)); return row({ href: '#exams/' + t, name: S.TOPICS[t], note: count(inTopic(t), 'question'), score: m, sub: m ? 'marks so far' : '' }); }
  function topicNav(t) { var l = []; for (var i = 1; i <= 8; i++) l.push('<a href="#exams/' + i + '"' + (i === t ? ' aria-current="true"' : '') + '><span>' + S.TOPICS[i] + '</span><b>' + inTopic(i) + '</b></a>'); return '<nav class="r-ts x-ts" aria-label="Topics"><div>' + l.join('') + '</div></nav>'; }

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
      if (full.indexOf(t) < 0) return '<span class="x-ch x-no"><span>' + esc(S.TOPICS[t]) + '</span></span>';
      var out = S.starsOf(t).filter(function (s) { return not.indexOf(s.id) >= 0; }).length, on = ts.indexOf(t) >= 0, nx = on ? ts.filter(function (x) { return x !== t; }) : ts.concat(t).sort();
      return '<a class="x-ch" href="' + testHash(nx, m, un, sch) + '" aria-pressed="' + on + '">' + (on ? I('tick') : '') + '<span>' + esc(S.TOPICS[t]) + '</span>' + (out ? '<small>' + (S.starsOf(t).length - out) + ' of ' + S.starsOf(t).length + ' key ideas</small>' : '') + '</a>';
    }).join('');
    var all = ts.length === full.length;
    var lens = LENGTHS.map(function (x) { var ok = canTest(ts, x, not, TY); return ok ? '<a href="' + testHash(ts, x, un, sch) + '"' + (x === m ? ' aria-current="true"' : '') + '><span>' + x + '\u00a0marks</span></a>' : '<span class="x-off"><span>' + x + '\u00a0marks</span></span>'; }).join('');
    var tim = [[false, 'Timed'], [true, 'Untimed']].map(function (x) { return '<a href="' + testHash(ts, m, x[0], sch) + '"' + (x[0] === un ? ' aria-current="true"' : '') + '><span>' + x[1] + '</span></a>'; }).join('');
    // the other choice keeps the topics picked, or takes all of them if all were picked
    var some = ts.filter(function (t) { return C.topics.indexOf(t) >= 0; }), kind = [[false, 'Everything', testHash(all ? [1, 2, 3, 4, 5, 6, 7, 8] : ts, m, un)], [true, 'Covered in school', C.topics.length ? testHash(some.length ? some : C.topics, m, un, true) : '#school']]
      .map(function (x) { return '<a href="' + x[2] + '"' + (x[0] === sch ? ' aria-current="true"' : '') + '><span>' + x[1] + '</span></a>'; }).join('');
    var url = testUrl(ts, m, un, sch && C, KW, NT, TY);
    var qk = [['fair', 'Fair paper'], ['weak', 'My weak spots'], ['redo', 'Reattempt questions'], ['challenge', 'Challenge']].map(function (x) { return '<a href="' + testHash(ts, m, un, sch, x[0]) + '"' + (x[0] === KW ? ' aria-current="true"' : '') + '><span>' + x[1] + '</span></a>'; }).join('');
    var tk = [['', 'All types'], ['long', 'Long answers'], ['calc', 'Calculations']].map(function (x) { return '<a href="' + testHash(ts, m, un, sch, KW, NT, x[0]) + '"' + (x[0] === TY ? ' aria-current="true"' : '') + '><span>' + x[1] + '</span></a>'; }).join('');
    var nk = [[false, 'Off'], [true, 'On']].map(function (x) { return '<a href="' + testHash(ts, m, un, sch, KW, x[0]) + '"' + (x[0] === NT ? ' aria-current="true"' : '') + '><span>' + x[1] + '</span></a>'; }).join('');
    var what = !ts.length ? '' : (all && !sch ? 'All eight topics' : ts.length === 1 ? S.TOPICS[ts[0]] : count(ts.length, 'topic')) + (sch ? ', covered in school' : '') + (KW === 'weak' ? ' · my weak spots' : KW === 'redo' ? ' · questions to reattempt' : KW === 'challenge' ? ' · challenge' : '') + (TY === 'long' ? ' · long answers' : TY === 'calc' ? ' · calculations' : '') + (NT ? ' · with notes' : '') + ' · about ' + m + '\u00a0marks' + (un ? ' · untimed' : ' · about ' + S.minutes(Math.ceil(m * 120 / 110 - 1e-9)) + '\u00a0minutes');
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
    return '<section class="r-main x-main x-solo"><div class="r-hd"><div><h2>Make a test</h2></div>' +
      (url ? '<a class="gold" href="' + url + '">Start</a>' : '') + '</div>' +
      '<div class="x-mk">' + (window.StudentSchool ? '<h3>Content' + (C.topics.length ? '<a href="#school">Change what you\'ve covered</a>' : '') + '</h3><div class="r-ms x-sg x-sg2 x-sg3">' + kind + '</div>' : '') + '<h3>Questions</h3><div class="r-ms x-sg x-q4">' + qk + '</div><h3>Type of question</h3><div class="r-ms x-sg x-q3">' + tk + '</div><h3>Notes</h3><div class="r-ms x-sg x-sg2 x-sg3">' + nk + '</div><h3>Topics</h3><div class="x-chs">' + chips + '<a class="x-ch x-all" href="' + testHash(all ? [] : full, m, un, sch) + '"><span>' + (all ? 'Clear' : 'All topics') + '</span></a></div>' +
      '<h3>Length<a href="#how/grades">' + ((CosmosStars.RULES || {}).graded || 30) + ' marks or more gives an estimated grade</a></h3><div class="r-ms x-sg">' + lens + '</div><h3>Timer<span>A timed fair paper of all types without notes counts in your average grade</span></h3><div class="r-ms x-sg x-sg2">' + tim + '</div>' +
      (url ? '<p class="x-what">' + what + '</p>' : ts.length ? '<p class="x-what">' + (TY && !canTest(ts, m, not, TY) ? 'There are ' + marksOf(ts, not, TY) + '\u00a0marks of ' + (TY === 'long' ? 'long answers' : 'calculations') + ' on ' + (ts.length === 1 ? 'this topic' : 'these topics') + (canTest(ts, LENGTHS[0], not, TY) ? ', not enough for ' + m + '\u00a0marks' : ', not enough for a test') : canTest(ts, LENGTHS[0], not) ? 'Not enough exam questions for ' + m + '\u00a0marks' : 'Not enough exam questions on this yet') + '</p>' : '') + '</div>' +
      (made.length ? '<div class="r-gp"><h3>Your tests</h3></div><ul class="r-ls">' + made.join('') + '</ul>' : '') +
      (l.length ? '<div class="r-gp"><h3>Ready-made topic papers</h3></div><ul class="r-ls">' + l.join('') + '</ul>' : '') + '</section>';
  }

  function questions(t) {
    if (!S.TOPICS[t]) {
      var l = []; for (var i = 1; i <= 8; i++) l.push(topicRow(i));
      return '<section class="r-main x-main"><div class="r-hd"><div><h2>Choose a topic</h2></div></div><ul class="r-ls">' + l.join('') + '</ul></section>';
    }
    var all = inTopic(t), m = marks(onTopic(t));
    var ideas = S.starsOf(t).filter(function (s) { return n(t, s.id); }).map(function (s) { var x = marks(S.onStar(s.id)); return row({ href: go(t, s.id), name: S.name(s.id), note: count(n(t, s.id), 'question'), score: x, sub: x ? 'marks so far' : '' }); });
    // core skill points with at least 3 questions in this topic, under their skill, most questions first
    var pts = Object.keys(IDX[t] || {}).filter(function (k) { return /^S\d+\.\d+$/.test(k) && n(t, k) >= 3 && window.SKILL_POINTS && SKILL_POINTS[k]; });
    var sk = [1, 2, 3, 4].map(function (g) {
      var l = pts.filter(function (k) { return +k.charAt(1) === g; }).sort(function (a, b) { return n(t, b) - n(t, a); });
      return l.length ? '<h4 class="x-sk">' + esc(S.SKILLS[g - 1]) + '</h4><ul class="r-ls">' + l.map(function (k) { return row({ href: go(t, k), name: SKILL_POINTS[k], note: count(n(t, k), 'question') }); }).join('') + '</ul>' : '';
    }).join('');
    return topicNav(t) + '<section class="r-main x-main"><div class="r-hd"><div>' + topicPick(t) + '<h2>' + esc(S.TOPICS[t]) + '</h2><p>' + count(all, 'question') + (m ? ' · ' + m + ' marks so far' : '') + '</p></div>' +
      '<a class="gold" href="' + go(t, 'all') + '">Go through all ' + all + '</a></div>' +
      '<div class="r-gp"><h3>Key ideas</h3></div><ul class="r-ls">' + ideas.join('') + '</ul>' +
      (sk ? '<div class="r-gp"><h3>Core skills</h3></div>' + sk : '') + '</section>';
  }

  /** papers started and not yet finished, this student's, newest first (kept by topic/topic-views.js) */
  function openPapers(who) { var l = []; try { l = JSON.parse(localStorage.getItem('lk-papers-open')) || []; } catch (e) {}
    return l.filter(function (x) { return !who || !x.who || x.who === who; }).sort(function (a, b) { return b.started - a.started; }); }
  /** a marked sitting kept by the paper page (lk-paper-now-paper-<id>-<who>-done), so it can be looked at again */
  function marked(id, who) { try { return !!localStorage.getItem('lk-paper-now-paper-' + id + (who ? '-' + who : '') + '-done'); } catch (e) { return false; } }
  function papers() {
    // whole released past papers (topic/paper.html), newest first; Double Award sits Paper 1P only
    var sat = []; try { sat = JSON.parse(localStorage.getItem('lk-papers')) || []; } catch (e) {}
    var base = S.examUrl(S.starsOf(1)[0].id).replace(/[^\/]+\.html\?/, 'paper.html?').replace(/#.*$/, '');
    var who = (base.match(/[?&]who=(\w+)/) || [])[1], open = openPapers(who);
    var added = window.StudentAdded ? StudentAdded.tests() : [];
    var whole = (window.COSMOS_WHOLE_PAPERS || []).filter(function (d) { return !ROUTE || /-1P-/.test(d.id); }).slice().sort(function (a, b) { var x = a.id.split('-'), y = b.id.split('-'); return y[3] - x[3] || (x[2] < y[2] ? -1 : x[2] > y[2] ? 1 : 0) || a.id.length - b.id.length; })
      .map(function (d) { var x = sat.filter(function (r) { return r.id === d.id && (!who || r.who === who); }).sort(function (a, b) { return b.t - a.t; })[0];
        var ad = added.filter(function (r) { return r.paper === d.id; }).sort(function (a, b) { return b.t - a.t; })[0];     // one the student marked away from the website, when it is the latest
        if (ad && (!x || ad.t > x.t)) x = { got: ad.got, of: ad.of, t: ad.t, mine: ad.addedId, mg: ad.why === '' && window.Dash ? Dash.grade(100 * ad.got / ad.of) : '' };
        // sit it here, or print our own copy and its mark scheme (only when we hold every picture of the paper)
        var u = base + '&id=' + d.id, pr = !(d.missing || []).length, o = open.filter(function (r) { return r.id === d.id; })[0];
        return '<li class="x-wp"><span class="r-nm"><b>' + esc(d.name.replace(/^Jun /, 'June ').replace(/^Nov /, 'November ').replace(/^Jan /, 'January ')) + '</b><small>' + d.marks + '\u00a0marks · ' + realMins(d) + '\u00a0minutes' + '</small></span>' +
          '<span class="r-sc">' + (o ? 'Started<small>' + (o.marking ? 'Marking' : o.paused ? 'Paused' : S.date(o.started)) + '</small>' : x ? x.got + ' / ' + x.of + '<small>' + (x.mine ? x.mg ? 'Estimated grade ' + x.mg : S.date(x.t) : x.aside ? 'Not counted' : x.grade && x.route === window.LK_ROUTE ? 'Estimated grade ' + x.grade : S.date(x.t)) + '</small>' : '') + '</span>' +
          '<span class="x-acts">' + (x && x.mine ? '<button class="line" data-ad="open" data-id="' + x.mine + '">Your result</button>' : '') + (x && !x.mine && !o && marked(d.id, who) ? '<a class="line" href="' + u + '#marked">Your marking</a>' : '') + '<a class="line" href="' + u + '#paper">' + (o ? 'Carry on' : x ? 'Sit it again' : 'Sit it here') + '</a>' + (pr ? '<a class="line" href="' + u + '#print">Print</a>' + (o && !o.marking ? '' : '<a class="line" href="' + u + '#scheme">Mark scheme</a>') : '') + '</span></li>'; });
    return '<section class="r-main x-main x-solo"><div class="r-hd"><div><h2>Past papers</h2></div>' + (window.StudentAdded ? StudentAdded.button() : '') + '</div>' +
      (whole.length ? '<ul class="r-ls">' + whole.join('') + '</ul>' : '<p class="r-no">No papers yet</p>') + '</section>';
  }

  function page(parts) {
    var a = (parts || [])[0] || '', v = a === 'papers' || a === 'test' || a === 'yours' && window.YourExam ? a : '';
    var body = v === 'yours' ? YourExam.page() : v === 'papers' ? papers() : v === 'test' ? test(parts) : questions(+a);
    return '<main class="dsh r-pg x-pg" id="main">' + top(v) + '<div class="' + (v || !S.TOPICS[+a] ? 'x-one' : 'r-two') + '">' + body + '</div></main>';
  }
  return { page: page, testUrl: testUrl, open: openPapers };
})();
