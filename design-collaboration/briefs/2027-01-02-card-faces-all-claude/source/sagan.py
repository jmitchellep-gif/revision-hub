# ChatGPT's Sagan face in the other portraits' two inks (plum lines on cream). Stand-in until ChatGPT redraws it. args: in out
import numpy as np,cv2,sys
im=cv2.imread(sys.argv[1],-1).astype(np.float32);g=cv2.cvtColor(im[...,:3]/255,cv2.COLOR_BGR2GRAY);al=im[...,3];H,W=g.shape;yy,xx=np.mgrid[0:H,0:W]
g=cv2.GaussianBlur(g,(0,0),.9);low=np.where(yy>845,.26,.45);t=np.clip((g-low)/.1+.5,0,1)
m=(t<.5).astype(np.uint8);n,l,st,_=cv2.connectedComponentsWithStats(m);t=np.where(np.isin(l,np.where(st[:,4]<170)[0]),1,t)
# the fine lines of the face are drawn by hand in sagan.html
for x0,x1,y0,y1 in((335,432,508,735),(300,440,514,560),(432,600,512,566),(592,765,486,735),(400,680,655,792)):t[y0:y1,x0:x1]=1
t=np.where((yy>925)|((xx>700)&(yy>872))|((xx<440)&(yy>885)),1,t)
cream=np.array([224,238,251.]);plum=np.array([62,0,110.]);o=plum+(cream-plum)*t[...,None]
al=np.where(yy>1095,0,al);al=np.where((yy>880)&((xx<415)|(xx>800)),0,al)
cv2.imwrite(sys.argv[2],np.dstack([o,al]).astype(np.uint8))
