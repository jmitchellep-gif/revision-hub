"""Practical: force and extension (1.22)."""
from shared import *
svg=frame('pr-ext')
P=dict(id='extension',spec='1.22',star='S12',t=1,name='Force and extension',title='Force and extension',skills=['K13','K14','K8'],
 methods=[dict(name='Stretching a spring',svg=notes('forces','hooke',4,0,400),
   steps=['Clamp a <b>ruler</b> vertically beside the spring. Check it with a set square.','Measure the original length of the spring.','Hang a weight on it. Measure the new length at <b>eye level</b>.','Add more weights, one at a time. Measure the length each time.','Repeat, and find the mean.'],
   eq='extension = new length − original length',
   vars=['force (the weight added)','extension','same spring'],
   also='Repeat with a metal wire and a rubber band. Use a long wire, because its extension is small. Wear goggles.')],
 results=dict(big=1,svg=notes('forces','stretch'),
  reads=[['Straight line through the origin:','extension is directly proportional to force (Hooke’s law).'],['Curve:','Hooke’s law is no longer obeyed.']]),
 better=[['Fix a pointer to the spring:','it makes the ruler easier to read accurately.'],['Measure again while taking the weights off:','then find the mean.']],
 mistakes=[
  m('“Avoid parallax”, and nothing more.','Read the ruler at <b>eye level</b>.','IG-PH-1P-2201-Q9a'),
  m('“Measure the extension”, and nothing more.','Measure both lengths with a <b>ruler</b>, and subtract.','IG-PH-1P-2111-Q10a'),
  m('Leave out the point at the origin.','Plot it: no force, no extension.','IG-PH-1P-2201-Q9bi'),
  m('Join the first point to the last.','Draw the line that fits <b>all</b> the points, except anomalous ones.','IG-PH-1P-2201-Q9biii')],
 questions={'1P-2306-R-Q8':'Original length of a spring','1P-2201-Q9':'Method and graph for a spring','1P-2111-Q10':'Extension of a rubber band'})
