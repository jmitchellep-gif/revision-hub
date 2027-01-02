import re,sys
KIND,PC,SPP=sys.argv[1],int(sys.argv[2]),int(sys.argv[3])
sys.argv=['x','--size','phone'];src=open('/tmp/w/r/scene.py').read();parts=re.split(r'(?m)^# ---------- ',src);pick=lambda k:'#'+[p for p in parts[1:] if p.startswith(k)][0]
exec(parts[0]);exec(pick('views'));exec(pick('materials'));exec(pick('helpers'))
X=lambda p:p/100-7.35
Z=lambda p:(840-p)/100
def rrect(x0,y0,x1,y1,r=.16,n=8):
    a,b,c,d=X(x0),Z(y1),X(x1),Z(y0);P=[]
    for cx,cz,s in((c-r,d-r,0),(a+r,d-r,90),(a+r,b+r,180),(c-r,b+r,270)):
        for i in range(n+1):t=radians(s+90*i/n);P.append((cx+r*cos(t),cz+r*sin(t)))
    return P
BACK=mat('back',(.17,.125,.10),.1,.62,bump=.25,bs=40,var=.05)
SHELF=mat('shelfm',(.10,.075,.06),.35,.28,bump=.05,bs=60,coat=.5)
WALLM=mat('wallm',(.30,.235,.185) if not KIND.startswith('wall') else (.52,.44,.37),.25,.46,bump=.3,bs=30,var=.05)
def niche(x0,y0,x1,y1,dp=1.5,pw=1.):
    a,b,c,d=X(x0),Z(y1),X(x1),Z(y0);e=.03
    box(a-e,c+e,dp,dp+.1,b-e,d+e,BACK,0);box(a-.1,a,.02,dp,b-.1,d+.1,BACK,0);box(c,c+.1,.02,dp,b-.1,d+.1,BACK,0)
    box(a-.1,c+.1,.02,dp,d,d+.1,BACK,0);box(a-.1,c+.1,-.10,dp,b-.14,b,SHELF,.02)
    L=rrect(x0,y0,x1,y1,.10);tube([(x,-.03,z) for x,z in L],.035,BRONZE,True,4)
    tube([(a+.15,.16,d-.05),(c-.15,.16,d-.05)],.022,LEDS);tube([(a+.06,dp-.05,b+.03),(c-.06,dp-.05,b+.03)],.018,LED)
    w=c-a;k=max(2,round(w/2.4))
    area((a+w/2,.25,d-.08),(a+w/2,dp*.8,b+.6),w*.97,.12,34*pw*w/2.4,(1,.76,.50))
    for i in range(k):
        q=a+w*(i+.5)/k;pass
    area((a+w/2,dp-.12,b+.06),(a+w/2,dp,d),w*.97,.06,9*pw*w/2.4,(1,.52,.20))
def wall(holes):
    plate([rrect(-200,-200,1670,1040,.1)]+[rrect(*h,.10) for h in holes],.14,.14,WALLM,.014)
if KIND=='one':
    H=[(56,92,976,660),(56,696,1414,816)];wall(H);niche(*H[0],1.9,1.6);niche(*H[1],.8,.55)
    for a in(1016,1414):pass
    tube([(X(1016),-.02,Z(660)),(X(1414),-.02,Z(660))],.012,BRONZE);tube([(X(1016),-.02,Z(92)),(X(1414),-.02,Z(92))],.012,BRONZE)
    area((X(1215),-2.2,9.2),(X(1215),0,5),3.4,.5,90,(1,.82,.62))
if KIND=='all':
    H=[(56,92,1414,404),(56,458,1414,770)];wall(H);[niche(*h,1.5,1.25) for h in H]
if KIND=='main':
    H=[(250,92,1414,290),(250,306,1414,606),(250,622,1414,824)];wall(H);[niche(*h,1.2,p) for h,p in zip(H,(.8,1.1,.8))]
if KIND=='cards':
    H=[(250,92+247*c,1414,322+247*c) for c in range(3)];wall(H);[niche(*h,1.,.95) for h in H]
if KIND.startswith('wall'):
    zf=Z(716 if KIND=='wall1' else 812);box(-20,20,0,.3,zf,12,WALLM,0)
    for s in range(-3,4):box(s*4.9+2.45-.012,s*4.9+2.45+.012,-.004,.02,zf,12,SEAM,0)
    box(-20,20,-.06,.05,zf,zf+.16,SHELF,.01);tube([(-20,-.10,zf+.03),(20,-.10,zf+.03)],.018,LED)
    o=box(-20,20,-16,0,zf-.2,zf,FLOOR,0)
    pts=[(735,1.0,330),(110,.42,120),(1360,.42,120)] if KIND=='wall1' else [(735,1.,200),(245,.9,200),(1225,.9,200)]
    for px,w_,e in pts:
        l=bpy.data.lights.new('s','SPOT');l.energy=e*7;l.color=(1,.80,.58);l.spot_size=radians(62 if KIND!='wall1' or px==735 else 34);l.spot_blend=.9;l.shadow_soft_size=.3
        o=obj('s',l,None,(X(px),-5.2,11.2));o.rotation_euler=(Vector((X(px),0,4.2))-o.location).to_track_quat('-Z','Y').to_euler()
area((0,-9,9),(0,0,4),9,4,150 if not KIND.startswith('wall') else 60,(1,.80,.62));area((-8,-7,4),(0,0,4),3,4,40,(.6,.72,1))
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.10,.085,.08,1);w.node_tree.nodes['Background'].inputs[1].default_value=.25
c=bpy.data.cameras.new('c');cam=obj('cam',c,None,(0,-22,4.2));cam.rotation_euler=(pi/2,0,0);c.sensor_width=36;c.lens=22/14.7*36;S.camera=cam
r=S.render;r.engine='CYCLES';r.resolution_x=2205;r.resolution_y=1260;r.resolution_percentage=PC
cy=S.cycles;cy.samples=SPP;cy.use_adaptive_sampling=True;cy.use_denoising=True;cy.denoiser='OPENIMAGEDENOISE';cy.max_bounces=6;cy.caustics_reflective=False;cy.sample_clamp_indirect=4
S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast';S.view_settings.exposure=.3
r.image_settings.file_format='PNG';r.filepath=H_+f'case-{KIND}.png';bpy.ops.render.render(write_still=True)
