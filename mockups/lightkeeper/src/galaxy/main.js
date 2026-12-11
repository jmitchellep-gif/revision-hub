<script src="data.js"></script><script src="tech.js"></script>
<script>{
const TIER={g:["#f5b301","G","Gold"],s:["#5ec8ff","S","Silver"],b:["#c98a4b","B","Bronze"],o:["#7f8bb5","","Not yet"]};
const SYS=[
 {n:"Forces and motion",short:"Forces",hue:"#ff9a3c",mod:"Thrusters",st:"conq",inf:96,start:0.5,realm:"The Gravity Wells",
  lore:"Where every star pulls on every other. Prove you can read motion and the wells release their light.",cap:"The capital star Newton's Lantern burns again. Your ship gains thrusters strong enough to leave the Core.",
  pl:[["Movement and position","g",6],["Forces, movement, shape and momentum","g",13]]},
 {n:"Electricity",short:"Electricity",hue:"#ffe26a",mod:"Power core",st:"open",inf:84,start:2,realm:"The Storm Reach",
  lore:"Lightning arcs between dead stars here, wasted. Tame the current and the Reach will power your ship.",cap:"The Storm Reach is yours. A power core hums inside the Halcyon.",
  pl:[["Mains electricity","s",4],["Energy and voltage in circuits","s",12],["Electric charge","b",5]]},
 {n:"Waves",short:"Waves",hue:"#5ee0ff",mod:"Comms dish",st:"conq",inf:91,start:3.5,realm:"The Singing Nebula",
  lore:"The nebula hums at a thousand frequencies. Learn its language and it will carry your signal across the galaxy.",cap:"The Nebula sings in tune. Your comms dish can now reach every Lightkeeper.",
  pl:[["Properties of waves","g",7],["The electromagnetic spectrum","g",5],["Light and sound","s",12]]},
 {n:"Energy resources",short:"Energy",hue:"#9cff7a",mod:"Solar wings",st:"open",inf:72,start:5.5,realm:"The Furnace Fields",
  lore:"Ancient engines lie cold in the Fields. Work out where their energy went and they will warm again.",cap:"The Furnace Fields blaze. Solar wings unfold from your hull.",
  pl:[["Energy transfers","s",6],["Work and power","b",5],["Electricity generation","o",4]]},
 {n:"Solids, liquids and gases",short:"Matter",hue:"#7aa8ff",mod:"Cryo tanks",st:"fog",inf:0,start:99,realm:"The Frozen Deep",
  lore:"Uncharted. Your class has not reached this branch yet.",cap:"",pl:[["Density and pressure","o",5],["Change of state","o",4],["Ideal gas molecules","o",6]]},
 {n:"Magnetism",short:"Magnetism",hue:"#d18cff",mod:"Shield ring",st:"open",inf:80,start:7,realm:"The Iron Spiral",
  lore:"Invisible fields twist the stars into a spiral. Map the field lines and the Spiral will shield you.",cap:"The Iron Spiral bends to you. A shield ring circles your ship.",
  pl:[["Magnetism","s",6],["Electromagnetism","s",5],["Electromagnetic induction","b",6]]},
 {n:"Radioactivity and particles",short:"Radioactivity",hue:"#7dffb2",mod:"Reactor",st:"conq",inf:62,start:8,realm:"The Glowing Belt",fading:1,
  lore:"Unstable stars decay and flicker here. Understand the decay and the Belt becomes a power source.",cap:"The Glowing Belt is relit, but Shades of the Dimming are closing in. Review to hold it.",
  pl:[["Radioactivity","g",14],["Fission and fusion","s",8]]},
 {n:"Astrophysics",short:"Astrophysics",hue:"#ff7ad9",mod:"Telescope",st:"fog",inf:0,start:99,realm:"The Edge of Everything",
  lore:"Uncharted. The last branch: where the galaxy's story began.",cap:"",pl:[["Motion in the universe","o",4],["Stellar evolution","o",5],["Cosmology","o",5]]}];
SYS.forEach((s,i)=>{s.realm=s.n;s.lore="";s.cap="";s.id=i;s.tier=s.st==="conq"?"g":s.st==="fog"?"o":s.inf>=80?"s":"b";s.show=s.inf});
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches||/[?&]rm=1/.test(location.search);
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646};
const hexA=(h,a)=>{const n=parseInt(h.slice(1),16);return `rgba(${n>>16},${n>>8&255},${n&255},${a})`};
const RANK={g:0,s:1,b:2,o:3};
const EMBED=/[?&]embed/.test(location.search);
const tierOf=p=>p.ev==null||p.ev<40?"o":p.ev>=85?"g":p.ev>=70?"s":"b";
if(window.LK){SYS.forEach((s,i)=>{const P=LK.points.filter(p=>p.t===i+1),names=[...new Set(P.map(p=>p.s))];
 s.pts=names.map(nm=>P.filter(p=>p.s===nm).sort((a,b)=>RANK[tierOf(a)]-RANK[tierOf(b)]));
 s.pl=s.pts.map((g,j)=>[names[j],tierOf({ev:g.reduce((a,p)=>a+(p.ev||0),0)/g.length}),g.length]);
 const lit=P.filter(p=>tierOf(p)!=="o");if(lit.length)s.inf=Math.round(lit.reduce((a,p)=>a+p.inf,0)/lit.length);s.fading=P.some(p=>p.next<0&&tierOf(p)!=="o")?1:0})}
