"""Builds the Radioactivity notes data file from the words below and the diagrams in draw.py."""
import json,re,sys
import os; HERE=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.join(HERE,'..','..','..'); sys.path.insert(0,HERE); from draw import D
bank={x['term']:x['say'] for x in json.load(open(ROOT+'/data/definitions.json'))}
nu=lambda a,z,x:f'<span class="tn-nu"><span><i>{a}</i><i>{z}</i></span>{x}</span>'
def eq(a,b,out,plus=None): return '<span class="tn-eq">'+(plus+' + ' if plus else '')+nu(*a)+' → '+nu(*b)+' + '+nu(*out)+'</span>'
def d(id,term,q,text,no=None):
    o=dict(id=id,term=term,q=q,text=text)
    if no:o['not']=no
    return o
n=lambda spec,html:dict(spec=spec.split(),html=html)
def dia(after,k,label): return dict(after=after,svg=D[k],alt=re.search('aria-label="([^"]*)"',D[k])[1],label=label)
m=lambda wrong,right,src:dict(wrong=wrong,right=right,_src=src)
S=[]
S.append(dict(star='S51',name='Atoms and isotopes',definitions=[
 d('atomic-number','Atomic (proton) number','What is the atomic number?','The number of protons in the nucleus.'),
 d('mass-number','Mass (nucleon) number','What is the mass number?','The number of protons plus neutrons in the nucleus.'),
 d('isotopes','Isotopes','What are isotopes?',bank['isotope'],'“The same element”, with nothing about neutrons')],
 formulas=[dict(eq='neutrons = mass number − atomic number',where='')],
 notes=[n('7.2','An atom has a tiny nucleus of protons (charge +1) and neutrons (no charge). Electrons (charge −1) move around it. An atom is neutral because it has equal numbers of protons and electrons, so the charges cancel.'),
 n('7.2','Carbon-14 has 6 protons, so it has <span class="tn-eq1">14 − 6 = 8</span> neutrons.'),
 n('7.3','The number of protons decides the element. Carbon-12 and carbon-14 both have 6 protons, so both are carbon. They have different numbers of neutrons, so they are isotopes.')],
 diagrams=[dia(1,'symbol','The symbol for carbon-14'),dia(3,'isotopes','Two isotopes of carbon')],
 mistakes=[m('Isotopes have different numbers of electrons.','They have different numbers of <b>neutrons</b>. Changing the electrons makes an ion.','IG-PH-1P-1906-Q9bi'),
 m('Isotopes are “the same element”, and nothing more.','Say <b>the same number of protons</b> but <b>a different number of neutrons</b>.','IG-PH-2P-2506-R-Q2a')]))
S.append(dict(star='S52',name='Alpha, beta, gamma and detection',definitions=[
 d('ionising','Ionising radiation','What is ionising radiation?',bank['ionising radiation'],'Saying that it adds electrons'),
 d('alpha','Alpha particle (α)','What is an alpha particle?','2 protons and 2 neutrons, the same as a helium nucleus.','“A helium atom”'),
 d('beta','Beta particle (β⁻)','What is a beta particle?','A fast-moving electron from the nucleus.'),
 d('gamma','Gamma ray (γ)','What is gamma radiation?','A high-frequency electromagnetic wave from the nucleus.'),
 d('random','Random decay','Radioactive decay is random. What does that mean?',bank['random (decay)'],'“It decays at different speeds”'),
 d('background','Background radiation','What is background radiation?',bank['background radiation'],'“Natural radiation”')],
 formulas=[dict(eq='corrected count = reading − background',where='')],
 notes=[n('7.4','Some nuclei are unstable. They give out radiation at random as they become more stable. Alpha, beta and gamma all ionise atoms.'),
 n('7.5','<table class="tn-t"><tr><th></th><th>Charge</th><th>Ionising</th><th>Stopped by</th></tr><tr><th>Alpha</th><td>+2</td><td>most</td><td>paper, skin or a few cm of air</td></tr><tr><th>Beta</th><td>−1</td><td>medium</td><td>a few mm of aluminium</td></tr><tr><th>Gamma</th><td>0</td><td>least</td><td>reduced by thick lead or concrete</td></tr></table>'),
 n('7.5','Alpha ionises the most, so it loses its energy in the shortest distance. That is why it is the least penetrating.'),
 n('7.9','A <b>Geiger-Müller tube</b> with a counter detects radiation. So does <b>photographic film</b>, which goes darker.'),
 n('7.10','Background radiation from Earth: radon gas, rocks and buildings, food and drink, and medical X-rays. From space: cosmic rays.')],
 diagrams=[dia(2,'penetration','How far alpha, beta and gamma get through')],
 practical=dict(title='Practical: how penetrating is the radiation?',spec=['7.6'],svg=D['practical'],alt=re.search('aria-label="([^"]*)"',D['practical'])[1],
  steps=['Take the source away. Measure the background count for a set time.','Put the source close to the tube. Measure the count for the same time.','Repeat with paper, then aluminium, then lead in between.','Repeat each reading, find the mean, and subtract the background.','Hold the source with tongs, never point it at anyone, and keep it in a lead-lined box.'],
  variables=[['Independent','the absorber'],['Dependent','the count'],['Control','distance, time and thickness']],
  results=[['Paper lowers the count','alpha'],['Aluminium lowers it more than paper does','beta'],['It is above background after aluminium, and thick lead lowers it','gamma']]),
 mistakes=[m('Alpha is stopped by paper, so the source is alpha.','<b>Use the results</b>: “Paper lowers the count a lot. Aluminium and lead make no more difference, so there is no beta or gamma.”','IG-PH-1P-2306-R-Q7biv'),
 m('A higher count rate means a better absorber.','A better absorber gives a <b>lower</b> count rate, because less radiation gets through.','IG-PH-1P-2001-Q9eiii'),
 m('Background radiation comes from alpha, beta and gamma.','Those are types of radiation. Name a <b>source</b>, such as radon gas.','IG-PH-1P-2301-Q4ai')]))
