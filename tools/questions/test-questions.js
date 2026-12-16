// Tests every question: run  node tools/questions/test-questions.js
// Checks that each item's right answers mark right and its likely wrong answers mark wrong.
const path = require("path"), fs = require("fs");
const M = require(path.join(__dirname, "../../mockups/lightkeeper/questions/mark.js"));
const files = fs.readdirSync(path.join(__dirname, "../../data/questions")).filter(f => f.endsWith(".json"));
let pass = 0, fail = 0;
const bad = (id, msg) => { fail++; console.log("FAIL", id, msg); };
function evalExpr(expr, v) { // tiny safe evaluator for test expressions like "A0/2**(t/T)"
  if (!/^[\w\s+\-*/().]+$/.test(expr)) throw new Error("bad expr " + expr);
  const names = Object.keys(v).filter(k => typeof v[k] === "number" || /^\d/.test(String(v[k])));
  return Function(...names, "return (" + expr + ");")(...names.map(k => Number(v[k])));
}
for (const f of files) {
  const data = JSON.parse(fs.readFileSync(path.join(__dirname, "../../data/questions", f), "utf8"));
  for (const it of data.items) {
    const t = it.tests || {};
    if (it.type === "typed") {
      for (const r of t.right || []) M.markTyped(it, r).ok ? pass++ : bad(it.id, `"${r}" should be right`);
      for (const w of t.wrong || []) !M.markTyped(it, w).ok ? pass++ : bad(it.id, `"${w}" should be wrong`);
      for (const a of it.accept) M.markTyped(it, a).ok ? pass++ : bad(it.id, `accepted "${a}" not marked right`);
      for (const a of it.reject || []) !M.markTyped(it, a).ok ? pass++ : bad(it.id, `rejected "${a}" marked right`);
      // no accepted answer may sit within slip range of a rejected one
      for (const a of it.accept) for (const r of it.reject || []) {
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
        const off = it.tol && it.tol.abs_from_tmax ? a + 1.5 * v.tmax / it.tol.abs_from_tmax : a * 1.02; // graph items allow one small square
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
// engine checks
[["1600", 1600], ["1,600", 1600], ["1.6 × 10^3", 1600], ["1.6x10³", 1600], ["1.6e3", 1600], ["0.45", 0.45], ["abc", NaN]]
  .forEach(([s, n]) => (Object.is(M.parseNumber(s), n) || M.parseNumber(s) === n) ? pass++ : bad("parseNumber", s));
M.shouldStop([false, false]) && !M.shouldStop([true, false]) && !M.shouldStop([false, false, true]) ? pass++ : bad("shouldStop", "");
console.log(`${pass} checks passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
