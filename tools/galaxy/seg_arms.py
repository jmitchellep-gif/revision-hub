import json,numpy as np
from PIL import Image
from scipy import ndimage as ndi
from skimage import color
W,H=1344,756
A=json.load(open('/home/claude/scratch/arms.json'))
img=np.asarray(Image.open('/home/claude/revision-hub/mockups/lightkeeper/img/plate-lit-4k.jpg').convert('RGB').resize((W,H),Image.LANCZOS)).astype(float)/255
sm=ndi.gaussian_filter(img,(3,3,0))
lab=color.rgb2lab(sm)
L=lab[...,0]
# distance + nearest-d per arm
D=np.zeros((8,H,W));PD=np.zeros((8,H,W))
for k,a in enumerate(A):
    line=np.ones((H,W),bool);dimg=np.zeros((H,W))
    for x,y,e in a['pts']:
        xi,yi=int(round(x)),int(round(y))
        if 0<=xi<W and 0<=yi<H: line[yi,xi]=False;dimg[yi,xi]=e/a['len']
    dist,(iy,ix)=ndi.distance_transform_edt(line,return_indices=True)
    D[k]=dist;PD[k]=dimg[iy,ix]
# arm colours: median a,b near centreline, d in .25-.9
cols=[]
for k,a in enumerate(A):
    m=(D[k]<8)&(PD[k]>.25)&(PD[k]<.9)
    cols.append(np.median(lab[m][:,1:],axis=0))
cols=np.array(cols);print(np.round(cols,1))
ab=lab[...,1:]
C=np.stack([np.linalg.norm(ab-cols[k],axis=-1) for k in range(8)])
core=np.hypot(*np.meshgrid(np.arange(W)-672,np.arange(H)-368))[::-1] if False else np.hypot(np.arange(W)[None,:]-672,np.arange(H)[:,None]-368)
score=D/35+C/18
score[D>120]=1e9
wcore=np.clip((90-core)/40,0,1)  # near core rely on distance only
score=score*(1-wcore)+ (D/35)*wcore
lbl=np.argmin(score,0)
best=np.min(score,0)
gal=(L>14)&(best<1e8)
out=np.zeros((8,H,W),np.float32)
for k in range(8):
    m=(lbl==k)&gal
    m=ndi.binary_opening(m,iterations=2);m=ndi.binary_closing(m,iterations=4);m=ndi.binary_fill_holes(m)
    # keep components touching the centreline
    cc,n=ndi.label(m);keep=set(np.unique(cc[(D[k]<3)&m]))-{0}
    m=np.isin(cc,list(keep))
    out[k]=m
np.save('/home/claude/scratch/seg/masks.npy',out);np.save('/home/claude/scratch/seg/pd.npy',PD);np.save('/home/claude/scratch/seg/D.npy',D)
# preview
pal=np.array([[255,120,60],[255,200,60],[90,170,255],[80,220,120],[255,110,180],[170,110,255],[90,230,200],[180,180,255]])/255
pv=img*.45
for k in range(8):
    e=out[k].astype(bool)&~ndi.binary_erosion(out[k].astype(bool))
    pv[e]=pal[k]
for k,a in enumerate(A):
    for x,y,e in a['pts'][::6]:
        xi,yi=int(x),int(y)
        if 0<=xi<W and 0<=yi<H: pv[yi,xi]=[1,1,1]
Image.fromarray((pv*255).astype(np.uint8)).save('/home/claude/scratch/seg/pv.png')
