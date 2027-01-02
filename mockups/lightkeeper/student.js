/* Cosmos demo students (window.LK_STUDENT). For the staff demo: try the site as one of four made-up students (and Ella, from the dashboard),
   and replay the key moments. Everything lives in this browser only (localStorage), so many people can use the
   public site at once without seeing each other's progress.

   Load it straight after stars.js (or on its own on pages without star data). It:
   - picks the student from ?student=new|evidence|discovering|halfway|ready (remembered as lk-student);
   - choosing a student WIPES every saved lk-* setting first, so a shared laptop never shows the last person's state;
   - rewrites the made-up evidence in data.js (LK.points) so every page agrees on which stars are lit, Bright or fading;
   - writes the student's profile (name, class, target grade) for profile.js;
   - tells home-7.html whether the student has launched (adds launched=1 to the address before the page reads it);
   - gives rocket.html the parts built and the fuel (LK_STUDENT.rocket);
   - draws the small Demo tab (right edge) with the student picker, "Show me" moments, Story mode and Reset.
   No real student data, ever. */
(function(){
"use strict";
/* signed in through the school hub: live.js brings the student's own saved progress, so the demo student stops here */
try{let w=window;for(;;){if(w.name==="cosmos-frame"){document.write('<script src="'+document.currentScript.src.replace(/student\.js.*$/,"live.js")+'"><\/script>');return}if(w.parent===w)break;w=w.parent;void w.document}}catch(e){}
const SRC=document.currentScript&&document.currentScript.src.replace(/[?#].*$/,""),Q=location.search,TOP=(()=>{try{return window.top===window}catch(e){return false}})(),
 /* SHOWN = the page itself, by itself or inside the one menu (mockups/frame), and not a galaxy or chart drawn within another page */
 SHOWN=TOP||(()=>{try{return !!window.parent.COSMOS_FRAME}catch(e){return false}})();
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const getJ=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};

/* Each topic's stars (all 81, Physics-only included, in LK_STARS_ALL order), in order out from the core: 0 not started, 1 Protostar (tried), 2 Young (lit), 3 Bright,
   f = Young but fading, F = Bright but fading. Topics: 1 Forces, 2 Electricity, 3 Waves, 4 Energy, 5 Solids liquids gases,
   6 Magnetism, 7 Radioactivity, 8 Astrophysics (16, 12, 10, 8, 10, 8, 8, 9 stars; 12, 9, 8, 7, 8, 6, 8, 6 on Double Award). */
const ALLPARTS=["1","2","3","4","5","6","7","8","9","10","11","12","13","14","15"];
const STUDENTS={
 new:{name:"Sam",cls:"10B",target:null,label:"Brand new",when:"First visit",
  blurb:"Opening quote, welcome, choose a target grade. Empty star chart, bare launch pad.",
  stars:["0000000000000000","000000000000","0000000000","00000000","0000000000","00000000","00000000","000000000"],parts:[],days:[0,0],rated:false,mk:[0,0,0,0]},
 discovering:{name:"Chloe",cls:"10B",target:6,label:"Discovering",when:"Term 1",
  blurb:"Four topics fully lit, one star fading. Rocket over half built. Still on Earth.",
  /* the same stars as Chloe on the student dashboard (mockups/student/demo.js), so the Story switch shows one student */
  stars:["2233222322223F22","322232223222","2223222232","22100000","0000000000","00000000","33323332","000000000"],parts:["1","2","3","4","5","6","7","9","11"],days:[60,80],rated:true,mk:[2,0,1,0]},
 evidence:{name:"Ella",route:"4SD0",cls:"10B",target:5,label:"Just started",when:"First week",
  blurb:"First stars started in Forces and Electricity. Rocket just begun. On Earth.",
  /* the same stars as Ella on the student dashboard */
  stars:["2110000000000000","100000000000","0000000000","00000000","0000000000","00000000","00000000","000000000"],parts:["1","2"],days:[0,0],rated:false,mk:[0,0,0,0]},
 halfway:{name:"Leo",cls:"10B",target:7,label:"Halfway",when:"Launched",
  blurb:"On board the ship. Every Forces star lit, so the shutters have opened on the colour galaxy.",
  /* the same stars as Leo on the student dashboard (mockups/student/demo.js), so the Story switch shows one student */
  stars:["3322232223223F22","322221100000","0000000000","22310000","0000000000","00000000","3FF23322","000000000"],parts:ALLPARTS,launched:true,shutters:true,drive:0,days:[20,80],rated:true,mk:[2,1,1,1]},
 ready:{name:"Maya",cls:"10B",target:8,label:"Exam-ready",when:"Spring term",
  blurb:"Nearly every star main-sequence, seven topics finished, drives taking the ship deeper.",
  stars:["3333333333333333","333333333333","33333F3232","33333333","3333322F22","33333333","33333333","333221100"],parts:ALLPARTS,launched:true,shutters:true,drive:3,days:[3,80],rated:true,mk:[3,3,2,3],core:"333333333333323"}};
/* God mode (John, 28 Dec): the student set by the panel in the one menu (mockups/frame/god.js), from the settings that student/demo.js describes. The five above never change */
const GOD=getJ("cs-god-set",null),OLD={sam:"new",chloe:"discovering",ella:"evidence",leo:"halfway",maya:"ready"};
{const g=GOD&&Array.isArray(GOD.topics)&&OLD[GOD.like]?GOD:null,from=STUDENTS[g?OLD[g.like]:"halfway"],stars=g?(g.now||g.topics.map(t=>t[0])):from.stars,core=((g?g.core:from.core)||"").replace(/F/g,"3").padEnd(15,"0"),
  /* the core stars of each skill, as in skill-stars.js; 1 = one lit, 2 = all lit, 3 = all main-sequence, as story-live.js */
  mk=[[0,1,2,3,4,5],[6,7,8,9],[12,13],[10,11,14]].map(l=>{const n=k=>l.filter(i=>+core[i]>=k).length;return n(3)===l.length?3:n(2)===l.length?2:n(2)?1:0}),
  whole=(row,t)=>{const on=(window.LK_STARS_ALL||[]).filter(s=>s.t===t),r=get("lk-route")||"4PH1";return row.split("").every((c,j)=>c>="2"||on[j]&&on[j].route&&on[j].route!==r)},launched=g?!!g.launched:true;
 STUDENTS.god={...from,label:"God mode",when:"",blurb:"",target:g?g.target:from.target,stars,parts:g?g.parts:ALLPARTS,off:g&&g.off||[],launched,shutters:launched&&stars.some((r,i)=>whole(r,i+1)),
  drive:!launched||mk[0]<2?0:mk[1]<2?1:mk[2]<2||mk[3]<2?2:core==="3".repeat(15)?4:3,rated:g?g.topics.every(t=>t[3].some(Boolean)):from.rated,conf:g?g.topics.map(t=>t[3]):null,coreFade:!!g&&/F/.test(g.core||""),marks:g?g.topics.map(t=>t[1]&&/[1-3]/.test(t[0])?t[1][0]:null):null,mk,core,
  like:!/[^0]/.test(stars.join(""))?"new":g&&g.like==="sam"?"evidence":OLD[g?g.like:"leo"]}}
/* the four on the front page and the Demo tab; Ella (evidence) is only opened by the student dashboard's Story switch */
const ORDER=["new","discovering","halfway","ready"];

/* ---- which student ---- */
const qs=(Q.match(/[?&]student=(\w+)/)||[])[1];
let ID=get("lk-student");
/* work saved by another page of the one menu while this one waits out of sight (ratings, a mind map, a lesson): the menu loads this page again as it comes back (frame.js, show) */
addEventListener("storage",e=>{if(e.oldValue!==e.newValue&&/^(cs-(sam|ella|chloe|leo|maya|god)|lk-(used|rate5|learned|profile|.+-results))$/.test(e.key||""))window.LK_STALE=true});
function wipe(){try{Object.keys(localStorage).filter(k=>k.indexOf("lk-")===0).forEach(k=>localStorage.removeItem(k))}catch(e){}}
/* the student view (mockups/student) opens these pages for its own student, marked by who: their extra time comes with them */
function choose(id){const s=STUDENTS[id],plain=self!==top&&get("lk-game")==="off",was=getJ("lk-profile",{}),papers=getJ("lk-papers",null);if(!s)return;wipe();if(papers)set("lk-papers",JSON.stringify(papers));set("lk-student",id);set("lk-student-mod","{}");set("lk-game",plain?"off":"on");   // inside the one menu, story off stays off
 
 set("lk-profile",JSON.stringify({name:s.name,cls:s.cls,board:"edexcel",target:s.target,extra:!!(was.who&&was.extra),...(was.who?{who:was.who,extraPct:was.extraPct}:{})}));set("lk-route",s.route||"4PH1")}
if(qs&&(STUDENTS[qs]||qs==="none")){if(qs==="none"){wipe()}else if(qs!==ID)choose(qs);ID=get("lk-student");
 /* from the student dashboard: keep its course (4PH1/4SD0) and which student it was (as=), also when the same student comes back */
 if(qs!=="none"){const cm=Q.match(/[?&]course=(4PH1|4SD0)/),am=Q.match(/[?&]as=(\w+)/);if(cm)set("lk-route",cm[1]);if(am)set("lk-as",am[1])}   // the same student again keeps their work (links from the student site carry student= every time)

 if(TOP)history.replaceState(null,"",location.pathname+Q.replace(/([?&])student=\w+&?/,"$1").replace(/[?&]$/,"")+location.hash)}
/* LIKE = whose made-up extras to use (labs tried, exam practice): their own, or in God mode those of the student it was copied from */
const S=STUDENTS[ID]||null,LIKE=S&&S.like||ID,MOD=getJ("lk-student-mod",{});
/* ?lit=1,7: a preview in this tab only, as if just those topics had every star lit and nothing else (John, 1 Jan: the first opening as a student who has only just reached it). Nothing is saved */
/* ?lit=all: every star at Main-sequence, the fully lit galaxy the first opening gives a glimpse of */
{const lm=Q.match(/[?&]lit=(all|[1-8](?:,[1-8])*)/);if(S&&lm){const all=lm[1]==="all",ts=all?[]:lm[1].split(",").map(Number);S.stars=S.stars.map((r,i)=>r.replace(/./g,all?"3":ts.includes(i+1)?"2":"0"))}}
/* quizzes and checks finished in this browser, which Home adds to the made-up counts */
const LOCALQ={n:0,week:0};
/* work done in this browser as this made-up student (Star checks and lab checks) moves its stars on, so Home and the rocket notice it (demo practice run, 30 Dec) */
if(S&&ID!=="god"&&window.CosmosStars){try{const rows={},J=window.LK_JOIN||(x=>x),ALL=window.LK_STARS_ALL||window.LK_STARS||[];
 Object.keys(localStorage).filter(k=>/^lk-[a-z]+-results$/.test(k)).forEach(k=>{const a=JSON.parse(J(localStorage.getItem(k)))||[];if(Array.isArray(a))a.forEach(r=>{if(r&&r.star)(rows[r.star]=rows[r.star]||[]).push(r)})});
 /* and quizzes and Star checks done on the dashboard as this same student (its own save, cs-<name>; 31 Dec: Home missed them) */
 {const as=get("lk-as"),me=as&&{sam:"new",chloe:"discovering",ella:"evidence",leo:"halfway",maya:"ready"}[as]===ID?getJ("cs-"+as,null):null;
  const wk=Date.now()-7*864e5;LOCALQ.n=0;LOCALQ.week=0;
  /* the dashboard's own made-up rows (ids d0, d1...) are already in the preset; only work done here is added */
  if(me&&Array.isArray(me.results))me.results.forEach(r=>{if(r&&r.star&&!/^d\d+$/.test(r.id||""))(rows[r.star]=rows[r.star]||[]).push(r)});
  const one=new Set();Object.values(rows).flat().forEach(r=>{const k=Math.round((r.sat||r.t||0)/1000)||Math.random();   /* one quiz = one time, however many stars it covered or wherever it was saved */if(/check|quiz|test/i.test(r.kind||"")&&!/lab/i.test(r.kind)&&!one.has(k)){one.add(k);LOCALQ.n++;if((r.t||r.sat||0)>wk)LOCALQ.week++}})}
 const tg=+(getJ("lk-profile",{}).target)||+S.target||6,now=Date.now(),pos={},c={};ALL.forEach(x=>{c[x.t]=c[x.t]||0;pos[x.id]=[x.t,c[x.t]++]});let st=null;
 Object.keys(rows).forEach(id=>{const g=CosmosStars.star(rows[id],tg,now).stage,p=pos[id];if(!p)return;const fd=/[fF]/.test((S.stars[p[0]-1]||"")[p[1]]||""),back=fd&&rows[id].some(r=>r.of>0&&!r.notes&&r.kind!=="Long answer"&&100*r.got>=80*r.of);/* a review at 80% relights a fading star (star-rules.js, review) */if(!g&&!back)return;st=st||S.stars.slice();const row=st[p[0]-1]||"",ch=row[p[1]]||"0",cur=ch==="f"?2:ch==="F"?3:+ch;if(g>cur||back)st[p[0]-1]=row.slice(0,p[1])+Math.max(g,cur)+row.slice(p[1]+1)});
 if(st)S.stars=st}catch(e){}}
/* a made-up student's name is always their own (a browser kept "Priya" from before 25 Dec while Home said Chloe, John 26 Dec) */
if(S&&!window.COSMOS_HUB){const pr=getJ("lk-profile",null);if(pr&&pr.name!==S.name){pr.name=S.name;set("lk-profile",JSON.stringify(pr))}}
const saveMod=()=>set("lk-student-mod",JSON.stringify(MOD));
const moment=(Q.match(/[?&]moment=(\w+)/)||[])[1]||null;

/* ---- star stages for this student (+ anything changed by a moment) ---- */
/* choosing a student sets their own course (Ella takes Double Award, the rest all 81 stars), whatever this browser was on before */
if(window.LK_STARS_ALL&&window.LK_ROUTE!==(get("lk-route")||"4PH1")&&!/[?&]route=/.test(Q)){window.LK_ROUTE=get("lk-route")||"4PH1";window.LK_STARS=window.LK_ROUTE_STARS?window.LK_ROUTE_STARS(window.LK_ROUTE):window.LK_STARS_ALL.filter(s=>!s.route||s.route===window.LK_ROUTE);if(window.LK&&LK.pointsAll)LK.points=window.LK_ROUTE==="4SD0"?LK.pointsAll.filter(p=>!p.route):LK.pointsAll}
const STARS=window.LK_STARS||null;
/* each star's place in its topic's string, counted over every star (LK_STARS_ALL), so the strings work on both routes; HID = positions this route doesn't show */
const JALL={},HID=new Set();{const c={};(window.LK_STARS_ALL||STARS||[]).forEach(s=>{c[s.t]=c[s.t]||0;const j=c[s.t]++;JALL[s.id]=j;if(STARS&&!STARS.includes(s))HID.add(s.t+":"+j)})}
const key=(t,j)=>t+":"+j;
function stageTJ(t,j){let c=S.stars[t-1][j]||"0",st=c==="f"?2:c==="F"?3:+c,fd=c==="f"||c==="F";
 const k=key(t,j);if((MOD.lit||[]).includes(k)&&st<2){st=2;fd=false}if((MOD.main||[]).includes(k)&&st<3){st=3;fd=false}if((MOD.fade||[]).includes(k)&&st>=2)fd=true;if((MOD.rescue||[]).includes(k))fd=false;return {st,fd}}
/* tot = stars on this route; ms = at main-sequence (a star that fades keeps the stage it reached) */
function counts(){let lit=0,fade=0,tot=0,ms=0;const tp=new Set();S.stars.forEach((row,i)=>{for(let j=0;j<row.length;j++){if(HID.has((i+1)+":"+j))continue;tot++;const x=stageTJ(i+1,j);if(x.st>=2){lit++;tp.add(i+1)}if(x.st>=3)ms++;if(x.fd)fade++}});return {lit,tp:tp.size,fade,tot,ms}}
const PRI=[7,1,2,3,4,6,5,8];
function pick(test){for(const t of PRI){const row=S.stars[t-1];for(let j=0;j<row.length;j++)if(!HID.has(t+":"+j)&&test(stageTJ(t,j)))return [t,j]}return null}

/* ---- moments that change the student (kept until Reset) ---- */
const API={students:STUDENTS,order:ORDER,id:ID,student:S,moment,mod:MOD,localQuiz:LOCALQ};
/* core skills (S1 Calculations, S2 Data and graphs, S3 Practical, S4 Exam technique): highest Mk reached, 0 to 3. They brighten the galaxy core (John, 16 Dec). */
/* the 15 core skill stars K1-K15 (0 not started to 3 main-sequence, as on the dashboard; Maya's are the dashboard's): the core ignites when all 15 are main-sequence (25 Dec) */
if(moment==="core"&&S){MOD.core=1;saveMod()}
API.core=S?(()=>{const k=MOD.core?"3".repeat(15):(S.core||"").padEnd(15,"0"),ms=k.split("").filter(c=>c==="3").length;return {mk:MOD.core?[3,3,3,3]:S.mk.slice(),stars:k,ms,fade:!MOD.core&&!!S.coreFade,level:ms/15}})():null;
if(S){
 API.launched=!!(S.launched||MOD.launched);API.shutters=!!(S.shutters||MOD.shutters);API.drive=S.drive||0;
 if(moment==="light"&&SHOWN){const p=pick(x=>x.st<2);if(p){const [t,j]=p;API.was=stageTJ(t,j).st;
  /* the first lit star on an arm finds that arm's plinth artefact (LK_RULES.artefact): its reveal follows the flare */
  let n=0;for(let k=0;k<S.stars[t-1].length;k++)if(!HID.has(key(t,k))&&stageTJ(t,k).st>=2)n++;if(!n)API.find=["hammer-feather","tesla-coil","galileo-telescope","heat-shield","depth-gauge","lodestone-compass","curie-notebook","golden-record"][t-1];
  (MOD.lit=MOD.lit||[]).push(key(t,j));saveMod();API.focus={t,j}}}
 if(moment==="fade"&&SHOWN){let p=pick(x=>x.st>=2&&!x.fd);if(!p){p=pick(x=>x.st<2);if(p)(MOD.lit=MOD.lit||[]).push(key(p[0],p[1]))}if(p){(MOD.fade=MOD.fade||[]).push(key(p[0],p[1]));saveMod();API.focus={t:p[0],j:p[1]}}}
 /* rescue: a Star check on a fading star brings it back (it flares on the map); with nothing fading, a star lights instead */
 /* finishing an arm: every star on it counts as lit, so its space image is earned (LK_RULES.image).
    mastering an arm: every star on it reaches Main-sequence, so its book is earned (LK_RULES.book) */
 if(moment==="arm"){const t=+((Q.match(/[?&]arm=(\d)/)||[])[1]||0);if(t&&S.stars[t-1]){const L=(MOD.lit=MOD.lit||[]);for(let j=0;j<S.stars[t-1].length;j++)if(!L.includes(key(t,j)))L.push(key(t,j));saveMod()}}
 if(moment==="master"){const t=+((Q.match(/[?&]arm=(\d)/)||[])[1]||0);if(t&&S.stars[t-1]){const L=(MOD.main=MOD.main||[]);for(let j=0;j<S.stars[t-1].length;j++)if(!L.includes(key(t,j)))L.push(key(t,j));saveMod()}}
 if(moment==="rescue"&&SHOWN){let p=pick(x=>x.fd);if(p){const [t,j]=p;API.was=Math.max(0,stageTJ(t,j).st-1);(MOD.rescue=MOD.rescue||[]).push(key(t,j));saveMod();API.focus={t,j}}
  else{p=pick(x=>x.st<2);if(p){const [t,j]=p;API.was=stageTJ(t,j).st;(MOD.lit=MOD.lit||[]).push(key(t,j));saveMod();API.focus={t,j}}}}
 const c=counts();API.counts=c;
 /* made-up results behind each star's stage, for the star pages' forgetting curve (CosmosStars.star in star-rules.js), within the
    student's time so far (AGE days). Protostar: 1 of 5. Igniting: 3 of 5. Main-sequence: 5 of 5, then a
    review (4 or 5 of 5) each time it was due, 1, 4, 11 and 41 days later, so it isn't due yet. Fading main-sequence: its last review never
    happened. Leo's and Maya's first main-sequence Radioactivity star was first passed 50 days ago, so it shows all four reviews.
    Igniting stars marked fading ("f") get igniting rows only: under the 22 Dec rule only main-sequence stars fade (guess, unconfirmed). */
 {const R=[],now=Date.now(),D=86400000,AGE={evidence:7,discovering:21,halfway:60,ready:150}[LIKE]||0,CUM=[1,4,11,41,131],
   h=x=>{let v=7;for(const c of x)v=(v*31+c.charCodeAt(0))%9973;return v},
   row=(id,ago,kind,got,of)=>R.push({id:id+"-"+R.length,t:now-ago*D,star:id,kind,got,of,auto:true});let long=LIKE!=="discovering"&&LIKE!=="evidence";
  (window.LK_STARS_ALL||[]).forEach(s=>{const j=JALL[s.id];if(j==null||HID.has(s.t+":"+j)||!AGE)return;const {st,fd}=stageTJ(s.t,j),k=h(s.id+ID);
   if(st===1)row(s.id,1+k%Math.min(20,AGE),"Star check",1,5);
   else if(st===2)row(s.id,1+k%AGE,"Star check",3,5);
   else if(st===3){let first=2+k%(AGE-2)+.5;if(long&&s.t===7&&!fd){first=50.5;long=false}
    let rv=CUM.filter(d=>d<first);if(fd){if(!rv.length)first=2.5,rv=[1];rv=rv.slice(0,-1)}
    row(s.id,first,"Star check",5,5);rv.forEach((d,i)=>row(s.id,first-d,"Star check",i%2?5:4,5))}});
  API.results=R}

 /* rocket parts (John, 26 Dec): one task builds one part, the first time it is done. The list is rocket-parts.js (LK_PARTS);
    the same key to part pairs are kept here for pages that don't load it. A page calls LK_STUDENT.used(key) when its task is done,
    or the work is found in what the student has saved. Opening a page never builds a part. */
 const USE_PART=window.LK_PARTS?Object.fromEntries(LK_PARTS.map(k=>[k.key,k.id])):{profile:"10",rate1:"7",learn:"8",star:"2",skill:"1",exam:"3",flash:"9",blurt:"13",long:"15",fix:"12",diag:"14",rateall:"4",main:"5",marks30:"6",paper:"11"};
 const FOUND=(()=>{const f=[];try{const pr=getJ("lk-profile",{}),rt=getJ("lk-rate5",{}),ST=window.LK_STARS||[];if(pr.target)f.push("profile");
  const rd=x=>rt[x.id]||x.pts&&x.pts.length&&x.pts.every(p=>rt[p]!=null);   /* lk-rate5 holds spec points (tools.js) */
  if(ST.length&&ST.every(rd))f.push("rateall");if([1,2,3,4,5,6,7,8].some(t=>{const a=ST.filter(x=>x.t===t);return a.length&&a.every(rd)}))f.push("rate1");
  let marks=0;Object.keys(localStorage).filter(k=>/^lk-.+-results$/.test(k)).forEach(k=>{const rows=getJ(k,[]);if(!Array.isArray(rows)||!rows.length)return;if(k==="lk-skills-results")f.push("skill");
   rows.forEach(r=>{if((r.kind==="Star check"||r.kind==="Lab check")&&r.got>0)f.push("star");if((r.kind==="Star check"||r.kind==="Lab check")&&r.of===10&&r.got>=9)f.push("main");
    if(r.kind==="Exam question"){f.push("exam");marks+=+r.got||0;if(r.of>=5)f.push("long")}if(r.kind==="Long answer"&&r.of>=5)f.push("long");if(r.kind==="Topic review")f.push("paper")})});if(marks>=30)f.push("marks30");
  /* tasks a page reported (LK_PART_DONE in rocket-parts.js) */
  f.push(...getJ("lk-used",[]));if(getJ("lk-learned",[]).length)f.push("learn");   // a lesson just finished in a simulation, before the dashboard has read it
  /* work done on the dashboard as this same student (its own save, cs-<name>) */
  const as=get("lk-as"),me=as&&{sam:"new",chloe:"discovering",ella:"evidence",leo:"halfway",maya:"ready",god:"god"}[as]===ID?getJ("cs-"+as,null):null;
  if(me){let m=0;(me.results||[]).forEach(r=>{const k=r.kind||"";if(/check$/i.test(k)&&r.got>0)f.push("star");if(/check$/i.test(k)&&r.of===10&&r.got>=9)f.push("main");
    if(k==="Exam question"){f.push("exam");m+=+r.got||0;if(r.of>=5)f.push("long")}if(/review|paper/i.test(k))f.push("paper");if(/diagnostic/i.test(k))f.push("diag")});if(m>=30)f.push("marks30");
   if(Object.keys(me.learned||{}).length)f.push("learn");
   /* a topic is dealt with when every key idea has a rating or, part-way through, is ticked "Not learnt yet"; "Topic not started" counts for every topic but not for one */
   const rt=me.ratings||{},sc=me.school||{},rated=t=>{const a=ST.filter(x=>x.t===t),o=sc[t]||{};return a.length&&a.every(x=>rt[x.id]||!o.to&&o.not&&o.not[x.id])};
   if([1,2,3,4,5,6,7,8].every(t=>sc[t]&&sc[t].none||rated(t)))f.push("rateall");if([1,2,3,4,5,6,7,8].some(t=>!(sc[t]&&sc[t].none)&&rated(t)))f.push("rate1")}
  }catch(e){}return f.map(k=>USE_PART[k])})();
 /* the made-up students' parts agree with what each has done (stars, ratings, labs and exam work as in LABBEST and exam below):
    Ella 4, Chloe 13 (no mind map and blurt, no topic review yet, so the demo can finish her rocket), Leo and Maya launched */
 const ON=(...ids)=>ids.includes(ID),LATER=ON("discovering","halfway","ready");
 const DID=Object.entries({profile:!!S.target,rate1:S.rated,learn:LATER||ON("evidence"),star:c.lit>0,skill:S.mk.some(m=>m>0)||/[1-3]/.test(S.core||""),exam:LATER||ON("evidence"),
  flash:LATER,blurt:ON("halfway","ready"),long:LATER,fix:LATER,diag:LATER,rateall:S.rated,main:/[3fF]/.test(S.stars.join("")),marks30:LATER,paper:ON("halfway","ready")}).filter(e=>e[1]).map(e=>USE_PART[e[0]]);
 const HAS=ID==="god"?S.parts:DID,OFF=S.off||[];
 API.rocket=API.launched?{p:ALLPARTS,lit:Math.max(c.lit,15)}:{p:[...new Set((MOD.parts||[]).concat(FOUND,HAS))].filter(x=>x&&!OFF.includes(x)),lit:c.lit};
 API.addPart=id=>{(MOD.parts=MOD.parts||[]).includes(id)||MOD.parts.push(id);saveMod()};
 API.used=k=>{const id=USE_PART[k];if(id)API.addPart(id)};
 API.setLaunched=()=>{MOD.launched=true;saveMod()};
 API.setShutters=()=>{MOD.launched=true;MOD.shutters=true;saveMod()};
}

/* ---- rewrite the made-up evidence so every page agrees ---- */
if(S&&window.LK&&STARS){
 const P=window.LK.points,byId={};P.forEach(p=>byId[p.id]=p);
 let h=2166136261;const rnd=s=>{h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return ((h>>>0)%1000)/1000};
 const seen={},done=new Set();const tj={},L={fade:[],proto:[],none:[],young:[],bright:[]};
 STARS.forEach(s=>{const j=JALL[s.id];const {st,fd}=stageTJ(s.t,j);seen[s.id]=st;(fd?L.fade:st===1?L.proto:st===0?L.none:st===2?L.young:L.bright).push(s);if(API.focus&&API.focus.t===s.t&&API.focus.j===j){API.focus.id=s.id;API.focus.n=s.n}
  s.pts.forEach(id=>{const p=byId[id];if(!p||done.has(id))return;done.add(id);const r=rnd(id+ID),[d0,d1]=S.days,own=S.conf?(v=>v?v>3?"g":v>2?"a":"r":null)(S.conf[s.t-1][j]):undefined;
   if(st===0){p.ev=null;p.n=0;p.h=[];p.r=own!==undefined?own:S.rated?"r":null;p.next=null;p.gap=null;return}
   const base=st===1?30:st===2?70:95,ev=Math.round(base+(r-.5)*8),n=st===1?1:st===2?2:3;
   p.ev=ev;p.n=n;p.h=[];for(let k=0;k<n;k++){const d=Math.round(d0+(d1-d0)*((k+1+r)/(n+1)));p.h.push([Math.min(d1,d),["quiz","exam","simulation"][(k+Math.floor(r*3))%3],Math.max(5,Math.min(100,ev+Math.round((rnd(id+k)-.5)*16)))])}
   p.r=own!==undefined?own:st===1?"r":st===2?"a":"g";p.gap=st===3?28:st===2?7:1;p.next=fd?-2:st===3?Math.round(8+r*20):st===2?Math.round(2+r*6):1})});
 /* points no star uses */
 P.forEach(p=>{if(!done.has(p.id)&&LIKE==="new"){p.ev=null;p.n=0;p.h=[];p.r=null;p.next=null}});
 /* ratings given in this browser (Tools, 1 to 5) show as the student's own (demo practice run, 30 Dec) */
 if(ID!=="god"){const rt=getJ("lk-rate5",{});P.forEach(p=>{const v=rt[p.id];if(v!=null)p.r=v>3?"g":v>2?"a":"r"})}
 /* simulation labs: none tried by a brand-new student; only Radioactivity so far for Discovering */
 /* one lab for each of the eight topics (all live, 25 Dec); each demo student's best score per lab, in topic order (null = not tried) */
 const LABBEST={new:[null,null,null,null,null,null,null,null],discovering:[null,null,null,null,null,null,8,null],evidence:[null,null,null,null,null,null,null,null],
  halfway:[7,null,null,null,null,null,9,null],ready:[10,10,10,10,10,10,10,10]}[LIKE]||[null,null,null,null,null,null,null,null];
 if(window.LK.sims&&!window.LK.sims.fixed){const real=["Forces","Electricity","Waves","Energy","Matter","Magnetism","Radioactivity","Astrophysics"].map((n,i)=>({n:n+" Lab",t:i+1,real:1,href:"sims/"+n.toLowerCase()+"-lab.html"}));window.LK.sims.length=0;window.LK.sims.push(...real);window.LK.sims.fixed=1}
 (window.LK.sims||[]).forEach(x=>{const b=LABBEST[x.t-1];x.best=b;x.tries=b==null?0:LIKE==="ready"?3:b>=9?2:1;x.last=b==null?null:LIKE==="discovering"||LIKE==="evidence"?3:LIKE==="ready"?2:6});
 if(LIKE==="new")(window.LK.missions||[]).forEach(m=>{m.got=null});

 /* Home's next steps, "Needs you" and core skills for this student (home.js and home-charts.js read LK_STUDENT.home) */
 const byPri=a=>a.slice().sort((x,y)=>PRI.indexOf(x.t)-PRI.indexOf(y.t)),F=byPri(L.fade),PR=byPri(L.proto),NO=byPri(L.none),BR=L.bright;
 const mk=(rule,o)=>Object.assign({rule,mins:5,kind:"Star check",btn:"Start the check",res:"Done"},o);
 let steps;
 if(LIKE==="new"){steps=[
  mk(1,{t:7,art:"img/disc/protostar-disc.png",mins:2,kind:"Confidence rating",story:["Rate your Radioactivity stars","How sure are you about each key idea?"],plain:["Rate your Radioactivity key ideas","How sure are you about each one?"],why:"Rating every star is the first step: it shows you and your teacher where to start.",btn:"Rate them",res:"8 rated",resS:"8 stars rated",resP:"8 key ideas rated"}),
  mk(2,{t:7,star:"S51",art:"img/disc/sun-like-star.png",mins:10,story:["Try your first Star check","Atoms and isotopes · 10 questions"],plain:["Try your first check","Atoms and isotopes · 10 questions"],why:"A first try, not a test. A good score lights your first star.",res:"6 of 10 correct",resS:"First star lit",resP:"First key idea getting there"}),
  mk(3,{t:0,skill:"calc",art:"img/disc/comet.png",mins:3,kind:"Set-up",story:["Find your equation sheet","The same list you get in the exam"],plain:["Find your equation sheet","The same list you get in the exam"],why:"Every equation you need is on Pearson's list, so you never have to memorise one.",btn:"Open it",res:"Opened",resS:"Rocket part built",resP:"Setup step done"})];
  /* steps already done in this browser drop out, and once a star is lit the next unlit star is offered (demo practice run, 30 Dec) */
  const rt=getJ("lk-rate5",{}),done7=STARS.filter(x=>x.t===7).every(x=>x.pts.every(p=>rt[p]!=null)),lit=counts().lit;
  steps=steps.filter(x=>!(x.kind==="Confidence rating"&&done7)&&!(x.star==="S51"&&lit));
  if(lit){const nx=pick(x=>x.st<2),ns=nx&&STARS.find(x=>x.t===nx[0]&&JALL[x.id]===nx[1]);if(ns)steps.unshift(mk(2,{t:ns.t,star:ns.id,art:"img/disc/sun-like-star.png",mins:10,story:["Light your next star",ns.n+" · 10 questions"],plain:["Try your next check",ns.n+" · 10 questions"],why:"A good score lights another star.",res:"6 of 10 correct",resS:"Star lit",resP:"Key idea getting there"}))}
  /* Home always has three: next, a topic still to rate */
  for(const t of PRI){if(steps.length>2)break;if(!STARS.filter(x=>x.t===t).every(x=>x.pts.every(p=>rt[p]!=null))){const nm=(window.LK_TOPIC_NAMES||{})[t]||(window.HK&&HK.TOPICS&&HK.TOPICS[t-1]&&HK.TOPICS[t-1].short)||["Forces","Electricity","Waves","Energy","Matter","Magnetism","Radioactivity","Astrophysics"][t-1],n=STARS.filter(x=>x.t===t).length;
   steps.push(mk(1,{t,art:"img/disc/protostar-disc.png",mins:2,kind:"Confidence rating",story:["Rate your "+nm+" stars","How sure are you about each key idea?"],plain:["Rate your "+nm+" key ideas","How sure are you about each one?"],why:"Rating every star shows you and your teacher where to start.",btn:"Rate them",res:n+" rated",resS:n+" stars rated",resP:n+" key ideas rated"}))}}
  /* with every topic rated, Star checks on stars still to light fill the three (31 Dec: Home broke once all were rated) */
  for(const t of PRI){if(steps.length>2)break;const row=S.stars[t-1]||"";for(let j=0;j<row.length&&steps.length<3;j++){if(HID.has(t+":"+j)||stageTJ(t,j).st>=2)continue;const ns=STARS.find(x=>x.t===t&&JALL[x.id]===j);if(!ns||steps.some(x=>x.star===ns.id))continue;
   steps.push(mk(2,{t,star:ns.id,art:"img/disc/sun-like-star.png",mins:10,story:["Light "+ns.n,ns.n+" · 10 questions"],plain:["Check "+ns.n,ns.n+" · 10 questions"],why:"A good score lights another star.",res:"6 of 10 correct",resS:"Star lit",resP:"Key idea getting there"}));break}}}
 else{steps=[];
  if(F[0])steps.push(mk(2,{t:F[0].t,star:F[0].id,art:"img/disc/supernova-remnant.png",mins:3,kind:"Quick check",story:["Review "+F[0].n,"This star is fading."],plain:["Review "+F[0].n,"Due for review."],why:"It was due a check two days ago, so it's starting to slip. Four of five right keeps it bright.",res:"4 of 5 correct",resS:F[0].n+" reviewed",resP:F[0].n+" reviewed"}));
  const nx=PR[0]||NO[0];if(nx)steps.push(mk(1,{t:nx.t,star:nx.id,art:"img/disc/sun-like-star.png",mins:10,story:["Light "+nx.n,"10 questions"],plain:["Check "+nx.n,"10 questions"],why:"You've made a start on it. A good score lights it.",res:"7 of 10 correct",resS:nx.n+" lit",resP:nx.n+" getting there"}));
  const nx2=PR[1]||NO[1]||NO[0];if(nx2&&nx2!==nx)steps.push(mk(3,{t:nx2.t,star:nx2.id,art:"img/disc/protostar-disc.png",mins:10,story:["Try "+nx2.n,"First look · 10 questions"],plain:["Try "+nx2.n,"First look · 10 questions"],why:"Next along its arm. A first try shows where to start.",res:"5 of 10 correct",resS:nx2.n+" started",resP:nx2.n+" started"}));
  const b=BR[BR.length-1];if(b)steps.push(mk(6,{t:b.t,star:b.id,art:"img/disc/red-giant.png",mins:15,kind:"Exam questions",btn:"Start the questions",story:["Stretch: exam questions on "+b.n,"Real past-paper parts"],plain:["Stretch: exam questions on "+b.n,"Real past-paper parts"],why:b.n+" is a main-sequence star. Exam questions keep it there and practise for marks.",res:"9 of 11 marks",resS:b.n+" stays on the main sequence",resP:b.n+" stays strong"}));
  steps.push(mk(4,{t:0,skill:"graph",art:"img/disc/comet.png",mins:8,kind:"Core skill builder",btn:"Start the builder",story:["Data and graphs: gradients","Worked example, then your turn."],plain:["Data and graphs: gradients","Worked example, then your turn."],why:"Data and graphs is your weakest core skill.",res:"Builder finished",resS:"Data and graphs up",resP:"Data and graphs up"}))}
 const SK={new:[0,0,0,0],evidence:[0,0,0,0],discovering:[67,59,56,69],halfway:[69,73,50,72],ready:[80,80,70,80]}[LIKE];     // as My results works them out from the made-up results; home.js keeps the two the same as results are added
 if(ID==="god")[[0,1,2,3,4,5],[6,7,8,9],[12,13],[10,11,14]].forEach((l,i)=>{SK[i]=Math.round(l.reduce((a,k)=>a+[0,30,65,95][+S.core[k]],0)/l.length)});
 const LOW=SK.indexOf(Math.min(...SK)),LOWAT=SK[LOW]?SK[LOW]+(ID==="god"?"%":LIKE==="ready"?"% in quizzes":"% in exam questions"):"Not started yet",LOWN=["Calculations","Data and graphs","Practical skills","Exam technique"][LOW];
 if(steps.some(x=>x.kind==="Core skill builder")){const b=steps.find(x=>x.kind==="Core skill builder"),sk=["Core skills: "+LOWN.toLowerCase(),"Your weakest core skill."];b.story=sk;b.plain=sk;b.why=SK[LOW]?"Your lowest core skill, at "+LOWAT+".":"No checks on it yet.";b.skill=["calc","graph","prac","exam"][LOW];
  /* Home shows three: with everything lit there is less to choose from */
  for(const s of BR.slice(0,-1).reverse().concat(L.young,F.slice(1))){if(steps.length>2)break;steps.push(mk(6,{t:s.t,star:s.id,art:"img/disc/red-giant.png",mins:15,kind:"Exam questions",btn:"Start the questions",story:["Exam questions on "+s.n,"Real past-paper parts"],plain:["Exam questions on "+s.n,"Real past-paper parts"],why:"Practise "+s.n+" for marks.",res:"9 of 11 marks",resS:s.n+" practised",resP:s.n+" practised"}))}}
 const needs=LIKE==="new"?[
  /* a new student's three needs count what they have done in this browser (demo practice run, 30 Dec) */
  ...(()=>{const rt=getJ("lk-rate5",{}),un=STARS.filter(x=>!x.pts.every(p=>rt[p]!=null)),r7=STARS.some(x=>x.t===7&&x.pts.some(p=>rt[p]!=null)),cc=counts(),nx=pick(x=>x.st<2),ns=nx&&STARS.find(x=>x.t===nx[0]&&JALL[x.id]===nx[1]),
    left=API.rocket?Math.max(0,ALLPARTS.length-API.rocket.p.length):15,pl=n=>n+(n===1?" star":" stars");
   return [un.length?{ic:"conf",col:"var(--info)",t:pl(un.length)+" not rated yet",d:r7?"Your confidence, 1 to 5":"Start with Radioactivity",btn:"Rate",or:1,go:{kind:"Confidence rating"}}:{ic:"conf",col:"var(--info)",t:"Every star rated",d:"Your confidence, 1 to 5",btn:"Re-rate",or:1,go:{kind:"Confidence rating"}},
    cc.lit?{ic:"check",col:"var(--info)",t:pl(cc.lit)+" lit",d:ns?"Next: "+ns.n:"Every star lit",btn:"Try one",or:2,go:ns?{kind:"Star check",t:ns.t,star:ns.id}:{kind:"Star check",t:7,star:"S51"}}:{ic:"check",col:"var(--info)",t:LOCALQ.n?"No stars lit yet":"No Star checks yet",d:LOCALQ.n?"A good score lights one":"Your first one lights a star",btn:"Try one",or:2,go:{kind:"Star check",t:7,star:"S51"}},
    {ic:"skills",col:"var(--info)",t:left?"Rocket: "+left+(left===1?" part":" parts")+" to build":API.launched?"Rocket: launched":"Rocket: every part built",d:left?"Each set-up task fits one":API.launched?"Every part on board":"Ready for fuel",btn:left?"Start":"Open",or:3,go:{kind:"Rocket"}}]})()]
 :[/* at most 3 fading stars suggested a day, no overdue count (John, 22 Dec); the rest show on the galaxy */
  F.length?{ic:"warn",col:"var(--fade)",t:(Math.min(3,F.length)===1?"1 star":Math.min(3,F.length)+" stars")+" to review today",d:F.slice(0,3).map(x=>x.n).join(" · "),btn:"Review",or:2,go:{kind:"Star check",t:F[0].t,star:F[0].id}}:{ic:"check",col:"var(--info)",t:"Nothing fading",d:"Every lit star is up to date",btn:"Next step",or:1},
  (PR[0]||NO[0])?{ic:"conf",col:"var(--fade)",t:(PR[0]||NO[0]).n+" rated too high",d:"Your rating is ahead of your results",btn:"Check it",or:1,go:{kind:"Star check",t:(PR[0]||NO[0]).t,star:(PR[0]||NO[0]).id}}:{ic:"conf",col:"var(--info)",t:(BR[0]||STARS[0]).n+": better than you think",d:"Your results are ahead of your rating",btn:"Re-rate",or:1,go:{kind:"Confidence rating"}},
  {ic:"skills",col:"var(--notyet)",t:SK[LOW]?LOWN+(LOW===0||LOW===2?" are":" is")+" your weakest skill":"Core skills: "+LOWN.toLowerCase(),d:LOWAT,btn:"Practise",or:4,go:{kind:"Core skill builder",skill:["calc","graph","prac","exam"][LOW]}}];
 if(ID==="god"&&S.conf&&S.conf.some(t=>t.some(Boolean))){const c=s=>S.conf[s.t-1][JALL[s.id]]||0,un=STARS.filter(s=>!c(s)),hi=byPri(STARS.filter(s=>c(s)>3&&seen[s.id]<2))[0];
  needs[LIKE==="new"?0:1]=un.length?{ic:"conf",col:"var(--info)",t:un.length+(un.length===1?" star":" stars")+" not rated yet",d:"Your confidence, 1 to 5",btn:"Rate",or:1,go:{kind:"Confidence rating"}}
   :hi?{ic:"conf",col:"var(--fade)",t:hi.n+" rated too high",d:"Your rating is ahead of your results",btn:"Check it",or:1,go:{kind:"Star check",t:hi.t,star:hi.id}}
   :{ic:"check",col:"var(--info)",t:"Every star rated",d:"Your ratings match your results",btn:"Next step",or:1}}
 const fog={new:[5,8],evidence:[5,8],discovering:[5,8],halfway:[8],ready:[]}[LIKE];
 if(ID==="god")fog.splice(0,9,...S.stars.map((r,i)=>/[^0]/.test(r)?0:i+1).filter(Boolean));
 const labs=LABBEST.map(b=>[b]);
 /* exam practice per student (made-up, but it matches what each one has done: Sam has done none) */
 const exam={new:{parts:[0,0,0,0,0,0,0,0],pct:[null,null,null,null,null,null,null,null],lastAgo:null,marked:0,fixes:0,recent:[]},
  evidence:{parts:[0,0,0,0,0,0,0,2],pct:[null,null,null,null,null,null,null,67],lastAgo:6,marked:2,fixes:1,recent:[[6,"Forces · 2 parts",67]]},
  discovering:{parts:[0,0,0,0,4,0,6,5],pct:[null,null,null,null,42,null,47,51],lastAgo:5,marked:15,fixes:3,recent:[[5,"Radioactivity · 5 parts",51],[12,"Radioactivity · 6 parts",47],[24,"Forces · 4 parts",42]]},
  halfway:{parts:[0,6,0,12,8,0,14,9],pct:[null,48,null,55,61,null,66,73],lastAgo:4,marked:41,fixes:9,recent:[[4,"Electricity · 9 parts",73],[13,"Mixed paper 1P section",66],[24,"Radioactivity · 8 parts",61],[30,"Forces · 6 parts",55],[42,"Energy · 4 parts",48]]},
  ready:{parts:[8,10,12,9,14,11,15,12],pct:[62,66,70,71,74,78,80,83],lastAgo:2,marked:91,fixes:14,recent:[[2,"Paper 1P, full",83],[8,"Astrophysics · 10 parts",80],[15,"Magnetism · 11 parts",78],[21,"Mixed paper 2P section",74],[28,"Waves · 12 parts",71]]}}[LIKE];
 /* God mode: the exam marks set in its panel, topic by topic */
 if(S.marks){const l=S.marks.map((m,i)=>[4+3*i,["Forces","Electricity","Waves","Energy","Matter","Magnetism","Radioactivity","Astrophysics"][i],m]).filter(x=>x[2]!=null);exam.recent=l.slice(0,5);if(l.length){exam.pct[7]=Math.round(l.reduce((a,x)=>a+x[2],0)/l.length);exam.parts[7]=exam.parts[7]||2*l.length;exam.lastAgo=exam.lastAgo||4;exam.marked=exam.marked||2*l.length}else Object.assign(exam,{parts:exam.parts.map(()=>0),pct:exam.pct.map(()=>null),lastAgo:null,marked:0,fixes:0})}
 API.home={steps,needs,sk:SK,name:S.name,fog,labs,exam};
 /* the map lights a star that went up a stage since it was last looked at: set what it last saw */
 if(SHOWN){const old=getJ("lk-map-seen",null);if(API.focus&&API.was!=null){const m=old||seen;Object.keys(seen).forEach(k=>{if(m[k]==null)m[k]=seen[k]});m[API.focus.id]=API.was;set("lk-map-seen",JSON.stringify(m))}else if(!old)set("lk-map-seen",JSON.stringify(seen))}
}
/* story off opens the student dashboard as the same student (John, 24 Dec: the new dashboard replaces the old story-off Home) */
/* the dashboard student this Home student is: the one it came from (lk-as) when that is the same demo student (each demo student has its own), else the usual one */
const AS_OF={sam:"new",chloe:"discovering",ella:"evidence",leo:"halfway",maya:"ready",god:"god"};
API.offURL=()=>{const as=get("lk-as"),pick=as&&AS_OF[as]===ID?as:({new:"sam",evidence:"ella",discovering:"chloe",halfway:"leo",ready:"maya",god:"god"}[ID]||"chloe");return (SRC||location.pathname).replace(/[^/]*$/,"")+"../student/dashboard.html?as="+pick+"&route="+(get("lk-route")||"4PH1")};
/* the Plan button, lectern and planner parts open the dashboard's Plan for the same student (the older story planner is retired) */
if(S&&!API.planURL)API.planURL=API.offURL().replace(/#.*$/,"")+"#plan";
window.LK_STUDENT=API;

/* ---- page hooks ---- */
/* lighting an arm's first star: after the flare on the chart or map, the artefact it found is revealed */
if(API.find&&/^(chart|map)\.html$/.test(location.pathname.split("/").pop())){const u=new URL("artefact.html?a="+API.find+"&reveal=1",location.href).href;setTimeout(()=>{let w=window;try{while(w.name!=="cosmos-frame"&&w.parent!==w&&w.parent.location.href)w=w.parent}catch(e){}try{w.location.href=u}catch(e){location.href=u}},2600)}
/* the front page lists the students without the Demo button: set window.LK_DEMO_NOBAR before loading */
const page=location.pathname.split("/").pop()||"index.html";
if(S&&SHOWN){
 /* Home: a brand-new student sees the opening first (once); a launched student is on board the ship */
 if(page==="home-7.html"||page==="home-7-ship.html"){
  /* a made-up student who lands on board with a topic already full sees the shutters open first, as its own moment (31 Dec: Chloe's doors stayed locked) */
  if(ID!=="god"&&!/[?&]doors=first/.test(location.search)&&!(window.COSMOS_HUB&&COSMOS_HUB.looking&&COSMOS_HUB.looking())&&API.launched&&!API.shutters&&location.hash!=="#collection"&&S.stars.some((r,i)=>{const on=(window.LK_STARS_ALL||[]).filter(x=>x.t===i+1),rt=get("lk-route")||"4PH1";return r.length&&r.split("").every((c,j)=>c>="2"||on[j]&&on[j].route&&on[j].route!==rt)})){location.replace("home-7-ship.html?doors=first");return}
  }
 if(page==="home-7.html"){
  if(ID==="new"&&!MOD.opened&&!moment&&!/^#(profile|tool-)/.test(location.hash)){location.replace("moment.html?m=opening");return}
  /* God mode: a launch, or shutters opened by a topic finished after it, plays the first time Home is opened after the change (moments.js keeps what has been seen) */
  if(ID==="god"&&location.hash!=="#collection"){const m=getJ("lk-moments",null),x=m&&m.s==="god"&&m.seen,go=x&&API.launched&&(x.launch?API.shutters&&!x.doors&&["doors","moment.html?m=shutters"]:["launch","rocket.html?moment=launch"]);if(go){x[go[0]]=new Date().toISOString().slice(0,10);set("lk-moments",JSON.stringify(m));location.replace(go[1]);return}}
  if(API.launched&&!/[?&](launched|scene)=/.test(Q)){const q=(Q?Q+"&":"?")+"launched=1"+(API.drive?"&drive="+API.drive:"");history.replaceState(null,"",location.pathname+q+location.hash)}}
 /* a moment runs once: take it out of the address so a reload doesn't repeat it */
 if(moment)history.replaceState(null,"",location.pathname+location.search.replace(/([?&])moment=\w+&?/,"$1").replace(/[?&]$/,"")+location.hash);
 if(moment==="target")addEventListener("load",()=>setTimeout(()=>window.LKP&&LKP.open&&LKP.open("grade"),700));
}

/* ---- the Demo button and panel (top window only) ---- */
/* not on pages opened with the story off (from the student dashboard): its students are the story's */
if(!TOP||window.LK_DEMO_NOBAR||get("lk-game")==="off")return;
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
/* links are relative to this script's folder, so pages in subfolders (topic/...) still work */
const HERE=(SRC||location.pathname).replace(/[^/]*$/,"");
const firstOpen=()=>{if(!S)return 1;const p=pick(x=>x.st<2);return p?p[0]:7};
const unfinished=()=>{if(!S)return 7;for(const t of PRI){if(S.stars[t-1].split("").some(c=>c<"2"))return t}return 3};
const unmastered=()=>{if(!S)return 7;for(const t of PRI){if(S.stars[t-1].split("").some((c,j)=>!HID.has(key(t,j))&&stageTJ(t,j).st<3))return t}return 3};
/* before launch the galaxy is the star chart; after launch, the colour map */
const mapURL=(extra,t)=>`${S&&API.launched?"map":"chart"}.html?${extra}#topic-${t}`;
/* the next made-up student, a few weeks further on (same page) */
const NEXT=S&&ORDER.includes(ID)?ORDER[ORDER.indexOf(ID)+1]:null;
const MOMENTS=[...(NEXT?[["jump","Jump ahead",`${STUDENTS[NEXT].name}, ${STUDENTS[NEXT].when.toLowerCase()}`,()=>location.pathname+"?student="+NEXT]]:[]),
 ["opening","The opening","Quote, then the welcome",()=>"moment.html?m=opening"],
 ["target","Choose a target grade","What it does and doesn't change",()=>"home-7.html?moment=target"],
 ["light","Light a star","A star lights up on the map",()=>mapURL("moment=light",firstOpen())],
 ["fade","A star starts fading","Due a check, shown on the map",()=>mapURL("moment=fade",firstOpen())],
 ["rescue","Review a fading star","A quick check brings it back",()=>{const p=S&&pick(x=>x.fd);return mapURL("moment=rescue",p?p[0]:firstOpen())}],
 ["part","Build a rocket part","A setup task fits a part",()=>"rocket.html?moment=part"],
 ["launch","Launch","Lift-off to orbit",()=>"rocket.html?moment=launch"],
 ["shutters","The shutters open","The colour galaxy, for the first time",()=>"moment.html?m=shutters"],
 ["arm","Finish a topic","Every star lit: it earns a space image",()=>{const t=unfinished();return `map.html?moment=arm&celebrate=waveflare&arm=${t}#topic-${t}`}],
 ["master","Master a topic","Every star Main-sequence: it earns the topic's book",()=>{const t=unmastered();return `map.html?moment=master&bright=${t}&celebrate=waveflare&arm=${t}&then=${encodeURIComponent("book-open.html?arm="+t+"&open=1")}#topic-${t}`}],
 ["core","The core ignites","All 15 core stars Main-sequence",()=>"map.html?moment=core&const=all&celebrate=core"],
 ["book","Open a reward book","A book earned along the way",()=>"book-open.html"]];

const css=`.lkd-pill{position:fixed;right:0;top:50%;transform:translateY(-50%);z-index:900;display:flex;align-items:center;gap:8px;writing-mode:vertical-rl;padding:12px 6px;min-width:30px;border-radius:10px 0 0 10px;border:1px solid var(--change-edge);border-right:0;background:var(--change);color:var(--ink);font:700 16px/1.2 "Nunito Sans",system-ui,sans-serif;cursor:pointer;box-shadow:0 4px 18px rgba(0,0,0,.45)}
.lkd-pill:hover,.lkd-pill:focus-visible,.lkd-pill[aria-expanded="true"]{border-color:var(--sel-edge);background:var(--sel);outline:none}
.lkd-pill svg{transform:rotate(90deg)}
@media (max-width:600px){.lkd-pill{top:auto;bottom:96px;transform:none;padding:8px 4px;min-width:0;opacity:.75}.lkd-pill svg{transform:none}.lkd-pill:not(.lkd-flow)>:not(svg){display:none}.lkd-pill.lkd-flow{position:relative;z-index:5;right:auto;bottom:auto;opacity:1;transform:none;writing-mode:horizontal-tb;margin:0 auto;padding:10px 16px;min-height:48px;border-right:1px solid var(--change-edge);border-radius:10px;box-shadow:none}.lkd-foot.lkd-flow{display:block;position:relative;z-index:5;padding:24px 0 32px}}
.lkd-pill .k{font-size:16px;letter-spacing:.06em;text-transform:uppercase;color:var(--dim);font-weight:800}
.lkd-pan{box-sizing:border-box;position:fixed;right:40px;top:50%;transform:translateY(-50%);z-index:901;width:min(400px,calc(100vw - 56px));max-height:calc(100vh - 24px);overflow:auto;background:var(--panel-solid);border:1px solid var(--edge2);border-radius:14px;box-shadow:0 12px 40px rgba(0,0,0,.6);color:var(--ink);font:15px/1.45 "Nunito Sans",system-ui,sans-serif;padding:14px;display:none}
.lkd-pan.open{display:block}
.lkd-pan h3{margin:4px 0 8px;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--dim);font-weight:800}
.lkd-pan h3+p{margin:-4px 0 8px;color:var(--dim);font-size:13px}
.lkd-st{display:flex;flex-direction:column;gap:6px;margin-bottom:14px}
.lkd-st a{display:block;padding:9px 12px;border-radius:10px;border:1px solid var(--edge);color:var(--ink);text-decoration:none;min-height:48px}
.lkd-st a:hover,.lkd-st a:focus-visible{border-color:var(--sel-edge);outline:none}
.lkd-st a[aria-current="true"]{background:var(--sel);border-color:var(--sel-edge)}
.lkd-st b{font-size:15px}.lkd-st em{font-style:normal;color:var(--mut);font-size:13px;margin-left:6px}
.lkd-st span{display:block;color:var(--mut);font-size:13px;margin-top:2px}
.lkd-mo{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:14px}
.lkd-mo a{display:block;padding:8px 10px;border-radius:10px;border:1px solid var(--edge);color:var(--ink);text-decoration:none;font-weight:700;font-size:14px;min-height:48px}
.lkd-mo a span{display:block;font-weight:600;color:var(--dim);font-size:12px;line-height:1.3;margin-top:2px}
.lkd-mo a:hover,.lkd-mo a:focus-visible{border-color:var(--main);outline:none}
.lkd-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap;border-top:1px solid var(--edge);padding-top:12px}
.lkd-seg{display:inline-flex;border:1px solid var(--change-edge);border-radius:10px;overflow:hidden}
.lkd-seg button{min-height:40px;padding:0 12px;border:0;background:transparent;color:var(--ink);font:700 14px "Nunito Sans",system-ui,sans-serif;cursor:pointer}
.lkd-seg button[aria-pressed="true"]{background:var(--sel)}
.lkd-btn{display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:0 12px;border-radius:10px;border:1px solid var(--change-edge);background:var(--change);color:var(--ink);font:700 14px "Nunito Sans",system-ui,sans-serif;cursor:pointer;text-decoration:none}
.lkd-btn:hover,.lkd-btn:focus-visible,.lkd-seg button:hover{border-color:var(--sel-edge);outline:none}
.lkd-lab{font-weight:700;font-size:14px;color:var(--mut)}
.lkd-grow{flex:1}
.lkd-note{margin:10px 0 0;color:var(--dim);font-size:12.5px}
.lkd-foot{display:contents}
@media (max-width:600px){.lkd-pan{left:16px;right:16px;width:auto}}`;
const ICU='<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 21c1.5-4.5 4.5-6 8-6s6.5 1.5 8 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const ICR='<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 14L4 9l5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 9h10a6 6 0 010 12h-3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
function build(){
 const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
 const story=get("lk-game")!=="off";
 const pill=document.createElement("button");pill.className="lkd-pill";pill.type="button";pill.setAttribute("aria-expanded","false");pill.setAttribute("aria-controls","lkdPan");pill.title="Demo: choose a student or a moment";
 pill.innerHTML=S?`${ICU}<span class="k">Demo</span><span>${esc(S.name)}</span>`:`${ICU}<span class="k">Demo</span><span>Choose a student</span>`;pill.setAttribute("aria-label",S?`Demo: ${S.name}, ${S.label}. Change student or show a moment`:"Demo: choose a student");
 const pan=document.createElement("div");pan.className="lkd-pan";pan.id="lkdPan";pan.setAttribute("role","dialog");pan.setAttribute("aria-label","Demo students and moments");
 pan.innerHTML=`<h3>Try Cosmos as</h3><p>Made-up students. Saved only in this browser.</p><div class="lkd-st">${ORDER.map(k=>{const s=STUDENTS[k];return `<a href="${HERE}home-7.html?student=${k}" aria-current="${k===ID}"><b>${esc(s.name)}</b><em>${esc(s.label)} · ${esc(s.when)}</em><span>${esc(s.blurb)}</span></a>`}).join("")}${/* put away for now (John, 2 Jan 2027; GOD in mockups/frame/frame.js) */false?`<a href="${HERE}../frame/?as=god&story=on" aria-current="${ID==="god"}"><b>God mode</b><span>Change any grade or star and see what happens.</span></a>`:""}</div>
 <h3>Show me</h3><div class="lkd-mo">${MOMENTS.map(([k,n,d,u])=>`<a href="${k==="jump"?"":HERE}${u()}" data-m="${k}">${esc(n)}<span>${esc(d)}</span></a>`).join("")}</div>
 <div class="lkd-row"><span class="lkd-lab">Story</span><span class="lkd-seg" role="group" aria-label="Story mode"><button type="button" data-story="on" aria-pressed="${story}">On</button><button type="button" data-story="off" aria-pressed="${!story}">Off</button></span><span class="lkd-grow"></span>${S?`<button type="button" class="lkd-btn" data-reset>${ICR}Reset ${esc(S.name)}</button>`:""}</div>
 <p class="lkd-note"><a href="${HERE}../../mockups.html" style="color:var(--info)">Every page</a></p>`;
 const foot=document.createElement("div");foot.className="lkd-foot";foot.appendChild(pill);document.body.appendChild(pan);document.body.appendChild(foot);
 // on phones a page that scrolls gets the button at its foot, so it never floats over the page (coordinator, 23 Dec); a page that fills the screen keeps it in the corner
 const flow=()=>{const on=document.documentElement.scrollHeight-(pill.classList.contains("lkd-flow")?foot.offsetHeight:0)>innerHeight+8;pill.classList.toggle("lkd-flow",on);foot.classList.toggle("lkd-flow",on)};addEventListener("load",flow);addEventListener("resize",flow);addEventListener("hashchange",()=>setTimeout(flow,50));if(window.ResizeObserver)new ResizeObserver(flow).observe(document.body);flow();
 const open=v=>{pan.classList.toggle("open",v);pill.setAttribute("aria-expanded",v)};
 pill.addEventListener("click",e=>{e.stopPropagation();open(!pan.classList.contains("open"))});
 pan.addEventListener("click",e=>{e.stopPropagation();if(e.target.closest(".lkd-st a"))try{localStorage.removeItem("lk-as")}catch(x){}const sb=e.target.closest("[data-story]");if(sb){set("lk-game",sb.dataset.story);if(sb.dataset.story==="off")location.replace(API.offURL());else location.href=HERE+"home-7.html";return}
  if(e.target.closest("[data-reset]")){choose(ID);location.href=HERE+"home-7.html"}});
 document.addEventListener("click",()=>open(false));
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&pan.classList.contains("open")){open(false);pill.focus()}});
}
if(document.body)build();else addEventListener("DOMContentLoaded",build);
})();

