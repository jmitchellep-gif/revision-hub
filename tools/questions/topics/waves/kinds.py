# Waves: the website-marked question kinds John approved (22-23 Dec 2026), mixed into every Star check.
# Learn holds the activities and worked examples; Check holds the questions, and every kind sits in it together.
# Kinds: Definition (choose the one that scores, or fill the key word), Explain, in two steps, Choose the statements
# that score, Put in order (only where physics fixes the order), Spot the misconception.
# Model: tools/questions/radioactivity_kinds.py, topics/forces/kinds.py and topics/electricity/kinds.py.
# use = ["check", "fix"] (add()'s default). Definitions use the wording in data/definitions.json ("say"); the bank has
# transverse and longitudinal wave, frequency, refraction, total internal reflection and critical angle for this topic.
# Cross-star giveaways between items that were already in the pool: zz_cross_star.py (it must run after the others).


def K(kind, nw=(), **extra):
    """Label the item just added with its kind and the families it must never share a check with."""
    it = items[-1]
    it["kind"] = kind
    if nw:
        it["not_with"] = sorted(set(it.get("not_with", []) + list(nw)))
    it.update(extra)


def order(id, spec, level, stem, statements, fb, kt, accept=None):
    """statements: (text, why) in the right order. accept: other orders physics also allows (lists of indices)."""
    d = dict(id=id, star=id.split("-")[0], spec=spec, type="order", level=level, stem=stem,
             statements=[{"t": t, "why": w} for t, w in statements], feedback=fb, key_terms=kt)
    if accept:
        d["accept"] = accept
    add(**d)


def misc(id, spec, level, stem, lines, wrong, options, fb, kt, carried=None):
    """Spot the misconception: wrong = the first line with the misconception; carried = later knock-on lines.
    Every fix denies the misconception; they differ only in the reason, and one reason is right."""
    d = dict(id=id, star=id.split("-")[0], spec=spec, type="spot", level=level, stem=stem, lines=lines, wrong=wrong,
             fix={"q": "What should that line say?", "options": options}, feedback=fb, key_terms=kt)
    if carried:
        d["carried"] = carried
    add(**d)


DEF, TWO, SCORE, ORDER, MISC = ("Definition", "Explain, in two steps", "Choose the statements that score",
                                "Put in order", "Spot the misconception")

# =====================================================================
# S22 Wave basics
# =====================================================================
mcq("S22-81", "P3.2", 1, "Which definition of a transverse wave would score the marks?",
    [o("A wave whose vibrations are at right angles to the direction the wave travels", True),
     o("A wave whose wavefronts are always at right angles to the direction the wave travels",
       why="That is true of every wave, longitudinal waves too. In a transverse wave it is the vibrations that are at right angles to the direction the wave travels."),
     o("A wave whose vibrations are at right angles to the wavefronts, in the direction the wave travels",
       why="That describes a longitudinal wave: vibrations along the direction the wave travels."),
     o("A wave whose vibrations are at right angles to the motion",
       why="Examiners give no mark for 'the motion': it doesn't say the motion of what. Say at right angles to the direction the wave travels.")],
    "A transverse wave's vibrations are at right angles to the direction the wave travels (or the direction of energy transfer). Examiners give no mark for 'perpendicular to the motion'.",
    ["transverse wave", "vibrations", "direction of travel"])
K(DEF, ["S22-01", "S22-07", "S22-09", "S22-62", "S27-02", "S27-40", "S27-48"])

typed("S22-82", "P3.3", 1,
      "Complete the definition. Frequency is the number of waves passing a point each ________.",
      "One word",
      ["second", "seconds", "1 second", "one second", "second (s)"],
      ["minute", "minutes", "hour", "hours", "metre", "metres", "wavelength", "period", "time period", "cycle", "oscillation"],
      ["second", "Second.", "seconds", "one second", "secnd"],
      ["minute", "hour", "metre", "wavelength", "period", "time"],
      "Frequency is the number of waves passing a point each second, measured in hertz (Hz). Examiners say some students give the time period instead, or waves per minute. A frequency of 40 kHz means 40 000 waves each second.",
      ["frequency", "hertz"],
      rw={"minute": "Examiners give no mark for per minute. Frequency counts the waves each second: 1 Hz is one wave per second.",
          "minutes": "Examiners give no mark for per minute. Frequency counts the waves each second: 1 Hz is one wave per second.",
          "hour": "Frequency counts the waves each second: 1 Hz is one wave per second.",
          "hours": "Frequency counts the waves each second: 1 Hz is one wave per second.",
          "metre": "Waves per metre would be about the spacing. Frequency counts the waves passing a point each second.",
          "metres": "Waves per metre would be about the spacing. Frequency counts the waves passing a point each second.",
          "wavelength": "The wavelength is a distance. Frequency counts the waves passing a point each second.",
          "period": "The time period is the time for one wave. Frequency is the number of waves each second.",
          "time period": "The time period is the time for one wave. Frequency is the number of waves each second.",
          "cycle": "A cycle is one complete wave. Frequency counts how many pass a point each second.",
          "oscillation": "An oscillation is one complete vibration. Frequency counts how many waves pass a point each second."},
      model="second")
K(DEF, ["S22-13", "S22-21"])

order("S22-83", "P3.4", 1,
      "A loudspeaker plays a note to a listener across a room. Put the statements in order to explain how the sound carries energy to her ear.",
      [("The loudspeaker cone vibrates backwards and forwards.", "This is the source of the sound."),
       ("The air next to the cone is pushed and pulled, so its particles vibrate.", "The cone passes its vibration to the air touching it."),
       ("Each layer of particles makes the next layer vibrate, passing the energy on.", "Each particle only vibrates about one place."),
       ("Compressions and rarefactions reach the listener's ear.", "The longitudinal wave has crossed the room."),
       ("Her eardrum vibrates at the same frequency as the cone.", "The wave has transferred energy to the ear.")],
      "The cone's vibrations are passed from particle to particle through the air. Each particle only vibrates about one place, but the energy travels across the room until the eardrum vibrates too.",
      ["sound wave", "energy", "vibration"])
K(ORDER, ["S22-28", "S22-29", "S27-40", "S27-49"])

