"""Practical: density (5.4). Words and drawings. Every mistake and question comes from a released exam part (build.py checks)."""
from kit import *
_svg=maker('pr-den')
def svg(name,h,title,body,x=0,w=340,y=0):
    """340 units wide instead of 420, so 17-unit labels stay above 15 px in a column on a small laptop"""
    return _svg(name,h,title,body).replace(f'viewBox="0 0 420 {h}"',f'viewBox="{x} {y} {w} {h-y}"')
SKY='#D5E8F6'; WARM='#F9E3C2'; STONE='#9AA6B8'
def path(d,f='none',s=INK,w=2.2): return f'<path d="{d}" fill="{f}" stroke="{s}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round"/>'
def both(x1,y1,x2,y2): return line(x1,y1,x2,y2,INK,2,'marker-start="url(#@a)" marker-end="url(#@a)"')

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
 variables='Nothing is changed in this practical. You <b>measure</b> the mass and the volume, and <b>calculate</b> the density.',
 methods=[
  dict(name='Regular solid',svg=svg('block',178,'A rectangular block with its length, width and height marked. A ruler lies along its length with zero at the edge of the block.',block(),w=352,y=-8),
   steps=['Put a balance on a level surface and zero it. Measure the <b>mass</b>.','Measure the length, width and height with a <b>ruler</b>. Use callipers for a small object.','Measure each side in several places, and find a mean.','Calculate the <b>volume</b>, then the <b>density</b>.'],
   eq='volume = length × width × height',
   also='Ball: measure the diameter with callipers in several directions, and find the mean. Halve it to find the radius, r.',alsoEq='volume = ⁴⁄₃ × π × r³'),
  dict(name='Irregular solid',svg=svg('rise',204,'Two measuring cylinders. Before: the water is at 30 cm³. After a stone is lowered in on a thread and covered, the water is at 42 cm³.',rise(),24),
   steps=['Put a balance on a level surface and zero it. Measure the <b>mass</b> of the solid while it is dry.','Part-fill a <b>measuring cylinder</b> with water. Read the <b>volume</b> at eye level, from the bottom of the curved surface (the meniscus).','Lower the solid in gently on a thread, until it is fully submerged. No water should splash out.','Read the new volume in the same way, and subtract. Calculate the <b>density</b>.'],
   eq='volume = new reading − first reading',
   also='Too big for the cylinder: fill a displacement (eureka) can to the spout, and lower the solid in gently until it is fully submerged. Catch all the water that runs out in a measuring cylinder. Its volume is the volume of the solid.'),
  dict(name='Liquid',svg=svg('liquid',196,'A measuring cylinder of liquid on a balance. An eye is level with the bottom of the curved surface of the liquid.',liquid(),40),
   steps=['Put a balance on a level surface and zero it. Measure the mass of an empty, dry <b>measuring cylinder</b>.','Pour in the liquid, and measure the mass again.','Subtract to find the <b>mass</b> of the liquid.','Stand the cylinder on a level surface, and wait for the liquid to run down the sides. Read the <b>volume</b> at eye level, from the bottom of the meniscus.','Calculate the <b>density</b>.'],
   eq='mass = total − empty cylinder',
   also='Or zero the balance with the empty cylinder on it. It then shows only the mass of the liquid.')],
 results=dict(intro='A dry stone has a mass of 62.5 g. Its volume is measured four times.',
  head='Volume in cm³',values=['25','24','31','26'],odd=2,oddWord='anomalous',
  lines=[['mean volume','(25 + 24 + 26) ÷ 3'],['','25 cm³'],['density','mass ÷ volume'],['','62.5 ÷ 25'],['','<b>2.5 g/cm³</b>']]),
 better=[['Zero the balance first.','This makes the mass more accurate.'],
  ['Repeat each measurement.','Leave out anomalous results, and find the mean. This makes the result more reliable.'],
  ['Give the mean to the same number of decimal places as the readings.',''],
  ['For small objects, measure several identical ones together.','Then divide by how many there are. An error in the reading matters less.']],
 mistakes=[
  m('Measure the mass with a “scale”.','Write <b>balance</b>. A scale is only the markings on an instrument.','IG-PH-1P-2301-R-Q8ai'),
  m('“Avoid parallax”, and nothing more.','Say how: read the bottom of the meniscus at <b>eye level</b>.','IG-PH-1P-2011-R-Q6b'),
  m('Find the volume first, then the mass.','Find the <b>mass first</b>. A wet solid has a larger mass.','IG-PH-1P-2001-R-Q8a'),
  m('Asked how to improve reliability: “repeat it”, and nothing more.','Repeat, leave out anomalous results and <b>find the mean</b>.','IG-PH-1P-2301-R-Q8aii'),
  m('Asked how to measure the mass accurately: “repeat and find the mean”.','Say <b>how to use the balance</b>: zero it, on a level surface.','IG-PH-2P-2506-Q1a'),
  m('Include the anomalous result in the mean.','Leave it out, and divide by the number of results <b>you used</b>.','IG-PH-1P-2111-Q5cii'),
  m('“Measure the mass and the volume”, and nothing more.','Say <b>how</b>: name each instrument and describe how to use it.','IG-PH-1P-2001-R-Q8a')],
 # one line for each question, in the student's words; build.py adds the paper and the marks
 questions=[('Mass, repeats and volume of a gold ring',['IG-PH-1P-2506-R-Q10ai','IG-PH-1P-2506-R-Q10aii','IG-PH-1P-2506-R-Q10aiii','IG-PH-1P-2506-R-Q10b']),
  ('Mass and volume of a dice',['IG-PH-2P-2506-Q1a','IG-PH-2P-2506-Q1bi']),
  ('Mass and volume of small rocks',['IG-PH-1P-2406-R-Q5a']),
  ('Mass and volume of a knee bone',['IG-PH-1P-2306-Q6b']),
  ('Air in a foil balloon',['IG-PH-1P-2301-R-Q8ai','IG-PH-1P-2301-R-Q8aii','IG-PH-1P-2301-R-Q8c']),
  ('Density of a hailstone',['IG-PH-1P-2206-R-Q8ai']),
  ('Accuracy, repeats and a mean',['IG-PH-1P-2111-Q5a','IG-PH-1P-2111-Q5b','IG-PH-1P-2111-Q5ci','IG-PH-1P-2111-Q5cii']),
  ('Two ways to find the volume of a liquid',['IG-PH-1P-2101-Q11c']),
  ('Mass and volume of a liquid',['IG-PH-1P-2011-R-Q6a','IG-PH-1P-2011-R-Q6b']),
  ('Working with liquid nitrogen',['IG-PH-2P-2011-Q1bi','IG-PH-2P-2011-Q1bii']),
  ('Mass and volume of a rock',['IG-PH-1P-2001-R-Q8a'])])
