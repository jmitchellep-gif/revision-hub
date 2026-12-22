/* Tests for the hub's Google side and star rules. Run: node hub/test/hub.test.js */
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const F = require('./fake-google.js'), dir = path.join(__dirname, '../script/');
const g = { console, Math, Date, JSON }; vm.createContext(g);
F.install(g, { teacher: 'teacher@example.test', me: 'teacher@example.test', sheet: F.sampleSheet('https://example.test/start.html') });
['Stars.js', 'StarList.js', 'Code.js', 'TestData.js'].forEach(f => vm.runInContext(fs.readFileSync(dir + f, 'utf8'), g, { filename: f }));
let n = 0; const test = (name, f) => { f(); n++; console.log('ok   ' + name); };
const J = x => JSON.parse(JSON.stringify(x)), D = 86400000, id = () => 'ev-' + Math.random().toString(36).slice(2, 14);
const T0 = Date.UTC(2026, 11, 1, 2), R = (day, got, of, o) => Object.assign({ id: id(), t: T0 + day * D, star: 'S1', kind: 'Star check', got, of, auto: true }, o);
const at = (l, day, target) => g.CosmosStars.star(l, target || 6, T0 + day * D);
g.setupCosmos();

test('star rules: pass lights, a pass when due strengthens, an early repeat changes nothing', () => {
  assert.equal(at([], 0).stage, 0);
  assert.equal(at([R(0, 3, 10)], 1).stage, 1); assert.equal(at([R(0, 4, 10)], 1).stage, 2);
  const a = at([R(0, 7, 10)], 1); assert.equal(a.stage, 2); assert.equal(a.fading, false); assert.equal(Math.round((a.due - T0) / D), 7);
  assert.equal(at([R(0, 7, 10)], 8).fading, true);
  assert.equal(at([R(0, 7, 10), R(1, 5, 5), R(2, 5, 5)], 3).stage, 2);
  // the main sequence: two passes at the higher mark, 7 days apart
  assert.equal(at([R(0, 4, 10), R(7, 4, 5)], 8).stage, 2); assert.equal(at([R(0, 4, 10), R(7, 4, 5), R(14, 4, 5)], 15).stage, 3);
  assert.equal(at([R(0, 7, 10), R(6, 5, 5)], 7).stage, 2); assert.equal(at([R(0, 7, 10), R(7, 4, 5)], 8).stage, 3);
  assert.equal(at([R(0, 7, 10), R(6, 5, 5), R(8, 5, 5)], 9).stage, 3);
  assert.equal(at([R(0, 9, 10), R(5, 1, 5), R(8, 5, 5)], 9).stage, 2); assert.equal(at([R(0, 9, 10), R(5, 1, 5), R(8, 5, 5), R(15, 5, 5)], 16).stage, 3);
  const w = at([R(0, 9, 10), R(7, 3, 5)], 8); assert.equal(w.stage, 2); assert.equal(w.fading, false); assert.equal(Math.round((w.due - T0) / D), 14);
  assert.equal(at([R(0, 7, 10), R(7, 5, 5), R(28, 2, 5)], 29).stage, 3);
});
test('star rules: a missed spec point can ignite a star but not reach the main sequence', () => {
  assert.equal(at([R(0, 4, 10, { miss: ['P1.13'] })], 1).stage, 2);
  assert.equal(at([R(0, 9, 10, { miss: ['P1.13'] }), R(7, 4, 5, { miss: ['P1.13'] })], 8).stage, 2);
  assert.equal(at([R(0, 9, 10), R(7, 4, 5, { miss: ['P1.13'] })], 8).stage, 3);   // right in one of the two passes
  assert.equal(at([R(0, 0, 10, { stop: true, miss: ['P1.13'] })], 1).stage, 1);
});
test('star rules: a failed review makes the star fade but it stays lit; a same-day pass gives one day', () => {
  const l = [R(0, 10, 10), R(8, 1, 5)]; let s = at(l, 8.1); assert.equal(s.stage, 2); assert.equal(s.fading, true);
  s = at(l.concat(R(8.1, 5, 5)), 8.2); assert.equal(s.fading, false); assert.equal(Math.round((s.due - T0) / D * 10), 91);
});
test('star rules: at most two checks a day count', () => { assert.equal(at([R(0, 1, 10), R(.01, 2, 10), R(.02, 10, 10)], 1).stage, 1); });
test('star rules: self-marked work never lights a star; auto-marked needs 3 marks', () => {
  const x = (d, got, of, auto, part) => R(d, got, of, { kind: 'Exam question', auto, part });
  assert.equal(at([x(0, 6, 6, false, 'a')], 1).stage, 1);
  assert.equal(at([x(0, 2, 2, true, 'a')], 1).stage, 1);
  assert.equal(at([x(0, 2, 2, true, 'a'), x(1, 2, 2, true, 'b')], 2).stage, 2);
  assert.equal(at([x(0, 2, 2, true, 'a'), x(1, 2, 2, true, 'a')], 2).stage, 1);
  assert.equal(at([R(0, 9, 10), x(7, 4, 4, false, 'a')], 8).stage, 3);
});
test('star rules: both marks follow the target grade', () => { const S = g.CosmosStars; assert.deepEqual([S.lightMark(6), S.strongMark(6), S.lightMark(9), S.strongMark(9), S.lightMark(3)], [40, 70, 55, 85, 25]); assert.equal(at([R(0, 4, 10)], 1, 8).stage, 1); });

