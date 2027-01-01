"""Flight path for the launch film, built from readings of a real flight (Starship Flight 16, 21 Dec 2026). Python + numpy only.
The speeds and heights in CLIMB and FALL were read off the broadcast's own display. Everything between them, and every distance, is worked out from them.
towards = distance towards orbit (m), up = height of the ENGINE END above where it started (m), lean = degrees from upright, + = towards orbit.
Times are the mission clock. The rocket starts to move about 2 s after the clock reaches zero."""
import math,csv,os
import numpy as np
HERE=os.path.dirname(os.path.abspath(__file__));RE=6.371e6
# mission clock (s), speed (km/h), height (km) as shown
CLIMB=[(2,1,.1),(4,19,.1),(6,48,.1),(8,81,.1),(10,115,.2),(12,150,.2),(14,186,.3),(17,241,.4),(20,300,.6),(25,402,1.1),(30,513,1.6),(35,635,2.3),(40,767,3.2),(45,915,4.2),(50,1078,5.4),(55,1244,6.8),(60,1420,8.3),(65,1580,10.),(70,1771,11.8),(75,2003,13.8),(79,2229,15.8),(85,2521,17.9),(90,2825,20.7),(95,3138,23.4),(100,3473,26.3),(105,3812,29.4),(110,4160,32.8),(115,4511,36.4),(120,4861,40.1),(125,5215,44.1),(130,5519,48.3),(133,5617,50.7),(135,5684,52.5),(136,5717,53.3),(137,5750,54.2),(138,5782,55.),(139,5808,55.8)]
FALL=[(193,1857,86.4),(196,1813,87.1),(199,1774,87.8),(204,1720,88.7),(209,1683,89.3),(214,1661,89.7),(219,1657,89.8),(224,1670,89.8),(229,1701,89.4),(234,1748,88.9),(239,1810,88.1),(249,1973,85.8),(254,2070,84.3),(264,2292,80.6),(269,2416,78.3),(284,2810,70.2),(294,3095,63.6),(299,3242,60.),(309,3541,51.9),(314,3690,47.5),(324,3932,39.1),(329,4091,33.3),(334,4150,27.8),(339,4070,22.5),(343,3784,18.3),(345,3571,16.4)]
TURN=[(140,None),(143,None),(144,35),(145,14),(146,-10),(147,-37),(148,-60),(149,-80),(150,-89),(151,-93),(152,-96),(188,-96)]  # read off the small rocket on the display
LAND_UP=[(380,250,-40),(383,160,-24),(385,118,-18),(387,88,-11),(389,72,0)]  # above the water, judged from the picture against the tower
LAND_OUT=[(373,150),(380,62),(383,38),(385,20),(387,6),(388.3,0),(389,0)]
LAND_LEAN=[(373,6),(378,0),(380,-0.),(382,4),(383,8),(384,10),(385,10),(386,9),(387,7),(388,3),(389,0)]
IGN=366.5;dt=.05
def pch(x,y,q,slopes=None):
    x=np.array(x,float);y=np.array(y,float);h=np.diff(x);d=np.diff(y)/h;m=np.zeros(len(x))
    if slopes is not None:m=np.array(slopes,float)
    else:
        for i in range(1,len(x)-1):
            if d[i-1]*d[i]>0:w1=2*h[i]+h[i-1];w2=h[i]+2*h[i-1];m[i]=(w1+w2)/(w1/d[i-1]+w2/d[i])
        m[0],m[-1]=d[0],d[-1]
    i=np.clip(np.searchsorted(x,q,side='right')-1,0,len(h)-1);u=(q-x[i])/h[i]
    return (1+2*u)*(1-u)**2*y[i]+u*(1-u)**2*h[i]*m[i]+u*u*(3-2*u)*y[i+1]+u*u*(u-1)*h[i]*m[i+1]
