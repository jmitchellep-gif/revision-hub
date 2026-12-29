"""Builds the Forces notes data file from the words below and the diagrams in forces_draw.py."""
from kit import *
from forces_draw import D
def dia(after,k,label): return dict(after=after,svg=D[k],alt=alt(D[k]),label=label)
S=[]
S.append(dict(star='S1',name='Scalars and vectors',definitions=[
 d('scalar','Scalar quantity','What is a scalar quantity?','A quantity that has magnitude (size) but *no direction*.||distance, speed, mass, time, energy, temperature'),
 d('vector','Vector quantity','What is a vector quantity?','A quantity that has both *magnitude* (size) and *direction*.||displacement, velocity, acceleration, force, weight','“It has a direction”, with nothing about size')],formulas=[],
 notes=[n('1.13 1.14',table(['Scalars','Vectors'],[['distance','displacement'],['speed','velocity'],['mass','force, such as weight'],['energy, time, temperature','acceleration']]).replace('<tr><th>distance','<tr><td>distance').replace('distance</th>','distance</td>').replace('<th>speed</th>','<td>speed</td>').replace('<th>mass</th>','<td>mass</td>').replace('<th>energy, time, temperature</th>','<td>energy, time, temperature</td>')),
 n('1.13','Velocity is speed in a given direction. In calculations, one direction is positive and the opposite direction is negative.')],
 diagrams=[dia(1,'vectors','The same speed, but different velocities')],
 mistakes=[m('Weight, velocity and acceleration are scalars.','They all have a direction, so they are <b>vectors</b>.','IG-PH-2P-2306-R-Q1bii'),
 m('A car going round a bend at a steady speed has a constant velocity.','Its <b>direction</b> changes, so its velocity changes.','IG-PH-2P-2406-Q6biii')]))
S.append(dict(star='S2',name='Speed',definitions=[],
 formulas=[f('average speed = distance moved ÷ time taken','')],
 notes=[n('1.1 1.4','Speed says how many metres an object moves each second. It usually changes during a journey, so the total distance divided by the total time gives the <b>average</b> speed.')],
 diagrams=[],
 example=dict(spec=['1.4'],ask='A cyclist travels 2.4 km in 5 minutes. Calculate the average speed in m/s.',lines=[['distance','2.4 × 1000'],['','2400 m'],['time','5 × 60'],['','300 s'],['average speed','distance ÷ time'],['','2400 ÷ 300'],['','<b>8 m/s</b>']],end=''),
 practical=dict(title='Practical: how fast does a toy car move?',spec=['1.5'],svg=D['ramp'],alt=alt(D['ramp']),
  steps=['Measure 1.0 m along the track with a metre ruler, and mark the start and the end.','Let the car go from a marked height on the ramp. Don’t push it.','Start the stopwatch when the front of the car passes the first mark. Stop it at the second mark.','Repeat, leave out any anomalies, and find the mean time.','Divide the distance by the mean time. Repeat for other heights.'],
  variables=[['Independent','the height of the ramp'],['Dependent','the average speed'],['Control','the car, the surface and the distance']]),
 mistakes=[m('Dividing kilometres by minutes for a speed in m/s.','Change to <b>metres</b> and <b>seconds</b> first.','IG-PH-1P-2001-Q5aii'),
 m('“Use light gates”, and nothing more.','Say what they do: connected to a timer, they <b>measure the time</b> the car takes between two points.','IG-PH-1P-1906-R-Q7a')]))
S.append(dict(star='S3',name='Distance–time graphs',definitions=[],
 formulas=[f('speed = gradient','of a distance–time graph')],
 notes=[n('1.3','The gradient is the change in distance divided by the change in time, which is the speed. So a <b>steeper</b> line means a higher speed.'),
 n('1.3','A straight sloping line has a constant gradient, so the speed is constant. A flat line has a gradient of zero, so the object is not moving. A curve with an increasing gradient shows that the speed is increasing.')],
 diagrams=[dia(1,'dt','A distance–time graph')],
 mistakes=[m('“The line is a curve, so the speed changes”, and nothing more.','Say that the <b>gradient is the speed</b>, and that the gradient changes.','IG-PH-1P-2306-R-Q8bi'),
 m('A flat line on a velocity–time graph means that the object is not moving.','It means a <b>constant velocity</b>. Check the label on the axis first.','IG-PH-1P-2111-Q1a')]))
