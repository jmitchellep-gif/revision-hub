<script src="data.js"></script><script src="tech.js"></script>
<script>
"use strict";
/* ---------- made-up data for one student; spec points are the real 4PH1 Double Award list ---------- */
const TODAY=new Date(2026,11,9);
const R=[
 {n:"Forces and motion",short:"Forces",realm:"The Gravity Wells",hue:"#ff9a3c",img:"lmc-core",pos:"50% 40%",cap:"Large Magellanic Cloud core",st:"conq",mod:"Thrusters",capN:"Newton's Lantern",
  lore:"Where every star pulls on every other. Prove you can read motion and the wells release their light."},
 {n:"Electricity",short:"Electricity",realm:"The Storm Reach",hue:"#ffe26a",img:"orion-nebula",pos:"40% 40%",cap:"Orion Nebula",st:"open",mod:"Power core",capN:"The Arc Throne",
  lore:"Lightning arcs between dead stars here, wasted. Tame the current and the Reach will power your ship."},
 {n:"Waves",short:"Waves",realm:"The Singing Nebula",hue:"#5ee0ff",img:"carina-nebula-complex",pos:"50% 50%",cap:"Carina Nebula complex",st:"conq",mod:"Comms dish",capN:"The Tuning Star",
  lore:"The nebula hums at a thousand frequencies. Learn its language and it will carry your signal across the galaxy."},
 {n:"Energy resources and energy transfers",short:"Energy",realm:"The Furnace Fields",hue:"#9cff7a",img:"milky-way-core",pos:"50% 80%",cap:"dust lanes near the Milky Way's core",st:"open",mod:"Solar wings",capN:"The Hearth",
  lore:"Ancient engines lie cold in the Fields. Work out where their energy went and they will warm again."},
 {n:"Solids, liquids and gases",short:"Matter",realm:"The Frozen Deep",hue:"#7aa8ff",img:"carina-nebula-complex",pos:"10% 20%",cap:"Carina Nebula complex",st:"fog",mod:"Cryo tanks",capN:"The Still Point",
  lore:"A cold, silent region where matter changes form. Your class has not reached it yet."},
 {n:"Magnetism and electromagnetism",short:"Magnetism",realm:"The Iron Spiral",hue:"#d18cff",img:"fornax-a",pos:"45% 45%",cap:"Fornax A and NGC 1317",st:"open",mod:"Shield ring",capN:"The Lodestar",
  lore:"Invisible fields twist the stars into a spiral. Map the field lines and the Spiral will shield you."},
 {n:"Radioactivity and particles",short:"Radioactivity",realm:"The Glowing Belt",hue:"#7dffb2",img:"star-forming-region",pos:"50% 50%",cap:"a star-forming region near the Milky Way's centre",st:"conq",mod:"Reactor",capN:"The Half-Life Beacon",
  lore:"Unstable stars decay and flicker here. Understand the decay and the Belt becomes a power source."},
 {n:"Astrophysics",short:"Astrophysics",realm:"The Edge of Everything",hue:"#ff7ad9",img:"abell-3128",pos:"50% 50%",cap:"Abell 3128 galaxy cluster",st:"fog",mod:"Telescope",capN:"The First Light",
  lore:"The last branch, where the galaxy's story began. Uncharted until your class gets here."}];
const P=LK.points;P.forEach(p=>{p.r0=p.r});
const SK=[{k:"eq",part:"Engines",skill:"Rearranging and using equations",v:82,ic:"🔥"},{k:"units",part:"Fuel tanks",skill:"Units, prefixes and conversions",v:74,ic:"⛽"},{k:"form",part:"Hull",skill:"Standard form and significant figures",v:66,ic:"🛡"},{k:"prac",part:"Navigation",skill:"Practical skills: variables, accuracy, uncertainty",v:58,ic:"🧭"},{k:"graph",part:"Guidance computer",skill:"Graphs: plotting, gradient, area under a graph",v:41,ic:"📈"}];
const SIMS0=[
 {n:"Radioactivity Lab",t:7,best:9,of:10,tries:3,last:4,ids:"P7.5, P7.6, P7.13",real:1,img:"star-forming-region"},
 {n:"Circuit Builder",t:2,best:8,of:10,tries:2,last:6,ids:"P2.8, P2.9, P2.19",img:"orion-nebula"},
 {n:"Motion Graphs Lab",t:1,best:10,of:10,tries:4,last:20,ids:"P1.3, P1.5, P1.6",img:"lmc-core"},
 {n:"Ripple Tank",t:3,best:10,of:10,tries:2,last:31,ids:"P3.3, P3.4, P3.5",img:"carina-nebula-complex"},
 {n:"Refraction Bench",t:3,best:7,of:10,tries:1,last:27,ids:"P3.16, P3.17",img:"carina-nebula-complex"},
 {n:"Energy Flow Lab",t:4,best:7,of:10,tries:2,last:9,ids:"P4.2, P4.5",img:"milky-way-core"},
 {n:"Field Line Explorer",t:6,best:8,of:10,tries:3,last:12,ids:"P6.3, P6.5",img:"fornax-a"},
 {n:"Density Lab",t:5,best:null,of:10,tries:0,ids:"P5.3, P5.4",img:"carina-nebula-complex"},
 {n:"Life of a Star",t:8,best:null,of:10,tries:0,ids:"P8.7, P8.8",img:"abell-3128"}];
const SIMS=LK.sims.map(s=>Object.assign({},s,{ids:s.ids.join(", ")}));
const UPS=[["Ion trail",5],["Hull paint: Nebula",10],["Landing lights",18],["Hull paint: Aurora",25]];
const QUEST=[
 {id:"P7.5",q:"Which radiation is stopped by a few millimetres of aluminium, but passes through paper?",o:["Alpha","Beta","Gamma","Neutrons"],a:1,e:"Beta particles are fast electrons. Paper stops alpha, a few millimetres of aluminium stops beta, and gamma is only reduced, by thick lead or concrete."},
 {id:"P7.5",q:"Which type of radiation is the most strongly ionising?",o:["Alpha","Beta","Gamma","They are all the same"],a:0,e:"Alpha particles are big and have a +2 charge, so they ionise strongly. That is also why they are stopped so easily."},
 {id:"P7.11",q:"What is the unit of activity?",o:["Sievert (Sv)","Becquerel (Bq)","Hertz (Hz)","Gray (Gy)"],a:1,e:"Activity is measured in becquerels. 1 Bq means one nucleus decays each second."},
 {id:"P7.12",q:"What is the half-life of a radioactive isotope?",o:["Half the time it takes for every nucleus to decay","The time for the activity to fall to zero","The time for half the unstable nuclei in a sample to decay","The time for the mass of the sample to halve"],a:2,e:"Half-life is the time for half the unstable nuclei to decay, which is also the time for the activity to halve."},
 {id:"P7.13",q:"A sample has an activity of 800 Bq and a half-life of 3 hours. What is its activity after 9 hours?",o:["267 Bq","200 Bq","100 Bq","50 Bq"],a:2,e:"9 hours is 3 half-lives: 800 → 400 → 200 → 100 Bq."},
 {id:"P7.13",q:"The activity of a source falls from 640 Bq to 40 Bq in 20 minutes. What is its half-life?",o:["4 minutes","5 minutes","10 minutes","16 minutes"],a:1,e:"640 → 320 → 160 → 80 → 40 is 4 half-lives. 20 minutes ÷ 4 = 5 minutes."}];
