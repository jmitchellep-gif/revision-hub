"""Practical: temperature during a change of state (5.11P)."""
from shared import *
svg=frame('pr-chs')
def graph():
    # ice at −10 °C to water at 20 °C. Ice has half the specific heat capacity of water, so its line is twice as steep
    ox,oy=78,196; y=lambda T:oy-22-(T+10)*4.4; a=(ox,y(-10)); b=(ox+34,y(0)); c=(ox+170,y(0)); d=(ox+306,y(20))
    s=arrow(ox,oy,ox,14)+arrow(ox,oy,ox+326,oy)+up(18,(oy+14)/2,'temperature (°C)')+t(ox+163,oy+28,'time','middle')
    s+=''.join(line(ox-6,y(T),ox,y(T),INK,2)+t(ox-10,y(T)+7,str(T).replace('-','−'),'end') for T in(-10,0,10,20))
    s+=dash(ox,y(0),ox+320,y(0))+curve([a,b,c,d])
    return s+t(ox+102,y(0)-12,'melting','middle',w=700)+t(ox+40,y(-10)+4,'ice')+t(ox+226,y(0)-46,'water','end')
P=dict(id='change-of-state',spec='5.11P',star='S76',t=5,name='Temperature in a change of state',title='Temperature in a change of state',skills=['K14','K8','K9'],
 methods=[dict(name='Melting ice',svg=notes('matter','beaker',70,0,330),
   steps=['Put crushed ice from a freezer in a beaker, with a <b>thermometer</b> in the middle.','Record the temperature. Start a <b>stopwatch</b>.','Heat gently. <b>Stir</b> once some ice has melted.','Record the temperature every 30 s, until the water is warm.'],
   vars=['time','temperature','same rate of heating'],
   also='Freezing: let a hot liquid cool, and record its temperature until it is solid.')],
 results=dict(svg=svg('graph',232,'A temperature–time graph. The temperature of the ice increases from minus 10 to 0 degrees Celsius, stays at 0 while the ice melts, then increases to 20.',graph(),x=-4,w=424,y=4),
  reads=[['Flat part:','the ice is melting. The temperature stays constant.'],['Height of the flat part:','the melting point.']]),
 better=[['Electric heater:','keep it covered by the ice or water, with a lid on the beaker.'],['Repeat:','find the mean, without anomalous results.']],
 mistakes=[
  m('Draw a line with no flat part.','It is <b>flat</b> while the state changes.','IG-PH-2P-1906-Q9b'),
  m('Leave the axes without a scale.','Mark the <b>temperatures and times</b> in the question.','IG-PH-2P-2001-R-Q5ai'),
  m('Draw the ice and water lines equally steep.','Ice has a lower specific heat capacity, so its line is <b>steeper</b>.','IG-PH-2P-2206-Q7d'),
  m('Stir “to spread the energy”.','Stir so that all the water is at the <b>same temperature</b>.','IG-PH-2P-2206-R-Q4c')],
 questions={'2P-2406-R-Q3':'Cooling graph for gallium','2P-2306-Q2':'Measuring the temperature of chocolate','2P-2206-Q7':'Water cooling and freezing','2P-2206-R-Q4':'Why stir the water?','2P-2106-Q5':'Melting point from a graph','2P-2101-R-Q1':'Boiling point from a graph',
  '2P-2001-R-Q5':'Graph for melting ice','2P-1906-Q9':'Sketch graph for an ice cube','2P-1906-R-Q5':'Heating stearic acid'})
