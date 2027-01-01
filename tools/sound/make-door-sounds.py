"""Makes the blast door sounds: one file per named moment, two characters (iron, deep). Sources: SOURCES.md. python3 make.py RAW_DIR OUT_DIR"""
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
ROOM,HALL=ir(1.9,1500,1),ir(4.2,2600,2)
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
NOTE={'D2b':('iowa_Bass.arco.ff.sulE.D2',.8,1.7),'D2':('iowa_Cello.arco.ff.sulC.D2',.8,2.5),'A2':('iowa_Cello.arco.ff.sulC.A2',.5,2.4),'D3':('iowa_Cello.arco.ff.sulG.D3',.5,2.6),'A3':('iowa_Cello.arco.ff.sulD.A3',.5,2.5),
 'D4':('iowa_Viola.arco.ff.sulG.D4',.9,2.1),'F4s':('iowa_Viola.arco.ff.sulD.Gb4',.9,2.3),'A4':('iowa_Viola.arco.ff.sulD.A4',.7,2.0),'E5':('iowa_Violin.arco.ff.sulD.E5',.4,1.4),'A5':('iowa_Violin.arco.ff.sulA.A5',.4,1.4)}
HZ={'D2b':73.416,'D2':73.416,'A2':110,'D3':146.832,'A3':220,'D4':293.665,'F4s':369.994,'A4':440,'E5':659.255,'A5':880};_t={}
def tune(n):
    """how far the recorded note is from concert pitch, as a speed"""
    if n not in _t:
        f,a,b=NOTE[n];x=load(f)[int(a*SR):int(b*SR)];N=1<<20;M=np.abs(np.fft.rfft(x*np.hanning(len(x)),N));fr=np.fft.rfftfreq(N,1/SR);c=np.linspace(-210,210,841);best=[sum(np.log(M[int(HZ[n]*2**(q/1200)*h/fr[1])]+1e-6) for h in range(1,7)) for q in c];_t[n]=c[int(np.argmax(best))];print('tune',n,_t[n],'cents')
    return 2**(-_t[n]/1200)
def strings(n,length,pts,lp,db,v=4):
    """a small section from one bowed note: several copies, each a few cents apart and spread left to right"""
    f,a,b=NOTE[n];y=np.zeros((int(length*SR),2))
    for k in range(v):
        x=bed(f,a,b,length,tune(n)*2**(rng.uniform(-6,6)/1200),lp=lp,g=.5);th=(np.linspace(-.7,.7,v)[k]+1)*np.pi/4;y+=np.stack([x*np.cos(th),x*np.sin(th)],1)
    y*=env(len(y),pts)[:,None];return y/np.abs(y).max()*10**(db/20)
def ring(f0,length,db,strike,dec=2.6):
    """a tuned bell of metal: a real strike's first moment driving resonances on a note"""
    t=np.arange(int(length*SR))/SR;y=np.zeros((len(t),2))
    for m,(r,a,d) in enumerate([(1,1,1),(2.003,.6,.7),(3.01,.34,.45),(4.22,.16,.3),(5.43,.09,.2)]):
        for c in (0,1):y[:,c]+=a*np.sin(2*np.pi*f0*r*(1+(c-.5)*.0011)*t+m)*10**(-3*t/(dec*d))*(1-np.exp(-t/.004))
    y/=np.abs(y).max();return y*10**(db/20)
