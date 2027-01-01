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
.wr.sm{width:18px;height:26px;filter:drop-shadow(0 0 0 transparent)}.wr.sm::before{content:"";position:absolute;inset:-8px -10px}.wr.sm .n{right:auto;left:20px;top:-6px;height:18px;min-width:18px;font-size:10px;line-height:15px;padding:0 4px}
.wr:hover,.wr:focus-visible{outline:3px solid var(--wr-gold-2);outline-offset:3px;border-radius:4px}
.wr.ent{pointer-events:none}
@keyframes wrRise{from{transform:translateY(var(--d));clip-path:inset(0 0 var(--d) 0)}to{transform:none;clip-path:inset(0 0 0 0)}}
@keyframes wrDrop{0%{transform:translateY(calc((var(--h) + var(--d)) * -1));clip-path:inset(var(--h) 0 0 0)}100%{transform:none;clip-path:inset(0 0 0 0)}}
@keyframes wrLand{0%{transform:none}35%{transform:translateY(1px) scaleY(.95)}100%{transform:none}}
@keyframes wrLit{from{filter:brightness(.2) drop-shadow(0 4px 8px var(--wr-shadow))}to{filter:brightness(1) drop-shadow(0 4px 8px var(--wr-shadow))}}
.wr-glow,.wr-lamp,.wr-glint,.wr-slot{position:fixed;pointer-events:none;z-index:59!important}.wr-glint,.wr-slot{z-index:60!important}
.wr-glow{border-radius:50%;background:radial-gradient(ellipse at 50% 50%,var(--wr-edge) 0,transparent 70%);opacity:0;animation:wrGlow 1.6s ease both}
@keyframes wrGlow{0%{opacity:0}30%{opacity:.9}100%{opacity:0}}
.wr-lamp{background:radial-gradient(ellipse at 50% 8%,var(--wr-edge) 0,transparent 62%);opacity:0;animation:wrLamp 2s ease both}
@keyframes wrLamp{0%{opacity:0}30%{opacity:.8}100%{opacity:0}}
.wr-glint{z-index:61;-webkit-mask:url(img/wrap/foil-pack-small.webp) 0 0/100% 100%;mask:url(img/wrap/foil-pack-small.webp) 0 0/100% 100%;background:linear-gradient(110deg,transparent 44%,var(--wr-edge) 50%,transparent 56%) -160% 0/260% 100% no-repeat;mix-blend-mode:screen}
.wr-glint.go{transition:background-position 1.1s ease-in-out;background-position:160% 0}
.wr-slot{z-index:61;border-radius:2px;background:var(--wr-back-2);box-shadow:inset 0 1px 2px var(--wr-shadow),0 1px 0 var(--wr-edge);transition:opacity .5s ease}
.wr-slot.shut{opacity:0}
.wr-fly{position:fixed;z-index:61;width:46px;height:64px;pointer-events:none;filter:drop-shadow(0 8px 16px var(--wr-shadow));transition:transform 1.1s cubic-bezier(.3,.1,.2,1),opacity .3s}
.wr-big{position:fixed;z-index:81;left:50%;top:50%;width:180px;height:252px;margin:-126px 0 0 -90px;pointer-events:none;transition:transform .5s ease,opacity .35s ease .25s;filter:drop-shadow(0 20px 40px var(--wr-shadow))}
.wr-big.go{transform:translateY(-40px) scale(1.15);opacity:0}
.wr.fl{filter:drop-shadow(0 18px 24px var(--wr-shadow))}.wr.fl .pk{animation:wrBob 6s ease-in-out infinite}
@keyframes wrBob{0%,100%{transform:translateY(-4px) rotate(-1deg)}50%{transform:translateY(4px) rotate(1deg)}}
.wr.fl::after{content:"";position:absolute;left:-30%;right:-30%;top:-18%;bottom:-18%;z-index:-1;border-radius:50%;background:radial-gradient(closest-side,var(--wr-shade),transparent);pointer-events:none}
.wr.fl .n,.wr.bd .n{display:none}
.wr-dim{position:fixed;inset:0;z-index:59;background:var(--wr-shade);opacity:0;pointer-events:none;transition:opacity 1s ease}
.wr-dim.on{opacity:.55}
@keyframes wrFloatIn{from{opacity:0;transform:scale(.9)}to{opacity:1;transform:none}}
.wr.bd{left:0!important;top:0!important;transform-origin:0 0;filter:drop-shadow(0 2px 2px var(--wr-shadow))}
.wr.bd:hover,.wr.bd:focus-visible{outline:0;filter:drop-shadow(0 0 4px var(--wr-gold-2)) drop-shadow(0 2px 2px var(--wr-shadow))}
@media (prefers-reduced-motion: reduce){.wr-fly,.wr-big{transition:none}.wr.fl .pk{animation:none}}`;
  function style() { if (document.getElementById('wrCss')) return; const s = document.createElement('style'); s.id = 'wrCss'; s.textContent = css; document.head.appendChild(s); }
  /* ChatGPT's foil pack (John, 1 Jan): the small copy has a thicker orbit line so it still shows at 46 x 64 */
  const pack = (cls, big) => `<img class="pk ${cls || ''}" src="img/wrap/foil-pack${big ? '' : '-small'}.webp" alt="" aria-hidden="true" draggable="false">`;
  const MODE = () => ((location.search.match(/[?&]entrance=(float|binder)/) || [])[1] || '');
  let tgt = null;
  /* on the album: tucked into its top right corner. On the Collection button (ground Home, phones): a small pack in place of the button's card icon, clear of its word */
  const small = t => !t.matches('[data-album]');
  /* on the album the pack fits inside the album's height (at 1180 the album is only about 48 px tall) */
  const ph = t => Math.round(Math.min(64, t.getBoundingClientRect().height * .9));
  function where(t) { const r = t.getBoundingClientRect(); if (small(t)) return { x: r.left + (r.height - 18) / 2 - 2, y: r.top + (r.height - 26) / 2 }; const h = ph(t), w = Math.round(h * .715); return { x: r.right - w - Math.min(14, r.width * .1), y: r.top + (r.height - h) / 2, w, h }; }
  function show(t) {
    style(); if (t) tgt = t;
    { const r = get(); if (r.fly && r.fly.length && tgt && document.contains(tgt) && tgt.getClientRects().length) { delete r.fly; put(r); if (!RM()) { const e = document.getElementById('wrPile'); if (e) e.remove(); fly(() => show()); return; } } } let el = document.getElementById('wrPile'); const ids = all();
    if (!ids.length || !tgt || !document.contains(tgt) || !tgt.getClientRects().length) { if (el) el.remove(); return; }
    if (!el) { el = document.createElement('button'); el.id = 'wrPile'; el.className = 'wr'; el.type = 'button'; el.onclick = e => { e.stopPropagation(); open(); }; document.body.appendChild(el); }
    el.classList.toggle('sm', small(tgt)); el.innerHTML = (ids.length > 1 ? pack('pk2') : '') + pack('', !!MODE() && !small(tgt)) + (small(tgt) && ids.length < 2 ? '' : `<span class="n">${ids.length > 1 ? ids.length : 'New'}</span>`);
    el.setAttribute('aria-label', ids.length > 1 ? ids.length + ' new cards, wrapped. Open one' : 'A new card, wrapped. Open it');
    el.title = ids.length > 1 ? ids.length + ' new cards' : 'A new card';
    el.classList.remove('fl', 'bd'); el.style.transform = '';
    const win = MODE() === 'float' && document.querySelector('.hot.win'), wr = win && win.getBoundingClientRect();
    if (wr && wr.width && wr.bottom > 40 && wr.top < innerHeight - 40) {
      /* floating: hangs in the air in front of the window, facing us */
      const h = Math.round(wr.height * .78), w = Math.round(h * .715); el.classList.remove('sm'); el.classList.add('fl');
      Object.assign(el.style, { left: (wr.left + wr.width / 2 - w / 2) + 'px', top: (wr.top + wr.height / 2 - h / 2) + 'px', width: w + 'px', height: h + 'px' }); return;
    }
    const Q = MODE() === 'binder' && !small(tgt) && albumQuad(tgt);
    if (Q) {
      /* in the binder: lying on the open pages, in the album's own angle */
      el.classList.add('bd'); Object.assign(el.style, { width: '143px', height: '200px' }); el.style.transform = m3d(143, 200, Q); return;
    }
    const p = where(tgt); el.style.left = p.x + 'px'; el.style.top = p.y + 'px'; el.style.width = p.w ? p.w + 'px' : ''; el.style.height = p.h ? p.h + 'px' : '';
  }
  /* the album is drawn in the room's perspective: its corners come from its outline (drawn 1.12 times its size) */
  function albumQuad(t) {
    const pg = t.querySelector('polygon'); if (!pg) return null; const b = t.getBoundingClientRect();
    const sv = pg.ownerSVGElement, kx = b.width / (+sv.getAttribute('width') || b.width), ky = b.height / (+sv.getAttribute('height') || b.height);
    let P = pg.getAttribute('points').trim().split(/\s+/).map(s => s.split(',').map(Number)).map(([x, y]) => [b.left + x * kx, b.top + y * ky]); if (P.length !== 4) return null;
    const c = P.reduce((a, p) => [a[0] + p[0] / 4, a[1] + p[1] / 4], [0, 0]); P = P.map(([x, y]) => [c[0] + (x - c[0]) / 1.12, c[1] + (y - c[1]) / 1.12]);
    /* the pack covers the middle of the two pages: 82% of their height, in the plane of the album */
    const at = (u, v) => { const top = [P[0][0] + (P[1][0] - P[0][0]) * u, P[0][1] + (P[1][1] - P[0][1]) * u], bot = [P[3][0] + (P[2][0] - P[3][0]) * u, P[3][1] + (P[2][1] - P[3][1]) * u]; return [top[0] + (bot[0] - top[0]) * v, top[1] + (bot[1] - top[1]) * v]; };
    const hu = .15, v0 = .06, v1 = .94; return [at(.5 - hu, v0), at(.5 + hu, v0), at(.5 + hu, v1), at(.5 - hu, v1)].flat();
  }
  /* the projective map from a w x h box onto a quad (tl, tr, br, bl): a CSS matrix3d */
  function m3d(w, h, q) {
    const [x0, y0, x1, y1, x2, y2, x3, y3] = q;
    const dx1 = x1 - x2, dx2 = x3 - x2, dy1 = y1 - y2, dy2 = y3 - y2, sx = x0 - x1 + x2 - x3, sy = y0 - y1 + y2 - y3, den = dx1 * dy2 - dx2 * dy1;
    const g = (sx * dy2 - dx2 * sy) / den, hh = (dx1 * sy - sx * dy1) / den;
    const a = x1 - x0 + g * x1, b = x3 - x0 + hh * x3, d = y1 - y0 + g * y1, e = y3 - y0 + hh * y3;
    return `matrix3d(${a / w},${d / w},0,${g / w},${b / h},${e / h},0,${hh / h},0,0,1,0,${x0},${y0},0,1)`;
  }
  function arrive(id, t, o) {
    style(); if (o && o.replay) { if (!TEMP.includes(id)) TEMP.push(id); } else { const r = get(); if (!r.ids.includes(id)) { r.ids.push(id); if (!t) r.fly = (r.fly || []).concat(id); put(r); } }
    if (!t) return; tgt = t; if (RM()) { show(); return; }
    setTimeout(() => fly(() => show()), o && o.now ? 0 : 700);
  }
  /* the entrance happens at the album itself, never across the screen (John, 1 Jan). Three on trial, ?entrance=rise|lamp|drop
     (rise is the default); ?entrance=all plays the three one after another on the real Home. Each about 1.5 s, quiet. */
  /* ?pack=v2: ChatGPT's second opening (wrap-open-v2.js), a try-out until John says yes */
  const V2 = /[?&]pack=v2/.test(location.search); if (V2) { const s = document.createElement('script'); s.src = 'wrap-open-v2.js'; document.head.appendChild(s); }
  const ENT = (location.search.match(/[?&]entrance=(rise|lamp|drop|all|float|binder)/) || [])[1] || 'rise';
  function fly(done, kind) {
    show(); const el = document.getElementById('wrPile'); if (!el || RM()) { done(); return; }
    kind = kind || (ENT === 'all' ? 'rise' : ENT);
    const r = el.getBoundingClientRect(), H = r.height, fx = [];
    const add = (cls, css) => { const d = document.createElement('div'); d.className = cls; d.style.cssText = css; document.body.appendChild(d); fx.push(d); return d; };
    el.classList.add('ent'); const n = el.querySelector('.n'); if (n) n.style.opacity = '0';
    const end = () => { el.classList.remove('ent'); el.style.animation = ''; if (n) { n.style.transition = 'opacity .4s'; n.style.opacity = '1'; } fx.forEach(d => d.remove()); done(); };
    if (el.classList.contains('fl')) {
      /* it is simply there in the air: the room dims a little while it fades in, then comes back */
      const dm = add('wr-dim', ''); requestAnimationFrame(() => dm.classList.add('on'));
      el.style.animation = 'wrFloatIn 1.2s cubic-bezier(.2,.7,.2,1) .3s both'; setTimeout(() => dm.classList.remove('on'), 1900); setTimeout(end, 2900); return;
    }
    if (el.classList.contains('bd')) {
      /* it settles onto the open pages from just above them, and its shadow tightens as it lands */
      const Q = albumQuad(tgt), c = [0, 2, 4, 6].reduce((a, i) => [a[0] + Q[i] / 4, a[1] + Q[i + 1] / 4], [0, 0]), up = Q.map((v, i) => (i % 2 ? c[1] - 10 + (v - c[1]) * 1.08 : c[0] + (v - c[0]) * 1.08));
      el.style.transition = 'none'; el.style.transform = m3d(143, 200, up); el.style.opacity = '0'; el.style.filter = 'drop-shadow(0 12px 10px var(--wr-shadow))';
      requestAnimationFrame(() => requestAnimationFrame(() => { el.style.transition = 'transform .9s cubic-bezier(.3,.6,.3,1) .3s, opacity .5s ease .3s, filter .9s ease .3s'; el.style.transform = m3d(143, 200, Q); el.style.opacity = '1'; el.style.filter = ''; }));
      setTimeout(() => { el.style.transition = ''; end(); }, 1400); return;
    }
    if (kind === 'rise') {
      /* soft light opens between the pages, then the pack slides up out of the fold and settles */
      add('wr-glow', `left:${r.left - r.width * .25}px;top:${r.bottom - H * .3}px;width:${r.width * 1.5}px;height:${H * .4}px`);
      el.style.setProperty('--d', H + 'px'); el.style.animation = 'wrRise 1.1s cubic-bezier(.2,.75,.25,1) .35s both';
      setTimeout(end, 1700);
    } else if (kind === 'lamp') {
      /* a small lamp above the album comes on; the pack is there in the dark, lights up, and the foil catches one slow glint */
      add('wr-lamp', `left:${r.left + r.width / 2 - r.width * 1.1}px;top:${r.top - H * 1.3}px;width:${r.width * 2.2}px;height:${H * 2.6}px`);
      el.style.animation = 'wrLit 1s ease .2s both';
      const g = add('wr-glint', `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${H}px`);
      setTimeout(() => g.classList.add('go'), 900); setTimeout(end, 2100);
    } else {
      /* it drops a short way from a slot in the wall just above, and lands with a little weight */
      const d = H * .3, slot = add('wr-slot', `left:${r.left - 4}px;top:${r.top - d - 2}px;width:${r.width + 8}px;height:${Math.max(3, H * .07)}px`);
      el.style.setProperty('--d', d + 'px'); el.style.setProperty('--h', H + 'px'); el.style.setProperty('--k', (H / (H + d) * 100).toFixed(1) + '%'); el.style.animation = 'wrDrop .62s cubic-bezier(.55,0,.9,.45) .4s both, wrLand .32s ease-out 1.02s';
      setTimeout(() => slot.classList.add('shut'), 1100); setTimeout(end, 1700);
    }
  }
  function open(o) {
    o = o || {}; const id = all()[0]; if (!id) return false;
    const pile = document.getElementById('wrPile'); let from = pile ? pile.getBoundingClientRect() : null;
    if (from && pile.classList.contains('bd')) { const q = albumQuad(tgt); if (q) from = { left: from.left, top: from.top, width: from.width, height: from.height, quad: q }; }
    const k = TEMP.indexOf(id); if (k >= 0) TEMP.splice(k, 1); const r = get(); if (r.ids.includes(id)) { r.ids = r.ids.filter(i => i !== id); put(r); } show(); style();
    play(id, from, () => { show(); if (o.onDone) o.onDone(); });
    return true;
  }

  /* ---- opening the pack (John, 1 Jan: "now we need an opening animation"). It lifts off the album to the middle, the student tears
     the crimped top off (drag along it, or click, tap, Enter or Space), the card slides out face down and turns over into the quote card.
     Skip (or Esc) goes straight to the card; with reduced motion the pack simply gives way to the card. ---- */
  const css2 = `.uw{position:fixed;inset:0;z-index:79;touch-action:none}
