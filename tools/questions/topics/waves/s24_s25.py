# Waves stars S24 (Doppler, reflection and refraction: P3.8, P3.9) and S25 (The EM spectrum: P3.10, P3.11).
# Exec'd by build_topic.py with the qlib helpers (o, mcq, multi, cols, typed, twotier, spot, numeric, split).
# Original questions; misconceptions from the examiner comments in the private exam analysis. Rules: data/questions/README.md.
# Note: no typed item asks for "reflection" or "refraction": the two words are within two letter slips of each other,
# so the marking engine would accept one for the other.


def r9(x):
    return round(x, 9)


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
# S24 Doppler, reflection and refraction
# =====================================================================

# ---------------- P3.8 the Doppler effect ----------------
cols("S24-01", "P3.8", 1, "{src} moves towards you with its {snd} sounding. Compared with when it is standing still, how are the sound waves that reach you different? Choose one answer in each column.",
     [("Wavelength", [o("Shorter", True),
                      o("Longer", why="Longer waves reach someone behind a source that is moving away. In front of a source moving towards you, the waves are squashed closer together."),
                      o("The same", why="The movement squashes the waves in front of the {snd}, so the wavelength reaching you is shorter.")]),
      ("Frequency", [o("Higher", True),
                     o("Lower", why="A lower frequency is heard when the source moves away. Shorter waves at the same wave speed means more waves reach you each second."),
                     o("The same", why="With the wavefronts closer together and the wave speed unchanged, more waves reach you each second, so the frequency is higher.")])],
     "A source moving towards you squashes the waves in front of it: shorter wavelength. The wave speed doesn't change, so more waves arrive each second: higher frequency. This is the Doppler effect.",
     ["Doppler effect", "wavelength", "frequency"],
     not_with=["S24-05", "S24-06", "S24-14"],
     variants=[{"src": "An ambulance", "snd": "siren"}, {"src": "A police car", "snd": "siren"}, {"src": "A train", "snd": "horn"}, {"src": "A fire engine", "snd": "siren"}])

mcq("S24-02", "P3.8", 1, "A {src} sounding its horn moves away from you at a steady speed. Compared with when it is standing still, which describes the sound waves that reach you?",
    [o("Lower frequency, and the same wave speed", True),
     o("Lower frequency, and a lower wave speed", why="The frequency is lower, but the wave speed doesn't change: it depends on the air, not on how the source moves."),
     o("Higher frequency, and the same wave speed", why="A higher frequency is heard when the source moves towards you. Moving away stretches the waves out, so fewer arrive each second."),
     o("Higher frequency, and a higher wave speed", why="Moving away stretches the waves, so the frequency is lower. The wave speed is set by the air and doesn't change.")],
    "Behind a moving source the waves are stretched: longer wavelength. The wave speed is unchanged, so fewer waves arrive each second: a lower frequency.",
    ["Doppler effect", "frequency", "wave speed"],
    not_with=["S24-04", "S24-05", "S24-11", "S24-12"],
    variants=[{"src": "car"}, {"src": "motorbike"}, {"src": "bus"}])

typed("S24-03", "P3.8", 1, "A source of waves moves towards or away from an observer. The frequency the observer detects is different from the frequency the source gives out. What is this effect called?", "Two words",
      ["Doppler effect", "Doppler", "Doppler shift", "Doppler effects", "Dopplers effect", "Doppler's effect", "the Doppler effect", "doppla effect"],
      ["red shift", "redshift", "echo", "refraction", "reflection", "resonance", "frequency shift", "pitch", "pitch change", "interference", "diffraction", "sonic boom"],
      ["Doppler effect", "doppler", "Dopler effect", "doppler efect", "The Doppler Effect.", "doppler shift", "Dopplar effect", "Doppler's effect", "Doppler effect of sound", "the doppler effect for sound waves"],
      ["echo", "refraction", "red shift", "pitch", "frequency", "diffraction", "not the doppler effect"],
      "This is the Doppler effect: movement of the source towards or away from the observer changes the wavelength and frequency detected.",
      ["Doppler effect"],
      rw={"red shift": "Red shift is one example, for light from galaxies moving away. The name for any kind of wave is the Doppler effect.",
          "redshift": "Red shift is one example, for light from galaxies moving away. The name for any kind of wave is the Doppler effect.",
          "echo": "An echo is reflected sound. A change of frequency caused by a moving source is the Doppler effect.",
          "refraction": "Refraction is a change of direction when a wave enters a new material. This is the Doppler effect.",
          "reflection": "Reflection is a wave bouncing back from a surface. This is the Doppler effect.",
          "resonance": "Resonance is something else. A change of frequency caused by a moving source is the Doppler effect.",
          "frequency shift": "That describes what happens but doesn't name the effect: the Doppler effect.",
          "pitch": "Pitch goes with frequency, but the question asks for the name of the effect: the Doppler effect.",
          "pitch change": "That describes what you hear but doesn't name the effect: the Doppler effect.",
          "interference": "Interference is something else. A change of frequency caused by a moving source is the Doppler effect.",
          "diffraction": "Diffraction is waves spreading out through a gap. This is the Doppler effect.",
          "sonic boom": "A sonic boom comes from something moving faster than sound. The change of frequency from a moving source is the Doppler effect."},
      accept_if=[["doppler"]], reject_words=["not"],
      not_with=["S24-08", "S24-13", "S24-18", "S24-26"])

twotier("S24-04", "P3.8", 2, "A fire engine drives towards a person with its siren on. The person stands still in front of it.",
        "Compared with the siren standing still, what is the speed of the sound waves reaching the person?",
        [o("The same speed", True),
         o("A faster speed", why="The sound travels at the speed set by the air. The fire engine's movement changes the spacing of the waves, not their speed."),
         o("A slower speed", why="The waves are closer together, but they don't slow down: the speed of sound is set by the air.")],
        "Why?",
        [o("The speed of sound depends on the air it travels through.", True, sup="The same speed"),
         o("The speed of the fire engine adds to the speed of the sound.", why="Once a sound wave leaves the siren it travels through the air at the speed of sound, however fast the fire engine goes.", sup="A faster speed"),
         o("The siren pushes each wave forward as it moves.", why="The siren starts each wave from a new position, which squashes the waves together. It doesn't make them travel faster.", sup="A faster speed"),
         o("The waves are squashed together, which holds them back.", why="Squashing the waves shortens the wavelength. The wave speed stays the same: it depends on the air.", sup="A slower speed")],
        "Wave speed depends on the material the wave travels through, not on the source. A moving source changes the wavelength and frequency, not the wave speed. A common exam mistake is to say the waves speed up.",
        ["Doppler effect", "wave speed"],
        not_with=["S24-02", "S24-05", "S24-06", "S24-12"])

mcq("S24-05", "P3.8", 2, "A {src} sounding its horn drives towards Ali at a steady speed. Ali hears a higher frequency than the horn gives out. Which explanation is correct?",
    [o("The wavefronts reaching Ali are closer together, and the wave speed is unchanged.", True),
     o("The wavefronts reaching Ali are closer together, and the wave speed is increased.", why="The wavefronts are closer together, but the wave speed doesn't change: it is set by the air, not by the {src}."),
     o("The wavefronts reaching Ali are further apart, and the wave speed is unchanged.", why="Further apart (a longer wavelength) at the same speed would give a lower frequency. In front of the {src} the waves are squashed closer together."),
     o("The wavefronts reaching Ali are further apart, and the wave speed is increased.", why="In front of a source moving towards you the waves are squashed closer together, and the wave speed stays the same.")],
    "In front of a moving source the wavefronts are closer together (shorter wavelength). The wave speed is unchanged, so by v = f × λ more waves arrive each second: a higher frequency.",
    ["Doppler effect", "wavefront", "wave speed"],
    not_with=["S24-01", "S24-02", "S24-04", "S24-06", "S24-12"],
    variants=[{"src": "car"}, {"src": "motorbike"}, {"src": "van"}])

multi("S24-06", "P3.8", 2, "A train sounding its horn at a steady note approaches a station. Which statements about the sound reaching a person on the platform are true? Choose all that apply.",
      [o("Its wavelength is shorter than if the train were still.", True),
       o("Its frequency is higher than the note the horn gives out.", True),
       o("It travels through the air at the usual speed of sound.", True),
       o("Its speed is greater, as the train's speed is added on.", why="Sound travels through the air at the speed of sound, whatever the train is doing. Only the wavelength and frequency change."),
       o("Its frequency stays the same, but it gets louder as the train nears.", why="The frequency doesn't stay the same: the waves in front of the train are squashed, so more arrive each second. Getting louder is a separate change."),
       o("The train driver hears the same higher note as the person.", why="The driver moves with the horn, so the driver hears the note it gives out. Only someone the train moves towards hears a higher note.")],
      "In front of the train the waves are squashed: shorter wavelength, same wave speed, so a higher frequency. The driver, moving with the horn, hears its own note.",
      ["Doppler effect", "wavelength", "frequency"],
      not_with=["S24-01", "S24-04", "S24-05", "S24-07"])

twotier("S24-07", "P3.8", 2, "{src} drives along a straight road towards Mia with its siren on. Mia stands still on the pavement ahead of it. The driver sits in the cab.",
        "Compared with the frequency the driver hears, what frequency does Mia hear?",
        [o("Higher", True),
         o("Lower", why="Being further away makes the sound quieter, not lower. The siren is moving towards Mia, so she hears a higher frequency."),
         o("The same", why="The driver moves with the siren, so hears the frequency it gives out. The siren moves towards Mia, so the waves reaching her are squashed together.")],
        "Why?",
        [o("The siren moves towards Mia, but not towards or away from the driver.", True, sup="Higher"),
         o("Mia is further from the siren, so its waves spread out more.", why="Distance changes how loud the sound is, not its frequency. What matters is movement towards or away.", sup="Lower"),
         o("The waves travel further to reach Mia, so they stretch out.", why="Waves don't stretch as they travel. Behind a source moving away they are further apart, but Mia is in front of it.", sup="Lower"),
         o("The siren gives out one frequency, so everyone hears that.", why="Only someone who doesn't move relative to the siren hears that frequency. Mia is ahead of the moving siren.", sup="The same")],
        "Only movement towards or away matters. The driver moves with the siren and hears the frequency it gives out. Mia is ahead of the moving siren, so the waves reaching her are squashed: she hears a higher frequency.",
        ["Doppler effect", "frequency"],
        not_with=["S24-06", "S24-62"],
        variants=[{"src": "A fire engine"}, {"src": "An ambulance"}, {"src": "A police car"}])

