// Draws every side as an SVG, 940 x 1316, in ChatGPT's frames.
const A='../a/',CG='Cormorant Garamond',cx=document.createElement('canvas').getContext('2d');
const wd=(t,f)=>{cx.font=f;return cx.measureText(t).width};
const im=(f,x=0,y=0,w=940,h=1316,o='')=>`<image href="${A+f}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none" ${o}/>`;
const tx=(t,x,y,f,s,c,o='')=>`<text x="${x}" y="${y}" font-family="${f}" font-size="${s}" fill="${c}" text-anchor="middle" ${o}>${t}</text>`;
const B=`font-weight="700" style="font-variant-numeric:lining-nums"`;
const defs=`<defs><mask id="win"><image href="${A}window.png" width="940" height="1316"/></mask><linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000"/><stop offset=".1" stop-color="#fff"/><stop offset=".9" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient></defs>`;
const svg=(id,b)=>`<svg id="${id}" width="940" height="1316" viewBox="0 0 940 1316">${defs}${b}</svg>`;
const SZ={};const load=f=>new Promise(r=>{const i=new Image;i.onload=()=>{SZ[f]=[i.naturalWidth,i.naturalHeight];r()};i.onerror=()=>{throw f};i.src=A+f});
const CREAM='#f6ead0',INK='#161f27',white=`style="paint-order:stroke;stroke:#14181c;stroke-opacity:.35;stroke-width:3px;stroke-linejoin:round"`;

async function rocketBack(c){
 const two=c.d.length>1,lt=c.l.length>1,top=c.top||(two?258:214),bot=c.bot||(lt?1062:1092),h=bot-top;let p='';
 if(c.path){const t=await(await fetch(A+'voyager-1-path-no-words.svg')).text();let s=t.slice(t.indexOf('<defs>'),t.lastIndexOf('</svg>'));
  const k=h/1120,x0=470-440*k,f=(w,x,y,a)=>`<text x="${x}" y="${y}" text-anchor="${a}" font-family="DM Sans" font-weight="500" font-size="${34/k}" ${gap?'fill="#000" stroke="#000" stroke-width="20" stroke-linejoin="round"':`fill="${INK}"`}>${w}</text>`;let gap=1;const lab=()=>f('Earth 1977',438,1118,'end')+f('Jupiter 1979',726,1136,'start')+f('Saturn 1980',706,985,'start'),cut=lab();gap=0;
  p=`<g transform="translate(${x0} ${top-130*k}) scale(${k})"><clipPath id="vy"><rect x="2" y="100" width="940" height="1216"/></clipPath><mask id="vm" maskUnits="userSpaceOnUse" x="0" y="0" width="940" height="1316"><rect width="940" height="1316" fill="#fff"/>${cut}</mask><g clip-path="url(#vy)" mask="url(#vm)">${s.replace(/stroke-width="([\d.]+)"/g,(m,a)=>`stroke-width="${a*1.5}"`)}</g>${lab()}</g>`}
 else{const[x,y,w]=c.box,k=840/w,[W,H]=SZ[c.img];
  p=`<clipPath id="r${c.id}"><rect x="50" y="${top}" width="840" height="${h}"/></clipPath><g clip-path="url(#r${c.id})"><rect x="50" y="${top}" width="840" height="${h}" fill="#000"/>${im(c.img,50-x*k,top-y*k,W*k,H*k)}</g>`}
 return svg('rocketry-'+c.id+'-back',im('f-steel.png')+`<clipPath id="curl"><rect x="44" y="588" width="18" height="140"/><rect x="878" y="588" width="18" height="140"/></clipPath>`+p+`<g clip-path="url(#curl)">${im(c.dk?'b-engr.png':'b-steel.png')}</g>`+
  tx(c.h,470,122,CG,58,INK,B)+c.d.map((t,i)=>tx(t,470,180+i*46,'DM Sans',37,'#222c35')).join('')+
  (c.c?`<text x="850" y="${bot+33}" text-anchor="end" font-family="DM Sans" font-size="27" fill="#222c35">${c.c}</text>`:'')+
  c.l.map((t,i)=>tx(t,470,(c.ly||(lt?1176:1204))+i*56,'Lora',45,INK)).join(''))}

function wrap(ps,s,max){const f=`400 ${s}px Lora`,fit=(t,m)=>{const o=[''];t.split(' ').forEach(w=>{const n=o[o.length-1],j=n?n+' '+w:w;if(wd(j,f)<=m)o[o.length-1]=j;else o.push(w)});return o};
 return ps.map(t=>{const n=fit(t,max).length;let m=max;while(m>200&&fit(t,m-8).length===n&&fit(t,m-8).every(l=>wd(l,f)<=m-8))m-=8;return fit(t,m)})}
function quoteBack(c){const ps=c.q.slice();ps[0]='“'+ps[0];ps[ps.length-1]+='”';const sag=c.pic;
 const top=sag?440:262,bot=sag?915:935;let s,L,lh,gap,h;
 for(s of[64,58,52,47,43]){if(s>(c.s||99))continue;L=c.L||wrap(ps,s,s<50?700:655);lh=s*(s<50?1.36:1.37);gap=s*.55;h=L.flat().length*lh+(L.length-1)*gap;if(h<=bot-top-20)break}
 let y=(top+bot)/2-h/2+lh*.72,t='';L.forEach((p,i)=>{if(i)y+=gap;p.forEach(l=>{t+=tx(l,470,y,'Lora',s,CREAM);y+=lh})});
 const base=sag?im('f-gold-front.png')+`<g mask="url(#win)">${im('sagan-back-1.png')}</g>`+`<g mask="url(#win)">${im('b-gold.png')}</g>`:im('f-gold-back.png');
 return svg('quotes-'+c.id+'-back',base+t+tx(c.y,470,1082,CG,78,CREAM,B))}

