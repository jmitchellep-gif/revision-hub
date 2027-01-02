import sys
from PIL import Image
n,names=sys.argv[1],sys.argv[2:]
c=min(4,len(names));r=-(-len(names)//c)
s=Image.new('RGB',(c*490+10,r*690+10),(43,48,55))
for i,f in enumerate(names):
  a=Image.open(f).convert('RGBA').resize((480,672),3);s.paste(a,(10+i%c*490,10+i//c*690),a)
s.save(n)
