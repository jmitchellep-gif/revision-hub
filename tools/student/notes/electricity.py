"""Builds the Electricity notes data file from the words below and the diagrams in electricity_draw.py."""
from kit import *
from electricity_draw import D
def dia(after,k,label): return dict(after=after,svg=D[k],alt=alt(D[k]),label=label)
q=lambda s:f'<span class="tn-eq1">{s}</span>'
S=[]
S.append(dict(star='S13',name='Current and charge',definitions=[
 d('electric-current','Electric current','What is electric current?','The *rate of flow* of charge: how much charge passes a point each second.','Leaving out “rate”'),
 d('dc','Direct current (d.c.)','What is direct current?','A current that passes in *one direction* only.||the current from a cell or a battery','“A constant current”'),
 d('ac','Alternating current (a.c.)','What is alternating current?','A current that keeps *changing direction*.||the current from the mains supply')],
 formulas=[f('charge = current × time','Q = I × t')],
 notes=[n('2.1',table(['','Unit','','Unit'],[['Charge','coulomb, C','Energy','joule, J'],['Current','ampere, A','Power','watt, W'],['Voltage','volt, V','Time','second, s'],['Resistance','ohm, Ω','','']])),
 n('2.14 2.15','A current of 1 A means that 1 C of charge passes a point every second. So the charge that passes is the current multiplied by the time.'),
 n('2.16','In a metal, some electrons are free to move. Electrons are negative, so the negative side of the battery repels them and the positive side attracts them. The current is this flow of electrons, from negative to positive. The arrows on a circuit diagram show conventional current, which goes the other way, from positive to negative.'),
 n('2.6','A cell or battery supplies direct current. The mains supplies alternating current.')],
 diagrams=[dia(3,'traces','Direct and alternating current')],
 example=dict(spec=['2.15'],ask='A battery supplies a current of 1.5 A. How many minutes does it take to transfer 1800 C?',lines=[['Q','I × t'],['1800','1.5 × t'],['t','1800 ÷ 1.5'],['','1200 s'],['','<b>20 minutes</b>']],end=''),
 mistakes=[m('The unit of current is I.','<b>I</b> is the symbol for current. Its unit is the ampere, <b>A</b>.','IG-PH-1P-1906-Q6bi'),
 m('Putting milliseconds or minutes straight into Q = I × t.','Change the time to <b>seconds</b> first: 1 ms = 0.001 s.','IG-PH-2P-2411-Q2biii'),
 m('Direct current has one constant value.','Direct current passes in <b>one direction</b>. Its size can change.','IG-PH-2P-2201-R-Q4bi')]))
S.append(dict(star='S14',name='Voltage and energy',definitions=[
 d('voltage','Voltage','What is voltage?','The energy transferred *per unit charge* that passes between two points in a circuit. One volt is one joule per coulomb.','“Current × resistance”, or only “joules per coulomb”')],
 formulas=[f('energy transferred = charge × voltage','E = Q × V')],
 notes=[n('2.20','Charge transfers energy as it passes through a component. The voltage says how much energy each coulomb transfers.'),
 n('2.20','One volt is one joule per coulomb. With 6 V across a lamp, each coulomb that passes transfers 6 J to the lamp.')],
 diagrams=[dia(1,'symbols','Circuit symbols'),dia(2,'symbols2','Resistors and diodes')],
 example=dict(spec=['2.21'],ask='A charge of 0.0050 C passes through a voltage of 1.7 kV. Calculate the energy transferred.',lines=[['V','1.7 × 1000'],['','1700 V'],['E','Q × V'],['','0.0050 × 1700'],['','<b>8.5 J</b>']],end=''),
 mistakes=[m('Voltage is current multiplied by resistance.','That is how to calculate it. Voltage means the <b>energy transferred per unit charge</b>.','IG-PH-1P-2506-Q11ai'),
 m('Putting 1.7 into the equation for 1.7 kV.','Change kilovolts to volts first: 1.7 kV = <b>1700 V</b>.','IG-PH-2P-2101-R-Q7ciii'),
 m('E = C × V','The symbol for charge is <b>Q</b>. C is its unit, the coulomb.','IG-PH-1P-2201-R-Q9ci')]))
