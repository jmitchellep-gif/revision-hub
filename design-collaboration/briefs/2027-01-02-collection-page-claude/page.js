/* Collection mock-up: one pop-up, three looks. Address: #look=a|b|c&sec=0-4&i=0-8&all=1&side=2 ; no look = Home */
const M="../../../mockups/lightkeeper/",st=document.getElementById("stage");
const Q=["opening","first-star","rocket-built","launch","doors","core","all-lit","all-main"],QE=["Your first visit","Light your first star","Build all 15 parts of the rocket","Launch the rocket","After launch, light every star in one topic","Bring all 15 core skill stars to Main-sequence","Light every star","Bring every star to Main-sequence"];
const ALT={opening:M+"img/quotes/qc-williams-milkyway.jpg",launch:M+"img/moments/pale-blue-dot.jpg"};
const S=window.LK_SLOTS,by=s=>S.filter(x=>x.set===s),yr=c=>(c.line.match(/\d{4}/)||[""])[0];
const SETS=[
 {n:"Books",k:"book",got:5,items:BOOKS.map((b,i)=>({n:b.t,by:b.a,where:b.where.replace(/ \([^)]*\)$/,""),why:b.why,img:M+"img/books/"+b.cover.replace(".png",".webp"),need:`Make every star Main-sequence in ${i+1} of 8 topics (5 done)`}))},
 {n:"Great Quotes",k:"gq",got:5,items:Q.map((id,i)=>{const q=LK_QUOTES[id];return{n:q.who,yr:q.yr,q:id==="launch"?"Consider again that dot. That’s here, that’s home, that’s us.":q.q,img:ALT[id]||"img/q-"+id+".webp",pic:!!ALT[id],need:QE[i]}})},
 {n:"A History of Rocketry",k:"hr",got:7,items:by("rocketry").map((c,i)=>({...c,own:c.need,n:c.name,yr:yr(c),img:c.img&&M+c.img,need:"Finish, then master, each of the 4 core skills (7 of 8 steps done)"}))},
 {n:"Iconic Photos",k:"ip",got:7,items:by("image").map(c=>({...c,own:c.need,n:c.name,yr:yr(c),img:M+c.img,need:"Light every star in all 8 topics (7 done)"}))},
 {n:"Artefacts",k:"art",got:9,items:LK_ARTEFACTS.map((a,i)=>({n:a.name,by:a.made,story:a.story,topic:["Core skills","Forces","Electricity","Waves","Energy","Matter","Magnetism","Radioactivity","Astrophysics"][a.t],img:`img/art-${i}.webp`}))}];
const P={};new URLSearchParams(location.hash.slice(1)).forEach((v,k)=>P[k]=v);
let look=P.look||"",dflt=P.look||"a",sec=+P.sec||0,i=+P.i||0,all=P.all==="1",side=+P.side||(+P.sec===2||+P.sec===3?2:1);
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
const show=s=>SETS[s].k==="gq"?1:3;   // small copies show the picture, without the small print
const small=(s,k,h)=>{const x=SETS[s].items[k],g=has(s,k);
 if(s===0)return `<span class="cov${g?"":" miss"}" style="width:${h*.786}px;height:${h}px;background-image:url(${x.img})"></span>`;
 if(s===4)return `<span class="obj" style="width:${h*.941}px;height:${h}px;background-image:url(${x.img})"><span style="font-size:${Math.max(14,h*.056)}px">${h>150?esc(x.n):""}</span></span>`;
 return `<span class="cw" style="--s:${h/1316};border-radius:${h/30}px;box-shadow:0 14px 28px rgba(0,0,0,.5)">${face(s,k,show(s))}</span>`};
