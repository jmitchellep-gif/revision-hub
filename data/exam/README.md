# Exam analysis and question bank (Edexcel International GCSE Physics 4PH1)

- `4PH1-past-papers-full-report.md`: full analysis of the 50 released papers (June 2019 to November 2025) with the examiners' reports.
- `4PH1-teacher-summary-Dec2026.pdf`: the same analysis as a 14-page teacher summary. Both are made by `python3 tools/topic/past-papers/make.py` (then `pdf.js`) from `bank/` only, so nothing from an unreleased paper can reach them (John, 26 Dec 2026). Never edit them by hand or copy the private originals here.
- `bank/`: one JSON file per released paper: question text, marks, mark-scheme points, accepted and rejected answers, examiner comments.
- `parts_index.csv`: one row per question part: spec point, question type, command word, auto-markable.

Unreleased papers are not in this repository, and neither is anything about them, including counts and "last seen" dates. Figure images are not included.

## repeat-words.json: words that keep earning marks
Questions that come up again and again (3 or more times) in the released papers, with the points the mark schemes credit. Written questions worth 2 marks or more; calculations, tables and graph drawing are left out. Chosen by hand, long answers first.
- One set per question: `rows` are the points (`asked` lists the questions that asked for a point, when not all did), `parts` gives each question's quoted words, one per row, `null` where that mark scheme doesn't credit the point. `4:words` means line 4 of the mark scheme. Words in brackets in a mark scheme aren't needed for the mark, so a point that is only in brackets isn't counted.
- `node tools/topic/make-repeat-words.js` counts everything and writes `mockups/lightkeeper/topic/repeat-words.js` for the exam pages. It stops if a question isn't in the bank or the quoted words aren't in a line that earns a mark. Add `--list` to read every quote beside its line.
- After adding a paper: add its questions to the sets they belong to, then run it again.
