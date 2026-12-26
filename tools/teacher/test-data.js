/* Checks teacher-data.js on rows shaped as the hub keeps them: node tools/teacher/test-data.js */
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const at = f => fs.readFileSync(path.join(__dirname, '../../mockups', f), 'utf8');
const w = { location: { search: '' }, localStorage: { getItem: () => null } }; w.window = w; vm.createContext(w);
['lightkeeper/stars.js', 'lightkeeper/star-rules.js', 'lightkeeper/skill-stars.js', 'lightkeeper/part-skills.js', 'lightkeeper/grade-boundaries.js', 'lightkeeper/stretch-questions.js', 'teacher/rules.js', 'teacher/teacher-data.js'].forEach(f => vm.runInContext(at(f), w));
const L = { stars: w.LK_STARS_ALL, core: w.LK_SKILL_STARS, parts: w.COSMOS_PART_SKILLS, grades: w.COSMOS_GRADES, stretch: w.COSMOS_STRETCH }, now = Date.UTC(2026, 11, 26), DAY = 864e5;
const one = (o, full = true, taught = [1, 2]) => JSON.parse(JSON.stringify(w.TeacherData.student(Object.assign({ id: 'a@b', name: 'A', cls: '11B', route: '4PH1', target: 7, ratings: {}, results: [], core: [], exams: [] }, o), taught, now, L, full)));
const q = (star, got, of, o) => Object.assign({ id: star + got + of, star, t: now - DAY, kind: 'Star check', got, of, auto: true }, o);
let n = 0; const is = (what, a, b) => { assert.deepStrictEqual(a, b, what); n++; };

