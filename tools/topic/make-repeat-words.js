/* Words that keep earning marks: questions that come up again and again in the released papers, with the points the mark schemes credit each time.
   Reads data/exam/repeat-words.json (chosen by hand) and writes mockups/lightkeeper/topic/repeat-words.js, which the exam pages load.
   Nobody types a count: each one is counted here from the words quoted. It stops, and writes nothing, if
     - a question isn't in data/exam/bank (released papers only) or isn't on the exam pages,
     - the quoted words aren't in a line of that question's mark scheme that earns a mark,
     - two quotes from one question partly overlap in the same line (the page underlines each one), or a quote carries raw markup ($ { }),
     - a set has fewer than 3 questions.
   Run: node tools/topic/make-repeat-words.js [--list]     --list prints every quote beside its mark scheme line, for checking by eye. */
'use strict';
const fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '../..');
const read = f => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const TOPIC = path.join(ROOT, 'mockups/lightkeeper/topic'), BANK = path.join(ROOT, 'data/exam/bank');

const banked = new Set(fs.readdirSync(BANK).filter(f => f.endsWith('.json')).flatMap(f => read('data/exam/bank/' + f).parts.map(p => p.id)));
const shown = {};                                                    // the questions as the exam pages show them
for (const f of fs.readdirSync(TOPIC).filter(f => f.endsWith('-exam.js'))) {
  const window = {}; new Function('window', fs.readFileSync(path.join(TOPIC, f), 'utf8'))(window);
  (function walk(v) { if (!v || typeof v !== 'object') return; if (v.id && Array.isArray(v.ms)) shown[v.id] = v; Object.values(v).forEach(walk); })(window);
}

const problems = [], list = [], out = [], keys = new Set(), earns = l => /\(\d\)/.test(l);
for (const s of read('data/exam/repeat-words.json')) {
  const bad = m => problems.push(s.key + ': ' + m), ids = Object.keys(s.parts), parts = {}, n = s.rows.map(() => 0);
  if (keys.has(s.key)) bad('the key is used twice'); keys.add(s.key);
  if (ids.length < 3) bad('fewer than 3 questions');
  for (const id of ids) {
    if (!banked.has(id)) { bad(id + ' is not in data/exam/bank'); continue; }
    const p = shown[id]; if (!p) { bad(id + ' is not on the exam pages'); continue; }
    if (s.parts[id].length !== s.rows.length) bad(id + ' has the wrong number of points');
    parts[id] = [];
    s.parts[id].forEach((w, r) => {
      if (!w) return;
      const asked = s.rows[r].asked; if (asked && !asked.includes(id)) bad(id + ' credits "' + s.rows[r].t + '" but is not listed as asking it');
      const at = /^\d+:/.test(w) ? +w.split(':')[0] : null; if (at !== null) w = w.slice(w.indexOf(':') + 1);
      let hits = p.ms.map((l, i) => i).filter(i => p.ms[i].includes(w) && (at === null || at === i) && earns(p.ms[i]));
      if (!hits.length && (p.accepted || []).some(l => l.includes(w))) hits = [-1];      // credited in the scheme's "accept" list, not in a line
      if (!hits.length) { bad(id + ' has no marking line with "' + w + '"\n      ' + p.ms.join('\n      ')); return; }
      n[r]++; parts[id].push([hits[0], r, w]);
      list.push([s.key, r, id, s.rows[r].t, w, hits[0] < 0 ? 'ACCEPTED ' + p.accepted.join('; ') : p.ms[hits[0]], hits.length > 1 ? 'also in line ' + hits.slice(1) : '']);
    });
  }
  const rows = s.rows.map((r, i) => {
    (r.asked || []).forEach(id => { if (!s.parts[id]) bad(id + ' is listed as asking a point but is not in the set'); });
    if (!n[i]) bad('"' + r.t + '" is never credited');
    return { t: r.t, n: n[i], of: (r.asked || ids).length };
  });
  out.push({ key: s.key, star: s.star, q: s.q, most: Math.max(...rows.map(r => r.n)), rows, parts, slips: s.slips });
}
const quotes = {};                                                   // question|line -> [start, end, words]
for (const s of out) for (const id in s.parts) for (const [i, , w] of s.parts[id]) {
  if (/[${}]/.test(w)) problems.push(s.key + ': ' + id + ' quotes raw markup "' + w + '"');
  if (i < 0) continue;
  const at = shown[id].ms[i].indexOf(w), q = quotes[id + '|' + i] = quotes[id + '|' + i] || [];
  for (const [a, b, v] of q) if (v !== w && at < b && a < at + w.length) problems.push(s.key + ': ' + id + ' line ' + i + ' has overlapping quotes "' + v + '" and "' + w + '"');
  q.push([at, at + w.length, w]);
}
if (problems.length) { console.error(problems.length + ' problems, nothing written:\n' + problems.join('\n')); process.exit(1); }
if (process.argv.includes('--list')) list.forEach(l => console.log(l.join(' | ')));
fs.writeFileSync(path.join(TOPIC, 'repeat-words.js'), '/* Made by tools/topic/make-repeat-words.js from data/exam/repeat-words.json. Don\'t edit by hand.\n' +
  '   rows: t = the point (** round its key words), n = questions that credit it, of = questions that asked for it.\n' +
  '   parts: question id -> [line in its mark scheme (-1 = its "accept" list), row, the exact words in that line]. A question can be in two sets. star is null for skills used in every topic. */\n' +
  'window.COSMOS_REPEATS = [\n' + out.map(s => JSON.stringify(s)).join(',\n') + '\n];\n');
console.log(out.length + ' sets, ' + new Set(out.flatMap(s => Object.keys(s.parts))).size + ' questions, ' + list.length + ' quotes checked against the mark schemes');
