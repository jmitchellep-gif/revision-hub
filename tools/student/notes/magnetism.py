"""Builds the Magnetism notes data file from the words below and the diagrams in magnetism_draw.py."""
from kit import *
from magnetism_draw import D
def dia(after,k,label): return dict(after=after,svg=D[k],alt=alt(D[k]),label=label)
S=[]
P='4PH1'
S.append(dict(star='S45',definitions=[
 d('maghard','Magnetically hard','What does magnetically hard mean?','A magnetically hard material is *difficult to magnetise* and *difficult to demagnetise*, so it *keeps its magnetism*.||steel, used for permanent magnets'),
 d('magsoft','Magnetically soft','What does magnetically soft mean?','A magnetically soft material is *easy to magnetise* and *easy to demagnetise*, so it *loses its magnetism*.||iron, which loses its magnetism when it is taken out of a magnetic field')],
 formulas=[],
 notes=[n('6.2','Like poles <b>repel</b> and opposite poles <b>attract</b>. Both poles of a magnet attract magnetic materials: iron, steel, nickel and cobalt. Most metals, such as copper and aluminium, are not magnetic.'),
 n('6.3',table(['Material','Type','Out of the magnetic field'],[['Steel','magnetically hard','stays magnetised, so it makes permanent magnets'],['Iron','magnetically soft','loses its magnetism']])),
 n('6.5','A magnetic material becomes a magnet when it is in a magnetic field. This is <b>induced magnetism</b>. The end nearest the magnet always becomes the <b>opposite</b> pole. Opposite poles attract, so the material is pulled towards the magnet.')],
 diagrams=[dia(2,'nail','Induced magnetism in a bar of iron')],
 mistakes=[m('Like charges repel, so the two magnets push each other apart.','Magnets have poles, not charges: like <b>poles</b> repel.','IG-PH-2P-2101-R-Q3a'),
 m('Iron becomes a permanent magnet after it touches a magnet.','Iron is magnetically <b>soft</b>, so it loses its magnetism when it is taken out of the field.','IG-PH-1P-2406-Q6dii'),
 m('“Permanent magnets are made of metal”, and nothing more.','Name the material: <b>steel</b>.','IG-PH-1P-2201-Q1c')]))
S.append(dict(star='S46',definitions=[
 d('fieldline','Magnetic field line','What is a magnetic field line?','A line that shows the *direction of the force* on a *north pole* at each point in a magnetic field. Where the lines are closer together, the field is stronger.')],
 formulas=[],
 notes=[n('6.4','Field lines go from the north pole to the south pole, and they never cross. Where the lines are <b>closer together</b>, the field is <b>stronger</b>. That is why they are closest at the poles.'),
 n('6.6','Between two like poles, the lines bend away from each other. None of them join the two magnets. For two south poles, the shape is the same, but the arrows point towards the poles.'),
 n('6.7','For a <b>uniform</b> field, hold two magnets with <b>opposite poles facing</b>, close together but not touching. The strength and direction are the same everywhere between them, so the lines are straight, parallel and equally spaced.')],
 diagrams=[dia(0,'bar','A bar magnet'),dia(1,'repel','Two north poles'),dia(2,'uniform','A uniform field')],
 practical=dict(title='Practical: what is the shape of a magnetic field?',spec=['6.6'],svg=D['compass'],alt=alt(D['compass']),
  steps=['Put a bar magnet on paper and draw around it. Put a plotting compass next to the north pole.','Mark a dot at the tip of the needle. Move the compass so that the tail of the needle is on the dot, and mark the next dot.','Repeat until you reach the south pole. Join the dots with a smooth curve.','Add an arrow to show which way the needle pointed. Start again from other places near the pole.','Do the same with two magnets, to find the pattern between them.','For the shape only, sprinkle iron filings on card over the magnet and <b>tap the card gently</b>.']),
 mistakes=[m('Iron filings show the direction of a magnetic field.','They show its shape. Use a <b>plotting compass</b> to find the direction.','IG-PH-1P-1906-R-Q11a'),
 m('Drawing field lines that touch or cross.','Keep every line separate, with an arrow from <b>north to south</b>.','IG-PH-1P-2306-R-Q4b'),
 m('“The lines go from north to south”, as the reason a field is uniform.','The lines are <b>straight</b>, <b>parallel</b> and <b>equally spaced</b>.','IG-PH-1P-2301-Q2c')]))
