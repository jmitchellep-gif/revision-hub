/* Which lab section covers which star, for the topic pages (window.COSMOS_LAB_MAP). Loaded before topic-page.js.
   {topic slug: {file, name, stars: {star: [{sim, name, does, also}]}}}; sim = the section's id inside the lab.
   A star left out here shows "Under construction" for its lab. Radioactivity's topic page keeps its own list, with what each section does, in
   topic/radioactivity-stars.js; here it has only what the student website needs. */
/* Stars whose section's Check asks all ten of its questions about that one star (John, 24 Dec: each simulation test covers one star). The student website sends
   students to the simulation for these stars' checks; the others have a check of their own until their test is split. Add a star here when its test is ready. */
window.COSMOS_LAB_TESTS = ["S1", "S2", "S3", "S4", "S5", "S6", "S7", "S8", "S9", "S10", "S11", "S12", "S13", "S14", "S15", "S16", "S17", "S18", "S19", "S20", "S21", "S22", "S23", "S24", "S25", "S26", "S27", "S28", "S29", "S30", "S31", "S32", "S33", "S34", "S35", "S36", "S37", "S38", "S39", "S40", "S41", "S42", "S43", "S44", "S45", "S46", "S47", "S48", "S49", "S50", "S51", "S52", "S53", "S55", "S56", "S57", "S58", "S59", "S60", "S61", "S62", "S63", "S64", "S65", "S66", "S67", "S68", "S69", "S70", "S71", "S72", "S73", "S74", "S75", "S76", "S77", "S78", "S79", "S80", "S81", "S82"];
/* Learn for these stars is a lesson in the simulation (core/night.js): which of the simulation's Learn steps are on the star, counted from 0, and the names of steps written
   for it in core/night-steps.js. A star left out keeps its lesson on the student website. */
