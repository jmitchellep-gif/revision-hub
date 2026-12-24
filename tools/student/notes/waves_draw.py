"""Diagrams for the Waves notes."""
import math
from kit import *
svg=maker('n3')
D={}
S=math.sin; pi=math.pi; rad=math.radians
def curve(pts,c=BE,w=3.2,x=''): return '<path d="M'+'L'.join(f'{a:.1f} {b:.1f}' for a,b in pts)+f'" fill="none" stroke="{c}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round" {x}/>'
def sine(x0,x1,y,a,wl,ph=0,c=BE,w=3.2): return curve([(x0+i,y-a*S(2*pi*i/wl+ph)) for i in range(0,int(x1-x0)+1,2)],c,w)
def up(x,y,s): return f'<text transform="translate({x} {y}) rotate(-90)" text-anchor="middle" fill="{INK}" font-size="20">{s}</text>'
def both(x1,y1,x2,y2): return line(x1,y1,x2,y2,INK,2,'marker-start="url(#@a)" marker-end="url(#@a)"')
def dash(x1,y1,x2,y2,c=SOFT): return line(x1,y1,x2,y2,c,1.7,'stroke-dasharray="6 5"')
def poly(p,f='#D5E8F6',w=2): return '<path d="M'+'L'.join(f'{a} {b}' for a,b in p)+f'Z" fill="{f}" stroke="{INK}" stroke-width="{w}" stroke-linejoin="round"/>'
def ray(x1,y1,x2,y2,c=AL,w=2.8,at=.55):
    """a light ray with its arrowhead part of the way along"""
    n=math.hypot(x2-x1,y2-y1); dx=(x2-x1)/n; dy=(y2-y1)/n; mx=x1+(x2-x1)*at; my=y1+(y2-y1)*at
    return line(round(x1,1),round(y1,1),round(x2,1),round(y2,1),c,w)+f'<path d="M{mx+dx*8:.1f} {my+dy*8:.1f}L{mx-dx*6-dy*7:.1f} {my-dy*6+dx*7:.1f}L{mx-dx*6+dy*7:.1f} {my-dy*6-dx*7:.1f}Z" fill="{c}"/>'
def arc(cx,cy,r,a,b):
    """angle mark from a to b, degrees measured clockwise from straight up"""
    p=lambda d:(cx+r*S(rad(d)),cy-r*math.cos(rad(d)))
    (x1,y1),(x2,y2)=p(a),p(b); return f'<path d="M{x1:.1f} {y1:.1f}A{r} {r} 0 0 1 {x2:.1f} {y2:.1f}" fill="none" stroke="{INK}" stroke-width="1.8"/>'
P2=lambda cx,cy,r,d:(cx+r*S(rad(d)),cy-r*math.cos(rad(d)))

D['transverse']=svg('transverse',176,'A transverse wave. The vibrations are up and down, at right angles to the direction the wave travels. The wavelength is from one crest to the next. The amplitude is from the middle to a crest.',
 dash(20,96,330,96)+sine(20,330,96,42,130)+both(52.5,38,182.5,38)+t(117,28,'wavelength','middle')+both(312.5,94,312.5,56)+t(312,40,'amplitude','middle')+
 both(20,60,20,132)+t(12,162,'vibrations')+arrow(250,155,338,155)+t(346,162,'travels'))
bars=[]
x=24
while x<396:
    bars.append(x); x+=9-5.6*math.cos(2*pi*(x-60)/124)
D['longitudinal']=svg('longitudinal',160,'A longitudinal wave. The vibrations are backwards and forwards, parallel to the direction the wave travels. The wavelength is from one compression to the next.',
 ''.join(line(round(b,1),44,round(b,1),104,BE,2.4) for b in bars)+both(60,30,184,30)+t(122,20,'wavelength','middle')+t(308,126,'compression','middle')+t(122,126,'rarefaction','middle')+both(12,146,72,146)+t(82,153,'vibrations')+arrow(250,146,338,146)+t(346,153,'travels'))

def gr(x,xl,lab): return arrow(x,140,x,10)+arrow(x,86,x+170,86)+t(x+172,110,xl,'end')+sine(x,x+98,86,36,65)+both(x+16,134,x+81,134)+dash(x+16,50,x+16,134)+dash(x+81,50,x+81,134)+t(x+50,160,lab,'middle',w=700)
D['graphs']=svg('graphs',170,'Two graphs of the same wave. When the horizontal axis is distance, one complete wave is the wavelength. When the axis is time, one complete wave is the period.',
 up(22,86,'displacement')+gr(34,'distance','wavelength')+up(232,86,'displacement')+gr(243,'time','time period'))

