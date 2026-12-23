/* answers typed on a picture, where the paper has the student write on it: part id -> picture and boxes.
   at: [left %, top %, width %, height %, what goes there, widest %] of the printed box (or the space by a dotted line),
   measured from the picture's pixels. The typing box covers it, growing with the answer up to widest % (30 if left out).
   ms: names put before bare scheme lines ("4 (1)"), so they can be matched to the boxes. */
window.COSMOS_ONFIG = {
  "IG-PH-1P-2411-Q4a": {fig: "IG-PH-1P-2411/Q4-fig1", at: [[1, 44, 11, 6, "Unit for activity", 30]]},
  "IG-PH-1P-2001-R-Q9ai": {fig: "IG-PH-1P-2001-R/Q9-fig1", at: [[75, 5.6, 16.8, 37.2, "Alpha particle, top number"], [75, 56.6, 16.8, 37.2, "Alpha particle, bottom number"]],
    ms: ["Alpha particle, top number", "Alpha particle, bottom number"]},
  "IG-PH-1P-2306-R-Q7aiii": {fig: "IG-PH-1P-2306-R/Q7aiii-fig1", at: [[2.8, 54.9, 12.2, 35.2, "Protactinium, bottom number"], [79.3, 7.8, 12.2, 35.7, "Beta particle, top number"], [79.3, 55.7, 12.2, 35.7, "Beta particle, bottom number"]]},
  "IG-PH-1P-2506-R-Q5b": {fig: "IG-PH-1P-2506-R/Q5b-fig1", at: [[43.2, 7.4, 10.1, 36.1, "Radon, top number"], [81.3, 7, 10.1, 36.5, "Alpha particle, top number"], [81.2, 56.5, 10.2, 36.5, "Alpha particle, bottom number"]]},
  "IG-PH-2P-2111-Q4ai": {fig: "IG-PH-2P-2111/Q4-fig1", at: [[79.3, 6.4, 12.7, 40.4, "Hydrogen, top number"], [79.3, 52.6, 12.7, 40.7, "Hydrogen, bottom number"]]}
};
