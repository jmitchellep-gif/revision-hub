/* The activities' own look and lesson inside a simulation (3 Jan 2027, after John: a lesson has to have the student doing something, and finishing has to mean something).
   Loaded by frame/frame.js into every lab but Radioactivity, for a page opened from a key idea (…&from=S18). Nothing here changes a lab opened any other way.
     Learn       one step at a time in the panel beside the picture: the idea in a line, something to do in the simulation, then a question about what happened. No pop-ups.
                 The steps are the lab's own learnSteps() and TEACH words, only the ones on this key idea (COSMOS_LAB_LESSONS in ../lab-map.js), plus NIGHT_STEPS (night-steps.js).
     Check       the lab's own quiz, with the marking in the panel instead of a pop-up, and an end that says what was wrong and where to go.
     Explore     the lab's own controls and cards.
   The look is night.css. F = the strip (frame/steps.js), which the last button of a lesson or quiz uses. */
{
const star = (/[#&]from=(S\d+)/.exec(location.hash) || [])[1], root = document.documentElement, PHONE = matchMedia('(max-width:760px)');
const F = (() => { try{ return parent !== window && parent.Steps || null; }catch(e){ return null; } })();
const plan = () => (window.COSMOS_LAB_LESSONS || {})[star];
const css = getComputedStyle(root), tok = n => css.getPropertyValue(n).trim(), esc = t => String(t).replace(/[&<>"]/g, c => '&#' + c.charCodeAt(0) + ';');
const ICO = {ok:'<svg class="nti ok" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12"/><path d="M6.500 12.500l4 4 7.500-8.500"/></svg>', no:'<svg class="nti no" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12"/><path d="M8 8l8 8M16 8l-8 8"/></svg>',
  go:'<svg class="nta" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>', back:'<svg class="nta" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>'};

/* ---- the picture: the site's navy card, not a dark bench ---- */
{ const MAP = {'#0b1a20':tok('--dash-now'), '#8a5a36':tok('--dash-night')}, P = CanvasRenderingContext2D.prototype;
  for(const k of ['fillStyle', 'strokeStyle']){ const d = Object.getOwnPropertyDescriptor(P, k); Object.defineProperty(P, k, {configurable:true, get(){ return d.get.call(this); }, set(v){ d.set.call(this, root.classList.contains('nt') && MAP[v] || v); }}); }
  /* the room and the wooden edge round it go; what the simulation draws stays */
  const flat = () => { ctx.fillStyle = tok('--dash-now'); ctx.fillRect(0, 0, W, H); };
  const room = drawLab; drawLab = function(){ return root.classList.contains('nt') ? flat() : room.apply(this, arguments); };
  const bg = boardBg; boardBg = function(title){ if(!root.classList.contains('nt')) return bg(title); flat(); const R = {x:16, y:14, w:W - 32, h:H - 28}; BOARDR = R; return R; }; }

/* the card is narrower than the lab's own stage was tall, so the picture is drawn a little larger; the controls on it follow (--ntz in night.css) */
{ let Z = 1, mine = false; const rz = resize, pt = stagePt;
  resize = function(){ if(PHONE.matches || !app.sim){ Z = 1; root.style.removeProperty('--ntz'); return rz.apply(this, arguments); }
    const r = $('#wrap').getBoundingClientRect(); if(r.width < 90 || r.height < 90) return; const d = window.devicePixelRatio || 1; Z = Math.max(.8, Math.min(1.3, r.width/640, r.height/570)) /* under 600 wide a lab uses its phone drawing */; root.style.setProperty('--ntz', Z.toFixed(3));
    DPR = d*Z; mine = true; cv.width = Math.round(r.width*d); mine = false; cv.height = Math.round(r.height*d); W = r.width/Z; H = r.height/Z; ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    if(app.sim.resize) app.sim.resize(); const q = curQ(); if(q && q.kind === 'board') drawFig(q); else app.sim.draw(); if(typeof renderDDov === 'function') renderDDov(); renderOv(); };
  stagePt = function(e){ const p = pt(e); return PHONE.matches ? p : [p[0]/Z, p[1]/Z]; };
  /* the lab's own listeners kept the old resize: whenever that one sets the picture's size, this one follows before anything is shown */
  const wd = Object.getOwnPropertyDescriptor(HTMLCanvasElement.prototype, 'width'); Object.defineProperty(cv, 'width', {configurable:true, get(){ return wd.get.call(this); }, set(v){ wd.set.call(this, v); if(!mine && !PHONE.matches) queueMicrotask(() => resize()); }}); }
/* the words as large as fit: nothing in the panel scrolls unless it has to */
const fitBody = bar => { const b = bar.querySelector('.nt-body'); if(!b || PHONE.matches) return; const k = innerWidth >= 1400 && innerHeight >= 800 ? 1.14 : innerWidth >= 1250 ? 1.04 : 1, over = () => b.scrollHeight > b.clientHeight + 1, sh = to => { let z = k; do{ b.style.zoom = z.toFixed(2); z -= .04; } while(over() && z >= to); };
  b.classList.remove('t1', 't2'); sh(.92); for(const t of ['t1', 't2']) if(over()) b.classList.add(t); if(over()) sh(.82); };   /* once answered on a short screen: the finished task goes, then the answers nobody chose */

/* ---- the lesson ---- */
if(star && plan()){
  const KEY = 'lesson-' + star, secs = [];
  const own = () => { const s = app.sim, P = plan(), full = learnTeach(s.id, addLearnDg(s.id, s.learnSteps())), more = (window.NIGHT_STEPS || {})[star]; return P === 'all' ? full : P.map(k => typeof k === 'number' ? full[k] : Object.assign({own:true}, more(s)[k])).filter(Boolean); };
  startLearn = function(){ const s = app.sim, sv = store(KEY) || {}, L = {steps:own(), lvl:'std', i:0, ph:'do', pick:null, res:[], sc:[], log:[], view:null}; LRN[s.id] = L;
    if(sv.n === L.steps.length && sv.i < sv.n) Object.assign(L, {i:sv.i, res:sv.res}); enterStep(L); return L; };
  const keep = L => store(KEY, L.ph === 'end' ? null : {n:L.steps.length, i:L.ph === 'fb' ? L.i + 1 : L.i, res:L.res});
  const quizOf = st => st.name || st.pred;
  const after = st => st.dd ? 'dd' : st.num && !quizOf(st) ? 'num' : quizOf(st) ? 'ask' : 'fb';
  enterStep = function(L){ const st = L.steps[L.i]; Object.assign(L, {pick:null, miss:null, tries:0, msg:null, fb:null, t:0, lab:true, view:null, did:false, bad:null, ph:'set'}); DDS.lrn = null;
    if(!st){ L.ph = 'end'; finished(L); return; }
    app.playing = false; if(st.setup) st.setup(app.sim, L); L.run = app.playing; app.playing = false;
    L.ph = st.test ? 'do' : after(st); if(L.run) L.ph = 'watch'; };
  learnTick = function(dt){ const L = lrn(); if(!L || L.ph !== 'do') return; lockT -= dt; if(lockT <= 0){ lockT = .2; applyLock(); updateDim(); } const st = curStep(); if(!st || !st.test) return; L.t += dt;
    if(st.test(app.sim, L, dt)){ L.did = true; app.playing = false; blip(700, .06, .04); L.ph = after(st); if(L.ph === 'fb') mark(L, true, ''); all(); if(PHONE.matches) scrollTo({top:0, behavior:'smooth'}); } };
  const mark = (L, right, why) => { const st = curStep(); L.ph = 'fb'; app.playing = false; L.res[L.i] = right && !L.tries ? 'y' : 'n'; L.sc[L.i] = true; L.fb = {right, why, ok:lstr(st.ok, app.sim, L) || ''}; blip(right ? 880 : 300, .12, .05); keep(L); };
  const all = () => { renderLearn(); renderControls(); renderTools(); renderPlay(); app.sim.draw(); };
  /** A lesson counts as done only when the student has answered it: every step is, or it can't get here. */
  const finished = L => { keep(L); try{ const l = JSON.parse(localStorage.getItem('lk-learned') || '[]'); l.push({id:'lab-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10), star, t:Date.now()}); localStorage.setItem('lk-learned', JSON.stringify(l)); }catch(e){} if(F && F.paint) setTimeout(F.paint, 50); };
  finishStep = function(){};
  const title = st => lstr(st.title, app.sim, lrn()) || '';

  const opts = (q, L) => `<div class="nt-opts${q.o.every(o => String(o).replace(/<[^>]+>/g, '').length < 15) && q.o.length < 4 ? ' row' : ''}">${q.o.map((o, i) => { const show = L.ph === 'fb', c = show && i === q.c ? (L.pick === i ? 'right' : 'truth') : L.miss === i || show && L.pick === i ? 'wrong' : '';
    return `<button class="nt-o ${c}" data-n="pick" data-i="${i}"${show || L.miss === i ? ' disabled' : ''}><span>${o}</span>${c === 'right' ? ICO.ok : c === 'wrong' ? ICO.no : c === 'truth' ? '<em>Answer</em>' : ''}</button>`; }).join('')}</div>`;
  const say = (L, st) => { const f = L.fb; if(f) return `<div class="nt-fb ${f.right ? 'ok' : 'no'}" role="status">${f.right ? ICO.ok : ICO.no}<div>${f.why ? `<p>${f.why}</p>` : ''}${f.ok ? `<div>${f.ok}</div>` : ''}</div></div>`;
    return L.msg ? `<div class="nt-fb ${L.bad ? 'no' : 'ask'}" role="status">${L.bad ? ICO.no : ''}<div><p>${L.msg}</p></div></div>` : ''; };
  const bars = L => `<ol class="nt-bar" aria-label="Step ${Math.min(L.i + 1, L.steps.length)} of ${L.steps.length}">${L.steps.map((_, k) => `<li class="${k < L.i ? 'past' : k === L.i ? 'now' : ''}"></li>`).join('')}</ol>`;
  renderQPop = function(){ const el = $('#lqpop'); if(el) el.classList.add('hidden'); };
  renderLearn = function(){ const bar = $('#learnbar'), L = lrn(); document.body.classList.remove('lb-wait'); if(L && L.ph === 'set') return;   /* setting the picture up draws the panel too */
    if(!L){ bar.classList.add('hidden'); return; } bar.classList.remove('hidden');
    const s = app.sim, st = curStep(); let h;
    if(L.ph === 'end') h = end(L);
    else { const q = quizOf(st), asked = ['ask', 'num', 'dd', 'fb'].includes(L.ph), doing = st.test || L.run, calc = st.num && !q;
      const task = doing && st.do ? `<div class="nt-do${L.did || L.ph === 'fb' ? ' done' : ''}">${L.did || L.ph === 'fb' ? ICO.ok : '<i></i>'}<span>${lstr(st.do, s, L)}</span></div>` : '';
      const ask = !asked ? '' : st.dd ? `<h3>${lstr(st.q, s, L)}</h3>${ddHTML('lrn', st.dd)}`
        : q ? `<h3>${lstr(q.q, s, L)}</h3>${opts(q, L)}`
        : calc ? `${doing ? '' : `<h3>${lstr(st.do, s, L)}</h3>`}<div class="nt-num"><label for="lbIn">${st.num.label}</label><b>=</b><input id="lbIn" inputmode="decimal" autocomplete="off"${L.ph === 'fb' ? ' disabled' : ''} class="${L.ph === 'fb' ? (L.fb.right ? 'right' : 'wrong') : ''}"><span>${lstr(st.num.unit || '', s, L)}</span></div>` : '';
      const btn = L.ph === 'watch' ? 'Start' : L.ph === 'num' || L.ph === 'dd' ? 'Check' : L.ph === 'fb' ? (L.i + 1 < L.steps.length ? 'Next' : 'Finish') : '';
      h = `<div class="nt-top">${bars(L)}<b>${L.i + 1} of ${L.steps.length}</b></div><div class="nt-body">${title(st) ? `<h2>${title(st)}</h2>` : ''}${st.teach && !st.dd ? `<div class="nt-teach">${st.teach}</div>` : ''}${task}${ask ? `<div class="nt-ask">${ask}</div>` : ''}${say(L, st)}</div>
        <div class="nt-foot">${L.i && L.ph !== 'fb' ? `<button class="nt-q" data-n="prev">${ICO.back}Back</button>` : '<span></span>'}${btn ? `<button class="nt-gold" data-n="${L.ph === 'watch' ? 'run' : L.ph === 'fb' ? 'next' : 'check'}">${btn}${L.ph === 'fb' ? ICO.go : ''}</button>` : ''}</div>`; }
    if(bar.dataset.h !== h){ const v = $('#lbIn') && bar.dataset.si === String(L.i) ? $('#lbIn').value : null; bar.innerHTML = h; bar.dataset.h = h; if(v != null && $('#lbIn')) $('#lbIn').value = v; ddFill(bar, 'lrn'); fitBody(bar); } bar.dataset.si = String(L.i); applyLock(); };

  const end = L => { const n = L.steps.length, got = L.res.filter(r => r === 'y').length, weak = L.steps.map((st, k) => [st, k]).filter(([, k]) => L.res[k] !== 'y');
    const A = F && F.acts && F.acts(star) || [], quiz = A.find(a => a.k === 'quiz' && a.go !== 'none'), to = quiz && !A.some(a => a.k === 'exam' && a.gold) ? 'quiz' : 'exam';
    return `<div class="nt-body nt-end"><h2>${got} of ${n} right first time</h2><ul>${L.steps.map((st, k) => `<li class="${L.res[k] === 'y' ? 'y' : 'n'}">${L.res[k] === 'y' ? ICO.ok : ICO.no}<span>${esc(title(st).replace(/<[^>]+>/g, '') || 'Step ' + (k + 1))}</span>${L.res[k] === 'y' ? '' : `<button data-n="goto" data-i="${k}">Try again</button>`}</li>`).join('')}</ul></div>
      <div class="nt-foot"><button class="nt-q" data-n="again">Start again</button>${A.length ? `<button class="nt-gold" data-n="go" data-k="${to}">${to === 'quiz' ? 'Quiz' : 'Exam questions'}${ICO.go}</button>` : ''}</div>`; };

  const press = e => { const b = e.target.closest('[data-n]'); if(!b || b.disabled) return; e.stopImmediatePropagation(); audio(); const L = lrn(), st = curStep(), a = b.dataset.n, s = app.sim;
    if(a === 'run'){ L.ph = st.test ? 'do' : after(st); app.playing = true; return all(); }
    if(a === 'next'){ if(L.redo){ L.redo = false; L.i = L.steps.length; } else L.i++; enterStep(L); keep(L); return all(); }
    if(a === 'prev'){ L.redo = false; L.i--; enterStep(L); return all(); }
    if(a === 'again'){ L.i = 0; L.res = []; L.sc = []; enterStep(L); return all(); }
    if(a === 'goto'){ L.i = +b.dataset.i; L.redo = true; enterStep(L); return all(); }
    if(a === 'go') return F.open(b.dataset.k);
    if(a === 'pick' && L.ph === 'ask'){ const q = quizOf(st), i = +b.dataset.i, why = q.w && q.w[i] ? lstr(q.w[i], s, L) : '';
      if(i === q.c){ L.pick = i; L.msg = null; mark(L, true, ''); }
      else if(L.miss == null && q.o.length > 2){ L.miss = i; L.tries++; L.bad = true; L.msg = why || 'Have another look at the picture.'; blip(300, .12, .05); }
      else { L.pick = i; L.tries++; L.msg = null; mark(L, false, why); } return all(); }
    if(a === 'check' && L.ph === 'num'){ const v = parseNum($('#lbIn').value); if(isNaN(v)){ L.bad = false; L.msg = numAsk('lbIn'); return all(); }
      const r = st.num.check(v, s, L); if(r === true){ L.msg = null; mark(L, true, ''); }
      else if(!L.tries){ L.tries = 1; L.bad = true; L.msg = typeof r === 'string' ? r : st.hint || 'Not quite. Check your working.'; blip(300, .12, .05); setTimeout(() => { const el = $('#lbIn'); if(el){ el.focus(); el.select(); } }, 0); }
      else { L.tries++; L.msg = null; mark(L, false, ''); } return all(); }
    if(a === 'check' && L.ph === 'dd'){ const d = ddState('lrn', st.dd); if(!ddReady(st.dd, d)){ L.bad = false; L.msg = st.dd.mode === 'tick' ? 'Tick at least one box.' : st.dd.mode === 'word' ? 'Fill every gap.' : 'Place every card.'; return all(); }
      const g = ddGrade(st.dd, d); d.marks = g.marks; d.spell = g.spell || null;
      if(g.ok){ d.done = true; L.msg = null; mark(L, true, ''); } else if(!L.tries){ L.tries = 1; L.bad = true; L.msg = ddCount(st.dd, d, g); ddKeep(st.dd, d); blip(300, .12, .05); }
      else { L.tries++; ddReveal(st.dd, d); d.done = true; L.msg = null; mark(L, false, ''); } return all(); } };
  $('#learnbar').addEventListener('click', press, true);
  $('#learnbar').addEventListener('keydown', e => { if(e.key !== 'Enter' || e.target.id !== 'lbIn') return; e.preventDefault(); e.stopImmediatePropagation(); const b = $('#learnbar [data-n=check],#learnbar [data-n=next]'); if(b) b.click(); }, true);
}

/* ---- the quiz: marking under the question, where the student is looking ---- */
{ const rc = renderCheck, card = $('#cpop');
  /* a question with nothing to look at: no empty picture beside it, and cards to place go in the panel */
  const bare = q => !!q && q.kind === 'board' && (!!q.plain || /^\(\)\s*=>\s*board(?:B0|Bg)\([^;&]*\)$/.test(String(q.fig)));
  renderCheck = function(){ root.classList.toggle('nt-check', app.mode === 'check'); const q = curQ(), c = chk(), b = app.mode === 'check' && bare(q); if(b && q.a.type === 'dd') q.a.side = true; const was = root.classList.contains('nt-plain'); root.classList.toggle('nt-plain', b); if(was && !b) setTimeout(resize, 0);
    /* wrong: the reason appears and the answer can be changed straight away */
    const again = c && c.card === 'no'; if(again) c.card = null;
    rc(); const bar = $('#checkbar'); if(!c) return; if(!q) return ending(c, bar);
    bar.querySelectorAll('.cb-fb.ok,.cb-fb.no').forEach(x => x.remove());
    const n = c.set.length, top = bar.querySelector('.cb-top'); top.insertAdjacentHTML('beforebegin', `<div class="nt-top"><ol class="nt-bar">${c.set.map((_, k) => `<li class="${k < c.i ? 'past' : k === c.i ? 'now' : ''}"></li>`).join('')}</ol><b>${c.i + 1} of ${n}</b></div>`);
    const shown = c.card === 'shown', ok = c.card === 'ok', foot = document.createElement('div'), body = document.createElement('div'); foot.className = 'nt-foot'; body.className = 'nt-body'; body.append(...[...bar.children].filter(x => !x.matches('.nt-top,.cb-top'))); bar.append(body, foot);
    if(ok || shown){ card.classList.add('hidden'); body.querySelectorAll('.btn.primary,.btn.pass').forEach(x => x.remove());
      body.insertAdjacentHTML('beforeend', `<div class="nt-fb ${ok ? 'ok' : 'no'}" role="status">${ok ? ICO.ok : ICO.no}<div>${(ok ? whyHTML(q) : q.why || whyHTML(q)) || '<p>Right</p>'}</div></div>`);
      foot.innerHTML = `<span></span><button class="nt-gold" data-cc="next">${c.i + 1 >= n ? 'Finish' : 'Next'}${ICO.go}</button>`; }
    else { if(c.fb) body.insertAdjacentHTML('beforeend', `<div class="nt-fb no" role="status">${ICO.no}<div><p>${c.fb}</p></div></div>`);
      const left = document.createElement('span'), hint = bar.querySelector('.cb-tb [data-cact=stuck]'), pass = bar.querySelector('.btn.pass'), go = body.querySelector('.cb-row .btn.primary[data-cact]'); if(hint) hint.textContent = hint.textContent === 'Stuck?' ? 'Hint' : 'Another hint'; left.append(...[hint, pass].filter(Boolean)); foot.append(left); if(go){ go.textContent = 'Check'; foot.append(go); } }
    body.querySelectorAll('.cb-row').forEach(r => { if(!r.textContent.trim() && !r.querySelector('input,button')) r.remove(); });
    fitBody(bar); if(again){ const i = body.querySelector('input'); if(i) setTimeout(() => { i.focus({preventScroll:true}); i.select(); }, 0); } };
  $('#checkbar').addEventListener('click', e => { const b = e.target.closest('[data-cc]'); if(!b) return; e.stopImmediatePropagation(); const c = chk(), a = b.dataset.cc; c.card = null; audio(); if(a === 'next' || a === 'skip') checkAct(a, b); else renderCheck(); }, true);
  /** What was wrong, question by question, and the one thing to do next. */
  const ending = (c, bar) => { const n = c.set.length, got = c.score, A = F && F.acts ? F.acts(star) || [] : [], up = A.find(a => a.gold), to = up ? up.k : got < n/2 ? 'learn' : 'quiz', txt = q => String(typeof q.q === 'function' ? '' : q.q).replace(/<[^>]+>/g, ''), more = '<button class="nt-gold" data-cact="new">New questions</button>', go = {learn:'Go over it in Learn', exam:'Exam questions', lab:'Simulation'};
    bar.innerHTML = `<div class="nt-body nt-end"><h2>${got} of ${n}</h2><ul>${c.set.map((q, k) => `<li class="${c.res && c.res[k] ? 'y' : 'n'}">${c.res && c.res[k] ? ICO.ok : ICO.no}<span>${txt(q)}</span></li>`).join('')}</ul></div>
      <div class="nt-foot">${go[to] ? more.replace('nt-gold', 'nt-q') + `<button class="nt-gold" data-to="${to}">${go[to]}${ICO.go}</button>` : '<span></span>' + more}</div>`; fitBody(bar); if(F && F.paint) setTimeout(() => { F.paint(); if(!ending.again){ ending.again = true; if($('#checkbar .nt-end')) ending(c, bar); ending.again = false; } }, 80); };
  $('#checkbar').addEventListener('click', e => { const b = e.target.closest('[data-to]'); if(b) F.open(b.dataset.to); }); }

/* ---- on: laptop sizes only; a phone keeps the lab's own layout with the same lesson in it ---- */
if(star){ root.classList.add('nt'); document.fonts && document.fonts.ready.then(() => { FONT = '"Nunito Sans",sans-serif'; resize(); app.sim && app.sim.draw(); }); FONT = '"Nunito Sans",sans-serif'; if(app.sim){ delete LRN[app.sim.id]; renderAll(); resize(); app.sim.draw(); } root.classList.add('nt-on'); }
{ const rA = renderAll, set = () => { for(const m of ['learn', 'check', 'explore']) root.classList.toggle('nt-' + m, app.mode === m); }; renderAll = function(){ set(); return rA.apply(this, arguments); }; set(); }
}
