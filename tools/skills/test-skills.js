// Self-check for core-skill rungs: node tools/skills/test-skills.js
// Generates many lessons and tests, and checks every item has a sound key, real slips and its teaching.
const fs = require('fs'), path = require('path'), vm = require('vm');
const dir = path.join(__dirname, '../../mockups/lightkeeper/skills');
const ctx = { window: {}, console, Math };
vm.createContext(ctx);
for (const f of ['graph-draw.js', 'rung-8-3.js']) vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), ctx);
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
  if (new Set(rec.map((it) => it.value)).size < rec.length) bad.push(id + ' seed ' + s + ' Recognise repeats an answer');
  if (new Set(tst.map((it) => it.stem + it.answer)).size < tst.length) bad.push(id + ' seed ' + s + ' Test repeats a question');
  [].concat(rec, L.spot(r), L.doit(r), tst).forEach((it, i) => check(it, id + ' seed ' + s + ' item ' + i));
}
const rt = ranks[0] + ranks[1] + ranks[2];
if (rt && ranks.some((c) => c / rt < 0.25)) bad.push('Recognise: the right answer is not spread over smallest/middle/largest ' + ranks.join('/'));
if (['A', 'B', 'C'].some((k) => !keys[k])) bad.push('Spot the error: the right choice is never ' + JSON.stringify(keys));
console.log(n + ' items checked, ' + bad.length + ' problems (Recognise right answer smallest/middle/largest: ' + ranks.join('/') + '; Spot key A/B/C: ' + ['A', 'B', 'C'].map((k) => keys[k] || 0).join('/') + ')');
bad.slice(0, 20).forEach((b) => console.log('  ' + b));
process.exit(bad.length ? 1 : 0);
