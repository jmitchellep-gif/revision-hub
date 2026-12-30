#!/usr/bin/env node
/* Compare other LLMs' replies on the question-check batches with our answers, using the website's own marking.
   Usage: node tools/questions/outside-check/compare.js <folder of replies or reply files...> [--out file.md]
   Name each reply file starting with the checker's name, e.g. "chatgpt 4-energy-questions-03 pass 1.txt".
   Pass 1 lines: CODE | answer | high/medium/low | guessable: ...   Pass 2 lines: CODE | wrong/unclear/could be better | problem | fix */
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../../..'), CHECK = process.env.QCHECK || '/mnt/project-files/question-check';
const M = require(ROOT + '/mockups/lightkeeper/questions/mark.js');
const KEY = JSON.parse(fs.readFileSync(CHECK + '/answer-key.json', 'utf8'));
const ITEMS = {}; for (const f of fs.readdirSync(ROOT + '/data/questions').filter(f => f.endsWith('.json'))) {
  const d = JSON.parse(fs.readFileSync(ROOT + '/data/questions/' + f, 'utf8')); for (const it of (d.items || d)) ITEMS[it.id] = it; }
let args = process.argv.slice(2), out = CHECK + '/results/comparison.md'; const oi = args.indexOf('--out'); if (oi >= 0) { out = args[oi + 1]; args.splice(oi, 2); }
const files = args.flatMap(a => fs.statSync(a).isDirectory() ? fs.readdirSync(a).map(f => path.join(a, f)) : [a]).filter(f => /\.(txt|md)$/i.test(f));

