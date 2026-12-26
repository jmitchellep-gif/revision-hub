// Self-check for core-skill rungs: node tools/skills/test-skills.js
// Generates many lessons and tests, and checks every item has a sound key, real slips and its teaching.
const fs = require('fs'), path = require('path'), vm = require('vm');
const dir = path.join(__dirname, '../../mockups/lightkeeper/skills');
const ctx = { window: {}, console, Math };
vm.createContext(ctx);
for (const f of ['graph-draw.js', 'rung-8-3.js', 'rung-8-4.js']) vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), ctx);
const R = ctx.window.COSMOS_RUNG;
let n = 0;
const bad = [], ranks = [0, 0, 0], keys = {};
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
function check(it, where) {
  n++;
  if (!it.stem || !it.type || !it.fig) bad.push(where + ' no stem, type or figure');
  if (it.steps || it.lines) bad.push(where + ' written working is back (correction T3b)');
  if (it.type === 'num') {
    if (!(typeof it.answer === 'number' && isFinite(it.answer))) bad.push(where + ' answer ' + it.answer);
    if (Math.abs(it.answer * 1e6 - Math.round(it.answer * 1e6)) > 1e-3) bad.push(where + ' float noise ' + it.answer);
    if (!it.figT || !it.say) bad.push(where + ' no teaching figure or sentence');
    // the sentence ends on the key
    const m = /= ([\d.]+) [^ ]+\.$/.exec(it.say);
    if (!m || Math.abs(+m[1] - it.answer) > 1e-9) bad.push(where + ' sentence does not end on the answer: ' + it.say);
  }
  if (it.type === 'place') {   // 8.4: the point is on the grid, on a whole or half small square, and taught
    const [kx, ky] = it.key;
    if (!(kx > 0 && kx < 20 && ky > 0 && ky < 20) || (kx * 2) % 1 || (ky * 2) % 1) bad.push(where + ' point off the grid or between half squares ' + it.key);
    if (typeof it.fig !== 'function' || typeof it.figT !== 'function' || !it.say) bad.push(where + ' no figure, teaching figure or sentence');
    if (!/^Plot \d/.test(it.stem) || it.stem.length > 40) bad.push(where + ' stem not short: ' + it.stem);
    if (!R['8.4'].near(it.key, it.key) || R['8.4'].near([kx + 1, ky], it.key)) bad.push(where + ' marking tolerance wrong');
    if (it.fig('', false).indexOf('data-place') < 0 || it.fig(kx + ',' + ky, true).indexOf('data-place') >= 0) bad.push(where + ' grid takes clicks at the wrong time');
    return;
  }
  if (it.type === 'choice' && it.P) {   // 8.4 crosses: Recognise crosses apart; Spot: only one slip puts the cross there
    if (it.stem.length > 90) bad.push(where + ' stem long');
    if (it.spot) {
      keys[it.answer] = (keys[it.answer] || 0) + 1;
      const at = it.opts.map((o) => o.at.join());
      if (at.filter((a) => a === it.at.join()).length !== 1 || new Set(at).size !== 3) bad.push(where + ' more or less than one choice explains the cross');
      if (at.indexOf(it.P.kx + ',' + it.P.ky) >= 0) bad.push(where + ' a choice gives the right point');
      if (it.opts.some((o) => o.fig.replace(/<[^>]+>/g, '').length > 42)) bad.push(where + ' a choice is long');
    } else if (new Set(it.opts.map((o) => o.why)).size !== 3) bad.push(where + ' two crosses explained the same way');
    return;
  }
  if (it.type === 'choice') {
    const ks = it.opts.map((o) => o.k);
    if (ks.indexOf(it.answer) < 0) bad.push(where + ' answer not an option');
    if (new Set(it.opts.map((o) => o.fig)).size !== it.opts.length) bad.push(where + ' two options are the same');
    if (!it.figT) bad.push(where + ' no teaching figure');
    if (it.rank != null) ranks[it.rank]++;
    if (it.spot) {
      keys[it.answer] = (keys[it.answer] || 0) + 1;
      if (Math.abs(it.got - it.right) < 1e-9) bad.push(where + ' the slip gives the right reading');
      if (!it.say) bad.push(where + ' no sentence');
      // corrections T3e: only one choice explains the reading, none gives the right reading, no choice needs working backwards
      const vs = it.opts.map((o) => o.v);
      if (vs.filter((v) => Math.abs(v - it.got) < 1e-9).length !== 1) bad.push(where + ' more or less than one choice explains ' + it.got);
      if (vs.some((v) => Math.abs(v - it.right) < 1e-9)) bad.push(where + ' a choice gives the right reading');
      if (it.opts.some((o) => /÷|divid/i.test(o.fig))) bad.push(where + ' a choice needs working backwards');
      if (it.opts.some((o) => o.fig.replace(/<[^>]+>/g, '').length > 40)) bad.push(where + ' a choice is long');
    }
  }
}
for (const id in R) for (let s = 1; s <= 400; s++) {
  const r = rng(s), L = R[id];
  const rec = L.recognise(r), tst = L.test(r);
  if (new Set(rec.map((it) => it.value == null ? it.stem : it.value)).size < rec.length) bad.push(id + ' seed ' + s + ' Recognise repeats an answer');
  if (new Set(tst.map((it) => it.stem + it.answer)).size < tst.length) bad.push(id + ' seed ' + s + ' Test repeats a question');
  [].concat(rec, L.spot(r), L.doit(r), tst).forEach((it, i) => check(it, id + ' seed ' + s + ' item ' + i));
}
// Core skill stars (checks-s1.js, skill-stars.js): each built star's Star check and quick check have the right number of questions for
// every mix, each with an id, nothing repeated, answers short enough to type, the right choice spread over the letters;
// and every question template of every skill point passes the same checks on its own
for (const f of ['checks-s1.js', 'checks-s2.js', 'checks-s3.js', 'checks-s4.js']) vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), ctx);
vm.runInContext(fs.readFileSync(path.join(dir, '..', 'skill-stars.js'), 'utf8').replace(/^var /mg, 'window.'), ctx);
const window = ctx.window, CK = window.COSMOS_CHECK, ckKeys = {};
for (const id of Object.keys(CK.STARS)) { const k = window.LK_SKILL_STARS.find((x) => x.id === id);
  if (!k || JSON.stringify(k.pts) !== JSON.stringify(CK.STARS[id].points)) bad.push(id + ': its skill points differ from skill-stars.js'); }