mcq("S24-08", "P3.8", 3, "A communications satellite orbits above the equator once every 24 hours, in the same direction as the Earth spins. A dish on the ground receives its radio waves and detects no Doppler effect. Why?",
    [o("The satellite does not move towards or away from the dish.", True),
     o("The satellite moves at a steady speed all the way round.", why="A source moving towards or away at a steady speed still shows the Doppler effect, like a car driving past at a steady speed. There is none here because the satellite turns with the Earth, keeping the same distance from the dish."),
     o("The radio waves travel through a vacuum for most of the way.", why="Waves in a vacuum still show the Doppler effect if the source moves towards or away. There is none here because the satellite turns with the Earth, keeping the same distance from the dish."),
     o("Radio waves are transverse, so they show no Doppler effect.", why="Transverse waves such as light show the Doppler effect too. There is none here because the satellite turns with the Earth, so it doesn't move towards or away from the dish.")],
    "The Doppler effect needs the source to move towards or away from the observer. This satellite turns with the Earth, so its distance from the dish stays the same and the frequency is unchanged.",
    ["Doppler effect"], not_with=["S24-18"])

mcq("S24-09", "P3.8", 3, "A buzzer on a string is swung round in a horizontal circle at a steady speed. A student stands a few metres outside the circle, level with it. What does she hear as the buzzer goes round once?",
    [o("The pitch goes up and then down once in each turn.", True),
     o("The pitch stays steady, but the sound gets louder and quieter.", why="The pitch doesn't stay steady: it is higher while the buzzer moves towards her and lower while it moves away."),
     o("The pitch is highest when the buzzer is at the point nearest her.", why="Being close makes the sound louder, not higher. At the nearest point the buzzer is moving sideways, neither towards nor away from her. The pitch is highest while it moves towards her."),
     o("The pitch rises steadily for as long as the buzzer keeps turning.", why="The buzzer moves towards her for half of each turn and away for the other half, so the pitch goes up and then down.")],
    "For part of each turn the buzzer moves towards her (higher frequency), and for part it moves away (lower frequency). Being closer makes it louder, not higher.",
    ["Doppler effect", "frequency"], not_with=["S24-10"])

twotier("S24-10", "P3.8", 3, "A buzzer on a string is swung round in a horizontal circle. A student stands outside the circle and listens. The buzzer is then swung round faster.",
        "What happens to the highest frequency she hears?",
        [o("It is higher", True),
         o("It is the same", why="The buzzer gives out the same frequency, but a faster-moving source squashes the waves in front of it more, so the highest frequency heard rises."),
         o("It is lower", why="Moving faster towards her squashes the waves more, so the highest frequency is higher, not lower.")],
        "Why?",
        [o("Faster movement towards her squashes the waves more.", True, sup="It is higher"),
         o("The sound waves leave a faster buzzer at a higher speed.", why="The speed of sound is set by the air, not by the buzzer. The waves are squashed closer together, so the frequency is higher.", sup="It is higher"),
         o("The waves are squashed by the same amount at any speed.", why="The faster the buzzer moves towards her, the more the waves in front of it are squashed, so the shorter the wavelength and the higher the frequency.", sup="It is the same"),
         o("Swinging the buzzer faster makes it give out a lower note.", why="The buzzer's own note doesn't change when it is swung faster. A faster approach squashes the waves more, so she hears a higher frequency.", sup="It is lower")],
        "The faster the source moves towards you, the more the waves are squashed, so the shorter the wavelength and the higher the frequency you hear. The wave speed stays the same.",
        ["Doppler effect", "frequency"], not_with=["S24-09"])

multi("S24-11", "P3.8", 2, "A {src} moves steadily away from Leo. Compared with the sound waves it gives out when still, which of these are greater for the sound waves reaching Leo? Choose all that apply.",
      [o("The wavelength", True),
       o("The time period", True),
       o("The frequency", why="Behind a moving source the waves are stretched, so fewer reach Leo each second: the frequency is lower."),
       o("The wave speed", why="The wave speed is set by the air. It doesn't change when the source moves."),
       o("The pitch", why="Pitch goes with frequency, and the frequency is lower, so the pitch is lower."),
       o("The number of waves arriving each second", why="That is the frequency, and it is lower: the waves are stretched further apart.")],
      "Moving away stretches the waves: longer wavelength. The wave speed is unchanged, so the frequency is lower, and the time period is longer (f = 1 ÷ T).",
      ["Doppler effect", "wavelength", "time period"],
      not_with=["S24-02"],
      variants=[{"src": "buzzer"}, {"src": "car sounding its horn"}, {"src": "siren"}])

typed("S24-12", "P3.8", 2, "A toy boat moves forward across a still pond of the same depth everywhere, bobbing up and down to make water waves. The wavefronts in front of the boat are closer together than those behind it. Which property of the waves must be the same in front of the boat and behind it?",
      "One or two words",
      ["wave speed", "speed", "speed of the waves", "speed of the wave", "their speed", "the speed", "how fast they travel", "how fast the waves travel", "how fast they move",
       "speed does not change", "wave speed does not change", "the speed does not change", "the wave speed does not change", "speed of the waves does not change",
       "speed not frequency", "speed not the frequency", "speed not wavelength", "speed not the wavelength", "wave speed not frequency", "wave speed not wavelength",
       "speed not frequency or wavelength", "speed of the waves not the boat", "the speed of the waves not the boat", "wave speed not the frequency", "wave speed not the wavelength", "speed of the waves not the speed of the boat",
       "velocity", "wave velocity", "velocity of the waves", "the velocity", "their velocity"],
      ["frequency", "wavelength", "amplitude", "time period", "period", "pitch", "wavefronts", "energy", "height", "direction", "speed of sound",
       "speed and direction", "velocity and direction", "speed of the boat", "the speed of the boat"],
      ["speed", "wave speed", "the speed of the waves", "Speed.", "their speed is the same", "the wave speed", "spead", "the waves travel at the same speed", "speed doesn't change", "the speed does not change",
       "how fast they travel", "how fast the waves move", "how fast the waves travel through the water", "the speed they travel at",
       "speed, not frequency", "speed not wavelength", "speed of the waves not the boat", "wave speed, not the frequency", "velocity", "wave velocity", "the velocity of the waves"],
      ["frequency", "wavelength", "amplitude", "the speed changes", "time period", "speed is different", "the speed is faster in front",
       "speed and direction", "the speed and direction of the waves", "how fast the boat bobs", "how fast it vibrates", "frequency not speed", "speed of the boat"],
      "Wave speed depends on the water, not on the source, so it is the same in front and behind. In front the wavelength is shorter and the frequency higher; behind, the opposite.",
      ["Doppler effect", "wave speed"],
      rw={"frequency": "The frequency is higher in front of the boat, where the waves are squashed, and lower behind. The wave speed is the same.",
          "wavelength": "The wavelength is shorter in front of the boat and longer behind: that is what the wavefronts show. The wave speed is the same.",
          "amplitude": "Nothing in the question fixes the amplitude. The property set by the water itself, so it must be the same, is the wave speed.",
          "time period": "The time period goes with the frequency, which is different in front and behind. The wave speed is the same.",
          "period": "The time period goes with the frequency, which is different in front and behind. The wave speed is the same.",
          "pitch": "Water waves don't have a pitch, and frequency changes here anyway. The wave speed is the same.",
          "wavefronts": "The spacing of the wavefronts is different in front and behind. The wave speed is the same.",
          "energy": "Name a property of the waves that the water sets: the wave speed.",
          "height": "Nothing in the question fixes the wave height. The property set by the water itself is the wave speed.",
          "direction": "The waves spread out in all directions. The property that must be the same is the wave speed.",
          "speed of sound": "These are water waves, not sound. The property that must be the same is the wave speed.",
          "speed and direction": "The speed is the same, but the waves in front and behind travel in opposite directions.",
          "velocity and direction": "The speed is the same, but the waves in front and behind travel in opposite directions.",
          "speed of the boat": "The boat's speed belongs to the boat, not the waves. The speed of the waves is the same in front and behind.",
          "the speed of the boat": "The boat's speed belongs to the boat, not the waves. The speed of the waves is the same in front and behind."},
      accept_if=[["speed"], ["how", "fast"], ["velocity"]],
      reject_words=["not", "different", "faster", "slower", "changes", "increases", "decreases", "frequency", "wavelength", "amplitude",
                    "direction", "bobs", "bobbing", "vibrates", "vibrating", "oscillates", "boat"],
      not_with=["S24-02", "S24-04", "S24-05", "S24-06"])

mcq("S24-13", "P3.8", 1, "What causes the Doppler effect?",
    [o("A wave source moving towards or away from an observer", True),
     o("A wave crossing the boundary into a different material", why="That causes refraction. The Doppler effect is caused by the source moving towards or away from the observer."),
     o("A wave bouncing back off a boundary between materials", why="That is reflection. The Doppler effect is caused by the source moving towards or away from the observer."),
     o("A wave source being very close to an observer", why="Being close makes a sound louder, not higher. The Doppler effect needs the source to move towards or away from the observer.")],
    "The Doppler effect is the change in observed frequency and wavelength when the source moves relative to the observer. Examiners look for the idea of movement, not just 'close' or 'far'.",
    ["Doppler effect"], not_with=["S24-03", "S24-26"])

cols("S24-14", "P3.8", 2, "A diagram shows circular wavefronts from a source of sound moving in a straight line at a steady speed. The wavefronts are closest together on the left of the source and furthest apart on the right. Choose one answer in each column.",
     [("Which way is the source moving?", [o("To the left", True),
                                           o("To the right", why="The source squashes the waves in front of it. They are closest together on the left, so it is moving left."),
                                           o("It is not moving", why="A still source makes evenly spaced circles. Uneven spacing shows it is moving, towards where they are squashed.")]),
      ("Where does a listener standing still hear the lowest frequency?", [o("On the right", True),
                                                 o("On the left", why="The left has the shortest wavelength, so the highest frequency. The lowest is on the right, behind the source."),
                                                 o("The same everywhere", why="The wave speed is the same everywhere, but the wavelength isn't, so the frequency isn't either.")])],
     "The wavefronts bunch up in front of a moving source and spread out behind it. Behind it, the wavelength is longest and the frequency lowest.",
     ["Doppler effect", "wavefront"], not_with=["S24-01", "S24-12"])

