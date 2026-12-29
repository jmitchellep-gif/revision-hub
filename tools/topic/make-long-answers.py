"""Makes the long-answer files in data/exam/long-answers from the text in its source folder.

    python3 tools/topic/make-long-answers.py

Each answer is typed once, with its marks inside it: {3:these words} earn point 3, {x5:these words} are a near miss
for point 5. The script takes the marks out to make the unmarked copy, adds up each total within the scheme's limits,
and stops, writing nothing, if a total isn't the one given or any point has neither a tick nor a reason.
"""
import re, sys
from pathlib import Path

HERE = Path(__file__).resolve().parents[2] / "data/exam/long-answers"
TOPICS = ["forces", "electricity", "waves", "energy", "matter", "magnetism", "radioactivity", "astrophysics"]
MARK = re.compile(r"\{(x?)(\d+):([^{}]*)\}")
TITLES = dict(re.findall(r"^### (\d\.\d) (.+)$", (HERE / "1-questions-and-plan.md").read_text(encoding="utf8"), re.M))
NUMS = re.compile(r"^- ([\d, andto]+), no\. ")


def numbers(text):
    """'3, 4 and 5' or '1 to 5' as a set."""
    if " to " in text:
        a, b = text.split(" to ")
        return set(range(int(a), int(b) + 1))
    return {int(n) for n in re.findall(r"\d+", text)}


def parse(path):
    lines = path.read_text(encoding="utf8").splitlines()
    topic = {"title": lines[0][2:], "intro": "", "questions": []}
    q = a = None
    where = "intro"
    for line in lines[1:]:
        if line.startswith("## "):
            no, bank, paper, idea, notes = [x.strip() for x in line[3:].split(" | ")]
            q = dict(no=no, bank=bank, paper=paper, idea=idea, notes=notes, q=[], note="", rule="", caps=[], total=0,
                     heads={}, points={}, after="", er="", answers=[], perfect=[])
            topic["questions"].append(q)
            where = "q"
        elif where == "intro":
            topic["intro"] += line + "\n"
        elif line.startswith("Q>"):
            q["q"].append(line[2:].strip())
        elif line.startswith("CAPS> "):
            for item in line[6:].split():
                left, right = item.split("=")
                if left == "total":
                    q["total"] = int(right)
                else:
                    q["caps"].append(({int(n) for n in left.split(",")}, int(right)))
        elif line.startswith("HEAD> "):
            n, text = line[6:].split(" ", 1)
            q["heads"][int(n)] = text
        elif line.startswith(("NOTE> ", "RULE> ", "AFTER> ", "ER> ")):
            key, text = line.split("> ", 1)
            q[key.lower()] = text
        elif line.startswith("@ "):
            head, teaches = line[2:].split(" | ", 1)
            letter, mark = head.split()
            a = dict(letter=letter, mark=int(mark), teaches=teaches, text=[], why=[], penalty=0)
            q["answers"].append(a)
            where = "answer"
        elif line.startswith("PENALTY> "):
            a["penalty"] = int(line[9:])
        elif line.startswith("PERFECT>"):
            where = "perfect"
        elif where == "perfect":
            q["perfect"].append(line)
        elif where == "answer":
            (a["why"] if NUMS.match(line) or line.startswith("- Order,") else a["text"]).append(line)
        elif re.match(r"\d+\. ", line):
            n, text = line.split(". ", 1)
            q["points"][int(n)] = text
        elif line.strip():
            raise SystemExit(f"{path.name}: can't place this line: {line}")
    return topic


def check(q):
    out = []
    pts = set(q["points"])
    for a in q["answers"]:
        name = f"{q['no']}{a['letter']}"
        found = MARK.findall("\n".join(a["text"]))
        yes = {int(n) for x, n, _ in found if not x}
        near = {int(n) for x, n, _ in found if x}
        no = set()
        for w in a["why"]:
            m = NUMS.match(w)
            if m:
                no |= numbers(m.group(1))
        score = left = 0
        for group, most in q["caps"]:
            score += min(len(yes & group), most)
            left += len(group & yes)
        score += len(yes) - left
        score = min(score, q["total"]) - a["penalty"]
        if score != a["mark"]:
            out.append(f"{name}: adds up to {score}, not {a['mark']}")
        if yes & no:
            out.append(f"{name}: both ticked and refused: {sorted(yes & no)}")
        if pts - yes - no:
            out.append(f"{name}: no decision on {sorted(pts - yes - no)}")
        if (yes | no) - pts:
            out.append(f"{name}: no such point {sorted((yes | no) - pts)}")
        if near - no:
            out.append(f"{name}: near miss with no reason {sorted(near - no)}")
        if re.search(r"[{}]", MARK.sub("", "\n".join(a["text"]))):
            out.append(f"{name}: stray bracket")
    used = {int(n) for tail in re.findall(r"\(([\d, ]+)\)", "\n".join(q["perfect"])) for n in re.findall(r"\d+", tail)}
    if pts - used:
        out.append(f"{q['no']}: the perfect answer misses {sorted(pts - used)}")
    return out


