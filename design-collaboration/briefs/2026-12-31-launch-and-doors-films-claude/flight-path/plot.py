import csv,math,sys
import numpy as np,matplotlib;matplotlib.use('Agg');import matplotlib.pyplot as plt
import os;D=os.path.dirname(os.path.abspath(__file__))+'/'
rd=lambda n:list(csv.DictReader(open(D+n)))
A,B=rd('stack-climb.csv'),rd('booster-return.csv')
f=lambda R,k:np.array([float(r[k]) for r in R]);X,H,T,L='metres_towards_orbit','metres_up','mission_clock_seconds','lean_degrees'
plt.rcParams.update({'font.size':13,'axes.spines.top':False,'axes.spines.right':False})
def body(ax,x,h,lean,s,c='k'):
    a=math.radians(lean);dx,dy=math.sin(a),math.cos(a);ax.annotate('',(x+dx*s,h+dy*s),(x,h),arrowprops=dict(arrowstyle='-|>',lw=4,color=c,shrinkA=0,shrinkB=0))
fig,ax=plt.subplots(1,2,figsize=(17,8.5),gridspec_kw=dict(width_ratios=[1.25,1]))
a=ax[0];a.plot(f(A,X)/1e3,f(A,H)/1e3,'k',lw=2,label='climb, both stages');a.plot(f(B,X)/1e3,f(B,H)/1e3,color='#0072B2',ls='--',lw=2,label='booster coming back')
at=lambda R,t:min(R,key=lambda r:abs(float(r[T])-t))
for R,t,txt,off in((A,60,'1:00',(3,-1)),(A,90,'1:30',(3,-3)),(A,120,'2:00',(3,-4)),(A,140,'2:20 stages about to part',(5,-4)),(B,148,'2:28 all engines, boostback',(5,-3)),(B,184,'3:04 engines stop',(3,3)),(B,230,'3:50',(-3,4)),(B,280,'4:40',(-10,3)),(B,320,'5:20',(-10,2)),(B,366,'6:06 landing burn',(-19,2))):
    r=at(R,t);x,h=float(r[X])/1e3,float(r[H])/1e3;body(a,x,h,float(r[L]),7);a.text(x+off[0],h+off[1],txt)
a.set_aspect('equal');a.set_xlim(-20,125);a.set_ylim(-2,100);a.set_xlabel('km towards orbit');a.set_ylabel('km up');a.legend(frameon=False,loc='lower right');a.set_title('Climb and booster return. Arrow = the way the nose points')
b=ax[1];C=[r for r in B if r['what'] in('landing burn','caught')];b.plot(f(C,X),f(C,H)+11,color='#0072B2',ls='--',lw=2)
for t in(366.6,368,369,370,371,372,373,375,378,382,384,389):
    r=at(C,t);x,h=float(r[X]),float(r[H])+11;an=math.radians(float(r[L]));b.plot([x,x+72*math.sin(an)],[h,h+72*math.cos(an)],color='k',lw=5,solid_capstyle='butt')
    if t<378:b.text(x+40,h+20,'6:%04.1f  %s km/h, %s engines'%(t-360,r['speed_kmh'],r['engines_lit']),fontsize=11)
b.plot([-25,-25],[0,170],color='.55',lw=9,solid_capstyle='butt');b.text(-330,95,'tower');b.set_aspect('equal');b.set_xlim(-350,1300);b.set_ylim(0,2700);b.set_xlabel('metres from the pad');b.set_ylabel('metres above the water');b.set_title('Landing burn, to scale. Bars = the booster')
plt.tight_layout();plt.savefig(D+'climb-and-return.png',dpi=95)
P=rd('planets-path.csv');fig,ax=plt.subplots(1,2,figsize=(17,8.6))
N='Mercury Venus Earth Mars Jupiter Saturn Uranus Neptune'.split();S=[3,5,6,4,14,12,8,8];RA=[27,49,73,96,145,200,245,285]
x,y,t=f(P,'ship_x'),f(P,'ship_y'),f(P,'time')
J=np.column_stack([f(P,'Jupiter_x'),f(P,'Jupiter_y')]);S6=np.column_stack([f(P,'Saturn_x'),f(P,'Saturn_y')]);R=np.column_stack([x,y])
i=np.linalg.norm(R-J,axis=1).argmin();k=np.searchsorted(np.hypot(x,y),200)
for a,m,ti in((ax[0],i,'At Jupiter: the ship passes behind it'),(ax[1],k,'Crossing Saturn\'s orbit, with Saturn well clear')):
    for r in RA:a.add_patch(plt.Circle((0,0),r,fill=False,color='.8'))
    a.plot(x[:m+1],y[:m+1],'k',lw=3);a.plot(x[m:],y[m:],'k:',lw=2);a.plot(0,0,'o',ms=16,color='#E69F00');a.text(-14,24,'Sun')
    for n,s in zip(N,S):
        px,py=float(P[m][n+'_x']),float(P[m][n+'_y']);a.add_patch(plt.Circle((px,py),s,color='.45'));a.text(px+s+3,py-s,n,fontsize=12)
    a.annotate('',(x[m+4],y[m+4]),(x[m-4],y[m-4]),arrowprops=dict(arrowstyle='-|>',lw=4,color='#0072B2'));a.set_aspect('equal');a.set_xlim(-320,380);a.set_ylim(320,-320);a.axis('off');a.set_title(ti)
print('jup closest',np.linalg.norm(R-J,axis=1).min(),t[i],'saturn',np.linalg.norm(R-S6,axis=1).min(),t[k],t[-1]);plt.tight_layout();plt.savefig(D+'planets-path.png',dpi=95)
