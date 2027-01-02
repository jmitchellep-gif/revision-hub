/* Collection mock-up, version 2. Address: #look=1|2&v=main ; &v=g&g=0-2 (Books, Cards, Artefacts) ; &v=i&sec=0-4&i=0-8 ; &miss=plain|grey|slot ; #home=1 = Home. Version 1: display case, then the gallery wall. Version 2: one room, one row */
const M="../../../mockups/lightkeeper/",st=document.getElementById("stage");
const Q=["opening","first-star","rocket-built","launch","doors","core","all-lit","all-main"],QE=["Your first visit","Light your first star","Build all 15 parts of the rocket","Launch the rocket","After launch, light every star in one topic","Bring all 15 core skill stars to Main-sequence","Light every star","Bring every star to Main-sequence"];
const ALT={opening:M+"img/quotes/qc-williams-milkyway.jpg",launch:M+"img/moments/pale-blue-dot.jpg"};
const S=window.LK_SLOTS,by=s=>S.filter(x=>x.set===s),yr=c=>(c.line.match(/\d{4}/)||[""])[0];
const SETS=[
 {n:"Books",k:"book",got:5,items:BOOKS.map((b,i)=>({n:b.t,by:b.a,where:b.where.replace(/ \([^)]*\)$/,""),why:b.why,img:M+"img/books/"+b.cover.replace(".png",".webp"),need:`Make every star Main-sequence in ${i===7?"all 8":i+1+" of 8"} topics (5 done)`}))},
 {n:"Great Quotes",k:"gq",got:5,items:Q.map((id,i)=>{const q=LK_QUOTES[id];return{n:q.who,yr:q.yr,q:id==="launch"?"Consider again that dot. That’s here, that’s home, that’s us.":q.q,img:ALT[id]||"img/q-"+id+".webp",pic:!!ALT[id],need:QE[i]}})},
 {n:"A History of Rocketry",k:"hr",got:7,items:by("rocketry").map((c,i)=>({...c,own:c.need,n:c.name,yr:yr(c),img:c.img&&M+c.img,need:"Finish, then master, each of the 4 core skills (7 of 8 steps done)"}))},
 {n:"Iconic Photos",k:"ip",got:7,items:by("image").map(c=>({...c,own:c.need,n:c.name,yr:yr(c),img:M+c.img,need:"Light every star in all 8 topics (7 done)"}))},
 {n:"Artefacts",k:"art",got:9,items:LK_ARTEFACTS.map((a,i)=>({n:a.name,by:a.made,story:a.story,topic:["Core skills","Forces","Electricity","Waves","Energy","Matter","Magnetism","Radioactivity","Astrophysics"][a.t],img:`img/art-${i}.webp`}))}];
