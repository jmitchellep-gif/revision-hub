/* Which star each quiz question belongs to (John, 23 Dec: one simulation per star), and the new questions written to fill the gaps.
   QUIZ: simulation -> level -> spec point -> question codes. A code is the lab letter, S (Standard) or E (Easier), then the
   question's number in John's lab, as in his question review. A code can be in two quizzes: DS10 and DS34 are easier
   questions that Decay needs to keep 3 easier, 4 medium and 3 harder. Codes with an N are the new ones at the end of this file.
   Left out of the quizzes because they aren't in the stars' spec points (John, 24 Dec, numbers 22 and 28 on his list):
     coins and dice HS34 HS35 HS36 HE17 HE18 · power stations CS31 CS32 CS33 CS34 CS35 CE16 CE17 · one ion question AS20
   New ones waiting for the pictures of the sea and the plane, which the lab doesn't teach without them: GSN8 GSN9 GEN6 */
const QUIZ = {
  atom:{
    std:{'7.2':'AS1 AS2 AS7 AS12 AS14 AS15 AS16 AS17 AS23 AS33', '7.3':'AS4 AS5 AS6 AS9 AS10 AS11 AS13 AS18 AS21 AS22 AS24 AS26 AS27 AS29 AS31 AS32 AS8 AS28 AS30'},
    easy:{'7.2':'AE1 AE2 AE10 AE12 AE13 AE14 AE15 AE18 AE27 AE28 AE29 AE30 AE32', '7.3':'AE4 AE5 AE7 AE8 AE9 AE11 AE17 AE19 AE20 AE21 AE23 AE25 AE26 AE31 AE33 AE34 AE6 AE22 AE24'}},
  geiger:{
    std:{'7.4':'AS25 HS9', '7.5':'DS10 DS23 DS24 DS25 DS27 DS34 DS35 DS36 PS17 PS27 PS28 PS29 PS31', '7.6':'PS1 PS2 PS3 PS4 PS5 PS9 PS11 PS12 PS13 PS14 PS19 PS21 PS24 PS25 PS26 PS30 PS18 PS22',
      '7.9':'PS33 US24 US25', '7.10':'PS6 PS7 PS10 PS15 PS16 PS20 PS32'},
    easy:{'7.4':'AE35 HE10', '7.5':'DE16 DE20 DE21 DE22 DE23 DE28 PE17 PE20 PE24 PE27', '7.6':'PE1 PE2 PE3 PE7 PE8 PE9 PE10 PE14 PE15 PE16 PE21 PE25 PE26 PE12',
      '7.9':'PE19', '7.10':'PE4 PE5 PE6 PE11 PE13 PE18 PE22 PE28'}},
  equation:{
    std:{'7.7':'DS1 DS2 DS3 DS4 DS5 DS11 DS12 DS13 DS15 DS16 DS17 DS18 DS26 DS30 DS33 DS19 DS20 DS21 DS22 DS34', '7.8':'DS6 DS7 DS8 DS9 DS14 DS10'},
    easy:{'7.7':'DE1 DE2 DE3 DE4 DE5 DE9 DE10 DE12 DE13 DE19 DE24 DE25 DE26 DE27 DE29 DE14 DE15', '7.8':'DE6 DE7 DE8 DE17'}},
  decay:{
    std:{'7.11':'HS26 HS27 HS41 HS42', '7.12':'HS10 HS11 HS25 HS29', '7.13':'HS1 HS2 HS3 HS4 HS5 HS6 HS7 HS8 HS13 HS14 HS15 HS16 HS17 HS18 HS19 HS20 HS21 HS22 HS23 HS24 HS28 HS30 HS31 HS32 HS33 HS37 HS38 HS39 HS40'},
    easy:{'7.11':'HE4 HE7', '7.12':'HE5 HE6 HE22', '7.13':'HE1 HE2 HE3 HE8 HE11 HE12 HE13 HE14 HE15 HE16 HE19 HE20 HE21 HE23 HE24 HE25 HE26 HE27 HE28 HE30 HE31'}},
  uses:{
    std:{'7.14':'US1 US3 US4 US5 US6 US7 US8 US9 US10 US15 US29 US30 US32 US33 US34 US35 US36 US37', '7.15':'US2 US11 US12 US13 US14 US16 US22', '7.16':'DS28 DS29 US17 US18 US19 US20 US21 US23 US26 US27 US28 US31 CS23'},
    easy:{'7.14':'UE1 UE3 UE8 UE9 UE10 UE13 UE18 UE19 UE20 UE23 UE25', '7.15':'UE2 UE4 UE6 UE12 UE16 UE21', '7.16':'UE5 UE7 UE11 UE14 UE15 UE17 UE22 UE24'}},
  fission:{
    std:{'7.17':'FS28', '7.18':'CS7 CS9 CS27 CS28 CS29 FS2 FS4 FS13 FS18 FS21', '7.19':'CS8 CS10 CS14 CS24 CS25 CS26 CS36 CS37 FS19 FS20 FS26'},
    easy:{'7.18':'CE13 CE14 CE21 FE2 FE17', '7.19':'CE8 CE11 CE12 CE18 CE19 CE27 FE7 FE11'}},
  chain:{
    std:{'7.20':'CS4 CS16 CS18 CS21 CS30', '7.21':'CS1 CS2 CS3 CS5 CS6 CS11 CS12 CS13 CS15 CS17 CS19 CS20 CS22'},
    easy:{'7.20':'CE4 CE9 CE10 CE23 CE24 CE15', '7.21':'CE1 CE2 CE3 CE5 CE6 CE7 CE20 CE25 CE26'}},
  fusion:{
    std:{'7.23':'FS10 FS11 FS14 FS24', '7.24':'FS5 FS8', '7.25':'FS9 FS15', '7.26':'FS1 FS3 FS6 FS7 FS12 FS16 FS17 FS22 FS23 FS25 FS27'},
    easy:{'7.23':'FE5 FE6 FE9 FE12 FE18', '7.24':'FE4 FE13 FE19 FE22', '7.25':'FE20', '7.26':'FE1 FE3 FE8 FE10 FE14 FE15 FE16 FE21 FE23'}}
};

