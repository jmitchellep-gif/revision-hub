"""Two tables: where the ship would land if its engines stopped (shot 7), and a path through the planets (shot 9). numpy only."""
import math,csv,os
import numpy as np
HERE=os.path.dirname(os.path.abspath(__file__))
GM=3.986004e14;RE=6.371e6;R0=RE+275e3
def round_angle(v):
    "degrees round the Earth from the ship to the landing point, moving level at 275 km with speed v (m/s), no air; 360 = orbit"
    e=1-R0*v*v/GM  # the ship is at the far point of the ellipse
    if e<=0:return 360.
    a=R0/(1+e);p=a*(1-e*e);c=(p/RE-1)/e
    if c>1:return 360.
    return math.degrees(math.pi-math.acos(c))
def speed_for(deg):
    lo,hi=100.,math.sqrt(GM/R0)
    for _ in range(80):
        m=(lo+hi)/2
        if round_angle(m)<deg:lo=m
        else:hi=m
    return lo
def orbit_table():
    top=max(round_angle(v) for v in np.linspace(7000,math.sqrt(GM/R0),20001) if round_angle(v)<360)
    keys=[(0,6),(2,9),(4,16),(6,32),(8,75),(10,top)]
    from bisect import bisect
    rows=[]
    ts=np.array([k[0] for k in keys]);ds=np.log([k[1] for k in keys])
    # smooth monotone curve through the keys
    h=np.diff(ts);sl=np.diff(ds)/h;m=np.r_[sl[0],[2*a*b/(a+b) for a,b in zip(sl[:-1],sl[1:])],sl[-1]]
    for t in np.arange(0,10.01,.25):
        i=min(len(h)-1,bisect(ts,t)-1);u=(t-ts[i])/h[i]
        y=(1+2*u)*(1-u)**2*ds[i]+u*(1-u)**2*h[i]*m[i]+u*u*(3-2*u)*ds[i+1]+u*u*(u-1)*h[i]*m[i+1]
        d=min(top,math.exp(y));v=speed_for(d);rows.append((t,round(d,1),round(v*3.6),'line ends at the Earth, %.0f km ahead'%(math.radians(d)*RE/1000)))
    # from here the line misses the Earth: its far side lifts off the ground until the loop is round
    for t in np.arange(10.25,12.01,.25):
        q=(t-10)/2;lift=275e3*q*q*(3-2*q);a=(R0+RE+lift)/2;v=math.sqrt(GM*(2/R0-1/a))
        rows.append((t,360,round(v*3.6),'complete loop, far side %.0f km above the ground'%(lift/1000)+('. Engines stop: orbit' if t==12 else '')))
    return rows,top
# ---- planets: a made-up small solar system with real gravity in it, so the path and the bend are right for the distances drawn
NAMES='Mercury Venus Earth Mars Jupiter Saturn Uranus Neptune'.split()
RAD=np.array([27,49,73,96,145,200,245,285.])   # drawing units from the Sun, evenly squeezed
SIZE=np.array([3,5,6,4,14,12,8,8.])            # drawn radius of each planet
MU=9000.;MJ=MU*.08                             # Jupiter's pull is exaggerated so that the bend can be seen
OM=np.sqrt(MU/RAD**3)                           # inner planets go faster, as in the real one
def fly(th0,speed,out,T=40,dt=.01,jup=True):
    pe=lambda t,k,p:RAD[k]*np.array([math.cos(p+OM[k]*t),math.sin(p+OM[k]*t)])
    e=pe(0,2,0);u=e/RAD[2];tan=np.array([-u[1],u[0]])
    r=e+u*8;v=tan*speed*math.cos(out)+u*speed*math.sin(out);P=[];t=0
    def acc(r,t):
        a=-MU*r/np.linalg.norm(r)**3
        if jup:
            d=r-pe(t,4,th0);a=a-MJ*d/(d@d+4)**1.5
        return a
    while t<T and np.linalg.norm(r)<420:
        P.append((t,*r,*v));k=acc(r,t);v=v+k*dt/2;r=r+v*dt;v=v+acc(r,t+dt)*dt/2;t+=dt
    return np.array(P)
SPEED,JUP0=13.,math.radians(64.5)               # chosen so the ship passes behind Jupiter, two Jupiter-widths from its centre
if __name__=='__main__':
    rows,top=orbit_table();print('last landing point before orbit',top)
    with open(os.path.join(HERE,'orbit-dotted-line.csv'),'w',newline='') as f:
        w=csv.writer(f);w.writerow('film_seconds degrees_round_to_landing_point ship_speed_kmh what'.split());w.writerows(rows)
    for r in rows[::4]:print(r)
    P=fly(JUP0,SPEED,.0,T=45,dt=.01);t=P[:,0]
    ph0=np.zeros(8);ph0[4]=JUP0
    pr=np.hypot(P[:,1],P[:,2]);pa=np.unwrap(np.arctan2(P[:,2],P[:,1]))
    clear={}
    for k in (0,1,3,5,6,7):   # put every other planet well away from the path when the ship crosses its circle
        c=np.linspace(0,2*np.pi,360,endpoint=False);D=[np.hypot(P[::10,1]-RAD[k]*np.cos(q+OM[k]*t[::10]),P[::10,2]-RAD[k]*np.sin(q+OM[k]*t[::10])).min() for q in c]
        prefer={0:2.2,1:4.0,3:5.2}.get(k)
        if prefer is None:
            i=np.searchsorted(pr,RAD[k]);prefer=pa[i]-OM[k]*t[i]+{5:-1.0,6:1.3,7:-1.6}[k]
        ok=[(abs((q-prefer+np.pi)%(2*np.pi)-np.pi),q,d) for q,d in zip(c,D) if d>SIZE[k]*3.3 or k==0]
        _,ph0[k],clear[NAMES[k]]=min(ok)
    print(clear)
    # clockwise = angles increase with y pointing down the screen
    with open(os.path.join(HERE,'planets-path.csv'),'w',newline='') as f:
        w=csv.writer(f);w.writerow(['time','ship_x','ship_y']+[n+a for n in NAMES for a in('_x','_y')])
        for i in range(0,len(t),10):
            row=[round(t[i],2),round(-P[i,1],2),round(-P[i,2],2)]   # turned half round so that the ship leaves to the right
            for k in range(8):q=ph0[k]+OM[k]*t[i];row+=[round(-RAD[k]*math.cos(q),2),round(-RAD[k]*math.sin(q),2)]
            w.writerow(row)
    far=np.hypot(*fly(JUP0,SPEED,.0,T=80,dt=.02,jup=False)[:,1:3].T).max();print('without Jupiter it only gets to',far,'and falls back; with it, reaches',pr[-1],'at',t[-1])
