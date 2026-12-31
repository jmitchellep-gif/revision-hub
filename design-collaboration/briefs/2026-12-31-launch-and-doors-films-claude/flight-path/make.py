"""Flight path for the launch film: a simplified computer model, fitted to published flight times. Python + numpy only.
x = distance towards orbit (m), h = height of the ENGINE END above its lift-off position (m), lean = degrees from upright, + = towards orbit.
Masses, thrusts and drag are our estimates. SpaceX's own figures for them aren't public in full."""
import math,csv,sys,os
import numpy as np
HERE=os.path.dirname(os.path.abspath(__file__));dt=.05;G0=9.81;RE=6.371e6
g=lambda h:G0*(RE/(RE+h))**2
rho=lambda h:1.225*math.exp(-max(h,0)/7600)
lerp=lambda a,b,q:a+(b-a)*min(1,max(0,q))
sm=lambda q:(lambda q:q*q*(3-2*q))(min(1,max(0,q)))
STAGE=140.;MECO=138.
def ascent(thr,kick):
    x=h=vx=vh=0;m=5.45e6;t=0;R=[]
    while t<STAGE-1e-9:
        v=math.hypot(vx,vh)
        # straight up for 11 s, then a very small lean, then the body follows its own direction of travel
        if t<11:a=0
        elif t<30:a=kick*sm((t-11)/19)
        else:a=math.degrees(math.atan2(vx,vh))
        T=80e6*thr*(.78 if 48<t<68 else 1)
        if t>105:T=min(T,m*G0*3.2)
        if t>MECO:T=80e6*3/33*.6
        D=.5*rho(h)*v*v*.45*63.6
        ax=T/m*math.sin(math.radians(a))-(D/m*vx/v if v else 0);ah=T/m*math.cos(math.radians(a))-g(h)+vx*vx/RE-(D/m*vh/v if v else 0)
        R.append((t,x,h,v,a,33 if t<MECO else 3,'climb' if t<MECO else 'middle engines only'))
        vx+=ax*dt;vh+=ah*dt;x+=vx*dt;h+=vh*dt;m-=T/(345*G0)*dt;t+=dt
    return R,(x,h,vx,vh)
LEAN=4600.
def fit():
    from itertools import product
    p=np.array([.85,3.]);tgt=np.array([65e3,LEAN])
    f=lambda p:(lambda s:np.array([s[1],math.degrees(math.atan2(s[2],s[3]))*100]))(ascent(*p)[1])-tgt
    for _ in range(25):
        F=f(p);J=np.column_stack([(f(p+np.eye(2)[i]*[.002,.02][i])-F)/[.002,.02][i] for i in (0,1)])
        s=np.linalg.solve(J,F);s=np.clip(s,[-.05,-.5],[.05,.5]);p=p-s
        if abs(F[0])<20 and abs(F[1])<1:break
    return p,F
FLIP0=140.8;BB0=145.;IGN_H=1300.
def booster(s,bb_dur,xaim=250.,acc=None,bba=-95.,cd=.85):
    x,h,vx,vh=s;t=STAGE;R=[];a0=math.degrees(math.atan2(vx,vh));m=510e3
    phase='b'
    while h>IGN_H or vh>0:
        v=math.hypot(vx,vh);n=0;ax=0;ah=-g(h)+vx*vx/RE;p='falling, engines off'
        if t<BB0+bb_dur:
            # nose goes up and over; slow start, quick middle, soft stop
            a=lerp(a0,bba,sm((t-FLIP0)/9.));n=3;p='turning round'
            T=80e6*3/33*.6
            if t>=BB0:n=13;p='boostback burn';T=80e6*13/33*lerp(0,acc,(t-BB0)/1.5)
            ax+=T/m*math.sin(math.radians(a));ah+=T/m*math.cos(math.radians(a));m-=T/(345*G0)*dt
        else:
            tt=t-(BB0+bb_dur);a=lerp(bba,10,sm(tt/80))  # slow turn to engines-down while coasting over the top
            
            if vh<-50:a=lerp(a,-math.degrees(math.atan2(vx,-vh)),sm((tt-90)/60))
        D=.5*rho(h)*v*v*cd*(1+.45*sm((v-300)/80))*63.6
        if v:ax-=D/m*vx/v;ah-=D/m*vh/v
        R.append((t,x,h,v,a,n,p));vx+=ax*dt;vh+=ah*dt;x+=vx*dt;h+=vh*dt;t+=dt
        if t>600:break
    return R,(x,h,vx,vh,m,a,t)
