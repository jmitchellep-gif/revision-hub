/* The mind map on the Topic notes page: ideas as small pictures round the topic, joined by branches and by arrows that say how one idea affects another, with the notes of one idea beside it.
   One entry for each topic in MIND_MAPS (mind-forces.js): h, by route = its height; name = the topic in the middle, split at |; ideas = {star: {at: [x, row], c: colour group, n: short name, p: picture}};
   branches = [from, to, words, side, longer words] and links = the same, where 'top' is the topic itself; words split at | (level lines: one part above the line, one below), side l or r = beside the line, down = under it, a number = moved that far across, longer words = for the narrow list; 'top' last = the arrow comes in from above.
   Pointing at an idea shows its notes in the panel and picks out what it is joined to; pressing it keeps them there. learn.js fills the panel. On a narrow screen the ideas run down the page in their groups and open their notes in the pop-up. */
window.MIND_MAPS=window.MIND_MAPS||{};
/* The parts that the pictures share. A picture is 112 by 72: ink = var(--lt-ink), the group's colour = var(--c).
   ax = axes, ar = an arrow (class mm-c = in the group's colour), tx = words, car, wave = a wave from x to X with its middle at y, dots = particles, lamp = a lamp symbol, big = an equation at the top. */
window.MIND_PIC=(()=>{
const ax='<path class="mm-x" d="M20 8V60H94"/>',ar=(x1,y1,x2,y2,c='')=>{const a=Math.atan2(y2-y1,x2-x1),p=(d,s)=>`${(x2-d*Math.cos(a)+s*Math.sin(a)).toFixed(1)} ${(y2-d*Math.sin(a)-s*Math.cos(a)).toFixed(1)}`;return`<path class="mm-ar ${c}" d="M${x1} ${y1}L${p(6,0)}"/><path class="mm-hd ${c}" d="M${x2} ${y2}L${p(9,5)}L${p(9,-5)}Z"/>`},tx=(x,y,t,c='',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${t}</text>`;
const car=(x,y)=>`<g transform="translate(${x} ${y})"><path class="mm-f" d="M0 14V9q0-2 3-2l6-1 6-6h14l8 7q5 0 5 3v4z"/><circle class="mm-s" cx="10" cy="15" r="4"/><circle class="mm-s" cx="32" cy="15" r="4"/></g>`;
const wave=(x,X,y,amp,len,c='mm-g')=>{let d='';for(let i=x;i<=X;i+=2)d+=(d?'L':'M')+i+' '+(y-amp*Math.sin((i-x)/len*2*Math.PI)).toFixed(1);return`<path class="${c}" d="${d}"/>`};
const dots=(l,r=4,c='mm-f')=>l.map(([x,y])=>`<circle class="${c}" cx="${x}" cy="${y}" r="${r}"/>`).join('');
const lamp=(x,y,r=9)=>{const k=r*.7;return`<circle class="mm-f" cx="${x}" cy="${y}" r="${r}"/><path class="mm-x" d="M${x-k} ${y-k}L${x+k} ${y+k}M${x+k} ${y-k}L${x-k} ${y+k}"/>`};
const big=t=>tx(56,26,t,'mm-big');
return{ax,ar,tx,car,wave,dots,lamp,big}})();
window.MindMap=(()=>{
const Y0=[0,30,159,288,417],NAME=22,PANEL=316,GAP=20;
let big=1,TW=88,TH=57;      // the size of a picture; bigger on a tall window
const nb=s=>s.replace(/ ([=×]) /g,'\u00a0$1\u00a0');
const on=(m,l)=>l.filter(([a,b])=>(a==='top'||m.has(a))&&m.has(b));
/** Where a line leaves an idea: the side that faces the other one. Its name hangs under the picture, so down starts below that. across = always leave sideways. */
function side(a,b,across){const dx=b.x-a.x,dy=b.y-a.y,g=Math.sign(dx);if(!dx)return dy>0?[a.x,a.y+(a.top?18+35*big+20*(a.lines-1):TH/2+NAME),0,1]:[a.x,a.y-(a.top?10+34*big:TH/2),0,-1];
 if(!dy)return[a.x+g*(a.top?11+37*big:TW/2),a.y,g,0];
 if(a.top)return[a.x+g*42*big,a.y-18*big,g,0];
 if(b.top||across)return[a.x+g*TW/2,a.y+(dy>0?1:-1)*15,g,0];
 return dy>0?[a.x+g*34,a.y+TH/2+NAME,0,1]:[a.x+g*TW/2,a.y-20,g,0]}
function line(a,b,across,top){const[x,y,u,v]=side(a,b,across),[X2,Y2,p,q]=top?[b.x+Math.sign(a.x-b.x)*TW*.3,b.y-TH/2,0,-1]:side(b,a,across),k=Math.max(18,Math.hypot(X2-x,Y2-y)*.38),flat=Math.min(k,Math.max(18,Math.abs(X2-x)*.62)),m=u?flat:k,n=p?flat:k;      // a sideways end bends no further than the gap, or the line bulges
 return{d:`M${x} ${y}C${x+u*m} ${y+v*m} ${X2+p*n} ${Y2+q*n} ${X2} ${Y2}`,mx:(x+X2)/2+(u*m+p*n)*.375,my:(y+Y2)/2+(v*m+q*n)*.375}}
/** The map as HTML, W by H. The positions in the data are for a map 780 wide; they spread out to fill the space there is, while the pictures and words keep their size.
   i(star) = the number of its notes, art = the picture in the middle. */
function draw(M,o,W,H){const m=new Set(o.stars),h0=M.h[LK_ROUTE]||M.h.all,sx=x=>82+(x-82)*(W-164)/616,sy=r=>TH/2+2+(Y0[r]-30)*(H-TH-26)/(h0-83),CX=sx(390),
  pos=s=>s==='top'?{x:CX,y:sy(2),top:1,lines:M.name.split('|').length}:{x:sx(M.ideas[s].at[0]),y:sy(M.ideas[s].at[1])};let svg='',words='';
 const add=(l,link)=>on(m,l).forEach(([a,b,w,at,,top])=>{const A=pos(a),B=pos(b),L=line(A,B,!link,top),c=`--c:var(--mind-${M.ideas[b].c})`;
  svg+=`<path class="${link?'mm-k':a==='top'?'mm-t':'mm-b'}" data-a="${a}" data-b="${b}" d="${L.d}"${link?' marker-end="url(#mmA)"':` style="${c}"`}/>`;
  if(w)words+=`<span class="mm-w${link?' mm-wk':''}${a==='top'?' mm-g1':''}${at&&!+at?' mm-'+at:A.y!==B.y?'':w.includes('|')?' mm-over':' mm-up'}" data-a="${a}" data-b="${b}" style="left:${L.mx+(+at||0)+(at==='down'?Math.sign(CX-B.x)*5:at==='l'&&A.x!==B.x?-20:0)}px;top:${L.my+(A.x===B.x||A.y===B.y?0:at==='l'?8:link?-12:1)}px;${link?'':c}">${w.split('|').map(nb).join('<br>')}</span>`});
 add(M.branches,0);add(M.links,1);
 const order=[...o.stars].sort((a,b)=>pos(a).y-pos(b).y||pos(a).x-pos(b).x);
 return`<svg viewBox="0 0 ${W} ${H}" aria-hidden="true"><defs><marker id="mmA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L10 5L0 10z"/></marker></defs>${svg}</svg>${words}
<div class="mm-hub" style="left:${CX}px;top:${sy(2)}px"><img src="${o.art}" alt=""><b>${M.name.replace('|','<br>')}</b></div>${order.map(s=>{const d=M.ideas[s],p=pos(s);return`<button class="mm-i" data-n="${o.i(s)}" data-s="${s}" aria-pressed="false" style="--c:var(--mind-${d.c});left:${p.x}px;top:${p.y-TH/2}px"><svg viewBox="0 0 112 72" aria-hidden="true">${d.p}</svg><b>${nb(d.n)}</b></button>`}).join('')}`}
/** The same ideas for a narrow screen: each group down a coloured line, with what each idea leads to under its name. */
function list(M,o){const m=new Set(o.stars),all=on(m,[...M.branches,...M.links]).filter(([a,,w])=>a!=='top'&&w);
 return`<div class="mm-list"><div class="mm-hub"><img src="${o.art}" alt=""><b>${M.name.replace('|',' ')}</b></div><div class="mm-cols">${M.groups.map(([c,name])=>{const l=o.stars.filter(s=>M.ideas[s].c===c);return l.length?`<section style="--c:var(--mind-${c})"><h2>${name}</h2>${l.map(s=>{const d=M.ideas[s];return`<button class="mm-i" data-n="${o.i(s)}" data-s="${s}" aria-haspopup="dialog"><svg viewBox="0 0 112 72" aria-hidden="true">${d.p}</svg><span><b>${nb(d.n)}</b>${all.filter(x=>x[0]===s).map(([,b,w,,say])=>`<small><i aria-hidden="true">→</i> <em>${nb(M.ideas[b].n)}:</em> ${nb(say||w.replace(/\|/g,' '))}</small>`).join('')}</span></button>`}).join('')}</section>`:''}).join('')}</div><div class="mm-go">${o.button}</div></div>`}
const shell='<div class="mm"><div class="mm-in"></div><aside class="mm-n" aria-label="Notes"></aside></div>';
/** Draws the map to fill the window, with the notes beside it, and draws it again when the window changes.
   o.fill(star, panel) puts the notes of an idea in the panel; o.kept = the idea pressed last; o.keep(star) remembers it. */
function live(M,o){const box=document.querySelector('.mm');if(!box)return;const b=box.firstElementChild,panel=box.lastElementChild;let ideas=[],shown='',kept=o.kept,at=0,wait,size='',wd=0;
 const body=()=>panel.querySelector('.l-body'),
 joined=(s,c)=>{const near=new Set([s]);b.querySelectorAll('[data-a]').forEach(e=>{const y=s&&(e.dataset.a===s||e.dataset.b===s);e.classList.toggle(c,!!y);if(y){near.add(e.dataset.a);near.add(e.dataset.b)}});return near},
 light=s=>{const near=joined(s,'mm-y');b.classList.toggle('mm-on',!!s);ideas.forEach(e=>e.classList.toggle('mm-y',near.has(e.dataset.s)))},
 notes=s=>{if(s===shown)return;if(shown===kept&&body())at=body().scrollTop;shown=s;panel.style.setProperty('--c',`var(--mind-${M.ideas[s].c})`);o.fill(s,panel);if(s===kept)body().scrollTop=at},
 point=(s,ms)=>{clearTimeout(wait);wait=setTimeout(()=>{if(!b.isConnected)return;light(s);notes(s||kept)},ms)},
 mark=()=>{joined(kept,'mm-kept');ideas.forEach(e=>e.setAttribute('aria-pressed',e.dataset.s===kept))},
 keep=s=>{if(s!==kept)at=0;if(s!==shown)kept='';notes(s);kept=s;o.keep(s);mark()};
 again=()=>{if(!box.isConnected)return;const w=box.clientWidth,h0=M.h[LK_ROUTE]||M.h.all,h=Math.max(h0,innerHeight-box.getBoundingClientRect().top-scrollY-16),p=Math.max(PANEL,Math.min(460,w*.29)),mw=w-p-GAP;if(size===w+' '+h)return;size=w+' '+h;
  const k=Math.max(1,Math.min(mw/900,h/(h0+50),1.35)),H=Math.min(h/k,Math.max(h0*1.45,590)),focus=b.contains(document.activeElement)?document.activeElement.dataset.s:'';
  big=1+Math.max(0,Math.min(1,(H/h0-1.05)/.35,(mw/k-780)/120))*.28;TW=88*big;TH=57*big;
  box.style.height=h+'px';panel.style.left=mw+GAP+'px';b.style.cssText=`width:${mw/k}px;height:${H}px;top:${(h-H*k)/2}px;transform:scale(${k});--big:${big}`;b.innerHTML=draw(M,o,mw/k,H);
  ideas=[...b.querySelectorAll('.mm-i')];
  // a short wait, so ideas the pointer only crosses on its way don't flash past; a longer one on leaving, to reach the next idea
  ideas.forEach(e=>{const s=e.dataset.s;e.onpointerenter=v=>{if(v.pointerType==='mouse')point(s,130)};e.onpointerleave=v=>{if(v.pointerType==='mouse')point(b.querySelector('.mm-i:focus-visible')?.dataset.s||'',250)};
   e.onfocus=()=>e.matches(':focus-visible')&&point(s,0);e.onblur=v=>panel.contains(v.relatedTarget)?light(''):point('',0);e.onclick=()=>{clearTimeout(wait);keep(s)}});
  if(focus)b.querySelector(`[data-s="${focus}"]`)?.focus({preventScroll:true});
  if(shown){mark();if(wd!==p){const y=body().scrollTop;o.fill(shown,panel);body().scrollTop=y}}wd=p};
 again();keep(o.stars.includes(kept)?kept:o.first)}
const wide=()=>innerWidth>=1176;let was=wide(),again=()=>{};
addEventListener('resize',()=>{if(was!==wide()){was=wide();const d=document.querySelector('#note');if(d?.open)d.close();if(document.querySelector('.mm,.mm-list'))Learn.open()}again()});
return{html:(M,o)=>wide()?shell:list(M,o),live}})();
