"""Diagrams for the Magnetism notes. Field lines are worked out from the positions of the poles."""
import math,re
from kit import *
svg=maker('n6')
D={}
WARM='#F9E3C2'; GREY='#D8E0EC'; NC='#F0B98A'; SC='#A9CBE8'
def path(d,f='none',s=INK,w=2.2,x=''): return f'<path d="{d}" fill="{f}" stroke="{s}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round" {x}/>'
def rect(x,y,w,h,f='#fff',r=3,s=INK,sw=2.2): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{f}" stroke="{s}" stroke-width="{sw}"/>'
def bold(x,y,s,a='middle',c=INK): return t(x,y,s,a,c,700)
def tip(x,y,dx,dy,c=BE):
    n=math.hypot(dx,dy); dx/=n; dy/=n
    return f'<path d="M{x+dx*7:.1f} {y+dy*7:.1f}L{x-dx*5-dy*6:.1f} {y-dy*5+dx*6:.1f}L{x-dx*5+dy*6:.1f} {y-dy*5-dx*6:.1f}Z" fill="{c}"/>'
def follow(poles,x,y,box,near=8):
    """the points on a field line, from (x,y) until it reaches a south pole or leaves the box"""
    P=[(x,y)]
    for _ in range(1500):
        fx=fy=0
        for px,py,q in poles:
            r=math.hypot(x-px,y-py); fx+=q*(x-px)/r**3; fy+=q*(y-py)/r**3
        n=math.hypot(fx,fy); x+=1.5*fx/n; y+=1.5*fy/n; P.append((x,y))
        if any(q<0 and math.hypot(x-px,y-py)<near for px,py,q in poles) or not(box[0]<x<box[2] and box[1]<y<box[3]): break
    return P
def curve(P,at=.5,arrows=True,x=''):
    i=max(3,min(len(P)-4,int(len(P)*at)))
    s=path('M'+'L'.join(f'{a:.1f} {b:.1f}' for a,b in P[::4]+[P[-1]]),s=BE,w=2,x=x)
    return s+(tip(*P[i],P[i+3][0]-P[i-3][0],P[i+3][1]-P[i-3][1]) if arrows else '')
def face(x,cy,h,q,k=30):
    """a pole spread evenly over a flat face, so its field lines start spaced out"""
    return [(x,cy-h+2*h*i/k,q) for i in range(k+1)]
def pair(poles,x,y,box,at=.5,mid=210):
    """a field line, and its mirror image if it leaves the picture, so both poles look the same"""
    P=follow(poles,x,y,box); s=curve(P,at)
    return s if P[-1][0]>mid else s+curve([(2*mid-a,b) for a,b in P][::-1],1-at)
def magnet(x,y,w,h,a='N',b='S'):
    f={'N':NC,'S':SC}
    return rect(x,y,w/2,h,f[a],0)+rect(x+w/2,y,w/2,h,f[b],0)+bold(x+w/4,y+h/2+7,a)+bold(x+3*w/4,y+h/2+7,b)

def bar():
    cy=108; N=(146,cy,1); Z=(274,cy,-1); s=''
    for a in(52,82,112,146):
        for k in(-1,1): r=math.radians(a*k); s+=pair([N,Z],N[0]+9*math.cos(r),cy+9*math.sin(r),(24,6,396,210))
    s+=line(24,cy,132,cy,BE,2)+tip(74,cy,-1,0)+line(288,cy,396,cy,BE,2)+tip(342,cy,-1,0)
    return s+magnet(130,cy-20,160,40)
D['bar']=svg('bar',216,'The magnetic field of a bar magnet. The field lines go from the north pole to the south pole, and they are closest together at the poles.',bar())
def uniform():
    s=rect(8,6,64,88,SC,0)+rect(72,6,48,88,NC,0)+bold(96,57,'N')+bold(40,57,'S')
    s+=rect(300,6,48,88,SC,0)+rect(348,6,64,88,NC,0)+bold(324,57,'S')+bold(380,57,'N')
    for y in(16,33,50,67,84): s+=line(122,y,298,y,BE,2.2)+tip(212,y,1,0)
    return s
