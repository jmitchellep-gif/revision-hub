import numpy as np, json
from scipy import ndimage as nd
from PIL import Image
R='/home/user/revision-hub/mockups/lightkeeper/img/'
P=np.array(Image.open(R+'plate-lit.webp').convert('RGB').resize((1344,756),Image.LANCZOS)).astype(float)/255
P=nd.gaussian_filter(P,(1.5,1.5,0))
lab=np.load('lab_v4.npy');r=np.load('r.npy');psi=np.load('psi.npy')
bf=json.load(open('bf_v4.json'));D=json.load(open('bord.json'));rs=np.array(D['rs'])+3;order=D['order']
L=P.mean(-1);Pn=P/(P.sum(-1,keepdims=True)+1e-3)
ref={t:np.median(Pn[(lab==t)&(r>120)&(r<320)&(L>0.2)],0) for t in range(1,9)}
for t in ref:print(t,(ref[t]*3*255).round())
dist={t:np.linalg.norm(Pn-ref[t],axis=-1) for t in ref}
sky=np.median(Pn[L<0.06],0);dsky=np.linalg.norm(Pn-sky,axis=-1);col=(L>0.07)
print('sky',(sky*3*255).round())
out={};rep={};MAN=json.load(open('man5.json'))
for i,a in enumerate(order):
    b=order[(i+1)%8];k=f'{a}-{b}';v=np.array(bf[k])
    B=np.interp(np.clip(r,rs[0],rs[-1]),rs,v)
    dp=np.angle(np.exp(1j*(psi-B)))
    win=(np.abs(dp)<0.7)&col
    sc=dist[b]-dist[a]          # >0: looks like a
    w=np.clip(np.abs(sc)/0.05,0,1)*np.clip((dsky-0.03)/0.06,0,1)*np.clip((L-0.06)/0.06,0,1)
    new=v.copy()
    for j,rr in enumerate(rs):
        if rr<150: continue
        m=win&(np.abs(r-rr)<6)
        if m.sum()<30: continue
        d=dp[m];s=sc[m];ww=w[m]
        cand=np.linspace(-0.6,0.6,121)
        cost=[(ww*((d<c)&(s<0))).sum()+(ww*((d>=c)&(s>0))).sum() for c in cand]
        new[j]=v[j]+cand[int(np.argmin(cost))]
    sh=new-v
    sh[rs<150]=0
    sh=nd.median_filter(sh,7,mode='nearest');sh=nd.gaussian_filter1d(sh,4,mode='nearest')
    sh*=np.clip((rs-120)/60,0,1);sh=np.clip(sh,-np.radians(6),np.radians(6))
    for r0,r1,dd in MAN.get(k,[]): t=np.clip((rs-r0)/(r1-r0),0,1);sh+=np.radians(dd)*t*t*(3-2*t)
    nv=v+sh
    m=rs>180;cf=np.polyfit(np.log(rs[m]),nv[m],3);vp=np.polyval(cf,np.log(rs));wp=np.clip((rs-200)/100,0,1);nv=nv*(1-wp)+vp*wp
    out[k]=nv.tolist();rep[k]=np.degrees(nv-v)[::10].round(1).tolist()
    print(k,rep[k])
json.dump(out,open('bf5.json','w'))
H,W=r.shape;lab5=np.zeros((H,W),np.uint8);rc=np.clip(r,rs[0],rs[-1])
Bv={k:np.interp(rc,rs,np.array(v)) for k,v in out.items()}
for i,a in enumerate(order):
    p=order[(i-1)%8];n=order[(i+1)%8]
    lo=Bv[f'{p}-{a}'];hi=Bv[f'{a}-{n}']
    lab5[np.mod(psi-lo,2*np.pi)<np.mod(hi-lo,2*np.pi)]=a
lab5[lab5==0]=lab[lab5==0]
np.save('lab5.npy',lab5);np.save('hue_dist.npy',np.array([dist[t] for t in range(1,9)]))
print('rs',rs[::10].round().tolist())
