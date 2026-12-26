"""Practical: the penetrating power of radiation (7.6)."""
from shared import *
svg=frame('pr-pen')
def graph():
    ox,oy=70,190; f=lambda u:(ox+u*250,oy-150*math.exp(-1.7*u))
    return axes(ox,oy,280,176,'thickness of lead','count rate')+t(ox+92,oy-108,'gamma')+curve([f(i/50) for i in range(51)])+''.join(cross(*f(u)) for u in(0,.2,.4,.6,.8,1))
P=dict(id='penetrating-power',spec='7.6',star='S52',t=7,name='Penetrating power of radiation',title='Penetrating power of radiation',skills=['K13','K8'],
 methods=[dict(name='Counting through absorbers',svg=notes('radioactivity','practical'),
   steps=['Keep the source away. Measure the <b>background count</b> for one minute.','Put the source close to the Geiger-Müller tube. Measure the count for one minute.','Put <b>paper</b> between them, and count again.','Do the same with <b>aluminium</b>, then <b>lead</b>.','Repeat each count, and find the mean.'],
   eq='corrected count = count − background count',
   vars=['absorber','count in one minute','same distance and time'],
   also='<b>Safety:</b> hold the source with tongs, point it away from people, and keep it in a lead-lined box.')],
 results=dict(svg=svg('graph',232,'A graph of count rate against thickness of lead for gamma radiation. The count rate decreases along a curve.',graph(),x=30,w=350),
  reads=[['Paper lowers the count:','alpha.'],['A few mm of aluminium lowers it:','beta.'],['Only thick lead lowers it a lot:','gamma.']]),
 better=[['Count for longer:','decay is random, so a larger count is more reliable.'],['Comparing absorbers of gamma:','use the same thickness of each.']],
 mistakes=[
  m('Measure the background with the source in place.','<b>Take the source away</b>, measure the count, then subtract it.','IG-PH-1P-2306-R-Q7bii'),
  m('The highest count shows the best absorber.','The <b>lowest</b> count shows the best absorber.','IG-PH-1P-2001-Q9eiii'),
  m('“Repeat it”, and nothing more.','Repeat, and <b>find the mean</b>.','IG-PH-1P-2306-R-Q7biii'),
  m('Join the points dot to dot.','Draw one <b>smooth curve</b> of best fit.','IG-PH-1P-2301-Q4biii'),
  m('Safety: “be careful”.','Say what to do: hold the source with <b>tongs</b>.','IG-PH-1P-2011-Q10b')],
 questions={'1P-2306-R-Q7':'Radiation from protactinium','1P-2301-Q4':'Count rate and thickness of lead','1P-2201-R-Q1':'Variables for lead sheets','1P-2011-Q10':'Showing that the radiation is gamma','1P-2001-Q9':'Comparing absorbers of gamma'})
