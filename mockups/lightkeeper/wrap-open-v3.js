/* ChatGPT's pack opening and its arrival (design-collaboration/briefs/2027-01-01-foil-card-wrapper-chatgpt/opening-v4/, timings.md,
   and opening-v3/arrival.md). John, 1 Jan 2027: "good enough for now" (to refine later). Built exactly as ChatGPT designed it:
   the pack appears floating in front of the ship's window, facing the student, and waits there for a click, tap or Enter.
   Then it opens in place: rear foil, the card (the real quote card on its front), front foil, one clock, the stage never moves.
   All sizes come from img/wrap/open3/meta.json (made by tools/art/pack-frames.py), so new frames swap straight in (the 1080 x 2400 stage runs down off the screen).
   wrapped.js uses LK_PACK3.geo() to place the waiting pack and LK_PACK3.open(id, go) to open it; go() opens the real card. */
(function () {
  const DIR = 'img/wrap/pack/';
  const css = `.pk3{position:fixed;inset:0;z-index:79}
.pk3::before{content:"";position:absolute;inset:0;background:var(--qc-veil);opacity:0;transition:opacity .6s ease}
.pk3.in::before{opacity:.6}.pk3.solid::before{transition:opacity .28s ease;opacity:1}.pk3.bare::before{transition:none;opacity:0}
.pk3-st{position:absolute;left:0;top:0;transform-origin:0 0;pointer-events:none}
.pk3-st canvas,.pk3-st svg{position:absolute;left:0;top:0;width:100%;height:100%}
.pk3-st polygon{fill:var(--o2-edge)}
.pk3-card{position:absolute;left:0;top:0;width:470px;height:658px;transform-origin:0 0;backface-visibility:hidden;visibility:hidden}
.pk3-back{background:url(img/wrap/pack/card-back.webp) 0 0/100% 100%}
.pk3-front{overflow:hidden;border-radius:18px}
/* the quote card's own look, copied from moments.js (it adds its styles only when a card first opens) */
.pk3-front .qk{width:min(460px,100%);max-height:calc(100vh - 40px);display:flex;flex-direction:column;border-radius:18px;overflow:hidden;background:var(--panel-solid);border:1px solid var(--edge2);box-shadow:0 20px 60px var(--qc-shadow);transform:translateY(14px) scale(.97);transition:transform .6s cubic-bezier(.2,.8,.2,1)}
.pk3-front .qk .pic{flex:0 0 auto;aspect-ratio:5/3;max-height:40vh;background:center/cover no-repeat}
.pk3-front .qk .body{padding:20px 24px 8px;overflow:auto}
.pk3-front .qk .kick{font:700 var(--fs-cap) var(--font-body);color:var(--mut);margin:0 0 8px}
.pk3-front .qk blockquote{margin:0;font:italic 400 22px/1.4 var(--font-quote);color:var(--ink)}
.pk3-front .qk.long blockquote{font-size:18px;line-height:1.42}
.pk3-front .qk.long .pic{max-height:26vh}
.pk3-front .qk cite{display:block;margin-top:12px;font:600 var(--fs-small) var(--font-body);font-style:normal;color:var(--mut)}
.pk3-front .qk .credit{margin:8px 0 0;font:500 var(--fs-cap)/1.4 var(--font-body);color:var(--dim)}
.pk3-front .qk{max-height:none;transform-origin:0 0;transition:none;box-shadow:none}
.pk3-front .qk .pic{max-height:none}
.pk3-skip{position:fixed;right:20px;bottom:20px;z-index:82}
.wr.p3w{filter:none}.wr.p3w img{position:absolute;max-width:none;pointer-events:none}
.wr.p3w:hover,.wr.p3w:focus-visible{outline:3px solid var(--wr-gold-2);outline-offset:6px;border-radius:10px}
@keyframes p3In{0%{opacity:0;transform:translateY(var(--p3y)) scale(.79)}37.6%{opacity:1}100%{opacity:1;transform:none}}
.wr.p3w.arr{animation:p3In .93s cubic-bezier(.2,.7,.25,1) both}`;
  let META = null, FR = null, SZ = 0;
  const meta = fetch(DIR + 'meta.json').then(r => r.json()).then(j => (META = j)).catch(() => null);
  const size = () => (Math.min(innerWidth, innerHeight) < 600 ? 480 : 720);
  function load() {
    const s = size(); if (FR && SZ === s) return FR; SZ = s;
    const img = n => { const im = new Image(); im.decoding = 'async'; im.src = DIR + n; return im; };
    const p = meta.then(m => { if (!m) return []; const r = [], f = []; for (let i = 0; i < m.n; i++) { const k = String(i).padStart(3, '0'); r.push(img(`${s}/r${k}.webp`)); f.push(img(`${s}/f${k}.webp`)); } FR.r = r; FR.f = f;
      return Promise.all(r.slice(0, 45).concat(f.slice(0, 45)).map(im => im.complete ? 0 : new Promise(ok => { im.onload = im.onerror = ok; }))); });
    FR = { r: [], f: [], ready: p }; return FR;
  }
  /* arrival.md: anchored to the window's centre; stage (the 1080 width) = 86% of the glass height / 0.58, at most 65% of the
     room's height and 85% of the screen's width; the pack's centre (540, 555) on the window's centre; kept on screen so the
     card is never cut off */
  function geo() {
    const win = document.querySelector('.hot.win'), r = win && win.getBoundingClientRect(); if (!META || !r || !r.width || r.bottom < 60 || r.top > innerHeight - 60) return null;
    const bar = document.getElementById('top'), top = Math.max(8, bar ? bar.getBoundingClientRect().bottom + 8 : 8);
    const [px, py, pw, ph] = META.pack, [y0, y1] = META.cardY, cx = px + pw / 2, cy = py + ph / 2;
    let S = Math.min(.86 * r.height / .58, .65 * innerHeight, .85 * innerWidth) / 1080;
    S = Math.min(S, (innerHeight - 8 - top) / (y1 - y0));   /* the card's whole path fits between the top menu and the screen's bottom */
    const L = r.left + r.width / 2 - cx * S; let T = r.top + r.height / 2 - cy * S;
    T = Math.max(T, top - y0 * S); T = Math.min(T, innerHeight - 8 - y1 * S);
    return { S, L, T, pack: { left: L + px * S, top: T + py * S, width: pw * S, height: ph * S } };
  }
  /* the waiting pack: ChatGPT's first frame, at exactly the place and size the opening starts from */
  function hold(el, arrive) {
    style(); const g = geo(); if (!g) return false; load();
    el.className = 'wr p3w' + (arrive ? ' arr' : ''); el.innerHTML = `<img src="${DIR}hold.webp" alt="" draggable="false" style="left:${-META.pack[0] * g.S}px;top:${-META.pack[1] * g.S}px;width:${META.w * g.S}px;height:${META.h * g.S}px">`;
    Object.assign(el.style, { left: g.pack.left + 'px', top: g.pack.top + 'px', width: g.pack.width + 'px', height: g.pack.height + 'px', transformOrigin: '50% 50%' });
    el.style.setProperty('--p3y', (.0375 * META.w * g.S) + 'px'); return true;
  }
  function style() { if (document.getElementById('p3Css')) return; const s = document.createElement('style'); s.id = 'p3Css'; s.textContent = css; document.head.appendChild(s);
    if (!document.querySelector('link[href*="Source+Serif"]')) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@1,8..60,400&display=swap'; document.head.appendChild(l); } }
  function m3d(w, h, q) {
    const [x0, y0, x1, y1, x2, y2, x3, y3] = q;
    const dx1 = x1 - x2, dx2 = x3 - x2, dy1 = y1 - y2, dy2 = y3 - y2, sx = x0 - x1 + x2 - x3, sy = y0 - y1 + y2 - y3, den = dx1 * dy2 - dx2 * dy1;
    const g = (sx * dy2 - dx2 * sy) / den, hh = (dx1 * sy - sx * dy1) / den;
    const a = x1 - x0 + g * x1, b = x3 - x0 + hh * x3, d = y1 - y0 + g * y1, e = y3 - y0 + hh * y3;
    return `matrix3d(${a / w},${d / w},0,${g / w},${b / h},${e / h},0,${hh / h},0,0,1,0,${x0},${y0},0,1)`;
  }
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function open(id, go) {
    style(); const g = geo(); if (!g || matchMedia('(prefers-reduced-motion: reduce)').matches) { go(); return; }
    const L = load(), M = META, Q = window.LK_MOMENTS && LK_MOMENTS.quote(id), mo = window.LK_MOMENTS && LK_MOMENTS.list().find(x => x.id === id);
    const ov = document.createElement('div'); ov.className = 'pk3';
    ov.innerHTML = `<div class="pk3-st" style="width:${M.w}px;height:${M.h}px;transform:translate(${g.L}px,${g.T}px) scale(${g.S})"><canvas class="r" width="${M.w}" height="${M.h}"></canvas><svg viewBox="0 0 ${M.w} ${M.h}" aria-hidden="true"></svg>
      <div class="pk3-card pk3-back" aria-hidden="true"></div><div class="pk3-card pk3-front" aria-hidden="true">${Q ? `<div class="qk${Q.q.length > 300 ? ' long' : ''}">${Q.img ? `<div class="pic" style="background-image:url('${esc(Q.img)}')${Q.pos ? ';background-position:' + esc(Q.pos) : ''}"></div>` : ''}<div class="body"><p class="kick">${esc(mo ? mo.n : '')}</p><blockquote>“${esc(Q.q)}”</blockquote><cite>${esc(Q.who)}${Q.src ? ', ' + esc(Q.src) : ''}</cite>${Q.img && Q.credit ? `<p class="credit">${esc(Q.credit)}</p>` : ''}</div></div>` : ''}</div>
      <canvas class="f" width="${M.w}" height="${M.h}"></canvas></div><button type="button" class="quiet pk3-skip">Skip</button>`;
    document.body.appendChild(ov);
    /* the card's front is the real quote card, laid out at the real card's width so its words wrap the same, then scaled onto the face */
    const RW = Math.min(460, innerWidth - 40), fk = ov.querySelector('.pk3-front .qk');
    if (fk) Object.assign(fk.style, { width: RW + 'px', height: (658 * RW / 470) + 'px', maxHeight: 'none', transform: `scale(${470 / RW})`, transformOrigin: '0 0', transition: 'none', boxShadow: 'none' });
    const st = ov.querySelector('.pk3-st'), [cr, cf] = ov.querySelectorAll('canvas'), xr = cr.getContext('2d'), xf = cf.getContext('2d'), back = ov.querySelector('.pk3-back'), front = ov.querySelector('.pk3-front'), edge = ov.querySelector('svg'), sk = ov.querySelector('.pk3-skip');
    let over = false, raf = 0, frame = -1;
    const paint = (cx, im) => { if (im && im.complete && im.naturalWidth) { cx.clearRect(0, 0, M.w, M.h); cx.drawImage(im, 0, 0, M.w, M.h); } };
    /* the stage's bottom must be at or below the screen's bottom for the wrapper to leave the scene (timings.md). Where it isn't
       (phones, short windows), the empty wrapper is carried the rest of the way down once the card is clear of it (frame 88 on). */
    const reach = () => { const h = geo(); return h ? Math.max(0, (innerHeight + 40 - (h.T + M.h * h.S)) / h.S) : 0; };
    const fall = n => { const k = Math.max(0, Math.min(1, (n - 88) / 30)), y = reach() * k * k; cr.style.transform = cf.style.transform = y ? `translateY(${y}px)` : ''; };
    const draw = n => { frame = n; paint(xr, L.r[n]); paint(xf, L.f[n]); fall(n); const c = M.cards[n];
      if (!c) { back.style.visibility = front.style.visibility = 'hidden'; edge.innerHTML = ''; return; }
      const [isF, q, br, eq] = c, el = isF ? front : back; (isF ? back : front).style.visibility = 'hidden'; edge.innerHTML = eq.map(p => `<polygon points="${p.join(' ')}"/>`).join('');
      if (Math.min(Math.hypot(q[2] - q[0], q[3] - q[1]), Math.hypot(q[4] - q[6], q[5] - q[7])) < 12) { el.style.visibility = 'hidden'; return; }
      el.style.visibility = 'visible'; el.style.transform = m3d(470, 658, q); el.style.filter = br < .999 ? `brightness(${br})` : ''; };
    const key = e => { if (over) return; if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); finish(); } else if (e.key === 'Tab') { e.preventDefault(); sk.focus(); } };
    const finish = () => { if (over) return; over = true; cancelAnimationFrame(raf); removeEventListener('keydown', key, true); removeEventListener('resize', moved);
      ov.classList.add('solid'); setTimeout(swap, 280); };
    const swap = () => {
      const blk = e => { if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); } }; addEventListener('keydown', blk, true); setTimeout(() => removeEventListener('keydown', blk, true), 450);
      const fr = front.style.visibility === 'visible' && front.getBoundingClientRect();
      go(); const q = [...document.querySelectorAll('.qk-ov')].pop();
      if (!q) { ov.remove(); return; }
      q.style.transition = 'none'; q.classList.add('in'); ov.classList.add('bare'); const k = q.querySelector('.qk');
      /* the real card starts exactly over the turned card, then comes forward to its own place and size */
      if (k && fr) { k.style.transition = 'none'; const kr = k.getBoundingClientRect(), s = fr.width / kr.width;
        k.style.transformOrigin = '0 0'; k.style.transform = `translate(${fr.left - kr.left}px,${fr.top - kr.top}px) scale(${s})`;
        ov.querySelector('.pk3-st').style.visibility = 'hidden';
        requestAnimationFrame(() => requestAnimationFrame(() => { k.style.transition = 'transform .6s cubic-bezier(.3,.1,.2,1)'; k.style.transform = 'none'; })); }
      else if (k) { st.style.transition = 'opacity .35s ease'; st.style.opacity = '0'; k.style.transition = 'none'; k.style.opacity = '0'; requestAnimationFrame(() => requestAnimationFrame(() => { k.style.transition = 'opacity .4s ease'; k.style.opacity = '1'; })); }
      setTimeout(() => { if (k) { k.style.transition = ''; k.style.transform = ''; k.style.transformOrigin = ''; } ov.remove(); }, 650); };
    addEventListener('keydown', key, true); sk.onclick = finish;
    draw(0); requestAnimationFrame(() => ov.classList.add('in'));
    /* one clock; if the frames aren't in yet the pack simply waits, and after 12 s it goes straight to the card */
    let started = false; const giveUp = setTimeout(() => { if (!started) finish(); }, 12000);
    const moved = () => { const h = geo(); if (h) st.style.transform = `translate(${h.L}px,${h.T}px) scale(${h.S})`; }; addEventListener('resize', moved);
    L.ready.then(() => { if (over) return; started = true; clearTimeout(giveUp); draw(0); const t0 = performance.now();
      let t1 = t0, last = t0; const ok = i => { const a = L.r[i], b = L.f[i]; return a && b && a.complete && b.complete; };
      const tick = now => { if (over) return; let n = Math.min(M.n - 1, Math.floor((now - t1) * M.fps / 1000)); if (n > frame && !ok(n)) { t1 += now - last; n = frame; } last = now; if (n !== frame) draw(n); if (n >= M.n - 1) { setTimeout(finish, 500); return; } raf = requestAnimationFrame(tick); };
      raf = requestAnimationFrame(tick); });
    sk.focus({ preventScroll: true });
  }
  window.LK_PACK3 = { geo, hold, open, ready: meta };
})();
