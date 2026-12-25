/* The mind map on the Topic notes page: ideas as small pictures round the topic, joined by branches and by arrows that say how one idea affects another, with the notes of one idea beside it.
   One entry for each topic in MIND_MAPS (mind-forces.js): h, by route = its height; name = the topic in the middle; ideas = {star: {at: [x, row], c: colour group, n: short name, p: picture}};
   branches = [from, to, words, side, longer words] and links = the same, where 'top' is the topic itself; words split at | (level lines: one part above the line, one below), side l or r = beside the line, down = under it, a number = moved that far across, longer words = for the narrow list.
   Pointing at an idea shows its notes in the panel and picks out what it is joined to; pressing it keeps them there. learn.js fills the panel. On a narrow screen the ideas run down the page in their groups and open their notes in the pop-up. */
window.MIND_MAPS=window.MIND_MAPS||{};
window.MindMap=(()=>{
const W=780,CX=390,Y=[0,30,159,288,417],TW=88,TH=57,NAME=22,PANEL=316,GAP=20;
const nb=s=>s.replace(/ ([=×]) /g,'\u00a0$1\u00a0');
const on=(m,l)=>l.filter(([a,b])=>(a==='top'||m.has(a))&&m.has(b));
/** Where a line leaves an idea: the side that faces the other one. Its name hangs under the picture, so down starts below that. across = always leave sideways. */
function side(a,b,across){const dx=b.x-a.x,dy=b.y-a.y,g=Math.sign(dx);if(!dx)return dy>0?[a.x,a.y+(a.top?50:TH/2+NAME),0,1]:[a.x,a.y-(a.top?44:TH/2),0,-1];
 if(!dy)return[a.x+g*(a.top?48:TW/2),a.y,g,0];
 if(a.top)return[a.x+g*42,a.y-18,g,0];
 if(b.top||across)return[a.x+g*TW/2,a.y+(dy>0?1:-1)*15,g,0];
 return dy>0?[a.x+g*34,a.y+TH/2+NAME,0,1]:[a.x+g*TW/2,a.y-20,g,0]}
function line(a,b,across){const[x,y,u,v]=side(a,b,across),[X2,Y2,p,q]=side(b,a,across),k=Math.max(18,Math.hypot(X2-x,Y2-y)*.38);
 return{d:`M${x} ${y}C${x+u*k} ${y+v*k} ${X2+p*k} ${Y2+q*k} ${X2} ${Y2}`,mx:(x+X2)/2+(u+p)*k*.375,my:(y+Y2)/2+(v+q)*k*.375}}
/** The whole map as HTML. i(star) = the number of its notes, art = the picture in the middle, button = the main button. */
function draw(M,o){const m=new Set(o.stars),pos=s=>s==='top'?{x:CX,y:Y[2],top:1}:{x:M.ideas[s].at[0],y:Y[M.ideas[s].at[1]]},h=M.h[LK_ROUTE]||M.h.all;let svg='',words='';
 const add=(l,link)=>on(m,l).forEach(([a,b,w,at])=>{const A=pos(a),B=pos(b),L=line(A,B,!link),c=`--c:var(--mind-${M.ideas[b].c})`;
  svg+=`<path class="${link?'mm-k':a==='top'?'mm-t':'mm-b'}" data-a="${a}" data-b="${b}" d="${L.d}"${link?' marker-end="url(#mmA)"':` style="${c}"`}/>`;
  if(w)words+=`<span class="mm-w${link?' mm-wk':''}${a==='top'?' mm-g1':''}${at&&!+at?' mm-'+at:A.y!==B.y?'':w.includes('|')?' mm-over':' mm-up'}" data-a="${a}" data-b="${b}" style="left:${L.mx+(+at||0)+(at==='down'?Math.sign(CX-B.x)*5:0)}px;top:${L.my+(A.x===B.x||A.y===B.y?0:link?-12:1)}px;${link?'':c}">${w.split('|').map(nb).join('<br>')}</span>`});
 add(M.branches,0);add(M.links,1);
 const order=[...o.stars].sort((a,b)=>pos(a).y-pos(b).y||pos(a).x-pos(b).x);
 return`<div class="mm" data-h="${h}"><div class="mm-in" style="height:${h}px;width:${W}px"><svg viewBox="0 0 ${W} ${h}" aria-hidden="true"><defs><marker id="mmA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L10 5L0 10z"/></marker></defs>${svg}</svg>${words}
<div class="mm-hub" style="left:${CX}px;top:${Y[2]}px"><img src="${o.art}" alt=""><b>${M.name}</b></div>${order.map(s=>{const d=M.ideas[s],p=pos(s);return`<button class="mm-i" data-n="${o.i(s)}" data-s="${s}" aria-pressed="false" style="--c:var(--mind-${d.c});left:${p.x}px;top:${p.y-TH/2}px"><svg viewBox="0 0 112 72" aria-hidden="true">${d.p}</svg><b>${nb(d.n)}</b></button>`}).join('')}</div><aside class="mm-n" aria-label="Notes"></aside></div>`}
/** The same ideas for a narrow screen: each group down a coloured line, with what each idea leads to under its name. */
function list(M,o){const m=new Set(o.stars),all=on(m,[...M.branches,...M.links]).filter(([a,,w])=>a!=='top'&&w);
 return`<div class="mm-list"><div class="mm-hub"><img src="${o.art}" alt=""><b>${M.name}</b></div><div class="mm-cols">${M.groups.map(([c,name])=>{const l=o.stars.filter(s=>M.ideas[s].c===c);return l.length?`<section style="--c:var(--mind-${c})"><h2>${name}</h2>${l.map(s=>{const d=M.ideas[s];return`<button class="mm-i" data-n="${o.i(s)}" data-s="${s}" aria-haspopup="dialog"><svg viewBox="0 0 112 72" aria-hidden="true">${d.p}</svg><span><b>${nb(d.n)}</b>${all.filter(x=>x[0]===s).map(([,b,w,,say])=>`<small><i aria-hidden="true">→</i> <em>${nb(M.ideas[b].n)}:</em> ${nb(say||w.replace(/\|/g,' '))}</small>`).join('')}</span></button>`}).join('')}</section>`:''}).join('')}</div><div class="mm-go">${o.button}</div></div>`}
/** Size the map to the window; the notes take the rest of the width, and are as tall as the window allows. */
function fit(){const b=document.querySelector('.mm');if(!b)return;const n=b.firstElementChild,p=b.lastElementChild,h=+b.dataset.h,w=b.clientWidth,room=innerHeight-b.getBoundingClientRect().top-scrollY-20,k=Math.max(1,Math.min(room/h,(w-GAP-Math.max(PANEL,w*.31))/W));
 n.style.transform=`scale(${k})`;b.style.height=Math.max(room,h)+'px';n.style.top=Math.max(0,(Math.max(room,h)-h*k)/2)+'px';p.style.left=W*k+GAP+'px'}
/** o.fill(star, panel) puts the notes of an idea in the panel; o.kept = the idea pressed last; o.keep(star) remembers it. */
function live(o){fit();const b=document.querySelector('.mm-in');if(!b)return;const panel=b.nextElementSibling,ideas=[...b.querySelectorAll('.mm-i')];let shown='',kept=o.kept,at=0,wait,wd=panel.clientWidth;
 again=()=>{if(!b.isConnected||panel.clientWidth===wd)return;wd=panel.clientWidth;const y=panel.querySelector('.l-body').scrollTop;o.fill(shown,panel);panel.querySelector('.l-body').scrollTop=y};
 const light=s=>{const near=new Set([s]);b.classList.toggle('mm-on',!!s);b.querySelectorAll('[data-a]').forEach(e=>{const y=s&&(e.dataset.a===s||e.dataset.b===s);e.classList.toggle('mm-y',!!y);if(y){near.add(e.dataset.a);near.add(e.dataset.b)}});ideas.forEach(e=>e.classList.toggle('mm-y',near.has(e.dataset.s)))},
 notes=s=>{if(s===shown)return;const y=()=>panel.querySelector('.l-body');if(shown===kept&&y())at=y().scrollTop;shown=s;panel.style.setProperty('--c',ideas.find(e=>e.dataset.s===s).style.getPropertyValue('--c'));o.fill(s,panel);if(s===kept&&y())y().scrollTop=at},
 point=(s,ms)=>{clearTimeout(wait);wait=setTimeout(()=>{if(!b.isConnected)return;light(s);notes(s||kept)},ms)},
 keep=s=>{if(s!==kept)at=0;const same=s===shown;if(!same)kept='';notes(s);kept=s;o.keep(s);ideas.forEach(e=>e.setAttribute('aria-pressed',e.dataset.s===s))};
 // a short wait, so ideas the pointer only crosses on its way don't flash past; a longer one on leaving, to reach the next idea
 ideas.forEach(e=>{const s=e.dataset.s;e.onpointerenter=v=>{if(v.pointerType==='mouse')point(s,130)};e.onpointerleave=v=>{if(v.pointerType==='mouse')point(b.querySelector('.mm-i:focus-visible')?.dataset.s||'',250)};
  e.onfocus=()=>e.matches(':focus-visible')&&point(s,0);e.onblur=v=>panel.contains(v.relatedTarget)?light(''):point('',0);e.onclick=()=>{clearTimeout(wait);keep(s)}});
 keep(ideas.some(e=>e.dataset.s===kept)?kept:o.first)}
const wide=()=>innerWidth>=1176;let was=wide(),again=()=>{};
addEventListener('resize',()=>{if(was!==wide()){was=wide();const d=document.querySelector('#note');if(d?.open)d.close();if(document.querySelector('.mm,.mm-list'))Learn.open()}fit();again()});
return{html:(M,o)=>wide()?draw(M,o):list(M,o),live}})();