.uw::before{content:"";position:absolute;inset:0;background:var(--qc-veil);opacity:0;transition:opacity .45s ease}
.uw.in::before{opacity:1}
.uw-pk{position:fixed;left:50%;top:50%;width:var(--w);height:var(--h);margin:calc(var(--h) / -2) 0 0 calc(var(--w) / -2);transform-origin:50% 50%;transition:transform .7s cubic-bezier(.2,.8,.2,1);cursor:grab;outline:0}
.uw-pk:focus-visible .uw-body{filter:drop-shadow(0 0 0 var(--wr-gold-2)) drop-shadow(0 0 6px var(--wr-gold-2))}
.uw-pk.drag{cursor:grabbing}
.uw-pc{position:absolute;inset:0;background:url(img/wrap/foil-pack.webp) 0 0/100% 100% no-repeat}
.uw-body{clip-path:var(--cb);filter:drop-shadow(0 24px 40px var(--wr-shadow));transition:transform .8s cubic-bezier(.5,0,.75,.2),opacity .5s ease .3s}
.uw-top{clip-path:var(--ct);transform-origin:100% 10%;transition:transform .12s linear}
.uw-top.off{transition:transform .75s cubic-bezier(.2,.7,.3,1),opacity .6s ease .15s;opacity:0}
.uw-sheen{position:absolute;inset:0;clip-path:var(--cb);-webkit-mask:url(img/wrap/foil-pack.webp) 0 0/100% 100%;mask:url(img/wrap/foil-pack.webp) 0 0/100% 100%;
 background:linear-gradient(105deg,transparent 35%,var(--wr-edge) 48%,transparent 60%) -150% 0/250% 100% no-repeat;mix-blend-mode:screen;animation:uwSheen 2.6s ease-in-out .5s infinite}
