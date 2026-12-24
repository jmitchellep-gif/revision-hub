"""Diagrams for the Astrophysics notes."""
import math
from kit import *
svg=maker('n8')
D={}
WARM='#F9E3C2'; GREY='#D8E0EC'; SKY='#D5E8F6'; SUN='#F2B632'
def path(d,f='none',s=INK,w=2.2,x=''): return f'<path d="{d}" fill="{f}" stroke="{s}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round" {x}/>'
def rect(x,y,w,h,f='#fff',r=3,s=INK,sw=2.2): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{f}" stroke="{s}" stroke-width="{sw}"/>'
def bold(x,y,s,a='middle',c=INK): return t(x,y,s,a,c,700)
def disc(x,y,r,f,s=INK,w=2): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{f}" stroke="{s}" stroke-width="{w}"/>'
def ell(x,y,a,b,f='none',s=INK,w=2,x_=''): return f'<ellipse cx="{x}" cy="{y}" rx="{a}" ry="{b}" fill="{f}" stroke="{s}" stroke-width="{w}" {x_}/>'

def comet():
    a,b=170,92; cx,cy=234,106; sx=cx-math.sqrt(a*a-b*b)
    s=ell(cx,cy,a,b,s=BE,w=2.4)+disc(round(sx,1),cy,13,SUN)
    k=math.radians(-55); x=cx+a*math.cos(k); y=cy+b*math.sin(k)
    d=math.hypot(x-sx,y-cy); ux=(x-sx)/d; uy=(y-cy)/d
    s+=path(f'M{x-uy*6:.1f} {y+ux*6:.1f}L{x+ux*46-uy*13:.1f} {y+uy*46+ux*13:.1f}L{x+ux*46+uy*13:.1f} {y+uy*46-ux*13:.1f}L{x+uy*6:.1f} {y-ux*6:.1f}Z',SKY,BE,1.4)+disc(round(x,1),round(y,1),7,GREY)
    s+=t(sx+26,cy+7,'Sun')+t(x-14,y+30,'comet','end')
    s+=line(65,cy+8,46,cy+92,INK,1.5)+line(cx+a-1,cy+8,cx+a-14,cy+92,INK,1.5)
    return s+bold(8,cy+110,'fastest','start',AL)+bold(412,cy+110,'slowest','end',AL)
D['comet']=svg('comet',224,'The orbit of a comet is a long ellipse. The Sun is near one end of the ellipse, not at the centre. The comet moves fastest when it is closest to the Sun.',comet())
def pull():
    cx,cy=112,98; R=78; a=math.radians(-38); x=cx+R*math.cos(a); y=cy+R*math.sin(a)
    s=ell(cx,cy,R,R,s=LINE)+disc(cx,cy,20,SUN)+t(cx,cy+44,'star','middle')
    s+=carrow(round(x,1),round(y,1),round(x-46*math.cos(a),1),round(y-46*math.sin(a),1),AL,4)
    s+=disc(round(x,1),round(y,1),10,BE)+t(x+18,y+2,'planet')
    return s+line(x-20,y+22,214,112,INK,1.5)+bold(218,118,'gravitational force','start',AL)+t(218,146,'towards the star')
D['pull']=svg('pull',184,'A planet in a circular orbit around a star. The gravitational force on the planet points towards the star.',pull())
def colours():
    s='';C=('#D9482B','#F08A24','#F7CF46','#FFFFFF','#7FB6F0')
    for i,(c,n) in enumerate(zip(C,('red','orange','yellow','white','blue'))): x=44+i*83; s+=disc(x,30,22,c,INK,1.8)+t(x,78,n,'middle')
    return s+arrow(112,104,308,104)+t(100,111,'coolest','end')+t(320,111,'hottest')
D['colours']=svg('colours',122,'Star colours in order of surface temperature, from the coolest to the hottest: red, orange, yellow, white, blue.',colours())
def life():
    def B(x,y,w,a,f=GREY,b=None): return rect(x,y,w,34 if not b else 60,f,6)+t(x+w/2,y+24,a,'middle')+(t(x+w/2,y+50,b,'middle') if b else '')
    s=B(4,4,88,'nebula')+arrow(94,21,122,21)+B(126,4,102,'protostar')+arrow(230,21,258,21)+B(262,4,154,'main sequence',WARM)
    s+=line(339,40,339,54,INK,2.2)+line(98,54,339,54,INK,2.2)+arrow(98,54,98,72)+arrow(308,54,308,72)
    s+=bold(98,92,'mass similar')+bold(98,118,'to the Sun')+bold(308,92,'mass much larger')+bold(308,118,'than the Sun')
    s+=arrow(98,126,98,142)+B(28,144,140,'red giant')+arrow(98,180,98,206)+B(28,208,140,'white dwarf')
    return s+arrow(308,126,308,142)+B(228,144,160,'red supergiant')+arrow(308,180,308,206)+B(228,208,160,'supernova')+arrow(308,244,308,270)+B(228,272,160,'neutron star',GREY,'or black hole')