misc("S22-84", "P3.4", 2,
     "Ripples on a pond travel towards the bank. A leaf floats on the pond. A student explains what happens to the leaf.",
     ["The ripples travel across the pond towards the bank.",
      "The ripples carry the water along with them as they go.",
      "So the leaf is carried along on the water to the bank.",
      "So the leaf reaches the bank at about the same time as the ripples."], 1,
     [o("The water doesn't travel with the ripples: it moves up and down as the energy passes.", True),
      o("The water doesn't travel with the ripples: it moves the other way, back from the bank, as the energy passes.",
        why="The water has no overall movement either way. It moves up and down as the energy passes, so the leaf bobs in about the same place."),
      o("The water doesn't travel with the ripples: only the energy and the leaf travel.",
        why="The leaf floats on the water, so it moves as the water does: up and down in about the same place. Only the energy travels to the bank."),
      o("The water doesn't travel with the ripples: it stays still as the energy passes over it.",
        why="The water does move: it moves up and down as each ripple passes, and that is the wave. Only the energy travels to the bank.")],
     "Waves transfer energy, not matter. The water moves up and down as each ripple passes, but it doesn't travel to the bank, so the leaf bobs up and down in about the same place.",
     ["energy", "matter", "transverse wave"], carried=[2, 3])
K(MISC, ["S22-25", "S22-26", "S22-27", "S22-51", "S22-63"])

# =====================================================================
# S23 Wave equations
# =====================================================================
misc("S23-81", "P3.5", 2,
     "A dipper makes ripples in a tank of water that is the same depth all over. The dipper is then made to vibrate twice as often. A student predicts what happens.",
     ["The dipper now vibrates twice as many times each second.",
      "So the ripples have twice the frequency.",
      "A higher frequency makes ripples travel faster, so they now go twice as fast.",
      "So the wavelength of the ripples stays the same."], 2,
     [o("The ripples travel at the same speed: their speed depends on the depth of the water, not on the frequency.", True),
      o("The ripples travel at the same speed: the energy from the dipper is shared between more ripples.",
        why="Sharing out the energy would change the amplitude, not the speed. The speed is set by the water, so it stays the same and the wavelength halves."),
      o("The ripples travel at the same speed: their speed depends only on the wavelength of the ripples.",
        why="The speed is set by the water, not by the wavelength. It stays the same, so with twice the frequency the wavelength halves."),
      o("The ripples travel at the same speed: a higher frequency gives the ripples a smaller amplitude.",
        why="The amplitude has no effect on the speed. The speed is set by the water, so it stays the same and the wavelength halves.")],
     "v = f × λ. The speed of the ripples is set by the water they travel through, so it stays the same. With twice the frequency, the wavelength halves.",
     ["wave speed", "frequency", "wavelength"], carried=[3])
K(MISC, ["S23-04", "S24-04", "S24-12"])

twotier("S23-82", "P3.6", 2, "Wave P has a time period of 0.2 s. Wave Q has a time period of 0.5 s.",
        "Which wave has the higher frequency?",
        [o("Wave P", True),
         o("Wave Q", why="Each of Q's waves takes longer, so fewer pass each second. P has 5 Hz and Q has 2 Hz."),
         o("Both the same", why="Different time periods mean different frequencies. P has 5 Hz and Q has 2 Hz.")],
        "Why?",
        [o("f = 1 ÷ T, so the shorter time period gives the higher frequency.", True, sup="Wave P"),
         o("Using f = 1 × T, wave Q, with the longer time period, has the higher frequency.", why="The equation is f = 1 ÷ T: a longer time period means each wave takes longer, so fewer pass each second.", sup="Wave Q"),
         o("Frequency goes up with the time period, as both measure the wave.", why="They change in opposite ways: f = 1 ÷ T, so a longer time period means a lower frequency.", sup="Wave Q"),
         o("Frequency depends on the wave speed, not on the time period.", why="Frequency and time period are linked by f = 1 ÷ T. The speed isn't given, and isn't needed.", sup="Both the same")],
        "f = 1 ÷ T\nP: f = 1 ÷ 0.2\n= 5 Hz\nQ: f = 1 ÷ 0.5\n= 2 Hz",
        ["frequency", "time period"])
K(TWO, ["S23-09", "S23-10", "S23-13"])

order("S23-83", "P3.7", 2,
      "A ship measures the depth of the sea below it with pulses of sound. Put the steps in order.",
      [("A pulse of sound is sent down into the water, and a timer starts.", "Timing starts as the pulse leaves the ship."),
       ("The pulse reflects off the sea bed.", "Sound can be reflected: this is an echo."),
       ("The echo reaches the ship, and the timer stops.", "The time is for the trip down and back up."),
       ("The speed of sound in water is multiplied by the time.", "This gives the distance down and back up."),
       ("The answer is halved to give the depth.", "The sound went down and back up, twice the depth.")],
      "The pulse goes down to the sea bed and back up, so speed × time gives twice the depth. Halve it to get the depth of the sea.",
      ["echo", "reflection", "speed of sound"])
K(ORDER, ["S23-19", "S23-26", "S27-42", "S27-47", "S27-64", "S73-11", "S73-21", "S73-62"])

misc("S23-84", "P3.7", 2,
     "A student sees a flash of lightning and hears the thunder 3.0 s later. She works out how far away the lightning is.",
     ["Thunder is an electromagnetic wave, so it travels at 3.0 × 10⁸ m/s.",
      "Speed = distance ÷ time",
      "3.0 × 10⁸ = distance ÷ 3.0",
      "Distance = 3.0 × 10⁸ × 3.0",
      "= 9.0 × 10⁸ m"], 0,
     [o("Thunder travels at about 340 m/s: it is sound, a vibration passed on by the air.", True),
      o("Thunder travels at about 340 m/s: it is far too loud to be an electromagnetic wave.",
        why="Loudness has nothing to do with it. Thunder is sound: a vibration passed on by the air, not an electromagnetic wave."),
      o("Thunder travels at about 340 m/s: electromagnetic waves can't travel through air.",
        why="They can: the light from the flash reaches her through the air. Thunder is slower because it is sound, a vibration passed on by the air."),
      o("Thunder travels at about 340 m/s: it is a low-frequency wave, too low for an electromagnetic wave.",
        why="Radio waves are electromagnetic and have low frequencies. Thunder is slower because it is sound, a vibration passed on by the air.")],
     "Thunder is sound. The light from the flash reaches her almost at once, but the sound takes 3.0 s.\nSpeed = distance ÷ time\n340 = distance ÷ 3.0\nDistance = 340 × 3.0\n= 1020 m (about 1.0 km)",
     ["speed of sound", "electromagnetic wave"], carried=[2, 3, 4])
K(MISC, ["S23-20", "S25-06", "S25-62", "S27-44", "S27-46", "S73-18"])