// ---------- build the galaxy ----------
const NODES=[],DUST=[];
const armP=(i,t)=>{const a=i*Math.PI/4-Math.PI/2+.2+t*.75,r=150+t*880;return [Math.cos(a)*r,Math.sin(a)*r*.72]};
SYS.forEach((s,i)=>{const nS=s.pl.length;s.trunk=[];for(let t=0;t<=1.0001;t+=.02)s.trunk.push(armP(i,t));s.capX=armP(i,1)[0];s.capY=armP(i,1)[1];s.nodes=[];
 s.pl.forEach((p,j)=>{const tj=.2+j*(.62/nS)+.06,[bx,by]=armP(i,tj),[ax,ay]=armP(i,tj+.01),ta=Math.atan2(ay-by,ax-bx),side=j%2?1:-1,dir=ta+side*.62;
  const mix={g:[.7,.92,1],s:[.25,.72,.92],b:[0,.12,.62],o:[0,0,0]}[p[1]],tiers=[];if(s.pts)s.pts[j].forEach(q=>tiers.push(tierOf(q)));else{for(let k=0;k<p[2];k++){const v=rnd();tiers.push(v<mix[0]?"g":v<mix[1]?"s":v<mix[2]?"b":"o")}tiers.sort((a,b)=>RANK[a]-RANK[b])}
  const tw=p[2]>7?2:1,last=[[bx,by],[bx,by]];
  for(let k=0;k<p[2];k++){const w=k%tw,step=Math.floor(k/tw),along=40+step*33,ang=dir+(tw>1?(w?.22:-.22):0)+along*.0012*side+(rnd()-.5)*.12;
   const x=bx+Math.cos(ang)*along,y=by+Math.sin(ang)*along*.9;const q=s.pts?s.pts[j][k]:null;const n={arm:i,j,tj,x,y,t:tiers[k],px:last[w][0],py:last[w][1],due:!!(q&&q.next<0&&tiers[k]!=="o"),id:q?q.id:"",week:99};last[w]=[x,y];s.nodes.push(n);NODES.push(n);
   for(let d=0;d<12;d++){const a=rnd()*6.28,r=rnd()*70;DUST.push([x+Math.cos(a)*r,y+Math.sin(a)*r*.85,rnd()*1.8+.4,rnd(),n])}}});
 for(let d=0;d<260;d++){const t=rnd(),[x,y]=armP(i,t),a=rnd()*6.28,r=rnd()*80;let near=null,bd=1e9;s.nodes.forEach(n=>{const q=Math.hypot(n.x-x,n.y-y);if(q<bd){bd=q;near=n}});DUST.push([x+Math.cos(a)*r,y+Math.sin(a)*r,rnd()*1.6+.3,rnd(),bd<160?near:null])}
 // weeks the light arrived (sample history)
 const lit=s.nodes.filter(n=>n.t!=="o").sort((a,b)=>Math.hypot(a.x,a.y)-Math.hypot(b.x,b.y));lit.forEach((n,r)=>n.week=s.start+(r/Math.max(1,lit.length))*(11.6-s.start));
 s.capWeek=s.st==="conq"?s.start+(11.8-s.start)*.96:99;
 if(s.fading&&!s.pts)s.nodes.filter(n=>n.t!=="o"&&n.j===0).slice(-4).forEach(n=>n.due=true)});
for(let d=0;d<1800;d++){const a=rnd()*6.28,r=Math.sqrt(rnd())*1150;DUST.push([Math.cos(a)*r,Math.sin(a)*r*.72,rnd()*1.4+.3,rnd(),null])}
const STARS=[];for(let i=0;i<2400;i++)STARS.push([rnd(),rnd(),rnd()*1.5+.3,rnd()*6.28,rnd()<.2?"#ffd9a8":rnd()<.3?"#b8ccff":"#fff"]);
let MODE="story";try{MODE=localStorage.getItem("lk-mode")||"story"}catch(e){}
function fog(s){return s.st==="fog"&&MODE==="story"}
// ---------- canvas ----------
const cv=document.getElementById("sky"),cx=cv.getContext("2d");let W=0,H=0,baseZ=1,neb=null;
const cam={x:0,y:0,z:1,tx:0,ty:0,tz:1};let sel=-1;
function makeNebula(){neb=document.createElement("canvas");const w=neb.width=1600,h=neb.height=1100,c=neb.getContext("2d");c.fillStyle="#020309";c.fillRect(0,0,w,h);c.globalCompositeOperation="lighter";
 const cols=["rgba(70,50,170,","rgba(30,90,190,","rgba(150,50,130,","rgba(30,140,170,"];for(let i=0;i<60;i++){const x=rnd()*w,y=rnd()*h,rr=90+rnd()*360,col=cols[i%4],g=c.createRadialGradient(x,y,0,x,y,rr);g.addColorStop(0,col+(.03+rnd()*.06)+")");g.addColorStop(1,col+"0)");c.fillStyle=g;c.fillRect(x-rr,y-rr,rr*2,rr*2)}}
function resize(){const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);baseZ=Math.min(W/(W<700?(EMBED?3500:2650):2250),(H-(EMBED?140:210))/1650);if(sel<0){cam.tx=W>900?-60:0;cam.ty=W>700?-10:(EMBED?-30:-60);cam.tz=baseZ}else focus(sel)}
const sx=x=>(x-cam.x)*cam.z+W/2,sy=y=>(y-cam.y)*cam.z+H/2;
function glow(x,y,r,col){if(r<=0)return;const g=cx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,"rgba(0,0,0,0)");cx.fillStyle=g;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill()}
// ---------- time and state ----------
let BAND=(location.search.match(/[?&]band=(\w+)/)||[0,"vis"])[1];addEventListener("message",e=>{if(e.data&&e.data.lk==="band"){BAND=e.data.v}});
let WEEK=12,playing=false,T=0,last=performance.now();const fx=[],trail=[];let shipHome=1,warp=null,shipPos=[0,0];
const isLit=n=>n.t!=="o"&&n.week<=WEEK;const capLit=s=>s.capWeek<=WEEK;
function litT(s){let m=0;s.nodes.forEach(n=>{if(isLit(n))m=Math.max(m,n.tj)});return capLit(s)?1:m}
/* the explored universe: each open branch is charted a little beyond its last lit star; the rest stays dark until you get there */
const SCOUT=.2;let INTRO=false,SNAP=false;
function reach(s){if(fog(s)||s.start>WEEK)return 0;const lt=litT(s);return Math.min(1,Math.max(lt,.06)+SCOUT)}
function extent(){let mx=430,my=330;SYS.forEach(s=>{const r=reach(s);for(let t=0;t<=r+.001;t+=.05){const [x,y]=armP(s.id,t);mx=Math.max(mx,Math.abs(x)+170);my=Math.max(my,Math.abs(y)+150)}});return [mx,my]}
const dc=document.createElement("canvas"),dctx=dc.getContext("2d"),mc=document.createElement("canvas"),mctx=mc.getContext("2d");
function frontier(s){const f=s.nodes.find(n=>!isLit(n));return f||{x:s.capX,y:s.capY}}
function burst(x,y,col,big){fx.push({x,y,col,big,t:0})}
let tTimer=0;function toast(k,a,b){document.getElementById("tK").textContent=k;document.getElementById("tT").textContent=a;document.getElementById("tS").textContent=b;const t=document.getElementById("toast");t.classList.add("show");clearTimeout(tTimer);tTimer=setTimeout(()=>t.classList.remove("show"),3600)}
const ORDER=SYS.filter(s=>s.st!=="fog").sort((a,b)=>a.start-b.start).concat(SYS.filter(s=>s.st==="fog"));
function chapter(){const conq=SYS.filter(s=>capLit(s)).length,cur=(WEEK>=11.9?SYS[3]:ORDER.find(s=>s.st!=="fog"&&!capLit(s)&&s.start<=WEEK))||ORDER[0];const litN=NODES.filter(isLit).length,tot=NODES.length;
 document.getElementById("chN").textContent=`${conq} OF 8 TOPICS COMPLETE`;document.getElementById("chT").textContent=WEEK<1?"Physics galaxy":cur.n;
 document.getElementById("chS").textContent=WEEK<1?"Every spec point is a star. Results light them up.":`${Math.round(100*litN/tot)}% of the galaxy lit.`;
 document.getElementById("chB").style.width=(100*litN/tot)+"%";document.getElementById("stLit").textContent=litN;if(document.getElementById("dock").childElementCount)dock()}