const P={};new URLSearchParams(location.hash.slice(1)).forEach((v,k)=>P[k]=v);
let look=P.look||"",dflt=P.look||"1",v=P.v||"main",g=+P.g||0,sec=+P.sec||0,i=+P.i||0,ret="",side=+P.side||(+P.sec===2||+P.sec===3?2:1),missing=P.miss||"plain",pages=1;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])),sv=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const L="M15 5l-7 7 7 7",R="M9 5l7 7-7 7",G="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z";
const BK="M19 12H5M11 6l-6 6 6 6",FW="M5 12h14M13 6l6 6-6 6",TN="M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5";
const IC={gq:'<path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" fill="currentColor"/>',hr:'<path d="M12 1.5c3 2.5 4.5 6 4.5 10v5h-9v-5c0-4 1.5-7.5 4.5-10zM7.5 13l-3 4v3l3-2zM16.5 13l3 4v3l-3-2zM10 18h4l-2 4.5z" fill="currentColor"/>',ip:'<circle cx="12" cy="12" r="5.5" fill="currentColor"/><ellipse cx="12" cy="12" rx="11" ry="4" fill="none" stroke="currentColor" stroke-width="1.8" transform="rotate(-20 12 12)"/>'};
const has=(s,k)=>k<SETS[s].got,isCard=s=>s>0&&s<4;
function face(s,k,f){const T=SETS[s],x=T.items[k],band=`<div class="band"><svg viewBox="0 0 24 24">${IC[T.k]}</svg>${T.n}<span class="n">${k+1} of 8</span></div>`;
 if(!has(s,k))return `<div class="c ${T.k} miss">${band}<div class="in"><div class="mk"><svg viewBox="0 0 24 24">${IC[T.k]}</svg></div></div></div>`;
 if(f===3)return T.k==="hr"?`<div class="c hr">${band}<div class="in" style="bottom:64px">${x.img?`<div class="phm" style="background-image:url(${x.img})"></div>`:""}<div class="yrm">${x.yr}</div></div></div>`:`<div class="c ip"><div class="full m" style="background-image:url(${x.img})"></div></div>`;
 const lis=`<ul>${(x.facts||[]).slice(0,T.k==="hr"?2:3).map(t=>`<li>${esc(t)}</li>`).join("")}</ul>`;
 if(T.k==="gq")return f===1?`<div class="c gq">${band}<div class="in"><div class="por">${x.pic?`<div class="pic" style="background-image:url(${x.img})"></div>`:`<img src="${x.img}" alt="">`}</div><div class="nm" ${x.n.length>16?'style="font-size:78px"':""}>${esc(x.n)}</div></div></div>`:
  `<div class="c gq"><div class="in" style="justify-content:center;top:92px"><div class="q" ${x.q.length>200?'style="font-size:46px"':""}>“${esc(x.q)}”</div><div class="who">${esc(x.n)}, ${x.yr}</div></div></div>`;
 if(T.k==="hr")return f===1?`<div class="c hr">${band}<div class="in"><div class="yr">${x.yr}</div></div></div>`:
  `<div class="c hr"><div class="in" style="top:84px">${x.img?`<div class="ph"><div class="phi" style="background-image:url(${x.img})"></div></div>`:""}<div class="t">${esc(x.n)}</div><div class="ln">${esc(x.line)}</div>${lis}${x.credit?`<div class="cr">Photo: ${esc(x.credit)}</div>`:""}</div></div>`;
 return f===1?`<div class="c ip">${band}<div class="in" style="justify-content:center"><div class="ipyr">${x.yr}</div><div class="t">${esc(x.n)}</div><div class="ln">${esc(x.line)}</div>${lis}</div></div>`:
  `<div class="c ip"><div class="full" style="background-image:url(${x.img})"></div><div class="fcr"${x.credit.split(";")[0].length>60?' style="font-size:30px"':""}>Photo: ${esc(x.credit.split(";")[0])}</div></div>`}
const GR=[{n:"Books",s:[0],one:"book"},{n:"Cards",s:[1,2,3],one:"card"},{n:"Artefacts",s:[4],one:"artefact"}],gOf=s=>s===0?0:s===4?2:1;
const sum=(ss,f)=>ss.reduce((a,s)=>a+f(SETS[s]),0),got=ss=>sum(ss,t=>t.got),tot=ss=>sum(ss,t=>t.items.length);
const show=s=>SETS[s].k==="gq"?1:3;   // small copies show the picture, without the small print
const cover=(k,h)=>{const x=SETS[0].items[k],m=has(0,k)?"":" "+missing,src=!m||missing==="grey"?x.img:missing==="plain"?"img/blank-book.webp":"";
 return `<span class="cov${m}" style="width:${h*.786}px;height:${h}px;${src?`background-image:url(${src})`:""}"></span>`};
const small=(s,k,h,names)=>{const x=SETS[s].items[k];
 if(s===0)return cover(k,h);
 if(s===4)return `<span class="obj" style="width:${h*.941}px;height:${h}px;background-image:url(${x.img})"><span style="font-size:${Math.max(14,h*.056)}px">${names||h>200?esc(x.n):""}</span></span>`;
 return `<span class="cw" style="--s:${h/1316};border-radius:${h/30}px;box-shadow:0 ${h/20}px ${h/10}px rgba(0,0,0,.5)">${face(s,k,has(s,k)||h<200?show(s):0)}</span>`};
