// Layout check for the simulation labs. tools/check-page.js reads the page's own text; a lab draws most of its words, dials and
// apparatus on a canvas, where that check sees nothing. This one listens to the canvas as it is drawn and looks at both together.
//
//   node tools/labs/check-labs.js <lab address> [--sims uses,geiger] [--tabs explore,learn,check] [--sizes 1470x923,390x844] [--out dir]
//   node tools/labs/check-labs.js --self-test        (must report every kind of fault on a deliberately broken picture)
//
// It opens every simulation, every scene in its menus with every control pressed, walks Learn to the end, and shows every Check
// question in the lists. Exit code 1 if anything fails. What it measures:
//   spill    words drawn on the canvas stay inside the dial, box or label they were drawn on
//   overlap  canvas words never sit on other canvas words, or half under a panel
//   edge     canvas words are never cut off by the edge of the picture
//   size     canvas and page words are at least 15 px as shown
//   button   words in a button keep 6 px clear of its sides and never run out of it
//   panel    a panel over the picture is solid, so no line drawn behind shows through its words; panels never overlap
//   icon     no two simulations in the list share an icon
//   empty    in Explore, no more than 22% of the picture's height below the last panel or label is left with nothing in it
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const SIZES = [[1470, 923], [1470, 720], [1280, 700], [1180, 700], [390, 844]];

/* runs in the page before the lab: remembers what each frame draws on the main picture */
function listen() {
  const P = CanvasRenderingContext2D.prototype, rec = { on: false, texts: [], shapes: [], n: 0 }; window.LABREC = rec;
  const main = c => rec.on && (c.canvas.id === 'stage' || (rec.offscreen && !c.canvas.isConnected));
  const pt = (c, x, y) => { const m = c.getTransform(); return [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f]; };
  const wrap = (name, fn) => { const o = P[name]; P[name] = function (...a) { if (main(this)) fn.call(this, a); return o.apply(this, a); }; };
  const add = (c, pts, arc) => { const b = c.__p || (c.__p = { x0: 1e9, y0: 1e9, x1: -1e9, y1: -1e9, arcs: [], n: 0 }); for (const [x, y] of pts) { const [X, Y] = pt(c, x, y); b.x0 = Math.min(b.x0, X); b.x1 = Math.max(b.x1, X); b.y0 = Math.min(b.y0, Y); b.y1 = Math.max(b.y1, Y); } b.n++; if (arc) b.arcs.push(arc); };
  wrap('beginPath', function () { this.__p = null; });
  wrap('moveTo', function (a) { add(this, [[a[0], a[1]]]); }); wrap('lineTo', function (a) { add(this, [[a[0], a[1]]]); });
  wrap('arcTo', function (a) { add(this, [[a[0], a[1]]]); }); wrap('quadraticCurveTo', function (a) { add(this, [[a[2], a[3]]]); }); wrap('bezierCurveTo', function (a) { add(this, [[a[4], a[5]]]); });
  wrap('rect', function (a) { add(this, [[a[0], a[1]], [a[0] + a[2], a[1] + a[3]]]); });
  wrap('arc', function (a) { const [x, y, r, s, e] = a, full = Math.abs(e - s) > 6, pts = [];
    for (let i = 0; i <= 16; i++) { const t = s + (e - s) * i / 16; pts.push([x + r * Math.cos(t), y + r * Math.sin(t)]); }
    const c = pt(this, x, y), q = pt(this, x + r, y); add(this, pts, { x: c[0], y: c[1], r: Math.hypot(q[0] - c[0], q[1] - c[1]), full }); });
  const shape = (c, b, col) => { if (!b || typeof col !== 'string' || c.globalAlpha < .3) return; const m = /rgba\([^)]*,\s*([\d.]+)\)/.exec(col); if (m && +m[1] < .3) return;
    rec.shapes.push({ x0: b.x0, y0: b.y0, x1: b.x1, y1: b.y1, col, arc: b.arcs && b.arcs.length === 1 && b.n <= 2 ? b.arcs[0] : null, n: rec.n++ }); };
  wrap('fill', function (a) { if (!(a[0] instanceof Path2D)) shape(this, this.__p, this.fillStyle); });
  wrap('fillRect', function (a) { const p = pt(this, a[0], a[1]), q = pt(this, a[0] + a[2], a[1] + a[3]); shape(this, { x0: Math.min(p[0], q[0]), y0: Math.min(p[1], q[1]), x1: Math.max(p[0], q[0]), y1: Math.max(p[1], q[1]) }, this.fillStyle); });
  wrap('fillText', function (a) { if (!String(a[0]).trim() || this.globalAlpha < .3) return; const m = this.measureText(a[0]), [x, y] = [a[1], a[2]];
    const f = +(/([\d.]+)px/.exec(this.font) || [0, 0])[1], T = this.getTransform(), k = Math.hypot(T.a, T.b);
    const c = [[x - m.actualBoundingBoxLeft, y - m.actualBoundingBoxAscent], [x + m.actualBoundingBoxRight, y + m.actualBoundingBoxDescent], [x - m.actualBoundingBoxLeft, y + m.actualBoundingBoxDescent], [x + m.actualBoundingBoxRight, y - m.actualBoundingBoxAscent]].map(p => pt(this, ...p));
    rec.texts.push({ t: String(a[0]), px: f * k, x0: Math.min(...c.map(p => p[0])), x1: Math.max(...c.map(p => p[0])), y0: Math.min(...c.map(p => p[1])), y1: Math.max(...c.map(p => p[1])), turned: Math.abs(T.b) > .01, n: rec.n++ }); });
}