let s = one({});                                                                                     // nothing done
is('no work', [s.cols.t1.state, s.cols.k3.state, s.grade, s.last, s.cols.t1.bars.quiz], ['none', 'none', null, null, null]);
s = one({ results: [q('S1', 5, 10), q('S2', 8, 10), q('S3', 2, 10)] });                                // three key ideas
is('topic score', [s.cols.t1.state, s.cols.t1.pct, s.cols.t1.tried, s.cols.t1.total, s.cols.t1.bars.quiz], ['judged', 50, 3, 16, 50]);
is('two ideas is early', one({ results: [q('S1', 5, 10), q('S2', 8, 10)] }).cols.t1.state, 'early');
is('self-marked work gives no score, but does fill the exam bar', (c => [c.state, c.bars.exam])(one({ results: [q('S1', 9, 12, { kind: 'Exam question', auto: false })] }).cols.t1), ['none', 75]);
const p = Object.keys(L.parts).find(k => L.parts[k].filter(x => /^S1/.test(x)).length && !L.parts[k].some(x => /^S3/.test(x)));
s = one({ results: [q('S1', 9, 12, { kind: 'Exam question', part: p })] });
is('an exam question counts once for its skill', [s.cols.k1.answers, s.cols.k3.answers], [12, 0]);
s = one({ results: [q('S1', 9, 12, { kind: 'Topic review', name: 'June test', parts: [[p, 9, 12]] })] });
is('a paper counts as the questions in it, and shows as one piece of work', [s.cols.k1.answers, s.latest.length, s.latest[0].kind, s.latest[0].n], [12, 1, 'Test paper', 'June test']);
is('a skill with 2 key ideas needs only 2 for a score', one({ core: [q('K13', 6, 10), q('K14', 8, 10)] }).cols.k3.pct, 70);
s = one({ results: [1, 2, 3, 4, 5].map(i => q('S' + i, 2, 3, { id: 'x' + i, t: now - i * DAY, kind: 'Exam question', part: Object.keys(L.parts).find(k => ['S1.1', 'S1.4', 'S1.10'].every(x => L.parts[k].indexOf(x) >= 0)) })) });
is('one question on several key ideas counts for each, its marks once', [s.cols.k1.state, s.cols.k1.ideas, s.cols.k1.answers, s.cols.k1.pct], ['judged', 5, 12, 67]);
s = one({ results: ['S1', 'S2'].map(x => q(x, 4, 8, { kind: 'Teacher exam', name: 'Test', parts: [['1a', 1, 2], ['1b', 3, 6]] })) });
is('a test question on two key ideas counts once for the topic', [s.cols.t1.teacher.got, s.cols.t1.teacher.of], [4, 8]);
s = one({ results: ['S1', 'S2'].map(x => q(x, 4, 8, { kind: 'Topic review', name: 'June test' })) });
is('a paper saved as two rows is one piece of work', [s.latest.length, s.latest[0].got, s.latest[0].of], [1, 8, 16]);
s = one({ results: ['S1', 'S2'].map(x => q(x, 3, 6, { kind: 'Topic review', name: 'June test', parts: [[p, 3, 6]] })) });
is('a paper question on two key ideas counts once everywhere', [s.cols.t1.answers, s.cols.t1.ideas, s.cols.t1.bars.marks[1], s.cols.k1.answers, s.latest[0].of], [6, 2, 6, 6, 6]);
s = one({ results: ['S1', 'S2', 'S3'].map(x => q(x, 2, 6, { kind: 'Teacher exam', name: 'Test', parts: [['1a', 2, 6]] })) });
is('a short test is not scored on repeated marks', [s.cols.t1.state, s.cols.t1.answers], ['early', 6]);
is('a finished lesson is work', (x => [x.quiet, x.weeks[0]])(one({ lessons: [now - DAY] })), [false, true]);
is('core work counts as working', one({ core: [q('K13', 6, 10)] }).weeks, [true, false]);
const ex = (got, of, o) => Object.assign({ name: 'Mock', t: now - 9 * DAY, got, of }, o);
s = one({ exams: [ex(60, 100), ex(20, 20), ex(1, 40, { counts: false })] });
is('only papers of 30 marks that count make the grade', [s.grade, s.graded, s.exams.map(e => e.grade).filter(Boolean).length], ['6', 1, 1]);
is('Double Award has pairs, and no Physics-only key ideas', (x => [x.grade, x.cols.t1.total])(one({ route: '4SD0', exams: [ex(57, 100)] })), ['7-6', 12]);
const g = w.TeacherData.group({ id: '11B', route: '4PH1', taught: [1] }, [{ id: 'a', name: 'A', cls: '11B', route: '4PH1', target: 6, ratings: {}, results: [q('S1', 5, 10), q('S2', 5, 10), q('S3', 5, 10)], core: [], exams: [ex(60, 100)] }, { id: 'b', name: 'B', cls: '11B', route: '4PH1', target: null, ratings: {}, results: [], core: [], exams: [] }], now, L);
is('class averages', [g.cols.t1.pct, g.cols.t1.enough, g.cols.t1.tried, g.grade, g.target], [50, true, 2, '6', 6]);
is('the class list carries no key ideas or work', ['ideas_' in g.students[0].cols.t1, 'latest' in g.students[0]], [false, false]);
is('an empty class', w.TeacherData.group({ id: 'x', route: '4PH1', taught: [1] }, [], now, L).cols.t1.pct, null);
const eq = (star, part, got, of, o) => q(star, got, of, Object.assign({ kind: 'Exam question', part }, o)), why = { a: { why: 'knowledge', by: 'student' }, b: { why: 'technique', by: 'site' }, c: { why: '', by: 'student' } };
s = one({ results: [eq('S1', 'a', 1, 4), eq('S1', 'b', 1, 2), eq('S2', 'c', 0, 3)], lost: why });
is('marks lost, the reasons, and how many the student chose', [s.cols.t1.lost, s.cols.t1.ideas_[1].lost, s.cols.t1.ideas_[2].lost], [[7, 9, 3, 0, 1, 3], [3, 3, 0, 0, 0, 0], null]);
is('a later right answer takes the lost marks away', one({ results: [eq('S1', 'a', 1, 4), eq('S1', 'a', 4, 4, { t: now })], lost: why }).cols.t1.lost, [0, 4, 0, 0, 0, 0]);
const st = (id, r) => ({ id, name: id, cls: '11B', route: '4PH1', target: 6, ratings: {}, results: r, core: [], exams: [], lost: why }), gl = w.TeacherData.group({ id: '11B', route: '4PH1', taught: [1] }, [st('a', [eq('S1', 'a', 1, 4)]), st('b', [eq('S1', 'a', 4, 4)]), st('c', [])], now, L);
is('a class counts students, not marks', JSON.parse(JSON.stringify([gl.cols.t1.ideas[0].lost, gl.cols.t1.ideas[0].tried, gl.cols.t1.given])), [[1, 2, 1, 0, 0], 2, [3, 3, 3]]);
console.log(n + ' checks passed; one student in a class list is ' + JSON.stringify(g.students[0]).length + ' characters');
