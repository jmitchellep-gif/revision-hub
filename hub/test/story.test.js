/* Browser test: story mode for a signed-in student (docs/hub.md, "Story mode"), through the try-it hub. Home, the rocket, the launch and the moments run on
   saved work, are kept after signing in again, and stay away from a script that can't keep them.
   Needs a server on the repo root, port 8123.   Run: node hub/test/story.test.js   (add a folder to keep screenshots) */
const { chromium } = require('playwright'), assert = require('assert'), { outer, inner, visit } = require('./inside.js');
(async () => {
  const b = await chromium.launch(), p = await (await b.newContext({ viewport: { width: 1280, height: 700 } })).newPage(), errs = [], shots = process.argv[2];
  p.on('dialog', d => d.accept()); p.on('pageerror', e => errs.push(e.message + String(e.stack).split('\n').slice(1, 3).join('')));
  const S = 'http://localhost:8123/', L = S + 'mockups/lightkeeper/', W = t => p.waitForTimeout(t), f = () => inner(p), ev = (g, x) => f().evaluate(g, x), ok = n => console.log('ok   ' + n);
  const at = () => f().url().replace(S + 'mockups/', ''), shot = n => shots && p.screenshot({ path: shots + '/' + n + '.png' });
  const enter = async (w, reset) => { await p.goto(S + 'hub/demo.html?' + (reset ? 'reset=1&' : '') + 'as=' + w + '.test@example.test'); await W(3000); };
  const until = async (re, n) => { for (let i = 0; i < 50 && !re.test(at()); i++) await W(200); assert.match(at(), re, n); await W(900); };
  const ready = () => f().waitForFunction(() => window.HK && window.LK_STUDENT && document.querySelector('#top').children.length);
  const home = async () => { await visit(p, L + 'home-7.html'); await W(1500); };
  /** Go through whatever moments are waiting, and say which they were. */
  const moments = async () => { const l = []; for (let i = 0; i < 20; i++) { const m = (at().match(/moment\.html\?m=([\w-]+)/) || [])[1] || (/doors=first/.test(at()) ? 'shutters' : null);   /* the first opening plays in the room on board (1 Jan) */ if (!m) { if (/home-7/.test(at())) { await W(700); if (/home-7/.test(at())) break; } await W(300); continue; } if (l[l.length - 1] !== m) l.push(m);
    await ev(() => { const v = e => e && e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden', e = ['.qk-done', '#opStart', '#skip', '#gnNext', '#shDone', '#skip3', '#dk3.inv'].map(q => document.querySelector(q)).find(v); if (e) e.click(); }).catch(() => {}); await W(900); } return l; };
  const kept = w => p.evaluate(w => { FakeGoogle.beforeCall(); const r = FakeGoogle.sheet('Planner').rows.find(r => String(r[0]).startsWith(w)); return r ? JSON.parse(r[2]).v : {}; }, w);

  await enter('aisha', true); assert.match(at(), /moment\.html\?m=opening/); assert.deepEqual(await moments(), ['opening', 'first-star']); ok('story is on to start with: the first visit opens with the opening, then Home');
  await ready(); const same = await ev(() => { const R = COSMOS_HUB.read(), st = LK_STUDENT; return [st.counts.lit, R.stars.filter(s => R.state[s.id].stage > 1).length, st.counts.fade, R.stars.filter(s => R.state[s.id].fading).length, st.student.name]; });
  assert.equal(same[0], same[1]); assert.equal(same[2], same[3]); assert.equal(same[4], 'Aisha'); assert.match(await f().innerText('body'), new RegExp(same[0] + ' of 81 stars lit')); assert.doesNotMatch(await f().innerText('body'), /Lightkeeper|undefined|NaN|\bnull\b/); ok('Home shows the student\'s own stars');
  await shot('home'); await enter('aisha'); assert.match(at(), /home-7/); ok('signing in again goes straight to Home, and the opening isn\'t played twice');

  /* every next step and every "Needs you" opens a page inside the hub */
  const kinds = await ev(() => LK_STUDENT.home.steps.map(s => [s.kind, s.star, s.t])), seenK = {};
  for (let i = 0; i < kinds.length; i++) { if (seenK[kinds[i][0]]) continue; seenK[kinds[i][0]] = 1; await home(); const h = await ev(i => HK.taskHref(LK_STUDENT.home.steps[i]), i); await ev(i => HK.openTask(LK_STUDENT.home.steps[i]), i); await W(1800); console.log('     ' + kinds[i].join(' ') + ' -> ' + (h || 'here') + ' = ' + at()); if (h && kinds[i][0] !== 'Confidence rating') assert.ok(!/home-7\.html$/.test(at()), kinds[i][0]); }
  await home(); for (const n of await ev(() => LK_STUDENT.home.needs.map(x => x.go))) { await home(); await ev(n => HK.openTask(n), n); await W(1500); console.log('     needs ' + n.kind + ' -> ' + at()); }
  ok('the next steps open');
  await home(); await outer(p).click('#rail [data-p=plan]'); await until(/dashboard\.html#plan/, 'plan'); ok('Plan opens the student\'s own planner');
  await visit(p, S + 'mockups/student/dashboard.html'); await until(/home-7/, 'dashboard home'); ok('with the story on, Home is always the story\'s');

  /* off and on */
  await outer(p).click('#rail button.off[data-do=story]'); await until(/dashboard\.html/, 'off'); assert.equal(await outer(p).getAttribute('#rail [data-do=story]', 'aria-pressed'), 'false'); await W(1500); await enter('aisha'); assert.match(at(), /dashboard\.html/); await shot('story-off');
  await visit(p, L + 'rocket.html'); await until(/dashboard\.html/, 'rocket while off'); ok('story off is kept: the student\'s dashboard after signing in again, and no story pages');
  await outer(p).click('#rail button.off[data-do=story]'); await until(/home-7/, 'on'); await W(1500); await enter('aisha'); assert.match(at(), /home-7/); ok('and on again');

  /* the rocket: a tool counts when it's used; then a launch */
  const before = await ev(() => LK_STUDENT.rocket.p.length); await ev(() => { LK_STUDENT.used('calc'); LK_STUDENT.used('flash'); }); await visit(p, L + 'rocket.html'); await W(1200); assert.ok(await ev(n => LK_STUDENT.rocket.p.length === n + 1, before)); await shot('rocket'); assert.equal(await f().getAttribute('#launch', 'aria-disabled'), 'true'); await ev(() => LK_STUDENT.setLaunched()); assert.ok(!(await ev(() => COSMOS_HUB.facts().launched))); ok('a round of flashcards builds its rocket part, opening a tool doesn\'t, and an unfinished rocket can\'t launch');
  await ev(() => LK_PARTS.forEach(x => LK_STUDENT.used(x.key))); await W(1500); await home(); assert.deepEqual(await moments(), ['rocket-built']);
  await visit(p, L + 'rocket.html'); await W(1200); await f().click('#launch'); await W(1500); assert.ok(!(await kept('aisha')).storylaunched);
  for (let i = 0; i < 60 && /rocket|moment|doors=first/.test(at()); i++) { await ev(() => { const v = e => e && e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden', e = ['.fl-skip', '.qk-done', '#skip', '#skip3', '#dk3.inv', '#finDone'].map(q => document.querySelector(q)).find(v); if (e) e.click(); }).catch(() => {}); await W(900); }
  const after = await moments(); console.log('     after the launch: ' + after); assert.ok(await ev(() => LK_STUDENT.launched && LK_STUDENT.shutters)); await W(1500); await shot('on-board'); const k = await kept('aisha'); assert.ok(k.storylaunched && k.storydoors && k.storymomentlaunch); ok('the launch, then the shutters, are saved');
  await enter('aisha'); assert.match(at(), /home-7/); assert.ok(await ev(() => LK_STUDENT.launched && LK_STUDENT.shutters)); assert.match(at(), /launched=1/); ok('still on board after signing in again');
  for (const [w, h] of [[1470, 760], [1180, 700], [390, 800]]) { await p.setViewportSize({ width: w, height: h }); await W(900); await shot('on-board-' + w); console.log('     ' + w + ' wide, sideways overflow: ' + await ev(() => document.documentElement.scrollWidth - innerWidth)); }
  await p.setViewportSize({ width: 1280, height: 700 });

  /* a topic school hasn't started needs no rating, and counts as rated */
  await enter('ben'); await moments(); const u = () => ev(() => [LK_STUDENT.home.needs.filter(x => /not rated/.test(x.t)).map(x => parseInt(x.t))[0], LK_STUDENT.rocket.p.includes('4')]), u0 = await u();
  await ev(() => COSMOS_HUB.keepPlan({ school: { 5: { none: '2026-12-26' } } })); await W(1500); await ev(() => sessionStorage.clear()); await enter('ben'); const u1 = await u(); assert.ok(u1[0] < u0[0], u0 + ' ' + u1); await ev(() => { const s = {}; for (let t = 1; t < 9; t++) s[t] = { none: '2026-12-26' }; COSMOS_HUB.keepPlan({ school: s }); }); await W(1500); await ev(() => sessionStorage.clear()); await enter('ben'); assert.deepEqual(await u(), [null, true].map(x => x === null ? undefined : x)); ok('a topic school hasn\'t started needs no rating');

  await enter('isla'); await moments(); assert.ok(!(await ev(() => LK_STUDENT.launched))); assert.equal(await ev(() => LK_STUDENT.home.glance.quiz + LK_STUDENT.home.glance.exam), 0); await shot('new-student'); ok('the next student on the same laptop has none of it');

  /* a script from before the Planner tab, or the school's until story mode is turned on */
  await ev(() => { const m = JSON.parse(sessionStorage.getItem('hub:meta')); m.keeps = false; sessionStorage.setItem('hub:meta', JSON.stringify(m)); }); await outer(p).evaluate(() => { location.reload(); }); await W(2500); await visit(p, L + 'home-7.html'); await until(/dashboard\.html/, 'no keeps'); assert.equal(await outer(p).locator('[data-do=story]').count(), 0);
  await ev(() => { const m = JSON.parse(sessionStorage.getItem('hub:meta')); m.keeps = true; m.origin = 'https://school.example'; sessionStorage.setItem('hub:meta', JSON.stringify(m)); }); await outer(p).evaluate(() => { location.reload(); }); await W(2500); await visit(p, L + 'home-7.html'); await until(/dashboard\.html/, 'school'); assert.equal(await outer(p).locator('[data-do=story]').count(), 0); ok('at the school, and with an older script, nothing changes: the dashboard, with no switch');
  /* a teacher opens a student's website: straight to Home, with nothing of the student's own story played */
  await p.goto(S + 'hub/demo.html?reset=1'); await W(2000); const gone = []; p.on('framenavigated', x => gone.push(x.url())); await p.locator('text=/Kavya/').first().click(); await W(1000); await p.locator('.me >> text=Open their website').click(); await W(5000);
  assert.ok(gone.some(u => /home-7\.html/.test(u)) && !gone.some(u => /moment\.html|watch=1/.test(u)), gone.join(' ')); assert.match(await p.frames().find(x => /lightkeeper\/home-7[\w-]*\.html/.test(x.url())).evaluate(() => document.body.innerText), /Kavya/); ok('a teacher goes straight to the student\'s Home, with no opening or moments');
  assert.deepEqual(errs, []); ok('no errors on any page'); await b.close();
})().catch(e => { console.error(e); process.exit(1); });
