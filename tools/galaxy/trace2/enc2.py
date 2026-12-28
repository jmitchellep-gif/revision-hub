import numpy as np, json
from scipy import ndimage as nd
from PIL import Image, ImageDraw
from skimage.morphology import disk
lab=np.load('lab.npy');r=np.load('r.npy');lum=np.load('lum.npy');best=np.load('best.npy');SH0=np.load('sh2.npy')
H,W=lab.shape
def poly(ps):
    im=Image.new('L',(W,H),0);d=ImageDraw.Draw(im)
    for p in ps:d.polygon([tuple(q) for q in p],fill=255)
    return np.array(im)>0
NEB=poly(json.load(open('nebula.json')));TIPS=json.load(open('tips3.json'));G=json.load(open('grow.json'))
SH=[]
for t in range(1,9):
    band=lab==t
    C=SH0[t-1]|(poly(TIPS.get(str(t),[]))&band)
    C=nd.binary_dilation(C,disk(G.get(str(t),14)))
    C=nd.gaussian_filter(C.astype(float),12)>0.5
    C&=~NEB|SH0[t-1]
    C=nd.gaussian_filter(C.astype(float),5)>0.5
    C&=band;C|=band&(r<80);C=nd.binary_fill_holes(C)
    SH.append(C)
SH=np.array(SH);np.save('sh3.npy',SH)
L=nd.gaussian_filter(lum,3)
for t in range(1,9):
    own=(best==t)&(L>0.13)&~NEB&(lab==t)
    print(t,'arm colour outside its shape:',int((own&~SH[t-1]).sum()),'px of',int(own.sum()))
