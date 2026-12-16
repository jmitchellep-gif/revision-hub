import numpy as np
from scipy.optimize import least_squares
SP=np.load('spines.npy',allow_pickle=True)
C0=np.array([672.,366.])
def polar(x,y,p):
    cx,cy,q,phi=p
    dx,dy=x-cx,y-cy
    c,s=np.cos(phi),np.sin(phi)
    u=c*dx+s*dy; v=(-s*dx+c*dy)/q
    return np.hypot(u,v),np.arctan2(v,u)
data=[]
for k in range(8):
    sp=SP[k][:,:2].astype(float)
    data.append(sp)
def resid(P):
    cx,cy,q,phi,b=P[:5];ph=P[5:]
    out=[]
    for k in range(8):
        r,t=polar(data[k][:,0],data[k][:,1],(cx,cy,q,phi))
        w=np.clip((r-40)/40,0,1)
        e=np.angle(np.exp(1j*(t-ph[k]-np.log(np.maximum(r,1))/b)))
        out.append(e*w*np.sqrt(r/100))
    return np.concatenate(out)
best=None
for b0 in [0.25,0.35,0.5,-0.25,-0.35,-0.5]:
  for q0 in [0.6,0.75,0.9]:
    P0=[672,366,q0,0,b0]
    # init phases
    ph=[]
    for k in range(8):
        r,t=polar(data[k][:,0],data[k][:,1],P0[:4]);m=r>60
        ph.append(np.angle(np.mean(np.exp(1j*(t[m]-np.log(r[m])/b0)))))
    try:
        R=least_squares(resid,P0+ph,bounds=([640,340,.4,-1.6,-2]+[-10]*8,[700,395,1,1.6,2]+[10]*8))
    except Exception as e: print(e);continue
    c=np.sqrt(np.mean(R.fun**2))
    if best is None or c<best[0]: best=(c,R.x)
c,P=best
print('rms',c);print('cx cy q phi b',P[:5]);ph=np.angle(np.exp(1j*P[5:]));print('phases deg',np.degrees(ph).round(1))
print('gaps',np.degrees(np.diff(np.sort(ph))).round(1))
np.save('spiral.npy',P)
