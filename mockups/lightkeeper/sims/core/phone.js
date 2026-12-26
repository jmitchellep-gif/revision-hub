/* Every lab on a phone. The stage keeps the shape its drawing expects; the part meant for controls is cut off and the controls go underneath.
   The numbers box and the small live graph move to a strip above the picture, so they never cover it; when a section has both, a switch picks one.
   Load after the lab's own scripts, before labStart. Works with core/phone.css. */
{ const isPhone = () => innerWidth <= 760, wrap = $('#wrap'), isBoard = () => { const q = curQ(); return !!q && q.kind === 'board'; };
  const HB = 390, HS = 540, GH = 190; let strip = 0, want = 0, had = {g:false, n:false}, pick = 'n', last = '', inDraw = false, said = '';
  /* a board with cards on it grows until every card shows */
  let grow = 0, grownFor = null;
  /* core/phone-check.js (not in the Radioactivity Lab) gives a board the height that is left on the screen */
  const tall = () => isBoard() ? (window.phoneBoard ? window.phoneBoard(HB) : HB) + (curQ() === grownFor ? grow : 0) : app.sim && app.sim.phoneH ? app.sim.phoneH() : HS;
  const crop = h => { const s = app.sim; if(!s || !s.overlay || isBoard()) return h; const o = s.overlay(), low = o && o.boxes ? o.boxes.filter(b => b.y > h*.5 && !b.keep) : []; return low.length ? Math.round(Math.min(...low.map(b => b.y)) - 4) : h; };
  const seg = document.createElement('div'); seg.className = 'phseg hidden'; seg.innerHTML = '<button class="tile" data-ph="n">Numbers</button><button class="tile" data-ph="g">Graph</button>'; wrap.before(seg);
  const mark = () => seg.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.ph === pick)); mark();
  seg.addEventListener('click', e => { const b = e.target.closest('[data-ph]'); if(b){ pick = b.dataset.ph; mark(); app.sim.draw(); } });

  /* a question with nothing drawn on its board does not show an empty board */
  const stage = wrap.closest('.stage'), bare = () => { const q = curQ(); return isBoard() && (!q.a || q.a.type !== 'dd') && /^\(\)\s*=>\s*boardB0\([^;&]*\)$/.test(String(q.fig)); };
  let wide = 0; const width = () => (wide = wrap.clientWidth || wide);
  const desk = resize, ov = renderOv, pt = stagePt, mg = miniGraph, rb = roBox, pl = pill;
  resize = function(){ if(!app.sim) return; if(!isPhone()){ if(last){ last = ''; stage.classList.remove('nofig'); strip = 0; ['--sh', '--crop'].forEach(k => wrap.style.removeProperty(k)); } return desk(); }
    stage.classList.toggle('nofig', bare()); const w = width(), h = tall(), c = crop(h), S = isBoard() ? 0 : strip; W = w; H = h; wrap.style.setProperty('--sh', S + h + 'px'); wrap.style.setProperty('--crop', S + c + 'px'); last = [w, h, c, S, bare()].join();
    DPR = window.devicePixelRatio || 1; cv.style.touchAction = app.sim.plot ? 'none' : 'pan-y'; cv.width = Math.round(w*DPR); cv.height = Math.round((S + h)*DPR); ctx.setTransform(DPR, 0, 0, DPR, 0, S*DPR); if(app.sim.resize) app.sim.resize();
    if(isBoard()) drawFig(curQ()); else app.sim.draw(); if(typeof renderDDov === 'function') renderDDov();
    const dd = $('#ddov'), q = curQ(); if(isBoard() && dd && !dd.classList.contains('hidden')){ if(q !== grownFor){ grownFor = q; grow = 0; } const more = dd.scrollHeight - dd.clientHeight; if(more > 1 && grow < 900){ grow += more + 4; resize(); } } };
  const fit = () => { if([width(), tall(), crop(tall()), isBoard() ? 0 : strip, bare()].join() !== last) resize(); };
  renderOv = function(){ if(!isPhone()) return ov(); fit(); ov(); if(isBoard()) seg.classList.add('hidden');
    const s = app.sim, o = s && s.overlay ? s.overlay() : null; if(o && o.boxes) [...$('#ovctl').children].forEach((el, i) => { const b = o.boxes[i]; if(!b) return; const up = !(window.halfOn && window.halfOn()) /* core/phone-half.js: every control goes under the picture */ && (!!b.keep || b.y <= H*.5); el.classList.toggle('onstage', up); /* the picture starts below the strip */ if(up) el.style.top = Math.round(b.y + (isBoard() ? 0 : strip)) + 'px'; }); };
  /* a board also grows when a card moves on it */
  const rd = renderDDov; let busy = false; renderDDov = function(){ const r = rd.apply(this, arguments), dd = $('#ddov'); if(!busy && isPhone() && isBoard() && dd && !dd.classList.contains('hidden') && dd.scrollHeight - dd.clientHeight > 1){ busy = true; try{ resize(); } finally { busy = false; } } return r; };
  stagePt = function(e){ const p = pt(e); return isPhone() && !isBoard() ? [p[0], p[1] - strip] : p; };

  /* a section whose graphs already fit side by side keeps its own layout */
  const on = () => inDraw && isPhone() && !isBoard();
  miniGraph = function(o){ if(!on() || app.sim.id === 'motion') return mg(o); had.g = true; const show = !had.n || pick === 'g'; if(show){ want = GH; ground(); } return mg(Object.assign({}, o, {x:8, y:show ? 6 - strip : -4000, w:W - 16, h:GH - 12})); };
  roBox = function(x, y, rows, w){ if(!on()) return rb(x, y, rows, w); had.n = true; if(pick === 'g' && seen.g) return 0; const h = 14 + rows.length*24; want = Math.max(want, h + 12); ground(); rb(8, 6 - strip, rows, W - 16); return h; };
  let seen = {g:false, n:false};
  /* small print on the stage is bigger, and cards on a board are never shrunk: the board grows instead */
  const tx = txt, tz = tw, zs = z => Math.max(z || 14, 13); txt = (s, x, y, o = {}) => tx(s, x, y, Object.assign({}, o, {size:zs(o.size)})); tw = (s, z, w) => tz(s, zs(z), w);
  const fd = fitDDov; fitDDov = el => { if(isPhone()){ if(el.firstElementChild) el.firstElementChild.style.zoom = ''; } else fd(el); };
  /* labels stay on the screen; one whose place is off the screen is left out */
  pill = function(s, x, y, o = {}){ const bd = isBoard(), WW = bd ? W*DPR/ctx.getTransform().a : W, /* a phone board is drawn smaller */ m = bd ? 36 : 4; if(isPhone() && inDraw && o.align === 'center' && (x < 0 || x > WW)) return 0; if(!isPhone() || !(inDraw || bd) || x < 0 || x > WW) return pl(s, x, y, o); let q = o, w; const wide = z => tw(s, Math.round(z*1.12), o.w || 650) + (o.pad || 9)*2 + (o.bar ? 4 : 0);
    w = wide(o.size || 13); while(w > WW - 2*m && (q.size || 13) > 10){ q = Object.assign({}, q, {size:(q.size || 13) - .5}); w = wide(q.size); }
    /* still too long: two lines, split at the colon or the middle space */
    if(w > WW - 2*m && / /.test(s)){ const at = s.indexOf(': ') > 0 ? s.indexOf(': ') + 1 : [...s].reduce((b, c, i) => c === ' ' && Math.abs(i - s.length/2) < Math.abs(b - s.length/2) ? i : b, s.indexOf(' ')); const a = s.slice(0, at), b = s.slice(at + 1); pl(a, WW/2, y, Object.assign({}, q, {align:'center'})); return pill(b, WW/2, y + 29, Object.assign({}, o, {align:'center', bar:undefined})); }
    const l = q.align === 'center' ? x - w/2 : q.align === 'right' ? x - w : x, d = clamp(l, m, Math.max(m, WW - w - m)) - l; return pl(s, x + d, y, q); };

  let filled = false; const ground = () => { if(filled || !want) return; filled = true; ctx.fillStyle = '#0c171e'; ctx.fillRect(0, -strip, W, strip); };
  for(const s of SIMS){ const d = s.draw; s.draw = function(){ if(!isPhone() || isBoard()) return d.apply(this, arguments);
    const words = ($('#doNow').textContent + $('#learnbar').textContent); if(app.mode === 'learn' && words !== said){ said = words; if(/graph/i.test(words)) pick = 'g'; else if(/read|number/i.test(words)) pick = 'n'; mark(); }
    want = 0; had = {g:false, n:false}; inDraw = true; filled = false; try{ d.apply(this, arguments); } finally { inDraw = false; }
    const both = had.g && had.n; seg.classList.toggle('hidden', !both); const again = seen.g !== had.g || seen.n !== had.n; seen = had; if(want !== strip || again){ strip = want; resize(); } }; }
  /* the chosen section is always in view in the row of sections */
  const rail = renderRail; renderRail = function(){ const r = $('#rail'), x = r.scrollLeft; rail(); if(!isPhone()) return; r.scrollLeft = x; const t = r.querySelector('[aria-pressed="true"]'); if(t) r.scrollLeft = t.offsetLeft - r.offsetLeft - (r.clientWidth - t.offsetWidth)/2; };
  /* each new question starts at the top of the screen, with its picture under it */
  const sq = startQ; startQ = function(){ const r = sq.apply(this, arguments); if(isPhone() && chk() && chk().i > 0) requestAnimationFrame(() => $('#checkbar').scrollIntoView({block:'start'})); return r; };
  addEventListener('resize', () => resize()); addEventListener('load', () => resize()); setTimeout(() => resize(), 300); }
