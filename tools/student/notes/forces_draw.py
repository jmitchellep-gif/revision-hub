"""Diagrams for the Forces notes."""
import math
from kit import *
svg=maker('n1')
D={}
def curve(pts,c=BE,w=3.2,x=''): return '<path d="M'+'L'.join(f'{a:.1f} {b:.1f}' for a,b in pts)+f'" fill="none" stroke="{c}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round" {x}/>'
def up(x,y,s): return f'<text transform="translate({x} {y}) rotate(-90)" text-anchor="middle" fill="{INK}" font-size="20">{s}</text>'
def shape(d,fill='var(--lt-mist)',w=2.2): return f'<path d="{d}" fill="{fill}" stroke="{INK}" stroke-width="{w}" stroke-linejoin="round"/>'
CAR='#C9DDF0'
def car(x,y,flip=False):
    """a car 100 long, its wheels on y"""
    b=shape('M4 -10V-24Q6 -30 22 -32L36 -48H66L80 -32Q96 -30 96 -22V-10Z',CAR)+shape('M42 -33L46 -42H54V-33ZM58 -33V-42H64L72 -33Z','#fff',1.6)+''.join(f'<circle cx="{c}" cy="-10" r="10" fill="{INK}"/><circle cx="{c}" cy="-10" r="4" fill="#fff"/>' for c in(26,74))
    return f'<g transform="translate({x+100 if flip else x} {y}){" scale(-1 1)" if flip else ""}">{b}</g>'
def trolley(x,y,w,name,fill=CAR): return shape(f'M{x} {y-10}V{y-44}H{x+w}V{y-10}Z',fill)+t(x+w/2,y-20,name,'middle',w=700)+''.join(f'<circle cx="{c}" cy="{y-7}" r="7" fill="{INK}"/>' for c in(x+16,x+w-16))
box=lambda x,y,w,h,s='',f=CAR: shape(f'M{x} {y}H{x+w}V{y+h}H{x}Z',f)+(t(x+w/2,y+h/2+7,s,'middle') if s else '')
ground=lambda y,a=10,b=410: line(a,y,b,y,INK,2)

D['vectors']=svg('vectors',132,'Two cars with the same speed, 10 metres per second, moving in opposite directions. One has a velocity of plus 10 and the other of minus 10.',
 car(20,88,True)+car(300,88)+ground(88)+carrow(130,58,196,58,AL)+carrow(290,58,224,58,BE)+t(14,122,'velocity +10 m/s')+t(406,122,'velocity −10 m/s','end'))

# distance-time graph
gx=lambda v:60+v*330
D['dt']=svg('dt',214,'A distance–time graph. A straight sloping line shows constant speed, a flat line shows that the object is not moving, and a curve with an increasing gradient shows that its speed is increasing.',
 arrow(50,176,50,8)+arrow(50,176,408,176)+up(34,96,'Distance')+t(230,204,'Time','middle')+curve([(50,176),(150,104)])+curve([(150,104),(256,104)])+curve([(256+i,104-88*(i/124)**2) for i in range(0,125,4)])+
 t(112,164,'constant speed')+t(203,92,'not moving','middle')+t(334,126,'speed increasing','middle') )

# velocity-time graph with numbers
X=lambda s:62+s*32; Y=lambda v:178-v*11.5
D['vt']=svg('vt',242,'A velocity–time graph. The velocity increases from 0 to 12 metres per second in 4 seconds, then stays at 12 metres per second until 10 seconds. The area under the line is a triangle and a rectangle.',
 f'<path d="M{X(0)} {Y(0)}L{X(4)} {Y(12)}V{Y(0)}Z" fill="#D5E8F6"/><path d="M{X(4)} {Y(0)}V{Y(12)}H{X(10)}V{Y(0)}Z" fill="#F9E3C2"/>'+
 ''.join(line(X(0),Y(v),X(10),Y(v))+t(54,Y(v)+7,v,'end') for v in(0,4,8,12))+''.join(line(X(s),Y(0),X(s),Y(0)+5,INK)+t(X(s),Y(0)+25,s,'middle') for s in(0,2,4,6,8,10))+line(X(4),Y(12),X(4),Y(0),INK,1.6,'stroke-dasharray="5 5"')+
 arrow(62,178,62,14)+arrow(62,178,412,178)+curve([(X(0),Y(0)),(X(4),Y(12)),(X(10),Y(12))])+up(20,100,'Velocity (m/s)')+t(232,230,'Time (s)','middle')+t(X(2.8),162,'24 m','middle',w=700)+t(X(7),Y(6)+4,'72 m','middle',w=700))

