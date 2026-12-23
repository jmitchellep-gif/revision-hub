/* Counts the marks of released exam questions on each star, for the student planner: [marks for 4PH1, marks for 4SD0].
   Run it again when a <topic>-exam.js file changes:  node tools/make-exam-marks.js */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const dir = path.join(__dirname, '../mockups/lightkeeper/topic'), out = {};
fs.readdirSync(dir).filter(f => /-exam\.js$/.test(f)).forEach(f => {
  const box = { window: {} }; box.window.window = box.window; vm.runInNewContext(fs.readFileSync(path.join(dir, f), 'utf8'), box);
  (box.window.COSMOS_EXAM || box.COSMOS_EXAM).forEach(p => { const m = out[p.star] || (out[p.star] = [0, 0]); m[0] += p.marks; if (p.pp !== '2P' && !p.po) m[1] += p.marks; });
});
const keys = Object.keys(out).sort((a, b) => a.slice(1) - b.slice(1));
fs.writeFileSync(path.join(__dirname, '../mockups/student/exam-marks.js'), '/* Marks of released exam questions on each star: [4PH1, 4SD0]. Made by tools/make-exam-marks.js: do not edit. */\nwindow.STUDENT_EXAM_MARKS = {' + keys.map(k => k + ':[' + out[k] + ']').join(',') + '};\n');
console.log(keys.length + ' stars');
