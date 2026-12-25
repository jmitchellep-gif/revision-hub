/* Makes the teacher view's two files for Google from the pages in mockups/teacher. Run after changing any of the files below: node hub/tools/make-teacher-page.js
   Names never leave the school's Google account, so Google serves the page and its code itself; only the background picture comes from the website.
     hub/script/Teacher.html      the page: page.html, source.js and hub.css (hub/teacher), class.js and class.css, and the student dashboard's styles
     hub/script/TeacherData.js    what works out the numbers: rules.js, teacher-data.js, and the lists they need */
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '../..'), read = f => fs.readFileSync(path.join(root, f), 'utf8');
const M = 'mockups/lightkeeper/', T = 'mockups/teacher/', PAGES = 'https://jmitchellep-gif.github.io/revision-hub/mockups/student/', note = '/* Made by hub/tools/make-teacher-page.js. Do not edit by hand. */\n';
const css = [M + 'tokens.css', 'mockups/student/student.css', 'mockups/student/dashboard.css', T + 'class.css', 'hub/teacher/hub.css'].map(read).join('\n').replace(/url\(img\//g, 'url(' + PAGES + 'img/');
const TOKENS = 'var TeacherRules = { band: ' + /function band\(pct\) \{.*\}/.exec(read(T + 'rules.js'))[0].replace('function band', 'function').replace(/BANDS/g, /var BANDS = (\[[\d, ]+\])/.exec(read(T + 'rules.js'))[1]) + ' };      // the only rule the page itself needs\n';
const js = TOKENS + read('hub/teacher/source.js') + read(T + 'class.js');
if (/<\/(script|style)/i.test(js + css)) throw new Error('A closing tag in the code would end the page early.');
fs.writeFileSync(path.join(root, 'hub/script/Teacher.html'), read('hub/teacher/page.html').replace('/*CSS*/', () => '\n' + note + css).replace('/*JS*/', () => '\n' + note + js));
const w = { }; require('vm').runInNewContext(read(M + 'topic/papers.js'), { window: w });
fs.writeFileSync(path.join(root, 'hub/script/TeacherData.js'), note + [M + 'part-skills.js', M + 'stretch-questions.js', M + 'grade-boundaries.js'].map(f => read(f).replace(/^window\.(COSMOS_\w+) ?=/m, 'var $1 =')).join('\n') +
  '\nvar COSMOS_PAPER_NAMES = ' + JSON.stringify(Object.fromEntries(w.COSMOS_PAPERS.map(p => [p.id, p.name]))) + ';\n' + read(T + 'rules.js') + read(T + 'teacher-data.js'));
['Teacher.html', 'TeacherData.js'].forEach(f => console.log(f, Math.round(fs.statSync(path.join(root, 'hub/script', f)).size / 1000) + ' KB'));
