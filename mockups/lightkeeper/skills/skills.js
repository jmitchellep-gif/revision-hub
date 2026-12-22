/* Cosmos core skills: the page shell, Learn (five steps) and Test for one rung.
   Rung content comes from skills/rung-<id>.js (window.COSMOS_RUNG). Progress is kept in this browser:
     lk-skills          {"8.3": {pass: "2026-12-22", via: "learn"|"test", tests: [{d, got, of}]}}   (read by Home for core brightness)
     lk-skills-results  [{star: "S2.6", kind: "Skill test"|"Skill learn", part: "8.3", got, of, pass, auto: true, date}]  pass uses this page's marks: Learn 4/5, Test 7/8
   Inside the school hub, live.js queues every new lk-skills-results row for the Sheet (see docs/hub.md). */
(function () {
  'use strict';
  const G = window.COSMOS_GRAPH, num = G.num, esc = G.esc, RUNGS = window.COSMOS_RUNG || {};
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
    list.push({ star: rung.point, kind, part: rung.id, got, of, pass, auto: true, date: today() });
    save('lk-skills-results', list);
  }

  /* ---- fresh numbers each time ---- */
  function newSeed() { return (Date.now() ^ Math.floor(Math.random() * 1e9)) >>> 0; }
  function rng(seed) { let s = (seed == null ? newSeed() : seed) >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  /* ---- marking ---- */
  /* An answer is a number, with or without its unit after it. The unit is printed beside the box, so a bare number is
     fine; a unit typed in must be the right one, or the answer does not score. */
  // the unit, its name and common ways of typing it; case does not matter
  const UNIT_SAME = { 'Ω': ['Ω', 'ohm', 'ohms'], '°C': ['°C', 'ºC', '°', 'º', 'oC', 'degC', 'deg', 'C', 'degrees', 'degreesC', 'degreesCelsius', 'celsius', 'centigrade'],
    'm/s': ['m/s', 'ms-1', 'ms^-1', 'metrespersecond', 'meterspersecond'], N: ['N', 'newton', 'newtons'], g: ['g', 'gram', 'grams', 'gramme', 'grammes', 'gm'],
    m: ['m', 'metre', 'metres', 'meter', 'meters'], J: ['J', 'joule', 'joules'], cm: ['cm', 'centimetre', 'centimetres', 'centimeter', 'centimeters'],
    kPa: ['kPa', 'kilopascal', 'kilopascals'], Hz: ['Hz', 'hertz'], A: ['A', 'amp', 'amps', 'ampere', 'amperes'], V: ['V', 'volt', 'volts'],
    s: ['s', 'sec', 'secs', 'second', 'seconds'], ms: ['ms', 'millisecond', 'milliseconds'], kg: ['kg', 'kilogram', 'kilograms'] };
  function readAns(s, unit) {
    s = String(s || '').trim().replace(/−/g, '-');
    s = s.replace(/^(-?\d{1,3})((?:[ ,]\d{3})+)(?!\d)/, (all, a, b) => a + b.replace(/[ ,]/g, ''));   // 4,400 and 4 400 are thousands
    const m = /^(-?(?:\d+\.?\d*|\.\d+))\s*(.*)$/.exec(s); if (!m || /^[\d.,\/×x*^-]/.test(m[2])) return null;   // 0,05 or 1/2 is not a number here
    const typed = m[2].replace(/[.,;:!?]+$/, '').trim(), bare = typed.replace(/\s+/g, ''), low = x => x.toLowerCase(), same = (UNIT_SAME[unit] || [unit]).map(low);
    return { v: Number(m[1]), typed, unitOk: !bare || same.indexOf(low(bare)) >= 0 };
  }
  function right(it, a) {
    if (it.type === 'num') { const r = readAns(a, it.unit); return !!r && r.unitOk && Math.abs(r.v - it.answer) <= 1e-9 * Math.max(1, Math.abs(it.answer)); }   // every key is an exact count of squares
    return String(a) === String(it.answer);
  }
  /** the student's answer as shown back to them, with the unit once */
  function shown(it, a) { const r = readAns(a, it.unit); return !r ? String(a) : num(r.v) + ' ' + (r.typed || it.unit); }
  function wrongUnit(it, a) { const r = readAns(a, it.unit); return !!r && !r.unitOk; }

  /* ---- icons (stroke only, coloured by CSS) ---- */
  const I = {
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
    more: '<svg class="more" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 10l4 4 4-4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    ok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    no: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M12 7.5v5.5M12 16.2v.3" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
    lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="9.5" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8.5 10.5V8a3.5 3.5 0 017 0v2.5" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
    back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 6L8.5 12l6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  /* Working set out one step per line, every = in one column: "a = b = c" becomes "a = b" then "  = c".
     A formula in words comes first. On a phone it is too long for the column, so it gets a full line of its own
     above the numbers ("one small square = one big square ÷ small squares"), and the numbers keep the = column. */
  function work(lines, al) {
    const narrow = window.COSMOS_GRAPH && window.COSMOS_GRAPH.narrow(), isF = p => /[a-z]{3,}/.test(p);
    const row = (lhs, part) => '<div class="wl"><span class="wlhs">' + esc(lhs) + '</span><span class="weq">=</span><span class="wr ' + (isF(part) ? 'wf' : 'eq') + '">' + esc(part) + '</span></div>';
    return '<div class="work' + (al ? ' al' : '') + '">' + lines.map(l => {
      if (!Array.isArray(l)) return '<div class="wl"><span class="wr wtxt">' + esc(l) + '</span></div>';
      let parts = String(l[1]).split(' = '), pre;
      if (narrow && parts.length > 1 && isF(parts[0])) {
        const terms = (l[0] + ' = ' + parts[0]).split(/ (?=[=+−×÷] )/);
        pre = '<div class="wl"><span class="wr wtxt wfl">' + terms.map(t => '<span class="ft">' + esc(t) + '</span>').join(' ') + '</span></div>'; parts = parts.slice(1);
        return pre + parts.map(part => row('', part)).join('');
      }
      return parts.map((part, i) => row(i ? '' : l[0], part)).join('');
    }).join('') + '</div>';
  }
  function figure(it) { return it.fig ? '<div class="figw">' + it.fig + '</div>' : ''; }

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
    n.innerHTML = '<h2>S2 Data and graphs</h2><div class="sub">8 Drawing graphs</div>' + LADDER.map(r => {
      const built = !!RUNGS[r.id], p = prog(r.id);
      return '<a class="item' + (r.id === cur ? ' on' : '') + '" href="#' + r.id + '"' + (built ? '' : ' data-uc="' + esc(r.id + ' ' + r.name) + '"') + '>' +
        '<span class="id">' + r.id + '</span><span class="nm">' + esc(r.name) + '</span>' +
        (p.pass ? '<span class="pz ok" title="Passed ' + esc(fmtDay(p.pass)) + '">' + I.ok + '</span>' : '<span class="mk">Mk ' + r.mk + '</span>') + '</a>';
    }).join('') + '<h2 class="other">Other skills</h2>' + OTHER.map(o =>
      '<a class="item" href="#" data-uc="' + esc(o[1]) + '"><span class="id">' + o[0] + '</span><span class="nm">' + esc(o[1]) + '</span></a>').join('');
  }

  /* ---- page state ---- */
  const STEPS = ['Rule', 'How to', 'Recognise', 'Spot the error', 'Do it'];
  let S = null;   // {rung, mode, step, items, i, ans, done, r}

  function head(rung) {
    const p = prog(rung.id);
    return '<div class="headrow"><div class="grow"><h1 class="title"><span class="rid">' + rung.id + '</span>' + esc(rung.name) + '</h1>' +
      '<div class="pts">Mk ' + rung.mk + ' · ' + esc(rung.point) + ' Read scales and plot points accurately</div></div>' +
      (p.pass ? '<span class="chip passed">' + I.ok + 'Passed ' + esc(fmtDay(p.pass)) + '</span>' : '') +
      '<div class="seg" role="tablist"><a role="tab" href="#' + rung.id + '" class="' + (S.mode === 'learn' ? 'on' : '') + '">Learn</a>' +
      '<a role="tab" href="#' + rung.id + '/test" class="' + (S.mode === 'test' ? 'on' : '') + '">Test</a></div></div>';
  }

  function render() {
    const m = document.getElementById('main'), rung = S.rung;
    m.innerHTML = head(rung) + (S.mode === 'learn' ? learn(rung) : test(rung));
    fitFigs();
    const f = m.querySelector('input.tx'); if (f && !f.disabled) f.focus();
  }
  /* A figure shrunk to fit a narrow screen keeps its text readable: --gs is how much it was shrunk, and the CSS sizes its text to make up for it. */
  function fitFigs() {
    document.querySelectorAll('#main svg.gfig').forEach(svg => {
      const w = svg.getBoundingClientRect().width; if (!w) return;
      svg.style.setProperty('--gs', Math.min(1, w / svg.viewBox.baseVal.width).toFixed(3));
      // numbers that would touch on a narrow screen: show every other one
      const xs = [...svg.querySelectorAll('.g-num')].filter(n => n.getAttribute('text-anchor') === 'middle');
      xs.forEach(n => { n.style.display = ''; });
      const crowd = xs.some((n, i) => i && n.getBoundingClientRect().left < xs[i - 1].getBoundingClientRect().right + 6);
      if (crowd) xs.forEach((n, i) => { if (i % 2) n.style.display = 'none'; });
      // the axis title goes just under the numbers, however big they had to be made
      const t = svg.querySelector('.g-title:not([transform])'); if (!t) return;
      const vb = svg.viewBox.baseVal, k = w / vb.width, top = svg.getBoundingClientRect().top;
      const nums = [...svg.querySelectorAll('.g-num')].filter(n => n.getAttribute('text-anchor') === 'middle');
      const below = Math.max(...nums.map(n => vb.y + (n.getBoundingClientRect().bottom - top) / k));
      t.setAttribute('y', (below + 6 / k).toFixed(1));   // 6 px on screen, however much the figure shrank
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
      svg.querySelectorAll('text').forEach(n => { if (n.style.display === 'none') return; const b = n.getBoundingClientRect();
        x0 = Math.min(x0, vb.x + (b.left - left) / k - 2); x1 = Math.max(x1, vb.x + (b.right - left) / k + 2); y0 = Math.min(y0, vb.y + (b.top - top) / k - 2); });
      const y1 = vb.y + (t.getBoundingClientRect().bottom - top) / k + 8;
      svg.setAttribute('viewBox', [x0, y0, x1 - x0, y1 - y0].map(v => v.toFixed(1)).join(' ')); svg.setAttribute('height', (y1 - y0).toFixed(1)); svg.setAttribute('width', (x1 - x0).toFixed(1));
    });
  }
  window.addEventListener('resize', fitFigs);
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
    else if (S.step === 1) b = '<p class="q" data-check="question">' + esc(rung.how.q) + '</p><div class="figw">' + rung.how.fig() + '</div>' + work(typeof rung.how.steps === 'function' ? rung.how.steps() : rung.how.steps) + nextBtn();
    else if (S.step === 2) b = S.items.map((it, j) => choiceItem(it, j, true)).join('') + (S.items.every((_, j) => S.done[j]) ? nextBtn() : '');
    else if (S.step === 3) b = spotItem(S.items[0], 0, true) + (S.done[0] ? nextBtn() : '');
    else b = doit();
    return stepbar() + '<section class="box lbox">' + b + '</section>';
  }

  function choiceItem(it, j, feedback) {
    const a = S.ans[j], done = S.done[j];
    return '<div class="qitem"><p class="q" data-check="question">' + esc(it.stem) + '</p>' + figure(it) + '<div class="copts' + (it.fig ? ' vals' : '') + '">' + it.opts.map(o => {
      const cls = done ? (o.k === it.answer ? ' right' : o.k === a ? ' wrong' : '') : (o.k === a ? ' on' : '');
      return '<button class="copt' + cls + '" data-pick="' + j + ':' + o.k + '"' + (done ? ' disabled' : '') + '><b>' + o.k + '</b>' + o.fig +
        (done && feedback && (o.k === a || o.k === it.answer) ? '<span class="why">' + esc(o.why) + '</span>' : '') + '</button>';
    }).join('') + '</div>' + (done && feedback ? fb(right(it, a), right(it, a) ? 'Right' : 'Not yet: ' + it.answer) : '') + '</div>';
  }

  function spotItem(it, j, feedback) {
    const a = S.ans[j], done = S.done[j] && feedback;
    return '<div class="qitem"><p class="q" data-check="question">' + esc(it.stem) + '</p>' + figure(it) +
      '<ol class="lines">' + it.lines.map((l, i) => {
        // marking (correction Q10): the line the student rightly found gets a tick; a wrong pick gets a cross, and the true line is named without one
        const n = i + 1, mine = String(n) === String(a), key = n === it.bad, ok = String(a) === String(it.bad);
        const cls = (mine ? ' on' : '') + (done && key ? (ok ? ' good' : ' key') : '');
        const cross = done && mine && !key ? '<span class="xm" aria-label="Wrong line">' + I.x + '</span>' : '';
        return '<li><button class="lbtn' + cls + '" data-pick="' + j + ':' + n + '"' + (S.done[j] ? ' disabled' : '') + '><span class="ln">' + n + '</span>' +
          (done && key ? '<span class="tag' + (ok ? ' tk' : '') + '">' + (ok ? I.ok : '') + 'The error was made here</span>'
            : done && it.carried[i] ? '<span class="tag dim">' + cross + 'Follows from line ' + it.bad + '</span>' : cross ? '<span class="tag">' + cross + '</span>' : '') +
          String(l[1]).split(' = ').map((part, k) => (k ? '' : '<span class="lhs">' + esc(l[0]) + '</span>') +
            '<span class="eqs">=</span><span class="rhs eq">' + esc(part) + '</span>').join('') + '</button></li>';
      }).join('') + '</ol>' +
      (feedback && !S.done[j] ? '<div class="after"><button class="btn main" data-act="check" data-j="' + j + '"' + (a ? '' : ' disabled') + '>Check</button></div>' : '') +
      (done ? fb(right(it, a), right(it, a) ? 'Right' : 'Not yet: line ' + it.bad) + '<p class="whyline">' + esc(it.why) + '</p>' : '') + '</div>';
  }

  function fb(ok, word) { return '<p class="fb ' + (ok ? 'ok' : 'no') + '">' + (ok ? I.ok : I.no) + '<span>' + esc(word) + '</span></p>'; }

  function numItem(it, j, showWorking) {
    const a = S.ans[j], done = S.done[j];
    return '<div class="qitem"><p class="q" data-check="question">' + esc(it.stem) + '</p>' + figure(it) +
      '<div class="ansrow"><input class="tx num" inputmode="decimal" autocomplete="off" aria-label="Answer" value="' + esc(a || '') + '"' + (done ? ' disabled' : '') + '><span class="unit">' + esc(it.unit) + '</span></div>' +
      (done && showWorking ? fb(right(it, a), right(it, a) ? 'Right' : 'Not yet: ' + num(it.answer) + ' ' + it.unit) +
        (wrongUnit(it, a) ? '<p class="whyline">The unit is ' + esc(it.unit) + ', not ' + esc(readAns(a, it.unit).typed) + '.</p>' : '') + work(it.steps) : '') + '</div>';
  }

  function doit() {
    if (S.i >= S.items.length) {
      const got = S.items.filter((it, j) => right(it, S.ans[j])).length, ok = got >= PASS_DOIT;
      return '<div class="result ' + (ok ? 'ok' : 'no') + '"><h2>' + (ok ? I.ok : I.no) + got + ' out of ' + S.items.length + (ok ? ': passed' : '') + '</h2></div>' +
        '<div class="after">' + (ok ? '<a class="btn main" href="#' + S.rung.id + '/test">Test</a>' : '<button class="btn main" data-act="again">Do it again</button>') + '</div>';
    }
    const it = S.items[S.i], j = S.i, done = S.done[j];
    return '<div class="count">Question ' + (j + 1) + ' of ' + S.items.length + '</div>' + numItem(it, j, true) +
      '<div class="after">' + (done ? '<button class="btn main" data-act="nextq">' + (j + 1 < S.items.length ? 'Next' : 'See your score') + '</button>'
        : '<button class="btn main" data-act="check" data-j="' + j + '"' + (readAns(S.ans[j], it.unit) ? '' : ' disabled') + '>Check</button>') + '</div>';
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
    const it = S.items[S.i], j = S.i;
    const body = it.type === 'spot' ? spotItem(it, j, false) : numItem(it, j, false);
    return '<section class="box tbox"><div class="count">Question ' + (j + 1) + ' of ' + S.items.length + '</div>' + body +
      '<div class="after"><button class="btn ' + (j + 1 < S.items.length ? 'main' : 'done') + '" data-act="tnext"' + ((it.type === 'num' ? readAns(S.ans[j], it.unit) : S.ans[j]) ? '' : ' disabled') + '>' + (j + 1 < S.items.length ? 'Next' : 'Finish') + '</button></div></section>';
  }

  function testResult(rung) {
    const got = S.items.filter((it, j) => right(it, S.ans[j])).length, ok = got >= PASS_TEST;
    return '<section class="box tbox"><div class="result ' + (ok ? 'ok' : 'no') + '"><h2>' + (ok ? I.ok : I.no) + got + ' out of ' + S.items.length + (ok ? ': passed' : '') + '</h2>' +
      (ok ? '' : '<p class="small">Next try ' + esc(fmtDay(tomorrow())) + ', with new questions</p>') + '</div>' +
      S.items.map((it, j) => {
        const a = S.ans[j], g = right(it, a);
        const yours = 'You: ' + (it.type === 'spot' ? 'line ' + a : shown(it, a));
        const key = it.type === 'spot' ? 'line ' + it.bad : num(it.answer) + ' ' + it.unit;
        return '<details class="ritem"><summary><span class="rn">' + (j + 1) + '</span>' + (g ? '<span class="ok">' + I.ok + '</span>' : '<span class="no">' + I.no + '</span>') +
          '<span class="rq">' + esc(it.stem) + '</span><span class="ry"><span>' + esc(yours) + '</span>' + (g ? '' : '<span>Answer: ' + esc(key) + '</span>') + '</span>' + I.more + '</summary>' +
          '<div class="rb">' + (it.type === 'spot' ? spotItem(it, j, true).replace(/^<div class="qitem"><p[^>]*>.*?<\/p>/, '<div class="qitem">') : figure(it)) + work(it.steps, it.type === 'spot') + '</div></details>';
      }).join('') +
      '<div class="after"><a class="btn" href="#' + rung.id + '">Learn</a></div></section>';
  }

  /* ---- actions ---- */
  function startStep(k) {
    const r = rng(), rung = S.rung;
    S.step = k; S.reached = Math.max(S.reached, k); S.ans = {}; S.done = {}; S.i = 0;
    S.items = k === 2 ? rung.recognise(r) : k === 3 ? rung.spot(r) : k === 4 ? rung.doit(r) : null;
    render(); window.scrollTo(0, 0);
  }
  function grab() { const f = document.querySelector('#main input.tx:not([disabled])'); if (f) S.ans[S.i] = f.value; }

  document.addEventListener('click', e => {
    const u = e.target.closest('[data-uc]'); if (u) { e.preventDefault(); uc(u.dataset.uc); return; }
    if (!S) return;
    const st = e.target.closest('[data-step]'); if (st && !st.disabled) { startStep(+st.dataset.step); return; }
    const pk = e.target.closest('[data-pick]');
    if (pk && !pk.disabled) {
      const [j, k] = pk.dataset.pick.split(':'), it = S.items[+j];
      S.ans[+j] = k;
      if (S.mode === 'learn' && it.type === 'choice') S.done[+j] = true;   // Recognise: instant feedback
      render(); return;
    }
    const b = e.target.closest('[data-act]'); if (!b || b.disabled) return;
    const act = b.dataset.act;
    if (act === 'next') startStep(Math.min(S.step + 1, 4));
    else if (act === 'check') {
      const j = +b.dataset.j; if (S.items[j].type === 'num') grab();
      if (S.items[j].type === 'num' ? !readAns(S.ans[j], S.items[j].unit) : !S.ans[j]) return;
      S.done[j] = true; render();
    } else if (act === 'nextq') {
      S.i++;
      if (S.i >= S.items.length) {
        const got = S.items.filter((it, j) => right(it, S.ans[j])).length;
        record(S.rung, 'Skill learn', got, S.items.length);
        if (got >= PASS_DOIT) setProg(S.rung.id, p => (p.pass ? p : Object.assign(p, { pass: today(), via: 'learn' })));
        nav(S.rung.id);
      }
      render();
    } else if (act === 'again') startStep(4);
    else if (act === 'start') {
      // the Test in progress is kept, so leaving part-way and coming back today carries on with the same questions
      const seed = newSeed(); S.items = S.rung.test(rng(seed)); S.ans = {}; S.done = {}; S.i = 0;
      setProg(S.rung.id, p => { p.open = { d: today(), seed, ans: {}, i: 0 }; return p; }); render();
    }
    else if (act === 'tnext') {
      if (S.items[S.i].type === 'num') grab();
      if (S.items[S.i].type === 'num' ? !readAns(S.ans[S.i], S.items[S.i].unit) : !S.ans[S.i]) return;
      S.done[S.i] = true; S.i++;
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
    const h = decodeURIComponent(location.hash.slice(1)) || '8.3', m = /^(\d+\.\d+)(\/test)?$/.exec(h);
    const id = m && RUNGS[m[1]] ? m[1] : '8.3', mode = m && m[2] ? 'test' : 'learn';
    if (!S || S.rung.id !== id || S.mode !== mode) { S = { rung: RUNGS[id], mode, step: 0, reached: 0, items: null, i: 0, ans: {}, done: {} }; if (mode === 'learn') S.reached = prog(id).pass ? 4 : 0;
      const o = prog(id).open;   // a Test left part-way today carries on where it stopped
      if (mode === 'test' && o && o.d === today()) { S.items = RUNGS[id].test(rng(o.seed)); S.ans = o.ans || {}; S.i = o.i || 0; for (let j = 0; j < S.i; j++) S.done[j] = true; }
    }
    nav(id); render(); window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);

  const who = document.getElementById('who'), LS = window.LK_STUDENT;
  if (who && LS && LS.student) who.innerHTML = '<span>' + esc(LS.student.name) + '</span>' + (LS.student.target ? '<span>Target ' + LS.student.target + '</span>' : '');
  route();
})();
