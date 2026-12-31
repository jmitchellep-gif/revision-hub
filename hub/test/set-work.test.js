/* Tests for work set by a teacher: what counts as done, and the Set work tab on the pretend Google. Run: node hub/test/set-work.test.js */
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const F = require('./fake-google.js'), dir = path.join(__dirname, '../script/');
const g = { console, Math, Date, JSON }; vm.createContext(g);
F.install(g, { teacher: 'teacher@example.test', me: 'teacher@example.test', sheet: F.sampleSheet('https://example.test/start.html') });
['Stars.js', 'StarList.js', 'TeacherData.js', 'SetWorkRules.js', 'SetWork.js', 'Code.js', 'TestData.js'].forEach(f => vm.runInContext(fs.readFileSync(dir + f, 'utf8'), g, { filename: f }));
let n = 0; const test = (name, f) => { f(); n++; console.log('ok   ' + name); };
const J = x => JSON.parse(JSON.stringify(x)), S = g.CosmosSetWork, lists = g.setWorkLists_(), H = 3600000, D = 24 * H;
const T0 = Date.UTC(2027, 0, 11, 1);      // Mon 11 Jan 2027, 9 am in Malaysia
const R = (h, star, got, of, o) => Object.assign({ id: 'r' + h + star, t: T0 + h * H, star, kind: 'Star check', got, of, auto: true }, o);
const st = (task, results, o) => J(S.status({ task, t: T0, due: (o || {}).due || '' }, Object.assign({ route: '4PH1', target: 6, results: results || [], acts: [] }, o), T0 + ((o || {}).now || 240) * H, lists, g.CosmosStars));
const plus = l => g.COSMOS_STARS.filter(s => s.route === '4PH1')[l || 0].id;

