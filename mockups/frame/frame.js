/* One frame for every page. The menu is drawn once. #dash keeps the student dashboard loaded all the time; #work shows
   whatever is a page of its own (exam questions, core skills, simulations, story mode).
   The address after # is the place: "map/2/S15" is the dashboard's own address; "~lightkeeper/topic/electricity.html?…#S15/exam" is another page. */
(function () {
  'use strict';
  var R = document.documentElement, $ = function (s) { return document.querySelector(s); }, dash = $('#dash'), work = $('#work'), rail = $('#rail');
  var GOD = false;      // God mode is put away for now (John, 2 Jan 2027). true brings it back here; its card is in index.html, and its link in the Demo tab in lightkeeper/student.js
  /* the made-up students, in the order of how far each has got: what the menu says beside each, and the same with the story off */
  var CAST = [['sam', 'First visit', 'Sam, nothing done yet', 'Sam, nothing done yet'], ['ella', 'Ella', 'On the ground, just started', 'Just started'], ['chloe', 'Chloe', 'On the ground, nearly ready', 'Five topics started'], ['leo', 'Leo', 'On the ship, just launched', 'Four topics started'], ['maya', 'Maya', 'On the ship, nearly finished', 'Nearly finished']];
  if (!window.COSMOS_HUB) arrive();
  var ROOT = new URL('../', location.href).href, DASH = ROOT + 'student/dashboard.html', QUICK = window.COSMOS_QUICK, OPEN = QUICK ? ROOT + QUICK.page : DASH, q = new URLSearchParams(location.search).get('as') || (/[?&](?:as|who)=(sam|chloe|leo|maya|ella|god)\b/.exec(location.hash) || [])[1];
  var HUB = window.COSMOS_HUB, ASK = location.search.replace(/^\?/, '').split('&').filter(function (x) { return x && !/^(built|as=|story=)/.test(x); }).concat(q ? 'as=' + q : []).join('&');      // what the dashboard is asked for, such as ?as=leo&route=4SD0
  /** Before any page opens: a student just chosen in the menu starts clean. It waits until here because the pages being left save as they close. */
  function arrive() {
    try {
      var id = sessionStorage.getItem('cosmos-fresh'), his = new RegExp('^cs-(\\w+-)?' + id + '(-|$)'), L = localStorage, others = function (k) { var l = JSON.parse(L.getItem(k) || '[]'); return Array.isArray(l) ? JSON.stringify(l.filter(function (r) { return r.who !== id; })) : '[]'; };
      if (id) {
        var keep = { 'lk-papers': others('lk-papers'), 'lk-added': others('lk-added') };      // another student's papers and results stay theirs
        [L, sessionStorage].forEach(function (S) { Object.keys(S).forEach(function (k) { if (/^(lk-|physlabs\.|cosmos-(home|fresh)$|cs-(exam|learned|skills)-who$)/.test(k) || his.test(k)) S.removeItem(k); }); });      // physlabs: a simulation's own place in its questions. his: the work, quiz, flashcards and so on under this student's name. lk-ship-home too: it says which Home this tab was last on
        Object.keys(keep).forEach(function (k) { if (keep[k] !== '[]') L.setItem(k, keep[k]); });
        if (id === 'ella') L.setItem('lk-route', '4SD0');      // she takes Double Award, as in lightkeeper/student.js
      }
      if (!/[?&](as|who)=/.test(location.search + location.hash) && !L.getItem('cs-who')) L.setItem('cs-who', '"sam"');      // opened for the first time in this browser with no student named: nothing done yet
      if (!GOD && (/[?&]as=god\b/.test(location.search + location.hash) || !/[?&]as=/.test(location.search) && L.getItem('cs-who') === '"god"')) { L.setItem('cs-who', '"leo"'); history.replaceState(null, '', location.pathname + '?as=leo'); }      // an old link to God mode
    } catch (e) {}
  }
  function first(p) { return OPEN + (ASK ? (/\?/.test(OPEN) ? '&' : '?') + ASK : '') + '#' + p; }
  window.COSMOS_FRAME = true;      // story-live.js: story Home in here is the real one
  var css = '', at = 'home', lastMap = 'map', from = 'map', origin = null, shown = dash, timer = {}, eyes = new WeakMap();
  function key(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} }
  var able = !HUB || HUB.canStory(), asked = (/[?&]story=(on|off)\b/.exec(location.search) || [])[1], chose = able && (asked ? asked === 'on' : HUB ? HUB.storyOn() : key('lk-game') === 'on');
  if (!asked && !HUB && /^#~lightkeeper\/home-7\.html/.test(location.hash)) chose = true;      // a link to the story's Home
  if (asked) history.replaceState(history.state, '', location.pathname + location.search.replace(/([?&])story=\w+&?/, '$1').replace(/[?&]$/, '') + location.hash);      // asked for once: after that the switch decides
  function I(d) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + d + '</svg>'; }
  var MENU = [['home', 'Home', '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>'], ['map', 'Map', '<path d="M12 12a2 2 0 1 0 .1 0M12 7c5-1 8 3 7 7M12 17c-5 1-8-3-7-7M8 5c4-3 10-2 13 3M16 19c-4 3-10 2-13-3"/>'], ['exams', 'Exams', '<path d="M6 3h9l4 4v14H6zM9 11h7M9 15h7"/>'],
    ['resources', 'Resources', '<path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v14"/>', 1], ['plan', 'Plan', '<path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4"/>', 1], ['results/conf', 'Confidence', '<path d="M4 16a8 8 0 1 1 16 0M12 16l4-5M4 20h16"/>', 2], ['results', 'My results', '<path d="M5 20v-7M12 20V5M19 20v-11"/>']];
  var LINE = '<span class="ln off"></span>';      // between the groups
  var DEMO = HUB ? '' : '<span class="dm">Demo</span>';      // a made-up student: never shown to anyone signed in
  var LOGO = '<svg viewBox="0 0 52 44" aria-hidden="true"><ellipse cx="26" cy="22" rx="23" ry="10" fill="none" stroke-width="2.5" transform="rotate(-22 26 22)" stroke-dasharray="52 9"/><circle cx="26" cy="22" r="5.5" fill="currentColor" stroke="none"/></svg>';
  rail.innerHTML = '<a class="logo" href="#home" aria-label="Cosmos">' + LOGO + '</a>' + MENU.map(function (m) { return (/^(exams|results\/conf)$/.test(m[0]) ? LINE : '') + '<a href="#' + m[0] + '" data-p="' + m[0] + '"' + (m[3] ? ' class="off' + (m[3] > 1 ? ' ph' : '') + '"' : '') + '>' + I(m[2]) + m[1] + '</a>'; }).join('') +
    '<span class="gap"></span>' + (HUB ? '<span class="sav" role="status"></span>' : '') + '<button data-do="tools" class="off">' + I('<path d="M6 3h12v18H6zM9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01"/>') + 'Tools</button><a href="#about" data-p="about" class="off ph">' + I('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h.01"/>') + 'About</a>' + LINE + (able ? '<button data-do="story" class="off" aria-pressed="false" title="Your progress is the same with the story on or off"><span class="sw"></span>Story</button>' : '') +
    '<button data-do="me" class="off" aria-expanded="false"><span class="av"></span><span class="nm"></span>' + DEMO + '</button><button data-do="me" class="more" aria-expanded="false">' + I('<path d="M4 7h16M4 12h16M4 17h16"/>') + 'More</button>';

  function win(f) { try { void f.contentWindow.document; return f.contentWindow; } catch (e) { return null; } }

  /** Story on or off is the student's choice, so the frame holds it: a page opening for a new made-up student turns lk-game on by itself. */
  function story(v) { if (!able) return false; if (v !== undefined) chose = v; if (!HUB || v !== undefined) key('lk-game', chose ? 'on' : 'off'); return chose; }
  /* the ship Home try-out (home-7-ship.html, 30 Dec) marks this tab, so Home and Back to Home lead back to it; today's Home clears the mark. The ground Home try-out (home-7-ground.html) writes its own name there */
  function shipHome() { try { var m = sessionStorage.getItem('lk-ship-home'); return m ? /^home-7-/.test(m) ? m : 'home-7-ship.html' : 'home-7.html'; } catch (e) { return 'home-7.html'; } }
  function storyHome() { if (HUB) return HUB.facts().momentopening || HUB.looking() ? '~lightkeeper/home-7.html' : '~lightkeeper/moment.html?m=opening'; var id = (win(dash).Stu || {}).id || q; if (!id) try { id = JSON.parse(key('cs-who')); } catch (e) {} id = id || 'chloe'; if (window.God) God.sync(); return '~lightkeeper/' + shipHome() + '?student=' + ({ sam: 'new', leo: 'halfway', maya: 'ready', ella: 'evidence', god: 'god' }[id] || 'discovering') + '&as=' + id; }

  /* ---- places ---- */
  function placeOf(url) {
    var u = new URL(url, location.href); if (u.origin + u.pathname === DASH || u.href.indexOf(ROOT + 'frame/') === 0) return u.hash.slice(1) || 'home';      // signed in, Home is this page itself
    return u.href.indexOf(ROOT) === 0 && !/^frame\//.test(u.href.slice(ROOT.length)) ? '~' + u.href.slice(ROOT.length) : null;
  }
  /** Keep the outer address in step with a page that has moved by itself. */
  function follow(p) { place(p); history.replaceState(state(), '', '#' + p); }
  var left = null;     // the dashboard's address when a page was opened from it: news of that address can arrive late, and must not call the page back (1 start in 15 stopped on the page before)
  var launch = '';     // work is being started from a button on this section's page (#start, pages.js): the Map it passes through is not a step of its own, and the work belongs to that section
  /** Where we are now. A lesson or a quiz keeps the menu item it was started from, and the Map's last place is remembered, so Map in the menu reopens it (2 Jan 2027). */
  function place(p) {
    if (/^start(\/|$)/.test(p)) launch = section(at); var l = launch;
    if (at !== p && /^(run|result)$/.test(p) && at[0] !== '~' && !/^(run|result)$/.test(at)) { from = l || section(at); launch = ''; }
    at = p; if (/^map(\/|$)/.test(p)) lastMap = p; }
  /** Kept with each step of the browser's history: which menu item it belongs to, and the place on the Map it was opened from. */
  function state() { return { from: from, origin: origin }; }
  function here() { return decodeURI(location.hash.slice(1)) || 'home'; }
  /** Go to a place, as a new step for the browser's Back button. */
  function go(p, step, way) { if (p === 'home' && story()) p = storyHome(); if (p === at) return show(p); var l = p[0] === '~' && launch; launch = ''; from = l || section(at);
    if (at[0] !== '~') { var h = /^map\/./.test(at) && win(dash).document.querySelector('.m-r h1,.m-r h2'); origin = p[0] !== '~' ? null : step ? at === 'plan' ? { p: 'plan', name: 'Plan' } : { p: 'home', name: 'Home' } : h ? { p: at, name: h.textContent } : null; } else if (p[0] !== '~') origin = null; if (l === 'home') origin = at === 'plan' ? { p: 'plan', name: 'Plan', s: 'home' } : { p: 'home', name: 'Home' }; if (way) origin = way;      // way: the key idea a page is opened from, when it isn't the page before (steps.js)
    history[l ? 'replaceState' : 'pushState'](state(), '', '#' + p); show(p); }
  function show(p) {
    if (p === 'home' && story()) { p = storyHome(); history.replaceState(null, '', '#' + p); }
    if (!story() && /home-7\.html/.test(p)) { p = 'home'; history.replaceState(null, '', '#home'); }      // an old step back to story mode after it was turned off
    if (!HUB && /home-7\.html(\?(?!.*student=).*)?$/.test(p)) { p = storyHome(); history.replaceState(null, '', '#' + p); }      // an old link that names no student
    var old = win(shown); if (old && old.LKT && old.LKT.close && old.document.body && old.document.body.classList.contains('lt-open')) old.LKT.close();
    if (old && old.document) hush(old); unover(); place(p);
    if (p[0] !== '~') {
      var w = win(dash); if (w && w.location.href.indexOf(DASH) === 0) { if ((w.location.hash.slice(1) || 'home') !== p) w.location.replace(w.location.href.split('#')[0] + '#' + p); } else dash.src = first(p);
      front(dash);
    } else {
      var url = ROOT + p.slice(1), ww = win(work), d0 = win(dash); left = d0 ? d0.location.hash : null;
      if (ww && ww.location.href === url) { if (ww.LK_STALE) { hunt(work); ww.location.reload(); } else front(work); }      // LK_STALE: something was finished since it was drawn (lightkeeper/student.js)
      else if (ww && ww.location.href.split('#')[0] === url.split('#')[0]) { ww.location.replace(url); front(work); }
      else { try { sessionStorage.setItem('cosmos-home', DASH); } catch (e) {} hunt(work); open(url); }      // the page before stays on screen until this one is ready
    }
    paint();
  }
  /** Pages work out their way back from the page that opened them, so the dashboard opens them, as it does without the frame. */
  function open(url) { var d = win(dash), w = work.contentWindow; if (d && d.Stu) new d.Function('w', 'u', 'w.location.replace(u)')(w, url); else w.location.replace(url); }
  function front(f) { var w = f === dash && shown !== dash && win(dash); shown = f; dash.hidden = f !== dash; work.hidden = f !== work; if (w && w.Stu) w.dispatchEvent(new w.Event('cosmos-front')); look(f); }

  /* ---- the menu ---- */
  function section(p) {
    if (p[0] === '~') return /mark-schemes/.test(p) ? 'resources' : /home-7|\/questions\/|moment|rocket|artefact|card\.html|chart/.test(p) ? 'home' : /\/topic\/\w+\.html[^#]*(#(map|S\d+(\/learn)?))?$/.test(p) && !/\/(test|paper)\.html/.test(p) ? 'map': /\/topic\/|\/test\.html|paper/.test(p) ? origin ? origin.s || section(origin.p) : 'exams' : from;
    var s = p.split('/')[0]; return s === 'how' ? 'about' : /^results\/conf/.test(p) ? 'results/conf' : /^(star|topic|topics|skills)$/.test(s) ? 'map' : /^(notes|cards|practicals)$/.test(s) ? 'resources' : /^(home|map|exams|resources|plan|results|about|school)$/.test(s) ? s : from;
  }
  function tone(p) {
    if (p === 'run' || /^~lightkeeper\/(skills|questions)\//.test(p) || /\/topic\/.*#(.*\/exam\/.|go\/|paper|review)|\/topic\/(test|paper)\.html/.test(p) || /#diagnostic/.test(p)) return 'quiet';
    return /^map/.test(p) || /home-7|moment|rocket|artefact|card\.html|chart/.test(p) ? 'galaxy' : '';
  }
  function paint() {
    var s = section(at), w0 = win(shown); R.dataset.tone = w0 && w0.document.body && /\/sims\//.test(at) && w0.document.body.classList.contains('m-check') ? 'quiet' : tone(at);
    rail.querySelectorAll('[data-p]').forEach(function (a) { if (a.dataset.p === s) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }); rail.querySelector('.more').classList.toggle('on', s === 'resources' || s === 'plan' || s === 'about' || s === 'results/conf');
    var st = rail.querySelector('[data-do=story]'), w = win(dash), who = w && w.Stu && w.Stu.who || ''; if (st) st.setAttribute('aria-pressed', story());
    rail.querySelector('.av').textContent = who.charAt(0); if (who !== named) { named = who; fitName(); }
    if (window.Steps && Steps.paint) Steps.paint();
  }
  var named = '';
  /** The name in the menu: all of it on up to two lines (one on a very short screen), a little smaller if it has to be, else the first name and an initial, else the first name cut with dots. The student's menu has it in full. */
  function fitName() {
    var e = rail.querySelector('.nm'), w = named.split(/\s+/), last = w[w.length - 1], over = function () { return e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 4; };
    e.parentNode.title = ''; e.className = 'nm'; e.textContent = named; if (!over()) return; e.classList.add('sm'); if (!over()) return; e.parentNode.title = named;
    if (w.length > 1) { e.textContent = w[0] + ' ' + (/^\d/.test(last) ? last : last.charAt(0) + '.'); if (!over()) return; }
    e.classList.add('cut'); e.textContent = w[0];
  }
  addEventListener('resize', fitName); if (document.fonts) document.fonts.ready.then(fitName);

  /* ---- the pages inside ---- */
  /** A new page is arriving in this frame: dress it as soon as its head is there, before anything is drawn. */
  function hunt(f) { clearInterval(timer[f.id]); var old = win(f) && win(f).document; timer[f.id] = setInterval(function () { var w = win(f), d = w && w.document; if (!d || d === old && d.fr || !d.head || w.location.href === 'about:blank' || d.fr) return; clearInterval(timer[f.id]); dress(f, w, d); }, 4); }
  /** A simulation on a phone held sideways has a layout 740 wide (sims/core/phone-half.js), which it asks for with its viewport tag. That tag does nothing inside a frame, so the frame is made 740 wide and scaled to fit. */
  function fit() {
    var s = work.style, W = work.parentNode.clientWidth, H = work.parentNode.clientHeight, w = win(work), k = W / 740;
    var on = w && /\/sims\//.test(w.location.pathname) && matchMedia('(pointer:coarse) and (orientation:landscape)').matches && Math.min(screen.width, screen.height) <= 500 && W > 760;
    if (window.God) God.fit();
    if (!on && s.transform && R.classList.contains('god-on')) return;      // God.fit() has just drawn it smaller
    s.width = on ? '740px' : ''; s.height = on ? H / k + 'px' : ''; s.transform = on ? 'scale(' + k + ')' : ''; s.transformOrigin = on ? '0 0' : '';
  }
  addEventListener('resize', fit);
  /** A simulation opened from a key idea: the activities' look, and its lesson and quiz in the panel (lightkeeper/sims/core/night.js). Its colours come first, so the lab's own names win. */
  function night(w, d) {
    var L = function (u, first) { var l = d.createElement('link'); l.rel = 'stylesheet'; l.href = u; if (first) d.head.prepend(l); else d.head.appendChild(l); };
    L(ROOT + 'lightkeeper/tokens.css', true); L(ROOT + 'student/fonts.css', true); L(ROOT + 'lightkeeper/sims/core/night.css'); d.documentElement.classList.add('nt');
    w.addEventListener('load', function () { ['night-steps.js', 'night.js'].forEach(function (u) { var s = d.createElement('script'); s.async = false; s.src = ROOT + 'lightkeeper/sims/core/' + u; d.body.appendChild(s); }); });
  }
  function dress(f, w, d) {
    if (f === work) fit();
    if (f === work && w.location.href.indexOf(DASH) === 0) { var home = placeOf(w.location.href); w.location.replace('about:blank'); history.replaceState(null, '', '#' + home); return show(home); }      // a page in here sent itself to the dashboard, which is already open
    d.fr = true; var s = d.createElement('style'); s.textContent = css; d.head.appendChild(s); if (window.Steps) { var l = d.createElement('link'); l.rel = 'stylesheet'; l.href = ROOT + 'frame/steps-in.css'; d.head.appendChild(l); d.documentElement.classList.add('fr-steps'); if (/\/sims\/(?!radio)[\w-]+-lab\.html/.test(w.location.pathname) && /[#&]from=S\d/.test(w.location.hash)) night(w, d); } d.documentElement.classList.add('in-frame', 'fr-' + (f === dash ? 'dash' : (/\/(topic|skills|sims|questions)\//.exec(w.location.pathname) || [0, 'story'])[1]));
    function ready() {
      story(); if (f === work && !dash.getAttribute('src')) { hunt(dash); dash.src = first('home'); } if (f === work && at[0] === '~') { follow(placeOf(w.location.href) || at); front(work); } if (f === dash) { mapKeys(d); if (shown !== dash) paint(); godMode(); } mark(f); dim(f);
      if (d.body) { var o = new w.MutationObserver(function () { if (due) return; due = setTimeout(function () { due = 0; dim(f); }, 30); }), due = 0; o.observe(d.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'open', 'hidden'] }); eyes.set(d, o); }
    }
    if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', ready); else ready();
    function moved() { if (f !== shown || f === dash && at[0] === '~' && w.location.hash === left) return; var p = placeOf(w.location.href); if (p === 'home' && story()) return show(p); if (p && p !== at) { hush(w); follow(p); paint(); } mark(f); }
    /* a step of a revision session opens in a new tab outside the frame; in here it opens like any other page. The dashboard first moves to its own Plan, where Done is, and that is the way back */
    function tabs() { var tab = w.open; w.open = function (u) { var p = u && placeOf(new URL(u, w.location.href).href); if (!p) return tab.apply(w, arguments); setTimeout(function () { go(p, true); }, 60); return null; }; }
    if (f === dash) { if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', tabs); else tabs(); }      // once hub.js has put its own there
    ['pointerdown', 'keydown'].forEach(function (e) { w.addEventListener(e, function () { launch = ''; }, true); });
    w.addEventListener('hashchange', moved); var set = w.history.replaceState; w.history.replaceState = function () { set.apply(this, arguments); moved(); };
    w.addEventListener('pagehide', function () { hunt(f); });
    if (w.navigation) w.navigation.addEventListener('navigate', function (e) { if (e.cancelable && !e.hashChange && e.navigationType !== 'reload' && e.navigationType !== 'traverse' && send(f, e.destination.url)) e.preventDefault(); });
    d.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[href]'); if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || a.getAttribute('href')[0] === '#') return; if (send(f, a.href)) e.preventDefault(); else if (a.target === '_blank' && placeOf(a.href)) { e.preventDefault(); w.location.href = a.href; } });      // our own pages never open a second tab from here
  }
  /** Should this address open somewhere other than the frame that asked for it? */
  function send(f, url) {
    var u = new URL(url), p = placeOf(url); if (u.origin !== location.origin) return false;
    if (!p || /^~(teacher|index)/.test(p)) { location.href = url; return true; }      // the front page and the teacher view are other websites
    if (p[0] !== '~' && f === work || p[0] === '~' && f === dash) { go(p); return true; } return false;
  }
  function mark(f) { var w = win(f); if (w) { w.document.documentElement.dataset.quiet = tone(placeOf(w.location.href) || '') === 'quiet' ? 'on' : ''; } }
  /** Exam questions opened from the Map lead back to the key idea they were opened from. */
  function wayBack() { if (!origin) return; win(work).document.querySelectorAll('.parthead .backlink[href*="#exams/"]').forEach(function (a) { a.href = DASH + '#' + origin.p; a.lastChild.textContent = origin.name; }); }
  /** A Feedback box never stays open over another page or question: it would name the wrong one. */
  function hush(w) { var b = w.document.querySelector('dialog.cfb[open]'); if (b) b.close(); }
  /** The Map's list of every topic, which opens beside the galaxy only when it is asked for. */
  function mapList(on) { var w = win(dash), H = w.document.documentElement; if (H.classList.contains('fr-list') === on) return; H.classList.toggle('fr-list', on); w.dispatchEvent(new w.Event('resize')); mapButton(); }
  function mapButton() {
    var w = win(dash), d = w.document, H = d.documentElement; if (H.classList.contains('fr-list') && w.location.hash !== '#map') return mapList(false);
    var box = d.querySelector('.p-map .m-l'), core = box && box.querySelector('.gm-core'), b = box && box.querySelector('.fr-all'); if (!core) return;
    if (!b) { b = d.createElement('button'); b.type = 'button'; b.className = 'fr-all'; b.setAttribute('aria-label', 'All topics'); b.innerHTML = I('<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>') + 'All topics'; b.addEventListener('click', function () { mapList(!H.classList.contains('fr-list')); }); box.appendChild(b); }
    var on = String(H.classList.contains('fr-list')); if (b.getAttribute('aria-expanded') !== on) b.setAttribute('aria-expanded', on);
  }
  function mapKeys(d) {
    d.addEventListener('click', function (e) { if (d.documentElement.classList.contains('fr-list') && e.target.closest('.gm') && !e.target.closest('a,button,.gm-key')) mapList(false); });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !pop(d) && !d.querySelector('#ltDrawer.open,body.lt-open')) mapList(false); }, true);
  }
  function dim(f) { if (!win(f) || !win(f).document.body) return; if (f === shown) { look(f); paint(); if (f === work) wayBack(); else mapButton(); } if (f === dash && R.classList.contains('over') && !pop(win(dash).document) && !win(dash).document.body.classList.contains('lt-open')) unover(); }
  /** The pop-up open on a page, if there is one. */
  function pop(d) { return [].filter.call(d.querySelectorAll('.veil,.lkp-veil,dialog[open],[role=dialog]:not(#gview,#cview)'), function (x) { return x.offsetWidth && getComputedStyle(x).visibility !== 'hidden' && getComputedStyle(x).pointerEvents !== 'none'; })[0]; }
  /* a simulation behind one of the dashboard's pop-ups holds still */
  new MutationObserver(function () { var w = win(work), H = w && w.document && w.document.documentElement; if (H) H.classList.toggle('fr-quiet', R.classList.contains('over') && R.classList.contains('dim')); }).observe(R, { attributes: true, attributeFilter: ['class'] });
  function look(f) { if (R.classList.contains('over')) f = dash; var w = win(f); R.classList.toggle('dim', !!(w && w.document.body && pop(w.document))); }
  /** Show one of the dashboard's own pop-ups or its tools over the page that is open, without leaving that page. */
  function over() { if (shown === dash) return; R.classList.add('over'); win(dash).document.documentElement.classList.add('fr-over'); dash.hidden = false; }
  function unover() { if (!R.classList.contains('over')) return; var D = win(dash); if (D.document.body.classList.contains('lt-open')) D.LKT.close(); R.classList.remove('over'); win(dash).document.documentElement.classList.remove('fr-over'); dash.hidden = shown !== dash; if (shown !== dash) look(shown); }

  /* ---- buttons ---- */
  function press(sel) { var b = win(dash).document.querySelector(sel); if (b) b.click(); }
  function inDash(sel) { over(); press('#bar [data-act=me]'); press('.menu ' + sel); if (R.classList.contains('over')) { if (pop(win(dash).document)) R.classList.add('dim'); else unover(); } }
  /** The Feedback box, added to the pages that have none of their own (exam questions, story mode). */
  function feedback(w) {
    if (w.CosmosFeedback) return w.CosmosFeedback.open();
    var d = w.document, l = d.createElement('link'), s = d.createElement('script'); l.rel = 'stylesheet'; l.href = ROOT + 'lightkeeper/feedback.css'; s.src = ROOT + 'lightkeeper/feedback.js';
    l.onload = function () { d.head.appendChild(s); }; d.head.appendChild(l);
    s.onload = function () { w.CosmosFeedback.here(function () { var h = d.querySelector('#main h1,h1'), it = w.location.hash.split('/exam/')[1]; return { about: it ? 'question' : 'page', item: it || w.location.hash.slice(1), name: h ? h.textContent.trim() : d.title.replace(/^Cosmos · /, '') }; }); w.CosmosFeedback.open(); };
  }
  function closeMenu(e) { var m = $('.fmenu'); if (!m) return; var b = $('[data-do=me][aria-expanded=true]'); if (e && b) b.focus(); m.remove(); $('.fback').remove(); rail.querySelectorAll('[data-do=me]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); }); }
  function openMenu(b) {
    var S = (win(dash) || {}).Stu; if (!S) return setTimeout(function () { if (!$('.fmenu')) openMenu(b); }, 150);      // pressed before the page has loaded
    var m = document.createElement('div'), k = document.createElement('div'), yr = S.mine.examYear; m.className = 'fmenu'; k.className = 'fback'; k.onclick = function () { closeMenu(); }; b.setAttribute('aria-expanded', 'true');
    m.innerHTML = (HUB ? '<p class="who"><span></span></p>' : '<p class="who">Change student' + DEMO + '</p>' + CAST.map(function (c) { return '<button class="st" data-who="' + c[0] + '"' + (c[0] === S.id ? ' aria-current="true"' : '') + '><span>' + c[1] + '<small>' + c[able && story() ? 2 : 3] + '</small></span>' + (c[0] === S.id ? I('<path d="M5 12l5 5 9-10"/>') : '') + '</button>'; }).join('')) + (HUB ? '' : GOD ? '<button data-do="god">God mode</button><hr>' : '<hr>') + '<a class="only ph" href="#results/conf">Confidence</a><a class="only" href="#resources">Resources</a><a class="only" href="#plan">Plan</a><button class="only" data-do="tools">Tools</button>' + (able ? '<button class="only" data-do="story">Story<b>' + (story() ? 'On' : 'Off') + '</b></button>' : '') + '<hr class="only">' +
      '<button data-in="[data-act=target]">Target grade<b>' + (S.mine.target || '–') + '</b></button><button data-in="[data-act=examyear]">Exams<b>' + (yr ? 'Summer ' + yr : '–') + '</b></button><button data-in="[data-act=extra]">Extra time<b>' + (S.extra() ? S.extra() + '%' : 'None') + '</b></button><a href="#school">Covered in school</a><hr>' +
      '<a class="only ph" href="#about">About</a><button data-do="feedback">Feedback</button>' + (HUB ? '<p class="only sv">' + $('.sav').textContent + '</p>' : '');
    if (HUB) m.querySelector('.who span').textContent = S.who; rail.after(k, m); (m.querySelector('[aria-current]') || [].filter.call(m.querySelectorAll('a,button'), function (x) { return x.offsetWidth; })[0]).focus();
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('a,button'); if (!b) return; var d = b.dataset, was = !!$('.fmenu');
    closeMenu(); if (b.tagName === 'A') { e.preventDefault(); var to = b.getAttribute('href').slice(1), w = win(work); if (to === 'home' && w && w.document.querySelector('#gview.open,#cview.open')) w.show(null); return go(to === 'map' && !/^map/.test(at) ? lastMap : to); }
    if (d.do === 'me') { if (!was) openMenu(b); }
    if (d.who) change(d.who);
    if (d.in) inDash(d.in);
    if (d.do === 'tools') { var w = win(shown); if (w.LKT) { if (w.document.body.classList.contains('lt-open')) w.LKT.close(); else w.LKT.open(0); } else if (R.classList.contains('over')) unover(); else { over(); win(dash).LKT.open(0); } }
    if (d.do === 'god') { if (window.God) God.toggle(); else becomeGod(); }
    if (d.do === 'feedback') feedback(win(shown));
    if (d.do === 'story') { story(!story()); go('home'); }
  });
  /** Another made-up student, started clean at their own Home (John, 2 Jan 2027: this is how the demo moves from scene to scene). The one already here just goes Home, with their work kept. */
  function change(id) {
    if (id === win(dash).Stu.id && id !== 'sam') return go('home');      // a first visit is new every time (John, 2 Jan)
    try { sessionStorage.setItem('cosmos-fresh', id); } catch (e) {}
    location.href = location.pathname + '?as=' + id + '&story=' + (story() ? 'on' : 'off') + (/[?&]built/.test(location.search) ? '&built' : '');
  }
  /* ---- God mode (demo only; John, 28 Dec): a made-up student whose grades and progress are set in a panel beside the page. god.js and god.css are fetched only for that student ---- */
  /** Carry on with the last God mode, or start one as a copy of this student. */
  function becomeGod() { var w = win(dash); try { if (!localStorage.getItem('cs-god-set')) localStorage.setItem('cs-god-set', JSON.stringify(w.StudentDemo.copy(w.Stu.id))); sessionStorage.removeItem('cosmos-god-shut'); } catch (e) {} location.href = location.pathname + '?as=god' + (/[?&]built/.test(location.search) ? '&built' : ''); }
  function godMode() {
    var w = win(dash); if (HUB || godMode.on || !w || !w.Stu || w.Stu.id !== 'god') return; godMode.on = true;
    var b = document.createElement('button'), l = document.createElement('link'), s = document.createElement('script'); b.dataset.do = 'god'; b.className = 'off gd'; b.innerHTML = I('<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="3"/><circle cx="8" cy="17" r="3"/>') + 'God mode'; b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', 'god'); rail.querySelector('[data-do=tools]').before(b); R.classList.add('god-is');
    l.rel = 'stylesheet'; l.href = 'god.css'; s.src = 'god.js'; l.onload = function () { document.body.appendChild(s); }; document.head.appendChild(l);
    /** What god.js needs from the frame. */
    window.Frame = { dash: dash, work: work, win: win, button: b, story: story, place: function () { return at; }, shown: function () { return shown; }, home: function () { return ROOT + storyHome().slice(1); }, resize: fit,
      /** Load the dashboard again from the start, as after choosing another student to copy. */
      again: function () { var p = at[0] === '~' ? 'home' : at, W = win(dash); hunt(dash); if (QUICK) W.History.prototype.replaceState.call(W.history, null, '', first(p)); W.location.reload(); } };
  }
  /* the strip along the top of every activity: a preview, only with ?steps=on, for that tab (steps.js, 2 Jan 2027; John hasn't seen it yet) */
  try { var st0 = (/[?&]steps=(on|off)\b/.exec(location.search) || [])[1]; if (st0) sessionStorage.setItem('cosmos-steps', st0); if (!HUB && sessionStorage.getItem('cosmos-steps') === 'on') {
    window.Steps = { dash: dash, work: work, stage: $('#stage'), DASH: DASH, win: win, go: go, placeOf: placeOf, at: function () { return at; }, shown: function () { return shown; }, origin: function () { return origin; }, on: function () { return !!win(shown); } };
    var s1 = document.createElement('link'), s2 = document.createElement('script'); s1.rel = 'stylesheet'; s1.href = 'steps.css'; s2.src = 'steps.js'; document.head.appendChild(s1); document.body.appendChild(s2); } } catch (e) {}
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(e); });
  /* in the demo, the student's name stays clear and opens its menu even behind a pop-up or a story moment, such as Sam's opening, so the next student is always one press away (frame.css, .demo) */
  if (!HUB) R.classList.add('demo');
  $('.rail').addEventListener('click', function (e) { if (R.classList.contains('dim')) { var w = win(R.classList.contains('over') ? dash : shown), v = pop(w.document); if (!v || !HUB && !v.close && !v.classList.contains('veil') && e.target.closest('[data-do=me]')) return; if (v.close) v.close(); else if (v.classList.contains('veil')) v.click(); else v.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); } }, true);
  addEventListener('popstate', function (e) { var p = here(); from = (e.state || {}).from || 'map'; origin = (e.state || {}).origin || null; if (HUB) {} else if (p === 'home') story(false); else if (/home-7\.html/.test(p)) story(true); if (p !== at) show(p); });

  /* signed in: is it saved? Said in the menu, because the dashboard's own bar is put away (the words are hub.js's) */
  if (HUB) (function () { var e = $('.sav'), say = function (x) { x = x && x.waiting !== undefined ? x : HUB.status(); e.textContent = x.readOnly ? 'Not saving' : x.problem ? 'Not saved yet' : x.waiting ? 'Saving…' : x.refused ? x.refused + ' not saved' : 'Saved'; e.classList.toggle('no', !!(x.problem || x.refused)); }; HUB.watch(say); say(); })();

  story();
  (QUICK ? { then: function (f) { f(QUICK.css); } } : fetch('inside.css').then(function (r) { return r.text(); })).then(function (t) { css = t; if (!story() && /home-7\.html/.test(here())) history.replaceState(null, '', '#home'); var p = here(); from = (history.state || {}).from || 'map'; origin = (history.state || {}).origin || null; if (p[0] !== '~') hunt(dash); at = ''; show(p); });

  /* ---- files kept on this computer (tools/quick/worker.js): a new version is used at once if nothing has been touched yet, otherwise at the next choice from the menu, when the page changes anyway ---- */
  if (QUICK && 'serviceWorker' in navigator) (function () {
    var sw = navigator.serviceWorker, had = sw.controller, asked = false, stale = false, going = false, reg = null, KEY = 'cosmos-switched';
    function untouched() { return !(navigator.userActivation && navigator.userActivation.hasBeenActive); }
    function take(r) { if (!r.waiting || !had || !untouched() || Date.now() - (sessionStorage.getItem(KEY) || 0) < 15000) return; asked = true; r.waiting.postMessage('switch'); }
    sw.addEventListener('controllerchange', function () { if (!had) return; if (going) return location.reload(); if (asked && untouched()) { sessionStorage.setItem(KEY, Date.now()); location.reload(); } else stale = true; });
    rail.addEventListener('click', function (e) { var a = e.target.closest('a[data-p]'); if (!a || going || !stale && !(had && reg && reg.waiting)) return;      // stale: another tab has moved on to a newer version
      e.preventDefault(); e.stopImmediatePropagation(); location.hash = a.dataset.p; if (stale) return location.reload();
      going = true; reg.waiting.postMessage('switch'); setTimeout(function () { location.reload(); }, 4000); }, true);
    function begin() {
      sw.register(new URL('../../sw.js', location.href), { updateViaCache: 'none' }).then(function (r) {
        reg = r; take(r); r.addEventListener('updatefound', function () { var n = r.installing; n.addEventListener('statechange', function () { if (n.state === 'installed') take(r); }); });
        var net = navigator.connection || {}; if (!net.saveData && !/2g|3g/.test(net.effectiveType || '')) sw.ready.then(function (r) { setTimeout(function () { r.active.postMessage('soon'); }, 1500); });
      }).catch(function () {});      // blocked here (a private window, or inside another website): everything works without it
    }
    if (had) begin(); else (function wait() { var w = win(dash); if (w && w.Later && w.Later.here()) begin(); else setTimeout(wait, 300); })();      // the first visit: only after the website itself has arrived
  })();
})();
