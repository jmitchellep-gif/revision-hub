/* Learn: a star's notes, its flashcards, then the activity (write what you remember, or calculations with less help each time),
   and a topic's two pages, Topic notes and Flashcards. The words come from learn-<topic>.js.
   A star's Learn is a run (player.js): the run is kept, carried on and finished there, and this file draws what is inside it.
   A calculation lesson (KITS) goes Example, With help, Your turn for each skill. With guided: true it shows one task at a time and no main menu.
   After GOES wrong goes at Your turn on one skill it stops: the working is shown, and stopLesson() in player.js rests the star until tomorrow. */
window.Learn=(function(){
'use strict';
const $=s=>document.querySelector(s), esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'), GO=()=>Art.icon('arrow');
const newBlurt=()=>({stage:'write',until:0,paper:false,text:'',ticks:{}});
const GOES=2;      // goes at "Your turn" on one skill before a calculation lesson stops and offers something different
const newWorking=()=>({lost:{},slip:0,k:0,stage:'i',i:[0,0,0,0],step:1,vals:{},own:{},bad:[],good:[],msg:null,miss:0,res:'',done:[],keep:{}});
let run=null,hook=null,S=null,D=null,here='',pages={},tick=0;      // the lesson on screen, or the topic page; D is the topic's words
const words=['no','one','two','three','four','five'];
const UN={bq:/^(bq|be[cq][a-z]*)$/i,minutes:/^(m|mins?|minutes?)$/i,hours:/^(h|hrs?|hours?)$/i,days:/^(d|days?)$/i,s:/^(s|secs?|seconds?)$/i,nuclei:/^(nuclei|nucleus)$/i};
const num=(s,u)=>{const m=String(s??'').trim().replace(u===null?/\s*half[-‑ ]?li(fe|ves)$/i:/$^/,'').replace(/,/g,'').replace(/[−–]/g,'-').match(/^(-?\d+(?:\.\d+)?)\s*([a-z]*)\.?$/i);return m&&(!m[2]||u&&UN[u].test(m[2]))?+m[1]:NaN};
const badUnit=(s,u)=>isNaN(num(s,u))&&/^-?[\d.,]+\s*[a-z]+/i.test(String(s??'').trim());
const ICON={ok:'<svg width="26" height="26" viewBox="0 0 26 26" role="img" aria-label="Right"><circle cx="13" cy="13" r="13" fill="var(--stu-right)"/><path d="M7 13.5l4 4 8-9" fill="none" stroke="var(--lt-card)" stroke-width="3"/></svg>',no:'<svg width="26" height="26" viewBox="0 0 26 26" role="img" aria-label="Not right"><circle cx="13" cy="13" r="13" fill="var(--stu-wrong)"/><path d="M8 8l10 10M18 8L8 18" stroke="var(--lt-card)" stroke-width="3"/></svg>'};
const fb=(k,t)=>`<div class="l-fb" role="status">${ICON[k]||''}<p>${t}</p></div>`;
const MK={ok:'<svg class="l-mk" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13l5.500 5.500L20 6.500" stroke="var(--stu-right)"/></svg>',no:'<svg class="l-mk" viewBox="0 0 24 24" aria-hidden="true"><path d="M5.500 5.500l13 13M18.500 5.500l-13 13" stroke="var(--stu-wrong)"/></svg>'};

const save=()=>{if(here==='run')hook.keep()};      // what is typed or ticked is kept with the run, in this tab only

/* ---------- a lesson ---------- */
const topicOf=s=>COSMOS_NOTES[Stu.by[s].t], has=s=>{const t=topicOf(s);return!!t&&t.lessons!==false&&t.ready.includes(s)}, section=s=>topicOf(s).ready.indexOf(s);
const steps=s=>(topicOf(s).calc[s]?['notes',...KITS[topicOf(s).calc[s]].skills.map((_,i)=>'k'+i)]:['notes','write','look']).map(id=>({k:'learn',id,star:s}));
const begin=s=>({v:1,notes:true,view:'notes',deck:{},blurt:newBlurt(),working:newWorking()});
const frame=()=>'<main class="wrap l-page" id="main"><section class="panel lrn" id="lrn"></section><dialog class="lrn" id="note" aria-labelledby="nt"></dialog></main>';
/** Put the lesson in its frame. h.keep saves the run, h.finish ends it. */
function show(r,h){if(!$('#lrn'))return;const again=r===run&&$('#lrn').childElementCount;if(again)return resized();run=r;hook=h;S=r.learn;shared(Stu.by[r.star].t);D=topicOf(r.star);here='run';wide=innerWidth;if(guided())quietBar();render(1)}
/* a guided lesson has one thing to do at a time, so the top bar keeps only Tools and the way out. Every page draws the bar afresh, so nothing has to be put back */
const guided=()=>!!run&&!!KITS[D.calc[run.star]]?.guided;
function quietBar(){document.body.classList.add('l-quietbar');$('#bar .brand')?.removeAttribute('href');$('#bar .me')?.insertAdjacentHTML('beforeend',`<a class="l-leave" href="${Plan.live()?'#plan':'#star/'+run.star}">Leave lesson</a>`)}
const top=(name,sub,right)=>`<div class="l-top"><h1 tabindex="-1">${name}<span>${sub}</span></h1>${right||''}</div>`;
const lead=r=>top('Learn',esc(Stu.name(run.star)),r);
const lots=i=>!D.notes?D.points[i].length>8?' l-lots':'':D.notes[i].length>6?' l-lots':D.notes[i].some(x=>x.includes('l-er'))?' l-rows':'';      // a star with a lot to say: its words go in two columns on a laptop
const VIEW=[['notes','Notes'],['cards','Flashcards']];
function notes(){const i=section(run.star),calc=D.calc[run.star],label=(calc?KITS[calc].name:'Write what you remember')+GO(),next=()=>{S.notes=false;S.blurt.until=0;render(1)},mine=[...D.cards,...D.long].filter(c=>c[0]===i),
 h=lead(mine.length?`<div class="l-seg" role="group" aria-label="View">${VIEW.map(([id,l])=>`<button data-view="${id}" aria-pressed="${id===S.view}">${l}</button>`).join('')}</div>`:'');
 if(S.view==='cards')deck(S.deck,mine,h,`<button class="l-main" id="after">${label}</button>`,next);
 else{$('#lrn').innerHTML=h+`<div class="l-txt${D.beside[i]?' l-with':''}${lots(i)}"><div>${words9(i)}</div>${D.beside[i]||''}</div><div class="l-acts l-end"><button class="l-main" id="nx">${label}</button></div>`;$('#nx').onclick=next}
 document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{S.view=b.dataset.view;render(1)})}
function lesson(){const calc=D.calc[run.star];run.pos=S.notes&&!run.pos?0:calc?1+Math.min(KITS[calc].skills.length-1,S.working.done.length):S.blurt.stage==='write'?1:2;hook.keep();S.notes?notes():calc?working():blurt(S.blurt,section(run.star))}

/* ---------- calculations: an example, one with help, then your turn ---------- */
// each kind of calculation is a kit: its skills, questions, steps, boxes and what to say about a wrong number
const cap=n=>words[n][0].toUpperCase()+words[n].slice(1);
function fwQ(s,p){const[a,h,t,u]=p;
 if(s===3)return 'Use the graph to find the half-life of the source.';
 if(s===1)return `A source has an activity of ${a}&nbsp;Bq and a half-life of ${h}&nbsp;${u}. How long will it take for its activity to fall to ${a/2**(t/h)}&nbsp;Bq?`;
 if(s===2)return `The activity of a source falls from ${a}&nbsp;Bq to ${h}&nbsp;Bq in ${t}&nbsp;${u}. What is its half-life?`;
 return `A source has an activity of ${a}&nbsp;Bq and a half-life of ${h}&nbsp;${u}. What is its activity after ${t}&nbsp;${u}?`}
const fwN=(s,p)=>s===2?Math.round(Math.log2(p[0]/p[1])):p[2]/p[1];
const chain=(a,n)=>Array.from({length:n+1},(_,i)=>a/2**i);
const workLines=(l,rows,box)=>`<div class="l-work${box?' l-box':''}">${rows.map((r,i)=>`<span>${i?'':l}</span><span class="weq">=</span><span>${r}</span>`).join('')}</div>`;
// the two steps of a skill; f(id, right answer, label) gives a value or a box. Each step lists the boxes in it
function fwSteps(s,p,f,box){const[a,h,t,u]=p,n=fwN(s,p),end=s===2?h:a/2**n;
 if(s===3)return[['Halve the starting activity',`<div class="l-work${box?' l-box':''}"><span>half of ${a} Bq</span><span class="weq">=</span><span>${f('n',a/2,'Half of the starting activity')} Bq</span></div>`,{n:a/2}],['Go across to the curve, then down',workLines('half-life',[`${f('a',h,'Half-life')} ${uw(u)}`],1),{a:h}]];
 if(s===0)return[['Find the number of half-lives',workLines('number of half-lives',['time ÷ half-life',`${f('t',t,'Time that has passed')} ÷ ${f('h',h,'Half-life')}`,f('n',n,'Number of half-lives')],box),{t,h,n}],
  ['Halve the activity once for each half-life',`<div class="l-chain"><span>${a}</span>${chain(a,n).slice(1).map((v,i)=>`<span>→</span>${f('c'+(i+1),v,'Activity after '+(words[i+1]||i+1)+(i?' half-lives':' half-life'))}`).join('')}<span>Bq</span></div>`,Object.fromEntries(chain(a,n).slice(1).map((v,i)=>['c'+(i+1),v]))]];
 const one=['Count the half-lives',box?`<p style="margin:0 0 6px">How many times does ${a} Bq halve to reach ${end} Bq?</p>`+workLines('number of half-lives',[f('n',n,'Number of half-lives')],1):`<div class="l-chain">${chain(a,n).join(' → ')} Bq</div>`+workLines('number of half-lives',[`<b class="l-res">${n}</b>`]),{n}];
 return[one,s===1?['Find the time',workLines('time',['number of half-lives × half-life',`${f('m',n,'Number of half-lives')} × ${f('h',h,'Half-life')}`,`${f('a',t,'Time')} ${u}`],box),{m:n,h,a:t}]
  :['Find the half-life',workLines('half-life',['time ÷ number of half-lives',`${f('t',t,'Time')} ÷ ${f('m',n,'Number of half-lives')}`,`${f('a',t/n,'Half-life')} ${u}`],box),{t,m:n,a:t/n}]]}
const fwUnit=(s,k,u)=>k==='m'||k==='n'&&s!==3?null:k[0]==='c'||k==='n'||k==='a'&&s===0?'bq':u==='minutes'||u==='hours'||u==='days'?u:'s';
const fwNear=(s,k,v,want,p)=>s===3&&k==='a'?Math.abs(v-want)<=p[2]*.026:Math.abs(v-want)<1e-9;
const uw=u=>u==='s'?'seconds':u;
function fwWhy(s,k,v,p,raw,you){const[a,h,t,u]=p,n=fwN(s,p),end=s===2?h:a/2**n,U=fwUnit(s,k,u),H=s===2?t/n:h;
 if(/^\s*[\d.]+e\d/i.test(raw))return 'Write the number out in full.';
 if(isNaN(v)&&badUnit(raw,U))return U==='bq'?'Activity is measured in Bq.':U?`The time here is in ${u==='s'?'seconds':u}.`:'This is a number of half-lives, so it has no unit.';
 if(isNaN(v))return 'Give a number.';
 if(s===3&&you){const w=`The curve reaches ${a/2} Bq at ${h} ${uw(u)}.`;return v===a/2?`${v} Bq is half the activity, not the half-life. ${w}`:Math.abs(v-t/2)<t*.02?`That is half of the time on the axis. Halve the activity: ${w[0].toLowerCase()+w.slice(1)}`:Math.abs(v-2*h)<t*.02?`That is two half-lives. ${w}`:`Half of ${a} is ${a/2}. ${w}`}
 if(s===3)return k==='n'?`Halve the activity at 0 ${uw(u)}.`:v===a/2?`${v} Bq is half the activity. How long does it take to get there?`:Math.abs(v-t/2)<t*.02?'That is half of the time on the axis. Halve the activity, not the time.':Math.abs(v-2*h)<t*.02?'That is two half-lives. When has the activity halved once?':`Find ${a/2} Bq, go across to the curve, then straight down to the time.`;
 if(!you&&(k==='t'||k==='h'))return s===0?v===(k==='t'?h:t)?'Those are the wrong way round: divide the time that has passed by the half-life.':`Divide the time that has passed by the half-life. Both are in ${u}.`:k==='t'?`Use the time in the question, in ${u}.`:`Use the half-life in the question, in ${u}.`;
 if(!you&&s===2&&(k==='t'&&v===n||k==='m'&&v===t))return 'Those are the wrong way round: divide the time by the number of half-lives.';
 if(!you&&k==='m')return 'Use the number of half-lives from step 1.';
 if(s===0){if(!you&&k==='n')return `${t} ÷ ${h} is not ${esc(raw)}.`;
  if(!you&&k[0]==='c')return `Each number is half the one before it. Half of ${chain(a,n)[+k[1]-1]} is not ${esc(raw)}.`;
  if(v===a/n)return `That is ${a} ÷ ${n}. ${cap(n)} half-lives means halving ${words[n]} times, not dividing by ${n}.`;
  if(v===0)return 'After each half-life, half of the activity is still left, so it is not zero.';
  for(let i=1;i<8;i++)if(v===a/2**i)return `That is the activity after ${words[i]||i} half-li${i===1?'fe':'ves'}. ${t} ÷ ${h} is ${n}.`;
  return `${t} ÷ ${h} is ${n}, so halve ${a} Bq ${words[n]} times.`}
 const r=2**n;
 if(!you&&k==='n')return v===r?`The activity is ${r} times smaller, but that is not ${r} half-lives. Count the halvings.`:v===n+1?`Count the halvings, not the numbers: ${a} → ${a/2} is one half-life.`:`Halve ${a} until you reach ${end}, and count the halvings.`;
 if(!you)return s===1?`${n} × ${h} is not ${esc(raw)}.`:`${t} ÷ ${n} is not ${esc(raw)}.`;
 if(v===n)return `That is the number of half-lives. ${s===1?`Each one lasts ${h} ${u}.`:'How long is each one?'}`;
 if(s===2&&v===a/2)return `${v} Bq is half the activity. The half-life is the time it takes to get there.`;
 if(v===(s===1?r*h:t/r))return `The activity is ${r} times smaller, but that is not ${r} half-lives. Count the halvings from ${a} to ${end}.`;
 return `${a} Bq halves ${words[n]} times to reach ${end} Bq. ${s===1?`Each half-life is ${h} ${u}.`:`That many half-lives fit into ${t} ${u}.`}`}
const halflife={name:'Half‑life calculations',skills:['Activity later','Time taken','Half-life','From a graph'],q:fwQ,steps:fwSteps,near:fwNear,why:fwWhy,graph:s=>s===3,cls:s=>s===1||s===2?' l-eq2':'',
 unit:(s,k,p)=>fwUnit(s,k,p[3]),result:(s,p,id)=>id==='n'||id==='a'||id==='c'+fwN(s,p),
 final:(s,[a,h,t,u])=>[['a',['activity','time','half-life','half-life'][s],[a/2**(t/h),t,t/fwN(2,[a,h,t]),h][s],s?uw(u):'Bq']],
 right:(s,p)=>{const[a,h,t,u]=p,n=fwN(s,p);return s===3?`Half of ${a} is ${a/2}. The curve reaches ${a/2} Bq at ${h} ${uw(u)}.`:s===0?`${t} ÷ ${h} is ${n}, so it halves ${words[n]} times.`:s===1?`${cap(n)} half-lives of ${h} ${u} each.`:`${cap(n)} half-lives fit into ${t} ${u}.`},
 answer:(s,p)=>s===3?'':` The answer is ${halflife.final(s,p)[0][2]} ${s?p[3]:'Bq'}.`};

/* Nuclear equations. Alpha and beta: name, symbol, mass number, atomic number, new symbol. Alphas and betas: the same, then the new mass and atomic numbers. */
const nu=(a,z,x)=>`<span class="l-nu"><span><i>${a}</i><i>${z}</i></span>${x}</span>`;
const eqLine=t=>`<span class="l-line">${t}</span>`;
const chainN=([,,A,Z,,B,Y])=>{const al=(A-B)/4,mid=Z-2*al;return{fall:A-B,al,mid,be:Y-mid}};
const rows=l=>`<div class="l-work l-box">${l.map(([a,b])=>`<span>${a}</span><span class="weq">=</span><span>${b}</span>`).join('')}</div>`;
/* what happens in the nucleus, said before any numbers. Then the change in protons and in neutrons, for the count beside the example */
const HAPPENS=['The nucleus gives out 2 protons and 2 neutrons together: an alpha particle.','A neutron in the nucleus turns into a proton and an electron. The electron leaves: it is the beta particle.','The nucleus gives out energy as a wave. No protons and no neutrons leave.','One neutron leaves the nucleus.'],CHANGE=[[-2,-2],[1,-1],[0,0],[0,-1]];
const equations={name:'Balance the equations',happens:s=>HAPPENS[s]||'',
 count:(s,p)=>{if(!CHANGE[s])return'';const[,,A,Z]=p,[dp,dn]=CHANGE[s],row=(l,a,b)=>`<tr><th scope="row">${l}</th><td>${a}</td><td>${b}</td><td>${a+b}</td></tr>`;return `<table class="l-count"><thead><tr><td></td><th scope="col">protons</th><th scope="col">neutrons</th><th scope="col">total</th></tr></thead><tbody>${row('before',Z,A-Z)}${row('after',Z+dp,A-Z+dn)}</tbody></table>`},guided:true,skills:['Alpha','Beta','Gamma','Neutron','A harder one'],extra:4,quick:s=>s===2||s===3,graph:()=>false,cls:s=>' l-eq3'+(s===4?' l-eq4':''),unit:()=>null,near:(s,k,v,want)=>v===want,
 q:(s,p)=>s===4?`${p[0]}-${p[2]} decays in stages.${eqLine(nu(p[2],p[3],p[1])+' → '+nu(p[5],p[6],p[4]))}How many alpha and beta particles does it give out?`:`${p[0]}-${p[2]} gives out ${['an alpha particle','a beta particle','gamma radiation','a neutron'][s]}.${eqLine(nu(p[2],p[3],p[1])+' → '+nu('?','?',p[4])+' + '+[nu(4,2,'α'),nu(0,'−1','β'),nu(0,0,'γ'),nu(1,0,'n')][s])}What are the two missing numbers?`,
 steps:(s,p,f)=>{const[,,A,Z]=p;
  if(s===0)return[['4 particles leave, so take away 4',rows([['mass number',`${A} − ${f('d',4,'Mass number of the alpha particle')}`],['',f('a',A-4,'New mass number')]]),{d:4,a:A-4}],['2 of them are protons, so take away 2',rows([['atomic number',`${Z} − ${f('e',2,'Atomic number of the alpha particle')}`],['',f('z',Z-2,'New atomic number')]]),{e:2,z:Z-2}]];
  if(s===1)return[['1 fewer neutron, 1 more proton: the same total',rows([['mass number',f('a',A,'New mass number')]]),{a:A}],['1 more proton, so add 1',rows([['atomic number',`${Z} + ${f('e',1,'Change in the atomic number')}`],['',f('z',Z+1,'New atomic number')]]),{e:1,z:Z+1}]];
  if(s===2)return[['No protons or neutrons leave: the same total',rows([['mass number',f('a',A,'New mass number')]]),{a:A}],['No protons leave, so it stays the same',rows([['atomic number',f('z',Z,'New atomic number')]]),{z:Z}]];
  if(s===3)return[['1 neutron leaves, so take away 1',rows([['mass number',`${A} − ${f('d',1,'Mass number of the neutron')}`],['',f('a',A-1,'New mass number')]]),{d:1,a:A-1}],['No protons leave, so it stays the same',rows([['atomic number',f('z',Z,'New atomic number')]]),{z:Z}]];
  const c=chainN(p);return[['Alphas: divide the fall in mass number by 4',rows([['number of alphas',`(${A} − ${p[5]}) ÷ 4`],['',`${f('l',c.fall,'Fall in mass number')} ÷ 4`],['',f('a',c.al,'Number of alphas')]]),{l:c.fall,a:c.al}],
   ['Betas: each one adds 1 to the atomic number',rows([['atomic number after the alphas',`${Z} − (${c.al} × 2)`],['',f('y',c.mid,'Atomic number after the alphas')],['number of betas',`${p[6]} − ${f('x',c.mid,'Atomic number after the alphas')}`],['',f('z',c.be,'Number of betas')]]),{y:c.mid,x:c.mid,z:c.be}]]},
 result:(s,p,id)=>id==='a'||id==='z',
 final:(s,p)=>s===4?[['a','number of alphas',chainN(p).al,''],['z','number of betas',chainN(p).be,'']]:[['a','mass number',p[2]-[4,0,0,1][s],''],['z','atomic number',p[3]-[2,-1,0,0][s],'']],
 right:(s,p)=>{const F=equations.final(s,p);return[`2 protons and 2 neutrons left. The numbers balance: ${p[2]} = ${F[0][2]} + 4 and ${p[3]} = ${F[1][2]} + 2.`,`1 more proton, and the bottom numbers balance: ${p[3]} = ${F[1][2]} − 1.`,'No protons and no neutrons left the nucleus.',`1 neutron left, and the top numbers balance: ${p[2]} = ${F[0][2]} + 1.`][s]},
 both:(s,p)=>['The nucleus loses 4 particles, and 2 of them are protons.',`A neutron turns into a proton: still ${p[2]} protons and neutrons, but 1 more proton.`,'The nucleus loses no protons and no neutrons.','The nucleus loses 1 neutron and no protons.'][s],
 answer:(s,p)=>{const F=equations.final(s,p);return ` The new nucleus has mass number ${F[0][2]} and atomic number ${F[1][2]}.`},
 why:(s,k,v,p,raw)=>{if(isNaN(v))return /[a-z]/i.test(raw)?'Type just the number.':'Give a number.';const[,,A,Z]=p,c=chainN(p);
  if(s===0)return k==='d'?'The top number of the alpha particle is its mass number.':k==='e'?'The bottom number of the alpha particle is its atomic number.':k==='a'?v===A-2?'An alpha particle is 2 protons and 2 neutrons, so the mass number decreases by 4.':v===A+4?'The nucleus loses 2 protons and 2 neutrons, so its mass number decreases by 4.':v===Z-2?'That is the atomic number, the bottom one.':`The nucleus loses 2 protons and 2 neutrons, so the mass number is ${A} − 4.`:v===Z-4?'Only 2 of the 4 particles are protons, so the atomic number decreases by 2.':v===Z+2?'The nucleus loses 2 protons, so its atomic number decreases by 2.':v===A-4?'That is the mass number, the top one.':`The nucleus loses 2 protons, so the atomic number is ${Z} − 2.`;
  if(s===1)return k==='e'?'A neutron turns into a proton, so there is 1 more proton.':k==='a'?v===Z+1?'That is the atomic number, the bottom one.':`A neutron turns into a proton, so there are still ${A} protons and neutrons.`:v===Z-1?'A neutron turns into a proton. That is 1 more proton, not 1 fewer.':v===Z?'A neutron turns into a proton. That is 1 more proton, so the atomic number increases by 1.':v===A?'That is the mass number, the top one.':`A neutron turns into a proton. That is 1 more proton, so the atomic number is ${Z} + 1.`;
  if(s===2)return k==='a'?v===Z?'That is the atomic number, the bottom one.':'The nucleus loses no protons and no neutrons, so the mass number stays the same.':v===A?'That is the mass number, the top one.':'The nucleus loses no protons, so the atomic number stays the same.';
  if(s===3)return k==='d'?'The top number of the neutron is its mass number.':k==='a'?v===Z?'That is the atomic number, the bottom one.':v===A||v===A+1?'The nucleus loses 1 neutron, so its mass number decreases by 1.':`The nucleus loses 1 neutron, so the mass number is ${A} − 1.`:v===A-1?'That is the mass number, the top one.':'The nucleus loses no protons, so the atomic number stays the same.';
  if(k==='l')return `Subtract the two mass numbers: ${A} − ${p[5]}.`;
  if(k==='y')return `Each alpha takes 2 off the atomic number. Start from ${Z}.`;if(k==='x')return 'Use the atomic number from the line above.';
  if(k==='a')return v===c.fall?'That is the fall in mass number. Each alpha takes away 4.':`The mass number falls by ${c.fall}, and each alpha takes away 4.`;
  return `After ${c.al} alphas the atomic number is ${c.mid}. Each beta adds 1, up to ${p[6]}.`}};
const KITS={halflife,equations};

function working(){const kind=D.calc[run.star],K=KITS[kind],SK=K.skills,N=K.extra??SK.length,w=S.working,s=w.k,set=D.sums[kind];w.lost=w.lost||{};w.i[s]=w.i[s]||0;
 const p=w.stage==='i'?set.examples[s]:set.pool[s][w.i[s]%set.pool[s].length],I=w.stage==='i',W=w.stage==='w',X=w.stage==='x',extra=s===K.extra,quick=!!K.quick&&K.quick(s);
 const seg=`<div class="l-seg l-many" role="group" aria-label="Skill">${SK.map((x,i)=>`<button data-s="${i}" aria-pressed="${i===s}">${x}<span style="display:flex;${w.done.includes(i)?'':'visibility:hidden'}">${MK.ok}</span></button>`).join('')}</div>`;
 const len=x=>K.quick&&K.quick(x)?2:3,parts=SK.slice(0,N).flatMap((_,x)=>Array.from({length:len(x)},(_,j)=>j===0&&x>0)),at=extra?parts.length:SK.slice(0,s).reduce((n,_,x)=>n+len(x),0)+(I?0:quick||W?1:2),stage=extra?'':{i:'Example',w:'With help',y:'Your turn',x:'The working'}[w.stage];
 const dots=`<div class="l-dots" role="img" aria-label="${extra?'All parts done':`Part ${at+1} of ${parts.length}`}">${parts.map((gap,i)=>`<i class="${gap?'l-gap ':''}${i<at?'l-past':i===at?'l-here':''}"></i>`).join('')}</div>`;
 const track=K.guided||X?'':`<div class="l-track" role="group" aria-label="Stage">${[['i','Example'],['w','With help'],['y','Your turn']].map(([k,l],i)=>`<button data-g="${k}" ${w.stage===k?'aria-current="step"':''}><i>${i+1}</i>${l}</button>`).join('')}</div>`;
 let body='',btn='';const g=K.graph(s),nx=extra?-1:SK.slice(0,N).map((_,i)=>(s+i)%N).slice(1).find(i=>!w.done.includes(i))??-1,F=K.final(s,p),msg=w.msg?fb(w.msg[0],w.msg[1]):'';
 const inp=(id,cls,ro,val,lab)=>`<input type="text" id="${id}" class="${cls&&'l-'+cls}" ${ro?'readonly':''} aria-label="${lab}" autocomplete="off" inputmode="decimal" value="${esc(val)}">`;
 const state=id=>w.bad.includes(id)?'no':w.good.includes(id)?'ok':'';
 if(I||W||X){const cur=X?2:w.step,T=K.steps(s,p,(id,v,l)=>{if(!W)return `<b class="${K.result(s,p,id)?'l-res':''}">${v}</b>`;const own=w.own[id];return inp(id,own===undefined?state(id):own,own!==undefined,own==='given'?v:w.vals[id]||'',l)},W);
  body=T.map((x,i)=>`<section class="l-st ${!W?i<cur?i===cur-1?'l-now':'':'l-hid':i<cur?Object.keys(x[2]).some(k=>w.own[k]==='given')?'':'l-was':i===cur?'l-now':'l-later'}"><h2><span class="l-num">${i+1}</span><span>${x[0].replace(/half-/g,'half‑')}</span></h2>${W&&i>cur?x[1].replace(/<input/g,'<input disabled'):x[1]}</section>`).join('');
  if(K.happens&&K.happens(s))body=`<p class="l-happens">${K.happens(s)}</p>${I||X?K.count(s,p):''}`+body; /* the count sits under the question on a laptop and under this sentence on a phone (learn.css) */
  btn=X?ends():I?cur<2?`<button class="l-main" id="next">Next step${GO()}</button>`:`<button class="l-main" id="on">${quick?'Your turn':'Try one with help'}${GO()}</button>`:cur<2?'<button class="l-main" id="check">Check</button>':extra?'<button class="l-main" id="tc">Finish'+GO()+'</button>':'<button class="l-main" id="on">Your turn'+GO()+'</button>'}
 else{body=`<section class="l-st l-now l-solo${F.length>1?' l-duo':''}"><div class="l-work l-box">${F.map(([id,l,,un])=>`<span>${l}</span><span class="weq">=</span><span>${inp(id,w.res==='ok'?'ok':state(id),!!w.res,w.vals[id]||'',F.length>1?l:'Your answer')} ${un}</span>`).join('')}</div></section>`;
  btn=!w.res?'<button class="l-main" id="check">Check</button>':w.res==='ok'?(K.guided?'':'<button id="more">Another one</button>')+(nx>=0?`<button class="l-main" id="skill">Next: ${SK[nx]}${GO()}</button>`:(K.extra&&!w.slip?`<button id="extra">${SK[K.extra]}</button>`:'')+'<button class="l-main" id="tc">Finish'+GO()+'</button>'):w.lost[s]>=GOES?'<button class="l-main" id="stop">See the working'+GO()+'</button>':'<button class="l-main" id="on">Another with help'+GO()+'</button>'}
 const bar=`<div class="l-acts l-bar">${X?fb('','This lesson will be here another day. Something different will help more now.'):msg}${btn}</div>`,fig=`<svg id="fig" class="l-fig" role="img" aria-label="Graph of activity against time"></svg>`;
 $('#lrn').innerHTML=`${lead(X?'':K.guided?dots+'<button id="nts" class="l-link" aria-haspopup="dialog">Notes</button>':'<button id="nts" aria-haspopup="dialog">Notes</button>'+seg)}<div class="l-iwy${K.cls(s)}${g?' l-wide':''}"><div>${K.guided?`<p class="l-part"><b>${SK[s]}</b> ${stage}</p>`:''}<p class="l-q" data-check="question">${K.q(s,p).replace(/half-li/g,'half‑li')}</p>${K.count&&(I||X)?K.count(s,p):''}${track}</div><div class="l-stage">${g?`<div class="l-gr">${fig}<div>${body}</div></div>`:body}</div></div>${bar}`;
 if(g){let wd=0;new ResizeObserver(()=>{const e=$('#fig');if(e&&e.clientWidth!==wd){wd=e.clientWidth;graph2(p,X?2:I||W?w.step:w.res?2:0)}}).observe($('#fig'));wd=$('#fig').clientWidth;graph2(p,X?2:I||W?w.step:w.res?2:0)}     // drawn again when the calculator opens beside it
 const reset=o=>{Object.assign(w,{step:(o.stage||w.stage)==='i'?1:0,vals:{},own:{},bad:[],good:[],msg:null,miss:0,res:''},o);render(1)};
 const KEEP=['i','step','vals','own','bad','good','msg','miss','res'],save=()=>w.keep[w.k+w.stage]=JSON.stringify(KEEP.map(f=>f==='i'?w.i[w.k]:w[f]));
 const open=(k,g)=>{save();const old=w.keep[k+g];w.k=k;w.stage=g;if(old){JSON.parse(old).forEach((v,j)=>{if(j)w[KEEP[j]]=v;else w.i[k]=v});render(1)}else{w.i[k]++;reset({k,stage:g})}};
 document.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{if(+b.dataset.s!==w.k)open(+b.dataset.s,['i','w','y'].filter(g=>w.keep[b.dataset.s+g]).pop()||'i')});
 document.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{if(b.dataset.g!==w.stage)open(s,b.dataset.g)});
 bind(w);if($('#nts'))$('#nts').onclick=()=>note(section(run.star),1);
 const on=(q,f)=>$(q)&&($(q).onclick=f);
 on('#next',()=>{w.step++;render();$('#next,#on').focus({preventScroll:true})});
 on('#on',()=>{save();if(!I)w.i[s]++;if(!I&&!W)delete w.keep[s+'y'];const to=I?quick?'y':'w':W?'y':'w';delete w.keep[s+to];reset({stage:to})});
 on('#extra',()=>{save();reset({k:K.extra,stage:'w'})});on('#stop',()=>{S.planned=hook.stop();reset({stage:'x'})});
 on('#more',()=>{w.i[s]++;reset({})});on('#tc',()=>{save();hook.finish()});on('#skill',()=>{save();reset({k:nx,stage:'i'})});
 const read=k=>num(w.vals[k],K.unit(s,k,p)),blank=k=>!(w.vals[k]||'').trim();
 on('#check',()=>{
  if(!W){const none=F.find(f=>blank(f[0]));if(none){w.msg=['',F.length>1?'Fill in both boxes first.':'Type your answer first.'];render();$('#'+none[0]).focus();return}
   const odd=F.find(f=>isNaN(read(f[0]))),wrong=F.filter(f=>!K.near(s,f[0],read(f[0]),f[2],p));
   if(odd){w.msg=['no',K.why(s,odd[0],NaN,p,w.vals[odd[0]],1)];render();$('#'+odd[0]).focus();return}
   F.forEach(f=>w.vals[f[0]]=wrong.includes(f)?w.vals[f[0]]:read(f[0])+'');w.good=F.filter(f=>!wrong.includes(f)).map(f=>f[0]);w.bad=wrong.map(f=>f[0]);
   if(!wrong.length){w.res='ok';w.lost[s]=0;w.msg=['ok',K.right(s,p)];if(!w.done.includes(s)){w.done.push(s);if(w.done.length===N)w.msg[1]+=` All ${words[N]} done.`}}
   else{const k=wrong[0][0];w.res='no';w.slip=1;w.lost[s]=(w.lost[s]||0)+1;w.msg=['no',(K.both&&K.both(s,p)&&wrong.length>1&&!wrong.some(([id])=>K.final(s,p).some(x=>x[0]!==id&&x[2]===read(id)))?K.both(s,p):K.why(s,k,read(k),p,w.vals[k],1))+K.answer(s,p)]}
   render();($('#skill')||$('#on')||$('#stop')||$('#tc')).focus({preventScroll:true});return}
  const A=K.steps(s,p,()=>'',1)[w.step][2],ks=Object.keys(A),empty=ks.find(k=>blank(k)&&!w.own[k]);
  if(kind==='halflife'&&A.m&&A.h&&num(w.vals.m,null)===A.h&&read('h')===A.m){w.vals.m=A.m+'';w.vals.h=A.h+''}      // a product either way round
  const wrong=ks.filter(k=>!blank(k)&&!K.near(s,k,read(k),A[k],p));
  w.good=ks.filter(k=>!blank(k)&&!wrong.includes(k));w.bad=wrong;w.good.forEach(k=>w.vals[k]=String(read(k)));
  if(wrong.length){const k=wrong[0];w.miss++;w.msg=['no',K.why(s,k,read(k),p,w.vals[k])];
   if(w.miss>1){ks.forEach(k=>w.own[k]=w.good.includes(k)?'ok':'given');w.msg=['no',w.msg[1]+(ks.length-w.good.length>1?' The right numbers are filled in.':' The right number is filled in.')];w.bad=[];w.miss=0;w.step++}}
  else if(empty){w.msg=['','Fill in the empty box'+(ks.filter(blank).length>1?'es.':'.')];render();$('#'+empty).focus();return}
  else{ks.forEach(k=>w.own[k]='ok');w.msg=['ok',w.step?'All the steps are right.':''];if(!w.msg[1])w.msg=null;w.miss=0;w.step++}
  render();($(wrong.length&&w.bad.length?'#'+w.bad[0]:'.l-st.l-now input:not([readonly])')||$('#on')||$('#tc')||$('#check')).focus({preventScroll:true})})}
