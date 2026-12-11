/* ================= working demo: everything here can be tried and is saved in this browser only ================= */
let DS={rat:{},res:{},mis:{},sim:{},sk:{}};
try{DS=Object.assign(DS,JSON.parse(localStorage.getItem("lk-demo")||"{}"))}catch(e){}
const dsSave=()=>{try{localStorage.setItem("lk-demo",JSON.stringify(DS))}catch(e){}};
const EVW={exam:3,"past paper":2};
const evOf=h=>{let a=0,b=0;h.forEach(([d,s,sc])=>{const w=(EVW[s]||1)*Math.pow(.5,d/30);a+=w*sc;b+=w});return b?Math.round(a/b):null};
const pt=id=>P.find(x=>x.id===id);
/* a new marked result: evidence is recalculated the same way as the real hub (weights, 30-day half-life) */
function applyResult(p,src,pct){p.h.unshift([0,src,pct]);p.n++;p.ev=evOf(p.h);if(pct>=70&&p.next<0){p.next=30;p.gap=30;p.inf=100}}
function addResult(id,src,pct){const p=pt(id);if(!p)return null;const was=p.ev;applyResult(p,src,pct);(DS.res[id]=DS.res[id]||[]).push([src,pct]);dsSave();return {was,now:p.ev}}
const evLine=(id,ch)=>`<b>${id}</b>: ${ch.was==null?"no results before, now":`${ch.was}% before, now`} <b>${ch.now}%</b> (${TN[tierOf(pt(id))]})`;

/* ---------- confidence ratings: every change is kept ---------- */
P.forEach(p=>{if(p.t===4){p.lv=null;p.r=null}});
/* when each topic is taught (set by the teacher): day offsets from today */
const TEACH0={1:{s:-98,d:-77},3:{s:-77,d:-42},7:{s:-56,d:-35},2:{s:-35,d:-14},6:{s:-28,d:-10},4:{s:-7,d:null},5:{s:null,d:null},8:{s:null,d:null}};
const TEACH=JSON.parse(JSON.stringify(TEACH0));
const stageAt=(t,x)=>{const T=TEACH[t];if(T.d!=null&&x>=T.d)return "done";if(T.s!=null&&x>=T.s)return "on";return "pre"};
const STG={pre:["○","Not taught yet","before lessons"],on:["📘","Being taught","during lessons"],done:["✓","Unit complete","after the unit"]};
function teachTag(t){const st=stageAt(t,0),T=TEACH[t];return `<span class="chip ttag t-${st}"><span aria-hidden="true">${STG[st][0]}</span>${STG[st][1]}${st==="on"?" · started "+day(T.s).replace(/^\w+ /,""):st==="done"?" · "+day(T.d).replace(/^\w+ /,""):""}</span>`}
const RSEED={};P.forEach((p,i)=>{if(!p.lv)return;RSEED[p.id]=p.lv>=4&&p.n>=5&&i%3===0?[[-63,3],[-21,p.lv]]:p.lv<=2&&i%2?[[-48,3],[-12,p.lv]]:[[-56,p.lv]]});
const rHist=p=>(RSEED[p.id]||[]).concat(DS.rat[p.id]||[]);
Object.keys(DS.rat).forEach(id=>{const p=pt(id),h=DS.rat[id]=DS.rat[id].map(([d,v])=>[d,typeof v==="string"?({r:2,a:3,g:4})[v]:v]);if(p&&h.length){p.lv=h[h.length-1][1];p.r=LV[p.lv][2]}});
Object.keys(DS.res).forEach(id=>{const p=pt(id);if(p)DS.res[id].forEach(([s,v])=>applyResult(p,s,v))});
if(DS.teach)Object.keys(DS.teach).forEach(t=>{TEACH[t]=DS.teach[t]});
Object.keys(DS.sk).forEach(k=>{const s=SK.find(x=>x.k===k);if(s)s.v=DS.sk[k]});
Object.keys(DS.sim).forEach(n=>{const s=SIMS.find(x=>x.n===n);if(s){Object.assign(s,DS.sim[n])}});SIMTOT=SIMS.reduce((a,s)=>a+simStars(s),0);
function setRating(id,r){const p=pt(id);if(!p)return;const h=DS.rat[id]=DS.rat[id]||[];if(h.length&&h[h.length-1][0]===0)h.pop();if(!h.length||h[h.length-1][1]!==r)h.push([0,r]);p.lv=r;p.r=LV[r][2];dsSave()}
function rateCtl(p,compact){const off=fog(p.t-1);return `<div class="ratebtns lv5${compact?" cmp":""}" role="radiogroup" aria-label="How confident are you about ${p.id}?">${[1,2,3,4,5].map(k=>{const b=LV[k][2];return `<button role="radio" aria-checked="${p.lv===k}" data-rate="${p.id}" data-v="${k}" class="${RT[b][2]}" title="${LV[k][0]}" aria-label="${k}: ${LV[k][0]}" ${off?"disabled":""}><span aria-hidden="true">${k}</span></button>`}).join("")}</div>${compact?"":`<p class="small lvnow" style="margin-top:8px"><span class="tiny mut savenote" id="saveNote" role="status" style="float:right"></span>${p.lv?`<b class="${RT[LV[p.lv][2]][2]}">${p.lv}</b> = ${LV[p.lv][0]}`:"Not rated yet."}</p><ol class="lvkey tiny">${[1,2,3,4,5].map(k=>`<li><b class="${RT[LV[k][2]][2]}">${k}</b> ${LV[k][0]}</li>`).join("")}</ol>`}`}
function rateHist(p){const h=rHist(p);if(!h.length)return `<p class="tiny" style="margin-top:6px">No ratings yet.</p>`;return `<p class="tiny rhist" style="margin-top:6px"><a href="#history-${p.t}" style="float:right">History</a>Your ratings: ${h.map(([d,k])=>`<b class="${RT[LV[k][2]][2]}" title="${LV[k][0]}">${k}</b> <span class="mut">${d===0?"today":day(d).replace(/^\w+ /,"")}, ${STG[stageAt(p.t,d)][2]}</span>`).join(' <span aria-hidden="true">→</span> ')}</p>`}

/* My confidence: rate a whole topic quickly */
let CF="all";
function cfRow(p){const mm=mismatch(p),t=tierOf(p),h=rHist(p),last=h.length?h[h.length-1][0]:null;
 return `<div class="crow" id="cr-${p.id.replace(".","_")}"><span class="pid">${p.id}</span><div class="grow"><div data-keep>${esc(WORD==="student"?p.k:p.o)}</div>
 <div class="tiny" style="margin-top:3px">${p.ev==null?"No results yet":`${tierB(t)} ${TN[t]} · ${p.ev}%`}${mm==="over"?' · <span class="due">⚠ Results are lower than your rating</span>':mm==="under"?' · <span style="color:var(--sky)">↑ Results are higher than your rating</span>':""}${last!=null?` · <span class="mut">Rated ${last===0?"today":day(last).replace(/^\w+ /,"")}</span>`:""}</div></div>${rateCtl(p,1)}</div>`}
