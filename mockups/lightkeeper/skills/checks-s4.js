/* Questions for the S4 Exam technique skill points, and the three core skill stars built from them (K11, K12, K15).
   Same shape as checks-s1.js: COSMOS_CHECK[point].T[name](r) -> one skills.js item, COSMOS_CHECK.STARS[K].items(r, mix).
   Command word meanings follow Pearson's list (4PH1 specification, Issue 4, Appendix 5). The slips taught come from the
   examiner reports (docs/skill-ladders.md, topics 11, 12 and 15), in our own words. Every student answer shown is made up.
   Physics contexts are from Paper 1P (no physics-only points), so 4PH1 and 4SD0 students get the same questions.
   Wrong options are full answers with one real fault, as long as the right one, so the longest option is no guide
   (test-skills.js checks this). An exam question shown with an answer to judge sits in a card beside the choices. */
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
    const [stem, opts, parts] = pick(r, list), it = choice(r, id, stem, opts, '');
    const short = it.opts.every(o => o.t.length <= 8);   // marks, single short words: one row of buttons
    return Object.assign(it, { key: id + stem + (parts ? JSON.stringify(parts[0]) : '') }, group ? { group } : {}, parts ? { fig: card(parts), fbUnder: parts.length === 1 } : {}, short ? { row: true, texts: false } : {});
  };
  /** put the buttons in number order (0, 1, 2 marks), keeping each option's place in the template's list */
  const inOrder = it => { it.opts.sort((a, b) => parseInt(a.t) - parseInt(b.t)).forEach((o, i) => { o.k = 'ABCD'[i]; }); it.answer = it.opts.find(o => o.n === 0).k; return it; };
  /** "How many marks?" offering only the marks the question has: [question, mark scheme, student answer, marks scored, why for each wrong mark] */
  const marks = (r, id, list, stem) => {
    const [q, ms, ans, got, why] = pick(r, list), max = ms.length, w = n => String(n);   // bare numbers, so no label is longer than another
    const opts = [[w(got)]].concat([...Array(max + 1).keys()].filter(n => n !== got).map(n => [w(n), why[n]]));
    return Object.assign(inOrder(choice(r, id, stem || 'How many marks does this answer score?', opts, '')), { key: id + q, row: true, texts: false, fig: card([Q(q, max), MS(ms), A(ans)]) });
  };

  /* ================= K11 Command words ================= */
  C['S4.1'] = {
    id: 'S4.1', name: 'State, calculate, draw and plot', point: 'S4.1',
    T: {
      means(r) { return from(r, 'S4.1-means', [
        ['Which command word asks for an approximate value?', [['Estimate'], ['Calculate', 'Calculate wants an exact answer, with working'], ['Determine', 'Determine wants a value worked out from what you are given'], ['Identify', 'Identify asks you to pick information from what you are given']]],
        ['Which command word asks you to pick information from a table or diagram?', [['Identify'], ['Estimate', 'Estimate asks for an approximate value'], ['Calculate', 'Calculate wants a numerical answer, with working'], ['Complete', 'Complete asks you to fill in a table or diagram']]],
        ['Which command word wants a numerical answer with the working shown?', [['Calculate'], ['Identify', 'Identify asks you to pick information from what you are given'], ['Estimate', 'Estimate asks for an approximate value'], ['Complete', 'Complete asks you to fill in a table or diagram']]],
        ['Which command word wants a freehand graph with labelled axes and no scale?', [['Sketch'], ['Plot', 'Plot means marking points from data, then a line of best fit'], ['Draw', 'Draw means a diagram, with a ruler or freehand'], ['Complete', 'Complete means filling in a table or diagram you are given']]],
        ['Give, State and Name: what do they all ask for?', [['A fact that you recall'], ['A reason why it happens', 'That is Explain or Give a reason'], ['A value that you work out', 'That is Calculate'], ['An account of what happens', 'That is Describe']]],
        ['Which command word asks you to add units to a table you are given?', [['Label'], ['Plot', 'Plot means marking points on a grid'], ['Sketch', 'Sketch asks for a freehand drawing'], ['State', 'State asks you to recall a fact']]]
      ]); },
      plot(r) { return from(r, 'S4.1-plot', [
        ['The question says "Plot a graph". What must your graph have?', [['Points marked from the data and a line of best fit'], ['A freehand line and labelled axes, with no points', 'That is a sketch'], ['Points marked from the data, joined dot to dot', 'Plot means a line of best fit, not dot to dot'], ['A ruled line from the origin to the last point', 'Mark every point, then draw the best fit line']]],
        ['The question says "Sketch a graph". What must your graph have?', [['A line and labelled axes, with no scale'], ['Points plotted on a scale, with a best fit line', 'That is Plot'], ['A ruled line that goes through the origin', 'A sketch is freehand, and may not go through the origin'], ['A scale on each axis, and no labels', 'A sketch needs labels, not a scale']]],
        ['Which command word needs a scale on the axes, if one is not printed?', [['Plot'], ['Sketch', 'The axes of a sketch are not scaled'], ['Draw', 'Draw is for a diagram: Plot needs the scale'], ['Complete', 'Complete fills in what is given']]],
        ['"Draw a ray diagram." Which answer suits it?', [['Rays drawn with a ruler, with arrows on them'], ['A freehand sketch of the rays, with no arrows', 'Use a ruler for rays, and show their direction'], ['A sentence saying where the rays go', 'Draw asks for a diagram'], ['A table of the angles of each ray', 'Draw asks for a diagram']]]
      ]); },
      calc(r) { return from(r, 'S4.1-calc', [
        ['A student writes only "4 m/s" and it is right. How many marks?', [['Full marks'], ['No marks without working', 'A right answer gets full marks, but working can save marks when it is wrong'], ['Half the marks', 'A right answer gets full marks'], ['Full marks, but only with a sentence', 'A value and its unit are enough']], [Q('Calculate the speed of the trolley.', 3)]],
        ['What should you write?', [['The equation, the numbers put in, then the answer'], ['Only the answer and its unit, to save time', 'If the answer is wrong, the working can still earn marks'], ['A sentence about the energy, then the answer', 'Calculate wants working and a value, not a sentence'], ['The equation and the answer, but no numbers', 'Show the numbers put in: they earn marks']], [Q('Calculate the energy transferred by the kettle.', 3)]],
        ['What must your answer include?', [['A value worked out from the graph'], ['A word to describe the slope, such as steep', 'Determine needs a quantity worked out from what you are given'], ['A sketch of the graph with the slope marked', 'The graph is given: work out a value from it'], ['The equation for gradient, with no numbers', 'Determine needs the value itself']], [Q('Determine the gradient of the line.', 2)]],
        ['What should your answer be?', [['A rough value, from a simple working'], ['An exact value to 3 significant figures', 'Estimate asks for an approximate value'], ['A sentence saying it is big or small', 'Estimate still needs a value'], ['A value copied from the question', 'Estimate a value from the data or a working']], [Q('Estimate the height of the classroom door.', 1)]]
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
        ['Which answer explains?', [['The air resistance grows until it equals the weight'], ['The skydiver speeds up, then moves at a steady speed', 'This describes what happens, not why'], ['It reaches terminal velocity after a few seconds', 'This names what happens, not why'], ['The speed rises quickly, then stays the same', 'This describes the change, not why']], [Q('Explain why a skydiver reaches a steady speed.', 2)]],
        ['Which answer explains?', [['The resistance is bigger, so the current is smaller'], ['The current goes down as the wire gets longer', 'This describes the pattern, not why'], ['The ammeter reading falls when the wire is longer', 'This describes the change, not why'], ['A longer wire gives a smaller current reading', 'This describes the pattern, not why']], [Q('A longer wire is used. Explain why the current falls.', 2)]],
        ['Which answer describes?', [['It rises quickly, then more slowly, then levels off'], ['It rises because the water gains thermal energy', 'This gives a reason, so it explains'], ['It stops rising because the water starts to boil', 'This gives a reason, so it explains'], ['It levels off because energy goes to the room', 'This gives a reason, so it explains']], [Q('Describe how the temperature of the water changes.', 2)]],
        ['Which answer explains?', [['The particles hit the walls more often, so the pressure rises'], ['The pressure rises steadily as the gas is heated', 'This describes the change, not why'], ['As the temperature increases, the pressure increases', 'This describes the pattern, not why'], ['The pressure gauge reading goes up each minute', 'This describes the change, not why']], [Q('Explain why heating a sealed gas raises its pressure.', 2)]],
        ['Which answer describes?', [['It speeds up, then slows down, then stops'], ['It slows down because friction acts against it', 'This gives a reason, so it explains'], ['It speeds up because the force is unbalanced', 'This gives a reason, so it explains'], ['It stops because the resultant force is backwards', 'This gives a reason, so it explains']], [Q('Describe the motion of the trolley.', 2)]]
      ]); },
      missing(r) { return from(r, 'S4.2-missing', [
        ['It scored 1 of 2. What is missing?', [['The same force acts, so the pressure is bigger'], ['A unit for the pressure under the point', 'No value is asked for'], ['That the nail is sharp and made of steel', 'That does not explain the pressure'], ['That the pressure is bigger under the point', 'That repeats the question']],
          [Q('Explain why the pressure under a pointed nail is higher than under a flat one.', 2), A('The point has a smaller area.')]],
        ['It scored 1 of 2. What is missing?', [['The particles hit the walls more often'], ['A unit for the pressure of the gas', 'No value is asked for'], ['That the gas is getting hotter all the time', 'The question already says that'], ['That the pressure of the gas increases', 'That repeats the question']],
          [Q('Explain why the gas pressure increases when the gas is heated.', 2), A('The particles move faster.')]],
        ['It scored 1 of 2. What is missing?', [['So the current in the circuit is smaller'], ['The unit of resistance, the ohm', 'No value is asked for'], ['That the second bulb is the same type', 'That does not explain the brightness'], ['That the bulbs are now dimmer than before', 'That repeats the question']],
          [Q('A second bulb is added in series. Explain why the bulbs are dimmer.', 2), A('The total resistance is bigger.')]]
      ]); }
    }
  };
  C['S4.3'] = {
    id: 'S4.3', name: 'Suggest, justify, evaluate', point: 'S4.3',
    T: {
      means(r) { return from(r, 'S4.3-means', [
        ['Which command word asks for an expected result?', [['Predict'], ['Justify', 'Justify asks for evidence that supports an answer'], ['Deduce', 'Deduce asks for a conclusion from the information given'], ['Evaluate', 'Evaluate asks for a judgement from strengths and weaknesses']]],
        ['Which command word asks for evidence that supports an answer?', [['Justify'], ['Predict', 'Predict asks for an expected result'], ['Design', 'Design asks you to plan a method'], ['Suggest', 'Suggest asks you to use your physics in a new situation']]],
        ['Which command word asks you to plan a method?', [['Design'], ['Discuss', 'Discuss asks you to explore every side of an issue'], ['Deduce', 'Deduce asks for a conclusion from the information given'], ['Predict', 'Predict asks for an expected result']]],
        ['Which command word asks for a conclusion from the information given?', [['Deduce'], ['Predict', 'Predict asks for an expected result'], ['Design', 'Design asks you to plan a method'], ['Suggest', 'Suggest asks you to use your physics in a new situation']]],
        ['What must an "Evaluate" answer end with?', [['A judgement backed by the evidence'], ['A summary of the method that was used', 'Evaluate needs a judgement at the end'], ['A list of the advantages of the method', 'Weigh strengths and weaknesses, then judge'], ['The data copied out in a neat table', 'Use the data to reach a judgement']]],
        ['What does "Suggest" ask you to do?', [['Use your physics in a new situation'], ['Recall a fact from the course word for word', 'That is State'], ['Copy a value from the table you are given', 'That is Identify'], ['Give the result you expect to see', 'That is Predict']]]
      ]); },
      follow(r) { return from(r, 'S4.3-follow', [
        ['Which answer uses ideas about forces?', [['The friction is smaller, so it decelerates less'], ['The ice is smoother, so the puck goes further', 'That gives no idea about forces'], ['It keeps more of its kinetic energy on the ice', 'That uses energy, not forces'], ['The ice is slippery and the carpet is rough', 'That gives no idea about forces']], [Q('A puck slides further on ice than on carpet. Use ideas about forces to explain why.', 2)]],
        ['Which answer uses the data?', [['Doubling the mass halves the acceleration'], ['A bigger mass makes the trolley accelerate less', 'That uses no values from the data'], ['Mass and acceleration are linked by F = m × a', 'The data must be used, not only the equation'], ['The heavier trolley is slower than the lighter one', 'That uses no values from the data']], [Q('Force 4 N: a 1 kg trolley accelerates at 4 m/s², a 2 kg trolley at 2 m/s². Use the data to describe how mass affects acceleration.', 2)]],
        ['Which answer uses ideas about particles?', [['The particles hit the walls more often, so the pressure rises'], ['The gas gets hotter, so its pressure goes up', 'That gives no idea about particles'], ['The pressure goes up when the temperature goes up', 'That gives no idea about particles'], ['The container is sealed, so the gas cannot escape', 'That gives no idea about particles']], [Q('Use ideas about particles to explain why heating a sealed gas raises its pressure.', 2)]],
        ['Which answer uses ideas about energy?', [['Its gravitational store falls and its kinetic store rises'], ['It speeds up because its weight pulls it down', 'That uses forces, not energy'], ['The slope makes the ball go faster and faster', 'That gives no idea about energy'], ['Gravity acts on the ball all the way down', 'That uses forces, not energy']], [Q('A ball rolls down a slope. Use ideas about energy to explain why it speeds up.', 2)]]
      ]); },
      judge(r) { return from(r, 'S4.3-judge', [
        ['Which point would get a mark?', [['A light gate removes the reaction time'], ['The light gate is better, so it should be used', 'That gives no reason'], ['A light gate costs more money than a stopwatch', 'Cost is not physics: give a reason about the measurement'], ['A stopwatch is easier for students to use', 'Too vague: say what it does to the measurement']], [Q('Discuss whether a stopwatch or a light gate gives a better time for a falling ball.', 3)]],
        ['Which point would get a mark?', [['The repeats agree closely, so they are precise'], ['The results look good, so the method works', 'Too vague: say what in the data shows it'], ['The student was careful with every reading', 'Care is not evidence: point to the data'], ['The method uses a stopwatch, which is accurate', 'Say what the readings show, not the apparatus']], [Q('Evaluate the student\'s results. Repeats: 4.1 s, 4.2 s, 4.1 s.', 3)]],
        ['What does a "Discuss" answer need?', [['Points on more than one side, with reasons'], ['One point, made in as much detail as you can', 'Discuss explores more than one side of the issue'], ['A list of facts about the topic, with no reasons', 'Each point needs its reason'], ['Only the advantages, as there is no time', 'Discuss explores more than one side of the issue']]],
        ['Which answer is a justification?', [['The line is straight and goes through the origin'], ['I think the student is right about the graph', 'An opinion is not evidence'], ['Force and extension are always proportional', 'Use the evidence in front of you'], ['The student did the experiment very carefully', 'Point to the evidence in the graph']], [Q('A student says force and extension are proportional. Justify this from the graph.', 2)]]
      ]); }
    }
  };

  /* ================= K12 Explanations and extended answers ================= */
  C['S4.4'] = {
    id: 'S4.4', name: 'One linked idea per mark', point: 'S4.4',
    T: {
      ideas(r) {
        const m = pick(r, [2, 3, 4]), opts = [[String(m)]].concat([1, 2, 3, 4, 6].filter(x => x !== m).slice(0, 3).map(x => [String(x), x < m ? 'Fewer ideas than marks can\'t earn every mark' : 'Use the marks as a guide: one idea per mark']));
        return Object.assign(inOrder(choice(r, 'S4.4-ideas', 'An "Explain" question is worth ' + m + ' marks. How many linked ideas should you give?', opts, '')), { key: 'S4.4-ideas' + m, row: true, texts: false });
      },
      linked(r) { return from(r, 'S4.4-linked', [
        ['Which answer links its ideas?', [['The current\'s field interacts with the magnet\'s field, so there is a force'], ['There is a current in the wire and there is a magnet near it', 'Two facts with no link between them'], ['Motors use magnets and a current to make things move', 'No link between the ideas'], ['The wire moves when the current is switched on', 'That repeats the question']], [Q('Explain why the wire moves when a current flows.', 2)]],
        ['Which answer links its ideas?', [['The air resistance is bigger than the weight, so the skydiver decelerates'], ['The parachute is big. The skydiver is heavy.', 'Two facts with no link between them'], ['The parachute opens and the skydiver slows down', 'That repeats what happens, with no reason'], ['There is air resistance and there is weight', 'Two facts with no link between them']], [Q('Explain why opening a parachute slows a skydiver down.', 2)]],
        ['Which answer links its ideas?', [['The resistance is larger, so the current is smaller'], ['The wire is longer. The current is smaller.', 'Two facts with no link between them'], ['A longer wire has resistance and current', 'No link between the ideas'], ['The ammeter shows a smaller reading', 'That repeats what happens, with no reason']], [Q('Explain why a longer wire gives a smaller current.', 2)]],
        ['Which word links two ideas into an explanation?', [['so'], ['also', 'Also adds a fact, but gives no reason'], ['and', 'And joins facts, but gives no reason'], ['then', 'Then gives an order, not a reason']]],
        ['Which answer links its ideas?', [['The particles move faster, so they hit the walls more often'], ['The particles move. The walls are hit. The gas is hot.', 'Three facts with no link between them'], ['Heating makes the pressure of the gas increase', 'That repeats the question'], ['The gas is heated and the pressure gauge rises', 'Two facts with no link between them']], [Q('Explain why heating a sealed gas raises its pressure.', 2)]]
      ]); },
      count(r) {   // how many separate ideas an answer gives, against the marks on offer
        const [q, m, ans, n, why] = pick(r, [
          ['Explain why the gas pressure rises when the gas is heated.', 3, 'The particles move faster, so they hit the walls more often.', 2, 'Faster particles, and more hits on the walls: two ideas'],
          ['Explain why a skydiver reaches a steady speed.', 3, 'Her speed increases, so the air resistance increases until it equals her weight.', 3, 'Speed rises, air resistance rises, it equals the weight: three ideas'],
          ['Explain why the bulb is dimmer with a second bulb in series.', 2, 'The bulb is dimmer because there are two bulbs.', 0, 'It only repeats the question: no new idea'],
          ['Explain why the trolley slows down on the carpet.', 2, 'Friction acts against its motion.', 1, 'Friction against the motion is one idea'],
          ['Explain how a sealed gas exerts a pressure.', 3, 'The particles hit the walls, and each hit exerts a force on the wall.', 2, 'Hits on the walls, and a force from each hit: two ideas']
        ]);
        const opts = [[String(n)]].concat([0, 1, 2, 3].filter(x => x !== n).map(x => [String(x), why]));
        return Object.assign(inOrder(choice(r, 'S4.4-count', 'How many separate ideas does this answer give?', opts, '')), { key: 'S4.4-count' + q, row: true, texts: false, fig: card([Q(q, m), A(ans)]) });
      },
      score(r) { return marks(r, 'S4.4-score', [
        ['Explain why the pressure of a gas falls when it cools.', ['particles move more slowly', 'fewer collisions with the walls each second'], 'The particles move more slowly.', 1, ['Slower particles is the first mark point', '', 'Nothing about fewer collisions with the walls']],
        ['A magnet is moved into a coil joined to an ammeter. Explain why the ammeter shows a reading.', ['magnetic field lines are cut by the coil', 'a voltage is induced, so there is a current'], 'The coil cuts the field lines, so a voltage is induced.', 2, ['Both mark points are in the answer', 'Both points are there: field lines cut and a voltage induced', '']],
        ['Explain why the bulb is dimmer when a second bulb is added in series.', ['total resistance increases', 'so the current decreases'], 'The first bulb uses up the energy.', 0, ['', '"Uses up the energy" is not on the mark scheme', 'Neither mark point is in the answer']],
        ['Explain why a skydiver reaches a steady speed.', ['air resistance increases with speed', 'until it equals the weight'], 'The air resistance gets bigger until it balances her weight.', 2, ['Both mark points are in the answer', 'Both are there: it increases, and it equals the weight', '']]
      ]); }
    }
  };
  C['S4.5'] = {
    id: 'S4.5', name: 'Compare, and avoid confusions', point: 'S4.5',
    T: {
      compare(r) { return from(r, 'S4.5-compare', [
        ['Which answer compares properly?', [['Alpha is more ionising than beta'], ['Alpha is strongly ionising and is stopped by paper', 'Only alpha is described'], ['Beta is ionising and can pass through paper', 'Only beta is described'], ['Alpha and beta are both ionising radiations', 'That gives no difference']], [Q('Compare the ionising power of alpha and beta radiation.', 1)]],
        ['Which answer compares properly?', [['Copper is a better conductor than plastic'], ['Copper conducts electricity very well indeed', 'Only copper is described'], ['Plastic is an insulator, so it is used on wires', 'Only plastic is described'], ['They are different materials with different uses', 'That does not say how they differ']], [Q('Compare how well copper and plastic conduct electricity.', 1)]],
        ['Which answer compares properly?', [['Steel has a greater density'], ['The steel ball is heavy and hard to lift', 'Only steel is described, and not its density'], ['The wooden ball floats when put in water', 'Only the wooden ball is described'], ['Both balls have the same volume as each other', 'That is given in the question']], [Q('A steel ball and a wooden ball are the same size. Compare their densities.', 1)]],
        ['Which answer compares properly?', [['Sound travels more slowly than light'], ['Light is very fast, about 300 000 000 m/s', 'Only light is described'], ['Sound is a longitudinal wave that needs a medium', 'Only sound is described, and not its speed'], ['Sound and light are both waves that travel', 'That gives no difference']], [Q('Compare the speed of sound and the speed of light in air.', 1)]],
        ['Which answer compares properly?', [['Gamma is the most penetrating'], ['Gamma can pass through thick sheets of aluminium', 'Only gamma is described'], ['Alpha is stopped by paper and beta by aluminium', 'Each is described, but none is compared'], ['All three types of radiation are ionising', 'That gives no difference']], [Q('Compare how penetrating alpha, beta and gamma radiation are.', 1)]]
      ], 'cmp'); },
      repeat(r) { return from(r, 'S4.5-repeat', [
        ['Which answer only repeats the question?', [['The pressure rises because the gas is heated'], ['The particles move faster and hit the walls more often', 'This adds the physics'], ['The particles hit the walls harder', 'This adds the physics'], ['The particles move faster', 'This adds the physics']], [Q('Explain why the pressure rises when the gas is heated.', 2)]],
        ['Which answer only repeats the question?', [['It is brighter as the voltage is bigger'], ['A bigger current flows through it', 'This adds the physics'], ['More energy is transferred each second', 'This adds the physics'], ['The power transferred is greater', 'This adds the physics']], [Q('Explain why the bulb is brighter when the voltage is increased.', 2)]],
        ['Which answer only repeats the question?', [['It reaches a steady speed as it stops speeding up'], ['The air resistance increases as it speeds up', 'This adds the physics'], ['The forces on it become balanced', 'This adds the physics'], ['The resultant force falls to zero', 'This adds the physics']], [Q('Explain why a falling skydiver reaches a steady speed.', 2)]],
        ['Which answer only repeats the question?', [['The water cools because it loses heat as it cools'], ['Energy is transferred to the cooler surroundings', 'This adds the physics'], ['The thermal store of the water decreases', 'This adds the physics'], ['Evaporation takes energy from the water', 'This adds the physics']], [Q('Explain why a cup of hot water cools down.', 2)]]
      ]); },
      confuse(r) { return from(r, 'S4.5-confuse', [
        ['Which is right about a motor?', [['Its current\'s field and the magnet\'s field interact'], ['The coil cuts field lines, which induces a voltage', 'That is a generator, not a motor'], ['The magnet attracts the copper of the coil', 'Copper is not magnetic'], ['The current is used up as it goes round the coil', 'Current is not used up']]],
        ['Which is right about a series circuit?', [['The current is the same all the way round'], ['The current is used up a little by each bulb', 'Current is not used up: energy is transferred'], ['The current is biggest next to the battery', 'It is the same all the way round'], ['The current only reaches the first bulb', 'It flows all the way round']]],
        ['Which is right about gas pressure?', [['The particles collide with the walls'], ['The particles collide with each other, which is the pressure', 'Pressure comes from collisions with the walls'], ['The particles stick to the walls of the container', 'They bounce off the walls'], ['The particles get bigger as the gas is heated', 'The particles stay the same size']]],
        ['A person stands near a gamma source. Which is right?', [['They are irradiated, not contaminated'], ['They are contaminated, because the rays reach them', 'Contamination means the source is on or inside the body'], ['They become radioactive and give out gamma rays', 'Being irradiated does not make you radioactive'], ['They are contaminated and irradiated', 'The source is not on or inside them']]],
        ['Which is right about mass and weight?', [['Weight is a force, measured in newtons'], ['Mass is a force, measured in kilograms', 'Mass is not a force: weight is'], ['Weight and mass are the same thing', 'Weight = mass × gravitational field strength'], ['Weight is measured in kilograms', 'Weight is a force, in newtons']]]
      ]); }
    }
  };
  /** long answers to put in order: [question, the four points in a logical order, [wrong order as indexes, why]...] */
  const ORDERS = [
    ['Explain why the coil of a motor turns.', ['The current in the coil has a magnetic field', 'This field interacts with the magnet\'s field', 'There is a force on each side of the coil', 'The forces are in opposite directions, so the coil turns'],
      [[[2, 3, 0, 1], 'The forces come from the fields: start with the current\'s field'], [[1, 0, 3, 2], 'The current\'s field must be there before the fields can interact'], [[3, 2, 1, 0], 'That starts with the result and ends with the cause']]],
    ['Explain why heating a sealed gas raises its pressure.', ['The particles gain kinetic energy and move faster', 'They hit the walls more often', 'So the force on the walls increases', 'Pressure is force per area, so it rises'],
      [[[3, 2, 1, 0], 'That starts with the result and ends with the cause'], [[1, 0, 2, 3], 'The particles must speed up before they hit the walls more often'], [[0, 2, 1, 3], 'More collisions come before the bigger force on the walls']]],
    ['A car moves towards you sounding its horn. Explain why the frequency you hear is higher.', ['The car moves towards you as it sends out each wave', 'So the wavefronts in front bunch up', 'The wavelength is shorter, but the wave speed is the same', 'So by v = f × λ the frequency is higher'],
      [[[1, 0, 3, 2], 'The car\'s movement causes the bunching, so it comes first'], [[3, 2, 1, 0], 'That starts with the result and ends with the cause'], [[0, 2, 1, 3], 'The bunching of the wavefronts is what shortens the wavelength']]],
    ['Explain why a skydiver reaches a steady speed.', ['At first her weight is bigger than the air resistance', 'So she accelerates downwards', 'As her speed rises, the air resistance increases', 'Until it equals her weight, so the resultant force is zero'],
      [[[2, 3, 0, 1], 'Start with the forces at the moment she jumps'], [[0, 2, 1, 3], 'She must speed up before the air resistance can grow'], [[3, 2, 1, 0], 'That starts with the result and ends with the cause']]]
  ];
  C['S4.6'] = {
    id: 'S4.6', name: 'Plan and mark long answers', point: 'S4.6',
    T: {
      plan(r) { return from(r, 'S4.6-plan', [
        ['What helps most before writing a 6-mark answer?', [['Jot down the points in order'], ['Start writing at once to save time', 'Unplanned long answers lose their order'], ['Copy the question out in full first', 'Repeating the question earns nothing'], ['Write one long point in detail', 'Six marks need about six separate points']]],
        ['What is missing?', [['What is measured, how, and in what order'], ['A labelled diagram of the apparatus', 'A diagram helps, but the marks are for the steps'], ['The names of the variables, listed', 'The marks need the steps of the method'], ['A conclusion about what will happen', 'The marks are for the method']], [Q('Describe a method to find the density of a stone.', 6), A('Stone, balance, measuring cylinder, water.')]],
        ['How should a 6-mark explanation end?', [['With the final link to the question'], ['With the question written out again', 'Repeating the question earns nothing'], ['With a list of every key word you know', 'Words earn marks only in linked points'], ['With a new idea that is not explained', 'A point earns its mark only when it is explained']]],
        ['A 6-mark method has its steps out of order. Why does that matter?', [['The method no longer works'], ['It does not matter if all the steps are there', 'The method must work in the order written'], ['Only the first step is marked', 'Every step can earn a mark'], ['Examiners will put the steps in order', 'Only what is written, in that order, is marked']]]
      ]); },
      order(r) {   // the four points get their letters at random, so the right order is not always P, Q, R, S
        const [q, pts, wrong] = pick(r, ORDERS), L = shuffle(r, ['P', 'Q', 'R', 'S']), seq = idx => idx.map(k => L[k]).join(', ');
        const opts = [[seq([0, 1, 2, 3])]].concat(wrong.map(([idx, why]) => [seq(idx), why]));
        const shown = [0, 1, 2, 3].sort((a, b) => L[a] < L[b] ? -1 : 1).map(k => [L[k], pts[k]]);
        return Object.assign(choice(r, 'S4.6-order', 'Which order gives a logical answer?', opts, ''), { key: 'S4.6-order' + q, fig: card([Q(q, 4), ['Points to put in order', shown, 'pts']]) });
      },
      mark(r) { return marks(r, 'S4.6-mark', [
        ['Explain why the skydiver reaches a steady speed.', ['weight acts down', 'air resistance increases with speed', 'until it equals the weight (resultant force zero)'], 'As she falls, the air resistance increases, so she stops speeding up.', 1, ['Air resistance increasing is a mark point', '', '"Falls" does not name her weight, and nothing says the forces balance', 'Weight is never named, and nothing says the forces balance']],
        ['Explain why the frequency you hear is higher as the car comes towards you.', ['wavefronts bunch up in front', 'wavelength shorter', 'so frequency higher (wave speed the same)'], 'The wavelength is shorter so the frequency is higher.', 2, ['Two mark points are in the answer', 'Both the shorter wavelength and the higher frequency are there', '', 'Nothing says the wavefronts bunch up']],
        ['Explain how a sealed gas exerts a pressure on its container.', ['particles move randomly', 'collide with the walls', 'each collision exerts a force (pressure = force ÷ area)'], 'The particles collide with each other, which pushes on the container.', 0, ['', 'Collisions with each other are not on the mark scheme', 'Neither the walls nor the force on them is in the answer', 'No mark point is met']],
        ['Explain why the trolley\'s acceleration doubles when the force is doubled.', ['resultant force is doubled', 'acceleration is proportional to resultant force', 'mass stays the same (a = F ÷ m)'], 'The resultant force is doubled, and by a = F ÷ m with the same mass, the acceleration doubles.', 3, ['Every mark point is in the answer', 'More than one point is there', 'The same mass is there too', '']]
      ], 'Mark this answer. How many marks?'); }
    }
  };

  /* ================= K15 Precise language ================= */
  C['S4.7'] = {
    id: 'S4.7', name: 'Increase, decrease, compare, rate', point: 'S4.7',
    T: {
      frame(r) { return from(r, 'S4.7-frame', [
        ['More force stretches a spring further. Which describes this precisely?', [['As the force increases, the extension increases'], ['As the force increases, the extension decreases', 'More force stretches it further: the extension increases'], ['The spring gets bigger with more force on it', 'Name the quantity: extension'], ['Force and extension are linked to each other', 'Say how: as one increases, the other increases']]],
        ['A longer wire gives a smaller current. Which describes this precisely?', [['As the length increases, the current decreases'], ['As the length increases, the current increases', 'A longer wire gives a smaller current'], ['The current goes down when the wire is long', 'Say how it changes as the length changes'], ['Length affects the current in the wire', 'Say how: as one increases, the other decreases']]],
        ['A ramp is raised and the trolley takes less time. Which describes this precisely?', [['As the height increases, the time decreases'], ['As the time increases, the height increases', 'Raising the ramp cuts the time: the time decreases'], ['A higher ramp makes the trolley faster', 'Name the quantities: height and time'], ['Height changes the time the trolley takes', 'Say how: as one increases, the other decreases']]],
        ['A hotter gas has a higher pressure. Which describes this precisely?', [['As the temperature increases, the pressure increases'], ['As the temperature increases, the pressure decreases', 'A hotter gas has a higher pressure'], ['The gas pushes more when it is hot', 'Name the quantities: temperature and pressure'], ['Temperature and pressure are connected', 'Say how: as one increases, the other increases']]],
        ['A thicker wire has a smaller resistance. Which describes this precisely?', [['As the thickness increases, the resistance decreases'], ['As the thickness increases, the resistance increases', 'A thicker wire has a smaller resistance'], ['Thick wires are better than thin wires', 'Name the quantities and how they change'], ['The wire gets less resistance', 'Say what it changes with']]]
      ]); },
      compare(r) { return from(r, 'S4.7-compare', [
        ['Which compares aluminium and steel precisely?', [['Aluminium has a lower density than steel'], ['Aluminium is lighter than steel', '"Lighter" is vague: name the quantity, density'], ['Aluminium is a light metal and steel is heavy', 'No comparison word: compare the two directly'], ['Steel has more density in it than aluminium', 'Density is greater or lower, not "more in it"']]],
        ['Which compares the two cups precisely?', [['Cup A cools at a greater rate than cup B'], ['Cup A is cold and cup B is still quite hot', 'No comparison word: compare the two directly'], ['Cup A loses more heat energy as it cools', 'Heat is not a store: say which cools faster'], ['Cup A is colder because it cools', 'That repeats itself and compares nothing']], [Q('Cup A falls 20 °C in 5 minutes, cup B 10 °C. Compare how they cool.', 1)]],
        ['Which compares the two waves precisely?', [['Wave A has a longer wavelength than wave B'], ['Wave A is a long wave and wave B is short', 'No comparison word: compare the two directly'], ['Wave A is bigger than wave B', '"Bigger" is vague: name the quantity, wavelength'], ['Wave A has more wave in it than wave B', 'Name the quantity: wavelength']]],
        ['Which compares the two springs precisely?', [['Spring B extends more than spring A'], ['Spring B is stretchy and spring A is stiff', 'No comparison word: compare the two directly'], ['Spring B is bigger than spring A', '"Bigger" is vague: name the quantity, extension'], ['Spring B goes further when it is pulled', 'Name the quantity and compare it with spring A']], [Q('The same force stretches spring A by 2 cm and spring B by 5 cm. Compare the springs.', 1)]]
      ], 'cmp'); },
      rate(r) { return from(r, 'S4.7-rate', [
        ['A curve rises but gets less steep. Which describes it?', [['It increases at a decreasing rate'], ['It increases at an increasing rate', 'The curve gets less steep, so the rate decreases'], ['It increases at a constant rate', 'A constant rate means a straight line'], ['It decreases at a decreasing rate', 'The curve still rises']]],
        ['A straight line rises from the origin. Which describes it?', [['It increases at a constant rate'], ['It increases at a decreasing rate', 'A straight line has the same gradient all the way'], ['It increases at an increasing rate', 'A straight line has the same gradient all the way'], ['It stays constant as it rises', 'It rises, so it is not constant']]],
        ['A curve falls quickly, then more slowly. Which describes it?', [['It decreases at a decreasing rate'], ['It decreases at a constant rate', 'The curve gets less steep, so the rate changes'], ['It decreases at an increasing rate', 'It falls more slowly, so the rate decreases'], ['It increases at a decreasing rate', 'The curve falls']]],
        ['A curve rises slowly, then more and more steeply. Which describes it?', [['It increases at an increasing rate'], ['It increases at a decreasing rate', 'It gets steeper, so the rate increases'], ['It increases at a constant rate', 'A constant rate means a straight line'], ['It decreases at an increasing rate', 'The curve rises']]]
      ]); },
      data(r) { return from(r, 'S4.7-data', [
        ['Which describes the temperature precisely?', [['It increases at a decreasing rate, then stays the same'], ['It increases at a constant rate', 'It rises by 15, then 10, then 5: the rate falls'], ['It increases at an increasing rate', 'It rises by 15, then 10, then 5: the rate falls'], ['It increases, then it decreases', 'It never falls: it levels off at 50 °C']], [Q('Temperature each minute: 20, 35, 45, 50, 50 °C. Describe how it changes.', 2)]],
        ['Which describes the extension precisely?', [['It increases at a constant rate'], ['It increases at a decreasing rate', 'It rises by 2 cm for each 1 N, the same each time'], ['It increases at an increasing rate', 'It rises by 2 cm for each 1 N, the same each time'], ['It stays the same', 'It rises each time']], [Q('Extension for 1, 2, 3, 4 N: 2, 4, 6, 8 cm. Describe how the extension changes.', 2)]],
        ['Which describes the count rate precisely?', [['It decreases at a decreasing rate'], ['It decreases at a constant rate', 'It falls by 400, then 200, then 100: the rate falls'], ['It decreases at an increasing rate', 'It falls by less each time'], ['It increases at a decreasing rate', 'It falls']], [Q('Count rate each hour: 800, 400, 200, 100 counts/min. Describe how it changes.', 2)]],
        ['Which describes the speed precisely?', [['It increases at a constant rate, then stays the same'], ['It increases at a decreasing rate', 'It rises by 3 m/s each second, the same each time'], ['It increases, then it decreases', 'It stays at 9 m/s at the end'], ['It increases at an increasing rate', 'It rises by 3 m/s each second, the same each time']], [Q('Speed each second: 0, 3, 6, 9, 9 m/s. Describe how it changes.', 2)]]
      ]); }
    }
  };
  C['S4.8'] = {
    id: 'S4.8', name: 'The exact words examiners expect', point: 'S4.8',
    T: {
      word(r) { return from(r, 'S4.8-word', [
        ['"The ___ of the ball acts downwards." Which word gets the mark?', [['weight'], ['gravity', 'Gravity is not a force name: the force is weight'], ['mass', 'Mass is in kg, not a force'], ['pull', 'Too vague: name the force, weight']]],
        ['"In fission, a uranium ___ splits." Which word gets the mark?', [['nucleus'], ['atom', 'It is the nucleus that splits'], ['electron', 'Electrons do not split'], ['molecule', 'It is the nucleus that splits']]],
        ['"The half-life is the time for the ___ to halve." Which word gets the mark?', [['activity'], ['size', 'Too vague: the activity, or the number of nuclei, halves'], ['mass', 'The activity, or the number of nuclei, halves'], ['energy', 'The activity, or the number of nuclei, halves']]],
        ['"The mass is measured with a ___." Which word gets the mark?', [['balance'], ['scale', 'A balance is the instrument: "scale" does not name one'], ['ruler', 'A ruler measures length'], ['meter', 'Too vague: name the instrument, a balance']]],
        ['"Transverse: oscillations are ___ to the direction of energy transfer." Which word?', [['at 90°'], ['parallel', 'That is a longitudinal wave'], ['opposite', 'At 90°, or perpendicular, is the phrase'], ['equal', 'At 90°, or perpendicular, is the phrase']]],
        ['"Moving the magnet into the coil ___ a voltage." Which word gets the mark?', [['induces'], ['makes', 'Too vague: the voltage is induced'], ['stores', 'The coil does not store a voltage'], ['uses', 'The voltage is induced, not used']]]
      ]); },
      store(r) { return from(r, 'S4.8-store', [
        ['A ball is lifted. Which names the energy store precisely?', [['The gravitational store of the ball increases'], ['The ball gains potential as it is lifted up', 'Name the store fully: gravitational'], ['Heat energy is stored in the ball as it rises', 'Heat is not a store'], ['The energy of the ball goes up as it rises', 'Name the store and what it belongs to']]],
        ['A kettle heats water. Which names the energy store precisely?', [['The thermal store of the water increases'], ['The heat store of the water increases', 'Heat is not a store: thermal is'], ['The water gains energy from the kettle', 'Name the store: thermal'], ['The electrical store of the water increases', 'There is no electrical store: it is thermal']]],
        ['A car brakes to a stop. Where does its kinetic energy go?', [['To the thermal store of the brakes'], ['It is used up by the brakes as the car stops', 'Energy is never used up: it is transferred'], ['It turns into heat in the brakes', 'Name the store: the thermal store of the brakes'], ['It is lost from the car and disappears', 'Energy is never lost: it is transferred']]],
        ['A stretched spring is let go. Which names the energy store precisely?', [['The elastic store of the spring decreases'], ['The spring loses its stretch energy', 'Name the store: elastic'], ['The potential of the spring goes down', 'Name the store fully: elastic'], ['The spring\'s tension store decreases', 'There is no tension store: it is elastic']]]
      ]); },
      pair(r) { return from(r, 'S4.8-pair', [
        ['Which word means the source is on or inside the body?', [['Contamination'], ['Irradiation', 'Irradiation means exposed to radiation from outside'], ['Ionisation', 'Ionisation is what the radiation does to atoms'], ['Absorption', 'Absorption is radiation being taken in by a material']]],
        ['Which word means exposed to radiation from outside the body?', [['Irradiation'], ['Contamination', 'Contamination means the source is on or inside the body'], ['Ionisation', 'Ionisation is what the radiation does to atoms'], ['Absorption', 'Absorption is radiation being taken in by a material']]],
        ['A force in newtons pulls a ball towards Earth. Which word names it?', [['Weight'], ['Mass', 'Mass is measured in kg, not newtons'], ['Gravity', 'Gravity is not a force name: the force is weight'], ['Density', 'Density is mass per volume']]],
        ['Energy passes through a metal spoon by particles vibrating. What is it called?', [['Conduction'], ['Convection', 'Convection is a fluid moving'], ['Radiation', 'Radiation needs no particles'], ['Evaporation', 'Evaporation is a liquid turning to gas']]]
      ]); },
      mark(r) { return marks(r, 'S4.8-mark', [
        ['Name the force that pulls the apple to the ground.', ['weight'], 'Gravity', 0, ['', 'Gravity is not a force name: only "weight" gets the mark']],
        ['What splits in fission?', ['the nucleus (of uranium)'], 'The atom splits into two smaller atoms.', 0, ['', 'It must be the nucleus that splits, not the atom']],
        ['What does the half-life of a source mean?', ['time for the activity (or number of nuclei) to halve'], 'The time for the activity to fall to half.', 1, ['"Fall to half" says the same as "halve"', '']],
        ['Which instrument measures the mass of the stone?', ['balance'], 'Scales', 0, ['', 'A balance is the instrument: "scales" does not name one']]
      ], 'How many marks does it get?'); }
    }
  };
  C['S4.9'] = {
    id: 'S4.9', name: 'Replace vague words', point: 'S4.9',
    T: {
      vague(r) { return from(r, 'S4.9-vague', [
        ['Which improvement says exactly what to do?', [['Repeat each timing three times and find the mean'], ['Repeat the experiment again to make it better', 'Say what is done with the repeats: find the mean'], ['Be more careful when the stopwatch is used', 'Too vague: say what to change'], ['Make it a fair test by keeping things the same', 'Too vague: name the variable to keep the same']], [Q('The times for a ball falling 2 m vary. Suggest an improvement.', 1)]],
        ['Which answer replaces "it causes pollution" precisely?', [['Burning coal releases carbon dioxide'], ['It is bad for the environment and for people', 'Too vague: name the gas released'], ['It makes a lot of smoke come out', 'Say what is released and what it does'], ['It harms the planet and the air we breathe', 'Too vague: name the gas released']], [Q('Give one disadvantage of a coal power station.', 1)]],
        ['Which answer replaces "human error" precisely?', [['The stopwatch was started late after the ball was let go'], ['The person timing made a mistake with the stopwatch', 'Say what the mistake was'], ['The readings were not taken accurately enough', 'Say which reading was wrong, and why'], ['Human reaction time affected the experiment', 'Say what it did: the stopwatch started late']], [Q('Suggest why the measured time was too short.', 1)]],
        ['Which answer replaces "make it a fair test" precisely?', [['Keep the mass of water the same'], ['Keep everything the same each time it is done', 'Name the variable to keep the same'], ['Do the experiment properly and carefully', 'Too vague: name a control variable'], ['Use the same method and the same people', 'Name the variable to keep the same']], [Q('Name one variable to control when heating water with different heaters.', 1)]],
        ['Which answer replaces "it got bigger" precisely?', [['The extension of the spring increased'], ['The spring got bigger and stretched more', '"Bigger" is vague: name the quantity, extension'], ['The spring grew longer when pulled', 'Name the quantity: extension'], ['The size of the spring got larger', '"Size" is vague: name the quantity, extension']], [Q('A larger force is put on the spring. What happens?', 1)]]
      ]); },
      rewrite(r) { return from(r, 'S4.9-rewrite', [
        ['Which rewrite gets the mark?', [['The ice has a lower density than the water'], ['The ice weighs less than the water', '"Weighs less" depends on the amount: compare densities'], ['The ice has less mass than the water', 'Mass depends on the amount: compare densities'], ['The ice is less heavy than water is', '"Heavy" is vague: compare densities']], [Q('Explain why ice floats on water.', 1), A('The ice is lighter.')]],
        ['Which rewrite gets the mark?', [['The volume of the air increases'], ['The air expands a lot inside it', '"Expands a lot" is vague: name the quantity, volume'], ['The size of the air increases', '"Size" is vague: name the quantity, volume'], ['The amount of air increases', 'No air is added: its volume increases']], [Q('The balloon is warmed. What happens to the air inside?', 1), A('The air gets bigger.')]],
        ['Which rewrite gets the mark?', [['Its acceleration increases'], ['Its speed of acceleration increases', 'Acceleration is already a rate: just "acceleration increases"'], ['Its velocity is bigger', 'A bigger force changes the acceleration, not just the velocity'], ['It gains more speed over time', 'Name the quantity: acceleration']], [Q('A bigger force acts on the trolley. What happens to it?', 1), A('It goes faster quicker.')]],
        ['Which rewrite gets the mark?', [['The current in the circuit decreases'], ['The electricity in the circuit goes down', '"Electricity" is vague: name the quantity, current'], ['The power of the current decreases', 'Name the quantity that the ammeter shows: current'], ['The circuit has less electricity flowing', '"Electricity" is vague: name the quantity, current']], [Q('A resistor with more resistance is put in. What happens?', 1), A('Less electricity flows.')]]
      ]); }
    }
  };

  C.S4 = { name: 'Exam technique', points: ['S4.1', 'S4.2', 'S4.3', 'S4.4', 'S4.5', 'S4.6', 'S4.7', 'S4.8', 'S4.9'] };
  Object.assign(C.LEVEL, {
    'S4.1': { means: 1, plot: 2, calc: 2, show: 3 }, 'S4.2': { which: 1, answer: 2, missing: 3 }, 'S4.3': { means: 1, follow: 2, judge: 3 },
    'S4.4': { ideas: 1, linked: 2, count: 2, score: 3 }, 'S4.5': { compare: 1, repeat: 2, confuse: 2 }, 'S4.6': { plan: 1, order: 3, mark: 3 },
    'S4.7': { frame: 1, compare: 1, rate: 2, data: 3 }, 'S4.8': { word: 1, pair: 2, store: 2, mark: 3 }, 'S4.9': { vague: 2, rewrite: 3 } });
  const S = (id, name, points, o) => C.star(id, name, points, o, 'Exam technique');
  Object.assign(C.STARS, {
    K11: S('K11', 'Command words', ['S4.1', 'S4.2', 'S4.3'], { choice: 1, idCap: 1, groupCap: 1, hardFirst: true }),
    K12: S('K12', 'Explanations and extended answers', ['S4.4', 'S4.5', 'S4.6'], { choice: 1, idCap: 1, groupCap: 1, hardFirst: true }),
    K15: S('K15', 'Precise language', ['S4.7', 'S4.8', 'S4.9'], { choice: 1, idCap: 1, groupCap: 1, hardFirst: true })
  });
})();
