"""Cosmos Starship: ship and booster. Blender 4.3.
Run: blender -b -t 4 --python starship-model.py -- --out ./output
Writes starship-ship.glb and starship-booster.glb, each standing on z = 0, in metres.
ChatGPT's starship-v4-master.py with John's corrections of 25 Dec 2026, plus the booster.
An artist's prediction, not engineering data. Blender: Z up; +Y heat-tile side; -Y window side.
"""
import bpy, math, os, sys, argparse
import numpy as np
from mathutils import Vector
from math import sin, cos, pi, sqrt, radians

p=argparse.ArgumentParser()
p.add_argument('--out',default='.')
args=p.parse_args(sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else [])
os.makedirs(args.out,exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
sc.unit_settings.system='METRIC'
sc.unit_settings.length_unit='METERS'
sc.unit_settings.scale_length=1
D=9.0
R=D/2
LENGTH=70.
NOSE_BASE=52.
NOSE_LENGTH=LENGTH-NOSE_BASE
# Nose, d metres below the tip. Rounded profile for the top 4 m, tangent ogive with a
# spherical tip below 8 m, blended between, so the nose meets the barrel with no crease.
TIP_R=1.0
OGIVE=19.386 # length of the pointed ogive that gives an 18 m nose once its tip is rounded
RHO=(R*R+OGIVE**2)/(2*R)
SPHERE_Z=sqrt((RHO-TIP_R)**2-(RHO-R)**2)
def radius(z):
    if z<=NOSE_BASE: return R
    d=max(0,LENGTH-z);u=1-d/NOSE_LENGTH
    rounded=R*sqrt(max(0,1-u**1.25))
    h=SPHERE_Z+TIP_R-d
    ogive=sqrt(max(0,RHO*RHO-h*h))+R-RHO
    t=min(1,max(0,(d-4)/4));t=t*t*(3-2*t)
    return rounded*(1-t)+ogive*t

def collection(name):
    c=bpy.data.collections.new(name)
    sc.collection.children.link(c)
    return c
H=collection('01 Hull and TPS')
F=collection('02 Forward flap assemblies')
A=collection('03 Aft flap assemblies')
W=collection('04 Window and hinged shutters')
E=collection('05 Engine bay - conceptual nine')
B=collection('06 Booster')
def move(obj, coll):
    for old in list(obj.users_collection): old.objects.unlink(obj)
    coll.objects.link(obj)
    return obj

def material(name, color, metallic=0, roughness=.5):
    m=bpy.data.materials.new(name);m.diffuse_color=(*color,1);m.use_nodes=True
    n=m.node_tree.nodes.get('Principled BSDF')
    n.inputs['Base Color'].default_value=(*color,1)
    n.inputs['Metallic'].default_value=metallic
    n.inputs['Roughness'].default_value=roughness
    return m
steel=material('304-style brushed stainless - visual',(.49,.54,.57),.84,.29)
weld=material('Steel weld seams',(.27,.29,.30),.70,.45)
edge=material('Dark stainless edge/hinge',(.17,.18,.19),.85,.34)
frame=material('Machined stainless window frame',(.55,.57,.58),.8,.27)
glass=material('Dark structural glazing',(.014,.027,.039),0,.30)
gasket=material('Graphite window gasket',(.015,.016,.018),.1,.66)
tps=material('Windward matte ceramic hex TPS',(.055,.06,.067),.06,.79)
bellmat=material('Nozzle heat-resistant grey alloy',(.24,.25,.26),.74,.43)
bellin=material('Dark unlit nozzle interior',(.043,.045,.047),.52,.64)

# Repeating texture: 12 across by 12 pairs of staggered flat-top hexes.
# Nearest-center hex distance gives narrow dark grout and slightly variegated ceramic faces.
# UV coordinates are physical metres / repeat size, shared between hull and flap surfaces.
N=768
cols=12
rows=12
tile_r=.13 # visual, approximate; 26 cm point-to-point tile width
tile_period_x=cols*1.5*tile_r
tile_period_y=rows*sqrt(3)*tile_r
xx,yy=np.meshgrid(np.arange(N,dtype=np.float32)/N*cols*1.5,np.arange(N,dtype=np.float32)/N*rows*sqrt(3))
i0=np.floor(xx/1.5).astype(np.int32)
best=np.full_like(xx,1e6)
shade=np.zeros_like(xx)
for di in [-1,0,1]:
    i=i0+di
    j0=np.floor((yy-(i%2)*sqrt(3)/2)/sqrt(3)).astype(np.int32)
    for dj in [-1,0,1]:
        j=j0+dj
        dx=np.abs(xx-i*1.5);dy=np.abs(yy-(j+(i%2)*.5)*sqrt(3))
        d=np.maximum(dy/(sqrt(3)/2),(dx+dy/sqrt(3)))
        mask=d<best
        best=np.where(mask,d,best)
        shade=np.where(mask,((i%cols*11939+j%rows*19391)%101)/100,shade)
g=np.clip((.97-best)/.065,0,1)
grain=.002*(np.sin(xx*87.56+yy*37.21)+np.cos(xx*21.17-yy*78.98))
gray=(.008+g*(.065+.025*shade)+grain).clip(0,1)
rgba=np.stack([gray*.93,gray*.98,gray*1.05,np.ones_like(gray)],axis=2).astype('float32')
img=bpy.data.images.new('Repeating hex tile atlas (packed)',width=N,height=N,alpha=True)
img.colorspace_settings.name='sRGB'
img.pixels.foreach_set(rgba.ravel())
img.pack()
nodes=tps.node_tree.nodes
tex=nodes.new('ShaderNodeTexImage');tex.image=img;tex.extension='REPEAT'
tps.node_tree.links.new(tex.outputs['Color'],nodes.get('Principled BSDF').inputs['Base Color'])
# bevel is in geometry for flap edges; tiles use baked albedo for portable GLB.

def mesh(name, verts, faces, material, coll, uv=None, smooth=False):
    data=bpy.data.meshes.new(name+' Mesh')
    data.from_pydata(verts,[],faces);data.update()
    obj=bpy.data.objects.new(name,data);coll.objects.link(obj)
    obj.data.materials.append(material)
    if smooth:
        for face in data.polygons:face.use_smooth=True
    if uv:
        layer=data.uv_layers.new(name='UVMap')
        for loop in data.loops: layer.data[loop.index].uv=uv[loop.vertex_index]
    return obj
def add_bevel(obj,width=.04,segments=3):
    b=obj.modifiers.new('Rounded machined edges','BEVEL');b.width=width;b.segments=segments
    return b
def box(name,loc,scale,mat,coll,bevel=.03):
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc)
    o=move(bpy.context.object,coll);o.name=name;o.dimensions=scale
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);o.data.materials.append(mat)
    if bevel:add_bevel(o,bevel)
    return o
