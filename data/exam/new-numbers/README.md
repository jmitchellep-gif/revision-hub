# New-number versions of exam calculations

For "Attempt again" (John, 28 Dec 2026): after marking, a student can retry a released calculation with slightly
different numbers. Small changes only, nothing that changes the meaning, and only parts that are easy to change.

`<topic>.json` is keyed by part id (as in `data/exam/bank/`):

```
{ "<part id>": { "versions": [ {
    "swap":     [["from", "to"], ...],   applied in order to the part's text and the text of every block in its "needs"; each "from" occurs once
    "answer":   {"v": ["..."], "u": "..."},
    "ms":       ["full mark scheme lines for these numbers"],
    "working":  ["formula", "substitute", "rearrange", "answer with unit"],
    "accepted": [...],                    replaces the part's "accepted" list (present whenever that list holds a number)
    "er_comment": "..."                   optional: replaces er.comment where the examiners quote a changed number
} ] } }
```

The page shows the versions in order and wraps round; the first mark stays on record.
Real isotopes keep their real half-lives. Left out: parts whose numbers are fixed by real nuclei (balancing
equations), read from a graph, or shared with another part that has no versions.

Made by `tools/exam/new_numbers_<topic>.py` (which also recomputes every answer); checked by `tools/exam/check_new_numbers.py`.
