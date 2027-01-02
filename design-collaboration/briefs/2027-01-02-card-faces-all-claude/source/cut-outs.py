import cv2,numpy as np
R='/home/user/revision-hub/design-collaboration/briefs/2027-01-02-card-faces-round-2-chatgpt/rocketry-'
A='/tmp/w/cards/a/'
st=cv2.imread(A+'f-steel.png',-1)
b={k:cv2.imread(R+k+'-front-blank.png',-1) for k in('1957','1961','1969')}
# empty front: pale plate above, ChatGPT's dark band below
e=b['1957'].copy();e[49:900,50:890]=st[49:900,50:890]
cv2.imwrite(A+'f-steel-front.png',e)
plate=np.median(np.stack([b[k][...,:3] for k in b]),0)
yy,xx=np.mgrid[0:1316,0:940]
def cut(k,out,inside):
  im=b[k][...,:3].astype(float);d=np.abs(im-plate).max(2);d2=np.abs(im-st[...,:3]).max(2)
  m=((np.minimum(d,d2)>16)|((im.max(2)<190)))&inside&(yy<895)&(yy>150)
  m=cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((5,5)))
  n,l,s,_=cv2.connectedComponentsWithStats(m);big=1+np.argmax(s[1:,4]);m=(l==big).astype(np.uint8)
  c,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);f=m.copy()
  if k=='1961':
    # fill only the solid body, so the loops and aerials stay open
    body=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((31,31)));body=cv2.morphologyEx(body,cv2.MORPH_OPEN,np.ones((61,61)));f=m|body
  else:
    body=cv2.morphologyEx(cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((41,41))),cv2.MORPH_OPEN,np.ones((61,61)));f=m|body
  a=cv2.GaussianBlur(f*255,(3,3),0);ys,xs=np.where(a>20);x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1
  cv2.imwrite(A+out,np.dstack([b[k][...,:3],a])[y0:y1,x0:x1]);print(k,x0,y0,x1,y1)
ly=640
cut('1957','c-sputnik.png',(xx>90)&(xx<842)&~((xx<690)&(abs(yy-632)<14)))
cut('1961','c-vostok.png',(xx>70)&(xx<880)&~((xx<128)&(abs(yy-645)<12))&~((xx>775)&(abs(yy-632)<14)))
