/* About (dashboard.html#about, from the top bar): the one guide to the website (John, 26 Dec). Its parts: #about, #about/rocket (story mode on), #about/why/<1 to 10>, #how (how.js) and #about/teachers.
   Draft wording for John to edit. The research and past-paper figures behind each reason are listed in docs/welcome-and-why.md.
   Every number about how the website works comes from RULES in star-rules.js, as in how.js. */
window.About = (function () {
  'use strict';
  var S = Stu, R = S.RULES, I = Art.icon;
  function from(n, pct) { return Math.ceil(n * pct / 100); }
  function src(url, words) { return '<a href="' + url + '" target="_blank" rel="noopener">' + words + '</a>'; }
  var DUNLOSKY = src('https://doi.org/10.1177/1529100612453266', 'Dunlosky and others, 2013'), ROEDIGER = src('https://doi.org/10.1111/j.1467-9280.2006.01693.x', 'Roediger and Karpicke, 2006'),
    REPORT = '<span>Our analysis of 50 past papers, 2019 to 2025</span>';

  /* ---- why it's built this way: the evidence, how Cosmos uses it, what you do, sources ---- */
  var SKILLS = '<table class="a-sk"><tbody>' + [
    ['Calculations', 'About 30% of the marks. Most lost marks are for units, rearranging and powers of ten.'],
    ['Data and graphs', 'Examiners often ask for axes labelled with units, and more careful plotting.'],
    ['Practical skills', 'About 1 mark in 7. Many students lose marks when they describe a method.'],
    ['Exam technique', '“Explain” questions are about a fifth of the marks, and lose the most.']
  ].map(function (r) { return '<tr><th scope="row">' + r[0] + '</th><td>' + r[1] + '</td></tr>'; }).join('') + '</tbody></table>';
  var WHY = [
    ['You will forget, and that’s normal', 'Memory fades quickly at first, then more slowly. Hermann Ebbinghaus measured this “forgetting curve” in 1885, and a 2015 study found it again.',
      'A strong key idea becomes due for review. Each time you pass, the next review is further away.', 'Treat a review as a reminder, not a failure.',
      [src('https://doi.org/10.1371/journal.pone.0120644', 'Murre and Dros, 2015')]],
    ['Little and often', 'A review of 184 research articles found that people remember more when practice is spread out than when it is done all at once.',
      'Home suggests only a few reviews a day, so they don’t pile up.', 'Do a short session on most days, not one long one at the weekend.',
      [src('https://doi.org/10.1037/0033-2909.132.3.354', 'Cepeda and others, 2006')]],
    ['Test yourself, don’t reread', 'A review of ten revision techniques rated testing yourself and spacing it out the highest. Rereading and highlighting were rated low.',
      'Only answering questions makes a key idea stronger. Reading notes never does.', 'Try to remember it first, then look it up.', [DUNLOSKY]],
    ['Feeling sure isn’t proof', 'In one study, students who reread a text felt more confident than students who tested themselves. A week later, they remembered less.',
      'Your confidence sits beside your quiz and exam question results, and never changes them.', 'Rate yourself honestly. Start where you feel sure but your marks are low.', [ROEDIGER]],
    ['Mix it up', 'In one study, students who practised mixed maths problems did worse during practice, but far better in a test a week later.',
      'Mixed checks, topic reviews and Make a test put different key ideas side by side, as the exam does.', 'Expect mixed questions to feel harder. That’s why they work.',
      [src('https://doi.org/10.1007/s11251-007-9015-8', 'Rohrer and Taylor, 2007')]],
    ['Four skills in every topic', 'Whatever the topic, you need the same four skills.' + SKILLS, 'Each skill is split into smaller parts, ' + LK_SKILL_STARS.length + ' in all, each with its own lessons and checks.',
      'You get the equation sheet in the exam, so practise choosing equations and rearranging them.', [REPORT]],
    ['Where the marks are', 'Every topic appears in every exam series, so none is safe to skip. Some questions keep coming back: half-life calculations were on 17 of 25 Paper 1Ps.',
      'Every released exam question is sorted by key idea, so you can practise any part of the course.', 'Practise exam questions on every topic, even your least favourite.', [REPORT, '<a href="#exams/yours">Where the marks come from</a>']],
    ['See it, then explain it', 'Simulations help you understand what you can’t see, such as particles and fields. You learn by changing things and working out why, not by watching.',
      'Every key idea has a simulation, with ' + R.check + ' questions at the end.', 'Predict what will happen before you change something.',
      [src('https://doi.org/10.1126/science.1161948', 'Wieman, Adams and Perkins, 2008')]],
    ['Write answers that score', 'Explanations are where students drop the most marks. Examiners want linked steps and precise physics words.',
      'After each exam question you see the real mark scheme, and the examiners’ comments where there are any.', 'Write one idea for each mark, and link them with “so” or “because”.', [REPORT]],
    ['You mark your own answers', 'In one study of science classes, students learned to mark with clear guidelines. Those who marked their own test did much better when they took it again. Marking someone else’s didn’t help.',
      'You mark your written answers yourself, on purpose. It teaches you how mark schemes work, so you know what to say in the exam.', 'Only give yourself a mark if the words are really there.',
      [src('https://doi.org/10.1207/s15326977ea1101_1', 'Sadler and Good, 2006')]]
  ];
  function why(n) {
    return '<div class="r-two a-why"><nav class="r-ts" aria-label="Reasons">' + WHY.map(function (w, i) { return '<a href="#about/why/' + (i + 1) + '"' + (i + 1 === n ? ' aria-current="true"' : '') + '>' + w[0] + '</a>'; }).join('') + '</nav><div class="a-rs">' +
      WHY.map(function (w, i) {
        return '<section class="h-card a-r' + (i + 1 === n ? ' on' : '') + '"><h2 tabindex="-1">' + w[0] + '</h2><dl>' + [['The evidence', w[1]], ['How Cosmos uses it', w[2]], ['What you do', w[3]]].map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + x[1] + '</dd></div>'; }).join('') + '</dl><p class="a-src">' + w[4].join(' · ') + '</p></section>';
      }).join('') + '</div></div>';
  }

  /* ---- using Cosmos ---- */
  /** Does the Sheet keep how much they work? (John, 31 Dec) Not with a script too old for it. */
  function timed() { return !!window.COSMOS_HUB && !!(COSMOS_HUB.json('meta', { student: {} }).student || {}).use; }
  /** Written exam answers are kept (John, 26 Dec) once the school's Google script can keep them; until then a signed-in student isn't told they are. */
  function keeps() { var h = window.COSMOS_HUB; return !h || h.read().student.answers === true; }
  function using() {
    var steps = [
      ['Learn', 'Topic notes, flashcards, a short lesson and a simulation.'],
      ['Check', R.check + ' questions. Get ' + from(R.check, R.strong) + ' right to make it strong.'],
      ['Exam questions', 'From real past papers. You mark your written answers.'],
      ['Review', R.quick + ' questions, after a day, then after longer gaps.']];
    var go = COSMOS_PLACES.map(function (p) { var t = p.go ? 'a' : 'button'; return '<li><' + t + (p.go ? ' href="' + p.go + '"' : ' data-act="' + p.act + '"') + '><b>' + p.name + '</b><span>' + p.what + '</span>' + I('go') + '</' + t + '></li>'; });
    return '<div class="h-two a-two"><section class="h-card"><h2>How it fits together</h2><p>Your course is ' + LK_STARS.length + ' key ideas and ' + LK_SKILL_STARS.length + ' core skills. Answering questions on one makes it stronger.</p>' +
      '<ol class="a-st">' + steps.map(function (s) { return '<li><b>' + s[0] + '</b><span>' + s[1] + '</span></li>'; }).join('') + '</ol><h3>What your teacher can see</h3><p>Your marks, confidence, target grade, school exams, latest work, any feedback you send, and the reasons you lost marks, including the ones you choose. They can open your website, but it doesn’t show your individual answers.</p>' + (timed() ? '<p>The website also records how long you work, the days you visit and which activities you do. Your teachers can see this.</p>' : '') + '<p class="a-kp">The options you choose' + (keeps() ? ', numbers you type and exam answers you write' : ' and numbers you type') + ' are saved in the school’s Google Sheet. Staff who can open it can read them.' + (keeps() ? ' Written answers are kept so you can compare them when you try again.' : '') + '</p></section>' +
      '<section class="h-card"><h2>Where everything is</h2><ul class="a-go">' + go.join('') + '</ul></section></div>';
  }

  /* ---- for teachers: what the teacher website shows, stated as facts (docs/teacher-view.md) ---- */
  function teachers() {
    function dl(l) { return '<dl class="a-dl">' + l.map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + x[1] + '</dd></div>'; }).join('') + '</dl>'; }
    return '<div class="h-two a-two"><section class="h-card"><h2>What you can see</h2>' + dl([
      ['A class', 'Every student’s marks in each topic and core skill, beside their target grade and average exam grade. Sort by any column.'],
      ['A student', 'Confidence, quizzes and exam questions for each topic, school exams, and their latest work.'],
      ['Their website', 'Open it from the student’s page to see what they see.'],
      ['Self-marked answers', 'They don’t change a topic’s percentage or colour. They do count in the exam questions bar, lost marks and average exam grade.']]) +
      (window.COSMOS_HUB ? '' : '<a class="line a-tv" href="../../hub/demo.html">See it with made-up classes' + I('go') + '</a>') + '</section>' +
      '<section class="h-card"><h2>Ways to use it</h2>' + dl([
      ['Before a lesson', 'Sort the class by a topic to see who has gaps. Open its class average to see where marks are lost, and why.'],
      ['In a lesson', 'Show a simulation on the board. Every one is in Resources.'],
      ['After a school exam', 'See the grade beside the student’s work on the website.'],
      ['At a parents’ evening', 'One page for each student, with confidence next to results.']]) +
      '<h3>Students choose their own work</h3><p>Teachers don’t set work here. Students also mark their own written answers, to learn how mark schemes work.</p></section></div>';
  }

  /* ---- your rocket, with story mode on: the same list as rocket.html (LK_PARTS). The story pages open About with story=on in the address,
     because the dashboard itself is always drawn with the story off; a signed-in student's own setting is COSMOS_HUB.storyOn() ---- */
  var HUB = window.COSMOS_HUB, FROM = !HUB && /[?&]story=on\b/.test(location.search);
  function story() { return !!window.LK_PARTS && (HUB ? HUB.storyOn() : FROM); }
  function rocket() {
    return '<div class="h-two a-two a-rk">' + ['First steps', 'Revision'].map(function (g, i) {
      return '<section class="h-card"><h2>' + g + '</h2><ul class="a-go">' + LK_PARTS.filter(function (p) { return p.group === g; }).map(function (p) { return '<li><a' + (p.key === 'profile' ? ' data-story-home href="../lightkeeper/home-7.html#profile"' : ' href="' + p.go + '"') + '><b>' + p.task + '</b><span>' + QText.esc(p.d) + '</span>' + I('go') + '</a></li>'; }).join('') + '</ul>' +
        (i ? '<h3>Launch</h3><p>Each task builds one part, the first time you do it. Launch needs all ' + LK_PARTS.length + ' parts. Each lit star adds fuel: stars 1 to 9 fill the booster, then 10 to 15 the ship. The more fuel, the further it gets: 12 stars reach orbit, and all 15 escape Earth.</p>' : '') + '</section>';
    }).join('') + '</div>';
  }

  /* the profile is on the story's own Home, which sends a demo student back here while the setting says off */
  document.addEventListener('click', function (e) { if (FROM && e.target.closest('[data-story-home]')) try { localStorage.setItem('lk-game', 'on'); } catch (x) {} });

  /** at: ['about', part, n] or ['how', ...], from the address. */
  function page(at) {
    var part = at[0] === 'how' ? 'how' : /^(why|teachers)$/.test(at[1]) || at[1] === 'rocket' && story() ? at[1] : 'using', n = WHY[at[2] - 1] ? +at[2] : 1;
    var tabs = [['using', '#about', 'Using Cosmos']].concat(story() ? [['rocket', '#about/rocket', 'Your rocket']] : [], [['why', '#about/why', 'Why it’s built this way'], ['how', '#how', 'Marks and grades'], ['teachers', '#about/teachers', 'For teachers']]);
    return '<main class="dsh h-pg" id="main"><div class="r-top"><div class="r-tt">' + (FROM ? '<a class="r-back" data-story-home href="' + Dash.storyHome() + '">' + I('back') + 'Home</a>' : '<a class="r-back" href="#home">' + I('back') + 'Home</a>') + '<h1 tabindex="-1">About</h1></div><nav class="r-ms a-ms" aria-label="About">' +
      tabs.map(function (t) { return '<a href="' + t[1] + '"' + (t[0] === part ? ' aria-current="page"' : '') + '><span>' + t[2] + '</span></a>'; }).join('') + '</nav></div>' +
      { using: using, rocket: rocket, why: function () { return why(n); }, how: HowItWorks.body, teachers: teachers }[part]() + '</main>';
  }
  /** A reason chosen from the list: its heading takes the focus, as the list is drawn afresh. */
  function show(at) { if (at[0] === 'how') { if (at[1]) HowItWorks.show(at[1]); return; } var h = at[2] && document.querySelector('.a-r.on h2'); if (!h) return; if (innerWidth <= 900) h.closest('.a-r').scrollIntoView(); h.focus({ preventScroll: true }); }
  return { page: page, show: show };
})();
