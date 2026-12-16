"use strict";
/* Working demo pages (confidence, history, quizzes, drills, lab, exam sets), the tool chest, the pop-up shell and the router. */

/* ---------- My confidence: rate each star ---------- */
let CF="all";const CFV={},ONE={t:0,i:0};
function cfRow(s){const mm=mismatch(s),h=rHist(s),last=h.length?h[h.length-1][0]:null,e=evOfStar(s);
 return `<div class="armrw" id="cr-${s.id}"><span style="flex:none">${stIcon(stageOf(s),26,fading(s))}</span><div class="grow"><b>${esc(s.n)}</b><br><span class="small mut">${e==null?"No results yet":`Results ${e}%`}${mm==="over"?' · <span class="due">⚠ results lower than your rating</span>':mm==="under"?' · <span style="color:var(--info)">↑ results higher than your rating</span>':""}${last!=null?` · rated ${last===0?"today":dayShort(last)}`:""}</span></div>${rateCtl(s,1)}</div>`}
const cfMode=t=>CFV[t]||(starsT(t).filter(s=>!s.lv).length>=starsT(t).length/2&&!fog(t)?"one":"list");
function oneHTML(t,ss){if(ONE.t!==t){ONE.t=t;ONE.i=Math.max(0,ss.findIndex(s=>!s.lv))}
 if(ONE.i>=ss.length)return `<div class="panel" style="max-width:820px"><h2>All ${ss.length} done</h2><p class="mut">${ss.filter(s=>s.lv).length} of ${ss.length} rated. You can change any rating at any time.</p><div class="row wrap" style="margin-top:14px"><button class="done" data-cfv="list">Done</button><button data-one="0">Go through again</button></div></div>`;
 const s=ss[ONE.i];return `<div class="panel" style="max-width:820px"><div class="row"><span class="kick grow">${ONE.i+1} of ${ss.length}</span><span class="savenote" id="saveNote" role="status"></span></div>
 <div class="qprog" aria-hidden="true">${ss.map((q,k)=>`<i class="${k<ONE.i?(q.lv?"ok":""):k===ONE.i?"on":""}"></i>`).join("")}</div>
 <h2 style="font-size:1.5rem;margin-top:10px">${esc(s.n)}</h2><ul class="small mut" style="margin:8px 0 0;padding-left:20px">${ptsOf(s).map(p=>`<li>${eqHTML(WORD==="student"?ptLines(p)[0]:p.o)}</li>`).join("")}</ul>
 <div style="margin-top:16px">${rateCtl(s)}</div>
 <div class="row wrap" style="margin-top:16px"><button data-one="${ONE.i-1}" ${ONE.i?"":"disabled"}>${ic("back",18)}Back</button><button data-one="${ONE.i+1}">Skip for now${ic("go",18)}</button></div></div>`}
V.confidence=(arg)=>{const t=+arg>=1&&+arg<=8?+arg:4,ss=starsT(t),off=fog(t),mode=off?"list":cfMode(t);
 const L=ss.filter(s=>CF==="none"?!s.lv:CF==="mm"?mismatch(s):true),cnt=k=>ss.filter(s=>k?s.lv===k:!s.lv).length;
 return `<div class="vhead"><h1>My confidence</h1>${info("cf")}</div>${helpBox("cf","How sure do you feel about each key idea? Your rating never counts as a result: it helps you and your teacher see where to help. It is saved once a day, only if it changed.")}
 <div class="chips" role="tablist" aria-label="Topic">${R.map((r,i)=>`<a class="chip" role="tab" href="#confidence-${i+1}" aria-selected="${i+1===t}">${r.short}</a>`).join("")}</div>
 <div class="row wrap" style="margin:16px 0 12px;gap:12px"><h2 class="grow">${R[t-1].n}</h2>${teachTag(t)}${off?"":`<div class="seg" role="group" aria-label="How to rate"><button data-cfv="one" aria-pressed="${mode==="one"}">One at a time</button><button data-cfv="list" aria-pressed="${mode==="list"}">Whole list</button></div>`}</div>
 <ol class="lvkey" style="margin:0 0 12px">${[1,2,3,4,5].map(k=>`<li><b class="conf-${LV[k][1]}">${k}</b> ${LV[k][0]}</li>`).join("")}</ol>
 ${mode==="one"?oneHTML(t,ss):`<div class="panel"><div class="row wrap" style="gap:10px"><span class="small" id="cfSum">${[1,2,3,4,5].map(k=>`<b class="conf-${LV[k][1]}">${k}</b>: ${cnt(k)}`).join(" · ")} · ${cnt(null)} not rated</span><span class="grow"></span><span class="savenote" id="saveNote" role="status"></span></div>
  <div class="chips" style="margin-top:12px" role="group" aria-label="Show">${[["all","All "+ss.length],["none","Not rated"],["mm","Doesn't match my results"]].map(([k,l])=>`<button class="chip" data-cf="${k}" aria-pressed="${CF===k}">${l}</button>`).join("")}</div>
  ${off?`<p class="empty" style="margin-top:12px">Your class hasn't started this topic yet.</p>`:""}
  <div style="margin-top:6px">${L.length?L.map(cfRow).join(""):`<p class="empty" style="margin-top:12px">${CF==="none"?"Everything here is rated.":"Your ratings match your results."}</p>`}</div></div>`}`};

