/* The teacher pages: a class (#11B), one student (#11B/11b-dina) and how much they use the website (#11B/11b-dina/usage; ChatGPT's design, John 31 Dec), from ChatGPT's draft (design-collaboration/briefs/teacher-dashboard-chatgpt-draft.html).
   John, 26 Dec: "the teacher view looks right for the moment. I think we can roll that out." Facts only, no advice.
   This file only draws. Every number comes from TeacherSource (class-demo.js here, the hub there), worked out by teacher-data.js. */
(function () {
  'use strict';
  var TOPICS = ['Forces', 'Electricity', 'Waves', 'Energy', 'Matter', 'Magnetism', 'Radioactivity', 'Astrophysics'], SKILLS = ['Calculations', 'Data and graphs', 'Practical skills', 'Exam technique'], COURSE = { '4PH1': 'Physics 4PH1', '4SD0': 'Double Award 4SD0' };
  var BARS = [['conf', 'Confidence'], ['quiz', 'Quizzes'], ['exam', 'Exam questions']];      // as on the student dashboard
  var CLASSES = [], one = null, sort = { by: 'name', up: true }, back = null, place = {}, shows = { by: 'n', end: 0, who: '' };
  var $ = function (q) { return document.querySelector(q); };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function date(t) { var x = new Date(t + 8 * 3600000); return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][x.getUTCDay()] + ' ' + x.getUTCDate() + ' ' + ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][x.getUTCMonth()]; }
  /** What there is so far, where it is too little for a score: marks, or key ideas once there are marks enough. */
  function few(b) { return b.answers >= b.need && b.ideas ? count(b.ideas, 'idea') : count(b.answers, 'mark'); }
  function count(n, w) { return n + ' ' + w + (n === 1 ? '' : 's'); }
  function cls(id) { return CLASSES.filter(function (c) { return c.id === id; })[0]; }
  function idea(x) { return esc(x).replace(/\(?[A-Z] = \w+\)?/, '<span class="eq">$&</span>'); }

  /* ---- the parts of the table ---- */
  var CLOCK = '<svg class="t-ck" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.6"/><path d="M8 4.2V8l2.6 1.8"/></svg>';
  function box(b, label, attr) {
    var c, txt, say;
    if (!b || b.state === 'none') { c = 't-none'; txt = '–'; say = 'no work yet'; }
    else if (b.state === 'early') { c = 't-early t-r' + TeacherRules.band(b.pct); txt = b.pct + '%'; say = b.pct + '% of marks, provisional' + (b.answers ? ', from ' + few(b) : ''); }
    else { c = 't-r' + TeacherRules.band(b.pct); txt = b.pct + '%' + (b.old ? CLOCK : ''); say = b.pct + '% of marks' + (b.old ? ', newest work ' + date(b.at) : ''); }
    return attr ? '<button class="t-bx ' + c + '" ' + attr + ' aria-label="' + esc(label + ': ' + say) + '">' + txt + '</button>' : '<span class="t-bx ' + c + '">' + txt + '</span>';
  }
  function head(key, label, c) {
    var on = sort.by === key;
    return '<button class="t-hd ' + c + '" data-sort="' + key + '" aria-pressed="' + on + '"><span>' + label + '</span><svg viewBox="0 0 12 8" ' + (on ? 'role="img" aria-label="' + (key === 'name' ? sort.up ? 'A to Z' : 'Z to A' : sort.up ? 'lowest first' : 'highest first') + '"' : 'aria-hidden="true"') + '><path d="' + (on && !sort.up ? 'M0 0h12L6 8z' : 'M0 8h12L6 0z') + '"/></svg></button>';
  }
  var SPLIT = '<div class="t-kn"></div><div></div><div class="t-sk"></div>';      // the space between the two panels
  /** What the boxes mean. old, early = is there an older or a provisional result on this page? No key for the bands, since each box says its percentage (John, 26 Dec, on the student page). */
  function marks(old, early) { return (early ? '<li><i class="t-early"></i>Provisional</li>' : '') + (old ? '<li>' + CLOCK + 'Over 4 weeks old</li>' : ''); }
  function key(old, early) { return '<ul class="t-key"><li><b>Marks scored</b></li><li><span>–</span>No work</li>' + marks(old, early) + '</ul>'; }
  function cell(html, k) { return '<div class="t-c ' + k + '">' + html + '</div>'; }
  function columns(taught) { return taught.map(function (t) { return { key: 't' + t, n: TOPICS[t - 1], k: 't-kn' }; }).concat(SKILLS.map(function (n, i) { return { key: 'k' + (i + 1), n: n, k: 't-sk' }; })); }
  function row(first, target, exam, cols, fn, c) {
    var h = '<div class="t-tr ' + (c || '') + '">' + cell(first, 't-kn t-nmc') + cell(target, 't-kn') + cell(exam, 't-kn'), gap = false;
    cols.forEach(function (x) { if (x.k === 't-sk' && !gap) { h += SPLIT; gap = true; } h += cell(fn(x), x.k); });
    return h + '<div class="t-sk"></div></div>';
  }
  function averages(c, cols, many) {
    return '<div class="t-avs">' + row('<b>' + (many ? esc(c.id) : 'Class') + ' average</b>', '<b>' + (c.target || '–') + '</b>', '<b>' + (c.grade || '–') + '</b>', cols, function (x) {
      var a = c.cols[x.key]; if (!a) return '';
      return box(a.pct == null ? null : { state: a.enough ? 'judged' : 'early', pct: a.pct }, c.id + ' average, ' + x.n, 'data-avg="' + x.key + '" data-cls="' + esc(c.id) + '"');
    }, 't-av') + row('<b>Average tried</b>', '', '', cols, function (x) {
      var a = c.cols[x.key]; return a ? '<span class="t-tri">' + a.tried + ' of ' + a.total + '<i><i style="width:' + 100 * a.tried / a.total + '%"></i></i></span>' : '';
    }, 't-dn') + '</div>';
  }
  function order(c) {
    var by = sort.by, dir = sort.up ? 1 : -1;
    function v(s) {
      if (by === 'target') return s.target;
      if (by === 'exam') return s.pct;
      var b = s.cols[by]; return b && b.state !== 'none' ? b.pct : null;      // no work stays at the bottom either way
    }
    return c.students.slice().sort(function (a, b) {
      var name = a.name < b.name ? -1 : 1; if (by === 'name') return name * dir;
      var x = v(a), y = v(b); if (x == null || y == null) return x == null && y == null ? name : x == null ? 1 : -1;
      return (x - y) * dir || name;
    });
  }
  function rows(c, cols) {
    return order(c).map(function (s) {
      var who = 'data-who="' + esc(s.id) + '"';
      return row('<a class="t-nme" href="' + link(at().cls, s.id) + '"><span>' + esc(s.name) + '</span></a>', '<span class="t-gr">' + (s.target || '–') + '</span>', '<span class="t-gr">' + (s.grade || '–') + '</span>', cols, function (x) {
        return s.cols[x.key] ? box(s.cols[x.key], s.name + ', ' + x.n, who + ' data-col="' + x.key + '"') : '';
      });
    }).join('');
  }

  /* ---- the class page ---- */
  function link(c, s, tab) { return '#' + encodeURIComponent(c) + (s ? '/' + encodeURIComponent(s) : '') + (tab ? '/' + tab : ''); }
  function at() { var p = location.hash.slice(1).split('/').map(decodeURIComponent); if (TeacherSource.pages && TeacherSource.pages[p[0]]) return { page: p[0] }; return { cls: p[0] === 'all' || cls(p[0]) ? p[0] : CLASSES.length ? CLASSES[0].id : 'all', student: p[1] || '', usage: p[2] === 'usage' }; }
  function stat(label, value, note, act) { return '<' + (act ? 'button data-act="' + act + '"' : 'div') + ' class="d-st"><span class="d-lb">' + label + '</span><span class="d-vl"><span class="t-v">' + value + '</span>' + (note ? ' <small>' + note + '</small>' : '') + '</span></' + (act ? 'button' : 'div') + '>'; }
  function top(id, student) {
    $('#bar').innerHTML = '<a class="brand" href="' + link(CLASSES.length ? CLASSES[0].id : 'all') + '"><span class="gal" aria-hidden="true"></span>Cosmos</a><nav class="nav" aria-label="Classes">' + CLASSES.map(function (c) { return [c.id, c.id]; }).concat([['all', 'All classes']]).map(function (x) { return '<a href="' + link(x[0]) + '"' + (x[0] === id ? ' aria-current="' + (student ? 'true' : 'page') + '"' : '') + '>' + esc(x[1]) + '</a>'; }).join('') + '</nav>' +
      '<div class="me">' + (!cls(id) || student ? '' : '<button class="who" data-act="taught">Topics taught</button>') + (TeacherSource.extra ? TeacherSource.extra(student) : '') + (window.COSMOS_FRONT ? '<a class="who" href="' + window.COSMOS_FRONT + '">Front page</a>' : '') + '</div>';
  }
  function classPage(id) {
    var many = id === 'all', shown = many ? CLASSES : [cls(id)], list = [].concat.apply([], shown.map(function (c) { return c.students; }));
    var taught = [1, 2, 3, 4, 5, 6, 7, 8].filter(function (t) { return shown.some(function (c) { return c.taught.indexOf(t) >= 0; }); }), cols = columns(taught);
    if (!/^(name|target|exam)$/.test(sort.by) && !cols.some(function (x) { return x.key === sort.by; })) sort = { by: 'name', up: true };
    var worked = [0, 1].map(function (i) { return list.filter(function (s) { return s.weeks[i]; }).length; }), quiet = list.filter(function (s) { return s.quiet; }).length;
    var old = list.some(function (s) { return cols.some(function (x) { return s.cols[x.key] && s.cols[x.key].old; }); });
    var tried = shown.map(function (c) {
      function all(o, k) { return c.taught.reduce(function (n, t) { return n + (o.cols['t' + t] ? o.cols['t' + t][k] : 0); }, 0); }
      return [all(c, 'mean'), all(c, 'total'), c.students.length];
    });
    // one class: how many of its key ideas. All classes: a percentage, as the two courses have different numbers of them; each class's own figures are in its rows
    tried = many ? Math.round(100 * tried.reduce(function (n, x) { return n + x[0] / (x[1] || 1) * x[2]; }, 0) / (list.length || 1)) + '%' : Math.round(tried[0][0]) + ' of ' + tried[0][1];
    function faded(o) { return cols.some(function (x) { var b = o.cols[x.key]; return b && (b.state ? b.state === 'early' : b.pct != null && !b.enough); }); }
    var early = list.some(faded) || shown.some(faded);
    document.title = 'Cosmos · ' + (many ? 'All classes' : id); top(id);
    var y = $('.t-tb') ? $('.t-tb').scrollTop : 0;
    $('#page').innerHTML = '<section class="d-sts" aria-label="Class"><div class="d-st"><h1 tabindex="-1">' + (many ? 'All classes' : esc(id)) + '</h1><span class="d-lb">' + (many ? '' : (shown[0].mixed ? '4PH1 and 4SD0' : COURSE[shown[0].route]) + ' · ') + count(list.length, 'student') + '</span></div>' +
      stat('Worked in the last 7 days', worked[0] + ' of ' + list.length, worked[1] + ' the week before') + stat('No work for 2 weeks', quiet, quiet === 1 ? 'student' : 'students', quiet ? 'quiet' : '') +
      stat('Key ideas tried', tried, 'on average') + '</section>' +
      '<section class="tbl" style="--t:' + taught.length + '" aria-label="Students"><div class="t-th"><div class="t-tr t-tt"><div class="t-kn t-ttl"><h2>Topics</h2>' + key(old, early) + '</div><div></div><div class="t-sk t-ttl"><h2>Core skills</h2></div></div>' +
      row(head('name', 'Student', 't-lf'), head('target', 'Target grade', ''), head('exam', 'Average exam grade', ''), cols, function (x) { return head(x.key, x.n.replace(/ (?=\w+$)/, '<br>'), ''); }, 't-hr') +
      (many ? '' : averages(shown[0], cols)) + '</div><div class="t-tb" tabindex="-1">' + shown.map(function (c) { return '<div class="t-cl">' + (many ? averages(c, cols, true) : '') + rows(c, cols) + '</div>'; }).join('') + '</div></section>';
    fit(); $('.t-tb').scrollTop = y;
  }
  /** The names' column is as wide as the longest name, up to a limit; a longer one takes two lines. The headings stay put above the scrolling list, so leave room for its scroll bar. */
  function fit() {
    var b = $('.t-tb'), t = $('.tbl'), wide = 0, l, most = innerWidth > 1440 ? 150 : innerWidth > 1240 ? 134 : 118; if (!b) return;
    l = [].slice.call(t.querySelectorAll('.t-nme')); l.forEach(function (a) { a.classList.remove('t-two-l'); a.removeAttribute('title'); });
    t.style.removeProperty('--nm'); l.forEach(function (a) { var w = a.firstChild.offsetWidth + 24; if (w > most) a.classList.add('t-two-l'); wide = Math.max(wide, Math.min(w, most)); });
    t.classList.toggle('t-long', !!t.querySelector('.t-two-l'));
    if (wide > parseFloat(getComputedStyle(t).getPropertyValue('--nm'))) t.style.setProperty('--nm', wide + 'px');
    l.forEach(function (a) { var n = a.firstChild; if (n.scrollHeight > n.clientHeight + 1 && a.classList.contains('t-two-l')) a.title = a.textContent; });
    $('.t-th').style.paddingRight = b.offsetWidth - b.clientWidth + 'px';
  }

  /* ---- one student: what their own dashboard shows, with the class page's marks ---- */
  function lastWork(s) { return s.last ? 'Last worked ' + date(s.last) : 'No website work yet'; }
  function bar(b, v) {
    var n = b.bars[v]; if (n == null && v === 'exam' && b.bars.marks[1]) return '<span class="t-few"><span class="t-bar"><i class="t-exam" style="width:' + 100 * b.bars.marks[0] / b.bars.marks[1] + '%"></i></span>' + b.bars.marks[0] + ' of ' + count(b.bars.marks[1], 'mark') + '</span>'; if (n === 0) return '<span class="t-bar t-no t-txt">0%</span>';
    return '<span class="t-bar' + (n == null ? ' t-no' : '') + '">' + (n == null ? '' : '<i class="t-' + v + '" style="width:' + n + '%"></i>') + '</span>';
  }
  function say(b) { return (b.state === 'none' ? '' : b.pct + '% of marks' + (b.state === 'early' ? ', provisional' : '') + (b.from === 'teacher' ? ', from ' + b.teacher.name : '') + '. ') + BARS.map(function (x) { var n = b.bars[x[0]]; return x[1] + (n == null && x[0] === 'exam' && b.bars.marks[1] ? ' ' + b.bars.marks[0] + ' of ' + count(b.bars.marks[1], 'mark') : n == null ? ' none yet' : x[0] === 'conf' ? ' ' + conf(b.conf) : ' ' + n + '%'); }).join('. '); }
  /** The bars show website work only, so a mark that comes from a teacher's exam names the exam: under the bars, or in place of three empty ones. */
  function bars(b) {
    var empty = BARS.every(function (x) { return b.bars[x[0]] == null; }) && !b.bars.marks[1], got = b.teacher && b.teacher.got + ' of ' + count(b.teacher.of, 'mark');
    if (b.from === 'teacher' && empty) return '<span class="t-src"><b>' + esc(b.teacher.name) + '</b><small>' + got + '</small></span>';
    return '<span class="t-brs">' + BARS.map(function (x) { return bar(b, x[0]); }).join('') + (b.from === 'teacher' ? '<small class="t-src">' + esc(b.teacher.name) + '</small>' : '') + '</span>';
  }
  function part(s, key, name) {
    var b = s.cols[key];
    return '<button class="t-pt" data-who="' + esc(s.id) + '" data-col="' + key + '" aria-label="' + name + '. ' + esc(say(b)) + '"><span class="t-pn"><b>' + name + '</b><small>' + b.tried + ' of ' + b.total + ' tried</small></span>' + box(b) + bars(b) + '</button>';
  }
  /** The bar with their name. The two tabs are at its right-hand end on both pages, once the hub sends what the Usage tab needs. */
  function who(s, usage) {
    var c = at().cls; return '<section class="d-sts' + (s.use ? ' t-tbd' : '') + (usage ? ' t-one' : '') + '" aria-label="Student"><div class="d-st t-who"><a class="t-up" href="' + link(c) + '" aria-label="Back to ' + (c === 'all' ? 'all classes' : esc(c)) + '"><svg viewBox="0 0 9 16" aria-hidden="true"><path d="M7.5 1.5 1.5 8l6 6.5"/></svg></a><div><h1 tabindex="-1">' + esc(s.name) + '</h1><span class="d-lb">' + esc(s.cls) + (usage ? '' : ' · ' + lastWork(s)) + '</span></div></div>';
  }
  function tabs(s, usage) { return !s.use ? '' : '<nav class="t-tabs" aria-label="' + esc(s.name) + '">' + [['Progress', ''], ['Usage', 'usage']].map(function (x) { return '<a href="' + link(at().cls, s.id, x[1]) + '"' + (!!x[1] === usage ? ' aria-current="page"' : '') + '>' + x[0] + '</a>'; }).join('') + '</nav>'; }
  function studentPage(s) {
    function has(fn) { return Object.keys(s.cols).some(function (k) { return fn(s.cols[k]); }); }
    var c = cls(s.cls), n = c.taught.length, half = Math.ceil(n / 2), tried = c.taught.reduce(function (a, t) { return [a[0] + s.cols['t' + t].tried, a[1] + s.cols['t' + t].total]; }, [0, 0]);
    document.title = 'Cosmos · ' + s.name; top(at().cls, s);
    $('#page').innerHTML = who(s, false) +
      stat('Target grade', s.target || '–', s.target ? '' : 'Not set') + stat('Average exam grade', s.grade || '–', s.grade ? 'estimated · ' + count(s.graded, 'exam') : s.exams.length ? 'None of 30 marks yet' : 'No exams yet') + stat('Key ideas tried', tried[0] + ' of ' + tried[1]) + tabs(s, false) + '</section>' +
      '<div class="t-two"><section class="t-pan t-kn" aria-label="Topics"><div class="t-ph"><h2>Topics</h2><div class="t-keys"><ul class="t-key">' + marks(has(function (b) { return b.old; }), has(function (b) { return b.state === 'early' || b.bars.exam == null && b.bars.marks[1]; })) + BARS.map(function (x) { return '<li><i class="t-' + x[0] + '"></i>' + x[1] + '</li>'; }).join('') + '</ul></div></div><div class="t-pts" style="--rows:' + half + '">' + c.taught.map(function (t) { return part(s, 't' + t, TOPICS[t - 1]); }).join('') + '</div></section>' +
      '<section class="t-pan t-sk" aria-label="Core skills"><div class="t-ph"><h2>Core skills</h2></div><div class="t-pts" style="--rows:4">' + SKILLS.map(function (x, i) { return part(s, 'k' + (i + 1), x); }).join('') + '</div></section></div>' +
      '<div class="t-two t-low"><section class="t-pan t-ex"><h2>Exams</h2>' + (s.exams.length ? '<table class="t-dt"><thead><tr><th>Exam</th><th>Date</th><th>Marks</th><th>Percentage</th><th>Grade</th></tr></thead><tbody>' + s.exams.map(function (e) { var p = Math.round(100 * e.got / e.of); return '<tr><th scope="row">' + esc(e.name) + '</th><td>' + date(e.t) + '</td><td>' + e.got + ' of ' + e.of + '</td><td>' + box({ state: 'judged', pct: p }) + '</td><td><b>' + (e.grade || '–') + '</b></td></tr>'; }).join('') + '</tbody></table>' : '<p>No exams yet</p>') + '</section>' +
      '<section class="t-pan t-lt"><h2>Latest website work</h2>' + (s.latest.length ? '<ul class="t-wk">' + s.latest.map(function (r) { return '<li><span><b>' + idea(r.n || r.kind) + '</b><small>' + (r.n ? r.kind + ' · ' : '') + date(r.t) + (r.own ? ' · marked by student' : '') + '</small></span><b>' + r.got + ' of ' + r.of + '</b></li>'; }).join('') + '</ul>' : '<p>No website work yet</p>') + '</section></div>';
  }

  /* ---- how much one student uses the website: totals, week by week, and what it was on. Facts only, and for teachers only ---- */
  var KINDS = [['exam', 'Exam questions', 'Exam'], ['quiz', 'Quizzes', 'Quizzes'], ['sims', 'Simulations', 'Sims'], ['acts', 'Revision activities', 'Revision']], WEEK = 7 * 86400000, SHOWN = 10;
  function mins(m) { var h = Math.floor(m / 60); return h ? h + ' h' + (m % 60 ? ' ' + m % 60 + ' min' : '') : m + ' min'; }
  function short(m) { return m < 60 ? m + ' min' : Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + ('0' + m % 60).slice(-2) : ''); }      // over a bar: 2 h 08
  function chart(s) {
    var u = s.use, time = shows.by === 'min', i = time ? 1 : 0, n = u.weeks.length, to = Math.max(Math.min(n, SHOWN), n - shows.end), from = Math.max(0, to - SHOWN), l = u.weeks.slice(from, to), steps = time ? [15, 30, 60, 120, 180, 240, 300, 600] : [1, 2, 5, 10, 20, 25, 50, 100];
    // one scale for every week, so that moving along doesn't change what a height means
    var most = Math.max.apply(null, [1].concat(u.weeks.map(function (w) { return w[i] || 0; }))), step = steps.filter(function (x) { return most <= 4 * x; })[0] || Math.ceil(most / 4), top = step * Math.max(1, Math.ceil(most / step)), lines = '';
    for (var y = 0; y <= top; y += step) lines += '<li style="bottom:' + 100 * y / top + '%"><span>' + (time ? y ? short(y) : '0' : y) + '</span></li>';
    function monday(k) { return date(u.from + k * WEEK).slice(4).split(' '); }
    function arrow(way, label, off) { return '<button data-act="' + way + '" aria-label="' + label + '"' + (off ? ' disabled' : '') + '><svg viewBox="0 0 9 16" aria-hidden="true"><path d="' + (way === 'before' ? 'M7.5 1.5 1.5 8l6 6.5' : 'M1.5 1.5 7.5 8l-6 6.5') + '"/></svg></button>'; }
    var missing = time && l.some(function (w) { return w[1] === null; });
    return '<div class="t-ph"><h2>Week by week</h2><div class="t-sw" role="group" aria-label="Show">' + [['n', 'Activities'], ['min', 'Active time']].map(function (x) { return '<button data-by="' + x[0] + '" aria-pressed="' + (shows.by === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div></div>' +
      '<div class="t-wks"><span>Weeks from Monday</span>' + (n > SHOWN ? '<div class="t-mv">' + arrow('before', 'Earlier weeks', !from) + '<b>' + monday(from).join(' ') + ' to ' + monday(to - 1).join(' ') + '</b>' + arrow('after', 'Later weeks', to === n) + '</div>' : '') + '</div>' +
      (!n ? '<p class="t-nil">No activity yet</p>' : '<div class="t-gph"><ul class="t-ax" aria-hidden="true">' + lines + '</ul><ol class="t-cols">' + l.map(function (w, k) {
        var v = w[i], d = monday(from + k), now = from + k === n - 1; return '<li><span class="sr t-say">Week from ' + d.join(' ') + (now ? ', so far' : '') + ': ' + (v === null ? 'time not recorded' : time ? mins(v) : v === 1 ? '1 activity' : v + ' activities') + '</span><div aria-hidden="true"><b style="bottom:' + 100 * (v || 0) / top + '%">' + (v === null ? '–' : time ? v ? short(v).replace(/^(\d+ (?:h|(?=min)))\s?(.*)$/, '<span>$1</span> <span>$2</span>') : '0' : v) + '</b>' + (v ? '<i style="height:' + 100 * v / top + '%"></i>' : '') + '</div><small aria-hidden="true"><span>' + d[0] + '</span> <span>' + d[1] + '</span>' + (now ? '<em>so far</em>' : '') + '</small></li>';
      }).join('') + '</ol></div>') + (missing ? '<p class="t-nr"><b>–</b> Time not recorded</p>' : '');
  }
  function usagePage(s) {
    var u = s.use, c = cls(s.cls), rows, most = Math.max.apply(null, [1].concat(u.kinds)); document.title = 'Cosmos · ' + s.name + ', usage'; top(at().cls, s); if (shows.who !== s.id) shows = { by: shows.by, end: 0, who: s.id };
    rows = TOPICS.map(function (n, i) { return [n, s.cols['t' + (i + 1)], u.topics[i + 1], c.taught.indexOf(i + 1) >= 0]; }).filter(function (x) { return x[3] || x[2]; }).concat([['Core skills', u.core, u.topics[9], true]]);
    function has(k) { return rows.some(function (x) { return x[1] && (k === 'old' ? x[1].old : x[1].state === 'early'); }); }
    var late = u.since && u.from && u.from < u.since - 86400000;
    $('#page').innerHTML = who(s, true) + tabs(s, true) + '</section>' +
      '<section class="d-sts t-tot" aria-label="Totals so far">' + stat('Activities finished', u.all) + stat('Active time' + (late ? ' since ' + date(u.since).slice(4) : ''), u.min === null ? '–' : mins(u.min), u.min === null ? 'Not recorded yet' : '') + stat('Days used', u.days) + stat('Last worked', u.last ? date(u.last) : '–') + (u.paper ? stat('Website work on paper', mins(u.paper), 'estimated') : '') + '</section>' +
      '<div class="t-use"><div class="t-ul"><section class="t-pan t-wb" aria-label="Week by week">' + chart(s) + '</section>' +
      '<section class="t-pan t-kd" aria-label="What they did"><h2>What they did</h2><dl>' + KINDS.map(function (x, i) { return '<div><dt>' + x[1] + '</dt><dd><span><i class="t-' + x[0] + '" style="width:' + 100 * u.kinds[i] / most + '%"></i></span><b>' + u.kinds[i] + '</b></dd></div>'; }).join('') + '</dl></section></div>' +
      '<section class="t-pan t-kn t-ut" aria-label="Topics and core skills"><div class="t-ph"><h2>Topics and core skills</h2><ul class="t-key">' + marks(has('old'), has('early')) + '</ul></div><table><thead><tr><th>Topic</th><th><span class="t-wo">Marks scored</span><span class="t-po">Marks</span></th><th>All</th>' + KINDS.map(function (x) { return '<th><span class="t-wo">' + x[1].replace(' ', '<br>') + '</span><span class="t-po">' + x[2] + '</span></th>'; }).join('') + '</tr></thead><tbody>' + rows.map(function (x) {
        var n = x[2] || [0, 0, 0, 0], all = n[0] + n[1] + n[2] + n[3]; return '<tr' + (x[1] === u.core ? ' class="t-cr"' : '') + '><th scope="row">' + x[0] + '</th><td>' + (x[3] ? box(x[1]) : '') + '</td>' + [all].concat(n).map(function (v) { return '<td' + (v ? '' : ' class="t-zz"') + '>' + v + '</td>'; }).join('') + '</tr>';
      }).join('') + '</tbody></table></section></div>';
  }
  function onePage(s) { if (at().usage && s.use) usagePage(s); else { studentPage(s); whole(); } }
  function move(way) { var n = one.use.weeks.length; shows.end = Math.max(0, Math.min(n - SHOWN, shows.end + way * SHOWN)); rechart('[data-act=' + (way > 0 ? 'before' : 'after') + ']'); }
  /** The chart alone is drawn again, with the button just used still under the pointer. */
  function rechart(q) { $('.t-wb').innerHTML = chart(one); var b = $(q); if (b && b.disabled) b = $('[data-act=before]:not(:disabled),[data-act=after]:not(:disabled)'); if (b) b.focus(); }

  /** The latest work fills its panel with whole rows. */
  function whole() {
    var p = $('.t-lt'), l = p ? [].slice.call(p.querySelectorAll('li')) : []; l.forEach(function (x) { x.hidden = false; });
    if (innerWidth > 900) for (var i = l.length - 1; i > 0 && p.scrollHeight > p.clientHeight + 1; i--) l[i].hidden = true;
  }

  /* ---- opened from a box, a topic or a figure ---- */
  function shut() { var v = $('.veil'); if (!v) return; v.remove(); if (back && document.contains(back)) back.focus(); }
  function pop(title, sub, inner, wide) {
    var from = $('.veil') ? back : document.activeElement; if ($('.veil')) $('.veil').remove(); back = from;
    var d = document.createElement('div'); d.className = 'veil';
    d.innerHTML = '<div class="pop' + (wide ? ' t-wd' : '') + '" role="dialog" aria-modal="true" aria-label="' + esc(title) + '"><h2>' + esc(title) + (sub ? '<small>' + sub + '</small>' : '') + '</h2><div class="pb" tabindex="0">' + inner + '</div><div class="pfoot"><span></span><button class="blue" data-act="shut">Done</button></div></div>';
    document.body.appendChild(d); (d.querySelector('.pb button,.pb a,.pb input') || d.querySelector('.blue')).focus({ preventScroll: true });
  }
  function facts(l) { return '<dl class="t-fx">' + l.map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + x[1] + '</dd></div>'; }).join('') + '</dl>'; }
  function conf(v) { return v ? (v % 1 ? v.toFixed(1) : v) + ' of 5' : '–'; }
  function score(b) { return b.pct + '% <small>' + (b.state === 'early' ? 'provisional, from ' + few(b) : 'of marks') + '</small>'; }
  function named(col) { return (col.charAt(0) === 'k' ? SKILLS : TOPICS)[col.slice(1) - 1]; }
  /** The key ideas in a topic or skill, then where marks were lost on the website's exam questions, and why. mid: the middle column; l: [name, box, middle, lost]; unit: what is counted, marks or students; first: the heading over the first count. */
  function ideaTable(mid, unit, first, l) {
    var top = Math.max.apply(null, [1].concat(l.map(function (x) { return x[3] ? Math.max(x[3][2], x[3][3], x[3][4]) : 0; })));
    return '<div class="t-ox"><table class="t-dt t-ls"><thead><tr><td colspan="3"></td><th colspan="4" scope="colgroup">' + unit + ' on website exam questions</th></tr><tr><th>Key idea</th><th>Marks scored</th><th>' + mid + '</th><th><span class="t-wo">' + first + '</span><span class="t-po">' + unit + '</span></th><th>Knowledge</th><th>Application</th><th>Exam technique</th></tr></thead><tbody>' + l.map(function (x) {
      var n = x[3]; return '<tr><th scope="row">' + idea(x[0]) + '</th><td>' + box(x[1]) + '</td><td>' + x[2] + '</td><td class="t-la">' + (n && n[1] ? n[0] + ' of ' + n[1] : '–') + '</td>' + [2, 3, 4].map(function (i) { return '<td>' + (n && n[1] ? '<span class="t-rz' + (n[i] ? '' : ' t-zr') + '"><i style="width:' + 72 * n[i] / top + 'px"></i><b>' + n[i] + '</b></span>' : '') + '</td>'; }).join('') + '</tr>';
    }).join('') + '</tbody></table></div>';
  }
  /** How much of what was lost has a reason, and who gave it. As percentages, since a question that tests two key ideas is on two rows below. */
  function reasons(n, of, own, who) { var p = n ? Math.round(100 * own / n) : 0; return [['Lost marks with a reason', of ? Math.round(100 * n / of) + '%' : '–']].concat(n ? [['Reasons chosen by ' + who, p + '%' + (p < 100 ? ' <small>website ' + (100 - p) + '%</small>' : '')]] : []); }
  function early(l) { return l.some(function (x) { return x[1] && x[1].state === 'early'; }) ? '<ul class="t-key">' + marks(false, true) + '</ul>' : ''; }
  /** A class against one topic or skill: no names, so it can be on the board. */
  function avgPop(id, col) {
    var c = cls(id), a = c.cols[col], all = c.students.length, l = a.ideas.map(function (x) { return [x.n, x.pct == null ? null : { state: x.enough ? 'judged' : 'early', pct: x.pct }, x.tried + ' of ' + all, x.lost]; });
    pop(c.id, named(col), facts([['Class average', a.pct == null ? '–' : a.pct + '% <small>' + (a.enough ? 'of marks' : 'provisional') + '</small>'], ['Students with a score', a.scores + ' of ' + all], ['Average tried', a.tried + ' of ' + a.total]].concat(reasons(a.given[0], a.given[1], a.given[2], 'students'))) + early(l) + ideaTable('Students tried', 'Students who lost marks', 'Of those tried', l), true);
  }
  function boxPop(s, col) {
    var b = s.cols[col], name = named(col), f = [];
    if (b.teacher) {
      f.push([esc(b.teacher.name) + (b.teacher.name.indexOf(name) < 0 ? ', ' + name + ' questions' : ''), b.teacher.got + ' of ' + b.teacher.of + ' <small>marks</small>'], ['Marked', date(b.teacher.t)]);
      f.push(['Website since then', b.since.state === 'none' ? 'No work yet' : score(b.since)]);
    } else f.push(['Website work', b.state === 'none' ? 'No work yet' : score(b)]);
    if (b.at && b.from !== 'teacher') f.push(['Newest work', date(b.at)]);
    f.push(['Key ideas tried', b.tried + ' of ' + b.total], ['Confidence', conf(b.conf)]);
    if (b.stretch && b.stretch.of) f.push(['Stretch questions right', b.stretch.got + ' of ' + b.stretch.of]);
    if (b.lost) f = f.concat(reasons(b.lost[2] + b.lost[3] + b.lost[4], b.lost[0], b.lost[5], 'student'));
    var l = b.ideas_.map(function (x) { return [x.n, x.box, conf(x.conf), x.lost]; });
    pop(s.name, name, facts(f) + early(l) + ideaTable('Confidence', 'Marks lost', 'All', l), true);
  }
  function openBox(id, col) { if (one && one.id === id) return boxPop(one, col); TeacherSource.student(id, function (s) { if (s) boxPop(s, col); }); }
  function quietPop() {
    var id = at().cls, l = [].concat.apply([], (id === 'all' ? CLASSES : [cls(id)]).map(function (c) { return c.students; })).filter(function (s) { return s.quiet; }).sort(function (a, b) { return (a.last || 0) - (b.last || 0) || a.name.localeCompare(b.name); });
    pop('No work for 2 weeks', '', '<ul class="t-qt">' + l.map(function (s) { return '<li><a href="' + link(id, s.id) + '"><b>' + esc(s.name) + (id === 'all' ? ' · ' + esc(s.cls) : '') + '</b><span>' + lastWork(s) + '</span></a></li>'; }).join('') + '</ul>');
  }
  function taughtPop() {
    var c = cls(at().cls);
    pop('Topics taught', esc(c.id), '<div class="t-tk">' + TOPICS.map(function (n, i) { var on = c.taught.indexOf(i + 1) >= 0; return '<label><input type="checkbox" data-t="' + (i + 1) + '"' + (on ? ' checked' : '') + (on && c.taught.length === 1 ? ' disabled' : '') + '>' + n + '</label>'; }).join('') + '</div>');
  }

  /* ---- moving about ---- */
  /** Draw the page in the address. The class page comes back as it was left. */
  function draw(moved) {
    var w = at(), y = place[w.cls] || 0;
    if (w.page) { one = null; top(w.page); TeacherSource.pages[w.page]($('#page')); return; }      // a page of the hub's own
    if (!w.student) { one = null; classPage(w.cls); if (moved) { $('.t-tb').scrollTop = y; var a = place.who && $('.t-nme[href$="' + CSS.escape(encodeURIComponent(place.who)) + '"]'); (a || $('h1')).focus({ preventScroll: true }); place.who = ''; } return; }
    TeacherSource.student(w.student, function (s) { if (at().student !== w.student) return; if (!s || w.cls !== 'all' && w.cls !== s.cls) { location.replace(link(s ? s.cls : w.cls, s && s.id)); return; } var same = one && one.id === s.id; one = s; place.who = s.id; onePage(s); if (moved) (same && $('.t-tabs [aria-current]') || $('h1')).focus({ preventScroll: true }); });
  }
  /** Classes in the order a teacher would list them: 7E, 9X, 10A. Students with no class come last. */
  function got(d) { CLASSES = d.classes.slice().sort(function (a, b) { return (a.id === 'No class') - (b.id === 'No class') || a.id.localeCompare(b.id, 'en', { numeric: true }); }); }
  /** Newer work arrived: the same page with the new figures, where the teacher left it. An open pop-up stays as it was opened. */
  function redraw() {
    var w = at(), y = scrollY; if (w.page) return top(w.page);
    function find(a) { return !a || !a.closest || !a.closest('#page,#bar') ? null : a.dataset.avg ? '[data-avg="' + a.dataset.avg + '"][data-cls="' + CSS.escape(a.dataset.cls) + '"]' : a.dataset.col ? '[data-who="' + CSS.escape(a.dataset.who) + '"][data-col="' + a.dataset.col + '"]' : a.dataset.sort ? '[data-sort="' + a.dataset.sort + '"]' : a.dataset.act ? '[data-act="' + a.dataset.act + '"]' : a.dataset.by ? '[data-by="' + a.dataset.by + '"]' : a.getAttribute('href') ? '[href="' + CSS.escape(a.getAttribute('href')) + '"]' : a.tagName === 'H1' ? 'h1' : null; }
    function put() { var f = find(document.activeElement), b = find(back); return function () { scrollTo(0, y); if (f && $(f)) $(f).focus({ preventScroll: true }); if (b) back = $(b); }; }
    if (!w.student) { var p = put(); classPage(w.cls); p(); return; }
    TeacherSource.student(w.student, function (s) { if (!s || at().student !== w.student) return; var p = put(); one = s; onePage(s); p(); });
  }
  document.addEventListener('click', function (e) {
    if (e.target.classList.contains('veil')) return shut();
    var a = e.target.closest('a[href^="#"]'); if (a && $('.t-tb')) place[at().cls] = $('.t-tb').scrollTop;
    var b = e.target.closest('button'); if (!b) return; var d = b.dataset;
    if (d.sort) { sort = { by: d.sort, up: sort.by === d.sort ? !sort.up : true }; classPage(at().cls); $('.t-tb').scrollTop = 0; $('[data-sort="' + d.sort + '"]').focus(); }
    else if (d.avg) avgPop(d.cls, d.avg);
    else if (d.col) openBox(d.who, d.col);
    else if (d.by) { shows.by = d.by; rechart('[data-by=' + d.by + ']'); }
    else if (d.act) ({ shut: shut, quiet: quietPop, taught: taughtPop, before: function () { move(1); }, after: function () { move(-1); } })[d.act]();
  });
  document.addEventListener('change', function (e) {
    var t = +e.target.dataset.t; if (!t) return; var c = cls(at().cls), l = c.taught.filter(function (x) { return x !== t; }); if (l.length === c.taught.length) l.push(t);
    TeacherSource.taught(c.id, l.sort(), function (d) { got(d); classPage(c.id); taughtPop(); back = $('[data-act=taught]'); $('[data-t="' + t + '"]').focus(); });
  });
  document.addEventListener('keydown', function (e) {
    var v = $('.veil'); if (!v) return; if (e.key === 'Escape') return shut();
    if (e.key !== 'Tab') return; var l = v.querySelectorAll('button:not(:disabled),a,input:not(:disabled),.pb'), a = l[0], z = l[l.length - 1];
    if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  });
  addEventListener('hashchange', function () { back = null; shut(); draw(true); }); addEventListener('resize', function () { fit(); whole(); });
  TeacherSource.classes(function (d, again) { got(d); if (again) redraw(); else draw(); });
})();