S.append(dict(star='S15',name='Resistance and Ohm’s law',definitions=[
 d('resistance','Resistance','What is resistance?','A measure of how *difficult* it is for current to pass through a component. It is the voltage across the component divided by the current in it.')],
 formulas=[f('voltage = current × resistance','V = I × R')],
 notes=[n('2.10','In a wire, electrons collide with the metal ions, which makes it harder for the charge to flow. So for the same voltage, a larger resistance gives a smaller current.'),
 n('2.10','A longer wire has more ions for the electrons to collide with, so it has a larger resistance.'),
 n('2.13','An ammeter goes in series, so the same current passes through it. A voltmeter goes in parallel, across the component.')],
 diagrams=[dia(2,'meters','Where the meters go')],
 example=dict(spec=['2.13'],fig=1,ask='The meters read 20 mA and 6.0 V. Calculate the resistance.',lines=[['I','20 ÷ 1000'],['','0.020 A'],['V','I × R'],['6.0','0.020 × R'],['R','6.0 ÷ 0.020'],['','<b>300 Ω</b>']],end=''),
 mistakes=[m('Putting 20 into the equation for 20 mA.','Change milliamps to amps first: 20 mA = <b>0.020 A</b>.','IG-PH-1P-2201-Q7aiii'),
 m('Using the battery’s voltage to find the resistance of one component in a series circuit.','Use the voltage <b>across that component</b>.','IG-PH-1P-2506-Q3aiv')]))
S.append(dict(star='S16',name='Current–voltage graphs',definitions=[],formulas=[],
 notes=[n('2.9','<b>Wire or resistor</b> at a constant temperature: the resistance stays the same, so the graph is a straight line through the origin. The current is directly proportional to the voltage. This is <b>Ohm’s law</b>.'),
 n('2.9','<b>Filament lamp:</b> as the current increases, the temperature of the filament increases. The metal ions vibrate more, so electrons collide with them more often and the resistance increases. The current still increases with voltage, but by less each time, so the graph curves.'),
 n('2.9','<b>Diode:</b> the resistance is very high in the reverse direction, so almost no current passes. In the forward direction the current increases steeply once the voltage is large enough.')],
 diagrams=[dia(0,'iv','How current varies with voltage')],
 practical=dict(title='Practical: how does current vary with voltage?',spec=['2.9'],svg=D['ivcircuit'],alt=alt(D['ivcircuit']),
  steps=['Connect the circuit. Record the current and the voltage.','Adjust the variable resistor and take at least six pairs of readings.','Open the switch between readings, so that a wire or resistor stays at the same temperature.','Reverse the battery and repeat, for negative values.','Repeat each reading, find the mean, and plot current against voltage.'],
  variables=[['Independent','the voltage'],['Dependent','the current'],['Control','the component and the room temperature']]),
 mistakes=[m('The variable resistor is there to change the resistance.','Say what that does: it <b>varies the current and the voltage</b> of the component.','IG-PH-1P-2301-Q7aii'),
 m('Connecting the voltmeter in series.','A voltmeter goes <b>in parallel</b>, across the component.','IG-PH-1P-1906-R-Q5b'),
 m('The lamp’s current decreases at higher voltages.','The current <b>still increases</b>, but by less for each extra volt.','IG-PH-1P-2306-Q2bi')]))
