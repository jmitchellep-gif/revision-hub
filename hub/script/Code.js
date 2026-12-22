/**
 * Science Revision Hub - Apps Script back end (Code.gs)
 * Bound to the central Google Sheet. Deploy as a web app:
 *   Execute as: Me    Who has access: Anyone within your school domain
 * Students never get access to the Sheet itself; every read and write goes through here.
 */

var TABS = {
  config: 'Config', scale: 'Scale', spec: 'SpecPoints', students: 'Students',
  ratings: 'Ratings', results: 'Results', resources: 'Resources', quiz: 'QuizQuestions',
  exams: 'Exams', examQ: 'ExamQuestions', examM: 'ExamMarks'
};
var DAY = 86400000;
var SOURCE_LABEL = { exam: 'Teacher-marked exam', 'past paper': 'Past paper', quiz: 'Quick quiz',
  activity: 'Activity', simulation: 'Simulation', skill: 'Skill' };

/* ------------------------------------------------------------------ web app */

function doGet(e) {
  if (e && e.parameter && e.parameter.sim) return serveSim_(e.parameter.sim, e.parameter.as || '');
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle(cfgQuick_('Hub name') || 'Revision Hub')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/* ------------------------------------------------------------------ data access */

function ss_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (ss) return ss;
  var id = PropertiesService.getScriptProperties().getProperty('SHEET_ID');
  return SpreadsheetApp.openById(id);
}

function readTab_(name) {
  var sh = ss_().getSheetByName(name);
  if (!sh) throw new Error('The Sheet has no tab called "' + name + '".');
  var v = sh.getDataRange().getValues();
  var head = v.shift().map(function (h) { return String(h).trim(); });
  var out = [];
  v.forEach(function (r) {
    if (!r.some(function (c) { return c !== '' && c !== null; })) return;
    var o = {};
    head.forEach(function (h, i) { if (h) o[h] = r[i]; });
    out.push(o);
  });
  return out;
}

function appendRows_(name, rows) {
  if (!rows.length) return;
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var sh = ss_().getSheetByName(name);
    sh.getRange(sh.getLastRow() + 1, 1, rows.length, rows[0].length).setValues(rows);
  } finally {
    lock.releaseLock();
  }
}

function cfgQuick_(key) {
  try {
    var r = readTab_(TABS.config).filter(function (x) { return x.Setting === key; })[0];
    return r ? r.Value : '';
  } catch (e) { return ''; }
}

function loadAll_() {
  var d = {};
  Object.keys(TABS).forEach(function (k) { d[k] = readTab_(TABS[k]); });
  var c = {};
  d.config.forEach(function (r) { c[String(r.Setting).trim()] = r.Value; });
  function num(k, def) { var n = Number(c[k]); return (c[k] === '' || c[k] == null || isNaN(n)) ? def : n; }
  d.cfg = {
    hubName: c['Hub name'] || 'Revision Hub',
    teachers: String(c['Teacher emails'] || '').toLowerCase().split(/[,;\s]+/).filter(String),
    halfLife: num('Evidence half-life (days)', 30),
    weights: {
      exam: num('Weight: teacher exam', 3), 'past paper': num('Weight: past paper', 2),
      quiz: num('Weight: quiz', 1), activity: num('Weight: activity', 1),
      simulation: num('Weight: simulation', 1), skill: num('Weight: skill', 1)
    },
    green: num('Evidence green from (%)', 70),
    amber: num('Evidence amber from (%)', 40),
    alertLevel: num('Alert: rated at least (level)', 4),
    alertEvidence: num('Alert: evidence below (%)', 40),
    underLevel: num('Under-confident: rated at most (level)', 2),
    minResults: num('Alert: minimum results', 2),
    todaySize: num('Today list size', 6),
    quizLength: num('Quick quiz length', 8),
    inactiveDays: num('Inactive after (days)', 14)
  };
  d.scale = d.scale.map(function (r) {
    return { level: Number(r.Level), label: String(r.Label), band: String(r['Colour band']).toLowerCase().trim(),
      review: Number(r['Review after (days)']) || 7 };
  }).filter(function (r) { return r.level; }).sort(function (a, b) { return a.level - b.level; });
  d.maxLevel = d.scale.length ? d.scale[d.scale.length - 1].level : 5;
  d.specById = {};
  d.spec.forEach(function (p) { d.specById[String(p['Hub ID']).trim()] = p; });
  return d;
}

function ms_(v) {
  if (v instanceof Date) return v.getTime();
  if (v === '' || v == null) return NaN;
  return new Date(v).getTime();
}
function low_(s) { return String(s || '').trim().toLowerCase(); }
function ids_(s) { return String(s || '').split(/[,;\s]+/).map(function (x) { return x.trim(); }).filter(String); }

/* ------------------------------------------------------------------ who is asking */