const CFV={},ONE={t:0,i:0};
const cfMode=t=>CFV[t]||(byT(t).filter(p=>!p.lv).length>=byT(t).length/2&&!fog(t-1)?"one":"list");
function oneHTML(t,pts){if(ONE.t!==t){ONE.t=t;ONE.i=Math.max(0,pts.findIndex(p=>!p.lv))}
 if(ONE.i>=pts.length){const n=pts.filter(p=>p.lv).length;return `<div class="panel onecard"><div class="kick">Done</div><h2 style="margin:6px 0">You've been through all ${pts.length}</h2><p>${n} of ${pts.length} rated. You can change any rating at any time.</p><div class="row" style="margin-top:12px;flex-wrap:wrap"><button class="gold" data-cfv="list">Show the whole list</button><button data-one="0">Go through again</button></div></div>`}
 const p=pts[ONE.i];return `<div class="panel onecard"><div class="row"><span class="kick grow">${ONE.i+1} of ${pts.length} · ${p.id}</span><span class="tiny mut savenote" id="saveNote" role="status"></span></div>
 <div class="qprog" aria-hidden="true">${pts.map((q,k)=>`<i class="${k<ONE.i?(q.lv?"ok":""):k===ONE.i?"on":""}"></i>`).join("")}</div>
 <h2 style="font-size:1.35rem;margin-top:10px" data-keep>${esc(WORD==="student"?p.k:p.o)}</h2><p class="mut" data-keep style="margin-top:6px">${esc(p.m)}</p>
 <p class="small" style="margin:14px 0 8px"><b>How confident are you?</b></p>${rateCtl(p)}
 <div class="row" style="margin-top:14px;flex-wrap:wrap"><button data-one="${ONE.i-1}" ${ONE.i?"":"disabled"}>‹ Back</button><button data-one="${ONE.i+1}">Skip for now ›</button></div></div>`}
V.confidence=(arg)=>{const t=+arg>=1&&+arg<=8?+arg:4,pts=byT(t),off=fog(t-1),mode=off?"list":cfMode(t);
 const L=pts.filter(p=>CF==="none"?!p.r:CF==="mm"?mismatch(p):true);
 const cnt=k=>pts.filter(p=>k?p.lv===k:!p.lv).length;
 return `<h1>My confidence</h1><p class="mut" style="max-width:70ch">How sure do you feel about each spec point? Pick a level from 1 to 5. Be honest: it helps you and your teacher see where to help. Your rating never counts as a result. It is saved once a day, only if it changed (if you change it a few times in one day, your last choice is kept), so you can see how your confidence grows over the weeks.</p>
 <div class="tabs" role="tablist" aria-label="Topic">${R.map((r,i)=>`<a role="tab" href="#confidence-${i+1}" aria-selected="${i+1===t}">${r.short}</a>`).join("")}</div>
 <div class="row" style="flex-wrap:wrap;gap:10px;margin-top:12px"><h2 class="grow" style="font-size:1.2rem">${R[t-1].n} ${teachTag(t)}</h2>${off?"":`<div class="seg" role="group" aria-label="How to rate"><button data-cfv="one" aria-pressed="${mode==="one"}">One at a time</button><button data-cfv="list" aria-pressed="${mode==="list"}">Whole list</button></div>`}</div>
 ${mode==="one"?oneHTML(t,pts):`<div class="panel" style="margin-top:12px"><div class="row" style="flex-wrap:wrap;gap:10px">
  <span class="small" id="cfSum">${[1,2,3,4,5].map(k=>`<span class="rate"><b class="${RT[LV[k][2]][2]}">${k}</b>: ${cnt(k)}</span>`).join(" ")} <span class="rate r-n"><span aria-hidden="true">○</span>${cnt(null)} not rated</span></span></div>
  <ol class="lvkey small">${[1,2,3,4,5].map(k=>`<li><b class="${RT[LV[k][2]][2]}">${k}</b> ${LV[k][0]}</li>`).join("")}</ol>
  <div class="row" style="flex-wrap:wrap;gap:8px;margin-top:10px" role="group" aria-label="Show">${[["all","All "+pts.length],["none","Not rated"],["mm","Doesn't match my results"]].map(([k,l])=>`<button class="chip" data-cf="${k}" aria-pressed="${CF===k}">${l}</button>`).join("")}<span class="tiny mut savenote" id="saveNote" role="status" style="margin-left:auto"></span><a class="small" href="#history-${t}">See history</a></div>
  ${off?`<p class="small" style="margin-top:12px">○ Your class hasn't started this topic yet. You can rate it once it opens.</p>`:""}
  <div class="clist">${L.length?L.map(cfRow).join(""):`<p class="small mut" style="padding:14px 0">Nothing to show here. ${CF==="none"?"You've rated every spec point in this topic.":"Your ratings match your results."}</p>`}</div></div>`}`};

/* ---------- one question runner for quick quizzes, skills drills and sim questions ---------- */
let RUN=null;
function runStart(key,qs,o){RUN=Object.assign({key,qs,i:0,sel:null,typed:"",done:false,ans:[],result:null},o)}
function runHTML(){const r=RUN;if(r.result)return r.result;const q=r.qs[r.i],d=r.done;
 const num=q.n!=null;const ok=d&&r.ans[r.i];
 return `<div class="row"><span class="kick grow">Question ${r.i+1} of ${r.qs.length}${q.id?" · "+q.id:""}</span><a class="small" href="${r.back}">Stop</a></div>
 <div class="qprog" aria-hidden="true">${r.qs.map((_,k)=>`<i class="${k<r.i?(r.ans[k]?"ok":"no"):k===r.i?"on":""}"></i>`).join("")}</div>
 <div class="panel" data-keep><h2 style="font-size:1.25rem" id="rq">${esc(q.q)}</h2>
 ${num?`<form class="numrow" id="rForm"><label class="sr" for="rIn">Your answer</label><input id="rIn" inputmode="decimal" autocomplete="off" value="${esc(r.typed)}" ${d?"readonly":""} placeholder="Your answer">${q.u?`<span class="mut">${esc(q.u)}</span>`:""}${d?"":`<button class="gold" type="submit">Check</button>`}</form>`
 :`<div role="group" aria-labelledby="rq">${q.o.map((o,k)=>`<button class="opt ${d?(k===q.a?"right":k===r.sel?"wrong":""):""}" data-ro="${k}" ${d?"disabled":""}><span class="k" aria-hidden="true">${"ABCD"[k]}</span><span class="grow">${esc(o)}</span>${d&&k===q.a?'<span aria-label="correct answer">✓</span>':d&&k===r.sel?'<span aria-label="your answer">✗</span>':""}</button>`).join("")}</div>`}
 ${d?`<div class="fb ${ok?"good":"bad"}" role="status"><b>${ok?"✓ Right.":"✗ Not this time."}</b> ${num&&!ok?`The answer is <b>${q.n}${q.u?" "+esc(q.u):""}</b>. `:""}${esc(q.e)}</div><button class="gold" id="rNext" style="margin-top:12px">${r.i===r.qs.length-1?"See my result":"Next question"}</button>`:""}</div>`}
function runCheck(v){const r=RUN,q=r.qs[r.i];if(q.n!=null){r.typed=v;const x=parseFloat(String(v).replace(/,/g,"").replace(/[^0-9.eE+-]/g,""));r.ans[r.i]=isFinite(x)&&Math.abs(x-q.n)<=(q.tol!=null?q.tol:Math.abs(q.n)*.02+1e-9)}else{r.sel=v;r.ans[r.i]=v===q.a}r.done=true}
const doneCard=(head,title,body,btns)=>`<div class="panel"><div class="kick">${head}</div><h1 style="margin:6px 0 8px">${title}</h1>${body}<div class="row" style="margin-top:14px;flex-wrap:wrap">${btns}</div></div>`;

