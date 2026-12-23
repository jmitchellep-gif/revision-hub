# Waves stars S26 Uses and dangers of EM waves (P3.12, P3.13) and S27 Light, sound and ray diagrams
# (P3.14, P3.15, P3.16, P3.23). Exec'd by tools/questions/build_topic.py with the qlib helpers.
# Original questions; misconceptions from the examiner reports (/tmp/waves/misconceptions.md). Rules: data/questions/README.md.
# Ray diagrams are described in words. Angles are measured from the normal unless a stem says otherwise.
# EM regions in Edexcel's order and wording: radio waves, microwaves, infrared, visible light, ultraviolet, x-rays, gamma rays.
# Uses and dangers kept to the spec's own list. Sterilising questions never offer x-rays as a wrong option
# (examiners credited x-rays for sterilising), and night vision / heaters never offer "damage to surface cells" as wrong for infrared.


import math as _wm
_WSUP = str.maketrans("0123456789-", "⁰¹²³⁴⁵⁶⁷⁸⁹⁻")


def wn(x, p=3):
    """A number for worked working, shown the way the page shows answers: 3 significant figures,
    standard form for very big or very small numbers, a space in numbers of 10 000 and over."""
    x = float("%.12g" % x)
    a = abs(x)
    if a and (a >= 1e6 or a < 1e-3):
        e = _wm.floor(_wm.log10(a))
        m = float("%.*g" % (p, x / 10 ** e))
        if abs(m) >= 10:
            m, e = m / 10, e + 1
        return ("%g" % m).replace("-", "−") + " × 10" + str(e).translate(_WSUP)
    s = str(int(x)) if x == int(x) else "%g" % float("%.*g" % (p, x))
    if "." not in s and len(s.lstrip("-")) > 4:
        s = s[:-3] + " " + s[-3:]
    return s.replace("-", "−")


def wb(x):
    """wn(x), in brackets when it is in standard form, so 1 ÷ (1.25 × 10⁶) reads one way only."""
    s = wn(x)
    return "(" + s + ")" if "×" in s else s


def work(item_id, fb, fields=None):
    """Worked working in a numeric item's feedback. fb: one text, or {"a": .., "b": .., "c": ..} after split().
    fields(v) returns the extra variant fields the working uses (converted units, steps); xA is the answer as shown."""
    its = [i for i in items if i["id"] == item_id or (i["id"][:-1] == item_id and i["id"][-1] in "abc")]
    assert its, item_id
    for it in its:
        for v in it["variants"]:
            v.update(fields(v) if fields else {})
            v.pop("_", None)   # "_": a check run inside fields(), not data
            v["xA"] = wn(v["answer"])
        it["feedback"] = fb[it["id"][-1]] if isinstance(fb, dict) else fb


# =====================================================================
# S26 Uses and dangers of EM waves
# =====================================================================

# ---------- P3.12 uses ----------
mcq("S26-01", "P3.12", 1, "Which part of the electromagnetic spectrum is used for {use}?",
    [o("Radio waves", True),
     o("Microwaves", why="Microwaves are used for cooking and for sending signals to and from satellites. Broadcasting and two-way radio use radio waves."),
     o("Infrared", why="Infrared is used in heaters and night-vision equipment. Broadcasting and two-way radio use radio waves."),
     o("Ultraviolet", why="Ultraviolet is used in fluorescent lamps, and too much of it harms skin and eyes. Broadcasting and two-way radio use radio waves.")],
    "Radio waves are used for broadcasting (radio and television programmes) and for communications such as two-way radios.",
    ["radio waves", "broadcasting", "communications"],
    variants=[{"use": "broadcasting programmes from a local station to homes"}, {"use": "broadcasting television programmes from a transmitter mast"},
              {"use": "the hand-held sets that police officers use to talk to each other"}, {"use": "communication between an air traffic controller and a pilot"}])

mcq("S26-02", "P3.12", 1, "{what} Which part of the electromagnetic spectrum carries these signals?",
    [o("Microwaves", True),
     o("Radio waves", why="Radio waves are used for broadcasting from transmitters on the ground. Signals to and from satellites use microwaves."),
     o("X-rays", why="X-rays are used to see inside the body and inside objects. They are absorbed by the atmosphere, so they could not reach a satellite."),
     o("Visible light", why="Visible light is used in optical fibres and photography. Clouds would block it. Satellite signals use microwaves.")],
    "Microwaves are used for satellite transmissions: they pass through the atmosphere, so they can travel between the ground and a satellite.",
    ["microwaves", "satellite"],
    variants=[{"what": "A dish on the wall of a house receives television programmes from a satellite."},
              {"what": "A ground station on Earth sends signals up to a communications satellite."},
              {"what": "A satellite phone at a remote research station sends calls up to a satellite."}],
    not_with=["S26-03"])

mcq("S26-03", "P3.12", 2, "Why are microwaves used to send signals to satellites in orbit?",
    [o("They pass through the atmosphere.", True),
     o("They are reflected by the atmosphere.", why="Waves reflected by the atmosphere would come back down to Earth and never reach the satellite."),
     o("They travel faster than other waves.", why="All electromagnetic waves travel at the same speed in a vacuum (space). Microwaves are used because they pass through the atmosphere."),
     o("They follow the curve of the Earth.", why="A satellite is above the ground station, so the signal has to go up through the atmosphere. Microwaves can do that.")],
    "Microwaves pass through the atmosphere, so they can travel between a ground station and a satellite in orbit.",
    ["microwaves", "satellite"], not_with=["S26-02"])

mcq("S26-04", "P3.12", 2, "How does a microwave oven cook food?",
    [o("Water in the food absorbs the microwaves and heats the food.", True),
     o("Air in the oven absorbs the microwaves and heats the food.", why="That is how an ordinary oven heats food. In a microwave oven the water in the food absorbs the microwaves."),
     o("The metal walls absorb the microwaves and heat the food.", why="The metal walls reflect the microwaves back into the oven. The water in the food absorbs them."),
     o("The plastic dish absorbs the microwaves and heats the food.", why="Microwaves pass through a plastic dish. It is the water in the food that absorbs them and heats up.")],
    "Water molecules in the food absorb the microwaves and gain energy, so the food heats up.",
    ["microwaves", "cooking"], not_with=["S26-29", "S26-61"])

mcq("S26-05", "P3.12", 1, "Which of these is a use of x-rays?",
    [o("Checking inside luggage at an airport", True),
     o("Cooking food quickly in an oven", why="Microwaves cook food, not x-rays. X-rays are used to see the inside of objects and bodies."),
     o("Finding a lost walker on a dark hillside", why="Night-vision cameras use infrared from the walker's warm body. X-rays are used to see inside objects and bodies."),
     o("Broadcasting radio programmes to homes", why="Broadcasting uses radio waves. X-rays are used to see inside objects and bodies.")],
    "X-rays pass through most materials but are absorbed more by dense materials, so they show the internal structure of objects, such as the contents of a suitcase, and of the body.",
    ["x-rays", "internal structure"], not_with=["S26-16"])

twotier("S26-06", "P3.12", 2, "An x-ray image shows a broken bone clearly against the muscle and skin around it.",
        "How does bone affect the x-rays, compared with soft tissue?",
        [o("It absorbs more of them", True),
         o("It lets more of them through", why="Bone is denser than soft tissue, so it absorbs more x-rays, not fewer. Fewer x-rays get through bone than through soft tissue."),
         o("It reflects more of them", why="The detector is on the far side of the body, so it records x-rays that get through. Bone stands out because it absorbs more of them.")],
        "What reaches the detector behind the bone, compared with behind the soft tissue?",
        [o("Fewer x-rays", True, sup="It absorbs more of them"),
         o("More x-rays", why="X-rays that are absorbed by the bone never reach the detector, so fewer arrive behind the bone.", sup="It lets more of them through"),
         o("Reflected x-rays", why="The detector is behind the body, on the far side from the x-ray source, so it can't receive x-rays reflected back towards the source.", sup="It reflects more of them")],
        "Bone absorbs more x-rays than soft tissue, so fewer x-rays reach the detector behind it. The bone's shape shows up, and a break shows as a gap.",
        ["x-rays", "absorb", "internal structure"], not_with=["S26-19"])

mcq("S26-07", "P3.12", 1, "{who} uses a camera to find {what} in complete darkness. Which part of the electromagnetic spectrum does the camera detect?",
    [o("Infrared", True),
     o("Visible light", why="In complete darkness there is almost no visible light to detect. A warm body gives out infrared, which the camera detects."),
     o("Ultraviolet", why="Ultraviolet is used in fluorescent lamps. Warm bodies give out infrared, which is what night-vision cameras detect."),
     o("Microwaves", why="Microwaves are used for cooking and satellite signals. Warm bodies give out infrared, which is what night-vision cameras detect.")],
    "Night-vision equipment detects infrared. Warm bodies give out more infrared than their cooler surroundings, so they show up even with no visible light.",
    ["infrared", "night vision"],
    variants=[{"who": "A police helicopter crew", "what": "a person hiding in a field"},
              {"who": "A wildlife film-maker", "what": "badgers in a wood"},
              {"who": "A mountain rescue team", "what": "a lost walker on a hillside"},
              {"who": "A security guard", "what": "an intruder in a car park"}],
    not_with=["S26-08", "S26-13"])

mcq("S26-08", "P3.12", 2, "On a cold night, a person shows up clearly on a night-vision camera. Why?",
    [o("They are warmer than the ground, so they give out more infrared.", True),
     o("They are warmer than the ground, so they give out more ultraviolet.", why="Warm objects give out infrared. Mixing up infrared and ultraviolet is a common exam mistake."),
     o("They are cooler than the ground, so they give out more infrared.", why="The person is warmer than the cold ground, and warmer objects give out more infrared, not less."),
     o("They are cooler than the ground, so they give out more ultraviolet.", why="The person is warmer than the cold ground, and warm objects give out infrared, not ultraviolet.")],
    "All objects give out infrared, and warmer objects give out more. A person is warmer than a cold background, so they stand out on an infrared camera.",
    ["infrared", "night vision"], not_with=["S26-07", "S26-13"])

typed("S26-09", "P3.12", 1, "{dev} Name the part of the electromagnetic spectrum it uses.", "One or two words",
      ["infrared", "infra red", "infrared radiation", "infrared waves", "infrared rays", "infrared light", "IR", "infra red radiation", "infra red waves", "infrared heat", "infrared heat radiation",
       "IR waves", "IR rays", "IR light", "infrared thermal radiation", "infrared IR"],
      ["ultraviolet", "UV", "microwaves", "microwave", "heat", "heat radiation", "radiation", "red", "red light", "visible light", "radio waves", "thermal radiation", "thermal"],
      ["Infrared", "infra-red", "Infra red radiation", "IR", "infared", "infrered", "infrared waves", "infra-red rays", "IR radiation", "IR waves", "IR rays", "infrared (IR)"],
      ["ultra violet", "UV", "microwaves", "heat", "light", "red", "gamma", "x-rays", "thermal", "thermal radiation"],
      "Heaters such as electric grills and patio heaters give out infrared, which warms whatever absorbs it.", ["infrared", "heater"],
      rw={"ultraviolet": "Ultraviolet is used in fluorescent lamps. Heaters give out infrared.", "UV": "UV (ultraviolet) is used in fluorescent lamps. Heaters give out infrared.",
          "microwaves": "Microwaves heat food in a microwave oven. A heater that warms by radiation uses infrared.", "microwave": "Microwaves heat food in a microwave oven. A heater that warms by radiation uses infrared.",
          "heat": "Name the part of the electromagnetic spectrum: infrared.", "heat radiation": "Name the part of the electromagnetic spectrum by its name: infrared.",
          "radiation": "Which part of the spectrum? Infrared.", "red": "Red is a colour of visible light. Heaters use infrared.", "red light": "Red light is visible light. Heaters warm you with infrared.",
          "visible light": "Some heaters glow, but they warm you with infrared.",
          "thermal radiation": "That describes what the heater gives out. Name the part of the electromagnetic spectrum: infrared.",
          "thermal": "Name the part of the electromagnetic spectrum: infrared."},
      accept_if=[["ir", "radiation"], ["ir", "waves"], ["ir", "rays"], ["infrared"]],
      reject_words=["not", "ultraviolet", "uv", "microwave", "microwaves"],
      variants=[{"dev": "A patio heater warms people sitting outside a café."}, {"dev": "An electric grill cooks the top of a slice of toast."},
                {"dev": "An electric bar heater warms a cold room."}])

