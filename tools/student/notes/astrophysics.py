"""Builds the Astrophysics notes data file from the words below and the diagrams in astrophysics_draw.py."""
from kit import *
from astrophysics_draw import D
def dia(after,k,label): return dict(after=after,svg=D[k],alt=alt(D[k]),label=label)
S=[]
P='4PH1'
S.append(dict(star='S60',definitions=[
 d('galaxy','Galaxy','What is a galaxy?','A large collection of *billions of stars*, held together by gravitational force.||our galaxy, the Milky Way'),
 d('universe','Universe','What is the universe?','A large collection of *billions of galaxies*, with the space between them. It is everything that exists.')],
 formulas=[],
 notes=[n('8.2','From smallest to largest: planet, star, Solar System, galaxy, universe. Our <b>Solar System</b> is the Sun and everything that orbits it. It is in a galaxy called the <b>Milky Way</b>.')],
 diagrams=[],
 mistakes=[m('Billions of stars together make a universe.','They make a <b>galaxy</b>. The universe is billions of galaxies.','IG-PH-1P-1906-R-Q1b'),
 m('The galaxy that contains the Sun is called the Solar System.','The galaxy is the <b>Milky Way</b>. The Solar System is the Sun and the objects that orbit it.','IG-PH-1P-2506-Q2bi')]))
S.append(dict(star='S61',definitions=[],
 formulas=[f('W = m × g','W weight, m mass')],
 notes=[n('8.3','Gravitational field strength, g, is the force on each kilogram at the surface. It depends on the planet itself. If two planets have the <b>same radius</b>, the one with the larger mass pulls harder, so its g is larger. If they have the <b>same mass</b>, the one with the larger radius has a smaller g, because its surface is further from its centre.'),
 n('8.1 8.3','On Earth g is about 10 N/kg, and on the Moon it is about 1.6 N/kg, because the Moon has a much smaller mass. An astronaut has the <b>same mass</b> in both places, but <b>less weight</b> on the Moon. Weight is in N and mass is in kg. An object that falls freely on the Moon accelerates at 1.6 m/s².')],
 diagrams=[],
 mistakes=[m('“The Earth is bigger than the Moon”, as the reason g is larger on Earth.','Say what is larger: the Earth has a larger <b>mass</b>.','IG-PH-1P-2206-R-Q1d'),
 m('A planet far from the Sun has a small g because it is far from the Sun.','g at the surface depends on the planet’s own <b>mass</b> and <b>radius</b>.','IG-PH-1P-2206-Q4b'),
 m('The unit of gravitational field strength is N.','It is <b>N/kg</b>.','IG-PH-1P-2311-Q1b')]))
S.append(dict(star='S62',definitions=[
 d('year','Year','What is one year?','The time taken for the Earth to *orbit the Sun* once, about 365 days.'),
 d('day','Day','What is one day?','The time taken for the Earth to *rotate once* on its axis, about 24 hours.')],
 formulas=[],
 notes=[n('8.4','An object in orbit keeps changing direction, so it needs a force towards the centre. That force is <b>gravitational force</b>. The star pulls its planets and comets. A planet pulls its moons and its artificial satellites.'),
 n('8.5',table(['Object','Orbits','Shape of orbit','Speed'],[['Planet','a star','almost circular','almost constant'],['Moon','a planet','almost circular','almost constant'],['Comet','a star','a long ellipse','changes']])),
 n('8.5','The Sun is near <b>one end</b> of a comet’s orbit. As the comet falls towards the Sun, its gravitational store decreases and its kinetic store increases. So it moves <b>fastest when it is closest</b> to the Sun.')],
 diagrams=[dia(0,'pull','The force that keeps a planet in orbit'),dia(2,'comet','The orbit of a comet')],
 mistakes=[m('Gravitational field strength keeps the Moon in orbit.','Name the force: <b>gravitational force</b>.','IG-PH-1P-2406-Q1aii'),
 m('The force on a star in a circular orbit points the way it is moving.','It points to the <b>centre</b> of the orbit.','IG-PH-1P-2311-Q8a'),
 m('Drawing the star at the centre of a comet’s orbit.','Draw the star near <b>one end</b> of the ellipse.','IG-PH-1P-2411-Q1a'),
 m('“A comet’s orbit is an ellipse”, as the difference from a planet’s orbit.','Compare both: a comet’s orbit is a long ellipse, <b>but a planet’s is almost circular</b>.','IG-PH-1P-2406-Q1b')]))
