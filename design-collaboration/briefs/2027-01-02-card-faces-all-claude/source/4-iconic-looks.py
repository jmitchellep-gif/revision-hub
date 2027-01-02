# python3 src/4-iconic-looks.py : two sheets of fronts, muted photos and line drawings
from PIL import Image
import glob,re
K=re.findall(r"id:'([^']+)'",open('src/cards.js').read().split('iconic')[-1]) or [f.split('iconic-')[1][:-10] for f in sorted(glob.glob('out/iconic-*-front.png'))]
print(K)
for st,n in(('muted','3a-iconic-muted-photos'),('lines','3b-iconic-line-drawings')):
  s=Image.new('RGB',(4*620+40,2*860+40),(38,42,50))
  for i,k in enumerate(K[:8]):
    c=Image.open(f'out/iconic-{k}-front-{st}.png').convert('RGBA').resize((590,826),Image.LANCZOS);s.paste(c,(35+i%4*620,35+i//4*860),c)
  s.save(f'sheets/{n}.png')
