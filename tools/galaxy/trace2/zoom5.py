import numpy as np,sys
from PIL import Image
from scipy import ndimage as nd
lab=np.load(sys.argv[1]);x0,y0,x1,y1=map(int,sys.argv[2:6]);out=sys.argv[6]
P=np.array(Image.open('/home/user/revision-hub/mockups/lightkeeper/img/plate-lit.webp').convert('RGB')).astype(np.uint8)  # 2688 wide
big=np.array(Image.fromarray(lab).resize((2688,1512),Image.NEAREST))
e=(big!=np.roll(big,1,0))|(big!=np.roll(big,1,1))
o=P.copy();o[e]=(255,255,255)
X0,Y0,X1,Y1=[2*v for v in (x0,y0,x1,y1)]
Image.fromarray(o[Y0:Y1,X0:X1]).resize(((X1-X0)*2,(Y1-Y0)*2),Image.NEAREST).save(out)