/* draws one frame and measures it with everything the page has put on top */
function measure(tab) {
  const bad = [], cv = document.querySelector('#stage'), dpr = cv.width / cv.getBoundingClientRect().width || 1, box = cv.getBoundingClientRect(), R = window.LABREC;
  if (typeof SCN === 'object') for (const k in SCN) delete SCN[k];
  R.texts = []; R.shapes = []; R.n = 0; R.on = true;
  try { const q = typeof curQ === 'function' ? curQ() : null; if (q && q.kind === 'board') drawFig(q); else app.sim.draw(); } finally { R.on = false; }
  const W = cv.width, H = cv.height, s = v => +(v / dpr).toFixed(1), name = t => '"' + t.t.slice(0, 34) + '"';
  const texts = R.texts.filter(t => !(t.t.length === 1 && /[+−\-–•?]/.test(t.t)));          /* signs that ride on a moving particle */
  const vis = el => { const r = el.getBoundingClientRect(), c = getComputedStyle(el); return r.width > 1 && r.height > 1 && c.visibility !== 'hidden' && +c.opacity > .05; };
  const words = el => { const g = document.createRange(); g.selectNodeContents(el); return [...g.getClientRects()].filter(r => r.width > 1); };
  /* the panels lying on the picture, in picture pixels */
  const pop = document.querySelector('#pop'), modal = document.querySelector('.modal:not(.hidden), #modal:not(.hidden)');
  const panels = [...document.querySelectorAll('#ovctl > *')].filter(vis).filter(e => !/tubehit/.test(e.className) && e.innerText.trim());
  const rects = panels.map(e => { const r = e.getBoundingClientRect(); return { e, x0: (r.left - box.left) * dpr, x1: (r.right - box.left) * dpr, y0: (r.top - box.top) * dpr, y1: (r.bottom - box.top) * dpr }; });
  for (const t of texts) {
    if (t.px / dpr < 14.9 && !/^\d+$/.test(t.t)) bad.push('size: picture text ' + name(t) + ' is ' + s(t.px) + ' px');
    if (t.x0 < -1 || t.x1 > W + 1 || t.y0 < -1 || t.y1 > H + 1) { bad.push('edge: ' + name(t) + ' is cut off by the edge of the picture'); continue; }
    const w = t.x1 - t.x0, h = t.y1 - t.y0, mx = (t.x0 + t.x1) / 2, my = (t.y0 + t.y1) / 2;
    /* the smallest filled shape already drawn that the words were put on */
    let on = null; for (const b of R.shapes) { if (b.n > t.n || mx < b.x0 || mx > b.x1 || my < b.y0 || my > b.y1) continue; const bw = b.x1 - b.x0, bh = b.y1 - b.y0; if (bw * bh < w * h * .35 || bw < 8 || bh < 8) continue; if (!on || b.n > on.n) on = b; }
    if (on && !t.turned && on.x1 - on.x0 < w * 4 + 60 * dpr) { let x0 = on.x0, x1 = on.x1;
      if (on.arc) { const dy = Math.max(Math.abs(t.y0 - on.arc.y), Math.abs(t.y1 - on.arc.y)), c = dy < on.arc.r ? Math.sqrt(on.arc.r ** 2 - dy * dy) : 0; x0 = on.arc.x - c; x1 = on.arc.x + c; }
      const out = Math.max(x0 - t.x0, t.x1 - x1, on.y0 - t.y0, t.y1 - on.y1); if (out > 1.5 * dpr) bad.push('spill: ' + name(t) + ' runs ' + s(out) + ' px out of the ' + (on.arc ? 'dial or circle' : 'box') + ' it is drawn on'); }
    for (const r of rects) { const ox = Math.min(t.x1, r.x1) - Math.max(t.x0, r.x0), oy = Math.min(t.y1, r.y1) - Math.max(t.y0, r.y0); if (ox > 2 * dpr && oy > 2 * dpr) bad.push('overlap: ' + name(t) + ' is under the panel "' + r.e.innerText.trim().split('\n')[0].slice(0, 24) + '"'); }
  }
  for (let i = 0; i < texts.length; i++) for (let j = i + 1; j < texts.length; j++) { const a = texts[i], b = texts[j]; if (a.t === b.t && Math.abs(a.x0 - b.x0) < 3 * dpr) continue;
    const ox = Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0), oy = Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0); if (ox > 1.5 * dpr && oy > 1.5 * dpr) {
      /* covered on purpose: something solid was drawn over the first words before the second */
      if (R.shapes.some(z => z.n > a.n && z.n < b.n && z.x0 <= a.x0 + 2 && z.x1 >= a.x1 - 2 && z.y0 <= a.y0 + 2 && z.y1 >= a.y1 - 2)) continue; bad.push('overlap: ' + name(a) + ' and ' + name(b)); } }
  /* the page's own words, wherever they are in the lab */
  const frame = document.querySelector('.app') || document.body, top = modal || null;
  const fails = new Set(), say = m => { if (!fails.has(m)) { fails.add(m); bad.push(m); } };
  for (const e of (top || document.body).querySelectorAll('button, .tile, .btn, [role=button]')) { if (!vis(e) || !e.innerText.trim()) continue; const r = e.getBoundingClientRect(), t = e.innerText.trim().replace(/\s+/g, ' ').slice(0, 30);
    if (e.closest('.ptext')) continue; const cs = getComputedStyle(e), chrome = parseFloat(cs.borderTopWidth) > 0 || !/rgba\(0, 0, 0, 0\)|transparent/.test(cs.backgroundColor);
    for (const q of words(e)) { if (q.left < r.left - .5 || q.right > r.right + .5 || q.top < r.top - 3 || q.bottom > r.bottom + 3) { say('button: "' + t + '" runs out of its button'); break; } if (chrome && Math.min(q.left - r.left, r.right - q.right) < 5.5) { say('button: "' + t + '" is ' + Math.min(q.left - r.left, r.right - q.right).toFixed(1) + ' px from the side of its button'); break; } } }
  for (const e of (top || document.body).querySelectorAll('*')) { if (!vis(e) || e.closest('svg') || ![...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) continue; const cs = getComputedStyle(e), t = e.textContent.trim().replace(/\s+/g, ' ').slice(0, 30); const f = parseFloat(cs.fontSize);
    if (f < 14.9 && !e.closest('sub, sup, .katex')) say('size: "' + t + '" is ' + f.toFixed(1) + ' px'); if (/(hidden|clip)/.test(cs.overflowX) && e.scrollWidth > e.clientWidth + 1 && e.clientWidth > 0) say('button: "' + t + '" is cut short'); }
  for (const e of panels) { const cs = getComputedStyle(e), m = /rgba\([^)]*,\s*([\d.]+)\)/.exec(cs.backgroundColor); if (m && +m[1] < .97 && +m[1] > 0) say('panel: a panel is see-through, so the picture shows behind its words'); if (e.scrollHeight > e.clientHeight + 2 && /(auto|scroll|hidden)/.test(cs.overflowY)) say('panel: "' + e.innerText.trim().split('\n')[0].slice(0, 24) + '" does not fit its words'); }
  for (let i = 0; i < rects.length; i++) for (let j = i + 1; j < rects.length; j++) { const a = rects[i], b = rects[j], ox = Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0), oy = Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0); if (ox > 2 * dpr && oy > 2 * dpr) say('panel: "' + a.e.innerText.trim().split('\n')[0].slice(0, 20) + '" overlaps "' + b.e.innerText.trim().split('\n')[0].slice(0, 20) + '"'); }
  for (const r of rects) if (r.y1 > H + 2 || r.x1 > W + 2 || r.x0 < -2 || r.y0 < -2) say('edge: the panel "' + r.e.innerText.trim().split('\n')[0].slice(0, 24) + '" runs off the picture');
  if (document.documentElement.scrollWidth > innerWidth + 1) say('edge: the page scrolls sideways');
  const icons = {}; for (const e of document.querySelectorAll('#rail button')) { const v = e.querySelector('svg'); if (!v) continue; const k = v.innerHTML; if (icons[k]) say('icon: "' + icons[k] + '" and "' + e.innerText.trim() + '" have the same icon'); else icons[k] = e.innerText.trim(); }
  if (tab === 'explore' && innerWidth > 760) { const pr = pop && vis(pop) ? [(pop.getBoundingClientRect().bottom - box.top) * dpr] : [], last = Math.max(0, ...pr, ...rects.map(r => r.y1), ...texts.map(t => t.y1), ...R.shapes.filter(b => b.y1 <= H + 2).map(b => b.y1)); if (last && H - last > .22 * H) say('empty: the bottom ' + Math.round(100 * (H - last) / H) + '% of the picture has nothing in it'); }
  return bad;
}

