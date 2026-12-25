/* The mind map for Waves (mind-map.js). Sound (S73, S74) is Physics only. */
{
const{ar,tx,wave,big}=MIND_PIC,P=LK_ROUTE!=='4SD0';
const chirp=(()=>{let d='';for(let x=6;x<=106;x+=.5)d+=(d?'L':'M')+x+' '+(38-15*Math.sin(2*Math.PI*(Math.pow(1.034,x-6)-1)/3.7)).toFixed(1);return`<path class="mm-g" style="stroke-width:2.200" d="${d}"/>`})();
MIND_MAPS[3]={name:'Waves',h:{all:340},
groups:[['a','All waves'],['b','EM spectrum'],['c','Light'],['d','Sound']],
ideas:{
S22:{at:[390,1],c:'a',n:'Wave basics',p:`<path class="mm-x mm-thin" d="M6 46H106"/>${wave(10,102,46,15,46)}<path class="mm-x" d="M21.500 20V28M67.500 20V28M21.500 24H67.500"/>${tx(45,18,'λ')}`},
S23:{at:[236,1],c:'a',n:'Wave equations',p:`${big('v = f × λ')}${wave(8,104,50,11,24)}`},
S24:{at:[544,1],c:'a',n:'Doppler and refraction',p:`<circle class="mm-x" cx="62" cy="36" r="10"/><circle class="mm-x" cx="54" cy="36" r="21"/><circle class="mm-x" cx="46" cy="36" r="32"/><circle class="mm-g0" cx="66" cy="36" r="5"/>${ar(84,36,108,36,'mm-c')}`},
S25:{at:[390,3],c:'b',n:'The spectrum',p:chirp},
S26:{at:[194,3],c:'b',n:'Uses and dangers',p:`<rect class="mm-f" x="8" y="10" width="96" height="52" rx="5"/><rect x="15" y="17" width="58" height="38" rx="3" style="fill:var(--lt-card);stroke:var(--lt-ink);stroke-width:1.800"/>${wave(22,66,36,8,15)}<circle class="mm-s" cx="88" cy="26" r="5"/><circle class="mm-s" cx="88" cy="46" r="5"/>`},
S27:{at:[544,2],c:'c',n:'Light and reflection',p:`<path class="mm-x" d="M8 60H104" style="stroke-width:3"/><path class="mm-x mm-thin" d="M56 8V60" stroke-dasharray="5 4"/>${ar(14,16,37,40.500,'mm-c')}<path class="mm-ar mm-c" d="M34 37L56 60"/>${ar(56,60,98,16,'mm-c')}`},
S28:{at:[698,2],c:'c',n:'Refraction',p:`<rect class="mm-a" x="4" y="36" width="104" height="32"/><path class="mm-x" d="M4 36H108"/><path class="mm-x mm-thin" d="M56 6V68" stroke-dasharray="5 4"/>${ar(20,6,41,23.500,'mm-c')}<path class="mm-ar mm-c" d="M38 21L56 36"/>${ar(56,36,72,67,'mm-c')}`},
S29:{at:[586,3],c:'c',n:'Total internal reflection',p:`<rect class="mm-a" x="4" y="20" width="104" height="32"/><path class="mm-x" d="M4 20H108M4 52H108"/><path class="mm-ar mm-c" d="M4 36L24 52L64 20L90 40.500"/>${ar(84,36,104,52,'mm-c')}`},
S73:{at:[236,2],c:'d',n:'Sound and hearing',p:`<path class="mm-f" d="M14 26H28L46 12V60L28 46H14Z"/><path class="mm-g" d="M58 26q7 10 0 20M71 18q12 18 0 36M84 11q18 25 0 50"/>`},
S74:{at:[82,2],c:'d',n:'Oscilloscope',p:`<rect class="mm-f" x="8" y="6" width="96" height="60" rx="5"/><path class="mm-x mm-thin" d="M8 21H104M8 36H104M8 51H104M32 6V66M56 6V66M80 6V66" style="opacity:.35"/>${wave(10,102,36,18,46)}`}},
branches:[['top','S22','All waves','l'],['S22','S23','find its|speed','','find the wave speed'],['S22','S24','can|change','','the observed wavelength changes'],['top','S25','EM spectrum',P?'l':'r'],['S25','S26','each part|has uses'],
 ['top','S27','Light','down'],['S27','S28','into|glass','','light passes into another material'],['S28','S29','above critical|angle','r'],['top','S73','Sound','down'],['S73','S74','on a|screen','','seen on an oscilloscope screen']],
links:[['S24','S27','can|reflect','l','all waves can be reflected'],['S24','S28','speed|changes','','waves change speed in a new material'],...(P?[['S25','S27','light is|one part','','visible light is one part of the spectrum'],['S23','S74','time period|to frequency','','read the time period, then find the frequency','top']]:[['S23','S25','same speed|in a vacuum']])]};
}
