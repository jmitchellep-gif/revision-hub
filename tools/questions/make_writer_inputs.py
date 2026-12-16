"""Write spec.md and misconceptions.md for one topic into an output folder (scratch, never the repo).

Usage: python3 tools/questions/make_writer_inputs.py <topic no> <OUTDIR>
Reads data/master-spec-points.csv and the PRIVATE exam bank in /mnt/project-files (released, non-embargoed
papers only). The output quotes examiner comments, so it stays in /tmp and is never committed.
"""
import csv, glob, json, os, sys

BANK = "/mnt/project-files/revision-hub/exam-analysis/question-bank/json"
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
topic, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)

rows = [r for r in csv.DictReader(open(os.path.join(ROOT, "data/master-spec-points.csv"), encoding="utf-8-sig"))
        if r["Subject"] == "Physics" and r["Topic no"] == topic]
with open(os.path.join(out, "spec.md"), "w") as f:
    for r in rows:
        route = "Double Award + Separate" if r["In Double Award (4SD0)"].strip().lower().startswith("y") else "Physics only (4PH1)"
        f.write("## %s (%s)\nOfficial: %s\nGuidance: %s\nKey idea: %s\nStudent meaning: %s\nTeacher notes: %s\nPractical: %s  Maths: %s\n\n" % (
            r["Hub ID"], route, r["Official statement"].strip(), r["Spec guidance note"].strip(), r["Key idea"].strip(),
            r["What this means (student)"].strip(), r["Answer notes (teacher only)"].strip(), r["Practical"].strip(), r["Maths skill"].strip()))

lines = []
for fn in sorted(glob.glob(os.path.join(BANK, "*.json"))):
    d = json.load(open(fn))
    if d.get("embargo") != "public" or not d.get("in_student_bank"):
        continue
    for p in d["parts"]:
        t = p.get("tags", {})
        specs = [s for s in (t.get("spec_primary", ""), t.get("spec_secondary", "")) if s]
        if not any(s.split(":")[-1].split(".")[0] == topic for s in specs):
            continue
        bits = []
        er = p.get("er") or {}
        if er.get("comment"): bits.append("Examiner: " + er["comment"])
        bits += ["Error: " + e["text"] for e in er.get("errors", [])]
        bits += ["Rejected: " + "; ".join(p["rejected"])] if p.get("rejected") else []
        bits += ["Accepted: " + "; ".join(p["accepted"])] if p.get("accepted") else []
        if bits:
            lines.append("- %s (%s): %s" % (specs[0], p["id"], " | ".join(bits)))
with open(os.path.join(out, "misconceptions.md"), "w") as f:
    f.write("# Examiner comments, errors, accepted and rejected answers on topic %s parts (released papers; do NOT copy question text)\n" % topic)
    f.write("\n".join(lines) + "\n")
print(len(rows), "spec points,", len(lines), "evidence lines ->", out)
