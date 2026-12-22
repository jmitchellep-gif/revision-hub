# Added 23 Dec after ChatGPT's coverage check.
twotier("S22-51", "P3.2", 2, "A cork floats on a pond. Ripples pass under it, travelling east. The cork bobs up and down, but it does not move east.",
        "What type of wave are the ripples?",
        [o("Transverse", True),
         o("Longitudinal", why="In a longitudinal wave the vibrations are along the direction the wave travels. The cork moves up and down, at right angles to it."),
         o("Neither: the wave carries the water", why="The cork stays in the same place, so the water isn't carried east. Waves transfer energy, not the water.")],
        "Why?",
        [o("The water moves at right angles to the direction the wave travels.", True, sup="Transverse"),
         o("The water moves back and forth along the direction the wave travels.", why="The cork shows the water moving up and down, not east and west.", sup="Longitudinal"),
         o("The water is squashed together and spread apart along the wave.", why="That describes compressions and rarefactions in a longitudinal wave. The cork moves up and down.", sup="Longitudinal"),
         o("The water and the cork are carried east along with the wave.", why="The cork doesn't move east, so the water isn't carried along.", sup="Neither: the wave carries the water")],
        "In a transverse wave the vibrations are at right angles to the direction the wave travels. The cork bobs up and down while the ripples travel east, so the ripples are transverse.",
        ["transverse", "vibration"])

cols("S27-51", "P3.14", 2, "A narrow beam of light hits a glass window at an angle. Some of the light goes back into the room and some goes into the glass, changing direction as it enters. Choose one answer in each column.",
     [("Light that goes back into the room", [o("Reflection", True), o("Refraction", why="Light bouncing back off a surface is reflected. Refraction is the change of direction as light enters the glass."),
                                               o("Absorption", why="Absorbed light is taken in by the glass and does not come back. Light bouncing back off a surface is reflected.")]),
      ("Light that goes into the glass", [o("Reflection", why="This light doesn't bounce back. It changes direction as it crosses into the glass: refraction."), o("Refraction", True),
                                          o("Absorption", why="Absorbed light would stop in the glass. This light carries on in a new direction: refraction.")])],
     "Light is a transverse wave that can be reflected and refracted. At the window some is reflected back into the room, and some is refracted as it enters the glass.",
     ["reflection", "refraction"])

twotier("S26-51", "P3.12", 2, "A camera takes a colour photograph of a flower in daylight.",
        "Which part of the electromagnetic spectrum forms the image?",
        [o("Visible light", True),
         o("Infrared waves", why="Infrared is used by night-vision cameras to see warm objects in the dark. A colour photograph in daylight uses visible light."),
         o("Ultraviolet waves", why="Ultraviolet is used in fluorescent lamps. A colour photograph uses visible light.")],
        "How does the light from the flower reach the camera?",
        [o("Light from the Sun reflects off the flower into the camera's lens.", True, sup="Visible light"),
         o("The warm flower gives out its own rays towards the lens.", why="A flower isn't warm enough to stand out. In daylight the camera records reflected visible light.", sup="Infrared waves"),
         o("The flower glows when sunlight shines on it.", why="A flower doesn't glow. It reflects daylight, and the camera records that visible light.", sup="Ultraviolet waves"),
         o("The camera sends out rays that bounce back off the flower.", why="A camera in daylight doesn't need to send anything out. Daylight reflected off the flower enters the lens.", sup="Infrared waves")],
        "Visible light is used in photography. Daylight reflects off the flower into the camera's lens, and the camera records the image.",
        ["visible light", "photography"])
