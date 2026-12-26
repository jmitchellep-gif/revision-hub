"""Practical: the refractive index of glass (3.19)."""
from shared import *
P=dict(id='refractive-index',spec='3.19',star='S28',t=3,name='Refractive index of glass',title='Refractive index of glass',formula='n = sin i ÷ sin r',skills=['K13','K14','K10'],
 methods=[dict(name='Glass block and ray box',svg=notes('waves','block',26,0,316),
   steps=['Draw around the block on paper. Draw a <b>normal</b> at one side.','Shine a thin ray from a <b>ray box</b> at the point where the normal meets the block.','Mark the ray going in and coming out with crosses.','Take the block away. Join the crosses, then draw the ray <b>inside</b> the block.','Measure <b>i</b> and <b>r</b> from the normal with a protractor.','Repeat for at least five angles of incidence.'],
   vars=['angle of incidence, i','angle of refraction, r','same block and colour of light'])],
 results=dict(svg=notes('waves','sines',70,0,340).replace('x="346" y="212" text-anchor="end"','x="235" y="212" text-anchor="middle"'),
  reads=[['Plot sin i against sin r:','a straight line through the origin.'],['Gradient:','this is the refractive index, n.']],
  lines=[['n','change in sin i ÷ change in sin r'],['','0.90 ÷ 0.60'],['','<b>1.5</b>']]),
 better=[['Several angles:','use the gradient, or the mean of n.'],['Large triangle:','gives a more accurate gradient.']],
 mistakes=[
  m('Measure the angles from the surface of the glass.','Measure them from the <b>normal</b>.','IG-PH-1P-2111-Q6biii'),
  m('“Repeat and average”, and nothing more.','<b>Change i</b>, find n each time, then find the mean of n.','IG-PH-1P-2101-Q9av'),
  m('Use a torch.','Use a <b>ray box</b> or a laser: the ray must be thin.','IG-PH-1P-2201-R-Q7a'),
  m('“Find i and r”, and nothing more.','Say how: <b>mark the rays</b>, draw the normal, use a protractor.','IG-PH-1P-2001-R-Q10bi'),
  m('Plot sin r up, and say the gradient is n.','Put <b>sin i up</b>. The other way round, the gradient is 1 ÷ n.','IG-PH-1P-2111-Q6c')],
 questions={'1P-2411-Q6':'Method for a transparent block','1P-2201-R-Q7':'Describe the whole experiment','1P-2111-Q6':'Equipment, angles and using a graph','1P-2101-Q9':'Flint glass: angles and reliability','1P-2001-R-Q10':'Method, graph and gradient'})
