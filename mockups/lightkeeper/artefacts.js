/* Cosmos plinth artefacts (window.LK_ARTEFACTS). Strand 5 (story and rewards) owns this file.
   One artefact per topic arm, in topic order, so "n of 9" is the topic number, then a ninth for the core skills
   (t:0; John, 28 Dec: the core gets its own plinth). Topic artefacts are found when the arm's first star is lit, the core's
   when the first core skill star is lit (LK_RULES below; the core trigger is ours). LK_CORE_FOUND() tells you.
   Every fact and quote here must be exact and sourced: src lists where each one was checked.
   Every artefact has its full close-up (17-22 Dec). story = the short story shown when it's found (John, 28 Dec: "look good for now").
   The page shows only the story, the quote and the calculation (John, 28 Dec: "too much info… no need for references"); facts and
   src stay here as the record of where each claim was checked. */
window.LK_ARTEFACTS=[
 {id:"hammer-feather",placeholder:true,t:1,name:"Hammer and feather",
  story:"On the Moon in 1971, astronaut Dave Scott dropped a hammer and a falcon feather at the same moment, and they hit the ground together. With no air to hold the feather back, both fell at the same rate, just as Galileo had worked out.",
  made:"Apollo 15, Hadley Rille on the Moon, 2 August 1971",
  line:"Dave Scott dropped a hammer and a falcon feather side by side on the Moon. With no air to slow the feather, they landed together.",
  quote:{text:"Well, in my left hand, I have a feather; in my right hand, a hammer. And I guess one of the reasons we got here today was because of a gentleman named Galileo, a long time ago, who made a rather significant discovery about falling objects in gravity fields.",
   who:"Dave Scott",where:"Apollo 15, on the Moon, 2 August 1971 (Apollo Lunar Surface Journal)"},
  facts:[
   ["Why they land together","Every object falls with the same acceleration when only its weight acts on it. On Earth, air resistance holds the feather back. The Moon has no air, so nothing does."],
   ["A falcon for the Falcon","The feather came from a falcon, the mascot of the US Air Force Academy. Scott's lunar module was called Falcon."]],
  calc:{title:"The hammer's fall on the Moon",rows:[
   ["mass of the hammer","1.32 kg"],
   ["weight on the Moon","1.32 × 1.6"],
   ["","2.1 N"],
   ["acceleration","2.1 ÷ 1.32"],
   ["","1.6 m/s²"]],
   end:"The mass cancels, so the feather falls at 1.6 m/s² too."},
  src:[
   ["Apollo Lunar Surface Journal, Apollo 15 (NASA), 167:22:06 onwards; hammer 1.32 kg from the Preliminary Science Report","https://www.nasa.gov/history/alsj/a15/a15.clsout3.html"],
   ["NASA Moon fact sheet: surface gravity 1.62 m/s²","https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html"]]},
 {id:"tesla-coil",t:2,name:"Tesla coil",
  story:"In 1893 Nikola Tesla made streams of light pour from his fingertips in front of an audience in Philadelphia. His coil made about 200,000 volts, alternating up to about a million times a second. Mains electricity in the UK alternates 50 times a second.",
  made:"Nikola Tesla's high-frequency coil, 1890s",
  line:"Tesla's coil made voltages of hundreds of thousands of volts that alternated at up to about a million cycles a second.",
  quote:{text:"I can make these streams of light visible to all, by touching with the metallic object one of the terminals as before, and approaching my free hand to the brass sphere, which is connected to the second terminal of the coil… you see streams of light now break forth from my finger tips and from the whole hand.",
   who:"Nikola Tesla",where:"\"On Light and Other High Frequency Phenomena\", lecture, Franklin Institute, Philadelphia, February 1893"},
  facts:[
   ["Tesla's own numbers","He told the audience the streams of light came from \"a potential of about 200,000 volts, alternating in rather irregular intervals, sometimes like a million times a second.\""],
   ["Alternating current","Mains electricity is alternating current too, but much slower. In the UK it completes 50 cycles a second (50 Hz)."]],
  calc:{title:"How much faster than the mains?",rows:[
   ["Tesla's frequency","about 1,000,000 Hz"],
   ["UK mains frequency","50 Hz"],
   ["ratio","1,000,000 ÷ 50"],
   ["","20,000"]],
   end:"Tesla's current completed about 20,000 times as many cycles each second as the mains."},
  src:[
   ["T. C. Martin, The Inventions, Researches and Writings of Nikola Tesla (1894), ch. XXVIII: Project Gutenberg eBook 39272","https://www.gutenberg.org/ebooks/39272"]]},
 {id:"galileo-telescope",placeholder:true,t:3,name:"Galileo's telescope",
  story:"In January 1610, looking through a telescope he had made himself, Galileo spotted three tiny \"stars\" beside Jupiter, then a fourth. They were moons going round Jupiter: proof that not everything in the sky goes round the Earth.",
  made:"Made by Galileo in about 1610; kept at the Museo Galileo, Florence",
  line:"With a telescope he made himself, Galileo saw four moons going round Jupiter: proof that not everything in the sky goes round the Earth.",
  quote:{text:"…the planet Jupiter presented itself to my view, and as I had prepared for myself a very excellent instrument, I noticed a circumstance which I had never been able to notice before… namely, that three little stars, small but very bright, were near the planet…",
   who:"Galileo Galilei",where:"Sidereus Nuncius (1610), translated by E. S. Carlos (1880)"},
  facts:[
   ["The instrument","A paper-covered tube 1.27 m long with two lenses. It magnifies 14 times, and its view of the sky is only a quarter of a degree wide, about half the width of the full Moon."],
   ["Four new worlds","Galileo first noticed three of them on 7 January 1610, and soon found a fourth. Today they are called the Galilean moons: Io, Europa, Ganymede and Callisto."]],
  calc:{title:"How long does sunlight take to reach Jupiter?",rows:[
   ["Sun to Jupiter","7.78 × 10<sup>11</sup> m"],
   ["speed of light","3.0 × 10<sup>8</sup> m/s"],
   ["time","(7.78 × 10<sup>11</sup>) ÷ (3.0 × 10<sup>8</sup>)"],
   ["","2,600 s"]],
   end:"Sunlight takes about 43 minutes to reach Jupiter's moons, then more time to come back to us."},
  src:[
   ["Galileo, Sidereus Nuncius, Carlos translation: Project Gutenberg eBook 46036","https://www.gutenberg.org/ebooks/46036"],
   ["Museo Galileo: Galileo's telescope, inventory 2427","https://catalogue.museogalileo.it/object/GalileosTelescope.html"],
   ["NASA: Jupiter facts (778 million km from the Sun; sunlight takes 43 minutes)","https://science.nasa.gov/jupiter/jupiter-facts/"]]},
 {id:"heat-shield",t:4,name:"Parker Solar Probe's heat shield",
  story:"The front of this shield heats to about 1,400 °C as the probe skims past the Sun. Behind a shield just 115 mm thick, the spacecraft stays at about 30 °C.",
  made:"Thermal Protection System, Parker Solar Probe, launched 2018",
  line:"The Sun-facing side heats to about 1,400 °C. Just 115 mm behind it, the spacecraft sits at about 30 °C.",
  facts:[
   ["How it's built","Two plates of carbon-carbon composite with a carbon foam core between them, 2.4 m across and 115 mm thick. It was tested to 1,650 °C."],
   ["Why it's white","The Sun-facing side is painted with white ceramic paint. White surfaces reflect most of the Sun's light, so the shield absorbs less energy."],
   ["Hot but not heated","The space the probe flies through is at millions of degrees, but it is so nearly empty that few particles hit the shield. Temperature and the energy transferred are not the same thing."]],
  src:[
   ["NASA: Traveling to the Sun: Why won't Parker Solar Probe melt?","https://www.nasa.gov/missions/parker-solar-probe/traveling-to-the-sun-why-wont-parker-solar-probe-melt/"]]},
 {id:"depth-gauge",placeholder:true,t:5,name:"The Trieste's depth gauge",
  story:"In 1960 two men sank about 10,900 m to the deepest point of the oceans, and their depth gauge got it wrong: it read 37,800 feet, but the true depth was 35,797 feet. On the way down, a shudder and a noise turned out to be a cracked window.",
  made:"Bathyscaphe Trieste, Challenger Deep, 23 January 1960",
  line:"Don Walsh and Jacques Piccard took the Trieste to the deepest point of the oceans: 35,797 feet, about 10,900 m down.",
  facts:[
   ["The gauge was wrong","At the bottom the depth gauge read 37,800 feet, but it had been wrongly calibrated. The true depth was 35,797 feet: the gauge read about 2,000 feet too deep."],
   ["A crack on the way down","A shudder and a noise during the dive turned out to be a cracked window in the entrance tube. The tube was full of water, so the crack came from the change in temperature, not the pressure."],
   ["Twenty minutes","They spent about 20 minutes on the sea floor before the mud they had stirred up hid everything from view."]],
  calc:{title:"The pressure at the bottom",rows:[
   ["depth","10,900 m"],
   ["density","about 1,030 kg/m³"],
   ["pressure","1,030 × 10 × 10,900"],
   ["","1.1 × 10<sup>8</sup> Pa"],
   ["ratio to air pressure","(1.1 × 10<sup>8</sup>) ÷ (1.0 × 10<sup>5</sup>)"],
   ["","about 1,100 times"]],
   end:"The water pushed on every square centimetre of the hull with a force of about 11,000 N, the weight of about 1.1 tonnes."},
  src:[
   ["Naval History and Heritage Command: H-041-6, Trieste and the first dive to the deepest part of the oceans","https://history.navy.mil/about-us/leadership/director/directors-corner/h-grams/h-gram-041/h-041-6.html"]]},
 {id:"lodestone-compass",t:6,name:"Lodestone compass",
  story:"For centuries sailors steered by a needle stroked with a magnetic rock, without knowing why it pointed north. In 1600 William Gilbert shaped a lodestone into a ball, a \"little earth\", and showed why: the Earth itself is a magnet.",
  made:"Lodestone: a naturally magnetic rock",
  line:"For centuries sailors steered by an iron needle stroked with a lodestone. In 1600 William Gilbert worked out why it points north.",
  quote:{text:"That the globe of the earth is magnetick, & a magnet…",
   who:"William Gilbert",where:"De Magnete (1600), Book I, chapter XVII, translated by Silvanus P. Thompson (1900)"},
  facts:[
   ["A little Earth","Gilbert carved a lodestone into a ball he called a terrella, a \"little earth\". A compass needle moved over it behaved just as it does at different places on Earth."],
   ["Why it points north","The Earth has a magnetic field like a bar magnet's. A compass needle is a small magnet, so it lines up with the field."]],
  src:[
   ["William Gilbert, On the Magnet (De Magnete), Thompson translation: Project Gutenberg eBook 33810","https://www.gutenberg.org/ebooks/33810"]]},
 {id:"curie-notebook",t:7,name:"Marie Curie's notebook",
  story:"More than 120 years on, these notebooks are still radioactive. Marie and Pierre Curie recorded the discovery of polonium and radium in them, and radioactive dust stayed on the pages. Today they are read only under a strict protocol in Paris.",
  made:"Pierre and Marie Curie's laboratory notebooks, Paris, 1897 to 1900",
  line:"The notebooks in which the Curies recorded the discovery of polonium and radium. Radioactive dust from their ores is still on the pages.",
  quote:{text:"Sometimes we returned in the evening after dinner for another survey of our domain. Our precious products, for which we had no shelter, were arranged on tables and boards; from all sides we could see their slightly luminous silhouettes, and these gleamings, which seemed suspended in the darkness, stirred us with ever new emotion and enchantment.",
   who:"Marie Curie",where:"Pierre Curie, chapter V (1923), translated by Charlotte and Vernon Kellogg"},
  facts:[
   ["Still radioactive","The pages were turned by hands that had handled radium ores, so radioactive dust stayed on the paper and cloth covers. It is still active. The notebooks are held by the Bibliothèque nationale de France in Paris and are read only under a strict protocol."],
   ["Contaminated, not dangerous","Two of the notebooks are on show in the library's museum. Standing in front of the case for 10 minutes gives a dose of about 2 nSv: 5,000 times less than a day of natural background radiation."]],
  calc:{title:"How much of the radium is left?",rows:[
   ["time since 1898","128 years"],
   ["half-life of radium-226","1,600 years"],
   ["number of half-lives","128 ÷ 1,600"],
   ["","0.08"],
   ["fraction left","(½)<sup>0.08</sup>"],
   ["","0.95"]],
   end:"If none was removed, about 95% of the radium-226 from 1898 would still be there."},
  src:[
   ["Marie Curie, Pierre Curie (1923), ch. V, Kellogg translation: Project Gutenberg eBook 69617","https://www.gutenberg.org/ebooks/69617"],
   ["BnF: Les cahiers de Marie Curie conservés à la BnF sont-ils radioactifs ?","https://www.bnf.fr/fr/les-cahiers-de-marie-curie-conserves-la-bnf-sont-ils-radioactifs"],
   ["Radium-226 half-life, 1,600 years: IAEA Live Chart of Nuclides","https://www-nds.iaea.org/relnsd/vcharthtml/VChartHTML.html"],
   ["BnF: Un héritage qui rayonne. Les carnets de Marie Curie","https://www.bnf.fr/fr/un-heritage-qui-rayonne-les-carnets-de-marie-curie"]]},
 {id:"golden-record",t:8,name:"Voyager's Golden Record",
  story:"A gold-plated record is leaving our solar system with greetings in 55 languages, music and 115 pictures of Earth, for anyone who finds it. On 18 November 2026 Voyager 1 became the first spacecraft to reach one light-day from Earth.",
  made:"A 12-inch gold-plated disc on Voyager 1, launched 1977",
  line:"Sounds and pictures of Earth: greetings in 55 languages, music from many cultures and 115 images, for anyone who finds it.",
  quote:{text:"The spacecraft will be encountered and the record played only if there are advanced spacefaring civilizations in interstellar space. But the launching of this bottle into the cosmic ocean says something very hopeful about life on this planet.",
   who:"Carl Sagan",where:"quoted by NASA, Voyager: the Golden Record"},
  facts:[
   ["One light-day away","On 18 November 2026 Voyager 1 became the first spacecraft to reach one light-day from Earth: about 25.9 billion km."],
   ["A long wait","It will be about forty thousand years before either Voyager comes close to another planetary system."]],
  calc:{title:"How long does a message take?",rows:[
   ["distance","2.59 × 10<sup>13</sup> m"],
   ["speed of light","3.0 × 10<sup>8</sup> m/s"],
   ["time","(2.59 × 10<sup>13</sup>) ÷ (3.0 × 10<sup>8</sup>)"],
   ["","86,000 s"]],
   end:"86,000 s is 24 hours: a signal sent today arrives tomorrow."},
  src:[
   ["NASA: Voyager Golden Record overview and contents","https://science.nasa.gov/mission/voyager/golden-record-contents/"],
   ["NASA news release 26-098: Voyager 1 makes history reaching one light-day from Earth (19 Nov 2026)","https://www.nasa.gov/news-release/nasas-voyager-1-makes-history-reaching-one-light-day-from-earth/"]]},
 /* the core skills artefact (John, 28 Dec: "go with the sphere"). AVO28-S5: Andreas et al. 2011 name it and give its mass,
    volume and 97 nm peak-to-valley in diameter; PTB News 1/2008 says the two spheres came from Sydney on 10 Apr 2008. Diameter from the volume. */
 {id:"silicon-sphere",placeholder:true,t:0,name:"The silicon-28 sphere",
  story:"This ball is so round that, blown up to the size of the Earth, its width would vary by no more than about 13 m. It is 1 kg of almost pure silicon-28, and scientists counted its atoms. That count helped give the kilogram its new definition in 2019.",
  made:"Sphere AVO28-S5, Avogadro project, finished in Sydney in 2008",
  line:"A 1 kg ball of almost pure silicon-28, and one of the roundest objects ever made. Counting its atoms helped give the kilogram its new definition in 2019.",
  quote:{text:"If, then, we wish to obtain standards of length, time, and mass which shall be absolutely permanent, we must seek them not in the dimensions, or the motion, or the mass of our planet, but in the wave-length, the period of vibration, and the absolute mass of these imperishable and unalterable and perfectly similar molecules.",
   who:"James Clerk Maxwell",where:"Address to the Mathematical and Physical Sections of the British Association, Liverpool, 15 September 1870"},
  facts:[
   ["Counted, not weighed","Light measured the sphere's diameter and X-rays measured the spacing of its atoms, so scientists could count the atoms inside. A 1 kg sphere holds about 2.15 × 10²⁵ atoms of silicon-28."],
   ["Three countries to make one ball","The silicon was enriched in gas centrifuges in St Petersburg, at a centrifuge bureau of Russia's nuclear ministry. It was grown into a single crystal in Berlin, then polished into a sphere in Sydney."],
   ["A new kilogram","From 1889 the kilogram was the mass of one platinum-iridium cylinder about 39 mm tall, kept at Sèvres near Paris. Since 20 May 2019 it has been defined by a constant of nature, and counting the atoms in a silicon crystal is one way to make one."]],
  calc:{title:"If the sphere were as big as the Earth",rows:[
   ["spread","97 nm"],
   ["","9.7 × 10<sup>−8</sup> m"],
   ["scale-up","1.27 × 10<sup>7</sup> ÷ 0.0937"],
   ["","1.36 × 10<sup>8</sup>"],
   ["Earth size","9.7 × 10<sup>−8</sup> × 1.36 × 10<sup>8</sup>"],
   ["","13 m"]]},
  src:[
   ["B. Andreas et al., An accurate determination of the Avogadro constant by counting the atoms in a ²⁸Si crystal (2011): AVO28-S5, 1000.087559 g, volume 431.059060 cm³, 97 nm peak to valley in diameter; enriched by centrifuge in St Petersburg","https://arxiv.org/abs/1010.2317"],
   ["PTB News 3/2005: Avogadro project, first isotope-pure silicon single crystal (enriched by the Central Office for Centrifuge Development of the Russian Nuclear Ministry, St Petersburg)","https://www.ptb.de/cms/en/presseaktuelles/journals-magazines/ptb-news/ptb-news-ausgaben/archivederptb-news/news05-3/avogadro-project-first-isotope-pure-silicon-single-crystal.html?contrast=1"],
   ["PTB News 1/2008: The most expensive spheres in the world (polished at NMI Sydney; arrived at PTB 10 April 2008)","https://www.ptb.de/cms/en/presseaktuelles/journals-magazines/ptb-news/ptb-news-ausgaben/archivederptb-news/news08-1/the-most-expensive-spheres-in-the-world.html?contrast=1"],
   ["NIST: Kilogram: silicon spheres and the International Avogadro Project (99.9995 percent silicon-28; maybe the roundest objects in the world)","https://www.nist.gov/si-redefinition/kilogram/kilogram-silicon-spheres-and-international-avogadro-project"],
   ["Forschungsverbund Berlin, 21 May 2019: 2.152538397 × 10²⁵ atoms of silicon-28 in a 1 kg sphere","https://www.eurekalert.org/news-releases/746561"],
   ["BIPM: Kilogram realization (new definition from 20 May 2019; counting atoms in a silicon crystal)","https://www.bipm.org/en/physical-metrology-department/kilogram-realization"],
   ["BIPM: the International Prototype of the Kilogram (1889, 90% platinum and 10% iridium, about 39 mm)","https://www.bipm.org/en/mass-metrology/ipk"],
   ["J. C. Maxwell, address to the British Association, 1870: Five of Maxwell's Papers, Project Gutenberg eBook 4908","https://www.gutenberg.org/ebooks/4908"],
   ["NASA Earth fact sheet: mean radius 6,371 km","https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html"]]}
];
/* how many there are, for "n of 9" */
window.LK_ARTEFACT_COUNT=window.LK_ARTEFACTS.length;

