// Every word on the cards. Change a word here, then run 2-build.js again.
// box = the part of the photo to show [x, y, width] in its own pixels (the height follows from the space on the card)
window.CARDS={
rocketry:[
 {id:'1-1926',h:'The first liquid-fuel rocket',d:['16 Mar 1926 · Robert Goddard'],l:['Flew for just 2.5 seconds'],img:'goddard.jpg',box:[0,88,1228],dk:1,c:'NASA'},
 {id:'2-1944',h:'The first rocket to reach space',d:['20 Jun 1944 · V-2, Germany'],l:['Designed as a weapon','and built by WWII prisoners'],img:'v2.jpg',box:[0,40,1221],dk:1,c:'NASA, 1946'},
 {id:'3-1957',h:'The first satellite (Russian)',d:['4 Oct 1957 · Sputnik 1'],l:['The start of the space race','between USA and USSR'],img:'sputnik-cleaned-1729.png',box:[0,30,1729],c:'Replica'},
 {id:'4-1961',h:'The first people in space',d:['1961 and 1963'],l:['The first man and first woman','in orbit were Russian'],img:'raw-gagarin-tereshkova.jpg',box:[62,12,1510],bot:870,ly:1106,names:[['Yuri Gagarin',246],['Valentina Tereshkova',676]]},
 {id:'5-1969',h:'People walk on the Moon',d:['20 Jul 1969 · Apollo 11'],l:['The first people to stand on','another world'],img:'apollo-11.jpg',box:[29,0,1542],bot:1004,ly:1174,ny:92,c:'NASA',names:[['Buzz Aldrin (Neil Armstrong in the visor)',470]]},
 {id:'6-1977',h:'A probe leaves our solar system',d:['Launched 5 Sep 1977 · Voyager 1'],l:['Now more than 1 light-day','away from Earth'],path:1,dk:1},
 {id:'7-2008',h:'A private rocket reaches orbit',d:['28 Sep 2008 · Falcon 1'],l:['If this fourth attempt had also failed,','SpaceX would have gone bankrupt'],img:'johns-photo-flight-5-2009-large.jpg',box:[520,330,1176],c:'SpaceX, 2009'},
 {id:'8-2026',h:'An entire orbital rocket is recovered',hs:48,d:['21–22 Dec 2026 · Starship Flight 16'],l:['‘The Holy Grail’ of','rocketry is achieved'],img:'double-catch-still-whole-1038x1840.png',box:[0,782,1038],c:'Many photos combined · Andrew McCarthy',local:1}],
quotes:[
 {id:'1-williams',n:'Sarah Williams',y:'1867',q:['Though my soul may set in darkness, it will rise in perfect light; I have loved the stars too fondly to be fearful of the night.'],p:'sarah-williams.png',note:'No known photograph'},
 {id:'2-wilde',n:'Oscar Wilde',y:'1892',q:['We are all in the gutter, but some of us are looking at the stars.'],p:'oscar-wilde.png'},
 {id:'3-clarke',n:'Arthur C. Clarke',y:'1965',q:['For all but a vanishingly brief instant near the dawn of history, the word ‘ship’ will mean – ‘spaceship.’ '],p:'arthur-c-clarke.png'},
 {id:'4-sagan',n:'Carl Sagan',y:'1994',q:['Consider again that dot.','That’s here, that’s home, that’s us.'],p:'carl-sagan-2.png',L:[['“Consider again','that dot.'],['That’s here,','that’s home,','that’s us.”']]},
 {id:'5-van-gogh',n:'Vincent van Gogh',y:'1888',q:['For myself, I declare I don’t know anything about it. But the sight of the stars always makes me dream…'],p:'vincent-van-gogh.png'},
 {id:'6-galileo',n:'Galileo Galilei',y:'1623',q:['Philosophy is written in this grand book, the universe…','It is written in the language of mathematics…'],p:'galileo.png',L:[['“Philosophy is written','in this grand book,','the universe…'],['It is written in','the language of','mathematics…”']]},
 {id:'7-bell-burnell',n:'Jocelyn Bell Burnell',y:'2012',q:['There is stardust in your veins, we are literally, ultimately children of the stars.'],p:'j06.webp'},
 {id:'8-feynman',n:'Richard Feynman',y:'1963',q:['Poets say science takes away from the beauty of the stars…','It does not do harm to the mystery to know a little about it. For far more marvelous is the truth than any artists of the past imagined!'],p:'richard-feynman.png'}],
// back = [width of the photo on the card, x, y] of its centre; fronts use our greyscale squares
iconic:[
 {id:'1-blue-marble',t:'Earth from space',n:['The Blue Marble'],y:'1972',g:'blue-marble.jpg',img:'blue-marble.jpg',w:1217,c:'NASA'},
 {id:'2-earthrise',t:'Earth from the Moon',n:['Earthrise'],y:'1968',g:'earthrise.jpg',img:'earthrise.jpg',w:1217,c:'NASA'},
 {id:'3-saturn',t:'Saturn with the Sun behind it',n:['The Day the','Earth Smiled'],y:'2013',g:'saturn.jpg',img:'saturn.jpg',w:1690,c:'NASA/JPL-Caltech/SSI'},
 {id:'4-pluto-heart',t:'Pluto',n:['Pluto’s heart'],y:'2015',g:'pluto-heart.jpg',img:'pluto-heart.jpg',w:930,c:'NASA/JHUAPL/SwRI'},
 {id:'5-pillars',t:'Stars forming in the Eagle Nebula',n:['Pillars of Creation'],y:'2022',g:'pillars.jpg',img:'pillars.jpg',w:1217,dx:-60,c:'NASA, ESA, CSA, STScI'},
 {id:'6-milky-way-heart',t:'Centre of our galaxy',n:['The heart of','the Milky Way'],y:'2026',g:'milky-way-heart.jpg',img:'milky-way-heart.jpg',w:1008,c:'NASA, STScI, Caltech/IPAC'},
 {id:'7-m87',t:'Black hole',n:['The first photo','of a black hole'],y:'2019',g:'m87.jpg',img:'m87.jpg',w:2100,c:'EHT Collaboration'},
 {id:'8-webb-deep-field',t:['Countless galaxies, in a patch of sky as','small as a grain of sand at arm’s length'],n:['Webb’s First','Deep Field'],y:'2022',g:'webb-deep-field.jpg',img:'webb-deep-field.jpg',w:1200,c:'NASA, ESA, CSA, STScI'}]};
