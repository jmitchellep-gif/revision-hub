/* Questions for the S4 Exam technique skill points, and the three core skill stars built from them (K11, K12, K15).
   Same shape as checks-s1.js: COSMOS_CHECK[point].T[name](r) -> one skills.js item, COSMOS_CHECK.STARS[K].items(r, mix).
   Command word meanings follow Pearson's list (4PH1 specification, Issue 4, Appendix 5). The slips and the wording that
   earns marks come from the examiner reports (docs/skill-ladders.md, topics 11, 12 and 15). Every student answer shown
   is made up. A question shown with an answer to judge sits in a card beside the choices. */
(function () {
  'use strict';
  const C = window.COSMOS_CHECK;
  const { pick, shuffle, choice, esc } = C.lib;

  /** the exam question (and a student's answer, a mark scheme) shown beside the choices */
  const keep = t => esc(t).replace(/\S+(?: [+−×÷=] \S+)+/g, m => '<span class="eqn">' + m + '</span>').replace(/(\d) (?=[A-Za-zΩ°])/g, '$1\u00a0');   // an equation never breaks, and a value never parts from its unit
  const card = parts => '<div class="qcard">' + parts.map(([h, t, cls]) => '<div class="qc' + (cls ? ' ' + cls : '') + '"><p class="qh">' + esc(h) + '</p>' +
    (Array.isArray(t) ? '<ul>' + t.map(x => '<li>' + (Array.isArray(x) ? '<b>' + esc(x[0]) + '</b>' + keep(x[1]) : keep(x)) + '</li>').join('') + '</ul>' : '<p>' + keep(t) + '</p>') + '</div>').join('') + '</div>';
  /** a choice question from a list: [stem, [[right], [wrong, why], ...], card parts?, say?] */
  const from = (r, id, list) => {
    const [stem, opts, parts, say] = pick(r, list), it = choice(r, id, stem, opts, say || '');
    const short = it.opts.every(o => o.t.length <= 9);   // marks, single words: one row of buttons
    return Object.assign(it, { key: id + stem + (parts ? JSON.stringify(parts[0]) : '') }, parts ? { fig: card(parts) } : {}, short ? { row: true, texts: false } : {});
  };
  /** long answers to put in order: [question, the four points in a logical order, [wrong order as indexes, why]...] */
  const ORDERS = [
    ['Explain why the coil of a motor turns.', ['The current in the coil has a magnetic field', 'This field interacts with the magnet\'s field', 'There is a force on each side of the coil', 'The forces are in opposite directions, so the coil turns'],
      [[[2, 3, 0, 1], 'The forces come from the fields: start with the current\'s field'], [[1, 0, 3, 2], 'The current\'s field must be there before the fields can interact'], [[3, 2, 1, 0], 'That starts with the result and ends with the cause']]],
    ['Explain why heating a sealed gas raises its pressure.', ['The particles gain kinetic energy and move faster', 'They hit the walls more often', 'So the force on the walls increases', 'Pressure is force per area, so it rises'],
      [[[3, 2, 1, 0], 'That starts with the result and ends with the cause'], [[1, 0, 2, 3], 'The particles must speed up before they hit the walls more often'], [[0, 2, 1, 3], 'More collisions come before the bigger force on the walls']]],
    ['A car moves towards you sounding its horn. Explain why the note is higher.', ['The car moves towards you as it sends out each wave', 'So the wavefronts in front bunch up', 'The wavelength is shorter, but the wave speed is the same', 'So by v = f × λ the frequency is higher'],
      [[[1, 0, 3, 2], 'The car\'s movement causes the bunching, so it comes first'], [[3, 2, 1, 0], 'That starts with the result and ends with the cause'], [[0, 2, 1, 3], 'The bunching of the wavefronts is what shortens the wavelength']]]
  ];
  const Q = (t, m) => ['Exam question' + (m ? ' (' + m + (m === 1 ? ' mark)' : ' marks)') : ''), t];
  const A = t => ['Student answer', t, 'ans'];
  const MS = list => ['Mark scheme', list, 'ms'];

  /* ================= K11 Command words ================= */
  C['S4.1'] = {
    id: 'S4.1', name: 'State, calculate, draw and plot', point: 'S4.1',
    T: {
      means(r) { return from(r, 'S4.1-means', [
        ['Which command word asks for an approximate value?', [['Estimate'], ['Calculate', 'Calculate wants an exact numerical answer, with working'], ['State', 'State asks you to recall a fact'], ['Identify', 'Identify asks you to pick information from what you are given']]],
        ['Which command word asks you to pick information from a table or diagram?', [['Identify'], ['Estimate', 'Estimate asks for an approximate value'], ['Calculate', 'Calculate wants a numerical answer, with working'], ['Sketch', 'Sketch asks for a freehand drawing']]],
        ['Which command word wants a numerical answer with the working shown?', [['Calculate'], ['State', 'State asks you to recall a fact'], ['Identify', 'Identify asks you to pick information from what you are given'], ['Name', 'Name asks you to recall a fact']]],
        ['Which command word wants a freehand graph with labelled axes and no scale?', [['Sketch'], ['Plot', 'Plot means marking points from data, then a line of best fit'], ['Draw', 'Draw means a diagram, using a ruler or freehand'], ['Complete', 'Complete means filling in a table or diagram you are given']]],
        ['Give, State and Name: what do they all ask for?', [['A fact you recall'], ['A reason why', 'That is Explain or Give a reason'], ['A value you work out', 'That is Calculate'], ['An account of what happens', 'That is Describe']]]
      ]); },
      plot(r) { return from(r, 'S4.1-plot', [
        ['The question says "Plot a graph". What must your graph have?', [['Points marked from the data and a line of best fit'], ['A freehand line with no points', 'That is a sketch'], ['Points joined dot to dot', 'Plot means a line of best fit, not dot to dot'], ['Only the points', 'Plot also needs the line of best fit']]],
        ['The question says "Sketch a graph". What must your graph have?', [['A line and labelled axes, with no scale'], ['Points plotted on a scale', 'That is Plot'], ['A ruled line through the origin', 'A sketch is freehand, and it may not pass through the origin'], ['A table of values', 'A sketch is a drawing, not a table']]],
        ['Which graph question needs a scale on the axes, if one is not printed?', [['Plot'], ['Sketch', 'The axes of a sketch are not scaled'], ['Describe', 'Describe asks for words, not a graph'], ['State', 'State asks you to recall a fact']]]
      ]); },
      show(r) { return from(r, 'S4.1-show', [
        ['"Show that the current is about 0.5 A." Which answer gets full marks?', [['12 ÷ 25 = 0.48 A'], ['0.5 A', 'Show that needs the working, and a value to more figures than the one given'], ['0.48 A', 'The working must be shown'], ['I = V ÷ R, so about 0.5 A', 'The numbers must go in, and the answer needs more figures than the one given']], [Q('A 12 V supply is across a 25 Ω resistor. Show that the current is about 0.5 A.', 2)]],
        ['"Show that the weight is about 20 N." Which answer gets full marks?', [['2.1 × 9.8 = 20.58 N'], ['20 N', 'Show that needs the working, and a value to more figures than the one given'], ['About 20 N', 'The working must be shown, ending on a value with more figures'], ['W = m × g, so 20 N', 'The numbers must go in, and the answer needs more figures than 20']], [Q('A 2.1 kg bag is lifted. Show that its weight is about 20 N.', 2)]],
        ['What does a "Show that" answer end with?', [['A value to more figures than the one given'], ['The value in the question, copied', 'You must show that it is true, with working and a value to more figures'], ['A sentence saying it is true', 'The marks are for the working and a value with more figures'], ['A rounded value', 'Rounding back to the given value hides the check']]]
      ]); },
      calc(r) { return from(r, 'S4.1-calc', [
        ['"Calculate the speed." The student wrote 4 m/s only. Is that full marks?', [['Yes, if it is right, but working could earn marks if it is wrong'], ['No, Calculate always needs a sentence', 'A sentence is not needed: the value and unit are'], ['No, the unit is not needed', 'The unit is part of the answer'], ['Yes, and working never earns marks', 'Working earns method marks when the answer is wrong']]],
        ['"Calculate the energy" is worth 3 marks. What should you write?', [['The equation, the numbers put in, then the answer and unit'], ['Only the answer, to save time', 'If the answer is wrong, the working could still earn marks'], ['A sentence explaining energy', 'Calculate wants a value, with working'], ['The answer without a unit', 'Give the unit with the answer']]],
        ['"Determine the gradient." What must your answer include?', [['A value worked out from the graph'], ['A word such as steep', 'Determine needs a quantity worked out from what you are given'], ['A sketch of the graph', 'The graph is given: work out a value from it'], ['The equation only', 'Determine needs the value itself']]]
      ]); }
    }
  };
  C['S4.2'] = {
    id: 'S4.2', name: 'Describe or explain', point: 'S4.2',
    T: {
      which(r) { return from(r, 'S4.2-which', [
        ['Which question needs a reason in the answer?', [['Explain why the kettle switches off.'], ['Describe how the kettle is used.', 'Describe asks for an account, with no reason needed'], ['State the power of the kettle.', 'State asks you to recall a fact'], ['Name the energy store that increases.', 'Name asks you to recall a fact']]],
        ['Which question asks what happens, without asking why?', [['Describe how the reading changes.'], ['Explain why the reading changes.', 'Explain asks for the reason'], ['Give a reason for the change.', 'That asks for the reason'], ['Justify your answer.', 'Justify asks for evidence that supports an answer']]],
        ['What does an "Explain" answer need that a "Describe" answer does not?', [['A reason, such as "because …" or "so …"'], ['More numbers', 'Numbers can help, but a reason is what Explain needs'], ['A diagram', 'A diagram can help, but a reason is what Explain needs'], ['Longer sentences', 'Length earns nothing: the reason does']]]
      ]); },
      answer(r) { return from(r, 'S4.2-answer', [
        ['Which answer explains?', [['The air resistance grows until it equals the weight'], ['The skydiver speeds up, then moves at a steady speed', 'This describes what happens, not why'], ['It reaches terminal velocity', 'This names what happens, not why'], ['The speed rises, then stays the same', 'This describes the change, not why']], [Q('Explain why a skydiver reaches a steady speed.', 2)]],
        ['Which answer explains?', [['The wire\'s resistance increases, so the current is smaller'], ['The current goes down', 'This describes the change, not why'], ['The ammeter reading falls', 'This describes the change, not why'], ['The current decreases as the wire gets longer', 'This describes the pattern, not why']], [Q('A longer wire is used. Explain why the current falls.', 2)]],
        ['Which answer describes?', [['It rises quickly, then more slowly, then levels off'], ['It rises because the water gains energy', 'This gives a reason, so it explains'], ['It stops rising because the water boils', 'This gives a reason, so it explains'], ['It levels off because energy goes to the surroundings', 'This gives a reason, so it explains']], [Q('Describe how the temperature of the water changes.', 2)]]
      ]); },
      missing(r) { return from(r, 'S4.2-missing', [
        ['It scored 1 of 2. What is missing?', [['Why: the same force acts on a smaller area'], ['A unit for pressure', 'No value is asked for'], ['That the nail is sharp', 'The question already says that'], ['That the nail is made of metal', 'That does not explain the pressure']],
          [Q('Explain why the pressure under a pointed nail is higher than under a flat one.', 2), A('The pressure under the point is bigger.')]],
        ['It scored 1 of 2. What is missing?', [['Why: the particles hit the walls more often'], ['A unit for pressure', 'No value is asked for'], ['That the gas gets hotter', 'The question already says that'], ['That the particles are small', 'That does not explain the pressure']],
          [Q('Explain why the gas pressure increases when the gas is heated.', 2), A('The particles move faster.')]]
      ]); }
    }
  };
  C['S4.3'] = {
    id: 'S4.3', name: 'Suggest, justify, evaluate', point: 'S4.3',
    T: {
      means(r) { return from(r, 'S4.3-means', [
        ['Which command word asks for an expected result?', [['Predict'], ['Justify', 'Justify asks for evidence that supports an answer'], ['Deduce', 'Deduce asks for a conclusion from the information given'], ['Evaluate', 'Evaluate asks for a judgement from strengths and weaknesses']]],
        ['Which command word asks for evidence that supports an answer?', [['Justify'], ['Predict', 'Predict asks for an expected result'], ['Design', 'Design asks you to plan a method'], ['Suggest', 'Suggest asks you to use your physics in a new situation']]],
        ['Which command word asks you to plan a method?', [['Design'], ['Discuss', 'Discuss asks you to explore every side of an issue'], ['Deduce', 'Deduce asks for a conclusion from the information given'], ['Comment on', 'Comment on asks for a judgement from data']]],
        ['Which command word asks for a conclusion from the information given?', [['Deduce'], ['Predict', 'Predict asks for an expected result'], ['Design', 'Design asks you to plan a method'], ['Suggest', 'Suggest asks you to use your physics in a new situation']]],
        ['What must an "Evaluate" answer end with?', [['A judgement backed by the evidence'], ['A list of facts', 'Evaluate needs a judgement at the end'], ['Only the advantages', 'Weigh both sides, then judge'], ['A new question', 'Evaluate needs a judgement at the end']]],
        ['What does "Suggest" ask you to do?', [['Use your physics to propose an answer in a new situation'], ['Recall a fact word for word', 'That is State'], ['Copy a value from the table', 'That is Identify'], ['Give an expected result', 'That is Predict']]]
      ]); },
      follow(r) { return from(r, 'S4.3-follow', [
        ['Which answer uses ideas about forces?', [['The friction force is smaller, so it decelerates less'], ['It is smoother, so it goes faster', 'That gives no idea about forces'], ['It has more kinetic energy', 'That uses energy, not forces'], ['The ice is slippery', 'That gives no idea about forces']], [Q('A puck slides further on ice than on carpet. Use ideas about forces to explain why.', 2)]],
        ['Which answer uses the data?', [['Doubling the mass from 1 kg to 2 kg halves the acceleration'], ['A bigger mass makes it slower', 'That uses no values from the data'], ['Mass and acceleration are linked', 'That uses no values from the data'], ['F = m × a', 'The data must be used, not only the equation']], [Q('With a force of 4 N, a 1 kg trolley accelerates at 4 m/s² and a 2 kg trolley at 2 m/s². Use the data to describe how mass affects acceleration.', 2)]],
        ['Which answer uses ideas about particles?', [['The particles hit the walls more often, so the pressure rises'], ['The gas gets hotter, so the pressure rises', 'That gives no idea about particles'], ['Pressure goes up with temperature', 'That gives no idea about particles'], ['The container is sealed', 'That gives no idea about particles']], [Q('Use ideas about particles to explain why heating a sealed gas raises its pressure.', 2)]]
      ]); },
      discuss(r) { return from(r, 'S4.3-discuss', [
        ['Which point would get a mark?', [['No carbon dioxide is released while it generates'], ['Wind turbines are cheap', 'Cost is never given a mark: give an environmental or reliability point'], ['They are expensive to build', 'Cost is never given a mark: give an environmental or reliability point'], ['They are good for the planet', 'Too vague: say what is better, such as no carbon dioxide']], [Q('Discuss the advantages and disadvantages of wind turbines.', 4)]],
        ['Which point would get a mark?', [['It gives no electricity when the wind is too slow'], ['It costs a lot of money', 'Cost is never given a mark: give an environmental or reliability point'], ['It is bad for the environment', 'Too vague: say what the harm is'], ['Some people do not like it', 'Too vague: say what the problem is']], [Q('Discuss the disadvantages of wind turbines.', 3)]],
        ['What does a "Discuss" answer need?', [['Points on more than one side, with reasons'], ['Only the advantages', 'Discuss explores every side of the issue'], ['One word', 'Discuss needs several points with reasons'], ['A calculation', 'Discuss needs reasoned points']]]
      ]); }
    }
  };

  /* ================= K12 Explanations and extended answers ================= */
  C['S4.4'] = {
    id: 'S4.4', name: 'One linked idea per mark', point: 'S4.4',
    T: {
      ideas(r) { return from(r, 'S4.4-ideas', [
        ['An "Explain" question is worth 3 marks. How many ideas should you give?', [['3 linked ideas'], ['1 idea', 'One idea earns at most one mark'], ['2 ideas', 'Use the marks as a guide: 3 marks, 3 ideas'], ['6 ideas', 'More than the marks wastes time: 3 linked ideas']]],
        ['An "Explain" question is worth 2 marks. How many ideas should you give?', [['2 linked ideas'], ['1 idea', 'One idea earns at most one mark'], ['4 ideas', 'More than the marks wastes time: 2 linked ideas'], ['A whole page', 'Length earns nothing: 2 linked ideas']]]
      ]); },
      linked(r) { return from(r, 'S4.4-linked', [
        ['Which answer links its ideas?', [['The current has a magnetic field, so it pushes on the magnet\'s field'], ['There is a current. There is a magnet.', 'Two facts with no link between them'], ['Motors use magnets and current.', 'No link between the ideas'], ['The wire moves.', 'One fact, no link']], [Q('Explain why the wire moves when a current flows.', 2)]],
        ['Which answer links its ideas?', [['The plastic gains electrons, so it becomes negative'], ['Rubbing. Electrons.', 'Two words with no link between them'], ['It is charged by friction.', 'One idea, no link'], ['The plastic and cloth are rubbed together.', 'That repeats the question']], [Q('A plastic rod is rubbed with a cloth. Explain why the rod becomes negatively charged.', 2)]],
        ['Which word links two ideas into an explanation?', [['so'], ['also', 'Also adds a fact, but gives no reason'], ['and', 'And joins facts, but gives no reason'], ['then', 'Then gives an order, not a reason']]]
      ]); },
      score(r) { return from(r, 'S4.4-score', [
        ['How many marks does this answer score?', [['1 mark'], ['0 marks', 'Slower particles is the first mark point'], ['2 marks', 'Nothing about fewer collisions with the walls'], ['3 marks', 'The question is worth 2 marks']],
          [Q('Explain why the pressure of a gas falls when it cools.', 2), MS(['particles move more slowly', 'fewer collisions with the walls each second']), A('The particles move more slowly.')]],
        ['How many marks does this answer score?', [['2 marks'], ['1 mark', 'Both points are there: field cut and voltage induced'], ['0 marks', 'Both mark points are in the answer'], ['3 marks', 'The question is worth 2 marks']],
          [Q('Explain why a voltage is produced when the magnet moves into the coil.', 2), MS(['magnetic field lines are cut by the coil', 'a voltage is induced']), A('The coil cuts the field lines, so a voltage is induced.')]],
        ['How many marks does this answer score?', [['0 marks'], ['1 mark', '"It uses the energy" is not on the mark scheme'], ['2 marks', 'Neither mark point is in the answer'], ['3 marks', 'The question is worth 2 marks']],
          [Q('Explain why the bulb is dimmer when a second bulb is added in series.', 2), MS(['total resistance increases', 'so the current decreases']), A('The first bulb uses up the energy.')]]
      ]); }
    }
  };
  C['S4.5'] = {
    id: 'S4.5', name: 'Compare, and avoid confusions', point: 'S4.5',
    T: {
      compare(r) { return from(r, 'S4.5-compare', [
        ['Which answer compares properly?', [['Alpha is more ionising than beta'], ['Alpha is ionising', 'Only one thing is described'], ['Beta can pass through paper', 'Only one thing is described'], ['They are both radiation', 'That gives no difference']], [Q('Compare the ionising power of alpha and beta radiation.', 1)]],
        ['Which answer compares properly?', [['Copper is a better conductor than plastic'], ['Copper conducts', 'Only one thing is described'], ['Plastic is an insulator', 'Only one thing is described'], ['They are different', 'That says how they differ in no way']], [Q('Compare how well copper and plastic conduct electricity.', 1)]],
        ['Which answer compares properly?', [['The steel ball has a greater density than the wooden ball'], ['The steel ball is heavy', 'Only one thing is described'], ['The wooden ball floats', 'Only one thing is described'], ['The balls are the same size', 'That is given in the question']], [Q('The balls are the same size. Compare their densities.', 1)]]
      ]); },
      repeat(r) { return from(r, 'S4.5-repeat', [
        ['Which answer only repeats the question?', [['It rises because it is heated'], ['The particles hit the walls more often', 'This adds the physics'], ['The particles hit the walls harder', 'This adds the physics'], ['The particles move faster', 'This adds the physics']], [Q('Explain why the pressure rises when the gas is heated.', 2)]],
        ['Which answer only repeats the question?', [['It is brighter as the voltage is bigger'], ['A bigger current flows', 'This adds the physics'], ['The power is greater', 'This adds the physics'], ['More energy is transferred each second', 'This adds the physics']], [Q('Explain why the bulb is brighter when the voltage is increased.', 2)]]
      ]); },
      confuse(r) { return from(r, 'S4.5-confuse', [
        ['Which is right about a motor?', [['The current\'s field and the magnet\'s field interact, giving a force'], ['The coil cuts field lines, inducing a voltage', 'That is a generator, not a motor'], ['The magnet attracts the copper coil', 'Copper is not magnetic'], ['The current is used up by the coil', 'Current is not used up']]],
        ['Which is right about a series circuit?', [['The current is the same all the way round'], ['The current is used up by each bulb', 'Current is not used up: energy is transferred'], ['The current is biggest near the battery', 'It is the same all the way round'], ['The current flows only to the first bulb', 'It flows all the way round']]],
        ['Which is right about charging a rod by rubbing?', [['Electrons move from one material to the other'], ['Positive charges move onto the rod', 'Only electrons move'], ['Protons are rubbed off the cloth', 'Protons stay in the nuclei'], ['Friction makes new charge', 'Charge is moved, not made']]],
        ['Which is right about the momentum of two trolleys that collide?', [['The total momentum before equals the total after'], ['The total moment before equals the total after', 'A moment is a turning effect, not momentum'], ['Each trolley keeps its own momentum', 'Momentum passes between them: only the total stays the same'], ['The momentum is used up in the collision', 'The total momentum stays the same']]],
        ['Which is right about a person exposed to gamma rays from outside the body?', [['They are irradiated, not contaminated'], ['They are contaminated', 'Contamination means the source is on or inside the body'], ['They become radioactive', 'Being irradiated does not make you radioactive'], ['They are safe from all harm', 'Gamma can still damage cells']]]
      ]); }
    }
  };
  C['S4.6'] = {
    id: 'S4.6', name: 'Plan and mark long answers', point: 'S4.6',
    T: {
      order(r) {   // the four points get their letters at random, so the right order is not always P, Q, R, S
        const [q, pts, wrong] = pick(r, ORDERS), L = shuffle(r, ['P', 'Q', 'R', 'S']), seq = idx => idx.map(k => L[k]).join(', ');
        const opts = [[seq([0, 1, 2, 3])]].concat(wrong.map(([idx, why]) => [seq(idx), why]));
        const shown = [0, 1, 2, 3].sort((a, b) => L[a] < L[b] ? -1 : 1).map(k => [L[k], pts[k]]);
        return Object.assign(choice(r, 'S4.6-order', 'Which order gives a logical answer?', opts, ''), { key: 'S4.6-order' + q, fig: card([Q(q, 4), ['Points to put in order', shown, 'pts']]) });
      },
      mark(r) { return from(r, 'S4.6-mark', [
        ['How many marks does this answer score?', [['1 mark'], ['2 marks', '"Fall" is not "weight": the force must be named'], ['0 marks', 'Air resistance increasing is a mark point'], ['3 marks', 'Weight is never named, and nothing says the forces balance']],
          [Q('Explain why the skydiver reaches a steady speed.', 3), MS(['weight acts down', 'air resistance increases with speed', 'until it equals the weight (resultant force zero)']), A('As she falls, the air resistance increases, so she stops speeding up.')]],
        ['How many marks does this answer score?', [['2 marks'], ['3 marks', 'Nothing says the wavefronts bunch up'], ['1 mark', 'Both the shorter wavelength and the higher frequency are there'], ['0 marks', 'Two mark points are in the answer']],
          [Q('Explain why the note is higher as the car comes towards you.', 3), MS(['wavefronts bunch up in front', 'wavelength shorter', 'so frequency higher (wave speed the same)']), A('The wavelength is shorter so the frequency is higher.')]],
        ['A mark point is only hinted at. Does it score?', [['No, only what is written gets the mark'], ['Yes, if the examiner can guess it', 'Examiners mark only what is written'], ['Yes, if the rest is right', 'Each mark point must be in the answer'], ['Half a mark', 'There are no half marks']]]
      ]); },
      plan(r) { return from(r, 'S4.6-plan', [
        ['What helps most before writing a 6-mark answer?', [['Jot the 6 points in order, then write them out'], ['Start writing at once to save time', 'Unplanned long answers lose their order'], ['Copy the question out first', 'Repeating the question earns nothing'], ['Write one long point', 'Six marks need about six separate points']]],
        ['A 6-mark method answer lists the apparatus only. What is missing?', [['What is measured, how, and in what order'], ['A neater list', 'The marks are for the method, not the list'], ['More apparatus', 'The marks need the steps of the method'], ['A title', 'A title earns nothing']]]
      ]); }
    }
  };

  /* ================= K15 Precise language ================= */
  C['S4.7'] = {
    id: 'S4.7', name: 'Increase, decrease, compare, rate', point: 'S4.7',
    T: {
      frame(r) { return from(r, 'S4.7-frame', [
        ['Which describes the pattern precisely?', [['As the force increases, the extension increases'], ['It goes up', 'Say which quantity changes, and with what'], ['The spring gets bigger', 'Name the quantity: extension'], ['Force and extension are linked', 'Say how: as one increases, the other increases']]],
        ['Which describes the pattern precisely?', [['As the length increases, the current decreases'], ['The current goes down', 'Say what it changes with'], ['A long wire is worse', 'Name the quantities and how they change'], ['Length affects current', 'Say how: as one increases, the other decreases']]],
        ['Which describes the pattern precisely?', [['As the height increases, the time decreases'], ['Higher is faster', 'Name the quantities and how they change'], ['The time gets smaller', 'Say what it changes with'], ['Height changes the time', 'Say how: as one increases, the other decreases']]]
      ]); },
      rate(r) { return from(r, 'S4.7-rate', [
        ['A curve rises but gets less steep. Which describes it?', [['It increases at a decreasing rate'], ['It increases at an increasing rate', 'The curve gets less steep, so the rate decreases'], ['It increases steadily', 'Steadily means a straight line'], ['It decreases', 'The curve still rises']]],
        ['A straight line rises from the origin. Which describes it?', [['It increases at a constant rate'], ['It increases at a decreasing rate', 'A straight line has the same gradient all the way'], ['It levels off', 'A straight line does not level off'], ['It increases at an increasing rate', 'A straight line has the same gradient all the way']]],
        ['A curve falls quickly, then more slowly. Which describes it?', [['It decreases at a decreasing rate'], ['It decreases at a constant rate', 'The curve gets less steep, so the rate changes'], ['It decreases at an increasing rate', 'It falls more slowly, so the rate decreases'], ['It stays the same', 'The curve still falls']]]
      ]); },
      compare(r) { return from(r, 'S4.7-compare', [
        ['Which statement compares the two metals precisely?', [['Aluminium has a lower density than steel'], ['Aluminium is light', 'Compare the two, with a comparison word'], ['Steel is dense', 'Compare the two, with a comparison word'], ['Steel is bigger', 'Name the quantity: density']]],
        ['Which statement compares the two cups precisely?', [['Cup A cools faster than cup B'], ['Cup A is cold', 'Compare the two, with a comparison word'], ['Cup B is hot', 'Compare the two, with a comparison word'], ['Cup A is different', 'Say how it differs: cools faster']]],
        ['Which statement compares the two waves precisely?', [['Wave A has a longer wavelength than wave B'], ['Wave A is long', 'Compare the two, with a comparison word'], ['Wave A is bigger', 'Name the quantity: wavelength'], ['Wave B is short', 'Compare the two, with a comparison word']]]
      ]); }
    }
  };
  C['S4.8'] = {
    id: 'S4.8', name: 'The exact words examiners expect', point: 'S4.8',
    T: {
      word(r) { return from(r, 'S4.8-word', [
        ['"The ___ of the ball acts downwards." Which word gets the mark?', [['weight'], ['gravity', 'Gravity is not a force name: the force is weight'], ['mass', 'Mass is in kg, not a force'], ['heaviness', 'Not a physics word: use weight']]],
        ['"In fission, a uranium ___ splits." Which word gets the mark?', [['nucleus'], ['atom', 'It is the nucleus that splits'], ['electron', 'Electrons do not split'], ['molecule', 'It is the nucleus that splits']]],
        ['"The half-life is the time for the ___ to halve." Which words get the mark?', [['activity'], ['size', 'Too vague: the activity, or the number of nuclei, halves'], ['mass of the source', 'The activity, or the number of nuclei, halves'], ['speed', 'Speed has nothing to do with half-life']]],
        ['"The mass is measured with a ___." Which word gets the mark?', [['balance'], ['scale', '"A scale" is not an instrument: a balance is'], ['ruler', 'A ruler measures length'], ['newtonmeter', 'A newtonmeter measures force']]],
        ['"In a transverse wave the oscillations are ___ to the energy transfer." Which word?', [['perpendicular'], ['parallel', 'That is a longitudinal wave'], ['opposite', 'Perpendicular, at 90°, is the word'], ['equal', 'Perpendicular, at 90°, is the word']]],
        ['"Moving the magnet into the coil ___ a voltage." Which word gets the mark?', [['induces'], ['makes', 'Too vague: the voltage is induced'], ['stores', 'The coil does not store a voltage'], ['uses', 'The voltage is induced, not used']]]
      ]); },
      store(r) { return from(r, 'S4.8-store', [
        ['A ball is lifted. Which answer names the energy store precisely?', [['The gravitational store of the ball increases'], ['The ball gains potential', 'Name the store fully: gravitational'], ['Heat energy is stored', 'Heat is not a store'], ['The energy goes up', 'Name the store and what it belongs to']]],
        ['A kettle heats water. Which answer names the energy store precisely?', [['The thermal store of the water increases'], ['The heat store increases', 'Heat is not a store: thermal is'], ['The water gets energy', 'Name the store: thermal'], ['The kettle\'s power increases', 'Power is not a store']]],
        ['A car brakes to a stop. Where does its kinetic energy go?', [['To the thermal store of the brakes and surroundings'], ['It is used up', 'Energy is never used up: it is transferred'], ['It turns into heat', 'Name the store: the thermal store of the brakes'], ['It disappears', 'Energy is never lost: it is transferred']]]
      ]); },
      pair(r) { return from(r, 'S4.8-pair', [
        ['Which word means the source is on or inside the body?', [['Contamination'], ['Irradiation', 'Irradiation means exposed to radiation from outside'], ['Ionisation', 'Ionisation is what the radiation does to atoms'], ['Half-life', 'Half-life is a time']]],
        ['Which word names the turning effect of a force?', [['Moment'], ['Momentum', 'Momentum is mass × velocity'], ['Weight', 'Weight is a force'], ['Pressure', 'Pressure is force per area']]],
        ['Which particles move when a rod is charged by rubbing?', [['Electrons'], ['Protons', 'Protons stay in the nuclei'], ['Neutrons', 'Neutrons have no charge'], ['Atoms', 'Only the electrons move']]]
      ]); }
    }
  };
  C['S4.9'] = {
    id: 'S4.9', name: 'Replace vague words', point: 'S4.9',
    T: {
      vague(r) { return from(r, 'S4.9-vague', [
        ['Which improvement says exactly what to do?', [['Repeat each reading three times and find the mean'], ['Repeat it', 'A bald "repeat" earns little: say what is done with the repeats'], ['Be more careful', 'Too vague: say what to change'], ['Make it a fair test', 'Too vague: name the variable to keep the same']]],
        ['Which answer replaces "it causes pollution" precisely?', [['Burning coal releases carbon dioxide, a greenhouse gas'], ['It is bad for the environment', 'Too vague: name the gas and its effect'], ['It makes smoke', 'Say what is released and what it does'], ['It harms the planet', 'Too vague: name the gas and its effect']]],
        ['Which answer replaces "human error" precisely?', [['The stopwatch was started late after the ball was let go'], ['Mistakes were made', 'Too vague: say what went wrong'], ['The person was slow', 'Say which reading was affected and how'], ['It was not accurate', 'Say what caused the error']]],
        ['Which answer replaces "make it a fair test" precisely?', [['Keep the mass of water the same each time'], ['Keep everything the same', 'Name the variable to keep the same'], ['Do it properly', 'Too vague: name a control variable'], ['Use the same method', 'Name the variable to keep the same']]]
      ]); },
      rewrite(r) { return from(r, 'S4.9-rewrite', [
        ['Which rewrite gets the mark?', [['The ice has a lower density than the water'], ['The ice is lighter than the water', '"Lighter" is vague: compare their densities'], ['The ice is smaller', 'Name the quantity: density'], ['The ice is less heavy', 'Name the quantity: density']], [Q('Explain why ice floats on water.', 1), A('The ice is lighter.')]],
        ['Which rewrite gets the mark?', [['The volume of the air increases'], ['The air gets bigger', '"Bigger" is vague: name the quantity, volume'], ['The air grows', 'Name the quantity: volume'], ['The air is more', 'Name the quantity: volume']], [Q('The balloon is warmed. What happens to the air inside?', 1), A('The air gets bigger.')]],
        ['Which rewrite gets the mark?', [['Its acceleration increases'], ['Its speed of acceleration increases', 'Acceleration is already a rate: just "acceleration increases"'], ['It goes faster quicker', 'Name the quantity: acceleration'], ['It speeds', 'Name the quantity and how it changes']], [Q('A bigger force acts on the trolley. What happens to it?', 1), A('It goes faster quicker.')]]
      ]); }
    }
  };

  C.S4 = { name: 'Exam technique', points: ['S4.1', 'S4.2', 'S4.3', 'S4.4', 'S4.5', 'S4.6', 'S4.7', 'S4.8', 'S4.9'] };
  Object.assign(C.LEVEL, {
    'S4.1': { means: 1, plot: 2, calc: 2, show: 3 }, 'S4.2': { which: 1, answer: 2, missing: 3 }, 'S4.3': { means: 1, follow: 2, discuss: 3 },
    'S4.4': { ideas: 1, linked: 2, score: 3 }, 'S4.5': { compare: 1, repeat: 2, confuse: 2 }, 'S4.6': { plan: 2, order: 3, mark: 3 },
    'S4.7': { frame: 1, compare: 1, rate: 2 }, 'S4.8': { word: 1, pair: 2, store: 2 }, 'S4.9': { vague: 2, rewrite: 3 } });
  const S = (id, name, points, o) => C.star(id, name, points, o, 'Exam technique');
  Object.assign(C.STARS, {
    K11: S('K11', 'Command words', ['S4.1', 'S4.2', 'S4.3'], { choice: 1, idCap: 2 }),
    K12: S('K12', 'Explanations and extended answers', ['S4.4', 'S4.5', 'S4.6'], { choice: 1, idCap: 2 }),
    K15: S('K15', 'Precise language', ['S4.7', 'S4.8', 'S4.9'], { choice: 1, idCap: 2 })
  });
})();
