import numpy as np, json
from scipy import ndimage as nd
from PIL import Image, ImageDraw
lab=np.load('lab.npy');r=np.load('r.npy');lum=np.load('lum.npy')
H,W=lab.shape
TIP=json.load(open('tips.json'))
L=nd.gaussian_filter(lum,5)
def ss(x,a,b): t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
base=ss(L,0.085,0.24)
EXC=json.load(open('exclude.json'))
ex=Image.new('L',(W,H),0);d=ImageDraw.Draw(ex)
for poly in EXC: d.polygon([tuple(p) for p in poly],fill=255)
ex=nd.gaussian_filter(np.array(ex)/255.,6)
AL={}
for t in range(1,9):
    m=(lab==t).astype(float);m=nd.gaussian_filter(m,4)  # soft band edge
    tip=TIP[str(t)];f=1-ss(r,tip-50,tip)
    a=np.clip(m*base*f*(1-ex),0,1)
    # one piece only: the part joined to the core; holes inside it filled
    cl=nd.binary_closing(a>0.3,iterations=1);cm,n=nd.label(cl);sz=np.bincount(cm.ravel());sz[0]=0
    keep=nd.binary_fill_holes(np.isin(cm,np.where(sz>0.04*sz.max())[0]));keep=nd.binary_dilation(keep,iterations=5)
    a=a*nd.gaussian_filter(keep.astype(float),2)
    hole=nd.binary_fill_holes(a>0.3)&~(a>0.3);a=np.maximum(a,nd.gaussian_filter(hole.astype(float),2)*0.5)
    AL[t]=a
np.save('al.npy',np.stack([AL[t] for t in range(1,9)]))
P=np.array(Image.open('/home/user/revision-hub/mockups/lightkeeper/img/plate-lit.webp').convert('RGB').resize((W,H),Image.LANCZOS)).astype(float)
tiles=[]
for t in range(1,9):
    a=AL[t];o=P*(0.22+0.78*a[...,None])
    e=a>0.3;edge=e^np.roll(e,1,0)|e^np.roll(e,1,1);o[edge]=[255,255,0]
    Image.fromarray(o.clip(0,255).astype('uint8')).save(f'arm{t}.png')
    tiles.append(Image.fromarray(o.clip(0,255).astype('uint8')).resize((672,378)))
G=Image.new('RGB',(1344,378*4))
for i,tl in enumerate(tiles):G.paste(tl,((i%2)*672,(i//2)*378))
G.save('all.png')