/** Where to go when a calculation lesson has stopped: the next thing in the student's plan, or the star's simulation and the topic's other stars. */
function ends(){const l=D.sims[run.star];return S.planned?`<a class="l-main" href="#plan">Back to your plan${GO()}</a>`:`<a href="#topic/${Stu.by[run.star].t}">Another star</a><a class="l-main" href="../lightkeeper/sims/${D.lab}?route=${LK_ROUTE}#sim=${l[0]}&mode=explore&from=${run.star}">${l[1]} simulation${GO()}</a>`}
function bind(w){document.querySelectorAll('#lrn input[type=text]').forEach(e=>{e.oninput=()=>{w.vals[e.id]=e.value;save()};e.onkeydown=k=>{if(k.key==='Enter'){k.preventDefault();($('#check')||$('#lrn button.l-main'))?.click()}}})}
function axes(o){const W=o.el.clientWidth||500,H=Math.max(280,Math.min(400,Math.round(W*.8),innerHeight-(innerHeight<696?360:394)-(innerWidth>760&&innerWidth<1081?32:0))),L=o.ny<100?62:74,R=38,TT=16,B=62,x=t=>L+(W-L-R)*t/o.tx,y=n=>TT+(H-TT-B)*(1-n/o.ny);let s='';
 for(let n=0;n<=o.ny;n+=o.dy/2)s+=`<line x1="${L}" x2="${W-R}" y1="${y(n)}" y2="${y(n)}" stroke="${n%o.dy?'var(--lt-line)':'var(--lab-grid)'}"/>`+(n%o.dy?'':`<text class="g-num" x="${L-13}" y="${y(n)+5}" text-anchor="end">${n}</text>`);
 for(let t=0;t<=o.tx;t+=o.dt/2)s+=`<line x1="${x(t)}" x2="${x(t)}" y1="${TT}" y2="${H-B}" stroke="${t%o.dt?'var(--lt-line)':'var(--lab-grid)'}"/>`+(t%o.dt?'':`<text class="g-num" x="${x(t)}" y="${H-B+26}" text-anchor="middle">${t}</text>`);
 s+=`<path class="g-ax" d="M${L} ${TT}V${H-B}H${W-R}" fill="none" stroke="var(--lt-ink)" stroke-width="2.5"/><text class="g-title" x="${(L+W-R)/2}" y="${H-7}" text-anchor="middle">${o.xt}</text><text class="g-title" transform="translate(18 ${(TT+H-B)/2}) rotate(-90)" text-anchor="middle">${o.yt}</text>`;
 o.el.setAttribute('viewBox',`0 0 ${W} ${H}`);o.el.setAttribute('height',H);return{s,x,y,W,H,L,R,TT,B}}
