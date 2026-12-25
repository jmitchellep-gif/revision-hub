"use strict";
/* Lightkeeper student dashboard mock-up. Made-up data for one student (Alex).
   Evidence is kept per spec point; the 65 stars (groups of points) are the unit students see. */
const TODAY=new Date(2026,11,9);
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const MON=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sept","Oct","Nov","Dec"],DOW=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
const dOf=n=>{const d=new Date(TODAY);d.setDate(d.getDate()+n);return d};
const day=n=>{const d=dOf(n);return `${DOW[d.getDay()]} ${d.getDate()} ${MON[d.getMonth()]}`+(d.getFullYear()!==TODAY.getFullYear()?" "+d.getFullYear():"")};
const dayShort=n=>{const d=dOf(n);return `${d.getDate()} ${MON[d.getMonth()]}`};

/* ---------- topics ---------- */
const R=[
 {n:"Forces and motion",short:"Forces",img:"lmc-core",cap:"Large Magellanic Cloud core"},
 {n:"Electricity",short:"Electricity",img:"orion-nebula",cap:"Orion Nebula"},
 {n:"Waves",short:"Waves",img:"carina-nebula-complex",cap:"Carina Nebula complex"},
 {n:"Energy resources and energy transfers",short:"Energy",img:"milky-way-core",cap:"dust lanes near the Milky Way's core"},
 {n:"Solids, liquids and gases",short:"Matter",img:"plate-lit",cap:"painted nebula plate (mock-up art)"},
 {n:"Magnetism and electromagnetism",short:"Magnetism",img:"fornax-a",cap:"Fornax A"},
 {n:"Radioactivity and particles",short:"Radioactivity",img:"star-forming-region",cap:"a star-forming region near the Milky Way's centre"},
 {n:"Astrophysics",short:"Astrophysics",img:"abell-3128",cap:"Abell 3128 galaxy cluster"}];
R.forEach((r,i)=>{r.hue=`var(--arm${i+1})`;r.fog=(i===4||i===7)});
let OPENALL=false;try{OPENALL=localStorage.getItem("lk-open")==="all"}catch(e){}
const fog=t=>R[t-1].fog&&!OPENALL;

/* ---------- spec points (evidence lives here) ---------- */
const P=LK.points;P.forEach(p=>{p.lv=p.r?({r:2,a:3,g:p.ev!=null&&p.ev>=85?5:4})[p.r]:null});
const pt=id=>P.find(x=>x.id===id);
const LITPCT=CosmosStars.RULES.light,STRONG=CosmosStars.RULES.strong;
const ptTier=p=>p.ev==null?null:p.ev>=STRONG?3:p.ev>=LITPCT?2:1;      // 1 protostar, 2 young, 3 bright
const ptDue=p=>p.ev!=null&&p.ev>=LITPCT&&p.next!=null&&p.next<0;

/* ---------- stars: 65 groups of spec points ---------- */
const S=LK_STARS.map(s=>Object.assign({},s));
const SUBS=[];S.forEach(s=>{if(!SUBS.some(x=>x.t===s.t&&x.n===s.sub))SUBS.push({t:s.t,n:s.sub})});
const st=id=>S.find(x=>x.id===id);
const ptsOf=s=>s.pts.map(pt);
const STAGES=["glimmer","proto","young","bright"];
function stageOf(s){const ts=ptsOf(s).map(ptTier);if(ts.every(x=>x==null))return 0;if(ts.some(x=>x==null||x===1))return 1;return ts.every(x=>x===3)?3:2}
const fading=s=>stageOf(s)>=2&&ptsOf(s).some(ptDue);
const isLit=s=>stageOf(s)>=2;
const isBright=s=>stageOf(s)===3;
const evOfStar=s=>{const e=ptsOf(s).filter(p=>p.ev!=null);return e.length?Math.round(e.reduce((a,p)=>a+p.ev,0)/e.length):null};
const nextOf=s=>{const n=ptsOf(s).filter(p=>p.ev!=null&&p.next!=null).map(p=>p.next);return n.length?Math.min(...n):null};
const starsT=t=>S.filter(s=>s.t===t);
const starsSub=sb=>S.filter(s=>s.t===sb.t&&s.sub===sb.n);

/* story mode on: galaxy, rewards and game words. Off: a plain dashboard with the same evidence */
let GAME=true;try{GAME=localStorage.getItem("lk-game")!=="off"}catch(e){}if(/[?&]story=off/.test(location.search))GAME=false;
const WG={star:"star",stars:"stars",Star:"Star",Stars:"Stars",lit:"lit",light:"light",unlit:"not lit yet",map:"Galaxy map",home:"Home",quest:"review"};
const WP={star:"key idea",stars:"key ideas",Star:"Key idea",Stars:"Key ideas",lit:"getting there",light:"get there",unlit:"not there yet",map:"Key ideas",home:"Home",quest:"review"};
const w=k=>(GAME?WG:WP)[k];
const SN=()=>GAME?["Nebula","Protostar","Igniting star","Main-sequence star"]:(window.CosmosStars?CosmosStars.PLAIN:["Not started","Started","Getting there","Strong"]);
const stageName=s=>SN()[stageOf(s)]+(fading(s)?(GAME?" · fading":" · needs review"):"");

/* shape-coded stage icons: never colour alone */
function stIcon(k,sz=22,fade=false){const c=sz/2,v=["glimmer","proto","young","bright"][k];let g="";
 if(k===0)g=`<circle cx="${c}" cy="${c}" r="${sz*.3}" fill="none" style="stroke:var(--st-glimmer)" stroke-width="1.6" stroke-dasharray="2 2.4"/>`;
 else if(k===1)g=`<circle cx="${c}" cy="${c}" r="${sz*.34}" fill="none" style="stroke:var(--st-proto)" stroke-width="1.6"/><circle cx="${c}" cy="${c}" r="${sz*.14}" style="fill:var(--st-proto)"/>`;
 else{const n=k===2?4:8,R1=sz*(k===2?.44:.47),R2=sz*(k===2?.14:.2);let d="";for(let i=0;i<n*2;i++){const a=-Math.PI/2+i*Math.PI/n,r=i%2?R2:R1;d+=(i?"L":"M")+(c+r*Math.cos(a)).toFixed(2)+" "+(c+r*Math.sin(a)).toFixed(2)}g=(k===3?`<circle cx="${c}" cy="${c}" r="${sz*.32}" style="fill:var(--st-bright)" opacity=".25"/>`:"")+`<path d="${d}Z" style="fill:var(--st-${v})"/>`}
 if(fade)g+=`<circle cx="${c}" cy="${c}" r="${sz*.48}" fill="none" style="stroke:var(--fade)" stroke-width="1.8" stroke-dasharray="3 2.5"/>`;
 return `<svg width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}" aria-hidden="true">${g}</svg>`}
const stBadge=s=>`<span class="stg">${stIcon(stageOf(s),22,fading(s))}<span class="${fading(s)?"due":""}">${fading(s)?"⚠ ":""}${stageName(s)}</span></span>`;

/* one line-icon set */
const IC={home:'<path d="M3 11l9-7 9 7v9h-6v-6H9v6H3z"/>',map:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
 conf:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',hist:'<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',sim:'<path d="M9 3h6M10 3v6l-5 9a2 2 0 002 3h10a2 2 0 002-3l-5-9V3"/>',
 paper:'<path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 13h8M9 17h6"/>',skills:'<path d="M4 20l6-6M14 4l6 6-8 8-6-6z"/><path d="M15 9l-6 6"/>',obs:'<path d="M3 20h18M5 20V11a7 7 0 0114 0v9"/><path d="M12 4v3M9 14h6"/>',
 settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',teacher:'<circle cx="9" cy="7" r="3"/><path d="M3 21v-2a6 6 0 0112 0v2M16 3h6v8h-6"/>',
 tools:'<path d="M3 9h18v11H3zM8 9V5h8v4M3 14h18"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',back:'<path d="M15 5l-7 7 7 7"/>',go:'<path d="M9 5l7 7-7 7"/>',undo:'<path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 010 10h-3"/>',
 lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',check:'<path d="M5 12l5 5 9-10"/>',warn:'<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.5"/>',
 rocket:'<path d="M12 2c3 3 4 7 4 11l-4 4-4-4c0-4 1-8 4-11z"/><path d="M8 13l-3 3v3l3-2M16 13l3 3v3l-3-2"/>',scope:'<path d="M3 10l14-5 2 5-14 5z"/><path d="M10 13l-3 8M12 12l3 9"/>',probe:'<rect x="9" y="9" width="6" height="6"/><path d="M3 12h6M15 12h6M12 3v6M12 15v6"/>',
 quote:'<path d="M7 7H4v6h4v4H6M17 7h-3v6h4v4h-2"/>',bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 00-4 10.5V16h8v-2.5A6 6 0 0012 3z"/>',book:'<path d="M4 4h7a3 3 0 013 3v14a2 2 0 00-2-2H4zM20 4h-5a1 1 0 00-1 1"/>',calc:'<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8M8 11h2M14 11h2M8 15h2M14 15h2M8 19h2M14 19h2"/>',
 export:'<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',gem:'<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20"/>'};
