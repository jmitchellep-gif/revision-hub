/* Lightkeeper tools: Calculator, Equations, Specification (window.LKT).
   One drawer, the same everywhere: Home's bookshelf, the top bar, and the tool rail inside every task.
   Needs home.js (HK) for icons, toast and story words. Made-up student data only. */
window.LKT=(function(){
const {esc,ic}=HK,P=window.LK.points,pt=id=>P.find(x=>x.id===id),$=s=>document.querySelector(s);
const EQS=[["Forces and motion",[["average speed = distance moved ÷ time taken","","P1.4"],["acceleration = change in velocity ÷ time taken","a = (v − u) / t","P1.6"],["(final speed)² = (initial speed)² + (2 × acceleration × distance moved)","v² = u² + (2 × a × s)","P1.10"],["force = mass × acceleration","F = m × a","P1.17"],["weight = mass × gravitational field strength","W = m × g","P1.18"],["momentum = mass × velocity","p = m × v","P1.25",1],["force = change in momentum ÷ time taken","F = (mv − mu) / t","P1.28",1],["moment = force × perpendicular distance from the pivot","","P1.30",1]]],
 ["Electricity",[["power = current × voltage","P = I × V","P2.4"],["energy transferred = current × voltage × time","E = I × V × t","P2.5"],["voltage = current × resistance","V = I × R","P2.13"],["charge = current × time","Q = I × t","P2.15"],["energy transferred = charge × voltage","E = Q × V","P2.21"]]],
 ["Waves",[["wave speed = frequency × wavelength","v = f × λ","P3.5"],["frequency = 1 ÷ time period","f = 1 / T","P3.6"],["","n = sin i / sin r","P3.18"],["","sin c = 1 / n","P3.22"]]],
 ["Energy resources and energy transfers",[["efficiency = (useful energy output ÷ total energy output) × 100%","","P4.4"],["work done = force × distance moved","W = F × d","P4.11"],["gravitational potential energy = mass × gravitational field strength × height","GPE = m × g × h","P4.13"],["kinetic energy = ½ × mass × speed²","KE = ½ × m × v²","P4.14"],["power = work done ÷ time taken","P = W / t","P4.17"]]],
 ["Solids, liquids and gases",[["density = mass ÷ volume","ρ = m / V","P5.3"],["pressure = force ÷ area","p = F / A","P5.5"],["pressure difference = height × density × gravitational field strength","p = h × ρ × g","P5.7"],["change in thermal energy = mass × specific heat capacity × change in temperature","ΔQ = m × c × ΔT","P5.13",1],["","p₁ / T₁ = p₂ / T₂","P5.21"],["","p₁V₁ = p₂V₂","P5.22"]]],
 ["Magnetism and electromagnetism",[["input (primary) voltage ÷ output (secondary) voltage = primary turns ÷ secondary turns","","P6.19",1],["input power = output power (100% efficiency)","VₚIₚ = VₛIₛ","P6.20",1]]],
 ["Astrophysics",[["orbital speed = (2 × π × orbital radius) ÷ time period","v = (2 × π × r) / T","P8.6"],["change in wavelength ÷ reference wavelength = velocity of a galaxy ÷ speed of light","Δλ / λ₀ = v / c","P8.16",1]]]];
const UNITS=[["Forces and motion",[["mass","kilogram","kg"],["distance","metre","m"],["time","second","s"],["speed, velocity","metre/second","m/s"],["acceleration","metre/second²","m/s²"],["force, weight","newton","N"],["gravitational field strength","newton/kilogram","N/kg"],["moment","newton metre","N m",1],["momentum","kilogram metre/second","kg m/s",1]]],
 ["Electricity",[["current","ampere","A"],["charge","coulomb","C"],["energy","joule","J"],["resistance","ohm","Ω"],["voltage","volt","V"],["power","watt","W"]]],
 ["Waves",[["frequency","hertz","Hz"],["angle","degree","°"]]],
 ["Solids, liquids and gases",[["temperature","degree Celsius","°C"],["temperature (absolute)","kelvin","K"],["density","kilogram/metre³","kg/m³"],["area","metre²","m²"],["volume","metre³","m³"],["pressure","pascal","Pa"],["specific heat capacity","joule/kilogram degree Celsius","J/kg °C",1]]],
 ["Radioactivity",[["activity","becquerel","Bq"],["distance","centimetre","cm"],["time","hour, minute","h, min"]]]];
const PREF=[["giga","G","× 10⁹"],["mega","M","× 10⁶"],["kilo","k","× 10³"],["centi","c","× 10⁻²"],["milli","m","× 10⁻³"],["micro","μ","× 10⁻⁶"],["nano","n","× 10⁻⁹"]];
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
 const head=`<div class="ltseg">${seg("grouped",HK.story?"Grouped into stars":"Grouped")}${seg("simple","Simplified")}${seg("edexcel","Edexcel wording")}</div>
  <div class="lttopics">${T.map(t=>`<button data-tp="${t.i}" aria-pressed="${TOPIC===t.i}"><i style="background:${HK.story?t.hue:"var(--info)"}"></i>${esc(t.short)}</button>`).join("")}</div>
  <div class="ltundo"><span class="cap">${VIEW==="grouped"?"Rate each "+HK.W("star")+" 1 to 5. A 3, or Show me the points, lets you rate its points one by one.":"Rate each point 1 to 5. Each "+HK.W("star")+" takes its lowest point."}</span><button class="btn quiet" data-lt="undo" ${UNDO.length?"":"disabled"} title="Undo (Ctrl+Z)">${ic("swap",16)}Undo</button></div>`;
 let body;
 if(VIEW==="grouped")body=stars.map(s=>{const r=starR(s),open=OPENST===s.id||r===3;return `<div class="ltstar${open?" open":""}"><div class="lth"><button class="ltname" data-st="${s.id}" aria-expanded="${open}">${ic("go",14)}<b>${esc(s.n)}</b><span class="cap"><span class="lvt b-${band(r)||"n"}">${esc(lvTxt(r))}</span> · ${s.pts.join(", ")}</span></button>${picker(s.id,r)}</div>
  ${!open&&s.pts.length>1?`<button class="ltmore" data-st="${s.id}">Not sure? Show me the points</button>`:""}
  ${open?`<ul class="ltpts">${s.pts.map(id=>{const p=pt(id);return `<li><span class="pid">${id}</span><span class="grow">${esc(p.k)}<span class="cap lvt b-${band(rp(p))||"n"}" style="display:block">${esc(lvTxt(rp(p)))}</span></span>${picker(id,rp(p))}</li>`}).join("")}</ul>`:""}</div>`}).join("");
 else{const subs=[...new Set(P.filter(p=>p.t===TOPIC&&!/\.1$/.test(p.id)).map(p=>p.s))];
  body=subs.map(sb=>`<h3 class="eqh">${esc(sb)}</h3><ul class="ltpts flat">${P.filter(p=>p.t===TOPIC&&p.s===sb&&!/\.1$/.test(p.id)).map(p=>`<li><span class="pid">${p.id}${p.pr?' <span class="cap">practical</span>':""}</span><span class="grow">${VIEW==="edexcel"?esc(p.o):`<b>${esc(p.k)}</b><span class="cap" style="display:block">${esc(p.m||"")}</span>`}</span><span class="rp2">${picker(p.id,rp(p))}<span class="cap lvt b-${band(rp(p))||"n"}">${esc(lvTxt(rp(p)))}</span></span></li>`).join("")}</ul>`).join("")}
 return head+`<div class="ltlist">${body}</div>`}
function html(){const tabs=[["calc","Calculator"],["paper","Equations"],["book","Specification"]];
 return `<div class="mhead" style="display:flex;align-items:center;gap:12px;padding:12px 18px;border-bottom:1px solid var(--edge)"><h2 style="flex:1;margin:0">Tools</h2><button class="icon quiet" data-lt="close" aria-label="Close (Esc)" title="Close (Esc)">${ic("close")}</button></div>
 <div class="ltbody"><div class="ltseg main" role="tablist">${tabs.map(([i,n],k)=>`<button role="tab" data-tool="${k}" aria-selected="${TOOL===k}">${ic(i,18)}${n}</button>`).join("")}</div>
 ${TOOL===0?`<div class="calc"><div class="scr" id="ltScr" role="status">${esc(CALC)||"0"}</div>${CKEYS.map(([k,c])=>`<button data-k="${k}" class="${c}">${k}</button>`).join("")}<div class="cap" id="ltAns" style="grid-column:1/-1;text-align:right">${CANS!==""?"Ans = "+esc(CANS):""}</div></div><p class="cap" style="margin-top:10px">Only what 4PH1 needs: standard form, powers, roots and sine (degrees). Keys work too.</p>`
 :TOOL===1?`<div class="ltseg"><button data-eqv="eq" aria-pressed="${EQV==="eq"}">Equations</button><button data-eqv="units" aria-pressed="${EQV==="units"}">Units and prefixes</button></div>${EQV==="units"?`<div class="ltlist">${UNITS.map(([g,L])=>`<h3 class="eqh">${g}</h3><table class="units">${L.map(([q,n,sy,po])=>`<tr${po?' class="po"':""}><td>${q}${po?' <span class="cap">Physics only</span>':""}</td><td>${n}</td><td class="sym">${sy}</td></tr>`).join("")}</table>`).join("")}<h3 class="eqh">Prefixes</h3><table class="units">${PREF.map(([n,sy,v])=>`<tr><td>${n}</td><td class="sym">${sy}</td><td class="sym">${v}</td></tr>`).join("")}</table></div>`:`<div class="ltlist">${EQS.map(([g,L])=>`<h3 class="eqh">${g}</h3><ul class="eqs">${L.map(([w,y,id,po])=>`<li${po?' class="po"':""}>${w?`<span class="eqn">${esc(w)}</span>`:""}${y?`<span class="sym eqn">${esc(y)}</span>`:""}${po?`<span class="cap">Physics only</span>`:""}</li>`).join("")}</ul>`).join("")}<p class="cap" style="margin-top:12px">As on Pearson's 4PH1 equations list, given in the exam: words and symbols.</p></div>`}`
 :specHTML()}</div>`}
function render(){const d=$("#ltDrawer");if(d)d.innerHTML=html()}
function open(i){if(i!=null)TOOL=i;save();let d=$("#ltDrawer");if(!d){d=document.createElement("aside");d.id="ltDrawer";d.className="drawer lt";d.setAttribute("aria-label","Tools");document.body.appendChild(d)}
 render();requestAnimationFrame(()=>{d.classList.add("open");document.body.classList.add("lt-open")})}
function close(){const d=$("#ltDrawer");if(d)d.classList.remove("open");document.body.classList.remove("lt-open")}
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
 if(b.dataset.rate){const key=b.dataset.key,s=HK.S.find(x=>x.id===key),ids=s?s.pts:[key],n=+b.dataset.rate;setR(ids,n);if(s&&n===3)OPENST=s.id;render();HK.toast(`Rating saved: <b>${esc(s?s.n:key)}</b> · ${esc(lvTxt(n))}`)}},true);
document.addEventListener("keydown",e=>{const d=$("#ltDrawer");if(!d||!d.classList.contains("open"))return;
 if(e.key==="Escape"){close();return}
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="z"&&TOOL===2){e.preventDefault();undo();return}
 if(TOOL!==0||e.ctrlKey||e.metaKey||e.altKey||/INPUT|TEXTAREA/.test(e.target.tagName))return;const k=/^[0-9]$/.test(e.key)?e.key:CKB[e.key];if(!k)return;e.preventDefault();press(k)});
return {open,close,starR,LV5,band};
})();
