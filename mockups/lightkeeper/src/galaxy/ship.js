function drawShip(c,x,y,ang,s,full,t){c.save();c.translate(x,y);c.rotate(ang);c.scale(s,s);
 const F=shipFit(),has=id=>full||F[id];// the map ship wears the parts you have earned
 // engine flame
 const fl=(has("fus")?26:18)+Math.sin(t*20)*4;const g=c.createLinearGradient(-30,0,-30-fl*2,0);g.addColorStop(0,has("fus")?"rgba(255,250,230,1)":"rgba(140,220,255,.95)");g.addColorStop(.4,has("fus")?"rgba(255,190,110,.7)":"rgba(90,140,255,.6)");g.addColorStop(1,"rgba(90,140,255,0)");c.fillStyle=g;c.beginPath();c.moveTo(-28,-7);c.lineTo(-30-fl*2,0);c.lineTo(-28,7);c.fill();
 // solar wings
 if(has("sails")){c.fillStyle="#1d3a8a";c.strokeStyle="#7fb0ff";c.lineWidth=.8;for(const d of[-1,1]){c.beginPath();c.moveTo(-6,d*8);c.lineTo(-14,d*34);c.lineTo(8,d*34);c.lineTo(10,d*8);c.closePath();c.fill();c.stroke();for(let k=0;k<4;k++){c.beginPath();c.moveTo(-8-k*1.6+k*5,d*(12+k*5.5));c.lineTo(8-k*.4,d*(12+k*5.5));c.stroke()}}}
 // hull
 const hg=c.createLinearGradient(0,-12,0,12);hg.addColorStop(0,"#f4f7ff");hg.addColorStop(.5,"#a9b4cc");hg.addColorStop(1,"#4a5470");c.fillStyle=hg;c.beginPath();c.moveTo(38,0);c.bezierCurveTo(26,-12,-10,-13,-28,-9);c.lineTo(-30,9);c.bezierCurveTo(-10,13,26,12,38,0);c.fill();
 c.fillStyle="#26314f";c.fillRect(-30,-9,6,18);
 // cockpit
 const cg=c.createLinearGradient(14,-6,24,4);cg.addColorStop(0,"#bff3ff");cg.addColorStop(1,"#2a6fb3");c.fillStyle=cg;c.beginPath();c.ellipse(20,-1,9,4.5,0,0,7);c.fill();
 // reactor core glow
 if(has("fiss")){glowC(c,-4,0,10,"rgba(125,255,178,.9)");c.fillStyle="#7dffb2";c.beginPath();c.arc(-4,0,3,0,7);c.fill()}
 if(has("fus")){glowC(c,-26,0,14,"rgba(255,220,150,.95)");c.fillStyle="#fff";c.beginPath();c.arc(-26,0,3.5,0,7);c.fill()}
 if(has("thr")){c.fillStyle="#9aa6c8";for(const d of[-1,1]){c.beginPath();c.roundRect(-22,d*12-3,16,6,3);c.fill()}}
 // shield ring
 if(has("shield")){c.strokeStyle=`rgba(209,140,255,${.35+.2*Math.sin(t*3)})`;c.lineWidth=1.5;c.beginPath();c.ellipse(2,0,46,22,0,0,7);c.stroke()}
 // dish
 if(has("dish")){c.strokeStyle="#cfe9ff";c.lineWidth=1.2;c.beginPath();c.moveTo(4,-11);c.lineTo(4,-18);c.stroke();c.beginPath();c.arc(4,-21,5,Math.PI*.15,Math.PI*.85,true);c.stroke()}
 // telescope (ghost if not built)
 if(has("tele")){c.strokeStyle="#ffd1f0";c.lineWidth=1;c.strokeRect(-14,10,16,5)}
 c.restore()}
let SHIPF=null,SHIPF_T=0;function shipFit(){const n=performance.now();if(!SHIPF||n-SHIPF_T>2000){SHIPF_T=n;const ST=typeof techST==="function"?techST():{};SHIPF=Object.fromEntries(Object.entries(ST).map(([k,v])=>[k,v.on]))}return SHIPF}
function glowC(c,x,y,r,col){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,"rgba(0,0,0,0)");c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,7);c.fill()}