S.append(dict(star='S17',name='LDRs and thermistors',definitions=[
 d('ldr','Light-dependent resistor (LDR)','What happens to the resistance of an LDR when the light intensity increases?','An LDR is a resistor whose resistance *decreases* when the light intensity increases (brighter light).'),
 d('thermistor','Thermistor','What happens to the resistance of a thermistor when its temperature increases?','A thermistor is a resistor whose resistance *decreases* when its temperature increases.')],formulas=[],
 notes=[n('2.11','Light or heat frees more electrons inside the component. More charge can flow, so the resistance decreases. Both graphs are curves, so the relationship is <b>non-linear</b>.'),
 n('2.11','<b>A thermistor in series with a fixed resistor.</b> The temperature of the room decreases, so:<ol><li>the resistance of the thermistor increases</li><li>the total resistance increases, so the current decreases</li><li>the voltage across the fixed resistor decreases, because V = I × R and R is fixed</li><li>the voltage across the thermistor increases, because the two add up to the battery’s voltage.</li></ol>')],
 diagrams=[dia(0,'sensors','An LDR and a thermistor'),dia(1,'divider','The voltmeter is across the fixed resistor')],
 mistakes=[m('“The resistance increases when it gets colder.”','Say <b>which</b> resistance: “the resistance of the <b>thermistor</b> increases”.','IG-PH-1P-2201-Q7bii'),
 m('The resistance decreases, so the current decreases.','A lower resistance gives a <b>larger</b> current.','IG-PH-1P-2001-Q3d'),
 m('Resistance is inversely proportional to light intensity.','Say that it <b>decreases</b>, and that the relationship is <b>non-linear</b>.','IG-PH-1P-2001-R-Q6ci')]))
S.append(dict(star='S18',name='Series circuits',definitions=[],
 formulas=[f('total resistance = R₁ + R₂',''),f('supply voltage = V₁ + V₂','')],
 notes=[n('2.8','There is only one path, so the <b>current is the same</b> everywhere. A larger supply voltage gives a larger current. Adding a component increases the total resistance, so the current decreases.'),
 n('2.19','The charge transfers some of its energy in each component, so the <b>voltages add up</b> to the supply voltage. The current is the same in both resistors, so the larger resistance has the larger voltage.'),
 n('2.12','A lamp or an LED lights when there is a current in it. So it can show that a circuit is working. An LED only lets current pass one way.')],
 diagrams=[dia(1,'series','Two resistors in series')],
 example=dict(spec=['2.19'],ask='A 20 Ω and a 40 Ω resistor are in series with a 12 V battery. Calculate the current, and the voltage across the 40 Ω resistor.',lines=[['total resistance','20 + 40'],['','60 Ω'],['V','I × R'],['12','I × 60'],['I','12 ÷ 60'],['','<b>0.20 A</b>'],['V across 40 Ω','I × R'],['','0.20 × 40'],['','<b>8.0 V</b>']],end=''),
 mistakes=[m('Current is the same in a series circuit, so adding a component doesn’t change it.','The current is the same at every <b>point</b>. Adding a component increases the resistance, so the current <b>decreases</b> everywhere.','IG-PH-1P-2506-R-Q3biv'),
 m('Each resistor in series has the full battery voltage.','They <b>share</b> it. Add the resistances, find the current, then use V = I × R for each one.','IG-PH-1P-2411-Q9biv'),
 m('The LED measures the current.','It only shows that there <b>is</b> a current.','IG-PH-1P-2206-Q7bi')]))
S.append(dict(star='S19',name='Parallel circuits',definitions=[],
 formulas=[f('current in = current out','at a junction')],
 notes=[n('2.18','Each branch is connected directly across the supply, so the <b>voltage is the same</b> across every branch.'),
 n('2.17','Charge can’t be lost or stored at a junction. So the current into a junction equals the current out of it. Here <span class="tn-eq1">1.5 A = 0.5 A + 1.0 A</span>.'),
 n('2.18','Another branch gives the charge another path. The total current increases, so the total resistance <b>decreases</b>.'),
 n('2.7','<b>Parallel for lights in a house:</b> each lamp gets the full mains voltage and has its own switch. If one lamp breaks, the others stay on.'),
 n('2.7','<b>Series</b> suits a circuit where one switch controls everything. The lamps share the voltage, so they are dimmer, and if one breaks they all go out.')],
 diagrams=[dia(1,'parallel','Two resistors in parallel')],
 mistakes=[m('Two resistors in parallel share the battery’s voltage.','Each one has the <b>full</b> voltage of the battery.','IG-PH-1P-2001-Q3civ'),
 m('“The current is shared” at a junction.','Say that current is <b>conserved</b>: the current in equals the total current out.','IG-PH-1P-2111-Q11bi'),
 m('Adding a resistor in parallel increases the resistance.','It <b>decreases</b> the total resistance, because there is an extra path.','IG-PH-1P-2306-Q11b'),
 m('“Each lamp can be switched separately”, and nothing more.','Give the reason too: the lamps are <b>in parallel</b>.','IG-PH-1P-2406-Q7a')]))
