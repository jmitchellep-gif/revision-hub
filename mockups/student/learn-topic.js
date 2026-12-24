/* Puts a topic's map, points and flashcards in place for learn.js, for topics whose words are all in notes/<topic>.js: learn-electricity.js, learn-forces.js and so on.
   all = one entry for each star, in the order of the map: {star, only, map, points, cards, long}. A section's name on the map is the one in the notes.
   only: '4PH1' leaves a Physics only star out for Double Award, so the numbers of the sections always match. lessons: false means the stars have no lesson here. */
const LEARN_EQ=t=>t.replace(/ /g,'&nbsp;');      // an equation stays on one line
function LEARN_TOPIC(t,all){
 const cut=(l,k)=>{      // where to split the sections into k columns so that the longest column is as short as it can be
  const w=l.map(x=>x.map.length+1.2),sum=(a,b)=>w.slice(a,b).reduce((s,v)=>s+v,0);let best=null;
  const go=(at,cuts)=>{if(cuts.length===k){const m=Math.max(...cuts.map((c,i)=>sum(c,cuts[i+1]??w.length)));if(!best||m<best.m)best={m,cuts};return}for(let c=at+1;c<w.length;c++)go(c,[...cuts,c])};go(0,[0]);return best.cuts};
 const on=all.filter(x=>!x.only||x.only===LK_ROUTE),by=k=>on.flatMap((x,i)=>(x[k]||[]).map(c=>[i,...c]));
 (window.COSMOS_NOTES=window.COSMOS_NOTES||{})[t]={art:`img/topic-${t}-big.webp`,square:true,left:cut(on,2)[1],thirds:cut(on,3),ready:on.map(x=>x.star),lessons:false,
  map:on.map(x=>['',...x.map]),points:on.map(x=>x.points),cards:by('cards'),long:by('long'),together:[],beside:{},calc:{}}}