function ctx_(d, viewAs) {
  var email = low_(Session.getActiveUser().getEmail());
  var owner = low_(Session.getEffectiveUser().getEmail());
  if (!email) throw new Error('Please sign in with your school Google account.');
  var isTeacher = email === owner || d.cfg.teachers.indexOf(email) >= 0;
  var target = null;
  if (viewAs) {
    if (!isTeacher) throw new Error('Only teachers can view other students.');
    target = low_(viewAs);
  } else if (!isTeacher) {
    target = email;
  }
  var student = null;
  if (target) {
    student = d.students.filter(function (s) { return low_(s['Student email']) === target; })[0];
    if (!student) throw new Error(isTeacher ? 'No student ' + target + ' in the Students tab.'
      : 'You are not on the revision hub list yet. Ask your teacher to add ' + email + '.');
    if (String(student.Active).toUpperCase() === 'N') throw new Error('This account is not active on the revision hub.');
  }
  return { email: email, isTeacher: isTeacher, student: student, target: target };
}

function isSeparate_(student) { return /separate/i.test(String(student.Course)); }
function eligible_(p, student) { return isSeparate_(student) || String(p['In Double Award (4SD0)']).trim() === 'Yes'; }

/* ------------------------------------------------------------------ evidence */

/** Build email -> hubId -> [{t, frac, src, item, label}] from Results + exam marks. */
function evidenceIndex_(d) {
  var idx = {};
  function push(email, hub, rec) {
    email = low_(email); hub = String(hub).trim();
    if (!email || !hub) return;
    (idx[email] = idx[email] || {});
    (idx[email][hub] = idx[email][hub] || []).push(rec);
  }
  var resTitle = {};
  d.resources.forEach(function (r) { resTitle[r['Resource ID']] = r.Title; });
  d.results.forEach(function (r) {
    var max = Number(r.Max), sc = Number(r.Score);
    if (!(max > 0) || isNaN(sc)) return;
    var src = low_(r.Source);
    push(r['Student email'], r['Hub ID'], { t: ms_(r.Timestamp), frac: Math.max(0, Math.min(1, sc / max)), src: src,
      item: String(r['Item ID']), label: (SOURCE_LABEL[src] || src) + (resTitle[r['Item ID']] ? ': ' + resTitle[r['Item ID']] : ''),
      score: sc, max: max });
  });
  var exams = {};
  d.exams.forEach(function (e) { exams[String(e['Exam ID'])] = e; });
  var parts = {};
  d.examQ.forEach(function (q) { parts[String(q['Exam ID']) + '|' + String(q['Question part'])] = q; });
  d.examM.forEach(function (m) {
    if (m.Mark === '' || m.Mark == null) return;
    var q = parts[String(m['Exam ID']) + '|' + String(m['Question part'])];
    var ex = exams[String(m['Exam ID'])];
    if (!q || !ex || !(Number(q['Max mark']) > 0)) return;
    var frac = Math.max(0, Math.min(1, Number(m.Mark) / Number(q['Max mark'])));
    ids_(q['Hub IDs']).forEach(function (h) {
      push(m['Student email'], h, { t: ms_(ex.Date), frac: frac, src: 'exam', item: String(m['Exam ID']),
        label: ex['Exam name'] + ' Q' + m['Question part'], score: Number(m.Mark), max: Number(q['Max mark']) });
    });
  });
  return idx;
}

function evidence_(items, cfg, now) {
  if (!items || !items.length) return { pct: null, band: 'none', n: 0, weight: 0, last: null };
  var sw = 0, swf = 0, last = 0;
  items.forEach(function (it) {
    var age = Math.max(0, (now - it.t) / DAY);
    var w = (cfg.weights[it.src] != null ? cfg.weights[it.src] : 1) * Math.pow(0.5, age / cfg.halfLife);
    sw += w; swf += w * it.frac;
    if (it.t > last) last = it.t;
  });
  var pct = sw > 0 ? Math.round(100 * swf / sw) : null;
  return { pct: pct, band: bandFor_(pct, cfg), n: items.length, weight: Math.round(sw * 100) / 100, last: last || null };
}

function bandFor_(pct, cfg) {
  if (pct == null) return 'none';
  return pct >= cfg.green ? 'green' : pct >= cfg.amber ? 'amber' : 'red';
}

function levelBand_(d, level) {
  var s = d.scale.filter(function (x) { return x.level === level; })[0];
  return s ? s.band : 'none';
}

/* ------------------------------------------------------------------ student model */

function ratingIndex_(d) {
  var idx = {};
  d.ratings.forEach(function (r) {
    var e = low_(r['Student email']), h = String(r['Hub ID']).trim(), lv = Number(r.Level);
    if (!e || !h || !lv) return;
    (idx[e] = idx[e] || {});
    (idx[e][h] = idx[e][h] || []).push({ t: ms_(r.Timestamp), level: lv });
  });
  Object.keys(idx).forEach(function (e) {
    Object.keys(idx[e]).forEach(function (h) { idx[e][h].sort(function (a, b) { return a.t - b.t; }); });
  });
  return idx;
}

