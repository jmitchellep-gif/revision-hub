/* John, 24 Dec: an equation is always on one line, at every size, with no exceptions.
   Text with an equation in it gets the equation wrapped in .eqln, which never breaks. One that is wider than its panel is made smaller to fit. */
{ const css = document.createElement('style'); css.textContent = `.eqln{display:inline-block;white-space:nowrap;vertical-align:baseline}.ddsent .eqln .ddnw{white-space:nowrap}
.why.info .eqd{flex-wrap:nowrap;white-space:nowrap}
@media (max-width:760px){.ddsent .eqln .ddz.gap{width:auto;min-width:96px;max-width:none}}`; document.head.append(css);
  const UNIT = '(?:\\s?(?:kg|g|N|m|s|J|W|V|A|C|Ω|Hz|Pa|cm|mm|km|kJ|MJ|kW|MW|kN|kPa|mA|kΩ|h|min|minutes|hours|seconds|°C|%)(?:[²³]|/(?:kg|s²?|m[²³]?|A|C|N|cm|mm)|\\b)?(?:\\s(?:m/s²?|m|s)\\b)?)?';
  const FROM = new RegExp('(?<![^\\s(−])[−(]*\\d[\\d.,]*' + UNIT + '[)²³]* [=≈×÷+−] '), TO = new RegExp('^[−(]*\\d(?:[\\d,]|\\.(?=\\d))*' + UNIT + '[)²³]*(?=$|[\\s.,;:!?)])');
  /* brackets round an equation stay with it (not on the live Radioactivity Lab until John says yes) */
  const BR = !/radioactivity-lab(\.html)?$/.test(location.pathname);
  const BLOCK = 'p,div,li,ul,ol,table,br,svg,button,canvas,input';
  /* where the equations are in a piece of text: the sentence round the sign, without the words that lead in or follow on */
  const spans = t => { t = t.replace(/\(([^()]* = [^()]*)\)/g, '\u0001$1\u0001'); const out = [], re = /[.:;?!,](?=\s|$)|\u0001/g; let at = 0, m; const one = (i, j) => { const s = t.slice(i, j); if(!/ (=|≈) /.test(s + ' ')) return; const lead = s.match(/^\s*(?:So |Then |Look )?/)[0].length; let x = lead, y = s.trimEnd().length;
      const f = s.match(FROM), op = s.search(/ [=≈×÷+−] /); if(f && f.index + f[0].length - 3 === op) x = Math.max(x, f.index); const last = Math.max(...['=','≈','×','÷','+','−'].map(c => s.lastIndexOf(' ' + c + ' '))); if(last >= 0){ const e = s.slice(last + 3).match(TO); if(e) y = last + 3 + e[0].length; } const more = s.slice(last + 3, y).search(/\s(?:from|because|when|so|which|where|if|gives|to)\s/); if(last >= 0 && more > 0) y = last + 3 + more; if(/^[.:;?!,]/.test(t.slice(i + y))) y++; if(BR && t[i + x - 1] === '\u0001' && t[i + y] === '\u0001'){ x--; y++; } if(y - x < 75) out.push([i + x, i + y]); };
    while(m = re.exec(t)){ one(at, m.index); at = m.index + 1; } one(at, t.length); return out; };
  const glue = s => s.replace(/(\S) ([=≈→+−×÷]) (?=\S)/g, '$1\u00a0$2\u00a0').replace(/(\S) ([=≈×÷]) $/, '$1\u00a0$2\u00a0');
  const wrapRun = kids => { const t = kids.map(k => k.textContent).join(''); if(!/ [=≈] /.test(t)) return;
    for(const [i, j] of spans(t).reverse()){ let at = 0; const take = []; for(let k of kids.slice()){ const n = k.textContent.length, a = at, b = at + n; at = b; if(b < i || a > j || (n && (b === i || a === j))) continue; if(k.nodeType === 3){ if(b > j) k.splitText(j - a); if(a < i) k = k.splitText(i - a); } take.push(k); }
      while(take.length && take[0].nodeType === 1 && !take[0].textContent && !take[0].matches('.ddz')) take.shift(); if(!take.length || take.length === 1 && take[0].nodeType === 1) continue; const e = document.createElement('span'); e.className = 'eqln'; take[0].before(e); e.append(...take); } };
  const wrapText = n => { let p = n.parentElement; if(!n.isConnected || !p || !/ [=≈→+−×÷]( |$)|^[=≈→+−×÷] /.test(n.textContent) || p.closest('svg,script,style,textarea,select,.eqln,.eqd,.wl')) return;
    /* a fill-the-gap sentence keeps each piece of text in its own span: take those off so the equation can be found across the gaps */
    const d = p.closest('.ddsent'); if(d){ for(const x of [...d.children]) if(x.matches('span:not([class])')) x.replaceWith(...x.childNodes); p = d; }
    if(!p.closest('button,.tile')){ let run = []; const end = () => { if(run.length) wrapRun(run); run = []; }; for(const k of [...p.childNodes]){ if(k.nodeType === 1 && (k.matches(BLOCK) || k.querySelector(BLOCK)) && !k.matches('.ddz,.ddnw')) end(); else if(k.nodeType !== 8) run.push(k); } end(); if(n.parentElement.closest('.eqln')) return; }
    const s = glue(n.textContent); if(s !== n.textContent) n.textContent = s; };
  /* nuclides in a row, with the signs between them */
  const isN = n => n.nodeType === 1 && (n.classList.contains('nu') || (n.children.length === 1 && n.firstElementChild.classList.contains('nu') && n.childNodes.length === 1));
  const isS = n => n.nodeType === 3 ? /^[\s\u00a0+→…=−]*$/.test(n.textContent) : n.nodeType === 1 && (n.classList.contains('ar') || /^[?\d]$/.test(n.textContent.trim()));
  const wrapRow = p => { if(p.closest('.eqln,.eqd,button,.tile')) return; const kids = [...p.childNodes]; let run = [], many = 0; const end = () => { while(run.length && !isN(run[run.length - 1])) run.pop(); if(many > 1){ const e = document.createElement('span'); e.className = 'eqln'; run[0].before(e); e.append(...run); } run = []; many = 0; };
    for(const k of kids){ if(isN(k)){ run.push(k); many++; } else if(run.length && isS(k)) run.push(k); else end(); } end(); };
  const fit = () => { for(const e of document.querySelectorAll('.eqln,.eqd')){ if(!e.offsetParent && !e.getClientRects().length) continue; let b = e.parentElement; while(b && /^inline/.test(getComputedStyle(b).display)) b = b.parentElement; if(!b) continue;
      e.style.zoom = ''; const c = getComputedStyle(b), room = b.clientWidth - parseFloat(c.paddingLeft) - parseFloat(c.paddingRight), w = e.classList.contains('eqd') ? Math.max(e.scrollWidth, [...e.childNodes].reduce((a, n) => { const g = document.createRange(); g.selectNode(n); return a + g.getBoundingClientRect().width; }, 0) + 8*Math.max(0, e.children.length - 1) + 20) : e.offsetWidth;
      if(room > 60 && w > room + .5) e.style.zoom = Math.max(.6, Math.floor(room/w*100)/100); } };
  let soon = 0; const later = () => { if(!soon) soon = requestAnimationFrame(() => { soon = 0; fit(); }); };
  const run = roots => { let any = false; for(const r of roots){ if(!r.isConnected) continue; const el = r.nodeType === 1 ? r : r.parentElement; if(!el || el.closest('svg,.eqln')) continue;
      const w = document.createTreeWalker(r.nodeType === 1 ? r : el, NodeFilter.SHOW_TEXT), T = []; let n; while(n = w.nextNode()) T.push(n); T.forEach(wrapText);
      const rows = new Set([...el.querySelectorAll('.nu')].map(x => isN(x.parentElement) ? x.parentElement.parentElement : x.parentElement)); rows.forEach(wrapRow); any = any || !!(el.querySelector('.eqln,.eqd') || el.closest('.eqd')); }
    if(any){ fit(); later(); } };
  const ob = new MutationObserver(ms => { ob.disconnect(); try { run(new Set(ms.flatMap(m => m.type === 'childList' ? [...m.addedNodes] : [m.target]))); } finally { watch(); } });
  const watch = () => ob.observe(document.body, {childList:true, subtree:true, characterData:true}); run([document.body]); watch(); addEventListener('resize', later); addEventListener('load', later); }
