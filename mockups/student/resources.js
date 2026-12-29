/* Resources (dashboard.html#resources[/<topic>], a tab in the top bar; John, 24 Dec): another door to the simulations and the revision materials, by topic. They open the same
   things as each topic does. Only what exists is listed, so a topic appears here once COSMOS_LAB_MAP, COSMOS_NOTES or COSMOS_VIDEOS has something for it.
   Videos are on other sites: they carry the leaving arrow and open in a new tab. */
window.Resources = (function () {
  'use strict';
  var S = Stu, esc = QText.esc, I = Art.icon, ALL = [1, 2, 3, 4, 5, 6, 7, 8], KEPT = 'lk-resources';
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
  function practicals(t) { return COSMOS_PRACTICALS.list.filter(function (x) { return x.id && x.t === t && (!x.only || x.only === LK_ROUTE); }).map(function (x) { return { name: x.name, url: '#practicals/' + x.id }; }); }
  /** The same for every topic (John, 29 Dec). */
  var EXAM = [{ name: 'How to read a mark scheme', url: '../lightkeeper/topic/mark-schemes.html' }];
  var OUT = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M13 5h6v6M19 5l-9 9M10 6H6a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-4"/></svg><span class="sr">, opens in a new tab</span>';
  function item(x) { return '<li><a href="' + x.url + '"' + (x.away ? ' target="_blank" rel="noopener"' : '') + '><span>' + esc(x.name) + '</span>' + (x.note ? '<small>' + x.note + '</small>' : '') + (x.last ? '<small><span class="sr">Latest quiz </span>' + x.last.got + ' / ' + x.last.of + '</small>' : '') + (x.away ? OUT : I('go')) + '</a></li>'; }
  function list(title, l) { return l.length ? '<section><div class="rs-hd"><h2>' + title + '</h2>' + (l.some(function (x) { return x.last; }) ? '<span aria-hidden="true">Latest quiz</span>' : '') + '</div><ul class="rs-l">' + l.map(item).join('') + '</ul></section>' : ''; }
  /** The topic opened last on this page; before that, the one the next step on Home is about. */
  function usual() {
    var t = 0; try { t = +sessionStorage.getItem(KEPT); } catch (e) {}
    if (S.TOPICS[t]) return t;
    var r = (S.tasks()[0] || {}).run || {}, k = r.star || (r.stars || [])[0], s = S.by[k];
    return s && S.TOPICS[s.t] ? s.t : 1;
  }
  /** One topic at a time (John, 26 Dec): the eight topics at the side, as on My results, and what there is for the chosen one as plain lists. */
  function page(t) {
    t = S.TOPICS[+t] ? +t : usual(); try { sessionStorage.setItem(KEPT, t); } catch (e) {}
    return '<main class="dsh r-pg rs-pg" id="main"><div class="r-top"><div class="r-tt"><a class="r-back" href="#home">' + I('back') + 'Home</a><h1>Resources</h1></div></div><div class="r-two"><nav class="r-ts" aria-label="Topics">' +
      '<label class="r-pk"><span class="sr">Topic</span><select data-resources="pick">' + ALL.map(function (n) { return '<option value="' + n + '"' + (n === t ? ' selected' : '') + '>' + S.TOPICS[n] + '</option>'; }).join('') + '</select>' + I('down') + '</label>' +
      '<div>' + ALL.map(function (n) { return '<a href="#resources/' + n + '"' + (n === t ? ' aria-current="true"' : '') + '>' + Art.topic(n) + '<span>' + S.TOPICS[n] + '</span></a>'; }).join('') + '</div></nav>' +
      '<div class="r-main">' + list('Simulations', sims(t)) + '<div>' + list('Revision materials', materials(t).concat(videos(t))) + list('Practicals', practicals(t)) + list('Exam technique', EXAM) + '</div>' + '</div></div></main>';
  }
  document.addEventListener('change', function (e) { if (e.target.dataset.resources === 'pick') location.hash = '#resources/' + e.target.value; });
  return { page: page };
})();
