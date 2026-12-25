"""Shared parts for every topic's notes: drawing helpers (420 units wide, 20-unit labels, so they stay readable on a phone), circuit symbols, and the step that checks and writes the data file."""
import csv,json,os,re
HERE=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.join(HERE,'..','..','..')
INK='var(--lt-ink)'; SOFT='var(--lt-soft)'; LINE='var(--lt-edge)'
P='#E69F00'; N='#8FA6C6'; E='#0072B2'; AL='#B84E00'; BE='#0072B2'; GA='#7A3E9D'
def maker(prefix):
    """svg() for one topic. The prefix keeps its gradient and arrow names apart from the other topics'"""
    return lambda name,h,title,body: _svg(prefix+name,h,title,body)
def _svg(name,h,title,body):
    defs=f'''<defs><radialGradient id="{name}p" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFD98A"/><stop offset=".55" stop-color="{P}"/><stop offset="1" stop-color="#B57800"/></radialGradient>
<radialGradient id="{name}n" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#E9EFF8"/><stop offset=".55" stop-color="{N}"/><stop offset="1" stop-color="#5F7699"/></radialGradient>
<radialGradient id="{name}e" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#8CCBF2"/><stop offset=".6" stop-color="{E}"/><stop offset="1" stop-color="#004C78"/></radialGradient>
<marker id="{name}a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="{INK}"/></marker></defs>'''
    tall=' class="tall"' if h>=280 else ''  # printed larger, so its labels stay readable
    return f'<svg{tall} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 {h}" role="img" aria-label="{title}" font-family="inherit" font-size="20" fill="{INK}">{defs}{body.replace("@",name)}</svg>'
def t(x,y,s,a='start',c=INK,w=400,z=20): return f'<text x="{x}" y="{y}" text-anchor="{a}" fill="{c}" font-weight="{w}" font-size="{z}">{s}</text>'
def line(x1,y1,x2,y2,c=LINE,w=1.6,x=''): return f'<path d="M{x1} {y1}L{x2} {y2}" stroke="{c}" stroke-width="{w}" fill="none" {x}/>'
def arrow(x1,y1,x2,y2,c=INK,w=2.2): return line(x1,y1,x2,y2,c,w,'marker-end="url(#@a)"')
def carrow(x1,y1,x2,y2,c,w=2.8):
    """an arrow with its head in the same colour as its line"""
    n=((x2-x1)**2+(y2-y1)**2)**.5; dx=(x2-x1)/n; dy=(y2-y1)/n
    return line(x1,y1,round(x2-dx*10,1),round(y2-dy*10,1),c,w)+f'<path d="M{x2} {y2}L{x2-dx*13-dy*7:.1f} {y2-dy*13+dx*7:.1f}L{x2-dx*13+dy*7:.1f} {y2-dy*13-dx*7:.1f}Z" fill="{c}"/>'