# Doppler
D['doppler']=svg('doppler',218,'Circular wavefronts from a siren that moves to the right. The wavefronts are close together in front of it and spread out behind it.',
 ''.join(f'<circle cx="{246-i*14}" cy="106" r="{14+i*24}" fill="none" stroke="{BE}" stroke-width="2.2"/>' for i in range(4))+f'<circle cx="252" cy="106" r="7" fill="{AL}"/>'+carrow(262,106,300,106,AL)+t(20,180,'longer')+t(20,206,'wavelength')+t(400,180,'shorter','end')+t(400,206,'wavelength','end')+t(308,112,'moves','start',AL,700))
# water waves refracting
def fronts():
    s=poly([(10,10),(410,10),(410,96),(10,96)],'#C9DDF0')+poly([(10,96),(410,96),(410,190),(10,190)],'#E9F3FB')
    i=40; r=25; k=S(rad(r))/S(rad(i))
    for n in range(1,6):
        cx=70+n*52
        # a wavefront meets the boundary at cx: 40 degrees to it above, 25 degrees below
        L=100; s+=line(cx,96,round(cx+L*math.cos(rad(i)),1),round(96-L*S(rad(i)),1),BE,2.6)
        M=100; s+=line(cx,96,round(cx-M*math.cos(rad(r)),1),round(96+M*S(rad(r)),1),BE,2.6)
    s+=dash(200,28,200,176)
    return s+ray(200-88*S(rad(i)),96-88*math.cos(rad(i)),200,96,at=.5)+ray(200,96,200+88*S(rad(r)),96+88*math.cos(rad(r)),at=.5)+t(20,34,'deep: faster')+t(400,180,'shallow: slower','end')
D['fronts']=svg('fronts',200,'Water waves pass from deep to shallow water. The wavefronts get closer together and the direction of travel bends towards the normal.',fronts())

# spectrum
names=['radio','microwave','infrared','visible','ultraviolet','X-ray','gamma']
VIS=['#D55E00','#E8892B','#F0E442','#2E9E5B','#3D8FD1','#3F51B5','#7E3F98']
def spectrum():
    s='';w=56
    fills=['#E3E9F3','#D3DDEC','#F6D9C6','','#DCCBEA','#C9D6EE','#B4C3E2']
    for i,n in enumerate(names):
        x=14+i*w
        if i==3: s+=''.join(f'<rect x="{x+j*w/7:.1f}" y="60" width="{w/7+.4:.1f}" height="64" fill="{c}"/>' for j,c in enumerate(VIS))+f'<rect x="{x}" y="60" width="{w}" height="64" fill="none" stroke="{INK}" stroke-width="1.8"/>'
        else: s+=f'<rect x="{x}" y="60" width="{w}" height="64" fill="{fills[i]}" stroke="{INK}" stroke-width="1.8"/>'
        s+=t(x+w/2,(46 if i%2 else 146),n,'middle',w=700 if i==3 else 400)
    return s
D['spectrum']=svg('spectrum',232,'The electromagnetic spectrum in order: radio, microwave, infrared, visible, ultraviolet, X-ray, gamma. Along this order the wavelength decreases and the frequency increases. Visible light goes from red to violet.',
 spectrum()+arrow(16,176,220,176)+t(232,183,'higher frequency')+arrow(16,212,220,212)+t(232,219,'shorter wavelength'))

# reflection
def refl():
    cx,cy=210,150
    a=P2(cx,cy,150,-42); b=P2(cx,cy,150,42)
    s=line(60,cy,360,cy,INK,4)+''.join(line(x,cy,x-8,cy+10,INK,1.4) for x in range(70,362,14))+dash(cx,cy,cx,20)
    return s+ray(*a,cx,cy)+ray(cx,cy,*b)+arc(cx,cy,46,-42,0)+arc(cx,cy,46,0,42)+t(192,96,'i','middle',w=700)+t(228,96,'r','middle',w=700)+t(218,28,'normal')+t(96,96,'incident','end')+t(96,122,'ray','end')+t(326,96,'reflected')+t(326,122,'ray')
D['reflection']=svg('reflection',172,'A ray reflecting from a mirror. The angle of incidence i and the angle of reflection r are equal, and both are measured from the normal.',refl())