S.append(dict(star='S20',name='Power, energy and fuses',definitions=[
 d('electrical-power','Power','What is power?','The *rate* of energy transfer (or the rate of doing work). One watt is one joule transferred each second.')],
 formulas=[f('power = current × voltage','P = I × V'),f('energy transferred = current × voltage × time','E = I × V × t')],
 notes=[n('2.3','Electrons moving through a resistor collide with its metal ions. The collisions transfer energy to the ions, so they vibrate more and the temperature of the resistor increases. Kettles, toasters, irons and electric heaters use this.'),
 n('2.4','<b>Choosing a fuse:</b> calculate the normal current, then choose the next size up from 3 A, 5 A and 13 A. A smaller fuse would melt in normal use. A much larger one would let too much current pass.')],
 diagrams=[dia(0,'heating','Electrons colliding with metal ions')],
 example=dict(spec=['2.4','2.5'],ask='A 920 W toaster is connected to the 230 V mains for 2 minutes. Choose a fuse, 3 A, 5 A or 13 A, and calculate the energy transferred.',lines=[['P','I × V'],['920','I × 230'],['I','920 ÷ 230'],['','4.0 A, so the <b>5 A fuse</b>'],['t','2 × 60'],['','120 s'],['E','I × V × t'],['','4.0 × 230 × 120'],['','<b>110 000 J</b>']],end=''),
 mistakes=[m('Putting 2.8 into the equation for 2.8 kW.','Change kilowatts to watts first: 2.8 kW = <b>2800 W</b>.','IG-PH-1P-2011-R-Q5bii'),
 m('Putting hours into E = I × V × t.','Change the time to <b>seconds</b>: 2.5 hours = 9000 s.','IG-PH-1P-2101-Q3ciii'),
 m('Friction makes the wire hot.','<b>Electrons collide with ions</b> in the wire, so the ions vibrate more.','IG-PH-1P-2111-Q2ciii')]))
S.append(dict(star='S21',name='Mains safety',definitions=[],formulas=[],
 notes=[n('2.2',table(['','How it protects'],[
  ['Insulation','The wires are covered in plastic, which doesn’t conduct. So touching them can’t give you an electric shock.'],
  ['Double insulation','The wires are insulated and the case doesn’t conduct, so the case can’t become live. No earth wire is needed.'],
  ['Earth wire','It joins a metal case to the ground. If the live wire touches the case, a very large current passes through the low-resistance earth wire. This melts the fuse, so the case can’t give you a shock.'],
  ['Fuse','If the current is larger than the fuse’s rating, the thin wire in it melts. This breaks the circuit.'],
  ['Circuit breaker','If the current is too large, a switch opens. It is faster than a fuse and can be reset.']])),
 n('2.2','The fuse and the switch go in the <b>live</b> wire, so the appliance is disconnected from the live wire when the circuit breaks.')],
 diagrams=[dia(1,'mains','A heater with an earthed metal case')],
 mistakes=[m('A fuse melts when the current increases.','It melts when the current is <b>larger than the fuse’s rating</b>.','IG-PH-1P-2306-Q3bi'),
 m('A fuse protects the appliance by preventing an electric shock.','It protects the appliance from <b>too large a current</b>, which melts the fuse and <b>breaks the circuit</b>.','IG-PH-1P-2101-Q4d'),
 m('The fuse goes in the earth wire.','It goes in the <b>live</b> wire.','IG-PH-1P-2101-Q4a'),
 m('A circuit breaker is “safer” than a fuse.','It is <b>faster</b> and it can be <b>reset</b>.','IG-PH-1P-2411-Q3c')]))
