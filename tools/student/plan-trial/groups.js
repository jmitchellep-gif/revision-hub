/* Sorts the key ideas into three groups for students with a target of 5 or below, from the RELEASED papers only:
   1 = know very well, 2 = worth a go, 3 = leave until last. Proposed 26 Dec 2026, waiting for John: docs/plans/lower-target-ideas.md.
   Run from the repo root: node tools/student/plan-trial/groups.js */
const fs = require('fs'), vm = require('vm'), path = require('path'), ROOT = path.join(__dirname, '../../..'), TOPIC = ROOT + '/mockups/lightkeeper/topic/';
const page = f => { const b = { window: {}, location: { search: "" } }; b.window.window = b.window; vm.runInNewContext(fs.readFileSync(f, 'utf8'), b); return b.window; };
const parts = [].concat(...fs.readdirSync(TOPIC).filter(f => /-exam\.js$/.test(f)).map(f => page(TOPIC + f).COSMOS_EXAM || [])), stars = page(ROOT + '/mockups/lightkeeper/stars.js').LK_STARS;
/* Marks a student at grades 3 to 5 can reach: examiners said at least half got full marks. Where they gave no figure, the kind of question decides. */
const easyType = x => /^(recall|multiple|graph)/.test(x.type) || x.type === 'calculation' && x.marks <= 3 || /^sketch/.test(x.type) && x.marks <= 1;
const easy = x => { const b = (x.er || {}).band || ''; return /over 75|50 to 75/.test(b) || !/under 25|25 to 50|partial/.test(b) && easyType(x); };
/* Placed by judgement, not by the counts: ideas others are built on, and rare ideas needed for a commoner one. */
const FOUNDATION = ['S2', 'S8', 'S22', 'S51'], NEEDED = ['S3', 'S6', 'S42'];
const marks = l => l.reduce((n, x) => n + x.marks, 0), names = one => [...new Set(parts.filter(x => (x.pp === '1P') === one).map(x => x.paper))], P1 = names(true), P2 = names(false);
function ideas(route) {
  const da = route === '4SD0';
  return stars.map(s => {
    const l = parts.filter(x => x.star === s.id), a = l.filter(x => x.pp === '1P'), b = l.filter(x => x.pp !== '1P'), has = new Set(l.map(x => x.paper));
    const per = f => marks(a.filter(f)) / P1.length + (da ? 0 : marks(b.filter(f)) / P2.length);
    /* seen = % of sittings with a question on it (Double Award: Paper 1P only) */
    const o = { id: s.id, t: s.t, n: s.n, only2P: !a.length, seen: 100 * P1.filter(p => has.has(p) || !da && has.has(p.replace('Paper 1', 'Paper 2'))).length / P1.length, marks: per(() => true), easy: per(easy) };
    const first = (da ? FOUNDATION.concat('S13') : FOUNDATION).includes(s.id) || o.seen >= (da ? 45 : 50) && o.easy >= (da ? 1.095 : 1.45);
    o.group = first ? 1 : o.seen < 45 && o.easy <= .53 && !NEEDED.includes(s.id) ? 3 : 2; return o;
  }).filter(o => !da || !o.only2P);
}
module.exports = { ideas };
if (require.main === module) for (const r of ['4PH1', '4SD0']) {
  const all = ideas(r), T = all.reduce((n, o) => n + o.marks, 0), E = all.reduce((n, o) => n + o.easy, 0);
  [1, 2, 3].forEach(g => { const l = all.filter(o => o.group === g); console.log('\n' + r, ['', 'KNOW VERY WELL', 'WORTH A GO', 'LEAVE UNTIL LAST'][g], l.length, 'ideas,', Math.round(100 * l.reduce((n, o) => n + o.marks, 0) / T) + '% of marks,', Math.round(100 * l.reduce((n, o) => n + o.easy, 0) / E) + '% of easier marks'); l.forEach(o => console.log(' ', o.t, o.id.padEnd(4), o.n.padEnd(42), 'seen', Math.round(o.seen) + '%', 'marks a sitting', o.marks.toFixed(1), 'easier', o.easy.toFixed(1))); });
}
