// hangar: the ship shows every earned part; #unlock-<id> plays the unlock moment (build-up, reveal, payoff)
const sc=document.getElementById("shipCv"),sctx=sc.getContext("2d");let hOpen=false,CINE=null;
const realmOn=t=>capLit(SYS[t-1])&&SYS[t-1].nodes.every(n=>n.t!=="o");
const CUR_REALM=4;// the realm the class is exploring now (The Furnace Fields)
function techST(){const ST={};if(window.TECH&&window.LK)TECH.forEach(tc=>ST[tc.id]=techState(tc,LK.points,realmOn));return ST}
// next upgrades: fewest stars left first ("1 star away"), then the realm the class is exploring now
function nextUps(ST,n){return TECH.filter(tc=>!ST[tc.id].on&&!fog(SYS[tc.t-1])&&ST[tc.id].tot>0).map(tc=>{const s=ST[tc.id],left=s.tot-s.lit+(s.need.startsWith("Needs")?50:0)+(s.need.startsWith("Reach")?1:0);return{tc,s,left,r:left-(tc.t===CUR_REALM?.5:0)}}).sort((a,b)=>a.r-b.r).slice(0,n)}
const easeIO=u=>u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2,cl=u=>Math.max(0,Math.min(1,u)),PHONE=()=>innerWidth<700;
let KEEP_BP=null,CINE_ID=null;// a previewed blueprint stays on the ship after its clip
function floor(){// hangar bay: perspective deck and bay lights (screen space)
 const g=sctx.createLinearGradient(0,600,0,900);g.addColorStop(0,"rgba(20,28,60,0)");g.addColorStop(1,"rgba(30,44,90,.55)");sctx.fillStyle=g;sctx.fillRect(0,600,900,300);
 sctx.strokeStyle="rgba(150,180,255,.13)";sctx.lineWidth=1;for(let i=-8;i<=8;i++){sctx.beginPath();sctx.moveTo(450+i*18,640);sctx.lineTo(450+i*120,900);sctx.stroke()}
 for(let j=0;j<6;j++){const y=640+Math.pow(j/5,1.8)*260;sctx.beginPath();sctx.moveTo(0,y);sctx.lineTo(900,y);sctx.stroke()}
 sctx.fillStyle="rgba(10,14,30,.85)";for(const d of[-1,1]){const x=450+d*395;sctx.fillRect(x-10,120,20,560);for(let y=150;y<660;y+=46){sctx.beginPath();sctx.moveTo(x-10,y);sctx.lineTo(x+10,y+40);sctx.lineTo(x+10,y+44);sctx.lineTo(x-10,y+4);sctx.fill()}sctx.fillRect(x-(d>0?60:0),120,60,10);sctx.fillStyle="rgba(255,190,110,.8)";sctx.beginPath();sctx.arc(x,130,3,0,7);sctx.fill();sctx.fillStyle="rgba(10,14,30,.85)"}
 const tt=performance.now()/1000;sctx.fillStyle="rgba(255,235,200,.35)";for(let k=0;k<40;k++){const x=(k*137.5+tt*(4+k%5))%900,y=(k*83+Math.sin(tt*.3+k)*20+tt*3*(k%3))%640;sctx.fillRect(x,y,1.4,1.4)}
 for(const x of[120,780]){const l=sctx.createRadialGradient(x,90,0,x,90,260);l.addColorStop(0,"rgba(255,230,180,.10)");l.addColorStop(1,"rgba(0,0,0,0)");sctx.fillStyle=l;sctx.fillRect(x-260,0,520,500)}}
