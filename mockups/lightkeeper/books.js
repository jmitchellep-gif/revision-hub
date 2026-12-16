/* The bookshelf: 8 reward books, one per completed arm, in shelf order (easiest read first).
   Excerpts: this repository is public, so in-copyright extracts are NOT stored here. Each book
   records where its extract starts and ends; John pastes the full text into the live hub.
   cover: "placeholder" = Claude-made stand-in, to be replaced (see docs/IMAGES-TO-REPLACE.md). */
const BOOKS=[
 {t:"The Hitchhiker's Guide to the Galaxy",a:"Douglas Adams",cover:"hitchhikers-guide.png",
  where:"Chapter 18",from:"Another thing that got forgotten",to:"And the rest, after a sudden wet thud, was silence.",
  why:"A whale appears miles above a planet and has a few seconds to work out what it is. Funny, then oddly sad."},
 {t:"All Systems Red",a:"Martha Wells",cover:"all-systems-red.png",
  where:"Chapter 1, opening",from:"I could have become a mass murderer",to:"it had disappeared back down the tunnel.",
  why:"A security robot that would rather watch TV, until something bursts out of the ground."},
 {t:"The Martian",a:"Andy Weir",cover:"the-martian.png",edition:"Classroom Edition",
  where:"Chapter 1, Sol 6",from:"LOG ENTRY: SOL 6",to:"What do you know? I'm in command.",
  why:"Stranded alone on Mars, with nothing but science and a sense of humour."},
 {t:"We Are Legion (We Are Bob)",a:"Dennis E. Taylor",cover:"we-are-legion.png",placeholder:true,
  where:"Chapter 2, \"Bob Version 2.0\"",from:"You, Bob, are what most people would call an Artificial Intelligence",to:"I had been—Bob had been—discarded.",
  why:"A man wakes up as a computer program, a century after he died."},
 {t:"Ender's Game",a:"Orson Scott Card",cover:"enders-game.png",
  where:"Chapter 13, \"Valentine\"",from:"It goes deeper than that.",to:"You should be.",
  why:"A boy genius, trained for a war, tells his sister what winning is doing to him."},
 {t:"Harry Potter and the Methods of Rationality",a:"Eliezer Yudkowsky",cover:"hpmor.png",placeholder:true,
  where:"Chapter 45, \"Humanism, Pt 3\"",from:"And Harry's eyes stared directly at that which lay beneath the tattered cloak",to:"The tattered cloak lay empty within the cage.",
  url:"https://hpmor.com/chapter/45",
  why:"Harry faces a Dementor armed with science, and the stars. Free to read online."},
 {t:"Prelude to Foundation",a:"Isaac Asimov",cover:"foundation.png",
  where:"End of chapter 3",from:"Finally the Emperor said, \"You don't look like a mathematician.\"",to:"with calculable probabilities.",
  why:"A young mathematician tells the Emperor of the Galaxy that the future can be predicted. Almost."},
 {t:"Northern Lights",a:"Philip Pullman",cover:"northern-lights.png",placeholder:true,
  where:"Chapter 18, \"Fog and Ice\" (the balloon flight)",from:"How long do witches live, Serafina Pekkala?",to:"I am a witch. He is a human.",
  why:"Flying north under the stars, a witch queen tells Lyra what it costs to live for centuries."},
];
/* Reserve (for swaps or the chemistry and biology galaxies): Skyward, Rendezvous with Rama, Foundation,
   Illuminae, Binti, The Long Way to a Small Angry Planet, Contact, The Martian Chronicles, Dune,
   Frankenstein, From the Earth to the Moon, The War of the Worlds
   (public domain: Book 1 ch 5 Heat-Ray scene, "Suddenly there was a flash of light" to
   "left the night about me suddenly dark and unfamiliar."; full text at gutenberg.org/ebooks/36). */
