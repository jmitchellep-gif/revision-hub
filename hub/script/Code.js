/**
 * Cosmos hub: the Google side. Bound to the central Google Sheet and deployed as a web app:
 *   Execute as: Me    Who has access: Anyone within the school domain
 * Students never get access to the Sheet; every read and write goes through the functions named api_...
 *
 * How it fits together (docs/hub.md has the full picture):
 *   Index.html   the page Google serves: the Cosmos website in a frame, for a student, or a teacher who has opened one
 *   Teacher.html the teacher view: classes, one student, Feedback. Made by hub/tools/make-teacher-page.js
 *   TeacherData.js  works out what the teacher view shows. Made by the same tool
 *   Code.js      sign-in, saving and reading (this file)
 *   Stars.js     the star rules, shared with the website
 *   StarList.js  the 81 stars
 *   TestData.js  made-up students and results, for testing only
 *   Timing.js    times 30 made-up students at once (with TimingPage.html), for the Sheet's owner only
 *
 * Every save is one or more rows added to the CosmosLog tab. Rows are never changed or removed.
 * Feedback goes to a tab of its own, where the only thing that changes is the Done column.
 * Written exam answers have a tab too: only the student gets them back, and only when a page asks (api_answers). They are in no teacher page.
 * How much each student works has two tabs: a row a day of totals, and a dated row for each activity that isn't in CosmosLog. No page reads them.
 * The planner and half-finished quizzes have a tab too, with one row a student that is written over: only the newest matters.
 */

var LOG = 'CosmosLog';
var LOG_HEAD = ['Saved at', 'Event ID', 'Student email', 'Done at', 'What', 'Star', 'Spec points', 'Item', 'Score', 'Max', 'Marked by', 'Level', 'Details'];
var KINDS = ['Star check', 'Exam question', 'Topic review', 'Lab check', 'Diagnostic test', 'Mixed practice', 'Long answer'];      // Long answer: core skill practice the student marks after seeing a perfect answer. Kept, but never moves a star, a score or a grade (star-rules.js, teacher-data.js)
var SKILL_KINDS = ['Skill learn', 'Skill test'];   // core skills before 24 Dec: kept, but they never light a star. Core skill stars save the same kinds as any other star
var SKILL_ID = /^S[1-4]\.[1-9][0-9]?$/;            // S2.6 is a skill point; S26 is a star
var FEEDBACK = 'Feedback';      // what students send from the Feedback box, one row each. Made by the first one that arrives
var FEEDBACK_HEAD = ['Saved at', 'Event ID', 'Student email', 'Sent at', 'About', 'Question or page ID', 'Where, in words', 'Reasons', 'What they said', 'Page', 'Screen', 'Done'];
var FEEDBACK_MORE = ['Difficulty', 'Spot'];      // added 26 Dec: 1 to 5, and the place on the page (feedback.js). To the right of whatever the tab has
var FEEDBACK_WHY = { hard: 'Too hard', confusing: 'Unclear', wrong: 'Wrong', display: 'Not displaying properly' };
var KEPT = 'Planner';           // each student's planner and half-finished quizzes, as the website keeps them. Made by the first one that arrives
var KEPT_HEAD = ['Student email', 'Saved at', 'Kept by the website'];
var KEPT_MOST = 30000, KEPT_CELL = 48000;      // characters in one save, and in a cell, which holds 50,000
var ANSWERS = 'Answers';        // written exam answers, for the student alone (John, 26 Dec). One row a sitting, or a question on its own. Made by the first one that arrives
var ANSWERS_HEAD = ['Event ID', 'Student email', 'Done at', 'Sitting', 'Question parts', 'What they wrote'];
var ANSWER_MOST = 1500, ANSWERS_MOST = 40;      // characters in one answer, and answers in one row
var USE = 'Activity by day';           // how much each student works: one row a student a day, totals only (John, 31 Dec). Nothing on the website or in the teacher view shows it. Made by the first one that arrives
var USE_HEAD = ['Student email', 'Date', 'Active minutes', 'Simulations', 'Learning', 'Quizzes', 'Exam practice', 'Other pages', 'Paper minutes', 'Paper marks', 'Videos opened', 'Visits', 'Each visit (seconds)'];
var DID = 'Activities';         // one dated row for each activity that has no row in CosmosLog: revision activities finished, things opened, quizzes and papers started (John, 31 Dec: "collect the data we need to make all of that"). Nothing shows it. Made by the first one that arrives
var DID_HEAD = ['Event ID', 'Student email', 'Done at', 'Activity', 'How', 'Topic', 'Star', 'Which one', 'Score', 'Max', 'Opened from'];
var DID_TOPICS = ['', 'Forces', 'Electricity', 'Waves', 'Energy', 'Matter', 'Magnetism', 'Radioactivity', 'Astrophysics', 'Core skills'];
var USE_KEYS = ['sims', 'learn', 'quiz', 'exam', 'rest', 'paper', 'marks', 'videos'];
var MAX_EVENTS = 100;
var LOOK_BACK = 2000;     // rows checked for an event sent twice
var TEST_DOMAIN = '@example.test';

/** The number of this update. A page left open compares its own with hub/version.json on the website, which holds the number of the update that is live, and offers a reload when it is behind.
    Add 1 here for each new update. Change hub/version.json to match only once that update is live. */
var VERSION = 15;

