/* Lightkeeper tools: Calculator, Equations, Specification (window.LKT).
   One drawer, the same everywhere: Home's bookshelf, the top bar, and the tool rail inside every task.
   Made-up student data only. Styles: tools.css. On a page without Home, call LKT.rail(topic) to add the tool rail (topic 1-8 opens the Specification there). */
window.LKT=(function(){
/* Works on any page (full check D2): with Home's script (home.js, HK) it uses that; without it, this small stand-in gives the same
   icons, topic names, stars and story setting. A page needs ../data.js, ../stars.js (and ../student.js for the demo students) before this file. */
const HK=window.HK||(()=>{const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
 const IC={paper:'<path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 13h8M9 17h6"/>',go:'<path d="M9 5l7 7-7 7"/>',swap:'<path d="M7 7h13l-4-4M17 17H4l4 4"/>',
  book:'<path d="M4 4h7a3 3 0 013 3v14a2 2 0 00-2-2H4zM20 4h-5a1 1 0 00-1 1"/>',calc:'<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8M8 11h2M14 11h2M8 15h2M14 15h2M8 19h2M14 19h2"/>'};
 const ic=(n,sz=22)=>`<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]||""}</svg>`;
 const NAMES=["Forces","Electricity","Waves","Energy","Matter","Magnetism","Radioactivity","Astrophysics"];
 let story=true;try{story=localStorage.getItem("lk-game")!=="off"}catch(e){}
 return {esc,ic,story,TOPICS:NAMES.map((n,i)=>({i:i+1,short:n,n,hue:`var(--arm${i+1})`})),S:(window.LK_STARS||[]).map(s=>({id:s.id,n:s.n,t:s.t,pts:s.pts}))}})();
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
let EQV="eq",TOOL=0,VIEW="grouped",TOPIC=1,OPENST=null,UNDO=[];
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

/* ---- calculator: laid out like a natural-display scientific calculator (John, 22 Dec: "calc should resemble this in design").
   Only keys a 4PH1/4SD0 student needs; every key shown works. Input is a list of tokens with a cursor, drawn as on paper
   (fractions stacked, roots with a bar, powers raised). Degrees, as in the exam. Result shows as a fraction when it is exact;
   S⇔D swaps fraction and decimal, ENG steps the power of ten in threes. ---- */
const C={t:[],p:0,res:null,sd:false,eng:null,shift:false,err:"",hist:[],hi:-1,ans:0,done:false};
/* tokens: digits ".", ops "+","−","×","÷", "neg", "(" ")", "fr(","fr|","fr)", "rt(","rt)", "pw(","pw)", "sq","inv", "E" (×10), fn( (sin( cos( tan( asin( acos( atan( log( ln( ), "pi", "Ans" */
const OPENER={"fr(":"fr)","rt(":"rt)","pw(":"pw)"},CLOSER={"fr)":1,"rt)":1,"pw)":1},
 FN={"sin(":"sin","cos(":"cos","tan(":"tan","asin(":"sin⁻¹","acos(":"cos⁻¹","atan(":"tan⁻¹","log(":"log","ln(":"ln"};
const KEYS={/* [main label, token(s) to insert or action, shift label, shift tokens/action] */
 frac:["▭⁄▭",["fr(","fr|","fr)"],"",null],root:["√▭",["rt(","rt)"],"",null],sq:["x²",["sq"],"",null],pow:["x▭",["pw(","pw)"],"",null],
 log:["log",["log("],"10▭",["1","0","pw(","pw)"]],ln:["ln",["ln("],"e▭",["e","pw(","pw)"]],
 neg:["(−)",["neg"],"",null],inv:["x⁻¹",["inv"],"",null],eng:["ENG","eng","",null],
 sin:["sin",["sin("],"sin⁻¹",["asin("]],cos:["cos",["cos("],"cos⁻¹",["acos("]],tan:["tan",["tan("],"tan⁻¹",["atan("]],
 lp:["(",["("],"",null],rp:[")",[")"],"",null],sd:["S⇔D","sd","",null],
 d7:["7",["7"]],d8:["8",["8"]],d9:["9",["9"]],del:["DEL","del"],ac:["AC","ac"],
 d4:["4",["4"]],d5:["5",["5"]],d6:["6",["6"]],mul:["×",["×"]],div:["÷",["÷"]],
 d1:["1",["1"]],d2:["2",["2"]],d3:["3",["3"]],add:["+",["+"]],sub:["−",["−"]],
 d0:["0",["0"]],dot:["•",["."]],exp:["×10ˣ",["E"],"π",["pi"]],ans:["Ans",["Ans"]],eq:["=","eq"]};
const ROWS_S=[["frac","root","sq","pow","log","ln"],["neg","inv","eng","sin","cos","tan"],["lp","rp","sd"]],
 ROWS_B=[["d7","d8","d9","del","ac"],["d4","d5","d6","mul","div"],["d1","d2","d3","add","sub"],["d0","dot","exp","ans","eq"]];
/* drawing the tokens as written on paper; the cursor is a thin bar; an empty slot shows a dashed box */
const SL=x=>x.replace('<i class="cur"></i>','')?x:x+'<i class="fxslot"></i>';
function cDraw(t,p,withCur){let i=0;const cur=()=>withCur&&i===p?'<i class="cur"></i>':"";
 function seq(stop){let h="";while(i<t.length&&!stop.includes(t[i])){h+=cur();const k=t[i++];
   if(k==="fr("){const a=seq(["fr|"]);i++;const b=seq(["fr)"]);h+=`<span class="cf"><span>${SL(a)}</span><span>${SL(b)}</span></span>`;i++}
   else if(k==="rt("){const a=seq(["rt)"]);i++;h+=`<span class="cr">√<span>${SL(a)}</span></span>`}
   else if(k==="pw("){const a=seq(["pw)"]);i++;h+=`<sup>${SL(a)}</sup>`}
   else if(k==="sq")h+="<sup>2</sup>";else if(k==="inv")h+="<sup>−1</sup>";else if(k==="neg")h+="−";else if(k==="E"){let e="";while(i<t.length&&(ISNUM(t[i])||(!e&&(t[i]==="neg"||t[i]==="−")))){e+=cur()+(ISNUM(t[i])?t[i]:"−");i++}h+="×10<sup>"+(e||'<i class="fxslot"></i>')+"</sup>"}
   else if(k==="pi")h+="π";else if(k==="e")h+="<i>e</i>";else if(FN[k])h+=FN[k]+"(";else if(k==="Ans")h+="Ans";else if(k===".")h+=".";else h+=esc(k)}
  return h+cur()}
 /* a cursor just inside a closing slot is drawn by the inner seq; keep the outer loop in step */
 const out=seq([]);return out}
const ISNUM=k=>/^[0-9.]$/.test(k),ENDS=k=>ISNUM(k)||[")","fr)","rt)","pw)","sq","inv","pi","e","Ans"].includes(k),STARTS=k=>ISNUM(k)||["(","fr(","rt(","pi","e","Ans"].includes(k)||!!FN[k];
/* start of the last operand in s, so powers apply to it left to right, as on a real calculator (2²² = 16) */
function opStart(s){let j=s.length;if(s[j-1]===")"){let d=0;for(j--;j>=0;j--){if(s[j]===")")d++;else if(s[j]==="("&&!--d)break}}while(j>0&&/[\w.]/.test(s[j-1]))j--;return j}
const UNARY=k=>k===undefined||["+","−","×","÷","neg","(","fr(","fr|","rt(","pw(","E"].includes(k)||!!FN[k];
function cJS(t){let s="",open=0,eSt=null;const pst=[];const wrap=(st,tail)=>{s=s.slice(0,st)+"("+s.slice(st)+tail+")"};for(let i=0;i<t.length;i++){const k=t[i],pr=t[i-1];
  /* ×10ˣ binds its number and exponent into one value, so 3×10⁸ squared is 9×10¹⁶ */
  if(eSt!=null&&!(ISNUM(k)||((k==="neg"||k==="−")&&pr==="E"))){wrap(eSt,"");eSt=null}
  if(i&&ENDS(pr)&&STARTS(k)&&!(ISNUM(pr)&&ISNUM(k)))s+="*";
  if(ISNUM(k))s+=k;else if(k==="+")s+="+";else if((k==="−"||k==="neg")&&pr==="E")s+="-";else if(k==="−"&&!UNARY(pr))s+="-";else if(k==="−"||k==="neg")s+="(-1)*";else if(k==="×")s+="*";else if(k==="÷")s+="/";
  else if(k==="(")s+="(",open++;else if(k===")")s+=")",open--;else if(k==="fr(")s+="((";else if(k==="fr|")s+=")/(";else if(k==="fr)")s+="))";
  else if(k==="rt(")s+="Math.sqrt(";else if(k==="rt)")s+=")";else if(k==="pw("){pst.push(opStart(s));s+="**("}else if(k==="pw)")wrap(pst.pop(),")");else if(k==="sq")wrap(opStart(s),"**2");else if(k==="inv")wrap(opStart(s),"**(-1)");
  else if(k==="E"){if(i&&ENDS(pr))eSt=opStart(s);else{eSt=s.length;s+="1"}s+="*10**"}else if(k==="pi")s+="Math.PI";else if(k==="e")s+="Math.E";else if(k==="Ans")s+="("+C.ans+")";
  else if(FN[k])s+="F."+k.slice(0,-1)+"(",open++;else throw "Syntax"}
 if(eSt!=null)wrap(eSt,"");while(open-->0)s+=")";return s}
const RAD=Math.PI/180,Z=v=>Math.abs(v)<1e-12?0:v,F={sin:d=>Z(Math.sin(d*RAD)),cos:d=>Z(Math.cos(d*RAD)),tan:d=>{if(Math.abs(((d%180)+180)%180-90)<1e-12)throw "Math";return Z(Math.tan(d*RAD))},
 asin:x=>Math.asin(x)/RAD,acos:x=>Math.acos(x)/RAD,atan:x=>Math.atan(x)/RAD,log:x=>Math.log10(x),ln:x=>Math.log(x)};
function cEval(t){if(!t.length)throw "Syntax";let js;try{js=cJS(t)}catch(e){throw "Syntax"}
 if(/\*\*\*|^\*|\*$|[+\-*/]$|\(\)/.test(js))throw "Syntax";let v;try{v=Function("F","Math","return ("+js+")")(F,Math)}catch(e){throw e==="Math"?"Math":"Syntax"}
 if(typeof v!=="number"||!isFinite(v))throw "Math";return v}
/* exact fraction for answers made only of numbers and + − × ÷ powers (no roots, trig, logs or π) */
function frac(v){if(Number.isInteger(v))return null;let h1=1,h0=0,k1=0,k0=1,b=v;for(let n=0;n<40;n++){const a=Math.floor(b),h=a*h1+h0,k=a*k1+k0;h0=h1;h1=h;k0=k1;k1=k;
  if(Math.abs(v-h/k)<1e-12*Math.max(1,Math.abs(v)))return k>1&&k<=99999?[h,k]:null;b=1/(b-a);if(!isFinite(b))break}return null}
const sig=v=>{if(v===0)return "0";const a=Math.abs(v);if(a>=1e10||a<1e-2||/e/.test(String(+v.toPrecision(10)))){const n=Math.floor(Math.log10(a));let m=+(v/10**n).toPrecision(10);return [m,n]}return String(+v.toPrecision(10))};
function cResult(){if(C.err)return `<span class="cerr">${C.err} ERROR</span>`;if(C.res==null)return "";const v=C.res;
 if(C.eng!=null){let n=Math.floor(Math.log10(Math.abs(v))/3)*3+C.eng*3;if(v===0)n=0;return `${esc(String(+(v/10**n).toPrecision(10)))}×10<sup>${n<0?"−"+(-n):n}</sup>`}
 const f=!C.sd&&C.exact?frac(v):null;if(f){const neg=f[0]<0;return `${neg?"−":""}<span class="cf"><span>${Math.abs(f[0])}</span><span>${f[1]}</span></span>`}
 const s=sig(v);return Array.isArray(s)?`${String(s[0]).replace("-","−")}×10<sup>${s[1]<0?"−"+(-s[1]):s[1]}</sup>`:esc(s.replace("-","−"))}
function cKey(id){if(id==="shift"){C.shift=!C.shift;return cShow()}const K=KEYS[id];if(!K)return;const act=C.shift&&K[3]?K[3]:K[1];C.shift=false;
 if(act==="ac"){C.t=[];C.p=0;C.res=null;C.err="";C.eng=null;C.done=false;return cShow()}
 if(act==="del"){if(C.done){C.done=false;C.res=null;C.err="";return cShow()}if(C.p>0){const k=C.t[C.p-1];
   if(CLOSER[k]||k==="fr|"){C.p--;return cShow()}/* step back over a slot edge, as on the real thing */
   if(OPENER[k]){let d=0,j=C.p;for(;j<C.t.length;j++){if(C.t[j]===k)d++;if(C.t[j]===OPENER[k]){if(!d)break;d--}}const inner=C.t.slice(C.p,j).filter(x=>x!=="fr|");C.t.splice(C.p-1,j-C.p+2,...inner);C.p--;return cShow()}
   C.t.splice(C.p-1,1);C.p--}return cShow()}
 if(act==="eq"){if(!C.t.length)return;try{C.res=cEval(C.t);C.err="";C.exact=!C.t.some(k=>k==="rt("||k==="pi"||k==="e"||!!FN[k]||k==="E");C.ans=C.res;C.hist.push(C.t.slice());C.hi=C.hist.length}catch(e){C.err=e==="Math"?"Math":"Syntax";C.res=null}
  C.sd=false;C.eng=null;C.done=true;return cShow()}
 if(act==="sd"){if(C.res!=null)C.sd=!C.sd,C.eng=null;return cShow()}
 if(act==="eng"){if(C.res!=null&&C.res!==0)C.eng=C.eng==null?0:C.eng<=-2?0:C.eng-1;return cShow()}
 if(C.done){C.done=false;C.err="";/* after =, an operator carries on from Ans; anything else starts afresh */
  if(["+","−","×","÷"].includes(act[0])||["sq","inv","pw("].includes(act[0])){C.t=["Ans"];C.p=1}else{C.t=[];C.p=0}C.res=null}
 const at=C.p,oi=act.findIndex(k=>OPENER[k]);C.t.splice(at,0,...act);C.p=at+(oi>=0?oi+1:act.length);
 cShow()}
function cKeep(){const s=$("#ltScr"),cin=s&&s.querySelector(".cin"),c=cin&&cin.querySelector(".cur");if(!c)return;const a=cin.getBoundingClientRect(),b=c.getBoundingClientRect();
 if(b.right>a.right-4)cin.scrollLeft+=b.right-a.right+16;else if(b.left<a.left+4)cin.scrollLeft-=a.left-b.left+16}
function cMove(d){if(C.done&&d){C.done=false;C.res=null;C.err=""}C.p=Math.max(0,Math.min(C.t.length,C.p+d));cShow()}
function cHist(d){if(!C.hist.length)return;C.hi=Math.max(0,Math.min(C.hist.length-1,(C.hi<0?C.hist.length:C.hi)+d));C.t=C.hist[C.hi].slice();C.p=C.t.length;C.done=false;C.res=null;C.err="";cShow()}
function cShow(){const s=$("#ltScr");if(!s)return;s.querySelector(".cin").innerHTML="<span>"+(cDraw(C.t,C.p,!C.done)||'<i class="cur"></i>')+"</span>";s.querySelector(".cout").innerHTML=C.done?"<span>"+cResult()+"</span>":"";
 s.querySelector(".cS").classList.toggle("on",C.shift);const sh=$("#ltDrawer .fx-shift");if(sh)sh.setAttribute("aria-pressed",C.shift);cKeep()}
const kLab=id=>{const K=KEYS[id];return K[0].replace("▭⁄▭",'<span class="cf sm"><span><i class="bx"></i></span><span><i class="bx"></i></span></span>').replace("√▭",'√<i class="bx"></i>').replace("x▭",'x<sup><i class="bx"></i></sup>').replace("×10ˣ","×10<sup>x</sup>")};
const sLab=id=>{const K=KEYS[id];return K[2]?K[2].replace("10▭",'10<sup><i class="bx"></i></sup>').replace("e▭",'e<sup><i class="bx"></i></sup>'):""};
const KNAME={frac:"Fraction",root:"Square root",sq:"Squared",pow:"Power",log:"Log (base 10)",ln:"Natural log",neg:"Negative",inv:"Reciprocal",eng:"Engineering notation",
 sin:"sin",cos:"cos",tan:"tan",lp:"Open bracket",rp:"Close bracket",sd:"Fraction or decimal",del:"Delete",ac:"Clear all",mul:"Times",div:"Divide",add:"Plus",sub:"Minus",dot:"Decimal point",exp:"Times ten to the power",ans:"Last answer",eq:"Equals"};
function calcHTML(){const key=(id,cls)=>`<div class="fx-k ${cls}">${sLab(id)?`<span class="fx-s">${sLab(id)}</span>`:'<span class="fx-s"></span>'}<button data-fx="${id}" aria-label="${KNAME[id]||KEYS[id][0]}"${KNAME[id]?` title="${KNAME[id]}${KEYS[id][2]?" · Shift: "+KEYS[id][2].replace("▭","x"):""}"`:""}><span>${kLab(id)}</span></button></div>`;
 return `<div class="fx" aria-label="Calculator"><div class="fx-scr" id="ltScr" role="status" aria-live="polite"><div class="fx-ind"><span class="cS">S</span><span>D</span><span>Math</span></div><div class="cin"></div><div class="cout"></div></div>
 <div class="fx-top"><button class="fx-shift" data-fx="shift" aria-pressed="false" title="Shift: the yellow labels">SHIFT</button>
  <div class="fx-pad" role="group" aria-label="Cursor"><button data-fxm="up" title="Previous calculation" aria-label="Previous calculation">▲</button><button data-fxm="left" title="Move left" aria-label="Move left">◀</button><button data-fxm="right" title="Move right" aria-label="Move right">▶</button><button data-fxm="down" title="Next calculation" aria-label="Next calculation">▼</button></div><span></span></div>
 <div class="fx-small">${ROWS_S.map(r=>r.map(id=>key(id,"s")).join("")).join("")}</div>
 <div class="fx-big">${ROWS_B.map(r=>r.map(id=>key(id,id==="del"||id==="ac"?"g":/^d\d$|dot/.test(id)?"n":"o")).join("")).join("")}</div></div>`}
const CKB={"/":"div","*":"mul","x":"mul","-":"sub","+":"add","(":"lp",")":"rp",".":"dot",",":"dot","Enter":"eq","=":"eq","Backspace":"del","Delete":"ac","a":"ans","e":"exp","^":"pow","r":"root","s":"sin","c":"cos","t":"tan","l":"log"};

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
 ${TOOL===0?calcHTML()
 :TOOL===1?`<div class="ltseg"><button data-eqv="eq" aria-pressed="${EQV==="eq"}">Exam equation list</button><button data-eqv="units" aria-pressed="${EQV==="units"}">Units and prefixes</button></div>${EQV==="units"?`<div class="ltlist"><p class="cap" style="margin:0 0 8px">Not part of the exam booklet.</p>${UNITS.map(([g,L])=>`<h3 class="eqh">${g}</h3><table class="units">${L.filter(r=>!r[3]||ROUTE()==="4PH1").map(([q,n,sy,po])=>`<tr${po?' class="po"':""}><td>${q}${po?' <span class="cap">Physics only</span>':""}</td><td>${n}</td><td class="sym">${sy}</td></tr>`).join("")}</table>`).join("")}<h3 class="eqh">Prefixes</h3><table class="units">${PREF.map(([n,sy,v])=>`<tr><td>${n}</td><td class="sym">${sy}</td><td class="sym">${v}</td></tr>`).join("")}</table></div>`:bookletHTML()}`
 :specHTML()}</div>`}
function render(){const d=$("#ltDrawer");if(d){d.innerHTML=html();if(TOOL===0)cShow()}}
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
 if(b.dataset.fx)return cKey(b.dataset.fx);
 if(b.dataset.fxm){const m=b.dataset.fxm;return m==="left"?cMove(-1):m==="right"?cMove(1):cHist(m==="up"?-1:1)}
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
 if(TOOL!==0||e.ctrlKey||e.metaKey||e.altKey||/INPUT|TEXTAREA/.test(e.target.tagName))return;
 const mv={ArrowLeft:-1,ArrowRight:1}[e.key];if(mv){e.preventDefault();return cMove(mv)}if(e.key==="ArrowUp"||e.key==="ArrowDown"){e.preventDefault();return cHist(e.key==="ArrowUp"?-1:1)}
 if(e.key==="Enter"&&e.target.closest("button")&&!e.target.closest("[data-tool]"))return;
 if(e.key==="p"){e.preventDefault();C.shift=true;cKey("exp");return}
 const k=/^[0-9]$/.test(e.key)?"d"+e.key:CKB[e.key];if(!k)return;e.preventDefault();cKey(k);const b=document.querySelector(`#ltDrawer [data-fx="${k}"]`);if(b){b.classList.add("press");setTimeout(()=>b.classList.remove("press"),120)}});
/* the tool rail for task pages: always on screen, opens the same drawer */
/* rail(topic): the Specification opens on that topic (1-8) */
function rail(topic){if(topic>=1&&topic<=8)TOPIC=topic;if($(".toolrail"))return;const n=document.createElement("nav");n.className="toolrail";n.setAttribute("aria-label","Tools");
 n.innerHTML=[["calc","Calculator"],["paper","Equations"],["book","Specification"]].map(([i,l],k)=>`<button data-lt-open="${k}" title="${l}">${ic(i,24)}<span>${l}</span></button>`).join("");
 document.body.appendChild(n);document.body.classList.add("has-toolrail")}
return {open,close,rail,starR,LV5,band,route:ROUTE,setRoute,refresh:render};
})();
