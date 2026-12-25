/* Browser test: the teacher view on the try-it hub, against a pretend Sheet with a made-up class. Needs a server on the repo root, port 8123.   Run: node hub/test/teacher.test.js [folder for screenshots] */
const { chromium } = require('playwright'), assert = require('assert'), { audit } = require('../../tools/check-page.js');
(async () => {
  const OUT = process.argv[2], b = await chromium.launch(), c = await b.newContext({ viewport: { width: 1280, height: 700 } }), p = await c.newPage(), errs = [], S = 'http://localhost:8123/hub/demo.html', W = t => p.waitForTimeout(t), ok = n => console.log('ok   ' + n);
  if (OUT) require('fs').mkdirSync(OUT, { recursive: true });
  p.setDefaultTimeout(8000); p.on('pageerror', e => errs.push(e.message)); p.on('response', r => { if (r.status() >= 400) errs.push('missing: ' + r.url()); });
  const table = () => p.waitForSelector('.t-nme'), text = q => p.innerText(q), tab = n => p.evaluate(n => { FakeGoogle.beforeCall(); const s = FakeGoogle.sheet(n); return s ? s.rows : []; }, n);
  const shot = async n => { if (OUT) await p.screenshot({ path: OUT + '/' + n + '.png' }); };

  await p.goto(S + '?reset=1'); await table(); assert.equal(await p.locator('.t-nme').count(), 9); await shot('class'); assert.match(await text('.bar'), /11A[^]*11B[^]*All classes[^]*Topics taught[^]*Feedback/);
  await p.click('.nav >> text=11B'); await W(100); assert.equal(await text('h1'), '11B'); await p.click('.nav >> text=All classes'); await W(100); assert.equal(await p.locator('.t-nme').count(), 18); await shot('all'); ok('a class, another class, all classes');

  await p.click('.nav >> text=11A'); await p.click('.t-nme >> text=Kavya'); await p.waitForSelector('.t-who'); assert.match(await text('h1'), /^Kavya/); await shot('student'); await p.click('.t-pt >> nth=0'); await p.waitForSelector('.veil .t-dt'); assert.ok(await p.locator('.veil tbody tr').count() >= 10); await shot('topic'); await p.keyboard.press('Escape');
  await p.goBack(); await table(); assert.equal(await text('h1'), '11A'); await p.click('button.t-bx[data-col=t7] >> nth=0'); await p.waitForSelector('.veil .t-dt'); await p.click('.veil [data-act=shut]'); ok('one student, a topic opened from both pages, and back');

  await p.click('[data-act=taught]'); for (const t of [3, 4, 5, 6, 8]) await p.click('.veil [data-t="' + t + '"]'); await W(900); assert.equal(await p.locator('.t-hr .t-hd').count(), 3 + 3 + 4); await shot('taught'); await p.click('.veil [data-act=shut]');
  assert.deepEqual(await tab('Classes'), [['Class', 'Topics taught'], ['11A', 'Forces, Electricity, Radioactivity']]); await p.click('.t-nme >> text=Aisha'); await p.waitForSelector('.t-who'); assert.equal(await p.locator('.t-kn .t-pt').count(), 3);
  await p.reload(); await p.waitForSelector('.t-who'); assert.match(await text('h1'), /^Aisha/); await p.click('.t-up'); await table(); assert.equal(await p.locator('.t-hr .t-hd').count(), 10); await p.click('.nav >> text=11B'); await W(100); assert.equal(await p.locator('.t-hr .t-hd').count(), 15); ok('topics taught show at once, are saved for that class only, and are there after a refresh, on the same page');

  await p.evaluate(() => { FakeGoogle.offline = true; }); await p.click('[data-act=taught]'); await p.click('.veil [data-t="8"]'); await p.waitForSelector('.t-bad'); await shot('not-saved'); await p.click('.veil [data-act=shut]'); await p.evaluate(() => { FakeGoogle.offline = false; }); await p.click('.t-bad button'); await W(400);
  assert.equal((await tab('Classes')).length, 3); assert.equal(await p.locator('.t-bad').count(), 0); await p.evaluate(() => { FakeGoogle.offline = true; }); await p.click('.t-nme >> text=Ben'); await p.waitForSelector('.t-bad'); await p.evaluate(() => { FakeGoogle.offline = false; }); await p.click('.t-bad button'); await p.waitForSelector('.t-who'); assert.match(await text('h1'), /^Ben/); ok('with no connection it says so, loses nothing, and tries again');

  await p.click('.me >> text=Open their website'); await p.waitForSelector('.strip'); assert.match(await text('.strip'), /Ben · 11B · made-up student/); assert.doesNotMatch(p.url(), /ben|%40|@/i); await p.waitForFunction(() => { const f = document.getElementById('site'); return f && f.contentWindow.Stu && f.contentDocument.querySelector('#page main'); }); await shot('website');
  const n = (await tab('CosmosLog')).length; await p.frame({ name: 'cosmos-frame' }).evaluate(() => Stu.setExtra(50)); await W(1300); assert.equal((await tab('CosmosLog')).length, n + 1); assert.match((await tab('CosmosLog')).pop()[2], /^ben\.test/);
  await p.click('a.back'); await p.waitForSelector('.t-who'); assert.match(await text('h1'), /^Ben/); ok('open a student\'s website, save as a made-up student, and come back to them');

  await p.goto(S + '?as=ben.test@example.test'); await p.waitForSelector('#site'); await W(1500); assert.equal(await p.locator('.strip').count(), 0); await p.goto(S); await p.waitForSelector('.t-who,.t-nme'); if (await p.locator('.t-up').count()) await p.click('.t-up'); await table();
  await p.click('.me >> text=Feedback'); await p.waitForSelector('.f-one'); await shot('feedback'); const k = await p.locator('.f-one').count(); assert.ok(k >= 4); assert.match(await p.getAttribute('.f-hd a >> nth=0', 'href'), /questions\/index\.html\?topic=radioactivity#S55\/try\/S55-19$/);
  await p.click('[data-fb="0"]'); await W(400); assert.equal(await p.locator('.f-one').count(), k - 1); await p.click('[data-fbdone]'); assert.equal(await p.locator('.f-one').count(), 1); await p.click('[data-fb="0"]'); await W(400); await p.click('[data-fbdone]'); assert.equal(await p.locator('.f-one').count(), k); await p.click('.nav >> text=11A'); await table(); ok('Feedback: read, mark as done and undo, open the question');

  // names typed in the Sheet can't become part of the page
  await p.evaluate(() => { FakeGoogle.sheet('Students').rows.push(['x@example.test', '<img src=x onerror=alert(1)>', '<b>9"Z/1', 'Physics', 'Y']); FakeGoogle.onWrite(); }); await p.reload(); await table(); await p.click('.nav a >> nth=0'); await W(100); await p.click('.nav >> text=All classes'); await W(100); assert.equal(await p.locator('#page img, .bar b').count(), 0); await p.click('.t-nme >> text=<img'); await p.waitForSelector('.t-who'); assert.match(await text('h1'), /^<img/); ok('odd names and class names are only ever text');
  await p.goto(S + '?reset=1'); await table();
  const bad = []; for (const [w, h] of [[1470, 840], [1280, 700], [1180, 700], [390, 844]]) { await p.setViewportSize({ width: w, height: h }); for (const q of ['#11A', '#feedback']) { await p.evaluate(q => { location.hash = q; }, q); await W(500); bad.push(...(await p.evaluate(audit)).bad.map(x => w + q + ' ' + x)); await shot(q.slice(1) + '-' + w); } } if (bad.length) console.log('     layout, for whoever changes the look: ' + bad.join('\n     '));
  assert.deepEqual(errs, []); ok('no page errors'); await b.close();
})().catch(e => { console.error(e); process.exit(1); });
