# Radioactivity: one example of each website-marked question kind for mixed practice (John, 22 Dec 2026).
# Samples for John to look at before any more are written: use=["sample"], so never in a Star check yet.
# Kinds: choose the definition that scores, fill the missing key word, stepped explanation (part 2 shows once part 1
# is locked), choose the statements that score, put in order (new), spot the misconception (stepped).
# Run by build_radioactivity.py after radioactivity_spot.py (shares its helpers).

SAMPLE = {"use": ["sample"]}

# 1. Definition: choose the one that would score
add(id="S51-71", star="S51", spec="P7.3", type="mcq", level=1, kind="Definition", **SAMPLE,
    stem="Which definition of isotopes would score the mark?",
    options=[o("Atoms of one element with the same number of protons but different numbers of neutrons.", True),
             o("Atoms of one element with the same number of neutrons but different numbers of protons.",
               why="The number of protons fixes the element. Change it and you have a different element, not an isotope."),
             o("Atoms of one element with the same number of electrons but different numbers of protons.",
               why="Different numbers of protons means different elements. Isotopes differ in their number of neutrons."),
             o("Atoms of one element with the same mass number but different numbers of neutrons.",
               why="Different numbers of neutrons with the same number of protons gives different mass numbers, not the same one.")],
    feedback="Isotopes have the same number of protons, so they are the same element, but different numbers of neutrons, so their mass numbers differ.",
    key_terms=["isotope", "proton", "neutron"])

# 2. Definition: fill in the missing key word
typed("S55-71", "P7.12", 1,
      "Complete the definition. The half-life of a radioactive isotope is the time taken for the ________ of a sample to fall to half its starting value.",
      "One or two words", ["activity", "count rate", "rate of decay", "decay rate", "number of unstable nuclei", "number of radioactive nuclei", "number of undecayed nuclei"],
      ["mass", "radioactivity", "energy"],
      ["activity", "count rate"], ["mass", "energy"],
      "In one half-life the activity halves. It halves again in the next half-life: a quarter is left after two.",
      ["half-life", "activity"],
      rw={"mass": "The mass hardly changes. A nucleus that decays is still there, as a new nucleus with nearly the same mass.",
          "radioactivity": "Close, but the measured quantity is the activity: the number of decays each second.",
          "energy": "Energy isn't what is measured. The activity, the number of decays each second, halves in each half-life."})
items[-1].update(SAMPLE, kind="Definition")

# 3. Stepped explanation: which is right, then why (part 2 shows once part 1 is locked)
twotier("S56-71", "P7.14", 2, "A smoke alarm has a small alpha source. The alpha particles ionise the air between two metal plates, so a small current flows. Smoke gets in between the plates.",
        "What happens to the current?",
        [o("It falls.", True),
         o("It rises.", why="Smoke absorbs alpha particles, so fewer ions form to carry charge."),
         o("It stays the same.", why="The current depends on how many ions there are, and smoke changes that.")],
        "Why?",
        [o("Smoke absorbs the alpha particles, so fewer ions form in the air.", True, sup="It falls."),
         o("Smoke slows the decay of the source, so fewer particles come out.", why="Nothing outside a nucleus changes how fast it decays. The smoke only stops the alpha particles.", sup="It falls."),
         o("Alpha particles knock electrons out of the smoke, adding extra ions.", why="Smoke absorbs alpha particles, so fewer reach the air: there are fewer ions overall, not more.", sup="It rises."),
         o("Smoke particles conduct well, so they carry extra current across.", why="Smoke doesn't carry the current. Ions made by the alpha particles carry it.", sup="It rises.")],
        "Alpha is used because it ionises strongly but has a very short range, so none of it gets out of the alarm.",
        ["ionising", "alpha particle", "smoke alarm"])
items[-1].update(SAMPLE, kind="Explain, in two steps")

# 4. Choose the statements that would score (true statements that don't answer the question don't score)
multi("S56-72", "P7.14", 2,
      "A hospital sterilises sealed packs of syringes with gamma rays. Which statements would score marks in explaining why gamma is used? Choose all that would score.",
      [o("Gamma rays pass through the sealed packaging.", True),
       o("Gamma rays kill the bacteria on the syringes.", True),
       o("Gamma rays leave the syringes not radioactive.", True),
       o("Gamma rays are electromagnetic waves.", why="True, but it doesn't say why gamma does this job. The marks are for getting through the packaging, killing bacteria and leaving nothing radioactive."),
       o("Gamma rays travel at the speed of light.", why="True of all electromagnetic waves, but speed plays no part in sterilising."),
       o("Gamma rays are the most strongly ionising.", why="Gamma is the least ionising of the three. It is chosen because it gets through the packaging.")],
      "The syringes are irradiated, not contaminated: the source never touches them. They can be used as soon as they come out.",
      ["sterilising", "gamma", "irradiation"])
items[-1].update(SAMPLE, kind="Choose the statements that score")

# 5. Put in order: only where physics fixes the order
add(id="S58-71", star="S58", spec="P7.20", type="order", level=2, kind="Put in order", **SAMPLE,
    stem="Put the statements in order to describe how a chain reaction keeps going in a nuclear reactor.",
    statements=[{"t": "A uranium-235 nucleus absorbs a slow-moving neutron.", "why": "Fission starts when a nucleus takes in a slow neutron."},
                {"t": "The nucleus becomes unstable and splits into two smaller nuclei.", "why": "This splitting is fission, and it releases energy."},
                {"t": "Two or three fast-moving neutrons are released.", "why": "These neutrons can go on to cause more fissions."},
                {"t": "Collisions in the moderator slow the neutrons down.", "why": "Slow neutrons are far more likely to be absorbed."},
                {"t": "The slow neutrons are absorbed by other uranium-235 nuclei.", "why": "Each of these splits too, and the cycle repeats."}],
    feedback="Each fission releases neutrons that cause more fissions. The control rods absorb some of them, so on average one neutron from each fission goes on to cause another.",
    key_terms=["chain reaction", "fission", "moderator"])

# 6. Spot the misconception: the wrong line, then the right idea
add(id="S56-73", star="S56", spec="P7.15", type="spot", level=2, kind="Spot the misconception", **SAMPLE,
    stem="A student explains whether strawberries treated with gamma rays are safe to eat.",
    lines=["The strawberries are put near a gamma source for a short time.",
           "The gamma rays kill bacteria on and inside the strawberries.",
           "Some radiation stays in the strawberries, which become radioactive.",
           "They are only safe to eat once that radioactivity has decayed."],
    wrong=2, carried=[3],
    fix={"q": "What should that line say?", "options": [
        o("The gamma rays pass straight through; nothing is left in the fruit.", True),
        o("Some radiation stays in them; gamma is too weak to cause harm.", why="Irradiated food holds no radiation at all. And gamma can harm cells: that is how it kills bacteria."),
        o("The bacteria become radioactive; the strawberries stay safe.", why="Irradiation makes nothing radioactive, bacteria included. It kills them by ionisation."),
        o("They become slightly radioactive; it fades in a few seconds.", why="They never become radioactive, not even for a moment.")]},
    feedback="This is irradiation, not contamination: the source never touches the food. The strawberries are safe to eat straight away.",
    key_terms=["irradiation", "contamination"])
