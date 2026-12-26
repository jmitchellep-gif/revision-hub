"""Practical: density (5.4). Words and drawings. Every mistake and question comes from a released exam part (build.py checks)."""
from shared import *
svg=frame('pr-den')

def block():
    # a box seen from the front and above, its length beside a ruler that starts at the box's own edge. One cm is 40 units, in millimetres like a school ruler
    s=path('M84 62H244V122H84Z',WARM)+path('M84 62L118 34H278L244 62Z','#FCEFDB')+path('M244 62L278 34V94L244 122Z','#EBCF9F')
    s+=path('M84 130H330V170H84Z','#fff')+''.join(line(84+i*4,130,84+i*4,130+(16 if i%10==0 else 12 if i%5==0 else 8),INK,1.1) for i in range(1,60))
    s+=''.join(t(84+i*40,165,str(i),'middle',z=17) for i in range(1,6))+t(325,165,'cm','end',z=17)
    return s+both(118,24,278,24)+t(198,16,'length','middle')+both(70,63,70,121)+t(61,98,'height','end')+both(254,124,287,97)+t(290,123,'width')
def cylinder(x,level,stone):
    """30 to 50 cm³ is 60 units; the curve of the water surface has its lowest point on the level"""
    top,base=22,172; y=lambda v:base-14-v*2.5
    Y=y(level); s=path(f'M{x} {Y-5}Q{x+4} {Y} {x+28} {Y}Q{x+52} {Y} {x+56} {Y-5}V{base}H{x}Z',SKY,'none',0)
    s+=path(f'M{x} {Y-5}Q{x+4} {Y} {x+28} {Y}Q{x+52} {Y} {x+56} {Y-5}',s=BE,w=2.4)
    if stone: s+=line(x+27,6,x+27,136,INK,1.5)+path(f'M{x+12} 162q-5 -19 9 -24q17 -6 25 6q7 15 -3 21q-22 6 -31 -3Z',STONE)
    s+=path(f'M{x} {top}V{base}H{x+56}V{top}')
    for v in range(10,51,5): s+=line(x+56,y(v),x+56-(18 if v%10==0 else 10),y(v),INK,1.6)
    return s+''.join(t(x+64,y(v)+6,str(v),z=17) for v in(10,20,30,40,50)),Y
def rise():
    a,ya=cylinder(66,30,0); b,yb=cylinder(232,42,1)
    return a+b+t(94,196,'before','middle')+t(260,196,'after','middle')+t(180,100,'cm³','middle',SOFT,z=17)
def liquid():
    # the cylinder stands on a balance; the eye is level with the bottom of the curve
    x,b=120,140; Y=78
    s=path(f'M{x} {Y-6}Q{x+4} {Y} {x+32} {Y}Q{x+60} {Y} {x+64} {Y-6}V{b}H{x}Z','#F7DFA0','none',0)+path(f'M{x} {Y-6}Q{x+4} {Y} {x+32} {Y}Q{x+60} {Y} {x+64} {Y-6}',s='#9A6B00',w=2.4)
    s+=path(f'M{x} 14V{b}H{x+64}V14')+''.join(line(x+64,v,x+64-(16 if i%2==0 else 9),v,INK,1.5) for i,v in enumerate(range(30,136,12)))
    s+=path('M84 142H220V150H84Z','#D8E0EC')+path('M92 150H212L222 188H82Z','#fff')+path('M122 160H182V180H122Z','#EAF1FC',w=1.6)+t(152,176,'142 g','middle',z=17)
    s+=line(x+34,Y,286,Y,BE,2,'stroke-dasharray="6 5"')
    s+=path(f'M290 {Y}Q312 {Y-20} 334 {Y}Q312 {Y+20} 290 {Y}Z','#fff')+f'<circle cx="306" cy="{Y}" r="7.5" fill="{INK}"/>'
    return s+t(312,Y+44,'eye level','middle')+t(232,184,'balance')

