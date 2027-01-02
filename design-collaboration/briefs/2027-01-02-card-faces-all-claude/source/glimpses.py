# Tight greyscale glimpses for the Iconic Photos fronts: centre x, y and width, as fractions of the photo's width
import cv2,numpy as np,sys
sys.path.insert(0,'/tmp/w')
from z import crop,tone
Z={'blue-marble':('blue-marble',.66,.63,.15),'earthrise':('earthrise',.15,.755,.17),'saturn':('saturn',.685,.205,.055),'pluto-heart':('pluto-heart',.43,.45,.13),'pillars':('p2',.55,.50,.24),'milky-way-heart':('mw-big',.47,.265,.085),'m87':('m87',.495,.335,.1),'webb-deep-field':('webb-big',.40,.53,.13)}
B=lambda a,s:cv2.GaussianBlur(a,(0,0),s)
for k,(f,x,y,w) in Z.items():
  g=tone(crop(cv2.imread(f'/tmp/w/hi/{f}.jpg',0),x,y,w,1100,1100),.5,99.8)
  if k!='m87':g=np.clip(g+.4*(g-B(g,2)),0,1)
  cv2.imwrite(f'/tmp/w/cards/a/g-{k}.jpg',(g*255).astype(np.uint8),[1,94])
