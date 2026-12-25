/* Cosmos rewards: the quote for each big moment, and the 32 topic and core skill slots (strand 5, "Build the story, rewards and artefacts").
   Rules settled by John on 25 Dec 2026 (docs/reward-paths.md):
   - artefact: a topic's first star lit · space image: a topic finished (every star lit) · book: a topic mastered (every star Main-sequence)
   - rocketry: finishing, then mastering, each of the 4 core skills (8 cards)
   - quotes: they belong to the big moments, one each (moments.js, "Finish the rocket and launch for the demo", lists the moments and plays them)
   Load after artefacts.js (needs LK_ARM, LK_RULES, LK_MEETS). The Collection shelves in home-7.html are to read LK_SLOTS and LK_EARNED.
   Space images and rocketry cards arrive in a fixed order, whichever topic or skill earns them, so the photos travel further
   from home and the rocketry cards run in date order (ours, not John's). No pictures yet: img is null until they are chosen. */
(function(){
"use strict";
/* ok:false = not on the site yet (wording not confirmed against the original). check = what is still to be checked. */
window.LK_QUOTES={
 "opening":{q:"Though my soul may set in darkness, it will rise in perfect light; I have loved the stars too fondly to be fearful of the night.",
  who:"Sarah Williams",src:"The Old Astronomer, 1867",img:"img/quotes/qc-williams-milkyway.jpg",credit:"Photo: Steve Jurvetson, CC BY 2.0",ok:true},
 "first-star":{q:"We are all in the gutter, but some of us are looking at the stars.",
  who:"Oscar Wilde",src:"Lady Windermere's Fan, 1892",img:"img/quotes/qc-wilde.jpg",credit:"Photo: Napoleon Sarony, 1882, public domain",ok:true},
 "rocket-built":{q:"Earth is the cradle of humanity, but one cannot live in the cradle forever.",
  who:"Konstantin Tsiolkovsky",src:"1911",img:null,credit:"",ok:false,
  check:"The Russian is in his 1911 article and says \"planet\" and \"mind\"; this common English version is loose. Needs a checked translation."},
 "launch":{who:"Carl Sagan",src:"Pale Blue Dot, 1994",ok:true,in:"pale-blue-dot.js",
  note:"Words, voice and picture are in pale-blue-dot.js (LK_PBD), as John supplied them."},
 "doors":{q:"For myself, I declare I don\u2019t know anything about it. But the sight of the stars always makes me dream\u2026",
  who:"Vincent van Gogh",src:"Letter to his brother Theo, Arles, July 1888",img:"img/quotes/qc-vangogh.jpg",credit:"Painting: Vincent van Gogh, 1888, Mus\u00e9e d'Orsay, public domain",ok:true,
  checked:"vangoghletters.org letter 638, Van Gogh Museum translation"},
 "core":{q:"And we were very happy in spite of the difficult conditions under which we worked\u2026 A great tranquillity reigned in our poor, shabby hangar\u2026 We lived in a preoccupation as complete as that of a dream.",
  who:"Marie Curie",src:"Pierre Curie, 1923, translated by Charlotte and Vernon Kellogg",img:null,credit:"",ok:true,
  checked:"Project Gutenberg eBook 69617, chapter V. A different passage from the one on the Curie notebook artefact."},
 "all-lit":{q:"There is stardust in your veins, we are literally, ultimately children of the stars.",
  who:"Jocelyn Bell Burnell",src:"Euroscience Open Forum, Dublin, 2012",img:"img/quotes/qc-sagan-casa.jpg",credit:"Photo: Cassiopeia A, NASA/JPL-Caltech, false colour, public domain",ok:true,
  checked:"Irish Times, 16 Jul 2012, \"The secret is in the stars\""},
 "all-main":{q:"Poets say science takes away from the beauty of the stars\u2014mere globs of gas atoms. Nothing is \u201cmere.\u201d I too can see the stars on a desert night, and feel them. But do I see less or more? \u2026 A vast pattern\u2014of which I am a part\u2014perhaps my stuff was belched from some forgotten star, as one is belching there. \u2026 It does not do harm to the mystery to know a little about it. For far more marvelous is the truth than any artists of the past imagined!",
  who:"Richard Feynman",src:"The Feynman Lectures on Physics, 1963",img:"img/quotes/qc-feynman.jpg",credit:"Photo: Los Alamos National Laboratory, public domain",ok:true,
  checked:"Vol. I, ch. 3, footnote 1, word for word from the Caltech page (John pasted the whole footnote, 25 Dec): https://www.feynmanlectures.caltech.edu/I_03.html",
  cut:"Ours: three passages of the footnote joined by ellipses; US spelling \"marvelous\" as printed"}
};

const TOPIC=["Forces","Electricity","Waves","Energy","Matter","Magnetism","Radioactivity","Astrophysics"];
const ART=["hammer-feather","tesla-coil","galileo-telescope","heat-shield","depth-gauge","lodestone-compass","curie-notebook","golden-record"];

/* space images: the nth topic finished earns the nth photo (John 22 Dec: the most famous mixed with recent ones; none repeat the rocketry cards) */
const IMAGES=[
 ["blue-marble","The Blue Marble","The whole Earth, Apollo 17, 1972","NASA"],
 ["earthrise","Earthrise","Earth from the Moon, Apollo 8, 1968","NASA"],
 ["earthset","Earthset","Earth setting behind the Moon, taken by Christina Koch, Artemis II, 6 Apr 2026","NASA (licence to confirm)"],
 ["pluto-heart","Pluto's heart","New Horizons, 2015","NASA/JHUAPL/SwRI"],
 ["pillars","Pillars of Creation","Hubble, 1995","NASA/ESA"],
 ["milky-way-heart","The heart of the Milky Way","300 million stars in one mosaic, Roman Space Telescope, 7 Dec 2026","NASA, STScI, Caltech/IPAC"],
 ["m87","The first photo of a black hole","M87*, Event Horizon Telescope, 2019","EHT, CC BY 4.0 (to check)"],
 ["webb-deep-field","Webb's First Deep Field","James Webb Space Telescope, 2022","NASA, ESA, CSA, STScI"]];
/* rocketry: the nth core skill milestone (a skill finished or mastered) earns the nth card, in date order */
const ROCKETS=[
 ["goddard","The first liquid-fuelled rocket flies","1926 · Robert Goddard"],
 ["v2","A rocket reaches space for the first time","1944 · the V-2"],
 ["sputnik","The first satellite orbits Earth","1957 · Sputnik 1"],
 ["gagarin-tereshkova","People go into space","1961 and 1963 · Yuri Gagarin and Valentina Tereshkova"],
 ["apollo-11","People walk on the Moon","1969 · Armstrong and Aldrin, with Collins"],
 ["voyager-1","A probe reaches interstellar space","Launched 1977, crossed over 2012 · Voyager 1"],
 ["falcon-9","A used rocket flies again","2017 · Falcon 9"],
 ["artemis-2","People fly around the Moon again","2026 · Artemis II"]];

const slots=[];
ART.forEach((id,i)=>slots.push({id:"artefact-"+id,set:"artefact",n:i+1,t:i+1,img:"img/artefacts/"+id+".png",href:"artefact.html?a="+id,
 need:"Light your first "+TOPIC[i]+" star"}));
IMAGES.forEach(([id,name,line,credit],i)=>slots.push({id:"image-"+id,set:"image",n:i+1,name,line,credit,img:null,
 need:i?"Light every star in "+(i+1)+" topics":"Light every star in a topic"}));
for(let i=0;i<8;i++)slots.push({id:"book-"+(i+1),set:"book",n:i+1,href:"book-open.html?b="+i,
 need:i?"Make every star Main-sequence in "+(i+1)+" topics":"Make every star in a topic Main-sequence"});
ROCKETS.forEach(([id,name,line],i)=>slots.push({id:"rocketry-"+id,set:"rocketry",n:i+1,name,line,img:null,
 need:i?"Finish or master core skills ("+(i+1)+" of 8)":"Light every star in a core skill"}));
window.LK_SLOTS=slots;

/* Demo students: core skills are held as Mk levels (student.js mk, 0 to 3). Ours: Mk 2 counts as the skill finished, Mk 3 as mastered. */
function skillMilestones(){const S=window.LK_STUDENT&&LK_STUDENT.student;if(!S||!S.mk)return 0;return S.mk.reduce((n,m)=>n+(m>=2)+(m>=3),0)}
function topics(kind){const r=window.LK_ARMS&&LK_ARMS(kind);return r?r.length:0}
/* true when the demo student has this slot; null when no demo student is chosen */
window.LK_EARNED=function(slot){if(!(window.LK_STUDENT&&LK_STUDENT.student))return null;
 if(slot.set==="artefact")return LK_MEETS(LK_ARM(slot.t),LK_RULES.artefact);
 if(slot.set==="image")return topics(LK_RULES.image)>=slot.n;
 if(slot.set==="book")return topics(LK_RULES.book)>=slot.n;
 if(slot.set==="rocketry")return skillMilestones()>=slot.n;
 return false};
})();
