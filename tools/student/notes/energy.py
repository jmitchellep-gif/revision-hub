"""Builds the Energy notes data file from the words below and the diagrams in energy_draw.py."""
from kit import *
from energy_draw import D
def dia(after,k,label): return dict(after=after,svg=D[k],alt=alt(D[k]),label=label)
S=[]
P='4PH1'
S.append(dict(star='S30',definitions=[
 d('conservation','Conservation of energy','What is the principle of conservation of energy?','Energy cannot be *created or destroyed*. It can only be transferred from one store to another, so the total amount of energy stays the same.','“Energy cannot be lost”')],formulas=[],
 notes=[n('4.2',table(['Energy store','It changes when'],[['Chemical','a fuel burns or a battery charges'],['Kinetic','an object’s speed increases or decreases'],['Gravitational','an object is raised or lowered'],['Elastic','an object is stretched or squashed'],['Thermal','an object’s temperature increases or decreases'],['Magnetic','two magnets are moved apart or together'],['Electrostatic','two charges are moved apart or together'],['Nuclear','fission or fusion happens']])),
 n('4.2','Energy is transferred from store to store in four ways: <b>mechanically</b> (by a force), <b>electrically</b>, <b>by heating</b> and <b>by radiation</b> (light and sound).'),
 n('4.1 4.3','As a ball falls, its weight transfers energy <b>mechanically</b> from its gravitational store to its kinetic store. When it lands, the kinetic store empties and the thermal stores fill.'),
 n('4.1 4.3','The total energy, in joules (J), never changes. So if one store decreases, others must increase by the same total amount.')],
 diagrams=[dia(3,'chain','The energy stores of a ball that falls and lands')],
 mistakes=[m('The energy is lost when the ball lands.','It is not lost. It is transferred to the <b>thermal store</b> of the ground and the surroundings.','IG-PH-1P-1906-Q12b'),
 m('A rocket’s gravitational store decreases as it rises.','It <b>increases</b>. The energy comes from the chemical store of the fuel.','IG-PH-1P-2201-Q8aii')]))
S.append(dict(star='S31',definitions=[
 d('efficiency','Efficiency','What is efficiency?','The proportion of the total energy supplied that is *transferred usefully*.||an efficiency of 15% means that 15% of the total energy is transferred usefully, and 85% is wasted','“15% of the energy is lost”')],
 formulas=[f('efficiency = (useful ÷ total) × 100%','')],
 notes=[n('4.4','Useful and total both mean energy output, in joules. Almost every machine transfers some energy to stores where it isn’t useful, often the thermal store of the surroundings. So its efficiency is <b>less than 100%</b>. A heater can reach 100%, because heating is its useful output. Energy is conserved, so the total energy is the useful energy added to the wasted energy.'),
 n('4.5','In a <b>Sankey diagram</b>, the width of each arrow shows the amount of energy. The useful energy goes straight on and the wasted energy turns away. The widths of the outputs add up to the width of the input.')],
 diagrams=[dia(2,'sankey','A motor that is supplied with 400 J')],
 example=dict(spec=['4.4'],ask='A motor is supplied with 400 J. It transfers 100 J usefully. Calculate its efficiency and the energy wasted.',lines=[['efficiency','(useful ÷ total) × 100%'],['','(100 ÷ 400) × 100%'],['','<b>25%</b>'],['wasted','400 − 100'],['','<b>300 J</b>']],end=''),
 mistakes=[m('Using the wasted energy as the useful energy.','Useful energy is what the machine is <b>for</b>, such as lifting a load.','IG-PH-1P-2306-R-Q3ci'),
 m('Drawing every arrow of a Sankey diagram the same width.','Draw the widths <b>to scale</b>, and label every arrow.','IG-PH-1P-2206-Q8biii')]))
