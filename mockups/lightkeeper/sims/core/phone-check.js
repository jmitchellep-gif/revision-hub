/* A question on a phone: everything needed to answer it is on one screen. Used by every lab except Radioactivity. Load after core/phone.js, before labStart. Works with core/phone-check.css. */
{ const phone = () => innerWidth <= 760, body = document.body, MIN = 216;
  const board = () => { const q = curQ(); return !!q && q.kind === 'board'; };
  /* cards to sort, order or put in gaps, with nothing drawn behind them */
  const cards = () => { const q = curQ(); return board() && q.a.type === 'dd' && !q.a.side && /^\(\)\s*=>\s*boardB0\([^;&]*\)$/.test(String(q.fig)); };
  const mark = () => { body.classList.toggle('phq', phone() && (app.mode === 'learn' || (app.mode === 'check' && !!curQ()))); body.classList.toggle('phb', phone() && board()); body.classList.toggle('phc', phone() && cards()); };
  /* the height left for a picture between the question and its answers */
  window.phoneBoard = most => { const bar = $('#checkbar'), q = curQ(); if(!q || !bar) return most; mark(); const box = $('.app .main'), top = $('.top').offsetHeight; let used = top + 14, n = 0;
    for(const e of bar.children){ if(e.id === 'testSel' || !e.offsetHeight) continue; used += e.offsetHeight; n++; } used += n*8 + 12; return Math.round(Math.max(q.phoneMin || MIN, Math.min(most, innerHeight - used))); };
  const rc = renderCheck; renderCheck = function(){ const r = rc.apply(this, arguments); mark(); if(!phone()) return r;
    /* Pass sits with Stuck? and Stop, so it does not take a line of its own */
    const bar = $('#checkbar'), at = bar.querySelector('.cb-tb'), pass = bar.querySelector('.cb-row [data-cact="skip"]'); if(at && pass){ const row = pass.parentElement; at.insertBefore(pass, at.lastElementChild); if(![...row.children].some(x => x.textContent.trim())) row.remove(); }
    const tag = bar.querySelector('.tagq'); if(tag && curQ()) tag.textContent = tag.textContent.split(' · ')[0];
    return r; };
  const sq = startQ; startQ = function(){ const r = sq.apply(this, arguments); mark(); if(phone()) requestAnimationFrame(() => { scrollTo(0, 0); const i = document.activeElement; if(i && i.matches && i.matches('#checkbar input')) i.blur(); }); return r; };
  const rl = renderLearn; renderLearn = function(){ mark(); return rl.apply(this, arguments); };
  const ra = renderAll; renderAll = function(){ const r = ra.apply(this, arguments); mark(); return r; };
  addEventListener('resize', mark); }
