/* Makes the quick version of the one-menu site from the ordinary files. Run: node tools/quick/build.js   (needs esbuild: npm i --no-save esbuild@0.28.2)
   GitHub runs it after every push to main and commits what it changes (.github/workflows/quick-build.yml), so nobody has to. `node tools/quick/build.js check` says whether it is up to date. Edit the ordinary files, never these:

   mockups/frame/index.html        from frame/source.html, with its styles and script inside the page
   mockups/student/fast.html       from student/dashboard.html, with the styles Home needs inside the page
   mockups/student/fast-a.js       data.js and stars.js
   mockups/student/fast-b.js       every other script dashboard.html lists, in its order
   mockups/student/fast-later.js   every script later.js lists; fast-late-N.css: the style sheets marked data-late, in their places
   sw.js, quick-files.json         the worker that keeps the website's own files on the student's computer (tools/quick/worker.js), and the list of them */
const fs = require('fs'), path = require('path'), crypto = require('crypto'), { execSync } = require('child_process');
let es; for (const p of ['esbuild', process.env.ESBUILD]) try { es = es || require(p); } catch (e) {}
if (!es) { console.error('esbuild is missing: npm i --no-save esbuild@0.28.2'); process.exit(1); }
const ROOT = path.join(__dirname, '../..'), M = path.join(ROOT, 'mockups'), S = path.join(M, 'student'), F = path.join(M, 'frame');
const read = f => fs.readFileSync(f, 'utf8'), write = (f, s) => { if (!fs.existsSync(f) || read(f) !== s) { if (!CHECK) fs.writeFileSync(f, s); changed.push(path.relative(ROOT, f)); } }, changed = [], CHECK = process.argv[2] === 'check';
const js = (f) => es.transformSync(read(f), { minify: true, legalComments: 'none', charset: 'utf8', target: 'es2019' }).code.trim();
/** One style sheet, with the addresses in it rewritten for the folder it is used in. */
const css = (f, to) => es.transformSync(read(f).replace(/url\((["']?)(?!["']?(?:data:|#|https?:))([^)"']+)\1\)/g, (m, q, u) => 'url(' + path.relative(to, path.join(path.dirname(f), u)).replace(/\\/g, '/') + ')'), { loader: 'css', minify: true, charset: 'utf8' }).code.trim();
/** A file's address with a code made from its contents, so that a browser never uses an old copy. */
const hash = b => crypto.createHash('sha256').update(b).digest('hex').slice(0, 12), v = f => f + '?v=' + hash(fs.readFileSync(path.join(S, f)));
const NOTE = 'Made by tools/quick/build.js. Edit the files it is made from, not this one.';

