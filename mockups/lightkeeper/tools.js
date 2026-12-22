/* Lightkeeper tools: Calculator, Equations, Specification (window.LKT).
   One drawer, the same everywhere: Home's bookshelf, the top bar, and the tool rail inside every task.
   Needs home.js (HK) for icons, toast and story words. Made-up student data only. */
window.LKT=(function(){
const {esc,ic}=HK,P=window.LK.points,pt=id=>P.find(x=>x.id===id),$=s=>document.querySelector(s);
const UNITS=[["Forces and motion",[["mass","kilogram","kg"],["distance","metre","m"],["time","second","s"],["speed, velocity","metre/second","m/s"],["acceleration","metre/second²","m/s²"],["force, weight","newton","N"],["gravitational field strength","newton/kilogram","N/kg"],["moment","newton metre","N m",1],["momentum","kilogram metre/second","kg m/s",1]]],
 ["Electricity",[["current","ampere","A"],["charge","coulomb","C"],["energy","joule","J"],["resistance","ohm","Ω"],["voltage","volt","V"],["power","watt","W"]]],
 ["Waves",[["frequency","hertz","Hz"],["angle","degree","°"]]],
 ["Solids, liquids and gases",[["temperature","degree Celsius","°C"],["temperature (absolute)","kelvin","K"],["density","kilogram/metre³","kg/m³"],["area","metre²","m²"],["volume","metre³","m³"],["pressure","pascal","Pa"],["specific heat capacity","joule/kilogram degree Celsius","J/kg °C",1]]],
 ["Radioactivity",[["activity","becquerel","Bq"],["distance","centimetre","cm"],["time","hour, minute","h, min"]]]];
const PREF=[["giga","G","× 10⁹"],["mega","M","× 10⁶"],["kilo","k","× 10³"],["centi","c","× 10⁻²"],["milli","m","× 10⁻³"],["micro","μ","× 10⁻⁶"],["nano","n","× 10⁻⁹"]];
/* Pearson 4PH1 Equation Booklet, copied exactly (wording, order, layout, formatting) from the booklet
   enclosed with the June 2026 papers (P79538A, pages 2 to 4). Words in sans, symbols in serif italic, as printed. */
const pf=(n,d)=>`<span class="pf"><span>${n}</span><span>${d}</span></span>`,ps=s=>`<span class="ps">${s}</span>`,u=s=>`<span class="pu">${s}</span>`,X=" × ";
const BK1=[["1. Forces and Motion",[
 ["average speed = "+pf("distance moved","time taken"),""],
 ["acceleration = "+pf("change in velocity","time taken"),ps("a = "+pf("(v − u)","t"))],
 ["(final speed)<sup>2</sup> = (initial speed)<sup>2</sup> + (2 × acceleration × distance moved)",ps("v<sup>2</sup> = u<sup>2</sup> + "+u("(2 × ")+"a × s"+u(")")),1],
 ["force = mass × acceleration",ps("F = m × a")],
 ["weight = mass × gravitational field strength",ps("W = m × g")]]],
 ["2. Electricity",[["power = current × voltage",ps("P = I × V")],["energy transferred = current × voltage × time",ps("E = I × V × t")],["voltage = current × resistance",ps("V = I × R")],["charge = current × time",ps("Q = I × t")],["energy transferred = charge × voltage",ps("E = Q × V")]]],
 ["3. Waves",[["wave speed = frequency × wavelength",ps("v = f × λ")],["frequency = "+pf("1","time period"),ps("f = "+pf(u("1"),"T"))],
  ["refractive index = "+pf("sin(angle of incidence)","sin(angle of refraction)"),ps("n = "+pf(u("sin ")+"i",u("sin ")+"r"))],
  ["sin(critical angle) = "+pf("1","refractive index"),ps(u("sin ")+"c = "+pf(u("1"),"n"))]]],
 ["4. Energy resources and energy transfers",[["efficiency = "+pf("useful energy output","total energy output")+"×100%",""],["work done = force × distance moved",ps("W = F × d")],
  ["gravitational potential energy = mass × gravitational field strength × height",ps("GPE = m × g × h"),1],
  ["kinetic energy = "+pf("1","2")+" × mass × speed<sup>2</sup>",ps("KE = "+pf(u("1"),u("2"))+" × m × v<sup>2</sup>")],
  ["power = "+pf("work done","time taken"),ps("P = "+pf("W","t"))]]],
 ["5. Solids, liquids and gases",[["density = "+pf("mass","volume"),ps("ρ = "+pf("m","V"))],["pressure = "+pf("force","area"),ps("p = "+pf("F","A"))],
  ["pressure difference = height × density × gravitational field strength",ps("p = h × ρ × g"),1],
  [pf("pressure","temperature")+" = constant",ps(pf("p<sub>1</sub>","T<sub>1</sub>")+" = "+pf("p<sub>2</sub>","T<sub>2</sub>"))],
  ["pressure × volume = constant",ps("p<sub>1</sub> × V<sub>1</sub> = p<sub>2</sub> × V<sub>2</sub>")]]],
 ["8. Astrophysics",[["orbital speed = "+pf("2×"+ps("π")+"×orbital radius","time period"),ps("v = "+pf(u("2")+" × π × r","T"))]]]];
const BK2=[["1. Forces and Motion",[["momentum = mass × velocity",ps("p = m × v")],["force = "+pf("change in momentum","time taken"),ps("F = "+pf("(mv − mu)","t"))],["moment = force × perpendicular distance from the pivot","",2]]],
 ["5. Solids, liquids and gases",[["change in thermal energy = mass × specific heat capacity × change in temperature",ps(u("Δ")+"Q = m × c × "+u("Δ")+"T"),1]]],
 ["6. Magnetism and electromagnetism",[["relationship between input and output voltages for a transformer",pf("input (primary) voltage","output (secondary) voltage")+" = "+pf("primary turns","secondary turns"),3],
  ["input power = output power",ps("V<sub>p</sub> I<sub>p</sub> = V<sub>s</sub> I<sub>s</sub>")+`<span class="pbk-note">for 100% efficiency</span>`]]],
 ["8. Astrophysics",[[pf("change in wavelength","reference wavelength")+" = "+pf("velocity of a galaxy","speed of light"),ps(pf("λ − λ<sub>0</sub>","λ<sub>0</sub>")+" = "+pf(u("Δ")+"λ","λ<sub>0</sub>")+" = "+pf("v","c"))]]]];
/* symbol equations sit in one column with their equals signs lined up (John, 22 Dec): the part before the first "=" is right-aligned in a fixed width */
const PSO='<span class="ps">';
const eqAlign=s=>{const n=s.match(/<span class="pbk-note">.*$/);if(n)return eqAlign(s.slice(0,n.index))+n[0];if(!s.startsWith(PSO))return s;const i=s.indexOf(" = ",PSO.length);if(i<0)return s;return `<span class="ps peq"><span class="peq-l">${s.slice(PSO.length,i)}</span><span class="peq-e">=</span><span class="peq-r">${s.slice(i+3)}</span>`};
/* a word equation may only wrap at an operator (=, ×, +), never inside a quantity's name (corrections T4) */
const opWrap=w=>w.replace(/(^|>)([^<]*)/g,(m,a,t)=>a+t.replace(/([^\s=×+−]) (?=[^\s=×+−])/g,"$1\u00a0"));
const bkT=B=>`<table class="pbk">${B.map(([h,R])=>`<tr><th colspan="2">${h}</th></tr>`+R.map(([w,s,wide])=>wide===2?`<tr><td colspan="2">${opWrap(w)}</td></tr>`:wide===3?`<tr class="wide t3"><td colspan="2">${w}<div class="pws">${s}</div></td></tr>`:`<tr><td class="pw">${opWrap(w)}</td><td class="pq">${eqAlign(s)}</td></tr>`).join("")).join("")}</table>`;
/* Student's route (John, 16 Dec): "4PH1" separate Physics (default) or "4SD0" Double Award. Double Award never sees Physics-only
   content: the booklet's Physics-only page and its lead-in line, and Physics-only units. Set in the student's profile; ?route=4SD0 for demos. */
const ROUTE=()=>{const q=(location.search.match(/[?&]route=(4PH1|4SD0)/)||[])[1];if(q)return q;try{return localStorage.getItem("lk-route")||"4PH1"}catch(e){return "4PH1"}};
const setRoute=r=>{try{localStorage.setItem("lk-route",r)}catch(e){}render()};
const bookletHTML=()=>`<div class="ltlist"><div class="pbook" aria-label="Equation list, as given in the exam">
 <p>These equations may be required for both International GCSE Physics (4PH1) and International GCSE Combined Science (4SD0) papers.</p>${bkT(BK1)}
 ${ROUTE()==="4PH1"?`<p>The equations on the following page will only be required for International GCSE Physics.</p><hr>
 <p>These additional equations may be required in International GCSE Physics papers 2P and 2PR.</p>${bkT(BK2)}`:""}
 <p><b>END OF EQUATION LIST</b></p></div><p class="cap" style="margin-top:10px">Pearson's equation list, exactly as given in the exam.</p></div>`;
let EQV="eq",TOOL=0,VIEW="grouped",TOPIC=1,OPENST=null,CALC="",CANS="",CJUST=false,UNDO=[];
try{const v=JSON.parse(localStorage.getItem("lk-tools")||"null");if(v){TOOL=v.t;VIEW=v.v;TOPIC=v.p}}catch(e){}
const save=()=>{try{localStorage.setItem("lk-tools",JSON.stringify({t:TOOL,v:VIEW,p:TOPIC}))}catch(e){}};
/* ratings: one 5-level scale everywhere (John, 16 Dec). RAG bands: red 1-2, amber 3, green 4-5.
   Per star by default; amber (3) or "Not sure, show me the points" opens per-point ratings; the star takes its weakest point. */
const LV5=["Not learnt yet","Seen it but can't do it yet","Can do it with notes or help","Can do it from memory","Exam-ready"];
const band=n=>n==null?null:n<=2?"r":n===3?"a":"g";
let RS={};try{RS=JSON.parse(localStorage.getItem("lk-rate5")||"{}")}catch(e){}
const rp=p=>RS[p.id]!==undefined?RS[p.id]:({r:2,a:3,g:4})[p.r]||null;
const starR=s=>{const v=s.pts.map(id=>rp(pt(id))).filter(x=>x!=null);return v.length?Math.min(...v):null};
const setR=(ids,v)=>{UNDO.push(ids.map(id=>[id,RS[id]]));ids.forEach(id=>RS[id]=v);try{localStorage.setItem("lk-rate5",JSON.stringify(RS))}catch(e){}};
const undo=()=>{const u=UNDO.pop();if(!u)return;u.forEach(([id,v])=>{if(v===undefined)delete RS[id];else RS[id]=v});try{localStorage.setItem("lk-rate5",JSON.stringify(RS))}catch(e){}render()};
const lvTxt=n=>n==null?"Not rated":`${n} · ${LV5[n-1]}`;
const picker=(key,cur)=>`<span class="rpick" role="radiogroup" aria-label="Your rating">${[1,2,3,4,5].map(n=>`<button role="radio" aria-checked="${cur===n}" class="r-${band(n)}" data-rate="${n}" data-key="${key}" title="${n}: ${LV5[n-1]}">${n}</button>`).join("")}</span>`;

const CKEYS=[["C","cfn"],["⌫","cfn"],["(","cop"],[")","cop"],["sin","cfn"],["sin⁻¹","cfn"],["x²","cfn"],["√","cfn"],["7","cnum"],["8","cnum"],["9","cnum"],["÷","cop"],["4","cnum"],["5","cnum"],["6","cnum"],["×","cop"],["1","cnum"],["2","cnum"],["3","cnum"],["−","cop"],["0","cnum"],[".","cnum"],["×10ⁿ","cfn"],["+","cop"],["Ans","cfn wide"],["=","main wide"]];
const CKB={"/":"÷","*":"×","x":"×","-":"−","+":"+","(":"(",")":")",".":".","Enter":"=","=":"=","Backspace":"⌫","Delete":"C","a":"Ans","e":"×10ⁿ","s":"sin","S":"sin⁻¹","^":"x²","r":"√"};
function cEval(x){let e=x.replace(/Ans/g,"("+(CANS||"0")+")").replace(/×10ⁿ/g,"*10**").replace(/×/g,"*").replace(/÷/g,"/").replace(/−/g,"-").replace(/²/g,"**2").replace(/sin⁻¹\(/g,"ASIN(").replace(/sin\(/g,"SIN(").replace(/√\(/g,"SQRT(");
 if(/[^0-9+\-*/().e ]/.test(e.replace(/ASIN|SIN|SQRT/g,"")))throw 0;const v=Function("SIN","ASIN","SQRT","return ("+e+")")(d=>Math.sin(d*Math.PI/180),y=>Math.asin(y)*180/Math.PI,Math.sqrt);if(!isFinite(v))throw 0;return String(+v.toPrecision(10))}
function press(k){const fn={"sin":"sin(","sin⁻¹":"sin⁻¹(","√":"√(","x²":"²"};
 if(k==="C")CALC="";else if(k==="⌫")CALC=CALC.endsWith("Ans")?CALC.slice(0,-3):/(sin⁻¹\(|sin\(|√\()$/.test(CALC)?CALC.replace(/(sin⁻¹\(|sin\(|√\()$/,""):CALC.slice(0,-1);
 else if(k==="="){if(!CALC)return;try{CALC=cEval(CALC);CANS=CALC;CJUST=true}catch(e){CALC="Error"}}
 else{if(CALC==="Error")CALC="";const op=/^(÷|×|−|\+|x²|×10ⁿ)$/.test(k);if(CJUST&&!op)CALC="";CJUST=false;CALC+=fn[k]||k}
 const s=$("#ltScr");if(s)s.textContent=CALC||"0";const a=$("#ltAns");if(a)a.textContent=CANS!==""?"Ans = "+CANS:""}

function specHTML(){const T=HK.TOPICS,stars=HK.S.filter(s=>s.t===TOPIC),seg=(k,l)=>`<button data-sv="${k}" aria-pressed="${VIEW===k}">${l}</button>`;
 const head=`<div class="ltseg">${seg("grouped",HK.story?"By star":"By key idea")}${seg("simple","Simplified")}${seg("edexcel","Edexcel wording")}</div>
  <div class="lttopics">${T.map(t=>`<button data-tp="${t.i}" aria-pressed="${TOPIC===t.i}"><i style="background:${HK.story?t.hue:"var(--info)"}"></i>${esc(t.short)}</button>`).join("")}</div>
  <div class="ltundo"><span class="grow"></span><button class="btn quiet" data-lt="undo" ${UNDO.length?"":"disabled"} title="Undo (Ctrl+Z)">${ic("swap",16)}Undo</button></div>`;
 let body;
 if(VIEW==="grouped")body=stars.map(s=>{const r=starR(s),open=OPENST===s.id||r===3;return `<div class="ltstar${open?" open":""}"><div class="lth"><button class="ltname" data-st="${s.id}" aria-expanded="${open}">${ic("go",14)}<b>${esc(s.n)}</b><span class="cap"><span class="lvt b-${band(r)||"n"}">${esc(lvTxt(r))}</span> · ${s.pts.join(", ")}</span></button>${picker(s.id,r)}</div>
  ${!open&&s.pts.length>1?`<button class="ltmore" data-st="${s.id}">Not sure? Show me the points</button>`:""}
  ${open?`<ul class="ltpts">${s.pts.map(id=>{const p=pt(id);return `<li><span class="pid">${id}</span><span class="grow">${esc(p.k)}<span class="cap lvt b-${band(rp(p))||"n"}" style="display:block">${esc(lvTxt(rp(p)))}</span></span>${picker(id,rp(p))}</li>`}).join("")}</ul>`:""}</div>`}).join("");
 else{const subs=[...new Set(P.filter(p=>p.t===TOPIC&&!/\.1$/.test(p.id)).map(p=>p.s))];
  body=subs.map(sb=>`<h3 class="eqh">${esc(sb)}</h3><ul class="ltpts flat">${P.filter(p=>p.t===TOPIC&&p.s===sb&&!/\.1$/.test(p.id)).map(p=>`<li><span class="pid">${p.id}${p.pr?'<span class="cap pr">practical</span>':""}</span><span class="grow">${VIEW==="edexcel"?esc(p.o):`<b>${esc(p.k)}</b><span class="cap" style="display:block">${esc(p.m||"")}</span>`}</span><span class="rp2">${picker(p.id,rp(p))}<span class="cap lvt b-${band(rp(p))||"n"}">${esc(lvTxt(rp(p)))}</span></span></li>`).join("")}</ul>`).join("")}
 return head+`<div class="ltlist">${body}</div>`}
function html(){const tabs=[["calc","Calculator"],["paper","Equations"],["book","Specification"]];
 return `<div class="mhead" style="display:flex;align-items:center;gap:12px;padding:12px 18px;border-bottom:1px solid var(--edge)"><h2 style="flex:1;margin:0">Tools</h2><button class="btn done" data-lt="close">Done</button></div>
 <div class="ltbody"><div class="ltseg main" role="tablist">${tabs.map(([i,n],k)=>`<button role="tab" data-tool="${k}" aria-selected="${TOOL===k}">${ic(i,18)}${n}</button>`).join("")}</div>
 ${TOOL===0?`<div class="calc"><div class="scr" id="ltScr" role="status">${esc(CALC)||"0"}</div>${CKEYS.map(([k,c])=>`<button data-k="${k}" class="${c}">${k}</button>`).join("")}<div class="cap" id="ltAns" style="grid-column:1/-1;text-align:right">${CANS!==""?"Ans = "+esc(CANS):""}</div></div>`
 :TOOL===1?`<div class="ltseg"><button data-eqv="eq" aria-pressed="${EQV==="eq"}">Exam equation list</button><button data-eqv="units" aria-pressed="${EQV==="units"}">Units and prefixes</button></div>${EQV==="units"?`<div class="ltlist"><p class="cap" style="margin:0 0 8px">Not part of the exam booklet.</p>${UNITS.map(([g,L])=>`<h3 class="eqh">${g}</h3><table class="units">${L.filter(r=>!r[3]||ROUTE()==="4PH1").map(([q,n,sy,po])=>`<tr${po?' class="po"':""}><td>${q}${po?' <span class="cap">Physics only</span>':""}</td><td>${n}</td><td class="sym">${sy}</td></tr>`).join("")}</table>`).join("")}<h3 class="eqh">Prefixes</h3><table class="units">${PREF.map(([n,sy,v])=>`<tr><td>${n}</td><td class="sym">${sy}</td><td class="sym">${v}</td></tr>`).join("")}</table></div>`:bookletHTML()}`
 :specHTML()}</div>`}
function render(){const d=$("#ltDrawer");if(d)d.innerHTML=html()}
function open(i){if(i!=null)TOOL=i;save();let d=$("#ltDrawer");if(!d){d=document.createElement("aside");d.id="ltDrawer";d.className="drawer lt";d.setAttribute("aria-label","Tools");document.body.appendChild(d)}
 if(!d.classList.contains("open"))BACK=document.activeElement;render();requestAnimationFrame(()=>{d.classList.add("open");document.body.classList.add("lt-open");const f=d.querySelector("[data-tool][aria-selected=true]")||d.querySelector("button");if(f)f.focus()})}
let BACK=null;
function close(){const d=$("#ltDrawer");if(d)d.classList.remove("open");document.body.classList.remove("lt-open");if(BACK&&BACK.focus&&document.contains(BACK))BACK.focus();BACK=null}
document.addEventListener("click",e=>{const o=e.target.closest("[data-lt-open]");if(o){e.preventDefault();e.stopPropagation();const i=+o.dataset.ltOpen;const d=$("#ltDrawer");if(d&&d.classList.contains("open")&&TOOL===i)close();else open(i);return}
 const d=$("#ltDrawer");if(!d||!d.classList.contains("open"))return;
 if(!e.target.closest("#ltDrawer")){if(!e.target.closest(".toolrail,.toast"))close();return}
 const b=e.target.closest("button");if(!b)return;
 if(b.dataset.lt==="close")return close();if(b.dataset.lt==="undo")return undo();
 if(b.dataset.tool){TOOL=+b.dataset.tool;save();return render()}
 if(b.dataset.k)return press(b.dataset.k);
 if(b.dataset.eqv){EQV=b.dataset.eqv;return render()}
 if(b.dataset.sv){VIEW=b.dataset.sv;save();return render()}
 if(b.dataset.tp){TOPIC=+b.dataset.tp;save();return render()}
 if(b.dataset.st){OPENST=OPENST===b.dataset.st?null:b.dataset.st;return render()}
 if(b.dataset.rate){const key=b.dataset.key,s=HK.S.find(x=>x.id===key),ids=s?s.pts:[key],n=+b.dataset.rate;setR(ids,n);if(s&&n===3)OPENST=s.id;render()}},true);
document.addEventListener("keydown",e=>{const d=$("#ltDrawer");if(!d||!d.classList.contains("open"))return;
 if(e.key==="Escape"){close();return}
 if(e.key==="Tab"){const f=[...d.querySelectorAll("button:not([disabled]),input,[tabindex]:not([tabindex='-1'])")];if(!f.length)return;const i=f.indexOf(document.activeElement);
  if(i<0||(!e.shiftKey&&i===f.length-1)||(e.shiftKey&&i===0)){e.preventDefault();f[i<0||!e.shiftKey?0:f.length-1].focus()}return}
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="z"&&TOOL===2){e.preventDefault();undo();return}
 if(TOOL!==0||e.ctrlKey||e.metaKey||e.altKey||/INPUT|TEXTAREA/.test(e.target.tagName))return;const k=/^[0-9]$/.test(e.key)?e.key:CKB[e.key];if(!k)return;e.preventDefault();press(k)});
return {open,close,starR,LV5,band,route:ROUTE,setRoute,refresh:render};
})();
