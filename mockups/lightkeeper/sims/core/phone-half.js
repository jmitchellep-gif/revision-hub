/* PREVIEW (26 Dec): a phone layout that keeps the picture on the screen while the controls under it are used.
   The picture takes about half the screen and stays at the top. A section with two pictures side by side shows one at a time, with a switch.
   A section joins in with `half: ['Circuit', 'Graph']` (or a function that gives the two names). Load after core/phone.js and core/phone-check.js. */
{ const phone = () => innerWidth <= 760, wrap = $('#wrap'), body = document.body, SEG = 52, plain = t => String(t || '').replace(/<[^>]+>/g, '');
  const css = document.createElement('style'); css.textContent = `@media(max-width:760px){
.half1 .rail,.half1 .rail:not(:has(.tile:nth-child(4))){display:flex;flex-flow:row nowrap;justify-content:flex-start;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}.half1 .rail::-webkit-scrollbar{display:none}
.half1 .rail .tile{flex:none;width:auto;min-height:44px;padding:4px 14px;white-space:nowrap}.half1 .rail .tile span{white-space:nowrap}
.half .halfseg{position:sticky;top:var(--say,0px);z-index:5;background:var(--card);padding-bottom:6px}
.half .canvas-wrap{padding-top:0}.half #stage{position:sticky;top:calc(${SEG}px + var(--say,0px));z-index:4;display:block;margin-bottom:calc(var(--crop) - var(--sh));box-shadow:none}
.half1 .top.top{position:relative;flex-wrap:nowrap;gap:6px;padding:6px 8px;background:#0a1318}.half1 .top #modeSeg{order:0;flex:1 1 0;width:0;min-width:0;gap:6px;margin:0}.half1 .top #modeSeg button{padding:4px;min-height:44px}.half1 .top #homeLink{order:1;flex:none;width:44px;min-width:0;min-height:44px;padding:0;justify-content:center}.half1 .top #homeLink span{display:none}
.half1 .main{gap:8px;padding:6px 8px 8px}.half .stage-bar{order:5;border:0}
.halffoot{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:8px 12px 20px}.halffoot .brand{flex:1 1 100%}.halffoot #soundBtn.tool{display:flex;margin-left:auto}.halffoot #backStar.tool:not(.hidden){display:flex}
.half #ovctl .ovbox[data-box="comp"]{order:1}.half #ovctl .ecbtn{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.half #ovctl .ecbtn .btn{width:auto;margin:0}.half #ovctl .ecbtn .btn:nth-child(3){grid-column:1/-1}}

.halfsay{position:fixed;top:0;left:0;right:0;z-index:6;padding:8px 12px 6px;background:var(--card);color:#fff7c2;font-size:1rem;font-weight:700;line-height:1.3}
@media(min-width:761px){.halfseg,.halfsay{display:none}}`; document.head.append(css);
  /* the lab's name, its route and the way back go to the foot of the page, so the picture and the first slider fit on the screen */
  const foot = document.createElement('div'), top = $('.top'), home = []; foot.className = 'halffoot';
  const footer = yes => { const h = $('#homeLink'); if(yes && h && h.parentNode !== top) top.append(h); if(yes === foot.isConnected) return; if(yes){ for(const e of [...top.children]) if(!['modeSeg', 'homeLink'].includes(e.id)){ home.push([e, e.nextSibling]); foot.append(e); } $('.app').append(foot); } else { for(const [e, n] of home.reverse()) top.insertBefore(e, n); home.length = 0; foot.remove(); if(h) $('#backStar').before(h); } };
  const seg = document.createElement('div'); seg.className = 'phseg halfseg hidden'; seg.innerHTML = '<button class="tile" data-hv="a"></button><button class="tile" data-hv="b"></button>'; wrap.before(seg);
  let view = 'a', said = '';
  const on = () => phone() && app.sim && app.sim.half && !app.sim.plot && !(curQ() && curQ().kind === 'board');
  const show = v => { view = v; seg.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.hv === v)); };
  const setup = () => { const o = on(); body.classList.toggle('half', !!o); const one = !!(phone() && app.sim && app.sim.half); body.classList.toggle('half1', one); footer(one); seg.classList.toggle('hidden', !o); if(!o){ say.classList.add('hidden'); return; } const n = typeof app.sim.half === 'function' ? app.sim.half() : app.sim.half; [...seg.children].forEach((b, i) => { if(b.textContent !== n[i]) b.textContent = n[i]; });
    /* each Learn step and each question opens on the picture its words are about; after that it stays where the student puts it */
    const L = app.mode === 'learn' && lrn(), c = app.mode === 'check' && chk(), q = curQ(), st = L && L.ph !== 'done' && curStep(), words = plain(st ? st.do : q ? q.q : ''), key = [app.sim.id, app.mode, L ? L.i : c ? c.i + words : ''].join(); if(key !== said){ said = key; show(/graph|record|reading|table/i.test(words) ? 'b' : 'a'); }
    task(L ? L.ph === 'do' ? words : '' : q && !c.solved ? words : ''); };
  /* the task in one or two lines above the picture, once its own panel has been scrolled away */
  const say = document.createElement('div'); say.className = 'halfsay hidden'; body.append(say); let now = '', at = '';
  const task = t => { now = t; const bar = $(app.mode === 'learn' ? '#learnbar' : '#checkbar .cb-q'), off = !!t && !!bar && bar.getBoundingClientRect().bottom < (app.mode === 'learn' ? 40 : 10); if(say.textContent !== t) say.textContent = t; if(say.classList.contains('hidden') === off){ say.classList.toggle('hidden', !off); } body.style.setProperty('--say', off ? say.offsetHeight + 'px' : '0px'); };
  addEventListener('scroll', () => { if(on()) task(now); }, {passive:true});
  /* a new step, the countdown before a question, and the end of Learn all start at the top */
  const rl = renderLearn; renderLearn = function(){ const r = rl.apply(this, arguments), L = app.mode === 'learn' && lrn(), k = L ? L.i + L.ph : ''; if(k !== at){ at = k; if(L && phone() && app.sim.half && (L.ph !== 'shown')) scrollTo(0, 0); } return r; };
  show('a'); seg.addEventListener('click', e => { const b = e.target.closest('[data-hv]'); if(b){ audio(); show(b.dataset.hv); app.sim.draw(); } });
  /* the first reading that is taken shows on the graph or in the table */
  document.addEventListener('click', e => { if(on() && !app.sim.pts.length && e.target.closest('#ovctl [data-act="take"]')) show('b'); }, true);
  const height = () => Math.round(clamp(innerHeight*.5, 320, 400));
  const bench = enBench; enBench = function(f, fh, row){ if(!on() || f >= 1) return bench(f, fh, row); const B = labDrawn(); labBench(B); const low = row ? 62 : 0, h = B - low - (row ? 10 : 6), v = {x:8, y:h + 4, w:W - 16, h:low}, off = -4000, A = view === 'a';
    return [{x:A ? 8 : off, y:8, w:W - 16, h:h - 16, full:{x:A ? 0 : off, y:0, w:W, h}}, {x:A ? off : 8, y:6, w:W - 16, h:h - 10}, v]; };
  for(const s of SIMS) if(s.half){ const ph = s.phoneH, d = s.draw; s.phoneH = function(){ return on() ? height() + 146 : ph ? ph.call(this) : 540; }; s.draw = function(){ setup(); return d.apply(this, arguments); }; }
  const rs = resize; resize = function(){ setup(); return rs.apply(this, arguments); }; }
