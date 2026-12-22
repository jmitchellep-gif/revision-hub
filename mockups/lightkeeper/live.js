/* Cosmos hub, website side. Does nothing unless the page is open inside the hub's own frame ("cosmos-frame", made by
   hub/script/Index.html after a school sign-in). There it replaces the demo student with the signed-in one:

   - keeps every lk-* setting apart from the public demo's (stored as hub:lk-*), so the two never mix;
   - watches what the pages already save (ratings, Star checks, exam questions, target grade) and queues each change
     for the school Sheet. Nothing leaves the queue until the Sheet confirms it, so a lost connection loses nothing;
   - fills in LK.points and LK_STUDENT from saved results, using the star rules in star-rules.js.

   Loaded by student.js (first line), and directly by questions/index.html and the lab pages. See docs/hub.md. No emails or full names reach this file. */
(function () {
  'use strict';
  var top_ = null, w = window;
  try { for (;;) { if (w.name === 'cosmos-frame') { top_ = w; break; } if (w.parent === w) break; w = w.parent; void w.document; } } catch (e) {}
  if (!top_ || window.COSMOS_HUB) return;
  var HERE = document.currentScript.src.replace(/live\.js.*$/, ''), ROOT = HERE + '../../hub/';

  /* ---- storage: lk-* becomes hub:lk-*, and writes are noticed ---- */
  var LS = window.localStorage, SP = Storage.prototype, get0 = SP.getItem, set0 = SP.setItem, del0 = SP.removeItem;
  var raw = {
    get: function (k) { return get0.call(LS, k); }, set: function (k, v) { set0.call(LS, k, v); }, del: function (k) { del0.call(LS, k); },
    json: function (k, d) { try { var v = JSON.parse(get0.call(LS, k)); return v == null ? d : v; } catch (e) { return d; } }
  };
  function mine(s, k) { return s === LS && /^lk-/.test(k); }
  SP.getItem = function (k) { return get0.call(this, mine(this, k) ? 'hub:' + k : k); };
  SP.removeItem = function (k) { return del0.call(this, mine(this, k) ? 'hub:' + k : k); };
  SP.setItem = function (k, v) {
    if (!mine(this, k)) return set0.call(this, k, v);
    var old = get0.call(LS, 'hub:' + k);
    v = String(v);
    try { v = notice(k, old, v); } catch (e) { console.error('hub: could not queue ' + k, e); }
    return set0.call(LS, 'hub:' + k, v);
  };

  function uid() { return crypto.randomUUID ? crypto.randomUUID() : 'e' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 12); }
  function parse(s, d) { try { var v = JSON.parse(s); return v == null ? d : v; } catch (e) { return d; } }
  var meta = function () { return raw.json('hub:meta', null); };
  var RES = /^lk-(.+)-results$/;

  /** Work out what a page just changed, queue it, and return the value to store. */
  function notice(k, old, v) {
    var ev = [], t = Date.now();
    if (k === 'lk-rate5') {
      var a = parse(old, {}), b = parse(v, {}), by = {};
      Object.keys(b).forEach(function (p) { if (a[p] !== b[p]) (by[b[p]] = by[b[p]] || []).push(p); });
      Object.keys(a).forEach(function (p) { if (b[p] === undefined) (by[0] = by[0] || []).push(p); });
      Object.keys(by).forEach(function (l) { ev.push({ id: uid(), t: t, type: 'rating', level: +l, pts: by[l] }); });
    } else if (RES.test(k)) {
      var list = parse(v, []);
      list.forEach(function (r) {
        if (r.id) return;
        r.id = uid(); r.t = t;
        ev.push({ id: r.id, t: t, type: 'result', star: r.star, kind: r.kind, part: r.part || '', got: r.got, of: r.of, auto: r.auto, miss: r.miss, stop: r.stop, pass: r.pass });
      });
      v = JSON.stringify(list);
    } else if (k === 'lk-profile') {
      var p = parse(old, {}), q = parse(v, {}), c = {};
      if (q.target !== p.target && q.target) c.target = q.target;
      if (!!q.extra !== !!p.extra) c.extra = !!q.extra;
      if (Object.keys(c).length) { c.id = uid(); c.t = t; c.type = 'profile'; ev.push(c); }
    } else if (k === 'lk-game' && old !== null && old !== v) {
      ev.push({ id: uid(), t: t, type: 'profile', story: v !== 'off' });
    } else if (k === 'lk-route') {
      return (meta() || { student: { route: v } }).student.route;     // the course comes from the Sheet
    }
    var m = meta();
    if (ev.length && m && !m.student.readOnly) { box(box().concat(ev)); top_.postMessage({ cosmos: 1, type: 'queued' }, location.origin); }
    return v;
  }

  /* ---- the queue ---- */
  function boxKey() { return 'hub-queue:' + ((meta() || { student: { key: 'none' } }).student.key); }
  function box(v) { if (v === undefined) return raw.json(boxKey(), []); if (v.length) raw.set(boxKey(), JSON.stringify(v)); else raw.del(boxKey()); show(); }
  var problem = '', wait = 0, timer = 0, watchers = [];
  function status() { var n = box().length; return { waiting: n, problem: n ? problem : '' }; }
  function show() { var s = status(); watchers.forEach(function (f) { f(s); }); }

  function send() {
    if (window !== top_) return;
    clearTimeout(timer);
    var q = box(), now = Date.now(), m = meta();
    if (!q.length || !m) return;
    var due = q.filter(function (e) { return !e.sent || now - e.sent > 40000; }).slice(0, 50);
    if (due.length) {
      due.forEach(function (e) { e.sent = now; });
      box(q);
      window.parent.postMessage({ cosmos: 1, type: 'save', who: m.student.key, events: due.map(function (e) { var o = {}; for (var k in e) if (k !== 'sent') o[k] = e[k]; return o; }) }, m.origin);
    }
    timer = setTimeout(send, 41000);      // no answer by then: try again
  }
  if (window === top_) {
    window.addEventListener('message', function (e) {
      if (!e.data || e.data.cosmos !== 1) return;
      if (e.data.type === 'queued' && e.origin === location.origin) return send();
      var m = meta();
      if (e.source !== window.parent || !m || e.origin !== m.origin || e.data.who !== m.student.key) return;
      if (e.data.type === 'saved') {
        var gone = {}; (e.data.saved || []).concat(e.data.refused || []).forEach(function (id) { gone[id] = 1; });
        problem = ''; wait = 0;
        box(box().filter(function (x) { return !gone[x.id]; }));
        send();
      } else if (e.data.type === 'failed') {
        problem = e.data.message || 'No connection';
        var ids = e.data.ids || [];
        box(box().map(function (x) { if (ids.indexOf(x.id) >= 0) delete x.sent; return x; }));
        wait = Math.min(60000, (wait || 2500) * 2);
        clearTimeout(timer); timer = setTimeout(send, wait * (0.7 + 0.6 * Math.random()));
      }
    });
    window.addEventListener('online', function () { problem = ''; send(); });
    window.addEventListener('load', send);
  }

  /* ---- start: hub/start.html passes on what the Sheet sent ---- */
  function slugOf(star) {
    var s = (window.LK_STARS_ALL || []).filter(function (x) { return x.id === star; })[0], p = s && (window.LK_TOPIC_PAGES || {})[s.t];
    return p === 'radioactivity' ? 'rad' : p;
  }
  function begin(d, origin) {
    var old = meta(), gone = [];
    if (!old || old.student.key !== d.student.key) {     // someone else used this browser last: clear their copy, keep only their unsent queue
      for (var i = 0; i < LS.length; i++) if (/^hub:/.test(LS.key(i))) gone.push(LS.key(i));
    } else for (i = 0; i < LS.length; i++) if (/^hub:lk-.+-results$/.test(LS.key(i))) gone.push(LS.key(i));
    gone.forEach(raw.del);
    raw.set('hub:meta', JSON.stringify({ student: d.student, exams: d.exams, origin: origin }));
    var rate = d.ratings, res = d.results.slice(), skills = (d.skills || []).slice(), st = d.student, have = {};
    res.concat(skills).forEach(function (r) { have[r.id] = 1; });
    box().forEach(function (e) {           // work not yet in the Sheet still counts on this screen
      if (e.type === 'rating') e.pts.forEach(function (p) { if (e.level) rate[p] = e.level; else delete rate[p]; });
      else if (e.type === 'result' && !have[e.id]) (/^Skill /.test(e.kind) ? skills : res).push(e);
      else if (e.type === 'profile') ['target', 'extra', 'story'].forEach(function (k) { if (e[k] !== undefined) st[k] = e[k]; });
    });
    var by = {}, D = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    res.sort(function (a, b) { return a.t - b.t; }).forEach(function (r) {
      var k = slugOf(r.star), dt = new Date(r.t); if (!k) return;
      r.date = D[dt.getDay()] + ' ' + dt.getDate() + ' ' + M[dt.getMonth()];
      (by[k] = by[k] || []).push(r);
    });
    Object.keys(by).forEach(function (k) { raw.set('hub:lk-' + k + '-results', JSON.stringify(by[k])); });
    putSkills(skills);
    raw.set('hub:lk-rate5', JSON.stringify(rate));
    raw.set('hub:lk-profile', JSON.stringify({ name: st.name, cls: st.cls, board: 'edexcel', target: st.target, extra: st.extra }));
    raw.set('hub:lk-route', st.route);
    raw.set('hub:lk-student', st.key);     // the labs clear their own saved work when this changes
    raw.set('hub:lk-game', st.story ? 'on' : 'off');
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
    for (var i = 0; i < LS.length; i++) if (/^hub:lk-.+-results$/.test(LS.key(i))) out = out.concat(raw.json(LS.key(i), []));
    return out.filter(function (r) { return r.id && r.star && !/^Skill /.test(r.kind); });    // skill points (S2.6) are not stars (S26)
  }
  function read() {
    var m = meta(), p = raw.json('hub:lk-profile', {}), R = raw.json('hub:lk-rate5', {}), res = results().concat(m.exams || []), now = Date.now();
    var stars = (window.LK_STARS_ALL || []).filter(function (s) { return !s.route || s.route === m.student.route; });
    var today = CosmosStars.dayOf(now), n = res.filter(function (r) { return r.kind === 'Star check' && CosmosStars.dayOf(r.t) === today; }).length;
    var state = CosmosStars.all(stars, res, R, p.target, now);
    return { student: m.student, target: p.target || null, stars: stars, ratings: R, results: res, state: state, checksToday: n, steps: CosmosStars.nextSteps(stars, state, now, n) };
  }
  // pages whose numbers are still made up: a signed-in student goes to the hub's own Home instead
  var MADE_UP = /\/(home-7|home-plain|index|planner|rocket|moment|task-demo|map|artefact|book-open|quote-cards|finished-arms)\.html$/;
  function boot() {
    if (!meta()) return;
    if (/\/mockups\/lightkeeper\/[^/]*$/.test(location.pathname) && MADE_UP.test(location.pathname)) { location.replace(ROOT + 'home.html'); return; }
    if (!window.LK_STARS_ALL) return;
    var d = read();
    window.LK_ROUTE = d.student.route; window.LK_STARS = d.stars;
    window.LK_STUDENT = { id: 'hub', students: {}, order: [], mod: {}, student: { name: d.student.name, cls: d.student.cls, target: d.target == null ? '–' : d.target }, launched: false, shutters: false, core: { mk: [0, 0, 0, 0], level: 0 } };
    if (window.LK && LK.points) {
      if (d.student.route === '4SD0') LK.points = LK.points.filter(function (p) { return !p.route; });
      var starOf = {}, now = Date.now();
      d.stars.forEach(function (s) { s.pts.forEach(function (p) { starOf[p] = s.id; }); });
      LK.points.forEach(function (p) {
        var s = d.state[starOf[p.id]], l = d.ratings[p.id];
        p.r = !l ? null : l <= 2 ? 'r' : l === 3 ? 'a' : 'g';
        p.n = s ? s.stage : 0;
        p.ev = !s || !s.stage ? null : [0, 30, 55, 85][s.stage];     // only places the star in its stage; real scores come from the results
        p.next = s && s.due ? (s.fading ? -1 : Math.max(0, Math.ceil((s.due - now) / 86400000))) : null;
        p.gap = null;
        p.h = (meta().exams || []).filter(function (r) { return r.star === starOf[p.id]; }).map(function (r) { return [Math.max(0, Math.round((now - r.t) / 86400000)), 'exam', Math.round(100 * r.got / r.of)]; });
      });
      (LK.sims || []).forEach(function (x) { x.best = null; x.tries = 0; x.last = null; });
      (LK.missions || []).forEach(function (x) { x.got = null; });
    }
    if (raw.get('hub:lk-map-seen') == null) { var seen = {}; d.stars.forEach(function (s) { seen[s.id] = d.state[s.id].stage; }); raw.set('hub:lk-map-seen', JSON.stringify(seen)); }
    // the star chart opens a topic page in the whole browser window; keep it inside the hub
    if (/\/chart\.html$/.test(location.pathname) && window.LK_TOPIC_PAGE) {
      var page = window.LK_TOPIC_PAGE;
      window.LK_TOPIC_PAGE = function (id) { var u = page(id); if (u) location.href = u; return null; };
      document.addEventListener('DOMContentLoaded', function () {
        var a = document.createElement('a'); a.href = ROOT + 'home.html'; a.textContent = 'Home';
        a.style.cssText = 'position:fixed;left:16px;top:16px;z-index:50;display:inline-flex;align-items:center;min-height:48px;padding:0 18px;border-radius:12px;border:1px solid var(--change-edge);background:var(--change);color:var(--ink);font:700 16px var(--font-body);text-decoration:none';
        document.body.appendChild(a);
      });
    }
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

  window.COSMOS_HUB = { begin: begin, boot: boot, read: read, status: status, watch: function (f) { watchers.push(f); f(status()); }, root: ROOT, site: HERE };
  document.write('<script src="' + HERE + 'star-rules.js"><\/script><script>COSMOS_HUB.boot()<\/script>');
})();
