"""Diagrams for the Energy notes."""
import math
from kit import *
svg=maker('n4')
D={}
GREY='#D8E0EC'; SKY='#D5E8F6'; WARM='#F9E3C2'
def path(d,f='none',s=INK,w=2.2,x=''): return f'<path d="{d}" fill="{f}" stroke="{s}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round" {x}/>'
def rect(x,y,w,h,f='#fff',r=6,s=INK): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{f}" stroke="{s}" stroke-width="2.2"/>'
def dash(x1,y1,x2,y2): return line(x1,y1,x2,y2,SOFT,1.7,'stroke-dasharray="6 5"')
def both(x1,y1,x2,y2): return line(x1,y1,x2,y2,INK,2,'marker-start="url(#@a)" marker-end="url(#@a)"')
def store(x,y,a,f,w=124): return rect(x,y,w,72,f,10)+t(x+w/2,y+30,a,'middle',w=700)+t(x+w/2,y+58,'store','middle')
D['chain']=svg('chain',224,'A falling ball. Energy is transferred mechanically from the gravitational store of the ball to its kinetic store, then to the thermal stores of the ground and the surroundings when it lands.',
 store(8,10,'gravitational',SKY,146)+arrow(158,46,266,46)+t(212,34,'falls','middle')+store(270,10,'kinetic',WARM,142)+arrow(341,84,341,138)+t(330,118,'hits the ground','end')+store(270,144,'thermal',GREY,142))
def sankey():
    x0,y0,H=20,40,96; u=24; W=72
    # input block, useful band straight on, waste band turning down
    s=path(f'M{x0} {y0}H340V{y0-8}L372 {y0+u/2}L340 {y0+u+8}V{y0+u}H190'
           f'A{W+20} {W+20} 0 0 1 {190+W+20} {y0+u+W+20}V168H{190+W+34}L{190+20+W/2} 206L{190+6} 168H{190+20}V{y0+u+W+20}A20 20 0 0 0 190 {y0+H}H{x0}Z',SKY)
    return s+t(105,y0+42,'input','middle')+t(105,y0+68,'400 J','middle',w=700)+t(408,y0+u+40,'useful 100 J','end',w=700)+t(318,178,'wasted','start')+t(318,204,'300 J','start',w=700)
D['sankey']=svg('sankey',222,'A Sankey diagram. The input arrow of 400 joules splits into a narrow useful arrow of 100 joules that goes straight on and a wide wasted arrow of 300 joules that turns down.',sankey())
def convection():
    s=path('M110 44H310V176Q310 184 302 184H118Q110 184 110 176Z',SKY,'none',0)+path('M110 22V176Q110 184 118 184H302Q310 184 310 176V22')
    s+=path('M150 192q-14 18 0 28q14 -10 0 -28Z','#F0B24A',AL,1.8)
    s+=carrow(150,164,150,76,AL,3.4)+carrow(172,62,252,62,INK,3)+carrow(274,76,274,164,BE,3.4)+carrow(252,168,172,168,INK,3)
    return s+t(98,100,'warm:','end')+t(98,126,'rises','end')+t(322,100,'cool:')+t(322,126,'sinks')
D['convection']=svg('convection',228,'A convection current in a beaker heated at the bottom on one side. Warm water rises above the flame and cooler water sinks on the other side.',convection())
def bar():
    """particles almost touching in a bar; the arrows above them show how far each one vibrates"""
    s=rect(12,44,396,34,'#fff',4)
    for i in range(13):
        x=30+i*30; h=13-i*.42
        s+=f'<circle cx="{x}" cy="61" r="13" fill="{SKY}" stroke="{INK}" stroke-width="2"/>'+line(x-h+3,28,x+h-3,28,AL,2)
        s+=''.join(f'<path d="M{x+k*h:.1f} 28L{x+k*(h-5):.1f} 24V32Z" fill="{AL}"/>' for k in(-1,1))
    return s+t(12,106,'hot end')+t(408,106,'cold end','end')+carrow(128,100,286,100,AL,3)+t(207,128,'energy','middle',AL,700)
D['conduction']=svg('conduction',138,'Particles close together in a metal bar. They are all vibrating, and they vibrate more at the hot end. The vibrations are passed on towards the cold end.',bar())
def rods():
    s=rect(14,34,50,142,WARM)+t(39,24,'heater','middle')
    for i,(n,c) in enumerate((('copper','#E0A070'),('iron','#C3CAD6'),('glass','#DCEBF5'))):
        y=48+i*50; s+=rect(64,y,220,12,c,3)+f'<ellipse cx="276" cy="{y+16}" rx="7" ry="4" fill="#F0E442" stroke="{INK}" stroke-width="1.4"/>'+rect(262,y+20,28,7,GREY,3)+t(304,y+14,n)
    return s+t(276,202,'coin held on with wax','middle')
