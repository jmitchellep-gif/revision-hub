/* The phone layout (John, 26 Dec 2026: "Definitely go with the new layout"): the picture stays on the screen while the controls under it are used.
   Every section: Explore, Learn and Check along the top, one button that opens the list of simulations, and the lab's name at the foot of the page.
   A section with `half: true` keeps its one picture at the top, about half the screen high; `half: ['Circuit', 'Graph']` (or a function that gives the two names) has two pictures and shows one at a time, with a switch.
   Load after core/phone.js and core/phone-check.js. Does nothing above 760 px. */
/* a phone on its side is wider than 760: the page is laid out 740 wide and scaled up to fill it, so it gets the phone layout, never the laptop one */
{ const meta = document.querySelector('meta[name=viewport]'), base = meta && meta.content, turned = matchMedia('(orientation:landscape)');
  const fit = () => { const a = Math.max(screen.width, screen.height), b = Math.min(screen.width, screen.height); meta.content = turned.matches && b <= 500 && a > 760 ? 'width=740' : base; };
  if(meta && matchMedia('(pointer:coarse)').matches){ fit(); turned.addEventListener('change', fit); } }
{ const phone = () => innerWidth <= 760, wrap = $('#wrap'), body = document.body, SEG = () => seg.classList.contains('bare') ? 0 : 58, plain = t => String(t || '').replace(/<[^>]+>/g, '');
  const css = document.createElement('style'); css.textContent = `@media(max-width:760px){
.half1 .rail{display:none}.half1.simopen .rail,.half1.simopen .rail:not(:has(.tile:nth-child(4))){display:grid;grid-template-columns:1fr 1fr;gap:6px;position:absolute;z-index:40;top:var(--simtop,60px);left:8px;right:8px;width:auto;padding:8px;box-shadow:0 14px 40px rgba(0,0,0,.6);background:#0d1a21}
.half1.simopen .rail .tile{min-height:48px;padding:4px 8px}
.simrow{display:none}.half1 .simrow{display:flex;order:-4}.half1 .simrow:empty{display:none}
.halffoot #simPick{order:3;flex:1 1 100%}#simPick{flex:1 1 0;min-width:0;min-height:44px;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:4px 12px;font-size:1rem;line-height:1.1;text-align:left;white-space:normal}#simPick::before{display:none}#simPick svg{width:16px;height:16px;flex:none;fill:none;stroke:currentColor;stroke-width:2.4;transition:transform .15s}.simopen #simPick svg{transform:rotate(180deg)}
.half .halfseg #simPick{flex:1.7 1 0;padding:4px 8px}.half .halfseg [data-hv]{flex:1 1 0;padding:4px 6px}.half .halfseg [data-hv]::before{display:none}.halfseg.solo [data-hv],.half .halfseg.bare{display:none}
.half .halfseg{position:sticky;top:var(--say,0px);z-index:5;background:var(--card);padding-bottom:6px}
.half .canvas-wrap{padding-top:0}.half #stage{position:sticky;top:calc(var(--seg,58px) + var(--say,0px));z-index:4;display:block;margin-bottom:calc(var(--crop) - var(--sh));box-shadow:none}
.half.halfcut #stage{top:calc(var(--seg,58px) + var(--say,0px) - var(--w0));margin-top:calc(-1*var(--w0));margin-bottom:calc(var(--w1) - var(--sh));clip-path:inset(var(--w0) 0 calc(var(--sh) - var(--w1)) 0)}
.half #ovctl .onstage{z-index:5}.half1 .top.top{position:relative;flex-wrap:nowrap;gap:6px;padding:6px 8px;background:#0a1318}.half1 .top #modeSeg{order:0;flex:1 1 0;width:0;min-width:0;gap:6px;margin:0}.half1 .top #modeSeg button{padding:4px;min-height:44px}.half1 .top #homeLink{order:1;flex:none;width:44px;min-width:0;min-height:44px;padding:0;justify-content:center}.half1 .top #homeLink span{display:none}
.half1 .main{gap:8px;padding:6px 8px 8px}.half1 .stage-bar{order:5;border:0}
.halffoot{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:8px 12px 20px}.halffoot .brand{flex:1 1 100%}.halffoot #soundBtn.tool{display:flex;margin-left:auto}.halffoot #backStar.tool:not(.hidden){display:flex}

/* two or three choices share a row */
.half #ovctl :is(.tiles.one1,.tiles.one3,.tiles.w2,.tiles.w3):not(.w4){grid-auto-flow:row;grid-template-columns:repeat(auto-fit,minmax(92px,1fr))}.half #ovctl .tiles .tile{white-space:normal;line-height:1.1}
/* the choices are one short row above the sliders; the buttons for readings are straight under them. In Learn, controls that are locked for this step are put away */
.half #ovctl{gap:8px}.half #ovctl .ovbox[data-box="comp"]{order:-2;padding:0;background:none;border:0;box-shadow:none}.half #ovctl .ovbox[data-box="comp"] .oh{display:none}.half #ovctl .ovbox[data-box="comp"] .tiles{grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}.half #ovctl .ovbox[data-box="comp"] .tile{min-height:44px;padding:3px 4px;line-height:1.1;justify-content:center;text-align:center;white-space:normal}.half #ovctl .ovbox[data-box="comp"] .tile::before{display:none}
.half #ovctl .ovbox[data-box="sup"]{order:-1;padding-bottom:4px}.half #ovctl .ovbox[data-box="rd"]{order:0;padding:8px 10px}
.half #ovctl .ecbtn{display:flex;gap:8px}.half #ovctl .ecbtn .btn{flex:1 1 auto;width:auto;margin:0;padding:4px 10px}
.half.m-learn.quiet #ovctl .ovbox:has(.lk):not(:has(:is(button,input,select):not(.lk))),.half.m-learn.quiet #ovctl .ctl:has(input.lk),.half.m-learn.quiet .stage-bar:not(:has(#playBtn:not(.hidden):not(:disabled):not(.lk))){display:none}
/* a number to type in Learn: once the task has scrolled away, its answer box waits at the bottom */
.half1.numup #learnbar .cb-row{position:fixed;left:0;right:0;bottom:0;z-index:7;margin:0;padding:8px 12px;background:var(--card);box-shadow:0 -1px 0 rgba(159,195,208,.3);display:flex;gap:8px;align-items:center}.half1.numup #learnbar .cb-row .cb-num{display:flex;flex-flow:row nowrap;align-items:center;gap:8px;flex:1;margin:0;padding:0}.half1.numup #learnbar .cb-row .cb-num input{width:96px;min-width:0;min-height:44px}.half1.numup #learnbar .cb-row .btn{flex:1 1 90px;width:auto;margin:0}
/* Start and Pause wait at the bottom of the screen, so the picture is in view when they are pressed */
.half1 .stage-bar:has(#playBtn:not(.hidden)){position:sticky;bottom:var(--ans,0px);z-index:5;background:var(--card);padding:6px 8px;box-shadow:0 -1px 0 rgba(159,195,208,.3)}.half1 .stage-bar:has(#playBtn:not(.hidden)){flex-wrap:nowrap}.half1 .stage-bar:has(#playBtn:not(.hidden)) .sb-l{flex:0 0 auto;min-width:0;flex-wrap:nowrap;}.half1 .stage-bar .sb-l>*{flex:none}.half1 .stage-bar:has(#playBtn:not(.hidden)) #playBtn.main,.half1 .stage-bar:has(#playBtn:not(.hidden)) #playBtn{flex:1 1 auto}
/* the switches for labels and arrows are a row of their own under the bar */
.halftog{order:6;padding:6px 8px 10px;background:var(--card)}.halftog:not(:has(#toggles>*)){display:none}.halftog .toggles{display:flex;flex-wrap:wrap;gap:6px}.halftog .toggles .tool{min-height:44px}.half1.m-learn.quiet .halftog:not(:has(.glow,.tool:not(.lk))){display:none}
.halftog .tddmenu{top:auto;bottom:calc(100% + 8px)}.half1 .stage-bar:has(#playBtn:not(.hidden)) #resetBtn{width:46px;min-width:46px;padding:0;font-size:0 !important;gap:0;justify-content:center;display:flex;align-items:center}.half1 .stage-bar:has(#playBtn:not(.hidden)) #playBtn{flex:0 0 auto;min-width:108px;padding-left:8px;padding-right:8px}
/* the answer stays at the bottom of the screen until its own place is reached */
.half1.phq:not(.phb) #checkbar>.cb-row:has(#cbIn,#cbGoal,[data-cact=submit]){position:sticky;bottom:0;z-index:6;margin:0 -8px;padding:8px;background:var(--card);box-shadow:0 -1px 0 rgba(159,195,208,.3)}.half1.phq:not(.phb) #checkbar>:is(.cb-fb,.cb-row:has(.cb-fb):not(:has(#cbGoal,.btn))){background:var(--card);position:sticky;bottom:var(--ans,0px);z-index:6;margin:0}
.half1.phq:not(.phb) #checkbar>.cb-row:has(#cbIn,#cbGoal),.half1.half1 #checkbar>.cb-row .cb-num{display:flex;flex-flow:row nowrap;align-items:center;gap:8px;width:auto}.half1.half1 #checkbar>.cb-row .cb-num{flex:1;padding:0;margin:0}.half1.half1 #checkbar>.cb-row .cb-num label{flex:none}.half1.half1 #checkbar>.cb-row #cbIn{flex:0 1 96px;width:96px;min-width:0;min-height:44px;height:44px}.half1.half1 #checkbar>.cb-row .btn.primary{flex:1 1 90px;width:auto;min-height:44px;margin:0}.half.half1 #checkbar>.cb-row #cbGoal{margin:0;flex:3 1 0;min-width:0}
.half1.half1 #checkbar>.cb-row.two.two,.half1.half1 #checkbar>.cb-row.two.two .cb-num{flex-wrap:wrap}.half1.half1 #checkbar>.cb-row.two.two .cb-num{flex:1 1 100%}.half1.half1 #checkbar>.cb-row.two.two .cb-num label{flex:0 1 auto;white-space:normal}.half1.half1 #checkbar>.cb-row.two.two input{flex:0 0 96px;width:96px;min-width:0;min-height:44px}
.half1 #ovctl .tiles .tile{min-height:44px}/* Half-life with its buttons on the picture: they keep the height the picture leaves for them */.half1:not(.half) #ovctl>.sel~.tiles .tile{min-height:34px}
.half1 #ovctl .ovrow3.mv{grid-template-columns:minmax(0,1fr)}.half1 #ovctl .ovrow3.mv>*{grid-column:1/-1}.half1 #ovctl .ovrow3.mv .tiles{display:grid;grid-template-columns:1fr 1fr;gap:6px}
/* Half-life's list and buttons go under the picture, like every other section's controls */
.half #ovctl.ovctl:not(.multi){position:static !important;width:auto !important;transform:none !important;padding:8px !important;min-height:0}
.half1 #ovctl :is(.tile.sm,select,.stepper button,.stepper .btn){min-height:44px}
.half #ovctl .resbox .oh{flex-wrap:wrap}
/* the steps of a zoom sit under the picture they explain */
.half1 .pop.walk.side{top:auto;left:10px;right:10px;bottom:10px;width:auto;max-height:52dvh}
.halffoot .awmenu{top:auto;bottom:calc(100% + 4px)}.halffoot .awdd>button{min-height:40px;padding:4px 12px}
/* explanations use the whole width */
.half1 .pop.note.side .pbox,.half1 .pop.note .pbox{width:100%;max-width:none}
.half1 :is(#ovctl .btn,.stage-bar .btn,.stage-bar .tool,.learnbar .btn,.info .btn,.panel button){min-height:44px}.half1 #checkbar .cb-top .btn{min-height:44px}.half1 #ovctl input[type=range]{min-height:44px}
.half #ovctl .ovbox[data-box="again"]{order:-3;padding:0;background:none;border:0;box-shadow:none}
/* explanations keep the size of the rest of the text */
.half1 #pop .pbox{zoom:1 !important}
/* the countdown before a question waits at the bottom, so what was just made stays in view */
.half1 #lbReady{position:fixed;left:0;right:0;bottom:0;z-index:20;margin:0;border-radius:0;border-width:1.5px 0 0;background:var(--card);padding:8px 12px}.half1 #lbReady span{flex:1 1 100%}.half1 #lbReady .btn{flex:1 1 0;min-height:44px;justify-content:center}
.half1.phb #checkbar .cb-q{font-size:1.1rem;line-height:1.25}.half1.phb #checkbar{gap:6px}.half1.phb #checkbar .cb-opts{gap:5px}.half1.phb #checkbar .cb-opts .tile{font-size:1rem;line-height:1.2;padding:4px 12px;min-height:44px}
.halfend .stage{height:0;min-height:0;overflow:hidden;border:0;padding:0;margin:0}
}

.halfsay{position:fixed;top:0;left:0;right:0;z-index:6;padding:8px 12px 6px;background:var(--card);color:#fff7c2;font-size:1rem;font-weight:700;line-height:1.3}
/* a phone on its side: the controls sit beside the picture */
@media(max-width:760px) and (min-width:520px) and (max-height:500px){
.half #wrap{width:56%;min-height:var(--crop);display:grid;grid-template-columns:100% 78.5%;align-items:start}.half #stage{grid-area:1/1;top:var(--say,0px)}.half.halfcut #stage{top:calc(var(--say,0px) - var(--w0))}.half #ovctl.ovctl{grid-area:1/2;margin:0;width:auto !important;padding:0 8px 8px !important}.half .halfseg{position:static}
.half #ovctl .tiles .tile{padding-left:4px;padding-right:4px}.half #ovctl .tiles .tile::before{display:none}
.half #ovctl .pn-row .tile{width:48px;min-width:0;padding:4px}.half #ovctl .pn-v{width:46px;min-width:0}.half #ovctl .pn-name{flex:1 0 auto;width:auto;white-space:nowrap}
.half1 .pop.walk.walk{left:57%;right:8px;top:8px;bottom:8px;width:auto;max-height:none;overflow:auto}
/* Start at the bottom right and the answer at the bottom left, on one line */
.half1.half1 .stage-bar.stage-bar:has(#playBtn:not(.hidden)){bottom:0;margin-left:62%}.half1.phq:not(.phb) #checkbar>.cb-row:has(#cbIn,#cbGoal,[data-cact=submit]){margin-right:40%}
}
@media(max-width:375px){.half1 #checkbar .cb-top .btn{padding:4px 8px}.half1 #checkbar .cb-top{gap:4px}}
@media(min-width:761px){.halfseg,.halfsay,.simrow{display:none}}`; document.head.append(css);
  /* the lab's name, its route and the way back go to the foot of the page, so the picture and the first slider fit on the screen */
  const foot = document.createElement('div'), top = $('.top'), all = []; foot.className = 'halffoot';
  const togs = document.createElement('div'), togHome = $('#toggles').parentNode; togs.className = 'halftog'; const footer = yes => { const tg = $('#toggles'); if(yes !== (tg.parentNode === togs)){ if(yes){ togs.append(tg); $('.stage-bar').after(togs); } else { togHome.prepend(tg); togs.remove(); } } const h = $('#homeLink'); if(yes && h && h.parentNode !== top) top.append(h); if(yes === foot.isConnected) return; if(yes){ all.length = 0; all.push(...[...top.children].filter(e => e !== h)); foot.append(...all.filter(e => e.id !== 'modeSeg')); $('.app').append(foot); } else { all.forEach(e => top.append(e)); if(h) $('#backStar').before(h); foot.remove(); } };
  const seg = document.createElement('div'); seg.className = 'phseg halfseg hidden'; seg.innerHTML = '<button class="tile" data-hv="a"></button><button class="tile" data-hv="b"></button>'; wrap.before(seg);
  let view = 'a', said = '', split = true;
  /* the list of simulations: one button shows which is open, and the lab's own list drops down under it */
  const row = document.createElement('div'), pickB = document.createElement('button'), main = $('.app .main'); row.className = 'simrow'; pickB.id = 'simPick'; pickB.className = 'tile'; pickB.type = 'button'; pickB.setAttribute('aria-expanded', 'false'); row.append(pickB); main.prepend(row);
  const drop = yes => { if(yes === body.classList.contains('simopen')) return; body.classList.toggle('simopen', yes); pickB.setAttribute('aria-expanded', yes); if(yes) body.style.setProperty('--simtop', Math.round(pickB.getBoundingClientRect().bottom + scrollY - (main.offsetParent ? main.offsetParent.getBoundingClientRect().top + scrollY : 0) + 6) + 'px'); if(yes) $('#rail').scrollIntoView({block:'nearest'}); };
  pickB.addEventListener('click', e => { e.stopPropagation(); audio(); drop(!body.classList.contains('simopen')); });
  document.addEventListener('click', e => { if(body.classList.contains('simopen') && (e.target.closest('#rail .tile') || !e.target.closest('#rail'))) drop(false); });
  document.addEventListener('keydown', e => { if(e.key === 'Escape') drop(false); });
  const place = inSeg => { const want = curQ() ? foot : inSeg ? seg : row; /* in a question the list waits at the foot of the page, so the question keeps the screen */ if(pickB.parentNode !== want) want.prepend(pickB); const n = app.sim ? inSeg && !seg.classList.contains('solo') && app.sim.short || app.sim.name : ''; if(pickB.dataset.n !== n){ pickB.dataset.n = n; pickB.innerHTML = `<span>${n}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg>`; } };
  /* the owner's drawings are drawn for one height: they get a little shorter where the screen needs it, never less than 85% */
  const wide = () => innerWidth >= 520 && innerHeight <= 500, natH = s => { if(s.cutY) return innerHeight >= 560 || wide() ? s.fullH() : 0; const n = s.fullH(), r = wide() ? innerHeight + 40 : innerHeight - 230; const low = n*(s.natMin || .85); return r >= low ? Math.min(n, r) : wide() ? low : 0; };
  const room = () => !app.sim.halfNat || natH(app.sim) > 0; /* halfNat: the picture keeps its own height, and stays on the screen where there is room for it */
  const on = () => phone() && app.sim && app.sim.half && room() && !app.sim.plot && !(curQ() && curQ().kind === 'board');
  window.halfOn = () => !!on() && !app.sim.halfNat; /* a section that works out its second panel itself asks this */
  const show = v => { view = v; seg.querySelectorAll('[data-hv]').forEach(b => b.setAttribute('aria-pressed', b.dataset.hv === v)); };
  /* the step's task in words (some tasks change as the step goes on) */
  const doText = () => { const st = curStep(); return st && st.do ? plain(lstr(st.do, app.sim, lrn())) : ''; };
  /* while plotting, the reading to plot is named beside the task, because its row of the table may have scrolled away */
  const reading = () => { const P = app.sim.plot, r = P && !P.done && P.pickOdd == null && P.rows[P.cur]; return r ? ` Reading\u00a0${P.cur + 1}:\u00a0${[r[0], r[1]].map((v, i) => plotNum(v, [P.x, P.y][i].dp == null ? 2 : [P.x, P.y][i].dp)).join(',\u00a0')}` : ''; };
  const names = () => typeof app.sim.half === 'function' ? app.sim.half() : app.sim.half;
  const setup = () => { const o = on(); body.classList.toggle('half', !!o); const one = !!(phone() && app.sim); place(!!o); seg.classList.toggle('solo', !(o && split && names() !== true)); /* one picture and the list at the foot: nothing above the picture */ { const none = seg.classList.contains('solo') && !!curQ(); if(seg.classList.contains('bare') !== none){ seg.classList.toggle('bare', none); body.style.setProperty('--seg', none ? '0px' : '58px'); } } if(!one) drop(false); body.classList.toggle('half1', one); footer(one); seg.classList.toggle('hidden', !o); const pl = one && !o; /* graph paper, or a section with more than two pictures */ body.classList.toggle('halfend', !!(one && app.mode === 'check' && chk() && chk().i >= chk().set.length)); if(!o && !pl){ say.classList.add('hidden'); task(''); return; } if(pl){ const L = app.mode === 'learn' && lrn(), q = curQ(); task(L ? L.ph === 'do' ? doText() : '' : q && !chk().solved ? plain(q.q) : ''); return; } const n = names(); if(n !== true) seg.querySelectorAll('[data-hv]').forEach((b, i) => { if(b.textContent !== n[i]) b.textContent = n[i]; });
    /* each Learn step and each question opens on the picture its words are about; after that it stays where the student puts it */
    const L = app.mode === 'learn' && lrn(), c = app.mode === 'check' && chk(), q = curQ(), st = L && L.ph !== 'done' && curStep(), words = st ? doText() : q ? plain(q.q) : '', key = [app.sim.id, app.mode, L ? L.i : c ? c.i + words : ''].join(); if(key !== said){ said = key; show(/graph|readings|table|line/i.test(words) ? 'b' : 'a'); }
    task(L ? L.ph === 'do' ? words : '' : q && !c.solved ? words : ''); };
  /* the task in one or two lines above the picture, once its own panel has been scrolled away */
  const say = document.createElement('div'); say.className = 'halfsay hidden'; body.append(say); let now = '', at = ''; const tap = t => t.replace(/\bClick\b/g, 'Tap').replace(/\bclick\b/g, 'tap');
  const task = t => { now = t; t = t && tap(t) + (app.sim && !(curQ() && curQ().kind === 'board') ? reading() : ''); const bar = $(app.mode === 'learn' ? '#learnbar .lb-q' : '#checkbar .cb-q'), r = bar && bar.getBoundingClientRect(), off = !!t && !!r && r.top < 0 && r.bottom < 60; if(say.textContent !== t) say.textContent = t; if(say.classList.contains('hidden') === off){ say.classList.toggle('hidden', !off); } body.style.setProperty('--say', off ? say.offsetHeight + 'px' : '0px'); const lb = $('#learnbar'), up = off && app.mode === 'learn' && !!(curStep() && curStep().num) && !!$('#learnbar .cb-row input'); if(up !== body.classList.contains('numup')){ lb.style.minHeight = up ? lb.offsetHeight + 'px' : ''; body.classList.toggle('numup', up); } };
  addEventListener('scroll', () => { if(!body.classList.contains('half1')) return; if(now) task(now); if(on()){ const r = wrap.getBoundingClientRect(), need = SEG() + shown() + (parseFloat(body.style.getPropertyValue('--say')) || 0); seg.style.transform = r.bottom < need ? `translateY(${Math.round(r.bottom - need)}px)` : ''; /* a part of the picture that can be dragged moves with it */ if(app.sim.halfNat){ const d = Math.round(cv.getBoundingClientRect().top - r.top); for(const e of document.querySelectorAll('#ovctl .onstage')) e.style.transform = d ? `translateY(${d}px)` : ''; } } }, {passive:true});
  let finger = false, later = null; document.addEventListener('pointerdown', () => { finger = true; }, true); for(const k of ['pointerup', 'pointercancel']) document.addEventListener(k, () => { finger = false; if(later){ const f = later; later = null; setTimeout(f, 250); } }, true);
  /* a new step and the end of Learn start at the top */
  const rl = renderLearn; renderLearn = function(){ const r = rl.apply(this, arguments), L = app.mode === 'learn' && lrn(), k = L ? L.i + L.ph : ''; if(phone()) words('#learnbar .lb-q'); if(k !== at){ at = k; if(L && phone() && L.ph !== 'shown' && L.ph !== 'ready'){ const go = () => scrollTo(0, 0); /* a new question always opens at its top (John, 28 Dec) */ if(finger) later = go; /* never move the page under a finger */ else go(); } } return r; };
  const words = sel => { const e = $(sel); if(!e) return; const w = document.createTreeWalker(e, 4); while(w.nextNode()){ const n = w.currentNode, t = tap(n.data); if(t !== n.data) n.data = t; } };
  const rc = renderCheck; renderCheck = function(){ const r = rc.apply(this, arguments); if(phone()) words('#checkbar .cb-q'); const a = $('#checkbar>.cb-row:has(#cbIn,#cbGoal,[data-cact=submit])'); if(phone()) for(const w of document.querySelectorAll('#checkbar>.cb-row:has(input:not([type=range]))')){ w.classList.remove('two'); const i = [...w.querySelectorAll('input:not([type=range])')], edge = w.getBoundingClientRect().right + 1; if(i.length > 1 || i.some(e => e.offsetWidth < 78) || [...w.querySelectorAll('.btn')].some(e => e.getBoundingClientRect().right > edge)) w.classList.add('two'); } body.style.setProperty('--ans', (a && getComputedStyle(a).position === 'sticky' ? a.offsetHeight : 0) + 'px'); return r; };
  show('a'); seg.addEventListener('click', e => { const b = e.target.closest('[data-hv]'); if(b){ audio(); show(b.dataset.hv); app.sim.draw(); } });
  /* on its side: the steps of a zoom open beside the picture, so the picture comes up the screen */
  document.addEventListener('click', e => { if(on() && wide() && e.target.closest('[data-act="walk"],[data-act="zoom"]')) scrollTo(0, scrollY + wrap.getBoundingClientRect().top); });
  /* the first reading that is taken shows on the graph or in the table */
  document.addEventListener('click', e => { if(on() && split && app.sim.pts && !app.sim.pts.length && e.target.closest('#ovctl [data-act="take"]')) show('b'); }, true);
  const height = () => Math.max(Math.round(clamp(innerHeight*.42, 260, 380)), app.sim.halfH ? Math.min(app.sim.halfH(), innerHeight - 250) : 0);
  /* a section that draws its second panel lower down on the same stage says where that panel starts (`cutY`): the screen shows one part or the other */
  const cut = () => on() && (app.sim.cutY > 0 || strip() > 20) && names() !== true, shown = () => { if(!cut()) return on() && (app.sim.halfFit || app.sim.halfNat) ? low() : height(); const [a, b] = parts(); return b - a; }, strip = () => app.sim.halfFit ? (parseFloat(wrap.style.getPropertyValue('--sh')) || H) - H : 0,
    /* in the Forces Lab core/phone.js puts the small graph in a strip above the picture, so the graph is the first part of the stage and the picture the second */
    parts = () => { const y = strip() || app.sim.cutY, first = strip() ? view === 'b' : view === 'a'; return first ? [0, y] : [y, low()]; }, low = () => (parseFloat(wrap.style.getPropertyValue('--crop')) || H) ;
  let tallH = 0, tallFor = '', drawn = false; /* the stage height, changed at most once for each time it is drawn */ const tallCut = nat => { const k = [app.sim.id, app.sim.v, app.sim.view, app.sim.k, innerHeight, innerWidth].join(); if(k !== tallFor){ tallFor = k; tallH = nat; drawn = false; } else { const over = app.sim.cutY - height(); if(drawn && over > 2){ tallH = Math.max(420, Math.round(tallH - over)); drawn = false; } } return tallH; };
  const frame = () => { const c = cut(); body.classList.toggle('halfcut', c); if(!c) return; const [a, b] = parts(); wrap.style.setProperty('--w0', a + 'px'); wrap.style.setProperty('--w1', b + 'px'); };
  const bench = typeof enBench === 'function' ? enBench : null; if(typeof enBench === 'function') enBench = function(f, fh, row){ if(!on()) return bench(f, fh, row); if(split !== f < 1){ split = f < 1; setTimeout(setup, 0); } if(f >= 1) return bench(f, fh, row); const B = labDrawn(); labBench(B); const low = row ? 62 : 0, h = B - low - (row ? 10 : 6), v = {x:8, y:h + 4, w:W - 16, h:low}, off = -4000, A = view === 'a';
    return [{x:A ? 8 : off, y:8, w:W - 16, h:h - 16, full:{x:A ? 0 : off, y:0, w:W, h}}, {x:A ? off : 8, y:6, w:W - 16, h:h - 10}, v]; };
  for(const s of SIMS){ const ph = s.phoneH, d = s.draw; if(s.halfNat){ s.fullH = () => ph.call(s); s.phoneH = () => phone() && app.sim === s && natH(s) || ph.call(s); } if(s.half && !s.halfNat) s.phoneH = function(){ return on() ? this.halfFit ? this.halfFit + Math.max(Math.min(this.halfTall, innerHeight - 250), height()) : cut() ? tallCut(ph ? ph.call(this) : 540) : height() + 146 : ph ? ph.call(this) : 540; }; s.draw = function(){ setup(); const r = d.apply(this, arguments); if((this.halfFit || this.cutY !== undefined) && on()){ const two = this.halfFit ? strip() > 20 : this.cutY > 0; if(two !== split){ split = two; setup(); } } frame(); drawn = true; return r; }; }
  /* a finger that starts on a slider and scrolls the page leaves the slider as it was */
  let was = null; document.addEventListener('pointerdown', e => { was = phone() && e.pointerType === 'touch' && e.target.matches && e.target.matches('#ovctl input[type=range]') ? {k:e.target.dataset.k, v:e.target.value} : null; }, true);
  document.addEventListener('pointercancel', () => { const i = was && $(`#ovctl input[data-k="${was.k}"]`); if(i && i.value !== was.v){ i.value = was.v; i.dispatchEvent(new Event('input', {bubbles:true})); i.dispatchEvent(new Event('change', {bubbles:true})); } was = null; }, true);
  /* plotting with a finger: a tap places a cross, a short hold or a sideways drag moves it, and a swipe up or down scrolls the page */
  let pt = null, live = false; const mine = e => phone() && e.pointerType === 'touch' && e.target === cv && app.sim && app.sim.plot && !(curQ() && curQ().kind === 'board') && !body.classList.contains('lb-wait');
  const begin = () => { if(!pt) return; clearTimeout(pt.t); const p = pt; pt = null; live = true; app.sim.pointer('down', ...p.at); app.sim.draw(); };
  wrap.addEventListener('pointerdown', e => { live = false; if(!mine(e)) return; e.stopPropagation(); pt = {at:stagePt(e), x:e.clientX, y:e.clientY, t:setTimeout(begin, 200)}; }, true);
  wrap.addEventListener('pointermove', e => { if(!pt || !mine(e)) return; const dx = Math.abs(e.clientX - pt.x), dy = Math.abs(e.clientY - pt.y); if(dx > 8 && dx > dy) begin(); else { e.stopPropagation(); if(dy > 8){ clearTimeout(pt.t); pt = null; } } }, true);
  wrap.addEventListener('pointerup', e => { if(pt && mine(e)) begin(); }, true);
  wrap.addEventListener('pointercancel', () => { if(pt) clearTimeout(pt.t); pt = null; live = false; }, true);
  wrap.addEventListener('touchmove', e => { if(live && app.sim && app.sim.plot && e.cancelable) e.preventDefault(); }, {passive:false});
  if(typeof txt === 'function'){ const t0 = txt; txt = (t, ...a) => t0(phone() && typeof t === 'string' && /\b[Cc]lick\b/.test(t) ? tap(t) : t, ...a); }
  const rs = resize; resize = function(){ setup(); const r = rs.apply(this, arguments); if(phone() && app.sim && app.sim.plot) cv.style.touchAction = 'pan-y'; return r; }; }
