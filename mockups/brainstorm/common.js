/* Shared data + chrome for the five map mock-ups. Uses the same sample student as the main mock-up (data.js, tech.js). */
(function(){
const P=window.LK.points,TECH=window.TECH||[];
const TOP=[
 {n:"Forces and motion",s:"Forces",c:"#ff9f43"},{n:"Electricity",s:"Electricity",c:"#ffd84a"},
 {n:"Waves",s:"Waves",c:"#5ecbff"},{n:"Energy resources and transfers",s:"Energy",c:"#7bed6f"},
 {n:"Solids, liquids and gases",s:"Matter",c:"#f78fb3"},{n:"Magnetism and electromagnetism",s:"Magnetism",c:"#c58bff"},
 {n:"Radioactivity and particles",s:"Radioactivity",c:"#5ff0c0"},{n:"Astrophysics",s:"Astrophysics",c:"#a3a8ff"}];
const R={o:0,b:1,s:2,g:3},TN=["o","b","s","g"],TL={o:"Not proven yet",b:"Bronze",s:"Silver",g:"Gold"};
const fin=p=>p.ev==null||p.ev<40?"o":p.ev>=85?"g":p.ev>=70?"s":"b";
// week each point was first lit (for the grow-over-time slider)
P.forEach((p,i)=>{p.ti=p.t-1;p.f=fin(p);const d=p.h&&p.h.length?Math.min(...p.h.map(h=>h[0])):(8+(i*37)%70);p.w=Math.max(1,Math.ceil(d/7))});
const SUBS=[];P.forEach(p=>{let s=SUBS.find(x=>x.s===p.s&&x.t===p.t);if(!s){s={t:p.t,ti:p.ti,s:p.s,pts:[]};SUBS.push(s)}s.pts.push(p)});
TOP.forEach((T,i)=>{T.pts=P.filter(p=>p.ti===i);T.subs=SUBS.filter(s=>s.ti===i)});
let WK=12;const OV={};
const tier=(p,wk=WK)=>{if(OV[p.id])return OV[p.id];if(p.f==="o"||wk<p.w)return"o";return TN[Math.min(R[p.f],1+Math.floor((wk-p.w)/2))]};
const due=(p,wk=WK)=>!OV[p.id]&&wk>=12&&p.next<0&&p.f!=="o";
const lit=(p,wk)=>tier(p,wk)!=="o";
const pct=(a,wk)=>a.length?Math.round(100*a.filter(p=>lit(p,wk)).length/a.length):0;
function techPts(x){return x.ids?P.filter(p=>x.ids.includes(p.id)):x.sub?P.filter(p=>p.s===x.sub&&p.t===x.t):P.filter(p=>p.t===x.t)}
function unlock(x,wk=WK){const a=techPts(x),n=a.filter(p=>lit(p,wk)).length,min=Math.min(...a.map(p=>R[tier(p,wk)]));
 let mk=n===a.length?min:0;if(x.min==="s"&&min<2)mk=0;if(x.req){const q=TECH.find(t=>t.id===x.req);if(q&&!unlock(q,wk).mk)mk=0}
 return{mk,n,of:a.length}}
function nextStep(wk=WK){const d=P.find(p=>due(p,wk));if(d)return{p:d,txt:"Review "+d.id+" (due)"};
 for(const T of TOP){const a=T.pts;const l=a.filter(p=>lit(p,wk)).length;if(l&&l<a.length){const p=a.find(q=>!lit(q,wk));return{p,txt:"Next star: "+p.id}}}
 const p=P.find(q=>!lit(q,wk));return p?{p,txt:"Start "+p.id}:null}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const MOCKS=[["1-branch-lines.html","1 Branch lines"],["2-hex-frontier.html","2 Hex frontier"],["3-planet.html","3 Living planet"],["4-telescope.html","4 Focus the telescope"],["5-mission-control.html","5 Mission control"]];
let opt,SEL=null;
function shell(o){opt=o;const here=location.pathname.split("/").pop();
 document.body.insertAdjacentHTML("afterbegin",`<header class="top"><h1>${esc(o.title)}<small>${esc(o.sub)}</small></h1>
 <label class="wk">Week <input id="wk" type="range" min="0" max="12" value="12" aria-label="Week"><b id="wkl">12 (now)</b></label>
 <button id="play">▶ Replay my journey</button><button id="nxt" class="gold"></button></header>
 <nav class="mocks"><a class="btn" href="index.html">← Brainstorm</a>${MOCKS.map(m=>`<a class="btn ${m[0]===here?"sel":""}" href="${m[0]}">${m[1]}</a>`).join("")}</nav>`);
 const side=document.getElementById("side");
 side.innerHTML=`<div class="why"><b>Strongest element:</b> ${o.why}</div><div id="selc"></div>${o.extraSide||""}<h3>Unlocks</h3><div id="unl"></div><p class="note">Sample student, week 12. Unlocks are earned by evidence only and are looks or information, never marks.</p>`;
 const wk=document.getElementById("wk");wk.oninput=()=>setWeek(+wk.value);
 let timer=null;document.getElementById("play").onclick=()=>{if(timer)return;let w=0;setWeek(0);timer=setInterval(()=>{w+=.25;setWeek(Math.min(12,w));if(w>=12){clearInterval(timer);timer=null}},matchMedia("(prefers-reduced-motion:reduce)").matches?1:120)};
 document.getElementById("nxt").onclick=()=>{const n=nextStep();if(n)select(n.p.id)};
 setWeek(12)}
function setWeek(w){WK=w;document.getElementById("wk").value=w;document.getElementById("wkl").textContent=Math.floor(w)+(w>=12?" (now)":"");
 const n=nextStep();document.getElementById("nxt").textContent=n?n.txt:"All lit";
 document.getElementById("unl").innerHTML=TOP.map((T,i)=>{const xs=TECH.filter(x=>x.t===i+1);return xs.map(x=>{const u=unlock(x);return`<div class="unl ${u.mk?"":"off"}"><i style="border:1.5px solid ${T.c}">${x.ic}</i><span style="flex:1">${esc(x.n)}<br><span class="note">${u.mk?"Mk "+["","I","II","III"][u.mk]:u.n+" of "+u.of+" stars lit"}</span></span></div>`}).join("")}).join("");
 opt.render(w);if(SEL)select(SEL,1)}
function select(id,quiet){SEL=id;const p=P.find(q=>q.id===id);if(!p)return;const t=tier(p),T=TOP[p.ti];
 document.getElementById("selc").innerHTML=`<div class="card"><span class="id" style="color:${T.c}">${esc(p.id)} · ${esc(T.s)} · ${esc(p.s)}</span><p style="margin:6px 0">${esc(p.k)}</p>
 <span class="tag t-${t}">${TL[t]}</span> ${due(p)?'<span class="tag t-due">Review due</span>':""} <span class="note">${p.h.filter(h=>Math.ceil(h[0]/7)<=WK).length} results</span>
 <div class="row"><button class="gold" id="qq">${t==="o"?"Light it: quick quiz":due(p)?"Review now":"Quick quiz"}</button><button id="cl">Close</button></div><p class="note" id="qn"></p></div>`;
 document.getElementById("qq").onclick=()=>document.getElementById("qn").textContent="In the full hub this opens the quiz for "+p.id+".";
 document.getElementById("cl").onclick=()=>{SEL=null;document.getElementById("selc").innerHTML="";opt.render(WK)};
 if(!quiet)opt.render(WK);if(opt.onSel)opt.onSel(p)}
window.K={OV,P,TOP,SUBS,TECH,R,TL,tier,due,lit,pct,unlock,nextStep,esc,shell,select,get wk(){return WK},get sel(){return SEL}};
})();