def row(name,e,why,a,b): return f'<tr><th>{name}</th><td>{e}</td><td>{why}</td><td>{a}</td><td>{b}</td></tr>'
S.append(dict(star='S53',name='Nuclear equations',definitions=[],formulas=[],
 notes=[n('7.8','The top numbers count protons and neutrons, and the bottom numbers count charge. Neither total changes in a decay. So the top numbers <b>balance</b> on both sides of the arrow, and so do the bottom numbers.'),
 n('7.7','<table class="tn-t tn-dec"><tr><th></th><th>Equation</th><th>What happens in the nucleus</th><th>Mass number</th><th>Atomic number</th></tr>'+
 row('Alpha',eq((226,88,'Ra'),(222,86,'Rn'),(4,2,'α')),'It loses 2 protons and 2 neutrons.','decreases by 4','decreases by 2')+
 row('Beta',eq((14,6,'C'),(14,7,'N'),(0,'−1','β')),'A neutron turns into a proton and an electron. The electron leaves.','stays the same','increases by 1')+
 row('Gamma',eq((99,43,'Tc'),(99,43,'Tc'),(0,0,'γ')),'It loses energy only.','stays the same','stays the same')+
 row('Neutron',eq((13,4,'Be'),(12,4,'Be'),(1,0,'n')),'It loses 1 neutron.','decreases by 1','stays the same')+'</table>'),
 n('7.7','In beta decay, the new proton replaces the neutron, so the mass number stays the same. There is one more proton, so the atomic number increases by 1. The nucleus is now a different element.')],
 diagrams=[dia(3,'beta','Beta decay: the ringed neutron becomes a proton')],
 example=dict(spec=['7.8'],ask='Uranium-235 absorbs a neutron and splits. Find x, the number of neutrons given out.',eq='<span class="tn-eq">'+nu(235,92,'U')+' + '+nu(1,0,'n')+' → '+nu(97,40,'Zr')+' + '+nu(135,52,'Te')+' + x'+nu(1,0,'n')+'</span>',lines=[['235 + 1','97 + 135 + x'],['236','232 + x'],['x','<b>4</b>']],end=''),
 mistakes=[m('Beta is written with 1 at the bottom.','It is <b>−1</b>, because an electron has a charge of −1.','IG-PH-1P-2306-R-Q7aiii'),
 m('Alpha is written with 2 at the top and 4 at the bottom.','<b>4 at the top</b> (2 protons + 2 neutrons) and <b>2 at the bottom</b> (2 protons).','IG-PH-1P-2506-R-Q5b'),
 m('“A neutron turns into a proton”, when asked how the numbers change.','<b>Protons increase by 1</b> and <b>neutrons decrease by 1</b>. So the atomic number increases by 1 and the mass number stays the same.','IG-PH-1P-2311-Q7aii')]))
