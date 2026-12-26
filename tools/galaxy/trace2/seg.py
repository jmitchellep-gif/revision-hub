import numpy as np
from PIL import Image
from scipy import ndimage as nd
R='/home/user/revision-hub/mockups/lightkeeper/img/'
P=np.array(Image.open(R+'plate-lit.webp').convert('RGB').resize((1344,756),Image.LANCZOS)).astype(float)/255
A=np.array(Image.open(R+'arm-map.png').convert('RGB'))
lab0=np.round(A[...,0]/28).astype(int);al0=A[...,2]/255
H,W=lab0.shape;cx,cy=672,366
yy,xx=np.mgrid[0:H,0:W]
# reference colour per arm: median colour of confident old-mask pixels, radius 120-300
r=np.hypot(xx-cx,(yy-cy)/0.62)
ref={}
for t in range(1,9):
    m=(lab0==t)&(al0>.6)&(r>110)&(r<330)
    ref[t]=np.median(P[m],0)
    print(t,(ref[t]*255).round())
# angular order of arms at r~200
ang={t:np.angle(np.mean(np.exp(1j*np.arctan2((yy-cy)/0.62,xx-cx)[(lab0==t)&(r>180)&(r<220)]))) for t in range(1,9)}
order=sorted(ang,key=lambda t:ang[t]);print('order',order)
nb={t:(order[(order.index(t)-1)%8],order[(order.index(t)+1)%8]) for t in order}
# nearest old label everywhere
idx=nd.distance_transform_edt(lab0==0,return_distances=False,return_indices=True)
near=lab0[idx[0],idx[1]]
# chroma-normalised colour (remove brightness)
def norm(c): s=c.sum(-1,keepdims=True)+1e-3; return c/s
Pn=norm(P);best=np.zeros((H,W),int);bd=np.full((H,W),9.)
for t in range(1,9):
    cand=(near==t)|(near==nb[t][0])|(near==nb[t][1])
    d=np.linalg.norm(Pn-norm(ref[t][None,None]),axis=-1)
    m=cand&(d<bd);best[m]=t;bd[m]=d[m]
lum=P.mean(-1)
np.save('best.npy',best);np.save('lum.npy',lum);np.save('near.npy',near)
import json;json.dump({'order':order},open('order.json','w'))
