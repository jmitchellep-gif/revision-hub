/* Where the teacher pages (mockups/teacher/class.js) get everything on the hub: the school's Google account, through the functions named api_ in Code.js.
   Takes the place of class-demo.js. Google sends every class with all eight topics worked out, so ticking a topic as taught shows at once and is saved behind it.
   An id is a code for the student, never their address. */
var TeacherSource = (function () {
  'use strict';
  document.documentElement.className = 'dash'; document.body.className = 'p-home';      // Google may drop them from the tags
  var HAVE = window.COSMOS_CLASSES || null;      // doGet in Code.js can put the classes here, so that the page opens with them
  var ALL = null, ONE = {}, ASKED = {}, TICKED = {}, FB = null, DONE = false, GROUPS = [], WAIT = 0, DRAW = null, OPEN = '', $ = function (q) { return document.querySelector(q); };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function wait(n) { WAIT += n; document.documentElement.classList.toggle('t-wait', WAIT > 0); }
  function call(name, args, ok, bad, quietly) {
    var n = quietly ? 0 : 1; wait(n);
    google.script.run.withSuccessHandler(function (r) { wait(-n); ok(r); }).withFailureHandler(function (e) { wait(-n); bad(String(e && e.message || e)); })[name].apply(null, args);
  }
  /** Google sends the classes and a student as text, which is quicker and keeps the empty values. */
  function read(r) { return typeof r === 'string' ? JSON.parse(r) : r; }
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
  function note() { if (!/^#site\//.test(location.hash)) try { sessionStorage.setItem(KEY, location.hash); } catch (e) {} }
  addEventListener('hashchange', function () { trouble(''); if (OPEN && location.hash !== '#site/' + encodeURIComponent(OPEN)) closeSite(); note(); save(); });

  /* Cosmos updated since this tab was opened: one line and a Reload button, never by itself. Asked when they come back to the tab, once a minute at most. The student page has the same (Index.html). */
  var LOOKED = 0;
  function look() {
    if (document.hidden || !ALL || !ALL.url || !window.COSMOS_VERSION || $('.t-new') || Date.now() - LOOKED < 60000) return; LOOKED = Date.now();
    fetch(new URL('version.json', window.COSMOS_SITE || ALL.site), { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (v) {
      if (!(v.hub > COSMOS_VERSION) || $('.t-new')) return;
      var n = document.createElement('div'); n.className = 't-new'; n.setAttribute('role', 'status'); n.innerHTML = '<span>Cosmos has been updated</span><a target="_top" href="' + esc(ALL.url) + '">Reload</a>'; document.body.insertBefore(n, document.body.firstChild);
      n.querySelector('a').onclick = function (e) {
        var a = this, said = n.querySelector('span'), until = Date.now() + 4000, busy = function () { return saving || Object.keys(ticks).length; }; if (!busy()) return;
        e.preventDefault(); if (said.textContent === 'Saving…') return; said.textContent = 'Saving…'; save();
        (function on() { if (!busy()) return a.click(); if (Date.now() < until) return setTimeout(on, 200); said.textContent = 'Cosmos has been updated. Topics taught aren\'t saved yet.'; })();
      };
    }).catch(function () {});
  }
  document.addEventListener('visibilitychange', look); addEventListener('focus', look);

  /** Only the topics taught. */
  function some(s, taught) { var o = Object.assign({}, s, { cols: {} }); Object.keys(s.cols).forEach(function (k) { if (k.charAt(0) !== 't' || taught.indexOf(+k.slice(1)) >= 0) o.cols[k] = s.cols[k]; }); return o; }
  function view() { return { now: ALL.now, classes: ALL.classes.map(function (c) { return Object.assign(some(c, c.taught), { taught: c.taught.slice(), students: c.students.map(function (s) { return some(s, c.taught); }) }); }) }; }
  function mine(s) { return ALL.classes.filter(function (c) { return c.id === s.cls; })[0]; }
  /** The classes, from the copy Google keeps ready, then again behind the page in case there is newer work than that copy (made: when it was worked out; the answer is 'same' if not): fn(classes, true) if there is. */
  function classes(fn) {
    if (HAVE) { var d = read(HAVE); HAVE = null; return first(d, fn); }
    call('api_classes', [], function (r) { first(read(r), fn); }, function (e) { message(e, function () { message('Reading the classes…'); classes(fn); }); });
  }
  function first(d, fn) {
    DRAW = fn; ALL = d; var none = !d.classes.length; if (none) message('No students yet.'); else { fn(view()); note(); }
    var asked = Date.now();
    call('api_classes', [d.made || true], function (r) {
      if (r === 'same') return; d = read(r); if (!d || !d.classes || !d.classes.length) return;
      // a topic ticked here since, or not saved yet, stays as the teacher left it
      d.classes.forEach(function (c) { var t = TICKED[c.id] || {}; Object.keys(t).forEach(function (n) { var i = c.taught.indexOf(+n); if (t[n].saved && t[n].saved < asked) return; if (t[n].on && i < 0) c.taught.push(+n); if (!t[n].on && i >= 0) c.taught.splice(i, 1); }); c.taught.sort(); });
      ALL = d; ONE = {}; fn(view(), !none); if (none) note();
    }, function () {}, true);      // the page already shows a copy, so a failure here changes nothing
  }
  function student(id, fn) {
    if (ONE[id]) return fn(some(ONE[id], mine(ONE[id]).taught));
    if (!ALL.classes.some(function (c) { return c.students.some(function (s) { return s.id === id; }); })) return fn(null);
    var at = location.hash; wait(1);
    ask(id, function (s, e) { wait(-1); if (location.hash !== at) return; if (e) trouble(e, function () { student(id, fn); }); else fn(s && mine(s) ? some(s, mine(s).taught) : null); });
  }
  /** One question to Google for each student at a time, however many are waiting for the answer. */
  function ask(id, fn) {
    if (ASKED[id]) return ASKED[id].push(fn); var l = ASKED[id] = [fn], from = ALL;
    function done(s, e) { delete ASKED[id]; if (s && mine(s) && from === ALL) ONE[id] = s; l.forEach(function (f) { f(s, e); }); }
    call('api_studentPage', [id], function (r) { done(read(r)); }, function (e) { done(null, e); }, true);
  }
  // resting on a student starts reading their page, so that it is there when they are clicked
  var rest = 0;
  document.addEventListener('pointerover', function (e) {
    clearTimeout(rest); var a = e.target.closest && e.target.closest('.t-nme,[data-who]'), id = a && (a.dataset.who || decodeURIComponent(a.hash.split('/')[1] || ''));
    if (id && !ONE[id] && !Object.keys(ASKED).length) rest = setTimeout(function () { ask(id, function () {}); }, 120);
  });

  // Ticks are saved behind the page, one class at a time, and kept until they are: {class: {topic: true or false}}
  var ticks = {}, saving = false;
  function save() {
    var id = Object.keys(ticks)[0]; if (saving || id === undefined) return; var change = ticks[id]; delete ticks[id]; saving = true; Object.keys(change).forEach(function (t) { delete TICKED[id][t].saved; });
    call('api_taught', [id, change], function () { saving = false; Object.keys(change).forEach(function (t) { TICKED[id][t].saved = Date.now(); }); if (!Object.keys(ticks).length) trouble(''); save(); }, function (e) {
      saving = false;
      if (/not in the Students tab|at least one topic/.test(e)) { trouble('Topics taught not saved for ' + id + ': ' + e, function () { location.reload(); }); return save(); }      // trying again can't help
      ticks[id] = Object.assign(change, ticks[id]); trouble('Topics taught not saved: ' + e, save);
    });
  }
  addEventListener('online', save);
  function taught(id, list, fn) {
    var c = ALL.classes.filter(function (c) { return c.id === id; })[0], t = [1, 2, 3, 4, 5, 6, 7, 8].filter(function (t) { return (c.taught.indexOf(t) >= 0) !== (list.indexOf(t) >= 0); });
    ticks[id] = ticks[id] || {}; TICKED[id] = TICKED[id] || {}; t.forEach(function (x) { ticks[id][x] = list.indexOf(x) >= 0; TICKED[id][x] = { on: ticks[id][x] }; });
    c.taught = list.slice(); save(); fn(view());
  }
  addEventListener('beforeunload', function (e) { if (saving || Object.keys(ticks).length) e.preventDefault(); });

  /* ---- a student's website, over the teacher view. It is the page a student gets (Index.html), in a frame of its own: no new address to open, so nothing can be lost on the way ---- */
  window.COSMOS_CALL = function (name, args, ok, bad) { var r = google.script.run.withSuccessHandler(ok).withFailureHandler(bad); r[name].apply(r, JSON.parse(args)); };
  window.COSMOS_BACK = function () { var id = OPEN, c = ALL.classes.filter(function (c) { return c.students.some(function (s) { return s.id === id; }); })[0]; location.replace('#' + (c ? encodeURIComponent(c.id) + '/' + encodeURIComponent(id) : '')); };
  function site() {
    var id = decodeURIComponent(location.hash.split('/')[1] || ''); if (OPEN === id) return; closeSite(); OPEN = id; message('Opening their website…');
    call('api_site', [id], function (html) {
      if (OPEN !== id || $('.t-site')) return; var f = document.createElement('iframe'); f.className = 't-site'; f.title = 'Their website';
      var at = /<head[^>]*>/i.exec(html) || /<!doctype[^>]*>/i.exec(html), n = at ? at.index + at[0].length : 0;
      f.srcdoc = html.slice(0, n) + '<script>COSMOS_AS = ' + JSON.stringify(id).replace(/</g, '') + '; COSMOS_SITE = parent.COSMOS_SITE; COSMOS_CALL = parent.COSMOS_CALL; COSMOS_BACK = parent.COSMOS_BACK;<\/script>' + html.slice(n); document.body.appendChild(f);
    }, function (e) { if (OPEN === id) message(e, function () { OPEN = ''; site(); }); });
  }
  /** Back to the teacher view, with what was done there meanwhile. */
  function closeSite() { if (!OPEN) return; OPEN = ''; var f = $('.t-site'); if (!f) return; f.remove(); ONE = {}; if (DRAW) first(ALL, DRAW); }
  document.addEventListener('click', function (e) { var a = e.target.closest('a[data-site]'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); location.hash = 'site/' + encodeURIComponent(a.dataset.site); });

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
  /** The same words as the box (mockups/lightkeeper/feedback.js). */
  var WHAT = { option: 'An answer option', stem: 'The question', graph: 'The graph', picture: 'The picture', table: 'The table', box: 'The answer box', button: 'A button', explain: 'The explanation', heading: 'The heading', text: 'The text' };
  /** The question or page again, with a pin where the student pointed. */
  function spot(x) {
    var name = x.spot && WHAT[x.spot.split('|')[0]], what = name && 'Spot: ' + name.charAt(0).toLowerCase() + name.slice(1), u = what && x.spot.split('|')[1] !== '-' && place(x); if (!what) return '';
    if (!u) return '<span class="f-sp">' + what + '</span>';
    u = new URL(u); u.searchParams.set('spot', x.spot); return '<a class="f-sp" href="' + esc(u.href) + '" ' + target(x) + '>' + what + '</a>';
  }
  function target(r) { return r.about === 'question' && ALL.url ? 'target="_top"' : 'target="_blank" rel="noopener"'; }
  function said(x) {
    var v = x.item.split('#')[1];
    return '<li>' + (x.why ? '<b>' + esc(x.why) + '</b>' : '') + (x.rating ? '<b>Difficulty ' + x.rating + ' of 5</b>' : '') + spot(x) + (x.text ? '<p>' + esc(x.text) + '</p>' : '') + '<small>' + [x.named ? esc(x.who) : 'No name', when(x.t, x.named), x.about === 'question' && /^\d+$/.test(v) ? 'version ' + (Number(v) + 1) + ' of its numbers' : v && !/^n\d+$/.test(v) ? esc(v) : '', x.screen ? (x.named ? 'screen ' : '') + esc(x.screen) : ''].filter(String).join(' · ') + '</small></li>';
  }
  function feedback(page) {
    document.title = 'Cosmos · Feedback';
    if (!FB) { message('Reading the feedback…'); return call('api_feedback', [], function (l) { FB = l; if (location.hash === '#feedback') feedback(page); }, function (e) { if (location.hash === '#feedback') message(e, function () { feedback(page); }); }); }
    var by = {}, l = [], now = FB.filter(function (r) { return r.done === DONE; }), y = $('.f-all') ? $('.f-all').scrollTop : 0;
    now.forEach(function (r) { var k = r.about === 'general' ? 'general' : r.about + ' ' + (r.item.split('#')[0] || r.page); if (!by[k]) l.push(by[k] = { r: r, all: [], i: l.length }); by[k].all.push(r); });
    l.sort(function (a, b) { return b.all.length - a.all.length || a.i - b.i; }); GROUPS = l;
    page.innerHTML = '<div class="f-top"><h1 tabindex="-1">Feedback<small>' + count(now.length, 'comment') + (DONE ? ' done' : '') + '</small></h1>' + (DONE || FB.some(function (r) { return r.done; }) ? '<button data-fbdone aria-pressed="' + DONE + '">Show done</button>' : '') + '</div><div class="f-all">' + (l.map(function (g, i) {
      var r = g.r, url = place(r), id = r.item.split('#')[0], title = r.about === 'general' ? 'General' : r.about === 'question' ? (r.star ? r.star.n + ', question ' + id.replace(/^.*?-0*/, '') : r.name || 'Question') : r.name;
      return '<section class="f-one"><div class="f-hd"><h2>' + esc(title).replace(/ = /g, '\u00a0=\u00a0') + '</h2>' + (url ? '<a href="' + esc(url) + '" ' + target(r) + '>Open the ' + (r.about === 'question' ? 'question' : 'page') + '</a>' : '') + '<button data-fb="' + i + '">' + (DONE ? 'Not done' : 'Done') + '</button></div><ul>' + g.all.map(said).join('') + '</ul></section>';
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
    classes: classes, student: student, taught: taught, pages: { feedback: feedback, site: site },
    /** Extra buttons for the top bar. s = the student whose page is open. */
    extra: function (s) { return (s && ALL.url ? '<a class="who" data-site="' + esc(s.id) + '" target="_top" href="' + esc(ALL.url + (ALL.url.indexOf('?') < 0 ? '?' : '&') + 'student=' + encodeURIComponent(s.id)) + '">Open their website</a>' : '') + (s ? '' : '<a class="who" href="#feedback"' + (location.hash === '#feedback' ? ' aria-current="page"' : '') + '>Feedback</a><a class="who" target="_blank" rel="noopener" href="' + esc(new URL('../mockups/student/dashboard.html#about/teachers', ALL.site).href) + '">About</a>'); }
  };
})();