const num = t => { t = String(t).replace(/[−–]/g, '-').replace(/(\d)[ \u00a0\u202f](?=\d{3}(?!\d))/g, '$1').replace(/\u00a0|,(?=\d{3})/g, '').replace(/×\s*10\^?\s*([-+]?\d+)|x\s*10\^\s*([-+]?\d+)/i, (m, a, b) => 'e' + (a || b)).replace(/×\s*10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/, (m, p) => 'e' + [...p].map(c => '-0123456789'['⁻⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)]).join(''));
  const m = t.match(/[-+]?\d*\.?\d+(?:e[-+]?\d+)?/i); return m ? parseFloat(m[0]) : NaN; };
const letters = t => (String(t).toUpperCase().match(/\b[A-J]\b/g) || []).sort().join(',');
const close = (a, b, tol) => !isNaN(a) && (tol != null ? Math.abs(a - b) <= tol + 1e-9 : Math.abs(a - b) <= Math.abs(b) * 0.005 + 1e-12);
function markPart(code, k, p, text, item) {
  text = String(text || '').trim();
  if (p.k === 'opts') return letters(text) === p.right.slice().sort().join(',');
  if (p.k === 'line') return num(text.replace(/line/i, '')) === p.right;
  if (p.k === 'order') return (String(text).toUpperCase().match(/\b[A-J]\b/g) || []).join(',') === p.right.join(',');
  if (p.k === 'num') { if (item && item.type === 'numeric') { const um = String(text).match(/[-+]?\d*\.?\d+(?:\s*[×x]\s*10\S*)?\s*(.*)$/), r = M.markNumeric(item, 0, { value: String(num(text)), unit: um ? um[1].trim() : '' }); if (r && r.ok) return true; if (item.either_sign && close(Math.abs(num(text)), Math.abs(p.right))) return true; return false; } return close(num(text), p.right, p.tol); }
  if (p.k === 'nuclide') { const t = text.match(/top\s*(-?\d+).*?bottom\s*(-?\d+)/i); return !!t && +t[1] === p.right.A && +t[2] === p.right.Z; }
  if (p.k === 'typed') return !!(item && M.markTyped(item, text).ok);
  if (p.k === 'match') { const want = p.right, got = {}; text.split(/;|\n/).forEach(x => { const m = x.split(/→|->/); if (m.length > 1) got[m[0].trim().toLowerCase()] = m[1].trim().toLowerCase(); });
    return Object.keys(want).every(c => (want[c] || 'not used').toLowerCase() === (got[c.toLowerCase()] || 'not used')); }
  return null; }
function ours(key) { return key.parts.map(p => p.k === 'line' ? 'line ' + p.right : p.k === 'opts' || p.k === 'order' ? p.right.join(', ') : p.k === 'nuclide' ? 'top ' + p.right.A + ', bottom ' + p.right.Z : p.k === 'num' && p.unit ? p.right + ' ' + p.unit : p.k === 'match' ? Object.entries(p.right).map(([a, b]) => a + ' → ' + (b || 'not used')).join('; ') : String(p.right)).join('; '); }

const ans = {}, faults = {}, guess = {}, seen = {}; const who = new Set();
for (const f of files) {
  const name = path.basename(f).split(/[\s_-]/)[0].toLowerCase(); who.add(name);
  for (let line of fs.readFileSync(f, 'utf8').split(/\r?\n/)) {
    line = line.replace(/^[`*\s-]+|[`*\s]+$/g, ''); const c = line.split('|').map(x => x.trim()); if (c.length < 3) continue;
    if (/^(wrong|unclear|could be better)$/i.test(c[1])) { for (const code of c[0].split(/\s*,\s*/).filter(x => KEY[x])) { (seen[code] = seen[code] || new Set()).add(name); (faults[code] = faults[code] || []).push({ who: name, sort: c[1].toLowerCase(), problem: c[2], fix: c[3] || '' }); } continue; }
    if (!KEY[c[0]]) continue; const code = c[0]; (seen[code] = seen[code] || new Set()).add(name);
    const key = KEY[code], item = key.id ? ITEMS[key.id] : null, given = c[1].split(';');
    const parts = key.parts.length === 1 ? [c[1]] : given;
    const res = key.parts.map((p, k) => markPart(code, k, p, parts[k], item));
    (ans[code] = ans[code] || []).push({ who: name, text: c[1], sure: (c[2] || '').toLowerCase(), ok: res.every(x => x !== false), unsure: res.some(x => x === null) });
    if (/^guessable:\s*yes/i.test(c[3] || '')) (guess[code] = guess[code] || []).push({ who: name, why: c[3].replace(/^guessable:\s*yes,?\s*(because)?\s*/i, '') });
  } }
const L = ['# Comparison of outside checks', '', 'Checkers: ' + [...who].join(', ') + '. Replies read: ' + files.length + '. Questions answered or reported: ' + Object.keys(seen).length + ' of ' + Object.keys(KEY).length + '.', ''];
const dis = Object.entries(ans).map(([code, a]) => [code, a.filter(x => !x.ok)]).filter(([, a]) => a.length).sort((x, y) => y[1].length - x[1].length || x[0].localeCompare(y[0]));
L.push('## 1. Answers that differ from ours (' + dis.length + ')', '', 'Most checkers first. Marked as the website marks.', '', '| Code | Checkers who differ | Our answer | Their answers |', '|---|---|---|---|');
for (const [code, a] of dis) L.push(`| ${code} | ${a.length} | ${ours(KEY[code]).replace(/\|/g, '/')} | ${a.map(x => x.who + ': ' + x.text.replace(/\|/g, '/') + ' (' + x.sure + ')').join('<br>')} |`);
const gs = Object.entries(guess).sort((x, y) => y[1].length - x[1].length);
L.push('', '## 2. Could be guessed (' + gs.length + ')', '', '| Code | Checkers | Why |', '|---|---|---|');
for (const [code, g] of gs) L.push(`| ${code} | ${g.length} | ${g.map(x => x.who + ': ' + x.why.replace(/\|/g, '/')).join('<br>')} |`);
const rank = { wrong: 0, unclear: 1, 'could be better': 2 };
const fs2 = Object.entries(faults).sort((x, y) => new Set(y[1].map(z => z.who)).size - new Set(x[1].map(z => z.who)).size || Math.min(...x[1].map(z => rank[z.sort])) - Math.min(...y[1].map(z => rank[z.sort])) || x[0].localeCompare(y[0]));
L.push('', '## 3. Faults reported (' + fs2.length + ' questions)', '', 'Questions two or more checkers reported come first, then "wrong" before "unclear" before "could be better".', '', '| Code | Checkers | Kind | Problem | Suggested fix |', '|---|---|---|---|---|');
for (const [code, f] of fs2) for (const x of f) L.push(`| ${code} | ${new Set(f.map(z => z.who)).size} | ${x.sort} | ${x.who}: ${x.problem.replace(/\|/g, '/')} | ${x.fix.replace(/\|/g, '/')} |`);
fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, L.join('\n') + '\n');
console.log(`${files.length} replies; ${dis.length} answers differ; ${gs.length} guessable; ${fs2.length} questions with faults -> ${out}`);
