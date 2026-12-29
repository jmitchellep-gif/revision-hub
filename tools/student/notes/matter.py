"""Builds the Matter notes data file from the words below and the diagrams in matter_draw.py."""
from kit import *
from matter_draw import D
def dia(after,k,label): return dict(after=after,svg=D[k],alt=alt(D[k]),label=label)
S=[]
P='4PH1'
S.append(dict(star='S37',definitions=[
 d('density','Density','What is density?','The mass *per unit volume* of a material.||water has a density of 1000 kg/m³, so each cubic metre has a mass of 1000 kg')],
 formulas=[f('density = mass ÷ volume','ρ = m ÷ V')],
 notes=[n('5.3','Density compares materials fairly, because it uses the same volume of each one. A block of steel has more mass than a block of wood of the same size, so steel is denser.'),
 n('5.1 5.3','Match the units. Kilograms and m³ give a density in kg/m³. Grams and cm³ give a density in g/cm³.')],
 diagrams=[],
 example=dict(spec=['5.3'],ask='A bottle has a mass of 60 g when empty and 180 g when it holds 150 cm³ of oil. Calculate the density of the oil.',lines=[['mass of oil','180 − 60'],['','120 g'],['ρ','m ÷ V'],['','120 ÷ 150'],['','<b>0.80 g/cm³</b>']],end=''),
 mistakes=[m('Using the mass of a full bottle as the mass of the liquid.','<b>Subtract</b> the mass of the empty bottle first.','IG-PH-1P-2101-Q11b'),
 m('Giving kg/m³ as the unit when the mass is in g and the volume is in cm³.','Those units give <b>g/cm³</b>.','IG-PH-2P-2506-Q1bii')]))
S.append(dict(star='S38',definitions=[],formulas=[],
 notes=[n('5.4','To find a density, measure the mass and the volume, then divide.'),
 n('5.4',table(['Object','How to find its volume'],[['Regular solid','Measure its sides with a ruler or callipers, and calculate the volume.'],['Irregular solid','Put it in a displacement can. It pushes out its own volume of water.'],['Liquid','Pour it into a measuring cylinder.']]))],
 diagrams=[],
 practical=dict(title='Practical: what is the density of a stone?',spec=['5.4'],svg=D['can'],alt=alt(D['can']),
  steps=['Check that the balance reads zero. Measure the mass of the dry stone.','Fill the displacement can to the spout, and wait until the dripping stops.','Put an empty measuring cylinder under the spout. Lower the stone in slowly on a thread until it is covered.','Put the measuring cylinder on a level surface. Read the bottom of the curved water surface (the meniscus) at eye level.','Divide the mass by the volume. Dry the stone, repeat, and find the mean.']),
 mistakes=[m('Use a scale to measure the mass.','The instrument is a <b>balance</b>.','IG-PH-1P-2301-R-Q8ai'),
 m('“Avoid parallax”, and nothing more.','Say how: read the <b>bottom of the meniscus</b> at <b>eye level</b>.','IG-PH-1P-2011-R-Q6b')]))
S.append(dict(star='S39',definitions=[
 d('pressure','Pressure','What is pressure?','The force *per unit area* acting at right angles to a surface. One pascal is one newton on each square metre.')],
 formulas=[f('pressure = force ÷ area','p = F ÷ A')],
 notes=[n('5.5','The same force on a smaller area gives more force on each square metre, so the pressure is larger. That is why a sharp knife cuts well, and why snowshoes stop you sinking.'),
 n('5.1 5.5','One pascal (Pa) is one newton per square metre (N/m²). For an object standing on the ground, the force is its <b>weight</b>, W = m × g.')],
 diagrams=[dia(1,'area','One block, standing in two ways')],
 example=dict(spec=['5.5'],ask='A student of mass 48 kg stands on both feet. The total area of contact is 0.030 m². Calculate the pressure on the ground.',lines=[['W','m × g'],['','48 × 10'],['','480 N'],['p','F ÷ A'],['','480 ÷ 0.030'],['','<b>16 000 Pa</b>']],end=''),
 mistakes=[m('Using the mass as the force.','Find the <b>weight</b> first: multiply the mass in kg by 10 N/kg.','IG-PH-1P-2306-Q5b'),
 m('260 kPa = 260 Pa','One kilopascal is 1000 Pa: 260 kPa = <b>260 000 Pa</b>.','IG-PH-1P-2306-R-Q10bii'),
 m('A board of nails is safe because the pressure is spread out.','The <b>force</b> is spread over a larger area, so the pressure is smaller.','IG-PH-1P-2506-Q7b')]))
