"""Makes the blast door sounds: one file per named moment. Sources: mockups/lightkeeper/sound/SOURCES.md. python3 make-door-sounds.py RAW_DIR OUT_DIR"""
import sys,os,subprocess,numpy as np
from scipy.signal import butter,sosfiltfilt,fftconvolve,resample_poly
RAW,OUT=sys.argv[1:3];SR=48000;rng=np.random.default_rng(4);_c={}
def load(n):
    if n not in _c:
        f=next(os.path.join(RAW,x) for x in sorted(os.listdir(RAW)) if x.startswith(n) and not x.endswith('.html'))
        _c[n]=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True,check=True).stdout,np.float32).astype(float)
    return _c[n]
def filt(x,lp=None,hp=None):
    if lp:x=sosfiltfilt(butter(2,lp,'low',fs=SR,output='sos'),x)
    if hp:x=sosfiltfilt(butter(2,hp,'high',fs=SR,output='sos'),x)
    return x
def fade(x,i=.002,o=.05):
    x=x.copy();a,b=min(len(x),int(i*SR)),min(len(x),int(o*SR))
    if a:x[:a]*=np.sin(np.linspace(0,np.pi/2,a))**2
    if b:x[-b:]*=np.cos(np.linspace(0,np.pi/2,b))**2
    return x
def clip(n,a,b,rate=1,lp=None,hp=None,i=.002,o=.1,db=0):
    """a slice, slowed or sped like tape (rate), filtered, faded, peak set to db"""
    x=load(n)[int(a*SR):int(b*SR)];m=int(len(x)/rate);x=np.interp(np.arange(m)*rate,np.arange(len(x)),x)
    x=fade(filt(x,lp,hp),i,o);return x/np.abs(x).max()*10**(db/20)
def hitclip(n,at,length,**k):
    """a slice that begins exactly on its hit: the first moment within 20 dB of the peak near `at`"""
    x=np.abs(load(n)[int((at-.06)*SR):int((at+.25)*SR)]);j=np.argmax(x>x.max()*.1);a=at-.06+j/SR-.002;return clip(n,a,a+length,**k)
def mix(length,*parts):
    """parts: (sound, start s, pan -1..1)"""
    y=np.zeros((int(length*SR),2))
    for p in parts:
        x,t,pan=(p+(0,0))[:3] if len(p)<3 else p;s=int(t*SR);e=min(len(y),s+len(x));th=(pan+1)*np.pi/4
        x=x if x.ndim==2 else np.stack([x*np.cos(th),x*np.sin(th)],1)*1.2;y[s:e]+=x[:e-s]
    return y
def ir(rt,lp,seed):
    """a large metal room: a few early reflections, then a tail that loses its top first"""
    r=np.random.default_rng(seed);n=int(rt*1.3*SR);t=np.arange(n)/SR;h=np.zeros((n,2))
    for c in range(2):
        v=r.normal(size=n);h[:,c]=filt(v,lp=lp)*10**(-3*t/rt)+.35*filt(v,hp=lp)*10**(-3*t/(rt*.4))
        h[:int(.012*SR),c]=0
        for k in range(7):h[int((.011+.062*r.random())*SR),c]+=r.choice([-1,1])*3*(1-k/9)
    return h/np.sqrt((h**2).sum(0))
ROOM=ir(.55,2400,1)   # the cabin: furnished, so a short, soft echo
def verb(x,h,wet,dry=1):
    w=np.stack([fftconvolve(x[:,c],h[:,c]) for c in (0,1)],1)[:len(x)];return dry*x+wet*w
def env(n,pts):
    t,v=zip(*pts);return np.interp(np.arange(n)/SR,t,v)
