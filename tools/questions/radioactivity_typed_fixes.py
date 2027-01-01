# Typed-answer marking fixes from the fresh blind check of 29 Dec 2026 (replies "claude-fresh 7-radioactivity-*").
# Strict on wording (John, 28 Dec), but a clearly right answer scores and wrong physics never does.
# Exec'd by build_radioactivity.py after every other file; qlib.tfix edits these items and their tests.
import sys as _sys
_sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from qlib import tfix as _tfix
def tfix(*a, **k):
    _tfix(*a, pool=items, **k)

# S55-01 asks for the SI unit: the becquerel. kBq is a multiple of it, so it no longer scores here.
tfix("S55-01", drop_acc=["kilobecquerel", "kilobecquerels", "kBq"],
     why={"kbq": "kBq is a thousand becquerels. The SI unit itself is the becquerel, Bq.",
          "kilobecquerel": "A kilobecquerel is a thousand becquerels. The SI unit itself is the becquerel, Bq."})
# S55-08: "number of nuclei" keeps scoring: Pearson's schemes credit it (data/definitions.json, half-life).
tfix("S59-20", accept=["electrostatic repulsion force", "electrostatic force of repulsion between the nuclei"],
     drop_acc=["positive charge", "like charges", "positive charges", "their positive charges", "both positive", "they are both positive"], reject=["the charge", "charge"],
     why={"like charges": "Name the force: electrostatic repulsion (like charges repel).", "positive charges": "That is why they repel. Name the force: electrostatic repulsion."})
tfix("S52-22", accept=["random because you cannot predict it", "random, you cannot predict it", "random as you cannot predict it"])
tfix("S53-07", accept=["gamma waves", "gamma wave"])
tfix("S53-18", accept=["alpha radiation"])
tfix("S54-01", accept=["a geiger muller tube connected to a counter", "geiger muller tube connected to a counter", "gm tube connected to a counter"])
tfix("S54-23", accept=["radiation count rate"])
tfix("S54-28", accept=["cosmic rays from space", "radon gas in the air", "radon in the air"])
tfix("S55-11", accept=["one half life", "the half life of the sample", "half life of the sample"])
tfix("S56-31", accept=["cancer cells in the tumour", "cancer cells in a tumour", "the cancer cells in the tumor"])
tfix("S57-02", accept=["fission of uranium", "nuclear fission of uranium"])
tfix("S59-25", accept=["fission of uranium", "nuclear fission of uranium", "fission of uranium 235"])
tfix("S59-02", accept=["fusion of nuclei", "nuclear fusion of nuclei"])
tfix("S57-06", accept=["slow moving neutron", "a slow moving neutron"])
tfix("S57-08", accept=["two daughter nuclei", "radioactive daughter nuclei"])
tfix("S57-14", accept=["radioactive decay of nuclei"])
tfix("S57-24", accept=["235u", "235 u", "uranium 235 isotope", "the uranium 235 isotope"])
tfix("S58-15", accept=["fission chain reaction", "a fission chain reaction"])
tfix("S58-20", accept=["gamma rays and neutrons", "fast neutrons", "neutrons and gamma rays"])
# S58-24: "uranium-235 atoms" stays refused: the neutron is absorbed by the nucleus (an earlier review's choice).
tfix("S59-07", accept=["a lot of heat energy", "lots of heat energy"])
tfix("S59-16", accept=["helium nucleus", "a helium nucleus", "helium nuclei"])
# Outside Claude check, 1 Jan 2027: right answers that were refused, and a wrong fuel that was accepted.
tfix("S58-15", accept=["nuclear fission chain reaction", "a nuclear fission chain reaction"])
tfix("S59-20", accept=["repulsive electrostatic force", "repulsive electrostatic forces", "electrostatic repulsion between positive nuclei",
                       "electrostatic repulsion between the positive nuclei"])
# S58-24: the reactor is fuelled by uranium, so plutonium-239 is not the nucleus here.
tfix("S58-24", drop_acc=["plutonium 239", "pu 239", "pu239"],
     why={"plutonium 239": "The question says the reactor is fuelled by uranium, so the neutrons must be absorbed by uranium-235 nuclei."})
# Outside Claude check of 18 files, 1 Jan 2027: right answers that were refused, wrong ones that scored.
tfix("S52-12", accept=["gamma waves", "gamma wave"])
tfix("S52-31", accept=["gamma waves", "gamma wave"])
