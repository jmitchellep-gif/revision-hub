import numpy as np, json
from scipy import ndimage as nd
best=np.load('best.npy');lum=np.load('lum.npy')
H,W=best.shape;yy,xx=np.mgrid[0:H,0:W]
L=nd.uniform_filter(lum,5)
sig=L>0.16
def polar(cx,cy,q,phi):
    dx,dy=xx-cx,yy-cy;c,s=np.cos(phi),np.sin(phi);u=c*dx+s*dy;v=(-s*dx+c*dy)/q
    return np.hypot(u,v),np.arctan2(v,u)
res=[]
for q in [0.75,0.8,0.85,0.9,0.95,1.0]:
  for phi in np.radians([-10,-5,0,5]):
    r,t=polar(672,366,q,phi)
    lr=[];th=[];
    tot=0;n=0;bs=[]
    for a in range(1,9):
        R=[];T=[]
        for r0 in range(90,330,10):
            m=(best==a)&sig&(r>=r0)&(r<r0+10)
            if m.sum()<30:continue
            z=np.mean(np.exp(1j*t[m]));R.append(np.log(r0+5));T.append(np.angle(z))
        T=np.unwrap(T);R=np.array(R)
        if len(R)<6:continue
        p=np.polyfit(R,T,1);e=T-np.polyval(p,R);tot+=np.sum(e**2);n+=len(e);bs.append(p[0])
    res.append((np.sqrt(tot/n),np.std(bs),q,np.degrees(phi),np.round(bs,2)))
res.sort(key=lambda x:x[0])
for x in res[:6]:print(x)