const ic=(n,sz=22)=>`<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;

/* ---------- confidence: John's 5-level scale in red/amber/green bands ---------- */
const LV={1:["Not learnt yet","r"],2:["Seen it but can't do it yet","r"],3:["Can do it with notes or help","a"],4:["Can do it from memory","g"],5:["Exam-ready","g"]};
const evBand=e=>e==null?null:e>=70?"g":e>=40?"a":"r";
function mismatch(s){if(!s.lv)return null;const e=evBand(evOfStar(s));if(!e)return null;const b=LV[s.lv][1];if(b===e)return null;const o={g:2,a:1,r:0};return o[b]>o[e]?"over":"under"}
S.forEach(s=>{const l=ptsOf(s).map(p=>p.lv).filter(Boolean);s.lv=l.length?Math.round(l.reduce((a,b)=>a+b,0)/l.length):null;if(s.t===4)s.lv=null});

/* ---------- saved demo state (this browser only) ---------- */
let DS={rat:{},res:{},mis:{},sim:{},sk:{},rescues:3,seen:{}};
try{DS=Object.assign(DS,JSON.parse(localStorage.getItem("lk-demo2")||"{}"))}catch(e){}
const dsSave=()=>{try{localStorage.setItem("lk-demo2",JSON.stringify(DS))}catch(e){}};
const EVW={exam:3,"past paper":2};
const evOf=h=>{let a=0,b=0;h.forEach(([d,s,sc])=>{const k=(EVW[s]||1)*Math.pow(.5,d/30);a+=k*sc;b+=k});return b?Math.round(a/b):null};
function applyResult(p,src,pct){p.h.unshift([0,src,pct]);p.n++;p.ev=evOf(p.h);if(pct>=CosmosStars.RULES.review&&p.next!=null&&p.next<0){p.next=30;p.gap=30;p.inf=100}if(p.next==null&&p.ev>=LITPCT){p.next=14;p.gap=14}}
function addResult(id,src,pct){const p=pt(id);if(!p)return;applyResult(p,src,pct);(DS.res[id]=DS.res[id]||[]).push([src,pct])}
function starResult(s,src,pct){const was=stageOf(s),wasF=fading(s);s.pts.forEach(id=>addResult(id,src,pct));if(wasF&&!fading(s))DS.rescues=(DS.rescues||0)+1;dsSave();return {was,now:stageOf(s),rescued:wasF&&!fading(s)}}
const stageLine=(s,ch)=>`<b>${esc(s.n)}</b>: ${ch.now>ch.was?`${SN()[ch.was]} → <b>${SN()[ch.now]}</b>`:SN()[ch.now]}${ch.rescued?" · reviewed":""}`;

/* ratings per star: kept once a day, only when they change */
const RSEED={};S.forEach((s,i)=>{if(!s.lv)return;RSEED[s.id]=s.lv>=4&&i%3===0?[[-63,3],[-21,s.lv]]:s.lv<=2&&i%2?[[-48,3],[-12,s.lv]]:[[-56,s.lv]]});
const rHist=s=>(RSEED[s.id]||[]).concat(DS.rat[s.id]||[]);
Object.keys(DS.rat).forEach(id=>{const s=st(id),h=DS.rat[id];if(s&&h.length)s.lv=h[h.length-1][1]});
Object.keys(DS.res).forEach(id=>{const p=pt(id);if(p)DS.res[id].forEach(([src,v])=>applyResult(p,src,v))});
function setRating(id,v){const s=st(id),h=DS.rat[id]=DS.rat[id]||[];if(h.length&&h[h.length-1][0]===0)h.pop();const prev=rHist(s);if(!prev.length||prev[prev.length-1][1]!==v)h.push([0,v]);s.lv=v;dsSave()}

/* teaching timeline (set by the teacher) */
const TEACH0={1:{s:-98,d:-77},3:{s:-77,d:-42},7:{s:-56,d:-35},2:{s:-35,d:-14},6:{s:-28,d:-10},4:{s:-7,d:null},5:{s:null,d:null},8:{s:null,d:null}};
const TEACH=JSON.parse(JSON.stringify(TEACH0));if(DS.teach)Object.keys(DS.teach).forEach(t=>TEACH[t]=DS.teach[t]);
const stageAt=(t,x)=>{const T=TEACH[t];if(T.d!=null&&x>=T.d)return "done";if(T.s!=null&&x>=T.s)return "on";return "pre"};
const STG={pre:["○","Not taught yet","before lessons"],on:["▶","Being taught","during lessons"],done:["✓","Unit complete","after the unit"]};
const teachTag=t=>{const k=stageAt(t,0),T=TEACH[t];return `<span class="chip" style="min-height:34px"><span aria-hidden="true">${STG[k][0]}</span>${STG[k][1]}${k==="on"?" · from "+dayShort(T.s):k==="done"?" · "+dayShort(T.d):""}</span>`};

/* ---------- core skills, sims, papers ---------- */
const SK=[{k:"eq",n:"Using equations",d:"Choose, rearrange and substitute",v:82},{k:"units",n:"Units and prefixes",d:"Units, prefixes and conversions",v:74},{k:"form",n:"Standard form",d:"Standard form and significant figures",v:66},{k:"prac",n:"Practical skills",d:"Variables, accuracy and uncertainty",v:58},{k:"graph",n:"Graphs",d:"Plotting, gradient, area under a graph",v:41}];
Object.keys(DS.sk).forEach(k=>{const s=SK.find(x=>x.k===k);if(s)s.v=DS.sk[k]});
const skStage=v=>v>=75?3:v>=50?2:v>0?1:0;
const SIMX={"Radioactivity Lab":{th:[9,7,6],ins:"cloud"},"Circuit Builder":{th:[8,6,8]},"Motion Graphs Lab":{th:[10,10,9]},"Ripple Tank":{th:[10,10],ins:"spec"},"Refraction Bench":{th:[7,5]},"Energy Flow Lab":{th:[7,6]},"Field Line Explorer":{th:[8,8]},"Density Lab":{th:[null,null]},"Life of a Star":{th:[null,null],ins:"scope"}};
const SIMS=LK.sims.map(s=>{const x=SIMX[s.n]||{th:[s.best]};const stars=[...new Set(s.ids.map(id=>S.find(q=>q.pts.includes(id))).filter(Boolean))];
 const th=stars.map((q,i)=>({s:q,best:x.th[i]!=null?x.th[i]:x.th[i]===null?null:null}));return Object.assign({},s,{th,ins:x.ins})});
Object.keys(DS.sim).forEach(n=>{const s=SIMS.find(x=>x.n===n);if(s)DS.sim[n].forEach((b,i)=>{if(s.th[i])s.th[i].best=b})});
const simStage=b=>b==null?0:b>=10?3:b>=8?2:b>=6?1:0;
const simStory=s=>s.th.every(x=>simStage(x.best)>=1);
const simMaster=s=>s.th.every(x=>simStage(x.best)===3);
const INS={calc:{n:"Calculator",d:"Standard form, powers and roots, unit prefixes: only what 4PH1 needs.",ic:"calc",how:"Found on your first calculation question."},
 scope:{n:"Telescope",d:"Look closely at your discoveries, and see distant galaxies that are invisible without it.",ic:"scope",how:"Bring every thread of Life of a Star to Main-sequence star."},
 spec:{n:"Spectrometer",d:"Split the light of a discovery or a distant galaxy into a spectrum: colour shows temperature, red shift shows motion.",ic:"gem",how:"Bring every thread of Ripple Tank to Main-sequence star."},
 cloud:{n:"Cloud chamber",d:"Watch real-looking tracks of background radiation: thick short alpha tracks, thin wiggly beta tracks.",ic:"sim",how:"Bring every thread of Radioactivity Lab to Main-sequence star."}};
const insGot=k=>k==="calc"||SIMS.some(s=>s.ins===k&&simMaster(s));
const MIS=LK.missions.map(m=>({t:m.t,n:m.n,parts:m.parts,ids:m.ids,best:m.got==null?null:m.got+"/"+m.of,st:m.got==null?"new":m.got/m.of<.5?"retry":"done"}));

/* ---------- rewards (plan of 14 Dec): completion, achievements, surprises ---------- */
const DISC=[["Comet","comet","A dirty snowball on a long, stretched orbit: fastest near the Sun, slowest far away."],["Cratered moon","cratered-moon","Every crater is a collision: momentum and energy delivered in a flash."],
 ["Storm planet","storm-planet","Lightning bolts bigger than continents: charge flowing in a giant circuit."],["White dwarf","white-dwarf","A dead star's glowing core, still shining like a lamp left on. (Draft: or Earth at night, lit by mains electricity.)"],
 ["Ringed planet","ringed-planet","Waves ripple through the rings as moons tug on them."],["Quasar","quasar","Shines across the whole electromagnetic spectrum, from radio to gamma rays."],["Blue supergiant","blue-supergiant","So hot it glows blue: a star's colour tells you its temperature."],
 ["Red giant","red-giant","A star near the end of its life, swollen and cooler, still pouring energy out."],["Star cluster","star-cluster","Thousands of stars born together, each a power station."],
 ["Icy moon with geysers","icy-moon-geysers","Pressure under the ice blasts water into space."],["Protostar disc","protostar-disc","A collapsing gas cloud heats up as its particles speed up."],
 ["Earth's aurora","earth-aurora","Charged particles caught in Earth's magnetic field light up the sky."],["Magnetar","magnetar","The strongest magnet in the universe."],["Pulsar","pulsar","A spinning magnetised star: its turning field induces huge voltages."],
 ["Supernova remnant","supernova-remnant","The wreck of an exploded star, still full of radioactive atoms."],["Sun-like star","sun-like-star","Fusion in its core turns mass into the light we see."],
 ["Binary star","binary-star","Two stars held in orbit by gravity."],["Black hole","black-hole","Where a giant star's life can end."]];
SUBS.forEach((sb,i)=>{sb.d=DISC[i]});
const subDone=sb=>starsSub(sb).every(isLit);
const armDone=t=>starsT(t).every(isLit),armFull=t=>starsT(t).every(isBright);
const ARTE=[["Hammer and feather","Apollo 15, 1971: dropped together on the Moon, they landed at the same moment."],["Tesla coil","Man-made lightning, metres long."],["Voyager's Golden Record","Sounds and pictures of Earth, sent out of the solar system in 1977."],["Parker Solar Probe's heat shield","Faces the Sun at over 1,000 °C while the instruments behind stay near room temperature."],["The Trieste's depth gauge","Deepest dive ever, 1960: about 1,000 times atmospheric pressure."],["Lodestone compass","A naturally magnetic rock that pointed sailors home."],["Marie Curie's notebook","Radioactive dust from the Curies' ores is still on its pages."],["Galileo's telescope","Saw Jupiter's moons in 1610 and changed our place in the universe."]];
const lit=()=>S.filter(isLit).length,bright=()=>S.filter(isBright).length;
const pctLit=()=>Math.round(100*lit()/S.length);
const MILE=[[17,"Pillars of Creation","rare","25% lit: the observatory dome opens"],[33,"Hubble Deep Field","rare","50% lit"],[49,"M87*: the first photo of a black hole","rare","75% lit"],[65,"Pale Blue Dot","gold","Every star lit, with Sagan's words"]];
const topicsForming=()=>R.filter((r,i)=>starsT(i+1).some(s=>stageOf(s)>=1)).length;
const ACH=[
 ["Welcome aboard","Join the galaxy",()=>[1,1],"Earthrise"],
 ["First light","A star reaches Protostar",()=>[Math.min(1,S.filter(s=>stageOf(s)>=1).length),1],"Saturn V"],
 ["Ignition","A star reaches Igniting star",()=>[Math.min(1,lit()),1],"Goddard's rocket, 1926"],
 ["Explorer","Stars forming in 3 topics",()=>[Math.min(3,topicsForming()),3],"Carina Nebula through Roman"],
 ["Second wind","Review a fading star",()=>[Math.min(1,DS.rescues),1],"Vostok 1, 1961"],
 ["Verified","A star reaches Main-sequence star",()=>[Math.min(1,bright()),1],"Crab Nebula through Hubble"],
 ["Pathfinder","Complete an arm",()=>[Math.min(1,R.filter((r,i)=>armDone(i+1)).length),1],"Falcon Heavy boosters landing"],
 ["Lighthouse","Light an arm fully (every star on the main sequence)",()=>[Math.min(1,R.filter((r,i)=>armFull(i+1)).length),1],"Space Shuttle launch"],
 ["Cartographer","No glimmers left anywhere",()=>[S.filter(s=>stageOf(s)>=1).length,65],"Crab Nebula through Chandra"],
 ["Sharpshooter","100% on a quiz of 10 or more",()=>[9,10],"Crab Nebula through the VLA"],
 ["Exam ready","70% or more on a full exam-style set",()=>[64,70],"Starship booster catch, 2024"],
 ["Steady orbit","3 results a week, 4 weeks running",()=>[4,4],"Artemis I, 2022"],
 ["Comeback kid","Review 10 fading stars",()=>[Math.min(10,DS.rescues),10],"The Sun through SDO"],
 ["Sim pilot","Get 10/10 on every thread of a sim",()=>[SIMS.some(simMaster)?1:0,1],"Cassiopeia A through Webb"],
 ["All-rounder","A Main-sequence star in every topic",()=>[R.filter((r,i)=>starsT(i+1).some(isBright)).length,8],"Andromeda through Herschel"],
 ["Honest judge","Confidence matches evidence on 10 stars",()=>[Math.min(10,S.filter(s=>s.lv&&evOfStar(s)!=null&&!mismatch(s)).length),10],"The Milky Way through Fermi"],
 ["Ground control","Every Core skill on the main sequence",()=>[SK.filter(k=>skStage(k.v)===3).length,5],"Chandrayaan-3, 2023"]];
const achGot=a=>{const [h,n]=a[2]();return h>=n};
const VOICES=[["Neil Armstrong, 1969","That's one small step for man, one giant leap for mankind."],["Yuri Gagarin, 1961","Poyekhali! (Let's go!)"],["Bill Anders, Apollo 8","…the most important thing is that we discovered the Earth."],["Michael Collins, Apollo 11","I really believe that if the political leaders of the world could see their planet from a distance of 100,000 miles…"],["John F. Kennedy, 1962","We choose to go to the Moon…"],["Eugene Cernan, 1972","…we leave as we came and, God willing, as we shall return…"],["Isaac Newton","I do not know what I may appear to the world…"],["Michael Faraday, 1849","Nothing is too wonderful to be true…"],["Ada Lovelace, 1843","…weaves algebraical patterns just as the Jacquard-loom weaves flowers and leaves."],["Ernest Rutherford","…as if you fired a 15-inch shell at a piece of tissue paper…"],["Theodore Roosevelt, 1910","It is not the critic who counts…"],["Albert Einstein, 1955","The important thing is not to stop questioning…"],["Richard Feynman, 1981","I have a friend who's an artist…"],["Stephen Hawking, 2012","Look up at the stars and not down at your feet… Be curious."],["To be chosen","(John is finding the exact words)"],["To be chosen","(swap if no reliable source)"]];
const FACTS=["Some of Clyde Tombaugh's ashes are on New Horizons, heading out of the solar system.","Only one person is buried on the Moon: geologist Gene Shoemaker.","A day on Venus is longer than its year.","The sunlight you see left the Sun about 8 minutes ago.","A teaspoon of neutron star would weigh about a billion tonnes.","Voyager 1 is about 25 billion km away and still sending messages home.","Saturn is less dense than water.","Footprints on the Moon could last millions of years.","Lightning heats the air to about 30,000 °C.","Parker Solar Probe is the fastest object ever built.","Bananas are slightly radioactive.","Astronauts on the ISS see about 16 sunrises a day.","Billions of solar neutrinos pass through your thumbnail every second.","The Moon drifts 3.8 cm further from Earth each year.","The gold in jewellery was made in colliding neutron stars.","Almost every atom in your body heavier than hydrogen was made in a star."];
const POST=["Cassini: the day Earth smiled","Juno: Jupiter's storms","New Horizons: Pluto's heart","Rosetta: standing on a comet","Curiosity's Mars selfie","Huygens: the ground of Titan","Venera 13: the surface of Venus","Ingenuity's first flight"];
const SECRET=["Apollo 10: the floating mystery","Apollo 14: golf on the Moon","Charlie Duke's family photo","Apollo 12: SCE to AUX","Apollo 11: the felt-tip pen fix","The Wow! signal"];
/* the album: 86 cards, numbered */
function album(){const A=[],L=lit();
 A.push({no:1,set:"Start",n:"Earthrise",fin:"silver",got:true,ic:"obs",story:"Apollo 8, Christmas Eve 1968: the first people to see Earth rise over the Moon.",need:"Join"});
 SUBS.forEach((sb,i)=>{const ss=starsSub(sb),l=ss.filter(isLit).length;A.push({no:2+i,set:"Discoveries",n:sb.d[0],fin:"silver",img:`img/disc/${sb.d[1]}.png`,contain:1,got:subDone(sb),story:sb.d[2],need:`Light every star in ${sb.n}`,prog:[l,ss.length],t:sb.t,go:`#realm-${sb.t}`})});
 const lp=[1,2,4,7,6,10,11,16],te=[3,5,8,9,12,13,14,15];
 lp.forEach((k,i)=>{const a=ACH[k];A.push({no:20+i,set:"Launch pad",n:a[3],fin:"rare",ic:"rocket",got:achGot(a),need:`${a[0]}: ${a[1]}`,prog:a[2](),story:`Earned with the achievement ${a[0]}.`})});
 te.forEach((k,i)=>{const a=ACH[k];A.push({no:28+i,set:"Telescope eyes",n:a[3],fin:"rare",ic:"scope",img:i===0?"img/carina-nebula-complex.jpg":null,got:achGot(a),need:`${a[0]}: ${a[1]}`,prog:a[2](),story:`Earned with the achievement ${a[0]}. The Crab Nebula appears through three telescopes: radio, visible and X-ray light.`})});
 POST.forEach((n,i)=>A.push({no:36+i,set:"Probe postcards",n,fin:"rare",ic:"probe",got:i<2,surprise:1,need:"Turns up after strong results",story:"A postcard from a real space probe."}));
 SECRET.forEach((n,i)=>A.push({no:44+i,set:"Secret finds",n,fin:"gold",ic:"gem",got:i===0,secret:1,surprise:1,need:"??",story:i===0?"Six days into a trip to the Moon, something unexpected drifts across the cabin. (NASA mission transcript, May 1969, page 414.)":""}));
 MILE.forEach(([k,n,fin,why],i)=>A.push({no:50+i,set:"Milestones",n,fin,ic:"obs",img:i===0?"img/carina-nebula-complex.jpg":null,got:L>=k,need:why,prog:[Math.min(L,k),k],story:why+"."}));
 A.push({no:54,set:"Milestones",n:"Webb's First Deep Field",fin:"gold",ic:"scope",got:false,need:"Lightkeeper: 90% of stars on the main sequence at the same time",prog:[bright(),59],story:"The deepest infrared image of the universe at the time, 2022."});
 const nq=Math.min(16,(L>=1?1:0)+Math.floor(L/4));
 VOICES.forEach(([who,q],i)=>A.push({no:55+i,set:"Voices",n:who,q,fin:"silver",ic:"quote",got:i<nq,need:i===0?"Light your first star":`Light ${i*4} stars`,prog:[Math.min(L,i*4||1),i*4||1],story:q}));
 FACTS.forEach((f,i)=>A.push({no:71+i,set:"Did you know?",n:f,fin:"silver",ic:"bulb",got:i<4,surprise:1,need:"Turns up after good results",story:f}));
 return A}

