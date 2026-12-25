/* "Plan a revision session" pop-up for the Home mock-ups (window.HKP).
   The student picks: our suggestion, one topic, or several topics, and a length.
   It builds a programme from what they've already done: fading stars, weak results,
   ratings ahead of results, untouched stars, simulations and exam questions.
   Needs home.js (HK). Made-up data only. */
window.HKP=(function(){
const {esc,ic}=HK,P=window.LK.points,pt=id=>P.find(x=>x.id===id);
let MODE="suggest",SEL=[2],MINS=30,OPEN=false;
try{const v=JSON.parse(localStorage.getItem("lk-plan")||"null");if(v){MODE=v.m;SEL=v.s;MINS=v.n}}catch(e){}
const save=()=>{try{localStorage.setItem("lk-plan",JSON.stringify({m:MODE,s:SEL,n:MINS}))}catch(e){}};

/* what the student has done on a star: history of its points */
function hist(s){const h=[];s.pts.forEach(id=>{const p=pt(id);if(p&&p.h)p.h.forEach(x=>h.push(x))});
 const by=k=>h.filter(x=>x[1]===k).length,last=h.length?78-Math.max(...h.map(x=>x[0])):null;
 return {n:h.length,quiz:by("quiz"),act:by("activity"),last}}
/* topic summary: confidence ratings (r/a/g) and results */
function topicStats(t){const ps=P.filter(p=>p.t===t.i),r=ps.filter(p=>p.r==="r").length,a=ps.filter(p=>p.r==="a").length,g=ps.filter(p=>p.r==="g").length,ev=ps.filter(p=>p.ev!=null);
 return {r,a,g,n:r+a+g,avg:r+a+g?(r+2*a+3*g)/(r+a+g):null,res:ev.length?Math.round(ev.reduce((x,p)=>x+p.ev,0)/ev.length):null}}
const confBar=(st,w=90)=>st.n?`<span class="cbar" style="width:${w}px" title="${st.g} confident, ${st.a} unsure, ${st.r} not confident"><i style="flex:${st.g};background:var(--conf-g,var(--done))"></i><i style="flex:${st.a};background:var(--conf-a,var(--main))"></i><i style="flex:${st.r};background:var(--conf-r,var(--notyet))"></i></span>`:`<span class="cbar none" style="width:${w}px"></span>`;

/* one step for a star, chosen from its state and its history */
function stepFor(s){const h=hist(s),nm=s.n,t=HK.TOPICS[s.t-1].short,ago=h.last==null?"":h.last===0?"today":h.last===1?"yesterday":`${h.last} days ago`;
 if(s.fading)return {p:1,k:"Quick check",m:3,t:nm,tp:s.t,w:`Due for review. Last practised ${ago}. Four of five right keeps it bright.`,ck:1};
 if(s.stage>=1&&s.ev!=null&&s.ev<50){const fresh=h.quiz>=3;return {p:2,k:fresh?"Spot the error":"Key idea + worked example",m:10,t:nm,tp:s.t,w:`Results average ${s.ev}%.${fresh?` You've done ${h.quiz} quizzes on it, so a new kind of task.`:""} Check booked for your next session.`}}
 if(s.lv>=4&&s.ev!=null&&s.ev<65)return {p:3,k:"Check your rating",m:3,t:nm,tp:s.t,w:`You rated it high, but results are ${s.ev}%.`,ck:1};
 if(s.stage===0)return {p:4,k:"First look",m:6,t:nm,tp:s.t,w:"Not started yet: a key idea card, then rate it."};
 if(s.stage<3&&s.ev!=null)return {p:5,k:HK.story?"Star check":"Check",m:10,t:nm,tp:s.t,w:`At ${s.ev}%. A check now moves it towards ${HK.story?"Main-sequence":"Strong"}.`,ck:1};
 if(s.stage===3)return {p:8,k:"Explain it",m:5,t:nm,tp:s.t,w:`Strong at ${s.ev}%. Last practised ${ago}: explaining it keeps it that way.`,old:h.last||0};
 return null}

function build(){const topics=MODE==="suggest"?HK.TOPICS.map(t=>t.i):SEL.slice(),budget=MINS;
 const pool=HK.S.filter(s=>topics.includes(s.t)).map(s=>{const x=stepFor(s);if(x)x.star=s.id;return x}).filter(Boolean).sort((a,b)=>a.p-b.p||(b.old||0)-(a.old||0));
 /* interleave: never the same topic twice running when there's a choice */
 const out=[];let used=0,checks=0,lastT=0,brk=false;
 if(MODE==="suggest"){for(let i=0;i<3;i++){const q=HK.step(i);if(used+q.mins>budget-8)break;const st=q.star&&HK.S.find(x=>x.id===q.star);
   out.push({k:q.kind,m:q.mins,t:q.title,tp:q.t||0,w:q.why,star:q.star,ck:/check/i.test(q.kind)?1:0});used+=q.mins;lastT=q.t||0;
   if(st){const j=pool.findIndex(x=>x.t===st.n);if(j>=0)pool.splice(j,1)}}}
 const sims=window.LK.sims.filter(x=>topics.includes(x.t)&&(x.best==null||x.best<9)).map(x=>({p:6,k:"Simulation",m:10,t:x.n.replace(/ Lab$/,""),tp:x.t,w:x.best==null?"Not tried yet.":`Best score ${x.best} of 10, ${x.tries} ${x.tries===1?"try":"tries"}.`}));
 const exq={p:7,k:"Exam questions",m:8,t:topics.length===1?HK.TOPICS[topics[0]-1].short+" mixed questions":"Mixed questions on today's topics",tp:topics.length===1?topics[0]:0,w:"Ties today together in exam style."};
 const take=list=>{if(!list.length)return null;let i=list.findIndex(x=>x.tp!==lastT);if(i<0)i=0;return list.splice(i,1)[0]};
 while(pool.length||sims.length){
  let s;
  if(checks>=3){s=pool.find(x=>!x.ck)?take(pool.filter(x=>!x.ck)):take(sims);if(s){const j=pool.indexOf(s);if(j>=0)pool.splice(j,1)}}
  if(!s)s=take(pool)||take(sims);
  if(!s)break;
  const needBrk=!brk&&MINS>=35&&used>=25;
  if(used+s.m+(needBrk?5:0)>budget-exq.m)continue;
  if(needBrk){out.push({br:1,m:5});used+=5;brk=true}
  out.push(s);used+=s.m;lastT=s.tp;checks=s.ck?checks+1:0}
 if(!brk&&MINS>=35&&used>=25&&used+5+exq.m<=MINS){out.push({br:1,m:5});used+=5}
 if(used+exq.m<=MINS){out.push(exq);used+=exq.m}
 return {steps:out,used}}

function html(){const st=HK.story,{steps,used}=build();let n=0,clock=0;
 const modes=[["suggest","Our suggestion","Whatever's most due, across all topics"],["one","One topic","Go deep on a single topic"],["many","Several topics","Mix two or more topics"]];
 return `<div class="hkp-back" data-hkp="cancel"></div><div class="hkp" role="dialog" aria-modal="true" aria-labelledby="hkpT">
 <header class="hkp-h"><h2 id="hkpT">Plan a revision session</h2></header>
 <div class="hkp-b"><div class="hkp-l">
  <div class="hkp-q">What do you want to cover?</div>
  <div class="hkp-modes">${modes.map(([k,t,d])=>`<button data-hkp-mode="${k}" aria-pressed="${MODE===k}"><b>${t}</b><span>${d}</span></button>`).join("")}</div>
  <div class="hkp-q">${MODE==="suggest"?"Topics included":MODE==="one"?"Pick a topic":"Pick your topics"}</div>
  <div class="hkp-topics${MODE==="suggest"?" all":""}">${HK.TOPICS.map(t=>{const s=topicStats(t),on=MODE==="suggest"||SEL.includes(t.i);
   return `<button data-hkp-t="${t.i}" aria-pressed="${on}" ${MODE==="suggest"?"disabled":""}><i class="dot" style="background:${st?t.hue:"var(--info)"}"></i><span class="tn">${esc(t.short)}</span><span class="rbar" title="Results average ${s.res==null?"none yet":s.res+"%"}"><i style="width:${s.res||0}%"></i></span><span class="tl">${t.fog?"new":t.lit+"/"+t.total}</span></button>`}).join("")}</div>
  <div class="hkp-q">How long have you got?</div>
  <div class="hkp-len" role="radiogroup">${[20,30,45,60].map(m=>`<button role="radio" data-hkp-m="${m}" aria-checked="${MINS===m}">${m} min</button>`).join("")}</div>
 </div>
 <div class="hkp-r"><div class="hkp-q">Your programme <span class="mut">· ${steps.filter(x=>!x.br).length} steps · ${used} min</span></div>
  <ol class="hkp-steps">${steps.length?steps.map(s=>{const t0=clock;clock+=s.m;return s.br?`<li class="br"><span class="tm">${t0}′</span><span>Break · 5 min</span></li>`:`<li><span class="tm">${t0}′</span><span class="sn">${++n}</span><span class="grow"><b>${esc(s.t)}</b><span class="cap2">${esc(s.k)} · ${s.m} min · ${esc(s.w)}</span></span>${s.tp?`<i class="dot" style="background:${st?HK.TOPICS[s.tp-1].hue:"var(--info)"}" title="${esc(HK.TOPICS[s.tp-1].short)}"></i>`:""}</li>`}).join(""):`<li class="br">Pick at least one topic.</li>`}</ol>
 </div></div>
 <footer class="hkp-f"><button class="btn quiet" data-hkp="cancel">Cancel</button><span class="mut"></span><button class="btn main" data-hkp="start" ${steps.length?"":"disabled"}>Start · ${used} min</button></footer></div>`}

function render(){let el=document.getElementById("hkPlan");if(!OPEN){if(el)el.remove();return}
 if(!el){el=document.createElement("div");el.id="hkPlan";document.body.appendChild(el)}el.innerHTML=html()}
function open(){OPEN=true;render();const b=document.querySelector(".hkp [data-hkp=start]");if(b)b.focus()}
function close(){OPEN=false;render()}
document.addEventListener("click",e=>{
 if(e.target.closest("[data-hkp-open]")){e.preventDefault();if(window.LK_STUDENT&&LK_STUDENT.planURL){location.href=LK_STUDENT.planURL;return}open();return}
 if(!OPEN)return;
 const m=e.target.closest("[data-hkp-mode]");if(m){MODE=m.dataset.hkpMode;if(MODE==="one")SEL=SEL.slice(0,1);if(!SEL.length)SEL=[2];save();render();return}
 const t=e.target.closest("[data-hkp-t]");if(t&&MODE!=="suggest"){const i=+t.dataset.hkpT;if(MODE==="one")SEL=[i];else SEL=SEL.includes(i)?SEL.filter(x=>x!==i):[...SEL,i];save();render();return}
 const l=e.target.closest("[data-hkp-m]");if(l){MINS=+l.dataset.hkpM;save();render();return}
 const a=e.target.closest("[data-hkp]");if(a){if(a.dataset.hkp==="start"){const {steps}=build(),x=steps.find(z=>!z.br);close();if(!x)return;
   /* the session starts with its first step's real page */
   if(x.k==="Simulation"){const l=HK.LABS.find(l=>l.n.startsWith(HK.TOPICS[x.tp-1].short));if(l){location.href=l.href;return}}
   const kind=x.k==="Quick check"?"Quick check":/^(Star check|Check|Check your rating|Rating check)$/.test(x.k)?"Star check":x.k==="Exam questions"&&x.star?"Exam questions":x.k==="Core skill builder"?"Core skill builder":x.k==="Confidence rating"?"Confidence rating":x.k==="Set-up"?"Set-up":"Topic";
   if(x.k==="Spot the error"&&x.star&&window.LK_TOPIC_PAGES){location.href=`questions/index.html?topic=${LK_TOPIC_PAGES[x.tp]}#${x.star}/spot`;return}
   HK.openTask({kind,t:x.tp||SEL[0]||1,star:x.star,title:x.t})}else close()}});
document.addEventListener("keydown",e=>{if(!OPEN)return;if(e.key==="Escape")close();else if(e.key==="Enter"&&!e.target.closest("button"))document.querySelector(".hkp [data-hkp=start]").click()});
HK.on(()=>OPEN&&render());
return {open,close,build,topicStats,confBar,hist,get mode(){return MODE}};
})();
