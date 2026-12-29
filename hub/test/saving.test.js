/* Browser test: work done on each kind of page reaches the pretend Sheet once. Needs a server on the repo root, port 8123.
   Run: node hub/test/saving.test.js */
const { chromium } = require('playwright'), assert = require('assert'), { outer, inner, visit } = require('./inside.js');
(async () => {
  const b = await chromium.launch(), p = await (await b.newContext({ viewport: { width: 1280, height: 700 } })).newPage(), errs = [];
  /* story mode has its own test (story.test.js); here the website is as the school has it until that's turned on (STORY_LIVE in live.js) */
  await p.context().addInitScript(() => { window.COSMOS_STORY_OFF = true; });
  p.on('dialog', d => d.accept());
  p.on('pageerror', e => errs.push(e.message));
  const S = 'http://localhost:8123/', L = S + 'mockups/lightkeeper/', f = () => inner(p), W = t => p.waitForTimeout(t);
  const rows = () => p.evaluate(() => (FakeGoogle.beforeCall(), FakeGoogle).sheet('CosmosLog').rows.slice(1).filter(r => r[2].startsWith('isla')).map(r => ({ id: r[1], done: +new Date(r[3]), what: r[4], star: r[5] || r[6], got: r[8], of: r[9], miss: r[12] })));
  const step = async (name, go) => { const n = (await rows()).length; await go(); await W(1200); const r = (await rows()).slice(n); console.log('     ' + name + ': ' + JSON.stringify(r.map(x => [x.what, x.star, x.got, x.of]))); return r; };
  const ok = n => console.log('ok   ' + n), saved = () => f().evaluate(() => COSMOS_HUB.status());
  await p.goto(S + 'hub/demo.html?reset=1&as=isla.test@example.test'); await W(2500);

  await visit(p, L + 'topic/radioactivity.html#S51/exam'); await W(1000);
  let r = await step('exam question', async () => {
    await f().click('.prow >> nth=0'); await W(300);
    const pick = await f().$('[data-pick]'); if (pick) await pick.click();
    const box = await f().$('[data-ans]'); if (box) await box.fill('neutrons');
    await f().click('[data-commit]'); await W(300);
    for (let i = 0; i < 3; i++) { const d = await f().$('[data-done]'); if (d) await d.click(); await W(200); }
  });
  assert.deepEqual(r.map(x => x.what).sort(), ['Come back to', 'Exam question', 'Lost marks']); r = r.filter(x => x.what === 'Exam question'); assert.ok(Math.abs(r[0].done - Date.now()) < 20000); ok('one exam part saves one row, one for the reason the website worked out, and one to come back to it');

  // the pages' own way of saving, with and without an id and time
  const add = (page, star, kind, extra) => f().evaluate(([k, x]) => { const a = JSON.parse(localStorage.getItem(k) || '[]'); a.push(x); localStorage.setItem(k, JSON.stringify(a)); }, ['lk-' + page + '-results', Object.assign({ star, kind, got: 3, of: 4, auto: true, date: '22 Dec' }, extra)]);
  for (const [kind, extra] of [['Topic review', { id: Date.now() + '-abc12', t: Date.now() }], ['Star check', { t: Date.now() }], ['Lab check', {}]]) {
    r = await step(kind, () => add('rad', 'S52', kind, extra)); assert.equal(r.length, 1); assert.equal(r[0].what, kind);
  }
  r = await step('skill', () => add('skills', 'S2.6', 'Skill test', { part: '8.3' })); assert.equal(r.length, 1); ok('topic reviews, Star checks, labs and core skills each save one row, with or without an id');

  const long = () => add('skills', 'K12', 'Long answer', { got: 5, of: 6, auto: false, part: 'IG-PH-2P-2311-Q4b', who: 'hub' }), can = on => f().evaluate(x => { const m = JSON.parse(sessionStorage.getItem('hub:meta')); m.student.long = x; sessionStorage.setItem('hub:meta', JSON.stringify(m)); }, on);
  r = await step('long-answer practice', long); assert.deepEqual(r.map(x => [x.what, x.star, x.got, x.of]), [['Long answer', 'K12', 5, 6]]);
  await can(false); r = await step('the same with an older script', long); assert.equal(r.length, 0); assert.equal((await saved()).refused, 0); await can(true); ok('long-answer practice saves one row, and an older script is not asked to keep it');

  // finished lessons
  r = await step('lesson finished', () => f().evaluate(() => localStorage.setItem('lk-learned', JSON.stringify([{ id: 'lesson-0001', star: 'S55', t: Date.now() }])))); assert.deepEqual(r.map(x => [x.what, x.star]), [['Lesson', 'S55']]);
  await visit(p, S + 'hub/start.html'); await W(2500); assert.deepEqual(JSON.parse(await f().evaluate(() => localStorage.getItem('lk-learned'))).map(x => x.star), ['S55']); ok('a finished lesson is saved and comes back');

  // test dates: added, changed, removed; a past one that a page drops stays
  const tests = l => f().evaluate(x => localStorage.setItem('lk-tests', JSON.stringify(x)), l), a1 = { id: 'a1', topic: 7, date: '2090-01-12' }, old = { id: 'b2', topic: 0, date: '2026-05-25' };
  r = await step('test dates added', () => tests([a1, old])); assert.deepEqual(r.map(x => x.what), ['Test date', 'Test date']);
  r = await step('test date changed', () => tests([{ ...a1, date: '2090-01-14' }, old])); assert.equal(r.length, 1); r = await step('same again', () => tests([{ ...a1, date: '2090-01-14' }, old])); assert.equal(r.length, 0);
  await visit(p, S + 'hub/start.html'); await W(2500); const back = () => f().evaluate(() => localStorage.getItem('lk-tests')); assert.deepEqual(JSON.parse(await back()), [old, { ...a1, date: '2090-01-14' }]);
  r = await step('test date removed, past one dropped', () => tests([])); assert.equal(r.length, 1); await visit(p, S + 'hub/start.html'); await W(2500); assert.deepEqual(JSON.parse(await back()), [old]);
  r = await step('past test deleted', () => tests([{ ...old, gone: true }])); assert.equal(r.length, 1); await visit(p, S + 'hub/start.html'); await W(2500); assert.deepEqual(JSON.parse(await back()), []);
  ok('test dates: added, changed and removed, and past ones kept');

  // the Feedback box, on a page with a dark background
  const notes = () => p.evaluate(() => { FakeGoogle.beforeCall(); return FakeGoogle.sheet('Feedback').rows.slice(1).filter(r => r[2].startsWith('isla')).map(r => r.slice(4, 11)); });
  await visit(p, L + 'topic/radioactivity.html#S51/exam'); await W(600); await f().addStyleTag({ url: L + 'feedback.css' }); await f().addScriptTag({ url: L + 'feedback.js' });
  await f().evaluate(() => { document.documentElement.dataset.feedbackTheme = 'dark'; CosmosFeedback.here(() => ({ about: 'question', item: 'S51-03#2', name: 'Question 3 of 10, Atoms and isotopes' })); CosmosFeedback.open(); });
  await f().click('[data-why=wrong]'); await f().fill('.cfb textarea', '=1+1 looks odd'); await p.screenshot({ path: '/tmp/feedback-dark.png' });
  r = await step('feedback', () => f().click('.cfb-send')); assert.equal(r.length, 0); const n1 = await notes(); assert.equal(n1.length, 1); assert.deepEqual(n1[0].slice(0, 4), ['question', 'S51-03#2', 'Question 3 of 10, Atoms and isotopes', 'Wrong']); assert.equal((await saved()).waiting, 0);
  assert.equal(await f().evaluate(() => localStorage.getItem('lk-feedback')), '[]'); ok('feedback is saved once in its own tab, and not kept in the browser');

  await p.evaluate(() => { FakeGoogle.offline = true; }); await add('rad', 'S53', 'Star check', {}); await W(800);
  assert.equal((await saved()).waiting, 1); assert.ok((await saved()).problem);
  await p.evaluate(() => { FakeGoogle.offline = false; }); await W(9000);
  assert.equal((await saved()).waiting, 0); assert.equal((await rows()).filter(x => x.star === 'S53').length, 1); ok('a result made while offline is saved once when the connection returns');

  r = await step('unknown kind', () => add('rad', 'S52', 'Something new', {})); assert.equal(r.length, 0); assert.equal((await saved()).refused, 1);
  await visit(p, S + 'mockups/student/dashboard.html'); await W(2000); assert.match(await outer(p).innerText('.sav'), /1 not saved/); await p.screenshot({ path: '/tmp/refused.png' });
  await p.reload(); await W(3500); assert.match(await outer(p).innerText('.sav'), /1 not saved/); ok('a refused result is kept, and Home says it is not saved, also after signing in again');

  // the website started again: it must get what was saved since the page opened
  await visit(p, S + 'hub/start.html'); await W(2500);
  assert.ok(await f().evaluate(() => COSMOS_HUB && JSON.stringify(Object.keys(sessionStorage).map(k => sessionStorage[k])).includes('S53'))); ok('starting again brings back work saved since');

  // two tabs, both offline, one student
  const p2 = await p.context().newPage(); p2.on('pageerror', e => errs.push(e.message)); await p2.goto(S + 'hub/demo.html?as=isla.test@example.test'); await p2.waitForTimeout(2500);
  const f2 = () => inner(p2), put = (fr, star) => fr.evaluate(x => { const k = 'lk-rad-results', a = JSON.parse(localStorage.getItem(k) || '[]'); a.push({ star: x, kind: 'Star check', got: 3, of: 4, auto: true }); localStorage.setItem(k, JSON.stringify(a)); }, star);
  await visit(p, S + 'mockups/student/dashboard.html'); await W(1500); for (const t of [p, p2]) await t.evaluate(() => { FakeGoogle.offline = true; });
  for (let i = 0; i < 8; i++) { await Promise.all([put(f(), 'S58'), put(f2(), 'S56')]); }
  await W(500);      // one tab's writes take a moment to show in the other
  assert.equal((await saved()).waiting, 16); await p.evaluate(() => { FakeGoogle.offline = false; }); await W(20000); await p2.evaluate(() => { FakeGoogle.offline = false; }); await W(30000);
  r = await rows(); assert.deepEqual([r.filter(x => x.star === 'S58').length, r.filter(x => x.star === 'S56').length, (await saved()).waiting], [8, 8, 0]); await p2.close(); ok('two tabs offline: all 16 results saved, none lost or doubled');

  // no room left in the browser
  const calls = await p.evaluate(() => { window.N = 0; const s = window.api_save; window.api_save = function () { window.N++; return s.apply(this, arguments); }; return 0; });
  await f().evaluate(() => { for (const s of [localStorage, sessionStorage]) for (let n = 1 << 21; n > 0; n = n >> 1) { try { for (let i = 0; i < 9; i++) s.setItem('fill' + n + '-' + i, 'x'.repeat(n)); } catch (e) {} } });
  await put(f(), 'S57').catch(() => {}); await W(1500); // (the pretend Sheet itself lives in localStorage, so look at it before it is read back)
  assert.equal(await p.evaluate(() => FakeGoogle.sheet('CosmosLog').rows.filter(r => r[5] === 'S57' && r[2].startsWith('isla')).length), 1); assert.equal((await saved()).waiting, 0);
  await p.evaluate(() => { window.N = 0; }); await f().evaluate(() => { const k = 'lk-rad-results', a = JSON.parse(localStorage.getItem(k) || '[]'); a.push({ star: 'S57', kind: 'Something new', got: 3, of: 4 }); try { localStorage.setItem(k, JSON.stringify(a)); } catch (e) {} }); await W(2500);
  assert.ok(await p.evaluate(() => window.N) <= 2); assert.equal((await saved()).waiting, 0); assert.ok((await saved()).refused >= 1);
  await f().evaluate(() => { for (const s of [localStorage, sessionStorage]) Object.keys(s).filter(k => /^fill/.test(k)).forEach(k => s.removeItem(k)); }); ok('a full browser still saves, and the warning does not stick');

  // many quick changes go together
  await p.evaluate(() => { window.N = 0; }); await f().evaluate(() => { const R = JSON.parse(localStorage.getItem('lk-rate5') || '{}'); for (let i = 1; i < 25; i++) { R['P1.' + i] = 1 + i % 5; localStorage.setItem('lk-rate5', JSON.stringify(R)); } }); await W(2500);
  assert.equal((await saved()).waiting, 0); assert.ok(await p.evaluate(() => window.N) <= 3); ok('24 quick ratings take at most 3 saves');

  // someone else signs in to Google
  await p.evaluate(() => { FakeGoogle.as('sofia.test@example.test'); }); await put(f(), 'S58'); await W(1200);
  assert.match(await p.innerText('body'), /different person is signed in/); assert.equal(await p.locator('#site').count(), 0); await p.screenshot({ path: '/tmp/changed.png' }); ok('a change of Google account closes the website and says so');

  // only the school's own page may start the website
  const q = await b.newPage(); await q.route('https://site.test/**', async x => x.fulfill({ response: await q.request.get(x.request().url().replace('https://site.test/', S)) })); await q.route('https://evil-script.googleusercontent.com/', x => x.fulfill({ contentType: 'text/html', body: '<iframe name="cosmos-frame" src="https://site.test/hub/start.html"></iframe><script>onmessage=e=>e.source.postMessage({cosmos:1,type:"start",data:{student:{key:"x",name:"x"},ratings:{},results:[],exams:[]}},"*")</script>' }));
  await q.goto('https://evil-script.googleusercontent.com/'); await q.waitForTimeout(2000);
  const fr = q.frames()[1]; assert.match(fr.url(), /start\.html/); assert.match(await fr.innerText('#m'), /set up for this link/); ok('another Google script page cannot start the website');
  await p.reload(); await W(2500); await visit(p, L + 'sims/forces-lab.html'); await W(2500); assert.equal(await f().isVisible('#newTabBtn'), false); ok('labs do not offer a new tab inside the hub');
  assert.deepEqual(errs, []); ok('no page errors'); await b.close();
})().catch(e => { console.log('FAIL ' + e.message); process.exit(1); });
