/* Round 2 shared layer: expedition choices, near-miss goals, unlock moment, fog teasers, demo "pass a quiz". Needs common.js first. */
(function(){
const {P,TOP,TECH,OV,tier,due,lit,pct,unlock,esc}=K;
const TEASE=["a pair of moons locked in a tug of war","a storm world crackling with lightning","a ringed ocean world that sings","a sun-scorched furnace world","a frozen world with ice geysers","a world wrapped in aurora","a nebula glowing from inside","something at the very edge of the universe"];
const ROUND2=[["r2-a-living-galaxy.html","A Living galaxy"],["r2-b-deep-field.html","B Deep-field frontier"],["r2-c-planet-hopper.html","C Planet hopper"],["r2-d-nebula-galaxy.html","D Nebula galaxy"]];
let o;
function shell(opt){o=opt;const here=location.pathname.split("/").pop();
 document.body.insertAdjacentHTML("afterbegin",`<header class="hd"><h1>${esc(o.title)}<small>${esc(o.sub)}</small></h1><span class="nv" style="display:flex;gap:6px;flex-wrap:wrap"><a class="btn" href="index.html#round2">← Brainstorm</a>${ROUND2.map(m=>`<a class="btn ${m[0]===here?"sel":""}" href="${m[0]}">${m[1]}</a>`).join("")}</span></header>`);
 const v=document.getElementById("v2"),hd=document.querySelector(".hd"),fitTop=()=>v.style.top=hd.offsetHeight+"px";fitTop();new ResizeObserver(fitTop).observe(hd);
 v.insertAdjacentHTML("beforeend",`<div class="hud" id="hud"></div><div class="toast2" id="tst"></div>
 <div class="exp"><h2>Choose your next expedition</h2><div class="cards" id="cards"></div></div>
 <aside class="pn" id="pn" aria-live="polite"><button class="x" id="px" aria-label="Close">×</button><div id="pnc"></div></aside>`);
 document.body.insertAdjacentHTML("beforeend",`<div class="cer" id="cer" role="dialog" aria-modal="true"><div class="box" id="cerb"></div></div>`);
 document.getElementById("px").onclick=close;
 document.getElementById("cards").onclick=e=>{const c=e.target.closest(".ec");if(c)go(c.dataset.k,c.dataset.v)};
 refresh()}
function techLeft(x){const u=unlock(x);return u.mk?0:u.of-u.n}
function expeditions(){const out=[];const d=P.find(p=>due(p));
 // 1 nearest unlock (near miss)
 const near=TECH.filter(x=>!unlock(x).mk&&unlock(x).n>0).sort((a,b)=>techLeft(a)-techLeft(b))[0];
 if(near){const u=unlock(near),T=TOP[near.t-1];out.push({k:"tech",v:near.id,c:T.c,kk:T.s+" · so close",t:`${u.of-u.n} more star${u.of-u.n>1?"s":""} to unlock ${near.n}`,rw:near.fx||near.d,f:u.n/u.of})}
 if(d){const T=TOP[d.ti];out.push({k:"pt",v:d.id,c:"#ffb347",kk:"Rescue mission",t:`${d.id} is fading. Review it to keep ${T.s} bright`,rw:d.k,f:.7})}
 const fog=TOP.map((T,i)=>({T,i})).filter(x=>!pct(x.T.pts))[0];
 if(fog)out.push({k:"fog",v:fog.i,c:fog.T.c,kk:"Uncharted",t:`Explore ${fog.T.s}`,rw:`Scanners pick up ${TEASE[fog.i]}. Prove one spec point to reveal it.`,f:0});
 return out.slice(0,3)}
function refresh(){const n=P.filter(p=>lit(p)).length;
 document.getElementById("hud").innerHTML=`<b>${n}</b> <span class="note">of ${P.length} stars lit</span><div class="bar"><span style="width:${100*n/P.length}%;background:linear-gradient(90deg,#6fc8ff,#ffc94a)"></span></div>`;
 document.getElementById("cards").innerHTML=expeditions().map((e,i)=>`<button class="ec" data-k="${e.k}" data-v="${e.v}"><span class="kk" style="color:${e.c}">${esc(e.kk)}</span><b>${esc(e.t)}</b><span class="rw">${esc(e.rw)}</span><div class="bar"><span style="width:${e.f*100}%;background:${e.c}"></span></div><span class="btn ${i?"":"gold"}" style="align-self:flex-start;margin-top:6px;min-height:34px">${i?"Go here":"Start this one"}</span></button>`).join("");
 o.render()}
function go(k,v){if(k==="pt")return openPoint(v);if(k==="fog")return openTopic(+v);
 const x=TECH.find(t=>t.id===v),ids=x.ids||P.filter(p=>p.t===x.t&&(x.cap||p.s===x.sub)).map(p=>p.id);const first=P.find(p=>ids.includes(p.id)&&!lit(p));openTech(x,first)}
function open(h,focus){document.getElementById("pnc").innerHTML=h;document.getElementById("pn").classList.add("on");if(o.focus)o.focus(focus)}
function close(){document.getElementById("pn").classList.remove("on");K2.sel=null;if(o.focus)o.focus(null);o.render()}
const TAG=t=>`<span class="tag t-${t}">${K.TL[t]}</span>`;
function openPoint(id){const p=P.find(q=>q.id===id),T=TOP[p.ti],t=tier(p);K2.sel=id;
 const xs=TECH.filter(x=>{const ids=x.ids||P.filter(q=>q.t===x.t&&(x.cap||q.s===x.sub)).map(q=>q.id);return ids.includes(id)&&!unlock(x).mk});
 open(`<span class="id" style="color:${T.c};font:700 13px 'Exo 2'">${p.id} · ${esc(T.s)} · ${esc(p.s)}</span><h2>${esc(p.k)}</h2>${TAG(t)} ${due(p)?'<span class="tag t-due">Fading: review due</span>':""}
 ${xs.length?`<p class="note" style="margin-top:10px">Counts towards: ${xs.map(x=>`${x.ic} ${esc(x.n)} (${techLeft(x)} to go)`).join(", ")}</p>`:""}
 <div class="row"><button class="gold" id="qz">${t==="o"?"Light it: quick quiz":due(p)?"Review now":"Make it brighter"}</button></div>
 <p class="note">Demo: the button pretends you passed the quiz so you can see what happens on the map.</p>`,{kind:"pt",id,ti:p.ti});
 document.getElementById("qz").onclick=()=>light(id);o.render()}
function openTopic(i){const T=TOP[i],pc=pct(T.pts);
 open(`<span style="color:${T.c};font:700 13px 'Exo 2'">${pc?"Topic":"Uncharted region"}</span><h2>${esc(T.n)}</h2>
 ${pc?`<p>${pc}% lit. ${T.pts.filter(p=>!lit(p)).length} stars still dark.</p>`:`<p>Scanners pick up <b>${TEASE[i]}</b>. Prove any spec point here to start revealing it.</p>`}
 ${o.topicExtra?o.topicExtra(i):""}${T.subs.map(S=>`<h3>${esc(S.s)} <span class="note">${pct(S.pts)}%</span></h3><div class="pts">${S.pts.map(p=>`<button data-id="${p.id}" class="${lit(p)?"":"gold"}" title="${esc(p.k)}">${p.id}${lit(p)?" ✓":""}</button>`).join("")}</div>`).join("")}`,{kind:"topic",ti:i});
 document.querySelectorAll("#pnc .pts button").forEach(b=>b.onclick=()=>openPoint(b.dataset.id))}
function openTech(x,first){const T=TOP[x.t-1],u=unlock(x);
 open(`<span style="color:${T.c};font:700 13px 'Exo 2'">Unlock · ${esc(T.s)}</span><h2>${x.ic} ${esc(x.n)}</h2><p>${esc(x.d)}</p><p class="note">${esc(x.fx||"")}</p><div class="bar"><span style="width:${100*u.n/u.of}%;background:${T.c}"></span></div><p class="note">${u.n} of ${u.of} stars lit</p>
 ${first?`<div class="row"><button class="gold" id="nx">Next star: ${first.id}</button></div>`:""}`,{kind:"tech",ti:x.t-1,id:first&&first.id});
 if(first)document.getElementById("nx").onclick=()=>openPoint(first.id)}
function light(id){const before=TECH.filter(x=>unlock(x).mk).map(x=>x.id),p=P.find(q=>q.id===id),wasT=pct(TOP[p.ti].pts),wasS=pct(P.filter(q=>q.s===p.s));
 OV[id]=K.R[tier(p)]>=2?"g":"s";const gained=TECH.filter(x=>unlock(x).mk&&!before.includes(x.id));
 const ev={p,first:!wasT,sub:wasS<100&&pct(P.filter(q=>q.s===p.s))===100,gained};
 if(o.onLight)o.onLight(ev);refresh();openPoint(id);
 if(ev.first)toast(`New region discovered: ${TOP[p.ti].s}!`);else toast(`${id} is now ${K.TL[OV[id]]}`);
 if(gained.length)setTimeout(()=>ceremony(gained[0]),1100)}
function toast(t){const e=document.getElementById("tst");e.textContent=t;e.classList.add("on");clearTimeout(toast.h);toast.h=setTimeout(()=>e.classList.remove("on"),2200)}
function ceremony(x){const T=TOP[x.t-1];
 document.getElementById("cerb").innerHTML=`<div class="ic" style="background:radial-gradient(circle,${T.c},${T.c}33 60%,transparent 72%);box-shadow:0 0 80px ${T.c}">${x.ic}</div><span class="kk">Unlocked · ${esc(T.s)}</span><h2>${esc(x.n)}</h2><p>${esc(x.d)}</p><p><b>On your map:</b> ${esc(o.changed?o.changed(x):x.fx||"")}</p><button class="gold" id="cok">See it on my map</button>`;
 document.getElementById("cer").classList.add("on");const b=document.getElementById("cok");b.focus();b.onclick=()=>{document.getElementById("cer").classList.remove("on");if(o.onUnlock)o.onUnlock(x)}}
window.K2={shell,refresh,openPoint,openTopic,light,TEASE,sel:null,ceremony};
})();
