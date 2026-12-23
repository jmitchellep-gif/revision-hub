/* The Feedback box, one copy for the whole website. Look: feedback.css. How it saves: docs/hub.md, "Feedback".

   A page adds feedback.css and this file, a button with data-feedback anywhere it likes, and says what is on screen:
     CosmosFeedback.here(function () { return { about: 'question', item: 'S51-03#2', name: 'Question 3 of 10, Atoms and isotopes' }; });
       about  'question' or 'page'
       item   the exact question or part id, with # and the version of its numbers if it has versions; for a page, a short id of its own
       name   the same thing in plain words, which the student sees
   Pages on a dark background put data-feedback-theme="dark" on <html>. Without here(), the box offers the page by its title.

   What the student answered is never read or sent. Inside the hub, live.js notices lk-feedback and queues it for the school
   Sheet; anywhere else nothing is sent, and the box says so. */
window.CosmosFeedback = (function () {
  'use strict';
  var WHY = { question: [['confusing', 'Confusing'], ['wrong', 'Answer looks wrong'], ['display', 'Not displaying properly']], page: [['confusing', 'Confusing'], ['wrong', 'Looks wrong'], ['display', 'Not displaying properly']], general: [] };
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
    [].forEach.call(box.querySelectorAll('[data-about]'), function (b) { b.setAttribute('aria-checked', b.dataset.about === draft.about); b.tabIndex = b.dataset.about === draft.about ? 0 : -1; });
    ready();
  }
  function ready() { el('.cfb-send').disabled = !(draft.text.trim() || draft.about !== 'general' && draft.why.length); }

  function open() {
    var at = now(), same = draft && draft.at.item === at.item && draft.at.name === at.name;
    if (!same) draft = draft && draft.about === 'general' ? { at: at, about: 'general', why: [], text: draft.text } : { at: at, about: at.about, why: [], text: '' };     // closed by mistake: what was written is still there, but never moves to another question
    if (box) box.remove();
    box = document.createElement('dialog'); box.className = 'cfb'; box.setAttribute('aria-labelledby', 'cfbTitle');
    box.innerHTML = '<form><h2 id="cfbTitle">Feedback</h2>' +
      '<div class="cfb-seg" role="radiogroup" aria-labelledby="cfbTitle"><button type="button" role="radio" data-about="' + at.about + '">This ' + at.about + '</button><button type="button" role="radio" data-about="general">General</button></div>' +
      '<p class="cfb-name"></p><div class="cfb-why" role="group" aria-label="What is wrong"></div>' +
      '<label><span>Details</span><textarea rows="3" maxlength="600">' + esc(draft.text) + '</textarea></label>' +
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
    if (live) localStorage.setItem('lk-feedback', JSON.stringify([{ about: draft.about, item: draft.at.item, name: draft.at.name, why: general ? [] : draft.why, text: draft.text.trim(), page: address(), screen: innerWidth + ' × ' + innerHeight, anon: !!draft.anon }]));
    var unnamed = draft.anon; draft = null;
    box.innerHTML = '<div class="cfb-done" role="status"><h2 tabindex="-1">Thank you</h2><p>' + (live ? 'Your feedback is on its way to your teacher' + (unnamed ? ', without your name.' : '.') : fate() + '.') + '</p><div class="cfb-foot"><span></span><button type="button" class="cfb-ok">Done</button></div></div>';
    el('.cfb-ok').onclick = function () { box.close(); }; el('.cfb-ok').focus();
  }

  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-feedback]'); if (b) { e.preventDefault(); e.stopPropagation(); open(); } }, true);
  return { here: function (f) { where = f; }, open: open };
})();
