// Tests every question: run  node tools/questions/test-questions.js
// Checks that each item's right answers mark right and its likely wrong answers mark wrong.
const path = require("path"), fs = require("fs");
global.LK_JOINED = { S54: "S52" };   // as in stars.js
const M = require(path.join(__dirname, "../../mockups/lightkeeper/questions/mark.js"));
// node test-questions.js            tests every pool in data/questions
// node test-questions.js FILE.json  tests just that file (e.g. a part-built pool from build_topic.py --only)
const QDIR = path.join(__dirname, "../../data/questions");
const files = process.argv[2] ? [path.resolve(process.argv[2])] : fs.readdirSync(QDIR).filter(f => f.endsWith(".json")).map(f => path.join(QDIR, f));
let pass = 0, fail = 0;
const bad = (id, msg) => { fail++; console.log("FAIL", id, msg); };
function evalExpr(expr, v) { // tiny safe evaluator for test expressions like "A0/2**(t/T)"
  if (!/^[\w\s+\-*/().]+$/.test(expr)) throw new Error("bad expr " + expr);
  const names = Object.keys(v).filter(k => typeof v[k] === "number" || /^\d/.test(String(v[k])));
  return Function(...names, "return (" + expr + ");")(...names.map(k => Number(v[k])));
}
for (const f of files) {
  const data = JSON.parse(fs.readFileSync(f, "utf8"));
  for (const it of data.items) {
    const t = it.tests || {};
    if (it.type === "typed") {
      for (const r of t.right || []) M.markTyped(it, r).ok ? pass++ : bad(it.id, `"${r}" should be right`);
      for (const w of t.wrong || []) !M.markTyped(it, w).ok ? pass++ : bad(it.id, `"${w}" should be wrong`);
      for (const a of it.accept) M.markTyped(it, a).ok ? pass++ : bad(it.id, `accepted "${a}" not marked right`);
      // model = the answer shown to students: it must mark right and start like a sentence or a word in the stem's style
      if (it.model != null) (M.markTyped(it, it.model).ok && it.model.trim() === it.model && it.model) ? pass++ : bad(it.id, `model "${it.model}" not marked right`);
      for (const a of it.reject || []) !M.markTyped(it, a).ok ? pass++ : bad(it.id, `rejected "${a}" marked right`);
      // sound-alike prompt: never offered for a rejected or confusable word
      for (const w of (it.reject || []).concat(M.CONFUSABLE)) {
        if (it.accept.map(M.normText).includes(M.normText(w))) continue;
        const r = M.markTyped(it, w);
        !r.ok && !r.suggest ? pass++ : bad(it.id, `"${w}" is marked right or prompted "Did you mean"`);
      }
      for (const [w, want] of Object.entries(t.suggest || {})) {
        const r = M.markTyped(it, w);
        r.suggest === want ? pass++ : bad(it.id, `"${w}" should prompt "Did you mean ${want}?" (got ${JSON.stringify(r)})`);
      }
      // a real physics word one letter from an answer ("neutrinos" for "neutrons") is never marked right as a slip
      for (const w of M.NOT_A_SLIP) {
        const nw = M.normText(w), sq = x => M.normText(x).replace(/ /g, "");
        if (it.accept.some(a => sq(a) === nw.replace(/ /g, ""))) continue;   // it is this item's own answer ("un stretched" = "unstretched")
        if ((it.accept_if || []).some(set => set.length === 1 && M.normText(set[0]) === nw)) continue;
        !M.markTyped(it, w).ok ? pass++ : bad(it.id, `"${w}" (a different physics word) marked right`);
      }
      // no accepted answer may sit within slip range of a rejected one
      for (const a of it.accept) for (const r of (it.reject || []).filter(r => !M.NOT_A_SLIP.includes(M.normText(r)))) {   // known real words are never slips
        const fake = { accept: [a], reject: [] };
        if (M.markTyped(fake, r).ok) bad(it.id, `reject "${r}" is within a slip of accept "${a}"`);
      }
    } else if (it.type === "numeric") {
      it.variants.forEach((v, vi) => {
        const unitList = it.unit && it.unit.ask ? (it.unit.accept || it.unit.accept_map[v[it.unit.accept_from]]) : null;
        const u = unitList ? unitList[0] : undefined;
        const ok = s => M.markNumeric(it, vi, { value: s, unit: u }).ok;
        const a = v.answer;
        [String(a), Number(a).toPrecision(3), Number(a).toPrecision(4)].forEach(s => ok(s) ? pass++ : bad(it.id + "#" + vi, `answer ${s} not right`));
        if (a >= 1000) ok(Number(a).toLocaleString("en-GB")) ? pass++ : bad(it.id, "comma number");
        const absTol = it.tol && it.tol.abs != null ? it.tol.abs : null;
        const off = it.tol && it.tol.abs_from_tmax ? a + 1.5 * v.tmax / it.tol.abs_from_tmax : absTol != null ? a + 1.5 * absTol : a * 1.02; // graph items allow one small square
        if (absTol != null) ok(String(+(a + 0.9 * absTol).toPrecision(6))) ? pass++ : bad(it.id, "within the stated reading tolerance not right");
        !ok(String(+off.toPrecision(6))) ? pass++ : bad(it.id + "#" + vi, `${off} (just outside tolerance) marked right`);
        if (it.tol && it.tol.abs_from_tmax) ok(String(a + 0.9 * v.tmax / it.tol.abs_from_tmax)) ? pass++ : bad(it.id, "within one small square not right");
        !ok("") ? pass++ : bad(it.id, "blank marked right");
        if (unitList) {
          !M.markNumeric(it, vi, { value: String(a), unit: "" }).ok ? pass++ : bad(it.id, "missing unit marked right");
          !M.markNumeric(it, vi, { value: String(a), unit: "Bq" }).ok ? pass++ : bad(it.id, "wrong unit marked right");
        }
        for (const ex of t.wrong_from || []) {
          const w = evalExpr(ex, v);
          if (Math.abs(w - a) < 1e-9) continue; // this variant happens to coincide; fine
          !ok(String(+w.toPrecision(6))) ? pass++ : bad(it.id + "#" + vi, `common error ${ex} = ${w} marked right`);
        }
        // every {placeholder} filled
        const txt = JSON.stringify([it.stem, it.graph, it.unit && it.unit.show]);
        if (/\{\w+\}/.test(M.fill(txt, v))) bad(it.id, "unfilled placeholder");
      });
    } else {
      // choice items: the keyed answer is right, every other single answer is wrong
      if (it.type === "mcq") it.options.forEach((o, i) => (M.markItem(it, 0, i).ok === o.ok) ? pass++ : bad(it.id, "option " + i));
      if (it.type === "multi") {
        const key = it.options.map((o, i) => o.ok ? i : -1).filter(i => i >= 0);
        M.markItem(it, 0, key).ok ? pass++ : bad(it.id, "key");
        M.markItem(it, 0, key.slice(0, 1)).ok ? bad(it.id, "one of two marked right") : pass++;
        M.markItem(it, 0, it.options.map((_, i) => i)).ok ? bad(it.id, "all ticked marked right") : pass++;
      }
      if (it.type === "twotier") {
        const k1 = it.tier1.options.findIndex(o => o.ok), k2 = it.tier2.options.findIndex(o => o.ok);
        M.markItem(it, 0, [k1, k2]).ok ? pass++ : bad(it.id, "key");
        M.markItem(it, 0, [k1, (k2 + 1) % it.tier2.options.length]).ok ? bad(it.id, "tier 2 wrong marked right") : pass++;
      }
      if (it.type === "columns") {
        const key = it.columns.map(c => c.options.findIndex(o => o.ok));
        M.markItem(it, 0, key).ok ? pass++ : bad(it.id, "key");
        it.columns.forEach((c, k) => { const r = key.slice(); r[k] = (r[k] + 1) % c.options.length; M.markItem(it, 0, r).ok ? bad(it.id, "one column wrong marked right") : pass++; });
      }
      if (it.type === "nuclide") it.variants.forEach((v, vi) => {
        M.markItem(it, vi, { A: String(v.answer.A), Z: String(v.answer.Z) }).ok ? pass++ : bad(it.id, "key " + vi);
        (v.common || []).forEach(c => { const r = M.markItem(it, vi, { A: String(c.A), Z: String(c.Z) }); !r.ok && r.why.includes(c.why) ? pass++ : bad(it.id, "common error not explained " + JSON.stringify(c)); });
        if (!it.errors) return;
        const sw = M.markItem(it, vi, { A: String(v.answer.Z), Z: String(v.answer.A) });
        !sw.ok && sw.why.length ? pass++ : bad(it.id, "swap not caught " + vi);
        if (v.N == null) return;   // decay items explain a swap only; neutron counts belong to "protons and neutrons" items
        const nn = M.markItem(it, vi, { A: String(v.N), Z: String(v.answer.Z) });
        !nn.ok && nn.why.length ? pass++ : bad(it.id, "neutrons on top not caught " + vi);
        !M.markItem(it, vi, { A: "", Z: "" }).ok ? pass++ : bad(it.id, "blank");
      });
      if (it.type === "spot") {
        const k = it.fix.options.findIndex(o => o.ok);
        M.markItem(it, 0, { line: it.wrong, fix: k }).ok ? pass++ : bad(it.id, "key");
        M.markItem(it, 0, { line: (it.wrong + 1) % it.lines.length, fix: k }).ok ? bad(it.id, "wrong line marked right") : pass++;
      }
      if (it.variants) it.variants.forEach(v => {
        const txt = JSON.stringify([it.stem, it.options]);
        if (/\{\w+\}/.test(M.fill(txt, v))) bad(it.id, "unfilled placeholder");
        if (it.options) { const ts = it.options.map(o => M.fill(o.t, v)); if (new Set(ts).size !== ts.length) bad(it.id, "duplicate options in a variant"); }
      });
    }
  }
}
// ---------- clue checks: can a student find the answer from the pattern of the options? ----------
const STOP = new Set("a an the of to in is it its and or but for on at by with as are be that this than then so has have each one all no not".split(" "));
const words = t => String(t).toLowerCase().replace(/\[\[([^|\]]+)\|([^|\]]+)\|([^|\]]+)\]\]/g, " $1 $2 $3 ").replace(/[^a-z0-9.\/+−-]+/g, " ").split(" ").filter(w => w && !STOP.has(w));
function clueCheck(id, opts, v, grid) {
  const texts = opts.map(o => M.fill(o.t, v)), ok = opts.map(o => o.ok), n = texts.length, W = texts.map(t => new Set(words(t)));
  if (n < 3) return;
  const right = ok.map((b, i) => b ? i : -1).filter(i => i >= 0);
  // In a matching grid (every column offers the same options) each option is right somewhere, so length and shared words give nothing away.
  if (grid) return;
  // 1. longest option is the answer
  const len = texts.map(t => t.replace(/\[\[[^\]]*\]\]/g, "XXX").length), sorted = len.slice().sort((a, b) => b - a);   // a stacked symbol is about the same width whatever its numbers
  right.forEach(i => { if (len[i] === sorted[0] && len[i] > sorted[1] * 1.15 && ok.filter(Boolean).length === 1) bad(id, `clue: answer is clearly the longest option ("${texts[i]}")`); });
  // 2. answer shares the most words with the other options (the "middle" option)
  const shared = W.map((w, i) => W.reduce((s, x, j) => j === i ? s : s + [...w].filter(t => x.has(t)).length, 0));
  const top = Math.max(...shared);
  if (shared.filter(x => x === top).length === 1 && right.includes(shared.indexOf(top)) && top > 0) bad(id, `clue: answer shares the most words with the others ("${texts[shared.indexOf(top)]}")`);
  // 3. answer has a near-twin and no other option does
  const twin = W.map((w, i) => W.some((x, j) => j !== i && [...w].filter(t => x.has(t)).length / new Set([...w, ...x]).size >= 0.6));
  const twins = twin.map((b, i) => b ? i : -1).filter(i => i >= 0);
  if (twins.length === 2 && right.length === 1 && twins.includes(right[0])) bad(id, `clue: answer and one other option are near-twins, so it is a 50-50 ("${texts[twins[0]]}" / "${texts[twins[1]]}")`);
  // 4. for choose-two: the right pair is the only pair with something in common (same symbol or same number)
  if (right.length === 2) {
    const common = (a, b) => [...W[a]].filter(t => W[b].has(t)).length;
    const pairs = []; for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) if (common(a, b) > 0) pairs.push([a, b]);
    if (pairs.length === 1 && pairs[0][0] === right[0] && pairs[0][1] === right[1]) bad(id, "clue: the right pair is the only pair with anything in common");
    const sym = texts.map(t => (t.match(/\|(\w+)\]\]/) || [])[1]);
    if (sym[right[0]] && sym[right[0]] === sym[right[1]] && sym.filter(x => x === sym[right[0]]).length === 2) bad(id, "clue: the right pair share an element symbol");
  }
}
for (const f of files) {
  const data = JSON.parse(fs.readFileSync(f, "utf8"));
  for (const it of data.items) {
    const vs = it.variants && !["numeric", "nuclide"].includes(it.type) ? it.variants : [{}];
    vs.forEach((v, vi) => {
      const sets = [];
      if (it.options) sets.push(it.options);
      if (it.columns) it.columns.forEach(c => sets.push(c.options));
      if (it.tier1) sets.push(it.tier1.options, it.tier2.options);
      if (it.fix) sets.push(it.fix.options);
      const before = fail;
      const key = o => o.map(x => x.t).sort().join("|");
      const grid = it.columns && it.columns.length > 1 && it.columns.every(c => key(c.options) === key(it.columns[0].options));
      sets.forEach(o => clueCheck(it.id + (vs.length > 1 ? "#" + vi : ""), o, v, grid && it.columns.some(c => c.options === o)));
      if (fail === before) pass++;
    });
  }
}
// Star check builder: right length, one family each, every spec point covered
for (const f of files) {
  const data = JSON.parse(fs.readFileSync(f, "utf8"));
  for (const star of Object.keys(data.stars)) {
    const specs = data.stars[star].spec;
    if (!data.items.some(i => i.star === star)) continue;
    for (let r = 0; r < 200; r++) {
      const want = r % 2 ? 5 : 10;
      const c = M.buildCheck(data.items, star, specs, { length: want });
      const fam = c.map(q => q.item.id.replace(/[abc]$/, ""));
      const okLen = c.length === want;
      const okFam = new Set(fam).size === fam.length;
      const okSpec = specs.every(s => c.some(q => q.item.spec === s));
      const okWith = c.every(q => (q.item.not_with || []).every(n => !fam.includes(n)));   // no item beside one whose answer it shows
      okLen && okFam && okSpec && okWith ? pass++ : bad("buildCheck " + star, `len ${c.length} fam ${okFam} spec ${okSpec} not_with ${okWith}`);
    }
  }
}
// engine checks
[["–1", -1], ["- 1", -1], ["1600", 1600], ["1,600", 1600], ["1.6 × 10^3", 1600], ["1.6x10³", 1600], ["1.6e3", 1600], ["0.45", 0.45], ["abc", NaN]]
  .forEach(([s, n]) => (Object.is(M.parseNumber(s), n) || M.parseNumber(s) === n) ? pass++ : bad("parseNumber", s));