/** Tracker for one student: hubId -> entry. Only eligible spec points are included. */
function trackerFor_(d, student, rIdx, eIdx, now) {
  var email = low_(student['Student email']);
  var rs = rIdx[email] || {}, es = eIdx[email] || {};
  var out = {};
  d.spec.forEach(function (p) {
    if (!eligible_(p, student)) return;
    var id = String(p['Hub ID']).trim();
    var hist = rs[id] || [], items = es[id] || [];
    var ev = evidence_(items, d.cfg, now);
    var last = hist.length ? hist[hist.length - 1] : null;
    var level = last ? last.level : null;
    var flag = '';
    if (level != null && ev.pct != null && ev.n >= d.cfg.minResults) {
      if (level >= d.cfg.alertLevel && ev.pct < d.cfg.alertEvidence) flag = 'over';
      else if (level <= d.cfg.underLevel && ev.pct >= d.cfg.green) flag = 'under';
    }
    var lastAct = Math.max(last ? last.t : 0, ev.last || 0) || null;
    var nextReview = null, due = false;
    if (level != null) {
      var sc = d.scale.filter(function (x) { return x.level === level; })[0];
      var gap = sc ? sc.review : 7;
      if (ev.band === 'red') gap = Math.max(1, Math.floor(gap / 2));
      nextReview = lastAct + gap * DAY;
      due = now >= nextReview;
    }
    out[id] = {
      level: level, levelBand: level != null ? levelBand_(d, level) : 'none',
      history: hist.map(function (h) { return [h.t, h.level]; }),
      ev: ev, flag: flag, lastActivity: lastAct, nextReview: nextReview, due: due,
      recent: items.slice().sort(function (a, b) { return b.t - a.t; }).slice(0, 6).map(function (it) {
        return { t: it.t, label: it.label, score: it.score, max: it.max, src: it.src };
      })
    };
  });
  return out;
}

function todayList_(d, tracker, now, quizHubs) {
  var cand = {};
  function add(id, pri, kind, reason) {
    if (!cand[id] || cand[id].pri < pri) cand[id] = { id: id, pri: pri, kind: kind, reason: reason };
  }
  Object.keys(tracker).forEach(function (id) {
    var t = tracker[id];
    if (t.level == null) return;
    var label = (d.scale.filter(function (x) { return x.level === t.level; })[0] || {}).label || ('level ' + t.level);
    if (t.flag === 'over') {
      add(id, 100 + t.level * 5 - t.ev.pct / 10, 'check',
        'You rated this "' + label + '" but your results so far are ' + t.ev.pct + '%. Check it.');
    }
    if (t.due) {
      var over = Math.floor((now - t.nextReview) / DAY);
      add(id, 50 + Math.min(over, 40) + (d.maxLevel - t.level) * 2, 'review',
        'Due for review. You last worked on this ' + Math.max(1, Math.round((now - t.lastActivity) / DAY)) + ' days ago.');
    }
    var weak = t.levelBand === 'red' || t.ev.band === 'red';
    if (weak) {
      add(id, 20 + (d.maxLevel - t.level) * 3 + (t.ev.pct == null ? 3 : (100 - t.ev.pct) / 10), 'weak',
        t.ev.band === 'red' ? 'One you find harder: your results are ' + t.ev.pct + '%.' : 'One you find harder: you rated it "' + label + '".');
    }
  });
  var list = Object.keys(cand).map(function (k) { return cand[k]; })
    .sort(function (a, b) { return b.pri - a.pri; }).slice(0, d.cfg.todaySize);
  if (list.length < d.cfg.todaySize) {
    // Top up with spec points not yet rated, in spec order
    var ids = Object.keys(tracker).filter(function (id) { return tracker[id].level == null; });
    ids.slice(0, d.cfg.todaySize - list.length).forEach(function (id) {
      list.push({ id: id, pri: 0, kind: 'new', reason: 'Not rated yet. Read it and give it a rating.' });
    });
  }
  list.forEach(function (x) { x.hasQuiz = !!quizHubs[x.id]; });
  return list;
}

function quizHubs_(d) {
  var m = {};
  d.quiz.forEach(function (q) { m[String(q['Hub ID']).trim()] = (m[String(q['Hub ID']).trim()] || 0) + 1; });
  return m;
}

function publicPoint_(p, student, isTeacher) {
  var da = student && !isSeparate_(student) && String(p['Double Award wording (if different)'] || '').trim();
  var o = {
    id: String(p['Hub ID']).trim(), subject: p.Subject, topicNo: String(p['Topic no']), topic: p.Topic,
    sub: p['Sub-topic'], official: da || p['Official statement'], guidance: p['Spec guidance note'],
    key: p['Key idea'], means: p['What this means (student)'],
    sepOnly: String(p['In Double Award (4SD0)']).trim() !== 'Yes',
    practical: p.Practical, maths: p['Maths skill'], papers: p['Examined on']
  };
  if (isTeacher && !student) o.answer = p['Answer notes (teacher only)'];
  return o;
}

function studentPayload_(d, c, now) {
  var rIdx = ratingIndex_(d), eIdx = evidenceIndex_(d);
  var qh = quizHubs_(d);
  var tracker = trackerFor_(d, c.student, rIdx, eIdx, now);
  return { tracker: tracker, today: todayList_(d, tracker, now, qh) };
}

/* ------------------------------------------------------------------ API: called from Index.html */