/* Per-arm counts for the student: {lit,tot,main,fade} for topic t (main = reached Main-sequence, fading or not; fade = fading now), counting only the stars on this student's route.
   student.js strings follow LK_STARS_ALL order within each topic; Physics-only stars (route 4PH1) are skipped on 4SD0. */
window.LK_ARM=function(t){const D=window.LK_STUDENT,S=D&&D.student;if(!S)return null;const mod=(D.mod&&D.mod.lit)||[],row=S.stars[t-1]||"";
 const all=(window.LK_STARS_ALL||[]).filter(s=>s.t===t),vis=new Set((window.LK_STARS||[]).map(s=>s.id)),mm=(D.mod&&D.mod.main)||[];M=D.mod||{};let lit=0,tot=0,main=0,fade=0;
 for(let j=0;j<row.length;j++){if(all.length&&all[j]&&!vis.has(all[j].id))continue;tot++;const c=row[j],m=c==="3"||c==="F"||mm.includes(t+":"+j);if(m||c==="2"||c==="f"||mod.includes(t+":"+j))lit++;if(m)main++;const k=t+":"+j;if(((c==="f"||c==="F"||(M.fade||[]).includes(k))&&!(M.rescue||[]).includes(k)))fade++}
 return {lit,tot,main,fade}};