# refraction through a block
def block():
    ax,ay=150,62; i=50; r=math.degrees(math.asin(S(rad(i))/1.5)); th=92
    bx=ax+th*math.tan(rad(r)); by=ay+th
    p=P2(ax,ay,80,-i); q=(bx+70*S(rad(i)),by+70*math.cos(rad(i)))
    s=poly([(40,ay),(330,ay),(330,by),(40,by)])+dash(ax,8,ax,ay+66)+dash(bx,by-56,bx,by+50)
    s+=ray(*p,ax,ay,at=.35)+ray(ax,ay,bx,by)+ray(bx,by,*q)
    s+=arc(ax,ay,36,-i,0)+t(ax-19,ay-40,'i','middle',w=700)+arc(ax,ay,44,180-r,180)+t(ax+17,ay+66,'r','middle',w=700)
    return s+t(322,ay+52,'glass','end')+t(322,ay-14,'air','end')
D['block']=svg('block',212,'A ray passing through a rectangular glass block. It bends towards the normal as it enters the glass and away from the normal as it leaves, so it leaves parallel to the way it came in.',block())
def prism():
    A=(200,18);B=(118,160);C=(282,160)
    s=poly([A,B,C])
    e=(155,96)
    s+=ray(20,128,*e,c=INK)
    for k,c in enumerate(VIS):
        y=88+k*3.4; x=200+ (y-18)*(82/142); s+=line(*e,round(x,1),round(y,1),c,2.4)+line(round(x,1),round(y,1),400,round(100+k*11.5,1),c,2.8)
    return s+t(14,112,'white')+t(404,92,'red','end')+t(404,196,'violet','end')
D['prism']=svg('prism',204,'White light enters a triangular prism and splits into colours. Red refracts the least and violet refracts the most.',prism())

# total internal reflection: three cases in a semicircular block
def tir(cx,i,name,mode):
    cy=66; R=56
    s=f'<path d="M{cx-R} {cy}A{R} {R} 0 0 0 {cx+R} {cy}Z" fill="#D5E8F6" stroke="{INK}" stroke-width="2"/>'+dash(cx,cy-46,cx,cy+44)
    a=(cx-1.45*R*S(rad(i)),cy+1.45*R*math.cos(rad(i)))
    s+=ray(*a,cx,cy,at=.5)
    if mode==0: r=math.degrees(math.asin(min(1,1.5*S(rad(i))))); s+=ray(cx,cy,*P2(cx,cy,58,r),at=.7)
    if mode==1: s+=ray(cx,cy,cx+62,cy-1,at=.7)
    if mode==2: s+=ray(cx,cy,cx+1.3*R*S(rad(i)),cy+1.3*R*math.cos(rad(i)),at=.6)
    return s+t(cx,176,name,'middle',w=700)
D['critical']=svg('critical',186,'Three rays inside a semicircular glass block. Below the critical angle the ray refracts out. At the critical angle it travels along the boundary. Above the critical angle it reflects back inside.',
 tir(70,25,'below c',0)+tir(210,41.8,'at c',1)+tir(350,58,'above c',2))
def fibre():
    s=f'<path d="M10 60H410V120H10Z" fill="#D5E8F6" stroke="none"/>'+line(10,60,410,60,INK,2.4)+line(10,120,410,120,INK,2.4)
    x=[10,64,172,280,388,410]; y=[90,60,120,60,120,108]
    for k in range(4): s+=ray(x[k],y[k],x[k+1],y[k+1],at=.55)
    s+=line(388,120,410,107.8,AL,2.8)
    for k in (1,3): s+=dash(x[k],60,x[k],104)
    return s+t(210,44,'lower refractive index outside','middle')+t(210,150,'higher refractive index inside','middle')
D['fibre']=svg('fibre',162,'Light travels along an optical fibre by reflecting inside it again and again.',fibre())