# =====================================================================
# S24 Doppler, reflection and refraction
# =====================================================================
mcq("S24-81", "P3.9", 1, "Which definition of refraction would score the mark?",
    [o("A wave changes speed when it passes from one material into another", True),
     o("A wave keeps its speed but changes its frequency in a new material",
       why="The frequency never changes: the source sets it. Refraction is a change of speed when a wave passes from one material into another."),
     o("A wave bends and changes its direction as it travels through a material",
       why="Examiners give no mark for this: it leaves out the change of material. Say the wave changes speed when it passes from one material into another."),
     o("A wave changes its direction when it bounces off the surface of a material",
       why="That is reflection. Refraction happens when a wave passes from one material into another and changes speed.")],
    "Refraction: a wave changes speed (and usually direction) when it passes from one material into another. In one paper, only just over half of students said that the material changes.",
    ["refraction", "speed", "material"])
K(DEF, ["S24-20", "S24-21", "S24-26", "S27-04", "S27-51"])

order("S24-82", "P3.8", 2,
      "A car sounding its horn drives towards Sam, who stands still. Put the statements in order to explain why Sam hears a higher note.",
      [("The horn gives out one wavefront.", "It spreads out from where the horn was."),
       ("The car moves forward before the horn gives out the next one.", "The source moves towards Sam between wavefronts."),
       ("The wavefronts reaching Sam are closer together.", "So the wavelength in front of the car is shorter."),
       ("More waves reach Sam each second, at the usual speed of sound.", "The wave speed doesn't change."),
       ("Sam hears a higher frequency, so a higher pitch.", "Pitch depends on frequency.")],
      "The horn moves forward between one wavefront and the next, so the wavefronts ahead of it are bunched up. The wavelength reaching Sam is shorter and the speed is the same, so more waves arrive each second: a higher frequency.",
      ["Doppler effect", "wavelength", "frequency"])
K(ORDER, ["S24-01", "S24-02", "S24-04", "S24-05", "S24-06", "S24-11", "S24-12", "S24-13", "S24-14", "S24-61", "S24-62"])

misc("S24-83", "P3.8", 2,
     "An ambulance with its siren on drives towards Ravi, then past him. A student explains what Ravi hears.",
     ["The siren gives out a higher frequency while the ambulance moves towards Ravi.",
      "So the driver in the cab hears the same higher note as Ravi.",
      "After it passes Ravi, the ambulance moves away from him.",
      "So the siren then gives out a lower frequency."], 0,
     [o("The siren gives out the same frequency all along: its motion squashes up the waves reaching Ravi.", True),
      o("The siren gives out the same frequency all along: the sound speeds up as the ambulance nears Ravi.",
        why="The speed of sound depends on the air, not on the ambulance. Ravi hears a higher note because the motion squashes up the waves reaching him."),
      o("The siren gives out the same frequency all along: its note only rises when it is very close to Ravi.",
        why="Distance doesn't change the pitch. The note is higher all the time the ambulance moves towards Ravi, because its motion squashes up the waves."),
      o("The siren gives out the same frequency all along: Ravi's ears pick up more energy as it nears.",
        why="More energy makes the sound louder, not higher. The pitch rises because the motion squashes up the waves reaching Ravi.")],
     "The siren always gives out the same frequency. Moving towards Ravi squashes up the waves in front of it, so he hears a higher frequency; moving away stretches them, so he hears a lower one. The driver moves with the siren, so hears its true note all the time.",
     ["Doppler effect", "frequency"], carried=[1, 3])
K(MISC, ["S24-04", "S24-05", "S24-06", "S24-07", "S24-16", "S24-61", "S24-62", "S24-82"])

multi("S24-84", "P3.9", 2,
      "A ray of light passes at an angle from air into a glass block and changes direction. A student explains why. Which statements would score marks? Choose all that apply.",
      [o("Light travels more slowly in glass than in air.", True),
       o("One side of each wavefront reaches the glass and slows down first.", True),
       o("The glass absorbs some of the energy of the light.",
         why="True, but absorption doesn't change the direction. The marks are for the change of speed."),
       o("The frequency of the light falls as it enters the glass.",
         why="The frequency stays the same: the source sets it. The speed changes, and so does the wavelength."),
       o("Light travels faster in glass, as glass is denser than air.",
         why="Light slows down in glass. The marks are for the change of speed at the boundary."),
       o("The light reflects off the atoms in the glass that lie in its path.",
         why="Reflection sends light back; it doesn't explain the bend. The light changes direction because it slows down.")],
      "Light slows down as it passes into glass. Meeting the surface at an angle, one side of each wavefront slows down first, so the wave changes direction, towards the normal.",
      ["refraction", "wavefront", "speed"])
K(SCORE, ["S23-05", "S23-64", "S24-20", "S24-23", "S24-24", "S24-25", "S24-31", "S24-64", "S25-14", "S27-04", "S27-21", "S27-26", "S27-31", "S28-01", "S28-61"])

# =====================================================================
# S25 The EM spectrum
# =====================================================================
order("S25-81", "P3.11", 1,
      "Put these parts of the electromagnetic spectrum in order of increasing frequency, lowest first.",
      [("Microwaves", "Next to radio waves, at the low-frequency end."),
       ("Infrared", "Just below red light."),
       ("Visible light", "Red has the lowest frequency, violet the highest."),
       ("Ultraviolet", "Just above violet light."),
       ("X-rays", "Only gamma rays have a higher frequency.")],
      "In order of increasing frequency: radio waves, microwaves, infrared, visible light, ultraviolet, x-rays, gamma rays. The wavelength gets shorter in the same order.",
      ["electromagnetic spectrum", "frequency"])
K(ORDER, ["S25-20", "S25-21", "S25-22", "S25-26", "S25-27", "S25-28", "S25-30", "S25-31", "S25-32", "S25-35", "S25-64"])

misc("S25-82", "P3.10", 2, "A student explains how a radio station's signal reaches a radio in a car.",
     ["The station sends out radio waves from a tall mast.",
      "Radio waves are sound waves of a very low frequency.",
      "So the radio waves travel at the speed of sound.",
      "So they take about 30 s to reach a car 10 km away."], 1,
     [o("Radio waves are not sound waves: they are electromagnetic waves, transverse like light.", True),
      o("Radio waves are not sound waves: they are longitudinal waves that travel faster than sound.",
        why="Radio waves are electromagnetic and transverse, like light, so they travel at the speed of light."),
      o("Radio waves are not sound waves: they are made by a mast, not by a loudspeaker.",
        why="That isn't what makes them different. Radio waves are electromagnetic waves, transverse like light, so they travel at 3.0 × 10⁸ m/s."),
      o("Radio waves are not sound waves: sound can't travel as far as 10 km through air.",
        why="Loud sounds can travel that far. Radio waves are different because they are electromagnetic waves, transverse like light.")],
     "Radio waves are part of the electromagnetic spectrum. They are transverse, like light, and travel at 3.0 × 10⁸ m/s, so they reach the car almost at once. The radio turns the signal into sound.",
     ["radio waves", "electromagnetic spectrum"], carried=[2, 3])