mcq("S26-10", "P3.12", 2, "In a fluorescent lamp, the gas inside the tube gives out electromagnetic waves that are absorbed by a coating on the inside of the glass. The coating then gives out visible light. Which waves does the gas give out?",
    [o("Ultraviolet", True),
     o("Infrared", why="Mixing up infrared and ultraviolet is a common exam mistake. The gas gives out ultraviolet, and the coating changes it into visible light."),
     o("Visible light", why="Visible light is what the coating gives out, not what it absorbs. The gas gives out ultraviolet."),
     o("Microwaves", why="Microwaves are used for cooking and satellites. The gas in a fluorescent lamp gives out ultraviolet.")],
    "Fluorescent lamps use ultraviolet: the gas gives out ultraviolet, the coating absorbs it and gives out visible light.",
    ["ultraviolet", "fluorescent lamp"], not_with=["S26-18"])

multi("S26-11", "P3.12", 1, "Which of these pair a part of the electromagnetic spectrum with one of its uses? Choose all that apply.",
      [o("Radio waves: broadcasting", True),
       o("Ultraviolet: fluorescent lamps", True),
       o("Gamma rays: sterilising food", True),
       o("X-rays: cooking food", why="Microwaves are used for cooking. X-rays are used to see inside the body and objects."),
       o("Ultraviolet: human vision", why="We see with visible light. Ultraviolet is used in fluorescent lamps, and too much of it damages the eyes."),
       o("Microwaves: night vision", why="Night-vision equipment detects infrared, which warm bodies give out. Microwaves are used for cooking and satellite signals.")],
      "Radio waves: broadcasting and communications. Microwaves: cooking and satellites. Infrared: heaters and night vision. Visible light: optical fibres and photography. Ultraviolet: fluorescent lamps. X-rays: seeing inside objects and bodies. Gamma rays: sterilising food and medical equipment.",
      ["uses", "electromagnetic spectrum"], not_with=["S26-01", "S26-10", "S26-14", "S26-15"])

typed("S26-12", "P3.12", 2, "A doctor looks at a colour picture of the inside of a patient's stomach, sent up a thin, flexible bundle of optical fibres. Name the part of the electromagnetic spectrum that carries the picture.", "One or two words",
      ["visible light", "light", "visible", "visible light waves", "visible radiation", "light waves", "white light", "light rays", "visible light rays",
       "visible rays", "normal light", "ordinary light", "visible light radiation"],
      ["x-rays", "x ray", "infrared", "IR", "ultraviolet", "UV", "gamma rays", "microwaves", "radio waves", "lasers", "radiation"],
      ["Visible light", "light", "visible", "visable light", "visible lihgt", "visible light waves", "light rays", "visible light rays", "normal light",
       "visible spectrum", "coloured light", "light waves (visible)", "the visible part", "visible light from a lamp"],
      ["x-rays", "infra red", "UV", "gamma", "microwaves", "radiation", "rays", "infrared light", "UV light", "ultraviolet light", "not visible light",
       "x ray light", "gamma light", "laser light"],
      "Visible light is used in optical fibres: it travels along the fibres, so a doctor can see a colour picture of the inside of the body (an endoscope).",
      ["visible light", "optical fibre"],
      rw={"x-rays": "X-rays make shadow pictures of bones from outside the body. A colour picture sent along optical fibres needs visible light.",
          "x ray": "X-rays make shadow pictures of bones from outside the body. A colour picture sent along optical fibres needs visible light.",
          "infrared": "Infrared shows warmth, as in night vision. A colour picture needs visible light.", "IR": "Infrared shows warmth, as in night vision. A colour picture needs visible light.",
          "ultraviolet": "Ultraviolet is used in fluorescent lamps and damages surface cells. A colour picture needs visible light.",
          "UV": "Ultraviolet is used in fluorescent lamps and damages surface cells. A colour picture needs visible light.",
          "gamma rays": "Gamma rays are used for sterilising. A colour picture needs visible light.", "microwaves": "Microwaves are used for cooking and satellites. A colour picture needs visible light.",
          "radio waves": "Radio waves are used for broadcasting. A colour picture needs visible light.", "lasers": "Name the part of the spectrum: visible light.",
          "radiation": "Which part of the spectrum? Visible light."},
      accept_if=[["visible"], ["light"]],
      reject_words=["not", "infrared", "infra", "ir", "ultraviolet", "ultra", "uv", "x", "xray", "xrays", "gamma", "laser", "lasers", "microwave", "microwaves", "radio"])

cols("S26-13", "P3.12", 1, "Which part of the electromagnetic spectrum does each of these use? Choose one answer in each column.",
     [("Night-vision camera", [o("Infrared", True), o("Visible light", why="In the dark there is too little visible light. Night-vision cameras detect the infrared that warm bodies give out."),
                               o("Microwaves", why="Microwaves are used for cooking and satellite signals. Night-vision cameras detect the infrared that warm bodies give out.")]),
      ("Local radio station", [o("Radio waves", True), o("Microwaves", why="Microwaves are used for cooking and for satellite signals. Broadcasting from a transmitter on the ground uses radio waves."),
                               o("Gamma rays", why="Gamma rays are used to sterilise food and medical equipment. Broadcasting uses radio waves.")]),
      ("Airport luggage scanner", [o("X-rays", True), o("Gamma rays", why="Gamma rays are used to sterilise food and medical equipment. Scanners use x-rays, which pass through a suitcase and are absorbed more by dense objects."),
                                   o("Infrared", why="Infrared can't show what is inside a suitcase. X-rays pass through it and are absorbed more by dense objects.")])],
     "Infrared: night vision. Radio waves: broadcasting. X-rays: seeing the internal structure of objects, such as the contents of luggage.",
     ["infrared", "radio waves", "x-rays"], not_with=["S26-01", "S26-05", "S26-07", "S26-08", "S26-11", "S26-16"])

mcq("S26-14", "P3.12", 2, "Gamma rays are used to sterilise {food} after it has been sealed. Why does this work?",
    [o("They pass through the packaging and kill the bacteria.", True),
     o("They pass through the packaging and make the food radioactive.", why="Gamma rays do not make the food radioactive. They kill the bacteria and pass on."),
     o("They are stopped by the packaging and kill the bacteria on it.", why="Gamma rays are very penetrating, so the packaging doesn't stop them. They reach and kill bacteria in the food."),
     o("They are stopped by the packaging and make it radioactive.", why="Gamma rays are very penetrating, so the packaging doesn't stop them, and they don't make anything radioactive.")],
    "Gamma rays are very penetrating, so they pass through sealed packaging and kill bacteria inside. The food is not made radioactive, and the seal keeps it sterile.",
    ["gamma rays", "sterilising"], not_with=["S26-11", "S26-15"],
    variants=[{"food": "a packet of dried spices"}, {"food": "a punnet of fresh strawberries"}, {"food": "a tray of raw chicken"}])

mcq("S26-15", "P3.12", 1, "Surgical instruments are sealed in plastic packs and then sterilised, so they stay free of bacteria until they are used. Which part of the electromagnetic spectrum is used?",
    [o("Gamma rays", True),
     o("Ultraviolet", why="Ultraviolet can kill bacteria on a bare surface, but it can't get through the sealed pack. Gamma rays can."),
     o("Microwaves", why="Microwaves heat water. They are used for cooking, not for sterilising sealed instruments. Gamma rays are used."),
     o("Infrared", why="Infrared is used in heaters and night vision. Sealed instruments are sterilised with gamma rays, which pass through the pack.")],
    "Gamma rays are used to sterilise medical equipment: they pass through the sealed pack and kill bacteria on the instruments inside.",
    ["gamma rays", "sterilising"], not_with=["S26-11", "S26-14"])

typed("S26-16", "P3.12", 1, "{who} Name the part of the electromagnetic spectrum used to make the image.", "One or two words",
      ["x-rays", "x ray", "x-radiation", "x ray radiation", "x rays radiation", "x ray waves"],
      ["gamma", "gamma rays", "ultraviolet", "UV", "infrared", "microwaves", "radio waves", "visible light", "radiation"],
      ["X-rays", "x-ray", "xrays", "X ray", "x-raes", "X-rays radiation"],
      ["gamma rays", "UV", "infra red", "light", "ultrasound", "radiation"],
      "X-rays pass through soft tissue but are absorbed more by bone and teeth, so they show the internal structure of the body.", ["x-rays", "internal structure"],
      rw={"gamma": "Gamma rays are used to sterilise food and medical equipment. Images of bones and teeth are made with x-rays.",
          "gamma rays": "Gamma rays are used to sterilise food and medical equipment. Images of bones and teeth are made with x-rays.",
          "ultraviolet": "Ultraviolet is used in fluorescent lamps and is absorbed by the skin. Images of bones and teeth use x-rays.",
          "UV": "Ultraviolet is used in fluorescent lamps and is absorbed by the skin. Images of bones and teeth use x-rays.",
          "infrared": "Infrared shows warm objects, not the inside of the body. Images of bones and teeth use x-rays.",
          "microwaves": "Microwaves are used for cooking and satellites. Images of bones and teeth use x-rays.",
          "radio waves": "Radio waves are used for broadcasting. Images of bones and teeth use x-rays.",
          "visible light": "Visible light can't pass through the body. Images of bones and teeth use x-rays.",
          "radiation": "Which part of the spectrum? Name it: x-rays."},
      variants=[{"who": "A dentist makes an image that shows decay inside a patient's teeth."},
                {"who": "A vet makes an image that shows a broken bone inside a dog's leg."}],
      not_with=["S26-05"])

spot("S26-18", "P3.12", 2, "A student explains how a fluorescent lamp lights a room.",
     ["A current passes through the gas in the tube.", "The gas gives out ultraviolet.", "The coating on the inside of the glass reflects the ultraviolet.",
      "The coating gives out visible light, which lights the room."], 2,
     [o("The coating on the inside of the glass absorbs the ultraviolet.", True),
      o("The coating on the inside of the glass absorbs the visible light.", why="The coating gives out visible light. What it absorbs is the ultraviolet from the gas."),
      o("The coating on the inside of the glass reflects the visible light.", why="The coating doesn't reflect light from somewhere else: it makes the visible light itself, after absorbing the ultraviolet from the gas."),
      o("The coating on the inside of the glass gives out the ultraviolet.", why="The ultraviolet comes from the gas (line 2). The coating absorbs that ultraviolet and gives out visible light.")],
     "The gas gives out ultraviolet. The coating absorbs the ultraviolet and gives out visible light, so little ultraviolet escapes from the tube.",
     ["ultraviolet", "fluorescent lamp"], not_with=["S26-10"])

spot("S26-19", "P3.12", 2, "A student explains how an x-ray image of a broken arm is made.",
     ["X-rays are sent through the arm towards a detector.", "Soft tissue absorbs more x-rays than bone does.", "So fewer x-rays reach the detector behind the bone.",
      "This makes the bone show up clearly on the image."], 1,
     [o("Bone absorbs more x-rays than soft tissue does.", True),
      o("Bone reflects more x-rays than soft tissue does.", why="The detector is behind the arm, so it records x-rays that pass through. Bone stands out because it absorbs more of them."),
      o("Soft tissue reflects more x-rays than bone does.", why="Soft tissue lets most x-rays through. It is bone that stops more of them, by absorbing them."),
      o("Bone absorbs as many x-rays as soft tissue does.", why="If bone and soft tissue absorbed the same amount, the bone wouldn't stand out on the image. Bone is denser, so it absorbs more.")],
     "Bone is denser than soft tissue, so it absorbs more x-rays. Fewer x-rays reach the detector behind the bone, so the bone shows up.",
     ["x-rays", "absorb"], not_with=["S26-06"])

