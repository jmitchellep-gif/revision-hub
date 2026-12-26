/* Made-up results for made-up students (addresses ending @example.test). Never touches anyone else.
   In the real Sheet, run addTestData() once from the script editor. The try-it page (hub/demo.html) uses the same code. */

/** A repeatable stream of numbers from 0 to 1, so the made-up class is the same every time. */
function testRandom_(seed) {
  var h = 2166136261;
  for (var i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); }
  return function () { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; };
}

/** How each made-up student behaves: how far through the course, how good, how they rate themselves, days since last seen. */
var TEST_TYPES = [
  { reach: 0.55, skill: 0.84, bias: 0, away: 0, target: 7 },      // steady
  { reach: 0.40, skill: 0.52, bias: 2, away: 1, target: 8 },      // rates too high
  { reach: 0.60, skill: 0.88, bias: -2, away: 1, target: 6 },     // better than they think
  { reach: 0.25, skill: 0.66, bias: 0, away: 3, target: 5 },
  { reach: 0.80, skill: 0.93, bias: 0, away: 0, target: 9 },      // nearly there
  { reach: 0.30, skill: 0.74, bias: 1, away: 6, target: 6, generous: true },   // marks their own answers too kindly
  { reach: 0.15, skill: 0.60, bias: 0, away: 2, target: 5, lowered: 7 },
  { reach: 0.20, skill: 0.70, bias: 0, away: 24, target: 6 },     // stopped using it
  null                                                            // never signed in
];

function testEvents_(student, type, now) {
  if (!type) return [];
  var rnd = testRandom_(student.email), D = CosmosStars.DAY, out = [], n = 0;
  function push(daysAgo, e) { e.id = 'test-' + student.email.split('@')[0].replace(/[^a-z0-9]/g, '') + '-' + (++n); e.t = now - daysAgo * D - Math.floor(rnd() * 6 * 3600000); out.push(e); }
  var stars = COSMOS_STARS.filter(function (s) { return !s.route || s.route === student.route; });
  var order = [7, 1, 2, 3, 4, 6, 5, 8], sorted = [];
  order.forEach(function (t) { stars.forEach(function (s) { if (s.t === t) sorted.push(s); }); });
  var done = sorted.slice(0, Math.round(sorted.length * type.reach));
  push(70, { type: 'profile', target: type.lowered || type.target, extra: false, story: true });
  if (type.lowered) push(type.away + 3, { type: 'profile', target: type.target });
  done.forEach(function (s, i) {
    var first = Math.max(type.away, 68 - 66 * i / Math.max(1, done.length)), ability = Math.max(0.1, Math.min(1, type.skill + (rnd() - 0.5) * 0.3));
    var score = function (of) { return Math.max(0, Math.min(of, Math.round(of * (ability + (rnd() - 0.5) * 0.16)))); };
    push(first, { type: 'rating', pts: s.pts, level: Math.max(1, Math.min(5, Math.round(ability * 4.4) + type.bias)) });
    [0, 1, 4, 11, 41].forEach(function (gap, k) {
      var ago = first - gap - (k > 2 ? rnd() * 3 : 0);
      if (ago < type.away) return;
      var of = k ? 5 : 10, got = score(of);
      push(ago, { type: 'result', kind: 'Star check', star: s.id, got: got, of: of, miss: got / of < 0.7 && s.pts.length > 1 ? [s.pts[0]] : [] });
    });
    if (rnd() < 0.5) {
      var m = 2 + Math.floor(rnd() * 3), self = rnd() < 0.5, g = score(m);
      push(Math.max(type.away, first - 5), { type: 'result', kind: 'Exam question', star: s.id, part: 'TEST-' + s.id, got: self && type.generous ? m : type.generous ? Math.floor(m / 2) : g, of: m, auto: !self });
    }
  });
  // core skills: some quizzes and ratings, exam questions that test them, and a timed paper
  var far = rnd, parts = Object.keys(COSMOS_PART_SKILLS).filter(function (p) { return student.route !== '4SD0' || !/-2P-/.test(p); }); rnd = testRandom_(student.email + ' skills');
  function mark(of) { return Math.max(0, Math.min(of, Math.round(of * (type.skill - 0.06 + (rnd() - 0.5) * 0.4)))); }
  COSMOS_CORE.forEach(function (s) {
    if (rnd() > type.reach + 0.15) return;
    var ago = type.away + rnd() * 30; push(ago, { type: 'rating', pts: s.pts, level: Math.max(1, Math.min(5, Math.round(type.skill * 4.4) + type.bias)) });
    push(ago, { type: 'result', kind: 'Star check', star: s.id, got: mark(10), of: 10 });
  });
  done.forEach(function (s) { if (rnd() < 0.7) push(type.away + rnd() * 40, { type: 'result', kind: 'Exam question', star: s.id, part: parts[Math.floor(rnd() * parts.length)], got: mark(3), of: 3, auto: true }); });
  if (type.reach > 0.3) { var when = type.away + 4 + rnd() * 10, at = now - when * D; done.slice(0, 7).forEach(function (s) { push(when, { type: 'result', kind: 'Topic review', star: s.id, part: 'Paper IG-PH-1P-2406 timed', got: mark(5), of: 5, auto: true }); out[out.length - 1].t = at; }); }
  // why marks were lost, on most exam questions that lost any: chosen by the student, or worked out by the website
  var lost = [], REASONS = ['knowledge', 'knowledge', 'application', 'application', 'application', 'technique']; rnd = testRandom_(student.email + ' reasons');
  out.forEach(function (e) { if (e.kind === 'Exam question' && e.got < e.of && rnd() < 0.75) lost.push({ part: e.part, star: e.star, why: REASONS[Math.floor(rnd() * 6)], by: rnd() < 0.7 ? 'student' : 'site' }); });
  for (var i = 0; i < lost.length; i += 60) push(type.away, { type: 'lost', list: lost.slice(i, i + 60) });
  rnd = far;
  return out.sort(function (a, b) { return a.t - b.t; });
}

function addTestData() {
  ownerOnly_();
  var now = Date.now(), sh = ss_().getSheetByName(LOG), rows = [], i = 0;
  if (!sh) throw new Error('Run setupCosmos first.');
  var log = readLog_();
  students_().forEach(function (s) {
    if (s.email.slice(-TEST_DOMAIN.length) !== TEST_DOMAIN) return;
    var type = TEST_TYPES[i++ % TEST_TYPES.length];
    if (log[s.email]) return;      // this student already has saved work
    testEvents_(s, type, now).forEach(function (e) { var r = row_(e, s, now); if (r) rows.push(r); });
  });
  var lock = LockService.getScriptLock();
  lock.waitLock(25000);
  try {
    if (rows.length) { room_(sh, sh.getLastRow() + rows.length); sh.getRange(sh.getLastRow() + 1, 1, rows.length, LOG_HEAD.length).setValues(rows); }
  } finally { lock.releaseLock(); }
  forgetCopies();
  Logger.log('Added ' + rows.length + ' made-up rows.');
}