/* quick quiz questions, written for the mock-up; tagged by spec point */
const QPOOL=[...QUEST.map(q=>Object.assign({t:7},q)),
 {t:7,id:"P7.3",q:"An atom has 6 protons and 8 neutrons. What is its mass number?",o:["6","8","14","2"],a:2,e:"Mass number = protons + neutrons = 6 + 8 = 14."},
 {t:7,id:"P7.3",q:"What do isotopes of the same element have in common?",o:["Same number of neutrons","Same number of protons","Same mass number","Same number of nucleons"],a:1,e:"Isotopes have the same number of protons but different numbers of neutrons."},
 {t:1,id:"P1.17",q:"A 1200 kg car accelerates at 2 m/s². What is the resultant force on it?",o:["600 N","1202 N","2400 N","0.0017 N"],a:2,e:"F = m × a = 1200 × 2 = 2400 N."},
 {t:1,id:"P1.13",q:"Which of these quantities is a vector?",o:["Speed","Distance","Mass","Velocity"],a:3,e:"Velocity has a size and a direction, so it is a vector."},
 {t:1,id:"P1.18",q:"A bag has a mass of 5 kg. What is its weight on Earth (g = 10 N/kg)?",o:["0.5 N","5 N","50 N","500 N"],a:2,e:"W = m × g = 5 × 10 = 50 N."},
 {t:1,id:"P1.21",q:"A skydiver is falling at terminal velocity. What is the resultant force on her?",o:["Zero","Equal to her weight","Equal to the air resistance","Upwards"],a:0,e:"At terminal velocity, weight and air resistance are balanced, so the resultant force is zero."},
 {t:2,id:"P2.13",q:"A 6 V supply is connected across a 3 Ω resistor. What is the current?",o:["0.5 A","2 A","9 A","18 A"],a:1,e:"I = V ÷ R = 6 ÷ 3 = 2 A."},
 {t:2,id:"P2.4",q:"A 230 V hairdryer draws a current of 5 A. What is its power?",o:["46 W","235 W","1150 W","2300 W"],a:2,e:"P = I × V = 5 × 230 = 1150 W."},
 {t:2,id:"P2.2",q:"Which wire is the fuse connected to in a plug?",o:["Live","Neutral","Earth","Any of them"],a:0,e:"The fuse goes in the live wire, so a blown fuse cuts the appliance off from the high voltage."},
 {t:2,id:"P2.15",q:"A current of 2 A flows for 30 s. How much charge flows?",o:["15 C","32 C","60 C","0.07 C"],a:2,e:"Q = I × t = 2 × 30 = 60 C."},
 {t:3,id:"P3.5",q:"A wave has a frequency of 50 Hz and a wavelength of 4 m. What is its speed?",o:["12.5 m/s","54 m/s","200 m/s","0.08 m/s"],a:2,e:"v = f × λ = 50 × 4 = 200 m/s."},
 {t:3,id:"P3.2",q:"Which of these is a longitudinal wave?",o:["Light","Sound","Radio waves","Ripples on water"],a:1,e:"In sound, the particles vibrate along the direction the wave travels, so it is longitudinal."},
 {t:3,id:"P3.11",q:"Which electromagnetic wave has the longest wavelength?",o:["Gamma rays","Visible light","Microwaves","Radio waves"],a:3,e:"Radio waves are at the long-wavelength, low-frequency end of the spectrum."},
 {t:4,id:"P4.4",q:"A motor takes in 200 J and gives out 150 J of useful energy. What is its efficiency?",o:["25%","50%","75%","133%"],a:2,e:"Efficiency = useful output ÷ total input = 150 ÷ 200 = 0.75 = 75%."},
 {t:4,id:"P4.14",q:"A 2 kg ball moves at 3 m/s. What is its kinetic energy?",o:["3 J","6 J","9 J","18 J"],a:2,e:"KE = ½ × m × v² = ½ × 2 × 3² = 9 J."},
 {t:4,id:"P4.6",q:"How is energy transferred along a metal spoon in hot tea?",o:["Conduction","Convection","Radiation","Evaporation"],a:0,e:"Vibrating particles pass energy along the solid metal: conduction."},
 {t:4,id:"P4.11",q:"A box with a weight of 20 N is lifted 3 m. How much work is done?",o:["6.7 J","17 J","23 J","60 J"],a:3,e:"W = F × d = 20 × 3 = 60 J."},
 {t:4,id:"P4.12",q:"A crane does 5000 J of work lifting a load. How much energy is transferred?",o:["2500 J","5000 J","10 000 J","It depends on the time"],a:1,e:"Work done = energy transferred, so 5000 J."},
 {t:5,id:"P5.3",q:"A block has a mass of 6 kg and a volume of 0.002 m³. What is its density?",o:["0.012 kg/m³","300 kg/m³","3000 kg/m³","12 000 kg/m³"],a:2,e:"ρ = m ÷ V = 6 ÷ 0.002 = 3000 kg/m³."},
 {t:5,id:"P5.5",q:"A force of 100 N acts on an area of 0.5 m². What is the pressure?",o:["50 Pa","100.5 Pa","200 Pa","500 Pa"],a:2,e:"p = F ÷ A = 100 ÷ 0.5 = 200 Pa."},
 {t:5,id:"P5.17",q:"What is 27 °C in kelvin?",o:["−246 K","27 K","246 K","300 K"],a:3,e:"Add 273: 27 + 273 = 300 K."},
 {t:6,id:"P6.13",q:"In Fleming's left-hand rule, what does the first finger point along?",o:["The force","The magnetic field","The current","The voltage"],a:1,e:"First finger = Field, seCond finger = Current, thuMb = Motion (force)."},
 {t:6,id:"P6.3",q:"Which material is magnetically soft?",o:["Steel","Iron","Copper","Aluminium"],a:1,e:"Soft iron magnetises and demagnetises easily, which is why it is used in electromagnets."},
 {t:6,id:"P6.14",q:"Which change makes the force on a current-carrying wire in a magnetic field bigger?",o:["Reverse the current","Increase the current","Use a plastic wire","Turn the magnet round"],a:1,e:"A bigger current or a stronger field makes a bigger force. Reversing either one only changes the direction."},
 {t:8,id:"P8.8",q:"Which colour of star is the hottest?",o:["Red","Orange","Yellow","Blue"],a:3,e:"Blue stars are the hottest and red stars the coolest."},
 {t:8,id:"P8.4",q:"What keeps the Moon in orbit around the Earth?",o:["Magnetism","Gravity","Friction","Air resistance"],a:1,e:"The gravitational pull of the Earth keeps the Moon in orbit."},
 {t:8,id:"P8.9",q:"What does a star like the Sun become at the end of its life?",o:["A black hole","A neutron star","A white dwarf","A supernova"],a:2,e:"A Sun-like star becomes a red giant, then a white dwarf."}];
function quizFor(p){const a=QPOOL.filter(q=>q.id===p.id),b=QPOOL.filter(q=>q.t===p.t&&q.id!==p.id);return [...a,...b].slice(0,3)}
V.quiz=(id)=>{const p=pt(id)||P[0];if(!RUN||RUN.key!=="quiz:"+p.id){const qs=quizFor(p);runStart("quiz:"+p.id,qs,{back:"#star-"+p.id,finish:r=>{const right=r.ans.filter(Boolean).length,pct=Math.round(100*right/r.qs.length),ch=addResult(p.id,"quiz",pct);
  return doneCard(`Quick quiz · ${right} of ${r.qs.length} right`,right===r.qs.length?"All right. Nicely done.":right?"Good effort":"Not this time",`<p>Saved as a quiz result of ${pct}%. ${evLine(p.id,ch)}.</p>${r.qs.some(q=>q.id!==p.id)?`<p class="tiny">Some questions in this demo come from the same topic. In the real hub, every question is tagged to ${p.id}.</p>`:""}`,
  `<a class="btn gold" href="#star-${p.id}">Back to ${p.id}</a><button data-rerun>Try again</button>`)}})}
 return `<div class="qwrap"><a class="small" href="#star-${p.id}">‹ ${p.id}</a><h1 style="margin:6px 0 2px;font-size:1.4rem">Quick quiz: ${p.id}</h1><p class="small mut" style="margin-bottom:10px" data-keep>${esc(p.k)}</p>${runHTML()}</div>`};