function doGet(e) {
  if (timing_(e)) return HtmlService.createHtmlOutputFromFile('TimingPage').setTitle('30 at once');     // Timing.js: does nothing except for the Sheet's owner
  var p = page_(e && e.parameter || {}), html = HtmlService.createHtmlOutputFromFile(p.file).getContent();
  return HtmlService.createHtmlOutput(withData_(html, p)).setTitle('Cosmos')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/** Which page to open. It only picks the page: the functions named api_ check who is asking before they answer.
    A student whose work is ready gets it with the page, instead of asking for it once the page has opened. ?student=<code> is a teacher opening that student's website. */
function page_(q) {
  var as = /^[\w=-]{8,60}$/.test(q.student || '') ? q.student : null;
  try {
    if (as) { var theirs = isTeacher_() && readyFor_(as); return theirs ? { file: 'Index', as: as, have: theirs } : { file: 'Index', as: as }; }
    var email = low_(Session.getActiveUser().getEmail()), have = ready_(email);
    if (have) return { file: 'Index', have: have };
    if (isTeacher_()) return { file: 'Teacher', classes: classesCopy_() };
  } catch (x) { Logger.log('Not ready: ' + x); }
  return as ? { file: 'Index', as: as } : { file: 'Index' };
}

/** A student's website for a teacher, as a page to put inside the teacher view. Nothing depends on the address: a phone with two Google accounts can lose what comes after the "?" (John's, 28 Dec). */
function api_site(code) {
  code = String(code); if (!isTeacher_()) throw new Error('This page is for teachers.');
  if (!/^[\w=-]{8,60}$/.test(code)) throw new Error('That student is not in the Students tab.');
  var html = HtmlService.createHtmlOutputFromFile('Index').getContent(), have = null;
  try { have = readyFor_(code); } catch (x) { Logger.log('Not ready: ' + x); }
  return withData_(html, { as: code, have: have });
}

/** Safe inside a script tag: nothing in a name can end it. */
function inPage_(x) { return JSON.stringify(x).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029'); }
/** The page with what it needs to start: the student's code (as) and work (have), or the classes. They go in a script of their own at the top, never into a marked place in the page's code:
    Google takes the comments out of a page before we get it, so a mark like that is never found (John's phone, 29 Dec: "Open the teacher view" in place of a student's website). */
function withData_(html, p) {
  var s = '<script>window.COSMOS_VERSION=' + VERSION + ';' + (p.as ? 'window.COSMOS_AS=' + inPage_(p.as) + ';' : '') + (p.have ? 'window.COSMOS_WORK=' + inPage_(p.have) + ';' : '') + (p.classes ? 'window.COSMOS_CLASSES=' + inPage_(p.classes) + ';' : '') + '</script>';
  var at = /<head[^>]*>/i.exec(html) || /<!doctype[^>]*>/i.exec(html), n = at ? at.index + at[0].length : 0;
  return html.slice(0, n) + s + html.slice(n);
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

/** Only the teacher who owns the script may run the set-up functions; any signed-in student could otherwise call them. */
function ownerOnly_() {
  var me = low_(Session.getActiveUser().getEmail());
  if (!me || me !== low_(Session.getEffectiveUser().getEmail())) throw new Error('Only the owner of the Sheet can do this.');
}

/** "SMITH, Jo" and "Jo Smith" both give "Jo": surnames never leave the Sheet's own pages. */
function firstName_(name) {
  var n = name.indexOf(',') >= 0 ? name.split(',')[1].trim() || name.split(',')[0] : name;
  return n.split(/\s+/)[0] === 'Test' ? n : n.split(/\s+/)[0];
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

function students_(cfg) {
  var exam = (cfg || config_()).exam;
  return readTab_('Students').filter(function (s) { return low_(s['Student email']) && !/^(n|no|false|0|left)$/.test(low_(s.Active)); }).map(function (s) {
    var name = String(s.Name).trim();
    return { email: low_(s['Student email']), name: name, cls: String(s.Class).trim(),
      route: /double|combined|4sd0/i.test(String(s.Course)) ? '4SD0' : '4PH1',
      exam: s['Exam date'] ? ms_(s['Exam date']) || null : exam };
  });
}

/** Every mark in ExamMarks that can be used: {email, id, name, t, part, got, of, stars}. A blank beside a question is 0 for a student with any other mark on that exam; all blank means they were away. */
function examMarks_() {
  var starsOf = {}, exams = {}, parts = {}, out = [], sat = {};
  COSMOS_STARS.forEach(function (s) { s.pts.forEach(function (p) { (starsOf[p] = starsOf[p] || []).push(s.id); }); });
  readTab_('Exams').forEach(function (e) { exams[String(e['Exam ID'])] = e; });
  readTab_('ExamQuestions').forEach(function (q) { parts[q['Exam ID'] + '|' + q['Question part']] = q; });
  readTab_('ExamMarks').forEach(function (m) {
    var q = parts[m['Exam ID'] + '|' + m['Question part']], ex = exams[String(m['Exam ID'])], max = q ? Number(q['Max mark']) : 0, blank = m.Mark == null || String(m.Mark).trim() === '';
    if (!blank && isNaN(m.Mark) || !ex || !(ms_(ex.Date) > 0) || !(max > 0)) return;     // absent, no such exam, or no date
    if (!blank) sat[low_(m['Student email']) + '|' + m['Exam ID']] = 1;
    var stars = {};
    list_(q['Hub IDs']).forEach(function (p) { (starsOf[p] || []).forEach(function (s) { stars[s] = 1; }); });
    out.push({ email: low_(m['Student email']), id: String(m['Exam ID']), name: String(ex['Exam name']), t: ms_(ex.Date), part: String(m['Question part']), got: Number(m.Mark) || 0, of: max, stars: Object.keys(stars) });
  });
  return out.filter(function (m) { return sat[m.email + '|' + m.id]; });
}

/** Teacher-marked exams: email -> results per star. A part tagged to several stars counts for each, so total is the exam's own: [marks, out of]. withParts: which question each mark is for, for the teacher view. */
function examResults_(withParts, marks) {
  var sum = {}, whole = {}, out = {};
  (marks || examMarks_()).forEach(function (m) {
    var w = whole[m.email + '|' + m.id] = whole[m.email + '|' + m.id] || [0, 0]; w[0] += m.got; w[1] += m.of;
    m.stars.forEach(function (s) {
      var k = m.email + '|' + m.id + '|' + s, r = sum[k];
      if (!r) { r = sum[k] = { id: 'exam-' + m.id + '-' + s, t: m.t, star: s, kind: 'Teacher exam', name: m.name, exam: m.id, got: 0, of: 0, auto: true, total: w }; if (withParts) r.parts = []; (out[m.email] = out[m.email] || []).push(r); }
      r.got += m.got; r.of += m.of; if (withParts) r.parts.push([m.part, m.got, m.of]);
    });
  });
  return out;
}

function empty_() { return { ratings: {}, rated: {}, results: [], skills: [], core: [], profile: {}, set: {}, targets: [], tests: {}, learned: [], lost: {}, off: {}, flags: {}, added: {}, last: 0, end: '' }; }

/** The star an old id belongs to now: S54 became part of S52. */
function starNow_(id) { return COSMOS_JOINED[id] || id; }

/** A core skill star, K1 to K15. The same rules as a topic star, but kept in a list of its own. */
function isCore_(id) { return /^K[0-9]+$/.test(id); }

/** The star an event is about, if there is one and it's on the student's course. */
function starFor_(id, student) { id = starNow_(String(id)); return COSMOS_STARS.concat(COSMOS_CORE).filter(function (s) { return s.id === id && (!s.route || s.route === student.route); })[0]; }

/** Add one log row to what is known about its student. Rows can arrive late from another laptop, so the newest "Done at" wins, not the last row. */
function apply_(u, r) {
  var t = ms_(r[3]), what = String(r[4]), extra = {};
  if (r[12]) try { extra = JSON.parse(r[12]); } catch (e) { extra = {}; }
  if (t > u.last && what !== 'Test date' && what !== 'Lost marks' && what !== 'Not counted' && what !== 'Come back to' && what !== 'Added exam') u.last = t;     // noting a test, a reason or a flag isn't work
  if (what === 'Rating') {
    list_(r[6]).forEach(function (p) {
      if (u.rated[p] > t) return;
      u.rated[p] = t;
      if (Number(r[11]) > 0) u.ratings[p] = Number(r[11]); else delete u.ratings[p];
    });
  } else if (what === 'Profile') {
    Object.keys(extra).forEach(function (k) {
      if (u.set[k] > t) return;
      if (k === 'target' && extra.target !== u.profile.target) u.targets.push({ t: t, from: u.profile.target || null, to: extra.target });
      u.set[k] = t; u.profile[k] = extra[k];
    });
  } else if (what === 'Test date') {
    var was = u.tests[extra.test];
    if (!was || !(was.t > t)) u.tests[extra.test] = { t: t, topic: extra.topic, date: extra.date, gone: extra.gone === true };
  } else if (what === 'Added exam') {
    u.added = u.added || {};      // a copy made before this could be kept has none
    var a0 = u.added[extra.exam];
    if (!a0 || !(a0.at > t)) u.added[extra.exam] = { at: t, name: extra.name, paper: extra.paper, topic: extra.topic, day: extra.day, got: Number(r[8]), of: Number(r[9]), by: extra.by, full: extra.full === true, gone: extra.gone === true };
  } else if (what === 'Lesson') {
    u.learned.push({ id: String(r[1]), t: t, star: starNow_(String(r[5])) });
  } else if (what === 'Lost marks') {
    (extra.lost || []).forEach(function (a) { var said = u.lost[a[0]]; if (!said || !(said.t > t)) u.lost[a[0]] = { t: t, star: starNow_(a[1]), why: a[2], by: a[3], fix: a[4] || '' }; });
  } else if (what === 'Come back to') {
    (extra.flags || []).forEach(function (a) { var had = u.flags[a[0]]; if (!had || !(had.at > t)) u.flags[a[0]] = { at: t, star: starNow_(a[1]), by: a[2], t: a[3], got: a[4], of: a[5], done: a[6] || null }; });
  } else if (what === 'Not counted') {
    if (!u.off[extra.sit] || !(u.off[extra.sit].t > t)) u.off[extra.sit] = { t: t, off: extra.off === true };
  } else if (SKILL_KINDS.indexOf(what) >= 0) {
    var sk = { id: String(r[1]), t: t, star: String(r[6]), kind: what, part: String(r[7]), got: Number(r[8]), of: Number(r[9]), auto: true };
    if (extra.pass !== undefined) sk.pass = extra.pass;
    u.skills.push(sk);
  } else {
    var res = { id: String(r[1]), t: t, star: starNow_(String(r[5])), kind: what, got: Number(r[8]), of: Number(r[9]), auto: r[10] === 'site' };
    if (r[7]) res.part = String(r[7]);
    if (extra.miss) res.miss = extra.miss;
    if (extra.stop) res.stop = true;
    // answers stay in the Sheet: no page needs them, so they never slow an opening or reach the teacher view
    if (extra.asked) res.asked = extra.asked.map(function (a) { return a.slice(0, 2); });
    if (extra.parts) res.parts = extra.parts.map(function (a) { return a.slice(0, 3); });
    (isCore_(res.star) ? u.core : u.results).push(res);
  }
}

/** Was this result set aside by the student as a paper they hadn't finished (John, 25 Dec)? Only a paper the website flagged can be: " few", under half the marks answered, or " early", handed in before time with blanks. Its rows stay in the log. */
function aside_(u, r) {
  var sit = /^(pp-[a-z0-9]+)-/.exec(r.id);
  return !!sit && r.kind === 'Topic review' && / (few|early)$/.test(r.part || '') && !!u.off[sit[1]] && u.off[sit[1]].off;
}

/** The log, turned into email -> what is known about that student. With `only`, just that student's rows; with `upTo`, no further than that row. */
function readLog_(only, upTo) {
  var sh = ss_().getSheetByName(LOG), out = {};
  var last = upTo || (sh ? sh.getLastRow() : 0);
  if (!sh || last < 2) return out;
  var seen = Object.create(null);
  sh.getRange(2, 1, last - 1, LOG_HEAD.length).getValues().forEach(function (r) {
    var email = low_(r[2]), k = email + ' ' + r[1];
    if (!email || (only && email !== only)) return;
    var u = out[email] = out[email] || empty_();
    u.end = String(r[1]);
    if (seen[k]) return;
    seen[k] = 1;
    apply_(u, r);
  });
  return out;
}

/* ------------------------------------------------------------------ who is asking */

function teacher_(email, cfg) { return email === low_(Session.getEffectiveUser().getEmail()) || cfg.teachers.indexOf(email) >= 0; }

/** Is the person asking a teacher? The Sheet's owner always is; for anyone else the Config tab is read each time, never a copy. */
function isTeacher_() { var e = low_(Session.getActiveUser().getEmail()); return !!e && (e === low_(Session.getEffectiveUser().getEmail()) || teacher_(e, config_())); }

/** A teacher may look at a real student's pages but never save as them. Made-up students can be tried out in full. */
function readOnly_(s) { return s.email.slice(-TEST_DOMAIN.length) !== TEST_DOMAIN; }

/** viewAs: the student a teacher wants to open, by their code (key_) or their address. */
function who_(viewAs) {
  var email = low_(Session.getActiveUser().getEmail());
  if (!email) throw new Error('Please sign in with your school Google account.');
  var cfg = config_(), teacher = teacher_(email, cfg);
  if (viewAs && !teacher) throw new Error('Only teachers can open another student.');
  var want = viewAs ? String(viewAs) : teacher ? null : email, student = null;
  if (want) {
    student = students_(cfg).filter(want.indexOf('@') < 0 ? function (s) { return key_(s.email) === want; } : function (s) { return s.email === low_(want); })[0];
    if (!student) throw new Error(teacher ? 'That student is not in the Students tab.' : 'You are not on the Cosmos list yet. Ask your teacher to add ' + email + '.');
  }
  return { cfg: cfg, email: email, teacher: teacher, student: student,
    readOnly: !!(teacher && student && readOnly_(student)) };
}

/* ------------------------------------------------------------------ student */

/* Reading the Sheet takes seconds; Google's cache takes a fraction of one. So two copies per student are kept there, up to 6 hours:
     work:<email>   what the log says about them, with the number of log rows it covers. api_save adds each new row to it.
     me:<email>     who they are, the settings and their teacher-marked exams (marks: question by question, for the teacher view), trusted for ME_TIME only.
     last:<email>   the last row saved for them, noted BEFORE the row is written. A copy of the work that doesn't end with it missed something and isn't used.
   For teachers, so that their pages don't wait for the Sheet either:
     classes        every class as last worked out. The page shows it at once, then asks for it to be worked out again (api_classes).
     codes          each student's code -> their address.
   The Sheet is always the truth: a missing or doubtful copy means reading it again. keepReady() makes everyone's copies, run by a timer. */
var FORMAT = '6:';      // put a new number here whenever apply_, empty_ or me_ changes: the hourly timer and the live version can be running different code
var CACHE_TIME = 21600, ME_TIME = 2 * 3600000, CHUNK = 30000;     // characters; Google counts bytes, up to 100 KB each

function cacheGet_(name) { return cacheGetAll_([name])[name] || null; }

/** Several copies at once: Google answers one long question much faster than many short ones. A missing or damaged copy is left out. plain: one more entry, a bit of text, put in into.v. */
function cacheGetAll_(names, plain, into) {
  var out = {};
  try {
    var c = CacheService.getScriptCache(), first = c.getAll(plain ? names.concat(plain) : names), keys = [], got;
    if (plain) into.v = first[plain];
    names.forEach(function (n) { var h = String(first[n] || '').split(' '); if (h[0][0] !== '{') for (var i = 0; i < Number(h[1]); i++) keys.push(n + ':' + i); });
    got = keys.length ? c.getAll(keys) : {};
    names.forEach(function (n) {
      var f = String(first[n] || ''), h = f.split(' '), s = '';
      try {
        if (f[0] === '{') { out[n] = JSON.parse(f); return; }
        if (!Number(h[1])) return;
        for (var i = 0; i < Number(h[1]); i++) {
          var part = got[n + ':' + i];
          if (part == null || part.indexOf(h[0] + ' ') !== 0) return;      // dropped, or from another copy written at the same moment
          s += part.slice(h[0].length + 1);
        }
        out[n] = JSON.parse(s);
      } catch (x) { delete out[n]; }
    });
  } catch (e) { Logger.log('Cache not read: ' + e); }
  return out;
}

/** The cache entries that hold one copy: one if it fits, or pieces and a list of them (Google keeps about 1,000 entries, so not more than needed). */
function pieces_(name, value, into) {
  var s = JSON.stringify(value), n = Math.ceil(s.length / CHUNK), id = Utilities.getUuid();
  if (n > 20) return into;
  if (n === 1) { into[name] = s; return into; }
  for (var i = 0; i < n; i++) into[name + ':' + i] = id + ' ' + s.slice(i * CHUNK, (i + 1) * CHUNK);
  into[name] = id + ' ' + n;
  return into;
}

function cachePut_(name, value) {
  try { CacheService.getScriptCache().putAll(pieces_(name, value, {}), CACHE_TIME); } catch (e) { Logger.log('No copy kept: ' + e); }      // slower next time, nothing lost
}

function me_(s, cfg, exams, marks) { return { at: Date.now(), site: cfg.site, student: s, exams: exams || [], marks: marks || [] }; }

/** The copy of who this is, or null if it is missing or too old. Never for teachers: what they may see is always checked in the Sheet. */
function meCopy_(email) {
  var me = email && email !== low_(Session.getEffectiveUser().getEmail()) ? cacheGet_(FORMAT + 'me:' + email) : null;
  return me && Date.now() - me.at < ME_TIME ? me : null;
}

/** The copy of a student's work, or null if there isn't one with everything in it. */
function workCopy_(email) { return whole_(cacheGet_(FORMAT + 'work:' + email)); }
function whole_(kept) {
  var like = empty_();
  return kept && kept.u && Object.keys(like).every(function (k) { return typeof kept.u[k] === typeof like[k]; }) ? kept : null;
}

/** Everything a student's page needs, from the copies alone, or null. Reads no part of the Sheet. */
function ready_(email) {
  if (!email || email === low_(Session.getEffectiveUser().getEmail())) return null;
  var c = copiesOf_(email, ['kept']);
  return c ? start_(c.me.student, c.u, c.me.exams, c.me.site, false, c.kept) : null;
}

/** One student's copies in one question to the cache: who they are, their work, and each of `more`. Null if any is missing, too old or may have missed a row. */
function copiesOf_(email, more) {
  var name = function (n) { return FORMAT + n + ':' + email; }, last = {}, got = cacheGetAll_(['me', 'work'].concat(more).map(name), name('last'), last), me = got[name('me')], kept = whole_(got[name('work')]);
  if (!me || !kept || Date.now() - me.at >= ME_TIME || last.v && last.v !== kept.u.end) return null;
  var out = { me: me, u: kept.u };
  return more.every(function (n) { return out[n] = got[name(n)]; }) ? out : null;
}

/** The copies of the student with this code, for a teacher. The caller has checked who is asking. */
function copiesByCode_(code, more) {
  var codes = cacheGet_(FORMAT + 'codes'), email = codes && Object.prototype.hasOwnProperty.call(codes, code) ? codes[code] : '';
  return email ? copiesOf_(email, more) : null;
}

/** ready_, for a teacher opening a student's website. */
function readyFor_(code) {
  var c = copiesByCode_(code, ['kept']); if (!c) return null;
  var out = start_(c.me.student, c.u, c.me.exams, c.me.site, readOnly_(c.me.student), c.kept); out.teacher = true;
  return out;
}

/** Put copies in the cache, leaving out any student with rows after the ones the copies cover. The lock keeps a save from landing in between. */
function putCopies_(byEmail, rows, wait) {
  var lock = LockService.getScriptLock(), all = {}, moved = Object.create(null);
  if (!lock.tryLock(wait)) return;      // busy: no copies this time
  try {
    var sh = ss_().getSheetByName(LOG), last = sh ? sh.getLastRow() : 1;
    if (last < rows) return;
    if (last > rows) sh.getRange(rows + 1, 3, last - rows, 1).getValues().forEach(function (r) { moved[low_(r[0])] = 1; });
    Object.keys(byEmail).forEach(function (e) { if (!moved[e]) byEmail[e].forEach(function (x) { pieces_(x[0], x[1], all); }); });
    if (Object.keys(all).length) CacheService.getScriptCache().putAll(all, CACHE_TIME);
  } catch (x) { Logger.log('No copies kept: ' + x); } finally { lock.releaseLock(); }
}

/** A timer runs this each hour, so the first student of the day doesn't wait for the Sheet either. */
function keepReady() {
  var who = low_(Session.getActiveUser().getEmail());
  if (who && who !== low_(Session.getEffectiveUser().getEmail())) return;      // a timer has no signed-in person, or the owner; a student always has their own address
  copies_();
}

function copies_() {
  var cfg = config_(), marks = examMarks_(), exams = examResults_(false, marks), by = marksOf_(marks), codes = {}, plans = null, sh = ss_().getSheetByName(LOG), rows = sh ? sh.getLastRow() : 1;
  var end = rows > 1 ? String(sh.getRange(rows, 2, 1, 1).getValues()[0][0]) : '', log = readLog_(null, rows), some = {}, n = 0;
  try { plans = keptAll_(); } catch (x) { Logger.log('Planners not read: ' + x); }
  students_(cfg).forEach(function (s) {
    if (cfg.teachers.indexOf(s.email) >= 0) return;
    codes[key_(s.email)] = s.email;
    some[s.email] = [[FORMAT + 'me:' + s.email, me_(s, cfg, exams[s.email], by[s.email])], [FORMAT + 'work:' + s.email, { rows: rows, end: end, u: log[s.email] || empty_() }]];
    if (plans && !cacheGet_(FORMAT + 'kept:' + s.email)) some[s.email].push([FORMAT + 'kept:' + s.email, plans[s.email] || { t: 0, s: '' }]);     // one already there is as new as the Sheet or newer
    if (++n % 20 === 0) { putCopies_(some, rows, 20000); some = {}; }
  });
  putCopies_(some, rows, 20000);
  cachePut_(FORMAT + 'codes', codes);
  try { classes_(cfg, { log: log, marks: marks }); } catch (x) { Logger.log('Classes not worked out: ' + x); }
  Logger.log('Ready: ' + n + ' students.');
}

function studentLog_(email) {
  var sh = ss_().getSheetByName(LOG), last = sh ? sh.getLastRow() : 1, kept = workCopy_(email), u, had = Object.create(null);
  // rows deleted or moved by hand: the last row the copy covers is no longer the same one, so read it all again
  if (kept && (kept.rows > last || kept.rows > 1 && String(sh.getRange(kept.rows, 2, 1, 1).getValues()[0][0]) !== kept.end)) kept = null;
  if (kept && kept.rows === last) return kept.u;
  if (kept) try {
    u = kept.u;
    u.results.concat(u.skills, u.core, u.learned).forEach(function (r) { had[r.id] = 1; });
    sh.getRange(kept.rows + 1, 1, last - kept.rows, LOG_HEAD.length).getValues().forEach(function (r) {
      if (low_(r[2]) !== email) return;
      u.end = String(r[1]);
      if (had[r[1]]) return;
      had[r[1]] = 1;
      apply_(u, r);
    });
  } catch (x) { kept = null; }      // a copy that can't be used is no copy
  if (!kept) u = readLog_(email, last)[email] || empty_();
  var one = {};
  one[email] = [[FORMAT + 'work:' + email, { rows: last, end: last > 1 ? String(sh.getRange(last, 2, 1, 1).getValues()[0][0]) : '', u: u }]];
  putCopies_(one, last, 300);
  return u;
}

/** Run this after changing CosmosLog or taking a student off the list, or the old copies last until the next hourly run. A student whose row was deleted keeps theirs for up to 2 hours: mark them inactive first. */
function forgetCopies() {
  ownerOnly_();
  var gone = [FORMAT + 'classes', FORMAT + 'codes'];
  readTab_('Students').forEach(function (s) { var e = low_(s['Student email']); gone.push(FORMAT + 'work:' + e, FORMAT + 'me:' + e, FORMAT + 'last:' + e, FORMAT + 'kept:' + e); });      // those who left too
  CacheService.getScriptCache().removeAll(gone);
  Logger.log('Done. Everyone gets the Sheet\'s rows when they next open Cosmos.');
}

/** A code for each student that nobody can work out from their address: it keeps one student's saved work apart from another's. */
function key_(email) {
  return Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature(email, secret_())).slice(0, 24);
}
var SECRET = '';      // read once each time Google runs the script: a class needs a code for everyone
function secret_() {
  if (SECRET) return SECRET;
  var p = PropertiesService.getScriptProperties(), s = p.getProperty('student key secret');
  if (!s) {
    var lock = LockService.getScriptLock();
    lock.waitLock(25000);
    try { s = p.getProperty('student key secret'); if (!s) { s = Utilities.getUuid() + Utilities.getUuid(); p.setProperty('student key secret', s); } } finally { lock.releaseLock(); }
  }
  return SECRET = s;
}

/** This web app's own link, for the button that opens it again. */
function link_() { try { return ScriptApp.getService().getUrl() || ''; } catch (e) { return ''; } }

/** Everything the page needs when it opens. */
function api_start(viewAs) {
  if (viewAs && isTeacher_()) { var quick = readyFor_(String(viewAs)); if (quick) return quick; }
  var have = viewAs ? null : ready_(low_(Session.getActiveUser().getEmail()));
  if (have) return have;
  var w = who_(viewAs);
  if (!w.student) return { teacher: true, url: link_() };
  var u = studentLog_(w.student.email), marks = examMarks_().filter(function (m) { return m.email === w.student.email; }), exams = examResults_(false, marks)[w.student.email] || [], out = start_(w.student, u, exams, w.cfg.site, w.readOnly, kept_(w.student.email));
  if (w.teacher) out.teacher = true;
  else cachePut_(FORMAT + 'me:' + w.student.email, me_(w.student, w.cfg, exams, marks));
  return out;
}

function start_(s, u, exams, site, readOnly, plan) {
  var out = { teacher: false, site: site, now: Date.now(), url: link_() };
  out.student = {
    key: key_(s.email),
    name: firstName_(s.name),
    added: true,      // tells the website that this script can keep exam results the student adds
    answers: true,      // tells the website that this script can keep written answers
    use: true,      // tells the website that this script can keep how much they work
    long: true,      // tells the website that this script can keep long-answer practice
    box: 2,      // tells the website that this script can keep a difficulty and a spot from the Feedback box
    cls: s.cls, route: s.route, exam: s.exam, readOnly: readOnly,
    target: u.profile.target || null, extra: !!u.profile.extra, extraPct: u.profile.extraPct || 25, story: u.profile.story !== false,
    examYear: u.profile.examYear || null      // the summer they sit their exams (John, 26 Dec). The website leaves out an exam date from another year
  };
  out.ratings = u.ratings;
  out.rated = u.rated;      // when: a laptop with older unsent work must not show it over newer work
  out.set = u.set;
  out.results = u.results.filter(function (r) { return !aside_(u, r); });
  out.aside = u.results.filter(function (r) { return aside_(u, r); });      // shown as not counted, and can be put back
  out.off = u.off;     // {sitting: {t, off}}. Its being here also tells the website this script can set a paper aside
  out.skills = u.skills || [];
  out.core = u.core;
  out.learned = u.learned;
  out.flags = Object.keys(u.flags).map(function (k) { var x = u.flags[k]; return { part: k, star: x.star, by: x.by, t: x.t, got: x.got, of: x.of, done: x.done, at: x.at }; });     // its being here also tells the website this script can keep them
  out.lost = Object.keys(u.lost).map(function (k) { var x = u.lost[k]; return { part: k, star: x.star, why: x.why, by: x.by, fix: x.fix, t: x.t }; });
  out.tests = Object.keys(u.tests).map(function (k) { var x = u.tests[k]; return { id: k, topic: x.topic, date: x.date, t: x.t, gone: x.gone }; });     // past ones too
  out.added = added_(u, true);
  out.exams = exams;
  out.kept = plan;     // {t, s}: when, and the website's own text. Its being here also tells the website this script can keep one
  return out;
}

/**
 * Save a batch of events from the website. Safe to send twice: an event already in the log is skipped.
 * Returns the ids now safely in the Sheet, so the website can stop holding them.
 */
function api_save(events, viewAs, key) {
  var email = low_(Session.getActiveUser().getEmail()), me = viewAs ? null : meCopy_(email);
  var w = me ? { student: me.student, readOnly: false } : who_(viewAs);
  if (!w.student) throw new Error('Open a student first.');
  if (key !== key_(w.student.email)) throw new Error('A different person is signed in to Google now. Reload the page.');
  return save_(events, w);
}

function save_(events, w) {
  if (w.readOnly) throw new Error('You are looking at a real student, so nothing is saved.');
  if (!Array.isArray(events) || events.length > MAX_EVENTS) throw new Error('Too much to save at once.');
  var now = Date.now(), rows = [], refused = [], notes = [], plans = [], wrote = [], used = [], acts = [];
  events.forEach(function (e) {
    if (e && e.type === 'feedback') { notes.push(e); return; }
    if (e && e.type === 'answers') { wrote.push(e); return; }
    if (e && e.type === 'kept') { plans.push(e); return; }
    if (e && e.type === 'use') { used.push(e); return; }
    if (e && e.type === 'did') { acts.push(e); return; }
    var row = row_(e, w.student, now);
    if (row) rows.push(row); else refused.push(String(e && e.id));
  });
  if (rows.length) together_(rows);
  var saved = rows.map(function (r) { return r[1]; });
  if (wrote.length) { var a = saveAnswers_(wrote, w.student.email, now); saved = saved.concat(a.saved); refused = refused.concat(a.refused); }
  if (plans.length) { var k = saveKept_(plans, w.student.email, now); saved = saved.concat(k.saved); refused = refused.concat(k.refused); }
  if (acts.length) { var d = saveDid_(acts, w.student.email, now); saved = saved.concat(d.saved); refused = refused.concat(d.refused); }
  if (used.length) { var u = saveUse_(used, w.student.email, now); saved = saved.concat(u.saved); refused = refused.concat(u.refused); }
  if (notes.length) { var f = saveFeedback_(notes, w.student.email, now); saved = saved.concat(f.saved); refused = refused.concat(f.refused); }
  return { saved: saved, refused: refused };
}

/* ---- written exam answers: added to a tab of their own, so that opening the website never reads them ---- */

/** A fault here never holds up the student's results, which are saved first. A row sent twice does no harm: reading takes the newest. */
function saveAnswers_(events, email, now) {
  var rows = [], ids = [], refused = [];
  events.forEach(function (e) {
    var t = Math.min(Number(e.t), now), sit = String(e.sit || ''), say = {}, parts = [];
    (Array.isArray(e.list) ? e.list : []).slice(0, ANSWERS_MOST).forEach(function (x) {
      if (!Array.isArray(x) || !/^[A-Za-z0-9][A-Za-z0-9 ._()-]{0,60}$/.test(String(x[0])) || typeof x[1] !== 'string') return;
      var text = x[1].replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, ' ').trim().slice(0, ANSWER_MOST);
      if (text && !say.hasOwnProperty(x[0])) { say[x[0]] = text; parts.push(x[0]); }
    });
    var s = JSON.stringify(say);
    if (!/^[A-Za-z0-9][A-Za-z0-9-]{7,39}$/.test(String(e.id)) || !(t > 0) || !/^(pp-[a-z0-9]{6,12})?$/.test(sit) || !parts.length || s.length > KEPT_CELL) { refused.push(String(e.id)); return; }
    rows.push([String(e.id), email, new Date(t), sit, parts.join('|'), s]); ids.push(String(e.id));
  });
  if (!rows.length) return { saved: [], refused: refused };
  try {
    var lock = LockService.getScriptLock(); lock.waitLock(25000);
    try {
      var sh = ss_().getSheetByName(ANSWERS), all = ANSWERS_HEAD.length;
      if (!sh) { sh = ss_().insertSheet(ANSWERS); sh.getRange(1, 1, 1, all).setValues([ANSWERS_HEAD]); sh.setFrozenRows(1); }
      var last = sh.getLastRow(), max = sh.getMaxRows(); if (last + rows.length > max) sh.insertRowsAfter(max, last + rows.length - max + 200);
      sh.getRange(last + 1, 1, rows.length, all).setValues(rows); SpreadsheetApp.flush();
    } finally { lock.releaseLock(); }
  } catch (x) { Logger.log('Answers not saved: ' + x); return { saved: [], refused: refused.concat(ids) }; }
  return { saved: ids, refused: refused };
}

/** The signed-in student's own last answer to each of these exam parts, from before a time: [{part, t, sit, text}]. A teacher looking at a real student gets none. */
function api_answers(parts, before, viewAs, key) {
  var email = low_(Session.getActiveUser().getEmail()), me = viewAs ? null : meCopy_(email), w = me ? { student: me.student, readOnly: false } : who_(viewAs);
  if (!w.student || w.readOnly) return [];
  if (key !== key_(w.student.email)) throw new Error('A different person is signed in to Google now. Reload the page.');
  var sh = ss_().getSheetByName(ANSWERS), last = sh ? sh.getLastRow() : 1, best = Object.create(null), text = {};
  parts = (Array.isArray(parts) ? parts : []).slice(0, 80).map(String).filter(function (p, i, l) { return l.indexOf(p) === i; });
  if (last < 2 || !parts.length) return [];
  sh.getRange(2, 2, last - 1, 4).getValues().forEach(function (r, i) {      // everything but the answers themselves
    if (low_(r[0]) !== w.student.email) return; var t = ms_(r[1]); if (!(t < Number(before))) return;
    String(r[3]).split('|').forEach(function (p) { if (parts.indexOf(p) >= 0 && !(best[p] && best[p].t > t)) best[p] = { part: p, t: t, sit: String(r[2]), row: i + 2 }; });
  });
  return parts.filter(function (p) { return best[p]; }).map(function (p) {
    var b = best[p]; if (!text[b.row]) try { text[b.row] = JSON.parse(String(sh.getRange(b.row, 6, 1, 1).getValues()[0][0])) || {}; } catch (x) { text[b.row] = {}; }
    return { part: p, t: b.t, sit: b.sit, text: String(text[b.row][p] || '') };
  }).filter(function (x) { return x.text; });
}

/* ---- the planner and half-finished quizzes: one row a student, the newest written over the last ---- */

function keptAll_() {
  var out = Object.create(null), sh = ss_().getSheetByName(KEPT), last = sh ? sh.getLastRow() : 1;
  if (last > 1 && sh.getLastColumn() >= 3) sh.getRange(2, 1, last - 1, 3).getValues().forEach(function (r) { if (r[0]) out[low_(r[0])] = { t: ms_(r[1]) || 0, s: String(r[2]) }; });
  return out;
}

function kept_(email) {
  var name = FORMAT + 'kept:' + email, have = cacheGet_(name);
  if (!have) try { have = keptAll_()[email] || { t: 0, s: '' }; cachePut_(name, have); } catch (x) { Logger.log('Planner not read: ' + x); have = { t: 0, s: '' }; }      // the student's page still opens
  return have;
}

/** What one student has kept, as {v: the things, t: when each was last changed}. Anything else in the cell counts as nothing kept. */
function keptParts_(s) {
  try { var o = JSON.parse(s); if (o && plain_(o.v) && plain_(o.t)) return o; } catch (e) {}
  return { v: {}, t: {} };
}
function plain_(o) { return !!o && typeof o === 'object' && !Array.isArray(o); }

/** The website's text, checked: an object, not too long, no text over 80 characters and nothing that could be part of a page. Null if it isn't. */
function keptText_(s) {
  if (typeof s !== 'string' || s.length > KEPT_MOST) return null;
  try { var o = JSON.parse(s, function (k, v) { return typeof v === 'string' ? v.replace(/[<>\u0000-\u001f\u007f]/g, '').slice(0, 80) : v; }); return plain_(o) ? o : null; } catch (e) { return null; }
}

/** Each save holds only the things that changed, such as the planner or a paused quiz (null = gone), so two laptops changing different ones keep both; for the same one, the
    newest wins. A fault here never holds up the student's results, which are saved first. Each student has their own row, so only a new one needs the lock. */
function saveKept_(plans, email, now) {
  var saved = [], refused = [], changes = [];
  plans.forEach(function (e) { var o = keptText_(e.keep), t = Math.min(Number(e.t), now); if (o && t > 0) { changes.push([o, t]); saved.push(String(e.id)); } else refused.push(String(e.id)); });
  if (!changes.length) return { saved: saved, refused: refused };
  try {
    var find = function (sh) { var n = sh ? sh.getLastRow() : 1, l = n > 1 ? sh.getRange(2, 1, n - 1, 1).getValues() : []; for (var i = 0; i < l.length; i++) if (low_(l[i][0]) === email) return i + 2; return 0; };
    var put = function (sh, at, old) {
      var o = keptParts_(old), last = 0;
      changes.forEach(function (c) { Object.keys(c[0]).slice(0, 40).forEach(function (k) { if (!/^[a-zA-Z]{1,20}$/.test(k) || o.t[k] > c[1]) return; o.t[k] = c[1]; if (c[0][k] === null) delete o.v[k]; else o.v[k] = c[0][k]; }); });
      Object.keys(o.t).forEach(function (k) { last = Math.max(last, Number(o.t[k]) || 0); });
      var s = JSON.stringify(o); if (s.length > KEPT_CELL) throw new Error('too long for one cell');
      sh.getRange(at, 1, 1, 3).setValues([[email, new Date(last), s]]);
      return { t: last, s: s };
    };
    var sheet = ss_().getSheetByName(KEPT), at = find(sheet), kept;
    if (at) kept = put(sheet, at, String(sheet.getRange(at, 3, 1, 1).getValues()[0][0]));
    else {
      var lock = LockService.getScriptLock(); lock.waitLock(25000);
      try {
        sheet = ss_().getSheetByName(KEPT);
        if (!sheet) { sheet = ss_().insertSheet(KEPT); sheet.getRange(1, 1, 1, 3).setValues([KEPT_HEAD]); sheet.setFrozenRows(1); }
        at = find(sheet); var old = at ? String(sheet.getRange(at, 3, 1, 1).getValues()[0][0]) : ''; at = at || sheet.getLastRow() + 1;
        var max = sheet.getMaxRows(); if (at > max) sheet.insertRowsAfter(max, 200);
        kept = put(sheet, at, old); SpreadsheetApp.flush();
      } finally { lock.releaseLock(); }
    }
    cachePut_(FORMAT + 'kept:' + email, kept);
  } catch (x) { Logger.log('Planner not saved: ' + x); return { saved: [], refused: refused.concat(saved) }; }
  return { saved: saved, refused: refused };
}

/** Activities with no row in CosmosLog, a dated row each. One sent twice is written once. */
function saveDid_(events, email, now) {
  var rows = [], refused = [], say = function (s, re) { s = String(s == null ? '' : s); return s === '' || re.test(s) ? s : null; };
  events.forEach(function (e) {
    var t = Math.min(Number(e.t), now), topic = Number(e.topic) || 0, star = say(e.star, /^[SK]\d{1,2}$/), what = say(e.what, /^[A-Z][A-Za-z ]{2,30}$/), from = say(e.from, /^[A-Z][A-Za-z ]{2,20}$/), item = say(e.item, /^[A-Za-z0-9][A-Za-z0-9 ._()-]{0,60}$/), scored = e.of != null, got = Number(e.got), of = Number(e.of);
    if (!/^[A-Za-z0-9][A-Za-z0-9-]{7,39}$/.test(String(e.id)) || !(t > 0) || !what || star === null || !DID_TOPICS.hasOwnProperty(topic) || ['finished', 'opened', 'started'].indexOf(e.how) < 0 || scored && !(of > 0 && of <= 500 && got >= 0 && got <= of)) { refused.push(String(e.id)); return; }
    rows.push([String(e.id), email, new Date(t), what, e.how, DID_TOPICS[topic], star, typed_(item || '', 61), scored ? got : '', scored ? of : '', from || '']);
  });
  var ids = rows.map(function (r) { return r[0]; });
  if (!rows.length) return { saved: [], refused: refused };
  try {
    var lock = LockService.getScriptLock(); lock.waitLock(25000);
    try {
      var sh = ss_().getSheetByName(DID), all = DID_HEAD.length, had = {};
      if (!sh) { sh = ss_().insertSheet(DID); sh.getRange(1, 1, 1, all).setValues([DID_HEAD]); sh.setFrozenRows(1); }
      var last = sh.getLastRow(), n = Math.min(LOOK_BACK, last - 1); if (n > 0) sh.getRange(last - n + 1, 1, n, 1).getValues().forEach(function (r) { had[r[0]] = 1; });
      rows = rows.filter(function (r) { return !had[r[0]] && (had[r[0]] = 1); });
      if (rows.length) {
        var max = sh.getMaxRows(); if (last + rows.length > max) sh.insertRowsAfter(max, last + rows.length - max + 500);
        sh.getRange(last + 1, 8, rows.length, 1).setNumberFormat('@'); sh.getRange(last + 1, 1, rows.length, all).setValues(rows); SpreadsheetApp.flush();
      }
    } finally { lock.releaseLock(); }
  } catch (x) { Logger.log('Activities not saved: ' + x); return { saved: [], refused: refused.concat(ids) }; }
  return { saved: ids, refused: refused };
}

/** How much a student worked: the day's totals, one row a student a day. Each visit sends its own totals so far, and the largest is kept, so sending one twice, or late, does no harm.
    A teacher looking at a real student never gets this far (save_). A fault here never holds up the student's results, which are saved first. */
function saveUse_(events, email, now) {
  var saved = [], refused = [], days = {};
  events.forEach(function (e) {
    var v = e.v || {}, at = Date.parse(String(e.day) + 'T00:00:00Z'), ok = /^\d{4}-\d\d-\d\d$/.test(String(e.day)) && at < now + 2 * 86400000 && at > now - 60 * 86400000 && /^[\w-]{4,40}$/.test(String(e.sit));
    var n = USE_KEYS.map(function (k) { return Math.round(Number(v[k])); }); if (!ok || n.some(function (x) { return !(x >= 0 && x <= 86400); })) { refused.push(String(e.id)); return; }
    var d = days[e.day] = days[e.day] || {}; d[e.sit] = most_(d[e.sit], n); saved.push(String(e.id));
  });
  if (!saved.length) return { saved: saved, refused: refused };
  try {
    var today = new Date(now + 8 * 3600000).toISOString().slice(0, 10), all = USE_HEAD.length;
    // newest first: today's row is near the end, so only an older day looks further back
    var find = function (sh, day) { var n = sh ? sh.getLastRow() : 1, from = day === today ? Math.max(2, n - 999) : 2, l = n > 1 ? sh.getRange(from, 1, n - from + 1, 2).getValues() : []; for (var i = l.length - 1; i >= 0; i--) if (String(l[i][1]) === day && low_(l[i][0]) === email) return from + i; return 0; };
    var put = function (sh, at, day, old) {
      var o = {}; try { o = JSON.parse(old) || {}; } catch (x) {}
      Object.keys(days[day]).forEach(function (s) { if (o[s] || Object.keys(o).length < 60) o[s] = most_(o[s], days[day][s]); });
      var t = USE_KEYS.map(function (k, i) { return Object.keys(o).reduce(function (a, s) { return a + (Number(o[s][i]) || 0); }, 0); }), min = function (s) { return Math.round(s / 6) / 10; };
      sh.getRange(at, 2, 1, 1).setNumberFormat('@');      // the date stays as written
      sh.getRange(at, 1, 1, all).setValues([[email, day, min(t[0] + t[1] + t[2] + t[3] + t[4])].concat(t.slice(0, 6).map(min), t[6], t[7], Object.keys(o).length, JSON.stringify(o))]);
    };
    Object.keys(days).forEach(function (day) {
      var sheet = ss_().getSheetByName(USE), at = find(sheet, day);
      if (at) { put(sheet, at, day, String(sheet.getRange(at, all, 1, 1).getValues()[0][0])); return; }
      var lock = LockService.getScriptLock(); lock.waitLock(25000);
      try {
        sheet = ss_().getSheetByName(USE);
        if (!sheet) { sheet = ss_().insertSheet(USE); sheet.getRange(1, 1, 1, all).setValues([USE_HEAD]); sheet.setFrozenRows(1); }
        at = find(sheet, day); var old = at ? String(sheet.getRange(at, all, 1, 1).getValues()[0][0]) : ''; at = at || sheet.getLastRow() + 1;
        var max = sheet.getMaxRows(); if (at > max) sheet.insertRowsAfter(max, 500);
        put(sheet, at, day, old); SpreadsheetApp.flush();
      } finally { lock.releaseLock(); }
    });
  } catch (x) { Logger.log('Activity not saved: ' + x); return { saved: [], refused: refused.concat(saved) }; }
  return { saved: saved, refused: refused };
}
function most_(a, b) { return a ? b.map(function (x, i) { return Math.max(x, Number(a[i]) || 0); }) : b; }

/** Text typed by a student: never a formula, and no hidden characters. */
function typed_(s, max) { s = String(s == null ? '' : s).replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, ' ').trim().slice(0, max); return /^[=+\-@']/.test(s) ? "'" + s : s; }

/** Feedback goes in after the student's work, and a fault here never holds that work up: the website keeps the note and tries again at the next sign-in. */
var SPOT = /^[a-z]{3,8}\|[\w\/:-]{1,90}\|\d{1,3}\|\d{1,3}$/;      // what, the way to it, how far across and down. No words from the page
function saveFeedback_(notes, email, now) {
  var rows = [], unnamed = [], refused = [], ids = function (l) { return l.map(function (r) { return r[1]; }); };
  notes.forEach(function (e) {
    var why = (Array.isArray(e.why) ? e.why : []).filter(function (x) { return FEEDBACK_WHY.hasOwnProperty(x); }), text = typed_(e.text, 600), general = e.about === 'general', rating = e.about === 'question' && [1, 2, 3, 4, 5].indexOf(e.rating) >= 0 ? e.rating : '', spot = !general && SPOT.test(e.spot || '') ? e.spot : '';
    if (!/^[A-Za-z0-9][A-Za-z0-9-]{7,39}$/.test(String(e.id)) || !(Number(e.t) > 0) || !general && e.about !== 'question' && e.about !== 'page' || !text && !why.length && !rating) { refused.push(String(e.id)); return; }
    var row = [new Date(now), String(e.id), email, new Date(Math.min(Number(e.t), now)), e.about, typed_(e.item, 120), typed_(e.name, 160), why.map(function (x) { return FEEDBACK_WHY[x]; }).join(', '), text, typed_(e.page, 160), typed_(e.screen, 20), '', rating, spot];
    if (e.anon !== true) { rows.push(row); return; }
    try { keepUnnamed_(row, now); unnamed.push(String(e.id)); } catch (x) { Logger.log('Feedback not kept: ' + x); refused.push(row[1]); }
  });
  if (rows.length) try { addFeedback_(rows); } catch (x) { Logger.log('Feedback not saved: ' + x); return { saved: unnamed, refused: refused.concat(ids(rows)) }; }
  return { saved: unnamed.concat(ids(rows)), refused: refused };
}

/* Feedback sent without a name (John, 24 Dec: "give them the option to be anonymous"). No name, address or student id is kept anywhere, and nothing
   that points to one by another road: no day or time, no version of the question's numbers, no "Question 3 of 10", no exact screen size.
   It waits in the script's own store and goes into the Sheet, shuffled, when a teacher next opens Feedback: the Sheet's version history shows when each
   row was added, and that could be set beside the time of a student's saved work. */
var UNNAMED = 'feedback without a name ';

function keepUnnamed_(row, now) {
  var store = PropertiesService.getScriptProperties(), id = 'n' + key_('note ' + row[1]);      // an id of its own, the same each time it's sent: some browsers make ids from the time
  if (Object.keys(store.getProperties()).length > 300) throw new Error('Too many waiting for a teacher to open Feedback.');      // the website keeps it and tries again
  var d = new Date(now + 8 * 3600000), wide = parseInt(row[10], 10);      // Malaysia
  row = ['', id, '', Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1, 4), row[4], row[4] === 'page' ? row[5].split('#')[0].replace(/^((?:S\d+|run)\/\w+)\/\d+$/, '$1') : row[5].split('#')[0], row[6].replace(/^(Question|Step) \d+( of \d+)?,? ?/, ''), row[7], row[8], row[9], wide ? wide < 760 ? 'Phone' : 'Laptop' : '', '', row[12], row[4] === 'question' ? row[13] : ''];      // a spot on a page that is different for each student could point to one: only questions are the same for everyone
  store.setProperty(UNNAMED + id, JSON.stringify(row));      // sent twice: the same one
}

/** Move the waiting ones into the Sheet. If that fails they wait for next time. */
function writeUnnamed_() {
  var store = PropertiesService.getScriptProperties(), all = store.getProperties(), keys = Object.keys(all).filter(function (k) { return k.indexOf(UNNAMED) === 0; });
  if (!keys.length) return;
  for (var i = keys.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), k = keys[i]; keys[i] = keys[j]; keys[j] = k; }
  addFeedback_(keys.map(function (k) { var r = JSON.parse(all[k]); r[3] = new Date(r[3]); return r; }));
  keys.forEach(function (k) { store.deleteProperty(k); });
}

/** Add rows to the Feedback tab, made if it isn't there, leaving out any already in it. */
function addFeedback_(rows) {
  var lock = LockService.getScriptLock();
  lock.waitLock(25000);
  try {
    var sh = ss_().getSheetByName(FEEDBACK), all = FEEDBACK_HEAD.length;
    if (!sh) { sh = ss_().insertSheet(FEEDBACK); sh.getRange(1, 1, 1, all).setValues([FEEDBACK_HEAD]); sh.setFrozenRows(1); }
    var last = sh.getLastRow(), have = Object.create(null);
    (last > 1 ? sh.getRange(2, 2, last - 1, 2).getValues() : []).forEach(function (r) { have[r[1] + ' ' + r[0]] = 1; });
    var add = rows.filter(function (r) { var k = r[2] + ' ' + r[1]; if (have[k]) return false; have[k] = 1; return true; });
    if (add.length) {
      var max = sh.getMaxRows(); if (last + add.length > max) sh.insertRowsAfter(max, last + add.length - max + 200);
      sh.getRange(last + 1, 5, add.length, 7).setNumberFormat('@');
      if (!add[0][2]) sh.getRange(last + 1, 4, add.length, 1).setNumberFormat('mmm yyyy');      // without names: only the month is known, and they always come on their own
      sh.getRange(last + 1, 1, add.length, all).setValues(add.map(function (r) { return r.slice(0, all); }));
      if (add.some(function (r) { return r[all] || r[all + 1]; })) FEEDBACK_MORE.forEach(function (name, i) {
        var wide = sh.getLastColumn(), at = sh.getRange(1, 1, 1, wide).getValues()[0].map(function (h) { return String(h).trim(); }).indexOf(name) + 1;
        if (!at) { at = wide + 1; if (at > sh.getMaxColumns()) sh.insertColumnsAfter(wide, 1); sh.getRange(1, at).setValues([[name]]); }
        sh.getRange(last + 1, at, add.length, 1).setValues(add.map(function (r) { return [r[all + i] || '']; }));
      });
      SpreadsheetApp.flush();
    }
  } finally { lock.releaseLock(); }
}

/* Only one save can write to the Sheet at a time, and each takes most of a second. When a class finishes together, saves are
   therefore written in groups: each leaves its rows in a slot in the cache, and whoever gets the lock writes everything it finds there and
   notes which saves are done. The others see their note and stop waiting. The cache is only a shortcut: a save says "saved" only
   after its rows are in the Sheet, and one whose slot was lost or taken writes its own rows when its turn comes. */
var SLOTS = 200, SLOT = FORMAT + 'slot:', DONE = FORMAT + 'done:';

function together_(rows) {
  var lock = LockService.getScriptLock(), me = Utilities.getUuid(), until = Date.now() + 25000;
  var mine = { id: me, rows: rows }, note = JSON.stringify({ id: me, rows: rows.map(function (r) { return r.map(function (x) { return x instanceof Date ? { ms: x.getTime() } : x; }); }) });
  try { if (note.length < CHUNK) CacheService.getScriptCache().put(SLOT + Math.floor(Math.random() * SLOTS), note, 60); } catch (e) { Logger.log('No slot: ' + e); }
  function done() { try { return !!CacheService.getScriptCache().get(DONE + me); } catch (e) { return false; } }
  function turn() { try { return lock.tryLock(1500); } catch (e) { Logger.log('Lock not answered: ' + e); Utilities.sleep(300); return false; } }
  while (!turn()) {
    if (done()) return;
    if (Date.now() > until) throw new Error('Google is busy. Your work will be saved in a moment.');
  }
  try {
    if (done()) return;
    var n = rows.length, others = waiting_(me).filter(function (s) { n += s.rows.length; return n <= LOOK_BACK / 2; });      // a repeat must stay within the look back
    try { write_([mine].concat(others)); } catch (e) { if (!others.length) throw e; Logger.log('Group not written: ' + e); write_([mine]); }      // someone else's rows never stop this save
  } finally { lock.releaseLock(); }
}

/** The other saves waiting in the slots, taken out of them. One that is taken out but not written still has its own turn. */
function waiting_(me) {
  try {
    var c = CacheService.getScriptCache(), keys = [], out = [], got;
    for (var i = 0; i < SLOTS; i++) keys.push(SLOT + i);
    got = c.getAll(keys); keys = Object.keys(got); if (!keys.length) return out;
    c.removeAll(keys);
    keys.forEach(function (k) { var x = JSON.parse(got[k]); if (x.id !== me) out.push({ id: x.id, rows: x.rows.map(function (r) { return r.map(function (v) { return v && v.ms ? new Date(v.ms) : v; }); }) }); });
    return out;
  } catch (e) { Logger.log('Slots not read: ' + e); return []; }
}

/** Write the rows of some saves in one go. Only with the lock: nothing in this tab is read before it, because Google may answer a second read from the first, and two saves would then land on one row. */
function write_(saves) {
  var sh = ss_().getSheetByName(LOG), last = sh.getLastRow(), from = Math.max(2, last - LOOK_BACK + 1), have = Object.create(null), add = [], by = {}, notes = {}, ends = {};
  var ids = last > 1 && from <= last ? sh.getRange(from, 2, last - from + 1, 2).getValues() : [];
  ids.forEach(function (r) { have[r[1] + ' ' + r[0]] = 1; });      // a repeat older than this is still harmless: reading the log skips it
  saves.forEach(function (s) {
    notes[DONE + s.id] = '1';
    s.rows.forEach(function (r) { var k = r[2] + ' ' + r[1]; if (have[k]) return; have[k] = 1; add.push(r); (by[r[2]] = by[r[2]] || []).push(r); ends[FORMAT + 'last:' + r[2]] = r[1]; });
  });
  if (add.length) {
    room_(sh, last + add.length);
    var noted = noteLast_(ends), names = Object.keys(by).map(function (e) { return FORMAT + 'work:' + e; }), had = cacheGetAll_(names);
    try { CacheService.getScriptCache().removeAll(names); } catch (x) { Logger.log('Copies not removed: ' + x); }      // both before the rows go in, so a copy that misses them is never trusted, whatever stops after that
    sh.getRange(last + 1, 1, add.length, LOG_HEAD.length).setValues(add);
    SpreadsheetApp.flush();
    if (!noted) noteLast_(ends);
    try { addToCopies_(by, had, last, from, ids, add); } catch (x) { Logger.log('Copies not updated: ' + x); }      // the rows are in the Sheet: that is what counts
  }
  if (saves.length > 1) try { CacheService.getScriptCache().putAll(notes, 120); } catch (x) { Logger.log('Notes not left: ' + x); }      // they then write again, and the look back above skips the repeats
}

function noteLast_(ends) {
  try { CacheService.getScriptCache().putAll(ends, CACHE_TIME); return true; } catch (e) { Logger.log('Last rows not noted: ' + e); return false; }      // saving comes first
}

/** Put back each student's copy with the rows just written, or leave it out if it isn't complete: the next sign-in makes it again. by: email -> new rows; had: the copies as they were; ids: the log's [event id, email] from row `from` to row `last`, before these rows; add: every new row. */
function addToCopies_(by, had, last, from, ids, add) {
  var who = Object.keys(by), all = {}, latest = {};
  ids.forEach(function (r, i) { latest[low_(r[1])] = from + i; });
  who.forEach(function (email) {
    var kept = whole_(had[FORMAT + 'work:' + email]), seen = Object.create(null);
    if (!kept || latest[email] > kept.rows) return;      // it missed a row
    if (kept.rows < from - 1 && kept.rows < last || kept.rows > last || kept.rows >= from && String(ids[kept.rows - from][0]) !== kept.end) return;      // too old to tell, or the log was changed by hand
    kept.u.results.concat(kept.u.skills, kept.u.core, kept.u.learned).forEach(function (r) { seen[r.id] = 1; });
    by[email].forEach(function (r) { if (!seen[r[1]]) apply_(kept.u, r); });
    kept.u.end = by[email][by[email].length - 1][1]; kept.end = add[add.length - 1][1]; kept.rows = last + add.length;
    pieces_(FORMAT + 'work:' + email, kept, all);
  });
  if (Object.keys(all).length) CacheService.getScriptCache().putAll(all, CACHE_TIME);
}

/** A new tab has 1,000 rows: add more before they run out. */
function room_(sh, need) {
  var have = sh.getMaxRows();
  if (need > have) { sh.insertRowsAfter(have, need - have + 1000); plainText_(sh); }
}

/** Or Sheets turns rung 8.10 into 8.1, question part 1-2 into a date and an all-digit id into a number. */
function plainText_(sh) {
  sh.getRange(1, 2, sh.getMaxRows(), 1).setNumberFormat('@');
  sh.getRange(1, 6, sh.getMaxRows(), 3).setNumberFormat('@');
}

/** The option a student chose or the number they typed, kept so questions can be reviewed later (John, 24 Dec). Nothing written in words: it must hold a digit, be short and have no more letters than a unit needs, or it is left out. */
function answer_(x) { var s = typeof x === 'string' || typeof x === 'number' ? String(x).replace(/[\u0000-\u001f\u007f<>]/g, ' ').trim() : ''; return /\d/.test(s) && s.length <= 24 && s.replace(/[^A-Za-z\u00c0-\u00d6\u00d8-\u00f6\u00f8-\u024f\u0370-\u1fff\u2100-\uffff]/g, '').length <= 5 ? s : ''; }

/** Which questions a result was made of: [question id, 1 or 0 for right, answer], so a missed one can come back with new numbers. */
function asked_(l) {
  return (Array.isArray(l) ? l : []).slice(0, 40).filter(function (a) { return Array.isArray(a) && /^[A-Za-z0-9][A-Za-z0-9 ._()#-]{0,39}$/.test(String(a[0])); })
    .map(function (a) { var x = answer_(a[2]), r = [String(a[0]), a[1] ? 1 : 0]; return x ? r.concat(x) : r; });
}

/** The exam parts inside a paper's row: [part id, marks, out of, answer], so its marks can count towards the core skills each part tests. */
function parts_(l) {
  return (Array.isArray(l) ? l : []).slice(0, 40).filter(function (a) { return Array.isArray(a) && /^[A-Za-z0-9][A-Za-z0-9 ._()-]{0,60}$/.test(String(a[0])) && a[2] > 0 && a[2] <= 30 && a[1] >= 0 && a[1] <= a[2]; })
    .map(function (a) { var x = answer_(a[3]), r = [String(a[0]), Number(a[1]), Number(a[2])]; return x ? r.concat(x) : r; });
}

/** Check one event and turn it into a log row, or null if it isn't something the website could have sent. */
function row_(e, student, now) {
  if (!e || !/^[A-Za-z0-9][A-Za-z0-9-]{7,39}$/.test(String(e.id))) return null;
  var t = Number(e.t);
  if (!(t > 0)) return null;
  t = Math.min(t, now);
  var row = [new Date(now), String(e.id), student.email, new Date(t), '', '', '', '', '', '', '', '', ''];
  if (e.type === 'rating') {
    var known = Object.create(null);
    COSMOS_STARS.concat(COSMOS_CORE).forEach(function (s) { s.pts.forEach(function (p) { known[p] = 1; }); });
    var pts = (Array.isArray(e.pts) ? e.pts : []).filter(function (p) { return known[p]; });
    if (!pts.length || [0, 1, 2, 3, 4, 5].indexOf(e.level) < 0) return null;
    row[4] = 'Rating'; row[6] = pts.join(' '); row[11] = e.level;
    return row;
  }
  if (e.type === 'profile') {
    var p = {};
    if ([1, 2, 3, 4, 5, 6, 7, 8, 9].indexOf(e.target) >= 0) p.target = e.target;
    if (typeof e.extra === 'boolean') p.extra = e.extra;
    if (typeof e.extraPct === 'number' && e.extraPct % 1 === 0 && e.extraPct >= 1 && e.extraPct <= 100) p.extraPct = e.extraPct;     // how much extra time, 25% unless they set another amount
    if (typeof e.examYear === 'number' && e.examYear % 1 === 0 && e.examYear >= 2026 && e.examYear <= 2040) p.examYear = e.examYear;     // sits their exams in the summer of this year
    if (typeof e.story === 'boolean') p.story = e.story;
    if (!Object.keys(p).length) return null;
    row[4] = 'Profile'; row[12] = JSON.stringify(p);
    return row;
  }
  // a finished Learn lesson: its star and when, nothing else
  if (e.type === 'lesson') {
    var on = starFor_(e.star, student);
    if (!on) return null;
    row[4] = 'Lesson'; row[5] = on.id;
    return row;
  }
  // why marks were lost on exam parts: worked out by the website where the answer shows it (John, 24 Dec), or chosen by the student; and whether a correction is still to do.
  // One row for everything set together, such as a whole paper, because the marks are already saved; a changed mind adds another. The website sends these once KEEP_REASONS is on (live.js)
  if (e.type === 'lost') {
    var ok = {}, lost = [];
    COSMOS_STARS.forEach(function (s) { if (!s.route || s.route === student.route) ok[s.id] = 1; });
    (Array.isArray(e.list) ? e.list : []).slice(0, 60).forEach(function (x) {
      var on = x && starNow_(String(x.star)), fix = x && x.fix || '';
      if (!x || ok[on] !== 1 || !/^[A-Za-z0-9][A-Za-z0-9 ._()-]{0,60}$/.test(String(x.part)) || ['knowledge', 'application', 'technique', ''].indexOf(x.why) < 0 || ['', 'to do', 'done'].indexOf(fix) < 0) return;      // no reason: none yet, or the student took it off
      lost.push([String(x.part), on, x.why, x.by === 'site' ? 'site' : 'student'].concat(fix || []));
    });
    if (!lost.length) return null;
    row[4] = 'Lost marks'; row[12] = JSON.stringify({ lost: lost });
    return row;
  }
  // exam questions to come back to (John, 26 Dec): flagged by the website after a poor mark, or by the student. done: when it was cleared. One row for everything flagged together; the newest counts for each part
  if (e.type === 'flag') {
    var mine = {}, flags = [], now = Date.now(), mark = function (x) { return typeof x === 'number' && x >= 0 && x <= 200; }, day = function (x) { return typeof x === 'number' && x > 1.7e12 && x < now + 864e5; };
    COSMOS_STARS.forEach(function (s) { if (!s.route || s.route === student.route) mine[s.id] = 1; });
    (Array.isArray(e.list) ? e.list : []).slice(0, 60).forEach(function (x) {
      var on = x && starNow_(String(x.star));
      if (!x || mine[on] !== 1 || !/^[A-Za-z0-9][A-Za-z0-9 ._()-]{0,60}$/.test(String(x.part)) || !day(x.t) || x.done != null && !day(x.done)) return;
      var marked = mark(x.got) && mark(x.of) && x.got <= x.of;      // a question flagged before it is answered has no marks yet
      flags.push([String(x.part), on, x.by === 'site' ? 'site' : 'student', x.t, marked ? x.got : null, marked ? x.of : null].concat(x.done || []));
    });
    if (!flags.length) return null;
    row[4] = 'Come back to'; row[12] = JSON.stringify({ flags: flags });
    return row;
  }
  // a paper the student hadn't finished, set aside so that it doesn't count, or put back. A sitting is the start of its rows' ids. Nothing is changed or deleted: the newest row wins
  if (e.type === 'off') {
    if (!/^pp-[a-z0-9]{6,12}$/.test(String(e.sit)) || typeof e.off !== 'boolean') return null;
    row[4] = 'Not counted'; row[12] = JSON.stringify({ sit: String(e.sit), off: e.off });
    return row;
  }
  // a test or exam the student has coming up: its date and topic (0 = the whole course). Changing or removing one adds a row, so the old date stays in the log
  if (e.type === 'test') {
    var day = String(e.date), ms = Date.parse(day + 'T00:00:00Z');
    if (!/^[A-Za-z0-9][A-Za-z0-9-]{0,39}$/.test(String(e.test)) || [0, 1, 2, 3, 4, 5, 6, 7, 8].indexOf(e.topic) < 0) return null;
    if (!/^20[0-9]{2}-[0-9]{2}-[0-9]{2}$/.test(day) || !(ms > 0) || new Date(ms).toISOString().slice(0, 10) !== day) return null;
    var test = { test: String(e.test), topic: e.topic, date: day };
    if (e.gone === true) test.gone = true;
    row[4] = 'Test date'; row[12] = JSON.stringify(test);
    return row;
  }
  // an exam result the student adds: one marked at school that isn't in ExamMarks, or one they marked themselves (John, 28 Dec). Changing or deleting one adds a row, so the newest wins
  if (e.type === 'exam') {
    var on = String(e.day), at = Date.parse(on + 'T00:00:00Z'), g = e.got, o = e.of, name = typeof e.name === 'string' ? e.name.replace(/[<>"`\u0000-\u001f\u007f]/g, '').trim().slice(0, 60) : '';
    if (!/^ADD-[a-z0-9]{6,20}$/.test(String(e.exam)) || !name || [0, 1, 2, 3, 4, 5, 6, 7, 8].indexOf(e.topic) < 0 || ['school', 'self'].indexOf(e.by) < 0 || typeof e.full !== 'boolean') return null;
    if (!/^20[2-9][0-9]-[0-9]{2}-[0-9]{2}$/.test(on) || !(at > 0) || new Date(at).toISOString().slice(0, 10) !== on || at > now + 86400000) return null;
    if (typeof g !== 'number' || typeof o !== 'number' || !(o > 0 && o <= 300 && g >= 0 && g <= o) || g * 2 % 1 || o * 2 % 1) return null;
    if (e.paper && !/^IG-PH-[12]P-[0-9]{4}(-R)?$/.test(String(e.paper))) return null;
    row[4] = 'Added exam'; row[8] = g; row[9] = o; row[10] = 'student';
    row[12] = JSON.stringify({ exam: String(e.exam), name: name, paper: e.paper ? String(e.paper) : '', topic: e.topic, day: on, by: e.by, full: e.full, gone: e.gone === true });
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
    var star = starFor_(e.star, student);
    var got = Number(e.got), of = Number(e.of);
    if (!star || KINDS.indexOf(e.kind) < 0 || !(of > 0 && of <= 200) || !(got >= 0 && got <= of)) return null;
    if (e.kind === 'Long answer' && !isCore_(star.id)) return null;
    var part = String(e.part || '');
    if (part && !/^[A-Za-z0-9][A-Za-z0-9 ._()-]{0,60}$/.test(part)) return null;
    var more = {}, miss = (Array.isArray(e.miss) ? e.miss : []).filter(function (x) { return star.pts.indexOf(x) >= 0; });
    if (miss.length) more.miss = miss;
    if (e.stop === true) more.stop = true;
    var asked = asked_(e.asked);
    if (asked.length) more.asked = asked;
    var parts = parts_(e.parts);
    if (parts.length) more.parts = parts;
    var ans = answer_(e.ans);
    if (ans) more.ans = ans;
    row[4] = e.kind; row[5] = star.id; row[7] = part; row[8] = got; row[9] = of;
    row[10] = e.auto === false || e.kind === 'Long answer' || e.kind === 'Topic review' && e.auto !== true ? 'student' : 'site';
    row[12] = Object.keys(more).length ? JSON.stringify(more) : '';
    return row;
  }
  return null;
}

/* ------------------------------------------------------------------ teacher */

/** What students have sent from the Feedback box, newest first. Rows for a student who has left still show, by their address. */
function api_feedback() {
  var w = who_(null);
  if (!w.teacher) throw new Error('This page is for teachers.');
  try { writeUnnamed_(); } catch (e) { Logger.log('Feedback without names is still waiting: ' + e); }
  var names = {}; students_(w.cfg).forEach(function (s) { names[s.email] = s.name; });
  return readTab_(FEEDBACK).filter(function (r) { return r['Event ID']; }).map(function (r) {
    var mail = low_(r['Student email']), on = starNow_(String(r['Question or page ID']).split(/[-\/#]/)[0]), star = COSMOS_STARS.filter(function (s) { return s.id === on; })[0];
    return { id: String(r['Event ID']), star: star ? { id: star.id, t: star.t, n: star.n } : null, who: names[mail] || mail, named: !!mail, t: ms_(r['Sent at']) || 0, about: String(r.About), item: String(r['Question or page ID']), name: String(r['Where, in words']), why: String(r.Reasons), text: String(r['What they said']), page: String(r.Page), screen: String(r.Screen), rating: Number(r.Difficulty) || 0, spot: SPOT.test(String(r.Spot || '')) ? String(r.Spot) : '', done: !!r.Done };
  }).reverse();
}

/** Mark some feedback as done, or not done after all. Nothing is removed. */
function api_feedbackDone(ids, done) {
  if (!who_(null).teacher) throw new Error('This page is for teachers.');
  var want = Object.create(null); (Array.isArray(ids) ? ids : []).forEach(function (i) { want[i] = 1; });
  var lock = LockService.getScriptLock(); lock.waitLock(25000);
  try {
    var sh = ss_().getSheetByName(FEEDBACK), last = sh ? sh.getLastRow() : 0; if (last < 2) return;
    var head = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0], at = head.indexOf('Event ID') + 1, col = head.indexOf('Done') + 1;      // the teacher may have moved or added columns
    if (!at || !col) throw new Error('The Feedback tab needs its Event ID and Done headings.');
    sh.getRange(2, at, last - 1, 1).getValues().forEach(function (r, i) { if (want[r[0]]) sh.getRange(i + 2, col).setValues([[done ? new Date() : '']]); });
  } finally { lock.releaseLock(); }
}

/* The classes and one student, worked out by TeacherData.js (the same files the pages in mockups/teacher use). The page gets first names, scores and a code for each
   student: no address, no answer, and nothing they typed but the name of an exam result they added. All eight topics are worked out; the page shows the ones taught. */
var CLASSES = 'Classes', CLASSES_HEAD = ['Class', 'Topics taught'];      // made the first time a teacher ticks or unticks a topic
var TOPIC_NAMES = ['Forces', 'Electricity', 'Waves', 'Energy', 'Matter', 'Magnetism', 'Radioactivity', 'Astrophysics'], EVERY = [1, 2, 3, 4, 5, 6, 7, 8];

function lists_() { return { stars: COSMOS_STARS, core: COSMOS_CORE, parts: COSMOS_PART_SKILLS, grades: COSMOS_GRADES, stretch: COSMOS_STRETCH }; }

/** Class -> topics taught, from names a teacher can read and change in the Sheet. A class with none listed has them all. */
function taught_() {
  var out = Object.create(null);
  readTab_(CLASSES).forEach(function (r) {
    var said = low_(r['Topics taught']), l = EVERY.filter(function (t) { return said.indexOf(low_(TOPIC_NAMES[t - 1])) >= 0; });
    if (l.length) out[String(r.Class).trim()] = l;
  });
  return out;
}

/** "Jo", or "Jo S" where two in the class share a first name, with as much of the surname as tells them apart. */
function shortNames_(studs) {
  var out = {}, one = function (s) { return firstName_(s.name).replace(/^Test (?=.)/, '') || 'No name'; }, last = function (s) { return s.name.indexOf(',') >= 0 ? s.name.split(',')[0].trim() : s.name.split(/\s+/).slice(1).join(' '); };
  studs.forEach(function (s) {
    var same = studs.filter(function (x) { return x !== s && x.cls === s.cls && one(x) === one(s); }), l = last(s), n = 1;
    while (n < l.length && same.some(function (x) { return low_(last(x).slice(0, n)) === low_(l.slice(0, n)); })) n++;
    out[s.email] = same.length && l ? one(s) + ' ' + l.charAt(0).toUpperCase() + l.slice(1, n) : one(s);
  });
  return out;
}

/** What a paper sat on the website is called (the same names as mockups/student/hub.js). */
function paperName_(id) {
  var m = /^IG-PH-(\dP)-(\d\d)(\d\d)(-R)?$/.exec(id), t = /^TEST-((?:[1-8]-)+)\d+-\w+?(?:-(weak|redo|challenge))?(-long|-calc)?(-notes)?$/.exec(id), kind = t ? (t[2] ? { weak: ', weak spots', redo: ', reattempt', challenge: ', challenge' }[t[2]] : '') + (t[3] ? t[3] === '-long' ? ', long answers' : ', calculations' : '') + (t[4] ? ', notes on' : '') : '';
  if (t) t = t[1].slice(0, -1).split('-').map(function (x) { return TOPIC_NAMES[x - 1]; });
  return COSMOS_PAPER_NAMES[id] || (m ? ({ '01': 'Jan', '06': 'Jun', '11': 'Nov' }[m[3]] || m[3]) + ' 20' + m[2] + ' Paper ' + m[1] + (m[4] ? 'R' : '') : t ? t.length < 3 ? t.join(' and ') + ' test' + kind : 'Mixed topic test' + kind : 'Paper');
}

/** Does this paper count towards the average grade? A test made from weak spots only if the student added it to their record (a Not counted row for the sitting with "rec" after it, off: false); one with notes, of one type of question, of questions done before, or of the hardest questions, never (John, 26 and 28 Dec). The same rule: countable in live.js. */
function counts_(u, id, rowId) {
  var m = /^TEST-.*?(?:-(weak|redo|challenge))?(-long|-calc)?(-notes)?$/.exec(id), sit = /^(pp-[a-z0-9]+)-/.exec(rowId), rec = sit && u.off[sit[1] + 'rec'];
  return !m || !m[2] && !m[3] && (!m[1] || m[1] === 'weak' && !!rec && !rec.off);
}

/** The exam results a student added themselves, as a list. The time is noon on the day they sat it. gone: the deleted ones too, so a laptop with older work doesn't bring one back. */
function added_(u, gone) {
  return Object.keys(u.added || {}).map(function (k) {
    var x = u.added[k], d = x.day.split('-');
    return { id: k, name: x.name, paper: x.paper, topic: x.topic, day: x.day, t: new Date(d[0], d[1] - 1, d[2], 12).getTime(), got: x.got, of: x.of, by: x.by, full: x.full, gone: x.gone, at: x.at };
  }).filter(function (x) { return gone || !x.gone; });
}

/** One student as TeacherData.js wants them. exams: every school exam with its real total, and every paper sat on the website; one that was untimed, paused or mostly blank doesn't count towards the average grade, and one set aside as not finished is left out. */
function forTeacher_(s, name, u, rows, marks) {
  var by = {}, exams = [];
  function add(k, name, t, m, counts) { var e = by[k]; if (!e) exams.push(e = by[k] = { name: name, t: t, got: 0, of: 0, counts: counts }); e.got += m.got; e.of += m.of; }
  marks.forEach(function (m) { add('exam ' + m.id, m.name, m.t, m, true); });
  var own = added_(u), why = CosmosStars.added(own, exams.slice());      // against the teacher's own exams only
  own.forEach(function (x) { add('added ' + x.id, x.name + ' (added by the student, ' + (x.by === 'school' ? 'marked at school' : 'self-marked') + (why[x.id] === 'teacher' ? '; not counted, as you have the same result' : '') + ')', x.t, x, why[x.id] === ''); });
  var paper2 = /-2P-/, two = s.route === '4SD0';      // Double Award: their website leaves out Paper 2P questions (mockups/student/state.js), so this does too
  var results = u.results.filter(function (r) { return !aside_(u, r); }).filter(function (r) { return !two || r.kind === 'Topic review' || !paper2.test(r.part || ''); }).map(function (r) {
    if (r.kind !== 'Topic review') return r;
    var m = /^Paper (.+?) (timed|untimed|paused)( late)?( few| early)?$/.exec(r.part || ''), name = m ? paperName_(m[1]) : 'Topic review';
    if (m) add(r.t + ' ' + m[1], name, r.t, r, m[2] === 'timed' && m[4] !== ' few' && counts_(u, m[1], r.id));
    r = Object.assign({}, r, { name: name });
    if (two && r.parts && r.parts.some(function (x) { return paper2.test(x[0]); })) { r.parts = r.parts.filter(function (x) { return !paper2.test(x[0]); }); r.got = r.of = 0; r.parts.forEach(function (x) { r.got += x[1]; r.of += x[2]; }); }
    return r;
  });
  return { id: key_(s.email), name: name, cls: s.cls || 'No class', route: s.route, target: u.profile.target || null, exam: s.exam && u.profile.examYear && new Date(s.exam).getFullYear() !== u.profile.examYear ? null : s.exam, examYear: u.profile.examYear || null, ratings: u.ratings, results: results.concat(rows), core: u.core,
    lessons: u.learned.map(function (l) { return l.t; }), exams: exams, lost: u.lost };
}
function marksOf_(marks) { var out = Object.create(null); marks.forEach(function (m) { (out[m.email] = out[m.email] || []).push(m); }); return out; }

/** Every class. A class with students on both courses takes the course most of them are on; each student is still judged on their own. */
function classes_(cfg, have) {
  var now = Date.now(), log = have ? have.log : readLog_(), marks = have ? have.marks : examMarks_(), rows = examResults_(true, marks), by = marksOf_(marks), studs = students_(cfg), names = shortNames_(studs), taught = taught_(), lists = lists_(), classes = {};
  studs.forEach(function (s) { var c = s.cls || 'No class'; (classes[c] = classes[c] || []).push(s); });
  var out = { now: now, made: now, site: cfg.site, url: link_(), classes: Object.keys(classes).sort(function (a, b) { return (a === 'No class') - (b === 'No class') || (a < b ? -1 : 1); }).map(function (id) {
    var l = classes[id], two = l.filter(function (s) { return s.route === '4SD0'; }).length;
    var g = TeacherData.group({ id: id, route: two * 2 > l.length ? '4SD0' : '4PH1', taught: EVERY }, l.map(function (s) { return forTeacher_(s, names[s.email], log[s.email] || empty_(), rows[s.email] || [], by[s.email] || []); }), now, lists);
    g.taught = taught[id] || EVERY;
    return g;
  }) };
  var old = cacheGet_(FORMAT + 'classes');
  if (old && same_(old, out)) out.made = old.made;      // nothing new, so a page holding that copy is up to date
  cachePut_(FORMAT + 'classes', out);
  return out;
}
/** The copy of every class, with this web app's own link: the hourly timer that made it may not know that. */
function classesCopy_() { var have = cacheGet_(FORMAT + 'classes'); if (have) have.url = link_(); return have; }
/** The same but for when they were worked out? */
function same_(a, b) { var t = function (x) { return JSON.stringify([x.site, x.classes]); }; return t(a) === t(b); }

/** Every class, as text: Google drops empty values from anything else it sends. With nothing, the copy that is ready, if there is one. With `made` from the copy a page is showing, worked out again from the Sheet: "same" if nothing has changed. */
function api_classes(made) {
  if (!isTeacher_()) throw new Error('This page is for teachers.');
  var have = made ? null : classesCopy_();
  if (have) return JSON.stringify(have);
  var out = classes_(config_());
  return out.made === made ? 'same' : JSON.stringify(out);
}

/** One student's own page, by their code, as text. */
function api_studentPage(key) {
  if (!isTeacher_()) throw new Error('This page is for teachers.');
  var c = copiesByCode_(String(key), []);
  if (c && c.me.marks) return JSON.stringify(TeacherData.student(forTeacher_(c.me.student, c.me.student.name, c.u, examResults_(true, c.me.marks)[c.me.student.email] || [], c.me.marks), EVERY, Date.now(), lists_(), true));
  var w = who_(key); if (!w.teacher || !w.student) throw new Error('This page is for teachers.');
  var s = w.student, marks = examMarks_().filter(function (m) { return m.email === s.email; });
  return JSON.stringify(TeacherData.student(forTeacher_(s, s.name, studentLog_(s.email), examResults_(true, marks)[s.email] || [], marks), EVERY, Date.now(), lists_(), true) || null);
}

/** Topics just ticked or unticked for a class, as {topic: true or false}, so two teachers changing different ones keep both. The names go in the Sheet, never numbers, which it could read as a date. */
function api_taught(cls, change) {
  var w = who_(null); if (!w.teacher) throw new Error('This page is for teachers.');
  if (!students_(w.cfg).some(function (s) { return (s.cls || 'No class') === cls; })) throw new Error('That class is not in the Students tab.');
  var lock = LockService.getScriptLock(); lock.waitLock(25000);
  try {
    var was = taught_()[cls] || EVERY, l = EVERY.filter(function (t) { return change && typeof change[t] === 'boolean' ? change[t] : was.indexOf(t) >= 0; });
    if (!l.length) throw new Error('A class needs at least one topic.');
    var sh = ss_().getSheetByName(CLASSES);
    if (!sh) { sh = ss_().insertSheet(CLASSES); sh.getRange(1, 1, 1, 2).setValues([CLASSES_HEAD]); sh.setFrozenRows(1); }
    var v = sh.getDataRange().getValues(), head = v[0].map(function (h) { return String(h).trim(); }), a = head.indexOf(CLASSES_HEAD[0]), b = head.indexOf(CLASSES_HEAD[1]), at = 0;
    if (a < 0 || b < 0) throw new Error('The Classes tab needs its Class and Topics taught headings.');
    v.forEach(function (r, i) { if (i && String(r[a]).trim() === cls) at = i + 1; });
    if (!at) {
      at = v.length + 1; if (at > sh.getMaxRows()) sh.insertRowsAfter(sh.getMaxRows(), 20);
      var name = sh.getRange(at, a + 1); name.setNumberFormat('@'); name.setValues([[cls]]);      // as text: a class called 10E1 or 11-1 would become a number or a date
    }
    sh.getRange(at, b + 1).setValues([[l.map(function (t) { return TOPIC_NAMES[t - 1]; }).join(', ')]]);
    SpreadsheetApp.flush();
    var copy = cacheGet_(FORMAT + 'classes');
    if (copy) { copy.classes.forEach(function (c) { if (c.id === cls) c.taught = l; }); copy.made = Date.now(); cachePut_(FORMAT + 'classes', copy); }
  } finally { lock.releaseLock(); }
}

/* ------------------------------------------------------------------ setting up (run from the script editor) */

/** Run once. Adds the CosmosLog tab and the website address to Config. Leaves every other tab alone. Safe to run again. */
function setupCosmos() {
  ownerOnly_();
  var need = { Config: ['Setting', 'Value'], Students: ['Student email', 'Name', 'Class', 'Course', 'Active'], Exams: ['Exam ID', 'Exam name', 'Date'],
    ExamQuestions: ['Exam ID', 'Question part', 'Max mark', 'Hub IDs'], ExamMarks: ['Exam ID', 'Student email', 'Question part', 'Mark'] }, wrong = [];
  Object.keys(need).forEach(function (t) {
    var tab = ss_().getSheetByName(t), head = tab ? tab.getDataRange().getValues()[0].map(function (h) { return String(h).trim(); }) : [];
    need[t].forEach(function (h) { if (head.indexOf(h) < 0) wrong.push(t + ': ' + h); });
  });
  if (wrong.length) throw new Error('These headings are missing from row 1 (tab: heading). ' + wrong.join('; '));
  var ss = ss_(), sh = ss.getSheetByName(LOG);
  if (!sh) {
    sh = ss.insertSheet(LOG);
    sh.getRange(1, 1, 1, LOG_HEAD.length).setValues([LOG_HEAD]);
    sh.setFrozenRows(1);
  }
  if (sh.getMaxColumns() > LOG_HEAD.length && sh.getLastColumn() <= LOG_HEAD.length) {
    sh.deleteColumns(LOG_HEAD.length + 1, sh.getMaxColumns() - LOG_HEAD.length);     // empty columns count towards the Sheet's size limit
  }
  plainText_(sh);
  var cfg = ss.getSheetByName('Config');
  if (!readTab_('Config').some(function (r) { return String(r.Setting).trim() === 'Cosmos website'; })) {
    cfg.getRange(cfg.getLastRow() + 1, 1, 1, 3).setValues([['Cosmos website', config_().site, 'The start page of the student website']]);
  }
  Logger.log('Ready. Students: ' + students_().length + '. Saved rows: ' + (sh.getLastRow() - 1) + '.');
}
