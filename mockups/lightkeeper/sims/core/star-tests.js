/* One star, one test (John, 24 Dec: "each simulation test only covers 1 star"). The 10 questions in Check are all on one star.
   Where a simulation covers several stars, a menu picks which one. Load after the lab's own code and before it starts.
   Which stars a simulation covers: ../lab-map.js. Questions: the lab's own on that star, those of the lab's other simulations that need no controls,
   and STAR_BANK (quiz questions chosen in tools/labs/make_star_bank.py) where the lab has too few. */
"use strict";
{
const slug = LAB.topic || LAB.id, file = {forces:'forces-lab.html', electricity:'electricity-lab.html', waves:'waves-lab.html', energy:'energy-lab.html', matter:'matter-lab.html', magnetism:'magnetism-lab.html', astrophysics:'astrophysics-lab.html'}[slug], TEST = {}, TOPIC = {};
for(const [t, L] of Object.entries(window.COSMOS_LAB_MAP || {})) for(const [star, list] of Object.entries(L.stars)) for(const x of list) if((x.file || L.file) === file){ TOPIC[star] = t; (TEST[x.sim] = TEST[x.sim] || []).push(star); }
const PHYS = ['S66', 'S67', 'S68', 'S69'].concat(LAB.physicsOnly || []);
const small = matchMedia('(max-width:760px)');
const starName = id => ((window.LK_STARS_ALL || window.LK_STARS || []).find(s => s.id === id) || {n:id}).n;
/* star: the test chosen in each simulation; cur: the star of its saved round; round: other stars' unfinished rounds; last: each star's last questions */
const held = Object.assign({star:{}, cur:{}, round:{}, last:{}}, store('tests') || {}), keep = () => store('tests', held);
const testOf = id => { const L = TEST[id]; return !L ? null : L.includes(held.star[id]) ? held.star[id] : L[0]; };

/* ---- quiz questions, drawn the lab's way ---- */
const fillIn = (t, v) => String(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\{(\w+)\}/g, (m, k) => v[k] == null ? m : v[k]).replace(/(distance|velocity|speed)-time/gi, '$1–time').replace(/([\d⁰¹²³⁴-⁹]) (?=(?:[a-zA-ZΩµ°]{1,3}(?:\/[a-z]+²?)?|minutes|seconds|hours|days)(?![a-z]))/g, '$1\u00a0'); /* a number stays with its unit */
/* feedback comes one line at a time: a line of working, or a sentence (which can lead into one: "Current in B: V = I × R") */
const steps = t => t.split('\n').flatMap(l => { const m = /^([^=]*[:.]) ([^=:]+ = [^=:]+)$/.exec(l); return m && !/, /.test(m[2]) ? [m[1], m[2]] : [l]; });
const isEq = l => /^[^,:;]{1,40}? = /.test(l) && !/[.:;,] ?[A-Za-z]/.test(l), axis = t => t.replace(/^(.)(.*) in (.+)$/, (_, a, b, u) => `${a.toUpperCase()}${b} (${u})`);
const working = (text) => { const out = []; let eq = []; const end = () => { if(eq.length) out.push(workHTML(eq.join('|'))); eq = []; };
  for(const l of steps(text)){ if(eq.length && /^= /.test(l)) eq[eq.length - 1] += ' ' + l; else if(isEq(l) && text.includes('\n')) eq.push(l.replace(/\.$/, '')); else { end(); out.push(l); } } end(); return out.join(' '); };
const quizGraph = (g, title) => () => { const r = boardBg(title), n = x => +x;
  const G = figGraph(r, {xmax:n(g.xmax), xstep:n(g.xstep), ymax:n(g.ymax), ystep:n(g.ystep), xdp:n(g.xstep) % 1 ? 1 : 0, ydp:n(g.ystep) % 1 ? 1 : 0, xlabel:axis(g.xlabel), ylabel:axis(g.ylabel),
    curves:g.lines.map((l, i) => ({pts:l.pts.map(p => p.map(n)), c:i ? C.sky : C.orange}))});
  g.lines.forEach((l, i) => { if(!l.label) return; const [x, y] = l.pts[l.pts.length - 1].map(n); pill(l.label, G.X(x) - 34, G.Y(y) + (i ? 22 : -4), {size:16, w:800, bar:i ? C.sky : C.orange, align:'center'}); }); };
const SYMBOL = {a:'Acceleration', s:'Distance', t:'Time', I:'Current', V:'Voltage', R:'Resistance', Q:'Charge', E:'Energy', P:'Power', F:'Force', W:'Weight', m:'Mass', p:'Momentum', T:'Time period', r:'Orbital radius', d:'Distance', g:'Gravitational field strength'};
const BYUNIT = {N:'Force', A:'Current', 'Ω':'Resistance', V:'Voltage', m:'Distance', 'kg m/s':'Change in momentum', years:'Time period'};
/* a question with nothing to look at goes on the board as real text, so it can be read aloud, selected and translated */
const boardQ = document.createElement('div'); boardQ.id = 'boardQ'; boardQ.hidden = true; document.getElementById('wrap').prepend(boardQ);
const boardText = () => { boardBg(''); };
function putBoardQ(q){ const on = !!(q && q.plain && !small.matches), was = boardQ.dataset.q || '', t = on ? q.q + (q.sub ? ' ' + q.sub : '') : ''; boardQ.hidden = !on; if(!on) return;
  if(was !== t){ boardQ.dataset.q = t; const d = document.createElement('div'); d.innerHTML = t.replace(/ (?=[=×÷+−] )/g, '\u00a0').replace(/([=×÷+−]) /g, '$1\u00a0').replace(/(\d) (?=\d{3})/g, '$1\u00a0'); boardQ.replaceChildren(d); }
  const d = boardQ.firstChild; for(let z = 32; z >= 20; z -= 2){ d.style.fontSize = z + 'px'; if(d.offsetHeight <= boardQ.clientHeight && d.scrollWidth <= d.clientWidth) break; } }
/* a picture's own labels are its description */
let picFor = null; const canvasEl = document.getElementById('stage');
function describe(q){ if(q === picFor) return; picFor = q; canvasEl.setAttribute('role', 'img'); if(!q || q.kind !== 'board' || q.plain){ canvasEl.setAttribute('aria-label', q && q.plain ? 'Board' : (app.sim ? app.sim.name : '') + ' picture'); return; }
  requestAnimationFrame(() => { if(picFor !== q || curQ() !== q) return; const words = new Set(), own = Object.prototype.hasOwnProperty.call(ctx, 'fillText'), real = ctx.fillText; ctx.fillText = function(x){ words.add(String(x).trim()); return real.apply(this, arguments); };
    try{ drawFig(q); } catch(e){} if(own) ctx.fillText = real; else delete ctx.fillText; canvasEl.setAttribute('aria-label', 'Picture. Labels: ' + [...words].filter(Boolean).join(', ')); }); }
const quizQ = it => () => { const v = it.variants ? pick(it.variants) : {}, f = t => fillIn(t, v), q = {kind:'board', q:f(it.stem), why:working(f(it.feedback)), code:it.id, spec:it.spec, terms:it.key_terms}, title = starName(it.star);
  q.plain = !it.graph && (it.type === 'mcq' || it.type === 'numeric'); /* nothing to look at, so on a laptop the question itself goes on the board */
  q.fig = q.plain ? boardText : it.graph ? quizGraph(JSON.parse(f(JSON.stringify(it.graph))), title) : () => boardBg(title);
  if(it.type === 'mcq') q.a = mcqW([...it.options].sort((a, b) => (b.ok ? 1 : 0) - (a.ok ? 1 : 0)).map(o => [f(o.t), f(o.why || '')]));
  else if(it.type === 'multi'){ q.q = q.q.replace('Choose all that apply', 'Tick all that apply'); q.a = ddTick(it.options.map(o => [f(o.t), o.ok])); }
  else if(it.type === 'columns'){ const right = it.columns.map(c => c.options.find(o => o.ok).t); q.q = q.q.replace(/ ?Choose one answer in each column\./, ' Drag each answer into place.');
    q.a = ddMatch(it.columns.map((c, i) => [f(c.q), f(right[i])]), [...new Set(it.columns.flatMap(c => c.options.map(o => o.t)))].filter(t => !right.includes(t)).map(f)); }
  else { const eqs = steps(f(it.feedback)).filter(isEq), lhs = eqs.length ? eqs[eqs.length - 1].split(' = ')[0] : '';
    const unit = it.unit ? f(it.unit.show || '') : '', speed = it.star === 'S63' ? 'Orbital speed' : /velocity/.test(q.q) ? 'Velocity' : 'Speed';
    const label = lhs === 'λ' ? 'Wavelength' : unit === '°' && /^[irc]$/.test(lhs) ? {i:'Angle of incidence', r:'Angle of refraction', c:'Critical angle'}[lhs] : lhs === 'v' ? speed : lhs === 'u' ? 'Starting ' + speed.toLowerCase() : SYMBOL[lhs] || (/^[A-Z][a-z]+( [a-z]+){0,2}$/.test(lhs) ? lhs : BYUNIT[unit] || 'Answer');
    q.a = {type:'num', v:+v.answer, tol:Math.abs(v.answer)*.005, unit, label};
    const first = eqs.find(l => !/\d/.test(l)); if(first) q.hint = first.replace(/\.$/, '').replace(/^[a-z](?=[a-z])/, x => x.toUpperCase()) + '.'; }
  return q; };
const EMPTY = /^\(\)\s*=>\s*boardB0\([^;&]*\)$/; /* a lab question with only a title on its board (the same test as phone.js) */
const family = id => id.replace(/[a-z]$/, ''), has = (g, id) => g.includes(id) || g.includes(family(id)); /* a group can name one version of a quiz question, or all of them */

/* questions that ask nearly the same thing, or give each other's answer away: never two from one group in a test */
const APART = ['QZS1 S80-01 S80-12 S80-06', 'QZS2 S80-03', 'QZS3 S80-13 S80-83', 'QZS4 QZS7 S80-15', 'QZS6 S80-22', 'QZS9 S80-08 S80-29', 'QZS10 S80-17', 'QZS11 S80-20 S80-21', 'QZS13 S80-09 S80-10', 'QZS15 S80-19', 'QSS1 S81-01 QSS12 QSS9', 'QSS2 S81-04 S81-08 S81-81', 'QSS3 S81-17', 'QSS5 S81-21 S81-23 S81-83', 'QSS6 S81-13 S81-11', 'QSS7 S81-12', 'QSS10 S81-24 S81-10', 'QSS12 S81-07', 'QSS13 S81-16', 'QSS14 S81-85 S82-24', 'QQS1 S82-01', 'QQS2 S82-10', 'QQS3 S82-85 S82-21', 'QQS4 S82-11 S82-32 QQS11', 'QQS6 S82-07', 'QQS7 QQS15 S82-22 S82-30', 'QQS8 S82-27', 'QQS9 S82-15 S82-18', 'QQS12 S82-12', 'QQS13 S82-26 S82-05', 'QQS14 S82-83', 'QAS1 S60-01 S60-15', 'QAS2 S60-24', 'QAS4 S60-07', 'QAS6 S60-02', 'QAS9 S60-08 S60-11 S60-16', 'QAS10 S60-20 S60-94', 'QAS12 S60-10', 'QAS13 S60-26', 'QAS15 S60-82 S60-93 S60-31', 'QVS1 S61-01', 'QVS2 S61-11 S61-81', 'QVS3 S61-82 S61-24', 'QVS11 S61-10 S61-15 QVS12 S61-19', 'QVS14 S61-09 S61-30 S61-08', 'QVS15 S61-29', 'QYS1 S64-11 S64-29 S64-84', 'QYS2 S64-01 QYS15', 'QYS3 S64-15 S64-02 S64-13 QYS14', 'QYS5 S64-26', 'QYS6 S64-06 S64-30', 'QYS8 S64-05 S64-10', 'QYS9 S64-32', 'QYS12 S64-08', 'QYS13 S64-22 S64-28', 'QYS16 S64-04', 'QXS1 S65-04', 'QXS2 S65-01 S65-28', 'QXS4 S65-05', 'QXS6 S65-16 S65-21', 'QXS7 S65-13 S65-22', 'QXS8 S65-24 S65-18', 'QXS9 S65-07', 'QXS10 S65-11 S65-36 S65-09 QXS17', 'QXS11 S65-86', 'QXS12 S65-34 S65-84', 'QXS13 S65-35', 'QXS14 S65-29', 'QXS16 S65-10', 'MS33 MS34', 'RS10 RS28', 'RS10 S1-14', 'RS10 S1-17', 'CS12 CS19 S14-01 S14-04 S14-05', 'MS15 S5-14', 'PS9 PS28 PS34 PS35', 'IS13 IS14', 'LS15 LS21', 'PS13 S19-09', 'PS12 PS29', 'TS1 TS2', 'TS3 TS5 S17-19', 'TS3 TS14', 'TS4 TS5', 'TS9 TS10', 'TS20 TS23', 'TS23 TS25', 'TS12 S17-30a', 'TS19 S17-30a',
  'US8 US18 US23', 'US1 US18 US23', 'US1 US10', 'US1 US21', 'US1 S70-22', 'US1 S70-25', 'US11 US19 US21 S70-05', 'US12 S70-92', 'US21 S70-92', 'US6 US13', 'US16 S70-10', 'US9 US10 S70-22 S70-25', 'US9 US20', 'US14 S70-13b', 'US3 S70-04', 'US3 US4', 'US4 S70-03', 'US15 US16',
  'AS1 AS3 S71-01 S71-04 S71-12', 'AS2 S71-05 S71-08', 'AS4 AS10 AS13', 'AS4 AS20', 'AS10 AS20', 'AS18 S71-24', 'AS1 S71-26', 'S71-01 S71-26', 'AS17 AS18 AS19 S71-07', 'AS8 AS18', 'AS8 AS17', 'AS9 AS14 S71-09 S71-10', 'AS12 S71-09', 'AS5 S71-20', 'AS16 AS22', 'AS19 S71-24',
  'DS1 DS8 DS14', 'DS1 S72-10', 'DS5 DS7 DS8 S72-05 S72-43', 'DS14 S72-91', 'DS2 DS8 S72-43', 'DS3 DS4', 'DS3 DS10', 'DS3 DS11', 'DS3 DS12', 'DS3 DS20', 'DS3 DS23', 'DS4 DS13', 'DS4 S72-83', 'DS4 S72-26', 'DS4 S72-37', 'S72-10 S72-43', 'S72-05 DS15', 'DS2 S72-91', 'DS6 DS17 S72-26', 'DS10 DS20 DS23', 'DS11 DS12', 'DS12 DS20', 'DS13 S72-37 S72-83', 'DS16 DS18', 'DS9 DS18', 'DS5 DS21',
  'NS4 S21-14 S21-24', 'NS4 S21-05', 'NS4 S21-13', 'S21-14 S21-13', 'S21-05 S21-14', 'NS2 NS5', 'NS2 NS9', 'NS2 S21-03', 'NS2 S21-18', 'NS2 S21-06', 'NS2 S21-05', 'NS5 S21-03', 'NS3 S21-05', 'NS3 NS8', 'NS3 S21-84', 'NS3 S21-32', 'NS8 S21-84 S21-06 S21-32', 'NS8 NS20', 'NS6 S21-11', 'NS6 S21-84', 'NS9 S21-03 S21-29', 'NS9 NS11 NS5', 'NS5 S21-23', 'NS11 S21-23', 'NS11 NS19', 'NS12 NS5', 'NS12 NS11', 'NS12 S21-10', 'NS19 S21-10',
  'NS10 NS13 NS16', 'NS10 S21-05 S21-31 S21-13', 'NS10 NS15', 'NS13 S21-31 S21-22', 'NS13 NS15', 'NS13 NS20', 'NS15 S21-22', 'NS15 NS20', 'S21-22 NS20', 'NS16 S21-13 S21-31', 'NS16 NS21', 'NS21 S21-13', 'NS22 S21-13', 'S21-31 S21-22',
  'NS17 NS18 S21-33', 'NS7 NS14', 'NS7 NS18', 'NS7 S21-18', 'NS7 S21-27', 'NS14 NS18', 'NS14 S21-27', 'NS14 S21-18', 'NS18 S21-18', 'NS18 S21-27',
  'BS2 S22-01 S22-02 S22-03 S22-10 S22-08', 'BS3 BS5', 'BS6 BS17 S22-08 S22-25 S22-26', 'BS12 S22-11', 'BS5 S22-20', 'BS3 S22-11 S22-13', 'BS5 S22-11', 'BS5 BS7', 'BS7 S22-17 S22-20', 'BS12 S22-20 BS20', 'BS8 S22-16', 'BS13 S22-19 BS21 BS23', 'BS9 S22-18', 'BS16 BS9 S22-18', 'BS6 S22-26', 'BS17 S22-25', 'BS14 S22-81 S22-01', 'BS19 S22-21', 'BS22 S22-92', 'BS1 S22-02', 'BS11 BS12', 'BS10 BS21 BS22', 'BS4 BS2 S22-10 BS1', 'BS3 S22-22 S22-12', 'BS5 S22-12', 'S22-11 S22-12', 'S22-12 S22-13', 'BS5 BS12', 'BS15 BS22',
  'ES3 S23-10', 'ES4 S23-20', 'ES5 ES10 ES11 ES15', 'ES6 ES7 ES16', 'ES8 S23-04 ES9 ES10 ES15', 'ES9 ES10', 'ES11 ES19 S23-04', 'ES12 S23-12 ES20', 'ES13 S23-10', 'ES13 ES20 S23-09', 'ES6 ES9 ES10', 'ES13 ES12', 'ES17 S23-19', 'ES18 S23-17', 'ES18 S23-16',
  'FS1 FS4 S24-14', 'FS2 S24-21 S24-30 S24-26', 'FS3 S24-01 S24-05 S24-06', 'FS5 S24-20 S24-81', 'FS5 FS6 S24-20', 'FS6 S24-26 S24-18 S24-13', 'FS7 FS16', 'FS9 S24-18', 'FS10 S24-02 S24-11 S24-05 FS3', 'FS11 S24-27 S24-31', 'FS12 S24-23 S24-31 FS15', 'FS12 S24-84', 'FS14 S24-15', 'FS15 FS18', 'FS17 FS3 S24-06', 'FS19 FS3 S24-05', 'FS20 S24-02 S24-01', 'FS8 S24-23',
  'GS1 GS4 S27-20', 'GS2 S27-11 S27-30', 'GS2 S27-10', 'GS4 S27-20 S27-28', 'GS5 S27-01 S27-02 S27-83', 'GS5 S27-41', 'GS6 S27-30 S27-20', 'GS7 GS12 S27-21 GS9', 'GS8 S27-22 S27-32', 'GS10 S27-10 GS17', 'GS11 GS14 GS19 GS16', 'GS11 S27-47 GS19', 'GS13 S27-26', 'GS15 S27-43 S27-44', 'GS18 S27-24 S27-25', 'GS6 GS2', 'GS15 S27-83', 'FS15 FS8', 'FS15 FS11', 'FS11 FS8', 'FS2 FS5', 'FS2 FS6', 'GS13 GS12',
  'HS1 S28-62', 'HS2 HS14', 'HS3 S28-09 S28-10', 'HS3 S28-08', 'HS4 S28-24', 'HS5 S28-03', 'HS6 S28-17', 'HS7 S28-12 S28-14 S28-18 S28-82', 'HS7 HS14', 'HS8 HS18', 'HS8 S28-22 S28-20 S28-83', 'HS10 S28-02 S28-61', 'HS11 S28-16 S28-17', 'HS12 S28-81 S28-08 S28-26', 'HS13 S28-23 S28-83 S28-22', 'HS15 S28-13 S28-19', 'HS16 S28-16 HS14', 'HS17 S28-11 S28-62', 'HS18 S28-22', 'HS19 S28-16', 'HS7 S28-15 S28-14',
  'JS1 S29-12 S29-81 S29-82', 'JS1 S29-14 S29-13', 'JS2 S29-05 S29-02 S29-09', 'JS3 S29-23 S29-83', 'JS3 S29-14', 'JS5 S29-08', 'JS6 S29-15 S29-04 JS14 S29-92', 'JS7 S29-20 S29-24 S29-25 JS12', 'JS7 JS16 S29-21', 'JS8 S29-26 S29-18 JS15', 'JS9 S29-11', 'JS10 S29-01 S29-04 S29-10 S29-61 S29-02', 'JS11 S29-83 JS13 S29-18', 'JS12 S29-24 S29-25 S29-84', 'JS14 S29-92 S29-21', 'JS16 S29-22 S29-21', 'JS17 S29-23 S29-22 S29-84', 'JS18 S29-23', 'KS2 S25-20 S25-21 S25-32 S25-30 S25-28', 'KS6 S25-28 S25-21', 'KS1 S25-30 S25-21', 'KS7 S25-21 S25-30', 'KS3 KS13 S25-25 S25-36', 'KS5 S25-04 S25-01', 'KS11 S25-26 S25-01 S25-05', 'KS12 S25-33 S25-83 S25-05', 'KS14 S25-11', 'KS1 KS2 KS6', 'KS1 KS4', 'KS1 KS7', 'KS2 KS4', 'KS2 KS7', 'KS8 KS9 KS18 S25-30', 'KS11 S25-10', 'OS3 OS12', 'OS3 OS5 OS21', 'OS1 OS5 OS21', 'OS1 OS14 OS18', 'OS1 OS8 OS9', 'OS4 OS11 OS14', 'OS4 OS15', 'OS4 OS16', 'OS11 OS15', 'OS11 OS16', 'OS13 OS2 OS15', 'OS3 OS16 OS7', 'OS7 OS15', 'OS18 S26-28', 'KS10 S25-11', 'S25-01 S25-10 S25-04 S25-31',
  'OS1 OS3 S26-11 S26-13 S26-01', 'OS2 S26-20 S26-21 S26-23 S26-24 S26-32 OS15', 'OS5 S26-07 S26-08 S26-13', 'OS7 S26-04', 'OS8 OS9 S26-10', 'OS6 OS10 S26-27', 'OS12 S26-05', 'OS14 OS18 S26-14 S26-15 S26-32 S26-84', 'OS15 S26-29 S26-21', 'OS16 S26-03 S26-92 S26-02', 'OS3 S26-02', 'OS21 OS5 S26-07 S26-08', 'OS20 S26-84', 'VS1 VS2 S73-01 S73-02 S73-03', 'VS5 VS1', 'VS5 VS2', 'VS5 VS6 S73-01', 'VS5 S73-02', 'VS6 VS1', 'VS6 S73-03', 'VS5 S73-03', 'VS10 VS13', 'VS6 VS2 S73-02', 'VS6 S73-09 S73-83 S73-05', 'S73-05 S73-83 S73-09 S73-02', 'VS16 S73-06', 'VS3 S73-10a S73-10b S73-10c', 'VS4 S73-19', 'VS8 S73-18', 'VS9 S73-20', 'VS9 VS4', 'VS10 S73-17', 'VS11 S73-20', 'VS12 VS15 S73-11a S73-11b S73-11c S73-29', 'VS13 S73-12 S73-13', 'VS14 S73-25', 'VS17 S73-15', 'VS18 S73-28', 'VS7 S73-28',
  'WS1 S74-02 S74-14', 'WS2 S74-20 S74-21 S74-26 S74-29', 'WS3 S74-03', 'WS3 WS5', 'WS3 S74-06', 'WS2 WS6', 'WS4 S74-23 S74-29', 'WS5 S74-12 S74-06 S74-13', 'WS6 S74-26 WS12', 'WS7 S74-11 S74-10a S74-10b S74-10c S74-83', 'WS8 S74-05', 'WS11 S74-11', 'WS13 S74-20 S74-21 WS2', 'WS15 S74-19', 'WS17 S74-23', 'WS18 S74-17 S74-18 WS10', 'WS12 WS2', 'WS16 WS7', 'JS1 JS3', 'JS1 JS11', 'JS3 JS11', 'HS11 HS19', 'HS9 HS13', 'HS8 HS13', 'HS12 HS17', 'JS2 JS10', 'CS5 CS6', 'CS7 CS8 CS9', 'CS18 CS19', 'CS12 CS18', 'CS22 CS23', 'DS10 S72-49', 'DS16 S72-50', 'IS6 IS7 IS19 IS20 IS21 IS22',
  'QS1 S30-01', 'QS1 S30-03 QS3', 'QS2 S30-05 S30-10', 'QS3 S30-03', 'QS9 S30-02', 'QS9 QS15', 'QS11 S30-20 S30-81', 'QS4 S30-23', 'QS4 QS13 S30-24', 'QS8 S30-09', 'QS17 QS8', 'QS5 QS6 QS7', 'QS3 QS9 QS15 QS16', 'QS14 S30-26', 'QS18 S30-01',
  'XS1 S31-02 S31-01a S31-01b S31-01c S31-05', 'XS2 S31-81 S31-09', 'XS3 S31-28 S31-05', 'XS5 XS6 S31-21', 'XS5 XS10', 'XS4 S31-26', 'XS4 XS16', 'XS11 XS12', 'XS13 XS14', 'XS7 S31-03a S31-03b S31-03c', 'XS8 XS9 S31-04', 'XS8 XS17', 'XS16 S31-84',
  'YS1 S32-03 S32-01', 'YS2 S32-08', 'YS3 S32-24', 'YS4 S32-26', 'YS5 S32-27', 'YS7 S32-22 S32-14', 'YS8 S32-17', 'YS9 S32-84 S32-26', 'YS10 S32-28', 'YS15 S32-21 S32-04', 'YS16 S32-06', 'YS15 YS16', 'YS7 YS8', 'YS6 YS18', 'YS1 YS15', 'YS1 YS2', 'YS2 S32-10', 'YS13 S32-13', 'YS11 S32-11',
  'ZS1 ZS3 S33-01 S33-02', 'ZS2 S33-09 S33-01 S33-02', 'ZS3 ZS4 S33-05 S33-06', 'ZS5 S33-16', 'ZS6 S33-18', 'ZS6 ZS12', 'ZS7 ZS15', 'ZS8 S33-07 S33-30', 'ZS9 ZS10', 'ZS10 S33-31', 'ZS11 ZS17 S33-14 S33-23', 'ZS11 S33-20', 'ZS12 S33-18', 'ZS13 S33-16 S33-17', 'ZS15 ZS18 S33-29', 'ZS18 S33-09', 'ZS16 S33-32', 'ZS1 S33-84', 'ZS1 S33-29', 'ZS2 ZS1', 'ZS2 ZS4', 'ZS2 ZS15', 'ZS2 ZS18',
  'QWS1 S34-01', 'QWS2 QWS4 S34-10 S34-04', 'QWS3 S34-20 S34-13', 'QWS3 S34-05', 'QWS6 S34-84 S34-19', 'QWS8 S34-02 QWS13', 'QWS9 S34-02', 'QWS14 S34-17 QWS11', 'QWS14 S34-17 QWS12', 'QWS14 QWS15', 'QWS3 S34-12', 'QWS16 S34-16', 'QWS10 S34-21', 'QWS5 S34-03',
  'QGS1 QGS7 S35-01', 'QGS2 QGS9 S35-08', 'QGS3 S35-12', 'QGS4 QGS6 S35-21', 'QGS8 S35-02', 'QGS14 QGS15 S35-09', 'QGS16 S35-17', 'QGS12 S35-16', 'QGS17 QGS18 S35-19', 'QGS11 S35-15', 'QGS5 QGS7', 'QPS1 S36-01 S36-81', 'QPS5 S36-05', 'QPS2 S36-09', 'QPS3 S36-10', 'QPS7 QPS14 S36-10', 'QPS8 S36-11', 'QPS9 QPS10 S36-12', 'QPS12 S36-15', 'QPS13 QPS19 S36-19', 'QPS15 S36-16', 'QPS18 S36-13', 'QPS4 S36-08',
  'QRS1 QRS6 S75-02 S75-09', 'QRS2 S75-81', 'QRS3 S75-24 S75-26 S75-28', 'QRS4 S75-03 S75-08', 'QRS8 S75-20 S75-21', 'QRS10 S75-24 S75-26', 'QRS11 S75-05 S75-51', 'QRS14 S75-36', 'QRS16 S75-32', 'QRS17 S75-27', 'QRS7 QRS4', 'QRS12 QRS18', 'QRS8 S75-33', 'QPS17 QPS3', 'QPS17 QPS7 QPS14', 'QRS3 S75-14', 'QRS7 S75-04', 'QRS7 S75-08', 'QRS14 QRS3 QRS10',
  'QDS1 S37-81', 'QDS2 S37-04', 'QDS3 S37-05', 'QDS4 S37-03 S37-18', 'QDS5 S37-24', 'QDS7 S37-06', 'QDS8 QDS6', 'QDS11 S37-22', 'QDS12 S37-07 S37-09', 'QDS16 S37-13', 'QDS17 S37-28', 'QDS18 S37-12 S37-11', 'QDS15 QDS13 S37-16 S37-83 S37-23', 'QDS14 S37-25',
  'QMS1 S38-10 QMS5', 'QMS3 QMS7 S38-07 S38-04', 'QMS4 S38-02', 'QMS10 QMS13 S38-05 S38-06 S38-16', 'QMS11 QMS8 S38-12 S38-18 S38-24', 'QMS12 S38-21 S38-28', 'QMS15 S38-17', 'QMS14 S38-15', 'QMS18 S38-84 S38-03', 'QMS19 S38-08 S38-09', 'QMS17 QMS8', 'QMS9 QMS3', 'QDS9 QDS10', 'QDS10 QDS11 S37-22', 'QMS4 S38-07', 'QMS9 S38-07', 'QMS16 S38-07', 'QMS5 QMS6 QMS9', 'S38-10 QMS6', 'S38-10 QMS9', 'QMS18 S38-28',
  'QES1 S39-81', 'QES2 S39-05', 'QES3 S39-06', 'QES4 S39-04', 'QES5 S39-84 S39-12', 'QES6 QES1', 'QES7 S39-07', 'QES10 S39-08', 'QES11 S39-13', 'QES12 S39-12', 'QES13 S39-16', 'QES14 S39-13', 'QES15 S39-09', 'QES8 QES9', 'QES16 QES10', 'QES1 S39-18',
  'QLS1 S40-01 S40-03 S40-07', 'QLS2 QLS6', 'QLS3 S40-09', 'QLS7 S40-11', 'QLS8 S40-12', 'QLS9 S40-18', 'QLS5 QLS10', 'QLS12 S40-20 S40-26 S40-83', 'QLS13 S40-23', 'QLS14 S40-10 S40-24', 'QLS16 S40-25', 'QLS19 S40-16', 'QLS11 S40-82', 'QLS2 S40-82', 'QLS1 S40-29', 'QLS9 QLS10 QLS15', 'S40-18 QLS15', 'S40-18 QLS5', 'S40-18 QLS10', 'QES4 S39-14',
  'QCS1 S76-01 S76-06', 'QCS2 S76-85 S76-09', 'QCS3 S76-82 S76-12', 'QCS7 S76-21', 'QCS8 S76-13 QCS13', 'QCS11 S76-23', 'QCS5 QCS14', 'QCS2 QCS8 QCS13', 'QHS1 QHS2 S77-01 S77-03', 'QHS5 S77-10 QHS10', 'QHS8 S77-23', 'QHS11 S77-19', 'QHS12 S77-17', 'QHS16 S77-21', 'QHS17 QHS11',
  'QNS1 S41-14', 'QNS2 S41-01 S41-04', 'QNS3 S41-08', 'QNS5 S41-12', 'QNS7 S41-21 S41-05', 'QNS10 S41-25a S41-25b S41-25c', 'QNS6 S41-15 S41-31', 'QNS14 S41-85', 'QNS16 S41-13', 'QNS11 S41-24', 'QNS18 S41-23',
  'QKS1 QKS2 S42-10a S42-10b S42-10c', 'QKS3 S42-02 S42-06', 'QKS4 S42-01 QKS6', 'QKS7 S42-11', 'QKS9 S42-08 S42-84', 'QKS13 S42-19 S42-81', 'QKS15 S42-12 QKS18', 'QKS12 S42-22', 'QKS6 QKS11 QKS17',
  'QTS1 S43-01 S43-04', 'QTS2 S43-05 S43-07', 'QTS3 QTS4 S43-10a', 'QTS7 QTS16 S43-11a S43-11b S43-11c', 'QTS12 QTS11 S43-13', 'QTS14 QTS15', 'QTS8 QTS9', 'QTS10 S43-21',
  'QBS1 S44-02', 'QBS5 QBS10', 'QBS5 S44-03 QBS10', 'QBS2 S44-11a', 'QBS4 S44-18a', 'QBS6 QBS7', 'QBS3 QBS17', 'QBS8 QBS14',
  'QMS1 S45-01 S45-08', 'QMS3 S45-14 S45-15 S45-81 S45-19 QMS11 QMS12', 'QMS6 S45-29 S45-20', 'QMS11 S45-18 S45-19', 'QMS13 S45-07', 'QMS14 S45-24 S45-17', 'QMS2 S45-05 S45-04', 'QMS8 QMS9 S45-23', 'QFS1 S46-01 QFS9', 'QFS2 QFS11', 'QFS3 S46-25 S46-27 QFS12', 'QFS4 S46-24', 'QFS5 S46-13 S46-18', 'QFS7 S46-17 S46-33', 'QFS10 S46-06', 'QFS14 S46-29 S46-30', 'QFS15 S46-11', 'QFS6 QFS13 S46-09 S46-51 S46-84', 'QFS16 S46-08 S46-28', 'QWS1 S47-01 S47-25 S47-13 S47-26 QWS2', 'QWS4 S47-06 QWS13 QWS10', 'QWS7 S47-28 S47-08 QWS6', 'QWS11 S47-11', 'QWS2 S47-15 S47-20', 'QWS14 QWS15 S47-34', 'QES1 QES12 QES13 S78-01', 'QES3 S78-13', 'QES4 S78-02', 'QES5 S78-20a S78-20b S78-25', 'QES10 S78-22 S78-84', 'QES11 QES17', 'QES6 S78-15', 'S78-10 S78-82', 'QES12 S78-86',
  'QOS1 S48-02', 'QOS5 S48-04', 'QOS11 S48-08', 'QOS13 S48-10', 'QOS2 S48-16', 'QOS14 S48-19 S48-26 S48-84', 'QOS4 QOS16 S48-84 S48-83', 'QOS16 QOS10 S48-21 S48-26', 'QOS7 QOS8 S48-24', 'QOS12 S48-08', 'QIS1 QIS4 S49-02 S49-20', 'QIS2 QIS3 S49-07 S49-08 S49-82 S49-14 S49-16 S49-23', 'QIS6 QIS8 QIS15 S49-10 S49-22 S49-85', 'QIS5 QIS7 S49-24', 'QIS9 QIS10 S49-15', 'QIS11 QIS16 S49-04', 'QIS12 S49-11a S49-11b S49-11c', 'QIS14 QIS15 S49-13', 'QIS17 S49-28', 'QJS1 QJS11 S50-20', 'QJS2 QJS3 S50-04 S50-19', 'QJS4 S50-14', 'QJS5 QJS8 S50-11 S50-23', 'QJS6 QJS13 S50-05', 'QJS2 QJS13', 'QJS7 QJS12 S50-27 S50-12a S50-12b S50-12c', 'QJS9 S50-09', 'QJS10 S50-26 S50-10', 'QJS14 QJS11 S50-01', 'QJS15 S50-25 S50-06 S50-05', 'QUS1 S79-85', 'QUS2 QUS13 S79-85', 'QUS4 QUS10 QUS14 S79-03 S79-05 S79-08', 'QUS13 QUS14 S79-05 S79-83', 'QUS5 QUS17 S79-10 S79-14', 'QUS12 S79-84 S79-10', 'QUS6 S79-20a S79-20b S79-20c', 'QUS7 S79-21a S79-21b S79-21c S79-23', 'QUS8 S79-26', 'QUS9 S79-30a S79-30b S79-30c S79-31 S79-33', 'QUS11 QUS15 S79-13a S79-13b S79-13c', 'QUS13 S79-34a S79-34b S79-06a S79-06b', 'QUS3 QUS16'].map(g => g.split(' '));

const KIND = {}; /* question code: does it use the simulation? */
/* every question on one star that this simulation can ask. A place in the list always means the same question, so a saved round can be made again */
function poolFor(sim, star){ const P = [], lv = [], codes = [];
  for(const o of SIMS.filter(s => s.checkGen)){ const T = stdTemplates(o), code = i => (QLET[o.id] || '?') + 'S' + (i + 1);
    T.forEach((t, i) => { const mine = typeof t === 'function' && starOf(o.id, {code:code(i)}) === star; lv.push(+(T.lv || '')[i] || 2); codes.push(code(i));
      P.push(!mine ? null : () => { let q = t(); if(!q) return q; const g = Array.isArray(q) ? q : [q]; if(o !== sim && g.some(x => x.kind !== 'board')) return null;
        g.forEach(x => { x.from = code(i); x.spec = x.spec || specFor(o.id, x); if(EMPTY.test(String(x.fig)) && x.a.type !== 'dd'){ x.plain = true; x.fig = boardText; } }); return q; }); }); }
  /* never two that ask the same thing or give each other away, and one version of each quiz question. Of a few random choices, the fullest is used */
  const all = (window.STAR_BANK || {})[star] || [], from = P.length; all.forEach(it => { P.push(() => { const q = quizQ(it)(); q.from = it.id; return q; }); lv.push(it.level); });
  const list = P.map((t, i) => t && {i, id:i < from ? codes[i] : all[i - from].id, not:i < from ? [] : (all[i - from].not_with || []).map(family)}).filter(Boolean);
  const clash = (a, b) => family(a.id) === family(b.id) || a.not.includes(family(b.id)) || b.not.includes(family(a.id)) || APART.some(g => has(g, a.id) && has(g, b.id));
  /* each choice starts from a question that uses the simulation, so a test always has one where the simulation has any */
  const uses = list.filter(x => { if(!codes[x.i] || !sim.checkGen) return false; const c = x.id; if(!(c in KIND)){ try{ KIND[c] = [].concat(P[x.i]() || []).some(q => q.kind === 'sim'); }catch(e){ KIND[c] = false; } } return KIND[c]; });
  let used = []; for(let k = 0; k < 12; k++){ const u = uses.length ? [pick(uses)] : []; for(const x of shuffle([...list])) if(!u.some(y => clash(x, y))) u.push(x); if(u.length > used.length) used = u; }
  const ok = new Set(used.map(x => x.i)); P.forEach((t, i) => { if(!ok.has(i)) P[i] = null; });
  P.lv = lv.join(''); return P; }
const make0 = makeSet;
makeSet = function(T, n, minSim){ const s = app.sim, star = s && testOf(s.id); if(!star || MKLV) return make0(T, n, minSim);
  const set = make0(poolFor(s, star), 10, minSim); set.forEach(q => { if(q.from) q.code = q.from; }); return set; };

/* a star's test is the same for everyone, so Easier (Motion graphs has it) is for Learn only */
{ const has0 = lvlHas, top0 = lvTop; lvlHas = (s, m) => has0(s, m) && !(m === 'check' && testOf(s.id));
  lvTop = function(){ top0(); if(app.mode === 'check' && !lvlHas(app.sim, 'check')) $('#lvDd').classList.add('hidden'); }; }

/* ---- a round belongs to one star; an unfinished one waits while another star's test is open ---- */
const new0 = newCheckSet;
newCheckSet = function(){ const id = app.sim.id, star = testOf(id); if(!star) return new0(); const k = id + '~' + star;
  if(held.cur[id] !== star){ delete SAVED.check[id]; if(held.round[k]) SAVED.check[id] = held.round[k]; } delete held.round[k]; held.cur[id] = star;
  const again = !!SAVED.check[id]; if(!again) LASTSET[id] = new Set(held.last[star] || []);
  const c = new0(); c.star = star; if(!again) held.last[star] = [...LASTSET[id]]; keep(); return c; };
function setTest(id, star){ if(!(TEST[id] || []).includes(star)) return false; const old = testOf(id); held.star[id] = star; if(old === star){ keep(); return false; }
  if(CHK[id]) saveProg(); const r = PROG.check[id] || (held.cur[id] === old && SAVED.check[id]); if(r) held.round[id + '~' + old] = r;
  delete CHK[id]; delete PROG.check[id]; delete SAVED.check[id]; held.cur[id] = null; keep(); return true; }
function showTest(){ hidePop(); app.playing = false; newCheckSet(); renderCheck(); renderControls(); renderTools(); renderPlay(); app.sim.draw(); }

/* ---- leaving part way, the same choices as the website's quizzes (John, 24 Dec): pause and leave, submit now, or reset ---- */
const answered = c => Math.min(c.set.length, c.i + (c.solved ? 1 : 0)), card0 = renderCard;
renderCard = function(c, q){ card0(c, q); if(!c || !q || c.card !== 'end') return; const el = $('#cpop'), n = c.set.length, k = answered(c), left = n - k;
  const row = (act, name, note, red) => `<button class="stw${red ? ' red' : ''}" data-stop="${act}"><b>${name}</b><span>${note}</span></button>`;
  el.innerHTML = `<div class="cc end stop" role="alertdialog" aria-labelledby="ccT"><div class="ct" id="ccT">Stop here?</div>
    ${row('pause', 'Pause and leave', k === n ? 'Carry on from here' : 'Carry on from question ' + (k + 1))}
    ${k ? row('submit', 'Submit now', `Score ${c.score} / ${n}${left ? `, ${left} not answered` : ''}`) : ''}
    ${c.sure ? row('reset', `Reset and lose ${k} answer${k === 1 ? '' : 's'}`, 'Nothing is saved', true) : row(k ? 'sure' : 'reset', 'Reset', 'Start again with new questions')}
    <div class="cbtns"><button class="btn" data-cc="keep">Cancel</button></div></div>`; delete el.dataset.h; };
$('#cpop').addEventListener('click', e => { const b = e.target.closest('[data-stop]'), c = CHK[app.sim.id]; if(!b || !c) return; e.stopImmediatePropagation(); audio(); const a = b.dataset.stop;
  if(a === 'sure'){ c.sure = true; renderCard(c, curQ()); $('[data-stop=reset]').focus(); return; }
  c.card = null; c.sure = false; if(a === 'submit') return endRound(c);
  if(a === 'pause'){ if(c.solved && c.i + 1 < c.set.length) checkAct('next', b); saveProg(); const k = $('#backStar'); location.href = (k.classList.contains('hidden') ? $('#homeLink') : k).href; return; }
  const id = app.sim.id; for(const o of [CHK, PROG.check, SAVED.check]) delete o[id]; saveProg(); showTest(); }, true); /* the last round's questions go to the back of the queue, so different ones come next */
$('#checkbar').addEventListener('click', e => { const c = CHK[app.sim && app.sim.id]; if(c && e.target.closest('[data-cact=end]')) c.sure = false; }, true);

/* ---- one row for the star, out of 10. In a test submitted early, a question with no answer scores nothing ---- */
toStars = function(c){ if(!window.COSMOS_LAB || !c.star || (app.dbl && PHYS.includes(c.star))) return;
  /* which spec point each question was on: only when that is known for all ten, so a point is never called missed by mistake */
  const pts = ((window.LK_STARS_ALL || []).find(s => s.id === c.star) || {}).pts || [], of = q => pts.length === 1 ? pts[0] : (specFor(app.sim.id, q) || '').replace(/^(?=\d)/, 'P'), known = !c.ended && c.set.every(of);
  COSMOS_LAB.save(TOPIC[c.star], c.set.map((q, i) => ({star:c.star, ok:!!(c.res && c.res[i]), pt:known ? of(q) : null, id:!q.code ? null : /^S\d+-/.test(q.code) ? q.code : `${LAB.id}-${q.code}`}))); };

/* ---- the menu: over the board on a laptop, above the question on a phone ---- */
const menu = document.createElement('select'); menu.className = 'sel testsel hidden'; menu.id = 'testSel'; menu.setAttribute('aria-label', 'Test');
menu.addEventListener('change', () => { audio(); if(!setTest(app.sim.id, menu.value)) return; showTest();
  const h = new URLSearchParams(location.hash.slice(1)); if(h.get('from')){ h.set('sim', app.sim.id); h.set('mode', 'check'); h.set('from', menu.value); history.replaceState(null, '', '#' + h); } });
/* Double Award hides the Physics only simulations, so one that is open closes */
$('#dblBtn').addEventListener('click', () => { if(app.dbl && app.sim && app.sim.phys) selectSim(visibleSims()[0]); });
function placeMenu(){ const L = (app.sim && app.mode === 'check' && TEST[app.sim.id] || []).filter(s => !(app.dbl && PHYS.includes(s))); menu.classList.toggle('hidden', L.length < 2); if(L.length < 2) return;
  const key = L.join(), star = testOf(app.sim.id); if(menu.dataset.k !== key){ menu.dataset.k = key; menu.innerHTML = L.map(s => `<option value="${s}">${starName(s)}</option>`).join(''); } menu.value = star;
  const box = small.matches ? $('#checkbar') : $('.stage-bar .sb-l'); if(menu.parentNode !== box || box.firstChild !== menu) box.prepend(menu); }
/* the end of a test: it names the star it was on, and the main button goes back to that star's page, which shows its new stage and next review */
function endScreen(c){ const n = starName(c.star), band = $('#checkbar .cb-band'), acts = $('#checkbar .cb-endacts'), k = $('#backStar'); if(!band || !acts) return;
  band.innerHTML = `<span>${c.score < 5 ? `<b>${n}</b> needs some more work.` : c.score < 9 ? `You understand most of <b>${n}</b>.` : `You know <b>${n}</b> very well.`}</span>`;
  if(!k || k.classList.contains('hidden') || !/[#\/]S\d+$/.test(k.getAttribute('href'))) return;
  const a = document.createElement('a'), learn = acts.querySelector('[data-cact=relearn]'); a.href = k.href; a.textContent = 'Back to ' + k.textContent.trim(); a.className = learn ? 'btn' : 'btn primary'; a.style.cssText = 'flex:1 1 100%;text-decoration:none'; acts.classList.add('back1');
  if(learn) learn.after(a); else { acts.querySelectorAll('.primary').forEach(b => b.classList.remove('primary')); acts.prepend(a); } }
const check0 = renderCheck, tools0 = renderTools; renderCheck = function(){ const q = curQ(), c = CHK[app.sim && app.sim.id]; document.body.classList.toggle('qplain', !!(q && q.plain)); document.body.classList.toggle('qcard', !!(c && c.card)); /* before the panel is fitted */
  check0(); putBoardQ(q); describe(q); placeMenu(); if(c && c.star && !q) endScreen(c); const end = $('#checkbar [data-cact=end]'); if(end) end.textContent = 'Stop'; const box = $('#cbIn'); if(!box || !q || q.a.v == null) return;
  if(Math.abs(q.a.v) >= 1e5) box.style.width = '8.6em'; if(q.a.v < 0 || Math.abs(q.a.v) >= 1e5) box.inputMode = 'text'; /* a phone's number pad has no minus sign or × */
  const u = box.parentNode.querySelector('.unit'), lab = box.parentNode.querySelector('label'); lab.style.flexBasis = ''; if(u && u.offsetTop > box.offsetTop + box.offsetHeight - 4) lab.style.flexBasis = '100%'; }; renderTools = function(){ tools0(); placeMenu(); };
small.addEventListener('change', () => { placeMenu(); putBoardQ(curQ()); }); new ResizeObserver(() => putBoardQ(app.mode === 'check' ? curQ() : null)).observe(document.getElementById('wrap'));

/* a link from a star's page opens that star's test: #sim=motion&mode=check&from=S3 */
function fromLink(){ const h = new URLSearchParams(location.hash.slice(1)), id = h.get('sim'); if(id && setTest(id, h.get('from')) && app.sim && app.sim.id === id && app.mode === 'check') showTest(); }
fromLink(); addEventListener('hashchange', fromLink);
const css = document.createElement('style'); css.textContent = '#boardQ{position:absolute;inset:48px 40px 64px;display:grid;place-content:center;color:#eef6f8;font-weight:700;line-height:1.4;z-index:1}#boardQ[hidden]{display:none}#boardQ>div{max-width:760px;overflow-wrap:break-word}.panel .checkbar .cb-endacts.back1{flex-flow:row wrap}.panel .checkbar .cb-endacts.back1 button:not([data-cact=relearn]){flex:1 1 40%;width:auto;padding-left:6px;padding-right:6px}select.sel.testsel{width:auto;max-width:100%;min-height:44px;font-size:1rem;padding:0 36px 0 12px}#checkbar .cb-top{column-gap:10px}.cc.stop{align-items:stretch;gap:10px}.cc.stop .ct{text-align:left;margin-bottom:4px}.stw{display:block;width:100%;text-align:left;padding:12px 18px;border-radius:12px;border:2px solid var(--line2);background:var(--panel2,#1b333d);color:#d3e0e5;font:inherit;font-size:1.05rem;line-height:1.4;cursor:pointer}.stw b{display:block;font-size:1.2rem;color:#fff}.stw:hover{border-color:var(--sky)}.stw.red{border-color:#ff8a7a;background:#4a1c1c}.stw.red b{color:#ffb3a8}.cc.stop .cbtns .btn{flex:none;min-width:130px}@media(max-width:480px){.cpop .ework{font-size:.92em;column-gap:5px}.cpop .ework>span{white-space:nowrap}}#checkbar>.testsel{width:100%;margin-bottom:8px}.testsel.hidden{display:none}@media(min-width:761px){.qplain #checkbar .cb-q{display:none}}@media(max-width:760px){.qplain:not(.qcard) .stage{display:none}}'; document.head.append(css);
}
