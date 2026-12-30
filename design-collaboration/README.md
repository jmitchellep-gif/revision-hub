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

## Pictures: ChatGPT leads, Claude is the second eye (John, 30 Dec 2026)

> "We can certainly tell it what we want, but we should let chat kind of do its own thinking, come up with its own suggestions as well. Give us feedback on what it thinks is good or bad, all of these things, because in terms of the images, it has a better track record, and therefore that's where the kind of agentic control should really come from. … So we're certainly going to be good as like a second eye or reviewing things, but I think the creativity should come from the other one."

This covers all image work.

- **A brief or review says:** what the picture is for, what a student must understand from it, John's own words, and the few facts that can't change (structure, physics, John's decisions, technical limits).
- **Every brief invites ChatGPT's own thinking:** its ideas, what it thinks is good or bad about ours, and what it would drop.
- **The design is ChatGPT's,** including how to solve a problem. Claude says what isn't working and why, never how to fix it.
- **John's standing rules for pictures still apply:** real things rather than clip art, one style in each set, special things look special, no AI pseudo-detail, and nothing that relies on colour alone.
- **It mustn't look AI generated.** John, 30 Dec: "these round edges with the bit of shadow and that kind of bit of reflection, it's okay, but that's what makes things look a bit AI", and "I think it's okay for us to have a style as long as that style isn't AI." This applies to every picture.
- **The style is [Midnight Press](approved/midnight-press/README.md),** created by ChatGPT and approved by John on 30 Dec "for the moment". It's for the rocket, its parts, the launch, all artefacts and the site's other illustrations. People, and everything inside the simulations, use the Radioactivity Lab's picture style. Where the real thing matters, use real photos. The galaxy painting on the Map stays. [Which style goes where](../docs/visual-guide.md#8-artwork). It is ChatGPT's to develop, and each picture still needs John's yes.
- **ChatGPT checks the perspective of everything it makes** (John, 30 Dec): "it has to always check perspective on everything it makes."
- **Leave out** fix lists, style recipes, and measurements ChatGPT doesn't need.
- **If ChatGPT thinks a fixed point is wrong,** its case goes to John.
- **Older briefs and reviews** with more detail than this are background, not instructions. Their fixed facts still hold.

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
   - Is it seen from the same viewpoint as everything else? In a side-on picture, no lens front, floor, top or underside shows, and nothing is turned towards us (John, 30 Dec, on the telescope).
2. **Then look at the whole picture at its real size on the page.** Does it do its job at a glance? Does it still work in grey?
3. **If parts can be built or not built, test the difference.** Compare each part's two versions in grey, by eye and by average brightness. Then look at a half-built picture at the size used on the page. Every missing part must be obvious at a glance.
4. **Does it look natural, or AI generated?** Signs of AI: the same soft shine, shadow and bright rim on everything, whatever it's made of and wherever the light is, and detail with no job to do. If it looks AI generated, it fails.
5. **Is it good enough to be printed in a book?** Does any part look like an icon? If so, it fails. It should look good and be interesting, with real detail and no AI pseudo-detail. If not, it doesn't go to John.
6. **If anything fails, fix it first.** If Claude finds a fault, Claude tells ChatGPT what the problem is, not how to solve it, and John isn't shown it as finished.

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