/* ---------- small shared bits ---------- */
let tT=0;function toast(h){const t=$("#toast");t.innerHTML=h;t.classList.add("show");clearTimeout(tT);tT=setTimeout(()=>t.classList.remove("show"),3600)}
const DEMO=x=>toast(`In the real hub this opens ${esc(x)}.`);
const bar=(v,n,col)=>`<div class="bar" role="img" aria-label="${v} of ${n}"><i style="width:${n?Math.min(100,100*v/n):0}%;${col?"background:"+col:""}"></i></div>`;
const info=(id,html)=>`<button class="info" data-help="${id}" aria-expanded="false" aria-label="More about this">i</button>`;
const helpBox=(id,html)=>`<div class="help" id="help-${id}">${html}</div>`;

/* ---------- navigation ---------- */
const NAV=[["bridge","home","Home"],["chart","map","Galaxy map"],["confidence","conf","My confidence"],["history","hist","History"],["sims","sim","Simulations"],["missions","paper","Past papers"],["skills","skills","Core skills"],["observatory","obs","Observatory"],["sep"],["settings","settings","Settings"],["teacher","teacher","Teacher view"]];
function chrome(cur){const due=S.filter(fading).length;
 $("#navlist").innerHTML=NAV.filter(n=>GAME||n[0]!=="observatory").map(n=>n[0]==="sep"?`<div class="sep"></div>`:`<a class="nav" href="#${n[0]}" title="${n[0]==="chart"?w("map"):n[2]}" ${cur===n[0]?'aria-current="page"':""}>${ic(n[1])}<span class="lbl">${n[0]==="chart"?w("map"):n[2]}</span>${n[0]==="bridge"&&due?`<span class="badge" aria-label="${due} ${w("stars")} need a review">${due}</span>`:""}</a>`).join("");
 $("#topicPill").innerHTML=`<span class="kick">Class topic</span>${R[3].short}`;
 const sw=$("#storySw");sw.setAttribute("aria-checked",GAME);sw.querySelector(".on-off").textContent=GAME?"On":"Off";
 document.body.classList.toggle("plain",!GAME)}

/* ---------- views ---------- */
const V={};
/* Home */
function expeditions(){const out=[];
 const near=SUBS.filter(sb=>!fog(sb.t)&&!subDone(sb)).map(sb=>{const ss=starsSub(sb),left=ss.filter(s=>!isLit(s));return{sb,left,frac:1-left.length/ss.length}}).sort((a,b)=>a.left.length-b.left.length||b.frac-a.frac)[0];
 if(near){const s=near.left[0];out.push({k:GAME?`${R[near.sb.t-1].short} · so close`:R[near.sb.t-1].short,b:GAME?`${near.left.length} more ${near.left.length>1?"stars":"star"} to discover the ${near.sb.d[0].toLowerCase()}`:`${near.left.length} more to finish ${near.sb.n}`,
  d:`Next: ${esc(s.n)} · ${stageName(s)}`,pic:GAME?`img/disc/${near.sb.d[1]}.png`:null,prog:[starsSub(near.sb).length-near.left.length,starsSub(near.sb).length],href:`#quiz-${s.id}`,btn:"Quick quiz",col:R[near.sb.t-1].hue})}
 const f=S.filter(fading);if(f.length)out.push({k:"Review due",b:`${f.length} ${f.length>1?w("stars"):w("star")} ${GAME?"fading":"due for review"} in ${R[f[0].t-1].short}`,d:f.map(s=>esc(s.n)).join(" · "),prog:null,href:"#quest",btn:"Start the review",col:"var(--fade)",warn:1});
 const unch=R.map((r,i)=>i+1).find(t=>!fog(t)&&starsT(t).some(s=>stageOf(s)===0))||R.map((r,i)=>i+1).find(t=>fog(t));
 if(unch){const g=starsT(unch).filter(s=>stageOf(s)===0);out.push({k:GAME?"Uncharted":"Not started",b:GAME?`Explore ${R[unch-1].short}`:`Start ${R[unch-1].short}`,d:fog(unch)?(GAME?"Something is forming in the nebula. Your class gets there soon.":"Your class starts this topic soon."):`${g.length} ${g.length>1?w("stars"):w("star")} still ${GAME?"hidden":"to start"}: ${esc(g[0].n)} first`,prog:null,href:`#realm-${unch}`,btn:"Take a look",col:R[unch-1].hue})}
 return out}
