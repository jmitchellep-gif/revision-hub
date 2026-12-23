/* Nine simulations, one per star (John, 23 Dec). John's lab had seven: Fission and Fusion becomes two, and Detection is made from
   the detector and background parts of Penetration. The simulations themselves are John's; this file chooses which parts each one
   shows, which Learn steps it has, and which questions its Check uses (nine-questions.js). Runs after the lab, before it starts. */
"use strict";
{
const sim = id => SIMS.find(s => s.id === id);
const NAMES = {atom:'Atom', geiger:'Penetration', equation:'Decay', detect:'Detection', decay:'Half-life', uses:'Uses and dangers', fission:'Fission', chain:'Chain', fusion:'Fusion'};

/* ---- Learn: John's steps, each kept with the worked examples that come before it, so they can be put in a new order ---- */
const plain = st => [st.q, st.do, st.pred && st.pred.q].map(x => typeof x === 'string' ? x : '').join(' ');
const learnOf = s => ({std:s.learnSteps, easy:s.learnStepsEasy});
const LEARN = {geiger:learnOf(sim('geiger')), fusion:learnOf(sim('fusion')), chain:learnOf(sim('chain'))};
/* the steps of one lab as groups: groups[k] = [worked examples..., step k] */
function groups(lab, s, easy){ const F = LEARN[lab], own = s.learnSteps;
  const tagged = function(){ const a = F.std.call(this); a.forEach((st, i) => { st.k = i; }); return a; };
  let list; s.learnSteps = tagged; try{ list = easy ? F.easy.call(s) : s.learnSteps(); } finally { s.learnSteps = own; }
  const out = []; let wait = []; for(const st of list){ wait.push(st); if(st.k != null){ out[st.k] = wait; wait = []; } }
  return out; }
const learn = (s, make) => { s.learnSteps = function(){ return make(this, false); }; s.learnStepsEasy = function(){ return make(this, true); }; };
const only = (g, test) => g.filter(x => x && test(plain(x[x.length - 1]))).flat();

/* ---- the two new simulations ---- */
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
const det = Object.assign({}, pen, {id:'detect', name:NAMES.detect, icon:'film', noAbs:true,
  CARDS:['Counting radiation', 'Photographic film', 'Background radiation', 'Corrected count rate'], CMAP:[1, 8, 2, 7], CALT:{3:7, 4:7, 5:7, 6:7, 9:7},
  OWNCARDS:{7:[cardImg('corr', cardCorr, 112) + '<div class="eqd" style="font-size:1.08rem">Corrected = count rate − background</div>', '<p>The counter always picks up <b>background</b> too. Take it away to get the source’s own count rate.</p>', 'Count with Source <b>None</b>, then with a source. Open <b>All results</b>.']},
  why(){ return `<h3>Detection and background radiation</h3><div class="def"><b>Detectors</b>: photographic film gets darker with more radiation. A Geiger-Müller (GM) tube and counter count the radiation as it arrives.</div>
    <div class="def"><b>Background radiation</b>: low-level ionising radiation that is always around us.</div><div class="def"><b>Corrected count rate</b> = count rate − background count rate.</div>`; }});
SIMS.push(fis, det);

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
Object.assign(pen, {CARDS:['Alpha', 'Beta (β⁻)', 'Gamma', 'Distance', 'What stops each type'], CMAP:[3, 4, 5, 6, 9], CALT:{7:9},
  why(){ return `<h3>Alpha, beta and gamma</h3><div class="def"><b>Ionising radiation</b> knocks electrons off atoms. Alpha is the most ionising and least penetrating. Gamma is the opposite.</div>
    <div class="def"><b>Alpha</b>: 2 protons and 2 neutrons, stopped by paper. <b>Beta</b>: a fast electron, stopped by a few mm of aluminium. <b>Gamma</b>: an electromagnetic wave, reduced by thick lead.</div>`; }});

/* Detection has no absorber, so its apparatus is labelled without one */
const appLabels = () => ddLabel('det-app', r => figPenApp(r, true), [{x:.14, y:.13, t:'Source'}, {x:.52, y:.13, t:'GM tube'}, {x:.88, y:.13, t:'Counter'}, {x:.36, y:.9, t:'Ruler'}], ['Lead box'], 560, 320);

const APPWHY = 'The GM tube detects the radiation and the counter counts it. The ruler measures the distance from the source.';

/* ---- Learn for each of them ---- */
const isFis = t => /onto the fission|Balance the fission|one fission of uranium-235 gives out/.test(t);
learn(sim('chain'), (s, easy) => groups('chain', s, easy).filter(g => g && !isFis(plain(g[g.length - 1]))).flat());
learn(fis, (s, easy) => { const F = groups('fusion', s, easy), C = groups('chain', sim('chain'), easy), from = re => only(C, t => re.test(t));
  const bal = from(/Balance the fission/); for(const st of bal) if(st.num){ st.setup = x => { x.fast = false; x.shots = []; };
    st.do = `Balance the fission.<span class="n9eq">${nh(1, 0, 'n')} + ${nh(235, 92, 'U')}</span><span class="n9eq">→ ${nh(141, 56, 'Ba')} + ${nh(92, 36, 'Kr')} + <b>?</b> ${nh(1, 0, 'n')}</span>How many neutrons?`; }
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
learn(det, (s, easy) => { const G = groups('geiger', s, easy), run = '#playBtn';
  const sort = turn('Sort these.', ddSort([{name:'Natural background', items:['Radon gas', 'Cosmic rays', 'Rocks and buildings']}, {name:'Man-made background', items:['Medical X-rays']}, {name:'Not ionising', items:['Radio waves']}]),
    'Most background radiation is <b>natural</b>. Medical X-rays and scans are the biggest <b>man-made</b> part. Radio waves are not ionising, so they are not background radiation.');
  const film = {setup:x => { x.closeTable(); x.hiNums = false; x.cfg({src:'beta', d:3}); }, do:x => x.film ? 'Press <b>Expose film</b>.' : 'Choose <b>Film</b> as the detector.', glow:x => x.film ? (app.playing ? null : run) : '[data-act="det:film"]', allow:'[data-act="det:film"]',
    hint:'Film is used in the badges that workers wear.', test:x => x.film && x.done, title:'Photographic film', look:null,
    name:{q:'What did the radiation do to the film?', o:['It made it darker', 'It made it lighter', 'It made it radioactive'], c:0, w:{1:'More radiation makes the film darker.', 2:'The film only recorded the radiation. It does not give any out.'}}, nameHint:'Look at the developed film.',
    teach:'Look at the developed film. It is darker than it was at the start.', ok:'Radiation <b>darkens photographic film</b>. The darker the film, the more radiation it has received. Workers wear it in a <b>film badge</b>.'};
  const both = turn('Match each detector to what it shows.', ddMatch([['Photographic film', 'Gets darker with more radiation'], ['GM tube and counter', 'Counts the radiation as it arrives']], ['Gets hotter with more radiation'], ['Detector', 'What it shows']),
    'Film shows how much radiation has arrived over days or weeks. A GM tube and counter show the count now.', {setup:x => { x.closeTable(); x.hiNums = false; x.cfg({src:'none', d:3}); }});
  for(const st of G[6]) if(st.test){ st.do = 'Choose <b>Source P</b>, then start a count.'; st.hint = 'Choose Source P, then start a count.'; }
  /* a student who skipped the counting still needs counts to work from */
  const stock = (x, L, src, n) => { while(x.results.slice(L.base || 0).filter(r => r.src === src && r.abs === 'none').length < n) x.results.push(x.autoRow(src, 'none')); };
  for(const st of [...G[4], ...G[7]]) if(st.num && /marked in Results/.test(st.do)){ const was = st.setup; st.setup = (x, L) => { stock(x, L, 'none', 3); if(/Source P/.test(st.do)) stock(x, L, 'P', 1); if(was) was(x, L); }; }
  for(const st of [...G[1], ...G[3]]){ const was = st.setup; st.setup = (x, L) => { if(x.src !== 'none') x.cfg({src:'none', d:3}); if(was) was(x, L); }; }
  for(const st of G.flat()) if(st.q === 'Label the apparatus.') Object.assign(st, {dd:appLabels(), ok:APPWHY, hint:'Radiation goes from the source into the tube.'});
  const steps = [...G[2], ...G[0], ...G[1], ...G[3], ...G[4], ...G[5], ...G[22], sort, ...G[6], ...G[7], film, both];
  return steps.map(st => { if(st === film) st.allow += ', [data-tool^="sp"]'; return st; }); });
learn(pen, (s, easy) => { const G = groups('geiger', s, easy);
  const start = {meanStep:true, setup:(x, L) => { L.base = x.results.length; x.chartBase = L.base; x.closeTable(); x.hiNums = false; x.cfg({src:'none', d:3}); L.filled = false; x.chartOn = true;
      x.fillTable([['none', 'none'], ['none', 'none'], ['none', 'none'], ['alpha', 'none'], ['beta', 'none'], ['gamma', 'none'], ['P', 'none']], L.base, () => { L.filled = true; }); },
    do:'The lab counts the background three times, then each source with no absorber. Watch the table.', test:(x, L) => L.filled, title:'Counts to compare with', look:null, hint:'None means no source: that is the background.', allow:'[data-act="res"]',
    ok:(x) => `The mean background is <b>${fmtM(x.bgMean())} counts/min</b>. If an absorber brings the count rate down to about this, it has stopped the radiation.`};
  const what = turn('Match each type of radiation to what it is.', ddMatch([['Alpha', '2 protons and 2 neutrons'], ['Beta', 'A fast electron'], ['Gamma', 'An electromagnetic wave']], ['A proton'], ['Radiation', 'What it is']),
    'Alpha is a helium nucleus. Beta is a fast electron from the nucleus. Gamma is an electromagnetic wave, with no mass and no charge.',
    {setup:x => { x.closeTable(); x.hiNums = false; }, teach:'Unstable nuclei give out radiation at <b>random</b>. <b>Alpha</b> is 2 protons and 2 neutrons. <b>Beta</b> is a fast electron. <b>Gamma</b> is an electromagnetic wave.'});
  return [start, what, ...[9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 23, 24].flatMap(k => G[k])]; });
/* the notes and diagrams John wrote for a step go with it to its new simulation */
const share = (from, to) => { TEACH.push(...TEACH.filter(t => t[0] === from).map(t => [to, t[1], t[2]])); LDG[to] = [...(LDG[to] || []), ...(LDG[from] || [])]; };
share('fusion', 'fission'); share('chain', 'fission'); share('geiger', 'detect');
TEACH.find(t => t[0] === 'detect' && t[1] === 'Label the apparatus')[2] = 'Look at the bench. The <b>GM tube</b> detects the radiation and the <b>counter</b> counts it. The <b>ruler</b> measures the distance from the source.';
{ const css = document.createElement('style'); css.textContent = '.n9eq{display:block;white-space:nowrap;margin:8px 0}'; document.head.append(css); }

/* ---- Check: every question comes from its star's list ---- */
const BANK = {};
{ const LET = {atom:'A', equation:'D', decay:'H', geiger:'P', uses:'U', chain:'C', fusion:'F'}, ms = makeSet;
  for(const id in LET) for(const [fn, L] of [['checkGen', 'S'], ['checkGenEasy', 'E']]){ let T = null; makeSet = t => { T = t; return []; };
    try{ sim(id)[fn](); } finally { makeSet = ms; }
    T.forEach((f, i) => { BANK[LET[id] + L + (i + 1)] = {f, lv:QLV[LET[id] + L + (i + 1)] || +(T.lv || '')[i] || 2}; }); }
  for(const [code, , lv, f] of NINE_NEW) BANK[code] = {f, lv};
  /* the third question about Sources R, S and T is on the corrected count rate, which is now in Detection */
  for(const c of ['PS1', 'PE1']){ const f = BANK[c].f; BANK[c].f = () => f().slice(0, 2); }
  for(const c of ['PS33', 'PE19']){ const f = BANK[c].f; BANK[c].f = () => Object.assign(f(), {a:appLabels(), why:APPWHY, hint:'Radiation goes from the source into the tube, and the count shows on the counter.'}); } }
QSET.push(...NINE_SAME);
for(const [code, spec] of NINE_NEW){ const id = {'7.9':'detect', '7.10':'detect', '7.17':'fission', '7.18':'fission', '7.20':'chain', '7.22':'chain', '7.24':'fusion', '7.25':'fusion', '7.26':'fusion'}[spec], Q = NINE_QUIZ[id][/^.E/.test(code) ? 'easy' : 'std'];
  Q[spec] = (Q[spec] ? Q[spec] + ' ' : '') + code; }
function pool(id, level){ const T = [], codes = [], P = NINE_QUIZ[id][level]; let lv = '';
  for(const spec in P) for(const c of P[spec].split(' ')){ const b = BANK[c]; if(!b) throw new Error('No question ' + c); codes.push(c); lv += b.lv;
    T.push(() => { const q = b.f(); for(const x of Array.isArray(q) ? q : q ? [q] : []) x.spec = spec; return q; }); }
  T.codes = codes; T.lv = lv; return T; }
/* the three-part practical: background, count, corrected count rate */
const practical = (() => { const gen = pen.checkGen; return () => { const ms = makeSet; let q; makeSet = () => []; try{ q = gen.call(det); } finally { makeSet = ms; }
  const say = t => typeof t === 'string' ? t.replace(' with no absorber,', ',').replace(' absorber None,', '') : t;
  return q.map(x => { const a = Object.assign({}, x.a); if(a.prog){ const p = a.prog; a.prog = s => say(p(s)); }
    if(a.check){ const k = a.check; a.check = (v, s) => { const r = k(v, s); return r && r.first ? {first:say(r.first)} : r; }; } return Object.assign({}, x, {q:say(x.q), a, spec:'7.10'}); }); }; })();
/* a quiz has at least one question on every spec point of its star: draw again until it has, keeping last time's questions for later */
const covered = (id, level, n, min) => { const T = pool(id, level), need = Object.keys(NINE_QUIZ[id][level]), key = ((app.sim && app.sim.id) || '?') + MKLV, last = LASTSET[key]; let set;
  for(let k = 0; k < 80; k++){ if(k < 40 && last) LASTSET[key] = last; else delete LASTSET[key]; set = makeSet(T, n, min); if(need.every(sp => set.some(q => q.spec === sp) || (id === 'detect' && level === 'std' && sp === '7.10'))) break; }
  return set; };
const MINSIM = {detect:0, geiger:3, chain:3, fission:2, fusion:3};
for(const id in NINE_QUIZ){ const s = sim(id), min = MINSIM[id] == null ? 4 : MINSIM[id]; s.name = NAMES[id]; s.grp = ['fission', 'chain', 'fusion'].includes(id) ? 'Nuclear energy' : 'Radioactivity';
  s.checkGen = id === 'detect' ? () => { const set = covered(id, 'std', 7, 0), k = set.filter(q => q.lv === 1).length; return [...set.slice(0, k), ...practical().map((q, i) => Object.assign(q, {code:'PT' + (i + 1)})), ...set.slice(k)]; }
    : () => covered(id, 'std', 10, min);
  s.checkGenEasy = () => covered(id, 'easy', 10, id === 'detect' ? 1 : Math.min(3, min)); }
QLET.fission = 'N'; QLET.detect = 'G';
/* the letters after a lab letter: S or E. Codes saved with a round come from the lists above */
window.NINE_BANK = BANK; window.ninePool = pool;
}
