/* A topic's page, opened from the Map (#map/<topic>[/<key idea>]). A PROPOSED LOOK for John, 24 Dec: shown only with ?look=topic in the address.
   The list chooses what to work on, the whole topic or one key idea; beside it are the same four things to do with it: Learn, Quiz, Exam questions,
   Simulation (John, 24 Dec: free choices inside each topic only). What isn't built yet says so when pressed. */
window.TopicSpace = (function () {
  'use strict';
  var S = Stu, D = Dash, I = Art.icon, esc = function (t) { return QText.esc(String(t)); }, on = /[?&]look=topic/.test(location.search), runs = [], top = 0, last = 0, picked = '', BACK = '<a class="tp-b" href="#map">' + I('back') + 'Map</a>';
  function count(n, w) { return n + ' ' + w + (n === 1 ? '' : 's'); }

  /** One thing to do: a name, a line under it, and where it goes (an address, a set of questions to start, or not built yet). */
  function item(name, note, go) {
    var in1 = '<b>' + name + '</b>' + (note ? '<small>' + note + '</small>' : ''), away = go && go.away ? ' target="_blank" rel="noopener"' : '';
    if (go && go.href) return '<a class="tp-i" href="' + go.href + '"' + away + '>' + in1 + '</a>';
    if (go === 'none') return '<div class="tp-i tp-off">' + in1 + '</div>';
    if (go && go.act) return '<button class="tp-i" data-act="' + go.act + '" data-t="' + go.t + '">' + in1 + '</button>';
    if (go && go.run) { runs.push(go.run); var half = Run.paused(go.run); if (half) in1 = '<b>' + name + '</b><small>Carry on from question ' + Math.min(half.steps.length, Object.keys(half.done).length + 1) + ' of ' + half.steps.length + '</small>'; return '<button class="tp-i" data-tp="run" data-n="' + (runs.length - 1) + '">' + in1 + '</button>'; }
    return '<button class="tp-i" data-tp="' + (go || 'soon') + '" data-w="' + name + '">' + in1 + '</button>';
  }
  /** One of the four. With a single thing in it, the whole panel is the button. first marks the one to start with. */
  function part(k, name, side, items, first) {
    var h = '<h2>' + I({ learn: 'book', quiz: 'tick', exam: 'paper', lab: 'lab' }[k]) + name + '</h2>' + (side ? '<p>' + side + '</p>' : '');
    if (items.length === 1) return items[0].replace('class="tp-i', 'class="tp-p tp-1' + (first ? ' tp-f' : '')).replace(/>(.*)<\/(a|button|div)>$/, function (x, inner, tag) { return '>' + h + '<span>' + inner.replace('<b>' + name + '</b>', '') + '</span></' + tag + '>'; });
    return '<section class="tp-p">' + h + '<div>' + items.join('') + '</div></section>';
  }
  function exams(t, k) { var c = ((window.COSMOS_EXAM_INDEX || {})[t] || {})[k]; return c ? c[LK_ROUTE === '4SD0' ? 1 : 0] : 0; }
  function go(t, what) { return { href: S.examUrl(S.starsOf(t)[0].id).replace(/#.*$/, '#go/' + what), away: true }; }

  /** The timed topic review: one question on each specification point, then about as many exam marks, at the real exam's rate. */
  function reviewMins(t) { return Math.round(S.paperMins(2 * S.starsOf(t).reduce(function (n, s) { return n + s.pts.length; }, 0)) / 5) * 5; }

  /** A quick check, five questions on each of up to three key ideas that have had their check (John, 24 Dec): due ones first, then the weakest. Every one of
      them can change (his rule: everything has an outcome). On a topic not started it is the diagnostic test, where there is one. */
  function quick(t) {
    var L = S.life(), F = D.facts(t).ideas, share = function (x) { return x.quiz ? x.quiz.got / x.quiz.of : 2; }, l, soon;
    if (Diagnostic.info(t) && !F.some(function (x) { return L[x.id].stage || L[x.id].tries; })) return item('Diagnostic test', 'Finds where to start', { act: 'diagnostic', t: t });
    l = F.filter(function (x) { return L[x.id].quick && !L[x.id].full && !S.resting(x.id); }).sort(function (a, b) { return !!b.due - !!a.due || share(a) - share(b); }).slice(0, 3);
    soon = F.filter(function (x) { return L[x.id].stage === 3 && !x.due; }).map(function (x) { return L[x.id].due; }).sort(function (a, b) { return a - b; })[0];
    if (!l.length) return item('Quick check', F.some(function (x) { return L[x.id].wait; }) ? 'From tomorrow' : soon ? 'Next due ' + S.date(soon) : 'After your first check', 'none');
    return item('Quick check', (l.every(function (x) { return x.due; }) ? 'Reviews ' : 'Improves ') + count(l.length, 'key idea'), { run: l.length === 1 ? { type: 'check', star: l[0].id } : { type: 'mixed', stars: l.map(function (x) { return x.id; }) } });
  }

  function whole(t) {
    var F = D.facts(t), n = S.starsOf(t).reduce(function (a, s) { return a + exams(t, s.id); }, 0), notes = window.COSMOS_NOTES && COSMOS_NOTES[t], lab = S.LABS.filter(function (l) { return l.t === t; })[0];
    return part('learn', 'Learn', '', [item('Topic notes', 'With a mind map', notes ? { href: '#notes/' + t } : 0), item('Flashcards', '', notes ? { href: '#cards/' + t } : 0)]) +
      part('quiz', 'Quiz', F.quiz == null ? '' : 'Average <b>' + F.quiz + '%</b>', [quick(t), item('Topic review', 'All ' + S.starsOf(t).length + ' key ideas · ' + reviewMins(t) + '\u00a0min', { href: S.reviewUrl(t), away: true })]) +
      part('exam', 'Exam questions', F.marks.of ? '<b>' + F.marks.got + ' / ' + F.marks.of + '</b> marks' : '', [item('All questions', count(n, 'question'), go(t, 'all')), item('Make a test', '15 to 60 marks', { href: '#exams/test/' + t })]) +
      part('lab', 'Simulation', '', [lab ? item('Simulation', lab.n, { href: '../lightkeeper/sims/' + lab.f + '?route=' + LK_ROUTE }) : item('Simulation', 'Under construction')]);
  }
  function one(t, id) {
    var L = S.life()[id], c = S.lastQuiz(id), last = S.lastTest(id), m = D.facts(t).ideas.filter(function (x) { return x.id === id; })[0].exam, lab = Pages.lab(t, id), own = lab && COSMOS_LAB_TESTS.indexOf(id) >= 0, n = S.checkLength(id);
    var first = L.fading ? 'quiz' : L.stage === 3 ? 'exam' : (!c || c.got / c.of < .5) && !(S.mine.learned[id] > (c ? c.t : 0)) ? 'learn' : S.labFirst(id) ? 'lab' : 'quiz';
    return part('learn', 'Learn', '', [item('Learn', S.learnMins(id) + ' min', { run: { type: 'learn', star: id } })], first === 'learn') +
      (!own || L.stage === 3 || L.quick ? part('quiz', 'Quiz', c ? '<b>' + c.got + ' / ' + c.of + '</b> · ' + S.date(c.t) : '', [L.stage === 3 && !L.fading ? item('Quiz', 'Quick check due ' + S.date(L.due), 'none') : item('Quiz', (L.quick ? 'Quick check · ' : 'Check · ') + n + ' questions' + (S.pass(id) ? ' · ' + S.pass(id) : ''), { run: { type: 'check', star: id } })], first === 'quiz') : '') +
      part('exam', 'Exam questions', m.of ? '<b>' + m.got + ' / ' + m.of + '</b> marks' : '', [item('Exam questions', count(exams(t, id), 'question'), go(t, id))], first === 'exam') +
      (lab ? part('lab', 'Simulation', last ? '<b>' + last.got + ' / ' + last.of + '</b> · ' + S.date(last.t) : '', [item('Simulation', esc(lab.name) + (own && L.stage < 3 ? ' · Check, ' + S.RULES.check + ' questions · ' + S.need(S.RULES.check, S.RULES.strong) + ' makes it strong' : ''), { href: lab.url })], first === 'lab') : '');
  }

  function panel(t, id, M) {
    var L = S.life(), st = S.starsOf(t); id = S.by[id] && S.by[id].t === t ? id : ''; runs = []; setTimeout(keep);
    return '<section class="m-r tpg"><header class="tp-h">' + BACK + '<div class="m-hd">' + Art.topic(t) + '<h1>' + S.TOPICS[t] + '</h1></div>' + (id ? '<div class="tp-t"><h2>' + esc(S.name(id)) + '</h2><a class="cfl" href="#results/conf/' + t + '/' + id + '">' + (L[id].level ? '<b class="r' + (L[id].level < 3 ? 'low' : L[id].level === 3 ? 'mid' : 'high') + '">' + L[id].level + '</b>Confidence' : 'Rate confidence') + '</a></div>' : M.next(t)) + '</header>' +
      '<label class="tp-pk"><span class="sr">What to work on</span><select data-tp-pick><option value="">Whole topic</option>' + st.map(function (s) { return '<option value="' + s.id + '"' + (s.id === id ? ' selected' : '') + '>' + esc(S.name(s.id)) + ' · ' + (L[s.id].fading ? 'To review' : S.W.stage(L[s.id])) + '</option>'; }).join('') + '</select>' + I('down') + '</label>' +
      '<nav class="m-ls tp-l" aria-label="What to work on"><a class="tp-w" href="#map/' + t + '"' + (id ? '' : ' aria-current="true"') + '><span>Whole topic</span></a>' + st.map(function (s) { return '<a href="#map/' + t + '/' + s.id + '" data-id="' + s.id + '"' + (s.id === id ? ' aria-current="true"' : '') + '>' + M.dot(L[s.id]) + '<span>' + esc(S.name(s.id)) + '</span></a>'; }).join('') + '</nav>' +
      '<div class="tp-c">' + (id ? one(t, id) : whole(t)) + '</div></section>';
  }

  /** The list stays where it was, with the chosen row in sight and the keyboard still on it. */
  function keep() {
    var l = document.querySelector('.tp-l'), t = location.hash.split('/')[1]; if (!l) return; if (t !== last) top = 0; last = t; l.scrollTop = top;
    var a = l.querySelector('[aria-current]'), r = a.getBoundingClientRect(), b = l.getBoundingClientRect(); if (r.bottom > b.bottom - 30) l.scrollTop += r.bottom - b.bottom + 30; else if (r.top < b.top) l.scrollTop -= b.top - r.top;
    var f = picked === 'list' ? a : picked && document.querySelector('[data-tp-pick]'); if (f) f.focus({ preventScroll: true }); picked = '';
  }
  document.addEventListener('scroll', function (e) { if (e.target.classList && e.target.classList.contains('tp-l')) top = e.target.scrollTop; }, true);
  /* ---- using it ---- */
  function soon(name) { Pages.pop(name, '<p class="tp-s">Under construction</p>'); }
  document.addEventListener('click', function (e) {
    if (e.target.closest('.tp-l a')) picked = 'list';
    var b = e.target.closest('[data-tp]'); if (!b) return; var k = b.dataset.tp;
    if (k === 'run') return Run.start(runs[+b.dataset.n]);
    if (k === 'soon') return soon(b.dataset.w);
  });
  document.addEventListener('change', function (e) { if (e.target.matches('[data-tp-pick]')) { picked = 'pick'; location.hash = location.hash.split('/').slice(0, 2).join('/').slice(1) + (e.target.value ? '/' + e.target.value : ''); } });
  return { on: on, panel: panel, back: BACK };
})();
