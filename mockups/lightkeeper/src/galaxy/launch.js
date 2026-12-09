// ---------- Mission 0: launch from Earth (core skills) ----------
const SK=[{k:"eq",part:"Engines",skill:"Rearranging and using equations",v:82},{k:"units",part:"Fuel tanks",skill:"Units, prefixes and conversions",v:74},{k:"form",part:"Hull",skill:"Standard form and significant figures",v:66},{k:"prac",part:"Navigation",skill:"Practical skills: variables, accuracy, uncertainty",v:58},{k:"graph",part:"Guidance computer",skill:"Graphs: plotting, gradient, area under a graph",v:41}];
const NEED_EACH=50,NEED_ALL=70;let attempts=0;const HIST=/[?&]embed/.test(location.search)&&location.hash==="#earth";if(HIST){[80,74,70,66,60].forEach((v,k)=>SK[k].v=v);attempts=1}
const overall=()=>Math.round(SK.reduce((a,s)=>a+s.v,0)/SK.length),readyToLaunch=()=>overall()>=NEED_ALL&&SK.every(s=>s.v>=NEED_EACH);
const ev=document.getElementById("earth"),ec=document.getElementById("ec"),ectx=ec.getContext("2d");let EW=0,EH=0,eOpen=false,ph="idle",pt=0,smoke=[],eLast=0;
const eStars=[];for(let i=0;i<500;i++)eStars.push([rnd(),rnd()*.75,rnd()*1.3+.3,rnd()]);
function eResize(){const d=Math.min(devicePixelRatio||1,2);EW=innerWidth;EH=innerHeight;ec.width=EW*d;ec.height=EH*d;ectx.setTransform(d,0,0,d,0,0)}
function sidePanel(){const o=overall(),ok=readyToLaunch(),weak=SK.filter(s=>s.v<NEED_EACH);
 document.getElementById("es").innerHTML=`${HIST?`<small>LAUNCH DAY · WEEK 2 (REPLAY)</small><h2>How you left Earth</h2><p class="sub">These were your skills on launch day. Your first attempt aborted on the guidance computer; after practice you launched at 70%. Today's levels are in the Hangar.</p>`:`<small>MISSION 0 · EARTH</small><h2>Build your rocket</h2>`}<p class="sub">Your rocket is built from the core skills every physics question needs. Reach the launch threshold to leave Earth. Your skills stay your ship's systems for the rest of the journey.</p>
 <div class="ready"><div class="big ${ok?"ok":"no"}">${o}%</div><div class="sub" style="margin:0">launch readiness<br>needs ${NEED_ALL}% overall and every system at ${NEED_EACH}% or more</div></div>`+
 SK.map(s=>{const p=s.v>=NEED_EACH;return `<div class="sys"><div class="top"><span>${s.part}</span><span class="${p?"ok":"no"}">${p?"✓":"⚠"} ${s.v}%</span></div><small>${s.skill}</small><div class="track"><i style="width:${s.v}%;background:${p?"linear-gradient(90deg,#5ec8ff,#8fe3a8)":"linear-gradient(90deg,#ff8a3c,#ffb547)"}"></i><b style="left:${NEED_EACH}%" title="system minimum"></b></div></div>`}).join("")+
 `<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px"><button class="gold" id="goL" ${ph!=="idle"?"disabled":""}>🚀 Attempt launch</button>${weak.length||!ok?`<button id="prac">Practise ${weak.length?weak[0].skill.split(":")[0].toLowerCase():"skills"}</button>`:""}</div>
 <p class="sub" style="margin-top:10px">Launch attempts: ${attempts}. A failed launch costs nothing: the rocket aborts safely and tells you what to fix.</p>
 <p class="sub">Sample student. "Practise" pretends a skills check went well. <a href="#" id="skipE" style="color:#b9c8ff">Skip to the galaxy</a></p>`;
 document.getElementById("goL").onclick=launch;const pb=document.getElementById("prac");if(pb)pb.onclick=()=>{SK.forEach(s=>{s.v=Math.min(95,s.v<NEED_EACH?s.v+28:s.v+8)});sidePanel()};document.getElementById("skipE").onclick=e=>{e.preventDefault();closeEarth(false)}}
function openEarth(){eOpen=true;ev.classList.add("open");eResize();ph="idle";sidePanel();eLast=performance.now();requestAnimationFrame(eFrame)}
function closeEarth(launched){eOpen=false;ev.classList.remove("open");document.getElementById("abort").innerHTML="";if(launched){toast("MISSION 0 COMPLETE","Launch successful","Your rocket has left Earth. The galaxy awaits.");setTimeout(prologue,900)}}
function launch(){if(ph!=="idle")return;attempts++;ph="count";pt=0;sidePanel()}
function eFrame(now){if(!eOpen)return;const dt=Math.min(.05,(now-eLast)/1000);eLast=now;pt+=dt;const c=ectx,mob=EW<700;
 const RX=mob?EW/2:EW*.36,GY=mob?EH*.46:EH*.84,RH=mob?Math.min(EH*.3,260):Math.min(EH*.58,440),RW=RH*.15;
 let lift=0,shake=0,fire=0,sky=0;
 if(ph==="count"){const n=3-Math.floor(pt);document.getElementById("abort").innerHTML=n>0?`<span style="color:#fff">${n}</span>`:"";if(pt>2.2)fire=(pt-2.2)/.8;if(pt>=3){ph=readyToLaunch()?"lift":"fail";pt=0}}
 if(ph==="fail"){fire=pt<1.6?(.6+.4*Math.random())*(1-pt/1.8):0;lift=pt<.9?-Math.sin(pt/.9*Math.PI/2)*16:-16*Math.max(0,1-(pt-.9)/.8);shake=pt<1.7?(Math.random()-.5)*5:0;
  const weak=SK.filter(s=>s.v<NEED_EACH);if(pt>.6)document.getElementById("abort").innerHTML=`LAUNCH ABORTED<small>${weak.length?weak.map(s=>`${s.part} at ${s.v}%: needs ${NEED_EACH}%. Practise ${s.skill.split(":")[0].toLowerCase()}.`).join(" "):`Readiness ${overall()}%: needs ${NEED_ALL}%.`}</small>`;
  if(pt>4){ph="idle";sidePanel()}}
 if(ph==="lift"){fire=1;lift=-(pt*pt*90);shake=pt<2?(Math.random()-.5)*4*(1-pt/2):0;sky=Math.min(1,pt/4);document.getElementById("abort").innerHTML=pt<2.5?`<span style="color:#8fe3a8">LIFT-OFF</span>`:"";if(pt>4.2)closeEarth(true)}
 c.save();c.translate(shake,shake*.6);
 // sky: night at the pad, deep space as you climb
 let g=c.createLinearGradient(0,0,0,EH);g.addColorStop(0,`rgb(${4-sky*3|0},${8-sky*6|0},${30-sky*24|0})`);g.addColorStop(.7,`rgb(${14-sky*12|0},${26-sky*22|0},${70-sky*60|0})`);g.addColorStop(1,`rgb(${40-sky*36|0},${50-sky*44|0},${90-sky*80|0})`);c.fillStyle=g;c.fillRect(-10,-10,EW+20,EH+20);
 eStars.forEach(s=>{c.globalAlpha=(.3+s[3]*.6)*(.6+sky*.4);c.fillStyle="#fff";c.fillRect(s[0]*EW,s[1]*EH,s[2],s[2])});c.globalAlpha=1;
 // a faint Milky Way band
 c.save();c.translate(EW*.6,EH*.25);c.rotate(-.5);g=c.createLinearGradient(0,-90,0,90);g.addColorStop(0,"rgba(0,0,0,0)");g.addColorStop(.5,"rgba(200,190,230,.10)");g.addColorStop(1,"rgba(0,0,0,0)");c.fillStyle=g;c.fillRect(-EW,-90,EW*2,180);c.restore();
 const off=Math.max(0,-lift*.6);// scenery drops away as the rocket climbs
 c.save();c.translate(0,off);
 g=c.createLinearGradient(0,GY-60,0,GY+10);g.addColorStop(0,"rgba(255,170,90,0)");g.addColorStop(1,"rgba(255,170,90,.25)");c.fillStyle=g;c.fillRect(0,GY-60,EW,70);
 c.fillStyle="#070a12";c.beginPath();c.moveTo(0,GY+4);for(let x=0;x<=EW;x+=40)c.lineTo(x,GY-8-18*Math.abs(Math.sin(x*.013))-10*Math.abs(Math.sin(x*.041)));c.lineTo(EW,EH+off);c.lineTo(0,EH+off);c.fill();
 c.fillStyle="#0c1120";c.fillRect(0,GY,EW,EH);c.fillStyle="#1a2132";c.fillRect(RX-RW*3,GY-6,RW*6,10);
 // gantry tower
 const TX=RX-RW*1.9;c.strokeStyle="#3a4256";c.lineWidth=2;c.strokeRect(TX-RW*.5,GY-RH*1.08,RW*.7,RH*1.08);for(let y=GY;y>GY-RH*1.08;y-=RW*.6){c.beginPath();c.moveTo(TX-RW*.5,y);c.lineTo(TX+RW*.2,y-RW*.6);c.stroke()}
 c.fillStyle="#ffcf7a";c.beginPath();c.arc(TX-RW*.15,GY-RH*1.1,3,0,7);c.fill();g=c.createRadialGradient(TX,GY-RH*1.1,0,TX,GY-RH*1.1,90);g.addColorStop(0,"rgba(255,210,140,.25)");g.addColorStop(1,"rgba(0,0,0,0)");c.fillStyle=g;c.fillRect(TX-90,GY-RH*1.1-90,180,180);
 c.restore();
 // smoke
 if(fire>0)for(let q=0;q<4;q++)smoke.push({x:RX+(Math.random()-.5)*RW,y:GY+lift+off,vx:(Math.random()-.5)*120,vy:-10-Math.random()*20,r:10+Math.random()*10,a:.5,t:0});
 smoke.forEach(p=>{p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.98;p.r+=dt*40;p.a-=dt*.12});smoke=smoke.filter(p=>p.a>0).slice(-260);
 smoke.forEach(p=>{const gg=c.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r);gg.addColorStop(0,`rgba(200,195,190,${p.a*.5})`);gg.addColorStop(1,"rgba(120,115,120,0)");c.fillStyle=gg;c.beginPath();c.arc(p.x,p.y,p.r,0,7);c.fill()});
 // rocket: each section built up to its skill level
 const base=GY+lift,sec=[[0,.13],[.13,.47],[.47,.66],[.66,.8],[.8,1]],x0=RX-RW/2;
 if(fire>0){const fl=RH*(.25+.25*fire)*(.85+.15*Math.random());g=c.createLinearGradient(0,base,0,base+fl);g.addColorStop(0,"rgba(255,255,230,.95)");g.addColorStop(.3,"rgba(255,180,80,.85)");g.addColorStop(1,"rgba(255,90,30,0)");c.fillStyle=g;c.beginPath();c.moveTo(x0+RW*.1,base);c.quadraticCurveTo(RX,base+fl*1.3,x0+RW*.9,base);c.fill();c.globalCompositeOperation="lighter";const gl=c.createRadialGradient(RX,base+20,0,RX,base+20,RH*.6*fire);gl.addColorStop(0,"rgba(255,170,80,.5)");gl.addColorStop(1,"rgba(0,0,0,0)");c.fillStyle=gl;c.fillRect(RX-RH,base-RH,RH*2,RH*2);c.globalCompositeOperation="source-over"}
 const shape=(i)=>{const [a,b]=sec[i],y1=base-RH*a,y2=base-RH*b;c.beginPath();if(i===4){c.moveTo(x0,y1);c.bezierCurveTo(x0,y1-(y1-y2)*.5,RX-RW*.15,y2+6,RX,y2);c.bezierCurveTo(RX+RW*.15,y2+6,x0+RW,y1-(y1-y2)*.5,x0+RW,y1);c.closePath()}else if(i===0){c.moveTo(x0+RW*.12,y1);c.lineTo(x0-RW*.08,y1);c.lineTo(x0,y2);c.lineTo(x0+RW,y2);c.lineTo(x0+RW*1.08,y1);c.closePath()}else c.rect(x0,y2,RW,y1-y2);return [y1,y2]};
 SK.forEach((s,i)=>{const [y1,y2]=shape(i);c.save();c.setLineDash([4,4]);c.strokeStyle="rgba(170,185,230,.55)";c.lineWidth=1.2;c.stroke();c.setLineDash([]);c.clip();
  const fillTop=y1-(y1-y2)*Math.min(1,s.v/100),m=c.createLinearGradient(x0-RW*.1,0,x0+RW*1.1,0);m.addColorStop(0,"#3a4360");m.addColorStop(.35,"#eef2fb");m.addColorStop(.6,"#b8c2da");m.addColorStop(1,"#2b3350");c.fillStyle=m;c.fillRect(x0-RW,fillTop,RW*3,y1-fillTop+2);
  if(i===4){c.fillStyle="#bfe3ff";c.beginPath();c.arc(RX,y2+(y1-y2)*.55,RW*.16,0,7);c.fill()}if(i===2){c.fillStyle="rgba(20,30,60,.5)";c.fillRect(x0,y1-3,RW,3);c.fillStyle="#1d2a4a";c.font=`800 ${RW*.22}px "Exo 2"`;c.textAlign="center";c.fillText("HALCYON",RX,(y1+y2)/2+RW*.08)}
  c.restore();
  if(ph!=="lift"){const ly=(y1+y2)/2,ok=s.v>=NEED_EACH;c.strokeStyle="rgba(200,210,240,.35)";c.lineWidth=1;c.beginPath();c.moveTo(x0+RW+6,ly);c.lineTo(x0+RW+28,ly);c.stroke();c.textAlign="left";c.font=`700 ${mob?11:14}px "Exo 2"`;c.fillStyle=ok?"#8fe3a8":"#ffb547";c.fillText(`${ok?"✓":"⚠"} ${s.part} ${s.v}%`,x0+RW+32,ly+4)}});
 // fins
 c.fillStyle="#8a93ad";[-1,1].forEach(d=>{c.beginPath();const fx=d<0?x0:x0+RW;c.moveTo(fx,base-RH*.05);c.lineTo(fx+d*RW*.45,base+RH*.02);c.lineTo(fx,base-RH*.2);c.fill()});
 c.restore();requestAnimationFrame(eFrame)}
addEventListener("resize",()=>{if(eOpen)eResize()});