S.append(dict(star='S47',definitions=[],formulas=[],
 notes=[n('6.8','An electric current in a conductor produces a <b>magnetic field</b> around it. The conductor does not have to be a magnetic material: a copper wire works.'),
 n('6.8','To test for the field, put a plotting compass near the wire. The needle moves when the current is switched on. It turns the other way if the current is reversed.')],
 diagrams=[],
 mistakes=[m('The wire becomes magnetic when the switch is closed.','The <b>current</b> in the wire produces a magnetic field.','IG-PH-1P-2311-Q4dii'),
 m('There is a field around a copper wire because copper is magnetic.','Copper is not magnetic. The field is there because there is a <b>current</b>.','IG-PH-2P-2306-R-Q6a')]))
S.append(dict(star='S78',only=P,definitions=[
 d('electromagnet','Electromagnet','What is an electromagnet?','A *coil of wire* around a *soft iron core*. It is a magnet only while there is a *current* in the coil, so it can be switched on and off.',None,P)],
 formulas=[],
 notes=[n('6.9P','To make an electromagnet, wrap a coil of insulated wire around a <b>soft iron core</b> and connect the coil to a d.c. supply. The iron is magnetised by the field of the coil, which makes the field much stronger. Iron is magnetically soft, so it loses its magnetism when the current is switched off. For a stronger field, use a larger current or more turns.'),
 n('6.10P','The field around a <b>straight wire</b> is a set of circles, which get further apart further from the wire. For the direction, point your right thumb along the current. Your fingers curl the way the field goes.'),
 n('6.10P','In a <b>flat circular coil</b>, there are loops around each side of the coil and a straight line through the centre. The right-hand rule works for each side.'),
 n('6.10P','A <b>solenoid</b> is a long coil. Outside, its field is like that of a bar magnet. Inside, the field is strong and uniform.'),
 n('6.11P','Moving charge is a current, so there is a <b>force</b> on a charged particle that moves in a magnetic field. There is no force if it moves parallel to the field lines. The force is at right angles to the motion, so the particle changes direction but its speed stays the same.'),
 n('6.11P','For the direction of the force, use the left-hand rule. For a positive particle, the second finger points the way it moves. For an electron, it points the opposite way.')],
 diagrams=[dia(1,'wire','A straight wire'),dia(2,'flat','A flat circular coil, cut through the middle'),dia(3,'solenoid','A solenoid')],
 mistakes=[m('“A coil of wire with a current in it”, as the structure of an electromagnet, and nothing more.','Add the <b>soft iron core</b> inside the coil.','IG-PH-2P-2406-Q6a'),
 m('“The field around a wire is a circle”, and nothing more.','Draw at least two circles with the wire at the centre, and an <b>arrow</b> on each.','IG-PH-2P-2301-Q6ai'),
 m('The force on a proton in a circular path is along the path.','The force is towards the <b>centre</b> of the circle.','IG-PH-2P-2001-R-Q7bi'),
 m('A stronger magnetic field makes a proton go faster.','The force is larger, so the proton moves in a <b>tighter circle</b> at the same speed.','IG-PH-2P-2406-R-Q8bii')]))