function nearlyThere(){const c=[],L=lit();
 SUBS.forEach(sb=>{if(subDone(sb)||fog(sb.t))return;const ss=starsSub(sb),l=ss.filter(isLit).length;c.push({left:ss.length-l,n:sb.d[0],what:`${ss.length-l} more ${ss.length-l>1?"stars":"star"} igniting in ${sb.n}`,mini:`<span class="mini"><span style="background-image:url(img/disc/${sb.d[1]}.png);background-size:contain;background-repeat:no-repeat"></span></span>`,href:`#quiz-${ss.find(s=>!isLit(s)).id}`,v:l,of:ss.length})});
 R.forEach((r,i)=>{const t=i+1;if(fog(t))return;const ss=starsT(t);if(!armFull(t)){const l=ss.filter(isBright).length;c.push({left:ss.length-l,n:`Book ${R.filter((x,j)=>armFull(j+1)).length+1} for your shelf`,what:`${ss.length-l} more to master ${r.short}`,mini:`<span class="mini book">${ic("book",40)}</span>`,href:`#realm-${t}`,v:l,of:ss.length})}
  else if(!armFull(t)){const b=ss.filter(isBright).length,nb=ss.find(s=>!isBright(s));c.push({left:ss.length-b,n:ARTE[i][0],what:`${ss.length-b} more main-sequence stars in ${r.short} for its plinth`,mini:`<span class="mini gold ico"><span>${ic("gem",26)}</span></span>`,href:`#star-${nb.id}`,v:b,of:ss.length})}});
 const m=MILE.find(x=>L<x[0]);if(m)c.push({left:m[0]-L,n:m[1],what:`${m[0]-L} more stars lit`,mini:`<span class="mini rare ico"><span>${ic("obs",26)}</span></span>`,href:"#chart",v:L,of:m[0]});
 return c.sort((a,b)=>a.left-b.left||b.v/b.of-a.v/a.of).slice(0,3)}
function skyline(){return `<div class="skyline" role="img" aria-label="${lit()} of ${S.length} stars lit">${S.map(s=>`<a href="#star-${s.id}" title="${esc(s.n)}: ${stageName(s)}" tabindex="-1">${stIcon(stageOf(s),18,fading(s))}</a>`).join("")}</div>`}
const WEEKS=()=>[["W7",1],["W8",1],["W9",1],["W10",1],["W11",1],["W12",DS.wk3?1:0]];
V.bridge=()=>{const L=lit(),f=S.filter(fading),ex=expeditions(),nt=nearlyThere(),mm=S.filter(s=>mismatch(s)==="over").slice(0,2).concat(S.filter(s=>mismatch(s)==="under").slice(0,1));
 const weak=[...SK].sort((a,b)=>a.v-b.v)[0];const main=f.length?{h:"#quest",t:GAME?`Review ${f.length} fading ${f.length>1?"stars":"star"}`:"Start your review"}:{h:ex[0]?ex[0].href:"#chart",t:"Next quick quiz"};
 return `<div class="grid">
 <section class="panel hero s8"><div class="art" aria-hidden="true">${GAME?'<iframe src="map.html?bg=1" tabindex="-1" title="" aria-hidden="true"></iframe>':""}</div>
  <div class="kick">Week 12 of term · exams in 23 weeks</div>
  <h1>Welcome back, Alex.</h1>
  <div class="row" style="align-items:baseline;gap:10px"><span class="big">${L}</span><span class="mut" style="font-size:1.1rem">of ${S.length} ${w("stars")} ${w("lit")} · ${pctLit()}%</span></div>
  ${skyline()}
  <div class="go"><a class="btn main" href="${main.h}">${main.t}</a>${f.length?`<span class="small mut">${GAME?"Dust is settling on":"Due for review:"} ${f.map(s=>esc(s.n)).join(" and ")}.</span>`:""}</div></section>
 <section class="panel s4 game-only ntp" aria-labelledby="ntH"><div class="phead"><h2 id="ntH">Nearly there</h2><a class="small" href="#observatory">Observatory</a></div>
  <div class="near-list">${nt.map(x=>`<a class="near" href="${x.href}" style="color:inherit;text-decoration:none">${x.mini}<span class="grow"><b>${esc(x.n)}</b><br><span class="small mut">${x.what}</span>${bar(x.v,x.of,"var(--main)")}</span>${ic("go")}</a>`).join("")}</div></section>
 ${GAME?"":`<section class="panel s4"><div class="phead"><h2>Topics</h2></div>${R.map((r,i)=>{const ss=starsT(i+1),l=ss.filter(isLit).length;return `<a class="near" href="#realm-${i+1}" style="color:inherit;text-decoration:none;padding:6px 0"><span class="grow"><span class="row"><b class="grow">${r.short}</b><span class="small">${fog(i+1)?"not started":l+" of "+ss.length}</span></span>${bar(l,ss.length)}</span></a>`}).join("")}</section>`}
 <section class="s12"><div class="phead"><h2>${GAME?"Choose your next expedition":"Next steps"}</h2><span class="small mut">about 15 minutes in all</span></div>
  <div class="exp">${ex.map(x=>`<a class="ecard ${x.pic?"haspic":""}" href="${x.href}" ${x.warn?'style="border-color:var(--fade)"':""}>${x.pic?`<span class="pic" style="background-image:url(${x.pic})" aria-hidden="true"></span>`:""}<span class="kick" style="color:${x.col}">${x.warn?"⚠ ":""}${x.k}</span><b>${x.b}</b><span class="small mut">${x.d}</span>${x.prog?bar(x.prog[0],x.prog[1],x.col):""}<span class="foot"><span class="btn" style="pointer-events:none">${x.btn}</span></span></a>`).join("")}</div></section>
 <section class="panel s4" aria-labelledby="wkH"><div class="phead"><h2 id="wkH">Weekly target</h2>${info("wk")}</div>${helpBox("wk","3 marked results in a week (quizzes, sims, past papers, tests). Four weeks running earns the Steady orbit achievement.")}
  <div class="weeks" role="list">${WEEKS().map(([n,on],i)=>`<div class="wk ${on?"on":i===5?"now":""}" role="listitem"><i>${on?ic("check",20):"2/3"}</i>${n}<span class="sr">${on?": target met":": 2 of 3 so far"}</span></div>`).join("")}</div>
  <p class="small">${DS.wk3?"<b>This week: 3 of 3.</b> Target met.":"<b>This week: 2 of 3.</b> One more marked result."}</p></section>
 <section class="panel s4" aria-labelledby="skH"><div class="phead"><h2 id="skH">Core skills</h2><a class="small" href="#skills">All skills</a></div>
  ${SK.map(k=>`<div class="sk">${stIcon(skStage(k.v),20)}<span>${k.n}</span><b class="small">${k.v}%</b>${bar(k.v,100)}</div>`).join("")}</section>
 <section class="panel s4" aria-labelledby="hjH"><div class="phead"><h2 id="hjH">Ratings check</h2><a class="small" href="#confidence">My confidence</a></div>
  ${mm.length?mm.map(s=>`<a class="todo" href="#star-${s.id}" style="padding:10px;margin-top:8px"><span class="grow small"><b>${esc(s.n)}</b><br>You said <b class="conf-${LV[s.lv][1]}">${s.lv}</b>, results ${evOfStar(s)}%<br><span class="${mismatch(s)==="over"?"due":""}">${mismatch(s)==="over"?"⚠ Check it with a quick quiz":"↑ You know more than you think"}</span></span>${ic("go")}</a>`).join(""):`<p class="small mut">Your ratings match your results.</p>`}</section>
 </div>`};

/* Galaxy map + list */
let CHART="map",FILTER="all";
V.chart=(arg)=>{if(arg==="list"||!GAME)CHART="list";
 const head=`<div class="vhead"><h1>${w("map")}</h1>${GAME?`<div class="seg" role="group" aria-label="View"><button data-c="map" aria-pressed="${CHART==="map"}">Map</button><button data-c="list" aria-pressed="${CHART==="list"}">List</button></div>`:""}</div>`;
 if(CHART==="map")return head+`<iframe class="frame" style="width:100%;height:calc(100vh - 150px);min-height:520px;border:1px solid var(--edge);border-radius:var(--r);background:var(--bg)" title="Galaxy map. The list has the same information as text." src="map.html"></iframe>`;
 const F=[["all",`All ${S.length}`],["due","⚠ Needs a review"],["dark",w("unlit")[0].toUpperCase()+w("unlit").slice(1)],["mm","Rating doesn't match"]];
 const pass=s=>FILTER==="all"||(FILTER==="due"&&fading(s))||(FILTER==="dark"&&!isLit(s))||(FILTER==="mm"&&mismatch(s));
 return head+`<div class="chips" role="group" aria-label="Show" style="margin-bottom:14px">${F.map(f=>`<button class="chip" data-f="${f[0]}" aria-pressed="${FILTER===f[0]}">${f[1]}</button>`).join("")}</div>`+
 R.map((r,i)=>{const ss=starsT(i+1).filter(pass);if(!ss.length)return"";const l=starsT(i+1).filter(isLit).length;
  return `<section class="panel" style="margin-bottom:12px;padding:16px"><div class="phead" style="margin-bottom:8px"><span style="width:12px;height:12px;border-radius:50%;background:${r.hue};flex:none"></span><h2 style="font-size:1.1rem"><a href="#realm-${i+1}" style="color:inherit">${r.n}</a></h2><span class="small mut">${fog(i+1)?"Opens with your class":l+" of "+starsT(i+1).length+" "+w("lit")}</span></div><div class="stars">${ss.map(scard).join("")}</div></section>`}).join("")};
function scard(s){const n=nextOf(s),f=fading(s);return `<a class="scard ${f?"fading":""}" href="#star-${s.id}"><span class="row" style="gap:8px">${stIcon(stageOf(s),24,f)}<b class="grow">${esc(s.n)}</b></span><span class="meta"><span class="${f?"due":""}">${f?"⚠ ":""}${stageName(s)}</span><span>${f?"Due "+dayShort(n):isLit(s)&&n!=null?"Next "+dayShort(n):s.pts.length+(s.pts.length>1?" points":" point")}</span></span></a>`}