window.COSMOS_LAB_LESSONS = {
  S18: [0, "supply", 1, 2, 3, 4, "lamps", "explain", 8]
};
window.COSMOS_LAB_MAP = (function(){
  var L = {
    motion: "Motion graphs", push: "Resultant force", lift: "Lift-off", air: "Air resistance", fma: "F = ma", fall: "Coming home",
    orbit: "Orbit", stop: "Stopping distances", spring: "Springs", mom: "Momentum", moments: "Moments",
    iv: "Current and voltage", sp: "Series and parallel", ce: "Charge and energy", ts: "LDRs and thermistors",
    safe: "Mains safety", rub: "Charging by friction", chf: "Forces between charges", use: "Static: dangers and uses",
    wav: "Wave basics", weq: "Wave equations",
    dop: "Doppler, reflection and refraction", ray: "Light, sound and ray diagrams",
    rix: "Refraction and refractive index", tir: "Total internal reflection", ems: "The EM spectrum",
    emu: "Uses and dangers of EM waves", hea: "Sound and hearing", osc: "Oscilloscope traces",
    sto: "Energy stores and conservation", eff: "Efficiency and Sankey diagrams", con: "Conduction, convection and radiation", ins: "Radiation and insulation", wrk: "Work done", gpe: "GPE and KE", pow: "Power", gen: "Power stations",
    den: "Density", mea: "Measuring density", prs: "Pressure", flu: "Pressure in liquids and gases", chs: "Changes of state", shc: "Specific heat capacity", gmp: "Gas molecules and pressure", abz: "Absolute zero and the Kelvin scale", tms: "Temperature and molecular speed", gsl: "Gas laws",
    uni: "Galaxies and the universe", grv: "Gravity on other worlds", col: "Star colour and temperature", lif: "Life cycles of stars", mag: "Absolute magnitude and the HR diagram", red: "Red-shift", bbg: "The Big Bang",
    mgm: "Magnets and materials", mgf: "Magnetic field patterns", mgw: "Magnetic field of a current", mge: "Electromagnets and fields", mot: "The motor effect", idv: "Induced voltage", gtr: "Generators", tfm: "Transformers"};
  function s(sim, does, also){ return {sim: sim, name: L[sim], does: does, also: also || ""}; }
  function f(sim, does){ var x = s(sim, does); x.file = "forces-lab.html"; return x; }
  return {
    forces: {file: "forces-lab.html", name: "Forces Lab", stars: {
      S1: [s("push", "Push a crate from both sides and see how direction changes the resultant force.")],
      S2: [s("motion", "Time a car between two light gates and work out its average speed.")],
      S3: [s("motion", "Change the starting speed and acceleration and watch the distance–time graph draw itself.")],
      S4: [s("motion", "Set a starting speed and an acceleration, then check the final speed.")],
      S5: [s("motion", "Read acceleration from the gradient and distance from the area of a velocity–time graph.")],
      S6: [s("push", "Compare friction on ice, wood and carpet."), s("air", "Change the speed, shape and air and see the air resistance change.")],
      S7: [s("push", "Balance the forces on a crate, then unbalance them."), s("lift", "Set a rocket's thrust against its weight.")],
      S8: [s("fma", "Change the force and the mass and measure the acceleration."), s("lift", "See the acceleration grow as the fuel burns.")],
      S9: [s("fma", "Hang the same crate on different worlds and compare its weight.")],
      S10: [s("fall", "Fall with and without a parachute and find the terminal velocity.")],
      S11: [s("stop", "Change the speed, road and driver and compare thinking and braking distance.")],
      S12: [s("spring", "Load a spring, a rubber band and a copper wire and plot force against extension.")],
      S66: [s("mom", "Collide two gliders and compare the total momentum before and after.")],
      S67: [s("mom", "Crash a car with and without a crumple zone and compare the forces.")],
      S68: [s("mom", "See the pair of forces when two objects push apart.")],
      S69: [s("moments", "Balance a beam, then move a load along a bridge.")]
    }},
    electricity: {file: "electricity-lab.html", name: "Electricity Lab", stars: {
      S13: [s("ce", "Watch electrons move in a wire and plot charge against time.")],
      S14: [s("ce", "See how much energy each coulomb transfers at different voltages.")],
      S15: [s("iv", "Change the voltage and the resistance and see what happens to the current.")],
      S16: [s("iv", "Take readings for a resistor, a wire, a lamp and a diode and plot each graph.")],
      S17: [s("ts", "Change the light on an LDR and heat a thermistor, and plot how their resistance changes.")],
      S18: [s("sp", "Share a voltage between two resistors and find the total resistance.")],
      S19: [s("sp", "Add a branch, open a switch and see where the current goes.")],
      S20: [s("ce", "Change the voltage, current and time for a heater and compare the power and energy.")],
      S21: [s("safe", "Make the live wire touch the case and see what the earth wire, fuse and circuit breaker do.")],
      S70: [s("rub", "Rub plastic and metal rods, count the electrons and measure the charge.")],
      S71: [s("chf", "Bring charged objects together, then connect them to earth and watch the electrons.")],
      S72: [s("use", "Refuel an aircraft safely, steer ink drops and make a photocopy.")]
    }},
    waves: {file: "waves-lab.html", name: "Waves Lab", stars: {
      S22: [s("wav", "Send waves along a rope, a spring and a pond, and measure them.")],
      S23: [s("weq", "Change the frequency of ripples, sound and radio waves and plot the wavelength.")],
      S24: [s("dop", "Move a source of ripples, then reflect and refract water waves.")],
      S25: [s("ems", "Move through the spectrum, race waves from the Sun, and find what lies beyond the colours.")],
      S26: [s("emu", "Find the right wave for each job, then see the harm that each wave can do.")],
      S27: [s("ray", "Draw reflected and refracted rays, and time an echo.")],
      S28: [s("rix", "Measure angles in glass, water and a mystery block, and plot a graph to find the refractive index.")],
      S29: [s("tir", "Find critical angles, and send light along an optical fibre and through a prism.")],
      S73: [s("hea", "Find the limits of hearing, and measure the speed of sound in two ways.")],
      S74: [s("osc", "Change the pitch and loudness of a sound and measure its trace.")]
    }},
    energy: {file: "energy-lab.html", name: "Energy Lab", stars: {
      S30: [s("sto", "Drop a ball, launch a car and light a torch, and follow the energy from store to store.")],
      S31: [s("eff", "Compare devices, draw Sankey diagrams to scale and test a motor.")],
      S32: [s("con", "Time strips on four metal bars, move a heater in water and take the air away from a hot ball.")],
      S33: [s("ins", "Compare matt black and shiny silver, and keep a beaker of water hot.")],
      S34: [s("wrk", "Pull a crate, lift and carry a bag, and record the force needed on seven ramps.")],
      S35: [s("gpe", "Lift a load on the Earth and the Moon, speed up a car and race a cart down a track.")],
      S36: [s("pow", "Compare two lamps, measure a heater and race up the stairs.")],
      S75: [s("gen", "Follow the energy in seven power stations, then supply a town for a day.")]
    }},
    matter: {file: "matter-lab.html", name: "Matter Lab", stars: {
      S37: [s("den", "Weigh blocks of different metals, plot mass against volume and squash some air.")],
      S38: [s("mea", "Measure a block with a ruler, lower a stone into water and weigh a liquid.")],
      S39: [s("prs", "Stand a box on foam, push in a drawing pin and walk on snow.")],
      S40: [s("flu", "Turn and lower a sensor in a tank, plot pressure against depth and watch water leave a bottle.")],
      S41: [s("gmp", "Watch gas molecules push on the walls of a box, and balance the pressure on both sides of a lid.")],
      S42: [s("abz", "Cool a flask of gas, extend its graph to find absolute zero and read the Kelvin scale.")],
      S43: [s("tms", "Heat a gas, see the spread of molecular speeds and plot their kinetic energy.")],
      S44: [s("gsl", "Squash a gas in a syringe, heat a sealed can and calculate the new pressure.")],
      S76: [s("chs", "Melt ice, plot its temperature and watch the particles as liquids freeze and evaporate.")],
      S77: [s("shc", "Heat blocks of metal and water, and find how much energy each kilogram needs.")]
    }},
    magnetism: {file: "magnetism-lab.html", name: "Magnetism Lab", stars: {
      S45: [s("mgm", "Find out what a magnet attracts, prove which block is a magnet and magnetise two nails.")],
      S46: [s("mgf", "Plot field lines with a compass, use iron filings and make a uniform field.")],
      S47: [s("mgw", "Switch on a current and map the magnetic field round the wire.")],
      S78: [s("mge", "Build an electromagnet, compare the fields of coils and send a particle through a field.")],
      S48: [s("mot", "Predict the force on a wire, then run a motor and a loudspeaker.")],
      S49: [s("idv", "Push a magnet into a coil and find what changes the induced voltage.")],
      S50: [s("gtr", "Turn a generator and see how its voltage changes with time.")],
      S79: [s("tfm", "Change the turns on a transformer, then send power along the national grid.")]
    }},
    /* Orbit is in the Forces Lab: its entries name that file */
    astrophysics: {file: "astrophysics-lab.html", name: "Astrophysics Lab", stars: {
      S60: [s("uni", "Zoom out from the Earth to the universe, then estimate how many galaxies there are.")],
      S61: [s("grv", "Weigh a mass on four worlds, then make a planet and find what changes g.")],
      S62: [f("orbit", "See how gravity keeps a spacecraft in orbit, and switch it off.")],
      S63: [f("orbit", "Compare speed, height and time for one orbit.")],
      S64: [s("col", "Change the temperature of a star and point a telescope at real ones.")],
      S65: [s("lif", "Take a star like the Sun and two much larger ones through their lives.")],
      S80: [s("mag", "Put five stars at the same distance, then move a star round the HR diagram.")],
      S81: [s("red", "Move a galaxy, watch its dark lines shift and find its speed.")],
      S82: [s("bbg", "Watch the universe expand, look from other galaxies and detect the CMB.")]
    }},
    radioactivity: {file: "radioactivity-lab.html", name: "Radioactivity Lab", stars: {
      S51: [{sim: "atom", name: "Atom"}], S52: [{sim: "geiger", name: "Penetration"}], S53: [{sim: "equation", name: "Decay"}],
      S55: [{sim: "decay", name: "Half-life"}], S56: [{sim: "uses", name: "Uses and dangers"}], S57: [{sim: "fission", name: "Fission"}],
      S58: [{sim: "chain", name: "Reactor"}], S59: [{sim: "fusion", name: "Fusion"}]
    }}
  };
})();