D['uniform']=svg('uniform',100,'Opposite poles of two magnets face each other. The field lines between them are straight, parallel and equally spaced, from north to south.',uniform())
def repel():
    cy=76; F=face(108,cy,21,1)+face(312,cy,21,1); s=''
    for x,g in((117,1),(303,-1)):
        for y in(-19,-11,-4,4,11,19): s+=curve(follow(F,x,cy+y,(60,4,360,148)),.6)
    s+=rect(8,cy-22,54,44,SC,0)+rect(62,cy-22,54,44,NC,0)+bold(89,cy+7,'N')+bold(35,cy+7,'S')
    return s+rect(304,cy-22,54,44,NC,0)+rect(358,cy-22,54,44,SC,0)+bold(331,cy+7,'N')+bold(385,cy+7,'S')
D['repel']=svg('repel',154,'Two north poles face each other. The field lines from each pole bend away from the other pole, and none of them touch or cross.',repel())
def nail():
    s=magnet(20,34,150,44,'S','N')+rect(222,40,150,32,GREY,2)+bold(240,63,'S')+bold(354,63,'N')
    return s+carrow(214,96,176,96,AL,4)+bold(222,103,'attracted','start',AL)+t(95,22,'magnet','middle')+t(297,22,'iron','middle')
D['nail']=svg('nail',114,'The north pole of a magnet is next to an iron bar. The near end of the iron becomes a south pole and the far end becomes a north pole, so the iron is attracted.',nail())
def compass():
    cy=130; r=math.radians(-82)
    P=[p for p in follow([(146,cy,1),(274,cy,-1)],146+9*math.cos(r),cy+9*math.sin(r),(0,0,420,300)) if p[1]<cy-24]
    s=curve(P,arrows=False,x='stroke-dasharray="6 5"')+magnet(130,cy-20,160,40); L=[0]
    for p,q in zip(P,P[1:]): L.append(L[-1]+math.dist(p,q))
    for k in(.1,.37,.63,.9):
        i=min(range(3,len(L)-3),key=lambda j:abs(L[j]-k*L[-1])); x,y=P[i]; dx=P[i+3][0]-P[i-3][0]; dy=P[i+3][1]-P[i-3][1]; h=math.hypot(dx,dy); dx/=h; dy/=h
        s+=f'<circle cx="{x:.1f}" cy="{y:.1f}" r="15" fill="#fff" stroke="{INK}" stroke-width="2.2"/>'+carrow(round(x-dx*11,1),round(y-dy*11,1),round(x+dx*12,1),round(y+dy*12,1),AL,2.6)
    return s+t(306,40,'plotting')+t(306,66,'compass')+line(300,58,284,72,INK,1.5)
D['compass']=svg('compass',158,'Four plotting compasses in a curve around a bar magnet. Their needles point along a field line, from the north pole to the south pole.',compass())
def wire():
    R=(38,70,112)
    s=''.join(path(f'M{210-a} 100A{a} {a*.36:.1f} 0 0 1 {210+a} 100',s=BE) for a in R)+line(210,8,210,186,INK,7)
    s+=''.join(path(f'M{210-a} 100A{a} {a*.36:.1f} 0 0 0 {210+a} 100',s=BE)+tip(210+a*.4,100+a*.36*.9165,1,-.15) for a in R)
    return s+carrow(236,56,236,10,AL,3.6)+bold(250,34,'current','start',AL)+bold(334,106,'field','start',BE)
D['wire']=svg('wire',194,'A straight wire with a current going up. The magnetic field lines are circles around the wire, and they get further apart further from the wire.',wire())
def flat():
    s='';cy=92
    for x,g in((140,1),(280,-1)):
        for a,dx in((24,0),(44,-6*g)): s+=f'<ellipse cx="{x+dx}" cy="{cy}" rx="{a}" ry="{a*1.12:.0f}" fill="none" stroke="{BE}" stroke-width="2.2"/>'+tip(x+dx+a*g,cy-2,0,-1)
        s+=f'<circle cx="{x}" cy="{cy}" r="13" fill="{WARM}" stroke="{INK}" stroke-width="2.2"/>'+(f'<circle cx="{x}" cy="{cy}" r="4" fill="{INK}"/>' if g>0 else path(f'M{x-6} {cy-6}l12 12m0 -12l-12 12',w=2.4))
    s+=line(210,8,210,176,BE,2.2)+tip(210,cy-2,0,-1)
    return s+t(82,84,'current','end')+t(82,110,'out','end')+t(338,84,'current')+t(338,110,'in')