const did=t=>t.replace(/^After launch, light/,"After launch, you lit").replace(/^Finish or master core skills \((\d) of 8\)/,"Step $1 of 8 in finishing and mastering the core skills").replace("Your first","On your first").replace(/^Light/,"You lit").replace(/^Build/,"You built").replace(/^Launch/,"You launched").replace(/^Bring/,"You brought");
const need=x=>`<p class="need"><b>Not found yet</b>${esc(x.need)}</p>`;
const turn=(h)=>`<button class="turn${side===2?" s2":""}" data-turn aria-label="Turn the card over" style="--s:${h/1316}"><span class="cw"><span class="f">${face(sec,i,1)}</span><span class="f b">${face(sec,i,2)}</span></span></button>`;
const sides=(x,y)=>has(sec,i)?`<div class="tc" style="left:${x}px;top:${y}px"><button class="pill" data-turn>${sv(TN)}Turn over</button></div>`:"";
const reader=(cx,y,w,gap=0)=>`<iframe title="${esc(SETS[0].items[i].n)}" src="reader.html?b=${i}&open=1&w=${w}&gap=${gap}${look==="b"?"&out=1":""}" style="left:${cx-w-20}px;top:${y}px;width:${2*w+40}px;height:${w*1.2725+72+gap}px"></iframe>`;
const at=(x,y,h)=>`<div class="ctr" style="left:${x}px;top:${y}px">${h}</div>`;
const arrows=(x0,x1,y)=>`<button class="ar" data-d="-1" aria-label="Previous" style="left:${x0}px;top:${y}px" ${i?"":"disabled"}>${sv(L)}</button><button class="ar" data-d="1" aria-label="Next" style="left:${x1}px;top:${y}px" ${i<SETS[sec].items.length-1?"":"disabled"}>${sv(R)}</button>`;
const item=(k,h)=>`<button class="it" data-i="${k}" title="${esc(has(sec,k)||sec===0?SETS[sec].items[k].n:"Not found yet")}">${h}</button>`;
const nm=k=>has(sec,k)||sec===0?SETS[sec].items[k].n:"Not found yet";
const miss=k=>sec===0&&!has(0,k)?`<small class="ms">Not found yet</small>`:"";
function A(){const T=SETS[sec],x=T.items[i],g=has(sec,i);let h='<div class="bg"></div><div class="vig"></div>';
 if(all){const n=T.items.length,c=n>8?5:4,ih=sec===4?300:302;return h+T.items.map((_,k)=>{const r=k<c?0:1,m=r?n-c:c,col=r?k-c:k,w=sec===4?276:310;return `<div class="abs" style="left:${735+(col-(m-1)/2)*w-w/2}px;top:${84+r*372}px;width:${w}px;display:flex;justify-content:center">${item(k,small(sec,k,ih)+(sec===4?"":`<span class="nmx${has(sec,k)?"":" m"}" style="margin-top:10px;max-width:${w-16}px">${esc(nm(k))}${miss(k)}</span>`))}</div>`}).join("")}
 h+=arrows(40,1374,352);
 if(sec===0)h+=`<div class="abs" style="left:235px;right:235px;top:82px;text-align:center"><h2 style="font-size:26px">${esc(x.n)}</h2><p class="by" style="margin-top:3px">${esc(x.by)}${g?" · "+esc(x.where):""}</p></div>`+(g?reader(735,148,372,42):at(735,392,`<span class="cov" style="width:330px;height:420px;background-image:url(${x.img});filter:brightness(.72)"></span>`)+`<div class="abs" style="left:0;right:0;top:622px;text-align:center">${need(x)}</div>`);
 else if(sec===4)h+=at(520,392,`<span class="obj" style="width:610px;height:648px;background-image:url(${x.img})"><span style="font-size:28px">${x.topic}</span></span>`)+`<div class="abs" style="left:850px;width:460px;top:84px;height:600px;display:flex;flex-direction:column;justify-content:center"><h2>${esc(x.n)}</h2><p class="by">${esc(x.by)}</p><p style="font-size:19px;margin:18px 0 0">${esc(x.story)}</p></div>`;
 else h+=at(735,374,g?turn(584):small(sec,i,584))+(g?sides(735,680):`<div class="abs" style="left:0;right:0;top:674px;text-align:center">${need(x)}</div>`);
 return h+`<div class="strip">${T.items.map((_,k)=>`<button data-i="${k}" aria-pressed="${k===i}" title="${esc(nm(k))}">${small(sec,k,70)}</button>`).join("")}</div>`}
