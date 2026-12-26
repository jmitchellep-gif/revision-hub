/* What has come up in the released papers, for the Your exam page (mockups/student/your-exam.js): marks per topic, how often each key idea
   comes up, and the kinds of question. Reads data/exam/bank, which holds released papers only, and stops if an embargoed one is ever found there.
   Run: node tools/topic/make-exam-weights.js   (again after adding papers to the bank) */
'use strict';
const fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '../..'), BANK = path.join(ROOT, 'data/exam/bank');
global.window = {}; global.location = { search: '?route=4PH1' };     // every key idea, the Physics-only ones too
eval(fs.readFileSync(path.join(ROOT, 'mockups/lightkeeper/stars.js'), 'utf8'));
// corrections to the bank's spec tags, the same ones the exam pages use
const FIXED = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/exam/tag-checks.json'), 'utf8')).changed;
const starOf = {}; window.LK_STARS.forEach(s => s.pts.forEach(p => { starOf[p.replace(/^P|P$/g, '')] = s; }));
// the bank's question types, grouped into five kinds a student would recognise
const KIND = { 'calculation': 'calc', 'explanation': 'explain', 'explanation (1 to 4 marks)': 'explain', 'extended response': 'explain', 'recall or definition': 'recall', 'multiple choice': 'recall', 'experimental method': 'practical', 'sketch or draw': 'graph', 'graph or data reading': 'graph', 'deduce and conclude': 'graph' };
const out = {}, series = new Set(), unplaced = {};
for (const paper of ['1P', '2P']) {
  const files = fs.readdirSync(BANK).filter(f => f.includes('-' + paper + '-')).sort(), tops = {}, stars = {}, kinds = {}; let all = 0;
  files.forEach(f => {
    const d = JSON.parse(fs.readFileSync(path.join(BANK, f), 'utf8'));
    if (d.embargo !== 'public' || !d.in_student_bank || /-(2511|2606)\b/.test(f)) throw new Error(f + ' is not a released paper');
    series.add(f.match(/-(\d{4})/)[1]);
    const t = [0, 0, 0, 0, 0, 0, 0, 0, 0], here = {};
    d.parts.forEach(p => {
      const pt = (FIXED[p.id] || { spec: p.tags.spec_primary }).spec.replace(/^4PH1:|P$/g, ''), s = starOf[pt], k = KIND[p.tags.question_type];
      if (!k) throw new Error('No kind for ' + p.tags.question_type);
      t[+pt.split('.')[0]] += p.marks;
      // marks for writing an equation from memory: hardly any since the equation booklet, so they are left out of the kinds of question
      if (!/\b(state|give|write down)\b[^.]{0,20}\b(formula|equation)\b[^.]{0,20}(linking|relat|for|that)/i.test(p.text)) { all += p.marks; kinds[k] = (kinds[k] || 0) + p.marks; }
      if (s) here[s.id] = (here[s.id] || 0) + p.marks; else unplaced[pt] = (unplaced[pt] || 0) + p.marks;
    });
    if (t.reduce((a, b) => a + b) !== d.paper_total) throw new Error(f + ': the marks do not add up');
    for (let i = 1; i <= 8; i++) (tops[i] = tops[i] || []).push(t[i]);
    Object.keys(here).forEach(s => { (stars[s] = stars[s] || []).push(here[s]); });
  });
  const mean = l => +(l.reduce((a, b) => a + b, 0) / files.length).toFixed(1);
  out[paper] = { papers: files.length,
    topics: Object.fromEntries(Object.entries(tops).map(([t, l]) => [t, [mean(l), Math.min(...l), Math.max(...l)]])),
    ideas: Object.entries(stars).map(([s, l]) => [s, l.length, mean(l)]).sort((a, b) => b[1] - a[1] || b[2] - a[2]),
    kinds: Object.fromEntries(Object.entries(kinds).map(([k, m]) => [k, +(100 * m / all).toFixed(1)]).sort((a, b) => b[1] - a[1])) };
}
const yr = [...series].sort(), name = s => ({ '01': 'January', '06': 'June', '11': 'November' })[s.slice(2)] + ' 20' + s.slice(0, 2);
out.from = name(yr[0]); out.to = name(yr[yr.length - 1]);
// marks for each grade: the average of Pearson's published boundaries for the series grade-boundaries.json marks as used
const B = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/exam/grade-boundaries.json'), 'utf8')); out.grades = {};
['4PH1', '4SD0'].forEach(c => { const u = B[c].series.filter(x => x.use);
  out.grades[c] = { grades: B[c].grades, marks: B[c].grades.map((g, i) => Math.round(u.reduce((a, x) => a + x.b[i], 0) / u.length)), series: u.map(x => x.series) }; });
fs.writeFileSync(path.join(ROOT, 'mockups/student/exam-weights.js'), '/* Made by tools/topic/make-exam-weights.js from the released papers in data/exam/bank. Never an embargoed paper.\n   topics: topic: [average marks on a paper, fewest, most]. ideas: [key idea, papers it was on, average marks over all the papers], most often first.\n   kinds: share of the marks, %. grades: average marks for each grade. */\nwindow.COSMOS_EXAM_WEIGHTS = ' + JSON.stringify(out) + ';\n');
if (Object.keys(unplaced).length) console.log('Marks on points outside every key idea:', unplaced);
console.log(out['1P'].papers + ' + ' + out['2P'].papers + ' papers, ' + out.from + ' to ' + out.to);