/* Topic */
V.realm=(arg)=>{const t=+arg>=1&&+arg<=8?+arg:1,r=R[t-1],ss=starsT(t),l=ss.filter(isLit).length,b=ss.filter(isBright).length,f=ss.filter(fading),subs=SUBS.filter(x=>x.t===t),nb=R.filter((x,j)=>armFull(j+1)&&j+1<t).length;
 return `<a class="back" href="#chart">${ic("back",18)}${w("map")}</a>
 <figure class="banner" style="margin:8px 0 16px"><img src="img/${r.img}.jpg" alt=""><span class="credit">${r.img==="plate-lit"?"Painted plate, mock-up art":"Real image: "+r.cap+". NASA Roman Space Telescope"}</span><div class="txt"><div><div class="kick" style="color:${r.hue}">Topic ${t}</div><h1>${r.n}</h1></div>${teachTag(t)}</div></figure>
 ${fog(t)?`<div class="panel"><h2>${GAME?"Uncharted":"Not started yet"}</h2><p class="mut">This topic opens when your class starts it, or when you get your first result in it.</p><button id="freeBtn" style="margin-top:10px">Open every topic</button></div>`:
 `<div class="grid"><section class="s8 stack rmain">${subs.map(sb=>{const xs=starsSub(sb),k=xs.filter(isLit).length,fr=k/xs.length,done=subDone(sb);
  return `<div class="panel"><div class="phead" style="margin-bottom:10px"><h2 style="font-size:1.15rem">${esc(sb.n)}</h2><span class="small mut">${k} of ${xs.length} ${w("lit")}</span></div>
  <div class="sub">${GAME?`<div class="disc" title="${done?sb.d[0]:"Forming as you light these stars"}"><img src="img/disc/${sb.d[1]}.png" alt="" style="filter:${done?"none":`blur(${(6*(1-fr)).toFixed(1)}px) grayscale(${(1-fr).toFixed(2)}) brightness(${(.35+.5*fr).toFixed(2)})`}"><span class="lbl">${done?esc(sb.d[0]):"Forming · "+k+" of "+xs.length}</span></div>`:""}<div class="stars" style="${GAME?"":"grid-column:1/-1"}">${xs.map(scard).join("")}</div></div></div>`}).join("")}</section>
 <section class="s4 stack rside">
  <div class="panel"><h2>${r.short}</h2><div class="statgrid" style="grid-template-columns:1fr 1fr;margin-top:12px"><div class="stat"><div class="v">${l}/${ss.length}</div><div class="small mut">${w("lit")}</div></div><div class="stat"><div class="v">${b}/${ss.length}</div><div class="small mut">${GAME?"Main-sequence stars":"strong"}</div></div></div>
   ${f.length?`<a class="todo warn" href="#quest" style="margin-top:12px"><span class="grow"><b class="due">⚠ ${f.length} ${GAME?"fading":"due for review"}</b><br><span class="small mut">${f.map(s=>esc(s.n)).join(", ")}</span></span><span class="btn main" style="pointer-events:none">Review</span></a>`:""}
   <div class="row wrap" style="margin-top:12px;gap:8px"><a class="btn" href="#confidence-${t}">Rate this topic</a><a class="btn" href="#history-${t}">History</a></div></div>
  <div class="panel game-only"><h2>Rewards on this arm</h2>
   <div class="armrw">${armFull(t)?`<span style="color:var(--acc-gold)">${ic("book",40)}</span>`:`<span style="color:var(--dim)">${ic("book",40)}</span>`}<span class="grow"><b>${armFull(t)?"Book earned":"A book for your shelf"}</b><br><span class="small mut">${armFull(t)?"On your Observatory shelf":`Every star here at Main-sequence star · ${b} of ${ss.length}`}</span>${armFull(t)?"":bar(b,ss.length,r.hue)}</span></div>
   <div class="armrw"><span class="plinth ${armFull(t)?"got":""}" style="padding:0;border:0;background:none"><span class="gl" style="width:40px;height:52px;font-size:1rem">${armFull(t)?ic("check",18):"?"}</span></span><span class="grow"><b>${ARTE[t-1][0]}</b><br><span class="small mut">${armFull(t)?"On its plinth":`Every star here at Main-sequence star · ${b} of ${ss.length}`}</span>${armFull(t)?"":bar(b,ss.length,"var(--acc-gold)")}</span></div>
   ${subs.map(sb=>`<div class="armrw"><img src="img/disc/${sb.d[1]}.png" alt="" width="40" height="40" style="object-fit:contain;${subDone(sb)?"":"filter:brightness(0) opacity(.5)"}"><span class="grow"><b>${subDone(sb)?esc(sb.d[0]):"Discovery: "+esc(sb.n)}</b><br><span class="small mut">${subDone(sb)?"Card "+String(2+SUBS.indexOf(sb)).padStart(2,"0")+" in your album":"Light every star in this sub-topic"}</span></span></div>`).join("")}</div>
 </section></div>`}`};

/* Star */
let WORD="student";try{WORD=localStorage.getItem("lk-word")||"student"}catch(e){}
/* Student wording: one line per point (John, 15 Dec). Use "What this means" when it only extends the key idea, else the key idea */
/* Keep equations whole: never break a line inside an equation (John, 15 Dec) */
function eqHTML(t){t=t||"";const i=t.indexOf(" = ");if(i<0)return esc(t);
 const left=t.slice(0,i);let b=0;[": ","use ","Use ","Explain ","Recall ","Know ","Calculate ","State ","Apply ","that "].forEach(w=>{const j=left.lastIndexOf(w);if(j>=0&&j+w.length>b)b=j+w.length});
 const lastEq=t.lastIndexOf(" = ");let e=t.length;const tail=t.slice(lastEq);const m=tail.match(/,| and (?:apply|use|explain|select)| for 100%/);if(m)e=lastEq+m.index;
 let reg=t.slice(b,e),end="";const dm=reg.match(/[.;]$/);if(dm){end=dm[0];reg=reg.slice(0,-1)}
 const segs=[];let r=reg;
 if(r.endsWith(")")){let d=0,k=r.length-1;for(;k>=0;k--){if(r[k]===")")d++;else if(r[k]==="("&&--d===0)break}const g=r.slice(k);if(k>0&&g.includes(" = ")){const pre=r.slice(0,k).trimEnd();if(pre.includes(" = "))segs.push(pre,g);else return esc(t.slice(0,b)+pre+" ")+`<span class="eqn">${esc(g)}</span>`+esc(end+t.slice(e));r=null}}
 if(r!==null){const eqs=[...r.matchAll(/ = /g)].map(x=>x.index);if(eqs.length>=2){const j=eqs[eqs.length-1];const s=r.lastIndexOf(" ",j-1);segs.push(r.slice(0,s),r.slice(s+1))}else segs.push(r)}
 return esc(t.slice(0,b))+segs.map(x=>`<span class="eqn">${esc(x)}</span>`).join(" ")+esc(end+t.slice(e))}
function ptLines(p){const k=p.k||"",m=p.m||"";if(!m)return [k,""];const W=x=>new Set(x.toLowerCase().replace(/[^a-z0-9 ]/g," ").split(/\s+/).filter(w=>w.length>2&&!["the","and","that","why","how","what","this","with","for"].includes(w)));
 const a=W(k),b=W(m),extra=[...b].filter(w=>!a.has(w)),miss=[...a].filter(w=>!b.has(w));
 if(extra.length<=1)return [k,""];if(miss.length<=1)return [m,""];return [k,m]}
V.star=(id)=>{const s=st(id)||S[0],r=R[s.t-1],k=stageOf(s),f=fading(s),mm=mismatch(s),sb=SUBS.find(x=>x.t===s.t&&x.n===s.sub),ev=evOfStar(s);
 const hist=[];ptsOf(s).forEach(p=>p.h.forEach(([d,src,v])=>hist.push({d,src,v,id:p.id})));hist.sort((a,b)=>a.d-b.d);
 return `<a class="back" href="#realm-${s.t}">${ic("back",18)}${r.short}</a>
 <div class="row wrap" style="margin:10px 0 16px;gap:16px"><span style="filter:drop-shadow(0 0 14px var(--st-${STAGES[k]}))">${stIcon(k,64,f)}</span><div class="grow"><div class="kick" style="color:${r.hue}">${esc(s.sub)}</div><h1>${esc(s.n)}</h1><p class="${f?"due":"mut"}" style="font-weight:700">${f?"⚠ ":""}${stageName(s)}${ev!=null?` · results ${ev}%`:""}</p></div>
  <div class="seg" role="group" aria-label="Wording"><button data-w="student" aria-pressed="${WORD==="student"}">Student wording</button><button data-w="official" aria-pressed="${WORD==="official"}">Official</button></div></div>
 <div class="grid">
 <section class="s7 stack">
  <div class="panel"><div class="phead"><h2>Spec points in this ${w("star")}</h2><span class="small mut">${s.pts.length}</span></div>
   <ul class="ptl">${ptsOf(s).map(p=>{const tt=ptTier(p);return `<li><span class="pid">${p.id}</span><span class="grow"><span>${eqHTML(WORD==="student"?ptLines(p)[0]:p.o)}</span></span><span class="small" style="white-space:nowrap;text-align:right">${p.ev==null?'<span class="mut">No results yet</span>':`<b>${p.ev}%</b><br><span class="${ptDue(p)?"due":"mut"}">${ptDue(p)?"⚠ Due "+dayShort(p.next):p.next!=null&&tt>=2?"Next "+dayShort(p.next):""}</span>`}</span></li>`}).join("")}</ul></div>
  <div class="panel"><div class="phead"><h2>Your results</h2>${info("ev")}</div>${helpBox("ev","Newer results count more (30-day half-life). Teacher-marked exams count ×3 and past papers ×2. Igniting star = "+LITPCT+"% or more on every spec point; Main-sequence star = "+STRONG+"% or more on every point.")}
   ${hist.length?`<ul class="ptl">${hist.slice(0,8).map(x=>`<li><span class="pid">${x.id}</span><span class="grow">${x.src[0].toUpperCase()+x.src.slice(1)}<br><span class="small mut">${day(-x.d)}</span></span><b>${x.v}%</b></li>`).join("")}</ul>`:`<p class="empty">No results yet. One quick quiz will start this ${w("star")}.</p>`}</div>
  <div class="panel"><h2>${GAME?"Keep it bright":"Keep it fresh"}</h2>${curve(s)}</div>
 </section>
 <section class="s5 stack">
  <div class="panel"><h2>Practise</h2>${practise(s)}</div>
  <div class="panel"><div class="phead"><h2>How confident are you?</h2><a class="small" href="#confidence-${s.t}">Whole topic</a></div>
   ${rateCtl(s)}${rateHist(s)}<div class="judge ${mm==="over"?"warn":""}">${judgeText(s,mm)}</div></div>
  ${GAME&&sb?`<div class="panel"><h2>This ${w("star")} helps discover</h2><div class="armrw" style="border:0"><img src="img/disc/${sb.d[1]}.png" alt="" width="72" height="72" style="object-fit:contain;${subDone(sb)?"":"filter:brightness(0) opacity(.5)"}"><span class="grow"><b>${subDone(sb)?esc(sb.d[0]):"Something in "+esc(sb.n)}</b><br><span class="small mut">${starsSub(sb).filter(isLit).length} of ${starsSub(sb).length} stars lit</span></span></div></div>`:""}
 </section></div>`};
function practise(s){if(fog(s.t))return `<p class="small mut">Opens when your class starts this topic.</p>`;
 const sim=SIMS.find(x=>x.th.some(y=>y.s===s))||SIMS.find(x=>x.t===s.t),pk=PAPERS.findIndex(x=>x.parts.some(y=>s.pts.includes(y.id)));
 return `<div class="stack" style="margin-top:12px"><a class="btn main" style="width:100%" href="#quiz-${s.id}">Quick quiz · 3 questions</a>
 ${sim?(sim.real?`<a class="btn" style="width:100%" href="#lab">${ic("sim",20)}${esc(sim.n)}</a>`:`<button style="width:100%" data-demo="${esc(sim.n)}">${ic("sim",20)}${esc(sim.n)}</button>`):""}
 ${pk>=0?`<a class="btn" style="width:100%" href="#paper-${pk}">${ic("paper",20)}Exam questions: ${esc(PAPERS[pk].n)}</a>`:`<a class="btn" style="width:100%" href="#missions">${ic("paper",20)}Past papers</a>`}
 <button style="width:100%" data-demo="your teacher's revision notes for ${esc(s.n)}">${ic("book",20)}Revision notes</button></div>`}
