/* One lab page for every star with no simulation yet. The address says which star and which half: star-lab.html#star=S23&mode=learn
   Learn and Check are the website's own (mockups/student/), run inside the frame, so the questions, the target-grade mix, missed questions
   coming back and saved results are exactly the same as on the website. Nothing in mockups/student/ is changed: its look is laid over from inside.css.
   When a star gets its simulation, its entry in lab-map.js points there instead. */
(function(){
  'use strict';
  const READY = ['S23'];      // stars that open here; any other star goes to its own page on the website
  const SITE = new URL('../../student/index.html', location.href).href, $ = s => document.querySelector(s), box = $('#work');
  const at = () => new URLSearchParams(location.hash.slice(1)), half = () => at().get('mode') === 'check' ? 'check' : 'learn';
  let W = null, star = null, weak = null;      // weak: the weak point being improved, kept while Check is open
  /* This visit to the lab ended on a result: kept with the page's own place in the browser's history, so a reload or Back shows it again and a new visit does not */
  const ended = () => (history.state || {}).ended === star, remember = v => history.replaceState(v ? {ended:v} : null, '', location.href);

  box.addEventListener('load', () => { W = box.contentWindow;
    if (!W.Run || !W.Stu) return;
    const mine = getComputedStyle(document.documentElement), css = (href) => { const l = W.document.createElement('link'); l.rel = 'stylesheet'; l.href = new URL(href, location.href).href; W.document.head.append(l); return new Promise(r => { l.onload = l.onerror = r; }); };
    ['card','card2','line','line2','text','muted','link','sel','sel-bd','right','not-yet','bg','track'].forEach(c => W.document.documentElement.style.setProperty('--lab-' + c, mine.getPropertyValue('--' + c)));      // the lab's own colours, under the names inside.css uses
    names();
    Promise.all([look(), css('star-lab/inside.css')]).then(() => W.document.fonts.ready).then(() => { W.addEventListener('hashchange', moved); first(); box.style.visibility = 'visible'; W.focus(); });
    new MutationObserver(() => { const on = tools(); $('#toolsBtn').setAttribute('aria-expanded', on); document.body.classList.toggle('tools-open', on); }).observe(W.document.body, {attributes:true, attributeFilter:['class']});
    new MutationObserver(mark).observe(W.document.getElementById('page'), {childList:true, subtree:true});
  });
  /* The lab's font is narrow, so it is set a little larger inside the frame than its size says */
  const look = () => fetch('star-lab/look.css').then(r => r.text()).then(t => { const e = W.document.createElement('style'); e.textContent = t.replace(/@font-face\{/g, '@font-face{size-adjust:110%;'); W.document.head.append(e); });
  const tools = () => W.document.body.classList.contains('lt-open');
  function names(){ const t = W.Stu.by[star].t, n = W.Stu.name(star);
    $('#labName').textContent = document.title = W.Stu.TOPICS[t] + ' Lab';
    $('#homeLink').href = SITE; $('#backStar').href = SITE + '#star/' + star; $('#backStar').title = 'Back to ' + n; $('#backStar span').textContent = n;
    const list = READY.filter(s => W.Stu.by[s] && W.Stu.by[s].t === t); document.body.classList.toggle('one', list.length < 2);      // one star needs no list
    $('#rail').innerHTML = list.map(s => `<a class="tile" href="#star=${s}&mode=learn"${s === star ? ' aria-current="page" tabindex="-1"' : ''} aria-pressed="${s === star}"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2 10c1.7-7 4-7 5.6 0s4 7 5.7 0 4-7 5.6 0"/></svg>${W.Stu.name(s)}</a>`).join(''); }
  /* The frame changes its address without adding a step to the browser's history, so Back always leaves the lab */
  const go = hash => W.location.replace(SITE + hash);
  /* The website goes to one of its own pages when the work is over: that page opens in full, not inside the lab. "Finish" goes back to the star */
  function moved(){ const h = W.location.hash; if (h === '#result') remember(star); else if (h === '#run') remember(''); else { location.href = SITE + (/^#(home)?$/.test(h) ? '#star/' + star : h); } mark(); }
  /* The lit tab and the address follow the work: the lesson's own "Start the check" button moves on to Check, and improving a weak point is learning */
  function mark(){ const r = W.Run.now(), m = r ? /^(learn|improve)$/.test(r.type) ? 'learn' : 'check' : half();
    if (m !== half()) history.replaceState(history.state, '', '#star=' + star + '&mode=' + m);
    document.querySelectorAll('#modeSeg button').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === m));
    label(r); units(); }
  /* The lab's narrow font: a number stays on the same line as its unit, and powers are written as raised figures, because the font's own are too small to read */
  function units(){ const w = W.document.createTreeWalker(W.document.getElementById('page'), 4), pow = []; let n;
    while ((n = w.nextNode())) { if (n.parentNode.closest('svg,script,style')) continue;
      const t = n.data.replace(/([\d⁰¹²³⁴-⁹]) (?=(?:[kMGcmnµ]?(?:Hz|m|s|g|N|J|W|V)|m\/s²?)(?![\wµ]))/g, '$1\u00a0').replace(/(\d) × 10(?=[⁰¹²³⁴-⁹⁻])/g, '$1\u00a0×\u00a010'); if (t !== n.data) n.data = t; if (/[⁰¹²³⁴-⁹⁻]/.test(t)) pow.push(n); }
    pow.forEach(n => { const f = W.document.createDocumentFragment(); n.data.split(/([⁰¹²³⁴-⁹⁻]+)/).forEach((x, i) => { if (!(i % 2)) return f.append(x); const e = W.document.createElement('sup'); e.className = 'pw'; e.textContent = [...x].map(c => c === '⁻' ? '−' : '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join(''); f.append(e); }); n.replaceWith(f); }); }
  /* A lesson with questions in it: the button after a question says what comes next */
  function label(r){ const b = r && /^(learn|improve)$/.test(r.type) && r.done[r.pos] && W.document.querySelector('.act .gold[data-act=next]'), n = b && b.firstChild; if (!n || n.nodeType !== 3) return;
    const next = r.steps[r.pos + 1], say = !next ? 'Finish lesson' : next.k === 'idea' ? 'Next idea' : 'Next question'; if (n.data !== say) n.data = say; }
  /* Learn: for each point, the idea, a worked example, then a question to try: the first calculation if there is one, at the easiest level.
     The website makes the lesson, and the questions are added before it is started. A lesson with its own activity (learn.js) is left as it is */
  function learn(){ const o = {type:'learn', star}; W.Run.start(o);
    W.Run.ready(o).then(() => setTimeout(() => { const r = W.Run.now(); if (!r || r.type !== 'learn' || W.Learn.has(star) || r.steps.some(s => s.k === 'q')) return;
      const bank = W.LK_QUESTIONS[W.Stu.SLUGS[W.Stu.by[star].t]].items, out = [];
      r.steps.forEach((s, i) => { out.push(s); if (r.steps[i + 1] && r.steps[i + 1].pt === s.pt) return;
        const l = bank.filter(q => q.star === star && q.spec === s.pt && (q.use || []).includes('check')).sort((a, b) => a.level - b.level), q = l.find(x => x.type === 'numeric') || l[0];
        if (q) out.push({k:'q', id:q.id, star, pt:q.spec, v:Math.floor(Math.random()*1000)}); });
      r.steps = out; W.Pages.draw(); }));
  }
  /* The half in the address. One left part way is carried on: the website keeps it */
  function open(){ W.Stu.starting = true; go('#run'); if (half() === 'check') W.Run.start({type:'check', star}); else if (weak) { W.Run.start(weak); weak = null; } else learn(); mark(); }
  function first(){ const held = W.Run.held();
    if (ended()) return go('#result');
    if (held && held.star === star && held.type === 'improve') { W.Stu.starting = true; go('#run'); W.Run.resume(); return; }
    open(); }
  function start(){ star = at().get('star') || READY[0]; if (!READY.includes(star)) return location.replace(SITE + (/^S([1-9]|[1-7]\d|8[0-2])$/.test(star) ? '#star/' + star : '#home')); box.src = SITE; }
  $('#modeSeg').addEventListener('click', e => { const b = e.target.closest('[data-mode]'); if (!b || !W || b.getAttribute('aria-pressed') === 'true') return;
    const r = W.Run.now(); W.Run.leave(); history.replaceState(null, '', '#star=' + star + '&mode=' + b.dataset.mode); weak = r && r.type === 'improve' ? {type:'improve', star, pt:r.pt, stars:r.stars} : weak; open(); });
  $('#feedBtn').addEventListener('click', () => { const b = W && W.document.querySelector('.fbend [data-feedback]'); if (b) b.click(); });
  $('#rail').addEventListener('click', e => { if (e.target.closest('[aria-current]')) e.preventDefault(); });
  $('#toolsBtn').addEventListener('click', () => { if (!W) return; const b = W.document.querySelector(tools() ? '#ltDrawer [data-lt=close]' : '[data-act=tools]'); if (!b) return;
    if (!tools()) { document.body.classList.add('tools-open'); void box.offsetWidth; } b.click(); });      // the side list goes first, so the drawer finds room to open beside the question
  addEventListener('hashchange', () => { if (at().get('star') !== star) location.reload(); else if (W) { W.Run.leave(); open(); } });
  start();
})();
