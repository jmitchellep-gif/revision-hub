import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage as nd
SH=np.load('sh6.npy');O='/mnt/project-files/revision-hub/map-arms/'
names=['Forces','Electricity','Waves','Energy','Matter','Magnetism','Radioactivity','Astrophysics']
A=np.array([nd.gaussian_filter(s.astype(np.float32),2.5) for s in SH]);S=A.sum(0);A=A/np.maximum(S,1)
np.save('al6.npy',A)
P=np.array(Image.open('/home/user/revision-hub/mockups/lightkeeper/img/plate-lit.webp').convert('RGB').resize((1600,900),Image.LANCZOS)).astype(np.float32)
up=lambda a:np.array(Image.fromarray((a*255).astype(np.uint8)).resize((1600,900),Image.BILINEAR)).astype(np.float32)/255
U=[up(a) for a in A];tot=np.clip(sum(U),0,1)
Image.fromarray((P*(1-tot)[...,None]).astype(np.uint8)).save(O+'v6-everything-outside-the-arms.png')
Image.fromarray((P*tot[...,None]).astype(np.uint8)).save(O+'v6-all-arms-on-black.png')
grid=Image.new('RGB',(1600,1860),(0,0,0));d=ImageDraw.Draw(grid)
try:f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',26)
except: f=None
for t in range(8):
    im=Image.fromarray((P*U[t][...,None]).astype(np.uint8)).resize((800,450),Image.LANCZOS)
    x=(t%2)*800;y=(t//2)*465
    grid.paste(im,(x,y+0));d.text((x+16,y+12),f'{t+1} {names[t]}',fill=(235,235,235),font=f)
grid.save(O+'v6-each-arm-alone.png')
o=P.copy()
cols=[(255,255,255),(255,240,0),(0,255,255),(255,80,255),(255,140,0),(120,255,120),(255,60,60),(80,160,255)]
for t in range(8):
    e=U[t]>0.5;e=e&~nd.binary_erosion(e);o[e]=cols[t]
Image.fromarray(o.astype(np.uint8)).save(O+'all-eight-outlines-v6.png')