const did=t=>t.replace(/^After launch, light/,"After launch, you lit").replace(/^Finish or master core skills \((\d) of 8\)/,"Step $1 of 8 in finishing and mastering the core skills").replace("Your first","On your first").replace(/^Light/,"You lit").replace(/^Build/,"You built").replace(/^Launch/,"You launched").replace(/^Bring/,"You brought");
const need=x=>`<p class="need"><b>Not found yet</b>${esc(x.need)}</p>`;
const turn=h=>`<button class="turn${side===2?" s2":""}" data-turn aria-label="Turn the card over" style="--s:${h/1316}"><span class="cw"><span class="f">${face(sec,i,1)}</span><span class="f b">${face(sec,i,2)}</span></span></button>`;
const sides=(x,y)=>has(sec,i)?`<div class="tc" style="left:${x}px;top:${y}px"><button class="pill" data-turn>${sv(TN)}Turn over</button></div>`:"";
const at=(x,y,h)=>`<div class="ctr" style="left:${x}px;top:${y}px">${h}</div>`;
const nm=(s,k)=>s===0||has(s,k)?SETS[s].items[k].n:"Not found yet",tip=(s,k)=>has(s,k)?nm(s,k):(s===0?nm(s,k)+". ":"")+"Not found yet. "+SETS[s].items[k].need;
const item=(s,k,h)=>`<button class="it" data-open="${s},${k}" data-t="${s},${k}" aria-label="${esc(tip(s,k))}">${h}</button>`;
/* the open book. Version 1: one small paper strip right under it. Version 2: paper tabs on its page edges. */
const reader=(cx,y,w,sty)=>{const b=y+w*1.2725;return `<i class="bs" style="left:${cx-w+4}px;top:${y+8}px;width:${2*w-8}px;height:${w*1.2725-12}px"></i><iframe title="${esc(SETS[0].items[i].n)}" src="reader.html?b=${i}&open=1&w=${w}&gap=0&out=1" style="left:${cx-w-20}px;top:${y}px;width:${2*w+40}px;height:${w*1.2725+40}px"></iframe>`+(sty==="under"?
 `<div class="pu" style="left:${cx}px;top:${b+9}px" hidden><button data-pg="-1">${sv(L)}Page back</button><span class="pgs"></span><button data-pg="1">Next page${sv(R)}</button></div>`:
 `<button class="pt l" data-pg="-1" style="right:${1470-(cx-w+3)}px;top:${y+w*.53}px">${sv(L)}<span>Page<br>back</span></button><button class="pt r" data-pg="1" style="left:${cx+w-3}px;top:${y+w*.53}px"><span>Next<br>page</span>${sv(R)}</button><div class="pgs" style="left:${cx}px;top:${b+8}px"></div>`)};

/* everything at a glance: the same three rows in every look */
const X0=250,X1=1414,XW=X1-X0;
const rail=(y0,y1,n,ss,attr,cls="")=>`<button class="rail ${cls}" ${attr} style="top:${y0}px;height:${y1-y0}px"><b>${n}${sv(R)}</b><span>${got(ss)} of ${tot(ss)}</span></button>`;
const panel=(y0,y1,sh)=>look==="2"&&sh?`<i class="sh" style="left:${X0-10}px;right:${1470-X1-10}px;top:${y1-8}px"></i>`:"";
const along=(s,h,foot,names)=>{const n=SETS[s].items.length,e=look==="1"&&s!==4?14:0,w=(XW-2*e)/n,f=s===4?.966:1;return SETS[s].items.map((_,k)=>`<div class="cell" style="left:${X0+e+k*w}px;width:${w}px;top:${foot-h*f}px">${item(s,k,small(s,k,h,names))}</div>`).join("")};
function main(){let h=panel(92,290,1)+panel(306,606)+panel(622,824,1);
 h+=rail(92,290,"Books",[0],'data-g="0"')+rail(306,606,"Cards",[1,2,3],'data-g="1"')+rail(622,824,"Artefacts",[4],'data-g="2"');
 h+=along(0,166,look==="1"?286:look==="2"?281:275)+along(4,190,look==="1"?820:815,1);
 const w=XW/3;if(look==="1")h+=`<i class="ledge" style="left:${X0}px;width:${XW}px;top:462px"></i>`;
 [1,2,3].forEach((s,c)=>{const x=X0+c*w;h+=`<button class="st" data-open="${s},0" style="left:${x+17}px;width:${w-34}px;top:312px"><b>${SETS[s].n}</b><span>${SETS[s].got} of 8</span></button>`;
  const q=(w-30)/4;h+=SETS[s].items.map((_,k)=>`<div class="cell" style="left:${x+15+(k%4)*q}px;width:${q}px;top:${k<4?348:look==="1"?488:475}px">${item(s,k,small(s,k,114))}</div>`).join("")});
 return h}