D['flat']=svg('flat',184,'A flat circular coil cut through the middle. The field lines are loops around each side of the coil, and a straight line through the centre.',flat())
def solenoid():
    # each line inside carries on into a line outside, so none of them cross
    cy=108; F=face(290,cy,27,1)+face(130,cy,27,-1); s=''
    for y in(-26,-13,0,13,26): s+=line(122,cy+y,298,cy+y,BE,2)+tip(211,cy+y,1,0)
    for y in(-13,0,13):
        P=follow(F,298,cy+y,(12,6,408,210)); s+=curve(P)+curve([(420-u,v) for u,v in P][::-1])
    for k in(-1,1):
        u=lambda v: cy+k*v
        s+=path(f'M298 {u(26)}C334 {u(26)} 344 {u(92)} 210 {u(92)}S86 {u(26)} 122 {u(26)}',s=BE,w=2)+tip(210,u(92),-1,0)
    for i in range(7): x=138+i*22; s+=path(f'M{x} {cy+35}C{x-12} {cy+20} {x+2} {cy-35} {x+12} {cy-35}',s=AL,w=4)
    return s+bold(400,cy-10,'N')+bold(20,cy-10,'S')
D['solenoid']=svg('solenoid',216,'A solenoid carrying a current. Outside, its field is like that of a bar magnet. Inside, the field lines are straight, parallel and equally spaced.',solenoid())
def hand():
    x,y=196,122
    return carrow(x,y,x,22,AL,5)+carrow(x,y,x+124,y,BE,5)+carrow(x,y,x-64,y+58,INK,5)+t(x+14,34,'thumb:',c=AL)+bold(x+80,34,'force','start',AL)+t(x+136,y-8,'first')+t(x+136,y+18,'finger:')+bold(x+136,y+44,'field','start',BE)+t(x-76,y+18,'second','end')+t(x-76,y+44,'finger:','end')+bold(x-76,y+70,'current','end')
D['hand']=svg('hand',202,'Three arrows at right angles for the left-hand rule: the first finger is the field, the second finger is the current and the thumb is the force.',hand())
def coil():
    """a coil between two poles, seen from the front and slightly above"""
    s=rect(8,54,66,92,NC,0)+bold(41,107,'N')+rect(346,54,66,92,SC,0)+bold(379,107,'S')
    return s+path('M202 168V150H124L150 58H270L296 150H218V168',w=4)
def motor():
    # field to the right; the current comes towards you on the left side and goes away on the right side
    s=coil()+head(129,132,-.28,.96)+head(278,86,-.28,-.96)
    s+=carrow(137,106,137,28,AL,4)+carrow(286,98,286,176,AL,4)+bold(122,32,'force','end',AL)+bold(300,174,'force','start',AL)
    s+=path('M206 166A17 17 0 0 0 206 200Z',WARM)+path('M214 166A17 17 0 0 1 214 200Z',WARM)+rect(176,176,12,14,GREY,1)+rect(232,176,12,14,GREY,1)
    # the positive side of the cell is joined to the right brush, where the current goes into the coil
    s+=path('M182 190V222H206M214 222H238V190')+path('M206 214V230',w=5)+path('M214 205V239',w=2.4)
    return s+t(170,202,'brush','end')+t(136,170,'split ring','end')+line(140,164,204,174,INK,1.5)
D['motor']=svg('motor',242,'A simple d.c. motor. A coil lies between a north pole and a south pole. The force on the left side is up and the force on the right side is down, so the coil turns. A split ring and brushes connect it to a cell.',motor())
def speaker():
    s=f'<path d="M40 30H190V56H66V84H190V116H66V144H190V170H40Z" fill="{GREY}" stroke="{INK}" stroke-width="2.2"/>'
    s+=rect(130,30,60,26,NC,0)+rect(130,144,60,26,NC,0)+rect(130,84,60,32,SC,0)+bold(160,107,'S')+bold(160,50,'N')+bold(160,164,'N')
    s+=''.join(f'<circle cx="{x}" cy="{y}" r="4.5" fill="{AL}"/>' for x in(148,162,176) for y in(66,134))
    s+=path('M140 74H208L268 22V178L208 126H140',w=2.6)
    return s+line(284,100,340,100,INK,2.4,'marker-start="url(#@a)" marker-end="url(#@a)"')+t(286,40,'cone')+t(286,134,'vibrates')+line(181,64,202,46,INK,1.5)+t(200,40,'coil')+t(34,192,'magnet')
