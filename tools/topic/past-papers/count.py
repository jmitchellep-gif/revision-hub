"""Counts for the public past paper report and teacher summary, from the released papers in data/exam/bank only.
Stops on an embargoed paper. Used by make.py in this folder."""
import collections, csv, glob, json, os, re

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", ".."))
MONTH = {"01": "Jan", "06": "Jun", "11": "Nov"}
RATED = ("under 25", "25 to 50", "50 to 75", "over 75")
TOPICS = {"1": "Forces and motion", "2": "Electricity", "3": "Waves", "4": "Energy resources and energy transfers",
          "5": "Solids, liquids and gases", "6": "Magnetism and electromagnetism", "7": "Radioactivity and particles", "8": "Astrophysics"}


def series_name(s):
    return MONTH[s[2:]] + " 20" + s[:2]


def load(folder=None, public=True):
    out = []
    fixed = json.load(open(os.path.join(ROOT, "data", "exam", "tag-checks.json"), encoding="utf-8"))["changed"]   # corrected spec tags, as on the exam pages
    for f in sorted(glob.glob((folder or os.path.join(ROOT, "data", "exam", "bank")) + "/*.json")):
        d = json.load(open(f, encoding="utf-8"))
        if public and (d["embargo"] != "public" or not d["in_student_bank"] or re.search(r"-(2511|2606)", d["paper_id"])):
            raise SystemExit(d["paper_id"] + " is not a released paper")
        m = re.match(r"IG-PH-(\dP)-(\d{4})(-R)?$", d["paper_id"])
        for p in d["parts"]:
            t = p["tags"]
            qt = "explanation (1 to 4 marks)" if t["question_type"] == "explanation" else t["question_type"]
            out.append({"id": p["id"], "pp": m[1], "s": m[2], "paper": d["paper_id"], "q": p["q"], "m": p["marks"],
                        "sp": fixed.get(p["id"], {}).get("spec", t["spec_primary"]).split(":")[-1], "sec": t["spec_secondary"].split(":")[-1], "qt": qt, "cw": t["command_word"].capitalize(),
                        "maths": ["substitute or rearrange one equation" if x.startswith("substitut") else x for x in t["maths_skill"]],
                        "prac": t["practical_skill"], "rated": p["er"]["band"] in RATED, "low": p["er"]["band"] in RATED[:2],
                        "partial": p["er"]["band"] == "partial only", "err": [(e["type"], e["text"]) for e in p["er"]["errors"]]})
    return out


def spec():
    """spec point -> (topic number, sub-topic), physics only"""
    out = collections.OrderedDict()
    for r in csv.DictReader(open(os.path.join(ROOT, "data", "master-spec-points.csv"), encoding="utf-8-sig")):
        if r["Subject"] == "Physics":
            out[r["Spec ID"]] = (r["Topic no"], r["Sub-topic"], r["Key idea"])
    return out


def marks(ps):
    return sum(p["m"] for p in ps)


def last(ps):
    return max(p["s"] for p in ps) if ps else None


def pct(a, b):
    return round(100 * a / b) if b else 0


def full(ps):
    """(rated parts, % of them where most students got full marks)"""
    r = [p for p in ps if p["rated"]]
    return len(r), pct(sum(not p["low"] for p in r), len(r))


def lowp(ps):
    r = [p for p in ps if p["rated"]]
    return len(r), pct(sum(p["low"] for p in r), len(r))