P=dict(id='density',spec='5.4',star='S38',t=5,name='Density',title='Measuring density',formula='density = mass ÷ volume',skills=['K13','K14'],
 methods=[
  dict(name='Regular solid',svg=svg('block',178,'A rectangular block with its length, width and height marked. A ruler lies along its length with zero at the edge of the block.',block(),w=352,y=-8),
   steps=['Zero a balance. Measure the <b>mass</b>.','Measure the length, width and height with a <b>ruler</b>.','Repeat in several places, and find the mean.','Calculate the volume.'],
   eq='volume = length × width × height',
   also='Ball: measure the diameter with <b>callipers</b>, and halve it to find the radius.',alsoEq='volume = ⁴⁄₃ × π × r³'),
  dict(name='Irregular solid',svg=svg('rise',204,'Two measuring cylinders. Before: the water is at 30 cm³. After a stone is lowered in on a thread and covered, the water is at 42 cm³.',rise(),24),
   steps=['Zero a balance. Measure the <b>mass</b> of the dry solid.','Put water in a <b>measuring cylinder</b>. Read the volume.','Lower the solid in on a thread, without splashing, until it is fully <b>submerged</b>.','Read the new volume.'],
   eq='volume = new reading − first reading',
   also='Too big: lower it into a full <b>eureka can</b>. Catch the water that runs out in a <b>measuring cylinder</b>. Its volume is the volume of the solid.'),
  dict(name='Liquid',svg=svg('liquid',196,'A measuring cylinder of liquid on a balance. An eye is level with the bottom of the curved surface of the liquid.',liquid(),40),
   steps=['Zero a balance. Measure the <b>mass</b> of an empty <b>measuring cylinder</b>.','Pour in the liquid. Measure the mass again.','Read the <b>volume</b> at eye level, from the bottom of the curved surface (the meniscus).'],
   eq='mass = total − empty cylinder')],
 results=dict(intro='A stone has a mass of 62.5 g. Its volume is measured four times.',
  head='Volume (cm³)',values=['25','24','31','26'],odd=2,oddWord='anomalous',
  lines=[['mean volume','(25 + 24 + 26) ÷ 3'],['','25 cm³'],['density','mass ÷ volume'],['','62.5 ÷ 25'],['','<b>2.5 g/cm³</b>']]),
 better=[['Level surface:','for the balance and the measuring cylinder.'],['Repeat:','leave out anomalous results, and find the mean.'],['Small objects:','measure several together, then divide.']],
 mistakes=[
  m('Measure the mass with a “scale”.','Use a <b>balance</b>.','IG-PH-1P-2301-R-Q8ai'),
  m('“Avoid parallax”, and nothing more.','Read the bottom of the meniscus at <b>eye level</b>.','IG-PH-1P-2011-R-Q6b'),
  m('Find the volume first, then the mass.','Find the <b>mass first</b>, while the solid is dry.','IG-PH-1P-2001-R-Q8a'),
  m('“Repeat it”, and nothing more.','Repeat, and <b>find the mean</b>.','IG-PH-1P-2301-R-Q8aii'),
  m('Include the anomalous result in the mean.','Leave it out, and divide by the number of results <b>you used</b>.','IG-PH-1P-2111-Q5cii')],
 # one line for each question, in the student's words; build.py adds its parts, the paper and the marks
 questions={'1P-2511-Q8':'Volume of clay in a pot','1P-2506-R-Q10':'Mass, repeats and volume of a gold ring','2P-2506-Q1':'Mass and volume of a dice','1P-2406-R-Q5':'Mass and volume of small rocks','1P-2306-Q6':'Mass and volume of a knee bone',
  '1P-2301-R-Q8':'Air in a foil balloon','1P-2206-R-Q8':'Density of a hailstone','1P-2111-Q5':'Accuracy, repeats and a mean','1P-2101-Q11':'Two ways to find the volume of a liquid','1P-2011-R-Q6':'Mass and volume of a liquid',
  '2P-2011-Q1':'Working with liquid nitrogen','1P-2001-R-Q8':'Mass and volume of a rock'})