// ---------- realistic galaxy (pre-rendered once, in world units) ----------
const GX=1250,GY=950;let gBright=null,gDim=null;
function gauss(){return (rnd()+rnd()+rnd()-1.5)/1.5}
function makeGalaxy(){const c0=document.createElement("canvas");c0.width=GX*2;c0.height=GY*2;const c=c0.getContext("2d");c.translate(GX,GY);
 // disk haze
 let g=c.createRadialGradient(0,0,0,0,0,1150);g.addColorStop(0,"rgba(255,236,200,.35)");g.addColorStop(.25,"rgba(200,200,230,.10)");g.addColorStop(1,"rgba(0,0,0,0)");c.save();c.scale(1,.72);c.fillStyle=g;c.beginPath();c.arc(0,0,1150,0,7);c.fill();c.restore();
 c.globalCompositeOperation="lighter";
 // old yellow stars across the disk
 for(let k=0;k<16000;k++){const a=rnd()*6.28,r=Math.pow(rnd(),1.6)*1100;c.fillStyle=`rgba(255,${215+rnd()*30|0},${170+rnd()*40|0},${.15+rnd()*.35})`;c.fillRect(Math.cos(a)*r,Math.sin(a)*r*.72,1,1)}
 // arms: young blue-white stars, soft haze, pink star-forming knots
 for(let i=0;i<8;i++){for(let k=0;k<90;k++){const t=rnd(),[x,y]=armP(i,t),r=60+t*140;const h=c.createRadialGradient(x,y,0,x,y,r);h.addColorStop(0,"rgba(150,180,255,.05)");h.addColorStop(1,"rgba(0,0,0,0)");c.fillStyle=h;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
  for(let k=0;k<4200;k++){const t=Math.pow(rnd(),.85),[x,y]=armP(i,t),sp=45+t*130,px=x+gauss()*sp,py=y+gauss()*sp*.8,v=rnd();c.fillStyle=v<.6?`rgba(190,210,255,${.25+rnd()*.5})`:v<.9?`rgba(255,255,255,${.3+rnd()*.5})`:`rgba(255,220,180,${.3+rnd()*.4})`;const s=rnd()<.06?2:1.1;c.fillRect(px,py,s,s)}
  for(let k=0;k<7;k++){const t=.12+rnd()*.85,[x,y]=armP(i,t),px=x+gauss()*40,py=y+gauss()*32,r=6+rnd()*10;const h=c.createRadialGradient(px,py,0,px,py,r);h.addColorStop(0,"rgba(255,140,170,.28)");h.addColorStop(1,"rgba(255,110,150,0)");c.fillStyle=h;c.beginPath();c.arc(px,py,r,0,7);c.fill()}}
 // warm dust glow along the arms, like an infrared survey
 for(let i=0;i<8;i++)for(let k=0;k<40;k++){const t=.1+rnd()*.85,[x,y]=armP(i,t),px=x+gauss()*50,py=y+gauss()*40,r=30+rnd()*60;const h=c.createRadialGradient(px,py,0,px,py,r);h.addColorStop(0,"rgba(255,150,90,.05)");h.addColorStop(1,"rgba(0,0,0,0)");c.fillStyle=h;c.beginPath();c.arc(px,py,r,0,7);c.fill()}
 // bulge
 g=c.createRadialGradient(0,0,0,0,0,300);g.addColorStop(0,"rgba(255,248,230,1)");g.addColorStop(.15,"rgba(255,225,170,.7)");g.addColorStop(.5,"rgba(255,190,120,.18)");g.addColorStop(1,"rgba(0,0,0,0)");c.save();c.scale(1,.8);c.fillStyle=g;c.beginPath();c.arc(0,0,300,0,7);c.fill();c.restore();
 for(let k=0;k<4000;k++){const r=Math.abs(gauss())*240,a=rnd()*6.28;c.fillStyle=`rgba(255,${210+rnd()*40|0},160,${.2+rnd()*.4})`;c.fillRect(Math.cos(a)*r,Math.sin(a)*r*.78,1,1)}
 // dust lanes on the inner edge of each arm
 c.globalCompositeOperation="source-over";
 for(let i=0;i<8;i++)for(let k=0;k<500;k++){const t=.05+rnd()*.9,[x,y]=armP(i,t),[x2,y2]=armP(i,t+.01),nx=-(y2-y),ny=x2-x,L=Math.hypot(nx,ny)||1,off=-(26+t*50),px=x+nx/L*off+gauss()*20,py=y+ny/L*off+gauss()*16,r=6+rnd()*16;c.fillStyle=`rgba(${22+rnd()*14|0},${12+rnd()*8|0},6,${.1+rnd()*.16})`;c.beginPath();c.arc(px,py,r,0,7);c.fill()}
 gBright=c0;gDim=document.createElement("canvas");gDim.width=GX*2;gDim.height=GY*2;const d=gDim.getContext("2d");try{d.filter="grayscale(0.75) brightness(0.7)"}catch(e){}d.globalAlpha=.6;d.drawImage(c0,0,0)}
// deep-field background: faint nebula washes, field stars, distant galaxies (built once per size)
let BG=null;function makeBG(){BG=document.createElement("canvas");const w=BG.width=Math.round(W*1.12),h=BG.height=Math.round(H*1.12),b=BG.getContext("2d");b.fillStyle="#010207";b.fillRect(0,0,w,h);b.globalCompositeOperation="lighter";
 [["rgba(60,40,140,.10)",.2,.25,.55],["rgba(20,80,140,.08)",.85,.7,.6],["rgba(140,40,90,.06)",.7,.15,.4]].forEach(([col,x,y,r])=>{const g=b.createRadialGradient(x*w,y*h,0,x*w,y*h,r*w);g.addColorStop(0,col);g.addColorStop(1,"rgba(0,0,0,0)");b.fillStyle=g;b.fillRect(0,0,w,h)});
 for(const s of STARS){b.globalAlpha=.18+s[3]/14;b.fillStyle=s[4];b.fillRect(s[0]*w,s[1]*h,s[2]*.6,s[2]*.6)}b.globalAlpha=1;
 for(let q=0;q<46;q++){const x=rnd()*w,y=rnd()*h,r=2+rnd()*5,g=b.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,rnd()<.5?"rgba(255,225,190,.55)":"rgba(200,215,255,.5)");g.addColorStop(1,"rgba(0,0,0,0)");b.save();b.translate(x,y);b.rotate(rnd()*3);b.scale(1,.35+rnd()*.5);b.fillStyle=g;b.beginPath();b.arc(0,0,r,0,7);b.fill();b.restore()}
 for(let q=0;q<26;q++){const s=STARS[q*91],X=s[0]*w,Y=s[1]*h,r=1.2+s[2];const g=b.createRadialGradient(X,Y,0,X,Y,r*5);g.addColorStop(0,hexA(s[4],.4));g.addColorStop(1,"rgba(0,0,0,0)");b.fillStyle=g;b.beginPath();b.arc(X,Y,r*5,0,7);b.fill();b.strokeStyle=hexA(s[4],.25);b.lineWidth=.7;b.beginPath();for(let a=0;a<3;a++){const ang=a*Math.PI/3+Math.PI/6;b.moveTo(X-Math.cos(ang)*r*9,Y-Math.sin(ang)*r*9);b.lineTo(X+Math.cos(ang)*r*9,Y+Math.sin(ang)*r*9)}b.stroke()}}