const builtQs = Object.keys(CK.STARS);
vm.runInContext(fs.readFileSync(path.join(dir, 'skill-ready.js'), 'utf8'), ctx);
if (JSON.stringify(window.COSMOS_SKILL_READY.slice().sort()) !== JSON.stringify(builtQs.slice().sort())) bad.push('skill-ready.js does not list exactly the stars built: ' + builtQs.join(', '));
function itemOK(it, pt, w) { n++;
  if (!it.id || it.id.indexOf(pt + '-') !== 0) bad.push(w + ' question without its id: ' + it.stem);
  if (it.type === 'num') { const a = it.exact ? it.exact.replace(/\s/g, '') : String(it.answer); if (/e/.test(a) || a.replace(/[-.]/g, '').length > 7 || !isFinite(it.answer)) bad.push(w + ' answer too long to type: ' + a);
    if (!it.exact && +(+it.answer).toPrecision(3) !== +it.answer) bad.push(w + ' answer has more than 3 significant figures, so a rounded answer would be marked wrong: ' + a);
    if (it.work && it.work.length > 1 && it.work[it.work.length - 1][1].replace(/\u00a0/g, '').split(' ')[0].replace(/[%°]$/, '').replace('−', '-') !== a) bad.push(w + ' working ends on another value: ' + it.stem); }
  else if (it.type === 'place') { if (!Array.isArray(it.key)) bad.push(w + ' a plotting question without its right cross: ' + it.stem); }
  else { const t = it.opts.map((o) => o.fig + '|' + (o.t || '')); if (new Set(t).size < t.length) bad.push(w + ' two choices the same: ' + it.stem); ckKeys[it.answer] = (ckKeys[it.answer] || 0) + 1;
    if (it.opts.some((o) => o.k !== it.answer && !o.why)) bad.push(w + ' a wrong choice with no reason: ' + it.stem); }
  if (it.stem.replace(/[⟦⟧]/g, '').length > 90) bad.push(w + ' question too long: ' + it.stem);
  if ((it.stem.match(/⟦/g) || []).length !== (it.stem.match(/⟧/g) || []).length) bad.push(w + ' unmatched ⟦ ⟧: ' + it.stem);
}
for (const pt of CK.S1.points.concat(CK.S2.points, CK.S3.points, CK.S4.points)) for (const k of Object.keys(CK[pt].T)) for (let s = 1; s <= 150; s++) itemOK(CK[pt].T[k](rng(s)), pt, pt + ' ' + k + ' seed ' + s);
// a right choice says why it is right (John, 25 Dec): the right option's own reason, or the question's say
for (const pt of CK.S1.points.concat(CK.S2.points, CK.S3.points, CK.S4.points)) for (const k of Object.keys(CK[pt].T)) for (let s = 1; s <= 60; s++) {
  const it = CK[pt].T[k](rng((s * 2654435761) >>> 0)); if (it.type !== 'choice' || it.spot) continue;
  const o = it.opts.find((x) => x.k === it.answer); if (!(o && o.why) && !it.say) { bad.push(pt + ' ' + k + ': the right answer has no reason'); break; }
}
const kindsAt = (K) => [1, 2, 3].map((l) => K.points.reduce((n, p) => n + Object.keys(CK[p].T).filter((k) => ((CK.LEVEL[p] || {})[k] || 2) === l).length, 0));
for (const id of builtQs) {
  const K = CK.STARS[id];
  for (const mix of [[3, 5, 2], [5, 4, 1], [1, 5, 4], [2, 2, 1], [1, 3, 1], [1, 2, 2]]) for (let s = 1; s <= 200; s++) {
    const its = K.items(rng(s), mix), w = id + ' ' + mix + ' seed ' + s, want = mix[0] + mix[1] + mix[2];
    if (its.length !== want) bad.push(w + ' has ' + its.length + ' questions, not ' + want);
    if (new Set(its.map((it) => it.key ? 'k:' + it.key : it.stem)).size < its.length) bad.push(w + ' repeats a question');
    if (its.some((it) => K.points.indexOf(it.id.split('-')[0]) < 0)) bad.push(w + ' has a question from another star');
    if (want >= K.points.length && K.points.some((p) => !its.some((it) => it.id.split('-')[0] === p))) bad.push(w + ' leaves out a skill point');
    if (its.filter((it) => it.type === 'choice').length > Math.ceil(want * ((K.o || {}).choice || 0.4))) bad.push(w + ' has too many choice questions');
    const ids = {}; its.forEach((it) => { ids[it.id] = (ids[it.id] || 0) + 1; }); if (Object.values(ids).some((c) => c > ((K.o || {}).idCap || 2))) bad.push(w + ' asks one kind of question too often');
    its.forEach((it) => itemOK(it, it.id.split('-')[0], w));
    if ((K.o || {}).groupCap === 1) { const g = {}; its.forEach((it) => { if (it.group) g[it.group] = (g[it.group] || 0) + 1; });   // one fact, asked once in a check
      Object.keys(g).filter((x) => g[x] > 1).forEach((x) => bad.push(w + ' asks about "' + x + '" ' + g[x] + ' times')); }
    if (kindsAt(K).every((c, l) => c >= [5, 5, 4][l])) { const got = [1, 2, 3].map((l) => its.filter((it) => it.lv === l).length);   // enough kinds at each level: the mix for the target grade is met exactly
      if (got.join() !== mix.join()) bad.push(w + ' gives ' + got.join('/') + ' easy/middle/hard, not ' + mix.join('/')); }
    if (s <= 20) its.forEach((it) => { const q = CK.remake(it.id + '#' + it.seed);   // a saved "id#seed" makes the same question again
      if (!q || q.stem !== it.stem || String(q.answer) !== String(it.answer) || JSON.stringify((q.opts || []).map((o) => o.t)) !== JSON.stringify((it.opts || []).map((o) => o.t))) bad.push(w + ' ' + it.id + '#' + it.seed + ' is not made again from its saved id');
      if (it.type === 'choice' && it.opts.find((o) => o.k === it.answer).n != null && it.opts.find((o) => o.k === it.answer).n !== 0) bad.push(w + ' ' + it.id + ': the right choice is not saved as 0'); });
  }
}
// a choice star (almost all multiple choice): the right answer must not give itself away by being the longest option
for (const id of builtQs) { const K = CK.STARS[id]; if (((K.o || {}).choice || 0) < 0.9) continue;
  const seen = {}; let n2 = 0, longest = 0;
  for (const pt of K.points) for (const k of Object.keys(CK[pt].T)) for (let s = 1; s <= 400; s++) { const it = CK[pt].T[k](rng(s * 7919)); if (it.type !== 'choice' || seen[it.key || it.stem]) continue;
    seen[it.key || it.stem] = 1; n2++; const L = (o) => o.t.length, rt = L(it.opts.find((o) => o.k === it.answer)); if (it.opts.every((o) => o.k === it.answer || L(o) < rt)) longest++; }
  if (longest / n2 > 0.35) bad.push(id + ': the right answer is the longest option in ' + longest + ' of ' + n2 + ' questions'); }
