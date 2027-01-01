"""A real-scale pass of Jupiter, close to what Voyager 1 did in 1979: closest point 4.9 Jupiter radii from the centre.
Seen from above, by a camera that travels WITH Jupiter. x = the way Jupiter is moving, y = away from the Sun, both in Jupiter radii.
For a picture, x goes right and y goes up. Writes jupiter-pass.csv and jupiter-pass.png."""
import csv,math,os
import numpy as np
import matplotlib;matplotlib.use('Agg');import matplotlib.pyplot as plt
D=os.path.dirname(os.path.abspath(__file__))+'/'
MU=1.26687e8;RJ=71492.;VJ=13.07;VINF=10.8;RP=4.9*RJ;FILM=7.;HALF=18*3600.
e=1+RP*VINF**2/MU;a=MU/VINF**2;turn=2*math.degrees(math.asin(1/e));n=math.sqrt(MU/a**3)
def at(t):
    F=math.asinh(n*t/e)
    for _ in range(50):F-=(e*math.sinh(F)-F-n*t)/(e*math.cosh(F)-1)
    return a*(e-math.cosh(F)),a*math.sqrt(e*e-1)*math.sinh(F)
# axes: p towards the closest point (behind Jupiter), q the way the ship moves there
d=math.radians(130-turn/2);q=np.array([math.cos(d),math.sin(d)]);p=np.array([-q[1],q[0]])
R=[]
for i in range(int(FILM*10)+1):
    f=i/10;t=(f/FILM*2-1)*HALF;X,Y=at(t);X1,Y1=at(t+1)
    r=X*p+Y*q;v=(X1-X)*p+(Y1-Y)*q;R.append((f,t/3600,*(r/RJ),math.degrees(math.atan2(v[1],v[0])),np.hypot(*v),np.hypot(v[0]+VJ,v[1])))
with open(D+'jupiter-pass.csv','w',newline='') as g:
    w=csv.writer(g);w.writerow('film_seconds_into_shot hours_from_closest x_jupiter_radii y_jupiter_radii heading_degrees_above_x speed_past_jupiter_km_s speed_round_sun_km_s'.split())
    for r in R:w.writerow([f'{r[0]:.1f}',f'{r[1]:.2f}']+[f'{z:.2f}' for z in r[2:4]]+[f'{r[4]:.1f}']+[f'{z:.1f}' for z in r[5:]])
print('turn',turn,'start',R[0],'mid',R[35],'end',R[-1])
A=np.array(R);fig,ax=plt.subplots(figsize=(10,8));ax.plot(A[:,2],A[:,3],'k',lw=2);ax.add_patch(plt.Circle((0,0),1,color='.45'));ax.text(1.4,-.4,'Jupiter, to scale',fontsize=13)
for k in range(0,71,10):
    ax.annotate('',A[min(k+1,70),2:4]+1e-6,A[min(k,69),2:4],arrowprops=dict(arrowstyle='-|>',lw=3,color='#0072B2',mutation_scale=22));ax.text(A[k,2]-3.4,A[k,3]+.5,f'{k//10} s',fontsize=12)
ax.annotate('',(12,-9),(5,-9),arrowprops=dict(arrowstyle='-|>',lw=2));ax.text(5,-8.4,'the way Jupiter moves',fontsize=12);ax.annotate('',(-16,-13),(-16,-7),arrowprops=dict(arrowstyle='-|>',lw=2));ax.text(-15.5,-11,'to the Sun',fontsize=12)
ax.set_aspect('equal');ax.axis('off');ax.set_xlim(-18,16);ax.set_ylim(-20,18.5);plt.tight_layout();plt.savefig(D+'jupiter-pass.png',dpi=85)