def small(x,target):
    """adds overtones of the deep part (200 to 1800 Hz) until that band sits `target` dB under the peak, so the weight survives laptop speakers"""
    y=np.zeros_like(x);b=lambda v:filt(v,lp=1800,hp=220);x=x/np.abs(x).max()
    for c in (0,1):
        l=filt(x[:,c],lp=260,hp=45);e=np.sqrt(filt(l**2,lp=12).clip(1e-9));y[:,c]=b(np.tanh(2.2*l/e.clip(.01)+.6)*e)
    n=int(.4*SR);w=lambda v:max(np.sqrt(np.mean(v[i:i+n]**2)) for i in range(0,max(1,len(v)-n),n//2));have,want=w(np.stack([b(x[:,c]) for c in (0,1)],1)),10**(target/20)
    return x+y*np.sqrt(max(0,want**2-have**2))/(w(y)+1e-9)
S={}
def firm(x,d=2.6):
    """the heaviest hit: squeezed so it is fuller without being taller, then given its echo"""
    return np.tanh(d*x/np.abs(x).max())
def put(ch,name,x,peak,mid=None):
    if mid:x=small(x,mid)
    S[ch,name]=x/np.abs(x).max()*10**(peak/20);return
bolt=lambda at,l=.6,**k:hitclip('162069',at,l,**k)
def door(ch):
    D=ch=='deep';H,wet=(HALL,.55) if D else (ROOM,.38);top=1500 if D else None;k=-5 if D else 0   # deep: the same machinery, duller and further off
    V=lambda x,w=wet:verb(x,H,w)
    put(ch,'lights-out',V(mix(2.6,(hitclip('406197',.3,1.2,rate=.8,lp=900,db=0),0),(fade(bed('614461',20,60,2.2,lp=700,db=-10),.01,.1)*env(int(2.2*SR),[(0,1),(.25,.8),(1.3,0),(2.2,0)]),0))),-11+k)
    for i,(at,r) in enumerate([(26.18,1),(26.18,.9),(26.18,.78)]):put(ch,f'line-{i+1}',V(mix(1.2,(bolt(at,.25,rate=r,lp=top or 5000,db=0),0,[-.5,.5,0][i]))),-20+k/2)
    # each ring: a grinding turn that lasts until its lock cuts it off; each lock lower and heavier than the last
    for i in range(3):
        g=mix(3,(bed('844329',4.6,8.6,3,rate=[.9,.78,.66][i],lp=900 if D else 2600,hp=70,db=-3),0,-.15),(bed('545544',8.6,13,3,rate=[1,.85,.7][i],lp=700 if D else 1800,hp=90,db=-6),0,.2))
        put(ch,f'turn-{i+1}',V(g*env(len(g),[(0,0),(.18,.8),(.7,1),(3,1)])[:,None],wet*.6),[-17,-16,-15][i]+k)
        m=mix([2.6,2.9,3.4][i] + (1.6 if D else 0),(bolt([16.36,10.32,5.30][i],.7,rate=[1,.9,.8][i],lp=top or 7000,db=-2),0,.1),(hitclip('805645',[2.6,7.96,2.6][i],.5,rate=[1,.85,.72][i],lp=top or 7000,db=-5),.012,-.2),
          (clip('697750',.05,2.2,rate=[1.05,.88,.7][i],lp=top or 5000,o=.6,db=-4),.004),(hitclip('155576',.46,1.6,rate=[1.25,1.05,.85][i],o=1.2,db=[-7,-5,-3][i]),.002))
        m=V(m)
        if D:
            m=m/np.abs(m).max()*.8;f=[146.83,220,293.66][i];L=len(m)/SR
            m+=ring(f,L,-6,None,3.4)+ring(f/2,L,-9,None,2.6);m=m*env(len(m),[(0,1),(L-.8,1),(L,0)])[:,None]
        put(ch,f'lock-{i+1}',m,[-7.5,-6,-4.5][i]+(k*.5),-16)
    put(ch,'bars',V(mix(2.4,(clip('131302',.18,1.2,rate=.62,lp=1800 if D else 5200,i=.03,o=.5,db=-13),.02),(clip('162069',12.45,13.7,rate=.85,lp=top or 5000,o=.3,db=-4),0,-.5),(clip('162069',16.3,17.3,rate=.8,lp=top or 5000,o=.3,db=-2),.27,.5),(hitclip('155576',.46,1,o=.8,db=-6),.3))),-9+k*.6)
    put(ch,'dark',V(mix(.5,(hitclip('406197',.3,.5,rate=.9,lp=1100,db=0),0)),.12)*env(int(.5*SR),[(0,1),(.14,.7),(.34,0),(.5,0)])[:,None],-13+k)
    groan=lambda a,b,r,db,lp:clip('496836',a,b,rate=r,lp=lp,hp=60,i=.12,o=.5,db=db)
    put(ch,'crack',V(mix(3,(clip('697750',.05,2,rate=.62,lp=top or 4500,o=.8,db=-1),0),(hitclip('155576',25.24,1.6,rate=.8,o=1.2,db=-2),0),(groan(2,3.1,.72,-9,800 if D else 2200),.1,.15),(clip('578491',5.6,6.5,rate=.8,hp=40,i=.02,o=.4,db=-7),.03))),-4.5+k*.6,-15)
    put(ch,'heave',V(mix(3.6,(hitclip('155576',.46,1.8,rate=.68,o=1.3,db=-1),0),(groan(3.9,6.4,.58,-5,700 if D else 1900),.02,-.15),(groan(1.9,4,.8,-12,900 if D else 2600),.25,.3),(clip('578491',8.6,10.3,rate=.72,hp=35,i=.05,o=.7,db=-3),.04))),-4+k*.6,-15)
    n=int(9*SR);bedp=[(0,0),(.35,.55),(1.4,1),(9,1)]
    r=mix(9,(bed('578491',4,13,9,rate=.72,hp=35,g=.9,db=-3),0,-.3),(bed('844329',4.6,9,9,rate=.55,lp=700 if D else 1700,hp=60,g=.7,db=-7),0,.3),(bed('693568',5,20,9,rate=.7,lp=420,hp=35,g=1.1,db=-5),0),(bed('545544',8.6,13,9,rate=.6,lp=800 if D else 2400,hp=200,g=.6,db=-11),0,.1))
    r*=env(n,bedp)[:,None]
    if D:r=r/np.abs(r).max()*.75+sum(strings(x,9,[(0,0),(1,.35),(3.2,1),(9,1)],900,d) for x,d in [('D2b',-9),('D2',-9),('A2',-11)])
    put(ch,'roll',V(r,wet*.5),(-12 if D else -14),-15)
    put(ch,'land',V(firm(mix(6.5 if D else 4.2,(clip('653294',0,3,rate=.9,o=1.5,db=0),0),(hitclip('406197',.3,1.4,rate=.62,lp=top or 4000,db=-4),0,-.7),(hitclip('406197',.3,1.4,rate=.58,lp=top or 4000,db=-4),.045,.7),(hitclip('155576',.46,2.4,rate=.75,o=2,db=-3),.02),(clip('697750',.05,2.6,rate=.5,lp=1300,o=1.2,db=-8),.01),(hitclip('438732',3.56,.6,rate=.7,lp=top or 3500,db=-14),.33,.5))),.5),-3+k*.5,-13)
    hum=bed('614461',20,60,6,lp=1100,g=1.2)*env(int(6*SR),[(0,0),(1.6,1),(3,.8),(6,0)])
    put(ch,'lamps',V(mix(6,(hum*.5,0),(bolt(26.18,.25,rate=.9,lp=3000,db=-3),.0,-.5),(bolt(26.18,.25,rate=.8,lp=3000,db=-5),.5,.5))),-22)
for c in ('iron','deep'):door(c)
# deep only: the chord. Music, not the sound of the galaxy. It gathers from the bottom up as the arm lights; the flare is the whole of it, then a long fall.
L=6;V=[('D2',0,-9),('A2',0,-9),('D3',.1,-6),('A3',.45,-6),('D4',.9,-7),('F4s',1.3,-8),('A4',1.65,-9),('E5',1.95,-13)]
a=sum(strings(n,L,[(0,0),(t,0),(t+1.1,.75),(2.6,1),(L,1)],2200,d) for n,t,d in V);put('deep','arm',verb(a,HALL,.5,.8),-9)
L=8;f=sum(strings(n,L,[(0,0),(.16,.8),(.5,1),(1.3,.85),(4.2,.2),(6,0),(L,0)],3200,d,5) for n,_,d in V+[('D2b',0,-8),('A5',0,-17)])
t=clip('iowa_40tamtam.bow',2.6,13,lp=3000,i=.5,o=6,db=-20);f=verb(f+mix(L,(t,0))*10**(-4/20),HALL,.7,.8)*env(int(L*SR),[(0,1),(6,1),(8,0)])[:,None];put('deep','flare',f,-5)
for (c,n),x in S.items():
    os.makedirs(f'{OUT}/{c}',exist_ok=True);n_=len(x);e=int(.03*SR);x[-e:]*=np.linspace(1,0,e)[:,None]
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','libmp3lame','-b:a','112k',f'{OUT}/{c}/{n}.mp3'],input=x.astype(np.float32).tobytes(),check=True)
    print(c,n,f'{n_/SR:.1f}s')
