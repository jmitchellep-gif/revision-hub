/* Where the Feedback button sits on the student pages, and what it says is on screen (../lightkeeper/feedback.js does the rest).
   Laptops: in the top bar, beside Tools. Phones have no room there, so it is in the Menu and the last line of the page. */
(function () {
  'use strict';
  var S = Stu, NAMES = { home: 'Home', topics: 'Topics', exams: 'Exam questions', labs: 'Labs', resources: 'Resources', about: 'About', how: 'About: marks and grades', skills: 'Skills', plan: 'Plan', galaxy: 'Galaxy', result: 'Your result', results: 'My results', map: 'Map', notes: 'Topic notes', cards: 'Flashcards', rate: 'Rate your confidence', diagnostic: 'Diagnostic test result' };
  /** Which set of numbers is on screen, for a question that has several. */
  function version(s) {
    var it = LK_QUESTIONS[S.SLUGS[S.by[s.star].t]].items.filter(function (i) { return i.id === s.id; })[0], n = it && it.variants ? it.variants.length : 0;
    return n ? '#' + s.v % n : '';
  }
  CosmosFeedback.here(function () {
    var h = location.hash.slice(1).split('/'), p = h[0] || 'home', a = LK_STAR(h[1]), r = p === 'run' && Run.now();
    if (r && r.learn) return { about: 'page', item: r.star + '/learn/' + (r.learn.notes ? 'notes' : r.learn.view || ''), name: 'Learn: ' + S.name(r.star) };
    if (r) {
      var s = r.steps[r.pos], of = document.querySelector('.ph .of'), n = of ? of.textContent : '';
      if (s.k === 'q') return { about: 'question', item: s.id + version(s), name: (/^Q/.test(n) ? n : 'Question ' + n) + ', ' + S.name(s.star) };
      return { about: 'page', item: (r.star || 'run') + '/' + r.type + '/' + (r.pos + 1), name: Run.title(r) };
    }
    if (p === 'star' && S.by[a]) return { about: 'page', item: a, name: S.name(a) };
    var part = p === 'results' && (/^s[1-4]$/.test(h[2]) ? S.SKILLS[h[2][1] - 1] : S.TOPICS[+h[2]]);     // #results/<quiz|conf|exam>/<topic, or s1 to s4>
    if (part) return { about: 'page', item: h.join('/'), name: 'My results: ' + part };
    return { about: 'page', item: h.join('/') || 'home', name: p === 'topic' ? S.TOPICS[+a] : (NAMES[p] || 'Home') + (S.TOPICS[+a] ? ': ' + S.TOPICS[+a] : '') };
  });
  var ICON = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-7l-5 4v-4H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/></svg>';
  var end = document.createElement('footer'); end.className = 'fbend'; end.innerHTML = '<button class="quiet" data-feedback>' + ICON + 'Feedback</button>';
  document.getElementById('page').after(end);
  document.addEventListener('click', function (e) { if (e.target.closest('[data-feedback]')) Pages.shut(); }, true);     // an open menu closes first
  /** The bar is drawn afresh with every page. If a long name leaves no room for the word, the picture stays and the word shows on hover. */
  function place() {
    var me = document.querySelector('#bar .me'), nav = document.querySelector('#bar .nav'); if (!me || me.querySelector('[data-feedback]')) return;
    var ab = me.querySelector('.abt');
    (ab || me).insertAdjacentHTML(ab ? 'afterend' : 'afterbegin', '<button class="who fbtop" data-feedback title="Feedback" aria-label="Feedback">' + ICON + '<span>Feedback</span></button>');
    if (nav) nav.insertAdjacentHTML('beforeend', '<button class="fbnav" data-feedback>Feedback</button>');     // the phone's Menu is a copy of this list
    var b = me.querySelector('.fbtop'); if (nav && nav.getBoundingClientRect().right + 8 > me.firstChild.getBoundingClientRect().left) b.classList.add('tight');
  }
  new MutationObserver(place).observe(document.getElementById('bar'), { childList: true }); place();
  addEventListener('resize', function () { var b = document.querySelector('.fbtop'); if (b) { b.remove(); var n = document.querySelector('.nav .fbnav'); if (n) n.remove(); place(); } });
})();
