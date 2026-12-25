/* The mind map for Electricity (mind-map.js). Static electricity is Physics only, so Double Award has its own places for the ideas. */
{
const{ax,ar,tx,lamp,big}=MIND_PIC,P=LK_ROUTE!=='4SD0';
MIND_MAPS[2]={name:'Electricity',h:{all:340},
groups:[['a','Current'],['b','Circuits'],['c','Mains'],['d','Static']],
ideas:{
S13:{at:[390,1],c:'a',n:'Current and charge',p:`<rect class="mm-f" x="6" y="30" width="100" height="24" rx="12"/>${[24,56,88].map(x=>`<circle class="mm-s" cx="${x}" cy="42" r="8"/><path d="M${x-4} 42h8" style="stroke:var(--lt-card);stroke-width:2.400"/>`).join('')}${ar(36,16,78,16,'mm-c')}`},
S14:{at:[236,1],c:'a',n:'Voltage',p:`<rect class="mm-f" x="14" y="18" width="76" height="38" rx="6"/><rect class="mm-s" x="90" y="29" width="8" height="16" rx="2"/>${tx(52,44,'1.5 V')}`},
S15:{at:[236,2],c:'a',n:'Resistance',p:`<path class="mm-x" d="M4 38H26M86 38H108"/><rect class="mm-f" x="26" y="24" width="60" height="28"/>${tx(56,45,'10 Ω')}`},
S16:{at:[82,1],c:'a',n:'I–V graphs',p:`${ax}<path class="mm-x mm-thin" d="M20 60L82 14"/><path class="mm-g" d="M20 60C34 34 54 26 88 24"/>${tx(11,20,'I')}${tx(102,65,'V')}`},
S17:{at:[82,2],c:'a',n:'LDRs and thermistors',p:`<circle class="mm-f" cx="30" cy="42" r="18"/><path class="mm-x" d="M4 42H20M40 42H56"/><rect x="20" y="36" width="20" height="12" style="fill:var(--lt-card);stroke:var(--lt-ink);stroke-width:1.800"/>${ar(4,8,16,22,'mm-c')}${ar(18,4,28,18,'mm-c')}<path class="mm-x" d="M62 42H70M98 42H108"/><rect class="mm-f" x="70" y="35" width="28" height="14"/><path class="mm-x" d="M66 60H74L98 24"/>`},
S18:{at:[544,2],c:'b',n:'Series circuits',p:`<path class="mm-x" d="M50 16H16V56H96V16H60M50 7V25"/><path class="mm-x" d="M60 11V21" style="stroke-width:4"/>${lamp(38,56)}${lamp(74,56)}`},
S19:{at:P?[698,2]:[544,1],c:'b',n:'Parallel circuits',p:`<path class="mm-x" d="M50 12H14V60H98V12H60M14 36H98M50 4V20"/><path class="mm-x" d="M60 7V17" style="stroke-width:4"/>${lamp(56,36)}${lamp(56,60)}`},
S20:{at:P?[544,1]:[390,3],c:'c',n:'Power',p:`${big('P = I × V')}<path class="mm-x" d="M8 56H26M86 56H104"/><path class="mm-g" d="M26 56l5-9 10 18 10-18 10 18 10-18 10 18 5-9"/>`},
S21:{at:P?[698,1]:[194,3],c:'c',n:'Mains safety',p:`<path class="mm-f" d="M32 10H80Q88 10 88 18V46L74 64H38L24 46V18Q24 10 32 10Z"/><rect class="mm-s" x="51" y="17" width="10" height="16" rx="1.500"/><rect class="mm-s" x="34" y="42" width="15" height="8" rx="1.500"/><rect class="mm-s" x="63" y="42" width="15" height="8" rx="1.500"/>`},
S70:{at:[390,3],c:'d',n:'Charging by friction',p:`<rect class="mm-f" x="8" y="24" width="94" height="14" rx="7"/><path class="mm-x" d="M18 31h8M34 31h8M50 31h8"/><path class="mm-f" d="M66 16q12-6 26 0l4 34q-16 8-34 0z"/><path class="mm-x" d="M76 26h8M80 22v8M74 42h8M78 38v8"/>${ar(58,56,30,56,'mm-c')}`},
S71:{at:[194,3],c:'d',n:'Forces between charges',p:`<circle class="mm-f" cx="20" cy="36" r="14"/><circle class="mm-f" cx="92" cy="36" r="14"/><path class="mm-x" d="M14 36h12M20 30v12M86 36h12" style="stroke-width:2.600"/>${ar(35,36,53,36,'mm-c')}${ar(77,36,59,36,'mm-c')}`},
S72:{at:[586,3],c:'d',n:'Sparks and uses',p:`<path class="mm-g0" d="M62 4L36 40H53L46 68L78 28H59L70 4Z"/><path class="mm-x" d="M14 20l10 5M12 40h11M98 22l-10 5M100 44H89"/>`}},
branches:[['top','S13'],['top','S15','Current','down'],['S13','S14','energy|carried','','each coulomb transfers energy'],['S15','S16','plot I|against V','','a graph of current against voltage'],['S15','S17','light,|heat','','light or heat changes the resistance'],
 ['top','S18','Circuits','down'],...(P?[['top','S20','Mains'],['S18','S19','add a|branch'],['S20','S21','keep it|safe']]:[['S18','S19','add a|branch','r'],['top','S20','Mains','r'],['S20','S21','keep it|safe']]),
 ['top','S70','Static','r'],['S70','S71','two types|of charge'],['S70','S72','charge|builds up']],
links:[['S14','S15','larger voltage,|larger current','r'],...(P?[['S13','S20','heats|a wire','','a current heats a wire'],['S19','S21','used in|houses','r','circuits in houses are parallel']]:[['S13','S19','splits','','the current splits at a junction'],['S15','S20','resistors|get hot']])]};
}
