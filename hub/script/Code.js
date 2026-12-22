/**
 * Cosmos hub: the Google side. Bound to the central Google Sheet and deployed as a web app:
 *   Execute as: Me    Who has access: Anyone within the school domain
 * Students never get access to the Sheet; every read and write goes through the functions named api_...
 *
 * How it fits together (docs/hub.md has the full picture):
 *   Index.html   the page Google serves. Teachers see the teacher view. Students see the Cosmos website in a frame.
 *   Code.js      sign-in, saving and reading (this file)
 *   Stars.js     the star rules, shared with the website
 *   StarList.js  the 82 stars
 *   TestData.js  made-up students and results, for testing only
 *
 * Every save is one or more rows added to the CosmosLog tab. Rows are never changed or removed.
 */

var LOG = 'CosmosLog';
var LOG_HEAD = ['Saved at', 'Event ID', 'Student email', 'Done at', 'What', 'Star', 'Spec points', 'Item', 'Score', 'Max', 'Marked by', 'Level', 'Details'];
var KINDS = ['Star check', 'Exam question', 'Topic review', 'Lab check'];
var SKILL_KINDS = ['Skill learn', 'Skill test'];   // core skills: kept apart from the stars, so they never light one
var SKILL_ID = /^S[1-4]\.[1-9][0-9]?$/;            // S2.6 is a skill point; S26 is a star
var MAX_EVENTS = 100;
var TEST_DOMAIN = '@example.test';

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index').setTitle('Cosmos')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/* ------------------------------------------------------------------ reading the Sheet */

function ss_() { return SpreadsheetApp.getActiveSpreadsheet(); }

function readTab_(name) {
  var sh = ss_().getSheetByName(name);
  if (!sh) return [];
  var v = sh.getDataRange().getValues();
  var head = v.shift().map(function (h) { return String(h).trim(); });
  return v.filter(function (r) { return r.some(function (c) { return c !== '' && c !== null; }); }).map(function (r) {
    var o = {};
    head.forEach(function (h, i) { if (h) o[h] = r[i]; });
    return o;
  });
}

function low_(s) { return String(s == null ? '' : s).trim().toLowerCase(); }
function ms_(v) { return v instanceof Date ? v.getTime() : new Date(v).getTime(); }
function list_(s) { return String(s || '').split(/[,;\s]+/).filter(String); }

function config_() {
  var c = {};
  readTab_('Config').forEach(function (r) { c[String(r.Setting).trim()] = r.Value; });
  return {
    teachers: low_(c['Teacher emails']).split(/[,;\s]+/).filter(String),
    site: String(c['Cosmos website'] || 'https://jmitchellep-gif.github.io/revision-hub/hub/start.html').trim(),
    exam: c['Exam date'] ? ms_(c['Exam date']) || null : null,
    inactiveDays: Number(c['Inactive after (days)']) || 14
  };
}

function students_() {
  var exam = config_().exam;
  return readTab_('Students').filter(function (s) { return low_(s['Student email']) && low_(s.Active) !== 'n'; }).map(function (s) {
    var name = String(s.Name).trim();
    return { email: low_(s['Student email']), name: name, cls: String(s.Class).trim(),
      route: /double|combined|4sd0/i.test(String(s.Course)) ? '4SD0' : '4PH1',
      exam: s['Exam date'] ? ms_(s['Exam date']) || null : exam };
  });
}