/* ---------- helpers ---------- */
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const tierOf=p=>p.ev==null||p.ev<40?"o":p.ev>=85?"g":p.ev>=70?"s":"b";
const TN={g:"Gold",s:"Silver",b:"Bronze",o:"Not lit yet"};
const tierB=t=>`<span class="tier t-${t}" aria-hidden="true">${t==="o"?"○":t.toUpperCase()}</span>`;
const RT={g:["▲","Confident","r-g"],a:["■","Unsure","r-a"],r:["▼","Not confident","r-r"]};
const rateB=r=>r?`<span class="rate ${RT[r][2]}"><span aria-hidden="true">${RT[r][0]}</span>${RT[r][1]}</span>`:`<span class="rate r-n"><span aria-hidden="true">○</span>Not rated</span>`;
const lit=p=>tierOf(p)!=="o";
const isDue=p=>lit(p)&&p.next<0;
const day=n=>{const d=new Date(TODAY);d.setDate(d.getDate()+n);return d.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"})};
const byT=t=>P.filter(p=>p.t===t);
let MODE="story";try{MODE=localStorage.getItem("lk-mode")||"story"}catch(e){}
let WORD="student";try{WORD=localStorage.getItem("lk-word")||"student"}catch(e){}
const fog=i=>R[i].st==="fog"&&MODE==="story";
function mismatch(p){if(!p.r||p.ev==null)return null;const e=p.ev>=70?"g":p.ev>=40?"a":"r";if(p.r===e)return null;const o={g:2,a:1,r:0};return o[p.r]>o[e]?"over":"under"}
const realmStats=i=>{const ps=byT(i+1),l=ps.filter(lit);return{ps,lit:l.length,tot:ps.length,due:ps.filter(isDue).length,inf:l.length?Math.round(l.reduce((a,p)=>a+p.inf,0)/l.length):0}};
const simStars=s=>s.best==null?0:s.best/s.of>=1?3:s.best/s.of>=.8?2:s.best/s.of>=.6?1:0;
const starRow=n=>`<span class="stars" aria-label="${n} of 3 stars">${"★".repeat(n)}<span class="off">${"★".repeat(3-n)}</span></span>`;
const realmOn=t=>R[t-1].st==="conq"&&realmStats(t-1).lit===realmStats(t-1).tot;
const TST=()=>{const o={};TECH.forEach(tc=>o[tc.id]=techState(tc,P,realmOn));return o};
const MKN=["","Mk I","Mk II","Mk III"];
const nextTech=n=>{const st=TST();return TECH.filter(tc=>!st[tc.id].on&&!fog(tc.t-1)&&st[tc.id].tot>0).map(tc=>{const s=st[tc.id],left=s.tot-s.lit+(s.need.startsWith("Needs")?50:0)+(s.need.startsWith("Reach")?1:0);return{tc,s,left,r:left-(tc.t===4?.5:0)}}).sort((a,b)=>a.r-b.r).slice(0,n)};
/* mini blueprint: one socket per star, lit = solid, unlit = dashed */
const sockets=(lit,tot,ic,sz=46)=>{const r=sz/2-4,c=sz/2,n=Math.max(1,tot),g=n>1?.18:0;let a="";for(let k=0;k<n;k++){const a0=-Math.PI/2+k*2*Math.PI/n+g/2,a1=a0+2*Math.PI/n-g,x0=c+r*Math.cos(a0),y0=c+r*Math.sin(a0),x1=c+r*Math.cos(a1),y1=c+r*Math.sin(a1),on=k<lit;a+=`<path d="M${x0.toFixed(1)} ${y0.toFixed(1)}A${r} ${r} 0 ${a1-a0>Math.PI?1:0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}" fill="none" stroke="${on?"#bdf0ff":"rgba(110,170,220,.6)"}" stroke-width="${on?4:2}" ${on?"":'stroke-dasharray="3 3"'}/>`}return `<svg class="sock" width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}" aria-hidden="true">${a}<text x="${c}" y="${c+6}" text-anchor="middle" font-size="${sz*.36}">${ic}</text></svg>`};
const FX=tc=>tc.fx+(tc.wip?" <span class=\"tiny mut\">(in the full build)</span>":"");
let CINE_FROM=null;function openCine(id){CINE_FROM=document.activeElement;$("#cineF").src="galaxy.html?embed=1"+RM()+"#unlock-"+id;{const tc=TECH.find(x=>x.id===id);$("#cine").setAttribute("aria-label",tc?tc.n+": "+(TST()[id].on?"unlock":"blueprint preview"):"Your ship")}$("#cine").classList.add("open");$("#cineClose").focus()}
const SIMTOT=SIMS.reduce((a,s)=>a+simStars(s),0);
let tT=0;function toast(h){const t=$("#toast");t.innerHTML=h;t.classList.add("show");clearTimeout(tT);tT=setTimeout(()=>t.classList.remove("show"),3800)}
const RM=()=>document.body.classList.contains("rm")?"&rm=1":"";
const DEMO=w=>toast(`<b>In the real hub</b> this opens ${esc(w)}.`);
/* ---------- navigation ---------- */
const NAV=[["bridge","🛰","Bridge"],["chart","✦","Star chart"],["sims","★","Simulations"],["skills","🚀","Skills and ship"],["tech","🛠","Ship upgrades"],["missions","📜","Past paper missions"],["codex","📖","Codex"],["sep"],["settings","⚙","Settings"],["teacher","👩‍🏫","Teacher view (demo)"]];
function navHTML(cur){const due=P.filter(isDue).length;return NAV.map(n=>n[0]==="sep"?`<div class="sep"></div>`:`<a class="nav" href="#${n[0]}" ${cur===n[0]?'aria-current="page"':""}><span class="ic" aria-hidden="true">${n[1]}</span>${n[2]}${n[0]==="bridge"&&due?`<span class="badge" aria-label="${due} stars need a visit">${due}</span>`:""}</a>`).join("")}
function mobHTML(cur){const m=[["bridge","🛰","Bridge"],["chart","✦","Chart"],["sims","★","Sims"],["skills","🚀","Skills"]];const inMore=!m.some(x=>x[0]===cur);
 return m.map(n=>`<a href="#${n[0]}" ${cur===n[0]?'aria-current="page"':""}><span class="ic" aria-hidden="true">${n[1]}</span>${n[2]}</a>`).join("")+`<button id="moreBtn" ${inMore?'aria-current="page"':""} aria-haspopup="dialog"><span class="ic" aria-hidden="true">☰</span>More</button>`}
function chrome(cur){const conq=R.filter((r,i)=>realmStats(i).lit===realmStats(i).tot&&r.st==="conq").length;
 $("#navlist").innerHTML=navHTML(cur);$("#mobnav").innerHTML=mobHTML(cur);
 $("#morelist").innerHTML=NAV.filter(n=>n[0]!=="sep"&&!["bridge","chart","sims","skills"].includes(n[0])).map(n=>`<a class="nav" href="#${n[0]}"><span class="ic" aria-hidden="true">${n[1]}</span>${n[2]}</a>`).join("");
 $("#moreBtn").onclick=()=>$("#more").classList.add("open");
 const tot=P.length,l=P.filter(lit).length;
 $("#chapPill").innerHTML=`<span class="kick hide-sm" style="letter-spacing:.06em">Now exploring</span><span class="hide-sm">The Furnace Fields ·</span><span aria-hidden="true">✦</span><b>${l}/${tot}</b>&nbsp;stars lit`;
 $("#modePill").innerHTML=MODE==="story"?"🎮 Mode: Story":"🧭 Mode: Free";$("#modePill").setAttribute("aria-pressed",MODE==="free");$("#modePill").setAttribute("aria-label","Free mode "+(MODE==="free"?"on":"off"));}
$("#cineClose").onclick=()=>{$("#cine").classList.remove("open");$("#cineF").src="about:blank";if(CINE_FROM&&CINE_FROM.focus)CINE_FROM.focus()};
$("#cine").addEventListener("keydown",e=>{if(e.key==="Tab"){const f=$("#cineF");e.preventDefault();(document.activeElement===f?$("#cineClose"):f).focus()}});
addEventListener("keydown",e=>{if(e.key==="Escape"&&$("#cine").classList.contains("open"))$("#cineClose").click()});
$("#moreClose").onclick=()=>$("#more").classList.remove("open");
$("#more").onclick=e=>{if(e.target.id==="more"||e.target.closest("a"))$("#more").classList.remove("open")};
$("#modePill").onclick=()=>setMode(MODE==="story"?"free":"story");
function setMode(m){MODE=m;try{localStorage.setItem("lk-mode",m)}catch(e){}toast(m==="story"?"<b>Story mode.</b> Realms open as your class reaches them.":"<b>Free mode.</b> Every realm, sim and mission is open. Stars still only light from your real results.");route()}
addEventListener("message",e=>{if(!e.data)return;if(e.data.lk==="go")location.hash=e.data.to;if(e.data.lk==="caption")$("#live").textContent=e.data.text;if(e.data.lk==="close"&&$("#cine").classList.contains("open"))$("#cineClose").click()});
/* ---------- views ---------- */
const V={};
V.bridge=()=>{const tot=P.length,l=P.filter(lit).length,due=P.filter(isDue),wk=23;
 const next=P.filter(p=>!lit(p)&&!fog(p.t-1)).sort((a,b)=>(b.ev||0)-(a.ev||0))[0];
 const mm=[...P.filter(p=>mismatch(p)==="over").slice(0,2),...P.filter(p=>mismatch(p)==="under").slice(0,1)];const sim=SIMS.filter(s=>s.best!=null&&simStars(s)<3).sort((a,b)=>b.best/b.of-a.best/a.of)[0];
 const weak=[...SK].sort((a,b)=>a.v-b.v)[0];
 return `<div class="grid">
 <section class="panel hero s8"><div class="bg" aria-hidden="true"></div>
  <div class="kick">Lightkeeper's bridge · week 12 of term</div>
  <h1 style="margin:6px 0 4px">Welcome back, Alex.</h1>
  <p class="mut" style="max-width:52ch">${due.length?"The Shades of the Dimming are draining the Glowing Belt. Drive them off, then push into the Furnace Fields.":"The Glowing Belt is safe again. Push on into the Furnace Fields: your class is exploring it now."}</p>
  <div class="row" style="margin-top:14px;align-items:flex-end;flex-wrap:wrap">
   <div class="grow" style="min-width:220px"><div class="row"><span class="big">${l}</span><span class="mut">of ${tot} stars lit across the Physics Galaxy</span></div><div class="prog" role="img" aria-label="${Math.round(100*l/tot)}% of the galaxy relit"><i style="width:${100*l/tot}%"></i></div>
   <p class="small mut">The Final Light (your exams) is in <b style="color:var(--ink)">${wk} weeks</b>. Light every star and hold them, and the galaxy is saved.</p></div>
   <a class="btn gold" href="${due.length?"#quest":next?"#star-"+next.id:"#sims"}">${due.length?"Start today's first quest":"Next quest"}</a>
  </div>
  <div class="row" style="margin-top:16px;gap:10px;flex-wrap:wrap">${[["⚑",R.filter((r,i)=>r.st==="conq").length+" of 8","realms relit"],["★",SIMTOT,"sim stars"],["🔥","5 weeks","streak"],["📖",BADGES.filter(b=>b[3]>=b[4]).length,"Codex entries"]].map(([ic,v,t])=>`<div class="stat" style="flex:1;min-width:120px;padding:10px 12px"><div class="row" style="gap:8px"><span aria-hidden="true">${ic}</span><b style="font:800 1.15rem 'Exo 2'">${v}</b></div><div class="tiny">${t}</div></div>`).join("")}</div></section>
 <section class="panel s4" aria-labelledby="wheelH"><div class="row"><h2 id="wheelH" class="grow">Your galaxy</h2><a href="#chart" class="small">Open map</a></div>${wheel()}<p class="tiny">Each spoke is a topic. Solid light = stars lit. ⚑ = capital relit. ⚠ = stars need a visit.</p></section>
 <section class="panel s8" aria-labelledby="todayH"><div class="row"><h2 id="todayH" class="grow">Today's quests</h2><span class="tiny">about 15 minutes in all</span></div>
  <div class="stack" style="margin-top:12px">
   ${due.length?`<a class="quest warn" href="#quest"><span class="qi" style="background:rgba(255,181,71,.2)" aria-hidden="true">⚠</span><span class="grow"><b>Drive the Shades from the Glowing Belt</b><br><span class="small mut">${due.length} stars are past their review date (${due.map(p=>p.id).join(", ")}). 6 questions, about 5 minutes. Pass to restore them to 100% and push their next review out to 30 days.</span></span><span class="go btn gold">Go</span></a>`:`<div class="quest" style="border-color:rgba(143,227,168,.6)"><span class="qi" style="background:rgba(143,227,168,.18)" aria-hidden="true">✓</span><span class="grow"><b>Shades driven back</b><br><span class="small mut">Every star in the Glowing Belt is back to 100%. Next review ${day(30)}.</span></span></div>`}
   ${next?`<a class="quest" href="#star-${next.id}"><span class="qi" style="background:${R[next.t-1].hue}33" aria-hidden="true">✦</span><span class="grow"><b>Light a new star in ${R[next.t-1].realm}</b><br><span class="small mut">${next.id}: ${esc(next.k)} ${next.ev!=null?`You're at ${next.ev}%; 40% lights it.`:"No results yet: one quick quiz could light it."}</span></span><span class="go btn">Go</span></a>`:""}
   ${sim?`<a class="quest" href="#sims"><span class="qi" style="background:rgba(245,179,1,.15)" aria-hidden="true">★</span><span class="grow"><b>Earn a sim star: ${sim.n}</b><br><span class="small mut">Best so far ${sim.best}/${sim.of} (${simStars(sim)}★). ${sim.best/sim.of>=.8?"10/10":"8/10"} gets the next star.</span></span><span class="go btn">Go</span></a>`:""}
  </div></section>
 <section class="panel s4" aria-labelledby="stH"><h2 id="stH">Weekly streak</h2><p class="small mut">3 marked results in a week keeps it going. You get one free miss each half term (🛡).</p>${streak()}<p class="small">${WEEKN>=3?"<b>This week: 3 of 3 ✓</b> Streak kept: 6 weeks.":"<b>This week: 2 of 3.</b> One more result keeps your 5-week streak."}</p></section>
 <section class="panel s12" aria-labelledby="nuH"><div class="row" style="flex-wrap:wrap"><h2 id="nuH" class="grow">Coming soon to your ship</h2><a class="small" href="#tech">All upgrades</a></div><p class="small mut">Light the stars and the tech is yours. Each one is real physics from your course.</p>
  <div class="row" style="flex-wrap:wrap;margin-top:10px;align-items:stretch">${nextTech(3).map(({tc,s,left})=>`<a class="teaser" href="#tech-${tc.id}">${sockets(s.lit,s.tot,tc.ic)}<span class="grow">${left===1?'<span class="tiny" style="color:var(--gold);font-weight:700">✦ 1 STAR AWAY</span><br>':""}<b>${tc.n}</b><br><span class="small mut">${s.need} in ${R[tc.t-1].realm} · ${s.lit} of ${s.tot} stars lit</span></span></a>`).join("")}</div></section>
 <section class="panel s4" aria-labelledby="rkH"><div class="row"><h2 id="rkH" class="grow">Ship systems</h2><a class="small" href="#skills">Hangar</a></div><p class="small mut">Your core maths and practical skills.</p>${SK.map(s=>sysRow(s)).join("")}<p class="small" style="margin-top:6px"><span class="due">⚠ ${weak.part} needs a service</span>: practise ${weak.skill.split(":")[0].toLowerCase()}.</p></section>
 <section class="panel s4" aria-labelledby="hjH"><h2 id="hjH">Honest judge</h2><p class="small mut">Where your confidence and your results disagree. Both kinds are worth knowing.</p>
  ${mm.map(p=>`<a class="quest" style="margin-top:8px;padding:10px" href="#star-${p.id}"><span class="grow small"><b>${p.id}</b> ${rateB(p.r)} but results say ${tierB(tierOf(p))} ${p.ev}%<br><span class="tiny">${mismatch(p)==="over"?"Check it with a quick quiz":"You know more than you think"}</span></span><span aria-hidden="true">›</span></a>`).join("")||`<p class="small">No disagreements right now.</p>`}
  <p class="tiny" style="margin-top:8px">Ratings never light stars. Matching them to your evidence earns the Honest Judge entry in your Codex.</p></section>
 <section class="panel s4" aria-labelledby="bcH"><h2 id="bcH">Class beacon</h2><p class="small mut">10B's shared light. No names, no rankings: everyone's results feed it.</p>
  <div class="row" style="margin:10px 0"><svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="8"/><circle cx="32" cy="32" r="26" fill="none" stroke="#f5b301" stroke-width="8" stroke-linecap="round" stroke-dasharray="${163*.68} 300" transform="rotate(-90 32 32)"/></svg><div><div class="big" style="font-size:1.6rem">1,204</div><div class="small mut">stars relit this half term</div></div></div>
  <p class="small">68% of the way to the next <b>beacon flare</b>, which reveals a new Codex page for the whole class.</p></section>
 </div>`};
function wheel(){const cx=170,cy=150;let s=`<svg viewBox="-75 0 490 300" width="100%" role="img" aria-label="Galaxy summary: ${R.map((r,i)=>{const st=realmStats(i);return r.short+" "+(fog(i)?"not open yet":st.lit+" of "+st.tot+" lit")}).join(", ")}"><defs><radialGradient id="cg"><stop offset="0" stop-color="#fff6d8"/><stop offset=".4" stop-color="#ffd27a" stop-opacity=".6"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient><filter id="gl"><feGaussianBlur stdDeviation="2.5"/></filter></defs>`;
 R.forEach((r,i)=>{const a=i*Math.PI/4-Math.PI/2,st=realmStats(i),L=100,f=st.lit/st.tot,x0=cx+Math.cos(a)*20,y0=cy+Math.sin(a)*20,x1=cx+Math.cos(a)*(20+L),y1=cy+Math.sin(a)*(20+L),xf=cx+Math.cos(a)*(20+L*f),yf=cy+Math.sin(a)*(20+L*f),lx=cx+Math.cos(a)*(20+L+14),ly=cy+Math.sin(a)*(20+L+14)+(Math.sin(a)<-.9?-4:Math.sin(a)>.9?8:0),anc=Math.cos(a)>.3?"start":Math.cos(a)<-.3?"end":"middle";
  const conq=r.st==="conq"&&st.lit===st.tot;
  s+=`<a href="#realm-${i+1}"><title>${r.realm}: ${fog(i)?"not open yet":st.lit+" of "+st.tot+" stars lit"}${st.due?", "+st.due+" need a visit":""}</title><line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" stroke="rgba(160,180,255,.28)" stroke-width="3" stroke-dasharray="3 5"/>`;
  if(f>0){s+=`<line x1="${x0}" y1="${y0}" x2="${xf}" y2="${yf}" stroke="${r.hue}" stroke-width="7" stroke-linecap="round" opacity=".45" filter="url(#gl)"/><line x1="${x0}" y1="${y0}" x2="${xf}" y2="${yf}" stroke="${r.hue}" stroke-width="3.5" stroke-linecap="round"/>`}
  s+=`<circle cx="${x1}" cy="${y1}" r="${conq?7:5}" fill="${conq?"#f5b301":fog(i)?"none":"rgba(255,255,255,.15)"}" stroke="${conq?"#fff":fog(i)?"#7f8bb5":r.hue}" stroke-width="1.5" ${fog(i)?'stroke-dasharray="2 2"':""}/>`;
  s+=`<text x="${lx}" y="${ly+4}" text-anchor="${anc}" font-size="12" font-family="Inter" fill="${fog(i)?"#8d97bf":"#eef2ff"}">${r.short}${conq?" ⚑":""}${st.due?" ⚠":""}${fog(i)?" ?":""}</text></a>`});
 return s+`<circle cx="${cx}" cy="${cy}" r="26" fill="url(#cg)"/><circle cx="${cx}" cy="${cy}" r="6" fill="#fff"/></svg>`}
function streak(){const w=[["W7","on"],["W8","on"],["W9","sh"],["W10","on"],["W11","on"],[WEEKN>=3?"W12":"W12",WEEKN>=3?"on":"now"]];return `<div class="streak" role="list" aria-label="Last 6 weeks">${w.map(([n,c])=>`<div class="wk ${c}" role="listitem"><i aria-hidden="true">${c==="on"?"✓":c==="sh"?"🛡":"2/3"}</i>${n}<span class="sr">${c==="on"?": streak kept":c==="sh"?": free miss used":": in progress, 2 of 3"}</span></div>`).join("")}</div>`}
function sysRow(s){const st=s.v>=70?["✓","ok"]:s.v>=50?["●","ok"]:["⚠","due"];return `<div class="sys"><div class="row"><span aria-hidden="true">${s.ic}</span><span class="grow">${s.part}</span><b class="${st[1]==="due"?"due":""}">${st[0]} ${s.v}%</b></div><div class="bar" role="img" aria-label="${s.part}: ${s.v}%, launch line 50%"><i style="width:${s.v}%;background:${s.v>=70?"#8fe3a8":s.v>=50?"#5ec8ff":"#ffb547"}"></i><b style="left:50%"></b></div></div>`}
/* star chart */
function scanList(){if(SCAN==="vis")return"";const L=P.filter(p=>!fog(p.t-1)&&(SCAN==="ir"?lit(p)&&p.inf<100:SCAN==="xr"?lit(p)&&isDue(p):!lit(p)));const h={ir:"▼ Stars cooling",xr:"⚠ Overdue stars",radio:"○ Stars not lit yet"}[SCAN];if(!L.length)return `<p class="small">${h}: none right now.</p>`;
 return `<p class="small" style="margin:6px 0"><b>${h} (${L.length})</b></p><div class="row" style="flex-wrap:wrap;gap:6px">${L.slice(0,12).map(p=>`<a class="chip" href="#star-${p.id}">${p.id}${SCAN==="ir"?" ▼ "+p.inf+"%":""} · Go ›</a>`).join("")}${L.length>12?`<a class="chip" href="#chart-list">+${L.length-12} more in the list</a>`:""}</div>`}
let CHART="map",FILTER="all",SCAN="vis";const BANDN={vis:"Visible light: the galaxy as your eyes would see it.",ir:"Infrared tracks heat. Here it shows stars cooling (▼) since their last review: their light is fading and a review is due soon or overdue.",xr:"X-rays come from very hot places. Here they show where the Shades are attacking (⚠ overdue stars).",radio:"Radio waves pass through dust clouds. Pings show the stars you haven't lit yet: where to go next."};const SCANF={vis:"none",ir:"sepia(1) saturate(4) hue-rotate(-25deg) brightness(1.05) contrast(1.15)",xr:"grayscale(1) contrast(1.9) brightness(1.15) sepia(.35) hue-rotate(170deg) saturate(2.2)",radio:"saturate(0) brightness(1.2) contrast(1.4) sepia(1) hue-rotate(250deg) saturate(3)"};
V.chart=(arg)=>{if(arg==="list")CHART="list";
 const tabs=`<div class="row vhead" style="flex-wrap:wrap;margin-bottom:12px"><h1 class="grow">Star chart</h1><div class="seg" role="group" aria-label="View as"><button aria-pressed="${CHART==="map"}" data-c="map">✦ Map</button><button aria-pressed="${CHART==="list"}" data-c="list">☰ List</button></div></div>`;
 if(CHART==="map")return tabs+`<p class="small mut" style="margin:-4px 0 10px">Tap a branch to see its realm. The list view shows every star with its evidence, for keyboards and screen readers.</p>${TST().scan.on?`<div class="scanbar" role="group" aria-label="Multi-band scanner view">${[["vis","👁 Visible"],["ir","🔥 Infrared"],["xr","☢ X-ray"],["radio","📻 Radio"]].map(([k,n])=>`<button class="chip" data-scan="${k}" aria-pressed="${SCAN===k}">${n}</button>`).join("")}<span class="tiny" style="align-self:center">🌈 Multi-band scanner unlocked by the electromagnetic spectrum</span></div>`:""}<p class="tiny" id="bandNote" style="margin:-4px 0 8px">${BANDN[SCAN]}</p><iframe class="frame" id="mapF" onload="this.contentWindow.postMessage({lk:'band',v:SCAN},'*')" title="Galaxy map. The list view has the same information as text." src="galaxy.html?embed=1${RM()}"></iframe><div id="scanList" aria-live="polite">${scanList()}</div><p class="tiny" style="margin-top:8px">Bright stars are spec points you have proven (zoom in for G, S, B). Faint dots are not proven yet. ⚠ An amber ring with a dark Shade means a review is overdue. The galaxy shows its true colours only where you have relit it.</p>`;
 const F=[["all","All stars"],["due","⚠ Need a visit"],["dark","○ Not lit yet"],["mm","Rating doesn't match"]];
 const pass=p=>FILTER==="all"||(FILTER==="due"&&isDue(p))||(FILTER==="dark"&&!lit(p))||(FILTER==="mm"&&mismatch(p));
 return tabs+`<p class="small mut" style="margin:-4px 0 10px">Everything the scanner views show is here too: use the filters for stars that need a visit or are not lit yet.</p><div class="row" style="flex-wrap:wrap;gap:8px;margin-bottom:12px" role="group" aria-label="Filter">${F.map(f=>`<button class="chip" data-f="${f[0]}" aria-pressed="${FILTER===f[0]}">${f[1]}</button>`).join("")}</div>`+
 R.map((r,i)=>{const st=realmStats(i),rows=st.ps.filter(pass);if(!rows.length&&FILTER!=="all")return"";
  return `<details class="realm" ${FILTER!=="all"||i===6?"open":""}><summary><span class="swatch" style="background:${fog(i)?"transparent;border:1.5px dashed #7f8bb5":r.hue}"></span><span><b>${r.realm}</b> <span class="small mut">· ${r.n}</span><br><span class="small mut">${fog(i)?"Opens when your class starts this topic":st.lit+" of "+st.tot+" lit"}${st.due?` · <span class="due">⚠ ${st.due} need a visit</span>`:""}</span></span><span class="chev" aria-hidden="true">›</span></summary>
  ${fog(i)?`<p class="small mut" style="padding:0 16px 14px">Switch to free mode to see these stars now.</p>`:`<table class="resp"><thead><tr><th>Star</th><th>Key idea</th><th class="hide-sm">Evidence</th><th class="hide-sm">Your rating</th><th>Review</th></tr></thead><tbody>${rows.map(p=>rowHTML(p)).join("")}</tbody></table>`}</details>`}).join("");
};
function rowHTML(p){const t=tierOf(p);return `<tr class="click" data-star="${p.id}" tabindex="0" aria-label="${p.id}, ${TN[t]}"><td><span class="row" style="gap:8px">${tierB(t)}<span class="pid">${p.id}</span></span></td><td class="k">${esc(WORD==="student"?p.k:p.o)}</td><td class="hide-sm">${p.ev==null?'<span class="mut">No results yet</span>':`${TN[t]} · ${p.ev}%`}</td><td class="hide-sm">${rateB(p.r)}</td><td class="wide small">${isDue(p)?`<span class="due">⚠ Overdue ${-p.next} days</span>`:lit(p)?`<span class="mut">Next ${day(p.next)}</span>`:'<span class="mut">Light it first</span>'}</td></tr>`}
/* realm */
V.realm=(arg)=>{const i=(+arg||1)-1,r=R[i],st=realmStats(i),conq=r.st==="conq"&&st.lit===st.tot;const subs=[...new Set(st.ps.map(p=>p.s))];
 return `<a href="#chart" class="small">‹ Star chart</a><figure class="banner" style="margin:10px 0 16px"><img src="img/${r.img}.jpg" style="object-position:${r.pos}" alt=""><div class="shade"></div><figcaption>Real image: ${r.cap}. NASA Roman Space Telescope</figcaption><div class="txt"><div class="kick">Topic ${i+1} · ${r.n}</div><h1 style="margin:4px 0 6px">${r.realm}</h1><p class="lore">${r.lore}</p></div></figure>
 ${fog(i)?`<div class="panel"><h2>Uncharted</h2><p class="mut">This realm opens when your class starts ${r.n.toLowerCase()}, or as soon as you get your first result in it. In free mode you can explore and practise it now; stars still light only from real results.</p><button id="freeBtn">Switch to free mode</button></div>`:
 `<div class="grid"><section class="panel s4"><h2>Realm status</h2><div class="statgrid" style="grid-template-columns:1fr 1fr;margin-top:10px"><div class="stat"><div class="v">${st.lit}/${st.tot}</div><div class="small mut">stars lit</div></div><div class="stat"><div class="v">${st.inf}%</div><div class="small mut">influence held</div></div></div>
  <div class="hr"></div><p class="small"><b>${conq?"⚑ Capital relit: "+r.capN:"○ Capital: "+r.capN}</b><br><span class="mut">${conq?`Your ${r.mod.toLowerCase()} is fitted to the Halcyon.`:`Light every star here and pass the realm trial (a topic test of 70% or more) to relight it and fit the ${r.mod.toLowerCase()}.`}</span></p>
  ${st.due?`<a class="quest warn" href="#quest" style="margin-top:10px"><span class="grow small"><b>⚠ Shades attacking ${st.due} stars</b><br>Review quest: 6 questions</span><span class="btn gold">Go</span></a>`:""}
  <a class="btn" style="width:100%;margin-top:10px" href="#chart">See it on the map</a>
  <div class="hr"></div><h3>Tech from this realm</h3>${TECH.filter(tc=>tc.t===i+1).map(tc=>{const s=TST()[tc.id];return `<a class="quest" style="margin-top:8px;padding:10px" href="#tech-${tc.id}"><span aria-hidden="true" style="font-size:1.3rem">${tc.ic}</span><span class="grow small"><b>${tc.n}</b><br><span class="${s.on?"":"mut"}">${s.on?"✓ Fitted · "+MKN[s.mk]:"○ "+s.need}</span></span></a>`}).join("")}</section>
  <section class="s8 stack">${subs.map(s=>{const ps=st.ps.filter(p=>p.s===s),l=ps.filter(lit).length;return `<div class="panel" style="padding:14px"><div class="row"><h3 class="grow">${esc(s)}</h3><span class="small mut">${l} of ${ps.length} lit</span></div><div class="bar" style="margin:8px 0 4px"><i style="width:${100*l/ps.length}%;background:${r.hue}"></i></div><table class="resp"><tbody>${ps.map(rowHTML).join("")}</tbody></table></div>`}).join("")}</section></div>`}`};
/* star detail */
V.star=(id)=>{const p=P.find(x=>x.id===id)||P[0],r=R[p.t-1],t=tierOf(p),mm=mismatch(p);
 const SRCI={quiz:"✎",simulation:"🧪","past paper":"📜",activity:"🧩",exam:"🏁",skill:"📐"},W={exam:3,"past paper":2};
 return `<a href="#realm-${p.t}" class="small">‹ ${r.realm}</a>
 <div class="row" style="margin:10px 0 4px;flex-wrap:wrap"><span class="tier t-${t}" style="width:44px;height:44px;font-size:1.2rem" aria-hidden="true">${t==="o"?"○":t.toUpperCase()}</span><div class="grow"><div class="kick" style="color:${r.hue}">${p.id} · ${esc(p.s)}</div><h1 style="font-size:clamp(1.3rem,2.6vw,1.8rem)">${esc(WORD==="student"?p.k:p.o)}</h1></div></div>
 <div class="row" style="margin-bottom:14px;flex-wrap:wrap;gap:8px"><div class="seg" role="group" aria-label="Wording"><button data-w="student" aria-pressed="${WORD==="student"}">Student wording</button><button data-w="official" aria-pressed="${WORD==="official"}">Official spec</button></div>${p.pr?'<span class="chip">🔬 Practical</span>':""}${p.ma?'<span class="chip">📐 Maths skill</span>':""}</div>
 <div class="grid">
 <section class="s7 stack">
  <div class="panel"><h2>What this means</h2><p>${esc(WORD==="student"?p.m:p.k)}</p></div>
  <div class="panel"><h2>Your evidence</h2>
   <div class="statgrid" style="margin-top:10px"><div class="stat"><div class="v">${p.ev==null?"–":p.ev+"%"}</div><div class="small mut">${TN[t]}${p.ev!=null?" star":""}</div></div><div class="stat"><div class="v">${p.n}</div><div class="small mut">marked results</div></div><div class="stat"><div class="v ${isDue(p)?"due":""}">${lit(p)?(isDue(p)?p.inf+"%":"100%"):"–"}</div><div class="small mut">influence</div></div></div>
   <p class="tiny" style="margin-top:8px">Bronze 40%+, Silver 70%+, Gold 85%+. Newer results count more (30-day half-life). Exams count ×3 and past papers ×2.</p>
   ${p.h.length?`<ul class="tl" style="margin-top:6px">${p.h.map(([d,s,sc])=>`<li><span aria-hidden="true" style="width:24px;text-align:center">${SRCI[s]}</span><span class="grow">${s[0].toUpperCase()+s.slice(1)}${W[s]?` <span class="tiny">×${W[s]}</span>`:""}<br><span class="tiny">${day(-d)}</span></span><b>${sc}%</b></li>`).join("")}</ul>`:`<p class="mut small">No results yet. One quick quiz could light this star.</p>`}</div>
  <div class="panel"><h2>Hold the light</h2>${curve(p)}</div>
 </section>
 <section class="s5 stack">
  <div class="panel"><h2>Light it up</h2><p class="small mut">Every one of these saves a marked result.</p>${TECH.filter(tc=>techStars(tc,P).some(x=>x.id===p.id)).map(tc=>{const s=TST()[tc.id];return `<a class="quest" href="#tech-${tc.id}" style="margin-top:8px;padding:10px"><span aria-hidden="true" style="font-size:1.2rem">${tc.ic}</span><span class="grow small">This star powers the <b>${tc.n}</b><br><span class="mut">${s.on?"✓ Fitted · "+MKN[s.mk]+(s.mk<3?": Gold on every star makes it "+MKN[Math.min(3,s.mk+1)]:""):s.need+" · "+s.lit+"/"+s.tot}</span></span></a>`}).join("")}
   <div class="stack" style="margin-top:10px"><button class="gold" style="width:100%" data-demo="a 3-question quick quiz on ${p.id}">✎ Quick quiz · 3 questions</button>
   ${SIMS.filter(s=>s.t===p.t).slice(0,1).map(s=>`<button style="width:100%" data-demo="${s.n}">🧪 ${s.n}</button>`).join("")}
   <button style="width:100%" data-demo="past paper parts tagged ${p.id}">📜 Past paper parts · 2</button><button style="width:100%" data-demo="revision resources for ${p.id}">📚 Resources</button></div></div>
  <div class="panel"><h2>How confident are you?</h2><p class="small mut">Your rating never lights a star. It helps you and your teacher spot where you feel unsure.</p>
   <div class="ratebtns" style="margin:10px 0" role="group" aria-label="Your rating">${["g","a","r"].map(k=>`<button data-r="${k}" aria-pressed="${p.r===k}" class="${RT[k][2]}"><span aria-hidden="true">${RT[k][0]}</span>${RT[k][1]}</button>`).join("")}</div>
   <div class="judge ${mm==="over"?"warn":""}">${judgeText(p,mm)}</div></div>
 </section></div>`};
function judgeText(p,mm){if(p.ev==null)return "<b>No results yet.</b> Try a quick quiz to see if your rating is right.";if(!p.r)return "<b>Not rated yet.</b> Rate yourself, then compare with your results.";
 if(!mm)return `<b>⚖ Honest judge: match.</b> Your rating agrees with your results (${p.ev}%). This counts towards the Honest Judge Codex entry.`;
 return mm==="over"?`<b>⚠ Check this one.</b> You rated it ${RT[p.r][1].toLowerCase()}, but your results are ${p.ev}%. A quick quiz will show which is right.`:`<b>You know more than you think.</b> You rated it ${RT[p.r][1].toLowerCase()}, but your results are ${p.ev}%. You could raise your rating.`}
function curve(p){if(!lit(p))return `<p class="small mut">Once this star is lit, this chart shows how its light fades if you don't review it, and when to come back.</p>`;
 const gap=p.gap,next=p.next,W2=520,H2=150,x0=36,x1=W2-10,dmin=-gap+Math.min(next,0)-4,dmax=Math.max(next,0)+gap*2+4,X=d=>x0+(d-dmin)/(dmax-dmin)*(x1-x0),Y=v=>12+(100-v)/100*(H2-36);
 const inf=d=>d<=next?100:Math.max(25,100*Math.pow(.5,(d-next)/gap));let path="",fut="";for(let d=dmin;d<=dmax;d+=.5){const pt=`${X(d).toFixed(1)},${Y(inf(d)).toFixed(1)} `;if(d<=0)path+=pt;else fut+=pt}
 const tick=[...new Set([dmin,0,next,dmax].map(Math.round))];
 return `<p class="small mut">${isDue(p)?`<span class="due">⚠ The Shades are draining this star.</span> It was due on ${day(next)}. Its light halves every ${gap} days until you review it, but never drops below 25%.`:`Fully lit until <b style="color:var(--ink)">${day(next)}</b>. Review by then and the next gap grows to ${gap>=30?60:gap*2} days.`}</p>
 <svg viewBox="0 0 ${W2} ${H2}" width="100%" role="img" aria-label="Influence over time: 100% until ${day(next)}, then halving every ${gap} days, floor 25%">
 <line x1="${x0}" x2="${x1}" y1="${Y(25)}" y2="${Y(25)}" stroke="rgba(255,181,71,.5)" stroke-dasharray="4 4"/><text x="${x1}" y="${Y(25)-4}" fill="#ffb547" font-size="10" text-anchor="end">floor 25%</text>
 <text x="${x0-6}" y="${Y(100)+4}" fill="#8d97bf" font-size="10" text-anchor="end">100%</text><text x="${x0-6}" y="${Y(25)+4}" fill="#8d97bf" font-size="10" text-anchor="end">25%</text>
 <polyline points="${path}" fill="none" stroke="#7dffb2" stroke-width="3"/><polyline points="${(path.split(" ").slice(-2,-1)[0]||"")+" "+fut}" fill="none" stroke="#b9c8ff" stroke-width="2" stroke-dasharray="5 5"/>
 <line x1="${X(0)}" x2="${X(0)}" y1="6" y2="${H2-22}" stroke="#fff" opacity=".6"/><text x="${X(0)}" y="${H2-6}" fill="#eef2ff" font-size="11" text-anchor="middle">today</text>
 <circle cx="${X(next)}" cy="${Y(100)}" r="6" fill="${isDue(p)?"#ffb547":"#f5b301"}"/><text x="${X(next)}" y="${H2-6}" fill="${isDue(p)?"#ffb547":"#f5b301"}" font-size="11" text-anchor="middle">${isDue(p)?"was due":"review"}</text></svg>
 ${isDue(p)?`<a class="btn gold" href="#quest" style="margin-top:8px">Drive off the Shades now</a>`:""}`}
/* quest flow */
let Q={step:-1,ans:[],picked:null};let WEEKN=2;
V.quest=()=>{const due=P.filter(isDue);
 if(Q.step<0)return `<div class="qwrap"><a href="#bridge" class="small">‹ Bridge</a><div class="panel" style="margin-top:10px"><div class="kick" style="color:var(--fade)">⚠ Review quest · The Glowing Belt</div><h1 style="margin:6px 0">The Shades are draining ${due.length} stars</h1>
  <div class="shades" aria-hidden="true">${blobs()}<span class="beacon"></span></div>
  <p>Your stars ${due.map(p=>`<b>${p.id}</b>`).join(", ")} are past their review date. Answer 6 quick questions from memory. No notes: trying to remember is what makes it stick.</p>
  <ul class="small mut"><li>About 5 minutes. You can stop and come back.</li><li>Each star you get right goes back to 100% and its next review moves out to 30 days.</li><li>Anything you miss stays on your Today list, with a hint. Nothing is taken away.</li></ul>
  <button class="gold" id="qStart" style="margin-top:8px">Begin the quest</button></div></div>`;
 if(Q.step<QUEST.length){const q=QUEST[Q.step],done=Q.picked!=null;return `<div class="qwrap"><div class="row"><span class="kick grow">Question ${Q.step+1} of ${QUEST.length} · ${q.id}</span><button class="ghost small" id="qQuit">Save and stop</button></div>
  <div class="qprog" aria-hidden="true">${QUEST.map((_,k)=>`<i class="${k<Q.step?(Q.ans[k]?"ok":"no"):k===Q.step?"on":""}"></i>`).join("")}</div>
  <div class="panel"><h2 style="font-size:1.3rem" id="qText">${esc(q.q)}</h2><div role="group" aria-labelledby="qText">${q.o.map((o,k)=>`<button class="opt ${done?(k===q.a?"right":k===Q.picked?"wrong":""):""}" data-o="${k}" ${done?"disabled":""}><span class="k" aria-hidden="true">${"ABCD"[k]}</span><span class="grow">${esc(o)}</span>${done&&k===q.a?'<span aria-label="correct answer">✓</span>':done&&k===Q.picked?'<span aria-label="your answer">✗</span>':""}</button>`).join("")}</div>
  ${done?`<div class="fb" role="status"><b>${Q.picked===q.a?"✓ Right.":"✗ Not this time."}</b> ${esc(q.e)}</div><button class="gold" id="qNext" style="margin-top:12px">${Q.step===QUEST.length-1?"See what happened":"Next question"}</button>`:""}</div></div>`}
 // result
 const right=Q.ans.filter(Boolean).length,ids=[...new Set(QUEST.map(q=>q.id))],ok=ids.filter(id=>QUEST.every((q,k)=>q.id!==id||Q.ans[k]));
 return `<div class="qwrap"><div class="panel"><div class="kick">Quest complete · ${right} of ${QUEST.length}</div><h1 style="margin:6px 0">${ok.length===ids.length?"The Shades are driven back":ok.length?"The Shades are pushed back":"The Shades held their ground, for now"}</h1>
  <div class="shades ${ok.length?"won":""}" aria-hidden="true">${blobs()}<span class="beacon"></span></div>
  <ul class="tl">${ids.map(id=>{const g=ok.includes(id);const pp=P.find(x=>x.id===id);return `<li>${tierB(tierOf(pp))}<span class="grow"><b>${id}</b> ${g?"relit to 100%":"still fading"}<br><span class="tiny">${g?"Next review "+day(30)+" (gap grew from 14 to 30 days)":"Back on your Today list tomorrow, with a hint first"}</span></span><span aria-hidden="true">${g?"✓":"↻"}</span></li>`}).join("")}</ul>
  <p class="small mut" style="margin-top:10px">Saved to your results as a quiz on ${ids.join(", ")}. ${right>=3?"Counts towards your weekly streak (3 of 3 this week ✓).":"One more marked result this week keeps your streak."}</p>
  <div class="row" style="margin-top:12px;flex-wrap:wrap"><a class="btn gold" href="#bridge">Back to the bridge</a><a class="btn" href="#realm-7">See the Glowing Belt</a><button id="qAgain">Try the demo again</button></div></div></div>`};
function blobs(){return [[12,10,-160,-40],[60,30,60,-80],[30,55,-120,90],[70,60,160,60],[45,5,20,-140]].map(([l,t,dx,dy])=>`<span class="shade-blob" style="left:${l}%;top:${t}%;--dx:${dx}px;--dy:${dy}px"></span>`).join("")}
/* sims */
V.sims=()=>`<div class="row" style="flex-wrap:wrap;margin-bottom:6px"><h1 class="grow">Simulations</h1><span class="pill">★ <b>${SIMTOT}</b>&nbsp;sim stars</span></div>
 <p class="mut" style="max-width:70ch">Stars come from your <b style="color:var(--ink)">best</b> attempt, so you can never lose one. 6 or 7 out of 10 = ★, 8 or 9 = ★★, 10 out of 10 = ★★★. Sims that aren't out of 10 use the same rule as a percentage (60%, 80%, 100%).</p>
 <div class="panel" style="margin:14px 0"><div class="row" style="flex-wrap:wrap"><h2 class="grow">Ship upgrades from sim stars</h2><span class="small mut">${SIMTOT} stars so far</span></div><div class="row" style="flex-wrap:wrap;gap:8px;margin-top:10px">${UPS.map(([n,k])=>`<span class="chip" style="${SIMTOT>=k?"color:var(--ink);border-color:var(--gold)":""}">${SIMTOT>=k?"✓":"🔒"} ${n} · ${k}★</span>`).join("")}</div><div class="bar" style="margin-top:10px" role="img" aria-label="${SIMTOT} of 18 stars to landing lights"><i style="width:${100*SIMTOT/18}%;background:var(--gold)"></i></div><p class="tiny" style="margin-top:4px">${18-SIMTOT} more stars to fit the landing lights. Every upgrade can be reached: the sims hold ${SIMS.length*3} stars in all.</p></div>
 <div class="cards">${SIMS.map(s=>{const n=simStars(s),locked=fog(s.t-1);return `<article class="card ${locked?"lock":""}"><div class="art" style="background-image:url(img/${s.img}.jpg)"></div><div class="body"><div class="row"><h3 class="grow">${s.n}</h3>${s.real?'<span class="chip" title="One of your real Physics Labs">Real lab</span>':""}</div>
  <span class="small mut">${R[s.t-1].realm} · ${s.ids}</span>
  ${locked?`<p class="small">🔒 Opens with ${R[s.t-1].realm}, or in free mode.</p>`:s.best==null?`${starRow(0)}<p class="small">Not tried yet. Any score of 6 or more earns your first star.</p>`:`${starRow(n)}<p class="small">Best <b>${s.best}/${s.of}</b> from ${s.tries} attempt${s.tries>1?"s":""} · last ${day(-s.last)}</p><p class="small mut">${n===3?"All three stars. Every correct answer still adds evidence to your stars.":`Next star at ${n===2?"10":n===1?"8":"6"}/10.`}</p>`}
  <button ${locked?"disabled":""} data-demo="${s.n}" style="margin-top:auto">${locked?"Locked":s.best==null?"Start":"Play again"}</button></div></article>`}).join("")}</div>`;
/* skills */
let SKV="hangar";
V.skills=()=>{const weak=SK.filter(s=>s.v<50);return `<div class="row vhead" style="flex-wrap:wrap;margin-bottom:12px"><h1 class="grow">Skills and ship</h1><div class="seg" role="group" aria-label="View"><button data-k="hangar" aria-pressed="${SKV==="hangar"}">🚀 Hangar</button><button data-k="earth" aria-pressed="${SKV==="earth"}">🌍 Launch day</button><button data-k="list" aria-pressed="${SKV==="list"}">☰ Skills list</button></div></div>
 ${SKV==="list"?`<div class="panel"><p class="mut">Your ship's core systems are your maths and practical skills. You launched from Earth in week 2 at 70% (every system needs 50%, and 70% overall). A system under 50% now shows "needs a service": practise to fix it. Nothing is ever taken away.</p>${SK.map(s=>`<div class="hr"></div><div class="row" style="flex-wrap:wrap"><span style="font-size:1.4rem" aria-hidden="true">${s.ic}</span><div class="grow"><b>${s.skill}</b>${sysRow(s)}</div><button data-demo="a skills drill: ${s.skill.toLowerCase()}">Practise</button></div>`).join("")}</div>`:
 `<p class="small mut" style="margin:-4px 0 10px">${SKV==="earth"?"A replay of launch day in week 2. Press Attempt launch to watch it. Your skills today are in the Hangar.":`Core systems come from your skills. ${weak.length?`<span class="due">⚠ ${weak.map(s=>s.part).join(", ")} need${weak.length>1?"":"s"} a service.</span>`:""} Conquered realms and sim stars add upgrades.`}</p><iframe class="frame" title="${SKV==="earth"?"Launch day on Earth":"Your ship in the hangar"}. The skills list has the same information as text." src="galaxy.html?embed=1${RM()}#${SKV==="earth"?"earth":"hangar"}"></iframe>`}`};
/* missions */
const MIS0=[
 {t:7,n:"Half-life hunters",parts:"3 parts · 9 marks",ids:"P7.12, P7.13",best:"7/9",st:"done"},
 {t:7,n:"Inside the reactor",parts:"4 parts · 11 marks",ids:"P7.18, P7.20, P7.21",best:"8/11",st:"done"},
 {t:2,n:"Fuse it right",parts:"3 parts · 8 marks",ids:"P2.2, P2.4",best:null,st:"new"},
 {t:2,n:"Graphs that bend",parts:"3 parts · 7 marks",ids:"P2.9, P2.10",best:"2/7",st:"retry"},
 {t:4,n:"Where did the energy go?",parts:"4 parts · 10 marks",ids:"P4.2, P4.5, P4.7",best:null,st:"new"},
 {t:6,n:"Motor effect",parts:"3 parts · 8 marks",ids:"P6.8, P6.9",best:"6/8",st:"done"},
 {t:5,n:"Pressure under water",parts:"3 parts · 7 marks",ids:"P5.5, P5.6",best:null,st:"new"}];
const MIS=LK.missions.map(m=>({t:m.t,n:m.n,parts:m.parts,ids:m.ids.join(", "),best:m.got==null?null:m.got+"/"+m.of,st:m.got==null?"new":m.got/m.of<.5?"retry":"done"}));
V.missions=()=>`<h1>Past paper missions</h1><p class="mut" style="max-width:70ch">Real exam questions, grouped into short missions by realm. Every part comes with the diagram or data it needs. Past papers count double towards your stars. Behind school sign-in only.</p>
 <div class="panel" style="margin:14px 0"><div class="row" style="flex-wrap:wrap"><h2 class="grow">Mission reports from your teacher</h2><span class="tiny">Exams count ×3</span></div><ul class="tl" style="margin-top:6px"><li><span aria-hidden="true">🏁</span><span class="grow"><b>November mock · Paper 1P</b><br><span class="tiny">Marked by your teacher, ${day(-18)}. Fed ${LK.mock} stars.</span></span><b>68/110</b></li><li><span aria-hidden="true">🏁</span><span class="grow"><b>Waves topic test</b><br><span class="tiny">${day(-41)}. Passed the realm trial for the Singing Nebula ⚑</span></span><b>41/50</b></li></ul></div>
 <div class="cards">${MIS.map(m=>{const locked=fog(m.t-1);return `<article class="card ${locked?"lock":""}"><div class="art" style="background-image:url(img/${R[m.t-1].img}.jpg);height:80px"></div><div class="body"><span class="kick" style="color:${R[m.t-1].hue}">${R[m.t-1].realm}</span><h3>${m.n}</h3><span class="small mut">${m.parts} · ${m.ids}</span>
  <p class="small">${locked?"🔒 Opens with this realm, or in free mode.":m.st==="new"?"○ Not tried":m.st==="retry"?`<span class="due">↻ Best ${m.best}: worth another go</span>`:`✓ Best ${m.best}`}</p><button style="margin-top:auto" ${locked?"disabled":""} data-demo="the mission ${m.n}">${locked?"Locked":m.st==="new"?"Start mission":"Try again"}</button></div></article>`}).join("")}</div>
 <p class="tiny" style="margin-top:12px">Mission names and marks are made up. In the real hub, parts come from the question bank, tagged by spec point.</p>`;
/* ship upgrades */
V.tech=(focus)=>{const st=TST(),fitted=TECH.filter(tc=>st[tc.id].on).length,nx=new Set(nextTech(3).map(x=>x.tc.id));
 return `<div class="row vhead" style="flex-wrap:wrap;margin-bottom:6px"><h1 class="grow">Ship upgrades</h1><button class="gold" id="hangarGo">🚀 See your ship</button></div>
 <p class="mut" style="max-width:72ch">Every part of the Halcyon is real physics you have proven. Light every star in a sub-topic to unlock its tech. Relight a realm to fit its big module. Silver stars upgrade a part to Mk II, and Gold to Mk III. <b style="color:var(--ink)">${fitted} of ${TECH.length}</b> fitted.</p>
 <div class="prog" role="img" aria-label="${fitted} of ${TECH.length} upgrades fitted"><i style="width:${100*fitted/TECH.length}%"></i></div>
 <div class="tree" style="margin-top:14px">${R.map((r,i)=>{const ts=TECH.filter(tc=>tc.t===i+1);return `<section class="tcard" aria-label="${r.realm}"><div class="th" style="background-image:url(img/${r.img}.jpg);background-position:${r.pos}"><div><div class="kick" style="color:${r.hue}">Topic ${i+1}</div><b>${fog(i)?"Uncharted realm":r.realm}</b></div></div>
  <div class="tnodes"><span class="tline" aria-hidden="true"></span>${ts.map(tc=>{const s=st[tc.id],cls=s.on?"on":nx.has(tc.id)?"next":"lock",hide=fog(i);return `<button class="tnode ${cls} ${tc.cap?"cap":""}" data-tech="${tc.id}" ${focus===tc.id?'id="tfocus"':""} aria-label="${hide?"Unknown upgrade":tc.n}: ${s.on?"fitted "+MKN[s.mk]:hide?"realm not open yet":s.need}"><span class="ti" aria-hidden="true">${hide?"?":tc.ic}${s.mk>1?`<span class="mk">${MKN[s.mk].slice(3)}</span>`:""}</span><span class="grow"><b>${hide?"???":tc.n}</b>${tc.cap?' <span class="tiny" style="color:var(--gold)">MODULE</span>':""}${tc.req?` <span class="tiny req">⤷ needs ${TECH.find(x=>x.id===tc.req).ic} ${TECH.find(x=>x.id===tc.req).n}</span>`:""}<small>${s.on?"✓ Fitted"+(s.mk?" · "+MKN[s.mk]:"")+" · "+FX(tc):hide?"Opens with this realm":"○ "+s.need+" · "+s.lit+"/"+s.tot}</small></span></button>`}).join("")}</div></section>`}).join("")}</div>
 <div class="panel" id="tdetail" style="margin-top:14px;display:none"></div>`};
function techDetail(id){const tc=TECH.find(x=>x.id===id),s=TST()[id],stars=techStars(tc,P);const d=$("#tdetail");if(!d)return;d.style.display="block";
 d.innerHTML=`<div class="row" style="flex-wrap:wrap"><span style="font-size:2rem" aria-hidden="true">${tc.ic}</span><div class="grow"><div class="kick" style="color:${R[tc.t-1].hue}">${R[tc.t-1].realm}${tc.cap?" · realm module":""}</div><h2>${tc.n} ${s.on?"<span class='chip' style='color:var(--gold);border-color:var(--gold)'>✓ "+MKN[s.mk]+"</span>":""}</h2></div><button class="gold" data-cine="${id}">${s.on?"▶ Watch it fitted":"▶ Preview it"}</button></div>
  ${tc.eq?`<p class="eqline">${tc.eq}</p>`:""}<p class="lore" style="margin-top:8px">${tc.d}</p><p><b>On your ship:</b> ${FX(tc)}</p>${tc.req?`<p class="small">⤷ Builds on the <a href="#tech-${tc.req}">${TECH.find(x=>x.id===tc.req).n}</a>.</p>`:""}${s.on?"":`<p class="due">${s.need} (${s.lit} of ${s.tot} lit).</p>`}
  <div class="row" style="gap:10px;margin-top:8px">${sockets(s.lit,s.tot,tc.ic,56)}<p class="small mut">${s.on?`Powered by ${stars.length} star${stars.length>1?"s":""} you lit:`:`Needs ${stars.length} star${stars.length>1?"s":""} (${s.lit} lit):`}</p></div><div class="row" style="flex-wrap:wrap;gap:6px">${stars.map(p=>`<a class="chip" href="#star-${p.id}">${tierB(tierOf(p)).replace('class="tier','style="width:20px;height:20px;font-size:.65rem" class="tier')} ${p.id}</a>`).join("")}</div>`;
 d.querySelectorAll("[data-cine]").forEach(b=>b.onclick=()=>openCine(b.dataset.cine));d.scrollIntoView({behavior:document.body.classList.contains("rm")?"auto":"smooth",block:"nearest"})}
/* codex */
const BADGES=[["✦","First light","Light your first star.",1,1],["🌿","Branch walker","Light 10 stars in one realm.",1,1],["⚑","Realm keeper","Relight a capital star.",1,1],["⚔","Shade-breaker","Drive off the Shades 3 times.",2,3],["⚖","Honest judge","Have your rating match your results on 25 stars.",P.filter(p=>p.r&&p.ev!=null&&!mismatch(p)).length,25],["🎯","Fair witness","Fix 3 ratings that didn't match your results.",1,3],["★","Three-star scientist","Get 10/10 in any sim.",1,1],["🔥","Steady keeper","Keep a 4-week streak.",5,4],["🧭","Navigator","Get every ship system above 60%.",3,5],["🌌","Halfway home","Light half the galaxy.",P.filter(lit).length,74]];
V.codex=()=>`<h1>Codex</h1><p class="mut" style="max-width:70ch">Everything you have discovered on your journey. Every entry can be earned by anyone who keeps going: there are no prizes for being first.</p>
 <div class="row" style="margin:14px 0;flex-wrap:wrap;gap:10px"><a class="btn gold" href="#replay">▶ Replay my journey</a><span class="small mut">Watch your galaxy light up week by week.</span></div>
 <h2 style="margin:18px 0 10px">Discoveries</h2><div class="cards">${BADGES.map(([ic,n,d,h,need])=>{const got=h>=need;return `<div class="badge-card"><span class="medal ${got?"":"off"}" aria-hidden="true">${ic}</span><div class="grow"><h3>${n} ${got?'<span class="sr">(earned)</span>':""}</h3><p class="small mut">${d}</p>${got?'<p class="small" style="color:var(--gold)">✓ Discovered</p>':`<div class="bar" style="margin-top:6px" role="img" aria-label="${h} of ${need}"><i style="width:${100*h/need}%;background:var(--sky)"></i></div><p class="tiny">${h} of ${need}</p>`}</div></div>`}).join("")}</div>
 <h2 style="margin:22px 0 10px">Realm lore</h2><div class="cards">${R.map((r,i)=>{const st=realmStats(i),open=st.lit>0;return `<article class="card ${open?"":"lock"}"><div class="art" style="background-image:url(img/${r.img}.jpg);background-position:${r.pos};${open?"":"filter:grayscale(1) brightness(.6)"}"></div><div class="body"><h3>${open?r.realm:"Uncharted realm"}</h3><p class="small ${open?"lore":"mut"}">${open?r.lore:"Light your first star in "+r.n.toLowerCase()+" to read this page."}</p>${open&&r.st==="conq"&&st.lit===st.tot?`<p class="small" style="color:var(--gold)">⚑ ${r.capN} burns again.</p>`:""}</div></article>`}).join("")}</div>
 <p class="tiny" style="margin-top:14px">Images: NASA's Nancy Grace Roman Space Telescope first images. Credit NASA, STScI, Caltech/IPAC.</p>`;
V.replay=()=>`<a href="#codex" class="small">‹ Codex</a><h1 style="margin:8px 0 10px">Replay my journey</h1><iframe class="frame" title="Replay: your galaxy lighting up week by week" src="galaxy.html?embed=1${RM()}#replay"></iframe>`;
/* settings */
V.settings=()=>{const rm=document.body.classList.contains("rm"),big=document.body.classList.contains("big");return `<h1>Settings</h1><div class="grid" style="margin-top:14px">
 <section class="panel s6"><h2>How to play</h2><div class="stack" style="margin-top:10px">
  <label class="row quest" style="cursor:pointer"><input type="radio" name="m" value="story" ${MODE==="story"?"checked":""}><span class="grow"><b>🎮 Story mode</b><br><span class="small mut">Realms, sims and missions open as your class reaches them. Launch from Earth first. Best for most people.</span></span></label>
  <label class="row quest" style="cursor:pointer"><input type="radio" name="m" value="free" ${MODE==="free"?"checked":""}><span class="grow"><b>🧭 Free mode</b><br><span class="small mut">Everything is open, to revise anything at any time. Stars still only light from your real results.</span></span></label></div></section>
 <section class="panel s6"><h2>Comfort</h2><div class="stack" style="margin-top:10px">
  <label class="row"><input type="checkbox" id="setRm" ${rm?"checked":""}><span class="grow">Reduce motion<br><span class="tiny">Stops animation. Also follows your device setting.</span></span></label>
  <label class="row"><input type="checkbox" id="setBig" ${big?"checked":""}><span class="grow">Larger text</span></label>
  <label class="row"><input type="checkbox" id="setWord" ${WORD==="official"?"checked":""}><span class="grow">Show the official spec wording first</span></label></div></section>
 <section class="panel s12"><h2>Your data</h2><p class="small mut">Your teacher can see your results and ratings so they can help. Other students never see your galaxy, your results or your rating. Nothing here is ranked.</p></section></div>`};
/* teacher */
V.teacher=()=>{const rnd=(()=>{let s=9;return()=>{s=(s*16807)%2147483647;return(s-1)/2147483646}})();
 const cls=P.map(p=>({id:p.id,t:p.t,v:R[p.t-1].st==="fog"?null:Math.max(15,Math.min(95,(p.ev||45)+Math.round((rnd()-.5)*30)))}));
 const help=[["Student 07","14 stars overdue, no results for 12 days","⚠"],["Student 15","Rated ▲ Confident on 6 stars where results are under 40%","⚖"],["Student 03","Guidance computer (graphs) at 22%: can't launch yet","🚀"],["Student 21","Strong results but rates most stars ▼ Not confident","⚖"]];
 return `<div class="demo" style="margin-bottom:12px">Teacher-only view (demo). Students never see this page. Names are made up.</div><h1>Class 10B · Physics</h1><p class="mut">24 students · week 12 · current topic: Energy</p>
 <div class="grid" style="margin-top:14px">
 <section class="panel s4"><h2>This week</h2><div class="statgrid" style="grid-template-columns:1fr 1fr;margin-top:10px"><div class="stat"><div class="v">19/24</div><div class="small mut">kept their streak (3+ results)</div></div><div class="stat"><div class="v">412</div><div class="small mut">marked results</div></div><div class="stat"><div class="v">63</div><div class="small mut">review quests passed</div></div><div class="stat"><div class="v due">5</div><div class="small mut">with 10+ overdue stars</div></div></div></section>
 <section class="panel s8"><h2>Might need a word</h2><p class="small mut">Flagged by the evidence, not by rank. Sorted by how much help might change things.</p><ul class="tl">${help.map(h=>`<li><span aria-hidden="true">${h[2]}</span><span class="grow"><b>${h[0]}</b><br><span class="small mut">${h[1]}</span></span><button class="small" data-demo="${h[0]}'s star chart">Open</button></li>`).join("")}</ul></section>
 <section class="panel s12"><div class="row" style="flex-wrap:wrap"><h2 class="grow">Class evidence by spec point</h2><span class="small"><span class="tier t-g" style="width:18px;height:18px;font-size:.6rem">G</span> 85%+ <span class="tier t-s" style="width:18px;height:18px;font-size:.6rem">S</span> 70%+ <span class="tier t-b" style="width:18px;height:18px;font-size:.6rem">B</span> 40%+ <span class="tier t-o" style="width:18px;height:18px;font-size:.6rem">○</span> under 40% or none</span></div>
  ${R.map((r,i)=>{const c=cls.filter(x=>x.t===i+1);return `<div style="margin-top:12px"><div class="small"><b>${r.n}</b> <span class="mut">· ${r.realm}</span></div><div class="heat" style="margin-top:4px">${c.map(x=>{const t=x.v==null||x.v<40?"o":x.v>=85?"g":x.v>=70?"s":"b";return `<button class="t-${t}" data-heat="${x.id}: class average ${x.v==null?"no results yet":x.v+"%"}" aria-label="${x.id}: class average ${x.v==null?"no results yet":x.v+"%"}">${t==="o"?"":t.toUpperCase()}</button>`}).join("")}</div></div>`}).join("")}
  <p class="tiny" style="margin-top:10px">Tap a square to see its spec point. Squares are class averages, made up.</p></section></div>`};
/* ---------- router ---------- */
function route(){const h=(location.hash||"#bridge").slice(1),m=h.match(/^([a-z]+)(?:-(.+))?$/)||["","bridge"];let v=m[1],arg=m[2];
 if(v==="chart"&&arg==="list"){CHART="list"}
 if(!V[v])v="bridge";if(v==="realm"&&!(+arg>=1&&+arg<=8))arg="1";if(v==="star"&&!P.some(x=>x.id===arg))arg=P[0].id;if(v==="quest"&&!["quest"].includes(LAST))Q={step:-1,ans:[],picked:null};
 $("#view").innerHTML=V[v](arg);LAST=v;chrome(v==="realm"||v==="star"?"chart":v==="tech"?"tech":v==="quest"?"bridge":v==="replay"?"codex":v);bind();
 if(SCROLL)scrollTo(0,0);SCROLL=true;const h1=$("#view h1");if(h1&&FOCUS){h1.setAttribute("tabindex","-1");h1.focus({preventScroll:true})}FOCUS=true;
 document.title=(h1?h1.textContent+" · ":"")+"Lightkeeper"}
let LAST="",SCROLL=true,FOCUS=false;
function rerender(){SCROLL=false;FOCUS=false;route()}
function bind(){
 document.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{CHART=b.dataset.c;rerender()});
 document.querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>{FILTER=b.dataset.f;rerender()});
 document.querySelectorAll("[data-star]").forEach(r=>{r.onclick=()=>location.hash="#star-"+r.dataset.star;r.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();r.click()}}});
 document.querySelectorAll("[data-w]").forEach(b=>b.onclick=()=>{WORD=b.dataset.w;try{localStorage.setItem("lk-word",WORD)}catch(e){}rerender()});
 document.querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>{const id=location.hash.slice(6),p=P.find(x=>x.id===id);p.r=b.dataset.r;rerender();toast("<b>Rating saved.</b> It's kept with your past ratings so you can see how your confidence changes.")});
 document.querySelectorAll("[data-tech]").forEach(b=>b.onclick=()=>techDetail(b.dataset.tech));
 document.querySelectorAll("[data-scan]").forEach(b=>b.onclick=()=>{SCAN=b.dataset.scan;const f=$("#view iframe");document.querySelectorAll("[data-scan]").forEach(x=>x.setAttribute("aria-pressed",x===b));if(f&&f.contentWindow)f.contentWindow.postMessage({lk:"band",v:SCAN},"*");const bn=$("#bandNote");if(bn)bn.textContent=BANDN[SCAN];const sl=$("#scanList");if(sl)sl.innerHTML=scanList()});
 const hg=$("#hangarGo");if(hg)hg.onclick=()=>openCine("none");
 const tf=$("#tfocus");if(tf)setTimeout(()=>techDetail(tf.dataset.tech),30);
 document.querySelectorAll("[data-heat]").forEach(b=>b.onclick=()=>toast("<b>"+esc(b.dataset.heat)+"</b>"));
 document.querySelectorAll("[data-demo]").forEach(b=>b.onclick=()=>DEMO(b.dataset.demo));
 document.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{SKV=b.dataset.k;rerender()});
 const fb=$("#freeBtn");if(fb)fb.onclick=()=>setMode("free");
 document.querySelectorAll("input[name=m]").forEach(i=>i.onchange=()=>setMode(i.value));
 const rm=$("#setRm");if(rm)rm.onchange=()=>{document.body.classList.toggle("rm",rm.checked);try{localStorage.setItem("lk-rm",rm.checked?"1":"")}catch(e){}};
 const bg=$("#setBig");if(bg)bg.onchange=()=>{document.body.classList.toggle("big",bg.checked);try{localStorage.setItem("lk-big",bg.checked?"1":"")}catch(e){}};
 const sw=$("#setWord");if(sw)sw.onchange=()=>{WORD=sw.checked?"official":"student";try{localStorage.setItem("lk-word",WORD)}catch(e){}};
 const qs=$("#qStart");if(qs)qs.onclick=()=>{Q.step=0;Q.picked=null;rerender();FOCUS=true};
 document.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{Q.picked=+b.dataset.o;Q.ans[Q.step]=Q.picked===QUEST[Q.step].a;SCROLL=false;FOCUS=false;route();const n=$("#qNext");if(n)n.focus()});
 const qn=$("#qNext");if(qn)qn.onclick=()=>{Q.step++;Q.picked=null;SCROLL=true;FOCUS=true;route();
  if(Q.step>=QUEST.length){const ids=[...new Set(QUEST.map(q=>q.id))];if(Q.ans.filter(Boolean).length>=3)WEEKN=3;ids.forEach(id=>{if(QUEST.every((q,k)=>q.id!==id||Q.ans[k])){const p=P.find(x=>x.id===id);p.next=30;p.gap=30;p.inf=100}});chrome("bridge");setTimeout(()=>{const s=document.querySelector(".shades");if(s)s.classList.add("won")},80)}};
 const qq=$("#qQuit");if(qq)qq.onclick=()=>{location.hash="#bridge";toast("<b>Progress saved.</b> Pick up the quest from your Today list.")};
 const qa=$("#qAgain");if(qa)qa.onclick=()=>{WEEKN=2;P.forEach(p=>{if(["P7.5","P7.11","P7.12","P7.13"].includes(p.id)){const o=LK0.find(x=>x.id===p.id);Object.assign(p,{next:o.next,gap:o.gap,inf:o.inf})}});Q={step:-1,ans:[],picked:null};rerender()};
}
const LK0=JSON.parse(JSON.stringify(P));
try{if(localStorage.getItem("lk-rm"))document.body.classList.add("rm");if(localStorage.getItem("lk-big"))document.body.classList.add("big")}catch(e){}
addEventListener("hashchange",()=>{const m=$("#cine");if(m&&m.classList.contains("open")){const b=$("#cineClose");if(b)b.click()}route()});route();
</script></body></html>
