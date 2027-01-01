/* ChatGPT's pack opening (design-collaboration/briefs/2027-01-01-foil-card-wrapper-chatgpt/opening-v4/, timings.md), fitted in by us.
   John, 1 Jan 2027: "good enough for now" (to refine later); the card can't hover in the middle of the screen: it rests on the album's
   stand at the book's angle, and opening it is full size, with the card already at its reading size before it turns (no zoom after).
   The waiting pack lies on the album's right-hand page (LK_PACK3.rest); on a click it lifts, turns to face us and grows to full size
   in the centre, then ChatGPT's frames play there: rear foil, the card (the real quote card on its front), front foil, one clock.
   All sizes come from img/wrap/pack/meta.json (tools/art/pack-frames.py), so new frames swap straight in. */
(function () {
  const DIR = 'img/wrap/pack/';
  const css = `.pkx{position:fixed;inset:0;z-index:79}
.pkx::before{content:"";position:absolute;inset:0;background:var(--qc-veil);opacity:0;transition:opacity .6s ease}
.pkx.in::before{opacity:.6}.pkx.solid::before{transition:opacity .28s ease;opacity:1}.pkx.bare::before{transition:none;opacity:0}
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
.wr.pk3w{filter:none;transform-origin:0 0}.wr.pk3w img{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.wr.pk3w .sh{position:absolute;left:6%;right:-2%;top:8%;bottom:-3%;border-radius:6%;background:var(--wr-shadow);filter:blur(14px);opacity:.75}
.wr.pk3w:hover img,.wr.pk3w:focus-visible img{filter:brightness(1.18)}.wr.pk3w:focus-visible{outline:0}
.wr.pk3w:focus-visible .sh{background:var(--wr-gold-2);opacity:.9}
.wr.pk3w.arr{transition:opacity .5s ease}.wr.pk3w.arr.pre{opacity:0}`;
  let META = null, FR = null, SZ = 0;
  const meta = fetch(DIR + 'meta.json').then(r => r.json()).then(j => (META = j)).catch(() => null);
  const size = () => (Math.min(innerWidth, innerHeight) < 600 ? 720 : 1080);
  function load() {
    const s = size(); if (FR && SZ === s) return FR; SZ = s;
    const img = n => { const im = new Image(); im.decoding = 'async'; im.src = DIR + n; return im; };
    let one; const p0 = new Promise(ok => (one = ok)); setTimeout(() => one(), 4000);
    const p = meta.then(m => { if (!m) { one(); return []; } const r = [img(`${s}/r000.webp`)], f = [img(`${s}/f000.webp`)]; for (let i = 1; i < m.n; i++) { const k = String(i).padStart(3, '0'); r.push(img(`${s}/r${k}.webp`)); f.push(img(`${s}/f${k}.webp`)); } FR.r = r; FR.f = f; Promise.all([r[0], f[0]].map(im => im.complete ? 0 : new Promise(ok => { im.onload = im.onerror = ok; }))).then(() => one());
      return Promise.all(r.slice(0, 45).concat(f.slice(0, 45)).map(im => im.complete ? 0 : new Promise(ok => { im.onload = im.onerror = ok; }))); });
    FR = { r: [], f: [], ready: p, first: p0 }; return FR;
  }
  /* full size: the card's last position lands on the real card (same width, centred), kept on screen for its whole path */
  const RWf = () => Math.min(460, innerWidth - 40);
  function geo() {
    if (!META) return null; const last = [...META.cards].reverse().find(c => c && c[0]), q = last[1];
    const fw = q[2] - q[0], fx = (q[0] + q[2]) / 2, fy = (q[1] + q[5]) / 2, [y0, y1] = META.cardY;
    const fh = q[5] - q[1], S = Math.min(RWf() / fw, (innerHeight - 40) / fh);
    const L = innerWidth / 2 - fx * S, T = innerHeight / 2 - fy * S;
    /* while the card slides out it rides higher than where it ends: the view follows it up, gently, so it is never cut off at the top */
    const need = META.cards.map(c => (c ? Math.max(T, 8 - Math.min(c[1][1], c[1][3]) * S) : T));
    const Tm = need.map((_, i) => Math.max(...need.slice(Math.max(0, i - 12), i + 13)));
    const Tn = Tm.map((_, i) => { const a = Tm.slice(Math.max(0, i - 10), i + 11); return a.reduce((x, y) => x + y, 0) / a.length; });
    return { S, L, T, Tn };
  }
  /* waiting: ChatGPT's sealed pack lying on the album's right-hand page, in the album's own perspective (its corners come from
     the album's outline, which is drawn 1.12 times its size), with a soft contact shadow under it */
  function albumQuad(t) {
    const pg = t && t.querySelector && t.querySelector('polygon'); if (!pg) return null; const b = t.getBoundingClientRect(), sv = pg.ownerSVGElement;
    const kx = b.width / (+sv.getAttribute('width') || b.width), ky = b.height / (+sv.getAttribute('height') || b.height);
    let P = pg.getAttribute('points').trim().split(/\s+/).map(s => s.split(',').map(Number)).map(([x, y]) => [b.left + x * kx, b.top + y * ky]); if (P.length !== 4) return null;
    const c = P.reduce((a, p) => [a[0] + p[0] / 4, a[1] + p[1] / 4], [0, 0]); P = P.map(([x, y]) => [c[0] + (x - c[0]) / 1.12, c[1] + (y - c[1]) / 1.12]);
    const at = (u, v) => { const a = [P[0][0] + (P[1][0] - P[0][0]) * u, P[0][1] + (P[1][1] - P[0][1]) * u], z = [P[3][0] + (P[2][0] - P[3][0]) * u, P[3][1] + (P[2][1] - P[3][1]) * u]; return [a[0] + (z[0] - a[0]) * v, a[1] + (z[1] - a[1]) * v]; };
    const u0 = .62, u1 = .88, v0 = .1, v1 = .9; return [at(u0, v0), at(u1, v0), at(u1, v1), at(u0, v1)].flat();
  }
  const HW = () => META.pack[2] + 16, HH = () => META.pack[3] + 16;   /* hold.webp = the pack's box plus 8 px all round */
  function rest(el, t) {
    style(); const Q = META && albumQuad(t); if (!Q) return false; load();
    const w = HW(), h = HH(); el.className = 'wr pk3w'; el.innerHTML = `<span class="sh"></span><img src="${DIR}hold.webp" alt="" draggable="false">`;
    Object.assign(el.style, { left: '0px', top: '0px', width: w + 'px', height: h + 'px', transform: m3d(w, h, Q) }); el._q = Q; return true;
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
  function open(id, go, from) {
    style(); const g = geo(); if (!g || matchMedia('(prefers-reduced-motion: reduce)').matches) { go(); return; }
    const L = load(), M = META, Q = window.LK_MOMENTS && LK_MOMENTS.quote(id), mo = window.LK_MOMENTS && LK_MOMENTS.list().find(x => x.id === id);
    const ov = document.createElement('div'); ov.className = 'pkx';
    ov.innerHTML = `<div class="pk3-st" style="width:${M.w}px;height:${M.h}px;transform:translate(${g.L}px,${g.T}px) scale(${g.S})"><canvas class="r" width="${M.w}" height="${M.h}"></canvas><svg viewBox="0 0 ${M.w} ${M.h}" aria-hidden="true"></svg>
      <div class="pk3-card pk3-back" aria-hidden="true"></div><div class="pk3-card pk3-front" aria-hidden="true">${Q ? `<div class="qk${Q.q.length > 300 ? ' long' : ''}">${Q.img ? `<div class="pic" style="background-image:url('${esc(Q.img)}')${Q.pos ? ';background-position:' + esc(Q.pos) : ''}"></div>` : ''}<div class="body"><p class="kick">${esc(mo ? mo.n : '')}</p><blockquote>“${esc(Q.q)}”</blockquote><cite>${esc(Q.who)}${Q.yr ? ', ' + esc(Q.yr) : Q.src ? ', ' + esc(Q.src) : ''}</cite>${Q.img && Q.credit ? `<p class="credit">${esc(Q.credit)}</p>` : ''}</div></div>` : ''}</div>
      <canvas class="f" width="${M.w}" height="${M.h}"></canvas></div><button type="button" class="quiet pk3-skip">Skip</button>`;
    document.body.appendChild(ov);
    /* the card's front is the real quote card, laid out at the real card's width so its words wrap the same, then scaled onto the face */
    const RW = RWf(), fk = ov.querySelector('.pk3-front .qk');
    if (fk) Object.assign(fk.style, { width: RW + 'px', height: (658 * RW / 470) + 'px', maxHeight: 'none', transform: `scale(${470 / RW})`, transformOrigin: '0 0', transition: 'none', boxShadow: 'none' });
    const st = ov.querySelector('.pk3-st'), [cr, cf] = ov.querySelectorAll('canvas'), xr = cr.getContext('2d'), xf = cf.getContext('2d'), back = ov.querySelector('.pk3-back'), front = ov.querySelector('.pk3-front'), edge = ov.querySelector('svg'), sk = ov.querySelector('.pk3-skip');
    let over = false, raf = 0, frame = -1, liftDone = false;
    const paint = (cx, im) => { if (im && im.complete && im.naturalWidth) { cx.clearRect(0, 0, M.w, M.h); cx.drawImage(im, 0, 0, M.w, M.h); } };
    /* the stage's bottom must be at or below the screen's bottom for the wrapper to leave the scene (timings.md). Where it isn't
       (phones, short windows), the empty wrapper is carried the rest of the way down once the card is clear of it (frame 88 on). */
    const reach = () => Math.max(0, (innerHeight + 40 - (g.T + M.h * g.S)) / g.S);
    const fall = n => { const k = Math.max(0, Math.min(1, (n - 88) / 30)), y = reach() * k * k; cr.style.transform = cf.style.transform = y ? `translateY(${y}px)` : ''; };
    const draw = n => { frame = n; paint(xr, L.r[n]); paint(xf, L.f[n]); fall(n); if (liftDone) st.style.transform = `translate(${g.L}px,${g.Tn[n]}px) scale(${g.S})`; const c = M.cards[n];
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
      /* the real card takes the turned card's exact place and size: no zoom after the turn */
      if (k && fr) { k.style.transition = 'none'; const s = fr.width / k.getBoundingClientRect().width, nat = k.scrollHeight, bd = k.querySelector('.body'); if (bd) bd.style.flex = '1 1 auto';
        k.style.height = k.style.maxHeight = (fr.height / s) + 'px';
        /* where the words need more room than the card's shape (phones), it grows down to fit them */
        if (nat > fr.height / s + 2) setTimeout(() => { k.style.transition = 'height .35s ease, max-height .35s ease'; k.style.height = k.style.maxHeight = Math.min(nat, (innerHeight - 12 - fr.top) / s) + 'px'; }, 60);
        const kr = k.getBoundingClientRect(); k.style.transformOrigin = '0 0'; k.style.transform = `translate(${fr.left - kr.left}px,${fr.top - kr.top}px) scale(${s})`;
        ov.querySelector('.pk3-st').style.visibility = 'hidden'; }
      else if (k) { st.style.transition = 'opacity .35s ease'; st.style.opacity = '0'; k.style.transition = 'none'; k.style.opacity = '0'; requestAnimationFrame(() => requestAnimationFrame(() => { k.style.transition = 'opacity .4s ease'; k.style.opacity = '1'; })); }
      setTimeout(() => ov.remove(), 450); };
    addEventListener('keydown', key, true); sk.onclick = finish;
    draw(0); requestAnimationFrame(() => ov.classList.add('in'));
    /* the lift: one smooth move from where the pack was waiting to full size, corner by corner, so the angle never jumps */
    const [px, py] = META.pack, w = HW(), h = HH(), T0 = g.Tn[0], F = [0, 0, w, 0, w, h, 0, h].map((v, i) => (i % 2 ? T0 + (py - 8 + v) * g.S : g.L + (px - 8 + v) * g.S));
    const Q0 = from && from.quad ? from.quad : from ? (() => { const sc = Math.min(from.width / w, from.height / h), cx = from.left + from.width / 2, cy = from.top + from.height / 2; return F.map((v, i) => (i % 2 ? cy + (v - (T0 + (py - 8 + h / 2) * g.S)) * sc / g.S : cx + (v - (g.L + (px - 8 + w / 2) * g.S)) * sc / g.S)); })() : F;
    const at = k => `${m3d(w, h, Q0.map((v, i) => v + (F[i] - v) * k))} translate(${-(px - 8)}px,${-(py - 8)}px)`;
    st.style.transform = at(0); let l0v = 0, lifted = null; const lift = new Promise(ok => (lifted = ok));
    const up = now => { const u = Math.min(1, Math.max(0, now - l0v) / 750), k = u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; if (u < 1) { st.style.transform = at(k); requestAnimationFrame(up); } else { st.style.transform = `translate(${g.L}px,${T0}px) scale(${g.S})`; liftDone = true; lifted(); } };
    /* the lift shows ChatGPT's sealed pack (hold.webp, already loaded for the waiting pack); its frames take over once they are in */
    const hd = new Image(); hd.src = DIR + 'hold.webp'; hd.alt = ''; hd.className = 'hd'; Object.assign(hd.style, { position: 'absolute', left: (px - 8) + 'px', top: (py - 8) + 'px', width: w + 'px', height: h + 'px' }); st.appendChild(hd);
    cr.style.visibility = cf.style.visibility = 'hidden';
    L.first.then(() => { draw(0); cr.style.visibility = cf.style.visibility = ''; hd.remove(); });
    const lgo = () => requestAnimationFrame(t => { l0v = t; requestAnimationFrame(up); }); if (hd.complete) lgo(); else { hd.onload = hd.onerror = lgo; }
    /* one clock; if the frames aren't in yet the pack simply waits, and after 12 s it goes straight to the card */
    let started = false; const giveUp = setTimeout(() => { if (!started) finish(); }, 12000);
    const moved = () => { const h = geo(); if (h && liftDone) { Object.assign(g, h); st.style.transform = `translate(${h.L}px,${h.Tn[Math.max(0, frame)]}px) scale(${h.S})`; } }; addEventListener('resize', moved);
    Promise.all([L.ready, lift]).then(() => { if (over) return; started = true; clearTimeout(giveUp); draw(0); const t0 = performance.now();
      let t1 = t0, last = t0; const ok = i => { const a = L.r[i], b = L.f[i]; return a && b && a.complete && b.complete; };
      const tick = now => { if (over) return; let n = Math.min(M.n - 1, Math.floor((now - t1) * M.fps / 1000)); if (n > frame && !ok(n)) { t1 += now - last; n = frame; } last = now; if (n !== frame) draw(n); if (n >= M.n - 1) { setTimeout(finish, 500); return; } raf = requestAnimationFrame(tick); };
      raf = requestAnimationFrame(tick); });
    sk.focus({ preventScroll: true });
  }
  window.LK_PACK3 = { geo, rest, open, load, ready: meta };
})();
