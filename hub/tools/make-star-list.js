/* Copies the website's stars and star rules to the Google side: stars.js -> hub/script/StarList.js and
   star-rules.js -> hub/script/Stars.js. Run after any change to either: node hub/tools/make-star-list.js
   Also lists each star's stretch questions (level 3) for the website: data/questions/*.json -> mockups/lightkeeper/stretch-questions.js */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '../..');
const w = { location: { search: '' } }; w.window = w;
vm.runInNewContext(fs.readFileSync(path.join(root, 'mockups/lightkeeper/stars.js'), 'utf8'), Object.assign(w, { localStorage: { getItem: () => null } }));
const list = w.LK_STARS_ALL.map(s => Object.assign({ id: s.id, t: s.t, n: s.n, pts: s.pts }, s.route ? { route: s.route } : {}));
fs.writeFileSync(path.join(root, 'hub/script/StarList.js'),
  '/* Made by hub/tools/make-star-list.js from mockups/lightkeeper/stars.js. Do not edit by hand. */\n' +
  "var COSMOS_TOPICS = ['Forces', 'Electricity', 'Waves', 'Energy', 'Solids, liquids and gases', 'Magnetism', 'Radioactivity', 'Astrophysics'];\n" +
  'var COSMOS_STARS = [\n' + list.map(s => '  ' + JSON.stringify(s)).join(',\n') + '\n];\n' +
  '/* Stars joined to another: rows already saved for the first count for the second. */\nvar COSMOS_JOINED = ' + JSON.stringify(w.LK_JOINED) + ';\n');
fs.writeFileSync(path.join(root, 'hub/script/Stars.js'), '/* Copied from mockups/lightkeeper/star-rules.js by hub/tools/make-star-list.js. Change it there. */\n' + fs.readFileSync(path.join(root, 'mockups/lightkeeper/star-rules.js'), 'utf8'));
const hard = {}, qdir = path.join(root, 'data/questions');
fs.readdirSync(qdir).filter(f => /\.json$/.test(f)).forEach(f => JSON.parse(fs.readFileSync(path.join(qdir, f), 'utf8')).items.forEach(q => { if (q.level === 3) (hard[q.star] = hard[q.star] || []).push(q.id); }));
fs.writeFileSync(path.join(root, 'mockups/lightkeeper/stretch-questions.js'), "/* Made by hub/tools/make-star-list.js from data/questions: each star's stretch questions (level 3). Run it again after changing a level or adding questions. */\n" +
  'var COSMOS_STRETCH = {\n' + list.filter(s => hard[s.id]).map(s => '  ' + s.id + ': ' + JSON.stringify(hard[s.id].sort())).join(',\n') + '\n};\n');
console.log(list.length + ' stars, ' + Object.values(hard).reduce((n, l) => n + l.length, 0) + ' stretch questions');
