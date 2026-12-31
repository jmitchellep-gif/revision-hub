/* Made by hub/tools/make-set-work.js from mockups/lightkeeper/set-work.js. Do not edit by hand. */
/* Work a teacher sets for a class (John, 31 Dec 2026): what can be set, and what counts as done. Used by the website and by Google
   (hub/script/SetWorkRules.js is a copy: node hub/tools/make-set-work.js). Off until Config in the Sheet says "Teachers can set work" = yes. docs/set-work.md.

   A task is {type, ...}:
     {type: 'quiz', star: 'S12'}                      a star's quiz, on its own or in its simulation. K1 to K15 too
     {type: 'sim', star: 'S12'}                       the simulation for a star: its end test
     {type: 'activity', act: 'cards', topic: 7}       cards, blurt, map, notes or practical; star (blurt) or item (a practical's id) if it's about one
     {type: 'exam', topics: [2, 7], marks: 20, seed}  a test made from released questions, the same one for everyone
     {type: 'paper', paper: 'IG-PH-1P-2306'}          a past paper
     {type: 'stars', n: 2, topic: 0}                  light n new stars: in any topic (0), one topic (1 to 8) or the core skills (9)
   Done = finished after it was set, whatever the score (John agreed, 31 Dec). Nothing extra is saved: it is worked out from the results that are saved anyway. */