K(MISC, ["S22-10", "S25-06", "S25-11", "S25-62", "S26-01", "S26-13"])

multi("S25-83", "P3.11", 2,
      "A student explains how x-rays differ from microwaves. Which statements would score marks? Choose all that apply.",
      [o("X-rays have a shorter wavelength than microwaves.", True),
       o("X-rays have a higher frequency than microwaves.", True),
       o("X-rays travel faster than microwaves in a vacuum.",
         why="All electromagnetic waves travel at the same speed in a vacuum."),
       o("X-rays and microwaves have different wavelengths.",
         why="True, but too vague to score: say which one has the shorter wavelength."),
       o("Microwaves have a higher frequency than x-rays.",
         why="It is the other way round: x-rays are much nearer the gamma-ray end of the spectrum."),
       o("X-rays and microwaves are both transverse waves.",
         why="True, but it is the same for both, so it isn't a difference.")],
      "From microwaves to x-rays, the wavelength gets shorter and the frequency gets higher. A comparison should say which one is shorter or higher.",
      ["wavelength", "frequency", "electromagnetic spectrum"])
K(SCORE, ["S25-01", "S25-03", "S25-20", "S25-26", "S25-27", "S25-31", "S25-32", "S25-33", "S25-35", "S25-64", "S25-81"])

# =====================================================================
# S26 Uses and dangers of EM waves
# =====================================================================
order("S26-81", "P3.12", 1, "Put the statements in order to show how an x-ray image of a broken arm is made.",
      [("X-rays are sent through the patient's arm.", "They come from an x-ray tube on one side."),
       ("Bone absorbs most of the x-rays, but soft tissue lets most through.", "Bone absorbs x-rays more strongly."),
       ("The x-rays that get through reach a detector behind the arm.", "Fewer arrive behind the bone."),
       ("The bone shows up as a pale shape, with the break as a dark line.", "The gap at the break lets x-rays through.")],
      "Bone absorbs x-rays more strongly than soft tissue, so fewer reach the detector behind it and the bone shows up pale. X-rays pass through the gap at a break, so it shows as a dark line.",
      ["x-rays", "absorb"])
K(ORDER, ["S26-05", "S26-06", "S26-13", "S26-16", "S26-19"])

twotier("S26-82", "P3.13", 1, "A sunbed gives out visible light, infrared and ultraviolet.",
        "Which of these can damage surface cells of the skin, leading to skin cancer, and cause blindness?",
        [o("Ultraviolet", True),
         o("Infrared", why="Too much infrared burns the skin by heating it. Damage to surface cells and to the eyes comes from ultraviolet."),
         o("Visible light", why="Visible light is the least harmful of the three. Damage to surface cells and to the eyes comes from ultraviolet.")],
        "Why?",
        [o("Ultraviolet has a higher frequency, so it carries more energy.", True, sup="Ultraviolet"),
         o("Infrared is the part that heats things, and heating is what causes skin cancer.", why="Infrared heating causes burns, not skin cancer. That damage comes from ultraviolet, which has a higher frequency and more energy.", sup="Infrared"),
         o("Visible light is what the eyes detect, so it harms them most.", why="The eyes detect visible light safely. Ultraviolet has a higher frequency and more energy, so it does the damage.", sup="Visible light"),
         o("Ultraviolet has a longer wavelength, so it goes deeper into the body.", why="Ultraviolet has a shorter wavelength than visible light, and it is absorbed near the surface, which is why it harms surface cells.", sup="Ultraviolet")],
        "Too much ultraviolet damages surface cells, which can lead to skin cancer, and can cause blindness. It has a higher frequency than visible light and infrared, so it carries more energy. Too much infrared burns the skin.",
        ["ultraviolet", "infrared"])
K(TWO, ["S26-20", "S26-23", "S26-24", "S26-25", "S26-27", "S26-31", "S26-33"])

misc("S26-83", "P3.12", 2, "A student explains how gamma rays are used to keep a packet of spices free of bacteria.",
     ["The packet is sealed first, so no new bacteria can get in.",
      "Gamma rays pass through the packaging into the spices.",
      "The gamma rays kill the bacteria inside.",
      "But the spices are left radioactive, so they must be stored until it fades."], 3,
     [o("The spices are not left radioactive: they are only exposed to rays, and no radioactive material enters them.", True),
      o("The spices are not left radioactive: the packaging absorbs the radioactivity before it gets in.",
        why="The packaging can't stop gamma rays: they pass straight through it to reach the bacteria. Being exposed to gamma rays doesn't make the spices radioactive."),
      o("The spices are not left radioactive: the bacteria soak up all of the radioactivity as they die.",
        why="The bacteria don't soak anything up. Being exposed to gamma rays doesn't make the spices radioactive."),
      o("The spices are not left radioactive: the gamma rays are all used up in killing off the bacteria.",
        why="Most of the gamma rays pass straight on through. Being exposed to gamma rays doesn't make the spices radioactive.")],
     "Gamma rays pass through the sealed packet and kill the bacteria. Being exposed to gamma rays doesn't make the food radioactive, so it is safe to eat straight away.",
     ["gamma rays", "sterilising"])
K(MISC, ["S26-11", "S26-14", "S26-15", "S26-28", "S26-64"])

multi("S26-84", "P3.13", 2,
      "Workers in a factory that sterilises food with gamma rays are shielded from them. A student explains why gamma rays are dangerous to the workers. Which statements would score marks? Choose all that apply.",
      [o("Gamma rays can cause mutations in cells, which can lead to cancer.", True),
       o("Gamma rays are ionising, so they can damage the cells of the body.", True),
       o("Gamma rays make the bodies of the workers radioactive.",
         why="Being exposed to gamma rays doesn't make the body radioactive. The danger is mutations in cells, which can lead to cancer."),
       o("Gamma rays burn the skin by heating up its surface.",
         why="That is the danger from infrared. Gamma rays pass deep into the body and can cause mutations, which can lead to cancer."),
       o("Gamma rays heat up the tissue deep inside the body.",
         why="That is the danger from microwaves. Gamma rays can cause mutations in cells, which can lead to cancer."),
       o("Gamma rays damage surface cells of the skin and can cause blindness.",
         why="That is the danger from ultraviolet. Gamma rays pass deep into the body and can cause mutations, which can lead to cancer."),
       o("Gamma rays travel at the same speed as light in a vacuum.",
         why="True, but it doesn't explain the danger. The marks are for damage to cells, which can lead to cancer.")],
      "Too much gamma radiation can cause mutations in the cells of the body, which can lead to cancer. Gamma rays are very penetrating, so they reach organs deep inside, and the workers need thick shielding.",
      ["gamma rays", "mutation", "cancer"])
