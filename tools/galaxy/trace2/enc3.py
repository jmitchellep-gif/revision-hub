import numpy as np, json
from scipy import ndimage as nd
from PIL import Image, ImageDraw
from skimage.morphology import disk
lab=np.load('lab.npy');r=np.load('r.npy');lum=np.load('lum.npy');best=np.load('best.npy')
H,W=lab.shape
def poly(ps):
    im=Image.new('L',(W,H),0);d=ImageDraw.Draw(im)
    for p in ps:d.polygon([tuple(q) for q in p],fill=255)
    return np.array(im)>0
NEB=poly(json.load(open('nebula.json')));SH0=np.load('sh2.npy');TIPS=json.load(open('tips3.json'))
L=nd.gaussian_filter(lum,3)
col=(L>0.13)&~NEB
col=nd.binary_opening(col,disk(3))
cm,n=nd.label(col);sz=np.bincount(cm.ravel());sz[0]=0;col=cm==sz.argmax()
E=nd.binary_closing(col,disk(12));E=nd.binary_fill_holes(E)
E=nd.binary_dilation(E,disk(6))
E=nd.gaussian_filter(E.astype(float),14)>0.45
E&=~(NEB&~col)
E=nd.gaussian_filter(E.astype(float),6)>0.5
SH=[]
for t in range(1,9):
    band=lab==t
    D=SH0[t-1]|(poly(TIPS.get(str(t),[]))&band)
    D=nd.binary_dilation(D,disk(30));D=nd.gaussian_filter(D.astype(float),10)>0.5
    O=nd.binary_dilation(SH0[t-1]|poly(TIPS.get(str(t),[])),disk(24));O=nd.gaussian_filter(O.astype(float),10)>0.5
    C=band&D&(E|O)
    cm,n=nd.label(C);sz=np.bincount(cm.ravel());sz[0]=0;C=cm==sz.argmax()
    C=nd.binary_fill_holes(C);C=(nd.gaussian_filter(C.astype(float),4)>0.5)&band;C|=band&(r<80)
    SH.append(C)
SH=np.array(SH);np.save('sh3.npy',SH)
for t in range(1,9):
    own=(best==t)&(L>0.13)&~NEB&(lab==t)
    print(t,'arm colour outside its shape:',int((own&~SH[t-1]).sum()),'px of',int(own.sum()))
