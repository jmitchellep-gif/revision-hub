"""Diagrams for the Matter notes."""
import math
from kit import *
svg=maker('n5')
D={}
SKY='#D5E8F6'; WARM='#F9E3C2'; GREY='#D8E0EC'
def path(d,f='none',s=INK,w=2.2,x=''): return f'<path d="{d}" fill="{f}" stroke="{s}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round" {x}/>'
def rect(x,y,w,h,f='#fff',r=5,s=INK,sw=2.2): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{f}" stroke="{s}" stroke-width="{sw}"/>'
def dash(x1,y1,x2,y2,c=SOFT): return line(x1,y1,x2,y2,c,1.7,'stroke-dasharray="6 5"')
def both(x1,y1,x2,y2): return line(x1,y1,x2,y2,INK,2,'marker-start="url(#@a)" marker-end="url(#@a)"')
def dot(x,y,r=9,f=SKY): return f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" fill="{f}" stroke="{INK}" stroke-width="1.8"/>'
def up(x,y,s): return f'<text transform="translate({x} {y}) rotate(-90)" text-anchor="middle" fill="{INK}" font-size="20">{s}</text>'
def can():
    # water level with the spout, stone under water, overflow into a measuring cylinder
    s=path('M90 62V170Q90 176 96 176H194Q200 176 200 170V74L238 88V78L200 62Z',SKY,'none',0)
    s+=path('M90 34V170Q90 176 96 176H194Q200 176 200 170V74L236 90')+path('M200 34V62L240 78')+line(90,62,200,62,BE,2)
    s+=path('M122 150q-4 -22 16 -28q26 -6 34 12q8 22 -10 28q-34 6 -40 -12Z','#9AA6B8')+line(146,122,146,16,INK,1.6)
    s+=path('M243 90q10 8 10 40',s=BE,w=3)
    s+=path('M236 112V186H276V112','none')+rect(237,146,38,39,SKY,0,'none',0)+path('M236 112V186H276V112')+''.join(line(276,y,266,y,INK,1.4) for y in(124,136,148,160,172))
    return s+t(80,110,'full','end')+t(80,136,'to the','end')+t(80,162,'spout','end')+t(290,150,'volume of')+t(290,176,'the stone')
D['can']=svg('can',198,'A displacement can full of water to the spout. A stone lowered in on a thread pushes water out into a measuring cylinder. The volume collected is the volume of the stone.',can())
D['area']=svg('area',180,'The same block stands on a large face and on a small face. The weight is the same, so the pressure is greater under the small face.',
 rect(38,86,96,44,WARM)+t(94,74,'weight',c=AL,w=700)+rect(278,34,44,96,WARM)+line(4,130,416,130,INK,2.6)+t(98,160,'large area')+t(312,160,'small area')+t(334,100,'weight',c=AL,w=700)+''.join(f'<circle cx="{x}" cy="{y}" r="4" fill="{AL}"/>'+carrow(x,y,x,y+63,AL,4) for x,y in((86,108),(300,82))))
def depth():
    s=rect(120,34,180,150,SKY,3,'none',0)+path('M120 14V178Q120 184 126 184H294Q300 184 300 178V14')+line(120,34,300,34,BE,2)
    cx,cy=230,128
    for a in range(0,360,45):
        r=math.radians(a); s+=carrow(round(cx+36*math.cos(r),1),round(cy+36*math.sin(r),1),round(cx+10*math.cos(r),1),round(cy+10*math.sin(r),1),BE,2.4)
    return s+f'<circle cx="{cx}" cy="{cy}" r="4" fill="{INK}"/>'+both(152,34,152,128)+dash(140,128,190,128)+t(137,88,'h','middle',w=700)+t(312,120,'equal in all')+t(312,146,'directions')
D['depth']=svg('depth',194,'A point at depth h in a tank of water. The pressure at the point is equal in all directions.',depth())
def states():
    s=''
    for i,n in enumerate(('solid','liquid','gas')): s+=rect(12+i*138,8,120,112)+t(72+i*138,146,n,'middle',w=700)
    s+=''.join(dot(12+13.5+c*18.6,111-r*18.6) for r in range(5) for c in range(6))
    P=[(9.2, 9.2), (9.2, 27.6), (107.8, 9.2), (27.6, 9.2), (107.8, 27.6), (46.0, 9.2), (89.4, 9.2), (64.4, 9.2), (36.8, 25.1), (76.9, 22.7), (55.2, 25.1), (67.7, 38.6), (90.8, 34.7), (46.0, 41.1), (105.5, 45.9), (24.1, 38.4), (33.3, 54.4), (9.2, 49.3), (58.5, 54.6), (81.6, 50.7), (18.4, 65.2), (96.3, 61.8), (72.4, 66.6), (87.1, 77.7), (9.2, 81.1), (45.8, 67.9), (59.7, 79.9)]   # packed at random, each one resting on others
    s+=''.join(dot(151.5+x,118.5-y) for x,y in P)
    for x,y,dx,dy in((310,28,18,2),(374,46,-18,8),(334,74,-14,-12),(304,102,6,-22),(384,98,-18,-12)): s+=arrow(x,y,x+dx*1.5,y+dy*1.5)+dot(x,y)
    return s
