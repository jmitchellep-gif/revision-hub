import json,numpy as np
from PIL import Image
from scipy import ndimage as ndi
W,H=1344,756
A=json.load(open('/home/claude/scratch/arms.json'))
M=np.load('masks.npy');PD=np.load('pd.npy');D=np.load('D.npy')
img=np.asarray(Image.open('/home/claude/revision-hub/mockups/lightkeeper/img/plate-lit-4k.jpg').convert('RGB').resize((W,H),Image.LANCZOS)).astype(float)/255
L=ndi.gaussian_filter(img.mean(-1),3)
S=np.zeros_like(M)
for k in range(8):
    m=M[k]*(D[k]<95)*(L>0.09)
    m=ndi.gaussian_filter(m.astype(float),5)>.5
    cc,n=ndi.label(m);keep=set(np.unique(cc[(D[k]<3)&m]))-{0};m=np.isin(cc,list(keep))
    m=ndi.binary_fill_holes(m)
    S[k]=m
# exclusive: resolve overlaps by original label
own=np.argmax(S*(1/(1+D)),0);anyS=S.max(0)>0
for k in range(8): S[k]=S[k]*(own==k)
np.save('smasks.npy',S)
# inside distance (half-width) per arm
IN=np.stack([ndi.distance_transform_edt(S[k]) for k in range(8)])
np.save('inside.npy',IN)
# refined spine: for each old centreline sample, search along normal for max inside distance
spines=[]
for k,a in enumerate(A):
    P=np.array(a['pts']);sp=[]
    for i in range(0,len(P),3):
        x,y,e=P[i];j=min(len(P)-1,i+2);j0=max(0,i-2);tx,ty=P[j][0]-P[j0][0],P[j][1]-P[j0][1];n=np.hypot(tx,ty) or 1;nx,ny=-ty/n,tx/n
        best=None
        for o in np.arange(-70,71,1.0):
            xi,yi=int(round(x+nx*o)),int(round(y+ny*o))
            if 0<=xi<W and 0<=yi<H:
                v=IN[k,yi,xi]-abs(o)*.04
                if best is None or v>best[0]: best=(v,x+nx*o,y+ny*o,IN[k,yi,xi])
        if best and best[3]>2: sp.append([best[1],best[2],e/a['len'],best[3]])
    sp=np.array(sp)
    # smooth spine
    for c in (0,1,3): sp[:,c]=ndi.gaussian_filter1d(sp[:,c],6,mode='nearest')
    spines.append(sp)
np.save('spines.npy',np.array(spines,dtype=object),allow_pickle=True)
pal=np.array([[255,120,60],[255,200,60],[90,170,255],[80,220,120],[255,110,180],[170,110,255],[90,230,200],[180,180,255]])/255
pv=img*.5
for k in range(8):
    e=S[k].astype(bool)&~ndi.binary_erosion(S[k].astype(bool));pv[e]=pal[k]
    for x,y,p,w in spines[k][::2]:
        xi,yi=int(x),int(y)
        if 0<=xi<W and 0<=yi<H: pv[yi,xi]=[1,1,1]
Image.fromarray((pv*255).astype(np.uint8)).save('pv2.png')