S.append(dict(star='S63',definitions=[
 d('orbitalradius','Orbital radius','What is orbital radius?','The distance from the *centre* of the orbit to the object that is moving round it. For a planet, it is the distance from the centre of the Sun.'),
 d('timeperiodorbit','Time period of an orbit','What is the time period of an orbit?','The time taken for an object to make *one complete orbit*.||one year for the Earth going round the Sun')],
 formulas=[f('v = (2 × π × r) ÷ T','v speed, r radius, T time period')],
 notes=[n('8.6','Speed is distance ÷ time. In one orbit, the distance is the circumference of the circle, 2 × π × r. The time is T, the time period.'),
 n('8.1 8.6','Change the time to <b>seconds</b>. With r in metres the speed is in m/s, and with r in kilometres it is in km/s.'),
 n('8.6','The radius is measured from the <b>centre</b> of the planet or star. For a satellite, r\u00a0=\u00a0Earth’s\u00a0radius\u00a0+\u00a0height.'),
 n('8.6','To find the others, rearrange: T = (2 × π × r) ÷ v, and r = (v × T) ÷ (2 × π). Planets further from the Sun move <b>more slowly</b>.')],
 diagrams=[],
 example=dict(spec=['8.6'],ask='The Moon orbits the Earth once every 27 days. The radius of its orbit is 380 000 km. Calculate its orbital speed in km/s.',lines=[['T','27 × 24 × 60 × 60'],['','2 332 800 s'],['v','(2 × π × r) ÷ T'],['','(2 × π × 380 000) ÷ 2 332 800'],['','<b>1.0 km/s</b>']],end=''),
 mistakes=[m('Putting the time in days or hours into the formula.','Change it to seconds first. One day is 24 × 60 × 60 s.','IG-PH-1P-2101-R-Q3c'),
 m('Giving the orbital radius as the height of a satellite.','<b>Subtract</b> the radius of the Earth.','IG-PH-1P-2011-Q11bi'),
 m('Using the diameter of the orbit as r.','<b>Halve</b> the diameter first.','IG-PH-2P-2306-Q3ci')]))
S.append(dict(star='S64',definitions=[],formulas=[],
 notes=[n('8.7 8.8','A star’s colour depends on its <b>surface temperature</b>, so colour can be used to classify stars. Red stars are the coolest and blue stars are the hottest. The Sun is a yellow star, so it is in between.')],
 diagrams=[dia(0,'colours','Colour and surface temperature')],
 mistakes=[m('Red stars are hot and blue stars are cold.','It is the other way round: red is the <b>coolest</b> and blue is the <b>hottest</b>.','IG-PH-1P-2506-Q2bii'),
 m('A blue-white star is hotter than a blue star.','Blue is at the hot end, so the <b>blue</b> star is hotter.','IG-PH-1P-2201-R-Q6ai')]))
S.append(dict(star='S65',definitions=[
 d('nebula','Nebula','What is a nebula?','A large cloud of *gas and dust* in space. Stars form when gravitational force pulls the gas and dust together.')],
 formulas=[],
 notes=[n('8.9 8.10','Gravitational force pulls the gas in a <b>nebula</b> together. Its gravitational store decreases and its thermal store increases, so it becomes a hot <b>protostar</b>. When the core is hot enough, hydrogen nuclei fuse into helium and it is a <b>main sequence</b> star.'),
 n('8.9 8.10','When the hydrogen in the core runs out, fusion there stops. The core <b>contracts</b> and its temperature increases, until fusion of <b>helium</b> into heavier elements starts. The outer layers <b>expand and cool</b>. What happens next depends on the star’s <b>mass</b>.'),
 n('8.9','<b>Mass similar to the Sun:</b> it becomes a <b>red giant</b>. Its surface is cooler, but it is much larger, so it is brighter. When helium fusion ends, the outer layers drift away and leave a small, hot <b>white dwarf</b>, which cools slowly.'),
 n('8.10','<b>Mass much larger than the Sun:</b> it becomes a <b>red supergiant</b>, where fusion makes even heavier elements. When this fusion stops, the core collapses suddenly and the star explodes as a <b>supernova</b>. This leaves a <b>neutron star</b> or, for the most massive stars, a <b>black hole</b>.')],
 diagrams=[dia(3,'life','What happens to a star')],
 mistakes=[m('The Sun will end as a supernova.','It will become a <b>red giant</b>, then a <b>white dwarf</b>.','IG-PH-1P-2011-Q3a'),
 m('The next stage depends on the size of the star.','It depends on its <b>mass</b>, compared with the Sun.','IG-PH-1P-2406-Q4b'),
 m('When hydrogen fusion stops, the core expands.','The core <b>contracts</b>. The outer layers expand.','IG-PH-1P-2101-Q1'),
 m('A very massive star ends as a white dwarf.','After the supernova it is a <b>neutron star</b> or a <b>black hole</b>.','IG-PH-1P-2001-R-Q4')]))
