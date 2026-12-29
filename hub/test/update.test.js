/* Browser test: a tab left open while Cosmos is updated says so, with a Reload button that waits for unsaved work. Needs a server on the repo root, port 8123.   Run: node hub/test/update.test.js [folder for screenshots] */
const { chromium } = require('playwright'), assert = require('assert'), fs = require('fs'), path = require('path'), { inner } = require('./inside.js');
(async () => {
  const OUT = process.argv[2], S = 'http://localhost:8123/hub/demo.html', b = await chromium.launch(), errs = [], ok = n => console.log('ok   ' + n);
  if (OUT) fs.mkdirSync(OUT, { recursive: true });
  const code = +/var VERSION = (\d+);/.exec(fs.readFileSync(path.join(__dirname, '../script/Code.js'), 'utf8'))[1], live = JSON.parse(fs.readFileSync(path.join(__dirname, '../version.json'), 'utf8')).hub;
  assert.ok(Number.isInteger(live) && live <= code); ok('hub/version.json is not ahead of the code');
  const open = async (w, h, q, wait) => {
    const p = await (await b.newContext({ viewport: { width: w, height: h } })).newPage(); p.live = code; p.asked = 0; p.setDefaultTimeout(8000); p.on('pageerror', e => errs.push(e.message));
    await p.context().addInitScript(() => { window.COSMOS_STORY_OFF = true; });
    await p.route('**/hub/version.json*', r => { p.asked++; return p.live ? r.fulfill({ json: { hub: p.live } }) : r.abort(); });
    p.back = later => p.evaluate(l => { const now = Date.now; if (l) Date.now = () => now() + l; window.dispatchEvent(new Event('focus')); Date.now = now; }, later || 0);
    p.shot = n => OUT && p.screenshot({ path: OUT + '/' + n + '-' + w + '.png' });
    await p.goto(S + q); await p.waitForSelector(wait); await p.waitForTimeout(2500); return p;
  };
  const spill = p => p.evaluate(() => [document.documentElement.scrollWidth - innerWidth, document.documentElement.scrollHeight - innerHeight]);
  for (const [w, h] of [[1470, 840], [1280, 700], [1180, 640], [390, 780]]) {
    let p = await open(w, h, '?reset=1&as=isla.test@example.test', '#site');
    await p.back(); await p.waitForTimeout(300); assert.equal(p.asked, 1); assert.equal(await p.locator('#new').count(), 0);
    p.live = code + 1; await p.back(); await p.waitForTimeout(300); assert.equal(p.asked, 1);      // once a minute at most
    p.live = 0; await p.back(61000); await p.waitForTimeout(300); assert.equal(await p.locator('#new').count(), 0);      // no connection: nothing said
    p.live = code + 1; await p.back(200000); await p.waitForSelector('#new'); assert.match(await p.innerText('#new'), /^Cosmos has been updated\s+Reload$/); assert.deepEqual(await spill(p), [0, 0]); await p.shot('student');
    // no connection: the page stays, and says that work is waiting
    await p.evaluate(() => { FakeGoogle.offline = true; window.stayed = 1; }); await inner(p).evaluate(() => Stu.setExtra(50)); await p.click('#new a'); await p.waitForTimeout(300); assert.match(await p.innerText('#new'), /Saving…/); await p.waitForTimeout(4200);
    assert.match(await p.innerText('#new'), /isn't saved yet/); assert.equal(await p.evaluate(() => window.stayed), 1); assert.deepEqual(await spill(p), [0, 0]); await p.shot('student-waiting');
    // connected: the work lands, then the page opens again
    await p.evaluate(() => { FakeGoogle.offline = false; }); const n = await p.evaluate(() => FakeGoogle.sheet('CosmosLog').rows.length);
    await inner(p).evaluate(() => Stu.setExtra(25)); await Promise.all([p.waitForEvent('framenavigated', f => f === p.mainFrame()), p.click('#new a')]); await p.waitForSelector('#site,.t-nme,.t-who'); assert.equal(await p.evaluate(() => window.stayed), undefined);
    assert.ok(await p.evaluate(() => (FakeGoogle.beforeCall(), FakeGoogle.sheet('CosmosLog').rows.length)) > n); await p.context().close();

    p = await open(w, h, '?reset=1', '.t-nme'); await p.back(); await p.waitForTimeout(300); assert.equal(await p.locator('.t-new').count(), 0);
    p.live = code + 1; await p.back(61000); await p.waitForSelector('.t-new'); assert.match(await p.innerText('.t-new'), /^Cosmos has been updated\s+Reload$/); assert.equal((await spill(p))[0], 0); if (w > 760) assert.equal((await spill(p))[1], 0); await p.shot('teacher');
    await p.evaluate(() => { window.stayed = 1; }); await p.click('[data-act=taught]'); await p.click('.veil [data-t="8"]'); await p.click('.veil [data-act=shut]'); await Promise.all([p.waitForEvent('framenavigated', f => f === p.mainFrame()), p.click('.t-new a')]); await p.waitForSelector('.t-nme'); assert.equal(await p.evaluate(() => window.stayed), undefined);
    assert.equal(await p.evaluate(() => (FakeGoogle.beforeCall(), FakeGoogle.sheet('Classes').rows.length)), 2);
    // a student's website opened from the teacher view has the line too, and Reload goes back to the teacher view
    await p.click('.t-nme >> nth=0'); await p.waitForSelector('.t-who'); await p.click('.me >> text=Open their website'); const st = p.frameLocator('.t-site'); await st.locator('.strip').waitFor(); await p.waitForTimeout(2500);
    await p.evaluate(() => document.querySelector('.t-site').contentWindow.dispatchEvent(new Event('focus'))); await st.locator('#new').waitFor(); await p.shot('teacher-site');
    await Promise.all([p.waitForEvent('framenavigated', f => f === p.mainFrame()), st.locator('#new a').click()]); await p.waitForSelector('.t-who'); await p.context().close(); ok('student and teacher at ' + w);
  }
  assert.deepEqual(errs, []); await b.close();
})().catch(e => { console.error(e); process.exit(1); });
