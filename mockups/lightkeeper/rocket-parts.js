/* The rocket's 15 parts and what earns each (John, 26 Dec 2026). One task builds one part, each the first time it is done.
   First steps show a student round the website; the rest are real revision. Launch needs all 15 parts and 15 lit stars.
   id   = the drawn part in rocket.html (its picture and place on the cutaway); never changes.
   key  = what the student did. Pages call LK_STUDENT.used(key) at that moment; saved work can also show it (student.js, story-live.js).
   place, go = where it is done: a place id from mockups/student/places.js, and the dashboard address after dashboard.html.
   #start/task/<key> opens the work itself (rocketTask in mockups/student/pages.js).
   The About page reads this list for "Your rocket"; rocket.html reads it for its task list and "Go to" buttons. */
window.LK_PARTS = [
  { n: 1,  key: 'profile', id: '10', task: 'Profile and target grade', d: 'Set up your profile and target grade', place: 'home', go: '#profile', word: 'your profile', group: 'First steps' },
  { n: 2,  key: 'rate1',   id: '7',  task: 'Rate one topic',            d: 'Rate every key idea in one topic for confidence', place: 'confidence', go: '#results/conf/1', word: 'Confidence', group: 'First steps' },
  { n: 3,  key: 'learn',   id: '8',  task: 'A Learn activity',          d: 'Finish a Learn activity in any topic', place: 'map', go: '#start/task/learn', word: 'the lesson', group: 'First steps' },
  { n: 4,  key: 'star',    id: '2',  task: 'Light your first star',     d: 'Light your first star, with a simulation check or a Star check', place: 'map', go: '#start/task/star', word: 'the quiz', group: 'First steps', fuel: true },
  { n: 5,  key: 'skill',   id: '1',  task: 'A core skill check',        d: 'Do your first core skill check', place: 'map', go: '#start/task/skill', word: 'the check', group: 'First steps' },
  { n: 6,  key: 'exam',    id: '3',  task: 'Mark an exam question',     d: 'Try an exam question and mark it', place: 'exams', go: '#start/task/exam', word: 'exam questions', group: 'First steps' },
  { n: 7,  key: 'flash',   id: '9',  task: 'A round of flashcards',     d: 'Finish a round of flashcards', place: 'resources', go: '#start/task/flash', word: 'the flashcards', group: 'First steps' },
  { n: 8,  key: 'blurt',   id: '13', task: 'Write what you remember',   d: 'Write what you remember about part of a topic, in Learn or from its mind map', place: 'resources', go: '#start/task/blurt', word: 'the topic notes', group: 'First steps' },
  { n: 9,  key: 'long',    id: '15', task: 'Mark a longer answer',      d: 'Mark an answer worth 5 marks or more against its mark scheme', place: 'exams', go: '#start/task/long', word: 'the long answers', group: 'Revision' },
  { n: 10, key: 'fix',     id: '12', task: 'Put a lost mark right',     d: 'Go back to a question you lost marks on and put it right', place: 'results', go: '#start/task/fix', word: 'your lost marks', group: 'Revision' },
  { n: 11, key: 'diag',    id: '14', task: 'A diagnostic test',         d: 'Finish a diagnostic test in any topic or the core skills', place: 'map', go: '#start/task/diag', word: 'the diagnostic test', group: 'Revision' },
  { n: 12, key: 'rateall', id: '4',  task: 'Rate every topic',          d: 'Rate every topic for confidence. “Topic not started” counts for a whole topic', place: 'confidence', go: '#results/conf/1', word: 'Confidence', group: 'Revision' },
  { n: 13, key: 'main',    id: '5',  task: 'A main-sequence star',      d: 'Score 9 or 10 on a Star check or simulation check', place: 'map', go: '#start/task/main', word: 'the quiz', group: 'Revision' },
  { n: 14, key: 'marks30', id: '6',  task: '30 exam marks',             d: 'Earn 30 marks on exam questions', place: 'exams', go: '#start/task/marks30', word: 'exam questions', group: 'Revision' },
  { n: 15, key: 'paper',   id: '11', task: 'Topic review or paper', d: 'Finish a topic review or a timed paper', place: 'exams', go: '#start/task/paper', word: 'the topic review', group: 'Revision' }
];

/* Any page calls LK_PART_DONE(key) when a task is done. It is kept in lk-used (read by student.js for the made-up students, also from the
   dashboard, where student.js isn't loaded) and passed to LK_STUDENT.used where that exists (signed in, the hub keeps it). */
window.LK_PART_DONE = function (key) {
  try { var a = JSON.parse(localStorage.getItem('lk-used') || '[]'); if (a.indexOf(key) < 0) { a.push(key); localStorage.setItem('lk-used', JSON.stringify(a)); } } catch (e) {}
  if (window.LK_STUDENT && LK_STUDENT.used) LK_STUDENT.used(key);
};
