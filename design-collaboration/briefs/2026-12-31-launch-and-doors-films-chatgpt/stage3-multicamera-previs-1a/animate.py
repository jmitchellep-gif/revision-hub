"""Stage 3 corrected timing/camera animatic. Render source GLBs and analytic flight diagrams to 24fps-review MP4s."""
from renderer import *
import random, subprocess, sys, time
from PIL import ImageDraw, ImageFont, ImageOps, ImageEnhance, ImageFilter
ROOT=Path(__file__).resolve().parent
OUT=Path(os.environ.get('COSMOS_PREVIS_OUT',ROOT));OUT.mkdir(parents=True,exist_ok=True)
INPUT=Path(os.environ.get('COSMOS_INPUTS','/tmp/cosmos-film-inputs'))
W,H=960,540
FPS=int(os.environ.get('COSMOS_PREVIS_FPS','12'))
r=Renderer(W,H)
ship,_=load_glb(INPUT/'starship-ship-window-shut.glb', lambda n: 'hull' if 'engine' not in n.lower() else 'engine')
booster,bb=load_glb(INPUT/'starship-booster.glb',lambda n:'engine' if 'engine ' in n.lower() else 'main')
site,sb=load_glb(INPUT/'launch-site.glb',lambda n:'arm' if n=='o.003' else 'pad' if n.startswith('Cylinder') else None if n in ['h','h.001','Plane'] else 'main')
sphere=sphere_mesh();cone=cylinder_mesh(taper=.24);tube=cylinder_mesh(taper=1);flared=cylinder_mesh(taper=3.2);cube=cube_mesh()
PAD=roty(180)@trans(0,0,459.715637)
# Original rocket engine meshes supply locations for burn visualization
engines=[(b[0]+b[1])/2 for k,b in bb.items() if k.startswith('Booster engine ')]
engines=sorted(engines,key=lambda v:v[0]**2+v[2]**2)
FONTP='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
FONTS='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
FONT=ImageFont.truetype(FONTP,22); SMALL=ImageFont.truetype(FONTP,15); BOLD=ImageFont.truetype(FONTS,17)
def clamp(x):return max(0,min(1,x))
def smooth(x):x=clamp(x);return x*x*(3-2*x)
def lerp(a,b,u):return a+(b-a)*u
def vlerp(a,b,u):return tuple(lerp(x,y,u) for x,y in zip(a,b))
def model(x,y,z=0,angle=0):return trans(x,y,z)@rotz(-angle)
def grey(v):return (v,v,v)
def text(d,xy,s,font=SMALL,fill=(195,195,195),anchor=None):d.text(xy,s,font=font,fill=fill,anchor=anchor)
def draw_ship(m,gray=None):
 for group in ('hull','engine'):
  for obj in ship[group]:r.draw(obj,m,gray)
def draw_booster(m,frost=0,brightness=0):
 for obj in booster['main']:r.draw(obj,m,lerp(max(.57,obj.gray),.98,max(frost,brightness)),emission=min(.95,.33+.5*frost+brightness))
 r.group(booster['engine'],m)
def draw_stack(m,frost=0):
 draw_booster(m,frost);draw_ship(m@trans(0,80,0))
def burn(m,num=33,l=24,w=1,space=0,shipburn=False):
 # Near ground separate physical engine exhaust streams; wider transparent cone high up.
 if shipburn:
  n=9; loc=[(0,0),(-1.3,0),(1.3,0)]+[(2.8*cos(a*pi/3),2.8*sin(a*pi/3)) for a in range(6)]
 else:
  n=num;loc=[(x[0],x[2]) for x in engines[:n]]
 if n<1:return
 if space>.25:
  r.draw(flared,m@trans(0,-l,0)@scale(w+space*4,l,w+space*4),.64,alpha=.18+(.18*(1-space)),emission=.8)
  r.draw(cone,m@rotz(180)@scale(3.2,l*.72,3.2),.75,alpha=.50,emission=.9)
  # Glow at physical engine outlets.
 for x,z in loc:
  r.draw(cone,m@trans(x,0,z)@rotz(180)@scale(.44*w,l*(.9+.1*cos(x*2)),.44*w),.9,alpha=.7 if space>.25 else 1,emission=1)
 if space<.25:
  for j in (1,2,3):r.draw(sphere,m@trans(0,-l*j/4,0)@scale(2.4*w,.6*w,2.4*w),.92,alpha=.8,emission=1)
def launch_site(arm_closure=0,visibility=0):
 for o in site['main']:r.draw(o,PAD,max(.45+visibility*.25,o.gray),emission=.3+visibility*.5)
 for o in site['pad']:r.draw(o,PAD,.15,emission=.35)
 for side in (-1,1):
  mm=trans(0,-8,0)@scale(1,1,side)@trans(-9.9,0,7.6)@roty(lerp(-40,9.33,arm_closure))@trans(9.9,0,-7.6)@PAD
  r.group(site['arm'],mm)
 for i in range(96):
  a=i*2*pi/96;r.draw(sphere,trans(175*cos(a),.4,175*sin(a))@scale(1.4),.96,emission=1)
def steam(t,amount,center=(0,0,0)):
 if amount<.01:return
 for i in range(23):
  a=2*pi*i/23;rad=8+(i%6)*6+7*t
  x=center[0]+rad*cos(a);z=center[2]+rad*sin(a);y=center[1]+5+(i%4)*3
  s=(4+i%5)*amount
  r.draw(sphere,trans(x,y,z)@scale(s*2.1,s,s*1.6),.70,alpha=.33,emission=.25)
def limb(h=-90,rad=850):
 # Ground in the close views is drawn as a projected gentle limb after the GL pass.
 # Physical Earth radius is 6371 km; actual 70 km altitude is 1.1% of radius.
 pass
