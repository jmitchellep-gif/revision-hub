"""Practical: how current varies with voltage (2.9)."""
from shared import *
P=dict(id='current-voltage',spec='2.9',star='S16',t=2,name='Current and voltage',title='Current and voltage',skills=['K13','K8','K9'],
 methods=[dict(name='Wire, resistor, lamp or diode',svg=notes('electricity','ivcircuit',30,0,360),
   steps=['Connect the ammeter and variable resistor in <b>series</b> with the component, and the voltmeter in <b>parallel</b> with it.','Record the current and the voltage.','Adjust the <b>variable resistor</b> to change the voltage. Record both again.','<b>Switch off</b> between readings, so the component doesn’t heat up.','Reverse the battery for negative values.','Repeat, and find the mean.'],
   vars=['voltage across the component','current','same component'])],
 results=dict(big=1,svg=notes('electricity','iv'),
  reads=[['Resistor, or wire at constant temperature:','current is directly proportional to voltage.'],['Filament lamp:','it gets hotter, so its resistance increases.'],['Diode:','current in one direction only.']]),
 better=[['More voltages:','the shape of the graph is clearer.'],['Low current:','keeps a wire or resistor cool.']],
 mistakes=[
  m('Put the voltmeter in series.','Voltmeter in <b>parallel</b> with the component. Ammeter in series.','IG-PH-1P-2011-Q5a'),
  m('Draw a circuit with no way to change the voltage.','Add a <b>variable resistor</b> or a variable power supply.','IG-PH-1P-2306-Q2a'),
  m('Draw a thermistor for the variable resistor.','A variable resistor has an <b>arrow</b> through it.','IG-PH-1P-2306-R-Q6a'),
  m('The variable resistor “changes the resistance”.','It changes the <b>current</b> in the component, and the <b>voltage</b> across it.','IG-PH-1P-2301-Q7aii'),
  m('Read the voltage from the power supply.','Measure it <b>across the component</b> with a voltmeter.','IG-PH-1P-1906-Q6aii')],
 questions={'1P-2411-Q9':'Circuit for a diode','1P-2406-R-Q7':'What is component X? (straight line)','1P-2306-Q2':'Circuit and graph for a filament lamp','1P-2306-R-Q6':'Comparing two resistors','1P-2301-Q7':'Lamp graph, and an LED with a.c.',
  '1P-2301-R-Q4':'Lamp circuit, graph and improvements','1P-2201-R-Q9':'Changing a circuit to investigate a resistor','1P-2106-Q5':'Meters and graph for an LED','1P-2101-R-Q12':'Plotting results for a metal foil resistor','1P-2011-Q5':'What is component X? (curve)',
  '2P-2011-Q2':'Measuring a current','1P-1906-Q6':'Circuit and method for a filament lamp','1P-1906-R-Q5':'Meters for a cylinder of putty'})
