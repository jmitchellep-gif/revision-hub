/* Circuit drawings. Lines and fills take their colours from page.css (.w wire, .f face, .cur current), so each version draws them its own way.
   The long line of each cell is its positive side, on the left, so the current leaves the battery to the left and goes right along the bottom. */
const T=(x,y,t,c='',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${t}</text>`;
const wire=d=>`<path class="w" d="${d}"/>`;
const battery=(x,y)=>`<g transform="translate(${x} ${y})"><path class="w" d="M-34-26V26M26-26V26" /><path class="w thick" d="M-22-13V13M38-13V13"/><path class="w dash" d="M-22 0H26"/></g>`;
const rays=`<path class="w ray" d="${[200,235,270,305,340].map(a=>{const c=Math.cos(a*Math.PI/180),s=Math.sin(a*Math.PI/180);return `M${(43*c).toFixed(1)} ${(43*s).toFixed(1)}L${(66*c).toFixed(1)} ${(66*s).toFixed(1)}`}).join('')}"/>`;
const lamp=(x,y,lit)=>`<g class="${lit===2?'bright':lit?'lit':''}" transform="translate(${x} ${y})"><circle class="w f" r="34"/><path class="w" d="M-24-24L24 24M24-24L-24 24"/>${lit===2?rays:''}</g>`;
const meter=(x,y,t)=>`<g transform="translate(${x} ${y})"><circle class="w f" r="25"/>${T(0,9,t,'sym')}</g>`;
const resistor=(x,y,t)=>`<g transform="translate(${x} ${y})"><rect class="w f" x="-46" y="-20" width="92" height="40"/>${t?T(0,8,t,'val'):''}</g>`;
/* a loop 300 wide and 290 high with its battery in the top side */
const loop=()=>wire('M116 40H10V330H310V40H198')+battery(160,40);
const arrow=(x,y,len)=>`<path class="cur" d="M${x} ${y-7}h${len-22}v-10l22 17l-22 17v-10h${22-len}z"/>`;
const svg=(w,h,label,b)=>`<svg viewBox="${w>700?"-9 0 722":"0 0 "+w} ${h}" role="img" aria-label="${label}">${b}</svg>`;
const two=(a,b)=>`<g transform="translate(12 32)">${a}</g><g transform="translate(372 32)">${b}</g>`;
const one=(R,I,len)=>loop()+resistor(160,330,R)+T(160,-6,'6.0 V','val')+T(28,188,'Current','lab','start')+T(28,226,I,'val','start')+arrow(28,262,len);
const FIG={
 compare:()=>svg(704,446,'Two circuits, each with a 6.0 V battery. With a 10 ohm resistor the current is 0.60 A. With a 30 ohm resistor the current is 0.20 A.',
  two(one('10 Ω','0.60 A',240)+T(160,394,'Less resistance,','cap')+T(160,425,'more current','cap'),one('30 Ω','0.20 A',80)+T(160,394,'More resistance,','cap')+T(160,425,'less current','cap'))),
 lamps:lit=>svg(704,446,'Before: a battery and two lamps in series. After: one lamp has been taken out and its gap is joined with a short wire.',
  two(loop()+lamp(95,330,lit?1:0)+lamp(225,330,lit?1:0)+T(160,400,'Before','cap'),loop()+lamp(95,330,lit?2:0)+'<path class="w join" d="M180 330H270"/>'+T(225,308,'wire','lab')+T(160,400,'After','cap'))),
 cable:()=>svg(704,446,'The same phone charged twice: first through a shorter cable, then through a longer cable.',
  [[20,'Shorter cable','M150 78H540'],[236,'Longer cable','M150 78C260 78 230 20 300 20S330 130 400 130S430 20 490 20S480 78 540 78']].map(([y,t,d])=>`<g transform="translate(0 ${y})"><path class="w cable" d="${d}"/><rect class="w f" x="40" y="32" width="110" height="92" rx="10"/><path class="w" d="M40 62H18M40 94H18"/><rect class="w f" x="540" y="4" width="84" height="148" rx="14"/><path class="w" d="M572 136H592"/><path class="cur" d="M588 42L562 84H580L574 114L602 70H583Z"/>${T(345,184,t,'cap')}</g>`).join('')),
 vir:()=>svg(600,412,'A circuit with a battery, an ammeter and a resistor in series. A voltmeter is connected across the resistor.',
  `<g transform="translate(60 20)">${wire('M196 50H10V230H470V50H284')}${battery(240,50)}${meter(10,140,'A')}${resistor(240,230,'R')}${wire('M120 230V320H360V230')}${meter(240,320,'V')}<circle class="dot" cx="120" cy="230" r="5"/><circle class="dot" cx="360" cy="230" r="5"/>${T(50,149,'I, in amperes (A)','val','start')}${T(240,194,'R, in ohms (Ω)','val')}${T(240,378,'V, in volts (V)','val')}</g>`),
 find:()=>svg(600,412,'A circuit with a battery, an ammeter reading 40 mA and a resistor in series. A voltmeter across the resistor reads 6.0 V.',
  `<g transform="translate(60 20)">${wire('M196 50H10V230H470V50H284')}${battery(240,50)}${meter(10,140,'A')}${resistor(240,230,'?')}${wire('M120 230V320H360V230')}${meter(240,320,'V')}<circle class="dot" cx="120" cy="230" r="5"/><circle class="dot" cx="360" cy="230" r="5"/>${T(50,149,'40 mA','val','start')}${T(240,378,'6.0 V','val')}</g>`)
};