def cyl(name,loc,rad,depth,mat,coll,vertices=48):
    bpy.ops.mesh.primitive_cylinder_add(vertices=vertices,radius=rad,depth=depth,location=loc)
    o=move(bpy.context.object,coll);o.name=name;o.data.materials.append(mat)
    for f in o.data.polygons: f.use_smooth=len(f.vertices)==4
    return o
def line(name,points,r,mat,coll):
    cu=bpy.data.curves.new(name+' Curve','CURVE');cu.dimensions='3D';cu.bevel_depth=r;cu.bevel_resolution=1
    s=cu.splines.new('POLY');s.points.add(len(points)-1)
    for co,pt in zip(s.points,points):co.co=(*pt,1)
    o=bpy.data.objects.new(name,cu);coll.objects.link(o);o.data.materials.append(mat)
    return o

# Two perfectly matched hull half meshes. 180-degree windward ceramic zone.
# Unique texture map follows circumference of full-diameter barrel; nose taper changes projected pitch.
zs=[0,.10,.22,.8,1.5]+list(np.arange(2,52,.8))+[70-18*(1-k/60)**2 for k in range(61)]
for name,theta0,theta1,mat in [('Windward TPS hull',0,pi,tps),('Leeward stainless hull',pi,2*pi,steel)]:
    v=[];f=[];uv=[];na=72
    for z in zs:
        r=radius(z)
        for k in range(na+1):
            a=theta0+(theta1-theta0)*k/na
            v.append((r*cos(a),r*sin(a),z))
            uv.append((R*(a-theta0)/tile_period_x,z/tile_period_y))
    for j in range(len(zs)-1):
        for i in range(na):
            k=j*(na+1)+i
            f.append((k,k+1,k+na+2,k+na+1))
    o=mesh(name,v,f,mat,H,uv,True)
    o['material_zone']='windward' if name.startswith('Windward') else 'leeward'