/* ---------- History ---------- */
let HF="all";
function confSeries(ss){const o=[];for(let d=-84;d<=0;d+=7){let a=0,n=0;ss.forEach(s=>{const h=rHist(s).filter(([x])=>x<=d);if(h.length){a+=h[h.length-1][1];n++}});o.push([d,n?a/n:null])}return o}
function evSeries(ss){const o=[];const ps=ss.flatMap(ptsOf);for(let d=-84;d<=0;d+=7){let a=0,n=0;ps.forEach(p=>{const h=p.h.filter(([x])=>-x<=d).map(([x,s,v])=>[x+d,s,v]);if(h.length){a+=evOf(h);n++}});o.push([d,n?a/n:null])}return o}
function histChart(ss,t){const W=680,H=240,L=44,Rr=50,T=18,B=32,cs=confSeries(ss),es=evSeries(ss),X=d=>L+(d+84)/84*(W-L-Rr),Y=v=>T+(5-v)/4*(H-T-B),Ye=v=>T+(100-v)/100*(H-T-B);
 let g="";for(let v=1;v<=5;v++)g+=`<line x1="${L}" x2="${W-Rr}" y1="${Y(v)}" y2="${Y(v)}" style="stroke:var(--edge)"/><text x="${L-10}" y="${Y(v)+5}" style="fill:var(--mut)" font-size="14" text-anchor="end">${v}</text>`;
 for(let v=0;v<=100;v+=25)g+=`<text x="${W-Rr+8}" y="${Ye(v)+5}" style="fill:var(--dim)" font-size="13">${v}%</text>`;
 cs.forEach(([d],i)=>{if(i%2===0)g+=`<text x="${X(d)}" y="${H-8}" style="fill:var(--dim)" font-size="13" text-anchor="middle">${d===0?"Today":dayShort(d)}</text>`});
 if(t){const Tt=TEACH[t];[[Tt.s,"Lessons start","6 4"],[Tt.d,"Unit complete",""]].forEach(([d,l,da])=>{if(d==null||d<-84)return;const x=X(d);g+=`<line x1="${x}" x2="${x}" y1="${T}" y2="${H-B}" style="stroke:var(--mut)" stroke-width="1.5" ${da?`stroke-dasharray="${da}"`:""}/><text x="${x+4}" y="${T+12}" style="fill:var(--ink)" font-size="13" font-weight="700">${l}</text>`})}
 const line=(ser,y,v,dash)=>{const q=ser.filter(x=>x[1]!=null);return q.length?`<polyline fill="none" style="stroke:var(${v})" stroke-width="2.5" ${dash?'stroke-dasharray="6 5"':""} points="${q.map(([d,x])=>X(d).toFixed(1)+","+y(x).toFixed(1)).join(" ")}"/>${q.map(([d,x])=>dash?`<rect x="${X(d)-3.5}" y="${y(x)-3.5}" width="7" height="7" style="fill:var(${v})"/>`:`<circle cx="${X(d)}" cy="${y(x)}" r="4.5" style="fill:var(${v})"/>`).join("")}`:""};
 return `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Average confidence and average results over the last 12 weeks">${g}${line(es,Ye,"--info",1)}${line(cs,Y,"--main")}</svg>
 <p class="small" style="margin-top:6px"><b style="color:var(--main)">● Your confidence</b> <span class="mut">(average level, left)</span> · <b style="color:var(--info)">■ Your results</b> <span class="mut">(average, right)</span></p>`}
V.history=(arg)=>{const t=+arg>=1&&+arg<=8?+arg:0,ss=t?starsT(t):S;const ev=[];
 ss.forEach(s=>{const h=rHist(s);h.forEach(([d,v],i)=>ev.push({d,k:"r",s,v,was:i?h[i-1][1]:null}));ptsOf(s).forEach(p=>p.h.forEach(([a,src,v])=>ev.push({d:-a,k:"x",s,p,v,src})))});
 const E=ev.filter(e=>e.d>=-42&&(HF==="all"||e.k===HF)).sort((a,b)=>b.d-a.d),days=[...new Set(E.map(e=>e.d))];
 return `<div class="vhead"><h1>History</h1></div>
 <div class="chips" role="tablist" aria-label="Topic"><a class="chip" role="tab" href="#history" aria-selected="${!t}">All topics</a>${R.map((r,i)=>`<a class="chip" role="tab" href="#history-${i+1}" aria-selected="${i+1===t}">${r.short}</a>`).join("")}</div>
 <div class="grid" style="margin-top:14px"><section class="panel s12"><div class="phead"><h2>${t?R[t-1].n:"All topics"}: the last 12 weeks</h2>${t?teachTag(t):""}</div>${histChart(ss,t)}</section>
 <section class="panel s12"><div class="phead"><h2>What changed</h2><div class="seg" role="group" aria-label="Show">${[["all","Everything"],["r","Confidence"],["x","Results"]].map(([k,l])=>`<button data-hf="${k}" aria-pressed="${HF===k}">${l}</button>`).join("")}</div></div>
 ${days.length?days.map(d=>`<h3 class="small mut" style="margin:16px 0 4px">${d===0?"Today":day(d)}</h3><ul class="ptl">${E.filter(e=>e.d===d).map(e=>e.k==="r"?`<li>${ic("conf",22)}<span class="grow"><a href="#star-${e.s.id}">${esc(e.s.n)}</a><br><span class="small mut">Confidence ${e.was?`<b class="conf-${LV[e.was][1]}">${e.was}</b> → `:"first rating "}<b class="conf-${LV[e.v][1]}">${e.v}</b> · ${STG[stageAt(e.s.t,e.d)][2]}</span></span>${e.was?`<b aria-label="${e.v>e.was?"up":"down"}">${e.v>e.was?"↑":"↓"}</b>`:""}</li>`:`<li>${ic(e.src==="simulation"?"sim":e.src==="quiz"?"check":"paper",22)}<span class="grow"><a href="#star-${e.s.id}">${esc(e.s.n)}</a> <span class="small mut">· ${e.p.id}</span><br><span class="small mut">${e.src[0].toUpperCase()+e.src.slice(1)} result</span></span><b>${e.v}%</b></li>`).join("")}</ul>`).join(""):`<p class="empty">Nothing in the last 6 weeks.</p>`}</section></div>`};

/* ---------- one question runner: quick quizzes, skills drills, lab questions ---------- */
let RUN=null;
function runStart(key,qs,o){RUN=Object.assign({key,qs,i:0,sel:null,typed:"",done:false,ans:[],result:null},o)}
function runHTML(){const r=RUN;if(r.result)return r.result;const q=r.qs[r.i],d=r.done,num=q.n!=null,ok=d&&r.ans[r.i];
 return `<div class="row"><span class="kick grow">Question ${r.i+1} of ${r.qs.length}</span><a class="small" href="${r.back}">Stop</a></div>
 <div class="qprog" aria-hidden="true">${r.qs.map((_,k)=>`<i class="${k<r.i?(r.ans[k]?"ok":"no"):k===r.i?"on":""}"></i>`).join("")}</div>
 <div class="panel"><h2 style="font-size:1.3rem" id="rq">${esc(q.q)}</h2>
 ${num?`<form class="numrow" id="rForm"><label class="sr" for="rIn">Your answer</label><input id="rIn" inputmode="decimal" autocomplete="off" value="${esc(r.typed)}" ${d?"readonly":""} placeholder="Your answer">${q.u?`<span class="mut">${esc(q.u)}</span>`:""}${d?"":`<button class="main" type="submit">Check</button>`}</form>`
 :`<div role="group" aria-labelledby="rq">${q.o.map((o,k)=>`<button class="opt ${d?(k===q.a?"right":k===r.sel?"wrong":""):""}" data-ro="${k}" ${d?"disabled":""}><span class="k" aria-hidden="true">${"ABCD"[k]}</span><span class="grow">${esc(o)}</span>${d&&k===q.a?ic("check",20):d&&k===r.sel?ic("close",20):""}</button>`).join("")}</div>`}
 ${d?`<div class="fb ${ok?"good":"bad"}" role="status"><b>${ok?"✓ Right.":"✗ Not this time."}</b> ${num&&!ok?`The answer is <b>${q.n}${q.u?" "+esc(q.u):""}</b>. `:""}${esc(q.e)}</div><button class="main" id="rNext" style="margin-top:12px">${r.i===r.qs.length-1?"See my result":"Next question"}</button>`:""}</div>`}