def ball(x,y,r,k):
    s=f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" fill="url(#@{k})" stroke="#fff" stroke-width="{max(.5,r*.08):.1f}"/>'
    if k=='p' and r>=7: s+=f'<path d="M{x-r*.42:.1f} {y:.1f}h{r*.84:.1f}M{x:.1f} {y-r*.42:.1f}v{r*.84:.1f}" stroke="#3A2600" stroke-width="{r*.17:.1f}"/>'
    if k=='e' and r>=6: s+=f'<path d="M{x-r*.45:.1f} {y:.1f}h{r*.9:.1f}" stroke="#fff" stroke-width="{r*.24:.1f}"/>'
    return s

# ---------- circuits: symbols as printed in 4PH1 papers (the Electricity Lab uses the same ones) ----------
def _p(d,w=2.4,fill='none',x=''): return f'<path d="{d}" fill="{fill}" stroke="{INK}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round" {x}/>'
_box=_p('M-27 -10H27V10H-27Z')
_dio=_p('M-13 0H13M-11 -13V13L11 0ZM11 -13V13')
SYM={'resistor':(27,_box),'variable':(27,_box+arrow(-24,22,24,-22)),'thermistor':(27,_box+_p('M-26 20H-13L22 -22')),
 'ldr':(27,_box+arrow(-24,-34,-10,-14,w=1.7)+arrow(-8,-34,6,-14,w=1.7)),'fuse':(27,_box+_p('M-27 0H27')),
 'lamp':(17,_p('M17 0A17 17 0 1 1 -17 0A17 17 0 1 1 17 0M-12 -12L12 12M12 -12L-12 12')),
 'diode':(13,_dio),'led':(13,_dio+arrow(3,-15,14,-30,w=1.8)+arrow(14,-13,25,-28,w=1.8)),
 'cell':(4,_p('M-4 -17V17')+_p('M4 -8V8',5)),
 'battery':(20,_p('M-20 -17V17')+_p('M-11 -8V8',5)+_p('M-8 0H8',2,x='stroke-dasharray="3 5"')+_p('M11 -17V17')+_p('M20 -8V8',5)),
 'ac':(30,_p('M-18.5 0A5.5 5.5 0 1 1 -29.5 0A5.5 5.5 0 1 1 -18.5 0M29.5 0A5.5 5.5 0 1 1 18.5 0A5.5 5.5 0 1 1 29.5 0M-11 0Q-5.5 -12 0 0T11 0')),
 'switch':(20,_p('M-20 0L16 -15')+f'<circle cx="-20" cy="0" r="3" fill="{INK}"/><circle cx="20" cy="0" r="3" fill="{INK}"/>'),
 'A':(18,None),'V':(18,None)}
def sym(k,x,y,turn=False):
    w,s=SYM[k]
    if s is None: return _p(f'M{x+18} {y}A18 18 0 1 1 {x-18} {y}A18 18 0 1 1 {x+18} {y}')+t(x,y+7,k,'middle',w=700)
    return f'<g transform="translate({x} {y}){" rotate(90)" if turn else ""}">{s}</g>'
def wire(*p): return _p('M'+'L'.join(f'{x} {y}' for x,y in p))
def hwire(y,x1,x2,parts=()):
    """a level wire with symbols on it: parts are (kind, x), left to right"""
    s='';x=x1
    for k,c in parts: s+=wire((x,y),(c-SYM[k][0],y))+sym(k,c,y); x=c+SYM[k][0]
    return s+wire((x,y),(x2,y))
def vwire(x,y1,y2,parts=()):
    s='';y=y1
    for k,c in parts: s+=wire((x,y),(x,c-SYM[k][0]))+sym(k,x,c,True); y=c+SYM[k][0]
    return s+wire((x,y),(x,y2))
def node(x,y): return f'<circle cx="{x}" cy="{y}" r="4.5" fill="{INK}"/>'
def head(x,y,dx,dy,c=INK):
    """an arrowhead on a wire, for the direction of the current"""
    return f'<path d="M{x+dx*8} {y+dy*8}L{x-dx*6-dy*7} {y-dy*6-dx*7}L{x-dx*6+dy*7} {y-dy*6+dx*7}Z" fill="{c}"/>'

# ---------- words ----------
bank={x['term']:x['say'] for x in json.load(open(ROOT+'/data/definitions.json'))}
def d(id,term,q,text,no=None,only=None):
    """*stars* go round the one or two most important words (John: only the real fundamentals): they become <mark>, highlighted in the notes and on the flashcards. After || come examples (eg), shown on their own line"""
    text,_,eg=text.partition('||')
    text=re.sub(r'\*(.+?)\*',r'<mark>\1</mark>',text)
    o=dict(id=id,term=term,q=q,text=text)
    if eg:o['eg']=eg
    if no:o['not']=no
    if only:o['only']=only
    return o
def n(spec,html,only=None):
    o=dict(spec=spec.split(),html=html)
    if only:o['only']=only
    return o
def m(wrong,right,src): return dict(wrong=wrong,right=right,_src=src)
def alt(svg): return re.search('aria-label="([^"]*)"',svg)[1]
def table(head,rows): return '<table class="tn-t"><tr>'+''.join(f'<th>{h}</th>' for h in head)+'</tr>'+''.join('<tr>'+f'<th>{r[0]}</th>'+''.join(f'<td>{c}</td>' for c in r[1:])+'</tr>' for r in rows)+'</table>'
def f(eq,where=''): return dict(eq=eq,where=where)
def tidy(s):
    """numbers stay with their units, and equations stay on one line, at a line end"""
    s=re.sub(r' ([=×÷]) ','\u00a0\\1\u00a0',s)
    s=re.sub(r'(\d) (?=\d{3}(?!\d))','\\1\u00a0',s)
    s=re.sub(r'\bsin (?=[icr\d]\b)','sin\u00a0',s)
    s=s.replace('J/kg °C','J/kg\u00a0°C')
    s=re.sub(r'\bX-ray','X‑ray',s)
    s=re.sub(r'(arbon|ranium)-(\d)','\\1‑\\2',s)
    return re.sub(r'(\d) (?=(?:A|V|Ω|mA|kV|C|J|kJ|W|kW|kN|mN|s|ms|minutes|hours|days|nm|km|km/s|N|kg|g|m|cm|mm|Hz|kHz|Bq|cm³|m³|m²|m/s|m/s²|°C|K|Pa|kPa)(?![A-Za-z]))','\\1\u00a0',s)
def write(topic,name,S,file,points):
    """checks: every specification point is covered, and every mistake comes from a released exam part"""
    idx={r['part_id']:r['in_student_bank'] for r in csv.DictReader(open(ROOT+'/data/exam/parts_index.csv'))}
    # section names are the star names students see everywhere else
    src=open(ROOT+'/mockups/lightkeeper/stars.js').read(); stars={x['id']:x['n'] for x in json.JSONDecoder().raw_decode(src,src.index('['))[0]}
    for s in S:
        s['name']=stars[s['star']]
        assert 'practical' not in s or s['practical'].get('svg'),s['star']
    spec=set()
    for s in S:
        for x in s['mistakes']:
            assert idx.get(x['_src'])=='True',x; del x['_src']
        for x in s['notes']+[s[k] for k in('practical','example') if k in s]: spec|=set(x['spec'])
    print('missing spec points:',[f'{topic}.{i}' for i in range(1,points+1) if f'{topic}.{i}' not in spec])
    strip=lambda h:re.sub('<[^>]+>',' ',h)
    for s in S: print(s['star'],sum(len(strip(x['html']).split()) for x in s['notes']),'words')
    for s in S:
        for x in s['notes']+s['mistakes']+s['definitions']+[s[k] for k in('example',) if k in s]:
            for k in('html','wrong','right','text','eg','ask'):
                if k in x: x[k]=tidy(x[k])
        if 'practical' in s: s['practical']['steps']=[tidy(x) for x in s['practical']['steps']]
    out=ROOT+'/mockups/student/notes'; os.makedirs(out,exist_ok=True)
    js=f'/* {name} notes: definitions, formulae, notes, diagrams and common mistakes, one section per star. One copy, read by the notes page and the topic notes map.\n   Definitions agree with the mark points in data/definitions.json where it has the term; <mark> shows the key words. Mistakes come from released papers only. Built by tools/student/notes/{file}.py: change the words there. */\n(window.COSMOS_TOPIC_NOTES=window.COSMOS_TOPIC_NOTES||{{}})[{topic}]={{name:"{name}",sections:'+json.dumps(S,ensure_ascii=False,indent=1)+'};\n'
    open(f'{out}/{file}.js','w').write(js)
