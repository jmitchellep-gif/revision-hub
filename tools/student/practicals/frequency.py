"""Practical: the frequency of a sound wave with an oscilloscope (3.27P)."""
from shared import *
P=dict(id='frequency',spec='3.27P',star='S74',t=3,name='Frequency of a sound wave',title='Frequency of a sound wave',formula='f = 1 ÷ T',skills=['K7','K14'],
 methods=[dict(name='Microphone and oscilloscope',svg=notes('waves','setup',12,0,400),
   steps=['Connect a <b>microphone</b> to the oscilloscope. Play a steady note near it.','Adjust the oscilloscope for a <b>steady trace</b>.','Adjust the <b>time base</b> (the time for each square) until a few complete waves fit on the screen.','Count the squares across several waves. Divide by the number of waves.','Multiply by the time base. This is the <b>time period</b>, T.','Calculate the <b>frequency</b>.'])],
 results=dict(svg=notes('waves','scope',60,0,300),
  reads=[['Time base:','each square is 0.50 ms (0.00050 s).']],
  lines=[['T','squares × time base'],['','4 × 0.00050'],['','0.0020 s'],['f','1 ÷ T'],['','1 ÷ 0.0020'],['','<b>500 Hz</b>']]),
 better=[['Several waves:','gives a more accurate time period.'],['No other sounds:','the trace is steadier.']],
 mistakes=[
  m('Use 0.5 for a time base of 0.5 ms.','<b>Change ms to s</b> first: 0.5 ms = 0.0005 s.','IG-PH-2P-2301-Q7bi'),
  m('Use the width of the whole screen.','Count the squares for <b>one complete wave</b>.','IG-PH-2P-2206-Q4ci'),
  m('Measure the height of the wave.','Measure <b>across</b>. The height is the amplitude.','IG-PH-2P-2206-Q4ci'),
  m('Only write “use f = 1 ÷ T”.','Say how to <b>get T</b>: steady trace, count squares, multiply by the time base.','IG-PH-2P-2001-Q5a')],
 questions={'2P-2511-Q4':'Describe the whole investigation','2P-2406-R-Q9':'Drawing the trace for 250 Hz','2P-2311-Q7':'Time period from a trace','2P-2301-Q7':'Frequency from a trace','2P-2206-Q4':'Time period of ultrasound','2P-2111-Q8':'How to measure a time period','2P-2001-Q5':'Sound from a sonometer'})