/* skills drills */
const DRILL={
 eq:[{q:"v = s ÷ t. A runner covers 400 m in 80 s. What is her speed?",n:5,u:"m/s",e:"v = 400 ÷ 80 = 5 m/s."},{q:"Rearrange V = I × R to make R the subject.",o:["R = V × I","R = V ÷ I","R = I ÷ V","R = V − I"],a:1,e:"Divide both sides by I: R = V ÷ I."},{q:"P = I × V. A 60 W lamp runs on 12 V. What is the current?",n:5,u:"A",e:"I = P ÷ V = 60 ÷ 12 = 5 A."},{q:"KE = ½ × m × v². m = 4 kg and v = 5 m/s. What is KE?",n:50,u:"J",e:"½ × 4 × 25 = 50 J."}],
 units:[{q:"Convert 2.5 km to metres.",n:2500,u:"m",e:"1 km = 1000 m, so 2.5 × 1000 = 2500 m."},{q:"Convert 350 mA to amps.",n:.35,u:"A",e:"1 mA = 0.001 A, so 350 mA = 0.35 A."},{q:"Convert 1.2 kW to watts.",n:1200,u:"W",e:"1 kW = 1000 W."},{q:"Convert 45 minutes to seconds.",n:2700,u:"s",e:"45 × 60 = 2700 s."}],
 form:[{q:"Write 0.00034 in standard form.",o:["3.4 × 10⁻⁴","3.4 × 10⁴","34 × 10⁻⁵","0.34 × 10⁻³"],a:0,e:"Move the decimal point 4 places right: 3.4 × 10⁻⁴."},{q:"Round 0.04567 to 2 significant figures.",n:.046,tol:1e-6,e:"The first significant figure is the 4, so 2 s.f. gives 0.046."},{q:"Work out (3 × 10⁸) × 2.",o:["6 × 10⁸","6 × 10¹⁶","3 × 10¹⁶","5 × 10⁸"],a:0,e:"Multiply the numbers and keep the power: 6 × 10⁸."},{q:"How many significant figures does 2.050 have?",n:4,tol:0,e:"2, 0, 5 and the final 0 all count: 4 significant figures."}],
 prac:[{q:"You test how the length of a wire affects its resistance. What is the independent variable?",o:["Length","Resistance","Current","Temperature"],a:0,e:"The independent variable is the one you change: the length."},{q:"In the same test, which is a control variable?",o:["The length","The resistance","The thickness of the wire","The time of day"],a:2,e:"Keep the thickness (and material, temperature) the same so the test is fair."},{q:"Three readings are 2.1 s, 2.3 s and 2.2 s. What is the mean?",n:2.2,u:"s",tol:.001,e:"(2.1 + 2.3 + 2.2) ÷ 3 = 2.2 s."},{q:"Why do we repeat readings?",o:["To make the results more accurate in one go","To spot anomalies and make the mean more reliable","To use up the time","Because the teacher says so"],a:1,e:"Repeats let you spot anomalous results and give a more reliable mean."}],
 graph:[{q:"What does the gradient of a distance–time graph tell you?",o:["Speed","Acceleration","Distance","Force"],a:0,e:"Gradient = distance ÷ time = speed."},{q:"A straight line goes from (0, 0) to (5, 20). What is its gradient?",n:4,tol:.001,e:"Gradient = rise ÷ run = 20 ÷ 5 = 4."},{q:"What does the area under a velocity–time graph tell you?",o:["Acceleration","Distance travelled","Speed","Time taken"],a:1,e:"Area under a velocity–time graph = distance travelled."},{q:"A straight line through the origin shows the two quantities are…",o:["Directly proportional","Inversely proportional","Not related","Always equal"],a:0,e:"Straight line through (0, 0) means directly proportional."}]};
V.drill=(k)=>{const s=SK.find(x=>x.k===k)||SK[0];if(!RUN||RUN.key!=="drill:"+s.k){runStart("drill:"+s.k,DRILL[s.k],{back:"#skills",finish:r=>{const right=r.ans.filter(Boolean).length,pct=Math.round(100*right/r.qs.length),was=s.v;s.v=Math.round(.65*s.v+.35*pct);DS.sk[s.k]=s.v;dsSave();
  return doneCard(`Skills drill · ${right} of ${r.qs.length} right`,right===r.qs.length?"Full marks":"Drill done",`<p>${esc(s.skill)}: <b>${was}%</b> before, now <b>${s.v}%</b>. Newer drills count more, so a few good drills raise it steadily.</p>`,`<a class="btn gold" href="#skills">Back to skills</a><button data-rerun>Try again</button>`)}})}
 return `<div class="qwrap"><a class="small" href="#skills">‹ Skills</a><h1 style="margin:6px 0 10px;font-size:1.4rem">${s.ic} ${esc(s.skill)}</h1>${runHTML()}</div>`};

/* ---------- mini sim: a half-life lab ---------- */
let LAB=null;const labReset=()=>{LAB={n:Array(100).fill(1),hist:[100]}};labReset();
const LABQ=[{q:"On average, how many of 100 nuclei are still undecayed after one half-life?",o:["100","75","50","25"],a:2,e:"Half of them decay in one half-life, on average."},
 {q:"On average, how many are left after two half-lives?",o:["50","25","12","0"],a:1,e:"100 → 50 → 25."},
 {q:"Reset and run it again. Why don't you get exactly the same numbers?",o:["Radioactive decay is random","The sim is broken","The half-life keeps changing","The nuclei push each other apart"],a:0,e:"Each nucleus has a fixed chance of decaying, but which ones decay is random."},
 {q:"Can you predict which nucleus will decay next?",o:["Yes, the oldest one","Yes, the one in the middle","No, decay is random","Yes, the one nearest a decayed one"],a:2,e:"You can predict how many will decay on average, but not which one."},
 {q:"A sample has a half-life of 10 s. How long until only ⅛ of the nuclei are left?",o:["10 s","20 s","30 s","80 s"],a:2,e:"⅛ is three halvings: 3 × 10 s = 30 s."}];
