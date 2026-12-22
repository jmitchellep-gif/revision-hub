(function () {
  'use strict';
  var R = TeacherRules, STARS = LK_STARS, NOW = TeacherDemo.NOW, CLASSES = TeacherDemo.CLASSES;
  var TOPICS = ['', 'Forces', 'Electricity', 'Waves', 'Energy', 'Matter', 'Magnetism', 'Radioactivity', 'Astrophysics'];
  var raw = TeacherDemo.build(STARS), people = {}, view = { sort: 'name', tsort: 'need', all: false };
  var $ = function (id) { return document.getElementById(id); };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function date(t) { var x = new Date(t + 8 * 3600000); return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][x.getUTCDay()] + ' ' + x.getUTCDate() + ' ' + ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][x.getUTCMonth()]; }
  function cls(id) { return CLASSES.filter(function (c) { return c.id === id; })[0]; }
  function work() { CLASSES.forEach(function (c) { people[c.id] = raw.filter(function (s) { return s.cls === c.id; }).map(function (s) { return R.student(s, STARS, c.taught, NOW); }); }); }
  var CHEV = '<svg class="chev" viewBox="0 0 12 8" aria-hidden="true"><path d="M0 0h12L6 8z"/></svg>', GO = '<svg class="go" viewBox="0 0 9 16" aria-hidden="true"><path d="M1.5 1.5 7.5 8l-6 6.5"/></svg>',
    TICK = '<svg class="tick-i" viewBox="0 0 18 14" aria-hidden="true"><path d="M2 7l5 5L16 2"/></svg>',
    CLOCK = '<svg class="clock" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.6"/><path d="M8 4.2V8l2.6 1.8"/></svg>',
    LOGO = '<svg class="logo" viewBox="0 0 44 40" aria-hidden="true"><g transform="rotate(-24 22 20)"><ellipse class="o" cx="22" cy="20" rx="20" ry="11"/><ellipse class="o" cx="22" cy="20" rx="11" ry="6"/><circle class="d" cx="22" cy="20" r="4"/><circle class="m" cx="41" cy="17" r="3.4"/></g></svg>';

  // Where you are lives in the address, so the browser's Back button works: #11B, #11B/waves, #11B/dina, #11B/dina/waves
  function where() {
    var p = decodeURIComponent(location.hash.slice(1)).split('/'), w = { cls: p[0] === 'all' || cls(p[0]) ? p[0] : CLASSES[0].id };
    p.slice(1).forEach(function (x) {
      var t = TOPICS.map(function (n) { return n.toLowerCase(); }).indexOf(x);
      if (t > 0) w.topic = t; else if (cls(w.cls)) { var s = people[w.cls].filter(function (y) { return y.name.toLowerCase() === x; })[0]; if (s) w.student = s; }
    });
    if (w.cls === 'all') delete w.topic;
    else if (w.topic && cls(w.cls).taught.indexOf(w.topic) < 0) delete w.topic;
    return w;
  }
  /** A key idea's name, with an equation in it kept on one line. */
  function idea(x) { return esc(x.n).replace(/\(?[A-Z] = \w+\)?/, '<span class="eq">$&</span>'); }
  function link() { return '#' + [].slice.call(arguments).filter(Boolean).map(function (x) { return String(x); }).join('/'); }
  function emblem(t) { return '<img class="em" src="art/' + slug(t) + '.webp" alt="">'; }
  function slug(t) { return TOPICS[t].toLowerCase(); }

  /** One box. label = what a screen reader says it is about. */
  function box(b, label, go) {
    var c, txt, say;
    if (!b || b.state === 'none') { c = 'none'; txt = '–'; say = 'no work yet'; }
    else if (b.state === 'early') {   // the box names what is short: answers, or key ideas when there are answers enough
      var few = b.answers >= b.need, n = few ? b.ideas : b.answers;
      c = 'early'; txt = '<i class="b' + R.band(b.pct) + '"></i>' + n + (few ? ' idea' : ' answer') + (n === 1 ? '' : 's');
      say = 'early result, ' + b.answers + ' answers on ' + b.ideas + (b.ideas === 1 ? ' key idea' : ' key ideas');
    }
    else { c = 'b' + R.band(b.pct); txt = b.pct + '%' + (b.old ? CLOCK : ''); say = b.pct + '%' + (b.old ? ', older result, ' + date(b.at) : ''); }
    return '<button class="bx ' + c + '" data-go="' + esc(go) + '" aria-label="' + esc(label + ', ' + say) + '">' + txt + '</button>';
  }
  /** old = is there an older result on this page? */
  function key(old) { return '<ul class="key"><li><i class="b0"></i>Under 40%</li><li><i class="b1"></i>40–59%</li><li><i class="b2"></i>60–79%</li><li><i class="b3"></i>80% or more</li><li><i class="e"><i></i></i>Early result</li>' + (old ? '<li>' + CLOCK + 'Older result</li>' : '') + '<li><i class="e">–</i>No work</li></ul>'; }
  function anyOld(list, topics) { return list.some(function (s) { return topics.some(function (t) { return s.topics[t] && s.topics[t].old; }); }); }
  function seg(name, now, opts) { return '<div class="seg" role="group">' + opts.map(function (o) { return '<button data-set="' + name + '" data-v="' + o[0] + '" aria-pressed="' + (String(now) === o[0]) + '">' + o[1] + '</button>'; }).join('') + '</div>'; }
  function byName(a, b) { return a.name < b.name ? -1 : 1; }

  function why(r) {
    if (r.kind === 'never') return r.any ? 'Test marks only, no website work yet' : 'No work yet';
    if (r.kind === 'quiet') return 'No work since ' + date(r.t);
    if (r.kind === 'stuck') return 'Stuck after ' + r.tries + ' tries: ' + idea(r.star);
    if (r.kind === 'slip') return TOPICS[r.topic] + ' down from ' + r.from + '% to ' + r.to + '%';
    if (r.kind === 'sure') return 'Confident in ' + TOPICS[r.topic] + ', but ' + r.pct + '%';
    return 'Under 40% in ' + r.n + ' of ' + r.of + ' topics';
  }
  function teach(c, n) {
    var stars = STARS.filter(function (x) { return c.taught.indexOf(x.t) >= 0; });
    return '<ul class="next">' + R.ideas(people[c.id], stars).filter(function (i) { return i.red && i.common; }).slice(0, n).map(function (i) {
      return '<li><button data-go="' + link(c.id, slug(i.star.t)) + '" data-idea="' + i.star.id + '"><b>' + idea(i.star) + '</b><span class="l"><span class="trk"><i style="width:' + (100 * i.red / i.seen) + '%"></i></span><span>' + i.red + ' of ' + i.seen + ' under 40%</span></span></button></li>';
    }).join('') + '</ul>';
  }

  function classPage(w) {
    var shown = w.cls === 'all' ? CLASSES : [cls(w.cls)], many = shown.length > 1;
    var topics = TOPICS.map(function (_, i) { return i; }).slice(1).filter(function (t) { return shown.some(function (c) { return c.taught.indexOf(t) >= 0; }); });
    var by = topics.indexOf(view.sort) >= 0 ? view.sort : 0, sort = by || (view.sort === 'need' ? 'need' : 'name');
    function mark(s) { var b = s.topics[by]; return !b || b.state === 'none' ? null : b.state === 'early' ? 'early' : b.pct; }
    function byTopic(a, b) {      // early results and gaps stay at the bottom either way
      var x = mark(a), y = mark(b), i = x === null ? 2 : x === 'early' ? 1 : 0, j = y === null ? 2 : y === 'early' ? 1 : 0;
      return i - j || (i ? 0 : view.up ? y - x : x - y) || byName(a, b);
    }
    var h = '<section class="panel two"><div class="left"><div class="bar"><h2>Students</h2>' + seg('sort', sort, [['name', 'Name'], ['need', 'Needs help']]) +
      (many ? '' : '<div class="btn"><button data-menu="taught" aria-expanded="false">Topics taught ' + CHEV + '</button></div>' + (by ? '<button class="open" data-go="' + link(w.cls, slug(by)) + '">Open ' + TOPICS[by] + ' ' + GO + '</button>' : '')) + key(shown.some(function (c) { return anyOld(people[c.id], topics); })) + '</div>';
    h += '<div class="scroll"><div class="grid" style="--n:' + topics.length + '"><div class="row"><div class="hd"></div>' + topics.map(function (t) {
      return '<div class="hd">' + ('<button data-sort="' + t + '" aria-pressed="' + (by === t) + '">' + emblem(t) + '<span>' + TOPICS[t] + '</span>' + ('<svg class="arr" viewBox="0 0 12 8" ' + (by === t ? 'role="img" aria-label="' + (view.up ? 'highest first' : 'lowest first') + '"' : 'aria-hidden="true"') + '><path d="' + (view.up && by === t ? 'M0 0h12L6 8z' : 'M0 8h12L6 0z') + '"/></svg>') + '</button>') + '</div>'; }).join('') + '</div>';
    shown.forEach(function (c) {
      if (many) h += '<div class="grp">' + c.id + '</div>';
      people[c.id].slice().sort(by ? byTopic : view.sort !== 'need' ? byName : function (a, b) { return R.need(a, c.taught) - R.need(b, c.taught) || byName(a, b); }).forEach(function (s) {
        h += '<div class="row"><div class="nmc"><button class="nm" data-go="' + link(c.id, s.name.toLowerCase()) + '">' + esc(s.name) + '</button></div>' + topics.map(function (t) {
          return c.taught.indexOf(t) < 0 ? '<div></div>' : '<div>' + box(s.topics[t], s.name + ', ' + TOPICS[t], link(c.id, s.name.toLowerCase(), slug(t))) + '</div>'; }).join('') + '</div>';
      });
    });
    h += '</div></div></div><aside class="side"><div class="stick"><h2>Teach next</h2>' + shown.map(function (c) { return (many ? '<h3 class="cls">' + c.id + '</h3>' : '') + teach(c, many ? 2 : 3); }).join('');
    var who = R.checkIn([].concat.apply([], shown.map(function (c) { return people[c.id]; }))), total = who.length;
    if (!view.who) who = who.slice(0, 5);
    if (who.length) h += '<hr><h2>Check in with</h2><ul class="who">' + who.map(function (s) {
      var t = s.reason.topic; return '<li><button data-go="' + link(s.cls, s.name.toLowerCase(), t && slug(t)) + '"><span><b>' + esc(s.name) + (many ? ' · ' + s.cls : '') + '</b><span>' + why(s.reason) + '</span></span>' + GO + '</button></li>'; }).join('') + '</ul>' + (total > 5 ? '<button class="more" data-who>' + (view.who ? 'Show fewer' : 'Show all ' + total) + '</button>' : '');
    return h + '</div></aside></section>';
  }

  function topicPage(w) {
    var c = cls(w.cls), list = people[c.id], ideas = R.ideas(list, STARS.filter(function (x) { return x.t === w.topic; })), all = view.all || ideas.length <= 6;
    var cols = all ? ideas : ideas.slice(0, 6), pick = view.idea && ideas.filter(function (i) { return i.star.id === view.idea; })[0];
    if (pick && cols.indexOf(pick) < 0) cols = cols.slice(0, 5).concat(pick);
    function v(s) { var b = pick ? s.stars[pick.star.id] : s.topics[w.topic]; return b.state === 'judged' ? b.pct : b.state === 'early' ? 200 : 300; }
    var rows = list.slice().sort(view.tsort === 'name' ? byName : function (a, b) { return v(a) - v(b) || byName(a, b); });
    var seen = list.filter(function (s) { return s.topics[w.topic].state === 'judged'; }), reds = seen.filter(function (s) { return R.band(s.topics[w.topic].pct) === 0; });
    var h = '<section class="panel one"><div class="bar"><h2>Who needs help</h2>' + seg('tsort', view.tsort, [['need', 'Needs help'], ['name', 'Name']]) +
      (ideas.length > 6 ? seg('all', view.all, [['false', 'Weakest 6'], ['true', 'All ' + ideas.length + ' key ideas']]) : '') + key(anyOld(list, [w.topic])) + '</div>';
    h += '<div class="scroll' + (cols.length > 8 ? ' wide' : '') + '"><div class="grid" style="--n:' + (cols.length + 1) + '"><div class="row"><div class="hd idea"></div><div class="hd idea"><button data-idea="" aria-pressed="' + !pick + '"><span>All of ' + TOPICS[w.topic] + '</span><span><small>' + reds.length + ' of ' + seen.length + ' under 40%</small><span class="trk"><i style="width:' + 100 * reds.length / (seen.length || 1) + '%"></i></span></span></button></div>' + cols.map(function (i) {
      return '<div class="hd idea"><button data-idea="' + i.star.id + '" aria-pressed="' + (pick === i) + '"><span>' + idea(i.star) + '</span><span><small>' + (i.seen ? i.red + ' of ' + i.seen + ' under 40%' : 'No results yet') + '</small><span class="trk"><i style="width:' + (i.seen ? 100 * i.red / i.seen : 0) + '%"></i></span></span></button></div>'; }).join('') + '</div>';
    rows.forEach(function (s) {
      var go = link(c.id, s.name.toLowerCase(), slug(w.topic));
      h += '<div class="row"><div class="nmc"><button class="nm" data-go="' + go + '">' + esc(s.name) + '</button></div><div>' + box(s.topics[w.topic], s.name + ', ' + TOPICS[w.topic], go) + '</div>' +
        cols.map(function (i) { return '<div>' + box(s.stars[i.star.id], s.name + ', ' + i.star.n, go) + '</div>'; }).join('') + '</div>';
    });
    return h + '</div></div></section>';
  }

  var STAR = '<svg class="st" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.6l2.6 5.4 5.9.8-4.3 4.1 1 5.9L10 15l-5.2 2.8 1-5.9L1.5 7.8l5.9-.8z"/></svg>',
    WARN = '<svg class="warn" viewBox="0 0 20 18" aria-hidden="true"><path d="M10 1.5 19 17H1z"/><path class="in" d="M10 7v4.5M10 14v.2"/></svg>';
  /** Confidence: five dots in one colour, never the result colours, so the two can't be mixed up. sure = rated high but scoring low. */
  function conf(v, sure) {
    var h = ''; for (var i = 0; i < 5; i++) h += '<i style="--f:' + Math.round(100 * Math.max(0, Math.min(1, (v || 0) - i))) + '%"></i>';
    return '<span class="conf' + (sure ? ' sure' : '') + '">' + (sure ? WARN.replace('aria-hidden="true"', 'role="img" aria-label="Higher than results"') : '') + '<span class="dots" aria-hidden="true">' + h + '</span>';
  }
  /** A box that isn't a button. */
  function still(b) { return box(b, '', '').replace('<button', '<span').replace('</button>', '</span>').replace(/ data-go=""| aria-label="[^"]*"/g, ''); }

  function marks(x) { return x.got + ' of ' + x.of + ' marks'; }

  function studentPage(w) {
    var c = cls(w.cls), s = w.student, open = w.topic || (s.weak[0] || {}).t || c.taught[0];
    var h = '<div class="pair"><section class="panel topics"><div class="bar"><h2>Topics</h2><ul class="key"><li>' + STAR.replace('"st"', '"st on"') + 'Stars lit</li><li><span class="dots"><i style="--f:100%"></i></span>Confidence, out of 5</li>' + (anyOld([s], c.taught) ? '<li>' + CLOCK + 'Older result</li>' : '') + '</ul></div><div class="cards">' + c.taught.map(function (t) {
      var b = s.topics[t], sure = R.sure(b.conf, b);
      return '<button class="card" data-go="' + link(c.id, s.name.toLowerCase(), slug(t)) + '" aria-pressed="' + (t === open) + '"><span class="h">' + emblem(t) + '<b>' + TOPICS[t] + '</b>' + still(b) + '</span>' +
        '<span class="f">' + STAR.replace('"st"', '"st on"') + '<span class="gold"><i style="width:' + 100 * b.lit / b.total + '%"></i></span><span>' + b.lit + ' of ' + b.total + '</span></span>' +
        '<span class="f"><span>Confidence</span>' + (b.conf ? conf(b.conf, sure) + '<b>' + b.conf.toFixed(1) + '</b></span>' : '<span>–</span>') + '</span></button>';
    }).join('') + '</div></section>';
    var o = s.topics[open], ideas = STARS.filter(function (x) { return x.t === open; });
    function v(x) { var b = s.stars[x.id]; return b.state === 'judged' ? b.pct : b.state === 'early' ? 200 + b.pct : 400; }
    ideas.sort(function (a, b) { return v(a) - v(b); });
    h += '<section class="panel topic" id="open"><h2>' + emblem(open) + TOPICS[open] + (o.old && o.from !== 'teacher' ? '<span class="since">Last result ' + date(o.at) + '</span>' : '') + '</h2>';
    if (o.teacher) h += '<div class="then"><div><span>' + esc(o.teacher.name) + '<br>' + date(o.teacher.t) + '<br>' + marks(o.teacher) + '</span>' + still({ state: 'judged', pct: o.teacher.pct }) + '</div><svg class="to" viewBox="0 0 28 14" aria-hidden="true"><path d="M1 7h25M20 1l6 6-6 6"/></svg><div><span>Website<br>since then</span>' + still(o.since) + '</div></div>';
    if (R.sure(o.conf, o)) h += '<p class="note">' + WARN + 'Confident, but scoring ' + o.pct + '%</p>';
    // Say so when every score below comes from a teacher-marked paper and none from the website
    var worked = ideas.filter(function (x) { return s.stars[x.id].state !== 'none'; });
    var allTest = worked.length > 0 && worked.every(function (x) { return s.stars[x.id].from !== 'website'; });
    h += '<table><thead><tr><th>Key idea</th><th>' + (allTest ? 'Test score' : 'Score') + '</th><th>Star</th><th>Confidence</th></tr></thead><tbody>' + ideas.map(function (x) {
      var b = s.stars[x.id], lit = b.stage >= 2;
      return '<tr' + (view.hit === x.id ? ' class="hit"' : '') + '><th scope="row">' + idea(x) + (o.from === 'website' && b.from === 'teacher' ? '<small>' + esc(b.teacher.name) + ', <span class="eq">' + marks(b.teacher) + '</span>' + '</small>' : '') + '</th><td>' + still(b) + '</td><td><span role="img" aria-label="' + (lit ? 'Lit' : 'Not lit') + '">' + (lit ? STAR.replace('"st"', '"st on"') : STAR) + '</span></td><td>' + (b.level ? conf(b.level) + '<b>' + b.level + '</b></span>' : '<span class="conf"><b>–</b></span>') + '</td></tr>';
    }).join('') + '</tbody></table></section></div>';
    return h;
  }
  function studentHead(w, all) {
    var s = w.student, f = s.weak.slice(0, 2);
    return '<span class="last">' + (all ? s.cls + ' · ' : '') + (s.last ? 'Last worked ' + date(s.last) : s.any ? 'Test marks only, no website work yet' : 'No work yet') + '</span>' + (f.length ? '<div class="first"><span>Work on first</span>' + f.map(function (x) {
      return '<button data-go="' + link(w.cls, s.name.toLowerCase(), slug(x.t)) + '" data-hit="' + x.id + '">' + idea(x) + '</button>'; }).join('') + '</div>' : '');
  }

  function crumb(kind, text, up) {
    return '<span class="crumb">' + (up ? '<button class="up" data-go="' + up + '">' + esc(text) + '</button><button class="pick" data-menu="' + kind + '" aria-expanded="false" aria-label="Change ' + kind + '">' + CHEV + '</button>'
      : '<button class="pick only" data-menu="' + kind + '" aria-expanded="false">' + esc(text) + ' ' + CHEV + '</button>') + '</span>';
  }
  function draw(keep) {
    var w = where(), sub = w.student || w.topic, name = w.cls === 'all' ? 'All classes' : w.cls, all = sub && view.from === 'all', title = w.student ? w.student.name : w.topic ? TOPICS[w.topic] : 'Class overview';
    $('trail').innerHTML = LOGO + '<span>Cosmos</span><span class="sep">/</span>' + crumb('class', all ? 'All classes' : name, sub && (all ? '#all' : link(w.cls))) + (sub ? '<span class="sep">/</span>' + crumb(w.student ? 'student' : 'topic', title) : '');
    $('title').innerHTML = (w.topic && !w.student ? emblem(w.topic) : '') + esc(title); document.title = 'Cosmos · ' + (sub ? title : name);
    $('main').innerHTML = w.student ? studentPage(w) : w.topic ? topicPage(w) : classPage(w);
    $('under').innerHTML = w.student ? studentHead(w, all) : '<span class="last">' + (all ? w.cls + ' · ' : '') + 'Physics 4PH1 · Updated ' + date(NOW) + '</span>'; document.body.classList.toggle('stu', !!w.student);
    if (!keep) scrollTo(0, 0);
  }

  // The teacher's place: how each page was left (sort, scroll, what was clicked), so going back returns to it.
  // One place for each step in the browser's history, kept until the tab closes, so a reload doesn't lose it.
  var VIEW = ['sort', 'up', 'tsort', 'all', 'idea', 'who', 'hit'], left = false, kept = { places: {}, last: {}, n: 0 };
  try { kept = JSON.parse(sessionStorage.getItem('cosmos-teacher-place')) || kept; } catch (e) { /* storage blocked: places last until a reload */ }
  function hashOf(w) { return link(w.cls, w.student && w.student.name.toLowerCase(), w.topic && slug(w.topic)); }
  function step(from) { history.replaceState({ id: ++kept.n, from: from }, ''); }
  function leave(b) {
    var p = { y: scrollY, view: {} }, s = document.querySelector('.scroll');
    VIEW.forEach(function (k) { p.view[k] = view[k]; });
    if (s) { p.sx = s.scrollLeft; p.sy = s.scrollTop; }
    if (b && b.closest('main')) p.at = [].indexOf.call($('main').querySelectorAll('button'), b);
    kept.places[here.id] = p; kept.last[here.hash] = here.id;
    try { sessionStorage.setItem('cosmos-teacher-place', JSON.stringify(kept)); } catch (e) { /* as above */ }
  }
  function back(p) {
    VIEW.forEach(function (k) { view[k] = p.view[k]; });
    draw(true);
    var s = document.querySelector('.scroll'), b = $('main').querySelectorAll('button')[p.at];
    if (s) { s.scrollLeft = p.sx; s.scrollTop = p.sy; }
    (b || $('title')).focus({ preventScroll: true });
    scrollTo(0, p.y);
  }

  function shut() { var m = document.querySelector('.menu'); if (!m) return; var b = document.querySelector('[data-menu][aria-expanded=true]'); m.remove(); if (b) { b.setAttribute('aria-expanded', 'false'); return b; } }
  function open(btn) {
    var kind = btn.dataset.menu, w = where(), m = document.createElement('div'), items = [];
    m.className = 'menu' + (btn.getBoundingClientRect().left > innerWidth / 2 ? ' rt' : '');
    if (kind === 'class') items = CLASSES.map(function (c) { return [c.id, link(c.id), w.cls === c.id && view.from !== 'all']; }).concat([['All classes', '#all', w.cls === 'all' || view.from === 'all']]);
    if (kind === 'student') items = people[w.cls].slice().sort(byName).map(function (s) { return [s.name, link(w.cls, s.name.toLowerCase(), w.topic && slug(w.topic)), s === w.student]; });
    if (kind === 'topic') items = cls(w.cls).taught.map(function (t) { return [TOPICS[t], link(w.cls, slug(t)), t === w.topic]; });
    m.innerHTML = kind === 'taught' ? TOPICS.slice(1).map(function (n, i) { return '<label><input type="checkbox" data-taught="' + (i + 1) + '"' + (cls(w.cls).taught.indexOf(i + 1) >= 0 ? ' checked' + (cls(w.cls).taught.length === 1 ? ' disabled' : '') : '') + '>' + n + '</label>'; }).join('')
      : items.map(function (i) { return '<button data-go="' + i[1] + '" aria-current="' + i[2] + '">' + esc(i[0]) + (i[2] ? TICK : '') + '</button>'; }).join('');
    btn.setAttribute('aria-expanded', 'true'); btn.parentNode.appendChild(m);
    (m.querySelector('[aria-current=true]') || m.querySelector('button,input')).focus();
    m.scrollIntoView({ block: 'nearest' });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('button'), inMenu = e.target.closest('.menu');
    if (inMenu && !b) return;
    var was = b && b.dataset.menu && b.getAttribute('aria-expanded') === 'true';
    var shutNow = !inMenu && document.querySelector('.menu');
    shut();
    if (!b || was || (shutNow && !b.dataset.menu)) return;
    var x = b.dataset;
    if (x.menu) return open(b);
    if (x.who != null) { view.who = !view.who; draw(true); document.querySelector('.more').focus({ preventScroll: true }); return; }
    if (x.set) { view[x.set] = x.set === 'all' ? x.v === 'true' : x.v; draw(true); var again = document.querySelector('[data-set="' + x.set + '"][data-v="' + x.v + '"]'); if (again) again.focus(); return; }
    if (x.sort) { var t = +x.sort; view.up = view.sort === t && !view.up; view.sort = t; draw(true); document.querySelector('[data-sort="' + t + '"]').focus(); return; }
    if (x.go && location.hash !== x.go) { leave(b); left = true; }
    if (x.idea != null) { view.idea = x.idea || null; view.tsort = 'need'; }
    if (x.go) {
      if (x.idea == null) view.idea = null;
      view.hit = x.hit || null;
      if (b.closest('.menu') && where().cls !== x.go.slice(1).split('/')[0]) view.sort = 'name';
      if (location.hash === x.go) { draw(true); find(); } else location.hash = x.go;
    }
    else if (x.idea != null) { draw(true); document.querySelector('.hd [data-idea="' + x.idea + '"]').focus(); }
  });
  document.addEventListener('change', function (e) {
    var t = +e.target.dataset.taught; if (!t) return;
    var c = cls(where().cls), at = c.taught.indexOf(t);
    if (at >= 0) c.taught.splice(at, 1); else c.taught.push(t);
    c.taught.sort(); work(); draw(true);
    open(document.querySelector('[data-menu=taught]')); document.querySelector('[data-taught="' + t + '"]').focus();
  });
  document.addEventListener('focusout', function (e) { var m = document.querySelector('.menu'); if (m && e.relatedTarget && !m.parentNode.contains(e.relatedTarget)) shut(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { var b = shut(); if (b) b.focus(); return; }
    var m = document.querySelector('.menu'); if (!m || (e.key !== 'ArrowDown' && e.key !== 'ArrowUp')) return;
    var l = [].slice.call(m.querySelectorAll('button,input')), i = l.indexOf(document.activeElement); e.preventDefault();
    l[(i + (e.key === 'ArrowDown' ? 1 : l.length - 1)) % l.length].focus();
  });
  function find() { var h = document.querySelector('.hit'); if (h) h.scrollIntoView({ block: 'nearest' }); }
  var was = {};
  var here;
  addEventListener('hashchange', function () {
    var now = where(), same = was.student && now.student === was.student, top = !now.student && !now.topic, from = view.from;
    if (!left) leave();                                          // Back, Forward or a typed address
    left = false;
    var known = history.state && history.state.id, place = kept.places[known];
    // Up the trail to the page this one was opened from counts as going back; anywhere else starts at the top
    if (!known && top && !(was.top && was.cls !== now.cls) && now.cls === (from || was.cls)) place = kept.places[kept.last[hashOf(now)]];
    if (!known) step(top ? null : was.cls === 'all' ? 'all' : now.cls === was.cls ? from : null);
    view.from = history.state.from;                              // 'all' = opened from All classes, so the trail leads back there
    was = now; was.top = top; here = { id: history.state.id, hash: hashOf(now) };
    if (place) return back(place);
    draw(same);
    if (!same) { $('title').focus({ preventScroll: true }); return; }
    document.querySelector('.card[aria-pressed=true]').focus({ preventScroll: true });
    if (innerWidth <= 1100) $('open').scrollIntoView();
    find();
  });

  addEventListener('pagehide', function () { leave(); });
  history.scrollRestoration = 'manual';
  work(); was = where(); was.top = !was.student && !was.topic;
  if (!history.state || !history.state.id) step(null);
  view.from = history.state.from; here = { id: history.state.id, hash: hashOf(was) };
  if (kept.places[here.id]) back(kept.places[here.id]); else draw();
})();