S.append(dict(star='S40',definitions=[],
 formulas=[f('pressure difference = height × density × g','p = h × ρ × g')],
 notes=[n('5.7','The deeper you go, the more liquid there is above you. Its weight pushes down, so the pressure increases with depth. The same depth of a denser liquid weighs more, so its pressure increases faster.'),
 n('5.6','In a liquid or gas at rest, the pressure at a point acts <b>equally in all directions</b>, because the particles move randomly in every direction.'),
 n('5.7','In the equation, h is the depth in metres, ρ is the density in kg/m³ and g is the gravitational field strength, 10 N/kg. It gives the pressure caused by the <b>liquid</b>. For the total pressure, add the pressure of the atmosphere at the surface.')],
 diagrams=[dia(2,'depth','The pressure at a point in a liquid')],
 example=dict(spec=['5.7'],ask='A diver is 12 m below the surface of a lake. The density of water is 1000 kg/m³ and atmospheric pressure is 100 000 Pa. Calculate the total pressure on the diver.',lines=[['p','h × ρ × g'],['','12 × 1000 × 10'],['','120 000 Pa'],['total','120 000 + 100 000'],['','<b>220 000 Pa</b>']],end=''),
 mistakes=[m('Calling g “gravity” when you write the formula in words.','Its name is <b>gravitational field strength</b>.','IG-PH-1P-2001-Q2bi'),
 m('Using a depth in centimetres.','Change to metres first: 3.8 cm = <b>0.038 m</b>.','IG-PH-1P-1906-Q11a'),
 m('Giving h × ρ × g as the total pressure.','<b>Add atmospheric pressure</b>, in the same unit.','IG-PH-1P-2306-R-Q10aii')]))
S.append(dict(star='S76',only=P,definitions=[],formulas=[],
 notes=[n('5.10P',table(['State','Arrangement','Motion'],[['Solid','regular, close together','vibrate about fixed positions'],['Liquid','irregular, close together','slide past each other'],['Gas','irregular, far apart','move quickly in random directions']])),
 n('5.8P','Heating increases the energy stored in a material. Either the average speed of its particles increases, so the <b>temperature increases</b>, or the bonds between them weaken or break, so the <b>state changes</b>.'),
 n('5.8P 5.9P','During a change of state the energy goes into the bonds, not into the kinetic energy of the particles. So the temperature <b>stays constant</b>. In melting, the regular pattern breaks up and the particles start to slide past each other. In boiling, they move far apart.'),
 n('5.9P','Evaporation happens at any temperature, but only at the surface. The fastest particles escape. Boiling happens at one temperature, throughout the liquid.')],
 diagrams=[dia(1,'states','Particles in a solid, a liquid and a gas'),dia(3,'curve','A solid heated at a steady rate')],
 practical=dict(title='Practical: what happens to the temperature as ice melts?',spec=['5.11P'],svg=D['beaker'],alt=alt(D['beaker']),
  steps=['Put crushed ice from a freezer in a beaker, with a thermometer in the middle.','Record the temperature and start a stopwatch.','Heat gently, and stir. Record the temperature every 30 s until the water is warm.','Plot temperature against time. The line is <b>flat</b> at 0 °C while the ice melts.']),
 mistakes=[m('The temperature increases steadily while ice melts.','It stays at <b>0 °C</b> until all the ice has melted.','IG-PH-2P-1906-Q9b'),
 m('The particles gain kinetic energy during a change of state.','The energy weakens or breaks <b>bonds</b>. The kinetic energy stays the same.','IG-PH-2P-2111-Q3a'),
 m('The particles in a liquid are far apart.','Most of them are still <b>touching</b>, but in no pattern.','IG-PH-2P-2406-R-Q3a')]))
S.append(dict(star='S77',only=P,definitions=[
 d('shc','Specific heat capacity','What is specific heat capacity?','The energy needed to change the temperature of *1 kg* of a substance by *1 °C*.||it takes 4200 J to increase the temperature of 1 kg of water by 1 °C','“The heat needed to warm something up”',P)],
 formulas=[f('ΔQ = m × c × ΔT','ΔQ change in thermal energy, m mass')],
 notes=[n('5.2P 5.12P','More energy is needed for a larger mass and for a larger temperature change, so they are multiplied. The specific heat capacity, c, depends on the material. Its unit is J/kg °C.'),
 n('5.12P','Water has a high value, 4200 J/kg °C. It stores a lot of energy for a small increase in temperature, so it cools slowly and is useful in heating systems.'),
 n('5.13P','ΔT is the <b>change</b> in temperature: the final temperature minus the initial temperature.')],
 diagrams=[],
 example=dict(spec=['5.13P'],ask='A heater transfers 42 000 J to 0.50 kg of water at 18 °C. Calculate the final temperature. c = 4200 J/kg °C.',lines=[['ΔQ','m × c × ΔT'],['42 000','0.50 × 4200 × ΔT'],['ΔT','42 000 ÷ (0.50 × 4200)'],['','20 °C'],['final','18 + 20'],['','<b>38 °C</b>']],end=''),
 practical=dict(title='Practical: what is the specific heat capacity of a metal?',spec=['5.14P'],svg=D['shc'],alt=alt(D['shc']),
  steps=['Measure the mass of the block with a balance. Wrap the block in insulation.','Put the heater and the thermometer in the holes. Record the starting temperature.','Switch on for ten minutes. Read the energy supplied from the joulemeter.','Switch off, and record the <b>highest</b> temperature reached.','Calculate c = ΔQ ÷ (m × ΔT).','For water, use an insulated cup with a lid, and stir. Subtract the mass of the empty cup.']),
 mistakes=[m('“The energy needed to raise the temperature by 1 °C”, and nothing more.','Add “<b>of 1 kg</b>” of the substance.','IG-PH-2P-2206-Q7a'),
 m('Giving ΔT as the final temperature.','<b>Add</b> it to the initial temperature.','IG-PH-2P-1906-Q6aiii'),
 m('Repeating the experiment stops energy being wasted.','Use <b>insulation</b> and a <b>lid</b>, so less energy goes to the surroundings.','IG-PH-2P-2206-Q7b')]))