function labSVG(){return `<svg viewBox="0 0 200 200" width="100%" style="max-width:260px" role="img" aria-label="${LAB.n.filter(Boolean).length} of 100 nuclei undecayed">${LAB.n.map((v,i)=>{const x=10+(i%10)*20,y=10+Math.floor(i/10)*20;return v?`<circle cx="${x}" cy="${y}" r="7" fill="#f5b301"/>`:`<circle cx="${x}" cy="${y}" r="6" fill="none" stroke="#5a6690" stroke-width="1.5" stroke-dasharray="2 2"/>`}).join("")}</svg>`}
function labGraph(){const w=260,h=120,bw=w/7;return `<svg viewBox="0 0 ${w} ${h+20}" width="100%" style="max-width:300px" role="img" aria-label="Undecayed nuclei after each half-life: ${LAB.hist.join(", ")}">${LAB.hist.map((v,i)=>`<rect x="${i*bw+4}" y="${h-v*h/100}" width="${bw-8}" height="${v*h/100}" fill="#5ec8ff" opacity=".75"/><text x="${i*bw+bw/2}" y="${h-v*h/100-3}" fill="#e8ecff" font-size="10" text-anchor="middle">${v}</text><text x="${i*bw+bw/2}" y="${h+14}" fill="#9aa3c7" font-size="10" text-anchor="middle">${i}</text>`).join("")}</svg><div class="tiny" style="text-align:center">Half-lives passed</div>`}
V.lab=()=>{const s=SIMS.find(x=>x.real)||SIMS[0];if(!RUN||RUN.key!=="lab"){runStart("lab",LABQ,{back:"#sims",finish:r=>{const right=r.ans.filter(Boolean).length,sc=right*2,before=simStars(s);
  if(s.best==null||sc>s.best)s.best=sc;s.tries=(s.tries||0)+1;s.last=0;DS.sim[s.n]={best:s.best,tries:s.tries,last:0};SIMTOT=SIMS.reduce((a,x)=>a+simStars(x),0);
  const c1=addResult("P7.12","simulation",sc*10),c2=addResult("P7.13","simulation",sc*10);dsSave();const after=simStars(s);
  return doneCard(`Lab questions · ${sc} out of 10`,after>before?`New best: ${starRow(after)}`:`${sc} out of 10`,`<p>Your best stays at <b>${s.best}/10</b> ${starRow(after)}. Only your best score counts, so you can never lose what you have earned.</p><p class="small">Saved as evidence: ${evLine("P7.12",c1)}; ${evLine("P7.13",c2)}.</p>`,`<a class="btn gold" href="#sims">Back to simulations</a><button data-rerun>Try the questions again</button>`)}})}
 const left=LAB.n.filter(Boolean).length,k=LAB.hist.length-1;
 return `<a class="small" href="#sims">‹ Simulations</a><div class="row" style="flex-wrap:wrap;margin:6px 0 4px"><h1 class="grow">Half-life lab</h1><span class="chip">Mini demo</span></div>
 <p class="mut" style="max-width:72ch">A small stand-in for your Radioactivity Lab, so you can see how a sim saves results. Each press waits one half-life: every undecayed nucleus has a 50% chance of decaying. In the real hub, your own Radioactivity Lab opens here.</p>
 <div class="grid" style="margin-top:12px"><section class="panel s6"><div class="row" style="flex-wrap:wrap;gap:16px;align-items:flex-start"><div>${labSVG()}<p class="tiny" style="margin-top:4px"><span style="color:var(--gold)">●</span> undecayed · <span aria-hidden="true">◌</span> decayed</p></div><div class="grow" style="min-width:200px"><div class="stat" style="margin-bottom:10px"><div class="v">${left}</div><div class="small mut">undecayed after ${k} half-li${k===1?"fe":"ves"}</div></div>${labGraph()}</div></div>
  <div class="row" style="margin-top:12px;flex-wrap:wrap"><button class="gold" id="labStep" ${k>=6?"disabled":""}>Wait one half-life</button><button id="labReset">Reset</button></div></section>
 <section class="s6"><h2 style="margin-bottom:8px">Lab questions <span class="small mut">· 5 questions, 2 marks each</span></h2>${runHTML()}</section></div>`};

/* ---------- exam-style questions with a mark scheme and self-marking ---------- */
function decaySVG(){const W=420,H=240,x0=50,y0=200,sx=(W-70)/16,sy=170/800;let g="";for(let t=0;t<=16;t+=2)g+=`<line x1="${x0+t*sx}" y1="${y0}" x2="${x0+t*sx}" y2="${y0-170}" stroke="rgba(255,255,255,.08)"/><text x="${x0+t*sx}" y="${y0+16}" fill="#9aa3c7" font-size="11" text-anchor="middle">${t}</text>`;
 for(let a=0;a<=800;a+=200)g+=`<line x1="${x0}" y1="${y0-a*sy}" x2="${x0+16*sx}" y2="${y0-a*sy}" stroke="rgba(255,255,255,.08)"/><text x="${x0-6}" y="${y0-a*sy+4}" fill="#9aa3c7" font-size="11" text-anchor="end">${a}</text>`;
 let d="";for(let t=0;t<=16;t+=.25)d+=(t?"L":"M")+(x0+t*sx).toFixed(1)+" "+(y0-800*Math.pow(.5,t/4)*sy).toFixed(1);
 return `<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:460px;background:#0c1030;border-radius:10px" role="img" aria-label="Graph of activity against time. The activity starts at 800 becquerels and falls in a smooth curve, to 400 at 4 hours, 200 at 8 hours and 100 at 12 hours.">${g}<path d="${d}" fill="none" stroke="#5ec8ff" stroke-width="2.5"/><line x1="${x0}" y1="${y0}" x2="${x0+16*sx}" y2="${y0}" stroke="#9aa3c7"/><line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0-175}" stroke="#9aa3c7"/><text x="${x0+8*sx}" y="${H-4}" fill="#c9d0ee" font-size="12" text-anchor="middle">time / hours</text><text x="14" y="${y0-85}" fill="#c9d0ee" font-size="12" text-anchor="middle" transform="rotate(-90 14 ${y0-85})">activity / Bq</text></svg>`}
function sankeySVG(){return `<svg viewBox="0 0 420 190" width="100%" style="max-width:460px;background:#0c1030;border-radius:10px" role="img" aria-label="Sankey diagram for a filament lamp: 60 joules of electrical energy in each second, 6 joules out as light, and the rest, marked with a question mark, out by heating.">
 <path d="M20 40 H220 V100 H20 Z" fill="#5ec8ff" opacity=".8"/><path d="M220 40 H330 V34 L360 44 L330 54 V46 H220 Z" fill="#f5b301"/><path d="M220 46 V100 C260 100 280 120 290 150 L270 150 L300 180 L330 150 L310 150 C300 110 280 46 260 46 Z" fill="#ff8a6b" opacity=".85"/>
 <text x="30" y="75" fill="#0b0d1c" font-size="13" font-weight="700">60 J electrical</text><text x="366" y="48" fill="#e8ecff" font-size="13">6 J light</text><text x="340" y="172" fill="#e8ecff" font-size="13">? J heating</text></svg>`}
const PAPERS=[
 {n:"Half-life hunters",t:7,fig:decaySVG,intro:"A teacher measures the activity of a radioactive sample over 16 hours. The graph shows the results.",parts:[
  {l:"a",id:"P7.12",m:1,q:"State what is meant by the half-life of a radioactive isotope.",ms:["The time for half of the unstable nuclei in a sample to decay (or: the time for the activity to halve)"],ex:"The time it takes for half of the unstable nuclei in a sample to decay."},
  {l:"b",id:"P7.13",m:2,q:"Use the graph to find the half-life of the sample. Show how you used the graph.",ms:["Uses a halving on the graph, e.g. 800 Bq to 400 Bq","Half-life = 4 hours (allow 3.8 to 4.2 hours)"],ex:"The activity falls from 800 Bq to 400 Bq in 4 hours, so the half-life is 4 hours."},
  {l:"c",id:"P7.13",m:3,q:"Calculate the activity of the sample after 12 hours.",ms:["12 hours is 3 half-lives","Halves three times: 800 → 400 → 200","Final answer: 100 Bq"],ex:"12 ÷ 4 = 3 half-lives. 800 → 400 → 200 → 100 Bq."}]},
 {n:"Fuse it right",t:2,fig:()=>`<table class="mini"><caption class="sr">Kettle data</caption><tr><th scope="row">Kettle label</th><td>230 V, 2.3 kW</td></tr><tr><th scope="row">Fuses you can choose</th><td>3 A, 5 A, 13 A</td></tr></table>`,intro:"A kettle is plugged into the mains. Its plug needs a fuse.",parts:[
  {l:"a",id:"P2.4",m:3,q:"Calculate the current in the kettle when it is working.",ms:["Uses P = I × V, rearranged to I = P ÷ V","Uses 2300 W (converts 2.3 kW)","I = 10 A"],ex:"I = P ÷ V = 2300 ÷ 230 = 10 A."},
  {l:"b",id:"P2.4",m:2,q:"Which fuse should be fitted in the plug? Give a reason for your choice.",ms:["13 A","It is just above the normal current of 10 A (3 A or 5 A would blow in normal use)"],ex:"13 A. It is the smallest fuse that is above the normal current of 10 A, so it won't blow during normal use."},
  {l:"c",id:"P2.2",m:2,q:"The live wire comes loose and touches the metal case. Explain how the earth wire and fuse protect the user.",ms:["A large current flows through the earth wire to the ground","The fuse melts (blows) and breaks the circuit, so the case is no longer live"],ex:"A large current flows from the live wire through the case and earth wire. This melts the fuse, which cuts off the live supply."}]},
 {n:"Where did the energy go?",t:4,fig:sankeySVG,intro:"A filament lamp is switched on. The Sankey diagram shows the energy transfers each second.",parts:[
  {l:"a",id:"P4.5",m:1,q:"State the useful energy output of the lamp each second.",ms:["6 J (as light)"],ex:"6 J, transferred as light."},
  {l:"b",id:"P4.4",m:3,q:"Calculate the efficiency of the lamp.",ms:["efficiency = useful energy output ÷ total energy input","6 ÷ 60","0.1 or 10%"],ex:"Efficiency = 6 ÷ 60 = 0.1, which is 10%."},
  {l:"c",id:"P4.5",m:2,q:"Describe what happens to the rest of the energy supplied to the lamp.",ms:["54 J is transferred by heating (to the thermal energy store)","It spreads out to the surroundings, which warm up (it is wasted / dissipated)"],ex:"The other 54 J heats the lamp and spreads out into the surroundings, which warm up slightly. It is wasted."}]}];