function cards(){return [1,2,3].map((s,c)=>{const y0=92+c*247,y1=y0+230;return panel(y0,y1,1)+rail(y0,y1,SETS[s].n,[s],`data-open="${s},0"`,"set")+along(s,186,y1-(look==="1"?4:look==="2"?9:19))}).join("")}
function grid(s){const T=SETS[s],n=T.items.length,c=n>8?5:4;return (look==="2"?(s===4?[408,768]:[378,724]).map(y=>`<i class="sh" style="top:${y}px"></i>`).join(""):"")+T.items.map((_,k)=>{const r=k<c?0:1,m=r?n-c:c,col=r?k-c:k,cx=p=>735+(col-(m-1)/2)*p;
 if(look==="1"){const w=1250/c,y=r?770:404;return `<div class="cell" style="left:${cx(w)-w/2}px;width:${w}px;top:${y-(s===4?.966*276-4:274)}px">${item(s,k,small(s,k,s===4?276:266))}</div>${s===4?"":`<div class="abs nmx lip${has(s,k)?"":" m"}" style="left:${cx(w)-w/2}px;width:${w}px;top:${y+10}px;font-size:16px;white-space:nowrap">${esc(nm(s,k))}</div>`}`}
 if(look==="2"&&s===4){const w=268;return `<div class="cell" style="left:${cx(w)-w/2}px;width:${w}px;top:${(r?772:412)-.966*324}px">${item(s,k,small(s,k,324))}</div>`}
 const w=330,ih=286;return `<div class="cell" style="left:${cx(w)-w/2}px;width:${w}px;top:${94+r*346}px">${item(s,k,small(s,k,ih)+(`<span class="plq in${has(s,k)?"":" m"}"><b style="font-size:17px">${esc(nm(s,k))}</b></span>`))}</div>`}).join("")}

const big=(cx,foot,h)=>at(cx,foot-.466*h,`<span class="obj" style="width:${h*.941}px;height:${h}px;background-image:url(${SETS[4].items[i].img})"><span style="font-size:${h*.044}px">${SETS[4].items[i].topic}</span></span>`);
const label=(x,y,s,k,w,here)=>{const t=SETS[s].items[k],f=has(s,k),own=s===0||f;return `<div class="plq${f?"":" m"}${here?" here":""}" style="left:${x}px;top:${y}px;${w?`width:max-content;max-width:${w}px;white-space:normal`:""}"><b>${esc(own?t.n:"Not found yet")}</b>${here&&s===0?`<i>${esc(t.by)}${f?" · "+esc(t.where):""}</i>`:""}</div>`};
/* version 1: the gallery wall. The neighbours themselves stand either side, named; clicking one brings it to the middle */
function V1(){const T=SETS[sec],x=T.items[i],f=has(sec,i),F=720;let h="";
 for(const d of[-1,1]){const k=i+d;if(!T.items[k])continue;const cx=735+d*(sec===4?600:sec===0?592:500),nh=sec===0?250:sec===4?290:360;
  h+=`<div class="nb" style="left:${cx}px;top:${F+(sec===4?22-nh*.966:-nh-(isCard(sec)?118:0))}px"><button class="it" data-i="${k}" data-t="${sec},${k}" aria-label="${esc(tip(sec,k))}">${small(sec,k,nh,1)}</button></div>`+(sec===4||isCard(sec)&&!has(sec,k)?"":label(cx,742,sec,k,250))}
 h+=`<div class="in1">`;
 if(sec===0)h+=(f?reader(735,90,402,"under"):at(735,345,cover(i,500))+`<div class="abs" style="left:0;right:0;top:612px;text-align:center">${need(x)}</div>`)+label(735,742,0,i,0,1);
 else if(sec===4)h+=big(528,742,620)+`<div class="abs note" style="left:796px;width:404px;top:350px"><h2>${esc(x.n)}</h2><p class="by">${esc(x.by)}</p><p>${esc(x.story)}</p></div>`;
 else h+=at(735,366,f?turn(560):small(sec,i,560))+(f?sides(735,656)+label(735,742,sec,i,0,1):`<div class="abs" style="left:0;right:0;top:742px;text-align:center">${need(x)}</div>`);
 return h+"</div>"}