function B(){const T=SETS[sec],x=T.items[i],g=has(sec,i),n=T.items.length;let h='<div class="bg"></div>';
 if(all)return h+T.items.map((_,k)=>{const c=n>8?5:4,r=k<c?0:1,m=r?n-c:c,col=r?k-c:k,w=1250/c,y=r?770:404;return `<div class="abs" style="left:${735+(col-(m-1)/2)*w-w/2}px;top:${y-(sec===4?.966*276-4:274)}px;width:${w}px;display:flex;justify-content:center">${item(k,small(sec,k,sec===4?276:266))}</div>${sec===4?"":`<div class="abs nmx lip${has(sec,k)?"":" m"}" style="left:${735+(col-(m-1)/2)*w-w/2}px;width:${w}px;top:${y+17}px;font-size:16px;white-space:nowrap">${esc(nm(k))}${miss(k)}</div>`}`}).join("");
 h+=arrows(62,914,348);
 if(sec===0)h+=g?reader(516,172,372):at(516,418,`<span class="cov" style="width:362px;height:460px;background-image:url(${x.img});filter:brightness(.72)"></span>`);
 else if(sec===4)h+=at(516,656-.466*560,`<span class="obj" style="width:527px;height:560px;background-image:url(${x.img})"><span style="font-size:28px">${x.topic}</span></span>`);
 else h+=g?[1,2].map(f=>at(f===1?318:714,385,`<span class="cw" style="--s:${534/1316};border-radius:16px;box-shadow:0 22px 40px rgba(0,0,0,.6)">${face(sec,i,f)}</span>`)).join(""):at(516,385,small(sec,i,534));
 h+=`<div class="side"><h2>${esc(g||sec===0?x.n:T.n)}</h2>${sec===0||sec===4?`<p class="by">${esc(sec===0?x.by+(g?" · "+x.where:""):x.by)}</p>`:""}${!g?`<p></p>${need(x)}`:sec===0?`<p>${esc(x.why)}</p><div class="tc pgs" style="position:static;transform:none;margin-top:26px"></div>`:sec===4?`<p>${esc(x.story)}</p>`:`<p class="need" style="margin-top:28px"><b>Earned</b>${esc(did(sec===1?x.need:x.own))}</p>`}</div>`;
 const w=1290/n;return h+T.items.map((_,k)=>`<div class="abs" style="left:${90+k*w}px;width:${w}px;top:${sec===4?808-.966*106:708}px;display:flex;justify-content:center;${k===i?"":"filter:brightness(.86)"}">${k===i?`<span class="abs" style="left:50%;top:${sec===4?126:110}px;transform:translateX(-50%);width:84px;height:5px;border-radius:3px;background:#fff3d6;box-shadow:0 0 14px 3px #ffc46a"></span>`:""}${item(k,small(sec,k,sec===4?106:96))}</div>`).join("")}
function C(){const T=SETS[sec],x=T.items[i],g=has(sec,i),n=T.items.length;let h='<div class="bg"></div>';
 if(all)return h+(sec===4?'<i class="sh" style="top:390px"></i><i class="sh" style="top:720px"></i>':'')+T.items.map((_,k)=>{const c=n>8?5:4,r=k<c?0:1,m=r?n-c:c,col=r?k-c:k,w=1340/c;return `<div class="abs" style="left:${735+(col-(m-1)/2)*w-w/2}px;top:${(sec===4?92:92)+r*(sec===4?330:344)}px;width:${w}px;display:flex;justify-content:center">${item(k,small(sec,k,sec===4?312:282))}</div>${sec===4?"":`<div class="plq${has(sec,k)?"":" m"}" style="left:${735+(col-(m-1)/2)*w}px;top:${386+r*344}px;padding:3px 14px 4px"><b style="font-size:17px">${esc(nm(k))}</b>${miss(k)}</div>`}`}).join("");
 const nbh=sec===0?280:sec===4?380:400,ny=sec===4?728-.466*380:390;
 for(const d of sec===4?[]:[-1,1])if(T.items[i+d])h+=`<div class="ctr nb" style="left:${735+d*(sec===0?520:440)}px;top:${ny}px">${item(i+d,small(sec,i+d,nbh))}</div>`;
 h+=arrows(20,1394,362);
 if(sec===0)h+=g?reader(735,94,392,136):at(735,352,`<span class="cov" style="width:393px;height:500px;background-image:url(${x.img});filter:brightness(.75)"></span>`);
 else if(sec===4)h+=at(500,750-.466*640,`<span class="obj" style="width:602px;height:640px;background-image:url(${x.img})"><span style="font-size:28px">${x.topic}</span></span>`)+`<div class="abs" style="left:826px;width:500px;padding:0 22px;border-radius:18px;top:370px;transform:translateY(-50%);padding:24px 26px 28px;background:rgba(24,15,9,.72)"><h2>${esc(x.n)}</h2><p class="by" style="color:#f0e6d8">${esc(x.by)}</p><p style="font-size:19px;margin:18px 0 0">${esc(x.story)}</p></div>`;
 else h+=at(735,378,g?turn(568):small(sec,i,568))+sides(735,745);
 if(sec===0)h+=`<div class="plq" style="left:735px;top:${g?618:624}px"><b>${esc(x.n)}</b><i>${esc(x.by)}${g?" · "+esc(x.where):""}</i></div>`;
 if(!g)h+=`<div class="abs" style="left:0;right:0;top:752px;text-align:center">${need(x)}</div>`;
 return h}
