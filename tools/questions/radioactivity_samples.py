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
             o("Atoms of one element with the same number of protons but different numbers of electrons.",
               why="Gaining or losing electrons makes an ion. Isotopes differ in the nucleus: the number of neutrons."),
             o("Atoms of different elements with the same mass number but different numbers of protons.",
               why="Different numbers of protons means different elements. Isotopes are always the same element.")],
    feedback="Isotopes have the same number of protons, so they are the same element, but different numbers of neutrons, so their mass numbers differ.",
    key_terms=["isotope", "proton", "neutron"])

# 2. Definition: fill in the missing key word
typed("S55-71", "P7.12", 1,
      "Complete the definition. The half-life of a radioactive isotope is the time taken for half of the ________ nuclei in a sample to decay.",
      "One word", ["unstable", "radioactive", "undecayed", "unstable radioactive"], ["stable", "all", "atoms"],
      ["unstable", "radioactive"], ["stable", "atoms"],
      "Half-life: the time for half of the unstable nuclei in a sample to decay. Equally, the time for the activity to fall to half.",
      ["half-life", "unstable nucleus"],
      rw={"stable": "Stable nuclei don't decay. Half-life is about the unstable nuclei, the ones that can still decay.",
       "all": "Half of all the nuclei is close, but the mark needs the ones that can decay: the unstable nuclei.",
       "atoms": "Atoms is already covered by nuclei. The missing word says which nuclei: the unstable ones."})
items[-1].update(SAMPLE, kind="Definition")

# 3. Stepped explanation: which is right, then why (part 2 shows once part 1 is locked)
twotier("S56-71", "P7.14", 2, "A smoke alarm has a small alpha source. The alpha particles ionise the air between two metal plates, so a small current flows. Smoke gets in between the plates.",
        "What happens to the current?",
        [o("It falls.", True),
         o("It rises.", why="Smoke stops alpha particles before they reach the air between the plates, so there are fewer ions to carry charge."),
         o("It stays the same.", why="The current depends on how many ions there are, and smoke changes that.")],
        "Why?",
        [o("Smoke absorbs the alpha particles, so fewer ions form in the air.", True, sup="It falls."),
         o("Smoke slows the decay of the source, so fewer particles come out.", why="Nothing outside a nucleus changes how fast it decays. The smoke only stops the alpha particles.", sup="It falls."),
         o("Alpha particles knock electrons out of the smoke, adding extra ions.", why="Smoke absorbs alpha particles, so fewer reach the air: there are fewer ions overall, not more.", sup="It rises."),
         o("Smoke particles are charged, so they carry extra current across.", why="Smoke particles aren't charged. The current is carried by ions the alpha particles make.", sup="It rises.")],
        "Alpha is strongly ionising, so it makes ions in the air, and they carry a small current. Smoke absorbs the alpha particles, fewer ions form, the current falls and the alarm sounds.",
        ["ionising", "alpha particle", "smoke alarm"])
items[-1].update(SAMPLE, kind="Explain, in two steps")

# 4. Choose the statements that would score
multi("S56-72", "P7.14", 2,
      "A hospital sterilises sealed packs of syringes with gamma rays. Which statements would score marks in explaining why gamma is used? Choose all that would score.",
      [o("Gamma rays pass through the sealed packaging.", True),
       o("Gamma rays kill the bacteria on the syringes.", True),
       o("The syringes do not become radioactive.", True),
       o("Gamma rays are the most strongly ionising.", why="Gamma is the least ionising of the three. It is used because it passes through the packaging."),
       o("Gamma rays heat the syringes until bacteria die.", why="Gamma kills bacteria by ionising them, not by heating. The syringes stay cool."),
       o("Gamma rays are stopped by the plastic packs.", why="Gamma passes through plastic. Alpha would be stopped, which is why alpha isn't used.")],
      "Gamma passes through the packaging and kills the bacteria on the syringes. They are irradiated, not contaminated, so they don't become radioactive.",
      ["sterilising", "gamma", "irradiation"])
items[-1].update(SAMPLE, kind="Choose the statements that score")

# 5. Put in order: only where physics fixes the order
add(id="S55-72", star="S55", spec="P7.11", type="order", level=2, kind="Put in order", **SAMPLE,
    stem="Put the statements in order to explain why the activity of a radioactive source falls over time.",
    statements=[{"t": "The source contains a very large number of unstable nuclei.", "why": "Start with what is there."},
                {"t": "Each second, some of the unstable nuclei decay.", "why": "Decay is random, but some always happen."},
                {"t": "Each decay leaves one fewer unstable nucleus.", "why": "A nucleus that has decayed can't decay again."},
                {"t": "The number of unstable nuclei left keeps falling.", "why": "Every decay takes one away."},
                {"t": "Fewer decays happen each second, so the activity falls.", "why": "Fewer unstable nuclei left means fewer decays."}],
    feedback="Activity is the number of decays each second. Every decay uses up an unstable nucleus, so fewer remain to decay and the activity falls.",
    key_terms=["activity", "unstable nucleus", "random decay"])

# 6. Spot the misconception: the wrong line, then the right idea
add(id="S56-73", star="S56", spec="P7.15", type="spot", level=2, kind="Spot the misconception", **SAMPLE,
    stem="A student explains whether strawberries treated with gamma rays are safe to eat.",
    lines=["The strawberries are exposed to gamma rays from a source outside them.",
           "The gamma rays pass through the strawberries and kill bacteria.",
           "Some radiation stays in the strawberries, so they become radioactive.",
           "So they are only safe to eat once that radioactivity has decayed."],
    wrong=2, carried=[3],
    fix={"q": "What should that line say?", "options": [
        o("The radiation passes through, so the strawberries don't become radioactive.", True),
        o("Some radiation stays in them, but gamma is too weak to cause any harm.", why="Irradiated food doesn't hold any radiation at all. And gamma can harm cells: that is how it kills bacteria."),
        o("The gamma rays make the bacteria radioactive, but not the strawberries.", why="Irradiation doesn't make anything radioactive, bacteria included. It kills them by ionisation."),
        o("They become slightly radioactive, but only for a few seconds afterwards.", why="They never become radioactive at all. The source stays outside and nothing radioactive gets in.")]},
    feedback="This is irradiation, not contamination. The source never touches the food and nothing radioactive gets in, so the strawberries are safe to eat straight away.",
    key_terms=["irradiation", "contamination"])
