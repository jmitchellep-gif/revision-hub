# One sheet per set, front beside back. python3 -I 3-sheets.py <out folder> <fronts from rounds 2> <mock-up fronts> <font> <sheets folder>
import sys,glob,os
from PIL import Image,ImageDraw,ImageFont
O,F,M,T,S=sys.argv[1:6]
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
R=g('rocketry-*-back.png');done={'3-1957','4-1961','5-1969'}
sheet('1-rocketry',[((F+'/rocketry-'+k[2:]+'-front.png',b,'') if k in done else (M+'/'+('7-2008' if k=='7-2008' else k)+'.png',b,'Rough picture, final one to come')) for b in R for k in [os.path.basename(b)[9:-9]]])
sheet('2-great-quotes',[(b.replace('-back','-front'),b,'') for b in g('quotes-*-back.png')])
sheet('3-iconic-photos',[(b.replace('-back','-front'),b,'') for b in g('iconic-*-back.png')])
