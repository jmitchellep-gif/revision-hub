"""Practical: charging insulators by friction (2.23P)."""
from shared import *
svg=frame('pr-cha')
def hang():
    # a charged ball on a string, pulled towards a rod of opposite charge; a centimetre scale behind the string
    X=lambda c:60+c*28; s=line(190-20,14,290,14,INK,4)
    s+=box(X(0)-10,92,X(10)-X(0)+20,34,'#FCEFDB',2)+''.join(line(X(i),92,X(i),92+(13 if i%5==0 else 8),INK,1.5) for i in range(11))+t(X(0)+1,121,'0','middle',z=17)+t(X(10)+8,121,'10 cm','end',z=17)
    s+=line(200,14,200,150,SOFT,1.8,'stroke-dasharray="6 5"')+line(200,14,246,166,INK,2.2)+f'<circle cx="249" cy="178" r="15" fill="{P}" stroke="{INK}" stroke-width="2"/>'+t(249,185,'+','middle',w=700)
    s+=path('M296 166H400V192H296Z','#DCE4F0')+''.join(path(f'M{x} 179h11',s=BE,w=2.8) for x in(306,326,346,366))
    return s+t(348,216,'charged rod','middle')+t(120,184,'charged ball','middle')+line(178,180,230,180,INK,1.5)
def graph():
    ox,oy=70,190; s=axes(ox,oy,290,170,'material of the rod','distance moved')
    return s+''.join(box(ox+24+i*86,oy-h,54,h,'#A9CBE8',0) for i,h in enumerate((132,56,96)))
P=dict(id='charging',spec='2.23P',star='S70',t=2,name='Charging by friction',title='Charging by friction',skills=['K13','K8'],
 methods=[
  dict(name='Same or opposite charge',svg=notes('electricity','rods'),
   steps=['Rub a polythene rod with a dry cloth. Hang it so that it can <b>turn</b>.','Rub a second polythene rod. Hold it near one end of the first.','Try again with a rubbed <b>acetate</b> rod.'],
   also='<b>Repel:</b> same charge. <b>Attract:</b> opposite charges, or only one rod is charged.'),
  dict(name='Comparing materials',svg=svg('hang',224,'A positively charged ball hangs on a string in front of a centimetre scale. It has moved towards a negatively charged rod.',hang(),x=40,w=370),
   steps=['Hang a charged ball in front of a <b>scale</b>. Read its position.','Rub a rod with a cloth. Hold it a fixed distance from the ball.','Read the new position. Subtract to find how far the ball <b>moved</b>.','Repeat, and find the mean. Then change the rod.'],
   vars=['material of the rod','distance the ball moves','same size of rod, number of rubs and distance from the ball'])],
 results=dict(svg=svg('graph',232,'A bar chart of the distance moved for rods of three different materials.',graph(),x=30,w=350),
  reads=[['Bar chart:','the material is a category, not a number.'],['Larger distance:','larger force, so more charge on the rod.']]),
 better=[['Dry rods and cloth:','damp lets the charge leak away.'],['Anomalous result:','leave it out of the mean, or measure it again.']],
 mistakes=[
  m('Swap the independent and dependent variables.','<b>Independent</b>: the material. <b>Dependent</b>: what you measure.','IG-PH-2P-2301-R-Q3aii'),
  m('Control variable: “same cloth” or “same string”.','Same <b>size of rod</b>, or same <b>distance</b> from the ball.','IG-PH-2P-2506-Q5d'),
  m('“Use a bar chart”, and nothing more.','Say why: the material is <b>categoric</b>.','IG-PH-2P-2301-R-Q3c'),
  m('Include the anomalous reading in the mean.','<b>Leave it out</b>. Keep the sign of the charge.','IG-PH-2P-2406-Q4biii')],
 questions={'2P-2506-Q5':'Charged ball in front of a scale','2P-2406-Q4':'Charge on rubbed rods','2P-2301-R-Q3':'Charged clothes in a tumble dryer'})