# speed of sound
def mic(x,y,n): return f'<rect x="{x-9}" y="{y-15}" width="18" height="30" rx="9" fill="#C9DDF0" stroke="{INK}" stroke-width="2.2"/>'+line(x,y+15,x,y+44,INK,2.4)+t(x,y-26,n,'middle')
D['speed']=svg('speed',196,'A loudspeaker makes a sound that passes microphone 1 and then microphone 2, which are 1.0 metre apart. A timer measures the time between them.',
 poly([(12,56),(30,56),(50,36),(50,96),(30,76),(12,76)],'#F9E3C2')+''.join(f'<path d="M{58+k*12} {46-k*6}q{12+k*3} {20+k*6} 0 {40+k*12}" fill="none" stroke="{BE}" stroke-width="2.4"/>' for k in range(3))+mic(140,66,'mic 1')+mic(360,66,'mic 2')+both(140,124,360,124)+t(250,146,'1.0 m','middle')+
 line(140,110,140,176,INK,2.2)+line(360,110,360,176,INK,2.2)+line(140,176,206,176,INK,2.2)+line(294,176,360,176,INK,2.2)+f'<rect x="206" y="158" width="88" height="34" rx="5" fill="#fff" stroke="{INK}" stroke-width="2.2"/>'+t(250,182,'timer','middle'))

# oscilloscope
def scope(x,a,n,ph=0):
    s=f'<rect x="{x}" y="10" width="176" height="132" rx="6" fill="#FFFFFF" stroke="{INK}" stroke-width="2.4"/>'
    s+=''.join(line(x+i*22,10,x+i*22,142,LINE,1) for i in range(1,8))+''.join(line(x,10+i*22,x+176,10+i*22,LINE,1) for i in range(1,6))
    return s+sine(x,x+176,76,a,176/n)
D['scope']=svg('scope',204,'An oscilloscope screen with squares. One complete wave is 4 squares wide, and the time base is 0.50 milliseconds per square.',
 scope(122,44,2)+both(144,160,232,160)+dash(144,32,144,160)+dash(232,32,232,160)+t(188,188,'1 wave = 4 squares','middle'))
def mini(x,a,n,l1,l2): return f'<rect x="{x}" y="8" width="124" height="96" rx="5" fill="#fff" stroke="{INK}" stroke-width="2.2"/>'+line(x,56,x+124,56,LINE,1.2)+sine(x,x+124,56,a,124/n)+t(x+62,130,l1,'middle',w=700)+t(x+62,158,l2,'middle')
D['pitch']=svg('pitch',142,'Three oscilloscope traces. Compared with the first, the second has a larger amplitude and is louder. The third has more waves on the screen and is higher pitched.',
 mini(8,18,2,'first sound','')+mini(148,40,2,'louder','')+mini(288,18,4,'higher pitch',''))
def sines():
    ox,oy=120,186
    s=arrow(ox,oy,ox,14)+arrow(ox,oy,ox+230,oy)
    k=1.5; sx=230; sy=172
    P=[(.17,.26),(.33,.50),(.43,.64),(.51,.77),(.57,.87)]
    s+=line(ox,oy,ox+.62*sx,oy-.62*k*sy*.95,BE,3)
    s+=''.join(f'<path d="M{ox+a*sx-6:.1f} {oy-b*sy*.95-6:.1f}l12 12m0 -12l-12 12" stroke="{INK}" stroke-width="2.4"/>' for a,b in P)
    return s+up(104,100,'sin i')+t(ox+226,212,'sin r','end')+t(ox+126,112,'gradient = n')
D['sines']=svg('sines',220,'A graph of sin i against sin r is a straight line through the origin, and its gradient is the refractive index.',sines())
def setup():
    x,y=186,14
    s=f'<rect x="{x}" y="{y}" width="224" height="128" rx="8" fill="#E9F0FA" stroke="{INK}" stroke-width="2.4"/>'
    s+=f'<rect x="{x+14}" y="{y+14}" width="132" height="100" rx="4" fill="#fff" stroke="{INK}" stroke-width="1.8"/>'+sine(x+14,x+146,y+64,28,44)
    s+=''.join(f'<circle cx="{x+184}" cy="{y+c}" r="13" fill="#fff" stroke="{INK}" stroke-width="2"/>'+line(x+184,y+c,x+184,y+c-11,INK,2) for c in (32,72))+f'<circle cx="{x+184}" cy="{y+108}" r="6" fill="{INK}"/>'
    s+=mic(70,72,'')+_wire([(70,116),(70,156),(x+184,156),(x+184,y+114)])
    return s+t(70,40,'microphone','middle')+t(x+112,180,'oscilloscope','middle')
def _wire(p): return '<path d="M'+'L'.join(f'{a} {b}' for a,b in p)+f'" fill="none" stroke="{INK}" stroke-width="2.4"/>'
D['setup']=svg('setup',192,'A microphone connected to an oscilloscope, which shows the sound as a wave on its screen.',setup())
