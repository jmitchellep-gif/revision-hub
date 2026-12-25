/* Radioactivity: the words of the topic notes, the flashcards, "Write what you remember" and the half-life calculations, for learn.js.
   Section n of the notes belongs to star number n of `ready`, counting from 0. Definitions use the wording in data/definitions.json. */
{
const nu=(a,z,x)=>`<span class="l-nu"><span><i>${a}</i><i>${z}</i></span>${x}</span>`;
/* one kind of decay: its name, its equation (before, after, what is given out) and what happens in the nucleus */
const decay=(name,a,b,out,why)=>`<span class="l-er"><b>${name}</b><span class="l-ee"><span>${nu(...a)}</span><span>→</span><span>${nu(...b)}</span><span>+</span><span>${nu(...out)}</span></span><span>${why}</span></span>`;
/* the words of each section */
const NOTES=[
['An atom has a tiny nucleus of protons and neutrons, with electrons around it. A neutral atom has the same number of electrons as protons.',
 '<b>Atomic number</b> (proton number) is the number of protons. It decides which element the atom is.',
 '<b>Mass number</b> (nucleon number) is the number of protons plus neutrons.',
 '<b>Isotopes</b> of an element have the same number of protons but a different number of neutrons. Carbon-12 has 6 neutrons and carbon-14 has 8, because 14 − 6 = 8.',
 `A <b>symbol</b> has the mass number at the top and the atomic number at the bottom.<span class="l-line">${nu(14,6,'C')}</span>`],
['Unstable nuclei give out ionising radiation: it removes electrons from atoms, turning them into ions. Some nuclei give out neutrons.',
 'Decay is <b>random</b>: it is not possible to know when a nucleus will decay.',
 '<b>Alpha</b> is 2 protons and 2 neutrons, the same as a helium nucleus. It is the most ionising of the three, so it loses its energy quickly. A sheet of paper, skin or a few cm of air stops it.',
 '<b>Beta</b> is a fast-moving electron from the nucleus. It is moderately ionising. A few mm of aluminium stops it.',
 '<b>Gamma</b> is a high-frequency electromagnetic wave. It is the least ionising and very penetrating. Thick lead or concrete reduces it, but does not stop it all.',
 '<b>To find the type</b>, measure the count rate with no absorber, then with paper, aluminium and lead in turn.',
 'A <b>Geiger-Müller tube</b> or <b>photographic film</b> detects ionising radiation. Film goes darker.',
 '<b>Background radiation</b> is around us all the time. It comes from radon gas, rocks and buildings, food and drink, cosmic rays from space, and medical uses such as X‑rays.',
 'To <b>correct</b> for it, measure the count rate with no source there, then subtract it from every reading.'],
['The <b>mass number</b> (top) counts protons and neutrons. The <b>atomic number</b> (bottom) counts protons only. In a <b>balanced</b> equation, the top numbers have the same total on both sides of the arrow, and so do the bottom numbers.',
 decay('Alpha',[226,88,'Ra'],[222,86,'Rn'],[4,2,'α'],'The nucleus loses 2 protons and 2 neutrons. That is 4 particles, so the mass number decreases by 4. Only 2 of them are protons, so the atomic number decreases by 2.'),
 decay('Beta',[14,6,'C'],[14,7,'N'],[0,'−1','β'],'A neutron turns into a proton and an electron. The electron leaves as the beta particle: 0 protons and neutrons, charge −1. The nucleus has 1 fewer neutron and 1 more proton, so the mass number stays the same and the atomic number increases by 1.'),
 decay('Gamma',[99,43,'Tc'],[99,43,'Tc'],[0,0,'γ'],'The nucleus gives out energy as a wave. It loses no protons and no neutrons, so both numbers stay the same.'),
 decay('Neutron',[13,4,'Be'],[12,4,'Be'],[1,0,'n'],'The nucleus loses 1 neutron, so the mass number decreases by 1. It loses no protons, so the atomic number stays the same.')],
['<b>Activity</b> is the number of nuclei that decay each second, in becquerels (Bq). It falls as time goes on.',
 '<b>Half-life</b> is the time taken for the activity of a sample to halve. Each isotope has its own half-life, and it stays the same. If it is 5 minutes, the activity falls from 640 Bq to 320 Bq in 5 minutes.',
 'Decay is <b>random</b>: it is not possible to know when a nucleus will decay.'],
['<b>Uses:</b> gamma tracers show what is happening inside the body. Gamma also kills cancer cells, and sterilises food and medical equipment. Beta checks the thickness of paper. The carbon-14 left in old wood or bone shows its age.',
 '<b>Irradiation</b> is being exposed to a source outside you. It stops when you move away, and it does not make you radioactive.',
 '<b>Contamination</b> is getting radioactive material on or in something. If it is on or in you, you keep being exposed.',
 '<b>Dangers:</b> radiation can damage cells and cause mutations, which can lead to cancer. Alpha is the most dangerous inside the body. Keep the time short, keep your distance and use shielding.',
 '<b>Waste</b> can stay radioactive for thousands of years, so it is sealed, shielded and stored securely.'],
['A uranium-235 nucleus <b>absorbs</b> a neutron, becomes unstable and <b>splits</b>.',
 'It makes two smaller <b>daughter nuclei</b>, which are radioactive, and two or three neutrons.',
 'It releases <b>energy</b>, mostly as kinetic energy of the fission products. Nuclear power stations use fission.',
 'Three nuclear processes release energy: <b>radioactive decay</b>, <b>fission</b> and <b>fusion</b>.'],
['In a <b>chain reaction</b>, the neutrons from one fission are absorbed by other uranium-235 nuclei. Those nuclei split too, and release more neutrons.',
 '<b>Fuel rods</b> contain the uranium-235. <b>Control rods</b> absorb neutrons. Lowering them further in slows the reaction down.',
 'The <b>moderator</b>, often water or graphite, slows the neutrons so uranium-235 absorbs them more easily.',
 '<b>Shielding</b>, such as thick concrete, absorbs the gamma rays and neutrons that escape from the reactor.'],
['Small nuclei <b>join</b> to make a larger nucleus. A little mass is lost, and energy is released. This is how stars get their energy: hydrogen nuclei join to make helium.',
 '<b>Fission</b> is different: a large nucleus splits into two smaller nuclei.',
 'Nuclei are positive, so they <b>repel</b> each other.',
 'A very <b>high temperature</b> makes them move fast enough to get close and fuse. A very <b>high pressure</b> makes them collide more often.']];
/* the map: each section's name, then its facts */
const MAP=[['Atoms and isotopes',['atomic number','protons in the nucleus'],['mass number','protons + neutrons'],['isotopes','same number of protons, different number of neutrons']],
['Alpha, beta, gamma and detection',['alpha','2 protons, 2 neutrons; stopped by paper'],['beta','fast electron; stopped by aluminium'],['gamma','electromagnetic wave; reduced by lead'],['detectors','Geiger-Müller tube, film'],['background','radon, rocks, food, cosmic rays'],['corrected count','reading − background']],
['Nuclear equations',['alpha','mass number&nbsp;−4, atomic&nbsp;number&nbsp;−2'],['beta','a neutron turns into a proton, atomic&nbsp;number&nbsp;+1'],['gamma','both numbers stay the same'],['neutron','mass number&nbsp;−1']],
['Activity and half-life',['activity','decays per second, in Bq'],['half-life','time for the activity to halve'],['random','can’t know when a nucleus will decay']],
['Uses and dangers',['uses','tracers, sterilising, thickness gauges'],['irradiation','from outside; stops if you leave'],['contamination','source is on or in something'],['dangers','damaged cells, mutations, cancer']],
['Fission',['start','uranium-235 absorbs a neutron'],['splits into','two nuclei, and 2 or 3 neutrons'],['releases','energy, as the products move fast']],
['Chain reactions and reactors',['chain reaction','neutrons split more nuclei'],['control rods','absorb neutrons'],['moderator','slows the neutrons down']],
['Fusion',['joins','small nuclei into a larger one'],['energy from','a small loss of mass'],['needs','very high temperature and pressure']]];
/* the points in each section: group, point, and the words of the notes it comes from */
const PTS=[
[['Atom','A tiny nucleus of protons and neutrons','a tiny nucleus of protons and neutrons'],['Atom','Electrons around the nucleus','with electrons around it'],['Atom','Neutral: the same number of electrons as protons','has the same number of electrons as protons'],
 ['Numbers','Atomic number: the number of protons','is the number of protons'],['Numbers','Mass number: protons plus neutrons','is the number of protons plus neutrons'],
 ['Numbers','Symbol: mass number at the top, atomic number at the bottom','has the mass number at the top and the atomic number at the bottom'],
 ['Isotopes','The same number of protons','have the same number of protons'],['Isotopes','A different number of neutrons','a different number of neutrons']],
[['Alpha','2 protons and 2 neutrons (a helium nucleus)','2 protons and 2 neutrons, the same as a helium nucleus'],['Alpha','The most ionising of the three','the most ionising of the three'],['Alpha','Stopped by paper, skin or a few cm of air','A sheet of paper, skin or a few cm of air stops it'],
 ['Beta','A fast-moving electron from the nucleus','a fast-moving electron from the nucleus'],['Beta','Moderately ionising','moderately ionising'],['Beta','Stopped by a few mm of aluminium','A few mm of aluminium stops it'],
 ['Gamma','A high-frequency electromagnetic wave','a high-frequency electromagnetic wave'],['Gamma','The least ionising of the three','the least ionising'],['Gamma','Very penetrating: thick lead or concrete reduces it','very penetrating. Thick lead or concrete reduces it'],
 ['Practical','Count with nothing, then paper, aluminium and lead','measure the count rate with no absorber, then with paper, aluminium and lead in turn'],['Decay','Random: you can’t know when a nucleus will decay','it is not possible to know when a nucleus will decay'],
 ['Detectors','Geiger-Müller tube','<b>Geiger-Müller tube</b>'],['Detectors','Photographic film','<b>photographic film</b>'],
 ['Background','It is around us all the time','is around us all the time'],['Background','From radon gas, rocks and buildings','radon gas, rocks and buildings'],['Background','From cosmic rays from space','cosmic rays from space'],
 ['Correcting','Measure the count rate with no source','measure the count rate with no source there'],['Correcting','Subtract it from every reading','subtract it from every reading']],
[['Balanced','Mass numbers and atomic numbers: same total on both sides','the top numbers have the same total on both sides of the arrow, and so do the bottom numbers'],
 ['Alpha','Mass number decreases by 4','the mass number decreases by 4'],['Alpha','Atomic number decreases by 2','the atomic number decreases by 2'],
 ['Beta','A neutron turns into a proton and an electron','A neutron turns into a proton and an electron'],['Beta','Mass number stays the same','the mass number stays the same'],['Beta','Atomic number increases by 1','the atomic number increases by 1'],
 ['Gamma','Both numbers stay the same','both numbers stay the same'],
 ['Neutron','Mass number decreases by 1','the mass number decreases by 1'],['Neutron','Atomic number stays the same','the atomic number stays the same']],
[['Activity','The number of nuclei that decay each second','the number of nuclei that decay each second'],['Activity','Measured in becquerels (Bq)','in becquerels (Bq)'],['Activity','Falls as time goes on','It falls as time goes on'],
 ['Half-life','The time taken for the activity to halve','the time taken for the activity of a sample to halve'],['Half-life','Each isotope has its own, and it stays the same','Each isotope has its own half-life, and it stays the same'],
 ['Decay','Random: you can’t know when a nucleus will decay','it is not possible to know when a nucleus will decay']],
[['Uses','Gamma tracers show what is happening in the body','gamma tracers show what is happening inside the body'],['Uses','Gamma kills cancer cells and sterilises equipment','kills cancer cells, and sterilises food and medical equipment'],['Uses','Beta checks the thickness of paper','Beta checks the thickness of paper'],['Uses','Carbon-14 shows the age of old wood or bone','The carbon-14 left in old wood or bone shows its age'],
 ['Exposure','Irradiation: the source is outside you','being exposed to a source outside you'],['Exposure','Contamination: radioactive material on or in something','getting radioactive material on or in something'],
 ['Dangers','Damages cells, and mutations can lead to cancer','radiation can damage cells and cause mutations, which can lead to cancer'],['Dangers','Alpha is the most dangerous inside the body','Alpha is the most dangerous inside the body'],['Dangers','Short time, long distance, shielding','Keep the time short, keep your distance and use shielding'],['Dangers','Waste is sealed, shielded and stored securely','it is sealed, shielded and stored securely']],
[['Start','A uranium-235 nucleus absorbs a neutron','A uranium-235 nucleus <b>absorbs</b> a neutron'],['Start','It becomes unstable and splits','becomes unstable and <b>splits</b>'],
 ['Products','Two smaller daughter nuclei','two smaller <b>daughter nuclei</b>'],['Products','They are radioactive','which are radioactive'],['Products','Two or three neutrons','two or three neutrons'],
 ['Energy','Mostly kinetic energy of the fission products','mostly as kinetic energy of the fission products'],['Energy','Nuclear power stations use fission','Nuclear power stations use fission'],['Energy','Decay, fission and fusion all release energy','<b>radioactive decay</b>, <b>fission</b> and <b>fusion</b>']],
[['Reaction','Other uranium-235 nuclei absorb the neutrons','the neutrons from one fission are absorbed by other uranium-235 nuclei'],['Reaction','They split too, and release more neutrons','Those nuclei split too, and release more neutrons'],
 ['Reactor','Fuel rods contain uranium-235','<b>Fuel rods</b> contain the uranium-235'],['Reactor','Control rods absorb neutrons','<b>Control rods</b> absorb neutrons'],['Reactor','The moderator slows the neutrons','slows the neutrons'],['Reactor','Shielding absorbs gamma rays and neutrons that escape','absorbs the gamma rays and neutrons that escape from the reactor']],
[['Joining','Small nuclei join to make a larger one','Small nuclei <b>join</b> to make a larger nucleus'],['Joining','A little mass is lost, and energy is released','A little mass is lost, and energy is released'],['Joining','It is how stars get their energy','This is how stars get their energy'],
 ['Joining','Fission is different: a large nucleus splits','a large nucleus splits into two smaller nuclei'],
 ['Needs','Nuclei are positive, so they repel','Nuclei are positive, so they <b>repel</b> each other'],['Needs','High temperature: fast enough to get close','makes them move fast enough to get close and fuse'],['Needs','High pressure: more collisions','makes them collide more often']]];
/* section, question, answer, what doesn't score. The definitions in notes/radioactivity.js are added to these, except the two that one card already compares (`together`) */
const CARDS=[
 [1,'What reduces the intensity of gamma rays?','Thick lead, or several metres of concrete.'],
  [1,'How do you find the corrected count rate?','Subtract the background count rate from the reading.','','a reading of 50 counts per minute with a background of 20 gives 30 counts per minute'],
  [1,'Give two ways to detect ionising radiation.','Photographic film and a Geiger–Müller tube.'],
  [2,'A nucleus gives out an alpha particle. What happens to its atomic number and its mass number?','The atomic number decreases by 2. The mass number decreases by 4.','','radium-226 (atomic number 88) becomes radon-222 (atomic number 86)'],
  [2,'A nucleus gives out a beta particle. What happens to its atomic number and its mass number?','The atomic number increases by 1. The mass number stays the same.','','Because a neutron turns into a proton and an electron, and the electron leaves the nucleus.'],
  [2,'A nucleus gives out gamma radiation. What happens to its atomic number and its mass number?','Both stay the same.','','Because gamma is a wave: it has no mass and no charge.'],
  [2,'A nucleus gives out a neutron. What happens to its atomic number and its mass number?','The atomic number stays the same. The mass number decreases by 1.'],
  [4,'Give two uses of radioactivity.','Any two of: medical tracers, sterilising equipment, treating cancer, measuring thickness.'],
  [4,'Give two ways ionising radiation can harm living things.','It can damage or kill cells, and it can cause mutations that lead to cancer.'],
  [5,'What starts the fission of a uranium-235 nucleus?','It absorbs a neutron.'],
  [7,'Why does fusion need a very high temperature?','The nuclei are positive, so they repel. They must move very fast to get close enough to join.'],
  [7,'Where does the energy released in fusion come from?','A small loss of mass.'],
  [0,'What are isotopes?','Atoms with the same number of protons but a different number of neutrons.','“The same element”, with nothing about neutrons'],
 [1,'What is an alpha particle?','2 protons and 2 neutrons, the same as a helium nucleus.'],
 [1,'What is a beta particle?','A fast-moving electron from the nucleus.'],
 [1,'What is gamma radiation?','A high-frequency electromagnetic wave.'],
 [1,'What stops alpha particles?','Paper, skin or a few cm of air.'],
 [1,'What stops beta particles?','A few mm of aluminium.'],
 [1,'Which is the most ionising: alpha, beta or gamma?','Alpha is the most ionising, then beta, then gamma.'],
 [1,'What is ionising radiation?','Radiation that removes electrons from atoms (or molecules), turning them into ions.','Saying that it adds electrons'],
 [3,'What does half-life mean?','The time taken for the activity of a sample to halve.','“Half the time”'],
 [3,'What fraction of the activity is left after two half-lives?','A quarter. It halves, then halves again.'],
 [3,'Radioactive decay is random. What does that mean?','It is not possible to know when a nucleus will decay.','“It decays at different speeds”'],
 [4,'What is the difference between irradiation and contamination?','Irradiation is being exposed to radiation from a source. Contamination is getting radioactive material on or in something.','Saying that an irradiated object becomes radioactive'],
 [5,'What is nuclear fission?','A large nucleus splitting into two smaller (daughter) nuclei, releasing neutrons and energy.'],
 [6,'What do the moderator and the control rods do?','The moderator slows neutrons down. The control rods absorb neutrons.','“The control rods slow the neutrons down”']];
/* section, name, question, marking points */
const LONG=[
 [1,'Showing a source is gamma','A source gives out only gamma radiation. Describe an experiment to show this, with one safety precaution. (5 marks)',['Measure the background count rate with no source, and subtract it','Measure the count rate with the source, using a Geiger-Müller tube and counter','Paper and then aluminium make almost no difference to the count rate','Thick lead reduces the count rate a lot','Safety: hold the source with tongs, or keep it in a lead-lined box']],
 [4,'Storing nuclear waste','Some nuclear waste has a very long half-life. Discuss how it should be disposed of safely. (5 marks)',['Seal it in strong containers','The containers must not rust or corrode, because the waste stays radioactive for thousands of years','Store it deep underground, where rock absorbs the radiation','Keep it away from water, so it can’t leak into the water supply','Keep the site secure, so people stay away']],
 [6,'Chain reaction','Describe how a chain reaction happens in a nuclear reactor. (3 marks)',['A uranium-235 nucleus absorbs a neutron','The nucleus splits and releases more neutrons','Those neutrons are absorbed by other uranium-235 nuclei, which split too']]];
/* half-life calculations: activity at the start, half-life (or the lower activity), time, unit. First each skill's worked example, then the rest */
const EXS=[[800,6,18,'hours'],[800,6,18,'hours'],[800,100,18,'hours'],[80,3,12,'minutes']];
const POOL=[
 [[640,5,20,'hours'],[480,3,9,'hours'],[880,2,6,'days'],[960,9,27,'days'],[1280,5,20,'hours'],[1200,3,9,'days'],[720,4,12,'hours']],
 [[1600,5,15,'days'],[720,4,12,'hours'],[480,6,24,'hours'],[960,8,24,'minutes'],[400,3,9,'days'],[1280,2,10,'hours'],[1200,7,21,'days']],
 [[1200,150,45,'minutes'],[640,40,24,'hours'],[2000,250,30,'days'],[560,140,16,'hours'],[960,60,20,'days'],[1600,200,36,'minutes'],[480,120,14,'days']],
 [[400,5,20,'days'],[60,15,60,'s'],[200,2,8,'hours'],[120,10,40,'minutes'],[80,6,24,'days'],[400,3,12,'hours']]];

/* nuclear equations: name, symbol, mass number, atomic number, new symbol (and, for a chain, its mass and atomic numbers). All are real decays */
const DECAYS=[
 [['Uranium','U',238,92,'Th'],['Polonium','Po',210,84,'Pb'],['Americium','Am',241,95,'Np'],['Radon','Rn',222,86,'Po'],['Thorium','Th',232,90,'Ra'],['Plutonium','Pu',239,94,'U']],
 [['Strontium','Sr',90,38,'Y'],['Iodine','I',131,53,'Xe'],['Caesium','Cs',137,55,'Ba'],['Cobalt','Co',60,27,'Ni'],['Sodium','Na',24,11,'Mg'],['Phosphorus','P',32,15,'S']],
 [['Barium','Ba',137,56,'Ba'],['Nickel','Ni',60,28,'Ni'],['Magnesium','Mg',24,12,'Mg'],['Xenon','Xe',131,54,'Xe']],
 [['Lithium','Li',10,3,'Li'],['Oxygen','O',25,8,'O'],['Helium','He',7,2,'He'],['Boron','B',16,5,'B'],['Helium','He',5,2,'He']],
 [['Uranium','U',238,92,'Rn',222,86],['Thorium','Th',232,90,'Pb',208,82],['Uranium','U',235,92,'Ac',227,89],['Radium','Ra',226,88,'Bi',210,83],['Radium','Ra',226,88,'Pb',206,82],['Thorium','Th',232,90,'Bi',212,83]]];
const FIRST=[['Radium','Ra',226,88,'Rn'],['Carbon','C',14,6,'N'],['Technetium','Tc',99,43,'Tc'],['Beryllium','Be',13,4,'Be']];
(window.COSMOS_NOTES=window.COSMOS_NOTES||{})[7]={art:'img/nucleus.webp',left:4,thirds:[0,2,5],ready:['S51','S52','S53','S55','S56','S57','S58','S59'],calc:{S53:'equations',S55:'halflife'},lab:'radioactivity-lab.html',sims:{S53:['equation','Decay'],S55:['decay','Half-life']},notes:NOTES,map:MAP,points:PTS,cards:CARDS,together:['irradiation','contamination'],long:LONG,beside:{},sums:{halflife:{examples:EXS,pool:POOL},equations:{examples:FIRST,pool:DECAYS}}};
}
