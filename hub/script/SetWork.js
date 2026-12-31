/**
 * Work a teacher sets for a class (John, 31 Dec 2026). What can be set and what counts as done: SetWorkRules.js. docs/set-work.md.
 * OFF unless the Config tab has a row "Teachers can set work" with "yes" beside it: every function here then refuses, and no student gets anything.
 * One row for each class in the "Set work" tab, made by the first piece of work. A row is never deleted: Removed holds when it was taken off.
 * Copies for other classes share the Piece id. For is empty: the whole class. It leaves room for one student later, and a row with anything in it is ignored until then.
 */
var SETWORK = 'Set work';
var SETWORK_HEAD = ['ID', 'Piece', 'Class', 'For', 'Work', 'Details', 'Set at', 'Due', 'Set by', 'Removed'];
var SETWORK_FRESH = 600000;      // a change made by hand in the Sheet shows within 10 minutes; one made on the page, at once

function setWorkOn_() { return readTab_('Config').some(function (r) { return low_(r.Setting) === 'teachers can set work' && /^(yes|y|true|on|1)$/.test(low_(r.Value)); }); }
function setWorkLists_() { return { stars: COSMOS_STARS, core: COSMOS_CORE, papers: COSMOS_PAPER_NAMES }; }
function setWorkDay_(v) { return v instanceof Date ? new Date(v.getTime() + 8 * 3600000).toISOString().slice(0, 10) : CosmosSetWork.day(String(v == null ? '' : v).trim()); }

/** Every piece of work that stands: {id, piece, cls, task, t, due}. */
function setWorkRead_() {
  var lists = setWorkLists_();
  return readTab_(SETWORK).map(function (r) {
    var x = null; try { x = CosmosSetWork.clean(JSON.parse(r.Details), lists); } catch (e) {}
    return x && r.ID && !r.Removed && String(r.For == null ? '' : r.For).trim() === '' && ms_(r['Set at']) > 0 ? { id: String(r.ID), piece: String(r.Piece), cls: String(r.Class).trim(), task: x, t: ms_(r['Set at']), due: setWorkDay_(r.Due) } : null;
  }).filter(Boolean);
}

/** For a student's website: the work set for their class, newest first, or null while this is off. The website works out what is done. Never holds up an opening: any fault gives null. */
function setWorkFor_(student) {
  try {
    var kept = cacheGet_('setwork');
    if (!kept || Date.now() - kept.at > SETWORK_FRESH) { kept = { at: Date.now(), on: setWorkOn_() }; kept.list = kept.on ? setWorkRead_() : []; cachePut_('setwork', kept); }
    if (!kept.on) return null;
    var lists = setWorkLists_();
    return kept.list.filter(function (p) { return student.cls && p.cls === student.cls; }).sort(function (a, b) { return b.t - a.t; }).map(function (p) { return { id: p.id, task: p.task, words: CosmosSetWork.words(p.task, lists), t: p.t, due: p.due }; });
  } catch (e) { Logger.log('Set work not read: ' + e); return null; }
}

function setWorkTeacher_() {
  var w = who_(null); if (!w.teacher) throw new Error('This page is for teachers.');
  if (!setWorkOn_()) throw new Error('Setting work is switched off.');
  return w;
}

/** For the teacher view, as text (Google drops empty values): every piece of work, with how each student in the class stands. acts: address -> their activity rows, once there is a tab of them. */
function api_setWork() {
  var w = setWorkTeacher_(), now = Date.now(), list = setWorkRead_(), log = list.length ? readLog_() : {}, studs = students_(w.cfg), names = shortNames_(studs), acts = typeof setWorkActs_ === 'function' ? setWorkActs_() : {}, lists = setWorkLists_();
  var who = {}; studs.forEach(function (s) {
    var u = log[s.email] || empty_();
    who[s.email] = { route: s.route, target: u.profile.target || null, results: u.results.filter(function (r) { return !aside_(u, r); }).concat(u.core), acts: acts[s.email] || [] };
  });
  return JSON.stringify({ now: now, classes: studs.map(function (s) { return s.cls; }).filter(function (c, i, a) { return c && a.indexOf(c) === i; }).sort(), work: list.sort(function (a, b) { return b.t - a.t; }).map(function (p) {
    return { id: p.id, piece: p.piece, cls: p.cls, task: p.task, words: CosmosSetWork.words(p.task, lists), t: p.t, due: p.due, students: studs.filter(function (s) { return s.cls === p.cls; }).map(function (s) {
      return Object.assign({ id: key_(s.email), name: names[s.email] }, CosmosSetWork.status(p, who[s.email], now, lists, CosmosStars));
    }) };
  }) });
}