@keyframes uwSheen{0%{background-position:-150% 0}55%,100%{background-position:250% 0}}
.uw-rip{position:absolute;left:3%;top:calc(var(--cut) - 2px);height:4px;width:calc(var(--t,0) * 94%);background:var(--wr-gold-2);box-shadow:0 0 10px var(--wr-gold-2),0 0 22px var(--wr-gold-3);border-radius:2px;pointer-events:none}
.uw-card{position:fixed;left:50%;top:50%;width:var(--cw);height:var(--ch);margin:calc(var(--ch) / -2) 0 0 calc(var(--cw) / -2);border-radius:14px;
 background:radial-gradient(ellipse at 50% 40%,var(--wr-back-0) 0,var(--wr-back-1) 60%,var(--wr-back-2) 100%);border:5px solid var(--wr-gold-1);box-shadow:inset 0 0 0 2px var(--wr-gold-0),0 20px 50px var(--wr-shadow);
 transition:transform .75s cubic-bezier(.2,.8,.2,1),clip-path .75s cubic-bezier(.2,.8,.2,1);display:flex;align-items:center;justify-content:center}
.uw-card::after{content:"";position:absolute;inset:12px;border:1.5px solid var(--wr-gold-1);border-radius:6px}
.uw-card img{width:44%;opacity:.9}
.uw-fleck{position:fixed;width:7px;height:4px;background:var(--wr-gold-2);border-radius:1px;pointer-events:none;transition:transform .9s cubic-bezier(.1,.7,.3,1),opacity .9s ease}
.uw-home{position:fixed;left:50%;top:50%;width:230px;height:322px;margin:-161px 0 0 -115px;z-index:79;border-radius:12px;background:var(--panel-solid);border:3px solid var(--wr-gold-1);pointer-events:none;transition:transform .6s cubic-bezier(.5,0,.3,1),opacity .6s ease}
.uw-skip{position:fixed;right:20px;bottom:20px;z-index:82}
@media (prefers-reduced-motion: reduce){.uw,.uw-pk,.uw-body,.uw-top,.uw-card{transition:none!important}.uw-sheen{animation:none}}`;
  /* the tear line: a ragged cut just below the crimped top (about 10.5% down the picture), the same points for both pieces */
  const CUT = 10.5, RAG = (() => { const p = []; for (let i = 0; i <= 24; i++) p.push([i / 24 * 100, CUT + (i % 2 ? .55 : -.45) + Math.sin(i * 2.3) * .35]); return p; })();
  const poly = pts => 'polygon(' + pts.map(([x, y]) => x.toFixed(2) + '% ' + y.toFixed(2) + '%').join(',') + ')';
  function play(id, from, done) {
    if (!document.getElementById('uwCss')) { const s = document.createElement('style'); s.id = 'uwCss'; s.textContent = css2; document.head.appendChild(s); }
    /* Done: the card goes back into the album (a small card flies to it), and focus returns there */
    const home = () => { const t = tgt && document.contains(tgt) ? tgt : null;
      if (t && !RM()) { const r = t.getBoundingClientRect(), c = document.createElement('div'); c.className = 'uw-home'; document.body.appendChild(c);
        requestAnimationFrame(() => requestAnimationFrame(() => { c.style.transform = `translate(${r.left + r.width / 2 - innerWidth / 2}px,${r.top + r.height / 2 - innerHeight / 2}px) scale(.12)`; c.style.opacity = '.2'; }));
        setTimeout(() => c.remove(), 700); }
      if (t) { try { t.focus({ preventScroll: true }); } catch (e) {} } done(); };
    const go = () => { if (window.LK_MOMENTS) LK_MOMENTS.card(id, { onDone: home }); else home(); };
    if (V2 && window.LK_OPEN_V2) { LK_OPEN_V2(id, from, go); return; }
    if (RM()) { go(); return; }
    const H = Math.min(innerHeight * .58, 420), W = H * 1043 / 1458, CW = Math.min(W * .9, innerWidth - 40), CH = CW * 1.4;
    const ov = document.createElement('div'); ov.className = 'uw';
    ov.innerHTML = `<div class="uw-card" style="--cw:${CW}px;--ch:${CH}px" aria-hidden="true"><img src="img/wrap/foil-pack-small.webp" alt="" style="visibility:hidden"></div>
      <div class="uw-pk" role="button" tabindex="0" aria-label="Tear open the pack" style="--w:${W}px;--h:${H}px;--cut:${CUT}%;--ct:${poly([[0, 0], [100, 0], ...RAG.slice().reverse()])};--cb:${poly([...RAG, [100, 100], [0, 100]])}">
       <div class="uw-pc uw-body"></div><div class="uw-sheen"></div><div class="uw-pc uw-top"></div><div class="uw-rip"></div></div>
      <button type="button" class="quiet uw-skip">Skip</button>`;
    document.body.appendChild(ov);
    const pk = ov.querySelector('.uw-pk'), top = ov.querySelector('.uw-top'), body = ov.querySelector('.uw-body'), sheen = ov.querySelector('.uw-sheen'), card = ov.querySelector('.uw-card'), T = [];
    const at = (ms, f) => T.push(setTimeout(f, ms));
    /* the card back carries a galaxy mark drawn in gold (the pack's orbit), not a word */
    card.querySelector('img').outerHTML = `<svg width="44%" viewBox="-40 -40 80 80" aria-hidden="true"><ellipse rx="34" ry="12" transform="rotate(-24)" fill="none" stroke="var(--wr-gold-2)" stroke-width="2.4"/><circle cx="14" cy="-2" r="6" fill="var(--wr-gold-2)"/></svg>`;
    /* the card waits inside the pack, its top just under the tear; anything below the pack's bottom edge is clipped off */
    const yTop0 = -.36 * H, place = (yTop, sc) => { const cy = yTop + CH / 2, hide = Math.max(0, yTop + CH - H / 2 + 6); card.style.transform = `translateY(${cy}px) scale(${sc})`; card.style.clipPath = `inset(0 0 ${hide}px 0 round 14px)`; };
    card.style.transition = 'none'; place(yTop0, 1); card.style.opacity = '0';
    /* lift: from the pile on the album to the middle */
    if (from) { const sx = from.width / W, dx = from.left + from.width / 2 - innerWidth / 2, dy = from.top + from.height / 2 - innerHeight / 2;
      pk.style.transition = 'none'; pk.style.transform = `translate(${dx}px,${dy}px) scale(${sx})`; }
    requestAnimationFrame(() => requestAnimationFrame(() => { ov.classList.add('in'); pk.style.transition = ''; pk.style.transform = 'rotate(-2deg)'; }));
    at(760, () => { pk.style.transition = 'transform 1.6s ease-in-out'; pk.style.transform = 'rotate(1.5deg)'; pk.focus({ preventScroll: true }); });
    let state = 'wait', t = 0, x0 = null, over = false;
    const setT = v => { t = Math.max(t, Math.min(1, v)); pk.style.setProperty('--t', t); top.style.transform = `translate(${t * 6}px,${-t * 10}px) rotate(${-t * 9}deg)`; };
    const flecks = () => { const r = pk.getBoundingClientRect(), y = r.top + r.height * CUT / 100;
      for (let i = 0; i < 12; i++) { const f = document.createElement('div'); f.className = 'uw-fleck'; f.style.left = (r.left + r.width * (.1 + .8 * i / 11)) + 'px'; f.style.top = y + 'px'; f.style.zIndex = 81; ov.appendChild(f);
        requestAnimationFrame(() => requestAnimationFrame(() => { f.style.transform = `translate(${(Math.sin(i * 7.1)) * 60}px,${-30 - (i * 37 % 70)}px) rotate(${i * 53}deg)`; f.style.opacity = '0'; })); } };
    function tear() {
      if (state !== 'wait') return; state = 'torn'; pk.classList.remove('drag');
      /* a click finishes the rip along the line before the strip comes away */
      const run = t < 1 ? Math.round((1 - t) * 260) : 0; const t0 = t, s0 = performance.now();
      const step = n => { const k = Math.min(1, (n - s0) / Math.max(1, run)); setT(t0 + (1 - t0) * k); if (k < 1) requestAnimationFrame(step); else off(); };
      requestAnimationFrame(step);
    }
    function off() {
      top.classList.add('off'); top.style.transform = 'translate(90px,-170px) rotate(-38deg)'; flecks(); pk.style.setProperty('--t', 0); sheen.style.display = 'none';
      pk.style.transition = 'transform .4s ease'; pk.style.transform = 'rotate(0deg)'; pk.style.cursor = 'default';
      /* the card rises out of the open top, the pack drops away below it */
      at(200, () => { card.style.opacity = '1'; card.style.transition = ''; place(yTop0 - .55 * H, 1); });
      at(900, () => { body.style.transform = `translateY(${innerHeight * .8}px) rotate(4deg)`; body.style.opacity = '0'; card.style.zIndex = 2; card.style.transform = `translateY(0) scale(${(Math.min(460, innerWidth - 40) / CW).toFixed(3)})`; card.style.clipPath = 'inset(0 0 0 0 round 14px)'; });
      at(1700, turn);
    }
    function turn() { if (over) return; card.style.transition = 'transform .32s cubic-bezier(.5,0,1,.5)'; card.style.transform = 'perspective(1200px) rotateY(90deg) scale(1.04)'; at(320, finish); }
    function finish() {
      if (over) return; over = true; T.forEach(clearTimeout); removeEventListener('keydown', key, true);
      go(); const q = [...document.querySelectorAll('.qk-ov')].pop(), qk = q && q.querySelector('.qk');
      if (q) { q.style.transition = 'none'; q.classList.add('in'); }
      if (qk) { qk.style.transition = 'none'; qk.style.transform = 'perspective(1200px) rotateY(-90deg)';
        requestAnimationFrame(() => requestAnimationFrame(() => { qk.style.transition = 'transform .38s cubic-bezier(0,.5,.5,1)'; qk.style.transform = 'perspective(1200px) rotateY(0deg)'; })); }
      ov.remove(); }
    const skip = () => { const blk = e => { if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); } }; addEventListener('keydown', blk, true); setTimeout(() => removeEventListener('keydown', blk, true), 450); finish(); };
    const key = e => { if (over) return; if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); skip(); } else if ((e.key === 'Enter' || e.key === ' ') && state === 'wait' && document.activeElement !== sk) { e.preventDefault(); tear(); }
      else if (e.key === 'Tab') { e.preventDefault(); (document.activeElement === sk ? pk : sk).focus(); } };
    addEventListener('keydown', key, true);
    const sk = ov.querySelector('.uw-skip'); sk.onclick = skip;
    pk.addEventListener('pointerdown', e => { if (state !== 'wait') return; x0 = e.clientX; pk.classList.add('drag'); pk.setPointerCapture(e.pointerId); });
    pk.addEventListener('pointermove', e => { if (x0 === null || state !== 'wait') return; const r = pk.getBoundingClientRect(); setT((e.clientX - r.left) / r.width); if (t > .92) tear(); });
    pk.addEventListener('pointerup', () => { if (state === 'wait') tear(); x0 = null; });
  }
  addEventListener('resize', () => show()); addEventListener('scroll', () => show(), true);
  /* ?unwrap=<moment id>: a link that shows the whole thing straight away (a pack lands on Home, then opens); it saves nothing */
  if (/[?&]entrance=all/.test(location.search)) setTimeout(function wait(n) { if (!tgt && n < 20) return setTimeout(() => wait(n + 1), 250);
    if (!TEMP.includes('doors')) TEMP.push('doors'); const K = ['rise', 'lamp', 'drop']; let i = 0;
    const next = () => { const el = document.getElementById('wrPile'); if (el) el.style.visibility = 'hidden'; setTimeout(() => { if (el) el.style.visibility = ''; fly(() => { if (++i < 3) setTimeout(next, 1600); }, K[i]); }, 700); };
    setTimeout(next, 300); }, 1500, 0);
  { const m = location.search.match(/[?&]unwrap=([\w-]+)/); if (m) setTimeout(function wait(n) { if (!tgt && n < 20) return setTimeout(() => wait(n + 1), 250); arrive(m[1], tgt, { replay: true }); setTimeout(() => open(), RM() ? 300 : MODE() ? 5200 : 1900); }, 1200, 0); }
  window.LK_WRAPPED = { ALL: true, arrive, show, open, waiting: all };
})();