/* ---- walking the lab ---- */
const wait = (p, ms) => p.waitForTimeout(ms);
async function explore(p, look, only) {
  await p.evaluate(() => { const b = document.querySelector('#modeSeg [data-mode=explore]'); if (b) b.click(); }); await wait(p, 250); await look('start');
  const menus = await p.evaluate(() => { const t = app.sim.tools ? app.sim.tools() : []; return t.filter(x => x.dd).flatMap(x => x.items.map(i => [x.dd, i.v])); });
  const scenes = menus.length ? menus : [null];
  for (const sc of scenes) { if (sc) { await p.evaluate(([k, v]) => { app.sim.set(k, v); renderControls(); renderOv(); }, sc); await wait(p, 250); await look(sc[1]); }
    /* press every control in turn: one of each group first, then the main button, then the switches in the bar */
    const n = await p.evaluate(() => { const l = [...document.querySelectorAll('#ovctl .tile:not([disabled]), #ovctl button:not([disabled])')]; return l.map(e => [e.dataset.set, e.dataset.v, e.dataset.act]); });
    const tag = (sc ? sc[1] + ' ' : ''), press = async sel => { const ok = await p.evaluate(s => { const e = document.querySelector(s); if (!e || e.disabled) return 0; e.click(); return 1; }, sel); await wait(p, 160); return ok; };
    for (const [k, v, a] of n) { const sel = k ? `#ovctl [data-set="${k}"][data-v="${v}"]` : a ? `#ovctl [data-act="${a}"]` : ''; if (!sel || !(await press(sel))) continue; await look(tag + (v || a)); await shut(p); }
    await p.evaluate(() => { const b = document.querySelector('#playBtn'); if (b && !b.disabled) b.click(); }); await wait(p, 900); await look(tag + 'running'); await p.evaluate(() => { try { if (app.sim.skipEnd) app.sim.skipEnd(); else if (app.sim.skip) app.sim.skip(); } catch (e) {} }); await wait(p, 200); await look(tag + 'finished'); await shut(p);
    const tools = await p.evaluate(() => (app.sim.tools ? app.sim.tools() : []).filter(x => x.id && !x.dd).map(x => x.id));
    for (const id of tools) { await p.evaluate(i => { app.sim.tool(i); renderTools(); renderControls(); renderOv(); }, id); await wait(p, 200); await look(tag + 'tool ' + id); await shut(p);
      if (/place/.test(id)) { for (const v of await p.evaluate(() => [...document.querySelectorAll('#ovctl [data-set=place]')].map(e => e.dataset.v))) { await press(`#ovctl [data-set=place][data-v="${v}"]`); await p.evaluate(() => app.sim.skipEnd && app.sim.skipEnd()); await wait(p, 200); await look(tag + 'place ' + v); } }
      await p.evaluate(i => { app.sim.tool(i); renderTools(); renderControls(); renderOv(); }, id); await wait(p, 80); } }
  const cards = await p.evaluate(() => app.sim.CARDS ? app.sim.CARDS.length : 0);
  for (let i = 1; i <= cards; i++) { await p.evaluate(i => { app.sim.card = i; renderInfo(); }, i); await wait(p, 60); await look('card ' + i, 1); }
}
async function shut(p) { await p.evaluate(() => { const o = document.querySelector('#popOk'), pp = document.querySelector('#pop'); if (o && pp && !pp.classList.contains('hidden')) o.click(); document.querySelectorAll('#modal:not(.hidden) [data-close], .modal:not(.hidden) [data-close]').forEach(e => e.click()); }); await wait(p, 60); }
/* Learn: every step in turn, in each of its states that can be shown without doing the practical */
async function learn(p, look, level) {
  await p.evaluate(l => { store('lvlAsked', true); lvlSet(l); }, level); await p.evaluate(() => document.querySelector('#modeSeg [data-mode=learn]').click()); await wait(p, 300);
  let last = '', same = 0;
  for (let g = 0; g < 700; g++) {
    const s = await p.evaluate(() => { const L = lrn(), s = curStep(), m = app.sim; return { i: L.i, ph: L.ph, pop: !document.querySelector('#pop').classList.contains('hidden'), walk: !!WALK, c: s && (L.ph === 'name' ? s.name.c : s.pred && s.pred.c), num: !!(s && s.num) }; });
    const key = s.i + s.ph; if (key !== last) { last = key; same = 0; await wait(p, 120); await look(level + ' step ' + (s.i + 1) + ' ' + s.ph); } else if (++same > 60) { await look(level + ' step ' + (s.i + 1) + ' stuck'); return 'stuck at step ' + (s.i + 1) + ' (' + s.ph + ')'; }
    if (s.ph === 'done') return '';
    const C = q => p.evaluate(q => { const e = document.querySelector(q); if (e) e.click(); }, q);
    if (s.walk) { await C('#walkNext'); await wait(p, 60); continue; } if (s.pop) { await C('#popOk'); await wait(p, 60); continue; } await shut(p);
    if (s.ph === 'look') { await C('[data-lact=ready]'); await wait(p, 60); continue; }
    if (['ans', 'pred', 'name', 'choose'].includes(s.ph)) { await C(`[data-lact=${s.ph === 'name' ? 'nm' : 'pick'}][data-i="${s.c}"]`); await wait(p, 80); continue; }
    if (s.ph === 'dd') { await p.evaluate(() => { const a = curStep().dd, t = ddState('lrn', a); a.cards.forEach(c => { if (c.z) t.pl[c.id] = c.z; if (a.mode === 'tick') t.tk[c.id] = !!c.ok; else if (a.typed) a.zones.forEach((z, i) => t.ty[i] = z.gap.show || z.gap.ans[0]); }); renderLearn(); }); await C('[data-lact=ddsub]'); await wait(p, 80); continue; }
    /* a practical step: the lab's own "skip" gives the result and moves on */
    if (await p.evaluate(() => !!document.querySelector('.rt-skip'))) { await C('.rt-skip'); await wait(p, 80); continue; }
    const on = await p.evaluate(() => { const b = document.querySelector('[data-lact=skip], [data-lact=next], [data-lact=cont], #lbNext'); if (b) { b.click(); return 1; } return 0; }); await wait(p, on ? 80 : 150);
  }
  return 'did not finish';
}
/* Check: every question in the simulation's lists, one of each */
async function check(p, look) {
  await p.evaluate(() => document.querySelector('#modeSeg [data-mode=check]').click()); await wait(p, 250); await look('round'); await shut(p);
  const codes = await p.evaluate(() => { const id = app.sim.id; if (window.ninePool) return [...new Set(['std', 'easy'].flatMap(l => ninePool(id, l).codes))]; return []; });
  for (const c of codes) { const ok = await p.evaluate(c => { const q = [].concat(NINE_BANK[c].f())[0]; if (!q || q.kind !== 'board') return 0; const k = chk(); q.code = c; k.set[0] = q; k.i = 0; k.solved = false; renderCheck(); resize(); return 1; }, c); if (ok) { await wait(p, 90); await look(c); } }
}

