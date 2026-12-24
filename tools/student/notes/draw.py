"""Diagrams for the Radioactivity notes, drawn as SVG. Every picture is 420 units wide with 20-unit labels, so they stay readable on a phone."""
import math, random
INK='var(--lt-ink)'; SOFT='var(--lt-soft)'; LINE='var(--lt-edge)'
P='#E69F00'; N='#8FA6C6'; E='#0072B2'; AL='#B84E00'; BE='#0072B2'; GA='#7A3E9D'
def svg(name,h,title,body):
    name='n7'+name
    defs=f'''<defs><radialGradient id="{name}p" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFD98A"/><stop offset=".55" stop-color="{P}"/><stop offset="1" stop-color="#B57800"/></radialGradient>
<radialGradient id="{name}n" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#E9EFF8"/><stop offset=".55" stop-color="{N}"/><stop offset="1" stop-color="#5F7699"/></radialGradient>
<radialGradient id="{name}e" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#8CCBF2"/><stop offset=".6" stop-color="{E}"/><stop offset="1" stop-color="#004C78"/></radialGradient>
<marker id="{name}a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="{INK}"/></marker></defs>'''
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 {h}" role="img" aria-label="{title}" font-family="inherit" font-size="20" fill="{INK}">{defs}{body.replace("@",name)}</svg>'
def t(x,y,s,a='start',c=INK,w=400,z=20): return f'<text x="{x}" y="{y}" text-anchor="{a}" fill="{c}" font-weight="{w}" font-size="{z}">{s}</text>'
def line(x1,y1,x2,y2,c=LINE,w=1.6,x=''): return f'<path d="M{x1} {y1}L{x2} {y2}" stroke="{c}" stroke-width="{w}" fill="none" {x}/>'
def arrow(x1,y1,x2,y2,c=INK,w=2.2): return line(x1,y1,x2,y2,c,w,'marker-end="url(#@a)"')
def ball(x,y,r,k):
    s=f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" fill="url(#@{k})" stroke="#fff" stroke-width="{max(.5,r*.08):.1f}"/>'
    if k=='p' and r>=7: s+=f'<path d="M{x-r*.42:.1f} {y:.1f}h{r*.84:.1f}M{x:.1f} {y-r*.42:.1f}v{r*.84:.1f}" stroke="#3A2600" stroke-width="{r*.17:.1f}"/>'
    if k=='e' and r>=6: s+=f'<path d="M{x-r*.45:.1f} {y:.1f}h{r*.9:.1f}" stroke="#fff" stroke-width="{r*.24:.1f}"/>'
    return s
def pack(m,d,seed=3):
    """m balls, d apart, pulled in to the centre"""
    g=random.Random(seed); q=[[g.uniform(-1,1)*d*m**.5*.7,g.uniform(-1,1)*d*m**.5*.7] for _ in range(m)]
    for it in range(900):
        for a in q: a[0]*=.985;a[1]*=.985
        for _ in range(3):
            for i in range(m):
                for j in range(i):
                    dx=q[i][0]-q[j][0];dy=q[i][1]-q[j][1];L=math.hypot(dx,dy) or .01
                    if L<d: k=(d-L)/2/L;q[i][0]+=dx*k;q[i][1]+=dy*k;q[j][0]-=dx*k;q[j][1]-=dy*k
    cx=sum(a[0] for a in q)/m;cy=sum(a[1] for a in q)/m
    return [(a[0]-cx,a[1]-cy) for a in q]
def kinds(q,p,seed=5):
    """share p protons evenly among the places"""
    best=None;g=random.Random(seed)
    for _ in range(1500):
        s=set(g.sample(range(len(q)),p)); c=sum(1/max(1,math.hypot(q[i][0]-q[j][0],q[i][1]-q[j][1])) for i in s for j in s if i<j)
        if best is None or c<best[0]: best=(c,s)
    return ['p' if i in best[1] else 'n' for i in range(len(q))]
def nucleus(cx,cy,p,n,r,seed=3,ks=None,q=None):
    q=q or pack(p+n,r*1.9,seed); ks=ks or kinds(q,p)
    return ''.join(ball(cx+x,cy+y,r,k) for (x,y),k in sorted(zip(q,ks),key=lambda v:v[0][1])),q,ks
def big(cx,cy,m,r,seed=3): return nucleus(cx,cy,round(m*.39),m-round(m*.39),r,seed)[0]
D={}
WID={'control rods':122,'moderator':110,'fuel rods':94,'shielding':94}
# the symbol
D['symbol']=svg('sy',150,'The symbol for carbon-14: mass number 14 at the top, atomic number 6 at the bottom',
 t(272,62,'14','end',w=600,z=34)+t(272,122,'6','end',w=600,z=34)+t(278,112,'C',w=600,z=84)+
 t(196,46,'<tspan font-weight="700">mass number</tspan>','end')+t(196,70,'protons + neutrons','end',c=SOFT)+line(203,50,227,50)+
 t(196,106,'<tspan font-weight="700">atomic number</tspan>','end')+t(196,130,'protons','end',c=SOFT)+line(203,110,246,110))
# atom
C14=pack(14,17.1,8); K14=kinds(C14,6)
def orb(r,angs): return f'<circle cx="150" cy="150" r="{r}" fill="none" stroke="#B9C8E2" stroke-width="1.6"/>'+''.join(ball(150+r*math.cos(math.radians(a)),150+r*math.sin(math.radians(a)),8,'e') for a in angs)
D['atom']=svg('at',300,'A carbon-14 atom: 6 protons and 8 neutrons in the nucleus, with 6 electrons around it',
 orb(82,[110,290])+orb(132,[45,135,225,315])+nucleus(150,150,6,8,9,q=C14,ks=K14)[0]+
 line(250,57,300,57)+t(306,63,'electron')+
 line(184,150,300,150)+t(306,156,'nucleus')+ball(316,205,9,'p')+t(334,211,'proton')+ball(316,237,9,'n')+t(334,243,'neutron'))
# isotopes
C12=pack(12,20.9,4)
D['isotopes']=svg('is',215,'Carbon-12 has 6 protons and 6 neutrons. Carbon-14 has 6 protons and 8 neutrons.',
 nucleus(105,75,6,6,11,q=C12)[0]+nucleus(315,75,6,8,11,q=[(x*11/9,y*11/9) for x,y in C14],ks=K14)[0]+
 ''.join(t(x,158,a,'middle',w=700)+t(x,182,'6 protons','middle')+t(x,206,b,'middle') for x,a,b in((105,'carbon-12','6 neutrons'),(315,'carbon-14','8 neutrons'))))
# penetration
def wave(x1,x2,y,a,c,lam=16):
    s=f'M{x1} {y}'; x=x1; k=1
    while x<x2-.1: s+=f'q{lam/4} {-a*k*1.6} {lam/2} 0'; x+=lam/2; k=-k
    return f'<path d="{s}" fill="none" stroke="{c}" stroke-width="2.6" stroke-linecap="round"/>'
def slab(x,w,f,s): return f'<rect x="{x}" y="42" width="{w}" height="212" rx="1.5" fill="{f}" stroke="{s}" stroke-width="1.4"/>'
stop=lambda x,y,c: f'<circle cx="{x}" cy="{y}" r="5.5" fill="{c}"/>'
D['penetration']=svg('pe',262,'Paper stops alpha. A few millimetres of aluminium stops beta. Thick lead only reduces gamma.',
 slab(166,5,'#FFFFFF',LINE)+slab(240,18,'#D5DCE6',LINE)+slab(312,56,'#7C8798','#4C5666')+
 t(158,28,'paper','middle')+t(253,28,'aluminium','middle')+t(340,28,'lead','middle')+
 line(46,74,163,74,AL,3.2)+stop(163,74,AL)+nucleus(26,74,2,2,8,2)[0]+t(12,114,'alpha',c=AL,w=700)+
 line(36,144,247,144,BE,3.2)+stop(247,144,BE)+ball(26,144,7,'e')+t(12,177,'beta',c=BE,w=700)+
 wave(18,314,214,9,GA)+wave(314,370,214,6,'#E3C9F2')+wave(370,410,214,3.6,GA)+t(12,246,'gamma',c=GA,w=700))
# practical
bench=lambda y:f'<rect x="4" y="{y}" width="412" height="8" rx="2" fill="#C9B79C"/>'
post=lambda x,y1,y2:f'<rect x="{x-3}" y="{y1}" width="6" height="{y2-y1}" fill="#8A93A6"/><rect x="{x-17}" y="{y2-6}" width="34" height="6" rx="2" fill="#5E687B"/>'
D['practical']=svg('pr',240,'A source, an absorber and a Geiger-Müller tube in line, with the tube connected to a counter',
 post(38,100,190)+'<rect x="18" y="82" width="36" height="28" rx="4" fill="#5E687B"/><rect x="54" y="90" width="7" height="12" rx="1.5" fill="#E69F00"/>'+
 post(136,140,190)+'<rect x="131" y="58" width="10" height="84" rx="1.5" fill="#D5DCE6" stroke="#70809A" stroke-width="1.4"/>'+
 post(230,106,190)+'<rect x="180" y="82" width="110" height="28" rx="6" fill="#39465C"/><rect x="174" y="85" width="8" height="22" rx="2" fill="#B9C8E2"/>'+
 '<path d="M290 96C320 96 318 150 336 150" fill="none" stroke="var(--lt-ink)" stroke-width="3"/><rect x="334" y="128" width="78" height="62" rx="6" fill="#39465C"/><rect x="343" y="138" width="60" height="28" rx="3" fill="#EAF1FC"/>'+t(373,160,'250','middle',w=700,z=22)+'<circle cx="353" cy="178" r="4.5" fill="#B9C8E2"/><circle cx="373" cy="178" r="4.5" fill="#B9C8E2"/>'+
 bench(190)+t(38,226,'source','middle',z=22)+t(136,226,'absorber','middle',z=22)+t(373,226,'counter','middle',z=22)+t(250,66,'Geiger-Müller tube','middle',z=22))
# beta decay
q=[(x*11/9,y*11/9) for x,y in C14]; ch=min((i for i in range(14) if K14[i]=='n'),key=lambda i:-q[i][0]); K2=K14[:];K2[ch]='p'
ring=lambda cx:f'<circle cx="{cx+q[ch][0]:.1f}" cy="{80+q[ch][1]:.1f}" r="15" fill="none" stroke="{INK}" stroke-width="2.6"/>'
D['beta']=svg('be',225,'In beta decay a neutron in carbon-14 turns into a proton and an electron. The electron leaves. The nucleus is now nitrogen-14.',
 nucleus(75,80,6,8,11,q=q,ks=K14)[0]+ring(75)+arrow(136,80,176,80)+nucleus(238,80,7,7,11,q=q,ks=K2)[0]+ring(238)+
 t(326,89,'+','middle',z=26)+ball(372,80,8,'e')+
 ''.join(t(x,160,a,'middle',w=700)+t(x,186,b,'middle')+t(x,210,c,'middle') for x,a,b,c in((75,'carbon-14','6 protons','8 neutrons'),(238,'nitrogen-14','7 protons','7 neutrons')))+t(372,160,'beta','middle',w=700)+t(372,186,'electron','middle'))
# graph
X=lambda v:84+v*15.8; Y=lambda v:236-v*.325
curve='M'+'L'.join(f'{X(i/5):.1f} {Y(640*2**(-i/25)):.1f}' for i in range(101))
g=''.join(line(X(v),Y(640),X(v),Y(0),'#DCE4F0',1.2) for v in range(0,21,1))+''.join(line(X(0),Y(v),X(20),Y(v),'#DCE4F0',1.2) for v in range(0,641,40))
g+=line(X(0),Y(640),X(0),Y(0),INK,2)+line(X(0),Y(0),X(20),Y(0),INK,2)
g+=''.join(t(X(v),Y(0)+24,str(v),'middle') for v in(0,5,10,15,20))+''.join(t(77,Y(v)+7,str(v),'end') for v in(80,160,320,480,640))
g+=''.join(line(X(0),Y(a),X(b),Y(a),AL,2.4,'stroke-dasharray="6 5"')+line(X(b),Y(a),X(b),Y(0),AL,2.4,'stroke-dasharray="6 5"')+stop(X(b),Y(a),AL) for a,b in((320,5),(160,10),(80,15)))
D['graph']=svg('gr',298,'Activity against time. It falls from 640 to 320 becquerels in 5 minutes, to 160 in 10 minutes and to 80 in 15 minutes.',
 g+f'<path d="{curve}" fill="none" stroke="{BE}" stroke-width="3.4"/>'+t((X(0)+X(20))/2,288,'Time (minutes)','middle')+f'<text transform="translate(22 {(Y(0)+Y(640))/2}) rotate(-90)" text-anchor="middle" font-size="20" fill="{INK}">Activity (Bq)</text>')
# thickness
D['thickness']=svg('th',270,'Beta particles pass from a source below moving paper to a detector above it. Some are absorbed by the paper.',
 ''.join(line(210+(i-2)*4,196,210+(i-2)*13,142,BE,2.6)+('' if i in(1,3) else line(210+(i-2)*13,134,210+(i-2)*21,88,BE,2.6,'marker-end="url(#@a)"')) for i in range(5))+
 '<rect x="20" y="134" width="380" height="7" fill="#fff" stroke="#70809A" stroke-width="1.4"/>'+
 ''.join(f'<circle cx="{x}" cy="{y}" r="20" fill="#D5DCE6" stroke="#70809A" stroke-width="1.6"/><circle cx="{x}" cy="{y}" r="4" fill="#5E687B"/>' for x in(75,) for y in(113,162))+arrow(318,120,360,120)+
 '<rect x="150" y="46" width="120" height="34" rx="6" fill="#39465C"/><rect x="180" y="198" width="60" height="30" rx="5" fill="#5E687B"/><rect x="200" y="192" width="20" height="8" rx="2" fill="#E69F00"/>'+
 t(210,34,'detector','middle')+t(210,254,'beta source','middle')+t(75,206,'rollers','middle')+t(210,0,'')+t(345,206,'paper','middle')+line(345,188,345,144))
# fission
def nt(x,y,r=7): return ball(x,y,r,'n')
D['fission']=svg('fi',250,'A uranium-235 nucleus absorbs a neutron, then splits into two daughter nuclei and three neutrons',
 nt(16,110)+arrow(28,110,62,110)+big(118,110,70,6.6,3)+arrow(180,110,214,110)+big(268,62,30,6.6,4)+big(272,160,26,6.6,6)+
 ''.join(arrow(316,110+d*.35,372,110+d)+nt(386,110+d*1.13) for d in(-44,0,44))+
 t(4,40,'neutron')+line(16,47,16,100)+t(118,196,'uranium-235','middle')+t(118,220,'nucleus','middle')+t(272,232,'daughter nuclei','middle')+t(416,196,'neutrons','end'))
# chain
def ev(x,y,r=5.2,s=3): return big(x,y,40,r,s)
def halves(x,y,s): return big(x,y-19,17,5,s)+big(x,y+18,14,5,s+1)
D['chain']=svg('ch',330,'A uranium-235 nucleus absorbs a neutron and splits into two daughter nuclei and three neutrons. Two of the neutrons are absorbed by other uranium-235 nuclei, which split in the same way.',
 nt(12,150)+arrow(20,150,34,150)+ev(68,150,s=3)+arrow(103,150,119,150)+halves(140,150,3)+
 arrow(162,140,196,92)+nt(202,83)+arrow(208,76,217,69)+arrow(166,150,196,150)+nt(207,150)+arrow(162,160,196,216)+nt(202,225)+arrow(208,232,217,239)+
 ''.join(ev(250,y,s=k)+arrow(284,y,301,y)+halves(322,y,k)+''.join(arrow(346,y+d*.35,388,y+d)+nt(401,y+d*1.2) for d in(-34,0,34)) for y,k in((52,4),(252,6)))+
 t(2,100,'neutron')+line(12,107,12,140)+t(70,212,'uranium-235','middle')+t(280,117,'uranium-235','middle')+t(250,316,'uranium-235','middle'))
# reactor
rods=''
for i,x in enumerate((190,236,282,328,374)):
    rods+=f'<rect x="{x-8}" y="140" width="16" height="150" rx="3" fill="#E69F00" stroke="#8A5F00" stroke-width="1.3"/>'
for x in(213,259,305,351): rods+=f'<rect x="{x-6}" y="14" width="12" height="190" rx="2" fill="#2B3446"/>'
lab=lambda y,s,x,y2:t(2,y+7,s)+f'<path d="M{WID[s]} {y}L{x} {y2}" stroke="{INK}" stroke-width="1.6" fill="none"/><circle cx="{x}" cy="{y2}" r="4.5" fill="#fff" stroke="{INK}" stroke-width="2"/>'
D['reactor']=svg('re',345,'A nuclear reactor: fuel rods and control rods in the moderator, with thick concrete shielding around it',
 '<path d="M126 62H416V336H126Z" fill="#B7BBC2" stroke="#6E7683" stroke-width="1.6"/><path d="M160 92H398V306H160Z" fill="#CFE6F7" stroke="#5B7C98" stroke-width="2"/>'+
 ''.join(f'<rect x="{x-9}" y="61" width="18" height="34" fill="#E9EDF3"/>' for x in(213,259,305,351))+rods+
 lab(34,'control rods',213,34)+lab(118,'moderator',174,118)+lab(200,'fuel rods',190,200)+lab(272,'shielding',142,272))
# fusion
D['fusion']=svg('fu',206,'Two hydrogen nuclei join to make a helium nucleus and a neutron, and energy is released',
 nucleus(32,48,1,1,13,2)[0]+nucleus(32,118,1,2,13,5)[0]+arrow(64,58,92,72)+arrow(64,108,92,94)+
 nucleus(130,83,2,3,13,7)[0]+arrow(168,83,194,83)+nucleus(228,83,2,2,13,2)[0]+t(270,90,'+','middle',z=24)+nt(300,83,13)+t(330,90,'+','middle',z=24)+
 t(2,170,'hydrogen')+t(2,196,'nuclei')+t(224,144,'helium','middle')+t(224,170,'nucleus','middle')+t(302,144,'neutron','middle')+t(346,89,'energy',w=700,c=AL))
if __name__=='__main__':
    import os,sys
    for k,v in D.items(): open(os.path.join(sys.argv[1],k+'.svg'),'w').write(v)