D['rods']=svg('rods',212,'Three rods of the same size, copper, iron and glass, touch a heater at one end. A coin is stuck under the other end of each rod with wax.',rods())
def cans():
    s=''
    for x,f,n,c in((70,'#1F2A3C','dull black','#fff'),(290,'#F4F7FB','shiny silver',INK)):
        s+=line(x+30,16,x+30,70,INK,3.2)+line(x+30,26,x+30,60,AL,1.4)+rect(x,56,60,84,f,5)+t(x+30,174,n,'middle')
    s+=rect(186,60,48,76,'#F3C38A',5)+t(210,46,'heater','middle')+''.join(path(f'M{a} {y}q6 -7 12 0t12 0',s=AL,w=2) for y in(78,98,118) for a in(144,250))
    return s+both(132,148,186,148)+both(234,148,288,148)+t(210,204,'equal distances','middle')
D['cans']=svg('cans',216,'A dull black can and a shiny silver can of water stand the same distance from a heater, each with a thermometer in it.',cans())
def flask():
    s=path('M150 54V186Q150 208 172 208H220Q242 208 242 186V54','#fff',INK,3)+path('M166 54V178Q166 192 180 192H212Q226 192 226 178V54',WARM,INK,3)
    s+=rect(144,24,104,30,BE,6)
    s+=line(254,39,292,39,INK,1.6)+t(298,46,'lid')+line(234,96,292,96,INK,1.6)+t(298,103,'vacuum')+line(227,150,292,150,INK,1.6)+t(298,157,'shiny')+t(298,183,'surfaces')
    return s+t(196,130,'hot','middle')+t(196,156,'drink','middle')
D['flask']=svg('flask',222,'A vacuum flask holding a hot drink. It has a lid, two shiny walls and a vacuum between the walls.',flask())
D['work']=svg('work',132,'A box is pushed by a force F and moves a distance d in the direction of the force.',
 line(10,92,410,92,INK,2.4)+rect(96,42,62,50,WARM)+carrow(30,67,92,67,AL,4)+t(58,52,'F','middle',AL,700)+f'<rect x="306" y="42" width="62" height="50" rx="6" fill="none" stroke="{SOFT}" stroke-width="1.8" stroke-dasharray="6 5"/>'+both(158,112,368,112)+dash(158,92,158,118)+dash(368,92,368,118)+t(232,80,'d','middle',w=700))
def fall():
    s=line(20,201,180,201,INK,2.6)+t(208,30,'GPE',w=700)+t(322,30,'KE',w=700)
    for i,y in enumerate((52,120,188)):
        g=(100,50,0)[i]; k=100-g
        s+=f'<circle cx="70" cy="{y}" r="12" fill="{AL}"/>'
        for x,v,c in((208,g,BE),(322,k,'#E8A33D')): s+=f'<rect x="{x}" y="{y-9}" width="84" height="18" rx="3" fill="#fff" stroke="{INK}" stroke-width="1.6"/>'+(f'<rect x="{x}" y="{y-9}" width="{84*v/100}" height="18" rx="3" fill="{c}" stroke="{INK}" stroke-width="1.6"/>' if v else '')
    return s+carrow(70,70,70,100,INK,2.6)+carrow(70,138,70,168,INK,2.6)+both(130,64,130,200)+t(142,134,'h')
D['fall']=svg('fall',216,'A ball falls from height h. At the top all its energy is in the gravitational store, halfway down half is in the gravitational store and half in the kinetic store, and just before it lands all of it is in the kinetic store.',fall())
def station():
    B=lambda x,y,w,n,f: rect(x,y,w,42,f)+t(x+w/2,y+28,n,'middle')
    s=B(8,12,100,'fuel',GREY)+arrow(58,56,58,84)+B(8,88,100,'boiler',WARM)+arrow(110,109,154,109)
    s+=B(158,88,100,'turbine',SKY)+arrow(260,109,304,109)+B(308,88,104,'generator',SKY)
    s+=B(132,12,152,'wind or water',GREY)+arrow(208,56,208,84)+t(133,154,'steam','middle')+arrow(360,132,360,162)+t(360,184,'electricity','middle',w=700)
    return s
D['station']=svg('station',194,'Fuel heats water in a boiler to make steam, and the steam turns a turbine. Wind or moving water turns a turbine directly. The turbine turns a generator, which transfers energy electrically.',station())
