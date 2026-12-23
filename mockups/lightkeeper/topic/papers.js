/* Papers (John, 23 Dec): whole released exam questions, 30 marks or more, sat against a timer, ending with marks,
   a percentage and an estimated grade. Questions from Paper 1P only, so every paper suits both 4PH1 and 4SD0;
   whole questions, leaving out only a part listed in skip; every part must be ready on the website (pictures checked, nothing drawn on paper); never an embargoed series; no question may answer or repeat another on the same paper.
   Small on purpose: other pages load it to list papers. marks is checked against the parts by the paper page. */
window.COSMOS_PAPERS = [
  {id: "RAD-1", topic: 7, slug: "radioactivity", name: "Radioactivity paper", marks: 33, url: "topic/radioactivity.html#paper", route: "both",
   qs: ["IG-PH-1P-2206-Q2", "IG-PH-1P-1906-Q3", "IG-PH-1P-2506-Q9", "IG-PH-1P-2411-Q4", "IG-PH-1P-2101-R-Q10"],
   // left out, because each would answer another part or can't be marked fairly by typing: 2206 Q2(f) and 2506 Q9(c)(ii) ask for
   // or print the unit of activity, which 2411 Q4(a) asks for; 2101-R Q10(c) prints "72 kBq"; 2411 Q4(c)(ii) gives a mark for lines drawn on the graph
   skip: ["IG-PH-1P-2206-Q2f", "IG-PH-1P-2506-Q9cii", "IG-PH-1P-2101-R-Q10c", "IG-PH-1P-2411-Q4cii"]}
];
