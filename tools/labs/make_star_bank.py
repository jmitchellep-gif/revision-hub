"""Copies chosen quiz questions into the labs, so that every star has enough of its own for a 10-question test.

    python3 tools/labs/make_star_bank.py

Reads  data/questions/*.json (the question bank; edit questions there, then run this again)
Writes mockups/lightkeeper/sims/<lab>/star-bank.js. Never edit those by hand.

Only stars whose lab has too few questions of its own are here. Kinds: mcq, multi, numeric, columns. core/star-tests.js turns them into lab questions.
Choose questions that the lab doesn't already ask in another form.
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
PICK = {
    "forces": {
        "S1": "01 27 03 04 05 12 14 15 17 19 21 22 26 28 92 30 31 32 33 34 36 38 39 40 41 42",
        "S2": "02b 03b 04 05 08 14 22 24 25 28 29 30 31 32 33 34 35 36",
        "S3": "01 03a 03b 03c 05 07 08 11 19 26 27 28 32 35 36 37 38 39 40",
        "S4": "01 04 05a 06a 07 12 13b 14b 16 22 03a 30 31 32",
        "S5": "04 07 11c 12 14 18b 30 31 32 33 34",
        "S8": "31 32 33 34",
        "S9": "31 32 33 34 35",
        "S67": "05 14 18 19 20 21 22b 24 28 31 32 33 34 35",
        "S68": "01 03a 04 05 06 10 11 14 16 17 24 26 30 31 32",
        "S63": "01a 02b 03a 04 05 06 07 08 09 10 15 16 22 24 25 30 32 82 83 34 35 37",
    },
    "electricity": {
        "S13": "01 03 04 07b 08b 16 17 22 33 34 35 36 38",
        "S14": "01 04 05 08 11b 12a 13a 17 18 21 23 26 31 32 33 34",
        "S15": "05 06 09 11c 12c 16 17 18 19 30 31 32 34",
        "S17": "19 24 30a 32",
        "S21": "03 05 06 10 11 13 14 18 22 23 24 27 29 31 32 33 84",
        "S70": "03 04 05 94 10 11 13b 17 22 25 92",
        "S71": "01 04 05 07 08 09 10 12 15 20 24 26",
        "S72": "05 09 10 26 37 38 43 83 91 47 48 49 50 52 53",
        "S18": "03 04 07 20b 22b 23 24b 25 29 31 32 33 34 35",
        "S19": "01 02c 03 04 06 09 10 11c 13 20 22 26 30 31",
        "S20": "01 03 06 07 10b 11 12b 14 16 20b 21 24 28 29",
    },
    "waves": {
        "S22": "02 08 10 11 12 13 16 17 18 19 20 21 22 92 25 26 81",
        "S23": "01b 02b 02c 03b 03c 04 09b 10b 11 12 16b 17b 17c 18b 18c 19a 20 22 24",
        "S24": "01 02 05 06 08 09 11 13 14 15 18 20 21 23 26 27 28 30 31 84",
        "S25": "01 02 04 05 06 09 10 11 20 21 25 26 28 30 31 32 33 36 83",
        "S26": "01 02 03 04 05 07 08 10 11 13 14 15 20 21 23 24 27 28 29 32 84 92",
        "S27": "01 02 04 06 10a 10c 11 13 15 20 21 22 23 24 25 26 28 30 32 41 43 44 47 83",
        "S28": "01 02 04 06 08 10 11 12a 13b 14 15 17 20 23 24 25 83",
        "S29": "01 03 05 07 08 11 12 13 14 16 18 19 22 24 81 91 92",
        "S73": "01 02 03 05 06 08 09 83 10a 10b 10c 11a 11b 11c 12 13 15 17 18 19 20 25 27 28 29",
        "S74": "02 03 05 06 10b 10c 11 12 13 14 17 18 19 83 20 21 23 26 29",
    },
    "energy": {
        "S30": "01 02 03 04 05 09 10 11 12 13 20 22a 22b 22c 23 24 26 27 81",
        "S31": "01a 01b 01c 02 03b 04 05 06 09 81 11 20 21 22 25 26 28 31 84",
        "S32": "01 03 04 06 07 08 10 11 13 14 17 19 21 22 24 25 26 27 28 29 84",
        "S33": "01 02 05 06 07 09 10 29 30 84 14 15 16 17 18 20 21 23 31 32",
        "S34": "01a 01b 01c 02a 02b 02c 03 04 05 10 11 12 13 16 17 18 19 20 21 84",
        "S35": "01a 01b 01c 02a 02b 02c 03 05 08a 08b 08c 09a 09b 09c 10 12 15 16a 17 18 19a 21",
        "S36": "01 03 05 06 81 84 08 09a 09b 09c 10a 10b 10c 11a 11b 11c 12a 12b 12c 13 14 15 16 18 19",
        "S75": "02a 02b 03 04 05 08 09 12 13 14 51 20 21 24 25 26 27 28 29 30 32 33a 33b 33c 34a 34b 34c 36 81",
    },
    "matter": {
        "S37": "03 04a 04b 04c 05a 05b 05c 06a 06b 06c 07 08 09 11 12 13 14a 14b 14c 15 16 18 22 23 24 25 27 29 81 83",
        "S38": "02 03a 03b 03c 04a 04b 04c 05 06 07 08 09 10 12 15 16 17 18 21 24 25 28 84",
        "S39": "04 05a 05b 05c 06a 06b 06c 07a 07b 07c 08 09 10 12 13 14 16 18 19 81 84",
        "S40": "01 03 07 29 30 09a 09b 09c 10 11a 11b 11c 13 15 16 18 20 23 24 25 26 27 31 82 83",
        "S41": "01 04 05 08 10 12 13 14 15 19 20 21 23 24 25a 25b 25c 28 30 31 32 33 81 82 85",
        "S42": "01 02 04 06 08 09 22 23 84 10a 10b 10c 11 12 13 14 16 19 20 21 24 25 27 81",
        "S43": "01 04 05 07 09 21 24 25 81 82 83 10a 10b 10c 11a 11b 11c 13 16 17 19 20 26 27 28 29",
        "S44": "02 03 09 10 81 83 84 11a 11b 11c 12 14 15 17 18a 18b 18c 19 20 21 22 23 82",
        "S76": "16 18 19 85 09 11 12 13 82 01 02 03 05 06 29 20a 20b 20c 21 22 23 24 26 30",
        "S77": "01 03 52 85 05a 05b 05c 06a 06b 06c 07a 07b 07c 08 09 10 11 15 16 17 19 21 23",
    },
    "magnetism": {
        "S45": "01 04 05 07 08 10 29 14 15 17 18 19 81 20 23 24 26 84",
        "S46": "02 04 06 07 08 09 12 32 82 11 13 15 16 17 18 20 22 33 34 51 84 24 25 28 29 30",
        "S47": "01 04 05 06 07 08 09 10 11 12 13 14 15 16 19 20 21 22 25 26 27 29 32 34 35 36 81",
        "S78": "01 05 06a 06b 07 08 86 10 13 14a 14b 15 19 82 20a 20b 21 22 24 25 84",
        "S48": "02 04 08 09 10 13a 13b 13c 14 15 16 17 18 19 21 23 24 25 26 83 84 87",
        "S49": "02 04 07 08 10 11a 11b 11c 12 13 14 15 16 20 22 23 24 25 27 28 29 30 82 85",
        "S50": "01 03 04 05 06 09 10 11 12a 12b 12c 14 17 18 19 20 21 23 25 26 27 85",
        "S79": "01 03 05 06a 06b 07 08 83 85 10 13a 13b 13c 14 84 20a 20b 20c 21a 21b 21c 23 26 30a 30b 30c 31 33 34a 34b",
    },
    "astro": {
        "S60": "01 02 07 08 09 10 11 14 15 16 20 23 24 25 26 29 30 31 33 34 82 93 94 95",
        "S61": "01 03a 03b 03c 04 06 07 08 09 10 11 14 15 19 20 24 25 27 29 30 81 82 84 85",
        "S64": "01 02 04 05 06 07 08 10 11 13 14 15 16 22 26 28 29 30 31 32 34 82 84",
        "S65": "01 04 05 06 07 08 09 10 11 13 16 18 21 22 23 24 28 29 31 32 33 34 35 36 37 38 84 86",
    },
}
KEEP = ("id", "star", "spec", "type", "level", "stem", "unit", "options", "columns", "variants", "feedback", "graph", "not_with", "tol")

bank = {q["id"]: q for f in ("forces", "electricity", "astrophysics", "waves", "energy", "matter", "magnetism") for q in json.loads((ROOT / f"data/questions/{f}.json").read_text(encoding="utf-8"))["items"]}
for lab, stars in PICK.items():
    out = {}
    for star, ids in stars.items():
        out[star] = []
        for n in ids.split():
            q = bank[f"{star}-{n}"]
            assert q["type"] in ("mcq", "multi", "numeric", "columns"), q["id"]
            out[star].append({k: q[k] for k in KEEP if k in q and q[k] not in ([], None)})
    rows = ",\n".join(f'"{s}": [\n' + ",\n".join(json.dumps(q, ensure_ascii=False) for q in qs) + "]" for s, qs in out.items())
    path = ROOT / f"mockups/lightkeeper/sims/{lab}/star-bank.js"
    path.write_text(f"/* Made by tools/labs/make_star_bank.py from the question bank. Don't edit by hand. */\nwindow.STAR_BANK = {{\n{rows}\n}};\n", encoding="utf-8")
    print(path.name, lab, {s: len(q) for s, q in out.items()}, path.stat().st_size // 1024, "KB")