const drawG=(c,img)=>c.drawImage(img,sx(-GX),sy(-GY),GX*2*cam.z,GY*2*cam.z);
// ---------- frame ----------
function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;T+=reduce?0:dt;
 if(playing){const prev=WEEK;WEEK=Math.min(12,WEEK+dt*(INTRO?4.2:1.55));
  SYS.forEach(s=>{const first=s.nodes.filter(n=>n.t!=="o").reduce((m,n)=>Math.min(m,n.week),99);if(prev<first&&WEEK>=first&&!INTRO)toast(`WEEK ${Math.ceil(WEEK)} · FIRST LIGHT`,s.n,`Your first star in ${s.n.toLowerCase()} is lit.`);
   if(prev<s.capWeek&&WEEK>=s.capWeek){if(!INTRO)burst(s.capX,s.capY,"#ffe9c2",1);if(!INTRO)toast(`WEEK ${Math.ceil(WEEK)} · TOPIC COMPLETE`,s.n,`The ${s.mod.toLowerCase()} is fitted to your ship.`)}});
  document.getElementById("wk").textContent=WEEK>=12?"Now: week 12":`Week ${Math.max(1,Math.ceil(WEEK))}`;chapter();if(WEEK>=12){playing=false;INTRO=false;document.getElementById("playBtn").innerHTML="&#9654; Replay my journey"}}
 if(sel<0){const [ex,ey]=extent(),fz=Math.min(W*(W<700?.98:.9)/(2*ex),(H-(EMBED?140:210))/(2*ey));cam.tz=Math.max(baseZ,Math.min(baseZ*2.6,fz))}
 if(SNAP){cam.z=cam.tz;cam.x=cam.tx;cam.y=cam.ty;SNAP=false}
 const k=1-Math.pow(.03,dt);cam.x+=(cam.tx-cam.x)*k;cam.y+=(cam.ty-cam.y)*k;cam.z+=(cam.tz-cam.z)*k;const z=cam.z;
 cx.globalCompositeOperation="source-over";cx.fillStyle="#010207";cx.fillRect(0,0,W,H);
 if(!BG||BG.width!==Math.round(W*1.12)||BG.height!==Math.round(H*1.12))makeBG();cx.drawImage(BG,-W*.06-Math.max(-1,Math.min(1,cam.x/1400))*W*.05,-H*.06-Math.max(-1,Math.min(1,cam.y/900))*H*.05);
 // the dark galaxy
 cx.globalAlpha=.13;drawG(cx,gDim);cx.globalAlpha=1;
 // charted space: the grey galaxy shows only as far as you have explored
 {if(dc.width!==cv.width){dc.width=mc.width=cv.width;dc.height=mc.height=cv.height}const d=cv.width/W;
  dctx.setTransform(d,0,0,d,0,0);dctx.globalCompositeOperation="source-over";dctx.clearRect(0,0,W,H);drawG(dctx,gDim);
  mctx.setTransform(d,0,0,d,0,0);mctx.clearRect(0,0,W,H);
  const mh=(x,y,r,a)=>{if(r<=0)return;const g=mctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(255,255,255,${a})`);g.addColorStop(.55,`rgba(255,255,255,${a*.6})`);g.addColorStop(1,"rgba(255,255,255,0)");mctx.fillStyle=g;mctx.beginPath();mctx.arc(x,y,r,0,7);mctx.fill()};
  mh(sx(0),sy(0),540*z,1);
  SYS.forEach(s=>{const r=reach(s);for(let t=.04;t<=r;t+=.04){const [x,y]=armP(s.id,t),edge=Math.min(1,(r-t)/SCOUT+.25);mh(sx(x),sy(y),(150+t*130)*z*(.55+.45*edge),edge)}});
  dctx.setTransform(1,0,0,1,0,0);dctx.globalCompositeOperation="destination-in";dctx.drawImage(mc,0,0);cx.drawImage(dc,0,0,W,H)}
 // relit areas reveal the real galaxy, and the real Roman images, in full colour
 if(lc.width!==cv.width){lc.width=hc.width=cv.width;lc.height=hc.height=cv.height}const d=cv.width/W;
 lctx.setTransform(d,0,0,d,0,0);lctx.globalCompositeOperation="source-over";lctx.clearRect(0,0,W,H);drawG(lctx,gBright);
 lctx.globalCompositeOperation="screen";PATCHES.forEach(p=>{lctx.save();lctx.translate(sx(p.x),sy(p.y));lctx.rotate(p.ang);lctx.globalAlpha=.85;lctx.drawImage(p.cv,-p.w/2*z,-p.h/2*z,p.w*z,p.h*z);lctx.restore()});
 hctx.setTransform(d,0,0,d,0,0);hctx.clearRect(0,0,W,H);
 const hole=(x,y,r,a)=>{const g=hctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(255,255,255,${a})`);g.addColorStop(.55,`rgba(255,255,255,${a*.55})`);g.addColorStop(1,"rgba(255,255,255,0)");hctx.fillStyle=g;hctx.beginPath();hctx.arc(x,y,r,0,7);hctx.fill()};
 hole(sx(0),sy(0),360*z,1);
 NODES.forEach(n=>{if(isLit(n))hole(sx(n.x),sy(n.y),{g:175,s:140,b:105}[n.t]*z,n.due?.45:.85)});
 SYS.forEach(s=>{if(capLit(s))hole(sx(s.capX),sy(s.capY),240*z,s.fading?.55:.9);const lt=litT(s);for(let t=.02;t<lt;t+=.06){const [x,y]=armP(s.id,t);hole(sx(x),sy(y),90*z,.5)}});
 lctx.setTransform(1,0,0,1,0,0);lctx.globalCompositeOperation="destination-in";lctx.drawImage(hc,0,0);lctx.globalCompositeOperation="source-over";
 cx.globalCompositeOperation="source-over";cx.drawImage(lc,0,0,W,H);cx.globalCompositeOperation="lighter";
 cx.globalCompositeOperation="source-over";{const g=cx.createRadialGradient(W/2,H/2,Math.min(W,H)*.35,W/2,H/2,Math.max(W,H)*.75);g.addColorStop(0,"rgba(0,0,0,0)");g.addColorStop(1,"rgba(0,0,4,.55)");cx.fillStyle=g;cx.fillRect(0,0,W,H)}cx.globalCompositeOperation="lighter";
 // each branch's own colour washes over the stars you have relit
 NODES.forEach(n=>{if(!isLit(n))return;glow(sx(n.x),sy(n.y),{g:120,s:95,b:70}[n.t]*z*(n.due?.6:1),hexA(n.due?"#ffb547":SYS[n.arm].hue,.12))});
 SYS.forEach(s=>{if(capLit(s))glow(sx(s.capX),sy(s.capY),200*z,hexA(s.fading?"#ffb547":s.hue,.22))});
 cx.globalCompositeOperation="source-over";
 SYS.forEach(s=>{const lt=litT(s);cx.lineCap="round";
  if(lt>0){cx.strokeStyle=hexA(s.hue,.8);cx.lineWidth=Math.max(1.6,3*z);cx.shadowColor=s.hue;cx.shadowBlur=10;cx.beginPath();s.trunk.forEach(([x,y],q)=>{if(q*.02<=lt+.001){q?cx.lineTo(sx(x),sy(y)):cx.moveTo(sx(x),sy(y))}});cx.stroke();cx.shadowBlur=0}
  s.nodes.forEach(n=>{if(!isLit(n))return;cx.strokeStyle=hexA(s.hue,.55);cx.lineWidth=Math.max(1,1.6*z);cx.beginPath();cx.moveTo(sx(n.px),sy(n.py));cx.lineTo(sx(n.x),sy(n.y));cx.stroke()})});
 // the frontier: where each open branch goes next, fading into uncharted space
 SYS.forEach(s=>{const lt=litT(s),r=reach(s);if(r<=0||lt>=1)return;const t0=Math.max(lt,.02);cx.save();cx.setLineDash([2,7]);cx.lineCap="round";cx.lineWidth=Math.max(1.2,2*z);
  for(let t=t0;t<r-.01;t+=.02){const [x1,y1]=armP(s.id,t),[x2,y2]=armP(s.id,t+.02),a=.55*(1-(t-t0)/(r-t0));cx.strokeStyle=hexA(s.hue,a);cx.beginPath();cx.moveTo(sx(x1),sy(y1));cx.lineTo(sx(x2),sy(y2));cx.stroke()}
  cx.restore();const [fx0,fy0]=armP(s.id,t0),X=sx(fx0),Y=sy(fy0),p=reduce?.5:(T*.6+s.id*.3)%1;cx.globalCompositeOperation="lighter";glow(X,Y,26*Math.max(.7,z*1.4),hexA(s.hue,.35));cx.globalCompositeOperation="source-over";
  cx.strokeStyle=hexA(s.hue,.7*(1-p));cx.lineWidth=1.5;cx.beginPath();cx.arc(X,Y,(8+p*22)*Math.max(.7,z*1.3),0,7);cx.stroke()});
 // uncharted branches sit behind dark nebulae
 SYS.forEach(s=>{if(s.st!=="fog")return;for(let q=0;q<16;q++){const t=.12+q*.058,[x,y]=armP(s.id,t),r=(110+((q*53)%70))*z,X=sx(x)+((q*37)%30-15)*z,Y=sy(y);const g=cx.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,"rgba(6,4,8,.75)");g.addColorStop(.7,"rgba(10,7,12,.45)");g.addColorStop(1,"rgba(0,0,0,0)");cx.fillStyle=g;cx.beginPath();cx.arc(X,Y,r,0,7);cx.fill()}});
 // route lines only for the branch you have open
 if(sel>=0){const s=SYS[sel];cx.strokeStyle=hexA(s.hue,.7);cx.lineWidth=1.6;cx.setLineDash([2,5]);cx.beginPath();s.trunk.forEach(([x,y],q)=>q?cx.lineTo(sx(x),sy(y)):cx.moveTo(sx(x),sy(y)));s.nodes.forEach(n=>{cx.moveTo(sx(n.px),sy(n.py));cx.lineTo(sx(n.x),sy(n.y))});cx.stroke();cx.setLineDash([])}
 // spec-point stars: brighter and bigger = stronger evidence
 const showTier=z>baseZ*1.5,breathe=.55+.25*Math.sin(T*1.2);
 NODES.forEach(n=>{const X=sx(n.x),Y=sy(n.y);if(X<-20||Y<-20||X>W+20||Y>H+20)return;
  if(!isLit(n)){cx.fillStyle="rgba(150,160,200,.35)";cx.beginPath();cx.arc(X,Y,Math.max(.9,1.3*z),0,7);cx.fill();return}
  const sz={g:3.2,s:2.4,b:1.7}[n.t]*Math.max(.8,z*1.2),col={g:"#fff6e6",s:"#e4ecff",b:"#ffd9b8"}[n.t];
  cx.globalCompositeOperation="lighter";glow(X,Y,sz*6,hexA(n.due?"#ffb547":SYS[n.arm].hue,.6));glow(X,Y,sz*2.5,hexA(col,.6));cx.globalCompositeOperation="source-over";cx.fillStyle=col;cx.beginPath();cx.arc(X,Y,sz*.75,0,7);cx.fill();
  if(n.t==="g"){cx.strokeStyle="rgba(255,250,235,.35)";cx.lineWidth=.8;cx.beginPath();cx.moveTo(X-sz*5,Y);cx.lineTo(X+sz*5,Y);cx.moveTo(X,Y-sz*5);cx.lineTo(X,Y+sz*5);cx.stroke()}
  if(showTier){const [c,l]=TIER[n.t],r=7*z;cx.fillStyle=c;cx.beginPath();cx.arc(X+10*z,Y-10*z,r,0,7);cx.fill();cx.fillStyle="#0b0d1c";cx.font=`800 ${9*z}px "Exo 2"`;cx.textAlign="center";cx.fillText(l,X+10*z,Y-6.8*z)}
  if(n.due){cx.strokeStyle=`rgba(255,181,71,${breathe})`;cx.lineWidth=1.5;cx.beginPath();cx.arc(X,Y,9*Math.max(.8,z),0,7);cx.stroke()}});
 // next star to relight, on the open branch only
 if(sel>=0){const f=SYS[sel].nodes.find(n=>!isLit(n));if(f){cx.strokeStyle="rgba(255,255,255,.6)";cx.setLineDash([3,3]);cx.lineWidth=1.2;cx.beginPath();cx.arc(sx(f.x),sy(f.y),10*Math.max(.8,z),0,7);cx.stroke();cx.setLineDash([]);cx.fillStyle="#fff";cx.font=`600 ${Math.max(11,12*z)}px Inter`;cx.textAlign="left";cx.fillText("next star",sx(f.x)+14*z,sy(f.y)+4)}}
 // capital stars
 SYS.forEach(s=>{if(!fog(s)&&reach(s)===0)return;if(fog(s)&&(playing||cam.z>baseZ*1.15))return;const X=sx(s.capX),Y=sy(s.capY);
  if(capLit(s)){const r=Math.max(4,6*z);cx.globalCompositeOperation="lighter";glow(X,Y,r*14,hexA(s.fading?"#ffb547":s.hue,.45));glow(X,Y,r*4,"rgba(255,255,255,.9)");cx.globalCompositeOperation="source-over";
   cx.strokeStyle="rgba(255,250,240,.45)";cx.lineWidth=1;cx.beginPath();cx.moveTo(X-r*12,Y);cx.lineTo(X+r*12,Y);cx.moveTo(X,Y-r*12);cx.lineTo(X,Y+r*12);cx.stroke()}
  else if(!fog(s)){cx.strokeStyle="rgba(170,180,230,.4)";cx.setLineDash([4,6]);cx.lineWidth=1.2;cx.beginPath();cx.arc(X,Y,18*Math.max(.8,z),0,7);cx.stroke();cx.setLineDash([]);}
  const lx=sx(s.capX*1.16),ly=Math.max(22,Math.min(H-(EMBED?96:120),sy(s.capY*1.16+(s.capY>0?30:-10))));cx.textAlign="center";cx.shadowColor="#000";cx.shadowBlur=10;
  const sm=W<560&&z<.3,nm=sm?s.short:s.n;cx.font=sm?`800 12px "Exo 2"`:`800 ${Math.max(13,17*z)}px "Exo 2"`;const hw=cx.measureText(nm).width/2+6,lxx=Math.min(W-hw,Math.max(hw,lx));{cx.save();cx.shadowBlur=0;cx.fillStyle="rgba(4,6,18,.55)";const f0=cx.font;cx.font=sm?"600 12px Inter":`600 ${Math.max(11,12.5*z)}px Inter`;const subw=cx.measureText(fog(s)?"not started yet":"⚑ complete, 100%").width;cx.font=f0;const pw=Math.max(hw*2-12,subw)+18,ph=(sm?14:Math.max(15,18*z))+(sm?18:Math.max(18,22*z));cx.beginPath();cx.roundRect(lxx-pw/2,ly-(sm?14:Math.max(14,17*z)),pw,ph,8);cx.fill();cx.restore()}cx.fillStyle=fog(s)?"#a9b3d6":"#fff";cx.fillText(nm,lxx,ly);(window.LBLS||(window.LBLS=[])).push([nm,lxx,ly,cx.font]);
  cx.font=`600 ${Math.max(11,12.5*z)}px Inter`;cx.fillStyle=s.fading&&capLit(s)?"#ffb547":"#b9c2e8";
  const sub=fog(s)?`not started yet`:s.start>WEEK?`not reached yet`:(capLit(s)?(s.fading?`⚑ fading, ${Math.round(s.show)}%`:`⚑ complete, ${Math.round(s.show)}%`):`${s.nodes.filter(isLit).length}/${s.nodes.length} stars`);
  const sub2=sm?(fog(s)?"not started":capLit(s)?`⚑ ${Math.round(s.show)}%${s.fading?" ⚠":""}`:`${s.nodes.filter(isLit).length}/${s.nodes.length}`):sub;if(sm)cx.font="600 12px Inter";const hw2=cx.measureText(sub2).width/2+6;cx.fillText(sub2,Math.min(W-hw2,Math.max(hw2,lx)),ly+(sm?14:Math.max(15,18*z)));cx.shadowBlur=0});
 SYS.forEach(s=>{s.show+=(s.inf-s.show)*Math.min(1,dt*2)});
 // one-off moments (conquest, review): a single soft flash
 for(let q=fx.length-1;q>=0;q--){const f=fx[q];f.t+=dt;const D=f.big?2:.8;if(f.t>D){fx.splice(q,1);continue}const u=f.t/D,X=sx(f.x),Y=sy(f.y);cx.globalCompositeOperation="lighter";
  cx.strokeStyle=`rgba(255,240,215,${(1-u)*.7})`;cx.lineWidth=(f.big?3:1.5)*(1-u)+.5;cx.beginPath();cx.arc(X,Y,u*(f.big?380:50)*Math.max(.6,z),0,7);cx.stroke();if(f.big)glow(X,Y,(1-u)*220*z,`rgba(255,240,215,${.45*(1-u)})`);cx.globalCompositeOperation="source-over"}
 // ship: slow orbit near the frontier of the branch you are working on
 const hs=SYS[shipHome],fr=frontier(hs),ha=T*.25;let shx=fr.x+Math.cos(ha)*60,shy=fr.y+Math.sin(ha)*42,ang=ha+Math.PI/2+.2;
 if(warp){warp.t+=dt/(reduce?.01:(shipFit().thr?1.1:1.8));const u=Math.min(1,warp.t),e=(1-Math.cos(Math.PI*u))/2,tf=frontier(SYS[warp.to]),tx=tf.x+Math.cos(ha)*60,ty=tf.y+Math.sin(ha)*42,mx=(warp.x+tx)/2*.4,my=(warp.y+ty)/2*.4;
  shx=(1-e)*(1-e)*warp.x+2*(1-e)*e*mx+e*e*tx;shy=(1-e)*(1-e)*warp.y+2*(1-e)*e*my+e*e*ty;ang=Math.atan2(2*(1-e)*(my-warp.y)+2*e*(ty-my),2*(1-e)*(mx-warp.x)+2*e*(tx-mx));if(warp.t>=1){shipHome=warp.to;warp=null}}
 shipPos=[shx,shy];const PL=shipFit().fus;trail.push([shx-Math.cos(ang)*26,shy-Math.sin(ang)*26]);if(trail.length>(PL?60:30))trail.shift();
 if(PL){const L=Math.max(.6,z)*1;for(let q=0;q<trail.length;q++){const p=trail[q],f=q/trail.length;cx.globalAlpha=f*.5;const g=cx.createRadialGradient(sx(p[0]),sy(p[1]),0,sx(p[0]),sy(p[1]),(3+f*6)*L);g.addColorStop(0,"rgba(255,240,200,1)");g.addColorStop(1,"rgba(255,150,60,0)");cx.fillStyle=g;cx.beginPath();cx.arc(sx(p[0]),sy(p[1]),(3+f*6)*L,0,7);cx.fill()}cx.globalAlpha=1;const hg=cx.createRadialGradient(sx(shx),sy(shy),0,sx(shx),sy(shy),46*Math.max(.6,z));hg.addColorStop(0,"rgba(255,210,120,.35)");hg.addColorStop(1,"rgba(255,210,120,0)");cx.fillStyle=hg;cx.beginPath();cx.arc(sx(shx),sy(shy),46*Math.max(.6,z),0,7);cx.fill()}
 trail.forEach((p,q)=>{cx.globalAlpha=q/trail.length*(PL?.6:.35);cx.fillStyle=PL?(q>trail.length*.7?"#fff3d0":"#ffb46a"):"#bfe6ff";cx.beginPath();cx.arc(sx(p[0]),sy(p[1]),(.8+q/trail.length*2)*Math.max(.6,z),0,7);cx.fill()});cx.globalAlpha=1;
 drawShip(cx,sx(shx),sy(shy),ang,Math.max(.5,z*.95),false,T);

 const LB_NOW=window.LBLS||[];window.LBLS=[];
 if(BAND!=="vis"){const PT=window.__PT||(window.__PT=Object.fromEntries((window.LK?LK.points:[]).map(p=>[p.id,p])));
  // tint, then dim everything to ~30% so only the flagged stars stand out
  cx.save();cx.globalCompositeOperation="color";cx.fillStyle={ir:"rgba(255,110,40,.75)",xr:"rgba(90,200,255,.8)",radio:"rgba(160,110,255,.8)"}[BAND];cx.fillRect(0,0,W,H);cx.globalCompositeOperation="source-over";cx.fillStyle="rgba(2,3,10,.62)";cx.fillRect(0,0,W,H);cx.restore();
  cx.save();cx.font="700 12px Inter";cx.textAlign="center";const CL={};
  NODES.forEach((n,q)=>{if(fog(SYS[n.arm]))return;const X=sx(n.x),Y=sy(n.y),p=PT[n.id]||{};let hit=false;
   if(BAND==="ir"&&isLit(n)){const inf=p.inf==null?100:p.inf,warm=inf>=100;cx.fillStyle=warm?"rgba(255,211,106,.8)":"#6aa8ff";cx.beginPath();cx.arc(X,Y,warm?3.5:6,0,7);cx.fill();if(!warm){hit=true;cx.strokeStyle="#cfe3ff";cx.lineWidth=1.5;cx.beginPath();cx.arc(X,Y,10,0,7);cx.stroke()}}
   if(BAND==="xr"&&n.due&&isLit(n)){hit=true;const r=14+5*Math.sin(T*3+q);const g=cx.createRadialGradient(X,Y,0,X,Y,r*2.2);g.addColorStop(0,"rgba(255,255,255,1)");g.addColorStop(.4,"rgba(140,230,255,.7)");g.addColorStop(1,"rgba(140,230,255,0)");cx.fillStyle=g;cx.beginPath();cx.arc(X,Y,r*2.2,0,7);cx.fill()}
   if(BAND==="radio"&&!isLit(n)){hit=true;const r=((T*30+q*7)%40);cx.strokeStyle=`rgba(220,190,255,${1-r/40})`;cx.lineWidth=2;cx.beginPath();cx.arc(X,Y,4+r,0,7);cx.stroke();cx.fillStyle="#e8d8ff";cx.beginPath();cx.arc(X,Y,3,0,7);cx.fill()}
   if(hit){const k=CL[n.arm]||(CL[n.arm]={n:0,x:0,y:0,min:1e9});k.n++;k.x+=X;k.y+=Y;k.min=Math.min(k.min,Y)}});
  // realm names stay at full contrast over the dimmed view
  cx.textAlign="center";cx.shadowColor="#000";cx.shadowBlur=8;cx.fillStyle="#fff";LB_NOW.forEach(([nm,x,y,f])=>{cx.font=f;cx.fillText(nm,x,y)});cx.shadowBlur=0;
  // one tag per realm, not one per star
  const word={ir:"fading ▼",xr:"overdue ⚠",radio:"unlit ○"}[BAND];
  Object.entries(CL).forEach(([arm,k])=>{const X=k.x/k.n,Y=Math.max(54,k.min-26),txt=`${k.n} ${word} · ${SYS[arm].realm}`;cx.font="700 12px Inter";const w=cx.measureText(txt).width+16,x0=Math.max(6,Math.min(W-w-6,X-w/2));cx.fillStyle="rgba(8,10,28,.9)";cx.strokeStyle={ir:"#6aa8ff",xr:"#8fe6ff",radio:"#cdb6ff"}[BAND];cx.lineWidth=1.5;cx.beginPath();cx.roundRect(x0,Y-15,w,22,8);cx.fill();cx.stroke();cx.fillStyle="#fff";cx.textAlign="left";cx.fillText(txt,x0+8,Y)});
  const key={ir:"INFRARED · tracks heat: ▼ stars cooling since their last review",xr:"X-RAY · hot spots = ⚠ overdue stars under attack",radio:"RADIO · pings = stars you haven't lit yet"}[BAND];cx.font='700 13px "Exo 2"';cx.textAlign="left";const kw=cx.measureText(key).width+24;cx.fillStyle="rgba(8,10,28,.85)";cx.fillRect(12,12,kw,28);cx.fillStyle="#fff";cx.fillText(key,24,31);cx.restore()}
 requestAnimationFrame(frame)}
