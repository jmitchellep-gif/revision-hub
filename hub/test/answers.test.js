/* Browser test: written exam answers, signed in through the try-it hub. They reach the pretend Sheet once, don't come with the student's work when the
   website opens, and come back when a page asks. Needs a server on the repo root, port 8123.   Run: node hub/test/answers.test.js */
const { chromium } = require('playwright'), assert = require('assert');
(async () => {
  const b = await chromium.launch(), p = await b.newPage(), errs = [], ok = n => console.log('ok   ' + n), S = 'http://localhost:8123/', W = t => p.waitForTimeout(t); p.on('pageerror', e => errs.push(e.message)); p.on('dialog', d => d.accept());
  const f = () => p.frame({ name: 'cosmos-frame' }), ev = (g, x) => f().evaluate(g, x), rows = () => p.evaluate(() => { FakeGoogle.beforeCall(); const s = FakeGoogle.sheet('Answers'); return s ? s.rows.slice(1) : []; });
  const enter = async (who, q) => { await p.goto(S + 'hub/demo.html?' + (q || '') + 'as=' + who + '.test@example.test'); await W(1500); await f().waitForFunction(() => window.COSMOS_HUB && !/start.html/.test(location.pathname) && document.readyState === 'complete'); };
  const write = l => ev(l => { const A = JSON.parse(localStorage.getItem('lk-answers') || '{}'); l.forEach(x => (A[x[0]] = A[x[0]] || []).push({ t: x[1], who: 'isla', sit: x[2], text: x[3] })); localStorage.setItem('lk-answers', JSON.stringify(A)); }, l);
  const ask = (parts, before) => ev(([parts, before]) => new Promise(r => COSMOS_HUB.answers(parts, before, x => r([x, JSON.parse(localStorage.getItem('lk-answers') || '{}')]))), [parts, before]), now = Date.now() - 60000, Q = 'IG-PH-1P-2001-Q';

  await enter('isla', 'reset=1&');
  await write([[Q + '1a', now, 'pp-mabcde1', 'The =force <b>grows'], [Q + '1b', now, 'pp-mabcde1', 'Line one\nline two'], [Q + '2', now, 'pp-mabcde1', '  ']]); await W(1300); assert.equal((await rows()).length, 1);
  await write([[Q + '1a', now + 5000, '', 'Second go']]); await W(1300); assert.equal((await rows()).length, 2); assert.deepEqual((await rows()).map(r => r[4]), [Q + '1a|' + Q + '1b', Q + '1a']); ok('what is new is saved, once, a row a sitting');

  await write(Array.from({ length: 45 }, (_, i) => [Q + 'long' + i, now + 9000, 'pp-mabcde2', 'é"'.repeat(1000)])); await W(1600); const long = (await rows()).slice(2); assert.ok(long.length > 1); assert.equal(long.reduce((n, r) => n + r[4].split('|').length, 0), 45); assert.ok(long.every(r => r[5].length < 50000)); ok('a long paper goes in more than one row, all of it');

  await ev(() => sessionStorage.clear()); await enter('isla'); assert.equal(await ev(() => localStorage.getItem('lk-answers')), null); ok('they do not come with the student\'s work');
  let r = await ask([Q + '1a', Q + '1b', Q + '9'], now + 5000); assert.equal(r[0], true); assert.equal(r[1][Q + '1a'][0].text, 'The =force <b>grows'); assert.equal(r[1][Q + '1b'][0].text, 'Line one\nline two'); assert.equal(r[1][Q + '9'], undefined);
  r = await ask([Q + '1a'], Date.now()); assert.deepEqual(r[1][Q + '1a'].map(x => x.text), ['The =force <b>grows', 'Second go']); const n = (await rows()).length; await W(1200); assert.equal((await rows()).length, n); ok('they come back when a page asks, and are not sent again');

  // from a page inside a page, as the exam questions are
  r = await ev(q => new Promise(done => { const i = document.createElement('iframe'); i.src = '/mockups/lightkeeper/topic/forces.html'; i.onload = () => i.contentWindow.COSMOS_HUB.answers([q], Date.now(), done); document.body.append(i); }), Q + '1b'); assert.equal(r, true); ok('and to a page inside another');
  await enter('ben'); r = await ask([Q + '1a'], Date.now()); assert.deepEqual(r, [true, {}]); ok('another student gets none of them');
  await p.evaluate(() => { FakeGoogle.offline = true; }); r = await ask([Q + '1a'], Date.now()); assert.deepEqual(r[1], {}); ok('no connection: the page is told and carries on');
  assert.deepEqual(errs, []); ok('no page errors'); await b.close();
})().catch(e => { console.error(e); process.exit(1); });