S.append(dict(star='S55',name='Activity and half-life',definitions=[
 d('activity','Activity','What is activity?','The number of nuclei that decay each second, measured in becquerels (Bq).','Giving the unit as counts per second'),
 d('half-life','Half-life','What does half-life mean?',bank['half-life'],'“The time for the mass of the sample to halve”')],
 formulas=[dict(eq='number of half-lives = time ÷ half-life',where='time and half-life in the same unit')],
 notes=[n('7.11','As nuclei decay, fewer unstable nuclei are left. So fewer decay each second, and the activity decreases.'),
 n('7.12','Each radioactive isotope has its own half-life. It stays the same, however much of the isotope is left.'),
 n('7.13','<b>From a graph:</b> halve the starting activity, go across to the curve, then down to the time axis. Here 640 Bq halves to 320 Bq in 5 minutes, so the half-life is 5 minutes. From any other starting point, subtract the starting time.'),
 n('7.13','If the readings include background, subtract it before you halve.'),
 n('7.1','Units: activity in Bq, distance in cm, and time in s, min or h.')],
 diagrams=[dia(3,'graph','The activity halves every 5 minutes')],
 example=dict(spec=['7.13'],ask='A source has an activity of 800 Bq and a half-life of 6 hours. Find its activity after 18 hours.',lines=[['number of half-lives','time ÷ half‑life'],['','18 ÷ 6'],['','3']],end='800 → 400 → 200 → <b>100 Bq</b>'),
 mistakes=[m('Half-life is the time for the mass of the sample, or “the substance”, to halve.','Say the time for the <b>activity</b> to halve.','IG-PH-1P-2406-R-Q8aii'),
 m('The half-life is the halved activity, such as 320.','That is an activity in Bq. The half-life is the <b>time</b> it takes to get there.','IG-PH-1P-2306-Q1ciii'),
 m('The points are joined with straight lines.','Draw <b>one smooth curve</b>.','IG-PH-1P-2001-Q11a'),
 m('Points off the curve are “human error”.','Decay is <b>random</b>, so the count varies.','IG-PH-1P-2306-Q1civ')]))
S.append(dict(star='S56',name='Uses and dangers',definitions=[
 d('irradiation','Irradiation','What is irradiation?','Being exposed to radiation from a source.','Saying that the object becomes radioactive'),
 d('contamination','Contamination','What is contamination?','Getting radioactive material on or in something.')],formulas=[],
 notes=[n('7.14','<table class="tn-t"><tr><th>Use</th><th>Type</th><th>Why it works</th></tr><tr><th>Medical tracer</th><td>gamma</td><td>It passes out of the body to a detector. A short half-life means the activity in the body soon falls.</td></tr><tr><th>Treating cancer</th><td>gamma</td><td>It kills cancer cells.</td></tr><tr><th>Sterilising</th><td>gamma</td><td>It passes through the packaging and kills bacteria.</td></tr><tr><th>Checking paper thickness</th><td>beta</td><td>Thicker paper absorbs more beta, so the count rate decreases.</td></tr><tr><th>Smoke alarm</th><td>alpha</td><td>It ionises air, so a current flows. Smoke absorbs the alpha, so the current drops.</td></tr></table>'),
 n('7.15','Irradiation stops when you move away from the source. It does not make an object radioactive. Contamination goes on until the material is removed or has decayed.'),
 n('7.16','Radiation ionises atoms in cells. This can kill cells, damage tissue or cause <b>mutations</b>, which can lead to cancer. Alpha is the most dangerous inside the body, because it is the most ionising. Outside the body it does little harm, because skin or a few cm of air stops it.'),
 n('7.16','To reduce the risk, use tongs, keep your distance, keep the time short and use shielding.'),
 n('7.16','Some nuclear waste stays radioactive for thousands of years. It is sealed in containers that don’t corrode, then stored deep underground, away from water supplies and people.')],
 diagrams=[dia(1,'thickness','Checking the thickness of paper')],
 mistakes=[m('Contamination and irradiation are swapped.','Contamination: the <b>material</b> gets on or in you. Irradiation: only the <b>radiation</b> reaches you.','IG-PH-1P-1906-R-Q2aiii'),
 m('“Gamma is very penetrating”, and nothing more.','Finish the reason: “so it passes <b>out of the body</b> and can be <b>detected</b>”.','IG-PH-1P-2001-Q11bii'),
 m('Wear a lab coat to stay safe.','Use <b>tongs</b>, or keep the source in a <b>lead-lined box</b>.','IG-PH-1P-2506-Q9b')]))
S.append(dict(star='S57',name='Fission',definitions=[d('fission','Nuclear fission','What is nuclear fission?',bank['nuclear fission'],'“Daughter cells”, or “atom” instead of “nucleus”')],formulas=[],
 notes=[n('7.18','A uranium-235 nucleus <b>absorbs</b> a neutron. This makes it unstable, so it <b>splits</b>.'),
 n('7.19','It makes two smaller <b>daughter nuclei</b>, which are radioactive, and two or three neutrons.'),
 n('7.18','The energy released is mostly in the <b>kinetic</b> energy store of these fission products.'),
 n('7.17','Fission, fusion and radioactive decay can all be a source of energy.')],
 diagrams=[dia(2,'fission','Fission of uranium-235')],
 mistakes=[m('The atom splits.','The <b>nucleus</b> splits.','IG-PH-1P-2311-Q9aii'),
 m('The neutron hits the nucleus.','The neutron is <b>absorbed</b> by the nucleus.','IG-PH-2P-2306-Q5a'),
 m('Coal or gas is a nuclear fuel.','The fuel is <b>uranium-235</b>.','IG-PH-1P-2311-Q9ai')]))