// ---------- panel ----------
function focus(i){const s=SYS[i],[mx,my]=armP(i,.62);cam.tz=baseZ*(W>700?2.0:2.3);cam.tx=mx+(W>900?170/cam.tz:0);cam.ty=my+(W>700?0:H*.18/cam.tz)}
function openSys(i){sel=i;const s=SYS[i];if(i!==shipHome&&s.st!=="fog"&&!warp)warp={x:shipPos[0],y:shipPos[1],to:i,t:0};focus(i);renderPanel(i);dock();history.replaceState(null,"","#branch-"+(i+1))}
function closeSys(){sel=-1;resize();document.getElementById("panel").classList.remove("open");dock();history.replaceState(null,"",location.pathname+location.search)}
function renderPanel(i){const s=SYS[i],P=document.getElementById("panel"),litN=s.nodes.filter(isLit).length,ch=ORDER.indexOf(s)+1;
 const ring=`<svg width="72" height="72" viewBox="0 0 72 72" aria-hidden="true"><circle cx="36" cy="36" r="30" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="8"/><circle cx="36" cy="36" r="30" fill="none" stroke="${s.fading?"#ffb547":s.hue}" stroke-width="8" stroke-linecap="round" stroke-dasharray="${1.885*(capLit(s)?s.inf:100*litN/s.nodes.length)} 300" transform="rotate(-90 36 36)" style="transition:stroke-dasharray 1.2s"/></svg>`;
 P.innerHTML=`<button class="close" id="pc" aria-label="Close">✕</button><p class="sub" style="margin:0;color:var(--gold);font:700 12px 'Exo 2';letter-spacing:.08em">TOPIC ${i+1} · ${s.n.toUpperCase()}</p><h2>${s.realm}</h2><figure class="realm"><div><img src="img/${REALM_IMG[i][0]}.jpg" alt="Roman Space Telescope image: ${REALM_IMG[i][1]}"></div><figcaption>Real image: ${REALM_IMG[i][1]}, NASA Roman Space Telescope. NASA, STScI, Caltech/IPAC.</figcaption></figure><p class="lore">${s.lore}${capLit(s)&&s.cap?"<br><br>"+s.cap:""}</p>`+
 (fog(s)?`<p class="sub">This branch opens when your class starts the topic, or when you get your first result in it. You can open every topic now with the Topics button.</p>`:s.st==="fog"?`<p class="sub">Not started yet. Free mode lets you explore and practise it now; stars still only light up from real results.</p>`:
 `<div class="meter">${ring}<div><div class="big">${capLit(s)?s.inf+"%":litN+" / "+s.nodes.length}</div><div class="sub" style="margin:0">${capLit(s)?"strength · ⚑ topic complete":"stars lit in this topic"}</div></div></div>`)+
 s.pl.map(p=>{const ns=s.nodes.filter(n=>n.j===s.pl.indexOf(p)),on=ns.filter(isLit).length,[c,l,nm]=TIER[p[1]];return `<div class="pl"><span class="flag t-${p[1]}">${l||"○"}</span><span class="grow">${p[0]}<small>${on} of ${ns.length} stars lit · ${nm}</small><div class="bar"><i style="width:${100*on/ns.length}%;background:${s.hue}"></i></div></span></div>`}).join("")+
 (s.fading&&capLit(s)?`<div class="quest"><b>⚠ 4 stars are fading</b><br>Their review date has passed. A 6-question review brings them back to full strength.<div style="margin-top:8px"><button id="qBtn">Start the review</button></div>${EMBED?"":`<div class="sub" style="margin:6px 0 0">Demo: pretends you just passed it</div>`}</div>`:"")+
 (EMBED&&!fog(s)?`<div style="margin-top:14px"><button id="rBtn" class="gold" style="width:100%">Open the star list for this realm</button></div>`:"")+(s.st!=="fog"?`<div class="mod">${capLit(s)?"✓ "+s.mod+" fitted to your ship":"○ Relight the capital star to fit the "+s.mod.toLowerCase()+(EMBED?"":`<div style="margin-top:8px"><button id="cBtn">Preview the conquest moment</button></div>`)}</div>`:"");
 P.classList.add("open");document.getElementById("pc").onclick=closeSys;const qb=document.getElementById("qBtn");if(qb)qb.onclick=()=>EMBED?parent.postMessage({lk:"go",to:"#quest"},"*"):runQuest(i);const rb=document.getElementById("rBtn");if(rb)rb.onclick=()=>parent.postMessage({lk:"go",to:"#realm-"+(i+1)},"*");const cb=document.getElementById("cBtn");if(cb)cb.onclick=()=>conquer(i)}
