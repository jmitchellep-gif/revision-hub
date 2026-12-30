/* Cosmos core skills: the page shell, Learn (five steps) and Test for one rung.
   Rung content comes from skills/rung-<id>.js (window.COSMOS_RUNG). Progress is kept in this browser:
     lk-skills          {"8.3": {pass: "2026-12-22", via: "learn"|"test", tests: [{d, got, of}]}}   (read by Home for core brightness)
     lk-skills-results  [{star: "S2.6", kind: "Skill test"|"Skill learn", part: "8.3", got, of, pass, auto: true, date}]  pass uses this page's marks: Learn 4/5, Test 7/8
   Inside the school hub, live.js queues every new lk-skills-results row for the Sheet (see docs/hub.md). */
(function () {
  'use strict';
  const G = window.COSMOS_GRAPH, num = G.num, esc = G.esc, RUNGS = window.COSMOS_RUNG || {}, CHECKS = window.COSMOS_CHECK || {};
  const WHO = (location.search.match(/[?&]who=(\w+)/) || [])[1];
  const openKey = id => WHO ? id + '@' + WHO : id;   // a check left open is kept for each student, so one never overwrites another's   // the student site's made-up student, so their rows are told apart
  const PASS_DOIT = 4, PASS_TEST = 7;

  /* ---- the ladder: S2 Data and graphs, topic 8 (the levels agreed in the plan's Mk structure) ---- */
  const LADDER = [
    { id: '8.1', name: 'Variables in a table', mk: 'I' }, { id: '8.2', name: 'Label the axes', mk: 'I' },
    { id: '8.3', name: 'Read the scale', mk: 'I' }, { id: '8.4', name: 'Plot points', mk: 'I' },
    { id: '8.5', name: 'Straight line of best fit', mk: 'I' }, { id: '8.6', name: 'Smooth curve of best fit', mk: 'II' },
    { id: '8.7', name: 'Finish an exam graph', mk: 'II' }, { id: '8.8', name: 'Choose a scale', mk: 'II' },
    { id: '8.9', name: 'Awkward scales', mk: 'III' }];
  const OTHER = [['S2', 'Reading data'], ['S2', 'Describing and explaining graphs'], ['S2', 'Gradient and area'],
    ['S1', 'Calculations'], ['S3', 'Practical skills'], ['S4', 'Exam technique']];

  /* ---- storage ---- */
  function load(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function fmtDay(iso) { const d = new Date(iso + 'T12:00:00'); return DAYS[d.getDay()] + ' ' + d.getDate() + ' ' + MON[d.getMonth()]; }
  function tomorrow() { const d = new Date(); d.setDate(d.getDate() + 1); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function prog(id) { return load('lk-skills', {})[id] || {}; }
  function setProg(id, f) { const all = load('lk-skills', {}); all[id] = f(all[id] || {}); save('lk-skills', all); }
  function record(rung, kind, got, of) {
    const list = load('lk-skills-results', []), pass = got >= (kind === 'Skill test' ? PASS_TEST : PASS_DOIT);
    list.push({ star: rung.point, kind, part: rung.id, got, of, pass, auto: true, date: today(), t: Date.now(), who: WHO });
    save('lk-skills-results', list);
  }
  /** a student who came from the student dashboard goes back to its Map, at this skill's group */
  function backHome() {
    if (!DEMO) return;
    const a = document.getElementById('homeLink'); if (a) a.href = '../../student/dashboard.html?as=' + encodeURIComponent(WHO);
  }
  /* ---- core skill stars (John, 24 Dec): the same rules as a physics star, worked out by star-rules.js from these rows ---- */
  const SKS = window.LK_SKILL_STARS || [], CS = window.CosmosStars, KSTARS = CHECKS.STARS || {};
  // ?who= names one of the made-up students (student/demo.js); the story switch is the student view's own (lk-game)
  const DEMO = WHO && window.StudentDemo && Object.prototype.hasOwnProperty.call(window.StudentDemo.WHO, WHO) && window.StudentDemo.WHO[WHO];
  // a made-up student's earlier checks come from the same record the dashboard reads (StudentDemo.build(id).core), then this browser's own rows for them
  const BASE = DEMO ? window.StudentDemo.build(WHO, window.LK_STARS || [], Date.now()) : null;
  const DIAG_KIND = CS ? CS.DIAGNOSTIC : 'Diagnostic test';
  function starRows(id) { return (BASE && BASE.core || []).concat(load('lk-skills-results', [])).filter(x => x.star === id && (x.kind === 'Star check' || x.kind === DIAG_KIND) && x.of && (x.who || null) === (WHO || null)).sort((a, b) => a.t - b.t); }
  const STORY = (() => { try { return localStorage.getItem('lk-game') !== 'off'; } catch (e) { return true; } })();
  const stageWord = st => CS ? CS.word(st, STORY) : '';
  const CHECK = STORY ? 'Star check' : 'Quiz';   // story off: the student site's word (its Map and Home say Quiz)
  const DIAG_EACH = CS && CS.RULES.diagnostic ? CS.RULES.diagnostic.each : 3;
  /** the stars it can still raise: not main-sequence, or fading (as a topic's diagnostic) */
  const diagRows = () => (BASE && BASE.core || []).concat(load('lk-skills-results', [])).filter(x => x.kind === DIAG_KIND && KSTARS[x.star] && (x.who || null) === (WHO || null));
  // each star is tested once: a star already in a sitting is not asked again, so one built later, or left when a test was stopped early, is still offered
  const diagStars = () => { const done = {}; diagRows().forEach(x => { done[x.star] = 1; }); return SKS.filter(k => KSTARS[k.id] && !done[k.id]).filter(k => { const st = starNow(k.id); return st.stage < 3 || st.fading; }).map(k => k.id); };
  const diagTaken = () => !diagStars().length && diagRows().length > 0;
  const IDK = 'I don\'t know';
  /** the stars whose three questions are all among these */
  const diagFinished = items => (S.counts || []).filter(kid => items.filter(it => it.k === kid).length >= DIAG_EACH);   // as in the topic diagnostic: it scores wrong, so a guess never has to be made
  // its questions: one easy, one medium and one hard on each star, so the marks spread out and a less confident student still scores (John, 26 Dec).
  // An easy one comes first; after that they are mixed, with never three hard ones running and never one star twice running.
  const DIAG = { id: 'diag', name: 'Diagnostic test', diag: true, skill: 'All core skills',
    items(r, stars) { return CHECKS.diagOrder(r, [].concat(...stars.map(kid => CHECKS.mixed(r, KSTARS[kid].points, [1, 1, 1], Object.assign({}, KSTARS[kid].o, { cover: false, hardFirst: true })).map(it => Object.assign(it, { k: kid }))))); } };
  function shuffle(r, a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function target() { if (DEMO) { const own = load('cs-' + WHO, {}); return +own.target || DEMO.target || 6; } const st = window.LK_STUDENT && window.LK_STUDENT.student; return (st && +st.target) || 6; }
  function starNow(id) { return CS ? CS.star(starRows(id), target(), Date.now()) : { stage: 0 }; }
  const rowId = (k, t) => k + '-' + t.toString(36) + Math.floor(Math.random() * 1296).toString(36);
  /** a Star check (10 questions) or quick check (5): asked = [question id#seed, 1 or 0, the answer given: a typed number, or a choice's place in its template's list, 0 = right] */
  function recordStar(k, items, ans, n) {   // n: the check's length, when it was submitted part-way with only the answered questions
    if (k.diag) return recordDiag(items, ans);
   
    const list = load('lk-skills-results', []), t = Date.now(), asked = items.map((it, j) => { const o = it.type === 'choice' && it.opts.find(x => x.k === ans[j]); return [it.id + (it.seed != null ? '#' + it.seed : ''), right(it, ans[j]) ? 1 : 0, o ? String(o.n != null ? o.n : 'ABCD'.indexOf(o.k)) : ans[j] == null ? '' : String(ans[j])]; });   // a choice is saved as its place in the template's own list (0 = right), since the letters are shuffled; #seed makes the same version again
    list.push({ id: rowId(k.id, t), star: k.id, kind: 'Star check', part: k.id, got: asked.filter(a => a[1]).length, of: n || items.length, auto: true, date: CS ? myDay(CS.dayOf(t)) : today(), t, who: WHO, asked });
    save('lk-skills-results', list);
  }
  /** The core skills diagnostic test (John, 26 Dec): one row for each star it asked about, out of all its questions on that star, so a question left unanswered scores nothing.
      3 out of 3 makes the star main-sequence; anything less changes nothing (star-rules.js, as for a topic's diagnostic). */
  function recordDiag(items, ans) {
    const list = load('lk-skills-results', []), t = Date.now(), date = CS ? myDay(CS.dayOf(t)) : today();
    (S.counts || []).forEach(kid => {
      const mine = items.map((it, j) => [it, j]).filter(([it]) => it.k === kid);
      if (mine.length < DIAG_EACH) return;   // stopped before all of this star's questions: it saves nothing, and the star is offered next time
      const asked = mine.map(([it, j]) => { const o = it.type === 'choice' && it.opts.find(x => x.k === ans[j]); return [it.id + (it.seed != null ? '#' + it.seed : ''), right(it, ans[j]) ? 1 : 0, o ? String(o.n != null ? o.n : 'ABCD'.indexOf(o.k)) : ans[j] == null ? '' : String(ans[j])]; });
      list.push({ id: rowId(kid, t), star: kid, kind: DIAG_KIND, part: 'diagnostic', got: asked.filter(a => a[1]).length, of: DIAG_EACH, auto: true, date, t, who: WHO, asked });
    });
    save('lk-skills-results', list);
  }
  /** a finished Learn set: it never changes the star's stage */
  function recordLearned(k) { const l = load('lk-learned', []), t = Date.now(); l.push({ id: rowId(k.id + '-learn', t), star: k.id, t }); save('lk-learned', l); }

  /* ---- fresh numbers each time ---- */
  function newSeed() { return (Date.now() ^ Math.floor(Math.random() * 1e9)) >>> 0; }
  function rng(seed) { let s = (seed == null ? newSeed() : seed) >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  /* ---- marking ---- */
  /* An answer is a number, with or without its unit after it. The unit is printed beside the box, so a bare number is
     fine; a unit typed in must be the right one, or the answer does not score. */
  // the unit, its name and common ways of typing it; case does not matter
  const UNIT_SAME = { ': 1': [':1', 'to1'], 'Ω': ['Ω', 'ohm', 'ohms'], '°C': ['°C', 'ºC', '°', 'º', 'oC', 'degC', 'deg', 'C', 'degrees', 'degreesC', 'degreesCelsius', 'celsius', 'centigrade'],
    'm/s': ['m/s', 'ms-1', 'ms^-1', 'metrespersecond', 'meterspersecond'], N: ['N', 'newton', 'newtons'], g: ['g', 'gram', 'grams', 'gramme', 'grammes', 'gm'],
    m: ['m', 'metre', 'metres', 'meter', 'meters'], J: ['J', 'joule', 'joules'], cm: ['cm', 'centimetre', 'centimetres', 'centimeter', 'centimeters'],
    kPa: ['kPa', 'kilopascal', 'kilopascals'], Hz: ['Hz', 'hertz'], A: ['A', 'amp', 'amps', 'ampere', 'amperes'], V: ['V', 'volt', 'volts'],
    s: ['s', 'sec', 'secs', 'second', 'seconds'], ms: ['ms', 'millisecond', 'milliseconds'], kg: ['kg', 'kilogram', 'kilograms'],
    '°': ['°', 'º', 'deg', 'degree', 'degrees'], years: ['years', 'year', 'yrs', 'yr'], 'J/kg °C': ['J/kg°C', 'J/kg/°C', 'J/(kg°C)', 'J/kgC'], '%': ['%', 'percent', 'per cent', 'percentage'] };
  function readAns(s, unit) {
    s = String(s || '').replace(/[\u00a0\u202f]/g, ' ').trim().replace(/−/g, '-');
    s = s.replace(/^(-?\d{1,3})((?:[ ,]\d{3})+)(?!\d)/, (all, a, b) => a + b.replace(/[ ,]/g, ''));   // 4,400 and 4 400 are thousands
    const m = /^(-?(?:\d+\.?\d*|\.\d+))\s*(.*)$/.exec(s); if (!m || /^[\d.,\/×x*^-]/.test(m[2])) return null;   // 0,05 or 1/2 is not a number here
    const typed = m[2].replace(/[.,;:!?]+$/, '').trim(), bare = typed.replace(/\s+/g, ''), low = x => x.toLowerCase(), same = (UNIT_SAME[unit] || [unit]).map(low);
    // a prefix's case is its meaning (mW and MW), so where the unit has one, the letter must match
    const pre = /^[mM](?:A|W|J|Hz|V|Ω|g|m|s)$/.test(unit) && /^[mM]/.test(bare) && bare.length <= 3 && bare[0] !== unit[0];
    return { v: Number(m[1]), n: m[1], typed, unitOk: !bare || !pre && (same.indexOf(low(bare)) >= 0 || (EQUIV[unit] || [unit]).map(low).indexOf(low(unitAs(typed))) >= 0) };
  }
  /* A unit as students type it, in the printed form: m/s2, m/s^2 and ms-2 are m/s², kilojoules is kJ, uA is µA.
     Returns '' when it can't be read. */
  const U_NAME = { amp: 'A', amps: 'A', ampere: 'A', amperes: 'A', volt: 'V', volts: 'V', watt: 'W', watts: 'W', joule: 'J', joules: 'J', newton: 'N', newtons: 'N',
    hertz: 'Hz', ohm: 'Ω', ohms: 'Ω', coulomb: 'C', coulombs: 'C', pascal: 'Pa', pascals: 'Pa', metre: 'm', metres: 'm', meter: 'm', meters: 'm',
    gram: 'g', grams: 'g', gramme: 'g', grammes: 'g', second: 's', seconds: 's', kilogram: 'kg', kilograms: 'kg' };
  const U_PRE = { giga: 'G', mega: 'M', kilo: 'k', centi: 'c', milli: 'm', micro: 'µ', nano: 'n' };
  const EQUIV = { 'N/kg': ['N/kg', 'm/s²'], 'm/s²': ['m/s²', 'N/kg'], Pa: ['Pa', 'N/m²'] };
  function unitAs(t) {
    let u = String(t).trim().replace(/\s+/g, '').replace(/μ/g, 'µ');
    const w = /^(giga|mega|kilo|centi|milli|micro|nano)?([a-z]+)$/i.exec(u);
    if (w && U_NAME[w[2].toLowerCase()]) return (w[1] ? U_PRE[w[1].toLowerCase()] : '') + U_NAME[w[2].toLowerCase()];
    if (/^(metres?|meters?)persecond(squared|persecond)$/i.test(u)) return 'm/s²';
    if (/^(metres?|meters?)persecond$/i.test(u)) return 'm/s';
    if (/^kilohms?$/i.test(u)) return 'kΩ';
    if (/^megohms?$/i.test(u)) return 'MΩ';
    if (/^(k|M|G|m|µ|u|n|c)?ohms?$/i.test(u)) return (u[0].toLowerCase() === 'o' ? '' : u[0] === 'u' ? 'µ' : u[0]) + 'Ω';
    u = u.replace(/^u(?=[AmgsV])/, 'µ').replace(/^ms\^?-2$/i, 'm/s²').replace(/^ms\^?-1$/i, 'm/s').replace(/^Nkg\^?-1$/i, 'N/kg').replace(/^kgm\^?-3$/i, 'kg/m³').replace(/^m\/s\/s$/, 'm/s²').replace(/^Nm\^?-2$/, 'N/m²')
      .replace(/\^?2$/, '²').replace(/\^?3$/, '³');
    return u;
  }
  function right(it, a) {
    if (it.type === 'place') { const R = RUNGS['8.4'], p = R.parse(a); return !!p && R.near(p, it.key); }
    if (it.type === 'num') { const r = readAns(a, it.unit);
      if (it.exact) return !!r && r.unitOk && (r.n[0] === '.' ? '0' : '') + r.n === it.exact.replace(/\s/g, '');   // a rounding is marked as written: 1.40, not 1.4
      return !!r && r.unitOk && Math.abs(r.v - it.answer) <= 1e-9 * Math.max(1, Math.abs(it.answer)); }   // every key is an exact count of squares
    return String(a) === String(it.answer);
  }
  /** the student's answer as shown back to them, with the unit once */
  const withUnit = (v, u) => v + (/^[%°]$/.test(u) ? u : u ? ' ' + u : '');   // 80%, 48.8°, 12 V
  function shown(it, a) { if (it.type === 'place') return it.shown(a); const r = readAns(a, it.unit); return !r ? String(a) : withUnit(it.exact ? r.n : it.id && CHECKS.fmt ? CHECKS.fmt(r.v) : num(r.v), r.typed && !r.unitOk ? r.typed : it.unit); }   // an accepted unit in its printed form (kg/m^3 shows as kg/m³)
  /** the right answer with its unit; a Skill check writes big numbers in groups of three */
  function ans(it) { return withUnit(it.exact || (it.id && CHECKS.fmt ? CHECKS.fmt(it.answer) : num(it.answer)), it.unit); }
  function wrongUnit(it, a) { const r = readAns(a, it.unit); return !!r && !r.unitOk; }

  /* ---- icons (stroke only, coloured by CSS) ---- */
  const MOD = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent) ? 'Cmd' : 'Ctrl';
  const I = {
    undo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 7L4.5 11.5 9 16M5 11.5h9a5 5 0 010 10h-2" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    redo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 7l4.5 4.5L15 16M19 11.5h-9a5 5 0 000 10h2" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
    more: '<svg class="more" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 10l4 4 4-4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    ok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    no: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',   // a plain cross (John, 24 Dec: no warning sign on a wrong answer)
    lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="9.5" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8.5 10.5V8a3.5 3.5 0 017 0v2.5" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
    back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 6L8.5 12l6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };


  /* ---- the "Under construction" card (same as the topic pages: no ×, closes on Done, Esc or a click outside) ---- */
  function uc(name) {
    let m = document.getElementById('ucCard');
    if (!m) {
      m = document.createElement('div'); m.id = 'ucCard'; m.className = 'modal';
      m.innerHTML = '<div class="mbox" role="dialog" aria-modal="true" aria-labelledby="ucT"><div class="mbody"><span class="uc-k">Under construction</span><h2 id="ucT"></h2></div><div class="mfoot"><span></span><button class="btn done" data-uc-done>Done</button></div></div>';
      document.body.appendChild(m);
      m.addEventListener('click', e => { if (e.target === m || e.target.closest('[data-uc-done]')) m.classList.remove('open'); });
      document.addEventListener('keydown', e => { if (e.key === 'Escape') m.classList.remove('open'); });
    }
    m.querySelector('#ucT').textContent = name; m.classList.add('open'); m.querySelector('[data-uc-done]').focus();
  }

  /* ---- nav ---- */
  function nav(cur) {
    const n = document.getElementById('nav');
    const noCodes = S.mode === 'star', dg = noCodes && (cur === 'diag' || !diagTaken() && diagStars().length) ? '<a class="item' + (cur === 'diag' ? ' on' : '') + '" href="#diagnostic"><span class="nm">' + DIAG.name + '</span></a>' : '';   // the star pages are the students' own: like the dashboard, they show no K and S codes
    const kItem = k => { const built = !!KSTARS[k.id], st = built ? starNow(k.id) : null;
      return '<a class="item' + (k.id === cur ? ' on' : '') + '" href="#star/' + k.id + '"' + (built ? '' : ' data-uc="' + esc(k.n) + '"') + '>' + (noCodes ? '' : '<span class="id">' + k.id + '</span>') + '<span class="nm">' + esc(k.n) + '</span>' +
        (st && st.stage ? '<span class="mk">' + esc(stageWord(st).replace(' star', '')) + '</span>' : '') + '</a>'; };
    const k2 = SKS.filter(k => k.skill === 2 && KSTARS[k.id]);
    const s2 = '<h2>S2 Data and graphs</h2>' + k2.map(kItem).join('') + '<div class="sub">8 Drawing graphs, step by step</div>' + LADDER.map(r => {
      const built = !!RUNGS[r.id], p = prog(r.id);
      return '<a class="item' + (r.id === cur ? ' on' : '') + '" href="#' + r.id + '"' + (built ? '' : ' data-uc="' + esc(r.id + ' ' + r.name) + '"') + '>' +
        '<span class="id">' + r.id + '</span><span class="nm">' + esc(r.name) + '</span>' +
        (p.pass ? '<span class="pz ok" title="Passed ' + esc(fmtDay(p.pass)) + '">' + I.ok + '</span>' : '') + '</a>';   // no Mk levels: the 15 core skill stars replaced them (John, 24 Dec)
    }).join(''), s1 = SKS.length ? '<h2>S1 Calculations</h2>' + SKS.filter(k => k.skill === 1).map(kItem).join('') : '';
    // S3 Practical skills and S4 Exam technique: their built stars, in number order
    const grp = (sk, title) => { const ks = SKS.filter(k => k.skill === sk && KSTARS[k.id]); return ks.length ? '<h2>' + title + '</h2>' + ks.map(kItem).join('') : ''; };
    const groups = { 1: s1, 2: s2, 3: grp(3, 'S3 Practical skills'), 4: grp(4, 'S4 Exam technique') };
    const curSk = /^K/.test(cur) ? (SKS.find(k => k.id === cur) || {}).skill || 2 : 2;
    // the group the student is in comes first, so on a phone its strip starts with it
    const order = [curSk].concat([1, 2, 3, 4].filter(g => g !== curSk));
    n.innerHTML = dg + order.map((g, i) => (i ? groups[g].replace('<h2>', '<h2 class="other">') : groups[g]).replace(noCodes ? /(<h2[^>]*>)S\d /g : /^$/, '$1')).join('') + (groups[3] && groups[4] ? '' : '<h2 class="other">Other skills</h2>' +
      OTHER.filter(o => o[0] === 'S3' && !groups[3] || o[0] === 'S4' && !groups[4]).map(o =>
      '<a class="item" href="#" data-uc="' + esc(o[1]) + '"><span class="id">' + o[0] + '</span><span class="nm">' + esc(o[1]) + '</span></a>').join(''));
  }

  /** on a phone the nav is a strip that scrolls sideways: bring the current item into it */
  function navShow() { const n = document.getElementById('nav'), on = n && n.querySelector('a.item.on'); if (on && n.scrollWidth > n.clientWidth + 2) { const a = on.getBoundingClientRect(), b = n.getBoundingClientRect(); n.scrollLeft += a.left - b.left - 16; } }

  /* ---- page state ---- */
  const STEPS = ['Rule', 'How to', 'Recognise', 'Spot the error', 'Do it'];
  let S = null;   // {rung, mode, step, items, i, ans, done, r}

  function head(rung) {
    const p = prog(rung.id);
    // one line, so the question below has the height it needs on a laptop (P15); the skill point's words are its hover name
    return '<div class="headrow"><div class="grow"><h1 class="title"><span class="rid">' + rung.id + '</span>' + esc(rung.name) +
      '<span class="mkp" title="' + esc(rung.point) + ' Read scales and plot points accurately">' + esc(rung.point) + '</span></h1></div>' +
      (p.pass ? '<span class="chip passed">' + I.ok + 'Passed ' + esc(fmtDay(p.pass)) + '</span>' : '') +
      '<div class="seg" role="tablist"><a role="tab" href="#' + rung.id + '" class="' + (S.mode === 'learn' ? 'on' : '') + '">Learn</a>' +
      '<a role="tab" href="#' + rung.id + '/test" class="' + (S.mode === 'test' ? 'on' : '') + '">Test</a></div></div>';
  }

  function render() {
    const m = document.getElementById('main'), rung = S.rung;
    const cr = document.getElementById('homeCrumb');
    if (cr) {   // the whole crumb, built here for both kinds of page; from the dashboard, Home is its Home and Core skills its Map at this skill's group
      while (cr.nextSibling) cr.nextSibling.remove();
      const k = S.mode === 'star' ? SKS.find(x => x.id === S.star.id) : null, dash = DEMO ? '../../student/dashboard.html?as=' + encodeURIComponent(WHO) : '';
      if (dash) cr.href = dash;
      const last = S.mode === 'star' ? S.star.diag ? S.star.name : (S.star || {}).skill || 'Calculations' : 'Drawing graphs';
      cr.insertAdjacentHTML('afterend', ' › ' + (dash ? '<a href="' + dash + (S.star && S.star.diag ? '#map' : '#map/s' + (k ? k.skill : 2)) + '">Core skills</a>' : 'Core skills') + ' › ' + esc(last));
    }
    m.innerHTML = S.mode === 'star' ? starHead(S.star) + (S.sub === 'learn' ? starLearn(S.star) : starCheck(S.star)) : head(rung) + (S.mode === 'learn' ? learn(rung) : test(rung));
    fitFigs(); capFigs(); fitWork();
    const f = m.querySelector('input.tx'); if (f && !f.disabled) f.focus();
    else { const nx = m.querySelector('[data-act=nextq]'); if (nx) nx.focus({ preventScroll: true }); }   // Enter again goes to the next question
    backHome();
  }
  /* Worked lines never break (equations stay on one line), so a working too wide for the feedback column is set a little smaller, down to 16px. */
  function fitWork() {
    document.querySelectorAll('#main .fbw .work').forEach(w => {
      w.style.fontSize = '';
      for (let px = parseFloat(getComputedStyle(w).fontSize); px > 16 && [...w.querySelectorAll('.wr')].some(e => e.getBoundingClientRect().right > w.closest('.fbw').getBoundingClientRect().right + 1); px--) w.style.fontSize = (px - 1) + 'px';
    });
  }
  /* A figure shrunk to fit a narrow screen keeps its text readable: --gs is how much it was shrunk, and the CSS sizes its text to make up for it. */
  function fitFigs() {
    document.querySelectorAll('#main svg.gfig').forEach(svg => {
      const w = svg.getBoundingClientRect().width; if (!w) return;
      svg.style.setProperty('--gs', Math.min(1, w / svg.viewBox.baseVal.width).toFixed(3));
      // the big square's bracket sits just above P's letter and its words just above the bracket, so neither touches the arrow
      const k0 = w / svg.viewBox.baseVal.width, kk = Math.min(1, k0), ab = svg.querySelector('.g-above');
      if (ab) {
        const let_ = svg.querySelector('.g-let'), top0 = svg.getBoundingClientRect().top, vb0 = svg.viewBox.baseVal;
        const lt = let_ ? vb0.y + (let_.getBoundingClientRect().top - top0) / k0 : +ab.dataset.top;
        ab.setAttribute('transform', 'translate(0 ' + (Math.min(lt, +ab.dataset.top) - (let_ ? 6 : 10) / kk - 9).toFixed(1) + ')');
        const gb = [...svg.querySelectorAll('line.g-b')].map(l => l.getBoundingClientRect()), gl = Math.min(...gb.map(b => b.left)), gr = Math.max(...gb.map(b => b.right));
        ab.querySelectorAll('.g-lab').forEach(t => { t.setAttribute('y', (-10 / kk).toFixed(1)); t.setAttribute('x', t.dataset.x || (t.dataset.x = t.getAttribute('x')));
          const d = t.style.display; t.style.display = 'inline';   // measure even the stages not on show
          const b = t.getBoundingClientRect(), dx = b.left < gl ? gl - b.left : b.right > gr ? gr - b.right : 0;
          if (dx) t.setAttribute('x', (+t.dataset.x + dx / k0).toFixed(1)); t.style.display = d; });
      }
      // a point's letter on a two-axis graph sits on a small tag, so grid lines stop at its edge rather than running through it
      svg.querySelectorAll('.g-letp').forEach(t => { const pv = t.previousElementSibling; if (pv && pv.classList.contains('g-tag')) pv.remove();
        const bb = t.getBBox(), pd = 4 / kk, r = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        r.setAttribute('class', 'g-tag'); [['x', bb.x - pd], ['y', bb.y - pd / 2], ['width', bb.width + 2 * pd], ['height', bb.height + pd], ['rx', pd]].forEach(([a, v]) => r.setAttribute(a, v.toFixed(1)));
        t.parentNode.insertBefore(r, t); });
      // numbers that would touch on a narrow screen: show every other one
      const xs = [...svg.querySelectorAll('.g-num')].filter(n => n.getAttribute('text-anchor') === 'middle');
      xs.forEach(n => { n.style.display = ''; });
      const crowd = xs.some((n, i) => i && n.getBoundingClientRect().left < xs[i - 1].getBoundingClientRect().right + 6);
      if (crowd) xs.forEach((n, i) => { if (i % 2) n.style.display = 'none'; });
      // the axis title goes just under the numbers, however big they had to be made
      const t = svg.querySelector('.g-title:not([transform])');
      const vb = svg.viewBox.baseVal, k = w / vb.width, top = svg.getBoundingClientRect().top;
      const nums = [...svg.querySelectorAll('.g-num')].filter(n => n.getAttribute('text-anchor') === 'middle');
      if (t) { const below = Math.max(...nums.map(n => vb.y + (n.getBoundingClientRect().bottom - top) / k));
        t.setAttribute('y', (below + 6 / k).toFixed(1)); }   // 6 px on screen, however much the figure shrank
      // a y-axis title goes just left of its numbers
      const yt = svg.querySelector('.g-title[transform]'), left = svg.getBoundingClientRect().left;
      if (yt) {
        const yn = [...svg.querySelectorAll('.g-num[text-anchor="end"]')];
        const nl = Math.min(...yn.map(n => vb.x + (n.getBoundingClientRect().left - left) / k));
        const tw = yt.getBoundingClientRect().width / k, x = (nl - 8 / k - tw / 2).toFixed(1), y = yt.getAttribute('y');
        yt.setAttribute('x', x); yt.setAttribute('transform', 'rotate(-90 ' + x + ' ' + y + ')');
      }
      // grow the drawing area to take in any text that would be cut off at its edges
      let x0 = vb.x, x1 = vb.x + vb.width, y0 = vb.y;
      svg.querySelectorAll('text').forEach(n => { if (n.style.display === 'none') return; const was = n.style.display; n.style.display = 'inline'; const b = n.getBoundingClientRect(); n.style.display = was;
        x0 = Math.min(x0, vb.x + (b.left - left) / k - 2); x1 = Math.max(x1, vb.x + (b.right - left) / k + 2); y0 = Math.min(y0, vb.y + (b.top - top) / k - 2); });
      const y1 = t ? vb.y + (t.getBoundingClientRect().bottom - top) / k + 8 : vb.y + vb.height;
      svg.setAttribute('viewBox', [x0, y0, x1 - x0, y1 - y0].map(v => v.toFixed(1)).join(' ')); svg.setAttribute('height', (y1 - y0).toFixed(1)); svg.setAttribute('width', (x1 - x0).toFixed(1));
    });
  }
  /* On a laptop a question's figure ends inside the first screen (P15): a figure taller than the room left is drawn narrower.
     Then fitted again, so its text sizes go with the width it ended at. */
  function capFigs() {
    if (innerWidth <= 760) return;
    let changed = false;
    document.querySelectorAll('#main .qitem:not(.stack) .qfig svg.gfig').forEach(svg => {
      svg.style.width = '';
      const r = svg.getBoundingClientRect(), below = svg.closest('.qfig').getBoundingClientRect().bottom - r.bottom;
      const box = svg.closest('.box'), pad = box ? parseFloat(getComputedStyle(box).paddingBottom) + 2 : 0;
      const room = innerHeight - (r.top + scrollY) - below - pad - 18;   // the whole panel stays on screen
      if (r.height > room && room > 200) { svg.style.width = (r.width * room / r.height).toFixed(0) + 'px'; changed = true; }
    });
    if (changed) fitFigs();
  }
  window.addEventListener('resize', () => { fitFigs(); capFigs(); fitWork(); });
  document.addEventListener('toggle', fitFigs, true);

  /* ---- Learn ---- */
  function stepbar() {
    return '<ol class="steps">' + STEPS.map((s, i) => '<li><button class="step' + (i === S.step ? ' on' : '') + (i < S.reached ? ' seen' : '') + '" data-step="' + i + '"' + (i > S.reached ? ' disabled' : '') + '>' +
      '<span class="sn">' + (i + 1) + '</span>' + s + '</button></li>').join('') + '</ol>';
  }
  function nextBtn(word) { return '<div class="after"><button class="btn main" data-act="next">' + (word || 'Next') + '</button></div>'; }

  function learn(rung) {
    let b = '';
    if (S.step === 0) b = '<p class="rule">' + esc(rung.rule) + '</p><p class="hook">' + esc(rung.hook) + '</p>' + nextBtn();
    else if (S.step === 1) {   // one thing at a time: the big square, then one small square, then the count to P
      const st = S.hs || 1, says = rung.how.says;
      b = '<div class="qitem"><div class="qfig"><div class="figw">' + rung.how.fig().replace(/data-show="\d"/, 'data-show="' + st + '"') + '</div></div><div class="qside">' +
        '<p class="q" data-check="question">' + esc(rung.how.q) + '</p><div class="fbw"><p class="say">' + nb(says[st - 1]) + '</p></div>' +
        '<div class="after"><button class="btn main" data-act="' + (st < says.length ? 'hnext' : 'next') + '">Next</button></div></div></div>';
    }
    else b = practice();
    return stepbar() + '<section class="box lbox">' + b + '</section>';
  }

  /* One question per screen: the figure on the left, the question, answer and button beside it (no scrolling on a
     laptop, correction P15). After an answer the figure shows the reading taught on it, with one short sentence. */
  function qitem(it, j, inner, foot, taught, after) {
    const f = taught && it.figT ? it.figT : it.fig, svg = typeof f === 'function' ? f(S.ans[j], !!S.done[j] || !!S.review) : f;
    // a square plotting grid takes the column's full height, so its feedback goes beside it, under the answer
    const card = !!it.fbUnder && !S.review;   // a short exam question card: its feedback goes under it, where there is room
    const side = (!!it.P && !S.review || S.mode === 'star' || !svg) && !card;   // a core skill star's feedback goes beside its figure (or after the answer in a review), so nothing below the figure moves
    return '<div class="qitem' + (S.review ? ' stack' : '') + (S.mode === 'star' ? ' kq' : '') + (it.P ? ' sq' : '') + (svg ? '' : ' nofig') + '">' + (svg ? '<div class="qfig"><div class="figw">' + svg + '</div>' + (side ? '' : after || '') + '</div>' : '') + '<div class="qside">' +
      (S.items && S.items.length > 1 && !S.review && !S.lesson ? '<div class="count">Question ' + (j + 1) + ' of ' + S.items.length + '</div>' : '') +
      '<p class="q" data-check="question">' + stemHTML(it.stem) + '</p>' + inner + (side ? after || '' : '') + (foot || '') + '</div></div>';
  }
  function choiceBody(it, j, feedback) {
    const a = S.ans[j], done = S.done[j];
    return '<div class="copts' + (it.spot || it.texts ? ' texts' + (it.two ? ' two' : '') : it.P || it.row ? ' vals row' + (it.nums ? ' nums' : '') : ' vals') + '">' + it.opts.map(o => {
      // marking (correction Q10): a tick only on the student's right choice, a cross only on their wrong one
      const cls = done && feedback ? (o.k === it.answer ? (o.k === a ? ' right' : ' key') : o.k === a ? ' wrong' : '') : (o.k === a ? ' on' : '');
      const mark = done && feedback && o.k === a ? '<span class="cmk">' + (o.k === it.answer ? I.ok : I.x) + '</span>' : '';
      return '<button class="copt' + cls + '" data-pick="' + j + ':' + o.k + '"' + (done ? ' disabled' : '') + '><b>' + o.k + '</b>' + o.fig + mark +
'</button>';
    }).join('') + '</div>';
  }
  function numBody(it, j, feedback) {
    const a = S.ans[j], done = S.done[j];
    const mk = done && feedback && (a || a === 0) ? (right(it, a) ? ' right' : ' wrong') : '';
    return '<div class="ansrow"><input class="tx num' + mk + '" inputmode="decimal" autocomplete="off" aria-label="Answer" value="' + esc(a || '') + '"' + (done ? ' disabled' : '') + '><span class="unit">' + sup(esc(it.unit)) + '</span></div>';
  }
  /** the result in one line, then the reading in one spoken sentence (the figure shows it too) */
  function fbOf(it, a) {
    if (!a && a !== 0) return '';
    const ok = right(it, a), say = it.type === 'choice' && !it.spot ? it.opts.find(o => o.k === it.answer).why || (ok ? it.say : '') : it.say;
    const slip = it.type === 'choice' && !it.spot ? (ok ? say : (it.opts.find(o => o.k === a) || {}).why || '') : '';   // a wrong pick's slip, or why the right one is right, sits in the same box, so the page still fits
    return fb(ok, ok ? 'Right' : 'Not yet' + (it.type === 'num' ? ': ' + ans(it) : ''), slip) +
      (it.type === 'num' && it.unit !== ': 1' && wrongUnit(it, a) ? '<p class="say">' + (it.unit ? 'The unit is ' + sup(esc(it.unit)) + ', not ' + sup(esc(readAns(a, it.unit).typed)) + '.' : 'This answer has no unit: type the number only.') + '</p>' : '') +
      (it.type === 'choice' && !it.spot || !say ? '' : '<p class="say">' + nb(say) + '</p>') +
      (it.work ? '<div class="work" data-check="working">' + it.work.map(w => '<div class="wl"><span class="wlhs">' + sup(esc(w[0])) + '</span><span class="weq">=</span><span class="wr">' + sup(esc(w[1])) + '</span></div>').join('') + '</div>' : '');   // a wrong pick gets one sentence, its slip; the figure shows the right reading
  }
  function itemBody(it, j, feedback) { return it.type === 'num' ? numBody(it, j, feedback) : it.type === 'place' ? '' : choiceBody(it, j, feedback); }
  /** an answer is ready to mark: a valid number and unit, a choice made or a cross placed */
  function ready(it, a) { return it.type === 'num' ? !!readAns(a, it.unit) : !!a; }

  const eqs = h => h.replace(/⟦(.*?)⟧/g, '<span class="eqn">$1</span>');
  const keepUnit = h => h.replace(/(, |: )([^,:]*\d[^,:]*)$/, (m, a, b) => b.replace(/<[^>]+>/g, '').length > 18 ? m : a + '<span class="eqn">' + b + '</span>');   // a short value with its unit never breaks; a sentence may   // a value with its unit never breaks
  const sup = h => (CHECKS.supHTML ? CHECKS.supHTML(h) : h);
  /** a question's words: a part marked ⟦ ⟧ (an equation, or a symbol with its value) never breaks across lines */
  function stemHTML(t) { return sup(esc(t)).replace(/⟦(.*?)⟧/g, '<span class="eqn">$1</span>').replace(/(\d) (?=[A-Za-zΩ°µ])/g, '$1\u00a0'); }
  /** a number never parts from its unit at the end of a line */
  function nb(t) {
    return sup(esc(t)).replace(/\S+(?: [+−×÷=] \S+)+/g, m => '<span class="eqn">' + m + '</span>')   // an equation or a sum never breaks (T4), in words too: amp × second
      .replace(/(\d) (?=[A-Za-zΩ°])/g, '$1\u00a0');
  }
  function fb(ok, word, slip) { return '<p class="fb ' + (ok ? 'ok' : 'no') + '">' + (ok ? I.ok : I.no) + '<span>' + sup(esc(word)) + (slip ? '<span class="slip">' + nb(slip) + (/[.?!]$/.test(slip) ? '' : '.') + '</span>' : '') + '</span></p>'; }

  /* Learn steps 3 to 5: Recognise, Spot the error and Do it, one question at a time with feedback after each */
  function practice() {
    if (S.step === 4 && S.i >= S.items.length) {
      const got = S.items.filter((it, j) => right(it, S.ans[j])).length, ok = got >= PASS_DOIT;
      return '<div class="result ' + (ok ? 'ok' : 'no') + '"><h2>' + (ok ? I.ok : I.no) + got + ' out of ' + S.items.length + (ok ? ': passed' : '') + '</h2></div>' +
        '<div class="after">' + (ok ? '<a class="btn main" href="#' + S.rung.id + '/test">Test</a>' : '<button class="btn main" data-act="again">Do it again</button>') + '</div>';
    }
    const it = S.items[S.i], j = S.i, done = S.done[j], last = j + 1 >= S.items.length;
    const foot = '<div class="after">' + (done ? '<button class="btn main" data-act="nextq">' + (!last ? 'Next' : S.step === 4 ? 'See your score' : 'Next') + '</button>'
      : it.type !== 'choice' ? '<button class="btn main" data-act="check" data-j="' + j + '"' + (ready(it, S.ans[j]) ? '' : ' disabled') + '>Check</button>' : '') + '</div>';
    return qitem(it, j, itemBody(it, j, true), foot, done, done ? '<div class="fbw">' + fbOf(it, S.ans[j]) + '</div>' : '');
  }

  /* ---- Test ---- */
  function test(rung) {
    const p = prog(rung.id), lastFail = (p.tests || []).filter(t => t.got < PASS_TEST).map(t => t.d).pop();
    const locked = !S.items && lastFail === today() && !(p.tests || []).some(t => t.d === today() && t.got >= PASS_TEST);
    if (!S.items) {
      const prev = (p.tests || []).slice(-3).reverse();
      return '<section class="box tbox"><div class="stats"><div class="stat"><b>8</b><span>questions</span></div><div class="stat"><b>' + PASS_TEST + '</b><span>out of 8 to pass</span></div></div>' +
        (prev.length ? '<div class="hist">' + prev.map(t => '<span class="h">' + (t.got >= PASS_TEST ? '<span class="ok">' + I.ok + '</span>' : '<span class="no">' + I.no + '</span>') + esc(fmtDay(t.d)) + ' · ' + t.got + ' out of ' + t.of + '</span>').join('') + '</div>' : '') +
        '<div class="after">' + (locked ? '<button class="btn main" disabled>' + I.lock + 'Next try ' + esc(fmtDay(tomorrow())) + '</button>'
          : '<button class="btn main" data-act="start">Start the Test</button>') + '</div></section>';
    }
    if (S.i >= S.items.length) return testResult(rung);
    const it = S.items[S.i], j = S.i, last = j + 1 >= S.items.length;
    const foot = '<div class="after"><button class="btn ' + (last ? 'done' : 'main') + '" data-act="tnext"' + (ready(it, S.ans[j]) ? '' : ' disabled') + '>' + (last ? 'Finish' : 'Next') + '</button></div>';
    return '<section class="box tbox">' + qitem(it, j, itemBody(it, j, false), foot, false) + '</section>';
  }

  /* ---- a core skill star: Learn (practice with feedback after each answer), then its Star check of 10, then quick checks of 5 ---- */
  function starHead(k) {
    if (k.diag) return '<div class="headrow"><div class="grow"><h1 class="title">' + esc(k.name) + '</h1></div></div>';
    const st = starNow(k.id), word = CS && st.stage ? stageWord(st) + (st.fading ? ', fading' : '') : '';
    return '<div class="headrow"><div class="grow"><h1 class="title">' + esc(k.name) + '</h1></div>' +
      (word ? '<span class="chip passed">' + esc(word) + '</span>' : '') +
      '<div class="seg" role="tablist"><a role="tab" href="#star/' + k.id + '" class="' + (S.sub === 'learn' ? 'on' : '') + '">Learn</a>' +
      '<a role="tab" href="#star/' + k.id + '/check" class="' + (S.sub === 'check' ? 'on' : '') + '">' + (starKind(k).quick ? 'Quick check' : CHECK) + '</a></div></div>';
  }
  /** what the next check is: a Star check until the star is lit, then quick checks (star-rules.js says when one counts) */
  function starKind(k) {
    if (k.diag) return { quick: false, n: diagStars().length * DIAG_EACH, lock: null, diag: true };
    const st = starNow(k.id), R = CS ? CS.RULES : { check: 10, quick: 5 };
    const next = CS ? myDay(CS.dayOf(Date.now()) + 1) : tomorrow();
    if (st.stage < 2 || !st.checked) return { quick: false, n: R.check, lock: st.full ? next : null };   // lit some other way: it still needs its Star check
    return { quick: true, n: R.quick, lock: st.quick || st.fading ? null : st.wait || !st.due ? next : myDay(CS.dayOf(st.due)) };
  }
  const myDay = d => new Date(d * 86400000).toISOString().slice(0, 10);   // star-rules.js day number -> that date in Malaysia
  function isoOf(t) { const d = new Date(t); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function counts(k, n) { if (k.diag) return diagStars(); return CS ? CS.mixOf(CS.mix(starRows(k.id), target()), n) : [Math.round(n * 0.3), n - Math.round(n * 0.3) - Math.round(n * 0.2), Math.round(n * 0.2)]; }
  /* ---- a lesson (lesson-k3.js): parts a student picks from, each teaching first, then examples, then practice ---- */
  const lessonKey = id => 'lesson-' + openKey(id);
  /** worked lines aligned on =, each with its note; rows from hide on keep their place but are not shown yet, so nothing moves (P16) */
  const workRows = (lines, now, hide) => '<div class="work lw" data-check="working">' + lines.map((w, i) => '<div class="wl' + (i === now ? ' now' : '') + (w[3] === 'no' ? ' bad' : '') + (hide != null && i >= hide ? ' hid' : '') + '"><span class="wlhs">' + sup(esc(w[0])) + '</span><span class="weq">=</span><span class="wr">' + sup(esc(w[1])) + '</span>' +
    '<span class="wn">' + (w[3] === 'no' ? '<span class="cmk">' + I.no + '</span>' : '') + (w[2] ? nb(w[2]) : '') + '</span></div>').join('') + '</div>';
  function lessonView(k, LES) {
    const done = prog(lessonKey(k.id)).parts || {};
    if (S.part == null) {
      return '<ol class="lparts">' + LES.parts.map((p, i) => '<li><button class="lpart" data-part="' + i + '"><span class="ln">' + (i + 1) + '</span><span class="lt">' + esc(p.name) +
        '<span class="eg">' + stemHTML(p.eg) + '</span></span>' + (done[p.id] ? '<span class="ld" aria-label="Done">' + I.ok + '</span>' : '') + '</button></li>').join('') +
        '<li><button class="lpart" data-part="mix"><span class="ln">' + (LES.parts.length + 1) + '</span><span class="lt">Mixed practice<span class="eg">5 questions</span></span></button></li></ol>';
    }
    const part = LES.parts[S.part], next = LES.parts[S.part + 1], back = '<button class="btn lback" data-act="parts">All parts</button>';
    if (S.i >= S.items.length) return '<div class="result sc"><h2>' + I.ok + esc(part.name) + '</h2></div><div class="after">' +
      (next ? '<button class="btn main" data-part="' + (S.part + 1) + '">Next: ' + esc(next.name) + '</button><a class="btn" href="#star/' + k.id + '/check">' + CHECK + '</a>'
        : '<a class="btn main" href="#star/' + k.id + '/check">' + CHECK + '</a><button class="btn" data-part="mix">Mixed practice</button>') +
      '<button class="btn" data-act="parts">All parts</button></div>';
    const it = S.items[S.i], j = S.i, ans = S.done[j], head = '<div class="lhead"><div class="count">' + esc(part.name) + (S.items.length > 1 ? ' · ' + (j + 1) + ' of ' + S.items.length : '') + '</div>' + back + '</div>';
    if (it.type === 'lab') return '<div class="lhead"><div class="count">' + esc(part.name) + ' · ' + (labState(LES).n + 1) + ' of ' + LES.lab.length + '</div>' + back + '</div>' + labView(LES);
    if (it.type === 'info') {
      const shown = it.reveal ? Math.min(S.hs || 1, it.lines.length) : it.lines.length, more = shown < it.lines.length;
      return head + '<div class="qitem nofig kq lq"><div class="qside"><p class="q" data-check="question">' + stemHTML(it.stem) + '</p>' + workRows(it.lines, it.reveal ? shown - 1 : -1, it.reveal ? shown : null).replace('class="work lw"', 'class="work lw rv"') +
        '<div class="after"><button class="btn main" data-act="' + (more ? 'hnext' : 'nextq') + '">Next</button></div></div></div>';
    }
    const foot = '<div class="after">' + (ans ? '<button class="btn main" data-act="nextq">Next</button>'
      : it.type !== 'choice' ? '<button class="btn main" data-act="check" data-j="' + j + '"' + (ready(it, S.ans[j]) ? '' : ' disabled') + '>Check</button>' : '') + '</div>';
    const pre = it.lines ? workRows(it.lines.concat(it.then || []), -1, ans ? null : it.lines.length) : '';   // one block from the equation down; its last lines keep their place until marked
    return head + qitem(it, j, pre + itemBody(it, j, true), foot, ans, '<div class="fbw">' + (ans ? fbOf(it, S.ans[j]) : '') + '</div>');
  }
  function lessonPart(i) {
    const LES = window.COSMOS_LESSONS[S.star.id];
    if (i === 'mix') { S.practice = true; S.lesson = false; S.items = null; S.ans = {}; S.done = {}; S.i = 0; render(); window.scrollTo(0, 0); return; }
    S.practice = false; S.lesson = true; S.part = i == null ? null : +i; S.items = S.part == null ? null : LES.parts[S.part].screens(rng()); S.ans = {}; S.done = {}; S.i = 0; S.hs = 1; S.lab = null;
    render(); window.scrollTo(0, 0);
  }

  /* the hands-on part: tap or drag the last step done to the letter across; its opposite is done to both sides */
  const OPP = { '×': '÷', '÷': '×', '+': '−', '−': '+' };
  const wrapIf = (e, c) => (/[+−]/.test(e) && c ? '(' + e + ')' : e);
  function labLetter(x, ops) {   // the letter's side, e.g. (v − 4) ÷ 5
    let e = x;
    ops.forEach(o => { if (o[0] === '²') e = (e === x ? e : '(' + e + ')') + '²'; else if (o[0] === '×') e = num(o[1]) + ' × ' + wrapIf(e, 1); else if (o[0] === '÷') e = wrapIf(e, 1) + ' ÷ ' + num(o[1]); else e = (/ [×÷] /.test(e) ? '(' + e + ')' : e) + ' ' + o[0] + ' ' + num(o[1]); });
    return e;
  }
  function labApply(v, o) { return o[0] === '²' ? Math.sqrt(v) : o[0] === '×' ? v / o[1] : o[0] === '÷' ? v * o[1] : o[0] === '+' ? v - o[1] : v + o[1]; }
  function labState(LES) {
    if (!S.lab) { const e = LES.lab[0]; S.lab = { n: 0, ops: e[2].slice(), val: labValue(e, e[2]), hist: [], redo: [] }; }
    return S.lab;
  }
  function labValue(e, ops) { let v = e[1]; ops.forEach(o => { v = o[0] === '²' ? v * v : o[0] === '×' ? v * o[1] : o[0] === '÷' ? v / o[1] : o[0] === '+' ? v + o[1] : v - o[1]; }); return +v.toPrecision(10); }
  function labView(LES) {
    const L = labState(LES), e = LES.lab[L.n], x = e[0], last = L.ops[L.ops.length - 1], free = !L.ops.length;
    const chip = (o, i) => { const top = i === L.ops.length - 1, t = o[0] === '²' ? 'square' : o[0] + ' ' + num(o[1]);
      return '<button class="lchip' + (top ? ' top' : '') + '" data-lab="' + i + '"' + (free ? ' disabled' : '') + ' title="' + (top ? 'Move across' : 'Done earlier') + '">' + sup(esc(t)) + '</button>'; };
    const rows = L.hist.concat([free ? [x, num(L.val) + (e[3] ? ' ' + e[3] : '')] : [num(L.val), labLetter(x, L.ops)]]);
    return '<div class="qitem nofig kq lq lab"><div class="qside"><p class="q" data-check="question">Get ' + x + ' on its own.</p>' +
      '<div class="lpan"><div class="lside" data-drop="1"><span class="ll">' + esc(num(L.val)) + '</span></div>' +
      '<div class="lside mine"><span class="lx">' + x + '</span>' + L.ops.map(chip).join('') + '</div></div>' +
      '<p class="say lsay" aria-live="polite">' + (L.say ? nb(L.say) : '') + '</p>' +
      '<div class="after"><span class="undo"><button class="btn ico" data-act="lundo" title="Undo (' + MOD + '+Z)"' + (L.hist.length ? '' : ' disabled') + '>' + I.undo + '</button>' +
      '<button class="btn ico" data-act="lredo" title="Redo"' + (L.redo.length ? '' : ' disabled') + '>' + I.redo + '</button></span>' +
      (free ? (L.n + 1 < LES.lab.length ? '<button class="btn main" data-act="lnext">Next equation</button>' : '<button class="btn main" data-act="nextq">Next</button>') : '') + '</div>' +
      workRows(rows, rows.length - 1) + '</div></div>';
  }
  function labMove(i) {
    const L = S.lab, LES = window.COSMOS_LESSONS[S.star.id], e = LES.lab[L.n], x = e[0];
    if (i !== L.ops.length - 1) { const t = L.ops[L.ops.length - 1]; L.say = 'Undo ' + (t[0] === '²' ? 'the square' : t[0] + ' ' + num(t[1])) + ' first: it was done last.'; render(); return; }
    const o = L.ops[i], step = o[0] === '²' ? ['√(' + num(L.val) + ')', '√(' + labLetter(x, L.ops) + ')'] : [num(L.val) + ' ' + OPP[o[0]] + ' ' + num(o[1]), (/[×÷]/.test(o[0]) ? wrapIf(labLetter(x, L.ops), 1) : labLetter(x, L.ops)) + ' ' + OPP[o[0]] + ' ' + num(o[1])];
    L.redo = []; L.hist.push([num(L.val), labLetter(x, L.ops)], step);
    L.prev = (L.prev || []).concat([[L.ops.slice(), L.val]]);
    L.val = +labApply(L.val, o).toPrecision(10); L.ops = L.ops.slice(0, -1);
    L.say = o[0] === '²' ? 'Square root both sides: √ undoes the square.' : OPP[o[0]] + ' ' + num(o[1]) + ' on both sides undoes ' + o[0] + ' ' + num(o[1]) + '.';
    render();
    const nx = document.querySelector('#main .lchip.top') || document.querySelector('#main [data-act=lnext], #main .lab [data-act=nextq]'); if (nx) nx.focus();
  }
  function labUndo(back) {
    const L = S.lab; if (!L) return;
    if (back && L.prev && L.prev.length) { L.redo.push([L.ops.slice(), L.val, L.hist.splice(-2)]); [L.ops, L.val] = L.prev.pop(); L.say = ''; }
    else if (!back && L.redo.length) { const [o, v, h] = L.redo.pop(); L.prev.push([L.ops.slice(), L.val]); L.hist.push(...h); L.ops = o; L.val = v; L.say = ''; }
    render();
  }

  function starLearn(k) {
    const LES = window.COSMOS_LESSONS && window.COSMOS_LESSONS[k.id];
    if (LES && LES.rearrange2 && !S.practice && window.COSMOS_RQ2)   // Rearranging, the way John chose on 30 Dec (rearrange2.js)
      return '<section class="box lbox rqbox">' + window.COSMOS_RQ2.view({ prog, setProg, key: lessonKey(k.id), today, recordLearned: () => recordLearned(k), render, icon: I.ok }) + '</section>';
    if (LES && LES.rearrange && !S.practice && window.COSMOS_REARRANGE)   // Rearranging: Explore and Make it the subject (rearrange.js)
      return '<section class="box lbox rqbox">' + window.COSMOS_REARRANGE.view({ prog, setProg, key: lessonKey(k.id), today, recordLearned: () => recordLearned(k), render, icon: I.ok }) + '</section>';
    if (LES && !S.practice) return '<section class="box lbox">' + lessonView(k, LES) + '</section>';
    if (!S.items) { S.items = k.items(rng(), counts(k, 5)); S.ans = {}; S.done = {}; S.i = 0; }
    let b;
    if (S.i >= S.items.length) {
      const got = S.items.filter((it, j) => right(it, S.ans[j])).length;
      b = '<div class="result sc"><h2>' + got + ' out of ' + S.items.length + '</h2></div>' +
        '<div class="after"><button class="btn main" data-act="more">More questions</button><a class="btn" href="#star/' + k.id + '/check">' + (starKind(k).quick ? 'Quick check' : CHECK) + '</a>' +
        (window.COSMOS_LESSONS && window.COSMOS_LESSONS[k.id] ? '<button class="btn" data-act="parts">All parts</button>' : '') + '</div>';
    } else {
      const it = S.items[S.i], j = S.i, done = S.done[j];
      const foot = '<div class="after">' + (done ? '<button class="btn main" data-act="nextq">Next</button>'
        : it.type !== 'choice' ? '<button class="btn main" data-act="check" data-j="' + j + '"' + (ready(it, S.ans[j]) ? '' : ' disabled') + '>Check</button>' : '') + '</div>';
      b = qitem(it, j, itemBody(it, j, true), foot, done, '<div class="fbw">' + (done ? fbOf(it, S.ans[j]) : '') + '</div>');   // the feedback's place is kept from the start, so nothing moves (P16)
    }
    return '<section class="box lbox">' + b + '</section>' + (k.id === 'K12' ? '<div class="exg"><a class="btn guide" href="long-answer.html' + (WHO ? '?who=' + WHO : '') + '">Long answers</a>' + GUIDE + '</div>' : '');
  }
  /** The mark scheme guide, beside extended answers (John, 29 Dec). In a tab of its own, also inside the menu, so the questions in progress are kept. */
  const GUIDE = '<a class="btn guide" href="../topic/mark-schemes.html" target="_blank" rel="noopener" data-newtab>How to read a mark scheme<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 5h6v6M19 5l-9 9M10 6H6a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-4"/></svg><span class="sr">, opens in a new tab</span></a>';
  document.addEventListener('click', e => { const a = e.target.closest('a[data-newtab]'); if (a && !e.metaKey && !e.ctrlKey) { e.preventDefault(); window.open(a.href, '_blank', 'noopener'); } }, true);
  function starCheck(k) {
    const kind = starKind(k), name = kind.diag ? 'diagnostic test' : kind.quick ? 'quick check' : STORY ? CHECK : 'quiz';
    if (!S.items && kind.diag && (diagTaken() || !kind.n)) return diagDone();
    if (!S.items) {
      const prev = starRows(k.id).filter(x => x.kind === 'Star check').slice(-3).reverse();
      return '<section class="box tbox"><div class="stats"><div class="stat"><b>' + kind.n + '</b><span>questions</span></div></div>' +
        (prev.length ? '<div class="hist">' + prev.map(t => '<span class="h">' + esc(fmtDay(CS ? myDay(CS.dayOf(t.t)) : isoOf(t.t))) + ' · ' + t.got + ' out of ' + t.of + '</span>').join('') + '</div>' : '') +
        '<div class="after">' + (kind.lock ? '<button class="btn main" disabled>' + I.lock + 'Next ' + name + ' ' + esc(fmtDay(kind.lock)) + '</button>'
          : '<button class="btn main" data-act="start">Start the ' + name + '</button>') + '</div></section>';
    }
    if (S.i >= S.items.length) return testResult(null);
    const it = S.items[S.i], j = S.i, last = j + 1 >= S.items.length;
    const foot = '<div class="after">' + (k.diag ? '<button class="btn" data-act="idk">' + IDK + '</button>' : '') + '<button class="btn ' + (last ? 'done' : 'main') + '" data-act="tnext"' + (ready(it, S.ans[j]) ? '' : ' disabled') + '>' + (last ? 'Finish' : 'Next') + '</button></div>';
    return '<section class="box tbox"><button class="btn stop" data-act="stop">Stop</button>' + qitem(it, j, itemBody(it, j, false), foot, false) + '</section>';
  }
  /* leaving a check part-way (John, 24 Dec), with the student site's choices and words: pause and leave, submit now, or reset */
  function answered() { if (S.items[S.i] && S.items[S.i].type === 'num') grab(); const a = []; S.items.forEach((it, j) => { if (j < S.i || j === S.i && ready(it, S.ans[j])) a.push(j); }); return a; }
  function stopping(sure) {
    const a = answered(), n = S.items.length, left = n - a.length;   // no running score: the check is marked at the end
    const row = (act, name, note, c) => '<button class="stw' + (c || '') + '" data-stop="' + act + '"><b>' + name + '</b><span>' + note + '</span></button>';
    let m = document.getElementById('stopCard');
    if (!m) { m = document.createElement('div'); m.id = 'stopCard'; m.className = 'modal'; document.body.appendChild(m);
      m.addEventListener('click', e => { if (e.target === m || e.target.closest('[data-stop-cancel]')) m.classList.remove('open'); }); }
    m.innerHTML = '<div class="mbox" role="dialog" aria-modal="true" aria-labelledby="stopT"><div class="mbody"><h2 id="stopT">Stop here?</h2><div class="stws">' +
      row('pause', 'Pause and leave', 'Carry on from question ' + Math.min(n, a.length + 1)) +
      (a.length ? S.star.diag ? (fin => row('submit', 'Submit now', fin ? 'Save ' + fin + (fin === 1 ? ' skill' : ' skills') + ' with all ' + DIAG_EACH + ' questions answered' + (a.length > fin * DIAG_EACH ? '; ' + (a.length - fin * DIAG_EACH) + (a.length - fin * DIAG_EACH === 1 ? ' other answer is' : ' other answers are') + ' not kept' : '') : 'No skill has all ' + DIAG_EACH + ' questions answered, so nothing is saved'))(diagFinished(a.map(j => S.items[j])).length)
        : row('submit', 'Submit now', 'Mark ' + a.length + ' answered' + (left ? ', ' + left + ' not answered' : '')) : '') +
      (sure ? row('reset', 'Reset and lose ' + a.length + (a.length === 1 ? ' answer' : ' answers'), 'Nothing is saved', ' red') : row(a.length ? 'sure' : 'reset', 'Reset', 'Start again with new questions')) +
      '</div></div><div class="mfoot"><button class="btn" data-stop-cancel>Cancel</button><span></span></div></div>';
    m.classList.add('open'); m.querySelector(sure ? '[data-stop=reset]' : '[data-stop]').focus();
  }
  function onStop(act) {
    const m = document.getElementById('stopCard'), k = S.star;
    if (act === 'sure') return stopping(true);
    m.classList.remove('open');
    if (act === 'pause') {
      const a = answered(); setProg(openKey(k.id), p => { p.open = { seed: S.seed, counts: S.counts, ans: S.ans, i: a.length, d: Date.now(), who: WHO || '' }; return p; });
      location.href = document.getElementById('homeLink').href; return;
    }
    setProg(openKey(k.id), p => { delete p.open; return p; });
    if (act === 'submit') {
      const a = answered(), n = S.items.length;
      S.items = a.map(j => S.items[j]); S.ans = a.map(j => S.ans[j]); S.done = {}; S.i = S.items.length; S.of = n;
      if (k.diag) { const fin = diagFinished(S.items), keep = S.items.map((it, j) => j).filter(j => fin.indexOf(S.items[j].k) >= 0);   // only what is saved is marked and shown
        S.items = keep.map(j => S.items[j]); S.ans = keep.map(j => S.ans[j]); S.i = S.items.length; S.of = S.items.length; S.sitting = fin; }
      recordStar(k, S.items, S.ans, n); nav(k.id); render(); window.scrollTo(0, 0); return;
    }
    if (act === 'reset') startStar();
  }
  /** a new Star check or quick check, its questions fixed by the seed so a paused one comes back the same */
  function startStar(open) {
    const k = S.star, seed = open ? open.seed : newSeed(), c = open ? open.counts : counts(k, starKind(k).n);
    S.seed = seed; S.counts = c; S.items = k.items(rng(seed), c); S.ans = open ? open.ans || {} : {}; S.done = {}; S.i = open ? open.i || 0 : 0; S.of = 0;
    if (!open) setProg(openKey(k.id), p => { p.open = { seed, counts: c, ans: {}, i: 0, d: Date.now(), who: WHO || '' }; return p; });   // kept from the first question, so leaving without Pause loses nothing
    for (let j = 0; j < S.i; j++) S.done[j] = true;
    render(); window.scrollTo(0, 0);
  }

  /** the diagnostic once taken: each star it asked about, with its mark and what it is now */
  function diagLines(only) {
    const rows = diagRows().filter(x => !only || only.indexOf(x.star) >= 0);
    const last = {}; rows.forEach(x => { if (!last[x.star] || x.t > last[x.star].t) last[x.star] = x; });
    return SKS.filter(k => last[k.id]).map(k => { const st = starNow(k.id); return '<div class="dgr"><span class="nm">' + esc(k.n) + (CS && st.stage ? '<span class="st">' + esc(stageWord(st)) + '</span>' : '') + '</span><span class="sc">' + last[k.id].got + ' out of ' + last[k.id].of + '</span></div>'; }).join('');
  }
  /** where the student stands: their marks on the easy, medium and hard questions */
  function diagLevels() {
    const t = [1, 2, 3].map(l => { const at = S.items.map((it, j) => [it, j]).filter(([it]) => (it.lv || 2) === l); return [at.filter(([it, j]) => right(it, S.ans[j])).length, at.length]; });
    return '<p class="small dgl">' + ['Easy', 'Medium', 'Hard'].map((w, i) => t[i][1] ? '<span>' + w + ' questions: ' + t[i][0] + ' out of ' + t[i][1] + '</span>' : '').filter(Boolean).join('<span class="sep"> · </span>') + '</p>';
  }
  function diagDone() { const l = diagLines(); return '<section class="box tbox">' + (l ? '<div class="dg">' + l + '</div>' : '<p class="small">Every core skill star is already ' + (STORY ? 'main-sequence' : 'strong') + '.</p>') + '</section>'; }
  /** under a check's score: what the star is now */
  function starAfter() { if (S.star.diag) return S.items.length ? diagLevels() + '<div class="dg">' + diagLines(S.sitting) + '</div>' : '<p class="small">No skill had all ' + DIAG_EACH + ' questions answered, so nothing was saved.</p>'; const st = starNow(S.star.id); return CS ? '<p class="small">' + esc(S.star.name) + ': ' + esc(stageWord(st).toLowerCase()) + (st.fading ? ', fading' : '') + '</p>' : ''; }
  function testResult(rung) {
    const got = S.items.filter((it, j) => right(it, S.ans[j])).length, chk = S.mode === 'star', ok = !chk && got >= PASS_TEST;
    S.review = true;
    const out = '<section class="box tbox"><div class="result ' + (chk ? 'sc' : ok ? 'ok' : 'no') + '">' + (chk && S.star.diag && !S.items.length ? '' : '<h2>' + (chk ? '' : ok ? I.ok : I.no) + got + ' out of ' + (S.of || S.items.length) + (ok ? ': passed' : '') + '</h2>') +
      (chk ? starAfter() : ok ? '' : '<p class="small">Next try ' + esc(fmtDay(tomorrow())) + ', with new questions</p>') + '</div>' +
      S.items.map((it, j) => {
        const a = S.ans[j], g = right(it, a);
        const opt = k => { const o = it.opts.find(x => x.k === k); return (it.texts || o && /^\d+$/.test(o.t)) && o ? k + ', ' + (/[=×÷]/.test(o.t) && !/[a-z]{4,} [a-z]{3,}/i.test(o.t) ? '⟦' + o.t + '⟧' : o.t.replace(/(\d) (?=\S)/g, '$1\u00a0')) : k; };   // an equation chosen never breaks
        const yours = 'You: ' + (a ? (it.type === 'choice' ? opt(a) : shown(it, a)) : 'no answer');
        const key = it.type === 'choice' ? opt(it.answer) : it.type === 'place' ? it.keyText : ans(it);
        return '<details class="ritem"><summary><span class="rn">' + (j + 1) + '</span>' + (g ? '<span class="ok">' + I.ok + '</span>' : '<span class="no">' + I.no + '</span>') +
          '<span class="rq">' + stemHTML(it.stem) + '</span><span class="ry"><span>' + eqs(keepUnit(sup(esc(yours)))) + '</span>' + (g ? '' : '<span>' + eqs(keepUnit(sup(esc('Answer: ' + key)))) + '</span>') + '</span>' + I.more + '</summary>' +
          '<div class="rb">' + qitem(it, j, itemBody(it, j, true), '', true, '<div class="fbw">' + fbOf(it, a) + '</div>').replace(/<p class="q" data-check="question">.*?<\/p>/, '') + '</div></details>';
      }).join('') +
      (chk ? '<div class="after"><button class="btn done" data-act="back">Done</button></div></section>' : '<div class="after"><a class="btn" href="#' + rung.id + '">Learn</a></div></section>');
    S.review = false;
    return out;
  }

  /* ---- actions ---- */
  function startStep(k) {
    const r = rng(), rung = S.rung;
    S.step = k; S.reached = Math.max(S.reached, k); S.ans = {}; S.done = {}; S.i = 0; S.hs = 1;
    S.items = k === 2 ? rung.recognise(r) : k === 3 ? rung.spot(r) : k === 4 ? rung.doit(r) : null;
    render(); window.scrollTo(0, 0);
  }
  function grab() { const f = document.querySelector('#main input.tx:not([disabled])'); if (f) S.ans[S.i] = f.value; }

  document.addEventListener('click', e => {
    const sp = e.target.closest('[data-stop]'); if (sp && S) { onStop(sp.dataset.stop); return; }
    const u = e.target.closest('[data-uc]'); if (u) { e.preventDefault(); uc(u.dataset.uc); return; }
    if (!S) return;
    const lp = e.target.closest('[data-part]'); if (lp && S.mode === 'star') { lessonPart(lp.dataset.part); return; }
    const lc = e.target.closest('[data-lab]'); if (lc && !lc.disabled && S.lab) { if (!dragged) labMove(+lc.dataset.lab); return; }
    const st = e.target.closest('[data-step]'); if (st && !st.disabled) { startStep(+st.dataset.step); return; }
    const pk = e.target.closest('[data-pick]');
    if (pk && !pk.disabled) {
      const [j, k] = pk.dataset.pick.split(':'), it = S.items[+j];
      S.ans[+j] = k;
      if ((S.mode === 'learn' || S.mode === 'star' && S.sub === 'learn') && it.type === 'choice') S.done[+j] = true;   // a choice in Learn is marked as soon as it is made
      render(); return;
    }
    const b = e.target.closest('[data-act]'); if (!b || b.disabled) return;
    const act = b.dataset.act;
    if (act === 'hnext') { S.hs = (S.hs || 1) + 1; render(); if (innerWidth <= 760) { const r = document.querySelectorAll('.work.lw.rv .wl:not(.hid)'); if (r.length) { const L = r[r.length - 1], wn = L.querySelector('.wn'), sp = wn && wn.textContent.trim() ? wn : L.querySelector('.wr') || L.firstElementChild; if (sp) sp.scrollIntoView({ block: 'nearest' }); } } return; }
    if (act === 'parts') { lessonPart(null); return; }
    if (act === 'lundo' || act === 'lredo') { labUndo(act === 'lundo'); return; }
    if (act === 'lnext') { const L = S.lab, LES = window.COSMOS_LESSONS[S.star.id]; S.lab = null; const n = L.n + 1, e2 = LES.lab[n]; S.lab = { n, ops: e2[2].slice(), val: labValue(e2, e2[2]), hist: [], redo: [] }; render(); return; }
    if (act === 'next') startStep(Math.min(S.step + 1, 4));
    else if (act === 'check') {
      const j = +b.dataset.j; if (S.items[j].type === 'num') grab();
      if (!ready(S.items[j], S.ans[j])) return;
      S.done[j] = true; render();
    } else if (act === 'nextq' && S.mode === 'star') {
      S.i++; S.hs = 1;
      if (S.i >= S.items.length) { recordLearned(S.star); if (S.lesson) { const pid = window.COSMOS_LESSONS[S.star.id].parts[S.part].id; setProg(lessonKey(S.star.id), p => { p.parts = Object.assign(p.parts || {}, { [pid]: today() }); return p; }); } }
      render(); window.scrollTo(0, 0);
    } else if (act === 'nextq') {
      S.i++;
      if (S.i >= S.items.length && S.step < 4) { startStep(S.step + 1); return; }
      if (S.i >= S.items.length) {
        const got = S.items.filter((it, j) => right(it, S.ans[j])).length;
        record(S.rung, 'Skill learn', got, S.items.length);
        if (got >= PASS_DOIT) setProg(S.rung.id, p => (p.pass ? p : Object.assign(p, { pass: today(), via: 'learn' })));
        nav(S.rung.id);
      }
      render();
    } else if (act === 'again') startStep(4);
    else if (act === 'back') { S.items = null; S.ans = {}; S.done = {}; S.i = 0; render(); window.scrollTo(0, 0); }
    else if (act === 'more') { S.items = null; render(); window.scrollTo(0, 0); }
    else if (act === 'start' && S.mode === 'star') startStar();
    else if (act === 'stop') stopping();
    else if (act === 'start') {
      // the Test in progress is kept, so leaving part-way and coming back today carries on with the same questions
      const seed = newSeed(); S.items = S.rung.test(rng(seed)); S.ans = {}; S.done = {}; S.i = 0;
      setProg(S.rung.id, p => { p.open = { d: today(), seed, ans: {}, i: 0 }; return p; }); render();
    }
    else if (act === 'tnext' || act === 'idk') {
      if (act === 'idk') S.ans[S.i] = IDK;
      else { if (S.items[S.i].type === 'num') grab();
        if (!ready(S.items[S.i], S.ans[S.i])) return; }
      S.done[S.i] = true; S.i++;
      if (S.mode === 'star') { if (S.i >= S.items.length) { S.sitting = S.counts; recordStar(S.star, S.items, S.ans); setProg(openKey(S.star.id), p => { delete p.open; return p; }); nav(S.star.id); } else setProg(openKey(S.star.id), p => { if (p.open) { p.open.ans = S.ans; p.open.i = S.i; } return p; }); render(); window.scrollTo(0, 0); return; }
      setProg(S.rung.id, p => { if (p.open) { p.open.ans = S.ans; p.open.i = S.i; } return p; });
      if (S.i >= S.items.length) {
        const got = S.items.filter((it, j) => right(it, S.ans[j])).length;
        record(S.rung, 'Skill test', got, S.items.length);
        setProg(S.rung.id, p => { delete p.open; p.tests = (p.tests || []).concat([{ d: today(), got, of: S.items.length }]); if (got >= PASS_TEST && !p.pass) { p.pass = today(); p.via = 'test'; } return p; });
        nav(S.rung.id);
      }
      render(); window.scrollTo(0, 0);
    }
  });
  /* 8.4: a click on the grid places the cross at the nearest half small square; a second click moves it.
     Arrow keys move it by half a small square, Esc takes it away, Ctrl+Z (Cmd+Z on a Mac) puts back the one before, Enter checks. */
  function placeAt(k, keys) { const j = S.i; (S.hist = S.hist || {})[j] = (S.hist[j] || []).concat([S.ans[j] || '']); S.ans[j] = k; render();
    const g = document.querySelector('#main .figw .gfig'); if (g && keys) g.focus({ preventScroll: true }); }   // keys go on moving the cross; a click leaves no focus ring
  document.addEventListener('click', e => {
    const h = e.target.closest('#main [data-place]'); if (!h || !S || !S.items) return;
    const it = S.items[S.i]; if (!it || it.type !== 'place' || S.done[S.i]) return;
    const svg = h.ownerSVGElement, pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
    const q = pt.matrixTransform(svg.getScreenCTM().inverse()), d = h.dataset;
    const kx = Math.min(+d.nx, Math.max(0, Math.round((q.x - d.l) / d.sx * 2) / 2)), ky = Math.min(+d.ny, Math.max(0, Math.round((d.b - q.y) / d.sy * 2) / 2));
    placeAt(kx + ',' + ky);
  });
  document.addEventListener('keydown', e => {
    if (!S || !S.items || e.target.matches('input, textarea')) return;
    const it = S.items[S.i]; if (!it || it.type !== 'place' || S.done[S.i]) return;
    const R = RUNGS['8.4'], p = R.parse(S.ans[S.i]), mv = { ArrowLeft: [-0.5, 0], ArrowRight: [0.5, 0], ArrowUp: [0, 0.5], ArrowDown: [0, -0.5] }[e.key];
    if (mv) { e.preventDefault(); const c = p || [10, 10]; placeAt(Math.max(0, c[0] + mv[0]) + ',' + Math.max(0, c[1] + mv[1]), true); }
    else if (e.key === 'Escape' && p) placeAt('', true);
    else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && S.hist && (S.hist[S.i] || []).length) { e.preventDefault(); S.ans[S.i] = S.hist[S.i].pop(); render(); }
    else if (e.key === 'Enter' && p) { e.preventDefault(); const b = document.querySelector('#main [data-act="check"], #main [data-act="tnext"]'); if (b) b.click(); }
  });
  // an empty answer box keeps Check, Next and Finish greyed out, so a question can't be skipped by accident
  document.addEventListener('input', e => {
    if (!S || !e.target.matches('#main input.tx')) return;
    S.ans[S.i] = e.target.value;
    const b = document.querySelector('#main [data-act="check"], #main [data-act="tnext"]'); if (b) b.disabled = !readAns(e.target.value, S.items[S.i].unit);
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Enter' || !S || !e.target.matches('input.tx')) return;
    e.preventDefault();
    const b = document.querySelector('#main [data-act="check"], #main [data-act="tnext"], #main [data-act="nextq"]'); if (b) b.click();
  });

  function route() {
    const h = decodeURIComponent(location.hash.slice(1)) || '8.3', m = /^(\d+\.\d+)(\/test)?$/.exec(h), ks = /^star\/(K\d+)(\/check)?$/.exec(h);
    if (h === 'diagnostic') {   // the core skills diagnostic test: one sitting across all the stars, kept part-done like a check
      if (!S || S.star !== DIAG || S.i >= (S.items || []).length) S = { mode: 'star', star: DIAG, sub: 'check', rung: null, items: null, i: 0, ans: {}, done: {} };
      const op0 = prog(openKey('diag')).open, op = op0 && (op0.who || '') === (WHO || '') ? op0 : null;
      if (!S.items && op) { nav('diag'); startStar(op); navShow(); return; }
      nav('diag'); render(); navShow(); window.scrollTo(0, 0); return;
    }
    if (ks && KSTARS[ks[1]]) {   // #star/K3 its Learn, #star/K3/check its Star check or quick check
      const sub = ks[2] ? 'check' : 'learn';
      if (!S || S.mode !== 'star' || S.star.id !== ks[1] || S.sub !== sub || sub === 'check' && S.i >= (S.items || []).length) S = { mode: 'star', star: KSTARS[ks[1]], sub, rung: null, items: null, i: 0, ans: {}, done: {} };
      const op0 = prog(openKey(ks[1])).open, op = op0 && (op0.who || '') === (WHO || '') ? op0 : null;   // a check left open belongs to one student
      if (sub === 'check' && !S.items && op) { nav(ks[1]); startStar(op); navShow(); return; }
      nav(ks[1]); render(); navShow(); window.scrollTo(0, 0); return;
    }
    const id = m && RUNGS[m[1]] ? m[1] : '8.3', mode = m && m[2] ? 'test' : 'learn';
    if (!S || !S.rung || S.rung.id !== id || S.mode !== mode) { S = { rung: RUNGS[id], mode, step: 0, reached: 0, items: null, i: 0, ans: {}, done: {} }; if (mode === 'learn') S.reached = prog(id).pass ? 4 : 0;
      const o = prog(id).open;   // a Test left part-way today carries on where it stopped
      if (mode === 'test' && o && o.d === today()) { S.items = RUNGS[id].test(rng(o.seed)); S.ans = o.ans || {}; S.i = o.i || 0; for (let j = 0; j < S.i; j++) S.done[j] = true; }
    }
    nav(id); render(); navShow(); window.scrollTo(0, 0);
  }
  /* a lab step can be dragged across as well as tapped: dropped on the other side it moves, anywhere else it goes back */
  let dragged = false;
  document.addEventListener('pointerdown', e => {
    const c = e.target.closest('.lchip.top'); if (!c || c.disabled || !S || !S.lab) return;
    const x0 = e.clientX, y0 = e.clientY; dragged = false;
    const mv = ev => { const dx = ev.clientX - x0, dy = ev.clientY - y0; if (!dragged && Math.hypot(dx, dy) < 6) return; dragged = true; c.classList.add('drag'); c.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
      const t = document.querySelector('.lside[data-drop]'), r = t && t.getBoundingClientRect(); if (t) t.classList.toggle('over', ev.clientX >= r.left && ev.clientX <= r.right && ev.clientY >= r.top && ev.clientY <= r.bottom); };
    const up = ev => { document.removeEventListener('pointermove', mv); document.removeEventListener('pointerup', up); document.removeEventListener('pointercancel', cancel);
      if (!dragged) return; const t = document.querySelector('.lside[data-drop]'), r = t && t.getBoundingClientRect();
      const hit = t && ev.clientX >= r.left && ev.clientX <= r.right && ev.clientY >= r.top && ev.clientY <= r.bottom;
      c.style.transform = ''; c.classList.remove('drag'); if (t) t.classList.remove('over');
      if (hit) labMove(+c.dataset.lab); setTimeout(() => { dragged = false; }, 0); };
    const cancel = () => { document.removeEventListener('pointermove', mv); document.removeEventListener('pointerup', up); document.removeEventListener('pointercancel', cancel);
      c.style.transform = ''; c.classList.remove('drag'); const t = document.querySelector('.lside[data-drop]'); if (t) t.classList.remove('over'); setTimeout(() => { dragged = false; }, 0); };
    document.addEventListener('pointermove', mv); document.addEventListener('pointerup', up); document.addEventListener('pointercancel', cancel);
  });
  document.addEventListener('keydown', e => { if (S && S.lab && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); labUndo(!e.shiftKey); } });
  document.addEventListener('keydown', e => { const m = document.getElementById('stopCard'); if (e.key === 'Escape' && m && m.classList.contains('open')) m.classList.remove('open'); });
  window.addEventListener('hashchange', route);

  const who = document.getElementById('who'), LS = window.LK_STUDENT;
  const ME = DEMO || (LS && LS.student);
  if (who && ME) who.innerHTML = '<span>' + esc(ME.name) + '</span>' + (ME.target ? '<span>Target ' + ME.target + '</span>' : '');
  /* Feedback (docs/hub.md, "Feedback"): the box names what is on screen, with the question's own numbers (a star question's id and seed, a rung question's words),
     so a teacher can find it. Never what the student answered. */
  if (window.CosmosFeedback) {
    // like the student pages: the name starts "Question 2 of 10, " and the numbers' version follows a #, so a comment sent without a name drops both
    CosmosFeedback.here(() => {
      const it = S && S.items && S.items[S.i], of = it && S.items.length > 1 ? 'Question ' + (S.i + 1) + ' of ' + S.items.length + ', ' : '';
      if (S && S.mode === 'star') {
        const k = S.star, part = k.diag ? 'All core skills' : S.sub === 'learn' ? 'Learn' : 'Star check';
        if (it) return { about: 'question', item: it.id + '#n' + it.seed, name: of + (k.diag ? '' : k.id + ' ') + k.name + ', ' + part };
        return { about: 'page', item: k.id + '/' + (S.sub === 'learn' ? 'learn' : 'check'), name: (k.diag ? '' : k.id + ' ') + k.name + ', ' + part };
      }
      if (!S || !S.rung) return null;
      const r = S.rung, part = S.mode === 'test' ? 'Test' : STEPS[S.step], at = r.id + '/' + (S.mode === 'test' ? 'test' : 'learn/' + (S.step + 1));
      if (it && (S.mode === 'test' || S.step >= 2)) return { about: 'question', item: at + '#' + (String(it.stem || '').replace(/<[^>]+>|[⟦⟧#]/g, '').slice(0, 60) + (it.sc ? ' scale ' + it.sc.join('/') : '') + (it.answer != null ? ' key ' + it.answer : '')).slice(0, 110), name: of + r.name + ', ' + part };   // rung questions have no seed: the question's own words (with its numbers) follow the #, which an unnamed comment drops
      return { about: 'page', item: at, name: r.name + ', ' + part };
    });
    const FB = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-7l-5 4v-4H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/></svg><span>Feedback</span>';
    // laptops: in the top bar beside the name; phones have no room there, so it is the last line of the page, as on the student pages
    if (who) who.insertAdjacentHTML('afterbegin', '<button type="button" class="fbtop" data-feedback>' + FB + '</button>');
    const wrap = document.querySelector('.wrap'); if (wrap) wrap.insertAdjacentHTML('afterend', '<footer class="fbend"><button type="button" class="fbtop" data-feedback>' + FB + '</button></footer>');
  }
  route();
})();