S.append(dict(star='S58',name='Chain reactions and reactors',definitions=[d('chain-reaction','Chain reaction','What is a chain reaction?',bank['chain reaction'])],formulas=[],
 notes=[n('7.20','One fission gives out two or three neutrons. If other uranium-235 nuclei absorb them, those nuclei split too, and the reaction keeps going.'),
 n('7.21','The <b>fuel rods</b> contain uranium-235, which undergoes fission.'),
 n('7.21','The <b>moderator</b> (water or graphite) <b>slows neutrons down</b>. Uranium-235 absorbs slow neutrons more easily than fast ones.'),
 n('7.21','The <b>control rods</b> (boron) <b>absorb neutrons</b>. Lowering them leaves fewer neutrons to cause fission, so the reaction slows down.'),
 n('7.22','The <b>shielding</b> (thick concrete) <b>absorbs</b> neutrons and gamma rays, so they don’t escape from the reactor and harm people.')],
 diagrams=[dia(1,'chain','A chain reaction'),dia(5,'reactor','Inside a reactor')],
 mistakes=[m('Control rods slow the neutrons down.','Control rods <b>absorb</b> neutrons. The <b>moderator</b> slows them.','IG-PH-1P-1906-Q9a'),
 m('Shielding “protects people”.','Say how: it <b>absorbs</b> the <b>neutrons and gamma rays</b>.','IG-PH-2P-2206-Q5b')]))
S.append(dict(star='S59',name='Fusion',definitions=[d('fusion','Nuclear fusion','What is nuclear fusion?','Two small nuclei joining to make a larger nucleus, with a loss of mass and a release of energy.','“Atoms” instead of “nuclei”')],formulas=[],
 notes=[n('7.24','The nuclei that are made have slightly less mass than the nuclei that joined. This loss of mass is released as energy.'),
 n('7.25','Fusion is the energy source for stars.'),
 n('7.26','Nuclei are positive, so they <b>repel</b> each other. At a very <b>high temperature</b> they move fast enough to get close and fuse. A very <b>high pressure</b> makes them collide more often.'),
 n('7.23','<table class="tn-t"><tr><th>Fission</th><th>Fusion</th></tr><tr><td>one large nucleus splits</td><td>small nuclei join</td></tr><tr><td>starts when a nucleus absorbs a neutron</td><td>needs very high temperature and pressure</td></tr><tr><td>makes radioactive daughter nuclei</td><td>makes helium, which is not radioactive</td></tr><tr><td>used in nuclear power stations</td><td>happens in stars</td></tr></table>')],
 diagrams=[dia(1,'fusion','Two hydrogen nuclei fuse')],
 mistakes=[m('Atoms or particles join.','<b>Nuclei</b> join.','IG-PH-1P-2011-R-Q4c'),
 m('“Like charges repel”, and nothing more.','Say both: <b>nuclei are positive</b>, and like charges <b>repel</b>.','IG-PH-2P-2201-Q3b'),
 m('Fusion needs “high energy”.','It needs a <b>high temperature</b>, so nuclei have enough <b>kinetic</b> energy to get close.','IG-PH-2P-2311-Q1b')]))
import csv
idx={r['part_id']:r['in_student_bank'] for r in csv.DictReader(open(ROOT+'/data/exam/parts_index.csv'))}
spec=set()
for s in S:
    for x in s['mistakes']:
        assert idx[x['_src']]=='True',x; del x['_src']
    for x in s['notes']+[s[k] for k in('practical','example') if k in s]: spec|=set(x['spec'])
print('missing spec points:',[f'7.{i}' for i in range(1,27) if f'7.{i}' not in spec])
strip=lambda h:re.sub('<[^>]+>',' ',h)
for s in S: print(s['star'],sum(len(strip(x['html']).split()) for x in s['notes']),'words')
import os
out=ROOT+'/mockups/student/notes'; os.makedirs(out,exist_ok=True)
for s in S:
    for x in s['notes']+s['mistakes']+s['definitions']:
        for k in('html','wrong','right','text'):
            if k in x: x[k]=re.sub(r'(arbon|ranium)-(\d)','\\1‑\\2',x[k])
js='/* Radioactivity notes: definitions, formulae, notes, diagrams and common mistakes, one section per star. One copy, read by the notes page and the topic notes map.\n   Definitions use the wording in data/definitions.json where it has the term. Mistakes come from released papers only. Built by tools/student/notes/build.py: change the words there. */\n(window.COSMOS_TOPIC_NOTES=window.COSMOS_TOPIC_NOTES||{})[7]={name:"Radioactivity",sections:'+json.dumps(S,ensure_ascii=False,indent=1)+'};\n'
open(out+'/radioactivity.js','w').write(js)