v = []
# Answers exact, or 3 s.f. that a 2 s.f. answer still matches within 0.5%; source speeds 20-30 m/s (all vehicles).
for th, f, dirn, lam in [("motorbike horn", 500, "towards", 0.64), ("motorbike horn", 530, "away from", 0.68), ("car horn", 800, "towards", 0.40), ("car horn", 850, "away from", 0.42),
                         ("siren", 400, "towards", 0.775), ("siren", 425, "away from", 0.85), ("train horn", 640, "towards", 0.50), ("train horn", 680, "away from", 0.55)]:
    v.append({"thing": th, "f": f, "dir": dirn, "lam": lam, "answer": r9(340 / lam)})
numeric("S24-15", "P3.8", 2, "A {thing} gives out sound of frequency {f} Hz. It moves {dir} you at a steady speed. The sound waves reaching you have a wavelength of {lam} m. The speed of sound in air is 340 m/s. What frequency do you hear?",
        "Hz", v,
        "Use v = f × λ with the wavelength that reaches you: substitute, then divide the wave speed by the wavelength. The wave speed is still 340 m/s: the movement changes only the wavelength, and so the frequency. Towards you gives more than the frequency given out; away gives less.",
        ["Doppler effect", "frequency", "wavelength"], wrong_from=["340*lam", "lam/340", "f", "f*lam", "340/f"])
work("S24-15", "Use v = f × λ with the wavelength that reaches you. The wave speed is still 340 m/s: the movement changes only the wavelength, and so the frequency.\n"
     "v = f × λ\n340 = f × {lam}\nf = 340 ÷ {lam}\nf = {xA} Hz\nTowards you gives more than the frequency given out; away gives less.")

spot("S24-16", "P3.8", 2, "A car sounding its horn drives away from you. A student explains what you hear.",
     ["The car moves away from me, so the wavefronts reaching me are squashed closer together.",
      "So the wavelength of the sound reaching me is shorter.",
      "The speed of the sound waves does not change.",
      "So I hear a higher frequency than the horn gives out."], 0,
     [o("The car moves away from me, so the wavefronts reaching me are stretched further apart.", True),
      o("The car moves away from me, so the wavefronts reaching me are the same distance apart.", why="A moving source changes the spacing of the waves. Behind it they are stretched further apart."),
      o("The car is far away from me, so the wavefronts reaching me are stretched further apart.", why="Distance alone doesn't change the spacing of the waves: movement does. It is because the car moves away that they are stretched."),
      o("The car is far away from me, so the wavefronts reaching me are the same distance apart.", why="The car is moving away, and that stretches the waves behind it. It is the movement that matters, not the distance.")],
     "Moving away stretches the waves behind the car: longer wavelength, same wave speed, so you hear a lower frequency than the horn gives out.",
     ["Doppler effect", "wavefront", "wavelength"], carried=[1, 3])

mcq("S24-18", "P3.8", 1, "Which statement about the Doppler effect is correct?",
    [o("Every kind of wave shows it, when the source moves towards or away from the observer.", True),
     o("Every kind of wave shows it, when the source moves faster than the waves themselves.", why="The source doesn't need to beat the waves: a car at 15 m/s still squashes the sound waves in front of it. Any movement towards or away from the observer will do."),
     o("Only sound waves show it, when the source moves towards or away from the observer.", why="Light and other waves show it too: police radar speed guns use the Doppler effect of microwaves. The movement part is right."),
     o("Only sound waves show it, when the source moves faster than the waves themselves.", why="All kinds of wave show it, including light and water waves, and any movement towards or away from the observer will do, however slow.")],
    "Every kind of wave shows the Doppler effect when its source moves towards or away from the observer: sound, water waves, light and other electromagnetic waves. The source can move at any speed.",
    ["Doppler effect"], not_with=["S24-03", "S24-08", "S24-13"])

# ---------------- P3.9 all waves can be reflected and refracted ----------------
mcq("S24-20", "P3.9", 1, "Which statement about refraction is correct?",
    [o("Sound and light can both be refracted, as their speed changes at a boundary.", True),
     o("Sound and light can both be refracted, as their frequency changes at a boundary.", why="Refraction is right, but the frequency doesn't change at a boundary: the source sets it. It is the change of speed that turns the waves."),
     o("Only light can be refracted, as only light changes speed at a boundary.", why="Sound changes speed at a boundary too: it travels faster in water than in air. So sound can be refracted, like all waves."),
     o("Only light can be refracted, as only light changes frequency at a boundary.", why="Sound can be refracted too, and no wave's frequency changes at a boundary. Refraction happens because the speed changes.")],
    "All waves can be reflected (bounce back from a surface) and refracted (change direction when their speed changes as they cross into a different material). The frequency stays the same.",
    ["reflection", "refraction"], not_with=["S24-25", "S24-31"])

multi("S24-21", "P3.9", 2, "Which of these are examples of refraction? Choose all that apply.",
      [o("Water waves slow down and turn as they move into shallower water.", True),
       o("Light bends as it passes at an angle from air into glass.", True),
       o("Sound curves as it moves into a layer of warmer air.", True),
       o("Light changes direction as it bounces off a mirror.", why="Bouncing back off a surface is reflection. Refraction happens when a wave crosses into a different material and its speed changes."),
       o("Sound changes direction as it bounces back off a cliff.", why="An echo is reflection. Refraction happens when a wave passes into a different material and its speed changes."),
       o("A siren's pitch changes as it drives past you.", why="That is the Doppler effect, caused by the siren moving. Refraction is a change of direction at a boundary.")],
      "Refraction: a wave changes direction as it crosses into a different material (or water of a different depth) because its speed changes. Bouncing back is reflection.",
      ["refraction", "reflection"], not_with=["S24-30", "S24-26"])

typed("S24-22", "P3.9", 2, "Water waves move from deep water into shallow water, where they travel more slowly. Which property of the waves stays the same?", "One or two words",
      ["frequency", "the frequency", "time period", "period", "frequency and time period", "frequency and period", "frequency of the waves", "the frequency of the waves",
       "frequency does not change", "the frequency does not change", "frequency of the waves does not change", "time period does not change", "period does not change",
       "frequency not speed", "frequency not the speed", "frequency not wavelength", "frequency not the wavelength", "the frequency not the speed",
       "frequency not speed or wavelength", "frequency not wavelength or speed", "frequency not wave speed", "time period not speed", "period not speed"],
      ["wavelength", "speed", "wave speed", "amplitude", "direction", "energy", "velocity", "height"],
      ["frequency", "Frequency.", "the frequency", "frequncy", "time period", "period", "the frequency stays the same", "frequency of the waves", "frequency doesn't change", "the frequency does not change",
       "the number of waves per second", "number of waves each second", "how many waves pass every second",
       "frequency not speed", "frequency, not wavelength", "frequency, not the speed", "the frequency, not the wavelength", "frequency not speed or wavelength"],
      ["wavelength", "speed", "amplitude", "frequency decreases", "the wavelength stays the same", "direction", "frequency changes", "the number of waves per second decreases"],
      "The source sets the frequency, so it doesn't change when the waves slow down. With the speed lower and the frequency the same, v = f × λ means the wavelength is shorter.",
      ["refraction", "frequency"],
      rw={"wavelength": "The wavelength gets shorter: the waves slow down but the same number arrive each second. The frequency stays the same.",
          "speed": "The question says they slow down. The frequency stays the same.",
          "wave speed": "The question says they slow down. The frequency stays the same.",
          "velocity": "The question says they slow down. The frequency stays the same.",
          "amplitude": "The amplitude can change in shallow water. The property that must stay the same, set by the source, is the frequency.",
          "direction": "The direction can change as they slow down: that is refraction. The frequency stays the same.",
          "energy": "Name a property of the waves: the frequency, which the source sets.",
          "height": "The height of the waves can change in shallow water. The frequency stays the same."},
      accept_if=[["frequency"], ["period"], ["waves", "per", "second"], ["waves", "each", "second"], ["waves", "every", "second"]],
      reject_words=["not", "changes", "increases", "decreases", "higher", "lower", "wavelength", "speed", "amplitude", "shorter", "longer"],
      not_with=["S24-23", "S24-29"])

cols("S24-23", "P3.9", 2, "{w} from {a} into {b}, where {they} more slowly. Choose one answer in each column.",
     [("Its frequency", [o("Stays the same", True),
                         o("Increases", why="The source sets the frequency. Slowing down doesn't change how many waves arrive each second."),
                         o("Decreases", why="The source sets the frequency. Slowing down changes the wavelength, not the frequency.")]),
      ("Its wavelength", [o("Decreases", True),
                          o("Increases", why="The wave speed falls and the frequency stays the same, so by v = f × λ the wavelength must fall too."),
                          o("Stays the same", why="With a lower speed and the same frequency, v = f × λ means the wavelength must be shorter.")])],
     "When a wave crosses into a material where it is slower, its frequency stays the same (the source sets it) and its wavelength gets shorter (v = f × λ).",
     ["refraction", "frequency", "wavelength"],
     not_with=["S24-22", "S24-28", "S24-29"],
     variants=[{"w": "Light passes", "a": "air", "b": "glass", "they": "it travels"},
               {"w": "A water wave passes", "a": "deep water", "b": "shallow water", "they": "it travels"},
               {"w": "Light passes", "a": "air", "b": "water", "they": "it travels"}])

twotier("S24-24", "P3.9", 2, "A ray of light passes at an angle from air into {m}. It changes direction at the surface.",
        "What is this called?",
        [o("Refraction", True),
         o("Reflection", why="Reflection is light bouncing back off a surface. Here the light passes into the {m} and changes direction: refraction."),
         o("Total internal reflection", why="Total internal reflection happens inside a material, when no light gets out. Here the light enters the {m}.")],
        "What causes it?",
        [o("The light changes speed as it enters the {m}.", True, sup="Refraction"),
         o("The light's frequency is lowered by the {m}.", why="The frequency stays the same at a boundary: the source sets it. The speed changes, and that changes the direction.", sup="Refraction"),
         o("The light bounces back off the surface of the {m}.", why="Some light does reflect, but the light that goes into the {m} changes direction because its speed changes.", sup="Reflection"),
         o("The light meets the surface beyond the critical angle.", why="The critical angle applies to light trying to leave a material such as glass, not light going into it.", sup="Total internal reflection")],
        "Refraction is a change of direction when a wave crosses into a different material at an angle, because its speed changes. The frequency stays the same.",
        ["refraction", "wave speed"], not_with=["S24-26"],
        variants=[{"m": "glass"}, {"m": "water"}, {"m": "Perspex"}])