S.append(dict(star='S32',definitions=[
 d('conduction','Conduction','What is conduction?','The transfer of energy through a material by *vibrating particles* that pass on their vibrations to their neighbours. In metals, free electrons also carry the energy.||energy passing along a metal spoon in a hot drink'),
 d('convection','Convection','What is convection?','The transfer of energy by the movement of a liquid or gas. The warmer part expands, becomes *less dense* and rises, and cooler liquid or gas takes its place.||warm air rising above a heater'),
 d('radiation','Thermal radiation','What is thermal radiation?','The transfer of energy by *infrared waves*. It does not need particles, so it can travel through a vacuum.||energy from the Sun reaching the Earth')],formulas=[],
 notes=[n('4.6','Energy is transferred by heating from a <b>hotter</b> place to a <b>colder</b> one. The bigger the difference in temperature, the faster the transfer.'),
 n('4.6','In <b>conduction</b>, the particles at the hot end vibrate more, collide with their neighbours and make them vibrate more too. Metals also have free electrons, which move through the metal and carry energy quickly, so metals are the best conductors. Gases are poor conductors because their particles are far apart.'),
 n('4.6 4.7','In <b>convection</b>, a liquid or gas is heated, so it expands. That makes it less dense, so it rises. Cooler, denser liquid or gas sinks to take its place, and the cycle repeats. This is how one radiator warms a whole room.'),
 n('4.7','On a sunny day the temperature of the land increases faster than the temperature of the sea. Air above the land is heated and rises, and cooler air moves in from the sea. This is a sea breeze.'),
 n('4.9','To see convection, put a purple crystal of potassium manganate(VII) at the bottom of a beaker of water and heat gently below it. The colour follows the current.')],
 diagrams=[dia(2,'conduction','Particles vibrate more at the hot end of a metal bar'),dia(3,'convection','A convection current in water')],
 practical=dict(title='Practical: which material conducts best?',spec=['4.9'],svg=D['rods'],alt=alt(D['rods']),
  steps=['Use wax to fix a coin at the same distance along each rod.','Put the other ends of the rods against the same heater, and start a stopwatch.','Record the time for each coin to fall.','Repeat, and find the mean time for each material. The <b>shortest</b> time shows the best conductor.','Draw a bar chart, because the material is a categoric variable.'],
  variables=[['Independent','the material'],['Dependent','the time for the coin to fall'],['Control','the size of the rods, the mass of the coins and of the wax']]),
 mistakes=[m('Particles expand when a gas is heated.','The <b>gas</b> expands. Its particles stay the same size and move <b>further apart</b>.','IG-PH-1P-2101-Q10b'),
 m('Particles in a solid start to vibrate when it is heated.','They are always vibrating. Heating makes them vibrate <b>more</b>.','IG-PH-1P-2311-Q5b'),
 m('Energy reaches the Earth from the Sun by conduction.','Space has <b>no particles</b>, so the energy can only arrive by <b>radiation</b>.','IG-PH-1P-2406-R-Q4ci')]))
S.append(dict(star='S33',definitions=[],formulas=[],
 notes=[n('4.8','All objects emit and absorb infrared radiation. A hotter object emits more each second.'),
 n('4.8',table(['Surface','Absorbing','Emitting'],[['Dull, black','good','good'],['Shiny, white or silver','poor, because it reflects','poor']])),
 n('4.10','To keep something hot, reduce each kind of transfer. A <b>vacuum</b> has no particles, so it stops conduction and convection. <b>Shiny</b> surfaces are poor emitters and reflect radiation. A <b>lid</b> reduces convection and evaporation.'),
 n('4.10','Wool, loft insulation and double glazing <b>trap air</b>. Air is a poor conductor, and trapped air can’t move far enough to form a convection current.')],
 diagrams=[dia(3,'flask','A vacuum flask')],
 practical=dict(title='Practical: which surface absorbs radiation best?',spec=['4.9'],svg=D['cans'],alt=alt(D['cans']),
  steps=['Pour equal volumes of cold water into a dull black can and a shiny silver can of the same size.','Measure the starting temperature of the water in each can.','Put the cans the same distance from a heater.','Record both temperatures every minute for ten minutes.','Repeat, and plot temperature against time. The temperature of the water in the black can increases faster.'],
  variables=[['Independent','the surface of the can'],['Dependent','the temperature of the water'],['Control','the volume of water, the starting temperature and the distance']]),
 mistakes=[m('A black car warms up faster because black is a better conductor.','Black is a better <b>absorber of infrared radiation</b>.','IG-PH-1P-2406-Q3d'),
 m('“Insulation traps heat.”','It traps <b>air</b>, which is a poor conductor and can’t form a convection current.','IG-PH-1P-1906-R-Q4bii')]))