function quoteFront(c){let p='';
 const ring=`<g fill="none" stroke="#b9a272" opacity=".5"><circle cx="470" cy="520" r="352" stroke-width="1.6"/><circle cx="470" cy="520" r="360" stroke-width="1" opacity=".6"/>${[...Array(120)].map((_,i)=>{const a=i*3*Math.PI/180,r=i%5?332:322;return`<path d="M${470+r*Math.cos(a)} ${520+r*Math.sin(a)}L${470+345*Math.cos(a)} ${520+345*Math.sin(a)}" stroke-width="1" opacity=".5"/>`}).join('')}</g>`;
 if(c.whole){const[x,y,w,h]=c.trim,[W,H]=SZ[c.whole],k=962/h,pw=w*k,x0=470-pw/2;
  p=`<clipPath id="wh"><rect rx="24" x="${x0}" y="142" width="${pw}" height="962"/></clipPath><g clip-path="url(#wh)">${im(c.whole,x0-x*k,142-y*k,W*k,H*k)}</g><rect x="${x0-8}" y="134" width="${pw+16}"  height="978" rx="30" fill="none" stroke="#c9a96a" stroke-width="2"/>`+tx(c.c,470,1150,'DM Sans',27,CREAM)}
 else{const[W,H]=SZ[c.p],bb=c.bb,k=Math.min(800/(bb[2]-bb[0]),1026/(bb[3]-bb[1])),x=470-(bb[0]+bb[2])/2*k,y=1176-bb[3]*k,i=im(c.p,x,y,W*k,H*k);
  if(c.round){const hw=(bb[2]-bb[0])/2*k-1,l=470-hw,r=470+hw,d=`M${l} 1050C${l+80} 1124 330 1176 470 1176S${r-80} 1124 ${r} 1050V965C${r} 905 ${r-26} 872 ${r-84} 846`;p=ring+`<clipPath id="rd"><path d="${d}V0H${l}Z"/></clipPath><g clip-path="url(#rd)">${i}</g><path d="${d}" fill="none" stroke="#3a1a2c" stroke-width="5"/>`}else p=ring+i}
 return svg('quotes-'+c.id+'-front',im('f-gold-front.png')+p+tx('Great Quotes',470,109,CG,63,CREAM,B)+tx(c.n,470,1238,CG,77,CREAM,B))}

function iconicFront(c){const two=c.n.length>1;
 return svg('iconic-'+c.id+'-front',im('f-blue.png')+`<clipPath id="ci"><circle cx="470" cy="550" r="349"/></clipPath><g clip-path="url(#ci)">${im('g-'+c.g,120,200,700,700)}</g><circle cx="470" cy="550" r="350" fill="none" stroke="#4d9fe0" stroke-width="3"/>`+
  tx('Iconic Photos',470,109,CG,63,'#f5f0e6',B)+c.n.map((t,i)=>tx(t,470,(two?1008:1071)+i*88,CG,80,'#f5f0e6',B)).join('')+tx(c.y,470,1196,CG,78,'#f5f0e6',B))}
function iconicBack(c){const[W,H]=SZ[c.img],w=c.w,h=w*H/W;
 return svg('iconic-'+c.id+'-back',im('f-blue.png')+`<g mask="url(#win)"><rect width="940" height="1316" fill="#000"/>${h<1216?`<mask id="fade-${c.id}"><rect x="-900" y="${657.5-h/2}" width="2800" height="${h}" fill="url(#fg)"/></mask><g mask="url(#fade-${c.id})">`:'<g>'}${im(c.img,470-w/2+(c.dx||0),657.5-h/2,w,h)}</g></g>`+`<g mask="url(#win)">${im('b-blue.png')}</g>`+`<text x="800" y="1222" text-anchor="end" font-family="DM Sans" font-size="29" fill="#fff" ${white}>${c.c}</text>`)}

// the box round each portrait, without its empty edges
async function bbox(f){const i=new Image;i.src=A+f;await i.decode();const c=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;const g=c.getContext('2d');g.drawImage(i,0,0);const d=g.getImageData(0,0,c.width,c.height).data;let a=1e9,b=1e9,e=0,h=0;for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++)if(d[(y*c.width+x)*4+3]>40){a=Math.min(a,x);e=Math.max(e,x);b=Math.min(b,y);h=Math.max(h,y)}return[a,b,e,h]}
(async()=>{for(const f of['700 60px "'+CG+'"','400 60px Lora','400 30px "DM Sans"','500 30px "DM Sans"'])await document.fonts.load(f);
 const C=CARDS;for(const c of[...C.rocketry,...C.quotes,...C.iconic])for(const f of[c.img,c.whole,c.p])if(f)await load(f);
 for(const c of C.quotes)if(c.p)c.bb=await bbox(c.p);
 let o='';for(const c of C.rocketry)o+=await rocketBack(c);for(const c of C.quotes)o+=quoteFront(c)+quoteBack(c);for(const c of C.iconic)o+=iconicFront(c)+iconicBack(c);
 document.body.innerHTML=o;window.DONE=1})();
