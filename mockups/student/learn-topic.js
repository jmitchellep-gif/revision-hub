/* Puts a topic's map, points and flashcards in place for learn.js, for topics whose words are all in notes/<topic>.js: learn-electricity.js, learn-forces.js and so on.
   all = one entry for each star, in the order of the map: {star, only, map, points, cards, long}. A section's name on the map is the one in the notes.
   only: '4PH1' leaves a Physics only star out for Double Award, so the numbers of the sections always match. lessons: false means the stars have no lesson here. */
const LEARN_EQ=t=>t.replace(/ /g,'&nbsp;');      // an equation stays on one line
function LEARN_TOPIC(t,all){
 const on=all.filter(x=>!x.only||x.only===LK_ROUTE),n=on.length,by=k=>on.flatMap((x,i)=>(x[k]||[]).map(c=>[i,...c]));
 (window.COSMOS_NOTES=window.COSMOS_NOTES||{})[t]={art:`img/topic-${t}-big.webp`,square:true,left:Math.ceil(n/2),thirds:[0,Math.ceil(n/3),Math.ceil(2*n/3)],ready:on.map(x=>x.star),lessons:false,
  map:on.map(x=>['',...x.map]),points:on.map(x=>x.points),cards:by('cards'),long:by('long'),together:[],beside:{},calc:{}}}