function labels(L){// blueprint labels as real text (readable at any size), placed over the canvas
 const box=document.getElementById("bpLabs");if(!box)return;const k=sc.clientWidth/900,ST=techST();
 const cin=document.body.classList.contains("cinema"),up=document.body.classList.contains("cardup")||document.getElementById("cineCard").classList.contains("show"),want=cin?(up?[]:L.filter(l=>l.id===CINE_ID)):PHONE()?L.slice(0,1):L;
 box.innerHTML=want.map(l=>{const tc=TECH.find(x=>x.id===l.id);return `<div class="bpl ${l.side}" style="left:${(sc.offsetLeft+l.x*k).toFixed(0)}px;top:${(sc.offsetTop+l.y*k).toFixed(0)}px"><b>${tc.ic} ${tc.n}</b><span class="eq">${tc.eq}</span><span>${l.lit} of ${l.tot} stars lit</span></div>`}).join("");
 const els=[...box.querySelectorAll(".bpl")].sort((a,b)=>a.offsetTop-b.offsetTop);for(let i=1;i<els.length;i++){const p=els[i-1],e=els[i],pb=p.offsetTop+p.offsetHeight/2,et=e.offsetTop-e.offsetHeight/2;if(et<pb+4)e.style.top=(parseFloat(e.style.top)+(pb+4-et))+"px"}
 const W=box.clientWidth;els.forEach(el=>{const r=el.getBoundingClientRect(),b=box.getBoundingClientRect();if(r.right>b.right-4)el.style.left=(parseFloat(el.style.left)-(r.right-b.right+4))+"px";if(r.left<b.left+4)el.style.left=(parseFloat(el.style.left)+(b.left+4-r.left))+"px"})}
let LBKEY="";
function hangarFrame(now){if(!hOpen)return;const t=performance.now()/1000;sctx.clearRect(0,0,900,900);
 const g=sctx.createRadialGradient(450,480,40,450,480,440);g.addColorStop(0,"rgba(94,200,255,.16)");g.addColorStop(1,"rgba(0,0,0,0)");sctx.fillStyle=g;sctx.fillRect(0,0,900,900);floor();
 const ST=techST(),bp=new Map();nextUps(ST,3).forEach(({tc,s})=>bp.set(tc.id,{lit:s.lit,tot:s.tot}));if(KEEP_BP&&!ST[KEEP_BP].on)bp.set(KEEP_BP,{lit:ST[KEEP_BP].lit,tot:ST[KEEP_BP].tot});
 const storm=LK.points.filter(p=>p.t===2),battFill=storm.filter(p=>techTier(p)!=="o").length/storm.length;
 let opt={bp,battFill,labels:[],socket:KEEP_BP,bpFaint:KEEP_BP?new Set([...bp.keys()].filter(k=>k!==KEEP_BP)):new Set([...bp.keys()])};
 if(DELIV&&!CINE){const T=t-DELIV.t0;opt.particles=[];DELIV.list.forEach((q,i)=>{const st=.4+i*.35,k=easeIO(cl((T-st)/1.1));if(T<st||k>=1)return;const at=PART_AT[q.to]||[450,450];opt.particles.push(...trailOf(q,at,k))});if(T>.4+DELIV.list.length*.35+1.3)DELIV=null}
 if(CINE){
  // the clock starts only once the page has loaded and painted twice, so the build-up is never missed
  if(CINE.t0==null){if(document.readyState==="complete"&&--CINE.wait<=0)CINE.t0=t;opt.zk=0}
  if(CINE.t0!=null){const T=t-CINE.t0,id=CINE.id,earned=!CINE.preview,A=2.4,B=.5,C=2.1,tot=A+B+C;let u=reduce?tot:T;
  const zk=u<A+B?easeIO(cl(u/1.1)):1-easeIO(cl((u-A-B)/C)),n=CINE.stars.length;
  // build-up: each lit star flies in from the realm, trailing light, and fills one socket
  let arrived=0;const parts=[];const fly=.9,gapT=(A-1.2)/Math.max(1,n);
  CINE.stars.forEach((q,i)=>{const st=.35+i*gapT,k=easeIO(cl((u-st)/fly));if(k>=1){arrived++;return}if(u<st||reduce)return;parts.push(...trailOf(q,PART_AT[id]||[450,450],k))});
  if(reduce)arrived=n;
  bp.clear();bp.set(id,{lit:arrived,tot:CINE.tot});if(earned&&u<A)ST[id]={on:false,mk:0,lit:0,tot:0};
  const cnt=document.getElementById("cineCnt");if(cnt){const show=u<A+B+.3&&!reduce;cnt.classList.toggle("show",show);if(show){cnt.innerHTML=`★ <b>${arrived}</b> / ${CINE.tot} stars`;cnt.style.left=(sc.offsetLeft+sc.clientWidth/2)+"px";cnt.style.top=(sc.offsetTop+sc.clientHeight*.86)+"px"}}
  opt={...opt,bpFaint:new Set(),focus:id,zk,particles:parts,socket:CINE.preview&&u>=A?id:null,
   sparks:earned&&u>=A&&u<A+B+.6?cl((u-A)/(B+.6)):0,flash:earned&&u>=A&&u<A+B+.8?1-cl((u-A)/(B+.8)):0,reveal:earned&&u>=A&&u<A+B?{id,a:cl((u-A)/B)}:null};
  if(earned&&u>=A)bp.delete(id);
  const cardAt=PHONE()?tot-.2:A+B*.6;
  if(u>=cardAt&&!CINE.shown){CINE.shown=1;const cc=document.getElementById("cineCard");cc.innerHTML=CINE.html;wireLight();cc.classList.add("show");document.body.classList.add("cardup");try{parent.postMessage({lk:"caption",text:CINE.text},"*")}catch(e){}}
  if(u>=tot){if(CINE.preview)KEEP_BP=id;CINE=null}}}
 drawHero(sctx,reduce?0:t,ST,opt);
 const key=document.body.className+opt.labels.map(l=>l.id+(l.x|0)+","+(l.y|0)+l.lit).join("|")+sc.clientWidth;if(key!==LBKEY){LBKEY=key;labels(opt.labels)}
 requestAnimationFrame(hangarFrame)}
