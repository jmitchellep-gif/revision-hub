// Draws every side as an SVG, 940 x 1316, in ChatGPT's frames.
const A='../a/',CG='Cormorant Garamond',cx=document.createElement('canvas').getContext('2d');
const wd=(t,f)=>{cx.font=f;return cx.measureText(t).width};
const im=(f,x=0,y=0,w=940,h=1316,o='')=>`<image href="${A+f}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none" ${o}/>`;
const tx=(t,x,y,f,s,c,o='')=>`<text x="${x}" y="${y}" font-family="${f}" font-size="${s}" fill="${c}" text-anchor="middle" ${o}>${t}</text>`;
const B=`font-weight="700" style="font-variant-numeric:lining-nums"`;
const defs=`<defs><filter id="ink" color-interpolation-filters="sRGB"><feColorMatrix values="0 0 0 0 .086 0 0 0 0 .133 0 0 0 0 .173 0 0 0 1.3 0"/></filter><linearGradient id="nS" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#d9dfe3"/><stop offset=".45" stop-color="#f3f6f7"/><stop offset="1" stop-color="#9fb0ba"/></linearGradient><mask id="win"><image href="${A}window.png" width="940" height="1316"/></mask><linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000"/><stop offset=".1" stop-color="#fff"/><stop offset=".9" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient></defs>`;
const svg=(id,b)=>`<svg id="${id}" width="940" height="1316" viewBox="0 0 940 1316">${defs}${b}</svg>`;
const SZ={};const load=f=>new Promise(r=>{const i=new Image;i.onload=()=>{SZ[f]=[i.naturalWidth,i.naturalHeight];r()};i.onerror=()=>{throw f};i.src=A+f});
const CREAM='#f6ead0',INK='#161f27',white=`style="paint-order:stroke;stroke:#14181c;stroke-opacity:.35;stroke-width:3px;stroke-linejoin:round"`;

async function rocketBack(c){
 const two=c.d.length>1,lt=c.l.length>1,top=c.top||(two?258:214),bot=c.bot||(lt?1062:1092),h=bot-top;let p='';
 if(c.path){const t=await(await fetch(A+'voyager-1-path-no-words.svg')).text();let s=t.slice(t.indexOf('<defs>'),t.lastIndexOf('</svg>'));
  const k=h/1120,x0=470-440*k,f=(w,x,y,a)=>`<text x="${x}" y="${y}" text-anchor="${a}" font-family="DM Sans" font-weight="500" font-size="${34/k}" ${gap?'fill="#000" stroke="#000" stroke-width="20" stroke-linejoin="round"':`fill="${INK}"`}>${w}</text>`;let gap=1;const lab=()=>f('Earth 1977',438,1118,'end')+f('Jupiter 1979',712,1136,'start')+f('Saturn 1980',706,985,'start'),cut=lab();gap=0;
  p=`<g transform="translate(${x0} ${top-130*k}) scale(${k})"><clipPath id="vy"><rect x="2" y="100" width="940" height="1216"/></clipPath><mask id="vm" maskUnits="userSpaceOnUse" x="0" y="0" width="940" height="1316"><rect width="940" height="1316" fill="#fff"/>${cut}</mask><g clip-path="url(#vy)" mask="url(#vm)">${s.replace(/marker-end="[^"]*"/g,'').replace(/stroke-width="([\d.]+)"/g,(m,a)=>`stroke-width="${a*1.5}"`)}</g>${lab()}<image href="${A}o-voyager.png" x="-22" y="112" width="250" height="293"/></g>`}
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
 if(c.blank)p=ring;else if(c.whole){const[x,y,w,h]=c.trim,[W,H]=SZ[c.whole],k=962/h,pw=w*k,x0=470-pw/2;
  p=`<clipPath id="wh"><rect rx="24" x="${x0}" y="142" width="${pw}" height="962"/></clipPath><g clip-path="url(#wh)">${im(c.whole,x0-x*k,142-y*k,W*k,H*k)}</g><rect x="${x0-8}" y="134" width="${pw+16}"  height="978" rx="30" fill="none" stroke="#c9a96a" stroke-width="2"/>`+tx(c.c,470,1150,'DM Sans',27,CREAM)}
 else{const[W,H]=SZ[c.p],bb=c.bb,k=Math.min(800/(bb[2]-bb[0]),1026/(bb[3]-bb[1])),x=470-(bb[0]+bb[2])/2*k,y=1176-bb[3]*k,i=im(c.p,x,y,W*k,H*k);
  if(c.round){const hw=(bb[2]-bb[0])/2*k-1,l=470-hw,r=470+hw,d=`M${l} 1050C${l+80} 1124 330 1176 470 1176S${r-80} 1124 ${r} 1050V965C${r} 905 ${r-26} 872 ${r-84} 846`;p=ring+`<clipPath id="rd"><path d="${d}V0H${l}Z"/></clipPath><g clip-path="url(#rd)">${i}</g><path d="${d}" fill="none" stroke="#3a1a2c" stroke-width="5"/>`}else p=ring+i}
 return svg('quotes-'+c.id+'-front',im('f-gold-front.png')+p+tx('Great Quotes',470,109,CG,63,CREAM,B)+tx(c.n,470,c.note?1196:1238,CG,77,CREAM,B)+(c.note?tx(c.note,470,1242,CG,38,CREAM,B):''))}

