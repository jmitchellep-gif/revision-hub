"""Make stars.js (the 65 star groups) from mockups/brainstorm/star-groups.csv.
Run from mockups/lightkeeper: python3 tools/gen_stars.py"""
import csv, json
TOP = ["Forces","Electricity","Waves","Energy","Matter","Magnetism","Radioactivity","Astrophysics"]
rows = list(csv.DictReader(open("../brainstorm/star-groups.csv", encoding="utf-8")))
stars, units = [], []
for r in rows:
    pts = [p.strip() for p in r["spec points"].split(",")]
    sub = r["sub-topic"].split(" / ")[0]
    if r["topic"] == "Core":
        units.append({"id": r["star"], "n": r["star name"], "pts": pts}); continue
    stars.append({"id": r["star"], "t": TOP.index(r["topic"]) + 1, "sub": sub, "n": r["star name"], "pts": pts})
open("stars.js", "w", encoding="utf-8").write(
    "/* The 65 stars: groups of spec points (from star-groups.csv). Made by tools/gen_stars.py */\n"
    "window.LK_STARS=" + json.dumps(stars, ensure_ascii=False) + ";\nwindow.LK_UNITS=" + json.dumps(units, ensure_ascii=False) + ";\n")
print(len(stars), "stars,", len(units), "unit points")