TS=22.;NS=6;AIM=212.  # out over the sea at ignition; the sideways movement fades away through the burn
CATCH=61.  # engine end 72 m above the water, 61 m above where it started on the 11 m stand
def landing(e):
    """Landing burn: a smooth path from ignition to the catch, 25 s, matching speed at the start and stopping at the end."""
    x0,h0,vx0,vh0,m,a0,t0=e;R=[];n=int(25/dt)
    # height: hard braking on 13 engines for 6.5 s, then 3 engines
    t1=6.5;v1=-26.;T=25.
    k=(vh0-v1)
    # speed curve through (0,vh0),(t1,v1),(T,0) scaled so the height is right
    def vel(t,q):
        if t<t1:return v1+k*(1-t/t1)**q
        return v1*(1-(t-t1)/(T-t1))**w
    # choose w so that the last part covers what is left
    q=1.35;d1=-(v1*t1+k*t1/(q+1));rem=h0-CATCH-d1
    global W;w=-v1*(T-t1)/rem-1;W=(q,w,rem)
    h=h0;x=x0
    for i in range(n+1):
        t=i*dt;vh=vel(t,q)
        # sideways: one smooth glide in from the sea, fastest at the start and finished before the arms close
        u=min(1,t/TS);x=x0*(1-u)**(NS+1);dx=-x0*(NS+1)/TS*(1-u)**NS
        ax=x0*(NS+1)*NS/TS**2*(1-u)**(NS-1)
        ah=(vel(min(T,t+.05),q)-vel(max(0,t-.05),q))/.1
        want=math.degrees(math.atan2(ax,max(3,ah)+G0));lean=want if i==0 else pl+(want-pl)*dt/.8  # leans the way it has to push, never snaps
        if i==0:lean=a0
        pl=lean
        R.append((t0+t,x,h,math.hypot(vh,dx),lean,13 if t<t1 else 3,'landing burn'))
        h+=vel(t+dt/2,q)*dt if t<T-dt/2 else 0
    return R
def allrows():
    p,F=fit();A,s=ascent(*p)
    # boostback thrust, its angle, and drag are fitted so that it comes back to the pad, on time, at the right speed
    bb=36.;q=np.array([.55,-95.,.85]);step=np.array([.002,.3,.01])
    f=lambda q:(lambda e:np.array([(e[0]-AIM)/100,e[6]-364,(math.hypot(e[2],e[3])-347)/5]))(booster(s,bb,acc=q[0],bba=q[1],cd=q[2])[1])
    for _ in range(40):
        F=f(q);J=np.column_stack([(f(q+np.eye(3)[k]*step[k])-F)/step[k] for k in range(3)])
        q=q-np.clip(np.linalg.solve(J,F),[-.03,-3,-.1],[.03,3,.1])
        if abs(F).max()<.05:break
    B,e=booster(s,bb,acc=q[0],bba=q[1],cd=q[2]);L=landing(e)
    info=dict(throttle=p[0],kick=p[1],stage=s,boostback=q,resid=F,ign=e,W=W,catch_t=L[-1][0],max_h=max(r[2] for r in B))
    return A,B,L,info
if __name__=='__main__':
    A,B,L,i=allrows();print(i)
    for name,rows in (('stack-climb.csv',A),('booster-return.csv',B+L)):
        with open(os.path.join(HERE,name),'w',newline='') as f:
            w=csv.writer(f);w.writerow('seconds_after_liftoff metres_towards_orbit metres_up speed_kmh lean_degrees engines_lit what'.split())
            for j,r in enumerate(rows):
                fine=r[-1] in('landing burn','turning round') or r[0]<20
                if j%(5 if fine else 20)==0 or j==len(rows)-1:w.writerow([f'{r[0]:.2f}',f'{r[1]:.1f}',f'{r[2]:.1f}',f'{r[3]*3.6:.0f}',f'{r[4]:.1f}',r[5],r[6]])
    for rows in(A,B,L):
        for r in rows[::200 if rows is not L else 40]:print('%.1f x%.0f h%.0f v%.0f lean%.1f n%d %s'%(r[0],r[1],r[2],r[3]*3.6,r[4],r[5],r[6]))