PAPERS.forEach((pp,i)=>{const m=MIS.find(x=>x.n===pp.n),tot=pp.parts.reduce((a,x)=>a+x.m,0);pp.of=tot;if(m){m.parts=`${pp.parts.length} parts · ${tot} marks`;m.ids=[...new Set(pp.parts.map(x=>x.id))].join(", ");m.demo=i;const g=DS.mis[pp.n];if(g!=null){m.best=g+"/"+tot;m.st=g/tot<.5?"retry":"done"}else if(m.best){const [a,b]=m.best.split("/").map(Number);m.best=Math.round(a/b*tot)+"/"+tot}}});
function paperBtn(m,locked){if(locked)return `<button style="margin-top:auto" disabled>Locked</button>`;if(m.demo!=null)return `<a class="btn" style="margin-top:auto" href="#paper-${m.demo}">✎ Try it: ${m.st==="new"?"start":"try again"}</a>`;return `<button style="margin-top:auto" data-demo="the mission ${esc(m.n)}">${m.st==="new"?"Start mission":"Try again"}</button>`}
let PS=null;
V.paper=(arg)=>{const k=+arg>=0&&+arg<PAPERS.length?+arg:0,pp=PAPERS[k];if(!PS||PS.k!==k)PS={k,ans:{},chk:{},tick:{},saved:null};
 const got=l=>(PS.tick[l]||[]).filter(Boolean).length,all=pp.parts.every(x=>PS.chk[x.l]),score=pp.parts.reduce((a,x)=>a+got(x.l),0);
 if(PS.saved)return `<div class="qwrap"><a class="small" href="#missions">‹ Past paper missions</a>${PS.saved}</div>`;
 return `<div class="qwrap"><a class="small" href="#missions">‹ Past paper missions</a>
 <div class="row" style="flex-wrap:wrap;margin:6px 0 2px"><h1 class="grow" style="font-size:1.5rem">${esc(pp.n)}</h1><span class="chip">${pp.parts.length} parts · ${pp.of} marks</span></div>
 <p class="small mut">Write your answer, then check it against the mark scheme and tick the marks you earned. Be strict with yourself: your teacher can see self-marked answers. Exam-style questions written for this demo.</p>
 <div class="panel paper" style="margin-top:12px" data-keep><p>${esc(pp.intro)}</p><div style="margin:10px 0">${pp.fig()}</div>
 ${pp.parts.map(x=>{const c=PS.chk[x.l];return `<div class="part" id="part-${x.l}"><div class="row" style="align-items:flex-start"><b class="plbl">(${x.l})</b><div class="grow"><p id="pq-${x.l}">${esc(x.q)}</p></div><span class="tiny" style="white-space:nowrap">(${x.m} mark${x.m>1?"s":""})</span></div>
  <label class="sr" for="pa-${x.l}">Your answer to part ${x.l}</label><textarea id="pa-${x.l}" data-pa="${x.l}" rows="3" placeholder="Your answer" ${c?"readonly":""}>${esc(PS.ans[x.l]||"")}</textarea>
  ${c?`<div class="ms" role="group" aria-labelledby="msh-${x.l}"><div class="row"><b id="msh-${x.l}" class="grow">Mark scheme · tick each mark you earned</b><span class="small"><b>${got(x.l)}</b> of ${x.m}</span></div>
   ${x.ms.map((t,j)=>`<label class="mrow"><input type="checkbox" data-tick="${x.l}" data-j="${j}" ${(PS.tick[x.l]||[])[j]?"checked":""}><span>${esc(t)}</span></label>`).join("")}
   <p class="tiny" style="margin-top:6px"><b>Example answer:</b> ${esc(x.ex)}</p></div>`:`<div class="row" style="margin-top:8px"><button data-pchk="${x.l}">Check my answer</button><span class="tiny" id="pn-${x.l}"></span></div>`}</div>`}).join("")}
 </div><div class="row" style="margin-top:14px;flex-wrap:wrap"><button class="gold" id="pSave" ${all?"":"disabled"}>Save my marks · ${score} of ${pp.of}</button><span class="small mut">${all?"Saved marks count as past-paper evidence (×2).":"Check every part to save."}</span></div></div>`};
function paperSave(){const pp=PAPERS[PS.k];let score=0;const per={};pp.parts.forEach(x=>{const g=(PS.tick[x.l]||[]).filter(Boolean).length;score+=g;per[x.id]=per[x.id]||[0,0];per[x.id][0]+=g;per[x.id][1]+=x.m});
 const lines=Object.keys(per).map(id=>{const pct=Math.round(100*per[id][0]/per[id][1]);return evLine(id,addResult(id,"past paper",pct))});
 const prev=DS.mis[pp.n];DS.mis[pp.n]=prev==null?score:Math.max(prev,score);dsSave();const m=MIS.find(x=>x.n===pp.n);if(m){m.best=DS.mis[pp.n]+"/"+pp.of;m.st=DS.mis[pp.n]/pp.of<.5?"retry":"done"}
 PS.saved=doneCard(`Mission saved · ${score} of ${pp.of}`,score===pp.of?"Full marks":score/pp.of>=.5?"Good work":"Worth another go",`<p>Each spec point gets its own result from the parts that test it:</p><ul class="small">${lines.map(l=>`<li>${l}</li>`).join("")}</ul>`,`<a class="btn gold" href="#missions">Back to past papers</a><button id="pAgain">Try it again</button>`)}

/* practise buttons on a spec point */
function practiseBtns(p){const sim=SIMS.filter(s=>s.t===p.t)[0],pk=PAPERS.findIndex(x=>x.parts.some(y=>y.id===p.id)),pk2=pk>=0?pk:PAPERS.findIndex(x=>x.t===p.t),off=fog(p.t-1);
 if(off)return `<p class="small" style="margin-top:10px">○ Opens when your class starts this topic.</p>`;
 return `<div class="stack" style="margin-top:10px"><a class="btn gold" style="width:100%" href="#quiz-${p.id}">✎ Quick quiz · 3 questions</a>
 ${sim?(sim.real?`<a class="btn" style="width:100%" href="#lab">🧪 ${sim.n}</a>`:`<button style="width:100%" data-demo="${esc(sim.n)}">🧪 ${esc(sim.n)}</button>`):""}
 ${pk2>=0?`<a class="btn" style="width:100%" href="#paper-${pk2}">📜 Exam questions: ${esc(PAPERS[pk2].n)}</a>`:`<a class="btn" style="width:100%" href="#missions">📜 Past paper missions</a>`}
 <button style="width:100%" id="resBtn" aria-expanded="false" aria-controls="resList">📚 Resources</button>
 <ul class="tl" id="resList" hidden><li><span aria-hidden="true">📄</span><span class="grow">Revision notes: ${esc(R[p.t-1].n)}<br><span class="tiny">Google Doc from your teacher</span></span><button class="small" data-demo="the revision notes">Open</button></li><li><span aria-hidden="true">▶</span><span class="grow">Video: worked example<br><span class="tiny">6 minutes</span></span><button class="small" data-demo="the video">Open</button></li><li><span aria-hidden="true">🧩</span><span class="grow">Practice worksheet with answers<br><span class="tiny">PDF</span></span><button class="small" data-demo="the worksheet">Open</button></li></ul></div>`}