function runCheck(v){const r=RUN,q=r.qs[r.i];if(q.n!=null){r.typed=v;const x=parseFloat(String(v).replace(/,/g,"").replace(/[^0-9.eE+-]/g,""));r.ans[r.i]=isFinite(x)&&Math.abs(x-q.n)<=(q.tol!=null?q.tol:Math.abs(q.n)*.02+1e-9)}else{r.sel=v;r.ans[r.i]=v===q.a}r.done=true}
const doneCard=(head,title,body,btns)=>`<div class="panel"><div class="kick">${head}</div><h1 style="margin:6px 0 10px">${title}</h1>${body}<div class="row wrap" style="margin-top:16px">${btns}</div></div>`;
function quizFor(s){const a=QPOOL.filter(q=>s.pts.includes(q.id)),b=QPOOL.filter(q=>q.t===s.t&&!s.pts.includes(q.id));return [...a,...b].slice(0,3)}
V.quiz=(id)=>{const s=st(id)||S[0];if(!RUN||RUN.key!=="quiz:"+s.id)runStart("quiz:"+s.id,quizFor(s),{back:"#star-"+s.id,finish:r=>{const right=r.ans.filter(Boolean).length,pct=Math.round(100*right/r.qs.length),ch=starResult(s,"quiz",pct);if(DS.wk3!==1){DS.wk3=1;dsSave()}
  return doneCard(`Quick quiz · ${right} of ${r.qs.length} right`,ch.now>ch.was?(GAME?`${SN()[ch.now]}!`:`Now ${SN()[ch.now]}`):right===r.qs.length?"All right":"Saved",`<div class="row" style="gap:16px">${stIcon(ch.now,56,fading(s))}<p>${stageLine(s,ch)}. Saved as a quiz result of ${pct}% on ${s.pts.join(", ")}.</p></div>`,`<a class="btn main" href="#star-${s.id}">Back to ${esc(s.n)}</a><button data-rerun>Try again</button>`)}});
 return `<div class="qwrap"><a class="back" href="#star-${s.id}">${ic("back",18)}${esc(s.n)}</a><h1 style="margin:6px 0 12px;font-size:1.6rem">Quick quiz: ${esc(s.n)}</h1>${runHTML()}</div>`};
V.drill=(k)=>{const s=SK.find(x=>x.k===k)||SK[0];if(!RUN||RUN.key!=="drill:"+s.k)runStart("drill:"+s.k,DRILL[s.k],{back:"#skills",finish:r=>{const right=r.ans.filter(Boolean).length,pct=Math.round(100*right/r.qs.length),was=s.v;s.v=Math.round(.65*s.v+.35*pct);DS.sk[s.k]=s.v;dsSave();
  return doneCard(`Skills drill · ${right} of ${r.qs.length} right`,right===r.qs.length?"Full marks":"Drill saved",`<p>${esc(s.n)}: <b>${was}%</b> before, now <b>${s.v}%</b> (${SN()[skStage(s.v)]}).</p>`,`<a class="btn main" href="#skills">Back to Core skills</a><button data-rerun>Try again</button>`)}});
 return `<div class="qwrap"><a class="back" href="#skills">${ic("back",18)}Core skills</a><h1 style="margin:6px 0 12px;font-size:1.6rem">${esc(s.n)}</h1>${runHTML()}</div>`};

/* the mini half-life lab */
let LAB=null;const labReset=()=>{LAB={n:Array(100).fill(1),hist:[100]}};labReset();
function labSVG(){return `<svg viewBox="0 0 200 200" width="100%" style="max-width:260px" role="img" aria-label="${LAB.n.filter(Boolean).length} of 100 nuclei undecayed">${LAB.n.map((v,i)=>{const x=10+(i%10)*20,y=10+Math.floor(i/10)*20;return v?`<circle cx="${x}" cy="${y}" r="7" style="fill:var(--main)"/>`:`<circle cx="${x}" cy="${y}" r="6" fill="none" style="stroke:var(--dim)" stroke-width="1.5" stroke-dasharray="2 2"/>`}).join("")}</svg>`}
function labGraph(){const W=280,H=120,bw=W/7;return `<svg viewBox="0 0 ${W} ${H+22}" width="100%" style="max-width:320px" role="img" aria-label="Undecayed nuclei after each half-life: ${LAB.hist.join(", ")}">${LAB.hist.map((v,i)=>`<rect x="${i*bw+4}" y="${H-v*H/100}" width="${bw-8}" height="${v*H/100}" style="fill:var(--info)"/><text x="${i*bw+bw/2}" y="${H-v*H/100-4}" style="fill:var(--ink)" font-size="13" text-anchor="middle">${v}</text><text x="${i*bw+bw/2}" y="${H+17}" style="fill:var(--dim)" font-size="13" text-anchor="middle">${i}</text>`).join("")}</svg><div class="cap" style="text-align:center">Half-lives passed</div>`}
V.lab=()=>{const s=SIMS.find(x=>x.real)||SIMS[0];if(!RUN||RUN.key!=="lab")runStart("lab",LABQ,{back:"#sims",finish:r=>{const right=r.ans.filter(Boolean).length,sc=right*2,th=s.th.find(x=>x.s.id==="S55")||s.th[s.th.length-1],before=simStage(th.best);
  if(th.best==null||sc>th.best)th.best=sc;DS.sim[s.n]=s.th.map(x=>x.best);const ch=starResult(th.s,"simulation",sc*10);dsSave();
  return doneCard(`Lab questions · ${sc} out of 10`,simStage(th.best)>before?`New best: ${SN()[simStage(th.best)]}`:`${sc} out of 10`,`<p>${esc(th.s.n)} thread: best <b>${th.best}/10</b> (${SN()[simStage(th.best)]}). Only your best counts.</p><p class="small mut">Saved as evidence: ${stageLine(th.s,ch)}.</p>`,`<a class="btn main" href="#sims">Back to simulations</a><button data-rerun>Try the questions again</button>`)}});
 const left=LAB.n.filter(Boolean).length,k=LAB.hist.length-1;
 return `<a class="back" href="#sims">${ic("back",18)}Simulations</a><div class="vhead"><h1>Half-life lab</h1><span class="chip">Mini stand-in for your Radioactivity Lab</span></div>
 <div class="grid"><section class="panel s6"><div class="row wrap" style="gap:18px;align-items:flex-start"><div>${labSVG()}<p class="cap" style="margin-top:4px"><span style="color:var(--main)">●</span> undecayed · ◌ decayed</p></div><div class="grow" style="min-width:220px"><div class="stat" style="margin-bottom:10px"><div class="v">${left}</div><div class="small mut">undecayed after ${k} half-li${k===1?"fe":"ves"}</div></div>${labGraph()}</div></div>
  <div class="row wrap" style="margin-top:14px"><button class="main" id="labStep" ${k>=6?"disabled":""}>Wait one half-life</button><button id="labReset">${ic("undo",20)}Reset</button></div></section>
 <section class="s6"><h2 style="margin-bottom:8px">Lab questions</h2>${runHTML()}</section></div>`};