D['states']=svg('states',160,'Particles in the three states. Solid: touching, in a regular pattern. Liquid: mostly touching, with no pattern. Gas: far apart and moving in all directions.',states())
def curve():
    s=arrow(56,186,56,12)+arrow(56,186,410,186)
    s+=path('M56 172L110 128H196L262 58H346L392 30',s=BE,w=3.6)
    return s+up(28,96,'temperature')+t(406,210,'time','end')+t(153,152,'melting','middle',w=700)+t(304,84,'boiling','middle',w=700)+t(66,116,'solid')+t(216,84,'liquid','end')+t(384,62,'gas')
D['curve']=svg('curve',218,'A temperature against time graph for a solid heated steadily. The line is flat while it melts and flat again while it boils.',curve())
def shc():
    s=rect(138,68,144,124,'#F9E3C2',10)+rect(150,80,120,100,GREY)+rect(176,50,14,92,'#F3C38A',3)+rect(232,30,8,112,'#fff',4)+rect(234.4,96,3.2,42,AL,1,'none',0)
    s+=path('M180 50V24H64V60')+path('M186 50V36H92V60')+rect(20,60,100,64,'#fff')+t(70,85,'joule-','middle')+t(70,113,'meter','middle')
    return s+line(244,44,290,44,INK,1.5)+t(296,51,'thermometer')+t(130,156,'heater','end')+line(134,148,174,126,INK,1.5)+line(262,136,292,136,INK,1.5)+t(298,143,'metal block')+line(276,180,292,180,INK,1.5)+t(298,187,'insulation')
D['shc']=svg('shc',204,'A metal block, wrapped in insulation, with a heater and a thermometer in two holes. The heater is connected to a joulemeter.',shc())
def gas():
    s=rect(110,14,200,150,'#fff',4,INK,3)
    for x,y,dx,dy in((150,50,30,-14),(190,120,-24,26),(230,60,26,22),(180,84,-32,-6),(270,130,-10,-30),(222,140,28,8)): s+=arrow(x,y,x+dx,y+dy)+dot(x,y,8)
    s+=line(262,92,300,74,SOFT,1.8,'stroke-dasharray="5 4"')+line(300,74,276,46,SOFT,1.8,'stroke-dasharray="5 4"')+dot(300,74,8,'#F3C38A')+carrow(312,74,362,74,AL,4)
    return s+t(322,106,'force on')+t(322,132,'the wall')
D['gas']=svg('gas',178,'Gas molecules move randomly in a box. One hits a wall and pushes outwards on it.',gas())
def zero():
    y=lambda T:158-(T+273)*.27; x=lambda T:70+(T+273)*.72
    s=arrow(50,158,410,158)+arrow(round(x(0),1),158,round(x(0),1),14)
    s+=line(x(-273),158,x(0),y(0),BE,2.6,'stroke-dasharray="7 6"')+line(x(0),y(0),x(170),y(170),BE,3.6)
    s+=line(x(-273),152,x(-273),164)+''.join(path(f'M{x(T)-6:.1f} {y(T)-6:.1f}l12 12m0 -12l-12 12') for T in(20,60,100,140))
    return s+t(x(-273),184,'−273','middle',w=700)+t(x(0),184,'0','middle')+t(406,213,'temperature (°C)','end')+t(x(0)-14,30,'pressure','end')
D['zero']=svg('zero',224,'A graph of the pressure of a gas against its temperature in degrees Celsius. The straight line, continued backwards, reaches zero pressure at minus 273 degrees Celsius.',zero())
def laws():
    s=''
    for x in(40,248): s+=arrow(x,150,x,12)+arrow(x,150,x+160,150)+up(x-14,80,'pressure')
    s+=line(40,150,176,38,BE,3.6)+path('M'+'L'.join(f'{248+v:.1f} {150-2100/v:.1f}' for v in range(17,150,3)),s=BE,w=3.6)
    return s+t(196,174,'temperature (K)','end')+t(404,174,'volume','end')
D['laws']=svg('laws',186,'Two graphs. Pressure against kelvin temperature is a straight line through the origin. Pressure against volume is a curve that decreases as the volume increases.',laws())
def beaker():
    s=path('M130 132V142Q130 148 136 148H254Q260 148 260 142V132Z',SKY,'none',0)+path('M130 30V142Q130 148 136 148H254Q260 148 260 142V30')
    s+=''.join(f'<rect x="{x}" y="{y}" width="24" height="20" rx="4" fill="#fff" stroke="{INK}" stroke-width="1.6" transform="rotate({a} {x+12} {y+10})"/>' for x,y,a in((140,60,8),(172,64,-12),(222,62,14),(144,90,-8),(216,92,6),(148,120,5),(180,122,-6),(224,121,10)))
    s+=rect(196,10,9,106,'#fff',4)+rect(199.2,70,2.6,42,AL,1,'none',0)+path('M196 172q-13 -10 0 -20q13 10 0 20Z','#F0B24A',AL,1.8)
    return s+line(206,24,274,24,INK,1.5)+t(280,31,'thermometer')+line(242,104,274,104,INK,1.5)+t(280,111,'crushed ice')
D['beaker']=svg('beaker',184,'A beaker of crushed ice with a thermometer in it, heated gently from below.',beaker())