function runQuest(i){const s=SYS[i];s.fading=0;s.inf=100;s.nodes.forEach(n=>{if(n.due){n.due=false;burst(n.x,n.y,"#ffe9a8",0)}});burst(s.capX,s.capY,s.hue,1);toast("REVIEW COMPLETE","Back to full strength",`${s.n} is back to 100%. Next review in 30 days.`);renderPanel(i)}
function conquer(i){const s=SYS[i];s.st="conq";s.tier="g";s.inf=100;s.nodes.forEach(n=>{if(n.t!=="o"){n.t="g"}else{n.t="s"}n.week=Math.min(n.week,WEEK)});s.capWeek=0;
 burst(s.capX,s.capY,"#f5b301",1);setTimeout(()=>burst(s.capX,s.capY,s.hue,1),350);toast("TOPIC COMPLETE",s.n,`The ${s.mod.toLowerCase()} is now fitted to your ship.`);chapter();renderPanel(i);dock()}
function dock(){document.getElementById("dock").innerHTML=SYS.map((s,i)=>`<button class="${i===sel?"on":""}" data-i="${i}"><span class="dot" style="background:${fog(s)?"transparent;border:1.5px dashed #7f8bb5":s.hue}"></span>${s.short}${capLit(s)?" ⚑":""}</button>`).join("");
 document.querySelectorAll("#dock button").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;i===sel?closeSys():openSys(i)})}
