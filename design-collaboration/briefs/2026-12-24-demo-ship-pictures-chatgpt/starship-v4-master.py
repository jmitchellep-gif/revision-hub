"""Cosmos Starship concept visual master. Blender 4.3+.
Run: blender -b -t 6 --python starship-v4-master.py -- --out ./output [--preview]
Artist's approximation, not engineering CAD. Blender: Z up; +Y windward; -Y leeward/window.
GLB automatically exported Y-up by Blender; same metre dimensions.
"""
import bpy, math, os, sys, argparse
import numpy as np
from mathutils import Vector
from math import sin, cos, pi, sqrt, radians

p=argparse.ArgumentParser()
p.add_argument('--out',default='.')
p.add_argument('--preview',action='store_true')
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
RHO=(R*R+NOSE_LENGTH**2)/(2*R)
# rounded termination of a tangent ogive, continuous at the small-radius tip
def radius(z):
    if z<=NOSE_BASE: return R
    q=max(0,sqrt(max(0,RHO*RHO-(z-NOSE_BASE)**2))+R-RHO)
    if z>69.6:
        r1=sqrt(RHO*RHO-(69.6-NOSE_BASE)**2)+R-RHO
        q=r1*sqrt(max(0,1-((z-69.6)/.4)**2))
    return q

def collection(name):
    c=bpy.data.collections.new(name)
    sc.collection.children.link(c)
    return c
H=collection('01 Hull and TPS')
F=collection('02 Forward flap assemblies')
A=collection('03 Aft flap assemblies')
W=collection('04 Window and hinged shutters')
E=collection('05 Engine bay - conceptual nine')
P=collection('06 Preview cameras and lighting')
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
glass=material('Dark structural glazing',(.014,.027,.039),.55,.18)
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
zs=[0,.10,.22,.8,1.5]+list(np.arange(2,52,.8))+list(np.linspace(52,69.6,45))+[69.74,69.85,69.93,69.98,69.999]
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
tip=cyl('Rounded nose apex cap',(0,0,69.999),radius(69.999),.002,steel,H,24)
# Thin restrained welded ring seams on stainless only.
for n,z in enumerate(np.arange(1.55,69,2.30)):
    rad=radius(z)+.004
    line('Leeward ring seam %02d'%n,[(rad*cos(a),rad*sin(a),z) for a in np.linspace(pi,2*pi,73)],.011,weld,H)
for n,a in enumerate([pi*1.25,pi*1.75]):
    line('Leeward longitudinal seam %d'%n,[((radius(z)+.004)*cos(a),(radius(z)+.004)*sin(a),z) for z in zs[:-6]],.009,weld,H)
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
# Root lies inside shell to meet curved ogive; dimensions based on projected reference and narrower preference.
# 60.35-65.90m root span =5.55m; outer chord=2.05m; 15.66m frontal tip-to-tip =1.74D.
# lower edge rising to root at ~15.5deg in this orthographic XZ elevation.
forward=[(radius(60.35)-.06,60.35),(7.83,59.20),(7.83,61.25),(radius(65.90)-.06,65.90)]
aft=[(R-.07,.4),(8.65,.4),(8.65,9.65),(R-.07,16.5)]
for sign,side in [(1,'starboard'),(-1,'port')]:
    for typ,shape,coll,thickness in [('Forward',forward,F,.19),('Aft',aft,A,.31)]:
        o=flap(typ+' flap '+side,sign,shape,coll,thickness)
        pts=[(sign*x,0,z) for x,z in (shape[0],shape[3])]
        line(typ+' root hinge '+side,pts,.105 if typ=='Forward' else .15,edge,coll)
# Rounded-rectangle layers laid over conformal nose shell. All vertices on a common radial offset.
def rounded_rect(w,h,rc,zc,offset,samples=8):
    pts=[]
    for cx,cz,ang0 in [(w/2-rc,h/2-rc,0),(-w/2+rc,h/2-rc,90),(-w/2+rc,-h/2+rc,180),(w/2-rc,-h/2+rc,270)]:
        for a in np.linspace(radians(ang0),radians(ang0+90),samples,endpoint=False):
            x=cx+rc*cos(a);z=zc+cz+rc*sin(a)
            pts.append((x,-sqrt(max(.02,(radius(z)+offset)**2-x*x)),z))
    return pts
def rect_layer(name,w,h,rc,zc,offset,mat,coll):
    pts=rounded_rect(w,h,rc,zc,offset)
    v=pts+[(0,-radius(zc)-offset,zc)]
    f=[(i,(i+1)%len(pts),len(pts)) for i in range(len(pts))]
    # outward normal is -Y
    f=[tuple(reversed(face)) for face in f] if np.cross(np.array(v[f[0][1]])-v[f[0][0]],np.array(v[f[0][2]])-v[f[0][0]])[1]>0 else f
    return mesh(name,v,f,mat,coll,smooth=True)
def ring(name,outer,inner,mat):
    v=outer+inner;n=len(outer)
    f=[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)]
    return mesh(name,v,f,mat,W)
def rivet_ring(name,w,h,rc,zc,offset):
    pts=rounded_rect(w,h,rc,zc,offset,samples=5);verts=[];faces=[]
    # 20 low-profile steel hemispheres per ring, merged into one reusable group
    for x,y,z in pts:
        k=len(verts);r=.037
        verts += [(x+r*cos(a),y-.018,z+r*sin(a)) for a in np.linspace(0,2*pi,9,endpoint=False)]+[(x,y-.048,z)]
        faces += [(k+i,k+(i+1)%9,k+9) for i in range(9)]
    return mesh(name,verts,faces,frame,W)
