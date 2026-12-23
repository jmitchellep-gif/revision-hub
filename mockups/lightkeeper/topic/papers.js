/* Papers (John, 23 Dec): whole released exam questions, 30 marks or more, sat against a timer, ending with marks,
   a percentage and an estimated grade. Questions from Paper 1P only, so every paper suits both 4PH1 and 4SD0;
   whole questions, leaving out only a part listed in skip; every part must be ready on the website (pictures checked, nothing drawn on paper); never an embargoed series; no question may answer or repeat another on the same paper.
   Small on purpose: other pages load it to list papers. marks is checked against the parts by the paper page. */
window.COSMOS_PAPERS = [
  {id: "RAD-1", topic: 7, slug: "radioactivity", name: "Radioactivity paper", marks: 32, url: "topic/radioactivity.html#paper", route: "both",
   qs: ["IG-PH-1P-2406-Q2", "IG-PH-1P-2206-Q5", "IG-PH-1P-2001-R-Q9", "IG-PH-1P-2411-Q4", "IG-PH-1P-2301-R-Q5"],
   // mix of marks matched to the topic's released questions (node tools/topic/paper-mix.js prints both)
   // left out, because each would repeat or answer another part or can't be marked fairly by typing: 2406 Q2(e) and 2301-R Q5(c)
   // repeat 2001-R Q9(b)(ii)'s half-life calculation; 2001-R Q9(b)(i) asks the half-life definition 2411 Q4(c)(i) asks;
   // 2411 Q4(c)(ii) gives a mark for lines drawn on the graph
   // 2411 Q4(a) asks the unit of activity that 2001-R Q9(b)(ii) prints; 2206 Q5(a) asks a source of background radiation, which 2411 Q4(b) credits
   skip: ["IG-PH-1P-2406-Q2e", "IG-PH-1P-2301-R-Q5c", "IG-PH-1P-2001-R-Q9bi", "IG-PH-1P-2411-Q4cii", "IG-PH-1P-2411-Q4a", "IG-PH-1P-2206-Q5a"]}
];
