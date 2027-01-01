# Typed-answer marking fixes from the fresh blind check of 29 Dec 2026 (replies "claude-fresh 3-waves-*").
# Strict on wording (John, 28 Dec), but a clearly right answer scores and wrong physics never does.
tfix("S22-27", accept=["matter, only energy", "matter not energy", "they transfer energy not matter", "matter, only energy and information"],
     reject=["energy and matter", "information and matter", "matter and energy", "matter and information", "energy, information and matter"])
tfix("S24-12", add_rw=["period", "pitch"], wrong=["speed and time period", "speed and pitch"])
tfix("S24-22", add_rw=["velocity", "direction"], wrong=["frequency and velocity", "frequency and direction"])
tfix("S26-31", accept=["dont go out without sunscreen", "do not go out without sunscreen", "never go out without sunscreen"],
     reject=["dont put on sunscreen", "do not put on sunscreen", "dont put on sun cream", "dont put sunscreen on", "dont apply sunscreen"])
tfix("S29-17", accept=["it travels along the boundary and is not reflected back", "along the boundary, not reflected back"],
     reject=["along the normal to the surface", "along the normal to the boundary", "along the normal of the surface", "it goes along the normal to the surface"])
tfix("S73-23", reject=["the average speed of sound", "average speed of sound", "the mean speed of sound", "mean speed of sound"])
tfix("S26-16", accept=["dental x-rays", "dental x rays", "dental x-ray", "x-ray", "x rays"])
# S26-22: "cells" stays refused: examiners did not accept it (see reject_why in s26_s27.py). Only the organs wording is added.
tfix("S26-22", accept=["raises the temperature of internal organs", "raises the temperature of body tissue"],
     add_if=[["temperature", "internal"], ["temperature", "organs"], ["temperature", "tissue"]])
tfix("S27-48", accept=["parallel, not at 90 degrees", "they are parallel, not at 90 degrees", "parallel not at 90 degrees"])
tfix("S28-22", accept=["gradient, change in y over change in x", "the gradient, change in y over change in x"])
tfix("S74-27", accept=["maximum displacement", "the maximum displacement", "its maximum displacement"])

# Gemini check 1 Jan: the lone word "same" scored "same amplitude", "same wavelength" and so on
tfix("S27-48", drop_if=[["same"]], accept=["same", "the same", "they are the same", "both the same", "they are both the same"],
     wrong=["same amplitude", "same wavelength", "same frequency", "same speed", "the same frequency"])
# Outside Claude check of 18 files, 1 Jan 2027: right answers that were refused, wrong ones that scored.
tfix("S26-31", accept=["stay away from the sun", "keep away from the sun", "stay out of the sun"])
tfix("S28-22", accept=["gradient, rise over run", "the gradient, rise over run"])
tfix("S27-48", reject=["back and forth", "backwards and forwards"], add_rw=["normal"],
     why={"back and forth": "Particles in a transverse wave also move back and forth. Say how that compares with the direction of travel: parallel to it."})
tfix("S29-17", reject=["it travels along the normal to the boundary", "along the normal", "it travels along the normal"])