function api_bootstrap(viewAs) {
  var d = loadAll_(), c = ctx_(d, viewAs), now = Date.now();
  var out = {
    hubName: d.cfg.hubName, scale: d.scale, now: now, url: ScriptApp.getService().getUrl(),
    thresholds: { green: d.cfg.green, amber: d.cfg.amber },
    me: { email: c.email, isTeacher: c.isTeacher },
    mode: c.student ? 'student' : 'teacher',
    quizHubs: quizHubs_(d),
    quizzes: quizList_(d),
    resources: d.resources.map(function (r) {
      return { id: String(r['Resource ID']), type: low_(r.Type), title: r.Title, url: String(r.URL || '').trim(),
        embed: String(r.Embed).toUpperCase() === 'Y', hubs: ids_(r['Hub IDs']), subject: r.Subject,
        desc: r.Description, max: Number(r['Max marks']) || null };
    })
  };
  if (c.isTeacher) {
    out.students = d.students.map(function (s) {
      return { email: low_(s['Student email']), name: s.Name, cls: s.Class, course: s.Course };
    });
  }
  if (c.student) {
    out.student = { email: low_(c.student['Student email']), name: c.student.Name, cls: c.student.Class,
      course: c.student.Course, viewingAs: !!viewAs };
    out.points = d.spec.filter(function (p) { return eligible_(p, c.student); })
      .map(function (p) { return publicPoint_(p, c.student, false); });
    var sp = studentPayload_(d, c, now);
    out.tracker = sp.tracker; out.today = sp.today;
  } else {
    out.points = d.spec.map(function (p) { return publicPoint_(p, null, true); });
  }
  return out;
}

function api_rate(hubId, level, viewAs, note) {
  var d = loadAll_(), c = ctx_(d, viewAs);
  if (!c.student) throw new Error('Choose a student to rate as.');
  level = Number(level);
  if (!d.scale.some(function (s) { return s.level === level; })) throw new Error('Unknown rating level.');
  if (!d.specById[hubId]) throw new Error('Unknown spec point ' + hubId);
  var now = new Date();
  appendRows_(TABS.ratings, [[now, low_(c.student['Student email']), hubId, level, note || '']]);
  d.ratings.push({ Timestamp: now, 'Student email': c.student['Student email'], 'Hub ID': hubId, Level: level });
  return studentPayload_(d, c, now.getTime());
}

function quizList_(d) {
  var m = {};
  d.quiz.forEach(function (q) {
    var k = String(q.Quiz).trim();
    m[k] = m[k] || { name: k, count: 0, hubs: {} };
    m[k].count++; m[k].hubs[String(q['Hub ID']).trim()] = 1;
  });
  return Object.keys(m).map(function (k) { return { name: k, count: m[k].count, hubs: Object.keys(m[k].hubs) }; });
}

/** spec: {quiz: name} or {hubs: [ids]} or {confident: true} */
function api_getQuiz(spec, viewAs) {
  var d = loadAll_(), c = ctx_(d, viewAs);
  if (!c.student) throw new Error('Choose a student first.');
  var pool = d.quiz.filter(function (q) {
    var p = d.specById[String(q['Hub ID']).trim()];
    return p && eligible_(p, c.student);
  });
  var title = 'Quick quiz';
  if (spec && spec.quiz) { pool = pool.filter(function (q) { return String(q.Quiz).trim() === spec.quiz; }); title = spec.quiz; }
  else if (spec && spec.hubs) { pool = pool.filter(function (q) { return spec.hubs.indexOf(String(q['Hub ID']).trim()) >= 0; }); title = 'Check: ' + spec.hubs.join(', '); }
  else if (spec && spec.confident) {
    var sp = studentPayload_(d, c, Date.now());
    pool = pool.filter(function (q) { var t = sp.tracker[String(q['Hub ID']).trim()]; return t && t.level != null && t.levelBand === 'green'; });
    title = 'Check my green ratings';
  }
  pool = shuffle_(pool).slice(0, d.cfg.quizLength);
  return { title: title, questions: pool.map(function (q) {
    return { qid: String(q['Question ID']), hub: String(q['Hub ID']).trim(), q: q.Question,
      opts: ['A', 'B', 'C', 'D'].filter(function (k) { return String(q[k]).trim() !== ''; })
        .map(function (k) { return [k, String(q[k])]; }) };
  }) };
}

function api_submitQuiz(answers, viewAs) {
  var d = loadAll_(), c = ctx_(d, viewAs);
  if (!c.student) throw new Error('Choose a student first.');
  var byId = {};
  d.quiz.forEach(function (q) { byId[String(q['Question ID'])] = q; });
  var now = new Date(), rows = [], feedback = [];
  Object.keys(answers || {}).forEach(function (qid) {
    var q = byId[qid]; if (!q) return;
    var ok = String(answers[qid]).toUpperCase() === String(q.Correct).trim().toUpperCase();
    var hub = String(q['Hub ID']).trim();
    rows.push([now, low_(c.student['Student email']), 'quiz', qid, hub, ok ? 1 : 0, 1]);
    feedback.push({ qid: qid, hub: hub, ok: ok, correct: String(q.Correct).trim().toUpperCase(), explanation: q.Explanation });
  });
  appendRows_(TABS.results, rows);
  rows.forEach(function (r) {
    d.results.push({ Timestamp: r[0], 'Student email': r[1], Source: r[2], 'Item ID': r[3], 'Hub ID': r[4], Score: r[5], Max: r[6] });
  });
  var sp = studentPayload_(d, c, now.getTime());
  sp.feedback = feedback;
  return sp;
}

