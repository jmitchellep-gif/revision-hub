# Waves: extra stretch (level 3) and recall (level 1) questions, 23 Dec 2026, so the target-grade mixes can be met:
# "harder" [1, 5, 4] needs 4 stretch questions that sit together on S22, S25 and S26; "easier" [5, 4, 1] needs
# 5 recall questions that sit together on S29.
# Stretch = grade 8-9 demand on the star's own spec points: a trap strong students avoid, an unfamiliar context,
# or two ideas linked. Runs after kinds.py and before zz_cross_star.py. Ids Sxx-91 upward.


def K(kind=None, nw=()):
    """Label the item just added with its kind (if any) and the families it must never share a check with."""
    it = items[-1]
    if kind:
        it["kind"] = kind
    if nw:
        it["not_with"] = sorted(set(it.get("not_with", []) + list(nw)))


def misc(id, spec, level, stem, lines, wrong, options, fb, kt, carried=None):
    """Spot the misconception: wrong = the first line with the misconception; carried = later knock-on lines."""
    d = dict(id=id, star=id.split("-")[0], spec=spec, type="spot", level=level, stem=stem, lines=lines, wrong=wrong,
             fix={"q": "What should that line say?", "options": options}, feedback=fb, key_terms=kt)
    if carried:
        d["carried"] = carried
    add(**d)


TWO, SCORE, MISC = "Explain, in two steps", "Choose the statements that score", "Spot the misconception"

# =====================================================================
# S22 Wave basics (stretch)
# =====================================================================
twotier("S22-91", "P3.2", 3,
        "A long slinky lies flat on a smooth table. A student moves one end quickly left and right across the table, again and again, without lifting it. A wave travels along the slinky, away from her hand.",
        "What type of wave is this?",
        [o("Transverse", True),
         o("Longitudinal", why="The coils move left and right, at right angles to the slinky, and the wave travels along it. That makes it transverse.")],
        "Why?",
        [o("The coils vibrate at right angles to the direction the wave travels.", True, sup="Transverse"),
         o("A transverse wave needs its coils to move up and down.",
           why="Transverse means the vibrations are at right angles to the direction of travel. Side to side counts, as long as it is across the slinky.", sup="Longitudinal"),
         o("The coils stay flat on the table, which is the way the wave goes.",
           why="Staying flat on the table doesn't decide it. Compare the vibration with the direction of travel: left and right is at right angles to it.", sup="Longitudinal"),
         o("The coils travel along the slinky, away from her hand.",
           why="The coils don't travel with the wave: each one moves left and right about its own place. Only the wave moves along.", sup="Longitudinal")],
        "Transverse waves vibrate at right angles to the direction the wave travels; longitudinal waves vibrate parallel to it. The test is the angle to the direction of travel, not whether the motion is up and down.",
        ["transverse", "longitudinal", "vibration"])
K(TWO, ["S22-01", "S22-06", "S22-07", "S22-09", "S22-81"])

v = []
for t, h in [(1.5, 1.2), (2, 0.8), (2.5, 1.6), (3.5, 2.4), (4, "1.0"), (1.2, 0.6)]:
    v.append({"t": t, "h": h, "answer": 2 * t})
numeric("S22-92", "P3.3", 3,
        "A buoy bobs up and down as waves pass it. It takes {t} s to rise {h} m from its lowest point to its highest point. What is the time period of the waves?",
        "s", v,
        "Lowest point to highest point is only half of one complete wave. The buoy needs the same time again to get back down.\nTime period = 2 × {t}\n= {answer} s\nThe height it rises doesn't affect the time period.",
        ["time period", "amplitude"], wrong_from=["t", "t/2", "4*t", "h"])
K(None, ["S22-18"])

multi("S22-93", "P3.3", 3,
      "A wave has a time period of 0.02 s. Which of these are true? Choose all that apply.",
      [o("50 waves pass a point each second.", True),
       o("A crest moves on by one wavelength during each period.", True),
       o("A point on the wave goes from crest to trough in 0.02 s.",
         why="Crest to trough is only half a complete wave, so it takes half the time period: 0.01 s."),
       o("Each particle is carried one wavelength along in 0.02 s.",
         why="The particles only vibrate about their own places. It is the wave pattern, such as a crest, that moves forward one wavelength each period."),
       o("Doubling the amplitude makes the time period 0.04 s.",
         why="The amplitude doesn't set the time period. The source sets the frequency, and so the time period, whatever the amplitude."),
       o("The wave travels a distance of 0.02 m each second.",
         why="The time period is a time, not a distance. It is the time for one complete wave to pass a point.")],
      "The time period is the time for one complete wave to pass a point. In that time each crest moves on by one wavelength.\nFrequency = 1 ÷ time period\n= 1 ÷ 0.02\n= 50 Hz, so 50 waves pass each second.",
      ["time period", "frequency", "wavelength", "amplitude"])