# ---------- P3.13 dangers ----------
cols("S26-20", "P3.13", 1, "Each of these can harm the body after too much exposure. Choose the harm for each one.",
     [("Microwaves", [o("Internal heating of body tissue", True), o("Skin burns", why="Skin burns come from infrared. Microwaves heat tissue inside the body."),
                      o("Damage to surface cells and blindness", why="That is ultraviolet. Microwaves heat tissue inside the body.")]),
      ("Infrared", [o("Skin burns", True), o("Mutations that can lead to cancer", why="Examiners report this as the commonest mistake for infrared. Infrared harms the skin by heating it, so its danger is skin burns, not mutations."),
                    o("Internal heating of body tissue", why="That is microwaves. Infrared is absorbed by the skin and burns it.")]),
      ("Ultraviolet", [o("Damage to surface cells and blindness", True), o("Internal heating of body tissue", why="That is microwaves, which pass into the body. Ultraviolet is absorbed by the skin and eyes, where it damages surface cells and can cause blindness."),
                       o("Damage to organs deep inside the body", why="Ultraviolet doesn't get deep into the body: the skin and eyes absorb it. Gamma rays are the ones that reach organs deep inside.")])],
     "Microwaves: internal heating of body tissue. Infrared: skin burns. Ultraviolet: damage to surface cells (which can lead to skin cancer) and blindness. Gamma rays: mutations that can lead to cancer.",
     ["microwaves", "infrared", "ultraviolet", "hazard"], not_with=["S26-21", "S26-22", "S26-23", "S26-24", "S26-25"])

mcq("S26-21", "P3.13", 1, "What harm can too much exposure to microwaves do to the human body?",
    [o("Heating of tissue inside the body", True),
     o("Burns on the surface of the skin", why="Skin burns are the danger from infrared. Microwaves pass into the body and heat tissue inside it."),
     o("Mutations in body cells that cause cancer", why="Cancer and mutation are the danger from gamma rays. Microwaves heat tissue inside the body."),
     o("Sunburn of the skin's surface cells", why="That is the danger from ultraviolet. Microwaves pass into the body and heat tissue inside it.")],
    "Microwaves pass into the body and are absorbed by the water in its tissues, heating them from the inside: internal heating of body tissue.",
    ["microwaves", "internal heating"], not_with=["S26-20", "S26-22", "S26-29"])

_heat = ["heat", "heats", "heating", "heated", "cook", "cooks", "cooking", "cooked", "warm", "warms", "warming", "warmed",
         "overheat", "overheats", "overheating", "overheated"]
_where = ["internal", "internally", "inside", "within", "organ", "organs", "tissue", "tissues"]
typed("S26-22", "P3.13", 2, "Too much exposure to microwaves is harmful. What do microwaves do to the body?", "A few words",
      ["internal heating", "internal heating of body tissue", "heats internal organs", "heats tissue inside the body", "they heat your insides",
       "heating of internal organs", "they cook you from the inside", "heat the body from inside", "they heat up body tissue", "internal heating of tissue",
       "heats the inside of your body", "they heat up your organs", "they heat the water in your body"],
      ["burns", "skin burns", "burn", "cancer", "mutation", "mutations", "cell damage", "heats the skin", "damage to surface cells", "heat", "heating", "blindness", "sunburn", "internal heating of cells"],
      ["Internal heating", "internal heating of body tissue", "They heat up tissue inside you", "they heat the water inside your body", "heats your internal organs", "heats the body from the inside",
       "they heat up the water in your body tissue", "cooks your organs", "internal heting", "warms up tissue inside the body", "heating of tissues",
       "overheating of organs", "they overheat your insides", "internal overheating of body tissue"],
      ["they burn your skin", "skin cancer", "burns", "cancer", "they cause mutations", "damage to surface cells", "heat", "heats the skin surface", "heating",
       "they do not heat tissue", "they damage cells", "blindness", "burns your organs", "heats your cells", "internal heating of cells"],
      "Microwaves pass into the body and heat tissue inside it (internal heating of body tissue). Examiners did not credit burns, cancer or mutation for microwaves.",
      ["microwaves", "internal heating"],
      rw={"burns": "Burns are the danger from infrared. Microwaves heat tissue inside the body.", "skin burns": "Skin burns are the danger from infrared. Microwaves heat tissue inside the body.",
          "burn": "Burns are the danger from infrared. Microwaves heat tissue inside the body.",
          "cancer": "Cancer is the danger from gamma rays. Microwaves heat tissue inside the body.", "mutation": "Mutation is the danger from gamma rays. Microwaves heat tissue inside the body.",
          "mutations": "Mutation is the danger from gamma rays. Microwaves heat tissue inside the body.",
          "cell damage": "Too vague. Say what microwaves do: they heat tissue inside the body.", "heats the skin": "Microwaves pass through the skin and heat tissue inside the body.",
          "damage to surface cells": "That is ultraviolet. Microwaves heat tissue inside the body.",
          "heat": "Say where: microwaves heat tissue inside the body.", "heating": "Say where: microwaves heat tissue inside the body.",
          "blindness": "Blindness is linked to ultraviolet. Microwaves heat tissue inside the body.", "sunburn": "Sunburn is caused by ultraviolet. Microwaves heat tissue inside the body.",
          "internal heating of cells": "Examiners did not accept 'cells' here. Say body tissue or organs: internal heating of body tissue."},
      accept_if=[[h, w] for h in _heat for w in _where] + [[h, "water", "body"] for h in _heat],
      reject_words=["not", "dont", "doesnt", "skin", "surface", "burn", "burns", "cancer", "mutation", "mutations", "outside", "cell", "cells"],
      not_with=["S26-20", "S26-21"])

mcq("S26-23", "P3.13", 1, "{who} What harm can too much infrared do to the body?",
    [o("Burns to the skin's surface", True),
     o("Burns to organs deep inside", why="Heating deep inside the body is the danger from microwaves, which pass into the body. Infrared is absorbed by the skin and burns it."),
     o("Mutations in the skin's surface", why="Cancer and mutation are the dangers from gamma rays. Examiners report this as a common mistake for infrared. Infrared heats the skin and burns it."),
     o("Mutations in organs deep inside", why="That is the danger from gamma rays, which pass deep into the body. Infrared is absorbed by the skin and burns it.")],
    "Infrared is absorbed by the skin and heats it, so too much causes skin burns. Write 'skin burns', not just 'burns'. Examiners did not accept sunburn or skin cancer for infrared: those come from ultraviolet.",
    ["infrared", "skin burns"], not_with=["S26-09", "S26-20", "S26-63"],
    variants=[{"who": "A person stands very close to a large bonfire."}, {"who": "A cook leans over a very hot grill."},
              {"who": "A worker stands next to an open furnace."}])

mcq("S26-24", "P3.13", 1, "{who} What harm can too much ultraviolet do to the body?",
    [o("Damage to surface cells and to the eyes", True),
     o("Heating of tissue deep inside the body", why="Internal heating is the danger from microwaves. Ultraviolet is absorbed at the surface of the body."),
     o("Burns to the skin caused by heating", why="Burns from heating are caused by infrared. Ultraviolet damages surface cells and can cause blindness."),
     o("Mutations in cells deep inside organs", why="Ultraviolet doesn't reach deep inside the body: it is absorbed by the skin and eyes. Gamma rays can reach organs.")],
    "Ultraviolet is absorbed by the skin and eyes. Too much damages surface cells (sunburn, and it can lead to skin cancer) and can cause blindness.",
    ["ultraviolet", "surface cells", "blindness"], not_with=["S26-20", "S26-25"],
    variants=[{"who": "A person lies in strong sunshine all afternoon."}, {"who": "A person uses a sunbed far too often."},
              {"who": "A welder works without a face shield."}])

typed("S26-25", "P3.13", 1, "Which part of the electromagnetic spectrum, given out by the Sun and by sunbeds, can damage the surface cells of the skin and cause blindness?", "One word",
      ["ultraviolet", "ultra violet", "UV", "ultraviolet radiation", "ultraviolet light", "ultraviolet rays", "ultraviolet waves", "UV light", "UV rays", "UV radiation",
       "UVA", "UVB", "UVC", "UV-A", "UV-B", "UV-C", "UVA rays", "UVB rays", "UVC rays", "UVA and UVB", "UV waves", "ultraviolet radiation from the sun"],
      ["infrared", "infra red", "IR", "x-rays", "gamma rays", "gamma", "microwaves", "visible light", "radiation", "violet", "violet light", "sunlight"],
      ["Ultraviolet", "ultra-violet", "UV", "ultravoilet", "ultravilet", "UV rays", "ultraviolet radiation", "UVA", "UVB", "UV-B", "UVA rays",
       "ultraviolet radiation from the sun", "UVC", "UV from the sun", "ultraviolet rays from the Sun and sunbeds", "the UV in sunlight", "ultra violet light"],
      ["infrared", "infra-red", "IR", "x-rays", "gamma", "violet", "light", "sunlight", "infrared not ultraviolet", "not ultraviolet", "UV and infrared"],
      "Ultraviolet damages surface cells of the skin and the eyes. Mixing up infrared and ultraviolet is a common exam mistake.", ["ultraviolet"],
      rw={"infrared": "Infrared causes skin burns by heating. Damage to surface cells and blindness come from ultraviolet.",
          "infra red": "Infrared causes skin burns by heating. Damage to surface cells and blindness come from ultraviolet.",
          "IR": "Infrared causes skin burns by heating. Damage to surface cells and blindness come from ultraviolet.",
          "x-rays": "X-rays pass into the body. Damage to surface cells and blindness come from ultraviolet.",
          "gamma rays": "Gamma rays pass deep into the body and cause mutations. Damage to surface cells and blindness come from ultraviolet.",
          "gamma": "Gamma rays pass deep into the body and cause mutations. Damage to surface cells and blindness come from ultraviolet.",
          "microwaves": "Microwaves heat tissue inside the body. Damage to surface cells and blindness come from ultraviolet.",
          "visible light": "Visible light is what we see with. Damage to surface cells and blindness come from ultraviolet.",
          "radiation": "Which part of the spectrum? Ultraviolet.", "violet": "Violet is a colour of visible light. The answer is just beyond it: ultraviolet.",
          "violet light": "Violet is visible light. The answer is just beyond it: ultraviolet.", "sunlight": "Name the part of the spectrum in sunlight that does this: ultraviolet."},
      accept_if=[["ultraviolet"], ["uv"], ["ultra", "violet"], ["uva"], ["uvb"], ["uvc"]],
      reject_words=["not", "infrared", "infra", "ir", "x", "xrays", "gamma", "microwaves", "visible"],
      not_with=["S26-20", "S26-24", "S26-27", "S26-31"])

twotier("S26-26", "P3.13", 2, "A worker is exposed to too much gamma radiation.",
        "How far into the body can the gamma rays reach and damage cells?",
        [o("Deep inside, as far as the internal organs", True),
         o("No further than the skin's outer layer", why="That is ultraviolet, which the skin absorbs. Gamma rays are very penetrating: they can damage cells at the surface and deep inside the body."),
         o("Nowhere, as they pass through harmlessly", why="Most gamma rays do pass through, but some are absorbed on the way. Those can damage cells all through the body.")],
        "Why?",
        [o("Gamma rays are very penetrating, so most get past the skin.", True, sup="Deep inside, as far as the internal organs"),
         o("Gamma rays are very penetrating, so none are absorbed in the body.", why="Most gamma rays pass straight through, but not all. The ones absorbed on the way can damage cells and cause mutations.", sup="Nowhere, as they pass through harmlessly"),
         o("Gamma rays are strongly absorbed, so the skin stops nearly all of them.", why="That describes ultraviolet. Thin materials like skin barely affect gamma rays, so they reach organs deep inside.", sup="No further than the skin's outer layer"),
         o("Gamma rays are too weakly ionising to damage living cells.", why="Gamma rays are the least ionising of alpha, beta and gamma, but they are still ionising enough to damage cells and cause mutations.", sup="Nowhere, as they pass through harmlessly")],
        "Gamma rays are very penetrating, so they reach cells deep inside the body. They can cause mutations in those cells, which can lead to cancer.",
        ["gamma rays", "mutation", "cancer"], not_with=["S26-30", "S26-32"])

