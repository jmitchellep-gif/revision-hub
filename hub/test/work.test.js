/* Browser test: how much a student works. Active time leaves out idle time, paper time is kept apart, and no page shows it. Needs a server on the repo root, port 8123.   Run: node hub/test/work.test.js */
const { chromium } = require('playwright'), assert = require('assert'), { outer, inner, visit } = require('./inside.js');
(async () => {
  const S = 'http://localhost:8123/', L = S + 'mockups/lightkeeper/', b = await chromium.launch(), c = await b.newContext({ viewport: { width: 1280, height: 700 } }), p = await c.newPage(), errs = [], W = t => p.waitForTimeout(t), ok = n => console.log('ok   ' + n);
  p.on('pageerror', e => errs.push(e.message)); p.on('dialog', d => d.accept());
  // every page's clock can be moved on, so that a long wait takes no time
  await c.addInitScript(() => { window.COSMOS_STORY_OFF = true; const now = Date.now.bind(Date), get = Storage.prototype.getItem; Date.now = () => { let n = 0; try { n = Number(get.call(localStorage, 'test-clock')) || 0; } catch (e) {} return now() + n; }; });
  const later = s => p.evaluate(s => localStorage.setItem('test-clock', (Number(localStorage.getItem('test-clock')) || 0) + s * 1000), s);
  let x = 300; const move = async () => { x = x === 300 ? 340 : 300; await p.mouse.move(x, 350); await W(60); };      // one action
  const use = async () => { await outer(p).evaluate(() => COSMOS_HUB.acted('', 'rest', false, true)); return outer(p).evaluate(() => { const u = JSON.parse(sessionStorage.getItem('hub:use')); return u.v; }); }, total = v => v.sims + v.learn + v.quiz + v.exam + v.rest;
  const gained = async go => { const a = await use(); await outer(p).evaluate(() => COSMOS_HUB.acted('', 'rest', false)); await later(3); await go(); const z = await use(), o = {}; for (const k in z) o[k] = Math.round(z[k] - a[k]); o.all = Math.round(total(z) - total(a)); return o; };
  const near = (a, b, n) => assert.ok(Math.abs(a - b) <= 14, n + ': ' + a + ', not ' + b);
  const row = async () => { await W(300); return p.evaluate(() => { FakeGoogle.beforeCall(); const s = FakeGoogle.sheet('Activity by day'); return s ? s.rows.slice(1).filter(r => /^isla/.test(r[0])) : []; }); };
  await p.goto(S + 'hub/demo.html?reset=1&as=isla.test@example.test'); await W(3000); await move();
  assert.equal((await row()).length, 1); ok('a visit makes the day\'s row at once');

  let g = await gained(async () => { await move(); await later(200); await move(); await later(250); await move(); }); near(g.all, 450, 'short gaps'); assert.equal(g.paper, 0); ok('gaps of up to 5 minutes count');
  g = await gained(async () => { await move(); await later(60); await move(); await later(320); await move(); await later(60); await move(); }); near(g.all, 120, 'a long gap'); ok('a longer gap is taken off whole, its first 5 minutes too');
  g = await gained(async () => { await move(); await outer(p).evaluate(() => COSMOS_HUB.acted('', '', false, true)); await later(240); await outer(p).evaluate(() => COSMOS_HUB.acted('', 'rest', false)); await later(5); await move(); }); near(g.all, 5, 'out of sight'); ok('time with the page out of sight does not count');

  await visit(p, L + 'topic/radioactivity.html#S51/exam'); await W(1000);
  const f = () => inner(p), open = async want => { for (let i = 0; i < 40; i++) { await f().evaluate(() => { location.hash = '#S51/exam'; }); await W(250); const n = await f().locator('.prow').count(); if (i >= n) return null; await f().locator('.prow').nth(i).click(); await W(250); if (await f().evaluate(want)) return true; } };
  assert.ok(await open(() => !!document.querySelector('[data-ans]') && !document.querySelector('[data-pick]')));
  g = await gained(async () => { await move(); await later(420); await f().fill('[data-ans]', 'neutrons'); await f().click('[data-commit]'); await W(200); }); assert.ok(g.exam >= 295 && g.exam <= 440, 'thinking: ' + g.exam); ok('a long think that ends in an answer counts, up to that question\'s time');
  assert.ok(await open(() => !!document.querySelector('[data-ans]') && !document.querySelector('[data-pick]')));
  g = await gained(async () => { await move(); await later(900); await move(); await f().click('[data-commit]'); await W(200); await f().locator('[data-tick]:not([disabled])').first().click(); await W(100); await f().click('[data-done]'); await W(200); await f().click('[data-sure]'); await W(200); });
  assert.ok(g.marks > 0); assert.ok(g.all < 20, 'not on screen too: ' + g.all); assert.ok(g.paper > 0 && g.paper <= g.marks * 66 && g.paper >= g.marks * 66 - 40, JSON.stringify(g)); ok('a question done on paper: its marks and their time, and the wait is not counted as well');
  const again = await gained(async () => { await outer(p).evaluate(() => { COSMOS_HUB.acted('q', 'exam', false); }); await later(100); await outer(p).evaluate(() => { COSMOS_HUB.acted('q', 'exam', false); COSMOS_HUB.answered(2, true); }); }); assert.ok(again.paper >= 25 && again.paper <= 35, JSON.stringify(again)); ok('no minute counts as both');
  g = await gained(async () => { await outer(p).evaluate(() => COSMOS_HUB.acted('paper', 'exam', true)); await later(500); await outer(p).evaluate(() => COSMOS_HUB.acted('paper', 'exam', true)); await later(700); await outer(p).evaluate(() => COSMOS_HUB.acted('paper', 'exam', true)); }); near(g.all, 500, 'timed paper'); ok('10 minutes while a paper\'s clock is running');

  assert.equal((await f().evaluate(() => COSMOS_HUB.status())).waiting, 0); ok('it never says "Saving" for this');
  await later(400); await move(); await W(400); const r = await row(), v = await use(); assert.equal(r.length, 1); assert.ok(r[0][2] > 15 && r[0][9] >= 3 && r[0][8] > 0, JSON.stringify(r[0].slice(0, 12))); ok('the day\'s totals reach the Sheet: ' + JSON.stringify(r[0].slice(1, 12)));
  const p2 = await c.newPage(); p2.on('pageerror', e => errs.push(e.message)); await p2.goto(S + 'hub/demo.html?as=isla.test@example.test'); await p2.waitForTimeout(3000); assert.equal((await row()).length, 1); assert.equal((await row())[0][11], 2); await p2.close(); ok('a second visit the same day is the same row, 2 visits');
  await later(86400); await move(); await W(500); await outer(p).evaluate(() => COSMOS_HUB.acted('', '', false, true)); await W(500); assert.equal((await row()).length, 2); ok('the next day has a row of its own');

  // a dated row for each activity that has no result of its own
  await p.goto('about:blank'); await p.goto(S + 'README.md'); await p.evaluate(() => { localStorage.clear(); sessionStorage.clear(); }); await p.goto(S + 'hub/demo.html?reset=1&as=isla.test@example.test'); await W(3000);
  const acts = async () => { await outer(p).evaluate(() => COSMOS_HUB.acted('', '', false, true)); await later(400); await move(); await W(400); return p.evaluate(() => { FakeGoogle.beforeCall(); const s = FakeGoogle.sheet('Activities'); return s ? s.rows.slice(1).filter(r => /^isla/.test(r[1])).map(r => r.slice(3)) : []; }); };
  const H = S + 'mockups/student/dashboard.html', to = async h => { await visit(p, H + h); await W(900); await move(); }, work = async n => { for (let i = 0; i < n; i++) { await later(60); await move(); } }, has = (l, r) => assert.ok(l.some(x => r.every((v, i) => v === null || x[i] === v)), JSON.stringify(r) + ' not in ' + JSON.stringify(l));
  await to('#resources/1'); await to('#cards/1'); await f().click('#go'); for (let i = 0; i < 400 && await f().locator('#turn').count(); i++) await f().evaluate(i => { document.querySelector('#turn').click(); document.querySelector(i % 3 ? '#yes' : '#no').click(); }, i); await W(200);
  let l = await acts(); has(l, ['Flashcards', 'finished', 'Forces', '', '', null, null, 'Resources']); const fc = l.filter(r => r[0] === 'Flashcards' && r[1] === 'finished'); assert.equal(fc.length, 1); assert.ok(fc[0][5] > 0 && fc[0][5] < fc[0][6]); ok('a round of flashcards: how many were known, and where it was opened from');
  await to('#notes/7'); await work(1); assert.ok(!(await acts()).some(r => r[0] === 'Mind map')); await to('#notes/7'); await work(3); await to('#practicals/density'); await work(3); l = await acts(); has(l, ['Mind map', 'opened', 'Radioactivity']); has(l, ['Practical', 'opened', null, null, 'density']); assert.equal(l.filter(r => r[0] === 'Mind map').length, 1); ok('a mind map and a practical: once each, after 2 minutes of work, not at a glance');
  await to('#notes/7'); await f().evaluate(() => document.querySelector('[data-n]').click()); await W(300); await f().evaluate(() => document.querySelector('#nw').click()); await W(300); await f().fill('#txt', 'protons'); await f().click('#cmp'); await f().locator('[data-i]').first().check(); await f().click('#see'); l = await acts(); has(l, ['Blurt', 'finished', 'Radioactivity', null, '', 1]); assert.match(l.find(r => r[0] === 'Blurt')[3], /^S\d+$/); ok('a blurt: the key idea and how many points were remembered');
  await visit(p, L + 'topic/radioactivity.html#review'); await W(800); await f().waitForSelector('[data-start]'); await f().evaluate(() => document.querySelector('[data-start]').click()); await W(2300); await move(); l = await acts(); has(l, ['Topic review', 'started', 'Radioactivity']); assert.equal(l.filter(r => r[0] === 'Topic review').length, 1); ok('a topic review started');
  await to('#map/7'); await visit(p, L + 'sims/radioactivity-lab.html?route=4PH1#sim=decay&mode=explore&from=S55'); await W(1200); await move(); await work(3); l = await acts(); has(l, ['Simulation', 'opened', 'Radioactivity', 'S55', 'decay', '', '', 'Map']); ok('a simulation used, with its key idea');
  await to('#plan'); await f().evaluate(() => Run.start({ type: 'check', star: 'S51' })); await W(1500); await move(); l = await acts(); has(l, ['Quiz', 'started', 'Radioactivity', 'S51', '', '', '', 'Plan']); ok('a quiz started, even if it is left');
  await to('#resources/2'); await f().evaluate(() => { const a = document.querySelector('a[href*="youtube"]'); a.addEventListener('click', e => e.preventDefault()); a.click(); }); l = await acts(); has(l, ['Video', 'opened', 'Electricity', '', null, '', '', 'Resources']); ok('a video opened, with its topic');
  assert.equal((await f().evaluate(() => COSMOS_HUB.status())).waiting, 0);

  // an older script is never sent any of it
  await p.evaluate(() => localStorage.clear()); await p.goto('about:blank'); await p.goto(S + 'README.md'); await p.evaluate(() => { localStorage.clear(); sessionStorage.clear(); });
  await p.route('**/hub/script/Code.js', async r => { const t = await (await r.fetch()).text(); assert.ok(t.includes('    use: true,')); r.fulfill({ body: t.replace('    use: true,', ''), contentType: 'text/javascript' }); });
  await p.goto(S + 'hub/demo.html?reset=1&as=isla.test@example.test'); await W(3000); await move(); await later(400); await move(); await W(500);
  assert.equal(await outer(p).evaluate(() => Object.keys(localStorage).filter(k => /^hub-queue/.test(k)).length), 0); assert.equal((await row()).length, 0); ok('an older script is sent nothing');
  assert.deepEqual(errs, []); await b.close();
})().catch(e => { console.error(e); process.exit(1); });
