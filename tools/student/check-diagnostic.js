/* The diagnostic test, checked in a real browser: how questions are chosen, stopping and carrying on, what is saved, what each ending shows.
   Run from the repo root:  python3 -m http.server 8000   then   node tools/student/check-diagnostic.js [folder for pictures] */
const { chromium } = require('playwright'), assert = require('assert'), fs = require('fs');
const BASE = 'http://localhost:8000/mockups/student/', OUT = process.argv[2];
const SIZES = [[1470, 956], [1280, 700], [1180, 700], [390, 844], [320, 700]];
if (OUT) fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const b = await chromium.launch(), errors = []; let n = 0;
  const ok = (name) => console.log('ok   ' + name, ++n && '');
  async function open(q, size, state) {
    const c = await b.newContext({ viewport: { width: size[0], height: size[1] }, storageState: state }), p = await c.newPage();
    p.on('pageerror', e => errors.push(q + ': ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !/ERR_|Failed to load/.test(m.text())) errors.push(q + ': ' + m.text()); });
    await p.addInitScript(() => sessionStorage.setItem('cs-old', '1')); await p.goto(BASE + q); await p.waitForFunction(() => window.Pages && document.querySelector('#page h1')); return p;
  }
  const shot = async (p, name) => {
    const w = await p.evaluate(() => Math.max(0, ...[...document.querySelectorAll('#page *, .pop *')].filter(e => !e.closest('.sr, .sky, .mk:empty')).map(e => e.getBoundingClientRect().right)) - innerWidth - 1); assert.ok(w <= 0, name + ' runs off the side by ' + w);
    const spill = await p.evaluate(() => { const c = document.querySelector('.card'), d = c && c.querySelector('.bd'); return d && innerWidth > 760 ? d.scrollHeight - d.clientHeight : 0; }); assert.ok(spill <= 1, name + ' question scrolls by ' + spill);
    if (OUT) await p.screenshot({ path: OUT + '/' + name + '.png', fullPage: true });
  };
  const start = async p => { await p.click('[data-act=diagnostic]'); await p.click('.pop [data-act=diagnostic-go]'); await p.waitForSelector('.card .act'); };
  /** Answer the question on screen, right or wrong, through the page itself. */
  const answer = (p, right) => p.evaluate(r => {
    const run = Run.now(), i = run.pos, s = run.steps[i], it = LK_QUESTIONS.radioactivity.items.find(x => x.id === s.id), v = LKMark.variantOf(it, s.v);
    const good = l => l.findIndex(o => o.ok), click = q => { const e = document.querySelector(q); if (!e || e.disabled) throw Error('no ' + q + ' on ' + s.id); e.click(); }, pick = (f, k) => click('.card [data-f="' + f + '"][data-i="' + k + '"]');
    const type = (f, t) => { const e = document.querySelector('.card [data-f=' + f + ']'); e.value = t; e.dispatchEvent(new Event('input', { bubbles: true })); };
    if (!r) { click('[data-act=skip]'); return; }
    if (it.type === 'mcq') pick('one', good(it.options)); if (it.type === 'multi') it.options.forEach((o, k) => { if (o.ok) pick('multi', k); });
    if (it.type === 'twotier') { pick('t1', good(it.tier1.options)); pick('t2', good(it.tier2.options)); }
    if (it.type === 'columns') it.columns.forEach((c, k) => pick('c' + k, good(c.options)));
    if (it.type === 'spot') { pick('line', it.wrong); }
    if (it.type === 'numeric') { type('value', it.sf ? QText.fmtNum(v.answer, it.sf) : String(v.answer)); if (it.unit && it.unit.ask) type('unit', it.unit.accept ? it.unit.accept[0] : it.unit.accept_map[v[it.unit.accept_from]][0]); }
    if (it.type === 'order') it.statements.forEach((_, k) => pick('put', k));
    if (it.type === 'nuclide') { type('A', v.answer.A); type('Z', v.answer.Z); } if (it.type === 'typed') type('text', it.accept[0]);
    click('[data-act=check]');
  }, right);
  /** Take the whole test: how many wrong on each star. */
  async function take(p, wrong, each) { const w = Object.assign({}, wrong); let k = 0; while (await p.evaluate(() => !!Run.now())) { const s = await p.evaluate(() => Run.now().steps[Run.now().pos].star); if (each) await each(k); await answer(p, !(w[s] > 0 && w[s]--)); k++; assert.ok(k < 60); } await p.waitForSelector('.diag'); return k; }

  let p = await open('?as=sam#topic/7', SIZES[0]);
  const sim = await p.evaluate(async () => {
    await Stu.load(7); const d = LK_QUESTIONS.radioactivity, pool = d.items.filter(i => String(i.use) !== 'sample'), fam = x => x.replace(/[abc]$/, ''), out = { bad: [], again: 0, runs: 0 };
    for (let k = 0; k < 60; k++) {
      const l = Diagnostic.build(7, pool, () => ({})), ids = Stu.starsOf(7);
      if (l[0].item.level !== 1) out.bad.push('first question not easy'); if (l.some((x, i) => i > 1 && [x, l[i - 1], l[i - 2]].every(y => y.item.level === 3))) out.bad.push('three hard in a row');
      if (l.length !== 24 || new Set(l.map(x => fam(x.item.id))).size !== 24) out.bad.push('length or repeat');
      l.forEach((x, i) => { if (i && l[i - 1].item.star === x.item.star) out.bad.push('same star twice running'); if (x.item.use.indexOf('check') < 0) out.bad.push('practice question'); });
      l.forEach((x, i) => l.slice(i + 1).forEach(y => { if ((x.item.not_with || []).includes(fam(y.item.id)) || (y.item.not_with || []).includes(fam(x.item.id))) out.bad.push('giveaway ' + x.item.id + ' ' + y.item.id); }));
      ids.forEach(s => { const m = l.filter(x => x.item.star === s.id); if (new Set(m.map(x => x.item.spec)).size !== Math.min(3, s.pts.length)) out.bad.push(s.id + ' spec points'); if (new Set(m.map(x => x.item.level)).size !== 3) out.bad.push(s.id + ' not one easy, one medium, one hard'); out.runs++;
        let had = m.map(x => x.item.id); [1, 3].forEach(() => { const seen = Diagnostic.sisters(pool, had), r = LKMark.buildCheck(pool, s.id, s.pts, { length: 5, seen }); if (r.length !== 5) out.bad.push(s.id + ' short review'); r.forEach(x => { if (seen[x.item.id]) out.again++; }); had = had.concat(r.map(x => x.item.id)); }); });
    }
    return out;
  });
  console.log(sim); assert.deepEqual(sim.bad, []); assert.equal(sim.again, 0); ok('24 questions, three a star, three spec points or every one, none repeated or giving another away, and none back in the reviews after one day and three');

  await start(p); await answer(p, true); await answer(p, false);
  await p.waitForTimeout(600); const at = await p.evaluate(() => { const r = Run.now(); return [r.pos, r.steps[r.pos].id]; });
  await p.click('.stp'); await p.click('[data-stop=pause]'); await p.waitForSelector('[data-act=diagnostic-go]');
  const state = await p.context().storageState(); await p.context().close();
  p = await open('?as=sam#topic/7', SIZES[0], state); await p.click('[data-act=diagnostic-go]'); await p.waitForSelector('.card .act');
  assert.deepEqual(await p.evaluate(() => { const r = Run.now(); return [r.pos, r.steps[r.pos].id]; }), at); await p.reload(); await p.waitForSelector('.card .act');
  assert.deepEqual(await p.evaluate(() => { const r = Run.now(); return [r.pos, r.steps[r.pos].id, Object.keys(r.resp).length, Object.values(r.done).map(d => ({ ok: d.ok }))]; }), [...at, 0, [{ ok: true }, { ok: false }]]); ok('carries on at the same question after the browser is shut, with what was answered kept'); await p.context().close();

  p = await open('?as=sam#topic/7', SIZES[1]); await p.evaluate(() => { Run.start({ type: 'check', star: 'S51' }); }); await p.waitForSelector('.card .act'); await p.click('[data-act=skip]');
  if (!await p.$('[data-act=next]')) { await p.waitForTimeout(500); await p.click('.card [data-f=fix]'); await p.click('[data-act=check]'); }     // Spot the error asks for the correction even after "I don't know"
  await p.waitForTimeout(500); await p.click('[data-act=next]');
  await p.evaluate(() => { location.hash = '#topic/7'; }); await p.waitForSelector('[data-act=diagnostic]'); await start(p);
  await p.waitForTimeout(500); await p.dblclick('[data-act=skip]'); const state2 = () => p.evaluate(() => [Object.keys(Run.now().done).length, Run.now().pos]); assert.deepEqual(await state2(), [1, 1]); await p.waitForTimeout(600); await p.click('[data-act=undo]'); assert.deepEqual(await state2(), [0, 0]); await answer(p, true); await p.waitForTimeout(600);
  await p.click('.stp'); await p.click('[data-stop=pause]'); await p.evaluate(() => { location.hash = '#home'; }); await p.click('[data-act=resume]'); await p.waitForSelector('.card .act'); assert.equal(await p.evaluate(() => Run.now().type), 'check');
  await p.evaluate(() => { location.hash = '#topic/7'; }); await p.click('[data-act=diagnostic-go]'); await p.waitForSelector('.card .act'); assert.deepEqual(await state2(), [1, 1]); ok('a double-click marks one question, the last question can be redone, and a check left half way stays apart from the test'); await p.context().close();

  p = await open('?as=sam#topic/7', SIZES[0]); await start(p); await p.evaluate(() => { Run.now().steps[3].id = 'S51-gone'; }); await answer(p, true); await p.waitForTimeout(600); await p.click('.stp'); await p.click('[data-stop=pause]'); await p.waitForSelector('[data-act=diagnostic-go]'); await p.click('[data-act=diagnostic-go]'); await p.waitForSelector('.card .act');
  assert.equal(await take(p, {}), 23); assert.ok(await p.evaluate(() => Stu.starsOf(7).every(s => Stu.life()[s.id].stage === 3))); ok('all right: eight main-sequence stars, even when a question has left the bank'); await p.context().close();

  const CASES = [['none', 'sam', { S51: 3, S52: 3, S53: 3, S55: 3, S56: 3, S57: 3, S58: 3, S59: 3 }], ['some', 'sam', { S52: 1, S53: 2, S55: 3, S59: 1 }], ['all', 'sam', { S52: 1 }], ['chloe', 'chloe', { S59: 2, S55: 1 }]];
  CASES.push(['leo', 'leo', { S52: 2, S53: 1, S55: 3 }]);
  const jobs = CASES.flatMap(c => SIZES.flatMap(z => (z === SIZES[1] ? ['on', 'off'] : ['on']).map(story => [...c, z, story])));
  const ending = async ([name, who, wrong, z, story]) => {
    const id = [name, z[0], story].join('-');
    const p = await open('?as=' + who + '&story=' + story + '#topic/7', z); const before = await p.evaluate(() => Object.fromEntries(Stu.starsOf(7).map(s => [s.id, Stu.life()[s.id].stage])));
    if (name === 'none' || name === 'chloe') { await shot(p, id + '-topic'); await p.click('[data-act=diagnostic]'); await shot(p, id + '-ask'); await p.keyboard.press('Escape'); }
    const faded = await p.evaluate(() => Object.fromEntries(Stu.starsOf(7).map(s => [s.id, Stu.life()[s.id].fading]))); await start(p); assert.equal(await take(p, wrong, name === 'some' ? k => k < 14 && shot(p, id + '-q' + k) : null), 3 * Object.keys(before).filter(s => before[s] < 3 || faded[s]).length);
    await shot(p, id + '-end');
    /* the list of key ideas waits for a press when most of it would be zeros, and stays open after it */
    assert.ok(await p.$('.dsum h2')); if (await p.$('[data-dg][aria-expanded=false]')) await p.click('[data-dg]'); await p.waitForSelector('.sd a');
    const r = await p.evaluate(() => ({ rows: Stu.mine.results.filter(x => x.kind === 'Diagnostic test'), L: Object.fromEntries(Stu.starsOf(7).map(s => [s.id, Stu.life()[s.id].stage])), start: Stu.start(7), text: document.querySelector('#page').innerText, known: [...document.querySelectorAll('.sd a')].map(a => a.hash), scores: Object.fromEntries([...document.querySelectorAll('.sd a')].map(a => [a.hash.split('/')[2], a.querySelector('.sc').textContent])), kept: Stu.mine.diagnostic, info: Diagnostic.info(7), fading: Object.fromEntries(Stu.starsOf(7).map(s => [s.id, Stu.life()[s.id].fading])) }));
    r.rows.forEach(x => { const w = wrong[x.star] || 0; assert.equal(x.of, 3); assert.equal(3 - x.got, w, x.star); assert.equal(r.L[x.star], w ? before[x.star] : 3, x.star + ' ' + w + ' wrong'); if (faded[x.star]) assert.equal(r.fading[x.star], w > 0, x.star + ' fading'); assert.ok(x.asked.every(a => a.length === 2 || a.length === 3)); });
    Object.keys(before).forEach(s => assert.ok(r.L[s] >= before[s])); assert.deepEqual(r.kept, {}); assert.equal(r.info, null);
    if (name === 'none') {  assert.equal(r.start, 'S51'); }
    r.rows.forEach(x => { assert.ok(r.known.includes('#diagnostic/7/' + x.star), x.star + ' is missing from the result'); assert.ok(r.scores[x.star] === x.got + '/3', x.star + ' score'); });
    for (const h of [r.known[0], r.known[r.known.length - 1]]) { await p.click('.sd a[href="' + h + '"]'); await p.waitForSelector('.qa'); assert.equal(await p.locator('.qa').count(), 3); assert.equal(await p.locator('.qa .truth').evaluateAll(l => new Set(l.map(e => e.closest('.qa'))).size), 3); if (h === r.known[0]) await shot(p, id + '-questions'); await p.click('.end a[href="#diagnostic/7"]'); await p.waitForSelector('.diag'); }
    await p.click('.end .line'); await p.waitForSelector('.four'); await shot(p, id + '-after'); assert.ok(await p.$('a[href="#diagnostic/7"]'));
    if (r.start) assert.match(await p.innerText('.tr.first'), /Learn/);
    await p.goto(BASE + '#home'); await shot(p, id + '-home'); await p.context().close();
  };
  await Promise.all([0, 1, 2, 3].map(async () => { while (jobs.length) await ending(jobs.shift()); }));
  ok('every ending at five sizes, story on and off: stars only ever go up');
  for (const t of [1, 2, 3, 4, 5, 6, 7, 8]) { p = await open('?as=sam#topic/' + t, SIZES[0]); assert.ok(await p.$('[data-act=diagnostic]')); await p.context().close(); } ok('every topic has one');
  /* never compulsory (John, 26 Dec) */
  p = await open('?as=sam#topic/2', SIZES[0]); const none = () => p.evaluate(() => [Diagnostic.skipped(2), Stu.mine.results.length, !!Diagnostic.open(2)]);
  await p.click('[data-act=diagnostic]'); await p.click('.pop [data-pl=skiptest]'); assert.deepEqual(await none(), [true, 0, false]); await p.click('.toast [data-pl=unskip]'); assert.equal((await none())[0], false);
  await p.click('[data-act=diagnostic]'); await p.click('.pop [data-act=diagnostic-go]'); await p.waitForSelector('.card .act'); await p.click('.act [data-act=skip]'); await p.waitForTimeout(600);
  await p.click('[data-act=stop]'); await p.click('[data-stop=skip]'); await p.waitForFunction(() => Run.now() && Run.now().type === 'learn'); assert.deepEqual(await none(), [true, 0, false]); await p.context().close(); ok('skipped before starting or part way: nothing saved, straight to a lesson');
  assert.deepEqual(errors, []); ok('no errors on any page'); await b.close(); console.log(n + ' passed');
})().catch(e => { console.error(e); process.exit(1); });
