/* Three background questions that wait for the short background step (sea, plane and granite house). On the preview only until John says yes.
   Loaded between v40/eight-questions.js and v40/eight.js. */
"use strict";
{
const pics = () => { const r = boardBg('Background radiation'); figBgIcons(r, [BGL.cosmic, BGL.medical, BGL.radon, BGL.food, BGL.rocks, BGL.nuclear], ''); };
const board = (q, a, why, hint) => ({kind:'board', q, a, why, hint, fig:pics});
const plane = () => board('The background count rate is much higher on a plane than on the ground. Why?', mcq(['There is less air above to absorb cosmic rays', 'The plane is further from the rocks on the ground', 'The plane engines give out ionising radiation', 'Radon gas rises and collects high in the air']),
  'The air absorbs most cosmic rays before they reach the ground. High up there is less air above, so more of them arrive.', 'Which background radiation comes from space?');
NEWQ.push(['GSN8', '7.10', 2, plane], ['GEN6', '7.10', 2, plane],
  ['GSN9', '7.10', 3, () => board('A GM tube on a boat far out at sea records fewer background counts than on land. Why?', mcq(['Water absorbs the radiation from the rocks', 'Water absorbs the cosmic rays from space', 'Salt in the water makes the GM tube less sensitive', 'Background radiation only comes from buildings']),
    'The rocks are under deep water, which absorbs their radiation. Cosmic rays still arrive from above.', 'What is under the boat, and what is above it?')]);
}
