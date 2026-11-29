/* BUILDER LAB, Phase 1, weeks 1 and 2: six full lessons, the question generators and the diagnostic.
   Question types: mcq, num, text (Socratic, self-rated), code (runs in the in-page Python), gen (fresh numbers every time).
   Gossip voice, no em dashes. */
const rint = (a, b) => a + Math.floor(Math.random() * (b - a + 1))
const pick = arr => arr[Math.floor(Math.random() * arr.length)]
const signed = (n, first) => (first ? (n < 0 ? '-' : '') + Math.abs(n) : (n < 0 ? ' - ' : ' + ') + Math.abs(n))

/* Generators: every call returns a brand new numeric question with its own hints and worked solution. */
const GEN = {
  bathtub() { const L = pick([20, 30, 40, 50, 60, 80]), a = rint(5, 12), b = rint(1, a - 2), t = rint(3, 6); return { t: 'num', tag: 'systems', q: `A bathtub starts at ${L} L. The tap adds ${a} L per minute and the drain removes ${b} L per minute. What is the level after ${t} minutes?`, ans: L + (a - b) * t, tol: 0, hints: ['The state is the water level. Find how it changes in ONE minute.', `Net change per minute = ${a} - ${b}. Now repeat it ${t} times.`, `Net per minute is ${a - b}. Over ${t} minutes that is ${(a - b) * t}. Add it to the start of ${L}.`], sol: `${L} + (${a} - ${b}) x ${t} = ${L + (a - b) * t}` } },
  percentOf() { const p = pick([10, 15, 20, 25, 30, 40, 60, 75]), n = pick([40, 60, 80, 120, 160, 200, 240, 400]); return { t: 'num', tag: 'percent', q: `What is ${p}% of ${n}?`, ans: p / 100 * n, tol: 0.01, hints: ['Percent means "per 100".', `Turn ${p}% into the decimal ${p / 100}.`, `Multiply: ${p / 100} x ${n}.`], sol: `${p / 100} x ${n} = ${p / 100 * n}` } },
  percentChange() { const a = pick([20, 40, 60, 80, 100, 200]), pc = pick([10, 20, 25, 50]), b = a * (1 + pc / 100); return { t: 'num', tag: 'percent', q: `A value goes from ${a} to ${b}. What is the percent increase?`, ans: pc, tol: 0.01, hints: ['Percent change compares the change to the OLD value.', `Change = ${b} - ${a}. Then divide by the old value ${a}.`, `(${b} - ${a}) / ${a} = ${(b - a) / a}. Turn it into a percent.`], sol: `(${b} - ${a}) / ${a} = ${(b - a) / a}, which is ${pc}%` } },
  compound() { const s = pick([100, 200, 300, 500]), r = pick([5, 10]), n = pick([2, 3]); const v = Math.round(s * Math.pow(1 + r / 100, n) * 100) / 100; return { t: 'num', tag: 'growth', q: `Start with ${s}. It grows ${r}% each year for ${n} years. What is it at the end? (Round to 2 decimals.)`, ans: v, tol: 0.02, hints: ['Growing by r percent means multiplying by (1 + r).', `The multiplier is ${1 + r / 100}. You multiply once per year.`, `${s} x ${1 + r / 100} ${n > 1 ? 'x ' + (1 + r / 100) : ''} ${n > 2 ? 'x ' + (1 + r / 100) : ''} gives the answer.`], sol: `${s} x ${1 + r / 100}^${n} = ${v}` } },
  ratioScale() { const [a, b] = pick([[2, 3], [3, 5], [4, 7], [2, 5]]), k = rint(2, 6); return { t: 'num', tag: 'ratio', q: `A mix uses ${a} parts red to ${b} parts blue. How many parts blue go with ${a * k} parts red?`, ans: b * k, tol: 0, hints: ['A ratio is a recipe. Scale BOTH sides by the same number.', `${a} became ${a * k}. How many times bigger is that?`, `It is ${k} times bigger, so blue is ${b} x ${k}.`], sol: `${b} x ${k} = ${b * k}` } },
  solve1() { const a = rint(2, 9), x = rint(1, 12), b = rint(1, 20), c = a * x + b; return { t: 'num', tag: 'algebra', q: `Solve for x:  ${a}x + ${b} = ${c}`, ans: x, tol: 0, hints: ['Undo operations in reverse order. What was done to x LAST?', `The ${b} was added last. Subtract ${b} from both sides first.`, `${a}x = ${c - b}. Now divide both sides by ${a}.`], sol: `${a}x = ${c} - ${b} = ${c - b}, so x = ${c - b} / ${a} = ${x}` } },
  rearrange() { const m = rint(2, 10), a = rint(2, 9), F = m * a; return { t: 'num', tag: 'algebra', q: `Using F = m x a: F = ${F} and m = ${m}. What is a?`, ans: a, tol: 0, hints: ['You need a alone. What is a being multiplied by?', 'Divide both sides by m.', `a = F / m = ${F} / ${m}.`], sol: `a = ${F} / ${m} = ${a}` } },
  funcEval() { const a = pick([-3, -2, -1, 2, 3, 4, 5]), b = rint(-5, 10), x = rint(-3, 6); return { t: 'num', tag: 'function', q: `f(x) = ${a}x ${signed(b)}. What is f(${x})?`, ans: a * x + b, tol: 0, hints: ['Put the input in place of x.', `Replace every x with ${x}: ${a} x ${x < 0 ? '(' + x + ')' : x} ${signed(b)}.`, `${a} x ${x} = ${a * x}, then ${signed(b)}.`], sol: `${a} x ${x} ${signed(b)} = ${a * x + b}` } },
  slope() { const s = pick([-3, -2, -1, 1, 2, 3, 4]), dx = rint(1, 4), x1 = rint(-3, 3), y1 = rint(-4, 6); return { t: 'num', tag: 'graph', q: `A straight line passes through (${x1}, ${y1}) and (${x1 + dx}, ${y1 + s * dx}). What is its slope?`, ans: s, tol: 0, hints: ['Slope is rise over run: how much y changes per step in x.', `Rise = ${y1 + s * dx} - ${y1}. Run = ${x1 + dx} - ${x1}.`, `Rise ${s * dx}, run ${dx}. Divide.`], sol: `${s * dx} / ${dx} = ${s}` } }
}