function graph2(o,show){const el=$('#fig');if(!el)return;const[A,h,X,u]=o,dy={80:20,400:100,60:10,200:50,120:20}[A],dt={12:2,20:5,60:10,8:2,40:10,24:4}[X],g=axes({el,tx:X,ny:A,dy,dt,xt:`Time (${u==='s'?'seconds':u})`,yt:'Activity (Bq)'}),{x,y}=g,f=t=>A*.5**(t/h);
 let d=[];for(let i=0;i<=80;i++)d.push(x(X*i/80)+' '+y(f(X*i/80)));
 let s=g.s+`<path d="M${d.join('L')}" fill="none" stroke="var(--lt-main)" stroke-width="3"/>`;
 const D='fill="none" stroke="var(--lt-ink)" stroke-width="3" stroke-dasharray="7 5"';show=show===true?2:+show;if(show)s+=`<path d="M${x(0)} ${y(A/2)}H${x(show>1?h:X)}${show>1?`V${y(0)}`:''}" ${D}/><circle cx="${x(0)}" cy="${y(A/2)}" r="6" fill="var(--lt-ink)"/>`;
 el.innerHTML=s}

/* ---------- write what you remember ---------- */
function dial(left,all){const n=30,on=Math.ceil(n*left/all);return`<svg class="l-dial" viewBox="0 0 66 66" role="timer" aria-label="${clock(left)} left">${Array.from({length:n},(_,i)=>{const a=(i/n*360-90)*Math.PI/180,c=Math.cos(a),s=Math.sin(a);return`<path d="M${33+26*c} ${33+26*s}L${33+31*c} ${33+31*s}" stroke="${i<on?'var(--lt-main)':'var(--lt-line)'}" stroke-width="2.500"/>`}).join('')}<text x="33" y="39" text-anchor="middle">${clock(left)}</text></svg>`}
/* a topic whose words are all in notes/<topic>.js has no short notes: its points stand in for them */
const facts=(i,miss)=>[...new Set(D.points[i].map(p=>p[0]))].map(g=>`<p><b>${g}</b>${D.points[i].map((p,k)=>p[0]!==g?'':`<br>${miss.includes(k)?`<mark>${p[1]}</mark>`:p[1]}`).join('')}</p>`).join('');
const words9=(i,miss=[])=>{if(!D.notes)return facts(i,miss);let t=D.notes[i].map(x=>`<p>${x.replace(/half-l/g,'half‑l').replace(/(\d) Bq/g,"$1&nbsp;Bq").replace(/5 minutes/g,'5&nbsp;minutes')}</p>`).join('');miss.forEach(k=>{const p=D.points[i][k][2].replace(/half-l/g,'half‑l');t=t.replace(p,()=>`<mark>${p}</mark>`)});return t};
const clock=t=>`${Math.floor(Math.max(0,t)/60)}:${String(Math.max(0,t)%60).padStart(2,'0')}`;
function countdown(r,secs,end){if(!r.until)r.until=Date.now()+secs*1000;const f=()=>{const n=Math.ceil((r.until-Date.now())/1000),e=$('#time');if(!e)return clearInterval(tick);e.innerHTML=dial(Math.max(0,n),secs);if(n<=0){clearInterval(tick);end()}};tick=setInterval(f,250);f()}
function blurt(r,i,k){const map=k==='map',P=D.points[i],G=[...new Set(P.map(p=>p[0]))],n=()=>P.filter((_,j)=>r.ticks[j]).length,own=r.text.trim()&&!r.paper;
 const head=x=>map?`<div class="l-top"><h1>${D.map[i][0]}</h1>${x||''}</div>`:lead(x);
 const leave=()=>{if(map){S.write=null;render();$(`[data-n="${i}"]`).focus({preventScroll:true})}else hook.finish()},out=map?'Back to topic notes':'Finish'+GO();
 if(r.stage==='write'){
  $('#lrn').innerHTML=head(`<div class="l-r l-tm"><span id="tl">Up to 3 minutes</span>${r.paper?'':'<span id="time"></span>'}</div>`)+`<div class="l-one"><div class="l-ask"><p class="l-q" data-check="question">Write down everything you can remember.</p><div class="l-seg" role="group" aria-label="Where to write"><button id="here" aria-pressed="${!r.paper}">Write here</button><button id="paper" aria-pressed="${r.paper}">On paper</button></div></div>${r.paper?'<div class="l-paper l-big"><span id="time"></span></div>':`<div class="l-pad"><textarea id="txt" class="l-sheet" aria-label="What you remember">${esc(r.text)}</textarea></div>`}<div class="l-acts" style="justify-content:space-between"><button class="l-quiet" id="none" ${r.paper?'disabled':''}>I can’t remember any</button><button class="l-main" id="cmp">I’m done${GO()}</button></div></div>`;
  const b=$('#cmp'),t=$('#txt'),z=$('#none'),set=()=>{b.disabled=!r.paper&&!r.text.trim();z.disabled=r.paper||!!r.text.trim()};set();
  if(t)t.oninput=()=>{r.text=t.value;set();save()};
  z.onclick=()=>{r.text='';r.ticks={};r.stage='missed';render(1)};
  $('#here').onclick=()=>{r.paper=false;render(1)};$('#paper').onclick=()=>{r.paper=true;render();$('#paper').focus()};
  b.onclick=()=>{r.stage='tick';render(1)};countdown(r,180,()=>{$('#tl').textContent='Time’s up'})}
 else if(r.stage==='tick'){
  const go2=()=>n()<P.length?'See what you missed'+GO():out;
  $('#lrn').innerHTML=head()+`<div class="l-cmp${own?'':' l-solo'}${lots(i)}">${own?`<section><h2>You wrote</h2><div class="l-ownw"><p class="l-own" tabindex="0">${esc(r.text.trim())}</p><button id="down" hidden aria-label="Show the rest"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"/></svg></button></div></section>`:''}<section><p class="l-q" data-check="question">Which of these did you write?</p><div class="l-three">${G.map(g=>`<div><p class="l-grp">${g}</p>${P.map((p,j)=>p[0]!==g?'':`<label class="l-pt"><input type="checkbox" data-i="${j}" ${r.ticks[j]?'checked':''}><span>${p[1]}</span></label>`).join('')}</div>`).join('')}</div></section></div><div class="l-acts l-end"><b id="n9">${n()} of ${P.length}</b><button class="l-main" id="see">${go2()}</button></div>`;
  document.querySelectorAll('[data-i]').forEach(e=>e.onchange=()=>{r.ticks[e.dataset.i]=e.checked;save();$('#n9').textContent=`${n()} of ${P.length}`;$('#see').innerHTML=go2()});
  const o=$('.l-own'),m=$('#down');if(o){const f=()=>{const h=o.scrollTop+o.clientHeight>=o.scrollHeight-4;if(h&&document.activeElement===m)o.focus({preventScroll:true});m.hidden=h};o.onscroll=f;f();m.onclick=()=>o.scrollBy({top:o.clientHeight-54,behavior:'smooth'})}
  $('#see').onclick=()=>{if(window.LK_PART_DONE)LK_PART_DONE('blurt');/* a rocket part (lightkeeper/rocket-parts.js) */if(n()<P.length){r.stage='missed';render(1)}else leave()}}
 else{const miss=P.map((_,j)=>j).filter(j=>!r.ticks[j]),wide=D.notes?lots(i):' l-lots';
  $('#lrn').innerHTML=head()+`<div class="l-nts${wide}">${wide&&`<p class="l-ms1"><mark>You missed</mark> <b>${miss.length} of ${P.length}</b></p>`}<div>${words9(i,miss)}</div>${wide?'':`<div class="l-nf l-ms"><h2>You missed</h2>${G.filter(g=>miss.some(j=>P[j][0]===g)).map(g=>`<div><b>${g}</b><ul>${miss.filter(j=>P[j][0]===g).map(j=>`<li>${P[j][1]}</li>`).join('')}</ul></div>`).join('')}</div>`}</div><div class="l-acts l-end"><button id="redo">Write it again</button><button class="l-main" id="out">${out}</button></div>`;
  $('#redo').onclick=()=>{const N=newBlurt();if(map)S.write=Object.assign(N,{i});else S.blurt=N;render(1)};$('#out').onclick=leave}}

