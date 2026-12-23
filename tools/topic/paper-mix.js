/* For every paper in papers.js: its mix of marks by kind of question beside the topic's released questions, so a paper
   stays close to what the real papers ask (coordinator, 23 Dec). Run: node tools/topic/paper-mix.js */
const fs = require("fs"), path = require("path"), D = path.join(__dirname, "../../mockups/lightkeeper/topic");
global.window = {}; eval(fs.readFileSync(path.join(D, "papers.js"), "utf8"));
const kind = p => { const c = (p.cmd || "").toLowerCase(), t = p.type || "";
  if (/calculation/.test(t) || /^(calculate|show)/.test(c)) return "calculation or equation";
  if (/^complete/.test(c)) return "complete";
  if (/graph|data/.test(t)) return "graph or data";
  if (/^(describe|explain|discuss)/.test(c)) return "describe, explain, discuss";
  return "other short answer"; };
const mix = ps => { const m = {}; let T = 0; ps.forEach(p => { m[kind(p)] = (m[kind(p)] || 0) + p.marks; T += p.marks; }); return [T, m]; };
for (const d of window.COSMOS_PAPERS) {
  const w = {}; eval(fs.readFileSync(path.join(D, d.slug + "-exam.js"), "utf8").replace("window.COSMOS_EXAM", "w.E"));
  const all = w.E, ps = all.filter(p => d.qs.some(q => p.id.replace(/[a-z]+$/, "") === q) && !d.skip.includes(p.id));
  const [T, m] = mix(all), [t, n] = mix(ps);
  console.log(d.id + ": " + t + " marks" + (t < 30 ? "  UNDER 30: no grade" : ""));
  for (const k of new Set([...Object.keys(m), ...Object.keys(n)]))
    console.log("  " + k.padEnd(28) + String(Math.round(100 * (n[k] || 0) / t)).padStart(3) + "%   topic " + String(Math.round(100 * (m[k] || 0) / T)).padStart(3) + "%");
}