def close_earth(im,vp=(0,0,W,H),edge=.76,tilt=.0,curvature=4300,amount=1):
 x0,y0,vw,vh=vp
 a=np.array(im); xx=np.arange(vw)-vw*.5
 hh=y0+vh*edge+tilt*xx+xx*xx/(2*curvature)
 rows=np.arange(y0,y0+vh)[:,None]
 black=(a[y0:y0+vh,x0:x0+vw].max(axis=2)<24)
 g=np.clip(41+(rows-hh)*.075,42,73)*amount
 sel=(rows>=hh)&black
 region=a[y0:y0+vh,x0:x0+vw]
 region[sel]=np.repeat(g[:,:,None],3,axis=2).astype('uint8')[sel]
 return Image.fromarray(a)
def stars(im,seed=11,num=220,bright=1,focus=None):
 # Non-flashing deterministic point stars in vacant sky only.
 dr=ImageDraw.Draw(im);rg=random.Random(seed)
 for j in range(num):
  x=rg.uniform(1,W-2);y=rg.uniform(1,H-2)
  if focus is not None:
   x=lerp(x,focus,.74);y=lerp(y,H*.5,.55)
  ix,iy=int(x),int(y)
  if max(im.getpixel((ix,iy)))<45:
   g=int(min(230,(65+(j%11)*10)*bright));dr.point((ix,iy),fill=grey(g))
 return im
def sky(seed=100,n=260):
 im=Image.new('RGB',(W,H),(11,11,11));return stars(im,seed,n)
def circle_shade(size):
 n=size; yy,xx=np.mgrid[-1:1:complex(0,n),-1:1:complex(0,n)]
 z=np.sqrt(np.maximum(0,1-xx*xx-yy*yy));s=np.clip(.44*z-.28*xx-.26*yy+.25,0,1)
 v=(45+104*s).astype('uint8');a=np.where(xx*xx+yy*yy<=1,255,0).astype('uint8')
 return Image.fromarray(np.stack([v,v,v,a],axis=-1),'RGBA')
earth_texture=circle_shade(512)
def sphere2(im,c,rad,tex=earth_texture):
 if rad<500:
  d=max(2,int(rad*2)); image=tex.resize((d,d),Image.Resampling.BILINEAR)
  im.paste(image,(int(c[0]-rad),int(c[1]-rad)),image)
 else:
  x,y=np.meshgrid(np.arange(W),np.arange(H));xx=(x-c[0])/rad;yy=(y-c[1])/rad
  mask=xx*xx+yy*yy<=1
  z=np.sqrt(np.maximum(0,1-xx*xx-yy*yy))
  v=(45+104*np.clip(.44*z-.28*xx-.26*yy+.25,0,1)).astype('uint8')
  a=np.zeros((H,W,4),np.uint8);a[:,:,:3]=v[:,:,None];a[:,:,3]=np.where(mask,255,0)
  image=Image.fromarray(a,'RGBA');im.paste(image,(0,0),image)
def pxy(c,rad,a):return (c[0]+rad*cos(a),c[1]+rad*sin(a))
def line(d,points,col=(202,202,202),width=2,dash=None):
 if len(points)<2:return
 if dash is None:d.line(points,fill=col,width=width,joint='curve');return
 phase=0
 for a,b in zip(points[:-1],points[1:]):
  dx=b[0]-a[0];dy=b[1]-a[1];length=hypot(dx,dy)
  if not length:continue
  st=0
  while st<length:
   seg=min(length-st,dash-phase%dash)
   if int(phase/dash)%2==0:d.line((a[0]+dx*st/length,a[1]+dy*st/length,a[0]+dx*(st+seg)/length,a[1]+dy*(st+seg)/length),fill=col,width=width)
   st+=seg;phase+=seg
# Authoritative coordinates and speed tables; interpolation uses a single row clock.
import csv, json, re
from functools import lru_cache
def table(name):
 path=ROOT/'flight-path'/name
 if not path.exists():path=ROOT.parent.parent/'2026-12-31-launch-and-doors-films-claude'/'flight-path'/name
 with path.open() as f:return list(csv.DictReader(f))
stackrows=table('stack-climb.csv');boostrows=table('booster-return.csv')
orbitrows=table('orbit-dotted-line.csv');solarrows=table('planets-path.csv')
keys=['metres_towards_orbit','metres_up','speed_kmh','lean_degrees','engines_lit']
def readflight(rows,t):
 ts=np.array([float(a['mission_clock_seconds']) for a in rows]); t=float(np.clip(t,ts[0],ts[-1]))
 res={k:float(np.interp(t,ts,[float(a[k]) for a in rows])) for k in keys[:-1]}
 res['engines_lit']=int(rows[max(0,np.searchsorted(ts,t,side='right')-1)]['engines_lit'])
 return res
