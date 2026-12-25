/* Resources (dashboard.html#resources, a tab in the top bar; John, 24 Dec): another door to the simulations and the revision materials, by topic. They open the same
   things as each topic does. Only what exists is listed, so a topic appears here once COSMOS_LAB_MAP, COSMOS_NOTES or COSMOS_VIDEOS has something for it.
   Videos are on other sites: they carry the leaving arrow and open in a new tab. */
window.Resources = (function () {
  'use strict';
  var S = Stu, esc = QText.esc, ALL = [1, 2, 3, 4, 5, 6, 7, 8];
  /** The simulations for a topic in the order of its key ideas, each once, with the last check done in it if it is about one key idea only. */
  function sims(t) {
    var m = COSMOS_LAB_MAP[S.SLUGS[t]], seen = {}, l = [];
    if (m) S.starsOf(t).forEach(function (s) {
      (m.stars[s.id] || []).forEach(function (x) {
        if (seen[x.sim]) return; seen[x.sim] = true;
        l.push({ name: x.name, url: '../lightkeeper/sims/' + (x.file || m.file) + '?route=' + LK_ROUTE + '#sim=' + x.sim + '&mode=explore&from=' + s.id, last: Object.keys(m.stars).filter(function (k) { return m.stars[k][0].sim === x.sim; }).length === 1 && S.lastTest(s.id) });
      });
    });
    return l;
  }
  function materials(t) { return COSMOS_NOTES[t] ? [{ name: 'Topic notes and mind map', url: '#notes/' + t }, { name: 'Flashcards', url: '#cards/' + t }] : []; }
  function videos(t) { return (window.COSMOS_VIDEOS[t] || []).map(function (v) { return { name: v.by, note: v.mins + ' min video', url: v.url, away: true }; }); }
  var OUT = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M13 5h6v6M19 5l-9 9M10 6H6a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-4"/></svg><span class="sr">, opens in a new tab</span>';
  function item(x) { return '<li><a href="' + x.url + '"' + (x.away ? ' target="_blank" rel="noopener"' : '') + '><span>' + esc(x.name) + '</span>' + (x.note ? '<small>' + x.note + '</small>' : '') + (x.away ? OUT : '') + (x.last ? '<small>' + x.last.got + ' / ' + x.last.of + '</small>' : '') + '</a></li>'; }
  function cell(title, l) { return '<div class="rs-c">' + (l.length ? '<h4>' + title + '</h4><ul>' + l.map(item).join('') + '</ul>' : '') + '</div>'; }
  /** One row for each topic; the names of the two columns are at the top, or on a phone above each list. */
  function page() {
    var SIM = 'Simulations', REV = 'Revision materials';
    return '<main class="dsh h-pg rs-pg" id="main"><h1 class="sr">Resources</h1><section class="h-card"><div class="rs-h" aria-hidden="true"><span></span><h2>' + SIM + '</h2><h2>' + REV + '</h2></div>' + ALL.map(function (t) {
      return '<div class="rs-t"><h3>' + Art.topic(t) + S.TOPICS[t] + '</h3>' + cell(SIM, sims(t)) + cell(REV, materials(t).concat(videos(t))) + '</div>';
    }).join('') + '</section></main>';
  }
  return { page: page };
})();
