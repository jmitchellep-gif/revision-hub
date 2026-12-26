"""Practical: specific heat capacity (5.14P)."""
from shared import *
svg=frame('pr-shc')
def circuit():
    # the ammeter in series with the heater, the voltmeter across its two leads
    s=box(214,116,160,104,WARM,8)+path('M228 120V196a8 8 0 0 0 8 8H352a8 8 0 0 0 8 -8V120',SKY)+box(208,104,172,14,GREY,3)
    s+=path('M256 118V178q0 10 9 10t9 -10V118',s=AL,w=5)+thermo(328,58,188,136)
    s+=wire((256,118),(256,20),(112,20))+wire((76,20),(30,20),(30,178),(44,178))+wire((114,178),(184,178),(184,88),(274,88),(274,118))+sym('A',94,20)
    s+=node(184,20)+node(184,88)+wire((184,20),(184,36))+wire((184,72),(184,88))+sym('V',184,54)
    s+=box(44,160,70,36)+t(79,185,'12 V','middle')
    return s+t(192,216,'heater','end')+line(196,208,256,172,INK,1.5)+t(328,48,'thermometer','middle')+t(294,242,'insulation','middle')
P=dict(id='specific-heat-capacity',spec='5.14P',star='S77',t=5,name='Specific heat capacity',title='Specific heat capacity',formula='c = ΔQ ÷ (m × ΔT)',skills=['K13','K14','K3'],
 methods=[
  dict(name='Solid block',svg=notes('matter','shc',10,0,410),
   steps=['Measure the <b>mass</b> of the block with a <b>balance</b>. Wrap it in insulation.','Put the heater and thermometer in the holes. Record the temperature.','Switch on for ten minutes. Read the <b>energy</b> from the joulemeter.','Switch off. Record the <b>highest</b> temperature reached.'],
   eq='ΔT = highest − starting temperature'),
  dict(name='Water',svg=svg('water',252,'A heater in an insulated beaker of water with a lid. An ammeter is in series with the heater and a voltmeter is across it. A thermometer is in the water.',circuit(),x=16,w=388),
   steps=['Use a <b>balance</b> to measure the mass of the empty beaker, then with water in. Subtract.','Record the temperature. Switch on the heater, and start a <b>stopwatch</b>.','Record the <b>current</b> and <b>voltage</b>. Stir the water.','Switch off after ten minutes. Record the <b>highest</b> temperature reached.'],
   eq='energy supplied = current × voltage × time')],
 results=dict(intro='18 000 J heats a 1.0 kg aluminium block from 21 °C to 41 °C.',
  lines=[['ΔQ','m × c × ΔT'],['18 000','1.0 × c × 20'],['c','18 000 ÷ (1.0 × 20)'],['','<b>900 J/kg °C</b>']],
  reads=[['Or use a graph of temperature against time:','c = power ÷ (mass × gradient)']]),
 better=[['Insulation and a lid:','less energy is transferred to the surroundings.'],['Without them:','the temperature rise is too small, so your value of c is too large.']],
 mistakes=[
  m('Measure the mass with a “scale”.','Use a <b>balance</b>.','IG-PH-2P-2311-Q3a'),
  m('Read the temperature as soon as you switch off.','Wait for the <b>highest</b> temperature.','IG-PH-2P-2301-R-Q6a'),
  m('Copy the equation from the formula sheet, and stop.','<b>Rearrange</b> it to make c the subject.','IG-PH-2P-2306-Q8a'),
  m('Your value is different because of “human error”.','Energy was transferred to the <b>surroundings</b> or the container.','IG-PH-2P-2306-R-Q5bii')],
 questions={'2P-2511-Q7':'Heating a metal block: time and variables','2P-2411-Q5':'Method for a liquid','2P-2311-Q3':'Method for water, with a circuit','2P-2306-Q8':'Method for concrete','2P-2306-R-Q5':'Stearic acid: why the value is different','2P-2301-R-Q6':'Method for water, with a 50 W heater','2P-2206-Q7':'Hot aluminium block in water','2P-2106-Q5':'Method for a solid'})