# friction
D['friction']=svg('friction',126,'A box is pushed to the right along the ground. Friction acts on it to the left.',
 box(160,44,100,66)+ground(110)+carrow(84,62,156,62,AL)+t(116,50,'push','middle',AL,700)+carrow(156,96,90,96,BE)+t(82,99,'friction','end',BE,700)+arrow(170,24,250,24)+t(262,31,'motion'))

# adding forces along a line
def rf(y,a,b,res):
    s=box(120,y-24,46,48)
    if b>0: s+=carrow(168,y-14,168+a*9,y-14,AL)+carrow(168,y+14,168+b*9,y+14,AL)+t(176+a*9,y-7,f'{a} N')+t(176+b*9,y+21,f'{b} N')
    else: s+=carrow(168,y,168+a*9,y,AL)+carrow(118,y,118+b*9,y,BE)+t(176+a*9,y+7,f'{a} N')+t(110+b*9,y+7,f'{-b} N','end')
    return s+t(410,y+7,res,'end',w=700)
D['resultant']=svg('resultant',218,'Three boxes. Forces of 5 newtons and 3 newtons to the right give 8 newtons to the right. 5 newtons right and 3 newtons left give 2 newtons right. 4 newtons each way give 0.',
 t(410,22,'Resultant','end',SOFT)+rf(56,5,3,'8 N right')+rf(122,5,-3,'2 N right')+rf(184,4,-4,'0 N'))

D['fma']=svg('fma',132,'A 1200 kilogram car. The driving force is 4000 newtons forwards. Air resistance and friction are 1600 newtons backwards.',
 car(160,92,True)+ground(92)+carrow(268,62,352,62,AL)+carrow(152,62,112,62,BE)+t(310,46,'4000 N','middle',AL,700)+t(128,46,'1600 N','middle',BE,700)+t(210,122,'1200 kg','middle'))

# parachutist
def man(x,y,ch=False):
    b=f'<circle cx="{x}" cy="{y-20}" r="8" fill="{CAR}" stroke="{INK}" stroke-width="2"/>'+shape(f'M{x-8} {y-10}H{x+8}L{x+6} {y+14}H{x-6}Z',CAR)
    if ch: b=shape(f'M{x-34} {y-58}Q{x} {y-104} {x+34} {y-58}Q{x} {y-68} {x-34} {y-58}Z','#F9E3C2')+line(x-34,y-58,x-6,y-10,INK,1.4)+line(x+34,y-58,x+6,y-10,INK,1.4)+b
    return b
def stage(x,u,d,a,b):
    y=112
    return man(x,y)+(carrow(x,y-32,x,y-32-u,BE) if u else '')+carrow(x,y+17,x,y+17+d,AL)+t(x,206,a,'middle',w=700)+t(x,234,b,'middle')
D['falling']=svg('falling',248,'Three stages of a fall. At first there is only weight. Later, weight is larger than air resistance. At terminal velocity, air resistance and weight are equal.',
 stage(54,0,48,'At first','a = 10 m/s²')+stage(180,24,48,'Then','a decreases')+stage(332,48,48,'Terminal velocity','a = 0')+t(68,164,'weight',c=AL,w=700)+t(192,58,'air resistance',c=BE,w=700))
def vp(i):
    if i<128: return 1-math.exp(-i/21)
    if i<195: return .3+(vp(127)-.3)*math.exp(-(i-128)/10)
    return .3
D['chute']=svg('chute',206,'A velocity–time graph for a parachutist. Velocity increases by less and less until it reaches terminal velocity, decreases quickly when the parachute opens, then reaches a lower terminal velocity.',
 arrow(50,170,50,8)+arrow(50,170,410,170)+up(34,92,'Velocity')+t(230,198,'Time','middle')+curve([(50+i*1.16,170-132*vp(i)) for i in range(0,300)])+
 t(140,26,'terminal velocity','middle')+line(199,40,199,170,SOFT,1.6,'stroke-dasharray="5 5"')+t(209,62,'parachute opens')+t(412,156,'lower terminal velocity','end',z=19))

