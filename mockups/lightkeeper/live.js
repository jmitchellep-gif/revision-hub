/* Cosmos hub, website side. Does nothing unless the page is open inside the hub's own frame ("cosmos-frame", made by
   hub/script/Index.html after a school sign-in). There it replaces the demo student with the signed-in one:

   - keeps every lk-* and cs-* setting in this tab only (sessionStorage, as hub:lk-*), so two students signed in on the same browser,
     or the public demo, never mix; only the queue of unsent work is kept in the browser, under the student's own key;
   - watches what the pages already save (ratings, Star checks, exam questions, target grade) and queues each change
     for the school Sheet. Nothing leaves the queue until the Sheet confirms it, so a lost connection loses nothing;
   - fills in LK.points and LK_STUDENT from saved results, using the star rules in star-rules.js.

   Several scripts joined in one file: set window.COSMOS_JOINED = true before this one, and put star-rules.js and then `if (window.COSMOS_HUB) COSMOS_HUB.boot();`
   straight after it. Then nothing here is written into the page, so the joined file may be deferred. Not for the story pages.

   Loaded by student.js (first line), and directly by questions/index.html and the lab pages. See docs/hub.md. No emails or full names reach this file. */
(function () {
  'use strict';
  var top_ = null, w = window;
  try { for (;;) { if (w.name === 'cosmos-frame') { top_ = w; break; } if (w.parent === w) break; w = w.parent; void w.document; } } catch (e) {}
  if (!top_ || window.COSMOS_HUB) return;
  var H = {}, JOINED = !!window.COSMOS_JOINED, HERE = JOINED ? location.href.replace(/[?#].*$/, '').replace(/\/(mockups|hub)\/.*$/, '/mockups/lightkeeper/') : document.currentScript.src.replace(/live\.js.*$/, ''), ROOT = HERE + '../../hub/';

  /* ---- storage: lk-* becomes hub:lk-*, and writes are noticed ---- */
  var LS = window.localStorage, SS = window.sessionStorage, SP = Storage.prototype, get0 = SP.getItem, set0 = SP.setItem, del0 = SP.removeItem;
  var raw = {
    get: function (k) { return get0.call(SS, k); }, set: function (k, v) { set0.call(SS, k, v); }, del: function (k) { del0.call(SS, k); }
  };
  function mine(s, k) { return s === LS && /^(lk|cs)-/.test(k); }
  SP.getItem = function (k) { return mine(this, k) ? raw.get('hub:' + k) : get0.call(this, k); };
  SP.removeItem = function (k) { return mine(this, k) ? raw.del('hub:' + k) : del0.call(this, k); };
  SP.setItem = function (k, v) {
    if (!mine(this, k)) return set0.call(this, k, v);
    var old = raw.get('hub:' + k);
    v = String(v);
    try { v = notice(k, old, v); } catch (e) { console.error('hub: could not queue ' + k, e); }
    raw.set('hub:' + k, v);
    if (/^cs-run-hub/.test(k) && H.changed) H.changed();
    if (k === 'cs-hub' && H.sent) H.sent(parse(v, {}));      // the student site's own things (mockups/student/state.js): hub.js there hands on what is new
  };

  function uid() { return crypto.randomUUID ? crypto.randomUUID() : 'e' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 12); }
  function parse(s, d) { try { var v = JSON.parse(s); return v == null ? d : v; } catch (e) { return d; } }
  raw.json = function (k, d) { return parse(raw.get(k), d); };
  var meta = function () { return raw.json('hub:meta', null); };
  var RES = /^lk-(.+)-results$/;

  /** The star an old id belongs to now (stars.js). */
  function starNow(id) { return window.LK_STAR ? LK_STAR(id) : id; }

  /** A core skill star, K1 to K15 (skill-stars.js): the same rules, saved in lk-skills-results and kept apart from the topic stars. */
  function isCore(id) { return /^K\d+$/.test(id); }

  /** A lab can cover a star that isn't on a Double Award student's course: that result is not for the Sheet. */
  function onRoute(id) {
    var s = (window.LK_STARS_ALL || []).filter(function (x) { return x.id === id; })[0], m = meta();
    return !s || !s.route || !m || s.route === m.student.route;
  }

  /** The date at a time, in Malaysia, as 2027-01-12. */
  function dayName(t) { return new Date(t + 8 * 3600000).toISOString().slice(0, 10); }

  /** Extra time as a whole percentage, 25 unless the student set another amount. */
  /** The summer a student sits their exams, or null. An exam date from the Sheet that is in another year isn't theirs. */
  function examYear(v) { v = Number(v); return v >= 2026 && v <= 2040 && v % 1 === 0 ? v : null; }
  function examDate(date, year) { return date && year && new Date(date).getFullYear() !== year ? null : date || null; }
  function extraPct(v) { v = Number(v); return v >= 1 && v <= 100 && v % 1 === 0 ? v : 25; }

  /** Why marks were lost on exam parts, and corrections still to do: John said yes to keeping it, 24 Dec. On since version 8 of the script went live, 25 Dec. */
  var KEEP_REASONS = true;

  /** Work out what a page just changed, queue it, and return the value to store. */
  function notice(k, old, v) {
    var ev = [], skew = (meta() || {}).skew || 0, t = Date.now() + skew;
    if (k === 'lk-game' && window.COSMOS_DASHBOARD) return canStory() ? old || 'on' : v;      // the dashboard is always drawn with the story off, and that isn't the student's own choice: its switch calls setStory
    if (k === 'lk-moments') { var seen = parse(v, {}).seen || {}; Object.keys(seen).forEach(function (m) { note('moment' + m.replace(/-/g, '')); }); return v; }
    if (k === 'lk-map-seen' && canStory() && v !== old) keepPlan({ storyseen: parse(v, {}) });      // so a star that rises is shown on the map at the next visit
    if (k === 'lk-rate5' && window.COSMOS_DASHBOARD && !H.skills) {      // it writes the spec points alone, so the skill points stay as they are, unless hub.js is passing them on
      var kept = parse(old, {}), said = parse(v, {});
      [said, kept].forEach(function (o, i) { Object.keys(o).forEach(function (p) { if (/^S/.test(p)) { if (i) said[p] = o[p]; else delete said[p]; } }); });
      v = JSON.stringify(said);
    }
    if (k === 'lk-rate5') {
      var a = parse(old, {}), b = parse(v, {}), by = {}, put_ = function (l, p) { l = p[0] + l; (by[l] = by[l] || []).push(p); };      // spec points and skill points go separately
      Object.keys(b).forEach(function (p) { if (a[p] !== b[p]) put_(b[p], p); });
      Object.keys(a).forEach(function (p) { if (b[p] === undefined) put_(0, p); });
      Object.keys(by).forEach(function (l) { ev.push({ id: uid(), t: t, type: 'rating', level: +l.slice(1), pts: by[l] }); });
    } else if (RES.test(k)) {
      // new = not in the list before. Some pages give their results an id and a time, some don't.
      var list = parse(v, []), had = {};
      parse(old, []).forEach(function (r) { if (r.id) had[r.id] = 1; });
      list.forEach(function (r) {
        if (r.id && had[r.id]) return;
        r.id = r.id || uid(); r.t = r.t > 0 ? Math.min(t, r.t + skew) : t;
        if (!onRoute(r.star) || r.kind === 'Long answer' && !((meta() || { student: {} }).student.long)) return;      // a script too old to keep long-answer practice leaves it for this visit
        ev.push({ id: r.id, t: r.t, type: 'result', star: r.star, kind: r.kind, part: r.part || '', got: r.got, of: r.of, auto: r.auto, miss: r.miss, stop: r.stop, pass: r.pass, asked: r.asked, parts: r.parts, ans: r.ans });
      });
      v = JSON.stringify(list);
    } else if (k === 'lk-profile') {
      var p = parse(old, {}), q = parse(v, {}), c = {};
      if (q.target !== p.target && q.target) c.target = q.target;
      if (!!q.extra !== !!p.extra) c.extra = !!q.extra;
      if (extraPct(q.extraPct) !== extraPct(p.extraPct)) c.extraPct = extraPct(q.extraPct);
      if (examYear(q.examYear) && examYear(q.examYear) !== examYear(p.examYear)) c.examYear = examYear(q.examYear);
      if (Object.keys(c).length) { c.id = uid(); c.t = t; c.type = 'profile'; ev.push(c); }
    } else if (k === 'lk-learned') {
      // finished Learn lessons, one entry each time: [{id, star, t}]. Only added to
      var done = parse(v, []), known = {};
      parse(old, []).forEach(function (x) { known[x.id] = 1; });
      done.forEach(function (x) {
        if (x.id && known[x.id]) return;
        x.id = x.id || uid(); x.t = x.t > 0 ? Math.min(t, x.t + skew) : t;
        if (onRoute(x.star)) ev.push({ id: x.id, t: x.t, type: 'lesson', star: x.star });
      });
      v = JSON.stringify(done);
    } else if (k === 'lk-lost') {
      // one entry for each exam part: [{part, star, why: 'knowledge', 'application', 'technique' or '' for none, by: 'site' or 'student', fix: 'to do', 'done' or left out}].
      // Everything set in one go is one event. A changed entry is sent again, and one left out is cleared
      var told = {}, says = {}, news = [], entry = function (x) { return { part: x.part, star: x.star, why: x.why || '', by: x.by === 'site' ? 'site' : 'student', fix: x.fix || '' }; };
      parse(old, []).forEach(function (x) { told[x.part] = JSON.stringify(entry(x)); });
      parse(v, []).forEach(function (x) { says[x.part] = 1; if ((x.why || x.fix || told[x.part]) && told[x.part] !== JSON.stringify(entry(x))) news.push(entry(x)); });
      parse(old, []).forEach(function (x) { if ((x.why || x.fix) && !says[x.part]) news.push({ part: x.part, star: x.star, why: '', by: 'student', fix: '' }); });
      news = news.filter(function (x) { return onRoute(x.star); });
      if (KEEP_REASONS) for (var i = 0; i < news.length; i += 60) ev.push({ id: uid(), t: t, type: 'lost', list: news.slice(i, i + 60) });
    } else if (k === 'lk-flags') {
      // exam questions to come back to: [{part, star, by: 'site' or 'student', t, got, of, done: when it was cleared, or null}]. Only what changed is sent; a script too old to keep them leaves them for this visit
      var was = {}, flag = function (x) { return { part: x.part, star: x.star, by: x.by === 'site' ? 'site' : 'student', t: x.t, got: x.got == null ? null : x.got, of: x.of == null ? null : x.of, done: x.done || null }; }, put1 = [];
      parse(old, []).forEach(function (x) { was[x.part] = JSON.stringify(flag(x)); });
      parse(v, []).forEach(function (x) { if (x && x.part && was[x.part] !== JSON.stringify(flag(x)) && onRoute(x.star)) put1.push(flag(x)); });
      if ((meta() || {}).flags) for (var n = 0; n < put1.length; n += 60) ev.push({ id: uid(), t: t, type: 'flag', list: put1.slice(n, n + 60) });
    } else if (k === 'lk-not-counted') {
      // papers set aside as not finished: {sitting: true}, a sitting being the start of its rows' ids ("pp-..."). Left out = counts again
      var a0 = parse(old, {}), a1 = parse(v, {});
      if (!setsAside()) return old == null ? '{}' : old;
      Object.keys(Object.assign({}, a0, a1)).forEach(function (s) {
        if (!!a0[s] === !!a1[s]) return;
        if (setAside(s, !!a1[s])) ev.push({ id: uid(), t: t, type: 'off', sit: s, off: !!a1[s] }); else if (a0[s]) a1[s] = true; else delete a1[s];
      });
      Object.keys(a1).forEach(function (s) { if (a1[s]) a1[s] = true; else delete a1[s]; });
      v = JSON.stringify(a1);
    } else if (k === 'lk-on-record') {
      // weak spots tests the student added to their record: {sitting: true}. Saved as the same kind of note as a paper set aside, under the sitting with "rec" after it, which every script since 26 Dec can keep
      var r0 = parse(old, {}), r1 = parse(v, {});
      if (!setsAside()) return old == null ? '{}' : old;
      Object.keys(Object.assign({}, r0, r1)).forEach(function (s) { if (/^pp-[a-z0-9]{6,9}$/.test(s) && !!r0[s] !== !!r1[s]) ev.push({ id: uid(), t: t, type: 'off', sit: s + 'rec', off: !r1[s] }); });
    } else if (k === 'lk-answers') {
      // written exam answers: {exam part: [{t, who, sit, text}], newest last}. What is new is sent, one event a sitting; the last two of each stay here. A script too old to keep them leaves them for this visit
      var w0 = parse(old, {}), w1 = parse(v, {}), sits = {};
      Object.keys(w1).forEach(function (p) {
        var held = {}; (w0[p] || []).forEach(function (x) { held[x.t] = 1; });
        w1[p] = (Array.isArray(w1[p]) ? w1[p] : []).filter(function (x) { return x && x.t > 0 && String(x.text || '').trim(); }).sort(function (a, b) { return a.t - b.t; }).slice(-2);
        w1[p].forEach(function (x) { x.text = String(x.text).slice(0, 1500); if (held[x.t]) return; var g = (x.sit || '') + '|' + x.t; (sits[g] = sits[g] || { sit: x.sit || '', t: Math.min(t, x.t + skew), list: [] }).list.push([p, x.text]); });
      });
      if ((meta() || { student: {} }).student.answers) Object.keys(sits).forEach(function (g) {
        var part = [], size = 0, S = sits[g], go = function () { if (part.length) ev.push({ id: uid(), t: S.t, type: 'answers', sit: S.sit, list: part }); part = []; size = 0; };
        S.list.forEach(function (x) { var n = JSON.stringify(x).length; if (part.length >= 40 || size + n > 40000) go(); part.push(x); size += n; }); go();
      });
      v = JSON.stringify(w1);
    } else if (k === 'lk-tests') {
      // [{id, topic: 1 to 8 or 0 for the whole course, date: "2027-01-12"}]. A test the student deletes: leave it out,
      // or for a past one mark it gone: true, because past ones a page drops from its list are kept
      var now = [].concat(parse(v, [])).filter(function (x) { return x && x.date; }), before = {}, still = {};
      parse(old, []).forEach(function (x) { before[x.id] = x; });
      now.forEach(function (x) {
        still[x.id] = 1;
        x.id = String(x.id || uid()); x.topic = Number(x.topic); var b = before[x.id];
        if (x.gone) { if (b) ev.push({ id: uid(), t: t, type: 'test', test: x.id, topic: b.topic, date: b.date, gone: true }); }
        else if (!b || b.topic !== x.topic || b.date !== x.date) ev.push({ id: uid(), t: t, type: 'test', test: x.id, topic: x.topic, date: x.date });
      });
      Object.keys(before).forEach(function (i) { if (!still[i] && before[i].date >= dayName(t)) ev.push({ id: uid(), t: t, type: 'test', test: i, topic: before[i].topic, date: before[i].date, gone: true }); });
      v = JSON.stringify(now.filter(function (x) { return !x.gone; }));
    } else if (k === 'lk-added') {
      // exam results the student adds: [{id: "ADD-...", name, paper, topic, day: "2026-12-20", got, of, by: 'school' or 'self', full, gone}]. One left out isn't deleted: that is gone: true. A script too old to keep them leaves them for this visit
      var x0 = {}, exam = function (x) { return { exam: String(x.id), name: String(x.name || '').replace(/'/g, '\u2019').replace(/[<>"`]/g, '').trim().slice(0, 60), paper: x.paper || '', topic: Number(x.topic) || 0, day: String(x.day), got: Number(x.got), of: Number(x.of), by: x.by === 'school' ? 'school' : 'self', full: x.full === true, gone: x.gone === true }; };
      parse(old, []).forEach(function (x) { x0[x.id] = JSON.stringify(exam(x)); });
      if (canAdd()) parse(v, []).forEach(function (x) { if (x0[x.id] !== JSON.stringify(exam(x)) && (x0[x.id] || !x.gone)) ev.push(Object.assign({ id: uid(), t: t, type: 'exam' }, exam(x))); });
    } else if (k === 'lk-feedback') {
      // from the Feedback box (feedback.js). Only the queue keeps it, until the Sheet has it
      parse(v, []).forEach(function (x) {
        var text = x.text, m = meta(), can = m && m.student.box >= 2;      // a script from before 26 Dec has no place for Too hard, the difficulty or the spot: they go at the front of the comment
        if (!can) { var say = [x.why.indexOf('hard') >= 0 && 'Too hard', x.rating && 'Difficulty ' + x.rating + ' of 5', x.spot && 'Spot: ' + x.spot.split('|')[0]].filter(Boolean).join(', '); if (say) text = say + '. ' + text; }
        ev.push({ id: uid(), t: t, type: 'feedback', about: x.about, item: x.item, name: x.name, why: x.why, rating: can ? x.rating : undefined, spot: can ? x.spot : undefined, text: text, page: x.page, screen: x.screen, anon: x.anon === true || undefined });
      });
      v = '[]';
    } else if (k === 'lk-game' && old !== null && old !== v) {
      ev.push({ id: uid(), t: t, type: 'profile', story: v !== 'off' });
    } else if (k === 'lk-route') {
      return (meta() || { student: { route: v } }).student.route;     // the course comes from the Sheet
    }
    var m = meta();
    if (ev.length && m && !m.student.readOnly) { ev.forEach(put); show(); top_.postMessage({ cosmos: 1, type: 'queued' }, location.origin); }
    return v;
  }

  /** A paper sitting, from the id of one of its rows. Only one the website flagged can be set aside: " few", under half the marks answered, or " early", handed in before time with blanks. The script checks the same (Code.js, aside_). */
  function sitting(r) { var m = /^(pp-[a-z0-9]+)-/.exec(r.id || ''); return m && r.kind === 'Topic review' ? m[1] : ''; }
  function flagged(r) { return / (few|early)$/.test(r.part || ''); }
  /** Does a paper count towards the average grade? A test made from weak spots only if the student added it to their record; one with notes, or of questions done before, never (John, 26 Dec). The same rule: paperCounts in topic/topic-views.js, counts_ in Code.js. */
  function countable(id, sit, rec) { var m = /^TEST-.*?(?:-(weak|redo|challenge))?(-long|-calc)?(-notes)?$/.exec(id); return !m || !m[2] && !m[3] && (!m[1] || m[1] === 'weak' && !!rec[sit]); }
  /** Can papers be set aside? Not with a script too old to keep it, or while looking at a real student. */
  function setsAside() { var m = meta(); return !!m && !!m.aside && !m.student.readOnly; }
  /** Can the student add an exam result of their own? Not with a script too old to keep it, or while looking at a real student. */
  function canAdd() { var m = meta(); return !!m && !!m.student.added && !m.student.readOnly; }
  /** Move a sitting's rows out of the lists of results, or back, so that no page has to leave them out itself. False if there are none that can move. */
  function setAside(sit, off) {
    var far = raw.json('hub:lk-set-aside', []), moved = [], is = function (r) { return sitting(r) === sit && flagged(r); }, not = function (r) { return !is(r); };
    if (off) {
      for (var i = 0; i < SS.length; i++) { var k = SS.key(i), l = /^hub:lk-.+-results$/.test(k) ? raw.json(k, []) : [], x = l.filter(is); if (x.length) { moved = moved.concat(x); raw.set(k, JSON.stringify(l.filter(not))); } }
      raw.set('hub:lk-set-aside', JSON.stringify(far.concat(moved)));
    } else {
      moved = far.filter(is); raw.set('hub:lk-set-aside', JSON.stringify(far.filter(not)));
      moved.forEach(function (r) { var k = 'hub:lk-' + slugOf(r.star) + '-results'; raw.set(k, JSON.stringify(raw.json(k, []).concat(r).sort(function (a, b) { return a.t - b.t; }))); });
    }
    if (moved.length) raw.set('hub:lk-papers', JSON.stringify(raw.json('hub:lk-papers', []).map(function (p) { if ((p.sit || 'pp-' + Number(p.t).toString(36)) !== sit) return p; p.sit = sit; p.counts = !off && !/ few$/.test(p.part || '') && countable(p.id, sit, raw.json('hub:lk-on-record', {})); if (off) p.aside = true; else delete p.aside; return p; })));
    return moved.length > 0;
  }

  /* ---- the queue: each unsent event has its own key, so two tabs of one student never overwrite each other's ---- */
  var problem = '', wait = 0, timer = 0, watchers = [], flying = null, mem = [], memNo = [], TAB = null;
  function pre(kind) { return 'hub-' + kind + ':' + ((meta() || { student: { key: 'none' } }).student.key) + ':'; }
  function list(kind) {
    var p = pre(kind), out = [], had = {};
    [LS, SS].forEach(function (s) { for (var i = 0; i < s.length; i++) { var k = s.key(i), e = k.indexOf(p) === 0 && parse(get0.call(s, k), null); if (e && !had[e.id]) { had[e.id] = 1; out.push(e); } } });
    (kind === 'queue' ? mem : memNo).forEach(function (e) { if (!had[e.id]) out.push(e); });
    return out.sort(function (a, b) { return a.t - b.t; });
  }
  /** Kept in the browser until the Sheet has it. If the browser is full, this tab's own storage, and if that is full too, the open page. */
  function keep(kind, e) {
    var k = pre(kind) + e.id, s = JSON.stringify(e);
    try { set0.call(LS, k, s); } catch (x) { try { set0.call(SS, k, s); } catch (y) { return false; } }
    return true;
  }
  function drop(kind, id) { del0.call(LS, pre(kind) + id); del0.call(SS, pre(kind) + id); if (kind === 'queue') mem = mem.filter(function (e) { return e.id !== id; }); }
  function put(e) {
    e.tab = tab();
    if (keep('queue', e)) return;
    if (window === top_) mem.push(e); else top_.postMessage({ cosmos: 1, type: 'queued', event: e }, location.origin);
  }
  function tab() { TAB = TAB || raw.get('hub:tab'); if (!TAB) { TAB = uid(); try { raw.set('hub:tab', TAB); } catch (e) {} } return TAB; }

  /** refused = what the Sheet turned down (say, a new kind of result it doesn't know yet). Kept, shown as not saved, and tried again at the next sign-in. Feedback and the planner aren't counted: they aren't results. */
  function status() {
    if (window !== top_) try { return top_.COSMOS_HUB.status(); } catch (e) {}      // only the outer page hears from the Sheet, so it alone knows of a problem
    var n = list('queue').filter(function (e) { return !quiet(e); }).length; return { waiting: n, problem: n ? problem : '', refused: list('refused').filter(function (e) { return e.type !== 'feedback' && e.type !== 'kept' && !quiet(e); }).length, readOnly: !!(meta() || { student: {} }).student.readOnly };
  }
  function show() { var s = status(); watchers.forEach(function (f) { f(s); }); }

  /** The planner and half-finished quizzes (mockups/student/hub.js): the parts that have changed, null for one that is gone. One still waiting is joined to it. Not queued for a script too old to keep them. */
  function keepPlan(parts) {
    var m = meta(); if (!m || !m.keeps || m.student.readOnly) return;
    var t = Date.now() + (m.skew || 0), at = raw.json('hub:cs-kept-at', {}); Object.keys(parts).forEach(function (k) { at[k] = t; }); raw.set('hub:cs-kept-at', JSON.stringify(at));
    list('queue').reverse().forEach(function (e) { if (e.type !== 'kept' || e.tab !== tab()) return; parts = Object.assign(parse(e.keep, {}), parts); drop('queue', e.id); });
    put({ id: uid(), t: t, type: 'kept', keep: JSON.stringify(parts) }); show(); top_.postMessage({ cosmos: 1, type: 'queued' }, location.origin);
  }

  /** Fetch the student's own last answers to these exam parts, from before a time (ms), into lk-answers. They don't come with the rest of their work, which would slow every opening.
      done(true) once they are there, done(false) if they can't be had: no connection, a script too old to keep them, or a teacher looking at a real student. */
  var asks = {}, settle = false;      // settle: the page around us waits to hear that everything is saved, before it reloads
  function answers(parts, before, done) {
    if (window !== top_) return top_.COSMOS_HUB.answers(parts, before, done);
    var m = meta(), id = uid(), end = function (ok) { if (!asks[id]) return; delete asks[id]; done(ok); }; asks[id] = end;
    if (!m || !m.student.answers || m.student.readOnly || !parts.length) return void setTimeout(end, 0, false);
    window.parent.postMessage({ cosmos: 1, type: 'answers', who: m.student.key, ask: id, parts: parts.slice(0, 80), before: before + (m.skew || 0) }, m.origin); setTimeout(end, 15000, false);
  }
  function gotAnswers(d, skew) {
    var A = raw.json('hub:lk-answers', {});
    (Array.isArray(d.list) ? d.list : []).forEach(function (x) {
      var p = String(x.part), t = Number(x.t) - skew, l = A[p] || []; if (!/^[A-Za-z0-9][A-Za-z0-9 ._()-]{0,60}$/.test(p) || !(t > 0) || l.some(function (y) { return Math.abs(y.t - t) < 1000; })) return;
      A[p] = l.concat({ t: t, who: 'hub', sit: /^pp-[a-z0-9]+$/.test(x.sit) ? x.sit : '', text: String(x.text).slice(0, 1500) }).sort(function (a, b) { return a.t - b.t; }).slice(-2);
    });
    raw.set('hub:lk-answers', JSON.stringify(A)); if (asks[d.ask]) asks[d.ask](true);
  }

  /* ---- story mode: the story pages (story-live.js) on this student's own work, once the script can keep what they need ---- */
  /** false = only on the try-it page, whose Sheet is made up (tests turn it off there with COSMOS_STORY_OFF). Set to true to let it start at the school. */
  var STORY_LIVE = false, STORY = /\/lightkeeper\/(home-7(?:-ground|-ship)?|rocket|moment|map|chart|artefact|book-open)\.html$/, MOMENTS = ['opening', 'first-star', 'rocket-built', 'launch', 'doors', 'core', 'all-lit', 'all-main'];
  /** The rocket parts' keys (rocket-parts.js), which a page may pass to LK_STUDENT.used. */
  var USES = ['profile', 'rate1', 'learn', 'star', 'skill', 'exam', 'flash', 'blurt', 'long', 'fix', 'diag', 'rateall', 'main', 'marks30', 'paper'];
  function canStory() { var m = meta(); return !!m && !!m.keeps && (STORY_LIVE || m.origin === location.origin && !window.COSMOS_STORY_OFF); }
  function storyOn() { return canStory() && raw.get('hub:lk-game') !== 'off'; }
  /** Story on or off, from the dashboard's switch: saved, then the Home that goes with it. The story Home's own switch writes lk-game. */
  function setStory(on) {
    var m = meta(); if (!canStory()) return; raw.set('hub:lk-game', on ? 'on' : 'off');
    if (!m.student.readOnly) { put({ id: uid(), t: Date.now() + (m.skew || 0), type: 'profile', story: !!on }); show(); top_.postMessage({ cosmos: 1, type: 'queued' }, location.origin); }
    location.href = on ? HERE + 'home-7.html' : HOME;
  }
  /** Is this a teacher who has opened a student's website? The opening and the big moments are the student's own, so they don't play. Told by the script from update 15 on (Index.html). */
  function looking() { return !!(meta() || {}).look; }
  /** Things that happen once: the launch, the shutters, a tool used, a moment seen. Kept with the story off too, so nothing has to be done twice. Each is a part of its own in the Planner tab (story and its name), so two laptops never undo each other's. */
  function facts() { return raw.json('hub:lk-story', {}); }
  function note(name) { var f = facts(), p = {}; if (!(meta() || {}).keeps || f[name] || !/^[a-z]{1,15}$/.test(name)) return; f[name] = p['story' + name] = Date.now() + (meta().skew || 0); raw.set('hub:lk-story', JSON.stringify(f)); keepPlan(p); }

  /* ---- how much work (John, 31 Dec: "we would just delete any idle time"): totals for the day, never a list of what was clicked. Nothing on the website shows them. docs/hub.md, "How much they work" ----
     Active time is the gaps between one action and the next while the page is on screen. A gap over 5 minutes is taken off whole (John), unless it ends with an answer to the question that was open: then it counts, up to that question's time.
     While a timed paper's clock is running a gap may be 10 minutes. Time on paper is apart from it: the marks answered on paper, at the real papers' pace, less what the same question has already had on screen. The outer page alone keeps count. */
  var IDLE = 300, CLOCK = 600, MARK = 66, NAMES = ['forces', 'electricity', 'waves', 'energy', 'matter', 'magnetism', 'radioactivity', 'astrophysics'], STAY = 120, U = null, usedAt = 0, putAt = 0, poked = 0, mouse = '';      // seconds; MARK: 180 marks in 195 minutes over Papers 1P and 2P
  function quiet(e) { return e.type === 'use' || e.type === 'did'; }      // sent in its own time, and never shown as waiting to be saved
  function counts() { var m = meta(); return !!m && !!m.student.use && !m.student.readOnly; }
  function area() {
    var p = location.pathname, h = location.hash;
    if (/\/sims\//.test(p)) return 'sims';
    if (/\/questions\//.test(p) || /#(run|diagnostic)|\/check$/.test(h)) return 'quiz';
    if (/\/(test|paper|long-answer)\.html|mark-schemes/.test(p) || /\/exam|#(go|paper|review)/.test(h)) return 'exam';
    return /\/(skills|topic)\//.test(p) || /^#(notes|cards|practicals|star)/.test(h) ? 'learn' : 'rest';
  }
  /** The activity open on this page, if it is one that saves nothing by itself. */
  function doing() {
    var p = location.pathname, h = location.hash, m = /\/sims\/([a-z]+)-lab/.exec(p), x;
    if (m) { x = ''; try { x = app.sim.id; } catch (e) { x = (/sim=(\w+)/.exec(h) || [])[1] || ''; } return x && { what: 'Simulation', topic: x === 'orbit' ? 8 : NAMES.indexOf(m[1]) + 1, star: (/sim=(\w+)/.exec(h) || [])[1] === x && (/from=(S\d+)/.exec(h) || [])[1] || '', item: x }; }
    if (m = /^#(notes|cards)\/(\d)(\/all)?/.exec(h)) return { what: m[1] === 'cards' ? 'Flashcards' : m[3] ? 'Topic notes' : 'Mind map', topic: +m[2] };
    if ((m = /^#practicals\/([\w-]+)/.exec(h)) && window.COSMOS_PRACTICALS) { x = COSMOS_PRACTICALS.list.filter(function (y) { return y.id === m[1]; })[0]; return x && { what: 'Practical', topic: x.t, star: (COSMOS_PRACTICALS.pages[x.id] || {}).star, item: x.id }; }
    if (/\/skills\//.test(p) && (m = /K\d+/.exec(h))) return { what: 'Core skill lesson', topic: 9, star: m[0] };
    return /mark-schemes/.test(p) ? { what: 'Mark scheme guide', topic: 0 } : null;
  }
  /** The page this is, if it is one that activities are opened from. */
  function door() {
    var p = location.pathname, h = location.hash, m = /^#(plan|map|galaxy|resources|exams|results)\b/.exec(h);
    if (m) return { plan: 'Plan', map: 'Map', galaxy: 'Map', resources: 'Resources', exams: 'Exams', results: 'My results' }[m[1]];
    return /\/(map|chart)\.html/.test(p) ? 'Map' : /\/planner\.html/.test(p) ? 'Plan' : /\/home-[\w-]+\.html/.test(p) || /\/(frame\/|dashboard\.html|fast\.html|source\.html)/.test(p) && /^(#home)?$/.test(h) ? 'Home' : '';
  }
  /** One dated row for an activity: {what, how: 'finished', 'opened' or 'started', topic: 1 to 8, 9 for core skills, star, item, got, of}. Quizzes, exam questions, papers and lessons have rows of their own once finished (notice, above), so they come here only when started. */
  function did(o) {
    if (!o.topic && o.star) o.topic = /^K/.test(o.star) ? 9 : NAMES.indexOf((slugOf(o.star) || '').replace(/^rad$/, 'radioactivity')) + 1;      // worked out on the page itself, which has the list of stars
    if (window !== top_) { try { top_.COSMOS_HUB.did(o); } catch (e) {} return; }
    if (!counts()) return; useDay(Date.now());
    put({ id: uid(), t: Date.now() + (meta().skew || 0), type: 'did', what: o.what, how: o.how, topic: o.topic || 0, star: o.star || '', item: String(o.item || ''), got: o.of > 0 ? o.got : undefined, of: o.of > 0 ? o.of : undefined, from: U.from || '' });
    keepUse(false);
  }
  /** Is a paper's clock running on this page (topic/topic-views.js)? */
  function clock() { try { var r = window.COSMOS_TEST_RV && COSMOS_TEST_RV(); return !!(r && r.started && !r.submitted && !r.paused && !r.off && !r.viewOnly); } catch (e) { return false; } }
  function useDay(now) {
    var m = meta(), day = dayName(now + (m.skew || 0)); U = U || raw.json('hub:use', null);
    if (U && U.key === m.student.key && U.day === day) return;
    U = { key: m.student.key, day: day, sit: uid(), place: U && U.key === m.student.key ? U.place : '', area: U && U.area || 'rest', last: U && U.key === m.student.key ? U.last : 0, from: U && U.from || '', now: null, stay: {}, pool: 0, wait: null, v: { sims: 0, learn: 0, quiz: 0, exam: 0, rest: 0, paper: 0, marks: 0, videos: 0 } }; putAt = 0;
  }
  /** Something was done on a page, at a place. gone: the page is going out of sight, so the time up to now counts and no more does until it is back. */
  function acted(place, where, timed, gone, what, from) {
    if (window !== top_ || !counts() || !gone && document.visibilityState === 'hidden') return;
    var now = Date.now(); useDay(now);
    if (U.last) {
      var both = 0; try { both = Number(get0.call(LS, 'hub-active:' + U.key)) || 0; } catch (e) {}      // another tab of theirs: no minute counts twice
      var gap = (now - Math.max(U.last, both <= now ? both : 0)) / 1000;
      if (gap > 0 && gap <= (timed ? CLOCK : IDLE)) {
        U.v[U.area] += gap; U.pool += gap;
        var w = U.now, k = w && [w.what, w.topic, w.item].join('|');      // opened: once a visit, after 2 minutes of working in it
        if (k && U.stay[k] !== true && (U.stay[k] = (U.stay[k] || 0) + gap) >= STAY) { U.stay[k] = true; did(Object.assign({ how: 'opened' }, w)); }
      } else if (gap > 0) U.wait = { gap: gap, at: now, area: U.area };
    }
    if (gone) U.last = 0; else { if (place !== U.place) U.pool = 0; U.last = now; U.place = place; U.area = where; if (what !== undefined) U.now = what; if (from) U.from = from; }
    try { set0.call(LS, 'hub-active:' + U.key, String(now)); } catch (e) {}
    if (gone || now - putAt > 30000) keepUse(gone);
  }
  /** A question was answered, or marked by the student. marks: what it is out of. onPaper: they wrote it on paper. again: another go at one already done, so its marks aren't work to add up, but the time is. */
  function answered(marks, onPaper, again) {
    if (window !== top_) { try { top_.COSMOS_HUB.answered(marks, onPaper, again); } catch (e) {} return; }
    if (!counts() || !(marks > 0)) return; useDay(Date.now());
    var need = marks * MARK, w = U.wait;
    if (onPaper) { if (!again) U.v.marks += marks; U.v.paper += Math.max(0, need - U.pool); }
    else if (w && Date.now() - w.at < 120000) { w = { area: w.area, gap: Math.min(w.gap, Math.max(IDLE, need)) }; U.v[w.area] += w.gap; U.pool += w.gap; }
    U.pool = Math.max(0, U.pool - need); U.wait = null; keepUse(false);
  }
  /** The day's totals so far wait in the queue, one entry for this visit, and go with whatever is saved next, or by themselves every 5 minutes. The Sheet keeps the largest, so sending twice does no harm. */
  function keepUse(now) {
    var v = {}; Object.keys(U.v).forEach(function (k) { v[k] = Math.round(U.v[k]); }); putAt = Date.now(); raw.set('hub:use', JSON.stringify(U));
    list('queue').forEach(function (e) { if (e.type === 'use' && e.sit === U.sit) drop('queue', e.id); });
    put({ id: uid(), t: Date.now() + (meta().skew || 0), type: 'use', day: U.day, sit: U.sit, v: v });
    if (!problem && (Date.now() - usedAt > 300000 || now && Date.now() - usedAt > 30000)) { usedAt = 0; send(); }
  }
  function poke(e) {
    var now = Date.now();
    if (e && e.type === 'pointermove') { var at = e.screenX + ' ' + e.screenY, still = at === mouse; mouse = at; if (still) return; }      // a browser reports a move when only the page moved
    if (e && e.type === 'timeupdate' && (e.target.loop || e.target.muted)) return;      // a video being watched, not one that decorates a page
    var M = window.LKMark; if (M && M.markItem && !M.counted) { var mark = M.markItem; M.counted = true; M.markItem = function () { answered(1, false); return mark.apply(this, arguments); }; }
    if (now - poked < 2000 && !(e && /^(pointerdown|hashchange)$/.test(e.type))) return; poked = now;
    try { top_.COSMOS_HUB.acted(location.pathname + location.hash, area(), clock(), false, doing(), door()); begun(); } catch (x) {}
  }
  /** A timed paper or topic review whose clock has started, told once. One with no result after it was left. */
  function begun() {
    var r = window.COSMOS_TEST_RV && COSMOS_TEST_RV(); if (!r || !r.started || r.submitted || r.viewOnly || raw.get('hub:begun') === String(r.started)) return;
    raw.set('hub:begun', String(r.started)); did({ what: r.kind === 'paper' ? 'Paper' : 'Topic review', how: 'started', topic: NAMES.indexOf((/\/topic\/([a-z]+)\.html/.exec(location.pathname) || [])[1]) + 1, item: r.id });
  }
  ['hashchange', 'pointerdown', 'pointermove', 'keydown', 'wheel', 'touchmove', 'input', 'timeupdate'].forEach(function (n) { window.addEventListener(n, poke, { capture: true, passive: true }); });
  window.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[href*="youtube.com/"],a[href*="youtu.be/"]'); if (!a) return; var t = 0, V = window.COSMOS_VIDEOS || {}; Object.keys(V).forEach(function (k) { if (V[k].some(function (v) { return v.url === a.getAttribute('href'); })) t = +k; }); try { top_.COSMOS_HUB.watched(t, (/[?&]v=([\w-]+)/.exec(a.href) || [])[1]); } catch (x) {} }, true);
  function watched(topic, id) { if (window !== top_ || !counts()) return; useDay(Date.now()); U.v.videos++; did({ what: 'Video', how: 'opened', topic: topic, item: id }); }
  if (window === top_) {
    window.addEventListener('load', function () { poked = 0; poke(); });
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') acted('', '', clockAny(), true); else { poked = 0; acted(U ? U.place : '', U ? U.area : area(), false); } });
    window.addEventListener('pagehide', function () { if (document.visibilityState !== 'hidden') acted('', '', clockAny(), true); });
  }
  /** The same question asked of the pages inside the menu. */
  function clockAny() { if (clock()) return true; for (var i = 0; i < window.frames.length; i++) try { if (window.frames[i].COSMOS_HUB.clock()) return true; } catch (e) {} return false; }

  /** One save at a time: whatever is added meanwhile goes together in the next. Another tab's work is left to that tab unless it's been waiting a minute. */
  function send() {
    if (window !== top_) return;
    var now = Date.now(), m = meta();
    if (flying && now - flying < 40000) return;
    clearTimeout(timer); flying = null;
    if (!m) return;
    var all = list('queue'); if (settle && !all.some(function (e) { return e.tab === tab(); })) { settle = false; window.parent.postMessage({ cosmos: 1, type: 'settled', who: m.student.key }, m.origin); }
    var due = all.filter(function (e) { return e.tab === tab() || now + (m.skew || 0) - e.t > 60000; }).filter(function (e) { return !quiet(e) || settle || now - usedAt > 300000; }).slice(0, 50);
    if (due.length) {
      if (due.some(quiet)) usedAt = now;
      flying = now;
      window.parent.postMessage({ cosmos: 1, type: 'save', who: m.student.key, events: due.map(function (e) { var o = {}; for (var k in e) if (k !== 'tab' && e[k] !== undefined) o[k] = e[k]; return o; }) }, m.origin);
    }
    if (due.length || all.some(function (e) { return !quiet(e); })) timer = setTimeout(send, 41000);      // no answer by then: try again
  }
  if (window === top_) {
    // the frame's name is how the next page knows it is in the hub, and a page's own `var name` would change it
    window.addEventListener('pagehide', function () { window.name = 'cosmos-frame'; });
    window.addEventListener('message', function (e) {
      if (!e.data || e.data.cosmos !== 1) return;
      if (e.data.type === 'queued' && e.origin === location.origin) { if (e.data.event) mem.push(e.data.event); if (!problem) send(); return; }
      var m = meta();
      if (e.source !== window.parent || !m || e.origin !== m.origin || e.data.who !== m.student.key) return;
      if (e.data.type === 'answers') return gotAnswers(e.data, m.skew || 0);
      if (e.data.type === 'settle') { settle = true; return send(); }
      if (e.data.type === 'saved') {
        var q = {}; list('queue').forEach(function (x) { q[x.id] = x; });
        problem = ''; wait = 0; flying = null;
        (e.data.saved || []).forEach(function (id) { drop('queue', id); delete q[id]; });
        (e.data.refused || []).forEach(function (id) { if (!q[id]) return; if (q[id].type !== 'use' && !keep('refused', q[id])) memNo.push(q[id]); drop('queue', id); });
        show(); send();
      } else if (e.data.type === 'failed') {
        problem = e.data.message || 'No connection'; flying = null;
        wait = Math.min(60000, (wait || 2500) * 2);
        clearTimeout(timer); timer = setTimeout(send, wait * (0.7 + 0.6 * Math.random()));
        show();
      }
    });
    window.addEventListener('online', function () { problem = ''; send(); });
    window.addEventListener('load', send);
    window.addEventListener('beforeunload', function (e) {      // only when the browser had no room to keep it past this tab
      if (mem.concat(memNo).some(function (x) { return !quiet(x); }) || list('queue').some(function (x) { return !quiet(x) && get0.call(LS, pre('queue') + x.id) == null; })) e.preventDefault();
    });
  }
  window.addEventListener('storage', function (e) { if (!e.key || /^hub-(queue|refused):/.test(e.key)) show(); });

  /* ---- start: hub/start.html passes on what the Sheet sent ---- */
  function slugOf(star) {
    var s = (window.LK_STARS_ALL || []).filter(function (x) { return x.id === star; })[0], p = s && (window.LK_TOPIC_PAGES || {})[s.t];
    return p === 'radioactivity' ? 'rad' : p;
  }
  /** Only plain values of the expected kind get in, whoever sent them. */
  function tidy(d) {
    var txt = function (s) { return String(s == null ? '' : s).replace(/[<>"'`]/g, '').slice(0, 80); }, s = d.student || {}, rate = {};
    var row = function (r) {
      var o = { id: txt(r.id), t: Number(r.t), star: starNow(txt(r.star)), kind: txt(r.kind), got: Number(r.got), of: Number(r.of), auto: r.auto === true };
      if (r.part) o.part = txt(r.part); if (r.name) o.name = txt(r.name); if (r.stop === true) o.stop = true; if (typeof r.pass === 'boolean') o.pass = r.pass;
      if (Array.isArray(r.total) && r.total[1] > 0) o.total = [Number(r.total[0]) || 0, Number(r.total[1])];      // a school exam's own total
      if (Array.isArray(r.miss)) o.miss = r.miss.map(txt);
      if (Array.isArray(r.asked)) o.asked = r.asked.filter(Array.isArray).map(function (a) { return [txt(a[0]), a[1] ? 1 : 0]; });
      if (Array.isArray(r.parts)) o.parts = r.parts.filter(Array.isArray).map(function (a) { return [txt(a[0]), Number(a[1]) || 0, Number(a[2]) || 0]; });
      return o;
    }, rows = function (l) { return (Array.isArray(l) ? l : []).map(row).filter(function (r) { return /^[SK][0-9.]+$/.test(r.star) && r.t > 0 && r.of > 0 && r.got >= 0; }); };
    Object.keys(d.ratings || {}).forEach(function (p) { var l = Number(d.ratings[p]); if (/^(P\d+|S[1-4])\.\d+$/.test(p) && l >= 1 && l <= 5) rate[p] = l; });
    var tests = function (l) { return (Array.isArray(l) ? l : []).map(function (x) { return { id: txt(x.id), topic: Number(x.topic), date: txt(x.date), t: Number(x.t) || 0, gone: x.gone === true }; })
      .filter(function (x) { return x.id && x.topic >= 0 && x.topic <= 8 && /^\d{4}-\d{2}-\d{2}$/.test(x.date); }); };
    var times = function (o) { var r = {}; Object.keys(o || {}).forEach(function (k) { r[txt(k)] = Number(o[k]) || 0; }); return r; };
    var off = d.off && typeof d.off === 'object' ? {} : null;      // papers set aside as not finished. None from a script too old to keep them
    if (off) Object.keys(d.off).forEach(function (s) { if (/^pp-[a-z0-9]+$/.test(s) && d.off[s]) off[s] = { t: Number(d.off[s].t) || 0, off: d.off[s].off === true }; });
    return { now: Number(d.now), teacher: d.teacher === true, off: off, aside: rows(d.aside), ratings: rate, rated: times(d.rated), set: times(d.set), results: rows(d.results), skills: rows(d.skills), core: rows(d.core), exams: rows(d.exams), tests: tests(d.tests), kept: d.kept ? parse(String(d.kept.s).replace(/[<>]/g, ''), {}) : null,
      learned: (Array.isArray(d.learned) ? d.learned : []).map(function (x) { return { id: txt(x.id), star: starNow(txt(x.star)), t: Number(x.t) }; }).filter(function (x) { return /^[SK]\d+$/.test(x.star) && x.t > 0; }),
      lost: (Array.isArray(d.lost) ? d.lost : []).map(function (x) { return { part: txt(x.part), star: starNow(txt(x.star)), why: txt(x.why), by: x.by === 'site' ? 'site' : 'student', fix: txt(x.fix), t: Number(x.t) || 0 }; }).filter(function (x) { return x.part; }),
      flags: Array.isArray(d.flags) ? d.flags.map(function (x) { return { part: txt(x.part), star: starNow(txt(x.star)), by: x.by === 'site' ? 'site' : 'student', t: Number(x.t) || 0, got: x.got == null ? null : Number(x.got), of: x.of == null ? null : Number(x.of), done: Number(x.done) || null, at: Number(x.at) || 0 }; }).filter(function (x) { return x.part; }) : null,
      added: (Array.isArray(d.added) ? d.added : []).map(function (x) { return { id: txt(x.id), name: txt(x.name), paper: txt(x.paper), topic: Number(x.topic) || 0, day: txt(x.day), got: Number(x.got), of: Number(x.of), by: x.by === 'school' ? 'school' : 'self', full: x.full === true, gone: x.gone === true, at: Number(x.at) || 0 }; }).filter(function (x) { return x.id && /^\d{4}-\d{2}-\d{2}$/.test(x.day) && x.of > 0; }),
      student: { key: txt(s.key), name: txt(s.name), cls: txt(s.cls), route: s.route === '4SD0' ? '4SD0' : '4PH1', exam: Number(s.exam) || null, readOnly: s.readOnly === true, box: Number(s.box) || undefined, long: s.long === true || undefined, use: s.use === true || undefined, answers: s.answers === true || undefined, added: s.added === true || undefined, target: Number(s.target) || null, extra: s.extra === true, extraPct: extraPct(s.extraPct), story: s.story !== false, examYear: s.examYear === undefined ? undefined : examYear(s.examYear) } };      // undefined: a script too old to keep it, so the student isn't asked each time
  }

  function begin(d, origin) {
    d = tidy(d);
    var old = meta(), gone = [];
    var other = !old || old.student.key !== d.student.key;     // someone else used this tab last: clear all of it
    for (var i = 0; i < SS.length; i++) if (other ? !/^hub-/.test(SS.key(i)) : /^hub:lk-.+-results$/.test(SS.key(i))) gone.push(SS.key(i));
    gone.forEach(raw.del);
    if (other) del0.call(LS, 'physlabs.shared.who');           // the initials the last student typed into a lab
    var skew = d.now > 0 ? d.now - Date.now() : 0;             // a laptop whose clock is wrong still saves the right time
    raw.set('hub:meta', JSON.stringify({ student: d.student, exams: d.exams, origin: origin, skew: Math.abs(skew) > 120000 ? skew : 0, keeps: !!d.kept, aside: !!d.off, flags: !!d.flags, look: d.teacher }));
    list('queue').forEach(function (e) { e.tab = tab(); keep('queue', e); });      // left by a tab that closed: this one sends it now (twice does no harm)
    list('refused').forEach(function (e) { e.tab = tab(); if (keep('queue', e)) drop('refused', e.id); });
    // the planner and half-finished quizzes: whatever is newer than this tab last had, for hub.js to put in place
    var kept = d.kept || {}, v = Object.assign({}, kept.v), when = Object.assign({}, kept.t), at = raw.json('hub:cs-kept-at', {}), newer = raw.json('hub:cs-kept', {});
    list('queue').forEach(function (e) { if (e.type === 'kept') { var o = parse(e.keep, {}); Object.keys(o).forEach(function (k) { if (!(when[k] > e.t)) { v[k] = o[k]; when[k] = e.t; } }); } });
    Object.keys(when).forEach(function (k) { if (when[k] > (at[k] || 0)) { newer[k] = v[k] === undefined ? null : v[k]; at[k] = when[k]; } });
    if (d.kept) {
      var told = other ? {} : facts(), seen = {}; Object.keys(v).forEach(function (k) { if (/^story[a-z]+$/.test(k) && Number(v[k]) > 0) told[k.slice(5)] = Number(v[k]); });
      raw.set('hub:lk-story', JSON.stringify(told)); MOMENTS.forEach(function (m) { var at = told['moment' + m.replace(/-/g, '')]; if (at) seen[m] = new Date(at).toISOString().slice(0, 10); }); raw.set('hub:lk-moments', JSON.stringify({ s: 'hub', seen: seen }));
      if (v.storyseen && typeof v.storyseen === 'object') { var last = {}; Object.keys(v.storyseen).forEach(function (s) { if (/^S\d+$/.test(s)) last[s] = Number(v.storyseen[s]) || 0; }); raw.set('hub:lk-map-seen', JSON.stringify(last)); }
    }
    raw.set('hub:cs-kept', JSON.stringify(newer)); raw.set('hub:cs-kept-at', JSON.stringify(at));
    var rate = d.ratings, res = d.results.concat(d.aside), off = d.off || {}, skills = (d.skills || []).slice(), core = d.core.slice(), st = d.student, have = {}, tests = {};
    d.tests.forEach(function (x) { tests[x.id] = x; });
    var lost = {}, flags = {}; d.lost.forEach(function (x) { lost[x.part] = x; }); (d.flags || []).forEach(function (x) { flags[x.part] = x; });
    var own = {}; d.added.forEach(function (x) { own[x.id] = x; });
    var learned = d.learned.slice(); learned.forEach(function (x) { have[x.id] = 1; });
    res.concat(skills, core).forEach(function (r) { have[r.id] = 1; });
    list('queue').forEach(function (e) {           // work not yet in the Sheet still counts on this screen, unless the Sheet has newer
      if (e.type === 'rating') e.pts.forEach(function (p) { if (d.rated[p] > e.t) return; if (e.level) rate[p] = e.level; else delete rate[p]; });
      else if (e.type === 'result' && !have[e.id]) { e.star = starNow(e.star); (/^Skill /.test(e.kind) ? skills : isCore(e.star) ? core : res).push(e); }
      else if (e.type === 'lesson') { if (!have[e.id]) learned.push({ id: e.id, star: starNow(e.star), t: e.t }); }
      else if (e.type === 'flag') (e.list || []).forEach(function (x) { if (!flags[x.part] || !(flags[x.part].at > e.t)) flags[x.part] = Object.assign({}, x, { star: starNow(x.star), at: e.t }); });
      else if (e.type === 'lost') (e.list || []).forEach(function (x) { if (!lost[x.part] || !(lost[x.part].t > e.t)) lost[x.part] = { part: x.part, star: starNow(x.star), why: x.why, by: x.by, fix: x.fix, t: e.t }; });
      else if (e.type === 'off') { if (!off[e.sit] || !(off[e.sit].t > e.t)) off[e.sit] = { t: e.t, off: e.off === true }; }
      else if (e.type === 'test') { if (!tests[e.test] || !(tests[e.test].t > e.t)) tests[e.test] = { id: e.test, topic: e.topic, date: e.date, t: e.t, gone: e.gone === true }; }
      else if (e.type === 'exam') { if (!own[e.exam] || !(own[e.exam].at > e.t)) own[e.exam] = Object.assign({}, e, { id: e.exam, at: e.t }); }
      else if (e.type === 'profile') ['target', 'extra', 'extraPct', 'story', 'examYear'].forEach(function (k) { if (e[k] !== undefined && !(d.set[k] > e.t)) st[k] = e[k]; });
    });
    var isOff = function (r) { var s = sitting(r); return !!s && flagged(r) && !!off[s] && off[s].off; }, every = res, not = {}, rec = {};
    Object.keys(off).forEach(function (s) { var m = /^(pp-[a-z0-9]{6,9})rec$/.exec(s); if (m && !off[s].off) rec[m[1]] = true; });
    res = every.filter(function (r) { return !isOff(r); });
    var by = {}, D = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    res.sort(function (a, b) { return a.t - b.t; }).forEach(function (r) {
      var k = slugOf(r.star), dt = new Date(r.t); if (!k) return;
      r.date = D[dt.getDay()] + ' ' + dt.getDate() + ' ' + M[dt.getMonth()];
      (by[k] = by[k] || []).push(r);
    });
    raw.set('hub:lk-set-aside', JSON.stringify(every.filter(isOff).map(function (r) { not[sitting(r)] = true; return r; })));
    raw.set('hub:lk-not-counted', JSON.stringify(not)); raw.set('hub:lk-on-record', JSON.stringify(rec));
    Object.keys(by).forEach(function (k) { raw.set('hub:lk-' + k + '-results', JSON.stringify(by[k])); });
    putSkills(skills);
    core.forEach(function (r) { r.who = 'hub'; });      // the skills pages and the student site keep a name with these
    if (core.length) raw.set('hub:lk-skills-results', JSON.stringify(skills.concat(core).sort(function (a, b) { return a.t - b.t; })));
    raw.set('hub:lk-learned', JSON.stringify(learned.sort(function (a, b) { return a.t - b.t; })));
    if (d.flags) raw.set('hub:lk-flags', JSON.stringify(Object.keys(flags).map(function (p) { var x = flags[p]; return { part: p, star: x.star, by: x.by, t: x.t, who: 'hub', got: x.got, of: x.of, done: x.done }; })));
    raw.set('hub:lk-added', JSON.stringify(Object.keys(own).sort().map(function (k) { var x = own[k]; return { id: k, who: 'hub', name: x.name, paper: x.paper, topic: x.topic, day: x.day, got: x.got, of: x.of, by: x.by, full: x.full, gone: x.gone }; })));
    raw.set('hub:lk-lost', JSON.stringify(Object.keys(lost).map(function (p) { lost[p].who = 'hub'; return lost[p]; })));
    raw.set('hub:lk-tests', JSON.stringify(Object.keys(tests).filter(function (i) { return !tests[i].gone; }).map(function (i) { return { id: i, topic: tests[i].topic, date: tests[i].date }; }).sort(function (a, b) { return a.date < b.date ? -1 : 1; })));
    raw.set('hub:lk-rate5', JSON.stringify(rate));
    raw.set('hub:lk-profile', JSON.stringify({ who: 'hub', name: st.name, cls: st.cls, board: 'edexcel', target: st.target, extra: st.extra, extraPct: st.extraPct, examYear: st.examYear || null }));
    raw.set('hub:lk-route', st.route);
    raw.set('hub:lk-papers', JSON.stringify(papers(every, not, rec)));
    raw.set('hub:cs-who', '"hub"');
    raw.set('hub:lk-student', st.key);     // the labs clear their own saved work when this changes
    raw.set('hub:lk-game', st.story ? 'on' : 'off');
  }

  /** Papers sat, worked out from their rows: one sitting = the same paper and time (topic/topic-views.js, savePaper). back = it came from the Sheet, without its name and grade. */
  function papers(rows, not, rec) {
    var by = {};
    rows.forEach(function (r) {
      var m = r.kind === 'Topic review' && /^Paper (.+?) (timed|untimed|paused)( late)?( few| early)?$/.exec(r.part || ''), k = m && r.t + ' ' + m[1]; if (!m) return;
      var p = by[k] = by[k] || { id: m[1], who: 'hub', t: r.t, got: 0, of: 0, counts: m[4] !== ' few' && countable(m[1], sitting(r), rec), part: r.part, self: 0, back: true, sit: sitting(r) };
      if (not[p.sit]) { p.aside = true; p.counts = false; }     // set aside as not finished
      p.got += r.got; p.of += r.of; if (!r.auto) p.self += (r.parts || []).length;
    });
    return Object.keys(by).map(function (k) { return by[k]; });
  }

  /** Core skills: the saved rows, and the passed rungs worked out from them (the shape skills/skills.js uses). */
  function putSkills(rows) {
    if (!rows.length) return;
    var all = raw.json('hub:lk-skills', {});
    rows.sort(function (a, b) { return a.t - b.t; }).forEach(function (r) {
      var d = new Date(r.t); r.date = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
      if (all[r.part]) all[r.part].tests = [];
    });
    rows.forEach(function (r) {
      var p = all[r.part] = all[r.part] || {}, learn = r.kind === 'Skill learn';
      if (!learn) (p.tests = p.tests || []).push({ d: r.date, got: r.got, of: r.of });
      if (r.pass && !p.pass) { p.pass = r.date; p.via = learn ? 'learn' : 'test'; }
    });
    raw.set('hub:lk-skills-results', JSON.stringify(rows));
    raw.set('hub:lk-skills', JSON.stringify(all));
  }

  /* ---- every page: the signed-in student instead of the demo one ---- */
  function results() {
    var out = [];
    for (var i = 0; i < SS.length; i++) if (/^hub:lk-.+-results$/.test(SS.key(i))) out = out.concat(raw.json(SS.key(i), []));
    out.forEach(function (r) { r.star = starNow(r.star); });
    return out.filter(function (r) { return r.id && r.star && !isCore(r.star) && !/^Skill /.test(r.kind); });    // skill points (S2.6) are not stars (S26)
  }
  function read() {
    var m = meta(), p = raw.json('hub:lk-profile', {}), R = raw.json('hub:lk-rate5', {}), res = results().concat(m.exams || []), now = Date.now() + (m.skew || 0);
    var stars = (window.LK_STARS_ALL || []).filter(function (s) { return !s.route || s.route === m.student.route; });
    m.student.examYear = examYear(p.examYear) || (m.student.examYear === undefined ? undefined : null); m.student.exam = examDate(m.student.exam, m.student.examYear);      // m is this call's own copy
    var state = CosmosStars.all(stars, res, R, p.target, now, m.student.exam);
    var core = window.LK_SKILL_STARS || [], done = raw.json('hub:lk-skills-results', []).filter(function (r) { return isCore(r.star); });
    return { core: { stars: core, results: done, state: CosmosStars.all(core, done, R, p.target, now, m.student.exam) }, student: m.student, target: p.target || null, stars: stars, ratings: R, results: res, state: state, steps: CosmosStars.nextSteps(stars, state, now), skew: m.skew || 0 };
  }
  var HOME = HERE + '../student/dashboard.html', FRAME = HERE + '../frame/index.html';      // FRAME: the page with the one menu, which opens Home (the dashboard, or the story's) inside it
  // pages whose numbers are still made up: a signed-in student goes to the student site's Home instead
  var MADE_UP = /\/(home-7(?:-ground|-ship)?|home-plain|index|planner|rocket|moment|task-demo|map|artefact|book-open|quote-cards|finished-arms)\.html$/;
  function boot() {
    if (!meta()) return;
    var story = storyOn();
    if (/\/mockups\/lightkeeper\/[^/]*$/.test(location.pathname) && MADE_UP.test(location.pathname) && !(story && STORY.test(location.pathname))) { location.replace(HOME + (/planner\.html$/.test(location.pathname) ? '#plan' : '')); return; }
    if (story && window === top_ && /\/student\/(dashboard|index)\.html$/.test(location.pathname)) {      // with the story on, Home is the story's
      var toStory = function () { if (storyOn() && /^(#(home)?)?$/.test(location.hash)) location.replace(HERE + 'home-7.html'); };
      window.addEventListener('hashchange', toStory); toStory();
    }
    if (/\/skills\/[^/]*$/.test(location.pathname) && !/[?&]who=/.test(location.search)) history.replaceState(null, '', location.pathname + location.search + (location.search ? '&' : '?') + 'who=hub' + location.hash);     // results there are kept with a name
    if (!window.LK_STARS_ALL) return;
    var d = read();
    window.LK_ROUTE = d.student.route; window.LK_STARS = d.stars;
    window.LK_STUDENT = { id: 'hub', students: {}, order: [], mod: {}, student: { name: d.student.name, cls: d.student.cls, target: d.target == null ? '–' : d.target }, launched: false, shutters: false, core: { mk: [0, 0, 0, 0], level: 0 }, used: function (k) { if (USES.indexOf(k) >= 0) note('use' + k); } };
    if (window.LK && LK.points) {
      if (d.student.route === '4SD0') LK.points = LK.points.filter(function (p) { return !p.route; });
      var starOf = {}, now = Date.now();
      d.stars.forEach(function (s) { s.pts.forEach(function (p) { starOf[p] = s.id; }); });
      LK.points.forEach(function (p) {
        var s = d.state[starOf[p.id]], l = d.ratings[p.id];
        p.r = !l ? null : l <= 2 ? 'r' : l === 3 ? 'a' : 'g';
        p.n = s ? s.stage : 0;
        p.ev = !s || !s.stage ? null : [0, 30, 70, 95][s.stage];     // only places the star in its stage; real scores come from the results
        p.next = s && s.due ? (s.fading ? -1 : Math.max(0, Math.ceil((s.due - now) / 86400000))) : null;
        p.gap = null;
        p.h = (meta().exams || []).filter(function (r) { return r.star === starOf[p.id]; }).map(function (r) { return [Math.max(0, Math.round((now - r.t) / 86400000)), 'exam', Math.round(100 * r.got / r.of)]; });
      });
      (LK.sims || []).forEach(function (x) { x.best = null; x.tries = 0; x.last = null; });
      (LK.missions || []).forEach(function (x) { x.got = null; });
    }
    if (raw.get('hub:lk-map-seen') == null) { var seen = {}; d.stars.forEach(function (s) { seen[s.id] = d.state[s.id].stage; }); raw.set('hub:lk-map-seen', JSON.stringify(seen)); if (story) keepPlan({ storyseen: seen }); }
    // the star chart and the map open a topic page in the whole browser window; keep it inside the hub
    if (/\/(chart|map)\.html$/.test(location.pathname) && window.LK_TOPIC_PAGE) {
      var page = window.LK_TOPIC_PAGE;
      window.LK_TOPIC_PAGE = function (id) { var u = page(id); if (u) top_.location.href = new URL(u, location.href).href; return null; };
      if (window === top_) window.addEventListener('hashchange', function () { var t = (location.hash.match(/^#realm-(\d)$/) || [])[1], p = t && (window.LK_TOPIC_PAGES || {})[t]; if (p) location.href = 'topic/' + p + '.html'; });
      if (window === top_) document.addEventListener('DOMContentLoaded', function () {
        var a = document.createElement('a'); a.href = story ? 'home-7.html' : HOME; a.textContent = 'Home';
        a.style.cssText = 'position:fixed;left:16px;top:16px;z-index:50;display:inline-flex;align-items:center;min-height:48px;padding:0 18px;border-radius:12px;border:1px solid var(--change-edge);background:var(--change);color:var(--ink);font:700 16px var(--font-body);text-decoration:none';
        document.body.appendChild(a);
      });
    }
    if (story && STORY.test(location.pathname)) document.write('<script src="' + HERE + 'story-live.js"><\/script>');
    if (/\/topic\//.test(location.pathname)) document.addEventListener('DOMContentLoaded', function () { topicPage(d); });
  }

  /** Topic pages: show the real 1 to 5 rating and save a new one when it's clicked. */
  function topicPage(d) {
    var D = window.DEMO; if (!D || typeof window.route !== 'function') return;
    function fill(now) { d.stars.forEach(function (s) { if (D[s.id]) D[s.id].conf = now[s.id].level || 0; }); }
    fill(d.state); window.route();
    document.addEventListener('click', function (e) {
      var b = e.target.closest('.conf .scale button'); if (!b) return;
      var id = (location.hash.match(/S\d+/) || [])[0], s = d.stars.filter(function (x) { return x.id === id; })[0]; if (!s) return;
      var l = Array.prototype.indexOf.call(b.parentNode.children, b) + 1, R = parse(localStorage.getItem('lk-rate5'), {});
      s.pts.forEach(function (p) { R[p] = l; });
      localStorage.setItem('lk-rate5', JSON.stringify(R));
      var y = window.scrollY; fill(read().state); window.route(); window.scrollTo(0, y);
    });
  }

  /* ---- quick page changes: GitHub lets the browser keep a file for 10 minutes only. Once a page is showing, fetch what the next
     pages need (the ones Home suggests, and any link pointed at), and again every 8 minutes, so opening them doesn't wait for the network ---- */
  var warmed = {};
  function warm(url) {
    var u = url.split('#')[0];
    if (u.indexOf(location.origin) !== 0 || !/\.html(\?|$)/.test(u) || Date.now() - (warmed[u] || 0) < 480000) return;
    warmed[u] = Date.now();
    fetch(u).then(function (r) { return r.ok ? r.text() : ''; }).then(function (t) {
      var topic = (u.match(/questions\/index\.html\?topic=(\w+)/) || [])[1], list = topic ? [topic + '-data.js'] : [];
      t.replace(/<(?:script src|link rel="stylesheet" href|link rel="preload" href)="([\w./-]+\.(?:js|css)(?:\?v=\w+)?)"/g, function (_, f) { list.push(f); });
      if (u.indexOf(FRAME) === 0) t.replace(/COSMOS_QUICK=\{page:'([\w./-]+\?v=\w+)'/, function (_, f) { list.push('../' + f); });
      list.forEach(function (f) { var a = new URL(f, u).href; if (Date.now() - (warmed[a] || 0) < 480000) return; warmed[a] = Date.now(); fetch(a).catch(function () {}); });
    }).catch(function () {});
  }
  function warmNext() {
    if (document.hidden || (navigator.connection || {}).saveData) return;
    var links = [HOME, location.href].concat([].map.call(document.querySelectorAll('.main1 a[href], .steps a[href], .next a[href]'), function (a) { return a.href; }));
    links.filter(function (u) { return !/\/sims\//.test(u); }).slice(0, 6).forEach(warm);
  }
  window.addEventListener('load', function () { setTimeout(warmNext, 600); setInterval(warmNext, 60000); });
  ['pointerover', 'focusin'].forEach(function (n) { document.addEventListener(n, function (e) { var a = e.target.closest && e.target.closest('a[href]'); if (a) warm(a.href); }); });

  // a lab in its own tab would be outside the hub and could not save, so its "new tab" button stays hidden
  document.addEventListener('DOMContentLoaded', function () { var b = document.getElementById('newTabBtn'); if (b) b.style.display = 'none'; });

  /* the older pages the student site opens look its made-up students up by name (?who=): signed in, there is only this one */
  if (!/\/student\//.test(location.pathname)) Object.defineProperty(window, 'StudentDemo', { configurable: true, set: function () {}, get: function () {
    var m = meta(), who = { hub: { name: m ? m.student.name : '', label: '', target: raw.json('hub:lk-profile', {}).target || null, old: 'hub' } };
    return { WHO: who, ORDER: [], build: function () { return null; } };
  } });

  window.COSMOS_HUB = H = { begin: begin, boot: boot, read: read, answers: answers, answered: answered, did: did, acted: acted, watched: watched, clock: clock, slugOf: slugOf, keepPlan: keepPlan, setsAside: setsAside, canAdd: canAdd, canStory: canStory, storyOn: storyOn, setStory: setStory, facts: facts, looking: looking, note: note, json: function (k, d) { return raw.json('hub:' + k, d); }, top: window === top_, home: FRAME, warm: warm, readOnly: !!(meta() && meta().student.readOnly), status: status, watch: function (f) { watchers.push(f); f(status()); }, root: ROOT, site: HERE };
  if (STORY.test(location.pathname)) document.write((window.LK_STARS_ALL ? '' : '<script src="' + HERE + 'stars.js"><\/script>') + '<script src="' + HERE + 'skill-stars.js"><\/script><script src="' + HERE + 'rocket-parts.js"><\/script>');
  if (!JOINED) document.write('<script src="' + HERE + 'star-rules.js"><\/script><script>COSMOS_HUB.boot()<\/script>');
})();
