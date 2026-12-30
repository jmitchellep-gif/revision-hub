/* Questions for the S3 Practical skills points, and the two core skill stars built from them (K13, K14).
   Same shape as checks-s1.js and checks-s4.js: COSMOS_CHECK[point].T[name](r) -> one skills.js item.
   Contexts are the Paper 1 named practicals (4PH1 1.5, 1.22, 2.9, 3.17, 3.19, 4.9, 5.4, 7.6) and everyday
   measuring, so 4PH1 and 4SD0 students get the same questions. Slips taught follow docs/skill-ladders.md, topics 13 and 14.
   As in checks-s4.js: wrong options are real answers with one fault, no length or wording gives the answer away,
   each question carries the fact (or investigation) it uses as its group so a check uses it once, and each star has
   at least 5 easy, 5 middle and 4 hard kinds so the target grade's mix is met exactly. */
(function () {
  'use strict';
  const C = window.COSMOS_CHECK;
  const { pick, choice, esc, num, typed } = C.lib;

  const keep = t => esc(t).replace(/\S+(?: [+−×÷=] \S+)+/g, m => '<span class="eqn">' + m + '</span>').replace(/(\d) (?=[A-Za-zΩ°])/g, '$1\u00a0');
  const card = parts => '<div class="qcard">' + parts.map(([h, t, cls]) => '<div class="qc' + (cls ? ' ' + cls : '') + '"><p class="qh">' + esc(h) + '</p>' +
    (Array.isArray(t) ? '<ul>' + t.map(x => '<li>' + keep(x) + '</li>').join('') + '</ul>' : '<p>' + keep(t) + '</p>') + '</div>').join('') + '</div>';
  const INV = t => ['Investigation', t];
  const METHOD = list => ['Method', list, 'ms'];
  /** a choice question from a list: [stem, [[right], [wrong, why], ...], card parts or a group tag, group tag] */
  const from = (r, id, list) => {
    const e = pick(r, list), [stem, opts] = e, parts = Array.isArray(e[2]) ? e[2] : null, tag = typeof e[2] === 'string' ? e[2] : e[3], it = choice(r, id, stem, opts, '');
    return Object.assign(it, { key: id + stem + (parts ? JSON.stringify(parts[0]) : '') + (tag || '') }, tag ? { group: tag } : {}, parts ? { fig: card(parts), fbUnder: parts.length === 1 } : {});
  };
  const r1 = x => Math.round(x * 10) / 10, r2 = x => Math.round(x * 100) / 100, r3 = x => Math.round(x * 1000) / 1000;

  /* ================= K13 Variables and planning ================= */
  C['S3.1'] = {
    id: 'S3.1', name: 'Independent, dependent and control variables', point: 'S3.1',
    T: {
      which(r) { return from(r, 'S3.1-which', [
        ['What is the variable you change on purpose called?', [['The independent variable', 'It is the one you choose the values of'], ['The dependent variable', 'That is the one you measure'], ['A control variable', 'That is one you keep the same'], ['The range of the results', 'The range is the spread of the values']]],
        ['What is the variable you measure called?', [['The dependent variable', 'It changes because of the one you change'], ['The independent variable', 'That is the one you change'], ['A control variable', 'That is one you keep the same'], ['The resolution', 'Resolution is the smallest change an instrument shows']]],
        ['What is a variable you keep the same called?', [['A control variable', 'Keeping it the same makes the test fair'], ['The independent variable', 'That is the one you change'], ['The dependent variable', 'That is the one you measure'], ['An anomaly', 'An anomaly is a reading that does not fit the pattern']]]
      ]); },
      iv(r) { return from(r, 'S3.1-iv', [
        ['Which is the independent variable?', [['The weight on the spring', 'The student chooses the weights and measures what follows'], ['The extension of the spring', 'That is measured: the dependent variable'], ['The spring that is used', 'That stays the same: a control variable'], ['The metre rule', 'That is apparatus, not a variable']], [INV('A student hangs different weights on a spring and measures its extension.')], 'springs'],
        ['Which is the independent variable?', [['The voltage across the resistor', 'The student sets the voltage; the current is what results'], ['The current in the resistor', 'That is measured: the dependent variable'], ['The resistor that is used', 'That stays the same: a control variable'], ['The ammeter', 'That is apparatus, not a variable']], [INV('A student changes the voltage across a resistor and records the current.')], 'iv-curve'],
        ['Which is the independent variable?', [['The height of the ramp', 'The student sets the height; the time is what results'], ['The time taken to roll down', 'That is measured: the dependent variable'], ['The mass of the trolley', 'That stays the same: a control variable'], ['The surface of the ramp', 'That stays the same: a control variable']], [INV('A student raises a ramp to different heights and times a trolley down it.')], 'ramp'],
        ['Which is the independent variable?', [['The thickness of the foam', 'The student chooses the thickness; the temperature is what results'], ['The temperature after 10 minutes', 'That is measured: the dependent variable'], ['The starting temperature', 'That stays the same: a control variable'], ['The volume of water', 'That stays the same: a control variable']], [INV('A student wraps cans of hot water in different thicknesses of foam and records the temperature after 10 minutes.')], 'cooling']
      ]); },
      dv(r) { return from(r, 'S3.1-dv', [
        ['Which is the dependent variable?', [['The angle of refraction', 'It is what is measured each time the angle going in is changed'], ['The angle of incidence', 'That is changed: the independent variable'], ['The glass block that is used', 'That stays the same: a control variable'], ['The protractor', 'That is apparatus, not a variable']], [INV('A student changes the angle at which a ray enters a glass block and measures the angle inside it.')], 'refraction'],
        ['Which is the dependent variable?', [['The count rate', 'It is what is measured for each thickness'], ['The thickness of aluminium', 'That is changed: the independent variable'], ['The distance to the source', 'That stays the same: a control variable'], ['The Geiger–Müller tube', 'That is apparatus, not a variable']], [INV('A student puts different thicknesses of aluminium between a source and a detector and records the count rate.')], 'penetration'],
        ['Which is the dependent variable?', [['The height of the bounce', 'It is what is measured for each drop height'], ['The height it is dropped from', 'That is changed: the independent variable'], ['The ball that is used', 'That stays the same: a control variable'], ['The metre rule', 'That is apparatus, not a variable']], [INV('A student drops a ball from different heights and measures how high it bounces.')], 'bounce'],
        ['Which is the dependent variable?', [['The time for one swing', 'It is what is timed for each length'], ['The length of the string', 'That is changed: the independent variable'], ['The mass on the string', 'That stays the same: a control variable'], ['The stopwatch', 'That is apparatus, not a variable']], [INV('A student changes the length of a pendulum and times its swings.')], 'pendulum']
      ]); },
      control(r) { return from(r, 'S3.1-control', [
        ['Which is a control variable?', [['The mass of the trolley', 'Only the force is changed, so the mass must stay the same'], ['The force on the trolley', 'That is changed: the independent variable'], ['The acceleration', 'That is measured: the dependent variable'], ['Everything else', 'Too vague: name the variable']], [INV('A student changes the force on a trolley and measures its acceleration.')], 'trolley'],
        ['Which is a control variable?', [['The starting temperature of the water', 'Only the colour is changed, so both cans must start equally hot'], ['The colour of the can', 'That is changed: the independent variable'], ['The fall in temperature', 'That is measured: the dependent variable'], ['Doing it the same way', 'Too vague: name the variable']], [INV('A student compares how fast a black can and a shiny can of hot water cool.')], 'cooling'],
        ['Which is a control variable?', [['The mass of the water', 'Only the heater is changed, so the same mass of water must be heated'], ['The heater that is used', 'That is changed: the independent variable'], ['The temperature rise', 'That is measured: the dependent variable'], ['Making it a fair test', 'Too vague: name the variable']], [INV('A student heats water with different heaters and records the temperature rise.')], 'heaters'],
        ['Which is a control variable?', [['The height they are dropped from', 'Only the mass is changed, so the drop height must stay the same'], ['The mass of the cone', 'That is changed: the independent variable'], ['The time taken to fall', 'That is measured: the dependent variable'], ['Keeping things the same', 'Too vague: name the variable']], [INV('A student drops paper cones of different masses and times their fall.')], 'cones']
      ]); },
      aim(r) { return from(r, 'S3.1-aim', [
        ['Which question does this investigation answer?', [['How does the length of a wire affect its resistance?', 'It names the variable changed (length) and the one measured (resistance)'], ['How does the resistance of a wire affect its length?', 'The length is changed and the resistance found, not the other way'], ['Why do wires have resistance?', 'An investigation shows how one variable affects another'], ['What is the resistance of the longest wire?', 'It finds a pattern, not one value']], [INV('A student uses wires of different lengths and finds the resistance of each.')], 'wire'],
        ['Which question does this investigation answer?', [['How does the number of bulbs affect the current?', 'It names the variable changed (bulbs) and the one measured (current)'], ['How does the current affect the number of bulbs?', 'The bulbs are changed and the current measured'], ['Why are bulbs dimmer in series?', 'An investigation shows how one variable affects another'], ['What is the current with one bulb?', 'It finds a pattern, not one value']], [INV('A student puts different numbers of bulbs in series and measures the current.')], 'bulbs'],
        ['Which question does this investigation answer?', [['How does the height of a drop affect the bounce?', 'It names the variable changed (drop height) and the one measured (bounce)'], ['How does the bounce affect the height of the drop?', 'The drop height is changed and the bounce measured'], ['Why do some balls bounce higher?', 'An investigation shows how one variable affects another'], ['What is the highest bounce of the ball?', 'It finds a pattern, not one value']], [INV('A student drops a ball from different heights and measures how high it bounces.')], 'bounce'],
        ['Which question does this investigation answer?', [['How does the mass of a trolley affect its acceleration?', 'It names the variable changed (mass) and the one measured (acceleration)'], ['How does the acceleration affect the mass of a trolley?', 'The mass is changed and the acceleration measured'], ['Why do heavy trolleys accelerate less?', 'An investigation shows how one variable affects another'], ['What is the acceleration of the heaviest trolley?', 'It finds a pattern, not one value']], [INV('A student adds masses to a trolley, pulls it with the same force and measures its acceleration.')], 'trolley']
      ]); },
      two(r) { return from(r, 'S3.1-two', [
        ['Why is the test not valid?', [['Mass and slope both changed', 'Either change could cause the difference, so neither can be blamed'], ['The ramp should have been longer', 'Length is not the problem: two things changed at once'], ['More repeats were needed', 'Repeats would not fix two changes at once'], ['The trolley should have been lighter', 'Mass is what is being tested']], [INV('To test if a heavier trolley goes faster, a student uses a heavier trolley on a steeper ramp.')], 'ramp'],
        ['Why is the comparison not valid?', [['The forces were different', 'A fair test of the springs needs the same force on each'], ['The springs were not the same length', 'Different springs are what is being compared'], ['More repeats were needed', 'Repeats would not fix the different forces'], ['The extension should be in metres', 'Units are not the problem: the forces differ']], [INV('A student compares two springs, putting 2 N on one and 4 N on the other.')], 'springs'],
        ['Why is the comparison not valid?', [['The starting temperatures differed', 'Warm water would cool more slowly anyway, whatever the insulator'], ['The insulators were different materials', 'That is what is being compared'], ['More repeats were needed', 'Repeats would not fix the starting temperatures'], ['The water should have been colder', 'Any start works, as long as both cans start the same']], [INV('To compare two insulators, a student puts hot water in one can and warm water in the other.')], 'cooling'],
        ['Why is the comparison not valid?', [['The voltages were different', 'A higher voltage makes a lamp brighter, whatever its type'], ['The lamps were different types', 'The lamps are what is being compared'], ['More repeats were needed', 'Repeats would not fix the different voltages'], ['The 6 V lamp was brighter', 'That is the result, not a fault in the test']], [INV('A student puts one lamp on a 3 V battery and another on a 6 V battery and compares their brightness.')], 'lamps']
      ]); },
    }
  };
  /** six values for a line graph: right = spread evenly to the largest, then too few, bunched at one end, a gap in the middle */
  const VALUES = [
    ['A student will find how the length of a wire affects its resistance. The longest wire is 60 cm.', ['10, 20, 30, 40, 50, 60 cm', '20, 40, 60 cm', '55, 56, 57, 58, 59, 60 cm', '10, 15, 20, 50, 55, 60 cm'], 'wire'],
    ['A student will find how the angle of incidence affects the angle of refraction, up to 60°.', ['10°, 20°, 30°, 40°, 50°, 60°', '20°, 40°, 60°', '55°, 56°, 57°, 58°, 59°, 60°', '10°, 15°, 20°, 50°, 55°, 60°'], 'refraction'],
    ['A student will find how the mass on a spring affects its extension, up to 600 g.', ['100, 200, 300, 400, 500, 600 g', '200, 400, 600 g', '550, 560, 570, 580, 590, 600 g', '100, 150, 200, 500, 550, 600 g'], 'springs'],
    ['A student will find how the height of a ramp affects the time taken, up to 30 cm.', ['5, 10, 15, 20, 25, 30 cm', '10, 20, 30 cm', '25, 26, 27, 28, 29, 30 cm', '5, 6, 7, 28, 29, 30 cm'], 'ramp']
  ];
  C['S3.2'] = {
    id: 'S3.2', name: 'Results tables and repeats', point: 'S3.2',
    T: {
      table(r) { return from(r, 'S3.2-table', [
        ['Where do the units go in a results table?', [['In the column heading', 'Each value in the column is then just a number'], ['After every value in the column', 'Units go once, in the heading'], ['In a column of their own', 'Units go in the heading of each column'], ['In the title of the table', 'Each column needs its own unit, in its heading']]],
        ['Which column goes first in a results table?', [['The independent variable', 'The variable you choose comes first, then what you measure'], ['The dependent variable', 'The variable you change goes first'], ['The mean', 'The mean comes after the repeats'], ['The control variables', 'Controls stay the same, so they need no column']]],
        ['Which column heading is set out properly?', [['Extension (cm)', 'The quantity, then its unit in brackets'], ['Extension cm', 'Put the unit in brackets after the quantity'], ['cm', 'Name the quantity as well as its unit'], ['Extension', 'Give its unit too']]]
      ]); },
      repeat(r) { return from(r, 'S3.2-repeat', [
        ['Why does a student repeat each reading?', [['To spot anomalies and find a mean', 'An odd reading shows up, and a mean is closer to the true value'], ['To make every reading accurate', 'Repeats do not remove an error that affects every reading'], ['To make the results valid', 'Repeats do not change what is measured'], ['To get more significant figures', 'The mean keeps the figures of the readings']]],
        ['Repeats: 3.4 cm, 3.6 cm, 3.5 cm. What is the mean?', [['3.5 cm', '(3.4 + 3.6 + 3.5) ÷ 3 = 3.5 cm, to the same places as the readings'], ['3.50 cm', 'One more figure than the readings is not justified'], ['10.5 cm', 'That is the total: divide by 3'], ['3.55 cm', 'Add all three and divide by 3']]],
        ['How many decimal places should a mean have?', [['The same number as the readings', 'A mean is no more precise than the readings it comes from'], ['As many as the calculator shows', 'The extra figures are not measured'], ['One fewer than the readings', 'The readings were taken to more places than that'], ['One more than the readings', 'The extra figure is not measured']]],
        ['When should a reading be repeated straight away?', [['When it does not fit the pattern', 'Checking it at once tells you if it was a slip'], ['When it is the largest value', 'A large value is fine if it fits the pattern'], ['When it is the first reading', 'Any reading that fits the pattern is fine'], ['Never: repeats come at the end', 'An odd reading is best checked at once']]]
      ]); },
      mean(r) {
        const [v, u, d, odd, tag] = pick(r, [[[14.2, 14.4, 16.9, 14.3], 's', 1, 2, 'anom-s'], [[2.6, 3.9, 3.8, 4.0], 'cm', 1, 0, 'anom-cm'], [[0.52, 0.51, 0.53, 0.35], 'A', 2, 3, 'anom-a'], [[23, 31, 24, 25], '°C', 0, 1, 'heaters']]);
        const f = x => x.toFixed(d), keep = v.filter((x, i) => i !== odd), m = Math.round(keep.reduce((a, b) => a + b, 0) / keep.length * Math.pow(10, d)) / Math.pow(10, d);
        return typed('S3.2-mean', 'Repeats: ' + v.map(x => '⟦' + f(x) + ' ' + u + '⟧').join(', ') + '. Find the mean, leaving out the anomaly.', u, m,
          [['mean', 'total of the rest ÷ 3'], ['mean', '(' + keep.map(f).join(' + ') + ') ÷ 3'], ['mean', f(m) + ' ' + u]], { key: 'm' + v.join(), exact: f(m), group: tag });
      },
      anomaly(r) { return from(r, 'S3.2-anomaly', [
        ['Repeats: 14.2 s, 14.4 s, 16.9 s, 14.3 s. Which is anomalous?', [['16.9 s', 'It is about 2.5 s from the others, which are within 0.2 s'], ['14.2 s', 'It is close to the others'], ['14.4 s', 'It is close to the others'], ['None of them', '16.9 s is far from the others']], 'anom-s'],
        ['Repeats: 2.6 cm, 3.9 cm, 3.8 cm, 4.0 cm. Which is anomalous?', [['2.6 cm', 'It is over 1 cm from the others, which are within 0.2 cm'], ['3.9 cm', 'It is close to the others'], ['3.8 cm', 'It is close to the others'], ['4.0 cm', 'It is close to the others']], 'anom-cm'],
        ['Repeats: 0.52 A, 0.51 A, 0.53 A, 0.35 A. Which is anomalous?', [['0.35 A', 'It is far below the others, which are within 0.02 A'], ['0.52 A', 'It is close to the others'], ['0.51 A', 'It is close to the others'], ['None of them', '0.35 A is far from the others']], 'anom-a'],
        ['Repeats: 31 °C, 34 °C, 33 °C, 32 °C. Which is anomalous?', [['None of them', 'All four are within 3 °C of each other'], ['31 °C', 'All four are within 3 °C: none stands out'], ['34 °C', 'All four are within 3 °C: none stands out'], ['33 °C', 'All four are within 3 °C: none stands out']]]
      ]); },
      values(r) {
        const [q, v, tag] = pick(r, VALUES);
        const it = choice(r, 'S3.2-values', 'Which values should the student use?', [[v[0], 'Six values, evenly spread over the whole range'], [v[1], 'Too few values: use at least five, over the whole range'], [v[2], 'All bunched at one end: spread them over the range'], [v[3], 'A gap in the middle hides the shape of the graph there']], '');
        return Object.assign(it, { key: 'S3.2-values' + q, group: tag, fig: card([INV(q)]), fbUnder: true });
      }
    }
  };
  C['S3.3'] = {
    id: 'S3.3', name: 'Safe methods and improvements', point: 'S3.3',
    T: {
      hazard(r) { return from(r, 'S3.3-hazard', [
        ['Hazard: heavy masses could fall on your feet. Which precaution matches it?', [['Keep your feet clear of the masses', 'The risk is a mass landing on a foot, so keep feet away'], ['Wear a lab coat during the experiment', 'A lab coat does not stop falling masses'], ['Be careful when you add the masses', 'Too vague: say what you do'], ['Wear safety goggles', 'That protects against a different hazard: things in the eye']]],
        ['Hazard: the filament lamp gets hot. Which precaution matches it?', [['Let the lamp cool before you touch it', 'The risk is a burn, so wait until it is cool'], ['Wear a lab coat during the experiment', 'A lab coat does not stop a burn to the hand'], ['Be careful with the lamp', 'Too vague: say what you do'], ['Tie back long hair', 'That protects against a different hazard: flames or machines']]],
        ['Hazard: the source gives out ionising radiation. Which precaution matches it?', [['Handle it with tongs, held away from your body', 'Distance and a short time near the source keep the dose low'], ['Wear a lab coat when the source is out', 'Distance and short times protect you, not a lab coat'], ['Be careful when the source is out', 'Too vague: say what you do'], ['Wear safety goggles', 'Goggles do not stop the radiation: keep your distance']]],
        ['Hazard: hot water could scald you. Which precaution matches it?', [['Stand up, with the beaker away from the edge', 'Standing lets you step back, and the beaker is less likely to fall'], ['Wear a lab coat during the experiment', 'A lab coat does not stop a spill on your hands'], ['Be careful with the hot water', 'Too vague: say what you do'], ['Switch off at the mains first', 'That protects against a different hazard: electric shock']]]
      ]); },
      method(r) { return from(r, 'S3.3-method', [
        ['Which step says exactly how to find the extension?', [['Measure the new length with a metre rule, then subtract the original', 'It names the instrument and the subtraction that gives the extension'], ['Measure carefully how far the spring stretches each time a mass is added', 'Say how: with what, and what to subtract'], ['Use a metre rule to measure the length of the spring at each stage', 'Say which length, and that you subtract'], ['Find the extension of the spring using the equipment', 'Name the instrument and say how']], 'springs'],
        ['Which step says exactly how to find the volume of the stone?', [['Read the water level, lower in the stone, read it again and subtract', 'Reading the level before and after gives the stone\'s volume'], ['Find the volume by putting the stone into a measuring cylinder of water', 'Say what is read, and when'], ['Use a measuring cylinder of water to measure the volume of the stone', 'Say what is read, and what is subtracted'], ['Measure the volume of the stone with the right equipment', 'Name the instrument and say how']], 'density'],
        ['Which step says exactly how to record the cooling?', [['Record the temperature every minute for 10 minutes', 'It says how often and for how long'], ['Record the temperature until the water has cooled down', 'Say how often, and for how long'], ['Record the temperature a few times as the water cools', 'Say when: every minute, for how long'], ['Take the temperature with the thermometer', 'Say how often, and for how long']], 'cooling'],
        ['Which step says exactly how to take the readings?', [['Change the voltage in steps of 1 V and record the current each time', 'It says the steps and what to record at each one'], ['Change the voltage with the variable resistor and record what happens', 'Say what is recorded, and in what steps'], ['Record the current and the voltage at lots of different settings', 'Say what steps the voltage increases in'], ['Use the variable resistor to change things in the circuit', 'Say what is changed, and what is recorded']], 'iv-curve']
      ]); },
      improve(r) { return from(r, 'S3.3-improve', [
        ['Which improvement would get the mark?', [['Use light gates and a timer', 'Light gates take out the reaction time of starting and stopping a stopwatch'], ['Drop the ball from a lower height', 'A shorter fall is even harder to time'], ['Be more careful with the stopwatch', 'Too vague: say what to change'], ['Use a stopwatch reading to 0.001 s', 'A finer stopwatch still has the reaction time']], [INV('A student times a ball falling 1 m with a stopwatch. Suggest an improvement.')], 'falling'],
        ['Which improvement would get the mark?', [['Heat the water for longer', 'A bigger rise makes the reading error smaller by comparison'], ['Repeat it and take an average', 'Repeating alone does not change the method'], ['Use a bigger mass of water', 'More water gives an even smaller rise'], ['Read the thermometer more carefully', 'Too vague: say what to change']], [INV('The temperature of the water rose by only 2 °C. Suggest an improvement.')], 'heaters'],
        ['Which improvement would get the mark?', [['Use larger masses on the spring', 'Bigger extensions are easier to measure precisely'], ['Repeat it and take an average', 'Repeating alone does not change the method'], ['Use a stiffer spring', 'A stiffer spring extends even less'], ['Measure each extension more carefully', 'Too vague: say what to change']], [INV('The extensions of the spring were only a few millimetres. Suggest an improvement.')], 'springs'],
        ['Which improvement would get the mark?', [['Use a narrower ray in a darker room', 'A narrow ray is easier to mark, and stands out in the dark'], ['Repeat it and take an average', 'Repeating alone does not change the method'], ['Use a thicker glass block', 'A thicker block does not make the ray easier to see'], ['Look more carefully at the ray', 'Too vague: say what to change']], [INV('The ray through the glass block was wide and hard to see. Suggest an improvement.')], 'refraction']
      ]); },
      gap(r) { return from(r, 'S3.3-gap', [
        ['Which step is missing from this method?', [['Measure the length with no weight on it first', 'Extension is new length minus the length with no weight'], ['Find the mass of the spring on a balance', 'The spring\'s mass is not needed'], ['Measure the width of the spring', 'The width is not needed'], ['Convert each weight to a mass', 'The weight in newtons is what is needed']], [INV('Find how the weight on a spring affects its extension.'), METHOD(['Hang the spring from a clamp stand.', 'Add 1 N weights one at a time, up to 6 N.', 'Measure the length after each one.', 'Work out each extension.'])], 'springs'],
        ['Which step is missing from this method?', [['Read the water level first', 'The volume is the rise from the first level to the new one'], ['Measure the stone with a ruler', 'An irregular stone can\'t be measured with a ruler'], ['Weigh the water in the cylinder', 'The water\'s weight is not needed'], ['Weigh the stone on a newtonmeter', 'The mass is found on the balance already']], [INV('Find the density of a small stone.'), METHOD(['Find the mass of the stone on a balance.', 'Lower the stone into a cylinder of water.', 'Read the new water level.', 'Work out density = mass ÷ volume.'])], 'density'],
        ['Which step is missing from this method?', [['Measure the background count with no source', 'The count without the source is taken away from each reading'], ['Measure the mass of the source on a balance', 'The source\'s mass is not needed'], ['Move the detector back for each material', 'The distance must stay the same'], ['Use a thicker sheet of paper each time', 'The absorbers are already listed']], [INV('Find which materials absorb the radiation from a source.'), METHOD(['Put the source in front of the detector.', 'Record the count rate.', 'Put paper, aluminium, then lead in between.', 'Record the count rate each time.'])], 'penetration'],
        ['Which step is missing from this method?', [['Draw the normal where the ray enters the block', 'Both angles are measured from the normal'], ['Find the mass of the glass block on a balance', 'The block\'s mass is not needed'], ['Measure the length of the glass block', 'The block\'s size is not needed'], ['Measure the thickness of the paper', 'That does not help the measurement']], [INV('Find how the angle of incidence affects the angle of refraction.'), METHOD(['Draw round the glass block on paper.', 'Shine a ray into the block.', 'Mark the rays going in and coming out.', 'Measure both angles.'])], 'refraction']
      ]); }
    }
  };

  /* ================= K14 Measuring well ================= */
  C['S3.4'] = {
    id: 'S3.4', name: 'Instruments and meters', point: 'S3.4',
    T: {
      instrument(r) { return from(r, 'S3.4-instrument', [
        ['Which instrument measures the mass of a stone?', [['A balance', 'A balance measures mass, in g or kg'], ['A newtonmeter', 'A newtonmeter measures force'], ['A measuring cylinder', 'A measuring cylinder measures volume'], ['A scale', 'Too vague: name the instrument']]],
        ['Which instrument measures the current in a lamp?', [['An ammeter', 'An ammeter measures current, in A'], ['A voltmeter', 'A voltmeter measures voltage'], ['A battery', 'A battery supplies the current; it does not measure it'], ['A variable resistor', 'That changes the current; it does not measure it']]],
        ['Which instrument measures the volume of a liquid?', [['A measuring cylinder', 'Its scale is in cm³, so the volume is read straight off'], ['A balance', 'A balance measures mass'], ['A beaker with marks', 'A beaker\'s marks are only rough'], ['A metre rule', 'A metre rule measures length']]],
        ['Which instrument measures the weight of a stone?', [['A newtonmeter', 'Weight is a force, so it is measured in newtons with a newtonmeter'], ['A balance', 'A balance measures mass'], ['A spring on its own', 'A bare spring has no scale to read'], ['A measuring cylinder', 'A measuring cylinder measures volume']]],
        ['Which instrument measures an angle on a ray diagram?', [['A protractor', 'A protractor measures angles in degrees'], ['A metre rule', 'A metre rule measures length'], ['A pair of compasses', 'Compasses draw circles; they do not measure angles'], ['A set square', 'A set square draws right angles but does not measure angles']]]
      ]); },
      meter(r) { return from(r, 'S3.4-meter', [
        ['How is an ammeter connected?', [['In series with the component', 'All the current through the component must go through the ammeter'], ['In parallel with the component', 'That is how a voltmeter goes'], ['In parallel with the battery', 'An ammeter goes in series with the component'], ['Across the switch', 'An ammeter goes in series with the component']]],
        ['How is a voltmeter connected to measure the voltage across a component?', [['In parallel with the component', 'It measures the difference in voltage across the component'], ['In series with the component', 'That is how an ammeter goes'], ['In parallel with the switch', 'That measures the voltage across the switch, not the component'], ['In series with the battery', 'That is how an ammeter goes']]],
        ['In a series circuit, an ammeter moves to the other side of a lamp. Its reading…', [['stays the same', 'The current is the same at every point in a series circuit'], ['increases', 'The current is the same all round a series circuit'], ['decreases', 'The current is the same all round a series circuit'], ['drops to zero', 'The circuit is still complete']]],
        ['What should an ammeter read before the circuit is switched on?', [['Zero', 'With no current, a working ammeter reads zero'], ['The current you expect', 'No current flows yet: it should read zero'], ['A small reading, as it warms up', 'A reading with no current is a zero error'], ['Whatever it read last time', 'No current flows yet: it should read zero']]]
      ]); },
      best(r) { return from(r, 'S3.4-best', [
        ['Which is the best choice?', [['A ruler marked in millimetres', 'Its millimetre marks are fine enough for a 2 cm length'], ['A metre rule marked in centimetres', 'Centimetre marks are too coarse for 2 cm'], ['A tape measure marked in metres', 'Metre marks are far too coarse'], ['A newtonmeter', 'That measures the force, not the extension']], [INV('Measure an extension of about 2 cm.')], 'springs'],
        ['Which is the best choice?', [['Light gates and a timer', 'Light gates time to a small fraction of a second, with no reaction time'], ['A stopwatch', 'Reaction time is large next to 0.45 s'], ['A clock with a second hand', 'Far too coarse for 0.45 s'], ['A stopwatch and a metre rule', 'Reaction time is large next to 0.45 s']], [INV('Time a ball falling 1 m, which takes about 0.45 s.')], 'falling'],
        ['Which is the best choice?', [['A thermometer marked every 0.5 °C', 'Its marks are fine enough to show a 3 °C rise'], ['A thermometer marked every 5 °C', 'Too coarse for a 3 °C rise'], ['A thermometer marked every 2 °C', 'Too coarse for a 3 °C rise'], ['A thermometer marked every 10 °C', 'Too coarse for a 3 °C rise']], [INV('Measure a temperature rise of about 3 °C.')], 'heaters'],
        ['Which is the best choice?', [['A 50 cm³ measuring cylinder', 'The stone fits, and its marks are fine enough for 5 cm³'], ['A 1000 cm³ measuring cylinder', 'Its marks are too far apart for 5 cm³'], ['A metre rule', 'An irregular stone can\'t be measured with a ruler'], ['A balance', 'A balance measures mass']], [INV('Measure the volume of a small irregular stone, about 5 cm³.')], 'density']
      ]); },
      plan(r) { return from(r, 'S3.4-plan', [
        ['Which instruments are needed?', [['An ammeter and a voltmeter', 'P = I × V needs the current and the voltage'], ['An ammeter and a stopwatch', 'P = I × V needs the voltage, not a time'], ['A voltmeter and a thermometer', 'P = I × V needs the current, not a temperature'], ['A stopwatch and a thermometer', 'P = I × V needs current and voltage']], [INV('Find the power of a lamp.')], 'power'],
        ['Which instruments are needed?', [['A balance and a measuring cylinder', 'ρ = m ÷ V needs the mass and the volume'], ['A balance and a metre rule', 'A liquid\'s volume is read from a measuring cylinder'], ['A newtonmeter and a measuring cylinder', 'ρ = m ÷ V needs the mass, from a balance'], ['A newtonmeter and a metre rule', 'ρ = m ÷ V needs mass and volume']], [INV('Find the density of a liquid.')], 'density'],
        ['Which instruments are needed?', [['A metre rule and a stopwatch', 'Speed = distance ÷ time needs the distance and the time'], ['A metre rule and a balance', 'Speed needs a time, not a mass'], ['A newtonmeter and a stopwatch', 'Speed needs a distance, not a force'], ['A newtonmeter and a balance', 'Speed needs a distance and a time']], [INV('Find the average speed of a trolley down a ramp.')], 'ramp'],
        ['Which instruments are needed?', [['A newtonmeter and a metre rule', 'Work done = force × distance needs the force and the distance'], ['A newtonmeter and a stopwatch', 'Work done needs a distance, not a time'], ['A balance and a metre rule', 'Work done needs a force, from a newtonmeter'], ['A balance and a stopwatch', 'Work done needs a force and a distance']], [INV('Find the work done pulling a box along a table.')], 'work']
      ]); }
    }
  };
  C['S3.5'] = {
    id: 'S3.5', name: 'Read instruments precisely', point: 'S3.5',
    T: {
      where(r) { return from(r, 'S3.5-where', [
        ['Where is the angle of incidence measured from?', [['The normal', 'The normal is at 90° to the surface where the ray enters'], ['The surface of the block', 'Angles are measured from the normal'], ['The refracted ray', 'Measure from the normal, at 90° to the surface'], ['The edge of the paper', 'Angles are measured from the normal']], 'refraction'],
        ['Where should your eye be to read a measuring cylinder?', [['Level with the bottom of the meniscus', 'Your eye level with the meniscus stops a parallax error'], ['Above the cylinder, looking down at it', 'Looking from above gives a parallax error'], ['Level with the top of the meniscus', 'Read the bottom of the curve'], ['Below the water level, looking up', 'Looking from below gives a parallax error']], 'parallax'],
        ['Where should your eye be to read a pointer on a scale?', [['Directly in front of the pointer', 'Looking straight at the pointer stops a parallax error'], ['To one side of the pointer', 'That gives a parallax error'], ['Below the pointer, looking up', 'That gives a parallax error'], ['Far back, so the whole scale can be seen', 'Distance does not stop the parallax error: be in front']], 'parallax'],
        ['When should you start timing a pendulum swing?', [['As it passes a fixed marker at the centre', 'The pendulum moves fastest at the centre, so the moment is clearest'], ['When it reaches the end of a swing', 'The end is hard to judge: the centre is quick and clear'], ['As soon as you let go of it', 'Letting go and starting the stopwatch together is hard to do'], ['At any point, as long as you stop at the same one', 'A fixed marker makes the point the same every time']], 'pendulum']
      ]); },
      res(r) { return from(r, 'S3.5-res', [
        ['A ruler is marked in millimetres. Which length is written to its resolution?', [['5.4 cm', 'A millimetre ruler reads to 0.1 cm'], ['5 cm', 'The millimetre is lost: 5.4 cm'], ['5.40 cm', 'A millimetre ruler can\'t read to 0.01 cm'], ['5.43 cm', 'A millimetre ruler can\'t read to 0.01 cm']]],
        ['A stopwatch reads to 0.01 s. Which time is written to its resolution?', [['2.47 s', 'A stopwatch to 0.01 s gives two decimal places'], ['2.5 s', 'The hundredths are lost: 2.47 s'], ['2 s', 'The tenths and hundredths are lost'], ['2.470 s', 'The stopwatch can\'t read to 0.001 s']]],
        ['A balance reads to 0.1 g. Which mass is written to its resolution?', [['25.3 g', 'A balance to 0.1 g gives one decimal place'], ['25 g', 'The tenth of a gram is lost: 25.3 g'], ['25.30 g', 'The balance can\'t read to 0.01 g'], ['25.31 g', 'The balance can\'t read to 0.01 g']]],
        ['A digital thermometer reads to 0.1 °C. Which reading is written to its resolution?', [['23.4 °C', 'A thermometer to 0.1 °C gives one decimal place'], ['23 °C', 'The tenth of a degree is lost: 23.4 °C'], ['23.40 °C', 'It can\'t read to 0.01 °C'], ['23.42 °C', 'It can\'t read to 0.01 °C']]]
      ]); },
      diff(r) {
        if (r() < 0.5) {
          const a = pick(r, [3.5, 4.2, 5.0, 6.4]), e = pick(r, [1.6, 2.7, 3.3, 4.8]), b = r1(a + e);
          return typed('S3.5-diff', 'A spring is ⟦' + a.toFixed(1) + ' cm⟧ long. With a load it is ⟦' + b.toFixed(1) + ' cm⟧. Find the extension.', 'cm', e,
            [['extension', 'new − old length'], ['extension', b.toFixed(1) + ' − ' + a.toFixed(1)], ['extension', num(e) + ' cm']], { key: 'sp' + a + e, group: 'springs' });
        }
        const a = pick(r, [18, 21, 23, 24]), e = pick(r, [6, 9, 12, 15]), b = a + e;
        return typed('S3.5-diff', 'Water starts at ⟦' + a + ' °C⟧ and ends at ⟦' + b + ' °C⟧. Find the temperature rise.', '°C', e,
          [['rise', 'end − start'], ['rise', b + ' − ' + a], ['rise', e + ' °C']], { key: 'th' + a + e, group: 'heaters' });
      },
      many(r) {
        if (r() < 0.5) {
          const t = pick(r, [1.42, 1.25, 0.86, 1.64]), n = pick(r, [10, 20]), tot = r2(t * n);
          return typed('S3.5-many', (n === 10 ? 'Ten' : 'Twenty') + ' swings of a pendulum take ⟦' + tot.toFixed(1) + ' s⟧. Find the time for one swing.', 's', t,
            [['one swing', 'total time ÷ ' + n], ['one swing', tot.toFixed(1) + ' ÷ ' + n], ['one swing', num(t) + ' s']], { key: 'pe' + t + n, group: 'pendulum' });
        }
        const T = pick(r, [9.6, 8.4, 11.2, 10.5]), t = r3(T / 100);
        return typed('S3.5-many', 'A stack of 100 sheets of paper is ⟦' + num(T) + ' mm⟧ thick. Find the thickness of one sheet.', 'mm', t,
          [['one sheet', 'stack ÷ 100'], ['one sheet', num(T) + ' ÷ 100'], ['one sheet', num(t) + ' mm']], { key: 'pa' + T, group: 'many' });
      },
      how(r) { return from(r, 'S3.5-how', [
        ['Which says exactly how to read the length of the spring?', [['Read the bottom of the spring with your eye level with it', 'Eye level with a fixed point on the spring stops parallax'], ['Avoid parallax error when the length is read', 'Say how: eye level with the bottom of the spring'], ['Read the length of the spring very carefully', 'Too vague: say how'], ['Use a ruler to read the length of the spring at each load', 'Say how the ruler is read: eye level, same point each time']], 'parallax'],
        ['Which says exactly how to measure the thickness of a sheet of paper?', [['Measure a stack of 100 sheets and divide by 100', 'One sheet is too thin to measure, but 100 of them are not'], ['Measure one sheet very carefully with a ruler', 'One sheet is far thinner than a millimetre mark'], ['Measure one sheet three times and find the mean', 'Each reading is still too small to read'], ['Measure the thickness of one sheet by eye', 'Too vague: say how']], 'many'],
        ['Which says exactly how to find the volume of an irregular stone?', [['Lower it into water and read the rise in the level', 'The rise in the water level is the stone\'s volume'], ['Measure the length, width and height with a ruler', 'An irregular stone has no sides to measure'], ['Find the mass of the stone on a balance', 'A balance gives the mass, not the volume'], ['Estimate the volume of the stone by eye', 'Too vague: say how']], 'density'],
        ['Which says exactly how to find the mass of water in a beaker?', [['Weigh the beaker empty, then with the water, and subtract', 'The difference between the two masses is the water\'s mass'], ['Weigh the beaker with the water in it', 'That includes the mass of the beaker'], ['Weigh the empty beaker on the balance', 'That gives the beaker\'s mass, not the water\'s'], ['Find the mass of the water very carefully', 'Too vague: say how']], 'beaker'],
        ['Which says exactly how to measure the diameter of a wire?', [['Wind 10 turns side by side, measure across, divide by 10', 'Ten turns are thick enough to measure; dividing gives one'], ['Measure across one turn with a ruler marked in millimetres', 'A wire is thinner than the marks can show'], ['Measure the diameter of the wire very carefully', 'Too vague: say how'], ['Wind 10 turns and measure the length of wire used', 'That gives the length of wire, not its diameter']], 'many']
      ]); }
    }
  };
  C['S3.6'] = {
    id: 'S3.6', name: 'Accuracy, precision and uncertainty', point: 'S3.6',
    T: {
      terms(r) { return from(r, 'S3.6-terms', [
        ['Readings that are close to each other are…', [['precise', 'Precise readings are close together, wherever the true value is'], ['accurate', 'Accurate means close to the true value'], ['valid', 'Valid means it measures what it sets out to'], ['anomalous', 'An anomaly is a reading that does not fit']], 'precise'],
        ['A reading close to the true value is…', [['accurate', 'Accurate is about the true value; precise is about the spread'], ['precise', 'Precise means close to each other'], ['reliable', 'Reliable means the same when you repeat it'], ['anomalous', 'An anomaly is a reading that does not fit']], 'accurate'],
        ['A balance reads 0.2 g with nothing on it. It has a…', [['zero error', 'It reads 0.2 g with nothing on it, so every reading is 0.2 g too high'], ['random error', 'A random error scatters readings both ways'], ['parallax error', 'Parallax comes from where the eye is'], ['resolution', 'Resolution is the smallest change it shows']], 'zero-def'],
        ['Repeats that come out nearly the same each time show the results are…', [['reliable', 'Reliable is about repeats agreeing, whether or not they are right'], ['accurate', 'Accurate means close to the true value'], ['valid', 'Valid means it measures what it sets out to'], ['anomalous', 'An anomaly is a reading that does not fit']]],
        ['The smallest change an instrument can show is its…', [['resolution', 'A ruler marked in mm has a resolution of 1 mm'], ['accuracy', 'Accuracy means close to the true value'], ['range', 'The range is the smallest to the largest value it can measure'], ['zero error', 'A zero error is a reading when it should show zero']]],
        ['An experiment that measures what it sets out to measure is…', [['valid', 'Valid is about the test itself: one variable changed, the right thing measured'], ['precise', 'Precise means the readings are close to each other'], ['accurate', 'Accurate means close to the true value'], ['reliable', 'Reliable means the same when you repeat it']]]
      ]); },
      judge(r) { return from(r, 'S3.6-judge', [
        ['Which describes these results?', [['Precise but not accurate', 'The readings are close together, but their mean is far from 9.8'], ['Accurate but not precise', 'They are close together, but their mean is far from 9.8'], ['Accurate and precise', 'They are close together, but their mean is far from 9.8'], ['Neither accurate nor precise', 'They are close together, so they are precise']], [INV('True value: 9.8 m/s². Readings: 9.1, 9.2, 9.1 m/s². Mean: 9.1 m/s².')], 'precise'],
        ['Which describes these results?', [['Accurate but not precise', 'The mean is 9.8, but the readings are spread out'], ['Precise but not accurate', 'They are spread out, but their mean is 9.8'], ['Accurate and precise', 'They are spread out, so they are not precise'], ['Neither accurate nor precise', 'Their mean is 9.8, so the result is accurate']], [INV('True value: 9.8 m/s². Readings: 9.0, 10.5, 9.9 m/s². Mean: 9.8 m/s².')], 'accurate'],
        ['Which describes these results?', [['Accurate and precise', 'The readings are close together and their mean is 9.8'], ['Precise but not accurate', 'Their mean is 9.8 too'], ['Accurate but not precise', 'They are close together too'], ['Neither accurate nor precise', 'They are close together and their mean is 9.8']], [INV('True value: 9.8 m/s². Readings: 9.8, 9.7, 9.8 m/s². Mean: 9.8 m/s².')]],
        ['Which describes these results?', [['Neither accurate nor precise', 'The readings are spread out and their mean is far from 9.8'], ['Precise but not accurate', 'They are spread out, so they are not precise'], ['Accurate but not precise', 'Their mean is far from 9.8'], ['Accurate and precise', 'They are spread out and their mean is far from 9.8']], [INV('True value: 9.8 m/s². Readings: 7.9, 8.8, 8.3 m/s². Mean: 8.3 m/s².')]]
      ]); },
      zero(r) {
        const z = pick(r, [0.2, 0.3, 0.5, -0.2, -0.3]), m = pick(r, [24.6, 31.8, 52.4, 18.7]), R = r1(m + z);
        const zs = z < 0 ? '−' + num(-z) : num(z);
        return typed('S3.6-zero', 'A balance reads ⟦' + zs + ' g⟧ with nothing on it. A stone reads ⟦' + R.toFixed(1) + ' g⟧. Find its true mass.', 'g', m,
          [['mass', 'reading − zero reading'], ['mass', R.toFixed(1) + ' − ' + (z < 0 ? '(' + zs + ')' : zs)], ['mass', num(m) + ' g']], { key: 'z' + z + m, group: 'zero' });
      },
      uncert(r) {
        const [v, u, d] = pick(r, [[[4.1, 4.3, 4.2], 's', 1], [[2.46, 2.50, 2.48], 's', 2], [[12.4, 12.0, 12.2], 'cm', 1], [[0.52, 0.58, 0.55], 'A', 2], [[31, 35, 33], '°C', 0]]);
        const hi = Math.max(...v), lo = Math.min(...v), h = Math.round((hi - lo) / 2 * 1000) / 1000, f = x => d ? x.toFixed(d) : String(x);
        return typed('S3.6-uncert', 'Repeats: ' + v.map(x => '⟦' + f(x) + ' ' + u + '⟧').join(', ') + '. Find the uncertainty from the range.', u, h,
          [['uncertainty', 'range ÷ 2'], ['uncertainty', '(' + f(hi) + ' − ' + f(lo) + ') ÷ 2'], ['uncertainty', num(h) + ' ' + u]], { key: 'u' + v.join(), group: 'uncert' });
      },
      error(r) { const O = (t, e) => [['A zero error: every reading is out by the same amount', e[0]], ['A random error: readings scatter either way', e[1]], ['Parallax: the reading depends on where the eye is', e[2]], ['An anomaly: one reading does not fit', e[3]]].map((o, i) => i === t ? [o[0], e[4]] : o);
        const [q, t, why, tag] = pick(r, [
          ['Every length is measured from the end of a ruler that is worn down by 2 mm.', 0, ['', 'The worn end shifts every reading the same way', 'Where the eye is does not cause it', 'Every reading is affected, not one', 'The worn end makes every length 2 mm too long'], 'zero-def'],
          ['A student times the same fall by hand five times. Some times are a little long, some short.', 1, ['The times are not all out the same way', '', 'Where the eye is does not cause it', 'Every time is affected, not one', 'Reaction time makes each time a little long or short'], 'falling'],
          ['A student reads a measuring cylinder from above the water level.', 2, ['It depends on how the cylinder is read, not its scale', 'It comes from the eye being above the level', '', 'Every reading is affected, not one', 'Looking from above makes the level seem different'], 'parallax'],
          ['One time out of five is written as 41.2 s instead of 14.2 s.', 3, ['Only one reading is affected', 'Only one reading is affected', 'Where the eye is does not cause it', '', 'One reading was written down wrong; the rest are fine'], 'anomaly']
        ]);
        const opts = O(t, why), list = [opts[t]].concat(opts.filter((o, i) => i !== t));
        return Object.assign(choice(r, 'S3.6-error', 'Which kind of error is this?', list, ''), { key: 'S3.6-error' + q, group: tag, fig: card([INV(q)]), fbUnder: true });
      }
    }
  };

  C.S3 = { name: 'Practical skills', points: ['S3.1', 'S3.2', 'S3.3', 'S3.4', 'S3.5', 'S3.6'] };
  // at least 5 easy, 5 middle and 4 hard kinds in each star, as for the Exam technique stars
  Object.assign(C.LEVEL, {
    'S3.1': { which: 1, iv: 1, dv: 1, control: 2, aim: 2, two: 3 }, 'S3.2': { table: 1, repeat: 2, anomaly: 2, mean: 2, values: 3 }, 'S3.3': { hazard: 1, method: 2, improve: 3, gap: 3 },
    'S3.4': { instrument: 1, meter: 1, best: 2, plan: 3 }, 'S3.5': { where: 1, res: 1, diff: 2, many: 2, how: 2 }, 'S3.6': { terms: 1, judge: 2, zero: 3, uncert: 3, error: 3 } });
  const S = (id, name, points, o) => C.star(id, name, points, o, 'Practical skills');
  Object.assign(C.STARS, {
    K13: S('K13', 'Variables and planning', ['S3.1', 'S3.2', 'S3.3'], { choice: 1, idCap: 1, groupCap: 1, hardFirst: true }),
    K14: S('K14', 'Measuring well', ['S3.4', 'S3.5', 'S3.6'], { choice: 1, idCap: 1, groupCap: 1, hardFirst: true })
  });
})();