cum=lambda f:np.concatenate([[0],np.cumsum((f[1:]+f[:-1])/2*dt)])
def solve(f,p,n=30):
    for _ in range(n):
        r=f(p);J=np.column_stack([(f(p+e)-r)/1e-3 for e in np.eye(len(p))*1e-3]);p=p-np.linalg.lstsq(J,r,rcond=None)[0]*.7
    return p,f(p)
def climb():
    d=np.array(CLIMB);t=np.arange(0,140+dt/2,dt);v=pch(np.r_[0,1.9,d[:,0],140],np.r_[0,0,d[:,1],5822]/3.6,t)
    K=[25,30,40,50,60,80,100,120,140];SEEN=np.array([4,8,16,23,28,38,45,50,55.])   # lean judged from the small rocket on the display
    def path(p):
        a=np.radians(pch([0,20]+K,np.r_[0,0,p[:-1]],t));up=cum(v*np.cos(a));return a,up,cum(v*np.sin(a)/(1+up/RE))
    def res(p):   # the height display lags the speed display a little; the lag is fitted
        a,up,_=path(p);r=np.interp(d[:,0]-p[-1],t,up)/1e3+.08-d[:,2];return np.r_[r,.02*(p[:-1]-SEEN)]
    p,r=solve(res,np.r_[SEEN,.8]);a,up,x=path(p);print('climb: worst height error km',abs(r[:len(d)]).max(),'lean',p[:-1],'lag s',p[-1])
    return t,v,np.degrees(a),up,x
def fall():
    """backwards from the tower: speeds are known, the steepness is fitted so that the heights match"""
    d=np.array(FALL);t=np.arange(188,IGN+dt/2,dt)
    v=pch(np.r_[188,d[:,0],355,IGN],np.r_[1950,d[:,1],2360,1440]/3.6,t)
    K=[188,200,219,235,250,270,290,310,330,345,IGN]
    def path(p):
        s=np.radians(pch(K,np.r_[p[:-1],82],t));vh=-v*np.sin(s);return s,p[-1]*1e3+cum(vh)
    def res(p):s,h=path(p);return np.r_[np.interp(d[:,0],t,h)/1e3-d[:,2],.002*np.diff(np.diff(p[:-1]))]
    p,r=solve(res,np.array([-32,-20,0,20,35,50,60,68,73,78,85.]));s,h=path(p)
    print('return: worst height error km',abs(r[:len(d)]).max(),'steepness',p,'height at ignition',h[-1])
    vx=-v*np.cos(s);x=cum(vx);x=x-x[-1]+420;return t,v,s,h,x,vx,-v*np.sin(s)
