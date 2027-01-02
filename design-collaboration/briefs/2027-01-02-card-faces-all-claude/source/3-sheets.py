# One sheet per set, front beside back. python3 -I 3-sheets.py <out folder> <font> <sheets folder>
import sys,glob,os
from PIL import Image,ImageDraw,ImageFont
O,T,S=sys.argv[1:4]
f=ImageFont.truetype(T,34)
def sheet(name,pairs):
  w,h=560,784;W=4*(2*w+70)+50;H=2*(h+80)+50
  s=Image.new('RGB',(W,H),(43,48,55));d=ImageDraw.Draw(s)
  for i,(a,b,t) in enumerate(pairs):
    x=50+i%4*(2*w+70);y=50+i//4*(h+80)
    for j,p in enumerate((a,b)):
      c=Image.open(p).convert('RGBA').resize((w,h),3);s.paste(c,(x+j*(w+10),y),c)
    if t:d.text((x+w/2,y+h+10),t,font=f,fill=(230,233,238),anchor='ma')
  s.save(S+'/'+name+'.png');print(name,s.size)
g=lambda k:sorted(glob.glob(O+'/'+k))
fr=lambda b:b.replace('-back','-front')
sheet('1-rocketry',[(fr(b),b,'') for b in g('rocketry-*-back.png')])
sheet('2-great-quotes',[(fr(b),b,'New drawing to come' if 'williams' in b else 'Our stand-in, ChatGPT to redraw' if 'sagan' in b else '') for b in g('quotes-*-back.png')])
sheet('3-iconic-photos',[(fr(b),b,'') for b in g('iconic-*-back.png')])
