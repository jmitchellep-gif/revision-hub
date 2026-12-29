/* The mind map for Solids, liquids and gases (mind-map.js). Changes of state (S76, S77) are Physics only, so Double Award has its own places for the ideas. */
{
const{ax,ar,tx,dots,big}=MIND_PIC,P=LK_ROUTE!=='4SD0';
const hot=(x,y)=>`<rect x="${x-3.5}" y="6" width="7" height="50" rx="3.500" style="fill:var(--lt-card);stroke:var(--lt-ink);stroke-width:1.600"/><circle class="mm-g0" cx="${x}" cy="60" r="7"/><path class="mm-g" d="M${x} 58V${y}"/>`;
MIND_MAPS[5]={name:'Solids, liquids|and gases',h:{all:340},
groups:[['a','Density'],['b','Pressure'],['c','States'],['d','Gases']],
ideas:{
S37:{at:[236,2],c:'a',n:'Density',p:`<rect class="mm-x" x="8" y="16" width="40" height="40"/><rect class="mm-x" x="64" y="16" width="40" height="40"/>${dots([[19,27],[37,27],[19,45],[37,45]],4.5)}${dots([70,79,89,98].flatMap(x=>[22,31,41,50].map(y=>[x,y])),4.5)}`},
S38:{at:[82,2],c:'a',n:'Measuring density',p:`<rect class="mm-a" x="38" y="28" width="36" height="38"/><path class="mm-x" d="M38 6V66H74V6"/><path class="mm-x mm-thin" d="M38 18H48M38 28H74M38 38H48M38 48H48"/><path class="mm-s" d="M54 62l-3-8 6-7 9 2 3 8-5 5z"/>`},
S39:{at:[390,1],c:'b',n:'Pressure',p:`${big('p = F ÷ A')}<rect class="mm-f" x="36" y="50" width="40" height="14"/><path class="mm-x" d="M8 65H104"/>${ar(56,32,56,50,'mm-c')}`},
S40:{at:[236,1],c:'b',n:'Pressure in liquids',p:`<rect class="mm-a" x="12" y="14" width="48" height="52"/><path class="mm-x" d="M12 4V66H60V4M12 14H60"/>${ar(62,24,74,24,'mm-c')}${ar(62,40,86,40,'mm-c')}${ar(62,57,102,57,'mm-c')}`},
S76:{at:[390,3],c:'c',n:'Changes of state',p:`${dots([10,20,30].flatMap(x=>[26,36,46].map(y=>[x,y])),5)}${ar(42,36,66,36,'mm-c')}${dots([[76,46],[87,48],[98,45],[81,37],[93,35],[104,38]],5)}<path class="mm-x" d="M69 22V54H109V22"/>`},
S77:{at:[194,3],c:'c',n:'Specific heat capacity',p:`<rect class="mm-f" x="26" y="26" width="60" height="40" rx="3"/><path class="mm-x" d="M40 4V22" /><rect class="mm-g0" x="36" y="20" width="8" height="34" rx="2"/><rect x="69" y="8" width="7" height="42" rx="3.500" style="fill:var(--lt-card);stroke:var(--lt-ink);stroke-width:1.600"/><path class="mm-g" d="M72.500 47V30"/>`},
S41:{at:P?[544,2]:[390,3],c:'d',n:'Gas molecules',p:`<rect class="mm-x" x="12" y="6" width="88" height="60"/>${dots([[26,20],[76,18],[54,38],[28,52]],4.500)}${ar(30,22,50,28,'mm-c')}${ar(73,21,62,29,'mm-c')}${ar(58,41,88,56,'mm-c')}${ar(26,47,20,32,'mm-c')}`},
S43:{at:P?[544,1]:[586,3],c:'d',n:'Speed of molecules',p:`${hot(12,44)}${dots([[30,36]],5)}${ar(35,36,49,36,'mm-c')}${hot(66,16)}${dots([[80,36]],5)}${ar(85,36,110,36,'mm-c')}`},
S42:{at:P?[698,1]:[698,2],c:'d',n:'Kelvin scale',p:`<rect x="10" y="6" width="8" height="50" rx="4" style="fill:var(--lt-card);stroke:var(--lt-ink);stroke-width:1.600"/><circle class="mm-g0" cx="14" cy="60" r="7"/>${tx(27,26,'0 K','','start')}${tx(27,60,'−273 °C','','start')}`},
S44:{at:P?[698,2]:[544,2],c:'d',n:'Gas laws',p:`${ax}<path class="mm-g" d="M28 12C32 40 50 50 90 53"/>${tx(11,20,'p')}${tx(102,65,'V')}`}},
branches:[['top','S39'],['S39','S40','weight|above','','the weight of the liquid above causes pressure'],['top','S37'],['S37','S38','mass,|volume','','measure the mass and the volume'],
 ...(P?[['top','S41','Gases','down'],['S41','S43','hotter,|faster','r'],['S43','S42','least at|0\u00a0K'],['S41','S44','squash|or heat','','squash or heat a gas and its pressure increases']]:[['top','S41','Gases','l'],['S41','S43','hotter,|faster'],['S43','S42','least at|0\u00a0K','r'],['S41','S44','squash|or heat','','squash or heat a gas and its pressure increases']]),
 ['top','S76','States','r'],['S76','S77','increase the|temperature','','energy can increase the temperature instead']],
links:[['S37','S40','denser: more|pressure','l','a denser liquid gives a larger pressure'],...(P?[['S39','S41','force on|the walls'],['S76','S41','random|motion','r','the particles of a gas move randomly']]:[['S43','S44','hit|harder','l','faster molecules hit the walls harder']]),['S42','S44','in|kelvin',P?'r':'','use temperatures in kelvin']]};
}
