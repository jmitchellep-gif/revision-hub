/* Questions for the S4 Exam technique skill points, and the three core skill stars built from them (K11, K12, K15).
   Same shape as checks-s1.js: COSMOS_CHECK[point].T[name](r) -> one skills.js item, COSMOS_CHECK.STARS[K].items(r, mix).
   Command word meanings follow Pearson's list (4PH1 specification, Issue 4, Appendix 5). The slips taught come from the
   examiner reports (docs/skill-ladders.md, topics 11, 12 and 15), in our own words. Every student answer shown is made up.
   Physics contexts are from Paper 1P (no physics-only points), so 4PH1 and 4SD0 students get the same questions.
   Wrong options are full answers with one real fault, so neither the longest nor the shortest option is a guide, in a
   star or within one kind of question (test-skills.js checks both). Each star has at least 5 easy, 5 middle and 4 hard
   kinds, so every target grade's mix can be met with one question of each kind. An exam question shown with an answer
   to judge sits in a card beside the choices. */
(function () {
  'use strict';
  const C = window.COSMOS_CHECK;
  const { pick, choice, shuffle, esc } = C.lib;

  const keep = t => esc(t).replace(/\S+(?: [+−×÷=] \S+)+/g, m => '<span class="eqn">' + m + '</span>').replace(/(\d) (?=[A-Za-zΩ°])/g, '$1\u00a0');   // an equation never breaks, and a value never parts from its unit
  /** the exam question (and a student's answer, a mark scheme) shown beside the choices */
  const card = parts => '<div class="qcard">' + parts.map(([h, t, cls]) => '<div class="qc' + (cls ? ' ' + cls : '') + '"><p class="qh">' + esc(h) + '</p>' +
    (Array.isArray(t) ? '<ul>' + t.map(x => '<li>' + (Array.isArray(x) ? '<b>' + esc(x[0]) + '</b><span>' + keep(x[1]) + '</span>' : keep(x)) + '</li>').join('') + '</ul>' : '<p>' + keep(t) + '</p>') + '</div>').join('') + '</div>';
  const Q = (t, m) => ['Exam question' + (m ? ' (' + m + (m === 1 ? ' mark)' : ' marks)') : ''), t];
  const A = t => ['Student answer', t, 'ans'];
  const MS = list => ['Mark scheme', list, 'ms'];
  /** a choice question from a list: [stem, [[right], [wrong, why], ...], card parts?] */
  const from = (r, id, list, group) => {
    const e = pick(r, list), [stem, opts] = e, parts = Array.isArray(e[2]) ? e[2] : null, tag = typeof e[2] === 'string' ? e[2] : e[3], it = choice(r, id, stem, opts, '');   // tag: the fact it asks, so a check asks each fact once
    const nums = it.opts.every(o => /^\d+$/.test(o.t));   // bare numbers (marks, ideas): one row of buttons; words stay a list
    return Object.assign(it, { key: id + stem + (parts ? JSON.stringify(parts[0]) : '') }, tag || group ? { group: tag || group } : {}, parts ? { fig: card(parts), fbUnder: parts.length === 1 } : {}, nums ? { row: true, nums: true, texts: false } : {});
  };
  /** put the buttons in number order (0, 1, 2 marks), keeping each option's place in the template's list */
  const inOrder = it => { it.opts.sort((a, b) => parseInt(a.t) - parseInt(b.t)).forEach((o, i) => { o.k = 'ABCD'[i]; }); it.answer = it.opts.find(o => o.n === 0).k; return it; };
  /** "How many marks?" offering only the marks the question has: [question, mark scheme, student answer, marks scored, why for each wrong mark] */
  const marks = (r, id, list, stem) => {
    const [q, ms, ans, got, why, tag] = pick(r, list), max = ms.length, w = n => String(n);   // bare numbers, so no label is longer than another
    const opts = [[w(got)]].concat([...Array(max + 1).keys()].filter(n => n !== got).map(n => [w(n), why[n]]));
    return Object.assign(inOrder(choice(r, id, stem || 'How many marks does this answer score?', opts, '')), { key: id + q, row: true, nums: true, texts: false, fig: card([Q(q, max), MS(ms), A(ans)]) }, tag ? { group: tag } : {});
  };
  /** a count from 0 to 3 about an answer in a card: [question, marks, student answer, the count, why] */
  const count = (r, id, list, stem) => {
    const [q, m, ans, n, why, tag] = pick(r, list);
    const opts = [[String(n)]].concat([0, 1, 2, 3].filter(x => x !== n).map(x => [String(x), why]));
    return Object.assign(inOrder(choice(r, id, stem, opts, '')), { key: id + q + ans, row: true, nums: true, texts: false, fig: card([Q(q, m), A(ans)]) }, tag ? { group: tag } : {});
  };

  /* ================= K11 Command words ================= */
  C['S4.1'] = {
    id: 'S4.1', name: 'State, calculate, draw and plot', point: 'S4.1',
    T: {
      means(r) { return from(r, 'S4.1-means', [
        ['Which command word asks for an approximate value?', [['Estimate'], ['Calculate', 'Calculate wants an exact answer, with working'], ['Determine', 'Determine wants a value worked out from what you are given'], ['Identify', 'Identify asks you to pick information from what you are given']], 'cw-est'],
        ['Which command word asks you to pick information from a table or diagram?', [['Identify'], ['Estimate', 'Estimate asks for an approximate value'], ['Calculate', 'Calculate wants a numerical answer, with working'], ['Complete', 'Complete asks you to fill in a table or diagram']], 'cw-id'],
        ['Which command word wants a numerical answer with the working shown?', [['Calculate'], ['Identify', 'Identify asks you to pick information from what you are given'], ['Estimate', 'Estimate asks for an approximate value'], ['Complete', 'Complete asks you to fill in a table or diagram']], 'cw-calc'],
        ['Which command word wants a freehand graph with labelled axes and no scale?', [['Sketch'], ['Plot', 'Plot means marking points from data, then a line of best fit'], ['Draw', 'Draw means a diagram, with a ruler or freehand'], ['Complete', 'Complete means filling in a table or diagram you are given']], 'cw-sketch'],
        ['Give, State and Name: what do they all ask for?', [['A fact that you recall'], ['A reason for it', 'That is Explain or Give a reason'], ['A value worked out', 'That is Calculate'], ['An account of what happens', 'That is Describe']], 'cw-state'],
        ['Which command word asks you to write names on a diagram you are given?', [['Label'], ['Plot', 'Plot means marking points on a grid'], ['Sketch', 'Sketch asks for a freehand drawing'], ['Draw', 'Draw asks you to make a diagram of your own']]]
      ]); },
      wants(r) { return from(r, 'S4.1-wants', [
        ['What does this question ask for?', [['A fact you recall, with no reason'], ['A reason for what happens', 'Name asks for a fact: no reason is needed'], ['A value worked out, with the working shown', 'Name asks for a fact, not a value'], ['A judgement from the evidence', 'Name asks for a fact']], [Q('Name the particle that orbits the nucleus.', 1)], 'cw-state'],
        ['What does this question ask for?', [['A value worked out, with working'], ['A fact you recall, with no reason given', 'Calculate asks for a value, worked out'], ['A rough value from a quick estimate', 'That is Estimate: Calculate wants the value itself'], ['A reason for the size of the current', 'Calculate asks for a value, not a reason']], [Q('Calculate the current in the resistor.', 2)], 'cw-calc'],
        ['What does this question ask for?', [['A freehand line on labelled axes'], ['Points plotted to a scale, then a line', 'That is Plot'], ['A ruled diagram of the circuit used', 'Sketch here asks for a graph'], ['A value read from the graph', 'Sketch asks for a drawing, not a value']], [Q('Sketch a graph of current against voltage for a resistor.', 2)], 'cw-sketch'],
        ['What does this question ask for?', [['A reading picked out from the table'], ['A reason why the reading is wrong', 'Identify asks you to pick it out, not explain it'], ['A new value worked out from the data', 'Identify picks out what is already there'], ['A fact recalled from the course', 'The answer comes from the table']], [Q('Identify the anomalous reading in the table.', 1)], 'cw-id']
      ]); },
      plot(r) { return from(r, 'S4.1-plot', [
        ['The question says "Plot a graph". What must your graph have?', [['Points marked from the data and a line of best fit'], ['A freehand line and labelled axes, with no points', 'That is a sketch'], ['Points marked from the data, joined dot to dot', 'Plot means a line of best fit, not dot to dot'], ['A ruled line from the origin to the last point', 'Mark every point, then draw the best fit line']], 'cw-plot'],
        ['The question says "Sketch a graph". What must your graph have?', [['A line and labelled axes, with no scale'], ['Points plotted on a scale, with a best fit line', 'That is Plot'], ['A ruled line that goes through the origin', 'A sketch is freehand, and may not go through the origin'], ['A scale on each axis, and no labels', 'A sketch needs labels, not a scale']], 'cw-sketch'],
        ['Which command word needs a scale on the axes, if one is not printed?', [['Plot'], ['Sketch', 'The axes of a sketch are not scaled'], ['Draw', 'Draw is for a diagram: Plot needs the scale'], ['Complete', 'Complete fills in what is given']], 'cw-plot'],
        ['"Draw a ray diagram." Which answer suits it?', [['Rays drawn with a ruler, with arrows on them'], ['A freehand sketch of the rays, with no arrows', 'Use a ruler for rays, and show their direction'], ['A sentence saying where the rays go', 'Draw asks for a diagram'], ['A table of the angles of each ray', 'Draw asks for a diagram']]]
      ]); },
      calc(r) { return from(r, 'S4.1-calc', [
        ['A student writes only "4 m/s" and it is right. How many marks?', [['Full marks'], ['No marks without working', 'A right answer gets full marks, but working can save marks when it is wrong'], ['Half the marks', 'A right answer gets full marks'], ['Full marks, but only with a sentence', 'A value and its unit are enough']], [Q('Calculate the speed of the trolley.', 3)], 'cw-calc'],
        ['What should you write?', [['The equation, the numbers put in, then the answer'], ['Only the answer and its unit, to save time', 'If the answer is wrong, the working can still earn marks'], ['A sentence about the energy, then the answer', 'Calculate wants working and a value, not a sentence'], ['The equation and the answer, but no numbers', 'Show the numbers put in: they earn marks']], [Q('Calculate the energy transferred by the kettle.', 3)], 'cw-calc'],
        ['What must your answer include?', [['A value worked out from the graph'], ['A word to describe the slope, such as steep', 'Determine needs a quantity worked out from what you are given'], ['A sketch of the graph with the slope marked', 'The graph is given: work out a value from it'], ['The equation for gradient, with no numbers', 'Determine needs the value itself']], [Q('Determine the gradient of the line.', 2)]],
        ['What should your answer be?', [['A rough value, from a simple working'], ['An exact value to 3 significant figures', 'Estimate asks for an approximate value'], ['A sentence saying it is big or small', 'Estimate still needs a value'], ['A value read from one point on the line', 'The area needs a working, such as counting squares']], [Q('Estimate the area under the graph.', 2)], 'cw-est']
      ]); },
      show(r) { return from(r, 'S4.1-show', [
        ['Which answer gets full marks?', [['12 ÷ 25 = 0.48 A'], ['0.5 A', 'Show the working, and a value to more figures than 0.5'], ['0.48 A', 'Show the working that gives it'], ['I = V ÷ R so it is about 0.5 A', 'Put the numbers in, and end on a value with more figures']], [Q('A 12 V supply is across a 25 Ω resistor. Show that the current is about 0.5 A.', 2)]],
        ['Which answer gets full marks?', [['2.1 × 10 = 21 N'], ['20 N', 'Show the working, and a value with more figures'], ['About 20 N', 'Show the working that gives it'], ['W = m × g, so it is about 20 N', 'Put the numbers in, and end on a value with more figures']], [Q('A 2.1 kg bag is lifted. Show that its weight is about 20 N.', 2)]],
        ['Which answer gets full marks?', [['0.5 × 2 × 6² = 36 J'], ['40 J', 'Show the working, and a value with more figures'], ['About 40 J', 'Show the working that gives it'], ['KE = ½ × m × v², so 40 J', 'Put the numbers in, and end on a value with more figures']], [Q('A 2 kg trolley moves at 6 m/s. Show that its kinetic energy is about 40 J.', 2)]],
        ['What does a "Show that" answer end with?', [['A value to more figures than the one given'], ['The value given in the question, copied out', 'Show it is true, with working and a value to more figures'], ['A sentence saying that the value is right', 'The marks are for the working and a value with more figures'], ['The value given, rounded to 1 figure', 'Rounding back to the given value hides the check']]]
      ]); }
    }
  };
  C['S4.2'] = {
    id: 'S4.2', name: 'Describe or explain', point: 'S4.2',
    T: {
      which(r) { return from(r, 'S4.2-which', [
        ['Which question needs a reason in the answer?', [['Explain why the kettle switches off.'], ['Describe how the kettle is used.', 'Describe asks for an account, with no reason needed'], ['State the power of the kettle.', 'State asks you to recall a fact'], ['Describe what the kettle does.', 'Describe asks for an account, with no reason needed']]],
        ['Which question asks what happens, without asking why?', [['Describe how the reading changes.'], ['Explain why the reading changes.', 'Explain asks for the reason'], ['Give a reason for the change.', 'That asks for the reason'], ['Justify your answer about it.', 'Justify asks for evidence that supports an answer']]],
        ['What does an "Explain" answer need that a "Describe" answer does not?', [['A reason'], ['A number', 'Numbers can help, but a reason is what Explain needs'], ['A diagram', 'A diagram can help, but a reason is what Explain needs'], ['A unit', 'A unit belongs with a value, not a reason']]],
        ['"Describe the motion of the car." What should the answer give?', [['What the car does, in order'], ['Why the car moves as it does', 'That is Explain'], ['The forces on the car and why', 'That is Explain'], ['The equation for the speed', 'Describe asks for an account, not an equation']]]
      ]); },
      answer(r) { return from(r, 'S4.2-answer', [
        ['Which answer explains?', [['The air resistance grows until it equals the weight'], ['The skydiver speeds up, then moves at a steady speed', 'This describes what happens, not why'], ['It reaches terminal velocity after a few seconds', 'This names what happens, not why'], ['The speed rises quickly, then stays the same', 'This describes the change, not why']], [Q('Explain why a skydiver reaches a steady speed.', 2)], 'skydiver'],
        ['Which answer explains?', [['The resistance is bigger, so the current is smaller'], ['The current goes down as the wire gets longer', 'This describes the pattern, not why'], ['The ammeter reading falls each time the wire is made longer', 'This describes the change, not why'], ['A longer wire gives a smaller current reading', 'This describes the pattern, not why']], [Q('A longer wire is used. Explain why the current falls.', 2)], 'resist-current'],
        ['Which answer describes?', [['It rises quickly, then more slowly, then levels off'], ['It rises because the water gains thermal energy', 'This gives a reason, so it explains'], ['It stops rising because the heater has been switched off', 'This gives a reason, so it explains'], ['It levels off because energy goes to the room', 'This gives a reason, so it explains']], [Q('Describe how the temperature of the water changes.', 2)]],
        ['Which answer explains?', [['Its unstable nuclei decay, so fewer are left'], ['The activity halves every few hours', 'This describes the change, not why'], ['It falls quickly at first, and then more and more slowly', 'This describes the change, not why'], ['The count rate goes down as time goes by', 'This describes the change, not why']], [Q('Explain why the activity of a radioactive source falls.', 2)]],
        ['Which answer describes?', [['It speeds up, then slows down, then stops'], ['It slows down because friction acts against it', 'This gives a reason, so it explains'], ['It speeds up because the force is unbalanced', 'This gives a reason, so it explains'], ['It stops as the resultant force is backwards', 'This gives a reason, so it explains']], [Q('Describe the motion of the trolley.', 2)]]
      ]); },
      both(r) { return from(r, 'S4.2-both', [
        ['Which answer describes and explains?', [['It rises, then levels off, as air resistance grows to equal her weight'], ['It increases at first, then it becomes steady after a while', 'This describes, but gives no reason'], ['The air resistance grows until it equals her weight, so the forces balance', 'This explains, but never says what the speed does'], ['It increases, because her weight is bigger than the air resistance', 'This only covers the start: the speed levels off too']], [Q('Describe and explain how the speed of a skydiver changes after she jumps.', 3)], 'skydiver'],
        ['Which answer describes and explains?', [['It decreases, because I = V ÷ R and V stays the same'], ['The current decreases and the ammeter reading falls', 'This describes, but gives no reason'], ['Resistance opposes the current, and the supply voltage is fixed', 'This gives reasons, but never says what the current does'], ['It increases, because there is more resistance', 'More resistance gives a smaller current']], [Q('The resistance is increased. Describe and explain what happens to the current.', 2)], 'resist-current'],
        ['Which answer describes and explains?', [['It rises, as energy is conducted along the metal'], ['It rises slowly until the handle is hot', 'This describes, but gives no reason'], ['Metal is a good thermal conductor, so energy passes along it to the handle', 'This explains, but never says what the temperature does'], ['It stays the same, as metal is a thermal insulator', 'Metal is a good thermal conductor']], [Q('A metal spoon is put in hot tea. Describe and explain what happens to the temperature of its handle.', 2)]],
        ['Which answer describes and explains?', [['It slows down and stops, as friction acts against its motion'], ['It slows down gradually and then it comes to a stop', 'This describes, but gives no reason'], ['Friction acts against its motion', 'This explains, but never says what the trolley does'], ['It keeps going at a steady speed, as nothing pushes it', 'Friction slows it down']], [Q('A trolley is pushed and let go on a carpet. Describe and explain its motion.', 2)]]
      ]); },
      missing(r) { return from(r, 'S4.2-missing', [
        ['This answer scored 1 of 2 marks. What is missing?', [['The same force acts, so the pressure is bigger'], ['The pressure is bigger under the point', 'That repeats the question'], ['The nail is sharp and made of steel', 'That does not explain the pressure'], ['The nail is pushed into the wood using a hammer', 'That does not explain the pressure']],
          [Q('Explain why the pressure under a pointed nail is higher than under a flat one.', 2), A('The point has a smaller area.')]],
        ['This answer scored 1 of 2 marks. What is missing?', [['So the braking force is smaller'], ['So the stopping distance is longer', 'That repeats the question'], ['The road is covered in ice', 'The question already says that'], ['Ice is water that has frozen', 'True, but it does not explain the distance']],
          [Q('Explain why a car takes further to stop on an icy road.', 2), A('There is less friction.')]],
        ['This answer scored 1 of 2 marks. What is missing?', [['So the current in the circuit is smaller'], ['The second bulb is the same type as the first bulb', 'That does not explain the brightness'], ['The bulbs are now dimmer than before', 'That repeats the question'], ['So each bulb uses up some current', 'Current is not used up']],
          [Q('A second bulb is added in series. Explain why the bulbs are dimmer.', 2), A('The total resistance is bigger.')], 'resist-current'],
        ['This answer scored 1 of 2 marks. What is missing?', [['It is now bigger than her weight'], ['She slows down when the parachute opens', 'That repeats the question'], ['It acts upwards on her', 'True, but it does not explain the slowing'], ['The parachute is made of nylon', 'That does not explain the slowing']],
          [Q('Explain why a skydiver slows down when her parachute opens.', 2), A('The air resistance increases.')]]
      ]); }
    }
  };
  C['S4.3'] = {
    id: 'S4.3', name: 'Suggest, justify, evaluate', point: 'S4.3',
    T: {
      means(r) { return from(r, 'S4.3-means', [
        ['Which command word asks for an expected result?', [['Predict'], ['Justify', 'Justify asks for evidence that supports an answer'], ['Deduce', 'Deduce asks for a conclusion from the information given'], ['Evaluate', 'Evaluate asks for a judgement from strengths and weaknesses']], 'cw-predict'],
        ['Which command word asks for evidence that supports an answer?', [['Justify'], ['Predict', 'Predict asks for an expected result'], ['Design', 'Design asks you to plan a method'], ['Suggest', 'Suggest asks you to use your physics in a new situation']], 'cw-justify'],
        ['Which command word asks you to plan a method?', [['Design'], ['Discuss', 'Discuss asks you to explore every side of an issue'], ['Deduce', 'Deduce asks for a conclusion from the information given'], ['Predict', 'Predict asks for an expected result']]],
        ['Which command word asks for a conclusion from the information given?', [['Deduce'], ['Predict', 'Predict asks for an expected result'], ['Design', 'Design asks you to plan a method'], ['Suggest', 'Suggest asks you to use your physics in a new situation']], 'cw-deduce'],
        ['What must an "Evaluate" answer end with?', [['A judgement backed by the evidence'], ['A summary of the method used', 'Evaluate needs a judgement at the end'], ['A list of the advantages of the method', 'Weigh strengths and weaknesses, then judge'], ['The data copied out in a neat table', 'Use the data to reach a judgement']], 'cw-eval'],
        ['What does "Suggest" ask you to do?', [['Use your physics in a new situation'], ['Recall a fact from the course word for word', 'That is State'], ['Copy a value from the table you are given', 'That is Identify'], ['Give the result you expect to see', 'That is Predict']], 'cw-suggest']
      ]); },
      wants(r) { return from(r, 'S4.3-wants', [
        ['What does this question ask for?', [['The result you expect, from what you know'], ['A plan of how to measure the current', 'That is Design'], ['Evidence for an answer you are given', 'That is Justify'], ['A judgement from strengths and weaknesses', 'That is Evaluate']], [Q('Predict the reading on the ammeter when a second cell is added.', 1)], 'cw-predict'],
        ['What does this question ask for?', [['Your physics, used in a new situation'], ['A fact recalled from the course, word for word', 'That is State'], ['The result you expect to see next time', 'That is Predict'], ['A plan of how to repeat the experiment', 'That is Design']], [Q('Suggest why the readings were higher than expected.', 2)], 'cw-suggest'],
        ['What does this question ask for?', [['Evidence for the choice you made'], ['A plan of how to test the resistor', 'That is Design'], ['The result you expect to see', 'That is Predict'], ['A description of what any resistor does', 'Justify needs evidence for your choice']], [Q('Justify your choice of resistor.', 2)], 'cw-justify'],
        ['What does this question ask for?', [['A conclusion from the information given'], ['A rough value from a quick estimate', 'That is Estimate'], ['A fact recalled from the course', 'The answer comes from the graph'], ['A plan of how to find the mass', 'That is Design']], [Q('Deduce the mass of the trolley from the graph.', 2)], 'cw-deduce']
      ]); },
      follow(r) { return from(r, 'S4.3-follow', [
        ['Which answer uses ideas about forces?', [['The friction is smaller, so it decelerates less'], ['The ice is smoother, so the puck goes further', 'That gives no idea about forces'], ['It keeps much more of its kinetic energy as it slides on the ice', 'That uses energy, not forces'], ['The ice is slippery and the carpet is rough', 'That gives no idea about forces']], [Q('A puck slides further on ice than on carpet. Use ideas about forces to explain why.', 2)]],
        ['Which answer uses the data?', [['From 1 kg to 2 kg the acceleration halves, from 4 to 2 m/s²'], ['A bigger mass makes the trolley accelerate less', 'That uses no values from the data'], ['Mass and acceleration are linked by F = m × a', 'The data must be used, not only the equation'], ['The heavier trolley is slower than the lighter one', 'That uses no values from the data']], [Q('Force 4 N: a 1 kg trolley accelerates at 4 m/s², a 2 kg trolley at 2 m/s². Use the data to describe how mass affects acceleration.', 2)]],
        ['Which answer uses ideas about particles?', [['Faster particles hit the walls more often'], ['The gas is heated, so its temperature and its pressure both go up', 'That gives no idea about particles'], ['The pressure goes up when the temperature goes up', 'That gives no idea about particles'], ['The container is sealed, so the gas cannot escape', 'That gives no idea about particles']], [Q('Use ideas about particles to explain why heating a sealed gas raises its pressure.', 2)]],
        ['Which answer uses ideas about energy?', [['Its gravitational store falls and its kinetic store rises'], ['It speeds up because its weight pulls it down', 'That uses forces, not energy'], ['The slope makes the ball go faster and faster', 'That gives no idea about energy'], ['Gravity acts on the ball all the way down', 'That uses forces, not energy']], [Q('A ball rolls down a slope. Use ideas about energy to explain why it speeds up.', 2)]]
      ]); },
      judge(r) { return from(r, 'S4.3-judge', [
        ['Which point would get a mark?', [['A light gate removes the reaction time'], ['The light gate is better, so it should be used', 'That gives no reason'], ['A light gate costs more money than a stopwatch', 'Cost is not physics: give a reason about the measurement'], ['A stopwatch is easier for students to use', 'Too vague: say what it does to the measurement']], [Q('Discuss whether a stopwatch or a light gate gives a better time for a falling ball.', 3)]],
        ['Which point would get a mark?', [['The repeats agree closely, so they are precise'], ['The results look good, so the method works', 'Too vague: say what in the data shows it'], ['The student was careful with every reading', 'Care is not evidence: point to the data'], ['The method uses a stopwatch, which is accurate', 'Say what the readings show, not the apparatus']], [Q('Evaluate the student\'s results. Repeats: 4.1 s, 4.2 s, 4.1 s.', 3)], 'cw-eval'],
        ['What does a "Discuss" answer need?', [['Points on more than one side, with reasons'], ['One point, made in as much detail as you can', 'Discuss explores more than one side of the issue'], ['A list of facts about the topic, with no reasons', 'Each point needs its reason'], ['Only the advantages, as there is no time', 'Discuss explores more than one side of the issue']]],
        ['Which answer is a justification?', [['The line is straight and goes through the origin'], ['I think the student is right about the graph', 'An opinion is not evidence'], ['Force and extension are always proportional', 'Use the evidence in front of you'], ['The student did the experiment very carefully', 'Point to the evidence in the graph']], [Q('A student says force and extension are proportional. Justify this from the graph.', 2)], 'cw-justify']
      ]); },
      comment(r) { return from(r, 'S4.3-comment', [
        ['Which answer comments on the conclusion?', [['The times are the same within the repeats, so the data does not support it'], ['The student is wrong, because all objects fall at the same rate', 'That uses no data: comment from the times'], ['The heavy ball took 0.63 s, so it is the faster ball', 'The light ball took 0.63 s too'], ['More repeats are needed before any conclusion is made', 'Say what the data shows first']],
          [Q('A student says a heavier ball falls faster. Light ball: 0.64 s, 0.63 s. Heavy ball: 0.63 s, 0.64 s. Comment on the conclusion.', 2)]],
        ['Which answer comments on the conclusion?', [['It holds up to 3 N, at 2 cm per newton, but not at 4 N'], ['The extension goes up each time, so it is proportional', 'Going up is not the same as proportional'], ['Springs always do this, so the student is right', 'Use the data, not a rule'], ['The 9 cm is a mistake, so it should be left out', 'With no repeat it can\'t be called a mistake: look at where the pattern stops']],
          [Q('A student says extension is proportional to force. Force: 1, 2, 3, 4 N. Extension: 2, 4, 6, 9 cm. Comment on the conclusion.', 2)]],
        ['Which answer comments on the conclusion?', [['It helps up to 2 cm, but 3 cm is no warmer than 2 cm'], ['It is true, as all the insulated cans are warmer than the bare one', 'True up to 2 cm, but not "always"'], ['Insulation reduces energy transfer, so the student is right', 'Use the data: it stops helping after 2 cm'], ['The student should repeat it to be sure of each reading', 'Say what the data shows first']],
          [Q('A student says more insulation always keeps water warmer. After 10 min: none 40 °C, 1 cm 52 °C, 2 cm 55 °C, 3 cm 55 °C. Comment on the conclusion.', 2)]],
        ['Which answer comments on the conclusion?', [['It is supported: doubling the voltage doubles the current'], ['It is supported, as the current goes up when the voltage goes up', 'Going up is not proportional: show that it doubles'], ['It is right, because V = I × R', 'Use the data, not the equation'], ['It is wrong, as 0.2 is not the same as 1', 'Proportional means the ratio stays the same, not equal values']],
          [Q('A student says current is proportional to voltage. Voltage: 1, 2, 3 V. Current: 0.2, 0.4, 0.6 A. Comment on the conclusion.', 2)]]
      ]); }
    }
  };

  /* ================= K12 Explanations and extended answers ================= */
  C['S4.4'] = {
    id: 'S4.4', name: 'One linked idea per mark', point: 'S4.4',
    T: {
      ideas(r) {
        const m = pick(r, [2, 3, 4]), opts = [[String(m)]].concat([1, 2, 3, 4, 6].filter(x => x !== m).slice(0, 3).map(x => [String(x), x < m ? 'Fewer ideas than marks can\'t earn every mark' : 'Use the marks as a guide: one idea per mark']));
        return Object.assign(inOrder(choice(r, 'S4.4-ideas', 'An "Explain" question is worth ' + m + ' marks. How many linked ideas should you give?', opts, '')), { key: 'S4.4-ideas' + m, row: true, nums: true, texts: false });
      },
      reason(r) { return from(r, 'S4.4-reason', [
        ['Which answer gives a reason?', [['There is less friction, so the braking distance is longer'], ['The road is wet, so the car stops further on', 'It only repeats the question'], ['Wet roads are more dangerous for drivers', 'True, but it does not say why the car takes further to stop'], ['The stopping distance is longer in the rain', 'It only repeats the question']], [Q('Explain why a car\'s stopping distance is longer on a wet road.', 2)], 'stopping'],
        ['Which answer gives a reason?', [['Ice is less dense than water'], ['The ice stays on the top of the water', 'That says what happens, not why'], ['Ice is a solid and water is a liquid', 'True, but it is not why ice floats'], ['The ice floats because it is ice', 'That gives no reason']], [Q('Explain why ice floats on water.', 1)], 'density'],
        ['Which answer gives a reason?', [['Its mass is bigger, and a = F ÷ m'], ['The heavier trolley accelerates less', 'It only repeats the question'], ['Heavy trolleys are slower than light ones', 'That says what happens, not why'], ['The force is the same on both trolleys', 'The question says that already']], [Q('The same force acts on two trolleys. Explain why the heavier one accelerates less.', 2)], 'trolley-mass'],
        ['Which answer gives a reason?', [['It wastes less energy, so it needs less power'], ['It costs less to run than the filament lamp', 'It only repeats the question'], ['LED lamps are newer and they last longer', 'That is not why it costs less to run'], ['It gives the same light as the filament lamp', 'The question says that already']], [Q('Explain why an LED lamp costs less to run than a filament lamp that is as bright.', 2)], 'led']
      ]); },
      linked(r) { return from(r, 'S4.4-linked', [
        ['Which answer links its ideas?', [['The fields interact, so there is a force on the wire'], ['The current is switched on, so the wire moves', 'It only repeats the question'], ['There is a current in the wire and a magnet near it', 'Two facts with no link between them'], ['Motors use magnets and a current to make things move', 'No link between the ideas']], [Q('A wire is between the poles of a magnet. Explain why it moves when a current flows.', 2)], 'motor'],
        ['Which answer links its ideas?', [['Air resistance is now bigger than weight, so she slows'], ['The parachute opens, so the skydiver slows down', 'It only repeats the question'], ['The parachute is big. The skydiver is heavy.', 'Two facts with no link between them'], ['There is air resistance on her and there is her weight', 'Two facts with no link between them']], [Q('Explain why opening a parachute slows a skydiver down.', 2)]],
        ['Which answer links its ideas?', [['The resistance is larger, so the current is smaller'], ['The wire is longer, so the reading is smaller', 'It only repeats the question'], ['The wire is longer. The current is smaller.', 'Two facts with no link between them'], ['A longer wire has a resistance and also a current in it', 'No link between the ideas']], [Q('Explain why a longer wire gives a smaller current.', 2)], 'bulbs'],
        ['Which word links two ideas into an explanation?', [['so'], ['also', 'Also adds a fact, but gives no reason'], ['and', 'And joins facts, but gives no reason'], ['then', 'Then gives an order, not a reason']]],
        ['Which answer links its ideas?', [['Her reaction time is longer, so the car goes further before braking'], ['The driver is tired, so the car takes longer to stop', 'It only repeats the question'], ['She is tired. Her reactions are slower. The car stops later.', 'Three facts with no link between them'], ['Tired drivers are slow and so the car is slow', 'The car is not slower: it travels further before braking']], [Q('Explain why a tired driver has a longer stopping distance.', 2)], 'driver']
      ]); },
      count(r) { return count(r, 'S4.4-count', [
        ['Explain why the gas pressure rises when the gas is heated.', 3, 'The particles move faster, so they hit the walls more often.', 2, 'Faster particles, and more hits on the walls: two ideas', 'gas'],
        ['Explain why a skydiver reaches a steady speed.', 3, 'Her speed increases, so the air resistance increases until it equals her weight.', 3, 'Faster, more air resistance, equals weight: three ideas', 'skydiver'],
        ['Explain why the current is smaller with a second bulb in series.', 2, 'The resistance is bigger. The total resistance has gone up.', 1, 'The same idea twice is one idea', 'bulbs'],
        ['Explain why the trolley slows down on the carpet.', 2, 'Friction acts against its motion.', 1, 'Friction against the motion is one idea', 'friction'],
        ['Explain why the ball speeds up as it rolls down the slope.', 2, 'Its gravitational store decreases, so its kinetic store increases.', 2, 'Gravitational store falls, kinetic rises: two ideas']
      ], 'How many separate ideas does this answer give?'); },
      next(r) { return from(r, 'S4.4-next', [
        ['Which sentence adds the next link?', [['So they decay, and fewer are left to decay'], ['So the source has a half-life', 'A fact, but not the next link'], ['The activity of the source falls as time goes by', 'That repeats the question'], ['Unstable nuclei are radioactive', 'That says the same again']], [Q('Explain why the activity of a source falls.', 2), A('The nuclei are unstable.')]],
        ['Which sentence adds the next link?', [['So energy is transferred along it to the handle'], ['Metal conducts thermal energy well', 'That says the same again'], ['So the tea is hot and the handle is hot too', 'That repeats the question'], ['Plastic spoons stay cool', 'A different spoon: not the next link']], [Q('Explain why the handle of a metal spoon in hot tea gets hot.', 2), A('The metal is a good thermal conductor.')], 'spoon'],
        ['Which sentence adds the next link?', [['It is bigger than the air resistance'], ['It pulls the ball down', 'That says the same again'], ['The ball speeds up more and more as it falls', 'That repeats the question'], ['The ball was dropped from a window', 'Not the next link']], [Q('Explain why a falling ball speeds up.', 2), A('Its weight acts downwards.')]],
        ['Which sentence adds the next link?', [['It acts against the motion, so the ball decelerates'], ['It is there because the carpet is rough', 'That says the same again'], ['The ball slows down on the carpet', 'That repeats the question'], ['The carpet covers the whole floor', 'Not the next link']], [Q('Explain why a ball rolling on a carpet slows down.', 2), A('Friction acts on the ball.')], 'friction']
      ]); },
      score(r) { return marks(r, 'S4.4-score', [
        ['Explain why the pressure of a gas falls when it cools.', ['particles move more slowly', 'fewer collisions with the walls each second'], 'The particles move more slowly.', 1, ['Slower particles is the first mark point', '', 'Nothing about fewer collisions with the walls'], 'gas'],
        ['A magnet is moved into a coil joined to an ammeter. Explain why the ammeter shows a reading.', ['magnetic field lines are cut by the coil', 'so a voltage is induced (this drives a current)'], 'The coil cuts the field lines, so a voltage is induced.', 2, ['Both mark points are in the answer', 'Both points are there: field lines cut and a voltage induced', '']],
        ['Explain why the bulb is dimmer when a second bulb is added in series.', ['total resistance increases', 'so the current decreases'], 'The first bulb uses up the energy.', 0, ['', '"Uses up the energy" is not on the mark scheme', 'Neither mark point is in the answer'], 'bulbs'],
        ['Explain why a tired driver has a longer thinking distance.', ['reaction time is longer', 'so the car travels further before braking'], 'The driver reacts more slowly.', 1, ['Reacting more slowly is the first mark point', '', 'Nothing about the car travelling further'], 'driver']
      ]); }
    }
  };
  C['S4.5'] = {
    id: 'S4.5', name: 'Compare, and avoid confusions', point: 'S4.5',
    T: {
      compare(r) { return from(r, 'S4.5-compare', [
        ['Which answer compares properly?', [['Alpha is much more ionising than beta'], ['Alpha is strongly ionising and is stopped by paper', 'Only alpha is described'], ['Beta can pass through paper', 'Only beta is described'], ['Alpha and beta are both ionising', 'That gives no difference']], [Q('Compare the ionising power of alpha and beta radiation.', 1)]],
        ['Which answer compares properly?', [['The metal is a better thermal conductor than the plastic'], ['Metal conducts thermal energy very well indeed', 'Only metal is described'], ['Plastic is an insulator, so the handle stays cool', 'Only plastic is described'], ['They are different materials with different uses', 'That does not say how they differ']], [Q('Compare the thermal conductivity of a metal spoon and a plastic spoon.', 1)], 'spoon'],
        ['Which answer compares properly?', [['Steel has a greater density than the wood'], ['The steel ball is heavy and it is hard to lift', 'Only steel is described, and not its density'], ['The wooden ball floats when put in water', 'Only the wooden ball is described'], ['Both balls have the same volume', 'That is given in the question']], [Q('A steel ball and a wooden ball are the same size. Compare their densities.', 1)], 'density'],
        ['Which answer compares properly?', [['Sound travels more slowly than light'], ['Light is very fast, about 300 000 000 m/s', 'Only light is described'], ['Sound is a wave that needs a medium', 'Only sound is described, and not its speed'], ['Both are waves that travel', 'That gives no difference']], [Q('Compare the speed of sound and the speed of light in air.', 1)]],
        ['Which answer compares properly?', [['Of the three, gamma is the most penetrating and alpha the least'], ['Alpha is stopped by paper. Gamma passes through aluminium.', 'Beta is left out, and nothing says which is more penetrating'], ['Gamma can pass through thick aluminium', 'Only gamma is described'], ['All three types of radiation are ionising', 'That gives no difference']], [Q('Compare how penetrating alpha, beta and gamma radiation are.', 1)]]
      ]); },
      word(r) { return from(r, 'S4.5-word', [
        ['"On wet roads the stopping distance is ___." Which word compares?', [['longer'], ['long', 'Long describes wet roads only: compare them with dry roads'], ['lengthy', 'Lengthy describes wet roads only: compare them with dry roads'], ['great', 'Great describes wet roads only, and is vague']], [Q('Compare the stopping distances on wet and dry roads.', 1)], 'stopping'],
        ['"Iron is ___." Which word compares?', [['denser'], ['dense', 'Dense describes iron only: compare it with aluminium'], ['heavy', 'Heavy is vague, and compares nothing'], ['hard', 'Hardness is not density']], [Q('Compare the densities of iron and aluminium.', 1)], 'density'],
        ['"Source X decays ___ quickly." Which word compares?', [['more'], ['very', 'Very describes X, but does not compare it with Y'], ['so', 'So describes X, but does not compare it with Y'], ['too', 'Too describes X, but does not compare it with Y']], [Q('Compare how quickly sources X and Y decay.', 1)]],
        ['"The LED lamp wastes ___ energy." Which word compares?', [['less'], ['little', 'Little describes the LED only: compare it with the filament lamp'], ['some', 'Some describes the LED only: compare it with the filament lamp'], ['no', 'Every lamp wastes some energy']], [Q('Compare the energy wasted by an LED lamp and a filament lamp.', 1)], 'led'],
        ['"Water has a ___ density." Which word compares?', [['higher'], ['high', 'High describes water only: compare it with oil'], ['considerable', 'Considerable describes water only: compare it with oil'], ['big', 'Big is vague, and compares nothing']], [Q('Compare the densities of water and oil.', 1)], 'density']
      ]); },
      repeat(r) { return from(r, 'S4.5-repeat', [
        ['Which answer only repeats the question?', [['The pressure rises because the gas is heated'], ['The particles gain kinetic energy, move faster and hit the walls more often', 'This adds the physics'], ['The particles hit the walls harder', 'This adds the physics'], ['The particles move faster', 'This adds the physics']], [Q('Explain why the pressure rises when the gas is heated.', 2)], 'gas'],
        ['Which answer only repeats the question?', [['It is brighter as the voltage is bigger'], ['A bigger current flows through it', 'This adds the physics'], ['More energy is transferred to the bulb each second', 'This adds the physics'], ['The power transferred is greater', 'This adds the physics']], [Q('Explain why the bulb is brighter when the voltage is increased.', 2)]],
        ['Which answer only repeats the question?', [['It reaches a steady speed as it stops speeding up'], ['The air resistance increases as it speeds up', 'This adds the physics'], ['The forces on it become balanced', 'This adds the physics'], ['The resultant force falls to zero', 'This adds the physics']], [Q('Explain why a falling object reaches a steady speed.', 2)], 'skydiver'],
        ['Which answer only repeats the question?', [['The water cools because it loses heat as it cools'], ['Energy is transferred to the cooler surroundings', 'This adds the physics'], ['The thermal store of the water decreases', 'This adds the physics'], ['The cup transfers energy to the table by conduction', 'This adds the physics']], [Q('Explain why a cup of hot water cools down.', 2)]]
      ]); },
      confuse(r) { return from(r, 'S4.5-confuse', [
        ['Which is right about a motor?', [['The field of the current and the field of the magnet interact'], ['The coil cuts field lines, which induces a voltage', 'That is a generator, not a motor'], ['The magnet attracts the copper of the coil', 'Copper is not magnetic'], ['The current is used up as it goes round the coil', 'Current is not used up']], 'motor'],
        ['Which is right about a series circuit?', [['The current is the same all the way round'], ['The current is used up a little by each bulb', 'Current is not used up: energy is transferred'], ['The current is biggest next to the battery', 'It is the same all the way round'], ['The current only reaches the first bulb', 'It flows all the way round']]],
        ['Which is right about gas pressure?', [['The particles collide with the walls'], ['The particles collide with each other, which is the pressure', 'Pressure comes from collisions with the walls'], ['The particles stick to the walls of the container', 'They bounce off the walls'], ['The particles get bigger as the gas is heated', 'The particles stay the same size']], 'gas'],
        ['A person stands near a gamma source. Which is right?', [['They are irradiated, not contaminated'], ['They are contaminated, because the rays reach them', 'Contamination means the source is on or inside the body'], ['They become radioactive and give out gamma rays', 'Being irradiated does not make you radioactive'], ['They are contaminated and irradiated', 'The source is not on or inside them']]],
        ['Which is right about mass and weight?', [['Weight is a force, measured in newtons'], ['Mass is a force, measured in kilograms', 'Mass is not a force: weight is'], ['Weight and mass are the same thing', 'Weight is a force; mass is the amount of matter'], ['Weight is measured in kilograms', 'Weight is a force, in newtons']]]
      ]); }
    }
  };
  /** long answers to put in order: [question, the four points in a logical order, [wrong order as indexes, why]...] */
  const ORDERS = [
    ['Explain why the coil of a motor turns.', ['The current makes a magnetic field around the coil', 'This field interacts with the magnet\'s field', 'There is a force on each side of the coil', 'The forces are in opposite directions, so the coil turns'],
      [[[2, 3, 0, 1], 'The forces come from the fields: start with the current\'s field'], [[1, 0, 3, 2], 'The current\'s field must be there before the fields can interact'], [[3, 2, 1, 0], 'That starts with the result and ends with the cause']], 'motor'],
    ['Explain why heating a sealed gas raises its pressure.', ['The particles gain kinetic energy and move faster', 'They hit the walls more often', 'So the force on the walls increases', 'Pressure is force per area, so it rises'],
      [[[3, 2, 1, 0], 'That starts with the result and ends with the cause'], [[1, 0, 2, 3], 'The particles must speed up before they hit the walls more often'], [[0, 2, 1, 3], 'More collisions come before the bigger force on the walls']], 'gas'],
    ['A car moves towards you sounding its horn. Explain why the frequency you hear is higher.', ['The car moves towards you as it sends out each wave', 'So the wavefronts in front bunch up', 'The wavelength is shorter, but the wave speed is the same', 'So by v = f × λ the frequency is higher'],
      [[[1, 0, 3, 2], 'The car\'s movement causes the bunching, so it comes first'], [[3, 2, 1, 0], 'That starts with the result and ends with the cause'], [[0, 2, 1, 3], 'The bunching of the wavefronts is what shortens the wavelength']], 'doppler'],
    ['Explain why a skydiver reaches a steady speed.', ['At first her weight is bigger than the air resistance', 'So she accelerates downwards', 'As her speed rises, the air resistance increases', 'Until it equals her weight, so the resultant force is zero'],
      [[[2, 3, 0, 1], 'Start with the forces at the moment she jumps'], [[0, 2, 1, 3], 'She must speed up before the air resistance can grow'], [[3, 2, 1, 0], 'That starts with the result and ends with the cause']], 'skydiver']
  ];
  C['S4.6'] = {
    id: 'S4.6', name: 'Plan and mark long answers', point: 'S4.6',
    T: {
      plan(r) { return from(r, 'S4.6-plan', [
        ['What helps most before writing a 6-mark answer?', [['Jot down the points in order'], ['Start writing at once to save time', 'Unplanned long answers lose their order'], ['Copy the question out in full first', 'Repeating the question earns nothing'], ['Write one long point in detail', 'Six marks need about six separate points']]],
        ['What is missing from this answer?', [['What is measured, how, and in what order'], ['A labelled diagram of the apparatus', 'A diagram helps, but the marks are for the steps'], ['The names of the variables, listed', 'The marks need the steps of the method'], ['A conclusion about what will happen', 'The marks are for the method']], [Q('Describe a method to find the average speed of a trolley rolling down a ramp.', 6), A('Ramp, trolley, stopwatch, metre rule.')]],
        ['How should a 6-mark explanation end?', [['With the final link to the question'], ['With the question written out again', 'Repeating the question earns nothing'], ['With a list of every key word you know', 'Words earn marks only in linked points'], ['With a new idea that is not explained', 'A point earns its mark only when it is explained']]],
        ['A 6-mark method has its steps out of order. Why does that matter?', [['The method no longer works'], ['It does not matter if all the steps are there', 'The method must work in the order written'], ['Only the first step is marked', 'Every step can earn a mark'], ['Examiners will put the steps in order', 'Only what is written, in that order, is marked']]]
      ]); },
      order(r) {   // the four points get their letters at random, so the right order is not always P, Q, R, S
        const [q, pts, wrong, tag] = pick(r, ORDERS), L = shuffle(r, ['P', 'Q', 'R', 'S']), seq = idx => idx.map(k => L[k]).join(', ');
        const opts = [[seq([0, 1, 2, 3])]].concat(wrong.map(([idx, why]) => [seq(idx), why]));
        const shown = [0, 1, 2, 3].sort((a, b) => L[a] < L[b] ? -1 : 1).map(k => [L[k], pts[k]]);
        return Object.assign(choice(r, 'S4.6-order', 'Which order gives a logical answer?', opts, ''), { key: 'S4.6-order' + q, fig: card([Q(q, 4), ['Points to put in order', shown, 'pts']]) }, tag ? { group: tag } : {});
      },
      mark(r) { return marks(r, 'S4.6-mark', [
        ['Explain why the skydiver reaches a steady speed.', ['weight acts down', 'air resistance increases', 'until it equals the weight (resultant force zero)'], 'As she falls, the air resistance increases, so she stops speeding up.', 1, ['Air resistance increasing is a mark point', '', '"Falls" is not her weight, and nothing says the forces balance', 'Weight is never named, and nothing says the forces balance'], 'skydiver'],
        ['Explain why the frequency you hear is higher as the car comes towards you.', ['wavefronts bunch up in front', 'wavelength shorter', 'so frequency higher (wave speed the same)'], 'The wavelength is shorter so the frequency is higher.', 2, ['Two mark points are in the answer', 'Both the shorter wavelength and the higher frequency are there', '', 'Nothing says the wavefronts bunch up'], 'doppler'],
        ['Explain how a sealed gas exerts a pressure on its container.', ['particles move randomly', 'collide with the walls', 'so there is a force on the walls (pressure = force ÷ area)'], 'The particles collide with each other, so the gas has a pressure.', 0, ['', 'Collisions with each other are not on the mark scheme', 'Neither the walls nor the force on them is in the answer', 'No mark point is met'], 'gas'],
        ['The force on a trolley is doubled. Explain what happens to its acceleration.', ['acceleration doubles', 'acceleration is proportional to resultant force (a = F ÷ m)', 'mass stays the same'], 'By a = F ÷ m, the acceleration is proportional to the force. The mass is the same, so the acceleration doubles.', 3, ['Every mark point is in the answer', 'More than one point is there', 'The same mass is there too', ''], 'trolley-mass']
      ]); },
      gap(r) {   // which mark point the answer misses (or none): the options are the mark scheme's own lines
        const [q, ms, ans, miss, why, tag] = pick(r, [
          ['Describe how to find the density of a stone.', ['find the mass with a balance', 'find the volume from the rise in the water level', 'density = mass ÷ volume'], 'Find its mass on a balance. Put it in a measuring cylinder of water and see how far the level rises.', 2, 'The answer never works out the density from the mass and volume'],
          ['Describe how to measure the resistance of a wire.', ['ammeter in series with the wire', 'voltmeter in parallel with the wire', 'R = V ÷ I'], 'An ammeter goes in series with the wire. Then R = V ÷ I, from the current and the voltage.', 1, 'Nothing says how the voltage is measured'],
          ['Explain why a car\'s stopping distance is longer at a higher speed.', ['travels further during the reaction time', 'more kinetic energy to transfer', 'so a longer braking distance'], 'It has more kinetic energy, so the braking distance is longer.', 0, 'Nothing about the distance travelled while the driver reacts', 'stopping'],
          ['Describe the energy transfers as a dropped ball falls.', ['gravitational store decreases', 'kinetic store increases', 'some goes to the surroundings (air resistance)'], 'Its gravitational store falls and its kinetic store rises. Air resistance moves some to the surroundings.', -1, 'Every mark point is in the answer']
        ]);
        const none = 'None: it gets every mark', lines = ms.map((t, i) => [t, i === miss ? '' : 'The answer has this one']);
        const opts = miss < 0 ? [[none]].concat(lines.map(([t]) => [t, why])) : [lines[miss]].concat(lines.filter((x, i) => i !== miss), [[none, why]]);
        return Object.assign(choice(r, 'S4.6-gap', 'Which mark point does the answer miss?', opts, ''), { key: 'S4.6-gap' + q, fig: card([Q(q, ms.length), MS(ms), A(ans)]) }, tag ? { group: tag } : {});
      }
    }
  };

  /* ================= K15 Precise language ================= */
  C['S4.7'] = {
    id: 'S4.7', name: 'Increase, decrease, compare, rate', point: 'S4.7',
    T: {
      frame(r) { return from(r, 'S4.7-frame', [
        ['More force stretches a spring further. Which describes this precisely?', [['As the force increases, the extension increases'], ['As the force increases, the extension decreases', 'More force stretches it further: the extension increases'], ['The spring gets bigger with more force on it', 'Name the quantity: extension'], ['Force and extension are linked to each other', 'Say how: as one increases, the other increases']], 'spring-ext'],
        ['A longer wire gives a smaller current. Which describes this precisely?', [['As the length increases, the current decreases'], ['As the length increases, the current increases', 'A longer wire gives a smaller current'], ['The current goes down when the wire is long', 'Say how it changes as the length changes'], ['Length affects the current in the wire', 'Say how: as one increases, the other decreases']]],
        ['A ramp is raised and the trolley takes less time. Which describes this precisely?', [['As the height increases, the time decreases'], ['As the height increases, the time increases', 'Raising the ramp cuts the time: the time decreases'], ['A higher ramp makes the trolley faster', 'Name the quantities: height and time'], ['Height changes the time the trolley takes', 'Say how: as one increases, the other decreases']]],
        ['A hotter gas has a higher pressure. Which describes this precisely?', [['As the temperature increases, the pressure increases'], ['As the temperature increases, the pressure decreases', 'A hotter gas has a higher pressure'], ['The gas pushes more when it is hot', 'Name the quantities: temperature and pressure'], ['Temperature and pressure are connected', 'Say how: as one increases, the other increases']]],
        ['More resistance gives a smaller current. Which describes this precisely?', [['As the resistance increases, the current decreases'], ['As the resistance increases, the current increases', 'More resistance gives a smaller current'], ['A big resistance is bad for the current', 'Name how the current changes'], ['The current gets less resistance', 'Say what changes with what']]]
      ]); },
      compare(r) { return from(r, 'S4.7-compare', [
        ['Which compares aluminium and steel precisely?', [['Aluminium has a lower density than steel'], ['Aluminium is lighter than steel', '"Lighter" is vague: name the quantity, density'], ['Aluminium is a light metal and steel is heavy', 'No comparison word: compare the two directly'], ['Steel has more density in it than aluminium', 'Density is greater or lower, not "more in it"']], 'density'],
        ['Which compares the two cups precisely?', [['Cup A cools at a greater rate than cup B'], ['Cup A is cold and cup B is still quite hot', 'No comparison word: compare the two directly'], ['Cup A cools quickly and loses a lot of energy', 'Only cup A is described: compare it with cup B'], ['Cup A is colder because it cools', 'That repeats itself and compares nothing']], [Q('Cup A falls 20 °C in 5 minutes, cup B 10 °C. Compare how they cool.', 1)]],
        ['Which compares the two waves precisely?', [['Wave A has a longer wavelength than wave B'], ['Wave A is a long wave and wave B is short', 'No comparison word: compare the two directly'], ['Wave A is bigger than wave B', '"Bigger" is vague: name the quantity, wavelength'], ['Wave A has more wave in it than wave B', 'Name the quantity: wavelength']], [Q('Wave A is 4 m from crest to crest. Wave B is 1 m. Compare the waves.', 1)]],
        ['Which compares the two springs precisely?', [['Spring B extends more than spring A'], ['Spring B is stretchy and spring A is stiff', 'No comparison word: compare the two directly'], ['Spring B is bigger than spring A', '"Bigger" is vague: name the quantity, extension'], ['Spring B goes further when it is pulled', 'Name the quantity and compare it with spring A']], [Q('The same force stretches spring A by 2 cm and spring B by 5 cm. Compare the springs.', 1)], 'spring-ext']
      ]); },
      rate(r) { return from(r, 'S4.7-rate', [
        ['A curve rises but gets less steep. Which describes it?', [['It increases at a decreasing rate'], ['It increases at an increasing rate', 'The curve gets less steep, so the rate decreases'], ['It increases at a constant rate', 'A constant rate means a straight line'], ['It decreases at a decreasing rate', 'The curve still rises']]],
        ['A straight line rises from the origin. Which describes it?', [['It increases at a constant rate'], ['It increases at a decreasing rate', 'A straight line has the same gradient all the way'], ['It increases at an increasing rate', 'A straight line has the same gradient all the way'], ['It stays constant as it rises', 'It rises, so it is not constant']]],
        ['A curve falls quickly, then more slowly. Which describes it?', [['It decreases at a decreasing rate'], ['It decreases at a constant rate', 'The curve gets less steep, so the rate changes'], ['It decreases at an increasing rate', 'It falls more slowly, so the rate decreases'], ['It increases at a decreasing rate', 'The curve falls']]],
        ['A curve rises slowly, then more and more steeply. Which describes it?', [['It increases at an increasing rate'], ['It increases at a decreasing rate', 'It gets steeper, so the rate increases'], ['It increases at a constant rate', 'A constant rate means a straight line'], ['It decreases at an increasing rate', 'The curve rises']]]
      ]); },
      data(r) { return from(r, 'S4.7-data', [
        ['Which describes the temperature precisely?', [['It increases at a decreasing rate, then stays the same'], ['It increases at a constant rate, then stays the same', 'It rises by 15, then 10, then 5: the rate falls'], ['It increases at a decreasing rate', 'It levels off at 50 °C too'], ['It increases at an increasing rate, then stays the same', 'It rises by 15, then 10, then 5: the rate falls']], [Q('Temperature each minute: 20, 35, 45, 50, 50 °C. Describe how it changes.', 2)]],
        ['Which describes the extension precisely?', [['It increases at a constant rate'], ['It increases at a decreasing rate', 'It rises by 2 cm for each 1 N, the same each time'], ['It increases at an increasing rate', 'It rises by 2 cm for each 1 N, the same each time'], ['It stays the same', 'It rises each time']], [Q('Extension for 1, 2, 3, 4 N: 2, 4, 6, 8 cm. Describe how the extension changes.', 2)]],
        ['Which describes the count rate precisely?', [['It decreases at a decreasing rate'], ['It decreases at a constant rate', 'It falls by 400, then 200, then 100: the rate falls'], ['It decreases at an increasing rate', 'It falls by less each time'], ['It increases at a decreasing rate', 'It falls']], [Q('Count rate each hour: 800, 400, 200, 100 counts/min. Describe how it changes.', 2)]],
        ['Which describes the speed precisely?', [['It increases at a constant rate, then stays the same'], ['It increases at a decreasing rate, then stays the same', 'It rises by 3 m/s each second, the same each time'], ['It increases at a constant rate', 'It stays at 9 m/s at the end'], ['It increases, then it decreases', 'It stays at 9 m/s at the end']], [Q('Speed each second: 0, 3, 6, 9, 9 m/s. Describe how it changes.', 2)]]
      ]); }
    }
  };
  C['S4.8'] = {
    id: 'S4.8', name: 'The exact words examiners expect', point: 'S4.8',
    T: {
      word(r) { return from(r, 'S4.8-word', [
        ['"The ___ of the ball acts downwards." Which word gets the mark?', [['weight'], ['gravity', 'Gravity is not a force name: the force is weight'], ['mass', 'Mass is in kg, not a force'], ['pull', 'Too vague: name the force, weight']]],
        ['"In fission, a uranium ___ splits." Which word gets the mark?', [['nucleus'], ['atom', 'It is the nucleus that splits'], ['electron', 'Electrons do not split'], ['molecule', 'It is the nucleus that splits']]],
        ['"The mass is measured with a ___." Which word gets the mark?', [['balance'], ['scale', 'A balance is the instrument: "scale" does not name one'], ['ruler', 'A ruler measures length'], ['newtonmeter', 'A newtonmeter measures force, not mass']]],
        ['"Transverse waves oscillate ___ to the direction of travel." Which word gets the mark?', [['perpendicular'], ['parallel', 'That is a longitudinal wave'], ['opposite', 'Perpendicular, or at 90°, is the word'], ['equal', 'Perpendicular, or at 90°, is the word']]],
        ['"Moving the magnet into the coil ___ a voltage." Which word gets the mark?', [['induces'], ['makes', 'Too vague: the voltage is induced'], ['creates', 'Too vague: the voltage is induced'], ['uses', 'The voltage is induced, not used']]]
      ]); },
      called(r) { return from(r, 'S4.8-called', [
        ['What is the rate of change of velocity called?', [['Acceleration'], ['Speed', 'Speed is distance travelled each second'], ['Velocity', 'Velocity is speed in a given direction'], ['Force', 'A force causes it, but is not its name']]],
        ['What is the rate of energy transfer called?', [['Power'], ['Current', 'Current is the rate of flow of charge'], ['Work', 'Work done is energy transferred, not its rate'], ['Force', 'Force is a push or a pull, in newtons']]],
        ['What is the rate of flow of charge called?', [['Current'], ['Voltage', 'Voltage is energy transferred per unit charge'], ['Power', 'Power is the rate of energy transfer'], ['Charge', 'Charge is what flows: its rate of flow is current']], 'current-word'],
        ['What is force per unit area called?', [['Pressure'], ['Weight', 'Weight is the force due to gravity on a mass'], ['Density', 'Density is mass per unit volume'], ['Force', 'Force is the push itself, not the push on each square metre']]],
        ['What is distance travelled each second called?', [['Speed'], ['Acceleration', 'Acceleration is the rate of change of velocity'], ['Velocity', 'Velocity is speed in a given direction'], ['Power', 'Power is the rate of energy transfer']]]
      ]); },
      store(r) { return from(r, 'S4.8-store', [
        ['A ball is lifted. Which names the energy store precisely?', [['The gravitational store of the ball increases'], ['The ball gains potential as it is lifted up', 'Name the store fully: gravitational'], ['Heat energy is stored in the ball as it rises', 'Heat is not a store'], ['The energy of the ball goes up as it rises', 'Name the store and what it belongs to']]],
        ['A kettle heats water. Which names the energy store precisely?', [['The thermal store of the water increases'], ['The heat store of the water increases', 'Heat is not a store: thermal is'], ['The water gains energy from the kettle', 'Name the store: thermal'], ['The electrical store of the water increases', 'There is no electrical store: it is thermal']], 'heat-store'],
        ['A car brakes to a stop. Where does its kinetic energy go?', [['To the thermal store of the brakes'], ['It is used up by the brakes as the car stops', 'Energy is never used up: it is transferred'], ['It turns into heat in the brakes', 'Name the store: the thermal store of the brakes'], ['It is lost from the car and disappears', 'Energy is never lost: it is transferred']], 'heat-store'],
        ['A stretched spring is let go. Which names the energy store precisely?', [['The elastic store of the spring decreases'], ['The spring loses its stretch energy', 'Name the store: elastic'], ['The potential of the spring goes down', 'Name the store fully: elastic'], ['The spring\'s tension store decreases', 'There is no tension store: it is elastic']]]
      ]); },
      pair(r) { return from(r, 'S4.8-pair', [
        ['Which word means the source is on or inside the body?', [['Contamination'], ['Irradiation', 'Irradiation means radiation from a source outside the body reaches you'], ['Ionisation', 'Ionisation is what the radiation does to atoms'], ['Absorption', 'Absorption is radiation being taken in by a material']]],
        ['Which word means radiation reaches you from a source outside the body?', [['Irradiation'], ['Contamination', 'Contamination means the source is on or inside the body'], ['Ionisation', 'Ionisation is what the radiation does to atoms'], ['Absorption', 'Absorption is radiation being taken in by a material']]],
        ['Which word means the greatest displacement of a wave from its rest position?', [['Amplitude'], ['Wavelength', 'Wavelength is the distance from one crest to the next'], ['Frequency', 'Frequency is the number of waves each second'], ['Period', 'Period is the time for one wave']]],
        ['Energy passes through a metal spoon by particles vibrating. What is it called?', [['Conduction'], ['Convection', 'Convection is a fluid moving'], ['Radiation', 'Radiation needs no particles'], ['Insulation', 'Insulation reduces the transfer']]]
      ]); },
      define(r) { return from(r, 'S4.8-define', [
        ['What is meant by the half-life of a source?', [['The time taken for its activity to halve'], ['Half of the time taken for the source to decay', 'Half-life is the time taken for the activity to halve, not half of a time'], ['The time taken for half the mass to disappear', 'The mass hardly changes: the activity halves'], ['The time taken for its activity to reach zero', 'Half-life is the time taken for the activity to halve']]],
        ['What is meant by the frequency of a wave?', [['The number of waves passing a point each second'], ['The time taken for one wave to pass a point', 'That is the period'], ['The distance moved by a wave each second', 'That is the wave speed'], ['The number of waves passing a point', 'Each second is needed']]],
        ['What is meant by efficiency?', [['The proportion of the total energy supplied that is transferred usefully'], ['The proportion of the total energy supplied that is wasted', 'Efficiency is the useful part, not the wasted part'], ['The total energy supplied to the machine each second', 'That is the input power'], ['The useful energy taken away from the total energy supplied', 'That is the wasted energy']]],
        ['What is meant by density?', [['Mass per unit volume'], ['Mass per unit area', 'Density is per unit volume'], ['Weight per unit volume', 'Density uses mass, not weight'], ['Volume per unit mass', 'That is upside down: mass per unit volume']], 'density']
      ]); },
      mark(r) { return marks(r, 'S4.8-mark', [
        ['A hot drink cools. Describe the energy transfer.', ['from the thermal store of the drink', 'to the surroundings'], 'Energy goes from the drink into the air.', 1, ['Into the air is the surroundings: that point is there', '', 'The thermal store of the drink is not named'], 'heat-store'],
        ['Explain how a gas exerts a pressure on its container.', ['the particles collide with the walls', 'so there is a force on the walls'], 'The particles bounce off each other all the time.', 0, ['', 'Bouncing off each other is not hitting the walls', 'Neither the walls nor a force on them is in the answer']],
        ['Describe what is meant by terminal velocity.', ['air resistance equals weight (the forces are balanced)', 'the object falls at a steady speed'], 'The air resistance gets bigger until the object falls at a steady speed.', 1, ['A steady speed is the second mark point', '', '"Gets bigger until" does not say it equals the weight'], 'skydiver'],
        ['Explain why the point of a nail gives a high pressure.', ['the point has a small area', 'pressure = force ÷ area, so the pressure is large'], 'The point is sharp, so it pushes harder.', 0, ['', '"Sharp" does not say the area is small', 'Neither mark point is in the answer']],
        ['Describe how thermal energy passes along a metal rod.', ['particles at the hot end vibrate more', 'and pass energy to the particles next to them'], 'The particles at the hot end vibrate more and pass the energy on to the next particles.', 2, ['Both points are there', 'Both points are there: vibrating more, and passing it on', '']]
      ]); }
    }
  };
  C['S4.9'] = {
    id: 'S4.9', name: 'Replace vague words', point: 'S4.9',
    T: {
      spot(r) { return from(r, 'S4.9-spot', [
        ['"The heat energy of the water increases as its temperature rises." Which word is vague?', [['heat'], ['water', 'Water names the liquid exactly'], ['temperature', 'Temperature names the quantity exactly'], ['rises', 'Rises says exactly how it changes']], 'heat-store'],
        ['"The trolley goes quicker on the steeper ramp." Which word is vague?', [['quicker'], ['trolley', 'Trolley names the object exactly'], ['steeper', 'Steeper says exactly how the ramp changes'], ['ramp', 'Ramp names the object exactly']]],
        ['"The waves are bigger, so they transfer more energy." Which word is vague?', [['bigger'], ['waves', 'Waves names what moves exactly'], ['transfer', 'Transfer is the exact word for what energy does'], ['energy', 'Energy names the quantity exactly']]],
        ['"The new motor is more efficient, so it is better." Which word is vague?', [['better'], ['motor', 'Motor names the machine exactly'], ['efficient', 'Efficient is the exact word'], ['more', 'More compares the two motors']]]
      ]); },
      vague(r) { return from(r, 'S4.9-vague', [
        ['Which improvement says exactly what to do?', [['Repeat each timing three times and find the mean'], ['Repeat the experiment again to make it better', 'Say what the repeats are for: find the mean'], ['Be more careful when the stopwatch is used', 'Too vague: say what to change'], ['Make it a fair test by keeping things the same', 'Too vague: name the variable to keep the same']], [Q('The times for a ball falling 2 m vary. Suggest an improvement.', 1)]],
        ['Which answer replaces "it is harmful" precisely?', [['It can damage cells and cause cancer'], ['It is bad for people who are near it', 'Too vague: say what it does to the body'], ['It harms the body in lots of ways', 'Too vague: say what the harm is'], ['It is dangerous and can hurt you', 'Too vague: say what it does to the body']], [Q('Give one danger of gamma radiation.', 1)]],
        ['Which answer replaces "human error" precisely?', [['The stopwatch was started after the ball was let go'], ['The person timing made a mistake with the stopwatch', 'Say what the mistake was'], ['The readings were not taken accurately enough', 'Say which reading was wrong, and why'], ['Human reaction time affected the experiment', 'Say what it did: the stopwatch started late']], [Q('Suggest why the measured time was too short.', 1)]],
        ['Which answer replaces "make it a fair test" precisely?', [['Keep the mass of water the same'], ['Keep everything the same each time it is done', 'Name the variable to keep the same'], ['Do the experiment properly and carefully', 'Too vague: name a control variable'], ['Use the same method and the same people', 'Name the variable to keep the same']], [Q('Name one variable to control when heating water with different heaters.', 1)]],
        ['Which answer replaces "it got bigger" precisely?', [['The extension of the spring increased'], ['The spring got bigger and stretched more', '"Bigger" is vague: name the quantity, extension'], ['The spring grew longer when pulled', 'Name the quantity: extension'], ['The size of the spring got larger', '"Size" is vague: name the quantity, extension']], [Q('A larger force is put on the spring. What happens?', 1)], 'spring-ext']
      ]); },
      rewrite(r) { return from(r, 'S4.9-rewrite', [
        ['Which rewrite gets the mark?', [['The ice is less dense than the water'], ['The ice weighs less than the water', '"Weighs less" depends on the amount: compare densities'], ['The ice has less mass than the water', 'Mass depends on the amount: compare densities'], ['The ice is less heavy than the water is', '"Heavy" is vague: compare densities']], [Q('Explain why ice floats on water.', 1), A('The ice is lighter.')], 'density'],
        ['Which rewrite gets the mark?', [['The volume of the air increases'], ['The air expands a lot inside it', '"Expands a lot" is vague: name the quantity, volume'], ['The size of the air increases', '"Size" is vague: name the quantity, volume'], ['The amount of air increases', 'No air is added: its volume increases']], [Q('The balloon is warmed. What happens to the air inside?', 1), A('The air gets bigger.')]],
        ['Which rewrite gets the mark?', [['Its acceleration increases'], ['Its speed of acceleration increases', 'Acceleration is already a rate: just "acceleration increases"'], ['Its velocity is bigger', 'A bigger force changes the acceleration, not just the velocity'], ['It gains more speed over time', 'Name the quantity: acceleration']], [Q('A bigger force acts on the trolley. What happens to it?', 1), A('It goes faster quicker.')]],
        ['Which rewrite gets the mark?', [['The current in the circuit decreases'], ['The electricity in the circuit goes down', '"Electricity" is vague: name the quantity, current'], ['The power of the current decreases', 'Name the quantity that the ammeter shows: current'], ['The circuit has less electricity flowing', '"Electricity" is vague: name the quantity, current']], [Q('A resistor with more resistance is put in. What happens?', 1), A('Less electricity flows.')], 'current-word']
      ]); },
      count(r) { return count(r, 'S4.9-count', [
        ['What happens to the water as it is heated?', 1, 'The temperature of the water increases as the time increases.', 0, 'Every word is exact: no vague words'],
        ['Explain why the stone sinks in water.', 1, 'The stone is heavier than the water, so it sinks.', 1, 'Only "heavier" is vague: compare densities', 'density'],
        ['A bigger force is put on the spring. What happens?', 1, 'The extension of the spring thing increases a lot.', 2, '"Thing" and "a lot": name the spring and the change', 'spring-ext'],
        ['What happens when the voltage increases?', 1, 'The current in the wire increases as the voltage increases.', 0, 'Every word is exact: no vague words']
      ], 'How many vague words or phrases are in this answer?'); }
    }
  };

  C.S4 = { name: 'Exam technique', points: ['S4.1', 'S4.2', 'S4.3', 'S4.4', 'S4.5', 'S4.6', 'S4.7', 'S4.8', 'S4.9'] };
  // at least 5 easy, 5 middle and 4 hard kinds in each star, so every target grade's mix (5/4/1, 3/5/2, 1/5/4) is one of each kind
  Object.assign(C.LEVEL, {
    'S4.1': { means: 1, wants: 1, plot: 2, calc: 2, show: 3 }, 'S4.2': { which: 1, answer: 2, both: 2, missing: 3 }, 'S4.3': { means: 1, wants: 1, follow: 2, judge: 3, comment: 3 },
    'S4.4': { ideas: 1, reason: 1, linked: 2, count: 2, next: 2, score: 3 }, 'S4.5': { compare: 1, word: 1, repeat: 2, confuse: 2 }, 'S4.6': { plan: 1, order: 3, mark: 3, gap: 3 },
    'S4.7': { frame: 1, compare: 1, rate: 2, data: 3 }, 'S4.8': { word: 1, called: 1, pair: 2, store: 2, define: 2, mark: 3 }, 'S4.9': { spot: 1, vague: 2, rewrite: 3, count: 3 } });
  const S = (id, name, points, o) => C.star(id, name, points, o, 'Exam technique');
  Object.assign(C.STARS, {
    K11: S('K11', 'Command words', ['S4.1', 'S4.2', 'S4.3'], { choice: 1, idCap: 1, groupCap: 1, hardFirst: true }),
    K12: S('K12', 'Explanations and extended answers', ['S4.4', 'S4.5', 'S4.6'], { choice: 1, idCap: 1, groupCap: 1, hardFirst: true }),
    K15: S('K15', 'Precise language', ['S4.7', 'S4.8', 'S4.9'], { choice: 1, idCap: 1, groupCap: 1, hardFirst: true })
  });
})();
