/* Wrapped cards (John, 1 Jan 2027: a card popping up in the middle of the screen "is a bit annoying"; show "a gold wrapper with
   Cosmos to show that it's available", opened later from the collection pile).
   LK_WRAPPED.arrive(id, target): the wrapper flies in and lands on target (the album, or the Collection button), and stays there,
   across visits, until the student clicks it. Then it unwraps into the quote card as before (LK_MOMENTS.card).
   LK_WRAPPED.show(target): draw the waiting pile on target (call after the page re-renders). LK_WRAPPED.open(): open the oldest.
   LK_WRAPPED.ALL (off until John's foil pack arrives, then every big moment but the launch): a moment page calls
   arrive(id) with no target; the card is kept with a 'fly' mark and flies onto Home's album the next time Home draws it.
   Unopened cards are kept per demo student in lk-wrapped as {s: student id, ids: [...]}. Needs moments.js. Owner: "Build the story, rewards and artefacts". */
(function () {
  const KEY = 'lk-wrapped', who = () => (window.LK_STUDENT && LK_STUDENT.id) || 'none';
  const get = () => { let r = null; try { r = JSON.parse(localStorage.getItem(KEY)); } catch (e) {} return r && r.s === who() ? r : { s: who(), ids: [] }; };
  const put = r => { try { localStorage.setItem(KEY, JSON.stringify(r)); } catch (e) {} };
  /* a replay (again=1) lands a wrapped card too, but keeps nothing for the student: it lives only until the page closes */
  const TEMP = [];
  const all = () => TEMP.concat(get().ids.filter(i => !TEMP.includes(i)));
  const RM = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const css = `.wr{position:fixed;z-index:60;width:46px;height:64px;padding:0;border:0;background:none;cursor:pointer;min-height:0;filter:drop-shadow(0 4px 8px var(--wr-shadow))}
.wr .pk,.wr-fly .pk,.wr-big .pk{position:absolute;inset:0;width:100%;height:100%;display:block}
.wr .pk2{transform:translate(5px,-5px) rotate(6deg);opacity:.9}
.wr .n{position:absolute;right:-12px;top:-10px;min-width:22px;height:22px;padding:0 6px;border-radius:11px;background:var(--wr-pill);color:var(--ink);border:1.5px solid var(--wr-gold-2);font:800 12px/19px var(--font-body);text-align:center;box-sizing:border-box}
.wr.sm{width:24px;height:34px}.wr.sm::before{content:"";position:absolute;inset:-8px -10px}.wr.sm .n{right:auto;left:20px;top:-6px;height:18px;min-width:18px;font-size:10px;line-height:15px;padding:0 4px}
.wr:hover,.wr:focus-visible{outline:3px solid var(--wr-gold-2);outline-offset:3px;border-radius:4px}
.wr-fly{position:fixed;z-index:61;width:46px;height:64px;pointer-events:none;filter:drop-shadow(0 8px 16px var(--wr-shadow));transition:transform 1.1s cubic-bezier(.3,.1,.2,1),opacity .3s}
.wr-big{position:fixed;z-index:81;left:50%;top:50%;width:180px;height:252px;margin:-126px 0 0 -90px;pointer-events:none;transition:transform .5s ease,opacity .35s ease .25s;filter:drop-shadow(0 20px 40px var(--wr-shadow))}
.wr-big.go{transform:translateY(-40px) scale(1.15);opacity:0}
@media (prefers-reduced-motion: reduce){.wr-fly,.wr-big{transition:none}}`;
  function style() { if (document.getElementById('wrCss')) return; const s = document.createElement('style'); s.id = 'wrCss'; s.textContent = css; document.head.appendChild(s); }
  /* ChatGPT's foil pack (John, 1 Jan): the small copy has a thicker orbit line so it still shows at 46 x 64 */
  const pack = (cls, big) => `<img class="pk ${cls || ''}" src="img/wrap/foil-pack${big ? '' : '-small'}.webp" alt="" aria-hidden="true" draggable="false">`;
  let tgt = null;
  /* on the album: tucked into its top right corner. On a button (phones, where no album shows): a small one on the button's top right corner, clear of its words */
  const small = t => !t.matches('[data-album]');
  function where(t) { const r = t.getBoundingClientRect(); return small(t) ? { x: r.right - 16, y: Math.max(8, r.top - 12) } : { x: r.right - 46 - Math.min(14, r.width * .1), y: r.top + Math.min(14, r.height * .1) }; }
  function show(t) {
    style(); if (t) tgt = t;
    { const r = get(); if (r.fly && r.fly.length && tgt && document.contains(tgt) && tgt.getClientRects().length) { delete r.fly; put(r); if (!RM()) { const e = document.getElementById('wrPile'); if (e) e.remove(); fly(() => show()); return; } } } let el = document.getElementById('wrPile'); const ids = all();
    if (!ids.length || !tgt || !document.contains(tgt) || !tgt.getClientRects().length) { if (el) el.remove(); return; }
    if (!el) { el = document.createElement('button'); el.id = 'wrPile'; el.className = 'wr'; el.type = 'button'; el.onclick = e => { e.stopPropagation(); open(); }; document.body.appendChild(el); }
    el.classList.toggle('sm', small(tgt)); el.innerHTML = (ids.length > 1 ? pack('pk2') : '') + pack() + `<span class="n">${ids.length > 1 ? ids.length : 'New'}</span>`;
    el.setAttribute('aria-label', ids.length > 1 ? ids.length + ' new cards, wrapped. Open one' : 'A new card, wrapped. Open it');
    el.title = ids.length > 1 ? ids.length + ' new cards' : 'A new card';
    const p = where(tgt); el.style.left = p.x + 'px'; el.style.top = p.y + 'px';
  }
  function arrive(id, t, o) {
    style(); if (o && o.replay) { if (!TEMP.includes(id)) TEMP.push(id); } else { const r = get(); if (!r.ids.includes(id)) { r.ids.push(id); if (!t) r.fly = (r.fly || []).concat(id); put(r); } }
    if (!t) return; tgt = t; if (RM()) { show(); return; }
    fly(() => show());
  }
  function fly(done) {
    const f = document.createElement('div'); f.className = 'wr-fly'; f.innerHTML = pack();
    f.style.left = (innerWidth / 2 - 23) + 'px'; f.style.top = (innerHeight + 20) + 'px'; document.body.appendChild(f);
    const p = where(tgt);
    requestAnimationFrame(() => requestAnimationFrame(() => { f.style.transform = `translate(${p.x - (innerWidth / 2 - 23)}px,${p.y - innerHeight - 20}px) rotate(-8deg)`; }));
    setTimeout(() => { f.remove(); done(); }, 1150);
  }
  function open(o) {
    o = o || {}; const id = all()[0]; if (!id) return false;
    const k = TEMP.indexOf(id); if (k >= 0) TEMP.splice(k, 1); const r = get(); if (r.ids.includes(id)) { r.ids = r.ids.filter(i => i !== id); put(r); } show(); style();
    const b = document.createElement('div'); b.className = 'wr-big'; b.innerHTML = pack('', true); document.body.appendChild(b);
    const go = () => { b.remove(); if (window.LK_MOMENTS) LK_MOMENTS.card(id, { onDone: () => { show(); if (o.onDone) o.onDone(); } }); };
    if (RM()) { go(); return true; }
    requestAnimationFrame(() => requestAnimationFrame(() => b.classList.add('go'))); setTimeout(go, 520); return true;
  }
  addEventListener('resize', () => show()); addEventListener('scroll', () => show(), true);
  window.LK_WRAPPED = { ALL: true, arrive, show, open, waiting: all };
})();