const LESSONS = [
  { id: 'l1', week: 1, title: 'What is a system, and what is a model?', tags: ['systems', 'variables'], minutes: 90,
    suite: [['escape-velocity', 'drive'], ['escape-velocity', 'fall'], ['bit-in-a-bug', 'feedback']],
    cards: [['BioChemGuide', 'feedback-loops'], ['PhysicsGuide', 'motion-graphs']],
    objective: 'Name the state, inputs, rules and assumptions of a simple system, and say what a model leaves out.',
    overview: { cols: [['Real system (bathtub, bank, coffee)'], ['Pick the variables', 'Pick the rules'], ['MODEL'], ['Run it over time'], ['Predictions'], ['Compare with reality, then revise']] },
    arch: { root: 'A model', kids: [{ t: 'State: what is true right now', kids: [{ t: 'water level' }, { t: 'balance' }] }, { t: 'Inputs: what you can push', kids: [{ t: 'tap flow' }, { t: 'deposit' }] }, { t: 'Rules: how the state changes each step', kids: [{ t: 'new = old + in - out' }] }, { t: 'Assumptions: what you ignore', kids: [{ t: 'splashing, evaporation' }] }] },
    connects: ['Dead Signal: a circuit is a system. Voltage is the input, the lamp is the output.', 'Escape Velocity: a falling ball has a state (height, speed) and a rule (gravity).', 'Plot Twist: exponential growth is one rule applied again and again.'],
    explain: ['Okay so here is the whole secret of this program. Everything you want to build or discover is a SYSTEM: a bunch of things that affect each other over time. A bathtub, a bank account, a neuron, a heater, a population.', 'A MODEL is your cheat sheet of that system. You do not copy reality, you keep only the parts that matter. The map is not the city, and that is the point. A map of every pebble would be useless.', 'Four pieces every time. STATE: what is true right now (water level). INPUTS: what you can push (tap, drain). RULES: how the state changes each tick (new level = old level + in - out). ASSUMPTIONS: what you chose to ignore (splashing, evaporation). Plot twist: the assumptions are where models secretly lie, so keep a list.', 'Good scientists do not ask "is my model true?" They ask "is it useful, and where does it break?"'],
    examples: [{ t: 'Bathtub', b: 'State: level in liters. Inputs: tap 8 L per minute, drain 5 L per minute. Rule: next level = level now + 8 - 5. From 50 L: 50, 53, 56, 59, 62.' }, { t: 'Bank account', b: 'State: balance. Input: deposit. Rule: next balance = balance + deposit + interest. Same shape as the bathtub, different costume.' }],
    widget: 'tank',
    socratic: [
      { t: 'text', tag: 'systems', q: 'The tap is on and the drain is open. WITHOUT calculating anything, what has to be true for the water level to stay perfectly constant?', hints: ['Think about the two things that change the level: water coming in and water going out.', 'Compare the two flows. What if one is bigger than the other?', 'The level is constant when the water in per minute equals the water out per minute. Net change is zero.'], sol: 'Inflow equals outflow. Net change is zero, so the state stops changing. That situation is called an equilibrium, and you will meet it again in phase 2.' },
      { t: 'text', tag: 'variables', q: 'A cup of coffee cools on your desk. Name one state variable, one input from the environment, and one thing a simple model would ignore.', hints: ['A state variable is something about the coffee itself that changes.', 'An input comes from outside the coffee. Think about the room.', 'State: coffee temperature. Environment input: room temperature. Ignored: evaporation, the cup material, drafts.'], sol: 'State: coffee temperature. Input: room temperature. Ignored: evaporation, cup material, drafts, the spoon you used. A model that tracks only those two temperatures is already useful.' }
    ],
    exercises: [
      { t: 'mcq', tag: 'variables', q: 'Which of these is a STATE variable of a bathtub model?', opts: ['The water level', 'The brand of the tap', 'The color of the tub', 'The day of the week'], a: 0, why: 'State is what changes as the system runs. The level changes, the brand does not.' },
      { t: 'mcq', tag: 'systems', q: 'A bank model ignores inflation. What is that?', opts: ['An assumption', 'A state variable', 'An input', 'A rule'], a: 0, why: 'Things you leave out on purpose are assumptions, and they limit the questions the model can answer.' },
      { t: 'gen', g: 'bathtub' }, { t: 'gen', g: 'bathtub' }
    ],
    summary: ['A system is things that affect each other over time.', 'A model keeps state, inputs, rules and assumptions.', 'Assumptions are where models quietly fail.', 'Useful beats true: always ask where it breaks.'],
    check: [
      { t: 'mcq', tag: 'variables', q: 'Which is a STATE variable of a bathtub?', opts: ['Water level', 'The tap brand', 'The color of the tub', 'The time of day'], a: 0, why: 'The level changes as the system runs.' },
      { t: 'mcq', tag: 'systems', q: 'In "new level = old level + in - out", what is this?', opts: ['A rule', 'An assumption', 'A state', 'An input'], a: 0, why: 'It tells you how the state changes each step.' },
      { t: 'num', tag: 'systems', q: 'The level starts at 20 L. The tap adds 6 L per minute and the drain removes 2 L per minute. Level after 3 minutes?', ans: 32, tol: 0, why: '20 + (6 - 2) x 3 = 32.' },
      { t: 'mcq', tag: 'systems', q: 'Ignoring evaporation in a bathtub model is an example of...', opts: ['An assumption', 'A state', 'An input', 'A bug in the tap'], a: 0, why: 'A deliberate simplification.' },
      { t: 'mcq', tag: 'systems', q: 'When inflow equals outflow, the level...', opts: ['Stays constant', 'Rises forever', 'Falls forever', 'Becomes zero'], a: 0, why: 'Net change is zero. That is an equilibrium.' }
    ],
    mastery: [
      { t: 'gen', g: 'bathtub' }, { t: 'gen', g: 'bathtub' },
      { t: 'mcq', tag: 'systems', q: 'What is a model?', opts: ['A simplified description that keeps what matters for a question', 'An exact copy of reality', 'A computer program only', 'A graph'], a: 0, why: 'Models simplify on purpose.' },
      { t: 'mcq', tag: 'variables', q: 'A thermostat model tracks room temperature. Room temperature is the...', opts: ['State', 'Assumption', 'Output only', 'Rule'], a: 0, why: 'It is what is true right now and changes.' },
      { t: 'mcq', tag: 'systems', q: 'A model predicts well for 10 days then fails badly. The best first question is...', opts: ['Which assumption stopped being true?', 'Who made the model?', 'Is the computer broken?', 'Can we delete the data?'], a: 0, why: 'Failures usually trace back to an assumption.' },
      { t: 'num', tag: 'systems', q: 'Balance 500. Each month +50 deposit, no interest. Balance after 6 months?', ans: 800, tol: 0, why: '500 + 6 x 50 = 800.' }
    ],
    own: 'In your own words: what is a system, what is a model, and why do assumptions matter? Use the bathtub or an example of your own.' },

  { id: 'l2', week: 1, title: 'Ratios, percentages and growth', tags: ['percent', 'ratio', 'growth'], minutes: 90,
    suite: [['plot-twist', 'pizza'], ['plot-twist', 'growth']],
    cards: [['MathGuide', 'fractions-percent'], ['MathGuide', 'ratios-variation'], ['MathGuide', 'exponent-rules'], ['MathGuide', 'growth-decay']],
    objective: 'Turn percentages into multipliers, scale ratios and compute growth over several steps.',
    overview: { cols: [['Ratio: a per b'], ['Percent: per 100'], ['Percent change: new vs old'], ['Growth multiplier (1 + r)'], ['Repeat it n times']] },
    arch: { root: 'Growth', kids: [{ t: 'Ratio', kids: [{ t: '2 : 1 recipe' }] }, { t: 'Percent', kids: [{ t: '30% = 0.30' }] }, { t: 'Multiplier', kids: [{ t: '+5% means x 1.05' }] }, { t: 'Compounding', kids: [{ t: 'start x (1 + r)^n' }] }] },
    connects: ['Plot Twist: fractions and exponential growth lessons.', 'Live Wire: an RC circuit charges on an exponential curve.', 'Project 2: the population model is exactly this idea in a loop.'],
    explain: ['Quick tour. A RATIO says how much of one thing per another: 2 cups of flour to 1 cup of sugar. Double the recipe, same ratio.', 'PERCENT means per 100. 30 percent is 30 out of 100, which is 0.30. So 30 percent of 80 is 0.30 x 80 = 24. Turn the percent into a decimal, multiply, done.', 'PERCENT CHANGE compares new to old: (new - old) / old. Price goes 50 to 60? That is 10 / 50 = 0.20, so 20 percent up. Plot twist: going back from 60 to 50 is only 16.7 percent. Percent changes are not symmetric, because the base changed.', 'GROWTH is the one you need for models. Growing by 5 percent means multiply by 1.05. Do it again, multiply again. After n steps: start x 1.05^n. That is why growth curves bend upward: each step grows a bigger number.'],
    examples: [{ t: 'Savings', b: '1000 at 5 percent a year. Year 1: 1050. Year 2: 1102.50. Year 3: 1157.63. A table beats a formula for building intuition.' }, { t: 'Recipe', b: '2 : 1 flour to sugar. 8 cups of flour needs 4 cups of sugar (scale both sides by 4).' }],
    widget: 'growth',
    socratic: [
      { t: 'text', tag: 'percent', q: 'A store raises a price by 20 percent, then cuts it by 20 percent. Is the final price the same as the start? Predict first, then test with a price of 100.', hints: ['Do the two steps separately. What number is the second percent taken OF?', 'After the +20 percent the price is 120. Now take 20 percent of THAT.', '100 goes to 120, then to 96. It ends 4 percent lower.'], sol: 'It ends at 96, not 100. The second 20 percent is taken from a bigger number (120), so it removes more. Percent changes are measured against different bases.' },
      { t: 'text', tag: 'growth', q: 'Growth of 7 percent per year. Roughly how long until the value doubles? Estimate before calculating.', hints: ['Try a table: multiply by 1.07 again and again.', 'Count how many multiplications until you pass 2.', 'About 10 years (1.07^10 is about 1.97, 11 years is 2.1). Shortcut: 72 divided by the percent, so 72 / 7 is about 10.3.'], sol: 'About 10 years. The rule of 72 gives 72 / 7 = 10.3. It works because repeated multiplication by 1.07 bends upward at a predictable rate.' }
    ],
    exercises: [{ t: 'gen', g: 'percentOf' }, { t: 'gen', g: 'percentChange' }, { t: 'gen', g: 'compound' }, { t: 'gen', g: 'ratioScale' }, { t: 'mcq', tag: 'growth', q: 'Which multiplier represents a 12 percent increase?', opts: ['1.12', '0.12', '12', '1.012'], a: 0, why: 'Start from 100 percent and add 12 percent: 112 percent is 1.12.' }],
    summary: ['Ratio: the recipe stays the same when you scale both sides.', 'Percent: per 100, so divide by 100 to get the decimal.', 'Percent change: (new - old) / old.', 'Growth by r: multiply by (1 + r) once per step.'],
    check: [
      { t: 'mcq', tag: 'growth', q: 'What multiplier means "grows by 8 percent"?', opts: ['1.08', '0.08', '8', '1.8'], a: 0, why: '100 percent + 8 percent = 108 percent = 1.08.' },
      { t: 'num', tag: 'percent', q: 'What is 25% of 240?', ans: 60, tol: 0, why: '0.25 x 240 = 60.' },
      { t: 'num', tag: 'percent', q: 'A value grows from 80 to 100. What is the percent change?', ans: 25, tol: 0.01, why: '(100 - 80) / 80 = 0.25.' },
      { t: 'num', tag: 'growth', q: 'Start with 200. It grows 10% per year for 2 years. Final value?', ans: 242, tol: 0.01, why: '200 x 1.1 x 1.1 = 242.' },
      { t: 'mcq', tag: 'ratio', q: 'A recipe is 3 : 2 sugar to flour. With 9 sugar, how much flour?', opts: ['6', '5', '4', '12'], a: 0, why: 'Scale both by 3: 9 : 6.' }
    ],
    mastery: [{ t: 'gen', g: 'percentOf' }, { t: 'gen', g: 'percentChange' }, { t: 'gen', g: 'compound' }, { t: 'gen', g: 'ratioScale' }, { t: 'mcq', tag: 'growth', q: 'Why does a growth curve bend upward?', opts: ['Each step grows from a bigger number', 'The rate itself increases', 'Percent changes are symmetric', 'Because of rounding'], a: 0, why: 'The same percent of a larger number is a larger gain.' }, { t: 'mcq', tag: 'percent', q: 'A price drops 50 percent, then rises 50 percent. Compared with the start, the price is...', opts: ['Lower', 'The same', 'Higher', 'Zero'], a: 0, why: '100 to 50 to 75.' }],
    own: 'In your own words: why is growth by percent the same as multiplying, and why does it bend upward? Give a concrete example with numbers.' },

  { id: 'l3', week: 1, title: 'Variables, equations and rearranging', tags: ['algebra', 'variables'], minutes: 90,
    suite: [['plot-twist', 'balance'], ['plot-twist', 'systems'], ['escape-velocity', 'push'], ['live-wire', 'ohm']],
    cards: [['MathGuide', 'solving-equations']],
    objective: 'Solve equations by undoing operations in reverse order and rearrange formulas to isolate any variable.',
    overview: { cols: [['A formula (v = d / t)'], ['Choose what to find'], ['Undo operations in reverse'], ['Plug in numbers'], ['Sanity check']] },
    arch: { root: 'Equation', kids: [{ t: 'The balance rule', kids: [{ t: 'same move on both sides' }] }, { t: 'Undo order', kids: [{ t: 'undo + and - first' }, { t: 'then x and /' }] }, { t: 'Rearranging', kids: [{ t: 'd = v x t' }, { t: 'a = F / m' }] }] },
    connects: ['Escape Velocity: F = m x a.', 'Live Wire: Ohm\'s law V = I x R.', 'Plot Twist: the solve for x lesson.'],
    explain: ['An equation is a balanced scale. Do the same thing to both sides and it stays balanced.', 'To free x, undo what happened to it in REVERSE order. 3x + 4 = 19: x was multiplied by 3, then 4 was added. Undo the add first: 3x = 15. Then undo the multiply: x = 5.', 'Rearranging a formula is the same trick with letters. v = d / t. Want d? Multiply both sides by t: d = v x t. Want t? Divide both sides of d = v x t by v: t = d / v.', 'Always sanity check by plugging your answer back in. If it does not balance, something went wrong, and now you know it.'],
    examples: [{ t: 'Solve', b: '2x + 6 = 20 -> 2x = 14 -> x = 7. Check: 2 x 7 + 6 = 20.' }, { t: 'Rearrange', b: 'V = I x R, so I = V / R. 12 V across 4 ohms gives 3 A.' }],
    widget: null,
    socratic: [
      { t: 'text', tag: 'algebra', q: 'You solved 3x + 4 = 19 and got x = 5. Convince me it is right WITHOUT solving it again.', hints: ['What can you do with a candidate answer?', 'Put it back into the original equation.', '3 x 5 + 4 = 19 and 19 = 19, so it balances.'], sol: 'Substitute: 3 x 5 + 4 = 19. Both sides match, so x = 5 is correct. Checking is a free way to catch mistakes.' },
      { t: 'text', tag: 'algebra', q: 'Why do we undo the "+ 4" BEFORE undoing the "x 3" when solving 3x + 4 = 19?', hints: ['Look at how the left side was built. What was done to x first?', 'x was multiplied first, then 4 was added to the whole product.', 'Undo in reverse order, last step first, like undressing: shoes before socks.'], sol: 'The add was applied last, so it must be undone first. Same logic as getting dressed in reverse.' }
    ],
    exercises: [{ t: 'gen', g: 'solve1' }, { t: 'gen', g: 'solve1' }, { t: 'gen', g: 'rearrange' }, { t: 'mcq', tag: 'algebra', q: 'Which is a correct rearrangement of d = v x t for t?', opts: ['t = d / v', 't = d x v', 't = v / d', 't = d - v'], a: 0, why: 'Divide both sides by v.' }],
    summary: ['An equation is a balance. Same move on both sides.', 'Undo operations in reverse order.', 'Rearranging is solving with letters.', 'Check by plugging the answer back in.'],
    check: [
      { t: 'num', tag: 'algebra', q: 'Solve 2x + 3 = 11.', ans: 4, tol: 0, why: '2x = 8, x = 4.' },
      { t: 'num', tag: 'algebra', q: 'Solve 5x - 10 = 20.', ans: 6, tol: 0, why: '5x = 30, x = 6.' },
      { t: 'mcq', tag: 'algebra', q: 'F = m x a. Which gives a?', opts: ['a = F / m', 'a = F x m', 'a = m / F', 'a = F - m'], a: 0, why: 'Divide both sides by m.' },
      { t: 'mcq', tag: 'algebra', q: 'First step for 4x - 7 = 21?', opts: ['Add 7 to both sides', 'Divide the left side by 4 only', 'Subtract 21', 'Multiply by 7'], a: 0, why: 'Undo the subtraction of 7 first.' },
      { t: 'num', tag: 'variables', q: 'V = I x R with V = 12 and R = 4. What is I?', ans: 3, tol: 0, why: 'I = V / R = 3.' }
    ],
    mastery: [{ t: 'gen', g: 'solve1' }, { t: 'gen', g: 'solve1' }, { t: 'gen', g: 'rearrange' }, { t: 'mcq', tag: 'algebra', q: 'Which move is NOT allowed?', opts: ['Adding 5 to only the left side', 'Subtracting 3 from both sides', 'Dividing both sides by 2', 'Multiplying both sides by 4'], a: 0, why: 'Both sides must change together or the balance breaks.' }, { t: 'num', tag: 'algebra', q: 'Solve 7x = 63.', ans: 9, tol: 0, why: '63 / 7 = 9.' }],
    own: 'In your own words: explain how to solve 3x + 4 = 19 and why the order of steps matters. Then explain how rearranging d = v x t for t is the same idea.' },

  { id: 'l4', week: 2, title: 'Functions and graphs', tags: ['function', 'graph'], minutes: 90,
    suite: [['plot-twist', 'line'], ['plot-twist', 'parab'], ['plot-twist', 'graphs']],
    cards: [['MathGuide', 'what-is-function'], ['MathGuide', 'linear-functions'], ['MathGuide', 'parabolas']],
    objective: 'Read a function as input to output, build a table, graph it, and read slope and intercept.',
    overview: { cols: [['Input x'], ['Rule f'], ['Output f(x)'], ['Table of pairs'], ['Points on a graph']] },
    arch: { root: 'A function', kids: [{ t: 'Rule', kids: [{ t: 'f(x) = 2x + 1' }] }, { t: 'Slope a', kids: [{ t: 'rise over run' }] }, { t: 'Intercept b', kids: [{ t: 'value when x = 0' }] }, { t: 'Shapes', kids: [{ t: 'line' }, { t: 'curve (x squared)' }] }] },
    connects: ['Plot Twist: lines and parabolas.', 'Live Wire: V = I x R is a function, current in and voltage out.', 'L1: the bathtub level over time is a function of time.'],
    explain: ['A function is a vending machine. One input goes in, exactly one output comes out. f(x) = 2x + 1 means double it and add one.', 'Make a table: x = 0 gives 1, x = 1 gives 3, x = 2 gives 5. Plot those pairs and they line up. That is a line.', 'In y = a x + b, a is the SLOPE (how much y climbs per step right) and b is the INTERCEPT (where it starts when x = 0).', 'Curves exist too. y = x squared is a parabola: tiny near zero, then it takes off. Same vending machine, different rule.', 'Reading a graph: pick an x, go up to the curve, go across to y. That is evaluating the function with your eyes.'],
    examples: [{ t: 'Table', b: 'f(x) = 2x + 1:  x = -1, 0, 1, 2 gives f = -1, 1, 3, 5.' }, { t: 'Slope', b: 'Through (0, 1) and (2, 5): rise 4, run 2, slope 2.' }],
    widget: 'func',
    socratic: [
      { t: 'text', tag: 'function', q: 'In y = 3x - 2, predict y when x = 4 and the slope of the line. Then check with the widget above (set a = 3, b = -2).', hints: ['Put 4 in place of x.', '3 x 4 = 12, then subtract 2.', 'y = 10. The slope is the number multiplying x: 3.'], sol: 'y = 3 x 4 - 2 = 10 and the slope is 3. The widget should show the line climbing 3 for every 1 step right and crossing the y axis at -2.' },
      { t: 'text', tag: 'graph', q: 'Two lines have the SAME slope but DIFFERENT intercepts. Describe how they look relative to each other, and why.', hints: ['Slope is the steepness. What does equal steepness mean visually?', 'Intercept is where each line crosses the y axis.', 'They are parallel: same tilt, shifted up or down from each other.'], sol: 'Parallel lines. Same slope means same steepness, so they never meet. The intercept only shifts the whole line up or down.' }
    ],
    exercises: [{ t: 'gen', g: 'funcEval' }, { t: 'gen', g: 'funcEval' }, { t: 'gen', g: 'slope' }, { t: 'mcq', tag: 'graph', q: 'What does a NEGATIVE slope mean?', opts: ['The output goes down as the input goes up', 'The line is vertical', 'The line starts at zero', 'The graph is wrong'], a: 0, why: 'Negative slope tilts downward to the right.' }],
    summary: ['A function turns each input into exactly one output.', 'A table of pairs becomes a graph of points.', 'In y = a x + b, a is the slope and b is the intercept.', 'Slope is rise over run.'],
    check: [
      { t: 'num', tag: 'function', q: 'f(x) = 2x + 5. What is f(3)?', ans: 11, tol: 0, why: '2 x 3 + 5 = 11.' },
      { t: 'num', tag: 'graph', q: 'A line passes through (1, 2) and (3, 8). What is its slope?', ans: 3, tol: 0, why: 'Rise 6, run 2.' },
      { t: 'mcq', tag: 'graph', q: 'In y = 4x + 7, the intercept is...', opts: ['7', '4', '11', '0'], a: 0, why: 'It is the value when x = 0.' },
      { t: 'mcq', tag: 'function', q: 'Which graph shape is y = x squared?', opts: ['A parabola', 'A straight line', 'A circle', 'A wave'], a: 0, why: 'Squared inputs make a U shape.' },
      { t: 'mcq', tag: 'graph', q: 'If the slope is 0 the line is...', opts: ['Horizontal', 'Vertical', 'Steep', 'Curved'], a: 0, why: 'No rise, only run.' }
    ],
    mastery: [{ t: 'gen', g: 'funcEval' }, { t: 'gen', g: 'funcEval' }, { t: 'gen', g: 'slope' }, { t: 'gen', g: 'slope' }, { t: 'mcq', tag: 'function', q: 'A function can give two different outputs for the same input.', opts: ['False: one input gives exactly one output', 'True, always', 'True for lines', 'Only for curves'], a: 0, why: 'That is what makes it a function.' }, { t: 'mcq', tag: 'graph', q: 'Raising b in y = a x + b moves the line...', opts: ['Up', 'Down', 'To the right', 'Nowhere'], a: 0, why: 'The intercept moves the line vertically.' }],
    own: 'In your own words: what is a function, and what do slope and intercept tell you about a line? Use a real-world example like a taxi fare or a bathtub.' },

  { id: 'l5', week: 2, title: 'Python: variables, expressions and functions', tags: ['python', 'variables'], minutes: 120,
    suite: [['white-hat', 'py1'], ['white-hat', 'py3']],
    cards: [['CyberGuide', 'python-for-security']],
    objective: 'Write Python with variables, expressions and functions, and predict what a program prints.',
    overview: { cols: [['Variables: names for values'], ['Expressions: math'], ['Functions: reusable recipes'], ['Python runs top to bottom'], ['Read the output']] },
    arch: { root: 'A Python program', kids: [{ t: 'Variables', kids: [{ t: 'x = 5' }] }, { t: 'Types', kids: [{ t: 'int, float, str, bool' }] }, { t: 'Expressions', kids: [{ t: 'x * 2 + 1' }] }, { t: 'Functions', kids: [{ t: 'def area(w, h): return w * h' }] }] },
    connects: ['White Hat levels 1 and 2 have more Python practice.', 'The f(x) functions from lesson 4 become real Python functions here.', 'Project 1 (calculator) uses exactly these skills.'],
    explain: ['Python is an obedient reader. It starts at the top and does one line at a time. No guessing, no mind reading.', 'A VARIABLE is a name stuck on a value: price = 20. Types: int for whole numbers, float for decimals, str for text, bool for True or False.', 'A FUNCTION is a recipe you name once and reuse: def area(w, h): return w * h. The return is what you get back, exactly like the output of the vending machine from lesson 4.', 'Debugging tip number one: TRACE it by hand. Write each variable and its value after every line. That is literally what Python does. Heads up: the box below is a small Python for learning, so some advanced features are missing. Your projects will use real python3 on your computer.'],
    examples: [{ t: 'Function', b: 'def double(x):\n    return 2 * x\n\nprint(double(21))   # 42' }, { t: 'Trace', b: 'a = 3\nb = a * 2\na = b + 1\nprint(a, b)   # 7 6' }],
    widget: 'sandbox', sandbox: 'a = 3\nb = a * 2\na = b + 1\nprint(a, b)\n',
    socratic: [
      { t: 'text', tag: 'python', q: 'Predict the output BEFORE running it:  a = 3,  b = a * 2,  a = b + 1,  print(a, b).  Then run it in the practice box above.', hints: ['Go line by line and write the value of a and b after each line.', 'After line 2: a = 3, b = 6. What does line 3 do to a?', 'a becomes 6 + 1 = 7 while b stays 6. It prints 7 6.'], sol: 'It prints 7 6. Assignment does not link variables: b = a * 2 copied the value 6, so changing a later does not change b.' },
      { t: 'text', tag: 'python', q: 'Why does a function use RETURN instead of print? When would you want each?', hints: ['Where does the result go in each case?', 'print shows text to a person. return hands a value back to the code that called it.', 'Use return when other code needs the value (to compute more). Use print when a human needs to see it.'], sol: 'return passes a value back so you can keep using it (add it, plot it, store it). print only displays it. Models mostly use return so results can feed other steps.' }
    ],
    exercises: [
      { t: 'code', tag: 'python', q: 'Write a function area(w, h) that returns width times height. The last line prints area(4, 5), so it should print 20.', starter: 'def area(w, h):\n    pass\n\nprint(area(4, 5))\n', check: (o, s) => (/def\s+area/.test(s) && /return/.test(s) && o.trim() === '20') || 'It should print 20, and area must use return.', hints: ['A function body is indented under the def line.', 'Multiply the two inputs.', 'return w * h'], sol: 'def area(w, h):\n    return w * h' },
      { t: 'code', tag: 'python', q: 'Write celsius_to_f(c) that returns c * 9 / 5 + 32. print(celsius_to_f(100)) should print 212.0.', starter: 'def celsius_to_f(c):\n    pass\n\nprint(celsius_to_f(100))\n', check: (o, s) => (/def\s+celsius_to_f/.test(s) && o.trim() === '212.0') || 'It should print 212.0.', hints: ['Rewrite the formula using c.', 'return goes on the last line of the function.', 'return c * 9 / 5 + 32'], sol: 'def celsius_to_f(c):\n    return c * 9 / 5 + 32' },
      { t: 'code', tag: 'python', q: 'Write percent_of(p, n) that returns p percent of n. print(percent_of(30, 80)) should print 24.0.', starter: 'def percent_of(p, n):\n    pass\n\nprint(percent_of(30, 80))\n', check: (o, s) => (/def\s+percent_of/.test(s) && o.trim() === '24.0') || 'It should print 24.0.', hints: ['You did this in lesson 2: percent over 100, then multiply.', 'p / 100 gives the decimal.', 'return p / 100 * n'], sol: 'def percent_of(p, n):\n    return p / 100 * n' }
    ],
    summary: ['Python runs top to bottom, one line at a time.', 'A variable is a name on a value, and assignment copies the value.', 'def makes a function, return hands a value back.', 'Trace code by hand to debug it.'],
    check: [
      { t: 'mcq', tag: 'python', q: 'What does print(2 + 3 * 4) show?', opts: ['14', '20', '24', '9'], a: 0, why: 'Multiplication happens first: 3 x 4 = 12, plus 2.' },
      { t: 'mcq', tag: 'python', q: 'What type is the value 3.5?', opts: ['float', 'int', 'str', 'bool'], a: 0, why: 'Decimals are floats.' },
      { t: 'mcq', tag: 'python', q: 'What does return do in a function?', opts: ['Hands a value back to the caller', 'Prints to the screen', 'Stops the computer', 'Creates a variable'], a: 0, why: 'It is the output of the function.' },
      { t: 'mcq', tag: 'variables', q: 'After  x = 5  then  x = x + 1,  what is x?', opts: ['6', '5', '51', 'An error'], a: 0, why: 'The right side is computed with the old x, then stored.' },
      { t: 'mcq', tag: 'python', q: 'Which line defines a function named f with input x?', opts: ['def f(x):', 'function f(x)', 'f = def(x)', 'make f(x):'], a: 0, why: 'def name(inputs): then an indented body.' }
    ],
    mastery: [
      { t: 'code', tag: 'python', q: 'Write double(x) that returns 2 times x. print(double(21)) should print 42.', starter: 'def double(x):\n    pass\n\nprint(double(21))\n', check: (o, s) => (/def\s+double/.test(s) && o.trim() === '42') || 'It should print 42.', hints: [], sol: 'def double(x):\n    return 2 * x' },
      { t: 'code', tag: 'python', q: 'Write volume(l, w, h) that returns the box volume. print(volume(2, 3, 4)) should print 24.', starter: 'def volume(l, w, h):\n    pass\n\nprint(volume(2, 3, 4))\n', check: (o, s) => (/def\s+volume/.test(s) && o.trim() === '24') || 'It should print 24.', hints: [], sol: 'def volume(l, w, h):\n    return l * w * h' },
      { t: 'mcq', tag: 'python', q: 'What does this print?  x = 2  then  x = x * 3 + 1  then  print(x)', opts: ['7', '9', '6', '2'], a: 0, why: '2 x 3 = 6, plus 1.' },
      { t: 'mcq', tag: 'python', q: 'A function never uses return. What does print(f(3)) show for a call that has no return?', opts: ['None', '0', '3', 'An error'], a: 0, why: 'Functions without return give back None.' },
      { t: 'mcq', tag: 'variables', q: 'a = 4, b = a, a = 10. What is b?', opts: ['4', '10', '14', '0'], a: 0, why: 'b copied the value 4. Changing a later does not change b.' }
    ],
    own: 'In your own words: what is a variable, what is a function, and what is the difference between return and print? Include a small example of your own.' },

  { id: 'l6', week: 2, title: 'Python: loops are time', tags: ['loops', 'simulation', 'growth'], minutes: 120,
    suite: [['white-hat', 'py2'], ['white-hat', 'py3'], ['plot-twist', 'growth']],
    cards: [['MathGuide', 'growth-decay']],
    objective: 'Use a loop to step a system through time, record its history, and change its parameters.',
    overview: { cols: [['State at time 0'], ['Rule'], ['LOOP: apply the rule again and again'], ['Record every step'], ['Read the history']] },
    arch: { root: 'A simulation', kids: [{ t: 'Initial state', kids: [{ t: 'pop = 100' }] }, { t: 'Rule', kids: [{ t: 'pop = pop + rate x pop' }] }, { t: 'Loop', kids: [{ t: 'for year in range(n)' }] }, { t: 'Record', kids: [{ t: 'history list' }] }] },
    connects: ['L1: the bathtub, as code.', 'L2: the growth table you built by hand, now automatic.', 'Project 2 is this lesson plus a plot and an honest list of limitations.'],
    explain: ['Here is the click moment. In lesson 2 you built growth tables by hand. A loop builds that table for you: start with the state, apply the rule, repeat.', 'for year in range(5): runs the body five times. Each pass is one time step. That is a SIMULATION: the rules, run forward in time.', 'Record the state on every pass in a list and now you have the whole history to inspect or plot.', 'This is your first real model. Change the rate and watch the future change. That is the milestone skill: build it, run it, tweak it, interpret it, and list what it ignores.'],
    examples: [{ t: 'Population', b: 'pop = 100\nfor year in range(3):\n    pop = pop + 0.10 * pop\nprint(pop)   # about 133.1' }, { t: 'Bathtub', b: 'level = 50\nfor minute in range(4):\n    level = level + 8 - 5\nprint(level)   # 62' }],
    widget: 'sandbox', sandbox: 'pop = 100\nhistory = [pop]\nfor year in range(5):\n    pop = pop + 0.10 * pop\n    history.append(round(pop, 1))\nprint(history)\n',
    socratic: [
      { t: 'text', tag: 'simulation', q: 'Rate 10 percent per year, start at 100. Predict the population after 3 years BEFORE running code. Then change the rate in the practice box and watch what happens.', hints: ['Do one year by hand: 100 plus 10 percent of 100.', 'Year 2 starts from the year 1 value, not from 100.', '110, then 121, then 133.1.'], sol: '133.1. Each year the 10 percent applies to a bigger number, so the gains grow. That is the same compounding you studied in lesson 2.' },
      { t: 'text', tag: 'simulation', q: 'This model says the population grows forever. What real-world thing is missing, and how could you add it as a RULE?', hints: ['Think about food, space and resources.', 'Growth should slow down when the population gets big.', 'Add a carrying capacity: the growth rate shrinks as the population nears a maximum. You will build that in phase 2 (logistic growth).'], sol: 'A limit on resources. As a rule: growth rate times (1 minus population divided by capacity). Near zero it behaves like before, near the capacity it stops. Every model is an assumption list, and this is one of them.' }
    ],
    exercises: [
      { t: 'code', tag: 'loops', q: 'Write a loop that prints the numbers 1 to 5, one per line.', starter: 'for i in range(1, 6):\n    pass\n', check: o => o.trim() === '1\n2\n3\n4\n5' || 'It should print 1, 2, 3, 4, 5 each on its own line.', hints: ['range(1, 6) gives 1 up to 5.', 'The print goes inside the loop, indented.', 'print(i)'], sol: 'for i in range(1, 6):\n    print(i)' },
      { t: 'code', tag: 'simulation', q: 'Start pop = 100. Loop 3 years, each year pop = pop + 0.10 * pop. Print pop at the end (about 133.1).', starter: 'pop = 100\nfor year in range(3):\n    pass\nprint(pop)\n', check: o => (Math.abs(Number(o.trim()) - 133.1) < 0.02) || 'It should print about 133.1.', hints: ['The rule goes inside the loop.', 'pop = pop + 0.10 * pop', 'Replace pass with that line.'], sol: 'pop = 100\nfor year in range(3):\n    pop = pop + 0.10 * pop\nprint(pop)' },
      { t: 'code', tag: 'simulation', q: 'Write a function sim(start, rate, years) that returns the final value. print(sim(100, 0.1, 3)) should print about 133.1.', starter: 'def sim(start, rate, years):\n    pass\n\nprint(sim(100, 0.1, 3))\n', check: (o, s) => (/def\s+sim/.test(s) && Math.abs(Number(o.trim()) - 133.1) < 0.02) || 'It should print about 133.1 using a function named sim.', hints: ['Put the loop inside the function.', 'Use a variable for the current value, update it each year.', 'return the value after the loop.'], sol: 'def sim(start, rate, years):\n    pop = start\n    for y in range(years):\n        pop = pop + rate * pop\n    return pop' },
      { t: 'code', tag: 'simulation', q: 'Bathtub: level = 50, the tap adds 8 and the drain removes 5 each minute. Simulate 4 minutes and print the final level (62).', starter: 'level = 50\n\nprint(level)\n', check: o => o.trim() === '62' || 'It should print 62.', hints: ['Loop 4 times.', 'Inside: level = level + 8 - 5', 'for minute in range(4): level = level + 8 - 5'], sol: 'level = 50\nfor minute in range(4):\n    level = level + 8 - 5\nprint(level)' }
    ],
    summary: ['A loop applies a rule again and again.', 'Each pass is one time step of a simulation.', 'Record the state in a list to get the history.', 'Change a parameter, rerun, and interpret what changed.'],
    check: [
      { t: 'mcq', tag: 'loops', q: 'What does a loop do?', opts: ['Repeats code', 'Stops the program', 'Defines a variable', 'Prints once'], a: 0, why: 'A loop repeats its body.' },
      { t: 'num', tag: 'loops', q: 'How many times does the body of  for i in range(4):  run?', ans: 4, tol: 0, why: 'range(4) gives 0, 1, 2, 3.' },
      { t: 'mcq', tag: 'simulation', q: 'What is a simulation?', opts: ['Rules applied repeatedly to a state over time', 'A printed table', 'A graph only', 'A random guess'], a: 0, why: 'State plus rules plus repetition.' },
      { t: 'num', tag: 'loops', q: 'x = 1,  then  for i in range(3): x = x * 2,  then print(x). What is printed?', ans: 8, tol: 0, why: '1, 2, 4, 8.' },
      { t: 'mcq', tag: 'simulation', q: 'Why record each step in a list?', opts: ['To inspect or plot the whole history', 'To make Python faster', 'Because loops require it', 'To avoid using variables'], a: 0, why: 'History shows behavior over time.' }
    ],
    mastery: [
      { t: 'code', tag: 'loops', q: 'Print the numbers 2, 4, 6, 8, 10, one per line.', starter: 'for i in range(1, 6):\n    pass\n', check: o => o.trim() === '2\n4\n6\n8\n10' || 'It should print 2, 4, 6, 8, 10 each on its own line.', hints: [], sol: 'for i in range(1, 6):\n    print(i * 2)' },
      { t: 'code', tag: 'simulation', q: 'Start with 200. Grow 5 percent for 2 years. Print the final value (220.5).', starter: 'v = 200\n\nprint(v)\n', check: o => (Math.abs(Number(o.trim()) - 220.5) < 0.02) || 'It should print 220.5.', hints: [], sol: 'v = 200\nfor y in range(2):\n    v = v + 0.05 * v\nprint(v)' },
      { t: 'mcq', tag: 'simulation', q: 'A model grows forever. The best honest statement is...', opts: ['It ignores resource limits, so it fails for long times', 'It is perfect', 'The loop is broken', 'Python cannot model limits'], a: 0, why: 'Name the missing assumption.' },
      { t: 'num', tag: 'loops', q: 'level = 10, then  for m in range(5): level = level + 3 - 1,  print(level). What prints?', ans: 20, tol: 0, why: '10 + 5 x 2 = 20.' },
      { t: 'gen', g: 'compound' }
    ],
    own: 'In your own words: how does a loop turn a rule into a simulation? Explain the population model line by line, and name one thing it ignores.' }
]