multi("S26-27", "P3.13", 2, "Which of these reduce the risk of harm from ultraviolet in strong sunshine? Choose all that apply.",
      [o("Putting on sunscreen", True),
       o("Covering the skin with clothing", True),
       o("Wearing sunglasses that block UV", True),
       o("Using a sunbed instead of sunbathing", why="Sunbeds give out ultraviolet too, so this doesn't reduce the risk."),
       o("Staying out longer on cloudy days", why="Much of the ultraviolet still gets through cloud. Staying out longer adds to the exposure."),
       o("Drinking plenty of water in the sun", why="Water helps you stay cool and avoid dehydration, but it doesn't stop ultraviolet reaching the skin and eyes.")],
      "Reduce ultraviolet exposure: sunscreen, clothing and hats, sunglasses that block ultraviolet, and less time in strong sun.",
      ["ultraviolet", "protection"], not_with=["S26-31"])

mcq("S26-28", "P3.13", 1, "{who} How are they protected from the gamma rays?",
    [o("A thick wall of concrete around the source", True),
     o("A few millimetres of aluminium around the source", why="A few millimetres of aluminium stops beta particles, but gamma rays pass through it almost unchanged. Thick lead or concrete is needed."),
     o("A sheet of paper or card around the source", why="Paper stops alpha particles. Gamma rays are very penetrating and pass straight through it."),
     o("A thick layer of plastic around the source", why="Plastic has a low density, so even a thick layer lets most gamma rays through. Thick lead or concrete is needed.")],
    "Gamma rays are very penetrating, so workers are shielded by thick lead or concrete, kept at a distance, and exposed for as short a time as possible.",
    ["gamma rays", "protection", "shielding"], not_with=["S26-11", "S26-14", "S26-15", "S26-30", "S26-64"],
    variants=[{"who": "Workers run a factory that sterilises food with gamma rays."}, {"who": "Hospital staff work near a machine that treats cancer with gamma rays."},
              {"who": "Workers run a plant that sterilises medical equipment with gamma rays."}])

mcq("S26-29", "P3.13", 2, "A microwave oven has a metal case and a metal mesh in its glass door. Why?",
    [o("It reflects microwaves back in, so the user's body is not heated inside.", True),
     o("It reflects microwaves back in, so the user's cells do not mutate.", why="Mutation and cancer are the dangers from gamma rays. The danger from microwaves is internal heating of body tissue."),
     o("It absorbs the microwaves, so the user's body is not heated inside.", why="Metal reflects microwaves; it doesn't absorb them. The case and mesh send the microwaves back into the oven, so they stay inside."),
     o("It absorbs the microwaves, so the user's cells do not mutate.", why="Metal reflects microwaves back in, and the danger from microwaves is internal heating, not mutation.")],
    "Metal reflects microwaves, so the case and the door mesh keep them inside the oven. Microwaves escaping could heat the user's body tissue from inside.",
    ["microwaves", "internal heating", "protection"], not_with=["S26-04", "S26-20", "S26-21", "S26-22"])

spot("S26-30", "P3.13", 2, "A student writes about the dangers of electromagnetic waves.",
     ["Gamma rays are stopped by the skin and can damage its surface cells.", "Microwaves pass into the body and can heat the tissue inside it.",
      "Infrared is absorbed by the skin and can burn it.", "Ultraviolet can damage the eyes and cause blindness."], 0,
     [o("Gamma rays pass deep into the body and can cause mutations in cells.", True),
      o("Gamma rays are absorbed near the surface and can cause mutations in cells.", why="Gamma rays are very penetrating: skin barely affects them, so they reach cells deep inside the body as well as near the surface."),
      o("Gamma rays pass deep into the body and can heat the tissue there.", why="Internal heating is the danger from microwaves. Gamma rays cause mutations, which can lead to cancer."),
      o("Gamma rays are absorbed near the surface and can heat the tissue there.", why="Heating the skin is how infrared burns. Gamma rays are very penetrating: they reach deep inside the body and cause mutations.")],
     "Gamma rays are very penetrating: they reach cells deep inside the body and can cause mutations and cancer. The other three lines are right.",
     ["gamma rays", "mutation", "cancer"], not_with=["S26-20", "S26-21", "S26-22", "S26-23", "S26-24", "S26-25", "S26-26", "S26-28", "S26-32"])

_uvp = [["sunscreen"], ["suncream"], ["sun", "cream"], ["sunblock"], ["sun", "block"], ["sun", "screen"], ["lotion"], ["clothes"], ["clothing"], ["cover"], ["covering"], ["covered"],
        ["hat"], ["cap"], ["shade"], ["shady"], ["tree"], ["indoors"], ["inside"], ["sunglasses"], ["goggles"], ["limit"], ["limiting"], ["less", "time"], ["shorter"], ["reduce", "time"],
        ["avoid", "sun"], ["avoiding", "sun"], ["long", "sleeves"], ["shirt"], ["umbrella"], ["parasol"], ["avoid", "sunlight"], ["avoid", "sunshine"], ["avoid", "midday"],
        ["avoid", "out"], ["avoid", "between"], ["factor"], ["spf"], ["out", "of", "sun"], ["out", "of", "sunlight"], ["out", "of", "sunshine"], ["direct", "sunlight"],
        ["dont", "go", "sun"], ["dont", "stay", "sun"], ["dont", "sunbathe"], ["dont", "long"], ["dont", "midday"], ["dont", "between"],
        ["not", "go", "sun"], ["not", "stay", "sun"], ["not", "sunbathe"], ["not", "long"], ["not", "midday"], ["not", "between"]]
typed("S26-31", "P3.13", 1, "Give one way a person can reduce the risk of harm from the ultraviolet in strong sunshine.", "A few words",
      ["sunscreen", "wear sunscreen", "sun cream", "suncream", "put on sun cream", "sunblock", "cover up", "wear clothes that cover the skin", "wear a hat",
       "stay in the shade", "stay indoors", "wear sunglasses", "limit time in the sun", "spend less time in the sun", "stay out of the sun", "avoid the midday sun",
       "dont go out at midday", "dont stay in the sun too long", "dont sunbathe", "dont stay out in the sun for long", "use sun lotion", "suntan lotion", "wear a cap",
       "wear dark glasses", "dark glasses", "no sunbathing", "no sunbathing at midday", "no sunbathing in strong sunshine", "no going out at midday",
       "no going out in the midday sun", "no long periods in the sun"],
      ["sunbed", "use a sunbed", "stay out longer", "drink water", "go in the sun when it is cloudy", "lead", "wear lead",
       "dont use sunscreen", "dont wear sunscreen", "dont wear a hat", "no sunscreen", "not wearing sunscreen", "dont use sun cream",
       "do not use sunscreen", "do not wear sunscreen", "do not wear a hat"],
      ["Wear sunscreen", "Put on sun cream", "sunscrean", "Cover your skin with clothes", "wear a hat", "Stay in the shade", "Stay indoors at midday",
       "sunglasses that block UV", "Spend less time in the sun", "don't go out at midday", "avoid sunlight", "wear more sunscreen", "put on factor 50", "limit your time outside", "stay out of the sun", "wear long sleeves", "use factor 50 sunblock",
       "sit under an umbrella", "use sun screen", "use sun lotion", "put on suntan lotion", "wear dark clothing", "stay under a tree", "stay out of direct sunlight", "wear a cap",
       "don't go in the sun", "dont stay out too long", "avoid going out between 11 and 3", "do not stay in the sun for too long", "wear dark sunglasses",
       "wear UV blocking glasses", "reduce exposure", "less exposure", "reduce your exposure to the sun", "no sunbathing", "wear dark glasses", "dark glasses",
       "glasses that block ultraviolet", "minimise exposure", "avoid sunbathing"],
      ["use a sunbed", "stay out longer", "drink water", "wear lead", "no sunscreen", "no hat", "go out with no sunscreen", "more exposure", "increase exposure", "lead", "don't use sunscreen", "nothing", "take off your hat", "spend more time in the sun",
       "go out at midday", "stay out in the sun all day", "do not use sunscreen"],
      "Ways to reduce ultraviolet exposure: sunscreen, clothing and hats, sunglasses that block ultraviolet, shade, and less time in strong sun.",
      ["ultraviolet", "protection"],
      rw={"sunbed": "Sunbeds give out ultraviolet too.", "use a sunbed": "Sunbeds give out ultraviolet too.",
          "stay out longer": "More time in the sun means more ultraviolet.",
          "drink water": "Water helps you stay cool, but it doesn't block ultraviolet.", "go in the sun when it is cloudy": "Much of the ultraviolet still gets through cloud.",
          "lead": "Lead shields against gamma rays. For ultraviolet, sunscreen, clothing or shade is enough.", "wear lead": "Lead shields against gamma rays. For ultraviolet, sunscreen, clothing or shade is enough.",
          "dont use sunscreen": "Sunscreen absorbs ultraviolet before it reaches the skin, so using it reduces the risk.",
          "dont wear sunscreen": "Sunscreen absorbs ultraviolet before it reaches the skin, so wearing it reduces the risk.",
          "dont use sun cream": "Sun cream absorbs ultraviolet before it reaches the skin, so using it reduces the risk.",
          "dont wear a hat": "A hat shades the face and eyes from ultraviolet, so wearing one reduces the risk.",
          "no sunscreen": "Sunscreen absorbs ultraviolet before it reaches the skin, so using it reduces the risk.",
          "not wearing sunscreen": "Sunscreen absorbs ultraviolet before it reaches the skin, so wearing it reduces the risk.",
          "do not use sunscreen": "Sunscreen absorbs ultraviolet before it reaches the skin, so using it reduces the risk.",
          "do not wear sunscreen": "Sunscreen absorbs ultraviolet before it reaches the skin, so wearing it reduces the risk.",
          "do not wear a hat": "A hat shades the face and eyes from ultraviolet, so wearing one reduces the risk."},
      accept_if=_uvp + [["uv", "glasses"], ["ultraviolet", "glasses"], ["dark", "glasses"], ["reduce", "exposure"], ["less", "exposure"],
                        ["limit", "exposure"], ["minimise", "exposure"], ["minimize", "exposure"], ["lower", "exposure"],
                        ["avoid", "sunbathing"], ["avoid", "sunbathe"], ["stop", "sunbathing"]],
      reject_words=["never", "no", "nothing", "without", "off", "remove", "sunbed", "sunbeds", "longer", "lead"],
      not_with=["S26-25", "S26-27"], model="Wear sunscreen")

mcq("S26-32", "P3.13", 1, "What harm can too much exposure to gamma rays do to the human body?",
    [o("Mutations in cells, which can lead to cancer", True),
     o("Heating of the tissue deep inside the body", why="Internal heating is the danger from microwaves. Gamma rays cause mutations in cells, which can lead to cancer."),
     o("Burns to the skin's surface caused by heating", why="Skin burns from heating are the danger from infrared. Gamma rays cause mutations, which can lead to cancer."),
     o("Sunburn of the surface cells of the skin", why="Sunburn is ultraviolet damage to surface cells. Gamma rays pass deep into the body and cause mutations.")],
    "Gamma rays pass deep into the body. They can damage cells and cause mutations, which can lead to cancer.",
    ["gamma rays", "mutation", "cancer"], not_with=["S26-26", "S26-30"])