def S(t):return readflight(stackrows,t)
def B(t):return readflight(boostrows,t)
def pos(a):return np.array([a['metres_towards_orbit'],11+a['metres_up'],0.])
def axis(a):return np.array([sin(radians(a)),cos(radians(a)),0.])
def val(a,k):return a[k]
def interp(t,x,y):return float(np.interp(t,x,y))
SHOTS=[
 ('A01','Home pad',0,9,[-7,5], 'left upper / bottom'),
 ('A02','Elevated tracking',9,14,[5,12], 'right / bottom'),
 ('A03','Wide climb',14,18,[12,30], 'left / bottom'),
 ('A04','Onboard look down',18,23,[30,80], 'left / bottom'),
 ('A05','External 3/4 climb',23,27,[80,138], 'left / bottom'),
 ('A06','Continuous hot staging',27,37,[138,150], 'lower left / bottom'),
 ('A07','Boostback / ship inset',37,43,[150,184], 'upper left / bottom'),
 ('A08','Coast and descent / ship inset',43,47,[184,365.5], 'upper left / bottom'),
 ('A09','Wide landing ignition',47,49,[365.5,368], 'upper left / bottom'),
 ('A10','Engine-end landing burn',49,54,[368,380], 'upper left / bottom'),
 ('A11','Elevated landing and catch',54,63,[380,390], 'upper left / bottom'),
 ('A12','Ship inset expands',63,65,[390,391], 'upper left / bottom'),
 ('A13','Unbroken pullback to orbit',65,77,None, 'right / bottom'),
 ('A14','Escape burn',77,84,None, 'right / bottom'),
 ('A15','Solar system / Jupiter',84,96,None, 'upper right / bottom'),
 ('A16','Look back',96,101,None, 'upper right / bottom')]
def getshot(f):
 return next((s for s in SHOTS if s[2]<=f<s[3]),SHOTS[-1])
def mission(s,u):
 if not s[4]:return None
 if s[0]=='A01':return interp(u,[0,3,4.5,6.5,9],[-7,-4,-1,2,5])
 if s[0]=='A06':return interp(u,[0,1,10],[138,142,150])
 if s[0]=='A07':return interp(u,[0,1.4,3.9,6],[150,158,175,184])
 if s[0]=='A08':return interp(u,[0,.9,1.8,4],[184,220,260,365.5])
 return lerp(*s[4],u/(s[3]-s[2]))
PLATE=ImageOps.grayscale(Image.open(INPUT/'laptop.webp')).convert('RGB').resize((960,500),Image.Resampling.LANCZOS)
PLATE=ImageOps.expand(PLATE,border=(0,20,0,20),fill=(11,11,11))
# Add the source rocket to the exact Home plate. Dimensions and camera calibration
# use the correction note; original stand, tower, sky, shore and platform stay put.
def composite_plate(im):
 a=np.asarray(im); m=(a.max(2)>1);return Image.composite(im,PLATE,Image.fromarray(np.uint8(m)*255))
def vapour(m,t,f=1):
 for i in range(23):
  q=(t*.52+i*.137)%1
  x=-4.9-7*q; y=71*(1-q)-5*q; z=1.3*sin(2*pi*(q+i*.19))
  rad=(.7+3.0*q)*f
  r.draw(sphere,m@trans(x,y,z)@scale(rad,rad*1.8,rad),.92,alpha=.30*(1-.42*q),emission=.7)
def ice(m,t,f=1):
 if f<=0:return
 for i in range(20):
  q=(t*.8+i*.143)%1;ang=i*2.399
  x=(5+6*q)*cos(ang);z=(5+6*q)*sin(ang);y=68-95*q
  r.draw(cube,m@trans(x,y,z)@rotz(i*37+t*20)@scale(.25+.22*(i%3),.7,.25),.92,alpha=.8*f,emission=.6)
def flight_burn(m,n,t,l=50,space=.5,gimbal=0,shipburn=False):
 if not n:return
 loc=[(0,0),(-1.3,0),(1.3,0)]+[(2.8*cos(a*pi/3),2.8*sin(a*pi/3)) for a in range(6)] if shipburn else [(a[0],a[2]) for a in engines[:n]]
 jitter=1+.055*sin(t*22)
 if space>.15:
  # The broad outer glow is behind the separately visible nozzle streams.
  r.draw(flared,m@rotz(180+gimbal)@scale(1.45+space*.8,l*jitter,1.45+space*.8),.70,alpha=.07+.07*(1-space),emission=.95)
  r.draw(sphere,m@rotz(gimbal)@trans(0,-l*.45,0)@scale(2.5+space*1.9,l*.46,2.5+space*1.9),.72,alpha=.11,emission=.95)
 for i,(x,z) in enumerate(loc):
  r.draw(cone,m@trans(x,0,z)@rotz(180+gimbal)@scale(.58,l*jitter*(.9+.1*sin(i*4+t*9)),.58),.96,alpha=.78,emission=1)
 if space<.28 and n>=13:
  r.draw(cone,m@rotz(180+gimbal)@scale(3.9,l*jitter*.96,3.9),.91,alpha=.70,emission=1)
def coast_plate(im,vp,clock,edge=.75,tilt=0):
 # Broad, progressively curved planetary limb with a schematic coastline;
 # procedural in grey only; no live reference footage was reused.
 x0,y0,vw,vh=vp
 a=np.array(im);xx=np.arange(vw)-vw*.5; yy=np.arange(vh)[:,None]
 q=clamp(clock/125)
 hh=vh*edge+tilt*xx+xx*xx/(2*(15000-10500*q))
 g=np.broadcast_to(31+(yy-hh)*.10,(vh,vw))
 X=np.arange(vw)[None,:];Y=np.arange(vh)[:,None]
 # Preserve curvature and faint coastal terrain, never a rectangle.
 coast=vh*(.88-.04*sin(clock*.007))+vw*.07*np.sin(X/vw*5+clock*.009)+vw*.018*np.sin(X/vw*17)
 land=(Y>=coast)
 g=np.clip(g+land*10+2*np.sin(X*.07+Y*.025),31,82)
 region=a[y0:y0+vh,x0:x0+vw];mask=(yy>=hh)&(region.max(2)<25)
 region[mask]=np.repeat(g[:,:,None],3,2).astype('uint8')[mask]
 return Image.fromarray(a)
def sky_shot(clock,vp=None):
 q=clamp(clock/100)
 r.clear((lerp(.09,.016,q),)*3,vp)