S.append(dict(star='S34',definitions=[
 d('work','Work done','What is work done?','The *energy transferred* when a force moves an object. It is the force multiplied by the distance moved in the direction of the force.')],
 formulas=[f('work done = force × distance moved','W = F × d')],
 notes=[n('4.11','The distance must be in the <b>direction of the force</b>. To lift a box you pull up, so use the height it rises, not how far it moves sideways.'),
 n('4.12','Work done is <b>equal to</b> the energy transferred, so both are in joules. When you push a box, energy goes from your chemical store to its kinetic store, and to thermal stores because of friction.')],
 diagrams=[dia(1,'work','Work done by a force')],
 example=dict(spec=['4.11'],ask='A motor does 30 kJ of work to pull a truck 12 m. Calculate the force on the truck.',lines=[['work done','30 × 1000'],['','30 000 J'],['W','F × d'],['30 000','F × 12'],['F','30 000 ÷ 12'],['','<b>2500 N</b>']],end=''),
 mistakes=[m('Using 41 in the equation for 41 kJ of work.','Change to joules first: 41 kJ = <b>41 000 J</b>.','IG-PH-1P-2301-Q3aii'),
 m('Using centimetres for the distance.','Change to metres first: 24 cm = <b>0.24 m</b>.','IG-PH-2P-2406-Q2cii')]))
S.append(dict(star='S35',definitions=[],
 formulas=[f('GPE = mass × g × height','GPE = m × g × h'),f('KE = ½ × mass × speed²','KE = ½ × m × v²')],
 notes=[n('4.13','GPE is gravitational potential energy, KE is kinetic energy, and g is the gravitational field strength, which is 10 N/kg on Earth.'),
 n('4.13','Lifting an object at a steady speed needs a force equal to its weight, m × g. Multiply that by the height to find the work done, which is the energy gained by the gravitational store.'),
 n('4.14','The speed is squared, so <b>twice</b> the speed gives <b>four times</b> the kinetic energy.'),
 n('4.15','As an object falls, energy is transferred from its gravitational store to its kinetic store. If air resistance is small enough to ignore, <b>GPE lost = KE gained</b>. If not, some energy goes to thermal stores, so the KE gained is less than the GPE lost.')],
 diagrams=[dia(4,'fall','A ball falling without air resistance')],
 example=dict(spec=['4.13','4.14','4.15'],ask='A ball of mass 200 g falls 1.8 m. Calculate the GPE it loses and its speed just before it lands. Ignore air resistance.',lines=[['mass','200 ÷ 1000'],['','0.20 kg'],['GPE','m × g × h'],['','0.20 × 10 × 1.8'],['','<b>3.6 J</b>'],['KE','½ × m × v²'],['3.6','½ × 0.20 × v²'],['v²','3.6 ÷ 0.10'],['v','√36'],['','<b>6.0 m/s</b>']],end=''),
 mistakes=[m('KE = ½ × m × v','<b>Square</b> the speed: KE = ½ × m × v². To find v, take the <b>square root</b> at the end.','IG-PH-1P-2411-Q2aii'),
 m('Using a mass in grams.','Change to kilograms first: 5.5 g = <b>0.0055 kg</b>.','IG-PH-1P-2311-Q12bii'),
 m('A marble gains gravitational potential energy as it falls.','It <b>loses</b> GPE and gains KE.','IG-PH-1P-2311-Q12a')]))
