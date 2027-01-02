/* Shared Home parts (home-7.html, home-plain.html, planner.html, task-demo.html).
   Reads the same made-up student as the dashboard (data.js, stars.js). Colours come from tokens.css. */
(function(){
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const LK=window.LK,P=LK.points;
const pt=id=>P.find(x=>x.id===id);
/* both marks come from star-rules.js, the same for every target grade */
const TGT=(()=>{try{const t=JSON.parse(localStorage.getItem("lk-profile")||"{}").target;return t==null?6:t}catch(e){return 6}})();
const YT=CosmosStars.RULES.light,BT=CosmosStars.RULES.strong;
const ptTier=p=>p.ev==null?null:p.ev>=BT?3:p.ev>=YT?2:1;
const ptDue=p=>p.ev!=null&&p.ev>=YT&&p.next!=null&&p.next<0;
const TOPICS=[
 {n:"Forces and motion",short:"Forces",img:"lmc-core"},{n:"Electricity",short:"Electricity",img:"orion-nebula"},
 {n:"Waves",short:"Waves",img:"carina-nebula-complex"},{n:"Energy resources and energy transfers",short:"Energy",img:"milky-way-core"},
 {n:"Solids, liquids and gases",short:"Matter",img:"plate-lit",fog:1},{n:"Magnetism and electromagnetism",short:"Magnetism",img:"fornax-a"},
 {n:"Radioactivity and particles",short:"Radioactivity",img:"star-forming-region"},{n:"Astrophysics",short:"Astrophysics",img:"abell-3128",fog:1}];
TOPICS.forEach((t,i)=>{t.i=i+1;t.hue=`var(--arm${i+1})`});
/* demo students: which topics their class hasn't started yet */
if(window.LK_STUDENT&&LK_STUDENT.home)TOPICS.forEach(t=>{t.fog=LK_STUDENT.home.fog.includes(t.i)?1:0});
const S=window.LK_STARS.map(s=>{const ps=s.pts.map(pt),ts=ps.map(ptTier);
 const stage=ts.every(x=>x==null)?0:ts.some(x=>x==null||x===1)?1:ts.every(x=>x===3)?3:2;
 const ev=ps.filter(p=>p.ev!=null),nx=ev.filter(p=>p.next!=null).map(p=>p.next),rs=ps.filter(p=>p.r).map(p=>({r:2,a:3,g:4})[p.r]);
 return Object.assign({},s,{stage,fading:stage>=2&&ps.some(ptDue),ev:ev.length?Math.round(ev.reduce((a,p)=>a+p.ev,0)/ev.length):null,next:nx.length?Math.min(...nx):null,lv:rs.length?Math.round(rs.reduce((a,b)=>a+b,0)/rs.length):null})});
/* fading comes from the star rule itself when this student has results (star-rules.js), so Home and the topic pages always agree */
if(window.CosmosStars&&window.LK_STUDENT&&LK_STUDENT.results){const R=LK_STUDENT.results,now=Date.now();S.forEach(s=>{if(s.stage>=2)s.fading=!!CosmosStars.star(R.filter(r=>r.star===s.id),TGT,now).fading})}
TOPICS.forEach(t=>{const ss=S.filter(s=>s.t===t.i);t.total=ss.length;t.lit=ss.filter(s=>s.stage>=2).length;t.bright=ss.filter(s=>s.stage===3).length;t.stars=ss});

let STORY=true;try{STORY=localStorage.getItem("lk-game")!=="off"}catch(e){}
if(/[?&]story=off/.test(location.search))STORY=false;
/* story off: a key idea counts once it reaches the lighting mark (star-rules.js) */
const MARK=()=>window.CosmosStars?CosmosStars.RULES.light:50;
const W=k=>(STORY?{star:"star",stars:"stars",Stars:"Stars",lit:"lit",map:"Galaxy map"}:{star:"key idea",stars:"key ideas",Stars:"Key ideas",lit:`at ${MARK()}% or more`,map:"Key ideas"})[k];
const SN=()=>STORY?["Nebula","Protostar","Igniting star","Main-sequence star"]:(window.CosmosStars?CosmosStars.PLAIN:["Not started","Started","Getting there","Strong"]);

/* icons: the dashboard's own set */
const IC={rocket:'<path d="M12 2c3 3 4 7 4 11l-4 4-4-4c0-4 1-8 4-11z"/><path d="M8 13l-3 3v3l3-2M16 13l3 3v3l-3-2"/>',map:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
 conf:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',hist:'<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',sim:'<path d="M9 3h6M10 3v6l-5 9a2 2 0 002 3h10a2 2 0 002-3l-5-9V3"/>',
 paper:'<path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 13h8M9 17h6"/>',skills:'<path d="M4 20l6-6M14 4l6 6-8 8-6-6z"/><path d="M15 9l-6 6"/>',obs:'<path d="M3 20h18M5 20V11a7 7 0 0114 0v9"/><path d="M12 4v3M9 14h6"/>',
 exam:'<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 01-2 2H6a2 2 0 01-2-2V5a2 2 0 012-2h9"/>',
 settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
 tools:'<path d="M3 9h18v11H3zM8 9V5h8v4M3 14h18"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',back:'<path d="M15 5l-7 7 7 7"/>',go:'<path d="M9 5l7 7-7 7"/>',check:'<path d="M5 12l5 5 9-10"/>',
 warn:'<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.5"/>',swap:'<path d="M7 7h13l-4-4M17 17H4l4 4"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 book:'<path d="M4 4h7a3 3 0 013 3v14a2 2 0 00-2-2H4zM20 4h-5a1 1 0 00-1 1"/>',gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0116 0"/>',home:'<path d="M3 11l9-7 9 7v9h-6v-6H9v6H3z"/>',calc:'<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8M8 11h2M14 11h2M8 15h2M14 15h2M8 19h2M14 19h2"/>'};
const ic=(n,sz=22)=>`<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;
function stIcon(k,sz=22,fade=false){const c=sz/2,v=["glimmer","proto","young","bright"][k];let g="";
 if(k===0)g=`<circle cx="${c}" cy="${c}" r="${sz*.3}" fill="none" style="stroke:var(--st-glimmer)" stroke-width="1.6" stroke-dasharray="2 2.4"/>`;
 else if(k===1)g=`<circle cx="${c}" cy="${c}" r="${sz*.34}" fill="none" style="stroke:var(--st-proto)" stroke-width="1.6"/><circle cx="${c}" cy="${c}" r="${sz*.14}" style="fill:var(--st-proto)"/>`;
 else{const n=k===2?4:8,R1=sz*(k===2?.44:.47),R2=sz*(k===2?.14:.2);let d="";for(let i=0;i<n*2;i++){const a=-Math.PI/2+i*Math.PI/n,r=i%2?R2:R1;d+=(i?"L":"M")+(c+r*Math.cos(a)).toFixed(2)+" "+(c+r*Math.sin(a)).toFixed(2)}g=(k===3?`<circle cx="${c}" cy="${c}" r="${sz*.32}" style="fill:var(--st-bright)" opacity=".25"/>`:"")+`<path d="${d}Z" style="fill:var(--st-${v})"/>`}
 if(fade)g+=`<circle cx="${c}" cy="${c}" r="${sz*.48}" fill="none" style="stroke:var(--fade)" stroke-width="1.8" stroke-dasharray="3 2.5"/>`;
 return `<svg width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}" aria-hidden="true">${g}</svg>`}

/* ---- the next-step queue: the six priority rules applied to this student (made-up) ---- */
const STEPS=[
 {rule:1,t:3,star:"S28",art:"img/disc/ringed-planet.png",mins:3,kind:"Quick check",
  story:["Relight Refraction","Your fix lit it up. A quick check today keeps it lit."],plain:["Check Refraction and refractive index","Your fix worked. A quick check today keeps it there."],
  why:"You fixed it on Sun 13 Dec and it lit up, then faded overnight, as fresh fixes do. Five questions today keep it lit.",btn:"Start the check",res:"5 of 5 correct",resS:"Refraction relit",resP:"Refraction getting there again"},
 {rule:2,t:7,star:"S52",art:"img/disc/supernova-remnant.png",mins:3,kind:"Quick check",
  story:["Review Alpha, beta, gamma and detection","This star is fading."],plain:["Review Alpha, beta, gamma and detection","Due for review."],
  why:"Last checked Mon 2 Nov. It was due on Fri 11 Dec, so it's starting to slip. Four of five right keeps it bright.",btn:"Start the check",res:"4 of 5 correct",resS:"Alpha, beta, gamma and detection reviewed",resP:"Alpha, beta, gamma and detection reviewed"},
 {rule:3,t:2,star:"S16",art:"img/disc/storm-planet.png",mins:3,kind:"Rating check",
  story:["Check your rating: I-V graphs","3 questions."],plain:["Check your rating: I-V graphs","3 questions."],
  why:"You rated it 4 on Mon 30 Nov, but your last quiz was 36%.",btn:"Check it",res:"2 of 3 correct",resS:"Rating updated to 3",resP:"Rating updated to 3"},
 {rule:4,t:0,skill:"graph",art:"img/disc/comet.png",mins:8,kind:"Core skill builder",
  story:["Data and graphs: gradients","Worked example, then your turn."],plain:["Data and graphs: gradients","Worked example, then your turn."],
  why:"Data and graphs is your weakest core skill at 41%, and 3 of your last 5 misses were gradients.",btn:"Start the builder",res:"Builder finished",resS:"Data and graphs 41% → 52%",resP:"Data and graphs 41% → 52%"},
 {rule:5,t:4,star:"S36",art:"img/disc/red-giant.png",mins:2,kind:"Confidence rating",
  story:["Rate 3 new Energy stars","Taught this week, not rated yet."],plain:["Rate 3 new Energy key ideas","Taught this week, not rated yet."],
  why:"Your class covered Work done, GPE and KE, and Power last week.",btn:"Rate them",res:"3 rated",resS:"3 stars rated",resP:"3 key ideas rated"},
 {rule:6,t:7,star:"S57",art:"img/disc/sun-like-star.png",mins:15,kind:"Exam questions",
  story:["Stretch: Inside the reactor","4 parts · 11 marks"],plain:["Stretch: Inside the reactor","4 parts · 11 marks"],
  why:"Fission is a main-sequence star. Past-paper questions keep it there and earn marks practice.",btn:"Start the questions",res:"9 of 11 marks",resS:"Fission stays on the main sequence",resP:"Fission stays strong"}];
/* demo students (student.js) bring their own next steps */
const LKH=window.LK_STUDENT&&LK_STUDENT.home;if(LKH){STEPS.length=0;STEPS.push(...LKH.steps)}
let Q=STEPS.map((_,i)=>i);
const step=i=>{const s=STEPS[Q[i]];const tp=s.t?TOPICS[s.t-1]:null;return Object.assign({},s,{
 title:(STORY?s.story:s.plain)[0],sub:(STORY?s.story:s.plain)[1],topic:tp?tp.short:"Core skills",hue:tp?tp.hue:"var(--info)",
 kind:STORY?s.kind:s.kind.replace("Star check","Check"),img:tp?`img/thumb/${tp.img}.webp`:"img/thumb/plate-lit.webp",result:STORY?s.resS:s.resP})};
const ors=()=>[step(1),step(2)];
function pick(i){const x=Q.splice(i,1)[0];Q.unshift(x);fire()}
/* the main button opens the real task (full check, 22 Dec: no made-up results on Home) */
/* a star's own page in the dashboard, for the same student (28 Dec): its check, exam questions and way back all live there and follow the story setting; the older topic and question pages don't */
const dashAt=(t,star)=>{const L=window.LK_STUDENT,b=L&&L.planURL?L.planURL.replace(/#.*$/,""):L&&L.offURL?L.offURL().replace(/#.*$/,""):"../student/dashboard.html";return b+"#map/"+t+(star?"/"+star:"")};
function taskHref(s){const slug=s.t&&window.LK_TOPIC_PAGES?LK_TOPIC_PAGES[s.t]:null;
 if(s.kind==="Core skill builder"){const i=SK.findIndex(k=>k.k===s.skill);return i<0?"skills/index.html":dashAt("s"+(i+1))}   // that skill on the Map (2 Jan 2027: every weakest skill opened the same graph lesson)
 if(s.kind==="Rocket")return "home-7.html#rocket";   // before launch the rocket is on Home: #rocket opens its task list
 if(s.carry)return dashAt(0).replace(/#.*$/,"#start/carry");
 if(s.plan)return dashAt(0).replace(/#.*$/,"#start");
 if(s.star&&(s.kind==="Exam questions"||s.kind==="Quick check"||s.kind==="Rating check"))return startAt(s);
 if(!slug)return s.t?dashAt(s.t,s.star):null;
 /* a star's Star check is in its simulation where a lab section covers it (John, 24 Dec); quick checks, rating checks and stars with no lab use the question page */
 const lab=s.star&&s.kind==="Star check"&&window.COSMOS_LAB_MAP&&COSMOS_LAB_MAP[slug],sec=lab&&(lab.stars[s.star]||[])[0];
 if(sec)return `sims/${sec.file||lab.file}?route=${window.LK_ROUTE||"4PH1"}#sim=${sec.sim}&mode=check&from=${s.star}`;
 return s.star&&s.kind==="Star check"?startAt(s):dashAt(s.t,s.star)}
/* straight into a star's quiz or exam questions (pages.js, #start), not the Map (newcomer walk-through, 31 Dec) */
function startAt(s){const x=S.find(y=>y.id===s.star);return dashAt(0).replace(/#.*$/,"#start/"+s.star+"/"+(s.kind==="Exam questions"?"exam":x&&x.fading?"review":"check"))}
function openTask(s){/* ratings are changed on the Confidence page, where the five levels are spelt out; pages with no dashboard behind them use the tool */
 if(s.kind==="Confidence rating"&&window.LK_STUDENT){location.href=dashAt(0).replace(/#.*$/,"#results/conf"+(s.t?"/"+s.t:""));return}
 if(window.LKT&&s.kind==="Confidence rating"){LKT.open(2,s.t);return}
 if(window.LKT&&s.kind==="Set-up"){LKT.open(1);return}
 const h=taskHref(s);if(h)location.href=h;else uc(s.title||"This task")}
function finish(){const s=STEPS[Q[0]];openTask(Object.assign({},s,{title:step(0).title}))}

/* ---- the rest of Home's data ---- */
/* the 4 core skills (John, 16 Dec): S1 Calculations, S2 Data and graphs, S3 Practical skills, S4 Exam technique (includes precise language) */
const SK=[{k:"calc",n:"Calculations",v:74},{k:"graph",n:"Data and graphs",v:41},{k:"prac",n:"Practical skills",v:58},{k:"exam",n:"Exam technique",v:66}];
if(LKH)SK.forEach((k,i)=>k.v=LKH.sk[i]);
const EX=[{n:"Command words",v:71},{n:"6-mark answers",v:48},{n:"Calculations in context",v:63}];
const skStage=v=>v>=75?3:v>=50?2:v>0?1:0;
const WEEK=[["W7",3],["W8",3],["W9",3],["W10",4],["W11",3],["W12",2]];
const RATINGS=[{n:"I-V graphs",said:4,ev:36,k:"over",star:"S16"},{n:"Parallel circuits and junctions",said:4,ev:44,k:"over",star:"S19"},{n:"Fission",said:2,ev:84,k:"under",star:"S57"}];
const LV={1:"r",2:"r",3:"a",4:"g",5:"g"};
const lit=S.filter(s=>s.stage>=2).length,bright=S.filter(s=>s.stage===3).length,fadingN=S.filter(s=>s.fading).length;
const NEAR=[
 {n:"The Hitchhiker's Guide to the Galaxy",kind:"Reward book",img:"img/books/hitchhikers-guide.png",what:"1 more lit star in Radioactivity",v:7,of:8,fin:"gold"},
 {n:"White dwarf",kind:"Discovery card",img:"img/disc/white-dwarf.png",what:"1 more lit in Mains electricity",v:2,of:3,fin:"silver"},
 {n:"Pillars of Creation",kind:"Rare card · 25%",img:"img/orion-nebula.jpg",what:`${Math.max(0,49-lit)} more ${"stars"} lit`,v:lit,of:49,fin:"rare"}];
const SIMS=LK.sims.map(s=>({n:s.n,best:s.best}));
const PAPERS=LK.missions.slice(0,4).map(m=>({n:m.n,parts:m.parts,got:m.got,of:m.of,t:m.t}));

/* ---- places a student can go ---- */
const DEST=()=>[
 {k:"map",n:W("map"),ic:"map",d:`${lit} of ${S.length} ${W("lit")}`},
 {k:"conf",n:"My confidence",ic:"conf",d:"2 to check"},
 {k:"sims",n:"Simulations",ic:"sim",d:`${LK.sims.filter(x=>x.best!=null).length} of ${LK.sims.length} started`},
 {k:"papers",n:"Past papers",ic:"paper",d:"1 new"},
 {k:"core",n:"Core skills",ic:"skills",d:"Graphs 41%"},
 {k:"exam",n:"Exam skills",ic:"exam",d:"6-markers 48%"},
 ...(STORY?[{k:"obs",n:"Observatory",ic:"obs",d:`${Math.floor(lit/3)} cards`}]:[])];
/* built areas open their page; the rest show the "Under construction" card */
const BUILT={core:"skills/index.html"};
function go(k){if(BUILT[k]){location.href=BUILT[k];return}const d=DEST().find(x=>x.k===k);uc(d?d.n:k)}
/* "Under construction": one centred card for every area not built yet (no ×: closes on Done, Esc or a click outside) */
function uc(name){let m=$("#hkUC");if(!m){m=document.createElement("div");m.id="hkUC";m.className="modal uc";m.innerHTML=`<div class="mbox" role="dialog" aria-modal="true" aria-labelledby="hkUCt"><div class="mbody"><span class="uc-k">Under construction</span><h2 id="hkUCt"></h2></div><div class="mfoot"><span></span><button class="done" data-uc-done>Done</button></div></div>`;document.body.appendChild(m);
  m.addEventListener("click",e=>{if(e.target===m||e.target.closest("[data-uc-done]"))m.classList.remove("open")})}
 m.querySelector("#hkUCt").textContent=name;m.classList.add("open");m.querySelector("[data-uc-done]").focus()}

/* a short list of places, in the same centred card (built areas only; no ×) */
function choose(title,items){let m=$("#hkPick");if(!m){m=document.createElement("div");m.id="hkPick";m.className="modal uc pick";m.innerHTML=`<div class="mbox" role="dialog" aria-modal="true" aria-labelledby="hkPickT"><div class="mbody"><h2 id="hkPickT"></h2><ul class="pick-l"></ul></div><div class="mfoot"><span></span><button class="done" data-pick-done>Done</button></div></div>`;document.body.appendChild(m);
  m.addEventListener("click",e=>{if(e.target===m||e.target.closest("[data-pick-done]"))m.classList.remove("open")})}
 m.querySelector("#hkPickT").textContent=title;m.querySelector(".pick-l").innerHTML=items.map(x=>`<li><a href="${esc(x.href)}">${esc(x.n)}</a></li>`).join("");m.classList.add("open");m.querySelector("[data-pick-done]").focus()}
const topicLinks=(hash="")=>TOPICS.map(t=>({n:t.n,href:`topic/${LK_TOPIC_PAGES[t.i]}.html${typeof hash==="function"?hash(t):hash}`}));
const LABS=["Forces","Electricity","Waves","Energy","Matter","Magnetism","Radioactivity","Astrophysics"].map(n=>({n:n+" Lab",href:"sims/"+n.toLowerCase()+"-lab.html"}));

/* ---- toast, story switch, tool chest ---- */
let tT=0;function toast(h){let t=$("#hkToast");if(!t){t=document.createElement("div");t.id="hkToast";t.className="toast";t.setAttribute("role","status");document.body.appendChild(t)}
 t.innerHTML=h;t.classList.add("show");clearTimeout(tT);tT=setTimeout(()=>t.classList.remove("show"),3600)}
const storySwitch=(cls="")=>`<button class="switch hk-story ${cls}" role="switch" aria-checked="${STORY}" title="Story mode: the galaxy, its words and rewards"><span class="tr"></span><span>Story mode</span></button>`;
function setStory(v){STORY=v;try{localStorage.setItem("lk-game",v?"on":"off")}catch(e){}document.body.classList.toggle("plain",!v);fire()}
const EQ=[["average speed = distance moved ÷ time taken","v = s/t"],["acceleration = change in velocity ÷ time taken","a = (v − u)/t"],["force = mass × acceleration","F = m × a"],["weight = mass × gravitational field strength","W = m × g"],
 ["voltage = current × resistance","V = I × R"],["power = current × voltage","P = I × V"],["energy transferred = current × voltage × time","E = I × V × t"],["wave speed = frequency × wavelength","v = f × λ"],
 ["efficiency = useful energy output ÷ total energy output × 100%",""],["work done = force × distance moved","W = F × d"],["kinetic energy = ½ × mass × speed²","KE = ½ × m × v²"],["power = work done ÷ time taken","P = W/t"]];
function tools(){let d=$("#hkDrawer");if(!d){d=document.createElement("aside");d.id="hkDrawer";d.className="drawer";d.setAttribute("aria-label","Tools");document.body.appendChild(d);
  d.innerHTML=`<div class="mhead" style="display:flex;align-items:center;gap:12px;padding:14px 20px;border-bottom:1px solid var(--edge)"><h2 style="flex:1">Tools</h2></div>
  <div class="mbody"><div class="seg" role="tablist" style="width:100%;display:flex"><button style="flex:1" aria-selected="false" data-hk="tcalc">${ic("calc",20)}Calculator</button><button style="flex:1" aria-selected="true">Equations</button><button style="flex:1" aria-selected="false" data-hk="tunits">Units</button></div>
  <ul class="eqs" style="list-style:none;padding:0;margin:14px 0 0">${EQ.map(([w,s])=>`<li style="padding:10px 0;border-top:1px solid var(--edge);display:flex;gap:12px"><span style="flex:1;white-space:nowrap">${esc(w)}</span><b style="white-space:nowrap">${esc(s)}</b></li>`).join("")}</ul></div>`}
 requestAnimationFrame(()=>d.classList.add("open"))}

/* ---- events: one listener, pages mark controls with data-hk ---- */
const subs=[];function fire(){subs.forEach(f=>f())}
document.addEventListener("click",e=>{const sw=e.target.closest(".hk-story");if(sw){setStory(!STORY);return}
 const a=e.target.closest("[data-hk]");const dr=$("#hkDrawer");
 if(dr&&dr.classList.contains("open")&&!e.target.closest("#hkDrawer")&&!(a&&a.dataset.hk==="tools")){dr.classList.remove("open")}
 if(!a)return;const k=a.dataset.hk;e.preventDefault();
 if(k==="start")finish();else if(k==="or")pick(+a.dataset.i);else if(k==="tools")(window.LKT?window.LKT.open():tools());else if(k==="tclose")dr&&dr.classList.remove("open");
 else if(k==="tcalc"||k==="tunits")toast("In the real hub this is the same tool chest as the dashboard.");
 else if(k==="need"){let g=null;try{g=JSON.parse(a.dataset.task||"null")}catch(err){}if(g){openTask(g);return}const r=+a.dataset.or+1,i=Q.findIndex(q=>STEPS[q].rule===r);if(i>=0)pick(i)}
 else if(k==="go")go(a.dataset.d);else if(k==="star"&&LK_TOPIC_PAGE(a.dataset.s))location.href=LK_TOPIC_PAGE(a.dataset.s);else if(k==="star")uc((S.find(s=>s.id===a.dataset.s)||{}).n||W("star"));
 else if(k==="topic"){if(HK.openTopic)HK.openTopic(+a.dataset.t);else uc(TOPICS[+a.dataset.t-1].n)}
 else if(k==="more")uc(a.dataset.uc||"This area")});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){const d=$("#hkDrawer");d&&d.classList.remove("open");const u=$("#hkUC");u&&u.classList.remove("open");const pk=$("#hkPick");pk&&pk.classList.remove("open")}});
/* a star or topic clicked on the framed chart or map: its page, or the Under construction card. The frame sends it by message or by setting this page's address. */
function lkRoute(h){const m=String(h).match(/star-(S\d+)/);if(m&&LK_TOPIC_PAGE(m[1])){location.href=LK_TOPIC_PAGE(m[1]);return}const tp=String(h).match(/(?:topic|realm)-(\d)/);
 if(tp&&!m){const t=+tp[1],f=S.find(s=>s.t===t),pg=f&&LK_TOPIC_PAGE(f.id);if(pg){location.href=pg.split("#")[0];return}if(HK.openTopic){HK.openTopic(t);return}}
 uc(m?((S.find(s=>s.id===m[1])||{}).n||W("star")):tp&&TOPICS[+tp[1]-1]?TOPICS[+tp[1]-1].n:W("star"))}
addEventListener("message",e=>{if(e.data&&e.data.lkNav)lkRoute(e.data.lkNav)});
/* #profile and #tool-0/1/2 open the profile or a tool on Home (the rocket's setup tasks link here) */
function lkOpenHash(){const h=location.hash,t=h.match(/^#tool-([0-2])$/);if(h==="#profile"&&window.LKP){history.replaceState(null,"",location.pathname+location.search);LKP.open();return true}if(t&&window.LKT){history.replaceState(null,"",location.pathname+location.search);LKT.open(+t[1]);return true}return false}
addEventListener("load",()=>setTimeout(lkOpenHash,300));
addEventListener("hashchange",()=>{if(lkOpenHash())return;const h=location.hash;if(!/^#(star|realm|topic)-/.test(h))return;history.replaceState(null,"",location.pathname+location.search);lkRoute(h)});
document.body.classList.toggle("plain",!STORY);

/* ---- small shared renderers ---- */
const bar=(v,n,col)=>`<div class="bar" role="img" aria-label="${v} of ${n}"><i style="width:${n?Math.min(100,100*v/n):0}%;${col?"background:"+col:""}"></i></div>`;
const skyline=(sz=16,cols=13)=>`<div class="hk-sky" style="grid-template-columns:repeat(${cols},1fr)" role="img" aria-label="${lit} of ${S.length} ${W("stars")} ${W("lit")}">${S.map(s=>`<a href="#" data-hk="star" data-s="${s.id}" title="${esc(s.n)}: ${SN()[s.stage]}${s.fading?(STORY?" · fading":" · needs review"):""}" tabindex="-1">${stIcon(s.stage,sz,s.fading)}</a>`).join("")}</div>`;
const confNum=k=>`<b class="conf-${LV[k]}">${k}</b>`;


/* stars grouped by topic: name, each star's stage, count and what needs attention */
/* the topic in class now: a signed-in student's own (LK_STUDENT.home.classT, 0 = none), else the demo's Energy */
const CLASS_T=(h=>h&&h.classT!=null?h.classT:4)(window.LK_STUDENT&&LK_STUDENT.home);
const WARN=`<svg class="wi" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true" style="vertical-align:-.12em"><path d="M12 3.5 2.5 20.5h19z"/><path d="M12 10v4.5M12 17.6v.1"/></svg>`;
const tNote=t=>{const f=t.stars.filter(x=>x.fading).length;if(f)return `<span class="due">${WARN} ${f} ${STORY?"fading":"to review"}</span>`;if(t.fog)return `<span class="cap">${STORY?"In the nebula":"Not started"}</span>`;if(t.i===CLASS_T)return `<span class="cap" style="color:var(--info)">▶ In class now</span>`;if(t.lit===t.total)return `<span class="cap">${ic("check",14)} All ${W("lit")}</span>`;return `<span class="cap">${t.total-t.lit} to go</span>`};
const topicRows=(sz=13,cur,one)=>`<div class="hk-rows ${one?"one":""}">${TOPICS.map(t=>`<a href="#" data-hk="topic" data-t="${t.i}" class="hk-row ${t.i===cur?"cur":""}" title="${esc(t.n)}" style="--c:${t.hue}"><span class="nm">${t.short}</span><span class="ic">${t.stars.map(x=>stIcon(x.stage,sz,x.fading)).join("")}</span><b class="ct">${one&&t.stars.some(x=>x.fading)?'<span class="due">'+WARN+'</span> ':""}${t.lit+"/"+t.total}</b><span class="nt">${tNote(t)}</span></a>`).join("")}</div>`;

/* One next step (31 Dec): inside the one menu the student dashboard is open behind Home, and its plan's first step, the one on the Map, is Home's too. Looked at when Home opens and each time it is shown again */
const PLAN={mixed:["Quick check","Start the check"],review:["Quick check","Start the check"],check:["Star check","Start the check"],learn:["Learn","Start learning"],lab:["Simulation","Open the simulation"],exam:["Exam questions","Start the questions"],set:["Exam questions","Start the questions"],paper:["Timed test","Start the test"],diagnostic:["Diagnostic test","Start the test"],improve:["Improve","Start"],practise:["Practise","Start"],rate:["Confidence rating","Rate them"]};
const OWN=STEPS.slice();let was="";
/* the four core skills as My results has them, with one weakest */
const LOWS=(n,of)=>[n+(n==="Calculations"||n==="Practical skills"?" are":" is")+" your weakest skill",of];
function skillSync(k4){if(k4.low<0)return;const n=SK[k4.low].n,of=k4.v[k4.low]+"% in "+(k4.by==="quiz"?"quizzes":"exam questions"),say=LOWS(n,of);
 SK.forEach((s,i)=>s.v=k4.v[i]||0);
 (LKH.needs||[]).forEach(d=>{if(d.go&&d.go.kind==="Core skill builder"){d.t=say[0];d.d=of;d.go.skill=SK[k4.low].k}});
 OWN.forEach(s=>{if(s.kind==="Core skill builder"){s.story=s.plain=["Core skills: "+n.toLowerCase(),of];s.why=say[0]+", at "+of+".";s.skill=SK[k4.low].k}})}
function planStep(){let x=null,c=null,k4=null;try{const f=window.parent!==window&&window.parent.COSMOS_FRAME&&window.parent.document.getElementById("dash"),w=f&&f.contentWindow,as=(location.search.match(/[?&]as=(\w+)/)||[])[1];if(!w||!w.TopicSpace||!w.TopicSpace.now||!w.Plan||!w.Stu||as&&as!==w.Stu.id)return false;x=w.TopicSpace.now();c=w.TopicSpace.carry();k4=w.TopicSpace.skills()}catch(e){return false}
 const key=JSON.stringify([x,c,k4]);if(key===was)return true;was=key;STEPS.length=0;skillSync(k4);
 if(x){const k=PLAN[x.k]||["Next step","Start"],many=x.ids.length>1,rev=x.k==="mixed"||x.k==="review",o=OWN.find(s=>s.star===x.ids[0])||{};
  STEPS.push({plan:1,rule:rev&&!x.over?2:1,t:x.t,star:x.ids[0],art:"img/disc/"+(rev?"supernova-remnant":"sun-like-star")+".png",mins:x.m,kind:x.over?"Go over again":many?"Review":k[0],btn:x.over?"Start":many?"Start the review":k[1],story:[x.name,""],plain:[x.name,""],why:x.why||o.why||"",res:"",resS:"",resP:""},...OWN.filter(s=>!s.star||!x.ids.includes(s.star)))}
 else STEPS.push(...OWN);
 OWN.forEach(s=>{if(STEPS.length<3&&!STEPS.includes(s))STEPS.push(s)});
 /* a quiz left part-way comes first (newcomer walk-through, 31 Dec); the plan's step stays as another option */
 if(c){if(STEPS[0]&&STEPS[0].plan&&c.ids.length===1&&STEPS[0].star===c.ids[0])STEPS.shift();
  STEPS.unshift({carry:1,rule:1,t:c.t,star:c.ids[0],art:"img/disc/sun-like-star.png",mins:c.m,kind:"Paused",btn:"Carry on",story:[c.name,c.at],plain:[c.name,c.at],why:c.at+".",res:"",resS:"",resP:""})}
 Q=STEPS.map((_,i)=>i);fire();return true}
if(LKH){let n=0;const again=()=>{if(!planStep()&&n++<80)setTimeout(again,150)};addEventListener("load",again);addEventListener("resize",()=>{if(innerWidth)planStep()})
 /* shown again at the same size there is no resize: the menu hides this page's frame and shows it again */
 try{const f=window.frameElement;if(f)new MutationObserver(()=>{if(!f.hidden)setTimeout(planStep)}).observe(f,{attributes:true,attributeFilter:["hidden"]})}catch(e){}}

window.HK={warn:WARN,MARK,uc,openTask,taskHref,choose,topicLinks,LABS,topicRows,tNote,get story(){return STORY},S,TOPICS,STEPS,step,ors,SK,EX,skStage,WEEK,RATINGS,NEAR,SIMS,PAPERS,DEST,lit,bright,fadingN,
 W,SN,ic,stIcon,esc,bar,skyline,confNum,storySwitch,setStory,toast,thresholds:{young:YT,bright:BT,target:TGT},on:f=>{subs.push(f);f()},fire,
 weekNow:()=>{const g=window.LK_STUDENT&&LK_STUDENT.home&&LK_STUDENT.home.glance;return g&&g.reviewsWeek!=null?g.reviewsWeek:window.LK_STUDENT&&LK_STUDENT.id==="new"?0:WEEK[5][1]},get done(){return HK._d||0},set done(v){HK._d=v}};
})();