def coords(m,labels,ship=False):
 p=r.project(tuple((m@np.array([0,35 if ship else 40,0,1]))[:3]))
 labels['ship' if ship else 'booster']=[round(p[0]/W,4),round(p[1]/H,4)]
def site_coords(labels):
 p=r.project((-15,85,0));labels['tower']=[round(p[0]/W,4),round(p[1]/H,4)]
def shot_home(u,t,labels):
 # -z view of the original tower; shifted projection puts the rocket at x=1670/3195.
 r.clear((0,0,0));r.camera((13.9,68,-459.715637),(13.9,68,0),fov=39.45)
 # Camera plate is level; its horizon lies 8px above optical midpoint.
 r.pm[1,2]=-.030;r.pv=r.pm@r.vm
 m=model(0,11+S(t)['metres_up']);draw_stack(m,.65);vapour(m,u,1.35)
 if t>=-4:steam((t+4)*.15,lerp(.28,.9,smooth((t+4)/4)))
 if t>=-1:flight_burn(m,33,u,18+max(0,t)*2,0)
 if t>=2:ice(m,u,clamp((12-t)/10))
 coords(m,labels);coords(m@trans(0,80,0),labels,True);labels['tower']=[.55,.45]
 return composite_plate(r.image())
def shot_climb(ident,u,t,labels):
 a=S(t);p=pos(a);ang=a['lean_degrees'];m=model(*p,angle=ang)
 if ident=='A02':
  # Descending alongside hull from elevated, tracking close but retaining tower up to clearance.
  q=smooth(u/5);target=p+np.array([0,lerp(62,16,q),0]);eye=target+np.array([95,lerp(115,40,q),-220])
  sky_shot(t);r.camera(eye,target,39,near=.5,far=14000);launch_site();site_coords(labels)
  draw_stack(m,.65*clamp((13-t)/8));vapour(m,u,.6*clamp((13-t)/8));ice(m,u,clamp((13-t)/8))
  flight_burn(m,33,u,50,0)
  if t<9:steam(.5,.9)
  coords(m,labels);coords(m@trans(0,80,0),labels,True)
  return stars(r.image(),1,130,.6)
 if ident=='A03':
  q=smooth(u/4);tar=p+axis(ang)*40;eye=tar+np.array([lerp(-190,-65,q),lerp(200,70,q),lerp(570,650,q)])
  sky_shot(t);r.camera(eye,tar,38,near=1,far=20000)
  draw_stack(m,.22*clamp((16-t)/4));flight_burn(m,33,u,68+70*q,.12+.15*q);coords(m,labels);coords(m@trans(0,80,0),labels,True)
  return coast_plate(r.image(),(0,0,W,H),t,.75-.09*q,-.09)
 if ident=='A04':
  # Close hull-mounted look aft. Camera stays beside ship, clear of its mesh.
  d=axis(ang);side=np.array([cos(radians(ang)),-sin(radians(ang)),0]);tar=p+d*30;eye=p+d*114+side*16+np.array([0,0,10])
  sky_shot(t);r.camera(eye,tar,49,near=.25,far=40000)
  draw_stack(m);flight_burn(m,33,u,95,.40);coords(m,labels);coords(m@trans(0,80,0),labels,True)
  return coast_plate(r.image(),(0,0,W,H),t,.62,-.17)
 tar=p+axis(ang)*60;eye=tar+np.array([-85,38,340])
 sky_shot(t);r.camera(eye,tar,39,near=.5,far=30000)
 draw_stack(m);flight_burn(m,33,u,92,.80);coords(m,labels);coords(m@trans(0,80,0),labels,True)
 return coast_plate(stars(r.image(),2,160,.45), (0,0,W,H),t,.82,-.03)
def stage(u,t,labels):
 a=S(t) if t<140 else B(t);p=pos(a);ang=a['lean_degrees'];m=model(*p,angle=ang)
 # Ship's absolute post-separation telemetry is unavailable; relative visible
 # separation is illustrative, while booster world position/lean follow table.
 initial=58.6;d=axis(initial);q=clamp((t-143)/8)
 if t<143:sm=m@trans(0,80,0)
 else:sm=model(*(p+d*(80+180*q*q)+np.array([0,12*q,0])),angle=initial+4*q)
 center=p+axis(ang)*30+np.array([7+90*q,20+48*q,0]);eye=center+np.array([-85,35,lerp(420,690,smooth(q))])
 sky_shot(t);r.camera(eye,center,39,near=1,far=30000);draw_booster(m);draw_ship(sm)
 n=5 if t<148 else 33
 # Swivel the five central plumes to the opposite side of the rotating tail.
 flight_burn(m,n,u,55 if n==5 else 100,.72,gimbal=-(14*sin(pi*clamp((t-143)/5))) if n==5 else 0)
 if t>=142:
  if t<143.7:
   ring=sm@trans(0,0,0)
   for j in range(12):
    r.draw(cone,ring@roty(j*30)@trans(4,0,0)@rotz(-90)@scale(1.15,12+8*sin(j+t),1.15),.96,alpha=.40,emission=1)
  flight_burn(sm,9,u,83,.65,shipburn=True)
  if 146.8<t<147.35:r.draw(sphere,sm@trans(0,-7,0)@scale(11,8,11),.97,alpha=.42,emission=1)
 coords(m,labels);coords(sm,labels,True)
 return coast_plate(stars(r.image(),3,150,.4),(0,0,W,H),t,.84)
def right_view(u,vp,labels):
 # Post-staging ship continues; no measured post-separation position is implied.
 r.clear((.016,.016,.016),vp);q=clamp(u/28);p=np.array([-40+35*q,-12+15*q,0]);m=model(*p,angle=lerp(62,81,q))
 tar=p+axis(lerp(62,81,q))*27;eye=tar+np.array([-10,8,170+75*q+max(0,(1.60/(vp[2]/vp[3])-1)*100)])
 r.camera(eye,tar,44,near=.5,far=3000);draw_ship(m);flight_burn(m,9,u,58,.8,shipburn=True);coords(m,labels,True)