test('Google\'s copy of the rules is up to date', () => {
  const made = fs.readFileSync(dir + 'SetWorkRules.js', 'utf8').split('\n').slice(1).join('\n'), from = fs.readFileSync(path.join(__dirname, '../../mockups/lightkeeper/set-work.js'), 'utf8').replace(/^if \(typeof module.*\n/m, '');
  assert.equal(made, from, 'run node hub/tools/make-set-work.js');
});
test('only real work can be set', () => {
  const ok = x => S.clean(x, lists);
  assert.deepEqual(J(ok({ type: 'quiz', star: 'S1', junk: 1 })), { type: 'quiz', star: 'S1' }); assert(ok({ type: 'quiz', star: 'K8' })); assert(!ok({ type: 'sim', star: 'K8' })); assert(!ok({ type: 'quiz', star: 'S999' }));
  assert(ok({ type: 'activity', act: 'cards', topic: 7 })); assert(!ok({ type: 'activity', act: 'constructor', topic: 7 })); assert(!ok({ type: 'activity', act: 'practical', topic: 7 })); assert(!ok({ type: 'activity', act: 'cards', topic: 9 }));
  assert(ok({ type: 'exam', topics: [7, 2], marks: 20, seed: 'setab12cd' })); assert(!ok({ type: 'exam', topics: [7, 7], marks: 20, seed: 'setab12cd' })); assert(!ok({ type: 'exam', topics: [7], marks: 5, seed: 'setab12cd' })); assert(!ok({ type: 'exam', topics: [7], marks: 20, seed: 'ab12cd' }));
  assert(ok({ type: 'paper', paper: Object.keys(lists.papers)[0] })); assert(!ok({ type: 'paper', paper: 'IG-PH-1P-9999' })); assert(!ok({ type: 'paper', paper: 'toString' }));
  assert(ok({ type: 'stars', n: 2, topic: 0 })); assert(!ok({ type: 'stars', n: 0, topic: 0 })); assert(!ok(null));
});
test('a quiz counts once it is finished after it was set, whatever the score, and the first score shows', () => {
  const q = { type: 'quiz', star: 'S1' };
  assert.deepEqual(st(q), { state: 'todo', over: false }); assert.equal(st(q, [R(-1, 'S1', 10, 10)]).state, 'todo'); assert.equal(st(q, [R(1, 'S2', 10, 10)]).state, 'todo');
  assert.deepEqual(st(q, [R(5, 'S1', 9, 10), R(1, 'S1', 0, 10)]), { state: 'done', t: T0 + H, got: 0, of: 10 });
  assert.equal(st(q, [R(1, 'S1', 5, 10, { kind: 'Lab check' })]).state, 'done'); assert.equal(st({ type: 'sim', star: 'S1' }, [R(1, 'S1', 5, 10)]).state, 'todo'); assert.equal(st({ type: 'sim', star: 'S1' }, [R(1, 'S1', 5, 10, { kind: 'Lab check' })]).state, 'done');
});
test('the due date lasts to midnight in Malaysia, and late work counts as late', () => {
  const q = { type: 'quiz', star: 'S1' }, due = '2027-01-12';      // ends 39 hours after T0
  assert.equal(st(q, [R(38.9, 'S1', 5, 10)], { due }).state, 'done'); assert.equal(st(q, [R(39, 'S1', 5, 10)], { due }).state, 'late');
  assert.equal(st(q, [], { due, now: 38 }).over, false); assert.equal(st(q, [], { due, now: 39 }).over, true); assert.equal(S.day('2027-02-30'), '');
});
test('a set test is one sitting of that test, at least half answered', () => {
  const x = { type: 'exam', topics: [2, 7], marks: 20, seed: 'setab12cd' }, p = (h, s, got, of, end) => R(h, s, got, of, { kind: 'Topic review', part: 'Paper TEST-2-7-20-setab12cd timed' + (end || '') });
  assert.deepEqual(st(x, [p(2, 'S17', 4, 8), p(2, 'S52', 6, 12)]), { state: 'done', t: T0 + 2 * H, got: 10, of: 20 });
  assert.equal(st(x, [p(2, 'S17', 1, 20, ' few')]).state, 'todo'); assert.equal(st(x, [p(2, 'S17', 9, 20, ' late early')]).state, 'done');
  assert.equal(st(Object.assign({}, x, { seed: 'setzzzzzz' }), [p(2, 'S17', 4, 20)]).state, 'todo');
  assert.equal(st({ type: 'paper', paper: 'IG-PH-1P-2306' }, [R(1, 'S1', 40, 110, { kind: 'Topic review', part: 'Paper IG-PH-1P-2306 paused' })]).state, 'done');
});
test('activities: a round of flashcards has to be finished; notes only opened', () => {
  const a = (act, how, o) => Object.assign({ t: T0 + H, act, how, topic: 7 }, o), on = (x, l) => st(Object.assign({ type: 'activity', topic: 7 }, x), [], { acts: l }).state;
  assert.equal(on({ act: 'cards' }, [a('cards', 'opened')]), 'todo'); assert.equal(on({ act: 'cards' }, [a('cards', 'finished')]), 'done'); assert.equal(on({ act: 'notes' }, [a('notes', 'opened')]), 'done'); assert.equal(on({ act: 'notes' }, [a('notes', 'opened', { topic: 6 })]), 'todo');
  assert.equal(on({ act: 'practical', item: 'half-life' }, [a('practical', 'opened', { item: 'density' })]), 'todo');
});
test('light 2 new stars: only ones not lit before, by the site\'s own rule', () => {
  const x = { type: 'stars', n: 2, topic: 0 };
  assert.deepEqual(st(x, [R(-50, 'S1', 8, 10), R(1, 'S1', 10, 10), R(2, 'S2', 4, 10), R(3, 'S3', 5, 10)]), { state: 'todo', over: false, have: 1, need: 2 });
  assert.deepEqual(st(x, [R(3, 'S3', 5, 10), R(9, 'S2', 6, 10), R(2, 'S2', 4, 10), R(12, 'K8', 9, 10)]), { state: 'done', t: T0 + 9 * H, have: 3, need: 2 });
  assert.equal(st(x, [R(-50, 'S1', 3, 10), R(1, 'S1', 7, 10), R(60, 'S2', 7, 10)], { due: '2027-01-12' }).state, 'late');
  assert.equal(st({ type: 'stars', n: 1, topic: 9 }, [R(1, 'S1', 9, 10)]).state, 'todo'); assert.equal(st({ type: 'stars', n: 1, topic: 9 }, [R(1, 'K1', 9, 10)]).state, 'done');
  const seven = g.COSMOS_STARS.filter(s => s.t === 7).map(s => s.id); assert.equal(st({ type: 'stars', n: 2, topic: 7 }, seven.map(s => R(-9, s, 9, 10))).state, 'none'); assert.equal(st({ type: 'stars', n: 2, topic: 7 }, seven.slice(1).map(s => R(-9, s, 9, 10)).concat(R(1, seven[0], 6, 10))).state, 'done');
});
test('nothing is asked of a student that isn\'t on their course', () => {
  assert.equal(st({ type: 'quiz', star: plus() }, [], { route: '4SD0' }).state, 'none'); assert.equal(st({ type: 'paper', paper: 'IG-PH-2P-2306' }, [], { route: '4SD0' }).state, 'none');
  assert.equal(st({ type: 'stars', n: 1, topic: 0 }, [R(1, plus(), 9, 10)], { route: '4SD0' }).state, 'todo');
});

/* the tab */
const T = 'teacher@example.test', as = e => F.as(e), tab = () => F.sheet('Set work').rows, list = () => JSON.parse(g.api_setWork()).work;
g.setupCosmos(); const kids = g.students_(), cls = [...new Set(kids.map(k => k.cls))].sort(), kid = kids.filter(k => k.cls === cls[0])[0];
test('switched off: nothing can be set, nothing is given to students, no tab is made', () => {
  assert.throws(() => g.api_setWorkAdd({ type: 'quiz', star: 'S1' }, [cls[0]], ''), /switched off/); assert.throws(() => g.api_setWork(), /switched off/); assert.equal(g.setWorkFor_(kid), null); assert(!F.sheet('Set work'));
});
test('switched on: one row a class, the same test for each, and only that class gets it', () => {
  F.sheet('Config').rows.push(['Teachers can set work', 'Yes', '']); F.dropCache();
  g.api_setWorkAdd({ type: 'exam', topics: [7], marks: 20 }, cls.slice(0, 2), '2027-01-15'); assert.equal(tab().length, 3); const l = list(); assert.equal(l.length, 2); assert.equal(l[0].task.seed, l[1].task.seed); assert.equal(l[0].piece, l[1].piece); assert.notEqual(l[0].id, l[1].id);
  assert.equal(l[0].due, '2027-01-15'); assert(l.every(p => p.students.length && p.students.every(s => s.state === 'todo'))); assert(!JSON.stringify(l).includes('@'));
  assert.equal(g.setWorkFor_(kid).length, 1); assert.deepEqual(Object.keys(g.setWorkFor_(kid)[0]).sort(), ['due', 'id', 't', 'task', 'words']); assert.equal(g.setWorkFor_({ cls: 'No such' }).length, 0); assert.equal(g.setWorkFor_({ cls: '' }).length, 0);
});
test('copy to another class, a new date, take off and put back', () => {
  g.api_setWorkAdd({ type: 'stars', n: 2, topic: 0 }, [cls[0]], ''); const p = list().find(x => x.task.type === 'stars');
  g.api_setWorkCopy(p.id, cls.slice(0, 2), '2027-02-01'); let two = list().filter(x => x.piece === p.piece); assert.equal(two.length, 2); assert.equal(two.find(x => x.cls === cls[0]).due, ''); assert.equal(two.find(x => x.cls === cls[1]).due, '2027-02-01');
  g.api_setWorkChange(p.id, { due: '2027-03-01' }); assert.equal(list().find(x => x.id === p.id).due, '2027-03-01'); g.api_setWorkChange(p.id, { due: '' }); assert.equal(list().find(x => x.id === p.id).due, '');
  const rows = tab().length; g.api_setWorkChange(p.id, { removed: true }); assert(!list().some(x => x.id === p.id)); assert.equal(g.setWorkFor_(kid).length, 1); assert.equal(tab().length, rows); assert.throws(() => g.api_setWorkCopy(p.id, [cls[1]], ''), /removed/); g.api_setWorkChange(p.id, { removed: false }); assert.equal(g.setWorkFor_(kid).length, 2);
});
test('done shows for the teacher from work saved in the usual way', () => {
  g.api_setWorkAdd({ type: 'quiz', star: 'S1' }, [cls[0]], ''); as(kid.email); const key = g.api_start().student.key; const e = { id: 'ev-setwork1', type: 'result', t: Date.now(), star: 'S1', kind: 'Star check', got: 7, of: 10, auto: true };
  assert.equal(g.api_save([e], null, key).saved.length, 1); as(T); const s = list().find(x => x.task.type === 'quiz').students, me = s.find(x => x.id === key); assert.equal(me.state, 'done'); assert.equal(me.got + '/' + me.of, '7/10'); assert.equal(s.filter(x => x.state === 'done').length, 1);
});
test('students can\'t set, see or change it, and bad requests are refused', () => {
  as(kid.email); [() => g.api_setWork(), () => g.api_setWorkAdd({ type: 'quiz', star: 'S1' }, [cls[0]], ''), () => g.api_setWorkCopy('x', [cls[0]], ''), () => g.api_setWorkChange('x', { removed: true })].forEach(f => assert.throws(f, /teachers/)); as(T);
  assert.throws(() => g.api_setWorkAdd({ type: 'quiz', star: 'S1' }, ['11Z'], ''), /not in the Students/); assert.throws(() => g.api_setWorkAdd({ type: 'quiz', star: 'S1' }, [], ''), /Choose/); assert.throws(() => g.api_setWorkAdd({ type: 'nope' }, [cls[0]], ''), /can't be set/); assert.throws(() => g.api_setWorkAdd({ type: 'quiz', star: 'S1' }, [cls[0]], '2027-02-30'), /not a date/);
});
test('a row for one student is ignored for now, and headings can be moved', () => {
  const was = list().length, r = tab()[1].slice(); r[0] = 'one-kid'; r[3] = kid.email; tab().push(r); assert.equal(list().length, was); const i = r.length - 1; tab().forEach(x => x.reverse()); assert.equal(list().length, was); g.api_setWorkAdd({ type: 'quiz', star: 'S2' }, [cls[0]], ''); assert.equal(list().length, was + 1); assert(i);
});
console.log(n + ' tests passed');
