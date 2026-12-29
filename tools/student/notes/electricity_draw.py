"""Diagrams for the Electricity notes. Symbols come from kit.py."""
import math
from kit import *
svg=maker('n2')
D={}
def curve(pts,c=BE,w=3.2,x=''): return '<path d="M'+'L'.join(f'{a:.1f} {b:.1f}' for a,b in pts)+f'" fill="none" stroke="{c}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round" {x}/>'
def axes(x,y,w,h,xl,yl): return arrow(x,y+h,x,y-6)+arrow(x,y+h,x+w+6,y+h)+t(x+w/2,y+h+24,xl,'middle')+f'<text transform="translate({x-10} {y+h/2}) rotate(-90)" text-anchor="middle" fill="{INK}" font-size="20">{yl}</text>'

# direct and alternating current
def trace(x,name,pts):
    return t(x+76,20,name,'middle',w=700)+arrow(x,190,x,34)+arrow(x,114,x+160,114)+t(x+156,140,'Time','end')+curve(pts)
D['traces']=svg('traces',198,'Two graphs of current against time. The direct current is a flat line above zero. The alternating current is a wave that goes above and below zero.',
 f'<text transform="translate(22 112) rotate(-90)" text-anchor="middle" fill="{INK}" font-size="20">Current</text>'+
 trace(36,'Direct (d.c.)',[(36,68),(168,68)])+trace(250,'Alternating (a.c.)',[(250+i,114-50*math.sin(i/132*3*math.pi)) for i in range(133)]))

