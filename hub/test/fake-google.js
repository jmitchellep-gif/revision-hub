/* A small stand-in for the parts of Google Apps Script the hub uses, so the real hub/script code can run in a browser
   (hub/demo.html) and in Node (hub/test/hub.test.js). Holds made-up students only. */
(function (root) {
  'use strict';
  var F = { onWrite: null };
  var book, me, owner;
  function Range(sh, r, c, nr, nc) {
    return {
      getValues: function () { var o = []; for (var i = 0; i < nr; i++) { var row = sh.rows[r - 1 + i] || [], x = []; for (var j = 0; j < nc; j++) x.push(row[c - 1 + j] === undefined ? '' : row[c - 1 + j]); o.push(x); } return o; },
      setValues: function (v) {
        if (v.length !== nr || v.some(function (x) { return x.length !== nc; })) throw new Error('The number of rows or columns in the data does not match the range.');
        if (r - 1 + nr > (sh.max || 1000)) throw new Error('Those rows are outside the sheet.');
        v.forEach(function (x, i) { var row = sh.rows[r - 1 + i] = sh.rows[r - 1 + i] || []; x.forEach(function (y, j) { if (typeof y === 'string' && y[0] === '=') throw new Error('A formula was written from student data'); row[c - 1 + j] = y; }); });
        if (F.onWrite) F.onWrite();
      },
      setNumberFormat: function () {}
    };
  }
  function Sheet(s) {
    return { getName: function () { return s.name; }, getLastRow: function () { return s.rows.length; }, setFrozenRows: function () {}, getMaxRows: function () { return s.max || 1000; }, getLastColumn: function () { return Math.max.apply(null, [0].concat(s.rows.map(function (r) { return r.length; }))); }, getMaxColumns: function () { return s.cols || 26; }, deleteColumns: function (at, n) { s.cols = (s.cols || 26) - n; }, insertRowsAfter: function (at, n) { s.max = (s.max || 1000) + n; },
      getDataRange: function () { return Range(s, 1, 1, Math.max(1, s.rows.length), Math.max.apply(null, [1].concat(s.rows.map(function (r) { return r.length; })))); },
      getRange: function (r, c, nr, nc) { return Range(s, r, c, nr || 1, nc || 1); } };
  }
  F.install = function (g, o) {
    book = o.sheet; me = o.me; owner = o.teacher;
    var cache = {}, props = F.props = {};
    F.cacheSize = function () { return Object.keys(cache).length; };
    F.dropCache = function () { cache = {}; };
    F.as = function (email) { me = email; };
    F.reload = function (sheet) { book = sheet; };     // another tab may have changed the pretend Sheet
    F.sheet = function (n) { return book.filter(function (s) { return s.name === n; })[0]; };
    g.SpreadsheetApp = { flush: function () {}, getActiveSpreadsheet: function () { return {
      getSheetByName: function (n) { var s = F.sheet(n); return s ? Sheet(s) : null; },
      insertSheet: function (n) { var s = { name: n, rows: [] }; book.push(s); return Sheet(s); } }; } };
    g.Session = { getActiveUser: function () { return { getEmail: function () { return me; } }; }, getEffectiveUser: function () { return { getEmail: function () { return owner; } }; } };
    g.CacheService = { getScriptCache: function () { return { get: function (k) { return k in cache ? cache[k] : null; }, put: function (k, v) { if (String(v).length > 100000) throw new Error('Argument too large: value'); cache[k] = String(v); }, remove: function (k) { delete cache[k]; }, getAll: function (l) { var o = {}; l.forEach(function (k) { if (k in cache) o[k] = cache[k]; }); return o; }, putAll: function (o) { var t = this; Object.keys(o).forEach(function (k) { t.put(k, o[k]); }); }, removeAll: function (a) { a.forEach(function (k) { delete cache[k]; }); } }; } };
    g.LockService = { getScriptLock: function () { return { waitLock: function () {}, tryLock: function () { return F.lock ? F.lock() : true; }, releaseLock: function () {} }; } };
    g.Utilities = { sleep: function () {}, getUuid: function () { return 'xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx'.replace(/x/g, function () { return Math.floor(Math.random() * 16).toString(16); }); }, DigestAlgorithm: { SHA_256: 1 },
      computeDigest: function (a, s) { var h1 = 5381, h2 = 52711, i; for (i = 0; i < s.length; i++) { h1 = h1 * 33 ^ s.charCodeAt(i); h2 = h2 * 31 ^ s.charCodeAt(i); } return (h1 >>> 0).toString(36) + 'x' + (h2 >>> 0).toString(36) + 'xxxxxxxxxxxxxxxx'; },
      computeHmacSha256Signature: function (s, k) { return g.Utilities.computeDigest(1, k + s); },
      base64EncodeWebSafe: function (s) { return s; } };
    // the real one is only in Google; the pretend one gives the same student the same code every time
    g.PropertiesService = { getScriptProperties: function () { return { getProperty: function (k) { return k in props ? props[k] : 'made-up secret'; }, setProperty: function (k, v) { props[k] = String(v); }, deleteProperty: function (k) { delete props[k]; }, getProperties: function () { return Object.assign({}, props); } }; } };
    g.ScriptApp = { getService: function () { return { getUrl: function () { return g.location ? g.location.origin + g.location.pathname : ''; } }; } };
    g.Logger = { log: function (m) { F.logged = m; } };
    g.HtmlService = { createHtmlOutputFromFile: function (n) { return { getContent: function () { return F.files ? F.served(F.files[n]) : ''; } }; }, createHtmlOutput: function (h) { var o = { html: h, setTitle: function () { return o; }, addMetaTag: function () { return o; } }; return o; } };
    F.served = function (t) { return t.replace(/\/\*[\s\S]*?\*\//g, ''); };      // Google takes the comments out of a page's code and styles
    // google.script.run: values are copied through JSON, as Google does; a field that is null doesn't arrive at all (John's screen, 26 Dec)
    function runner(ok, bad) { return new Proxy({}, { get: function (_, k) {
      if (k === 'withSuccessHandler') return function (f) { return runner(f, bad); };
      if (k === 'withFailureHandler') return function (f) { return runner(ok, f); };
      return function () { var a = JSON.parse(JSON.stringify([].slice.call(arguments))); setTimeout(function () { var r; try { if (F.offline) throw new Error('No connection'); if (F.beforeCall) F.beforeCall(); r = g[k].apply(null, a); r = r === undefined ? r : JSON.parse(JSON.stringify(r, function (k, v) { return v === null && !Array.isArray(this) && k ? undefined : v; })); } catch (e) { if (bad) bad(e); return; } if (ok) ok(r); }, F.delay || 60); };
    } }); }
    g.google = { script: { run: runner() } };
  };
  F.pack = function () { return JSON.stringify(book, function (k, v) { return this[k] instanceof Date ? { $d: this[k].getTime() } : v; }); };
  F.unpack = function (s) { return JSON.parse(s, function (k, v) { return v && v.$d ? new Date(v.$d) : v; }); };
  var NAMES = ['Aisha', 'Ben', 'Chloe', 'Daniel', 'Elena', 'Farid', 'Grace', 'Hugo', 'Isla', 'Jun', 'Kavya', 'Liam', 'Mei', 'Noah', 'Olivia', 'Priya', 'Ravi', 'Sofia'];
  F.sampleSheet = function (site) {
    var now = Date.now(), st = [['Student email', 'Name', 'Class', 'Course', 'Active']];
    NAMES.forEach(function (n, i) { st.push([n.toLowerCase() + '.test@example.test', n + ' (made up)', i % 2 ? '11B' : '11A', i % 3 === 1 ? 'Double Award' : 'Separate science', 'Y']); });
    var q = [['1a', 2, 'P1.4'], ['1b', 3, 'P1.7 P1.8'], ['2', 4, 'P1.17'], ['3a', 3, 'P2.7'], ['3b', 4, 'P2.8']];
    return [{ name: 'Config', rows: [['Setting', 'Value', 'Notes'], ['Teacher emails', '', ''], ['Cosmos website', site, ''], ['Inactive after (days)', 14, '']] },
      { name: 'Students', rows: st },
      { name: 'Exams', rows: [['Exam ID', 'Exam name', 'Date', 'Class'], ['EX1', 'November test (made up)', new Date(now - 30 * 86400000), 'All']] },
      { name: 'ExamQuestions', rows: [['Exam ID', 'Question part', 'Max mark', 'Hub IDs']].concat(q.map(function (x) { return ['EX1'].concat(x); })) },
      { name: 'ExamMarks', rows: [['Exam ID', 'Student email', 'Question part', 'Mark']].concat([].concat.apply([], st.slice(1).map(function (s, i) { return q.map(function (x, j) { return ['EX1', s[0], x[0], Math.min(x[1], (i * 7 + j * 3) % (x[1] + 2))]; }); }))) }];
  };
  root.FakeGoogle = F;
  if (typeof module !== 'undefined') module.exports = F;
})(typeof window !== 'undefined' ? window : globalThis);