/* exam-style sets with a mark scheme and self-marking */
let PS=null;
V.paper=(arg)=>{const k=+arg>=0&&+arg<PAPERS.length?+arg:0,pp=PAPERS[k];if(!PS||PS.k!==k)PS={k,ans:{},chk:{},tick:{},saved:null};pp.of=pp.parts.reduce((a,x)=>a+x.m,0);
 const got=l=>(PS.tick[l]||[]).filter(Boolean).length,all=pp.parts.every(x=>PS.chk[x.l]),score=pp.parts.reduce((a,x)=>a+got(x.l),0);
 if(PS.saved)return `<div class="qwrap"><a class="back" href="#missions">${ic("back",18)}Past papers</a>${PS.saved}</div>`;
 return `<div class="qwrap"><a class="back" href="#missions">${ic("back",18)}Past papers</a>
 <div class="vhead"><h1 style="font-size:1.7rem">${esc(pp.n)}</h1><span class="chip">${pp.parts.length} parts · ${pp.of} marks</span>${info("ps")}</div>${helpBox("ps","Write your answer, then check it against the mark scheme and tick the marks you earned. Your teacher can see self-marked answers. Exam-style questions written for this demo.")}
 <div class="panel"><p>${esc(pp.intro)}</p><div style="margin:12px 0">${pp.fig()}</div>
 ${pp.parts.map(x=>{const c=PS.chk[x.l];return `<div class="part" id="part-${x.l}"><div class="row" style="align-items:flex-start"><b style="min-width:34px">(${x.l})</b><p class="grow" style="margin:0">${esc(x.q)}</p><span class="small mut" style="white-space:nowrap">(${x.m} mark${x.m>1?"s":""})</span></div>
  <label class="sr" for="pa-${x.l}">Your answer to part ${x.l}</label><textarea id="pa-${x.l}" data-pa="${x.l}" rows="3" placeholder="Your answer" ${c?"readonly":""}>${esc(PS.ans[x.l]||"")}</textarea>
  ${c?`<div class="ms"><div class="row"><b class="grow">Mark scheme</b><span class="small"><b>${got(x.l)}</b> of ${x.m}</span></div>${x.ms.map((t,j)=>`<label class="mrow"><input type="checkbox" data-tick="${x.l}" data-j="${j}" ${(PS.tick[x.l]||[])[j]?"checked":""}><span>${esc(t)}</span></label>`).join("")}<p class="small mut" style="margin-top:6px"><b>Example answer:</b> ${esc(x.ex)}</p></div>`:`<div class="row" style="margin-top:10px"><button data-pchk="${x.l}">Check my answer</button><span class="small mut" id="pn-${x.l}"></span></div>`}</div>`}).join("")}
 </div><div class="row wrap" style="margin-top:14px"><button class="done" id="pSave" ${all?"":"disabled"} title="${all?"":"Check every part first"}">Save my marks · ${score} of ${pp.of}</button></div></div>`};
function paperSave(){const pp=PAPERS[PS.k];let score=0;const per={};pp.parts.forEach(x=>{const g=(PS.tick[x.l]||[]).filter(Boolean).length;score+=g;const s=starOfPt(x.id);per[s.id]=per[s.id]||[0,0];per[s.id][0]+=g;per[s.id][1]+=x.m});
 const lines=Object.keys(per).map(id=>stageLine(st(id),starResult(st(id),"past paper",Math.round(100*per[id][0]/per[id][1]))));
 DS.mis[pp.n]=Math.max(DS.mis[pp.n]||0,score);dsSave();const m=MIS.find(x=>x.n===pp.n);if(m){m.best=DS.mis[pp.n]+"/"+pp.of;m.st=DS.mis[pp.n]/pp.of<.5?"retry":"done"}
 PS.saved=doneCard(`Saved · ${score} of ${pp.of}`,score===pp.of?"Full marks":score/pp.of>=.5?"Good work":"Worth another go",`<ul>${lines.map(l=>`<li>${l}</li>`).join("")}</ul>`,`<a class="btn main" href="#missions">Back to past papers</a><button id="pAgain">Try it again</button>`)}