S.append(dict(star='S48',definitions=[
 d('motoreffect','Motor effect','What is the motor effect?','There is a *force* on a wire that carries a *current* in a *magnetic field*, as long as the wire is not parallel to the field.')],
 formulas=[],
 notes=[n('6.12','A current has its own magnetic field. When the wire is between the poles of a magnet, the two fields <b>interact</b>, and this produces a <b>force</b> on the wire.'),
 n('6.13','The force is at right angles to both the field and the current. Use your <b>left</b> hand, with the thumb and first two fingers at right angles. <b>First finger: field. Second finger: current. Thumb: force.</b> The field goes from north to south, and the current goes from positive to negative.'),
 n('6.14','The force is larger with a larger current, a stronger magnetic field or more turns on a coil. Reverse the current <b>or</b> the field, and the force reverses. Reverse both, and the force stays the same.'),
 n('6.12','In a <b>d.c. motor</b>, the current goes in opposite directions on the two sides of the coil. So the forces are in <b>opposite directions</b>, one up and one down, and the coil turns. The brushes keep the turning coil connected to the supply. The split ring reverses the current in the coil every half turn, so the coil keeps turning the same way.'),
 n('6.12','In a <b>loudspeaker</b>, there is an <b>alternating current</b> in a coil next to a magnet. The two fields interact, which gives a force on the coil. The current keeps changing direction, so the force does too. The coil and the cone vibrate, and this makes a sound wave.')],
 diagrams=[dia(1,'hand','The left-hand rule'),dia(3,'motor','A d.c. motor'),dia(4,'speaker','A loudspeaker, cut through the middle')],
 mistakes=[m('A motor turns because its coil cuts field lines and a voltage is induced.','That is a generator. In a motor, the field of the <b>current</b> interacts with the field of the <b>magnet</b>, which gives a force.','IG-PH-1P-1906-Q10bi'),
 m('“There is a force on the coil, so it turns”, and nothing more.','The forces on opposite sides of the coil are in <b>opposite directions</b>.','IG-PH-1P-2201-Q12bi'),
 m('Use a bigger magnet to get a larger force.','Use a <b>stronger</b> magnet, or more <b>turns</b> on the coil.','IG-PH-1P-2206-Q12c'),
 m('“Use a.c. to make the wire vibrate”, and nothing more.','Finish the reason: a.c. keeps <b>changing direction</b>, so the force does too.','IG-PH-1P-2001-R-Q12biv')]))
S.append(dict(star='S49',definitions=[
 d('induction','Electromagnetic induction','What is electromagnetic induction?','A *voltage is induced* in a conductor when it *cuts magnetic field lines*, or when the *magnetic field through it changes*.||moving a magnet into a coil of wire')],
 formulas=[],
 notes=[n('6.15','Move a wire across a magnetic field, or move a magnet into a coil. The conductor <b>cuts the field lines</b>, so a voltage is induced across it. If the circuit is complete, the voltage causes a current.'),
 n('6.15','Nothing is induced if the magnet stops moving, even inside the coil, or if the wire moves parallel to the field lines, because no lines are cut.'),
 n('6.15','The induced voltage is larger with <b>faster movement</b>, a <b>stronger magnet</b> or <b>more turns</b> on the coil, because more field lines are cut each second.'),
 n('6.1 6.15','Reverse the movement, or swap the poles, and the voltage reverses. A reading of 2 V becomes −2 V. Voltage is measured in volts (V), current in amperes (A) and power in watts (W).')],
 diagrams=[dia(0,'induce','A magnet moving into a coil')],
 mistakes=[m('“A current is induced in the wire”, and nothing more.','The wire cuts field lines, so a <b>voltage</b> is induced. A complete circuit then has a current.','IG-PH-1P-2101-R-Q8b'),
 m('A voltage is induced because two magnetic fields interact.','That is the motor effect. Here, the wire <b>cuts the field lines</b> of the magnet.','IG-PH-1P-2301-Q2di'),
 m('Use a bigger magnet to induce a larger voltage.','Use a <b>stronger</b> magnet, or move it <b>faster</b>.','IG-PH-1P-2301-Q2dii'),
 m('With the poles of the magnet swapped, a reading of 2.8 mA stays at 2.8 mA.','It is the same size in the other direction: <b>−2.8 mA</b>.','IG-PH-1P-2206-Q12bi')]))