function judgeText(s,mm){const e=evOfStar(s);if(e==null)return "<b>No results yet.</b> A quick quiz will show if your rating is right.";if(!s.lv)return "<b>Not rated yet.</b> Rate yourself, then compare with your results.";
 if(!mm)return `<b>Match.</b> Your rating agrees with your results (${e}%).`;
 return mm==="over"?`<b class="due">⚠ Check this one.</b> You said ${s.lv}, “${LV[s.lv][0]}”, but your results are ${e}%. A quick quiz will show which is right.`:`<b>↑ You know more than you think.</b> You said ${s.lv}, but your results are ${e}%.`}
function curve(s){const n=nextOf(s);if(!isLit(s)||n==null)return `<p class="small mut">Once this ${w("star")} is ${w("lit")}, this shows when to come back to it.</p>`;
 const gap=Math.max(7,...ptsOf(s).map(p=>p.gap||14)),W=520,H=150,x0=40,x1=W-12,dmin=-gap+Math.min(n,0)-4,dmax=Math.max(n,0)+gap*2+4,X=d=>x0+(d-dmin)/(dmax-dmin)*(x1-x0),Y=v=>14+(100-v)/100*(H-40);
 const inf=d=>d<=n?100:Math.max(25,100*Math.pow(.5,(d-n)/gap));let a="",b="";for(let d=dmin;d<=dmax;d+=.5){const q=`${X(d).toFixed(1)},${Y(inf(d)).toFixed(1)} `;if(d<=0)a+=q;else b+=q}
 const due=n<0;return `<p class="small mut">${due?`<span class="due">⚠ Due since ${day(n)}.</span> ${GAME?"Its light":"Its strength"} halves every ${gap} days until you review it.`:`Full strength until <b style="color:var(--ink)">${day(n)}</b>. Review by then and the next gap grows to ${Math.min(60,gap*2)} days.`}</p>
 <svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Strength over time: full until ${day(n)}, then halving every ${gap} days, never below 25%"><text x="${x0-6}" y="${Y(100)+4}" style="fill:var(--dim)" font-size="12" text-anchor="end">100%</text><text x="${x0-6}" y="${Y(25)+4}" style="fill:var(--dim)" font-size="12" text-anchor="end">25%</text>
 <polyline points="${a}" fill="none" style="stroke:var(--st-young)" stroke-width="3"/><polyline points="${(a.trim().split(" ").pop()||"")+" "+b}" fill="none" style="stroke:var(--dim)" stroke-width="2" stroke-dasharray="5 5"/>
 <line x1="${X(0)}" x2="${X(0)}" y1="6" y2="${H-24}" style="stroke:var(--ink)" opacity=".6"/>${(()=>{const cl=Math.abs(X(n)-X(0))<80,r=n>=0;return `<text x="${X(0)+(cl?(r?-6:6):0)}" y="${H-6}" style="fill:var(--ink)" font-size="13" text-anchor="${cl?(r?"end":"start"):"middle"}">today</text>`})()}
 <circle cx="${X(n)}" cy="${Y(100)}" r="6" style="fill:${due?"var(--fade)":"var(--main)"}"/>${(()=>{const cl=Math.abs(X(n)-X(0))<80,r=n>=0;return `<text x="${X(n)+(cl?(r?6:-6):0)}" y="${H-6}" style="fill:${due?"var(--fade)":"var(--main)"}" font-size="13" text-anchor="${cl?(r?"start":"end"):"middle"}">${due?"was due":"review"}</text>`})()}</svg>
 ${due?`<a class="btn main" href="#quest" style="margin-top:8px">Review it now</a>`:""}`}
function rateCtl(s,compact){const off=fog(s.t);return `<div class="rates" role="radiogroup" aria-label="How confident are you about ${esc(s.n)}?">${[1,2,3,4,5].map(k=>`<button role="radio" aria-checked="${s.lv===k}" data-rate="${s.id}" data-v="${k}" class="conf-${LV[k][1]}" title="${LV[k][0]}" aria-label="${k}: ${LV[k][0]}" ${off?"disabled":""}>${k}</button>`).join("")}</div>${compact?"":`<p class="small" style="margin-top:8px"><span class="savenote" id="saveNote" role="status" style="float:right"></span>${s.lv?`<b class="conf-${LV[s.lv][1]}">${s.lv}</b> = ${LV[s.lv][0]}`:"Not rated yet."}</p>`}`}
function rateHist(s){const h=rHist(s);if(!h.length)return "";return `<p class="small mut" style="margin-top:6px">Before: ${h.map(([d,k])=>`<b class="conf-${LV[k][1]}">${k}</b> ${d===0?"today":dayShort(d)}`).join(" → ")}</p>`}

/* review of fading stars */
const QUEST=[
 {id:"P7.5",q:"Which radiation is stopped by a few millimetres of aluminium, but passes through paper?",o:["Alpha","Beta","Gamma","Neutrons"],a:1,e:"Beta particles are fast electrons. Paper stops alpha, a few millimetres of aluminium stops beta, and gamma is only reduced, by thick lead or concrete."},
 {id:"P7.5",q:"Which type of radiation is the most strongly ionising?",o:["Alpha","Beta","Gamma","They are all the same"],a:0,e:"Alpha particles are big and have a +2 charge, so they ionise strongly. That is also why they are stopped so easily."},
 {id:"P7.11",q:"What is the unit of activity?",o:["Sievert (Sv)","Becquerel (Bq)","Hertz (Hz)","Gray (Gy)"],a:1,e:"Activity is measured in becquerels. 1 Bq means one nucleus decays each second."},
 {id:"P7.12",q:"What is the half-life of a radioactive isotope?",o:["Half the time it takes for every nucleus to decay","The time for the activity to fall to zero","The time for half the unstable nuclei in a sample to decay","The time for the mass of the sample to halve"],a:2,e:"Half-life is the time for half the unstable nuclei to decay, which is also the time for the activity to halve."},
 {id:"P7.13",q:"A sample has an activity of 800 Bq and a half-life of 3 hours. What is its activity after 9 hours?",o:["267 Bq","200 Bq","100 Bq","50 Bq"],a:2,e:"9 hours is 3 half-lives: 800 → 400 → 200 → 100 Bq."},
 {id:"P7.13",q:"The activity of a source falls from 640 Bq to 40 Bq in 20 minutes. What is its half-life?",o:["4 minutes","5 minutes","10 minutes","16 minutes"],a:1,e:"640 → 320 → 160 → 80 → 40 is 4 half-lives. 20 minutes ÷ 4 = 5 minutes."}];
let Q={step:-1,ans:[],picked:null,ids:null};
const starOfPt=id=>S.find(s=>s.pts.includes(id));
function relight(ids,won){const ss=ids.map(st);return `<div class="relight ${won?"won":""}" aria-hidden="true">${ss.map((s,i)=>`<span class="st" style="left:${30+40*i/(Math.max(1,ss.length-1))}%;top:${45+(i%2?12:-8)}%">${stIcon(Math.max(2,stageOf(s)),56)}</span>`).join("")}</div>`}
V.quest=()=>{const f=S.filter(fading),ids=Q.ids||f.map(s=>s.id);
 if(!ids.length&&Q.step<0)return `<div class="qwrap"><a class="back" href="#bridge">${ic("back",18)}Home</a><div class="panel" style="margin-top:10px"><h1>Nothing to review</h1><p class="mut">Every ${w("star")} is at full strength.</p><a class="btn main" href="#bridge" style="margin-top:12px">Back home</a></div></div>`;
 const qs=QUEST.filter(q=>ids.includes(starOfPt(q.id).id));
 if(Q.step<0)return `<div class="qwrap"><a class="back" href="#bridge">${ic("back",18)}Home</a><div class="panel" style="margin-top:10px"><div class="kick" style="color:var(--fade)">⚠ ${"Review"} · ${R[st(ids[0]).t-1].short}</div><h1 style="margin:6px 0">${ids.length} ${ids.length>1?w("stars"):w("star")} ${GAME?"fading":"due for review"}</h1>
  ${GAME?relight(ids,false):""}
  <ul class="ptl">${ids.map(st).map(s=>`<li>${stIcon(stageOf(s),26,true)}<span class="grow"><b>${esc(s.n)}</b><br><span class="small mut">Due since ${day(nextOf(s))} · ${s.pts.join(", ")}</span></span></li>`).join("")}</ul>
  <div class="row wrap" style="margin-top:14px"><button class="main" id="qStart">Start · ${qs.length} questions</button><span class="small mut">About 5 minutes, from memory.</span></div></div></div>`;
 if(Q.step<qs.length){const q=qs[Q.step],done=Q.picked!=null;return `<div class="qwrap"><div class="row"><span class="kick grow">Question ${Q.step+1} of ${qs.length} · ${esc(starOfPt(q.id).n)}</span><a class="small" href="#bridge">Save and stop</a></div>
  <div class="qprog" aria-hidden="true">${qs.map((_,k)=>`<i class="${k<Q.step?(Q.ans[k]?"ok":"no"):k===Q.step?"on":""}"></i>`).join("")}</div>
  <div class="panel"><h2 style="font-size:1.3rem" id="qText">${esc(q.q)}</h2><div role="group" aria-labelledby="qText">${q.o.map((o,k)=>`<button class="opt ${done?(k===q.a?"right":k===Q.picked?"wrong":""):""}" data-o="${k}" ${done?"disabled":""}><span class="k" aria-hidden="true">${"ABCD"[k]}</span><span class="grow">${esc(o)}</span>${done&&k===q.a?ic("check",20):done&&k===Q.picked?ic("close",20):""}</button>`).join("")}</div>
  ${done?`<div class="fb ${Q.picked===q.a?"good":"bad"}" role="status"><b>${Q.picked===q.a?"✓ Right.":"✗ Not this time."}</b> ${esc(q.e)}</div><button class="main" id="qNext" style="margin-top:12px">${Q.step===qs.length-1?"See what happened":"Next question"}</button>`:""}</div></div>`}
 const ok=ids.filter(id=>qs.every((q,k)=>starOfPt(q.id).id!==id||Q.ans[k]));
 return `<div class="qwrap"><div class="panel"><div class="kick">${Q.ans.filter(Boolean).length} of ${qs.length} right</div><h1 style="margin:6px 0">${ok.length===ids.length?(GAME?"Shining again":"All reviewed"):ok.length?"Partly done":"Not this time"}</h1>
  ${GAME?relight(ok.length?ok:ids,false):""}
  <ul class="ptl">${ids.map(st).map(s=>{const g=ok.includes(s.id);return `<li>${stIcon(stageOf(s),26,!g)}<span class="grow"><b>${esc(s.n)}</b> ${g?("reviewed"):(GAME?"still fading":"still due")}<br><span class="small mut">${g?"Next review "+day(30)+" (the gap grew to 30 days)":"Back on your list tomorrow, with a hint first"}</span></span></li>`}).join("")}</ul>
  <div class="row wrap" style="margin-top:14px"><a class="btn main" href="#bridge">Back home</a><button id="qAgain">Try the demo again</button></div></div></div>`};