/** The classes asked for, each once, all of them real. */
function setWorkClasses_(classes, w) {
  var have = students_(w.cfg).map(function (s) { return s.cls; }), l = (Array.isArray(classes) ? classes : []).map(String).filter(function (c, i, a) { return a.indexOf(c) === i; });
  if (!l.length) throw new Error('Choose a class.');
  l.forEach(function (c) { if (!c || have.indexOf(c) < 0) throw new Error('That class is not in the Students tab.'); });
  return l;
}
function setWorkDue_(due) { if (!due) return ''; var d = CosmosSetWork.day(String(due)); if (!d) throw new Error('That is not a date.'); return d; }

/** Set a new piece of work for one or more classes. */
function api_setWorkAdd(task, classes, due) {
  var w = setWorkTeacher_(), l = setWorkClasses_(classes, w), d = setWorkDue_(due);
  if (task && task.type === 'exam') task = Object.assign({}, task, { seed: CosmosSetWork.seed() });
  var x = CosmosSetWork.clean(task, setWorkLists_()); if (!x) throw new Error('That can\'t be set.');
  setWorkWrite_(function () { return { piece: Utilities.getUuid(), task: x, classes: l }; }, d, w.email);
}

/** The same work for other classes, with a date of its own. A class that already has it is left as it is. */
function api_setWorkCopy(id, classes, due) {
  var w = setWorkTeacher_(), l = setWorkClasses_(classes, w), d = setWorkDue_(due);
  setWorkWrite_(function () {
    var all = setWorkRead_(), from = all.filter(function (p) { return p.id === id; })[0]; if (!from) throw new Error('That work has been removed.');
    return { piece: from.piece, task: from.task, classes: l.filter(function (c) { return !all.some(function (p) { return p.piece === from.piece && p.cls === c; }); }) };
  }, d, w.email);
}

function setWorkWrite_(what, due, by) {
  setWorkLocked_(function () {
    var x = what(), sh = ss_().getSheetByName(SETWORK), now = new Date(), words = CosmosSetWork.words(x.task, setWorkLists_());
    if (!x.classes.length) return;
    if (!sh) { sh = ss_().insertSheet(SETWORK); sh.getRange(1, 1, 1, SETWORK_HEAD.length).setValues([SETWORK_HEAD]); sh.setFrozenRows(1); }
    var head = setWorkHead_(sh), at = sh.getLastRow() + 1, most = sh.getMaxRows();
    if (at + x.classes.length - 1 > most) sh.insertRowsAfter(most, x.classes.length + 20);
    var rows = x.classes.map(function (c) {
      var o = { ID: Utilities.getUuid(), Piece: x.piece, Class: c, Work: words, Details: JSON.stringify(x.task), 'Set at': now, Due: due, 'Set by': by };
      return head.map(function (h) { return o[h] === undefined ? '' : o[h]; });
    });
    ['Class', 'Due'].forEach(function (h) { sh.getRange(at, head.indexOf(h) + 1, rows.length, 1).setNumberFormat('@'); });      // as text: a class called 10E1 would become a number
    sh.getRange(at, 1, rows.length, head.length).setValues(rows);
  });
}

/** Change one class's piece of work: {due: '2027-01-15' or ''}, {removed: true}, or {removed: false} to put it back. */
function api_setWorkChange(id, change) {
  setWorkTeacher_(); change = change || {};
  var due = typeof change.due === 'string' ? setWorkDue_(change.due) : null;
  if (due === null && typeof change.removed !== 'boolean') throw new Error('Nothing to change.');
  setWorkLocked_(function () {
    var sh = ss_().getSheetByName(SETWORK), head = sh ? setWorkHead_(sh) : [], v = sh ? sh.getDataRange().getValues() : [], a = head.indexOf('ID'), row = 0;
    v.forEach(function (r, i) { if (i && String(r[a]) === String(id)) row = i + 1; });
    if (!row) throw new Error('That work is not in the Set work tab.');
    if (due !== null) { var c = sh.getRange(row, head.indexOf('Due') + 1, 1, 1); c.setNumberFormat('@'); c.setValues([[due]]); }
    if (typeof change.removed === 'boolean') sh.getRange(row, head.indexOf('Removed') + 1, 1, 1).setValues([[change.removed ? new Date() : '']]);
  });
}

/** The tab's headings, wherever a teacher has moved them. */
function setWorkHead_(sh) {
  var head = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(function (h) { return String(h).trim(); });
  SETWORK_HEAD.forEach(function (h) { if (head.indexOf(h) < 0) throw new Error('The Set work tab needs its ' + h + ' heading.'); });
  return head;
}
function setWorkLocked_(f) {
  var lock = LockService.getScriptLock(); lock.waitLock(25000);
  try { f(); SpreadsheetApp.flush(); CacheService.getScriptCache().removeAll(['setwork']); } finally { lock.releaseLock(); }
}