def trail(d,pts,col=grey(175)):
 if len(pts)>1:line(d,pts,col,2,6)
def divider(im,split):
 if 0<split<W:ImageDraw.Draw(im).line((split,0,split,H),fill=grey(162),width=2)
 return im
PIP=(W-320-18,H-180-18,320,180)
def pip_image(im,vp):
 x,y,w,h=vp;top=H-y-h
 im=coast_plate(im,(x,top,w,h),151,.83)
 if w<W:
  d=ImageDraw.Draw(im);d.rectangle((x-1,top-1,x+w,top+h),outline=grey(153),width=2)
 return im
def flight_split(ident,u,t,labels):
 a=B(t);p=pos(a);ang=a['lean_degrees'];m=model(*p,angle=ang)
 vp=(0,0,W,H);sky_shot(t,vp)
 q=clamp(u/(6 if ident=='A07' else 4));tar=p+axis(ang)*33
 eye=tar+np.array([0,18,175+50*q]);r.camera(eye,tar,45,near=.6,far=30000);draw_booster(m)
 n=a['engines_lit'];flight_burn(m,n,u,80 if n>=13 else 38,.72);coords(m,labels)
 # Local dotted trajectory from measured positions, scaled to frame to read clearly.
 # It is an inset trail, not a second arbitrary flight curve.
 xx=np.array([B(k)['metres_towards_orbit'] for k in np.linspace(150,t,60)])
 yy=np.array([B(k)['metres_up'] for k in np.linspace(150,t,60)])
 if ident=='A07':
  rx=max(np.ptp(xx),1000);ry=max(np.ptp(yy),1000)
  pts=[(35+(x-xx.min())/rx*155,430-(y-yy.min())/ry*85) for x,y in zip(xx,yy)]
 else:pts=[]
 right_view((u if ident=='A07' else 6+u),PIP,labels)
 im=r.image();im=coast_plate(im,vp,t,.83-.22*(q if ident=='A08' else 0));trail(ImageDraw.Draw(im),pts)
 return pip_image(stars(im,4,160,.4),PIP)
def landing(ident,u,t,labels):
 a=B(min(t,389));p=pos(a);ang=a['lean_degrees'];m=model(*p,angle=ang)
 vp=(0,0,W,H)
 if ident=='A09':
  # Show actual 2.4 km altitude, ground, tower and first ignition concurrently.
  q=smooth(u/2);height=p[1]+80;tar=np.array([p[0]*.42,height*.48,0.]);eye=tar+np.array([180,100,-(height*1.14)/(2*tan(radians(20)))])
  r.clear((.067,.067,.067),vp);r.camera(eye,tar,40,near=1,far=15000);launch_site(visibility=1);site_coords(labels);draw_booster(m,brightness=1)
 elif ident=='A10':
  q=smooth(u/5);tar=p+np.array([0,15,0]);eye=tar+np.array([45,35,-150-55*q])
  r.clear((.067,.067,.067),vp);r.camera(eye,tar,42,near=.8,far=15000)
  if t>=377:launch_site();site_coords(labels)
  draw_booster(m)
 else:
  # World-space view on the same tower, opposite the approach; a full 9s
  # landing move from 239m over the pad to caught. Exact source arm articulation.
  q=smooth(u/9);tar=np.array([p[0]*.22-5,lerp(150,116,q),0]);eye=tar+np.array([lerp(92,83,q),lerp(135,60,q),lerp(540,155,q)])
  r.clear((.067,.067,.067),vp);r.camera(eye,tar,40,near=.8,far=15000)
  closure=smooth((t-387.9)/1.1);launch_site(closure);site_coords(labels);draw_booster(m)
  if t>382:steam(.5+u*.06,lerp(.25,.85,q))
 n=a['engines_lit']
 if t>=388 and t<389:n=5 # Correction wins over final 3-engine rows; hold loaded until arms catch.
 flight_burn(m,n,u,94 if ident=='A09' else lerp(62,20,smooth((t-366)/23)),0)
 if ident=='A09' and 366.65<=t<367.15:r.draw(sphere,m@trans(0,-12,0)@scale(10,19,10),.96,alpha=.6,emission=1)
 coords(m,labels);right_view(10+u+(0 if ident=='A09' else 2 if ident=='A10' else 7),PIP,labels)
 im=r.image()
 if ident=='A09':
  ar=np.array(im);Y,X=np.mgrid[0:H,0:W];boundary=H*.72+11*np.sin(X*.013)+5*np.sin(X*.035);water=(Y>boundary)&(ar.max(2)<23);ar[water]=(31,31,31);im=Image.fromarray(ar)
 return pip_image(stars(im,5,150,.4),PIP)
def slide(u,t,labels):
 q=smooth(u/2);x=round(lerp(PIP[0],0,q));y=round(lerp(PIP[1],0,q));w=round(lerp(PIP[2],W,q));h=round(lerp(PIP[3],H,q));vp=(x,y,w,h)
 r.clear((.067,.067,.067));r.camera((78,176,155),(-5,116,0),40,near=.8,far=15000);launch_site(1);draw_booster(model(0,72,0));coords(model(0,72,0),labels);site_coords(labels)
 right_view(26+u,vp,labels)
 im=pip_image(stars(r.image(),5,150,.4),vp)
 # Omit labels behind the expanding opaque inset.
 for name in ('booster','tower'):
  if name in labels:
   a,b=labels[name]
   if x<=a*W<=x+w and H-y-h<=b*H<=H-y:labels.pop(name)
 return im
