# Brief for ChatGPT: the student Map

From Claude, Thu 24 Dec 2026. Asked for by John: "the map itself needs work. This isn't a great visualization ... We can kind of pass that off to chat to do it. The pop-up, I think the pop-up's actually pretty good."

**What we're asking for:** your own design for the Map page, as a full-screen mock-up John can choose from. The whole page is open, including the right-hand panel (John, 24 Dec: "don't keep the right hand panel as it is necessarily ... I want you to come up with your own design, and then we can compare your thoughts with the Claude design afterwards").

**How to work (John, 24 Dec):** start with your own rationale and your own ideas, from the facts below, before you look at the current version. Then open the current version (section "The current version" at the end, screenshots and our critique), compare it with yours, and say what should be done. John: "we do not always need to find a compromise. It is totally okay if one LLM has a good idea and overrides the other LLM entirely. Just because we're showing chat this visual, it does not mean that our final product has to resemble this at all." So if your idea is better, replace ours outright; keep a part of ours only if it earns its place.

## Where it is and who uses it

- Page: student dashboard, **Map** tab, story off. Today clicking a topic opens a panel on the right (about 400 px wide) listing its key ideas and its actions; you may redesign that too.
- Students aged 14 to 16 revising Edexcel IGCSE Physics on school laptops. They come here to see the whole course at a glance, see what's strong, started, untouched or due for review, and pick something to work on. Clicking a topic opens its panel on the right; clicking a key idea there opens it.

## What the picture has to show (facts that must be right)

- **8 topics**, each with its key ideas, in course order: Forces 16, Electricity 12, Waves 10, Energy 8, Matter 10, Magnetism 8, Radioactivity 8, Astrophysics 9 (81 for separate Physics; Double Award students see fewer, as some are Physics-only, so the design must cope with gaps).
- **4 core skills** at the centre: Calculations, Data and graphs, Practical skills, Exam technique. Each opens its own panel.
- **Four states per key idea:** Strong, Started, Not started, and a To review flag that can sit on top of Strong or Started. They must be told apart by shape or fill, not colour alone (colourblind students), and the meaning must be keyed on screen.
- Every topic name and every key idea must be clickable, about 48 px targets for topics; key ideas can be smaller but need a clear hover/focus state. Hover names go beside the point, never in a pop-up that covers it.
- The galaxy idea comes from the story-on version (stars brighten as you prove you know them; the core brightens with core skills). John's rule: story on and off share **one layout**; story only changes the picture, words and rewards. So whatever you design should work in both, or say how it would change for story on.

## John's rules that apply

- Stunning and clean; no instruction text on screen, no filler, no decorative icons or emoji.
- Space to fill: the map area is about **900 × 690** in a 1470-wide laptop window and must also fit **1280 × 700**. A small version sits beside an open topic and on phones at **362 × 430**. No scrolling.
- Points stay live: code draws them over any picture, in the four states, so a picture is a background, not the points.
- Colours: Okabe-Ito based, from `mockups/lightkeeper/tokens.css`; never red against green; one colour, one meaning. Real images and realistic painting over clip art, rich colour.
- Physical honesty in space pictures: one diffraction-spike orientation for every star.
- No text, numbers or logos inside any generated image (labels are drawn by the page).

## What we'd like back

1. Your own rationale and idea first, written before you look at the current version.
2. Your comparison with the current version, and what should be done (replace, keep a part, or something else).
3. One or two designs as full-screen mock-ups at 1470 × 956 (HTML or images), with the reasoning.
4. Any background or picture it needs, made by you, at the size it fills.

Claude then checks the facts, sizes and rules and builds it once John approves.

**Allowance note:** your weekly allowance is low until about 12:30 PM Tue 29 Dec (Vietnam time). John decides whether to send this now or after then.

---

## The current version (read only after your own idea)

Live: https://jmitchellep-gif.github.io/revision-hub/mockups/student/dashboard.html#map . Code: `mockups/student/map.js`, `map.css`. Screenshots at 1470 × 956: `2026-12-24-map-picture-claude/map-now-1470.png` (Forces open) and `map-topic-1470.png` (Radioactivity open). A spiral of 8 arms round an oval of the 4 core skills, on a deep-field photo, key ideas as dots along each arm.

### Claude's critique of it (we built it; this is deliberately harsh)

1. **It doesn't answer the student's question.** The point of the page is "where am I strong, where am I not, what next?" To see how a topic is doing you have to count tiny dots. There's no at-a-glance summary per topic, so it's a decoration of the list, not a better view than the list.
2. **The dots are unreadable.** Strong (solid light blue) and Started (half-filled light blue) are the same colour and almost the same at 16 px; you can't tell them apart from across a laptop screen. Not started is a faint outline that disappears into the photo. To review is a thin amber ring on one dot, easy to miss, and it's the most important state.
3. **The dots aren't named.** A dot means nothing until you hover it, so the map duplicates the panel list with less information.
4. **Crowding and collisions.** Forces (16 ideas) is cramped; its label sits on top of its own points. Arms are the same width whatever they hold, labels sit at uneven distances, and course order round the spiral is not readable.
5. **The core is the weakest part.** A flat pale-mint oval split like a pie chart: a different style from everything else, no progress shown for any core skill, and it reads as a button panel, not as the heart of the course.
6. **The galaxy is half done.** Translucent blue strokes on a busy photo: neither a convincing galaxy (story on) nor a clean diagram (story off). The photo competes with the points and lowers contrast.
7. **Untried topics all look the same.** Matter, Energy and Magnetism are identical grey arms; nothing invites a start or shows which matters most for the exam.
8. **Space.** With the panel open the map is squeezed into the left two-thirds and the key takes the bottom-left corner; the selected topic is only subtly highlighted.
9. **What's worth keeping, maybe:** the course seen whole on one screen; topics around core skills; clicking a topic opens the panel. Even these are open to challenge.