// within one kind of question too (a student meets each kind under one stem, and learns its rule): with 4 or more questions,
// the right answer may be the strict longest, or the strict shortest, in at most half of them
for (const id of builtQs) { const K = CK.STARS[id]; if (((K.o || {}).choice || 0) < 0.9) continue;
  for (const pt of K.points) for (const k of Object.keys(CK[pt].T)) { const seen = {}; let n3 = 0, lo = 0, sh = 0;
    for (let s = 1; s <= 400; s++) { const it = CK[pt].T[k](rng(s * 7919)); if (it.type !== 'choice' || seen[it.key || it.stem]) continue;
      seen[it.key || it.stem] = 1; n3++; const L = (o) => o.t.length, rt = L(it.opts.find((o) => o.k === it.answer)), others = it.opts.filter((o) => o.k !== it.answer).map(L);
      if (others.every((x) => x < rt)) lo++; if (others.every((x) => x > rt)) sh++; }
    if (n3 >= 4 && (lo > n3 / 2 || sh > n3 / 2)) bad.push(pt + '-' + k + ': the right answer is the ' + (lo > n3 / 2 ? 'longest in ' + lo : 'shortest in ' + sh) + ' of its ' + n3 + ' questions'); } }
// the core skills diagnostic (skills.js DIAG): three questions on each star, one easy, one medium and one hard, never the same question twice in one sitting
for (let s = 1; s <= 200; s++) { const r = rng(s * 104729), stems = {};
  for (const id of builtQs) { const l = CK.mixed(r, CK.STARS[id].points, [1, 1, 1], Object.assign({}, CK.STARS[id].o, { cover: false, hardFirst: true })), lv = [1, 2, 3].map((v) => l.filter((it) => it.lv === v).length).join('/');
    if (lv !== '1/1/1') bad.push('Diagnostic ' + id + ' seed ' + s + ' gives ' + lv + ' easy/medium/hard, not 1/1/1');
    if (l.length !== 3) bad.push('Diagnostic ' + id + ' seed ' + s + ' gives ' + l.length + ' questions, not 3');
    l.forEach((it) => { const k = it.key || it.stem; if (stems[k]) bad.push('Diagnostic seed ' + s + ' asks the same question twice: ' + it.stem); stems[k] = 1; }); } }
