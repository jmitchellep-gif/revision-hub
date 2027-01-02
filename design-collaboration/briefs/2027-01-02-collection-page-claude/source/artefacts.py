import re,sys,json
sys.argv=['x','--size','phone'];src=open('/tmp/w/r/scene.py').read();parts=re.split(r'(?m)^# ---------- ',src);pick=lambda k:'#'+[p for p in parts[1:] if p.startswith(k)][0]
exec(parts[0]);exec(pick('views'));exec(pick('materials'));exec(pick('helpers'))
NM=['Core skills','Forces','Electricity','Waves','Energy','Matter','Magnetism','Radioactivity','Astrophysics'];info=[];csspt=lambda x,y,z:(0,0)
exec(open(H_+'plinth.py').read())
b_=SILV.node_tree.nodes['Principled BSDF'];b_.inputs['Roughness'].default_value=.48;b_.inputs['Metallic'].default_value=.6;b_.inputs['Base Color'].default_value=(.50,.51,.54,1)
m_=MIRROR.node_tree.nodes['Principled BSDF'];m_.inputs['Base Color'].default_value=(.22,.225,.25,1);m_.inputs['Emission Strength'].default_value=1.25
cw,chh=1.28,1.36;th=radians(15)
for i in range(9):
    plinth(i,(i-4)*cw,6,1.0,False)
    area(((i-4)*cw-.3,4.6,2.1),((i-4)*cw,6,.5),.9,.6,17,(1,.80,.58))
c=bpy.data.cameras.new('c');c.type='ORTHO';c.ortho_scale=9*cw;cam=obj('cam',c,None);S.camera=cam
cz=chh/2-.10;d=8;cam.location=(0,6-d*cos(th),cz+d*sin(th));cam.rotation_euler=(pi/2-th,0,0)
quad('soft',[(9,-3,0),(-9,-3,0),(-9,-3,5),(9,-3,5)],mat('softm',(0,0,0),0,1,em=1.6,emc=(1,.88,.76))).visible_camera=False
w_=bpy.data.worlds.new('w');S.world=w_;w_.use_nodes=True;w_.node_tree.nodes['Background'].inputs[0].default_value=(.25,.20,.16,1);w_.node_tree.nodes['Background'].inputs[1].default_value=.5
r=S.render;r.engine='CYCLES';r.film_transparent=True;px=430;r.resolution_x=int(9*cw*px);r.resolution_y=int(chh*px);cy=S.cycles;cy.samples=20;cy.use_denoising=True;cy.max_bounces=6;cy.caustics_reflective=False
S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast';S.view_settings.exposure=.6
r.image_settings.color_mode='RGBA';r.filepath=H_+'solo-big.png';bpy.ops.render.render(write_still=True)
# where the name plate falls in each cell, as fractions
y0=-.31-.008;f_=lambda z:((chh/2)-((z-cz)*cos(th)+(y0)*sin(th)*1.0))/chh
json.dump(dict(cw=cw,ch=chh,x0=(cw/2-.455)/cw,x1=(cw/2+.455)/cw,y0=f_(.46-.045),y1=f_(.04+.035)),open(H_+'solo.json','w'))
