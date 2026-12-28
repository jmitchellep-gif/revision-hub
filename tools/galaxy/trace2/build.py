import numpy as np, json
from scipy import ndimage as nd
from scipy.signal import medfilt
from PIL import Image, ImageDraw
D=json.load(open('bord.json'));rs=np.array(D['rs'])+3;order=D['order']
r=np.load('r.npy');psi=np.load('psi.npy');lum=np.load('lum.npy');best=np.load('best.npy')
H,W=r.shape
EDIT=json.load(open('edits.json')) if __import__('os').path.exists('edits.json') else {}
bf={}
for i,a in enumerate(order):
    b=order[(i+1)%8];k=f'{a}-{b}';v=np.array([np.nan if z is None else z for z in D['B'][k]])
    base=D['mu'][str(a)]
    v=base+np.mod(v-base,2*np.pi)
    ok=~np.isnan(v)
    vi=np.interp(rs,rs[ok],v[ok])
    vi=medfilt(vi,9);vi=nd.gaussian_filter1d(vi,3,mode='nearest');vo=nd.gaussian_filter1d(vi,8,mode='nearest');wo=np.clip((rs-260)/80,0,1);vi=vi*(1-wo)+vo*wo
    inner=np.median(vi[(rs>90)&(rs<160)])
    w=np.clip((rs-90)/60,0,1);vi=inner*(1-w)+vi*w   # one common spiral inside
    m=rs>180;cf=np.polyfit(np.log(rs[m]),vi[m],2);vp=np.polyval(cf,np.log(rs))   # one smooth sweep outside
    wp=np.clip((rs-200)/100,0,1);vi=vi*(1-wp)+vp*wp
    # by-eye corrections: list of [r_start, r_full, dpsi_deg] ramps
    for r0,r1,dd in EDIT.get(k,[]): vi+=np.radians(dd)*np.clip((rs-r0)/(r1-r0),0,1)**2*(3-2*np.clip((rs-r0)/(r1-r0),0,1))
    bf[k]=vi
# label: arm a owns psi between border (prev-a) and (a-next)
lab=np.zeros((H,W),np.uint8)
rc=np.clip(r,rs[0],rs[-1])
Bv={k:np.interp(rc,rs,v) for k,v in bf.items()}
for i,a in enumerate(order):
    p=order[(i-1)%8];n=order[(i+1)%8]
    lo=Bv[f'{p}-{a}'];hi=Bv[f'{a}-{n}']
    x=np.mod(psi-lo,2*np.pi);span=np.mod(hi-lo,2*np.pi)
    lab[x<span]=a
np.save('lab.npy',lab);json.dump({k:v.tolist() for k,v in bf.items()},open('bf.json','w'))