var CosmosSetWork = (function () {
  'use strict';
  var DAY = 86400000, ZONE = 8 * 3600000;      // school days run on Malaysian time, as in star-rules.js
  var TOPICS = ['Forces', 'Electricity', 'Waves', 'Energy', 'Matter', 'Magnetism', 'Radioactivity', 'Astrophysics'];
  var ACTS = {      // finished: only a finished one counts; the others have no end, so opening one for 2 active minutes does
    cards: { name: 'Flashcards', finished: true }, blurt: { name: 'Guided blurt', finished: true }, map: { name: 'Mind map' }, notes: { name: 'Topic notes' }, practical: { name: 'Practical' }
  };
  var CORE = 9, MOST_STARS = 20;

  function starOf(id, lists) { return lists.stars.concat(lists.core).filter(function (s) { return s.id === id; })[0]; }
  function whole(x, a, b) { return typeof x === 'number' && x % 1 === 0 && x >= a && x <= b; }

  /** A task with only what belongs in it, or null if it can't be set. lists: {stars, core, papers: {id: name}}. */
  function clean(x, lists) {
    if (!x || typeof x !== 'object') return null;
    var s;
    if (x.type === 'quiz' || x.type === 'sim') {
      s = starOf(x.star, lists);
      return s && (x.type === 'quiz' || !/^K/.test(s.id)) ? { type: x.type, star: s.id } : null;
    }
    if (x.type === 'activity') {
      if (!Object.prototype.hasOwnProperty.call(ACTS, x.act) || !whole(x.topic, 1, 8)) return null;
      var out = { type: 'activity', act: x.act, topic: x.topic };
      if (x.star != null) { s = starOf(x.star, lists); if (!s || s.t !== x.topic) return null; out.star = s.id; }
      if (x.item != null) { if (!/^[a-z0-9-]{2,40}$/.test(x.item)) return null; out.item = x.item; }
      return x.act === 'practical' && !out.item ? null : out;
    }
    if (x.type === 'exam') {
      var ts = Array.isArray(x.topics) ? x.topics.filter(function (t, i, a) { return whole(t, 1, 8) && a.indexOf(t) === i; }).sort() : [];
      return ts.length && ts.length === x.topics.length && whole(x.marks, 10, 110) && /^set[a-z0-9]{6}$/.test(x.seed) ? { type: 'exam', topics: ts, marks: x.marks, seed: x.seed } : null;
    }
    if (x.type === 'paper') return typeof x.paper === 'string' && Object.prototype.hasOwnProperty.call(lists.papers, x.paper) ? { type: 'paper', paper: x.paper } : null;
    if (x.type === 'stars') return whole(x.n, 1, MOST_STARS) && whole(x.topic, 0, CORE) ? { type: 'stars', n: x.n, topic: x.topic } : null;
    return null;
  }

  /** A seed for a set test. topic-views.js picks the same questions for everyone when a seed looks like this, whatever they have done before. */
  function seed() { var s = ''; while (s.length < 6) s += Math.floor(Math.random() * 36).toString(36); return 'set' + s; }

  /** What it is, in words. */
  function words(x, lists) {
    var s = x.star && starOf(x.star, lists), n = s ? s.n : '';
    if (x.type === 'quiz') return 'Quiz: ' + n;
    if (x.type === 'sim') return 'Simulation: ' + n;
    if (x.type === 'activity') return ACTS[x.act].name + ': ' + (n || (x.item ? (lists.practicals || {})[x.item] || x.item.replace(/-/g, ' ') : TOPICS[x.topic - 1]));
    if (x.type === 'exam') return 'Exam questions: ' + x.topics.map(function (t) { return TOPICS[t - 1]; }).join(', ') + ', ' + x.marks + ' marks';
    if (x.type === 'paper') return 'Past paper: ' + lists.papers[x.paper];
    return 'Light ' + x.n + ' new star' + (x.n > 1 ? 's' : '') + (x.topic === CORE ? ' in core skills' : x.topic ? ' in ' + TOPICS[x.topic - 1] : '');
  }

  /** A real date like 2027-01-15, or ''. */
  function day(d) { var ms = /^20\d\d-\d\d-\d\d$/.test(d) ? Date.parse(d + 'T00:00:00Z') : NaN; return ms > 0 && new Date(ms).toISOString().slice(0, 10) === d ? d : ''; }
  /** The first moment after the day it was due. */
  function dueEnd(d) { return day(d) ? Date.parse(d + 'T00:00:00Z') + DAY - ZONE : Infinity; }

  function onCourse(s, route) { return !s.route || s.route === route; }

  /** When each new star was lit, in order, and how many there were to light. before: when the work was set. */
  function lit(x, who, before, now, lists, rules) {
    var pool = (x.topic === CORE ? lists.core : x.topic ? lists.stars.filter(function (s) { return s.t === x.topic; }) : lists.stars.concat(lists.core)).filter(function (s) { return onCourse(s, who.route); }), by = {}, at = [], left = 0;
    who.results.forEach(function (r) { (by[r.star] = by[r.star] || []).push(r); });
    pool.forEach(function (s) {
      var rows = by[s.id] || [], on = function (t) { return rules.star(rows.filter(function (r) { return r.t <= t; }), who.target, t).stage >= 2; };
      if (rows.some(function (r) { return r.t < before; }) && on(before - 1)) return;
      left++;
      if (!rows.length || !on(now)) return;
      var ts = rows.map(function (r) { return r.t; }).filter(function (t) { return t >= before && t <= now; }).sort(function (a, b) { return a - b; });
      for (var i = 0; i < ts.length; i++) if (on(ts[i])) { at.push(ts[i]); return; }
    });
    return { at: at.sort(function (a, b) { return a - b; }), left: left };
  }

  /** Each paper or made test they handed in with this id: {t, got, of, few}. One sitting is several rows, one for each star. */
  function sittings(rows, id) {
    var by = {}, out = [];
    rows.forEach(function (r) {
      var m = r.kind === 'Topic review' && /^Paper (\S+) (?:timed|untimed|paused)( late)?( few| early)?$/.exec(r.part || '');
      if (!m || m[1] !== id) return;
      var x = by[r.t]; if (!x) out.push(x = by[r.t] = { t: r.t, got: 0, of: 0, few: m[3] === ' few' });
      x.got += r.got; x.of += r.of;
    });
    return out;
  }

  /**
   * How one student stands on one piece of work.
   *   piece  {task, t: when it was set, due: '2027-01-15' or ''}
   *   who    {route, target, results: topic and core rows, without papers set aside, acts: activity rows {t, act, how, topic, star, item, got, of}}
   *   rules  CosmosStars
   * Gives {state: 'done', 'late' (done after the due date), 'todo' or 'none' (not on their course)}, with
   *   t (when it was finished), got and of (the score that time), over (true: not done and past the due date), and for a goal have and need.
   */
  function status(piece, who, now, lists, rules) {
    var x = piece.task, from = piece.t, end = dueEnd(piece.due), s = x.star && starOf(x.star, lists), hits = [];
    var todo = { state: 'todo', over: now >= end };
    if (s && !onCourse(s, who.route) || x.type === 'paper' && who.route === '4SD0' && /-2P-/.test(x.paper)) return { state: 'none' };
    var rows = who.results.filter(function (r) { return r.t >= from && r.t <= now; });
    if (x.type === 'stars') {
      var l = lit(x, who, from, now, lists, rules), need = Math.min(x.n, l.left);
      if (!need) return { state: 'none' };      // nothing left for them to light
      if (l.at.length < need) { todo.have = l.at.length; todo.need = need; return todo; }
      return { state: l.at[need - 1] >= end ? 'late' : 'done', t: l.at[need - 1], have: l.at.length, need: need };
    }
    if (x.type === 'quiz' || x.type === 'sim') hits = rows.filter(function (r) { return r.star === x.star && r.of > 0 && (r.kind === 'Lab check' || x.type === 'quiz' && r.kind === 'Star check'); });
    else if (x.type === 'exam') hits = sittings(rows, 'TEST-' + x.topics.join('-') + '-' + x.marks + '-' + x.seed).filter(function (r) { return !r.few; });      // under half answered isn't finished (John, 25 Dec)
    else if (x.type === 'paper') hits = sittings(rows, x.paper).filter(function (r) { return !r.few; });
    else hits = (who.acts || []).filter(function (r) {
      return r.t >= from && r.t <= now && r.act === x.act && r.topic === x.topic && (!x.star || r.star === x.star) && (!x.item || r.item === x.item) && (r.how === 'finished' || r.how === 'opened' && !ACTS[x.act].finished);
    });
    if (!hits.length) return todo;
    var first = hits.reduce(function (a, b) { return b.t < a.t ? b : a; }), out = { state: first.t >= end ? 'late' : 'done', t: first.t };
    if (first.of > 0) { out.got = first.got; out.of = first.of; }
    return out;
  }

  return { ACTS: ACTS, TOPICS: TOPICS, CORE: CORE, clean: clean, seed: seed, words: words, day: day, dueEnd: dueEnd, status: status };
})();