D['life']=svg('life',336,'All stars go from nebula to protostar to main sequence. A star of mass similar to the Sun then becomes a red giant and a white dwarf. A star of much larger mass becomes a red supergiant, then a supernova, then a neutron star or a black hole.',life())
def hr():
    X=lambda T: 78+326*math.log(40000/T)/math.log(16); Y=lambda m: 22+(m+10)*8
    s=path('M78 12V226H414',w=2)
    for T,l in((40000,'40 000'),(10000,'10 000'),(5000,'5000')): s+=line(round(X(T)),226,round(X(T)),233,INK,2)+t(round(X(T)),254,l,'middle')
    for m,l in((-10,'−10'),(0,'0'),(10,'+10')): s+=line(71,Y(m),78,Y(m),INK,2)+t(67,Y(m)+7,l,'end')
    s+=path(f'M94 48C150 84 220 100 {X(5800):.0f} {Y(5):.0f}S370 184 392 204',s='#A9CBE8',w=24)
    s+=ell(272,40,76,17,'#F7D9C4',AL,1.6)+ell(347,92,54,17,'#F7D9C4',AL,1.6)+ell(184,198,68,17,GREY,SOFT,1.6)
    s+=disc(round(X(5800)),Y(5),6,SUN)+line(X(5800)-3,Y(5)+6,X(5800)-13,Y(5)+26,INK,1.5)+t(X(5800)-16,Y(5)+43,'Sun','middle')
    s+=t(272,47,'supergiants','middle')+t(347,99,'red giants','middle')+t(184,205,'white dwarfs','middle')+t(92,130,'main')+t(92,156,'sequence')+line(138,120,166,92,INK,1.5)
    return s+t(238,282,'Surface temperature (K)','middle')+f'<text transform="translate(19 119) rotate(-90)" text-anchor="middle">Absolute magnitude</text>'
D['hr']=svg('hr',292,'The Hertzsprung-Russell diagram. Surface temperature decreases from left to right, and absolute magnitude goes from plus at the bottom to minus at the top. The main sequence runs from top left to bottom right. Red giants and supergiants are at the top right, and white dwarfs are at the bottom left.',hr())
def doppler():
    s=''
    # waves sent out at equal times by a source moving to the right
    for i in range(1,5): s+=ell(242-i*9,88,i*19,i*19,s=BE,w=2)
    s+=disc(242,88,8,SUN)
    return s+t(4,62,'longer')+t(4,88,'wavelength')+t(312,62,'shorter')+t(312,88,'wavelength')+bold(230,184,'source moves this way','middle',AL)+carrow(344,178,396,178,AL,3.6)
D['doppler']=svg('doppler',194,'A wave source moving to the right. The waves behind it are stretched, with a longer wavelength. The waves in front are closer together, with a shorter wavelength.',doppler())
def shift():
    s='<defs><linearGradient id="@sp"><stop offset="0" stop-color="#6A4FB3"/><stop offset=".22" stop-color="#3B74D1"/><stop offset=".45" stop-color="#3FA66B"/><stop offset=".65" stop-color="#F2D13E"/><stop offset=".82" stop-color="#EE8A2E"/><stop offset="1" stop-color="#C73A2B"/></linearGradient></defs>'
    L=(176,228,312); moved=lambda x: round(.05*(x+487))  # 5% of the wavelength, with the bar from 400 to 700 nm
    for y,d,l in((30,0,'light source on Earth'),(106,34,'distant galaxy')):
        s+=f'<rect x="20" y="{y}" width="380" height="34" fill="url(#@sp)" stroke="{INK}" stroke-width="1.6"/>'+t(20,y-9,l)+''.join(line(x+(moved(x) if d else 0),y,x+(moved(x) if d else 0),y+34,'#0D1424',4.5) for x in L)
    s+=''.join(arrow(x,68,x+moved(x)-2,102,INK,1.8) for x in L)
    return s+t(20,166,'short wavelength')+t(400,166,'long wavelength','end')
D['shift']=svg('shift',178,'Two spectra. The dark lines in the light from a distant galaxy are all moved towards the red end, where the wavelength is longer.',shift())
def away():
    G=lambda x,y,r: f'<g transform="rotate(-20 {x} {y})">'+ell(x,y,r,r*.42,'#C9C2E6','#5B4B9A',1.8)+ell(x,y,r*.35,r*.22,'#fff','#5B4B9A',1)+'</g>'
    s=disc(30,60,13,BE)+t(30,100,'Earth','middle')+G(128,60,22)+G(270,60,22)
    s+=carrow(156,60,190,60,AL,4)+carrow(298,60,376,60,AL,4)
    return s+t(128,28,'nearer galaxy','middle')+t(280,28,'further galaxy','middle')+t(150,100,'slower','middle')+t(320,100,'faster','middle')
D['away']=svg('away',112,'Two galaxies moving away from Earth. The further galaxy has the longer arrow, because it is moving faster.',away())