/* ---- the dashboard ---- */
const src = read(path.join(S, 'dashboard.html')), B = [], links = [...src.matchAll(/<link rel="stylesheet" href="([^"]+)"([^>]*)>/g)], tags = [...src.matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g)];
let head = '', now = '', late = [], n = 0;
const flushLate = () => { if (!late.length) return; const f = 'fast-late-' + ++n + '.css'; write(path.join(S, f), '/* ' + NOTE + ' */\n' + late.join('\n')); B.push(f); head += '<link rel="stylesheet" href="' + v(f) + '" media="print" data-late>'; late = []; };
const flushNow = () => { if (now) head += '<style>' + now + '</style>'; now = ''; };
for (const l of links) { const c = css(path.join(S, l[1]), S); if (/data-late/.test(l[2])) { flushNow(); late.push(c); } else { flushLate(); now += c; } }
flushNow(); flushLate();
for (const f of fs.readdirSync(S)) if (/^fast-late-\d+\.css$/.test(f) && !B.includes(f)) fs.unlinkSync(path.join(S, f));
const A = ['../lightkeeper/data.js', '../lightkeeper/stars.js'], LIVE = '../lightkeeper/live.js', files = tags.filter(t => t[1]).map(t => t[1]);
if (files.slice(0, 3).join() !== A.concat(LIVE).join()) throw new Error('dashboard.html no longer starts with data.js, stars.js and live.js: ' + files.slice(0, 3));
const join = L => '/* ' + NOTE + ' */\n' + L.map(f => js(path.join(S, f)).replace(/;?$/, ';')).join('\n') + '\n';
const LATER = eval('(' + read(path.join(S, 'later.js')).match(/window\.COSMOS_LATER = (\[[\s\S]*?\n\]);/)[1] + ')');
write(path.join(S, 'fast-a.js'), join(A)); write(path.join(S, 'fast-later.js'), join(LATER));
/* live.js (signing in and saving) does nothing outside the school page; COSMOS_JOINED tells it that star-rules.js is here already */
const RULES = '../lightkeeper/star-rules.js';
let b = '/* ' + NOTE + ' */\nwindow.COSMOS_JOINED=true;\n' + join([LIVE, RULES]) + 'if(window.COSMOS_HUB)COSMOS_HUB.boot();\n' + join(files.slice(3).filter(f => f !== RULES)); const cut = b.length; b = b.replace(/window\.COSMOS_LATER=\[[^\]]*\]/, 'window.COSMOS_LATER=["' + v('fast-later.js') + '"]'); if (b.length === cut) throw new Error('later.js: COSMOS_LATER not found');
write(path.join(S, 'fast-b.js'), b);
const inline = tags.filter(t => !t[1]).map(t => t[2]).join(';'), shell = read(path.join(__dirname, 'shell.html')).replace(/<!--[\s\S]*?-->/g, '').replace(/\n\s*/g, '').trim();
write(path.join(S, 'fast.html'), `<!DOCTYPE html>
<html lang="en-GB" class="dash">
<!-- ${NOTE} -->
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Cosmos</title>
<script>history.replaceState(history.state,'','dashboard.html'+location.search.replace(/[?&]v=\\w+/,'').replace(/^&/,'?')+location.hash);${inline.trim()}</script>
<link rel="preload" href="${v('fast-a.js')}" as="script"><link rel="preload" href="${v('fast-b.js')}" as="script">
<link rel="preload" href="fonts/exo-2-latin.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="fonts/nunito-sans-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="icon" href="data:,">
${head}
</head>
<body class="p-home">
<header class="bar" id="bar"></header>
<div id="page"></div>
<script>if(/^#?(home)?$/.test(location.hash))document.getElementById('page').innerHTML=${JSON.stringify(shell).replace(/<\//g, '<\\/')}</script>
<script src="${v('fast-a.js')}"></script>
<script src="${v('fast-b.js')}"></script>
</body>
</html>
`);

/* ---- the frame ---- */
const fr = read(path.join(F, 'source.html')), sheets = [...fr.matchAll(/<link rel="stylesheet" href="([^"]+)">/g)].map(m => css(path.join(F, m[1]), F)).join('');
write(path.join(F, 'index.html'), `<!DOCTYPE html>
<html lang="en-GB" data-side="left">
<!-- ${NOTE} -->
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Cosmos</title>
<script>if(/^(localhost|127\\.)/.test(location.hostname)&&!/[?&]built/.test(location.search))location.replace('source.html'+location.search+location.hash)</script>
<link rel="icon" href="data:,">
<link rel="preload" href="../student/${v('fast-a.js')}" as="script"><link rel="preload" href="../student/${v('fast-b.js')}" as="script">
<link rel="preload" href="../student/fonts/exo-2-latin.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="../student/fonts/nunito-sans-latin.woff2" as="font" type="font/woff2" crossorigin>
<style>${sheets}</style>
</head>
<body>
${fr.match(/<nav[\s\S]*<\/main>/)[0]}
<script>if(window.name==='cosmos-frame'){window.COSMOS_JOINED=true;document.write('<script src="../lightkeeper/live.js"><\\/script>')}</script>
<script>window.COSMOS_QUICK={page:'student/${v('fast.html')}',css:${JSON.stringify(css(path.join(F, 'inside.css'), F)).replace(/<\//g, '<\\/')}}</script>
<script>${js(path.join(F, 'frame.js')).replace(/<\//g, '<\\/')}</script>
</body>
</html>
`);

