"""Practical: conduction, convection and radiation (4.9)."""
from shared import *
svg=frame('pr-ene')
def convection():
    # the crystal is at the bottom left, over the flame; the coloured water goes up that side, across and down the other
    s=path('M80 40V166a8 8 0 0 0 8 8H252a8 8 0 0 0 8 -8V40',SKY)+path('M81 41H259',s=BE,w=2.4)
    V='#7A3E9D'; s+=path('M106 160C104 110 104 70 128 62H212C236 70 238 120 232 158C226 166 160 166 136 164',s=V,w=3.2,x='stroke-opacity=".55"')
    for x,y,a in((105,104,-90),(170,62,0),(236,112,90),(180,164,180)): s+=f'<path transform="translate({x} {y}) rotate({a})" d="M9 0L-7 -8V8Z" fill="{V}"/>'
    s+=path('M100 172l5 -9h9l5 9Z',V,V,1)+path('M110 180q-12 13 0 24q12 -11 0 -24Z','#F6A03C',AL,1.6)
    return s+t(74,196,'heat','end')+t(115,136,'warm','start',z=18)+t(226,136,'cool','end',z=18)+line(122,170,150,196,INK,1.5)+t(156,204,'purple crystal')
def graph():
    ox,oy=70,190; s=axes(ox,oy,290,170,'','time (s)')
    return s+''.join(box(ox+24+i*88,oy-h,56,h,c,0)+t(ox+52+i*88,oy+26,n,'middle') for i,(n,h,c) in enumerate((('copper',34,'#E0A070'),('iron',76,'#C3CAD6'),('glass',152,'#DCEBF5'))))
P=dict(id='energy-transfer',spec='4.9',star='S32',t=4,name='Conduction, convection and radiation',title='Conduction, convection and radiation',skills=['K13','K8'],
 methods=[
  dict(name='Conduction',svg=notes('energy','rods',8,0,368),
   steps=['Stick a coin to the end of each rod with <b>wax</b>.','Touch the other ends to the same heater. Start a <b>stopwatch</b>.','Record the time for each coin to fall.','Let the rods <b>cool</b>. Repeat, and find the mean time.'],
   vars=['material of the rod','time for the coin to fall','same length and thickness of rod, and amount of wax'],
   also='Shortest time: best conductor.'),
  dict(name='Convection',svg=svg('conv',212,'A beaker of water is heated under a purple crystal at one side. The purple water rises, moves across the top and sinks at the other side.',convection(),x=20,w=290),
   steps=['Put a purple <b>crystal</b> (potassium manganate(VII)) at the bottom of a beaker of cold water, at one side.','Heat gently under the crystal.','Watch where the colour moves.'],
   also='Warm water is <b>less dense</b>, so it rises. Cooler, denser water sinks and takes its place.'),
  dict(name='Radiation',svg=notes('energy','cans',36,8,350),
   steps=['Put <b>equal volumes</b> of cold water in a black can and a silver can.','Put both the <b>same distance</b> from the heater.','Measure the temperature of the water at the start, and after ten minutes.','Repeat, and find the mean.'],
   vars=['colour of the can','temperature rise','same volume, distance, time and starting temperature'],
   also='The water in the black can gets hotter: dull black is the better <b>absorber</b>.')],
 results=dict(svg=svg('graph',232,'A bar chart of the time for the coin to fall. Copper has the shortest time, then iron, then glass.',graph(),x=30,w=350),
  reads=[['Bar chart:','the material is a category, not a number.'],['Shortest bar:','the best conductor.']]),
 better=[['Fair test (valid):','control the other variables.'],['Reliable:','repeat, leave out anomalous results, and find the mean.']],
 mistakes=[
  m('Control variable: “same beaker” or “same strips”.','Same <b>length</b>, <b>thickness</b> or starting temperature.','IG-PH-1P-2506-R-Q4ai'),
  m('A bar chart “is easier to read”.','The material is <b>categoric</b>, not continuous.','IG-PH-1P-2411-Q10bii'),
  m('To make it more reliable, test more metals.','<b>Repeat</b> with the same metals, and find the mean.','IG-PH-1P-2411-Q10aiv'),
  m('To make it valid, repeat it.','Name a variable to <b>keep the same</b>.','IG-PH-1P-2411-Q10aiii'),
  m('Count up in 3s or 30s on the axis.','Use steps of <b>1, 2, 5 or 10</b>.','IG-PH-1P-2411-Q10bi')],
 questions={'1P-2506-R-Q4':'Conduction in four metal bars','1P-2411-Q10':'Coins falling from metal rods','2P-2406-Q3':'Radiation: black and silver bottles','1P-2311-Q5':'Conduction in metal strips'})
