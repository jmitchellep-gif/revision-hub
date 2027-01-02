import cv2,numpy as np
from multiprocessing import Pool
K=['blue-marble','earthrise','saturn','pluto-heart','pillars','milky-way-heart','m87','webb-deep-field']
B=lambda a,s:cv2.GaussianBlur(a,(0,0),s)
N=1400
def iso(q,lv,w):
  gx,gy=cv2.Sobel(q,5,1,0,scale=.125),cv2.Sobel(q,5,0,1,scale=.125);g=np.hypot(gx,gy)+2e-4;o=np.zeros_like(q)
  for t in lv:o=np.maximum(o,np.clip(w/2+.5-np.abs(q-t)/g,0,1)*np.clip(g/6e-4,0,1))
  return o
def xdog(q,s,p,w=0):
  d=(1+p)*B(q,s)-p*B(q,s*1.6);return d
def job(k):
  im=cv2.imread(f'cards/a/g-{k}.jpg',0).astype(np.float32)/255;im=cv2.resize(im,(N,N),interpolation=cv2.INTER_CUBIC)
  # muted: darker, softer, in the card's own blue
  m=np.clip(im,0,1)**1.15*.62
  lo,hi=np.array([30,18,8.]),np.array([232,205,176.]);cv2.imwrite(f'cards/a/mu-{k}.jpg',(lo+(hi-lo)*m[...,None]),[1,94])
  s8=(im*255).astype(np.uint8)
  for _ in range(5):s8=cv2.bilateralFilter(s8,11,45,8)
  q=s8.astype(np.float32)/255
  if k in('milky-way-heart','webb-deep-field','pillars'):
    med=cv2.medianBlur(s8,31).astype(np.float32)/255
  else:med=q
  stars=None
  cfg={'m87':(14,np.arange(.1,1,.11),200,10),'saturn':(3,[.1,.18,.27,.37,.48,.6,.72],420,7),'milky-way-heart':(22,[.25,.42,.6],420,16),'webb-deep-field':(5,[.16,.34,.62],60,6),'pillars':(16,[.14,.3,.48],420,14),'blue-marble':(13,[.34,.58],330,14),'earthrise':(9,[.15,.62,.74],160,10),'pluto-heart':(17,[.42,.6],330,14)}[k]
  f=B(med if k!='m87' else im,cfg[0]);l=np.zeros((N,N),np.float32)
  for n,t in enumerate(cfg[1]):
    for c in cv2.findContours(((f>t)*255).astype(np.uint8),cv2.RETR_LIST,cv2.CHAIN_APPROX_NONE)[0]:
      p=c[:,0].astype(np.float64)
      if len(p)<cfg[2]:continue
      e=(p.min(1)<=1)|(p.max(1)>=N-2)
      g=cfg[3];w=np.exp(-.5*(np.arange(-3*g,3*g+1)/g)**2);w/=w.sum()
      if len(p)<=6*g+1:continue
      runs=[(p,True)]
      if e.any():
        i=int(np.argmax(e));p=np.roll(p,-i,0);e=np.roll(e,-i);runs=[];st=None
        for j in range(len(p)+1):
          if j<len(p) and not e[j]:st=j if st is None else st
          elif st is not None:runs.append((p[st:j],False));st=None
      for r,cl in runs:
        if len(r)<max(cfg[2]*.4,20):continue
        q2=np.pad(r,((3*g,3*g),(0,0)),mode='wrap' if cl else 'reflect',**({} if cl else {'reflect_type':'odd'})) if len(r)>3*g else None
        if q2 is None:continue
        r=np.stack([np.convolve(q2[:,d],w,'valid') for d in(0,1)],1)
        m=np.zeros((N,N),np.uint8);cv2.polylines(m,[np.round(r*16).astype(np.int32)],cl,255,4 if n==0 else 3,cv2.LINE_AA,4);l=np.maximum(l,m/255.*(1 if n==0 else .62))
  if k in('milky-way-heart','pillars','webb-deep-field'):
    d=np.clip(im-B(im,12),0,1);th={'milky-way-heart':.5,'pillars':.42,'webb-deep-field':.6}[k]
    ys,xs=np.where((cv2.dilate(d,np.ones((45,45)))==d)&(d>th));o=np.argsort(-d[ys,xs])[:130]
    for y,x in zip(ys[o],xs[o]):cv2.circle(l,(int(x),int(y)),int(3+6*(d[y,x]-th)),1.,-1,cv2.LINE_AA)
  cv2.imwrite(f'cards/a/li-{k}.png',np.dstack([np.full((N,N),c,np.uint8) for c in(255,214,168)]+[(np.clip(l,0,1)*255).astype(np.uint8)]))
if __name__=='__main__':
  Pool(4).map(job,K);s=np.zeros((2*500,8*400,3),np.uint8)+20;s=np.zeros((1000,2000,3),np.uint8)
  for i,k in enumerate(K):
    a=cv2.imread(f'cards/a/li-{k}.png',-1).astype(np.float32);r=a[...,:3]*(a[...,3:]/255)+np.array([30,18,8])*(1-a[...,3:]/255)
    s[i//4*500:i//4*500+495,i%4*500:i%4*500+495]=cv2.resize(r.astype(np.uint8),(495,495),interpolation=cv2.INTER_AREA)
  cv2.imwrite('_f.png',s)
