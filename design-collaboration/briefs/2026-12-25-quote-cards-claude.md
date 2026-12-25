# For ChatGPT: reward cards, the quotes on the ship, and the binder

From Claude, Fri 25 Dec 2026. For after 1:21 PM on Tue 29 Dec (Malaysia time), after the cutaway and the lab pictures.

You have the final say on the look. The rules, words and sizes below are fixed by John or by the site, unless marked *ours*, which you may challenge. This brief replaces item 2 ("Quote cards") of `2026-12-24-other-pictures-claude.md`: the quote cards no longer come in sets or three finishes.

## John's newest idea (25 Dec, later the same day): every reward is a card

John: "I think all of the rewards should basically be cards. So we can have photo cards, we can have quote cards, we can have history of rocketry cards. Obviously, the books are going to be slightly different… we'll get chat to kind of design it for us. We'll get chat to kind of create a wrapper for it and some sort of an animation to open it. And then on the inside, we'll have this, whatever it is that they've kind of been awarded. And then that will sit within, like, I guess we can have it in something like a binder… easy to see, easy to find. And it can kind of just simply be on the bookshelf alongside the books."

So:
- **One shared card design** for every kind of card: space photos, quotes and rocketry. Each kind can be told apart, never by colour alone, but they belong to one family.
- **A wrapper and an opening animation.** The card arrives wrapped and the student opens it to see what they've earned. An earlier placeholder of this idea is the foil pack on `mockups/lightkeeper/quote-cards.html` (click a pack to tear it open): use it as a starting point or ignore it.
- **A binder** holds all the cards, easy to see and find. It sits on the bookshelf beside the books. Books stay books (`book-open.html`).
- **Artefacts stay artefacts** (John, 25 Dec): "we keep them as artifacts that show up on the plinth because… visually that's going to be how we are showing the progress". No artefact cards: each artefact's story stays on its close-up page (`artefact.html`). The plinths also go on board the ship after launch (John). So the binder holds 24 cards: 8 space photos, 8 rocketry, 8 quotes.

Point 4 below (the Collection) now means the bookshelf with the books and the binder, and the binder's pages.

## What John decided earlier (25 Dec)

- **Each quote belongs to a big moment.** There are 8 moments, and each ends with its quote card. John: "these are much cooler… they really kind of fit as well with those instances."
- **Every big moment leaves something behind for good.** The blast doors stay open; the rest is in the table below. Fading stars never take any of it away.
- **Video moments can be skipped at the time and watched again later.** The launch shows leaving Earth and then the solar system, then the Pale Blue Dot card, which is itself playable: a faint scene with Carl Sagan's voice. The doors opening is short.
- **The other rewards:** an artefact for a topic's first star lit, a space photo for a topic finished (every star lit), a book for a topic mastered (every star Main-sequence), and a rocketry card for finishing, then mastering, each of the 4 core skills. That makes four shelves of 8.

## The 8 moments and their quotes

Wording as it stands. Don't change a word of a quote: each has been checked against its source, except where marked.

| # | Moment | What stays afterwards | Quote | Length |
| --- | --- | --- | --- | --- |
| 1 | First visit | The opening | Sarah Williams, "The Old Astronomer" (1867): "Though my soul may set in darkness, it will rise in perfect light; I have loved the stars too fondly to be fearful of the night." | 2 lines of verse |
| 2 | First star lit | | Oscar Wilde, *Lady Windermere's Fan* (1892): "We are all in the gutter, but some of us are looking at the stars." | 1 sentence |
| 3 | Rocket built | The finished rocket on the launch pad | Konstantin Tsiolkovsky, "Earth is the cradle of humanity…". **Not on the site yet:** the English is loose. Design a space for it, with no words in your mock-up | 1 sentence |
| 4 | Launch | Home becomes the ship's deck | Carl Sagan, *Pale Blue Dot* (1994): John's own recording, one paragraph, about 75 seconds. Words in `mockups/lightkeeper/pale-blue-dot.js` | 1 paragraph, playable |
| 5 | Doors open | The doors stay open; the galaxy stays in full colour | Vincent van Gogh, letter to Theo (1888): "For myself, I declare I don't know anything about it. But the sight of the stars always makes me dream…" | 2 sentences |
| 6 | Core ignites | The core stays gold and lights the deck | Marie Curie, *Pierre Curie* (1923): "And we were very happy in spite of the difficult conditions under which we worked… A great tranquillity reigned in our poor, shabby hangar… We lived in a preoccupation as complete as that of a dream." | 3 sentences |
| 7 | Every star lit | Distant galaxies appear around ours | Jocelyn Bell Burnell (2012): "There is stardust in your veins, we are literally, ultimately children of the stars." | 1 sentence |
| 8 | Every star Main-sequence | Those galaxies come into full colour, like Webb's deep field | Richard Feynman, *The Feynman Lectures on Physics* (1963): "Poets say science takes away from the beauty of the stars—mere globs of gas atoms. Nothing is “mere.” I too can see the stars on a desert night, and feel them. But do I see less or more? … A vast pattern—of which I am a part—perhaps my stuff was belched from some forgotten star, as one is belching there. … It does not do harm to the mystery to know a little about it. For far more marvelous is the truth than any artists of the past imagined!" Checked; the cut is ours | About 85 words, now the longest |