function api_logResult(resourceId, score, max, viewAs) {
  var d = loadAll_(), c = ctx_(d, viewAs);
  if (!c.student) throw new Error('Choose a student first.');
  var r = d.resources.filter(function (x) { return String(x['Resource ID']) === String(resourceId); })[0];
  if (!r) throw new Error('Unknown resource.');
  score = Number(score); max = Number(max || r['Max marks']);
  if (!(max > 0) || isNaN(score) || score < 0 || score > max) throw new Error('Enter a score between 0 and ' + max + '.');
  var src = low_(r.Type);
  var now = new Date();
  var hubs = ids_(r['Hub IDs']).filter(function (h) { return d.specById[h] && eligible_(d.specById[h], c.student); });
  var rows = hubs.map(function (h) { return [now, low_(c.student['Student email']), src, String(r['Resource ID']), h, score, max]; });
  appendRows_(TABS.results, rows);
  rows.forEach(function (r) {
    d.results.push({ Timestamp: r[0], 'Student email': r[1], Source: r[2], 'Item ID': r[3], 'Hub ID': r[4], Score: r[5], Max: r[6] });
  });
  return studentPayload_(d, c, now.getTime());
}

/* ------------------------------------------------------------------ teacher view */

function api_teacher(cls) {
  var d = loadAll_(), c = ctx_(d, null);
  if (!c.isTeacher) throw new Error('Teacher only.');
  var now = Date.now();
  var rIdx = ratingIndex_(d), eIdx = evidenceIndex_(d);
  var studs = d.students.filter(function (s) {
    return String(s.Active).toUpperCase() !== 'N' && (!cls || String(s.Class) === cls);
  });
  var topics = [], topicKey = {};
  d.spec.forEach(function (p) {
    var k = p.Subject + '|' + p['Topic no'];
    if (!topicKey[k]) { topicKey[k] = true; topics.push({ key: k, subject: p.Subject, no: String(p['Topic no']), name: p.Topic }); }
  });
  var alerts = [], grid = [], pointAgg = {};
  studs.forEach(function (s) {
    var email = low_(s['Student email']);
    var tr = trackerFor_(d, s, rIdx, eIdx, now);
    var row = { email: email, name: s.Name, cls: s.Class, course: s.Course, cells: {}, rated: 0, eligible: 0,
      over: 0, under: 0, lastActive: null };
    Object.keys(tr).forEach(function (id) {
      var t = tr[id], p = d.specById[id], k = p.Subject + '|' + p['Topic no'];
      var cell = row.cells[k] = row.cells[k] || { lvSum: 0, lvN: 0, evW: 0, evS: 0, n: 0, red: 0 };
      cell.n++; row.eligible++;
      if (t.level != null) { cell.lvSum += t.level; cell.lvN++; row.rated++; }
      if (t.ev.pct != null) { cell.evS += t.ev.pct * t.ev.weight; cell.evW += t.ev.weight; }
      if (t.lastActivity && (!row.lastActive || t.lastActivity > row.lastActive)) row.lastActive = t.lastActivity;
      if (t.flag === 'over') {
        row.over++;
        alerts.push({ type: 'over', email: email, name: s.Name, id: id, key: p['Key idea'], level: t.level, pct: t.ev.pct, n: t.ev.n });
      } else if (t.flag === 'under') {
        row.under++;
        alerts.push({ type: 'under', email: email, name: s.Name, id: id, key: p['Key idea'], level: t.level, pct: t.ev.pct, n: t.ev.n });
      }
      var a = pointAgg[id] = pointAgg[id] || { lvSum: 0, lvN: 0, evS: 0, evN: 0 };
      if (t.level != null) { a.lvSum += t.level; a.lvN++; }
      if (t.ev.pct != null) { a.evS += t.ev.pct; a.evN++; }
    });
    Object.keys(row.cells).forEach(function (k) {
      var x = row.cells[k];
      row.cells[k] = { lv: x.lvN ? Math.round(10 * x.lvSum / x.lvN) / 10 : null, rated: x.lvN, n: x.n,
        ev: x.evW ? Math.round(x.evS / x.evW) : null };
      row.cells[k].evBand = bandFor_(row.cells[k].ev, d.cfg);
    });
    if (!row.lastActive || now - row.lastActive > d.cfg.inactiveDays * DAY) {
      alerts.push({ type: 'inactive', email: email, name: s.Name,
        days: row.lastActive ? Math.floor((now - row.lastActive) / DAY) : null });
    }
    grid.push(row);
  });
  var weak = Object.keys(pointAgg).map(function (id) {
    var a = pointAgg[id], p = d.specById[id];
    return { id: id, key: p['Key idea'], subject: p.Subject, ev: a.evN ? Math.round(a.evS / a.evN) : null, evN: a.evN,
      lv: a.lvN ? Math.round(10 * a.lvSum / a.lvN) / 10 : null, lvN: a.lvN };
  }).filter(function (x) { return x.evN >= 2 && x.ev != null; })
    .sort(function (a, b) { return a.ev - b.ev; }).slice(0, 15)
    .map(function (x) { x.band = bandFor_(x.ev, d.cfg); return x; });
  var order = { over: 0, inactive: 1, under: 2 };
  alerts.sort(function (a, b) { return order[a.type] - order[b.type] || (b.level || 0) - (a.level || 0) || (a.pct || 0) - (b.pct || 0); });
  var classes = {};
  d.students.forEach(function (s) { classes[String(s.Class)] = 1; });
  return { classes: Object.keys(classes).sort(), cls: cls || '', topics: topics, grid: grid, alerts: alerts, weak: weak,
    thresholds: { green: d.cfg.green, amber: d.cfg.amber } };
}