/* ---------- history: how confidence and results have changed ---------- */
let HF="all";
function confSeries(pts){const out=[];for(let d=-84;d<=0;d+=7){let sum=0,n=0;pts.forEach(p=>{const h=rHist(p).filter(([x])=>x<=d);if(h.length){sum+=h[h.length-1][1];n++}});out.push([d,n?sum/n:null,n])}return out}
function evSeries(pts){const out=[];for(let d=-84;d<=0;d+=7){let sum=0,n=0;pts.forEach(p=>{const h=p.h.filter(([a])=>-a<=d).map(([a,s,v])=>[a+d,s,v]);if(h.length){sum+=evOf(h);n++}});out.push([d,n?sum/n:null])}return out}
function histChart(pts,t){const W=640,H=220,L=40,Rr=46,T=14,B=30,cs=confSeries(pts),es=evSeries(pts),X=d=>L+(d+84)/84*(W-L-Rr),Y=v=>T+(5-v)/4*(H-T-B),Ye=v=>T+(100-v)/100*(H-T-B);
 let g="";for(let v=1;v<=5;v++)g+=`<line x1="${L}" x2="${W-Rr}" y1="${Y(v)}" y2="${Y(v)}" stroke="rgba(255,255,255,.08)"/><text x="${L-8}" y="${Y(v)+4}" fill="#c9d0ee" font-size="12" text-anchor="end">${v}</text>`;
 for(let v=0;v<=100;v+=25)g+=`<text x="${W-Rr+8}" y="${Ye(v)+4}" fill="#8d97bf" font-size="11">${v}%</text>`;
 cs.forEach(([d],i)=>{if(i%2===0)g+=`<text x="${X(d)}" y="${H-10}" fill="#9aa3c7" font-size="11" text-anchor="middle">${d===0?"Today":day(d).replace(/^\w+ /,"")}</text>`});
 const line=(ser,y,col,dash)=>{const pts2=ser.filter(x=>x[1]!=null);return pts2.length?`<polyline fill="none" stroke="${col}" stroke-width="2.5" ${dash?'stroke-dasharray="5 5"':""} points="${pts2.map(([d,v])=>X(d).toFixed(1)+","+y(v).toFixed(1)).join(" ")}"/>${pts2.map(([d,v])=>`<circle cx="${X(d)}" cy="${y(v)}" r="${dash?2.5:4}" fill="${col}"/>`).join("")}`:""};
 const last=cs.filter(x=>x[1]!=null).pop(),first=cs.find(x=>x[1]!=null),le=es.filter(x=>x[1]!=null).pop();
 if(t){const Tt=TEACH[t];[[Tt.s,"Lessons start","6 4"],[Tt.d,"Unit complete",""]].forEach(([d,l,da])=>{if(d==null||d<-84)return;const x=X(d);g+=`<line x1="${x}" x2="${x}" y1="${T-4}" y2="${H-B}" stroke="#c9d0ee" stroke-width="1.5" ${da?`stroke-dasharray="${da}"`:""}/><rect x="${x-46}" y="${T-12}" width="92" height="16" rx="5" fill="rgba(4,6,18,.85)"/><text x="${x}" y="${T}" fill="#eef2ff" font-size="11" font-weight="700" text-anchor="middle">${l}</text>`})}
 return `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="${t&&TEACH[t].s!=null?"Lessons started "+day(TEACH[t].s)+(TEACH[t].d!=null?", unit complete "+day(TEACH[t].d):"")+". ":""}Average confidence ${first?"went from "+first[1].toFixed(1)+" to "+last[1].toFixed(1):"has no ratings yet"} over 12 weeks. Average result ${le?"is now "+Math.round(le[1])+"%":"not available"}.">${g}${line(es,Ye,"#5ec8ff",1)}${line(cs,Y,"#f5b301")}</svg>
 <p class="tiny" style="margin-top:4px"><b style="color:var(--gold)">━ Your confidence</b> (average level, left scale) · <b style="color:var(--sky)">┅ Your results</b> (average evidence, right scale)</p>`}
function histEvents(pts){const ev=[];pts.forEach(p=>{const h=rHist(p);h.forEach(([d,v],i)=>ev.push({d,kind:"r",p,v,was:i?h[i-1][1]:null}));p.h.forEach(([a,src,v])=>ev.push({d:-a,kind:"x",p,v,src}))});return ev.filter(e=>e.d>=-42).sort((a,b)=>b.d-a.d)}
V.history=(arg)=>{const t=+arg>=1&&+arg<=8?+arg:0,pts=t?byT(t):P,ev=histEvents(pts).filter(e=>HF==="all"||e.kind===HF);const days=[...new Set(ev.map(e=>e.d))];
 const SRCN={quiz:"Quiz","past paper":"Past paper",exam:"Exam",simulation:"Sim",activity:"Activity",skill:"Skill"};
 return `<h1>History</h1><p class="mut" style="max-width:70ch">How your confidence and your results have changed. Ratings are saved once a day, and only when they change.</p>
 <div class="tabs" role="tablist" aria-label="Topic"><a role="tab" href="#history" aria-selected="${!t}">All topics</a>${R.map((r,i)=>`<a role="tab" href="#history-${i+1}" aria-selected="${i+1===t}">${r.short}</a>`).join("")}</div>
 <div class="grid" style="margin-top:12px"><section class="panel s12"><h2>${t?R[t-1].n:"All topics"}: the last 12 weeks</h2>${t?`<p style="margin:4px 0 8px">${teachTag(t)}</p>`:""}${histChart(pts,t)}</section>
 <section class="panel s12"><div class="row" style="flex-wrap:wrap;gap:8px"><h2 class="grow">What changed</h2><div class="row" style="gap:8px" role="group" aria-label="Show">${[["all","Everything"],["r","Confidence"],["x","Results"]].map(([k,l])=>`<button class="chip" data-hf="${k}" aria-pressed="${HF===k}">${l}</button>`).join("")}</div></div>
 ${days.length?days.map(d=>`<h3 class="hday">${d===0?"Today":day(d)}</h3><ul class="tl">${ev.filter(e=>e.d===d).map(e=>e.kind==="r"?`<li><span class="hico" aria-hidden="true">🙋</span><span class="grow"><a href="#star-${e.p.id}">${e.p.id}</a> <span data-keep>${esc(e.p.k)}</span><br><span class="tiny">Confidence ${e.was?`<b class="${RT[LV[e.was][2]][2]}">${e.was}</b> → `:"first rating: "}<b class="${RT[LV[e.v][2]][2]}">${e.v}</b> (${LV[e.v][0]}) · ${STG[stageAt(e.p.t,e.d)][2]}</span></span>${e.was?`<b aria-label="${e.v>e.was?"up":"down"}">${e.v>e.was?"↑":"↓"}</b>`:""}</li>`:`<li><span class="hico" aria-hidden="true">${{quiz:"✎",simulation:"🧪","past paper":"📜",activity:"🧩",exam:"🏁",skill:"📐"}[e.src]||"•"}</span><span class="grow"><a href="#star-${e.p.id}">${e.p.id}</a> <span data-keep>${esc(e.p.k)}</span><br><span class="tiny">${SRCN[e.src]||e.src} result</span></span><b>${e.v}%</b></li>`).join("")}</ul>`).join(""):`<p class="small mut" style="margin-top:10px">Nothing in the last 6 weeks.</p>`}
 <p class="tiny" style="margin-top:10px">Shows the last 6 weeks. Each spec point page has its full history.</p></section></div>`};