/** Teacher-marked exams: email -> results per star. A part tagged to several stars counts for each. */
function examResults_() {
  var starsOf = {}, exams = {}, parts = {}, sum = {}, out = {};
  COSMOS_STARS.forEach(function (s) { s.pts.forEach(function (p) { (starsOf[p] = starsOf[p] || []).push(s.id); }); });
  readTab_('Exams').forEach(function (e) { exams[String(e['Exam ID'])] = e; });
  readTab_('ExamQuestions').forEach(function (q) { parts[q['Exam ID'] + '|' + q['Question part']] = q; });
  readTab_('ExamMarks').forEach(function (m) {
    var q = parts[m['Exam ID'] + '|' + m['Question part']], ex = exams[String(m['Exam ID'])], max = q ? Number(q['Max mark']) : 0;
    if (m.Mark === '' || m.Mark == null || !ex || !(max > 0)) return;
    var stars = {};
    list_(q['Hub IDs']).forEach(function (p) { (starsOf[p] || []).forEach(function (s) { stars[s] = 1; }); });
    Object.keys(stars).forEach(function (s) {
      var k = low_(m['Student email']) + '|' + m['Exam ID'] + '|' + s;
      var r = sum[k] = sum[k] || { id: 'exam-' + m['Exam ID'] + '-' + s, t: ms_(ex.Date), star: s, kind: 'Teacher exam', name: String(ex['Exam name']), got: 0, of: 0, auto: true, email: low_(m['Student email']) };
      r.got += Number(m.Mark); r.of += max;
    });
  });
  Object.keys(sum).forEach(function (k) { var r = sum[k], e = r.email; delete r.email; (out[e] = out[e] || []).push(r); });
  return out;
}

/** The log, turned into email -> {ratings, results, profile}. With `only`, just that student's rows. */
function readLog_(only) {
  var sh = ss_().getSheetByName(LOG), out = {};
  if (!sh || sh.getLastRow() < 2) return out;
  var seen = {};
  sh.getRange(2, 1, sh.getLastRow() - 1, LOG_HEAD.length).getValues().forEach(function (r) {
    var email = low_(r[2]);
    if (!email || (only && email !== only) || seen[r[1]]) return;
    seen[r[1]] = 1;
    var u = out[email] = out[email] || { ratings: {}, results: [], skills: [], profile: {}, targets: [], last: 0 };
    var t = ms_(r[3]), what = String(r[4]), extra = {};
    if (r[12]) try { extra = JSON.parse(r[12]); } catch (e) { extra = {}; }
    if (t > u.last) u.last = t;
    if (what === 'Rating') {
      list_(r[6]).forEach(function (p) { if (Number(r[11]) > 0) u.ratings[p] = Number(r[11]); else delete u.ratings[p]; });
    } else if (what === 'Profile') {
      if (extra.target !== undefined && extra.target !== u.profile.target) u.targets.push({ t: t, from: u.profile.target || null, to: extra.target });
      Object.keys(extra).forEach(function (k) { u.profile[k] = extra[k]; });
    } else if (SKILL_KINDS.indexOf(what) >= 0) {
      var sk = { id: String(r[1]), t: t, star: String(r[6]), kind: what, part: String(r[7]), got: Number(r[8]), of: Number(r[9]), auto: true };
      if (extra.pass !== undefined) sk.pass = extra.pass;
      u.skills.push(sk);
    } else {
      var res = { id: String(r[1]), t: t, star: String(r[5]), kind: what, got: Number(r[8]), of: Number(r[9]), auto: r[10] === 'site' };
      if (r[7]) res.part = String(r[7]);
      if (extra.miss) res.miss = extra.miss;
      if (extra.stop) res.stop = true;
      u.results.push(res);
    }
  });
  return out;
}

/* ------------------------------------------------------------------ who is asking */

function who_(viewAs) {
  var email = low_(Session.getActiveUser().getEmail()), owner = low_(Session.getEffectiveUser().getEmail());
  if (!email) throw new Error('Please sign in with your school Google account.');
  var cfg = config_(), teacher = email === owner || cfg.teachers.indexOf(email) >= 0;
  if (viewAs && !teacher) throw new Error('Only teachers can open another student.');
  var want = viewAs ? low_(viewAs) : teacher ? null : email, student = null;
  if (want) {
    student = students_().filter(function (s) { return s.email === want; })[0];
    if (!student) throw new Error(teacher ? 'That student is not in the Students tab.' : 'You are not on the Cosmos list yet. Ask your teacher to add ' + email + '.');
  }
  // A teacher can look at a real student's pages but never save as them. Made-up students can be tried out in full.
  return { cfg: cfg, email: email, teacher: teacher, student: student,
    readOnly: !!(teacher && student && student.email.slice(-TEST_DOMAIN.length) !== TEST_DOMAIN) };
}

/* ------------------------------------------------------------------ student */

function cacheKey_(email) {
  var c = CacheService.getScriptCache();
  return 'log:' + email + ':' + (c.get('ver:' + email) || '0');
}