# Diagram marker uses the actual approved GLB, not an arrow.
SPRITE=None
def ship_sprite():
 global SPRITE
 if SPRITE is not None:return SPRITE
 r.clear((0,0,0));r.camera((0,0,130),(0,0,0),37,near=.5,far=3000)
 m=model(-35,0,0,90);draw_ship(m);im=r.image();a=np.array(im);mask=np.max(a,2)>1
 yy,xx=np.where(mask);box=(xx.min(),yy.min(),xx.max()+1,yy.max()+1);sp=im.crop(box).convert('RGBA')
 sp.putalpha(Image.fromarray(np.uint8(mask[box[1]:box[3],box[0]:box[2]])*255));SPRITE=sp
 return sp
def picture_marker(im,xy,heading,size=23):
 sp=ship_sprite();h=max(4,round(size*sp.height/sp.width));s=sp.resize((max(4,round(size)),h),Image.Resampling.LANCZOS)
 s=s.rotate(-degrees(heading),expand=True,resample=Image.Resampling.BICUBIC)
 im.paste(s,(round(xy[0]-s.width/2),round(xy[1]-s.height/2)),s)
def diagpos(labels,name,xy):
 labels[name]=[round(xy[0]/W,4),round(xy[1]/H,4)]
def orbit(t,labels):
 # Uncut pullback: same nose direction, apparent Earth edge smoothly contracts
 # to complete planet; all projected endpoint angles taken directly from table.
 R=exp(interp(t,[0,2,4,6,8,10,12],np.log([4600,1900,680,300,184,170,166])))
 rr=R*1.043;theta=-pi/2;anchor=vlerp((W*.46,H*.44),(W*.46,67),smooth(t/7.6));c=(anchor[0],anchor[1]+rr)
 im=sky(12,170);sphere2(im,c,R)
 if t<4:
  ar=np.array(im);xx,yy=np.meshgrid(np.arange(W),np.arange(H));mask=(xx-c[0])**2+(yy-c[1])**2<=R*R;ar[mask]=(ar[mask]*lerp(.48,1,smooth(t/4))).astype('uint8');im=Image.fromarray(ar)
 d=ImageDraw.Draw(im)
 ts=[float(x['film_seconds']) for x in orbitrows];angles=[float(x['degrees_round_to_landing_point']) for x in orbitrows];a=radians(interp(t,ts,angles))
 flown=[pxy(c,rr,b) for b in np.linspace(theta-lerp(.035,.9,smooth(t/12)),theta,140)]
 line(d,flown,grey(225),2)
 if t<10.25:
  # Exact table endpoint on the surface, until orbit closes.
  a=min(a,pi);e=(rr-R)/(rr-R*cos(a))
 else:
  far=interp(t,[10.25,10.5,10.75,11,11.25,11.5,11.75,12],[12,43,87,138,188,232,263,275])
  rp=R*(1+far/6371);e=max(0,(rr-rp)/(rr+rp));a=2*pi
 pred=[pxy(c,rr*(1-e)/(1-e*cos(b)),theta+b) for b in np.linspace(0,a,450)]
 line(d,pred,grey(188),2,6)
 if t<10.25:
  x,y=pred[-1]
  if 0<x<W and 0<y<H:d.ellipse((x-4,y-4,x+4,y+4),outline=grey(240),width=2)
  diagpos(labels,'predicted_landing',pred[-1])
 mp=pxy(c,rr,theta);sz=exp(lerp(log(230),log(28),smooth(t/4)))
 picture_marker(im,mp,0,sz);diagpos(labels,'ship',mp);diagpos(labels,'Earth',c)
 return im
def escape(t,labels):
 if 2.0<=t<3.8:
  r.clear((.016,.016,.016));r.camera((-70,20,150),(10,0,0),42,near=.5,far=3000)
  m=model(-32,-5,0,82);draw_ship(m);flight_burn(m,9,t,55+20*smooth((t-2)/1.8),.7,shipburn=True);coords(m,labels,True)
  return stars(r.image(),8,140,.55)
 R=lerp(166,82,smooth((t-3.8)/3.2));rr=R*1.043;c=vlerp((W*.46,67+166*1.043),(W*.35,H*.48),smooth((t-3.8)/3.2))
 im=sky(12,170);sphere2(im,c,R);d=ImageDraw.Draw(im)
 line(d,[pxy(c,rr,a) for a in np.linspace(0,2*pi,300)],grey(105),1,6)
 start=-pi/2
 if t<2:
  th=start-.62+.62*smooth(t/2);path=[pxy(c,rr,b) for b in np.linspace(th-.25,th,65)];line(d,path,grey(230),3);xy=path[-1];heading=th+pi/2
 else:
  q=smooth((t-3.8)/3.2);e=1.26*q;th=1.32*q;path=[];tr=[]
  for b in np.linspace(0,2*pi,600):
   den=1+e*cos(b)
   if den<=0:break
   dist=rr*(1+e)/den
   if dist>1500:break
   p=pxy(c,dist,start+b);path.append(p)
   if b<=th:tr.append(p)
  line(d,path,grey(175),2,6);line(d,tr,grey(230),3)
  xy=tr[-1] if tr else pxy(c,rr,start);heading=atan2(tr[-1][1]-tr[-2][1],tr[-1][0]-tr[-2][0]) if len(tr)>1 else 0
 bp=pxy(c,rr,start);d.ellipse((bp[0]-4,bp[1]-4,bp[0]+4,bp[1]+4),outline=grey(225))
 picture_marker(im,xy,heading,25);diagpos(labels,'ship',xy);diagpos(labels,'Earth',c);diagpos(labels,'burn_point',bp)
 return im