/* Near-copies that now sit in the same quiz: a round takes at most one from each set (added to QSET) */
const SAME = [['FS13', 'CS7', 'CS28', 'CSN4'], ['FS20', 'CS14', 'FS26'], ['FS19', 'CS8'], ['CS10', 'CS36'], ['CS24', 'CS29', 'CS37'], ['FE7', 'CE8', 'FE11'], ['CE14', 'CE19'], 
  ['DS29', 'CS23', 'US27'], ['DS28', 'US17', 'US18'], ['PS27', 'DS36'], ['PS31', 'DS27'], ['PE17', 'PE20', 'DE16'], ['DS10', 'DS34', 'DS35'], ['DE22', 'DE23', 'DE28'],
  ['CSN1', 'CSN2'], ['GSN2', 'GSN3'], ['GEN1', 'GEN3'], ['CEN1', 'CEN2'], ['NSN1', 'FS28'], ['CE13', 'CE21'], ['FEN2', 'FE13'],
  ['AS8', 'AS28', 'AS30'], ['AE6', 'AE22', 'AE24'],
  ['FS16', 'FS18', 'FSN6', 'FSN7', 'NSN3', 'NSN5'], ['CSN6', 'CS18']]; /* at most one ion question in a quiz */

/* The new questions. [code, spec point, level (1 easier, 2 medium, 3 harder), question] */
const NEWQ = (() => {
  const board = (q, a, why, hint, fig, sub) => ({kind:'board', q, a, why, hint, fig, sub});
  /* two helium nuclei moving towards each other, to match John's picture of two hydrogen nuclei */
  const twoHelium = () => { const r = boardBg('Two helium nuclei'), x = r.x + r.w/2, cy = r.y + r.h/2 - 6, d = Math.min(170, r.w*.32), br = Math.min(16, r.h*.06);
    for(const s of [-1, 1]){ lightNuc(x + s*d, cy, 4, 2, br); fArrow(x + s*(d - 44), cy, x + s*30, cy, C.sky, {lw:3}); fLab('Helium-4', x + s*d, cy + 62, {size:16, w:700, color:'#cfe0e6', align:'center'}); }
    txt('?', x, cy, {size:40, w:800, color:C.muted, align:'center'}); nucleonLegend(r.x + 16, r.y + r.h - 4); };
  const pics = () => { const r = boardBg('Background radiation'); figBgIcons(r, [BGL.cosmic, BGL.medical, BGL.radon, BGL.food, BGL.rocks, BGL.nuclear], ''); };
  /* three pieces of film, each a different shade; the letters are fixed and the shades move */
  const drawFilms = s => { const L = ['A', 'B', 'C']; const r = boardBg('Film from three badges'), w = Math.min(150, r.w*.25), g = (r.w - 3*w)/4, y = r.y + r.h/2 - w*.45;
        L.forEach((x, i) => { const px = r.x + g + i*(w + g); fFilm(px, y, w, w*.72, s[i]); txt('Worker ' + x, px + w/2, y + w*.72 + 26, {size:17, w:700, color:'#cfe0e6', align:'center'}); }); };
  const films = level => { const s = shuffle([.12, .42, .8]), L = ['A', 'B', 'C'], most = Math.random() < .5, at = s.indexOf(most ? .8 : .12);
    return board(`Three workers wore film badges for the same month. This is the film from each badge. Who received the <b>${most ? 'most' : 'least'}</b> radiation?`,
      {type:'mc', o:L.map(x => 'Worker ' + x), c:at, sh:true},
      `Radiation darkens photographic film, so the ${most ? 'darkest' : 'lightest'} film received the ${most ? 'most' : 'least'} radiation.`, 'What does radiation do to film?',
      () => drawFilms(s), level); };
  /* Standard: all three in order */
  const filmOrder = () => { const s = shuffle([.12, .42, .8]), L = ['A', 'B', 'C'], o = [0, 1, 2].sort((a, b) => s[a] - s[b]);
    return board('Three workers wore film badges for the same month. This is the film from each badge. Which order goes from the <b>least</b> radiation to the <b>most</b>?', mcq([o, [o[2], o[1], o[0]], [o[1], o[0], o[2]], [o[0], o[2], o[1]]].map(x => x.map(i => L[i]).join(', '))),
      `Radiation darkens photographic film, so the order is lightest to darkest: ${o.map(i => L[i]).join(', ')}.`, 'What does radiation do to film?', () => drawFilms(s)); };
  const expect = () => { const m = pick([3, 4, 5]), k = pick([2, 6, 10]), b = ri(17, 27), c = m*b;
    return board(`A GM tube records ${c} background counts in ${m} minutes. About how many would you expect in ${k} minutes?`, {type:'num', v:b*k, tol:0, unit:'counts', label:'Count'},
      `Count rate = ${c} ÷ ${m} = ${b} counts/min. Count = ${b} × ${k} = ${b*k} counts.`, 'Find the count for one minute first.',
      () => { const r = boardBg('Background count'); figTable(r, ['Count', 'Time (minutes)'], [[c, m], ['?', k]]); }); };
  const longCount = easy => { const m = pick([3, 4, 5]), b = ri(17, 27), c = m*b;
    return board(`With no source nearby, a GM tube records ${c} counts in ${m} minutes. What is the background count rate?`, {type:'num', v:b, tol:0, unit:'counts/min', label:'Background count rate'},
      `Count rate = count ÷ time = ${c} ÷ ${m} = ${b} counts/min.`, 'How many counts in just one minute?',
      () => { const r = boardBg('Background count'); figTable(r, ['Count', 'Time (minutes)'], [[c, m]]); }, easy ? 'Count rate = count ÷ time in minutes.' : ''); };
  const detectTick = () => board('Tick everything that can detect ionising radiation.', ddTick([['Photographic film', 1], ['A Geiger-Müller tube', 1], ['A thermometer', 0], ['An ammeter', 0], ['A light gate', 0]]),
    'Ionising radiation is detected with photographic film or a Geiger-Müller (GM) tube.', 'There are two.', () => boardBg('Detecting radiation'));
  const detectMatch = wrong => board('Match each detector to what it shows.', ddMatch([['Photographic film', 'Gets darker with more radiation'], ['GM tube and counter', 'Counts the radiation as it arrives']], wrong, ['Detector', 'What it shows']),
    'Film gets darker the more radiation it receives. A GM tube and counter count the radiation as it arrives.', 'What does radiation do to film?', () => boardBg('Two detectors'));
  const helium = easy => board('Hydrogen-2 and hydrogen-3 fuse to make helium-4. How many neutrons are given out?', {type:'num', v:1, tol:0, unit:'', label:'Neutrons'},
    'Mass number before = 2 + 3 = 5. Neutrons = 5 − 4 = 1.', 'The mass numbers must add up to the same before and after.', figRepel);
  return [
    /* Detection: 7.9 and 7.10 */
    ['GSN1', '7.9', 2, () => board('Photographic film is wrapped in black paper before it is used to detect radiation. Why?', mcq(['So that light cannot darken the film', 'So that alpha radiation can reach the film', 'So that the film does not become radioactive', 'So that background radiation cannot reach it']),
      'Light darkens photographic film too. The black paper keeps the light out, so only radiation can darken the film.', 'What else can darken film?', () => { const r = boardBg('Photographic film'); figFilmBadge(r); })],
    ['GSN2', '7.9', 2, () => board('Radiation hits a piece of photographic film. What does the film show once it is developed?', mcq(['It is darker where the radiation hit it', 'It is lighter where the radiation hit it', 'It has a small hole where the radiation hit it', 'It gives out radiation where it was hit']),
      'Radiation darkens photographic film. More radiation makes it darker.', 'Think of the film in a worker’s badge.', () => { const r = boardBg('Photographic film'); figFilmBadge(r); })],
    ['GSN3', '7.9', 2, () => detectMatch(['Gets hotter with more radiation', 'Sorts alpha from beta'])],
    ['GSN4', '7.9', 2, () => filmOrder()],
    ['GSN5', '7.10', 3, expect],
    ['GSN6', '7.10', 3, () => { const m = pick([2, 3, 4]), b = ri(18, 27), n = ri(130, 290), c = m*(n + b);
      return board(`A source gives ${fmt(c)} counts in ${m} minutes. The background is ${b} counts/min. What is the corrected count rate?`, {type:'num', v:n, tol:0, unit:'counts/min', label:'Corrected count rate'},
        `Count rate = ${fmt(c)} ÷ ${m} = ${fmt(n + b)} counts/min. Corrected count rate = ${fmt(n + b)} − ${b} = ${n} counts/min.`, 'Find the count rate for one minute first.',
        () => { const r = boardBg('Corrected count rate'); figTable(r, ['', 'Count', 'Time (minutes)'], [['Source', fmt(c), m], ['Background', b, 1]]); }); }],
    ['GSN7', '7.10', 2, () => board('Background radiation is higher in one town than in another. What is the most likely reason?', mcq(['The rocks there release more radon gas', 'The town has more phone masts', 'The town gets more hours of sunshine', 'The people there use more electricity']),
      'Radon gas from rocks is the biggest source of background radiation, and some rocks release more than others. Phone masts, sunshine and electricity do not add to it.', 'Which of these gives out ionising radiation?', pics)],
    ['GEN1', '7.9', 1, detectTick],
    ['GEN2', '7.9', 1, () => films()],
    ['GEN3', '7.9', 2, () => detectMatch(['Gets hotter with more radiation'])],
    ['GEN4', '7.10', 2, () => longCount(true)],
    ['GEN5', '7.10', 2, () => ({kind:'sim', q:'Do one count with <b>no source</b>. What does the counter show at the end?', sub:'Choose Source None, then start a count.', setup:s => { s.cfg({src:'none', d:3}); s.qBase = s.results.length; },
      a:{...mcqW([['A low count, from background radiation'], ['Zero, because there is no source', 'Background radiation is always there, so the counter still counts some.'], ['Hundreds of counts, from the lead box', 'The box stops nearly all the radiation from the sources inside it.']]),
        gate:s => s.results.slice(s.qBase || 0).some(r => r.src === 'none'), gateMsg:'Do one count with no source first.'}, why:' Background radiation is around us all the time, so the counter never stays at zero.', hint:'Where could radiation come from if there is no source?'})],
    /* Fission: 7.17 and 7.18 */
    ['NSN1', '7.17', 1, () => board('Tick everything that releases energy from the <b>nucleus</b> of an atom.', ddTick([['Fission', 1], ['Fusion', 1], ['Radioactive decay', 1], ['Burning coal', 0], ['Burning hydrogen', 0]]),
      'Fission, fusion and radioactive decay all release energy from the nucleus. Burning is a chemical reaction: the nuclei do not change.', 'In which ones does a nucleus change?', () => boardBg('Energy from the nucleus'))],
    ['NSN2', '7.17', 3, () => board('A reactor is shut down, so fission stops. The used fuel stays hot. What is still releasing energy?', mcq(['Radioactive decay of the daughter nuclei', 'Fusion of the daughter nuclei in the fuel', 'The uranium burning in the air', 'The control rods absorbing heat']),
      'The daughter nuclei are radioactive. Each decay releases energy, so used fuel stays hot after fission has stopped.', 'What carries on with no more neutrons?', () => { const r = boardBg('Used fuel'); fDrum(r, 'Used fuel'); })],
    ['NEN1', '7.17', 1, () => board('Sort these. Does the energy come from the nucleus?', ddSort([{name:'From the nucleus', items:['Fission', 'Fusion', 'Radioactive decay']}, {name:'Not from the nucleus', items:['Burning coal', 'A battery']}]),
      'Fission, fusion and radioactive decay all release energy from the nucleus. Burning and batteries are chemical: the nuclei do not change.', 'In which ones does a nucleus change?', () => boardBg('Energy from the nucleus'))],
    ['NEN2', '7.18', 2, () => board('Drag the right words into the gaps.', ddWord(['The energy released in fission is the ', {ans:['kinetic'], show:'kinetic'}, ' energy of the daughter nuclei and the ', {ans:['neutrons'], show:'neutrons'}, '.'], ['chemical', 'electrons', 'elastic']),
      'The daughter nuclei and neutrons fly apart very fast, so the energy released is their <b>kinetic</b> energy.', 'They fly apart fast.', () => boardBg('Energy from fission'))],
    /* Chain reactions and reactors: 7.20 and 7.22 */
    ['CSN1', '7.22', 1, () => board('What does the shielding around a reactor do?', mcq(['Absorbs radiation that leaves the core', 'Slows neutrons down so they cause fission', 'Absorbs neutrons to keep the fission rate steady', 'Carries heat from the core to the turbines']),
      'Thick concrete shielding absorbs neutrons and gamma rays that leave the core, so they do not reach people. The moderator slows neutrons, and control rods keep the rate steady.', 'It is built around the outside of the core.', () => { const r = boardBg('Inside a reactor'); figCore(r); })],
    ['CSN2', '7.22', 2, () => board('Why is the shielding around a reactor made of thick concrete, not thin aluminium?', mcq(['Gamma rays and neutrons pass through thin aluminium', 'Thin aluminium would speed up the chain reaction', 'Concrete slows neutrons so they cause more fission', 'Thin aluminium stops gamma rays but not neutrons']),
      'Gamma rays and neutrons are very penetrating. Thin aluminium stops beta, but it takes thick concrete to absorb gamma rays and neutrons.', 'What does thin aluminium stop?', () => { const r = boardBg('Inside a reactor'); figCore(r); })],
    ['CSN3', '7.20', 3, () => { const n = pick([4, 5, 6]), v = 2**(n - 1);
      return board(`Step 1 of a chain reaction is 1 fission. Each fission causes 2 more in the next step. How many fissions happen in step ${n}?`, {type:'num', v, tol:0, unit:'', label:'Fissions'},
        `The number doubles each step: ${Array.from({length:n}, (_, i) => 2**i).join(', ')}.`, 'How many are in step 2? How many in step 3?',
        () => { const r = boardBg('A chain reaction'); figTable(r, ['Step', 'Fissions'], [[1, 1], [2, 2], ['…', '…'], [n, '?']]); }); }],
    ['CEN1', '7.22', 2, () => board('What does the thick concrete around a reactor do?', mcqW([['Absorbs radiation that leaves the core'], ['Slows the neutrons down', 'That is the job of the moderator, inside the core.'], ['Keeps the fission rate steady', 'That is the job of the control rods.'], ['Makes the steam', 'Water is boiled by the heat from the core.']]),
      'The concrete is <b>shielding</b>. It absorbs neutrons and gamma rays, so they do not reach people.', 'It is built around the outside of the core.', () => { const r = boardBg('Inside a reactor'); figCore(r); })],
    ['CEN2', '7.22', 1, () => board('Drag the right words into the gaps.', ddWord(['The thick ', {ans:['concrete'], show:'concrete'}, ' shielding absorbs neutrons and ', {ans:['gamma'], show:'gamma'}, ' rays that leave the core.'], ['paper', 'alpha', 'graphite']),
      'Thick <b>concrete</b> absorbs neutrons and <b>gamma</b> rays, so they do not reach people.', 'Which radiation is the most penetrating?', () => boardBg('Shielding'))],
    /* Fusion: 7.24 and 7.25 */
    ['FSN1', '7.24', 1, () => board('What is nuclear fusion?', mcq(['Small nuclei joining to make a larger nucleus', 'A large nucleus splitting into smaller nuclei', 'Atoms sharing electrons to make a molecule', 'An unstable nucleus giving out radiation']),
      'In fusion, small nuclei join to make a larger nucleus. A little mass is lost and energy is released.', 'Fission splits.', () => { const r = boardBg('The Sun'); figSun216(r); })],
    ['FSN2', '7.24', 3, helium],
    ['FSN3', '7.26', 2, () => board('Fusion happens in the core of the Sun but not at its surface. Why?', mcq(['The core is much hotter and at a much higher pressure', 'The surface has no hydrogen left to fuse', 'The core is made of uranium, which fuses easily', 'The surface is too bright for nuclei to join']),
      'Fusion needs a very high temperature and pressure. In the Sun, only the core has both.', 'What does fusion need?', () => { const r = boardBg('The Sun'); figSun216(r); })],
    ['FSN4', '7.25', 2, () => board('Tick everything that happens in the core of the Sun.', ddTick([['Hydrogen nuclei fuse', 1], ['Helium is made', 1], ['Energy is released', 1], ['Uranium nuclei split', 0], ['Hydrogen burns in oxygen', 0]]),
      'Hydrogen nuclei fuse to make helium, and energy is released. Nothing burns: burning is a chemical reaction.', 'There are three.', () => boardBg('Inside the Sun'))],
    ['FEN1', '7.24', 1, () => board('What is nuclear fusion?', mcqW([['Small nuclei join to make a larger nucleus'], ['A large nucleus splits into smaller nuclei', 'That is fission. Fusion joins nuclei.'], ['Atoms share electrons to make a molecule', 'That makes a molecule. In fusion it is the nuclei that join.'], ['An unstable nucleus gives out radiation', 'That is radioactive decay.']]),
      'In fusion, small nuclei <b>join</b> to make a larger nucleus, and energy is released.', 'Fission splits.', () => { const r = boardBg('The Sun'); figSun216(r); })],
    ['FEN2', '7.25', 2, () => board('Drag the right words into the gaps.', ddWord(['In the core of the Sun, ', {ans:['hydrogen'], show:'hydrogen'}, ' nuclei fuse to make ', {ans:['helium'], show:'helium'}, '.'], ['uranium', 'oxygen', 'carbon']),
      'The Sun fuses <b>hydrogen</b> into <b>helium</b>, and energy is released.', 'The smallest nucleus is used up.', () => boardBg('The Sun'))],
    /* Nine more for Fission, Reactor and Fusion, checked by John (his yes, 25 Dec) */
    ['NSN3', '7.18', 2, () => board('A slow neutron and a proton are fired at a uranium-235 nucleus at the same speed. The neutron starts fission much more easily. Why?', mcqW([['The nucleus doesn’t repel it'], ['It is much heavier than the proton', 'A neutron and a proton have almost the same mass. The difference is charge.'], ['The atom’s electrons attract it', 'A neutron has no charge, so electrons don’t attract it.'], ['It carries more energy than the proton', 'They move at the same speed with about the same mass, so they have about the same energy.']]),
      'The nucleus is positive, so it repels a proton. A neutron has no charge, so nothing pushes it away and it can be absorbed.', 'What charge does each particle have?', () => { const r = boardBg('Fission'); figSplit(r, 'start', {lbl:'Neutron or proton'}); })],
    ['NSN4', '7.18', 3, () => board('A uranium-235 nucleus absorbs a neutron. For an instant, before it splits, which nucleus does it become?', mcqW([['Uranium-236'], ['Uranium-234', 'It gains a neutron, so its mass number increases by 1. It does not decrease.'], ['Uranium-235', 'It has gained a neutron, so its mass number is now 236.'], ['Plutonium-236', 'A neutron adds no protons, so it is still uranium.']]),
      'Absorbing a neutron adds 1 to the mass number and nothing to the atomic number: uranium-235 becomes uranium-236, which is unstable and splits.', 'Which number does a neutron change?', () => { const r = boardBg('Fission'); figSplit(r, 'start', {lbl:'A neutron'}); })],
    ['NSN5', '7.18', 2, () => board('After a uranium-235 nucleus splits, the two daughter nuclei fly apart very fast. Why?', mcqW([['Both are positive, so they repel'], ['The neutrons pull them, so they separate', 'The neutrons fly off on their own. The daughter nuclei push each other away.'], ['Gamma rays hit them, so they are pushed', 'Gamma rays carry energy away, but they don’t push the nuclei apart.'], ['Other nuclei are near, so they attract them', 'Positive nuclei repel each other. The two daughters push each other away.']]),
      'Both daughter nuclei are positive, so they repel each other strongly and fly apart. Their kinetic energy is most of the energy that fission releases.', 'What charge does each daughter nucleus have?', () => { const r = boardBg('Fission'); figSplit(r, 'fast'); })],
    ['CSN4', '7.20', 1, () => board('In a chain reaction, what goes from one fission to cause the next?', mcqW([['A neutron'], ['An electron', 'Electrons play no part. Fission gives out neutrons, and they go on to split more nuclei.'], ['A gamma ray', 'Gamma rays are given out, but they don’t cause fission. Neutrons do.'], ['A daughter nucleus', 'The daughter nuclei don’t split more uranium. The neutrons released do.']]),
      'Each fission gives out two or three neutrons. If they are absorbed by other uranium-235 nuclei, those split too: a chain reaction.', 'Fission gives out daughter nuclei, neutrons and gamma rays. Which of them does uranium-235 absorb?', () => { const r = boardBg('A chain reaction'); figSplit(r, 'start', {lbl:'What is it?'}); })],
    ['CSN5', '7.20', 2, () => board('In a small lump of uranium-235, many neutrons escape from its surface before they hit a nucleus. What does this do to the chain reaction?', mcqW([['It slows down, because fewer neutrons cause fission'], ['It speeds up, because the escaping neutrons move faster', 'Neutrons that escape cause no more fissions, so the reaction slows.'], ['It has no effect, because escaping neutrons are replaced', 'Each escaped neutron is one fewer to split another nucleus.'], ['It speeds up, because fewer neutrons get in the way', 'Neutrons don’t block each other. Each one that escapes is one fewer to cause fission.']]),
      'A chain reaction keeps going only if enough neutrons are absorbed by other uranium-235 nuclei. Neutrons that escape cause no more fissions, so the reaction slows down, and in a small enough lump it dies away.', 'What does each neutron need to do to keep the chain going?', () => { const r = boardBg('A chain reaction'); figChainTree(r); })],
    ['CSN6', '7.21', 3, () => board('A reactor runs at a steady rate. Each fission gives out 3 neutrons. On average, how many of these must cause another fission?', {type:'num', v:1, tol:0, unit:'', label:'Neutrons', wv:{3:'If all 3 caused a fission, the reaction would speed up.', 2:'That is the number that must not cause another fission.'}},
      'At a steady rate, each fission causes exactly one more, so 1 of the 3 neutrons goes on to cause fission. The other 2 are absorbed, by the control rods for example, or escape.', 'Think about how many go on to cause a fission when the rate stays the same.', () => { const r = boardBg('Inside a reactor'); figCore(r); })],
    ['FSN5', '7.25', 2, () => board('The Sun has been fusing hydrogen in its core for billions of years. How has its core changed?', mcqW([['There is less hydrogen and more helium'], ['There is more hydrogen and less helium', 'Fusion uses hydrogen up and makes helium, so the other way round.'], ['There is more uranium than before', 'The Sun fuses hydrogen into helium. It doesn’t make uranium.'], ['Nothing has changed, because the hydrogen is replaced', 'Hydrogen is used up as it fuses, so the core’s make-up changes.']]),
      'Fusion in the core joins hydrogen nuclei to make helium. Over time, the core holds less hydrogen and more helium.', 'What does fusion in the Sun use, and what does it make?', () => { const r = boardBg('The Sun'); figSun216(r); })],
    ['FSN6', '7.26', 3, () => board('To fuse, two helium nuclei need an even higher temperature than two hydrogen nuclei. Why?', mcqW([['They have more charge, so they repel more'], ['They are heavier, so they move more slowly', 'Mass isn’t what makes them harder to fuse. Their bigger charge makes them repel more.'], ['Helium is a gas, so its nuclei spread out', 'Hydrogen is a gas too. The difference is how strongly the nuclei repel each other.'], ['They attract each other, so they stick', 'Positive nuclei always repel each other. More protons mean a stronger push apart.']]),
      'Nuclei are positive, so they repel each other. Helium nuclei have twice the charge of hydrogen nuclei, so they need more kinetic energy, which means a higher temperature, to get close enough to fuse.', 'How many protons does each nucleus have?', twoHelium)],
    ['FSN7', '7.26', 3, () => board('Two hydrogen nuclei move towards each other. What happens to the electrostatic force pushing them apart as they get closer?', mcqW([['It increases'], ['It decreases', 'Charges repel more strongly when they are closer, not less.'], ['It stays the same', 'The electrostatic force depends on how close they are. It increases as they get closer.'], ['It drops to zero', 'The force between two charges never disappears. It increases as they get closer.']]),
      'Both nuclei are positive, so they repel. The closer they get, the bigger the repulsion, so they need a very high speed, which means a very high temperature, to get close enough to fuse.', 'Do charges push harder when they are close or far apart?', figRepel)],
  ]; })();
