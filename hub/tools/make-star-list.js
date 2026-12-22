/* Writes hub/script/StarList.js from mockups/lightkeeper/stars.js, so the Sheet side has the same 82 stars.
   Run after any change to stars.js: node hub/tools/make-star-list.js */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '../..');
const w = { location: { search: '' } }; w.window = w;
vm.runInNewContext(fs.readFileSync(path.join(root, 'mockups/lightkeeper/stars.js'), 'utf8'), Object.assign(w, { localStorage: { getItem: () => null } }));
const list = w.LK_STARS_ALL.map(s => Object.assign({ id: s.id, t: s.t, n: s.n, pts: s.pts }, s.route ? { route: s.route } : {}));
fs.writeFileSync(path.join(root, 'hub/script/StarList.js'),
  '/* Made by hub/tools/make-star-list.js from mockups/lightkeeper/stars.js. Do not edit by hand. */\n' +
  "var COSMOS_TOPICS = ['Forces', 'Electricity', 'Waves', 'Energy', 'Solids, liquids and gases', 'Magnetism', 'Radioactivity', 'Astrophysics'];\n" +
  'var COSMOS_STARS = [\n' + list.map(s => '  ' + JSON.stringify(s)).join(',\n') + '\n];\n');
console.log(list.length + ' stars');
