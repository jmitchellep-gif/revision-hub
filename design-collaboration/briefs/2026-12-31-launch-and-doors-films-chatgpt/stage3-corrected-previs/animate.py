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
site,sb=load_glb(INPUT/'launch-site.glb',lambda n:'arm' if n=='o.003' else None if n in ['h','h.001','Plane'] else 'main')
room,rb=load_glb(INPUT/'ship-room.glb',lambda n:None if n=='view' else 'main')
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
def overlay(im,id,title,clock,note=None,meta=None):
 d=ImageDraw.Draw(im,'RGBA')
 d.rounded_rectangle([18,14,18+min(500,220+len(title)*4),46],radius=5,fill=(8,10,12,194))
 text(d,(29,21),f'{id}  •  {title}',BOLD,(218,218,218))
 text(d,(943,20),f'{clock:05.1f}s  /  GREY PREVIS',SMALL,(205,205,205),'ra')
 if meta:text(d,(24,56),meta,SMALL,(186,186,186))
 if note:
  # Deliberate note window in lower margin; text only in timing review.
  maxw=845;lines=[];line=''
  for w in note.split():
   candidate=(line+' '+w).strip()
   if d.textlength(candidate,font=FONT)>maxw:lines.append(line);line=w
   else:line=candidate
  if line:lines.append(line)
  h=26*len(lines)+16;d.rounded_rectangle([46,H-h-15,W-46,H-15],radius=8,fill=(4,6,8,222))
  for i,line in enumerate(lines):text(d,(W/2,H-h-8+i*26),line,FONT,(245,245,245),'ma')
 return im
def draw_ship(m,gray=None):
 for group in ('hull','engine'):
  for obj in ship[group]:r.draw(obj,m,gray)
def draw_booster(m):
 r.group(booster['main'],m);r.group(booster['engine'],m)
def draw_stack(m):
 draw_booster(m);draw_ship(m@trans(0,80,0))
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
def launch_site(arm_closure=0):
 r.group(site['main'],PAD)
 for side in (-1,1):
  mm=trans(0,-8,0)@scale(1,1,side)@trans(-9.9,0,7.6)@roty(lerp(-40,9.33,arm_closure))@trans(9.9,0,-7.6)@PAD
  r.group(site['arm'],mm)
 r.draw(cube,trans(0,-4,0)@scale(5000,1,5000),.25)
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
def L01(t):
 rise=0 if t<1.4 else 160*((t-1.4)/5.1)**2
 q=smooth(t/8)
 eye=(40,lerp(10,150,q),370+350*q);tar=(-4,lerp(77,212,q),0)
 r.clear((.10,.105,.115));r.camera(eye,tar,fov=40);launch_site(0)
 m=model(0,11+rise);draw_stack(m)
 if t>=1.4:burn(m,33,l=lerp(12,35,smooth((t-1.4)/3)),w=.95)
 steam(t*.35,clamp(t/.9)*(.6+.4*smooth((t-1.4)/1.0)))
 return stars(r.image(),1,150)
def L02(t):
 q=smooth(t/8);s=t/8
 rise0=160*((8-1.4)/5.1)**2
 rise=rise0+82*t+26*t*t
 pitch=69*smooth(t/8)
 x=420*q
 m=model(x,11+rise,0,pitch)
 # Continuously track the bounding box while widening; pad remains below, and
 # nose is never outside frame. Actual launch site recedes before atmosphere.
 target=(x-4+70*q,212+(rise-rise0)*.51+20*q,0)
 eye=(40+x*.85,150+(rise-rise0)*.58,720+310*t)
 r.clear((lerp(.105,.012,q),)*3);r.camera(eye,target,40)
 if t<6.5:launch_site()
 draw_stack(m);burn(m,33,l=40+80*q,w=1.3,space=q)
 im=r.image()
 if t>=6.5:im=close_earth(im,edge=.82,curvature=6500)
 return stars(im,2,250)
def L03(t):
 sep=lerp(0,40,smooth((t-3.5)/3.5));ang=69
 m=model(-68,-22,0,ang)
 sm=m@trans(0,80+sep,0)
 center=(0+sep*.40,8,0)
 r.clear((.014,.015,.017));r.camera((12,14,lerp(162,300,smooth((t-2)/5))),center,40)
 limb(-47,900);draw_booster(m);draw_ship(sm);burn(m,3,l=36,w=.9,space=.8)
 if t>=1.4:
  if t<3.5:
   # ring vents sideways before separation
   ring=m@trans(0,78.5,0)
   for i in range(8):
    a=i*45;r.draw(cone,ring@roty(a)@trans(3.5,0,0)@rotz(-90)@scale(1.25,14*smooth((t-1.4)/.7)+3,1.25),.90,alpha=.62,emission=1)
  else:burn(sm,9,l=58,w=1.2,space=.8,shipburn=True)
 return stars(close_earth(r.image(),edge=.82,curvature=5700),3,150)