/* ---------- tool chest (story mode) / tools ---------- */
const EQS=[["Forces and motion",[["average speed = distance moved ÷ time taken","","P1.4"],["acceleration = change in velocity ÷ time taken","a = (v − u) / t","P1.6"],["(final speed)² = (initial speed)² + (2 × acceleration × distance moved)","v² = u² + (2 × a × s)","P1.10"],["force = mass × acceleration","F = m × a","P1.17"],["weight = mass × gravitational field strength","W = m × g","P1.18"],["momentum = mass × velocity","p = m × v","P1.25",1],["force = change in momentum ÷ time taken","F = (mv − mu) / t","P1.28",1],["moment = force × perpendicular distance from the pivot","","P1.30",1]]],
 ["Electricity",[["power = current × voltage","P = I × V","P2.4"],["energy transferred = current × voltage × time","E = I × V × t","P2.5"],["voltage = current × resistance","V = I × R","P2.13"],["charge = current × time","Q = I × t","P2.15"],["energy transferred = charge × voltage","E = Q × V","P2.21"]]],
 ["Waves",[["wave speed = frequency × wavelength","v = f × λ","P3.5"],["frequency = 1 ÷ time period","f = 1 / T","P3.6"],["","n = sin i / sin r","P3.18"],["","sin c = 1 / n","P3.22"]]],
 ["Energy resources and energy transfers",[["efficiency = (useful energy output ÷ total energy output) × 100%","","P4.4"],["work done = force × distance moved","W = F × d","P4.11"],["gravitational potential energy = mass × gravitational field strength × height","GPE = m × g × h","P4.13"],["kinetic energy = ½ × mass × speed²","KE = ½ × m × v²","P4.14"],["power = work done ÷ time taken","P = W / t","P4.17"]]],
 ["Solids, liquids and gases",[["density = mass ÷ volume","ρ = m / V","P5.3"],["pressure = force ÷ area","p = F / A","P5.5"],["pressure difference = height × density × gravitational field strength","p = h × ρ × g","P5.7"],["change in thermal energy = mass × specific heat capacity × change in temperature","ΔQ = m × c × ΔT","P5.13",1],["","p₁ / T₁ = p₂ / T₂","P5.21"],["","p₁V₁ = p₂V₂","P5.22"]]],
 ["Magnetism and electromagnetism",[["input (primary) voltage ÷ output (secondary) voltage = primary turns ÷ secondary turns","","P6.19",1],["input power = output power (100% efficiency)","VₚIₚ = VₛIₛ","P6.20",1]]],
 ["Astrophysics",[["orbital speed = (2 × π × orbital radius) ÷ time period","v = (2 × π × r) / T","P8.6"],["change in wavelength ÷ reference wavelength = velocity of a galaxy ÷ speed of light","Δλ / λ₀ = v / c","P8.16",1]]]];
const UNITS=[["Forces and motion",[["mass","kilogram","kg"],["distance","metre","m"],["time","second","s"],["speed, velocity","metre/second","m/s"],["acceleration","metre/second²","m/s²"],["force, weight","newton","N"],["gravitational field strength","newton/kilogram","N/kg"],["moment","newton metre","N m",1],["momentum","kilogram metre/second","kg m/s",1]]],
 ["Electricity",[["current","ampere","A"],["charge","coulomb","C"],["energy","joule","J"],["resistance","ohm","Ω"],["voltage","volt","V"],["power","watt","W"]]],
 ["Waves",[["frequency","hertz","Hz"],["angle","degree","°"]]],
 ["Solids, liquids and gases",[["temperature","degree Celsius","°C"],["temperature (absolute)","kelvin","K"],["density","kilogram/metre³","kg/m³"],["area","metre²","m²"],["volume","metre³","m³"],["pressure","pascal","Pa"],["specific heat capacity","joule/kilogram degree Celsius","J/kg °C",1]]],
 ["Radioactivity",[["activity","becquerel","Bq"],["distance","centimetre","cm"],["time","hour, minute","h, min"]]]];
