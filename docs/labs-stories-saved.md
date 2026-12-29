# The eight lab stories, saved

John, 24 Dec 2026: "The narratives we built in, we're going to save them, but for the moment, I think we just leave them out of the labs." Nothing here is deleted. The story button is switched off in the Radioactivity Lab preview, and every word, picture and moving scene is still in the files below.

| Story | Was opened from | Pictures in its comic strip | Moving scenes |
| --- | --- | --- | --- |
| The star with no empty space | Atom | 73, 74, 75, 76, 77, 78, 79, 80 | 3 |
| The Radium Girls | Decay | 7, 8, 9, 11, 13, 81, 82, 83, 84, 120 | 3 |
| Carbon dating | Half-life | 19, 20, 21, 85, 86, 87, 88, 89, 90 | 1 |
| Radiation in space | Penetration | 31, 91, 92, 93, 94, 95 | 3 |
| The Gamma Knife | Uses and dangers | 32, 96, 97, 98, 99, 121 | 3 |
| Chernobyl | Reactor | 39, 42, 43, 100, 101, 103, 104, 105, 117, 118, 119 | 4 |
| The gold collision | Fusion | 44, 45, 46, 49, 106, 107, 108 | 3 |
| The poisoned teapot | Uses and dangers | 109, 110, 111, 112, 113, 115, 116 | 2 |

The moving scenes use more of the pictures from 1 to 50. Pictures 109 to 121 were never drawn (`docs/IMAGES-TO-REPLACE.md`, "Radioactivity Lab"), so the teapot story has no pictures yet.

## Where everything is

- **Words, moving scenes and facts:** `mockups/lightkeeper/sims/radioactivity-lab.html`, from the comment "Beyond the spec. One extra per lab" to the end of `COMIC['uses:teapot']`. Each story's facts and sources are in the comments above it.
- **Pictures:** `mockups/lightkeeper/sims/radioactivity/img/`. File `j07.webp` is picture 7. Pictures 1 to 50, 65, 66 and 73 to 108 belong to the stories.
- **Switched off in the preview:** `const STORIES = false` in `radioactivity-lab-preview.html`. Change it to `true` and the button is back.
- **A full copy of John's version 39**, stories included, is kept in the project files, outside this website.

## A use for them

Claude's idea, not agreed: each story unlocks when its star is complete, and is read in the Collection.

## Forces Lab stories, hidden 29 Dec 2026

The Forces Lab's stories are hidden too, because 124 of their 125 pictures are not drawn yet (coordinator's call, 29 Dec; John to be told). Nothing is deleted. Words, moving scenes and facts are in `mockups/lightkeeper/sims/forces-lab.html` (`BEY`, `BEYL`, `COMIC`), and the pictures wanted are listed in `docs/IMAGES-TO-REPLACE.md`, "Forces Lab", "Story panels". To bring them back, set `STORIES = true` in that file, just above the button's `renderTop`.