S.append(dict(star='S80',only=P,definitions=[
 d('absmag','Absolute magnitude','What is absolute magnitude?','A measure of the brightness of a star at a *standard distance*, so that stars at different distances can be compared fairly.','“How bright the star looks from Earth”',P)],
 formulas=[],
 notes=[n('8.11P','A star can look bright because it is close to us. To compare stars fairly, we use the brightness each one would have at the <b>same distance</b>. The scale runs backwards: the <b>lower</b> or more negative the number, the <b>brighter</b> the star.'),
 n('8.12P','The Hertzsprung-Russell (HR) diagram plots absolute magnitude against surface temperature. Temperature increases to the <b>left</b>, and brightness increases <b>upwards</b>.'),
 n('8.12P','Most stars are on the <b>main sequence</b>, from hot and bright to cool and dim. <b>Red giants</b> are cool but bright, because they are large. <b>White dwarfs</b> are hot but dim, because they are small.')],
 diagrams=[dia(2,'hr','The HR diagram')],
 mistakes=[m('“How bright a star is”, and nothing more.','Add “at a <b>standard distance</b>”.','IG-PH-2P-2001-Q6a'),
 m('A star with a more negative absolute magnitude is dimmer.','It is <b>brighter</b>.','IG-PH-2P-1906-R-Q4'),
 m('Two stars with the same absolute magnitude always look equally bright.','The <b>nearer</b> one looks brighter.','IG-PH-2P-2411-Q4civ'),
 m('Labelling a region of the HR diagram “supernova” or “black hole”.','The regions are the main sequence, red giants, supergiants and white dwarfs.','IG-PH-2P-2406-Q1a')]))
S.append(dict(star='S81',only=P,definitions=[
 d('redshift','Red-shift','What is red-shift?','An *increase* in the *wavelength* of light because its source is moving away from the observer.||light from distant galaxies',None,P)],
 formulas=[f('Δλ ÷ λ₀ = v ÷ c','v speed of galaxy, c speed of light')],
 notes=[n('8.15P','When a wave source moves away from you, each wave has further to travel than the last, so the waves are stretched. The <b>wavelength increases</b> and the <b>frequency decreases</b>. When it moves towards you, the wavelength decreases and the frequency increases.'),
 n('8.16P','λ₀ is the <b>reference wavelength</b>, measured from a source on Earth. Δλ is the change: the observed wavelength minus the reference wavelength. The speed of light is 3.0 × 10⁸ m/s.'),
 n('8.17P','Starlight has dark lines at certain wavelengths. In light from most galaxies, these lines are moved towards red, so the galaxies are moving away. The <b>further</b> away a galaxy is, the <b>greater</b> its red-shift, so the <b>faster</b> it is moving.')],
 diagrams=[dia(0,'doppler','Waves from a moving source'),dia(2,'shift','Dark lines moved towards red')],
 example=dict(spec=['8.16P'],ask='Hydrogen on Earth emits light of wavelength 650 nm. In light from a galaxy it is 663 nm. Calculate the speed of the galaxy.',lines=[['Δλ','663 − 650'],['','13 nm'],['Δλ ÷ λ₀','v ÷ c'],['13 ÷ 650','v ÷ (3.0 × 10⁸)'],['v','(13 ÷ 650) × 3.0 × 10⁸'],['','<b>6.0 × 10⁶ m/s</b>']],end=''),
 mistakes=[m('Red-shift means that a galaxy is further away.','It means the galaxy is <b>moving</b> away, so the wavelength increases.','IG-PH-2P-2301-R-Q8a'),
 m('Dividing by the observed wavelength.','Divide by the <b>reference</b> wavelength, λ₀.','IG-PH-2P-2306-Q7bii'),
 m('Giving Δλ as the wavelength that is observed.','<b>Add</b> it to the reference wavelength.','IG-PH-2P-2201-Q8aii')]))
S.append(dict(star='S82',only=P,definitions=[
 d('cmb','Cosmic microwave background (CMB)','What is the cosmic microwave background?','Microwave radiation that reaches us from *all directions* in space. It was released when the universe was young and hot, and is evidence for the Big Bang.',None,P)],
 formulas=[],
 notes=[n('8.13P','The Big Bang theory says that the universe began about 14 billion years ago as a very small, <b>hot, dense</b> point. It has been <b>expanding</b> and <b>cooling</b> ever since.'),
 n('8.14P 8.18P','<b>Evidence 1: red-shift.</b> Light from most galaxies is red-shifted, so they are moving away. The further galaxies have a <b>greater red-shift</b>, so they are moving faster. This shows that the galaxies are all moving away from each other and the universe is <b>expanding</b>. Going back in time, everything was closer together, so it all began at a <b>single point</b>.'),
 n('8.14P','<b>Evidence 2: CMB.</b> The radiation is the same in <b>all directions</b>, so all parts of the universe were once close together. It started with a very short wavelength, when the universe was hot. As the universe expanded, the wavelength was <b>stretched</b> to microwaves.')],
 diagrams=[dia(1,'away','Speed increases with distance')],
 mistakes=[m('“Red-shift and background radiation”, and nothing more.','Say red-shift <b>of galaxies</b>, and <b>cosmic microwave</b> background radiation.','IG-PH-2P-1906-Q7a'),
 m('CMB is the background radiation from rocks and radon gas.','That is ionising radiation. CMB is <b>microwaves</b> left from the early universe.','IG-PH-2P-2206-Q6b'),
 m('“The universe has expanded since the Big Bang”, and nothing more.','It began as a <b>hot, dense</b> point, and it has also <b>cooled</b>.','IG-PH-2P-2011-R-Q8a'),
 m('“The galaxies are moving away from Earth”, and nothing more.','They are all moving away <b>from each other</b>, so the universe is expanding.','IG-PH-2P-2306-Q7biii')]))
write(8,'Astrophysics',S,'astrophysics',18)