const PREF=[["giga","G","× 10⁹"],["mega","M","× 10⁶"],["kilo","k","× 10³"],["centi","c","× 10⁻²"],["milli","m","× 10⁻³"],["micro","μ","× 10⁻⁶"],["nano","n","× 10⁻⁹"]];
const KEYS=[["Half-life","The time for half the unstable nuclei in a sample to decay."],["Resultant force","The single force that has the same effect as all the forces acting together."],["Efficiency","How much of the energy put in is usefully transferred."],["Isotopes","Atoms of the same element with different numbers of neutrons."],["Terminal velocity","The steady speed reached when drag balances weight."]];
let TOOL=0,CALC="";
function toolHTML(){const t=["Calculator","Equations","Units","Keywords"];
 return `<div class="mhead"><h2>${GAME?"Tool chest":"Tools"}</h2><button class="icon quiet" id="toolClose" aria-label="Close">${ic("close")}</button></div><div class="mbody">
 <div class="seg" role="tablist" style="display:flex;margin-bottom:14px">${t.map((n,i)=>`<button role="tab" data-tool="${i}" aria-selected="${TOOL===i}" style="flex:1;min-width:0">${n}</button>`).join("")}</div>
 ${TOOL===0?`<div class="calc" aria-label="Calculator"><div class="scr" id="cScr" role="status">${esc(CALC)||"0"}</div>${CKEYS.map(([k,cls,kb,nm])=>`<button data-k="${k}" class="${cls}" title="${nm?nm+" · ":""}key: ${kb}">${k}</button>`).join("")}<div class="cap" id="cAns" style="grid-column:1/-1;text-align:right">${CANS!==""?"Ans = "+esc(CANS):""}</div></div><p class="cap" style="margin-top:10px">Only what 4PH1 needs: standard form, powers, roots and sine (degrees).</p>`
 :TOOL===1?`${EQS.map(([g,L])=>`<h3 class="eqh">${g}</h3><ul class="eqs">${L.map(([w,y,id,po])=>`<li${po?' class="po"':""}>${w?`<span class="eqn">${esc(w)}</span>`:""}${y?`<span class="sym eqn">${esc(y)}</span>`:""}${po?`<span class="cap">Physics only</span>`:""}</li>`).join("")}</ul>`).join("")}<p class="cap" style="margin-top:12px">As on Pearson's 4PH1 equations list, given in the exam (June 2025 to 2027): words and symbols.</p>`
 :TOOL===2?`${UNITS.map(([g,L])=>`<h3 class="eqh">${g}</h3><table class="units">${L.map(([q,n,sy,po])=>`<tr${po?' class="po"':""}><td>${q}${po?' <span class="cap">Physics only</span>':""}</td><td>${n}</td><td class="sym">${sy}</td></tr>`).join("")}</table>`).join("")}<h3 class="eqh">Common prefixes</h3><table class="units">${PREF.map(([n,sy,v])=>`<tr><td>${n}</td><td class="sym">${sy}</td><td class="sym">${v}</td></tr>`).join("")}</table>`
 :`<ul class="eqs">${KEYS.map(([k,d])=>`<li><b>${k}</b><br>${esc(d)}</li>`).join("")}</ul>`}</div>`}
let CANS="",CJUST=false;
const CKEYS=[["C","cfn","Delete","Clear"],["⌫","cfn","Backspace","Back"],["(","cop","("],[")","cop",")"],
 ["sin","cfn","s","Sine, degrees"],["sin⁻¹","cfn","Shift+S","Inverse sine, degrees"],["x²","cfn","^","Square"],["√","cfn","r","Square root"],
 ["7","cnum","7"],["8","cnum","8"],["9","cnum","9"],["÷","cop","/"],["4","cnum","4"],["5","cnum","5"],["6","cnum","6"],["×","cop","*"],
 ["1","cnum","1"],["2","cnum","2"],["3","cnum","3"],["−","cop","-"],["0","cnum","0"],[".","cnum","."],["×10ⁿ","cfn","e","Times ten to the power"],["+","cop","+"],
 ["Ans","cfn wide","a","Last answer"],["=","main wide","Enter"]];
const CKB={"/":"÷","*":"×","x":"×","X":"×","-":"−","+":"+","(":"(",")":")",".":".",",":".","Enter":"=","=":"=","Backspace":"⌫","Delete":"C","a":"Ans","A":"Ans","e":"×10ⁿ","E":"×10ⁿ","s":"sin","S":"sin⁻¹","^":"x²","r":"√","R":"√"};
addEventListener("keydown",e=>{const d=$("#drawer");if(!d||!d.classList.contains("open")||TOOL!==0||e.ctrlKey||e.metaKey||e.altKey||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
 const k=/^[0-9]$/.test(e.key)?e.key:CKB[e.key];if(!k)return;e.preventDefault();calcPress(k);const b=d.querySelector(`[data-k="${CSS.escape(k)}"]`);if(b){b.classList.add("press");setTimeout(()=>b.classList.remove("press"),120)}});
function calcEval(x){let e=x.replace(/Ans/g,"("+(CANS||"0")+")").replace(/×10ⁿ/g,"*10**").replace(/×/g,"*").replace(/÷/g,"/").replace(/−/g,"-").replace(/²/g,"**2").replace(/sin⁻¹\(/g,"ASIN(").replace(/sin\(/g,"SIN(").replace(/√\(/g,"SQRT(");
 if(/[^0-9+\-*/().e ]/.test(e.replace(/ASIN|SIN|SQRT/g,"")))throw 0;
 const v=Function("SIN","ASIN","SQRT","return ("+e+")")(d=>Math.sin(d*Math.PI/180),y=>Math.asin(y)*180/Math.PI,Math.sqrt);
 if(!isFinite(v))throw 0;return String(+v.toPrecision(10))}
function calcPress(k){const fn={"sin":"sin(","sin⁻¹":"sin⁻¹(","√":"√(","x²":"²"};
 if(k==="C")CALC="";else if(k==="⌫")CALC=CALC.endsWith("Ans")?CALC.slice(0,-3):/(sin⁻¹\(|sin\(|√\()$/.test(CALC)?CALC.replace(/(sin⁻¹\(|sin\(|√\()$/,""):CALC.slice(0,-1);
 else if(k==="="){if(!CALC)return;try{CALC=calcEval(CALC);CANS=CALC;CJUST=true}catch(e){CALC="Error"}}
 else{if(CALC==="Error")CALC="";const op=/^(÷|×|−|\+|x²|×10ⁿ)$/.test(k);if(CJUST&&!op)CALC="";CJUST=false;CALC+=fn[k]||k}
 $("#cScr").textContent=CALC||"0";const a=$("#cAns");if(a)a.textContent=CANS!==""?"Ans = "+CANS:""}
function openTools(i){if(i!=null)TOOL=i;const d=$("#drawer");d.innerHTML=toolHTML();d.classList.add("open");bindTools();$("#toolClose").focus()}
function bindTools(){$("#toolClose").onclick=()=>{$("#drawer").classList.remove("open");$("#toolBtn").focus()};$$("#drawer [data-tool]").forEach(b=>b.onclick=()=>{TOOL=+b.dataset.tool;openTools()});$$("#drawer [data-k]").forEach(b=>b.onclick=()=>calcPress(b.dataset.k))}

/* ---------- the one pop-up shell ---------- */
let MFROM=null;
function openModal(title,html){MFROM=document.activeElement;$("#mTitle").innerHTML=title;$("#mBody").innerHTML=html;$("#modal").classList.add("open");$("#mClose").focus()}
function closeModal(){$("#modal").classList.remove("open");if(MFROM&&MFROM.focus)MFROM.focus()}

/* ---------- router ---------- */
let LAST="",SCROLL=true,FOCUS=false;
const ALIAS={codex:"observatory",tech:"observatory",replay:"observatory",home:"bridge"};
function route(){const h=(location.hash||"#bridge").slice(1),m=h.match(/^([a-z]+)(?:-(.+))?$/)||["","bridge"];let v=ALIAS[m[1]]||m[1],arg=m[2];
 if(v==="chart"&&arg==="list")CHART="list";if(!V[v])v="bridge";if(!GAME&&v==="observatory"){location.replace("#bridge");return}
 if(v==="star"&&/^S5[1-9]$/.test(arg||"")){location.replace("topic/radioactivity.html#"+arg);return}
 if(v==="star"&&!st(arg))arg=S[0].id;if(v==="quest"&&LAST!=="quest")Q={step:-1,ans:[],picked:null,ids:null};
 $("#view").innerHTML=V[v](arg);LAST=v;
 chrome({realm:"chart",star:"chart",quiz:"chart",quest:"bridge",paper:"missions",drill:"skills",lab:"sims"}[v]||v);bind();
 if(SCROLL)scrollTo(0,0);SCROLL=true;const h1=$("#view h1");if(h1&&FOCUS){h1.setAttribute("tabindex","-1");h1.focus({preventScroll:true})}FOCUS=true;
 document.title=(h1?h1.textContent+" · ":"")+"Lightkeeper"}
function rerender(){SCROLL=false;FOCUS=false;route()}
function setGame(on){GAME=on;try{localStorage.setItem("lk-game",on?"on":"off")}catch(e){}if(!on&&LAST==="observatory")location.hash="#bridge";else rerender()}
function bind(){
 $$("[data-help]").forEach(b=>b.onclick=()=>{const h=$("#help-"+b.dataset.help),o=!h.classList.contains("open");h.classList.toggle("open",o);b.setAttribute("aria-expanded",o)});
 $$("[data-c]").forEach(b=>b.onclick=()=>{CHART=b.dataset.c;rerender()});
 $$("[data-f]").forEach(b=>b.onclick=()=>{FILTER=b.dataset.f;rerender()});
 $$("[data-w]").forEach(b=>b.onclick=()=>{WORD=b.dataset.w;try{localStorage.setItem("lk-word",WORD)}catch(e){}rerender()});
 $$("[data-demo]").forEach(b=>b.onclick=()=>DEMO(b.dataset.demo));
 $$("[data-heat]").forEach(b=>b.onclick=()=>toast(esc(b.dataset.heat)));
 $$("#view [data-tool]").forEach(b=>b.onclick=()=>openTools(+b.dataset.tool));
 $$("[data-obs]").forEach(b=>b.onclick=()=>{OBS=b.dataset.obs;rerender();const t=$(`[role=tab][data-obs="${OBS}"]`);if(t){t.focus({preventScroll:b.getAttribute("role")==="tab"});if(b.getAttribute("role")!=="tab")t.scrollIntoView({block:"start",behavior:document.body.classList.contains("rm")?"auto":"smooth"})}});
 $$("[data-aset]").forEach(b=>b.onclick=()=>{ASET=b.dataset.aset;rerender()});
 $$("[data-card]").forEach(b=>b.onclick=()=>cardModal(b.dataset.card));
 $$("[data-book]").forEach(b=>b.onclick=()=>{const i=+b.dataset.book,bk=BOOKS[i],n=R.filter((r,j)=>armDone(j+1)).length;openModal(i<n?esc(bk.t):"Book "+(i+1),i<n?bookBody(bk,i):`<p>Books arrive in shelf order: complete your next arm (every star on it at Igniting star) for book ${n+1}.</p>`);$$("#mBody [data-demo]").forEach(x=>x.onclick=()=>DEMO(x.dataset.demo))});
 const fb=$("#freeBtn");if(fb)fb.onclick=()=>{OPENALL=true;try{localStorage.setItem("lk-open","all")}catch(e){}rerender()};
 $$("[data-open]").forEach(b=>b.onclick=()=>{OPENALL=b.dataset.open==="all";try{localStorage.setItem("lk-open",OPENALL?"all":"class")}catch(e){}rerender()});
 const swb=(id,fn)=>{const b=$("#"+id);if(b)b.onclick=()=>{const on=b.getAttribute("aria-checked")!=="true";fn(on);const nb=$("#"+id);if(nb)nb.focus()}};
 swb("setGame",on=>setGame(on));
 swb("setRm",on=>{document.body.classList.toggle("rm",on);try{localStorage.setItem("lk-rm",on?"1":"")}catch(e){}rerender()});
 swb("setBig",on=>{document.body.classList.toggle("big",on);try{localStorage.setItem("lk-big",on?"1":"")}catch(e){}rerender()});
 swb("setWord",on=>{WORD=on?"official":"student";try{localStorage.setItem("lk-word",WORD)}catch(e){}rerender()});
 const dx=$("#demoExport");if(dx)dx.onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(DS,null,1)],{type:"application/json"}));a.download="my-revision-data.json";a.click()};
 const dr=$("#demoReset");if(dr)dr.onclick=()=>{const keep=localStorage.getItem("lk-demo2");try{localStorage.removeItem("lk-demo2")}catch(e){}$("#resetNote").innerHTML=`Demo reset. <button class="quiet" id="undoReset" style="min-height:40px">${ic("undo",18)}Undo</button>`;$("#undoReset").onclick=()=>{try{if(keep)localStorage.setItem("lk-demo2",keep)}catch(e){}$("#resetNote").textContent="Restored."};setTimeout(()=>{if(!localStorage.getItem("lk-demo2"))location.reload()},6000)};
 /* review */
 const qs=$("#qStart");if(qs)qs.onclick=()=>{Q.ids=S.filter(fading).map(s=>s.id);Q.step=0;Q.picked=null;SCROLL=true;FOCUS=true;route()};
 const qList=()=>QUEST.filter(q=>Q.ids.includes(starOfPt(q.id).id));
 $$("[data-o]").forEach(b=>b.onclick=()=>{const q=qList()[Q.step];Q.picked=+b.dataset.o;Q.ans[Q.step]=Q.picked===q.a;SCROLL=false;FOCUS=false;route();const n=$("#qNext");if(n)n.focus()});
 const qn=$("#qNext");if(qn)qn.onclick=()=>{const qq=qList();Q.step++;Q.picked=null;
  if(Q.step>=qq.length){Q.ids.forEach(id=>{if(qq.every((q,k)=>starOfPt(q.id).id!==id||Q.ans[k])){st(id).pts.forEach(pid=>{const p=pt(pid);if(p.next!=null&&p.next<0){p.next=30;p.gap=30;p.inf=100}});DS.rescues=(DS.rescues||0)+1}});DS.wk3=1;dsSave();
   SCROLL=true;FOCUS=true;route();setTimeout(()=>{const r=$(".relight");if(r)r.classList.add("won")},120);return}
  SCROLL=true;FOCUS=true;route()};
 const qa=$("#qAgain");if(qa)qa.onclick=()=>{["P7.5","P7.11","P7.12","P7.13"].forEach(id=>{const p=pt(id),o=P0.find(x=>x.id===id);Object.assign(p,{next:o.next,gap:o.gap,inf:o.inf})});Q={step:-1,ans:[],picked:null,ids:null};rerender()};
 /* confidence */
 $$("[data-cfv]").forEach(b=>b.onclick=()=>{const t=+((location.hash.match(/confidence-(\d)/)||[])[1]||4);CFV[t]=b.dataset.cfv;if(b.dataset.cfv==="one"&&ONE.i>=starsT(t).length)ONE.i=0;rerender()});
 $$("[data-one]").forEach(b=>b.onclick=()=>{ONE.i=Math.max(0,+b.dataset.one);rerender();const f=$("#view .rates button");if(f)f.focus()});
 $$("[data-cf]").forEach(b=>b.onclick=()=>{CF=b.dataset.cf;rerender()});
 $$("[data-rate]").forEach(b=>b.onclick=()=>{const id=b.dataset.rate,v=+b.dataset.v;setRating(id,v);const inOne=LAST==="confidence"&&$("#view .qprog");if(inOne)ONE.i++;rerender();
  const nb=inOne?$("#view .rates button"):$(`[data-rate="${id}"][data-v="${v}"]`);if(nb)nb.focus();const sn=$("#saveNote");if(sn)sn.textContent=`✓ Saved: ${st(id).n} is ${v}`});
 $$("[data-hf]").forEach(b=>b.onclick=()=>{HF=b.dataset.hf;rerender()});
 $$("[data-teach]").forEach(inp=>inp.onchange=()=>{const t=inp.dataset.teach;TEACH[t][inp.dataset.k]=offOf(inp.value);DS.teach=DS.teach||{};DS.teach[t]=TEACH[t];dsSave();rerender()});
 /* runner */
 $$("[data-ro]").forEach(b=>b.onclick=()=>{runCheck(+b.dataset.ro);SCROLL=false;FOCUS=false;route();const n=$("#rNext");if(n)n.focus()});
 const rf=$("#rForm");if(rf){const inp=$("#rIn");rf.onsubmit=e=>{e.preventDefault();if(RUN.done)return;if(!inp.value.trim()){inp.focus();toast("Have a go first: even a guess helps you remember.");return}runCheck(inp.value);SCROLL=false;FOCUS=false;route();const n=$("#rNext");if(n)n.focus()}}
 const rn=$("#rNext");if(rn)rn.onclick=()=>{const r=RUN;if(r.i<r.qs.length-1){r.i++;r.sel=null;r.typed="";r.done=false}else r.result=r.finish(r);SCROLL=LAST!=="lab";FOCUS=false;route();const f=$("#rIn")||$("#view [data-ro]")||$("#view .kick");if(f){if(!f.matches("button,input"))f.setAttribute("tabindex","-1");f.focus()}};
 $$("[data-rerun]").forEach(b=>b.onclick=()=>{RUN=null;if(LAST==="lab")labReset();rerender()});
 const ls=$("#labStep");if(ls)ls.onclick=()=>{LAB.n=LAB.n.map(v=>v&&Math.random()<.5?0:v);LAB.hist.push(LAB.n.filter(Boolean).length);rerender();const b=$("#labStep");if(b&&!b.disabled)b.focus();else $("#labReset").focus()};
 const lr=$("#labReset");if(lr)lr.onclick=()=>{labReset();rerender();$("#labStep").focus()};
 /* papers */
 $$("[data-pa]").forEach(t=>t.oninput=()=>{PS.ans[t.dataset.pa]=t.value});
 $$("[data-pchk]").forEach(b=>b.onclick=()=>{const l=b.dataset.pchk;if(!(PS.ans[l]||"").trim()&&!b.dataset.warned){b.dataset.warned=1;$("#pn-"+l).textContent="Have a go first. Press again to see the mark scheme anyway.";$("#pa-"+l).focus();return}PS.chk[l]=true;PS.tick[l]=PS.tick[l]||[];rerender();const h=$("#part-"+l+" .ms input");if(h)h.focus()});
 $$("[data-tick]").forEach(c=>c.onchange=()=>{PS.tick[c.dataset.tick][+c.dataset.j]=c.checked;rerender();const n=$(`[data-tick="${c.dataset.tick}"][data-j="${c.dataset.j}"]`);if(n)n.focus()});
 const psv=$("#pSave");if(psv)psv.onclick=()=>{paperSave();SCROLL=true;FOCUS=true;route()};
 const pa=$("#pAgain");if(pa)pa.onclick=()=>{PS=null;rerender()};
}
const P0=JSON.parse(JSON.stringify(P));
try{if(localStorage.getItem("lk-rm")||matchMedia("(prefers-reduced-motion: reduce)").matches)document.body.classList.add("rm");if(localStorage.getItem("lk-big"))document.body.classList.add("big")}catch(e){}
$("#storySw").onclick=()=>setGame(!GAME);
$("#toolBtn").onclick=()=>openTools();
$("#mClose").onclick=closeModal;
function closeDrawer(){const d=$("#drawer");if(d.classList.contains("open"))d.classList.remove("open")}
document.addEventListener("pointerdown",e=>{const d=$("#drawer");if(!d.classList.contains("open"))return;const t=e.target;if(d.contains(t)||t.closest("#toolBtn,[data-tool],#modal"))return;closeDrawer()},true);
addEventListener("blur",()=>setTimeout(()=>{if(document.activeElement&&document.activeElement.tagName==="IFRAME")closeDrawer()},0));$("#modal").onclick=e=>{if(e.target.id==="modal")closeModal()};
addEventListener("keydown",e=>{if(e.key==="Escape"){if($("#modal").classList.contains("open"))closeModal();else if($("#drawer").classList.contains("open"))$("#toolClose").click()}});
addEventListener("hashchange",()=>{if($("#modal").classList.contains("open"))$("#modal").classList.remove("open");route()});
route();

/* book reward pop-up: cloth cover, why to read it, and the extract (full text, or where John's pasted text goes) */
function bookBody(bk,i){const ex=bk.text?`<p>${esc(bk.text)}</p>`:`<p>${esc(bk.from)} \u2026</p><p class="small mut">Full extract to paste in: ${esc(bk.where)}, from \u201c${esc(bk.from)}\u201d to \u201c${esc(bk.to)}\u201d.</p>`;
 return `<div class="row" style="gap:24px;align-items:flex-start"><img class="bookcover" src="img/books/${bk.cover}" alt="${esc(bk.t)}: cloth cover">
 <div class="grow"><div class="kick">Book ${i+1} of 8 \u00b7 ${esc(bk.a)}</div><p style="margin-top:8px">${esc(bk.why)}</p>
 <blockquote class="extract">${ex}<footer class="small mut">${esc(bk.where)}${bk.edition?" \u00b7 "+esc(bk.edition):""}</footer></blockquote>
 <button class="main" data-demo="${bk.url?"the free online text":"the library catalogue"}" style="margin-top:14px">${bk.url?"Read it free":"Borrow it"}</button></div></div>`}