# stopping distances
def bar(y,a,b,v):
    k=6.2
    return t(10,y+21,v)+f'<rect x="98" y="{y}" width="{a*k}" height="30" fill="#D5E8F6" stroke="{INK}" stroke-width="1.8"/><rect x="{98+a*k}" y="{y}" width="{b*k}" height="30" fill="#F9E3C2" stroke="{INK}" stroke-width="1.8"/>'+t(98+a*k/2,y+22,f'{a} m','middle')+t(98+a*k+b*k/2,y+22,f'{b} m','middle')
D['stopping']=svg('stopping',152,'Stopping distances. At 10 metres per second, 7 metres thinking and 8 metres braking. At 20 metres per second, 14 metres thinking and 32 metres braking.',
 bar(10,7,8,'10 m/s')+bar(58,14,32,'20 m/s')+f'<rect x="60" y="114" width="20" height="20" fill="#D5E8F6" stroke="{INK}" stroke-width="1.6"/>'+t(88,131,'thinking')+f'<rect x="258" y="114" width="20" height="20" fill="#F9E3C2" stroke="{INK}" stroke-width="1.6"/>'+t(286,131,'braking'))

# stretching
def fe(x,name,pts): return arrow(x,140,x,14)+arrow(x,140,x+112,140)+t(x+54,166,'Extension','middle',z=19)+up(x-10,78,'Force').replace('font-size="20"','font-size="19"')+curve([(x+a,140-b) for a,b in pts])+t(x+54,196,name,'middle',w=700)
D['stretch']=svg('stretch',206,'Three graphs of force against extension. A spring gives a straight line through the origin, then curves after the limit of proportionality. A metal wire is similar, but the straight part is steeper and it then stretches a lot. A rubber band gives an S-shaped curve.',
 fe(30,'Spring',[(0,0),(60,78)]+[(60+i*2,78+26*(1-math.exp(-i/8))) for i in range(1,22)])+fe(166,'Metal wire',[(0,0),(22,84)]+[(22+i*4,84+18*(1-math.exp(-i/5))) for i in range(1,20)])+fe(303,'Rubber band',[(i*.95,42*(1-math.exp(-i/14))+ (i/100)**4*62) for i in range(0,101,2)])+
 f'<circle cx="90" cy="62" r="5" fill="{AL}"/><circle cx="188" cy="56" r="5" fill="{AL}"/>')
def spring(x,y1,y2,n=8,w=11):
    h=(y2-y1)/n; return curve([(x,y1)]+[(x+(w if i%2 else -w),y1+h*(i+.5)) for i in range(n)]+[(x,y2)],INK,2.2)
D['hooke']=svg('hooke',236,'Two springs hang from a clamp beside a ruler. One carries no load. The other carries a load and is longer. The extension is the difference in length.',
 line(50,16,330,16,INK,5)+spring(112,18,88)+line(112,88,112,100,INK,2)+spring(220,18,152)+box(200,164,40,36,'')+line(220,152,220,164,INK,2)+
 f'<rect x="300" y="26" width="26" height="196" fill="#FFF7DF" stroke="{INK}" stroke-width="1.8"/>'+''.join(line(300,26+i*9.8,300+(13 if i%5==0 else 8),26+i*9.8,INK,1.4) for i in range(1,20))+t(338,130,'ruler')+t(250,190,'load')+
 line(126,88,190,88,SOFT,1.6,'stroke-dasharray="5 5"')+line(130,152,206,152,SOFT,1.6,'stroke-dasharray="5 5"')+arrow(150,120,150,150)+arrow(150,120,150,90)+t(140,127,'extension','end',w=700)+t(12,60,'no load'))

# ramp practical
D['ramp']=svg('ramp',194,'A toy car rolls down a ramp and along a track between two marks that are 1.0 metre apart, timed with a stopwatch.',
 shape('M10 60L150 138H10Z')+f'<g transform="translate(46 70) rotate(29) scale(.62)">{car(0,0,True)}</g>'+ground(138)+car(176,138,True).replace('translate(276 138) scale(-1 1)','translate(238 138) scale(-.62 .62)')+
 line(170,138,170,90,AL,2.4)+line(380,138,380,90,AL,2.4)+arrow(276,160,172,160)+arrow(276,160,378,160)+t(275,182,'1.0 m','middle')+t(170,82,'start','middle',AL,700)+t(380,82,'stop','middle',AL,700)+
 f'<circle cx="275" cy="42" r="26" fill="#fff" stroke="{INK}" stroke-width="2.4"/><path d="M275 16v-8M275 42l12 -12" stroke="{INK}" stroke-width="3"/>'+t(310,40,'stopwatch'))