S.append(dict(star='S36',definitions=[
 d('power','Power','What is power?','The *rate* of energy transfer (or the rate of doing work). One watt is one joule transferred each second.','“The amount of energy in a given time”')],
 formulas=[f('power = work done ÷ time taken','P = W ÷ t')],
 notes=[n('4.16','One watt (W) is one joule per second (J/s). A 60 W lamp transfers 60 J every second. In P = W ÷ t, W means the work done or the energy transferred, not watts.')],
 diagrams=[],
 example=dict(spec=['4.17'],ask='A 2.0 kW kettle is on for 3.0 minutes. Calculate the energy it transfers.',lines=[['power','2.0 × 1000'],['','2000 W'],['time','3.0 × 60'],['','180 s'],['P','W ÷ t'],['2000','W ÷ 180'],['W','2000 × 180'],['','<b>360 000 J</b>']],end=''),
 mistakes=[m('Power is the amount of energy transferred in a given time.','Power is the <b>rate</b> of energy transfer: the energy transferred <b>per second</b>.','IG-PH-2P-2206-Q1a'),
 m('Using a time in hours.','Change to seconds first, by multiplying by 3600: 2.5 hours = <b>9000 s</b>.','IG-PH-2P-2311-Q4a')]))
S.append(dict(star='S75',only=P,definitions=[
 d('renewable','Renewable energy resource','What is a renewable energy resource?','An energy resource that will *not run out*, because it is replaced naturally.||wind, solar, waves, tides, hydroelectric, geothermal','“It can be re-used”',P),
 d('nonrenewable','Non-renewable energy resource','What is a non-renewable energy resource?','An energy resource that *will run out*, because it cannot be replaced once it is used.||coal, oil, natural gas, nuclear fuel','“It cannot be renewed”',P)],formulas=[],
 notes=[n('4.18P','In most power stations, moving steam, water or air transfers energy <b>mechanically</b> to the kinetic store of a <b>turbine</b>. The turbine turns a <b>generator</b>, which transfers energy <b>electrically</b>.'),
 n('4.18P',table(['Resource','Where the energy comes from'],[
  ['Fossil fuels','The <b>chemical</b> store of coal, oil or gas. Burning it heats water to make steam.'],
  ['Nuclear','The <b>nuclear</b> store of uranium. Fission heats water to make steam.'],
  ['Geothermal','The <b>thermal</b> store of hot rocks. They heat water to make steam.'],
  ['Wind','The <b>kinetic</b> store of moving air.'],
  ['Water','The <b>gravitational</b> store of water behind a dam or tidal barrier, or the <b>kinetic</b> store of waves.'],
  ['Solar heating','Radiation from the Sun. It heats water for homes.'],
  ['Solar cells','Light from the Sun. The cells transfer energy electrically, with no turbine.']])),
 n('4.19P',table(['Resource','Advantage','Disadvantage'],[
  ['Fossil fuels','output can change to meet demand','non-renewable; carbon dioxide causes global warming'],
  ['Nuclear','no carbon dioxide','non-renewable; waste stays radioactive for a long time'],
  ['Geothermal','works all the time; renewable','only possible in some places'],
  ['Wind','renewable; no carbon dioxide','no output when there is no wind; noisy'],
  ['Hydroelectric','renewable; output can change to meet demand','needs hills, and floods land'],
  ['Tidal','renewable; tides can be predicted','can harm wildlife; only possible in some places'],
  ['Waves','renewable; no carbon dioxide','no output when the sea is calm'],
  ['Solar','renewable; no carbon dioxide','no output at night; takes up a lot of space']]))],
 diagrams=[dia(1,'station','From the energy resource to electricity')],
 mistakes=[m('“It is expensive”, as a disadvantage of solar cells.','Set-up cost isn’t credited. Say something about solar itself: there is <b>no output at night</b>.','IG-PH-2P-2001-Q1bii'),
 m('Natural gas is a renewable resource.','It is a <b>fossil fuel</b>, so it will run out.','IG-PH-2P-2306-R-Q2b'),
 m('Nuclear fuel is a fossil fuel.','Uranium is non-renewable, but the fossil fuels are <b>coal, oil and natural gas</b>.','IG-PH-2P-1906-R-Q1ai')]))
write(4,'Energy',S,'energy',17)
