// Checks every Learn card: shape, and no line telling students to recall an equation
// (John, 16 Dec: equations are never recalled; students have the equation sheet).
// Run: node tools/questions/check-learn.js
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..", "..");
const BANNED = [/write (it|them) down/i, /state (it|them|the (equation|formula))/i, /equation sheet/i, /equation booklet/i, /formula sheet/i, /memori[sz]e/i, /learn (this|the) (equation|formula)/i, /recall (the|this) (equation|formula)/i];
let fail = 0, n = 0;
function bad(m) { fail++; console.log("FAIL " + m); }
function check(file, cards) {
  for (const [p, c] of Object.entries(cards)) {
    n++;
    if (!/^P\d+\.\d+$/.test(p)) bad(file + " " + p + ": id is not a spec point");
    if (!Array.isArray(c.key) || c.key.length < 1 || c.key.length > 5) bad(file + " " + p + ": key needs 1-5 points");
    if (!c.ex || !c.ex.q || !Array.isArray(c.ex.steps) || !c.ex.steps.length) bad(file + " " + p + ": worked example missing");
    if (c.ex && Array.isArray(c.ex.steps)) for (const s of c.ex.steps) if ((s.match(/=/g) || []).length > 1) bad(file + " " + p + ": two = signs on one line (put the next step on a new line starting \" = \"): " + s);
    if (!c.wrong || !c.right) bad(file + " " + p + ": wrong/right missing");
    const text = JSON.stringify(c);
    for (const r of BANNED) if (r.test(text)) bad(file + " " + p + ": asks students to recall an equation (" + r + ")");
  }
}
const topics = path.join(ROOT, "tools/questions/topics");
for (const t of fs.readdirSync(topics)) for (const f of fs.readdirSync(path.join(topics, t))) if (/^learn_.*\.json$/.test(f)) check(t + "/" + f, JSON.parse(fs.readFileSync(path.join(topics, t, f), "utf8")));
const tp = path.join(ROOT, "mockups/lightkeeper/topic");
for (const f of fs.readdirSync(tp)) if (/-learn\.js$/.test(f)) { const w = {}; new Function("window", fs.readFileSync(path.join(tp, f), "utf8"))(w); check(f, w.COSMOS_LEARN || {}); }
console.log(n + " Learn cards checked, " + fail + " failed");
process.exit(fail ? 1 : 0);