function wireLight(){const li=document.querySelector(".lightit");if(li)li.onclick=()=>{try{if(parent!==window)parent.postMessage({lk:"go",to:li.dataset.go},"*");else location.href="index.html"+li.dataset.go}catch(e){}}}
function trailOf(q,at,k){const out=[];for(let j=0;j<6;j++){const kk=Math.max(0,k-j*.035);out.push({x:q.x+(at[0]-q.x)*kk,y:q.y+(at[1]-q.y)*kk,r:(j?7-j*.9:12)*(1-kk*.3),col:q.col})}return out}
// stars lit since the last visit fly into the sockets of the parts they power
let DELIV=null;
function delivery(){const today=LK.mock||0,since=today-7,/* mock: last visit a week ago */col={g:"rgba(255,214,90,1)",s:"rgba(140,215,255,1)",b:"rgba(230,160,100,1)"};
 const list=[];LK.points.forEach(p=>{if(techTier(p)==="o"||!p.h||!p.h.length)return;const d=p.h[p.h.length-1][0];if(d<=since)return;const tc=TECH.find(x=>!x.cap&&techStars(x,[p]).length);if(!tc)return;const a=(p.t-1)*Math.PI/4-Math.PI/2+list.length*.3,at=PART_AT[tc.id]||[450,450];list.push({x:at[0]+Math.cos(a)*240,y:at[1]+Math.sin(a)*240,col:col[techTier(p)],to:tc.id,id:p.id})});
 if(!list.length)return"";DELIV={t0:performance.now()/1000,list:list.slice(0,6)};return`<p class="deliv">✦ ${list.length} star${list.length>1?"s":""} delivered since your last visit: ${list.slice(0,6).map(q=>q.id).join(", ")}${list.length>6?"…":""}</p>`}