K(None, ["S22-13", "S22-14", "S22-21", "S22-82", "S22-25", "S22-63", "S22-84"])

twotier("S22-94", "P3.4", 3,
        "A student says: 'Waves transfer energy without transferring matter. So sound waves don't need any matter, and can travel through a vacuum.'",
        "Is the student right?",
        [o("No", True),
         o("Yes", why="Sound can't travel through a vacuum. It carries no matter along, but it needs particles to pass its vibrations on.")],
        "Why?",
        [o("Sound is passed on by vibrating particles, which don't travel with it.", True, sup="No"),
         o("Sound carries air along with it, so it needs air to carry.",
           why="Sound carries no air along: each particle vibrates about its own place. It needs particles to pass the vibrations on.", sup="No"),
         o("No matter is carried, so nothing is needed between the places.",
           why="Carrying no matter isn't the same as needing none. Sound needs particles to vibrate, though they stay in about the same place.", sup="Yes"),
         o("Sound carries only energy, so it can cross any gap.",
           why="Light can cross a vacuum, but sound can't. Sound passes energy from particle to particle, so it needs a material.", sup="Yes")],
        "Waves transfer energy and information without transferring matter. But sound is passed on by particles vibrating about their own places, so it needs a material: it can't cross a vacuum.",
        ["energy", "matter", "sound", "vacuum"])
K(TWO, ["S22-08", "S22-28", "S22-29", "S25-62", "S27-44", "S27-45", "S27-83"])

twotier("S22-95", "P3.3", 3,
        "A loudspeaker plays a steady note. Its sound wave travels through the air as compressions and rarefactions.",
        "Does this sound wave have an amplitude?",
        [o("Yes", True),
         o("No", why="Every wave has an amplitude. In sound, it is how far the air particles move from their rest positions as they vibrate.")],
        "Why?",
        [o("Its air particles move away from their rest positions and back.", True, sup="Yes"),
         o("Its amplitude is the distance from one compression to the next.",
           why="That distance is the wavelength. The amplitude is how far each particle moves from its rest position.", sup="Yes"),
         o("Only transverse waves have crests, so only they have an amplitude.",
           why="Amplitude doesn't need crests. It is the greatest distance a particle moves from its rest position, along the wave or across it.", sup="No"),
         o("Its air particles stay still, and only the pressure changes.",
           why="The air particles do move: they vibrate back and forth along the direction of travel. How far they move is the amplitude.", sup="No")],
        "Amplitude is the greatest distance a point on the wave moves from its rest position. In a longitudinal sound wave the air particles vibrate back and forth about their rest positions, so the wave has an amplitude.",
        ["amplitude", "longitudinal", "compression", "rarefaction"])
K(TWO, ["S22-04", "S22-05", "S22-11", "S22-13"])

# =====================================================================
# S25 The EM spectrum (stretch)
# =====================================================================
twotier("S25-91", "P3.11", 3,
        "White light from a lamp passes through a glass prism, which spreads it into a spectrum of colours on a screen. A thermometer placed just beyond the red end of the spectrum, where no light falls, gets warm.",
        "Which radiation warms the thermometer?",
        [o("Infrared", True),
         o("Ultraviolet", why="Ultraviolet lies beyond the violet end. Just beyond the red end is infrared, with a longer wavelength than red light."),
         o("Microwaves", why="Microwaves have longer wavelengths still, beyond infrared. Next to red light comes infrared.")],
        "Why?",
        [o("Infrared lies next to red light, with longer wavelengths.", True, sup="Infrared"),
         o("Infrared has a shorter wavelength than red light, so it comes next.",
           why="Infrared has a longer wavelength and a lower frequency than red light. That is why it sits just beyond the red end.", sup="Infrared"),
         o("Ultraviolet has a longer wavelength than red light, so it comes next.",
           why="Ultraviolet has a shorter wavelength than violet light, so it lies beyond the other end of the spectrum.", sup="Ultraviolet"),
         o("Microwaves have the next longest wavelength after red light.",
           why="Infrared lies between red light and microwaves. Microwaves have a lower frequency still.", sup="Microwaves")],
        "In order of increasing wavelength: ultraviolet, violet … red, infrared. Infrared sits just beyond red light, with a longer wavelength and lower frequency, and warms what absorbs it.",
        ["infrared", "wavelength", "visible spectrum"])
