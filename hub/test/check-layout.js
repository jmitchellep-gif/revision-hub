/* Automatic layout check for the hub: the teacher view and a signed-in student's pages, at every screen size.
   Needs the whole repo served:  python3 -m http.server 8123   then:  node hub/test/check-layout.js [folder for screenshots]
   Opens every state and runs the shared check on it (tools/check-page.js), plus: Home fits the screen, pop-ups fit,
   missing files and page errors. Ends "0 failed" when clean. */
const { chromium } = require('playwright'), fs = require('fs'), { audit, SIZES } = require('../../tools/check-page.js');
const BASE = process.env.BASE || 'http://localhost:8123/', OUT = process.argv[2];
if (OUT) fs.mkdirSync(OUT, { recursive: true });
const S = n => 'as=' + n + '.test@example.test';
const pill = async f => { await f.click('.lkp-pill'); await f.waitForTimeout(250); };
const drawer = i => async f => { await f.click('[data-lt-open="' + i + '"]'); await f.waitForTimeout(450); };
// [name, address, steps, teacher view?]
const STATES = [
  ['home-some', S('chloe')], ['home-empty', S('isla')], ['home-double', S('elena')],
  ['home-story-off', S('daniel'), async f => { await pill(f); await f.click('[data-lkp=story]'); await f.click('[data-lkp=done]'); await f.waitForTimeout(300); }],
  ['home-profile', S('chloe'), pill], ['home-target', S('chloe'), async f => { await pill(f); await f.click('[data-lkp=grade]'); await f.waitForTimeout(200); }],
  ['home-target-lower', S('chloe'), async f => { await pill(f); await f.click('[data-lkp=grade]'); await f.click('[data-lkp-g="3"]'); await f.click('[data-lkp=done]'); await f.waitForTimeout(200); }],
  ['home-calculator', S('chloe'), drawer(0)], ['home-equations', S('chloe'), drawer(1)], ['home-spec', S('chloe'), drawer(2)],
  ['home-fading', S('chloe'), async f => { await f.click('[data-fading]'); await f.waitForTimeout(200); }],
  ['home-hover', S('chloe'), async f => { await f.hover('.tp .st a >> nth=9'); }],
  ['teacher-class', '', null, true], ['teacher-one-class', '', async p => { await p.selectOption('#cls', '11B'); await p.waitForTimeout(300); }, true],
  ['teacher-sorted', '', async p => { await p.click('[data-by="grid lit"]'); await p.click('[data-act=group]'); }, true], ['teacher-student-sorted', '', async p => { await p.click('td [data-student^=kavya]'); await p.waitForTimeout(300); await p.click('[data-by="one pct"]'); }, true],
  ['teacher-all', '', async p => { await p.click('[data-act=all]'); }, true],
  ['teacher-ideas', '', async p => { await p.click('[data-tab=stars]'); }, true],
  ['teacher-low', '', async p => { await p.click('[data-tab=stars]'); await p.click('[data-by="stars pct"]'); }, true],
  ['teacher-over', '', async p => { await p.click('[data-tab=stars]'); await p.click('[data-by="stars over"]'); await p.click('[data-by="stars over"]'); await p.selectOption('#topic', '1'); }, true],
  ['teacher-student', '', async p => { await p.click('td [data-student^=kavya]'); await p.waitForTimeout(300); }, true],
  ['teacher-student-empty', '', async p => { await p.click('td [data-student^=isla]'); await p.waitForTimeout(300); }, true],
  ['teacher-their-website', '', async p => { await p.click('td [data-student^=kavya]'); await p.waitForTimeout(300); await p.click('[data-act=as]'); await p.waitForTimeout(1500); }, true]
];

/** The shared check looks inside #main. With a pop-up or the drawer open, point it at that instead. */
function aim() {
  const top = [...document.querySelectorAll('[role=dialog], aside.drawer.open')].filter(e => e.getBoundingClientRect().height > 1).pop(), main = document.querySelector('#main, main');
  if (top) { if (main) { const m = document.createElement('div'); m.append(...main.childNodes); main.replaceWith(m); } top.id = 'main'; }
  const r = top && top.getBoundingClientRect(), out = [];
  if (r && (r.top < -1 || r.bottom > innerHeight + 1)) out.push('fit: pop-up is taller than the screen');
  if (!top && document.querySelector('.cols') && innerWidth > 900 && document.documentElement.scrollHeight > innerHeight + 1) out.push('fit: Home needs scrolling, ' + document.documentElement.scrollHeight + ' px in ' + innerHeight);
  return out;
}

(async () => {
  const b = await chromium.launch(); let n = 0; const bad = [];
  await Promise.all(SIZES.map(async ([w, h]) => {
    for (const [name, q, steps, teacher] of STATES) {
      const c = await b.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' }), p = await c.newPage(), err = []; n++; p.setDefaultTimeout(8000);
      p.on('pageerror', e => err.push('page error: ' + e.message));
      p.on('response', r => { if (r.status() >= 400) err.push('missing file: ' + r.url()); });
      try {
        await p.goto(BASE + 'hub/demo.html' + (q ? '?' + q : ''));
        let f = p;
        if (teacher) await p.waitForSelector('table'); else { await p.waitForFunction(() => { const x = document.getElementById('site'); try { return x && x.contentDocument.querySelector('.tot'); } catch (e) { return false; } }, null, { timeout: 15000 }); f = p.frame({ name: 'cosmos-frame' }); }
        if (steps) await steps(f);
        await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(250);
        if (OUT) await p.screenshot({ path: OUT + '/' + name + '-' + w + '.png' });
        err.push(...await f.evaluate(aim)); err.push(...(await f.evaluate(audit)).bad.filter(x => !(w < 600 && teacher && /fit: clipped/.test(x)) && !(w < 600 && name === 'home-equations' && /fit: clipped/.test(x))));     // on a phone the wide class tables, and equations too long for the screen, scroll inside their own box: an equation never breaks (T4)
      } catch (e) { err.push('could not open: ' + e.message.split('\n')[0]); }
      [...new Set(err)].forEach(x => bad.push(w + ' ' + name + ' · ' + x));
      await c.close();
    }
  }));
  await b.close(); bad.sort().forEach(x => console.log(x));
  console.log(n + ' screens checked, ' + bad.length + ' failed'); process.exit(bad.length ? 1 : 0);
})();