# Thin restrained welded ring seams on stainless only.
for n,z in enumerate(np.arange(1.55,69,2.30)):
    rad=radius(z)+.004
    line('Leeward ring seam %02d'%n,[(rad*cos(a),rad*sin(a),z) for a in np.linspace(pi,2*pi,73)],.011,weld,H)
for n,a in enumerate([pi*1.25,pi*1.75]):
    line('Leeward longitudinal seam %d'%n,[((radius(z)+.004)*cos(a),(radius(z)+.004)*sin(a),z) for z in zs if z<69],.009,weld,H)
cyl('Aft heat shield deck',(0,0,2.63),R-.13,.25,edge,E)
# Four-sided tapered flaps, mirrored by X, two material faces and thin dark perimeter.
# The four vertices define each articulation planform; bevel by narrow cross-section.
def flap(name,sign,shape,coll,thickness):
    # shape coordinates are (positive x, z) clockwise when viewed from leeward
    v=[(sign*x,y,z) for y in [-thickness/2,thickness/2] for x,z in shape]
    faces=[(0,1,2,3),(7,6,5,4),(0,4,5,1),(1,5,6,2),(2,6,7,3),(3,7,4,0)]
    if sign<0:faces=[tuple(reversed(f)) for f in faces]
    # Ensure face normals face outward.
    uv=[(x/tile_period_x,z/tile_period_y) for x,y,z in v]
    o=mesh(name,v,faces,steel,coll,uv)
    o.data.materials.append(tps);o.data.materials.append(edge)
    for i,f in enumerate(o.data.polygons):f.material_index=[0,1,2,2,2,2][i]
    add_bevel(o,.045,3)
    # Pivot approximates hinge axis through root, retained explicitly for later articulation.
    root1=Vector(v[0]);root2=Vector(v[3]);pivot=(root1+root2)*.5; pivot.y=0
    bpy.ops.object.select_all(action='DESELECT');bpy.context.view_layer.objects.active=o;o.select_set(True)
    sc.cursor.location=pivot
    bpy.ops.object.origin_set(type='ORIGIN_CURSOR')
    o.select_set(False)
    o['hinge_axis_blender_xyz']=list((root2-root1).normalized())
    o['neutral_pose']='deployed fixed visual review'
    return o
# ChatGPT's leading and lower edge angles, trimmed to a 13.9 m span (1.54 hull widths).
TIP_X=6.95
LEAD=lambda x:65.90-.7763*(x-1.84)
LOWER=lambda x:60.35-.2706*(x-3.58)
def root(edge_line):
    x=1.
    while x<radius(edge_line(x))-.06:x+=.005
    return (x,edge_line(x))