twotier("S26-33", "P3.13", 3, "In an empty hospital room, a lamp gives out strong ultraviolet to kill bacteria on the surfaces. A cleaner walks in while the lamp is still switched on.",
        "Which parts of the cleaner's body are most at risk?",
        [o("The skin and the eyes", True),
         o("The organs deep inside", why="Ultraviolet doesn't get far into the body: it is absorbed by the skin and the eyes. Gamma rays are the ones that reach organs deep inside."),
         o("None, as the lamp is not hot", why="Ultraviolet doesn't need to heat you to do harm. It damages surface cells and the eyes, which is why you can get sunburnt on a cool day.")],
        "Why?",
        [o("Ultraviolet is absorbed before it can get far into the body.", True, sup="The skin and the eyes"),
         o("Ultraviolet passes deep into the body and heats the tissue there.", why="Internal heating is the danger from microwaves. Ultraviolet is absorbed at the surface, by the skin and the eyes.", sup="The organs deep inside"),
         o("Ultraviolet passes through the skin without being absorbed.", why="Ultraviolet is absorbed by the skin and the eyes, which is why it damages them. Gamma rays are the ones that mostly pass through.", sup="The organs deep inside"),
         o("Ultraviolet can only cause harm by heating what it hits.", why="Ultraviolet damages surface cells and the eyes without needing to heat them. Heating is how infrared and microwaves do harm.", sup="None, as the lamp is not hot")],
        "Ultraviolet is absorbed by the skin and the eyes. Too much damages surface cells and can cause blindness, so lamps like this are only switched on when nobody is in the room.",
        ["ultraviolet", "surface cells", "blindness"], not_with=["S26-15", "S26-20", "S26-21", "S26-22", "S26-24", "S26-25", "S26-26"])


# Spot the error practice set (never in a Star check)
spot("S26-61", "P3.12", 2, "A student explains how a microwave oven cooks food.",
     ["Microwaves pass into the food.", "Water molecules in the food absorb the microwaves.", "This makes the food radioactive, which cooks it.", "So the food cooks."], 2,
     [o("This makes the water molecules gain energy, which heats the food.", True),
      o("This makes the water molecules ionised, which heats the food.", why="Microwaves are not ionising radiation. The water molecules simply gain energy from them, which heats the food."),
      o("This makes the water molecules give out infrared, which cooks the food.", why="The food heats up because the water gains energy from the microwaves it absorbs, not because of infrared it gives out."),
      o("This makes the water molecules reflect the microwaves, which heats the food.", why="Line 2 is right: the water absorbs the microwaves. Reflected microwaves would carry their energy away instead of heating the food.")],
     "Water in the food absorbs the microwaves and gains energy, so the food heats up. Microwaves don't make food radioactive.",
     ["microwaves", "cooking"], not_with=["S26-04", "S26-21", "S26-29"], practice=True)
spot("S26-62", "P3.12", 2, "A student explains how television programmes reach a house from a satellite.",
     ["A ground station sends the signals up to a satellite.", "It uses radio waves, because they are reflected by the atmosphere.", "The satellite sends the signals back down.",
      "A dish on the house receives them."], 1,
     [o("It uses microwaves, because they pass through the atmosphere.", True),
      o("It uses microwaves, because they are reflected by the atmosphere.", why="Waves reflected by the atmosphere would never reach the satellite. Microwaves are used because they pass through it."),
      o("It uses infrared waves, because they pass through the atmosphere.", why="Infrared is absorbed by water vapour and cloud. Satellite signals use microwaves."),
      o("It uses infrared waves, because they are reflected by the atmosphere.", why="Waves reflected by the atmosphere would never reach the satellite, and infrared is absorbed by water vapour and cloud. Satellite signals use microwaves.")],
     "Satellite transmissions use microwaves, which pass through the atmosphere to and from the satellite.",
     ["microwaves", "satellite"], practice=True)
spot("S26-63", "P3.13", 1, "A student writes about the danger of standing too close to a bonfire.",
     ["A bonfire gives out a lot of ultraviolet.", "Too much of it can burn the skin.", "So stand well back from the fire."], 0,
     [o("A bonfire gives out a lot of infrared.", True),
      o("A bonfire gives out a lot of x-rays.", why="X-rays come from x-ray tubes, not fires, and they pass into the body rather than burning the skin. Hot objects give out a lot of infrared."),
      o("A bonfire gives out a lot of microwaves.", why="Hot objects mainly give out infrared. Microwaves heat tissue inside the body; skin burns come from infrared."),
      o("A bonfire gives out a lot of gamma rays.", why="Gamma rays come from radioactive sources, not fires, and their danger is mutations, not burns. Hot objects give out a lot of infrared, which burns.")],
     "Hot objects give out infrared, and too much infrared causes skin burns. Mixing up infrared and ultraviolet is a common exam mistake.",
     ["infrared", "skin burns"], not_with=["S26-09", "S26-20", "S26-23"], practice=True)
spot("S26-64", "P3.13", 2, "A student explains how workers in a food-sterilising factory are protected.",
     ["Gamma rays can cause mutations in cells.", "Mutations can lead to cancer.", "Gamma rays are very penetrating.", "So a thin sheet of paper around the source protects the workers."], 3,
     [o("So a thick layer of lead around the source protects the workers.", True),
      o("So a thin layer of lead around the source protects the workers.", why="Lead is the right idea, but a thin layer lets most gamma rays through. Very penetrating rays need thick lead or concrete."),
      o("So a thick layer of plastic around the source protects the workers.", why="Plastic has a low density, so even a thick layer lets most gamma rays through. Thick lead or concrete is needed."),
      o("So a thin layer of plastic around the source protects the workers.", why="A thin layer of plastic can stop beta particles, but gamma rays pass through it almost unchanged. Thick lead or concrete is needed.")],
     "Because gamma rays are very penetrating, the source is surrounded by thick lead or concrete, and workers stay as far away and for as short a time as possible.",
     ["gamma rays", "shielding"], not_with=["S26-28"], practice=True)


# =====================================================================
# S27 Light, sound and ray diagrams
# =====================================================================

# ---------- P3.14 light is transverse; reflected and refracted ----------
cols("S27-01", "P3.14", 1, "What type of wave is each of these? Choose one answer in each column.",
     [("Light", [o("Transverse", True), o("Longitudinal", why="Light's oscillations are at right angles to its direction of travel, so it is transverse.")]),
      ("Sound", [o("Longitudinal", True), o("Transverse", why="In sound the particles vibrate parallel to the direction of travel, so it is longitudinal.")]),
      ("Ripples on a pond", [o("Transverse", True), o("Longitudinal", why="The water surface moves up and down while the ripples spread outwards, at right angles to their direction of travel, so ripples are transverse.")])],
     "Light is a transverse wave: its oscillations are at right angles to its direction of travel. Ripples on water are transverse too. Sound is longitudinal: the particles vibrate parallel to its direction of travel.",
     ["transverse", "longitudinal"], not_with=["S27-02", "S27-40", "S27-46", "S27-48"])

cols("S27-02", "P3.14", 2, "Choose one answer in each column about light.",
     [("Direction of the oscillations", [o("At right angles to the direction of travel", True),
                                         o("Parallel to the direction of travel", why="That is a longitudinal wave, such as sound. Light is transverse: it oscillates at right angles to its direction of travel."),
                                         o("In circles around the direction of travel", why="Light is a transverse wave: its oscillations are at right angles to its direction of travel, not round in circles.")]),
      ("Where it travels fastest", [o("In a vacuum", True), o("In a glass block", why="Light slows down in glass, which is why it bends towards the normal as it enters. It travels fastest in a vacuum."),
                                    o("In deep water", why="Light slows down in water too. It travels fastest in a vacuum (and almost as fast in air).")])],
     "Light is transverse: it oscillates at right angles to its direction of travel. It travels fastest in a vacuum and slows down in glass and water, which is why it refracts.",
     ["transverse", "refraction"], not_with=["S27-01", "S27-03", "S27-21", "S27-22", "S27-26", "S27-32", "S27-34"])

multi("S27-03", "P3.14", 2, "Which of these are true for light? Choose all that apply.",
      [o("It can be reflected, as in a mirror.", True),
       o("It passes through a vacuum.", True),
       o("It oscillates across its direction of travel.", True),
       o("It is made of compressions and rarefactions.", why="Compressions and rarefactions belong to longitudinal waves such as sound. Light is transverse."),
       o("It travels faster in glass than in air.", why="Light slows down in glass. That is why it bends towards the normal as it enters a glass block."),
       o("It bends away from the normal entering glass.", why="Light slows down as it enters glass, so it bends towards the normal. It bends away when it speeds up, leaving the glass.")],
      "Light is a transverse electromagnetic wave: it oscillates at right angles to its direction of travel. It can be reflected and refracted, and it can travel through a vacuum.",
      ["transverse", "reflection", "refraction"], not_with=["S27-01", "S27-02", "S27-21", "S27-22", "S27-31", "S27-34"])

mcq("S27-04", "P3.14", 1, "A ray of light passes from air into a glass block at an angle and changes direction at the surface. What is this called?",
    [o("Refraction", True),
     o("Reflection", why="Reflection is light bouncing back off a surface. Changing direction while passing into the glass is refraction."),
     o("Dispersion", why="Dispersion is white light splitting into colours. Changing direction at the surface is refraction."),
     o("Absorption", why="Absorbed light doesn't carry on. Changing direction while passing into the glass is refraction.")],
    "Refraction is the change in direction of a wave when it passes from one material into another at an angle, because its speed changes.",
    ["refraction"], not_with=["S27-06"])

cols("S27-06", "P3.14", 1, "Which of these is caused by reflection of light, and which by refraction? Choose one answer in each column.",
     [("Reflection", [o("Seeing yourself in a mirror", True), o("A straw looking bent in a glass of water", why="The straw looks bent because light changes direction as it leaves the water into the air: refraction."),
                      o("A shadow forming behind a tree", why="A shadow forms because light travels in straight lines and the tree blocks it.")]),
      ("Refraction", [o("A straw looking bent in a glass of water", True), o("Seeing yourself in a mirror", why="A mirror image is made by light bouncing off the mirror: reflection."),
                      o("A shadow forming behind a tree", why="A shadow forms because light travels in straight lines and the tree blocks it.")])],
     "Reflection: light bounces off a surface, as in a mirror. Refraction: light changes direction as it passes from one material into another, so a straw in water looks bent.",
     ["reflection", "refraction"])

# ---------- P3.15 law of reflection ----------
FB_R = "The law of reflection: the angle of incidence equals the angle of reflection, both measured from the normal (the line at 90° to the mirror)."
numeric("S27-10a", "P3.15", 1, "A ray of light hits a flat mirror with an angle of incidence of {i}°. What is the angle of reflection?",
        "°", [{"i": i, "answer": i} for i in (20, 35, 50, 65, 15, 70)],
        FB_R, ["law of reflection", "angle of incidence", "angle of reflection"], wrong_from=["90-i", "2*i", "180-i"], band="angle of incidence given")
numeric("S27-10b", "P3.15", 2, "A ray of light hits a flat mirror. The angle between the ray and the surface of the mirror is {g}°. What is the angle of reflection?",
        "°", [{"g": g, "answer": 90 - g} for g in (20, 25, 35, 40, 55, 70)],
        FB_R + " The angle given is to the mirror, so the angle of incidence is 90° minus it. Examiners report students quoting the angle to the surface instead.",
        ["law of reflection", "normal", "angle of incidence"], wrong_from=["g", "180-g", "2*g"], band="angle to the mirror given")
numeric("S27-10c", "P3.15", 3, "A ray of light hits a flat mirror. The angle between the incident ray and the reflected ray is {x}°. What is the angle of reflection?",
        "°", [{"x": x, "answer": x / 2} for x in (50, 70, 84, 110, 130, 36)],
        FB_R + " The angle between the two rays is the angle of incidence plus the angle of reflection, which are equal, so halve it.",
        ["law of reflection", "angle of incidence", "angle of reflection"], wrong_from=["x", "90-x/2", "180-x", "90-x"], band="angle between the rays given")
work("S27-10a", FB_R + "\nangle of reflection = angle of incidence\nangle of reflection = {i}°")
work("S27-10b", FB_R + " The angle given is to the mirror, so take it away from 90°. Examiners report students quoting the angle to the surface instead.\n"
     "angle of incidence = 90° − {g}°\nangle of incidence = {xA}°\nangle of reflection = {xA}°")
work("S27-10c", FB_R + " The angle between the two rays is the angle of incidence plus the angle of reflection, which are equal, so halve it.\n"
     "angle of reflection = {x}° ÷ 2\nangle of reflection = {xA}°")