/* Simulations */
V.sims=()=>`<div class="vhead"><h1>Simulations</h1>${info("sim")}</div>${helpBox("sim",`Your best attempt on each thread counts, so nothing is lost. 6 or 7 out of 10 = ${SN()[1]}, 8 or 9 = ${SN()[2]}, 10 = ${SN()[3]}. ${GAME?"Every thread at Protostar or better unlocks the sim's story; every thread at Bright unlocks its instrument.":""}`)}
 <div class="cards">${SIMS.map(s=>{const locked=fog(s.t),story=simStory(s),mast=simMaster(s);return `<article class="card ${locked?"lock":""}"><div class="art" style="background-image:url(img/${s.img}.jpg)"><span class="tag chip" style="min-height:30px;color:${R[s.t-1].hue}">${R[s.t-1].short}</span></div><div class="body">
  <div class="row"><h3 class="grow">${esc(s.n)}</h3>${s.real?'<span class="chip" style="min-height:30px" title="One of your real Physics Labs">Real lab</span>':""}</div>
  ${locked?`<p class="small mut">${ic("lock",18)} Opens with ${R[s.t-1].short}.</p>`:`<div>${s.th.map(x=>`<div class="thread"><span>${esc(x.s.n)}</span><span class="stg small">${stIcon(simStage(x.best),20)}${x.best==null?"Not tried":x.best+"/10"}</span></div>`).join("")}</div>
  ${GAME?`<div class="unl ${story?"got":""}">${ic("book",20)}<span class="grow">${story?"<b>Story unlocked</b>":"Story · every thread at Protostar"}</span>${story?ic("check",18):ic("lock",18)}</div>
  <div class="unl ${mast?"got":""}">${ic(s.ins?INS[s.ins].ic:"gem",20)}<span class="grow">${mast?`<b>${s.ins?INS[s.ins].n:"Free mode"} unlocked</b>`:`${s.ins?INS[s.ins].n:"Free mode"} · every thread on the main sequence`}</span>${mast?ic("check",18):ic("lock",18)}</div>`:""}`}
  ${s.real&&!locked?`<a class="btn main" href="#lab">${s.th.some(x=>x.best!=null)?"Play again":"Start"}</a>`:`<button ${locked?"disabled":""} data-demo="${esc(s.n)}">${locked?"Locked":s.th.some(x=>x.best!=null)?"Play again":"Start"}</button>`}</div></article>`}).join("")}</div>`;

/* Core skills + tool chest */
V.skills=()=>`<div class="vhead"><h1>Core skills</h1></div>
 <div class="grid"><section class="panel s8"><div class="phead"><h2>Your skills</h2>${info("sk")}</div>${helpBox("sk","These skills are used in every topic. Questions that use them count here as well as on their own star.")}
 ${SK.map(k=>`<div class="armrw">${stIcon(skStage(k.v),30)}<span class="grow"><b>${k.n}</b> <span class="small mut">· ${SN()[skStage(k.v)]}</span><br><span class="small mut">${k.d}</span>${bar(k.v,100)}</span><b>${k.v}%</b><a class="btn" href="#drill-${k.k}">Practise</a></div>`).join("")}</section>
 <section class="panel s4"><div class="phead"><h2>${GAME?"Tool chest":"Tools"}</h2></div><p class="small mut">Open during any task from the top bar.</p>
  ${[["calc","Calculator","4PH1 functions only"],["paper","Equation sheet","The one you get in the exam"],["book","Keywords","Definitions in plain words"]].map(([i,n,d],k)=>`<button class="todo" style="width:100%;margin-top:10px;justify-content:flex-start;text-align:left" data-tool="${k}"><span class="ico">${ic(i)}</span><span class="grow"><b>${n}</b><br><span class="small mut">${d}</span></span></button>`).join("")}</section></div>`;

/* Past papers */
V.missions=()=>`<div class="vhead"><h1>Past papers</h1>${info("pp")}</div>${helpBox("pp","Real exam questions, grouped into short sets by topic. Every part comes with the diagram or data it needs. Past papers count ×2 towards your stars. Behind school sign-in only. The names and marks here are made up; three sets work in this demo.")}
 <section class="panel" style="margin-bottom:14px"><div class="phead"><h2>Marked by your teacher</h2><span class="small mut">Exams count ×3</span></div>
  <ul class="ptl"><li>${ic("paper")}<span class="grow"><b>November mock · Paper 1P</b><br><span class="small mut">${day(-18)}</span></span><b>68/110</b></li><li>${ic("paper")}<span class="grow"><b>Waves topic test</b><br><span class="small mut">${day(-41)}</span></span><b>41/50</b></li></ul></section>
 <div class="cards">${MIS.map(m=>{const locked=fog(m.t),demo=PAPERS.findIndex(x=>x.n===m.n);return `<article class="card ${locked?"lock":""}"><div class="art" style="background-image:url(img/${R[m.t-1].img}.jpg);height:96px"><span class="tag chip" style="min-height:30px;color:${R[m.t-1].hue}">${R[m.t-1].short}</span></div><div class="body"><h3>${esc(m.n)}</h3><span class="small mut">${m.parts}</span>
  <p class="small">${locked?`${ic("lock",18)} Opens with this topic`:m.st==="new"?"○ Not tried yet":m.st==="retry"?`<span class="due">↻ Best ${m.best}: worth another go</span>`:`✓ Best ${m.best}`}</p>
  ${locked?`<button disabled>Locked</button>`:demo>=0?`<a class="btn" href="#paper-${demo}">${m.st==="new"?"Start":"Try again"}</a>`:`<button data-demo="the set ${esc(m.n)}">${m.st==="new"?"Start":"Try again"}</button>`}</div></article>`}).join("")}</div>`;

/* Observatory: the rewards room (story mode only) */
let OBS="album",ASET="All";
V.observatory=()=>{const A=album(),got=A.filter(a=>a.got).length,L=lit(),open=L>=17,books=R.filter((r,i)=>armFull(i+1)).length,pl=R.map((r,i)=>armFull(i+1));
 const sets=["All","Discoveries","Launch pad","Telescope eyes","Probe postcards","Secret finds","Milestones","Voices","Did you know?"];
 const glass=[[23.4,62],[31.2,62],[39.1,61],[47.3,61],[55.4,61],[63.5,62],[71.4,62],[79.3,62]];
 const tabs=[["album","Album",`${got} / 86`],["books","Bookshelf",`${books} / 8`],["plinths","Plinths",`${pl.filter(Boolean).length} / 8`],["ach","Achievements",`${ACH.filter(achGot).length} / ${ACH.length}`],["ins","Instruments",`${Object.keys(INS).filter(insGot).length} / 4`]];
 let body="";
 if(OBS==="album"){const L2=A.filter(a=>ASET==="All"||a.set===ASET);body=`<div class="chips" role="group" aria-label="Set" style="margin-bottom:14px">${sets.map(x=>{const xs=A.filter(a=>x==="All"||a.set===x);return `<button class="chip" data-aset="${x}" aria-pressed="${ASET===x}">${x} ${xs.filter(a=>a.got).length}/${xs.length}</button>`}).join("")}</div><div class="album">${L2.map(slot).join("")}</div>`}
 if(OBS==="books")body=`<div class="shelf">${BOOKS.map(({t,a,cover},i)=>i<books?`<button class="book spine" data-book="${i}" title="${esc(t)}" aria-label="${esc(t)} by ${esc(a)}"><img src="img/books/spines/${cover}" alt=""></button>`:`<button class="book lock" data-book="${i}" aria-label="Book ${i+1}: locked">${i===books?"Next":"?"}</button>`).join("")}</div>
  <div class="grid" style="margin-top:28px">${BOOKS.map(({t,a},i)=>`<div class="s3 plinth ${i<books?"got":""}"><span style="color:${i<books?"var(--acc-gold)":"var(--dim)"}">${ic("book",34)}</span><span class="grow"><b>${i<books?esc(t):"Book "+(i+1)}</b><br><span class="small mut">${i<books?esc(a):i===books?`Complete your next arm`:"Locked"}</span></span></div>`).join("")}</div>`;
 if(OBS==="plinths")body=`<div class="plinths">${ARTE.map(([n,d],i)=>{const b=starsT(i+1).filter(isBright).length,tot=starsT(i+1).length;return `<div class="plinth ${pl[i]?"got":""}"><span class="gl">${pl[i]?ic("check",22):"?"}</span><span class="grow"><b>${esc(n)}</b><br><span class="small mut">${pl[i]?esc(d):`Every ${R[i].short} star on the main sequence · ${b} of ${tot}`}</span>${pl[i]?"":bar(b,tot,"var(--acc-gold)")}</span></div>`}).join("")}</div>`;
 if(OBS==="ach")body=`<div class="ach">${ACH.map(a=>{const [h,n]=a[2](),g=h>=n;return `<div class="achi ${g?"":"lock"}"><span class="medal">${g?ic("check",22):ic("lock",20)}</span><span class="grow"><b>${a[0]}</b><br><span class="small mut">${a[1]}</span>${g?`<br><span class="small" style="color:var(--acc-gold)">Card: ${esc(a[3])}</span>`:bar(h,n,"var(--info)")}</span>${g?"":`<span class="small mut">${h}/${n}</span>`}</div>`}).join("")}</div>`;
 if(OBS==="ins")body=`<div class="ach">${Object.keys(INS).map(k=>{const x=INS[k],g=insGot(k);return `<div class="achi ${g?"":"lock"}"><span class="medal">${ic(x.ic,22)}</span><span class="grow"><b>${x.n}</b>${g?' <span class="small" style="color:var(--acc-gold)">· yours</span>':""}<br><span class="small mut">${g?x.d:x.how}</span></span></div>`}).join("")}</div><p class="small mut" style="margin-top:12px">Instruments work only on real objects: your discoveries and distant galaxies, never on revision stars.</p>`;
 return `<div class="vhead"><h1>Observatory</h1><span class="pill">${got} of 102 collected</span></div>
 <figure class="obs" style="margin:0 0 16px"><img src="img/observatory.jpg" alt="The observatory: a glass dome, eight plinths, a bookcase and a tool chest">
  <div class="dome ${open?"open":""}"><div class="shut"></div></div>
  ${glass.map(([x,y],i)=>`<span class="glass ${pl[i]?"got":""}" style="left:${x-2.6}%;top:${y-4.5}%"></span>`).join("")}
  <button class="hot" data-obs="album" style="left:34%;top:8%;width:32%;height:30%"><span>${open?"The dome is open":"Dome opens at 25% lit"}</span></button>
  <button class="hot" data-obs="plinths" style="left:20%;top:56%;width:62%;height:26%"><span>Plinths · ${pl.filter(Boolean).length} of 8</span></button>
  <button class="hot" data-obs="books" style="left:84%;top:18%;width:15%;height:55%"><span>Bookshelf · ${books} of 8</span></button>
  <button class="hot" data-obs="ins" style="left:2%;top:70%;width:18%;height:26%"><span>Tool chest</span></button>
 </figure>
 <div class="seg otabs" role="tablist" aria-label="Collection" style="margin-bottom:16px;display:flex">${tabs.map(([k,n,c])=>`<button role="tab" data-obs="${k}" aria-selected="${OBS===k}" style="flex:1;white-space:nowrap">${n} <span class="small mut" style="margin-left:4px">${c}</span></button>`).join("")}</div>
 ${body}`};
