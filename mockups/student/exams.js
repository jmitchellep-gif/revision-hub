/* Exams (dashboard.html#exams...): released exam questions, papers to sit on the website, and past papers to print.
   #exams                 choose a topic (John, 24 Dec: "just go through and just do questions on a topic")
   #exams/<1 to 8>        that topic: go through all of it, one key idea, or one core skill point
   #exams/papers          papers sat on the website against a timer
   #exams/print           Pearson's own question papers and mark schemes, to print
   Questions open on the topic pages (topic/<topic>.html#go/all, #go/S51, #go/S1.3), which go straight through them.
   Counts come from topic/exam-index.js, Pearson's links from topic/past-papers.js. Never an embargoed series. */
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
    var tabs = [['', 'Questions'], ['papers', 'Papers'], ['print', 'Print a paper']];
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

  function questions(t) {
    if (!S.TOPICS[t]) {
      var l = []; for (var i = 1; i <= 8; i++) l.push(topicRow(i));
      return '<section class="r-main x-main"><div class="r-hd"><div><h2>Choose a topic</h2><p>Questions from Pearson\u2019s past papers, marked as you go</p></div></div><ul class="r-ls">' + l.join('') + '</ul></section>';
    }
    var all = inTopic(t), m = marks(onTopic(t));
    var ideas = S.starsOf(t).filter(function (s) { return n(t, s.id); }).map(function (s) { var x = marks(S.onStar(s.id)); return row({ href: go(t, s.id), name: S.name(s.id), note: count(n(t, s.id), 'question'), score: x, sub: x ? 'marks so far' : '' }); });
    // core skill points with at least 3 questions in this topic, under their skill, most questions first
    var pts = Object.keys(IDX[t] || {}).filter(function (k) { return /^S\d+\.\d+$/.test(k) && n(t, k) >= 3 && window.SKILL_POINTS && SKILL_POINTS[k]; });
    var sk = [1, 2, 3, 4].map(function (g) {
      var l = pts.filter(function (k) { return +k.charAt(1) === g; }).sort(function (a, b) { return n(t, b) - n(t, a); });
      return l.length ? '<h4 class="x-sk">' + esc(S.SKILLS[g - 1]) + '</h4><ul class="r-ls">' + l.map(function (k) { return row({ href: go(t, k), name: SKILL_POINTS[k], note: count(n(t, k), 'question') }); }).join('') + '</ul>' : '';
    }).join('');
    return topicNav(t) + '<section class="r-main x-main"><div class="r-hd"><div><h2>' + esc(S.TOPICS[t]) + '</h2><p>' + count(all, 'question') + (m ? ' · ' + m + ' marks so far' : '') + '</p></div>' +
      '<a class="gold" href="' + go(t, 'all') + '">Go through all ' + all + '</a></div>' +
      '<div class="r-gp"><h3>Key ideas</h3></div><ul class="r-ls">' + ideas.join('') + '</ul>' +
      (sk ? '<div class="r-gp"><h3>Core skills</h3></div>' + sk : '') + '</section>';
  }

  function papers() {
    var l = []; for (var t = 1; t <= 8; t++) l = l.concat(S.papers(t).map(function (p) {
      var x = p.last, how = x && (/ untimed/.test(x.part) ? ', untimed' : / paused/.test(x.part) ? ', paused' : '') + (/ late$/.test(x.part) && !/ untimed/.test(x.part) ? ', over time' : '');
      return row({ href: p.url, name: p.name, note: S.TOPICS[t] + ' · ' + p.marks + '\u00a0marks · ' + p.mins + '\u00a0minutes', score: x ? x.got + ' / ' + x.of : '', sub: x ? (x.grade && x.route === window.LK_ROUTE ? 'Estimated grade ' + x.grade : S.date(x.t)) + how : '' });
    }));
    // whole released past papers (topic/paper.html), newest first; Double Award sits Paper 1P only
    var sat = []; try { sat = JSON.parse(localStorage.getItem('lk-papers')) || []; } catch (e) {}
    var base = S.examUrl(S.starsOf(1)[0].id).replace(/[^\/]+\.html\?/, 'paper.html?').replace(/#.*$/, '');
    var who = (base.match(/[?&]who=(\w+)/) || [])[1];
    var whole = (window.COSMOS_WHOLE_PAPERS || []).filter(function (d) { return !ROUTE || /-1P-/.test(d.id); }).slice().sort(function (a, b) { var x = a.id.split('-'), y = b.id.split('-'); return y[3] - x[3] || (x[2] < y[2] ? -1 : x[2] > y[2] ? 1 : 0) || a.id.length - b.id.length; })
      .map(function (d) { var x = sat.filter(function (r) { return r.id === d.id && (!who || r.who === who); }).sort(function (a, b) { return b.t - a.t; })[0];
        return row({ href: base + '&id=' + d.id + '#paper', name: d.name.replace(/^Jun /, 'June ').replace(/^Nov /, 'November ').replace(/^Jan /, 'January '), note: d.marks + '\u00a0marks · ' + S.minutes(d.marks) + '\u00a0minutes' + (d.onpaper ? ' · ' + count(d.onpaper, 'part') + ' on paper' : ''), score: x ? x.got + ' / ' + x.of : '', sub: x ? (x.grade && x.route === window.LK_ROUTE ? 'Estimated grade ' + x.grade : S.date(x.t)) : '' }); });
    return '<section class="r-main x-main x-solo"><div class="r-hd"><div><h2>Papers</h2><p>Sat against the clock, with an estimated grade at the end</p></div></div>' +
      (l.length ? '<div class="r-gp"><h3>Topic papers</h3></div><ul class="r-ls">' + l.join('') + '</ul>' : '') +
      (whole.length ? '<div class="r-gp"><h3>Whole past papers</h3></div><ul class="r-ls">' + whole.join('') + '</ul>' : '') + (l.length || whole.length ? '' : '<p class="r-no">No papers yet</p>') + '</section>';
  }

  function print() {
    var by = {}, order = [];
    (window.COSMOS_PAST_PAPERS || []).filter(function (p) { return !ROUTE || p.pp === '1P'; }).forEach(function (p) { if (!by[p.series]) { by[p.series] = []; order.push(p.series); } by[p.series].push(p); });
    var h = order.map(function (s) {
      return '<li class="x-se"><b>' + esc(s) + '</b><div>' + by[s].map(function (p) {
        return '<div class="x-pp"><span>Paper\u00a0' + p.pp + (p.r ? 'R' : '') + '</span>' + (p.que ? '<a class="line" href="' + p.que + '" target="_blank" rel="noopener">Question paper</a>' : '') + (p.ms ? '<a class="line" href="' + p.ms + '" target="_blank" rel="noopener">Mark scheme</a>' : '') + '</div>';
      }).join('') + '</div></li>';
    }).join('');
    return '<section class="r-main x-main x-solo"><div class="r-hd"><div><h2>Print a paper</h2><p>Pearson\u2019s own copies, opened on Pearson\u2019s website</p></div></div>' + (h ? '<ul class="r-ls">' + h + '</ul>' : '<p class="r-no">No papers yet</p>') + '</section>';
  }

  function page(parts) {
    var a = (parts || [])[0] || '', v = a === 'papers' || a === 'print' ? a : '';
    var body = v === 'papers' ? papers() : v === 'print' ? print() : questions(+a);
    return '<main class="dsh r-pg x-pg" id="main">' + top(v) + '<div class="' + (v || !S.TOPICS[+a] ? 'x-one' : 'r-two') + '">' + body + '</div></main>';
  }
  return { page: page };
})();
