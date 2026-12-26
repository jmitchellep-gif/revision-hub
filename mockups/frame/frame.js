/* One frame for every page. The menu is drawn once. #dash keeps the student dashboard loaded all the time; #work shows
   whatever is a page of its own (exam questions, core skills, simulations, story mode).
   The address after # is the place: "map/2/S15" is the dashboard's own address; "~lightkeeper/topic/electricity.html?…#S15/exam" is another page. */
(function () {
  'use strict';
  var R = document.documentElement, $ = function (s) { return document.querySelector(s); }, dash = $('#dash'), work = $('#work'), rail = $('#rail');
  var ROOT = new URL('../', location.href).href, DASH = ROOT + 'student/dashboard.html', q = new URLSearchParams(location.search).get('as');
  var css = '', at = 'home', from = 'map', shown = dash, timer = {}, eyes = new WeakMap();
  function I(d) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + d + '</svg>'; }
  var MENU = [['home', 'Home', '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>'], ['map', 'Map', '<path d="M12 12a2 2 0 1 0 .1 0M12 7c5-1 8 3 7 7M12 17c-5 1-8-3-7-7M8 5c4-3 10-2 13 3M16 19c-4 3-10 2-13-3"/>'], ['exams', 'Exams', '<path d="M6 3h9l4 4v14H6zM9 11h7M9 15h7"/>'],
    ['resources', 'Resources', '<path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v14"/>', 1], ['plan', 'Plan', '<path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4"/>', 1], ['results', 'My results', '<path d="M5 20v-7M12 20V5M19 20v-11"/>']];
  var LOGO = '<svg viewBox="0 0 52 44" aria-hidden="true"><ellipse cx="26" cy="22" rx="23" ry="10" fill="none" stroke-width="2.5" transform="rotate(-22 26 22)" stroke-dasharray="52 9"/><circle cx="26" cy="22" r="5.5" fill="currentColor" stroke="none"/></svg>';
  rail.innerHTML = '<a class="logo" href="#home" aria-label="Cosmos">' + LOGO + '</a>' + MENU.map(function (m) { return '<a href="#' + m[0] + '" data-p="' + m[0] + '"' + (m[3] ? ' class="off"' : '') + '>' + I(m[2]) + m[1] + '</a>'; }).join('') +
    '<span class="gap"></span><button data-do="tools" class="off">' + I('<path d="M6 3h12v18H6zM9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01"/>') + 'Tools</button><button data-do="story" class="off" aria-pressed="false"><span class="sw"></span>Story</button>' +
    '<button data-do="me" class="off" aria-expanded="false"><span class="av"></span><span class="nm"></span></button><button data-do="me" class="more" aria-expanded="false">' + I('<path d="M4 7h16M4 12h16M4 17h16"/>') + 'More</button>';

  function win(f) { try { void f.contentWindow.document; return f.contentWindow; } catch (e) { return null; } }
  function key(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} }

  /** Story on or off is the student's choice, so the frame holds it: a page opening for a new made-up student turns lk-game on by itself. */
  var chose = key('lk-game') === 'on';
  function story(v) { if (v !== undefined) chose = v; key('lk-game', chose ? 'on' : 'off'); return chose; }
  function storyHome() { var id = (win(dash).Stu || {}).id || q || 'chloe'; return '~lightkeeper/home-7.html?student=' + ({ sam: 'new', leo: 'halfway', maya: 'ready', ella: 'evidence' }[id] || 'discovering') + '&as=' + id; }

  /* ---- places ---- */
  function placeOf(url) {
    var u = new URL(url, location.href); if (u.origin + u.pathname === DASH) return u.hash.slice(1) || 'home';
    return u.href.indexOf(ROOT) === 0 && !/^frame\//.test(u.href.slice(ROOT.length)) ? '~' + u.href.slice(ROOT.length) : null;
  }
  function here() { return decodeURI(location.hash.slice(1)) || 'home'; }
  /** Go to a place, as a new step for the browser's Back button. */
  function go(p) { if (p === 'home' && story()) p = storyHome(); if (p === at) return show(p); history.pushState(null, '', '#' + p); show(p); }
  function show(p) {
    var before = at; at = p;
    if (p[0] !== '~') {
      var w = win(dash); if (w && w.location.href.indexOf(DASH) === 0) { if ((w.location.hash.slice(1) || 'home') !== p) w.location.replace(w.location.href.split('#')[0] + '#' + p); } else dash.src = DASH + (q ? '?as=' + q : '') + '#' + p;
      front(dash);
    } else {
      if (before[0] !== '~') from = section(before); var url = ROOT + p.slice(1), ww = win(work);
      if (ww && ww.location.href === url) front(work);
      else if (ww && ww.location.href.split('#')[0] === url.split('#')[0]) { ww.location.replace(url); front(work); }
      else { try { sessionStorage.setItem('cosmos-home', DASH); } catch (e) {} hunt(work); (ww || work.contentWindow).location.replace(url); }      // the page before stays on screen until this one is ready
    }
    paint();
  }
  function front(f) { shown = f; dash.hidden = f !== dash; work.hidden = f !== work; look(f); }

  /* ---- the menu ---- */
  function section(p) {
    if (p[0] === '~') return /home-7|moment|rocket|artefact|card\.html|chart/.test(p) ? 'home' : /\/topic\/|\/test\.html|paper/.test(p) ? 'exams' : from;
    var s = p.split('/')[0]; return s === 'run' ? from : /^(star|topic|topics|skills)$/.test(s) ? 'map' : s;
  }
  function tone(p) {
    if (p === 'run' || /\/topic\/.*#(.*\/exam\/.|go\/|paper|review)|\/topic\/(test|paper)\.html/.test(p) || /#diagnostic/.test(p)) return 'quiet';
    return /^map/.test(p) || /home-7|moment|rocket|artefact|card\.html|chart/.test(p) ? 'galaxy' : '';
  }
  function paint() {
    var s = section(at); if (at !== 'run' && at[0] !== '~') from = s; R.dataset.tone = tone(at);
    rail.querySelectorAll('[data-p]').forEach(function (a) { if (a.dataset.p === s) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }); rail.querySelector('.more').classList.toggle('on', s === 'resources' || s === 'plan');
    var st = rail.querySelector('[data-do=story]'), w = win(dash), who = w && w.Stu && w.Stu.who || ''; st.setAttribute('aria-pressed', story());
    rail.querySelector('.nm').textContent = who; rail.querySelector('.av').textContent = who.charAt(0);
  }

  /* ---- the pages inside ---- */
  /** A new page is arriving in this frame: dress it as soon as its head is there, before anything is drawn. */
  function hunt(f) { clearInterval(timer[f.id]); var old = win(f) && win(f).document; timer[f.id] = setInterval(function () { var w = win(f), d = w && w.document; if (!d || d === old && d.fr || !d.head || w.location.href === 'about:blank' || d.fr) return; clearInterval(timer[f.id]); dress(f, w, d); }, 4); }
  function dress(f, w, d) {
    d.fr = true; var s = d.createElement('style'); s.textContent = css; d.head.appendChild(s); d.documentElement.classList.add('in-frame', 'fr-' + (f === dash ? 'dash' : (/\/(topic|skills|sims)\//.exec(w.location.pathname) || [0, 'story'])[1]));
    function ready() {
      story(); if (f === work && !dash.getAttribute('src')) { hunt(dash); dash.src = DASH + (q ? '?as=' + q : '') + '#home'; } if (f === work && at[0] === '~') { at = placeOf(w.location.href) || at; front(work); } mark(f); paint(); dim(f);
      if (d.body) { var o = new MutationObserver(function () { dim(f); }); o.observe(d.body, { childList: true }); eyes.set(d, o); }
    }
    if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', ready); else ready();
    w.addEventListener('hashchange', function () { if (f !== shown) return; var p = placeOf(w.location.href); if (p && p !== at) { at = p; history.replaceState(null, '', '#' + p); paint(); } mark(f); });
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
  function dim(f) { if (f === shown) look(f); }
  function look(f) { var w = win(f); R.classList.toggle('dim', !!(w && w.document.querySelector('body>.veil,body>.lkp-veil'))); }

  /* ---- buttons ---- */
  function press(sel) { var b = win(dash).document.querySelector(sel); if (b) b.click(); }
  function inDash(sel) { if (at[0] === '~') go('results'); press('#bar [data-act=me]'); press('.menu ' + sel); }
  function closeMenu() { var m = $('.fmenu'); if (!m) return; m.remove(); $('.fback').remove(); rail.querySelectorAll('[data-do=me]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); }); }
  function openMenu(b) {
    var S = win(dash).Stu, m = document.createElement('div'), k = document.createElement('div'), yr = S.mine.examYear; m.className = 'fmenu'; k.className = 'fback'; k.onclick = closeMenu; b.setAttribute('aria-expanded', 'true');
    m.innerHTML = '<a class="only" href="#resources">Resources</a><a class="only" href="#plan">Plan</a><button class="only" data-do="tools">Tools</button><button class="only" data-do="story">Story<b>' + (story() ? 'On' : 'Off') + '</b></button><hr class="only">' +
      '<button data-in="[data-act=target]">Target grade<b>' + (S.mine.target || '–') + '</b></button><button data-in="[data-act=examyear]">Exams<b>' + (yr ? 'Summer ' + yr : '–') + '</b></button><button data-in="[data-act=extra]">Extra time<b>' + (S.extra() ? S.extra() + '%' : 'None') + '</b></button><a href="#school">Covered in school</a><hr>' +
      '<a href="#about">About</a><button data-do="feedback">Feedback</button><hr class="desk"><p class="desk">Menu position</p><div class="fseg desk" role="group" aria-label="Menu position">' + ['left', 'top', 'bottom'].map(function (x) { return '<button data-side="' + x + '" aria-pressed="' + (R.dataset.side === x) + '">' + x[0].toUpperCase() + x.slice(1) + '</button>'; }).join('') + '</div>';
    document.body.append(k, m); m.querySelector('a,button').focus();
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('a,button'); if (!b) return; var d = b.dataset, was = !!$('.fmenu');
    if (d.side) { R.dataset.side = d.side; key('cs-frame-side', d.side); b.parentNode.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); return; }
    closeMenu(); if (b.tagName === 'A') { e.preventDefault(); return go(b.getAttribute('href').slice(1)); }
    if (d.do === 'me') { if (!was) openMenu(b); }
    if (d.in) inDash(d.in);
    if (d.do === 'tools') { var w = win(shown); if (w.LKT) w.LKT.open(0); else { var t = w.document.querySelector('[data-act=tools],[data-tool]'); if (t) t.click(); } }
    if (d.do === 'feedback') { var x = win(shown).document.querySelector('[data-feedback]'); if (x) x.click(); else press('[data-feedback]'); }
    if (d.do === 'story') { story(!story()); go('home'); }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
  $('.rail').addEventListener('click', function () { if (R.classList.contains('dim')) { var v = win(shown).document.querySelector('body>.veil'); if (v) v.click(); } }, true);
  addEventListener('popstate', function () { var p = here(); if (p !== at) show(p); });

  story();
  fetch('inside.css').then(function (r) { return r.text(); }).then(function (t) { css = t; var p = here(); if (p[0] !== '~') hunt(dash); at = ''; show(p); });
})();
