/* ChatGPT's second pack opening (1 Jan 2027, design-collaboration/briefs/2027-01-01-foil-card-wrapper-chatgpt/opening-v2/): a try-out,
   used only with ?pack=v2 until John says yes. 171 transparent foil frames at 30 fps (img/wrap/open/720 or /480 on small screens),
   with the card drawn under them in perspective from ChatGPT's card positions (img/wrap/open/cards.json), its front showing the real
   quote card. The tear waits for the student: drag across the top (it follows the finger), or click, tap, Enter or Space.
   Skip or Esc goes straight to the card; with reduced motion the pack gives way to the card back, then the front, with no turn.
   Called by wrapped.js as LK_OPEN_V2(id, from, go), where go() opens the real quote card at the end. */
(function () {
  const FPS = 30, N = 171, TEAR0 = 11, TEAR1 = 42;   /* the tear runs 0.36 to 1.42 s */
  const css = `.o2{position:fixed;inset:0;z-index:79;touch-action:none}
.o2::before{content:"";position:absolute;inset:0;background:var(--qc-veil);opacity:0;transition:opacity .5s ease}
.o2.in::before{opacity:1}
.o2.solid::before{transition:none;opacity:1}
.o2.bare::before{transition:none;opacity:0}
.o2-st{position:absolute;left:50%;top:50%;width:1080px;height:1080px;transform-origin:0 0;outline:0;cursor:grab}
.o2-st:focus-visible .o2-cv{filter:drop-shadow(0 0 10px var(--wr-gold-2))}
.o2-cv{position:absolute;inset:0;width:1080px;height:1080px;pointer-events:none}
.o2-edge{position:absolute;inset:0;width:1080px;height:1080px;pointer-events:none}
.o2-edge polygon{fill:var(--o2-edge)}
.o2-card{position:absolute;left:0;top:0;width:470px;height:658px;transform-origin:0 0;pointer-events:none;backface-visibility:hidden}
.o2-back{background:url(img/wrap/open/card-back.webp) 0 0/100% 100%}
.o2-front{overflow:hidden;border-radius:18px}
/* the quote card's own look, copied from moments.js (it adds its styles only when a card first opens) */
.o2-front .qk{width:min(460px,100%);max-height:calc(100vh - 40px);display:flex;flex-direction:column;border-radius:18px;overflow:hidden;background:var(--panel-solid);border:1px solid var(--edge2);box-shadow:0 20px 60px var(--qc-shadow);transform:translateY(14px) scale(.97);transition:transform .6s cubic-bezier(.2,.8,.2,1)}
.o2-front .qk .pic{flex:0 0 auto;aspect-ratio:5/3;max-height:40vh;background:center/cover no-repeat}
.o2-front .qk .body{padding:20px 24px 8px;overflow:auto}
.o2-front .qk .kick{font:700 var(--fs-cap) var(--font-body);color:var(--mut);margin:0 0 8px}
.o2-front .qk blockquote{margin:0;font:italic 400 22px/1.4 var(--font-quote);color:var(--ink)}
.o2-front .qk.long blockquote{font-size:18px;line-height:1.42}
.o2-front .qk.long .pic{max-height:26vh}
.o2-front .qk cite{display:block;margin-top:12px;font:600 var(--fs-small) var(--font-body);font-style:normal;color:var(--mut)}
.o2-front .qk .credit{margin:8px 0 0;font:500 var(--fs-cap)/1.4 var(--font-body);color:var(--dim)}
.o2-front .qk{max-height:none;transform-origin:0 0;transition:none;box-shadow:none}
.o2-front .qk .pic{max-height:none}
.o2-skip{position:fixed;right:20px;bottom:20px;z-index:82}`;
  let FR = null, CARDS = null, SZ = 0;
  const size = () => (Math.min(innerWidth, innerHeight) < 600 ? 480 : 720);
  function load() {
    const s = size(); if (FR && SZ === s) return FR; SZ = s;
    const f = Array.from({ length: N }, (_, i) => { const im = new Image(); im.decoding = 'async'; im.src = `img/wrap/open/${s}/f${String(i).padStart(3, '0')}.webp`; return im; });
    FR = { f, ready: Promise.all(f.map(im => im.complete ? 0 : new Promise(r => { im.onload = im.onerror = r; }))),
      cards: fetch('img/wrap/open/cards.json').then(r => r.json()).then(j => (CARDS = j)).catch(() => (CARDS = [])) };
    return FR;
  }
  /* the projective map from the card's own rectangle (w x h) onto a quad: a CSS matrix3d */
  function m3d(w, h, q) {
    const [x0, y0, x1, y1, x2, y2, x3, y3] = q;
    const dx1 = x1 - x2, dx2 = x3 - x2, dy1 = y1 - y2, dy2 = y3 - y2, sx = x0 - x1 + x2 - x3, sy = y0 - y1 + y2 - y3, den = dx1 * dy2 - dx2 * dy1;
    const g = (sx * dy2 - dx2 * sy) / den, hh = (dx1 * sy - sx * dy1) / den;
    const a = x1 - x0 + g * x1, b = x3 - x0 + hh * x3, d = y1 - y0 + g * y1, e = y3 - y0 + hh * y3;
    return `matrix3d(${a / w},${d / w},0,${g / w},${b / h},${e / h},0,${hh / h},0,0,1,0,${x0},${y0},0,1)`;
  }
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  window.LK_OPEN_V2 = function (id, from, go) {
    if (!document.getElementById('o2Css')) { const s = document.createElement('style'); s.id = 'o2Css'; s.textContent = css; document.head.appendChild(s);
      if (!document.querySelector('link[href*="Source+Serif"]')) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@1,8..60,400&display=swap'; document.head.appendChild(l); } }
    const RM = matchMedia('(prefers-reduced-motion: reduce)').matches, L = load();
    const Q = window.LK_MOMENTS && LK_MOMENTS.quote(id), M = window.LK_MOMENTS && LK_MOMENTS.list().find(x => x.id === id);
    const ov = document.createElement('div'); ov.className = 'o2';
    ov.innerHTML = `<div class="o2-st" role="button" tabindex="0" aria-label="Tear open the pack">
      <svg class="o2-edge" viewBox="0 0 1080 1080" aria-hidden="true"></svg>
      <div class="o2-card o2-back" aria-hidden="true"></div>
      <div class="o2-card o2-front" aria-hidden="true">${Q ? `<div class="qk${Q.q.length > 240 ? ' long' : ''}">${Q.img ? `<div class="pic" style="background-image:url('${esc(Q.img)}')${Q.pos ? ';background-position:' + esc(Q.pos) : ''}"></div>` : ''}<div class="body"><p class="kick">${esc(M ? M.n : '')}</p><blockquote>“${esc(Q.q)}”</blockquote><cite>${esc(Q.who)}${Q.src ? ', ' + esc(Q.src) : ''}</cite>${Q.img && Q.credit ? `<p class="credit">${esc(Q.credit)}</p>` : ''}</div></div>` : ''}</div>
      <canvas class="o2-cv" width="1080" height="1080"></canvas></div><button type="button" class="quiet o2-skip">Skip</button>`;
    document.body.appendChild(ov);
    const RW = Math.min(460, innerWidth - 40), fk = ov.querySelector('.o2-front .qk');
    if (fk) { fk.style.width = RW + 'px'; fk.style.height = (658 * RW / 470) + 'px'; fk.style.transform = `scale(${470 / RW})`; }
    const st = ov.querySelector('.o2-st'), cv = ov.querySelector('canvas'), cx = cv.getContext('2d'), back = ov.querySelector('.o2-back'), front = ov.querySelector('.o2-front'), edge = ov.querySelector('.o2-edge'), sk = ov.querySelector('.o2-skip');
    /* the stage fills most of the screen's shorter side; it starts at the pack on the album */
    /* sized so the card ends at the real card's width (430 px on the 1080 canvas), and fits the screen's height */
    const S = Math.min(Math.min(460, innerWidth - 40) / 430, (innerHeight - 40) / 602), home = `translate(-540px,-540px)`;
    const place = (sc, dx, dy) => { st.style.transform = `translate(${dx}px,${dy}px) scale(${sc}) ${home}`; };
    place(S, 0, 0);
    let frame = 0, over = false, state = 'lift', raf = 0, want = 0;
    const draw = n => { frame = n; const im = L.f[n]; if (im && im.complete && im.naturalWidth) { cx.clearRect(0, 0, 1080, 1080); cx.drawImage(im, 0, 0, 1080, 1080); } else if (!im || im.complete) cx.clearRect(0, 0, 1080, 1080);
      const c = CARDS && CARDS[n]; if (!c) { back.style.visibility = front.style.visibility = 'hidden'; edge.innerHTML = ''; return; }
      const [isF, q, br, , eq] = c, el = isF ? front : back, other = isF ? back : front;
      other.style.visibility = 'hidden'; el.style.visibility = 'visible'; el.style.transform = m3d(470, 658, q); el.style.filter = br < .999 ? `brightness(${br})` : '';
      edge.innerHTML = eq.map(p => `<polygon points="${p.join(' ')}"/>`).join(''); };
    const finish = () => { if (over) return; over = true; cancelAnimationFrame(raf); removeEventListener('keydown', key, true);
      const blk = e => { if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); } }; addEventListener('keydown', blk, true); setTimeout(() => removeEventListener('keydown', blk, true), 450);
      ov.classList.add('solid'); go(); const q = [...document.querySelectorAll('.qk-ov')].pop();
      if (q) { q.style.transition = 'none'; q.classList.add('in'); ov.classList.remove('solid', 'in'); ov.classList.add('bare'); const k = q.querySelector('.qk'), fr = front.style.visibility === 'visible' && front.getBoundingClientRect();
        if (k && fr) { k.style.transition = 'none'; const kr = k.getBoundingClientRect(); k.style.transform = `translate(${fr.left - kr.left}px,${fr.top - kr.top}px)`;
          ov.style.transition = 'opacity .35s ease'; requestAnimationFrame(() => requestAnimationFrame(() => { k.style.transition = 'transform .45s cubic-bezier(.2,.8,.2,1)'; k.style.transform = 'none'; ov.style.opacity = '0'; })); }
        else if (k) { k.style.transition = 'none'; k.style.opacity = '0'; requestAnimationFrame(() => requestAnimationFrame(() => { k.style.transition = 'opacity .4s ease'; k.style.opacity = '1'; })); }
        setTimeout(() => { if (k) { k.style.transition = ''; k.style.transform = ''; } ov.remove(); }, 480); }
      else ov.remove(); };
    let loaded = false; L.ready.then(() => { loaded = true; if (want) run(want); });
    setTimeout(() => { if (!loaded && !over && state !== 'run') finish(); }, 12000);
    const run = n0 => { if (state === 'run' || over) return; if (!loaded) { want = n0; state = 'queued'; return; } state = 'run'; st.style.cursor = 'default'; st.setAttribute('aria-label', 'Opening the pack');
      const base = performance.now() - n0 * 1000 / FPS;
      const tick = now => { const n = Math.min(N - 1, Math.floor((now - base) * FPS / 1000)); if (n !== frame) draw(n); if (n >= N - 1) { setTimeout(finish, 350); return; } raf = requestAnimationFrame(tick); };
      raf = requestAnimationFrame(tick); };
    const key = e => { if (over) return;
      if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); finish(); }
      else if ((e.key === 'Enter' || e.key === ' ') && state === 'wait' && document.activeElement !== sk) { e.preventDefault(); run(Math.max(frame, TEAR0)); }
      else if (e.key === 'Tab') { e.preventDefault(); (document.activeElement === sk ? st : sk).focus(); } };
    addEventListener('keydown', key, true); sk.onclick = finish;
    /* drag across the top: the tear follows the finger, then the rest plays on its own */
    let x0 = null;
    st.addEventListener('pointerdown', e => { if (state !== 'wait') return; x0 = e.clientX; st.setPointerCapture(e.pointerId); st.style.cursor = 'grabbing'; });
    st.addEventListener('pointermove', e => { if (x0 === null || state !== 'wait') return; const r = st.getBoundingClientRect(), k = Math.max(0, Math.min(1, (e.clientX - r.left - r.width * .28) / (r.width * .44)));
      const n = Math.round(TEAR0 + k * (TEAR1 - TEAR0)); if (n > frame) draw(n); if (k >= 1) run(TEAR1); });
    st.addEventListener('pointerup', () => { if (state === 'wait') run(Math.max(frame, TEAR0)); x0 = null; });
    /* reduced motion: pack, then the card back, then the front, as quiet crossfades */
    const start = () => {
      draw(0);
      if (RM) { ov.classList.add('in'); state = 'rm'; const c = CARDS && CARDS[110]; if (c) { back.style.visibility = 'visible'; back.style.transform = m3d(470, 658, c[1]); back.style.opacity = '0'; back.style.transition = 'opacity .5s'; }
        cv.style.transition = 'opacity .5s'; setTimeout(() => { cv.style.opacity = '0'; back.style.opacity = '1'; }, 700); setTimeout(finish, 1700); return; }
      /* from the binder: the pack lifts off the album and turns to face us on the way, corner by corner, so the angle never jumps */
      if (from && from.quad) { const F = [320, 247, 760, 247, 760, 862, 320, 862].map((v, i) => (i % 2 ? innerHeight / 2 + (v - 540) * S : innerWidth / 2 + (v - 540) * S)), Q = from.quad, t0 = performance.now();
        const at = k => `translate(${-innerWidth / 2}px,${-innerHeight / 2}px) ${m3d(440, 615, Q.map((v, i) => v + (F[i] - v) * k))} translate(-320px,-247px)`;
        st.style.transition = 'none'; st.style.transform = at(0); requestAnimationFrame(() => ov.classList.add('in'));
        const step = now => { const u = Math.min(1, (now - t0) / 800), k = 1 - Math.pow(1 - u, 3); if (u < 1) { st.style.transform = at(k); requestAnimationFrame(step); } else place(S, 0, 0); };
        requestAnimationFrame(step);
      } else {
        if (from) { const sc = from.height / 615, dx = from.left + from.width / 2 - innerWidth / 2, dy = from.top + from.height / 2 - innerHeight / 2 - 14.5 * sc;
          st.style.transition = 'none'; place(sc, dx, dy); }
        requestAnimationFrame(() => requestAnimationFrame(() => { ov.classList.add('in'); st.style.transition = 'transform .75s cubic-bezier(.2,.8,.2,1)'; place(S, 0, 0); }));
      }
      setTimeout(() => { st.style.transition = ''; st.focus({ preventScroll: true }); if (state === 'lift') state = 'wait'; }, 800);
    };
    /* frame 0 is needed at once; the rest load while the pack lifts */
    const f0 = L.f[0]; Promise.all([f0.decode ? f0.decode().catch(() => {}) : 0, L.cards]).then(start);
  };
})();
