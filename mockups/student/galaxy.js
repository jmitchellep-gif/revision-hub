/* The galaxy inside the student view. It shows the site's own night-sky pages (lightkeeper/chart.html before launch, map.html after)
   in a frame under the menu, and changes nothing in them: those pages already read their stars from the page that holds them when it has
   LK, LK_STARS and stageOf(), and send a click on a star or a topic's name back as an address (#star-S1, #realm-1).
   #galaxy is the whole sky; #galaxy/3 opens on topic 3's arm. */
window.Galaxy = (function () {
  'use strict';
  var S = Stu, KEY = 'cs-sky-' + S.id, WAIT = 700, held = {};
  function read(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function write(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function stages() { var L = S.life(), o = {}; S.STARS.forEach(function (s) { o[s.id] = L[s.id].stage; }); return o; }
  /* a star that rises before the first visit still flares when the galaxy is opened */
  if (!read(KEY)) write(KEY, stages());
  window.stageOf = function (s) { return s.id in held ? held[s.id] : S.life()[s.id].stage; };

  function draw(t) { return '<main class="gal" id="main"><h1 class="sr">Your galaxy</h1><iframe id="sky" title="Your galaxy" src="../lightkeeper/' + (StudentDemo.WHO[S.id].launched ? 'map' : 'chart') + '.html' + (S.TOPICS[t] && t ? '#topic-' + t : '') + '"></iframe></main>'; }
  /** Before the frame loads: hold back the stars that have risen since the last visit, so each one is seen to flare. */
  function before() {
    var now = stages(), was = read(KEY) || now, L = S.life(), ids = {}; held = {};
    S.STARS.forEach(function (s) { if (was[s.id] < now[s.id]) held[s.id] = was[s.id]; s.pts.forEach(function (p) { ids[p] = L[s.id].fading ? 1 : ids[p] || 0; }); });
    LK.points.forEach(function (p) { p.ev = ids[p.id] ? 70 : null; p.next = ids[p.id] ? -1 : null; });
    var seen = {}; Object.keys(now).forEach(function (k) { seen[k] = k in held ? held[k] : now[k]; }); write('lk-map-seen', seen);
  }
  function ready() {
    var f = document.getElementById('sky'); if (!f) return;
    f.addEventListener('load', function () {
      var w = f.contentWindow, mk = S.base.skills, root = w.document.documentElement, up = false, hit = w.hitTest, on = w.focusOn, home = w.home;
      function here(t) { if (f.isConnected && /^#galaxy/.test(location.hash)) history.replaceState(null, '', '#galaxy' + (t ? '/' + t : '')); root.classList.toggle('arm', !!t); }
      /* the glow at the centre is this student's core skills */
      w.LK_STUDENT = { core: { mk: mk, level: mk.reduce(function (a, b) { return a + b; }, 0) / 12 } }; w.refresh(true);
      /* stars open in this view, not on the older topic pages */
      w.LK_TOPIC_PAGE = function () { return null; };
      /* the address follows the arm that is open, so going back returns to it */
      w.focusOn = function (i) { here(i + 1); on(i); }; w.home = function () { if (up) here(0); home(); };
      /* a discovery opens its arm: this view has no page for it */
      w.hitTest = function (x, y) { var h = hit(x, y); return up && h && h.disc ? { topic: { i: h.disc.t - 1 } } : h; };
      ['pointerup', 'click', 'keydown'].forEach(function (e) { w.addEventListener(e, function () { up = true; setTimeout(function () { up = false; }); }, true); });
      w.addEventListener('pointerdown', Pages.shut); w.addEventListener('keydown', function (e) { if (e.key === 'Escape' && Pages.shut()) e.stopImmediatePropagation(); }, true);
      /* an arm's list of names runs down the right, so the key sits on the left; on a phone the names need the whole width and say each stage themselves */
      var css = w.document.createElement('style'); css.textContent = '.mkey{right:auto;left:12px}@media(max-width:600px){.arm .mkey{display:none}}'; w.document.head.appendChild(css);
      if (/\/\d$/.test(location.hash)) root.classList.add('arm');
      setTimeout(function () { if (!f.isConnected) return; held = {}; write(KEY, stages()); w.refresh(); }, WAIT);
    });
  }
  /** An address sent by the night-sky pages, as this view's own address. */
  function address(h) { var m = /^#star-(S\d+)$/.exec(h); if (m) return '#star/' + m[1]; m = /^#realm-(\d)$/.exec(h); return m ? '#topic/' + m[1] : null; }
  return { draw: draw, before: before, ready: ready, address: address };
})();
