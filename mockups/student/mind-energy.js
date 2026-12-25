/* The mind map for Energy (mind-map.js). Power stations (S75) is Physics only, so Double Award has its own places for the ideas. */
{
const{ar,tx,big}=MIND_PIC,P=LK_ROUTE!=='4SD0';
MIND_MAPS[4]={name:'Energy',h:{all:340},
groups:[['a','Stores'],['b','Heating'],['c','Work'],['d','Power stations']],
ideas:{
S30:{at:[390,1],c:'a',n:'Energy stores',p:`<rect class="mm-a" x="10" y="38" width="28" height="26"/><path class="mm-x" d="M10 10V64H38V10"/><rect class="mm-a" x="74" y="22" width="28" height="42"/><path class="mm-x" d="M74 10V64H102V10"/>${ar(43,36,69,36,'mm-c')}`},
S31:{at:P?[236,1]:[544,1],c:'a',n:'Efficiency',p:`<path class="mm-f" d="M6 14H78V8L104 24L78 40V34H62Q52 34 52 44V54H58L46 68L34 54H40V46H6Z"/>`},
S32:{at:P?[236,2]:[544,2],c:'b',n:'Heat transfer',p:`<rect class="mm-a" x="26" y="16" width="60" height="38"/><path class="mm-x" d="M26 6V54H86V6"/>${ar(56,50,56,24,'mm-c')}<path class="mm-ar mm-c" d="M60 24Q76 24 76 34"/>${ar(76,34,76,50,'mm-c')}<path class="mm-ar mm-c" d="M52 24Q36 24 36 34"/>${ar(36,34,36,50,'mm-c')}<path class="mm-g0" d="M50 70q-3-7 6-13 9 6 6 13z"/>`},
S33:{at:P?[82,2]:[698,2],c:'b',n:'Insulation',p:`<path class="mm-x" d="M22 34V66H90V34M12 38L56 6L100 38"/><path class="mm-g0" d="M27 34L56 13L85 34Z"/><rect class="mm-f" x="28" y="40" width="56" height="26"/>`},
S34:{at:P?[544,2]:[390,3],c:'c',n:'Work done',p:`${big('W = F × d')}<path class="mm-x" d="M6 62H106"/><rect class="mm-f" x="16" y="40" width="26" height="22" rx="3"/>${ar(42,50,84,50,'mm-c')}`},
S35:{at:P?[698,2]:[236,2],c:'c',n:'GPE and KE',p:`<path class="mm-x" d="M4 18H26C50 18 48 62 78 62H108"/><circle class="mm-f" cx="18" cy="10" r="7"/><circle class="mm-f" cx="78" cy="53" r="7"/>${ar(87,52,107,52,'mm-c')}`},
S36:{at:P?[544,1]:[586,3],c:'c',n:'Power',p:`${big('P = W ÷ t')}<circle class="mm-f" cx="56" cy="51" r="16"/><path class="mm-x" d="M56 51V40M56 51L63 55M56 35V32M52 32H60"/>`},
S75:{at:[390,3],c:'d',n:'Power stations',p:`<path class="mm-f" d="M12 66Q24 42 18 24H48Q42 42 54 66Z"/><path class="mm-x mm-thin" d="M24 17q-5-6 2-9M34 18q-5-7 2-12M44 17q-4-6 3-9"/><rect class="mm-f" x="60" y="42" width="44" height="24"/><rect class="mm-s" x="86" y="16" width="9" height="26"/>`}},
branches:[['top','S30','Stores',P?'l':'r'],...(P?[['S30','S31','useful,|wasted','','some energy is useful and some is wasted'],['top','S32','Heating','down'],['S32','S33','reduced|by','','insulation reduces the energy transferred'],['top','S34','Work','down'],['S34','S35','raise|or move','','lift an object, or speed it up'],['S34','S36','work each|second','r'],['top','S75']]
 :[['S30','S31','useful,|wasted','','some energy is useful and some is wasted'],['top','S32','Heating','down'],['S32','S33','reduced|by','','insulation reduces the energy transferred'],['top','S34','Work','r'],['S34','S35','raise|or move','','lift an object, or speed it up'],['S34','S36','work each|second']])],
links:[['S33','S31','less is|wasted'],...(P?[['S30','S34','a force|transfers it','','a force transfers energy'],['S32','S75','fuel heats|water'],['S35','S75','falling|water','','falling water turns a turbine']]:[['S30','S35','falling:|GPE to KE']])]};
}