K(TWO, ["S25-21", "S25-23", "S25-24", "S25-25", "S25-30", "S25-63"])

misc("S25-92", "P3.10", 3, "A student writes about the named parts of the electromagnetic spectrum.",
     ["Each named part covers a range of wavelengths.",
      "Between one named part and the next, there is a gap with no waves.",
      "So no wave has a wavelength between those of ultraviolet and x-rays.",
      "All the parts travel at the same speed in a vacuum."], 1,
     [o("There are no gaps: the spectrum is continuous, one part merging into the next.", True),
      o("There are no gaps: radio waves fill the spaces between the other parts.",
        why="Radio waves are one part of the spectrum, at the long-wavelength end. There are no gaps because the spectrum is continuous."),
      o("There are no gaps: every named part covers the same range of wavelengths.",
        why="The parts cover very different ranges. There are no gaps because the spectrum is continuous."),
      o("There are no gaps: x-rays and ultraviolet have exactly the same wavelengths.",
        why="X-rays have shorter wavelengths than ultraviolet. There are no gaps because the spectrum is continuous, so one merges into the other.")],
     "The electromagnetic spectrum is continuous: the wavelengths change smoothly, with no gaps. The names are labels for ranges, and neighbouring parts merge into each other.",
     ["electromagnetic spectrum", "continuous"], carried=[2])
K(MISC, ["S25-09", "S25-61"])

# =====================================================================
# S26 Uses and dangers of EM waves (stretch)
# =====================================================================
twotier("S26-91", "P3.12", 3,
        "Surgical gloves are sealed in packets, packed into thick cardboard boxes, then sterilised through the box. A student suggests shining a strong ultraviolet lamp on the boxes instead of using gamma rays.",
        "Would ultraviolet sterilise the gloves inside the boxes?",
        [o("No", True),
         o("Yes", why="Ultraviolet would kill bacteria on the outside of the box, but it can't get through to the gloves inside.")],
        "Why?",
        [o("Gamma rays pass through the box; ultraviolet is absorbed by it.", True, sup="No"),
         o("Ultraviolet can't kill bacteria, even on a bare surface.",
           why="Ultraviolet can kill bacteria on a bare surface. The problem is that it is absorbed by the box, so it never reaches the gloves.", sup="No"),
         o("Both kill bacteria, and both pass through cardboard.",
           why="Gamma rays pass through the box, but ultraviolet is absorbed by it, so it can't reach the gloves inside.", sup="Yes"),
         o("Ultraviolet has a higher frequency than gamma rays, so it can kill more bacteria.",
           why="Gamma rays have the highest frequency in the spectrum. They pass through the box, which ultraviolet can't.", sup="Yes")],
        "Gamma rays are used to sterilise medical equipment because they pass through the box and sealed packets and kill bacteria on the equipment inside. Ultraviolet is absorbed at surfaces, so it can't reach inside.",
        ["gamma rays", "ultraviolet", "sterilising"])
K(TWO, ["S26-11", "S26-14", "S26-15", "S26-28", "S26-33", "S26-83"])

mcq("S26-92", "P3.13", 3,
    "Microwaves are used both to cook food and to send signals to and from satellites. Food in a microwave oven gets hot, but a person standing next to a satellite TV dish on a house is not harmed. Why?",
    [o("The signal reaching the dish is far weaker than the microwaves in the oven.", True),
     o("Microwaves from a satellite travel too fast to heat up anything they reach.",
       why="All electromagnetic waves travel at the same speed. The difference is how much energy reaches you: the signal is far weaker."),
     o("Microwaves can heat the water in food, but never the tissue of a human body.",
       why="Too much exposure to microwaves does heat body tissue from the inside. A satellite signal is simply far too weak to do it."),
     o("Microwaves sent to a satellite dish can't pass through skin or through clothes.",
       why="Microwaves can pass into the body; that is why too much is harmful. A satellite signal is safe because it is so weak.")],
    "The danger comes from excessive exposure. A microwave oven traps strong microwaves inside its metal case, enough to heat food. A satellite signal is very weak, far too weak to heat body tissue.",
    ["microwaves", "excessive exposure", "internal heating"])
K(None, ["S26-01", "S26-02", "S26-03", "S26-11", "S26-13", "S26-20", "S26-21", "S26-22", "S26-29", "S26-30"])

