/* Lightkeeper student profile (window.LKP). One pop-up, opened from the student's name in the top bar, the same on every page.
   Holds name, course route (4PH1 / 4SD0), exam board, target grade and Story mode. Made-up student data only.
   Target grade rules (John, 16 Dec): one editable target, no easier/harder toggle. It sets game thresholds, starting points
   and next-step priorities, never real scores. Lowering asks for a clear confirm and is flagged to the teacher; raising asks
   for a light confirm. The app never suggests a grade. Route is stored in lk-route (read by tools.js, LKT.route()). */
/* the marks a star needs are set in star-rules.js, the only place they are written down */
if(!window.CosmosStars)document.write('<script src="'+document.currentScript.src.replace(/profile\.js.*$/,"star-rules.js")+'"><\/script>');
window.LKP=(function(){
const {esc,ic}=HK,$=s=>document.querySelector(s);
const BOARDS={edexcel:"Pearson Edexcel International GCSE (IGCSE)"};
const ROUTES={"4PH1":["IGCSE Physics","4PH1","International GCSE Physics: every topic, including Physics-only content.","Edexcel IGCSE Physics"],"4SD0":["IGCSE Double Award","4SD0","International GCSE Science (Double Award): Physics-only content is hidden.","Edexcel IGCSE Double Award"]};
const DEF={name:"Alex",cls:"10B",board:"edexcel",target:6,extra:false};
/* extra time (John 16 and 23 Dec): students set it themselves, no teacher gate. 25% unless the student has set another amount (extraPct), which the student view does. */
const pct=()=>+P.extraPct||25;
/* the same choice as the student view's menu (None, 25%, 50% or Other), one setting for every timed page (ours, 26 Dec) */
const XT=[0,25,50],xtOf=p=>p.extra?(+p.extraPct||25):0;
let P={...DEF};try{Object.assign(P,JSON.parse(localStorage.getItem("lk-profile")||"{}"))}catch(e){}
const route=()=>{const q=(location.search.match(/[?&]route=(4PH1|4SD0)/)||[])[1];if(q)return q;try{const v=localStorage.getItem("lk-route");return ROUTES[v]?v:"4PH1"}catch(e){return "4PH1"}};
let OPEN=false,VIEW="main",D=null,G=null,CONFIRM=false;   // D = draft profile, G = grade being picked
const save=()=>{try{localStorage.setItem("lk-profile",JSON.stringify({...JSON.parse(localStorage.getItem("lk-profile")||"{}"),name:P.name,cls:P.cls,board:P.board,target:P.target,...(P.targetAt?{targetAt:P.targetAt}:{}),extra:!!P.extra,...(P.extra?{extraPct:+P.extraPct||25}:{}),...(P.examYear?{examYear:P.examYear}:{})}));if(P.route)localStorage.setItem("lk-route",P.route)}catch(e){}};
const log=(from,to)=>{try{const L=JSON.parse(localStorage.getItem("lk-target-log")||"[]");L.push({from,to,at:new Date().toISOString(),lowered:to<from});localStorage.setItem("lk-target-log",JSON.stringify(L))}catch(e){}};

/* the summer the student sits their exams (John, 26 Dec), kept as examYear and shared with the student view: this summer's, until July, and the next two */
const years=()=>{const n=new Date(),y=n.getFullYear()+(n.getMonth()>5?1:0),l=[y,y+1,y+2];if(D.examYear&&l.indexOf(D.examYear)<0)l.unshift(D.examYear);return l};
const yearHTML=()=>`<span class="ltseg lkp-seg" role="radiogroup" aria-label="Exam year">${years().map(y=>`<button role="radio" data-lkp-y="${y}" aria-checked="${D.examYear===y}" aria-pressed="${D.examYear===y}">Year ${11-y+new Date().getFullYear()+(new Date().getMonth()>7?1:0)} <small>${y}</small></button>`).join("")}</span>`;

/* top-bar pill: name, then course and board on a second line, because students forget which they're on */
const pill=()=>{const r=ROUTES[route()];return `<button class="pill lkp-pill ed-hl" data-lkp-open title="Your profile">${ic("user",18)}<span><b>${esc(P.name)}</b><small>${r[3]}</small></span></button>`};

const uses=["Where your questions and skill ladders start. They then adapt to how you actually do.",
 "Which next steps come first."];
function gradeHTML(){const cur=P.target,first=cur==null,dir=G==null||cur==null?0:Math.sign(G-cur);
 return `<div class="lkp-ex"><p class="lkp-lead">Your target grade is the grade you're <b>aiming for</b>. It is not a prediction, and it makes no difference to what you get in the exam. You can change it at any time.</p>
 <div class="lkp-q">What we use it for</div><ul class="lkp-uses">${uses.map(u=>`<li>${ic("check",18)}<span>${esc(u)}</span></li>`).join("")}</ul>
 <div class="lkp-q">What it never changes</div><p class="lkp-never">Your scores. If you get 60%, you see 60%, whatever your target. Your teacher always sees your real results, your target and any changes to it.</p></div>
 ${first?`<div class="lkp-q">What year are you in, and when are your exams?</div>${yearHTML()}`:""}
 <div class="lkp-q">${first?"Choose your target grade":"Your target grade"}</div>
 <div class="lkp-grades" role="radiogroup" aria-label="Target grade">${[1,2,3,4,5,6,7,8,9].map(n=>`<button role="radio" data-lkp-g="${n}" aria-checked="${G===n}">${n}${n===cur?`<small>now</small>`:""}</button>`).join("")}</div>
 ${CONFIRM&&dir<0?`<div class="lkp-warn" role="alert">${ic("warn",20)}<span><b>Lower your target from ${cur} to ${G}?</b> Your questions will start easier, but you won't be any better prepared for the exam. Your teacher will see that you lowered it.</span></div>`
  :CONFIRM&&dir>0?`<div class="lkp-note">${ic("swap",20)}<span><b>Raise your target from ${cur} to ${G}?</b> Your questions will start a little harder. You can change it back.</span></div>`:""}`}

function mainHTML(){const r=D.route,st=HK.story;
 return `<label class="lkp-row"><span class="lkp-k">Name</span><input class="lkp-in" id="lkpName" value="${esc(D.name)}" maxlength="24" autocomplete="off"${window.COSMOS_HUB?" readonly tabindex=\"-1\"":""}></label>
 <div class="lkp-row"><span class="lkp-k">Class</span><span class="lkp-v">${esc(D.cls)} <span class="mut">· set by your teacher</span></span></div>
 <div class="lkp-row"><span class="lkp-k">Course</span><span class="grow">${window.COSMOS_HUB?`<span class="lkp-v">${ROUTES[r][0]} <span class="mut">· ${ROUTES[r][1]}</span></span>`:`<span class="ltseg lkp-seg" role="radiogroup" aria-label="Course">${Object.entries(ROUTES).map(([k,v])=>`<button role="radio" data-lkp-r="${k}" aria-checked="${r===k}" aria-pressed="${r===k}">${v[0]} <small>${v[1]}</small></button>`).join("")}</span>`}<span class="cap lkp-cap">${ROUTES[r][2]}</span></span></div>
 <div class="lkp-row"><span class="lkp-k">Exam board</span><span class="lkp-v">${BOARDS[D.board]}</span></div>
 <div class="lkp-row"><span class="lkp-k">Target grade</span><button class="grow lkp-tg ed" data-lkp="grade" title="Change your target grade"><b class="lkp-big">${D.target??"–"}</b><span class="cap lkp-cap">The grade you're aiming for. It sets the challenge, never your scores.</span></button></div>
 <div class="lkp-row"><span class="lkp-k">Exams</span><span class="grow">${yearHTML()}</span></div>
 <div class="lkp-row"><span class="lkp-k">Extra time</span><span class="grow"><span class="ltseg lkp-seg" role="radiogroup" aria-label="Extra time">${XT.map(v=>`<button role="radio" data-lkp-x="${v}" aria-checked="${!D.xo&&D.xp===v}" aria-pressed="${!D.xo&&D.xp===v}">${v?v+"%":"None"}</button>`).join("")}<button role="radio" data-lkp-x="other" aria-checked="${!!D.xo}" aria-pressed="${!!D.xo}">Other</button></span>${D.xo?`<label class="lkp-xtin"><input class="lkp-in" id="lkpXt" inputmode="numeric" maxlength="3" value="${XT.indexOf(D.xp)<0?D.xp:""}"><span>% extra</span></label>`:""}</span></div>
 <div class="lkp-row"><span class="lkp-k">Story mode</span><span class="grow"><button class="switch lkp-story" role="switch" aria-checked="${D.story}" data-lkp="story"><span class="tr"></span><span>${D.story?"On: galaxy, words and rewards":"Off: plain view"}</span></button></span></div>`}

function html(){const g=VIEW==="grade",cur=P.target,dir=G==null||cur==null?0:Math.sign(G-cur);
 const doneTxt=!g?"Done":CONFIRM&&dir<0?`Lower to ${G}`:CONFIRM&&dir>0?`Raise to ${G}`:G==null?"Choose a grade":G===cur?"Keep "+G:`Set target to ${G}`;
 return `<div class="hkp-back" data-lkp="cancel"></div><div class="hkp lkp" role="dialog" aria-modal="true" aria-labelledby="lkpT">
 <header class="hkp-h"><h2 id="lkpT">${g?"Target grade":"Your profile"}</h2>${g?"":`<span class="mut">Only you and your teacher see this</span>`}</header>
 <div class="lkp-b">${g?gradeHTML():mainHTML()}</div>
 <footer class="hkp-f"><button class="btn quiet" data-lkp="cancel">${g&&CONFIRM?"Keep "+cur:g&&P.target!=null&&OPEN!=="grade"?"Back":"Cancel"}</button><span class="mut"></span><button class="btn ${g&&CONFIRM&&dir<0?"":"done"}" data-lkp="done" ${g&&G==null?"disabled":""}>${doneTxt}</button></footer></div>`}

function render(){let el=document.getElementById("lkProfile");if(!OPEN){if(el)el.remove();return}
 if(!el){el=document.createElement("div");el.id="lkProfile";document.body.appendChild(el)}const fk=document.activeElement&&el.contains(document.activeElement)?(document.activeElement.dataset.lkpG?"[data-lkp-g='"+document.activeElement.dataset.lkpG+"']":document.activeElement.dataset.lkp?"[data-lkp='"+document.activeElement.dataset.lkp+"']":null):null;
 el.innerHTML=html();{const f=(fk&&el.querySelector(fk+":not([disabled])"))||(!el.contains(document.activeElement)&&(el.querySelector("[data-lkp-g][aria-checked=true]")||el.querySelector("[data-lkp=done]:not([disabled])")||el.querySelector("button")));if(f&&f!==document.activeElement)f.focus()}const w=el.querySelector(".lkp-warn,.lkp-note");if(w)w.scrollIntoView({block:"nearest"})}
/* open(): the profile. open("grade"): straight to the target grade (first visit, or the spec list's target link). */
function open(v){D={...P,route:route(),story:HK.story,xp:xtOf(P)};D.xo=XT.indexOf(D.xp)<0;CONFIRM=false;G=P.target;VIEW=v==="grade"?"grade":"main";OPEN=v==="grade"?"grade":true;render();
 BACK=document.activeElement;const f=$(".lkp [data-lkp-g][aria-checked=true]")||$(".lkp [data-lkp=done]:not([disabled])")||$(".lkp [data-lkp-g]")||$(".lkp button");if(f)f.focus()}
let BACK=null;
function close(){OPEN=false;render();if(BACK&&BACK.focus&&document.contains(BACK))BACK.focus();BACK=null}
function commitGrade(){const from=P.target,to=G;if(to==null)return false;
 if(from!=null&&to!==from&&!CONFIRM){CONFIRM=true;render();return false}
 if(from==null&&D.examYear)P.examYear=D.examYear;
 if(from!==to){P.target=to;P.targetAt=Date.now();D.target=to;if(from!=null)log(from,to);save();  setTimeout(()=>location.reload(),0)}
 return true}
function done(){if(VIEW==="grade"){if(!commitGrade())return;if(OPEN==="grade"){close();return}VIEW="main";CONFIRM=false;render();return}
 const nm=($("#lkpName")||{}).value;D.name=(nm||"").trim()||P.name;
 const ch=[];if(D.name!==P.name)ch.push("name");if(D.route!==route())ch.push("course: "+ROUTES[D.route][0]);if(D.story!==HK.story)ch.push("Story mode "+(D.story?"on":"off"));const xi=$("#lkpXt");if(D.xo){const n=xi&&/^\s*\d{1,3}\s*%?\s*$/.test(xi.value)?parseInt(xi.value,10):0;if(!(n>=1&&n<=100)){if(xi)xi.focus();return}D.xp=n}
 if(D.xp!==xtOf(P))ch.push("extra time "+(D.xp?D.xp+"%":"none"));
 const rch=D.route!==route();P.name=D.name;P.route=D.route;if(D.examYear!==P.examYear)ch.push("exams: summer "+D.examYear);P.examYear=D.examYear;P.extra=D.xp>0;if(D.xp>0)P.extraPct=D.xp;save();close();
 /* a new course changes which stars exist: load the page again on that course (without ?student=, which would reset it) */
 if(rch){if(D.story!==HK.story)HK.setStory(D.story);location.href=location.pathname+location.search.replace(/([?&])(student|route)=\w+&?/g,"$1").replace(/[?&]$/,"")+location.hash;return}
 if(D.story!==HK.story)HK.setStory(D.story)
 if(window.LKT&&LKT.refresh)LKT.refresh();HK.fire();
}
function cancel(){if(VIEW==="grade"){if(CONFIRM){CONFIRM=false;G=P.target;render();return}if(OPEN==="grade"){close();return}VIEW="main";render();return}close()}

document.addEventListener("click",e=>{
 if(e.target.closest("[data-lkp-open]")){e.preventDefault();open(e.target.closest("[data-lkp-open]").dataset.lkpOpen);return}
 if(!OPEN)return;
 const r=e.target.closest("[data-lkp-r]");if(r){const nm=$("#lkpName");if(nm)D.name=nm.value;D.route=r.dataset.lkpR;render();return}
 const x=e.target.closest("[data-lkp-x]");if(x){const nm=$("#lkpName");if(nm)D.name=nm.value;const v=x.dataset.lkpX;if(v==="other"){D.xo=true}else{D.xo=false;D.xp=+v}render();if(D.xo){const i=$("#lkpXt");if(i){i.focus();i.select()}}return}
 const ey=e.target.closest("[data-lkp-y]");if(ey){const nm=$("#lkpName");if(nm)D.name=nm.value;D.examYear=+ey.dataset.lkpY;render();const f=$(`.lkp [data-lkp-y="${D.examYear}"]`);if(f)f.focus();return}
 const g=e.target.closest("[data-lkp-g]");if(g){G=+g.dataset.lkpG;CONFIRM=false;render();return}
 const a=e.target.closest("[data-lkp]");if(!a)return;const k=a.dataset.lkp;
 if(k==="cancel")cancel();else if(k==="done")done();
 else if(k==="grade"){const nm=$("#lkpName");if(nm)D.name=nm.value;G=P.target;CONFIRM=false;VIEW="grade";render()}
 
 else if(k==="story"){const nm=$("#lkpName");if(nm)D.name=nm.value;D.story=!D.story;render()}});
document.addEventListener("keydown",e=>{if(!OPEN)return;if(e.key==="Escape"){e.preventDefault();cancel()}
 else if(e.key==="Tab"){const f=[...document.querySelectorAll(".lkp button:not([disabled]),.lkp input")];if(!f.length)return;const i=f.indexOf(document.activeElement);
  if(i<0||(!e.shiftKey&&i===f.length-1)||(e.shiftKey&&i===0)){e.preventDefault();f[i<0||!e.shiftKey?0:f.length-1].focus()}}
 else if(/^Arrow/.test(e.key)&&e.target.closest("[data-lkp-g]")){e.preventDefault();const n=+e.target.dataset.lkpG+(/Right|Down/.test(e.key)?1:-1),b=n>0&&n<10&&$(`.lkp [data-lkp-g="${n}"]`);if(b){b.focus();b.click()}}
 else if(e.key==="Enter"&&(!e.target.closest("button")||e.target.matches("[data-lkp-g][aria-checked=true]"))){const d=$(".lkp .lkp-foot .done:not([disabled]),.lkp [data-lkp=done]:not([disabled])");if(d){e.preventDefault();d.click()}}},true);
/* first visit with no target: ask once, with the full explanation */
let asked=false;try{asked=!!localStorage.getItem("lk-target-asked")}catch(e){}
if(P.target==null&&!asked)setTimeout(()=>{try{localStorage.setItem("lk-target-asked","1")}catch(e){}open("grade")},600);
return {open,close,pill,route,timeFactor:()=>P.extra?1+pct()/100:1,get:()=>({...P,route:route()})}})();