mcq("S27-11", "P3.15", 1, "Which of these is the law of reflection?",
    [o("The angle of incidence equals the angle of reflection.", True),
     o("The reflected ray is at right angles to the incident ray.", why="The angle between the two rays is the angle of incidence plus the angle of reflection. It is a right angle only for a 45° ray."),
     o("The angle of incidence plus the angle of reflection is 90°.", why="The two angles are equal, whatever their size. They add to 90° only for a 45° ray."),
     o("The angle of reflection is double the angle of incidence.", why="The two angles are equal. Double the angle of incidence is the angle between the incident and reflected rays.")],
    FB_R, ["law of reflection", "angle of incidence", "angle of reflection"], not_with=["S27-10"])

twotier("S27-12", "P3.15", 2, "A ray of light hits a flat mirror travelling along the normal (at 90° to the mirror).",
        "Where does the reflected ray go?",
        [o("Straight back along the same path", True),
         o("Along the surface of the mirror", why="A ray along the surface would have an angle of reflection of 90°. Here the angle of incidence is 0°, so the angle of reflection is 0°."),
         o("Through the mirror without bending", why="A mirror reflects light; it doesn't let it through. With an angle of incidence of 0°, the ray goes straight back.")],
        "Why?",
        [o("The angle of incidence is 0°, so the angle of reflection is 0°.", True, sup="Straight back along the same path"),
         o("The angle of incidence is 90°, so the angle of reflection is 90°.", why="Angles are measured from the normal. A ray along the normal has an angle of incidence of 0°, not 90°.", sup="Along the surface of the mirror"),
         o("The angle of incidence is 0°, so no reflection happens.", why="Light is still reflected. An angle of incidence of 0° gives an angle of reflection of 0°: straight back.", sup="Through the mirror without bending"),
         o("The ray is at 90° to the mirror, so it passes straight through.", why="A mirror reflects light. Measured from the normal, the angle of incidence is 0°, so the angle of reflection is 0°: straight back.", sup="Through the mirror without bending")],
        "Angles are measured from the normal. A ray along the normal has an angle of incidence of 0°, so its angle of reflection is 0°: it goes straight back.",
        ["law of reflection", "normal"])

mcq("S27-13", "P3.15", 2, "A student shines a ray at a flat mirror. She records the angle of incidence as {a}° and the angle of reflection as {b}°. What is the most likely mistake?",
    [o("She measured one angle from the mirror, not the normal.", True),
     o("She read one angle off the protractor's wrong scale.", why="Reading the wrong scale gives 180° minus the angle, so the two angles would add up to 180°, not 90°. One was measured from the mirror."),
     o("She swapped the two angles when she wrote them down.", why="The two angles should be equal, so swapping them would change nothing. Angles that add up to 90° show one was measured from the mirror."),
     o("She shone the ray in at too steep an angle.", why="The law of reflection works at any angle: the two angles are always equal. Angles that add up to 90° show one was measured from the mirror.")],
    "Measured from the normal, the angles of incidence and reflection are equal. Two angles that add up to 90° show one was measured from the mirror's surface, a common exam mistake.",
    ["law of reflection", "normal"],
    variants=[{"a": 40, "b": 50}, {"a": 25, "b": 65}, {"a": 35, "b": 55}, {"a": 62, "b": 28}])

spot("S27-14", "P3.15", 2, "A ray of light hits a flat mirror. The angle between the ray and the surface of the mirror is 25°. A student works out the angle of reflection.",
     ["Angle of incidence = 25°", "Angle of reflection = angle of incidence", "= 25°"], 0,
     [o("Angle of incidence = 90° − 25°", True),
      o("Angle of incidence = 180° − 25°", why="The normal is at 90° to the mirror, not 180°, so the angle of incidence is 90° − 25°, which is 65°."),
      o("Angle of incidence = 90° + 25°", why="An angle of incidence can't be more than 90°. Take the 25° away from 90°: 65°."),
      o("Angle of incidence = 180° + 25°", why="An angle of incidence can't be more than 90°. The normal is at 90° to the mirror, so take 25° from 90°: 65°.")],
     "Angles are measured from the normal, which is at 90° to the mirror. The angle of incidence is 90° − 25° = 65°, so the angle of reflection is 65°.",
     ["law of reflection", "normal"], carried=[2], not_with=["S27-10"])

numeric("S27-15", "P3.15", 3, "Two flat mirrors are joined at a right angle (90°). A ray of light hits the first mirror with an angle of incidence of {i}°. It reflects and then hits the second mirror. What is the angle of incidence at the second mirror?",
        "°", [{"i": i, "answer": 90 - i} for i in (20, 25, 35, 40, 50, 55, 65, 70)],
        "The ray leaves the first mirror at the same angle to its normal as it arrived. The second mirror is at 90° to the first, so its normal is parallel to the first mirror's surface: the angle of incidence at the second mirror is 90° minus the angle of incidence at the first. Sketch it with both normals drawn.",
        ["law of reflection", "normal", "angle of incidence"], wrong_from=["i", "2*i", "180-2*i", "90-2*i"])
work("S27-15", "The ray leaves the first mirror at the same angle to its normal as it arrived. The second mirror is at 90° to the first, so its normal is parallel to the first mirror's surface. Sketch it with both normals drawn. At the second mirror:\n"
     "angle of incidence = 90° − {i}°\nangle of incidence = {xA}°")

# ---------- P3.16 ray diagrams ----------
mcq("S27-20", "P3.16", 1, "What is the normal in a ray diagram?",
    [o("A line at 90° to the surface, where the ray meets it", True),
     o("A line at 90° to the ray, where it meets the surface", why="The normal doesn't depend on the direction of the ray. It is always at 90° to the surface, and angles are measured from it."),
     o("A line parallel to the surface, where the ray meets it", why="That is the boundary itself. The normal is at 90° to the surface, and angles are measured from it."),
     o("A line parallel to the ray, where it meets the surface", why="That would just extend the ray. The normal is at 90° to the surface, whatever direction the ray comes from.")],
    "The normal is a line drawn at 90° to a surface where a ray meets it. Angles of incidence, reflection and refraction are all measured from the normal.",
    ["normal", "ray diagram"])

cols("S27-21", "P3.16", 1, "A ray of light travels from air into a glass block, meeting the surface at an angle to the normal. Choose one answer in each column.",
     [("Direction at the surface", [o("Bends towards the normal", True), o("Bends away from the normal", why="Light slows down as it enters glass, so it bends towards the normal. It bends away when it speeds up, as it leaves."),
                                    o("Carries straight on", why="Only a ray along the normal carries straight on. At an angle, light changes direction as it enters glass.")]),
      ("Speed in the glass", [o("Slower than in the air", True), o("Faster than in the air", why="Light travels more slowly in glass than in air. Slowing down is what makes it bend towards the normal."),
                              o("The same as in the air", why="If the speed stayed the same, the ray wouldn't change direction. Light slows down in glass.")])],
     "Light slows down as it passes from air into glass, so it bends towards the normal: the angle of refraction is smaller than the angle of incidence.",
     ["refraction", "normal", "angle of refraction"], not_with=["S27-02", "S27-03", "S27-22", "S27-26", "S27-31", "S27-32", "S27-34"])

cols("S27-22", "P3.16", 2, "A ray of light inside a glass block reaches the surface at a small angle to the normal and passes out into the air. Choose one answer in each column.",
     [("Direction at the surface", [o("Bends away from the normal", True), o("Bends towards the normal", why="Light speeds up as it leaves glass into air, so it bends away from the normal. Examiners report this as a common mistake on ray diagrams."),
                                    o("Carries straight on", why="Only a ray along the normal carries straight on. At an angle, light changes direction as it leaves the glass.")]),
      ("Speed in the air", [o("Faster than in the glass", True), o("Slower than in the glass", why="Light travels faster in air than in glass. Speeding up is what makes it bend away from the normal."),
                            o("The same as in the glass", why="If the speed stayed the same, the ray wouldn't change direction. Light speeds up as it leaves the glass.")])],
     "Light speeds up as it passes from glass into air, so it bends away from the normal: the angle in the air is larger than the angle in the glass.",
     ["refraction", "normal"], not_with=["S27-02", "S27-03", "S27-21", "S27-24", "S27-26", "S27-32", "S27-34"])

mcq("S27-23", "P3.16", 1, "A ray of light enters a glass block along the normal, at 90° to the surface. What happens to the ray?",
    [o("It carries straight on, without bending.", True),
     o("It bends towards the normal.", why="It is already travelling along the normal, so there is nothing to bend towards. The angle of incidence is 0°, so the angle of refraction is 0°."),
     o("It bends away from the normal.", why="With an angle of incidence of 0°, the angle of refraction is 0° too: no change of direction."),
     o("It bends along the surface of the block.", why="Light along the normal passes straight into the block. The angle of refraction is 0°, the same as the angle of incidence.")],
    "A ray along the normal has an angle of incidence of 0°, so its angle of refraction is 0°: it changes speed but not direction.",
    ["refraction", "normal"])

mcq("S27-24", "P3.16", 2, "A ray of light passes through a rectangular glass block, entering one face at an angle and leaving through the opposite, parallel face. How does the ray leaving the block compare with the ray going in?",
    [o("Parallel to it, and shifted sideways", True),
     o("Parallel to it, on the same line", why="The ray bends at both faces, so it ends up shifted sideways. Only a ray along the normal stays on the same line."),
     o("Closer to the normal, and shifted sideways", why="Leaving the glass, the ray speeds up and bends away from the normal by the same amount it bent towards it going in. So it ends up parallel to the ray going in, not closer to the normal."),
     o("Closer to the normal, on the same line", why="The ray bends away from the normal as it leaves, so it ends up parallel to the ray going in, and the two bends shift it sideways.")],
    "At the first face the ray bends towards the normal; at the parallel second face it bends away by the same amount. The ray leaving is parallel to the ray going in, but shifted sideways. Examiners report students not drawing the rays parallel.",
    ["refraction", "ray diagram"], not_with=["S27-22", "S27-25", "S27-34"])

numeric("S27-25", "P3.16", 3, "A ray of light in air enters a rectangular glass block with an angle of incidence of {i}°. Inside the block, the angle of refraction is {r}°. The ray then leaves through the opposite, parallel face into the air. What angle does the ray leaving the block make with the normal?",
        "°", [{"i": i, "r": r, "answer": i} for i, r in ((30, "19.5"), (40, "25.4"), (50, "30.7"), (60, "35.3"), (25, "16.4"), (55, "33.1"))],
        "The faces are parallel, so the ray meets the second face at the angle of refraction and bends away from the normal by the same amount it bent towards it going in. It leaves at the original angle of incidence, parallel to the ray that went in.",
        ["refraction", "normal", "ray diagram"], wrong_from=["r", "90-i", "90-r", "i-r", "i+r"], not_with=["S27-24"])
work("S27-25", "The faces are parallel, so the ray meets the second face at the angle of refraction, {r}°, and bends away from the normal by the same amount it bent towards it going in. It leaves parallel to the ray that went in.\n"
     "angle leaving = angle of incidence\nangle leaving = {i}°")

mcq("S27-26", "P3.16", 3, "A ray diagram shows light passing from air into glass, with wavefronts drawn on the ray in both materials. How should the wavefronts in the glass be drawn, compared with those in the air?",
    [o("Closer together, because light is slower in glass", True),
     o("Closer together, because light is faster in glass", why="Light is slower in glass than in air. The wavefronts are closer because it slows down."),
     o("Further apart, because light is slower in glass", why="Slower waves with the same frequency have a shorter wavelength, so the wavefronts are closer together."),
     o("Further apart, because light is faster in glass", why="Light is slower in glass, so the wavelength is shorter and the wavefronts are closer together.")],
    "The frequency stays the same, but light slows down in glass, so its wavelength is shorter: wavefronts in the glass are closer together, and still at 90° to the ray.",
    ["wavefront", "refraction", "wavelength"], not_with=["S27-27"])

