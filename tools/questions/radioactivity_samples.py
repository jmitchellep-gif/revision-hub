# Radioactivity: one example of each website-marked question kind for mixed practice (John, 22 Dec 2026).
# Samples for John to look at before any more are written: use=["sample"], so never in a Star check yet.
# Kinds: choose the definition that scores, fill the missing key word, stepped explanation (part 2 shows once part 1
# is locked), choose the statements that score, put in order (new), spot the misconception (stepped).
# Run by build_radioactivity.py after radioactivity_spot.py (shares its helpers).

SAMPLE = {"use": ["sample"]}

# 1. Definition: choose the one that would score
add(id="S51-71", star="S51", spec="P7.3", type="mcq", level=1, kind="Definition", **SAMPLE,
    stem="Which definition of isotopes would score both marks?",
    options=[o("Atoms with the same number of protons but a different number of neutrons.", True),
             o("Atoms with the same number of neutrons but different numbers of protons.",
               why="The number of protons fixes the element. Change it and you have a different element, not an isotope."),
             o("Atoms with the same number of protons but different numbers of electrons.",
               why="Gaining or losing electrons makes an ion. Isotopes differ inside the nucleus: in the number of neutrons."),
             o("Atoms with the same mass number but different numbers of protons.",
               why="Different numbers of protons means different elements. Isotopes are one element, with different mass numbers.")],
    feedback="Isotopes have the same number of protons, so they are the same element, but different numbers of neutrons, so their mass numbers differ.",
    key_terms=["isotope", "proton", "neutron"])

# 2. Definition: fill in the missing key word
typed("S55-71", "P7.12", 1,
      "Complete the definition. The half-life of a radioactive isotope is the time taken for the ________ of a sample to fall to half its starting value.",
      "", list(HL_ACCEPT), list(HL_REJECT), list(HL_RIGHT), list(HL_WRONG),
      "Half-life is the time taken for the activity of a sample to halve. It halves again in the next half-life: a quarter is left after two.",
      ["half-life", "activity"], rw=dict(HL_RW))
# same accept/reject behaviour as S55-08 (HL_* in build_radioactivity.py)
items[-1].update(accept_if=HL_ACCEPT_IF, reject_words=HL_REJECT_WORDS)
items[-1].update(SAMPLE, kind="Definition")
items[-1]["model"] = "activity"

# 3. Stepped explanation: which is right, then why (part 2 shows once part 1 is locked)
twotier("S56-71", "P7.14", 2, "A smoke alarm has a small alpha source. The alpha particles ionise the air between two metal plates, so a small current flows. Smoke gets in between the plates.",
        "What happens to the current?",
        [o("It falls.", True),
         o("It rises.", why="The current is carried by ions in the air, and fewer form when smoke is there."),
         o("It stays the same.", why="The current depends on how many ions there are, and smoke changes that.")],
        "Why?",
        [o("Smoke absorbs the alpha particles, so fewer ions form in the air.", True, sup="It falls."),
         o("Smoke slows the decay of the source, so fewer particles come out.", why="Nothing outside a nucleus changes how fast it decays. The smoke only stops the alpha particles.", sup="It falls."),
         o("Alpha particles knock electrons out of the smoke, adding extra ions.", why="Smoke absorbs alpha particles, so fewer reach the air: there are fewer ions overall, not more.", sup="It rises."),
         o("Smoke particles conduct well, so they carry extra current across.", why="Smoke doesn't carry the current. Ions made by the alpha particles carry it.", sup="It rises.")],
        "Smoke absorbs the alpha particles, so fewer ions form in the air. Ions carry the current, so it falls and the alarm sounds.",
        ["ionising", "alpha particle", "smoke alarm"])
items[-1].update(SAMPLE, kind="Explain, in two steps")

# 4. Choose the statements that would score (true statements that don't answer the question don't score)
multi("S56-72", "P7.14", 2,
      "A hospital sterilises sealed packs of syringes with gamma rays. Which statements would score marks in explaining why gamma is used? Choose all that apply.",
      [o("Gamma rays pass through the sealed packaging.", True),
       o("Gamma rays kill the bacteria on the syringes.", True),
       o("Gamma rays do not make the syringes radioactive.", True),
       o("Gamma rays reach the syringes at the speed of light.", why="True, but speed plays no part in sterilising. The marks are for getting through, killing bacteria and leaving nothing radioactive."),
       o("Gamma rays heat the syringes enough to kill bacteria.", why="Gamma kills bacteria by ionising them, not by heating. The syringes stay cool."),
       o("Gamma rays ionise the packaging more strongly than alpha.", why="Gamma is the least ionising of the three. It is chosen because it passes through the packaging.")],
      "Sterilising with gamma works on equipment already sealed in its packs, so nothing can reach it afterwards.",
      ["sterilising", "gamma", "irradiation"])
items[-1].update(SAMPLE, kind="Choose the statements that score", not_with=["S56-73"])

# 5. Put in order: only where physics fixes the order
add(id="S58-71", star="S58", spec="P7.20", type="order", level=2, kind="Put in order", **SAMPLE,
    stem="In a nuclear reactor, a uranium-235 nucleus has just absorbed a slow-moving neutron. Put the statements in order to show how this leads to more fissions.",
    statements=[{"t": "The uranium nucleus becomes unstable and splits into two smaller nuclei.", "why": "This splitting is fission, and it releases energy."},
                {"t": "Two or three neutrons are released, moving very fast.", "why": "Each fission frees new neutrons."},
                {"t": "Collisions with moderator atoms slow the neutrons down.", "why": "Slow neutrons are far more likely to be absorbed."},
                {"t": "More uranium-235 nuclei absorb neutrons and split in turn.", "why": "Each of these fissions frees more neutrons: a chain reaction."}],
    feedback="The control rods absorb some of the neutrons, so on average one neutron from each fission goes on to cause another and the reaction stays steady.",
    key_terms=["chain reaction", "fission", "moderator"])

# 6. Spot the misconception: the wrong line, then the right idea
add(id="S56-73", star="S56", spec="P7.15", type="spot", level=2, kind="Spot the misconception", **SAMPLE,
    stem="A student explains whether strawberries treated with gamma rays are safe to eat.",
    lines=["The strawberries are put near a gamma source for a short time.",
           "The gamma rays kill bacteria on and inside the strawberries.",
           "Some radiation stays in the strawberries, which become radioactive.",
           "They are only safe to eat once that radioactivity has decayed."],
    wrong=2, carried=[3], not_with=["S56-72"],
    fix={"q": "What should that line say?", "options": [
        o("They do not become radioactive, as the source never touches them.", True),
        o("They do not become radioactive, as gamma rays can't get inside them.", why="Gamma rays are very penetrating, so they do get inside. They kill bacteria there, but no radioactive material gets in."),
        o("They do not become radioactive, as the gamma rays are cold.", why="Temperature has nothing to do with it. Nothing radioactive touches or enters the food."),
        o("They do not become radioactive, as they are washed afterwards.", why="Washing removes contamination, but irradiated food was never contaminated: the source stays outside.")]},
    feedback="This is irradiation, not contamination: the source never touches the food. The strawberries are safe to eat straight away.",
    key_terms=["irradiation", "contamination"])
