/* How it works (dashboard.html#how, from the student menu; #how/grades opens at the grades): the marks and dates that decide what a student sees (John, 24 Dec).
   Every number comes from RULES in star-rules.js or from the dashboard, so the page can't disagree with what the site does. Suggested rules John hasn't
   agreed yet are left out: all right on a quick check moving a key idea up, and how far the diagnostic test and exam marks can take one. */
window.HowItWorks = (function () {
  'use strict';
  var S = Stu, R = S.RULES, I = Art.icon;
  function from(n, pct) { return Math.ceil(n * pct / 100); }
  /** A test as one numbered box a question, split at the score that changes what happens. */
  function scores(n, at, below, above, mark) {
    var b = ''; for (var i = 1; i <= n; i++) b += '<i' + (i >= at ? ' class="on"' : '') + '>' + i + '</i>';
    return '<div class="h-sc" style="--n:' + n + ';--a:' + (at - 1) + '" aria-hidden="true">' + b + '</div><div class="h-ot" style="--n:' + n + ';--a:' + (at - 1) + '"><p>' + mark[0] + '<span><b>0 to ' + (at - 1) + '</b>' + below + '</span></p><p>' + mark[1] + '<span><b>' + at + (at < n - 1 ? ' to ' : ' or ') + n + '</b>' + above + '</span></p></div>';
  }
  function gap(d) { var x = d >= 365 ? [d / 365, 'year'] : d >= 30 ? [d / 30, 'month'] : d >= 7 ? [d / 7, 'week'] : [d, 'day'], n = Math.round(x[0]); return n + ' ' + x[1] + (n === 1 ? '' : 's'); }
  function list(title, l, ic) { return '<div class="h-ct"><h3>' + title + '</h3><ul>' + l.map(function (x) { return '<li>' + I(ic) + '<span>' + x + '</span></li>'; }).join('') + '</ul></div>'; }
  function page() {
    var started = Art.stage({ stage: 1 }), strong = Art.stage({ stage: 3 }), due = Art.stage({ stage: 3, fading: true }), g = R.graded;
    return '<main class="dsh h-pg" id="main"><div class="r-top"><div class="r-tt"><a class="r-back" href="#home">' + I('back') + 'Home</a><h1 tabindex="-1">How it works</h1></div></div><div class="h-two">' +
      '<section class="h-card"><h2>Key ideas</h2>' +
        '<h3>Check<span>' + R.check + ' questions, in a simulation or a quiz</span></h3>' + scores(R.check, from(R.check, R.strong), 'Started', 'Strong', [started, strong]) +
        '<h3>Due for review<span>the gap grows with every review passed</span></h3><ol class="h-gp">' + R.gaps.map(function (d) { return '<li>' + due + '<span>' + gap(d) + '</span></li>'; }).join('') + '</ol>' +
        '<h3>Quick check<span>' + R.quick + ' questions, to pass a review</span></h3>' + scores(R.quick, from(R.quick, R.review), 'Still due, then the same gap again', 'Strong until next time', [due, strong]) +
        '<p class="h-no">Confidence ratings, topic notes and flashcards don’t change a key idea.</p></section>' +
      '<section class="h-card" id="how-grades"><h2 tabindex="-1">Grades</h2>' +
        '<h3>Estimated grade</h3><p class="h-big"><b>' + g + '</b><span>marks or more in one exam, paper or test. It uses the average of Pearson’s past grade boundaries.</span></p>' +
        '<h3>Average exam grade</h3><div class="h-cts">' + list('Counts', ['School exams of ' + g + '+\u00a0marks', 'Timed papers and tests of ' + g + '+\u00a0marks'], 'tick') + list('Doesn’t count', ['Single exam questions', 'Untimed or paused papers', 'Quizzes and topic reviews'], 'cross') + '</div>' +
        '<h3>Target grade</h3><p>It sets how hard your questions start. It never changes your marks.</p>' +
        '<h3>Exam time</h3><p>1 minute a mark' + (S.extra() ? ', plus your ' + S.extra() + '% extra time' : ', plus any extra time you have') + '</p>' +
        '<h3>Exam questions on Home</h3><p>A bar appears from ' + Dash.NEED + ' marks.</p></section></div></main>';
  }
  /** Bring one part into view on a phone, where the two are one above the other. */
  function show(part) { var e = document.getElementById('how-' + part); if (!e) return; if (innerWidth <= 900) e.scrollIntoView(); e.querySelector('h2').focus({ preventScroll: true }); }
  return { page: page, show: show };
})();
