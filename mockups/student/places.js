/* Where everything is on the student website, said once. Used by About (about.js, "Where everything is") and by the first-visit pop-up
   that goes with the rocket parts (John, 26 Dec: shown the first time only, and kept in About). Change the words here and both follow.
   go: the address on dashboard.html. From another page, put its path in front: '../student/dashboard.html' + go. */
window.COSMOS_PLACES = [
  { id: 'home', name: 'Home', go: '#home', what: 'A session that’s ready to start. You can change it.' },
  { id: 'map', name: 'Map', go: '#map', what: 'Every topic and key idea. Learn one, or take a quiz on it.' },
  { id: 'exams', name: 'Exams', go: '#exams', what: 'Your exam dates, questions by topic, tests and past papers.' },
  { id: 'resources', name: 'Resources', go: '#resources', what: 'Simulations, topic notes, flashcards and videos.' },
  { id: 'plan', name: 'Plan', go: '#plan', what: 'Your week, your exam dates, and a plan for your next test.' },
  { id: 'confidence', name: 'Confidence', go: '#results/conf', what: 'Rate how sure you feel about each key idea.' },
  { id: 'results', name: 'My results', go: '#results', what: 'Confidence, quizzes and exam questions, and your progress over time.' },
  { id: 'tools', name: 'Tools', act: 'tools', what: 'Calculator, equation sheet and specification, on any page.' }
];