// ---------- hangar ship: every visible part is earned (skills = core systems, TECH = unlocks) ----------
const PART_AT={thr:[450,560],inav:[450,170],damp:[450,700],core:[450,360],brk:[450,450],batt:[534,530],cboard:[450,560],hlc:[488,300],sonar:[450,110],scan:[450,150],fibre:[450,400],dish:[610,200],heat:[450,180],boost:[450,820],sails:[450,400],phull:[450,480],cryo:[450,600],dome:[450,300],fmap:[450,420],motor:[450,680],dyn:[350,520],shield:[450,430],geiger:[370,300],fiss:[450,480],fus:[450,787],orbit:[450,420],spec:[540,250],tele:[330,215]};
let CAMXF=null;
function drawHero(c,t,ST,opt){opt=opt||{};const on=id=>ST[id]&&ST[id].on,mk=id=>ST[id]?ST[id].mk:0,ghost=id=>opt.ghost&&opt.ghost.has(id);
 const skv=k=>(SK.find(x=>x.k===k)||{v:0}).v,svc=k=>skv(k)<NEED_EACH;
 const metal=(x0,x1,tint)=>{const g=c.createLinearGradient(x0,0,x1,0);g.addColorStop(0,"#2f3754");g.addColorStop(.32,tint||"#eef2fc");g.addColorStop(.55,"#b4bed6");g.addColorStop(1,"#242b45");return g};
 const trim=(id,fn)=>{const m=mk(id);if(m<2)return;c.save();c.strokeStyle=m===3?"#f5b301":"#cfe6ff";c.lineWidth=m===3?3:2;if(m===3){c.shadowColor="#f5b301";c.shadowBlur=14}fn();c.restore()};
 const ghostDraw=fn=>{c.save();c.globalAlpha=.55;c.setLineDash([6,6]);c.strokeStyle="#8f9bd0";c.lineWidth=2;fn(true);c.restore()};
 const bpDraw=(id,fn)=>{const v=opt.bp.get(id)||{lit:0,tot:1},pr=v.lit/Math.max(1,v.tot),fa=opt.bpFaint&&opt.bpFaint.has(id)?.35:1,hot=opt.socket===id;c.save();c.globalAlpha=.85*fa;if(hot){c.save();c.setLineDash([10,8]);c.lineDashOffset=-t*30;c.strokeStyle=`rgba(245,179,1,${.45+.35*Math.sin(t*4)})`;c.lineWidth=5;c.shadowColor="#f5b301";c.shadowBlur=16;fn(true);c.restore()}c.setLineDash([]);c.strokeStyle="rgba(110,210,255,.85)";c.shadowColor="#5ec8ff";c.shadowBlur=8;c.lineWidth=1.6;fn(true);c.restore();
  if(pr>0){c.save();c.globalAlpha=(.22+.5*pr)*fa;c.setLineDash([]);c.strokeStyle="rgba(170,235,255,1)";c.lineWidth=3.2;c.shadowColor="#5ec8ff";c.shadowBlur=14;fn(true);c.restore()}
  const at=PART_AT[id];if(!at||!CAMXF)return;c.save();c.setTransform(CAMXF);c.globalAlpha=fa;
  // sockets: one ring segment per star. Lit = solid, unlit = dashed; the next empty socket pulses on a preview
  const n=Math.max(1,v.tot),R=48,gap=n>1?.16:0;for(let k=0;k<n;k++){const a0=-Math.PI/2+k*2*Math.PI/n+gap/2,a1=a0+2*Math.PI/n-gap,lit=k<v.lit;c.beginPath();c.arc(at[0],at[1],R,a0,a1);
   if(lit){c.setLineDash([]);c.strokeStyle="rgba(200,245,255,1)";c.lineWidth=6;c.shadowColor="#5ec8ff";c.shadowBlur=12}else{const pz=opt.socket===id&&k===v.lit;c.setLineDash([5,5]);c.strokeStyle=pz?`rgba(245,179,1,${.5+.5*Math.sin(t*6)})`:"rgba(110,170,220,.55)";c.lineWidth=pz?5:2.5;c.shadowBlur=pz?14:0;c.shadowColor="#f5b301"}c.stroke()}
  c.setLineDash([]);c.shadowBlur=0;
  const LB={heat:[250,130],sails:[760,250],boost:[680,930],fus:[700,800],dome:[240,300],cryo:[220,640],phull:[230,440],fmap:[730,560],motor:[700,670],shield:[770,120],batt:[700,520],cboard:[690,600],brk:[690,430],core:[680,330],orbit:[720,440],dish:[720,150],tele:[200,150],spec:[700,240],geiger:[220,250],hlc:[700,290],fiss:[680,470],fibre:[230,520],dyn:[200,560],damp:[220,760],inav:[250,170],thr:[220,700],sonar:[680,70],scan:[230,80]},la=LB[id]||[at[0]+200,at[1]-60];
  if(opt.labels){c.strokeStyle="rgba(150,225,255,.6)";c.lineWidth=1.5;c.beginPath();const dx=la[0]-at[0],dy=la[1]-at[1],dd=Math.hypot(dx,dy)||1;c.moveTo(at[0]+dx/dd*(R+6),at[1]+dy/dd*(R+6));c.lineTo(la[0],la[1]);c.stroke();c.fillStyle="rgba(150,225,255,.9)";c.beginPath();c.arc(la[0],la[1],3,0,7);c.fill();
   const p=CAMXF.transformPoint(new DOMPoint(la[0],la[1]));opt.labels.push({id,x:p.x,y:p.y,side:dx<0?"l":"r",lit:v.lit,tot:v.tot})}
  c.restore()};
 const part=(id,fn)=>{const rv=opt.reveal&&opt.reveal.id===id;if(on(id)&&!(rv&&opt.reveal.a<=0)){c.save();if(rv){const at=PART_AT[id]||[450,450],k=.55+.45*opt.reveal.a;c.translate(at[0],at[1]);c.scale(k,k);c.translate(-at[0],-at[1]);c.globalAlpha=opt.reveal.a}fn(false);c.restore()}else if(opt.bp&&opt.bp.has(id))bpDraw(id,fn);else if(ghost(id))ghostDraw(fn)};
 const pulse=.5+.5*Math.sin(t*2.4);PART_AT.boost=on("fus")?[450,905]:[450,820];
 c.save();const bob=Math.sin(t)*5;
 // camera: whole ship, or a close-up on one part for the unlock moment
 const zk=opt.zk||0,Z=1+1.15*zk,big=on("fus")||opt.focus==="fus"||(opt.bp&&opt.bp.has("fus")),B0=big?[450,540,.76]:[450,450,.86],P=opt.focus&&PART_AT[opt.focus]?PART_AT[opt.focus]:B0,F=[B0[0]+(P[0]-B0[0])*zk,B0[1]+(P[1]-B0[1])*zk];
 if(opt.lift)c.translate(0,-opt.lift);c.translate(450,450);c.scale(B0[2]*Z,B0[2]*Z);c.translate(-F[0],-F[1]+bob*(1-zk));CAMXF=c.getTransform();
 if(on("fus")){const h=c.createRadialGradient(450,780,10,450,600,520);h.addColorStop(0,`rgba(255,236,190,${.28+.08*pulse})`);h.addColorStop(.4,"rgba(150,130,255,.10)");h.addColorStop(1,"rgba(0,0,0,0)");c.fillStyle=h;c.fillRect(-200,0,1300,1300)}
 // field lines (Magnetism)
 part("fmap",o=>{for(let k=1;k<=4;k++)for(const d of[-1,1]){c.beginPath();c.moveTo(450,128);c.bezierCurveTo(450+d*(90+k*70),60-k*30,450+d*(90+k*70),790+k*30,450,700);if(!o){c.strokeStyle=`rgba(209,140,255,${.16+.06*k})`;c.lineWidth=2.2;c.shadowColor="#d18cff";c.shadowBlur=10}c.stroke();if(!o){const u=((t*.12+k*.21)%1),bx=(a,b2,c2,d2,u)=>(1-u)**3*a+3*(1-u)**2*u*b2+3*(1-u)*u*u*c2+u**3*d2;const x=bx(450,450+d*(90+k*70),450+d*(90+k*70),450,u),y=bx(128,60-k*30,790+k*30,700,u);c.fillStyle="#f3dcff";c.beginPath();c.arc(x,y,2.6,0,7);c.fill()}}c.shadowBlur=0});
 // magnetic shield (Magnetism capital)
 part("shield",o=>{c.lineWidth=o?2:5;if(!o){c.strokeStyle=`rgba(209,140,255,${.4+.25*pulse})`;c.shadowColor="#d18cff";c.shadowBlur=24}c.beginPath();c.ellipse(450,440,270,360,0,0,7);c.stroke();if(!o){c.shadowBlur=0;c.lineWidth=1;for(let k=0;k<14;k++){const a=t*.6+k*.45,x=450+Math.cos(a)*270,y=440+Math.sin(a)*360;c.fillStyle="rgba(240,210,255,.8)";c.beginPath();c.arc(x,y,2,0,7);c.fill()}}});
 // solar sails (Energy capital)
 part("sails",o=>{for(const d of[-1,1]){c.beginPath();c.moveTo(450+d*68,350);c.lineTo(450+d*340,300);c.lineTo(450+d*340,470);c.lineTo(450+d*68,450);c.closePath();if(o){c.stroke();continue}const g=c.createLinearGradient(450,300,450+d*340,470);g.addColorStop(0,"#122a70");g.addColorStop(.6,"#2552c8");g.addColorStop(1,"#3d78f0");c.fillStyle=g;c.fill();c.strokeStyle="rgba(170,200,255,.8)";c.lineWidth=1.2;c.stroke();for(let k=1;k<8;k++){const x=450+d*(68+k*34);c.beginPath();c.moveTo(x,350-k*6.2);c.lineTo(x,450+k*2.5);c.stroke()}c.beginPath();c.moveTo(450+d*68,400);c.lineTo(450+d*340,385);c.stroke();const s=c.createLinearGradient(450+d*68,300,450+d*340,470);s.addColorStop(((t*.15)%1),"rgba(255,255,255,0)");s.addColorStop(Math.min(1,((t*.15)%1)+.05),"rgba(255,255,255,.25)");s.addColorStop(Math.min(1,((t*.15)%1)+.1),"rgba(255,255,255,0)");c.fillStyle=s;c.fill()}});
 // thrusters (Forces capital): side pods
 part("thr",o=>{for(const d of[-1,1]){const x=450+d*118;if(!o){const fl=70+Math.sin(t*17+d)*10,g=c.createLinearGradient(0,640,0,640+fl);g.addColorStop(0,"rgba(255,230,190,1)");g.addColorStop(.35,"rgba(255,154,60,.75)");g.addColorStop(1,"rgba(255,120,40,0)");c.fillStyle=g;c.beginPath();c.moveTo(x-14,640);c.quadraticCurveTo(x,640+fl*1.3,x+14,640);c.fill()}c.beginPath();c.roundRect(x-22,470,44,170,20);if(o){c.stroke()}else{c.fillStyle=metal(x-22,x+22);c.fill();c.strokeStyle="rgba(255,154,60,.8)";c.lineWidth=2;c.beginPath();c.moveTo(x-22,500);c.lineTo(x+22,500);c.stroke()}c.beginPath();c.moveTo(450+d*58,520);c.lineTo(x-d*22,540);if(!o){c.strokeStyle="#8d97bf";c.lineWidth=6}c.stroke()}trim("thr",()=>{for(const d of[-1,1]){c.beginPath();c.roundRect(450+d*118-24,468,48,174,22);c.stroke()}})});
 // cryo tanks (Matter)
 part("cryo",o=>{for(const d of[-1,1]){const x=450+d*80,y=610;c.beginPath();c.arc(x,y,28,0,7);if(o){c.stroke();continue}const g=c.createRadialGradient(x-9,y-9,3,x,y,28);g.addColorStop(0,"#ffffff");g.addColorStop(.5,"#bfe0ff");g.addColorStop(1,"#4a78b8");c.fillStyle=g;c.fill();c.fillStyle="rgba(255,255,255,.6)";for(let k=0;k<6;k++){c.beginPath();c.arc(x+Math.cos(k)*18,y+Math.sin(k*1.7)*16,1.6,0,7);c.fill()}}});
 // capacitor bank (Electricity)
 part("batt",o=>{const n=opt.battFill==null?1:opt.battFill;for(let k=0;k<5;k++){const y=478+k*24;c.beginPath();c.roundRect(516,y,36,19,5);if(o){c.stroke();continue}c.fillStyle="#2a2f4a";c.fill();const lv=Math.max(0,Math.min(1,n*5-(4-k)));c.fillStyle=`rgba(255,226,106,${.35+.6*lv})`;c.fillRect(520,y+4,28*lv,11);c.fillStyle="#9aa6c8";c.fillRect(530,y-3,8,3)}});
 part("cboard",o=>{c.lineWidth=o?2:2;if(!o){c.strokeStyle="rgba(255,226,106,.75)";c.shadowColor="#ffe26a";c.shadowBlur=6}const tr=[[412,600,412,575,430,575,430,555],[488,600,488,580,468,580,468,560],[440,630,440,612,460,612,460,598]];tr.forEach(q=>{c.beginPath();c.moveTo(q[0],q[1]);for(let i=2;i<q.length;i+=2)c.lineTo(q[i],q[i+1]);c.stroke();if(!o){c.fillStyle="#fff3b0";c.beginPath();c.arc(q[q.length-2],q[q.length-1],3,0,7);c.fill()}});c.shadowBlur=0});
 // dynamo (Magnetism)
 part("dyn",o=>{c.beginPath();c.arc(352,520,22,0,7);if(o){c.stroke();return}c.fillStyle=metal(330,374);c.fill();c.strokeStyle="#d18cff";c.lineWidth=2;for(let k=0;k<6;k++){const a=t*4+k*Math.PI/3;c.beginPath();c.moveTo(352,520);c.lineTo(352+Math.cos(a)*18,520+Math.sin(a)*18);c.stroke()}c.strokeStyle="#8d97bf";c.lineWidth=5;c.beginPath();c.moveTo(374,520);c.lineTo(392,520);c.stroke()});
 // ---- main engine: the fusion drive replaces the chemical nozzles when earned (hung below the pods, 1.25x) ----
 if(on("fus")||(opt.bp&&opt.bp.has("fus"))){const y0=700,BP=!on("fus"),rv=opt.reveal&&opt.reveal.id==="fus"?opt.reveal.a:1,cy=y0+70;
  // struts from the hull down to the engine cradle
  if(!BP){c.strokeStyle="#8d97bf";c.lineWidth=6;for(const d of[-1,1]){c.beginPath();c.moveTo(450+d*48,640);c.lineTo(450+d*66,y0+30);c.stroke()}}
  c.save();c.translate(450,y0);c.scale(1.25,1.25);c.translate(-450,-y0);
  const coils=[[-34,"#c98a4b"],[0,"#e0a060"],[34,"#c98a4b"]],bell=()=>{c.beginPath();c.moveTo(424,y0+118);c.lineTo(476,y0+118);c.lineTo(500,y0+160);c.lineTo(400,y0+160);c.closePath()};
  if(BP){bpDraw("fus",()=>{c.beginPath();c.arc(450,cy,46,0,7);c.stroke();c.beginPath();c.ellipse(450,cy,60,72,0,0,7);c.stroke();coils.forEach(([ry])=>{c.beginPath();c.ellipse(450,cy+ry,62-Math.abs(ry)*.5,14,0,0,7);c.stroke()});bell();c.stroke()})}else{c.save();c.globalAlpha=rv;
  // plume: blue-white, shaped by the magnetic nozzle, with shock diamonds (longer and hotter with the afterburner collar)
  const ab=on("boost")?1.3:1,len=(250+Math.sin(t*9)*14)*(.4+.6*rv)*ab;const pg=c.createLinearGradient(0,y0+158,0,y0+158+len);pg.addColorStop(0,"rgba(255,255,255,1)");pg.addColorStop(.1,on("boost")?"rgba(255,236,200,.95)":"rgba(210,235,255,.95)");pg.addColorStop(.45,on("boost")?"rgba(150,160,255,.55)":"rgba(110,170,255,.5)");pg.addColorStop(1,"rgba(80,110,255,0)");c.fillStyle=pg;c.beginPath();c.moveTo(422,y0+158);c.bezierCurveTo(398,y0+230,410,y0+158+len,450,y0+158+len);c.bezierCurveTo(490,y0+158+len,502,y0+230,478,y0+158);c.fill();
  c.save();c.globalCompositeOperation="lighter";for(let k=1;k<6;k++){const y=y0+158+k*len/6.2,w=14-k*1.8,h=16-k*1.5,a=.55-k*.08;const dg=c.createRadialGradient(450,y,0,450,y,h);dg.addColorStop(0,`rgba(255,255,255,${a})`);dg.addColorStop(1,"rgba(160,200,255,0)");c.fillStyle=dg;c.beginPath();c.moveTo(450,y-h);c.lineTo(450+w,y);c.lineTo(450,y+h);c.lineTo(450-w,y);c.closePath();c.fill()}c.restore();
  // back halves of the magnet coils sit behind the star
  for(const [ry,col] of coils){c.lineWidth=5;c.strokeStyle="#6b4a2c";c.beginPath();c.ellipse(450,cy+ry,62-Math.abs(ry)*.5,14,0,Math.PI,2*Math.PI);c.stroke()}
  // the star in the bottle: white-hot core, flickering granulation, limb darkening, prominences along the field
  const sr=40+2.5*Math.sin(t*5);c.save();c.globalCompositeOperation="lighter";
  const hal=c.createRadialGradient(450,cy,sr*.8,450,cy,sr*3);hal.addColorStop(0,"rgba(255,200,110,.55)");hal.addColorStop(1,"rgba(255,120,40,0)");c.fillStyle=hal;c.beginPath();c.arc(450,cy,sr*3,0,7);c.fill();c.restore();
  const body=c.createRadialGradient(450,cy,0,450,cy,sr);body.addColorStop(0,"#ffffff");body.addColorStop(.35,"#fff6d8");body.addColorStop(.75,"#ffc060");body.addColorStop(1,"#e8742a");c.fillStyle=body;c.beginPath();c.arc(450,cy,sr,0,7);c.fill();
  c.save();c.beginPath();c.arc(450,cy,sr,0,7);c.clip();c.globalCompositeOperation="lighter";for(let k=0;k<44;k++){const a=k*2.399,r=sr*Math.sqrt((k+.5)/44)*.95,x=450+Math.cos(a)*r,y=cy+Math.sin(a)*r,f=.5+.5*Math.sin(t*(2.2+k%5*.7)+k);c.fillStyle=`rgba(255,250,230,${.05+.10*f})`;c.beginPath();c.arc(x,y,2.5+2.5*f,0,7);c.fill()}c.restore();
  c.save();c.globalCompositeOperation="lighter";c.lineCap="round";for(let k=0;k<3;k++){const a=-Math.PI*.85+k*Math.PI*.85+Math.sin(t*.3+k)*.2,h=sr*(.55+.35*(.5+.5*Math.sin(t*1.7+k*2))),x1=450+Math.cos(a-.28)*sr,y1=cy+Math.sin(a-.28)*sr,x2=450+Math.cos(a+.28)*sr,y2=cy+Math.sin(a+.28)*sr,mx=450+Math.cos(a)*(sr+h),my=cy+Math.sin(a)*(sr+h);c.strokeStyle="rgba(255,110,60,.75)";c.lineWidth=5;c.beginPath();c.moveTo(x1,y1);c.quadraticCurveTo(mx,my,x2,y2);c.stroke();c.strokeStyle="rgba(255,220,150,.7)";c.lineWidth=2;c.stroke()}c.restore();
  // glass field-cage with a highlight
  c.strokeStyle="rgba(200,230,255,.35)";c.lineWidth=2;c.beginPath();c.ellipse(450,cy,60,72,0,0,7);c.stroke();c.strokeStyle="rgba(255,255,255,.55)";c.lineWidth=3;c.beginPath();c.ellipse(450,cy,54,66,0,Math.PI*1.12,Math.PI*1.42);c.stroke();
  // front halves of the coils: thin and see-through so the star reads
  for(const [ry,col] of coils){c.globalAlpha=.42*rv;c.lineWidth=4;c.strokeStyle=col;c.beginPath();c.ellipse(450,cy+ry,62-Math.abs(ry)*.5,14,0,0,Math.PI);c.stroke();c.lineWidth=1.5;c.strokeStyle="rgba(255,240,210,.9)";c.beginPath();c.ellipse(450,cy+ry,62-Math.abs(ry)*.5,14,0,.25,Math.PI-.25);c.stroke()}c.globalAlpha=rv;
  // magnetic nozzle bell
  c.fillStyle=metal(404,496,"#dfe6ff");bell();c.fill();c.strokeStyle="rgba(140,180,255,.8)";c.lineWidth=2;c.beginPath();c.ellipse(450,y0+160,50,7,0,0,7);c.stroke();
  // radiators
  for(const d of[-1,1]){const rg=c.createLinearGradient(450+d*70,0,450+d*150,0);rg.addColorStop(0,`rgba(255,${110+20*pulse},50,.95)`);rg.addColorStop(.5,"rgba(170,50,30,.85)");rg.addColorStop(1,"rgba(60,24,24,.9)");c.fillStyle=rg;c.strokeStyle="#8a5a48";c.lineWidth=1;c.beginPath();c.moveTo(450+d*70,y0+20);c.lineTo(450+d*150,y0+40);c.lineTo(450+d*150,y0+100);c.lineTo(450+d*70,y0+110);c.closePath();c.fill();c.stroke();c.strokeStyle="rgba(255,200,150,.45)";for(let k=1;k<12;k++){const x=450+d*(70+k*6.6);c.beginPath();c.moveTo(x,y0+21+k*1.7);c.lineTo(x,y0+109-k*.8);c.stroke()}c.save();c.globalCompositeOperation="lighter";const hg=c.createRadialGradient(450+d*80,y0+65,0,450+d*80,y0+65,60);hg.addColorStop(0,`rgba(255,110,40,${.25+.1*pulse})`);hg.addColorStop(1,"rgba(255,80,30,0)");c.fillStyle=hg;c.beginPath();c.arc(450+d*80,y0+65,60,0,7);c.fill();c.restore()}
  trim("fus",()=>{c.beginPath();c.ellipse(450,cy,70,82,0,0,7);c.stroke()});c.restore()}
  // afterburner: a collar on the fusion nozzle (Work and power)
  part("boost",o=>{c.beginPath();c.ellipse(450,y0+166,56,9,0,0,7);c.moveTo(398,y0+174);c.lineTo(502,y0+174);if(o){c.stroke();return}c.lineWidth=6;c.strokeStyle="#c98a4b";c.stroke();c.lineWidth=2;c.strokeStyle=`rgba(255,170,90,${.6+.4*pulse})`;c.shadowColor="#ff9a3c";c.shadowBlur=14;c.beginPath();c.ellipse(450,y0+166,56,9,0,0,7);c.stroke();c.shadowBlur=0;for(let k=0;k<8;k++){const a=k*Math.PI/4;c.fillStyle="#ffd27a";c.beginPath();c.arc(450+Math.cos(a)*56,y0+166+Math.sin(a)*9,2.2,0,7);c.fill()}});
  c.restore()}
 if(!on("fus")){
  part("boost",o=>{for(const k of[-1,0,1]){const x=450+k*40;c.beginPath();c.moveTo(x-20,692);c.quadraticCurveTo(x,692+150,x+20,692);c.stroke()}});
  const big=on("boost")?1.35:1;for(const k of[-1,0,1]){const x=450+k*40;const fl=(78+Math.sin(t*18+k)*12)*big,g=c.createLinearGradient(0,692,0,692+fl);g.addColorStop(0,"rgba(190,240,255,1)");g.addColorStop(.3,on("boost")?"rgba(255,200,120,.85)":"rgba(94,170,255,.8)");g.addColorStop(1,"rgba(60,90,255,0)");c.fillStyle=g;c.beginPath();c.moveTo(x-16,692);c.quadraticCurveTo(x,692+fl*1.3,x+16,692);c.fill();
   c.fillStyle=metal(x-20,x+20);c.beginPath();c.moveTo(x-13,642);c.lineTo(x+13,642);c.lineTo(x+21,692);c.lineTo(x-21,692);c.closePath();c.fill()}
 }
 // motor gimbals
 part("motor",o=>{c.lineWidth=o?2:4;if(!o)c.strokeStyle="#d18cff";c.beginPath();c.ellipse(450,652,70,12,0,0,7);c.stroke();if(!o){c.strokeStyle=`rgba(209,140,255,${.3+.4*pulse})`;c.lineWidth=2;c.beginPath();c.ellipse(450,652,78,16,0,0,7);c.stroke()}});
 // momentum dampers: landing struts
 part("damp",o=>{for(const d of[-1,1]){c.lineWidth=o?2:6;if(!o)c.strokeStyle="#9aa6c8";c.beginPath();c.moveTo(450+d*52,600);c.lineTo(450+d*96,700);c.stroke();if(!o){c.strokeStyle="#ff9a3c";c.lineWidth=2;for(let k=0;k<5;k++){const y=630+k*9,x=450+d*(65+k*4.5);c.beginPath();c.moveTo(x-6,y);c.lineTo(x+6,y+4);c.stroke()}c.fillStyle="#9aa6c8";c.fillRect(450+d*96-14,698,28,6)}}});
 // ---- fuselage (always) ----
 const fx=c.createLinearGradient(388,0,512,0);fx.addColorStop(0,"#2b3350");fx.addColorStop(.3,"#f2f5fe");fx.addColorStop(.55,"#b8c2da");fx.addColorStop(1,"#232a44");c.fillStyle=fx;c.beginPath();c.moveTo(450,110);c.bezierCurveTo(522,190,516,300,512,420);c.lineTo(508,650);c.lineTo(392,650);c.lineTo(388,420);c.bezierCurveTo(384,300,378,190,450,110);c.fill();
 c.save();c.clip();const rl=c.createLinearGradient(388,0,512,0);rl.addColorStop(0,"rgba(255,150,70,.45)");rl.addColorStop(.12,"rgba(255,150,70,0)");rl.addColorStop(.86,"rgba(110,190,255,0)");rl.addColorStop(1,"rgba(110,190,255,.6)");c.fillStyle=rl;c.fillRect(380,100,140,560);c.restore();
 // hull plating (skill: standard form) seams
 c.strokeStyle=svc("form")?"rgba(255,181,71,.7)":"rgba(30,40,70,.55)";c.lineWidth=1.5;for(const y of[300,420,540]){c.beginPath();c.moveTo(391,y);c.lineTo(509,y);c.stroke()}
 // pressure hull rivet bands
 part("phull",o=>{for(const y of[300,420,540]){c.beginPath();c.moveTo(392,y-6);c.lineTo(508,y-6);c.moveTo(392,y+6);c.lineTo(508,y+6);if(!o){c.strokeStyle="#7aa8ff";c.lineWidth=2}c.stroke();if(!o){c.fillStyle="#dfe9ff";for(let x=398;x<506;x+=12){c.beginPath();c.arc(x,y,1.8,0,7);c.fill()}}}});
 // fuel lines (skill: units)
 c.strokeStyle=svc("units")?"#ffb547":"rgba(94,200,255,.55)";c.lineWidth=3;for(const d of[-1,1]){c.beginPath();c.moveTo(450+d*40,330);c.bezierCurveTo(450+d*48,450,450+d*44,560,450+d*30,645);c.stroke()}
 // fibre-optic pulses
 part("fibre",o=>{for(const d of[-1,1]){c.beginPath();c.moveTo(450+d*26,180);c.bezierCurveTo(450+d*50,300,450+d*55,480,450+d*48,640);if(o){c.stroke();continue}c.strokeStyle="rgba(94,224,255,.35)";c.lineWidth=2;c.stroke();for(let k=0;k<3;k++){const u=((t*.35+k/3)%1),y=180+u*460,x=450+d*(26+28*Math.sin(Math.min(1,u*1.3)*1.4));const g=c.createRadialGradient(x,y,0,x,y,10);g.addColorStop(0,"rgba(220,250,255,1)");g.addColorStop(1,"rgba(94,224,255,0)");c.fillStyle=g;c.beginPath();c.arc(x,y,10,0,7);c.fill()}}});
 // circuit breaker lights
 part("brk",o=>{for(let k=0;k<6;k++){const y=440+k*16;c.beginPath();c.arc(500,y,4,0,7);if(o){c.stroke();continue}c.fillStyle=((Math.floor(t*2)+k)%6===0)?"#ffffff":"#ffe26a";c.shadowColor="#ffe26a";c.shadowBlur=8;c.fill();c.shadowBlur=0}});
 // heat shield tiles on the nose
 part("heat",o=>{for(let r=0;r<4;r++)for(let k=-r-1;k<=r+1;k++){const x=450+k*13,y=150+r*18;if(Math.abs(x-450)>18+r*14)continue;c.beginPath();c.roundRect(x-6,y-6,12,12,3);if(o){c.stroke();continue}c.fillStyle=`rgba(255,${120+r*25},60,${.55+.3*pulse})`;c.fill()}});
 // cockpit
 const cg=c.createLinearGradient(430,190,470,270);cg.addColorStop(0,"#d8fbff");cg.addColorStop(.5,"#4aa3e0");cg.addColorStop(1,"#123a6e");c.fillStyle=cg;c.beginPath();c.ellipse(450,240,24,42,0,0,7);c.fill();c.fillStyle="rgba(255,255,255,.7)";c.beginPath();c.ellipse(442,224,5,13,-.3,0,7);c.fill();
 // power core
 part("core",o=>{c.lineWidth=o?2:6;if(!o){c.strokeStyle="#ffe26a";c.shadowColor="#ffe26a";c.shadowBlur=24}c.beginPath();c.arc(450,362,28,0,7);c.stroke();c.shadowBlur=0;if(!o)for(let k=0;k<3;k++){const a=t*3+k*2.1;c.strokeStyle="rgba(255,240,170,.9)";c.lineWidth=2;c.beginPath();c.moveTo(450,362);c.lineTo(450+Math.cos(a)*13,362+Math.sin(a)*8);c.lineTo(450+Math.cos(a+.5)*24,362+Math.sin(a+.5)*20);c.stroke()}});
 // fission reactor
 part("fiss",o=>{if(!o){const g=c.createRadialGradient(450,486,0,450,486,58);g.addColorStop(0,"rgba(200,255,225,1)");g.addColorStop(.35,"rgba(125,255,178,.7)");g.addColorStop(1,"rgba(125,255,178,0)");c.fillStyle=g;c.beginPath();c.arc(450,486,58,0,7);c.fill()}c.lineWidth=4;if(!o)c.strokeStyle="#d6ffe6";c.beginPath();c.arc(450,486,26,0,7);c.stroke();if(!o){c.fillStyle="rgba(20,60,40,.55)";c.beginPath();c.arc(450,486,22,0,7);c.fill();c.save();c.globalCompositeOperation="lighter";for(let k=0;k<7;k++){const a=t*1.3+k*.9,r=8+6*Math.sin(t*2+k);c.fillStyle="rgba(125,255,178,.55)";c.beginPath();c.arc(450+Math.cos(a)*r,486+Math.sin(a)*r,3,0,7);c.fill()}c.restore();for(let k=0;k<8;k++){const a=k*Math.PI/4;c.fillStyle="#9aa6c8";c.beginPath();c.arc(450+Math.cos(a)*30,486+Math.sin(a)*30,2.2,0,7);c.fill()}}trim("fiss",()=>{c.beginPath();c.arc(450,486,34,0,7);c.stroke()})});
 // frost dome
 part("dome",o=>{c.beginPath();c.arc(450,312,30,Math.PI,0);if(o){c.stroke();return}c.fillStyle="rgba(180,220,255,.35)";c.fill();c.strokeStyle="#dff1ff";c.lineWidth=2;c.stroke();c.fillStyle="#7aa8ff";c.fillRect(438,300,8,12);c.fillStyle="#bfe0ff";c.beginPath();c.arc(458,306,5,0,7);c.fill()});
 // geiger scanner
 part("geiger",o=>{c.beginPath();c.roundRect(356,280,30,40,6);if(o){c.stroke();return}c.fillStyle=metal(356,386);c.fill();c.strokeStyle="#7dffb2";c.lineWidth=2;c.beginPath();c.moveTo(371,280);c.lineTo(371,256);c.stroke();if(Math.sin(t*7)>.6){c.fillStyle="#7dffb2";for(let k=0;k<3;k++){c.beginPath();c.arc(371+Math.cos(k*2+t)*14,250+Math.sin(k*2.3+t)*8,2,0,7);c.fill()}}});
 part("hlc",o=>{c.beginPath();c.arc(488,300,13,0,7);if(o){c.stroke();return}c.fillStyle="#0f1530";c.fill();c.strokeStyle="#7dffb2";c.lineWidth=2;c.stroke();const a=-Math.PI/2+((t*.25)%1)*Math.PI*2;c.beginPath();c.moveTo(488,300);c.lineTo(488+Math.cos(a)*10,300+Math.sin(a)*10);c.stroke()});
 // navigation mast (skill: practical)
 c.strokeStyle=svc("prac")?"#ffb547":"#dfe9ff";c.lineWidth=3;c.beginPath();c.moveTo(498,250);c.lineTo(540,206);c.stroke();c.fillStyle=svc("prac")?"#ffb547":"#5ec8ff";c.beginPath();c.arc(542,203,6,0,7);c.fill();
 // star-life spectrograph
 part("spec",o=>{c.beginPath();c.roundRect(530,236,26,18,4);if(o){c.stroke();return}c.fillStyle=metal(530,556);c.fill();const sp=["#ff4d4d","#ffb347","#fff35c","#7dff7a","#5ec8ff","#a07aff"];sp.forEach((col,k)=>{c.fillStyle=col;c.fillRect(560+k*5,240,4,10)})});
 // comms dish
 part("dish",o=>{c.lineWidth=o?2:4;if(!o)c.strokeStyle="#dfe9ff";c.beginPath();c.moveTo(505,272);c.lineTo(588,212);c.stroke();c.save();c.translate(608,196);c.rotate(-.6);c.beginPath();c.moveTo(-42,-4);c.quadraticCurveTo(0,34,42,-4);c.quadraticCurveTo(0,6,-42,-4);if(o){c.stroke();c.restore()}else{const dg=c.createLinearGradient(-42,0,42,20);dg.addColorStop(0,"#e8eefc");dg.addColorStop(1,"#5a6485");c.fillStyle=dg;c.fill();c.strokeStyle="#dfe9ff";c.lineWidth=2;c.beginPath();c.moveTo(0,16);c.lineTo(0,-22);c.stroke();c.fillStyle="#5ee0ff";c.beginPath();c.arc(0,-24,4,0,7);c.fill();c.restore();for(let k=0;k<3;k++){const r=((t*40+k*30)%90)+20;c.strokeStyle=`rgba(94,224,255,${1-r/110})`;c.lineWidth=2;c.beginPath();c.arc(628,176,r,-1.4,-.2);c.stroke()}}});
 // telescope
 part("tele",o=>{c.save();c.translate(330,215);c.rotate(-.7);c.beginPath();c.roundRect(-20,-90,40,140,8);if(o)c.stroke();else{c.fillStyle=metal(-20,20);c.fill();c.fillStyle="#1c2a55";c.beginPath();c.ellipse(0,-90,18,6,0,0,7);c.fill()}c.restore()});
 // guidance computer (skill: graphs) at the nose
 c.fillStyle=svc("graph")?"#ffb547":"#5ec8ff";c.beginPath();c.arc(450,134,6+(svc("graph")?2*Math.sin(t*6):0),0,7);c.fill();
 // inertial navigator gyro ring
 part("inav",o=>{c.lineWidth=o?2:3;if(!o)c.strokeStyle="rgba(255,154,60,.9)";c.beginPath();c.ellipse(450,180,40,9*Math.abs(Math.sin(t*1.2))+3,0,0,7);c.stroke()});
 // multi-band scanner prism + rainbow fan
 part("scan",o=>{c.beginPath();c.moveTo(450,92);c.lineTo(462,112);c.lineTo(438,112);c.closePath();if(o){c.stroke();return}c.fillStyle="rgba(220,240,255,.9)";c.fill();const cols=["#ff4d4d","#ffb347","#fff35c","#7dff7a","#5ec8ff","#a07aff"];cols.forEach((col,k)=>{c.strokeStyle=col;c.globalAlpha=.35+.35*pulse;c.lineWidth=2;c.beginPath();c.moveTo(450,96);c.lineTo(420+k*12,40);c.stroke()});c.globalAlpha=1});
 // sonar rings
 part("sonar",o=>{if(o){c.beginPath();c.arc(450,110,30,Math.PI*1.1,Math.PI*1.9);c.stroke();return}const r=(t*60)%140;c.strokeStyle=`rgba(94,224,255,${1-r/140})`;c.lineWidth=2;c.beginPath();c.arc(450,110,r+10,Math.PI*1.05,Math.PI*1.95);c.stroke()});
 // orbital autopilot ring
 part("orbit",o=>{c.lineWidth=2;if(!o)c.strokeStyle="rgba(255,122,217,.7)";c.beginPath();c.ellipse(450,420,150,40,-.2,0,7);c.stroke();if(!o){const a=t*1.4;c.fillStyle="#ff7ad9";c.beginPath();c.arc(450+Math.cos(a)*150*Math.cos(-.2)-Math.sin(a)*40*Math.sin(-.2),420+Math.cos(a)*150*Math.sin(-.2)+Math.sin(a)*40*Math.cos(-.2),5,0,7);c.fill()}});
 // service spanners on skills below 50%
 [["graph",450,134],["prac",542,203],["units",500,560],["form",520,300],["eq",450,700]].forEach(([k,x,y])=>{if(!svc(k))return;c.save();c.translate(x+18,y-18);c.fillStyle="#ffb547";c.strokeStyle="#1b1000";c.lineWidth=2;c.beginPath();c.arc(0,0,13,0,7);c.fill();c.font='800 15px Inter';c.fillStyle="#1b1000";c.textAlign="center";c.fillText("⚠",0,5);c.restore()});
 if(opt.particles)opt.particles.forEach(q=>{c.save();c.globalCompositeOperation="lighter";const g=c.createRadialGradient(q.x,q.y,0,q.x,q.y,q.r*3);g.addColorStop(0,q.col);g.addColorStop(1,"rgba(0,0,0,0)");c.fillStyle=g;c.beginPath();c.arc(q.x,q.y,q.r*3,0,7);c.fill();c.fillStyle="#fff";c.beginPath();c.arc(q.x,q.y,q.r*.6,0,7);c.fill();c.restore()});
 if(opt.sparks&&opt.focus&&PART_AT[opt.focus]){const [x,y]=PART_AT[opt.focus],u=opt.sparks;for(let k=0;k<24;k++){const a=k*Math.PI/12,r=30+u*150;c.strokeStyle=`rgba(255,230,160,${1-u})`;c.lineWidth=2.5;c.beginPath();c.moveTo(x+Math.cos(a)*r*.75,y+Math.sin(a)*r*.75);c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);c.stroke()}}
 // focus highlight for the unlock moment
 if(opt.focus&&PART_AT[opt.focus]){const [x,y]=PART_AT[opt.focus],k=opt.flash||0;c.strokeStyle=`rgba(245,179,1,${.9*k})`;c.lineWidth=4;c.beginPath();c.arc(x,y,60+40*(1-k),0,7);c.stroke();const g=c.createRadialGradient(x,y,0,x,y,140);g.addColorStop(0,`rgba(255,240,200,${.55*k})`);g.addColorStop(1,"rgba(255,240,200,0)");c.fillStyle=g;c.beginPath();c.arc(x,y,140,0,7);c.fill()}
 c.restore()}