def bed(n,a,b,length,rate=1,lp=None,hp=None,db=0,g=.35):
    """an even, unrepeating bed made by scattering overlapping grains from one stretch of a recording"""
    src=clip(n,a,b,rate,lp,hp,0,.001);gl=int(g*SR);w=np.hanning(gl);y=np.zeros(int(length*SR)+gl)
    for s in range(0,int(length*SR),gl//4):
        j=rng.integers(0,len(src)-gl);q=src[j:j+gl];y[s:s+gl]+=q*w/(np.sqrt((q**2).mean())**.6+1e-4)
    y=y[gl//2:gl//2+int(length*SR)];return y/np.abs(y).max()*10**(db/20)
S={}
def put(name,x,peak):S[name]=x/np.abs(x).max()*10**(peak/20)
V=lambda x,w=.16:verb(x,ROOM,w)
motor=lambda length,rate,lp,db=0:bed('754342',11,18,length,rate,lp=lp,hp=70,db=db,g=.8)          # a table lifter's motor, running steadily
for i in range(3):
    # each ring: a small motor, slower for each heavier ring, then one clean click as it lines up
    n=int(3*SR);g=mix(3,(motor(3,[1.12,1,.88][i],2600),0,[-.25,.25,0][i]),(bed('804931',2,2.8,3,[.95,.85,.75][i],lp=2200,hp=150,db=-10,g=.3),0))
    put(f'turn-{i+1}',V(g*env(n,[(0,0),(.16,1),(3,1)])[:,None]),[-16,-15,-14.5][i])
    put(f'lock-{i+1}',V(mix(.9,(hitclip('17972',[9.34,5.30,15.82][i],.16,rate=[1,.92,.8][i],lp=5200,hp=180,o=.09,db=-3),0,[-.25,.25,0][i]),(hitclip('407303',.3,.3,rate=[1.25,1.1,1][i],lp=420,o=.22,db=[-9,-7,-5][i]),.004))),[-10,-9,-8][i])
put('bars',V(mix(1.3,(clip('17972',14.5,14.72,rate=.8,lp=3800,hp=150,i=.02,o=.08,db=-9),0,-.45),(hitclip('17972',14.74,.3,rate=.85,lp=4200,o=.18,db=-3),.3,-.45),(clip('17972',14.5,14.72,rate=.76,lp=3800,hp=150,i=.02,o=.08,db=-9),.1,.45),(hitclip('17972',14.74,.3,rate=.8,lp=4200,o=.18,db=-3),.42,.45))),-8)
# the motor takes the load: starts, slows under the weight, then holds
m=motor(3,.78,1700)*env(int(3*SR),[(0,0),(.15,1),(.7,.8),(3,.8)]);put('load',V(mix(3,(m,0),(bed('583290',4,20,2.6,.8,lp=260,hp=45,db=-6,g=.8)*env(int(2.6*SR),[(0,0),(.4,1),(2,1),(2.6,0)]),0))),-10)
# two doors gliding on rails: a lift door's runners for the glide, the gate and lifter motors under it. The player raises and lowers it with the doors' speed
put('roll',V(mix(9,(bed('341191',2.2,6.6,9,.8,lp=1800,hp=60,g=.9),0,-.4),(bed('341191',2.2,6.6,9,.76,lp=1800,hp=60,g=.9),0,.4),(motor(9,.72,1300,-9),0),(bed('583290',4,20,9,.8,lp=240,hp=45,db=-9,g=1),0))*env(int(9*SR),[(0,0),(.35,1),(9,1)])[:,None]),-9)
# a soft, heavy settle: each door meets its stop a few hundredths of a second apart
put('land',V(mix(1.6,(hitclip('439494',1.0,.6,rate=.9,lp=520,i=.006,o=.35,db=-2),0,-.45),(hitclip('439494',1.0,.6,rate=.86,lp=520,i=.006,o=.35,db=-3),.04,.45),(hitclip('407303',12,.5,rate=.9,lp=1300,hp=120,i=.004,o=.3,db=-1),.01)),.2),-12)
os.makedirs(OUT,exist_ok=True)
for n,x in S.items():
    e=int(.03*SR);x[-e:]*=np.linspace(1,0,e)[:,None]
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','libmp3lame','-b:a','112k',f'{OUT}/{n}.mp3'],input=x.astype(np.float32).tobytes(),check=True)
    h=sosfiltfilt(butter(4,200,'high',fs=SR,output='sos'),x.mean(1));w=int(.1*SR);r=lambda v:20*np.log10(max(np.sqrt(np.mean(v[i:i+w]**2)) for i in range(0,len(v)-w,w//2))+1e-9)
    print(f'{n:8} {len(x)/SR:.1f}s peak {20*np.log10(np.abs(x).max()):.0f}  loudest 0.1 s {r(x.mean(1)):.0f}, above 200 Hz {r(h):.0f}, reaches half its peak after {np.argmax(np.abs(x).max(1)>np.abs(x).max()/2)/SR*1000:.0f} ms')