S.append(dict(star='S4',name='Acceleration',definitions=[
 d('acceleration','Acceleration','What is acceleration?','The *change in velocity* of an object divided by the time taken. It tells you how much the velocity changes each second.','“Velocity ÷ time”')],
 formulas=[f('acceleration = change in velocity ÷ time','a = (v − u) ÷ t'),f('v² = u² + (2 × a × s)','u initial speed, v final speed, s distance')],
 notes=[n('1.6','An acceleration of 3 m/s² means that the velocity increases by 3 m/s every second. If the velocity decreases, v is less than u, so the acceleration is <b>negative</b>.'),
 n('1.10','The second equation has no time in it. It is for questions that give or ask for a distance, when the acceleration is constant.')],
 diagrams=[],
 example=dict(spec=['1.6','1.10'],ask='A car accelerates from 8.0 m/s to 20 m/s in 4.0 s. Calculate its acceleration and the distance it travels.',lines=[['a','(v − u) ÷ t'],['','(20 − 8.0) ÷ 4.0'],['','<b>3.0 m/s²</b>'],['v²','u² + (2 × a × s)'],['20²','8.0² + (2 × 3.0 × s)'],['400','64 + (6.0 × s)'],['s','(400 − 64) ÷ 6.0'],['','<b>56 m</b>']],end=''),
 mistakes=[m('Using the final velocity as the change in velocity.','<b>Subtract</b> the initial velocity: v − u.','IG-PH-1P-2001-Q8aii'),
 m('Giving v² as the final speed.','Take the <b>square root</b> at the end.','IG-PH-1P-1906-Q8b')]))
S.append(dict(star='S5',name='Velocity–time graphs',definitions=[],
 formulas=[f('acceleration = gradient','of a velocity–time graph'),f('distance = area','under a velocity–time graph')],
 notes=[n('1.7','A straight sloping line means a constant acceleration. A flat line means a constant velocity. A line that slopes down means that the velocity is decreasing.'),
 n('1.8','The gradient is the change in velocity divided by the time, which is the acceleration.'),
 n('1.9','Split the area under the line into triangles and rectangles, then add them.')],
 diagrams=[dia(1,'vt','The shaded area is the distance')],
 example=dict(spec=['1.8','1.9'],fig=1,ask='Use the graph to find the acceleration in the first 4 s, and the distance travelled in 10 s.',lines=[['a','(v − u) ÷ t'],['','(12 − 0) ÷ 4'],['','<b>3 m/s²</b>'],['triangle','½ × 4 × 12'],['','24 m'],['rectangle','6 × 12'],['','72 m'],['distance','24 + 72'],['','<b>96 m</b>']],end=''),
 mistakes=[m('Multiplying a velocity by a time read from the graph.','That only works for a flat line. Find the <b>area under the line</b>.','IG-PH-1P-2201-Q6aii'),
 m('Finding only one part of the area.','Add <b>every</b> part, from the start time to the end time.','IG-PH-1P-1906-Q4aii')]))
S.append(dict(star='S6',name='Types of force and friction',definitions=[
 d('friction','Friction','What is friction?','A force that *opposes motion*. It acts between surfaces that rub together. It also acts on objects moving through a liquid or gas, where it is called drag.||brakes rubbing on a wheel, air resistance on a parachutist (drag), water resistance on a swimmer (drag)')],formulas=[],
 notes=[n('1.11','A force can change an object’s <b>speed</b>, <b>direction</b> or <b>shape</b>.'),
 n('1.12',table(['Force','Where it acts'],[['Weight','on any mass, due to gravity'],['Electrostatic','between electric charges'],['Magnetic','between magnets, or on magnetic materials'],['Friction','between surfaces that rub'],['Drag, air resistance','on objects that move through a liquid or gas'],['Upthrust','upwards, on objects in a liquid or gas'],['Tension','in a stretched rope or spring'],['Normal reaction','at a right angle to a surface']])),
 n('1.16','Friction acts in the opposite direction to the motion, so it decreases the speed of an object and heats the surfaces.')],
 diagrams=[dia(3,'friction','Friction acts against the motion')],
 mistakes=[m('Labelling the downward force “gravity”.','The force is called <b>weight</b>.','IG-PH-1P-2206-Q6b')]))
