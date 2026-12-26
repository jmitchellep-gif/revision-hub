/* The Feedback box, one copy for the whole website. Look: feedback.css. How it saves: docs/hub.md, "Feedback".

   A page adds feedback.css and this file, a button with data-feedback anywhere it likes, and says what is on screen:
     CosmosFeedback.here(function () { return { about: 'question', item: 'S51-03#2', name: 'Question 3 of 10, Atoms and isotopes' }; });
       about  'question' or 'page'
       item   the exact question or part id, with # and the version of its numbers if it has versions; for a page, a short id of its own
       name   the same thing in plain words, which the student sees
   Pages on a dark background put data-feedback-theme="dark" on <html>. Without here(), the box offers the page by its title.

   A student can also rate a question's difficulty from 1 to 5, and point to the exact spot. The spot is saved as a place on the page
   ("picture|main/2/1|40|60": what it is, the way to it, how far across and down), never as a picture or any words, so no name or answer goes with it.
   Opening the page with ?spot=<that> puts a pin on it. A page only a teacher opens needs just this file and feedback.css for that.

   What the student answered is never read or sent. Inside the hub, live.js notices lk-feedback and queues it for the school
   Sheet; anywhere else nothing is sent, and the box says so. */
window.CosmosFeedback = (function () {
  'use strict';
  var ALL = [['hard', 'Too hard'], ['confusing', 'Unclear'], ['wrong', 'Wrong'], ['display', 'Not displaying properly']], WHY = { question: ALL, page: ALL, general: [] };
  var WHAT = { option: 'An answer option', stem: 'The question', graph: 'The graph', picture: 'The picture', table: 'The table', box: 'The answer box', button: 'A button', explain: 'The explanation', heading: 'The heading', text: 'The text' };
  var PIN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s7-7.2 7-12.5A7 7 0 0 0 5 9.5C5 14.8 12 22 12 22z"/><circle cx="12" cy="9.5" r="2.5"/></svg>';
  var where = null, box = null, draft = null;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function now() { var w = null; try { w = where && where(); } catch (e) { console.error(e); } return w || { about: 'page', item: '', name: document.title.replace(/^Cosmos · /, '') }; }
  /** The page's address without anything after a ?, which can name a demo student. */
  function address() { return (location.pathname + location.hash).slice(0, 160); }
  function el(q) { return box.querySelector(q); }

  /** Who it goes to, said honestly for each place the website can be open. */
  function fate() {
    var h = window.COSMOS_HUB; if (!h) return 'Demo: nothing is sent';
    return h.status().readOnly ? 'Looking only: nothing is sent' : 'Goes to your teacher ' + (draft && draft.anon ? 'without' : 'with') + ' your name';
  }
  function reasons() {
    el('.cfb-why').innerHTML = WHY[draft.about].map(function (r) { return '<button type="button" data-why="' + r[0] + '" aria-pressed="' + (draft.why.indexOf(r[0]) >= 0) + '">' + r[1] + '</button>'; }).join('');
    el('.cfb-why').hidden = !WHY[draft.about].length;
    el('.cfb-name').textContent = draft.about === 'general' ? 'The whole website' : draft.at.name;
    var here = draft.about !== 'general', s = draft.spot;
    el('.cfb-spot').hidden = !here; el('.cfb-spot').innerHTML = '<button type="button" class="cfb-point">' + PIN + (s ? WHAT[s.split('|')[0]] : 'Point to the spot') + '</button>' + (s ? '<button type="button" class="cfb-clear">Remove</button>' : '');
    el('.cfb-rate').hidden = draft.about !== 'question'; [].forEach.call(box.querySelectorAll('[data-rate]'), function (b) { b.setAttribute('aria-pressed', +b.dataset.rate === draft.rating); });
    [].forEach.call(box.querySelectorAll('[data-about]'), function (b) { b.setAttribute('aria-checked', b.dataset.about === draft.about); b.tabIndex = b.dataset.about === draft.about ? 0 : -1; });
    ready();
  }
  function ready() { el('.cfb-send').disabled = !(draft.text.trim() || draft.about !== 'general' && (draft.why.length || draft.about === 'question' && draft.rating)); }

  /** still: the page changed while a spot was being chosen, and the comment is about the one before. */
  function open(still) {
    var at = still ? draft.at : now(), same = draft && draft.at.item === at.item && draft.at.name === at.name;
    if (!same) draft = draft && draft.about === 'general' ? { at: at, about: 'general', why: [], text: draft.text, page: address() } : { at: at, about: at.about, why: [], text: '', page: address() };     // closed by mistake: what was written is still there, but never moves to another question
    if (box) box.remove();
    box = document.createElement('dialog'); box.className = 'cfb'; box.setAttribute('aria-labelledby', 'cfbTitle');
    box.innerHTML = '<form><h2 id="cfbTitle">Feedback</h2>' +
      '<div class="cfb-seg" role="radiogroup" aria-labelledby="cfbTitle"><button type="button" role="radio" data-about="' + at.about + '">This ' + at.about + '</button><button type="button" role="radio" data-about="general">General</button></div>' +
      '<div class="cfb-at"><p class="cfb-name"></p><div class="cfb-spot"></div></div><div class="cfb-why" role="group" aria-label="What is wrong"></div>' +
      '<div class="cfb-rate" role="group" aria-label="Difficulty, 1 is easy and 5 is hard"><b>Difficulty</b><span>Easy</span>' + [1, 2, 3, 4, 5].map(function (n) { return '<button type="button" data-rate="' + n + '">' + n + '</button>'; }).join('') + '<span>Hard</span></div>' +
      '<label><span>Details</span><textarea rows="2" maxlength="500">' + esc(draft.text) + '</textarea></label>' +
      '<label class="cfb-anon"><input type="checkbox"' + (draft.anon ? ' checked' : '') + '>Send without my name</label>' +
      '<p class="cfb-fate" role="status">' + fate() + '</p><div class="cfb-foot"><button type="button" class="cfb-cancel">Cancel</button><button type="submit" class="cfb-send">Send</button></div></form>';
    // the page underneath listens for keys and clicks of its own
    ['click', 'keydown', 'keyup', 'input', 'pointerdown', 'pointerup', 'pointermove'].forEach(function (n) { box.addEventListener(n, function (e) { e.stopPropagation(); }); });
    var pressed = null;
    box.addEventListener('pointerdown', function (e) { pressed = e.target; });
    box.addEventListener('click', function (e) {
      if (e.target === box) { if (pressed === box) box.close(); return; }     // not when text is selected by dragging out of the box
      var b = e.target.closest('button'); if (!b) return;
      if (b.classList.contains('cfb-cancel')) { draft = null; box.close(); }
      else if (b.classList.contains('cfb-point')) point();
      else if (b.classList.contains('cfb-clear')) { draft.spot = ''; reasons(); el('.cfb-point').focus(); }
      else if (b.dataset.rate) { draft.rating = draft.rating === +b.dataset.rate ? 0 : +b.dataset.rate; reasons(); }
      else if (b.dataset.about) { draft.about = b.dataset.about; reasons(); }
      else if (b.dataset.why) { var i = draft.why.indexOf(b.dataset.why); if (i < 0) draft.why.push(b.dataset.why); else draft.why.splice(i, 1); b.setAttribute('aria-pressed', i < 0); ready(); }
    });
    box.addEventListener('keydown', function (e) {
      if (/^Arrow/.test(e.key) && e.target.dataset.about) { e.preventDefault(); draft.about = draft.about === 'general' ? draft.at.about : 'general'; reasons(); el('[aria-checked=true]').focus(); }
    });
    el('textarea').addEventListener('input', function () { draft.text = this.value; ready(); });
    el('.cfb-anon input').addEventListener('change', function () { draft.anon = this.checked; el('.cfb-fate').textContent = fate(); });
    el('form').addEventListener('submit', function (e) { e.preventDefault(); send(); });
    document.body.appendChild(box); reasons(); box.showModal(); el('[aria-checked=true]').focus();
  }

  function send() {
    if (el('.cfb-send').disabled) return;
    var h = window.COSMOS_HUB, live = h && !h.status().readOnly, general = draft.about === 'general';
    if (live) localStorage.setItem('lk-feedback', JSON.stringify([{ about: draft.about, item: draft.at.item, name: draft.at.name, why: general ? [] : draft.why, rating: draft.about === 'question' && draft.rating || undefined, spot: !general && draft.spot || undefined, text: draft.text.trim(), page: draft.page, screen: innerWidth + ' × ' + innerHeight, anon: !!draft.anon }]));
    var unnamed = draft.anon; draft = null;
    box.innerHTML = '<div class="cfb-done" role="status"><h2 tabindex="-1">Thank you</h2><p>' + (live ? 'Your feedback is on its way to your teacher' + (unnamed ? ', without your name.' : '.') : fate() + '.') + '</p><div class="cfb-foot"><span></span><button type="button" class="cfb-ok">Done</button></div></div>';
    el('.cfb-ok').onclick = function () { box.close(); }; el('.cfb-ok').focus();
  }

  /* ---- the exact spot ---- */
  function find(path) {
    var m = /^f:(\w+):(\w*)$/.exec(path), e;
    if (m) return document.querySelector('[data-f="' + m[1] + '"]' + (m[2] ? '[data-i="' + m[2] + '"]' : ''));     // options are in a different order for each student, but keep their own number
    if (path === 'stem') return document.querySelector('.stem');
    if (path === 'graph') return document.querySelector('.gfx,.card .graph,.card svg');
    m = path.split('/'); e = m[0] === 'body' ? document.body : document.getElementById(m[0]);
    for (var i = 1; e && i < m.length; i++) e = e.children[+m[i]];
    return e || null;
  }
  /** What is under the pointer, and the way to it. Only places are kept: no words from the page. */
  function spotAt(x, y) {
    var e = document.elementFromPoint(x, y); if (!e || e === document.documentElement) e = document.body;
    var q = function (s) { return e.closest(s); }, t = q('[data-f]'), what, path = '', n;
    if (t && /^\w+$/.test(t.dataset.f) && /^\w*$/.test(t.dataset.i || '')) { what = t.dataset.i ? 'option' : 'box'; path = 'f:' + t.dataset.f + ':' + (t.dataset.i || ''); }
    else if (t = q('.stem')) { what = 'stem'; path = 'stem'; }
    else if (t = q('.gfx')) { what = 'graph'; path = 'graph'; }
    else if ((t = q('button,[role=button],a[href]')) && !t.querySelector('h1,h2,h3,p,img')) what = 'button';
    else if (t = q('svg,canvas,img,video')) what = 'picture';
    else if (t = q('td,th')) what = 'table';
    else if (t = q('input,textarea,select')) what = 'box';
    else if (t = q('h1,h2,h3,h4')) what = 'heading';
    else { t = q('p,li,dt,dd,label,figcaption') || e; what = 'text'; }
    if (q('.say,.why')) what = 'explain';
    if (!path && draft.at.about === 'question') path = '-';      // a question is opened for the teacher on a page of its own, built differently: only the places above are on both
    if (!path) {
      for (n = t, path = []; n && n !== document.body; n = n.parentElement) { if (/^[A-Za-z][\w-]{0,30}$/.test(n.id) && document.getElementById(n.id) === n) { path.unshift(n.id); break; } path.unshift([].indexOf.call(n.parentElement.children, n)); }
      if (!n || n === document.body) path.unshift('body');
      path = path.join('/');
    }
    var r = t.getBoundingClientRect(), pc = function (v, a, w) { return Math.max(0, Math.min(100, Math.round(w ? (v - a) / w * 100 : 0))); };
    return { el: t, spot: what + '|' + path + '|' + pc(x, r.left, r.width) + '|' + pc(y, r.top, r.height) };
  }
  function layer(cls) { var d = document.createElement('div'); d.className = cls; document.body.appendChild(d); return d; }
  /** The box steps aside until a place is clicked, tapped or chosen with the arrow keys and Enter. The page underneath hears nothing, but can still be scrolled. */
  function point() {
    var on = 'pointerdown pointerup pointermove mousedown mouseup mousemove touchstart touchmove touchend click dblclick contextmenu keydown keyup keypress'.split(' '), down = null, over = false, keyed = null;
    box.close(); var ring = layer('cfb cfb-ring'), bar = layer('cfb cfb-bar'); bar.innerHTML = '<b>Choose the spot</b><button type="button">Cancel</button>'; ring.hidden = true; document.documentElement.classList.add('cfb-picking');
    function end(spot, still) {
      if (over) return; over = true; ring.remove(); bar.remove(); document.documentElement.classList.remove('cfb-picking'); removeEventListener('hashchange', left); removeEventListener('scroll', hide, true);
      setTimeout(function () { on.forEach(function (n) { removeEventListener(n, hear, true); }); }, 450);     // the click that belongs to this press still arrives: it is neither the page's nor the box's
      if (spot) draft.spot = spot; open(still); el('.cfb-point').focus();
    }
    function left() { end('', true); }     // another page has opened underneath
    function hide() { if (keyed) ringOn(keyed); else ring.hidden = true; }
    function ringOn(e) { var r = e.getBoundingClientRect(); ring.hidden = false; ring.style.cssText = 'left:' + (r.left - 4) + 'px;top:' + (r.top - 4) + 'px;width:' + (r.width + 8) + 'px;height:' + (r.height + 8) + 'px'; }
    function middle(e) { var r = e.getBoundingClientRect(); return spotAt(r.left + r.width / 2, r.top + r.height / 2); }
    /** The next place for the arrow keys: everything a pointer could choose, in the order of the page. */
    function step(by) {
      var l = [].filter.call(document.querySelectorAll('.stem,.gfx,[data-f],h1,h2,h3,p,li,td,img,svg,canvas,button,input'), function (e) { var r = e.getBoundingClientRect(); return r.width > 20 && r.height > 10 && !e.closest('.cfb') && !(e.parentElement && e.parentElement.closest('.stem,.gfx,[data-f],button,svg,p')) && getComputedStyle(e).visibility !== 'hidden'; }), i = l.indexOf(keyed);
      keyed = l[i < 0 ? (by > 0 ? 0 : l.length - 1) : Math.max(0, Math.min(l.length - 1, i + by))]; if (!keyed) return;
      keyed.scrollIntoView({ block: 'nearest' }); setTimeout(function () { if (!over && keyed) ringOn(keyed); }, 60);
    }
    function hear(e) {
      e.stopImmediatePropagation();
      if (over) { if (e.cancelable && !/^(key|pointer)/.test(e.type)) e.preventDefault(); return; }
      var mine = bar.contains(e.target), t = e.target.closest ? e.target : document.body;
      if (/^(mouse|click|dbl|context|touchend|keypress)/.test(e.type) && e.cancelable && !mine) e.preventDefault();
      if (e.type === 'touchstart' && !mine && e.cancelable && t.closest('input,select,textarea,canvas,[role=slider]')) e.preventDefault();      // a slider would move; anywhere else a swipe still scrolls
      if (e.type === 'keydown') {
        if (e.key === 'Tab') { keyed = null; ring.hidden = true; return; }
        if (!/^Page/.test(e.key)) e.preventDefault();
        if (e.key === 'Escape') end('');
        else if (/^Arrow/.test(e.key)) step(/Down|Right/.test(e.key) ? 1 : -1);
        else if (e.key === 'Enter' || e.key === ' ') { var a = keyed || document.activeElement; if (!keyed && mine) end(''); else if (a && a !== document.body) end(middle(a).spot); }
      } else if (e.type === 'click' && mine) end('');
      else if (mine) { keyed = null; hide(); }
      else if (e.type === 'pointermove' && e.pointerType === 'mouse') { keyed = null; ringOn(spotAt(e.clientX, e.clientY).el); }
      else if (e.type === 'pointerdown') { down = [e.clientX, e.clientY]; ringOn(spotAt(e.clientX, e.clientY).el); }
      else if (e.type === 'pointerup' && down && Math.abs(e.clientX - down[0]) + Math.abs(e.clientY - down[1]) < 12) end(spotAt(e.clientX, e.clientY).spot);
    }
    on.forEach(function (n) { addEventListener(n, hear, { capture: true, passive: false }); }); addEventListener('hashchange', left); addEventListener('scroll', hide, true); bar.querySelector('button').focus({ preventScroll: true });
  }
  /** Opened from a comment: a pin on the spot the student pointed to, once that part of the page is there. */
  function pinned() {
    var m = /^(\w+)\|([\w\/:-]{1,90})\|(\d{1,3})\|(\d{1,3})$/.exec(new URLSearchParams(location.search).get('spot') || ''), tries = 0, pin, e; if (!m || !WHAT[m[1]]) return;
    var put = function () { if (!e.isConnected) { pin.remove(); return clearInterval(again); } var r = e.getBoundingClientRect(); pin.style.left = r.left + r.width * m[3] / 100 + 'px'; pin.style.top = r.top + r.height * m[4] / 100 + 'px'; }, again;
    (function look() {
      e = find(m[2]); if (!e || !e.getClientRects().length) { if (tries++ < 60) setTimeout(look, 200); return; }
      e.scrollIntoView({ block: 'center' }); pin = layer('cfb-pin'); pin.setAttribute('role', 'img'); pin.setAttribute('aria-label', 'The spot in the comment'); pin.innerHTML = PIN; put();
      addEventListener('scroll', put, true); addEventListener('resize', put); again = setInterval(put, 400);
    })();
  }
  if (document.readyState === 'complete') pinned(); else addEventListener('load', pinned);

  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-feedback]'); if (b) { e.preventDefault(); e.stopPropagation(); open(); } }, true);
  return { here: function (f) { where = f; }, open: open };
})();