def plain(line):
    return MARK.sub(lambda m: m.group(3), line)


def marked(line):
    def one(m):
        x, n, words = m.groups()
        return f"*{words}* (✗{n})" if x else f"**{words}** (✓{n})"
    return MARK.sub(one, line)


def question(q):
    out = [f"## {q['no']} {TITLES[q['no']]}", "", f"{q['paper']}. {q['total']} marks." + (" Physics only." if "Paper 2P" in q["paper"] else ""), "",
           f"**Students see:** {q['idea']}", "", f"**Revise first:** the site's notes on {q['notes']}", "", "### The question", ""]
    out += [("> " + x).rstrip() for x in q["q"]]
    if q["note"]:
        out += ["", q["note"]]
    out += ["", "### The mark scheme", "", q["rule"], ""]
    for n, text in q["points"].items():
        if n in q["heads"]:
            out += ["", f"{q['heads'][n]}", ""] if out[-1] else [f"{q['heads'][n]}", ""]
        out.append(f"{n}. {text}")
    if q["after"]:
        out += ["", q["after"]]
    return out + ["", f"**What the examiners said:** {q['er']}", ""]


def main():
    topics = [parse(HERE / "source" / f"{t}.txt") for t in TOPICS]
    wrong = [w for t in topics for q in t["questions"] for w in check(q)]
    if wrong:
        sys.exit("\n".join(wrong))
    key = ("**Bold with a tick and a number** earns that point. *Italics with a cross and a number* is a near miss or a mistake. "
           "In the mark schemes, the bold is Pearson's. The answer must make those points clearly, and using the exact words is the safest way.")
    blind = ["# Long answers to mark, without our marks", "",
             "Physics for Pearson Edexcel International GCSE (4PH1). Each question has its mark scheme and three made-up student answers.", "",
             "Mark every answer strictly against its mark scheme. For each one, give the total, the number of each point that scores with the words that earn it, "
             "and a short reason for each point that doesn't. Where a mark scheme has words in bold, the answer must make that point clearly. Other words can score only if they clearly mean the same. "
             "Say if a decision could reasonably go either way.", ""]
    for i, t in enumerate(topics):
        page = [f"# {t['title']}", "", *([t["intro"].strip(), ""] if t["intro"].strip() else []), key, ""]
        blind += [f"# {t['title']}", ""]
        for q in t["questions"]:
            top = question(q)
            page += top
            blind += [x for x in top if not x.startswith(("**Students see", "**Revise first"))]
            blind += ["### The answers", ""]
            for a in q["answers"]:
                page += [f"### Answer {a['letter']}: {a['mark']} out of {q['total']}", "", f"**What it teaches:** {a['teaches']}", "",
                         *map(marked, a["text"]), "", *(["**Points that didn't score**", ""] if a["why"] else []), *[re.sub(r"^- (.*?), (no|one mark off)\. ", r"- **\1, \2.** ", w) for w in a["why"]], *([""] if a["why"] else [])]
                blind += [f"**Answer {a['letter']}**", "", *map(plain, a["text"]), ""]
            page += ["### The perfect answer", "", *q["perfect"], ""]
        text = re.sub(r"\n{3,}", "\n\n", "\n".join(page)).strip() + "\n"
        (HERE / f"topic-{i + 1}-{TOPICS[i]}.md").write_text(text, encoding="utf8")
    text = re.sub(r"\n{3,}", "\n\n", "\n".join(blind)).strip() + "\n"
    (HERE / "answers-without-our-marks.md").write_text(text, encoding="utf8")
    qs = [q for t in topics for q in t["questions"]]
    print(len(qs), "questions,", sum(len(q["answers"]) for q in qs), "answers,", sum(len(q["answers"]) * len(q["points"]) for q in qs), "decisions, all consistent")


main()
