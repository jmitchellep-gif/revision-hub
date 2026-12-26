"""Shared by every practical page: a drawing frame narrow enough for a third of a small laptop, simple shapes, graphs, and the topic notes' own drawings cut to size."""
import importlib,math,re
from kit import *
SKY='#D5E8F6'; WARM='#F9E3C2'; STONE='#9AA6B8'; GREY='#D8E0EC'
def frame(prefix):
    _svg=maker(prefix)
    def svg(name,h,title,body,x=0,w=340,y=0):
        """340 units wide instead of 420, so 17-unit labels stay above 15 px in a column on a small laptop"""
        return _svg(name,h,title,body).replace(f'viewBox="0 0 420 {h}"',f'viewBox="{x} {y} {w} {h-y}"')
    return svg
def notes(topic,name,x=0,y=0,w=420,h=None,title=None):
    """a drawing from the topic notes, with the empty space round it cut off"""
    s=importlib.import_module(topic+'_draw').D[name]; H=int(re.search(r'viewBox="0 0 420 (\d+)"',s)[1])
    s=s.replace(f'viewBox="0 0 420 {H}"',f'viewBox="{x} {y} {w} {(h or H)-y}"')
    s=re.sub(r'<text[^>]*></text>','',s)
    # labels in small letters like the new drawings (the notes use capitals in some topics)
    s=re.sub(r'(<text[^>]*>)([A-Z])(?=[a-z])(?!eiger)',lambda k:k[1]+k[2].lower(),s)
    return re.sub('aria-label="[^"]*"',f'aria-label="{title}"',s) if title else s
def path(d,f='none',s=INK,w=2.2,x=''): return f'<path d="{d}" fill="{f}" stroke="{s}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round" {x}/>'
def box(x,y,w,h,f='#fff',r=4,s=INK): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{f}" stroke="{s}" stroke-width="2.2"/>'
def both(x1,y1,x2,y2): return line(x1,y1,x2,y2,INK,2,'marker-start="url(#@a)" marker-end="url(#@a)"')
def dash(x1,y1,x2,y2,c=SOFT): return line(x1,y1,x2,y2,c,1.7,'stroke-dasharray="6 5"')
def up(x,y,s,z=20): return f'<text transform="translate({x} {y}) rotate(-90)" text-anchor="middle" fill="{INK}" font-size="{z}">{s}</text>'
def curve(P,c=BE,w=3.2,x=''): return path('M'+'L'.join(f'{a:.1f} {b:.1f}' for a,b in P),s=c,w=w,x=x)
def cross(x,y): return f'<path d="M{x-6:.1f} {y-6:.1f}l12 12m0 -12l-12 12" stroke="{INK}" stroke-width="2.4"/>'
def person(x,y,f='#A9CBE8'):
    """standing, feet at y, 62 tall"""
    return f'<circle cx="{x}" cy="{y-53}" r="9" fill="{f}" stroke="{INK}" stroke-width="2"/>'+path(f'M{x-10} {y-24}V{y-34}q0 -7 10 -7t10 7V{y-24}H{x+6}V{y}H{x+1}V{y-18}H{x-1}V{y}H{x-6}V{y-24}Z',f,w=2)
def axes(ox,oy,w,h,xl,yl,z=20):
    """axes with their labels centred along them"""
    return arrow(ox,oy,ox,oy-h)+arrow(ox,oy,ox+w,oy)+(t(ox+w/2,oy+z+10,xl,'middle',z=z) if xl else '')+up(ox-14,oy-h/2,yl,z)
def ray(x1,y1,x2,y2,c=AL,at=.55):
    n=math.hypot(x2-x1,y2-y1); dx=(x2-x1)/n; dy=(y2-y1)/n; mx=x1+(x2-x1)*at; my=y1+(y2-y1)*at
    return line(round(x1,1),round(y1,1),round(x2,1),round(y2,1),c,2.8)+f'<path d="M{mx+dx*8:.1f} {my+dy*8:.1f}L{mx-dx*6-dy*7:.1f} {my-dy*6+dx*7:.1f}L{mx-dx*6+dy*7:.1f} {my-dy*6-dx*7:.1f}Z" fill="{c}"/>'
def refract(d,n,r):
    """Snell's law: the direction d after a surface with unit normal n (pointing back to where the ray came from), r = index before / index after"""
    c=-(d[0]*n[0]+d[1]*n[1]); k=math.sqrt(1-r*r*(1-c*c)); return (r*d[0]+(r*c-k)*n[0],r*d[1]+(r*c-k)*n[1])
def thermo(x,y1,y2,level):
    return path(f'M{x-4} {y2-4}V{y1}a4 4 0 0 1 8 0V{y2-4}a6 6 0 1 1 -8 0Z','#fff',w=2)+line(x,level,x,y2,AL,3)+f'<circle cx="{x}" cy="{y2}" r="3.6" fill="{AL}"/>'
