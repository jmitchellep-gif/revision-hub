/* The mind map on the Topic notes page: ideas as small pictures round the topic, joined by branches and by arrows that say how one idea affects another.
   One entry for each topic in MIND_MAPS (mind-forces.js): h, by route = its height; ideas = {star: {at: [column, row], c: colour group, n: short name, p: picture}};
   branches = [from, to, words] and links = [from, to, words], where 'top' is the topic itself; words split at | (level lines: one part above the line, one below), then l or r = beside the line, then other words for the narrow list; name = the topic in the middle; try = where the button goes. The page sizes it to fit the window.
   An idea opens its notes (learn.js). Pointing at an idea picks out what it is joined to. On a narrow screen the same ideas run down the page in their groups. */
window.MIND_MAPS=window.MIND_MAPS||{};
window.MindMap=(()=>{
const W=1070,X=[0,95,315,535,755,975],Y=[0,46,196,370,520],TW=112,TH=72,NAME=24;
const nb=s=>s.replace(/ ([=×]) /g,'\u00a0$1\u00a0');
const on=(m,l)=>l.filter(([a,b])=>(a==='top'||m.has(a))&&m.has(b));
/** Where a line leaves an idea: the side that faces the other one. Its name hangs under the picture, so down starts below that. across = always leave sideways. */
function side(a,b,across){const dx=b.x-a.x,dy=b.y-a.y,g=Math.sign(dx);if(!dx)return dy>0?[a.x,a.y+(a.top?74:TH/2+NAME),0,1]:[a.x,a.y-(a.top?56:TH/2),0,-1];
 if(!dy)return[a.x+g*(a.top?62:TW/2),a.y,g,0];
 if(a.top)return[a.x+g*52,a.y-22,g,0];
 if(b.top||across)return[a.x+g*TW/2,a.y+(dy>0?1:-1)*20,g,0];
 return dy>0?[a.x+g*45,a.y+TH/2+NAME,0,1]:[a.x+g*TW/2,a.y-26,g,0]}
function line(a,b,across){const[x,y,u,v]=side(a,b,across),[X2,Y2,p,q]=side(b,a,across),k=Math.max(18,Math.hypot(X2-x,Y2-y)*.38);
 return{d:`M${x} ${y}C${x+u*k} ${y+v*k} ${X2+p*k} ${Y2+q*k} ${X2} ${Y2}`,mx:(x+X2)/2+(u+p)*k*.375,my:(y+Y2)/2+(v+q)*k*.375}}
/** The whole map as HTML. i(star) = the number of its notes, art = the picture in the middle, button = the main button. */
function draw(M,o){const m=new Set(o.stars),pos=s=>s==='top'?{x:X[3],y:Y[2],top:1}:{x:X[M.ideas[s].at[0]],y:Y[M.ideas[s].at[1]]},h=M.h[LK_ROUTE]||M.h.all;let svg='',words='';
 const add=(l,link)=>on(m,l).forEach(([a,b,w,at])=>{const A=pos(a),B=pos(b),L=line(A,B,!link),c=`--c:var(--mind-${M.ideas[b].c})`;
  svg+=`<path class="${link?'mm-k':a==='top'?'mm-t':'mm-b'}" data-a="${a}" data-b="${b}" d="${L.d}"${link?' marker-end="url(#mmA)"':` style="${c}"`}/>`;
  if(w)words+=`<span class="mm-w${link?' mm-wk':''}${a==='top'?' mm-g1':''}${at?' mm-'+at:A.y===B.y?' mm-over':' mm-on2'}" data-a="${a}" data-b="${b}" style="left:${L.mx}px;top:${L.my+(A.x===B.x||A.y===B.y?0:link?-12:1)}px;${link?'':c}">${w.split('|').map(nb).join('<br>')}</span>`});
 add(M.branches,0);add(M.links,1);
 const T=M.try[LK_ROUTE]||M.try.all,order=[...o.stars].sort((a,b)=>pos(a).y-pos(b).y||pos(a).x-pos(b).x);
 return`<div class="mm" data-h="${h}"><div class="mm-in" style="height:${h}px;width:${W}px"><svg viewBox="0 0 ${W} ${h}" aria-hidden="true"><defs><marker id="mmA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L10 5L0 10z"/></marker></defs>${svg}</svg>${words}
<div class="mm-hub" style="left:${X[3]}px;top:${Y[2]}px"><img src="${o.art}" alt=""><b>${M.name}</b></div>${order.map(s=>{const d=M.ideas[s],p=pos(s);return`<button class="mm-i" data-n="${o.i(s)}" data-s="${s}" aria-haspopup="dialog" style="--c:var(--mind-${d.c});left:${p.x}px;top:${p.y-TH/2}px"><svg viewBox="0 0 ${TW} ${TH}" aria-hidden="true">${d.p}</svg><b>${nb(d.n)}</b></button>`}).join('')}
<div class="mm-go" style="left:${T[0]}px;top:${T[1]}px">${o.button}</div></div></div>`}
/** The same ideas for a narrow screen: each group down a coloured line, with what each idea leads to under its name. */
function list(M,o){const m=new Set(o.stars),all=on(m,[...M.branches,...M.links]).filter(([a,,w])=>a!=='top'&&w);
 return`<div class="mm-list"><div class="mm-hub"><img src="${o.art}" alt=""><b>${M.name}</b></div><div class="mm-cols">${M.groups.map(([c,name])=>{const l=o.stars.filter(s=>M.ideas[s].c===c);return l.length?`<section style="--c:var(--mind-${c})"><h2>${name}</h2>${l.map(s=>{const d=M.ideas[s];return`<button class="mm-i" data-n="${o.i(s)}" data-s="${s}" aria-haspopup="dialog"><svg viewBox="0 0 ${TW} ${TH}" aria-hidden="true">${d.p}</svg><span><b>${nb(d.n)}</b>${all.filter(x=>x[0]===s).map(([,b,w,,say])=>`<small><i aria-hidden="true">→</i> <em>${nb(M.ideas[b].n)}:</em> ${nb(say||w.replace(/\|/g,' '))}</small>`).join('')}</span></button>`}).join('')}</section>`:''}).join('')}</div><div class="mm-go">${o.button}</div></div>`}
/** Size the map to the window, and pick out the ideas joined to the one pointed at. */
function fit(){const b=document.querySelector('.mm');if(!b)return;const n=b.firstElementChild,h=+b.dataset.h,w=b.clientWidth,room=innerHeight-b.getBoundingClientRect().top-scrollY-18,k=Math.min(w/W,Math.max(1,room/h),1.3);n.style.transform=`scale(${k})`;n.style.left=(w-W*k)/2+'px';b.style.height=h*k+'px'}
function live(){fit();const b=document.querySelector('.mm-in');if(!b)return;
 const show=s=>{const near=new Set([s]);b.classList.toggle('mm-on',!!s);b.querySelectorAll('[data-a]').forEach(e=>{const y=s&&(e.dataset.a===s||e.dataset.b===s);e.classList.toggle('mm-y',!!y);if(y){near.add(e.dataset.a);near.add(e.dataset.b)}});b.querySelectorAll('.mm-i').forEach(e=>e.classList.toggle('mm-y',near.has(e.dataset.s)))};
 b.querySelectorAll('.mm-i').forEach(e=>{e.onmouseenter=()=>show(e.dataset.s);e.onfocus=()=>e.matches(':focus-visible')&&show(e.dataset.s);e.onmouseleave=e.onblur=()=>show(b.querySelector('.mm-i:focus-visible')?.dataset.s||'')})}
const wide=()=>innerWidth>=1176;let was=wide();
addEventListener('resize',()=>{if(was!==wide()){was=wide();if(document.querySelector('.mm,.mm-list'))Learn.open()}fit()});
return{html:(M,o)=>wide()?draw(M,o):list(M,o),live}})();
