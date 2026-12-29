import math
GM=3.986e14; Re=6371e3; g0=9.81
Pb,Db,Ps,Ds,Pay=3650e3,290e3,1550e3,120e3,50e3
Tb,Ib,Ts,Is=80e6,345,15e6,375
def run(n, dt=0.5, verbose=False):
    fb=min(1,n/10); fs=max(0,(n-10)/5); pb=fb*Pb; ps=fs*Ps; res=min(0.07*Pb,0.25*pb); left=pb-res; sl=ps
    th=0.0; r=Re; vr=0.0; vt=0.0   # polar: angle, radius, radial and tangential speed
    m=Db+pb+Ds+Pay+ps; t=0; st=1; maxh=0; ev={}
    while t<30000:
        h=r-Re; maxh=max(maxh,h); g=GM/r**2
        T=0; ax_r=-g+vt*vt/r; ax_t=-vr*vt/r
        v=math.hypot(vr,vt-0); rho=1.225*math.exp(-max(h,0)/8500); D=0.5*rho*v*v*0.5*63.6
        if v>0: ax_r-=D/m*vr/v; ax_t-=D/m*vt/v
        if st==1 and left>0:
            T=Tb; md=T/(Ib*g0); u=min(left,md*dt); left-=u
            pitch=math.radians(88*min(1,(max(h,0)/80e3)**0.55))  # from vertical
            er,et=math.cos(pitch),math.sin(pitch)
            if left<=0: st=2; ev['stage']=(t,h,vr,vt); 
        elif st==2 and sl>0:
            T=Ts; md=T/(Is*g0); u=min(sl,md*dt); sl-=u
            vr_des=(190e3-h)/90; a_need=(vr_des-vr)/15 + g - vt*vt/r
            s=max(-0.6,min(0.95,a_need/((T)/m)))
            er,et=s,math.sqrt(1-s*s)
            if sl<=0: st=3; ev['seco']=(t,h,vr,vt)
            v2=vr*vr+vt*vt; E=v2/2-GM/r; hv=r*vt
            if E<0:
                a_=-GM/(2*E); e_=math.sqrt(max(0,1+2*E*hv*hv/GM**2))
                if a_*(1-e_)-Re>180e3: st=3; ev['seco']=(t,h,vr,vt); ev['left']=sl
        else: u=0; er=et=0
        if st==2 and 'stage' in ev and ev.get('dropped') is None: m-=Db+res; ev['dropped']=1
        if T: m-=u
        a_r=ax_r+(T/m)*er if T else ax_r; a_t=ax_t+(T/m)*et if T else ax_t
        vr+=a_r*dt; vt+=a_t*dt; r+=vr*dt; th+=vt/r*dt; t+=dt
        if st>=2 and sl<=0 and 'seco' not in ev: st=3; ev['seco']=(t,h,vr,vt)
        if st==3:
            v2=vr*vr+vt*vt; E=v2/2-GM/r; hv=r*vt
            if E>=0: return n,'escape',ev
            a=-GM/(2*E); e=math.sqrt(max(0,1+2*E*hv*hv/GM**2)); per=a*(1-e)-Re; apo=a*(1+e)-Re
            if per>100e3:
                lf=ev.get('left',0); dv=Is*g0*math.log((Ds+Pay+lf)/(Ds+Pay)); return n,f'orbit {per/1e3:.0f} x {apo/1e3:.0f} km, fuel left {lf/1e3:.0f} t = {dv:.0f} m/s (escape needs ~3200)',ev
            st=4
        if h<0 and t>10: return n,f'falls back, top {maxh/1e3:.0f} km, lands {th*Re/1e3:.0f} km downrange at {t/60:.0f} min',ev
    return n,'timeout',ev
for n in range(1,16):
    n_,o,ev=run(n); s=ev.get('stage'); print(n,o,'| staging', s and f"{s[0]:.0f}s {s[1]/1e3:.0f}km {math.hypot(s[2],s[3]):.0f}m/s")