/* version 2: one room. The whole set stands along the bottom; the one you picked has come out of the row, and its gap holds its name */
function V2(){const T=SETS[sec],x=T.items[i],f=has(sec,i),n=T.items.length,rh=sec===4?186:136,w=sec===4?148:sec===0?146:134,X=k=>735+(k-(n-1)/2)*w,F=812;
 let h=T.items.map((_,k)=>k===i?`<div class="gap${has(sec,k)?"":" m"}" style="left:${X(k)}px;width:${w-16}px;top:${F-rh+(sec===4?10:0)}px;height:${rh-(sec===4?10:0)}px"><b>${esc(nm(sec,k))}</b></div>`:`<div class="cell" style="left:${X(k)-w/2}px;width:${w}px;top:${F-(sec===4?rh*.966:rh)}px"><button class="it" data-i="${k}" data-t="${sec},${k}" aria-label="${esc(tip(sec,k))}">${small(sec,k,rh,1)}</button></div>`).join("");
 h+=`<div class="in2" style="transform-origin:${X(i)}px 745px">`;
 if(sec===0)h+=f?reader(735,90,402,"edge"):at(600,368,cover(i,500))+`<div class="abs note" style="left:836px;width:430px;top:368px"><h2>${esc(x.n)}</h2><p class="by">${esc(x.by)}</p>${need(x).replace('class="need"','class="need" style="margin-top:22px"')}</div>`;
 else if(sec===4)h+=`<i class="sh" style="left:290px;right:760px;top:606px"></i>`+big(500,611,530)+`<div class="abs note" style="left:784px;width:470px;top:350px"><h2>${esc(x.n)}</h2><p class="by">${esc(x.by)}</p><p>${esc(x.story)}</p></div>`;
 else h+=at(735,343,f?turn(518):small(sec,i,518))+(f?sides(735,614):`<div class="abs note" style="left:980px;width:380px;top:368px">${need(x)}</div>`);
 return h+"</div>"}
function bar(){const cur=v==="main"?-1:v==="g"?g:gOf(sec),t=(k,n,ss,ic="")=>`<button data-g="${k}" aria-pressed="${k===cur}">${ic}${n}${ss?`<small>${got(ss)}/${tot(ss)}</small>`:""}</button>`;
 return `<div class="bar"><button class="pill" data-return>${sv(L)}Return</button><div class="tabs" role="group" aria-label="Collection">${t(-1,"Collection",0,sv(G))}${GR.map((q,k)=>t(k,q.n,q.s)).join("")}</div>${v==="i"&&isCard(sec)?`<div class="tabs sets" role="group" aria-label="Card sets">${[1,2,3].map(s=>`<button data-open="${s},0" data-set aria-pressed="${s===sec}">${SETS[s].n}</button>`).join("")}</div>`:`<div class="tally"><b>${got([0,1,2,3,4])}</b> of ${tot([0,1,2,3,4])} found</div>`}</div>`}
function home(){const b=(x,y,w,h,o,n)=>`<button style="left:${x}px;top:${y}px;width:${w}px;height:${h}px" ${o} aria-label="${esc(n)}" title="${esc(n)}"></button>`;
 return `<div class="home">${b(860,10,136,46,'data-g="-1"',"Collection")}${SETS[0].items.map((t,k)=>b(1265+k*16,108,16,82,`data-open="0,${k}"`,t.n)).join("")}${b(1240,214,70,70,'data-open="3,0"',"The Blue Marble")}${b(1311,214,68,74,'data-open="3,1"',"Earthrise")}</div>`}
/* hover (or Tab): what it is, or how to find it, beside the thing and never over it */
const LABELLED=(s,k)=>has(s,k)&&(s===4||s===1||v==="g"&&s===0||v==="i"&&look==="1");
function hint(t){const o=st.querySelector(".tip");if(o)o.remove();if(!t)return;const[s,k]=t.dataset.t.split(",").map(Number);if(LABELLED(s,k))return;
 const S0=st.getBoundingClientRect(),q=S0.width/1470,b=t.getBoundingClientRect(),e=document.createElement("div"),x=SETS[s].items[k],f=has(s,k);e.className="tip";
 e.innerHTML=(f||s===0?`<b>${esc(x.n)}</b>`:"")+(f?"":`<i>Not found yet</i><span>${esc(x.need)}</span>`);st.append(e);
 const l=(b.left-S0.left)/q,rt=(b.right-S0.left)/q,w=e.offsetWidth,h=e.offsetHeight,y=(b.top+b.height/2-S0.top)/q-h/2;
 e.style.left=(rt+12+w<1460?rt+12:l-12-w)+"px";e.style.top=Math.max(80,Math.min(830-h,y))+"px"}