twotier("S24-25", "P3.9", 2, "Sound travels faster in water than in air. A sound wave passes at an angle from air into water.",
        "Can the sound wave be refracted at the water surface?",
        [o("Yes", True),
         o("No", why="Sound can be refracted: any wave whose speed changes as it crosses a boundary at an angle changes direction.")],
        "Why?",
        [o("Its speed changes as it crosses into the water.", True, sup="Yes"),
         o("It bends because water is denser than air.", why="Density on its own isn't the reason. A wave changes direction because its speed changes at the boundary.", sup="Yes"),
         o("Only transverse waves can change direction at a boundary.", why="All waves can be refracted, longitudinal ones such as sound included.", sup="No"),
         o("Sound needs particles, so it can only be reflected.", why="Water and air both have particles, so sound travels in both. It can be reflected and refracted.", sup="No")],
        "All waves can be refracted. Sound changes speed when it passes from air into water, so it changes direction if it meets the surface at an angle.",
        ["refraction", "sound"], not_with=["S24-20", "S24-31"])

cols("S24-26", "P3.9", 1, "Match each description to the name of the effect. Choose one answer in each column.",
     [("A wave bounces back from a surface", [o("Reflection", True),
                                              o("Refraction", why="Refraction is a change of direction as a wave passes into a new material. Bouncing back is reflection."),
                                              o("Doppler effect", why="The Doppler effect is a change of frequency from a moving source. Bouncing back is reflection.")]),
      ("A wave changes direction as it enters a new material", [o("Refraction", True),
                                                                 o("Reflection", why="Reflection is bouncing back. Changing direction as it enters a new material is refraction."),
                                                                 o("Doppler effect", why="The Doppler effect is a change of frequency from a moving source. This is refraction.")]),
      ("The frequency detected changes as the source moves", [o("Doppler effect", True),
                                                              o("Reflection", why="Reflection is bouncing back. A change of frequency from a moving source is the Doppler effect."),
                                                              o("Refraction", why="Refraction is a change of direction at a boundary. This is the Doppler effect.")])],
     "Reflection: bouncing back. Refraction: changing direction on entering a new material, because the speed changes. Doppler effect: a change of frequency because the source moves.",
     ["reflection", "refraction", "Doppler effect"],
     not_with=["S24-03", "S24-13", "S24-21", "S24-24", "S24-30"])

mcq("S24-27", "P3.9", 3, "Out at sea, water waves travel towards a straight beach at an angle. Nearer the beach the water gets shallower and the waves slow down. How does their direction change as they near the beach?",
    [o("They turn to travel more directly towards the beach.", True),
     o("They swing round until they run parallel to the beach.", why="Slowing down bends waves towards the normal, which here points straight at the beach. So they turn to face the beach more directly."),
     o("They keep the same direction, as only their speed changes.", why="When waves slow down at an angle to the boundary, their direction changes too: that is refraction."),
     o("They bounce back out to sea at the same angle.", why="That would be reflection, as from a harbour wall. Shallower water slows the waves, so they refract.")],
    "Waves slowing down at an angle bend towards the normal. Near a beach the normal points straight at the shore, so waves turn to arrive almost head-on.",
    ["refraction", "normal"], not_with=["S24-28"])

mcq("S24-28", "P3.9", 3, "{w} at 90° to the boundary, travelling along the normal. They slow down as they cross it. What happens to them?",
    [o("They keep their direction, and their wavelength gets shorter.", True),
     o("They keep their direction, and their wavelength stays the same.", why="They slow down with the same frequency, so by v = f × λ the wavelength must get shorter."),
     o("They change direction, and their wavelength gets shorter.", why="Along the normal, a change of speed doesn't change the direction. The wavelength does get shorter."),
     o("They change direction, and their wavelength stays the same.", why="Along the normal the direction doesn't change. Slowing down with the same frequency makes the wavelength shorter.")],
    "Waves that meet a boundary along the normal change speed and wavelength but not direction. A change of direction only happens when they arrive at an angle.",
    ["refraction", "normal", "wavelength"], not_with=["S24-23", "S24-27"],
    variants=[{"w": "Light waves pass from air into glass"}, {"w": "Water waves pass from deep into shallow water"}])

spot("S24-29", "P3.9", 2, "Water waves pass from deep water into shallow water, where they travel more slowly. A student explains what happens to their wavelength.",
     ["In the shallow water the waves travel more slowly.",
      "The frequency decreases, because the waves slow down.",
      "Wave speed = frequency × wavelength.",
      "So the wavelength stays the same."], 1,
     [o("The frequency stays the same, because the source sets it.", True),
      o("The frequency stays the same, because the speed stays the same.", why="The first line says the speed falls. The frequency stays the same because the source sets it."),
      o("The frequency increases, because the waves slow down.", why="Slowing down doesn't change how many waves the source makes each second: the frequency stays the same."),
      o("The frequency increases, because the waves bunch up.", why="The waves bunch up because they slow down, but the same number still arrive each second: the frequency stays the same.")],
     "The source sets the frequency, so it doesn't change when the waves slow down. Lower speed with the same frequency means, by v = f × λ, a shorter wavelength.",
     ["refraction", "frequency", "wavelength"], carried=[3], not_with=["S24-22", "S24-23"])

mcq("S24-30", "P3.9", 2, "Which of these is an example of a wave being reflected?",
    [o("Microwaves bounce off the metal walls inside a microwave oven.", True),
     o("Light bends as it passes from air into a glass block.", why="Bending as it enters a new material is refraction. Reflection is bouncing back off a surface."),
     o("A car horn sounds lower in pitch once the car has passed.", why="That is the Doppler effect, caused by the car moving away. Reflection is bouncing back off a surface."),
     o("Water waves turn as they move from deep into shallow water.", why="Turning because the speed changes is refraction. Reflection is bouncing back off a surface.")],
    "Reflection is a wave bouncing back off a surface. All waves can be reflected: light off a mirror, sound off a cliff (an echo), microwaves off metal.",
    ["reflection"], not_with=["S24-21", "S24-26"])

mcq("S24-31", "P3.9", 2, "Waves from an earthquake travel through rock. They meet the boundary with a different type of rock at an angle, and travel faster in the new rock. What happens to them at the boundary?",
    [o("They change direction, because their speed changes.", True),
     o("They bend, because the new rock gives them a higher frequency.", why="The frequency stays the same at a boundary: the source sets it. It is the change of speed that changes the direction."),
     o("They keep going straight, as only light can be refracted.", why="All waves can be refracted, including waves through rock."),
     o("They keep going straight, as they are not electromagnetic.", why="Refraction isn't only for electromagnetic waves. Any wave that changes speed at an angle to a boundary changes direction.")],
    "All waves can be refracted. Waves that cross a boundary at an angle and change speed change direction, whatever kind of wave they are.",
    ["refraction"], not_with=["S24-20", "S24-25"])


# =====================================================================
# S25 The EM spectrum
# =====================================================================

# ---------------- P3.10 a continuous spectrum; all travel at the same speed in free space ----------------
mcq("S25-01", "P3.10", 1, "What do all electromagnetic waves have in common when they travel through a vacuum?",
    [o("They all have the same speed.", True),
     o("They all have the same frequency.", why="Their frequencies are very different: gamma rays have far higher frequencies than radio waves. What they share is their speed."),
     o("They all have the same wavelength.", why="Their wavelengths range from kilometres (radio waves) to far less than an atom (gamma rays). What they share is their speed."),
     o("They all have the same amplitude.", why="The amplitude depends on the source, not on the kind of wave. What all EM waves share in a vacuum is their speed.")],
    "All electromagnetic waves travel at the same speed in a vacuum (free space): 3.0 × 10⁸ m/s.",
    ["electromagnetic spectrum", "speed"], not_with=["S25-02", "S25-03", "S25-04", "S25-05", "S25-10", "S25-14"])

_SUP = str.maketrans("0123456789-", "⁰¹²³⁴⁵⁶⁷⁸⁹⁻")


def _std(m, e):
    """Standard form as printed on Edexcel papers: 3.0 × 10⁸ (plain decimal for powers 0 to -2)."""
    if e == 0:
        return "%.1f" % m
    if e in (-1, -2):
        return ("%." + str(1 - e) + "f") % (m * 10 ** e)
    return "%.1f × 10%s" % (m, str(e).translate(_SUP))


# The speed is never printed: the student finds it from the first wave and uses it for the second (same speed in a vacuum).
v = []
for a, f1, l1, b, f2 in [("visible light", (6.0, 14), (5.0, -7), "radio waves", (1.5, 8)),
                         ("x-rays", (3.0, 18), (1.0, -10), "microwaves", (1.2, 10)),
                         ("infrared radiation", (1.5, 14), (2.0, -6), "radio waves", (6.0, 7)),
                         ("gamma rays", (3.0, 20), (1.0, -12), "radio waves", (1.0, 8)),
                         ("radio waves", (1.0, 8), (3.0, 0), "visible light", (5.0, 14)),
                         ("microwaves", (1.5, 10), (2.0, -2), "ultraviolet radiation", (1.2, 15))]:
    F1, L1, F2 = f1[0] * 10 ** f1[1], l1[0] * 10 ** l1[1], f2[0] * 10 ** f2[1]
    v.append({"a": a, "b": b, "fs1": _std(*f1), "ls1": _std(*l1), "fs2": _std(*f2), "F1": F1, "L1": L1, "F2": F2,
              "answer": float("%.6g" % (F1 * L1 / F2))})
numeric("S25-02", "P3.10", 2, "In a vacuum, the wavelength of {a} of frequency {fs1} Hz is {ls1} m. What is the wavelength in a vacuum of {b} of frequency {fs2} Hz?", "m",
        v,
        "All electromagnetic waves travel at the same speed in a vacuum. Find it from the first wave: f × λ gives 3.0 × 10⁸ m/s. Then for the second wave, substitute v and f into v = f × λ and divide v by f.",
        ["electromagnetic spectrum", "speed", "wavelength"], wrong_from=["L1", "L1*F2/F1", "F2/(F1*L1)", "F1*L1*F2"],
        not_with=["S25-01", "S25-03", "S25-04", "S25-05", "S25-10", "S25-14"])

work("S25-02", "All electromagnetic waves travel at the same speed in a vacuum. Find it from the first wave.\n"
     "v = f × λ\nv = {fs1} × {ls1}\nv = 3.0 × 10⁸ m/s\nThen use the same speed for the second wave.\nv = f × λ\n3.0 × 10⁸ = {fs2} × λ\nλ = 3.0 × 10⁸ ÷ ({fs2})\nλ = {xA} m")