K(SCORE, ["S26-20", "S26-26", "S26-28", "S26-30", "S26-32", "S26-64", "S26-83"])

# =====================================================================
# S27 Light, sound and ray diagrams
# =====================================================================
misc("S27-81", "P3.16", 2, "A ray of light passes at an angle from air into a glass block. A student describes the ray diagram.",
     ["Light speeds up as it passes from air into glass.",
      "So the ray bends away from the normal as it enters the glass.",
      "So the angle of refraction is bigger than the angle of incidence.",
      "The ray is drawn as a straight line inside the block."], 0,
     [o("Light slows down as it passes from air into glass: glass is a different material, and light travels more slowly in it.", True),
      o("Light slows down as it passes from air into glass: some of its energy is absorbed by the glass.",
        why="Absorption makes light dimmer, not slower. Light simply travels more slowly in glass than in air."),
      o("Light slows down as it passes from air into glass: its frequency is lowered as it enters the glass.",
        why="The frequency doesn't change: the source sets it. Light simply travels more slowly in glass than in air."),
      o("Light slows down as it passes from air into glass: it has further to travel inside the glass block than in air.",
        why="Distance doesn't change speed. Light simply travels more slowly in glass than in air.")],
     "Light slows down as it enters glass, so a ray at an angle bends towards the normal, and the angle of refraction is smaller than the angle of incidence. Inside the block the ray is a straight line.",
     ["refraction", "normal", "refractive index"], carried=[1, 2])
K(MISC, ["S23-05", "S23-64", "S24-23", "S24-28", "S24-84", "S25-14", "S27-21", "S27-26", "S27-31", "S27-34", "S28-01", "S28-61", "S29-19"])

twotier("S27-82", "P3.23", 2,
        "On a still evening, the air near the ground is cooler than the air higher up. Sound travels faster in warmer air. A sound wave travels upwards at an angle into the warmer air.",
        "What happens to the sound as it crosses into the warmer air?",
        [o("It changes direction", True),
         o("It carries straight on", why="Its speed changes as it crosses into the warmer air, so a sound wave meeting the boundary at an angle is refracted, just as light is."),
         o("It stops at the boundary", why="Sound carries on into warmer air; it changes speed, so it is refracted.")],
        "Why?",
        [o("Its speed changes, so it is refracted, as light is.", True, sup="It changes direction"),
         o("Only light can be refracted; sound always goes straight on.", why="All waves can be refracted. Sound changes speed in the warmer air, so it changes direction.", sup="It carries straight on"),
         o("Sound needs a solid surface to make it change direction.", why="Sound changes direction at any boundary where its speed changes, such as between cool and warm air.", sup="It carries straight on"),
         o("The warm air pushes the sound wave upwards as it rises.", why="Rising air isn't the reason. The sound changes speed in the warmer air, so it is refracted.", sup="It changes direction")],
        "Sound is a wave, so it can be refracted. It changes speed as it passes into the warmer air, so a sound wave meeting the boundary at an angle changes direction.",
        ["refraction", "sound wave"])
K(TWO, ["S24-20", "S24-21", "S24-25", "S24-31", "S24-64", "S27-43", "S27-44"])

multi("S27-83", "P3.14", 2,
      "A student explains how light waves differ from sound waves. Which statements would score marks? Choose all that apply.",
      [o("Light waves are transverse, but sound waves are longitudinal.", True),
       o("Light can travel through a vacuum, but sound can't.", True),
       o("Light travels much faster than sound does in air.", True),
       o("Light can be reflected, but sound can't.",
         why="Sound can be reflected too: an echo is reflected sound."),
       o("Light can be refracted, but sound can't.",
         why="Sound is refracted too, when its speed changes at a boundary."),
       o("Light and sound are both electromagnetic waves that carry energy.",
         why="Only light is electromagnetic. Sound is a vibration passed on by particles.")],
      "Light is a transverse electromagnetic wave: it can cross a vacuum and travels at 3.0 × 10⁸ m/s. Sound is a longitudinal wave passed on by particles, so it can't cross a vacuum, and it travels at about 340 m/s in air. Both can be reflected and refracted.",
      ["transverse", "longitudinal", "vacuum"])
K(SCORE, ["S22-02", "S22-03", "S22-08", "S22-10", "S24-20", "S24-64", "S25-06", "S25-62", "S27-01", "S27-02", "S27-03", "S27-40",
          "S27-42", "S27-43", "S27-44", "S27-45", "S27-46", "S27-47", "S27-48", "S27-63", "S27-82"])

order("S27-84", "P3.15", 1, "A student investigates reflection with a ray box and a flat mirror. Put the steps of her method in order.",
      [("Draw a line along the back of the mirror, and a normal to it.", "The normal is drawn at 90° to the mirror."),
       ("Shine a narrow ray at the point where the normal meets the mirror.", "The ray hits the mirror where the normal is."),
       ("Mark the path of each ray with two crosses, far apart.", "One ray going in, one reflected."),
       ("Remove the mirror and use a ruler to draw each ray.", "This shows the path of the light."),
       ("Measure both angles from the normal with a protractor.", "Then compare the angle of incidence with the angle of reflection.")],
      "Draw the mirror line and the normal first, so the ray can be aimed at the right point. Mark each ray before moving the mirror, then draw the rays and measure the angles from the normal. The angle of incidence equals the angle of reflection.",
      ["law of reflection", "normal", "angle of incidence"])
K(ORDER, ["S27-11", "S27-13", "S27-29", "S27-30", "S28-08", "S28-26", "S28-81"])

