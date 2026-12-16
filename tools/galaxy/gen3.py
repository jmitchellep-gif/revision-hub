# Arm map: one fitted log spiral + borders moved to where the painted colour changes (border.py)
import json,numpy as np
from PIL import Image
from scipy import ndimage as nd
from skimage.color import rgb2lab
W,H=1344,756;TAU=2*np.pi
P=np.load('spiral.npy');cx,cy,q,phi,b=P[:5];ph=np.angle(np.exp(1j*P[5:]));c,s=np.cos(phi),np.sin(phi)
D=np.load('borders.npy',allow_pickle=True).item();rs,NB,o=D['rs'],D['NB'],D['o']
S=np.load('smasks.npy');A=json.load(open('/home/claude/scratch/arms.json'))
img=np.array(Image.open('/home/claude/revision-hub/mockups/lightkeeper/img/plate-lit-4k.jpg').convert('RGB').resize((W,H),Image.LANCZOS))/255.
Lst=rgb2lab(nd.gaussian_filter(img,(4,4,0)))[...,0]
def toimg(r,t):
    u=r*np.cos(t);v=r*np.sin(t)*q;return cx+c*u-s*v, cy+s*u+c*v
Y,X=np.mgrid[0:H,0:W].astype(float);dx,dy=X-cx,Y-cy
U=c*dx+s*dy;V=(-s*dx+c*dy)/q;R=np.maximum(np.hypot(U,V),1);PSI=np.arctan2(V,U)-np.log(R)/b
pos={k:i for i,k in enumerate(o)}
def bnd(i,r):  # border phase (absolute, spiral-relative) after arm o[i] at radius r
    return ph[o[i%8]]+np.interp(r,rs,NB[i%8])
def sector(k,r):
    i=pos[k];lo=bnd(i-1,r);hi=bnd(i,r);w=(hi-lo)%TAU;return lo,w
CF={}
Lb=rgb2lab(nd.gaussian_filter(img,(7,7,0)))[...,0]
for k in range(8):
    rr=np.linspace(25,600,300);lo,w=sector(k,rr);mid=[];wt=[]
    for r_,l_,w_ in zip(rr,lo,w):
        f=np.linspace(.12,.88,60);x,y=toimg(np.full_like(f,r_),l_+f*w_+np.log(r_)/b)
        v=nd.map_coordinates(Lb,[y,x],order=1,mode='nearest');v=v-v.min()
        wv=v**3+1e-9;fc=(f*wv).sum()/wv.sum()   # brightness-weighted centre across the arm
        mid.append(np.angle(np.exp(1j*(l_+fc*w_-ph[k]))));wt.append(np.sqrt(r_)*(v.max()+1))
    mid=nd.gaussian_filter1d(np.array(mid),6)
    CF[k]=np.polyfit(np.log(rr),mid,3,w=np.array(wt))
def centre(k,r): return ph[k]+np.polyval(CF[k],np.log(np.maximum(r,50)))
R0=30.;rmax=np.zeros(8);lab=np.zeros((H,W),int);al=np.zeros((H,W));prog=np.zeros((H,W))
ss=lambda a,b_,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b_-a),0,1))
arms=[];tabs=[];cent=[]
for k in range(8):
    m=S[k]>0;rmax[k]=np.percentile(R[m],98.5)