const A = 'aisha.test@example.test', B = 'ben.test@example.test';
test('a student only ever gets their own work, and cannot open another student or the class', () => {
  F.as(A); const d = J(g.api_start(null)); assert.equal(d.student.name, 'Aisha'); assert.ok(!JSON.stringify(d).includes('@'));
  assert.throws(() => g.api_start(B)); assert.throws(() => g.api_class('')); assert.throws(() => g.api_student(B)); assert.throws(() => g.api_student(A));
  assert.throws(() => g.api_save([], B));
  F.as('stranger@example.test'); assert.throws(() => g.api_start(null), /not on the Cosmos list/); F.as(''); assert.throws(() => g.api_start(null), /sign in/);
});
test('saving: ratings, results and target come back; sending twice saves once', () => {
  F.as(A); const now = Date.now();
  const ev = [{ id: id(), t: now, type: 'rating', pts: ['P1.13', 'P1.14'], level: 4 }, { id: id(), t: now, type: 'result', kind: 'Star check', star: 'S1', got: 8, of: 10, miss: ['P1.14'] }, { id: id(), t: now, type: 'profile', target: 8 }];
  assert.equal(g.api_save(ev, null).saved.length, 3); const rows = F.sheet('CosmosLog').rows.length;
  assert.equal(g.api_save(ev, null).saved.length, 3); assert.equal(F.sheet('CosmosLog').rows.length, rows);
  const d = J(g.api_start(null)); assert.equal(d.ratings['P1.13'], 4); assert.equal(d.results[0].got, 8); assert.deepEqual(d.results[0].miss, ['P1.14']); assert.equal(d.student.target, 8);
  g.api_save([{ id: id(), t: now, type: 'rating', pts: ['P1.13'], level: 0 }], null); assert.equal(J(g.api_start(null)).ratings['P1.13'], undefined);
});
test('saving: nonsense is refused and never reaches the Sheet', () => {
  F.as(B); const t = Date.now(), before = F.sheet('CosmosLog').rows.length, ok = { t, type: 'result', kind: 'Star check', star: 'S1', got: 1, of: 2 };
  const bad = [null, {}, { ...ok, id: 'x' }, { ...ok, id: id(), got: 5 }, { ...ok, id: id(), star: 'S999' }, { ...ok, id: id(), kind: 'Teacher exam' }, { ...ok, id: id(), part: '=IMPORTXML(1)' },
    { ...ok, id: '=HYPERLINK(1)' }, { id: id(), t, type: 'rating', pts: ['P1.13'], level: 9 }, { id: id(), t, type: 'profile', target: 12 }, { ...ok, id: id(), star: 'S66' }];
  assert.equal(g.api_save(bad, null).saved.length, 0); assert.equal(F.sheet('CosmosLog').rows.length, before);
  assert.throws(() => g.api_save(Array(101).fill({}), null));
});
test('core skills: saved and given back on their own, and never touch a star', () => {
  F.as(B); const t = Date.now(), sk = { t, type: 'result', kind: 'Skill test', star: 'S2.6', part: '8.3', got: 8, of: 8, auto: true }, x = id();
  const lit = () => J(g.api_class.call(null, '')).students.find(s => s.email === B).lit;
  F.as('teacher@example.test'); const before = lit(); F.as(B); const res = J(g.api_start(null)).results.length;
  assert.equal(g.api_save([{ ...sk, id: x, pass: true }, { ...sk, id: id(), kind: 'Skill learn', part: '8.10' }], null).saved.length, 2);
  assert.equal(g.api_save([{ ...sk, id: id(), star: 'S26' }, { ...sk, id: id(), star: 'S5.1' }, { ...sk, id: id(), part: 'S26' }, { ...sk, id: id(), got: 9 }, { ...sk, id: id(), kind: 'Star check' }], null).saved.length, 0);
  const d = J(g.api_start(null)); assert.equal(d.results.length, res); assert.deepEqual(d.skills.map(s => [s.star, s.part, s.pass]), [['S2.6', '8.3', true], ['S2.6', '8.10', undefined]].map(a => J(a.map(v => v === undefined ? null : v)).map(v => v === null ? undefined : v)));
  assert.equal(F.sheet('CosmosLog').rows.find(r => r[1] === x)[5], ''); F.as('teacher@example.test'); assert.equal(lit(), before);
});
test('a teacher can try out made-up students but never saves as a real one', () => {
  F.sheet('Students').rows.push(['real@school.test', 'Real Person', '11A', 'Separate science', 'Y']); F.as('teacher@example.test');
  assert.equal(g.api_start('real@school.test').student.readOnly, true);
  assert.throws(() => g.api_save([{ id: id(), t: Date.now(), type: 'profile', target: 5 }], 'real@school.test'), /real student/);
  assert.equal(g.api_save([{ id: id(), t: Date.now(), type: 'profile', target: 5 }], B).saved.length, 1);
  F.sheet('Students').rows.pop();
});
test('Double Award students have 65 stars, Physics 82', () => { const c = J(g.api_class('')); assert.equal(c.students.find(s => s.name.startsWith('Ben')).total, 65); assert.equal(c.students.find(s => s.name.startsWith('Aisha')).total, 82); });
test('teacher marks from ExamMarks count towards stars', () => { F.as('teacher@example.test'); assert.ok(J(g.api_student(A)).results.some(r => r.kind === 'Teacher exam')); });
test('made-up class: builds once, and every flag turns up', () => {
  g.addTestData(); const rows = F.sheet('CosmosLog').rows.length; assert.ok(rows > 500); g.addTestData(); assert.equal(F.sheet('CosmosLog').rows.length, rows);
  const c = J(g.api_class('')).students; ['over', 'under'].forEach(k => assert.ok(c.some(s => s[k].length), k)); ['selfMark', 'lowered', 'inactive'].forEach(k => assert.ok(c.some(s => s[k]), k));
  assert.ok(J(g.api_class('11A')).students.every(s => s.cls === '11A'));
  console.log('     ' + rows + ' rows; ' + c.map(s => s.name.split(' ')[0] + ' ' + s.lit + '/' + s.total + (s.over.length ? ' over' + s.over.length : '')).join(', '));
});
test('the website and the Sheet agree on the star list', () => {
  const w = { location: { search: '' }, localStorage: { getItem: () => null } }; w.window = w; vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../../mockups/lightkeeper/stars.js'), 'utf8'), w);
  assert.deepEqual(J(g.COSMOS_STARS).map(s => [s.id, s.pts, s.route || '']), J(w.LK_STARS_ALL).map(s => [s.id, s.pts, s.route || '']));
});
test('the website and the Sheet use the same star rules', () => { assert.ok(fs.readFileSync(dir + 'Stars.js', 'utf8').endsWith(fs.readFileSync(path.join(__dirname, '../../mockups/lightkeeper/star-rules.js'), 'utf8'))); });
console.log(n + ' passed');