/* When each topic reward arrives (John, 25 Dec; replaces 22 Dec's book at "all"): the plinth ARTEFACT is found when the
   arm's first star is lit, its SPACE IMAGE when every star is lit (topic finished), and its BOOK when every star is at
   Main-sequence (topic mastered; fading still counts). Words: "first" = 1 star lit, "half" = at least half lit,
   "all" = every star lit, "main" = every star Main-sequence. */
window.LK_RULES={artefact:"first",image:"all",book:"main"};
/* Arms for the demo student that meet a rule, in topic order. Null when no demo student is chosen. */
window.LK_ARMS=function(kind){const S=window.LK_STUDENT&&LK_STUDENT.student;if(!S)return null;const out=[];
 S.stars.forEach((row,i)=>{const a=LK_ARM(i+1);if(LK_MEETS(a,kind))out.push(i+1)});return out};
window.LK_MEETS=function(a,kind){return !!a&&a.tot>0&&(kind==="first"?a.lit>=1:kind==="half"?a.lit>=Math.ceil(a.tot/2):kind==="main"?a.main===a.tot:a.lit===a.tot)};
/* the core skills artefact: found when the first of the 15 core skill stars is lit (student.js LK_STUDENT.core.stars, "2" lit or
   "3" Main-sequence), the same stars the dashboard shows. Null with no demo student. */
window.LK_CORE_FOUND=function(){const D=window.LK_STUDENT,S=D&&D.student;if(!S)return null;
 return /[23]/.test((D.core&&D.core.stars)||"")};
/* found? for any artefact: topic ones by LK_RULES.artefact, the core one by LK_CORE_FOUND. Null with no demo student. */
window.LK_ARTEFACT_FOUND=function(a){if(!(window.LK_STUDENT&&LK_STUDENT.student))return null;return a.t===0?LK_CORE_FOUND():LK_MEETS(LK_ARM(a.t),LK_RULES.artefact)};
window.LK_RULE_WORDS=function(kind,topic){return kind==="first"?"Light your first "+topic+" star":kind==="half"?"Light half the "+topic+" stars":kind==="main"?"Make every "+topic+" star Main-sequence":"Light every "+topic+" star"};