for PASS in (0,1):
 if PASS:
  for k in range(8):rmax[k]=np.percentile(R[(lab==k+1)&(al>.35)],99)
  arms=[];tabs=[];lab=np.zeros((H,W),int);al=np.zeros((H,W));prog=np.zeros((H,W))
 for k in range(8):
     lo,w=sector(k,R);rel=(PSI-lo)%TAU;inside=rel<w
     ed=np.minimum(rel,w-rel)*R*.85
     a=ss(0,9,ed)*ss(10,34,Lst)*(1-ss((.82 if not PASS else .9)*rmax[k],(1.04 if not PASS else 1.06)*rmax[k],R))*inside
     # spine through the middle of the sector
     r=np.linspace(R0,rmax[k],600);x,y=toimg(r,centre(k,r)+np.log(r)/b)
     sl=np.r_[0,np.cumsum(np.hypot(np.diff(x),np.diff(y)))];L=sl[-1];n=max(4,int(L//22));tt=np.linspace(0,L,n+1)
     arms.append(np.round(np.c_[np.interp(tt,sl,x),np.interp(tt,sl,y)]).astype(int).tolist());tabs.append((r,sl/L))
     lab[inside&(a>.02)]=k+1;al=np.where(inside,a,al);prog=np.where(inside,np.interp(R,r,sl/L),prog)
lab[al<=.02]=0
out=np.zeros((H,W,3),np.uint8);out[...,0]=lab*28;out[...,1]=np.clip(prog*255,0,255);out[...,2]=np.clip(al*255,0,255)
Image.fromarray(out).save('/home/claude/revision-hub/mockups/lightkeeper/img/arm-map.png',optimize=True)
def fnv(st):
    h=2166136261
    for ch in st: h^=ord(ch);h=(h*16777619)&0xffffffff
    return h/4294967296
old=json.load(open('layout.json'));stars={}
QS={};PX={}
for k,a in enumerate(A):
    r,f=tabs[k];n=len(a['stars']);x,y=toimg(r,centre(k,r)+np.log(r)/b)
    qa,qb=.16,.9;xa,ya=np.interp(qa,f,x),np.interp(qa,f,y);xb,yb=np.interp(qb,f,x),np.interp(qb,f,y)
    ux,uy=(xb-xa),(yb-ya);L=np.hypot(ux,uy);ux/=L;uy/=L
    m=(f>=qa)&(f<=qb);pr=np.maximum.accumulate((x[m]-xa)*ux+(y[m]-ya)*uy)
    PX[k]=(-uy,ux);tg=np.linspace(pr[0],pr[-1],n);QS[k]=list(np.interp(tg,pr+np.arange(len(pr))*1e-6,f[m]))
for k,a in enumerate(A):
    r,f=tabs[k]
    for j,st in enumerate(a['stars']):
        h=fnv(st['id']);h2=fnv(st['id']+'~');side=(1 if j%2 else -1)*(-1 if h2>.85 else 1)
        qn=QS[k][j];off=side*(.05+.17*h)
        for _ in range(40):
            rr=float(np.interp(qn,f,r));lo,w=sector(k,rr);x,y=toimg(rr,centre(k,rr)+np.log(rr)/b);x=x+PX[k][0]*off*w*rr*.85*.6;y=y+PX[k][1]*off*w*rr*.85*.6
            xi,yi=int(round(x)),int(round(y))
            if 0<=xi<W and 0<=yi<H and lab[yi,xi]==k+1 and al[yi,xi]>.6: break
            off*=.6
        qq=float(np.interp(rr,r,f))
        stars[st['id']]=[round(float(x),1),round(float(y),1),round(qq,4)]
json.dump({'arms':arms,'stars':stars},open('layout3.json','w'))
# picture of outlines
Sg=2;im=np.array(Image.open('/home/claude/revision-hub/mockups/lightkeeper/img/plate-lit-4k.jpg').convert('RGB').resize((W*Sg,H*Sg)))
labu=np.kron(np.where(al>.35,lab,0),np.ones((Sg,Sg),int))
for k in range(1,9):
    m=labu==k;e=m&~nd.binary_erosion(m,iterations=2);im[e]=(255,255,255)
from PIL import ImageDraw
pim=Image.fromarray(im);d=ImageDraw.Draw(pim)
for x,y,_ in stars.values(): d.ellipse((x*Sg-6,y*Sg-6,x*Sg+6,y*Sg+6),fill=(255,255,255),outline=(0,0,0),width=2)
pim.save('/mnt/project-files/revision-hub/constellations/arm-outlines-v2.png');pim.crop((400*Sg,180*Sg,950*Sg,560*Sg)).save('/tmp/shots/v2-core.png')
print('ok',rmax.round())
