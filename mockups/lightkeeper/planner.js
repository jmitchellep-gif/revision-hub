/* Revision planner mock-up: exams and free times, a weekly timetable, and "How long have you got?" sessions.
   Uses the same made-up student as the dashboard (home.js gives icons, topics, story words and the toast).
   Colours come from tokens.css only. Everything a student changes is saved in this browser, with Undo and Redo. */
(function(){
const {ic,esc,stIcon,toast,TOPICS,W}=HK;
const $=s=>document.querySelector(s);
const STORE="lk-planner-1";
const DAYS=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
const MON=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
/* today's real date (so it agrees with Home); the time of day stays 12:46 so the demo always has an evening session ahead */
const TODAY=(n=>new Date(n.getFullYear(),n.getMonth(),n.getDate()))(new Date()),NOWD=(TODAY.getDay()+6)%7,NOWM=12*60+46;
const WEEK0=new Date(TODAY.getFullYear(),TODAY.getMonth(),TODAY.getDate()-NOWD);
const addDays=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
const fmtD=(d,yr)=>`${DAYS[(d.getDay()+6)%7]} ${d.getDate()} ${MON[d.getMonth()]}${yr&&d.getFullYear()!==2026?" "+d.getFullYear():""}`;
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const parseISO=s=>{const [y,m,d]=s.split("-").map(Number);return new Date(y,m-1,d)};
const hm=m=>`${String(Math.floor(m/60)).padStart(2,"0")}:${String(m%60).padStart(2,"0")}`;
const dur=m=>m<60?`${m} min`:`${Math.floor(m/60)} h${m%60?" "+m%60:""}`;
const weeksTo=d=>Math.max(0,Math.round((d-TODAY)/(7*864e5)));
/* typing beats picking: 1730, 17:30, 5.30pm, 930 all work */
function parseTime(v){v=String(v).trim().toLowerCase();const pm=/pm/.test(v),am=/am/.test(v);v=v.replace(/[^0-9:.]/g,"");let h,m;
 if(/[:.]/.test(v)){[h,m]=v.split(/[:.]/).map(Number)}else if(v.length<=2){h=+v;m=0}else{h=+v.slice(0,-2);m=+v.slice(-2)}
 if(isNaN(h)||isNaN(m)||m>59)return null;if(pm&&h<12)h+=12;if(am&&h===12)h=0;if(!pm&&!am&&h>=1&&h<=6)h+=12;if(h>23)return null;return h*60+m}
function parseDate(v){v=String(v).trim();let m=v.match(/^(\d{1,2})[\/\s.-]+(\d{1,2}|[a-z]+)(?:[\/\s.-]+(\d{2,4}))?$/i);if(!m)return null;
 let mo=isNaN(+m[2])?MON.findIndex(x=>m[2].toLowerCase().startsWith(x.toLowerCase())):+m[2]-1;if(mo<0)return null;
 let y=m[3]?(+m[3]<100?2000+ +m[3]:+m[3]):(mo>=TODAY.getMonth()?2026:2027);const d=new Date(y,mo,+m[1]);return isNaN(d)?null:d}

/* ---------------- subjects ---------------- */
const SJ=[{k:"phys",n:"Physics",s:"Physics"},{k:"chem",n:"Chemistry",s:"Chem"},{k:"bio",n:"Biology",s:"Bio"},{k:"maths",n:"Maths",s:"Maths"},
 {k:"eng",n:"English",s:"English"},{k:"hist",n:"History",s:"History"},{k:"lang",n:"French",s:"French"},{k:"geog",n:"Geography",s:"Geog"}];
const sj=k=>SJ.find(x=>x.k===k)||SJ[0];

/* ---------------- made-up starting state ----------------
   Exam dates from Pearson's final International GCSE summer 2027 timetable (checked 22 Dec 2026):
   https://qualifications.pearson.com/content/dam/pdf/Support/Examination-timetables-for-Edexcel-International-GCSE/int-gcse-summer-2027-final.pdf */
const DEFAULT=()=>({
 exams:[{id:1,sj:"eng",p:"English Language Paper 1",d:"2027-05-24"},{id:2,sj:"bio",p:"Science Paper 1B",d:"2027-05-11"},{id:3,sj:"maths",p:"Maths Paper 1H",d:"2027-05-14"},
  {id:4,sj:"hist",p:"History Paper 1",d:"2027-05-20"},{id:5,sj:"chem",p:"Science Paper 1C",d:"2027-05-18"},{id:6,sj:"eng",p:"English Literature Paper 1",d:"2027-05-12"},
  {id:7,sj:"phys",p:"Science Paper 1P",d:"2027-05-25"},{id:8,sj:"lang",p:"French Paper 1",d:"2027-05-26"},{id:9,sj:"maths",p:"Maths Paper 2H",d:"2027-05-27"}],
 avail:[[[990,1170]],[[990,1170]],[[990,1050]],[[990,1170]],[[960,1050]],[[570,750]],[[840,1020]]],
 targets:{phys:165,chem:90,bio:90,maths:120,eng:90,hist:60,lang:60},
 blocks:[{id:1,sj:"phys",d:0,s:1005,len:45,rep:1},{id:2,sj:"maths",d:0,s:1065,len:45,rep:1},{id:3,sj:"eng",d:0,s:1125,len:30,rep:1},
  {id:4,sj:"phys",d:1,s:1020,len:60,rep:1},{id:5,sj:"chem",d:1,s:1095,len:45,rep:1},
  {id:6,sj:"bio",d:2,s:990,len:45,rep:1},
  {id:7,sj:"maths",d:3,s:990,len:45,rep:1},{id:8,sj:"hist",d:3,s:1050,len:60,rep:1},{id:9,sj:"lang",d:3,s:1125,len:30,rep:1},
  {id:10,sj:"phys",d:4,s:960,len:30,rep:1},
  {id:11,sj:"chem",d:5,s:570,len:45,rep:1},{id:12,sj:"eng",d:5,s:630,len:60,rep:1},
  {id:13,sj:"phys",d:6,s:840,len:45,rep:1},{id:14,sj:"bio",d:6,s:900,len:45,rep:1}],
 status:window.LK_STUDENT&&LK_STUDENT.id==="new"?{}:{"1":"done","2":"done","3":"missed"},
 nextId:100});
let ST;try{ST=JSON.parse(localStorage.getItem(STORE))}catch(e){}
if(!ST||!ST.blocks)ST=DEFAULT();
const save=()=>{try{localStorage.setItem(STORE,JSON.stringify(ST))}catch(e){}};

/* undo / redo: snapshots of the whole plan */
const UNDO=[],REDO=[];
function change(msg,fn){UNDO.push(JSON.stringify(ST));REDO.length=0;fn();save();render();window.LK_STUDENT&&LK_STUDENT.used&&LK_STUDENT.used(VIEW==="exams"?"dates":"times");/* a rocket part: exam dates or weekly times set */if(msg)toast(`${msg} <button class="linkbtn" data-pl="undo">Undo</button>`)}
function undo(){if(!UNDO.length)return;REDO.push(JSON.stringify(ST));ST=JSON.parse(UNDO.pop());save();render();toast("Undone.")}
function redo(){if(!REDO.length)return;UNDO.push(JSON.stringify(ST));ST=JSON.parse(REDO.pop());save();render();toast("Redone.")}

/* ---------------- physics session builder ---------------- */
/* The priority ladder from the design doc: 1 finish a fix (delayed check) > 2 fading > 3 rating ahead of evidence > 4 weak area fix
   > 5 newly taught, not rated > 6 stretch. Made-up items for the made-up student. k = step kind (colour, icon and word). */
const POOL=[
 {id:"a",r:1,t:3,star:"S28",k:"check",act:"Delayed check",n:"Refraction and refractive index",m:4,why:"You fixed it on Sun 13 Dec. A check a day or more later shows it has stuck.",res:"4 of 4"},
 {id:"b",r:1,t:2,star:"S19",k:"check",act:"Delayed check",n:"Parallel circuits and junctions",m:4,why:"You fixed it on Sat 12 Dec.",res:"3 of 4"},
 {id:"c",r:2,t:7,star:"S52",k:"review",act:"Fading check",n:"Alpha, beta, gamma and detection",m:6,why:"Due since Fri 11 Dec.",res:"5 of 6",book:1},
 {id:"d",r:2,t:1,star:"S9",k:"review",act:"Fading check",n:"Weight and gravitational field strength",m:5,why:"Due since Sun 13 Dec.",res:"4 of 5",book:1},
 {id:"e",r:2,t:3,star:"S23",k:"review",act:"Fading check",n:"Wave equations",m:6,why:"Due today.",res:"6 of 6",book:1},
 {id:"f",r:3,t:2,star:"S16",k:"rate",act:"Rating check",n:"I-V graphs",m:3,why:"Your rating is ahead of your results.",res:"2 of 3"},
 {id:"g",r:3,t:6,star:"S47",k:"rate",act:"Rating check",n:"Magnetic field of a current",m:3,why:"You rated it 5 and haven't been checked yet.",res:"3 of 3"},
 {id:"h",r:4,t:0,k:"learn",act:"Worked example",n:"Graphs: gradient and area",m:8,why:"Graphs is your weakest core skill at 41%.",res:"41% → 52%"},
 {id:"i",r:4,t:2,star:"S18",k:"learn",act:"Spot the error",n:"Series circuits",m:7,why:"3 of your last 5 misses were here.",res:"Fixed",book:1},
 {id:"j",r:4,t:7,star:"S55",k:"learn",act:"Explain it",n:"Activity and half-life",m:7,why:"Your last check was 45%.",res:"Fixed",book:1},
 {id:"k",r:4,t:1,star:"S11",k:"learn",act:"Which is right?",n:"Stopping distances",m:6,why:"You mixed up thinking and braking distance twice.",res:"Fixed",book:1},
 {id:"l",r:5,t:4,star:"S34",k:"rate",act:"Rate 3 new",n:"Work done, GPE and KE, Power",m:2,why:"Taught last week, not rated yet.",res:"3 rated"},
 {id:"m",r:4,t:6,star:"S48",k:"learn",act:"Spot the error",n:"The motor effect",m:7,why:"Your last check was 52%.",res:"Fixed",book:1},
 {id:"n",r:6,t:7,star:"S57",k:"stretch",act:"Exam questions · 11 marks",n:"Inside the reactor",m:15,why:"Fission is strong. Past-paper questions keep it that way.",res:"9 of 11"},
 {id:"o",r:6,t:3,star:"S29",k:"stretch",act:"Exam questions · 6 marks",n:"Total internal reflection",m:9,why:"Strong, and good marks practice.",res:"5 of 6"},
 {id:"p",r:6,t:7,star:"S55",k:"learn",act:"Simulation and quiz",n:"Half-life simulation",m:10,why:"You haven't tried this simulation yet.",res:"Quiz 4 of 5"},
 {id:"q",r:2,t:1,star:"S5",k:"review",act:"Fading check",n:"Velocity-time graphs",m:5,why:"Due Thu 17 Dec.",res:"5 of 5",book:1},
 {id:"s",r:4,t:3,star:"S27",k:"learn",act:"Spot the error",n:"Light, sound and ray diagrams",m:7,why:"A wrong ray diagram caught you out last week.",res:"Fixed",book:1}];
/* fit the pool to this demo student: Fading checks are the stars that are really fading for them (Home and the topic pages agree);
   other steps only appear where the student has made a start on that star (stretch only on main-sequence stars) */
(function(){const S=(window.HK&&HK.S)||[],by=id=>S.find(x=>x.id===id);if(!S.length)return;const isNew=window.LK_STUDENT&&LK_STUDENT.id==="new";
 const keep=POOL.filter(x=>{if(x.k==="review")return false;const st=x.star&&by(x.star);
  if(!x.star)return !isNew;if(!st)return false;
  if(x.id==="l")return st.stage===0;if(x.id==="p")return true;if(x.k==="stretch")return st.stage===3;return st.stage>=1&&!st.fading});
 const fad=S.filter(x=>x.fading).slice(0,5).map((x,i)=>({id:"rv"+i,r:2,t:x.t,star:x.id,k:"review",act:"Fading check",n:x.n,m:5,why:"Due for review.",res:"Reviewed",book:1}));
 let fresh=[];if(isNew){/* Radioactivity first, as Home suggests */const T=(HK.TOPICS||[]).slice().sort((a,b)=>(b.i===7)-(a.i===7));
  fresh=T.map(t=>({id:"nr"+t.i,r:5,t:t.i,k:"rate",act:"Rate",n:`${t.short}: ${S.filter(x=>x.t===t.i).length} key ideas`,m:2,why:"Not rated yet.",res:"Rated"}))
   .concat(T.map(t=>S.find(x=>x.t===t.i)).filter(Boolean).map((x,i)=>({id:"fc"+i,r:6,t:x.t,star:x.id,k:"check",first:1,act:"First Star check",n:x.n,m:4,why:"A first try.",res:"Tried"})))}
 const sk=(HK.SK||[]).slice().sort((a,b)=>a.v-b.v)[0],h=keep.find(x=>x.id==="h");if(h&&sk){h.n=sk.n;h.why=`${sk.n} is your weakest core skill at ${sk.v}%.`;h.res="Builder step done"}
 POOL.splice(0,POOL.length,...keep.filter(x=>!(isNew&&x.id==="l")),...fad,...fresh)})();
const MIX={id:"mix",r:7,t:-1,k:"check",act:"Mixed recall",n:"4 questions from 4 different topics",m:4,why:"Fills the time with quick questions from older work, all mixed together.",res:"3 of 4"};
const KIND={check:{ic:"check",n:"Check",c:"var(--k-check)"},review:{ic:"warn",n:"Review",c:"var(--k-review)"},rate:{ic:"conf",n:"Rating",c:"var(--k-rate)"},
 learn:{ic:"book",n:"Learn",c:"var(--k-learn)"},stretch:{ic:"exam",n:"Stretch",c:"var(--k-stretch)"},brk:{ic:"clock",n:"Break",c:"var(--k-break)"},wrap:{ic:"gem",n:"Finish line",c:"var(--k-wrap)"}};
const topicName=t=>t===0?"Core skills":t<0?"Mixed":TOPICS[t-1].short;
const itemTitle=it=>{if(!it.star||it.first)return it.n;if(HK.story){if(it.k==="check")return `Relight ${it.n}`;if(it.k==="review")return `Review ${it.n}`}return it.n};
const BREAK_AFTER=25,BREAK=5;
const CHECKY=k=>k==="check"||k==="review"||k==="rate";
/* Build a session of `mins` minutes. Rules (see the design note):
   - open with any delayed checks (retrieval after a gap), then follow the priority ladder;
   - interleave: never two steps from the same topic in a row, and avoid two of the same kind in a row;
   - after up to three quick checks, the next step is learning (a fix, a worked example, a simulation) or stretch, so sessions aren't all quizzes;
   - a 5 min break after about 25 min of work (none in sessions under 35 min);
   - keep about 5% spare for the finish line (at least 2 min), so overruns don't break the plan. */
function build(mins,opt={}){
 const skip=opt.skip||new Set(),first=opt.first||[];
 const wrap=mins>=30?Math.max(2,Math.round(mins*.05)):mins>=15?2:1;
 const work=Math.max(4,mins-wrap);
 let cand=[...first,...POOL.filter(x=>!skip.has(x.id)&&!first.includes(x))].filter((x,i,a)=>a.indexOf(x)===i);
 cand.sort((a,b)=>(first.includes(b)-first.includes(a))||a.r-b.r);
 const seq=[];let t=0,since=0,last=null,run=0;
 for(let guard=0;guard<30;guard++){
  const left=work-t;if(left<3)break;
  const needBreak=mins>=35&&since>=BREAK_AFTER-6&&left>=BREAK+6;
  const room=needBreak?left-BREAK:left;
  const fits=cand.filter(x=>x.m<=room);
  const el=fits.filter(x=>!last||x.t!==last.t);
  let pick=el.find(x=>x.r===1)||(run>=3&&el.find(x=>!CHECKY(x.k)))||el.find(x=>!last||x.k!==last.k)||el[0]||fits[0];
  if(!pick){if(room>=3){pick=Object.assign({},MIX,{m:Math.min(room,MIX.m+ (room>6?2:0))})}else break}
  if(needBreak&&room>=3){seq.push({k:"brk",m:BREAK});t+=BREAK;since=0}
  seq.push(Object.assign({},pick));t+=pick.m;since+=pick.m;last=pick;run=CHECKY(pick.k)?run+1:0;cand=cand.filter(x=>x!==pick);
  if(pick.id==="mix")break}
 if(work-t>=3&&!seq.some(x=>x.id==="mix")){const m=Object.assign({},MIX,{m:work-t});seq.push(m);t+=m.m}
 /* spare minutes go to the finish line, never a dangling break */
 while(seq.length&&seq[seq.length-1].k==="brk"){t-=seq.pop().m}
 seq.push({k:"wrap",m:mins-t});
 let at=0;seq.forEach(s=>{s.at=at;at+=s.m});
 return seq}
const booked=seq=>seq.filter(s=>s.book);

/* chain this week's physics sessions: what one session reviews or fixes becomes the next session's delayed checks */
function chain(){const out={};let used=new Set(),carry=null;
 const phys=weekBlocks().filter(b=>b.sj==="phys").sort((a,b)=>a.d-b.d||a.s-b.s);
 phys.forEach(b=>{if(isPast(b)){out[b.id]=null;return}
  const first=carry?carry.map(c=>Object.assign({},c,{id:c.id+"*",r:1,k:"check",act:"Delayed check",m:Math.min(4,c.m),why:`From your session on ${DAYS[carry.d]}.`,book:0})):[];
  const seq=build(b.len,{skip:used,first});seq.forEach(s=>s.id&&used.add(s.id));
  carry=booked(seq);carry.d=b.d;out[b.id]=seq});
 return out}

/* ---------------- week helpers ---------------- */
let WK=0;
const NEWST=window.LK_STUDENT&&LK_STUDENT.id==="new";
const weekBlocks=()=>ST.blocks.filter(b=>b.rep||b.wk===WK||(b.wk==null&&WK===0)).filter(b=>!(NEWST&&(WK<0||WK===0&&b.d<NOWD)));
const isPast=b=>WK<0||(WK===0&&(b.d<NOWD||(b.d===NOWD&&b.s+b.len<=NOWM)));
const statusOf=b=>WK===0?ST.status[b.id]:null;
const nextPhys=()=>weekBlocks().filter(b=>b.sj==="phys"&&!isPast(b)).sort((a,b)=>a.d-b.d||a.s-b.s);
const freeMins=()=>ST.avail.reduce((a,d)=>a+d.reduce((x,[s,e])=>x+e-s,0),0);
const planned=k=>weekBlocks().filter(b=>b.sj===k).reduce((a,b)=>a+b.len,0);

/* ---------------- views ---------------- */
let VIEW=(location.hash.match(/^#(session|week|exams)/)||[,"session"])[1];
let LEN=null,SKIP=new Set(),RUN=null,DONE=null;
{const m=location.hash.match(/mins=(\d+)/);if(m)LEN=Math.min(180,Math.max(10,+m[1]))}
function setView(v){VIEW=v;RUN=null;DONE=null;history.replaceState(null,"","#"+v);render()}

function render(){document.body.classList.toggle("plain",!HK.story);
 $("#sw").innerHTML=HK.storySwitch();
 $("#views").innerHTML=[["session","Today's session","clock"],["week","My week","conf"],["exams","Exams and goals","paper"]].map(([k,n,i])=>`<button aria-selected="${VIEW===k}" data-pl="view" data-v="${k}">${ic(i,20)}${n}</button>`).join("");
 $("#undo").disabled=!UNDO.length;$("#redo").disabled=!REDO.length;
 const m=$("#main");m.className="pl-main v-"+VIEW;
 if(VIEW==="session")m.innerHTML=RUN?runView():DONE?doneView():sessionView();
 else if(VIEW==="week")m.innerHTML=weekView();else m.innerHTML=examsView();
 if(VIEW==="week")requestAnimationFrame(()=>{const g=$(".wk-cols");if(g)g.scrollTop=0})}

/* ---- Today's session ---- */
const CHOICES=[15,30,45,60,90];
function startAt(len){const np=nextPhys()[0],slot=np&&np.d===NOWD?np:null;return slot&&len===slot.len?slot.s:Math.ceil(NOWM/5)*5}
/* what the student sees: quick checks next to each other become one row */
function rows(seq){const out=[];seq.forEach(s=>{const L=out[out.length-1];
 if(CHECKY(s.k)&&L&&L.checks&&L.items[0].k===s.k&&L.items[0].act===s.act)L.items.push(s),L.m+=s.m;else out.push(CHECKY(s.k)?{checks:1,items:[s],at:s.at,m:s.m}:Object.assign({},s))});return out}
function sessionView(){
 const np=nextPhys()[0],slot=np&&np.d===NOWD?np:null;
 const len=LEN||(slot?slot.len:30);
 const seq=build(len,{skip:SKIP}),t0=startAt(len),R=rows(seq);
 const relight=seq.filter(s=>s.k==="check"&&s.star&&!s.first).length,rescue=seq.filter(s=>s.k==="review").length,bk=booked(seq);
 const nxt=nextPhys().find(b=>b.d>NOWD);
 const gain=[relight?`${relight} to ${HK.story?"relight":"confirm"}`:"",rescue?`${rescue} to ${"review"}`:""].filter(Boolean).join(" · ");
 return `<section class="ses-ask">
   <h1>How long have you got?</h1>
   <div class="lens" role="group" aria-label="Session length">${CHOICES.map(c=>`<button class="lenb" aria-pressed="${c===len}" data-pl="len" data-m="${c}">${dur(c)}</button>`).join("")}
    <label class="lenin" title="Type any length, for example 40"><input id="lenIn" inputmode="numeric" value="${CHOICES.includes(len)?"":len}" placeholder="Other" aria-label="Other length in minutes"><span>min</span></label></div>
  </section>
  <section class="ses-body">
   <ol class="steps glass">${R.map(r=>stepRow(r,t0)).join("")}</ol>
   <aside class="fin-card glass">
    <span class="fin-t">${hm(t0)} to ${hm(t0+len)}</span>
    ${gain?`<span class="fin-g">${gain}</span>`:""}
    <button class="btn main big" data-pl="start">${ic("go",22)}Start</button>
    <button class="linkbtn why" data-pl="why">Why this order?</button>
   </aside>
  </section>`}
function stepRow(r,t0){const at=hm(t0+r.at);
 if(r.checks){const n=r.items.length,K=KIND[r.items.some(x=>x.k==="review")?"review":r.items[0].k];
  return `<li class="step" title="${esc(r.items.map(x=>`${x.act}: ${x.n} (${x.m} min)`).join("\n"))}"><span class="when">${at}</span><span class="ico" style="color:${K.c}">${ic(K.ic,20)}</span>
   <span class="ttl"><b>${n>1?`${n} quick checks`:esc(r.items[0].act)}</b><span class="sub">${r.items.map(x=>esc(x.n)).join(" · ")}</span></span><span class="mins">${r.m} min</span><span></span></li>`}
 const K=KIND[r.k];
 if(r.k==="brk")return `<li class="step brk"><span class="when">${at}</span><span class="ico">${ic(K.ic,20)}</span><span class="ttl"><b>Break</b></span><span class="mins">${r.m} min</span><span></span></li>`;
 if(r.k==="wrap")return `<li class="step"><span class="when">${at}</span><span class="ico" style="color:${K.c}">${ic(K.ic,20)}</span><span class="ttl"><b>Finish line</b></span><span class="mins">${r.m} min</span><span></span></li>`;
 return `<li class="step" title="${esc(r.why)}"><span class="when">${at}</span><span class="ico" style="color:${K.c}">${ic(K.ic,20)}</span>
  <span class="ttl"><b>${esc(r.act)}</b><span class="sub">${esc(itemTitle(r))}</span></span><span class="mins">${r.m} min</span>
  <button class="icon quiet sw" data-pl="swap" data-id="${r.id}" title="Swap for something else" aria-label="Swap ${esc(r.n)} for something else">${ic("swap",18)}</button></li>`}

/* run mode: the session bar the student works through */
let TICK=0;
function start(){const len=LEN||((nextPhys()[0]&&nextPhys()[0].d===NOWD)?nextPhys()[0].len:30);
 RUN={seq:build(len,{skip:SKIP}),i:0,left:0,len,paused:false,results:[]};RUN.left=RUN.seq[0].m*60;clearInterval(TICK);TICK=setInterval(tick,1000);render()}
function tick(){if(!RUN||RUN.paused)return;RUN.left--;if(RUN.left<=0&&RUN.seq[RUN.i].k==="brk"){next(true);return}
 const t=$("#clock");if(t){t.textContent=clock(RUN.left);const r=$("#ring");if(r)r.style.setProperty("--p",1-RUN.left/(RUN.seq[RUN.i].m*60))}}
const clock=s=>`${s<0?"+":""}${Math.floor(Math.abs(s)/60)}:${String(Math.abs(s)%60).padStart(2,"0")}`;
function next(done){const s=RUN.seq[RUN.i];RUN.results.push({s,done});RUN.i++;
 if(RUN.i>=RUN.seq.length||RUN.seq[RUN.i].k==="wrap"&&false){}
 if(RUN.i>=RUN.seq.length){clearInterval(TICK);DONE=RUN;RUN=null}else RUN.left=RUN.seq[RUN.i].m*60;render()}
function runView(){const s=RUN.seq[RUN.i],K=KIND[s.k],spent=RUN.seq.slice(0,RUN.i).reduce((a,x)=>a+x.m,0);
 const body=s.k==="brk"?`<span class="tag" style="color:${K.c}">${ic("clock",18)}Break</span><h2>Break</h2><p class="mut big-p">Up next: <b>${esc(itemTitle(RUN.seq[RUN.i+1]||{n:""}))}</b></p>
   <div class="row"><button class="btn main big" data-pl="next" data-done="1">${ic("go",22)}Back early</button></div>`
 :s.k==="wrap"?`<span class="tag" style="color:${K.c}">${ic("gem",18)}Finish line</span><h2>How sure are you now?</h2>
   <div class="rerate">${RUN.results.filter(r=>r.s.star&&r.done).slice(0,4).map(r=>`<div class="rr"><span>${esc(r.s.n)}</span><span class="rates" role="radiogroup">${[1,2,3,4,5].map(v=>`<button role="radio" aria-checked="${v===4}" data-pl="rate" class="conf-${{1:"r",2:"r",3:"a",4:"g",5:"g"}[v]}">${v}</button>`).join("")}</span></div>`).join("")||`<p class="mut">Nothing to re-rate this time.</p>`}</div>
   <div class="row"><button class="btn done big" data-pl="next" data-done="1">${ic("check",22)}Finish session</button></div>`
 :`<span class="tag" style="color:${K.c}">${ic(K.ic,18)}${esc(s.act)} · ${esc(topicName(s.t))}</span><h2>${esc(itemTitle(s))}</h2><p class="mut big-p">${esc(s.why)}</p>
   <div class="actbox"><span class="mut">The ${esc(s.act.toLowerCase())} opens here in the real hub.</span><button class="linkbtn" data-pl="demo-res">Show a made-up result</button><span id="dres" class="dres"></span></div>
   <div class="row"><button class="btn done big" data-pl="next" data-done="1">${ic("check",22)}Done</button><button class="btn quiet" data-pl="next" data-done="0">Skip</button></div>`;
 return `<section class="run">
  <div class="run-line">${RUN.seq.map((x,i)=>`<span class="seg-k ${x.k==="brk"?"k-brk":""} ${i<RUN.i?"past":i===RUN.i?"now":""}" style="flex:${x.m}" title="${esc(x.k==="brk"?"Break":x.k==="wrap"?"Finish line":itemTitle(x))}"></span>`).join("")}</div>
  <div class="run-body">
   <div class="run-card glass">${body}</div>
   <aside class="run-side glass">
    <div class="ring" id="ring" style="--p:${1-RUN.left/(s.m*60)}"><span id="clock">${clock(RUN.left)}</span><small>left in this step</small></div>
    <div class="row" style="justify-content:center"><button class="icon quiet" data-pl="pause" title="${RUN.paused?"Carry on":"Pause"}" aria-label="${RUN.paused?"Carry on":"Pause"}">${RUN.paused?ic("go",20):'<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>'}</button><button class="quiet" data-pl="stop">End session</button></div>
    <p class="cap" style="text-align:center">Step ${RUN.i+1} of ${RUN.seq.length} · ${spent} of ${RUN.len} min</p>
   </aside></div></section>`}
function doneView(){const R=DONE.results.filter(r=>r.s.id&&r.done),bk=R.filter(r=>r.s.book),sk=DONE.results.filter(r=>r.s.id&&!r.done),nxt=nextPhys().find(b=>b.d>NOWD);
 const word=s=>s.k==="check"&&s.star?(HK.story?"relit":"confirmed"):s.k==="review"?"reviewed":"";
 return `<section class="done-wrap glass">
  <span class="tag" style="color:var(--k-wrap)">${ic("gem",18)}Finish line</span><h1>Session complete</h1>
  <ul class="res">${R.map(r=>`<li><span class="kd" style="--kc:${KIND[r.s.k].c}">${ic(KIND[r.s.k].ic,18)}${esc(r.s.act)}</span><span class="mut rs">${esc(r.s.res)}${word(r.s)?" · <b>"+word(r.s)+"</b>":""}</span><b class="rn">${esc(r.s.n)}</b></li>`).join("")}
   ${sk.map(r=>`<li class="skipped"><span class="kd" style="--kc:var(--k-break)">${ic("swap",18)}Skipped</span><span class="mut rs">Back in your next plan</span><b class="rn">${esc(r.s.n)}</b></li>`).join("")}</ul>
  ${bk.length?`<p class="booked">${ic("clock",20)}<span><b>${bk.length} delayed check${bk.length>1?"s":""} booked</b> for ${nxt?`${DAYS[nxt.d]} ${hm(nxt.s)}`:"your next session"}: ${bk.map(r=>esc(r.s.n)).join(", ")}.</span></p>`:""}
  <div class="row"><button class="btn done big" data-pl="back">${ic("check",22)}Done</button><button class="quiet" data-pl="view" data-v="week">See my week</button></div></section>`}

/* ---- My week ---- */
const H0=9*60,H1=21*60;
function weekView(){const wd=addDays(WEEK0,WK*7),ch=chain();
 const blocks=weekBlocks();
 const hours=[];for(let h=H0;h<H1;h+=60)hours.push(h);
 const cols=DAYS.map((d,i)=>{const date=addDays(wd,i),today=WK===0&&i===NOWD;
  return `<div class="wk-day ${today?"today":""}" data-pl="slot" data-d="${i}">
   ${ST.avail[i].map(([s,e])=>`<span class="free" style="top:${pct(s)}%;height:${pct(e)-pct(s)}%" aria-hidden="true"></span>`).join("")}
   ${today?`<span class="nowline" style="top:${pct(NOWM)}%"><i>${hm(NOWM)}</i></span>`:""}
   ${blocks.filter(b=>b.d===i).map(b=>blockHTML(b,ch[b.id])).join("")}</div>`}).join("");
 const nx=[...ST.exams].sort((a,b)=>a.d<b.d?-1:1)[0];
 return `<section class="wk-bar">
   <div class="row"><button class="icon quiet" data-pl="wk" data-n="-1" title="Last week" aria-label="Last week"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
   <h1 class="wk-ttl">${fmtD(wd)} to ${fmtD(addDays(wd,6))}</h1>
   <button class="icon quiet" data-pl="wk" data-n="1" title="Next week" aria-label="Next week">${ic("go",20)}</button>
   <button class="quiet ${WK===0?"hid":""}" data-pl="wk" data-n="0">This week</button></div>
   <span class="grow"></span>
   <span class="legend"><span class="lg-free"></span>Free to revise</span>
   <button class="btn main" data-pl="fill">${ic("go",20)}Fill my week</button></section>
  <section class="wk">
   <div class="wk-grid">
    <div class="wk-head"><span></span>${DAYS.map((d,i)=>{const date=addDays(wd,i);return `<b class="${WK===0&&i===NOWD?"today":""}">${d} <span>${date.getDate()}</span></b>`}).join("")}</div>
    <div class="wk-cols"><div class="wk-hours">${hours.map(h=>`<span style="top:${pct(h)}%">${hm(h)}</span>`).join("")}</div>${cols}</div>
   </div>
   <aside class="wk-side">
    <div class="glass side-card"><span class="tag" style="color:var(--info)">${ic("paper",18)}First exam</span>
     <b class="big-n">${weeksTo(parseISO(nx.d))} weeks</b><span class="mut">${esc(nx.p)} · ${fmtD(parseISO(nx.d))}</span></div>
    <div class="glass side-card"><span class="tag" style="color:var(--main)">${ic("conf",18)}This week</span>
     <ul class="tot">${SJ.filter(s=>ST.targets[s.k]).map(s=>{const p=planned(s.k),t=ST.targets[s.k];return `<li><span class="sjdot" style="background:var(--sj-${s.k})"></span><span class="ell">${s.n}</span><span class="nowrap"><b class="${p<t?"under":""}">${dur(p)}</b><span class="mut"> / ${dur(t)}</span></span></li>`}).join("")}</ul>
</div>
   </aside></section>`}
const pct=m=>(m-H0)/(H1-H0)*100;
function blockHTML(b,seq){const S=sj(b.sj),st=statusOf(b),past=isPast(b),phys=b.sj==="phys";
 const steps=seq?seq.filter(s=>s.k!=="brk"&&s.k!=="wrap"):null;
 const tip=`${S.n} · ${hm(b.s)} to ${hm(b.s+b.len)}${st==="done"?" · Done":st==="missed"?" · Missed":phys&&steps?` · ${steps.length} steps planned`:""}`;
 return `<button class="blk ed-hl sj-${b.sj} ${st||""} ${past&&!st?"past":""}" style="top:${pct(b.s)}%;height:${pct(b.s+b.len)-pct(b.s)}%" data-pl="edit" data-id="${b.id}" title="${tip}">
  <b>${phys?stIcon(2,14):""}${S.s}${st==="done"?ic("check",14):st==="missed"?ic("close",14):""}</b></button>`}

/* the one block editor (opens from the timetable, both for new and existing blocks) */
let ED=null;
function openEditor(b,isNew){ED=Object.assign({},b,{isNew});drawEditor();$("#modal").classList.add("open");setTimeout(()=>{const f=$("#modal [data-autofocus]");f&&f.focus()},30)}
function drawEditor(){const b=ED,phys=b.sj==="phys";
 let seq=null;if(phys){const ch=chain();seq=(!b.isNew&&ch[b.id])||build(b.len)}
 $("#modal").innerHTML=`<div class="mbox pl-ed" role="dialog" aria-modal="true" aria-labelledby="edT">
  <div class="mhead"><h2 id="edT">${b.isNew?"New revision block":`${sj(b.sj).n} · ${DAYS[b.d]} ${hm(b.s)}`}</h2></div>
  <div class="mbody">
   <div class="ed-grid">
    <span class="lbl">Subject</span><div class="chips">${SJ.map(s=>`<button class="chip sjchip" aria-pressed="${s.k===b.sj}" data-pl="ed-sj" data-k="${s.k}"><span class="sjdot" style="background:var(--sj-${s.k})"></span>${s.n}</button>`).join("")}</div>
    <span class="lbl">Day</span><div class="seg dayseg">${DAYS.map((d,i)=>`<button aria-pressed="${i===b.d}" data-pl="ed-d" data-d="${i}">${d}</button>`).join("")}</div>
    <span class="lbl">Time</span><div class="row"><label class="tin">Start <input id="edS" value="${hm(b.s)}" data-autofocus aria-label="Start time"></label>
     <div class="seg lenseg">${[20,30,45,60,90].map(m=>`<button aria-pressed="${m===b.len}" data-pl="ed-len" data-m="${m}">${dur(m)}</button>`).join("")}</div>
     <span class="mut nowrap">to ${hm(b.s+b.len)}</span></div>
    <span class="lbl">Repeat</span><button class="switch" role="switch" aria-checked="${!!b.rep}" data-pl="ed-rep"><span class="tr"></span><span>Every week</span></button>
   </div>
   ${phys?`<div class="ed-plan"><div class="row"><span class="tag" style="color:var(--main)">${stIcon(2,16)} Physics plan for this block</span><span class="grow"></span><span class="cap">${b.d===NOWD&&WK===0?"From your stars today":"Updates from your stars on the day"}</span></div>
     <ol class="mini-steps">${seq.map(s=>`<li><span class="kd" style="--kc:${KIND[s.k].c}">${ic(KIND[s.k].ic,16)}${s.k==="brk"?"Break":s.k==="wrap"?"Finish line":esc(s.act)}</span><span class="ell">${s.k==="brk"||s.k==="wrap"?"":esc(itemTitle(s))}</span><span class="mins">${s.m} min</span></li>`).join("")}</ol></div>`:""}
  </div>
  <div class="mfoot">${b.isNew?`<button class="quiet" data-pl="close">Cancel</button>`:`<button class="quiet del" data-pl="ed-del">${ic("close",18)}Remove block</button>`}
   <span class="grow"></span>${phys&&!b.isNew&&b.d===NOWD&&WK===0?`<button class="btn main" data-pl="ed-open">${ic("go",20)}Open session</button>`:""}<button class="btn done" data-pl="ed-done">${ic("check",20)}Done</button></div></div>`}
function readStart(){const v=$("#edS");if(!v)return true;const m=parseTime(v.value);if(m==null){v.classList.add("bad");toast("Type a time like 1730 or 17:30.");return false}ED.s=m;return true}
function closeEd(){$("#modal").classList.remove("open");ED=null}
function edDone(){if(!readStart())return;const b=ED;const clean={id:b.id,sj:b.sj,d:b.d,s:b.s,len:b.len,rep:b.rep?1:0};if(!clean.rep)clean.wk=WK;
 const clash=weekBlocks().find(x=>x.id!==b.id&&x.d===b.d&&b.s<x.s+x.len&&x.s<b.s+b.len);
 if(clash){toast(`That overlaps ${sj(clash.sj).n} at ${hm(clash.s)}. Pick another time.`);return}
 closeEd();
 change(b.isNew?`${sj(b.sj).n} added on ${DAYS[b.d]} at ${hm(b.s)}.`:`${sj(b.sj).n} saved: ${DAYS[b.d]} ${hm(b.s)} to ${hm(b.s+b.len)}.`,()=>{
  if(b.isNew){clean.id=ST.nextId++;ST.blocks.push(clean)}else{const i=ST.blocks.findIndex(x=>x.id===b.id);ST.blocks[i]=clean}})}

/* Fill my week: spreads each subject's weekly target over the free times left this week.
   Spacing: one block per subject per day, on days as far apart as possible; subjects alternate within an evening. */
function fill(){const startD=WK===0?NOWD:0;let added=0;
 change(null,()=>{
  const busy=d=>weekBlocks().filter(b=>b.d===d);
  const need=SJ.filter(s=>ST.targets[s.k]).map(s=>({k:s.k,left:ST.targets[s.k]-planned(s.k)})).filter(x=>x.left>=20).sort((a,b)=>b.left-a.left);
  for(let round=0;round<6;round++)for(const n of need){if(n.left<20)continue;const len=n.left>=45?45:n.left>=30?30:20;
   const days=[];for(let d=startD;d<7;d++)if(!busy(d).some(b=>b.sj===n.k))days.push(d);
   days.sort((a,b)=>score(n.k,a)-score(n.k,b));
   for(const d of days){const slot=findSlot(d,len);if(slot!=null){ST.blocks.push({id:ST.nextId++,sj:n.k,d,s:slot,len,rep:0,wk:WK});n.left-=len;added++;break}}}
  function score(k,d){const ds=weekBlocks().filter(b=>b.sj===k).map(b=>Math.abs(b.d-d));return -(ds.length?Math.min(...ds):7)+busy(d).length*.3}
  function findSlot(d,len){for(const [s,e] of ST.avail[d]){for(let t=s;t+len<=e;t+=15){if(WK===0&&d===NOWD&&t<NOWM)continue;
   if(!busy(d).some(b=>t<b.s+b.len+5&&b.s<t+len+5))return t}}return null}});
 toast(added?`${added} block${added>1?"s":""} added to your free times. <button class="linkbtn" data-pl="undo">Undo</button>`:"Your week already meets your targets, or there's no free time left.")}

/* ---- Exams and goals ---- */
function examsView(){const ex=[...ST.exams].sort((a,b)=>a.d<b.d?-1:1),first=parseISO(ex[0].d),last=parseISO(ex[ex.length-1].d);
 const span=last-TODAY,P=d=>Math.max(0,Math.min(100,(d-TODAY)/span*100));
 const ph2=addDays(first,-56),ph3=addDays(first,-21);
 const months=[];for(let d=new Date(2027,0,1);d<=last;d=new Date(d.getFullYear(),d.getMonth()+1,1))months.push(d);
 const tgt=Object.values(ST.targets).reduce((a,b)=>a+b,0);
 return `<section class="ex-time glass">
   <div class="tl">
    <span class="ph p1" style="left:0;width:${P(ph2)}%"><b>Little and often</b><small>Every subject, every week</small></span>
    <span class="ph p2" style="left:${P(ph2)}%;width:${P(ph3)-P(ph2)}%"><b>Past papers</b><small>From ${fmtD(ph2)}</small></span>
    <span class="ph p3" style="left:${P(ph3)}%;width:${100-P(ph3)}%"><b>Final review</b><small>From ${fmtD(ph3)}</small></span>
    ${months.map(m=>`<i class="mo" style="left:${P(m)}%">${MON[m.getMonth()]}</i>`).join("")}
    ${ex.map(e=>`<span class="exm" style="left:${P(parseISO(e.d))}%" title="${esc(e.p)} · ${fmtD(parseISO(e.d))}"><span class="sjdot" style="background:var(--sj-${e.sj})"></span></span>`).join("")}
    <span class="now-m"><i>Today</i></span>
   </div></section>
  <section class="ex-cols">
   <div class="glass ex-card"><div class="phead2"><h2>My exams</h2><span class="cap">${ex.length} papers</span><span class="grow"></span><button class="btn" data-pl="ex-add">${ic("go",18)}Add</button></div>
    <ul class="exl">${ex.map(e=>`<li><button class="exrow ed" data-pl="ex-edit" data-id="${e.id}" title="Change or remove"><span class="sjdot" style="background:var(--sj-${e.sj})"></span><span class="ell"><b>${esc(e.p)}</b></span><span class="mut nowrap">${fmtD(parseISO(e.d))}</span></button></li>`).join("")}</ul></div>
   <div class="glass ex-card"><div class="phead2"><h2>When I'll revise</h2><span class="cap">${dur(freeMins())} a week</span></div>
    <ul class="avl">${DAYS.map((d,i)=>`<li><b>${d}</b><span class="rngs">${ST.avail[i].map(([s,e],j)=>`<button class="rng ed-hl" data-pl="av-edit" data-d="${i}" data-j="${j}" title="Change or remove">${hm(s)}–${hm(e)}</button>`).join("")}</span><button class="icon quiet addr" data-pl="av-add" data-d="${i}" title="Add a time on ${d}" aria-label="Add a time on ${d}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button></li>`).join("")}</ul></div>
   <div class="glass ex-card"><div class="phead2"><h2>Each week</h2><span class="cap">${dur(tgt)} of ${dur(freeMins())}</span></div>
    <ul class="tgl">${SJ.filter(s=>ST.targets[s.k]!=null).map(s=>`<li><span class="sjdot" style="background:var(--sj-${s.k})"></span><span class="ell">${s.n}</span>
      <button class="icon quiet" data-pl="tg" data-k="${s.k}" data-n="-15" aria-label="Less ${s.n}" title="15 min less"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M5 12h14"/></svg></button>
      <b class="tgv">${dur(ST.targets[s.k])}</b>
      <button class="icon quiet" data-pl="tg" data-k="${s.k}" data-n="15" aria-label="More ${s.n}" title="15 min more"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button></li>`).join("")}</ul>
    <button class="btn main big fillb" data-pl="fill-go">${ic("go",22)}Fill my week</button></div>
  </section>`}
/* small in-place editors for exams and free times share the one pop-up shell */
function openSmall(title,fields,onDone,onDel){$("#modal").innerHTML=`<div class="mbox pl-ed small-ed" role="dialog" aria-modal="true" aria-labelledby="smT">
  <div class="mhead"><h2 id="smT">${title}</h2></div>
  <div class="mbody"><div class="ed-grid">${fields}</div></div>
  <div class="mfoot">${onDel?`<button class="quiet del" data-pl="sm-del">${ic("close",18)}Remove</button>`:`<button class="quiet" data-pl="close">Cancel</button>`}<span class="grow"></span><button class="btn done" data-pl="sm-done">${ic("check",20)}Done</button></div></div>`;
 SMALL={onDone,onDel};$("#modal").classList.add("open");setTimeout(()=>{const f=$("#modal input");f&&f.focus()},30)}
let SMALL=null;
function examEditor(e){const isNew=!e;e=e||{sj:"phys",p:"",d:"2027-05-25"};let pick=e.sj;
 openSmall(isNew?"Add an exam":"Change exam",`<span class="lbl">Subject</span><div class="chips">${SJ.map(s=>`<button class="chip sjchip" aria-pressed="${s.k===e.sj}" data-pl="sm-sj" data-k="${s.k}"><span class="sjdot" style="background:var(--sj-${s.k})"></span>${s.n}</button>`).join("")}</div>
  <span class="lbl">Paper</span><input id="smP" value="${esc(e.p)}" placeholder="Science Paper 1P">
  <span class="lbl">Date</span><input id="smD" value="${e.d?parseISO(e.d).getDate()+" "+MON[parseISO(e.d).getMonth()]+" "+parseISO(e.d).getFullYear():""}" placeholder="26 May">`,
  ()=>{const p=$("#smP").value.trim(),d=parseDate($("#smD").value);pick=($("#modal .sjchip[aria-pressed=true]")||{}).dataset.k||pick;
   if(!p||!d){toast("Add the paper name and a date like 26 May.");return false}
   change(isNew?`${p} added for ${fmtD(d,1)}.`:`${p} saved.`,()=>{if(isNew)ST.exams.push({id:ST.nextId++,sj:pick,p,d:iso(d)});else Object.assign(ST.exams.find(x=>x.id===e.id),{sj:pick,p,d:iso(d)})});return true},
  isNew?null:()=>change(`${e.p} removed.`,()=>{ST.exams=ST.exams.filter(x=>x.id!==e.id)}))}
function availEditor(d,j){const isNew=j==null,r=isNew?[1020,1140]:ST.avail[d][j];
 openSmall(`${isNew?"Add free time":"Free time"} · ${DAYS[d]}`,`<span class="lbl">From</span><input id="smF" value="${hm(r[0])}"><span class="lbl">To</span><input id="smT2" value="${hm(r[1])}">`,
  ()=>{const a=parseTime($("#smF").value),b=parseTime($("#smT2").value);if(a==null||b==null||b<=a){toast("Type times like 1630 and 1900.");return false}
   change(`${DAYS[d]} free ${hm(a)} to ${hm(b)}.`,()=>{if(isNew)ST.avail[d].push([a,b]);else ST.avail[d][j]=[a,b];ST.avail[d].sort((x,y)=>x[0]-y[0])});return true},
  isNew?null:()=>change(`${DAYS[d]} ${hm(r[0])} to ${hm(r[1])} removed.`,()=>{ST.avail[d].splice(j,1)}))}

/* ---------------- one click listener ---------------- */
document.addEventListener("click",e=>{const a=e.target.closest("[data-pl]");
 if(!a){if(e.target.id==="modal")closeEd();return}
 const k=a.dataset.pl;e.preventDefault();
 if(k==="view")setView(a.dataset.v);
 else if(k==="undo")undo();else if(k==="redo")redo();
 else if(k==="len"){LEN=+a.dataset.m;SKIP=new Set();render()}
 else if(k==="swap"){SKIP.add(a.dataset.id);render();toast(`Swapped. <button class="linkbtn" data-pl="unswap" data-id="${a.dataset.id}">Undo</button>`)}
 else if(k==="unswap"){SKIP.delete(a.dataset.id);render()}
 else if(k==="start")start();
 else if(k==="next")next(a.dataset.done==="1");
 else if(k==="pause"){RUN.paused=!RUN.paused;render()}
 else if(k==="stop"){clearInterval(TICK);DONE=RUN;DONE.results=DONE.results||[];RUN=null;render()}
 else if(k==="back"){DONE=null;render()}
 else if(k==="rate"){a.parentNode.querySelectorAll("button").forEach(b=>b.setAttribute("aria-checked",b===a))}
 else if(k==="demo-res"){const s=RUN.seq[RUN.i];$("#dres").innerHTML=`<b>${esc(s.res)}</b>`}
 else if(k==="why")whyBox();
 else if(k==="wk"){const n=+a.dataset.n;WK=n===0?0:WK+n;render()}
 else if(k==="slot"){const r=a.getBoundingClientRect(),m=H0+Math.round(((e.clientY-r.top)/r.height*(H1-H0))/15)*15;
  const S=SJ.filter(s=>ST.targets[s.k]).sort((x,y)=>(planned(x.k)-ST.targets[x.k])-(planned(y.k)-ST.targets[y.k]))[0];
  openEditor({id:null,sj:S.k,d:+a.dataset.d,s:Math.min(H1-45,m),len:45,rep:0},true)}
 else if(k==="edit"){const b=ST.blocks.find(x=>x.id==a.dataset.id);openEditor(b,false)}
 else if(k==="close")closeEd();
 else if(k==="ed-sj"){readStart();ED.sj=a.dataset.k;drawEditor()}
 else if(k==="ed-d"){readStart();ED.d=+a.dataset.d;drawEditor()}
 else if(k==="ed-len"){readStart();ED.len=+a.dataset.m;drawEditor()}
 else if(k==="ed-rep"){readStart();ED.rep=!ED.rep;drawEditor()}
 else if(k==="ed-done")edDone();
 else if(k==="ed-del"){const b=ED;closeEd();change(`${sj(b.sj).n} on ${DAYS[b.d]} at ${hm(b.s)} removed.`,()=>{ST.blocks=ST.blocks.filter(x=>x.id!==b.id)})}
 else if(k==="ed-open"){const b=ED;closeEd();LEN=b.len;SKIP=new Set();setView("session")}
 else if(k==="fill")fill();
 else if(k==="fill-go"){setView("week");fill()}
 else if(k==="tg"){const s=a.dataset.k,n=+a.dataset.n;change(null,()=>{ST.targets[s]=Math.max(0,Math.min(600,ST.targets[s]+n))})}
 else if(k==="ex-add")examEditor(null);
 else if(k==="ex-edit")examEditor(ST.exams.find(x=>x.id==a.dataset.id));
 else if(k==="av-add")availEditor(+a.dataset.d,null);
 else if(k==="av-edit")availEditor(+a.dataset.d,+a.dataset.j);
 else if(k==="sm-sj"){a.parentNode.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b===a))}
 else if(k==="sm-done"){if(SMALL.onDone()!==false)closeEd()}
 else if(k==="sm-del"){const f=SMALL.onDel;closeEd();f()}
});
document.addEventListener("change",e=>{if(e.target.id==="lenIn"){const v=parseInt(e.target.value,10);if(v>=10&&v<=180){LEN=v;SKIP=new Set();render()}else if(e.target.value)toast("Pick between 10 and 180 minutes.")}});
document.addEventListener("keydown",e=>{const mod=e.ctrlKey||e.metaKey;
 if(e.key==="Escape"&&$("#modal").classList.contains("open")){closeEd();return}
 if(e.key==="Enter"&&$("#modal").classList.contains("open")&&!e.target.closest("button")){e.preventDefault();ED?edDone():(SMALL.onDone()!==false&&closeEd());return}
 if(e.key==="Enter"&&e.target.id==="lenIn"){e.target.blur();return}
 if(mod&&e.key.toLowerCase()==="z"&&!e.shiftKey){e.preventDefault();undo()}
 else if(mod&&(e.key.toLowerCase()==="y"||(e.shiftKey&&e.key.toLowerCase()==="z"))){e.preventDefault();redo()}});
/* story switch lives in home.js; re-draw when it changes */
HK.on(()=>{if($("#main"))render()});

/* "Why this order?": the longer help, behind a small link */
function whyBox(){$("#modal").innerHTML=`<div class="mbox pl-ed" role="dialog" aria-modal="true" aria-labelledby="wyT"><div class="mhead"><h2 id="wyT">Why this order?</h2></div>
 <div class="mbody why-body">
  <p><b>Checks come first.</b> Remembering something after a gap is what makes it stick. A check from an earlier session is the best warm-up.</p>
  <p><b>Topics are mixed.</b> Switching between topics feels harder, but you remember more and get better at spotting which idea a question needs.</p>
  <p><b>What's fading comes before what's new.</b> It's quicker to review something you nearly know than to relearn it later.</p>
  <p><b>Fixes get checked next time, not straight away.</b> Right after a fix everything feels easy. A check on another day shows whether it really stuck.</p>
  <p><b>Breaks are planned.</b> A short break after about 25 minutes keeps you sharper than working until you feel tired.</p>
  <p><b>The plan leaves a little spare time.</b> Everything takes longer than we expect, so the finish line soaks up any overrun.</p></div>
 <div class="mfoot"><span class="grow"></span><button class="btn done" data-pl="close">${ic("check",20)}Done</button></div></div>`;$("#modal").classList.add("open")}

window.PL={build,parseTime,parseDate,chain,get state(){return ST},reset(){ST=DEFAULT();save();render()}};
render();
})();