// one flight path across all eight rocketry fronts; each craft is a small picture sitting on it
const P1='M0,905C140 905 280 905 420,905C486.67 905 553.33 870.25 620,853.45C883.33 787.07 1146.67 675.38 1410,658.62C1723.33 638.68 2036.67 624.28 2350,624.28C2663.33 624.28 2976.67 645.82 3290,645.82C3630 645.82 3970 566.52 4310,501.52C4566.67 452.45 4823.33 346.1 5080,274.57C5186.67 244.85 5293.33 231.88 5400,190C5463.33 165.13 5526.67 107.82 5590,45C5610 25 5630 -11.7 5650,-40';
const P2='M5720 905C5760 745 5900 632.01 6110 632.01C6400 632.01 6600 649.2 6850 649.2C7010 649.2 7080 649.2 7150 690';
const FR=[['1926','12.5 m'],['1944','175 km'],['1957','939 km'],['1961','327 km'],['1969','384,400 km'],['1977','25.9 billion km'],['2008','643 km'],['2026','277 km']];
function rocketFront(i,small){const[y,l]=FR[i],Y=[853,658.6,624.3,645.8,501.5,262,632,649][i],c=(f,w,h,x,yy,r=0)=>`<g transform="translate(${x} ${yy}) rotate(${r})"><image href="${A+f}" x="${-w/2}" y="${-h/2}" width="${w}" height="${h}"/></g>`;
 const K=1.35;let o='',dx=i==4?550:i?470:620,dot=`<circle cx="${dx}" cy="${Y}" r="19" fill="#16222c" stroke="#e6e7e9" stroke-width="6"/>`;
 if(i==4&&small){const R=120;o=`<image href="${A}moon-c.png" x="${550-.399*R-R}" y="${Y+.012*R-R}" width="${2*R}" height="${2*R}"/><circle cx="${550-.399*R}" cy="${Y+.012*R}" r="${R}" fill="none" stroke="#16222c" stroke-width="2"/>`;dot='<circle cx="550" cy="501.5" r="10" fill="#16222c" stroke="#e6e7e9" stroke-width="4"/>'}
 else if(small){dot='';o=[()=>c('o-goddard.png',135,320,280,747),()=>c('o-v2.png',72,286,470,Y,58),()=>c('c-sputnik.png',270*K,128*K,310,Y+4),()=>c('c-vostok.png',230*K,114*K,470,Y-2),0,()=>c('o-voyager.png',240,270,400,Y+40),()=>c('o-falcon1.png',26,310,470,Y,70),()=>c('o-starship.png',160,309,590,752)][i]()}
 const[lx,ly]=small?[[620,750],[470,835],[470,805],[470,820],[502,715],[470,520],[470,800],[330,810]][i]:[[470,770],0,0,0,[550,671]][i]||[470,Y+170];
 let rl='';for(let d=1;d<=14;d++){const y=905-47*d,w=d%3?18:34;rl+=`M62 ${y}h${w}M878 ${y}h${-w}`}
 return svg('rocketry-'+(i+1)+'-'+y+'-front'+(small?'':'-plain'),im('f-steel-front.png')+`<path d="${rl}" stroke="#8b979f" stroke-width="2.5" opacity=".7"/><clipPath id="pl${i}${small}"><path d="M52 50H888V906H52Z"/></clipPath><g mask="url(#win)"><g clip-path="url(#pl${i}${small})"><g transform="translate(${-940*i} 0)" fill="none" stroke="#16222c" stroke-width="10" stroke-linecap="round"><path d="${P1}"/><path d="${P2}"/></g><g filter="url(#ink)">${o}</g><g opacity="${i==4||i==5?.34:.2}">${o}</g>${dot}</g></g><clipPath id="cf"><rect x="44" y="588" width="18" height="140"/><rect x="878" y="588" width="18" height="140"/></clipPath><g clip-path="url(#cf)">${im('b-engr.png')}</g>`+
  tx(l,lx,ly,'DM Sans',64,'#10171d')+tx('A History of Rocketry',470,109,CG,63,INK,B)+`<text x="470" y="1192" text-anchor="middle" font-family="Bodoni Moda" font-weight="800" font-size="300" textLength="660" lengthAdjust="spacingAndGlyphs" fill="url(#nS)">${y}</text>`)}