# =====================================================================
# S28 Refraction and refractive index
# =====================================================================
order("S28-81", "P3.17", 2, "A student traces the path of a ray of light through a rectangular glass block. Put the steps of her method in order.",
      [("Draw round the glass block on a sheet of paper.", "The outline shows where the sides were."),
       ("Shine a narrow ray from a ray box into one side, at an angle.", "A narrow ray can be marked accurately."),
       ("Mark the ray going in and the ray coming out with crosses.", "Two crosses, far apart, on each ray."),
       ("Lift off the block and draw the ray's path through the outline.", "Join the points where the ray went in and came out."),
       ("Draw a normal where the ray enters, and measure both angles from it.", "Angles are measured from the normal, not the side.")],
      "Draw round the block first, so you know where its sides were. Mark the rays while the block is in place, then remove it and join them up. Measure the angles of incidence and refraction from the normal, with a protractor.",
      ["refraction", "normal", "ray box"])
K(ORDER, ["S27-84", "S28-08", "S28-09", "S28-10", "S28-23", "S28-26", "S28-62"])

misc("S28-82", "P3.18", 2,
     "A ray of light passes from air into a glass block. The angle of incidence is 30° and the angle of refraction is 19°. A student works out the refractive index, then predicts what happens at a bigger angle.",
     ["n = sin i ÷ sin r",
      "= sin 30° ÷ sin 19°",
      "= 1.54",
      "At 60°, the ray bends more, so the refractive index of the glass is bigger than 1.54.",
      "So at 60°, the angle of refraction is well below 34°."], 3,
     [o("The refractive index is still 1.54: it depends on the glass, not on the angle of incidence.", True),
      o("The refractive index is still 1.54: it depends on the angle of refraction, not of incidence.",
        why="It doesn't depend on either angle: sin i ÷ sin r is the same at every angle. The refractive index depends on the glass."),
      o("The refractive index is still 1.54: it can only be measured at an angle of 30°.",
        why="It can be measured at any angle, and gives the same value each time, because it depends on the glass."),
      o("The refractive index is still 1.54: it depends on the block's thickness, not on the angle of incidence.",
        why="Thickness makes no difference. The refractive index depends only on the glass, so it is 1.54 at any angle.")],
     "The refractive index is a property of the glass, so it is the same at every angle.\nAt 60°: n = sin i ÷ sin r\n1.54 = sin 60° ÷ sin r\nsin r = sin 60° ÷ 1.54\n= 0.562\nr = 34°",
     ["refractive index", "angle of incidence"], carried=[4])
K(MISC, ["S28-12", "S28-14", "S28-15", "S28-16", "S28-17", "S28-18", "S28-25"])

multi("S28-83", "P3.19", 2,
      "A student measures the angle of refraction for several angles of incidence. She explains how she finds the refractive index of the glass from a graph. Which statements would score marks? Choose all that apply.",
      [o("Plot sin i on the y-axis against sin r on the x-axis.", True),
       o("Draw a straight line of best fit through the origin.", True),
       o("The gradient of the line is the refractive index.", True),
       o("Plot the angle i against the angle r, without sines.",
         why="i and r themselves aren't proportional, so that graph curves. Plot sin i against sin r."),
       o("The refractive index is where the line meets the y-axis.",
         why="The line passes through the origin. The refractive index is its gradient."),
       o("Join each point to the next one with a ruler.",
         why="Draw one straight line of best fit through the points, not dot to dot.")],
      "n = sin i ÷ sin r, so sin i is proportional to sin r. A graph of sin i against sin r is a straight line through the origin, and its gradient is n. A line of best fit uses all the readings, so it gives a more accurate value.",
      ["refractive index", "gradient", "line of best fit"])
K(SCORE, ["S28-20", "S28-21", "S28-22", "S28-23", "S28-24", "S28-63"])

# =====================================================================
# S29 Total internal reflection
# =====================================================================
mcq("S29-81", "P3.21", 1, "Which definition of the critical angle would score the marks?",
    [o("The angle of incidence that gives an angle of refraction of 90°", True),
     o("The angle at which all of the light is totally internally reflected",
       why="Examiners often see this: it mixes up the critical angle with the angles beyond it. Say the angle of incidence that gives an angle of refraction of 90°."),
     o("The angle of refraction when the ray passes along the boundary",
       why="That angle of refraction is 90°. The critical angle is the angle of incidence that gives it."),
     o("The angle between the ray and the surface when it is reflected",
       why="Angles are measured from the normal. The critical angle is the angle of incidence that gives an angle of refraction of 90°.")],
    "The critical angle is the angle of incidence (in the material with the higher refractive index) that gives an angle of refraction of 90°. Above it, the light is totally internally reflected. Examiners say many students don't make clear that it is an angle of incidence.",
    ["critical angle", "angle of incidence", "angle of refraction"])
K(DEF, ["S29-12", "S29-13", "S29-14", "S29-16", "S29-17", "S29-18", "S29-19", "S29-62", "S29-63"])

typed("S29-82", "P3.20", 1,
      "Complete the definition. Total internal reflection is when all the light is reflected inside a material, as it travels towards a material with a lower refractive index at an angle of incidence greater than the ________ angle.",
      "One word",
      ["critical", "critical angle", "the critical angle"],
      ["incidence", "refraction", "reflection", "right", "normal", "acute", "obtuse", "refracted", "reflected"],
      ["critical", "Critical.", "critical angle", "critcal"],
      ["refraction", "incidence", "normal", "right", "reflection"],
      "Total internal reflection: all the light is reflected inside the material. It happens when light travels towards a material with a lower refractive index, at an angle of incidence greater than the critical angle. Examiners give the marks for any two of these three points.",
      ["total internal reflection", "critical angle"],
      rw={"incidence": "The angle of incidence is the one that must be bigger. It must be bigger than the critical angle.",
          "refraction": "It is the angle of incidence that matters here: it must be greater than the critical angle.",
          "reflection": "It is the angle of incidence that matters here: it must be greater than the critical angle.",
          "right": "No angle of incidence can be greater than a right angle. Say the critical angle.",
          "normal": "Angles are measured from the normal. The angle of incidence must be greater than the critical angle.",
          "acute": "Say the critical angle: it is a particular angle for each material.",
          "obtuse": "No angle of incidence can be obtuse. Say the critical angle.",
          "refracted": "Say the critical angle: above it, no light is refracted out.",
          "reflected": "Say the critical angle: above it, all the light is reflected."},
      model="critical")
K(DEF, ["S29-01", "S29-02", "S29-04", "S29-10", "S29-11", "S29-15", "S29-16", "S29-21", "S29-22", "S29-62", "S29-81"])

