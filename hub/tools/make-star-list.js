/* Copies the website's stars and star rules to the Google side: stars.js -> hub/script/StarList.js and
   star-rules.js -> hub/script/Stars.js. Run after any change to either: node hub/tools/make-star-list.js
   The 15 core skill stars, K1 to K15, come from data/skill-spec-points.csv, numbered by their rungs (8.3 is on K8): -> StarList.js and mockups/lightkeeper/skill-stars.js.
   Also lists each star's stretch questions (level 3) for the website: data/questions/*.json -> mockups/lightkeeper/stretch-questions.js */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '../..');
const w = { location: { search: '' } }; w.window = w;
vm.runInNewContext(fs.readFileSync(path.join(root, 'mockups/lightkeeper/stars.js'), 'utf8'), Object.assign(w, { localStorage: { getItem: () => null } }));
const list = w.LK_STARS_ALL.map(s => Object.assign({ id: s.id, t: s.t, n: s.n, pts: s.pts }, s.route ? { route: s.route } : {}));
const core = [], SKILLS = ['Calculations', 'Data and graphs', 'Practical skills', 'Exam technique'];
const csv = fs.readFileSync(path.join(root, 'data/skill-spec-points.csv'), 'utf8').trim().split(/\r?\n/);
if (!csv[0].startsWith('Hub ID,Skill,Topic within skill,')) throw new Error('data/skill-spec-points.csv: the headings have changed');
csv.slice(1).forEach(l => {
  const [pt, skill, topic] = l.split(','), k = SKILLS.indexOf(skill) + 1, no = (l.match(/,"?(\d+)\.\d+/) || [])[1]; let s = core.find(x => x.id === 'K' + no);
  if (!k || !no || s && s.n !== topic || !/^S[1-4]\.\d+$/.test(pt) || !topic || /"/.test(topic)) throw new Error('data/skill-spec-points.csv: ' + l);
  if (!s) core.push(s = { id: 'K' + no, skill: k, n: topic, pts: [] });
  s.pts.push(pt);
});
core.sort((a, b) => a.id.slice(1) - b.id.slice(1));
if (core.map(s => s.id).join() !== Array.from({ length: 15 }, (_, i) => 'K' + (i + 1)).join()) throw new Error('data/skill-spec-points.csv: expected K1 to K15, got ' + core.map(s => s.id));
SKILLS.forEach((name, i) => {      // S1.1, S1.2 and so on, each once
  const no = core.filter(s => s.skill === i + 1).flatMap(s => s.pts).map(p => Number(p.split('.')[1])).sort((a, b) => a - b);
  if (!no.length || no.some((x, j) => x !== j + 1)) throw new Error('data/skill-spec-points.csv: skill points of ' + name + ' are missing or repeated: ' + no);
});
const coreList = '[\n' + core.map(s => '  ' + JSON.stringify(s)).join(',\n') + '\n];\n';
fs.writeFileSync(path.join(root, 'mockups/lightkeeper/skill-stars.js'), '/* Made by hub/tools/make-star-list.js from data/skill-spec-points.csv. Do not edit by hand.\n   The core skill stars. pts are skill points: S1.3 is a skill point, S13 is a topic star. */\nvar LK_SKILL_STARS = ' + coreList);
fs.writeFileSync(path.join(root, 'hub/script/StarList.js'),
  '/* Made by hub/tools/make-star-list.js from mockups/lightkeeper/stars.js. Do not edit by hand. */\n' +
  "var COSMOS_TOPICS = ['Forces', 'Electricity', 'Waves', 'Energy', 'Solids, liquids and gases', 'Magnetism', 'Radioactivity', 'Astrophysics'];\n" +
  'var COSMOS_STARS = [\n' + list.map(s => '  ' + JSON.stringify(s)).join(',\n') + '\n];\n' +
  '/* Stars joined to another: rows already saved for the first count for the second. */\nvar COSMOS_JOINED = ' + JSON.stringify(w.LK_JOINED) + ';\n' +
  '/* The core skill stars. pts are skill points. */\nvar COSMOS_CORE = ' + coreList);
fs.writeFileSync(path.join(root, 'hub/script/Stars.js'), '/* Copied from mockups/lightkeeper/star-rules.js by hub/tools/make-star-list.js. Change it there. */\n' + fs.readFileSync(path.join(root, 'mockups/lightkeeper/star-rules.js'), 'utf8'));
const hard = {}, qdir = path.join(root, 'data/questions');
fs.readdirSync(qdir).filter(f => /\.json$/.test(f)).forEach(f => JSON.parse(fs.readFileSync(path.join(qdir, f), 'utf8')).items.forEach(q => { if (q.level === 3) (hard[q.star] = hard[q.star] || []).push(q.id); }));
fs.writeFileSync(path.join(root, 'mockups/lightkeeper/stretch-questions.js'), "/* Made by hub/tools/make-star-list.js from data/questions: each star's stretch questions (level 3). Run it again after changing a level or adding questions. */\n" +
  'var COSMOS_STRETCH = {\n' + list.filter(s => hard[s.id]).map(s => '  ' + s.id + ': ' + JSON.stringify(hard[s.id].sort())).join(',\n') + '\n};\n');
console.log(list.length + ' stars, ' + core.length + ' core skill stars, ' + Object.values(hard).reduce((n, l) => n + l.length, 0) + ' stretch questions');