function studentLog_(email) {
  var c = CacheService.getScriptCache(), key = cacheKey_(email), hit = c.get(key);
  if (hit) return JSON.parse(hit);
  var u = readLog_(email)[email] || { ratings: {}, results: [], skills: [], profile: {}, targets: [], last: 0 };
  var s = JSON.stringify(u);
  if (s.length < 90000) c.put(key, s, 21600);
  return u;
}

/** Everything the page needs when it opens. */
function api_start(viewAs) {
  var w = who_(viewAs);
  var out = { teacher: w.teacher, site: w.cfg.site, now: Date.now() };
  if (!w.student) return out;
  var u = studentLog_(w.student.email);
  out.student = {
    // a short code, not the email address: it only keeps one student's saved work apart from another's on a shared laptop
    key: Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, w.student.email)).slice(0, 16),
    name: w.student.name.split(/\s+/)[0] === 'Test' ? w.student.name : w.student.name.split(/\s+/)[0],
    cls: w.student.cls, route: w.student.route, exam: w.student.exam, readOnly: w.readOnly,
    target: u.profile.target || null, extra: !!u.profile.extra, story: u.profile.story !== false
  };
  out.ratings = u.ratings;
  out.results = u.results;
  out.skills = u.skills || [];
  out.exams = examResults_()[w.student.email] || [];
  return out;
}

/**
 * Save a batch of events from the website. Safe to send twice: an event already in the log is skipped.
 * Returns the ids now safely in the Sheet, so the website can stop holding them.
 */
function api_save(events, viewAs) {
  var w = who_(viewAs);
  if (!w.student) throw new Error('Open a student first.');
  if (w.readOnly) throw new Error('You are looking at a real student, so nothing is saved.');
  if (!Array.isArray(events) || events.length > MAX_EVENTS) throw new Error('Too much to save at once.');
  var now = Date.now(), rows = [], refused = [];
  events.forEach(function (e) {
    var row = row_(e, w.student, now);
    if (row) rows.push(row); else refused.push(String(e && e.id));
  });
  if (rows.length) {
    var lock = LockService.getScriptLock();
    lock.waitLock(25000);
    try {
      var sh = ss_().getSheetByName(LOG), last = sh.getLastRow(), have = {};
      if (last > 1) sh.getRange(2, 2, last - 1, 1).getValues().forEach(function (r) { have[r[0]] = 1; });
      var add = rows.filter(function (r) { if (have[r[1]]) return false; have[r[1]] = 1; return true; });
      if (add.length) {
        room_(sh, last + add.length);
        sh.getRange(last + 1, 1, add.length, LOG_HEAD.length).setValues(add);
        SpreadsheetApp.flush();
        CacheService.getScriptCache().put('ver:' + w.student.email, Utilities.getUuid(), 21600);
      }
    } finally {
      lock.releaseLock();
    }
  }
  return { saved: rows.map(function (r) { return r[1]; }), refused: refused };
}

/** A new tab has 1,000 rows: add more before they run out. */
function room_(sh, need) {
  var have = sh.getMaxRows();
  if (need > have) sh.insertRowsAfter(have, need - have + 1000);
}

