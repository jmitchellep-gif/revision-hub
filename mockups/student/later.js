/* The dashboard shows Home first. Everything Home doesn't need to draw (the lessons, notes, flashcards, tools and the other pages) is listed here and
   fetched as soon as Home is on the screen, in this order (John, 26 Dec: the website must be quick).
   A page opened before its files are here waits for them (Pages.draw asks Later.wait), and so does a button that needs them.
   Style sheets that Home doesn't need carry data-late in dashboard.html, where their place in the order stays the same.
   window.COSMOS_LATER is also read by lightkeeper/live.js, which fetches ahead. A new script for a page other than Home goes in this list, not in dashboard.html. */
window.COSMOS_LATER = [
  '../lightkeeper/tools.js', 'covers.js', 'results.js', 'progress.js', '../lightkeeper/galaxy-layout.js', 'galaxy-map.js', 'map.js', '../lightkeeper/artefacts.js', 'topic.js',     // the galaxy Map is galaxy-layout.js and galaxy-map.js
  '../lightkeeper/topic/exam-index.js', 'exam-weights.js', 'your-exam.js', 'exams.js', 'how.js', 'places.js', '../lightkeeper/rocket-parts.js', 'about.js', 'videos.js', 'resources.js', 'practicals-data.js', 'practicals.js',
  'mind-map.js', 'flashcards.js', 'learn-radioactivity.js', 'learn-topic.js', 'learn-electricity.js', 'learn-forces.js', 'learn-waves.js', 'learn-energy.js', 'learn-matter.js', 'learn-magnetism.js', 'learn-astrophysics.js',
  'notes/radioactivity.js', 'notes/electricity.js', 'notes/forces.js', 'notes/waves.js', 'notes/energy.js', 'notes/matter.js', 'notes/magnetism.js', 'notes/astrophysics.js', 'notes/notes-page.js',
  'mind-forces.js', 'mind-electricity.js', 'mind-waves.js', 'mind-energy.js', 'mind-matter.js', 'mind-magnetism.js', 'mind-radioactivity.js', 'mind-astrophysics.js', 'learn.js'
];
window.Later = (function () {
  'use strict';
  var state = '', held = null, waiting = false, moved = false;     // state: '' not asked for yet, 'on' its way, 'here', 'lost'
  function script(src) {
    return new Promise(function (ok, no) {
      var s = document.createElement('script'); s.src = src; s.async = false; s.onload = ok;     // async false: fetched together, run in the order of the list
      s.onerror = function () { s.remove(); no(new Error(src)); }; document.body.appendChild(s);
    });
  }
  function sheet(l) { return new Promise(function (ok) { if (l.sheet) { l.media = 'all'; return ok(); } l.onload = l.onerror = function () { l.media = 'all'; ok(); }; }); }
  function papers() { try { return (JSON.parse(localStorage.getItem('lk-papers-open')) || []).length; } catch (e) { return 0; } }     // a paper left part way: exams.js adds it to Home's Paused button
  function home() { return /^#?(home)?$/.test(location.hash); }
  function go() {
    if (state === 'on' || state === 'here') return; state = 'on';
    Promise.all(COSMOS_LATER.map(function (f) { return script(f); }).concat([].map.call(document.querySelectorAll('link[data-late]'), sheet))).then(function () {
      state = 'here'; dispatchEvent(new Event('cosmos-ready'));     // the pages' own start-up work (results.js, progress.js)
      if (waiting || home() && papers() && !document.querySelector('.veil,.menu')) { waiting = false; Pages.draw(); dispatchEvent(new Event('cosmos-drawn')); var h = moved && document.querySelector('#page h1'); if (h && !/^#(how|about\/why)\/./.test(location.hash)) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } }     // the heading, as pages.js does for every change of page
      var b = held; held = null; if (b && b.isConnected) { b.removeAttribute('aria-busy'); b.click(); }
    }, lost);
  }
  /** No connection: the files that did arrive are kept by the browser, so trying again is quick. */
  function lost() { state = 'lost'; if (held || waiting) document.getElementById('page').innerHTML = '<main class="wrap" id="main"><section class="panel lost"><h1>This page didn\'t load</h1><p>Check your connection.</p><button class="gold" data-act="reload">Try again</button></section></main>'; held = null; }
  /** True while a page other than Home has to wait: the caller shows its loading panel, and the page is drawn when the files are here. */
  function wait() { if (state === 'here') return false; waiting = true; go(); return true; }
  addEventListener('hashchange', function () { if (state !== 'here') moved = true; });
  /* a button that opens, starts or changes something waits with the files. The student menu, the first questions and links don't need to */
  document.addEventListener('click', function (e) {
    if (state === 'here') return; var b = e.target.closest && e.target.closest('button'); if (!b) return; var d = b.dataset;
    if (d.act && d.act !== 'tools' || d.year || d.grade || d.extra || d.who || d.pl === 'len' || /^(topic|skill|all|how|rules|fold)$/.test(d.dash)) return;
    e.preventDefault(); e.stopImmediatePropagation(); held = b; b.setAttribute('aria-busy', 'true'); go();
  }, true);
  /* Home is drawn when the page is ready; the rest starts once the browser has had the chance to show it */
  document.addEventListener('DOMContentLoaded', function () { requestAnimationFrame(function () { setTimeout(go, 0); }); setTimeout(go, 1500); });     // the second for a tab opened in the background
  return { wait: wait, here: function () { return state === 'here'; }, home: home };
})();
