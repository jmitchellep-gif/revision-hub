import numpy as np, json
from scipy import ndimage as nd
from PIL import Image, ImageDraw
from skimage.morphology import disk
lab=np.load('lab.npy');r=np.load('r.npy');lum=np.load('lum.npy')
H,W=lab.shape
TIP=json.load(open('tips.json'));EX=json.load(open('exclude2.json'));ADD=json.load(open('add2.json'))
L=nd.gaussian_filter(lum,4);SM=15
def poly(ps):
    im=Image.new('L',(W,H),0);d=ImageDraw.Draw(im)
    for p in ps:d.polygon([tuple(q) for q in p],fill=255)
    return np.array(im)>0
AL=[];SH=[]
for t in range(1,9):
    band=lab==t
    core=band&(r>60)&(r<200);thr=float(np.percentile(L[core],50))*float(TIP.get('k'+str(t),0.42))
    S=band&(L>thr*(1-0.25*np.clip((r-200)/300,0,1)))&(r<TIP[str(t)])
    S|=band&(r<70)                       # the shared spiral at the centre
    S=nd.binary_opening(S,disk(5));S=nd.binary_closing(S,disk(9))
    S&=~poly(EX.get(str(t),[]));S|=poly(ADD.get(str(t),[]))&band
    cm,n=nd.label(S);sz=np.bincount(cm.ravel());sz[0]=0;S=cm==sz.argmax()
    S=nd.binary_fill_holes(S)
    S=nd.gaussian_filter(S.astype(float),SM)>0.5   # smooth, hand-drawn-like curve
    S&=band|(r<4)
    SH.append(S)
    AL.append(nd.gaussian_filter(S.astype(float),1.5)*band)
AL=np.array(AL);
# the very centre: whole core lit for whichever arm
c=r<6
for t in range(8):AL[t][c]=np.maximum(AL[t][c],0.6)
np.save('al2.npy',AL);np.save('sh2.npy',np.array(SH))