# common symbols
def grid(name,L,step,x0):
    b=''
    for i,(k,label) in enumerate(L):
        n=round(420/step); x=x0+(i%n)*step; y=34+(i//n)*88
        b+=hwire(y,x-40,x+40,[(k,x)])+t(x,y+44,label,'middle',z=19)
    return svg(name,188,'Circuit symbols: '+', '.join(l for _,l in L)+'.',b)
D['symbols']=grid('symbols',[('cell','Cell'),('battery','Battery'),('ac','a.c. supply'),('switch','Switch'),('fuse','Fuse'),('lamp','Lamp'),('A','Ammeter'),('V','Voltmeter')],105,53)
D['symbols2']=grid('symbols2',[('resistor','Resistor'),('variable','Variable resistor'),('ldr','LDR'),('thermistor','Thermistor'),('diode','Diode'),('led','LED')],140,70)

# where the meters go
D['meters']=svg('meters',226,'A battery, an ammeter reading 20 mA and a resistor in one loop. A voltmeter reading 6.0 V is connected across the resistor.',
 hwire(30,80,326,[('battery',210)])+vwire(326,30,130,[('A',80)])+vwire(80,30,130)+hwire(130,80,326,[('resistor',210)])+
 wire((150,130),(150,190))+wire((270,190),(270,130))+hwire(190,150,270,[('V',210)])+node(150,130)+node(270,130)+
 t(352,87,'20 mA')+t(238,218,'6.0 V')+t(210,110,'R','middle'))

# current against voltage for three components
def iv(cx,name,fn):
    w=52;h=66;cy=108
    pts=[(cx+w*v,cy-h*fn(v)) for v in [i/40 for i in range(-40,41)]]
    return line(cx,cy+h+4,cx,cy-h-4,INK,1.8)+line(cx-w-6,cy,cx+w+6,cy,INK,1.8)+curve(pts)+t(cx,206,name,'middle',w=700)
D['iv']=svg('iv',214,'Three graphs of current against voltage. A resistor gives a straight line through the origin. A filament lamp gives a curve whose gradient decreases. A diode has no current until the voltage is forwards, then the current increases steeply.',
 iv(70,'Resistor',lambda v:v*.85)+iv(210,'Filament lamp',lambda v:1.9*v/(1+1.15*abs(v)))+iv(346,'Diode',lambda v:0 if v<.45 else ((v-.45)/.55)**2.2*.95)+
''.join(t(c,28,'Current','middle',z=19)+t(c+37,132,'Voltage','middle',z=19) for c in(70,210,346)))
# practical circuit
D['ivcircuit']=svg('ivcircuit',226,'A battery, a switch, a variable resistor, an ammeter and the component in one loop. A voltmeter is connected across the component.',
 hwire(34,70,350,[('battery',140),('switch',210),('variable',285)])+vwire(350,34,130,[('A',84)])+vwire(70,34,130)+hwire(130,70,350,[('resistor',210)])+
 wire((150,130),(150,192))+wire((270,192),(270,130))+hwire(192,150,270,[('V',210)])+node(150,130)+node(270,130)+t(210,112,'Component','middle'))

# LDR and thermistor
def fall(x,xl,k):
    pts=[(x+6+i,46+100*(1-math.exp(-i/42))) for i in range(140)]
    return axes(x,38,146,122,xl,'Resistance')+curve(pts)+f'<g transform="translate({x+104} 62)">{wire((-38,0),(-27,0))}{wire((27,0),(38,0))}{SYM[k][1]}</g>'
D['sensors']=svg('sensors',194,'Two graphs. The resistance of an LDR decreases along a curve as the light intensity increases. The resistance of a thermistor decreases along a curve as the temperature increases.',
 fall(34,'Light intensity','ldr')+fall(254,'Temperature','thermistor'))
# sensing circuit
D['divider']=svg('divider',196,'A battery, a thermistor and a fixed resistor in one loop, with a voltmeter across the fixed resistor.',
 hwire(30,64,372,[('battery',215)])+vwire(64,30,120)+vwire(372,30,120)+hwire(120,64,372,[('thermistor',138),('resistor',275)])+wire((220,120),(220,172))+wire((330,172),(330,120))+hwire(172,220,330,[('V',275)])+node(220,120)+node(330,120)+t(138,166,'Thermistor','middle')+t(275,98,'Fixed resistor','middle'))

# series with values
D['series']=svg('series',192,'A 12 V battery in series with a 20 ohm and a 40 ohm resistor. The current is 0.20 A everywhere. The voltages are 4.0 V and 8.0 V.',
 hwire(48,84,336,[('battery',210)])+vwire(84,48,130)+vwire(336,48,130)+hwire(130,84,336,[('resistor',148),('resistor',272)])+
 t(210,22,'12 V','middle',w=700)+t(148,110,'20 Ω','middle')+t(272,110,'40 Ω','middle')+t(148,166,'4.0 V','middle',w=700)+t(272,166,'8.0 V','middle',w=700)+
 head(84,90,0,1,AL)+head(336,88,0,-1,AL)+t(72,96,'0.20 A','end',AL,700)+t(348,96,'0.20 A','start',AL,700))
# parallel with values
D['parallel']=svg('parallel',228,'A 6.0 V battery with a 12 ohm and a 6.0 ohm resistor in parallel. 1.5 A leaves the battery and splits into 0.5 A and 1.0 A, then joins again.',
 hwire(48,70,330,[('battery',200)])+vwire(70,48,188)+vwire(330,48,188)+hwire(118,70,330,[('resistor',200)])+hwire(188,70,330,[('resistor',200)])+node(70,118)+node(330,118)+
 t(200,22,'6.0 V','middle',w=700)+t(200,100,'12 Ω','middle')+t(200,221,'6.0 Ω','middle')+
 head(70,84,0,1,AL)+head(330,82,0,-1,AL)+t(342,90,'1.5 A','start',AL,700)+t(58,90,'1.5 A','end',AL,700)+
 head(278,118,1,0,AL)+t(278,104,'0.5 A','middle',AL,700)+head(278,188,1,0,AL)+t(278,174,'1.0 A','middle',AL,700))

# electrons colliding with ions
ions=[(60+c*75,y) for y in(52,102,152) for c in range(5)]
el=[(98,76),(172,128),(247,76),(322,128)]
def vib(x,y): return ''.join(f'<path d="M{x+s*21} {y-9}Q{x+s*26} {y} {x+s*21} {y+9}" fill="none" stroke="{AL}" stroke-width="2.2" stroke-linecap="round"/>' for s in(-1,1))
D['heating']=svg('heating',232,'Electrons moving through rows of vibrating metal ions in a wire.',
 f'<rect x="14" y="22" width="392" height="160" rx="14" fill="var(--lt-mist)" stroke="{LINE}" stroke-width="1.6"/>'+''.join(ball(x,y,16,'p')+vib(x,y) for x,y in ions)+
 ''.join(arrow(x+12,y,x+46,y)+ball(x,y,8,'e') for x,y in el)+ball(44,212,12,'p')+t(64,219,'vibrating metal ion')+ball(276,212,8,'e')+t(292,219,'electron'))

# appliance with earth wire and fuse
D['mains']=svg('mains',226,'A heater in a metal case. The live wire has a fuse in it. The earth wire joins the metal case. The neutral wire completes the circuit.',
 f'<rect x="244" y="34" width="160" height="112" rx="8" fill="var(--lt-mist)" stroke="{INK}" stroke-width="3.6"/>'+t(324,22,'Metal case','middle')+
 t(6,71,'Live')+t(6,123,'Neutral')+t(6,185,'Earth')+
 hwire(64,64,300,[('switch',112),('fuse',190)])+wire((84,116),(300,116))+vwire(300,64,116)+f'<g transform="translate(300 90) rotate(90)"><path d="M-18 -9H18V9H-18Z" fill="var(--lt-mist)" stroke="{INK}" stroke-width="2.4"/></g>'+t(318,97,'Heater')+
 wire((66,178),(324,178),(324,146))+node(324,146)+t(112,42,'Switch','middle')+t(190,42,'Fuse','middle')+t(324,204,'joined to the case','middle',SOFT))

# charging by friction
def plus(x,y): return f'<path d="M{x-6} {y}h12M{x} {y-6}v12" stroke="{AL}" stroke-width="2.6"/>'
def minus(x,y): return f'<path d="M{x-6} {y}h12" stroke="{BE}" stroke-width="3"/>'
rod=lambda x,y,w,f='#DCE6F2': f'<rect x="{x}" y="{y}" width="{w}" height="26" rx="13" fill="{f}" stroke="{INK}" stroke-width="1.8"/>'
cloth=lambda x,y,w=110,h=54: f'<path d="M{x} {y+8}Q{x+w*.25} {y-6} {x+w*.5} {y+4}T{x+w} {y+2}L{x+w-4} {y+h}Q{x+w*.7} {y+h-8} {x+w*.45} {y+h+2}T{x+4} {y+h-2}Z" fill="#F4E3C3" stroke="{INK}" stroke-width="1.8"/>'
D['friction']=svg('friction',202,'A cloth rubs a polythene rod. Electrons move from the cloth to the rod, so the rod becomes negative and the cloth becomes positive.',
 cloth(150,92,120,66)+rod(30,40,360)+''.join(minus(x,53) for x in range(70,380,40))+''.join(plus(x,y) for x,y in[(172,120),(210,126),(248,120),(190,144),(230,146)])+
 carrow(190,106,190,72,BE)+carrow(230,106,230,72,BE)+t(30,24,'Polythene rod gains electrons')+t(210,190,'Cloth loses electrons','middle'))
D['rods']=svg('rods',214,'Seen from above. A charged rod hangs from a thread at its middle. A second rod with the same charge is held close to one end, and the hanging rod turns away from it.',
 f'<g transform="rotate(-9 150 92)">{rod(30,79,240)}{"".join(minus(x,92) for x in(200,224,248))}</g><circle cx="150" cy="92" r="4.5" fill="{INK}"/>'+line(150,92,118,38,SOFT,1.6)+t(12,30,'Thread')+
 rod(196,140,208)+''.join(minus(x,153) for x in(216,240,264))+carrow(290,66,290,28,AL)+t(304,54,'turns away',c=AL,w=700)+t(300,194,'Rod held close','middle')+t(20,150,'Rod free to turn'))

# forces between charges
def pair(y,a,b2,s,lab):
    g=lambda x,k:f'<circle cx="{x}" cy="{y}" r="21" fill="{"#F9DFCF" if k=="+" else "#D5E8F6"}" stroke="{INK}" stroke-width="1.8"/>'+(plus(x,y) if k=='+' else minus(x,y))
    xs=(118,182) if s<0 else (62,238)
    ar=arrow(92,y,48,y,INK,2.6)+arrow(208,y,252,y,INK,2.6) if s<0 else arrow(88,y,132,y,INK,2.6)+arrow(212,y,168,y,INK,2.6)
    return ar+g(xs[0],a)+g(xs[1],b2)+t(300,y+7,lab,w=700)
D['forces']=svg('forces',178,'Two positive charges push apart. Two negative charges push apart. A positive and a negative charge pull together.',
 pair(28,'+','+',-1,'repel')+pair(88,'−','−',-1,'repel')+pair(148,'+','−',1,'attract'))
# a neutral wall next to a charged balloon
D['induced']=svg('induced',212,'A negative balloon next to a wall. Electrons in the wall move away from the balloon, so the surface of the wall nearest the balloon is positive.',
 f'<rect x="250" y="10" width="150" height="150" fill="var(--lt-mist)" stroke="{INK}" stroke-width="1.8"/>'+f'<path d="M62 85a62 62 0 0 1 124 0c0 36 -34 58 -62 62c-28 -4 -62 -26 -62 -62z" fill="#D5E8F6" stroke="{INK}" stroke-width="1.8"/>'+
 ''.join(minus(168,y) for y in(62,85,108))+minus(124,50)+minus(124,85)+minus(124,120)+''.join(plus(268,y) for y in(35,60,85,110,135))+''.join(minus(334,y) for y in(35,60,85,110,135))+
 carrow(284,60,320,60,BE)+carrow(284,110,320,110,BE)+t(124,186,'Negative balloon','middle')+t(325,186,'Neutral wall','middle'))

# inkjet printer
drop=lambda x,y,k=1: f'<circle cx="{x}" cy="{y}" r="8" fill="#D5E8F6" stroke="{INK}" stroke-width="1.4"/>'+(f'<path d="M{x-4} {y}h8" stroke="{BE}" stroke-width="2.4"/>' if k else '')
path=[(178,110),(206,108),(234,101),(262,90),(290,77),(318,64)]
D['inkjet']=svg('inkjet',214,'Ink drops are given a negative charge, then pass between a positive and a negative plate. They bend towards the positive plate and land on the paper.',
 f'<path d="M10 92H66L84 104V116L66 128H10Z" fill="var(--lt-mist)" stroke="{INK}" stroke-width="2"/>'+t(12,82,'Nozzle')+
 drop(106,110,0)+f'<rect x="126" y="92" width="32" height="36" rx="4" fill="none" stroke="{INK}" stroke-width="2.4"/>'+drop(142,110)+t(142,152,'charged','middle')+
 ''.join(drop(x,y) for x,y in path[1:])+f'<rect x="196" y="34" width="112" height="14" fill="#F9DFCF" stroke="{INK}" stroke-width="1.8"/><rect x="196" y="146" width="112" height="14" fill="#D5E8F6" stroke="{INK}" stroke-width="1.8"/>'+plus(252,41)+minus(252,153)+t(252,24,'positive plate','middle')+t(252,186,'negative plate','middle')+
 f'<rect x="362" y="20" width="12" height="160" fill="#fff" stroke="{INK}" stroke-width="1.8"/>'+arrow(330,58,358,47)+t(368,206,'Paper','middle'))
if __name__=='__main__':
    for k,v in D.items(): print(k,len(v))
