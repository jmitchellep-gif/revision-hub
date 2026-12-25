/* The teacher's class page, a mock-up from ChatGPT's draft (design-collaboration/briefs/teacher-dashboard-chatgpt-draft.html).
   Facts only, no advice. Every number is worked out from the students' results by rules.js, as on the current teacher page. */
(function () {
  'use strict';
  var R = TeacherRules, NOW = TeacherDemo.NOW, CLASSES = TeacherDemo.CLASSES, DAY = 86400000, PAPER = 30;      // an exam counts towards the grade from 30 marks (John)
  var TOPICS = ['Forces', 'Electricity', 'Waves', 'Energy', 'Matter', 'Magnetism', 'Radioactivity', 'Astrophysics'], SKILLS = ['Calculations', 'Data and graphs', 'Practical skills', 'Exam technique'];
  var raw = ClassDemo.build(), people = {}, sort = { by: 'name', up: true }, back = null;
  var $ = function (q) { return document.querySelector(q); };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function date(t) { var x = new Date(t + 8 * 3600000); return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][x.getUTCDay()] + ' ' + x.getUTCDate() + ' ' + ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][x.getUTCMonth()]; }
  function mean(v) { return v.length ? v.reduce(function (a, x) { return a + x; }, 0) / v.length : null; }
  function count(n, w) { return n + ' ' + w + (n === 1 ? '' : 's'); }
  function cls(id) { return CLASSES.filter(function (c) { return c.id === id; })[0]; }
  function starsOf(c) { var r = ClassDemo.ROUTE[c.id]; return LK_STARS_ALL.filter(function (x) { return !x.route || x.route === r; }); }
  function idea(x) { return esc(x).replace(/\(?[A-Z] = \w+\)?/, '<span class="eq">$&</span>'); }

  /* ---- grades: '7' for Physics, '7-6' for Double Award ---- */
  function grades(c) { return COSMOS_GRADES[ClassDemo.ROUTE[c.id]]; }
  function gradeAt(c, pct) { var G = grades(c); for (var i = 0; i < G.pct.length; i++) if (pct >= G.pct[i]) return G.grades[i]; return 'U'; }
  /** The exams that count towards a student's grade, oldest first: 30 marks or more. */
  function exams(s) {
    var by = {}; s.results.forEach(function (r) { if (r.kind === 'Teacher exam') { var e = by[r.name] = by[r.name] || { name: r.name, t: r.t, got: 0, of: 0 }; e.got += r.got; e.of += r.of; } });
    return Object.keys(by).map(function (k) { return by[k]; }).filter(function (e) { return e.of >= PAPER; }).sort(function (a, b) { return a.t - b.t; });
  }

  function work() {
    CLASSES.forEach(function (c) {
      var stars = starsOf(c);
      people[c.id] = raw.filter(function (s) { return s.cls === c.id; }).map(function (s) {
        var o = R.student(s, stars, c.taught, NOW), seen = {}, sk = {};
        o.target = s.target; o.exams = exams(s); o.exam = mean(o.exams.map(function (e) { return 100 * e.got / e.of; }));
        s.results.forEach(function (r) { if (r.kind !== 'Teacher exam') seen[r.star] = 1; }); s.skills.forEach(function (r) { seen[r.star] = 1; (sk[r.star] = sk[r.star] || []).push(r); });
        o.seen = seen; o.cols = {}; o.points = {};
        c.taught.forEach(function (t) {
          var b = o.topics[t], mine = stars.filter(function (x) { return x.t === t; });
          b.total = mine.length; b.tried = mine.filter(function (x) { return seen[x.id]; }).length; o.cols['t' + t] = b;
        });
        ClassDemo.SIZE.forEach(function (n, i) {
          var k = i + 1, b = R.box(s.skills.filter(function (r) { return r.star.charAt(1) === String(k); }), true);
          b.old = b.state === 'judged' && NOW - b.at > 28 * DAY; b.total = n; b.tried = 0;
          for (var j = 1; j <= n; j++) { var id = 'S' + k + '.' + j; o.points[id] = R.box(sk[id] || [], false); if (seen[id]) b.tried++; }
          o.cols['k' + k] = b;
        });
        return o;
      });
    });
  }

  /* ---- the parts of the table ---- */
  var CLOCK = '<svg class="t-ck" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.6"/><path d="M8 4.2V8l2.6 1.8"/></svg>';
  function box(b, label, attr) {
    var c, txt, say;
    if (!b || b.state === 'none') { c = 't-none'; txt = '–'; say = 'no work yet'; }
    else if (b.state === 'early') { var few = b.answers >= b.need && b.ideas, n = few ? b.ideas : b.answers; c = 't-early'; txt = say = count(n, few ? 'idea' : 'answer'); say = 'too few answers yet: ' + say; }
    else { c = 't-r' + R.band(b.pct); txt = b.pct + '%' + (b.old ? CLOCK : ''); say = b.pct + '% of marks' + (b.old ? ', newest work ' + date(b.at) : ''); }
    return attr ? '<button class="t-bx ' + c + '" ' + attr + ' aria-label="' + esc(label + ': ' + say) + '">' + txt + '</button>' : '<span class="t-bx ' + c + '">' + txt + '</span>';
  }
  function head(key, label, c) {
    var on = sort.by === key;
    return '<button class="t-hd ' + c + '" data-sort="' + key + '" aria-pressed="' + on + '"><span>' + label + '</span><svg viewBox="0 0 12 8" ' + (on ? 'role="img" aria-label="' + (key === 'name' ? sort.up ? 'A to Z' : 'Z to A' : sort.up ? 'lowest first' : 'highest first') + '"' : 'aria-hidden="true"') + '><path d="' + (on && !sort.up ? 'M0 0h12L6 8z' : 'M0 8h12L6 0z') + '"/></svg></button>';
  }
  var SPLIT = '<div class="t-kn"></div><div></div><div class="t-sk"></div>';      // the space between the two panels
  function cell(html, k) { return '<div class="t-c ' + k + '">' + html + '</div>'; }
  function columns(taught) { return taught.map(function (t) { return { key: 't' + t, n: TOPICS[t - 1], k: 't-kn' }; }).concat(SKILLS.map(function (n, i) { return { key: 'k' + (i + 1), n: n, k: 't-sk' }; })); }
  function row(first, target, exam, cols, fn, c) {
    var h = '<div class="t-tr ' + (c || '') + '">' + cell(first, 't-kn t-nmc') + cell(target, 't-kn') + cell(exam, 't-kn'), gap = false;
    cols.forEach(function (x) { if (x.k === 't-sk' && !gap) { h += SPLIT; gap = true; } h += cell(fn(x), x.k); });
    return h + '<div class="t-sk"></div></div>';
  }
  function averages(c, cols, many) {
    var list = people[c.id], G = grades(c).grades, ex = mean(list.map(function (s) { return s.exam; }).filter(function (x) { return x !== null; })), tg = mean(list.filter(function (s) { return s.target; }).map(function (s) { return G.indexOf(String(s.target)); }));
    var has = function (x) { return list[0].cols[x.key]; };
    return '<div class="t-avs">' + row('<b>' + (many ? c.id : 'Class') + ' average</b>', '<b>' + (tg === null ? '–' : G[Math.round(tg)]) + '</b>', '<b>' + (ex === null ? '–' : gradeAt(c, ex)) + '</b>', cols, function (x) {
      if (!has(x)) return '';
      var j = list.map(function (s) { return s.cols[x.key]; }).filter(function (b) { return b.state === 'judged'; });
      if (!j.length) return box(null);
      return j.length * 2 >= list.length ? box({ state: 'judged', pct: Math.round(mean(j.map(function (b) { return b.pct; }))) }) : '<span class="t-bx t-early">' + count(j.length, 'score') + '</span>';
    }, 't-av') + row('<b>Average tried</b>', '', '', cols, function (x) {
      if (!has(x)) return '';
      var n = Math.round(mean(list.map(function (s) { return s.cols[x.key].tried; }))), of = has(x).total;
      return '<span class="t-tri">' + n + ' of ' + of + '<i><i style="width:' + 100 * n / of + '%"></i></i></span>';
    }, 't-dn') + '</div>';
  }
  function order(c) {
    var by = sort.by, G = grades(c).grades, dir = sort.up ? 1 : -1;
    function v(s) {
      if (by === 'target') return s.target ? -G.indexOf(String(s.target)) : null;
      if (by === 'exam') return s.exam;
      var b = s.cols[by]; return b && b.state === 'judged' ? b.pct : null;
    }
    function late(s) { var b = s.cols[by]; return b && b.state === 'early' ? 1 : 2; }      // too few answers, then no work, stay at the bottom either way
    return people[c.id].slice().sort(function (a, b) {
      var name = a.name < b.name ? -1 : 1; if (by === 'name') return name * dir;
      var x = v(a), y = v(b); if (x === null || y === null) return x === y ? late(a) - late(b) || name : x === null ? 1 : -1;
      return (x - y) * dir || name;
    });
  }
  function rows(c, cols) {
    return order(c).map(function (s) {
      var who = 'data-who="' + s.id + '"';
      return row('<button class="t-nme" ' + who + '>' + esc(s.name) + '</button>', '<span class="t-gr">' + (s.target || '–') + '</span>', '<span class="t-gr">' + (s.exam === null ? '–' : gradeAt(c, s.exam)) + '</span>', cols, function (x) {
        return s.cols[x.key] ? box(s.cols[x.key], s.name + ', ' + x.n, who + ' data-col="' + x.key + '"') : '';
      });
    }).join('');
  }

  /* ---- the page ---- */
  function at() { var h = decodeURIComponent(location.hash.slice(1)); return h === 'all' || cls(h) ? h : CLASSES[0].id; }
  function stat(label, value, note, act) { return '<' + (act ? 'button data-act="' + act + '"' : 'div') + ' class="d-st"><span class="d-lb">' + label + '</span><span class="d-vl"><span class="t-v">' + value + '</span>' + (note ? ' <small>' + note + '</small>' : '') + '</span></' + (act ? 'button' : 'div') + '>'; }
  function draw() {
    var id = at(), many = id === 'all', shown = many ? CLASSES : [cls(id)], list = [].concat.apply([], shown.map(function (c) { return people[c.id]; }));
    var taught = [1, 2, 3, 4, 5, 6, 7, 8].filter(function (t) { return shown.some(function (c) { return c.taught.indexOf(t) >= 0; }); }), cols = columns(taught);
    if (!/^(name|target|exam)$/.test(sort.by) && !cols.some(function (x) { return x.key === sort.by; })) sort = { by: 'name', up: true };
    var worked = [0, 1].map(function (i) { return list.filter(function (s) { return s.weeks[i]; }).length; }), quiet = list.filter(function (s) { return s.quiet; }).length;
    var old = list.some(function (s) { return cols.some(function (x) { return s.cols[x.key] && s.cols[x.key].old; }); });
    var tried = shown.map(function (c) {
      function all(s, k) { return c.taught.reduce(function (n, t) { return n + s.topics[t][k]; }, 0); }
      return '<span class="nw">' + (many ? '<small>' + c.id + '</small> ' : '') + Math.round(mean(people[c.id].map(function (s) { return all(s, 'tried'); }))) + ' of ' + all(people[c.id][0], 'total') + '</span>';
    }).join(' ');
    document.title = 'Cosmos · ' + (many ? 'All classes' : id);
    $('#bar').innerHTML = '<a class="brand" href="#' + CLASSES[0].id + '"><span class="gal" aria-hidden="true"></span>Cosmos</a><nav class="nav" aria-label="Classes">' + CLASSES.map(function (c) { return [c.id, c.id]; }).concat([['all', 'All classes']]).map(function (x) { return '<a href="#' + x[0] + '"' + (x[0] === id ? ' aria-current="page"' : '') + '>' + x[1] + '</a>'; }).join('') + '</nav>' +
      '<div class="me">' + (many ? '' : '<button class="who" data-act="taught">Topics taught</button>') + '</div>';
    var y = $('.t-tb') ? $('.t-tb').scrollTop : 0;
    $('#page').innerHTML = '<section class="d-sts" aria-label="Class"><div class="d-st"><h1>' + (many ? 'All classes' : id) + '</h1><span class="d-lb">' + (many ? count(list.length, 'student') : (ClassDemo.ROUTE[id] === '4PH1' ? 'Physics 4PH1' : 'Double Award 4SD0') + ' · ' + count(list.length, 'student')) + '</span></div>' +
      stat('Worked in the last 7 days', worked[0] + ' of ' + list.length, worked[1] + ' the week before') + stat('No work for 2 weeks', quiet, quiet === 1 ? 'student' : 'students', quiet ? 'quiet' : '') +
      stat('Key ideas tried on the website', tried, many ? '' : 'on average') + '</section>' +
      '<section class="tbl" style="--t:' + taught.length + '" aria-label="Students"><div class="t-th"><div class="t-tr t-tt"><div class="t-kn t-ttl"><h2>Topics</h2><ul class="t-key"><li><b>Marks scored</b></li><li><i class="t-r0"></i>Under 40%</li><li><i class="t-r1"></i>40–59%</li><li><i class="t-r2"></i>60–79%</li><li><i class="t-r3"></i>80% or more</li><li><i class="t-few"></i>Too few results</li><li><span>–</span>No work</li>' + (old ? '<li>' + CLOCK + 'Over 4 weeks old</li>' : '') + '</ul></div><div></div><div class="t-sk t-ttl"><h2>Core skills</h2></div></div>' +
      row(head('name', 'Student', 't-lf'), head('target', 'Target grade', ''), head('exam', 'Average exam grade', ''), cols, function (x) { return head(x.key, x.n.replace(/ (?=\w+$)/, '<br>'), ''); }, 't-hr') +
      (many ? '' : averages(shown[0], cols)) + '</div><div class="t-tb" tabindex="-1">' + shown.map(function (c) { return '<div class="t-cl">' + (many ? averages(c, cols, true) : '') + rows(c, cols) + '</div>'; }).join('') + '</div></section>';
    fit(); $('.t-tb').scrollTop = y;
  }
  /** The headings stay put above the scrolling list, so leave room for its scroll bar. */
  function fit() { var b = $('.t-tb'); if (b) $('.t-th').style.paddingRight = b.offsetWidth - b.clientWidth + 'px'; }

  /* ---- opened from a name or a box ---- */
  function shut() { var v = $('.veil'); if (!v) return; v.remove(); if (back && document.contains(back)) back.focus(); }
  function pop(title, sub, inner, wide) {
    var from = $('.veil') ? back : document.activeElement; if ($('.veil')) $('.veil').remove(); back = from;
    var d = document.createElement('div'); d.className = 'veil';
    d.innerHTML = '<div class="pop' + (wide ? ' t-wd' : '') + '" role="dialog" aria-modal="true" aria-label="' + esc(title) + '"><h2>' + esc(title) + (sub ? '<small>' + sub + '</small>' : '') + '</h2><div class="pb" tabindex="0">' + inner + '</div><div class="pfoot"><span></span><button class="blue" data-act="shut">Done</button></div></div>';
    document.body.appendChild(d); (d.querySelector('.pb button,.pb input') || d.querySelector('.blue')).focus({ preventScroll: true });
  }
  function find(id) { return [].concat.apply([], CLASSES.map(function (c) { return people[c.id]; })).filter(function (s) { return s.id === id; })[0]; }
  function lastWork(s) { return s.last ? 'Last worked ' + date(s.last) : 'No website work yet'; }
  function facts(l) { return '<dl class="t-fx">' + l.map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + x[1] + '</dd></div>'; }).join('') + '</dl>'; }
  function conf(v) { return v ? (v % 1 ? v.toFixed(1) : v) + ' of 5' : '–'; }
  function openStudent(id) {
    var s = find(id), c = cls(s.cls);
    pop(s.name, s.cls + ' · ' + lastWork(s), facts([['Target grade', s.target || 'Not set'], ['Average exam grade', s.exam === null ? 'No exams yet' : gradeAt(c, s.exam) + ' <small>estimated</small>']].concat(s.exams.map(function (e) { return [esc(e.name) + ', ' + date(e.t), e.got + ' of ' + e.of + ' <small>marks</small>']; }))) +
      '<table class="t-dt"><thead><tr><th>Topic</th><th>Marks scored</th><th>Key ideas tried</th><th>Confidence</th></tr></thead><tbody>' + c.taught.map(function (t) { var b = s.topics[t]; return '<tr><th scope="row"><button data-who="' + id + '" data-col="t' + t + '">' + TOPICS[t - 1] + '</button></th><td>' + box(b) + '</td><td>' + b.tried + ' of ' + b.total + '</td><td>' + conf(b.conf) + '</td></tr>'; }).join('') +
      '</tbody><thead><tr><th>Core skill</th><th>Marks scored</th><th>Key ideas tried</th><th></th></tr></thead><tbody>' + SKILLS.map(function (n, i) { var b = s.cols['k' + (i + 1)]; return '<tr><th scope="row"><button data-who="' + id + '" data-col="k' + (i + 1) + '">' + n + '</button></th><td>' + box(b) + '</td><td>' + b.tried + ' of ' + b.total + '</td><td></td></tr>'; }).join('') + '</tbody></table>', true);
  }
  function openBox(id, col) {
    var s = find(id), b = s.cols[col], n = +col.slice(1), skill = col.charAt(0) === 'k', f = [];
    if (b.teacher) { f.push([esc(b.teacher.name) + (b.teacher.name.indexOf(TOPICS[n - 1]) < 0 ? ', ' + TOPICS[n - 1] + ' questions' : ''), b.teacher.got + ' of ' + b.teacher.of + ' <small>marks</small>']); f.push(['Website since then', b.since.state === 'none' ? 'No work yet' : b.since.state === 'early' ? count(b.since.answers, 'answer') : b.since.pct + '% <small>of marks</small>']); }
    else f.push([skill ? 'Exam questions on the website' : 'On the website', b.state === 'none' ? 'No work yet' : b.state === 'early' ? count(b.answers, 'answer') : b.pct + '% <small>of marks</small>']);
    if (b.at && b.from !== 'teacher') f.push(['Newest work', date(b.at)]);
    f.push(['Key ideas tried', b.tried + ' of ' + b.total]);
    if (!skill) f.push(['Confidence', conf(b.conf)]);
    if (b.teacher) f.splice(1, 0, ['Marked', date(b.teacher.t)]);
    var ids = skill ? Object.keys(s.points).filter(function (p) { return +p.charAt(1) === n; }).map(function (p) { return { id: p, n: SKILL_POINTS[p] }; }) : starsOf(cls(s.cls)).filter(function (x) { return x.t === n; });
    pop(s.name, skill ? SKILLS[n - 1] : TOPICS[n - 1], facts(f) + '<table class="t-dt"><thead><tr><th>' + 'Key idea' + '</th><th>Marks scored</th>' + (skill ? '' : '<th>Confidence</th>') + '</tr></thead><tbody>' + ids.map(function (x) {
      var p = skill ? s.points[x.id] : s.stars[x.id];
      return '<tr><th scope="row">' + idea(x.n) + '</th><td>' + box(p) + '</td>' + (skill ? '' : '<td>' + conf(p.level) + '</td>') + '</tr>'; }).join('') + '</tbody></table>', true);
  }
  function quietPop() {
    var id = at(), l = [].concat.apply([], (id === 'all' ? CLASSES : [cls(id)]).map(function (c) { return people[c.id]; })).filter(function (s) { return s.quiet; }).sort(function (a, b) { return (a.last || 0) - (b.last || 0); });
    pop('No work for 2 weeks', '', '<ul class="t-qt">' + l.map(function (s) { return '<li><button data-who="' + s.id + '"><b>' + esc(s.name) + (id === 'all' ? ' · ' + s.cls : '') + '</b><span>' + lastWork(s) + '</span></button></li>'; }).join('') + '</ul>');
  }
  function taughtPop() {
    var c = cls(at());
    pop('Topics taught', c.id, '<div class="t-tk">' + TOPICS.map(function (n, i) { var on = c.taught.indexOf(i + 1) >= 0; return '<label><input type="checkbox" data-t="' + (i + 1) + '"' + (on ? ' checked' : '') + (on && c.taught.length === 1 ? ' disabled' : '') + '>' + n + '</label>'; }).join('') + '</div>');
  }

  document.addEventListener('click', function (e) {
    if (e.target.classList.contains('veil')) return shut();
    var b = e.target.closest('button'); if (!b) return; var d = b.dataset;
    if (d.sort) { sort = { by: d.sort, up: sort.by === d.sort ? !sort.up : true }; draw(); $('.t-tb').scrollTop = 0; $('[data-sort="' + d.sort + '"]').focus(); }
    else if (d.col) openBox(d.who, d.col); else if (d.who) openStudent(d.who);
    else if (d.act) ({ shut: shut, quiet: quietPop, taught: taughtPop })[d.act]();
  });
  document.addEventListener('change', function (e) {
    var t = +e.target.dataset.t; if (!t) return; var c = cls(at()), i = c.taught.indexOf(t);
    if (i >= 0) c.taught.splice(i, 1); else c.taught.push(t);
    c.taught.sort(); work(); draw(); taughtPop(); back = $('[data-act=taught]'); $('[data-t="' + t + '"]').focus();
  });
  document.addEventListener('keydown', function (e) {
    var v = $('.veil'); if (!v) return; if (e.key === 'Escape') return shut();
    if (e.key !== 'Tab') return; var l = v.querySelectorAll('button:not(:disabled),input:not(:disabled)'), a = l[0], z = l[l.length - 1];
    if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  });
  addEventListener('hashchange', function () { shut(); draw(); $('.t-tb').scrollTop = 0; }); addEventListener('resize', fit);
  work(); draw();
})();
