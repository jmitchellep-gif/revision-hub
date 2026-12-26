"""Practical: refraction in blocks and prisms (3.17)."""
from shared import *
svg=frame('pr-rfr')
unit=lambda dx,dy:(dx/math.hypot(dx,dy),dy/math.hypot(dx,dy))
def semi():
    # flat side up, ray aimed at its centre: 50° in air is 31° in glass (n = 1.5), then straight out through the curved side
    cx,cy,R=170,84,92; i=math.radians(50); r=math.asin(math.sin(i)/1.5)
    s=path(f'M{cx-R} {cy}H{cx+R}A{R} {R} 0 0 1 {cx-R} {cy}Z',SKY)+dash(cx,8,cx,cy+66)
    s+=ray(cx-104*math.sin(i),cy-104*math.cos(i),cx,cy)+line(cx,cy,cx+R*math.sin(r),cy+R*math.cos(r),AL,2.8)+ray(cx+R*math.sin(r),cy+R*math.cos(r),cx+146*math.sin(r),cy+146*math.cos(r))
    s+=path(f'M{cx-34*math.sin(i):.1f} {cy-34*math.cos(i):.1f}A34 34 0 0 1 {cx} {cy-34}',w=1.8)+path(f'M{cx} {cy+38}A38 38 0 0 0 {cx+38*math.sin(r):.1f} {cy+38*math.cos(r):.1f}',w=1.8)
    return s+t(cx-22,cy-42,'i','middle',w=700)+t(cx+15,cy+60,'r','middle',w=700)+t(cx+8,24,'normal')+t(cx-50,cy+34,'glass','middle')
def prism():
    # equilateral, n = 1.5, both refractions worked out from Snell's law
    A,B,C=(170,20),(76,183),(264,183); h=(3**.5)/2; p=(A[0]+(B[0]-A[0])*.56,A[1]+(B[1]-A[1])*.56)
    nl=(-h,-.5); a=math.radians(48); g=math.atan2(-nl[1],-nl[0])-a; d=(math.cos(g),math.sin(g)); d2=refract(d,nl,1/1.5)
    e=unit(C[0]-A[0],C[1]-A[1]); det=d2[0]*-e[1]+e[0]*d2[1]; k=((A[0]-p[0])*-e[1]+e[0]*(A[1]-p[1]))/det; q=(p[0]+k*d2[0],p[1]+k*d2[1])
    d3=refract(d2,(-h,.5),1.5)
    s=path(f'M{A[0]} {A[1]}L{B[0]} {B[1]}H{C[0]}Z',SKY)
    s+=dash(p[0]+nl[0]*56,p[1]+nl[1]*56,p[0]-nl[0]*44,p[1]-nl[1]*44)+dash(q[0]-h*44,q[1]+.5*44,q[0]+h*56,q[1]-.5*56)
    s+=ray(p[0]-d[0]*112,p[1]-d[1]*112,*p)+ray(*p,*q)+ray(*q,q[0]+d3[0]*104,q[1]+d3[1]*104)
    return s+t(170,170,'glass','middle')
P=dict(id='refraction',spec='3.17',star='S28',t=3,name='Refraction in blocks and prisms',title='Refraction in blocks and prisms',skills=['K13','K14'],
 methods=[
  dict(name='Rectangular block',svg=notes('waves','block',26,0,316),
   steps=['Draw around the block on paper.','Shine a <b>thin ray</b> at one side with a ray box.','Mark the ray going in and coming out with crosses.','Take the block away. Join the crosses, draw the ray <b>inside</b> the block, and draw the <b>normal</b>.','Measure <b>i</b> and <b>r</b> with a protractor.'],
   also='The ray comes out <b>parallel</b> to the ray going in.'),
  dict(name='Semi-circular block',svg=svg('semi',216,'A ray enters the centre of the flat side of a semi-circular glass block and bends towards the normal. It leaves the curved side without bending.',semi()),
   steps=['Draw around the block on paper.','Shine the ray at the <b>centre of the flat side</b>.','Mark the rays, and draw the normal at the flat side.','Measure <b>i</b> and <b>r</b>. Change i, and repeat.'],
   also='The ray doesn’t bend at the curved side. It meets it at 90°, along the normal.'),
  dict(name='Triangular prism',svg=svg('prism',206,'A ray bends towards the normal as it enters a triangular glass prism, and away from the normal as it leaves.',prism()),
   steps=['Draw around the prism on paper.','Shine the ray at one side.','Mark the rays, and draw a normal at <b>both</b> sides.','Measure the angles at each side.'],
   also='The ray bends <b>twice</b>, both times towards the base. White light splits into colours.')],
 results=dict(reads=[['Into glass:','light slows down and bends <b>towards</b> the normal, so r is smaller than i.'],['Out of glass:','light speeds up and bends <b>away from</b> the normal.'],['Along the normal:','it doesn’t change direction.']]),
 better=[['Thin ray:','it is easier to mark the middle.'],['Crosses far apart:','the line you draw has a more accurate angle.'],['Several angles:','find n = sin i ÷ sin r for each, then the mean of n.']],
 mistakes=[
  m('Measure the angle from the surface of the glass.','Measure it from the <b>normal</b>.','IG-PH-1P-2111-Q6biii'),
  m('Swap i and r.','<b>i</b> is for the ray going in. <b>r</b> is for the ray after it bends.','IG-PH-1P-2101-Q9aii'),
  m('Independent variable: “the incident ray”.','The <b>angle</b> of incidence.','IG-PH-2P-2206-R-Q6ai'),
  m('Include the anomalous angle in the mean.','Leave it out, and use <b>brackets</b> on your calculator.','IG-PH-2P-2206-R-Q6aii')],
 questions={'2P-2306-Q7':'Measuring angles for a prism','2P-2206-R-Q6':'Semi-circular block: variables and a mean','1P-1906-R-Q9':'Drawing a normal and measuring an angle'})
