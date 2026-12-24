/* The website's Learn questions, in the lab's Learn (John, 24 Dec: one place to learn and check). On the preview only until John says yes.
   Decay: "type the new numbers" takes one of each decay in turn, and the chain steps take new numbers each time through.
   Half-life: two steps take new numbers each time through, and there is one new step, how long it takes. Data: learn-data.js */
"use strict";
{
const sim = id => SIMS.find(s => s.id === id), eq = sim('equation'), hl = sim('decay'), cap = s => s[0].toUpperCase() + s.slice(1);
/* the lab's own numbers first, then the next set each time a student goes through Learn */
const turnOf = key => +store('lq_' + key) || 0;
const nextSet = (key, own, sets, make) => { const all = [own, ...sets.map(make)].filter(Boolean), n = turnOf(key), st = all[n % all.length];
  st.used = ['lq_' + key, n + 1]; return st; };
/* a set counts as used once its step is finished, so a reload part way brings back the same question. The typing step also counts towards the score */
const finish0 = finishStep;
finishStep = function(){ const L = lrn(), st = curStep(), i = L && L.i; if(!L || !st || L.ph === 'shown') return; finish0();
  if(st.used) store(...st.used); if(st.tally){ L.sc[i] = true; L.res[i] = st.tally() ? 'y' : 'n'; if(L.log[i]) L.log[i].right = L.res[i] === 'y'; saveProg(); renderLearn(); } };
/* what to say for a wrong answer */
const say = ([list, other], v) => { const f = list.find(x => Math.abs(x[0] - v) < 1e-6); return f ? f[1] : 'Not quite. ' + other; };
const checker = (right, fb) => v => Math.abs(v - right) < 1e-6 ? true : say(fb, v);
/* working lines: the same left side is written once, so the = signs line up */
const lines = L => { const out = []; let last = ''; for(const y of L){ const x = y.replace(/^number of (half-lives|alphas|betas)/, '$1').replace(/^atomic number after the alphas/, 'atomic number'), i = x.indexOf(' = '); if(i < 0){ out.push(x); last = ''; continue; } const l = x.slice(0, i); if(l === last) out[out.length - 1] += x.slice(i); else out.push(cap(x)); last = l; } return `<span class="v41w">${workHTML(out.join('|'))}</span>`; };

/* ---- Half-life ---- */
const bold = q => q.replace(/\d+(?:\.\d+)? (?:Bq|seconds|minutes|hours|days)/g, '<b>$&</b>');
const later = x => { const [a, h, t] = x.n, k = Math.round(t/h); return {setup:s => { s.stopK = null; s.marks = []; }, glow:null, do:bold(x.q), title:`${k} half-lives`,
  hint:`How many half-lives fit into the time? ${t} ÷ ${h}. Then halve ${a} that many times.`, num:{label:'Activity', unit:x.u, v:x.v, check:checker(x.v, x.fb)}, ok:lines(x.w)}; };
const time = x => { const [a, h, e] = x.n; return {glow:null, do:bold(x.q), title:'Time from two activities',
  hint:`Count the halvings from ${a} to ${e}. Each one takes ${h} ${x.u}.`, num:{label:'Time', unit:x.u, v:x.v, check:checker(x.v, x.fb)}, ok:lines(x.w)}; };
const half = x => { const [a, e, t] = x.n; return {glow:null, do:bold(x.q), title:'Half-life from two activities',
  hint:`Count the halvings from ${a} to ${e}. Then share the ${t} ${x.u} between them.`, num:{label:'Half-life', unit:x.u, v:x.v, check:checker(x.v, x.fb)}, ok:lines(x.w)}; };
const find = (S, re) => { const i = S.findIndex(x => re.test(String(x.do || ''))); if(i < 0) throw new Error('No Learn step ' + re); return i; };
learnChange(hl, S => { const i = find(S, /^Radon-220 has a half-life/), j = find(S, /falls from <b>640 Bq/);
  S[i] = nextSet('later', S[i], LEARNQ.later, later); S[j] = nextSet('half', S[j], LEARNQ.half, half); S.splice(i + 1, 0, nextSet('time', null, LEARNQ.time, time)); return S; }, S => S);

/* ---- Decay: chains ---- */
const chains = S => { const i = find(S, /keeps decaying until it becomes/), n = turnOf('chain') % (LEARNQ.chain.length + 1);
  const mk = part => x => { const [A, Z] = x.p, [a, z] = x.e, el = k => ELEM[k][0], arrow = `${nh(A, Z, el(Z))} → … → ${nh(a, z, el(z))}`, al = part === 'al', v = x.a[al ? 0 : 1];
    return {setup:s => { s.cfg({sub:'lab', start:0, cell:false}); s.lqP = [A, Z]; s.labReset(); renderControls(); }, glow:null, title:`${v} ${al ? 'alpha' : 'beta'} decay${v === 1 ? '' : 's'}`,
      do:al ? `${cap(nname(A, Z))} decays in stages to ${nname(a, z)}: ${arrow}. How many <b>alpha</b> decays are there?` : `Same chain: ${arrow}, with ${x.a[0]} alpha decay${x.a[0] === 1 ? '' : 's'}. How many <b>beta</b> decays are there?`,
      hint:al ? 'Only alpha decay changes the mass number. Each alpha takes away 4. How much does the mass number decrease?' : `Each alpha takes away 2 protons. What is the atomic number after the alphas? Then each beta adds 1.`,
      num:{label:al ? 'Alpha decays' : 'Beta decays', unit:'', check:checker(v, x.fb[al ? 0 : 1])}, ok:(al ? x.why + ' ' : '') + lines(x[part])}; };
  if(n){ const x = LEARNQ.chain[n - 1]; S[i + 1] = mk('be')(x); S[i] = mk('al')(x); }
  S[i + 1].used = ['lq_chain', n + 1]; return S; };

/* ---- Decay: type the new numbers, one of each decay in turn ---- */
const ORDER = ['alpha', 'beta', 'gamma', 'neutron'], allRight = s => s.res && s.res.okA && s.res.okZ;
let kept = null; /* how far they got, for when they look at another simulation and come back */
document.addEventListener('click', e => { if(e.target.closest('[data-lact=restart],#lbAgainYes')){ kept = null; if(eq.lq) eq.lq = null; } }, true);
const single = S => { const i = find(S.map(x => ({do:typeof x.do === 'function' ? x.do({right:0}) : x.do})), /type the new top and bottom/);
  S[i] = {free:true, title:'All four decays', tally:() => !eq.lq.miss, setup:s => { s.lq = kept || {k:0, done:0, miss:0}; kept = null; s.cfg({sub:'game', type:'mixed'}); s.right = 0; }, test:s => !!s.lq && s.lq.done >= 4 && s.phase === 'shown' && (s.lq.seen || allRight(s)),
    do:s => `Type the new top and bottom numbers, then check. Do one of each decay: <b>${s.lq ? s.lq.done : 0} of 4</b> done.`,
    hint:'Top numbers: the parent = the new nucleus + the particle. Do the same for the bottom numbers. Alpha is 4 and 2, beta is 0 and −1.',
    ok:'The top numbers balance on both sides of the equation, and so do the bottom numbers.'}; return S; };
learnChange(eq, S => single(chains(S)), S => single(S));

const keep = s => { if(s.lq && s.lq.done && s.lq.done < 4) kept = {k:s.lq.k, done:s.lq.done, miss:s.lq.miss}; }, mode0 = eq.modeChanged, btn0 = eq.playBtn;
eq.modeChanged = function(...a){ keep(this); this.lq = this.lqP = null; return mode0.apply(this, a); };
/* after a wrong last answer the working stays up until they press Done */
eq.playBtn = function(){ const b = btn0.call(this); return on(this) && this.phase === 'shown' && this.lq.done >= 4 ? {label:'Done', icon:'check'} : b; };
const on = s => s.lq && app.mode === 'learn' && s.sub === 'game', cfg0 = eq.cfg, new0 = eq.newNuc, play0 = eq.play, stage0 = eq.overlay, anim0 = eq.anim;
/* a chain step starts from its own nucleus, which the menu names too */
const lab0 = eq.labReset, set0 = eq.set;
eq.labReset = function(){ lab0.call(this); if(this.lqP){ const [A, Z] = this.lqP; this.cur = [A, Z, '']; this.hist = [{A, Z, m:''}]; } };
eq.set = function(k, v){ this.lqP = null; return set0.call(this, k, v); };
eq.cfg = function(o){ this.lqP = null; if(o.sub !== 'game'){ keep(this); this.lq = null; } return cfg0.call(this, o); };
eq.newNuc = function(){ if(!on(this)) return new0.call(this); const t = ORDER[Math.min(this.lq.k, 3)], L = LEARNQ.decay[t], n = turnOf(t);
  const x = this.lq.x = L[n % L.length]; Object.assign(this, {real:t, p:[...x.p], d:[...x.d], gA:null, gZ:null, phase:'guess', at:0, res:null}); this.lq.tries = 0; };
/* a first wrong go says why, and gives another. A second shows the working and moves on */
eq.play = function(){ if(on(this) && this.phase === 'shown' && this.lq.done >= 4){ this.lq.seen = true; return; }
  if(!on(this) || this.phase !== 'guess' || !this.canCheck()) return play0.call(this); const q = this.lq, x = q.x, g = [this.gA, this.gZ];
  if(g.every((v, i) => v === x.d[i]) || q.tries) return play0.call(this);
  q.tries = 1; q.miss++; const why = g.map((v, i) => v === x.d[i] ? '' : `<b>${i ? 'Atomic' : 'Mass'} number:</b> ${say(x.fb[i], v).replace(/^Not quite\. /, '')}`).filter(Boolean).join('<br>');
  popWasPlaying = false; showNote('', 'Not quite', `${why}<br><b>Have another go.</b>`, 'no'); popAfter = () => { const el = $(g[0] === x.d[0] ? '#gZ' : '#gA'); if(el){ el.select(); el.focus({preventScroll:true}); } }; };
eq.anim = function(dt){ const was = this.phase; anim0.call(this, dt); if(on(this) && was === 'anim' && this.phase === 'shown'){ const t = 'lq_' + ORDER[this.lq.k]; store(t, (+store(t) || 0) + 1); this.lq.k++; this.lq.done++; renderPlay(); renderControls(); } };
/* the same box, without the choice of decay and the running score */
eq.overlay = function(...a){ const r = stage0.apply(this, a); if(this.lqP && this.lab() && r) for(const b of r.boxes || []) b.html = b.html.replace(/( selected>)[^<]*/, '$1' + nname(...this.lqP));
  if(!on(this) || !r) return r; const b = (r.boxes || []).find(b => b.id === 'pred'); if(!b) return r;
  b.html = b.html.slice(b.html.indexOf('<div class="ctl-row">')); if(this.phase === 'shown' && !(this.res.okA && this.res.okZ)){ const x = this.lq.x, set = (h, L) => `<span><b>${h}</b>${workHTML(L.join('|'))}</span>`;
    b.html = b.html.replace(/<div class="fb no">[\s\S]*$/, `<div class="fb no"><b>Not quite.</b>${x.why}<span class="v41s">${set('Mass number', x.top)}${set('Atomic number', x.bot)}</span></div>`); } return r; };
/* the closer buttons under a step are only for these two simulations */
const HERE = 'body:has([data-sim="decay"][aria-pressed="true"],[data-sim="equation"][aria-pressed="true"])', css = document.createElement('style');
css.textContent = '#ovctl .fb:has(.v41s),.v41s,.v41s .ework{font-size:14px}.v41w .ework>span{white-space:nowrap;overflow-wrap:normal}.v41s{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:6px}.v41s b{display:block}.v41s .ework{margin:2px 0 0}.v41s .ework>span{white-space:nowrap}'
  + `@media(min-width:761px){${HERE} .lb-foot,${HERE} .lb-foot .lb-r{gap:5px}${HERE} .lb-foot .btn{padding-left:7px;padding-right:7px;gap:5px}}` + '@media(max-width:480px){.v41w .ework{font-size:.78em;column-gap:5px}.v41w .ework .wn{letter-spacing:-.02em}}'; document.head.append(css);
}