mcq("S27-27", "P3.16", 2, "On a ray diagram, at what angle to the ray should wavefronts be drawn?",
    [o("At 90° to the ray", True),
     o("Parallel to the ray", why="A wavefront is a line joining points on the same crest, across the wave. It is at 90° to the direction of travel."),
     o("At 45° to the ray", why="Wavefronts are always at 90° to the direction the wave travels."),
     o("At the angle of incidence", why="The angle of incidence is measured between the ray and the normal. Wavefronts are at 90° to the ray.")],
    "Wavefronts are drawn at 90° to the ray (the direction of travel), evenly spaced one wavelength apart. Examiners report marks lost for wavefronts that are not at 90° to the ray.",
    ["wavefront", "ray diagram"], not_with=["S27-26"])

mcq("S27-28", "P3.16", 3, "A ray of light hits the curved side of a semicircular glass block. How should the normal be drawn at that point?",
    [o("Through the point and the centre of the semicircle", True),
     o("Across the page horizontally, through the point", why="That is only right at one point of the curve. The normal must be at 90° to the curved surface, which is along the radius, through the centre."),
     o("Along the curved surface, just touching it at the point", why="That line touches the curve. The normal is at 90° to that line, along the radius, through the centre."),
     o("At 90° to the flat side of the block, through the point", why="The ray meets the curved side, so the normal must be at 90° to the curve there: along the radius, through the centre.")],
    "On a curved surface the normal is at 90° to the surface where the ray meets it. On a circle that is along the radius, through the centre. Examiners report students drawing it horizontally instead.",
    ["normal", "ray diagram"])

multi("S27-29", "P3.16", 1, "Which of these should a student do when drawing a ray diagram? Choose all that apply.",
      [o("Use a ruler for every ray and normal.", True),
       o("Draw each normal at 90° to the surface.", True),
       o("Measure every angle from the normal.", True),
       o("Leave the arrows off the rays for neatness.", why="Arrows show which way the light travels. Without them, you can't tell the incident ray from the reflected or refracted ray."),
       o("Draw a smooth curve where each ray bends.", why="Light changes direction suddenly at the boundary, so a refracted ray is two straight lines that meet at the surface, not a curve."),
       o("Draw thick lines so each ray shows up clearly.", why="Thick lines make the angles hard to measure accurately. Use a sharp pencil for thin, clear lines.")],
      "Use a ruler and a sharp pencil, draw the normal at 90° to the surface where the ray meets it, add arrows to show the direction, and measure every angle from the normal.",
      ["ray diagram", "normal"], not_with=["S27-20"])

mcq("S27-30", "P3.16", 2, "A student draws the reflected ray for a ray that hits a flat mirror. Where should it be drawn?",
    [o("On the other side of the normal, at the same angle to it", True),
     o("On the same side of the normal, at the same angle to it", why="That would send the ray back along its own path. The reflected ray is on the other side of the normal."),
     o("On the other side of the normal, at twice the angle to it", why="The angle of reflection equals the angle of incidence, not twice it."),
     o("On the same side of the normal, at twice the angle to it", why="The reflected ray is on the other side of the normal, at the same angle as the incident ray.")],
    "Draw the normal first. The reflected ray goes on the other side of the normal, with the angle of reflection equal to the angle of incidence.",
    ["law of reflection", "ray diagram", "normal"], not_with=["S27-11"])

mcq("S27-31", "P3.16", 2, "A ray of light in air hits the surface of a glass block at an angle to the normal. Where is the refracted ray inside the glass drawn?",
    [o("On the other side of the normal, bent towards it", True),
     o("On the other side of the normal, bent away from it", why="Light slows down as it enters glass, so it bends towards the normal. It bends away from the normal when it speeds up, as it leaves glass."),
     o("On the same side of the normal, bent towards it", why="The ray carries on into the glass, so it is drawn on the other side of the normal from the incident ray. Examiners report rays drawn on the wrong side of the normal as a common mistake."),
     o("On the same side of the normal, bent away from it", why="The ray carries on across the normal into the glass, and it slows down there, so it bends towards the normal.")],
    "The refracted ray carries on into the glass on the other side of the normal. Light slows down in glass, so the ray is bent towards the normal: the angle of refraction is smaller than the angle of incidence.",
    ["refraction", "normal", "ray diagram"], not_with=["S27-21", "S27-22", "S27-32", "S27-34"])

mcq("S27-32", "P3.16", 2, "A ray of light inside a triangular glass prism reaches the second face at a small angle to the normal and passes out into the air. How does it change direction?",
    [o("Away from the normal, as light speeds up in air", True),
     o("Towards the normal, as light speeds up in air", why="Speeding up makes the ray bend away from the normal, not towards it."),
     o("Away from the normal, as light slows down in air", why="Light is faster in air than in glass, so it speeds up as it leaves."),
     o("Towards the normal, as light slows down in air", why="Light speeds up as it leaves glass, so it bends away from the normal. Examiners report this as a common mistake on prism diagrams.")],
    "Leaving glass into air, light speeds up and bends away from the normal. Draw the normal at 90° to the second face first.",
    ["refraction", "normal", "ray diagram"], not_with=["S27-22", "S27-34"])

spot("S27-34", "P3.16", 2, "A student describes the ray diagram for a ray of light passing through a rectangular glass block.",
     ["The ray enters the block at an angle to the normal.", "It bends towards the normal as it slows down.", "At the far side it bends towards the normal again.",
      "So the ray leaving is parallel to the ray going in."], 2,
     [o("At the far side it bends away from the normal as it speeds up.", True),
      o("At the far side it bends away from the normal as it slows down.", why="Light speeds up as it leaves glass into air."),
      o("At the far side it bends towards the normal as it speeds up.", why="Speeding up makes the ray bend away from the normal."),
      o("At the far side it bends towards the normal as it slows down.", why="Light speeds up as it leaves glass into air, so it bends away from the normal.")],
     "Going in, light slows and bends towards the normal. Coming out, it speeds up and bends away from the normal by the same amount, so the ray leaving is parallel to the ray going in.",
     ["refraction", "normal", "ray diagram"], not_with=["S27-21", "S27-22", "S27-24", "S27-25", "S27-32"])

# ---------- P3.23 sound is longitudinal; reflected and refracted ----------
twotier("S27-40", "P3.23", 1, "A loudspeaker sends a sound wave through the air.",
        "What type of wave is sound?",
        [o("Longitudinal", True), o("Transverse", why="In sound the air particles vibrate parallel to the direction the wave travels, so it is longitudinal.")],
        "Which describes the air particles?",
        [o("They vibrate back and forth along the direction of travel.", True, sup="Longitudinal"),
         o("They travel with the sound from the loudspeaker to the ear.", why="The particles only vibrate about where they are, passing the vibration on. The wave travels; the air doesn't flow along with it.", sup="Longitudinal"),
         o("They vibrate at right angles to the direction of travel.", why="That is a transverse wave. In sound the vibrations are parallel to the direction of travel.", sup="Transverse"),
         o("They move up and down as a ripple passes along.", why="Up and down across the direction of travel is transverse, like a water wave. Sound particles vibrate back and forth along it.", sup="Transverse")],
        "Sound is longitudinal: the particles vibrate back and forth parallel to the direction the wave travels, passing the vibration on to the next particles.",
        ["longitudinal", "sound", "vibration"], not_with=["S27-01", "S27-46", "S27-48"])

mcq("S27-41", "P3.23", 1, "In a sound wave in air, what is a compression?",
    [o("A region where the air particles are closest together", True),
     o("A region where the air pressure is lowest", why="Low pressure is where the particles are spread out: a rarefaction. In a compression they are closest together, so the pressure is highest."),
     o("The highest point the air particles reach", why="That describes the crest of a transverse wave. Sound is longitudinal: a compression is where particles are closest together."),
     o("The point where the air particles stop vibrating", why="The particles keep vibrating. A compression is where they are closest together at that moment.")],
    "Sound is a longitudinal wave made of compressions (particles closest together) and rarefactions (particles furthest apart).",
    ["compression", "rarefaction", "longitudinal"])

typed("S27-42", "P3.23", 1, "A walker shouts towards a tall cliff and hears the shout again a moment later, after the sound bounces off the cliff. What is the sound that comes back called?", "One word",
      ["echo", "echoes", "an echo", "echos", "the echo", "eco", "reflected sound", "a reflected sound wave", "reflected sound wave", "reflected sound waves",
       "an echo reflected sound", "echo reflected sound", "echo reflection", "an echo a reflected sound", "reflection", "a reflection", "reflection of the sound",
       "its echo", "echo sound", "reflected wave"],
      ["refraction", "vibration", "resonance", "reverb", "reverberation", "compression", "frequency", "refracted sound"],
      ["Echo", "an echo", "echoe", "ecco", "echoes", "reflected sound", "a reflected sound wave", "an echo (reflected sound)", "its echo", "echo sound",
       "reflection", "a reflection", "a reflection of the sound", "the echo of the shout", "the reflected shout", "a reflected sound wave (echo)"],
      ["refraction", "vibration", "resonance", "compression", "sound wave", "amplitude", "reverberation", "refracted sound", "not an echo", "a refracted echo",
       "a refraction of the sound"],
      "An echo is a reflected sound. Sound waves can be reflected, like light from a mirror, and refracted.",
      ["echo", "reflection", "sound"],
      rw={"refraction": "Refraction is a change of direction passing into a new material. Sound bouncing back is reflected, and we hear it as an echo.",
          "vibration": "Sound is made of vibrations, but the reflected sound you hear is called an echo.",
          "resonance": "Resonance is something different. A reflected sound is an echo.", "reverb": "Name it: a single reflected sound is an echo.",
          "reverberation": "Reverberation is many reflections blurring together in a room. A single reflected sound you hear separately is an echo.",
          "refracted sound": "Refraction is a change of direction passing into a new material. Sound bouncing back is reflected: an echo.",
          "compression": "A compression is part of the sound wave. The reflected sound is an echo.", "frequency": "Frequency is a property of the wave. The reflected sound is an echo."},
      accept_if=[["echo"], ["echoes"], ["reflected", "sound"], ["reflected", "shout"], ["reflected", "wave"], ["reflection"]],
      reject_words=["not", "no", "refracted", "refraction", "refract"])

mcq("S27-43", "P3.23", 2, "Which of these is an example of a sound wave being refracted?",
    [o("Sound changes direction as it passes from warm air into cool air.", True),
     o("Sound bounces off a wall and is heard again a moment later.", why="Bouncing off a surface is reflection; you hear an echo."),
     o("Sound gets quieter as you walk away from the loudspeaker.", why="The sound spreads out over a bigger area, so it gets quieter. That isn't refraction."),
     o("Sound is made when the cone of a loudspeaker vibrates.", why="That is how sound is made, not how it is refracted.")],
    "Sound travels at different speeds in warm and cool air, and in air and water. When it passes from one into another at an angle, it changes direction: refraction.",
    ["refraction", "sound"], not_with=["S27-44", "S27-46"])

multi("S27-44", "P3.23", 2, "Which of these are true for sound waves? Choose all that apply.",
      [o("They are longitudinal.", True),
       o("They can be reflected.", True),
       o("They can bend at a boundary.", True),
       o("They can cross a vacuum.", why="Sound is passed on by vibrating particles, so it can't travel through a vacuum, where there are none."),
       o("They are electromagnetic.", why="Sound is a vibration of particles, not an electromagnetic wave."),
       o("They travel as fast as light.", why="Light is far faster. Sound travels at about 340 m/s in air; light at 300 000 000 m/s.")],
      "Sound is a longitudinal wave. It can be reflected (echoes) and refracted (it bends when it passes into a new material at an angle), but it needs a material to travel through.",
      ["longitudinal", "reflection", "refraction", "sound"], not_with=["S27-01", "S27-40", "S27-43", "S27-45", "S27-46", "S27-47", "S27-48"])

