/* The mind map for Magnetism (mind-map.js). Electromagnets (S78) and transformers (S79) are Physics only. */
{
const{ar,tx,wave}=MIND_PIC;
const bar=(x,y,w,h,a='N',b='S')=>`<rect class="mm-g0" x="${x}" y="${y}" width="${w/2}" height="${h}"/><rect x="${x+w/2}" y="${y}" width="${w/2}" height="${h}" style="fill:var(--lt-card);stroke:var(--c);stroke-width:1.800"/><text x="${x+w/4}" y="${y+h/2+7}" text-anchor="middle" style="fill:var(--lt-white)">${a}</text>${tx(x+w*.75,y+h/2+7,b)}`;
const loops=(x,n,s,y1,y2)=>Array.from({length:n},(_,i)=>`<path class="mm-g" d="M${x+i*s} ${y1}C${x+i*s-7} ${y1} ${x+i*s-7} ${y2} ${x+i*s} ${y2}"/>`).join('');
MIND_MAPS[6]={name:'Magnetism',h:{all:340},
groups:[['a','Magnets'],['b','Currents'],['c','Motors'],['d','Induction']],
ideas:{
S45:{at:[390,1],c:'a',n:'Magnets',p:bar(14,20,84,32)},
S46:{at:[620,1],c:'a',n:'Magnetic field patterns',p:`${bar(34,26,44,20)}<path class="mm-x" d="M34 30C10 14 28 6 56 6S102 14 78 30M34 42C10 58 28 66 56 66S102 58 78 42"/><path class="mm-s" d="M61 6l-9-4.500v9zM61 66l-9-4.500v9z"/>`},
S47:{at:[160,2],c:'b',n:'Field of a current',p:`<circle class="mm-x" cx="56" cy="36" r="17"/><circle class="mm-x" cx="56" cy="36" r="30"/><path class="mm-s" d="M73 31l-4.500 9h9zM86 31l-4.500 9h9zM39 41l-4.500-9h9zM26 41l-4.500-9h9z"/><circle class="mm-f" cx="56" cy="36" r="8"/><circle class="mm-s" cx="56" cy="36" r="2.800"/>`},
S78:{at:[160,1],c:'b',n:'Electromagnets',p:`<rect class="mm-s" x="8" y="26" width="96" height="16" rx="2" style="opacity:.55"/>${loops(30,7,9,22,46)}<path class="mm-x" d="M28 46V64M84 46V64"/>`},
S48:{at:[620,2],c:'c',n:'The motor effect',p:`<rect class="mm-g0" x="4" y="20" width="26" height="38"/><rect class="mm-f" x="82" y="20" width="26" height="38"/><text x="17" y="46" text-anchor="middle" style="fill:var(--lt-white)">N</text>${tx(95,46,'S')}<circle cx="56" cy="46" r="8" style="fill:var(--lt-card);stroke:var(--lt-ink);stroke-width:1.800"/><circle class="mm-s" cx="56" cy="46" r="2.800"/>${ar(56,37,56,8,'mm-c')}${tx(69,20,'F')}`},
S49:{at:[390,3],c:'d',n:'Induced voltage',p:`${bar(2,25,40,20)}${ar(12,58,36,58,'mm-c')}${loops(62,5,8,18,52)}<path class="mm-x" d="M62 52V62H72M94 52V62H88"/><circle cx="80" cy="62" r="8" style="fill:var(--lt-card);stroke:var(--lt-ink);stroke-width:1.800"/><path class="mm-x" d="M80 66L84 57"/>`},
S50:{at:[620,3],c:'d',n:'Generators',p:`<path class="mm-g" d="M12 60V16H44V60"/><path class="mm-x mm-thin" d="M28 4V68" stroke-dasharray="5 4"/><path class="mm-ar" d="M14 9Q28 15 40 10"/><path class="mm-s" d="M46 6l-9-1 4 8z"/><path class="mm-x mm-thin" d="M58 36H108"/>${wave(58,106,36,18,48)}`},
S79:{at:[160,3],c:'d',n:'Transformers',p:`<path class="mm-s" d="M24 6H88V66H24ZM38 20V52H74V20Z" fill-rule="evenodd" style="opacity:.55"/>${[26,36,46].map(y=>`<path class="mm-g" d="M18 ${y}H44"/>`).join('')}${[22,28,34,40,46,52].map(y=>`<path class="mm-g" style="stroke-width:2.400" d="M68 ${y}H94"/>`).join('')}`}},
branches:[['top','S45'],['S45','S46','field round|a magnet'],['top','S47','Currents','down'],['S47','S78','coil and|iron core','r'],['top','S48','Motors','down'],['top','S49','Induction','r'],['S49','S50','keep it|turning'],['S49','S79','changing|field']],
links:[['S45','S78','soft iron|core','','the core is soft iron'],['S46','S48','two fields|interact','r'],['S48','S50','the other|way round','r','a generator is a motor used the other way round'],['S47','S79','alternating|current','l']]};
}