S.append(dict(star='S41',definitions=[],formulas=[],
 notes=[n('5.15','The molecules of a gas are in <b>random motion</b>: they move at different speeds in all directions. They keep colliding with the walls of the container.'),
 n('5.15','Each collision pushes on the wall. Many collisions every second give a steady <b>force</b> on the wall, and pressure is the force on each unit of <b>area</b>.')],
 diagrams=[dia(2,'gas','One molecule bouncing off a wall')],
 mistakes=[m('Gas pressure is caused by molecules colliding with each other.','It is caused by molecules colliding with the <b>walls</b>.','IG-PH-1P-2011-Q7bi'),
 m('“The molecules hit the walls”, and nothing more.','Finish the chain: each collision exerts a <b>force</b>, and pressure is <b>force ÷ area</b>.','IG-PH-1P-2411-Q7ci')]))
S.append(dict(star='S42',definitions=[
 d('absolutezero','Absolute zero','What is absolute zero?','The *lowest possible temperature*, −273 °C or 0 K. At this temperature, the particles have the least possible kinetic energy.')],
 formulas=[f('temperature in K = temperature in °C + 273','')],
 notes=[n('5.16','As a gas cools, the average speed of its molecules decreases. They hit the walls less hard and less often, so the pressure decreases. A straight line through the results, continued backwards, reaches zero pressure at <b>−273 °C</b>. The molecules can’t have less kinetic energy than this, so nothing can be colder.'),
 n('5.17','The Kelvin scale starts at absolute zero: 0 K. One kelvin is the same size as one degree Celsius, so a <b>change</b> of 10 °C is a change of 10 K. There are no negative kelvin temperatures.')],
 diagrams=[dia(1,'zero','A gas at constant volume')],
 mistakes=[m('Subtracting 273 to change °C to K.','<b>Add</b> 273: 15 °C = <b>288 K</b>.','IG-PH-2P-2406-Q8a'),
 m('Absolute zero is the temperature at which gases become solids.','It is the <b>lowest possible temperature</b>.','IG-PH-1P-2101-Q8c')]))
S.append(dict(star='S43',definitions=[],formulas=[],
 notes=[n('5.18','Heating a gas transfers energy to the kinetic stores of its molecules. Since KE = ½ × m × v², their <b>average speed</b> increases.'),
 n('5.19','The <b>kelvin</b> temperature is proportional to the <b>average kinetic energy</b> of the molecules. From 300 K to 600 K, the average kinetic energy doubles. This only works in kelvin.')],
 diagrams=[],
 mistakes=[m('“The motion of the particles decreases” when a gas cools.','Say what decreases: their <b>average speed</b>, or their kinetic energy.','IG-PH-1P-2001-Q7ci'),
 m('The temperature of a squashed gas increases because its pressure increases.','It increases because the <b>average kinetic energy</b> of its molecules increases.','IG-PH-2P-1906-R-Q8aiv')]))
S.append(dict(star='S44',definitions=[],
 formulas=[f('p₁ ÷ T₁ = p₂ ÷ T₂','constant volume, T in kelvin'),f('p₁ × V₁ = p₂ × V₂','constant temperature')],
 notes=[n('5.20 5.21','For a <b>fixed mass</b> of gas <b>heated at constant volume</b>, the average speed of the molecules increases, so they hit the walls more often and harder. The pressure increases.'),
 n('5.20 5.22','For a fixed mass of gas <b>squashed at constant temperature</b>, the molecules have the same average speed but less space, so they hit the walls more often. The pressure increases. Half the volume gives twice the pressure: 100 kPa becomes 200 kPa.')],
 diagrams=[dia(2,'laws','A fixed mass of gas')],
 example=dict(spec=['5.21'],ask='A sealed can of gas is at 100 kPa and 27 °C. It is heated to 87 °C. Calculate the new pressure.',lines=[['T₁','27 + 273'],['','300 K'],['T₂','87 + 273'],['','360 K'],['p₁ ÷ T₁','p₂ ÷ T₂'],['100 ÷ 300','p₂ ÷ 360'],['p₂','(100 ÷ 300) × 360'],['','<b>120 kPa</b>']],end=''),
 mistakes=[m('Using temperatures in °C in the pressure equation.','Change both to <b>kelvin</b> first by adding 273.','IG-PH-1P-1906-Q11bii'),
 m('“The particles hit the walls more”, and nothing more.','Say “more <b>often</b>” (or “more times per second”), and for a hotter gas “<b>harder</b>” too.','IG-PH-1P-2001-R-Q11a')]))
write(5,'Matter',S,'matter',22)
