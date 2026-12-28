/* God mode: the panel beside the page where any grade or progress of one made-up student is changed (John, 28 Dec 2026). Demo only: frame.js loads
   this for the student "god" and never for anyone signed in. The settings are cs-god-set, described in student/demo.js, which turns them into the same
   kind of saved results as every other made-up student's, so the website's own rules still decide every stage, grade and next step.
   A change also clears what was done by hand on that star or skill in God mode, or it would seem stuck. The five other students are never touched. */
window.God = (function () {
  'use strict';
  var F = window.Frame, SET = 'cs-god-set', MINE = 'cs-god', SHUT = 'cosmos-god-shut', open = {}, past = [], timer = 0, was = '', box;
  var SKILL = [[0, 1, 2, 3, 4, 5], [6, 7, 8, 9], [12, 13], [10, 11, 14]];     // each core skill's stars, by their place in K1 to K15
  function get(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function put(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function D() { return F.win(F.dash); }
  function ready() { var w = D(); return !!(w && w.Stu && w.Dash && w.Pages && w.Stu.id === 'god'); }
  var G = get(SET, null) || D().StudentDemo.copy('leo');

  var TASKS = []; /* the rocket's 15 parts, from lightkeeper/rocket-parts.js */ (function () { var e = document.createElement('script'); e.src = '../lightkeeper/rocket-parts.js'; e.onload = function () { TASKS = window.LK_PARTS; draw(); }; document.head.appendChild(e); })();

  /* ---- reading ---- */
  function starsOf(t) { return D().LK_STARS_ALL.filter(function (s) { return s.t === t; }); }
  function stars(t) { return D().Stu.starsOf(t); }     // on this course
  function place(s) { return starsOf(s.t).indexOf(starsOf(s.t).filter(function (x) { return x.id === s.id; })[0]); }
  function code(x) { return x.fading ? 'F' : String(x.stage); }
  /** The stage each star is at now, work done in God mode included. */
  function at(s) { var x = D().Stu.life()[s.id]; return x ? code(x) : G.topics[s.t - 1][0].charAt(place(s)); }
  function coreAt(i) { var x = D().Dash.coreLife()['K' + (i + 1)]; return x ? code(x) : G.core.charAt(i); }
  function same(l) { return l.every(function (x) { return x === l[0]; }) ? l[0] : ''; }
  function mod() { return localStorage.getItem('lk-student') === 'god' ? get('lk-student-mod', {}) : {}; }
  function launched() { return !!(G.launched || mod().launched); }
  function parts() { if (launched()) return TASKS.map(function (p) { return p.id; }); var w = F.win(F.work), L = w && w.LK_STUDENT, l = G.parts.concat(mod().parts || [], L && L.id === 'god' && !L.launched && L.rocket ? L.rocket.p : []); return TASKS.map(function (p) { return p.id; }).filter(function (p) { return l.indexOf(p) >= 0 && G.off.indexOf(p) < 0; }); }

  /* ---- changing ---- */
  var KEEP = [SET, MINE, 'lk-skills-results', 'lk-student-mod', 'lk-student', 'lk-moments', 'lk-profile', 'lk-papers', 'lk-added'];
  function snap() { return KEEP.map(function (k) { return localStorage.getItem(k); }); }
  /** One change: f alters G and Stu.mine, then every open page follows. key joins the steps of one drag into one Undo. */
  function change(f, key) {
    if (!ready()) return; var w = D();
    if (!key || !past.length || past[past.length - 1].key !== key) { past.push({ key: key, was: snap() }); if (past.length > 60) past.shift(); }
    f(w.Stu.mine, w); put(SET, G); follow(); draw();
  }
  /** Take a star's own work away, so that the stage chosen is the stage shown. */
  function clear(ids) { var m = D().Stu.mine, on = {}; ids.forEach(function (i) { on[i] = 1; }); m.results = m.results.filter(function (r) { return !on[r.star]; }); }
  function clearCore(ids) { var l = get('lk-skills-results', []); if (Array.isArray(l)) put('lk-skills-results', l.filter(function (r) { return r.who !== 'god' || ids.indexOf(r.star) < 0; })); }
  function setStars(l, v) { l.forEach(function (s) { var T = G.topics[s.t - 1], j = place(s); T[0] = T[0].slice(0, j) + v + T[0].slice(j + 1); }); clear(l.map(function (s) { return s.id; })); if (v !== '0') did(v === '1' ? [] : /[3F]/.test(v) ? ['star', 'main'] : ['star']); }
  function setCore(l, v) { l.forEach(function (i) { G.core = G.core.slice(0, i) + v + G.core.slice(i + 1); }); clearCore(l.map(function (i) { return 'K' + (i + 1); })); if (v !== '0') did(['skill']); }
  function setConf(t, v) { var m = D().Stu.mine, r = Object.assign({}, m.ratings); starsOf(t).forEach(function (s, j) { G.topics[t - 1][3][j] = v; s.pts.forEach(function (p) { if (v) r[p] = v; else delete r[p]; }); }); m.ratings = r; put('lk-rate5', r); if (v) did(['rate1']); if (G.topics.every(function (T) { return T[3].some(Boolean); })) did(['rateall']); }
  function setSkillConf(g, v) { var m = D().Stu.mine, r = Object.assign({}, m.skillRatings); G.skillConf[g] = v; Object.keys(D().SKILL_POINTS || {}).forEach(function (p) { if (+p.charAt(1) !== g + 1) return; if (v) r[p] = v; else delete r[p]; }); m.skillRatings = r; }
  function setTarget(v) { G.target = v; D().Stu.mine.target = v; var p = get('lk-profile', {}); p.target = v; put('lk-profile', p); did(['profile']); }
  /** The rocket part a change earns, as it would for a student. One taken away by hand stays away. */
  function did(keys) { keys.forEach(function (k) { var p = TASKS.filter(function (x) { return x.key === k; })[0]; if (p && G.parts.indexOf(p.id) < 0) G.parts.push(p.id); }); }
  function setPart(id, on) { G.parts = G.parts.filter(function (x) { return x !== id; }); G.off = G.off.filter(function (x) { return x !== id; }); (on ? G.parts : G.off).push(id); }
  function setLaunched(on) { G.launched = on; if (localStorage.getItem('lk-student') === 'god') { var m = mod(); delete m.launched; delete m.shutters; put('lk-student-mod', m); } }
  /** Copy one of the five, or go back to the one copied. Everything done in God mode goes, as when a demo student is chosen on the front page. */
  function start(k) {
    past.push({ was: snap() }); var w = D(); G = w.StudentDemo.copy(k); put(SET, G); clearCore(w.LK_SKILL_STARS.map(function (s) { return s.id; }));
    ['lk-papers', 'lk-added'].forEach(function (x) { put(x, get(x, []).filter(function (r) { return r.who !== 'god'; })); });
    ['cs-god', 'cs-run-god', 'cs-run-god-kept', 'lk-student', 'lk-student-mod', 'lk-moments', 'lk-map-seen', 'lk-used'].forEach(function (x) { localStorage.removeItem(x); }); reload();
  }
  function undo() { var p = past.pop(); if (!p) return; KEEP.forEach(function (k, i) { if (p.was[i] == null) localStorage.removeItem(k); else localStorage.setItem(k, p.was[i]); }); G = get(SET, G); reload(); }

  /* ---- the pages follow ---- */
  /** The stages for the story pages, which read them from the settings (lightkeeper/student.js). */
  function sync() { if (!ready()) return; var L = D().Stu.life(); G = get(SET, G); G.now = [1, 2, 3, 4, 5, 6, 7, 8].map(function (t) { return starsOf(t).map(function (s, j) { return L[s.id] ? code(L[s.id]) : G.topics[t - 1][0].charAt(j); }).join(''); }); put(SET, G); }
  /** The dashboard is changed where it stands; a story page is opened again a moment later, once the changes stop. */
  function follow() {
    var w = D(), S = w.Stu, b = w.StudentDemo.build('god', S.STARS, Date.now()); Object.keys(S.base).forEach(function (k) { delete S.base[k]; }); Object.assign(S.base, b); S.save(); sync();
    if (!w.Run.now() && !w.document.querySelector('.veil,.menu')) { var y = w.scrollY; w.Pages.draw(); w.scrollTo(0, y); }
    clearTimeout(timer); timer = setTimeout(pages, 400);
  }
  function pages() {
    var f = F.work, w = F.win(f); if (!w || w.location.href === 'about:blank') return; var u = w.location.pathname;
    if (F.shown() !== f) return w.location.replace('about:blank');     // it opens afresh when it is next wanted
    var film = /\/moment\.html/.test(u) || /rocket\.html/.test(u) && !!w.document.querySelector('#seq.open'), h = film ? '' : w.location.hash;     // a moment on show is left for Home, which plays the next one due
    if (film || /home-7\.html/.test(u)) { w.location.replace(F.home() + h); if (h) setTimeout(function () { w.location.reload(); }, 0); }
    else if (/\/(map|chart|artefact|skills\/index|topic\/(?!test|paper)\w+)\.html/.test(u) || /rocket\.html/.test(u)) w.location.reload();
  }
  function reload() { clearTimeout(timer); D().Stu.save = function () {};      // the dashboard on its way out must not save the old work over this
     var f = F.work, w = F.win(f); if (F.shown() !== f && w) w.location.replace('about:blank'); F.again(); wait(function () { sync(); draw(); if (F.shown() === f) pages(); }); }
  /** Once the dashboard is here with all its files. */
  function wait(then) { var old = D() && D().Stu; (function look() { if (ready() && D().Stu !== old && D().LK_STARS_ALL) then(); else setTimeout(look, 60); })(); }

  /* ---- the panel ---- */
  var I = { go: '<path d="M9 5l7 7-7 7"/>', undo: '<path d="M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3"/>', add: '<path d="M12 5v14M5 12h14"/>', less: '<path d="M5 12h14"/>', bin: '<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>' };
  function i(n) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + I[n] + '</svg>'; }
  var NONE = 'No quiz yet';     // a core skill used in exam questions counts as tried on Home, so 'Not started' would be wrong there
  /** The stages in the words of the mode that is on. */
  function levels() { return F.story() ? [['0', 'Nebula'], ['1', 'Protostar'], ['2', 'Igniting'], ['3', 'Main-sequence'], ['F', 'Fading']] : [['0', 'Not started'], ['1', 'Started, 3/10'], ['2', 'Started, 6/10'], ['3', 'Strong'], ['F', 'Due for review']]; }
  function pick(name, id, v, none) { return '<select data-g="' + id + '" aria-label="' + esc(name) + '">' + (v === '' ? '<option value="" selected disabled>Mixed</option>' : '') + levels().map(function (l) { return '<option value="' + l[0] + '"' + (l[0] === v ? ' selected' : '') + '>' + (none && l[0] === '0' && !F.story() ? none : l[1]) + '</option>'; }).join('') + '</select>'; }
  function rate(id, v, mean) { return '<div class="g-f"><span id="l-' + id + '">Confidence' + (mean ? '<small>' + mean + ' average</small>' : '') + '</span><div class="g-rt" role="group" aria-labelledby="l-' + id + '">' + [1, 2, 3, 4, 5].map(function (n) { return '<button data-g="' + id + '" data-v="' + n + '" aria-pressed="' + (n === v) + '">' + n + '</button>'; }).join('') + '</div></div>'; }
  function range(id, name, v, off) { return '<label class="g-f"><span>' + name + '</span><input type="range" min="-5" max="100" step="5" data-g="' + id + '" value="' + (v == null ? -5 : v) + '"' + (off ? ' disabled' : '') + ' aria-valuetext="' + (v == null ? 'None' : v + '%') + '"><b>' + (v == null ? '–' : v + '%') + '</b></label>'; }
  function step(id, name, v, lo, hi) { return '<div class="g-st"><button data-g="' + id + '" data-v="-1" aria-label="' + name + ' down"' + (lo ? ' disabled' : '') + '>' + i('less') + '</button><b>' + v + '</b><button data-g="' + id + '" data-v="1" aria-label="' + name + ' up"' + (hi ? ' disabled' : '') + '>' + i('add') + '</button></div>'; }
  function fold(id, name, right, body) { var on = !!open[id]; return '<div class="g-r' + (on ? ' on' : '') + '"><button class="g-n" data-g="fold" data-v="' + id + '" aria-expanded="' + on + '">' + i('go') + esc(name) + '</button>' + right + '</div>' + (on ? '<div class="g-in">' + body() + '</div>' : ''); }
  function grades() { var w = D(); return w.COSMOS_GRADES[w.LK_ROUTE]; }
  function gradeOf(e) { var g = grades().grades.indexOf(D().Dash.grade(100 * e[1] / e[2])); return g < 0 ? grades().grades.length : g; }
  /** Marks in the middle of a grade's range. */
  function marksFor(g, of) { var P = grades().pct, top = g ? P[g - 1] : 100, low = g < P.length ? P[g] : 0; return Math.round((top + low) / 2 * of / 100); }
  function average(l) { return (l.reduce(function (a, b) { return a + b; }, 0) / l.length).toFixed(1); }
  function level(l) { var v = l.filter(Boolean); return v.length && v.length === l.length ? same(v) : null; }

  function html() {
    var w = D(), S = w.Stu, a = w.Dash.average(), N = w.StudentDemo, L = grades().grades, tg = S.mine.target, un = parts(), up = launched(), tests = a ? a.n - G.exams.length : 0;
    return '<header><h2 id="godh">God mode</h2><button class="g-u" data-g="undo"' + (past.length ? '' : ' disabled') + '>' + i('undo') + 'Undo</button><button class="g-d" data-g="done">Done</button></header><div class="g-b">' +
      '<section><h3>Start from</h3><div class="g-who">' + ['sam', 'ella', 'chloe', 'leo', 'maya'].map(function (k) { return '<button data-g="like" data-v="' + k + '" aria-pressed="' + (G.like === k) + '">' + N.WHO[k].name + '</button>'; }).join('') + '</div><button class="g-l" data-g="reset">' + i('undo') + 'Reset ' + N.WHO[G.like].name + '</button></section>' +
      '<section><h3>Grades</h3><div class="g-r"><span class="g-t">Target grade</span>' + step('target', 'Target grade', tg || '–', tg === 1, tg === 9) + '</div>' +
      G.exams.map(function (e, n) { var g = gradeOf(e); return '<div class="g-r"><span class="g-t">' + esc(e[0].replace(/, Paper .*/, '')) + '<small>' + e[1] + '/' + e[2] + '</small></span><button class="g-x" data-g="unexam" data-v="' + n + '" aria-label="Remove ' + esc(e[0]) + '">' + i('bin') + '</button>' + step('exam' + n, esc(e[0]), L[g] || 'U', g >= L.length, g === 0) + '</div>'; }).join('') +
      (G.exams.length < 4 ? '<button class="g-l" data-g="addexam">' + i('add') + 'Add an exam</button>' : '') +
      '<div class="g-r g-sum"><span class="g-t">Average exam grade' + (tests ? '<small>With ' + tests + ' other ' + (tests === 1 ? 'result' : 'results') + '</small>' : '') + '</span><b>' + (a ? a.grade : '–') + '</b></div></section>' +
      '<section><h3>Topics</h3><div class="g-r"><span class="g-t">Every topic</span>' + pick('Every topic', 'all', same(S.STARS.map(at))) + '</div>' +
      [1, 2, 3, 4, 5, 6, 7, 8].map(function (t) {
        var T = G.topics[t - 1], l = stars(t), now = l.map(at), none = now.every(function (c) { return c === '0'; }), cf = l.map(function (s) { return T[3][place(s)]; });
        return fold('t' + t, S.TOPICS[t], pick(S.TOPICS[t], 'topic' + t, same(now)), function () {
          return rate('conf' + t, level(cf), cf.some(Boolean) && !level(cf) && average(cf.filter(Boolean))) + range('ex' + t, 'Exam questions', T[1] && T[1][0], none || now.every(function (c) { return c === '0' || c === 'F'; })) + range('te' + t, 'School test', T[2] && T[2][0], none) +
            l.map(function (s, n) { return '<div class="g-r g-s"><span class="g-t">' + esc(S.name(s.id)) + '</span>' + pick(S.name(s.id), 'star-' + s.id, now[n]) + '</div>'; }).join('');
        });
      }).join('') + '</section>' +
      '<section><h3>Core skills</h3><div class="g-r"><span class="g-t">Every core skill</span>' + pick('Every core skill', 'core', same(w.LK_SKILL_STARS.map(function (s, n) { return coreAt(n); })), NONE) + '</div>' +
      SKILL.map(function (l, g) {
        return fold('s' + g, S.SKILLS[g], pick(S.SKILLS[g], 'skill' + g, same(l.map(coreAt)), NONE), function () {
          return rate('sconf' + g, G.skillConf[g]) + l.map(function (n) { var s = w.LK_SKILL_STARS[n]; return '<div class="g-r g-s"><span class="g-t">' + esc(s.n) + '</span>' + pick(s.n, 'k-' + n, coreAt(n), NONE) + '</div>'; }).join('');
        });
      }).join('') + '</section>' +
      (F.story() ? '<section><h3>Rocket</h3><div class="g-r"><span class="g-t">Where it is</span><div class="g-seg" role="group" aria-label="Rocket"><button data-g="ground" aria-pressed="' + !up + '">On the ground</button><button data-g="launch" aria-pressed="' + up + '">Launched</button></div></div>' +
        (up ? '' : fold('parts', 'Parts built', '<div class="g-r2"><b>' + un.length + ' of ' + TASKS.length + '</b><button data-g="noparts">None</button><button data-g="allparts">All</button></div>', function () { return TASKS.map(function (p) { return '<label class="g-c"><input type="checkbox" data-g="part-' + p.id + '"' + (un.indexOf(p.id) >= 0 ? ' checked' : '') + '>' + esc(p.task) + '</label>'; }).join(''); })) + '</section>' : '') + '</div>';
  }
  function draw() {
    if (!box || box.hidden || !ready()) return; var b = box.querySelector('.g-b'), y = b ? b.scrollTop : 0, f = document.activeElement, q = f && box.contains(f) && f.dataset.g ? '[data-g="' + f.dataset.g + '"]' + (f.dataset.v ? '[data-v="' + f.dataset.v + '"]' : '') : '';
    var h = html(); if (h === was && b) return; was = h; box.innerHTML = h; box.querySelector('.g-b').scrollTop = y; if (q) { var e = box.querySelector(q); if (e) e.focus({ preventScroll: true }); if (e && e.disabled) e = e.parentNode.querySelector('button:not(:disabled)'); if (e) e.focus({ preventScroll: true }); else box.focus({ preventScroll: true }); }
  }
  function val(d, v) {
    var g = d.g, m, w = D(), S = w.Stu;
    if (g === 'all') return change(function () { setStars(S.STARS, v); });
    if ((m = /^topic(\d)$/.exec(g))) return change(function () { setStars(stars(+m[1]), v); });
    if ((m = /^star-(S\d+)$/.exec(g))) return change(function () { setStars([S.by[m[1]]], v); });
    if (g === 'core') return change(function () { setCore(SKILL[0].concat(SKILL[1], SKILL[2], SKILL[3]), v); });
    if ((m = /^skill(\d)$/.exec(g))) return change(function () { setCore(SKILL[+m[1]], v); });
    if ((m = /^k-(\d+)$/.exec(g))) return change(function () { setCore([+m[1]], v); });
  }
  function slide(e, last) {
    var m = /^(ex|te)(\d)$/.exec(e.dataset.g || ''), v = +e.value; if (!m) return;
    var word = v < 0 ? '–' : v + '%'; e.parentNode.querySelector('b').textContent = word; e.setAttribute('aria-valuetext', v < 0 ? 'None' : word); if (!last) return;
    change(function (mine) {
      var T = G.topics[+m[2] - 1], n = m[1] === 'ex' ? 1 : 2; T[n] = v < 0 ? null : [v, T[n] ? T[n][1] : n === 1 ? 2 : 20];
      if (n === 1) { var on = {}; starsOf(+m[2]).forEach(function (s) { on[s.id] = 1; }); mine.results = mine.results.filter(function (r) { return !(on[r.star] && r.kind === 'Exam question'); }); if (v > 0) did(['exam']); }
    });
  }
  function click(e) {
    var b = e.target.closest('button'); if (!b || !b.dataset.g) return; var g = b.dataset.g, v = b.dataset.v, m;
    if (g === 'done') return toggle(false);
    if (g === 'fold') { open[v] = !open[v]; return draw(); }
    if (!ready()) return;
    if (g === 'undo') return undo(); if (g === 'like') return start(v); if (g === 'reset') return start(G.like);
    if (g === 'target') return change(function (mine) { setTarget(mine.target ? Math.max(1, Math.min(9, mine.target + +v)) : 6); });
    if ((m = /^exam(\d)$/.exec(g))) return change(function () { var x = G.exams[+m[1]]; x[1] = marksFor(Math.max(0, Math.min(grades().grades.length, gradeOf(x) - +v)), x[2]); });
    if (g === 'unexam') return change(function () { G.exams.splice(+v, 1); });
    if (g === 'addexam') return change(function () { var used = G.exams.map(function (x) { return x[0]; }), n = [['Year 10 exam, Paper 1P', 180], ['November exam, Paper 1P', 33], ['Mock exam, Paper 1P', 12], ['Second mock exam, Paper 1P', 3]].filter(function (x) { return used.indexOf(x[0]) < 0; })[0]; G.exams.push([n[0], marksFor(Math.min(3, grades().grades.length - 1), 110), 110, n[1]]); G.exams.sort(function (a, b) { return b[3] - a[3]; }); });
    if ((m = /^conf(\d)$/.exec(g))) return change(function () { setConf(+m[1], b.getAttribute('aria-pressed') === 'true' ? 0 : +v); });
    if ((m = /^sconf(\d)$/.exec(g))) return change(function () { setSkillConf(+m[1], b.getAttribute('aria-pressed') === 'true' ? 0 : +v); });
    if (g === 'ground' || g === 'launch') return change(function () { setLaunched(g === 'launch'); });
    if (g === 'allparts' || g === 'noparts') return change(function () { TASKS.forEach(function (p) { setPart(p.id, g === 'allparts'); }); });
  }
  /** Beside the panel a page can have less room than a laptop gives it. It is drawn at its own laptop width and made smaller to fit, so what shows is the real page. */
  function fit() {
    var W = document.querySelector('.stage').clientWidth, H = document.querySelector('.stage').clientHeight, beside = !box.hidden && innerWidth >= 1240, w = F.win(F.work);
    [[F.dash, 960], [F.work, w && /lightkeeper\/(home-7|rocket|moment|artefact|book-open)/.test(w.location.pathname) ? 1280 : 960]].forEach(function (x) { var s = x[0].style, k = W / x[1], on = beside && k < 1; s.width = on ? x[1] + 'px' : ''; s.height = on ? H / k + 'px' : ''; s.transform = on ? 'scale(' + k + ')' : ''; s.transformOrigin = on ? '0 0' : ''; });
  }
  function toggle(on) {
    if (on === undefined) on = box.hidden; box.hidden = !on; document.documentElement.classList.toggle('god-on', on); F.button.setAttribute('aria-expanded', on); try { if (on) sessionStorage.removeItem(SHUT); else sessionStorage.setItem(SHUT, '1'); } catch (e) {}
    fit(); if (on) { draw(); box.focus({ preventScroll: true }); } else if (F.button.offsetWidth) F.button.focus();
  }

  box = document.createElement('aside'); box.id = 'god'; box.className = 'god'; box.hidden = true; box.tabIndex = -1; box.setAttribute('aria-labelledby', 'godh'); document.querySelector('.stage').after(box);
  box.addEventListener('click', click);
  box.addEventListener('change', function (e) { var t = e.target; if (t.tagName === 'SELECT') val(t.dataset, t.value); else if (t.type === 'range') slide(t, true); else if (t.type === 'checkbox') change(function () { setPart(t.dataset.g.slice(5), t.checked); }); });
  box.addEventListener('input', function (e) { if (e.target.type === 'range') slide(e.target); });
  document.addEventListener('keydown', function (e) { if (box.hidden) return; if (e.key === 'Escape' && !document.querySelector('.fmenu')) toggle(false); if ((e.metaKey || e.ctrlKey) && !e.shiftKey && e.key.toLowerCase() === 'z') { e.preventDefault(); undo(); } });
  box.addEventListener('mouseenter', draw); F.button.closest('.rail').addEventListener('click', function (e) { if (innerWidth <= 760 && e.target.closest('[data-p]')) toggle(false); setTimeout(draw, 80); });     // work done on a page, or the Story switch, shows here too
  (function look() { if (!ready() || !D().LK_STARS_ALL) return setTimeout(look, 60); put(SET, G); sync(); try { if (!sessionStorage.getItem(SHUT)) toggle(true); } catch (e) { toggle(true); } })();
  return { fit: fit, toggle: toggle, sync: sync, draw: draw };
})();
