import numpy as np,json
from PIL import Image
from scipy import ndimage as nd
from skimage.color import rgb2lab
W,H=1344,756
P=np.load('spiral.npy');cx,cy,q,phi,b=P[:5];ph=np.angle(np.exp(1j*P[5:]))
c,s=np.cos(phi),np.sin(phi)
img=np.array(Image.open('/home/claude/revision-hub/mockups/lightkeeper/img/plate-lit-4k.jpg').convert('RGB').resize((W,H),Image.LANCZOS))/255.
lab=rgb2lab(nd.gaussian_filter(img,(2,2,0)))
def toimg(r,t):
    u=r*np.cos(t);v=r*np.sin(t)*q;return cx+c*u-s*v, cy+s*u+c*v
def samp(x,y):
    return np.stack([nd.map_coordinates(lab[...,i],[y,x],order=1,mode='nearest') for i in range(3)],-1)
o=np.argsort(ph)
rs=np.arange(20,620,3.0)
NB=np.zeros((8,len(rs)))  # border phase (relative to spiral) between o[i] and o[i+1], stored at index of o[i]
for i in range(8):
    k=o[i];kn=o[(i+1)%8];g=(ph[kn]-ph[k])%(2*np.pi)
    for j,r in enumerate(rs):
        t=np.log(r)/b
        f=np.linspace(0,1,121);ps=ph[k]+f*g
        x,y=toimg(np.full_like(f,r),ps+t);C=samp(x,y)
        # reference colours: around each arm's centre (inner 25% of the half-gap), averaged over nearby radii
        ra=[];rb=[]
        for dr in (-12,-6,0,6,12):
            rr=max(15,r+dr);tt=np.log(rr)/b
            fa=np.linspace(-.12,.12,9)*g;xa,ya=toimg(np.full_like(fa,rr),ph[k]+fa+tt);ra.append(samp(xa,ya))
            fb=np.linspace(-.12,.12,9)*g;xb,yb=toimg(np.full_like(fb,rr),ph[kn]+fb+tt);rb.append(samp(xb,yb))
        A=np.median(np.concatenate(ra),0);B=np.median(np.concatenate(rb),0)
        da=np.linalg.norm(C-A,axis=1);db=np.linalg.norm(C-B,axis=1)
        sep=np.linalg.norm(A-B)
        # cost of putting the border at f: pixels before it should look like A, after like B
        ca=np.cumsum(da);cb=np.cumsum(db[::-1])[::-1]
        cost=ca+np.r_[cb[1:],0]
        # gentle pull to the middle, stronger when the two arms look alike (near the white core)
        w=np.clip((sep-8)/20,0,1)
        cost=cost/len(f)+ (1-w)*60*(f-.5)**2 + 4*(f-.5)**2
        fb_=f[np.argmin(cost[10:-10])+10]
        NB[i,j]=fb_*g
# smooth each border along radius
# smooth more strongly further out, where both sides are faint and the colour gives a noisy border
NBs=[]
for i in range(8):
    a=nd.median_filter(NB[i],9);s1=nd.gaussian_filter1d(a,2);s2=nd.gaussian_filter1d(a,9)
    w=np.clip((rs-120)/150,0,1);NBs.append(s1*(1-w)+s2*w)
NBs=np.array(NBs)
np.save('borders.npy',{'rs':rs,'NB':NBs,'o':o})
print(np.degrees(NBs[:,::25]).round(0))