/* the ship Home try-out (home-7-ship.html, 30 Dec): while this tab is trying it, any link to today's Home leads back to the try-out instead (today's Home clears the mark) */
try{if(sessionStorage.getItem("lk-ship-home")&&!/home-7\.html$/.test(location.pathname))document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest("a[href]"),h=a&&a.getAttribute("href");if(h&&/(^|\/)home-7\.html(?=[?#]|$)/.test(h))a.setAttribute("href",h.replace(/home-7\.html/,(m=>/^home-7-/.test(m)?m:"home-7-ship.html")(sessionStorage.getItem("lk-ship-home"))))},true)}catch(x){}

/* Home, the rocket and the other story pages count ratings once, as they load: after rating in the tools drawer, draw the page again so the counts, the needs and the rocket parts include them (31 Dec) */
try{const R0=localStorage.getItem("lk-rate5");addEventListener("lk-tools-closed",()=>{if(localStorage.getItem("lk-rate5")!==R0)location.reload()})}catch(x){}

/* the new Homes, one switch each: the ground view before launch (John, 31 Dec: "The ground view, yes, can become the real home before launch"), and the ship Home after it (John, 31 Dec: "the ship room is the home after launch") */
window.LK_GROUND_HOME=true;window.LK_SHIP_HOME=true;
