import numpy as np, json
from scipy import ndimage as nd
from PIL import Image, ImageDraw
lab=np.load('lab.npy');r=np.load('r.npy');psi=np.load('psi.npy');lum=np.load('lum.npy');SH3=np.load('sh3.npy')
bf=json.load(open('bf.json'));D=json.load(open('bord.json'));rs=np.array(D['rs'])+3;order=D['order']
H,W=lab.shape
def poly(ps):
    im=Image.new('L',(W,H),0);d=ImageDraw.Draw(im)
    for p in ps:d.polygon([tuple(q) for q in p],fill=255)
    return np.array(im)>0
NEB=poly(json.load(open('nebula.json')));EXTRA=json.load(open('extra4.json'));CAP=json.load(open('cap4.json'))
L=nd.gaussian_filter(lum,4)
HD=np.load('hue_dist.npy');OWN=[]
for t in range(8):
    o=(L>0.13)&~NEB&(HD[t]<=HD.min(0)+1e-6);o=nd.binary_opening(o,iterations=2);OWN.append(o)
rc=np.clip(r,rs[0],rs[-1])
SH=[];info={}
for i,a in enumerate(order):
    p=order[(i-1)%8];n=order[(i+1)%8]
    lo=np.interp(rc,rs,bf[f'{p}-{a}']);hi=np.interp(rc,rs,bf[f'{a}-{n}'])
    s=np.mod(psi-lo,2*np.pi)/np.mod(hi-lo,2*np.pi)
    band=lab==a
    src=(SH3[a-1]&band)|(band&poly(EXTRA.get(str(a),[])))|(band&OWN[a-1]&nd.binary_dilation(SH3[a-1],iterations=20))
    NBIN=24;S=np.clip((s*NBIN).astype(int),0,NBIN-1)
    Rd=np.array([np.percentile(r[src&(S==k)],99.5) if (src&(S==k)).sum()>20 else np.nan for k in range(NBIN)])
    x=(np.arange(NBIN)+.5)/NBIN;ok=~np.isnan(Rd)
    w=np.ones(ok.sum())
    for it in range(40):                                  # an upper envelope: points above the curve pull hard, points below gently
        c=np.polyfit(x[ok],Rd[ok],3,w=w);f=np.polyval(c,x[ok]);w=np.where(Rd[ok]>f,8.0,1.0)
    c[-1]+=6
    R=np.minimum(np.polyval(c,np.clip(s,0,1)),CAP.get(str(a),9999))
    sh=band&(r<R)
    sh=nd.binary_fill_holes(sh)
    sh=(nd.gaussian_filter(sh.astype(float),13)>0.42)&band;sh|=band&(r<80)   # round the tip
    SH.append((a,sh))
SH=np.array([x[1] for x in sorted(SH)]);np.save('sh6.npy',SH)
for t in range(1,9):
    own=(L>0.11)&~NEB&(lab==t)
    print(t,'colour in its band outside its shape:',int((own&~SH[t-1]).sum()),' nebula inside:',int((SH[t-1]&NEB&(L>0.11)).sum()))
