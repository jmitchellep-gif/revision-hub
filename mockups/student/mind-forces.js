/* The mind map for Forces and motion (mind-map.js). Pictures are 112 by 72: ink = var(--lt-ink), the group's colour = var(--c). */
{
const ax='<path class="mm-x" d="M20 8V60H94"/>',ar=(x1,y1,x2,y2,c='')=>{const a=Math.atan2(y2-y1,x2-x1),p=(d,s)=>`${(x2-d*Math.cos(a)+s*Math.sin(a)).toFixed(1)} ${(y2-d*Math.sin(a)-s*Math.cos(a)).toFixed(1)}`;return`<path class="mm-ar ${c}" d="M${x1} ${y1}L${p(6,0)}"/><path class="mm-hd ${c}" d="M${x2} ${y2}L${p(9,5)}L${p(9,-5)}Z"/>`},tx=(x,y,t,c='',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${t}</text>`;
const car=(x,y)=>`<g transform="translate(${x} ${y})"><path class="mm-f" d="M0 14V9q0-2 3-2l6-1 6-6h14l8 7q5 0 5 3v4z"/><circle class="mm-s" cx="10" cy="15" r="4"/><circle class="mm-s" cx="32" cy="15" r="4"/></g>`;
MIND_MAPS[1]={name:'Forces and motion',h:{all:340,'4PH1':470},
groups:[['a','Motion'],['b','Forces'],['c','Effects'],['d','Momentum']],
ideas:{
S1:{at:[390,1],c:'a',n:'Scalars and vectors',p:`${tx(27,42,'5 kg')}<path class="mm-x" d="M54 14V58"/>${ar(64,58,102,34,'mm-c')}${tx(78,32,'5 N')}`},
S2:{at:[236,1],c:'a',n:'Speed',p:`${car(35,18)}<path class="mm-x" d="M8 38H104"/><path class="mm-x" d="M14 44V56M98 44V56M14 50H98"/>${'<path class="mm-c mm-ar" d="M8 22H28M14 30H28"/>'}`},
S3:{at:[82,1],c:'a',n:'Distance–time graphs',p:`${ax}<path class="mm-g" d="M20 60L46 28H66L90 12"/>${tx(11,20,'d')}${tx(102,65,'t')}`},
S4:{at:[236,2],c:'a',n:'Acceleration',p:`${car(8,34)}${car(62,34)}<path class="mm-x" d="M4 54H108"/>${ar(16,22,34,22,'mm-c')}${ar(62,22,106,22,'mm-c')}`},
S5:{at:[82,2],c:'a',n:'Velocity–time graphs',p:`<path class="mm-a" d="M20 60L42 20H70L90 60Z"/>${ax}<path class="mm-g" d="M20 60L42 20H70L90 60"/>${tx(11,20,'v')}${tx(102,65,'t')}${tx(56,50,'area')}`},
S6:{at:[544,1],c:'b',n:'Types of force',p:`<path class="mm-x" d="M8 46H104"/><rect class="mm-f" x="62" y="26" width="24" height="20" rx="3"/>${ar(86,36,107,36,'mm-c')}${ar(62,42,41,42)}${ar(74,26,74,5)}${ar(74,46,74,67)}`},
S7:{at:[544,2],c:'b',n:'Resultant force',p:`<rect class="mm-f" x="44" y="21" width="22" height="16" rx="3"/>${ar(66,29,106,29,'mm-c')}${ar(44,29,28,29,'mm-c')}${tx(86,20,'5 N')}${tx(25,20,'2 N')}${tx(14,61,'=')}<rect class="mm-f" x="28" y="47" width="22" height="16" rx="3"/>${ar(50,55,74,55,'mm-c')}${tx(78,61,'3 N','','start')}`},
S9:{at:[698,2],c:'b',n:'Weight',p:`<circle class="mm-f" cx="56" cy="20" r="12"/><circle class="mm-s" cx="56" cy="20" r="2.500"/>${ar(56,20,56,58,'mm-c')}${tx(64,51,'W','','start')}<path class="mm-x" d="M10 65q46-7 92 0"/>`},
S12:{at:[698,1],c:'b',n:'Hooke’s law',p:`<path class="mm-x" d="M8 8H44"/><path class="mm-g mm-thin" d="M26 8v5l-8 3 16 5-16 5 16 5-16 5 16 5-8 3v4"/><rect class="mm-s" x="18" y="48" width="16" height="13" rx="2"/><path class="mm-x" d="M58 12V60H104"/><path class="mm-g" d="M58 60L98 18"/>`},
S8:{at:[390,3],c:'c',n:'Force, mass and acceleration',p:`${tx(56,26,'F = m × a','mm-big')}<rect class="mm-f" x="26" y="40" width="28" height="20" rx="3"/>${tx(40,54,'m')}${ar(54,50,88,50,'mm-c')}${tx(95,55,'F','','start')}`},
S10:{at:[586,3],c:'c',n:'Terminal velocity',p:`<path class="mm-f" d="M10 28q0-20 22-20t22 20q-6-4-11 0-5-4-11 0-5-4-11 0-5-4-11 0z"/><path class="mm-x mm-thin" d="M10 28L32 44L54 28M21 28L32 44L43 28"/><circle class="mm-s" cx="32" cy="47" r="4.500"/>${ar(66,36,66,10,'mm-c')}${ar(66,38,66,64)}<path class="mm-x" d="M80 14V58H108"/><path class="mm-g" d="M80 58Q84 24 106 22"/>`},
S11:{at:[194,3],c:'c',n:'Stopping distances',p:`${car(4,10)}<rect class="mm-s" x="6" y="40" width="42" height="8"/><rect class="mm-g0" x="48" y="40" width="58" height="8"/>${tx(27,65,'think')}${tx(81,65,'brake')}`},
S66:{at:[390,4],c:'d',n:'Momentum',p:`<path class="mm-x" d="M6 52H106"/><circle class="mm-f" cx="26" cy="37" r="15"/>${tx(26,42,'m')}${ar(44,37,84,37,'mm-c')}${tx(94,42,'v')}`},
S67:{at:[194,4],c:'d',n:'Momentum and safety',p:`<path class="mm-x" d="M6 58H106"/><rect class="mm-s" x="90" y="12" width="9" height="46"/><path class="mm-f" d="M10 52V40q0-4 5-4l12-2 11-13h24l9 14 5 3-6 4 8 3-6 4 6 3z"/><circle class="mm-s" cx="27" cy="52" r="6.500"/><circle class="mm-s" cx="60" cy="52" r="6.500"/><path class="mm-x mm-thin" d="M80 24l5-5M81 32h5"/>`},
S68:{at:[586,4],c:'d',n:'Newton’s third law',p:`<rect class="mm-f" x="32" y="24" width="20" height="26" rx="3"/><rect class="mm-f" x="60" y="24" width="20" height="26" rx="3"/>${ar(32,37,8,37,'mm-c')}${ar(80,37,104,37,'mm-c')}${tx(42,42,'A')}${tx(70,42,'B')}`},
S69:{at:[698,3],c:'b',n:'Moments',p:`<path class="mm-s" d="M44 40L34 60H54Z"/><path class="mm-g mm-ink" d="M8 38H104"/>${ar(16,14,16,36,'mm-c')}${ar(96,20,96,36,'mm-c')}`}},
branches:[['top','S1'],['top','S2'],['top','S4','Motion','down'],['S2','S3','gradient','','gradient is speed'],['S4','S5','gradient','','gradient is acceleration'],
 ['top','S6'],['top','S7','Forces','down'],['S6','S12','stretch','','can stretch a spring'],['S6','S9','gravity','r','the force due to gravity'],['S9','S69','centre of|gravity','r','weight acts at the centre of gravity'],
 ['top','S8','Effects','r'],['S8','S11','brakes slow|the car'],['S8','S10','forces|balanced','','resultant force becomes zero'],
 ['S8','S66','a force changes|momentum','r'],['S66','S67','longer time,|smaller force'],['S66','S68','forces in|a collision']],
links:[['S1','S2','velocity','','velocity has a direction'],['S2','S4','change in velocity|each second','l'],['S6','S7','add or|subtract','r'],['S5','S11','area is|the distance'],['S7','S8','F is the|resultant',22],['S8','S4','gives an|acceleration'],['S9','S10','balanced by|air resistance','l','weight balanced by air resistance','top']]};
}
