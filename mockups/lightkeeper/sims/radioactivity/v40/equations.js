/* John, 24 Dec: an equation is always on one line, at every size, with no exceptions.
   Text with an equation in it gets the equation wrapped in .eqln, which never breaks. One that is wider than its panel is made smaller to fit. */
{ const css = document.createElement('style'); css.textContent = `.eqln{display:inline-block;white-space:nowrap;vertical-align:baseline}.ddsent .eqln .ddnw{white-space:nowrap}
.why.info .eqd{flex-wrap:nowrap;white-space:nowrap}
@media (max-width:760px){.ddsent .eqln .ddz.gap{width:auto;min-width:96px;max-width:none}}`; document.head.append(css);
  const OP = /[^\s] [=→≈+−×÷] [^\s]/, SKIP = 'button,.tile,svg,script,style,textarea,select,.eqln,.eqd,.ddsent,.wl';
  /* in running text the equation is the part of the sentence round its sign: "Corrected = count rate − background" */
  const parts = t => t.split(/((?:^|(?<=[.:;?!,)]\s))[^.:;?!]*? (?:=|≈) (?:[^.:;?!,]|[.,](?=\d))+)/);
  const wrapText = n => { const t = n.textContent; if(!OP.test(t)) return; const p = n.parentElement; if(!p || p.closest('svg,script,style,textarea,select,.eqln,.eqd,.wl')) return;
    if(!/ (=|≈) /.test(t) || p.closest(SKIP)){ const s = t.replace(/(\S) ([=≈→+−×÷]) (?=\S)/g, '$1\u00a0$2\u00a0'); if(s !== t) n.textContent = s; return; }
    const f = document.createDocumentFragment(); for(const s of parts(t)){ if(!s) continue; if(/ (=|≈) /.test(s) && s.length < 75){ const [, a, b, c] = s.match(/^(\s*(?:So |Then |Look )?)([\s\S]*?)(\s*)$/); if(a) f.append(a); const e = document.createElement('span'); e.className = 'eqln'; e.textContent = b; f.append(e); if(c) f.append(c); } else f.append(s); } n.replaceWith(f); };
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
