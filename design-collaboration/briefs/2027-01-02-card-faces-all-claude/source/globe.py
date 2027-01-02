import json,math,re
T=json.load(open('/tmp/w/atlas/package/land-110m.json'));sx,sy=T['transform']['scale'];tx,ty=T['transform']['translate']
A=[]
for a in T['arcs']:
  x=y=0;o=[]
  for dx,dy in a:x+=dx;y+=dy;o.append((x*sx+tx,y*sy+ty))
  A.append(o)
g=T['objects']['land'];polys=[]
def walk(q):
  if q['type']=='GeometryCollection':[walk(z) for z in q['geometries']]
  elif q['type']=='MultiPolygon':polys.extend(q['arcs'])
  elif q['type']=='Polygon':polys.append(q['arcs'])
walk(g)
lo,la=math.radians(58),math.radians(32);CX,CY,R=470,521.8,84
def pj(l,b):
  l,b=math.radians(l)-lo,math.radians(b);c=math.sin(la)*math.sin(b)+math.cos(la)*math.cos(b)*math.cos(l)
  return CX+R*math.cos(b)*math.sin(l),CY-R*(math.cos(la)*math.sin(b)-math.sin(la)*math.cos(b)*math.cos(l)),c
out='';n=0
for p in polys:
  for ring in p:
    r=[]
    for i in ring:r+=(A[i] if i>=0 else A[~i][::-1])[(1 if r else 0):]
    q=[pj(*z) for z in r];vis=[z for z in q if z[2]>0]
    if len(vis)<4 or max(z[0] for z in vis)-min(z[0] for z in vis)+max(z[1] for z in vis)-min(z[1] for z in vis)<9:continue
    d='';pen=0;last=(-99,-99)
    for X,Y,c in q:
      if c<=.02:pen=0;continue
      if pen and math.hypot(X-last[0],Y-last[1])<1.6:continue
      d+=('L' if pen else 'M')+f'{X:.1f} {Y:.1f}';pen=1;last=(X,Y)
    out+=d
open('/tmp/w/globe.txt','w').write(out);print(len(out))