function iconicFront(c,st){const two=c.n.length>1;
 return svg('iconic-'+c.id+'-front'+(st?'-'+st:''),im('f-blue.png')+`<clipPath id="ci"><circle cx="470" cy="550" r="349"/></clipPath><g clip-path="url(#ci)">${st=='lines'?`<rect x="120" y="200" width="700" height="700" fill="#08121e"/><g transform="translate(120 200) scale(${700/478})" fill="none" stroke="#a8d6ff" stroke-linecap="round" stroke-linejoin="round">${LINES[c.g.replace(/\..*/,'')]}</g>`:im((st=='muted'?'mu-':'g-')+c.g,120,200,700,700)}</g><circle cx="470" cy="550" r="350" fill="none" stroke="#4d9fe0" stroke-width="3"/>`+
  tx('Iconic Photos',470,109,CG,63,'#f5f0e6',B)+c.n.map((t,i)=>tx(t,470,(two?1008:1071)+i*88,CG,80,'#f5f0e6',B)).join('')+tx(c.y,470,1196,CG,78,'#f5f0e6',B))}
function iconicBack(c){const[W,H]=SZ[c.img],w=c.w,h=w*H/W;
 return svg('iconic-'+c.id+'-back',im('f-blue.png')+`<g mask="url(#win)"><rect width="940" height="1316" fill="#000"/>${h<1216?`<mask id="fade-${c.id}"><rect x="-900" y="${657.5-h/2}" width="2800" height="${h}" fill="url(#fg)"/></mask><g mask="url(#fade-${c.id})">`:'<g>'}${im(c.img,470-w/2+(c.dx||0),657.5-h/2,w,h)}</g></g>`+`<g mask="url(#win)">${im('b-blue.png')}</g>`+`<text x="800" y="1222" text-anchor="end" font-family="DM Sans" font-size="29" fill="#fff" ${white}>${c.c}</text>`)}

// the box round each portrait, without its empty edges
async function bbox(f){const i=new Image;i.src=A+f;await i.decode();const c=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;const g=c.getContext('2d');g.drawImage(i,0,0);const d=g.getImageData(0,0,c.width,c.height).data;let a=1e9,b=1e9,e=0,h=0;for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++)if(d[(y*c.width+x)*4+3]>40){a=Math.min(a,x);e=Math.max(e,x);b=Math.min(b,y);h=Math.max(h,y)}return[a,b,e,h]}
(async()=>{for(const f of['700 60px "'+CG+'"','400 60px Lora','400 30px "DM Sans"','500 30px "DM Sans"'])await document.fonts.load(f);await document.fonts.load('800 300px "Bodoni Moda"');
 const C=CARDS;for(const c of[...C.rocketry,...C.quotes,...C.iconic])for(const f of[c.img,c.whole,c.p])if(f)await load(f);
 for(const c of C.quotes)if(c.p)c.bb=await bbox(c.p);
 let o='';for(let i=0;i<8;i++)o+=rocketFront(i,1)+rocketFront(i,0);for(const c of C.rocketry)o+=await rocketBack(c);for(const c of C.quotes)o+=quoteFront(c)+quoteBack(c);for(const c of C.iconic)o+=iconicFront(c)+iconicFront(c,'muted')+iconicFront(c,'lines')+iconicBack(c);
 document.body.innerHTML=o;window.DONE=1})();
