import numpy as np
from PIL import Image
from scipy import ndimage as nd
SH=np.load('sh4.npy');H,W=SH.shape[1:]
o=np.zeros((H,W,3),np.uint8)
for t in range(8):
    a=np.clip(nd.gaussian_filter(SH[t].astype(float),0.8),0,1)
    m=a>0.02;o[m,0]=(t+1)*28;o[m,2]=np.maximum(o[m,2],(a[m]*255).astype(np.uint8))
Image.fromarray(o).save('/home/user/revision-hub/mockups/lightkeeper/img/arm-outlines.webp',lossless=True)