twotier("S25-03", "P3.10", 2, "Gamma rays have a much higher frequency than radio waves.",
        "How does the speed of gamma rays in a vacuum compare with the speed of radio waves?",
        [o("The same", True),
         o("Gamma rays are faster", why="A higher frequency doesn't mean a higher speed. All electromagnetic waves travel at the same speed in a vacuum."),
         o("Gamma rays are slower", why="A shorter wavelength doesn't mean a lower speed. All electromagnetic waves travel at the same speed in a vacuum.")],
        "Why?",
        [o("All electromagnetic waves travel at the same speed in a vacuum.", True, sup="The same"),
         o("Waves with a higher frequency carry more energy, so they move faster.", why="Frequency doesn't change the speed of an electromagnetic wave in a vacuum. Every one travels at 3.0 × 10⁸ m/s.", sup="Gamma rays are faster"),
         o("Gamma rays are more penetrating, so they cut through space faster.", why="Penetrating power is about what a wave can pass through, not its speed. In a vacuum all EM waves have the same speed.", sup="Gamma rays are faster"),
         o("Waves with a shorter wavelength take more cycles to cover a distance.", why="They do, but each cycle takes less time, so the speed is the same: v = f × λ.", sup="Gamma rays are slower")],
        "All electromagnetic waves travel at 3.0 × 10⁸ m/s in a vacuum. Gamma rays have a higher frequency and a shorter wavelength, so v = f × λ is the same.",
        ["electromagnetic spectrum", "speed", "frequency"],
        not_with=["S25-01", "S25-02", "S25-04", "S25-05", "S25-10", "S25-28"])

multi("S25-04", "P3.10", 2, "Radio waves and gamma rays are very different. Which of these are true of both? Choose all that apply.",
      [o("Both are transverse waves.", True),
       o("Both can cross a vacuum.", True),
       o("Both move at 3.0 × 10⁸ m/s in a vacuum.", True),
       o("Both are harmful to the human body.", why="Gamma rays can cause cancer, but radio waves used for broadcasting are not a hazard in this way. Being harmful isn't something all EM waves share."),
       o("Both have the same frequency.", why="Gamma rays have a far higher frequency than radio waves. It is the speed that is the same."),
       o("Both are given out by unstable nuclei.", why="Gamma rays come from unstable nuclei, but radio waves come from electric currents in aerials.")],
      "All electromagnetic waves are transverse, can travel through a vacuum and travel at the same speed in a vacuum. Give properties, not uses or dangers.",
      ["electromagnetic spectrum", "transverse"], not_with=["S25-01", "S25-03", "S25-05"])

cols("S25-05", "P3.10", 1, "Compare visible light with x-rays. Choose one answer in each column.",
     [("Type of wave", [o("Both transverse", True),
                        o("Both longitudinal", why="All electromagnetic waves are transverse."),
                        o("Light transverse, x-rays longitudinal", why="X-rays are electromagnetic waves, like light, so they are transverse too.")]),
      ("Speed in a vacuum", [o("The same", True),
                             o("Light is faster", why="All electromagnetic waves travel at the same speed in a vacuum."),
                             o("X-rays are faster", why="A higher frequency doesn't mean a higher speed: all EM waves travel at the same speed in a vacuum.")])],
     "Light and x-rays are both parts of the electromagnetic spectrum: both transverse, both 3.0 × 10⁸ m/s in a vacuum.",
     ["electromagnetic spectrum", "transverse", "speed"], not_with=["S25-01", "S25-02", "S25-03", "S25-04", "S25-10"])

multi("S25-06", "P3.10", 1, "Which of these are part of the electromagnetic spectrum? Choose all that apply.",
      [o("Visible light", True), o("Microwaves", True), o("Gamma rays", True),
       o("Sound waves", why="Sound is a longitudinal wave that needs a medium. It is not electromagnetic."),
       o("Alpha particles", why="Alpha particles are particles (2 protons and 2 neutrons), not electromagnetic waves. Gamma rays are the electromagnetic radiation from nuclei."),
       o("Water waves", why="Water waves are waves on the surface of water. They need water to travel, so they are not electromagnetic.")],
      "The electromagnetic spectrum: radio waves, microwaves, infrared, visible light, ultraviolet, x-rays and gamma rays. Sound and water waves need a medium, so they are not part of it.",
      ["electromagnetic spectrum"])

mcq("S25-09", "P3.10", 2, "Light is part of a continuous electromagnetic spectrum. What does 'continuous' mean here?",
    [o("Wavelengths change smoothly, with no gaps between regions.", True),
     o("The waves are given out non-stop, with no breaks in time.", why="'Continuous' describes the spectrum, not the source. It means there are no gaps: each region merges into the next."),
     o("Every region covers the same range of wavelengths.", why="The regions are very different sizes. 'Continuous' means there are no gaps between them."),
     o("The waves travel on forever without losing energy.", why="'Continuous' isn't about how far the waves go. It means the wavelengths change smoothly, with no gaps.")],
    "The electromagnetic spectrum is continuous: there are no gaps, and one region merges into the next. The names are just labels for ranges of wavelength.",
    ["electromagnetic spectrum", "continuous"])

mcq("S25-10", "P3.10", 2, "A distant star explodes in a single flash, giving out {a}, {b} and {c}. They cross the vacuum of space. Which reaches a space telescope near Earth first?",
    [o("None first: they arrive at once, as they have the same speed.", True),
     o("None first: they arrive at once, as they have the same frequency.", why="They do arrive at once, but their frequencies are very different. It is their speed in a vacuum that is the same."),
     o("The {hi} arrive first, as they have the highest speed.", why="A higher frequency doesn't mean a higher speed. All electromagnetic waves cross the vacuum of space at the same speed, so none gets ahead."),
     o("The {hi} arrive first, as they have the highest frequency.", why="The {hi} do have the highest frequency, but frequency doesn't change the speed. All electromagnetic waves cross the vacuum of space at the same speed.")],
    "All electromagnetic waves travel at the same speed through the vacuum of space, so waves that set off together arrive together.",
    ["electromagnetic spectrum", "speed"], not_with=["S25-01", "S25-02", "S25-03", "S25-05", "S25-15"],
    variants=[{"a": "gamma rays", "b": "visible light", "c": "radio waves", "hi": "gamma rays", "lo": "radio waves"},
              {"a": "x-rays", "b": "visible light", "c": "microwaves", "hi": "x-rays", "lo": "microwaves"},
              {"a": "gamma rays", "b": "infrared", "c": "radio waves", "hi": "gamma rays", "lo": "radio waves"}])

mcq("S25-11", "P3.10", 2, "A space probe near Saturn sends radio signals back to Earth across empty space. Which statement explains how the signals can reach Earth?",
    [o("Radio waves are electromagnetic, so they can travel through a vacuum.", True),
     o("Radio waves are longitudinal, so they can travel through a vacuum.", why="Radio waves are transverse, like all electromagnetic waves. Being electromagnetic is why they can cross a vacuum."),
     o("Radio waves are electromagnetic, so they pass from particle to particle.", why="Electromagnetic waves don't need particles. That is why they can cross empty space."),
     o("Radio waves are longitudinal, so they pass from particle to particle.", why="That describes sound, which can't cross empty space. Radio waves are transverse electromagnetic waves and need no particles.")],
    "Electromagnetic waves, such as radio waves and light, need no medium: they can travel through a vacuum. Sound needs particles, so it can't.",
    ["electromagnetic spectrum", "vacuum"], not_with=["S25-15"])

twotier("S25-14", "P3.10", 3, "Light travels at 3.0 × 10⁸ m/s in a vacuum and at about 2.0 × 10⁸ m/s in glass. A student says: 'This shows that electromagnetic waves don't all travel at the same speed in a vacuum.'",
        "Is the student right?",
        [o("No", True),
         o("Yes", why="The rule is about a vacuum. In a vacuum, light and every other EM wave travel at 3.0 × 10⁸ m/s; glass slowing light down doesn't change that.")],
        "Why?",
        [o("The speeds are only the same in a vacuum, not inside materials.", True, sup="No"),
         o("Light is not an electromagnetic wave, so the rule doesn't apply.", why="Light is an electromagnetic wave: visible light is part of the spectrum.", sup="No"),
         o("Light slows in glass, so EM waves must have different speeds.", why="Slowing down in glass is about the material. In a vacuum, all EM waves have the same speed.", sup="Yes"),
         o("Only gamma rays travel at 3.0 × 10⁸ m/s in a vacuum.", why="Every electromagnetic wave travels at 3.0 × 10⁸ m/s in a vacuum, not just gamma rays.", sup="Yes")],
        "All electromagnetic waves have the same speed in a vacuum (free space). In a material such as glass they slow down, which is why light refracts.",
        ["electromagnetic spectrum", "speed", "vacuum"], not_with=["S25-01", "S25-02", "S25-03"])

spot("S25-15", "P3.10", 2, "A space probe sends a radio signal and a flash of light towards Earth at the same moment. A student explains which reaches Earth first.",
     ["Both are electromagnetic waves.",
      "So both can travel through the vacuum of space.",
      "Radio waves have a lower frequency, so they travel more slowly.",
      "So the flash of light reaches Earth first."], 2,
     [o("Radio waves have a lower frequency, but they travel at the same speed.", True),
      o("Radio waves have a lower frequency, so they travel faster.", why="Frequency doesn't change the speed of an EM wave in a vacuum. Both travel at 3.0 × 10⁸ m/s."),
      o("Radio waves have a higher frequency, but they travel at the same speed.", why="Radio waves have the lowest frequency in the spectrum, lower than light. The speed part is right."),
      o("Radio waves have a higher frequency, so they travel faster.", why="Radio waves have a lower frequency than light, and frequency doesn't change the speed in a vacuum.")],
     "All EM waves travel at the same speed in a vacuum, so the radio signal and the light arrive together. Radio waves do have a lower frequency (and longer wavelength) than light.",
     ["electromagnetic spectrum", "speed", "frequency"], carried=[3], not_with=["S25-10", "S25-11"])

# ---------------- P3.11 the order of the spectrum, including the colours ----------------
mcq("S25-20", "P3.11", 2, "Which list is in order of increasing wavelength (shortest first)?",
    [o("{A}, {b}, {c}", True),
     o("{B}, {a}, {c}", why="{A} has a shorter wavelength than {b}, so it comes first."),
     o("{B}, {c}, {a}", why="{A} has the shortest wavelength of the three, so it comes first."),
     o("{C}, {a}, {b}", why="{C} has the longest wavelength of the three, so it comes last.")],
    "In order of increasing wavelength: gamma rays, x-rays, ultraviolet, visible light, infrared, microwaves, radio waves. Frequency goes the other way.",
    ["electromagnetic spectrum", "wavelength"], not_with=["S25-21"],
    variants=[{"a": "gamma rays", "b": "ultraviolet", "c": "microwaves", "A": "Gamma rays", "B": "Ultraviolet", "C": "Microwaves"},
              {"a": "x-rays", "b": "visible light", "c": "radio waves", "A": "X-rays", "B": "Visible light", "C": "Radio waves"},
              {"a": "ultraviolet", "b": "infrared", "c": "radio waves", "A": "Ultraviolet", "B": "Infrared", "C": "Radio waves"},
              {"a": "gamma rays", "b": "visible light", "c": "microwaves", "A": "Gamma rays", "B": "Visible light", "C": "Microwaves"}])