async function main() {
  const a = process.argv.slice(2), opt = (k, d) => { const i = a.indexOf('--' + k); return i < 0 ? d : a[i + 1]; };
  const self = a.includes('--self-test'), url = self ? 'file://' + path.join(__dirname, 'check-labs-selftest.html') : a[0]; if (!url) { console.log('Give the address of a lab.'); process.exit(2); }
  const sizes = opt('sizes') ? opt('sizes').split(',').map(s => s.split('x').map(Number)) : self ? [[1280, 700]] : SIZES, out = opt('out'), tabs = opt('tabs', 'explore,learn,check').split(',');
  const b = await chromium.launch(); let total = 0; if (out) fs.mkdirSync(out, { recursive: true });
  if (self) { const p = await b.newPage({ viewport: { width: 1280, height: 700 } }); await p.addInitScript(listen); await p.goto(url); const got = await p.evaluate(measure, 'explore'), kinds = ['spill', 'overlap', 'edge', 'size', 'button', 'panel', 'icon', 'empty'], miss = kinds.filter(k => !got.some(g => g.startsWith(k + ':')));
    console.log(got.join('\n')); console.log(miss.length ? 'SELF-TEST FAILED, not reported: ' + miss.join(', ') : 'Self-test passed: every kind of fault was reported.'); await b.close(); process.exit(miss.length ? 1 : 0); }
  for (const [w, h] of sizes) { const p = await b.newPage({ viewport: { width: w, height: h }, isMobile: w < 760, hasTouch: w < 760 }); p.setDefaultTimeout(20000); let err = []; p.on('pageerror', e => err.push('error: ' + e.message)); await p.addInitScript(listen);
    await p.goto(url); await p.waitForFunction(() => typeof app !== 'undefined' && app.sim); await wait(p, 500);
    const ids = (opt('sims') || (await p.evaluate(() => SIMS.map(s => s.id).join(',')))).split(',');
    for (const id of ids) for (const tab of tabs) { const found = new Map(); let n = 0;
      const look = async (state, domOnly) => { const bad = err.concat(await p.evaluate(measure, tab)); err = []; n++; if (out && !domOnly) await p.screenshot({ path: path.join(out, `${id}-${tab}-${w}x${h}-${String(n).padStart(3, '0')}-${state.replace(/[^\w]+/g, '_').slice(0, 30)}.jpg`), type: 'jpeg', quality: 70 }); for (const m of bad) { const k = m.replace(/[\d.]+ px/, 'n px'); if (!found.has(k)) found.set(k, [m, state, 0]); found.get(k)[2]++; } };
      await p.evaluate(i => { selectSim(SIMS.find(x => x.id === i)); }, id); await wait(p, 200);
      let note = ''; if (tab === 'explore') await explore(p, look); else if (tab === 'learn') for (const l of ['std', 'easy']) { note += await learn(p, look, l); await p.evaluate(() => document.querySelector('#modeSeg [data-mode=explore]').click()); } else await check(p, look);
      if (note) found.set('walk', ['walk: ' + note, tab, 1]);
      console.log(`${found.size ? 'FAIL' : 'ok  '} ${id} ${tab} ${w}x${h}: ${n} views`); for (const [m, st, c] of found.values()) { console.log('     ' + m + '   [' + st + (c > 1 ? ', and ' + (c - 1) + ' more' : '') + ']'); total++; } }
    await p.close(); }
  await b.close(); console.log(total ? total + ' faults' : 'No faults'); process.exit(total ? 1 : 0);
}
main();