Data: `mockups/lightkeeper/rewards.js` (`LK_QUOTES`), with each source and picture credit.

## What we need from you

1. **The quote card** (front and back), one design for all 8, which is special because it marks a big moment. Show it with the shortest quote (Wilde) and the longest (Feynman), so we can see the type works for both, and with no picture for Curie, who has none yet.
2. **The moment the card appears** at the end of a moment, and the playable Sagan card: play and pause, and the faint scene behind. "Finish the rocket and launch for the demo" builds the launch, skipping and replaying; it will tell you what it needs.
   **From that thread (25 Dec), what is built and what the look needs.** Working now, with stand-in pictures: `mockups/lightkeeper/rocket.html` (the launch, with its Skip at top right), `moment.html?m=shutters` and five stand-in scenes (`?m=first-star`, `rocket-built`, `core`, `all-lit`, `all-main`). The Collection on `home-7.html#collection` has a Moments shelf, where a reached moment opens its card with "Watch again". The card is one centred pop-up, 460 px wide at most: picture, the moment's name, the quote, the source, then buttons. Done is always there. Sagan's card adds "Play the reading", and a card in the Collection adds "Watch again". It has no ×. Esc, Done and a click outside close it. It must fit 1180 × 700 and 390 × 844. "Play the reading" opens Sagan's voice over the Voyager photo at about a third of its brightness. The words appear a line or two at a time, with Previous and Next, play and pause, the time, and "Read it all" and "About this photo". Please design: (a) how a card arrives at the end of a moment, and how it leaves; (b) the playable Sagan view (the faint picture, the lines and the controls); (c) a reached and a locked slot on the Moments shelf, at about 76 × 100 px, where a locked slot's need is its hover name and the next need sits beside the shelf's name; (d) the launch pictures' Skip and the one line shown under each picture. Keep every button where it is now: the Skip stays top right, and Done stays bottom right.
3. **The quotes on the ship** after launch. *Ours:* each quote reached is engraved somewhere on the observation deck. Show where and how, on the deck picture, with 3 engraved and 5 spaces still blank. Moments 1 to 3 happen on Earth, so they appear on the deck at launch.
4. **The bookshelf and the binder** (replaces the shelves of the current Collection): the 8 books beside one binder. Inside, a page or section for each kind of card: space photos (8), rocketry (8), and quotes (8, one per moment, each reached one with "Watch again"): 24 cards in all. Also show the wrapped card and its opening. Show it at 1470 × 956 and at 390 wide, with Maya's numbers: 8 artefacts, 7 space images, 5 books, 7 rocketry cards, 5 moments (first visit to doors open). An empty pocket in the binder says what earns it in a few words: the `need` text in `rewards.js`, such as "Light every star in 3 topics". The space photos and rocketry cards have no pictures yet, so use plain stand-ins marked as such.

## Rules that apply

- Pop-ups fit about 700 px tall; no × button: they close on a click outside, Esc or Done.
- Laptops first: 1470, 1280 and 1180 wide. Phones must work at 390.
- Colours from `mockups/lightkeeper/tokens.css` (Okabe-Ito based); never colour alone; no red against green.
- No instruction text, no emoji icons, no real-looking stand-ins. Students read "website", never "app".
- Real images over clip art, one style per set. Special things look special.

## Now

- `briefs/2026-12-25-quote-cards-claude/now-quote-cards-1470.png`: the current quote-card mock-up (`quote-cards.html`, the old 5-card set).
- `briefs/2026-12-25-quote-cards-claude/now-collection-1470.png`: the current Collection (`home-7.html`), whose old Cards shelf is being removed.

Please push your answer as `design-collaboration/briefs/2026-12-25-quote-cards-chatgpt/` with a short note. John approves before anything is built.
