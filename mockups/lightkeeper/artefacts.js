/* Cosmos plinth artefacts (window.LK_ARTEFACTS). Strand 5 (story and rewards) owns this file.
   One artefact per topic arm, in topic order, so "n of 8" is the topic number.
   Earned when every star on the arm is lit (as the Earth Home's plinths show it).
   Every fact and quote here must be exact and sourced: src lists where each one was checked.
   Only the Curie notebook has its full close-up so far; the others show their name and one line. */
window.LK_ARTEFACTS=[
 {id:"hammer-feather",t:1,name:"Hammer and feather",line:"Apollo 15, 1971: dropped together on the Moon, they landed at the same moment."},
 {id:"tesla-coil",t:2,name:"Tesla coil",line:"Man-made lightning, metres long."},
 {id:"galileo-telescope",t:3,name:"Galileo's telescope",line:"Saw Jupiter's moons in 1610 and changed our place in the universe."},
 {id:"heat-shield",t:4,name:"Parker Solar Probe's heat shield",line:"Faces the Sun at over 1,000 °C while the instruments behind stay near room temperature."},
 {id:"depth-gauge",t:5,name:"The Trieste's depth gauge",line:"Deepest dive ever, 1960: about 1,000 times atmospheric pressure."},
 {id:"lodestone-compass",t:6,name:"Lodestone compass",line:"A naturally magnetic rock that pointed sailors home."},
 {id:"curie-notebook",t:7,name:"Marie Curie's notebook",
  made:"Pierre and Marie Curie's laboratory notebooks, Paris, 1897 to 1900",
  line:"The notebooks in which the Curies recorded the discovery of polonium and radium. Radioactive dust from their ores is still on the pages.",
  quote:{text:"Sometimes we returned in the evening after dinner for another survey of our domain. Our precious products, for which we had no shelter, were arranged on tables and boards; from all sides we could see their slightly luminous silhouettes, and these gleamings, which seemed suspended in the darkness, stirred us with ever new emotion and enchantment.",
   who:"Marie Curie",where:"Pierre Curie, chapter V (1923), translated by Charlotte and Vernon Kellogg"},
  facts:[
   ["Still radioactive","The pages were turned by hands that had handled radium ores, so radioactive dust soaked into the paper and cloth covers. It is still active. The notebooks are held by the Bibliothèque nationale de France in Paris and are read only under a strict protocol."],
   ["Contaminated, not dangerous","Two of the notebooks are on show in the library's museum. Standing in front of the case for 10 minutes gives a dose of about 2 nSv: 5,000 times less than a day of natural background radiation."]],
  calc:{title:"How much of the radium is left?",rows:[
   ["time since 1898","128 years"],
   ["half-life of radium-226","1,600 years"],
   ["number of half-lives","128 ÷ 1,600"],
   ["","0.08"],
   ["fraction left","(½)<sup>0.08</sup>"],
   ["","0.95"]],
   end:"About 95% of the radium on the pages is still there."},
  src:[
   ["Marie Curie, Pierre Curie (1923), ch. V, Kellogg translation: Project Gutenberg eBook 69617","https://www.gutenberg.org/ebooks/69617"],
   ["BnF: Les cahiers de Marie Curie conservés à la BnF sont-ils radioactifs ?","https://www.bnf.fr/fr/les-cahiers-de-marie-curie-conserves-la-bnf-sont-ils-radioactifs"],
   ["Radium-226 half-life, 1,600 years: IAEA Live Chart of Nuclides","https://www-nds.iaea.org/relnsd/vcharthtml/VChartHTML.html"],
   ["BnF: Un héritage qui rayonne. Les carnets de Marie Curie","https://www.bnf.fr/fr/un-heritage-qui-rayonne-les-carnets-de-marie-curie"]]},
 {id:"golden-record",t:8,name:"Voyager's Golden Record",line:"Sounds and pictures of Earth, sent out of the solar system in 1977."}
];

/* Per-arm counts for the demo student: {lit,tot} for topic t, counting only the stars on this student's route.
   student.js strings follow LK_STARS_ALL order within each topic; Physics-only stars (route 4PH1) are skipped on 4SD0. */
window.LK_ARM=function(t){const D=window.LK_STUDENT,S=D&&D.student;if(!S)return null;const mod=(D.mod&&D.mod.lit)||[],row=S.stars[t-1]||"";
 const all=(window.LK_STARS_ALL||[]).filter(s=>s.t===t),vis=new Set((window.LK_STARS||[]).map(s=>s.id));let lit=0,tot=0;
 for(let j=0;j<row.length;j++){if(all.length&&all[j]&&!vis.has(all[j].id))continue;tot++;const c=row[j];if(c==="2"||c==="3"||c==="f"||c==="F"||mod.includes(t+":"+j))lit++}
 return {lit,tot}};
/* Arms for the demo student, in topic order. Null when no demo student is chosen.
   "half": at least half the arm's stars lit, which earns a book (John, 16 Dec 12:39Z).
   "all": every star on the arm lit, which earns its plinth artefact (same test as the Earth Home's plinths). */
window.LK_ARMS=function(kind){const S=window.LK_STUDENT&&LK_STUDENT.student;if(!S)return null;const out=[];
 S.stars.forEach((row,i)=>{const a=LK_ARM(i+1);if(a.tot&&(kind==="half"?a.lit>=Math.ceil(a.tot/2):a.lit===a.tot))out.push(i+1)});return out};