S.append(dict(star='S70',only='4PH1',name='Charging by friction',definitions=[
 d('conductor','Electrical conductor','What is an electrical conductor?','A material that charge can flow through *easily*. Some of its electrons are free to move.||copper, aluminium, iron, and other metals',only='4PH1'),
 d('insulator','Electrical insulator','What is an electrical insulator?','A material that charge *can’t flow* through easily, because its electrons are not free to move.||plastic, rubber, glass',only='4PH1')],formulas=[],
 notes=[n('2.22','Metals conduct because they have electrons that are free to move. Insulators don’t, so charge stays where it is put.'),
 n('2.24','Rubbing two insulators together moves electrons from one to the other. The one that <b>gains</b> electrons becomes negative. The one that <b>loses</b> electrons becomes positive. The protons don’t move.')],
 diagrams=[dia(1,'friction','Charging a polythene rod')],
 practical=dict(title='Practical: charging insulators by friction',spec=['2.23'],svg=D['rods'],alt=alt(D['rods']),
  steps=['Rub a polythene rod with a dry cloth, and hang it from a thread so that it can turn.','Rub a second polythene rod and hold it close to one end of the first.','Repeat with a rubbed acetate rod in place of the second one.','Hold each rubbed rod near small pieces of paper.'],
  results=[['Two polythene rods repel','same charge'],['Polythene and acetate attract','opposite charges'],['The paper is attracted','the rod is charged']]),
 mistakes=[m('Positive charge moves from the rod to the cloth.','Only <b>electrons</b> move. The cloth loses electrons, so it becomes positive.','IG-PH-2P-2411-Q2a')]))
S.append(dict(star='S71',only='4PH1',name='Forces between charges',definitions=[],formulas=[],
 notes=[n('2.25','Like charges <b>repel</b>. Opposite charges <b>attract</b>.'),
 n('2.26','<b>A charged balloon sticks to a wall.</b> The balloon is negative, so it repels electrons in the wall. They move slightly away, so the surface of the wall is positive. Opposite charges attract, so the balloon sticks.'),
 n('2.26','<b>A spark or a shock.</b> Charge builds up on an object, so the voltage between it and the ground increases. When the voltage is large enough, electrons jump through the air.')],
 diagrams=[dia(0,'forces','Forces between charges'),dia(1,'induced','Electrons in the wall are repelled')],
 mistakes=[m('A charged ball moves towards a rod because “opposite poles attract”.','Poles are for magnets. Say that the ball and the rod have <b>opposite charges</b>, so they attract.','IG-PH-2P-2506-Q5ci'),
 m('Charged droplets spread out because “they repel”, and nothing more.','Give the reason too: they all have the <b>same charge</b>, so they repel.','IG-PH-2P-2101-R-Q7b'),
 m('A charged object repels a stream of water.','It <b>attracts</b> water, just as it attracts small pieces of paper.','IG-PH-2P-2306-R-Q3bii')]))
S.append(dict(star='S72',only='4PH1',name='Dangers and uses of static',definitions=[],formulas=[],
 notes=[n('2.27','<b>Fuelling an aircraft:</b> fuel rubs against the pipe, so charge builds up. This can cause a <b>spark</b>, which can ignite the fuel vapour and cause a fire or an explosion.'),
 n('2.27','<b>Earthing</b> connects the aircraft and the tanker to the ground with a conductor. Charge flows away through it, so none builds up and there is no spark.'),
 n('2.28','<b>Inkjet printer:</b> each drop of ink is charged. A voltage between two plates pulls the drops towards one plate, so changing the voltage changes where they land.'),
 n('2.28','<b>Paint spraying:</b> the drops of paint all have the same charge, so they repel and spread into an even coat.'),
 n('2.28','<b>Photocopier:</b> light from the white parts of the page removes the charge from parts of a charged drum. Toner has the opposite charge, so it is attracted to the parts that are still charged. It is then moved to the paper and heated so that it stays there.')],
 diagrams=[dia(3,'inkjet','Inside an inkjet printer')],
 mistakes=[m('Static is dangerous when fuelling because of electric shocks.','Say that a <b>spark</b> could cause a <b>fire or an explosion</b>.','IG-PH-2P-2011-R-Q1bii'),
 m('Earthing “makes it safe”.','It <b>stops charge building up</b>, so there is <b>no spark</b>.','IG-PH-2P-2506-R-Q1b'),
 m('“Painting a bicycle” as a use of static.','Name the process: <b>electrostatic spray painting</b>, an inkjet printer or a photocopier.','IG-PH-2P-2011-R-Q1bi')]))
write(2,'Electricity',S,'electricity',28)