# collisions
D['collision']=svg('collision',218,'Before: trolley A, 2.0 kilograms, moves right at 3.0 metres per second towards trolley B, 1.0 kilogram, which is not moving. After: they move right together at 2.0 metres per second.',
 t(10,22,'Before',w=700)+trolley(70,92,84,'2.0 kg')+trolley(270,92,72,'1.0 kg','#F9E3C2')+ground(92)+carrow(84,34,152,34,AL)+t(162,41,'3.0 m/s',c=AL,w=700)+t(306,38,'not moving','middle')+
 t(10,132,'After',w=700)+trolley(150,204,84,'2.0 kg')+trolley(234,204,72,'1.0 kg','#F9E3C2')+ground(204)+carrow(196,146,244,146,AL)+t(254,153,'2.0 m/s',c=AL,w=700))
g=lambda i,m,s,h:h*math.exp(-((i-m)/s)**2)
D['impact']=svg('impact',206,'A graph of force against time for two crashes. Without an airbag the force is large and lasts a short time. With an airbag the force is smaller and lasts a longer time.',
 arrow(50,170,50,8)+arrow(50,170,410,170)+up(34,92,'Force')+t(230,198,'Time','middle')+curve([(60+i,170-g(i,46,17,136)) for i in range(0,100,2)],AL)+curve([(60+i,170-g(i,176,64,36)) for i in range(20,330,4)],BE)+t(134,50,'without airbag',c=AL,w=700)+t(262,120,'with airbag',c=BE,w=700))

D['pairs']=svg('pairs',150,'Two trolleys push each other apart. The force on A is 60 newtons to the left. The force on B is 60 newtons to the right.',
 trolley(130,104,70,'A')+trolley(220,104,70,'B','#F9E3C2')+ground(104)+carrow(124,70,50,70,BE)+carrow(296,70,370,70,AL)+t(84,54,'60 N','middle',BE,700)+t(336,54,'60 N','middle',AL,700)+t(84,132,'push of B on A','middle')+t(330,132,'push of A on B','middle'))

# moments
D['seesaw']=svg('seesaw',214,'A beam balanced on a pivot. A 300 newton force acts down 1.5 metres to the left of the pivot. A 500 newton force acts down at a distance d to the right.',
 shape('M210 104L190 142H230Z')+box(30,92,360,12,'')+carrow(60,42,60,88,BE)+carrow(300,11,300,88,AL)+t(72,56,'300 N',c=BE,w=700)+t(312,46,'500 N',c=AL,w=700)+
 line(60,108,60,172,SOFT,1.6,'stroke-dasharray="5 5"')+line(210,146,210,172,SOFT,1.6,'stroke-dasharray="5 5"')+line(300,108,300,172,SOFT,1.6,'stroke-dasharray="5 5"')+arrow(135,162,62,162)+arrow(135,162,208,162)+arrow(255,162,212,162)+arrow(255,162,298,162)+t(135,190,'1.5 m','middle')+t(255,190,'d','middle')+t(262,136,'pivot','middle'))
def beam(y,x,a,b):
    f=lambda n:n
    return box(50,y,320,10,'')+box(x-17,y-30,34,30,'','#F9E3C2')+carrow(60,y+14+f(a),60,y+14,BE)+carrow(360,y+14+f(b),360,y+14,BE)+t(74,y+44,f'{a} N',c=BE,w=700)+t(346,y+44,f'{b} N','end',BE,700)
D['beam']=svg('beam',238,'A light beam supported at both ends with an 80 newton block on it. With the block in the middle each support pushes up with 40 newtons. With the block nearer the right, the supports push up with 20 and 60 newtons.',
 beam(40,210,40,40)+t(258,30,'80 N','middle',w=700)+beam(150,285,20,60)+t(333,140,'80 N','middle',w=700))