function api_teacherPoint(hubId, cls) {
  var d = loadAll_(), c = ctx_(d, null);
  if (!c.isTeacher) throw new Error('Teacher only.');
  var p = d.specById[hubId];
  if (!p) throw new Error('No spec point ' + hubId);
  var now = Date.now(), rIdx = ratingIndex_(d), eIdx = evidenceIndex_(d);
  var rows = d.students.filter(function (s) {
    return String(s.Active).toUpperCase() !== 'N' && (!cls || String(s.Class) === cls) && eligible_(p, s);
  }).map(function (s) {
    var email = low_(s['Student email']);
    var hist = (rIdx[email] || {})[hubId] || [];
    var ev = evidence_((eIdx[email] || {})[hubId], d.cfg, now);
    var lv = hist.length ? hist[hist.length - 1].level : null;
    return { email: email, name: s.Name, cls: s.Class, level: lv, levelBand: lv != null ? levelBand_(d, lv) : 'none',
      history: hist.map(function (h) { return [h.t, h.level]; }), ev: ev };
  });
  return { point: publicPoint_(p, null, true), rows: rows };
}

/* ------------------------------------------------------------------ helpers */

function shuffle_(a) {
  a = a.slice();
  for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
  return a;
}

/** Optional: run once from the editor to check the Sheet is readable. */
function checkSetup() {
  var d = loadAll_();
  Logger.log('Spec points: %s, students: %s, ratings: %s, results: %s, quiz questions: %s, resources: %s',
    d.spec.length, d.students.length, d.ratings.length, d.results.length, d.quiz.length, d.resources.length);
}

/* ------------------------------------------------------------------ past paper question bank (PPQBank tab) */

function readTabOptional_(name) {
  return ss_().getSheetByName(name) ? readTab_(name) : [];
}

/** Combined (Double Award) students: Paper 1 parts on Double Award spec points only. */
function ppqEligible_(d, row, student) {
  var p = d.specById[String(row['Hub ID']).trim()];
  if (!p || !eligible_(p, student)) return false;
  if (!isSeparate_(student) && String(row.Paper).trim() !== 'Paper 1') return false;
  return true;
}

function api_ppqList(viewAs) {
  var d = loadAll_(), c = ctx_(d, viewAs);
  if (!c.student) throw new Error('Choose a student first.');
  var bank = readTabOptional_('PPQBank');
  var email = low_(c.student['Student email']);
  var tries = {};
  d.results.forEach(function (r) {
    if (low_(r['Student email']) !== email || low_(r.Source) !== 'past paper') return;
    var t = ms_(r.Timestamp), k = String(r['Item ID']);
    if (!tries[k] || tries[k].t < t) tries[k] = { t: t, score: Number(r.Score), max: Number(r.Max) };
  });
  return bank.filter(function (r) { return ppqEligible_(d, r, c.student); }).map(function (r) {
    var id = String(r['Part ID']);
    return { id: id, paper: r.Paper, series: r.Series, label: r.Label, marks: Number(r.Marks) || 0,
      hub: String(r['Hub ID']).trim(), hub2: ids_(r['Hub ID 2']), type: r['Question type'], cmd: r['Command word'],
      fig: !!String(r.Figures || '').trim(), mcq: !!String(r['MCQ key'] || '').trim(), last: tries[id] || null };
  });
}

function ppqRow_(d, c, id) {
  var r = readTabOptional_('PPQBank').filter(function (x) { return String(x['Part ID']) === String(id); })[0];
  if (!r || !ppqEligible_(d, r, c.student)) throw new Error('That question is not available.');
  return r;
}

function api_ppqPart(id, viewAs) {
  var d = loadAll_(), c = ctx_(d, viewAs);
  if (!c.student) throw new Error('Choose a student first.');
  var r = ppqRow_(d, c, id), labels = {};
  try { labels = JSON.parse(r['Figure labels'] || '{}'); } catch (e) { labels = {}; }
  return { id: String(r['Part ID']), paper: r.Paper, series: r.Series, label: r.Label, marks: Number(r.Marks) || 0,
    hub: String(r['Hub ID']).trim(), context: String(r.Context || ''), text: String(r.Text || ''),
    figures: ids_(r.Figures).map(function (f) { return { id: f, label: labels[f] || '' }; }),
    mcq: !!String(r['MCQ key'] || '').trim(), type: r['Question type'] };
}