// stop only once a pass is impossible (John): 10 questions at 40% needs 4 right
!M.shouldStop([false, false], 10, 40) && !M.shouldStop([false, false, false, false, false, false], 10, 40) && M.shouldStop([false, false, false, false, false, false, false], 10, 40)
  && M.shouldStop([false, false], 5, 80) && !M.shouldStop([false], 5, 80) && !M.shouldStop([true, true, true, true, true], 5, 80) ? pass++ : bad("shouldStop", "");
// counts are exact (ChatGPT review, 22 Dec): 234 never passes for 235 nucleons; measured values keep 0.5%
(function(){ const c = {type: "numeric", unit: {show: "neutrons"}, variants: [{answer: 235}]}, m = {type: "numeric", unit: {show: "N"}, variants: [{answer: 235}]};
  const ok = (it, x) => M.markNumeric(it, 0, {value: String(x)}).ok;
  ok(c, 235) && !ok(c, 234) && !ok(c, 235.4) && ok(m, 234) ? pass++ : bad("exact counts", ""); })();
// unit capitals: mW is never MW, but "hz" and "j" still count
(function(){ const it = {kind: "numeric", unit: {ask: true, accept: ["mW", "Hz", "J", "kg"]}, variants: [{answer: 5}]};
  const ok = u => M.markNumeric(it, 0, {value: "5", unit: u}).ok;
  ok("mW") && !ok("MW") && !ok("Mw") && ok("hz") && ok("j") && ok("Kg") && ok("KG") ? pass++ : bad("unit capitals", ""); })();