forward=[root(LOWER),(TIP_X,LOWER(TIP_X)),(TIP_X,LEAD(TIP_X)),root(LEAD)]
aft=[(R-.07,.4),(8.65,.4),(8.65,9.65),(R-.07,16.5)]
for sign,side in [(1,'starboard'),(-1,'port')]:
    for typ,shape,coll,thickness in [('Forward',forward,F,.19),('Aft',aft,A,.31)]:
        o=flap(typ+' flap '+side,sign,shape,coll,thickness)
        pts=[(sign*x,0,z) for x,z in (shape[0],shape[3])]
        line(typ+' root hinge '+side,pts,.105 if typ=='Forward' else .15,edge,coll)
# Window: a flat pane in a flat-faced housing, so flat shutters can swing shut on it.
# Local coordinates: x across, s up the hull, h out from it.
zc=59.35
WIN_W,WIN_H,BAR=2.6,4.5,.35
BORDER=.30;FACE=.20
slope=(radius(zc+.5)-radius(zc-.5))
T=Vector((0,-slope,1)).normalized();NORM=Vector((0,-1,-slope)).normalized()
ORIGIN=Vector((0,-radius(zc),zc))
def at(x,s,h):return tuple(ORIGIN+Vector((x,0,0))+T*s+NORM*h)
def outline(w,h,rc,s0=0,samples=10):
    pts=[]
    for cx,cs,a0 in [(w/2-rc,h/2-rc,0),(-w/2+rc,h/2-rc,90),(-w/2+rc,-h/2+rc,180),(w/2-rc,-h/2+rc,270)]:
        for a in np.linspace(radians(a0),radians(a0+90),samples):
            pts.append((cx+rc*cos(a),s0+cs+rc*sin(a)))
    return pts
def slab(name,pts,h0,h1,mat):
    n=len(pts);v=[at(x,s,h0) for x,s in pts]+[at(x,s,h1) for x,s in pts]
    f=[tuple(range(n))[::-1],tuple(range(n,2*n))]+[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)]
    return mesh(name,v,f,mat,W)
def frame_ring(name,outer,inner,h0,h1,mat):
    n=len(outer);v=[at(x,s,h) for pts,h in [(outer,h0),(outer,h1),(inner,h1),(inner,h0)] for x,s in pts]
    f=[(k*n+i,k*n+(i+1)%n,((k+1)%4)*n+(i+1)%n,((k+1)%4)*n+i) for k in range(4) for i in range(n)]
    return mesh(name,v,f,mat,W)
def rivets(name,pts,h,r=.045):
    v=[];f=[]
    for x,s in pts:
        k=len(v);v+=[at(x+r*cos(a),s+r*sin(a),h) for a in np.linspace(0,2*pi,10,endpoint=False)]
        v+=[at(x+r*.6*cos(a),s+r*.6*sin(a),h+r*.6) for a in np.linspace(0,2*pi,10,endpoint=False)]
        f+=[(k+i,k+(i+1)%10,k+10+(i+1)%10,k+10+i) for i in range(10)]+[tuple(range(k+10,k+20))]
    return mesh(name,v,f,frame,W,smooth=True)
def spaced(w,h,step,s0=0):
    nx=round(w/step);ns=round(h/step)
    return [(-w/2+w*i/nx,s0+e*h/2) for i in range(nx+1) for e in (-1,1)]+[(e*w/2,s0-h/2+h*j/ns) for j in range(1,ns) for e in (-1,1)]