def rows():
    t,v,a,up,x=climb();R=[]
    eng=lambda q:33 if q<138 else 13 if q<139 else 5
    for i in range(len(t)):R.append((t[i],x[i],up[i],v[i]*3.6,a[i],eng(t[i]) ,'on the stand' if t[i]<2 else 'climb' if t[i]<138 else 'most engines stop'))
    A=R
    ft,fv,fs,fh,fx,fvx,fvh=fall();off=0
    # turn and boostback: smooth join between the two measured parts
    a0=math.radians(a[-1]);vx0,vh0=v[-1]*math.sin(a0),v[-1]*math.cos(a0)
    tt=np.arange(140,188+dt/2,dt);t1=147.;c=tt<=t1
    xc=x[-1]+vx0*(tt-140);hc=up[-1]+vh0*(tt-140)-.5*9.6*(tt-140)**2;h1=up[-1]+vh0*7-.5*9.6*49;vh1=vh0-9.6*7;x1=x[-1]+vx0*7
    L=188-t1;u=np.clip((tt-t1)/L,0,1)
    # sideways push: strongest on 33 engines, then 13, then 3 (seen on the display)
    push=np.interp(tt,[147,148.5,157,160,170,172,183,184],[0,33,33,13,13,3,3,0]);push[tt>184]=0;W=cum(push);vx=vx0+(fvx[0]-vx0)*W/W[-1];xb=x[-1]+cum(vx)
    hb=pch([t1,188],[h1,fh[0]],tt,[vh1,fvh[0]]);h=np.where(c,hc,hb)
    print('join: distance from the climb side',xb[-1],'from the tower side',fx[0],'difference',xb[-1]-fx[0],'thrust m/s2 on 33',(vx0-fvx[0])*33/W[-1],'vh',vh1,fvh[0],'mean needed',(fh[0]-h1)/L)
    shift=(xb[-1]-fx[0])
    B=[];ld=pch([k for k,_ in TURN],[a[-1],a[-1]]+[z for _,z in TURN[2:]],tt)
    sp=np.hypot(vx,np.gradient(h,dt))*3.6
    e2=lambda q:5 if q<146.8 else 13 if q<147.9 else 33 if q<158 else 13 if q<171 else 3 if q<184 else 0
    for i in range(len(tt)):
        q=tt[i];B.append((q,xb[i],h[i],sp[i],ld[i],e2(q),'stages part, turning round' if q<148 else 'boostback burn' if q<184 else 'falling, engines off'))
    fade=np.clip((IGN-ft)/(IGN-188),0,1);fx2=fx+shift*fade
    trav=np.degrees(np.arctan2(-fvx,-fvh))
    # the slow turn back: 205 to 232 s read from the tilt of the horizon in the booster's own camera (about 1 degree a second);
    # 290 s from the ground camera, which then looks almost straight up at the engines. No swing past. The rest is judged by eye.
    KT=[(188,-96),(196,-91),(205.5,-79),(217.5,-66),(231.5,-54),(290,23),(330,18),(IGN,trav[-1])]
    nl=pch([k for k,_ in KT],[z for _,z in KT],ft)
    for i in range(1,len(ft)):B.append((ft[i],fx2[i],fh[i],fv[i]*3.6,nl[i],0,'falling, engines off'))
    # landing
    q=np.arange(IGN+dt,389+dt/2,dt);v0=400;hi=fh[-1]+11;h2=hi-6.5*(v0+115)/2
    H=pch([IGN,373]+[k[0] for k in LAND_UP],[hi,h2]+[k[1] for k in LAND_UP],q,[-v0,-115]+[k[2] for k in LAND_UP])
    X=pch([IGN]+[k[0] for k in LAND_OUT],[420]+[k[1] for k in LAND_OUT],q);N=pch([IGN]+[k[0] for k in LAND_LEAN],[trav[-1]]+[k[1] for k in LAND_LEAN],q)
    S=np.hypot(np.gradient(H,dt),np.gradient(X,dt))*3.6;print('landing: 13-engine part ends at',h2)
    C=[(q[i],X[i],H[i]-11,S[i],N[i],13 if q[i]<373.3 else 5 if q[i]<388 else 3 if q[i]<388.9 else 0,'landing burn' if q[i]<388.9 else 'caught') for i in range(len(q))]
    return A,B+C
if __name__=='__main__':
    A,B=rows()
    for name,R in (('stack-climb.csv',A),('booster-return.csv',B)):
        with open(os.path.join(HERE,name),'w',newline='') as f:
            w=csv.writer(f);w.writerow('mission_clock_seconds metres_towards_orbit metres_up speed_kmh lean_degrees engines_lit what'.split())
            for j,r in enumerate(R):
                fine=r[0]<20 or 137<r[0]<153 or r[0]>366
                if j%(5 if fine else 20)==0 or j==len(R)-1:w.writerow([f'{r[0]:.2f}',f'{r[1]:.1f}',f'{r[2]:.1f}',f'{r[3]:.0f}',f'{r[4]:.1f}',r[5],r[6]])
    for R in(A,B):
        for r in R[::200]:print('%.1f x%.0f h%.0f v%.0f lean%.1f n%d %s'%r)
    for r in B[-460::40]:print('%.1f x%.0f h%.0f v%.0f lean%.1f n%d %s'%r)