mcq("S25-21", "P3.11", 1, "Which part of the electromagnetic spectrum has a longer wavelength than {s} but a shorter wavelength than {l}?",
    [o("{K}", True), o("{D1}", why="{w1}"), o("{D2}", why="{w2}"), o("{D3}", why="{w3}")],
    "In order of decreasing wavelength: radio waves, microwaves, infrared, visible light, ultraviolet, x-rays, gamma rays.",
    ["electromagnetic spectrum", "wavelength"], not_with=["S25-20", "S25-22", "S25-30"],
    variants=[{"s": "infrared", "l": "radio waves", "K": "Microwaves", "D1": "Visible light", "w1": "Visible light has a shorter wavelength than infrared.",
               "D2": "Ultraviolet", "w2": "Ultraviolet has a shorter wavelength than infrared.", "D3": "Gamma rays", "w3": "Gamma rays have the shortest wavelength of all."},
              {"s": "visible light", "l": "microwaves", "K": "Infrared", "D1": "Ultraviolet", "w1": "Ultraviolet has a shorter wavelength than visible light.",
               "D2": "Radio waves", "w2": "Radio waves have a longer wavelength than microwaves.", "D3": "X-rays", "w3": "X-rays have a shorter wavelength than visible light."},
              {"s": "gamma rays", "l": "ultraviolet", "K": "X-rays", "D1": "Visible light", "w1": "Visible light has a longer wavelength than ultraviolet.",
               "D2": "Microwaves", "w2": "Microwaves have a longer wavelength than ultraviolet.", "D3": "Infrared", "w3": "Infrared has a longer wavelength than ultraviolet."},
              {"s": "x-rays", "l": "visible light", "K": "Ultraviolet", "D1": "Infrared", "w1": "Infrared has a longer wavelength than visible light.",
               "D2": "Microwaves", "w2": "Microwaves have a longer wavelength than visible light.", "D3": "Gamma rays", "w3": "Gamma rays have a shorter wavelength than x-rays."}])

typed("S25-22", "P3.11", 1, "Name the part of the electromagnetic spectrum between visible light and x-rays.", "One word",
      ["ultraviolet", "UV", "ultra violet", "ultraviolet light", "ultraviolet rays", "ultraviolet radiation", "ultraviolet waves", "uv light", "uv rays", "uv radiation", "uv waves"],
      ["infrared", "ir", "violet", "gamma", "gamma rays", "microwaves", "radio waves", "visible", "visible light", "x rays", "ultrasound", "purple", "blue", "infra red", "red", "indigo"],
      ["ultraviolet", "UV", "Ultra-violet", "ultraviolet light", "ultravoilet", "ultaviolet", "UV rays", "Ultraviolet."],
      ["infrared", "violet", "ultrasound", "gamma rays", "purple", "microwaves"],
      "Ultraviolet lies just beyond violet light, with a shorter wavelength and higher frequency than visible light, but a longer wavelength than x-rays.",
      ["ultraviolet", "electromagnetic spectrum"],
      rw={"infrared": "Infrared is on the other side of visible light, next to red. Between visible light and x-rays is ultraviolet.",
          "ir": "Infrared is on the other side of visible light, next to red. Between visible light and x-rays is ultraviolet.",
          "infra red": "Infrared is on the other side of visible light, next to red. Between visible light and x-rays is ultraviolet.",
          "violet": "Violet is a colour of visible light. The region beyond it, before x-rays, is ultraviolet.",
          "purple": "Name a region of the spectrum, not a colour: ultraviolet.",
          "blue": "Blue is a colour of visible light. The region between visible light and x-rays is ultraviolet.",
          "indigo": "Indigo is a colour of visible light. The region between visible light and x-rays is ultraviolet.",
          "red": "Red is a colour of visible light, at the other end. The region between visible light and x-rays is ultraviolet.",
          "gamma": "Gamma rays come after x-rays. Between visible light and x-rays is ultraviolet.",
          "gamma rays": "Gamma rays come after x-rays. Between visible light and x-rays is ultraviolet.",
          "microwaves": "Microwaves have a longer wavelength than visible light. Between visible light and x-rays is ultraviolet.",
          "radio waves": "Radio waves are at the long-wavelength end. Between visible light and x-rays is ultraviolet.",
          "visible": "Visible light is one end of the gap. The region between it and x-rays is ultraviolet.",
          "visible light": "Visible light is one end of the gap. The region between it and x-rays is ultraviolet.",
          "x rays": "X-rays are the other end of the gap. The region between them and visible light is ultraviolet.",
          "ultrasound": "Ultrasound is sound, not part of the electromagnetic spectrum. The region you want is ultraviolet."},
      not_with=["S25-21", "S25-30", "S25-32"])

typed("S25-23", "P3.11", 1, "Which colour of visible light has the shortest wavelength?", "One word",
      ["violet", "violet light"],
      ["purple", "ultraviolet", "uv", "indigo", "blue", "red", "infrared", "green", "pink", "magenta", "orange", "yellow"],
      ["violet", "Violet.", "violet light", "voilet", "VIOLET"],
      ["purple", "ultraviolet", "indigo", "blue", "red"],
      "The colours in order of decreasing wavelength: red, orange, yellow, green, blue, indigo, violet. Violet has the shortest wavelength and highest frequency.",
      ["visible light", "wavelength"],
      rw={"purple": "Purple isn't a colour of the spectrum. Examiners reject 'purple' here: the answer is violet.",
          "ultraviolet": "Ultraviolet isn't visible light. The visible colour with the shortest wavelength is violet.",
          "uv": "Ultraviolet isn't visible light. The visible colour with the shortest wavelength is violet.",
          "indigo": "Indigo is next to violet, but violet has the shorter wavelength.",
          "blue": "Blue is near that end, but indigo and violet have shorter wavelengths. The shortest is violet.",
          "red": "Red has the longest wavelength. The shortest is violet, at the other end.",
          "infrared": "Infrared isn't visible light, and it has a longer wavelength than red. The answer is violet.",
          "green": "Green is in the middle of the spectrum. The shortest wavelength is violet.",
          "pink": "Pink isn't a colour of the spectrum. The shortest wavelength is violet.",
          "magenta": "Magenta isn't a colour of the spectrum. The shortest wavelength is violet.",
          "orange": "Orange is near the long-wavelength end. The shortest wavelength is violet.",
          "yellow": "Yellow is in the middle of the spectrum. The shortest wavelength is violet."},
      not_with=["S25-24", "S25-25", "S25-63"])

typed("S25-24", "P3.11", 1, "Which colour of visible light has the lowest frequency?", "One word",
      ["red", "red light"],
      ["violet", "infrared", "purple", "blue", "orange", "indigo", "radio waves", "ir", "green", "yellow"],
      ["red", "Red.", "red light", "RED"],
      ["violet", "infrared", "orange", "blue"],
      "Red light has the longest wavelength and lowest frequency of the colours. Violet has the shortest wavelength and highest frequency.",
      ["visible light", "frequency"],
      rw={"violet": "Violet has the highest frequency. The lowest is red, at the other end.",
          "infrared": "Infrared isn't visible light. The visible colour with the lowest frequency is red, next to infrared.",
          "ir": "Infrared isn't visible light. The visible colour with the lowest frequency is red, next to infrared.",
          "purple": "Purple isn't a colour of the spectrum, and that end has the highest frequency. The lowest is red.",
          "blue": "Blue is near the high-frequency end. The lowest frequency is red.",
          "orange": "Orange is next to red, but red has the lower frequency.",
          "indigo": "Indigo is near the high-frequency end. The lowest frequency is red.",
          "radio waves": "Radio waves aren't visible light. Of the colours, red has the lowest frequency.",
          "green": "Green is in the middle of the spectrum. The lowest frequency is red.",
          "yellow": "Yellow is in the middle of the spectrum. The lowest frequency is red."},
      not_with=["S25-23", "S25-25", "S25-63"])

mcq("S25-25", "P3.11", 2, "Which list of colours is in order of increasing frequency (lowest first)?",
    [o("{A}, {b}, {c}", True),
     o("{B}, {a}, {c}", why="{A} has a lower frequency than {b}, so it comes first."),
     o("{B}, {c}, {a}", why="{A} has the lowest frequency of the three, so it comes first."),
     o("{C}, {a}, {b}", why="{C} has the highest frequency of the three, so it comes last.")],
    "In order of increasing frequency: red, orange, yellow, green, blue, indigo, violet. Wavelength goes the other way.",
    ["visible light", "frequency"], not_with=["S25-23", "S25-24", "S25-36"],
    variants=[{"a": "red", "b": "green", "c": "violet", "A": "Red", "B": "Green", "C": "Violet"},
              {"a": "orange", "b": "yellow", "c": "blue", "A": "Orange", "B": "Yellow", "C": "Blue"},
              {"a": "yellow", "b": "green", "c": "indigo", "A": "Yellow", "B": "Green", "C": "Indigo"}])

cols("S25-26", "P3.11", 2, "Compare {p} and {q}. Choose one answer in each column.",
     [("Which has the longer wavelength?", [o("{L}", True),
                                            o("{S}", why="{S} {sv} the shorter wavelength: {sp} nearer the gamma-ray end of the spectrum."),
                                            o("Neither: they are the same", why="Different parts of the spectrum have different wavelengths. {L} {lv} the longer wavelength.")]),
      ("Which has the higher frequency?", [o("{S}", True),
                                           o("{L}", why="{L} {lv} the longer wavelength, so the lower frequency: at the same wave speed, longer waves mean fewer each second."),
                                           o("Neither: they are the same", why="Different parts of the spectrum have different frequencies. {S} {sv} the higher frequency.")])],
     "Along the spectrum from radio waves to gamma rays, wavelength decreases and frequency increases. A longer wavelength always goes with a lower frequency.",
     ["electromagnetic spectrum", "wavelength", "frequency"], not_with=["S25-27", "S25-31", "S25-32"],
     variants=[{"p": "ultraviolet", "q": "infrared", "L": "Infrared", "S": "Ultraviolet", "lv": "has", "sv": "has", "sp": "it is"},
               {"p": "microwaves", "q": "x-rays", "L": "Microwaves", "S": "X-rays", "lv": "have", "sv": "have", "sp": "they are"},
               {"p": "gamma rays", "q": "radio waves", "L": "Radio waves", "S": "Gamma rays", "lv": "have", "sv": "have", "sp": "they are"}])