function pick(e){const r=cv.getBoundingClientRect(),mx=e.clientX-r.left,my=e.clientY-r.top;let best=-1,bd=1e9;NODES.forEach(n=>{const d=Math.hypot(sx(n.x)-mx,sy(n.y)-my);if(d<bd){bd=d;best=n.arm}});SYS.forEach((s,i)=>{const d=Math.hypot(sx(s.capX)-mx,sy(s.capY)-my);if(d<bd){bd=d;best=i}});return bd<70?best:-1}
cv.addEventListener("click",e=>{const p=pick(e);p>=0?openSys(p):closeSys()});
cv.addEventListener("mousemove",e=>{cv.style.cursor=pick(e)>=0?"pointer":"default"});
// ---------- story ----------
const story=document.getElementById("story"),card=document.getElementById("storyCard");
function prologue(){card.innerHTML=`<small>HOW IT WORKS</small><h2>Your physics galaxy</h2><p>Every spec point is a star. Score 40% or more on it and it lights up. Stars fade if you leave them too long, and a quick review brings them back.</p><button class="gold" id="sGo">Got it</button>`;story.classList.add("open");document.getElementById("sGo").onclick=()=>{story.classList.remove("open");try{localStorage.setItem("lk-seen","1")}catch(e){}}}
function storyLog(){card.innerHTML=`<small>YOUR PROGRESS</small><h2>Topics</h2><div class="log">`+ORDER.map(s=>{const L=s.nodes.filter(isLit).length;return `<div class="entry ${L?"":"lock"}"><b>${s.n}</b><br>${fog(s)?"Not started yet.":L+" of "+s.nodes.length+" stars lit"+(capLit(s)?" · ⚑ complete":"")}</div>`}).join("")+`<div class="entry"><b>Image credits</b><br>Galaxy images from NASA\u2019s Nancy Grace Roman Space Telescope first images: Large Magellanic Cloud, Orion Nebula, Carina Nebula complex, Milky Way core, Fornax A, Abell 3128 and a star-forming region. Credit: NASA, STScI, Caltech/IPAC. Image processing: Joseph DePasquale, Alyssa Pagan, Dario Fadda (STScI), Robert Hurt, Vihang Mehta (Caltech/IPAC), Maxime Rizzo (NASA Goddard).</div></div><div style="margin-top:14px"><button id="sGo">Back to the galaxy</button></div>`;story.classList.add("open");document.getElementById("sGo").onclick=()=>story.classList.remove("open")}
document.getElementById("logBtn").onclick=storyLog;
document.getElementById("playBtn").onclick=()=>{if(playing)return;closeSys();WEEK=0;playing=true;document.getElementById("playBtn").textContent="Replaying…";chapter()};
