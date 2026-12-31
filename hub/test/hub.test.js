/* Tests for the hub's Google side and star rules. Run: node hub/test/hub.test.js */
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const F = require('./fake-google.js'), dir = path.join(__dirname, '../script/');
const g = { console, Math, Date, JSON }; vm.createContext(g);
F.install(g, { teacher: 'teacher@example.test', me: 'teacher@example.test', sheet: F.sampleSheet('https://example.test/start.html') });
['Stars.js', 'StarList.js', 'TeacherData.js', 'Code.js', 'TestData.js', 'Timing.js'].forEach(f => vm.runInContext(fs.readFileSync(dir + f, 'utf8'), g, { filename: f }));
let n = 0; const test = (name, f) => { f(); n++; console.log('ok   ' + name); };
const J = x => JSON.parse(JSON.stringify(x)), D = 86400000, id = () => 'ev-' + Math.random().toString(36).slice(2, 14);
const T0 = Date.UTC(2026, 11, 1, 2), R = (day, got, of, o) => Object.assign({ id: id(), t: T0 + day * D, star: 'S1', kind: 'Star check', got, of, auto: true }, o);
const at = (l, day, target) => g.CosmosStars.star(l, target || 6, T0 + day * D);
// the teacher view: every class, and one student's page (opened with their code, as the page does)
const classes = () => JSON.parse(g.api_classes(-1)).classes, kids = () => classes().flatMap(c => c.students), page = e => JSON.parse(g.api_studentPage(g.key_(e)));
// as the page does it: with the key of whoever the page was opened for
const save = (ev, as) => { let k; try { k = g.api_start(as).student.key; } catch (e) {} return g.api_save(ev, as, k); };
g.setupCosmos();

// T0 is 10:00 in Malaysia; stars fade at midnight there
test('star rules: one scale, 0 nebula, 1 to 4 protostar, 5 to 8 igniting, 9 or 10 main sequence, for every target grade', () => {
  const stages = (of, target, kind) => Array.from({ length: of + 1 }, (_, i) => at([R(0, i, of, { kind })], .1, target).stage).join('');
  for (const t of [undefined, 1, 4, 6, 9]) for (const kind of ['Star check', 'Lab check', 'Diagnostic test', 'Teacher exam']) { assert.equal(stages(10, t, kind), /Teacher/.test(kind) ? '01111222222' : /Diagnostic/.test(kind) ? '00000000003' : '01111222233'); assert.equal(stages(5, t, kind), /Diagnostic/.test(kind) ? '000003' : '011222'); }      // a check of ten or a full diagnostic reaches the top
  const z = at([R(0, 0, 5)], .1); assert.deepEqual([z.stage, z.tries, z.pct], [0, 1, 0]);
  assert.equal(at([R(0, 5, 10), R(1, 0, 10)], 1.1).stage, 2); assert.equal(at([R(0, 1, 10), R(1, 0, 10)], 1.1).stage, 1);      // never drops a stage
});
test('star rules: the test in a simulation is the check: raises, renews, sets back, and always counts', () => {
  const Q = (d, got, of) => R(d, got, of, { kind: 'Lab check' }), l = [Q(0, 9, 10)];
  assert.deepEqual([at(l.concat(Q(1, 8, 10)), 1.1).fading, at(l.concat(Q(1, 8, 10)), 1.1).gap], [false, 3]); assert.equal(at(l.concat(Q(1, 7, 10)), 1.1).fading, true);
  assert.equal(at([R(0, 1, 10), R(.01, 2, 10), Q(.02, 10, 10)], .1).stage, 3);
});
test('star rules: a quick check makes a main-sequence star once its check has reached 5 out of 10, only with all five right, and only on a later day than its check', () => {
  const up = (first, ...l) => at([R(0, first, 10), ...l], 3).stage;
  assert.equal(up(5, R(1, 5, 5)), 3); assert.equal(up(4, R(1, 5, 5)), 1); assert.equal(up(0, R(1, 5, 5)), 1); assert.equal(up(4, R(1, 6, 10), R(2, 5, 5)), 3); assert.equal(up(6, R(1, 3, 10), R(2, 5, 5)), 3);
  assert.equal(up(5, R(1, 4, 5)), 2); assert.equal(up(5, R(.1, 5, 5)), 2); assert.equal(at([R(0, 5, 5), R(1, 5, 5)], 1.1).stage, 2);      // no check of ten yet
  assert.deepEqual([at([R(0, 5, 10)], .1).quick, at([R(0, 5, 10)], 1).quick, at([R(0, 9, 10)], .1).quick, at([R(0, 9, 10)], 1).quick], [false, true, false, true]);
});
test('star rules: stars the diagnostic test makes main-sequence have their first review 7 to 12 days later, at most 3 on one day, then 1 month', () => {
  const days = {}; for (let i = 1; i <= 16; i++) { const r = R(0, 3, 3, { star: 'S' + i, kind: 'Diagnostic test' }), s = at([r], .1); assert.equal(s.stage, 3); const d = s.passes[0].days; days[d] = (days[d] || 0) + 1; assert.equal(at([r, R(d, 4, 5, { star: 'S' + i })], d + .1).gap, 30); }
  assert.deepEqual(Object.keys(days), ['7', '8', '9', '10', '11', '12']); assert.ok(Math.max(...Object.values(days)) <= 3);
});
test('star rules: a star tried with nothing right is offered as one to learn, not as new', () => {
  const S = g.CosmosStars, st = [1, 2].map(i => ({ id: 'S' + i, t: 1, pts: [] })), next = l => J(S.nextSteps(st, S.all(st, l, {}, 6, T0 + D), T0 + D)).map(x => x.star + x.kind + x.why).join(' ');
  assert.equal(next([R(0, 0, 10)]), 'S1learnweak S2checknew'); assert.equal(next([R(0, 2, 3, { kind: 'Diagnostic test' })]), 'S1checknew S2checknew');
});
test('star rules: half ignites, 90% reaches the main sequence in one pass', () => {
  assert.equal(at([], 0).stage, 0); assert.equal(at([R(0, 3, 10)], 1).stage, 1); assert.equal(at([R(0, 5, 10)], 1).stage, 2);
  assert.equal(at([R(0, 8, 10)], 1).stage, 2); assert.equal(at([R(0, 9, 10)], .1).stage, 3); assert.equal(at([R(0, 9, 10, { miss: ['P1.13'] })], .1).stage, 3);
  assert.equal(at([R(0, 5, 10), R(3, 9, 10)], 3.1).stage, 3); assert.equal(at([R(0, 3, 3)], .1).stage, 2);
});
test('star rules: a main-sequence star fades after 1 day, then 3 and 7 days, 1, 3 and 6 months and 1 year', () => {
  const l = [R(0, 9, 10)]; assert.equal(at(l, .5).fading, false); assert.equal(at(l, .6).fading, true); assert.equal(at(l, 90).stage, 3);
  let day = 0; for (const g of [1, 3, 7, 30, 90, 180, 365, 365]) { assert.equal(at(l, day + .1).gap, g); assert.equal(at(l, day + g - 1).fading, false); assert.equal(at(l, day + g).fading, true); day += g; l.push(R(day, 4, 5)); }
  assert.equal(at([R(0, 5, 10)], 300).fading, false);
});
test('star rules: a review needs 4 out of 5; a failed one goes back one gap and stays a main-sequence star', () => {
  const l = [R(0, 9, 10), R(1, 4, 5), R(4, 5, 5)]; assert.equal(at(l, 4.1).gap, 7);
  let s = at(l.concat(R(11, 3, 5)), 11.1); assert.deepEqual([s.stage, s.fading, s.gap], [3, true, 3]);
  s = at(l.concat(R(11, 3, 5), R(11.01, 1, 5), R(11.02, 4, 5)), 11.1); assert.deepEqual([s.fading, s.gap], [false, 7]);
  s = at([R(0, 9, 10), R(1, 0, 5), R(1.01, 4, 5)], 1.1); assert.deepEqual([s.fading, s.gap], [false, 1]);
  assert.deepEqual(J(at(l.concat(R(11, 3, 5), R(11.01, 5, 5)), 11.1).passes).map(p => p.days || 'back'), [1, 3, 7, 'back', 7]);
  assert.equal(at(l.concat(R(5, 5, 5)), 5.1).gap, 7);                 // before it fades: practice
  assert.equal(at(l.concat(R(5, 1, 5)), 5.1).fading, false);
});
test('star rules: reviewing late never changes the sequence', () => {
  const next = (...l) => { const s = at(l, l[l.length - 1].day + .1); return [s.fading, s.gap]; }, r = (day, got) => Object.assign(day ? R(day, got, 5) : R(0, 10, 10), { day });
  assert.deepEqual(next(r(0, 5), r(1, 4)), [false, 3]);                     // on time
  assert.deepEqual(next(r(0, 5), r(8, 4)), [false, 3]);                     // a week late
  assert.deepEqual(next(r(0, 5), r(31, 4)), [false, 3]);                    // a month late: still 3 days next, then 1 week
  assert.deepEqual(next(r(0, 5), r(31, 4), r(34, 4)), [false, 7]);
  assert.deepEqual(next(r(0, 5), r(31, 2)), [true, 1]); assert.deepEqual(next(r(0, 5), r(31, 2), r(32, 4)), [false, 1]);
  assert.deepEqual(next(r(0, 5), r(1, 4), r(4, 4), r(41, 2), r(41.1, 4)), [false, 7]);   // failed after a month: back one, then on one
});
test('star rules: no gap runs past the exam', () => {
  const l = [R(0, 9, 10), R(1, 5, 5), R(4, 5, 5), R(11, 5, 5)], f = (exam, day) => g.CosmosStars.star(l, 6, T0 + day * D, T0 + exam * D);
  assert.equal(f(36, 14).fading, false); assert.equal(f(36, 15).fading, true);      // 30 days would be day 41
  assert.equal(f(50, 40).fading, false); assert.equal(f(50, 41).fading, true);      // the usual gap fits
  assert.equal(f(20, 15).fading, false);                                            // under 3 weeks to go already
});
test('star rules: Home offers three fading stars a day, longest faded first', () => {
  const S = g.CosmosStars, st = [1, 2, 3, 4, 5].map(i => ({ id: 'S' + i, t: 1, pts: [] })), base = st.map((s, i) => R(9 - i, 9, 10, { star: s.id }));
  const offer = l => { const now = T0 + 20.2 * D; return J(S.nextSteps(st, S.all(st, l, {}, 6, now), now)).filter(x => x.kind === 'review').map(x => x.star); };
  assert.deepEqual(offer(base), ['S5', 'S4', 'S3']); assert.deepEqual(offer(base.concat(R(20, 5, 5, { star: 'S5' }))), ['S4', 'S3']);
});
test('star rules: two checks a day count, but reviews of a fading star always do', () => {
  assert.equal(at([R(0, 1, 10), R(.01, 2, 10), R(.02, 10, 10)], .1).stage, 1);
  assert.equal(at([R(0, 1, 10)], .1).full, false); assert.equal(at([R(0, 1, 10), R(.01, 2, 10)], .1).full, true); assert.equal(at([R(0, 1, 10), R(.01, 2, 10)], 1).full, false);
  assert.equal(at([R(0, 9, 10), R(1, 0, 5), R(1.01, 1, 5), R(1.02, 2, 5), R(1.03, 5, 5)], 1.1).fading, false);
});
test('star rules: a diagnostic test lights a star, makes a main-sequence one with all three right, and changes nothing with any wrong', () => {
  const x = (d, got, of) => R(d, got, of, { kind: 'Diagnostic test' });
  assert.equal(at([x(0, 3, 3)], .1).stage, 3); assert.equal(at([x(0, 3, 3)], 1).fading, false); assert.equal(at([x(0, 5, 5)], .1).stage, 3);
  const none = J(at([], .1)); for (const r of [x(0, 0, 3), x(0, 1, 3), x(0, 2, 3), x(0, 2, 2), x(0, 4, 5)]) assert.deepEqual(J(at([r], .1)), { ...none, tested: true });
  const lit = [R(0, 5, 10)]; assert.deepEqual(J(at(lit.concat(x(1, 0, 2)), 1.1)), { ...J(at(lit, 1.1)), tested: true });
  const old = [R(0, 9, 10), R(1, 4, 5)]; { const a = at(old.concat(x(4, 2, 3)), 4.1), b = at(old, 4.1); assert.deepEqual([a.stage, a.fading, a.failed, a.gap, a.due, a.passes.length], [b.stage, b.fading, b.failed, b.gap, b.due, b.passes.length]); }      // fading: stays due, no gap lost
  assert.deepEqual([at(old.concat(x(4, 3, 3)), 4.1).fading, at(old.concat(x(4, 3, 3)), 4.1).gap], [false, 7]);
  assert.equal(at([R(0, 1, 10), R(.01, 2, 10), x(.02, 3, 3)], .1).stage, 3); assert.equal(at([x(0, 2, 3), R(.01, 1, 10)], .1).full, false);
});
test('star rules: self-marked work never lights or raises a star, but can restore one; auto-marked needs 3 marks', () => {
  const x = (d, got, of, auto, part) => R(d, got, of, { kind: 'Exam question', auto, part });
  assert.equal(at([x(0, 6, 6, false, 'a')], 1).stage, 1); assert.equal(at([R(0, 5, 10), x(0, 6, 6, false, 'a')], 1).stage, 2);
  assert.equal(at([x(0, 2, 2, true, 'a')], 1).stage, 1);
  assert.equal(at([x(0, 2, 2, true, 'a'), x(1, 2, 2, true, 'b')], 2).stage, 2);
  assert.equal(at([x(0, 2, 2, true, 'a'), x(1, 2, 2, true, 'b'), x(1, 1, 1, true, 'c')], 1.1).stage, 2);
  assert.equal(at([x(0, 2, 2, true, 'a'), x(1, 2, 2, true, 'a')], 2).stage, 1);
  assert.equal(at([R(0, 9, 10), x(1, 4, 4, false, 'a')], 1.1).fading, false); assert.equal(at([R(0, 9, 10), x(.1, 0, 4, false, 'a')], .2).fading, false);
});
test('star rules: the question mix starts from the target, then follows the scores on that star', () => {
  const S = g.CosmosStars, m = (t, ...l) => S.mix(l.map(([got, of, kind], i) => R(i, got, of, { kind: kind || 'Star check' })).reverse(), t);
  assert.deepEqual([undefined, 1, 4, 5, 7, 8, 9].map(t => m(t)), ['middle', 'easier', 'easier', 'middle', 'middle', 'harder', 'harder']);
  assert.equal(m(4, [9, 10]), 'middle'); assert.equal(m(4, [9, 10], [5, 5]), 'harder'); assert.equal(m(4, [9, 10], [5, 5], [5, 5]), 'harder'); assert.equal(m(6, [5, 10]), 'middle'); assert.equal(m(6, [4, 10]), 'easier');
  assert.equal(m(9, [10, 10], [4, 10], [8, 10]), 'middle'); assert.equal(m(6, [3, 3]), 'middle'); assert.equal(m(6, [0, 6, 'Exam question']), 'middle'); assert.equal(m(1, [0, 5]), 'easier');
  for (const k of ['easier', 'middle', 'harder']) for (let n = 1; n <= 10; n++) assert.equal(S.mixOf(k, n).reduce((a, b) => a + b), n);
  assert.deepEqual(J([S.mixOf('easier', 10), S.mixOf('middle', 10), S.mixOf('harder', 10), S.mixOf('easier', 5), S.mixOf('middle', 5), S.mixOf('harder', 5)]), [[5, 4, 1], [3, 5, 2], [1, 5, 4], [3, 2, 0], [2, 2, 1], [1, 2, 2]]);
});
test('stretch questions: counted from the saved ids, each once by its latest answer', () => {
  const l = [R(1, 1, 2, { asked: [['S1-03#2', 1], ['S1-04', 1]] }), R(0, 1, 2, { asked: [['S1-03#1', 0], ['S1-09', 0]] }), R(2, 1, 1)];
  assert.deepEqual(J(g.CosmosStars.stretch(l, { S1: ['S1-03', 'S1-09'] })), { got: 1, of: 2 }); assert.deepEqual(J(g.CosmosStars.stretch(l)), { got: 0, of: 0 });
});