twotier("S25-27", "P3.11", 2, "Microwaves and ultraviolet are both parts of the electromagnetic spectrum.",
        "Which has the higher frequency?",
        [o("Ultraviolet", True),
         o("Microwaves", why="Microwaves are near the long-wavelength, low-frequency end of the spectrum. Ultraviolet is beyond visible light, at higher frequency."),
         o("Neither: they are the same", why="Different parts of the spectrum have different frequencies. Ultraviolet's is higher.")],
        "Why?",
        [o("At the same speed, shorter waves mean more pass a point each second.", True, sup="Ultraviolet"),
         o("Longer waves carry more energy, so their frequency is higher.", why="A longer wavelength at the same speed means fewer waves pass each second, so a lower frequency.", sup="Microwaves"),
         o("Microwaves travel faster, so more of their waves pass each second.", why="All EM waves travel at the same speed in a vacuum. Microwaves have the longer wavelength, so fewer pass each second: a lower frequency.", sup="Microwaves"),
         o("Every EM wave has the same frequency when it travels in a vacuum.", why="It is the speed that is the same in a vacuum. Frequencies range from radio waves (lowest) to gamma rays (highest).", sup="Neither: they are the same")],
        "All EM waves have the same speed in a vacuum, so by v = f × λ a shorter wavelength means a higher frequency. Ultraviolet has a shorter wavelength than microwaves.",
        ["electromagnetic spectrum", "frequency", "wavelength"], not_with=["S25-26", "S25-31"])

mcq("S25-28", "P3.11", 1, "Which of these has the highest frequency?",
    [o("{K}", True),
     o("{D1}", why="{D1} {v1} a lower frequency than {k}."),
     o("{D2}", why="{D2} {v2} a lower frequency than {k}."),
     o("{D3}", why="{D3} {v3} a lower frequency than {k}.")],
    "In order of increasing frequency: radio waves, microwaves, infrared, visible light, ultraviolet, x-rays, gamma rays.",
    ["electromagnetic spectrum", "frequency"], not_with=["S25-03", "S25-35"],
    variants=[{"K": "Gamma rays", "k": "gamma rays", "D1": "X-rays", "v1": "have", "D2": "Ultraviolet", "v2": "has", "D3": "Radio waves", "v3": "have"},
              {"K": "X-rays", "k": "x-rays", "D1": "Ultraviolet", "v1": "has", "D2": "Visible light", "v2": "has", "D3": "Microwaves", "v3": "have"},
              {"K": "Ultraviolet", "k": "ultraviolet", "D1": "Visible light", "v1": "has", "D2": "Infrared", "v2": "has", "D3": "Radio waves", "v3": "have"},
              {"K": "X-rays", "k": "x-rays", "D1": "Visible light", "v1": "has", "D2": "Infrared", "v2": "has", "D3": "Radio waves", "v3": "have"}])

typed("S25-29", "P3.11", 1, "Name the part of the electromagnetic spectrum with the longest wavelength.", "One or two words",
      ["radio waves", "radio", "radio wave", "radiowaves", "radio frequency", "radio frequency waves", "rf", "radio signals", "long wave radio", "long wave radio waves"],
      ["microwaves", "microwave", "gamma rays", "gamma", "radioactive", "radioactive waves", "radiation", "radiation waves", "infrared", "long waves", "sound", "red", "x rays"],
      ["radio waves", "Radio", "radio wave", "Radio-waves", "raido waves", "radio frequency", "Radio waves."],
      ["microwaves", "gamma rays", "radioactive", "radiation", "long waves", "infrared"],
      "Radio waves have the longest wavelength (and lowest frequency). Gamma rays have the shortest wavelength (and highest frequency).",
      ["radio waves", "wavelength"],
      rw={"microwaves": "Microwaves come next, but radio waves have an even longer wavelength.",
          "microwave": "Microwaves come next, but radio waves have an even longer wavelength.",
          "gamma rays": "Gamma rays have the shortest wavelength. The longest is radio waves.",
          "gamma": "Gamma rays have the shortest wavelength. The longest is radio waves.",
          "radioactive": "Radioactivity is about unstable nuclei. Examiners reject 'radioactive waves': the answer is radio waves.",
          "radioactive waves": "Radioactivity is about unstable nuclei. Examiners reject 'radioactive waves': the answer is radio waves.",
          "radiation": "Every part of the spectrum is radiation. Examiners reject 'radiation waves': name the part, radio waves.",
          "radiation waves": "Every part of the spectrum is radiation. Examiners reject 'radiation waves': name the part, radio waves.",
          "infrared": "Infrared has a longer wavelength than visible light, but microwaves and radio waves are longer still.",
          "long waves": "Name the part of the spectrum: radio waves.",
          "sound": "Sound isn't part of the electromagnetic spectrum. The longest EM wavelength is radio waves.",
          "red": "Red has the longest wavelength of the visible colours, but radio waves are far longer.",
          "x rays": "X-rays have a very short wavelength. The longest is radio waves."})

multi("S25-30", "P3.11", 2, "Which parts of the electromagnetic spectrum are next to visible light? Choose all that apply.",
      [o("Infrared", True), o("Ultraviolet", True),
       o("Microwaves", why="Microwaves are next to infrared, on the long-wavelength side. Visible light sits between infrared and ultraviolet."),
       o("X-rays", why="X-rays are next to ultraviolet, on the short-wavelength side. Visible light sits between infrared and ultraviolet."),
       o("Radio waves", why="Radio waves are at the long-wavelength end, next to microwaves."),
       o("Gamma rays", why="Gamma rays are at the short-wavelength end, next to x-rays.")],
      "Visible light sits between infrared (beyond red, longer wavelength) and ultraviolet (beyond violet, shorter wavelength).",
      ["electromagnetic spectrum", "infrared", "ultraviolet"], not_with=["S25-21", "S25-22"])

cols("S25-31", "P3.11", 2, "Going along the electromagnetic spectrum from radio waves to gamma rays, how does each quantity change? Choose one answer in each column.",
     [("Wavelength", [o("Decreases", True),
                      o("Increases", why="Radio waves have the longest wavelength and gamma rays the shortest, so it decreases."),
                      o("Stays the same", why="Each part of the spectrum has a different range of wavelengths. Wavelength decreases from radio waves to gamma rays.")]),
      ("Frequency", [o("Increases", True),
                     o("Decreases", why="Gamma rays have the highest frequency, so frequency increases from radio waves to gamma rays."),
                     o("Stays the same", why="Each part of the spectrum has a different range of frequencies. It increases towards gamma rays.")]),
      ("Speed in a vacuum", [o("Stays the same", True),
                             o("Increases", why="All EM waves travel at the same speed in a vacuum, whatever their frequency."),
                             o("Decreases", why="All EM waves travel at the same speed in a vacuum, whatever their wavelength.")])],
     "From radio waves to gamma rays: wavelength decreases, frequency increases, and the speed in a vacuum stays at 3.0 × 10⁸ m/s. A common mistake is to get frequency and wavelength the wrong way round.",
     ["electromagnetic spectrum", "wavelength", "frequency"], not_with=["S25-26", "S25-27", "S25-32", "S25-35"])

multi("S25-32", "P3.11", 2, "Which statements about the electromagnetic spectrum are true? Choose all that apply.",
      [o("Microwaves have a shorter wavelength than radio waves.", True),
       o("Red light has a longer wavelength than blue light.", True),
       o("Ultraviolet has a higher frequency than visible light.", True),
       o("X-rays have a longer wavelength than ultraviolet.", why="X-rays are beyond ultraviolet, towards gamma rays, so they have a shorter wavelength."),
       o("Infrared has a higher frequency than red light.", why="Infrared is beyond red, towards radio waves, so it has a lower frequency."),
       o("Gamma rays have a lower frequency than x-rays.", why="Gamma rays have the highest frequency of all, higher than x-rays.")],
      "Order of decreasing wavelength (increasing frequency): radio waves, microwaves, infrared, visible light (red to violet), ultraviolet, x-rays, gamma rays.",
      ["electromagnetic spectrum", "wavelength", "frequency"], not_with=["S25-22", "S25-26", "S25-31"])

mcq("S25-33", "P3.11", 3, "A question asks: 'Compare the wavelengths of {p} and {q}.' A student writes: 'They have different wavelengths.' Why does this not earn the mark?",
    [o("It doesn't say which of the two has the longer wavelength.", True),
     o("It doesn't give a value in metres for each of the two wavelengths.", why="A comparison doesn't need values. It needs to say which way round: which has the longer wavelength."),
     o("It doesn't say why the two have different wavelengths.", why="The question asks for a comparison, not a reason. The answer needs to say which has the longer wavelength."),
     o("They have the same wavelength, so the statement is wrong.", why="Their wavelengths really are different. The answer just needs to say which is longer.")],
    "To compare, say which way round: for example, 'radio waves have a longer wavelength than gamma rays'. 'Different wavelengths' alone doesn't compare them.",
    ["electromagnetic spectrum", "wavelength"],
    variants=[{"p": "gamma rays", "q": "radio waves"}, {"p": "infrared", "q": "ultraviolet"}, {"p": "microwaves", "q": "x-rays"}])

spot("S25-35", "P3.11", 2, "A student compares gamma rays and x-rays.",
     ["Gamma rays have a higher frequency than x-rays.",
      "All electromagnetic waves travel at the same speed in a vacuum.",
      "Wave speed = frequency × wavelength.",
      "So gamma rays have a longer wavelength and a shorter time period than x-rays."], 3,
     [o("So gamma rays have a shorter wavelength and a shorter time period than x-rays.", True),
      o("So gamma rays have a shorter wavelength and a longer time period than x-rays.", why="The wavelength part is right, but frequency = 1 ÷ time period, so a higher frequency gives a shorter time period."),
      o("So gamma rays have a longer wavelength and a longer time period than x-rays.", why="At the same speed, a higher frequency means a shorter wavelength (from v = f × λ) and a shorter time period (T is 1 ÷ f)."),
      o("So gamma rays have the same wavelength and a shorter time period than x-rays.", why="The time period part is right, but the same speed with a higher frequency needs a shorter wavelength, by v = f × λ.")],
     "At the same speed, a higher frequency means a shorter wavelength (v = f × λ).\nIt also means a shorter time period (f = 1 ÷ T).\nGamma rays have a higher frequency, a shorter wavelength and a shorter time period than x-rays.",
     ["electromagnetic spectrum", "wavelength", "frequency"], not_with=["S25-28", "S25-31"])

