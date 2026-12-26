# Skill tagging: handover notes (16 Dec 2026)

PRIVATE: built on Pearson question-bank data. Never copy to the public GitHub repo.

John is giving the skill tagging to another project. These notes are what this project learned.

## Files here
- DRAFT-dry-run-skill-tags-NOT-FINAL.csv: rule-based tags for the 1,978 released parts, against the DRAFT skill list (core-skills/skill-spec-points.csv, S1.1 to S15.3). Columns: part, paper, marks, spec point, question type, command word, skill tags, and the rule that fired for each tag. Not reviewed, not final.
- skill_tag_draft.py: the rules. Run: python3 -I skill_tag_draft.py <question-bank folder> <output.csv>

## How the rules work
They use the bank's own tags (question_type, command_word, maths_skill, practical_skill, unit_sf_penalty, ecf, uses_answer_from, stimulus), plus mark-scheme wording ("conversion of kV to V", "rearrangement", "evaluation to 3 s.f.") and the examiner-report error types and texts.

## Quality
- Checked by hand on 70 random Electricity parts: about 90% of tags right after two fix rounds. Weak spots: S15.2 (precise wording) and S13.3 (method) over-fire; prefix conversions are missed when the unit is written oddly.
- 390 of the 1,978 student-bank parts get no skill tag. That is right for pure recall and content multiple choice.
- Suggested process: rules, then a Claude review of every part, then John checks about 40 Electricity parts.

## Low-frequency skill points (student bank, rule counts)
- S3.3 rearranging with brackets or minus signs: 3 parts
- S7.3 mode, median, chance: 1
- S4.3 area and volume unit conversions: 4
- S10.2 area under a graph: 5
- S10.3 gradient of a curve by tangent: 4
- S5.2 estimating / order of magnitude: 7
Very broad: S15.2 exact examiner words (427 parts), S12.1 one linked idea per mark (410), S2.1 substitute and calculate (595). Worth splitting or accepting as broad.

## CODES CHANGED (16 Dec 2026, John)
Skill spec points are now coded under FOUR skills: S1 Calculations (S1.1-S1.19), S2 Data and graphs (S2.1-S2.14),
S3 Practical skills (S3.1-S3.6), S4 Exam technique (S4.1-S4.9). The dry-run CSV and script above still use the OLD
15-skill codes (S1.1-S15.3). Convert with skill-spec-points-old-to-new.csv in this folder (e.g. old S7.3 -> S2.3).
Master list: revision-hub/core-skills/skill-spec-points.csv (has an Old ID column too).
