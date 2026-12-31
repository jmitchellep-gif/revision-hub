"""Stage 3 standalone catch finish. Deterministic CPU GL, actual approved GLBs, no online assets.
Run: python render_catch.py --out /tmp/catch --width 1920 --fps 24
"""
import sys, os, argparse, time, subprocess
from pathlib import Path
ROOT=Path(__file__).resolve().parent
sys.path.insert(0,str(ROOT.parent/'previs'))
os.environ['LP_NUM_THREADS']=os.environ.get('CATCH_THREADS','4')
from renderer import *
from PIL import ImageFilter, ImageEnhance
from scipy.ndimage import gaussian_filter
import random
p=argparse.ArgumentParser()
p.add_argument('--supersample',type=float,default=1);p.add_argument('--out',default='/tmp/catch');p.add_argument('--width',type=int,default=1920);p.add_argument('--fps',type=int,default=24);p.add_argument('--stills',default='');p.add_argument('--seconds',type=float,default=8)
args=p.parse_args(); OUT=Path(args.out);OUT.mkdir(parents=True,exist_ok=True)
FW=args.width;FH=FW*9//16;W=int(FW*args.supersample); H=W*9//16
r=Renderer(W,H)
def makeprog(v,f):
 program=glCreateProgram()
 for typ,source in ((0x8B31,v),(0x8B30,f)):
  sh=glCreateShader(typ);source=S(source.encode());glShaderSource(sh,1,C.byref(source),None);glCompileShader(sh);status=I();glGetShaderiv(sh,0x8B81,C.byref(status))
  if not status.value:
   msg=C.create_string_buffer(6000);glGetShaderInfoLog(sh,6000,None,msg);raise ValueError(msg.value.decode())
  glAttachShader(program,sh)
 glLinkProgram(program);return program
def uniform(prog,name):return glGetUniformLocation(prog,name.encode())
def m4(pr,n,m):glUniformMatrix4fv(uniform(pr,n),1,0,np.ascontiguousarray(m.T,dtype='f').ctypes.data)
def u3(pr,n,v):glUniform3f(uniform(pr,n),*v)
def u4(pr,n,v):glUniform4f(uniform(pr,n),*v)
def u1(pr,n,v):glUniform1f(uniform(pr,n),v)
def meshdraw(mesh):
 glBindBuffer(0x8892,mesh.buf);glVertexAttribPointer(0,3,0x1406,0,24,None);glVertexAttribPointer(1,3,0x1406,0,24,P(12));glDrawArrays(4,0,mesh.n)
