/* Writes mockups/student/demo-parts.js: real 2-mark exam parts for each key idea, so the made-up students' exam results count towards
   core skills the same way real ones do (part-skills.js). Run: node tools/student/make-demo-parts.js */
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '../../mockups');
global.window = global;
const out = {};
require(path.join(root, 'lightkeeper/part-skills.js'));
for (const g of ['forces', 'electricity', 'waves', 'energy', 'matter', 'magnetism', 'radioactivity', 'astrophysics']) {
  require(path.join(root, `lightkeeper/topic/${g}-exam.js`));
  for (const p of COSMOS_EXAM) if (p.marks === 2) (out[p.star] = out[p.star] || []).push(p.id);
}
for (const s in out) out[s] = out[s].sort((a, b) => (COSMOS_PART_SKILLS[b] || []).length - (COSMOS_PART_SKILLS[a] || []).length || (a < b ? -1 : 1)).slice(0, 4);
fs.writeFileSync(path.join(root, 'student/demo-parts.js'), '/* Real 2-mark exam parts on each key idea, for the made-up students\' results. Made by tools/student/make-demo-parts.js: do not edit. */\nwindow.STUDENT_DEMO_PARTS = ' + JSON.stringify(out) + ';\n');
console.log(Object.keys(out).length, 'key ideas');
