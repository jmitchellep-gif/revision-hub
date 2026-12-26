/* Marks and grades, one part of About (dashboard.html#how; about.js draws the page round it; #how/grades opens at the grades): the marks and dates that decide what a student sees (John, 24 Dec).
   Every number comes from RULES in star-rules.js or from the dashboard, so the page can't disagree with what the site does. A suggested rule John hasn't
   agreed yet is left out: how far exam marks can take a key idea. */
window.HowItWorks = (function () {
  'use strict';
  var S = Stu, R = S.RULES, I = Art.icon, P = window.PlanRules && PlanRules.R;
  function from(n, pct) { return Math.ceil(n * pct / 100); }
  /** A test as one numbered box a question, the scores from `at` upwards filled in, and a middle shade from `mid` if there is one. */
  function boxes(n, at, mid) { var b = ''; for (var i = 1; i <= n; i++) b += '<i' + (i >= at ? ' class="on"' : i >= mid ? ' class="mid"' : '') + '>' + i + '</i>'; return '<div class="h-sc" style="--n:' + n + '" aria-hidden="true">' + b + '</div>'; }
  function word(n) { return ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'][n] || n; }
  function line(mark, score, what) { return '<p>' + mark + '<span><b>' + score + '</b>' + what + '</span></p>'; }
  /** The check: below the threshold it is taken again, from it quick checks open, and from `top` the key idea is strong. */
  function check(n, open, top, started, strong) {
    return boxes(n, top, open) + '<div class="h-ot" style="grid-template-columns:' + (open - 1) + 'fr ' + (top - open) + 'fr ' + (n - top + 1) + 'fr">' + line(started, '0 to ' + (open - 1), 'Take the check again') + line(started, open + ' to ' + (top - 1), 'Quick checks open') + line(strong, top + ' or ' + n, 'Strong') + '</div>';
  }
  function gap(d) { var x = d >= 365 ? [d / 365, 'year'] : d >= 30 ? [d / 30, 'month'] : d >= 7 ? [d / 7, 'week'] : [d, 'day'], n = Math.round(x[0]); return n + ' ' + x[1] + (n === 1 ? '' : 's'); }
  function list(title, l, ic) { return '<div class="h-ct"><h3>' + title + '</h3><ul>' + l.map(function (x) { return '<li>' + I(ic) + '<span>' + x + '</span></li>'; }).join('') + '</ul></div>'; }
  function body() {
    var started = Art.stage({ stage: 1 }), strong = Art.stage({ stage: 3 }), due = Art.stage({ stage: 3, fading: true }), g = R.graded;
    return '<div class="h-two">' +
      '<section class="h-card"><h2>Key ideas</h2>' +
        '<h3>Check<span>' + R.check + ' questions, in a simulation or a quiz</span></h3>' + check(R.check, from(R.check, R.open), from(R.check, R.strong), started, strong) +
        '<h3>Diagnostic test<span>optional, skip it at any time; an easy, a medium and a hard question on each key idea; all ' + R.diagnostic.each + ' right on a key idea makes it strong, first review after a week or more; any wrong and it stays as it was</span></h3>' +
        '<h3>Quick check<span>' + R.quick + ' questions, from the day after the check</span></h3><div class="h-qk"><div>' + boxes(R.quick, R.quick) + line(strong, 'All ' + R.quick, 'Makes it strong') + '</div><div>' + boxes(R.quick, from(R.quick, R.review)) + line(strong, from(R.quick, R.review) + ' or ' + R.quick, 'Passes a review') + '</div></div>' +
        '<h3>Reviews<span>the gap grows with each pass, or repeats after a miss</span></h3><ol class="h-gp">' + R.gaps.map(function (d) { return '<li>' + due + '<span>' + gap(d) + '</span></li>'; }).join('') + '</ol>' +
        '<p class="h-no">The ' + LK_SKILL_STARS.length + ' core skills follow the same rules. Confidence ratings, topic notes and flashcards don’t change a key idea.</p></section>' +
      '<section class="h-card" id="how-grades"><h2 tabindex="-1">Grades</h2>' +
        '<h3>Estimated grade</h3><p class="h-big"><b>' + g + '</b><span>marks or more in one exam, paper or test. It uses the average of Pearson’s past grade boundaries.</span></p>' +
        '<h3>Average exam grade</h3><div class="h-cts">' + list('Counts', ['School exams of ' + g + '+\u00a0marks', 'Timed papers and tests of ' + g + '+\u00a0marks'], 'tick') + list('Doesn’t count', ['Single exam questions', 'Untimed or paused papers', 'Papers with under half the marks answered', 'Quizzes and topic reviews'], 'cross') + '</div>' +
        '<h3>Target grade</h3><p>It sets how hard your questions start. It never changes your marks.</p>' +
        '<h3>Exam time</h3><p>' + R.paper.mins + ' minutes for ' + R.paper.marks + ' marks, plus ' + (S.extra() ? 'your ' + S.extra() + '%' : 'any') + ' extra time' + '</p>' +
        '<h3>Exam questions on Home</h3><p>A bar appears from ' + Dash.NEED + ' marks.</p>' +
        '<h3>Reasons for lost marks</h3><p>Knowledge: Home suggests learning that key idea. Application: Home suggests different exam questions on it, from the next day. Exam technique, three times in four weeks: Home suggests an Exam technique lesson. Your marks don’t change.</p>' + '</section>' +
      '<section class="h-card h-wide" id="how-plan">' +
        '<h2 tabindex="-1">Your plan</h2><div class="h-3"><div><h3>Key ideas covered</h3><p>A key idea counts as covered from ' + P.pass + '/10 on its check and ' + P.marks + ' marks of exam questions tried. Home shows the share of all exam marks that those ideas are worth.</p>' +
        '</div><div><h3>What comes next</h3><p>' + (PlanRules.groups() ? 'With a target grade of ' + P.lower + ' or below, new key ideas start with the ones that earn you the most marks. ' + P.pass + '/10 on the check is enough to move on, but these ones come back until you score ' + P.well + '/10. The ones that come up least in exams are suggested last. Every key idea stays open on the Map. Exam'
          : 'New key ideas start with the ' + (PlanRules.little() ? 'quarter' : 'half') + ' of each topic worth most exam marks' + (PlanRules.little() ? ', because you have under an hour and a half of physics a week. ' : '. ') + P.pass + '/10 on the check is enough to move on, and exam') + ' questions follow in a later session. After ' + word(P.low) + ' checks in a row below ' + P.pass + '/10, that idea waits ' + gap(P.park) + '. If you fill in Covered in school, new ideas come only from what you have covered.</p>' +
        '</div><div><h3>Time</h3><p>About a quarter goes on reviews, and there is a core skill about every ' + word(P.core / 60) + ' hours. In the last ' + word(P.last / 7) + ' weeks before your exam, ' + (PlanRules.groups() ? 'longer sessions start with a quick look back at your most important key ideas, then mixed exam questions. ' : 'most of it goes on mixed exam questions. ') + 'Before a school test, at least a quarter goes on exam questions.</p></div></div></section></div>';
  }
  /** Bring one part into view on a phone, where the two are one above the other. */
  function show(part) { var e = document.getElementById('how-' + part); if (!e) return; if (innerWidth <= 900 || part === 'plan') e.scrollIntoView(); e.querySelector('h2').focus({ preventScroll: true }); }
  return { body: body, show: show };
})();