S.append(dict(star='S7',name='Resultant force',definitions=[
 d('resultant','Resultant force','What is a resultant force?','The *overall force* on an object when all the forces acting on it are combined, taking their directions into account. If the forces are balanced, the resultant force is zero.||8 N right and 5 N left gives a resultant force of 3 N right')],formulas=[],
 notes=[n('1.15','Forces are vectors, so direction matters. <b>Add</b> forces in the same direction. <b>Subtract</b> forces in opposite directions. Give the size and the direction of the answer.'),
 n('1.15','If the resultant force is zero, the forces are <b>balanced</b>. The object stays still, or keeps moving at a constant velocity.')],
 diagrams=[dia(1,'resultant','Adding forces along a line')],
 mistakes=[m('Adding the sizes of all the forces.','<b>Subtract</b> forces that act in opposite directions.','IG-PH-1P-2201-R-Q4c'),
 m('Drawing a longer forward arrow for a car at constant speed.','The forces are balanced, so the arrows are <b>the same length</b>.','IG-PH-1P-2011-Q4c')]))
S.append(dict(star='S8',name='Force, mass and acceleration',definitions=[],
 formulas=[f('force = mass × acceleration','F = m × a')],
 notes=[n('1.17','F is the <b>resultant</b> force. An unbalanced force makes an object accelerate in the direction of the force.'),
 n('1.17','A larger force gives a larger acceleration. A larger mass is harder to accelerate, so the same force gives it a smaller acceleration.')],
 diagrams=[dia(1,'fma','The forces on a car')],
 example=dict(spec=['1.17'],fig=1,ask='Calculate the acceleration of the car.',lines=[['resultant force','4000 − 1600'],['','2400 N'],['F','m × a'],['2400','1200 × a'],['a','2400 ÷ 1200'],['','<b>2.0 m/s²</b>']],end=''),
 mistakes=[m('An object needs a force to keep moving.','A force is needed to <b>change</b> its velocity. With no resultant force it keeps the same velocity.','IG-PH-2P-2311-Q6c'),
 m('Putting kilonewtons into F = m × a.','Change to <b>newtons</b> first: 25 kN = 25 000 N.','IG-PH-1P-1906-R-Q10bii'),
 m('Using one of the forces when two act on the object.','Find the <b>resultant</b> force first.','IG-PH-1P-2001-R-Q12bii')]))
S.append(dict(star='S9',name='Weight',definitions=[
 d('weight','Weight','What is weight?','The force *due to gravity* on an object. It acts downwards and is measured in newtons (N).||on Earth, a 2 kg bag has a weight of 20 N','A mass in kilograms')],
 formulas=[f('weight = mass × gravitational field strength','W = m × g')],
 notes=[n('1.18','Mass is the amount of matter in an object, in kilograms. It is the same everywhere. Weight is the force due to gravity on that mass, so it depends on the gravitational field strength, g. On Earth, g is 10 N/kg. On the Moon g is smaller, so your weight is smaller.')],
 diagrams=[],
 example=dict(spec=['1.18'],ask='Calculate the weight of a 250 g apple on Earth.',lines=[['m','250 ÷ 1000'],['','0.250 kg'],['W','m × g'],['','0.250 × 10'],['','<b>2.5 N</b>']],end=''),
 mistakes=[m('The bin has a weight of 23 kg.','23 kg is its <b>mass</b>. Its weight is <b>230 N</b>.','IG-PH-2P-2011-Q3bi'),
 m('Putting grams into W = m × g.','Change to <b>kilograms</b> first.','IG-PH-1P-2406-Q10a')]))
