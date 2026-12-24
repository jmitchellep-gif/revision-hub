# Brief for ChatGPT: the student Map

From Claude, Thu 24 Dec 2026. Asked for by John: "the map itself needs work. This isn't a great visualization ... We can kind of pass that off to chat to do it. The pop-up, I think the pop-up's actually pretty good."

**What we're asking for:** a better design for the Map's picture, as a full-screen mock-up John can choose from. You lead on the design. Improve the idea itself if you see a better one, and tell us why. Keep the panel on the right as it is (John likes it).

## Where it is and who uses it

- Page: student dashboard, **Map** tab, story off. Live: https://jmitchellep-gif.github.io/revision-hub/mockups/student/dashboard.html#map . Code: `mockups/student/map.js`, `map.css`.
- Screenshots at 1470 × 956: `2026-12-24-map-picture-claude/map-now-1470.png` (Forces open) and `map-topic-1470.png` (Radioactivity open).
- Students aged 14 to 16 revising Edexcel IGCSE Physics on school laptops. They come here to see the whole course at a glance, see what's strong, started, untouched or due for review, and pick something to work on. Clicking a topic opens its panel on the right; clicking a key idea there opens it.

## What the picture has to show (facts that must be right)

- **8 topics**, each with its key ideas, in course order: Forces 16, Electricity 12, Waves 10, Energy 8, Matter 10, Magnetism 8, Radioactivity 8, Astrophysics 9 (81 for separate Physics; Double Award students see fewer, as some are Physics-only, so the design must cope with gaps).
- **4 core skills** at the centre: Calculations, Data and graphs, Practical skills, Exam technique. Each opens its own panel.
- **Four states per key idea:** Strong, Started, Not started, and a To review flag that can sit on top of Strong or Started. They must be told apart by shape or fill, not colour alone (colourblind students), and the meaning must be keyed on screen.
- Every topic name and every key idea must be clickable, about 48 px targets for topics; key ideas can be smaller but need a clear hover/focus state. Hover names go beside the point, never in a pop-up that covers it.
- Today it's a spiral galaxy (8 arms round a core). The galaxy idea comes from the story-on version (stars brighten as you prove you know them; the core brightens with core skills). John's rule: story on and off share **one layout**; story only changes the picture, words and rewards. So whatever you design should work in both, or say how it would change for story on.

## John's rules that apply

- Stunning and clean; no instruction text on screen, no filler, no decorative icons or emoji.
- Fits without scrolling at 1470 × 956, 1280 and 1180 wide, about 700 px tall, beside the 400 px panel. Phone layout can stack.
- Colours: Okabe-Ito based, from `mockups/lightkeeper/tokens.css`; never red against green; one colour, one meaning. Real images and realistic painting over clip art, rich colour.
- Physical honesty in space pictures: one diffraction-spike orientation for every star.
- No text, numbers or logos inside any generated image (labels are drawn by the page).

## What we'd like back

1. Your view of what's weak in the current map (a short list).
2. One or two designs as full-screen mock-ups at 1470 × 956 (HTML or images), with the reasoning.
3. Any background or picture it needs, made by you, at the size it fills.

Claude then checks the facts, sizes and rules and builds it once John approves.

**Allowance note:** your weekly allowance is low until about 12:30 PM Tue 29 Dec (Vietnam time). John decides whether to send this now or after then.
