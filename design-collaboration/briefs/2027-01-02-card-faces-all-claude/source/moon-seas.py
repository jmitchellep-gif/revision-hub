# The Moon's dark seas as outlines, from their real positions (latitude, longitude, half-width in degrees). Prints an SVG path for a Moon of radius 150.
import numpy as np,cv2
S=8;N=1200*2;yy,xx=np.mgrid[:N,:N];X=(xx-N/2)/(150*S)*1.0;Y=-(yy-N/2)/(150*S);r2=X*X+Y*Y;Z=np.sqrt(np.clip(1-r2,0,1))
D=np.pi/180;rng=np.random.default_rng(4);m=np.zeros((N,N),np.uint8)
n=cv2.GaussianBlur(rng.normal(size=(N,N)).astype(np.float32),(0,0),70);n/=np.abs(n).max();n2=cv2.GaussianBlur(rng.normal(size=(N,N)).astype(np.float32),(0,0),28);n2/=np.abs(n2).max()
for la,lo,w in((33,-16,18),(27,18,11),(9,30,13.5),(17,59,8),(-6,51,10),(-15,35,5.5),(-20,-16,10),(-24,-39,6),(20,-52,13),(5,-48,13),(38,-56,9),(-10,-38,9),(0,-28,9),(-9,-23,7),(13,4,4.5)):
  c=X*np.cos(la*D)*np.sin(lo*D)+Y*np.sin(la*D)+Z*np.cos(la*D)*np.cos(lo*D);m|=((np.degrees(np.arccos(np.clip(c,-1,1)))+n*3.2+n2*1.3<w)&(r2<.985**2)).astype(np.uint8)
m=(cv2.GaussianBlur(m.astype(np.float32),(0,0),14)>.5).astype(np.uint8);o=''
for c in cv2.findContours(m,cv2.RETR_LIST,cv2.CHAIN_APPROX_NONE)[0]:
  if cv2.contourArea(c)<7000:continue
  p=c[:,0][::26];o+='M'+'L'.join(f'{(x-N/2)/S:.1f} {(y-N/2)/S:.1f}' for x,y in p)+'Z'
print(o)
