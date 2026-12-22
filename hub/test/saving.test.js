/* Browser test: work done on each kind of page reaches the pretend Sheet once. Needs a server on the repo root, port 8123.
   Run: node hub/test/saving.test.js */
const { chromium } = require('playwright'), assert = require('assert');
(async () => {
  const b = await chromium.launch(), p = await (await b.newContext({ viewport: { width: 1280, height: 700 } })).newPage(), errs = [];
  p.on('pageerror', e => errs.push(e.message));
  const S = 'http://localhost:8123/', L = S + 'mockups/lightkeeper/', f = () => p.frame({ name: 'cosmos-frame' }), W = t => p.waitForTimeout(t);
  const rows = () => p.evaluate(() => FakeGoogle.sheet('CosmosLog').rows.slice(1).filter(r => r[2].startsWith('isla')).map(r => ({ id: r[1], done: +new Date(r[3]), what: r[4], star: r[5] || r[6], got: r[8], of: r[9], miss: r[12] })));
  const step = async (name, go) => { const n = (await rows()).length; await go(); await W(1200); const r = (await rows()).slice(n); console.log('     ' + name + ': ' + JSON.stringify(r.map(x => [x.what, x.star, x.got, x.of]))); return r; };
  const ok = n => console.log('ok   ' + n), saved = () => f().evaluate(() => COSMOS_HUB.status());
  await p.goto(S + 'hub/demo.html?reset=1&as=isla.test@example.test'); await W(2500);

  await f().goto(L + 'topic/radioactivity.html#S51/exam'); await W(1000);
  let r = await step('exam question', async () => {
    await f().click('.prow >> nth=0'); await W(300);
    const pick = await f().$('[data-pick]'); if (pick) await pick.click();
    const box = await f().$('[data-ans]'); if (box) await box.fill('neutrons');
    await f().click('[data-commit]'); await W(300);
    for (let i = 0; i < 3; i++) { const d = await f().$('[data-done]'); if (d) await d.click(); await W(200); }
  });
  assert.equal(r.length, 1); assert.equal(r[0].what, 'Exam question'); assert.ok(Math.abs(r[0].done - Date.now()) < 20000); ok('one exam part saves one row');

  // the pages' own way of saving, with and without an id and time
  const add = (page, star, kind, extra) => f().evaluate(([k, x]) => { const a = JSON.parse(localStorage.getItem(k) || '[]'); a.push(x); localStorage.setItem(k, JSON.stringify(a)); }, ['lk-' + page + '-results', Object.assign({ star, kind, got: 3, of: 4, auto: true, date: '22 Dec' }, extra)]);
  for (const [kind, extra] of [['Topic review', { id: Date.now() + '-abc12', t: Date.now() }], ['Star check', { t: Date.now() }], ['Lab check', {}]]) {
    r = await step(kind, () => add('rad', 'S52', kind, extra)); assert.equal(r.length, 1); assert.equal(r[0].what, kind);
  }
  r = await step('skill', () => add('skills', 'S2.6', 'Skill test', { part: '8.3' })); assert.equal(r.length, 1); ok('topic reviews, Star checks, labs and core skills each save one row, with or without an id');

  await p.evaluate(() => { FakeGoogle.offline = true; }); await add('rad', 'S53', 'Star check', {}); await W(800);
  assert.equal((await saved()).waiting, 1); assert.ok((await saved()).problem);
  await p.evaluate(() => { FakeGoogle.offline = false; }); await W(9000);
  assert.equal((await saved()).waiting, 0); assert.equal((await rows()).filter(x => x.star === 'S53').length, 1); ok('a result made while offline is saved once when the connection returns');

  r = await step('unknown kind', () => add('rad', 'S52', 'Something new', {})); assert.equal(r.length, 0); assert.equal((await saved()).refused, 1);
  await f().goto(S + 'hub/home.html'); await W(1200); assert.match(await f().innerText('.saved'), /1 result not saved/); await p.screenshot({ path: '/tmp/refused.png' });
  await p.reload(); await W(3500); assert.match(await f().innerText('.saved'), /1 result not saved/); ok('a refused result is kept, and Home says it is not saved, also after signing in again');

  // the website started again: it must get what was saved since the page opened
  await f().goto(S + 'hub/start.html'); await W(2500);
  assert.ok(await f().evaluate(() => COSMOS_HUB && JSON.stringify(Object.keys(sessionStorage).map(k => sessionStorage[k])).includes('S53'))); ok('starting again brings back work saved since');

  // only the school's own page may start the website
  const q = await b.newPage(); await q.route('https://site.test/**', async x => x.fulfill({ response: await q.request.get(x.request().url().replace('https://site.test/', S)) })); await q.route('https://evil-script.googleusercontent.com/', x => x.fulfill({ contentType: 'text/html', body: '<iframe name="cosmos-frame" src="https://site.test/hub/start.html"></iframe><script>onmessage=e=>e.source.postMessage({cosmos:1,type:"start",data:{student:{key:"x",name:"x"},ratings:{},results:[],exams:[]}},"*")</script>' }));
  await q.goto('https://evil-script.googleusercontent.com/'); await q.waitForTimeout(2000);
  const fr = q.frames()[1]; assert.match(fr.url(), /start\.html/); assert.match(await fr.innerText('#m'), /set up for this link/); ok('another Google script page cannot start the website');
  await f().goto(L + 'sims/forces-lab.html'); await W(2500); assert.equal(await f().isVisible('#newTabBtn'), false); ok('labs do not offer a new tab inside the hub');
  assert.deepEqual(errs, []); ok('no page errors'); await b.close();
})().catch(e => { console.log('FAIL ' + e.message); process.exit(1); });
