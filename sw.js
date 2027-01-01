/* Made by tools/quick/build.js. Edit the files it is made from, not this one. */
const V = "c87c634e0b7e", OFF = false;
/* Keeps the website's own files on the student's computer, so that every visit after the first opens without waiting for the network.
   sw.js is this file with V, the version, in front. V changes whenever any file changes, and a browser compares sw.js with GitHub's copy each time the website opens.

   - A file is kept under its name and a code made from its contents, and is checked against that code before it is kept, so old and new files are never mixed.
   - A new version is fetched behind the one in use, complete, and only then waits. frame.js switches to it: straight away if nothing has been clicked, otherwise the next time the website opens.
   - Only files listed in quick-files.json are kept, and never anything a student has done. Everything in hub/ (signing in, saving) goes to the network as always.
   - To switch it off for everyone: add an empty file tools/quick/OFF and push; GitHub does the rest. The next visit clears what was kept. */
const NAME = 'cosmos-files', BASE = new URL('./', self.location).href, AT = BASE + 'mockups/', LIST = BASE + 'quick-files.json';
const digest = async b => [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].map(x => x.toString(16).padStart(2, '0')).join('').slice(0, 12);
const key = (f, h) => AT + f + '?v=' + h;      // the pages ask for the joined files by this same address
let known = null; const newer = new Set();     // pages that came from the network because they are newer than this version: what they ask for comes from there too

/** The list of files this version is made of. */
async function list() {
  const c = await caches.open(NAME), had = await c.match(LIST + '?v=' + V); if (had) return had.json();
  const r = await fetch(LIST + '?v=' + V, { cache: 'reload' }), b = await r.arrayBuffer();
  if (!r.ok || await digest(b) !== V) throw new Error('not this version yet');
  await c.put(LIST + '?v=' + V, new Response(b, { headers: { 'content-type': 'application/json' } })); return JSON.parse(new TextDecoder().decode(b));
}
const files = () => known = known || list().catch(e => { known = null; throw e; });
/** Fetch one file and keep it, if it is the one the list means. What the browser already has is tried first. */
async function keep(c, f, h) {
  if (await c.match(key(f, h))) return true;
  const plain = () => fetch(AT + f, { cache: 'force-cache' }), named = () => fetch(key(f, h), { cache: 'force-cache' });
  for (const go of [/(^|\/)fast[^/]*$/.test(f) ? named : plain, () => fetch(key(f, h), { cache: 'reload' })]) {
    const r = await go(); if (!r.ok) continue; const b = await r.clone().arrayBuffer();
    if (await digest(b) === h) { await c.put(key(f, h), new Response(b, { headers: { 'content-type': r.headers.get('content-type') || '' } })); return true; }
  }
  return false;
}
async function several(L, n, one) { const q = L.slice(); await Promise.all(Array.from({ length: n }, async () => { while (q.length) await one(q.shift()); })); }

self.addEventListener('install', e => {
  if (OFF) return void self.skipWaiting();
  e.waitUntil((async () => {
    try {
      const m = await files(), c = await caches.open(NAME), old = new Set((await c.keys()).map(r => r.url.split('?')[0]));
      /* everything Home needs, and the new copy of anything kept before that has changed */
      await several(m.first, 6, async f => { if (!await keep(c, f, m.files[f])) throw new Error('not here yet: ' + f); });
      await several(Object.keys(m.files).filter(f => old.has(AT + f)), 4, f => keep(c, f, m.files[f]).catch(e => { if (e.name === 'QuotaExceededError') throw e; }));
    } catch (e) { if (e.name === 'QuotaExceededError') await caches.delete(NAME); throw e; }      // the computer is full: keep nothing, so that the version in use doesn't stay for ever
  })());
});
self.addEventListener('activate', e => e.waitUntil((async () => {
  if (OFF) { for (const n of await caches.keys()) if (/^cosmos-/.test(n)) await caches.delete(n); return self.registration.unregister(); }
  const m = await files(), c = await caches.open(NAME), mine = new Set(Object.entries(m.files).map(x => key(x[0], x[1])).concat(LIST + '?v=' + V));
  if (!self.registration.installing) for (const r of await c.keys()) if (!mine.has(r.url)) await c.delete(r);      // a newer version may be arriving already
  await self.clients.claim();
})()));
self.addEventListener('message', e => {
  if (e.data === 'switch') self.skipWaiting();
  if (e.data === 'soon' && !OFF) e.waitUntil((async () => { const m = await files(), c = await caches.open(NAME); await several(m.soon, 3, f => keep(c, f, m.files[f])); })().catch(() => {}));
});

self.addEventListener('fetch', e => {
  const q = e.request, u = q.url.split(/[?#]/)[0]; if (OFF || q.method !== 'GET' || q.headers.has('range')) return;
  if (!u.startsWith(AT) || q.cache === 'reload' || q.cache === 'no-store') return;
  const f = decodeURI(u.slice(AT.length)).replace(/(^|\/)$/, '$1index.html'), whole = q.mode === 'navigate' && q.destination === 'document';
  if (whole && f !== 'frame/index.html') return;      // a page opened by itself, outside the one menu, always comes from the network
  e.respondWith(serve(e, q, f, whole));
});
async function serve(e, q, f, whole) {
  if (!whole) { if (newer.has(e.clientId) && q.mode !== 'navigate') return fetch(q.url, { cache: 'no-cache', credentials: 'same-origin' }); const p = e.clientId && await self.clients.get(e.clientId); if (p && p.frameType === 'top-level' && !/\/mockups\/frame\/(index\.html)?$/.test(p.url.split(/[?#]/)[0])) return fetch(q); }
  let m, h; try { m = await files(); h = Object.prototype.hasOwnProperty.call(m.files, f) && m.files[f]; } catch (e) {}
  if (!h) {      // not in this version's list: a page added since. Its own files must come from the network too, or it opens with old styles and scripts (31 Dec)
    if (m && q.mode === 'navigate' && e.resultingClientId) { newer.add(e.resultingClientId); self.registration.update().catch(() => {}); }
    return fetch(q);
  }
  const c = await caches.open(NAME), had = await c.match(key(f, h)); if (had) return had;
  const r = await fetch(q); if (!r.ok || r.type !== 'basic') return r;
  const b = await r.clone().arrayBuffer();
  if (await digest(b) === h) c.put(key(f, h), new Response(b, { headers: { 'content-type': r.headers.get('content-type') || '' } })).catch(() => {});
  else { if (q.mode === 'navigate' && e.resultingClientId) newer.add(e.resultingClientId); self.registration.update().catch(() => {}); }      // GitHub has a newer one
  return r;
}
