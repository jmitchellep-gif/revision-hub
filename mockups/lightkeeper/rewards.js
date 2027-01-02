/* Cosmos rewards: the quote for each big moment, and the 33 topic and core skill slots (strand 5, "Build the story, rewards and artefacts").
   Rules settled by John on 25 Dec 2026 (docs/reward-paths.md):
   - artefact: a topic's first star lit; the ninth, for the core skills, when the first core skill star is lit (John 28 Dec; trigger ours) · space image: a topic finished (every star lit) · book: a topic mastered (every star Main-sequence)
   - rocketry: finishing, then mastering, each of the 4 core skills (8 cards)
   - quotes: they belong to the big moments, one each (moments.js, "Finish the rocket and launch for the demo", lists the moments and plays them)
   Load after artefacts.js (needs LK_ARM, LK_RULES, LK_MEETS). The Collection shelves in home-7.html are to read LK_SLOTS and LK_EARNED.
   Space images and rocketry cards arrive in a fixed order, whichever topic or skill earns them, so the photos travel further
   from home and the rocketry cards run in date order (ours, not John's). Card design, wrapper and binder: ChatGPT's (brief 2026-12-25-quote-cards-claude.md). */
(function(){
"use strict";
/* ok:false = not on the site yet (wording not confirmed against the original). check = what is still to be checked.
   yr = what the card shows after the name (John, 1 Jan 2027: "Just the name and date is OK, unless a source is needed for context"); src stays as our record, off the card. */
/* Portraits (qp-*.webp): drawn by ChatGPT in the Radioactivity Lab style, approved by John 2 Jan 2027 ("i'm happy with all these portraits"); slight smile, no props. Bell Burnell = lab picture j06. */
window.LK_QUOTES={
 "opening":{q:"Though my soul may set in darkness, it will rise in perfect light; I have loved the stars too fondly to be fearful of the night.",
  who:"Sarah Williams",yr:"1867",src:"The Old Astronomer, 1867",img:"img/quotes/qp-williams.webp",credit:"",ok:true,
  note:"No known photograph of her: a drawing by ChatGPT of the idea, not a likeness (John, 2 Jan 2027). Replaces Charlie Bowater's painting."},
 "first-star":{q:"We are all in the gutter, but some of us are looking at the stars.",
  who:"Oscar Wilde",yr:"1892",src:"Lady Windermere's Fan, 1892",img:"img/quotes/qp-wilde.webp",credit:"",ok:true},
 "rocket-built":{q:"For all but a vanishingly brief instant near the dawn of history, the word \u2018ship\u2019 will mean \u2013 \u2018spaceship.\u2019",
  who:"Arthur C. Clarke",yr:"1965",src:"\"Ships for the Stars\", Voices from the Sky, 1965",img:"img/quotes/qp-clarke.webp",credit:"",ok:true,
  check:"Widely quoted wording, chosen by John (2 Jan 2027); NOT checked against the book (all copies online are loan-only). A reader's 1969 Mayflower paperback has: For all but a brief moment near the dawn of history, the word 'ship' will mean simply - 'spaceship.'"},
 "launch":{who:"Carl Sagan",yr:"1994",src:"Pale Blue Dot, 1994",ok:true,in:"pale-blue-dot.js",
  note:"Words, voice and picture are in pale-blue-dot.js (LK_PBD), as John supplied them."},
 "doors":{q:"For myself, I declare I don\u2019t know anything about it. But the sight of the stars always makes me dream\u2026",
  who:"Vincent van Gogh",yr:"1888",src:"Letter to his brother Theo, Arles, July 1888",img:"img/quotes/qp-vangogh.webp",credit:"",ok:true,
  checked:"vangoghletters.org letter 638, Van Gogh Museum translation"},
 "core":{q:"Philosophy is written in this grand book, the universe\u2026 It is written in the language of mathematics\u2026",
  who:"Galileo Galilei",yr:"1623",src:"The Assayer, 1623, translated by Stillman Drake (Discoveries and Opinions of Galileo, Doubleday Anchor, 1957, pp. 237\u2013238)",img:"img/quotes/qp-galileo.webp",credit:"",ok:true,
  checked:"John's cut (1 Jan 2027, replaces Marie Curie). Checked against the scan of Drake's 1957 translation on archive.org (B-001-001-741), pp. 237\u2013238."},
 "all-lit":{q:"There is stardust in your veins, we are literally, ultimately children of the stars.",
  who:"Jocelyn Bell Burnell",yr:"2012",src:"Euroscience Open Forum, Dublin, 2012",img:"img/quotes/qp-bellburnell.webp",credit:"",ok:true,
  checked:"Irish Times, 16 Jul 2012, \"The secret is in the stars\""},
 "all-main":{q:"Poets say science takes away from the beauty of the stars\u2014mere globs of gas atoms. Nothing is \u201cmere.\u201d I too can see the stars on a desert night, and feel them. But do I see less or more? \u2026 It does not do harm to the mystery to know a little about it. For far more marvelous is the truth than any artists of the past imagined!",
  who:"Richard Feynman",yr:"1963",src:"The Feynman Lectures on Physics, 1963",img:"img/quotes/qp-feynman.webp",credit:"",ok:true,
  checked:"Vol. I, ch. 3, footnote 1, word for word from the Caltech page (John pasted the whole footnote, 25 Dec): https://www.feynmanlectures.caltech.edu/I_03.html",
  cut:"John's final cut (1 Jan 2027): the vast-pattern passage left out, marked with an ellipsis; ends \"imagined!\" as on the Caltech page; US spelling \"marvelous\" as printed"}
};

/* The card faces (John, 2 Jan 2027): 24 cards in three sets, each a front (out of the pack) and a back (after it turns over), 940 x 1316.
   Made by the script in design-collaboration/briefs/2027-01-02-card-faces-all-claude/source/. front, back = the two sides; thumb = the small front for the Collection. */
const FACE=n=>({front:"img/cards/faces/"+n+"-front.webp",back:"img/cards/faces/"+n+"-back.webp",thumb:"img/cards/faces/small/"+n+".webp"});
Object.entries({"opening":"1-williams","first-star":"2-wilde","rocket-built":"3-clarke","launch":"4-sagan","doors":"5-van-gogh","core":"6-galileo","all-lit":"7-bell-burnell","all-main":"8-feynman"})
 .forEach(([id,n])=>Object.assign(LK_QUOTES[id],FACE("quotes-"+n)));
const ROCKET_FACE=["1926","1944","1957","1961","1969","1977","2008","2026"];

const TOPIC=["Forces","Electricity","Waves","Energy","Matter","Magnetism","Radioactivity","Astrophysics"];
const ART=["hammer-feather","tesla-coil","galileo-telescope","heat-shield","depth-gauge","lodestone-compass","curie-notebook","golden-record"];

/* The 16 picture cards (first draft, 25 Dec). Each: the real photo from its agency (img/cards/, at most 1600 px), its credit,
   a title, two or three facts and the sources they are checked against. src[0] is the photo's own page. No story text.
   space images: the nth topic finished earns the nth photo (John 22 Dec: the most famous mixed with recent ones; none repeat the rocketry cards) */
const NIL="https://images.nasa.gov/details/";
const IMAGES=[
 {id:"blue-marble",name:"The Blue Marble",line:"The whole Earth, Apollo 17, 7 Dec 1972",credit:"NASA",
  facts:["Taken by the Apollo 17 crew on their way to the Moon.","It runs from the Mediterranean Sea to the south polar ice cap, the first time an Apollo flight path allowed a photo of it.","Almost the whole coastline of Africa can be seen."],
  src:[["NASA image AS17-148-22727",NIL+"as17-148-22727"]]},
 {id:"earthrise",name:"Earthrise",line:"Earth from the Moon, Apollo 8, 24 Dec 1968",credit:"NASA",
  facts:["Taken from lunar orbit on Christmas Eve 1968.","The Moon's horizon in the photo is about 570 km from the spacecraft; Earth is about 386,000 km away.","The line between day and night crosses Africa."],
  src:[["NASA image AS08-14-2383",NIL+"as08-14-2383"]]},
 {id:"saturn",name:"The Day the Earth Smiled",line:"Saturn backlit by the Sun, Cassini, 19 Jul 2013",credit:"NASA/JPL-Caltech/SSI",
  facts:["Cassini passed into Saturn's shadow, so the Sun was hidden behind the planet and the rings were lit from behind.","It is 141 photos joined together, spanning about 650,000 km.","Earth is in it too, as a tiny dot. People on Earth were told in advance, the first time a photo of Earth from that far away was announced."],
  src:[["NASA image PIA17172",NIL+"PIA17172"]]},
 {id:"pluto-heart",name:"Pluto's heart",line:"New Horizons, 14 Jul 2015",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute",
  facts:["Taken by NASA's New Horizons spacecraft as it flew past Pluto.","The colours are enhanced to show the differences between parts of the surface.","It shows details as small as 1.3 km."],
  src:[["NASA image PIA19952",NIL+"PIA19952"]]},
 {id:"pillars",name:"Pillars of Creation",line:"James Webb Space Telescope, released 19 Oct 2022",credit:"NASA, ESA, CSA, STScI; J. DePasquale, A. Koekemoer, A. Pagan (STScI)",
  facts:["Columns of cool gas and dust in the Eagle Nebula (M16), about 6,500 light years away.","In near-infrared light the gas and dust look partly see-through, and newly formed stars show as bright red dots.","Some of the young stars here are thought to be only a few hundred thousand years old."],
  src:[["ESA/Webb image weic2216a (the file used)","https://esawebb.org/images/weic2216a/"],["ESA/Webb: Pillars of Creation are star-filled","https://esawebb.org/news/weic2216/"]]},
 {id:"milky-way-heart",name:"The heart of the Milky Way",line:"Nancy Grace Roman Space Telescope, released 7 Dec 2026",credit:"NASA, STScI, Caltech/IPAC; image processing: Alyssa Pagan (STScI), Joseph DePasquale (STScI), Robert Hurt (Caltech/IPAC), Dario Fadda (STScI), Maxime Rizzo (NASA-GSFC)",
  facts:["About 300 million stars in one picture.","It is 28 of Roman's views joined together, about 10 gigapixels.","A supermassive black hole sits at the centre of our galaxy."],
  src:[["NASA: Roman reveals the Milky Way's heart","https://science.nasa.gov/missions/roman-space-telescope/nasas-roman-reveals-milky-way-heart-home-of-monster-black-hole/"]]},
 {id:"m87",name:"The first photo of a black hole",line:"M87*, Event Horizon Telescope, released 10 Apr 2019",credit:"EHT Collaboration (CC BY 4.0)",
  facts:["The black hole at the centre of the galaxy Messier 87.","The dark centre is the black hole's shadow; its event horizon is just under 40 billion km across.","The bright ring is about 40 microarcseconds across."],
  src:[["ESO image eso1907a","https://www.eso.org/public/images/eso1907a/"]]},
 {id:"webb-deep-field",name:"Webb's First Deep Field",line:"James Webb Space Telescope, released 12 Jul 2022",credit:"NASA, ESA, CSA, STScI",
  facts:["Thousands of galaxies, seen in near-infrared light.","The gravity of the galaxy cluster SMACS 0723 bends the light of galaxies far behind it, so they look stretched or doubled.","The tiniest, most distant galaxies look clumpier than galaxies near us."],
  src:[["NASA image webb_first_deep_field",NIL+"webb_first_deep_field"]]}];
/* rocketry: the nth core skill milestone (a skill finished or mastered) earns the nth card, in date order */
const ROCKETS=[
 {id:"goddard",name:"The first liquid-fuel rocket",line:"16 Mar 1926 · Robert Goddard",credit:"NASA",
  facts:["Robert Goddard beside his rocket, in the frame it was fired from at Auburn, Massachusetts.","It burned liquid oxygen and petrol.","By 1941 his larger rockets reached heights of 2,400 m."],
  src:[["NASA image: First flight of a liquid propellant rocket",NIL+"GSFC_20171208_Archive_e002224"]]},
 {id:"v2",name:"The first rocket to reach space",line:"20 Jun 1944 · the V-2",credit:"NASA",about:"A V-2 at White Sands, New Mexico, 1946",
  facts:["A V-2 test launch on 20 Jun 1944 reached about 175 km, above the edge of space.","The V-2 was a weapon. About 20,000 forced labourers from Nazi concentration camps died building it.","After the war, US Army teams launched more than sixty V-2s at White Sands."],
  src:[["NASA image 9131496",NIL+"9131496"],["Astronomy: MW 18014, 80 years later","https://www.astronomy.com/space-exploration/devils-bargain-remembering-mw-18014-80-years-later/"]]},
 {id:"sputnik",name:"The first satellite (Russian)",line:"4 Oct 1957 · Sputnik 1",credit:"NASA",about:"A full-size model at the Paris Air Show, 1975",cardCredit:"Photo: a replica of Sputnik 1",
  facts:["Launched by the Soviet Union.","A sphere 58 cm across, with a mass of 83.6 kg.","It took about 98 minutes to go once round Earth."],
  src:[["NASA image S76-22361",NIL+"S76-22361"],["NASA: Dawn of the space age","https://www.nasa.gov/history/dawn-of-the-space-age"]]},
 {id:"gagarin-tereshkova",name:"The first people in space",line:"1961 and 1963 · Yuri Gagarin and Valentina Tereshkova",credit:"",img:"img/cards/gagarin-tereshkova.jpg",note:"Picture made with AI from two photos, 1961 and 1963",
  facts:["On 12 Apr 1961, Yuri Gagarin, aged 27, became the first person to orbit Earth, in Vostok 1.","On 16 Jun 1963, Valentina Tereshkova, aged 26, became the first woman in space, in Vostok 6.","Her flight lasted 2 days, 23 hours and 12 minutes."],
  src:[["NASA: Vostok 1","https://www.nasa.gov/image-article/vostok-1-control-panel/"],["ESA: First woman in space","https://www.esa.int/About_Us/ESA_history/50_years_of_humans_in_space/First_woman_in_space_Valentina"]],
  check:"Photos chosen by John, 2 Jan 2027. Owner and licence NOT confirmed (Soviet-era press portraits, source not traced); swap if questioned. JOHN 2 Jan 05:25Z chose ChatGPT's COMBINED picture (ade59ff): face shapes match his originals, but ChatGPT re-rendered the skin texture and invented the suits below the helmets and the studio background, so the card says Picture made with AI from two photos. Earlier split pair (unchanged faces) kept as fallback: /mnt/project-files/design/gagarin-tereshkova-2-jan/fallback-split-chatgpt-with-line.jpg"},
 {id:"apollo-11",name:"People walk on the Moon",line:"20 Jul 1969 · Armstrong and Aldrin, with Collins",credit:"NASA",
  facts:["Buzz Aldrin walking near the lunar module Eagle; Neil Armstrong took the photo.","They landed in the Sea of Tranquillity.","Michael Collins stayed in orbit in the command module Columbia."],
  src:[["NASA image AS11-40-5903",NIL+"as11-40-5903"]]},
 {id:"voyager-1",name:"A probe leaves our solar system",line:"Launched 5 Sep 1977, into interstellar space 25 Aug 2012 · Voyager 1",credit:"NASA/JPL-Caltech/KSC",cardCredit:"Path drawn from NASA/JPL Horizons positions",
  facts:["Launched on a Titan/Centaur rocket from Kennedy Space Center.","On about 25 Aug 2012 it left the Sun's bubble of particles. By Sep 2013 it was about 19 billion km from the Sun.","Scientists knew from the plasma around it, which was more than 40 times denser than inside the bubble."],
  src:[["NASA image PIA21747",NIL+"PIA21747"],["NASA/JPL: Voyager 1 enters interstellar space","https://www.jpl.nasa.gov/news/nasa-spacecraft-embarks-on-historic-journey-into-interstellar-space"]]},
 {id:"falcon-1",name:"A private rocket reaches orbit",line:"28 Sep 2008 · Falcon 1",credit:"SpaceX, 2009",about:"Falcon 1's next launch, 14 Jul 2009",
  facts:["The first privately built liquid-fuel rocket to reach orbit.","The first three launches had all failed. Elon Musk said a fourth failure \"would have been absolutely game over\".","It took off from Kwajalein Atoll in the Pacific Ocean, carrying a 165 kg block in place of a satellite."],
  src:[["Space.com: SpaceX launches Falcon 1 into orbit","https://www.space.com/5905-spacex-successfully-launches-falcon-1-rocket-orbit.html"],["CBS News: 60 Minutes, 2014","https://www.cbsnews.com/news/tesla-and-spacex-elon-musks-industrial-empire"]],
  check:"JOHN 2 Jan 2027: the card is Flight 4 (28 Sep 2008, 23:15 UTC). The photo shows FLIGHT 5 (14 Jul 2009, SpaceX, public domain, Wikimedia Commons \"2009 Falcon 1 launches from Omelek Island 02.jpg\"); he chose it knowing that."},
 {id:"double-catch",name:"The whole rocket comes home",line:"21–22 Dec 2026 · Starship Flight 16",credit:"SpaceX",about:"Ship 43 held by the tower's arms at Starbase, Texas",cardCredit:"Photo: many photos from two days, combined. Andrew McCarthy",cardCreditUrl:"https://x.com/AJamesMcCarthy/status/2136474020480794878",
  facts:["Launched from Starbase, Texas, on 21 Dec 2026. Super Heavy Booster 23 flew back and was caught by the tower's arms about 6.5 minutes later.","Ship 43 released 24 Starlink satellites and went 14 times round Earth, about 275 km up.","About 22.5 hours after launch the tower caught the ship too: the first time both stages of a Starship came back on the same flight."],
  src:[["Spaceflight Now: Double catch","https://spaceflightnow.com/2026/12/22/double-catch-historic-milestone-for-spacexs-revolutionary-starship-launcher/"],["SpaceX photo, as published by autoevolution","https://www.autoevolution.com/news/starship-flight-16-in-glorious-photos-plus-the-juicy-details-of-a-mission-for-the-history-books-280332.html"]]}];

const slots=[];
/* short = the topic's short name (or "Core skills" for the ninth, t:0), for labels in the Collection */
ART.forEach((id,i)=>slots.push({id:"artefact-"+id,set:"artefact",n:i+1,t:i+1,short:TOPIC[i],img:"img/artefacts/"+id+".png",href:"artefact.html?a="+id,
 need:"Light your first "+TOPIC[i]+" star"}));
slots.push({id:"artefact-silicon-sphere",set:"artefact",n:9,t:0,short:"Core skills",img:"img/artefacts/silicon-sphere.png",href:"artefact.html?a=silicon-sphere",
 need:"Light your first core skill star"});
IMAGES.forEach((c,i)=>slots.push({...c,...FACE("iconic-"+(i+1)+"-"+c.id),id:"image-"+c.id,set:"image",n:i+1,img:"img/cards/"+c.id+".jpg",
 need:i?"Light every star in "+(i+1)+" topics":"Light every star in a topic"}));
for(let i=0;i<8;i++)slots.push({id:"book-"+(i+1),set:"book",n:i+1,href:"book-open.html?b="+i,
 need:i?"Make every star Main-sequence in "+(i+1)+" topics":"Make every star in a topic Main-sequence"});
ROCKETS.forEach((c,i)=>slots.push({...c,...FACE("rocketry-"+(i+1)+"-"+ROCKET_FACE[i]),id:"rocketry-"+c.id,set:"rocketry",n:i+1,img:c.img||(c.credit?"img/cards/"+c.id+".jpg":null),
 need:i?"Finish or master core skills ("+(i+1)+" of 8)":"Light every star in a core skill"}));
window.LK_SLOTS=slots;

/* Demo students: core skills are held as Mk levels (student.js mk, 0 to 3). Ours: Mk 2 counts as the skill finished, Mk 3 as mastered. */
function skillMilestones(){const S=window.LK_STUDENT&&LK_STUDENT.student;if(!S||!S.mk)return 0;return S.mk.reduce((n,m)=>n+(m>=2)+(m>=3),0)}
function topics(kind){const r=window.LK_ARMS&&LK_ARMS(kind);return r?r.length:0}
/* true when the demo student has this slot; null when no demo student is chosen */
window.LK_EARNED=function(slot){if(!(window.LK_STUDENT&&LK_STUDENT.student))return null;
 if(slot.set==="artefact")return slot.t===0?!!LK_CORE_FOUND():LK_MEETS(LK_ARM(slot.t),LK_RULES.artefact);
 if(slot.set==="image")return topics(LK_RULES.image)>=slot.n;
 if(slot.set==="book")return topics(LK_RULES.book)>=slot.n;
 if(slot.set==="rocketry")return skillMilestones()>=slot.n;
 return false};
})();
