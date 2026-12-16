/* Star layout and finished arms, shared by map.html (colour galaxy) and chart.html (pre-launch star chart), so both views line up.
   John, 16 Dec 2026: no lines or constellations. Stars sit at natural spots within their arm, still in steady teaching order from
   the core outwards, and an arm whose every star is Bright glows at full brightness.
   Demo switches: ?const=all = every star Bright; ?bright=1,7 = every star on those arms Bright. */
(function(){
"use strict";
const Q=location.search,ALL=/[?&]const=all/.test(Q),BR=(()=>{const m=Q.match(/[?&]bright=([\d,]+)/);return m?new Set(m[1].split(",").map(Number)):null})();
/* the arm's half-width at distance d (image pixels), as chart.html draws it */
const halfW=(A,d)=>46-32*(d/A.len);
/* a steady 0..1 number from a star's id, so its spot never changes between visits or views */
const hash=s=>{let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return(h>>>0)/4294967296};
/* nudge each star off the spine: alternate sides so neighbours never line up, by a varied amount, and a little along the arm
   (never past its neighbours, so the order outwards stays clear). Kept inside the painted arm. */
function place(TOP,at){TOP.forEach(T=>{const A=T.arm,ns=T.nodes;ns.forEach((n,j)=>{const h=hash(n.s.id),h2=hash(n.s.id+"~"),
  gapPrev=j?n.d-ns[j-1].d:30,gapNext=j<ns.length-1?ns[j+1].d-n.d:30,along=(h2-.5)*.3*Math.min(gapPrev,gapNext),d=n.d+along,
  side=(j%2?1:-1)*(h2>.85?-1:1),v=side*(.18+.42*h),[x,y,a]=at(A,d),off=v*Math.min(halfW(A,d),Math.max(18,halfW(A,d)*.75));
  n.d=d;n.a=a;n.x=x-Math.sin(a)*off;n.y=y+Math.cos(a)*off})})}
/* demo overrides of a star's stage */
const forced=n=>ALL||(BR&&BR.has(n.ti+1));
/* an arm is finished when every one of its stars is Bright (a fading star still counts: earned stays earned; its own mark asks for review) */
const done=T=>T.nodes.length>0&&T.nodes.every(n=>n.st===3);
/* where an arm's title hangs: on the centre-line just past its outermost star */
function tip(T,at){const d=Math.max(...T.nodes.map(n=>n.d))+12,[x,y,a]=at(T.arm,d);return{x,y,a}}
window.LK_LAYOUT={place,forced,done,tip,halfW};
})();