function slot(a){const no=String(a.no).padStart(2,"0");
 if(a.got)return `<button class="slot got ${a.fin==="rare"?"rare":a.fin==="gold"?"gold":""}" data-card="${a.no}" aria-label="Card ${no}: ${esc(a.n)}"><span class="no">${no}</span>${a.q?`<span class="qface">“${esc(a.q.length>90?a.q.slice(0,88)+"…":a.q)}”<span style="font:700 var(--fs-cap) var(--font-body);font-style:normal;margin-top:6px;color:var(--mut)">${esc(a.n)}</span></span>`:`<span class="face" style="${a.img?`background-image:url(${a.img});${a.contain?"background-size:contain;background-repeat:no-repeat":""}`:""}">${a.img?"":`<span style="position:absolute;inset:0;display:grid;place-items:center;color:var(--acc-${a.fin==="gold"?"gold":a.fin==="rare"?"rare":"silver"})">${ic(a.ic||"gem",44)}</span>`}<b>${esc(a.set==="Did you know?"?"Did you know?":a.n)}</b></span>`}</button>`;
 if(a.secret)return `<button class="slot secret" data-card="${a.no}" aria-label="Card ${no}: a secret find"><span class="no">??</span><span class="sil">?</span><b>Secret find</b></button>`;
 return `<button class="slot" data-card="${a.no}" title="${esc(a.need)}" aria-label="Card ${no}: ${esc(a.n)}, locked. ${esc(a.need)}"><span class="no">${no}</span>${a.img&&a.contain?`<span class="sil" style="background-image:url(${a.img})"></span>`:`<span class="sil" style="filter:none;display:grid;place-items:center;color:var(--dim)">${ic(a.ic||"gem",34)}</span>`}<b>${esc(a.set==="Did you know?"?"Did you know?":a.set==="Voices"?"Voice":a.n)}</b>${a.prog?bar(a.prog[0],a.prog[1],"var(--main)"):""}</button>`}
function cardModal(no){const a=album().find(x=>x.no===+no);if(!a)return;const fin=a.fin==="gold"?"gold":a.fin==="rare"?"rare":"";
 if(!a.got){openModal(a.secret?"Secret find":esc(a.n),`<div class="row" style="gap:20px;align-items:flex-start"><div class="slot" style="width:150px;flex:none;cursor:default">${a.img&&a.contain&&!a.secret?`<span class="sil" style="background-image:url(${a.img})"></span>`:`<span class="sil" style="filter:none;display:grid;place-items:center;color:var(--dim)">${a.secret?"?":ic(a.ic||"gem",40)}</span>`}</div><div class="grow"><div class="kick">${esc(a.set)} · ${a.secret?"??":String(a.no).padStart(2,"0")} / 86</div><h2 style="margin:6px 0 10px">${a.secret?"Turns up after strong results":"How to earn it"}</h2><p>${a.secret?"Secret finds only appear after a strong result (80% or more) or a review that brings back a fading star, and they glint somewhere unexpected on the map.":esc(a.need)}</p>${a.prog?`<p class="small mut">${a.prog[0]} of ${a.prog[1]}</p>${bar(a.prog[0],a.prog[1],"var(--main)")}`:""}${a.go?`<a class="btn main" href="${a.go}" style="margin-top:14px">Go there</a>`:""}</div></div>`);return}
 openModal(esc(a.n),`<div class="cardv"><div class="cc"><div class="ccin" id="ccin" tabindex="0" role="button" aria-label="Turn the card over">
  <div class="cface ${fin}"><div class="in"><div class="pic ${a.contain?"contain":""}" style="${a.img?`background-image:url(${a.img})`:""}">${a.img?"":a.q?`<div class="qface" style="inset:0;border-radius:0;font-size:1.05rem">“${esc(a.q)}”</div>`:`<span style="position:absolute;inset:0;display:grid;place-items:center;color:var(--acc-${fin||"silver"})">${ic(a.ic||"gem",96)}</span>`}<span class="set" style="color:var(--acc-${fin||"silver"})">${esc(a.set)}</span><span class="num">${String(a.no).padStart(2,"0")} / 86</span></div><div class="tx"><span class="kick" style="color:var(--acc-${fin||"silver"})">${fin==="gold"?"Legendary":fin==="rare"?"Rare":"Common"}</span><b>${esc(a.n)}</b></div></div><span class="foil"></span></div>
  <div class="cface back ${fin}"><div class="in"><b style="font:800 1.1rem var(--font-head)">${esc(a.n)}</b><p>${esc(a.story)}</p>${a.img?'<p class="cap" style="margin-top:auto">Mock-up art. The real build uses real photos and scans.</p>':'<p class="cap" style="margin-top:auto">Art still to come.</p>'}</div></div></div></div>
  <div><div class="kick" style="color:var(--acc-${fin||"silver"})">${esc(a.set)} · ${String(a.no).padStart(2,"0")} / 86</div><h2 style="margin:6px 0 10px">${esc(a.n)}</h2><p>${esc(a.story)}</p><button class="quiet" id="flip" style="margin-top:14px">${ic("undo",20)}Turn over</button></div></div>`);
 const c=$("#ccin"),fl=()=>c.classList.toggle("flip");$("#flip").onclick=fl;c.onclick=fl;c.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();fl()}};
 if(!document.body.classList.contains("rm")){c.onpointermove=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.classList.add("live");c.style.setProperty("--ry",((x-.5)*16)+"deg");c.style.setProperty("--rx",((.5-y)*14)+"deg");c.style.setProperty("--mx",x*100+"%");c.style.setProperty("--my",y*100+"%")};c.onpointerleave=()=>{c.classList.remove("live");c.style.setProperty("--rx","0deg");c.style.setProperty("--ry","0deg")}}}

/* Settings */
V.settings=()=>{const rm=document.body.classList.contains("rm"),big=document.body.classList.contains("big");const swc=(id,on,l,d)=>`<div class="armrw"><span class="grow"><b>${l}</b>${d?`<br><span class="small mut">${d}</span>`:""}</span><button class="switch" role="switch" id="${id}" aria-checked="${on}" aria-label="${l}"><span class="tr"></span><span class="on-off">${on?"On":"Off"}</span></button></div>`;
 return `<div class="vhead"><h1>Settings</h1></div><div class="grid">
 <section class="panel s6"><h2>What you see</h2>
  ${swc("setGame",GAME,"Story mode","The galaxy, discoveries and the Observatory. Your results are the same either way.")}
  <div class="armrw"><span class="grow"><b>Which topics are open</b></span><div class="seg" role="group" aria-label="Which topics are open"><button data-open="class" aria-pressed="${!OPENALL}">As my class goes</button><button data-open="all" aria-pressed="${OPENALL}">Everything</button></div></div>
  ${swc("setWord",WORD==="official","Official spec wording first","")}</section>
 <section class="panel s6"><h2>Comfort</h2>${swc("setRm",rm,"Reduce motion","Also follows your device setting.")}${swc("setBig",big,"Larger text","")}</section>
 <section class="panel s12"><h2>Your data</h2><p class="mut">Your teacher can see your results and ratings so they can help. Other students never see them. Nothing is ranked.</p>
  <div class="row wrap" style="margin-top:12px"><button id="demoExport">${ic("export",20)}Download my data</button><button id="demoReset">${ic("undo",20)}Reset this demo</button><span class="small mut" id="resetNote"></span></div></section></div>`};

/* Teacher (demo) */
V.teacher=()=>{const rnd=(()=>{let x=9;return()=>{x=(x*16807)%2147483647;return(x-1)/2147483646}})();
 const help=[["Student 07","9 key ideas overdue, no results for 12 days","warn"],["Student 15","Rated 4 or 5 on 6 key ideas where results are under 40%","conf"],["Student 03","Graphs skill at 22%","skills"],["Student 21","Strong results but rates most key ideas 1 or 2","conf"]];
 return `<div class="demo">Teacher-only view (demo). Students never see this page. Names are made up.</div><div class="vhead"><h1>Class 10B · Physics</h1><span class="pill">24 students · week 12</span></div>
 <div class="grid"><section class="panel s4"><h2>This week</h2><div class="statgrid" style="grid-template-columns:1fr 1fr;margin-top:12px"><div class="stat"><div class="v">19/24</div><div class="small mut">met the weekly target</div></div><div class="stat"><div class="v">412</div><div class="small mut">marked results</div></div><div class="stat"><div class="v">63</div><div class="small mut">reviews passed</div></div><div class="stat"><div class="v due">5</div><div class="small mut">with 5+ overdue</div></div></div></section>
 <section class="panel s8"><h2>Might need a word</h2><ul class="ptl" style="margin-top:8px">${help.map(h=>`<li>${ic(h[2])}<span class="grow"><b>${h[0]}</b><br><span class="small mut">${h[1]}</span></span><button data-demo="${h[0]}'s dashboard">Open</button></li>`).join("")}</ul></section>
 <section class="panel s12"><h2>Teaching timeline · 10B</h2>${R.map((r,i)=>{const t=i+1,T=TEACH[t];return `<div class="trow"><b>${r.n}</b>${teachTag(t)}<label class="btn datebtn quiet"><span class="small mut">Lessons start</span><span>${T.s!=null?day(T.s):"Not set"}</span><input type="date" data-teach="${t}" data-k="s" value="${isoOf(T.s)}" aria-label="${r.short}: lessons start"></label><label class="btn datebtn quiet"><span class="small mut">Unit complete</span><span>${T.d!=null?day(T.d):"Not set"}</span><input type="date" data-teach="${t}" data-k="d" value="${isoOf(T.d)}" aria-label="${r.short}: unit complete"></label></div>`}).join("")}</section>
 <section class="panel s12"><div class="phead"><h2>Class average by key idea</h2><span class="row small" style="gap:14px">${[0,1,2,3].map(k=>`<span class="stg">${stIcon(k,18)}${["No results",`Under ${LITPCT}%`,`${LITPCT}% or more`,`${STRONG}% or more`][k]}</span>`).join("")}</span></div>
  ${R.map((r,i)=>`<div style="margin-top:12px"><div class="small"><b>${r.n}</b></div><div class="heat" style="margin-top:6px">${starsT(i+1).map(s=>{const v=r.fog?null:Math.max(15,Math.min(95,(evOfStar(s)||45)+Math.round((rnd()-.5)*30))),k=v==null?0:v>=STRONG?3:v>=LITPCT?2:1;return `<button data-heat="${esc(s.n)}: class average ${v==null?"no results yet":v+"%"}" title="${esc(s.n)}: ${v==null?"no results yet":v+"%"}" aria-label="${esc(s.n)}: ${v==null?"no results yet":v+"%"}">${stIcon(k,22)}</button>`}).join("")}</div></div>`).join("")}</section></div>`};
const isoOf=d=>{if(d==null)return "";const x=dOf(d);return `${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,"0")}-${String(x.getDate()).padStart(2,"0")}`};
const offOf=v=>v?Math.round((new Date(v+"T00:00:00")-TODAY)/864e5):null;