inner=outline(WIN_W,WIN_H,.30);outer=outline(WIN_W+2*BORDER,WIN_H+2*BORDER,.50)
slab('Window glass',outline(WIN_W+.1,WIN_H+.1,.32),-.6,FACE-.10,glass)
add_bevel(frame_ring('Window frame',outer,inner,-1.0,FACE,frame),.03,2)
frame_ring('Window gasket',inner,outline(WIN_W-.08,WIN_H-.08,.27),-.2,FACE-.05,gasket)
add_bevel(slab('Window centre bar',[(-BAR/2,-WIN_H/2-.02),(BAR/2,-WIN_H/2-.02),(BAR/2,WIN_H/2+.02),(-BAR/2,WIN_H/2+.02)],-.3,FACE,frame),.03,2)
rivets('Window frame rivets',spaced(WIN_W+BORDER+.04,WIN_H+BORDER+.04,.30),FACE)
# Each shutter is hinged on the frame edge beside it. 0 degrees = shut, 186 = folded back on the hull.
OPEN=186;GAP=.07;THICK=.12;LAP=.12
hinge_s=WIN_H/2+BORDER+.10
SHUTTERS=[]
def join(parts,name):
    bpy.ops.object.select_all(action='DESELECT')
    for o in parts:
        bpy.context.view_layer.objects.active=o;o.select_set(True)
        for m in list(o.modifiers):bpy.ops.object.modifier_apply(modifier=m.name)
    bpy.context.view_layer.objects.active=parts[0];bpy.ops.object.join();parts[0].name=name;return parts[0]
for name,up in [('Upper shutter',1),('Lower shutter',-1)]:
    h0=FACE+GAP;w=WIN_W+.36
    lo,hi=sorted((up*.01,up*(hinge_s-.04)))
    mid=(lo+hi)/2;tall=hi-lo
    parts=[slab(name,outline(w,tall,.10,mid),h0,h0+THICK,steel)]
    add_bevel(parts[0],.02,2)
    parts.append(frame_ring(name+' rim',outline(w,tall,.10,mid),outline(w-.36,tall-.36,.10,mid),h0+THICK-.01,h0+THICK+.05,frame))
    parts.append(rivets(name+' rivets',spaced(w-.18,tall-.18,.30,mid),h0+THICK+.05,.035))
    # The inside face shows when the shutter is folded back, so it is framed too.
    parts.append(frame_ring(name+' inner rim',outline(w-.03,tall-.03,.10,mid),outline(w-.36,tall-.36,.10,mid),h0-.04,h0+.01,frame))
    parts.append(rivets(name+' inner rivets',spaced(w-.18,tall-.18,.30,mid),h0-.04,-.028))
    if up==1: # lip that laps over the lower shutter
        parts.append(slab(name+' lip',[(-w/2+.05,-LAP),(w/2-.05,-LAP),(w/2-.05,.05),(-w/2+.05,.05)],h0+THICK+.055,h0+THICK+.095,frame))
    sh=join(parts,name)
    pivot=at(0,up*hinge_s,h0+THICK/2)
    sc.cursor.location=pivot;bpy.ops.object.origin_set(type='ORIGIN_CURSOR');sh.select_set(False)
    sh['hinge']='local X axis; 0 = shut';sh['open_degrees_blender_x']=-up*OPEN
    sh.rotation_euler.x=radians(-up*OPEN)
    SHUTTERS.append(sh)
    line(name+' hinge',[at(-w/2+.15,up*hinge_s,h0+THICK/2),at(w/2-.15,up*hinge_s,h0+THICK/2)],.085,edge,W)