S.append(dict(star='S10',name='Terminal velocity',definitions=[
 d('terminal-velocity','Terminal velocity','What is terminal velocity?','The *constant velocity* that a falling object reaches when the air resistance equals its weight, so the resultant force is zero.||a parachutist falling at a steady speed')],formulas=[],
 notes=[n('1.21','A falling object:<ol><li>At first only its <b>weight</b> acts, so it accelerates.</li><li>As its speed increases, the upward <b>air resistance</b> increases.</li><li>The downward weight is constant, so as the air resistance increases, the downward <b>resultant force</b> decreases. So the acceleration decreases too.</li><li>When air resistance equals weight, the resultant force is zero. It falls at a <b>constant velocity</b>, called terminal velocity.</li></ol>'),
 n('1.21','<b>A parachute opens:</b> the larger area makes air resistance much larger than weight. The resultant force is upwards, so the speed decreases. Air resistance then decreases until it equals weight again, at a lower terminal velocity.')],
 diagrams=[dia(1,'falling','The forces on a falling object'),dia(2,'chute','Before and after a parachute opens')],
 mistakes=[m('The object slows down as its air resistance increases.','Its speed is <b>still increasing</b>. Its <b>acceleration</b> decreases.','IG-PH-1P-2001-R-Q5b'),
 m('Just after the parachute opens, the two force arrows are equal.','The <b>air resistance</b> arrow is longer, because the parachutist’s speed is decreasing.','IG-PH-1P-1906-Q8ai')]))
S.append(dict(star='S11',name='Stopping distances',definitions=[
 d('stopping-distance','Stopping distance','What is stopping distance?','The total distance a vehicle travels from when the driver sees a hazard until the vehicle stops. It is the sum of two distances.<br><b>Thinking distance</b> is the distance travelled during the driver’s *reaction time*.<br><b>Braking distance</b> is the distance travelled from when the *brakes are applied* until the vehicle stops.')],
 formulas=[f('stopping distance = thinking + braking distance','')],
 notes=[n('1.19 1.20',table(['','Increases with'],[['Thinking distance','a higher speed, or a longer reaction time: tiredness, alcohol, drugs, distractions'],['Braking distance','a higher speed, a larger mass, a wet or icy road, worn tyres or worn brakes']])),
 n('1.20','At twice the speed, the car travels twice as far in the reaction time, so the thinking distance <b>doubles</b>. With the same braking force, the braking distance becomes <b>four times</b> as long, because it depends on the initial speed squared: u² in <span class="tn-eq1">v² = u² + (2 × a × s)</span>, with v = 0.'),
 n('1.20','A wet or icy road gives less friction between the tyres and the road, so the braking force decreases and the <b>braking distance</b> increases.')],
 diagrams=[dia(2,'stopping','Stopping distances for one car')],
 mistakes=[m('Alcohol and tiredness increase the braking distance.','They increase the <b>reaction time</b>, so they increase the <b>thinking</b> distance.','IG-PH-1P-2506-R-Q1bii'),
 m('“The mass of the van”, when asked what <b>increases</b> its braking distance.','Say which way it changes: “a <b>larger</b> mass”.','IG-PH-1P-1906-R-Q10biv')]))
