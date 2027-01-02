/* The big moments, in story order (John, 25 Dec: "Moments for the quotes"). Each one plays once when the student reaches it, can be
   skipped then, and can be watched again from the Collection. It ends on its quote card, which stays in the Collection.
   Quotes come from rewards.js (LK_QUOTES, keyed by these ids, owned by "Build the story, rewards and artefacts"); a quote with ok:false
   is not shown yet. Every page that shows a card loads rewards.js first.
   Seen moments are kept in lk-moments as {s: demo student, seen: {id: date}}. The first time a student's record is read, every moment
   they have already reached counts as seen, so a demo student never replays their past; only a moment reached from then on plays.
   The look is a stand-in: ChatGPT designs the cards and scenes. */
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
    if (id === 'launch') { const P = window.LK_PBD, w = P && P.paras && (P.paras[0].match(/Consider again that dot\.[^.]*\./) || [])[0]; return { q: w || 'Consider again that dot.', who: 'Carl Sagan', src: 'Pale Blue Dot (1994)', img: 'img/moments/pale-blue-dot.jpg', credit: 'Photo: NASA/JPL-Caltech', ok: true, play: !!P }; }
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
    list: () => M.map(m => { const q = quote(m.id); return Object.assign({}, m, { got: reached(m.id), quote: q, pic: (q && q.img) || m.pic || '', again: m.id === 'launch' ? m.play : m.play + '&again=1' }); }),
    reached,
    seen: id => !!rec().seen[id],
    see: id => { const r = rec(); if (!r.seen[id]) { r.seen[id] = today(); put(r); } },
    /* the first moment reached but not yet seen, in story order (Home plays it on arrival) */
    /* the first five always come in this order, so one of them is passed by once a later one is seen (launching sees the rocket built) */
    next: () => { if (window.COSMOS_HUB && COSMOS_HUB.looking()) return null;      /* a teacher looking at a student's website */
      const r = rec(), last = Math.max(-1, ...M.slice(0, 5).map((m, i) => r.seen[m.id] ? i : -1));
      return M.find((m, i) => !r.seen[m.id] && !(i < 5 && i < last) && reached(m.id) && m.id !== 'launch' && m.id !== 'doors') || null; },
    quote,
    card
  };

  /* ---- the quote card: one pop-up shell, no ×; Esc, Done or a click outside closes it ---- */
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const css = `.qk-ov{position:fixed;inset:0;z-index:80;display:flex;align-items:center;justify-content:center;padding:20px;background:var(--qc-veil);opacity:0;transition:opacity .5s ease}
.qk-ov.in{opacity:1}
.qk{width:min(460px,100%);max-height:calc(100vh - 40px);display:flex;flex-direction:column;border-radius:18px;overflow:hidden;background:var(--panel-solid);border:1px solid var(--edge2);box-shadow:0 20px 60px var(--qc-shadow);transform:translateY(14px) scale(.97);transition:transform .6s cubic-bezier(.2,.8,.2,1)}
.qk-ov.in .qk{transform:none}
.qk .pic{flex:0 0 auto;aspect-ratio:5/3;max-height:40vh;background:center/cover no-repeat}
.qk .body{padding:20px 24px 8px;overflow:auto}
.qk .kick{font:700 var(--fs-cap) var(--font-body);color:var(--mut);margin:0 0 8px}
.qk blockquote{margin:0;font:italic 400 22px/1.4 var(--font-quote);color:var(--ink)}
.qk.long blockquote{font-size:18px;line-height:1.42}
.qk.long .pic{max-height:26vh}
.qk cite{display:block;margin-top:12px;font:600 var(--fs-small) var(--font-body);font-style:normal;color:var(--mut)}
.qk .credit{margin:8px 0 0;font:500 var(--fs-cap)/1.4 var(--font-body);color:var(--dim)}
.qk .credit a{color:inherit}
.qk .foot{display:flex;gap:10px;align-items:center;padding:14px 24px 20px}
.qk .foot .done{margin-left:auto}
body:has(.qk-ov) .lkd-pill{display:none}
@media (prefers-reduced-motion: reduce){.qk-ov,.qk{transition:none}}`;
  function card(id, o) {
    o = o || {}; const Q = quote(id), m = M.find(x => x.id === id); if (!Q) { if (o.onDone) o.onDone(); return null; }
    if (!document.getElementById('qkCss')) { const s = document.createElement('style'); s.id = 'qkCss'; s.textContent = css; document.head.appendChild(s);
      if (!document.querySelector('link[href*="Source+Serif"]')) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@1,8..60,400&display=swap'; document.head.appendChild(l); } }
    const back = document.activeElement, ov = document.createElement('div'); ov.className = 'qk-ov';
    ov.innerHTML = `<div class="qk${Q.q.length > 300 ? ' long' : ''}" role="dialog" aria-modal="true" aria-label="${esc(m ? m.n : 'Quote')}">${Q.img ? `<div class="pic" aria-hidden="true" style="background-image:url('${esc(Q.img)}')${Q.pos ? ';background-position:' + esc(Q.pos) : ''}"></div>` : ''}
      <div class="body"><p class="kick">${esc(m ? m.n : '')}</p><blockquote>“${esc(Q.q)}”</blockquote><cite>${esc(Q.who)}${Q.yr ? ', ' + esc(Q.yr) : Q.src ? ', ' + esc(Q.src) : ''}</cite>${Q.img && Q.credit ? `<p class="credit">${Q.creditUrl ? `<a href="${esc(Q.creditUrl)}" target="_blank" rel="noopener">${esc(Q.credit)}</a>` : esc(Q.credit)}</p>` : ''}</div>
      <div class="foot">${Q.play ? '<button type="button" class="quiet qk-play">Play the reading</button>' : ''}${o.again ? '<button type="button" class="quiet qk-again">Watch again</button>' : ''}<button type="button" class="done qk-done">Done</button></div></div>`;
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
    setTimeout(() => (q('.qk-play') || q('.qk-done')).focus({ preventScroll: true }), 300);
    return { close: () => close(o.onDone) };
  }
  window.LK_MOMENTS = API;
})();