function openHangar(cine){const ST=techST(),MK=["","Mk I","Mk II","Mk III"];KEEP_BP=null;
 const row=(ic,name,sub,state)=>`<div class="mrow"><span class="flag t-${state}">${state==="g"?"✓":state==="s"?"●":state==="o"?"○":"⚠"}</span><span class="grow">${ic?ic+" ":""}${name}<small>${sub}</small></span></div>`;
 const H=x=>`<p class="sub" style="margin:12px 0 2px;color:var(--gold);font:700 12px 'Exo 2';letter-spacing:.08em">${x}</p>`;
 const tc=cine&&TECH.find(x=>x.id===cine),dl=tc?"":delivery();
 document.getElementById("mods").innerHTML=dl+H("CORE SYSTEMS · YOUR SKILLS")+SK.map(s=>row("",s.part+" · "+s.v+"%",s.skill+(s.v<NEED_EACH?" · needs a service":""),s.v>=70?"g":s.v>=NEED_EACH?"s":"b")).join("")+
 H("BLUEPRINTS · BUILDING NOW")+nextUps(ST,3).map(({tc,s})=>row(tc.ic,tc.n+" · "+s.lit+" of "+s.tot+" stars",`${s.tot-s.lit===1?"1 star away! ":""}${s.need} in ${SYS[tc.t-1].realm}`,"o")).join("")+
 H(`FITTED · ${TECH.filter(x=>ST[x.id].on).length} OF ${TECH.length}`)+TECH.filter(x=>ST[x.id].on).map(x=>row(x.ic,x.n+(ST[x.id].mk>1?" · "+MK[ST[x.id].mk]:""),techFx(x),"g")).join("");
 const ups=[["Ion trail",5],["Hull paint: Nebula",10],["Landing lights",18],["Hull paint: Aurora",25]],have=+document.getElementById("stStars").textContent;
 document.getElementById("ups").innerHTML=`<span class="sub" style="width:100%;margin:0">Paint and trails from sim stars:</span>`+ups.map(([n,k])=>`<span class="up ${have>=k?"":"lock"}">${have>=k?"✓":"🔒"} ${n} · ${k}★</span>`).join("");
 if(tc){const s=ST[cine],at=PART_AT[cine]||[450,450],stars=techStars(tc,LK.points),lit=stars.filter(p=>techTier(p)!=="o"),col={g:"rgba(255,214,90,1)",s:"rgba(140,215,255,1)",b:"rgba(230,160,100,1)"},preview=!s.on;
  // stars arrive from the realm's side of the galaxy, close enough to stay on screen while the camera zooms in
  const base=(tc.t-1)*Math.PI/4-Math.PI*.75;
  CINE_ID=cine;CINE={id:cine,t0:null,wait:2,preview,tot:stars.length,stars:lit.map((p,i)=>{const a=base+(i-(lit.length-1)/2)*.32,r=190+(i%2)*40;return{x:at[0]+Math.cos(a)*r,y:at[1]+Math.sin(a)*r,col:col[techTier(p)]}}),
   text:`${preview?"Blueprint":"Unlocked"}: ${tc.n}${s.mk>1?" "+MK[s.mk]:""}. ${tc.d} ${techFx(tc)}`};
  document.body.classList.add("cinema");document.body.classList.remove("cardup");
  const first=stars.find(p=>techTier(p)==="o"),go=first?"#star-"+first.id:"#realm-"+tc.t;
  CINE.html=`<small>${preview?"BLUEPRINT · "+s.lit+" OF "+s.tot+" STARS LIT":"UNLOCKED"} · ${SYS[tc.t-1].realm.toUpperCase()}</small><b>${tc.ic} ${tc.n}</b>${s.mk?`<span class="stamp">${MK[s.mk]}</span>`:""}<p class="eq">${tc.eq||""}</p><p class="phys">${tc.d}</p><p>${techFx(tc)}</p>${preview?`<p class="need">${s.need}. Needs ${s.tot} star${s.tot>1?"s":""} (${s.lit} lit).</p><button class="gold lightit" data-go="${go}">✦ Light it${first?": "+first.id:""}</button>`:`<p class="pw">Powered by ${stars.length} stars you lit.</p>`}`;
  document.getElementById("cineCard").innerHTML="";
  document.getElementById("cineCard").classList.remove("show")}
 setTimeout(()=>{const f=document.getElementById(tc?"hClose":"hClose");if(f&&!tc)f.focus({preventScroll:true})},50);
 document.getElementById("hangar").classList.add("open");hOpen=true;LBKEY="";requestAnimationFrame(hangarFrame)}
document.getElementById("hangarBtn").onclick=()=>openHangar();
document.getElementById("hClose").onclick=()=>{document.getElementById("hangar").classList.remove("open");hOpen=false};