twotier("S26-93", "P3.13", 2,
        "Too much infrared and too much microwave radiation can both harm the body by heating it.",
        "Which one heats tissue inside the body, below the skin?",
        [o("Microwaves", True),
         o("Infrared", why="Infrared is absorbed by the skin, so too much of it burns the skin. Microwaves get further in and heat tissue inside."),
         o("Both equally", why="They are absorbed at different depths. Infrared is absorbed by the skin; microwaves get further into the body.")],
        "Why?",
        [o("Microwaves get further into the body before they are absorbed.", True, sup="Microwaves"),
         o("Infrared has a longer wavelength, so it gets further in.",
           why="Infrared has a shorter wavelength than microwaves, and it is absorbed by the skin. Microwaves get further in.", sup="Infrared"),
         o("Infrared is hotter than microwaves, so it heats more deeply.",
           why="Radiation isn't hot or cold itself. Infrared is absorbed by the skin and burns it; microwaves get further in.", sup="Infrared"),
         o("All electromagnetic waves are absorbed at the same depth.",
           why="Different parts of the spectrum get into the body to different depths. Infrared stops at the skin; microwaves get further in.", sup="Both equally")],
        "Too much infrared causes skin burns, because the skin absorbs it. Too much microwave radiation causes internal heating of body tissue, because microwaves get further into the body before they are absorbed.",
        ["infrared", "microwaves", "skin burns", "internal heating"])
K(TWO, ["S26-20", "S26-21", "S26-22", "S26-23", "S26-30", "S26-63"])

twotier("S26-94", "P3.12", 3,
        "In complete darkness, a police officer points a night-vision camera at two parked cars. One has just been driven; the other has been parked all night.",
        "Which car shows up more brightly?",
        [o("The one just driven", True),
         o("The one parked all night", why="A colder object gives out less infrared, not more. The car just driven has a hot engine, so it shows up more brightly."),
         o("Neither, as it is dark", why="A night-vision camera doesn't need visible light. It detects the infrared that every object gives out, and hotter objects give out more.")],
        "Why?",
        [o("Its hot engine gives out more infrared.", True, sup="The one just driven"),
         o("It reflects more of the visible light around it.",
           why="There is no visible light: it is completely dark. The camera detects infrared, and the hot engine gives out more.", sup="The one just driven"),
         o("Cold metal gives out more infrared than warm metal.",
           why="It is the other way round: the hotter an object, the more infrared it gives out.", sup="The one parked all night"),
         o("Objects give out infrared only when lit by sunlight.",
           why="Every object gives out infrared, day or night. Hotter objects give out more, so the car just driven shows up more brightly.", sup="Neither, as it is dark")],
        "Night-vision equipment detects infrared. Every object gives out infrared, and hotter objects give out more, so the car with the hot engine shows up most brightly.",
        ["infrared", "night vision"])
K(TWO, ["S26-07", "S26-08", "S26-09", "S26-13"])

# =====================================================================
# S29 Total internal reflection (recall)
# =====================================================================
mcq("S29-91", "P3.20", 1,
    "Optical fibres carry telephone calls and internet data under the sea. What travels along the fibre to carry the information?",
    [o("Pulses of light", True),
     o("Pulses of electric current", why="Copper wires carry electric currents. An optical fibre is made of glass, and it carries pulses of light."),
     o("Sound waves", why="Sound waves would fade out quickly. An optical fibre carries pulses of light, kept in by total internal reflection."),
     o("Radio waves", why="Radio waves travel through the air without a fibre. An optical fibre carries pulses of light.")],
    "An optical fibre carries information as pulses of light. Total internal reflection at the sides keeps the light inside the fibre, even round bends.",
    ["optical fibre", "total internal reflection"])
K(None, ["S29-02", "S29-09", "S29-61"])

mcq("S29-92", "P3.21", 1,
    "Light inside a glass block meets the boundary with air. The angle of incidence is smaller than the critical angle. What happens to most of the light?",
    [o("It refracts out into the air.", True),
     o("It is totally internally reflected.", why="That happens only when the angle of incidence is bigger than the critical angle. Below it, most of the light refracts out."),
     o("It travels along the boundary.", why="That happens only at exactly the critical angle. Below it, most of the light refracts out into the air."),
     o("It is absorbed at the boundary.", why="Glass and air are both transparent. Below the critical angle, most of the light refracts out into the air.")],
    "Below the critical angle, most of the light refracts out (a little is reflected). At the critical angle, the refracted ray travels along the boundary. Above it, all the light is totally internally reflected.",
    ["critical angle", "refraction"])
K(None, ["S29-04", "S29-15", "S29-16", "S29-21", "S29-22", "S29-83"])