/** Check one event and turn it into a log row, or null if it isn't something the website could have sent. */
function row_(e, student, now) {
  if (!e || !/^[A-Za-z0-9-]{8,40}$/.test(String(e.id))) return null;
  var t = Number(e.t);
  if (!(t > 0)) return null;
  t = Math.min(t, now);
  var row = [new Date(now), String(e.id), student.email, new Date(t), '', '', '', '', '', '', '', '', ''];
  if (e.type === 'rating') {
    var known = {};
    COSMOS_STARS.forEach(function (s) { s.pts.forEach(function (p) { known[p] = 1; }); });
    var pts = (Array.isArray(e.pts) ? e.pts : []).filter(function (p) { return known[p]; });
    if (!pts.length || [0, 1, 2, 3, 4, 5].indexOf(e.level) < 0) return null;
    row[4] = 'Rating'; row[6] = pts.join(' '); row[11] = e.level;
    return row;
  }
  if (e.type === 'profile') {
    var p = {};
    if ([1, 2, 3, 4, 5, 6, 7, 8, 9].indexOf(e.target) >= 0) p.target = e.target;
    if (typeof e.extra === 'boolean') p.extra = e.extra;
    if (typeof e.story === 'boolean') p.story = e.story;
    if (!Object.keys(p).length) return null;
    row[4] = 'Profile'; row[12] = JSON.stringify(p);
    return row;
  }
  if (e.type === 'result' && SKILL_KINDS.indexOf(e.kind) >= 0) {
    var sg = Number(e.got), so = Number(e.of), rung = String(e.part || '');
    if (!SKILL_ID.test(String(e.star)) || !/^[0-9]{1,2}\.[0-9]{1,2}$/.test(rung) || !(so > 0 && so <= 200) || !(sg >= 0 && sg <= so)) return null;
    // the Star column stays empty; the skill point goes under Spec points
    row[4] = e.kind; row[6] = String(e.star); row[7] = rung; row[8] = sg; row[9] = so; row[10] = 'site';
    if (typeof e.pass === 'boolean') row[12] = JSON.stringify({ pass: e.pass });
    return row;
  }
  if (e.type === 'result') {
    var star = COSMOS_STARS.filter(function (s) { return s.id === e.star && (!s.route || s.route === student.route); })[0];
    var got = Number(e.got), of = Number(e.of);
    if (!star || KINDS.indexOf(e.kind) < 0 || !(of > 0 && of <= 200) || !(got >= 0 && got <= of)) return null;
    var part = String(e.part || '');
    if (part && !/^[A-Za-z0-9][A-Za-z0-9 ._()-]{0,60}$/.test(part)) return null;
    var more = {}, miss = (Array.isArray(e.miss) ? e.miss : []).filter(function (x) { return star.pts.indexOf(x) >= 0; });
    if (miss.length) more.miss = miss;
    if (e.stop === true) more.stop = true;
    row[4] = e.kind; row[5] = star.id; row[7] = part; row[8] = got; row[9] = of;
    row[10] = e.auto === false || e.kind === 'Topic review' && e.auto !== true ? 'student' : 'site';
    row[12] = Object.keys(more).length ? JSON.stringify(more) : '';
    return row;
  }
  return null;
}

/* ------------------------------------------------------------------ teacher */

/** The whole class (or every class): one row per student and one per star. */
function api_class(cls) {
  var w = who_(null);
  if (!w.teacher) throw new Error('This page is for teachers.');
  var now = Date.now(), log = readLog_(), exams = examResults_(), everyone = students_();
  var studs = everyone.filter(function (s) { return !cls || s.cls === cls; });
  var perStar = {};
  COSMOS_STARS.forEach(function (s) { perStar[s.id] = { id: s.id, stages: [0, 0, 0, 0], fading: 0, over: 0, rated: 0, levels: 0, students: 0, pct: [], names: {} }; });
  var rows = studs.map(function (s) {
    var u = log[s.email] || { ratings: {}, results: [], skills: [], profile: {}, targets: [], last: 0 };
    var target = u.profile.target || null;
    var stars = COSMOS_STARS.filter(function (x) { return !x.route || x.route === s.route; });
    var res = u.results.concat(exams[s.email] || []);
    var st = CosmosStars.all(stars, res, u.ratings, target, now, s.exam);
    var row = { email: s.email, name: s.name, cls: s.cls, route: s.route, target: target, last: u.last || null,
      lit: 0, fading: 0, total: stars.length, rated: 0, topics: [], over: [], under: [], test: s.email.slice(-TEST_DOMAIN.length) === TEST_DOMAIN };
    COSMOS_TOPICS.forEach(function (n, i) { row.topics[i] = { lit: 0, fading: 0, tried: 0, total: 0 }; });
    stars.forEach(function (x) {
      var v = st[x.id], T = row.topics[x.t - 1], A = perStar[x.id];
      T.total++; A.students++; A.stages[v.stage]++;
      if (v.stage >= 1) T.tried++;
      if (v.stage >= 2) { row.lit++; T.lit++; }
      if (v.fading) { row.fading++; T.fading++; A.fading++; }
      if (v.level != null) { row.rated++; A.rated++; A.levels += v.level; }
      if (v.pct != null) A.pct.push(v.pct);
      if (v.flag === 'over') { row.over.push({ star: x.id, level: v.level, pct: v.pct }); A.over++; }
      if (v.flag === 'under') row.under.push({ star: x.id, level: v.level, pct: v.pct });
    });
    var drop = u.targets.filter(function (c) { return c.from && c.to < c.from; }).pop();
    if (drop) row.lowered = drop;
    row.selfMark = selfMark_(u.results);
    row.inactive = !u.last || now - u.last > w.cfg.inactiveDays * CosmosStars.DAY;
    return row;
  });
  var classes = {};
  everyone.forEach(function (s) { if (s.cls) classes[s.cls] = 1; });
  return {
    now: now, cls: cls || '', classes: Object.keys(classes).sort(), topics: COSMOS_TOPICS, inactiveDays: w.cfg.inactiveDays,
    students: rows.sort(function (a, b) { return a.name < b.name ? -1 : 1; }),
    stars: COSMOS_STARS.map(function (s) {
      var a = perStar[s.id];
      return { id: s.id, t: s.t, n: s.n, pts: s.pts, route: s.route || '', stages: a.stages, fading: a.fading, over: a.over, students: a.students, rated: a.rated,
        level: a.rated ? Math.round(10 * a.levels / a.rated) / 10 : null,
        tried: a.pct.length, pct: a.pct.length ? Math.round(a.pct.reduce(function (x, y) { return x + y; }, 0) / a.pct.length) : null };
    })
  };
}

