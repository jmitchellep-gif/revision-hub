# Launch flight model (29 Dec; fuel per star 1 Jan 2027): the same physics as mockups/lightkeeper/flight.js, which is what students see. Masses and thrusts are guesses for the version shown.
import math,sys
GM=3.986e14; Re=6371e3; g0=9.81
FB=[0,0.0004,0.001,0.004,0.021,0.05,0.093,0.35,0.62,1]; FSH=[0]*10+[0.17,0.26,0.5,0.67,0.83,1]; HOME=0.3
# 1 star (engines stop on the pad) and 2 (a hop lower than the tower) are drawn in flight.js, not flown here
def run(n,Pay=50e3,Ts=15e6,Tb=80e6,Ds=120e3,Pb=3650e3,Ps=1550e3,Db=290e3,Ib=345,Is=375,dt=0.5,P1=50e3):
    # how full each tank is after n stars (John, 1 Jan 2027: booster over stars 1 to 9, ship over 10 to 15); the same table as FB and FSH in flight.js
    fb=1 if n>=9 else FB[n]; fs=0 if n<=9 else FSH[n]; pb=fb*Pb; ps=fs*Ps
    home=fb>=HOME; res=min(0.07*Pb,0.25*pb) if home else 0; left=pb-res; sl=ps   # a booster too empty to come home keeps nothing back
    th=0;r=Re;vr=0;vt=0;m=Db+pb+Ds+Pay+ps;t=0;ph='b1';maxh=0;ev=[];burns=0
    def orb():
        E=(vr*vr+vt*vt)/2-GM/r;hv=r*vt
        if E>=0: return E,None,None
        a=-GM/(2*E);e=math.sqrt(max(0,1+2*E*hv*hv/GM**2));return E,a*(1-e)-Re,a*(1+e)-Re
    th_orb=None
    while t<40000:
        h=r-Re;maxh=max(maxh,h);g=GM/r**2;v=math.hypot(vr,vt)
        rho=1.225*math.exp(-max(h,0)/8500);D=0.5*rho*v*v*0.5*63.6
        ar=-g+vt*vt/r-(D/m*vr/v if v>0 else 0);at=-vr*vt/r-(D/m*vt/v if v>0 else 0)
        T=0;u=0
        if ph=='b1':
            T=Tb;u=min(left,T/(Ib*g0)*dt);left-=u
            p=math.radians(88*min(1,(max(h,0)/80e3)**0.55));er,et=math.cos(p),math.sin(p)
            if left<=0 and not home: ph='coast'; ev.append(('out0',t,h))
            elif left<=0:
                m-=Db+res; ev.append(('stage',t,h)); ph='s1' if sl>0 else 'coast'
        elif ph=='s1':
            T=Ts;u=min(sl,T/(Is*g0)*dt);sl-=u
            vrd=(190e3-h)/90;an=(vrd-vr)/15+g-vt*vt/r;s=max(-0.6,min(0.95,an/(T/m)));er,et=s,math.sqrt(1-s*s)
            E,per,apo=orb()
            if per is not None and per>P1: ph='c1';ev.append(('seco1',t,h,per,apo,sl))
            elif sl<=0: ph='coast';ev.append(('out1',t,h))
        elif ph=='c1':  # coast to apogee
            if vr<=0: ph='s2';ev.append(('relight',t,h))
        elif ph=='s2':  # prograde until perigee>180 km
            T=Ts;u=min(sl,T/(Is*g0)*dt);sl-=u;er,et=vr/v,vt/v
            E,per,apo=orb()
            if per is not None and per>180e3: ph='orbit';th_orb=th;ev.append(('orbit',t,h,per,apo,sl))
            elif sl<=0: ph='coast';ev.append(('out2',t,h))
        elif ph=='orbit':
            # coast to next perigee, after at least half an orbit
            # as flight.js: 12 stays in orbit; 13 and up relight at the lowest point (15's burn is given the push to escape there, not here)
            if n>=13 and th-th_orb>math.pi/2 and vr>=0 and sl>0: ph='s3';ev.append(('relight2',t,h,sl))
            if n<13 and th-th_orb>2*math.pi: return n,'orbit',ev,orb()
        elif ph=='s3':
            T=Ts;u=min(sl,T/(Is*g0)*dt);sl-=u;er,et=vr/v,vt/v
            if sl<=0:
                E,per,apo=orb()
                if E>=0: return n,'escape',ev,(E,math.sqrt(2*E))
                return n,'ellipse',ev,(E,per,apo)
        m-=u
        if T: ar+=T/m*er;at+=T/m*et
        vr+=ar*dt;vt+=at*dt;r+=vr*dt;th+=vt/r*dt;t+=dt
        if ph=='coast' and r-Re<0 and t>10: return n,'fall',ev,(maxh/1e3,th*Re/1e3,t/60)
    return n,'timeout',ev,None
if __name__=='__main__':
    kw=eval('dict('+(sys.argv[1] if len(sys.argv)>1 else '')+')')
    for n in range(3,16):
        n_,o,ev,x=run(n,**kw)
        def f(z): return tuple(round(a/1e3) if isinstance(a,float) and abs(a)>2000 else (round(a,1) if isinstance(a,float) else a) for a in z) if z else z
        print(n,o,f(x),[f(e) for e in ev if e[0]!='stage'])
