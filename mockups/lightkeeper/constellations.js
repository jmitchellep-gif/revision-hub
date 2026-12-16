/* Finished sub-topics (John, 16 Dec 2026).
   DEFAULT = TRAIL: stars keep their even spacing along the arm (progress reads from the core outwards). When every star in a
   sub-topic is Bright, a thin line follows the arm through its stars and stays; dashed while one of them is fading.
   ?figures=1 shows the earlier idea below (stars drawn into named constellation figures), kept for comparison.

   Sub-topic constellations (first draft, 16 Dec 2026).
   When every star in a sub-topic is Bright, thin lines join its stars into a small named figure that stays for good
   (earned stays earned). If a star in it later fades, its lines turn dashed until the star is reviewed.
   This file is the ONE source of the star layout tweaks and the figures, shared by map.html (colour galaxy) and chart.html
   (pre-launch star chart), so the two views always line up.

   How a figure is placed: each sub-topic's stars occupy a stretch of their arm. A point [u, v] sits at
   u = along the arm (-1 = the sub-topic's inner end, 1 = its outer end) and v = across the arm (-1 .. 1 of the band, see bandW),
   so every star stays on its painted arm and the figure bends with the arm.
   Stars fill the figure's star points in teaching order. A point marked "f" is a faint field star: unnamed, not clickable,
   only there to complete the figure of a 2-star sub-topic, just as real constellations use faint stars. */
(function(){
"use strict";
const F="f";
/* figures, by sub-topic name. pts: [u, v] or [u, v, "f"]; lines: pairs of point indices; ar: the figure's length / width */
const FIGS={
 "Movement and position":{name:"The Arrow",ar:2.4,pts:[[-1,0],[.35,.95],[.42,-.95],[1,0]],lines:[[0,3],[1,3],[2,3]]},
 "Forces, movement, shape and momentum":{name:"The Spring",ar:3.2,pts:[[-1,0],[-.7,-.95],[-.42,.95],[-.14,-.95],[.14,.95],[.42,-.95],[.7,.95],[1,0]],lines:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7]]},
 "Energy and voltage in circuits":{name:"The Circuit",ar:2.6,pts:[[-1,-.85],[-1,.85],[-.33,.85],[.33,.85],[1,.85],[1,-.85],[0,-.85]],lines:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,0]]},
 "Mains electricity":{name:"The Plug",ar:1.4,pts:[[-.75,.9],[1,0],[-.75,-.9,F],[.15,0,F]],lines:[[0,2],[2,3],[3,0],[3,1]]},
 "Properties of waves":{name:"The Wave",ar:2,pts:[[-1,.9],[0,-.9],[1,.9]],lines:[[0,1],[1,2]]},
 "The electromagnetic spectrum":{name:"The Prism",ar:1.4,pts:[[-.85,-.9],[1,.75],[-.85,.9,F],[.05,0,F]],lines:[[0,2],[2,3],[3,0],[3,1]]},
 "Light and sound":{name:"The Bent Ray",ar:2.4,pts:[[-1,-.9],[0,0],[1,.35]],lines:[[0,1],[1,2]]},
 "Energy transfers":{name:"The Sankey",ar:2,pts:[[-1,0],[-.1,0],[.55,-.95],[1,.35]],lines:[[0,1],[1,2],[1,3]]},
 "Work and power":{name:"The Ramp",ar:1.3,pts:[[-1,-.85],[1,-.85],[1,.85]],lines:[[0,1],[1,2],[2,0]]},
 "Density and pressure":{name:"The Brick",ar:1.3,pts:[[-.9,-.85],[-.9,.85],[.9,.85],[.9,-.85]],lines:[[0,1],[1,2],[2,3],[3,0]]},
 "Ideal gas molecules":{name:"The Wanderer",ar:2,pts:[[-1,.4],[-.3,-.95],[.35,.95],[1,-.3]],lines:[[0,1],[1,2],[2,3]]},
 "Magnetism":{name:"The Horseshoe",ar:1.3,pts:[[-1,.85],[-1,-.85],[.6,.85,F],[.6,-.85,F]],lines:[[0,2],[2,3],[3,1]]},
 "Electromagnetism":{name:"The Compass",ar:1.6,pts:[[-1,0],[1,0],[0,.8,F],[0,-.8,F]],lines:[[0,2],[2,1],[1,3],[3,0]]},
 "Electromagnetic induction":{name:"The Spark",ar:1.5,pts:[[-1,.85],[1,-.85],[-.15,-.2,F],[.15,.45,F]],lines:[[0,2],[2,3],[3,1]]},
 "Radioactivity":{name:"The Nucleus",ar:1.7,pts:[[-1,0],[-.5,.9],[-.5,-.9],[.5,.9],[.5,-.9],[1,0]],lines:[[0,1],[1,3],[3,5],[5,4],[4,2],[2,0]]},
 "Fission and fusion":{name:"The Split",ar:1.4,pts:[[-1,0],[1,.85],[1,-.85],[0,0,F]],lines:[[0,3],[3,1],[3,2]]},
 "Motion in the universe":{name:"The Comet",ar:2.2,pts:[[-1,.85],[-.9,-.55],[.05,.1],[1,0]],lines:[[0,2],[1,2],[2,3]]},
 "Stellar evolution":{name:"The Lantern",ar:2.2,pts:[[-1,0],[1,0],[-.35,.85,F],[.3,0,F],[-.35,-.85,F]],lines:[[0,2],[2,3],[3,4],[4,0],[3,1]]}
};
/* the arm's half-width at distance d (image pixels), the same band chart.html draws */
const halfW=(A,d)=>46-32*(d/A.len);
/* the band a figure may use: narrower than the chart band near the core, where the painted arms crowd together, and never under 26 px at the tips */
const bandW=(A,d)=>Math.max(halfW(A,d)*.68,26);
/* teaching order on the arm (stars.js), with each sub-topic's stars kept together so it can make one figure:
   a sub-topic split into two runs joins up at its longer run (so Forces' "Scalars and vectors" moves out past "Movement and position") */