/** Self-marked answers running well above the site's own marking (20 points, at least 10 marks of each). */
function selfMark_(results) {
  var self = [0, 0], site = [0, 0];
  results.forEach(function (r) { if (r.kind !== 'Exam question') return; var a = r.auto ? site : self; a[0] += r.got; a[1] += r.of; });
  if (self[1] < 10 || site[1] < 10) return null;
  var a = Math.round(100 * self[0] / self[1]), b = Math.round(100 * site[0] / site[1]);
  return a - b >= 20 ? { self: a, site: b } : null;
}

/** One student, star by star, with their latest results. */
function api_student(email) {
  var w = who_(email);
  if (!w.teacher || !w.student) throw new Error('This page is for teachers.');
  var s = w.student, u = readLog_(s.email)[s.email] || { ratings: {}, results: [], skills: [], profile: {}, targets: [], last: 0 };
  var res = u.results.concat(examResults_()[s.email] || []), now = Date.now();
  var stars = COSMOS_STARS.filter(function (x) { return !x.route || x.route === s.route; });
  return { email: s.email, name: s.name, cls: s.cls, route: s.route, target: u.profile.target || null, targets: u.targets, now: now, last: u.last || null,
    test: !w.readOnly, topics: COSMOS_TOPICS, state: CosmosStars.all(stars, res, u.ratings, u.profile.target, now, s.exam),
    stars: stars.map(function (x) { return { id: x.id, t: x.t, n: x.n, pts: x.pts }; }),
    results: res.sort(function (a, b) { return b.t - a.t; }).slice(0, 40) };
}

/* ------------------------------------------------------------------ setting up (run from the script editor) */

/** Run once. Adds the CosmosLog tab and the website address to Config. Leaves every other tab alone. Safe to run again. */
function setupCosmos() {
  var ss = ss_(), sh = ss.getSheetByName(LOG);
  if (!sh) {
    sh = ss.insertSheet(LOG);
    sh.getRange(1, 1, 1, LOG_HEAD.length).setValues([LOG_HEAD]);
    sh.setFrozenRows(1);
  }
  // plain text, or Sheets turns rung 8.10 into 8.1 and question part 1-2 into a date
  sh.getRange(1, 6, sh.getMaxRows(), 3).setNumberFormat('@');
  var cfg = ss.getSheetByName('Config');
  if (!readTab_('Config').some(function (r) { return String(r.Setting).trim() === 'Cosmos website'; })) {
    cfg.getRange(cfg.getLastRow() + 1, 1, 1, 3).setValues([['Cosmos website', config_().site, 'The start page of the student website']]);
  }
  Logger.log('Ready. Students: ' + students_().length + '. Saved rows: ' + (sh.getLastRow() - 1) + '.');
}
