/* Browser test: the student site (mockups/student) signed in through the try-it hub. Each kind of work reaches the pretend Sheet once, and comes back
   after signing in again. Needs a server on the repo root, port 8123.   Run: node hub/test/student.test.js */
const { chromium } = require('playwright'), assert = require('assert'), { outer, inner, visit } = require('./inside.js');
(async () => {
  const b = await chromium.launch(), p = await (await b.newContext({ viewport: { width: 1280, height: 700 } })).newPage(), errs = [];
  /* story mode has its own test (story.test.js); here the website is as the school has it until that's turned on (STORY_LIVE in live.js) */
  await p.context().addInitScript(() => { window.COSMOS_STORY_OFF = true; });
  /* node hub/test/student.test.js joined: the same with every script of the dashboard joined in one deferred file, as docs/hub.md says a page may load them */
  if (process.argv[2] === 'joined') { const fs = require('fs'), path = require('path'), dir = path.join(__dirname, '../../mockups/student'); let all = '', used = 0;
    await p.context().route('**/student/dashboard.html*', r => { all = 'window.COSMOS_JOINED = true;\n'; used++; const html = fs.readFileSync(dir + '/dashboard.html', 'utf8').replace(/<script src="([^"]+)"[^>]*><\/script>/g, (_, u) => { all += fs.readFileSync(path.join(dir, u.split('?')[0]), 'utf8') + '\n;\n' + (/star-rules\.js/.test(u) ? 'if (window.COSMOS_HUB) COSMOS_HUB.boot();\n' : ''); return ''; }); r.fulfill({ contentType: 'text/html', body: html.replace('</head>', '<script defer src="joined-for-test.js"></script></head>') }); });
    await p.context().route('**/joined-for-test.js', r => r.fulfill({ contentType: 'text/javascript', body: all })); process.on('exit', () => console.log('     joined pages opened: ' + used)); }
  p.on('dialog', d => d.accept()); p.on('pageerror', e => errs.push(e.message + String(e.stack).split('\n').slice(1, 4).join('')));
  const S = 'http://localhost:8123/', D = S + 'mockups/student/dashboard.html', W = t => p.waitForTimeout(t), f = () => inner(p), ev = (g, x) => f().evaluate(g, x), ok = n => console.log('ok   ' + n);
  /** A page opened afresh: the dashboard is loaded again, as after a refresh. */
  const nav = async u => { if (u !== D) return visit(p, u); await outer(p).evaluate(() => { location.hash = 'home'; }); await W(300); await outer(p).evaluate(() => location.reload()); await W(1200); };
  let who = 'isla';
  const rows = () => p.evaluate(w => (FakeGoogle.beforeCall(), FakeGoogle).sheet('CosmosLog').rows.slice(1).filter(r => r[2].startsWith(w)).map(r => ({ id: r[1], what: r[4], star: r[5] || r[6], part: r[7], got: r[8], of: r[9], level: r[11], more: r[12] })), who);
  const step = async (name, go, n) => { const had = (await rows()).length; await go(); await W(1300); const r = (await rows()).slice(had); console.log('     ' + name + ': ' + JSON.stringify(r.map(x => [x.what, x.star, x.got, x.of, x.level]))); if (n != null) assert.equal(r.length, n, name); return r; };
  const home = async () => { await f().waitForFunction(() => window.Stu && window.Dash && document.querySelector('#page main')); await W(150); if (await f().locator('.veil .xy').count()) { await p.keyboard.press('Escape'); await W(100); } };      // the first visit asks which year they're in: left unanswered here
  const enter = async w => { who = w || who; await p.goto(S + 'hub/demo.html?' + (w === 'isla' ? 'reset=1&' : '') + 'as=' + who + '.test@example.test'); await W(2200); await home(); };
  const again = () => enter();                 // the page is closed and opened afresh, so only what the Sheet has comes back
  const wipe = () => ev(() => sessionStorage.clear());
  /* the same stage for every star here as in the hub, and so in the teacher's view */
  const same = async n => assert.deepEqual(await ev(() => { const R = COSMOS_HUB.read(), L = Stu.life(), s = x => [x.stage, x.fading, x.level, x.quick, x.due].join(); return R.stars.filter(x => s(R.state[x.id]) !== s(L[x.id])).map(x => [x.id, s(R.state[x.id]), s(L[x.id])]); }), [], n);
  const answer = right => ev(r => {
    const run = Run.now(), s = run.steps[run.pos], it = LK_QUESTIONS[Stu.SLUGS[Stu.by[s.star].t]].items.find(x => x.id === s.id), v = LKMark.variantOf(it, s.v), click = q => { const e = document.querySelector(q); if (e && !e.disabled) e.click(); return !!e; };
    const pick = (g, k) => click('.card [data-f="' + g + '"][data-i="' + k + '"]'), type = (g, t) => { const e = document.querySelector('.card [data-f=' + g + ']'); e.value = t; e.dispatchEvent(new Event('input', { bubbles: true })); }, good = l => l.findIndex(o => o.ok);
    if (r && it.type === 'mcq') { pick('one', good(it.options)); click('[data-act=check]'); }
    else if (r && it.type === 'numeric') { type('value', it.sf ? QText.fmtNum(v.answer, it.sf) : String(v.answer)); if (it.unit && it.unit.ask) type('unit', it.unit.accept ? it.unit.accept[0] : it.unit.accept_map[v[it.unit.accept_from]][0]); click('[data-act=check]'); }
    else click('[data-act=skip]');
  }, right);
  /** Do the set on screen: answers what it can, then hands it in. */
  const take = async (right, most) => { for (let k = 0; k < (most || 60) && await ev(() => !!Run.now()); k++) { await answer(right); await W(60); await ev(() => { const g = document.querySelector('.act .gold:not([disabled])'); if (g) g.click(); }); await W(60); } };

  await enter('isla');
  assert.match(f().url(), /student\/dashboard\.html/); assert.equal(await ev(() => Stu.who), 'Isla'); assert.equal((await rows()).length, 0); await same('nothing done yet');
  assert.equal(await outer(p).locator('[data-do=story]').count(), 0); assert.doesNotMatch(await outer(p).innerText('#rail'), /Demo|Chloe/); await outer(p).click('.off[data-do=me]'); assert.doesNotMatch(await outer(p).innerText('.fmenu'), /Demo|Chloe|again|Front/); await p.keyboard.press('Escape'); ok('a signed-in student has their own Home, with nothing made up and nothing saved by opening it');

  let r = await step('check', async () => { await ev(() => { Run.start({ type: 'check', star: 'S51' }); }); await f().waitForSelector('.card .act'); await take(true); }, 1);
  assert.equal(r[0].what, 'Star check'); assert.equal(r[0].star, 'S51'); assert.ok(JSON.parse(r[0].more).asked.length); const check1 = await ev(() => Stu.life().S51.stage); assert.ok(check1 >= 1);
  await wipe(); await again(); assert.equal(await ev(() => Stu.onStar('S51').filter(x => x.kind === 'Star check').length), 1); assert.equal(await ev(() => Stu.life().S51.stage), check1); await same('after a check'); ok('a check is saved once and comes back');

  r = await step('ratings', async () => { await ev(() => { location.hash = 'rate/7'; }); await f().click('[data-key=S52][data-rate="4"]'); });
  assert.ok(r.length >= 1 && r.every(x => x.what === 'Rating' && x.level === 4));
  /* the drawer in Tools knows about ratings made on the page since it loaded, and its Undo undoes only its own */
  r = await step('rating in Tools', async () => { await ev(() => { LKT.open(2, 7); }); await W(500); await f().click('#ltDrawer [data-key=S53][data-rate="2"]'); }, 1); assert.equal(r[0].level, 2);
  r = await step('undone', () => f().click('#ltDrawer [data-lt=undo]'), 1); assert.equal(r[0].level, 0); await ev(() => LKT.close && LKT.close()); await p.keyboard.press('Escape'); assert.equal(await ev(() => Stu.life().S52.level), 4); await step('nothing brought back', () => ev(() => Stu.save()), 0);
  /* a rating changed on the page afterwards isn't undone from the drawer */
  await ev(() => { LKT.open(2, 7); }); await W(500); await f().click('#ltDrawer [data-key=S53][data-rate="2"]'); await ev(() => LKT.close && LKT.close()); await p.keyboard.press('Escape'); await W(500); await ev(() => document.querySelector('#page [data-key=S53][data-rate="5"]').click()); await W(300);
  await ev(() => LKT.open(2, 7)); await W(500); assert.equal(await f().getAttribute('#ltDrawer [data-key=S53][data-rate="5"]', 'aria-checked'), 'true'); await step('old Undo', async () => { const u = await f().$('#ltDrawer [data-lt=undo]'); if (u) await u.click(); }, 0); assert.equal(await ev(() => Stu.life().S53.level), 5); await p.keyboard.press('Escape');
  r = await step('skill rating', () => ev(() => { const k = Object.keys(Dash.CORE)[0]; Dash.CORE[k].pts.forEach(q => { Stu.mine.skillRatings[q] = 2; }); Stu.save(); }), 1); assert.match(r[0].star, /^S1\./);
  r = await step('target grade', async () => { await outer(p).click('.off[data-do=me]'); await outer(p).click('.fmenu [data-in*=target]'); await f().click('[data-grade="7"]'); await p.keyboard.press('Escape'); }, 1); assert.equal(r[0].what, 'Profile');
  r = await step('extra time', () => ev(() => Stu.setExtra(50)), 1);
  await step('going round the site', async () => { for (const h of ['map', 'map/7', 'results', 'results/conf', 'results/exam', 'plan', 'plan/week', 'plan/goals', 'exams', 'resources', 'about', 'about/why/6', 'how', 'about/teachers', 'home']) { await ev(x => { location.hash = x; }, h); await W(250); } await nav(D); await home(); }, 0);
  await wipe(); await again(); assert.deepEqual(await ev(() => [Stu.life().S52.level, Object.values(Stu.mine.skillRatings).every(x => x === 2), Stu.mine.target, Stu.extra()]), [4, true, 7, 50]); await same('after ratings'); ok('ratings, skill ratings, target grade and extra time are saved once and come back; looking round saves nothing');

  r = await step('lesson', () => ev(() => { Stu.mine.learned.S55 = Date.now(); Stu.save(); Stu.save(); }), 1); assert.deepEqual([r[0].what, r[0].star], ['Lesson', 'S55']);
  await wipe(); await again(); assert.ok(await ev(() => Stu.mine.learned.S55 > 0)); await step('saving again', () => ev(() => Stu.save()), 0); ok('a finished lesson is saved once and comes back');

  /* an exam result the student adds: each change is a row, a deleted one stays deleted, and a script too old to keep them is sent none */
  const add = l => ev(l => localStorage.setItem('lk-added', JSON.stringify(l)), l), added = () => ev(() => JSON.parse(localStorage.getItem('lk-added')).filter(x => !x.gone).map(x => [x.id, x.name, x.day, x.got, x.of, x.by, x.full])), mock = { id: 'ADD-abcdef1', who: 'hub', name: "Year 10's mock", paper: '', topic: 0, day: '2026-11-20', got: 41, of: 70, by: 'school', full: true, made: Date.now() }, other = { ...mock, id: 'ADD-abcdef2', name: 'Jun 2019 Paper 1P', paper: 'IG-PH-1P-1906', by: 'self' };
  assert.equal(await ev(() => COSMOS_HUB.canAdd()), true); r = await step('two exam results added', () => add([mock, other]), 2); assert.deepEqual([r[0].what, r[0].got, r[0].of], ['Added exam', 41, 70]);
  await wipe(); await again(); assert.deepEqual(await added(), [['ADD-abcdef1', 'Year 10\u2019s mock', '2026-11-20', 41, 70, 'school', true], ['ADD-abcdef2', 'Jun 2019 Paper 1P', '2026-11-20', 41, 70, 'self', true]]);
  await step('one changed, one deleted', () => ev(() => { const l = JSON.parse(localStorage.getItem('lk-added')); l[0].got = 45; l[1].gone = true; localStorage.setItem('lk-added', JSON.stringify(l)); }), 2); await wipe(); await again(); assert.deepEqual((await added()).map(x => x[3]), [45]);
  await ev(() => { const m = JSON.parse(sessionStorage.getItem('hub:meta')); delete m.student.added; sessionStorage.setItem('hub:meta', JSON.stringify(m)); }); await step('an older script', () => add([{ ...mock, got: 1 }]), 0); assert.equal(await ev(() => COSMOS_HUB.canAdd()), false); await wipe(); await again(); assert.deepEqual((await added()).map(x => x[3]), [45]); ok('exam results a student adds are saved, changed and deleted, and come back');

  /* a test: added, changed and deleted in its own pop-up */
  const day = n => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10), dates = () => ev(() => Stu.tests().map(x => [x.topic, x.date]));
  r = await step('test date', async () => { await ev(() => TestPlan.open()); await f().selectOption('[data-t=topic]', '7'); await f().fill('#td', day(12)); await f().click('[data-test=save]'); }, 1); assert.equal(r[0].what, 'Test date');
  await wipe(); await again(); assert.deepEqual(await dates(), [[7, day(12)]]); await step('changed', async () => { await ev(() => TestPlan.open(Stu.tests()[0].id)); await f().fill('#td', day(15)); await f().click('[data-test=save]'); }, 1);
  await nav(D); await home(); assert.deepEqual(await dates(), [[7, day(15)]]); await wipe(); await again(); assert.deepEqual(await dates(), [[7, day(15)]]);
  await step('deleted', async () => { await ev(() => TestPlan.open(Stu.tests()[0].id)); await f().click('[data-test=del]'); }, 1); await wipe(); await again(); assert.deepEqual(await dates(), []); ok('test dates are saved, changed, deleted and come back');

  /* exam questions, on their own page and back, in the same tab */
  r = await step('exam question', async () => {
    await ev(() => { window.open(Stu.examUrl('S51')); }); await W(1500); await f().waitForSelector('.prow'); await f().click('.prow >> nth=0'); await W(400);
    const k = await f().$('[data-pick]'); if (k) await k.click(); const a = await f().$('[data-ans]'); if (a) await a.fill('neutrons'); await f().click('[data-commit]'); await W(400);
    for (let i = 0; i < 3; i++) { const d = await f().$('[data-done]'); if (d) await d.click(); await W(200); }
  }, 3); assert.deepEqual(r.map(x => x.what).sort(), ['Come back to', 'Exam question', 'Lost marks']); r = r.filter(x => x.what === 'Exam question'); assert.ok(p.context().pages().length === 1);
  await step('back to the student site', async () => { await nav(D); await home(); }, 0); assert.match(f().url(), /student\/dashboard/); assert.equal(await ev(() => Stu.exams().of > 0), true); await same('after an exam question'); ok('an exam question is saved once, opens in the same tab, and counts on the student site');

  /* questions to come back to: sent when something changes, not each time the list is written */
  const F0 = { part: 'IG-PH-1P-2001-Q3ciii', star: 'S51', by: 'student', t: Date.now(), who: 'hub', got: 1, of: 4, done: null }, fl = l => ev(x => localStorage.setItem('lk-flags', JSON.stringify(x)), l);
  r = await step('flagged', () => fl([F0]), 1); assert.equal(r[0].what, 'Come back to'); await step('written again', () => fl([F0]), 0); await step('cleared', () => fl([{ ...F0, done: F0.t + 5 }]), 1);
  await ev(() => { Stu.mine.noTest = { 2: 5 }; Stu.mine.confLog = { '2026-12-01': { 3: 3.4, 7: 0, s1: 2 } }; Stu.save(); }); await nav(D); await home(); await W(1500); await wipe(); await again(); assert.deepEqual(await ev(() => JSON.parse(localStorage.getItem('lk-flags')).filter(x => x.part === 'IG-PH-1P-2001-Q3ciii')), [{ ...F0, done: F0.t + 5 }]); assert.deepEqual(await ev(() => [Stu.mine.noTest, Stu.mine.confLog['2026-12-01']]), [{ 2: 5 }, { 3: 3.4, 7: 0, s1: 2 }]); ok('questions to come back to, and a skipped diagnostic test, come back');
  /* the year of their exams: an exam date in the Sheet that is in another year isn't theirs */
  const yr = y => ev(y => { const p = JSON.parse(localStorage.getItem('lk-profile')); p.examYear = y; localStorage.setItem('lk-profile', JSON.stringify(p)); return COSMOS_HUB.read().student; }, y), due = Date.UTC(2027, 4, 25);
  assert.equal(await ev(() => Stu.base.examYear), null); r = await step('exam year', () => yr(2029), 1); assert.equal(r[0].what, 'Profile'); await wipe(); await again(); assert.equal(await ev(() => Stu.base.examYear), 2029);
  await ev(d => { const m = JSON.parse(sessionStorage.getItem('hub:meta')); m.student.exam = d; sessionStorage.setItem('hub:meta', JSON.stringify(m)); }, due); assert.equal(await ev(() => COSMOS_HUB.read().student.exam), null); assert.equal((await yr(2027)).exam, due); await W(1300); await nav(D); await home();
  assert.equal(await ev(() => { const m = JSON.parse(sessionStorage.getItem('hub:meta')), k = 'hub:lk-profile', p = JSON.parse(sessionStorage.getItem(k)); delete m.student.examYear; delete p.examYear; const was = [sessionStorage.getItem('hub:meta'), sessionStorage.getItem(k)]; sessionStorage.setItem('hub:meta', JSON.stringify(m)); sessionStorage.setItem(k, JSON.stringify(p)); const y = COSMOS_HUB.read().student.examYear; sessionStorage.setItem('hub:meta', was[0]); sessionStorage.setItem(k, was[1]); return String(y); }), 'undefined'); ok('the year of a student\'s exams is kept, and an exam date from another year is left out');
  /* a paper: its rows as topic-views.js saves them, one for the website's marks and one for the student's */
  const t0 = Date.now(); r = await step('paper', () => ev(t => { const l = JSON.parse(localStorage.getItem('lk-rad-results') || '[]'); l.push({ id: 'pp-' + t.toString(36) + '-S51a', t, star: 'S51', kind: 'Topic review', part: 'Paper RAD-1 timed', auto: true, got: 14, of: 16, parts: [['P7.1a', 8, 9], ['P7.1b', 6, 7]] }, { id: 'pp-' + t.toString(36) + '-S52s', t, star: 'S52', kind: 'Topic review', part: 'Paper RAD-1 timed', auto: false, got: 10, of: 16, parts: [['P7.2a', 10, 16]] });
    localStorage.setItem('lk-rad-results', JSON.stringify(l)); }, t0), 2);
  await wipe(); await again(); assert.deepEqual(await ev(() => Dash.tests().filter(x => x.name === 'Radioactivity paper').map(x => [x.got, x.of, x.loose])), [[24, 32, false]]); assert.equal(await ev(() => Dash.average().n), 3); assert.deepEqual(await ev(() => Dash.tests().filter(x => /mock/.test(x.name)).map(x => x.of)), [88, 70]);      // the paper, the made-up mock and the one the student added
  await same('after a paper'); await step('nothing sent twice', async () => { await nav(D); await home(); await ev(() => Stu.save()); }, 0); ok('a paper is one sitting with its name and grade after signing in again, and its stars match the hub');

  /* a paper the student hadn't finished (John, 25 Dec): set aside, put back, on this laptop and another */
  const pp = 'pp-' + (t0 + 5).toString(36), seen = () => ev(s => [Dash.tests().filter(x => x.name === 'Radioactivity paper').length, Stu.mine.results.filter(r => r.id.indexOf(s) === 0).length, JSON.parse(localStorage.getItem('lk-papers')).filter(p => p.sit === s).map(p => [!!p.aside, p.counts, p.got, p.of])], pp), put = o => ev(([s, o]) => { const l = JSON.parse(localStorage.getItem('lk-not-counted') || '{}'); if (o) l[s] = true; else delete l[s]; localStorage.setItem('lk-not-counted', JSON.stringify(l)); }, [pp, o]), marks = await ev(() => Stu.exams().of);
  await step('a paper left early', () => ev(([s, t]) => { const l = JSON.parse(localStorage.getItem('lk-rad-results')); l.push({ id: s + '-S51a', t, star: 'S51', kind: 'Topic review', part: 'Paper RAD-1 timed early', auto: true, got: 1, of: 16, parts: [['P7.1a', 1, 16]] }, { id: s + '-S52s', t, star: 'S52', kind: 'Topic review', part: 'Paper RAD-1 timed early', auto: false, got: 0, of: 16, parts: [['P7.2a', 0, 16]] }); localStorage.setItem('lk-rad-results', JSON.stringify(l)); }, [pp, t0 + 5]), 2);
  await wipe(); await again(); assert.deepEqual((await seen()).slice(1), [2, [[false, true, 1, 32]]]); assert.equal(await ev(() => COSMOS_HUB.setsAside()), true);
  r = await step('set aside', () => put(true), 1); assert.equal(r[0].what, 'Not counted'); await step('reload', async () => { await nav(D); await home(); }, 0); assert.deepEqual((await seen()).slice(1), [0, [[true, false, 1, 32]]]); assert.equal(await ev(() => Stu.exams().of), marks); await same('after setting a paper aside');
  await wipe(); await again(); assert.deepEqual((await seen()).slice(1), [0, [[true, false, 1, 32]]]); await same('and after signing in again');
  await step('put back', () => put(false), 1); await nav(D); await home(); assert.deepEqual((await seen()).slice(1), [2, [[false, true, 1, 32]]]); await same('after putting it back'); await step('set aside again', () => put(true), 1); await wipe(); await again();
  await step('a finished paper stays', () => ev(t => { const s = 'pp-' + t.toString(36); localStorage.setItem('lk-not-counted', JSON.stringify({ ...JSON.parse(localStorage.getItem('lk-not-counted')), [s]: true })); return localStorage.getItem('lk-not-counted').includes(s); }, t0), 0); assert.equal(await ev(t => localStorage.getItem('lk-not-counted').includes('pp-' + t.toString(36)), t0), false); ok('a paper not finished is set aside and put back, and a finished one can\'t be');

  /* tests made another way (John, 26 Dec): weak spots count only when added to the record, notes on and reattempts never */
  const mk = (n, id) => ({ s: 'pp-' + (t0 + n).toString(36), n, id }), made = [mk(20, 'TEST-7-32-ab1'), mk(21, 'TEST-7-32-ab2-weak'), mk(22, 'TEST-7-32-ab3-redo'), mk(23, 'TEST-7-32-ab4-notes'), mk(24, 'TEST-2-7-32-ab5-weak-notes'), mk(25, 'TEST-7-32-ab6-weak-long'), mk(26, 'TEST-7-32-ab7-calc'), mk(27, 'TEST-7-32-ab8-challenge')], tell = () => ev(l => l.map(x => { const p = JSON.parse(localStorage.getItem('lk-papers')).filter(p => p.sit === x.s)[0]; return [p.name, p.counts]; }), made);
  const sum = () => ev(() => [Stu.exams().of, Stu.onStar('S51').length, Stu.mine.results.filter(r => r.notes).length]), was51 = await sum();
  await step('eight made tests', () => ev(([m, t]) => { const l = JSON.parse(localStorage.getItem('lk-rad-results')); m.forEach(x => l.push({ id: x.s + '-S51a', t: t + x.n, star: 'S51', kind: 'Topic review', part: 'Paper ' + x.id + ' timed', auto: true, got: 20, of: 32, parts: [['IG-PH-1P-2001-Q1', 20, 30]] })); localStorage.setItem('lk-rad-results', JSON.stringify(l)); }, [made, t0]), 8);
  await wipe(); await again(); const T7 = 'Radioactivity test'; assert.deepEqual(await tell(), [[T7, true], [T7 + ', weak spots', false], [T7 + ', reattempt', false], [T7 + ', notes on', false], ['Electricity and Radioactivity test, weak spots, notes on', false], [T7 + ', weak spots, long answers', false], [T7 + ', calculations', false], [T7 + ', challenge', false]]);
  { const now = await sum(); assert.deepEqual(now.map((x, i) => x - was51[i]), [180, 6, 2]); }      // marks earned with the notes open are kept, but are on no star and in no percentage
  const rec = on => ev(([m, on]) => { const o = {}; if (on) m.forEach(x => { o[x.s] = true; }); localStorage.setItem('lk-on-record', JSON.stringify(o)); }, [made.slice(1), on]);
  r = await step('added to the record', () => rec(true), 7); assert.equal(r[0].what, 'Not counted'); await wipe(); await again(); assert.deepEqual((await tell()).map(x => x[1]), [true, true, false, false, false, false, false, false]); assert.equal(await ev(s => !!JSON.parse(localStorage.getItem('lk-on-record'))[s], made[1].s), true); assert.equal(await ev(() => Object.keys(JSON.parse(localStorage.getItem('lk-not-counted'))).length), 1);
  await step('taken off again', () => rec(false), 7); await wipe(); await again(); assert.deepEqual((await tell()).map(x => x[1]), [true, false, false, false, false, false, false, false]); await same('after tests made another way'); ok('a weak spots test counts only when added to the record; notes on, reattempts and challenges never do; each has its name');

  /* a core skill star, and a lesson finished in a simulation */
  r = await step('core skill check', async () => { await nav(S + 'mockups/lightkeeper/skills/index.html#star/K3/check'); await W(900); assert.match(f().url(), /who=hub/); await ev(() => { const l = JSON.parse(localStorage.getItem('lk-skills-results') || '[]'); l.push({ id: 'K3-abcdefgh1', star: 'K3', kind: 'Star check', part: 'K3', got: 6, of: 10, auto: true, t: Date.now(), who: 'hub', asked: [['S1.10-three#48213', 1]] }); localStorage.setItem('lk-skills-results', JSON.stringify(l)); }); }, 1);
  await wipe(); await again(); assert.equal(await ev(() => Dash.coreLife().K3.stage), 2); ok('a core skill star comes back');
  r = await step('lesson in a simulation', () => ev(() => { const l = JSON.parse(localStorage.getItem('lk-learned')); l.push({ id: 'lab-lesson-1', star: 'S53', t: Date.now() }); localStorage.setItem('lk-learned', JSON.stringify(l)); }), 1); await step('found by the student site', async () => { await nav(D); await home(); await W(300); assert.ok(await ev(() => Stu.mine.learned.S53 > 0)); }, 0); ok('a lesson finished in a simulation is found, and not sent twice');

  /* diagnostic test */
  r = await step('diagnostic test', async () => { await ev(() => { Run.start({ type: 'diagnostic', t: 7 }); }); await f().waitForSelector('.card .act'); await take(true); }); assert.ok(r.length >= 6 && r.every(x => x.what === 'Diagnostic test')); await same('after a diagnostic test'); await wipe(); await again(); await same('and after signing in again'); ok('a diagnostic test saves one row a key idea');

  /* the planner and a quiz left half way, kept in a tab of their own: one row a student */
  const kept = () => p.evaluate(w => { FakeGoogle.beforeCall(); const s = FakeGoogle.sheet('Planner'); return s ? s.rows.slice(1).filter(r => r[0].startsWith(w)).map(r => r[2]) : []; }, who);
  await step('planner', async () => { await ev(() => { location.hash = 'plan/goals'; }); await W(300); await f().click('[data-pl=goal][data-k=phys][data-n="15"]'); await ev(() => Run.start({ type: 'check', star: 'S57' })); await f().waitForSelector('.card .act');
    for (let k = 0; k < 4 && await ev(() => Run.now().pos === 0); k++) { await answer(false); await W(100); await ev(() => { const g = document.querySelector('.act .gold:not([disabled])'); if (g) g.click(); }); await W(100); }      // the first question may have two parts
    await nav(S + 'hub/start.html'); await W(1500); }, 0);
  assert.equal((await kept()).length, 1); assert.doesNotMatch((await kept())[0], /"resp":\{"/); const half = await ev(() => { const r = Run.all()[0]; return [r.star, r.pos, r.steps.length]; }); assert.deepEqual(half.slice(0, 2), ['S57', 1]);
  await wipe(); await again(); assert.deepEqual(await ev(() => { const r = Run.all()[0]; return [r.star, r.pos, r.steps.length]; }), half); assert.equal(await ev(() => Stu.mine.plan.goals.phys), 15);
  await ev(() => Run.start({ type: 'check', star: 'S57' })); await f().waitForSelector('.card .act'); await take(true); await W(300); assert.equal(await ev(() => Stu.onStar('S57').pop().of), half[2]); assert.equal((await kept()).length, 1); ok('the planner and a half-finished quiz come back, and the quiz can be finished');

  /* covered in school (John, 25 Dec): kept with the planner; a date or key idea that can't be right is not taken */
  const school = { 2: { from: '2026-09-01', to: '2026-10-20' }, 3: { from: '2026-11-03', ideas: { S22: '2026-11-05' }, not: { S24: '2026-12-26' } }, 5: { none: '2026-12-26' } };
  await step('covered in school', async () => { await ev(x => { Stu.mine.school = x; Stu.save(); }, school); await nav(S + 'hub/start.html'); await W(1500); }, 0);
  await wipe(); await again(); assert.deepEqual(await ev(() => Stu.mine.school), school); assert.deepEqual(await ev(() => StudentSchool.covered().topics), [2, 3]); await same('after covered in school'); assert.equal((await kept()).length, 1); ok('what has been covered in school comes back, and changes no star');

  /* another laptop keeps a newer planner: an older tab takes it when it signs in again */
  await nav(D); await home(); await W(1500);      // this tab has nothing of its own waiting
  await p.evaluate(() => { FakeGoogle.as('isla.test@example.test'); const o = JSON.parse(api_start(null).kept.s).v.plan; o.goals.phys = 60; api_save([{ id: 'other-laptop-1', t: Date.now(), type: 'kept', keep: JSON.stringify({ plan: o }) }], null, api_start(null).student.key); });
  await ev(() => Run.start({ type: 'check', star: 'S58' })); await f().waitForSelector('.card .act'); await answer(false); await W(100); await ev(() => document.querySelector('.act .gold').click()); await nav(D); await home(); await W(1500);      // a quiz started here meanwhile leaves the other laptop's planner alone
  assert.equal(JSON.parse((await kept())[0]).v.plan.goals.phys, 60); assert.equal(JSON.parse((await kept())[0]).v.run.star, 'S58');
  await nav(S + 'hub/start.html'); await W(2000); await home(); assert.equal(await ev(() => Stu.mine.plan.goals.phys), 60); assert.equal(await ev(() => Run.all()[0].star), 'S58'); ok('a newer planner from another laptop is not written over');

  /* every kind of page stays in the hub's frame, by name too */
  for (const u of ['mockups/lightkeeper/topic/test.html?t=7&marks=15&who=hub&student=hub', 'mockups/lightkeeper/topic/paper.html?id=IG-PH-1P-2406&who=hub', 'mockups/lightkeeper/topic/radioactivity.html?who=hub#review', 'mockups/lightkeeper/questions/index.html?topic=radioactivity#S51/check', 'mockups/lightkeeper/skills/index.html#8.3', ...['forces', 'electricity', 'waves', 'energy', 'matter', 'radioactivity'].map(x => 'mockups/lightkeeper/sims/' + x + '-lab.html')]) {
    await nav(S + u); await W(900); assert.deepEqual(await ev(() => [top.frames[0] && parent.name, !!window.COSMOS_HUB]), ['cosmos-frame', true], u);
  }
  await nav(D); await home(); assert.equal(await ev(() => Stu.who), 'Isla'); ok('tests, papers, reviews, checks, skills and simulations all stay signed in');

  await p.evaluate(() => { FakeGoogle.offline = true; }); await ev(() => { Stu.mine.results.push({ id: 's' + Date.now() + '-0', star: 'S56', kind: 'Star check', got: 6, of: 10, auto: true, t: Date.now(), asked: [] }); Stu.save(); }); await W(900); assert.equal(await outer(p).evaluate(() => document.querySelector('.sav').textContent), 'Not saved yet');
  await p.evaluate(() => { FakeGoogle.offline = false; }); await W(9000); assert.equal(await outer(p).evaluate(() => document.querySelector('.sav').textContent), 'Saved'); assert.equal((await rows()).filter(x => x.star === 'S56' && x.what === 'Star check').length, 1); ok('work done offline says so, then is saved once');

  /* made-up students with months of work: the same stages as the hub works out, on both courses */
  for (const n of ['aisha', 'ben', 'chen', 'diya']) { if (!(await p.evaluate(w => FakeGoogle.sheet('Students').rows.some(x => x[0].startsWith(w)), n))) continue; await enter(n); await same(n); assert.equal((await ev(() => COSMOS_HUB.status())).waiting, 0); console.log('     ' + n + ': ' + JSON.stringify(await ev(() => [LK_ROUTE, Stu.mine.results.length, Stu.STARS.filter(s => Stu.life()[s.id].stage >= 2).length]))); }
  ok('students with months of work show the same stages as the hub');

  /* the demo outside the hub is as it was */
  const q = await (await b.newContext({ viewport: { width: 1280, height: 700 } })).newPage(); q.on('pageerror', e => errs.push('demo: ' + e.message)); await q.goto(D + '?as=chloe'); await q.waitForFunction(() => window.Dash && document.querySelector('#page main'));
  assert.deepEqual(await q.evaluate(() => [Stu.who, !!window.COSMOS_HUB, !!document.querySelector('.sty'), !!document.querySelector('.h-sv'), Stu.base.results.length > 50]), ['Chloe', false, true, false, true]); ok('the demo with made-up students is as it was');
  if (errs.length) console.log(errs); assert.equal(errs.length, 0); ok('no page errors'); await b.close();
})().catch(e => { console.error(e); process.exit(1); });