// calculation order (John, 22 Dec): formula, substitute, rearrange, answer; never a rearranged symbolic formula
(function(){ const r = require("child_process").spawnSync("python3", [require("path").join(__dirname, "check-calc-order.py")], {encoding: "utf8"});
  r.status === 0 ? pass++ : bad("calculation order", (r.stdout || r.stderr).split("\n").slice(0, 5).join("; ")); })();
// saved answers (docs/hub.md "Answers"): the option or number only, in data-file numbering; nothing for skips or words
(function(){ const S = (type, r) => M.savedAnswer({type}, r);
  const want = [["mcq", 2, "2"], ["multi", [3, 0], "0,3"], ["twotier", [1, null], "1,-"], ["columns", [0, 2, 1], "0,2,1"], ["order", [2, 0, 1], "2,0,1"],
    ["spot", {line: 2, fix: 1}, "L2 F1"], ["spot", {line: 2}, "L2"], ["spot", {line: null, fix: 1}, null], ["numeric", {value: "0.25", unit: "m/s"}, "0.25 m/s"],
    ["numeric", {value: "about five"}, null], ["nuclide", {A: "4", Z: "2"}, "4/2"], ["typed", "half-life 5", null], ["mcq", null, null], ["multi", [], null]];
  const off = want.filter(([t, r, w]) => S(t, r) !== w);
  off.length ? bad("saved answers", off.map(x => x[0] + " " + JSON.stringify(x[1])).join("; ")) : pass++; })();