S.append(dict(star='S50',definitions=[],formulas=[],
 notes=[n('6.16','In a generator, something turns a <b>coil</b> in a magnetic field, such as a turbine or a handle. The sides of the coil cut the field lines, so a voltage is induced across the coil.'),
 n('6.16','You can also turn a <b>magnet</b> inside a coil, as in a bicycle dynamo. The field lines of the magnet cut the coil, so a voltage is induced.'),
 n('6.16','Each side of the coil moves up, then down, so the voltage keeps reversing. The output is an <b>alternating</b> voltage. Slip rings keep the turning coil connected to the circuit.'),
 n('6.16','For a larger voltage, turn it <b>faster</b>, use a <b>stronger magnet</b>, or put <b>more turns</b> on the coil. Turning it faster also increases the frequency.')],
 diagrams=[dia(0,'generator','A simple generator')],
 mistakes=[m('The coil of a generator turns because of the motor effect.','Something else turns it, such as a <b>handle</b> or a <b>turbine</b>.','IG-PH-1P-2011-Q9a'),
 m('“The coil turns in the field and makes electricity”, and nothing more.','The coil <b>cuts the field lines</b> of the magnet, so a <b>voltage is induced</b>.','IG-PH-1P-2311-Q9bi')]))
S.append(dict(star='S79',only=P,definitions=[],
 formulas=[f('Vₚ ÷ Vₛ = Nₚ ÷ Nₛ','p primary, s secondary, N turns'),f('Vₚ × Iₚ = Vₛ × Iₛ','if 100% efficient')],
 notes=[n('6.17P','A transformer has two coils on an <b>iron core</b>. The input is the primary coil and the output is the secondary coil. A <b>step-up</b> transformer has more turns on the secondary coil, so it increases the voltage. A <b>step-down</b> transformer has fewer, so it decreases the voltage.'),
 n('6.17P','The alternating current in the primary coil produces a <b>changing magnetic field</b>. The iron core <b>strengthens</b> the field and links the two coils, so the changing field cuts the secondary coil. This induces an alternating voltage across the secondary coil.'),
 n('6.18P','A step-up transformer at the power station increases the voltage, which <b>decreases the current</b> in the cables. A smaller current heats the cables less, so <b>less energy is wasted</b>. Step-down transformers then decrease the voltage, so it is safer to use in homes.'),
 n('6.1 6.20P','A transformer cannot give out more power than it takes in. If it is 100% efficient, input\u00a0power = output\u00a0power, in watts (W). So when the voltage goes up, the current goes down.')],
 diagrams=[dia(0,'transformer','A step-up transformer'),dia(2,'grid','Sending electricity over long distances')],
 example=dict(spec=['6.19P','6.20P'],ask='A transformer has 400 turns on its primary coil and 6400 on its secondary coil. The input is 25 000 V and 800 A. It is 100% efficient. Calculate the output voltage and current.',lines=[['Vₚ ÷ Vₛ','Nₚ ÷ Nₛ'],['25 000 ÷ Vₛ','400 ÷ 6400'],['Vₛ','25 000 × 6400 ÷ 400'],['','<b>400 000 V</b>'],['Vₚ × Iₚ','Vₛ × Iₛ'],['25 000 × 800','400 000 × Iₛ'],['Iₛ','25 000 × 800 ÷ 400 000'],['','<b>50 A</b>']],end=''),
 mistakes=[m('The current goes through the iron core to the secondary coil.','Only the <b>magnetic field</b> goes through the core. It induces a voltage across the secondary coil.','IG-PH-2P-2311-Q4b'),
 m('A transformer can change a constant d.c. voltage.','A constant current gives a <b>constant</b> field, so no voltage is induced. It needs a.c.','IG-PH-2P-2306-Q6b'),
 m('Vₚ ÷ Vₛ = turns ratio','Write out the turns: Vₚ ÷ Vₛ = <b>Nₚ ÷ Nₛ</b>.','IG-PH-2P-2011-Q8b'),
 m('“High voltage wastes less energy”, and nothing more.','Give the reason: the <b>current is lower</b>, so the cables <b>heat up less</b>.','IG-PH-2P-2406-R-Q4b'),
 m('“Change the number of turns to get a larger output current”, and nothing more.','Say which coil: <b>more</b> turns on the <b>primary</b>, or <b>fewer</b> on the secondary.','IG-PH-2P-2111-Q6biv')]))
write(6,'Magnetism',S,'magnetism',20)
