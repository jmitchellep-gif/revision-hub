// Self-check for core-skill rungs: node tools/skills/test-skills.js
// Generates many lessons and tests, and checks every item has a sound key.
const fs = require('fs'), path = require('path'), vm = require('vm');
const dir = path.join(__dirname, '../../mockups/lightkeeper/skills');
const ctx = { window: {}, console, Math };
vm.createContext(ctx);
for (const f of ['graph-draw.js', 'rung-8-3.js']) vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), ctx);
const R = ctx.window.COSMOS_RUNG;
let n = 0, bad = [];
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
function check(id, it, where) {
  n++;
  if (!it.stem || !it.type) bad.push(where + ' no stem/type');
  if (it.type === 'num' && !(typeof it.answer === 'number' && isFinite(it.answer))) bad.push(where + ' answer ' + it.answer);
  if (it.type === 'num' && Math.abs(it.answer * 1e6 - Math.round(it.answer * 1e6)) > 1e-3) bad.push(where + ' float noise ' + it.answer);
  if (it.type === 'choice') {
    const ks = it.opts.map((o) => o.k), whys = it.opts.map((o) => o.why);
    if (ks.indexOf(it.answer) < 0) bad.push(where + ' answer not an option');
    if (new Set(whys).size !== whys.length) bad.push(where + ' two options are the same');
    if (new Set(it.opts.map((o) => o.fig)).size !== it.opts.length) bad.push(where + ' two options give the same value');
    if (it.rank != null) ranks[it.rank]++;
  }
  if (it.type === 'spot') {
    if (!(it.bad >= 1 && it.bad <= it.lines.length)) bad.push(where + ' spot line ' + it.bad);
    spotLines[it.bad] = (spotLines[it.bad] || 0) + 1;
    if (Math.abs(it.got - it.right) <= Math.abs(it.right) * 0.005) bad.push(where + ' the slip gives the right answer');
    // every sum written on the page is true (to the 3 s.f. shown), so the only error is the one planted
    it.lines.forEach((l) => {
      const t = l[1].replace(/ [^ ]+$/, '').replace(/−/g, '-');
      let m = /^(?:([\d.]+) \+ )?(\d+) × ([\d.]+) = ([\d.]+)$/.exec(t);
      if (m) { const v = +(m[1] || 0) + +m[2] * +m[3]; if (Math.abs(v - +m[4]) > 1e-9 * Math.max(1, v)) bad.push(where + ' false sum ' + l[1]); }
      m = /^([\d.]+) ÷ ([\d.]+) = ([\d.]+)$/.exec(t);
      if (m && Math.abs(+m[1] / +m[2] - +m[3]) > Math.abs(+m[3]) * 0.005) bad.push(where + ' false division ' + l[1]);
    });
  }
}
const ranks = [0, 0, 0], spotLines = {};
for (const id in R) for (let s = 1; s <= 400; s++) {
  const r = rng(s), L = R[id];
  const rec = L.recognise(r), tst = L.test(r);
  if (new Set(rec.map((it) => it.steps[2][1].split(' = ').pop().split(' ')[0])).size < rec.length) bad.push(id + ' seed ' + s + ' Recognise repeats an answer');
  if (new Set(tst.map((it) => it.stem + it.answer)).size < tst.length) bad.push(id + ' seed ' + s + ' Test repeats a question');
  [].concat(rec, L.spot(r), L.doit(r), tst).forEach((it, i) => check(id, it, id + ' seed ' + s + ' item ' + i));
}
if ([1, 2, 3, 4].some((k) => !spotLines[k])) bad.push('Spot the error: the first error is never in some line ' + JSON.stringify(spotLines));
const rt = ranks[0] + ranks[1] + ranks[2];
if (rt && ranks.some((c) => c / rt < 0.25)) bad.push('Recognise: the right answer is not spread over smallest/middle/largest ' + ranks.join('/'));
console.log(n + ' items checked, ' + bad.length + ' problems (Recognise right answer smallest/middle/largest: ' + ranks.join('/') + ')');
bad.slice(0, 20).forEach((b) => console.log('  ' + b));
process.exit(bad.length ? 1 : 0);