/* Starting diagnostic. 12 questions, one pass, no hints. It does not skip anything: it shows where to start and what is weak. */
const DIAG = [
  { t: 'mcq', tag: 'ratio', q: 'What is 3/4 + 1/2?', opts: ['5/4', '4/6', '3/8', '1/4'], a: 0, why: '3/4 + 2/4 = 5/4.' },
  { t: 'num', tag: 'ratio', q: 'A recipe uses 2 cups flour for 3 cups milk. How much milk goes with 8 cups of flour?', ans: 12, tol: 0, why: 'Scale by 4: 8 : 12.' },
  { t: 'num', tag: 'percent', q: 'What is 15% of 200?', ans: 30, tol: 0, why: '0.15 x 200 = 30.' },
  { t: 'num', tag: 'percent', q: 'A price goes from 40 to 50. What is the percent increase?', ans: 25, tol: 0.01, why: '10 / 40 = 0.25.' },
  { t: 'num', tag: 'growth', q: 'What is 2 to the power 5?', ans: 32, tol: 0, why: '2 x 2 x 2 x 2 x 2.' },
  { t: 'num', tag: 'growth', q: '100 grows 10% per year for 2 years. Final value?', ans: 121, tol: 0.01, why: '100 x 1.1 x 1.1.' },
  { t: 'num', tag: 'algebra', q: 'Solve 3x + 5 = 20.', ans: 5, tol: 0, why: '3x = 15.' },
  { t: 'num', tag: 'algebra', q: 'd = v x t. If v = 5 and d = 40, what is t?', ans: 8, tol: 0, why: 't = d / v.' },
  { t: 'num', tag: 'function', q: 'f(x) = 4x - 3. What is f(5)?', ans: 17, tol: 0, why: '20 - 3.' },
  { t: 'num', tag: 'graph', q: 'A line passes through (0, 2) and (4, 10). What is the slope?', ans: 2, tol: 0, why: 'Rise 8, run 4.' },
  { t: 'mcq', tag: 'probability', q: 'A fair die is rolled. Probability of an even number?', opts: ['1/2', '1/3', '1/6', '2/3'], a: 0, why: '3 even faces out of 6.' },
  { t: 'mcq', tag: 'python', q: 'What does this print?  x = 2  then  x = x * 3 + 1  then  print(x)', opts: ['7', '9', '6', '2'], a: 0, why: '2 x 3 + 1 = 7.' }
]
