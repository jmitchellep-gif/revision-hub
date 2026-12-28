# arm-outlines.json (points) -> soft masks al.npy and img/arm-outlines.webp. The one source for every page.
import numpy as np, json, sys
from PIL import Image, ImageDraw
from scipy import ndimage as nd
J=json.load(open(sys.argv[1]));W,H=J['W'],J['H'];S=4
def cr(P,k=12):
    P=np.array(P,float);n=len(P);out=[]
    for i in range(n):
        p0,p1,p2,p3=P[i-1],P[i],P[(i+1)%n],P[(i+2)%n]
        for t in np.linspace(0,1,k,endpoint=False):
            t2,t3=t*t,t*t*t
            out.append(0.5*((2*p1)+(-p0+p2)*t+(2*p0-5*p1+4*p2-p3)*t2+(-p0+3*p1-3*p2+p3)*t3))
    return out
AL=[]
for k in sorted(J['arms'],key=int):
    im=Image.new('L',(W*S,H*S),0);ImageDraw.Draw(im).polygon([(x*S,y*S) for x,y in cr(J['arms'][k]['pts'])],fill=255)
    a=np.array(im.resize((W,H),Image.BOX))/255.;AL.append(nd.gaussian_filter(a,1.2))
AL=np.array(AL);np.save(sys.argv[2],AL)
lab=AL.argmax(0)+1;a=AL.max(0);lab[a<0.02]=0
o=np.zeros((H,W,3),np.uint8);o[...,0]=lab*28;o[...,2]=(a*255).round()
Image.fromarray(o).save(sys.argv[3],'WEBP',lossless=True,exact=True,method=6)
