/* How quickly the main pages open, and a target for each: the test fails when a page goes over. Run: node hub/test/speed.test.js [name of a page]
   Files are sent compressed and kept for 10 minutes, as GitHub does. laptop = 20 Mbps, 40 ms; phone = a slow one: 1.6 Mbps, 150 ms, a processor 4 times slower.
   Times are to the page being drawn (whole: to everything in it having arrived, where the page's frame shows before what is in it), in seconds: [first visit, later visit]. kb = everything a first visit downloads from this site. Each time is the best of up to three tries, so a busy computer doesn't fail it. */
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), zlib = require('zlib');
const ROOT = path.join(__dirname, '../..'), S = 'mockups/student/', L = 'mockups/lightkeeper/';
// Targets sit a little above what each page did on 26 Dec 2026: lower them whenever a page gets quicker.
// frame: look inside the one-menu site's page. Its third time is a visit more than 10 minutes after the last, when only the files kept by sw.js are left (tools/quick/worker.js). Its files are made by tools/quick/build.js.
const FRAME = 'mockups/frame/index.html?built&as=leo';
const PAGES = [
  { name: 'One menu: Home\'s boxes', frame: true, url: FRAME, drawn: '#page .d-phy', kb: 360, laptop: [.4, .2, .2], phone: [1.5, .5, .5] },
  { name: 'One menu: Home', frame: true, url: FRAME, drawn: '#page .d-first .d-dot', kb: 360, laptop: [.5, .3, .3], phone: [2.6, .7, .7] },
  { name: 'Opening page', url: 'hub/start.html', drawn: 'main h1', kb: 30, laptop: [.4, .2], phone: [1, .4] },
  { name: 'Home', url: S + 'dashboard.html?who=chloe', drawn: '#page main', kb: 800, laptop: [.8, .2], phone: [3.3, .5] },
  { name: 'Map', url: S + 'dashboard.html?who=chloe#map', drawn: '#page main.m-pg', kb: 900, laptop: [1.4, .4], phone: [6, .9] },
  { name: 'Story Home', whole: true, url: L + 'home-7.html?student=halfway', drawn: '#top *', kb: 700, laptop: [1.4, .9], phone: [6.5, 2.6] },
  { name: 'Exam questions', whole: true, url: L + 'topic/electricity.html', drawn: 'main', kb: 600, laptop: [1, .3], phone: [4.5, .6] },
  { name: 'Teacher: a class', url: 'mockups/teacher/class.html', drawn: '#page *', kb: 300, laptop: [.6, .3], phone: [2.2, .7] },
  { name: 'Forces simulation', whole: true, url: L + 'sims/forces-lab.html', drawn: 'canvas', kb: 1100, laptop: [1.2, .4], phone: [7.5, 1] }
];
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2' };
const LINE = { laptop: { latency: 40, mbps: 20, slower: 1, size: { width: 1280, height: 700 } }, phone: { latency: 150, mbps: 1.6, slower: 4, size: { width: 390, height: 760 } } };
let sent = 0;
const server = http.createServer((q, r) => {
  const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
  fs.readFile(f, (e, d) => {
    if (e || !f.startsWith(ROOT)) { r.writeHead(404); return r.end(); }
    const t = TYPE[path.extname(f)] || 'application/octet-stream', small = /text|json|svg/.test(t); if (small) d = zlib.gzipSync(d);
    sent += d.length; r.writeHead(200, Object.assign({ 'content-type': t, 'cache-control': 'max-age=600' }, small ? { 'content-encoding': 'gzip' } : {})); r.end(d);
  });
});
/** Seconds until something that fits `sel` is on the page and painted. */
const seen = ([sel, whole, frame]) => { if (frame && window !== top) return; const see = () => { const f = frame && document.querySelector('#dash'), d = frame ? f && f.contentDocument : document, e = d && d.querySelector(sel); if (e && (!whole || document.readyState === 'complete') && e.getClientRects().length) requestAnimationFrame(() => setTimeout(() => { window.DRAWN = performance.now() / 1000; })); else setTimeout(see, 20); }; see(); };
async function time(b, page, kind) {
  const l = LINE[kind], c = await b.newContext({ viewport: l.size }), p = await c.newPage(), s = await c.newCDPSession(p), out = [];
  await s.send('Network.enable'); await s.send('Network.emulateNetworkConditions', { offline: false, latency: l.latency, downloadThroughput: l.mbps * 125000, uploadThroughput: l.mbps * 125000 }); await s.send('Emulation.setCPUThrottlingRate', { rate: l.slower });
  await p.addInitScript(seen, [page.drawn, !!page.whole, !!page.frame]);
  for (let i = 0; i < (page.frame ? 3 : 2); i++) {
    if (i === 1 && page.frame) await p.waitForFunction(() => navigator.serviceWorker.controller, null, { timeout: 60000 });
    if (i) await p.goto('about:blank'); if (i === 2) await s.send('Network.clearBrowserCache'); sent = 0;
    await p.goto('http://localhost:' + server.address().port + '/' + page.url, { waitUntil: 'load', timeout: 60000 });
    if (!i) out.kb = sent / 1024;
    await p.waitForFunction(() => window.DRAWN, null, { timeout: 30000 }); out.push(await p.evaluate(() => window.DRAWN));
  }
  await c.close(); return out;
}
(async () => {
  await new Promise(r => server.listen(0, r)); const b = await chromium.launch(), only = process.argv[2]; let bad = 0;
  for (const page of PAGES.filter(p => !only || p.name === only)) for (const kind of ['laptop', 'phone']) {
    const want = page[kind], over = l => l.some((x, i) => x > want[i]); let best = await time(b, page, kind);
    for (let i = 0; i < 2 && over(best); i++) { const more = await time(b, page, kind); best = Object.assign(best.map((x, j) => Math.min(x, more[j])), { kb: best.kb }); }
    const slow = over(best) || best.kb > page.kb; if (slow) bad++;
    console.log((slow ? 'SLOW ' : 'ok   ') + (page.name + ', ' + kind).padEnd(28) + best.map((x, i) => x.toFixed(2) + ' s (target ' + want[i] + ')').join('   ') + '   ' + Math.round(best.kb) + ' KB (target ' + page.kb + ')');
  }
  await b.close(); server.close(); console.log(bad ? bad + ' over target' : 'All within target'); process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