HEAD='''#version 300 es
precision highp float;
'''
NOISE='''
float hash(vec3 s){s=fract(s*.3183099+vec3(.11,.28,.73));s*=17.;return fract(s.x*s.y*s.z*(s.x+s.y+s.z));}
float noise(vec3 q){
 vec3 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);
 return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);
}
float fbm(vec3 q){return .56*noise(q)+.28*noise(q*2.07+17.)+.12*noise(q*4.11-8.);}
vec3 tone(vec3 x){x=max(x*.92,vec3(0.));vec3 ac=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);return pow(clamp(ac,0.,1.),vec3(1./2.2));}
vec3 environment(vec3 d){
 float h=max(d.y,0.); float sund=pow(max(dot(d,normalize(vec3(-.86,.055,-.48))),0.),18.);
 vec3 sky=mix(vec3(.078,.105,.172),vec3(.0025,.008,.028),pow(h,.43));
 sky+=vec3(.58,.20,.042)*sund*exp(-h*5.);
 if(d.y<0.)sky=mix(vec3(.012,.02,.037),sky,exp(d.y*10.));
 return sky;
}
'''
VS=HEAD+'''layout(location=0) in vec3 p;layout(location=1) in vec3 n;
uniform mat4 mvp,model;out vec3 N;out vec3 P;out vec3 local;
void main(){gl_Position=mvp*vec4(p,1);N=normalize(mat3(model)*n);P=(model*vec4(p,1)).xyz;local=p;}'''
FS=HEAD+NOISE+'''in vec3 N;in vec3 P;in vec3 local;out vec4 outcol;
uniform vec3 eye,firepos,base;uniform float metallic,rough,kind,burn,t;uniform sampler2D shadowTex;uniform mat4 shadowPV;
float sunshadow(vec3 p,vec3 n){vec4 a=shadowPV*vec4(p+n*.13,1.);vec3 q=a.xyz/a.w*.5+.5;if(any(lessThan(q,vec3(0.)))||any(greaterThan(q,vec3(1.))))return 1.;float z=0.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){float d=texture(shadowTex,q.xy+vec2(i,j)*1.7/1536.).r;z+=step(q.z-.0018,d);}return z/9.;}
void main(){
 vec3 n=kind==6.?normalize(vec3(local.x,0.,local.z)):normalize(N),v=normalize(eye-P),sun=normalize(vec3(-.86,.27,-.32)),ref=reflect(-v,n);
 float ndl=max(dot(n,sun),0.),ndv=max(dot(n,v),0.);float sh=sunshadow(P,n);ndl*=mix(.22,1.,sh);
 vec3 amb=environment(n)*.55;
 vec3 diffuse=base*(amb+vec3(1.1,.70,.34)*ndl*.85+vec3(.025,.055,.13)*max(n.z,0.)*.55);
 vec3 reflected=environment(ref);
 // Broad warm low-horizon reflection across brushed steel; diffuse sky from above.
 float band=exp(-pow((ref.y-.085)/(.11+rough*.15),2.));
 reflected+=vec3(.55,.27,.095)*band*(.18+.82*max(0.,dot(ref,vec3(-.95,0,-.31))));
 reflected+=vec3(.95,.50,.21)*pow(max(dot(ref,normalize(vec3(-.9,.06,.15))),0.),8.)+vec3(.22,.37,.68)*pow(max(dot(ref,normalize(vec3(.42,.12,.89))),0.),6.);
 float panel=1.+.018*sin(local.y*28.)+.022*sin(local.y*1.92+local.x*3.)+.03*(noise(local*vec3(2.2,9.,2.2))-.5);
 float spec=pow(max(dot(ref,sun),0.),mix(160.,8.,rough));
 vec3 fres=base+(1.-base)*pow(1.-ndv,5.);
 vec3 light=vec3(1.0,.60,.27)*spec*.38*sh;
 vec3 c=mix(diffuse,(reflected*fres*(.8+.65*metallic)+light)*panel,metallic*.90);
 // Near-ground landing burn illuminates the real hull and nearby tower members.
 vec3 d=firepos-P;float dd=dot(d,d);float nearfire=burn*130./(dd+48.)*max(dot(n,normalize(d)),.03);
 c+=vec3(1.,.43,.125)*nearfire*(.34+base);
 if(P.y<13. && kind!=3.){float rd=length(P.xz);c+=vec3(1.,.45,.11)*(burn*.43*exp(-rd*rd/640.)+ .095*exp(-abs(rd-166.)*.17)+.11*exp(-abs(rd-14.)*.35));}
 if(kind==1.)c=vec3(2.8,1.45,.55); // actual pad lights
 if(kind==2.)c=vec3(2.0,.12,.046); // aviation lights
 if(kind==3.){ // water, analytic ripples
   float fall=1./(1.+length(P-eye)*.016);vec3 rip=normalize(vec3(.018*sin(P.z*.52+P.x*.20+t*.8)*fall+.012*sin(P.z*1.35-P.x*.17+t)*fall,1.,.027*sin(P.x*.32+P.z*.8+t*.45)*fall));
   vec3 rr=reflect(-v,rip);c=environment(rr)*(.54+.38*pow(1.-max(dot(v,rip),0.),2.));
   c*=.92+.18*noise(vec3(P.x*.32,P.z*.07,t*.11));
 }
 if(kind==4.)c*=.74+.28*fbm(P*.045);
 if(kind==5.)c*=.82+.25*fbm(P*.1);
 float fog=1.-exp(-length(eye-P)/(kind==3.?1800.:4600.));
 vec3 dir=normalize(P-eye);vec3 farSky=environment(dir)+vec3(.10,.038,.008)*exp(-pow((dir.y-.02)/.08,2.));c=mix(c,farSky,fog);
 if(kind==6.)c*=.96;
 if(kind==7.)c*=.79+.33*fbm(local*vec3(.26,1.2,.26));
 if(kind==8.){float dseam=abs(fract((local.y-3.53)/1.83+.5)-.5)*1.83;float aa=.015+fwidth(local.y)*.6;float line=1.-smoothstep(.008,aa,dseam);c*=1.-.045*line;c*=.94+.12*fbm(local*vec3(1.4,5.5,1.4));}outcol=vec4(tone(c),1.);
}'''
SURF=makeprog(VS,FS)
# True directional shadow depth pass for tower, arm and booster interaction.
for n,ret,params in [('glGenFramebuffers',None,[I,P]),('glBindFramebuffer',None,[U,U]),('glGenTextures',None,[I,P]),('glBindTexture',None,[U,U]),('glTexImage2D',None,[U,I,I,I,I,I,U,U,P]),('glTexParameteri',None,[U,U,I]),('glFramebufferTexture2D',None,[U,U,U,U,I]),('glDrawBuffers',None,[I,P]),('glReadBuffer',None,[U]),('glCheckFramebufferStatus',U,[U]),('glActiveTexture',None,[U]),('glUniform1i',None,[I,I])]:
 globals()[n]=bind(G,n,ret,*params)