// and its order, for a full sitting and for fewer stars left: easy first, never three hard running, never one star twice running
for (let s = 1; s <= 3000; s++) { const r = rng(s * 7919), n = [15, 12, 8, 5, 3, 2, 1][s % 7], ids = builtQs.slice(0, n);
  const pool = [].concat(...ids.map((id) => CK.mixed(r, CK.STARS[id].points, [1, 1, 1], Object.assign({}, CK.STARS[id].o, { cover: false, hardFirst: true })).map((it) => Object.assign(it, { k: id }))));
  const o = CK.diagOrder(r, pool);
  if (o.length !== pool.length) bad.push('Diagnostic order seed ' + s + ' loses questions');
  if (!CK.diagOrderOk(o)) bad.push('Diagnostic order with ' + n + ' stars breaks the order rule');
}
if (['A', 'B', 'C'].some((k) => (ckKeys[k] || 0) < 100)) bad.push('Skill checks: the right choice is not spread over the letters ' + JSON.stringify(ckKeys));
const rt = ranks[0] + ranks[1] + ranks[2];
if (rt && ranks.some((c) => c / rt < 0.25)) bad.push('Recognise: the right answer is not spread over smallest/middle/largest ' + ranks.join('/'));
if (['A', 'B', 'C'].some((k) => !keys[k])) bad.push('Spot the error: the right choice is never ' + JSON.stringify(keys));
console.log(n + ' items checked, ' + bad.length + ' problems (Recognise right answer smallest/middle/largest: ' + ranks.join('/') + '; Spot key A/B/C: ' + ['A', 'B', 'C'].map((k) => keys[k] || 0).join('/') + ')');
const kinds = {}; bad.forEach((b) => { const k = b.replace(/ seed \d+/, '').replace(/: .*/, ''); kinds[k] = (kinds[k] || 0) + 1; });
Object.keys(kinds).slice(0, 30).forEach((k) => console.log('  ' + kinds[k] + ' × ' + k));
(process.env.ALLBAD ? bad : bad.slice(0, 8)).forEach((b) => console.log('  e.g. ' + b));
process.exit(bad.length ? 1 : 0);
