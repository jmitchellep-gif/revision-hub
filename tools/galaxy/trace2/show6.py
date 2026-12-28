import numpy as np,json,sys
from PIL import Image
from scipy import ndimage as nd
SH=np.load('/tmp/arm/tr/sh6.npy')
P0=np.array(Image.open('/home/user/revision-hub/mockups/lightkeeper/img/plate-lit.webp').convert('RGB').resize((1344,756),Image.LANCZOS)).astype(float)
cols=[(255,255,255),(255,240,0),(0,255,255),(255,80,255),(255,140,0),(120,255,120),(255,60,60),(80,160,255)]
o=P0.copy()
for t in range(8):
    e=SH[t];o[e&~nd.binary_erosion(e)]=cols[t]
Image.fromarray(o.astype('uint8')).save('/tmp/arm/tr/v6.png')
S=json.load(open('/tmp/arm/tr/stars.json'))
print('stars outside:',[(s['id'],s['t']) for s in S if s['xy'] and not SH[s['t']-1][int(round(s['xy'][1])),int(round(s['xy'][0]))]],'overlap',int((SH.sum(0)>1).sum()))
