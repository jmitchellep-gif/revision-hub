"""Headless OpenGL ES grey-previs renderer, no paid services; original project assets."""
import os, ctypes as C, ctypes.util, struct, json
import numpy as np
from math import *
from pathlib import Path
from PIL import Image
from scipy.spatial.transform import Rotation
os.environ.setdefault('EGL_PLATFORM','surfaceless')
os.environ.setdefault('LP_NUM_THREADS','5')
E=C.CDLL('libEGL.so.1'); G=C.CDLL('libGLESv2.so.2')
I=C.c_int; U=C.c_uint; F=C.c_float; P=C.c_void_p; S=C.c_char_p
def bind(lib,n,r,*a):
 f=getattr(lib,n);f.restype=r;f.argtypes=a;return f
eglGetDisplay=bind(E,'eglGetDisplay',P,P)
eglInitialize=bind(E,'eglInitialize',I,P,P,P)
eglBindAPI=bind(E,'eglBindAPI',I,U)
eglChooseConfig=bind(E,'eglChooseConfig',I,P,P,P,I,P)
eglCreatePbufferSurface=bind(E,'eglCreatePbufferSurface',P,P,P,P)
eglCreateContext=bind(E,'eglCreateContext',P,P,P,P,P)
eglMakeCurrent=bind(E,'eglMakeCurrent',I,P,P,P,P)
def arr(*a):return (I*len(a))(*a)
for n,r,a in [('glCreateShader',U,[U]),('glShaderSource',None,[U,I,P,P]),('glCompileShader',None,[U]),('glGetShaderiv',None,[U,U,P]),('glGetShaderInfoLog',None,[U,I,P,P]),('glCreateProgram',U,[]),('glAttachShader',None,[U,U]),('glLinkProgram',None,[U]),('glUseProgram',None,[U]),('glGetUniformLocation',I,[U,S]),('glUniformMatrix4fv',None,[I,I,U,P]),('glUniform4f',None,[I,F,F,F,F]),('glUniform3f',None,[I,F,F,F]),('glUniform1f',None,[I,F]),('glGenBuffers',None,[I,P]),('glBindBuffer',None,[U,U]),('glBufferData',None,[U,C.c_ssize_t,P,U]),('glVertexAttribPointer',None,[U,I,U,U,I,P]),('glEnableVertexAttribArray',None,[U]),('glDrawArrays',None,[U,I,I]),('glViewport',None,[I,I,I,I]),('glClearColor',None,[F,F,F,F]),('glClear',None,[U]),('glEnable',None,[U]),('glDisable',None,[U]),('glReadPixels',None,[I,I,I,I,U,U,P]),('glDepthMask',None,[U]),('glBlendFunc',None,[U,U]),('glScissor',None,[I,I,I,I]),('glGetString',S,[U])]:
 globals()[n]=bind(G,n,r,*a)
def mat():return np.eye(4,dtype='f')
def trans(x=0,y=0,z=0):
 m=mat();m[:3,3]=[x,y,z];return m
def scale(x=1,y=None,z=None):
 if y is None:y=x
 if z is None:z=x
 return np.diag([x,y,z,1]).astype('f')
def rotz(deg):
 a=radians(deg);c,s=cos(a),sin(a);m=mat();m[:2,:2]=[[c,-s],[s,c]];return m
def roty(deg):
 a=radians(deg);c,s=cos(a),sin(a);m=mat();m[:3,:3]=[[c,0,s],[0,1,0],[-s,0,c]];return m
def rotx(deg):
 a=radians(deg);c,s=cos(a),sin(a);m=mat();m[:3,:3]=[[1,0,0],[0,c,-s],[0,s,c]];return m
def unit(v):
 v=np.asarray(v,dtype='f');return v/np.linalg.norm(v)
def view(eye,target,up=(0,1,0)):
 e=np.array(eye,dtype='f'); f=unit(np.array(target)-e);r=unit(np.cross(f,up));u=np.cross(r,f)
 m=mat();m[:3,:3]=[r,u,-f];m[:3,3]=-m[:3,:3]@e;return m
def persp(fov,aspect,near=1,far=20000):
 f=1/tan(radians(fov)/2);m=np.zeros((4,4),'f');m[0,0]=f/aspect;m[1,1]=f;m[2,2]=(far+near)/(near-far);m[2,3]=2*far*near/(near-far);m[3,2]=-1;return m
def ortho(w,h,near=1,far=20000):
 m=mat();m[0,0]=2/w;m[1,1]=2/h;m[2,2]=-2/(far-near);m[2,3]=-(far+near)/(far-near);return m
