import json,glob,re,sys,csv
src,out=sys.argv[1],sys.argv[2]
def has(p,s): return re.search(p,s,re.I) is not None
rows=[]
for f in sorted(glob.glob(src+'/json/*.json')):
  d=json.load(open(f)); blocks={b['id']:b for b in d['blocks']}
  for p in d['parts']:
    t=p['tags']; T=p['text']; M=' '.join(p['ms']); A=' '.join(p['accepted']+p['rejected'])
    ids=[n if isinstance(n,str) else n.get('id','') for n in p['needs']]
    ST=' '.join(blocks[n]['text'] for n in ids if n in blocks)
    errs=p['er']['errors']; ET=' '.join(e['text'] for e in errs); etypes={e['type'] for e in errs}
    qt=t['question_type']; cw=t['command_word'].lower(); ms=set(t['maths_skill']); calc= qt=='calculation' or bool(ms-{'none'})
    TM=T+' '+M; TE=T+' '+M+' '+ET
    tags={}
    def tag(s,why): tags.setdefault(s,why)
    if calc:
      tag('S2.1','calculation')
      if not has(r'formula|equation|\[.*=|=\s*\$?[a-z]',T) and qt=='calculation': tag('S1.2','no equation printed in the question')
      if t['unit_sf_penalty'] in('unit required','both') or has(r'(?<!ignore )\bunits?\b',M) and not has(r'ignore units?',M): tag('S1.1','unit needed in answer')
      if 'ratio and proportion' in ms or has(r'efficien|percent|%',T): tag('S2.2','ratio, percentage or efficiency')
      if has(r'(area|volume) of|cross-sectional area|surface area',T) and not has('area under',T): tag('S2.3','area or volume calculation')
      if 'trigonometry or vectors' in ms or has(r'\bsin\b|\\sin',TM): tag('S2.4','sine or trigonometry')
      if 'multi-step calculation' in ms or t['uses_answer_from'] or t['ecf']=='yes' or has(r'change in|increase in|decrease in',T): tag('S2.5','multi-step, carried value or change')
      if 'compare values to conclude' in ms: tag('S2.6','compare values to conclude')
      if has(r'rearrang',M+' '+ET):
        if has(r'v\^?2|\^2|\^\{2\}|²|square|\\sqrt|root',TM): tag('S3.2','rearrange with squares or roots')
        elif has(r'u\^?2|v\s*-\s*u|\(v-u\)|minus|−',TM): tag('S3.3','rearrange with brackets or minus')
        else: tag('S3.1','rearrangement mark')
      if has(r'conver|power of ten|\bPOT\b|×\s*10|x\s*10\^|10\^\{?-?\d',M+' '+ET) and has(r'\b(k|M|G|m|n|µ|μ)(W|Hz|J|Pa|V|A|N|Wh|eV|C|Ω)\b|k\\?Omega|\\mathrm\{k|kilo-?ohm|k-ohm|\b(mm|km|nm|ms|mg|kg)\b|\\mu|kilo|mega|milli|micro|giga|nano',TM+' '+ST): tag('S4.1','prefixed unit to convert')
      if has(r'conver|in seconds|to seconds|to minutes|to hours',M+' '+ET) and has(r'hour|minute|\bday|kelvin|second',M+' '+ET): tag('S4.2','time or temperature conversion')
      if has(r'cm\^?\{?[23]|cm[²³]|m\^\{?[23]|m[²³]',TM) and has(r'conver',M+' '+ET): tag('S4.3','area or volume unit conversion')
      if 'units and standard form' in ms or has(r'\\times\s*10\^|×\s*10',TM): tag('S5.1','standard form')
    if cw=='estimate' or has('order of magnitude',T): tag('S5.2','estimate')
    if t['unit_sf_penalty'] in('sig figs penalised','both') or has(r'significant figure|s\.f\.|\bsf\b|decimal place',T+' '+M):
      tag('S6.2' if has(r'show that|mean|average|decimal place|suitable number',T) else 'S6.1','precision mark')
    elif has(r'show that',T): tag('S6.2','show-that')
    if has(r'\bmean\b|average',T) and calc and (t['stimulus']=='table of data' or has(r'anomal|results|readings|data',T+' '+M)): tag('S7.1','mean of data')
    if has(r'bar chart|line graph|pie chart',T): tag('S7.2','choose chart type')
    if has(r'\bmode\b|median|probability|chance',T): tag('S7.3','mode, median or chance')
    if t['stimulus']=='table of data' and not has(r'plot|graph',T) and (calc or qt in('graph or data reading','deduce and conclude')): tag('S7.4','values from a table')
    if has(r'label.*ax|ax[ie]s',TM) and qt=='sketch or draw': tag('S8.1','axes and labels')
    if cw=='plot' or has(r'\bplot\b',T): tag('S8.2','plot points')
    if has(r'best fit',TM): tag('S8.3','line or curve of best fit')
    if has(r'\bscale\b',M) and has(r'plot|graph',T): tag('S8.4','choose a scale')
    graph = t['stimulus']=='graph' or has(r'\bgraph\b',T)
    if graph and (qt=='graph or data reading' or has(r'use (the|data from the|information from the) graph|from the graph|read',T)): tag('S9.1','read off a graph')
    if has(r'relationship|proportional',T) and cw in('describe','state','explain','give','what','use'): tag('S9.2','describe a relationship')
    if (graph or t['stimulus']=='table of data') and (qt=='deduce and conclude' or has(r'conclu|justify|evaluate',T)): tag('S9.3','conclusion from data')
    if has(r'gradient|intercept',TM): tag('S10.1','gradient or intercept')
    if has(r'area under',TM): tag('S10.2','area under a graph')
    if has(r'tangent',TM): tag('S10.3','tangent to a curve')
    if 'command word' in etypes:
      tag({'describe':'S11.2','explain':'S11.2'}.get(cw,'S11.3' if cw in('suggest','predict','justify','deduce','discuss','evaluate','design') else 'S11.1'),'examiners named a command-word error')
    if cw in('suggest','predict','justify','deduce','discuss','evaluate','design') or has(r'use ideas about|your answer should',T): tag('S11.3','demanding command word or instruction')
    if (qt.startswith('explanation') or (qt=='deduce and conclude' and cw in('explain','discuss','justify'))) and p['marks']>=2: tag('S12.1','explanation, 2+ marks')
    if qt.startswith('explanation') and (has(r'compar|differen|similar|advantage|disadvantage',T) or 'misconception' in etypes): tag('S12.2','comparison or named misconception')
    if qt=='extended response' or (p['marks']>=5 and qt.startswith('explanation')): tag('S12.3','5-6 mark answer')
    if has(r'(in)?dependent variable|control (variable|led)|variables?(?! resistor)',TM.replace('variable resistor','')): tag('S13.1','variables')
    if has(r'repeat|results table|complete the table|record',TM) and (t['practical_skill']!='none' or qt=='experimental method'): tag('S13.2','tables or repeats')
    if (qt=='experimental method' and 'S7.2' not in tags) or (t['practical_skill']=='the named practical' and has(r'method|describe how|safety|improve|procedure',T)): tag('S13.3','method or improvement')
    if t['practical_skill']!='none' or qt=='experimental method':
      if has(r'instrument|apparatus|equipment|ammeter|voltmeter|balance|connect|circuit diagram',TM): tag('S14.1','instruments or meters')
      if has(r'measure|resolution|parallax|eye level|meniscus|reading',T): tag('S14.2','reading instruments')
      if has(r'accura|precis|reliab|valid|uncertain|random error|systematic|zero error',TM): tag('S14.3','accuracy and reliability')
    if has(r'describe how .* change|what happens to|how does .* change|effect',T) and has(r'increas|decreas',M) and not calc: tag('S15.1','describe a change')
    formula_recall = has(r'(state|write|give) (down )?(the|an?) (formula|equation|word equation) (linking|that links|for)',T)
    unit_q = has(r'\bunits?\b (of|for)|which of these (units|is a unit)|equivalent to|is a volt|per (coulomb|second)',T) and qt in('multiple choice','recall or definition')
    if formula_recall or unit_q: tag('S1.1','formula or unit recall')
    if 'precise wording' in etypes or (p['rejected'] and not calc and not formula_recall and qt in('recall or definition','explanation (1 to 4 marks)','explanation')): tag('S15.2','precise wording (named error or rejected wording)')
    if has(r'oscilloscope|trace',T) and calc: tag('S14.2','reading an oscilloscope trace')
    order=lambda s:[int(x) for x in s[1:].split('.')]
    rows.append({'part_id':p['id'],'paper':d['paper_id'],'label':p['label'],'marks':p['marks'],'in_student_bank':d['in_student_bank'],
      'spec_primary':t['spec_primary'],'question_type':qt,'command_word':t['command_word'],
      'skill_tags':' '.join(sorted(tags,key=order)),'reasons':'; '.join(f'{k}: {tags[k]}' for k in sorted(tags,key=order))})
with open(out,'w',newline='') as fh:
  w=csv.DictWriter(fh,fieldnames=list(rows[0])); w.writeheader(); w.writerows(rows)
print(len(rows))
