/* The big moments, in story order (John, 25 Dec: "Moments for the quotes"). Each one plays once when the student reaches it, can be
   skipped then, and can be watched again from the Collection. It ends on its quote card, which stays in the Collection.
   Quotes come from rewards.js (LK_QUOTES, keyed by these ids, owned by "Build the story, rewards and artefacts"); a quote with ok:false
   is not shown yet. Every page that shows a card loads rewards.js first.
   Seen moments are kept in lk-moments as {s: demo student, seen: {id: date}}. The first time a student's record is read, every moment
   they have already reached counts as seen, so a demo student never replays their past; only a moment reached from then on plays.
   The card faces are the finished ones (John, 2 Jan 2027; front and back in rewards.js). */
(function () {
  const ST = () => window.LK_STUDENT || {};
  const C = () => ST().counts || { lit: 0, tot: 1, ms: 0 };
  const M = [
    { id: 'opening', n: 'First visit', play: 'moment.html?m=opening', at: s => !!(s.live ? s.mod && s.mod.opened : s.student && (s.id !== 'new' || (s.mod && s.mod.opened))), earn: 'Your first visit' },
    { id: 'first-star', n: 'First star lit', play: 'moment.html?m=first-star', at: () => C().lit >= 1, earn: 'Light your first star' },
    { id: 'rocket-built', n: 'Rocket built', play: 'moment.html?m=rocket-built', pic: 'img/rocket/l1-pad-dusk.jpg', at: s => !!(s.rocket && s.rocket.p && s.rocket.p.length >= 15), earn: 'Build all 15 parts of the rocket' },
    { id: 'launch', n: 'Launch', play: 'rocket.html?watch=1', at: s => !!s.launched, earn: 'Launch the rocket' },
    { id: 'doors', n: 'The shutters open', play: 'moment.html?m=shutters', at: s => !!s.shutters, earn: 'After launch, light every star in one topic' },
    /* the core ignites when all 15 core skill stars are main-sequence (core.level 1 = 15 of 15) */
    { id: 'core', n: 'The core ignites', play: 'moment.html?m=core', at: s => !!(s.core && s.core.level >= 1), earn: 'Bring all 15 core skill stars to main-sequence' },
    { id: 'all-lit', n: 'Every star lit', play: 'moment.html?m=all-lit', at: () => C().tot > 0 && C().lit >= C().tot, earn: 'Light every star' },
    { id: 'all-main', n: 'Every star at main-sequence', play: 'moment.html?m=all-main', pic: 'img/moments/all-main.jpg', at: () => C().tot > 0 && C().ms >= C().tot, earn: 'Bring every star to main-sequence' }
  ];
  /* Sagan's card quotes his own words from pale-blue-dot.js and plays his reading */
  function quote(id) {
    if (id === 'launch') { const P = window.LK_PBD, w = P && P.paras && (P.paras[0].match(/Consider again that dot\.[^.]*\./) || [])[0], F = (window.LK_QUOTES || {}).launch || {}; return { front: F.front, back: F.back, thumb: F.thumb, yr: F.yr, q: w || 'Consider again that dot.', who: 'Carl Sagan', src: 'Pale Blue Dot (1994)', img: 'img/quotes/qp-sagan.webp', credit: '', ok: true, play: !!P }; }
    const Q = (window.LK_QUOTES || {})[id];
    return Q && Q.ok !== false && Q.q ? Q : null;
  }
  const get = () => { try { return JSON.parse(localStorage.getItem('lk-moments')) || null; } catch (e) { return null; } };
  const put = v => { try { localStorage.setItem('lk-moments', JSON.stringify(v)); } catch (e) {} };
  const today = () => new Date().toISOString().slice(0, 10);
  function rec() {
    const s = ST(), who = s.id || 'none'; let r = get();
    /* a signed-in student (LK_STUDENT.live, from the hub's story-live.js) keeps their own seen list, so nothing is marked seen for them here */
    if (!r || r.s !== who) { r = { s: who, seen: {} }; if (!ST().live) M.forEach(m => { if (reached(m.id)) r.seen[m.id] = today(); }); put(r); }
    if (who === 'god') { let cut = 0; M.forEach(m => { if (r.seen[m.id] && !reached(m.id)) { delete r.seen[m.id]; cut = 1; } }); if (cut) put(r); }     // God mode can go back: a moment undone there can happen again
    return r;
  }
  function reached(id) { const m = M.find(x => x.id === id); try { return !!(m && m.at(ST())); } catch (e) { return false; } }
  const API = {
    list: () => M.map(m => { const q = quote(m.id); return Object.assign({}, m, { got: reached(m.id), quote: q, pic: (q && q.img) || m.pic || '', thumb: (q && q.thumb) || '', again: m.id === 'launch' ? m.play : m.play + '&again=1' }); }),
    reached,
    seen: id => !!rec().seen[id],
    see: id => { const r = rec(); if (!r.seen[id]) { r.seen[id] = today(); put(r); } },
    /* the first moment reached but not yet seen, in story order (Home plays it on arrival) */
    /* the first five always come in this order, so one of them is passed by once a later one is seen (launching sees the rocket built) */
    next: () => { if (window.COSMOS_HUB && COSMOS_HUB.looking()) return null;      /* a teacher looking at a student's website */
      const r = rec(), last = Math.max(-1, ...M.slice(0, 5).map((m, i) => r.seen[m.id] ? i : -1));
      return M.find((m, i) => !r.seen[m.id] && !(i < 5 && i < last) && reached(m.id) && m.id !== 'launch' && m.id !== 'doors') || null; },
    quote,
    card,
    box,
    flip: (el, f, btns, onTurn) => { style(); el.classList.add('qk'); el.innerHTML = flipHTML(f, btns); flipOn(el, f, onTurn); }
  };

  /* ---- the quote card: one pop-up shell, no ×; Esc, Return or a click outside closes it ---- */
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  /* The card has two sides and only one ever shows (John, 2 Jan 2027). A click on it, or Turn over below it, turns it. Every button sits
     below the card, never on it. box() = its size and centre, shared with the pack opening so the card never changes size between them. */
  const css = `.qk-ov{--cw:min(460px,calc(100vw - 40px),calc((100vh - 132px) / 1.4));position:fixed;inset:0;z-index:80;display:flex;align-items:center;justify-content:center;background:var(--qc-veil);opacity:0;transition:opacity .5s ease}
.qk-ov.in{opacity:1}
.qk{position:relative;flex:none;width:var(--cw);aspect-ratio:5/7}
.qk-ov .qk{margin-bottom:64px;transform:translateY(14px) scale(.97);transition:transform .6s cubic-bezier(.2,.8,.2,1)}
.qk-ov.in .qk{transform:none}
.qk-card{position:absolute;inset:0;perspective:1800px;cursor:pointer;-webkit-tap-highlight-color:transparent}
.qk-in{position:absolute;inset:0;transform-style:preserve-3d;transition:transform .8s cubic-bezier(.45,.05,.2,1)}
.qk.turned .qk-in{transform:rotateY(180deg)}
.qk-in img{position:absolute;inset:0;width:100%;height:100%;border-radius:3.8%/2.7%;box-shadow:0 14px 44px var(--qc-shadow);backface-visibility:hidden;-webkit-backface-visibility:hidden;user-select:none}
.qk-in img+img{transform:rotateY(180deg)}
@media (hover:hover){.qk-card:hover .qk-in{transform:rotateY(5deg)}.qk.turned .qk-card:hover .qk-in{transform:rotateY(185deg)}}
.qk .foot{position:absolute;left:50%;top:100%;transform:translateX(-50%);margin-top:16px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap;width:max-content;max-width:calc(100vw - 16px)}
.qk .foot button{white-space:nowrap}.qk .foot .quiet{background:var(--panel-solid)}.qk .foot svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.qk .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
body:has(.qk-ov) .lkd-pill{display:none}
@media (orientation:landscape) and (max-height:520px){.qk-ov{--cw:min(460px,calc((100vh - 24px) / 1.4))}.qk-ov .qk{margin-bottom:0}.qk-ov .qk .foot{left:100%;top:50%;transform:translateY(-50%);margin:0 0 0 20px;flex-direction:column}}
@media (prefers-reduced-motion: reduce){.qk-ov,.qk-ov .qk,.qk-in{transition:none}.qk-card:hover .qk-in{transform:none}.qk.turned .qk-card:hover .qk-in{transform:rotateY(180deg)}}`;
  function box() { const W = innerWidth, H = innerHeight, side = W > H && H <= 520, w = side ? Math.min(460, (H - 24) / 1.4) : Math.min(460, W - 40, (H - 132) / 1.4); return { w, cx: W / 2, cy: side ? H / 2 : (H - 64) / 2 }; }
  function style() { if (document.getElementById('qkCss')) return; const s = document.createElement('style'); s.id = 'qkCss'; s.textContent = css; document.head.appendChild(s); }
  const TURN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 0 0-14-4.500L4 9"/><path d="M4 4v5h5"/><path d="M4 13a8 8 0 0 0 14 4.500L20 15"/><path d="M20 20v-5h-5"/></svg>';
  /* f = {front, back, say: [words on the front, words on the back]}; btns = the buttons after Turn over */
  const flipHTML = (f, btns) => `<div class="qk-card"><div class="qk-in"><img class="qk-f" src="${esc(f.front)}" alt="" draggable="false"><img class="qk-b" src="${esc(f.back)}" alt="" draggable="false"></div></div><p class="sr" aria-live="polite">${esc(f.say[0])}</p>
      <div class="foot"><button type="button" class="main qk-turn">${TURN}Turn over</button>${btns || ''}</div>`;
  function flipOn(k, f, onTurn) { const t = () => { const on = k.classList.toggle('turned'); k.querySelector('.sr').textContent = f.say[on ? 1 : 0]; if (onTurn) onTurn(on); };
    k.querySelector('.qk-card').addEventListener('click', t); k.querySelector('.qk-turn').addEventListener('click', t); }
  function card(id, o) {
    o = o || {}; const Q = quote(id), m = M.find(x => x.id === id); if (!Q) { if (o.onDone) o.onDone(); return null; }
    style();
    const back = document.activeElement, ov = document.createElement('div'); ov.className = 'qk-ov';
    const f = { front: Q.front, back: Q.back, say: [`Great Quotes. ${Q.who}`, `“${Q.q}” ${Q.who}, ${Q.yr}`] };
    ov.innerHTML = `<div class="qk" role="dialog" aria-modal="true" aria-label="${esc(m ? m.n : 'Quote')}">${flipHTML(f, `${Q.play ? '<button type="button" class="quiet qk-play">Play the reading</button>' : ''}${o.again ? '<button type="button" class="quiet qk-again">Watch again</button>' : ''}<button type="button" class="quiet qk-done">Return</button>`)}</div>`;
    flipOn(ov.querySelector('.qk'), f);
    document.body.appendChild(ov);
    const q = s => ov.querySelector(s), btns = () => [...ov.querySelectorAll('button')];
    let gone = false;
    const close = cb => { if (gone) return; gone = true; removeEventListener('keydown', key, true); ov.classList.remove('in'); setTimeout(() => ov.remove(), 450); if (back && back.focus && document.contains(back)) back.focus({ preventScroll: true }); if (cb) cb(); };
    const key = e => { if (document.querySelector('.pbd-ov')) return;
      if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); close(o.onDone); }
      else if (e.key === 'Tab') { e.preventDefault(); const b = btns(); let i = b.indexOf(document.activeElement); i = (i + (e.shiftKey ? -1 : 1) + b.length) % b.length; b[i < 0 ? 0 : i].focus(); } };
    addEventListener('keydown', key, true);
    q('.qk-done').onclick = () => close(o.onDone);
    ov.addEventListener('click', e => { if (e.target === ov) close(o.onDone); });
    if (q('.qk-again')) q('.qk-again').onclick = () => close(() => { location.href = o.again; });
    if (q('.qk-play')) q('.qk-play').onclick = () => { try { localStorage.setItem('lk-sound', 'on'); } catch (e) {} window.LK_PBD.show({ faint: true, onDone: () => q('.qk-play').focus() }); };
    requestAnimationFrame(() => requestAnimationFrame(() => ov.classList.add('in')));
    setTimeout(() => q('.qk-turn').focus({ preventScroll: true }), 300);
    return { close: () => close(o.onDone) };
  }
  window.LK_MOMENTS = API;
})();