zc=59.35
rect_layer('Tall single dark window',1.68,3.10,.18,zc,.055,glass,W)
ring('Heavy continuous riveted window frame',rounded_rect(2.24,3.64,.32,zc,.12),rounded_rect(1.68,3.10,.18,zc,.085),frame)
ring('Window perimeter gasket',rounded_rect(1.78,3.20,.19,zc,.09),rounded_rect(1.66,3.08,.17,zc,.10),gasket)
rect_layer('Single thick central window mullion',.21,3.08,.045,zc,.16,frame,W)
rivet_ring('Window frame fasteners',2.06,3.46,.25,zc,.15)
for name,z,hinge in [('Upper shutter',62.55,'top'),('Lower shutter',56.15,'bottom')]:
    rect_layer(name+' closed panel',1.98,2.02,.17,z,.08,steel,W)
    ring(name+' heavy frame',rounded_rect(2.15,2.18,.22,z,.115),rounded_rect(1.96,1.99,.17,z,.12),frame)
    rivet_ring(name+' rivets',2.08,2.12,.20,z,.145)
    zh=z+(1.0 if hinge=='top' else -1.0)
    line(name+' separate '+hinge+' hinge',[(-.76,-radius(zh)-.16,zh),(.76,-radius(zh)-.16,zh)],.065,edge,W)
# Simplified proposed nine-engine deck; no interior, thrust plumbing or asserted official dimensions.
def bell(name,x,y,exit_r,z_bottom,z_top,throat):
    # Lathe open bell surface followed by inner surface; dark interior, grey exit rim.
    pts=[(z_bottom,exit_r),(z_bottom+.07,exit_r*.982),(z_bottom+(z_top-z_bottom)*.3,exit_r*.78),(z_bottom+(z_top-z_bottom)*.68,throat*1.28),(z_top,throat)]
    n=48;v=[]
    for z,r in pts+[(z,r*.90) for z,r in reversed(pts)]:
        for a in np.linspace(0,2*pi,n,endpoint=False):v.append((x+r*cos(a),y+r*sin(a),z))
    f=[]
    for j in range(10):
        for i in range(n):f.append((j*n+i,j*n+(i+1)%n,((j+1)%10)*n+(i+1)%n,((j+1)%10)*n+i))
    o=mesh(name,v,f,bellmat,E,smooth=True);o.data.materials.append(bellin)
    for j,face in enumerate(o.data.polygons):face.material_index=int(5<=j//n<=8)
    o['visual_assumption']='proposed engine layout; unconfirmed nozzle dimensions'
for k in range(6):
    a=k*pi/3
    bell('Vacuum engine %02d'%(k+1),2.93*cos(a),2.93*sin(a),1.25,.05,2.55,.34)
for k in range(3):
    a=k*2*pi/3+pi/6
    bell('Central sea-level engine %02d'%(k+1),.88*cos(a),.88*sin(a),.69,.12,2.08,.27)
# Model metadata
sc['project']='Cosmos visual master review - not certified SpaceX engineering geometry'
sc['hull_diameter_m']=D;sc['length_m']=LENGTH;sc['source_units']='metres'
sc['orientation']='Blender Z up, +Y ceramic windward, -Y window/leeward, X lateral'
sc['forward_flap_root_chord_m']=5.55;sc['forward_flap_outer_chord_m']=2.05
sc['forward_flap_lower_edge_projected_deg']=math.degrees(math.atan2(1.15,7.83-forward[0][0]))
# Only model meshes enter GLB, not cameras or lights.
bpy.ops.object.select_all(action='DESELECT')
for coll in [H,F,A,W,E]:
    for o in coll.objects:o.select_set(True)
bpy.ops.export_scene.gltf(filepath=os.path.join(args.out,'starship-v4-master.glb'),export_format='GLB',use_selection=True,export_extras=True,export_apply=True)
print('MODEL EXPORT COMPLETE')
if args.preview:
    def point(obj,target):obj.rotation_euler=(Vector(target)-obj.location).to_track_quat('-Z','Y').to_euler()
    def light(name,loc,power,size,target):
        bpy.ops.object.light_add(type='AREA',location=loc);o=move(bpy.context.object,P);o.name=name;o.data.energy=power;o.data.shape='DISK';o.data.size=size;point(o,target)
    light('Long soft key',(-39,-65,52),90000,55,(0,0,36))
    light('Silver edge light',(30,60,49),110000,44,(0,0,35))
    light('Frontal fill',(23,-45,12),50000,45,(0,0,30))
    light('Nose light',(0,30,80),55000,30,(0,0,38))
    sc.world=bpy.data.worlds.new('Neutral charcoal studio');sc.world.use_nodes=True
    sc.world.node_tree.nodes.get('Background').inputs[0].default_value=(.17,.19,.22,1)
    sc.world.node_tree.nodes.get('Background').inputs[1].default_value=.43
    sc.render.engine='CYCLES';sc.cycles.samples=64;sc.cycles.use_denoising=False
    sc.render.resolution_x=720;sc.render.resolution_y=1400;sc.render.resolution_percentage=100
    sc.render.image_settings.file_format='JPEG';sc.render.image_settings.quality=91
    sc.view_settings.view_transform='AgX'
    bpy.ops.object.camera_add(location=(0,-150,35));cam=move(bpy.context.object,P);sc.camera=cam;cam.data.type='ORTHO';cam.data.ortho_scale=76;point(cam,(0,0,35))
    sc.render.filepath=os.path.join(args.out,'starship-v4-leeward-preview.jpg');bpy.ops.render.render(write_still=True)
    cam.location=(72,110,-3);point(cam,(0,0,35));cam.data.ortho_scale=75
    sc.render.filepath=os.path.join(args.out,'starship-v4-windward-aft-preview.jpg');bpy.ops.render.render(write_still=True)
