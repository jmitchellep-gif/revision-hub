# Two of the Iconic line drawings: ChatGPT's Blue Marble storm enlarged to fill the circle with finer lines, and Pluto's broken ice blocks. args: assets folder, out file
import cv2,numpy as np,sys
A=sys.argv[1]
im=cv2.imread(A+'/cg-blue-marble.png',-1);a=im[...,3].astype(np.float32);N=1400;k=1.24
M=np.float32([[k,0,700-k*700],[0,k,700-k*735]]);b=cv2.warpAffine(a,M,(N,N),flags=cv2.INTER_CUBIC)
b=cv2.GaussianBlur(b,(0,0),1.6);b=np.clip((b-175)/45*255,0,255)
cv2.imwrite(A+'/cm-blue-marble.png',np.dstack([np.full((N,N),c,np.uint8) for c in(255,214,168)]+[b.astype(np.uint8)]))
e=[(404,-20),(404,0),(408,44),(372,72),(352,100),(330,140),(324,176),(314,206),(312,262),(280,300),(262,344),(256,386),(284,424),(330,452),(342,478),(342,500)]
ex=lambda y:np.interp(y,[q[1] for q in e],[q[0] for q in e])
r=np.random.default_rng(5);P=[]
for _ in range(12000):
  x,y=r.uniform(-30,440),r.uniform(-30,508);s=23+5*np.sin(x/37+y/51)
  if all((p[0]-x)**2+((p[1]-y)*1.25)**2>s*s for p in P):P.append((x,y))
S=cv2.Subdiv2D((-100,-100,800,800));[S.insert((float(x),float(y))) for x,y in P];F,C=S.getVoronoiFacetList([]);o=''
f=lambda z:f'{z[0]:.1f} {z[1]:.1f}'
for v,c in zip(F,C):
  v=np.array(v,float);c=v.mean(0);left=70+22*np.sin(c[1]/40)
  if not(-20<c[1]<498) or c[0]>ex(c[1])-11 or c[0]<left or v[:,0].max()>ex(c[1])+3 or r.random()<.1:continue
  q=c+(v-c)*(.8+.06*r.random());ang=(q-c)@np.array([-.7,-.7]);n=len(q)
  for j in range(n):
    m=(ang[j]+ang[(j+1)%n])/2;o+=f'<path d="M{f(q[j])}L{f(q[(j+1)%n])}" stroke-width="{1.7 if m>0 else .9}" opacity="{1 if m>0 else .5}"/>'
  j=int(np.argmax(ang));l=(j+n//2)%n;h=c+(r.random(2)-.5)*5;o+=f'<path d="M{f(q[j])}L{f(h)}L{f(q[l])}" stroke-width=".9" opacity=".5"/>'
open(sys.argv[2],'w').write(o)