# Simplified proposed nine-engine deck; no interior, thrust plumbing or asserted official dimensions.
def bell(name,x,y,exit_r,z_bottom,z_top,throat,coll=E):
    # Lathe open bell surface followed by inner surface; dark interior, grey exit rim.
    pts=[(z_bottom,exit_r),(z_bottom+.07,exit_r*.982),(z_bottom+(z_top-z_bottom)*.3,exit_r*.78),(z_bottom+(z_top-z_bottom)*.68,throat*1.28),(z_top,throat)]
    n=48;v=[]
    for z,r in pts+[(z,r*.90) for z,r in reversed(pts)]:
        for a in np.linspace(0,2*pi,n,endpoint=False):v.append((x+r*cos(a),y+r*sin(a),z))
    f=[]
    for j in range(10):
        for i in range(n):f.append((j*n+i,j*n+(i+1)%n,((j+1)%10)*n+(i+1)%n,((j+1)%10)*n+i))
    o=mesh(name,v,f,bellmat,coll,smooth=True);o.data.materials.append(bellin)
    for j,face in enumerate(o.data.polygons):face.material_index=int(5<=j//n<=8)
    o['visual_assumption']='proposed engine layout; unconfirmed nozzle dimensions'
for k in range(6):
    a=k*pi/3
    bell('Vacuum engine %02d'%(k+1),2.93*cos(a),2.93*sin(a),1.25,.05,2.55,.34)
for k in range(3):
    a=k*2*pi/3+pi/6
    bell('Central sea-level engine %02d'%(k+1),.88*cos(a),.88*sin(a),.69,.12,2.08,.27)
# Booster: 80 m with its hot-staging ring, on its own origin.
BH=80.;RING=77.2;SKIRT=1.7
def tube(name,r,z0,z1,mat,n=144):
    v=[(r*cos(a),r*sin(a),z) for z in (z0,z1) for a in np.linspace(0,2*pi,n,endpoint=False)]
    return mesh(name,v,[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)],mat,B,smooth=True)
tube('Booster hull',R,SKIRT,RING,steel)
for n,z in enumerate(np.arange(SKIRT+1.83,RING-1,1.83)):
    line('Booster ring seam %02d'%n,[((R+.004)*cos(a),(R+.004)*sin(a),z) for a in np.linspace(0,2*pi,145)],.011,weld,B)
cyl('Booster engine deck',(0,0,SKIRT+.2),R-.05,.2,edge,B,96)
# Hot-staging ring: two solid bands joined by an open lattice, with a shield dome inside.
hot=[tube('Hot-staging ring',R,RING,RING+.35,edge),tube('Upper band',R,BH-.45,BH,steel),
     tube('Lower band inside',R-.18,RING,RING+.35,edge),tube('Upper band inside',R-.18,BH-.45,BH,edge)]
v=[];f=[]
def strut(a0,z0,a1,z1,half,depth):
    p0=np.array([R*cos(a0),R*sin(a0),z0]);p1=np.array([R*cos(a1),R*sin(a1),z1])
    d=(p1-p0)/np.linalg.norm(p1-p0);am=(a0+a1)/2;out=np.array([cos(am),sin(am),0]);side=np.cross(d,out);side/=np.linalg.norm(side)
    k=len(v)
    for p in (p0,p1):
        for i,j in ((-1,-1),(1,-1),(1,0),(-1,0)):v.append(tuple(p+side*half*i+out*(depth*j)))
    f.extend([(k,k+1,k+2,k+3),(k+7,k+6,k+5,k+4)]+[(k+i,k+4+i,k+4+(i+1)%4,k+(i+1)%4) for i in range(4)])
bays=20
for i in range(bays):
    a=2*pi*i/bays;m=a+pi/bays;b=a+2*pi/bays
    strut(a,RING+.3,m,BH-.4,.11,.2);strut(m,BH-.4,b,RING+.3,.11,.2)
hot.append(mesh('Lattice',v,f,frame,B))
dome=[];df=[];n=72
for j in range(9):
    t=j/8*pi/2
    dome+=[((R-.3)*cos(t)*cos(a),(R-.3)*cos(t)*sin(a),RING+.2+1.6*sin(t)) for a in np.linspace(0,2*pi,n,endpoint=False)]
