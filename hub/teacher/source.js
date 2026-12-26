/* Where the teacher pages (mockups/teacher/class.js) get everything on the hub: the school's Google account, through the functions named api_ in Code.js.
   Takes the place of class-demo.js. Google sends every class with all eight topics worked out, so ticking a topic as taught shows at once and is saved behind it.
   An id is a code for the student, never their address. */
var TeacherSource = (function () {
  'use strict';
  document.documentElement.className = 'dash'; document.body.className = 'p-home';      // Google may drop them from the tags
  var ALL = null, ONE = {}, FB = null, DONE = false, GROUPS = [], WAIT = 0, $ = function (q) { return document.querySelector(q); };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function wait(n) { WAIT += n; document.documentElement.classList.toggle('t-wait', WAIT > 0); }
  function call(name, args, ok, bad) {
    wait(1);
    google.script.run.withSuccessHandler(function (r) { wait(-1); ok(r); }).withFailureHandler(function (e) { wait(-1); bad(String(e && e.message || e)); })[name].apply(null, args);
  }
  /** The page stays as it is when Google can't be reached: one line says so. */
  function trouble(text, again) {
    var n = $('.t-bad'); if (n) n.remove(); if (!text) return;
    n = document.createElement('div'); n.className = 't-bad'; n.setAttribute('role', 'alert'); n.innerHTML = '<span>' + esc(text) + '</span><button>Try again</button>'; document.body.appendChild(n);
    n.querySelector('button').onclick = function () { n.remove(); again(); };
  }
  function message(text, again) { $('#page').innerHTML = '<div class="t-msg"><p>' + esc(text) + '</p>' + (again ? '<button>Try again</button>' : '') + '</div>'; if (again) $('.t-msg button').onclick = again; }

  // where they were, for a page opened again or "Back to the teacher view"
  var KEY = 'hub-teacher-place';
  try { if (!location.hash && sessionStorage.getItem(KEY)) history.replaceState(null, '', sessionStorage.getItem(KEY)); } catch (e) {}
  function note() { try { sessionStorage.setItem(KEY, location.hash); } catch (e) {} }
  addEventListener('hashchange', function () { trouble(''); note(); save(); });

  /** Only the topics taught. */
  function some(s, taught) { var o = Object.assign({}, s, { cols: {} }); Object.keys(s.cols).forEach(function (k) { if (k.charAt(0) !== 't' || taught.indexOf(+k.slice(1)) >= 0) o.cols[k] = s.cols[k]; }); return o; }
  function view() { return { now: ALL.now, classes: ALL.classes.map(function (c) { return Object.assign(some(c, c.taught), { taught: c.taught.slice(), students: c.students.map(function (s) { return some(s, c.taught); }) }); }) }; }
  function mine(s) { return ALL.classes.filter(function (c) { return c.id === s.cls; })[0]; }
  function classes(fn) {
    call('api_classes', [], function (d) {
      ALL = d; if (!d.classes.length) return message('No students yet.');
      fn(view()); note();
    }, function (e) { message(e, function () { message('Reading the classes…'); classes(fn); }); });
  }
  function student(id, fn) {
    if (ONE[id]) return fn(some(ONE[id], mine(ONE[id]).taught));
    if (!ALL.classes.some(function (c) { return c.students.some(function (s) { return s.id === id; }); })) return fn(null);
    var at = location.hash;
    call('api_studentPage', [id], function (s) { if (s && mine(s)) ONE[id] = s; if (location.hash === at) fn(s && mine(s) ? some(s, mine(s).taught) : null); }, function (e) { if (location.hash === at) trouble(e, function () { student(id, fn); }); });
  }

  // Ticks are saved behind the page, one class at a time, and kept until they are: {class: {topic: true or false}}
  var ticks = {}, saving = false;
  function save() {
    var id = Object.keys(ticks)[0]; if (saving || id === undefined) return; var change = ticks[id]; delete ticks[id]; saving = true;
    call('api_taught', [id, change], function () { saving = false; if (!Object.keys(ticks).length) trouble(''); save(); }, function (e) {
      saving = false;
      if (/not in the Students tab|at least one topic/.test(e)) { trouble('Topics taught not saved for ' + id + ': ' + e, function () { location.reload(); }); return save(); }      // trying again can't help
      ticks[id] = Object.assign(change, ticks[id]); trouble('Topics taught not saved: ' + e, save);
    });
  }
  addEventListener('online', save);
  function taught(id, list, fn) {
    var c = ALL.classes.filter(function (c) { return c.id === id; })[0], t = [1, 2, 3, 4, 5, 6, 7, 8].filter(function (t) { return (c.taught.indexOf(t) >= 0) !== (list.indexOf(t) >= 0); });
    ticks[id] = ticks[id] || {}; t.forEach(function (x) { ticks[id][x] = list.indexOf(x) >= 0; });
    c.taught = list.slice(); save(); fn(view());
  }
  addEventListener('beforeunload', function (e) { if (saving || Object.keys(ticks).length) e.preventDefault(); });

  /* ---- Feedback: what students sent, one block for each question or page, most reported first ---- */
  var M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], D = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], SHORT = ['forces', 'electricity', 'waves', 'energy', 'matter', 'magnetism', 'radioactivity', 'astrophysics'];
  function when(t, named) { var x = new Date(t + 8 * 3600000); return named ? D[x.getUTCDay()] + ' ' + x.getUTCDate() + ' ' + M[x.getUTCMonth()] : M[x.getUTCMonth()] + ' ' + x.getUTCFullYear(); }
  function count(n, w) { return n + ' ' + w + (n === 1 ? '' : 's'); }
  /** The question on the review page, or the page itself. Only ever an address on the Cosmos website. */
  function place(r) {
    var id = r.item.split('#')[0];
    if (r.about === 'question' && r.star && /^S\d+-[\w-]+$/.test(id)) return new URL('../mockups/lightkeeper/questions/index.html?topic=' + SHORT[r.star.t - 1] + (ALL.url ? '&back=' + encodeURIComponent(ALL.url) : '') + '#' + r.star.id + '/one/' + id + '/' + (+r.item.split('#')[1] || 0), ALL.site).href;
    return r.about !== 'general' && /^\/[\w-][\w\-.\/#]*$/.test(r.page) && !/#run$/.test(r.page) ? new URL(ALL.site).origin + r.page : '';
  }
  function said(x) {
    var v = x.item.split('#')[1];
    return '<li>' + (x.why ? '<b>' + esc(x.why) + '</b>' : '') + (x.text ? '<p>' + esc(x.text) + '</p>' : '') + '<small>' + [x.named ? esc(x.who) : 'No name', when(x.t, x.named), x.about === 'question' && /^\d+$/.test(v) ? 'version ' + (Number(v) + 1) + ' of its numbers' : v && !/^n\d+$/.test(v) ? esc(v) : '', x.screen ? (x.named ? 'screen ' : '') + esc(x.screen) : ''].filter(String).join(' · ') + '</small></li>';
  }
  function feedback(page) {
    document.title = 'Cosmos · Feedback';
    if (!FB) { message('Reading the feedback…'); return call('api_feedback', [], function (l) { FB = l; if (location.hash === '#feedback') feedback(page); }, function (e) { if (location.hash === '#feedback') message(e, function () { feedback(page); }); }); }
    var by = {}, l = [], now = FB.filter(function (r) { return r.done === DONE; }), y = $('.f-all') ? $('.f-all').scrollTop : 0;
    now.forEach(function (r) { var k = r.about === 'general' ? 'general' : r.about + ' ' + (r.item.split('#')[0] || r.page); if (!by[k]) l.push(by[k] = { r: r, all: [], i: l.length }); by[k].all.push(r); });
    l.sort(function (a, b) { return b.all.length - a.all.length || a.i - b.i; }); GROUPS = l;
    page.innerHTML = '<div class="f-top"><h1 tabindex="-1">Feedback<small>' + count(now.length, 'comment') + (DONE ? ' done' : '') + '</small></h1>' + (DONE || FB.some(function (r) { return r.done; }) ? '<button data-fbdone aria-pressed="' + DONE + '">Show done</button>' : '') + '</div><div class="f-all">' + (l.map(function (g, i) {
      var r = g.r, url = place(r), id = r.item.split('#')[0], title = r.about === 'general' ? 'General' : r.about === 'question' ? (r.star ? r.star.n + ', question ' + id.replace(/^.*?-0*/, '') : r.name || 'Question') : r.name;
      return '<section class="f-one"><div class="f-hd"><h2>' + esc(title).replace(/ = /g, '\u00a0=\u00a0') + '</h2>' + (url ? '<a href="' + esc(url) + '" ' + (r.about === 'question' && ALL.url ? 'target="_top"' : 'target="_blank" rel="noopener"') + '>Open the ' + (r.about === 'question' ? 'question' : 'page') + '</a>' : '') + '<button data-fb="' + i + '">' + (DONE ? 'Not done' : 'Done') + '</button></div><ul>' + g.all.map(said).join('') + '</ul></section>';
    }).join('') || '<div class="t-msg"><p>' + (DONE ? 'Nothing marked as done.' : 'No feedback to look at.') + '</p></div>') + '</div>';
    $('.f-all').scrollTop = y;
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-fbdone')) { DONE = !DONE; feedback($('#page')); ($('[data-fbdone]') || $('.f-top h1')).focus(); return; }
    if (!b.dataset.fb) return;
    var i = +b.dataset.fb, set = !DONE, l = GROUPS[i].all;
    b.disabled = true; trouble('');
    call('api_feedbackDone', [l.map(function (r) { return r.id; }), set], function () {
      l.forEach(function (r) { r.done = set; }); if (location.hash !== '#feedback') return;
      feedback($('#page')); var n = document.querySelectorAll('[data-fb]'); (n[Math.min(i, n.length - 1)] || $('.f-top h1')).focus({ preventScroll: true });
    }, function (x) { b.disabled = false; trouble(x, function () { b.click(); }); });
  });

  return {
    classes: classes, student: student, taught: taught, pages: { feedback: feedback },
    /** Extra buttons for the top bar. s = the student whose page is open. */
    extra: function (s) { return (s && ALL.url ? '<a class="who" target="_top" href="' + esc(ALL.url + (ALL.url.indexOf('?') < 0 ? '?' : '&') + 'student=' + encodeURIComponent(s.id)) + '">Open their website</a>' : '') + (s ? '' : '<a class="who" href="#feedback"' + (location.hash === '#feedback' ? ' aria-current="page"' : '') + '>Feedback</a><a class="who" target="_blank" rel="noopener" href="' + esc(new URL('../mockups/student/dashboard.html#about/teachers', ALL.site).href) + '">About</a>'); }
  };
})();