/** Mark scheme and examiner tip, shown after the student has had a go. */
function api_ppqMark(id, viewAs) {
  var d = loadAll_(), c = ctx_(d, viewAs);
  if (!c.student) throw new Error('Choose a student first.');
  var r = ppqRow_(d, c, id);
  return { ms: String(r['Mark scheme'] || ''), accepted: String(r.Accepted || ''), rejected: String(r.Rejected || ''),
    tip: String(r['Examiner tip'] || ''), key: String(r['MCQ key'] || '').trim().toUpperCase() };
}

/** choice: MCQ letter (marked here) or null; score: self-mark for other parts. */
function api_ppqSubmit(id, score, choice, viewAs) {
  var d = loadAll_(), c = ctx_(d, viewAs);
  if (!c.student) throw new Error('Choose a student first.');
  var r = ppqRow_(d, c, id), max = Number(r.Marks) || 1;
  var key = String(r['MCQ key'] || '').trim().toUpperCase();
  if (key) score = String(choice || '').toUpperCase() === key ? max : 0;
  score = Number(score);
  if (isNaN(score) || score < 0 || score > max) throw new Error('Enter a mark between 0 and ' + max + '.');
  var now = new Date(), email = low_(c.student['Student email']);
  var hubs = [String(r['Hub ID']).trim()].concat(ids_(r['Hub ID 2'])).filter(function (h) { return d.specById[h]; });
  var rows = hubs.map(function (h) { return [now, email, 'past paper', String(r['Part ID']), h, score, max]; });
  appendRows_(TABS.results, rows);
  rows.forEach(function (x) {
    d.results.push({ Timestamp: x[0], 'Student email': x[1], Source: x[2], 'Item ID': x[3], 'Hub ID': x[4], Score: x[5], Max: x[6] });
  });
  var sp = studentPayload_(d, c, now.getTime());
  sp.score = score; sp.max = max; sp.key = key;
  return sp;
}

/**
 * Figures live as image files (e.g. IG-PH-1P-2406-F3.webp) in a private Drive folder owned by the teacher.
 * The app reads them as the teacher and sends them to signed-in students; the folder is never shared.
 * Only figures named in the PPQBank tab can be fetched.
 */
function api_figures(figIds, viewAs) {
  var d = loadAll_(), c = ctx_(d, viewAs);
  var folderId = String((d.config.filter(function (r) { return r.Setting === 'Figures folder ID'; })[0] || {}).Value || '').trim();
  var out = {};
  if (!folderId) return out;
  var allowed = {};
  readTabOptional_('PPQBank').forEach(function (r) { ids_(r.Figures).forEach(function (f) { allowed[f] = 1; }); });
  var cache = CacheService.getScriptCache(), folder = null;
  (figIds || []).slice(0, 12).forEach(function (f) {
    if (!allowed[f]) return;
    var hit = cache.get('fig:' + f);
    if (hit) { out[f] = hit; return; }
    folder = folder || DriveApp.getFolderById(folderId);
    ['.webp', '.png', '.jpg'].some(function (ext) {
      var it = folder.getFilesByName(f + ext);
      if (!it.hasNext()) return false;
      var b = it.next().getBlob();
      out[f] = 'data:' + b.getContentType() + ';base64,' + Utilities.base64Encode(b.getBytes());
      try { cache.put('fig:' + f, out[f], 21600); } catch (e) { /* too big to cache */ }
      return true;
    });
  });
  return out;
}

/* ------------------------------------------------------------------ simulations stored in Drive */

/**
 * A Resources row whose URL is "drive:<file id>" is an HTML simulation kept in the teacher's Drive.
 * It is served through this web app (so it stays behind school sign-in) at <app url>?sim=<Resource ID>.
 * A small bridge is added so that John's Physics Labs (core/storage, Storage.saveResultNow) send each
 * Check result to the hub as well as saving it in the browser. The sim file itself is not changed.
 */
function serveSim_(resId, viewAs) {
  var r = readTab_(TABS.resources).filter(function (x) { return String(x['Resource ID']) === String(resId); })[0];
  var fid = simFileId_(r);
  if (!fid) return HtmlService.createHtmlOutput('<p>Simulation not found.</p>');
  var html;
  try { html = DriveApp.getFileById(fid).getBlob().getDataAsString('UTF-8'); }
  catch (e) { return HtmlService.createHtmlOutput('<p style="font-family:sans-serif">This simulation\'s file is not set up yet. In the Resources tab, its URL should be drive: followed by the Drive file ID.</p>'); }
  var bridge = '<script>(function(){try{if(typeof Storage==="undefined"||!Storage||typeof Storage.saveResultNow!=="function")return;' +
    'var o=Storage.saveResultNow;Storage.saveResultNow=function(rec){var r=o.apply(this,arguments);' +
    'try{google.script.run.withFailureHandler(function(e){console.warn("Revision hub did not save this result",e);})' +
    '.api_simResult(' + JSON.stringify(String(resId)) + ',r,' + JSON.stringify(String(viewAs || '')) + ');}catch(e){}return r;};}catch(e){}})();<\/script>';
  var i = html.lastIndexOf('</body>');
  html = i >= 0 ? html.slice(0, i) + bridge + html.slice(i) : html + bridge;
  return HtmlService.createHtmlOutput(html).setTitle(String(r.Title || 'Simulation'))
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}


