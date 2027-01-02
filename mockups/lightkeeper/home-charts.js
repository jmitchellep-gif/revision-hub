/* Shared charts, "At a glance" items, the "Needs you" list and the Vega guide for Home (home-7.html, home-plain.html).
   Needs home.js first. Colours from tokens.css only. */
window.HKC=(function(){
const {ic,esc}=HK;
const short=n=>n.replace(/ \(.*\)/,"").replace("Doppler, reflection and refraction","Doppler and refraction");
/* galaxy: one ring segment per topic, filled by the share of its stars lit */
function galaxyRing(){const W=150,c=W/2,R=60,r=44,tot=HK.S.length,gap=.025;let a0=-Math.PI/2,out="";
 const arc=(a,b,R1,R2)=>{const p=(rr,t)=>`${(c+rr*Math.cos(t)).toFixed(1)} ${(c+rr*Math.sin(t)).toFixed(1)}`,lg=b-a>Math.PI?1:0;return `M${p(R1,a)}A${R1} ${R1} 0 ${lg} 1 ${p(R1,b)}L${p(R2,b)}A${R2} ${R2} 0 ${lg} 0 ${p(R2,a)}Z`};
 HK.TOPICS.forEach(t=>{const span=2*Math.PI*t.total/tot,a=a0+gap,b=a0+span-gap,f=a+(b-a)*t.lit/t.total;
  out+=`<g data-hk="topic" data-t="${t.i}" style="cursor:pointer"><title>${esc(t.short)}: ${t.fog?"not started":t.lit+" of "+t.total+" "+HK.W("lit")}</title><path d="${arc(a,b,R,r)}" fill="rgba(255,255,255,.09)"/>${t.lit?`<path d="${arc(a,f,R,r)}" style="fill:${HK.story?t.hue:"var(--info)"}"/>`:""}</g>`;a0+=span});
 return `<svg viewBox="0 0 ${W} ${W}" role="img" aria-label="${HK.lit} of ${HK.S.length} ${HK.W("stars")} ${HK.W("lit")}">${out}<text x="${c}" y="${c+2}" text-anchor="middle" style="fill:var(--ink);font:800 30px var(--font-head)">${HK.lit}</text><text x="${c}" y="${c+20}" text-anchor="middle" style="fill:var(--dim);font-size:12px">of ${HK.S.length} ${HK.W("lit")}</text></svg>`}
/* week ring */
function weekRing(){const v=HK.weekNow(),W=110,c=W/2,r=42,C=2*Math.PI*r;return `<svg viewBox="0 0 ${W} ${W}" role="img" aria-label="${v} of 3 reviews this week"><circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="10"/><circle cx="${c}" cy="${c}" r="${r}" fill="none" style="stroke:var(--done)" stroke-width="10" stroke-linecap="round" stroke-dasharray="${C*Math.min(1,v/3)} ${C}" transform="rotate(-90 ${c} ${c})"/><text x="${c}" y="${c+8}" text-anchor="middle" style="fill:var(--ink);font:800 24px var(--font-head)">${v}/3</text></svg>`}
/* review next: stars coming due over the next 14 days, overdue at the left */
function reviewTimeline(el){const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;
 const lit=HK.S.filter(s=>s.stage>=2&&s.next!=null),days=15,colW=(w-8)/days,base=h-22,maxN=5,unit=Math.min(30,(base-14)/maxN);
 const bins=Array.from({length:days},()=>[]);lit.forEach(s=>{const d=s.next<0?0:s.next;if(d<days)bins[d].push(s)});
 const D=["Tue","Wed","Thu","Fri","Sat","Sun","Mon"];let g="";
 bins.forEach((b,i)=>{const x=4+i*colW;b.slice(0,maxN).forEach((s,k)=>{const y=base-(k+1)*unit,over=s.fading;
   g+=`<g data-hk="star" data-s="${s.id}" style="cursor:pointer"><title>${esc(s.n)}: ${over?(HK.story?"fading now":"overdue"):"due "+(i===0?"today":D[i%7]+" "+(15+i>31?15+i-31+" Jan":15+i+" Dec"))}</title><rect x="${(x+2).toFixed(1)}" y="${(y+1).toFixed(1)}" width="${(colW-4).toFixed(1)}" height="${(unit-2).toFixed(1)}" rx="3" style="fill:${over?"var(--fade)":"var(--info)"}" ${over?'':'opacity=".85"'}/></g>`});
  if(b.length>maxN)g+=`<text x="${x+colW/2}" y="${base-maxN*unit-4}" text-anchor="middle" style="fill:var(--mut);font-size:11px">+${b.length-maxN}</text>`;
  if(i===0||i===7||i===14||i%7===3)g+=`<text x="${x+colW/2}" y="${h-6}" text-anchor="middle" style="fill:var(--dim);font-size:12px">${i===0?"Now":D[i%7]+" "+(15+i>31?(15+i-31)+" Jan":(15+i))}</text>`});
 g+=`<line x1="4" x2="${w-4}" y1="${base+.5}" y2="${base+.5}" stroke="rgba(255,255,255,.25)"/>`;
 el.innerHTML=`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Stars coming due over the next two weeks">${g}</svg>`}
/* simulations: best score out of 10 as a small arc each */
function simGrid(){return `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:2px 6px;flex:1;align-content:center">${HK.LK_SIMS.map(s=>{const v=s.best,r=15,C=Math.PI*r*1.5,f=v==null?0:v/10;
 return `<div title="${esc(s.n)}: ${v==null?"not started":"best "+v+" of 10"}" style="text-align:center;font-size:11px;line-height:1.05;color:var(--mut)"><svg width="40" height="30" viewBox="0 2 44 34" style="display:block;margin:0 auto"><path d="M${22-r*Math.cos(Math.PI/4)} ${20+r*Math.sin(Math.PI/4)}A${r} ${r} 0 1 1 ${22+r*Math.cos(Math.PI/4)} ${20+r*Math.sin(Math.PI/4)}" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="5" stroke-linecap="round"/>${v?`<path d="M${22-r*Math.cos(Math.PI/4)} ${20+r*Math.sin(Math.PI/4)}A${r} ${r} 0 1 1 ${22+r*Math.cos(Math.PI/4)} ${20+r*Math.sin(Math.PI/4)}" fill="none" style="stroke:${v>=10?"var(--done)":"var(--info)"}" stroke-width="5" stroke-linecap="round" stroke-dasharray="${C*f} ${C}"/>`:""}<text x="22" y="24" text-anchor="middle" style="fill:var(--ink);font:800 12px var(--font-body)">${v==null?"–":v}</text></svg><span class="ell" style="display:block">${esc(s.n.replace(" Lab","").replace(" Builder","").replace(" Explorer","").replace(" Bench",""))}</span></div>`}).join("")}</div>`}
/* exam practice: past paper % over 8 weeks, one line, latest labelled */
function examSpark(el){const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;const V=EXV,L=EXW.map(n=>n===0?"This week":n===1?"Last week":n+" weeks ago");if(V.length<2){el.innerHTML="";return}const x=i=>14+i*(w-44)/(V.length-1),y=v=>6+(h-24)*(1-(v-30)/70);
 /* too narrow for words (the Practice tab): the line and points only, as the figures beside it already say the latest and the start */
 const sm=w<160;let g=sm?"":`<line x1="10" x2="${w-6}" y1="${y(70)}" y2="${y(70)}" stroke="rgba(255,255,255,.22)" stroke-dasharray="3 4"/><text x="${w-4}" y="${y(70)-4}" text-anchor="end" style="fill:var(--dim);font-size:11px">70%</text>`;
 g+=`<polyline points="${V.map((v,i)=>x(i)+","+y(v)).join(" ")}" fill="none" style="stroke:var(--info)" stroke-width="2" stroke-linejoin="round"/>`;
 V.forEach((v,i)=>g+=`<circle cx="${x(i)}" cy="${y(v)}" r="${i===V.length-1?5:3.5}" style="fill:var(--info)" stroke="var(--panel-solid)" stroke-width="2"><title>${L[i]}: ${v}%</title></circle>`);
 const LV=V[V.length-1],LI=V.length-1;if(!sm)g+=`<text x="${x(LI)-8}" y="${Math.max(13,y(LV)-9)}" text-anchor="end" style="fill:var(--ink);font:800 13px var(--font-body)">${LV}%</text><text x="14" y="${h-2}" style="fill:var(--dim);font-size:11px">${L[0]}</text><text x="${x(LI)}" y="${h-2}" text-anchor="end" style="fill:var(--dim);font-size:11px">${L[LI]}</text>`;
 el.innerHTML=`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Past paper scores rising from 48% to 73% over 8 weeks">${g}</svg>`}
/* core skills radar */
function radar(mini){const S=HK.SK,W=170,c=W/2,R=60,n=S.length,pt=(i,v)=>{const a=-Math.PI/2+i*2*Math.PI/n;return [c+R*v*Math.cos(a),c+R*v*Math.sin(a)]};
 let g="";[.5,1].forEach(k=>g+=`<polygon points="${S.map((_,i)=>pt(i,k).join(",")).join(" ")}" fill="none" stroke="rgba(255,255,255,${k===1?.25:.12})"/>`);
 g+=`<polygon points="${S.map((s,i)=>pt(i,s.v/100).join(",")).join(" ")}" style="fill:var(--info)" fill-opacity=".25" style="stroke:var(--info)" stroke="var(--info)" stroke-width="2"/>`;
 S.forEach((s,i)=>{const [x,y]=pt(i,s.v/100),[lx,ly]=pt(i,1.32),low=s.v<50;g+=`<circle cx="${x}" cy="${y}" r="4" style="fill:${low?"var(--notyet)":"var(--info)"}" stroke="var(--panel-solid)" stroke-width="2"><title>${s.n}: ${s.v}%</title></circle><text x="${lx}" y="${ly}" text-anchor="${Math.abs(lx-c)<8?"middle":lx<c?"end":"start"}" dominant-baseline="middle" style="fill:${low?"var(--ink)":"var(--mut)"};font-size:11.5px;font-weight:${low?800:600}">${s.n.replace("Using ","").replace(" and prefixes","").replace(" skills","").replace("Standard form","Std form")} ${s.v}%</text>`});
 if(mini)return g.replace(/<text[^>]*>[^<]*<\/text>/g,"");return `<svg viewBox="-12 0 ${W+24} ${W}" role="img" aria-label="Core skills">${g}</svg>`}
/* ratings check: your rating against your results, one dot per rated star */
function ratingScatter(el){const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;const pts=HK.S.filter(s=>s.lv&&s.ev!=null),L=26,B=h-18,x=v=>L+(v-1.5)*(w-L-8)/3,y=e=>6+(B-6)*(1-e/100);
 let g="";[2,3,4].forEach(v=>g+=`<text x="${x(v)}" y="${h-4}" text-anchor="middle" style="fill:var(--dim);font-size:11px">${v}</text>`);[0,50,100].forEach(e=>g+=`<text x="${L-6}" y="${y(e)+4}" text-anchor="end" style="fill:var(--dim);font-size:11px">${e}</text><line x1="${L}" x2="${w-4}" y1="${y(e)}" y2="${y(e)}" stroke="rgba(255,255,255,.08)"/>`);
 /* the band where rating and results agree */
 g+=`<polygon points="${x(1.5)},${y(15)} ${x(1.5)},${y(48)} ${x(4.5)},${y(100)} ${x(4.5)},${y(62)}" fill="rgba(86,180,233,.10)"/>`;
 pts.forEach((s,i)=>{const over=s.lv>=4&&s.ev<50,under=s.lv<=2&&s.ev>=70,jx=((i*37)%11-5)*2.2;g+=`<g data-hk="star" data-s="${s.id}" style="cursor:pointer"><title>${esc(s.n)}: rated ${s.lv}, results ${s.ev}%${over?" (rating too high)":under?" (better than you think)":""}</title><circle cx="${x(s.lv)+jx}" cy="${y(s.ev)}" r="${over||under?6:4}" style="fill:${over?"var(--fade)":under?"var(--info)":"var(--mut)"}" ${over||under?'':'opacity=".55"'} stroke="var(--panel-solid)" stroke-width="2"/></g>`;
  if(over)g+=`<text x="${x(s.lv)+jx-10}" y="${y(s.ev)+4}" text-anchor="end" style="fill:var(--ink);font-size:11.5px;font-weight:800">⚠ ${esc(s.n.split(" ")[0])}</text>`});
 el.innerHTML=`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Your confidence ratings against your results">${g}</svg>`}

HK.LK_SIMS=window.LK.sims;
/* optional guide: the observatory's own voice, story mode only. It says why, and hands over to the next step. */
let GUIDE=true;try{GUIDE=localStorage.getItem("lk-guide")!=="off"}catch(e){}if(/[?&]guide=off/.test(location.search))GUIDE=false;
const EMB=`<svg width="30" height="30" viewBox="0 0 30 30"><ellipse cx="15" cy="15" rx="13" ry="5" fill="none" stroke="var(--info)" stroke-width="1.2" opacity=".7" transform="rotate(-20 15 15)"/><circle cx="15" cy="15" r="5" style="fill:var(--st-bright)"/><circle cx="26" cy="11" r="1.8" style="fill:var(--info)"/></svg>`;
const SAY={1:"Your fix lit Refraction up. It faded overnight, as new fixes do. One Star check keeps it lit.",
 2:"Alpha, beta, gamma and detection is starting to fade. It's been six weeks, so a Star check now will bring it back for another month.",
 3:"You rated I-V graphs a 4, but your last quiz said 36%. Three questions will show which one is right.",
 4:"Gradients keep catching you out on graphs. Let's work one through together, then you try the next on your own.",
 5:"Your class has just covered three Energy ideas. Rate them while they're fresh, so I know where to start.",
 6:"Nothing's due. Fission is bright, so this is a good night for some real exam questions."};
document.addEventListener("click",e=>{if(e.target.closest("[data-guide]")){GUIDE=!GUIDE;try{localStorage.setItem("lk-guide",GUIDE?"on":"off")}catch(x){}HK.fire()}});
/* the guide also speaks the hand-over after a step */
HK.finishMsg=(d,n)=>HK.story&&GUIDE?`<span style="display:flex;gap:10px;align-items:center"><span class="em" style="width:34px;height:34px;flex:none;display:grid;place-items:center">${EMB}</span><span><b style="color:var(--st-bright)">Vega</b> · ${esc(d.res)}. ${esc(d.result)}. Next up: ${esc(n.title)}?</span></span>`:`<b>${esc(d.result)}</b> · ${esc(d.res)}. Next: ${esc(n.title)}`;
/* small visuals for the glance rows */
const miniRing=(v,n,col="var(--info)",sz=34)=>{const r=sz/2-4,C=2*Math.PI*r;return `<svg width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}" aria-hidden="true"><circle cx="${sz/2}" cy="${sz/2}" r="${r}" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="5"/><circle cx="${sz/2}" cy="${sz/2}" r="${r}" fill="none" style="stroke:${col}" stroke-width="5" stroke-linecap="round" stroke-dasharray="${C*Math.min(1,v/n)} ${C}" transform="rotate(-90 ${sz/2} ${sz/2})"/></svg>`};
const miniSpark=(V,w=64,h=26)=>{const mn=Math.min(...V),mx=Math.max(...V),x=i=>2+i*(w-6)/(V.length-1),y=v=>h-3-(h-6)*(v-mn)/(mx-mn||1);return `<svg width="${w}" height="${h}" aria-hidden="true"><polyline points="${V.map((v,i)=>x(i)+","+y(v)).join(" ")}" fill="none" style="stroke:var(--info)" stroke-width="2" stroke-linejoin="round"/><circle cx="${x(V.length-1)}" cy="${y(V[V.length-1])}" r="3" style="fill:var(--info)"/></svg>`};
const miniBars=(V,cols,w=64,h=26)=>{const bw=w/V.length;return `<svg width="${w}" height="${h}" aria-hidden="true">${V.map((v,i)=>`<rect x="${i*bw+1}" y="${h-v*(h-2)}" width="${bw-2}" height="${v*(h-2)}" rx="2" style="fill:${cols[i]||"var(--info)"}"/>`).join("")}</svg>`};
const miniDots=(V,w=64,h=26)=>`<svg width="${w}" height="${h}" aria-hidden="true">${V.map((v,i)=>`<circle cx="${5+(i%5)*13}" cy="${7+Math.floor(i/5)*12}" r="4.5" style="fill:${v>=10?"var(--done)":v==null?"rgba(255,255,255,.15)":"var(--info)"}"/>`).join("")}</svg>`;
const EXD=window.LK_STUDENT&&LK_STUDENT.home&&LK_STUDENT.home.exam;
const EXV=EXD?EXD.pct.filter(v=>v!=null):[48,55,52,61,58,66,64,73],EXW=EXD?EXD.pct.map((v,i)=>v==null?null:7-i).filter(v=>v!=null):[7,6,5,4,3,2,1,0];
const rated=()=>HK.S.filter(x=>x.ev!=null&&x.stage>=1);
const strong=n=>[...rated()].sort((a,b)=>b.ev-a.ev).slice(0,n),weak=n=>[...rated()].sort((a,b)=>a.ev-b.ev).slice(0,n);
const hb=(x,col)=>`<a class="hb" href="#" data-hk="star" data-s="${x.id}" title="${esc(x.n)}: ${x.ev}%"><span class="nm">${esc(short(x.n))} <span class="cap2">${HK.TOPICS[x.t-1].short}</span></span><b>${x.ev}%</b><span class="track"><i style="width:${x.ev}%;background:${col}"></i><span class="m70"></span></span></a>`;
const strengthsHTML=n=>`<div class="cols2"><div><div class="colh" style="color:var(--info)">${ic("check",16)}Strongest</div>${strong(n).map(x=>hb(x,"var(--info)")).join("")}</div><div><div class="colh" style="color:var(--notyet)">${ic("warn",16)}Weakest</div>${weak(n).map(x=>hb(x,"var(--notyet)")).join("")}</div></div>`;
const due7=()=>HK.S.filter(x=>x.stage>=2&&x.next!=null&&x.next<7).length;
const legend=a=>`<div class="legend">${a.map(([c,t])=>`<span><i style="background:${c}"></i>${t}</span>`).join("")}</div>`;
/* the glance items: headline, tiny visual, and the full chart it opens */
const G=()=>{const st=HK.story,w=weak(1)[0],s=strong(1)[0],sims=window.LK.sims;return [
 {k:"galaxy",ic:"map",n:HK.W("map"),v:`${HK.lit} of ${HK.S.length}`,d:`${HK.fadingN} ${st?"fading":"to review"}`,mini:`<span style="display:inline-flex;width:64px;justify-content:center">${miniRing(HK.lit,65,st?"var(--st-bright)":"var(--info)")}</span>`,
  full:()=>`<div class="fc-galaxy"><div class="fc-ring">${galaxyRing()}</div><div class="gl big">${HK.TOPICS.map(t=>`<span data-hk="topic" data-t="${t.i}"><i style="background:${st?t.hue:"var(--info)"}"></i><span>${t.n}</span><b>${t.fog?"not started":t.lit+" of "+t.total}</b></span>`).join("")}</div></div>`},
 {k:"week",ic:"check",n:"This week",v:`${HK.weekNow()} of 3`,d:"5 weeks running",mini:`<span style="display:inline-flex;width:64px;justify-content:center">${miniRing(HK.weekNow(),3,"var(--done)")}</span>`,
  full:()=>`<div class="fc-week"><div style="width:180px">${weekRing()}</div><div><b style="font-size:1.3rem">${HK.weekNow()>=3?"Target met":"1 more review this week"}</b><p class="mut">3 due reviews a week. 5 weeks running.</p><div class="wkrow">${HK.WEEK.map(([w,v],i)=>`<span><i class="${v>=3?"on":i===5?"now":""}">${v>=3?ic("check",16):v+"/3"}</i>${w}</span>`).join("")}</div></div></div>`},
 {k:"sw",ic:"conf",n:"Strong and weak",v:`${esc(short(w.n).split(",")[0])} ${w.ev}%`,d:`weakest · best ${esc(short(s.n).split(" ")[0])} ${s.ev}%`,mini:miniBars([s.ev/100,.9,.8,.45,w.ev/100+.05,w.ev/100],["var(--info)","var(--info)","var(--info)","var(--notyet)","var(--notyet)","var(--notyet)"]),
  full:()=>strengthsHTML(5)},
 {k:"review",ic:"clock",n:"Review next",v:`${HK.fadingN} ${st?"fading":"overdue"}`,d:`${due7()} due this week`,mini:miniBars([.35,.85,.65,.45,.3,.45,.3],["var(--fade)"]),
  full:()=>legend([["var(--fade)",st?"Fading now":"Overdue"],["var(--info)","Coming due"]])+`<div class="viz" data-draw="timeline"></div>`},
 {k:"sims",ic:"sim",n:"Simulations",v:`${sims.filter(x=>x.best!=null).length} of ${sims.length} started`,d:`${sims.filter(x=>x.best>=10).length} at 10 of 10`,mini:miniDots(sims.map(x=>x.best)),
  full:()=>`<div class="fc-sims">${simGrid()}</div>`},
 {k:"exam",ic:"paper",n:"Exam practice",v:EXV.length?`${EXV[EXV.length-1]}% last paper`:"No exam questions yet",d:EXV.length>1?`up from ${EXV[0]}%`:"",mini:miniSpark(EXV),
  full:()=>`<div class="viz" data-draw="exam"></div><div class="exs">${HK.EX.map(k=>`<span>${k.n}<b>${k.v<50?HK.warn+" ":""}${k.v}%</b>${HK.bar(k.v,100,k.v<50?"var(--notyet)":null)}</span>`).join("")}</div>`},
 {k:"core",ic:"skills",n:"Core skills",v:"Data and graphs 41%",d:"weakest of 4",mini:miniBars(HK.SK.map(k=>k.v/100),HK.SK.map(k=>k.v<50?"var(--notyet)":"var(--info)")),
  full:()=>`<div class="fc-radar">${radar()}</div>`},
 {k:"ratings",ic:"conf",n:"Ratings check",v:"2 too high",d:"1 underrated",mini:miniDots([4,4,null,null,null,10]).replace(/var\(--done\)/g,"var(--info)").replace("var(--info)","var(--fade)").replace("var(--info)","var(--fade)"),
  full:()=>legend([["var(--fade)",HK.warn+" Rated too high"],["var(--info)","Better than you think"]])+`<div class="viz" data-draw="ratings"></div>`}]};
function drawIn(root){root.querySelectorAll("[data-draw]").forEach(el=>{const k=el.dataset.draw;if(k==="timeline")reviewTimeline(el);else if(k==="exam")examSpark(el);else if(k==="ratings")ratingScatter(el)})}
/* what's missing: at most three, each with its own action */
const NEEDS=()=>{const st=HK.story,LKH=window.LK_STUDENT&&LK_STUDENT.home;if(LKH)return LKH.needs;return [
 {ic:"warn",col:"var(--fade)",t:`${HK.fadingN} ${st?"stars fading":"key ideas overdue"}`,d:"Alpha, beta, gamma and detection · Activity and half-life",btn:"Review",or:1,go:{kind:"Star check",t:7,star:"S52"}},
 {ic:"conf",col:"var(--fade)",t:"I-V graphs rated too high",d:"You said 4, results 36%",btn:"Check it",or:2,go:{kind:"Star check",t:2,star:"S16"}},
 {ic:"skills",col:"var(--notyet)",t:"Data and graphs is your weakest skill",d:"41%, mostly gradients",btn:"Practise",or:3,go:{kind:"Core skill builder",skill:"graph"}}]};
const needsHTML=()=>NEEDS().map(n=>`<div class="need"><span class="ni" style="color:${n.col}">${ic(n.ic,22)}</span><span class="grow"><b>${esc(n.t)}</b><span class="cap2">${esc(n.d)}</span></span><a class="btn" href="#" data-hk="need" data-or="${n.or}"${n.go?` data-task="${esc(JSON.stringify(n.go))}"`:""}>${n.btn}</a></div>`).join("");
/* Vega's line for the current step (story mode, guide on) */
const guideHTML=s=>`<div class="guide"><span class="em" aria-hidden="true">${EMB}</span><p class="bub"><b>Vega</b>${esc((window.LK_STUDENT&&LK_STUDENT.home?s.why:SAY[s.rule])||s.sub||"")}</p></div>`;
const guideBtn=()=>HK.story?`<button class="gsw" data-guide aria-pressed="${GUIDE}" title="Turn the guide on or off">${GUIDE?"Guide on":"Guide off"}</button>`:"";

/* a full chart view, the same wherever it opens */
const chartView=k=>{const g=G().find(x=>x.k===k);return `<div class="cview"><div class="chead">${ic(g.ic,22)}<h2>${esc(g.n)}</h2><span class="mut">${esc(g.v)} · ${esc(g.d)}</span><button class="btn quiet" data-hkc="back" title="Back (Esc)">Close</button></div><div class="cbody">${g.full()}</div></div>`};
/* the next step block: title, Vega or the reason, the amber button and the two Ors */
const nextHTML=(o={})=>{const s=HK.step(0),or=HK.ors(),st=HK.story;return `<div class="nx"><div class="nx-k"><span class="tag" style="color:${s.rule===2?"var(--fade)":"var(--main)"}"><span class="nxw">Next step · </span><span style="white-space:nowrap">${esc(s.kind)} · ${s.mins} min</span></span>${o.noguideBtn?"":guideBtn()}</div>
 <h1 class="nx-t">${esc(s.title)}</h1>${GUIDE&&st&&!o.noguide?guideHTML(s):`<p class="nx-why">${esc(s.why)}</p>`}
 <div class="nx-a"><a class="btn main big" href="#" data-hk="start">${esc(s.btn)}</a>${or.map((x,i)=>`<a class="or-btn" href="#" data-hk="or" data-i="${i+1}"><span class="o">Or</span><span class="grow" style="min-width:0"><b class="ell" style="display:block">${esc(x.title)}</b><span class="cap2">${esc(x.kind)} · ${x.mins} min</span></span></a>`).join("")}</div></div>`};
const PART={map:"img/disc/star-cluster.png",conf:"img/disc/binary-star.png",sims:"img/disc/ringed-planet.png",papers:"img/disc/comet.png",core:"img/disc/sun-like-star.png",exam:"img/disc/supernova-remnant.png",obs:"img/observatory.jpg"};
const placesHTML=(o={})=>o.rich?`<nav class="places rich" aria-label="Go to">${HK.DEST().map(d=>`<a href="#" data-hk="go" data-d="${d.k}" title="${esc(d.n)}: ${esc(d.d)}">${HK.story&&PART[d.k]?`<span class="pa${d.k==="obs"?" room":""}" style="background-image:url(${PART[d.k]})"></span>`:`<span class="pi">${ic(d.ic,20)}</span>`}<span class="pt">${esc(d.n)}</span><span class="pd">${esc(d.d)}</span></a>`).join("")}</nav>`
 :`<nav class="places" aria-label="Go to">${HK.DEST().map(d=>`<a href="#" data-hk="go" data-d="${d.k}">${ic(d.ic,20)}${esc(d.n)}</a>`).join("")}</nav>`;
/* today's greeting, date ("Tue 22 Dec") and whole weeks to the first exam (Tue 11 May 2027, Pearson's summer 2027 timetable; the middle of May for a student whose exams are in another year) */
const HELLO=()=>{let Y=2027;try{Y=+JSON.parse(localStorage.getItem("lk-profile")).examYear||2027}catch(e){}
 const n=new Date(),h=n.getHours(),D=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],M=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
 return [h<12?"Morning":h<18?"Afternoon":"Evening",`${D[n.getDay()]} ${n.getDate()} ${M[n.getMonth()]}`,(h=>h&&h.weeks!=null?h.weeks:Math.max(0,Math.round((new Date(Y,4,Y===2027?11:15)-n)/6048e5)))(Y===2027&&window.LK_STUDENT&&LK_STUDENT.home)]};
const head=(greet=true)=>`<a class="brand" href="home-7.html" title="Home"><svg width="28" height="28" viewBox="0 0 34 34" aria-hidden="true"><circle cx="17" cy="17" r="6" style="fill:var(--st-bright)"/><g style="stroke:var(--main)" stroke-width="2" stroke-linecap="round"><path d="M17 2v7M17 25v7M2 17h7M25 17h7"/></g></svg></a>${greet?`<h1 class="hello">${HELLO()[0]}, ${esc((window.LK_STUDENT&&LK_STUDENT.home&&LK_STUDENT.home.name)||"Alex")} <span>· ${HELLO()[1]} · exams in ${HELLO()[2]} weeks</span></h1>`:`<span style="flex:1"></span>`}${HK.storySwitch("pillsw")}<button class="pill" data-hk="tools">${ic("tools")}Tools</button>${window.LKP?LKP.pill():`<span class="pill">Alex · 10B</span>`}`;
return {EXV,NEEDS,chartView,nextHTML,placesHTML,head,G,drawIn,needsHTML,guideHTML,guideBtn,get guide(){return GUIDE&&HK.story},galaxyRing,weekRing,radar,simGrid,strengthsHTML,EMB,short};
})();
