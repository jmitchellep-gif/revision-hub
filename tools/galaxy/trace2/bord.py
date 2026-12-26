import numpy as np, json
from scipy import ndimage as nd
best=np.load('best.npy');lum=np.load('lum.npy')
H,W=best.shape;yy,xx=np.mgrid[0:H,0:W]
CX,CY,Q,PHI,K=672,366,0.78,np.radians(-4),1.42
dx,dy=xx-CX,yy-CY;c,s=np.cos(PHI),np.sin(PHI);u=c*dx+s*dy;v=(-s*dx+c*dy)/Q
r=np.hypot(u,v);th=np.arctan2(v,u);psi=np.mod(th-K*np.log(np.maximum(r,1)),2*np.pi)
np.save('r.npy',r);np.save('psi.npy',psi)
L=nd.uniform_filter(lum,5);sig=L>0.14
NB=360;rs=np.arange(50,460,6)
# arm mean psi overall (r 100-300)
mu={}
for a in range(1,9):
    m=(best==a)&sig&(r>100)&(r<300);mu[a]=np.mod(np.angle(np.mean(np.exp(1j*psi[m]))),2*np.pi)
order=sorted(mu,key=lambda a:mu[a]);print('order by psi',order,[round(np.degrees(mu[a])) for a in order])
B={}
for i,a in enumerate(order):
    b=order[(i+1)%8];span=np.mod(mu[b]-mu[a],2*np.pi)
    out=[]
    for r0 in rs:
        ring=(r>=r0)&(r<r0+6)&sig
        x=np.mod(psi[ring]-mu[a],2*np.pi);lb=best[ring]
        m=x<span;x=x[m];lb=lb[m]
        na=(lb==a);nb_=(lb==b)
        if na.sum()<8 or nb_.sum()<8: out.append(np.nan);continue
        cand=np.linspace(0,span,200)
        cost=[(nb_&(x<cc)).sum()+(na&(x>cc)).sum() for cc in cand]
        out.append(mu[a]+cand[int(np.argmin(cost))])
    B[f'{a}-{b}']=out
json.dump({'rs':rs.tolist(),'B':{k:[None if np.isnan(z) else float(z) for z in v] for k,v in B.items()},'mu':{str(a):float(mu[a]) for a in mu},'order':order},open('bord.json','w'))
for k,v in B.items():
    v=np.array(v);print(k,np.round(np.degrees(v[::6])))
