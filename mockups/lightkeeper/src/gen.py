import csv,json,random,re,os
HERE=os.path.dirname(os.path.abspath(__file__))
random.seed(42)
r=[x for x in csv.DictReader(open(os.path.join(HERE,'..','..','..','data','master-spec-points.csv'),encoding='utf-8-sig')) if x['Subject']=='Physics' and x['In Double Award (4SD0)'].strip().lower().startswith('y') and x['Hub ID']!='P4.4']   # P4.4 is added below: a slip in the CSV left it out when the sample evidence was drawn
# evidence profile per topic: list of (weight, lo, hi) ; None = no evidence
prof={1:[(5,86,98),(4,70,84),(1,50,68)],2:[(2,72,90),(4,45,69),(2,20,38),(2,None,None)],3:[(5,85,97),(4,70,84),(1,55,69)],
4:[(2,70,84),(3,42,66),(2,25,39),(3,None,None)],5:[(1,None,None)],6:[(3,70,88),(3,42,68),(1,28,39),(2,None,None)],
7:[(6,85,96),(3,72,84)],8:[(1,None,None)]}
SRC=['quiz','simulation','past paper','activity','exam','skill']
pts=[];subs={}
for x in r:
  t=int(x['Topic no']);s=re.sub(r'^\([a-z]\)\s*','',x['Sub-topic'])
  if s=='Units':s=None
  pts.append(dict(id=x['Hub ID'],t=t,s=s,k=x['Key idea'],m=x['What this means (student)'],o=x['Official statement'].replace('\n',' '),pr=1 if x['Practical'].strip() else 0,ma=1 if x['Maths skill'].strip() else 0))
# units -> first real subtopic of topic
for p in pts:
  if p['s'] is None:p['s']=next(q['s'] for q in pts if q['t']==p['t'] and q['s'])
due7={'P7.5','P7.11','P7.12','P7.13'}
for p in pts:
  w=prof[p['t']];c=random.choices(w,weights=[a[0] for a in w])[0]
  if c[1] is None: p.update(ev=None,n=0,h=[],r=random.choice([None,None,'r','a']) if p['t'] in(2,4,6) else None);continue
  ev=random.randint(c[1],c[2]);n=random.randint(2,6)
  h=[];d=random.randint(3,20)
  for i in range(n):
    src=random.choices(SRC,weights=[5,3,2,2,1,1 if p['ma'] else 0])[0]
    sc=max(0,min(100,ev+random.randint(-25,15)+i*4))
    h.append([d,src,sc]);d+=random.randint(4,18)
  h.sort();p.update(ev=ev,n=n,h=h)
  # rating mostly matches, a few mismatches
  rr='g' if ev>=70 else 'a' if ev>=40 else 'r'
  p['flip']=random.random()<.12
  if p['flip']: rr=random.choice('gar')
  p['r']=rr
  # review: gap index and days to next
  p['gap']=random.choice([7,14,14,30,30,60]) if ev>=40 else 7
  p['next']=random.randint(1,p['gap'])
for p in pts:
  if p['id'] in due7: p.update(next=-random.choice([5,9,12,16]),gap=14)
  pass
W={'exam':3,'past paper':2}
def evof(h):
  ws=[W.get(src,1)*0.5**(d/30) for d,src,sc in h];return round(sum(w*sc for w,(d,src,sc) in zip(ws,h))/sum(ws))
for p in pts:
  if p['id']=='P2.9':p.update(n=3,h=[[4,'quiz',30],[11,'simulation',45],[25,'quiz',33]])
  if p['id'] in due7:p['ev']=None
  if p['h']:
    p['ev']=evof(p['h'])
    if not p.get('flip'):p['r']='g' if p['ev']>=70 else 'a' if p['ev']>=40 else 'r'
SIMS=[
 dict(n="Radioactivity Lab",t=7,best=9,of=10,tries=3,last=4,ids=["P7.5","P7.6","P7.13"],real=1,img="star-forming-region"),
 dict(n="Circuit Builder",t=2,best=8,of=10,tries=2,last=6,ids=["P2.8","P2.10","P2.19"],img="orion-nebula"),
 dict(n="Motion Graphs Lab",t=1,best=10,of=10,tries=4,last=20,ids=["P1.3","P1.5","P1.6"],img="lmc-core"),
 dict(n="Ripple Tank",t=3,best=10,of=10,tries=2,last=31,ids=["P3.3","P3.4","P3.5"],img="carina-nebula-complex"),
 dict(n="Refraction Bench",t=3,best=7,of=10,tries=1,last=27,ids=["P3.16","P3.17"],img="carina-nebula-complex"),
 dict(n="Energy Flow Lab",t=4,best=7,of=10,tries=2,last=9,ids=["P4.2","P4.5"],img="milky-way-core"),
 dict(n="Field Line Explorer",t=6,best=8,of=10,tries=3,last=12,ids=["P6.3","P6.5"],img="fornax-a"),
 dict(n="Density Lab",t=5,best=None,of=10,tries=0,ids=["P5.3","P5.4"],img="carina-nebula-complex"),
 dict(n="Life of a Star",t=8,best=None,of=10,tries=0,ids=["P8.7","P8.8"],img="abell-3128")]
