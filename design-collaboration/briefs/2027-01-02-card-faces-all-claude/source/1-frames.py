# Makes the empty frames from ChatGPT's -blank sides. Run first: python3 -I 1-frames.py <repo folder> <work folder>
import sys
import numpy as np, cv2
from PIL import Image
B=sys.argv[1]+'/design-collaboration/briefs/';W=sys.argv[2]+'/'
R2=B+'2027-01-02-card-faces-round-2-chatgpt/'
op=lambda p:np.array(Image.open(p).convert('RGBA'))
back=op(R2+'rocketry-1969-back-blank.png');ic=op(R2+'iconic-earthrise-front-blank.png')
gold=op(B+'2027-01-02-card-faces-chatgpt/galileo-back-blank.png')
H,Wd=back.shape[:2];y,x=np.mgrid[0:H,0:Wd]
# the shape inside the border = ChatGPT's pale plate, with its photo and its fine lines filled in
m=(back[...,:3].min(2)>150).astype(np.uint8);m[235:1066,50:890]=1
m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((9,9)))
m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((7,7)))
m=m|m[:,::-1];m=m|m[::-1]
m=cv2.GaussianBlur(m*255,(3,3),0)
Image.fromarray(np.dstack([m*0+255]*3+[m])).save(W+'window.png')
# steel: ChatGPT's plate with its photo painted out, border untouched
st=back.copy();ya,yb=236,1068
for c in range(3):
  a=back[200:ya,50:890,c].astype(float);b=back[yb:1104,50:890,c].astype(float);t=np.linspace(0,1,yb-ya)[:,None]
  ga=cv2.GaussianBlur(a.mean(0)[None].astype(np.float32),(0,0),12)[0];gb=cv2.GaussianBlur(b.mean(0)[None].astype(np.float32),(0,0),12)[0]
  grain=np.resize(a-a.mean(0),(yb-ya,840));st[ya:yb,50:890,c]=np.clip(ga*(1-t)+gb*t+grain,0,255)
Image.fromarray(st).save(W+'f-steel.png');Image.fromarray(ic).save(W+'f-blue.png');Image.fromarray(gold).save(W+'f-gold-back.png')
# gold front: the same card with the quote's fine ornaments painted out
g=gold[...,:3];orn=np.zeros((H,Wd),bool)
orn[140:262,95:845]=1;orn[930:970,150:790]=1;orn[1050:1178,95:845]=1
bg=cv2.medianBlur(g,41);line=(np.abs(g.astype(int)-bg).max(2)>7)&orn
line=cv2.dilate(line.astype(np.uint8),np.ones((9,9)))
soft=cv2.GaussianBlur(line.astype(float),(0,0),2)[...,None]
out=g*(1-np.clip(soft*1.6,0,1))+(bg+np.random.default_rng(1).normal(0,1,g.shape))*np.clip(soft*1.6,0,1)
Image.fromarray(np.dstack([out.clip(0,255).astype(np.uint8),gold[...,3]])).save(W+'f-gold-front.png')