PLANETS=['Mercury','Venus','Earth','Mars','Jupiter','Saturn','Uranus','Neptune']
TS=np.array([float(x['time']) for x in solarrows])
SP=np.array([[float(x['ship_x']),float(x['ship_y'])] for x in solarrows])
PP=np.array([[[float(x[p+'_x']),float(x[p+'_y'])] for x in solarrows] for p in PLANETS])
RAD=np.linalg.norm(PP[:,0],axis=1)
def solar(t,labels):
 tt=45*t/12;pts=np.array([np.interp(tt,TS,SP[:,i]) for i in (0,1)])
 planet=np.array([[np.interp(tt,TS,PP[j,:,i]) for i in (0,1)] for j in range(8)])
 # Uniform undistorted table coordinates; camera zooms from Earth then shows whole path.
 q=smooth(t/3);z=lerp(3.3,.70,q);target=np.array(vlerp((W*.38,H*.43),(W*.46,H*.45),q));origin=target-SP[0]*z*(1-q)
 def proj(p):return tuple(origin+p*z)
 im=sky(9,230);d=ImageDraw.Draw(im)
 for rad in RAD:
  x,y=proj(np.array([0,0]));rr=rad*z;d.ellipse((x-rr,y-rr,x+rr,y+rr),outline=grey(65),width=1)
 sun=proj(np.array([0,0]));sphere2(im,sun,lerp(21,13,q));diagpos(labels,'Sun',sun)
 d=ImageDraw.Draw(im);route=[proj(p) for p in SP];k=int(np.searchsorted(TS,tt));line(d,route[:k+1],grey(229),2);line(d,route[k:],grey(145),2,6)
 # Marker drawn below Jupiter during conjunction: visibly passing behind.
 k=max(1,min(len(SP)-2,k));dv=SP[k+1]-SP[k-1];xy=proj(pts);picture_marker(im,xy,atan2(dv[1],dv[0]),22);diagpos(labels,'ship',xy)
 sizes=[3,5,6,4,13,10,7,7]
 for j,p in enumerate(PLANETS):
  pt=proj(planet[j]);size=sizes[j]*lerp(1.3,1,q);sphere2(im,pt,size);diagpos(labels,p,pt)
  if j==5:
   d=ImageDraw.Draw(im);d.ellipse((pt[0]-size*1.7,pt[1]-size*.5,pt[0]+size*1.7,pt[1]+size*.5),outline=grey(153),width=1)
 return im
def lookback(t,labels):
 q=smooth(t/5);r.clear((.014,.014,.014));r.camera((10,23,158),(0,12,0),43,near=.5,far=3000)
 m=model(10,9,0,75)@roty(-22);draw_ship(m);coords(m,labels,True)
 im=stars(r.image(),10,220,.55);d=ImageDraw.Draw(im);sx,sy=195,198
 for rr,v in [(13,30),(8,76),(4,210),(2,255)]:d.ellipse((sx-rr,sy-rr,sx+rr,sy+rr),fill=grey(v))
 ex,ey=sx+39,sy-5;d.ellipse((ex-2,ey-2,ex+2,ey+2),fill=grey(245));diagpos(labels,'Sun',(sx,sy));diagpos(labels,'Earth',(ex,ey))
 return im
def frame(f):
 s=getshot(f);ident=s[0];u=clamp((f-s[2])/(s[3]-s[2]))*(s[3]-s[2]);t=mission(s,u);labels={}
 if ident=='A01':im=shot_home(u,t,labels)
 elif ident in ('A02','A03','A04','A05'):im=shot_climb(ident,u,t,labels)
 elif ident=='A06':im=stage(u,t,labels)
 elif ident in ('A07','A08'):im=flight_split(ident,u,t,labels)
 elif ident in ('A09','A10','A11'):im=landing(ident,u,t,labels)
 elif ident=='A12':im=slide(u,t,labels)
 elif ident=='A13':im=orbit(u,labels)
 elif ident=='A14':im=escape(u,labels)
 elif ident=='A15':im=solar(u,labels)
 else:im=lookback(u,labels)
 # Only visible projected coordinates are returned. No text in source frames.
 labels={k:v for k,v in labels.items() if 0<=v[0]<=1 and 0<=v[1]<=1}
 b=sh=None
 if t is not None and t<=143:sh=S(min(140,t));b=S(min(140,t)) if t<140 else B(t)
 elif t is not None and t<=389:b=B(t)
 elif t is not None and t>389:b=None
 if ident=='A13':
  sh={'speed_kmh':interp(u,[float(x['film_seconds']) for x in orbitrows],[float(x['ship_speed_kmh']) for x in orbitrows])}
  if u>=12:sh['metres_up']=275000
 row={'film_s':round(f,3),'shot':ident,'mission_s':round(t,3) if t is not None and t<=389 else None,'booster_speed_kmh':round(b['speed_kmh'],2) if b and 'speed_kmh' in b else None,'booster_height_m':round(b['metres_up']+11,2) if b and 'metres_up' in b else None,'ship_speed_kmh':round(sh['speed_kmh'],2) if sh and 'speed_kmh' in sh else None,'ship_height_m':round(sh['metres_up']+11,2) if sh and 'metres_up' in sh else None,'labels':labels}
 # Prelaunch data is only defined from mission zero. Separate-stage ship speeds
 # and heights are not available in the supplied flight data.
 if t is not None and t<0:
  row.update(booster_speed_kmh=None,booster_height_m=None,ship_speed_kmh=None,ship_height_m=None)
 if t is not None and t>140:row.update(ship_speed_kmh=None,ship_height_m=None)
 if t is not None and t<=140 and t>=0:row['ship_height_m']=None
 return im,row