mcq("S25-36", "P3.11", 1, "Which colour of visible light lies between {a} and {b} in the spectrum?",
    [o("{K}", True), o("{D1}", why="{w1}"), o("{D2}", why="{w2}"), o("{D3}", why="{w3}")],
    "The colours of the visible spectrum in order: red, orange, yellow, green, blue, indigo, violet (decreasing wavelength, increasing frequency).",
    ["visible light"], not_with=["S25-25"],
    variants=[{"a": "green", "b": "indigo", "K": "Blue", "D1": "Yellow", "w1": "Yellow comes before green: red, orange, yellow, green.",
               "D2": "Orange", "w2": "Orange comes before green: red, orange, yellow, green.", "D3": "Violet", "w3": "Violet comes after indigo, at the end of the spectrum."},
              {"a": "yellow", "b": "blue", "K": "Green", "D1": "Orange", "w1": "Orange comes before yellow: red, orange, yellow.",
               "D2": "Indigo", "w2": "Indigo comes after blue: blue, indigo, violet.", "D3": "Red", "w3": "Red is at the start of the spectrum, before orange and yellow."},
              {"a": "red", "b": "yellow", "K": "Orange", "D1": "Green", "w1": "Green comes after yellow: yellow, green, blue.",
               "D2": "Blue", "w2": "Blue comes after green, well past yellow.", "D3": "Violet", "w3": "Violet is at the other end of the spectrum."}])


# =====================================================================
# Spot the error PRACTICE sets (never in a Star check)
# =====================================================================
# S24
spot("S24-61", "P3.8", 2, "A car sounding its horn drives towards you. A student explains what you hear.",
     ["The car moves towards me, so the wavefronts reaching me are closer together.",
      "So the wavelength of the sound reaching me is shorter.",
      "The speed of the sound waves decreases, because they are squashed.",
      "So the frequency I hear is unchanged."], 2,
     [o("The speed of the sound waves stays the same, because it depends only on the air.", True),
      o("The speed of the sound waves stays the same, because the car moves at a steady speed.", why="The speed of sound would be the same whatever the car did: it depends only on the air."),
      o("The speed of the sound waves increases, because the car moves towards me.", why="The car's movement changes the spacing of the waves, not their speed. The speed depends only on the air."),
      o("The speed of the sound waves increases, because the waves are squashed together.", why="Squashing the waves shortens the wavelength. Their speed depends only on the air, so it doesn't change.")],
     "The wave speed doesn't change. A shorter wavelength at the same speed means more waves each second (v = f × λ): you hear a higher frequency. Saying the waves speed up or slow down is a common exam mistake.",
     ["Doppler effect", "wave speed"], carried=[3], practice=True)

spot("S24-62", "P3.8", 2, "An ambulance with its siren on drives past Jo towards Kim. A student explains what each person hears.",
     ["The ambulance moves towards Kim, so the wavefronts reaching Kim are closer together.",
      "The wave speed doesn't change, so Kim hears a higher frequency.",
      "The ambulance moves away from Jo, so Jo hears a lower frequency.",
      "The driver is behind the siren, so the driver hears a lower frequency."], 3,
     [o("The driver moves with the siren, so the driver hears the frequency it gives out.", True),
      o("The driver moves with the siren, so the driver hears a higher frequency.", why="The siren doesn't move towards or away from the driver, so the waves reaching the driver are not squashed."),
      o("The driver is close to the siren, so the driver hears a higher frequency.", why="Being close makes a sound louder, not higher. The driver moves with the siren, so hears the frequency it gives out."),
      o("The driver is close to the siren, so the driver hears no Doppler effect at all.", why="Closeness isn't the reason. There's no Doppler effect for the driver because the driver moves with the siren.")],
     "Only movement towards or away from the listener matters. The driver moves with the siren, so hears the frequency it gives out. Kim hears it higher; Jo hears it lower.",
     ["Doppler effect", "frequency"], practice=True)

spot("S24-63", "P3.9", 1, "A student sorts four examples into reflection and refraction.",
     ["An echo from a cliff is reflection, because the sound bounces back.",
      "Water waves turning as they reach shallow water is reflection, because they bounce off the sea bed.",
      "Light bending as it enters water is refraction, because its speed changes.",
      "An image in a flat mirror is formed by reflection, because the light bounces back."], 1,
     [o("Water waves turning as they reach shallow water is refraction, because they slow down.", True),
      o("Water waves turning as they reach shallow water is refraction, because they speed up.", why="Refraction is right, but water waves slow down in shallow water: they don't speed up. The change of speed is what turns them."),
      o("Water waves turning as they reach shallow water is reflection, because they slow down.", why="Slowing down is right, but a change of direction caused by a change of speed is refraction. Reflection is bouncing back off a surface."),
      o("Water waves turning as they reach shallow water is reflection, because they speed up.", why="The waves don't bounce back, and they slow down in shallow water, not speed up. Turning because they slow down is refraction.")],
     "Water waves slow down in shallow water, and if they arrive at an angle they change direction: refraction. Reflection is bouncing back off a surface.",
     ["reflection", "refraction"], practice=True)

spot("S24-64", "P3.9", 2, "A student explains what happens when sound passes at an angle from air into water.",
     ["Only transverse waves, such as light, can be refracted.",
      "Sound is a longitudinal wave.",
      "So sound cannot change direction as it enters the water.",
      "So sound can only be reflected at the water surface."], 0,
     [o("All waves can be refracted, as they change speed in a new material.", True),
      o("All waves can be refracted, as they change frequency in a new material.", why="All waves can be refracted, but the frequency never changes at a boundary: the source sets it. It is the change of speed that turns the waves."),
      o("Only transverse waves can be refracted, as only they change speed in a new material.", why="Sound changes speed too: it travels faster in water than in air. So longitudinal waves can be refracted, like all waves."),
      o("Only transverse waves can be refracted, as only they change frequency in a new material.", why="Longitudinal waves such as sound can be refracted too, and no wave's frequency changes at a boundary. Refraction comes from the change of speed.")],
     "All waves can be reflected and refracted. Sound changes speed as it enters water, so it changes direction if it arrives at an angle.",
     ["refraction", "reflection"], carried=[2, 3], practice=True, not_with=["S24-20", "S24-25"])

# S25
spot("S25-61", "P3.10", 1, "A student lists what all electromagnetic waves have in common.",
     ["They are all transverse waves.",
      "They can all travel through a vacuum.",
      "They all have the same wavelength in a vacuum.",
      "They all transfer energy."], 2,
     [o("They all have the same speed in a vacuum.", True),
      o("They all have the same frequency in a vacuum.", why="Frequencies range from radio waves (lowest) to gamma rays (highest). It is the speed that is the same."),
      o("They all have the same speed in glass.", why="In a material such as glass, EM waves slow down by different amounts. The speed is the same for all of them only in a vacuum."),
      o("They all have the same frequency in glass.", why="Different parts of the spectrum have different frequencies wherever they are. It is the speed in a vacuum that is the same.")],
     "All EM waves are transverse, can travel through a vacuum, and travel at the same speed in a vacuum: 3.0 × 10⁸ m/s. Their wavelengths and frequencies differ.",
     ["electromagnetic spectrum", "speed"], practice=True)

spot("S25-62", "P3.10", 2, "A student compares sound and light.",
     ["Sound is part of the electromagnetic spectrum.",
      "So sound can travel through a vacuum.",
      "Light is part of the electromagnetic spectrum.",
      "So sound and light travel at the same speed in a vacuum."], 0,
     [o("Sound is not part of the electromagnetic spectrum: it is a longitudinal wave.", True),
      o("Sound is not part of the electromagnetic spectrum: it is a transverse wave.", why="Sound is not electromagnetic, but it is longitudinal, not transverse."),
      o("Sound is part of the electromagnetic spectrum: it is a longitudinal wave.", why="Sound is not electromagnetic. All EM waves are transverse; sound is longitudinal and needs a medium."),
      o("Sound is part of the electromagnetic spectrum: it is a transverse wave.", why="Sound is a longitudinal wave that needs a medium, so it is not part of the electromagnetic spectrum.")],
     "Sound is a longitudinal wave that needs a medium: it can't travel through a vacuum and is not electromagnetic. Light is electromagnetic and travels through a vacuum at 3.0 × 10⁸ m/s.",
     ["electromagnetic spectrum", "longitudinal"], carried=[1, 3], practice=True)

spot("S25-63", "P3.11", 1, "A student describes the colours of visible light.",
     ["Visible light lies between infrared and ultraviolet.",
      "Red light is next to infrared in the spectrum.",
      "Red light has the highest frequency of the colours.",
      "Violet light has the shortest wavelength of the colours."], 2,
     [o("Red light has the lowest frequency of the colours.", True),
      o("Red light has the shortest wavelength of the colours.", why="Red has the longest wavelength. The last line rightly says violet has the shortest."),
      o("Green light has the lowest frequency of the colours.", why="Green is in the middle. Red, next to infrared, has the lowest frequency."),
      o("Green light has the shortest wavelength of the colours.", why="Green is in the middle, and violet has the shortest wavelength. This line should be about red.")],
     "Red is next to infrared: longest wavelength, lowest frequency. Violet is next to ultraviolet: shortest wavelength, highest frequency.",
     ["visible light", "frequency"], practice=True)

spot("S25-64", "P3.11", 2, "A student lists the parts of the electromagnetic spectrum in order of increasing frequency.",
     ["Radio waves come first, with the lowest frequency.",
      "Next come infrared, microwaves and then visible light.",
      "Then ultraviolet, then x-rays.",
      "Gamma rays come last, with the highest frequency."], 1,
     [o("Next come microwaves, infrared and then visible light.", True),
      o("Next come microwaves, visible light and then infrared.", why="Infrared has a lower frequency than visible light, so it comes before it: microwaves, infrared, then visible light."),
      o("Next come visible light, microwaves and then infrared.", why="Visible light has a higher frequency than both microwaves and infrared, so it comes after them: microwaves, infrared, then visible light."),
      o("Next come infrared, visible light and then microwaves.", why="Microwaves have the lowest frequency of these three, next to radio waves, so they come first: microwaves, infrared, then visible light.")],
     "In order of increasing frequency: radio waves, microwaves, infrared, visible light, ultraviolet, x-rays, gamma rays.",
     ["electromagnetic spectrum", "frequency"], practice=True)
