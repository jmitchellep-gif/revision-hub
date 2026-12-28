import numpy as np, json
from scipy import ndimage as nd
from PIL import Image, ImageDraw
from skimage.morphology import disk
lab=np.load('lab.npy');r=np.load('r.npy');lum=np.load('lum.npy');best=np.load('best.npy')
H,W=lab.shape
P=np.array(Image.open('/home/user/revision-hub/mockups/lightkeeper/img/plate-lit.webp').convert('RGB').resize((W,H),Image.LANCZOS)).astype(float)/255
NEB=json.load(open('nebula.json'))
im=Image.new('L',(W,H),0);d=ImageDraw.Draw(im)
for p in NEB:d.polygon([tuple(q) for q in p],fill=255)
neb=np.array(im)>0
L=nd.gaussian_filter(lum,3)
col=(L>0.075)&~neb            # any painted colour (faint included), nebulas left out
SH=[]
for t in range(1,9):
    band=lab==t
    C=band&col
    C=nd.binary_opening(C,disk(2))
    cm,n=nd.label(C);sz=np.bincount(cm.ravel());sz[0]=0
    C=np.isin(cm,np.where(sz>0.03*sz.max())[0])
    C=nd.binary_closing(C,disk(25));C=nd.binary_fill_holes(C)
    C=nd.gaussian_filter(C.astype(float),18)>0.35   # a simple swept shape
    C=nd.binary_dilation(C,disk(6))
    C|=band&(r<80)
    C&=band
    C=nd.binary_fill_holes(C)
    SH.append(C)
SH=np.array(SH);np.save('sh3.npy',SH)
# how much of each arm's colour lies outside its own shape
for t in range(1,9):
    own=(best==t)&(L>0.1)&~neb&(lab==t)
    anyc=(L>0.1)&~neb&(lab==t)
    print(t,'own-colour px outside',int((own&~SH[t-1]).sum()),'of',int(own.sum()),' any colour in band outside',int((anyc&~SH[t-1]).sum()))
