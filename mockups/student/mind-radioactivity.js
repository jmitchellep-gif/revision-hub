/* The mind map for Radioactivity (mind-map.js). */
{
const{ax,ar,tx,dots}=MIND_PIC;
const nuc=(x,y,r=5)=>[[0,-r],[r,0],[0,r],[-r,0],[0,0]].map(([a,b],i)=>`<circle class="${i%2?'mm-s':'mm-f'}" cx="${x+a}" cy="${y+b}" r="${r*.85}"/>`).join('');
MIND_MAPS[7]={name:'Radioactivity',h:{all:340},
groups:[['a','Atoms'],['b','Decay'],['c','Nuclear energy']],
ideas:{
S51:{at:[390,1],c:'a',n:'Atoms and isotopes',p:`<circle class="mm-x mm-thin" cx="56" cy="36" r="20"/><circle class="mm-x mm-thin" cx="56" cy="36" r="31"/>${nuc(56,36)}<circle class="mm-g0" cx="56" cy="16" r="4"/><circle class="mm-g0" cx="56" cy="56" r="4"/><circle class="mm-g0" cx="87" cy="36" r="4"/>`},
S52:{at:[621,1],c:'a',n:'Alpha, beta and gamma',p:`${['α','β','γ'].map((t,i)=>tx(10,20+i*23,t)).join('')}<path class="mm-x" d="M40 6V66" style="stroke-width:2"/><rect class="mm-f" x="62" y="6" width="7" height="60"/><rect class="mm-s" x="88" y="6" width="13" height="60"/><path class="mm-ar mm-c" d="M20 14H39M20 37H61M20 60H110"/>`},
S53:{at:[159,1],c:'a',n:'Nuclear equations',p:`${tx(50,31,'235','','end')}${tx(50,57,'92','','end')}<text x="53" y="54" style="font-size:48px;font-weight:800;fill:var(--c)">U</text>`},
S55:{at:[544,2],c:'b',n:'Half-life',p:`<path class="mm-a" d="M20 60V12C32 42 56 54 92 57V60Z"/>${ax}<path class="mm-g" d="M20 12C32 42 56 54 92 57"/><path class="mm-x mm-thin" d="M20 36H34V60" stroke-dasharray="4 3"/>${tx(102,65,'t')}`},
S56:{at:[698,2],c:'b',n:'Uses and dangers',p:`${[0,120,240].map(a=>`<path class="mm-g0" transform="rotate(${a} 56 38)" d="M50.500 28.500L40 10.300A32 32 0 0 1 72 10.300L61.500 28.500A11 11 0 0 0 50.500 28.500Z"/>`).join('')}<circle class="mm-g0" cx="56" cy="38" r="6"/>`},
S57:{at:[390,3],c:'c',n:'Fission',p:`<circle class="mm-f" cx="34" cy="36" r="20"/>${dots([[8,36]],4,'mm-s')}${ar(56,28,72,20,'mm-c')}${ar(56,44,72,52,'mm-c')}<circle class="mm-f" cx="86" cy="16" r="11"/><circle class="mm-f" cx="86" cy="56" r="12"/>${dots([[78,36],[92,36]],4,'mm-s')}`},
S58:{at:[586,3],c:'c',n:'Chain reactions',p:`<path class="mm-x" d="M22 36L54 16M22 36L54 56M54 16L92 8M54 16L92 27M54 56L92 45M54 56L92 64"/><circle class="mm-f" cx="20" cy="36" r="11"/><circle class="mm-f" cx="54" cy="16" r="9"/><circle class="mm-f" cx="54" cy="56" r="9"/>${dots([[94,8],[94,27],[94,45],[94,64]],6)}`},
S59:{at:[159,2],c:'c',n:'Fusion',p:`<circle class="mm-f" cx="16" cy="18" r="10"/><circle class="mm-f" cx="16" cy="54" r="10"/>${ar(28,22,46,31,'mm-c')}${ar(28,50,46,41,'mm-c')}<circle class="mm-f" cx="64" cy="36" r="14"/><path class="mm-x" d="M84 36H100M81 22l11-9M81 50l11 9"/>`}},
branches:[['top','S51','Atoms','r'],['S51','S52','unstable|nucleus'],['S51','S53','proton and|mass numbers','','the proton and mass numbers balance'],['top','S55','Decay','down'],['S55','S56','suits|the use','','choose a short or a long half-life'],
 ['top','S57','Nuclear energy','r'],['S57','S58','neutrons|split more'],['top','S59']],
links:[['S52','S55','fewer|left','l','fewer nuclei are left, so fewer decay each second','top'],['S52','S56','ionising','r','ionising radiation can kill cells','top'],['S51','S59','nuclei|repel','','positive nuclei repel, so fusion is difficult'],['S57','S59','split or|join','','nuclei split in fission and join in fusion'],['S58','S56','nuclear|waste','r','nuclear waste is dangerous']]};
}