st.addEventListener("mouseover",e=>hint(e.target.closest("[data-t]")));st.addEventListener("mouseleave",()=>hint());st.addEventListener("focusin",e=>hint(e.target.matches(":focus-visible")&&e.target.closest("[data-t]")));
/* under the mock-up, for John only: swaps the look and the missing books without changing the view */
const jo=document.getElementById("john");
function forJohn(){const o=(a,k,cur)=>a.map(([q,n])=>`<button data-${k}="${q}" aria-pressed="${q===cur}">${n}</button>`).join("");
 jo.innerHTML=`<b>For John only</b><span>Version</span>${o([["1","1 Case, then wall"],["2","2 One room"]],"look",look||dflt)}<span>Books not found yet</span>${o([["plain","Plain book"],["grey","Grey cover"],["slot","Empty space"]],"miss",missing)}`}
jo.onclick=e=>{const d=e.target.dataset;if(d.look){dflt=d.look;if(look)look=d.look;else{look=d.look;v="main"}}else if(d.miss)missing=d.miss;else return;draw()};
function draw(){const bgk=v==="main"?"main":v==="g"?(g===1?"cards":"all"):"one";st.className=look?"V"+look+" "+bgk:"";pages=1;
 st.innerHTML=look?'<div class="bg"></div>'+(v==="main"?main():v==="g"?(g===1?cards():grid(g?4:0)):(look==="1"?V1():V2()))+bar():home();forJohn();
 const p=look?{look,v,...(v==="g"?{g}:v==="i"?{sec,i,side}:{}),miss:missing}:{home:dflt};history.replaceState(null,"","#"+new URLSearchParams(p))}
if(P.home){dflt=P.home;look=""}
const pic=s=>s===2||s===3?2:1;
const go=k=>{if(k>=0&&k<SETS[sec].items.length){i=k;draw()}};
const page=d=>{const f=st.querySelector("iframe");if(f)f.contentWindow.postMessage({turn:d},"*")};
function back(){if(!look)return;if(v==="i"&&ret){v=ret;ret=""}else{dflt=look;look="";ret=""}draw()}
function key(k){if(k==="Escape")back();else if(look&&v==="i"){const d=k==="ArrowRight"?1:k==="ArrowLeft"?-1:0;if(d)pages>1?page(d):go(i+d)}}
const setSide=n=>{side=n;const t=st.querySelector(".turn");if(t)t.classList.toggle("s2",n===2);history.replaceState(null,"",location.hash.replace(/&side=\d/,"&side="+n))};
st.onclick=e=>{const t=e.target.closest("button");if(!t||t.disabled)return;const d=t.dataset;
 if("return"in d)back();
 else if(d.g){g=+d.g;v=g<0?"main":"g";ret="";look=look||dflt;draw()}
 else if(d.open){if(!("set"in d)&&look)ret=v;if(v==="g")g=gOf(+d.open[0]);[sec,i]=d.open.split(",").map(Number);side=pic(sec);v="i";look=look||dflt;draw()}
 else if(d.pg)page(+d.pg);else if(d.d)go(i+ +d.d);else if("turn"in d)setSide(3-side);else if(d.i)go(+d.i)};
addEventListener("keydown",e=>key(e.key));
addEventListener("message",e=>{const f=st.querySelector("iframe");if(!f||e.source!==f.contentWindow)return;if(e.data.key)key(e.data.key);
 if(e.data.n){pages=e.data.n;const q=e.data.p,o=pages>1;st.querySelector(".pgs").textContent=o?`Page ${q} of ${pages}`:"";const u=st.querySelector(".pu");if(u)u.hidden=!o;
  for(const[d,off]of[[-1,q<=1],[1,q>=pages]]){const t=st.querySelector(`[data-pg="${d}"]`);if(u)t.disabled=off;else t.hidden=off}}});
const fit=()=>{const k=Math.min(innerWidth/1470,(innerHeight-40)/840);st.style.transform=`scale(${k}) translate(-50%,-50%)`};addEventListener("resize",fit);fit();draw();