twotier("S27-45", "P3.23", 2, "A bell rings inside a sealed glass jar. A pump slowly removes almost all the air from the jar.",
        "What happens to the sound heard outside the jar?",
        [o("It fades until it can hardly be heard", True),
         o("It stays as loud as before", why="Sound needs particles to pass it on. With the air removed, the sound can't get from the bell to the glass."),
         o("It gets louder as the air is removed", why="Sound needs particles to pass it on. Removing the air takes those particles away.")],
        "Why?",
        [o("Sound is passed on by particles, and very few are left.", True, sup="It fades until it can hardly be heard"),
         o("Sound is a transverse wave, so it can cross a vacuum.", why="Sound is longitudinal, and it needs particles to pass the vibrations on.", sup="It stays as loud as before"),
         o("Sound travels faster when there is less air in its way.", why="Sound can't travel through a vacuum at all. It needs particles.", sup="It gets louder as the air is removed"),
         o("Sound is an electromagnetic wave, so it can cross a vacuum.", why="Light can cross a vacuum, but sound is not electromagnetic: it needs particles.", sup="It stays as loud as before")],
        "Sound is a longitudinal wave passed on by vibrating particles. With almost no air left in the jar there is almost nothing to carry the vibrations from the bell, so the sound fades away. Light can cross a vacuum, so you still see the bell.",
        ["sound", "longitudinal", "vacuum"], not_with=["S27-44"])

cols("S27-46", "P3.23", 2, "Choose one answer in each column about sound waves.",
     [("Type of wave", [o("Longitudinal", True), o("Transverse", why="Sound particles vibrate parallel to the direction of travel, so sound is longitudinal."),
                        o("Electromagnetic", why="Sound is a vibration of particles, not an electromagnetic wave.")]),
      ("In a vacuum, sound", [o("Does not travel at all", True), o("Travels as fast as light", why="Light can cross a vacuum, but sound is not electromagnetic: it needs particles to pass the vibrations on."),
                              o("Travels faster than in air", why="With no particles there is nothing to pass the vibrations on, so sound can't travel through a vacuum at all.")])],
     "Sound is a longitudinal wave passed on by vibrating particles, so it can't travel through a vacuum. Like light, it can be reflected (echoes) and refracted.",
     ["longitudinal", "sound", "vacuum"], not_with=["S27-01", "S27-40", "S27-43", "S27-44", "S27-45", "S27-48"])

mcq("S27-47", "P3.23", 1, "A ship sends a pulse of sound down through the water. A moment later the ship detects the pulse coming back up from the sea bed. Which property of sound sends the pulse back up to the ship?",
    [o("Sound can be reflected.", True),
     o("Sound can be refracted.", why="Refraction changes the direction of sound as it passes into a different material, but the sound carries on forwards. Sound coming back from the sea bed has been reflected."),
     o("Sound can travel through water.", why="That lets the pulse reach the sea bed, but on its own it would not bring the pulse back. The sea bed reflects it back up to the ship."),
     o("Sound is a longitudinal wave.", why="That describes how the particles vibrate as sound travels. What sends the pulse back up is reflection from the sea bed.")],
    "The pulse is reflected by the sea bed, like an echo. Timing the echo tells the crew how deep the water is.",
    ["reflection", "echo", "sound"], not_with=["S27-44"])

_par = [["parallel"], ["same", "direction"], ["along"], ["in", "line", "with"], ["backwards", "forwards"], ["back", "forth"], ["back", "forward"], ["backward", "forward"],
        ["back", "forwards"], ["backward", "forwards"], ["same", "way"], ["same"],
        ["in", "direction", "travel"], ["in", "direction", "travels"], ["in", "direction", "travelling"], ["in", "direction", "wave"]]
typed("S27-48", "P3.23", 2, "Sound is a longitudinal wave. How does the direction in which the particles vibrate compare with the direction the wave travels?", "A few words",
      ["parallel", "they are parallel", "parallel to it", "the same direction", "in the same direction", "along the direction of travel",
       "back and forth along the direction of travel", "parallel to the direction of travel", "in line with it", "same direction as the wave", "in line", "in line with the direction of travel",
       "parallel not perpendicular", "they are parallel not perpendicular", "parallel not at right angles", "they are parallel not at right angles",
       "in the same direction not at right angles", "same direction not at right angles", "same direction not perpendicular", "parallel not transverse",
       "parallel and not perpendicular", "parallel rather than perpendicular", "parallel instead of perpendicular", "parallel not across",
       "in the direction the wave travels", "they vibrate in the direction of travel", "in the direction of travel", "in the direction of the wave",
       "vibrate in the direction the wave travels", "in the direction of the wave travel"],
      ["perpendicular", "at right angles", "at 90 degrees", "up and down", "opposite", "sideways", "across", "antiparallel", "anti parallel", "opposite direction", "opposite directions"],
      ["Parallel", "parallel to the direction of travel", "They vibrate parallel to it", "in the same direction", "same direction",
       "they vibrate backwards and forwards along the direction the wave travels", "paralel", "parralel", "back and forth in the direction of travel",
       "along the direction of the wave", "in line with the direction of travel", "they are parallel to each other",
       "the same way", "in the direction the wave travels", "they vibrate in the direction of travel", "they go the same way as the wave", "same", "both the same",
       "they are parallel not perpendicular", "in the same direction, not at right angles", "they vibrate in the direction the wave is travelling",
       "back and forth along the direction the wave travels", "in the direction of travel"],
      ["perpendicular", "at right angles", "90 degrees", "up and down", "opposite", "at right angles to the direction of travel", "not parallel",
       "sideways", "they move with the wave", "across the direction of travel", "antiparallel", "anti-parallel", "opposite directions", "not the same",
       "at an angle to the direction of travel", "diagonal to the direction of travel", "in circles around the direction of travel",
       "vibrate at 45 degrees to the direction of travel", "in a different direction to the wave", "they vibrate against the direction the wave travels",
       "the same speed as the wave", "in a different direction", "zig zag in the direction of the wave"],
      "In a longitudinal wave such as sound, the particles vibrate parallel to the direction the wave travels (back and forth along it). In a transverse wave they vibrate at right angles to it.",
      ["longitudinal", "vibration", "sound"],
      rw={"perpendicular": "Perpendicular (at right angles) is a transverse wave. Sound is longitudinal: parallel.",
          "at right angles": "That is a transverse wave. Sound is longitudinal: the vibrations are parallel to the direction of travel.",
          "at 90 degrees": "That is a transverse wave. Sound is longitudinal: the vibrations are parallel to the direction of travel.",
          "up and down": "Up and down across the direction of travel is transverse. Sound particles vibrate back and forth along it.",
          "opposite": "Too vague: the particles move both ways, back and forth along the direction of travel. Say parallel.",
          "sideways": "Sideways is across the direction of travel: transverse. Sound vibrations are parallel to it.",
          "across": "Across the direction of travel is transverse. Sound vibrations are parallel to it.",
          "antiparallel": "Antiparallel means pointing in opposite directions. The particles vibrate back and forth along the direction of travel: parallel to it.",
          "anti parallel": "Antiparallel means pointing in opposite directions. The particles vibrate back and forth along the direction of travel: parallel to it.",
          "opposite direction": "The particles move both ways, back and forth along the direction of travel. Say parallel.",
          "opposite directions": "The particles move both ways, back and forth along the direction of travel. Say parallel."},
      accept_if=_par,
      reject_words=["not", "perpendicular", "right", "90", "up", "down", "sideways", "across", "opposite", "transverse", "anti", "antiparallel",
                    "angle", "angles", "diagonal", "diagonally", "circle", "circles", "circular", "around", "round", "different", "45", "against", "speed", "zig", "zag", "zigzag"],
      not_with=["S27-01", "S27-40", "S27-46"])

spot("S27-49", "P3.23", 2, "A student explains how sound travels from a loudspeaker to a listener.",
     ["The loudspeaker cone vibrates backwards and forwards.", "Each air particle moves with the wave all the way to the listener.",
      "The particles are squashed into compressions and spread into rarefactions.", "So the sound reaches the listener's ear."], 1,
     [o("Each air particle passes its vibration to the next particle along the direction of travel.", True),
      o("Each air particle passes its vibration to the next particle at right angles to the direction of travel.", why="Vibrations at right angles to the direction of travel would make a transverse wave. Sound is longitudinal."),
      o("Each air particle moves with the wave, along the direction of travel.", why="The particles don't travel with the wave. Each vibrates about one place and passes the vibration on."),
      o("Each air particle moves with the wave, at right angles to the direction of travel.", why="The particles don't travel with the wave, and in sound they vibrate parallel to the direction of travel, not across it.")],
     "In sound, each particle vibrates back and forth about one place, parallel to the direction of travel, and passes the vibration on. The wave moves; the air doesn't flow along with it.",
     ["longitudinal", "vibration", "sound"], not_with=["S27-40", "S27-41", "S27-44", "S27-46", "S27-48"])


# Spot the error practice set (never in a Star check)
spot("S27-61", "P3.15", 3, "The angle between the incident ray and the reflected ray at a flat mirror is 70°. A student works out the angle between the reflected ray and the mirror.",
     ["Incidence + reflection = 70°", "Angle of reflection = 70° ÷ 2", "= 35°", "Angle to mirror = 180° − 35°", "= 145°"], 3,
     [o("Angle to mirror = 90° − 35°", True),
      o("Angle to mirror = 90° + 35°", why="The reflected ray lies between the normal and the mirror, so its angle to the mirror is 90° minus the angle of reflection. 125° would be past the mirror."),
      o("Angle to mirror = 70° − 35°", why="70° is the angle between the two rays, not between the normal and the mirror. The mirror is at 90° to the normal: 90° − 35°."),
      o("Angle to mirror = 70° + 35°", why="70° is the angle between the two rays, and adding takes you past the mirror. The mirror is at 90° to the normal: 90° − 35°.")],
     "The angle of reflection (35°) is measured from the normal. The mirror is at 90° to the normal, so the reflected ray makes 90° − 35° = 55° with the mirror.",
     ["law of reflection", "normal"], carried=[4], practice=True)
spot("S27-62", "P3.16", 3, "A student describes how to draw the normal where a ray meets the curved side of a semicircular glass block.",
     ["Mark the point where the ray meets the curved surface.", "Draw the normal horizontally across the page through that point.",
      "Measure the angle of incidence from the normal with a protractor."], 1,
     [o("Draw the normal through that point and the centre of the semicircle.", True),
      o("Draw the normal along the curved surface, just touching it at that point.", why="That line touches the curve. The normal is at 90° to it, along the radius."),
      o("Draw the normal at 90° to the flat side, through that point.", why="The ray meets the curved side, so the normal must be at 90° to the curve: along the radius."),
      o("Draw the normal from that point to the nearest corner of the block.", why="The corner has nothing to do with it. The normal is along the radius, through the centre of the semicircle.")],
     "On a curve, the normal is at 90° to the surface where the ray meets it: along the radius, through the centre. Examiners report students drawing it horizontally.",
     ["normal", "ray diagram"], practice=True)
spot("S27-63", "P3.14", 1, "A student writes about light waves.",
     ["Light is a longitudinal wave, like sound.", "Its oscillations are at right angles to its direction of travel.", "Light can be reflected and refracted."], 0,
     [o("Light is a transverse wave, like water waves.", True),
      o("Light is a transverse wave, like sound.", why="Sound is longitudinal, so it isn't like light. Water waves are transverse, like light."),
      o("Light is a longitudinal wave, like water waves.", why="Light is transverse: its oscillations are at right angles to its direction of travel, as the next line says."),
      o("Light is a longitudinal wave, like radio waves.", why="Radio waves and light are both electromagnetic waves, and all electromagnetic waves are transverse.")],
     "Light is a transverse wave: its oscillations are at right angles to its direction of travel. Sound is longitudinal.",
     ["transverse", "longitudinal"], practice=True)
spot("S27-64", "P3.23", 1, "A student explains an echo.",
     ["A student claps near a tall wall.", "The sound waves travel through the air to the wall.", "The sound is refracted back by the wall.", "So an echo is heard a moment later."], 2,
     [o("The sound is reflected back by the wall.", True),
      o("The sound is absorbed by the wall.", why="Absorbed sound doesn't come back. An echo is sound reflected by the wall."),
      o("The sound is speeded up by the wall.", why="Nothing comes back by being speeded up. An echo is sound reflected by the wall."),
      o("The sound is passed through the wall.", why="Sound passing through the wall would be heard on the far side, not back where the student is. An echo is reflected sound.")],
     "An echo is sound reflected by a surface. Refraction is a change of direction as sound passes into a different material.",
     ["echo", "reflection", "sound"], practice=True)