/* ---- the worker, and the files it may keep ---- */
const git = execSync('git ls-files -co --exclude-standard mockups/frame mockups/student mockups/lightkeeper mockups/teacher', { cwd: ROOT, maxBuffer: 1e8 }).toString().trim().split('\n');
const OFF = fs.existsSync(path.join(__dirname, 'OFF'));
const keep = {}, skip = /\/papers\/|\/art\/|\.md$|\.pdf$|\.(mp3|mp4|m4a|wav|webm)$|preview|source\.html$/;
for (const f of [...new Set(git)].sort()) { const p = path.join(ROOT, f); if (skip.test(f) || !/\.(html|js|css|json|svg|webp|png|jpe?g|woff2)$/.test(f) || !fs.existsSync(p) || fs.statSync(p).size > 1.6e6) continue; keep[f.slice(8)] = crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex').slice(0, 12); }
/* first = fetched as soon as Home has been drawn, all or nothing; soon = fetched quietly after that, so exam questions, core skills and simulations open at once */
const L = 'lightkeeper/', all = Object.keys(keep);
const first = ['frame/index.html', 'student/fast.html', 'student/fast-a.js', 'student/fast-b.js', 'student/fast-later.js', ...B.map(f => 'student/' + f), 'student/fonts/exo-2-latin.woff2', 'student/fonts/nunito-sans-latin.woff2', 'student/fonts/nunito-sans-italic-latin.woff2', 'student/img/dash-sky.webp'];
const soon = all.filter(f => /^student\/img\/topic-\d(-big)?\.webp$/.test(f) || new RegExp('^' + L + '[a-z-]+\\.css$').test(f) && /tokens|tools|feedback/.test(f) || [L + 'data.js', L + 'stars.js', L + 'student.js', L + 'live.js', L + 'star-rules.js', L + 'tools.js', L + 'eqglue.js', L + 'feedback.js', L + 'skill-stars.js', L + 'grade-boundaries.js', L + 'questions/mark.js', L + 'radioactivity-stars.js', L + 'sims/lab-map.js', L + 'sims/lab-results.js', L + 'topic/img/dash-sky.webp', 'student/demo.js'].includes(f)
  || new RegExp('^' + L + 'topic/(topic|on-|papers\\.js|repeat|test|paper\\.html|[a-z]+\\.html)').test(f) && !/check-answers/.test(f) || new RegExp('^' + L + '(skills/|sims/core/)[^/]+\\.(js|css|html)$').test(f));
soon.push(...all.filter(f => new RegExp('^' + L + '(topic/[a-z]+-(exam|learn)|questions/[a-z]+-data)\\.js$').test(f)));      // last, because they are the largest: every topic's questions
for (const f of first) if (!keep[f]) throw new Error('missing ' + f);
const list = JSON.stringify({ first, soon, files: keep }) + '\n', V = crypto.createHash('sha256').update(list).digest('hex').slice(0, 12);
write(path.join(ROOT, 'quick-files.json'), list);
write(path.join(ROOT, 'sw.js'), '/* ' + NOTE + ' */\nconst V = "' + V + '", OFF = ' + OFF + ';\n' + read(path.join(__dirname, 'worker.js')));
const kb = f => Math.round(require('zlib').gzipSync(fs.readFileSync(f)).length / 1024) + ' KB';
console.log('frame', kb(path.join(F, 'index.html')), '| dashboard', kb(path.join(S, 'fast.html')), '| a', kb(path.join(S, 'fast-a.js')), '| b', kb(path.join(S, 'fast-b.js')), '| later', kb(path.join(S, 'fast-later.js')), '| list', all.length, 'files', kb(path.join(ROOT, 'quick-files.json')), '| soon', soon.length, 'files', Math.round(soon.reduce((a, f) => a + require('zlib').gzipSync(fs.readFileSync(path.join(M, f))).length, 0) / 1024) + ' KB');
if (CHECK && changed.length) { console.error('The quick version is out of date. Run node tools/quick/build.js, then commit: ' + changed.join(', ')); process.exit(1); }