VERT=b'''#version 300 es
layout(location=0) in vec3 p;layout(location=1) in vec3 n;
uniform mat4 mvp;uniform mat4 model;out vec3 N;out vec3 P;
void main(){gl_Position=mvp*vec4(p,1.0);N=normalize(mat3(model)*n);P=(model*vec4(p,1.0)).xyz;}'''
FRAG=b'''#version 300 es
precision mediump float;in vec3 N;in vec3 P;uniform vec4 shade;uniform vec3 light;uniform float emission;out vec4 outcol;
void main(){vec3 normal=normalize(N);float d=max(dot(normal,normalize(light)),0.0);float f=0.30+0.65*d+0.10*max(dot(normal,vec3(0.0,0.8,0.5)),0.0);outcol=vec4(shade.rgb*mix(f,1.0,emission),shade.a);}'''
class Mesh:
 def __init__(self,data,gray=.75,name=''):
  self.n=len(data);self.gray=gray;self.name=name;self.buf=U()
  glGenBuffers(1,C.byref(self.buf));glBindBuffer(0x8892,self.buf);data=np.ascontiguousarray(data,dtype='f')
  glBufferData(0x8892,data.nbytes,data.ctypes.data,0x88E4)
class Renderer:
 def __init__(self,w=960,h=540):
  self.w=w;self.h=h
  d=eglGetDisplay(None);a=I();b=I();assert eglInitialize(d,C.byref(a),C.byref(b))
  assert eglBindAPI(0x30A0)
  cfg=P();num=I();assert eglChooseConfig(d,arr(0x3033,1,0x3040,0x40,0x3024,8,0x3023,8,0x3022,8,0x3021,8,0x3025,24,0x3038),C.byref(cfg),1,C.byref(num))
  surf=eglCreatePbufferSurface(d,cfg,arr(0x3057,w,0x3056,h,0x3038));ctx=eglCreateContext(d,cfg,None,arr(0x3098,3,0x3038));assert eglMakeCurrent(d,surf,surf,ctx)
  print('GPU',glGetString(0x1F01))
  self.program=glCreateProgram()
  for shader_type,code in [(0x8B31,VERT),(0x8B30,FRAG)]:
   sh=glCreateShader(shader_type);s=S(code);glShaderSource(sh,1,C.byref(s),None);glCompileShader(sh);status=I();glGetShaderiv(sh,0x8B81,C.byref(status))
   if not status.value:
    msg=C.create_string_buffer(2048);glGetShaderInfoLog(sh,2048,None,msg);raise ValueError(msg.value)
   glAttachShader(self.program,sh)
  glLinkProgram(self.program);glUseProgram(self.program)
  self.u={x:glGetUniformLocation(self.program,x.encode()) for x in ['mvp','model','shade','light','emission']};glEnable(0x0B71);glEnableVertexAttribArray(0);glEnableVertexAttribArray(1);self.data=np.empty((h,w,4),np.uint8);self.vp=(0,0,w,h)
 def clear(self,bg=(.055,.06,.07),vp=None):
  self.vp=vp or (0,0,self.w,self.h);glViewport(*self.vp);glEnable(0x0C11);glScissor(*self.vp);glClearColor(*bg,1);glClear(0x4000|0x100);glDisable(0x0C11)
 def camera(self,eye,target,fov=40,orthoheight=None,up=(0,1,0),near=1,far=20000):
  self.eye=eye;self.vm=view(eye,target,up);aspect=self.vp[2]/self.vp[3];self.pm=ortho(orthoheight*aspect,orthoheight,near,far) if orthoheight else persp(fov,aspect,near,far)
  self.pv=self.pm@self.vm
 def project(self,p):
  a=self.pv@np.array([*p,1]); a=a[:3]/a[3];x,y,w,h=self.vp;return (x+(a[0]+1)*w/2,self.h-y-(a[1]+1)*h/2)
 def draw(self,mesh,model=None,gray=None,alpha=1,emission=0):
  if model is None:model=mat()
  glUniformMatrix4fv(self.u['mvp'],1,0,np.ascontiguousarray((self.pv@model).T,dtype='f').ctypes.data)
  glUniformMatrix4fv(self.u['model'],1,0,np.ascontiguousarray(model.T,dtype='f').ctypes.data)
  g=mesh.gray if gray is None else gray
  if isinstance(g,(tuple,list)):rgb=g
  else:rgb=(g,g,g)
  glUniform4f(self.u['shade'],*rgb,alpha);glUniform3f(self.u['light'],-.4,.8,.7);glUniform1f(self.u['emission'],emission)
  if alpha<1:glEnable(0x0BE2);glBlendFunc(0x302,0x303);glDepthMask(0)
  glBindBuffer(0x8892,mesh.buf);glVertexAttribPointer(0,3,0x1406,0,24,None);glVertexAttribPointer(1,3,0x1406,0,24,P(12));glDrawArrays(4,0,mesh.n)
  if alpha<1:glDepthMask(1);glDisable(0x0BE2)
 def group(self,meshes,model=None):
  for mesh in meshes:self.draw(mesh,model)
 def image(self):
  glReadPixels(0,0,self.w,self.h,0x1908,0x1401,self.data.ctypes.data)
  return Image.fromarray(np.flipud(self.data).copy(),'RGBA').convert('RGB')
