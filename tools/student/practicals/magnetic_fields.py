"""Practical: magnetic field patterns (6.6)."""
import random
from shared import *
svg=frame('pr-mag')
def filings():
    # short filings on a card, each lying along the field of the two poles underneath, thicker on the page where the field is stronger
    R=random.Random(4); N,S=(150,104),(270,104); s=box(24,8,372,192,'#fff',6)
    d=''
    for gx in range(36,388,11):
        for gy in range(20,192,11):
            x=gx+R.uniform(-3,3); y=gy+R.uniform(-3,3)
            a=(x-N[0],y-N[1]); b=(x-S[0],y-S[1]); ra=math.hypot(*a); rb=math.hypot(*b)
            if ra<9 or rb<9: continue
            fx=a[0]/ra**3-b[0]/rb**3; fy=a[1]/ra**3-b[1]/rb**3; f=math.hypot(fx,fy); fx/=f; fy/=f
            if R.random()>min(1,.42+f*900): continue
            d+=f'M{x-fx*4.4:.1f} {y-fy*4.4:.1f}L{x+fx*4.4:.1f} {y+fy*4.4:.1f}'
    s+=path(d,s='#46546C',w=1.7)
    return s+f'<rect x="126" y="84" width="168" height="40" fill="#fff" fill-opacity=".72" stroke="{INK}" stroke-width="1.8" stroke-dasharray="6 5"/>'+t(210,111,'magnet under card','middle',z=18)
P=dict(id='magnetic-fields',spec='6.6',star='S46',t=6,name='Magnetic field patterns',title='Magnetic field patterns',skills=['K13'],wide=1,
 methods=[
  dict(name='Plotting compass',svg=notes('magnetism','compass',90,0,320).replace('y="66"','y="69"'),
   steps=['Put a bar magnet on paper, and draw around it.','Put a <b>plotting compass</b> near the north pole. Mark a dot where the needle points.','<b>Move</b> the compass so that its tail is on the dot. Mark the next dot.','Repeat until you reach the south pole. <b>Join the dots</b> with a smooth curve.','Add an arrow the way the needle points. Start again from other places.'],
   also='Shows the <b>shape</b> and the <b>direction</b>.'),
  dict(name='Iron filings',svg=svg('filings',208,'Iron filings on a card over a bar magnet. They lie along curves from one pole to the other.',filings(),x=16,w=388),
   steps=['Put a card on top of the magnet.','<b>Sprinkle</b> iron filings thinly over the card.','<b>Tap</b> the card gently, until the pattern shows.','Use a plotting compass to find the <b>direction</b>.'],
   also='Filings show the <b>shape</b> only.')],
 results=dict(pics=[['One bar magnet',notes('magnetism','bar',16,0,388)],['Two magnets, opposite poles facing',notes('magnetism','uniform')],['Two magnets, like poles facing',notes('magnetism','repel')]],
  reads=[['Arrows','go from north to south.'],['Lines close together:','the field is strong.'],['Evenly spaced, parallel lines:','the field is uniform.']]),
 mistakes=[
  m('Iron filings show the direction of the field.','Only a <b>plotting compass</b> shows the direction.','IG-PH-1P-2511-Q6aii'),
  m('Sprinkle the filings, and nothing more.','<b>Tap the card</b> so that they line up.','IG-PH-1P-2201-Q1d'),
  m('“Put compasses around the magnet”, and nothing more.','Mark dots, move the compass, and <b>join the dots</b>.','IG-PH-1P-2511-Q6aii')],
 questions={'1P-2511-Q6':'Field between two magnets','1P-2201-Q1':'Shape of the field','1P-2106-Q2':'Finding the direction','1P-2011-R-Q10':'Shape and direction of the field','1P-1906-Q2':'Field around a bar magnet','1P-1906-R-Q11':'Method for shape and direction'})
