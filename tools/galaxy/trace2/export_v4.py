import numpy as np
from PIL import Image
from scipy import ndimage as nd
al=np.load('al4.npy');O='/mnt/project-files/revision-hub/map-arms/'
P=Image.open('/home/user/revision-hub/mockups/lightkeeper/img/plate-lit.webp').convert('RGB');big=np.array(P).astype(float)
cols=[(255,255,255),(255,240,0),(0,255,255),(255,80,255),(255,140,0),(120,255,120),(255,60,60),(80,160,255)]
names=['Forces','Electricity','Waves','Energy','Matter','Magnetism','Radioactivity','Astrophysics']
A=[np.array(Image.fromarray((al[t]*255).astype('uint8')).resize((2688,1512),Image.BILINEAR))/255 for t in range(8)]
o=big.copy()
for t in range(8):
    e=A[t]>0.3;o[e&~nd.binary_erosion(e,iterations=2)]=cols[t]
Image.fromarray(o.astype('uint8')).resize((1600,900),Image.LANCZOS).save(O+'all-eight-outlines-v4.png')
for t in range(8):
    a=A[t];oo=big*(0.3+0.7*a[...,None]);e=a>0.3;oo[e&~nd.binary_erosion(e,iterations=2)]=[255,240,0]
    ys,xs=np.where(a>0.05);x0,x1,y0,y1=max(0,xs.min()-40),min(2688,xs.max()+40),max(0,ys.min()-40),min(1512,ys.max()+40)
    im=Image.fromarray(oo.clip(0,255).astype('uint8')).crop((x0,y0,x1,y1));im.thumbnail((1400,1000));im.save(O+f'v4-arm-{t+1}-{names[t].lower()}.png')
