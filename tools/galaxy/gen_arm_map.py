import json,numpy as np
from PIL import Image
from scipy import ndimage as ndi
W,H=1344,756
A=json.load(open('/home/claude/scratch/arms.json'))
S=np.load('smasks.npy');IN=np.load('inside.npy');SP=np.load('spines.npy',allow_pickle=True)
def fnv(s):
    h=2166136261
    for c in s: h^=ord(c);h=(h*16777619)&0xffffffff
    return h/4294967296
# control points along each spine every ~22 px; arc length
arms=[];armlen=[]
for k in range(8):
    sp=SP[k][:,:2].astype(float);seg=np.r_[0,np.cumsum(np.hypot(*np.diff(sp,axis=0).T))]
    n=max(4,int(seg[-1]//22));t=np.linspace(0,seg[-1],n+1)
    cp=np.c_[np.interp(t,seg,sp[:,0]),np.interp(t,seg,sp[:,1])]
    arms.append(np.round(cp).astype(int).tolist());armlen.append(seg[-1])
# progress map: nearest spine point fraction, per own arm
lab=np.zeros((H,W),np.uint8);prog=np.zeros((H,W));alpha=np.zeros((H,W))
soft=np.stack([ndi.gaussian_filter(S[k].astype(float),9) for k in range(8)])
own=np.argmax(soft,0);tot=soft.max(0)
for k in range(8):
    sp=SP[k];seg=np.r_[0,np.cumsum(np.hypot(*np.diff(sp[:,:2].astype(float),axis=0).T))];seg/=seg[-1]
    line=np.ones((H,W),bool);pimg=np.zeros((H,W))
    for (x,y,p,w),q in zip(sp,seg):
        xi,yi=int(round(x)),int(round(y))
        if 0<=xi<W and 0<=yi<H: line[yi,xi]=False;pimg[yi,xi]=q
    _,(iy,ix)=ndi.distance_transform_edt(line,return_indices=True)
    m=own==k;prog[m]=pimg[iy,ix][m]
lab=(own+1)*(tot>0.02)
alpha=tot
img=np.zeros((H,W,3),np.uint8)
img[...,0]=(lab*28).astype(np.uint8);img[...,1]=np.clip(prog*255,0,255).astype(np.uint8);img[...,2]=np.clip(alpha*255,0,255).astype(np.uint8)
Image.fromarray(img).save('/home/claude/revision-hub/mockups/lightkeeper/img/arm-map.png',optimize=True)
# stars
stars={}
for k,a in enumerate(A):
    sp=SP[k];seg=np.r_[0,np.cumsum(np.hypot(*np.diff(sp[:,:2].astype(float),axis=0).T))];L=seg[-1]
    for j,s in enumerate(a['stars']):
        p0=s['d']/a['len'];
        # map old fraction onto spine fraction (spine p column is old fraction)
        i=int(np.argmin(abs(sp[:,2]-p0)));x,y,_,w=sp[i];q=seg[i]/L
        i0,i1=max(0,i-3),min(len(sp)-1,i+3);tx,ty=sp[i1][0]-sp[i0][0],sp[i1][1]-sp[i0][1];nn=np.hypot(tx,ty) or 1;nx,ny=-ty/nn,tx/nn
        h=fnv(s['id']);h2=fnv(s['id']+'~');side=(1 if j%2 else -1)*(-1 if h2>.85 else 1)
        o=side*(.12+.33*h)*w
        for _ in range(10):
            px,py=x+nx*o,y+ny*o;xi,yi=int(round(px)),int(round(py))
            if 0<=xi<W and 0<=yi<H and IN[k,yi,xi]>=max(6,w*.35): break
            o*=.7
        stars[s['id']]=[round(px,1),round(py,1),round(q,4)]
json.dump({'arms':arms,'stars':stars},open('layout.json','w'))
print(len(stars),[len(a) for a in arms])
