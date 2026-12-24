/* Resources (dashboard.html#resources, a tab in the top bar; John, 24 Dec): another door to the simulations and the revision materials, by topic. They open the same
   things as each topic does. Only what exists is listed, so a topic appears here once COSMOS_LAB_MAP or COSMOS_NOTES has something for it. Links to other sites and
   videos would be more items in a topic's materials() once John has chosen some. */
window.Resources = (function () {
  'use strict';
  var S = Stu, esc = QText.esc, ALL = [1, 2, 3, 4, 5, 6, 7, 8];
  /** The simulations for a topic in the order of its key ideas, each once, with the last check done in it if it is about one key idea only. */
  function sims(t) {
    var m = COSMOS_LAB_MAP[S.SLUGS[t]], seen = {}, l = [];
    if (m) S.starsOf(t).forEach(function (s) {
      (m.stars[s.id] || []).forEach(function (x) {
        if (seen[x.sim]) return; seen[x.sim] = true;
        l.push({ name: x.name, url: '../lightkeeper/sims/' + m.file + '?route=' + LK_ROUTE + '#sim=' + x.sim + '&mode=explore&from=' + s.id, last: Object.keys(m.stars).filter(function (k) { return m.stars[k][0].sim === x.sim; }).length === 1 && S.lastTest(s.id) });
      });
    });
    return l;
  }
  function materials(t) { return COSMOS_NOTES[t] ? [{ name: 'Topic notes and mind map', url: '#notes/' + t }, { name: 'Flashcards', url: '#cards/' + t }] : []; }
  function item(x) { return '<li><a href="' + x.url + '"><span>' + esc(x.name) + '</span>' + (x.last ? '<small>' + x.last.got + ' / ' + x.last.of + '</small>' : '') + '</a></li>'; }
  function part(title, of) {
    return '<section class="h-card"><h2>' + title + '</h2>' + ALL.map(function (t) {
      var l = of(t); return l.length ? '<div class="rs-t"><h3>' + Art.topic(t) + S.TOPICS[t] + '</h3><ul>' + l.map(item).join('') + '</ul></div>' : '';
    }).join('') + '</section>';
  }
  function page() { return '<main class="dsh h-pg rs-pg" id="main"><h1 class="sr">Resources</h1><div class="h-two">' + part('Simulations', sims) + part('Revision materials', materials) + '</div></main>'; }
  return { page: page };
})();