const FIGMODE=/[?&]figures=1/.test(location.search);
function order(ss){if(!FIGMODE)return ss;const runs=[];ss.forEach((s,i)=>{const r=runs[runs.length-1];if(r&&r.sub===s.sub)r.n++;else runs.push({sub:s.sub,n:1,at:runs.length})});
 const home={};runs.forEach(r=>{if(!home[r.sub]||r.n>home[r.sub].n)home[r.sub]=r});
 return ss.map((s,i)=>({s,i})).sort((a,b)=>home[a.s.sub].at-home[b.s.sub].at||a.i-b.i).map(o=>o.s)}
/* move each arm's stars into their figures; returns the figures with their points in image pixels */
function place(TOP,at){const RUNS=[];
 TOP.forEach(T=>{const A=T.arm;let run=null;T.nodes.forEach(n=>{if(!run||run.sub!==n.s.sub){run={t:T.i,sub:n.s.sub,nodes:[]};RUNS.push(run)}run.nodes.push(n)})});
 RUNS.forEach(r=>{const T=TOP[r.t],A=T.arm,fig=FIGS[r.sub];r.fig=fig;r.name=fig?fig.name:r.sub;r.id=r.nodes[0].s.id;if(!fig){r.pts=r.nodes.map(n=>({x:n.x,y:n.y,n}));r.lines=[];return}
  /* a figure keeps its own proportions (ar = length / width), so the sub-topic's stars draw closer together along the arm */
  const d0=r.nodes[0].d,d1=r.nodes[r.nodes.length-1].d,w=bandW(A,(d0+d1)/2),half=Math.min(Math.max(w,(d1-d0)/2),fig.ar*w);let k=0;
  /* keep figures clear of the crowded core, where the arms bunch together, and of the arm tip, where the topic's title sits */
  const mid=Math.min(Math.max((d0+d1)/2,A.len*.15+half),A.len*.92-half);
  r.pts=fig.pts.map(([u,v,f])=>{const d=mid+u*half,[x,y,a]=at(A,d),off=v*bandW(A,d),px=x-Math.sin(a)*off,py=y+Math.cos(a)*off;
   if(f===F)return{x:px,y:py,field:true};const n=r.nodes[k++];if(!n)return{x:px,y:py,field:true};n.x=px;n.y=py;n.d=d;n.a=a;return{x:px,y:py,n}});
  r.lines=fig.lines;r.nodes.forEach(n=>n.run=r)});
 return RUNS}
function placeTrail(TOP,at){const RUNS=[];
 TOP.forEach(T=>{let run=null;T.nodes.forEach(n=>{if(!run||run.sub!==n.s.sub){run={t:T.i,sub:n.s.sub,nodes:[],arm:T.arm,at,trail:true};RUNS.push(run)}run.nodes.push(n)})});
 RUNS.forEach(r=>{r.id=r.t+1+":"+r.sub;r.name=r.sub;r.pts=r.nodes.map(n=>({x:n.x,y:n.y,n}))});return RUNS}
