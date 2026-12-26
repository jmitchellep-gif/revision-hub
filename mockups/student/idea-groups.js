/* Key ideas for students with a target grade of 5 or below, in three groups (John, 26 Dec 2026: "Let's build this in").
   1 = know very well, 2 = worth a go, 3 = leave until last. This list is the one John approved: move an idea here by hand when he says so.
   Reasons and the rule that uses it: docs/plans/lower-target-ideas.md. The counts behind it: tools/student/plan-trial/groups.js. */
window.STUDENT_IDEA_GROUPS = (function () {
  'use strict';
  var LISTS = {
    '4SD0': [
      'S2 S4 S5 S8 S13 S15 S20 S22 S23 S28 S29 S30 S35 S40 S44 S51 S52 S55',
      'S3 S6 S7 S9 S14 S16 S18 S19 S24 S25 S26 S27 S31 S32 S33 S34 S37 S39 S42 S46 S48 S53 S56 S57 S58 S62 S63 S64 S65',
      'S1 S10 S11 S12 S17 S21 S36 S38 S41 S43 S45 S47 S49 S50 S59 S60 S61'
    ],
    '4PH1': [
      'S2 S4 S5 S8 S66 S69 S13 S15 S20 S22 S23 S28 S29 S30 S35 S36 S40 S77 S79 S51 S52 S55',
      'S3 S6 S7 S9 S12 S67 S14 S16 S18 S19 S70 S71 S24 S25 S26 S27 S73 S74 S31 S32 S33 S34 S75 S37 S38 S39 S76 S42 S44 S46 S78 S48 S53 S56 S57 S58 S59 S62 S63 S64 S65 S80 S81 S82',
      'S1 S10 S11 S68 S17 S21 S72 S41 S43 S45 S47 S49 S50 S60 S61'
    ]
  };
  var out = {};
  Object.keys(LISTS).forEach(function (route) { out[route] = {}; LISTS[route].forEach(function (l, i) { l.split(' ').forEach(function (s) { out[route][s] = i + 1; }); }); });
  return out;     // {'4SD0': {S2: 1, ...}, '4PH1': {...}}
})();