/* ---------- flashcards ---------- */
const isLong=c=>Array.isArray(c[3]);
const mk=(n,all)=>`${n} of ${all} marks${n<all-1?': this card comes back':''}`;
// one deck; r is where the student is in it, foot is an extra button once the deck is finished
function deck(r,D,head,foot,after){if(!r.q){r.q=D.map((_,i)=>i);r.no=[];r.back=false;r.seen={};r.m={}}
 let h='';
 if(!r.q.length){const S1=D.map((_,i)=>i).filter(i=>!isLong(D[i])),L1=D.map((_,i)=>i).filter(i=>isLong(D[i]));
  h=`<div class="l-one"><ul class="l-sum">${S1.length?`<li><span>Right first time</span><b>${S1.filter(i=>!r.no.includes(i)).length} of ${S1.length}</b></li>`:''}${S1.filter(i=>r.no.includes(i)).map(i=>`<li><span>${D[i][1]}</span><b>Needed another go</b></li>`).join('')}${L1.map(i=>`<li><span>${D[i][1]}</span><b>${r.m[i]} of ${D[i][3].length} marks first time</b></li>`).join('')}</ul><div class="l-acts l-end"><button id="again">Start again</button>${foot||''}</div></div>`}
 else{const c=D[r.q[0]],long=isLong(c),n=long?c[3].filter((_,i)=>r.seen[i]).length:0;
  const front=long?`<p class="l-q" style="margin:0 0 6px" data-check="question">${c[2]}</p><p class="l-say">${r.back?'Tick each point you made.':'Say your answer or write it down.'}</p>`:`<p class="l-word" data-check="question">${c[1]}</p>`;
  h=`<p class="l-left">${r.q.length} card${r.q.length>1?'s':''} left</p><div class="l-card${long?' l-long':''}${r.q.length<2?' l-last':''}"><div class="l-face">${!r.back?front:long?`${front}<div>${c[3].map((p,i)=>`<label class="l-pt"><input type="checkbox" data-i="${i}" ${r.seen[i]?'checked':''}><span>${p}</span></label>`).join('')}</div>`:`${front}<p class="l-def">${c[2]}</p>${c[4]?`<p class="l-eg">For example: ${c[4]}</p>`:''}${c[3]?`<p class="l-lose"><b>Doesn’t score:</b> ${c[3]}</p>`:''}`}</div><div class="l-acts">${!r.back?'<button class="l-main" id="turn">Turn over</button>':long?`<button class="l-main" id="done">Next${GO()}</button><b id="n">${mk(n,c[3].length)}</b>`:'<button id="no">'+MK.no+'Not yet</button><button id="yes">'+MK.ok+'Got it</button>'}</div></div>`}
 $('#lrn').innerHTML=head+h;
 document.querySelectorAll('[data-i]').forEach(e=>e.onchange=()=>{r.seen[e.dataset.i]=e.checked;$('#n').textContent=mk(Object.values(r.seen).filter(Boolean).length,D[r.q[0]][3].length)});
 const on=(id,fn)=>$(id)&&($(id).onclick=fn),next=ok=>{const i=r.q.shift();if(!ok){r.q.push(i);if(!r.no.includes(i))r.no.push(i)}r.back=false;r.seen={};render(1)},pts=()=>Object.values(r.seen).filter(Boolean).length;
 on('#turn',()=>{r.back=true;render(1);$('#lrn .l-card .l-acts button').focus({preventScroll:true})});on('#yes',()=>next(true));on('#no',()=>next(false));
 on('#done',()=>{const i=r.q[0];if(r.m[i]===undefined)r.m[i]=pts();next(pts()>=D[i][3].length-1)});on('#again',()=>{r.q=null;render(1)});on('#after',after)}