SHADOW=makeprog(HEAD+'layout(location=0) in vec3 p;uniform mat4 mvp;void main(){gl_Position=mvp*vec4(p,1.);}',HEAD+'void main(){}')
fbo=U();tex=U();glGenFramebuffers(1,C.byref(fbo));glGenTextures(1,C.byref(tex));glBindTexture(0x0DE1,tex);glTexImage2D(0x0DE1,0,0x81A6,1536,1536,0,0x1902,0x1405,None)
for a,b in [(0x2801,0x2600),(0x2800,0x2600),(0x2802,0x812F),(0x2803,0x812F)]:glTexParameteri(0x0DE1,a,b)
glBindFramebuffer(0x8D40,fbo);glFramebufferTexture2D(0x8D40,0x8D00,0x0DE1,tex,0);zero=U(0);glDrawBuffers(1,C.byref(zero));glReadBuffer(0);assert glCheckFramebufferStatus(0x8D40)==0x8CD5;glBindFramebuffer(0x8D40,0)
SHADOW_PV=ortho(265,260,40,1150)@view((-390,200,-145),(0,85,0))
SKYVS=HEAD+'''out vec2 uv;void main(){uv=vec2((gl_VertexID==1)?3.:-1.,(gl_VertexID==2)?3.:-1.);gl_Position=vec4(uv,1.,1.);}'''
SKYFS=HEAD+NOISE+'''in vec2 uv;out vec4 outcol;uniform mat4 invpv;uniform vec3 eye;uniform float t;
void main(){
 vec4 p=invpv*vec4(uv,1.,1.);vec3 d=normalize(p.xyz/p.w-eye);
 vec3 c=environment(d);
 float hh=max(d.y,0.);
 float haze=exp(-pow((d.y-.02)/.08,2.));
 c+=vec3(.10,.038,.008)*haze;
 // Layered high cirrus, thin dusk clouds. Distant and coherent through camera motion.
 // Two atmospheric cloud sheets with perspective compression at the horizon.
 vec2 plane=d.xz/(max(d.y,.008)+.13);
 vec3 q=vec3(plane.x*1.6,plane.y*1.6,.17);
 float n=fbm(q+vec3(t*.006,0,0)), n2=fbm(q*2.9+vec3(9.,2.,0.));
 float mask=smoothstep(.46,.64,n*.72+n2*.28)*smoothstep(.004,.04,hh)* exp(-hh*2.);
 float rim=smoothstep(.38,.62,fbm(q+vec3(-.16,0,-.05)))*haze;
 c=mix(c,c*.37+vec3(.12,.042,.012)*rim,mask*.82);
 vec3 cir=vec3(plane.x*4.,plane.y*1.5,8.);
 float circ=smoothstep(.54,.72,fbm(cir+t*.002))*smoothstep(.07,.19,hh);
 c=mix(c,c*.77+vec3(.04,.03,.024),circ*.35);
 vec3 st=d*650.;float stars=step(.9969,hash(floor(st)))*(1.-smoothstep(.12,.48,length(fract(st)-.5)))*smoothstep(.25,.62,hh);
 c+=vec3(.035,.045,.069)*stars;
 outcol=vec4(tone(c),1.);
}'''
SKY=makeprog(SKYVS,SKYFS)
FXVS=HEAD+'''layout(location=0) in vec3 p;out vec2 xy;uniform mat4 mvp;
void main(){xy=p.xy;gl_Position=mvp*vec4(p,1.);}'''
FXFS=HEAD+NOISE+'''in vec2 xy;out vec4 outcol;uniform float mode,t,seed,amount,age;uniform vec3 fxColor;uniform float flameWidth;
void main(){
 if(mode<.5){ // narrow near-ground exhaust jet; bright shock cells and fading turbulent sleeve
   float s=(1.-xy.y)*.5;
   float taper=.50+.43*s+.13*sin(s*43.7+seed*.1);
   float turb=fbm(vec3(xy.x*3.2,s*14.-t*4.8,seed+1.));
   float x=abs(xy.x+.028*sin(22.*s-9.*t+seed));
   float envelope=(1.-smoothstep(taper*.50,taper,x))*(1.-smoothstep(.72,1.,s));
   float core=exp(-pow(x/(.17+.10*s+.07*cos(s*43.7)),2.))*exp(-s*2.1);
   float mach=pow(.5+.5*cos(s*43.7-0.14*sin(t*5.+seed)),5.)*exp(-2.4*s);
   float intensity=1.1*envelope*(.20+turb)+1.4*core+2.8*mach*exp(-pow(x/(.22+.12*s),2.));
   vec3 color=mix(vec3(.85,.25,.055),vec3(1.0,.87,.58),clamp(core*1.65+mach*.5,0.,1.));
   color=mix(color,vec3(.65,.83,1.),(1.-smoothstep(.00,.12,s))*.55);
   float a=amount*clamp(envelope*(.50+core+mach*.35),0.,1.)*(.75+.25*turb);
   outcol=vec4(tone(color*intensity*2.8),a);
 }else {
   // 8-sample procedural cloud ellipsoid: a coherent turbulent density field, not solid spheres.
   float r2=dot(xy,xy);if(r2>=1.)discard;
   float depth=sqrt(1.-r2),den=0.,lighting=0.;
   vec3 shift=vec3(seed*1.71,seed*2.8,seed*.56);
   for(int i=0;i<8;i++){
     float z=mix(-depth,depth,(float(i)+.5)/8.);
     vec3 q=vec3(xy,z);
     float n=fbm(q*3.3+shift+vec3(age*.13,age*.32,age*.09));
     float envelope=1.-smoothstep(.47,1.,length(q));
     float d=max(0.,n-.32)*envelope*2.6;
     den+=d*depth*.28;lighting+=d*(.28+.72*clamp((q.y-q.x)*.65+.5,0.,1.))*depth*.28;
   }
   float a=(1.-exp(-den*3.9))*amount;
   vec3 c=fxColor*(.26+1.13*lighting/(den+.02)); 
   c=mix(c,vec3(.15,.18,.24),.20*clamp(age/4.,0.,1.));
   outcol=vec4(tone(c),a);
 }
}'''
FX=makeprog(FXVS,FXFS)
quad=Mesh([[-1,-1,0,0,0,1],[1,-1,0,0,0,1],[1,1,0,0,0,1],[-1,-1,0,0,0,1],[1,1,0,0,0,1],[-1,1,0,0,0,1]])
def load(path,group):
 with open(path,'rb') as f:
  h=f.read(20);d=json.loads(f.read(struct.unpack('<I',h[12:16])[0]));n,_=struct.unpack('<II',f.read(8));buf=f.read(n)
 def acc(i):
  a=d['accessors'][i];v=d['bufferViews'][a['bufferView']];dtype={5126:'<f4',5125:'<u4',5123:'<u2',5121:'u1'}[a['componentType']];dims={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}[a['type']];off=v.get('byteOffset',0)+a.get('byteOffset',0);it=np.dtype(dtype).itemsize
  return np.ndarray((a['count'],dims),dtype,buffer=buf,offset=off,strides=(v.get('byteStride',dims*it),it))
 buckets={};bounds={};mats={}
 def walk(i,parent):
  n=d['nodes'][i];m=parent.copy()
  if 'matrix' in n:m=m@np.array(n['matrix']).reshape((4,4),order='F')
  else:
   rr=mat();rr[:3,:3]=Rotation.from_quat(n.get('rotation',[0,0,0,1])).as_matrix()
   m=m@trans(*n.get('translation',[0,0,0]))@rr@scale(*n.get('scale',[1,1,1]))
  if 'mesh' in n:
   name=n.get('name','');g=group(name)
   if g is not None:
    for pp in d['meshes'][n['mesh']]['primitives']:
     pa=pp['attributes'];pos=acc(pa['POSITION']).astype('f');norm=acc(pa['NORMAL']).astype('f')
     pos=pos@m[:3,:3].T+m[:3,3];norm=norm@np.linalg.inv(m[:3,:3]);norm/=np.maximum(np.linalg.norm(norm,axis=1,keepdims=True),1e-9)
     a,b=pos.min(0),pos.max(0)
     if name in bounds:a=np.minimum(a,bounds[name][0]);b=np.maximum(b,bounds[name][1])
     bounds[name]=(a,b)
     if 'indices'in pp:idx=acc(pp['indices']).ravel();pos=pos[idx];norm=norm[idx]
     mt=d['materials'][pp.get('material',0)];k=mt['name'];pr=mt.get('pbrMetallicRoughness',{});col=pr.get('baseColorFactor',[1,1,1,1])[:3]
     if k=='apron':col=[.17,.18,.195]
     if k=='Steel weld seams':col=[.49,.54,.57];pr={'metallicFactor':.84,'roughnessFactor':.29}
     kind={'warm':1.,'red':2.,'riml':1.,'lip':1.,'water':3.,'conc':4.,'apron':4.,'hill':5.,'Steel weld seams':6.,'steel':7.,'far':7.,'304-style brushed stainless - visual':8.}.get(k,0.)
     mats[k]=(col,pr.get('metallicFactor',1.),pr.get('roughnessFactor',1.),kind)
     buckets.setdefault((g,k),[]).append(np.column_stack([pos,norm]))
  for j in n.get('children',[]):walk(j,m)
 for i in d['scenes'][d.get('scene',0)]['nodes']:walk(i,mat())
 out={}
 for (g,k),data in buckets.items():out.setdefault(g,[]).append((Mesh(np.concatenate(data),name=k),mats[k]))
 return out,bounds
