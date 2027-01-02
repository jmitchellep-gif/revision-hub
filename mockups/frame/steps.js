/* PREVIEW (2 Jan 2027): the strip along the top of every activity. Only loaded with ?steps=on, which lasts for that tab; ?steps=off ends it (frame.js). Nobody else sees it, and it waits for John's yes.
     1. back to the key idea, then Learn, Quiz, Exam questions, Simulation, in the same place on every page. What each opens, its figures and the suggested one come from the Map's panel (TopicSpace.acts in student/topic.js).
     2. on exam questions, a second row: every question as a numbered button, with Previous and Next (COSMOS_RUN in lightkeeper/topic/topic-views.js).
     3. the end of a lesson, a quiz or the questions leads back to the key idea, not Home or Exams.
   Only steps.css says how it looks. F is what frame.js lends it. */
(function () {
  'use strict';
  var F = window.Steps, bar = document.createElement('nav'), was = '', list = [];
  bar.className = 'stp'; bar.hidden = true; F.stage.prepend(bar);
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function I(d) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>'; }
  var LEFT = I('M15 5l-7 7 7 7'), RIGHT = I('M9 5l7 7-7 7');

  /** What is on screen: {id: key idea or core skill, k: which of the four, over: finished, run: exam questions, name: when they aren't one key idea's}. Null where there is no strip. */
  function here() {
    var p = F.at(), D = F.win(F.dash), W = F.win(F.work), r, m; if (!D || !D.TopicSpace || !D.TopicSpace.acts) return null;
    if (p === 'run' || p === 'result') {
      r = p === 'run' ? D.Run.now() : D.Stu.last; if (!r || r.type === 'diagnostic') return null;
      var s = r.star || (r.stars || []).length === 1 && r.stars[0]; return s ? { id: s, k: r.type === 'learn' ? 'learn' : 'quiz', over: p === 'result' } : null;
    }
    if (!W || F.shown() !== F.work) return null;
    if (/\/sims\//.test(p)) { m = /[#&]from=(S\d+)/.exec(W.location.hash); var b = W.document.querySelector('#modeSeg [aria-pressed=true]'); return m ? { id: m[1], k: b ? { check: 'quiz', learn: 'learn' }[b.dataset.mode] || 'lab' : 'lab' } : null; }
    if (/\/skills\/index/.test(p)) { m = /#star\/(K\d+)(\/check)?/.exec(W.location.hash); return m ? { id: m[1], k: m[2] ? 'quiz' : 'learn' } : null; }
    if (/\/topic\/\w+\.html[^#]*#S\d+\/exam\/./.test(p) && W.COSMOS_RUN) {
      r = W.COSMOS_RUN(); if (!r) return null; var o = F.origin(), k = o && /^map\/s\d\/(K\d+)/.exec(o.p);
      return /^S\d+$/.test(r.what) ? { id: r.what, k: 'exam', run: r } : k ? { id: k[1], k: 'exam', run: r } : { k: 'exam', run: r, name: o ? o.name : 'Exams', go: o ? o.p : 'exams' };
    }
    return null;
  }
  /** A planned session carries on from the session, so the way back is there and nothing else is suggested. */
  function live(D, id) { var g = D.Plan && D.Plan.live && D.Plan.live(), s = g && g.steps[g.i], r = s && s.run; return !!(s && (s.star === id || r && (r.star === id || (r.stars || []).indexOf(id) >= 0))); }

  function tab(a, i, h, quiet) {
    var on = a.k === h.k, next = a.gold && !on && !quiet, note = next ? 'Next step' : a.fact;
    return '<button data-i="' + i + '"' + (on ? ' aria-current="step"' : next ? ' class="nx"' : '') + (a.go === 'none' && !on ? ' disabled' : '') + '><b>' + a.name + '</b>' + (note ? '<small>' + esc(note) + '</small>' : '') + '</button>';
  }
  function numbers(r) {
    var n = r.list.length, at = r.list.findIndex(function (x) { return x.id === r.id; }), word = function (x) { return (x.of ? x.got + ' of ' + x.of + ' marks' : 'Not done') + (x.flag ? ', flagged' : ''); };
    return '<div class="stp-n"><button class="stp-p" data-q="' + (at - 1) + '"' + (at > 0 ? '' : ' disabled') + '>' + LEFT + '<span>Previous</span></button><ol>' + r.list.map(function (x, i) {
      return '<li><button data-q="' + i + '"' + (i === at ? ' aria-current="true"' : '') + ' class="' + (x.of ? 'did' : '') + (x.flag ? ' flg' : '') + '" title="' + word(x) + '" aria-label="Question ' + (i + 1) + ', ' + word(x) + '">' + (i + 1) + '<i>' + (x.of ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>' : '') + '</i>' + (x.flag ? '<svg class="f" viewBox="0 0 12 14" aria-hidden="true"><path d="M2 13V1h8L8 4l2 3H2"/></svg>' : '') + '</button></li>'; }).join('') +
      '</ol><button class="stp-p" data-q="' + (at + 1) + '"' + (at < n - 1 ? '' : ' disabled') + '><span>Next</span>' + RIGHT + '</button></div>';
  }

  function paint() {
    var D = F.win(F.dash), h = here(), html = '', back = null; if (!F.on()) h = null;
    if (h) {
      var s = h.id && D.TopicSpace.acts(h.id), quiet = live(D, h.id); list = s ? s.acts : [];
      back = quiet ? { p: 'plan', name: 'Your session' } : s ? { p: s.home, name: s.name } : { p: h.go, name: h.name };
      html = '<div class="stp-t"><button class="stp-b" data-go="' + back.p + '">' + LEFT + '<span>' + esc(back.name) + '</span></button>' + (list.length ? '<div class="stp-a">' + list.map(function (a, i) { return tab(a, i, h, quiet); }).join('') + '</div>' : '') + '</div>' + (h.run ? numbers(h.run) : '');
      ends(h, back, quiet);
    }
    bar.hidden = !h; document.documentElement.classList.toggle('stp-on', !!h); paint.h = h;
    if (html === was) return; was = html; var l = bar.querySelector('ol'), x = l && l.scrollLeft; bar.innerHTML = html; whole(); bar.setAttribute('aria-label', back ? back.name : '');
    var c = bar.querySelector('ol [aria-current]'); if (c) { l = bar.querySelector('ol'); if (x != null) l.scrollLeft = x; if (c.offsetLeft < l.scrollLeft + 60 || c.offsetLeft > l.scrollLeft + l.clientWidth - 110) l.scrollLeft = c.offsetLeft - l.clientWidth / 2; }
  }
  /** Whole numbers only: the row is never wide enough for part of one. */
  function whole() {
    var l = bar.querySelector('ol'), b = l && l.querySelector('button'); if (!b) return; l.style.maxWidth = '';
    var w = b.offsetWidth + 4; if (l.scrollWidth > l.clientWidth) l.style.maxWidth = Math.floor((l.clientWidth + 4) / w) * w - 4 + 'px';
  }
  /** Where the last button of a page leads, and the page's own way back, which the strip replaces. */
  function ends(h, back, quiet) {
    var w = F.win(F.shown()), d = w && w.document; if (!d || !d.head) return;
    if (!d.getElementById('stp-in')) { var s = d.createElement('style'); s.id = 'stp-in'; s.textContent = 'html.in-frame.in-frame :is(.parthead .backlink,.headrow .backlink,body .backlink),#backStar,html.in-frame .l-leave.l-out,.result .end .quiet{display:none!important}'; d.head.appendChild(s); }
    d.documentElement.classList.toggle('stp-acts', list.length > 0);     // steps-in.css: a core skill's own Learn and Quiz buttons step aside
    if (quiet) return;
    var a = h.over ? d.querySelector('.result .end a.line[href="#home"]') : h.run && d.querySelector('a.btn.main[href*="#exams"]'); if (!a) return;
    a.setAttribute('href', (h.over ? '' : F.DASH) + '#' + back.p); a.textContent = 'Back to ' + back.name;
  }

  bar.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; var h = paint.h, W = F.win(F.work), D = F.win(F.dash);
    if (b.dataset.go) return F.go(b.dataset.go);
    if (b.dataset.q) { var q = h.run.list[+b.dataset.q]; W.location.hash = '#' + q.star + '/exam/' + encodeURIComponent(q.id); return; }
    var a = list[+b.dataset.i], s = h.id && D.TopicSpace.acts(h.id), back = s && { p: s.home, name: s.name }; if (!a || a.k === h.k && !h.over || a.go === 'none') return;
    if (a.go.run) {     // a lesson or a quiz on the dashboard's own pages: it is started from the key idea, so pausing leads back there
      if (F.shown() !== F.dash || !/^(run|result)$/.test(F.at())) D.location.replace(D.location.href.split('#')[0] + '#' + back.p);
      return setTimeout(function () { D.Run.start(a.go.run); F.go('run'); }, 30);
    }
    var u = F.placeOf(new URL(a.go.href, D.location.href).href); if (!u) return;
    if (/\/sims\//.test(u) && F.shown() === F.work && /\/sims\//.test(F.at()) && u.split('#')[0] === F.at().split('#')[0]) {     // the same simulation: its own button, so a quiz half way through is kept
      var m = /mode=(\w+)/.exec(u), g = W.document.querySelector('#modeSeg [data-mode="' + m[1] + '"]'); if (g) { g.click(); return paint(); }
    }
    F.go(u, false, back);
  });
  new ResizeObserver(function () { whole(); F.stage.style.setProperty('--stp', bar.offsetHeight + 'px'); }).observe(bar);
  addEventListener('storage', function () { setTimeout(paint, 60); });     // marks just saved on the page inside
  F.paint = paint; paint();
  /** For a page inside (sims/core/night.js): the key idea's activities, and a way to open one. */
  F.acts = function (id) { var s = F.win(F.dash).TopicSpace.acts(id); return s ? s.acts : []; };
  F.open = function (k) { var i = list.findIndex(function (a) { return a.k === k; }), b = bar.querySelector('.stp-a [data-i="' + i + '"]'); if (b) b.click(); };
})();