/** The quiz offered after flashcards and notes (John, 24 Dec: an offer, never a step), on what the student missed most or, with nothing missed, what is furthest from finished.
    secs = the section of each card or fact missed. Stu.offer picks the check or quick check. The notes and cards themselves count for nothing. */
function quizOf(secs){const n={},L=Stu.life();secs.forEach(i=>{const s=D.ready[i];if(Stu.by[s])n[s]=(n[s]||0)+1});
 const l=Object.keys(n).sort((a,b)=>n[b]-n[a]);return Stu.offer(l)||Stu.offer(D.ready.filter(s=>Stu.by[s]&&!n[s]).sort((a,b)=>L[a].stage-L[b].stage))}
const quizBtn=(o,cls='l-main')=>o?`<button class="${cls}" id="quiz">${esc(o.btn)}${cls?GO():''}</button>`:'';
const quizGo=o=>{const b=$('#quiz');if(b)b.onclick=()=>{if(o.href)location.href=o.href;else Run.start(o.run)}};
const flash=()=>{const M=window.MIND_MAPS?.[S.t],N=window.COSMOS_TOPIC_NOTES?.[S.t];let q=null;
 Flash.draw(S.flash=S.flash||{},{topic:S.t,M,stars:D.ready,cards:D.cards,long:D.long,defs:new Set(N.sections.flatMap(x=>(x.definitions||[]).map(d=>d.q))),only:new Set(N.sections.filter(x=>x.only).map(x=>x.star)),head:mapTop,MK,go:GO,wire:views,quiz:l=>quizBtn(q=quizOf(l),''),quizGo:()=>q&&quizGo(q)})};
