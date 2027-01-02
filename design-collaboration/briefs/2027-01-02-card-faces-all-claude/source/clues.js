// One small line-drawn clue per rocketry front, set on the flight path (card units, 940 x 1316). PL = plate colour behind a clue
window.CLUES=(()=>{let seed=11;const R=()=>(seed=(seed*16807)%2147483647)/2147483647,PL='#e3e5e7';
const P=(d,w=4,o=1,f='none')=>`<path d="${d}" stroke-width="${w}" opacity="${o}" fill="${f}"/>`,C=(x,y,r,w=4,f='none',o=1)=>`<circle cx="${x}" cy="${y}" r="${r}" stroke-width="${w}" fill="${f}" opacity="${o}"/>`;
const dot=(x,y)=>`<circle cx="${x}" cy="${y}" r="19" fill="#16222c" stroke="#e6e7e9" stroke-width="6"/>`;
const pol=(x,y,r,a)=>[(x+r*Math.cos(a*Math.PI/180)).toFixed(1),(y+r*Math.sin(a*Math.PI/180)).toFixed(1)].join(' ');
// 1926: a bare tree on the farm
const tree=()=>{let o='';const g=(x,y,a,l,w)=>{const b=a+(R()-.5)*.16,X=x+l*Math.cos(b),Y=y+l*Math.sin(b),q=`${((x+X)/2+(R()-.5)*l*.16).toFixed(1)} ${((y+Y)/2).toFixed(1)}`;o+=P(`M${x.toFixed(1)} ${y.toFixed(1)}Q${q} ${X.toFixed(1)} ${Y.toFixed(1)}`,w);if(w<1.9)return;const n=w>5?3:2;for(let i=0;i<n;i++)g(X,Y,b+(i-(n-1)/2)*(.62+R()*.25)+(R()-.5)*.14,l*(.7+R()*.14),w*.7)};g(255,905,-1.55,70,8);return o};
// 1957: a radio signal
const sig=[62,100,138,176,214,252].map((r,i)=>[[-38,38],[142,218]].map(([a,b])=>P(`M${pol(470,624.3,r,a)}A${r} ${r} 0 0 1 ${pol(470,624.3,r,b)}`,7-i*.7,1-i*.13)).join('')).join('');
// 1944: the air thinning into space
const air=[[872,1],[838,.8],[808,.6],[782,.42],[760,.28]].map(([y,o],i)=>P(`M52 ${y+26}Q470 ${y-26} 888 ${y+26}`,6-i,o)).join('')+[[150,250,5],[300,390,3.5],[640,210,4],[770,330,6],[420,230,3],[560,420,3],[820,480,3.5],[200,480,3.5],[700,500,3],[360,300,2.5],[120,380,3]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#16222c" stroke="none"/>`).join('');
// 1961: a porthole
const port=C(470,645.8,128,5,PL)+C(470,645.8,96,4)+[...Array(12)].map((_,i)=>{const[x,y]=pol(470,645.8,112,i*30+15).split(' ');return C(x,y,5,2.6)}).join('')+[[425,600,3.5],[500,585,3],[530,618,2.5],[455,575,2.5],[402,632,2.5]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#16222c" stroke="none"/>`).join('')+`<clipPath id="pt"><circle cx="470" cy="645.8" r="95"/></clipPath><g clip-path="url(#pt)">${P('M350 700Q450 610 590 650',5)+P('M360 712Q455 628 590 666',2.2,.6)+P('M400 706q20 -14 42 -12M452 690q24 -12 52 -6M430 724q30 -14 64 -8M510 708q18 -6 40 0',2.6,.75)}</g>`;
// 1969: Apollo 11 on its way to the Moon (lander docked to its nose, as it flew)
const MX=655,MY=478.5;const moon=C(MX,MY,118,5,PL)+P(`M${MX-88} ${MY-30}c4 -34 34 -56 62 -50s30 24 22 40s10 24 2 42s-36 16 -50 10s-38 -12 -36 -42Z`,2.6,.8)+P(`M${MX+18} ${MY-50}c12 -12 34 -10 42 4s-6 26 -22 24s-28 -18 -20 -28Z`,2.6,.8)+[[30,50,19],[62,-6,11],[-10,84,12],[72,48,8],[-70,38,8],[24,-84,8],[-34,62,6],[40,14,6]].map(([x,y,r])=>C(MX+x,MY+y,r,3.2)+P(`M${pol(MX+x,MY+y,r*.66,150)}A${r*.66} ${r*.66} 0 0 1 ${pol(MX+x,MY+y,r*.66,265)}`,2,.6)).join('');
const apollo=`<g transform="translate(285 553.4) rotate(-11.00)">${P('M-58 -27H18V27H-58ZM18 -27L52 -9V9L18 27Z',4.5,1,PL)+P('M-58 -9L-82 -20V20L-58 9',4.5,1,PL)+P('M52 -6H62M52 6H62',3.5)+P('M62 -17L72 -23H84L94 -14V14L84 23H72L62 17Z',4,1,PL)+P('M94 -10L106 -24M94 10L106 24M106 -30V-18M106 18V30',3.2)+P('M-40 -27V27M2 -27V27',2.2,.7)}</g>`;
const way=P('M402 530.4L534 504.6',6).replace('fill="none"','fill="none" stroke-dasharray="2 22"');
// 1977: the golden record
const RY=270;const rec=C(395,RY,100,5,PL)+[90,84,78,72,66,60,54].map(r=>C(395,RY,r,1.8,'none',.75)).join('')+C(395,RY,40,3.5,PL)+C(395,RY,7,3.5)+P(`M${pol(395,RY,93,-62)}A93 93 0 0 1 ${pol(395,RY,93,-28)}M${pol(395,RY,58,118)}A58 58 0 0 1 ${pol(395,RY,58,152)}`,5);
// 2008: palms on the launch island
const palm=(x,h,s,l)=>{const tx=x+l,ty=905-h;let o=P(`M${x-7*s} 905Q${x-4*s+l*.15} ${905-h*.5} ${tx-3*s} ${ty}M${x+7*s} 905Q${x+6*s+l*.15} ${905-h*.5} ${tx+3*s} ${ty}`,3.4);
for(const[a,L]of[[-172,92],[-148,98],[-118,84],[-84,76],[-52,90],[-24,98],[4,88]]){const r=a*Math.PI/180,ex=tx+L*s*Math.cos(r),ey=ty+L*s*Math.sin(r)+46*s,cx=tx+L*.62*s*Math.cos(r),cy=ty+L*.95*s*Math.sin(r)-14*s;o+=P(`M${tx} ${ty}Q${cx} ${cy} ${ex} ${ey}`,3.6);
for(let t=.25;t<1;t+=.125){const u=1-t,px=u*u*tx+2*u*t*cx+t*t*ex,py=u*u*ty+2*u*t*cy+t*t*ey,d=Math.cos(r)>=0?1:-1;o+=P(`M${px.toFixed(1)} ${py.toFixed(1)}q${(4*d*s).toFixed(1)} ${(10*s).toFixed(1)} ${(3*d*s).toFixed(1)} ${(22*s*(1.15-t*.6)).toFixed(1)}`,2)}}return o};
// 2026: the tower's open arms
let tw='';for(let y=905;y>560;y-=49)tw+=`M690 ${y}L770 ${y-49}M770 ${y}L690 ${y-49}M690 ${y-49}H770`;
const arms=P('M690 905V513M770 905V513',5)+P(tw,2.6,.8)+P('M690 640L474 596V616L690 672M690 712L474 776V756',4.5)+P('M518 605v21M562 614v24M606 623v26M650 632v29M518 763v-19M562 750v-18M606 737v-17M650 724v-16',2.2,.8);
return[tree()+dot(620,853.4),air+dot(470,658.6),sig+dot(470,624.3),port,way+moon+apollo,rec,palm(715,165,.85,22)+palm(806,105,.6,-12)+dot(470,632),arms+dot(570,690)]})();