order("S29-83", "P3.21", 2,
      "Light inside a semicircular glass block is aimed at the centre of its flat side. The angle of incidence at the flat side is slowly made bigger, starting from a small angle. Put the statements in order.",
      [("The ray passes out into the air, bending away from the normal.", "At a small angle of incidence, the light refracts out."),
       ("The ray leaving the block swings closer to the flat side.", "The angle of refraction grows faster than the angle of incidence."),
       ("The light that leaves just skims along the flat side, at 90° to the normal.", "This happens at the critical angle."),
       ("No light leaves the block: all of it is reflected inside.", "Above the critical angle, there is total internal reflection.")],
      "As the angle of incidence grows, the refracted ray bends further from the normal. At the critical angle the angle of refraction is 90°, so the ray travels along the flat side. Above it, all the light is totally internally reflected.",
      ["critical angle", "total internal reflection"])
K(ORDER, ["S28-05", "S28-06", "S29-12", "S29-13", "S29-14", "S29-15", "S29-17", "S29-18", "S29-62", "S29-63", "S29-81"])

misc("S29-84", "P3.22", 2,
     "Glass has a refractive index of 1.50 and a critical angle of 42°. Water has a refractive index of 1.33. A student compares their critical angles.",
     ["Water's refractive index is smaller than the glass's.",
      "sin c = 1 ÷ n, so a smaller refractive index gives a smaller critical angle.",
      "So water's critical angle is less than 42°.",
      "So light in water is totally internally reflected at smaller angles than in glass."], 1,
     [o("A smaller refractive index gives a bigger critical angle: as n gets smaller, 1 ÷ n gets bigger.", True),
      o("A smaller refractive index gives a bigger critical angle: light is slower in a material with a smaller n.",
        why="Light travels faster in a material with a smaller n. The critical angle is bigger because 1 ÷ n gets bigger as n gets smaller."),
      o("A smaller refractive index gives a bigger critical angle: a smaller n means light bends more.",
        why="A smaller n means light bends less. The critical angle is bigger because 1 ÷ n gets bigger as n gets smaller."),
      o("A smaller refractive index gives a bigger critical angle: it is measured from the surface.",
        why="The critical angle is measured from the normal. It is bigger because 1 ÷ n gets bigger as n gets smaller.")],
     "sin c = 1 ÷ n\nsin c = 1 ÷ 1.33\nsin c = 0.752\nc = 49°\nWater's critical angle is bigger than the glass's 42°.",
     ["critical angle", "refractive index"], carried=[2, 3])
K(MISC, ["S29-16", "S29-20", "S29-21", "S29-22", "S29-23", "S29-24", "S29-25", "S29-26"])

# =====================================================================
# S73 Sound and hearing
# =====================================================================
order("S73-81", "P3.25", 1, "Two students measure the speed of sound across a playing field. Put the steps of their method in order.",
      [("One student bangs two blocks together, high above her head.", "The other student must be able to see the blocks hit."),
       ("The other starts a stopwatch on seeing the blocks hit.", "Light arrives almost at once, so this marks when the bang is made."),
       ("The same student stops the stopwatch on hearing the bang.", "The sound has now crossed the field."),
       ("They repeat this several times and work out the mean time.", "A mean reduces the effect of random errors, such as reaction time."),
       ("They divide the measured distance by the mean time.", "Speed = distance ÷ time.")],
      "Light arrives almost at once, so timing starts when the blocks are seen to hit and stops when the bang is heard. Repeat and take a mean, then speed = distance ÷ mean time.",
      ["speed of sound", "mean", "stopwatch"])
K(ORDER, ["S73-10", "S73-12", "S73-13", "S73-16", "S73-17", "S73-18", "S73-22", "S73-23", "S73-25", "S73-61", "S73-64"])

misc("S73-82", "P3.25", 2,
     "Two students measure the speed of sound across a playing field, timing a bang with a stopwatch. One of them plans how to get a better result.",
     ["Stand at least 100 m apart, so the time is long enough to measure.",
      "Repeat the timing several times and work out the mean.",
      "Bang the blocks together as hard as possible, so the bang is easy to hear.",
      "A louder bang also travels faster, so it reaches the timer sooner than a quiet bang would."], 3,
     [o("A louder bang is easier to hear, but no faster: its speed depends on the air, not the loudness.", True),
      o("A louder bang is easier to hear, but no faster: its extra energy is lost in the first few metres.",
        why="The loud bang keeps its extra energy far enough to be heard clearly. Its speed is the same because the speed of sound depends on the air, not on the loudness."),
      o("A louder bang is easier to hear, but no faster: a bigger amplitude is cancelled by a lower frequency.",
        why="Loudness doesn't change the frequency. The speed of sound depends on the air, not on the loudness."),
      o("A louder bang is easier to hear, but no faster: sound always travels at its speed in a vacuum.",
        why="Sound can't travel through a vacuum at all. Its speed depends on the air, not on the loudness.")],
     "The speed of sound is set by the air it travels through, mainly its temperature, not by how loud the sound is. A loud bang is still worth making, so that it is easy to hear.",
     ["speed of sound", "loudness"])
K(MISC, ["S24-04", "S24-61", "S73-12", "S73-13", "S73-15", "S73-16", "S73-26"])

multi("S73-83", "P3.24", 1,
      "A loudspeaker cone vibrates strongly, 30 000 times each second, but a teenager with healthy hearing hears nothing. A student explains why. Which statements would score marks? Choose all that apply.",
      [o("30 000 vibrations each second is a frequency of 30 000 Hz.", True),
       o("Its frequency is above the top of the range of human hearing.", True),
       o("The cone vibrates too fast to make the air around it vibrate.",
         why="The cone does make the air vibrate, so a sound wave is sent out. Its frequency is just too high for humans to hear."),
       o("Sound of such a high frequency can't travel through air at all.",
         why="It travels through air as a sound wave. 30 000 Hz is above 20 000 Hz, the top of the range of human hearing."),
       o("The sound is too quiet, as its amplitude is too small.",
         why="The cone vibrates strongly, so the sound isn't quiet. Its frequency is too high for humans to hear."),
       o("Humans can hear sounds only up to about 2000 Hz.",
         why="The range of human hearing goes up to 20 000 Hz. 30 000 Hz is above that.")],
      "30 000 vibrations each second is a frequency of 30 000 Hz. Humans can hear from 20 Hz to 20 000 Hz, so this sound is too high to hear, however loud it is.",
      ["range of human hearing", "frequency"])
K(SCORE, ["S73-01", "S73-02", "S73-03", "S73-05", "S73-06", "S73-07", "S73-09", "S73-24", "S73-63", "S74-19"])