S.append(dict(star='S12',name='Stretching and Hooke’s law',definitions=[
 d('hookes-law','Hooke’s law','What is Hooke’s law?','The extension of a spring (or another object) is *directly proportional* to the force applied to it, up to the *limit of proportionality*.','Leaving out the limit of proportionality'),
 d('elastic','Elastic behaviour','What is elastic behaviour?','The ability of a material to return to its *original shape* (or length) after the forces that changed its shape are removed.||a rubber band goes back to its original length when you let go')],
 formulas=[f('extension = new length − original length','')],
 notes=[n('1.23','A material that obeys Hooke’s law gives a <b>straight line through the origin</b> on a force–extension graph. Springs and metal wires obey it at first. Past the limit of proportionality, the line curves.'),
 n('1.23','A rubber band gives a curve, so it doesn’t obey Hooke’s law.'),
 n('1.24','Stretched too far, a spring passes its elastic limit. It doesn’t return to its original length when the load is removed.')],
 diagrams=[dia(1,'stretch','The dots are the limit of proportionality')],
 practical=dict(title='Practical: how does extension vary with force?',spec=['1.22'],svg=D['hooke'],alt=alt(D['hooke']),
  steps=['Measure the original length of the spring with a ruler.','Hang a known weight on it and measure the new length. Calculate the extension.','Add more weights, one at a time, and measure the length each time.','Read the ruler at eye level, to avoid parallax. Wear goggles.','Plot force against extension. Repeat with a metal wire and a rubber band.'],
  variables=[['Independent','the force'],['Dependent','the extension'],['Control','the spring']]),
 mistakes=[m('“Extension is proportional to force”, and nothing more.','Add “<b>up to the limit of proportionality</b>”.','IG-PH-1P-2011-Q4ai'),
 m('An elastic material “returns to its original shape”, and nothing more.','Add “<b>when the force is removed</b>”.','IG-PH-1P-2301-Q1a'),
 m('Past its elastic limit, the spring breaks.','It is <b>permanently stretched</b>, so it doesn’t return to its original length.','IG-PH-2P-2206-R-Q7d')]))
S.append(dict(star='S66',only='4PH1',name='Momentum',definitions=[
 d('conservation-of-momentum','Conservation of momentum','What is the principle of conservation of momentum?','The *total momentum* before a collision (or an explosion) equals the total momentum after it, as long as no external forces act.','“Momentum is conserved”',only='4PH1')],
 formulas=[f('momentum = mass × velocity','p = m × v')],
 notes=[n('1.25 1.2','Momentum is measured in kg m/s. Velocity is a vector, so momentum is too. Momentum to the left is negative if right is positive.'),
 n('1.27','In a collision, one object gains the momentum that the other loses, so the <b>total stays the same</b>.'),
 n('1.27','If two objects at rest push apart, the total momentum before is zero. So afterwards their momentums are equal in size and opposite in direction.')],
 diagrams=[dia(2,'collision','The trolleys join together')],
 example=dict(spec=['1.27'],fig=1,ask='Calculate the velocity, v, of the trolleys after the collision.',lines=[['total before','total after'],['(2.0 × 3.0) + (1.0 × 0)','(2.0 + 1.0) × v'],['6.0','3.0 × v'],['v','6.0 ÷ 3.0'],['','<b>2.0 m/s</b>']],end=''),
 mistakes=[m('“Momentum is conserved.”','Say what that means: the total momentum <b>before</b> equals the total momentum <b>after</b>.','IG-PH-2P-2206-Q2bi'),
 m('Using a positive velocity for a ball that bounces back.','It moves the opposite way, so its velocity and momentum are <b>negative</b>.','IG-PH-2P-2406-R-Q5c'),
 m('p = m × v with the mass in grams.','Change to <b>kilograms</b> first.','IG-PH-2P-2101-Q7a')]))
S.append(dict(star='S67',only='4PH1',name='Momentum and safety',definitions=[],
 formulas=[f('force = change in momentum ÷ time','F = (mv − mu) ÷ t')],
 notes=[n('1.28','The same change in momentum over a longer time needs a smaller force.'),
 n('1.26','<b>Crumple zones, airbags, seat belts</b> and soft mats all work in the same way:<ol><li>They <b>increase the time</b> taken to stop.</li><li>The change in momentum is the same.</li><li>The <b>rate of change of momentum</b> decreases.</li><li>So the <b>force</b> on the person decreases.</li></ol>')],
 diagrams=[dia(1,'impact','The same change in momentum')],
 example=dict(spec=['1.28'],ask='A 0.40 kg ball moves at 10 m/s. A goalkeeper stops it in 0.080 s. Calculate the force on the ball.',lines=[['F','(mv − mu) ÷ t'],['','((0.40 × 0) − (0.40 × 10)) ÷ 0.080'],['','−4.0 ÷ 0.080'],['','<b>−50 N</b>']],end='The minus sign means that the force acts against the motion.'),
 mistakes=[m('An airbag decreases the change in momentum.','The change is the same. The airbag decreases the <b>rate of change</b> of momentum.','IG-PH-2P-2306-R-Q4c'),
 m('A carpet or crumple zone “absorbs the force”.','It <b>increases the time</b> of the impact, so the force decreases.','IG-PH-2P-2206-Q2c'),
 m('Using the velocity as the momentum.','<b>Multiply by the mass</b> first.','IG-PH-2P-2306-R-Q4b')]))
