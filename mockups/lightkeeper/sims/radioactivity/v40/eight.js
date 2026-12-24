/* Eight simulations, one per star (John, 23 Dec). John's lab had seven: Fission and Fusion becomes two. Penetration is his own,
   whole: its cards, detector, background and 25 Learn steps. The simulations themselves are John's; this file chooses which parts
   Fission, Chain and Fusion show, which Learn steps they have, and which questions each Check uses (eight-questions.js).
   Runs after the lab, before it starts. */
"use strict";
{
const sim = id => SIMS.find(s => s.id === id);
const NAMES = {atom:'Atom', geiger:'Penetration', equation:'Decay', decay:'Half-life', uses:'Uses and dangers', fission:'Fission', chain:'Reactor', fusion:'Fusion'};

/* ---- Learn: John's steps, each kept with the worked examples that come before it, so they can be put in a new order ---- */
const plain = st => [st.q, st.do, st.pred && st.pred.q].map(x => typeof x === 'string' ? x : '').join(' ');
const learnOf = s => ({std:s.learnSteps, easy:s.learnStepsEasy});
const LEARN = {fusion:learnOf(sim('fusion')), chain:learnOf(sim('chain'))};
/* the steps of one lab as groups: groups[k] = [worked examples..., step k] */
function groups(lab, s, easy){ const F = LEARN[lab], own = s.learnSteps;
  const tagged = function(){ const a = F.std.call(this); a.forEach((st, i) => { st.k = i; }); return a; };
  let list; s.learnSteps = tagged; try{ list = easy ? F.easy.call(s) : s.learnSteps(); } finally { s.learnSteps = own; }
  const out = []; let wait = []; for(const st of list){ wait.push(st); if(st.k != null){ out[st.k] = wait; wait = []; } }
  return out; }
const learn = (s, make) => { s.learnSteps = function(){ return make(this, false); }; s.learnStepsEasy = function(){ return make(this, true); }; };
const only = (g, test) => g.filter(x => x && test(plain(x[x.length - 1]))).flat();

/* ---- Fission, made from Fission and Fusion ---- */
const pen = sim('geiger'), fus = sim('fusion');
const fis = Object.assign({}, fus, {id:'fission', name:NAMES.fission, icon:'split',
  init(){ fus.init.call(this); this.view = 'fis'; }, modeChanged(){ fus.modeChanged.call(this); this.view = 'fis'; }, learnSetup(){ fus.learnSetup.call(this); this.view = 'fis'; },
  /* a finished fission can be held on the screen while a step asks about it */
  anim(dt){ const h = this.shots[0]; if(h && h.hold && !this.wk){ h.t = this.tHit() + 1.1; return; } fus.anim.call(this, dt); },
  busy(){ return this.shots.some(x => !x.hold); }, fire(...a){ this.shots = this.shots.filter(x => !x.hold); return fus.fire.apply(this, a); },
  tools(){ return [{id:'slow', label:'Slow motion', short:'Slow-mo', icon:'speed', pressed:this.slow}]; },
  CARDS:['Fission', 'Slow neutrons', 'Energy from the nucleus'], CMAP:[1, 2, 8],
  MORECARDS:[['', '<p>Three changes to a nucleus release energy: <b>fission</b>, <b>fusion</b> and <b>radioactive decay</b>.</p><p>In fission, the energy released is the <b>kinetic energy</b> of the daughter nuclei and neutrons. They fly apart very fast.</p><p>The daughter nuclei are <b>radioactive</b>, so they go on releasing energy as they decay.</p>', 'Press <b>Zoom</b> and watch what moves fast.']],
  why(){ return `<h3>Fission</h3><div class="def"><b>Fission</b>: a large nucleus (uranium-235) absorbs a slow neutron and splits into two smaller, radioactive daughter nuclei and 2 or 3 neutrons. They fly apart fast: energy is released as their kinetic energy.</div>`; }});
SIMS.push(fis);

/* ---- what the older simulations now show ---- */
Object.assign(fus, {name:NAMES.fusion, CARDS:['Fusion', 'Why fusion is hard', 'Packed close together', 'Mass and energy', 'Fission and fusion compared'], CMAP:[3, 4, 5, 6, 7]});
{ const {init, modeChanged, learnSetup} = fus;
  /* the fission half of the comparison card is filled in already: it belongs to the Fission simulation */
  fus.init = function(){ init.call(this); this.view = 'fus'; this.seenFis = true; };
  fus.modeChanged = function(){ modeChanged.call(this); this.view = 'fus'; this.seenFis = true; };
  fus.learnSetup = function(){ learnSetup.call(this); this.view = 'fus'; this.seenFis = true; };
  fus.tools = function(){ return fis.tools.call(this); };
  fus.why = () => `<h3>Fusion</h3><div class="def"><b>Fusion</b>: two small nuclei (hydrogen) join to make a larger nucleus (helium). A little mass is lost and released as energy.</div>
    <p>Nuclei are positive, so there is <b>electrostatic repulsion</b> between them. Fusion needs them to move very fast (a <b>very high temperature</b>) and to be packed close together (a <b>high pressure</b>). This is why fusion happens in stars.</p>`; }

/* ---- Learn for each of them ---- */
const isFis = t => /onto the fission|Balance the fission|one fission of uranium-235 gives out/.test(t);
learn(sim('chain'), (s, easy) => groups('chain', s, easy).filter(g => g && !isFis(plain(g[g.length - 1]))).flat());
learn(fis, (s, easy) => { const F = groups('fusion', s, easy), C = groups('chain', sim('chain'), easy), from = re => only(C, t => re.test(t));
  const bal = from(/Balance the fission/); for(const st of bal) if(st.num){ st.setup = x => { x.fast = false; x.shots = []; };
    st.do = `Balance the fission.<span class="n9eq">${nh(1, 0, 'n')} + ${nh(235, 92, 'U')} → ${nh(141, 56, 'Ba')} + ${nh(92, 36, 'Kr')} + <b>?</b> ${nh(1, 0, 'n')}</span>How many neutrons?`; }
  return [...F[0], ...from(/onto the fission/), ...F[1], ...F[2], ...bal, ...from(/gives out/),
    {setup:x => { x.fast = false; x.wk = null; x.shots = [{k:'fis', t:x.tHit() + 1.1, ok:true, s:10, hit:true, hold:true}]; }, pred:{q:'After fission, what are the daughter nuclei like?', o:['Radioactive', 'Stable', 'Made of uranium'], c:0, w:{1:'They are unstable, so they go on to decay.', 2:'Uranium has split into two different, smaller elements.'}},
      teach:'Look at the two <b>daughter nuclei</b>. They have too many neutrons to be stable, so they are <b>radioactive</b>.', hint:'Can they go on to decay?',
      ok:'The daughter nuclei are <b>radioactive</b>. As they decay they release more energy, so used fuel stays hot.'},
    turn('Tick everything that releases energy from the <b>nucleus</b>.', ddTick([['Fission', 1], ['Fusion', 1], ['Radioactive decay', 1], ['Burning coal', 0]]),
      'Fission, fusion and radioactive decay all release energy from the nucleus. Burning is a chemical reaction.', {teach:'In <b>fission</b> a large nucleus splits. In <b>fusion</b> small nuclei join. In <b>radioactive decay</b> an unstable nucleus gives out radiation. All three <b>release energy</b>.'})]
    .map(st => { if(st.allow == null) st.allow = '[data-tool="slow"]'; return st; }); });
learn(fus, (s, easy) => { const F = groups('fusion', s, easy);
  for(const st of F.flat()) if(st && st.pred && /Mass box/.test(st.pred.q)){ const was = st.setup; st.setup = (x, L) => { x.seenFus = true; if(was) was(x, L); }; }
  return [...F[3], ...F[4], ...F[5], ...F[6],
    {pred:{q:'Where in a star does fusion happen?', o:['In the core', 'At the surface', 'All the way through'], c:0, w:{1:'The surface is far cooler, at a much lower pressure.', 2:'Only the core is hot enough and at a high enough pressure.'}},
      teach:'Fusion is the energy source of <b>stars</b>. In the <b>core</b>, gravity squeezes hydrogen to a very high pressure and temperature, so hydrogen nuclei fuse into helium.', hint:'Where are the temperature and pressure highest?', title:'Fusion in stars',
      ok:'Only the <b>core</b> is hot enough and at a high enough pressure. Hydrogen nuclei fuse into helium there, and the energy released makes the star shine.'},
    ...F[8], ...F[7]]; });
/* the notes and diagrams John wrote for a step go with it to its new simulation */
const share = (from, to) => { TEACH.push(...TEACH.filter(t => t[0] === from).map(t => [to, t[1], t[2]])); LDG[to] = [...(LDG[to] || []), ...(LDG[from] || [])]; };
share('fusion', 'fission'); share('chain', 'fission');
{ const css = document.createElement('style'); css.textContent = '.n9eq{display:block;white-space:nowrap;margin:8px 0}'; document.head.append(css); }

/* ---- Check: every question comes from its star's list ---- */
const BANK = {};
{ const LET = {atom:'A', equation:'D', decay:'H', geiger:'P', uses:'U', chain:'C', fusion:'F'}, ms = makeSet;
  for(const id in LET) for(const [fn, L] of [['checkGen', 'S'], ['checkGenEasy', 'E']]){ let T = null; makeSet = t => { T = t; return []; };
    try{ sim(id)[fn](); } finally { makeSet = ms; }
    T.forEach((f, i) => { BANK[LET[id] + L + (i + 1)] = {f, lv:QLV[LET[id] + L + (i + 1)] || +(T.lv || '')[i] || 2}; }); }
  for(const [code, , lv, f] of NEWQ) BANK[code] = {f, lv};
  /* the film badge question came from Uses and dangers, where the badge got darker with each job */
  { const f = BANK.US25.f; BANK.US25.f = () => { const q = f(); for(const x of [].concat(q)) x.hint = 'What does radiation do to photographic film?'; return q; }; } }
QSET.push(...SAME);
for(const [code, spec] of NEWQ){ const id = {'7.9':'geiger', '7.10':'geiger', '7.17':'fission', '7.18':'fission', '7.20':'chain', '7.21':'chain', '7.22':'chain', '7.24':'fusion', '7.25':'fusion', '7.26':'fusion'}[spec], Q = QUIZ[id][/^.E/.test(code) ? 'easy' : 'std'];
  Q[spec] = (Q[spec] ? Q[spec] + ' ' : '') + code; }
QUIZ.fission.easy['7.17'] += ' NSN2'; /* the only harder question on 7.17 */
function pool(id, level){ const T = [], codes = [], P = QUIZ[id][level]; let lv = '';
  for(const spec in P) for(const c of P[spec].split(' ')){ const b = BANK[c]; if(!b) throw new Error('No question ' + c); codes.push(c); lv += b.lv;
    T.push(() => { const q = b.f(); for(const x of Array.isArray(q) ? q : q ? [q] : []) x.spec = spec; return q; }); }
  T.codes = codes; T.lv = lv; return T; }
/* Penetration's three-part practical: background, count, corrected count rate */
const practical = (() => { const gen = pen.checkGen; return () => { const ms = makeSet; let q; makeSet = () => []; try{ q = gen.call(pen); } finally { makeSet = ms; }
  q.forEach((x, i) => { x.code = 'PT' + (i + 1); x.spec = '7.10'; const k = x.a.check; if(i !== 2 || !k) return;
    /* a student who counts the background again after Task 1 may use either mean */
    x.a.check = (v, s) => { const r = k(v, s); if(r === true) return r; const all = s.results, bg = all.slice(s.group || 0).filter(q => q.src === 'none').slice(3); if(!bg.length) return r; s.results = all.filter(q => !bg.includes(q)); try{ return k(v, s) === true ? true : r; } finally { s.results = all; } }; });
  return q; }; })();
/* a quiz has 3 easier, 4 medium and 3 harder questions, and one on every spec point of its star. Of many draws, keep the nearest to that,
   and of those the one that repeats least of the last quiz. Penetration's three practical tasks have no level: the other seven are
   2, 3 and 2, as in John's lab. His questions on Sources R, S and T have three parts, so they fit less often: PARTS is how often to ask for them */
const PARTS = {PS1:.1, PE1:.2};
/* with one of them in, an easier question on each of the other three spec points, and harder ones to finish (one fewer in Standard) */
const withParts = (T, id, level, must) => { const Q = QUIZ[id][level], at = c => T.codes.indexOf(c), lv = c => T.lv[at(c)], one = a => a[Math.floor(Math.random()*a.length)], L = level === 'std' ? 1 : 3;
  const keep = [must, ...['7.4', '7.5', '7.9'].map(sp => one(Q[sp].split(' ').filter(c => lv(c) === '1')))], hard = T.codes.filter(c => lv(c) === '3');
  while(keep.length < 4 + L) keep.push(hard.splice(Math.floor(Math.random()*hard.length), 1)[0]);
  if(L === 3) keep.push(...T.codes.filter(c => lv(c) === '2' && c !== must));
  const out = keep.map(c => T[at(c)]); out.codes = keep; out.lv = keep.map(lv).join(''); return out; };
const covered = (id, level, n, min, fixed = []) => { const T = pool(id, level), need = Object.keys(QUIZ[id][level]), key = id + MKLV, last = LASTSET[key], mix = fixed.length ? [2, 3, 2] : [3, 4, 3];
  const must = id === 'geiger' && [level === 'std' ? 'PS1' : 'PE1'].find(c => Math.random() < PARTS[c]);
  if(must) for(let k = 0; k < 60; k++){ const set = makeSet(withParts(T, id, level, must), n, min); if(need.every(sp => [...set, ...fixed].some(q => q.spec === sp)) && set.filter(q => q.lv === 2).length < 5){ LASTSET[key] = new Set(set.map(q => T.codes.indexOf(q.code))); return set; } }
  let best = null, off = Infinity;
  for(let k = 0; k < (off < 1000 ? 160 : 1600) && off; k++){ if(last && k % 2) LASTSET[key] = last; else delete LASTSET[key]; const set = makeSet(T, n, min), all = [...set, ...fixed];
    const o = need.filter(sp => !all.some(q => q.spec === sp)).length*1000
      + [1, 2, 3].reduce((a, l) => a + Math.abs(set.filter(q => q.lv === l).length - mix[l - 1]), 0)*50 + (last ? set.filter(q => last.has(T.codes.indexOf(q.code))).length : 0);
    if(o < off){ off = o; best = set; } }
  LASTSET[key] = new Set(best.map(q => T.codes.indexOf(q.code))); return best; };
/* how many questions use the simulation: as in John's lab */
const MINSIM = {std:{atom:4, geiger:2, equation:4, decay:3, uses:2, fission:2, chain:4, fusion:3}, easy:{fission:2}};
for(const id in QUIZ){ const s = sim(id); s.name = NAMES[id]; s.grp = ['fission', 'chain', 'fusion'].includes(id) ? 'Nuclear energy' : 'Radioactivity';
  s.checkGen = id === 'geiger' ? () => { const p = practical(), set = covered(id, 'std', 7, 2, p), k = set.filter(q => q.lv === 1).length; return [...set.slice(0, k), ...p, ...set.slice(k)]; }
    : () => covered(id, 'std', 10, MINSIM.std[id]);
  s.checkGenEasy = () => covered(id, 'easy', 10, MINSIM.easy[id] || 3); }
QLET.fission = 'N';
/* the letters after a lab letter: S or E. Codes saved with a round come from the lists above */
window.LAB_BANK = BANK; window.labPool = pool;
}