def clockstr(t):
 if t is None:return 'MISSION CLOCK —'
 sg='−' if t<0 else '+';t=abs(t);return f'T{sg}{int(t//60):02}:{t%60:04.1f}'
def preview(times,path):
 ims=[]
 for f in times:
  im,d=frame(f);ims.append((im,d))
  print(f,d['shot'],d['mission_s'],flush=True)
 contact(ims,path)
def contact(ims,path):
 cols=4;tw,th=320,180;footer=32;rows=ceil(len(ims)/cols);c=Image.new('RGB',(cols*tw,rows*(th+footer)),(20,20,20));d=ImageDraw.Draw(c);font=ImageFont.truetype(FONTP,13)
 for j,(im,row) in enumerate(ims):
  x=j%cols*tw;y=j//cols*(th+footer);c.paste(im.resize((tw,th),Image.Resampling.LANCZOS),(x,y))
  d.text((x+5,y+th+3),f"{row['film_s']:05.1f}s   {clockstr(row['mission_s'])}   {row['shot']}",font=font,fill=(238,238,238))
 c.save(path,quality=90)
def render_chunk(ident):
 s=next(s for s in SHOTS if s[0]==ident);duration=s[3]-s[2];tmp=OUT/'parts';tmp.mkdir(exist_ok=True)
 fp=tmp/(ident+'.mp4');jp=tmp/(ident+'.json');cp=tmp/(ident+'.jpg')
 cmd=['ffmpeg','-hide_banner','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-an','-vf','fps=24','-c:v','libx264','-preset','veryfast','-crf','23','-pix_fmt','yuv420p','-threads','2','-movflags','+faststart',str(fp)]
 enc=subprocess.Popen(cmd,stdin=subprocess.PIPE);rows=[];start=time.time();midpoints=set([0,int(duration*FPS*.5),int(duration*FPS)-1]);ims=[]
 for i in range(round(duration*FPS)):
  f=s[2]+i/FPS;im,row=frame(f);enc.stdin.write(im.tobytes())
  if i%(FPS//4)==0:rows.append(row)
  if i in midpoints:ims.append((im,row))
 enc.stdin.close();assert enc.wait()==0
 jp.write_text(json.dumps(rows));contact(ims,cp)
 print(ident,'done',round(time.time()-start,1),'sec',flush=True)
def merge():
 tmp=OUT/'parts';lst=tmp/'list.txt';lst.write_text(''.join(f"file '{(tmp/(s[0]+'.mp4')).resolve()}'\n" for s in SHOTS));out=OUT/'cosmos-1A-multicamera-grey-previs.mp4'
 subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-f','concat','-safe','0','-i',str(lst),'-c','copy','-movflags','+faststart',str(out)],check=True)
 rows=[]
 for s in SHOTS:rows+=json.loads((tmp/(s[0]+'.json')).read_text())
 end=rows[-1].copy();end['film_s']=101;rows.append(end)
 for row in rows:
  if row['film_s']==77:
   row['ship_speed_kmh']=27880;row['ship_height_m']=275000
 events=[('countdown room',0,-7),('water deluge',3,-4),('booster engines light',4.5,-1),('lift-off',6.5,2),('tower cleared',9+(11.5-5)*5/7,11.5),('booster to five central engines',27,138),('ship ignition',28,142),('turn starts / stages part',29.125,143),('flash / gap',33.625,147),('boostback begins / 33',34.75,148),('booster pointing back',37,150),('13 engines',38.4,158),('3 engines',38.4+(171-158)*(2.5/17),171),('boostback stops',43,184),('landing burn lights',47+(366.75-365.5)*2/2.5,366.75),('landing burn to five',49+(373.5-368)*5/12,373.5),('slide lean starts',54+(382-380)*9/10,382),('caught and engines off',54+(389-380)*9/10,389),('orbit reached',77,None),('escape burn / Flow placeholder start',79,None),('escape',84,None),('Jupiter closest approach',84+12*float(TS[np.argmin(np.linalg.norm(SP-PP[4],axis=1))])/45,None),('look back',96,None)]
 meta={'duration_s':101,'film_fps':24,'render_fps':FPS,'clock_units':'mission seconds relative to launch T0; null where not supplied','positions':'fractions of full-frame width and height; origin top-left; approximate model center; null/absent if not visible','data_limitations':'No measured ship trajectory after staging; ship-specific height is not supplied before staging; stack engine-end height reported as booster height. Booster telemetry and mission clock are blank once the measured catch row is passed. Screen paths and later diagrams are illustrative, governed by authoritative tables. Labels are metadata only.','shots':[dict(id=s[0],name=s[1],start=s[2],end=s[3],quiet_space=s[5]) for s in SHOTS],'events':[dict(event=x,film_s=round(f,3),mission_s=t)for x,f,t in events],'samples':rows}
 (OUT/'timing-1a.json').write_text(json.dumps(meta,indent=2))
 sample_times=[0,2,3.5,6.5,8.8,10,13.8,17,20,25.5,27,28,29.8,31.5,33,34.5,36.9,38.5,41,42.9,44.6,46.8,47.1,48.4,50.5,53.8,54.3,56.4,58.3,60.1,62.1,64,65.1,69,73,76.8,78.5,79.8,83.7,86,89.4,92.9,95.7,100.8]
 # Generate own stills from same renderer at listed instants.
 preview(sample_times,OUT/'mission-clock-contact.jpg')
if __name__=='__main__':
 import argparse
 p=argparse.ArgumentParser();p.add_argument('mode');p.add_argument('shots',nargs='*');args=p.parse_args()
 if args.mode=='test':preview([float(x) for x in args.shots],OUT/'test-contact.jpg')
 elif args.mode=='parts':
  for a in args.shots:render_chunk(a)
 elif args.mode=='merge':merge()