INPUT=Path(os.environ.get('COSMOS_INPUTS','/tmp/cosmos-film-inputs'))
site,sb=load(INPUT/'launch-site.glb',lambda n:'arm' if n=='o.003' else 'main')
booster,bb=load(INPUT/'starship-booster.glb',lambda n:'booster')
PAD=roty(180)@trans(0,0,459.715637)
engines=sorted([(v[0]+v[1])/2 for k,v in bb.items() if k.startswith('Booster engine ') and k.rsplit(' ',1)[-1].isdigit()],key=lambda v:v[0]**2+v[2]**2)
print('actual engine counts',len(engines),flush=True)
rng=random.Random(244)
cloudseeds=[(rng.random(),rng.random(),rng.random(),rng.random()) for _ in range(82)]
def clamp(x):return max(0,min(1,x))
def smooth(x):x=clamp(x);return x*x*(3-2*x)
def lerp(a,b,q):return a+(b-a)*q
def render(t):
 # shot local t=0..8 corresponds L05 seconds 3..11
 T=t+3.
 y=72+33*(1-clamp((T-3)/4.5))**2;x=12*(1-smooth((T-6)/1.2))
 close=smooth((T-7.2)/1.6);throttle=smooth(t/.25)*(1-smooth((T-8.95)/.25))
 # Entire booster stays in frame. Ease camera slowly down and forward, settle at catch.
 q=.38*smooth((t-1.2)/3.1)+.62*smooth((t-5.3)/1.9)
 eye=(lerp(47,83,q),lerp(16,93,q),lerp(193,113,q))
 target=(-7,lerp(85,118,q),0)
 r.clear((.05,.07,.12));r.camera(eye,target,lerp(54,42,q),near=14,far=50000)
 glUseProgram(SKY);glDisable(0x0B71);m4(SKY,'invpv',np.linalg.inv(r.pv));u3(SKY,'eye',eye);u1(SKY,'t',t);glDrawArrays(4,0,3);glEnable(0x0B71)
 # Build the shadow map at this exact time, then sample it in the main camera.
 models=[(site['main'],PAD)]
 for side in (-1,1):
  M=trans(0,-8,0)@scale(1,1,side)@trans(-9.9,0,7.6)@roty(lerp(-40,9.33,close))@trans(9.9,0,-7.6)@PAD
  models.append((site['arm'],M))
 models.append((booster['booster'],trans(x,y,0)))
 glBindFramebuffer(0x8D40,fbo);glViewport(0,0,1536,1536);glClear(0x100);glUseProgram(SHADOW)
 for g,M in models:
  m4(SHADOW,'mvp',SHADOW_PV@M)
  for mesh,material in g:meshdraw(mesh)
 glBindFramebuffer(0x8D40,0);glViewport(0,0,W,H)
 glUseProgram(SURF);glActiveTexture(0x84C0);glBindTexture(0x0DE1,tex);glUniform1i(uniform(SURF,'shadowTex'),0);m4(SURF,'shadowPV',SHADOW_PV);u3(SURF,'eye',eye);u3(SURF,'firepos',(x,y-5,0));u1(SURF,'burn',throttle*(1.0 if T<5.4 else .40));u1(SURF,'t',t)
 def group(g,m):
  m4(SURF,'mvp',r.pv@m);m4(SURF,'model',m)
  for mesh,(col,metal,rough,kind) in g:
   u3(SURF,'base',col);u1(SURF,'metallic',metal);u1(SURF,'rough',rough);u1(SURF,'kind',kind);meshdraw(mesh)
 group(site['main'],PAD)
 for side in (-1,1):
  M=trans(0,-8,0)@scale(1,1,side)@trans(-9.9,0,7.6)@roty(lerp(-40,9.33,close))@trans(9.9,0,-7.6)@PAD
  group(site['arm'],M)
 m=trans(x,y,0);group(booster['booster'],m)
 # Actual mesh nozzles determine each plume's 3D origin; 13 inner engines reduce to centre 3.
 fx=[]
 cam=np.array(eye);right=r.vm[0,:3];up=r.vm[1,:3]
 def addfx(pos,rx,ry,mode,amount,seed,age,col):
  if amount<=.005:return
  fx.append((np.linalg.norm(cam-np.array(pos)),pos,rx,ry,mode,amount,seed,age,col))
 for i,e in enumerate(engines[:13]):
  amt=throttle*(1-smooth((T-5.25)/.21) if i>=3 else 1.)
  if amt<.005:continue
  length=lerp(32.,24.,smooth((T-5.1)/.65));width=.90+(.17 if i<3 else 0.)
  pos=(x+e[0],y-.04-length*.5,e[2]);addfx(pos,width,length*.5,0.,amt,float(i)*1.7,0.,(1,1,1))
 # A diffuse common sheath around the individual jets (the flame merges downstream).
 if throttle>.005:
  l=lerp(38,28,smooth((T-5.1)/.65))
  addfx((x,y-l*.5,0),lerp(3.6,1.9,smooth((T-5.1)/.65)),l*.5,0.,.63*throttle,99.,0.,(1,1,1))
 # Warm turbulent condensation below exhaust, advects downward, forms broad steam over deluge base.
 for i,(a,b,c,d) in enumerate(cloudseeds[:24]):
  age=(t*.76+a)%1.;fade=smooth(age/.15)*(1-smooth((age-.76)/.24))
  travel=age*(y-11);width=1.6+age*8.8;rad=age*4.4*(.6+b)
  pos=(x+sin(i*2.4)*rad+4.5*age*age,y-9-travel,cos(i*2.4)*rad)
  strength=.64*fade*throttle*(.62 if T>5.4 else 1.)
  addfx(pos,width*(1+b*.4),width*(1.7+c*.5),1.,strength,i*.43,age,(.46,.30,.20))
 if throttle>.005:
  span=max(8,y-15-18)
  addfx((x+1.5,12+span*.5,0),5.4,span*.5,1.,.19*throttle,12.7,t,(.43,.37,.30))
 # Pad interaction: continuing steam spreads radially and persists after engine cutoff.
 for i,(a,b,c,d) in enumerate(cloudseeds[24:]):
  birth=.30+a*3.7
  age=t-birth
  if age<0:continue
  theta=i*2.39996;rad=8.+age*(5.7+3*b);sx=cos(theta)*rad+x*.35;sz=sin(theta)*rad
  height=3.5+c*6+age*(1.2+d*2.8);size=4.0+age*1.65+b*4.5
  visibility=smooth(age/.7)*(1-smooth((age-4.2)/3.3))
  heat=throttle*exp(-rad*rad/1500.)
  col=(.28+.52*heat,.35+.16*heat,.44-.14*heat)
  addfx((sx,height,sz),size*1.6,size*.80,1.,visibility*.86,i*.91,age,col)
 # Draw back-to-front; depth test against approved geometry, depth writes off for transparent media.
 glUseProgram(FX);u1(FX,'t',t);glEnable(0x0BE2);glBlendFunc(0x302,0x303);glDepthMask(0)
 for dd,pos,rx,ry,mode,amount,seed,age,col in sorted(fx,reverse=True,key=lambda z:z[0]):
  M=mat();M[:3,0]=right*rx;M[:3,1]=(np.array([0,1,0]) if mode<.5 else up)*ry;M[:3,2]=np.cross(M[:3,0],M[:3,1]);M[:3,3]=pos
  m4(FX,'mvp',r.pv@M);u1(FX,'mode',mode);u1(FX,'amount',amount);u1(FX,'seed',seed);u1(FX,'age',age);u3(FX,'fxColor',col);meshdraw(quad)
 glDepthMask(1);glDisable(0x0BE2)
 im=np.array(r.image())
 # Restrained optical bloom on flame and pad lights, not indiscriminate blur. Slight filmic vignette.
 f=im.astype('float32')/255.; luminosity=np.max(f,axis=2);bright=f*np.clip((luminosity-.76)/.24,0,1)[...,None]
 bsmall=Image.fromarray(np.clip(bright*255,0,255).astype('uint8')).resize((W//4,H//4),Image.Resampling.BILINEAR)
 bloom=np.asarray(bsmall.filter(ImageFilter.GaussianBlur(max(1,W/960))).resize((W,H),Image.Resampling.BILINEAR)).astype('float32')/255.*.48+np.asarray(bsmall.filter(ImageFilter.GaussianBlur(max(2,W/296))).resize((W,H),Image.Resampling.BILINEAR)).astype('float32')/255.*.27
 f=np.clip(f+bloom,0,1);f=np.clip((f-.10)*1.035+.095,0,1);f*=VIGN
 arr=np.clip(f*255+.5,0,255).astype('uint8');return np.asarray(Image.fromarray(arr).resize((FW,FH),Image.Resampling.LANCZOS)) if args.supersample>1 else arr
yy,xx=np.mgrid[-1:1:complex(0,H),-1:1:complex(0,W)];VIGN=(1.-.16*(xx**2+yy**2)/2.)[...,None].astype('float32')
if args.stills:
 for t in map(float,args.stills.split(',')):
  tic=time.time();im=render(t);name=OUT/f'catch-{t:05.2f}.png';Image.fromarray(im).save(name);print(name,'seconds',time.time()-tic,flush=True)
else:
 mp4=OUT/'cosmos-catch-finished-sample.mp4';cmd=['ffmpeg','-hide_banner','-loglevel','error','-y','-f','rawvideo','-pixel_format','rgb24','-video_size',f'{FW}x{FH}','-framerate',str(args.fps),'-i','-','-an','-c:v','libx264','-preset','medium','-crf','19','-pix_fmt','yuv420p','-movflags','+faststart','-threads','2',str(mp4)]
 enc=subprocess.Popen(cmd,stdin=subprocess.PIPE);tic=time.time()
 n=int(args.fps*args.seconds)
 for i in range(n):
  im=render(i/args.fps);enc.stdin.write(im.tobytes())
  if i%args.fps==0 or i==n-1:print(f'{i+1}/{n} frames {(time.time()-tic):.1f}s',flush=True)
 enc.stdin.close();assert enc.wait()==0
 print(mp4,flush=True)