// put in order: right only when every place is right; other orders physics allows can be listed in accept
(function(){ const it = {type: "order", statements: [{t: "a"}, {t: "b"}, {t: "c"}]}, it2 = Object.assign({}, it, {accept: [[0, 1, 2], [1, 0, 2]]});
  const ok = (x, r) => M.markItem(x, 0, r).ok;
  ok(it, [0, 1, 2]) && !ok(it, [1, 0, 2]) && !ok(it, [0, 1]) && ok(it2, [1, 0, 2]) && !ok(it2, [2, 1, 0]) && M.markItem(it, 0, [0, 2, 1]).places.join() === "true,false,false" ? pass++ : bad("order marking", ""); })();
// missed questions come back (after MISS_WAIT_DAYS) with changed numbers, or as a sister on the same point; the improving page's set
(function(){ let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, fam = id => id.replace(/[abc]$/, "");
  const day = 864e5, now = 100 * day;
  for (const f of files) { const pool = JSON.parse(fs.readFileSync(f, "utf8")).items; if (!pool) continue;
    const checks = pool.filter(i => i.use.indexOf("check") >= 0);
    for (const it of checks) {
      const vn = (it.variants || []).length, rows = [{t: now - 3 * day, asked: [[it.id + (vn > 1 ? "#0" : ""), 0]]}];
      const due = M.missedDue(rows, it.star, now), soon = M.missedDue(rows, it.star, now - 2 * day);
      if (due.length !== 1 || soon.length) { bad(it.id, "missed question not due after the wait"); continue; }
      if (M.missedDue(rows.concat([{t: now - day, asked: [[it.id, 1]]}]), it.star, now).length) bad(it.id, "a later right answer still brings it back");
      const b = M.comeback(pool, due[0], {[it.id]: true}, rnd);
      if (vn > 1) { if (!b || b.item !== it || M.variantOf(it, b.variant) === it.variants[0]) bad(it.id, "comes back with the same numbers"); continue; }
      if (!b) continue;   // no sister on this point: it simply doesn't come back
      if (b.item.spec !== it.spec || fam(b.item.id) === fam(it.id) || (b.item.not_with || []).indexOf(fam(it.id)) >= 0 || (it.not_with || []).indexOf(fam(b.item.id)) >= 0) bad(it.id, "sister " + b.item.id + " not a fair stand-in");
      const chk = M.buildCheck(pool, it.star, [...new Set(checks.filter(i => i.star === it.star).map(i => i.spec))], {length: 5, back: [b], random: rnd});
      if (!chk.some(q => q.item === b.item) || new Set(chk.map(q => fam(q.item.id))).size !== chk.length) bad(it.id, "comeback missing from the check, or a family twice");
      const im = M.improveSet(pool, it.star, it.spec, {}, due, rnd), all = im.practice.concat(im.back);
      if (im.back.length !== 1 || new Set(all.map(q => fam(q.item.id))).size !== all.length || all.some(q => q.item.spec !== it.spec)) bad(it.id, "improving set");
      else pass++;
    }
  } })();