const A = 'aisha.test@example.test', B = 'ben.test@example.test';
test('a student only ever gets their own work, and cannot open another student or the class', () => {
  F.as(A); const d = J(g.api_start(null)); assert.equal(d.student.name, 'Aisha'); assert.ok(!JSON.stringify(d).includes('@'));
  assert.throws(() => g.api_start(B)); assert.throws(() => g.api_classes(), /teachers/); for (const x of [A, B]) assert.throws(() => g.api_studentPage(g.key_(x)), /teacher/i); assert.throws(() => g.api_taught('11A', { 1: false }), /teachers/); assert.throws(() => g.api_start(g.key_(B)), /Only teachers/);
  assert.throws(() => save([], B));
  F.as('stranger@example.test'); assert.throws(() => g.api_start(null), /not on the Cosmos list/); F.as(''); assert.throws(() => g.api_start(null), /sign in/);
});
test('saving: ratings, results and target come back; sending twice saves once', () => {
  F.as(A); const now = Date.now();
  const ev = [{ id: id(), t: now, type: 'rating', pts: ['P1.13', 'P1.14'], level: 4 }, { id: id(), t: now, type: 'result', kind: 'Star check', star: 'S1', got: 8, of: 10, miss: ['P1.14'] }, { id: id(), t: now, type: 'profile', target: 8 }];
  assert.equal(save(ev, null).saved.length, 3); const rows = F.sheet('CosmosLog').rows.length;
  assert.equal(save(ev, null).saved.length, 3); assert.equal(F.sheet('CosmosLog').rows.length, rows);
  const d = J(g.api_start(null)); assert.equal(d.ratings['P1.13'], 4); assert.equal(d.results[0].got, 8); assert.deepEqual(d.results[0].miss, ['P1.14']); assert.equal(d.student.target, 8);
  save([{ id: id(), t: now, type: 'rating', pts: ['P1.13'], level: 0 }], null); assert.equal(J(g.api_start(null)).ratings['P1.13'], undefined);
});
test('extra time: the amount is saved and given back, 25% unless set, and nonsense is ignored', () => {
  F.as(A); const put = pct => save([{ id: id(), t: Date.now(), type: 'profile', extra: true, extraPct: pct }], null), now = () => J(g.api_start(null)).student.extraPct;
  assert.equal(now(), 25); put(50); assert.equal(now(), 50); F.dropCache(); assert.equal(now(), 50); [0, 101, 12.5, '40', null].forEach(put); assert.equal(now(), 50); put(25); assert.equal(now(), 25);
});
test('test dates: saved with the topic, changed and removed without losing the old rows, past ones kept, nonsense refused', () => {
  F.as(A); const now = Date.now(), put = (o, t) => save([{ id: id(), t: t || now, type: 'test', test: 'a1', topic: 7, date: '2027-01-12', ...o }], null).saved.length, mine = () => J(g.api_start(null)).tests.map(x => [x.id, x.topic, x.date, x.gone]);
  const n = F.sheet('CosmosLog').rows.length; assert.deepEqual(mine(), []);
  assert.equal(put({}, now - 9000), 1); put({ date: '2027-01-14' }, now - 5000); put({ date: '2027-01-01' }, now - 8000); put({ test: 'b2', topic: 0, date: '2020-05-25' });
  const want = [['a1', 7, '2027-01-14', false], ['b2', 0, '2020-05-25', false]]; assert.deepEqual(mine(), want); F.dropCache(); assert.deepEqual(mine(), want);
  put({ date: '2027-01-14', gone: true }); assert.equal(mine()[0][3], true); assert.equal(F.sheet('CosmosLog').rows.length, n + 5);
  for (const o of [{ topic: 9 }, { topic: '7' }, { date: '2027-02-30' }, { date: '12 Jan' }, { date: '=NOW()' }, { test: '=1' }, { test: '' }]) assert.equal(put(o), 0);
  assert.equal(J(g.api_start(null)).results.filter(r => !r.star).length, 0); F.as(B); assert.deepEqual(mine(), []);
});
test('exam results a student adds: kept, changed, deleted, shown to the teacher, and never counted twice', () => {
  F.as(A); const now = Date.now(), day = n => { const d = new Date(now - n * 86400000); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); };
  const put = (o, t) => save([{ id: id(), t: t || now, type: 'exam', exam: 'ADD-abcdef1', name: 'Waves mock', paper: '', topic: 3, day: day(20), got: 24.5, of: 40, by: 'school', full: true, ...o }], null).saved.length, mine = () => J(g.api_start(null)).added.map(x => [x.id, x.name, x.got, x.of, x.by, x.gone]);
  const last = J(g.api_start(null)).results.length; assert.deepEqual(mine(), []); assert.equal(J(g.api_start(null)).student.added, true);
  assert.equal(put({}, now - 9000), 1); assert.equal(put({ got: 30 }, now - 5000), 1); put({ got: 1 }, now - 8000); put({ exam: 'ADD-abcdef2', name: '=Paper <b>1</b>', paper: 'IG-PH-1P-1906', by: 'self', topic: 0 });
  const want = [['ADD-abcdef1', 'Waves mock', 30, 40, 'school', false], ['ADD-abcdef2', '=Paper b1/b', 24.5, 40, 'self', false]]; assert.deepEqual(mine(), want); F.dropCache(); assert.deepEqual(mine(), want); assert.equal(J(g.api_start(null)).results.length, last);
  put({ exam: 'ADD-abcdef2', gone: true, by: 'self' }); assert.equal(mine()[1][5], true);
  for (const o of [{ got: 41 }, { of: 0 }, { of: 301 }, { got: '30' }, { got: 1.3 }, { day: day(-3) }, { day: '2026-02-30' }, { day: '2019-05-01' }, { name: '' }, { name: { a: 1 } }, { by: 'me' }, { exam: 'x' }, { topic: 9 }, { paper: '../x' }, { full: 1 }]) assert.equal(put(o), 0, JSON.stringify(o));
  put({ gone: true }); F.as(B); assert.deepEqual(mine(), []);
  const u = g.empty_(), s = { email: A, name: 'Aisha', cls: 'x', route: '4PH1' }, x = (k, d, o) => { u.added[k] = { at: 1, name: k, paper: '', topic: 0, day: day(d), got: 20, of: 40, by: 'self', full: true, gone: false, ...o }; };
  x('self', 21); x('school', 24, { by: 'school' }); x('far', 40); x('other', 20, { got: 22, by: 'school', full: false });  x('notes', 60, { full: false }); x('short', 60, { of: 29 }); x('gone', 60, { gone: true });
  const e = J(g.forTeacher_(s, 'Aisha', u, [], [{ id: 'E1', name: 'Mock', t: now - 20 * 86400000, got: 15, of: 25 }, { id: 'E1', name: 'Mock', t: now - 20 * 86400000, got: 5, of: 15 }]).exams);
  assert.deepEqual(e.map(x => [x.name, x.counts]), [['Mock', true], ['self (added by the student, self-marked)', true], ['school (added by the student, marked at school; not counted, as you have the same result)', false], ['far (added by the student, self-marked)', true], ['other (added by the student, marked at school)', true], ['notes (added by the student, self-marked)', false], ['short (added by the student, self-marked)', false]]);
  const old = g.empty_(); delete old.added; assert.deepEqual(J(g.start_(s, old, [], '', false, null)).added, []); assert.equal(g.forTeacher_(s, 'Aisha', old, [], []).exams.length, 0);      // a copy made before the update
});
test('a student\'s website inside the teacher view: only for teachers, and with that student\'s work', () => {
  const was = F.files; F.files = { Index: '<!DOCTYPE html><html><head><meta charset="utf-8"></head>' }; F.as(B); assert.throws(() => g.api_site(g.key_(A)), /for teachers/);
  F.as('teacher@example.test'); assert.ok(g.api_site(g.key_(A)).startsWith('<!DOCTYPE html><html><head><script>window.COSMOS_VERSION=' + g.VERSION + ';window.COSMOS_AS="' + g.key_(A) + '";')); assert.ok(g.doGet({ parameter: { student: g.key_(A) } }).html.includes('window.COSMOS_AS="' + g.key_(A) + '"')); for (const x of [null, '', '<b>', A]) assert.throws(() => g.api_site(x)); F.files = was;
});
test('finished lessons: star and date only, each time kept, never a result or a stage', () => {
  F.as(A); const L = F.sheet('CosmosLog').rows, t = Date.now(), put = (star, at, o) => save([{ id: id(), t: at, type: 'lesson', star, ...o }], null).saved.length, d = () => J(g.api_start(null)), n = d().results.length;
  assert.equal(put('S55', t - 9000, { answers: ['x'] }), 1); assert.equal(put('S55', t), 1); assert.equal(put('S54', t), 1); assert.equal(put('S999', t), 0); assert.ok(!JSON.stringify(L.slice(-3)).includes('answers'));
  const want = [['S55', t - 9000], ['S55', t], ['S52', t]], got = () => d().learned.map(x => [x.star, x.t]); assert.deepEqual(got(), want); F.dropCache(); assert.deepEqual(got(), want); assert.equal(d().results.length, n);
  F.as(B); assert.deepEqual(d().learned, []); assert.equal(put('S66', t), 0);
});
test('exam questions to come back to: part, star, who flagged it, marks and when cleared; the newest counts, and marks and stages stay as they were', () => {
  F.as(A); const t = Date.now(), d = () => J(g.api_start(null)), was = d(), put = (l, at) => save([{ id: id(), t: at || t, type: 'flag', list: l }], null).saved.length, f = { part: 'IG-PH-1P-2001-Q3ciii', star: 'S15', by: 'site', t: t - 1000, got: 1, of: 4, done: null };
  assert.deepEqual(was.flags, []); const n = F.sheet('CosmosLog').rows.length;
  assert.equal(put([{ ...f, answer: 'their words' }, { ...f, part: 'Q2', by: 'student', got: null, of: null }, { ...f, part: 'Q3', star: 'S999' }, { ...f, part: '<b>' }, { ...f, part: 'Q4', t: 5 }, { ...f, part: 'Q5', done: 'x' }]), 1);
  assert.equal(F.sheet('CosmosLog').rows.length, n + 1); assert.doesNotMatch(JSON.stringify(F.sheet('CosmosLog').rows[n]), /their words/);
  assert.equal(put([{ ...f, done: t }], t + 1), 1); assert.equal(put([f], t - 500), 1);
  for (const quick of [true, false]) { if (!quick) F.dropCache(); const now = d(); assert.deepEqual(now.flags.map(x => [x.part, x.star, x.by, x.t, x.got, x.of, x.done]), [[f.part, 'S15', 'site', t - 1000, 1, 4, t], ['Q2', 'S15', 'student', t - 1000, null, null, null]]); assert.deepEqual(now.results, was.results); }
});
test('the year a student sits their exams: a whole year from 2026 to 2040, the newest wins, and it changes nothing else', () => {
  F.as(A); const t = Date.now(), put = (y, at) => save([{ id: id(), t: at || t, type: 'profile', examYear: y }], null).saved.length, now = () => J(g.api_start(null)).student, was = now(), rows = () => F.sheet('CosmosLog').rows.length, n = rows();
  assert.equal(was.examYear, null); put(2025); put('2028'); put(2041); put(2028.5); assert.equal(rows(), n); put(2028); put(2027, t - 9); assert.equal(now().examYear, 2028); F.dropCache(); assert.deepEqual({ ...now(), examYear: null }, was);
});
test('why marks were lost: part, star, one of three reasons and the date; the newest counts, and marks and stages stay as they were', () => {
  F.as(A); const t = Date.now(), put = o => save([{ id: id(), t: o.t || t, type: 'lost', list: [{ star: 'S51', part: 'IG-PH-1P-2506-Q7a', why: 'knowledge', ...o }] }], null).saved.length, d = () => J(g.api_start(null)), was = d().results;
  assert.equal(put({ answer: 'their words' }), 1); assert.equal(put({ t: t - 5000, why: 'application' }), 1); assert.deepEqual(d().lost.map(x => x.why), ['knowledge']); assert.equal(put({ why: 'technique', by: 'site' }), 1); assert.equal(d().lost[0].by, 'site'); assert.equal(put({ why: 'technique', by: '<b>' }), 1);
  for (const bad of [{ why: 'lazy' }, { part: '<b>' }, { star: 'S999' }]) assert.equal(put(bad), 0);
  for (const quick of [true, false]) { if (!quick) F.dropCache(); assert.deepEqual(d().lost, [{ part: 'IG-PH-1P-2506-Q7a', star: 'S51', why: 'technique', by: 'student', fix: '', t }]); }
  assert.equal(put({ t: t + 1, why: '' }), 1); assert.equal(put({ t: t - 1 }), 1); assert.equal(d().lost[0].why, '');
  // a whole paper is one row; a correction still to do needs no reason; one bad entry doesn't stop the rest
  const n = F.sheet('CosmosLog').rows.length, many = [{ part: 'Q1', star: 'S51', why: 'technique', by: 'site', fix: 'to do' }, { part: 'Q2', star: 'S52', why: '', by: 'site', fix: 'to do' }, { part: 'Q3', star: 'S51', why: '', fix: 'my words' }, null];
  assert.equal(save([{ id: id(), t: t + 2, type: 'lost', list: many }], null).saved.length, 1); assert.equal(F.sheet('CosmosLog').rows.length, n + 1); assert.deepEqual(d().lost.slice(1).map(x => [x.part, x.why, x.by, x.fix]), [['Q1', 'technique', 'site', 'to do'], ['Q2', '', 'site', 'to do']]);
  assert.equal(put({ t: t + 3, part: 'Q2', star: 'S52', why: '', by: 'site', fix: 'done' }), 1); assert.equal(d().lost[2].fix, 'done');
  assert.deepEqual(d().results, was); assert.ok(!JSON.stringify(F.sheet('CosmosLog').rows).includes('their words'));
});
test('history: every rating, target and result stays in the log with its own date', () => {
  F.as(B); const L = F.sheet('CosmosLog').rows, n = L.length, t = Date.now();
  [1, 3, 5].forEach((l, i) => save([{ id: id(), t: t - 5000 + i * 1000, type: 'rating', pts: ['P1.14'], level: l }, { id: id(), t: t - 5000 + i * 1000, type: 'profile', target: 4 + i }, { id: id(), t: t - 5000 + i * 1000, type: 'result', kind: 'Star check', star: 'S2', got: i, of: 10, auto: true }], null));
  const add = L.slice(n); assert.deepEqual(add.filter(r => r[4] === 'Rating').map(r => r[11]), [1, 3, 5]); assert.deepEqual(add.filter(r => r[4] === 'Profile').map(r => JSON.parse(r[12]).target), [4, 5, 6]); assert.deepEqual(add.filter(r => r[4] === 'Star check').map(r => r[8]), [0, 1, 2]);
  assert.deepEqual(add.map(r => +new Date(r[3]) - t), [-5000, -5000, -5000, -4000, -4000, -4000, -3000, -3000, -3000]); L.splice(n); g.forgetCopies && (F.as('teacher@example.test'), g.forgetCopies());
});
test('saving: nonsense is refused and never reaches the Sheet', () => {
  F.as(B); const t = Date.now(), before = F.sheet('CosmosLog').rows.length, ok = { t, type: 'result', kind: 'Star check', star: 'S1', got: 1, of: 2 };
  const bad = [null, {}, { ...ok, id: 'x' }, { ...ok, id: id(), got: 5 }, { ...ok, id: id(), star: 'S999' }, { ...ok, id: id(), kind: 'Teacher exam' }, { ...ok, id: id(), part: '=IMPORTXML(1)' },
    { ...ok, id: '=HYPERLINK(1)' }, { id: id(), t, type: 'rating', pts: ['P1.13'], level: 9 }, { id: id(), t, type: 'profile', target: 12 }, { ...ok, id: id(), star: 'S66' }];
  assert.equal(save(bad, null).saved.length, 0); assert.equal(F.sheet('CosmosLog').rows.length, before);
  assert.throws(() => save(Array(101).fill({}), null));
});
test('core skills: saved and given back on their own, and never touch a star', () => {
  F.as(B); const t = Date.now(), sk = { t, type: 'result', kind: 'Skill test', star: 'S2.6', part: '8.3', got: 8, of: 8, auto: true }, x = id();
  const lit = () => { const u = page(B); return JSON.stringify([u.cols, u.exams]); };
  F.as('teacher@example.test'); const before = lit(); F.as(B); const res = J(g.api_start(null)).results.length;
  assert.equal(save([{ ...sk, id: x, pass: true }, { ...sk, id: id(), kind: 'Skill learn', part: '8.10' }], null).saved.length, 2);
  assert.equal(save([{ ...sk, id: id(), star: 'S26' }, { ...sk, id: id(), star: 'S5.1' }, { ...sk, id: id(), part: 'S26' }, { ...sk, id: id(), got: 9 }, { ...sk, id: id(), kind: 'Star check' }], null).saved.length, 0);
  const d = J(g.api_start(null)); assert.equal(d.results.length, res); assert.deepEqual(d.skills.map(s => [s.star, s.part, s.pass]), [['S2.6', '8.3', true], ['S2.6', '8.10', undefined]].map(a => J(a.map(v => v === undefined ? null : v)).map(v => v === null ? undefined : v)));
  assert.equal(F.sheet('CosmosLog').rows.find(r => r[1] === x)[5], ''); F.as('teacher@example.test'); assert.equal(lit(), before);
});
test('a teacher can try out made-up students but never saves as a real one', () => {
  F.sheet('Students').rows.push(['real@school.test', 'Real Person', '11A', 'Separate science', 'Y']); F.as('teacher@example.test');
  assert.equal(g.api_start('real@school.test').student.readOnly, true);
  assert.throws(() => save([{ id: id(), t: Date.now(), type: 'profile', target: 5 }], 'real@school.test'), /real student/);
  assert.equal(save([{ id: id(), t: Date.now(), type: 'profile', target: 5 }], B).saved.length, 1);
  F.sheet('Students').rows.pop();
});
test('the planner and half-finished quizzes: one row a student, the newest kept, checked, and never in the log or a teacher page', () => {
  F.as(A); const L = F.sheet('CosmosLog').rows.length, t = Date.now() - 9000, put = (o, t, s) => save([{ id: id(), t, type: 'kept', keep: s || JSON.stringify(o) }], null), mine = () => J(g.api_start(null)).kept;
  const val = () => JSON.parse(mine().s).v;
  assert.deepEqual(mine(), { t: 0, s: '' });
  assert.equal(put({ topic: 3, plan: { exams: [{ p: '<img src=x>' + 'y'.repeat(200) }] } }, t).saved.length, 1); assert.equal(mine().t, t); assert.ok(!/[<>]/.test(mine().s)); assert.equal(val().plan.exams[0].p.length, 80);
  put({ topic: 4 }, t + 5000); put({ topic: 5, len: 40 }, t + 1000); assert.deepEqual([val().topic, val().len, !!val().plan], [4, 40, true]);      // an older one from another laptop doesn't win, and other parts stay
  put({ plan: null }, t + 6000); assert.equal(val().plan, undefined);
  ['[1]', 'nonsense', '"=1+1"', JSON.stringify({ a: Array(2000).fill('x'.repeat(20)) })].forEach(x => assert.equal(put(null, Date.now(), x).refused.length, 1));
  F.as(B); put({ topic: 7 }, t); assert.equal(val().topic, 7); F.as(A); F.dropCache(); assert.equal(val().topic, 4);
  g.api_start(null); assert.equal(val().topic, 4);
  assert.equal(F.sheet('Planner').rows.length, 3); assert.equal(F.sheet('CosmosLog').rows.length, L);
  const P = F.sheet('Planner'), was = P.rows; F.dropCache(); Object.defineProperty(P, 'rows', { configurable: true, get() { throw new Error('damaged'); } });      // a damaged tab stops nothing else
  assert.equal(mine().s, ''); const both = save([{ id: 'kept-with-1', t: Date.now(), type: 'kept', keep: '{"len":20}' }, { id: 'kept-with-2', t, type: 'profile', target: 6 }], null); assert.deepEqual([J(both.saved), J(both.refused)], [['kept-with-2'], ['kept-with-1']]);
  F.as('teacher@example.test'); g.keepReady(); Object.defineProperty(P, 'rows', { configurable: true, writable: true, value: was }); F.dropCache();
  F.as('teacher@example.test'); assert.ok(!JSON.stringify(page(A)).includes('"topic":4')); g.keepReady(); F.as(A); assert.equal(val().topic, 4);
  F.as('teacher@example.test');
});
test('Double Award students have 64 stars, Physics 81', () => { const all = n => { const u = kids().find(s => s.name === n); return [1, 2, 3, 4, 5, 6, 7, 8].reduce((m, t) => m + u.cols['t' + t].total, 0); }; assert.deepEqual([all('Ben'), all('Aisha')], [64, 81]); });
test('a joined star: results already in the Sheet for S54 count for S52, and so does one sent late by an old page', () => {
  F.as(A); const L = F.sheet('CosmosLog').rows, mine = () => J(g.api_start(null)).results.filter(r => r.star === 'S52' && [x, y].includes(r.id)), x = id(), y = id(), z = id();
  save([{ id: z, t: Date.now() - 5000, type: 'result', kind: 'Star check', star: 'S51', got: 1, of: 10, auto: true }], null);
  const old = L[L.length - 1].slice(); old[1] = x; old[5] = 'S54'; old[8] = 9; old[12] = JSON.stringify({ miss: ['P7.9'], asked: [['S54-02#1', 0]] }); L.push(old); F.dropCache();
  assert.deepEqual(mine().map(r => [r.got, r.miss, r.asked]), [[9, ['P7.9'], [['S54-02#1', 0]]]]);
  assert.equal(save([{ id: y, t: Date.now(), type: 'result', kind: 'Star check', star: 'S54', got: 3, of: 10, auto: true }], null).saved.length, 1);
  assert.equal(L[L.length - 1][5], 'S52'); assert.equal(old[5], 'S54'); assert.equal(mine().length, 2); F.dropCache(); assert.equal(mine().length, 2);
  F.as('teacher@example.test'); const row = page(A); assert.ok(!JSON.stringify(row).includes('"S54"')); assert.equal(row.cols.t7.tried, 2); L.splice(-3); g.forgetCopies();
});
test('teacher marks from ExamMarks count towards topics, and an exam keeps its real total', () => {
  F.as('teacher@example.test'); const u = page(A), of = F.sheet('ExamQuestions').rows.slice(1).reduce((n, q) => n + q[2], 0), got = F.sheet('ExamMarks').rows.filter(r => r[1] === A).reduce((n, r) => n + r[3], 0);
  assert.deepEqual(u.exams.map(e => [e.name, e.got, e.of]), [['November test (made up)', got, of]]); assert.equal(u.cols.t1.teacher.of, 9);
  const q = F.sheet('ExamQuestions').rows, was = q[2][3]; q[2][3] = 'P1.7 P1.17'; assert.equal(page(A).cols.t1.teacher.of, 9); assert.deepEqual(J(g.examResults_()[A].map(r => r.total)), g.examResults_()[A].map(() => [got, of])); assert.ok(g.examResults_()[A].reduce((n, r) => n + r.of, 0) > of); q[2][3] = was;      // a question on two key ideas counts once
});
test('made-up class: builds once, with students at every point', () => {
  g.addTestData(); const rows = F.sheet('CosmosLog').rows.length; assert.ok(rows > 500); g.addTestData(); assert.equal(F.sheet('CosmosLog').rows.length, rows);
  const c = kids(); assert.ok(c.some(s => s.quiet) && c.some(s => !s.quiet) && c.some(s => s.grade) && c.some(s => s.cols.k1.state === 'judged')); assert.deepEqual(classes().map(x => [x.id, x.route, x.taught.length]), [['11A', '4PH1', 8], ['11B', '4PH1', 8]]); classes().forEach(x => assert.ok(x.students.every(s => s.cls === x.id)));
  console.log('     ' + rows + ' rows; ' + c.map(s => s.name + ' ' + (s.grade || '-') + ' ' + Object.values(s.cols).filter(x => x.state === 'judged').length).join(', '));
});
test('only the owner can run the set-up functions', () => {
  F.as(A); const n = F.sheet('CosmosLog').rows.length;
  assert.throws(() => g.setupCosmos(), /owner/); assert.throws(() => g.addTestData(), /owner/); F.as(''); assert.throws(() => g.addTestData(), /owner/);
  assert.equal(F.sheet('CosmosLog').rows.length, n);
});
test('a page opened for one student cannot save as another', () => {
  F.as(A); const k = g.api_start(null).student.key; F.as(B); const n = F.sheet('CosmosLog').rows.length;
  assert.throws(() => g.api_save([{ id: id(), t: Date.now(), type: 'profile', target: 4 }], null, k), /different person/);
  assert.throws(() => g.api_save([{ id: id(), t: Date.now(), type: 'profile', target: 4 }], null), /different person/);
  assert.equal(F.sheet('CosmosLog').rows.length, n);
});
test('work arriving late from another laptop never undoes newer work', () => {
  F.as(A); const now = Date.now(), e = o => Object.assign({ id: id() }, o);
  save([e({ t: now - 1000, type: 'rating', pts: ['P1.14'], level: 4 }), e({ t: now - 1000, type: 'profile', target: 8 })], null);
  save([e({ t: now - 9000, type: 'rating', pts: ['P1.14'], level: 1 }), e({ t: now - 9000, type: 'profile', target: 5 })], null);
  const look = () => { const d = J(g.api_start(null)); return [d.ratings['P1.14'], d.student.target]; };
  assert.deepEqual(look(), [4, 8]); F.dropCache(); assert.deepEqual(look(), [4, 8]);
});
test('the kept copy of a student and the full log always agree', () => {
  F.as(A); g.api_start(null); save([{ id: id(), t: Date.now(), type: 'result', star: 'S1', kind: 'Star check', got: 7, of: 10, auto: true, miss: ['P1.3'] }, { id: id(), t: Date.now(), type: 'rating', pts: ['P1.3'], level: 2 }], null);
  const pick = d => { d = J(d); delete d.now; return d; }, kept = pick(g.api_start(null)); F.dropCache(); assert.deepEqual(kept, pick(g.api_start(null)));
});
test('an old event sent again after many rows is not doubled, and a cache that fails loses nothing', () => {
  F.as(A); const x = { id: id(), t: Date.now(), type: 'result', star: 'S1', kind: 'Star check', got: 6, of: 10, auto: true }, n = () => J(g.api_start(null)).results.filter(r => r.id === x.id).length;
  save([x], null); assert.equal(n(), 1); g.LOOK_BACK = 0; save([x], null); g.LOOK_BACK = 3000; assert.equal(n(), 1); F.dropCache(); assert.equal(n(), 1);
  const real = g.CacheService, y = { ...x, id: id() }; g.CacheService = { getScriptCache() { throw new Error('Service error'); } };
  assert.equal(save([y], null).saved.length, 1); g.CacheService = real;
  assert.ok(F.sheet('CosmosLog').rows.some(r => r[1] === y.id)); save([{ ...x, id: id() }], null); assert.ok(J(g.api_start(null)).results.some(r => r.text === y.text));      // a copy that missed it is not used after the next save
});
test('rows changed by hand in the log reach the student', () => {
  F.as(A); const ev = () => ({ id: id(), t: Date.now(), type: 'result', star: 'S2', kind: 'Star check', got: 6, of: 10, auto: true }), x = ev(), y = ev(), got = i => J(g.api_start(null)).results.filter(r => r.id === i.id).map(r => r.got);
  save([x], null); assert.deepEqual(got(x), [6]); const L = F.sheet('CosmosLog').rows; L.pop(); F.as('teacher@example.test'); g.forgetCopies(); F.as(A); save([y], null); assert.deepEqual([got(x), got(y)], [[], [6]]);
  L[L.length - 1][8] = 9; F.as('teacher@example.test'); g.forgetCopies(); F.as(A); assert.deepEqual(got(y), [9]); assert.throws(() => g.forgetCopies(), /owner/);
});
test('ready work: right student only, never a teacher, never out of date, and safe inside the page', () => {
  const T = 'teacher@example.test', strip = d => { d = J(d); delete d.now; return d; }, slow = e => { F.dropCache(); F.as(e); return strip(g.api_start(null)); };
  const wantA = slow(A), wantB = slow(B); F.dropCache(); F.as(T); g.keepReady();
  const real = g.SpreadsheetApp; g.SpreadsheetApp = { getActiveSpreadsheet() { throw new Error('read the Sheet'); } };
  F.as(A); assert.deepEqual(strip(g.api_start(null)), wantA); F.as(B); assert.deepEqual(strip(g.api_start(null)), wantB); g.SpreadsheetApp = real;
  assert.equal(g.ready_(T), null); assert.equal(g.ready_(''), null); assert.equal(g.ready_('nobody@example.test'), null);
  F.as(T); assert.equal(J(g.api_start(null)).teacher, true); F.as('nobody@example.test'); assert.throws(() => g.api_start(null), /not on the Cosmos list/);
  // a copy made from an older look at the log, written after a save: not used
  F.as(A); const old = J(g.cacheGet_(g.FORMAT + 'work:' + A)), x = { id: id(), t: Date.now(), type: 'result', star: 'S1', kind: 'Star check', got: 9, of: 10, auto: true };
  save([x], null); assert.ok(J(g.ready_(A)).results.some(r => r.id === x.id)); g.cachePut_(g.FORMAT + 'work:' + A, old); assert.equal(g.ready_(A), null); assert.ok(J(g.api_start(null)).results.some(r => r.id === x.id));
  // a long history goes in pieces
  const big = { a: 'é'.repeat(70000) }; g.cachePut_('big', big); assert.deepEqual(J(g.cacheGet_('big')), big);
  F.files = { Index: 'the student page', Teacher: 'the teacher view' }; const m = J(g.cacheGet_(g.FORMAT + 'me:' + A)); m.student.name = '</script><b>x $& \u2028'; g.cachePut_(g.FORMAT + 'me:' + A, m);
  const h = g.doGet({ parameter: {} }).html; assert.equal(h.split('</script>').length, 2); assert.ok(!h.includes('\u2028')); assert.equal(JSON.parse(h.slice(h.indexOf('COSMOS_WORK=') + 12, h.indexOf(';</script>'))).student.name, '</script><b>x');
  F.as(T); { const t = g.doGet({ parameter: {} }).html; assert.ok(t.startsWith('<script>window.COSMOS_VERSION=' + g.VERSION + ';window.COSMOS_CLASSES={') && t.endsWith('</script>the teacher view')); } g.forgetCopies(); F.as(A); assert.equal(g.doGet({ parameter: {} }).html, '<script>window.COSMOS_VERSION=' + g.VERSION + ';</script>' + F.files.Index);
g.keepReady(); assert.equal(g.ready_(A), null);      // a student can't set it off
  F.as(''); g.keepReady(); assert.ok(g.ready_(A));
  // a save while the copies are being made: that student's older copy is not written, even if Google has dropped the note of their last row
  const y = { ...x, id: id() }; const readLog = g.readLog_;
  g.readLog_ = function () { const r = readLog.apply(null, arguments); g.readLog_ = readLog; F.as(A); save([y], null); F.as(''); return r; };
  F.as(''); g.keepReady(); g.CacheService.getScriptCache().removeAll([g.FORMAT + 'last:' + A]); assert.ok(J(g.ready_(A)).results.some(r => r.text === y.text));
  // a copy from other code never stops a save or a sign-in
  g.cachePut_(g.FORMAT + 'work:' + A, { rows: F.sheet('CosmosLog').rows.length, end: y.id, u: { end: y.id } }); const z = { ...x, id: id() };
  F.as(A); assert.deepEqual(J(save([z], null)).saved, [z.id]); F.dropCache(); assert.ok(J(g.api_start(null)).results.some(r => r.id === z.id));
});
test('saving does not fill the cache', () => {
  F.as(A); g.api_start(null); save([{ id: id(), t: Date.now(), type: 'rating', pts: ['P1.13'], level: 1 }], null); const n = F.cacheSize(); for (let i = 0; i < 20; i++) { save([{ id: id(), t: Date.now(), type: 'rating', pts: ['P1.13'], level: 1 + i % 5 }], null); }
  assert.equal(F.cacheSize(), n);
});
test('a repeat is spotted per student, not across students', () => {
  const x = { id: id(), t: Date.now(), type: 'rating', pts: ['P1.13'], level: 3 };
  F.as(A); save([x], null); F.as(B); save([x], null); F.dropCache(); assert.equal(J(g.api_start(null)).ratings['P1.13'], 3);
});
test('real Sheets: ways of saying inactive, surname first, marks that are not numbers, exams with no date', () => {
  const st = F.sheet('Students').rows, was = st[1].slice(); F.as('teacher@example.test');
  for (const no of ['N', 'No', false, 0, 'left']) { st[1][4] = no; assert.ok(!kids().some(s => s.name === 'Aisha')); }
  st[1] = was.slice(); st[1][1] = 'SMITH, Jo Ann'; assert.equal(J(g.api_start(A)).student.name, 'Jo'); st[1] = was;
  const m = F.sheet('ExamMarks').rows, old = m[1][3], ex = F.sheet('Exams').rows, d = ex[1][2];
  m[1][3] = 'absent'; assert.ok(page(A).exams.every(r => r.got >= 0)); m[1][3] = old;
  ex[1][2] = ''; assert.ok(!page(A).exams.some(e => /November/.test(e.name))); ex[1][2] = d;
  const h = F.sheet('ExamMarks').rows[0], w = h[3]; h[3] = 'Marks'; assert.throws(() => g.setupCosmos(), /ExamMarks: Mark/); h[3] = w;
});
test('answers: options and numbers kept in the Sheet, nothing in words, and never sent back to a student or a teacher', () => {
  const x = { id: id(), t: Date.now(), type: 'result', star: 'S1', kind: 'Star check', got: 1, of: 6, auto: true, asked: [['S1-01', 1, 'ZQ mass number'], ['S1-03#2', 0, 7], ['S1-04', 0, 'ZQ ' + 'long '.repeat(50)], ['S1-05', 1, { a: 1 }], ['S1-06', 0, '0.25 ZQ/s²'], ['<b>', 1], 'x', null] };
  const y = { ...x, id: id(), kind: 'Exam question', part: 'IG-Q1a', asked: undefined, ans: 'ZQ 4.2 m/s' };
  const z = { ...x, id: id(), kind: 'Topic review', part: 'Paper RAD-1 timed', asked: undefined, got: 3, of: 5, parts: [['2020-Jan-2P-7ai', 1, 2, 'ZQ 1'], ['2021-Jun-1P-3b', 2, 3], ['x', 3, 2], ['<b>', 1, 1]] };
  F.as(A); assert.deepEqual(J(save([x, y, z], null)).refused, []);
  const kept = [x, y, z].map(e => JSON.parse(F.sheet('CosmosLog').rows.find(r => r[1] === e.id)[12]));
  assert.deepEqual(kept[0].asked, [['S1-01', 1], ['S1-03#2', 0, '7'], ['S1-04', 0], ['S1-05', 1], ['S1-06', 0, '0.25 ZQ/s²']]);
  assert.equal(kept[1].ans, 'ZQ 4.2 m/s'); assert.deepEqual(kept[2].parts, [['2020-Jan-2P-7ai', 1, 2, 'ZQ 1'], ['2021-Jun-1P-3b', 2, 3]]);
  for (const quick of [true, false]) { if (!quick) F.dropCache(); const d = J(g.api_start(null)), f = e => d.results.find(r => r.id === e.id);
    assert.deepEqual(f(x).asked, [['S1-01', 1], ['S1-03#2', 0], ['S1-04', 0], ['S1-05', 1], ['S1-06', 0]]); assert.deepEqual(f(z).parts, [['2020-Jan-2P-7ai', 1, 2], ['2021-Jun-1P-3b', 2, 3]]); assert.ok(!JSON.stringify(d).includes('ZQ')); }
  F.as('teacher@example.test'); for (const seen of [g.api_classes(), page(A), g.api_start(A)]) assert.ok(!JSON.stringify(seen).includes('ZQ')); F.as(A);
});
test('saves that arrive together are written as one group, each once, and every copy stays right', () => {
  const rows = () => F.sheet('CosmosLog').rows, mk = (star, got) => ({ id: id(), t: Date.now(), type: 'result', star, kind: 'Star check', got, of: 10, auto: true }), people = J(g.students_()).map(s => s.email).slice(0, 12);
  people.forEach(e => { F.as(e); g.api_start(null); });
  // everyone but the last finds the lock taken; the last one writes them all
  const work = people.map((e, i) => [e, mk('S' + (i + 1), 5), mk('S1', 7)]), was = rows().length, seen = []; let writes = 0; const w0 = g.write_; g.write_ = l => { writes++; return w0(l); }; let n = 0; const rnd = Math.random; Math.random = () => (n++ % 200) / 200;
  const go = i => { if (i === work.length) return; const [e, ...ev] = work[i]; F.as(e); let first = true; const key = g.key_(e);
    F.lock = () => { if (first && i < work.length - 1) { first = false; go(i + 1); F.lock = () => { throw new Error('should have seen its note'); }; return false; } F.lock = null; return true; };
    F.as(e); seen.push(J(g.api_save(ev, null, key))); };
  go(0); F.lock = null; Math.random = rnd; g.write_ = w0;
  assert.equal(writes, 1); assert.equal(rows().length, was + 24); assert.ok(seen.every(r => r.saved.length === 2 && !r.refused.length)); assert.equal(new Set(rows().slice(was).map(r => r[1])).size, 24);
  assert.ok(rows().slice(was).every(r => r[0] instanceof Date && r[3] instanceof Date));
  const pick = d => { d = J(d); delete d.now; return d; };
  const quick = work.map(([e]) => { F.as(e); return J(g.ready_(e)); }); F.dropCache();
  work.forEach(([e, a, b], i) => { assert.ok([a, b].every(x => quick[i].results.some(r => r.id === x.id))); F.as(e); assert.deepEqual(pick(quick[i]).results, pick(g.api_start(null)).results); });
});
test('a save whose slot was lost, taken or never written still gets saved, and one group that fails does not stop a save', () => {
  const mk = () => ({ id: id(), t: Date.now(), type: 'result', star: 'S2', kind: 'Star check', got: 5, of: 10, auto: true }), has = x => F.sheet('CosmosLog').rows.filter(r => r[1] === x.id).length;
  F.as(A); let a = mk(), n = 0; F.lock = () => { if (n++ < 3) { F.dropCache(); return false; } return true; }; assert.deepEqual(J(save([a], null)).saved, [a.id]); assert.equal(has(a), 1);
  F.lock = null; const w = g.write_, b = mk(), c = mk(); g.CacheService.getScriptCache().put(g.SLOT + '7', JSON.stringify({ id: 'other', rows: [[{ ms: 1 }, c.id, B, { ms: 1 }, 'Star check', 'S2', '', '', 5, 10, 'site', '', '']] }));
  g.write_ = l => { if (l.length > 1) throw new Error('no'); return w(l); }; assert.deepEqual(J(save([b], null)).saved, [b.id]); g.write_ = w; assert.deepEqual([has(b), has(c)], [1, 0]);
  // the lock never comes free: nothing is said to be saved
  const now = g.Date.now; let t = now(); const d = mk(); F.lock = () => { t += 5000; return false; }; g.Date.now = () => t; assert.throws(() => save([d], null), /busy/); g.Date.now = now; F.lock = null; assert.equal(has(d), 0);
  assert.deepEqual(J(save([d], null)).saved, [d.id]); assert.equal(has(d), 1);
});
test('rows that go in just before Google fails: no copy without them is trusted, and trying again adds nothing twice', () => {
  F.as(A); g.api_start(null); const x = { id: id(), t: Date.now(), type: 'result', star: 'S3', kind: 'Star check', got: 5, of: 10, auto: true }, k = g.key_(A), real = g.SpreadsheetApp.flush;
  g.SpreadsheetApp.flush = () => { throw new Error('Service error'); }; assert.throws(() => g.api_save([x], null, k)); g.SpreadsheetApp.flush = real;
  g.CacheService.getScriptCache().removeAll([g.FORMAT + 'last:' + A]); assert.equal(g.ready_(A), null); let n = 0; F.lock = () => { if (!n++) throw new Error('Too many lock operations'); return true; };
  assert.deepEqual(J(g.api_save([x], null, k)).saved, [x.id]); F.lock = null; assert.equal(F.sheet('CosmosLog').rows.filter(r => r[1] === x.id).length, 1); assert.ok(J(g.api_start(null)).results.some(r => r.id === x.id));
});
test('feedback: its own tab, once each, never a formula, never holding work up, and for teachers to read', () => {
  const f = o => Object.assign({ id: id(), t: Date.now(), type: 'feedback', about: 'question', item: 'S51-03#2', name: 'Question 3 of 10, Atoms and isotopes', why: ['confusing', 'constructor'], text: '=HYPERLINK("x")', page: '/revision-hub/mockups/student/#run', screen: '1280 × 700' }, o);
  const a = f(), b = f({ about: 'general', why: [], text: 'more\nlabs', item: '' }), r = { id: id(), t: Date.now(), type: 'result', star: 'S1', kind: 'Star check', got: 1, of: 5, auto: true }, log = F.sheet('CosmosLog').rows.length;
  F.as(A); assert.deepEqual(J(save([a, r, b], null)), { saved: [r.id, a.id, b.id], refused: [] }); assert.deepEqual(J(save([a], null)).saved, [a.id]);
  assert.equal(F.sheet('CosmosLog').rows.length, log + 1); assert.equal(F.sheet('Feedback').rows.length, 3);
  const long = f({ item: '8.4/learn/3/1#' + 'Which cross is at 1.4 s, 6.8 m/s? '.repeat(2).slice(0, 60) }); save([long], null); assert.equal(F.sheet('Feedback').rows.pop()[5], long.item);
  for (const bad of [f({ why: [], text: ' ' }), f({ about: 'x' }), f({ id: '<b>' }), f({ t: 'x' })]) assert.equal(J(save([bad], null)).refused.length, 1);
  assert.equal(F.sheet('Feedback').rows.length, 3); assert.throws(() => g.api_feedback(), /teachers/); assert.throws(() => g.api_feedbackDone([a.id], true), /teachers/);
  F.as('teacher@example.test'); assert.throws(() => g.api_save([a], 'nobody@example.test'));
  let l = J(g.api_feedback()); assert.deepEqual(l.map(x => [x.id, x.why, x.done]), [[b.id, '', false], [a.id, 'Unclear', false]]); assert.equal(l[0].text, 'more\nlabs'); assert.ok(l[1].text[0] !== '=');
  g.api_feedbackDone([a.id], true); assert.deepEqual(J(g.api_feedback()).map(x => x.done), [false, true]); g.api_feedbackDone([a.id], false); assert.deepEqual(J(g.api_feedback()).map(x => x.done), [false, false]);
  // the tab can't be written: the work is still saved, and the note is kept by the website
  const s = g.saveFeedback_, real = g.FEEDBACK_HEAD; g.FEEDBACK_HEAD = null; F.as(A); const r2 = { ...r, id: id() }, c = f(); assert.deepEqual(J(save([c, r2], null)), { saved: [r2.id], refused: [c.id] }); g.FEEDBACK_HEAD = real;
});
test('answers: numbers with their units stay, anything with words in it goes', () => {
  for (const x of ['2', '0,3', '-,1', 'L2 F1', '4/2', '0.25 m/s', '1.6 × 10⁻¹⁹ C', '4200 J/kg °C', '7800 kg m⁻³', '2.4 × 10⁴ kg m/s', '4.2 × 10⁴ J/kg °C', '6.0 × 10⁻⁴ kg/m³', '5 Ω']) assert.equal(g.answer_(x), x);
  for (const x of ['my mum is 40 Jo Smith', 'call me 07700 900123', 'alpha', '', null, { a: 1 }, '1'.repeat(25)]) assert.equal(g.answer_(x), '');
});
test('feedback: a difficulty and a spot, in columns to the right of any the teacher added, and nothing else', () => {
  F.as(A); assert.equal(g.api_start(null).student.box, 2); const tab = F.sheet('Feedback').rows; tab[0][12] = 'My notes'; tab[1][12] = 'keep me';
  const f = o => Object.assign({ id: id(), t: Date.now(), type: 'feedback', about: 'question', item: 'S51-03#2', name: 'Question 3', why: [], text: '', page: '/x/#run', screen: '1280 × 700' }, o), n = tab.length;
  const l = [f({ rating: 4 }), f({ why: ['hard'], rating: 9, spot: 'option|f:one:2|30|50' }), f({ about: 'page', item: 'plan', text: 'x', rating: 3, spot: 'text|main/2/1|0|100' }), f({ about: 'general', text: 'y', spot: 'stem|stem|1|1' }), f({ text: 'z', spot: 'text|<b>|1|1' })], bad = [f(), f({ rating: 6 }), f({ spot: 'stem|stem|1|1' })];
  const r = J(save(l.concat(bad), null)); assert.deepEqual([r.saved.length, r.refused.length], [5, 3]);
  assert.deepEqual(J(tab[0].slice(11)), ['Done', 'My notes', 'Difficulty', 'Spot']); assert.equal(tab[1][12], 'keep me'); assert.deepEqual(tab.slice(n).map(x => x[12] || ''), ['', '', '', '', '']);
  F.as('teacher@example.test'); const by = i => J(g.api_feedback()).find(x => x.id === l[i].id), two = i => [by(i).rating, by(i).spot];
  assert.deepEqual([0, 1, 2, 3, 4].map(two), [[4, ''], [0, 'option|f:one:2|30|50'], [0, 'text|main/2/1|0|100'], [0, ''], [0, '']]); assert.equal(by(1).why, 'Too hard');
  F.as(A); save([f({ anon: true, text: 'no name q', rating: 2, spot: 'stem|stem|5|5' }), f({ anon: true, about: 'page', item: 'plan', text: 'no name p', spot: 'text|main/2|5|5' })], null); F.as('teacher@example.test');
  const no = t => J(g.api_feedback()).find(x => x.text === t); assert.deepEqual([no('no name q').rating, no('no name q').spot, no('no name p').spot], [2, 'stem|stem|5|5', '']); F.as(A);
});
test('feedback without a name: nothing in the Sheet, the cache or the store says who, when, or which numbers they saw', () => {
  F.as(A); const key = g.api_start(null).student.key, name = F.sheet('Students').rows.find(r => r.includes(A))[1], tab = F.sheet('Feedback').rows.length, log = F.sheet('CosmosLog').rows.length;
  const e = { id: id(), t: Date.now(), type: 'feedback', anon: true, about: 'question', item: 'S51-03#2', name: 'Question 3 of 10, Atoms and isotopes', why: ['wrong'], text: 'Is B right?', page: '/revision-hub/mockups/student/#run', screen: '1283 × 701', tab: 'x' };
  assert.deepEqual(J(save([e, e], null)).saved, [e.id, e.id]); assert.deepEqual([F.sheet('Feedback').rows.length, F.sheet('CosmosLog').rows.length], [tab, log]);      // waits, so the Sheet's history can't time it
  const waiting = JSON.stringify(F.props); F.as('teacher@example.test'); const x = J(g.api_feedback()).find(r => r.text === e.text), row = JSON.stringify(F.sheet('Feedback').rows.find(r => r[1] === x.id));
  assert.deepEqual([x.who, x.named, x.item, x.name, x.why, x.text, x.screen, new Date(x.t).getUTCDate()], ['', false, 'S51-03', 'Atoms and isotopes', 'Wrong', 'Is B right?', 'Laptop', 1]);
  for (const s of [waiting, row]) for (const no of [A, key, name, String(e.t).slice(0, 7), '#2', '3 of 10', '1283', e.id]) assert.ok(!s.includes(no), no);
  assert.equal(Object.keys(F.props).length, 0); F.as(A); save([e], null); F.as('teacher@example.test'); assert.equal(J(g.api_feedback()).filter(r => r.text === e.text).length, 1);
  F.as(A); save([{ ...e, id: id(), name: 'Question 7, Atoms', text: 'seven' }, { ...e, id: id(), about: 'page', item: 'S51/check/3', name: 'Check: Atoms', text: 'step' }], null); F.as('teacher@example.test'); assert.equal(J(g.api_feedback()).find(r => r.text === 'seven').name, 'Atoms'); assert.equal(J(g.api_feedback()).find(r => r.text === 'step').item, 'S51/check');
  // the Sheet can't be written: it waits, and the rest still shows
  F.as(A); const y = { ...e, id: id(), text: 'waiting' }; save([y], null); F.as('teacher@example.test'); const real = g.addFeedback_; g.addFeedback_ = () => { throw new Error('busy'); }; assert.ok(!J(g.api_feedback()).some(r => r.text === y.text)); g.addFeedback_ = real; assert.ok(J(g.api_feedback()).some(r => r.text === y.text));
});
test('a simulation test can say which points went wrong, and the made-up students have stars at every stage', () => {
  F.as(A); const e = { id: id(), t: Date.now(), type: 'result', star: 'S51', kind: 'Lab check', got: 7, of: 10, auto: true, miss: [g.COSMOS_STARS.find(s => s.id === 'S51').pts[0], 'P9.99'] };
  assert.deepEqual(J(save([e], null)).saved, [e.id]); assert.deepEqual(J(g.api_start(null)).results.find(r => r.id === e.id).miss, [e.miss[0]]);
  const log = g.readLog_(), all = [0, 0, 0, 0]; J(g.students_()).forEach(s => { const u = log[s.email] || g.empty_(), st = g.COSMOS_STARS.filter(x => !x.route || x.route === s.route); Object.values(g.CosmosStars.all(st, u.results, u.ratings, 6, Date.now(), null)).forEach(x => all[x.stage]++); }); console.log('     stages ' + all); all.forEach(n => assert.ok(n > 0));
});
test('core skill stars: 15 of them, judged by the same rules, kept apart from the topic stars', () => {
  F.as(A); const d = () => J(g.api_start(null)), was = d().results, t = Date.now(), core = J(g.COSMOS_CORE), k3 = core[2]; assert.deepEqual([core.length, k3.id, k3.n, core.reduce((n, s) => n + s.pts.length, 0)], [15, 'K3', 'Rearranging', new Set(core.flatMap(s => s.pts)).size]);
  assert.deepEqual(core.map(s => s.id), Array.from({ length: 15 }, (_, i) => 'K' + (i + 1))); assert.equal(core[7].n, 'Drawing graphs');
  const e = { id: id(), t, type: 'result', star: 'K3', part: 'K3', kind: 'Star check', got: 9, of: 10, auto: true, asked: [['S1.10-to', 1, '2']] };
  const les = { id: id(), t, type: 'lesson', star: 'K3' }, rate = { id: id(), t, type: 'rating', level: 4, pts: [k3.pts[0]] }; assert.deepEqual(J(save([e, les, rate, { ...e, id: id(), star: 'K16' }], null)).saved, [e.id, les.id, rate.id]);
  for (const quick of [true, false]) { if (!quick) F.dropCache(); const x = d(); assert.deepEqual(x.results, was); assert.deepEqual(x.core.map(r => [r.star, r.got, r.asked]), [['K3', 9, [['S1.10-to', 1]]]]); assert.equal(x.ratings[k3.pts[0]], 4); assert.ok(x.learned.some(l => l.star === 'K3')); assert.equal(g.CosmosStars.all(core, x.core, x.ratings, 6, t + 1).K3.stage, 3); }
  F.as('teacher@example.test'); const u = page(A); assert.equal(u.cols.k1.bars.quiz, 90); assert.ok(!u.latest.some(x => x.n === 'Rearranging' && x.kind !== 'Quiz'));
});
test('the website and the Sheet agree on the star list', () => {
  const w = { location: { search: '' }, localStorage: { getItem: () => null } }; w.window = w; vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../../mockups/lightkeeper/stars.js'), 'utf8'), w);
  assert.deepEqual(J(g.COSMOS_STARS).map(s => [s.id, s.pts, s.route || '']), J(w.LK_STARS_ALL).map(s => [s.id, s.pts, s.route || '']));
});
test('the website and the Sheet use the same star rules', () => { assert.ok(fs.readFileSync(dir + 'Stars.js', 'utf8').endsWith(fs.readFileSync(path.join(__dirname, '../../mockups/lightkeeper/star-rules.js'), 'utf8'))); });
test('timing 30 at once: owner only, and nothing about a student changes', () => {
  F.as(A); assert.throws(() => g.api_time('save', A), /owner/); assert.throws(() => g.api_timeWho(), /owner/); assert.throws(() => g.api_timed(1, 'x', []), /owner/);
  F.as('teacher@example.test'); const pick = () => classes(), was = pick(); const l = J(g.api_timeWho()); assert.ok(l.length > 5); for (let i = 0; i < 30; i++) { g.api_time('open', l[i % l.length]); g.api_time('save', l[i % l.length]); } assert.deepEqual(pick(), was);
  g.api_timed(60000, 'a', [{ kind: 'save' }]); assert.deepEqual(Object.keys(J(g.api_timed(60000, 'b', []))), ['a', 'b']);
});
test('teacher view: which page opens, and nothing in it but first names, scores and codes', () => {
  F.dropCache(); F.as('teacher@example.test'); assert.equal(g.page_({}).file, 'Teacher'); assert.deepEqual(J(g.page_({ student: g.key_(A) })), { file: 'Index', as: g.key_(A) }); assert.equal(g.page_({ student: '"</script>' }).file, 'Teacher');
  F.as(A); assert.equal(g.page_({}).file, 'Index'); F.as('stranger@example.test'); assert.equal(g.page_({}).file, 'Index'); F.as(A); assert.throws(() => g.api_start(g.page_({ student: g.key_(B) }).as), /Only teachers/);
  F.as('teacher@example.test'); const all = JSON.stringify([g.api_classes(), page(A)]); assert.ok(!/@(?!example\.test\/start)/.test(all) && !/asked|"ans"/.test(all)); assert.equal(g.api_start(g.key_(A)).student.name, 'Aisha'); assert.throws(() => g.api_start('not-a-code-1'), /not in the Students tab/);
  F.sheet('Config').rows[1][1] = 'second@example.test'; F.as('second@example.test'); assert.equal(g.page_({}).file, 'Teacher'); assert.equal(classes().length, 2); F.sheet('Config').rows[1][1] = ''; assert.throws(() => g.api_classes()); F.as('teacher@example.test');
});
test('teacher view: the class page and the student page give the same scores', () => {
  classes().forEach(c => c.students.forEach(s => { const u = JSON.parse(g.api_studentPage(s.id)); assert.deepEqual([u.target, u.grade, u.last, u.quiet], [s.target, s.grade, s.last, s.quiet]); Object.keys(s.cols).forEach(k => ['state', 'pct', 'answers', 'tried', 'total', 'conf'].forEach(x => assert.deepEqual(u.cols[k][x], s.cols[k][x], s.name + k + x))); }));
});
test('teacher view: papers sat on the website have their names, and only a timed one that was tried counts for a grade', () => {
  F.as(A); const t = Date.now() + 1, row = (part, star, got, dt) => ({ id: id(), t: t - dt, type: 'result', kind: 'Topic review', star, part, got, of: 16, auto: true, parts: [['q' + star, got, 16]] }), L = F.sheet('CosmosLog').rows, n = L.length; F.as('teacher@example.test'); const was = page(A).exams.length; F.as(A);
  save([row('Paper IG-PH-2P-2411-R timed', 'S51', 16, 0), row('Paper IG-PH-2P-2411-R timed', 'S52', 14, 0), row('Paper TEST-7-32-ab untimed', 'S51', 1, 9e6), row('Paper TEST-7-32-ab untimed', 'S52', 1, 9e6), row('Paper RAD-1 timed few', 'S51', 1, 18e6), row('Paper RAD-1 timed few', 'S52', 1, 18e6)], null);
  F.as('teacher@example.test'); const u = page(A); assert.deepEqual(u.exams.filter(e => e.of === 32).map(e => [e.name, e.got, e.of, e.grade]), [['Nov 2024 Paper 2PR', 30, 32, '9'], ['Radioactivity test', 2, 32, null], ['Radioactivity paper', 2, 32, null]]); assert.equal(u.exams.length, was + 3); assert.deepEqual(u.latest.filter(x => /2PR/.test(x.n)).map(x => [x.got, x.of]), [[30, 32]]);
  L.splice(n); g.forgetCopies();
});
test('a paper set aside as not finished: out of stars, results and the teacher view, put back whole, and nothing deleted', () => {
  F.as(A); const L = F.sheet('CosmosLog').rows, n = L.length, t = Date.now() - 1000, ten = 'pp-aaaaaaa1', d = () => J(g.api_start(null)), rows = (sit, part, at) => ['S51', 'S52'].map(s => ({ id: sit + '-' + s + 'a', t: at, type: 'result', kind: 'Topic review', star: s, part, got: 1, of: 16, auto: true, parts: [['q' + s, 1, 16]] })), off = (sit, off, at, o) => save([{ id: id(), t: at, type: 'off', sit, off, ...o }], null);
  const was = d(), T = () => { F.as('teacher@example.test'); const p = page(A); F.as(A); return p; }, before = T(); assert.deepEqual([was.off, was.aside], [{}, []]);
  off(ten, true, t + 5);      // it can arrive before the paper does
  save([...rows(ten, 'Paper RAD-1 timed few', t), ...rows('pp-aaaaaaa2', 'Paper RAD-1 timed early', t + 1), ...rows('pp-aaaaaaa3', 'Paper RAD-1 timed', t + 2)], null);
  assert.deepEqual([d().results.length, d().aside.length], [was.results.length + 4, 2]); const early = T().exams.filter(e => e.of === 32); assert.equal(early.length, before.exams.filter(e => e.of === 32).length + 2); assert.ok(early.some(e => e.grade));
  off('pp-aaaaaaa2', true, t + 6); off('pp-aaaaaaa3', true, t + 6);      // the last one was finished, so it stays
  assert.deepEqual([d().results.length, d().aside.map(r => r.id).sort()], [was.results.length + 2, [ten + '-S51a', ten + '-S52a', 'pp-aaaaaaa2-S51a', 'pp-aaaaaaa2-S52a']]); assert.equal(T().exams.length, before.exams.length + 1); assert.equal(T().cols.t7.bars.marks[1], before.cols.t7.bars.marks[1] + 32);
  off(ten, false, t + 4); assert.equal(d().aside.length, 4); off(ten, false, t + 7); assert.equal(d().aside.length, 2); F.as('teacher@example.test'); g.forgetCopies(); F.as(A); assert.equal(d().aside.length, 2);      // the newest wins, not the last to arrive
  assert.equal(L.length, n + 6 + 5); for (const o of [{ sit: 'S51' }, { sit: 'pp-aaaaaaa1-S51a' }, { sit: '__proto__' }, { off: 'yes' }]) assert.equal(off(ten, true, t, o).saved.length, 0);
  L.splice(n); F.as('teacher@example.test'); g.forgetCopies();
});
test('teacher view: blank marks, two papers on one day, and Paper 2P on Double Award', () => {
  F.as('teacher@example.test'); const S = F.sheet, X = [S('Exams').rows, S('ExamQuestions').rows, S('ExamMarks').rows], n = X.map(x => x.length), day = new Date(Date.now() - 3 * D);
  X[0].push(['P1', 'Mock', day], ['P2', 'Mock', day]); X[1].push(['P1', '1', 40, 'P1.4'], ['P1', '2', 5, 'P1.4'], ['P2', '1', 40, 'P1.4']); X[2].push(['P1', A, '1', 40], ['P1', A, '2', ''], ['P2', A, '1', 0], ['P1', B, '1', ''], ['P1', B, '2', '']);
  const u = page(A); assert.deepEqual(u.exams.filter(e => e.name === 'Mock').map(e => [e.got, e.of]).sort(), [[0, 40], [40, 45]]); assert.deepEqual([u.cols.t1.teacher.got, u.cols.t1.teacher.of, u.cols.t1.teacher.name], [40, 85, 'Mock']); assert.ok(!page(B).exams.some(e => e.name === 'Mock'));
  X.forEach((x, i) => x.splice(n[i])); const before = page(B).cols.t7.bars.marks; F.as(B); const L = S('CosmosLog').rows, k = L.length; save(['1P', '2P'].map(p => ({ id: id(), t: Date.now(), type: 'result', kind: 'Exam question', star: 'S51', part: 'IG-PH-' + p + '-2406-Q1a', got: 1, of: 3, auto: true })), null);
  F.as('teacher@example.test'); assert.deepEqual(page(B).cols.t7.bars.marks, [before[0] + 1, before[1] + 3]); L.splice(k); g.forgetCopies();
});
test('teacher view: topics taught are kept as names a teacher can read and change, for each class', () => {
  const t = c => J(classes().find(x => x.id === c).taught), only = (...l) => Object.fromEntries([1, 2, 3, 4, 5, 6, 7, 8].map(x => [x, l.includes(x)]));
  g.api_taught('11B', { ...only(7, 1), 99: true }); assert.deepEqual([t('11A'), t('11B')], [[1, 2, 3, 4, 5, 6, 7, 8], [1, 7]]); assert.deepEqual(F.sheet('Classes').rows, [['Class', 'Topics taught'], ['11B', 'Forces, Radioactivity']]);
  g.api_taught('11B', { 1: false }); g.api_taught('11B', { 3: true }); g.api_taught('11A', only(5)); assert.deepEqual([t('11A'), t('11B'), F.sheet('Classes').rows.length], [[5], [3, 7], 3]);      // two teachers, one change each
  F.sheet('Classes').rows[1][1] = 'waves; Energy'; assert.deepEqual(t('11B'), [3, 4]); F.sheet('Classes').rows[1][1] = ''; assert.equal(t('11B').length, 8);
  assert.throws(() => g.api_taught('11B', only()), /at least one/); assert.throws(() => g.api_taught('=1', only(1)), /not in/); F.sheet('Classes').rows.splice(1);
});
test('teacher view: two students with one first name, a class on both courses, and a student with no class', () => {
  const st = F.sheet('Students').rows, n = st.length; st.push(['jo1@example.test', 'SMITH, Jo', '10C', 'Double Award', 'Y'], ['jo2@example.test', 'Jo Brown', '10C', 'Double Award', 'Y'], ['al@example.test', 'Test Al Kay', '10C', 'Physics', 'Y'], ['zed@example.test', 'Zed', '', 'Physics', 'Y']);
  const c = classes(); assert.deepEqual(c.map(x => [x.id, x.route]).slice(0, 1).concat(c.map(x => [x.id, x.route]).slice(-1)), [['10C', '4SD0'], ['No class', '4PH1']]); assert.deepEqual(c[0].students.map(s => s.name).sort(), ['Al Kay', 'Jo B', 'Jo S']); g.api_taught('No class', { 2: false }); assert.deepEqual(J(classes().pop().taught), [1, 3, 4, 5, 6, 7, 8]); st.push(['jo3@example.test', 'Jo Bright', '10C', 'Double Award', 'Y'], ['no@example.test', '', '10C', 'Physics', 'Y']); assert.deepEqual(classes()[0].students.map(s => s.name).sort(), ['Al Kay', 'Jo Bri', 'Jo Bro', 'Jo S', 'No name']);
  st.splice(n); F.sheet('Classes').rows.splice(1);
});
test('teacher view: the files Google serves are up to date with mockups/teacher', () => {
  const now = ['Teacher.html', 'TeacherData.js'].map(f => fs.readFileSync(dir + f, 'utf8')); require('child_process').execFileSync('node', [path.join(__dirname, '../tools/make-teacher-page.js')]); assert.ok(now.every((t, i) => t === fs.readFileSync(dir + ['Teacher.html', 'TeacherData.js'][i], 'utf8')), 'run hub/tools/make-teacher-page.js');
});
test('ready pages for teachers: the same as from the Sheet, only for teachers, and never behind a save', () => {
  const T = 'teacher@example.test', kid = 'ben.test@example.test', code = g.key_(kid), url = { student: code };
  F.as(T); F.dropCache(); const slow = { site: J(g.api_start(code)), page: page(kid), all: JSON.parse(g.api_classes(-1)) };
  F.dropCache(); assert.equal(g.page_(url).have, undefined); assert.ok(!g.page_({}).classes); g.keepReady();
  const read = g.SpreadsheetApp.getActiveSpreadsheet; g.SpreadsheetApp.getActiveSpreadsheet = () => { throw new Error('read the Sheet'); };
  const still = o => { o = J(o); delete o.now; delete o.made; return o; };
  try {
    assert.deepEqual(still(g.page_(url).have), still(slow.site)); assert.deepEqual(still(g.api_start(code)), still(slow.site)); assert.deepEqual(page(kid), slow.page);
    assert.deepEqual(still(g.page_({}).classes), still(slow.all)); assert.deepEqual(still(JSON.parse(g.api_classes())), still(slow.all));
  } finally { g.SpreadsheetApp.getActiveSpreadsheet = read; }
  assert.equal(g.page_(url).have.teacher, true); assert.equal(g.readyFor_('constructor'), null);
  const made = g.page_({}).classes.made; assert.equal(g.api_classes(made), 'same'); assert.notEqual(g.api_classes(1), 'same');
  const x = R(20, 7, 10, { star: 'S20', type: 'result' }); g.api_save([x], code, code); assert.ok(J(g.page_(url).have || g.api_start(code)).results.some(r => r.id === x.id));
  const next = JSON.parse(g.api_classes(made)); assert.ok(next.made >= made); assert.equal(g.api_classes(next.made), 'same');
  g.api_taught('11B', { 3: false }); assert.ok(!g.page_({}).classes.classes.find(c => c.id === '11B').taught.includes(3)); g.api_taught('11B', { 3: true });
  F.as(kid); assert.equal(g.page_({ student: g.key_('aisha.test@example.test') }).have, undefined); assert.ok(!g.page_({}).classes);
  for (const f of [() => g.api_classes(), () => g.api_studentPage(code), () => g.api_start(g.key_('aisha.test@example.test'))]) assert.throws(f, /teachers/);
  F.as(T); g.forgetCopies(); assert.ok(!g.page_({}).classes); assert.equal(g.page_(url).have, undefined);
});
test('teacher view: weak spots tests count only when on the record; notes on and reattempts never', () => {
  const u = g.empty_(), s = { email: A, name: 'Aisha', cls: 'x', route: '4PH1' }, ids = ['TEST-7-32-ab1', 'TEST-7-32-ab2-weak', 'TEST-7-32-ab3-weak', 'TEST-7-32-ab4-redo', 'TEST-7-32-ab5-notes', 'TEST-1-2-32-ab6-weak-notes', 'TEST-7-32-ab7-weak-long', 'TEST-7-32-ab8-calc', 'IG-PH-1P-2001'];
  ids.forEach((x, i) => { u.results.push({ id: 'pp-mabcdef' + i + '-S51a', t: 1000 + i, star: 'S51', kind: 'Topic review', part: 'Paper ' + x + ' timed', got: 20, of: 32 }); u.off['pp-mabcdef' + i + 'rec'] = { t: 1, off: i === 2 }; });
  const e = J(g.forTeacher_(s, 'Aisha', u, [], []).exams); assert.deepEqual(e.map(x => x.counts), [true, true, false, false, false, false, false, false, true]);
  assert.deepEqual(e.slice(1, 8).map(x => x.name.replace(/^.*? test/, '')), [', weak spots', ', weak spots', ', reattempt', ', notes on', ', weak spots, notes on', ', weak spots, long answers', ', calculations']);
});
test('marks earned with the notes open light no star', () => {
  const now = Date.now(), P = id => ({ id: 'pp-m' + id + '-S51a', t: now - 86400000, star: 'S51', kind: 'Topic review', part: 'Paper TEST-7-32-ab1' + id + ' timed', auto: true, got: 30, of: 32, parts: [['P7.1a', 30, 32]] });
  assert.equal(g.CosmosStars.star([P('-notes')], 6, now).tries, 0); assert.equal(g.CosmosStars.star([Object.assign(P(''), { notes: true })], 6, now).stage, 0); assert.equal(g.CosmosStars.star([P('')], 6, now).stage, 2); assert.equal(g.CosmosStars.star([P('-weak')], 6, now).stage, 2);
});
test('a challenge test never counts, and says what it is', () => {
  const u = g.empty_(); assert.equal(g.counts_(u, 'TEST-1-2-30-ab-challenge', 'pp-1-x'), false); assert.equal(g.counts_(u, 'TEST-1-2-30-ab-challenge-notes', 'pp-1-x'), false); assert.equal(g.paperName_('TEST-1-30-ab-challenge'), 'Forces test, challenge');
});
test('long-answer practice: kept and given back, shown to the teacher as practice, and moves no star, score or grade', () => {
  F.as('teacher@example.test'); const who = 'sofia.test@example.test', now = Date.now(), bare = p => JSON.stringify([p.pct, p.grade, p.graded, p.cols]), core = () => J(g.api_start(who)).core.filter(r => r.kind === 'Long answer'), before = page(who);
  const row = o => Object.assign({ id: id(), t: now, type: 'result', star: 'K12', kind: 'Long answer', part: 'IG-PH-2P-2311-Q4b', got: 6, of: 6, auto: false }, o), good = row(), forged = row({ auto: true });
  assert.equal(g.api_start(who).student.long, true); const r = save([good, forged, row({ star: 'S51' }), row({ got: 7 }), row({ part: '<b>' })], who); assert.deepEqual(J(r.saved), [good.id, forged.id]); assert.equal(r.refused.length, 3);
  assert.deepEqual(core().map(x => [x.star, x.part, x.got, x.of, x.auto]), [0, 1].map(() => ['K12', 'IG-PH-2P-2311-Q4b', 6, 6, false]));      // always marked by the student, whatever the website says
  const after = page(who); assert.equal(bare(after), bare(before)); assert.equal(after.latest.filter(x => x.kind === 'Long answer practice' && x.n === g.COSMOS_CORE.find(k => k.id === 'K12').n).length, 2); assert.ok(after.last >= now - 1000 && !after.quiet);
  assert.equal(at([R(0, 6, 6, { star: 'K12', kind: 'Long answer', auto: false })], .1).stage, 0); assert.equal(at([R(0, 6, 10), R(1, 0, 6, { kind: 'Long answer' })], 1.1).stage, 2);
});
test('how much they work: one row a student a day, the largest of what each visit sent, never read back or shown', () => {
  const T = 'teacher@example.test', who = 'ravi.test@example.test', now = Date.now(), day = n => new Date(now + 8 * 3600000 - n * D).toISOString().slice(0, 10), rows = () => F.sheet('Activity by day').rows.slice(1).filter(r => r[0] === who).map(r => J(r));
  F.as(T); assert.equal(g.api_start(who).student.use, true); const before = JSON.stringify(Object.assign(J(g.api_start(who)), { now: 0 })), was = page(who), log = F.sheet('CosmosLog').rows.length;
  const use = (d, sit, v) => ({ id: id(), t: now, type: 'use', day: d, sit, v: Object.assign({ sims: 0, learn: 0, quiz: 0, exam: 0, rest: 0, paper: 0, marks: 0, videos: 0 }, v) });
  const one = [use(day(0), 'visit-1', { exam: 600, rest: 30 }), use(day(0), 'visit-1', { exam: 900, rest: 60, paper: 330, marks: 5 })]; assert.deepEqual(J(save(one, who).saved), one.map(e => e.id)); save(one.slice(0, 1), who);      // late, and smaller
  save([use(day(0), 'visit-2', { sims: 120, videos: 1 }), use(day(1), 'visit-1', { quiz: 240 })], who);
  assert.deepEqual(rows().map(r => r.slice(1, 12)), [[day(0), 18, 2, 0, 0, 15, 1, 5.5, 5, 1, 2], [day(1), 4, 0, 0, 4, 0, 0, 0, 0, 0, 1]]);
  const bad = [use('31/12/2026', 'visit-1', {}), use(day(90), 'visit-1', {}), use(day(0), '=1+1', {}), use(day(0), 'visit-1', { exam: -5 }), use(day(0), 'visit-1', { exam: 1e9 }), use(day(0), 'visit-1', { marks: 'x' })]; assert.equal(save(bad, who).refused.length, bad.length); assert.equal(rows().length, 2);
  assert.equal(JSON.stringify(Object.assign(J(g.api_start(who)), { now: 0 })), before); assert.equal(JSON.stringify(page(who).cols), JSON.stringify(was.cols)); assert.equal(page(who).last, was.last); assert.equal(F.sheet('CosmosLog').rows.length, log);
  F.sheet('Students').rows.push(['real@school.test', 'Real', '11A', 'Physics', 'Y']); g.forgetCopies(); assert.throws(() => save([use(day(0), 'visit-9', { exam: 60 })], 'real@school.test'), /nothing is saved/); assert.ok(!F.sheet('Activity by day').rows.some(r => r[0] === 'real@school.test')); F.sheet('Students').rows.pop(); g.forgetCopies();
});
test('activities with no result of their own: a dated row each, once, and nothing else changes', () => {
  const T = 'teacher@example.test', who = 'ravi.test@example.test', now = Date.now(); F.as(T); const before = JSON.stringify(Object.assign(J(g.api_start(who)), { now: 0 })), log = F.sheet('CosmosLog').rows.length;
  const did = o => Object.assign({ id: id(), t: now, type: 'did', what: 'Flashcards', how: 'finished', topic: 1, star: '', item: '', from: 'Resources' }, o);
  const l = [did({ got: 7, of: 9 }), did({ what: 'Simulation', how: 'opened', topic: 7, star: 'S55', item: 'decay', from: 'Home' }), did({ what: 'Quiz', how: 'started', topic: 9, star: 'K3', from: '' })];
  assert.deepEqual(J(save(l, who).saved), l.map(e => e.id)); assert.deepEqual(J(save(l, who).saved), l.map(e => e.id));      // sent twice, written once
  const rows = F.sheet('Activities').rows; assert.equal(rows.length, 4); assert.deepEqual(J(rows.slice(1).map(r => r.slice(3))), [['Flashcards', 'finished', 'Forces', '', '', 7, 9, 'Resources'], ['Simulation', 'opened', 'Radioactivity', 'S55', 'decay', '', '', 'Home'], ['Quiz', 'started', 'Core skills', 'K3', '', '', '', '']]); assert.equal(+rows[1][2], now);
  const bad = [did({ what: '=1+1' }), did({ how: 'clicked' }), did({ topic: 12 }), did({ star: '<b>' }), did({ got: 9, of: 7 }), did({ id: 'x' })]; assert.equal(save(bad, who).refused.length, bad.length); assert.equal(rows.length, 4);
  assert.equal(JSON.stringify(Object.assign(J(g.api_start(who)), { now: 0 })), before); assert.equal(F.sheet('CosmosLog').rows.length, log);
});
test('written answers: kept in a tab of their own, only the student gets them back, never in the teacher view', () => {
  F.as(A); const key = g.key_(A), t0 = Date.now() - 50000, id = n => 'answer-000' + n, ev = (n, t, sit, list) => ({ id: id(n), t, type: 'answers', sit, list }), P = 'IG-PH-1P-2001-Q', log = (F.sheet('CosmosLog') || { rows: [] }).rows.length;
  let r = g.api_save([ev(1, t0, 'pp-mabcde1', [[P + '1', '=SUM(A1) first'], [P + '2b', 'two\nlines "quoted"']]), ev(2, t0 + 1000, '', [[P + '1', 'second']]), ev(3, t0 + 2000, 'pp-mabcde2', [[P + '1', 'x'.repeat(2000)]])], null, key); assert.equal(r.saved.length, 3); assert.equal(F.sheet('CosmosLog').rows.length, log);
  const get = (parts, before) => J(g.api_answers(parts, before, null, key));
  assert.deepEqual(get([P + '1', P + '2b', P + '9'], t0 + 2000), [{ part: P + '1', t: t0 + 1000, sit: '', text: 'second' }, { part: P + '2b', t: t0, sit: 'pp-mabcde1', text: 'two\nlines "quoted"' }]); assert.equal(get([P + '1'], t0 + 1000)[0].text, '=SUM(A1) first'); assert.equal(get([P + '1'], t0 + 9000)[0].text.length, 1500); assert.deepEqual(get([P + '1'], t0), []);
  r = g.api_save([ev(4, t0, '', [['<b>', 'x']]), ev(5, t0, '', []), ev(6, t0, 'bad sit', [[P + '1', 'x']])], null, key); assert.equal(r.refused.length, 3);
  F.as(B); assert.deepEqual(J(g.api_answers([P + '1'], t0 + 9000, null, g.key_(B))), []); assert.throws(() => g.api_answers([P + '1'], t0 + 9000, null, key), /different person/); assert.throws(() => g.api_answers([P + '1'], t0 + 9000, key, key), /teachers/);
  F.as('teacher@example.test'); assert.ok(!/first|second/.test(JSON.stringify([g.api_classes(), g.api_studentPage(key)])));
  const real = 'real@school.example', rk = g.key_(real), st = F.sheet('Students').rows; st.push([real, 'Real', '11A', 'Separate science', 'Y']); F.dropCache(); F.sheet('Answers').rows.push(['x', real, new Date(t0), '', P + '1', JSON.stringify({ [P + '1']: 'private' })]);
  assert.deepEqual(J(g.api_answers([P + '1'], t0 + 9000, rk, rk)), []); F.as(real); assert.equal(g.api_answers([P + '1'], t0 + 9000, null, rk)[0].text, 'private'); st.pop(); F.dropCache();
});
console.log(n + ' passed');
