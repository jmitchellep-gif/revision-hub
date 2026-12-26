/* Your exam (dashboard.html#exams/yours, the first tab of Exams): John, 26 Dec: the dates, what is in each paper, the marks, what to bring,
   what is given, what doesn't need learning, and where the marks have come from in the released papers.
   Dates and the exam year come from state.js (Stu.examPapers, Stu.examYear). Marks per topic come from exam-weights.js, made from released papers only.
   Checked 26 Dec 2026 against Pearson: 4PH1 specification issue 4 (papers, marks, weightings, calculators); 4SD0, 4BI1 and 4CH1 specifications
   (papers and marks); front pages of 4PH1 1P Nov 2024, 4PH1 2P Jun 2025 and 4SD0 1P May 2024 (what to bring, how to answer, g = 10 m/s²);
   the June 2025 equation list; International Science Qualification News, March 2025 (equation sheet in all physics exams in 2025, 2026 and 2027);
   JCQ Information for candidates, written examinations, from 1 September 2026 ("Any pencil cases taken into the exam room must be see-through"). */
window.YourExam = (function () {
  'use strict';
  var S = Stu, I = Art.icon, W = window.COSMOS_EXAM_WEIGHTS, DA = window.LK_ROUTE === '4SD0', shown = '1P';
  var TIMETABLE = 'https://qualifications.pearson.com/content/dam/pdf/Support/Examination-timetables-for-Edexcel-International-GCSE/int-gcse-summer-2027-final.pdf';
  var SUBJECT = { P: 'Physics', B: 'Biology', C: 'Chemistry' }, BOOKLET_TO = 2027;     // the last year Pearson has said the equation booklet will be given
  function esc(t) { return QText.esc(String(t)); }
  function count(n, w) { return n + '\u00a0' + w + (n === 1 ? '' : 's'); }
  function mins(id) { return S.minutes(id.charAt(0) === '1' ? 120 : 75); }
  function hours(m) { var h = Math.floor(m / 60), r = m % 60; return [h ? count(h, 'hour') : '', r ? r + '\u00a0minutes' : ''].filter(Boolean).join(' '); }
  function marks(id) { return id.charAt(0) === '1' ? 110 : 70; }
  function day(iso) { return S.date(Date.parse(iso + 'T12:00:00+08:00')); }
  function left(iso) {
    var now = new Date(), n = Math.round((Date.parse(iso) - Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5);
    return n < 0 ? 'Done' : n === 0 ? 'Today' : n === 1 ? 'Tomorrow' : count(n, 'day') + ' to go';
  }

  /* ---- the papers and their dates ---- */
  function physics(id, d) {
    var one = id === '1P', what = DA ? 'Any of the eight topics. No Physics\u2011only content.' : one ? 'Any of the eight topics. No Physics\u2011only content.' : 'Any of the eight topics, with the Physics\u2011only content.';
    return '<article class="y-pp"><h3>' + (DA ? 'Science' : 'Physics') + ' Paper ' + id + '</h3>' + (d ? '<p class="y-dt"><b>' + day(d.date) + '</b><span>' + d.at + '</span><i>' + left(d.date) + '</i></p>' : '') +
      '<dl><div><dt>Time</dt><dd>' + hours(mins(id)) + (S.extra() ? '<small>with your extra time</small>' : '') + '</dd></div><div><dt>Marks</dt><dd>' + marks(id) + '</dd></div><div><dt>Share of ' + (DA ? 'the two grades' : 'your grade') + '</dt><dd>' + (DA ? 'a third' : one ? '61%' : '39%') + '</dd></div></dl><p>' + what + '</p></article>';
  }
  function other(p) {
    return '<li><b>' + SUBJECT[p.id.charAt(1)] + ' ' + p.id + '</b><span>' + (p.date ? day(p.date) + ' · ' + p.at : '') + '</span><small>' + hours(mins(p.id)) + ' · ' + marks(p.id) + '\u00a0marks</small></li>';
  }
  function dates() {
    var y = S.examYear(), l = S.examPapers(), on = function (id) { return l.filter(function (p) { return p.id === id; })[0]; };
    var rest = l.length ? l.filter(function (p) { return !/P$/.test(p.id); }) : (DA ? ['1B', '1C'] : ['1B', '1C', '2B', '2C']).map(function (id) { return { id: id }; });
    var note = !y ? '' : l.length ? 'Dates from <a href="' + TIMETABLE + '" target="_blank" rel="noopener">Pearson’s final timetable</a>. Your school gives you the start times.' : 'Pearson hasn’t published the summer ' + y + ' dates yet. The exams are usually in May and June.';
    return '<div class="r-hd"><div><h2>' + (y ? 'Summer ' + y : 'Your papers') + '</h2>' + (note ? '<p>' + note + '</p>' : '') + '</div><button class="line y-yr" data-act="examyear">' + (y ? 'Change year' : 'Choose your exam year') + '</button></div>' +
      '<div class="y-ps' + (DA ? ' y-one' : '') + '">' + physics('1P', on('1P')) + (DA ? '' : physics('2P', on('2P'))) + '<div class="y-ot"><h3>' + (DA ? 'The other two papers' : 'Biology and Chemistry') + (S.extra() ? '<small>with your extra time</small>' : '') + '</h3><ul>' + rest.map(other).join('') + '</ul></div></div>';
  }

  /* ---- what to bring, what is given, what to know ---- */
  function box(title, l, ic) { return '<div class="y-bx"><h3>' + title + '</h3><ul>' + l.map(function (x) { return '<li>' + I(ic) + '<span>' + x + '</span></li>'; }).join('') + '</ul></div>'; }
  function needs() {
    var y = S.examYear(), sure = y && y <= BOOKLET_TO;     // a later year must not be told to skip learning the equations
    return '<div class="r-gp"><h2>In the exam</h2></div><div class="y-bs">' +
      box('Bring', ['Black pen', 'HB pencil for diagrams and graphs', 'Ruler and protractor', 'Calculator that can’t store text or formulae', 'All in a see\u2011through pencil case'], 'tick') +
      box('Given to you', ['<button class="y-eq" data-lt-open="1">Equation booklet</button>' + (sure ? '' : '<small>Only confirmed up to summer ' + BOOKLET_TO + '</small>'), 'g = 10\u00a0m/s², on the page of formulae'], 'tick') +
      box('Know by heart', (sure ? [] : ['The equations, unless Pearson confirms the booklet for your year']).concat(['The unit for every quantity: the booklet leaves them out', 'Definitions and circuit symbols', 'How to do each practical']), 'tick') +
      box('Not needed', (sure ? ['Learning the equations in the booklet'] : []).concat(DA ? ['Paper 2P or Physics\u2011only content'] : ['Physics\u2011only content in Paper 1P']), 'cross') + '</div>' +
      '<ul class="y-do"><li><b>Answer every question</b>There is no choice of questions</li><li><b>About ' + (S.extra() ? Math.round(10 * mins('1P') / 110) / 10 + ' minutes' : 'a minute') + ' a mark</b>' + (S.extra() ? 'With your extra time' : 'More marks need more points') + '</li><li><b>Show every step</b>Working earns marks even if the answer is wrong</li><li><b>Give the unit</b>With every calculated answer</li></ul>';
  }

  /* ---- where the marks have come from ---- */
  var KINDS = { calc: 'Calculations', explain: 'Explanations', graph: 'Drawing, graphs and data', recall: 'Facts and multiple choice', practical: 'Practical methods' };
  function weights() {
    var w = W[shown], top = 40, x = function (n) { return 100 * n / top + '%'; };
    var t = Object.keys(w.topics).sort(function (a, b) { return w.topics[b][0] - w.topics[a][0]; }).map(function (k) {
      var m = w.topics[k]; return '<li><a href="#exams/' + k + '"><b>' + S.TOPICS[k] + '</b><span class="y-br" aria-hidden="true"><i style="width:' + x(m[0]) + '"></i><u style="left:' + x(m[1]) + ';width:' + x(m[2] - m[1]) + '"></u></span><span class="y-n"><strong>' + Math.round(m[0]) + '</strong><small>' + m[1] + ' to ' + m[2] + '</small></span>' + I('go') + '</a></li>'; }).join('');
    var ideas = w.ideas.filter(function (i) { return S.by[i[0]]; }).slice(0, 10).map(function (i) { return '<li><a href="#star/' + i[0] + '"><span><b>' + esc(S.name(i[0])) + '</b><small>' + S.TOPICS[S.by[i[0]].t] + '</small></span><strong>' + i[1] + ' of ' + w.papers + '</strong>' + I('go') + '</a></li>'; }).join('');
    var kinds = Object.keys(w.kinds).map(function (k) { return '<li><b>' + KINDS[k] + '</b><span class="y-br" aria-hidden="true"><i style="width:' + 100 * w.kinds[k] / 40 + '%"></i></span><strong>' + Math.round(w.kinds[k]) + '%</strong></li>'; }).join('');
    return '<div class="y-ws"><div><h3>Marks for each topic<span class="y-key"><i></i>Average<u></u>Lowest to highest</span></h3><ul class="y-tp">' + t + '</ul><h3>Kinds of question</h3><ul class="y-kd">' + kinds + '</ul></div>' +
      '<div><h3>Most often asked<span>papers it was in</span></h3><ol class="y-id">' + ideas + '</ol></div></div>';
  }
  function likely() {
    return '<div class="r-gp y-lk"><div><h2>Where the marks come from</h2><p>' + W[shown].papers + ' released ' + (DA ? 'papers' : 'Paper ' + shown + 's') + ', ' + W.from + ' to ' + W.to + '. Any topic can come up, and your paper will be different.</p></div>' +
      (DA ? '' : '<div class="r-ms x-sg x-sg2" role="group" aria-label="Paper">' + ['1P', '2P'].map(function (p) { return '<button data-ye="' + p + '" aria-pressed="' + (p === shown) + '"><span>Paper ' + p + '</span></button>'; }).join('') + '</div>') + '</div>' + weights();
  }

  /* ---- marks for each grade ---- */
  function grades() {
    var G = W.grades[DA ? '4SD0' : '4PH1'], of = DA ? 330 : 180, tg = S.target(), mine = DA ? tg + '-' + tg : String(tg);
    return '<div class="r-gp"><div><h2>Marks for each grade</h2><p>Out of ' + of + ', the average from ' + G.series[0] + ' to ' + G.series[G.series.length - 1] + ', without November 2021 to January 2023. The real marks change every time.</p></div></div><ul class="y-gr">' +
      G.grades.map(function (g, i) { var me = g === mine; return '<li' + (me ? ' class="y-me"' : '') + '><b>' + g + '</b><span>' + G.marks[i] + '</span>' + (me ? '<small>Your target</small>' : '') + '</li>'; }).reverse().join('') + '</ul>';
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-ye]'); if (!b) return;
    shown = b.dataset.ye; document.getElementById('y-likely').innerHTML = likely(); document.querySelector('[data-ye="' + shown + '"]').focus({ preventScroll: true });
  });
  function page() {
    if (DA) shown = '1P';
    return '<section class="r-main x-main x-solo y-pg">' + dates() + needs() + '<div id="y-likely">' + likely() + '</div>' + grades() + '</section>';
  }
  return { page: page };
})();