df=[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(8) for i in range(n)]
hot.append(mesh('Shield dome',dome,df,edge,B,smooth=True))
join(hot,'Hot-staging ring')
# Three grid fins, deployed: two at the sides, one on the heat-tile side.
FIN_L,FIN_W,FIN_D,FIN_Z=4.4,3.6,.55,73.6
def grid_fin(name,angle):
    v=[];f=[]
    def bar(x0,y0,x1,y1,t,depth):
        d=np.array([x1-x0,y1-y0]);l=np.linalg.norm(d)
        if l<.05:return
        s=np.array([-d[1],d[0]])/l*t/2;k=len(v)
        for z in (-depth/2,depth/2):
            for q in ((x0+s[0],y0+s[1]),(x1+s[0],y1+s[1]),(x1-s[0],y1-s[1]),(x0-s[0],y0-s[1])):v.append((q[0],q[1],z))
        f.extend([(k+3,k+2,k+1,k),(k+4,k+5,k+6,k+7)]+[(k+i,k+(i+1)%4,k+4+(i+1)%4,k+4+i) for i in range(4)])
    x0,x1,h=.75,.75+FIN_L,FIN_W/2
    for a in [(x0,-h,x1,-h),(x1,-h,x1,h),(x1,h,x0,h),(x0,h,x0,-h)]:bar(*a,.13,FIN_D+.06)
    step=.62
    for sg in (1,-1):
        c=-8.
        while c<14:
            # line y = sg*(x-c), clipped to the fin
            pts=[]
            for x in (x0,x1):
                y=sg*(x-c)
                if -h<=y<=h:pts.append((x,y))
            for y in (-h,h):
                x=c+sg*y
                if x0<x<x1:pts.append((x,y))
            if len(pts)>=2:bar(*pts[0],*pts[1],.05,FIN_D)
            c+=step*sqrt(2)
    bar(-.25,0,x0,0,.75,.6) # root arm
    o=mesh(name,v,f,edge,B);o.location=(R*cos(angle),R*sin(angle),FIN_Z);o.rotation_euler.z=angle
    o['hinge']='local X axis turns the fin; origin on the hull'
    return o
for name,a in [('Grid fin starboard',0),('Grid fin port',pi),('Grid fin rear',pi/2)]:grid_fin(name,a)
# Side fairings low on the hull, as on the approved sheet.
for name,s in [('starboard',1),('port',-1)]:
    top,low,out=26.,2.2,.95
    prof=[(R-.15,low),(R+out,low+.9),(R+out,top-4),(R-.15,top)]
    y=.75;v=[(s*x,yy,z) for yy,k in ((-y,0),(y,0)) for x,z in prof]
    fc=[(0,1,2,3),(7,6,5,4),(0,4,5,1),(1,5,6,2),(2,6,7,3),(3,7,4,0)]
    add_bevel(mesh('Side fairing '+name,v,[tuple(reversed(q)) for q in fc] if s<0 else fc,steel,B),.22,4)
# 33 engines: 20 outside, 10 in the middle ring, 3 at the centre.
k=0
for count,rad,turn in [(20,3.86,0),(10,2.42,.15),(3,.82,.3)]:
    for i in range(count):
        k+=1;a=2*pi*i/count+turn
        bell('Booster engine %02d'%k,rad*cos(a),rad*sin(a),.58,0,1.75,.2,B)
sc['project']='Cosmos ship model, an artist\'s prediction, not SpaceX engineering data'
sc['hull_diameter_m']=D;sc['ship_m']=LENGTH;sc['booster_m']=BH;sc['forward_flap_span_m']=2*TIP_X
# Check the numbers the model was asked to meet.
print('CHECK nose',[(d,round(2*radius(LENGTH-d),2)) for d in (.8,1.5,2.3)],'flap',[tuple(round(q,2) for q in p) for p in forward])
def export(colls,file):
    bpy.ops.object.select_all(action='DESELECT')
    for c in colls:
        for o in c.objects:o.select_set(True)
    bpy.ops.export_scene.gltf(filepath=os.path.join(args.out,file),export_format='GLB',use_selection=True,export_extras=True,export_apply=True)
export([H,F,A,W,E],'starship-ship.glb')
export([B],'starship-booster.glb')
bpy.ops.wm.save_as_mainfile(filepath='/tmp/bl/ship.blend') if os.environ.get('KEEP') else None