/* teacher: set when each topic is taught */
const isoOf=d=>{if(d==null)return "";const x=new Date(TODAY);x.setDate(x.getDate()+d);return x.toISOString().slice(0,10)};
const offOf=v=>v?Math.round((new Date(v+"T00:00:00")-TODAY)/864e5):null;
const _VT=V.teacher;V.teacher=()=>_VT().replace('<section class="panel s12"><div class="row" style="flex-wrap:wrap"><h2 class="grow">Class evidence','<section class="panel s12"><h2>Teaching timeline · 10B</h2><p class="small mut">Set when lessons on each topic start and when the unit is complete. Students see the tag on My confidence, and their confidence history is marked with it.</p><div class="ttable">'+R.map((r,i)=>{const t=i+1,T=TEACH[t];return `<div class="trow"><b class="grow">${r.n}</b><span>${teachTag(t)}</span><label class="small">Lessons started <input type="date" data-teach="${t}" data-k="s" value="${isoOf(T.s)}"></label><label class="small">Unit complete <input type="date" data-teach="${t}" data-k="d" value="${isoOf(T.d)}"></label></div>`}).join("")+'</div></section><section class="panel s12"><div class="row" style="flex-wrap:wrap"><h2 class="grow">Class evidence');
/* ---------- events ---------- */
function bindDemo(){
 document.querySelectorAll("[data-cfv]").forEach(b=>b.onclick=()=>{const t=+((location.hash.match(/confidence-(\d)/)||[])[1]||4);CFV[t]=b.dataset.cfv;if(b.dataset.cfv==="one"&&ONE.i>=byT(t).length)ONE.i=0;SCROLL=false;FOCUS=false;route()});
 document.querySelectorAll("[data-one]").forEach(b=>b.onclick=()=>{ONE.i=Math.max(0,+b.dataset.one);SCROLL=false;FOCUS=false;route();const f=document.querySelector(".onecard [data-rate]")||document.querySelector(".onecard button");if(f)f.focus()});
 document.querySelectorAll("[data-teach]").forEach(inp=>inp.onchange=()=>{const t=inp.dataset.teach;TEACH[t][inp.dataset.k]=offOf(inp.value);DS.teach=DS.teach||{};DS.teach[t]=TEACH[t];dsSave();SCROLL=false;FOCUS=false;route()});
 document.querySelectorAll("[data-hf]").forEach(b=>b.onclick=()=>{HF=b.dataset.hf;SCROLL=false;FOCUS=false;route()});
 document.querySelectorAll("[data-rate]").forEach(b=>b.onclick=()=>{const id=b.dataset.rate,p=pt(id),was=p.lv;setRating(id,+b.dataset.v);
  const row=$("#cr-"+id.replace(".","_"));if(row){const fresh=document.createElement("div");fresh.innerHTML=cfRow(p);row.replaceWith(fresh.firstChild);const sum=$("#cfSum");if(sum){const t=document.createElement("div");t.innerHTML=V.confidence(String(p.t));const ns=t.querySelector("#cfSum");if(ns)sum.innerHTML=ns.innerHTML}bindDemo();const nb=document.querySelector(`#cr-${id.replace(".","_")} [data-v="${b.dataset.v}"]`);if(nb)nb.focus()}
  else if(LAST==="confidence"){ONE.i++;SCROLL=false;FOCUS=false;route();const f=document.querySelector(".onecard [data-rate]")||document.querySelector(".onecard button");if(f)f.focus()}
  else{SCROLL=false;FOCUS=false;route();const nb=document.querySelector(`[data-rate="${id}"][data-v="${b.dataset.v}"]`);if(nb)nb.focus()}
  const sn=$("#saveNote");if(sn)sn.textContent=`✓ Saved: ${id} is now ${b.dataset.v}`});
 document.querySelectorAll("[data-cf]").forEach(b=>b.onclick=()=>{CF=b.dataset.cf;SCROLL=false;FOCUS=false;route()});
 document.querySelectorAll("[data-ro]").forEach(b=>b.onclick=()=>{runCheck(+b.dataset.ro);SCROLL=false;FOCUS=false;route();const n=$("#rNext");if(n)n.focus()});
 const rf=$("#rForm");if(rf){const inp=$("#rIn");if(!RUN.done&&FOCUS!==false)setTimeout(()=>inp.focus({preventScroll:true}),0);rf.onsubmit=e=>{e.preventDefault();if(RUN.done)return;if(!inp.value.trim()){inp.focus();toast("Type an answer first. Having a go helps you remember, even if it's wrong.");return}runCheck(inp.value);SCROLL=false;FOCUS=false;route();const n=$("#rNext");if(n)n.focus()}}
 const rn=$("#rNext");if(rn)rn.onclick=()=>{const r=RUN;if(r.i<r.qs.length-1){r.i++;r.sel=null;r.typed="";r.done=false}else{r.result=r.finish(r);chrome(LAST==="quiz"?"chart":LAST==="drill"?"skills":LAST==="lab"?"sims":LAST)}SCROLL=LAST!=="lab";FOCUS=false;route();const f=$("#rIn")||$("#view [data-ro]")||$("#view .kick");if(f){if(!f.matches("button,input"))f.setAttribute("tabindex","-1");f.focus()}};
 document.querySelectorAll("[data-rerun]").forEach(b=>b.onclick=()=>{RUN=null;if(LAST==="lab")labReset();rerender()});
 const ls=$("#labStep");if(ls)ls.onclick=()=>{LAB.n=LAB.n.map(v=>v&&Math.random()<.5?0:v);LAB.hist.push(LAB.n.filter(Boolean).length);SCROLL=false;FOCUS=false;route();const b=$("#labStep");if(b&&!b.disabled)b.focus();else{const r=$("#labReset");if(r)r.focus()}};
 const lr=$("#labReset");if(lr)lr.onclick=()=>{labReset();SCROLL=false;FOCUS=false;route();$("#labStep").focus()};
 document.querySelectorAll("[data-pa]").forEach(t=>t.oninput=()=>{PS.ans[t.dataset.pa]=t.value});
 document.querySelectorAll("[data-pchk]").forEach(b=>b.onclick=()=>{const l=b.dataset.pchk;if(!(PS.ans[l]||"").trim()&&!b.dataset.warned){b.dataset.warned=1;$("#pn-"+l).textContent="Have a go first: writing something, even a guess, helps you remember. Press again to see the mark scheme anyway.";$("#pa-"+l).focus();return}PS.chk[l]=true;PS.tick[l]=PS.tick[l]||[];SCROLL=false;FOCUS=false;route();const h=$("#part-"+l+" .ms input");if(h)h.focus()});
 document.querySelectorAll("[data-tick]").forEach(c=>c.onchange=()=>{const l=c.dataset.tick;PS.tick[l][+c.dataset.j]=c.checked;SCROLL=false;FOCUS=false;route();const n=document.querySelector(`[data-tick="${l}"][data-j="${c.dataset.j}"]`);if(n)n.focus()});
 const psv=$("#pSave");if(psv)psv.onclick=()=>{paperSave();SCROLL=true;FOCUS=true;route()};
 const pa=$("#pAgain");if(pa)pa.onclick=()=>{PS=null;rerender()};
 const rb=$("#resBtn");if(rb)rb.onclick=()=>{const l=$("#resList"),o=l.hidden;l.hidden=!o;rb.setAttribute("aria-expanded",o)};
 const dr=$("#demoReset");if(dr)dr.onclick=()=>{try{localStorage.removeItem("lk-demo")}catch(e){}location.reload()};
}
route();
</script></body></html>