twotier("S73-84", "P3.25", 2,
        "A student claps in time with the echoes from a tall wall 85 m away. She then moves back until she is 170 m from the wall.",
        "How does the time between claps change?",
        [o("It doubles", True),
         o("It stays the same", why="The sound now travels twice as far to the wall and back, at the same speed, so it takes twice as long."),
         o("It halves", why="The sound has further to go, not less far. Twice the distance at the same speed takes twice the time.")],
        "Why?",
        [o("The sound travels twice as far, at the same speed.", True, sup="It doubles"),
         o("The speed of sound goes up over a longer distance.", why="The speed of sound is set by the air, not by the distance. Twice as far at the same speed takes twice as long.", sup="It stays the same"),
         o("The echo comes back at once, however far away the wall is.", why="Sound takes time to travel: twice as far at the same speed takes twice as long.", sup="It stays the same"),
         o("A fainter echo from further away is heard sooner.", why="Loudness doesn't change the speed. The echo has twice as far to travel, so it takes twice as long.", sup="It halves")],
        "Between claps the sound goes to the wall and back. At 170 m it travels 340 m instead of 170 m, at the same speed, so the time between claps doubles.",
        ["echo", "speed of sound"])
K(TWO, ["S27-42", "S73-11", "S73-21", "S73-29", "S73-62"])

# =====================================================================
# S74 Oscilloscope traces
# =====================================================================
order("S74-81", "P3.27", 2,
      "A student uses a microphone and an oscilloscope to find the frequency of the note from a tuning fork. Put the steps in order.",
      [("Connect the microphone to the oscilloscope and hold it near the fork.", "The microphone turns the sound into a changing voltage."),
       ("Adjust the time base until a few complete waves fill the screen.", "Then the waves are easy to count and measure."),
       ("Count the squares across one complete wave.", "One complete wave takes one time period."),
       ("Multiply by the time base, in seconds per square, to get the time period.", "Each square across shows a set time."),
       ("Use f = 1 ÷ T to work out the frequency.", "The frequency is the number of waves each second.")],
      "The microphone turns the sound into a trace. With a few waves on the screen, the squares across one wave × the time base gives the time period, T. Then f = 1 ÷ T.",
      ["oscilloscope", "time base", "frequency"])
K(ORDER, ["S74-01", "S74-02", "S74-04", "S74-06", "S74-12", "S74-13", "S74-14", "S74-15", "S74-16", "S74-61", "S74-62", "S74-64"])

misc("S74-82", "P3.29", 2,
     "A guitar string is plucked gently, then plucked harder. Its sound is shown on an oscilloscope with the same settings each time. A student explains how the trace changes.",
     ["Plucked harder, the string vibrates with a bigger amplitude.",
      "So the second sound is louder.",
      "A louder sound has a higher frequency, so the waves on the trace are closer together.",
      "So the second note sounds higher than the first."], 2,
     [o("The waves stay the same distance apart: loudness depends on amplitude, so only their height changes.", True),
      o("The waves stay the same distance apart: the louder sound travels faster, which cancels out the change.",
        why="Loudness doesn't change the speed of sound. The waves stay the same distance apart because the frequency is the same: only the amplitude has changed."),
      o("The waves stay the same distance apart: the oscilloscope changes its time base to suit each sound.",
        why="The settings stay the same. The waves stay the same distance apart because the frequency is the same: only the amplitude has changed."),
      o("The waves stay the same distance apart: a louder sound has a longer wavelength, keeping f fixed.",
        why="The wavelength doesn't change either. Loudness depends on amplitude, so only the height of the waves changes.")],
     "Loudness depends on the amplitude of vibration, and pitch on its frequency. Plucking harder gives a bigger amplitude but the same frequency, so the trace has taller waves, the same distance apart, and the note has the same pitch.",
     ["amplitude", "loudness", "pitch"], carried=[3])
K(MISC, ["S74-20", "S74-21", "S74-24", "S74-25", "S74-26", "S74-27", "S74-28", "S74-29", "S74-30", "S74-63"])

multi("S74-83", "P3.27", 2,
      "On an oscilloscope trace of a note, one complete wave spans 5 squares. The time base is 0.4 ms per square. A student works out the frequency. Which steps would score marks? Choose all that apply.",
      [o("T = 5 × 0.4 ms", True),
       o("T = 0.0020 s", True),
       o("f = 1 ÷ 0.0020", True),
       o("f = 5 × 0.4 ms",
         why="5 × 0.4 ms is the time for one wave, the time period, not the frequency."),
       o("f = 1 ÷ 2.0",
         why="The time period must be in seconds: 2.0 ms is 0.0020 s."),
       o("T = 5 ÷ 0.4 ms",
         why="Multiply the squares by the time per square: 5 × 0.4 ms = 2.0 ms.")],
      "T = 5 × 0.4 ms\n= 2.0 ms\n= 0.0020 s\nf = 1 ÷ T\nf = 1 ÷ 0.0020\n= 500 Hz",
      ["time base", "time period", "frequency"])
K(SCORE, ["S74-06", "S74-10", "S74-11", "S74-12", "S74-13", "S74-15", "S74-16", "S74-61", "S74-64", "S74-81"])

twotier("S74-84", "P3.28", 1, "Tuning fork P vibrates 256 times each second. Tuning fork Q vibrates 512 times each second.",
        "Which fork gives the higher-pitched note?",
        [o("Fork Q", True),
         o("Fork P", why="P vibrates fewer times each second, so its frequency is lower, and so is its pitch."),
         o("Both the same", why="Pitch depends on the frequency of vibration, and Q's is twice P's.")],
        "Why?",
        [o("Pitch depends on frequency, which is higher for fork Q.", True, sup="Fork Q"),
         o("Pitch depends on amplitude, which is higher for fork P.", why="Amplitude sets the loudness, not the pitch, and neither amplitude is given. Pitch depends on frequency, and Q's is twice P's.", sup="Fork P"),
         o("Pitch depends on loudness, which is the same for both forks.", why="Loudness isn't given, and it sets how loud the note is, not its pitch. Pitch depends on frequency.", sup="Both the same"),
         o("Pitch depends on wave speed, which is higher for fork P.", why="Both sounds travel at the same speed in air. Pitch depends on frequency, and Q's is higher.", sup="Fork P")],
        "The pitch of a sound depends on the frequency of vibration of its source. Q vibrates 512 times each second (512 Hz), twice as often as P, so its note is higher.",
        ["pitch", "frequency"])
K(TWO, ["S74-20", "S74-21", "S74-22", "S74-24", "S74-25", "S74-82"])