def load_glb(path,groups=lambda name:'main',gray_factor=1):
 with open(path,'rb') as f:
  h=f.read(20);d=json.loads(f.read(struct.unpack('<I',h[12:16])[0]));n,_=struct.unpack('<II',f.read(8));buf=f.read(n)
 def acc(i):
  a=d['accessors'][i];v=d['bufferViews'][a['bufferView']];dtype={5126:'<f4',5125:'<u4',5123:'<u2',5121:'u1'}[a['componentType']];dims={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}[a['type']];off=v.get('byteOffset',0)+a.get('byteOffset',0);item=np.dtype(dtype).itemsize
  return np.ndarray((a['count'],dims),dtype,buffer=buf,offset=off,strides=(v.get('byteStride',dims*item),item))
 buckets={};bounds={}
 def walk(i,parent):
  n=d['nodes'][i];m=parent.copy()
  if 'matrix' in n:m=m@np.array(n['matrix']).reshape((4,4),order='F')
  else:
   r=mat();r[:3,:3]=Rotation.from_quat(n.get('rotation',[0,0,0,1])).as_matrix()
   m=m@trans(*n.get('translation',[0,0,0]))@r@scale(*n.get('scale',[1,1,1]))
  if 'mesh' in n:
   name=n.get('name','');g=groups(name)
   if g is not None:
    for p in d['meshes'][n['mesh']]['primitives']:
     pa=p['attributes'];pos=acc(pa['POSITION']).astype('f');norm=acc(pa['NORMAL']).astype('f') if 'NORMAL'in pa else np.tile([0,1,0],(len(pos),1)).astype('f')
     pos=pos@m[:3,:3].T+m[:3,3];norm=norm@np.linalg.inv(m[:3,:3]);norm/=np.maximum(np.linalg.norm(norm,axis=1,keepdims=True),1e-9)
     if 'indices'in p:idx=acc(p['indices']).ravel();pos=pos[idx];norm=norm[idx]
     if name not in bounds:bounds[name]=[pos.min(0),pos.max(0)]
     mt=d.get('materials',[{}])[p.get('material',0)];col=mt.get('pbrMetallicRoughness',{}).get('baseColorFactor',[.72,.72,.72,1])
     gray=max(.16,min(.9,.35+.52*sum(col[:3])/3))*gray_factor;gray=round(gray*12)/12
     buckets.setdefault((g,gray),[]).append(np.column_stack([pos,norm]))
  for j in n.get('children',[]):walk(j,m)
 for i in d['scenes'][d.get('scene',0)]['nodes']:walk(i,mat())
 out={}
 for (g,gray),data in buckets.items():out.setdefault(g,[]).append(Mesh(np.concatenate(data),gray,g))
 print(Path(path).name,{g:sum(x.n for x in v) for g,v in out.items()})
 return out,bounds
def sphere_mesh(seg=20,rings=12):
 data=[]
 def p(i,j): a=2*pi*i/seg;b=pi*j/rings;return np.array([sin(b)*cos(a),cos(b),sin(b)*sin(a)])
 for j in range(rings):
  for i in range(seg):
   for a,b in [(i,j),(i+1,j),(i+1,j+1),(i,j),(i+1,j+1),(i,j+1)]:
    q=p(a,b);data.append([*q,*q])
 return Mesh(data)
def cylinder_mesh(seg=24,taper=1):
 data=[]
 for i in range(seg):
  a=2*pi*i/seg;b=2*pi*(i+1)/seg
  v=[(cos(a),0,sin(a)),(cos(b),0,sin(b)),(taper*cos(b),1,taper*sin(b)),(taper*cos(a),1,taper*sin(a))]
  for j in [0,1,2,0,2,3]:
   q=v[j];n=unit([q[0],1-taper,q[2]]);data.append([*q,*n])
  for h,rr,nn in [(0,1,-1),(1,taper,1)]:
   for q in [(0,h,0),(rr*cos(a),h,rr*sin(a)),(rr*cos(b),h,rr*sin(b))]:data.append([*q,0,nn,0])
 return Mesh(data)
def cube_mesh():
 data=[]
 for axis in range(3):
  for sign in [-1,1]:
   other=[i for i in range(3) if i!=axis];p=[];n=[0,0,0];n[axis]=sign
   for a,b in [(-1,-1),(1,-1),(1,1),(-1,1)]:
    v=[0,0,0];v[axis]=sign/2;v[other[0]]=a/2;v[other[1]]=b/2;p.append(v)
   for i in (0,1,2,0,2,3):data.append([*p[i],*n])
 return Mesh(data)