/**
 * Sends a Drive-stored sim to the hub page in pieces; the hub shows it in a frame with srcdoc.
 * (Loading the app's own ?sim= address inside a frame fails for some signed-in browsers, which is
 * what showed Google Drive's "unable to open the file" page.) A small bridge is added before </body>
 * so the lab's Check results are passed to the hub page, which saves them with api_simResult.
 */
var SIM_CHUNK = 2000000;
function api_simHtml(resId, part, viewAs) {
  var d = loadAll_(), c = ctx_(d, viewAs || null);
  var r = d.resources.filter(function (x) { return String(x['Resource ID']) === String(resId); })[0];
  var fileId = simFileId_(r);
  if (!fileId) throw new Error('This simulation is not set up yet: its URL in the Resources tab should be drive: followed by the Drive file ID.');
  var html;
  try { html = DriveApp.getFileById(fileId).getBlob().getDataAsString('UTF-8'); }
  catch (e) { throw new Error('The hub could not open the simulation file (ID ' + fileId + '). Google said: ' + (e && e.message ? e.message : e)); }
  var bridge = '<script>(function(){try{if(typeof Storage==="undefined"||!Storage||typeof Storage.saveResultNow!=="function")return;' +
    'var o=Storage.saveResultNow;Storage.saveResultNow=function(rec){var r=o.apply(this,arguments);' +
    'try{parent.postMessage({hubSimResult:true,resId:' + JSON.stringify(String(resId)) + ',record:JSON.parse(JSON.stringify(r))},"*");}catch(e){}return r;};}catch(e){}})();<\/script>';
  var i = html.lastIndexOf('</body>');
  html = i >= 0 ? html.slice(0, i) + bridge + html.slice(i) : html + bridge;
  var n = Math.ceil(html.length / SIM_CHUNK);
  part = Number(part) || 0;
  return { n: n, part: part, text: html.slice(part * SIM_CHUNK, (part + 1) * SIM_CHUNK) };
}

var SIM_SCORE = { 'right first time': 1, 'right on a retry': 0.5, 'not yet': 0 };

/** rec: a Physics Labs results record {id, part, activity, measurements:[{name, value, spec}]} */
function api_simResult(resId, rec, viewAs) {
  var d = loadAll_(), c = ctx_(d, viewAs || null);
  if (!c.student) return { saved: 0 };
  var r = d.resources.filter(function (x) { return String(x['Resource ID']) === String(resId); })[0];
  if (!r || !rec || !rec.measurements) return { saved: 0 };
  var letter = (ids_(r['Hub IDs'])[0] || 'P').charAt(0);
  var email = low_(c.student['Student email']), now = new Date();
  var seen = {};
  d.results.forEach(function (x) { if (low_(x['Student email']) === email) seen[String(x['Item ID'])] = 1; });
  var rows = [];
  rec.measurements.forEach(function (m) {
    var sc = SIM_SCORE[String(m.value).toLowerCase()];
    var spec = String(m.spec || '').trim();
    if (sc == null || !/^\d+\.\d+$/.test(spec)) return;
    var hub = letter + spec, p = d.specById[hub];
    if (!p || !eligible_(p, c.student)) return;
    var item = String(resId) + ':' + String(rec.part || '') + ':' + String(m.name) + ':' + String(rec.id || '');
    if (seen[item]) return;
    rows.push([now, email, 'simulation', item, hub, sc, 1]);
  });
  appendRows_(TABS.results, rows);
  return { saved: rows.length };
}

/** The Drive file ID from a Resources URL such as "drive:1AbC..." or a pasted Drive link. */
function simFileId_(r) {
  var u = String((r && r.URL) || '').trim();
  if (!/^drive:/i.test(u) && !/drive\.google\.com/.test(u)) return '';
  var m = u.replace(/^drive:/i, '').match(/[-\w]{20,}/);
  return m ? m[0] : '';
}

/** Run this from the Apps Script editor to check the hub can read every drive: simulation. */
function checkSims() {
  readTab_(TABS.resources).forEach(function (r) {
    var id = simFileId_(r);
    if (!id) return;
    try {
      var f = DriveApp.getFileById(id);
      var n = f.getBlob().getDataAsString('UTF-8').length;
      Logger.log('OK  %s: "%s", %s characters', r['Resource ID'], f.getName(), n);
    } catch (e) {
      Logger.log('PROBLEM  %s (file ID %s): %s', r['Resource ID'], id, e && e.message ? e.message : e);
    }
  });
}
