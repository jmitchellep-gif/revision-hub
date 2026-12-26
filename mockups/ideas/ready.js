/* Mock-up of idea 12, "Getting ready for an exam" (John, 26 Dec 2026): Home on five days before and after Paper 1P, each emptier than the last.
   Dates: Pearson's final summer 2027 timetable, as in ../student/state.js. What to bring and what is given: ../student/your-exam.js. Leo is made up. */
(function () {
  'use strict';
  var HOME = '../student/dashboard.html?as=leo', ALL = '<a class="r-all" href="' + HOME + '" target="_blank" rel="noopener">Show the whole site</a>';
  function bar(show) { return '<header class="bar">' + Mock.bar(show, show.length ? 'Home' : '', 'Leo') + '</header>'; }
  var DAYS = [
    { id: 'now', name: 'Now', when: 'Months to go', html: function () { return '<iframe src="' + HOME + '" title="Home as it is now"></iframe>'; } },
    { id: 'week', name: 'A week before', when: 'Tue 18 May', html: function () {
      return bar(['Home', 'Exams', 'Resources']) + '<main class="r-in"><section class="r-box"><h1>Physics Paper 1P in 7 days</h1><div class="r-steps">' +
        '<div class="d-first"><p class="r-t">Review · 5 min</p><h2>Falling objects and terminal velocity</h2><a class="gold" href="' + HOME + '#home">Start session</a></div>' +
        '<div class="r-st"><small>20 min</small><b>Exam questions</b><span>20 marks, mixed topics</span></div><div class="r-st"><small>5 min</small><b>Review confidence</b><span>Optional</span></div></div></section>' +
        '<section class="r-ideas"><h2>Least confident</h2><ul><li><a href="' + HOME + '#star/S32">Conduction, convection and radiation<small>Energy</small></a></li><li><a href="' + HOME + '#star/S41">Gas molecules and pressure<small>Matter</small></a></li><li><a href="' + HOME + '#star/S55">Activity and half-life<small>Radioactivity</small></a></li></ul></section></main>' + ALL; } },
    { id: 'eve', name: 'The evening before', when: 'Mon 24 May', html: function () {
      return bar([]) + '<main class="r-in"><div><h1>Physics Paper 1P is tomorrow</h1><p class="r-when">Morning · 2 hours · 110 marks</p></div>' +
        '<section><h2>One last look</h2><ul><li><a href="words.html#convection">How a convection current forms<small>2 min</small></a></li><li><a href="words.html#gas">How a gas exerts a pressure<small>2 min</small></a></li></ul></section>' +
        '<p class="r-bring"><b>In your bag</b>Black pen, HB pencil, ruler, protractor, and a calculator that can’t store text or formulae</p></main>' + ALL; } },
    { id: 'morn', name: 'The morning', when: 'Tue 25 May', html: function () {
      return bar([]) + '<main class="r-in"><div><h1>Physics Paper 1P</h1><p class="r-when">This morning · 2 hours · 110 marks</p></div>' +
        '<p class="r-bring"><b>With you</b>Black pen, HB pencil, ruler, protractor, and a calculator that can’t store text or formulae</p><p class="r-bring"><b>Given to you</b>Equation booklet, and g = 10\u00a0m/s²</p></main>' + ALL; } },
    { id: 'after', name: 'Afterwards', when: 'Tue 25 May', html: function () {
      return bar(Mock.ALL) + '<main class="r-in"><section class="r-box"><h1>Paper 1P is done</h1><p class="r-when">Paper 2P is on Fri 18 June, in 24 days. It can include the 17 Physics\u2011only ideas, which Paper 1P never does.</p><p class="r-nx">Before then: Biology 2B on Thu 10 June, Chemistry 2C on Tue 15 June</p><a class="gold" href="' + HOME + '#plan">Plan for Paper 2P</a></section></main>'; } }
  ];
  var at = Math.max(0, DAYS.map(function (d) { return d.id; }).indexOf(location.hash.slice(1)));
  function draw() {
    document.getElementById('seg').innerHTML = DAYS.map(function (d, i) { return '<button data-i="' + i + '" aria-pressed="' + (i === at) + '">' + d.name + '<small>' + d.when + '</small></button>'; }).join('');
    var s = document.getElementById('stage'); s.className = 'r-stage r-' + DAYS[at].id; s.innerHTML = DAYS[at].html(); s.scrollTop = 0;
    var m = document.querySelector('.r-mock'), b = m.querySelector('[aria-pressed=true]'); m.scrollLeft = b.offsetLeft - (m.clientWidth - b.offsetWidth) / 2;     // on a phone the days don't all fit
  }
  function go(i) { if (i < 0 || i >= DAYS.length) return; at = i; history.replaceState(null, '', '#' + DAYS[i].id); draw(); document.querySelector('[data-i="' + i + '"]').focus({ preventScroll: true }); }
  document.getElementById('seg').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) go(+b.dataset.i); });
  document.getElementById('seg').addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') go(at + 1); if (e.key === 'ArrowLeft') go(at - 1); });
  draw();
})();