def right_view(t,vp,zoom=0):
 r.clear((.014,.015,.017),vp)
 # Ship accelerates and climbs; camera gradually lets it move ahead,
 # while scale and trail length change to distinguish progress.
 q=smooth(t/20);mx=-32+28*q-zoom*.05;my=-9+17*q;tx=mx+30
 extra=45*max(0,.5/(vp[2]/W)-1);r.camera((tx+10,6,155+zoom+65*q+extra),(tx,my+4,0),46)
 m=model(mx,my,0,72+9*q)
 draw_ship(m);burn(m,9,l=35+64*q,w=1.1,space=.85,shipburn=True)
def L04(t):
 vp=(0,0,W//2,H)
 r.clear((.014,.015,.017),vp);r.camera((0,12,175),(0,0,0),47)
 limb(-45,750)
 a=lerp(69,-90,smooth(t/1.8));x=lerp(-10,9,smooth(t/2.6))-20*smooth((t-2.6)/4.4)
 m=model(x,-2,0,a)@trans(0,-40,0);draw_booster(m)
 if 2.6<=t<5.4:burn(m,13,l=26,w=1.1,space=.65)
 right_view(t,(W//2,0,W-W//2,H))
 im=close_earth(r.image(),(0,0,W//2,H),edge=.84);im=close_earth(im,(W//2,0,W//2,H),edge=.82-.03*smooth(t/7));im=stars(im,4,180);d=ImageDraw.Draw(im);d.line((W//2,0,W//2,H),fill=(195,195,195),width=3)
 text(d,(W*.25,80),'BOOSTER',BOLD,anchor='ma');text(d,(W*.75,80),'SHIP',BOLD,anchor='ma')
 return im
def catch_left(t,vp):
 r.clear((.105,.105,.11),vp)
 if t<3:
  y=300-65*t; eye=(35, y+40,225);target=(0,y+40,0)
 else:
  # Retain 11m stand clearance; lower hull must finish at y=72; grid fins at 145.6.
  y=72+(105-72)*(1-clamp((t-3)/4.5))**2
  eye=vlerp((35,145,225),(37,110,190),smooth((t-3)/3));target=vlerp((0,145,0),(-7,105,0),smooth((t-3)/3))
 x=12*(1-smooth((t-6)/1.2));ang=-12*(1-smooth(t/3))
 r.camera(eye,target,42 if t>=3 else 45)
 if t>=2.25:launch_site(smooth((t-7.2)/1.6))
 else:limb(y-180,950)
 m=model(x,y,0,ang);draw_booster(m)
 if 3<=t<9.2:burn(m,13 if t<5.4 else 3,l=26 if t<5.4 else 17,w=1,space=.02)
 if 3<=t<9.2 and y<100:steam(1,0.45)
def L05(t):
 split=int(W*(.5+.27*smooth((t-1)/2.7)))
 catch_left(t,(0,0,split,H));right_view(t+7,(split,0,W-split,H),55*smooth((t-1)/2.7))
 im=r.image();im=close_earth(im,(split,0,W-split,H),edge=.79,curvature=5000)
 if t<2.25:im=close_earth(im,(0,0,split,H),edge=.84)
 im=stars(im,5,180);d=ImageDraw.Draw(im)
 d.line((split,0,split,H),fill=(195,195,195),width=3)
 text(d,(split*.5,80),'BOOSTER',BOLD,anchor='ma');text(d,(split+(W-split)*.5,80),'SHIP',BOLD,anchor='ma')
 return im
def L06(t):
 split=int(W*.77*(1-smooth(t/2)))
 if split>1:catch_left(11,(0,0,split,H))
 right_view(18+t,(split,0,W-split,H),lerp(55,25,smooth(t/2)))
 im=close_earth(r.image(),(split,0,W-split,H),edge=.79,curvature=5000)
 im=stars(im,12,170)
 if split>1:ImageDraw.Draw(im).line((split,0,split,H),fill=(195,195,195),width=3)
 return im
# Close to orbit transition: shader-rendered ship progressively shrinks on the
# same projected path rather than dissolving to a reversed direction.
def ship_sprite():
 r.clear((0,0,0));r.camera((10,8,155),(0,0,0),46)
 m=model(-30,-6,0,81);draw_ship(m);burn(m,9,l=56,w=1.1,space=.85,shipburn=True)
 im=r.image(); a=np.array(im);mask=np.max(a,axis=2)>2
 yy,xx=np.where(mask);bb=(xx.min(),yy.min(),xx.max()+1,yy.max()+1)
 # Anchor the physical ship, not its trailing exhaust.
 b=im.crop(bb).convert('RGBA');b.putalpha(Image.fromarray((mask[bb[1]:bb[3],bb[0]:bb[2]]*255).astype('uint8')))
 return b
SPRITE=None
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
def marker(d,xy,heading=0,size=7,burn=False):
 x,y=xy;ca,sa=cos(heading),sin(heading)
 pts=[(x+size*ca,y+size*sa),(x-size*.7*ca+size*.6*sa,y-size*.7*sa-size*.6*ca),(x-size*.7*ca-size*.6*sa,y-size*.7*sa+size*.6*ca)]
 d.polygon(pts,fill=(248,248,248),outline=(20,20,20))
 if burn:d.line((x-size*ca,y-size*sa,x-size*2.2*ca,y-size*2.2*sa),fill=(216,216,216),width=3)
def orbit_legend(d):
 # Opaque key is separate from the orbital diagram and outside note safe zone.
 d.rounded_rectangle((718,54,948,111),radius=5,fill=(14,14,14))
 text(d,(765,61),'FLIGHT TRACK',SMALL,(210,210,210))
 line(d,[(730,69),(756,69)],grey(210),2)
 text(d,(765,88),'ENGINE-OFF PATH',SMALL,(210,210,210))
 line(d,[(730,96),(756,96)],grey(200),2,5)
def L07(t):
 global SPRITE
 # South-polar projection. Earth is always below the ship; clockwise tangent
 # points right. Early near-tangent osculating trajectory intersects Earth.
 q=smooth(t/12)
 R=exp(float(np.interp(t,[0,2,4,6,7.5,10,12],np.log([4600,1600,560,260,178,172,171]))));rr=R*lerp(1.030,1.043,smooth(t/7.5))
 theta=-pi/2
 anchor=vlerp((452,288),(W*.5,68),smooth(t/7.3))
 c=(anchor[0]-rr*cos(theta),anchor[1]-rr*sin(theta))
 im=sky(12,170);sphere2(im,c,R)
 if t<3:
  ar=np.array(im);xx,yy=np.meshgrid(np.arange(W),np.arange(H));mask=(xx-c[0])**2+(yy-c[1])**2<=R*R;ar[mask]=(ar[mask]*lerp(.47,1,smooth(t/3))).astype('uint8');im=Image.fromarray(ar)
 d=ImageDraw.Draw(im)
 # A short growing solid track extends back along the same prograde tangent.
 points=[pxy(c,rr,a) for a in np.linspace(theta-lerp(.035,1.20,q),theta,150)]
 line(d,points,grey(225),3)
 # At apoapsis, Earth's surface intersects the osculating ellipse until
 # eccentricity falls beneath (rr-R)/(rr+R). End precisely at the surface.
 e=.92*(1-smooth(t/8.3))
 impact=e>(rr-R)/(rr+R)
 end=acos(np.clip((1-rr*(1-e)/R)/e,-1,1)) if impact else 2*pi
 pred=[]
 for a in np.linspace(0,end,400):
  radius=rr*(1-e)/(1-e*cos(a));pred.append(pxy(c,radius,theta+a))
 line(d,pred,grey(185),2,7)
 if impact:
  x,y=pred[-1]
  if 12<x<W-12 and 55<y<H-80:
   d.ellipse((x-5,y-5,x+5,y+5),outline=grey(244),width=2)
   text(d,(min(x+12,790),min(y+12,H-100)),'IMPACT',SMALL,grey(232))
 mp=pxy(c,rr,theta)
 if t<3.5:
  if SPRITE is None:SPRITE=ship_sprite()
  w=int(exp(lerp(log(430),log(19),smooth(t/3.5))));h=max(4,round(w*SPRITE.height/SPRITE.width))
  sp=SPRITE.resize((w,h),Image.Resampling.LANCZOS)
  im.paste(sp,(round(mp[0]-.70*w),round(mp[1]-h/2)),sp)
 else:marker(d,mp,theta+pi/2,7,t<10)
 if t>=10:text(d,(mp[0]+18,mp[1]+7),'275 km orbit',SMALL,grey(225))
 orbit_legend(d)
 return im
def escape_insert(t):
 r.clear((.012,.012,.012));r.camera((-90,12,70),(5,0,0),44)
 m=model(-21,-5,0,78);draw_ship(m);burn(m,9,l=50+25*smooth(t/1),w=1.25,space=.75,shipburn=True)
 return stars(r.image(),8,200)
def L08(t):
 if 3.6<=t<5.4:
  im=escape_insert(t-3.6);text(ImageDraw.Draw(im),(28,511),'GREY PLACEHOLDER: APPROVED FLOW INSERT 1.8 s',BOLD,grey(240));return im
 e=1.24*smooth((t-5.4)/2.9)
 R=lerp(171,83,smooth((t-5.4)/4.6));rr=R*1.043;c=vlerp((W*.5,68+171*1.043),(W*.33,H*.52),smooth((t-5.4)/4.6))
 theta=-pi/2+2*pi*min(1,t/3.3)
 im=sky(12,170);sphere2(im,c,R)
 if t<3:
  ar=np.array(im);xx,yy=np.meshgrid(np.arange(W),np.arange(H));mask=(xx-c[0])**2+(yy-c[1])**2<=R*R;ar[mask]=(ar[mask]*lerp(.47,1,smooth(t/3))).astype('uint8');im=Image.fromarray(ar)
 d=ImageDraw.Draw(im)
 orbit=[pxy(c,rr,a) for a in np.linspace(0,2*pi,300)]
 line(d,orbit,grey(118),1,7)
 if t<5.4:
  flown=[pxy(c,rr,a) for a in np.linspace(-pi/2,theta,300)]
  line(d,flown,grey(225),3);marker(d,pxy(c,rr,theta),theta+pi/2,7)
  text(d,(W*.70,H*.21),'ENGINES OFF',BOLD,grey(210))
 else:
  # Burn at pericentre; as e increases, the far side moves outward.
  start=-pi/2;theta_adv=smooth((t-5.4)/4.6)*2.02
  path=[];travel=[]
  for a in np.linspace(0,2*pi,700):
   den=1+e*cos(a)
   if den<=0:break
   dist=rr*(1+e)/den
   if dist>1800:break
   p=pxy(c,dist,start+a);path.append(p)
   if a<=theta_adv:travel.append(p)
  line(d,path,grey(178),2,7);line(d,travel,grey(240),3)
  if travel:
   xy=travel[-1];dd=travel[-2] if len(travel)>1 else (xy[0]-1,xy[1]);marker(d,xy,atan2(xy[1]-dd[1],xy[0]-dd[0]),7,True)
  bp=pxy(c,rr,start);d.ellipse((bp[0]-5,bp[1]-5,bp[0]+5,bp[1]+5),outline=grey(240),width=2)
  text(d,(bp[0]+12,bp[1]-17),'BURN POINT',SMALL,grey(215));text(d,(W*.71,105),'ESCAPE' if e>=1 else 'ELLIPTICAL PATH',BOLD,grey(220))
 orbit_legend(d);return im
planets=['Mercury','Venus','Earth','Mars','Jupiter','Saturn','Uranus','Neptune']
radii=np.array([27,49,73,96,145,189,227,261],dtype=float)
sizes=[3,5,6,4,14,12,8,8]
def solar_pos(i,t,c,z=1):
 # Clockwise face-on view, deliberately compressed distance; inner faster.
 speed=[.72,.55,.42,.32,.17,.113,.075,.055][i]
 angle=[-.7,1.0,-1.57,2.4,-.25,.9,2.65,3.65][i]+speed*t
 return pxy(c,radii[i]*z,angle),angle
def cubic(a,b,c,d,q):
 return tuple((1-q)**3*x+3*(1-q)**2*q*y+3*(1-q)*q*q*z+q**3*w for x,y,z,w in zip(a,b,c,d))
def L09(t):
 # The 2-D diagram is time-compressed, not a numerical mission integration.
 # Encounter is a smooth close-proximity turn in the *moving* Jovian frame.
 # Tangential velocities at joins are matched by cubic Hermite segments.
 origin=np.array([W*.48,H*.43]);z0=.79
 def pos(i,u):
  return np.array(solar_pos(i,u,origin,z0)[0])
 def jvel(u):
  return (pos(4,u+.001)-pos(4,u-.001))/.002
 a0,a1=-1.55,.74;ta,tb=4.6,6.5;rr=29
 def arc(u):
  a=lerp(a0,a1,(u-ta)/(tb-ta))
  return pos(4,u)+rr*np.array([cos(a),sin(a)])
 def av(u):
  a=lerp(a0,a1,(u-ta)/(tb-ta))
  return jvel(u)+rr*(a1-a0)/(tb-ta)*np.array([-sin(a),cos(a)])
 def herm(p0,v0,p1,v1,u,dur):
  f=u/dur
  return (2*f**3-3*f*f+1)*p0+(f**3-2*f*f+f)*v0*dur+(-2*f**3+3*f*f)*p1+(f**3-f*f)*v1*dur
 def route_at(u):
  if u<ta:return herm(pos(2,0),np.array([28.,-5.]),arc(ta),av(ta),u,ta)
  if u<=tb:return arc(u)
  return herm(arc(tb),av(tb),np.array([92.,410.]),np.array([-95.,8.]),u-tb,10-tb)
 q=smooth(t/3.2);z=lerp(4.3,1,q)
 # Pull away from Earth continuously; the route stays fixed in its projection.
 earth=pos(2,0);target=vlerp((W*.33,H*.52),tuple(earth),q)
 def project(p):return tuple(np.array(target)+(np.array(p)-earth)*z)
 c=project(origin);im=sky(9,260);d=ImageDraw.Draw(im)
 for i,rad in enumerate(radii):
  rz=rad*z*z0;d.ellipse((c[0]-rz,c[1]-rz,c[0]+rz,c[1]+rz),outline=grey(68),width=1)
 sphere2(im,c,lerp(25,16,q));d=ImageDraw.Draw(im)
 if t>=1.7:text(d,(c[0],c[1]+22),'Sun',SMALL,grey(215),'ma')
 for i,p in enumerate(planets):
  pt=project(pos(i,t));r1=sizes[i]*lerp(1.4,1,q);sphere2(im,pt,r1);d=ImageDraw.Draw(im)
  if i==5:d.ellipse((pt[0]-r1*1.55,pt[1]-r1*.45,pt[0]+r1*1.55,pt[1]+r1*.45),outline=grey(190))
  if t>=1.7:
   if i in (0,3):text(d,(pt[0]-r1-3,pt[1]-r1-5),p,SMALL,grey(182),'ra')
   else:text(d,(pt[0]+r1+3,pt[1]-r1-8),p,SMALL,grey(182))
 route=[project(route_at(u)) for u in np.linspace(0,10,501)]
 k=max(1,min(500,int(t*50)));line(d,route[:k+1],grey(232),3);line(d,route[k:],grey(143),2,7)
 xy=project(route_at(t));vv=route_at(min(10,t+.005))-route_at(max(0,t-.005));marker(d,xy,atan2(vv[1],vv[0]),8)
 if 4.1<t<7.7:
  jp=project(pos(4,t));v=jvel(t);v=v/np.linalg.norm(v)
  end=(jp[0]+v[0]*36,jp[1]+v[1]*36)
  line(d,[jp,end],grey(205),2);marker(d,end,atan2(v[1],v[0]),5)
  text(d,(jp[0]+76,jp[1]-47),'JUPITER ASSIST',BOLD,grey(230))
 return im
def lookback(t):
 q=smooth(t/2.8);r.clear((.012,.012,.012))
 r.camera(vlerp((9,35,145),(8,25,155),q),(0,32,0),44)
 m=model(-20,9,0,75)@roty(-22);draw_ship(m)
 im=stars(r.image(),10,330);d=ImageDraw.Draw(im)
 # Behind the right-facing ship, a brilliant Sun and a lone adjacent Earth.
 sx,sy=184,214
 d.rectangle((sx-23,sy-23,sx+58,sy+23),fill=grey(3))
 for rr,v in [(11,30),(7,76),(4,191),(2,255)]:
  d.ellipse((sx-rr,sy-rr,sx+rr,sy+rr),fill=grey(v))
 ex,ey=sx+29,sy-4
 d.point((ex,ey),fill=grey(255));d.point((ex+1,ey),fill=grey(210));d.point((ex,ey+1),fill=grey(190))
 return im
def L11(t):
 if t==0:return lookback(5)
 q=smooth(t/2)
 r.clear((.012,.012,.012));r.camera(vlerp((8,25,155),(8,8,148),q),vlerp((0,32,0),(0,0,0),q),44)
 m=model(lerp(-20,-35,q),lerp(9,-5,q),0,75)@roty(lerp(-22,0,q));draw_ship(m)
 im=stars(r.image(),10,330);d=ImageDraw.Draw(im)
 if q<.98:
  sx,sy=int(184-340*q),int(214+90*q);d.ellipse((sx-5,sy-5,sx+5,sy+5),fill=grey(235));d.point((sx+27,sy-4),fill=grey(225))
 return im
def L12(t):
 q=smooth((t-2.3)/.9);r.clear((.012,.012,.012))
 r.camera((5,8,lerp(72,140,q)),(0,0,0),44)
 m=model(-32,-8,0,75)
 if t>=3.2:
  a=smooth((t-3.2)/2.8);m=trans(74*a,12*a,0)@model(-32,-8,0,75)@scale(lerp(1,.25,a))
 if t<3.2:
  # Interior drive chamber placeholder: real ship, cutaway slab reveals approved ribbed axial chamber layout.
  for o in ship['hull']:r.draw(o,m,gray=.47,alpha=lerp(.20,.96,q))
  for o in ship['engine']:r.draw(o,m)
  chamber=m@trans(0,12,0)
  r.draw(tube,chamber@scale(3.2,16,3.2),.48,alpha=lerp(.88,.0,q))
  for j in range(12):
   r.draw(tube,chamber@trans(0,j*1.3,0)@scale(3.6,.24,3.6),.78,alpha=lerp(.95,.0,q))
  r.draw(tube,chamber@scale(.8,16,.8),.96,alpha=lerp(1,.0,q),emission=.9)
 else:draw_ship(m)
 im=r.image();im=aberrated_stars(im,smooth((t-3.2)/2.8))
 if t<2.3:
  d=ImageDraw.Draw(im);pt=r.project(tuple((m@np.array([0,21,0,1]))[:3]));d.line((pt[0],pt[1],pt[0]+85,pt[1]-80,pt[0]+228,pt[1]-80),fill=grey(218),width=2);text(d,(pt[0]+88,pt[1]-107),'AXIAL DRIVE • INTERNAL',BOLD,grey(218))
 return im
# Isotropic directions transformed by relativistic aberration. No streaks.
def aberrated_stars(im,q):
 rg=np.random.default_rng(223);cos0=rg.uniform(-1,1,1800);phi=rg.uniform(0,2*pi,1800)
 beta=.982*q
 cos1=(cos0+beta)/(1+beta*cos0)
 radial=240*np.sqrt(np.maximum(0,(1-cos1)/(1+cos1+1e-7)))
 x=lerp(W*.5,W*.83,q)+radial*np.cos(phi);y=H*.47+radial*np.sin(phi)
 d=ImageDraw.Draw(im)
 for i,(xx,yy) in enumerate(zip(x,y)):
  if not (1<xx<W-2 and 1<yy<H-2):continue
  if max(im.getpixel((int(xx),int(yy))))>40:continue
  bright=int(np.clip((73+i%111)*(1+q*(cos0[i]+.25)),27,244))
  r1=1 if i%17==0 and bright>140 else 0
  if r1:d.ellipse((xx-r1,yy-r1,xx+r1,yy+r1),fill=grey(bright))
  else:d.point((xx,yy),fill=grey(bright))
 return im
# One continuous face-on barred spiral, Sun on an arm at half-radius.
rng=np.random.default_rng(716)
count=86000
rad=np.sqrt(rng.uniform(0,1,count));arm=rng.integers(0,4,count)
a=arm*pi/2+(rad-.52)*5.9+rng.normal(0,.11+.10*rad,count)
gal=np.column_stack((rad*np.cos(a),rad*np.sin(a)))
bar=np.column_stack((rng.normal(0,.15,8000),rng.normal(0,.035,8000)))
gal=np.vstack([gal,bar])
sun_pos=np.array([.52,0.])
# Smooth light under the points, so an arm fills the camera before the whole disc.
gsize=1100
gim=np.zeros((gsize,gsize),dtype=np.float32)
p=np.round((gal*.47+.5)*(gsize-1)).astype(int)
inside=((p>=0)&(p<gsize)).all(axis=1);p=p[inside]
np.add.at(gim,(p[:,1],p[:,0]),1)
glow=Image.fromarray(np.clip(gim*42,0,255).astype('uint8')).filter(ImageFilter.GaussianBlur(11))
ga=np.asarray(glow).astype(float); ga=np.clip(ga*4,0,190).astype('uint8')
galaxy_glow=Image.fromarray(ga)
def mw_cloud(im,center,scale,fade=1):
 arr=np.asarray(im).copy()
 # projected smooth disc with continuous crop at all scales
 gsc=min(scale,2200);gc=np.array(center)+(scale-gsc)*sun_pos
 k=(gsize-1)*.47/gsc
 lum=galaxy_glow.transform((W,H),Image.Transform.AFFINE,(k,0,(gsize-1)*.5-gc[0]*k,0,k,(gsize-1)*.5-gc[1]*k),resample=Image.Resampling.BILINEAR)
 arr=np.maximum(arr,np.asarray(lum)[:,:,None]*fade).astype('uint8')
 p=gal*scale+np.array(center);inside=(p[:,0]>0)&(p[:,0]<W-1)&(p[:,1]>0)&(p[:,1]<H-1)
 ids=np.where(inside)[0];coords=np.round(p[ids]).astype(int);v=np.uint8((55+(ids%13)*10)*fade)
 for c in range(3):np.maximum.at(arr[:,:,c],(coords[:,1],coords[:,0]),v)
 return Image.fromarray(arr)
def L13(t):
 # Continuous log-scale path with overlapping star populations. Nearby stars
 # recede while the underlying spiral arm becomes visible, not a cut/fade to black.
 knots=[0,4,8,12,15];scales=[240000,18000,1050,210,182]
 size=exp(float(np.interp(t,knots,np.log(scales))))
 q=smooth((t-7)/6)
 center=np.array([W*.5,H*.39])-sun_pos*size*(1-q)
 im=sky(13,125)
 # Local and regional fields are deterministic nested points, panning/contracting
 # around the Sun. They fade only once the actual surrounding arm is resolved.
 im=mw_cloud(im,center,size,smooth((t-4.8)/3.0))
 d=ImageDraw.Draw(im)
 for idx,(start,stop,num) in enumerate([(0,6.4,1400),(2.4,8.8,2800)]):
  vis=smooth((t-start)/1.5) if idx else 1
  vis*=1-smooth((t-stop+2.2)/2.2)
  if vis<.002:continue
  rg=np.random.default_rng(98+idx);pts=rg.normal(0,1,(num,2))
  # Wide, rounded distribution, no hard-edged rectangle.
  zoom=exp(-.25*max(0,t-start));pts*=np.array([570,390])*zoom
  pts+=np.array([W*.5,H*.39])
  for j,(x,y) in enumerate(pts):
   if 1<x<W-2 and 1<y<H-2:
    g=int((102+(j%11)*14)*vis)
    if g>12:
     if j%8==0:d.ellipse((x-1,y-1,x+1,y+1),fill=grey(g))
     else:d.point((x,y),fill=grey(g))
 p=center+sun_pos*size
 if 0<p[0]<W and 0<p[1]<H:
  rr=lerp(5,2,smooth(t/8));d.ellipse((p[0]-rr,p[1]-rr,p[0]+rr,p[1]+rr),fill=grey(249))
  text(d,(p[0]+9,p[1]-15),'Sun',SMALL,grey(222))
 if t>11.5:
  y=429;d.line((W*.5-size,y,W*.5+size,y),fill=grey(170),width=1)
  text(d,(W*.5,y+7),'100,000 light years',SMALL,grey(225),'ma')
  p2=(p[0]+100*smooth((t-11.5)/3.5),p[1]-36*smooth((t-11.5)/3.5))
  line(d,[tuple(p),p2],grey(225),2);marker(d,p2,-.32,6)
 return im
plate=Image.open(INPUT/'plate-lit-4k.jpg').convert('RGB')
plate_gray=ImageOps.grayscale(plate).convert('RGB')
def L14(t):
 im=sky(14,170)
 if t<3:im=mw_cloud(im,(W*.5-430*smooth(t/3),H*.39),lerp(182,6,smooth(t/3)),1-smooth(t/3)*.6)
 if t>=1:
  w=max(4,int(exp(lerp(log(9),log(W),smooth((t-1)/6)))))
  h=int(w*plate_gray.height/plate_gray.width);p=plate_gray.resize((w,h),Image.Resampling.LANCZOS)
  # Galaxy fades into the background with a broad radial feather; never a
  # rectangular image edge. At the hold, exactly the provided greyscale plate.
  if t>=7:im=Image.new('RGB',(W,H),grey(14));im.paste(p,((W-w)//2,(H-h)//2))
  else:
   xx,yy=np.meshgrid(np.linspace(-1,1,w),np.linspace(-1,1,h));edge=np.sqrt(xx*xx+yy*yy)
   feather=np.clip((1.0-edge)/.45,0,1)
   alpha=(255*(feather+(1-feather)*smooth((t-5.2)/1.8))).astype('uint8')
   im.paste(p,((W-w)//2,(H-h)//2),Image.fromarray(alpha))
 return im
manifest=json.loads((ROOT.parent/'shot-manifest.json').read_text())
fun={f'L{i:02d}':globals().get(f'L{i:02d}') for i in range(1,15)};fun['L10']=lookback
def launch_frame(part,t):
 sh=next(x for x in part['shots'] if x['start_s']<=t<x['start_s']+x['duration_s'])
 local=t-sh['start_s'];im=fun[sh['id']](local)
 note=None
 if 'note'in sh and sh['note']['start_s']<=t<sh['note']['end_s']:note=sh['note']['text']
 # No diagnostic text on bookend picture. 1B opening exactly same as 1A end.
 if sh['id'] not in ['L10','L11','L14']:overlay(im,sh['id'],sh['title'],t,note)
 return im
def render_movie(name,duration,frame,sample=False):
 path=OUT/f'{name}.mp4';count=round(duration*FPS)
 p=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-an','-vf','fps=24','-c:v','libx264','-threads','2','-preset','fast','-crf','23','-pix_fmt','yuv420p','-movflags','+faststart',str(path)],stdin=subprocess.PIPE)
 start=time.time()
 for i in range(count):
  t=i/FPS;im=frame(t)
  if i==0:im.save(OUT/f'{name}-first.png')
  if i==count-1:im.save(OUT/f'{name}-last.png')
  p.stdin.write(im.convert('RGB').tobytes())
  if i%(FPS*5)==0:print(name,round(t,2),'s /',duration,'elapsed',round(time.time()-start),flush=True)
 p.stdin.close();assert p.wait()==0;print('DONE',path,path.stat().st_size,flush=True)
 return path
if __name__=='__main__' and 'launch' in sys.argv:
 for part in manifest['parts'][:2]:
  render_movie(f'cosmos-{part["id"]}-grey-previs',part['duration_s'],lambda t:launch_frame(part,t))
# Doors: project actual folded-panel form as 3D rigid four-panel accordion per side.
# The live Home reference is the exact site laptop plate, not a baked room film for production.
base=ImageOps.grayscale(Image.open(INPUT/'room-day-one.webp')).convert('RGB')
fitw=round(H*base.width/base.height);fitx=(W-fitw)//2
room_plate=Image.new('RGB',(W,H),grey(14));room_plate.paste(base.resize((fitw,H),Image.Resampling.LANCZOS),(fitx,0))
# Measured glass aperture as supplied by Claude. Cut-off corners in exact same placement.
ax0=round(fitx+fitw*.311);ax1=round(fitx+fitw*.754);ay0=round(H*.081);ay1=round(H*.436)
aw,ah=ax1-ax0,ay1-ay0
mask_window=Image.new('L',(W,H),0);md=ImageDraw.Draw(mask_window);corn=round(aw*.06)
md.polygon([(ax0+corn,ay0),(ax1-corn,ay0),(ax1,ay0+corn),(ax1,ay1-corn),(ax1-corn,ay1),(ax0+corn,ay1),(ax0,ay1-corn),(ax0,ay0+corn)],fill=255)
door_cache={}
def panel_layer(q,unlock=0):
 key=(round(q,4),round(unlock,4))
 if key in door_cache:return door_cache[key]
 r.clear((0,1,0));r.camera((0,0,10),(0,0,0),orthoheight=2.385,near=.1,far=40)
 # Outer side hinge fixed to frame, with 0.2m recession into side jamb.
 for side in (-1,1):
  inward=-side;a=acos(clamp(1-q))
  thick=.042;pw=.53;dx=pw*cos(a)+thick*sin(a)
  x=side*(2.12+.21*smooth((q-.93)/.07));z=0
  for i in range(4):
   # Alternating z displacement folds leaves in stack; each leaf is rigid.
   dz=pw*sin(a)*(1 if i%2==0 else -1)
   cx=x+inward*dx*.5;cz=z+dz*.5
   angle=-degrees(atan2(dz,inward*max(.0001,dx)))
   if angle>90:angle-=180
   if angle<-90:angle+=180
   mm=trans(cx,0,cz)@roty(angle)
   r.draw(cube,mm@scale(pw+.006,1.98,.052),.34)
   # heavy panels, raised structural stiffeners and hinge cylinder edges
   for y in [-.82,.82]:
    r.draw(cube,mm@trans(0,y,.036)@scale(pw-.02,.08,.038),.47)
   for xx in [-.21,.21]:
    r.draw(cube,mm@trans(xx,0,.036)@scale(.035,1.78,.045),.46)
   r.draw(cube,mm@trans(0,.05,.032)@scale(pw-.09,.29,.070),.40)
   if i==3:
    # Closure latch separates from central seam before panel fold.
    r.draw(cube,mm@trans(inward*.21,0,.07)@scale(.10*(1-.75*unlock),.32,.06),.64)
   x+=inward*dx;z+=dz
 im=r.image();a=np.asarray(im);alpha=np.where((a[:,:,1]>180)&(a[:,:,0]<30)&(a[:,:,2]<30),0,255).astype('uint8')
 # crop 16:9 viewport to project window aspect and preserve its measured corners.
 cy=H//2;hh=round(W*ah/aw);box=(0,cy-hh//2,W,cy+(hh-hh//2));rgba=im.convert('RGBA');rgba.putalpha(Image.fromarray(alpha))
 layer=rgba.crop(box).resize((aw,ah),Image.Resampling.LANCZOS)
 # Keep cache small; closing calls reuse the exact same reversible geometry function.
 if len(door_cache)<230:door_cache[key]=layer
 return layer
def home(q,unlock=0,zoom=0):
 lit=.54+.46*smooth(q)
 im=ImageEnhance.Brightness(room_plate).enhance(lit)
 # Aperture's original galaxy remains luminous throughout, hidden by the animated geometry.
 if q>0:im.paste(room_plate,(0,0),mask_window)
 else:im.paste(Image.new("RGB",(W,H),grey(25)),(0,0),mask_window)
 if q<.9999:
  layer=panel_layer(q,unlock);alpha=Image.new('L',(W,H),0);alpha.paste(layer.getchannel('A'),(ax0,ay0))
  alpha=Image.fromarray(np.minimum(np.asarray(alpha),np.asarray(mask_window)))
  door=Image.new('RGB',(W,H),grey(0));door.paste(layer.convert('RGB'),(ax0,ay0));im.paste(door,(0,0),alpha)
 # Identical inverse viewport transform; exact source positioning at identity.
 if zoom>0:
  z=lerp(1,1.91,smooth(zoom));cx=lerp(W*.5,(ax0+ax1)*.5,smooth(zoom));cy=lerp(H*.5,(ay0+ay1)*.5,smooth(zoom))
  ww=W/z;hh=H/z
  im=im.transform((W,H),Image.Transform.EXTENT,(cx-ww/2,cy-hh/2,cx+ww/2,cy+hh/2),resample=Image.Resampling.BICUBIC)
 return im
def door_open(t):
 if t<1:q,u,z=0,0,0
 elif t<3:q,u,z=0,0,(t-1)/2
 elif t<8:
  v=t-3;u=smooth(v/.6);q=smooth((v-.6)/4.4);z=1
 elif t<10:q,u,z=1,1,1
 else:q,u,z=1,1,1-(t-10)/3
 # Freeze identity on exact last displayed frame so it joins Home.
 if t>=13-1/FPS:z=0
 return home(q,u,z)
def door_close(t):
 if t<2:q,u,z=1,1,t/2
 elif t<6:
  v=t-2;q=1-smooth(v/3.55);u=1-smooth((v-3.55)/.45);z=1
 else:q,u,z=0,0,1-(t-6)/2
 if t>=8-1/FPS:z=0
 return home(q,u,z)
if __name__=='__main__' and 'doors' in sys.argv:
 for name,dur,fn in [('cosmos-2-open-grey-previs',13,door_open),('cosmos-2-close-grey-previs',8,door_close)]:
  render_movie(name,dur,fn)