/* earned stays earned: once every star in a figure has been Bright, the figure is kept (this device; the Sheet later) */
/* earned per whole sub-topic, even where its stars sit in two runs on the arm */
function earn(RUNS,stageOf,fadingOf){let E={};try{E=JSON.parse(localStorage.getItem(FIGMODE?"lk-const":"lk-trail")||"{}")}catch(e){}
 const key=r=>r.t+1+":"+r.sub,all={},fade={};RUNS.forEach(r=>{const k=key(r);all[k]=(all[k]??true)&&r.nodes.every(n=>stageOf(n)===3);fade[k]=fade[k]||r.nodes.some(n=>fadingOf(n)||stageOf(n)<3)});
 RUNS.forEach(r=>{const k=key(r);if(all[k])E[k]=1;r.earned=!!E[k];r.fade=fade[k]});
 try{localStorage.setItem(FIGMODE?"lk-const":"lk-trail",JSON.stringify(E))}catch(e){}}
/* ?const=all (demo): draw every figure as if earned, with its name */
const DEMO=/[?&]const=all/.test(location.search);
const placeAny=(TOP,at)=>FIGMODE?place(TOP,at):placeTrail(TOP,at);
/* draw the figures. ctx: canvas; SC: image -> screen; o: {col, alpha, k, focus, only(t)} */
function draw(ctx,RUNS,SC,o){if(!FIGMODE)return drawTrail(ctx,RUNS,SC,o);RUNS.forEach(r=>{if(!r.fig||!(r.earned||DEMO)||(o.only&&!o.only(r.t)))return;const q=r.pts.map(p=>SC(p.x,p.y)),k=o.k;
 ctx.save();ctx.globalAlpha=o.alpha*(o.focus>=0&&r.t!==o.focus?.45:1);ctx.strokeStyle=o.col;ctx.fillStyle=o.col;ctx.lineWidth=1.3;ctx.lineCap="round";
 if(r.fade&&!DEMO)ctx.setLineDash([5,4]);
 /* lines stop short of each point so the stars stay crisp */
 r.lines.forEach(([i,j])=>{const a=q[i],b=q[j],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),ga=(r.pts[i].field?4:10)*k,gb=(r.pts[j].field?4:10)*k;if(L<ga+gb+2)return;
  ctx.beginPath();ctx.moveTo(a[0]+dx/L*ga,a[1]+dy/L*ga);ctx.lineTo(b[0]-dx/L*gb,b[1]-dy/L*gb);ctx.stroke()});
 ctx.setLineDash([]);r.pts.forEach((p,i)=>{if(!p.field)return;ctx.globalAlpha=o.alpha*.9;ctx.beginPath();ctx.arc(q[i][0],q[i][1],1.7*k,0,7);ctx.fill()});ctx.restore()})}
/* trail: a line along the arm's centre-line from star to star, stopping short of each star so the stars stay crisp */
function drawTrail(ctx,RUNS,SC,o){RUNS.forEach(r=>{if(r.nodes.length<2||!(r.earned||DEMO)||(o.only&&!o.only(r.t)))return;const k=o.k,gap=12*k;
 ctx.save();ctx.globalAlpha=o.alpha*(o.focus>=0&&r.t!==o.focus?.45:1);ctx.strokeStyle=o.col;ctx.lineWidth=o.w||2;ctx.lineCap="round";ctx.lineJoin="round";if(r.fade&&!DEMO)ctx.setLineDash([6,5]);
 for(let i=0;i<r.nodes.length-1;i++){const a=r.nodes[i],b=r.nodes[i+1],[ax,ay]=SC(a.x,a.y),[bx,by]=SC(b.x,b.y);ctx.beginPath();let on=false;
  for(let d=a.d;d<=b.d+.01;d+=3){const [x,y]=r.at(r.arm,Math.min(d,b.d)),[px,py]=SC(x,y);if(Math.hypot(px-ax,py-ay)<gap||Math.hypot(px-bx,py-by)<gap)continue;on?ctx.lineTo(px,py):ctx.moveTo(px,py);on=true}
  ctx.stroke()}ctx.restore()})}
/* where to letter a figure's name (screen): beside the figure's centre, on the side away from the arm's spine */
function labelAt(r,SC){const xs=r.pts.map(p=>SC(p.x,p.y));const cx=xs.reduce((s,p)=>s+p[0],0)/xs.length,cy=xs.reduce((s,p)=>s+p[1],0)/xs.length,
 x0=Math.min(...xs.map(p=>p[0])),x1=Math.max(...xs.map(p=>p[0])),y0=Math.min(...xs.map(p=>p[1])),y1=Math.max(...xs.map(p=>p[1]));return{cx,cy,x0,x1,y0,y1}}
/* where an arm's title hangs: on the arm's centre-line just past its outermost star (figures move stars off the spine) */
function tip(T,at){const d=Math.max(...T.nodes.map(n=>n.d))+12,[x,y,a]=at(T.arm,d);return{x,y,a}}
window.LK_CONST={tip,FIGS,FIGMODE,order,place:placeAny,earn,draw,labelAt,DEMO,halfW};
})();