function bar(){return `<div class="bar"><button class="pill" data-return>${sv(L)}Return</button><div class="tabs" role="group" aria-label="Collections">${SETS.map((t,k)=>`<button data-sec="${k}" aria-pressed="${k===sec}">${t.n}<small>${t.got}/${t.items.length}</small></button>`).join("")}</div><button class="pill" data-all aria-pressed="${all}">${sv(G)}View all</button></div>`}
function home(){const b=(x,y,w,h,s,k,a,n)=>`<button style="left:${x}px;top:${y}px;width:${w}px;height:${h}px" data-open="${s},${k},${a}" aria-label="${esc(n)}" title="${esc(n)}"></button>`;
 return `<div class="home">${b(860,10,136,46,0,0,1,"Collection")}${SETS[0].items.map((t,k)=>b(1265+k*16,108,16,82,0,k,0,t.n)).join("")}${b(1240,214,70,70,3,0,0,"The Blue Marble")}${b(1311,214,68,74,3,1,0,"Earthrise")}</div>`}
function draw(){st.className=look?look.toUpperCase()+(all?" all":" one"):"";st.innerHTML=look?({a:A,b:B,c:C}[look]())+bar():home();
 const p=look?{look,sec,i,...(all?{all:1}:{}),side}:{};history.replaceState(null,"","#"+(look?new URLSearchParams(p):"home="+dflt))}
if(P.home){dflt=P.home;look=""}
const pic=s=>s===2||s===3?2:1;
const go=(k,same)=>{if(k>=0&&k<SETS[sec].items.length){i=k;if(!same)side=pic(sec);all=false;draw()}};
function key(k){if(k==="Escape"){if(look){dflt=look;look="";draw()}}else if(look&&!all){if(k==="ArrowRight")go(i+1,1);if(k==="ArrowLeft")go(i-1,1)}}
const setSide=n=>{side=n;const t=st.querySelector(".turn");if(t)t.classList.toggle("s2",n===2);history.replaceState(null,"",location.hash.replace(/&side=\d/,"")+"&side="+n)};
st.onclick=e=>{const t=e.target.closest("button");if(!t||t.disabled)return;const d=t.dataset;if("return"in d)key("Escape");else if(d.sec){sec=+d.sec;i=0;side=pic(sec);draw()}else if("all"in d){all=!all;side=pic(sec);draw()}else if(d.pg)st.querySelector("iframe").contentWindow.postMessage({turn:+d.pg},"*");else if(d.d)go(i+ +d.d,1);else if("turn"in d)setSide(3-side);else if(d.side)setSide(+d.side);else if(d.open){[sec,i,all]=d.open.split(",").map(Number);all=!!all;side=pic(sec);look=dflt;draw()}else if(d.i)go(+d.i)};
addEventListener("keydown",e=>key(e.key));addEventListener("message",e=>{const f=st.querySelector("iframe");if(!f||e.source!==f.contentWindow)return;if(e.data.key)key(e.data.key);const t=st.querySelector(".pgs");if(e.data.n&&t){t.innerHTML=`<button data-pg="-1" aria-label="Previous pages" ${e.data.p>1?"":"disabled"}>${sv(BK)}</button><span>Page ${e.data.p} of ${e.data.n}</span><button data-pg="1" aria-label="Next pages" ${e.data.p<e.data.n?"":"disabled"}>${sv(FW)}</button>`}});
const fit=()=>{const k=Math.min(innerWidth/1470,innerHeight/840);st.style.transform=`scale(${k}) translate(-50%,-50%)`};addEventListener("resize",fit);fit();draw();
