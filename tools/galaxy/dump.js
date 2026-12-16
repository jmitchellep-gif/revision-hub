const dir=process.argv[2];global.window={};require(dir+"/stars.js");const STARS=window.LK_STARS;
eval(require("fs").readFileSync("/home/claude/scratch/geom.js","utf8").replace("const ARMS","var ARMS"));
const out=ARMS.map((P,i)=>{const A=smooth(P),ss=STARS.filter(s=>s.t===i+1),subs=new Set(ss.map(s=>s.sub)).size,start=A.len*.1,step=(A.len*.95-start)/(ss.length-1+(subs-1)*.6);let d=start,prev=null;
 const stars=ss.map(s=>{if(prev&&s.sub!==prev)d+=step*.6;prev=s.sub;const r={id:s.id,d};d+=step;return r});
 const pts=[];for(let e=0;e<=A.len;e+=1){const [x,y,a]=at(A,e);pts.push([x,y,e])}return{len:A.len,pts,stars}});
require("fs").writeFileSync("/home/claude/scratch/arms.json",JSON.stringify(out));
