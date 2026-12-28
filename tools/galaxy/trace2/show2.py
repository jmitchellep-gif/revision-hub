import numpy as np,sys
from PIL import Image
from scipy import ndimage as nd
SH=np.load('/tmp/arm/tr/sh2.npy')
P=np.array(Image.open('/home/user/revision-hub/mockups/lightkeeper/img/plate-lit.webp').convert('RGB').resize((1344,756),Image.LANCZOS)).astype(float)
cols=[(255,255,255),(255,240,0),(0,255,255),(255,80,255),(255,140,0),(120,255,120),(255,60,60),(80,160,255)]
o=P.copy()
for t in range(8):
    e=SH[t];o[e&~nd.binary_erosion(e)]=cols[t]
Image.fromarray(o.astype('uint8')).save('/tmp/arm/tr/v2.png');print('overlap',int((SH.sum(0)>1).sum()))