function cards(){if(window.MIND_MAPS?.[S.t])return flash();const r=S.cards,set=r.set?D.long:D.cards,l=quizOf((r[r.set].no||[]).map(i=>set[i][0]));
 deck(r[r.set],set,`<div class="l-top"><h1 tabindex="-1">Flashcards<span>${topicLink()}</span></h1><div class="l-seg" role="group" aria-label="Cards">${['Short questions','Longer questions'].map((x,i)=>`<button data-s="${i}" aria-pressed="${i===r.set}">${x}</button>`).join('')}</div></div>`,quizBtn(l));quizGo(l);
 document.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{r.set=+b.dataset.s;render(1)})}

/* ---------- topic notes ---------- */
/* Full notes, when the topic has them (notes/<topic>.js, one section for each star): definitions, formulas, common mistakes, notes with diagrams, a worked example and a practical. The notes page and the flashcards read the same file */
const fullNotes=i=>window.COSMOS_TOPIC_NOTES?.[S.t??Stu.by[run.star].t]?.sections.find(x=>x.star===D.ready[i]);
const forMe=x=>!x.only||x.only===LK_ROUTE;
function full(n){const part=(h,l,f,c)=>l?.length?`<section class="l-${c}"><h2>${h}</h2>${l.map(f).join('')}</section>`:'',figs=k=>(n.diagrams||[]).filter(g=>forMe(g)&&g.after===k).map(g=>`<figure role="img" aria-label="${esc(g.alt)}">${g.svg}${g.label?`<figcaption>${g.label}</figcaption>`:''}</figure>`).join('');
 const defs=part('Definitions',n.definitions?.filter(forMe),d=>`<p><b>${d.term}</b><br>${d.text}${d.eg?`<span class="l-eg">For example: ${d.eg}</span>`:''}</p>`,'fd'),eqs=part(n.formulas?.length>1?'Formulas':'Formula',n.formulas?.filter(forMe),f=>`<p class="l-fe">${f.eq}</p>${f.where?`<p class="l-fw">${f.where}</p>`:''}`,'ff'),
  no=part('Common mistakes',n.mistakes?.filter(forMe),m=>`<div class="l-fm"><p>${MK.no}<span>${m.wrong}</span></p><p>${MK.ok}<span>${m.right}</span></p></div>`,'fx'),
  ex=part('Example',n.example?[n.example]:[],x=>`<p>${x.ask}</p>${x.eq?`<p>${x.eq}</p>`:''}<div class="l-work">${x.lines.map(([a,b])=>`<span>${a}</span><span class="weq">=</span><span>${b}</span>`).join('')}</div>${x.end?`<p>${x.end}</p>`:''}`,'fq'),
  pr=part('Practical',n.practical?[n.practical]:[],x=>`<p><b>${x.title.replace(/^Practical: (.)/,(_,c)=>c.toUpperCase())}</b></p>${x.svg?`<figure role="img" aria-label="${esc(x.alt)}">${x.svg}</figure>`:''}<ol>${x.steps.map(t=>`<li>${t}</li>`).join('')}</ol>${x.variables?`<p>${x.variables.map(([a,b])=>`<b>${a}:</b> ${b}`).join('<br>')}</p>`:''}${x.results?`<table class="tn-t"><tr><th>Result</th><th>Meaning</th></tr>${x.results.map(([a,b])=>`<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</table>`:''}`,'fr'),
  w=n.notes.findIndex(x=>x.html.includes('tn-dec')),txt=(x,k)=>(forMe(x)?`<div class="l-fp">${x.html}</div>`:'')+figs(k+1);      // the table of decays is as wide as the pop-up
 return`${w<0?'':`<div class="l-fw1">${n.notes.slice(0,w+1).map(txt).join('')}</div>`}<div class="l-fn"><div>${defs+eqs+no}</div><div>${figs(0)}${n.notes.map((x,k)=>k>w?txt(x,k):'').join('')}${ex+pr}</div></div>`}
function note(i,only){const F=fullNotes(i),d=$('#note'),of=Stu.by[D.ready[i]]&&!only?Stu.offer([D.ready[i]]):null,nx=(i+1)%D.map.length;
 d.innerHTML=`<div class="l-nbox"><h1 id="nt">${D.map[i][0]}</h1>${F?`<div class="l-body l-full" tabindex="0">${full(F)}</div>`:`<div class="l-body${D.beside[i]?' l-eq':''}${lots(i)}"><div>${words9(i)}</div>${D.beside[i]||''}</div>`}<div class="l-acts">${only?'':`<button id="nn" aria-label="Next: ${D.map[nx][0]}">Next<span>: ${D.map[nx][0]}</span></button><button class="l-main" id="nw">Write what you remember${GO()}</button>`}${of?'<button id="quiz">'+(Stu.life()[D.ready[i]].quick?'Quick check':'Check')+'</button>':''}<button class="l-done" id="nd">Done</button></div></div>`;
 d.classList.toggle('l-wide',!!F);if(!d.open)d.showModal();if(F)level();$('#nd').onclick=()=>d.close();d.onclick=e=>{if(e.target===d)d.close()};
 d.onclose=()=>{const b=only?$('#nts'):document.querySelector(`[data-n="${i}"]`);b&&b.focus({preventScroll:true})};
 if(only){$('#nd').focus({preventScroll:true});return}
 if(of){quizGo(of);const go=$('#quiz').onclick;$('#quiz').onclick=()=>{d.onclose=null;d.close();go()}}
 $('#nn').onclick=()=>note(nx);$('#nn').focus({preventScroll:true});
 $('#nw').onclick=()=>{d.onclose=null;d.close();S.write=Object.assign(newBlurt(),{i});render(1)}}
/* the whole topic's notes on one page (#notes/<topic>/all), drawn by notes/notes-page.js */
const onePage=()=>/^#notes\/\d\/all$/.test(location.hash);
function whole(){$('#lrn').innerHTML=mapTop('')+'<style>@page{size:A4;margin:9mm 11mm}</style><div class="l-whole"></div>';NotesPage.into($('.l-whole'),S.t,LK_ROUTE);views()}
const mapTop=right=>`<div class="l-top"><h1 tabindex="-1">${here==='cards'?'Flashcards':'Topic notes'}<span>${topicLink()}</span></h1><div class="l-side">${right}<div class="l-seg" role="group" aria-label="View">${[[0,'Overview'],...(window.COSMOS_TOPIC_NOTES?.[S.t]?[['all','Full notes']]:[]),window.MIND_MAPS?.[S.t]?['cards','Flashcards']:[1,'From memory']].map(([m,w])=>`<button data-m="${m}" aria-pressed="${m===(here==='cards'?'cards':onePage()?'all':S.map.mode)}">${w}</button>`).join('')}</div></div></div>`;
const at=q=>{const e=$(q);if(!e)return;e.focus({preventScroll:true});const b=e.getBoundingClientRect();if(b.top<70||b.bottom>innerHeight-8)e.scrollIntoView({block:'center'})};
const views=()=>{const mode=n=>{if(n==='all'||n==='cards'){location.hash=n==='all'?`notes/${S.t}/all`:'cards/'+S.t;return}S.map.mode=n;if(onePage()||here==='cards'){S.write=null;location.hash='notes/'+S.t;return}render();scrollTo(0,0);$(`[data-m="${n}"]`).focus({preventScroll:true})};document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>mode(/^\d/.test(b.dataset.m)?+b.dataset.m:b.dataset.m));if($('#try'))$('#try').onclick=()=>mode(window.MIND_MAPS?.[S.t]?'cards':1)};
/** The notes of one idea in the panel beside the mind map: the pop-up's words and buttons, in one column. */
function beside(star,e){const i=D.ready.indexOf(star),F=fullNotes(i),of=Stu.by[star]?Stu.offer([star]):null;
 e.innerHTML=`<div class="l-nbox"><div class="mm-h"><h2>${D.map[i][0]}</h2>${of?'<button id="quiz">'+(Stu.life()[star].quick?'Quick check':'Check')+'</button>':''}</div><div class="l-body l-full" tabindex="0">${F?full(F):words9(i)}</div><div class="l-acts"><button class="l-main" id="nw">Write what you remember${GO()}</button></div></div>`;
 // an equation never breaks over a line, so one too long for the panel is made smaller
 e.querySelectorAll('.l-fe,.l-work').forEach(q=>{const w=q.clientWidth,s=q.scrollWidth;if(s>w)q.style.fontSize=Math.floor(parseFloat(getComputedStyle(q).fontSize)*w/s*10-1)/10+'px'});
 // a table that would have to split a word is stacked instead: one row under another
 e.querySelectorAll('.tn-t:not(.tn-dec)').forEach(t=>{if(t.scrollWidth<=t.parentElement.clientWidth&&t.offsetWidth<=t.parentElement.clientWidth)return;const h=[...t.rows[0].cells].map(c=>c.textContent);[...t.rows].forEach(r=>[...r.cells].forEach((c,i)=>{if(i&&h[i])c.dataset.h=h[i]}));t.classList.add('tn-stk')});
 if(of)quizGo(of);$('#nw').onclick=()=>{S.write=Object.assign(newBlurt(),{i});render(1)}}
function map(){if(onePage()&&window.COSMOS_TOPIC_NOTES?.[S.t])return whole();if(S.write)return blurt(S.write,S.write.i,'map');if(S.map.mode===1)return recall();
 const M=window.MIND_MAPS?.[S.t];
 if(M){const o={stars:D.ready,i:x=>D.ready.indexOf(x),art:D.art,first:D.ready[0],kept:S.map.kept,keep:s=>S.map.kept=s,fill:beside,button:`<button class="l-main" id="try">Flashcards${GO()}</button>`};$('#lrn').innerHTML=mapTop('')+MindMap.html(M,o);document.querySelectorAll('.mm-list [data-n]').forEach(b=>b.onclick=()=>note(+b.dataset.n));views();return MindMap.live(M,o)}
 const br=(b,i)=>`<section class="l-br l-op"><h2><button data-n="${i}" aria-haspopup="dialog">${b[0].replace('half-','half‑')}<svg class="l-go" viewBox="0 0 9 15" aria-hidden="true"><path d="M2 2l5 5.500-5 5.500"/></svg></button></h2>${b.slice(1).map(f=>`<div class="l-row"><b>${f[0]}</b><span class="l-f">${f[1]}</span></div>`).join('')}</section>`;
 $('#lrn').innerHTML=mapTop('')+`<div class="l-mm"><svg aria-hidden="true"></svg><div class="l-col">${D.map.slice(0,D.left).map(br).join('')}</div><div class="l-hub"><img src="${D.art}" alt="" width="136" height="129"><span>${Stu.TOPICS[S.t]}</span></div><div class="l-col">${D.map.slice(D.left).map((b,i)=>br(b,i+D.left)).join('')}<div class="l-go2"><button class="l-main" id="try">Try from memory${GO()}</button></div></div></div>`;
 const m=$('.l-mm').getBoundingClientRect(),h=$('.l-hub img').getBoundingClientRect(),cx=h.left+h.width/2-m.left,cy=h.top+h.height/2-m.top;
 $('.l-mm>svg').innerHTML=[...document.querySelectorAll('.l-br')].map((e,i)=>{const b=e.getBoundingClientRect(),L=i<D.left,k=L?-1:1,X=(L?b.right:b.left)-m.left,y=(b.top+b.bottom)/2-m.top,ey=cy+(y-cy)*.13,ex=cx+k*(D.square?h.width/2+7:Math.sqrt(Math.max(0,61*61-(ey-cy)**2))),q=Math.abs(X-ex)/2;return`<path d="M${ex} ${ey}C${ex+k*q} ${ey} ${X-k*q} ${y} ${X} ${y}" fill="none" stroke="var(--lt-main)" stroke-width="2.500"/><circle cx="${X}" cy="${y}" r="5" fill="var(--lt-main)"/>`}).join('');
 document.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>note(+b.dataset.n));views()}
/** From memory: each fact is covered until it is pressed, then marked with a tick or a cross. */
function recall(){const r=S.map,all=D.map.flatMap((b,i)=>b.slice(1).map((_,j)=>i+'-'+j)),done=all.filter(k=>r.marks[k]),miss=all.filter(k=>r.marks[k]==='no'),over=done.length===all.length,nxt=all.find(k=>!r.open[k]),ql=quizOf(miss.map(k=>+k.split('-')[0]));
 const row=(f,k)=>r.open[k]?`<div class="l-fact${f[1].replace(/&\w+;/g,' ').length>44?' l-tall':''}"><p><b>${f[0]}</b> ${f[1]}</p>${['no','ok'].map(v=>`<button data-v="${k}:${v}" aria-pressed="${r.marks[k]===v}" aria-label="${v==='ok'?'Got it':'Not yet'}" title="${v==='ok'?'Got it':'Not yet'}">${MK[v]}</button>`).join('')}</div>`:`<button class="l-cov${f[1].replace(/&\w+;/g,' ').length>44?' l-tall':''}${k===nxt?' l-nx':''}" data-k="${k}"><b>${f[0]}</b><i>Show</i></button>`;
 const part=(b,i)=>{const F=b.slice(1),M=F.map((_,j)=>r.marks[i+'-'+j]);return`<section><h2>${b[0].replace('half-','half‑')}<span${M.every(Boolean)?'':' style="visibility:hidden"'}>${M.filter(x=>x==='ok').length} of ${F.length}</span></h2>${F.map((f,j)=>row(f,i+'-'+j)).join('')}</section>`};
 $('#lrn').innerHTML=mapTop(over?`<b>${all.length-miss.length} of ${all.length}</b><button id="again">${miss.length?`Go again on ${miss.length}`:'Start again'}</button>${quizBtn(ql)}`:`<b>${all.length-done.length} left</b>`)+`<div class="l-mem">${D.thirds.map((c,k)=>`<div>${D.map.slice(c,D.thirds[k+1]).map((b,i)=>part(b,c+i)).join('')}</div>`).join('')}</div>`;views();
 document.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{r.open[b.dataset.k]=1;render();at(`[data-v="${b.dataset.k}:ok"]`)});
 document.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{const[k,v]=b.dataset.v.split(':');r.marks[k]=v;render();const nx=all.slice(all.indexOf(k)).concat(all).find(x=>!r.open[x]);at(nx?`[data-k="${nx}"]`:$('#again')?'#again':`[data-v="${k}:${v}"]`)});
 quizGo(ql);if($('#again'))$('#again').onclick=()=>{(miss.length?miss:all).forEach(k=>{delete r.marks[k];delete r.open[k]});render();at('[data-k]')}}

/* ---------- drawing ---------- */
/* the example and the practical go under whichever side is shorter, so a section needs little or no scrolling */
function level(){if(innerWidth<761)return;const[L,R]=$('.l-fn').children,bottom=e=>e.lastElementChild?e.lastElementChild.getBoundingClientRect().bottom:0;[...R.querySelectorAll('.l-fq,.l-fr')].forEach(e=>{R.removeChild(e);const l=bottom(L),r=bottom(R);(l<r?L:R).append(e)})}
/* the flashcards take their definitions from the full notes, so the words are the same in both places */
function shared(t){const N=window.COSMOS_TOPIC_NOTES?.[t],T=COSMOS_NOTES[t];if(!N||!T||T.merged)return;T.merged=1;
 N.sections.forEach(x=>{const i=T.ready.indexOf(x.star);if(i<0)return;if(!T.map[i][0])T.map[i][0]=x.name.replace(/\S+ = \S+/g,q=>q.replace(/ /g,'\u00a0'));(x.definitions||[]).filter(d=>d.q&&!T.together.includes(d.id)).forEach(d=>{const c=[i,d.q,d.text,d.not||'',d.eg||''],k=T.cards.findIndex(o=>o[1]===d.q);
if(k>=0)T.cards.splice(k,1);const own=T.lessons===false?new Set(x.definitions.map(o=>o.q)):null,n=T.cards.findIndex(o=>o[0]>i||own&&o[0]===i&&!own.has(o[1]));      // a topic with no lessons asks what a word means before it uses it
T.cards.splice(n<0?T.cards.length:n,0,c)})})}
function page(k,t){run=null;shared(t);D=COSMOS_NOTES[t];here=k;S=pages[t]=pages[t]||{t,cards:{set:0,0:{},1:{}},map:{mode:0,open:{},marks:{}},write:null};return frame()}
const topicLink=()=>`<a href="#topic/${S.t}">${Stu.TOPICS[S.t]}</a>`;
function render(focus){clearInterval(tick);({run:lesson,notes:map,cards})[here]();
 if(focus===1){scrollTo(0,0);const f=$('#lrn input[type=text],#lrn textarea');innerWidth>860&&(here!=='notes'||S.write)&&(f||$('#lrn .l-main')||$('#lrn .l-acts button')||$('#lrn button'))?.focus({preventScroll:true})}}
let wide=innerWidth;
function resized(){if(innerWidth===wide||!$('#lrn'))return;wide=innerWidth;if($('.mm'))return;      // the mind map fits itself
 if(here==='notes'?!S.write:here==='run'&&D.calc[run.star]&&!S.notes)render()}
addEventListener('resize',()=>{if(here!=='run')resized()});
addEventListener('focusin',e=>{const t=e.target;t.matches('.lrn input[type=text]')&&!t.readOnly&&t.select()});
addEventListener('pointerdown',()=>document.documentElement.classList.add('mouse'),true);addEventListener('keydown',()=>document.documentElement.classList.remove('mouse'),true);
/* A Learn finished in a lab is a finished lesson here too. The labs add {id, star, t} to lk-learned (docs/hub.md, "Finished lessons"), a list with no names
   in it, so what was already there when this student was chosen belongs to whoever was here before. */
function fromLabs(){const get=(k,d)=>{try{return JSON.parse(LK_JOIN(localStorage.getItem(k)))||d}catch(e){return d}},l=get('lk-learned',[]),o=get('cs-learned-who',{}),mine=Stu.mine.learned;let more=0;
if(o.who!==Stu.id){try{localStorage.setItem('cs-learned-who',JSON.stringify({who:Stu.id,had:l.map(x=>x.id)}))}catch(e){}return}
l.forEach(x=>{if(!o.had.includes(x.id)&&Stu.by[x.star]&&x.t>(mine[x.star]||0)){mine[x.star]=x.t;more=1;if(window.Plan)Plan.after({type:'learn',star:x.star,t:x.t})}});if(more)Stu.save();return more}
/* once the planner is there too, so that a session's Learn step is ticked; and straight away if the lab is open in another tab */
addEventListener('DOMContentLoaded',fromLabs);
addEventListener('storage',e=>{if(e.key==='lk-learned'&&fromLabs()&&!Run.now()&&!$('.veil,.menu'))Pages.draw()});
/* These key ideas are learned in their lab (John, 24 Dec: one place to learn); the address of its Learn, or null for a lesson that is still here. */
const lab=s=>/^S5[35]$/.test(s)&&Stu.lab(s)?Stu.lab(s).url.replace('mode=explore','mode=learn'):null;
return{has,lab,steps,begin,frame,show,page,open:()=>render(1)}})();