S.append(dict(star='S68',only='4PH1',name='Newton’s third law',definitions=[
 d('newton-3','Newton’s third law','What is Newton’s third law?','When object A exerts a force on object B, object B exerts a force on object A that is *equal in size* and *opposite in direction*. The two forces are the same type.||a swimmer pushes the water back, and the water pushes the swimmer forward','“Every action has a reaction”',only='4PH1')],formulas=[],
 notes=[n('1.29','Forces come in pairs. The two forces are the <b>same size</b>, in <b>opposite directions</b>, the <b>same type</b>, and act on <b>different objects</b>.'),
 n('1.29','They act on different objects, so they don’t cancel. If A has a smaller mass than B, the same size of force gives A a larger acceleration.')],
 diagrams=[dia(1,'pairs','Two trolleys push each other apart')],
 mistakes=[m('“The forces are equal and opposite”, and nothing more.','Say what is equal and what is opposite: <b>equal in size, opposite in direction</b>.','IG-PH-2P-2406-R-Q5a'),
 m('The weight of a book and the push of the table on it are a third law pair.','They are balanced forces on the <b>same object</b>. A third law pair acts on <b>two different</b> objects.','IG-PH-2P-2301-Q5biii')]))
S.append(dict(star='S69',only='4PH1',name='Moments',definitions=[
 d('moment','Moment','What is the moment of a force?','The *turning effect* of a force about a pivot. It is the force multiplied by the *perpendicular* distance from the pivot.',only='4PH1'),
 d('principle-of-moments','Principle of moments','What is the principle of moments?','When an object is balanced, the sum of the *clockwise* moments about a pivot equals the sum of the *anticlockwise* moments about the same pivot.','Leaving out “balanced”',only='4PH1'),
 d('centre-of-gravity','Centre of gravity','What is the centre of gravity?','The single *point* that the whole weight of an object seems to act through.',only='4PH1')],
 formulas=[f('moment = force × perpendicular distance','from the pivot')],
 notes=[n('1.30 1.2','A moment is measured in newton metres, N m. A force further from the pivot has a larger turning effect, which is why a long spanner makes a nut easier to turn.'),
 n('1.31','Draw the weight as one arrow, straight down from the <b>centre of gravity</b>.'),
 n('1.33','<b>A heavy block on a light beam:</b> two supports push up, and their forces add up to the weight of the block. As the block moves towards one support, the force from that support increases and the other decreases by the same amount.')],
 diagrams=[dia(1,'seesaw','A balanced beam'),dia(3,'beam','The nearer support has the larger force')],
 example=dict(spec=['1.32'],fig=1,ask='The beam is balanced, so the clockwise and anticlockwise moments are equal. Calculate the distance d.',lines=[['clockwise','anticlockwise'],['500 × d','300 × 1.5'],['500 × d','450'],['d','450 ÷ 500'],['','<b>0.90 m</b>']],end=''),
 mistakes=[m('“Clockwise moments equal anticlockwise moments”, and nothing more.','Add when it is true: when the object is <b>balanced</b>, or in equilibrium.','IG-PH-2P-2011-R-Q3bi'),
 m('Measuring the distance between the two forces.','Measure each distance <b>from the pivot</b>.','IG-PH-2P-2301-Q5aii'),
 m('The unit of a moment is N/m.','It is <b>N m</b>, because force is multiplied by distance.','IG-PH-2P-2406-Q2a')]))
write(1,'Forces',S,'forces',33)