// the question mix (target grade): every spec point still covered, no family twice, never short, and the mix moves the levels the right way
(function(){ let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, fam = id => id.replace(/[abc]$/, ""), lv = i => i.level || 2;
  for (const f of files) { const pool = JSON.parse(fs.readFileSync(f, "utf8")).items; if (!pool) continue;
    for (const star of [...new Set(pool.map(i => i.star))]) {
      const specs = [...new Set(pool.filter(i => i.star === star && i.use.indexOf("check") >= 0).map(i => i.spec))];
      const lev = (mix) => { const g = [0, 0, 0]; let ok = true;
        for (let t = 0; t < 20; t++) { const c = M.buildCheck(pool, star, specs, {length: 10, mix: mix, random: rnd});
          if (c.length !== 10 || new Set(c.map(q => fam(q.item.id))).size !== 10 || specs.some(s => !c.some(q => q.item.spec === s))) ok = false;
          c.forEach(q => g[lv(q.item) - 1]++); }
        return {g, ok}; };
      const e = lev([5, 4, 1]), h = lev([1, 5, 4]);
      if (!e.ok || !h.ok) bad(star, "check with a mix is short, repeats a family or misses a spec point");
      else if (e.g[0] < h.g[0] || h.g[2] < e.g[2]) bad(star, "mix doesn't move the levels");
      else pass++;
    }
  } })();
console.log(`${pass} checks passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