D['speaker']=svg('speaker',210,'A loudspeaker cut through the middle. A coil is fixed to a cone and sits in the field of a magnet. The coil and cone move in and out.',speaker())
def induce():
    s=magnet(14,56,128,40,'S','N')+carrow(14,34,90,34,AL,4)+bold(14,22,'moves in','start',AL)
    for i in range(7): x=214+i*20; s+=path(f'M{x} 104C{x-14} 90 {x} 46 {x+12} 46',w=3.4)
    s+=path('M214 104V146H252M334 104V146H288')+sym('V',270,146)
    return s+line(150,76,196,76,BE,2)+tip(176,76,1,0)+line(150,62,196,50,BE,2)+tip(176,55,1,-.26)+line(150,90,196,102,BE,2)+tip(176,97,1,.26)+t(362,82,'coil')
D['induce']=svg('induce',172,'A magnet moves into a coil that is connected to a voltmeter. The coil cuts the field lines of the magnet, so a voltage is induced.',induce())
def generator():
    # the axis comes towards you, as in the motor, so each ring is seen from its flat side
    s=coil()+path('M202 166V222',w=3.4)+path('M218 166V174',w=3.4)
    ring=lambda y: f'<path d="M194 {y}A16 16 0 1 0 226 {y}A16 16 0 1 0 194 {y}ZM202 {y}A8 8 0 1 1 218 {y}A8 8 0 1 1 202 {y}Z" fill="{WARM}" fill-rule="evenodd" stroke="{INK}" stroke-width="2.2"/>'
    s+=ring(186)+ring(224)+rect(228,179,12,14,GREY,1)+rect(228,217,12,14,GREY,1)
    s+=path('M240 186H280M316 186H340V224H240')+sym('V',298,186)
    s+=path('M168 42A46 14 0 0 1 252 42',s=AL,w=3.4)+tip(251,41,.5,.86,AL)
    return s+bold(210,20,'turned','middle',AL)+t(180,200,'slip','end')+t(180,226,'rings','end')
D['generator']=svg('generator',246,'A simple a.c. generator. A coil is turned between a north pole and a south pole. Two slip rings connect it to a voltmeter.',generator())
def transformer():
    s=f'<path d="M110 8H310V192H110ZM150 48V152H270V48Z" fill="{GREY}" stroke="{INK}" stroke-width="2.4" fill-rule="evenodd"/>'
    for i in range(4): s+=path(f'M104 {70+i*20}Q130 {64+i*20} 156 {74+i*20}',s=AL,w=4)
    for i in range(9): s+=path(f'M264 {65+i*9}Q290 {60+i*9} 316 {67+i*9}',s=BE,w=3.4)
    s+=path('M104 70V60H60M156 134Q130 144 104 142H60',s=AL,w=2.6)+path('M316 67V58H360M316 139V146H360',s=BE,w=2.6)
    return s+t(210,34,'iron core','middle')+bold(98,96,'primary','end',AL)+bold(98,122,'coil','end',AL)+bold(322,96,'secondary','start',BE)+bold(322,122,'coil','start',BE)
D['transformer']=svg('transformer',200,'A step-up transformer. A primary coil with few turns and a secondary coil with more turns are wound on opposite sides of an iron core.',transformer())
def grid():
    B=lambda x,y,w,a,b,f: rect(x,y,w,66,f,6)+t(x+w/2,y+27,a,'middle')+t(x+w/2,y+55,b,'middle')
    s=B(4,8,96,'power','station',GREY)+arrow(102,41,128,41)+B(130,8,120,'step-up','transformer',WARM)
    s+=path('M250 41H402V88',s=BE,w=3)+carrow(402,86,402,124,BE,3)+bold(258,30,'high voltage','start',BE)+bold(258,68,'low current','start',BE)
    return s+B(294,126,120,'step-down','transformer',WARM)+arrow(292,159,264,159)+B(148,126,114,'homes and','schools',GREY)
D['grid']=svg('grid',202,'Electricity goes from a power station to a step-up transformer, along cables at high voltage and low current, to a step-down transformer and then to homes and schools.',grid())
