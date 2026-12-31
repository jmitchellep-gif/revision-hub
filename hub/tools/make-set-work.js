/* Copies the rules for set work to the Google side: mockups/lightkeeper/set-work.js -> hub/script/SetWorkRules.js. Run after changing it: node hub/tools/make-set-work.js */
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '../..');
fs.writeFileSync(path.join(root, 'hub/script/SetWorkRules.js'), '/* Made by hub/tools/make-set-work.js from mockups/lightkeeper/set-work.js. Do not edit by hand. */\n' + fs.readFileSync(path.join(root, 'mockups/lightkeeper/set-work.js'), 'utf8').replace(/^if \(typeof module.*\n/m, ''));
