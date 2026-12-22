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
    if (new Set(whys.map((w) => w.split('= ').pop())).size !== whys.length) bad.push(where + ' two options give the same value');
  }
  if (it.type === 'spot' && !(it.bad >= 1 && it.bad <= it.lines.length)) bad.push(where + ' spot line ' + it.bad);
}
for (const id in R) for (let s = 1; s <= 400; s++) {
  const r = rng(s), L = R[id];
  [].concat(L.recognise(r), L.spot(r), L.doit(r), L.test(r)).forEach((it, i) => check(id, it, id + ' seed ' + s + ' item ' + i));
}
console.log(n + ' items checked, ' + bad.length + ' problems');
bad.slice(0, 20).forEach((b) => console.log('  ' + b));
process.exit(bad.length ? 1 : 0);