MIS=[dict(t=7,n="Half-life hunters",parts="3 parts · 9 marks",ids=["P7.12","P7.13"],got=7,of=9,d=8),
 dict(t=7,n="Inside the reactor",parts="4 parts · 11 marks",ids=["P7.18","P7.20","P7.21"],got=8,of=11,d=15),
 dict(t=2,n="Fuse it right",parts="3 parts · 8 marks",ids=["P2.2","P2.4"],got=None,of=8),
 dict(t=2,n="Graphs that bend",parts="3 parts · 7 marks",ids=["P2.9","P2.11"],got=2,of=7,d=5),
 dict(t=4,n="Where did the energy go?",parts="4 parts · 10 marks",ids=["P4.4","P4.7"],got=None,of=10),
 dict(t=6,n="Motor effect",parts="3 parts · 8 marks",ids=["P6.8","P6.12"],got=6,of=8,d=10),
 dict(t=5,n="Pressure under water",parts="3 parts · 7 marks",ids=["P5.5","P5.6"],got=None,of=7)]
byid={p['id']:p for p in pts}
for p in pts:
  if p['id']=='P2.9':p.update(h=[[4,'quiz',30],[11,'activity',45],[25,'quiz',33]])
  p['h']=[x for x in p['h'] if x[1] not in('simulation','past paper','exam')]
for sm in SIMS:
  if sm['best'] is not None:
    for i in sm['ids']:byid[i]['h'].append([sm['last'],'simulation',sm['best']*10])
for m in MIS:
  if m['got'] is not None:
    for i in m['ids']:byid[i]['h'].append([m['d'],'past paper',round(100*m['got']/m['of'])])
mock=0
for p in pts:
  if p['t'] in(1,2,3,4,6,7) and p['h'] and random.random()<.7:
    p['h'].append([18,'exam',max(10,min(100,(p['ev'] or 50)+random.randint(-15,10)))]);mock+=1
for p in pts:
  p['h'].sort();p['n']=len(p['h'])
  if p['h']:
    p['ev']=evof(p['h'])
    if not p.get('flip'):p['r']='g' if p['ev']>=70 else 'a' if p['ev']>=40 else 'r'
for p in pts:
  # influence: 100 until review date, then halves each gap, floor 25
  if p['ev'] is None or p['ev']<40: p['inf']=0
  elif p.get('next',1)>=0:p['inf']=100
  else: p['inf']=max(25,round(100*0.5**((-p['next'])/p['gap'])))
# force a couple of honest-judge mismatches
for p in pts:
  if p['id']=='P2.9':p.update(ev=36,inf=0,n=3,h=[[4,'quiz',30],[11,'simulation',45],[25,'quiz',33]])
for pid,rt in [('P2.9','g'),('P6.4','a'),('P4.4','g'),('P2.16','a')]:
  for p in pts:
    if p['id']==pid:p['r']=rt
[p.pop('flip',None) for p in pts]
# Physics-only points (4PH1 only, John 21 Dec): added after the sample evidence is drawn, so the shared points' sample data is unchanged.
# The sample student hasn't started them (no evidence); demo students (student.js) write their own.
for x in csv.DictReader(open(os.path.join(HERE,'..','..','..','data','master-spec-points.csv'),encoding='utf-8-sig')):
  if x['Subject']!='Physics' or (x['In Double Award (4SD0)'].strip().lower().startswith('y') and x['Hub ID']!='P4.4'):continue
  sb=re.sub(r'^\([a-z]\)\s*','',x['Sub-topic'])
  pts.append(dict(id=x['Hub ID'],t=int(x['Topic no']),s=sb,k=x['Key idea'],m=x['What this means (student)'],o=x['Official statement'].replace('\n',' '),pr=1 if x['Practical'].strip() else 0,ma=1 if x['Maths skill'].strip() else 0,ev=None,n=0,h=[],r=None,inf=0,**({} if x['Hub ID']=='P4.4' else {'route':'4PH1'})))
open(os.path.join(HERE,'..','data.js'),'w').write('window.LK='+json.dumps({'points':pts,'sims':SIMS,'missions':MIS,'mock':mock},separators=(',',':'),ensure_ascii=False)+';\n')
import collections
for t in range(1,9):
  q=[p for p in pts if p['t']==t];lit=[p for p in q if p['ev'] and p['ev']>=40]
  print(t,len(q),len(lit),[p['id'] for p in q if p['ev'] is not None and p['ev']<40], [p['id']+':'+str(p['r'])+str(p['ev']) for p in q if p['r'] and p['ev'] and (p['r']=='g')!=(p['ev']>=70)])
print(sum(1 for p in pts if p['ev'] and p['ev']>=40))
