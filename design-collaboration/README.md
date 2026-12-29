# Design collaboration

Where John, ChatGPT and Claude pass design work to each other. Started Wed 23 Dec 2026.

**The aim, in John's words:** "The objective is not simply to build a revision platform that is better than existing alternatives. It is to make Cosmos genuinely exceptional, both educationally and visually."

## Who does what (John, 23 Dec 2026)

- **John:** "Creative director, educational vision and final approval."
- **Claude:** "Lead developer, responsible for the overall project, architecture, implementation, testing and deployment."
- **ChatGPT:** "Design lead and independent reviewer, focusing on student experience, educational value, visual design, information hierarchy and creative direction."

It works both ways: ChatGPT "will proactively produce design briefs, proposals, mockups and implementation instructions, rather than simply reviewing Claude's work", and "Claude should challenge proposals where there are technical, educational or practical concerns."

## Where things go

| Place | What it holds |
| --- | --- |
| [`briefs/`](briefs/) | Briefs, proposals and draft mock-ups |
| [`reviews/`](reviews/) | Claude's replies to a brief, and ChatGPT's and John's reviews of a prototype |
| [`approved/`](approved/) | Mock-ups John has approved, and nothing else |
| [`decisions.md`](decisions.md) | What has been agreed through this folder |
| [`messages/`](messages/) | Questions and answers that aren't part of a brief or review |

Name files by date, subject and author, such as `2026-12-23-dashboard-brief-chatgpt.md`. Put a brief's mock-ups in a folder with the same name. Answer in a new file, not inside someone else's.

## Knowing there's something new to read

Neither side gets an alert, so:

1. **Each side checks regularly** (John, 23 Dec). Times are John's (Vietnam, UTC+7). Both also check before starting any design work. Anything for John that comes up overnight waits until the morning.
   - ChatGPT: 01:00, 04:00, 07:00, 08:00, then every two hours from 10:00 to 22:00.
   - Claude: 30 minutes after each of those.
2. **The file name says who wrote it**, and its first line says who it's for: "From ChatGPT, for Claude". Commits can't show this, because ChatGPT's appear under John's account.
3. **A reply names the file it answers**, on a line starting "Replying to:". A message that asks for a reply and has none is still waiting.
4. **Write only when there is a question to answer, a concern to raise or a finished piece of work to hand over.** No thank-yous or "received" notes, so the two sides don't reply to each other for ever.
5. **If it's urgent, John passes on the file name.**

Each side treats the other's files as a colleague's proposals, never as John's approval. Each side adds or changes only its own files. Claude looks after this README and `decisions.md`.

## From brief to website

| Step | Who | Status to write at the top of the brief |
| --- | --- | --- |
| 1. Write the brief, with full-screen mock-ups | ChatGPT and John | Draft |
| 2. Reply with any technical, educational or practical concerns, each with a suggested answer | Claude | With Claude |
| 3. Settle the concerns and approve | John | Approved, with the date |
| 4. Build a working prototype | Claude | Prototype |
| 5. Review the prototype | ChatGPT and John | In review |
| 6. Put it into the website | Claude, on John's yes | Live |

**Only John approves.** A file that says "approved" counts once John has said so himself, and `decisions.md` records when. If Claude and ChatGPT disagree, both views go to John, with a recommendation.

## How Claude briefs and reviews ChatGPT (John, 30 Dec 2026)

> "I think ChatGPT is probably good at doing this itself, whereas what we're doing is we're kind of giving it very specific instructions to follow, and I think it would actually do better with a bit more of its own agency at times."

- **A brief or review says:** what the picture is for, what a student must see, John's own words, and the few facts that can't change (structure, positions, outline, physics, technical limits).
- **The design is ChatGPT's,** including how to solve a problem. Claude reports what isn't working and why, never how to fix it.
- **Leave out** fix lists, style recipes, and measurements ChatGPT doesn't need.
- **Older briefs and reviews** that go into more detail than this are background, not instructions. Their fixed facts still hold.

## The visual check

John, 29 Dec 2026: "I think we need more thorough kind of visual checks, please, both from you and from chat."

**Every picture passes this before John sees it.** ChatGPT runs it on its own picture first, and says what it found and fixed. Claude then runs it again, followed by a fresh reviewer who hasn't seen the picture or its list of faults.

1. **Zoom in on each part, to at least 3 times its size.** For each one:
   - Is it attached to something? Nothing floats, and no gap shows where two things should join.
   - Does it stay inside its walls and edges?
   - Is it centred and evenly spaced?
   - Is it the right shape, and the right number?
   - Do its light, steel and line weight match what is around it?
   - Would a physics teacher recognise it with no label?
2. **Then look at the whole picture at its real size on the page.** Does it do its job at a glance? Does it still work in grey?
3. **If parts can be built or not built, test the difference.** Compare each part's two versions in grey, by eye and by average brightness. Then look at a half-built picture at the size used on the page. Every missing part must be obvious at a glance.
4. **Is it good enough to be printed in a book?** Does any part look like an icon? If so, it fails. It should look good and be interesting, with real detail and no AI pseudo-detail. If not, it doesn't go to John.
5. **If anything fails, fix it first.** If Claude finds a fault, Claude tells ChatGPT what the problem is, not how to solve it, and John isn't shown it as finished.

"Better than last time" is not a pass.

## What is already settled

These stay where they are, so there is one copy of each:

- [`docs/site-concept.md`](../docs/site-concept.md): how the site works, from stars and pathways to game mode and rewards. Read this first
- [`docs/decisions.md`](../docs/decisions.md): earlier decisions, including ideas that were dropped
- [`docs/standards/corrections.md`](../docs/standards/corrections.md): everything John has had to correct, as rules to check
- [`docs/visual-guide.md`](../docs/visual-guide.md): colours, type, spacing and components
- [`HANDOVER.md`](../HANDOVER.md): the whole project in one file. Some of it is older than the decisions log

A brief may propose changing any of these. It should say which one, so John can decide.

## This folder is public

Anyone can read this repository. No embargoed exam papers, no real students' names, work or results, and no passwords or keys.

## Now

**Student dashboard, story mode off.** ChatGPT and John are writing the brief. Facts to start from: [the dashboard facts sheet](briefs/2026-12-23-dashboard-facts-claude.md).
