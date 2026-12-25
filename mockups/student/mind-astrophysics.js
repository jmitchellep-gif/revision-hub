/* The mind map for Astrophysics (mind-map.js). The HR diagram, red-shift and the Big Bang (S80 to S82) are Physics only. */
{
const{ax,ar,tx,dots}=MIND_PIC;
MIND_MAPS[8]={name:'Astrophysics',h:{all:340},
groups:[['a','Gravity'],['b','Stars'],['c','Space']],
ideas:{
S61:{at:[390,1],c:'a',n:'Gravity',p:`<circle class="mm-f" cx="28" cy="58" r="11"/><circle class="mm-s" cx="28" cy="17" r="5"/>${ar(28,24,28,38,'mm-c')}<circle class="mm-f" cx="80" cy="84" r="34"/><circle class="mm-s" cx="80" cy="10" r="5"/>${ar(80,17,80,48,'mm-c')}`},
S62:{at:[236,1],c:'a',n:'Orbits',p:`<circle class="mm-x mm-thin" cx="56" cy="36" r="19"/><circle class="mm-x mm-thin" cx="56" cy="36" r="31"/><circle class="mm-g0" cx="56" cy="36" r="9"/><circle class="mm-s" cx="78" cy="14" r="6"/><circle class="mm-s" cx="40" cy="46" r="4"/>`},
S63:{at:[82,1],c:'a',n:'Orbital speed',p:`<circle class="mm-x mm-thin" cx="44" cy="38" r="29"/><circle class="mm-g0" cx="44" cy="38" r="8"/><path class="mm-x" d="M44 38H73"/>${tx(60,56,'r')}<circle class="mm-s" cx="73" cy="38" r="5"/>${ar(73,32,73,6,'mm-c')}${tx(87,20,'v')}`},
S65:{at:[610,2],c:'b',n:'Life cycles of stars',p:`${dots([[8,30],[15,38],[9,45],[18,27],[20,46]],2.6,'mm-s')}${ar(26,37,40,37)}<circle class="mm-f" cx="50" cy="37" r="7"/>${ar(60,37,73,37)}<circle class="mm-g0" cx="91" cy="37" r="17"/>`},
S64:{at:[390,3],c:'b',n:'Star colours',p:`<circle cx="28" cy="26" r="17" style="fill:var(--mind-a)"/><circle cx="84" cy="26" r="17" style="fill:var(--mind-b)"/>${tx(28,64,'hot')}${tx(84,64,'cool')}`},
S80:{at:[610,3],c:'b',n:'The HR diagram',p:`${ax}<path class="mm-g" d="M28 14Q46 36 88 54" style="stroke-width:7;opacity:.45"/>${dots([[34,20],[46,32],[62,43],[80,51]],3,'mm-g0')}${dots([[74,20],[84,16],[82,26]],5)}${dots([[32,50],[40,53]],2.4,'mm-s')}`},
S60:{at:[236,2],c:'c',n:'Galaxies',p:`<g transform="rotate(-18 56 36)"><ellipse class="mm-a" cx="56" cy="36" rx="46" ry="20"/><path class="mm-g" d="M56 36C64 28 82 30 82 38S58 54 36 48 12 32 22 26"/><path class="mm-g" d="M56 36C48 44 30 42 30 34S54 18 76 24 100 40 90 46"/><circle class="mm-g0" cx="56" cy="36" r="7"/></g>`},
S81:{at:[82,2],c:'c',n:'Red-shift',p:`<rect class="mm-a" x="8" y="4" width="96" height="18"/><rect class="mm-a" x="8" y="50" width="96" height="18"/><path class="mm-x" d="M24 4V22M40 4V22M68 4V22M42 50V68M58 50V68M86 50V68" style="stroke-width:3.400"/>${ar(26,36,62,36,'mm-c')}${tx(86,42,'red')}`},
S82:{at:[194,3],c:'c',n:'The Big Bang',p:`<path class="mm-a" d="M8 36L104 4V68Z"/><path class="mm-g" d="M104 4L8 36L104 68"/><circle class="mm-g0" cx="9" cy="36" r="5"/>${dots([[40,33],[42,41],[66,26],[64,44],[92,18],[90,38],[94,56]],3.200,'mm-s')}`}},
branches:[['top','S61','Gravity','l'],['S61','S62','keeps it|in orbit','','gravitational force keeps objects in orbit'],['S62','S63','use r|and T','','one time period to go once round'],
 ['top','S65','Stars','down'],['top','S64'],['S64','S80','plotted by|temperature','','the HR diagram has a temperature axis'],['top','S60','Space','down'],['S60','S81','moving|away'],['S81','S82','universe|expands','','evidence that the universe is expanding']],
links:[['S62','S60','Solar System|in a galaxy','l','the Solar System is in a galaxy'],['S61','S65','pulls the|gas in','','gravitational force pulls gas and dust together'],['S65','S64','cools to|red','','the outer layers cool, so the star looks red'],['S65','S80','moves as|it ages','r','a star’s place on the diagram changes']]};
}
