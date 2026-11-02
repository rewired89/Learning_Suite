/* PLOT TWIST: gap-closing lessons (primes, inequalities, systems, Bayes, p-values, graphs, trig laws, vectors, matrices, calculus, bio math). Gossip voice, no em dashes. */
const MATH_GAPS = (() => {
  const M = []
  const OR = '#ff6b3d', CY = '#35e2ff', AM = '#ffb454', VI = '#a78bfa', MI = '#2ee6a6', RO = '#ff7a90', DIM = '#4a3128', MUTE = '#b59c92'
  const txt = (ns, x, y, s, a) => { const t = ns('text', { x, y, 'font-size': 11, fill: MUTE, ...(a || {}) }); t.textContent = s; return t }
  const slider = (h, id, min, max, step, val, onIn) => h('input', { type: 'range', min, max, step, value: val, class: 'gk-range', 'data-testid': id, oninput: e => onIn(+e.target.value) })
  const seeded = a => { let s = a >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296 } }
  const gz = r => { let u = 0; while (!u) u = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r()) }
  const gcd = (a, b) => (b ? gcd(b, a % b) : a)
  const sl = (h, lab, id, min, max, step, val, fn) => h('div', { style: 'flex:1;min-width:150px' }, h('div', { class: 'gk-tag' }, lab), slider(h, id, min, max, step, val, fn))
  const box = (ctx, svgW, svgH, cls) => ctx.ns('svg', { viewBox: `0 0 ${svgW} ${svgH}`, class: 'gk-svg', style: cls || '' })
  const M1 = (o) => { const b = o.build; o.build = function (ctx) { let init = true; const mk = ctx.mark; ctx.mark = id => { if (!init) mk.call(ctx, id) }; const r = b.call(this, ctx); init = false; return r }; M.push(o) }

  /* PRIMES */
  M1({
    id: 'primes', title: 'Sieve the primes', goal: 'Primes, factoring, GCD and LCM.', teaches: 'Prime numbers, sieve, prime factorization, Euclid GCD, GCD x LCM = a x b',
    job: 'Order up: knock out the multiples to reveal the primes, factor 84, and find the GCD of 48 and 18 with the Euclid trick.',
    intro: `Okay so a prime is a number bigger than 1 that only divides by 1 and itself. 2, 3, 5, 7, 11... Primes are the atoms of numbers, because every number is a product of primes. The sieve of Eratosthenes finds them by crossing out multiples. Press 2, 3, 5 and 7 to cross out their multiples and see what survives up to 50.`,
    concepts: ['primes-gcd-lcm'],
    steps: [{ id: 'sieve', text: 'Cross out the multiples of 2, 3, 5 and 7', how: 'Press the four buttons. Fifteen primes survive.' }, { id: 'factor', text: 'Type the prime factors of 84 (like 2, 2, 3, 7), then Check', how: '84 = 2 x 42 = 2 x 2 x 21 = 2 x 2 x 3 x 7.' }, { id: 'gcd', text: 'Find the GCD of 48 and 18 with Euclid, then type it', how: '48 mod 18 = 12, 18 mod 12 = 6, 12 mod 6 = 0. The last nonzero is the answer.' }, { id: 'quiz', text: 'Answer the question', how: 'GCD x LCM = a x b.' }],
    tea: [
      { title: 'The sieve', text: `You never had to test each number. Crossing out the multiples of 2, 3, 5 and 7 removes every composite up to 50 (because 7 x 7 = 49 and the next prime 11 has square 121). What is left: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47. 2 is the only even prime, and there are 168 primes below 1,000.` },
      { title: 'Every number is primes multiplied', text: `84 = 2 x 2 x 3 x 7, and no other prime recipe makes 84. That uniqueness is the fundamental theorem of arithmetic. Huge numbers are hard to factor, which is why encryption like RSA can hide secrets inside a product of two giant primes (the Cyber course uses this).` },
      { title: 'Euclid\'s GCD trick', text: `The greatest common divisor of 48 and 18 is 6. Euclid said: gcd(a, b) = gcd(b, a mod b). 48 mod 18 = 12, then 18 mod 12 = 6, then 12 mod 6 = 0, stop: 6. It is one of the oldest algorithms and runs fast even for huge numbers.` },
      { title: 'LCM and the link', text: `The least common multiple of 48 and 18 is 144, because GCD x LCM = a x b, so 6 x 144 = 864 = 48 x 18. You use the LCM to add fractions with different bottoms, and in scheduling: two lights that blink every 4 and 6 seconds line up every 12.` },
    ],
    learned: ['A prime has only 1 and itself as divisors, and every number is a unique product of primes.', 'Euclid: gcd(a, b) = gcd(b, a mod b).', 'GCD x LCM = a x b.'],
    hints: ['Cross out multiples starting at 2.', '84 divided by 2 twice gives 21.', 'The GCD of 48 and 18 is 6.'],
    build(ctx) {
      const { h } = ctx; const gone = new Set(), pressed = new Set()
      const grid = h('div', { style: 'display:grid;grid-template-columns:repeat(10,38px);gap:4px', 'data-testid': 'pr-grid' }), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'pr-tag' }), msg = h('div', { class: 'gk-ed-msg', 'data-testid': 'pr-msg' })
      const draw = () => { grid.replaceChildren(...Array.from({ length: 50 }, (_, i) => i + 1).map(n => h('div', { style: `text-align:center;padding:5px 0;border:1px solid var(--border);border-radius:6px;${n === 1 ? 'opacity:.2' : gone.has(n) ? 'opacity:.18;text-decoration:line-through' : 'background:rgba(255,180,84,.18)'}` }, n))); const left = Array.from({ length: 50 }, (_, i) => i + 1).filter(n => n > 1 && !gone.has(n)).length; tag.textContent = `${left} numbers left (2 to 50)` }
      const bt = p => h('button', { class: 'gk-btn ghost', 'data-testid': 'pr-p' + p, onclick: () => { for (let k = p * 2; k <= 50; k += p) gone.add(k); pressed.add(p); draw(); if ([2, 3, 5, 7].every(x => pressed.has(x))) ctx.mark('sieve') } }, `Cross out multiples of ${p}`)
      const fin = h('input', { 'data-testid': 'pr-fac', placeholder: 'e.g. 2, 2, 3, 7', style: 'padding:8px;background:#02060a;color:#eafcff;border:1px solid var(--border);border-radius:8px' }), gin = h('input', { 'data-testid': 'pr-gcd', placeholder: 'GCD of 48 and 18', style: 'padding:8px;background:#02060a;color:#eafcff;border:1px solid var(--border);border-radius:8px' })
      const chk = h('button', { class: 'gk-btn', 'data-testid': 'pr-check', onclick: () => { const f = fin.value.split(/[ ,x*]+/).filter(Boolean).map(Number).sort((a, b) => a - b).join(','); if (f === '2,2,3,7') { ctx.mark('factor'); msg.className = 'gk-ed-msg good'; msg.textContent = 'Factors of 84 correct.' } else { msg.className = 'gk-ed-msg bad'; msg.textContent = 'Not yet. Keep dividing by primes: 84 / 2 = 42 ...'; ctx.mistake('pr', undefined, 'sass') }
        if (+gin.value === gcd(48, 18)) ctx.mark('gcd'); else if (gin.value) { msg.className = 'gk-ed-msg bad'; msg.textContent = 'GCD: 48 mod 18 = 12, then 18 mod 12 = 6, then 12 mod 6 = 0.'; ctx.mistake('pr2', undefined, 'sass') } } }, 'Check')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, grid, tag, h('div', { class: 'gk-row' }, ...[2, 3, 5, 7].map(bt))), h('div', { class: 'gk-lab', style: 'margin-top:8px' }, h('div', { class: 'gk-row' }, h('span', {}, 'Prime factors of 84:'), fin), h('div', { class: 'gk-row' }, h('span', {}, 'GCD(48, 18):'), gin), h('div', { class: 'gk-row' }, chk), msg), quizBox); draw()
      ctx.quiz(quizBox, [{ q: 'gcd(12, 18) = 6. What is lcm(12, 18)?', correct: 0, options: [{ text: '36', why: 'Yes. GCD x LCM = 12 x 18 = 216, so LCM = 216 / 6 = 36.' }, { text: '216', why: 'That is the product, not the LCM.' }, { text: '6', why: 'That is the GCD.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'GCD x LCM = a x b.') })
      ctx.result('idle', 'Numbers 2 to 50', 'Cross out multiples.')
    }
  })

  /* INEQUALITIES */
  const IQ = { x: 0 }
  M1({
    id: 'inequal', title: 'Shade the number line', goal: 'Inequalities, regions on the number line, and the flip rule.', teaches: 'Inequalities, boundary and region, testing a point, flipping the sign when multiplying by a negative',
    job: 'Order up: solve -2x + 3 < 11 by testing points on a number line, then watch the sign flip when you divide by a negative.',
    intro: `Okay so an inequality uses less-than or greater-than instead of equals, so the answer is a whole region, not one number. Solve it like an equation, with one trap: if you multiply or divide both sides by a NEGATIVE number, the sign flips. Slide the test point on the number line and see which values make -2x + 3 < 11 true.`,
    concepts: ['inequalities'],
    steps: [{ id: 'bound', text: 'Find the boundary where -2x + 3 equals exactly 11', how: 'Slide x to -4. The two sides are equal.' }, { id: 'region', text: 'Slide to a value that makes the inequality TRUE (green)', how: 'Try x = 0 or anything above -4.' }, { id: 'flip', text: 'Press "Divide both sides by -2" and watch the sign flip', how: 'Press the button. The < turns into >.' }, { id: 'quiz', text: 'Answer the question', how: '|x| < 3 means between -3 and 3.' }],
    tea: [
      { title: 'A region, not a point', text: `-2x + 3 < 11 is true for a whole stretch of numbers. Test x = 0: -2(0) + 3 = 3 < 11, true. Test x = -6: 12 + 3 = 15, not less than 11, false. Testing a point is the easiest way to check which side of the boundary is the answer.` },
      { title: 'The flip rule', text: `Subtract 3: -2x < 8. Now divide by -2. Multiplying or dividing by a negative reverses the order (5 > 3 but -5 < -3), so < becomes >: x > -4. Forgetting this flip is the most common inequality mistake.` },
      { title: 'Open and filled circles', text: `On a number line, an open circle at -4 means "not included" (strict, <), and a filled circle means "or equal to" (less-or-equal). Absolute value inequalities like |x| < 3 mean -3 < x < 3, a bracket around zero. |x| > 3 splits into two pieces.` },
      { title: 'Where it shows up', text: `Every threshold in a BCI or a trading rule is an inequality: "alpha power above 2" or "risk below 1 percent". A region of allowed values is the true shape of most real constraints.` },
    ],
    learned: ['An inequality has a whole region of solutions, test a point to check.', 'Dividing or multiplying by a negative flips the sign.', 'Open circle for strict, filled circle for or-equal.'],
    hints: ['Boundary: x = -4.', 'x = 0 works.', 'Flip when dividing by -2.'],
    build(ctx) {
      const { h, ns } = ctx; IQ.x = 0
      const svg = box(ctx, 460, 100), g = ns('g'), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'iq-tag' }), msg = h('div', { class: 'gk-ed-msg', 'data-testid': 'iq-msg' }); svg.append(g)
      const draw = () => { const v = -2 * IQ.x + 3, ok = v < 11; g.replaceChildren(ns('line', { x1: 20, x2: 440, y1: 50, y2: 50, stroke: MUTE, 'stroke-width': 2 })); for (let t = -10; t <= 10; t += 2) g.append(ns('line', { x1: 230 + t * 21, x2: 230 + t * 21, y1: 44, y2: 56, stroke: MUTE }), txt(ns, 224 + t * 21, 72, t + ''))
        g.append(ns('rect', { x: 230 + -4 * 21, y: 40, width: 440 - 230 - -4 * 21, height: 20, fill: 'rgba(46,230,166,.25)' }), ns('circle', { cx: 230 - 84, cy: 50, r: 6, fill: '#05080f', stroke: MI, 'stroke-width': 2 }), ns('circle', { cx: 230 + IQ.x * 21, cy: 50, r: 8, fill: ok ? MI : RO }))
        tag.textContent = `x = ${IQ.x} | -2x + 3 = ${v} | is ${v} < 11? ${ok ? 'TRUE' : v === 11 ? 'equal, on the boundary' : 'FALSE'}`; if (v === 11) ctx.mark('bound'); if (ok) ctx.mark('region'); ctx.refresh() }
      const fl = h('button', { class: 'gk-btn ghost', 'data-testid': 'iq-flip', onclick: () => { msg.className = 'gk-ed-msg good'; msg.textContent = '-2x < 8, divide by -2 (a negative!), so the sign FLIPS: x > -4. That matches the green region.'; ctx.mark('flip') } }, 'Divide both sides by -2')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), h('div', { class: 'gk-row' }, sl(h, 'Test point x', 'iq-x', -10, 10, 1, IQ.x, v => { IQ.x = v; draw() }), fl), msg), quizBox); draw()
      ctx.quiz(quizBox, [{ q: 'Solve -3x > 12.', correct: 1, options: [{ text: 'x > -4', why: 'You forgot to flip the sign when dividing by -3.' }, { text: 'x < -4', why: 'Yes. Dividing by a negative flips > to <.' }, { text: 'x < 4', why: 'Check the sign of the answer: 12 / -3 = -4.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Negative means flip.') })
      ctx.result('idle', 'x = 0', 'Slide the test point.')
    }
  })

  /* SYSTEMS */
  const SY = { m1: 1, b1: 0, m2: -1, b2: 4 }
  M1({
    id: 'systems', title: 'Where two lines meet', goal: 'Systems of equations: one solution, none, or infinitely many.', teaches: 'Systems of two equations, intersection, parallel lines, same line, elimination',
    job: 'Order up: two lines y = m1 x + b1 and y = m2 x + b2. Find where they cross, then make them parallel and identical on purpose.',
    intro: `Okay so a system of equations is a pack of equations that must all be true at the same time. Two lines on a graph: where they cross, both equations hold. Cross once: one solution. Parallel lines never meet: no solution. The same line twice: infinitely many solutions. Slide the slopes and intercepts and see all three cases.`,
    concepts: ['systems-equations'],
    steps: [{ id: 'cross', text: 'Make the lines cross at exactly one point', how: 'Keep the slopes different.' }, { id: 'par', text: 'Make them parallel and never meet', how: 'Same slope, different intercepts.' }, { id: 'same', text: 'Make them the same line', how: 'Same slope and same intercept.' }, { id: 'quiz', text: 'Answer the question', how: 'Add the equations to cancel y.' }],
    tea: [
      { title: 'Intersection is the answer', text: `Where the lines cross, x and y satisfy both equations. For y = x and y = -x + 4, adding them cancels... or just set x = -x + 4 so x = 2, y = 2. That is solving by substitution. Elimination (add or subtract the equations to kill one variable) is the other classic way.` },
      { title: 'Parallel: none', text: `Equal slopes with different intercepts, like y = x and y = x + 3, never meet. Algebra shows it as a nonsense result such as 0 = 3. The system has no solution, and it is called inconsistent.` },
      { title: 'Same line: infinite', text: `If both equations describe the same line (y = 2x + 1 and 2y = 4x + 2), every point on it works. The algebra collapses to 0 = 0. Rule of thumb: n unknowns need n independent equations to pin down one answer.` },
      { title: 'Why it matters', text: `Balancing chemical equations, mixing solutions, finding where a supply and a demand curve cross, and solving the linear algebra at the heart of machine learning are all systems of equations. Matrices (coming later) solve huge ones at once.` },
    ],
    learned: ['The solution of a system is where the graphs cross.', 'Parallel lines mean no solution, the same line means infinitely many.', 'n unknowns need n independent equations.'],
    hints: ['Different slopes cross once.', 'Same slope, different b: parallel.', 'Same slope and same b: identical.'],
    build(ctx) {
      const { h, ns } = ctx; Object.assign(SY, { m1: 1, b1: 0, m2: -1, b2: 4 })
      const svg = box(ctx, 460, 260), g = ns('g'), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'sy-tag' }); svg.append(g)
      const X = x => 230 + x * 22, Y = y => 130 - y * 12
      const draw = () => { g.replaceChildren(ns('line', { x1: 0, x2: 460, y1: 130, y2: 130, stroke: DIM }), ns('line', { x1: 230, x2: 230, y1: 0, y2: 260, stroke: DIM }))
        ;[[SY.m1, SY.b1, OR], [SY.m2, SY.b2, CY]].forEach(([m, b, col]) => g.append(ns('line', { x1: X(-10), y1: Y(m * -10 + b), x2: X(10), y2: Y(m * 10 + b), stroke: col, 'stroke-width': 3 })))
        let t; if (SY.m1 !== SY.m2) { const x = (SY.b2 - SY.b1) / (SY.m1 - SY.m2), y = SY.m1 * x + SY.b1; g.append(ns('circle', { cx: X(x), cy: Y(y), r: 6, fill: MI })); t = `ONE solution: (${x.toFixed(1)}, ${y.toFixed(1)})`; ctx.mark('cross') } else if (SY.b1 !== SY.b2) { t = 'NO solution: parallel lines never meet'; ctx.mark('par') } else { t = 'INFINITELY many solutions: the same line'; ctx.mark('same') }
        tag.textContent = `y = ${SY.m1}x + ${SY.b1}  and  y = ${SY.m2}x + ${SY.b2} | ${t}`; ctx.refresh() }
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), h('div', { class: 'gk-row' }, sl(h, 'Slope 1', 'sy-m1', -3, 3, 1, SY.m1, v => { SY.m1 = v; draw() }), sl(h, 'Intercept 1', 'sy-b1', -5, 5, 1, SY.b1, v => { SY.b1 = v; draw() }), sl(h, 'Slope 2', 'sy-m2', -3, 3, 1, SY.m2, v => { SY.m2 = v; draw() }), sl(h, 'Intercept 2', 'sy-b2', -5, 5, 1, SY.b2, v => { SY.b2 = v; draw() }))), quizBox); draw()
      ctx.quiz(quizBox, [{ q: 'Solve x + y = 10 and x - y = 2.', correct: 1, options: [{ text: 'x = 4, y = 6', why: 'Check: 4 - 6 = -2, not 2.' }, { text: 'x = 6, y = 4', why: 'Yes. Adding gives 2x = 12, so x = 6, then y = 4.' }, { text: 'x = 5, y = 5', why: 'Then x - y would be 0.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Add the equations to cancel y.') })
      ctx.result('idle', 'Two lines', 'Slide the sliders.')
    }
  })

  /* BAYES */
  const BY = { prev: 1, sens: 99, fp: 5 }
  M1({
    id: 'bayes', title: 'The test says positive. Now what?', goal: 'Conditional probability and Bayes: why a good test on a rare disease is often wrong.', teaches: 'Conditional probability, base rate, Bayes theorem, false positives',
    job: 'Order up: a test for a rare disease is 99% accurate, and you test positive. Count 1,000 people and find out how worried to be.',
    intro: `Okay so conditional probability P(A|B) means the chance of A given that B happened. The classic trap: a test catches 99 percent of sick people and gives a false alarm to 5 percent of healthy people. You test positive. Are you probably sick? Most people say 99 percent. Let us count 1,000 people and see.`,
    concepts: ['conditional-bayes'],
    steps: [{ id: 'base', text: 'Use the default (1% sick, 99% sensitive, 5% false alarms) and press "Test everyone"', how: 'Read how many positives are really sick.' }, { id: 'rare', text: 'Make the disease very rare (0.1%) and test again', how: 'Slide prevalence down to 0.1.' }, { id: 'common', text: 'Make it common (20%) and test again', how: 'Slide prevalence up to 20.' }, { id: 'quiz', text: 'Answer the question', how: 'The base rate matters.' }],
    tea: [
      { title: 'Count the crowd', text: `Out of 1,000 people, 1 percent (10) are sick and the test catches 99 percent of them, about 10 true positives. Of the 990 healthy people, 5 percent (about 50) get a false alarm. So 60 people test positive, but only 10 are actually sick: 10 / 60 = 16.7 percent. A positive result means about a 1 in 6 chance, not 99 percent.` },
      { title: 'Bayes theorem', text: `P(sick | positive) = P(positive | sick) x P(sick) / P(positive). The prior P(sick) is the base rate. When the base rate is tiny (0.1 percent), almost every positive is a false alarm: about 2 percent were really sick. When it is common (20 percent), the same test is right about 83 percent of the time.` },
      { title: 'Why doctors retest', text: `One positive from a rare-disease screening should be followed by a second, different test. Each confirmed positive updates the belief, which is the heart of Bayesian thinking: start with a prior, update with evidence, get a posterior.` },
      { title: 'Prosecutor\'s fallacy', text: `Confusing P(evidence | innocent) with P(innocent | evidence) is the same mistake and has sent people to jail wrongly. The same logic powers spam filters, speller BCIs and any classifier: always ask how rare the thing is first.` },
    ],
    learned: ['P(A|B) is the chance of A given B.', 'A positive test on a rare condition is often a false alarm.', 'Bayes: prior times likelihood, updated by evidence.'],
    hints: ['Count the true and false positives.', 'Rarer disease, more false alarms.', 'A common disease makes the test more trustworthy.'],
    build(ctx) {
      const { h, ns } = ctx; Object.assign(BY, { prev: 1, sens: 99, fp: 5 })
      const svg = box(ctx, 460, 150), g = ns('g'), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'by-tag' }), out = h('pre', { class: 'gk-ed-out', 'data-testid': 'by-out' }); svg.append(g)
      const calc = () => { const sick = 1000 * BY.prev / 100, tp = sick * BY.sens / 100, fpn = (1000 - sick) * BY.fp / 100; return { sick, tp, fpn, ppv: tp / (tp + fpn) } }
      const draw = () => { const { sick, tp, fpn } = calc(); g.replaceChildren(); let k = 0
        for (let i = 0; i < 1000; i++) { const x = 6 + (i % 100) * 4.5, y = 10 + Math.floor(i / 100) * 13, isSick = i < Math.round(sick), tpos = isSick && i < Math.round(tp), fpos = !isSick && (i - Math.round(sick)) < Math.round(fpn); g.append(ns('rect', { x, y, width: 3.6, height: 10, fill: tpos ? RO : isSick ? '#7a3b3b' : fpos ? AM : '#2a3f33' })) }
        tag.textContent = `${sick.toFixed(0)} sick (red), ${Math.round(fpn)} healthy people with a false alarm (amber)` }
      const run = h('button', { class: 'gk-btn', 'data-testid': 'by-test', onclick: () => { const c = calc(); out.textContent = `True positives: ${c.tp.toFixed(1)}\nFalse positives: ${c.fpn.toFixed(1)}\nIf you test positive, the chance you are sick: ${(c.ppv * 100).toFixed(1)}%`
        if (BY.prev === 1 && BY.sens === 99 && BY.fp === 5) ctx.mark('base'); if (BY.prev <= .1) ctx.mark('rare'); if (BY.prev >= 20) ctx.mark('common') } }, 'Test everyone')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, tag, h('div', { class: 'gk-row' }, sl(h, 'Prevalence (% sick)', 'by-prev', .1, 20, .1, BY.prev, v => { BY.prev = Math.round(v * 10) / 10; draw() }), sl(h, 'Sensitivity (%)', 'by-sens', 50, 100, 1, BY.sens, v => { BY.sens = v; draw() }), sl(h, 'False alarm rate (%)', 'by-fp', .5, 20, .5, BY.fp, v => { BY.fp = v; draw() }), run), out), quizBox); draw()
      ctx.quiz(quizBox, [{ q: 'A very accurate test is positive for a very rare disease. Why is a positive often a false alarm?', correct: 0, options: [{ text: 'Healthy people vastly outnumber sick ones, so even a few percent false alarms outnumber the true positives', why: 'Yes. The base rate matters.' }, { text: 'Accurate tests are always wrong', why: 'They are right most of the time, but the base rate swamps it.' }, { text: 'Rare diseases cannot be tested', why: 'They can, with care in reading the results.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Count the false alarms among many healthy people.') })
      ctx.result('idle', '1,000 people', 'Press Test everyone.')
    }
  })

  /* P-VALUES */
  M1({
    id: 'pvalue', title: 'Is the coin rigged, or is it luck?', goal: 'p-values, testing many things, and correlation versus noise.', teaches: 'p-value, hypothesis test, multiple testing, correlation r, small samples',
    job: 'Order up: test a coin, then test twenty fair coins and see luck fake a discovery, then correlate random numbers and watch noise look like a pattern.',
    intro: `Okay so a p-value answers: if nothing special were going on (the null hypothesis), how often would I see data at least this extreme just by luck? Under 0.05 is the usual line for "surprising". But test enough things and luck alone will hand you a "discovery". And correlation r measures how two things move together, from -1 to +1, but it can be a fluke in small data.`,
    concepts: ['hypothesis-correlation'],
    steps: [{ id: 'coin', text: 'Flip a 60% coin 100 times and read the p-value', how: 'Press "Flip a rigged 60% coin 100 times".' }, { id: 'many', text: 'Test 20 FAIR coins and see how many look rigged', how: 'Press "Test 20 fair coins".' }, { id: 'corr', text: 'Correlate two lists of 5 random numbers and look at r', how: 'Press "Random data, 5 points".' }, { id: 'quiz', text: 'Answer the question', how: 'Test enough things and luck delivers.' }],
    tea: [
      { title: 'What a p-value is', text: `For 100 flips of a fair coin you expect 50 heads with a wobble of 5. Getting 60 heads is 2 standard deviations away, p about 0.05: unusual for a fair coin, but not impossible. The p-value is P(data this extreme | null hypothesis), NOT the chance the coin is fair.` },
      { title: 'Twenty tests, one false discovery', text: `With a 0.05 cutoff, about 1 in 20 fair coins looks rigged by pure luck. Test 20 fair coins and there is a 64 percent chance at least one looks special. That is the multiple testing trap behind many fake findings. Fix: demand p below 0.05 divided by the number of tests (Bonferroni), and re-test on new data.` },
      { title: 'Correlation, small samples, causation', text: `r near +1 means two things rise together, near -1 means one rises as the other falls, 0 means no straight-line link. But with only 5 random points, r can easily look like 0.7 by chance. And even a real correlation does not prove one causes the other: ice cream and drownings both rise in summer.` },
      { title: 'Not fooling yourself', text: `Decide your test before looking, report every test you ran, use enough data, and check results on unseen data. That is the same honesty lesson as overfitting in the neuroscience game and backtests in the trading game.` },
    ],
    learned: ['A p-value is the chance of data this extreme if nothing is going on.', 'Many tests means some fake discoveries, so correct for it.', 'Small samples give flukey correlations, and correlation is not causation.'],
    hints: ['p about 0.05 for 60 of 100.', 'About 1 in 20 fair coins fools you.', 'Five points can look correlated by luck.'],
    build(ctx) {
      const { h } = ctx; let run = 0
      const out = h('pre', { class: 'gk-ed-out', 'data-testid': 'pv-out' })
      const pval = (k, n) => { const z = Math.abs(k - n / 2) / (Math.sqrt(n) / 2); const e = x => { const t = 1 / (1 + .3275911 * x), y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - .284496736) * t + .254829592) * t * Math.exp(-x * x); return y }; return 1 - e(z / Math.SQRT2) }
      const b1 = h('button', { class: 'gk-btn', 'data-testid': 'pv-coin', onclick: () => { const r = seeded(11); let k = 0; for (let i = 0; i < 100; i++) if (r() < .6) k++; out.textContent = `Rigged 60% coin, 100 flips: ${k} heads. p-value about ${pval(k, 100).toFixed(3)}${pval(k, 100) < .05 ? ' (under 0.05, looks unusual for a fair coin)' : ''}.`; ctx.mark('coin') } }, 'Flip a rigged 60% coin 100 times')
      const b2 = h('button', { class: 'gk-btn ghost', 'data-testid': 'pv-many', onclick: () => { let hits = 0, ps = []; for (let s = 1; s < 200 && hits < 1; s++) { hits = 0; ps = []; const r = seeded(s * 17); for (let c = 0; c < 20; c++) { let k = 0; for (let i = 0; i < 100; i++) if (r() < .5) k++; const p = pval(k, 100); ps.push(p); if (p < .05) hits++ } }
        out.textContent = `20 FAIR coins, 100 flips each. Coins with p < 0.05: ${hits}.\nNothing is rigged, but luck handed you ${hits} "discoveries". (Chance of at least one: 64%.) Bonferroni cutoff: 0.05 / 20 = 0.0025.`; ctx.mark('many') } }, 'Test 20 fair coins')
      const b3 = h('button', { class: 'gk-btn ghost', 'data-testid': 'pv-corr', onclick: () => { run++; let best = 0; for (let s = 1; s < 80; s++) { const r = seeded(s * 31 + run), x = Array.from({ length: 5 }, () => r()), y = Array.from({ length: 5 }, () => r()), mx = x.reduce((a, b) => a + b) / 5, my = y.reduce((a, b) => a + b) / 5, num = x.reduce((a, v, i) => a + (v - mx) * (y[i] - my), 0), den = Math.sqrt(x.reduce((a, v) => a + (v - mx) ** 2, 0) * y.reduce((a, v) => a + (v - my) ** 2, 0)), rr = num / den; if (Math.abs(rr) > Math.abs(best)) best = rr; if (Math.abs(best) > .7) break }
        out.textContent = `Two lists of 5 purely random numbers. Correlation r = ${best.toFixed(2)}.\nThere is NO link, yet small samples fake patterns easily.`; ctx.mark('corr') } }, 'Random data, 5 points')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, h('div', { class: 'gk-row' }, b1, b2, b3), out), quizBox)
      ctx.quiz(quizBox, [{ q: 'You run 20 independent tests at the 0.05 level and one comes out significant. What should you suspect?', correct: 1, options: [{ text: 'A real discovery for sure', why: 'About one fake hit is expected by luck.' }, { text: 'Multiple testing, so a false hit is quite likely, and it needs a stricter cutoff or a re-test', why: 'Yes. 20 tests make a false hit about 64 percent likely.' }, { text: 'That the p-value is exactly the chance the null is true', why: 'It is not. It is the chance of data this extreme if the null is true.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', '1 in 20 is 0.05.') })
      ctx.result('idle', 'Luck lab', 'Flip the rigged coin.')
    }
  })

  /* GRAPHS */
  const GR = { f: 'exp', mirror: false, seen: {} }
  M1({
    id: 'graphs', title: 'Read the shape of a function', goal: 'Exponential, log and rational graphs, asymptotes and mirror images.', teaches: 'y = 2^x and log2 x, asymptotes, inverse as mirror over y = x, 1/x',
    job: 'Order up: plot four famous graphs, spot where each hits the axes and where it never touches, and mirror an exponential into its log.',
    intro: `Okay so graphs have a personality, and you can read it before doing any math. An exponential y = 2^x passes through (0, 1) and flattens to zero on the left (a horizontal asymptote, a line it approaches but never touches). A log y = log2 x passes through (1, 0) and has a vertical asymptote at x = 0. And they are mirror images across the line y = x, because they are inverses.`,
    concepts: ['exp-log-graphs', 'rational-reading-graphs'],
    steps: [{ id: 'exp', text: 'Plot 2^x and see it pass (0, 1)', how: 'Press "2^x".' }, { id: 'log', text: 'Plot log2(x) and see it pass (1, 0)', how: 'Press "log2(x)".' }, { id: 'mirror', text: 'Turn on the y = x mirror line and see they are inverses', how: 'Press "Show y = x".' }, { id: 'rat', text: 'Plot 1/x and spot the two asymptotes', how: 'Press "1/x".' }, { id: 'quiz', text: 'Answer the question', how: 'The log passes through (1, 0).' }],
    tea: [
      { title: 'Exponential: slow, then a rocket', text: `2^x doubles every step: 1, 2, 4, 8... It always passes through (0, 1), is always positive, and hugs the x-axis on the left without ever touching it. That hugging line is a horizontal asymptote. Growth in bacteria, interest and viral spread all look like this.` },
      { title: 'Log: the undo button', text: `log2(x) asks "2 to the power of what gives x?". It passes through (1, 0) because 2^0 = 1, rises slowly, and has a vertical asymptote at x = 0 (you cannot take the log of 0 or negatives). Because it undoes the exponential, its graph is the exponential flipped across y = x.` },
      { title: 'Rational functions and asymptotes', text: `1/x has a vertical asymptote at x = 0 (the denominator is zero) and a horizontal one at y = 0. Whenever the denominator can hit zero, expect a gap, either an asymptote or a hole. Even functions are mirror symmetric across the y-axis, odd ones like 1/x are symmetric through the origin.` },
      { title: 'Read any graph', text: `Check the axes and the scale first, then intercepts, asymptotes, growth order (log < power < exponential), and symmetry. Michaelis-Menten curves in biochemistry flatten out like a rational function, and a log axis turns exponential growth into a straight line.` },
    ],
    learned: ['2^x passes (0, 1) and log2 x passes (1, 0).', 'Inverse functions mirror across y = x.', 'A zero denominator gives an asymptote or a hole.'],
    hints: ['Exp: passes (0, 1).', 'Log: passes (1, 0).', '1/x blows up at x = 0.'],
    build(ctx) {
      const { h, ns } = ctx; Object.assign(GR, { f: 'exp', mirror: false })
      const svg = box(ctx, 460, 300, 'max-height:360px'), g = ns('g'), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'gp-tag' }); svg.append(g)
      const FN = { exp: [x => Math.pow(2, x), '2^x: passes (0, 1), horizontal asymptote y = 0'], log: [x => (x > 0 ? Math.log2(x) : NaN), 'log2(x): passes (1, 0), vertical asymptote x = 0'], rat: [x => 1 / x, '1/x: vertical asymptote x = 0, horizontal asymptote y = 0'] }
      const X = x => 230 + x * 34, Y = y => 150 - y * 34
      const draw = () => { g.replaceChildren(ns('line', { x1: 0, x2: 460, y1: 150, y2: 150, stroke: DIM }), ns('line', { x1: 230, x2: 230, y1: 0, y2: 300, stroke: DIM }))
        if (GR.mirror) g.append(ns('line', { x1: X(-4.4), y1: Y(-4.4), x2: X(4.4), y2: Y(4.4), stroke: AM, 'stroke-dasharray': '5 4' }), txt(ns, X(3.3), Y(3.8), 'y = x', { fill: AM }))
        const f = FN[GR.f][0]; let pts = '', segs = []; for (let i = -300; i <= 300; i++) { const x = i / 68, y = f(x); if (isFinite(y) && Math.abs(y) < 4.4) pts += `${X(x)},${Y(y)} `; else { if (pts) segs.push(pts); pts = '' } } if (pts) segs.push(pts); segs.forEach(p => g.append(ns('polyline', { points: p, fill: 'none', stroke: OR, 'stroke-width': 3 })))
        if (GR.mirror && GR.f !== 'rat') { const f2 = GR.f === 'exp' ? FN.log[0] : FN.exp[0]; let p2 = '', s2 = []; for (let i = -300; i <= 300; i++) { const x = i / 68, y = f2(x); if (isFinite(y) && Math.abs(y) < 4.4) p2 += `${X(x)},${Y(y)} `; else { if (p2) s2.push(p2); p2 = '' } } if (p2) s2.push(p2); s2.forEach(p => g.append(ns('polyline', { points: p, fill: 'none', stroke: CY, 'stroke-width': 3, 'stroke-dasharray': '2 3' }))) }
        tag.textContent = FN[GR.f][1] + (GR.mirror ? ' | dashed: its inverse, mirrored over y = x' : ''); ctx.mark(GR.f); if (GR.mirror) ctx.mark('mirror'); ctx.refresh() }
      const mk = (k, l) => h('button', { class: 'gk-btn ghost', 'data-testid': 'gp-' + k, onclick: () => { GR.f = k; draw() } }, l)
      const mi = h('button', { class: 'gk-btn ghost', 'data-testid': 'gp-mirror', onclick: () => { GR.mirror = !GR.mirror; draw() } }, 'Show y = x')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), h('div', { class: 'gk-row' }, mk('exp', '2^x'), mk('log', 'log2(x)'), mk('rat', '1/x'), mi)), quizBox); draw()
      ctx.quiz(quizBox, [{ q: 'Which point does the graph of y = log2(x) always pass through?', correct: 1, options: [{ text: '(0, 1)', why: 'That is the exponential 2^x.' }, { text: '(1, 0)', why: 'Yes. 2 to the power 0 is 1, so log2(1) = 0.' }, { text: '(0, 0)', why: 'You cannot take the log of 0.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'log2(1) = ?') })
      ctx.result('idle', 'Pick a function', 'Plot each one.')
    }
  })

  /* TRIG LAWS */
  const TL = { a: 30, c: 40, C: 60 }
  M1({
    id: 'trigid', title: 'Triangles without a right angle', goal: 'sin squared plus cos squared, and the law of cosines.', teaches: 'sin^2 + cos^2 = 1, law of cosines c^2 = a^2 + b^2 - 2ab cos C, Pythagoras as a special case',
    job: 'Order up: check the identity at any angle, then build a triangle from two sides and the angle between them and find the third side.',
    intro: `Okay so two big trig facts. One: for any angle, sin squared plus cos squared equals exactly 1, because they are the height and width of a point on a circle of radius 1. Two: the law of cosines lets you find the third side of ANY triangle: c squared = a squared + b squared - 2ab cos C. At 90 degrees the cosine is 0, and it becomes Pythagoras.`,
    concepts: ['identities-laws'],
    steps: [{ id: 'id', text: 'Slide the angle anywhere and read sin squared + cos squared', how: 'It stays 1.00.' }, { id: 'pyth', text: 'Set the angle C to 90 degrees and see Pythagoras appear', how: 'Slide angle C to 90.' }, { id: 'obt', text: 'Make C bigger than 90 and see the third side grow', how: 'Slide C above 90.' }, { id: 'quiz', text: 'Answer the question', how: 'cos 90 = 0.' }],
    tea: [
      { title: 'The circle identity', text: `Pick a point on a circle of radius 1 at angle theta. Its x is cos(theta) and its y is sin(theta). Its distance from the center is 1, so by Pythagoras cos squared + sin squared = 1, always. You can rebuild many other formulas from this one, like sin 2x = 2 sin x cos x.` },
      { title: 'Law of cosines', text: `For sides a and b with angle C between them: c squared = a squared + b squared - 2ab cos C. At C = 90 degrees cos C = 0 and you get plain Pythagoras. Wider than 90 (cos negative) adds a bonus and c grows, narrower than 90 shrinks it.` },
      { title: 'Law of sines and area', text: `Another tool: a / sin A = b / sin B = c / sin C. And the area of any triangle is half of a times b times sin C. Use the law of sines when you know an angle and its opposite side, the law of cosines when you know two sides and the angle between.` },
      { title: 'Why waves care', text: `Multiplying two sine waves makes sum and difference frequencies, which is how radio mixers and the time-frequency tricks in the neuroscience course work. The identities are the grammar of all waves.` },
    ],
    learned: ['sin squared + cos squared = 1 for every angle.', 'Law of cosines: c squared = a squared + b squared - 2ab cos C.', 'At 90 degrees it becomes Pythagoras.'],
    hints: ['The identity never fails.', 'cos 90 degrees is 0.', 'Wider angle, longer third side.'],
    build(ctx) {
      const { h, ns } = ctx; Object.assign(TL, { a: 30, c: 40, C: 60 }); let moved = false
      const svg = box(ctx, 460, 220), g = ns('g'), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'tl-tag' }), tag2 = h('span', { class: 'gk-tag hot', 'data-testid': 'tl-tag2' }); svg.append(g)
      const draw = () => { const a = TL.a, b = TL.c, C = TL.C * Math.PI / 180, c = Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(C))
        const A = [40, 190], B = [40 + b * 3.6, 190], Cp = [40 + a * 3.6 * Math.cos(C), 190 - a * 3.6 * Math.sin(C)]
        g.replaceChildren(ns('polygon', { points: `${A} ${B} ${Cp}`, fill: 'rgba(255,107,61,.2)', stroke: OR, 'stroke-width': 3 }), txt(ns, A[0] - 4, A[1] + 16, 'C (angle)'), txt(ns, (A[0] + B[0]) / 2, 208, `side b = ${b}`), txt(ns, (A[0] + Cp[0]) / 2 - 40, (A[1] + Cp[1]) / 2, `side a = ${a}`), txt(ns, (B[0] + Cp[0]) / 2 + 6, (B[1] + Cp[1]) / 2, `c = ${c.toFixed(1)}`, { fill: CY }))
        tag.textContent = `Angle C = ${TL.C} degrees | sin = ${Math.sin(C).toFixed(3)}, cos = ${Math.cos(C).toFixed(3)} | sin^2 + cos^2 = ${(Math.sin(C) ** 2 + Math.cos(C) ** 2).toFixed(2)}`
        tag2.textContent = `c^2 = a^2 + b^2 - 2ab cos C = ${(a * a).toFixed(0)} + ${(b * b).toFixed(0)} - ${(2 * a * b * Math.cos(C)).toFixed(0)} = ${(c * c).toFixed(0)}, so c = ${c.toFixed(1)}${TL.C === 90 ? '  (Pythagoras: cos 90 = 0)' : ''}`
        if (moved) ctx.mark('id'); if (TL.C === 90) ctx.mark('pyth'); if (TL.C > 90) ctx.mark('obt'); ctx.refresh() }
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), h('div', { class: 'gk-row' }, tag2), h('div', { class: 'gk-row' }, sl(h, 'Angle C (degrees)', 'tl-C', 10, 170, 5, TL.C, v => { TL.C = v; moved = true; draw() }), sl(h, 'Side a', 'tl-a', 10, 60, 5, TL.a, v => { TL.a = v; draw() }), sl(h, 'Side b', 'tl-b', 10, 60, 5, TL.c, v => { TL.c = v; draw() }))), quizBox); draw()
      ctx.quiz(quizBox, [{ q: 'In the law of cosines with C = 90 degrees, what does c squared equal?', correct: 0, options: [{ text: 'a squared + b squared (Pythagoras)', why: 'Yes. cos 90 = 0 kills the last term.' }, { text: 'a squared - b squared', why: 'There is no minus between the squares for a right angle.' }, { text: '2ab', why: 'That is the part multiplied by the cosine, which is zero here.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'cos 90 = 0.') })
      ctx.result('idle', 'Triangle', 'Slide angle C.')
    }
  })

  /* VECTORS */
  const VC = { la: 80, lb: 60, th: 45 }
  M1({
    id: 'vectors', title: 'Arrows that point and multiply', goal: 'Vectors, dot product and what it says about the angle between them.', teaches: 'Vector length, dot product a.b = |a||b|cos(theta), perpendicular, cosine similarity',
    job: 'Order up: two arrows with adjustable length and angle. See what their dot product says about whether they point the same way, at right angles, or opposite.',
    intro: `Okay so a vector is an arrow: a size and a direction. The dot product multiplies two vectors into ONE number: a.b = |a| x |b| x cos(theta). Pointing the same way gives a big positive number, perpendicular gives exactly zero, opposite gives negative. It is the simplest measure of "how much do these two agree".`,
    concepts: ['vectors-dot-cross'],
    steps: [{ id: 'pos', text: 'Make the arrows point mostly the same way (angle under 90) and see a positive dot product', how: 'Angle 45.' }, { id: 'perp', text: 'Make them perpendicular (90 degrees) and see zero', how: 'Slide the angle to exactly 90.' }, { id: 'neg', text: 'Make them point partly opposite (over 90) and see a negative dot product', how: 'Angle 135.' }, { id: 'quiz', text: 'Answer the question', how: 'Zero dot means perpendicular.' }],
    tea: [
      { title: 'Length and direction', text: `A vector (3, 4) has length sqrt(3 squared + 4 squared) = 5. Add vectors by adding their parts. The dot product of (a1, a2) and (b1, b2) is a1 b1 + a2 b2, a sum of products, which equals |a||b| cos(theta). Two descriptions of the same number.` },
      { title: 'What the sign says', text: `cos(theta) is positive below 90 degrees, zero at 90, negative above. So the dot product is positive when the arrows agree, zero when they are independent (perpendicular), and negative when they oppose. Force times distance (work) is a dot product: only the part of the force along the motion counts.` },
      { title: 'Cosine similarity', text: `Divide the dot product by both lengths and you get cos(theta) alone, between -1 and +1: cosine similarity. It compares directions and ignores size, so it is how search engines, recommendation systems and language models compare text vectors. In EEG, a spatial filter is a weighted sum, which is a dot product with a weight vector.` },
      { title: 'And the cross product', text: `The cross product of two 3D vectors gives a new vector perpendicular to both, with a length equal to the area of the parallelogram they span. Torque and magnetic force use it. It is zero when the vectors are parallel, the mirror image of the dot product.` },
    ],
    learned: ['a.b = |a||b|cos(theta), a single number.', 'Positive means agree, zero means perpendicular, negative means oppose.', 'Cosine similarity compares directions.'],
    hints: ['Below 90 is positive.', 'Exactly 90 is zero.', 'Above 90 is negative.'],
    build(ctx) {
      const { h, ns } = ctx; Object.assign(VC, { la: 80, lb: 60, th: 45 })
      const svg = box(ctx, 460, 220), g = ns('g'), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'vc-tag' }); svg.append(g)
      const draw = () => { const t = VC.th * Math.PI / 180, O = [130, 190], A = [O[0] + VC.la * 2.4, O[1]], B = [O[0] + VC.lb * 2.4 * Math.cos(t), O[1] - VC.lb * 2.4 * Math.sin(t)], dot = VC.la * VC.lb * Math.cos(t)
        g.replaceChildren(ns('line', { x1: O[0], y1: O[1], x2: A[0], y2: A[1], stroke: OR, 'stroke-width': 4 }), ns('line', { x1: O[0], y1: O[1], x2: B[0], y2: B[1], stroke: CY, 'stroke-width': 4 }), ns('circle', { cx: A[0], cy: A[1], r: 6, fill: OR }), ns('circle', { cx: B[0], cy: B[1], r: 6, fill: CY }), txt(ns, A[0] + 8, A[1] + 4, 'a'), txt(ns, B[0] + 8, B[1] - 4, 'b'))
        tag.textContent = `|a| = ${VC.la}, |b| = ${VC.lb}, angle = ${VC.th} degrees | dot product = ${dot.toFixed(0)} | cosine similarity = ${Math.cos(t).toFixed(2)} | ${Math.abs(dot) < 1 ? 'PERPENDICULAR' : dot > 0 ? 'agree' : 'oppose'}`
        if (VC.th < 90) ctx.mark('pos'); if (VC.th === 90) ctx.mark('perp'); if (VC.th > 90) ctx.mark('neg'); ctx.refresh() }
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), h('div', { class: 'gk-row' }, sl(h, 'Angle between (degrees)', 'vc-th', 0, 180, 5, VC.th, v => { VC.th = v; draw() }), sl(h, 'Length of a', 'vc-a', 20, 100, 10, VC.la, v => { VC.la = v; draw() }), sl(h, 'Length of b', 'vc-b', 20, 100, 10, VC.lb, v => { VC.lb = v; draw() }))), quizBox); draw()
      ctx.quiz(quizBox, [{ q: 'The dot product of two non-zero vectors is 0. What does that tell you?', correct: 1, options: [{ text: 'They point the same way', why: 'That would give the biggest positive value.' }, { text: 'They are perpendicular', why: 'Yes. cos 90 degrees is zero.' }, { text: 'They are the same length', why: 'Length does not matter for zero.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'cos(theta) = 0 at 90.') })
      ctx.result('idle', 'Two arrows', 'Slide the angle.')
    }
  })

  /* MATRIX */
  const MX = { a: 1, b: 0, c: 0, d: 1, eig: false }
  M1({
    id: 'matrix', title: 'Squash and stretch the plane', goal: 'Matrices as transformations, the determinant as area, and eigenvectors as directions that survive.', teaches: 'Matrix transformation, determinant ad - bc, singular matrix, eigenvectors',
    job: 'Order up: a 2 by 2 matrix transforms a unit square. Watch the area change (the determinant), squash the plane flat, and find the directions the matrix only stretches.',
    intro: `Okay so a matrix is a rectangular grid of numbers, and a 2 by 2 matrix is a machine that moves every point of the plane. The columns say where the two basis arrows land. The determinant ad - bc tells you how much it scales area. If the determinant is 0 the plane gets squashed flat and cannot be undone. And eigenvectors are the special directions that the matrix only stretches, never turns.`,
    concepts: ['matrix-basics', 'determinants-inverses', 'eigen-intuition'],
    steps: [{ id: 'id', text: 'Start from the identity matrix (1, 0, 0, 1): nothing moves, area stays 1', how: 'Set a = 1, b = 0, c = 0, d = 1.' }, { id: 'big', text: 'Make the area 4 times bigger (determinant 4)', how: 'Try a = 2, d = 2, b = 0, c = 0.' }, { id: 'flat', text: 'Squash the square flat: make the determinant exactly 0', how: 'Try a = 1, b = 1, c = 1, d = 1.' }, { id: 'eig', text: 'Make a matrix with real eigenvectors and press "Show eigenvectors"', how: 'Try a = 2, d = 1 with b = c = 0, then press the button.' }, { id: 'quiz', text: 'Answer the question', how: 'det = ad - bc.' }],
    tea: [
      { title: 'A matrix moves the whole plane', text: `The matrix [[a, b], [c, d]] sends the arrow (1, 0) to (a, c) and (0, 1) to (b, d), and every other point follows. The unit square becomes a parallelogram. Rotations, stretches, shears and reflections are all matrices. Multiplying matrices means doing one transformation after another, and the order matters (AB is not BA).` },
      { title: 'Determinant: the area scale', text: `det = ad - bc. The identity has det 1. Doubling x and y gives det 4, so areas become 4 times bigger. A negative determinant means a flip. And det = 0 means everything is flattened onto a line: information is lost, so the matrix has no inverse (singular), and a system of equations with it has no unique solution.` },
      { title: 'Eigenvectors: the survivors', text: `Most arrows get knocked off their line by a matrix. Eigenvectors are the special arrows that stay on their own line and are only scaled, by their eigenvalue: A v = lambda v. For a diagonal matrix with 2 and 1, the x-axis is stretched 2 times and the y-axis stays. The eigenvalues multiply to the determinant and add up to the trace.` },
      { title: 'Why this runs the modern world', text: `Principal component analysis uses the eigenvectors of a covariance matrix to find the main directions of a dataset, including EEG channels. Neural networks are layers of matrix multiplications. Stability of a circuit or a control system is read from eigenvalues. The Circuit and Neuro courses secretly depend on this.` },
    ],
    learned: ['A matrix transforms the whole plane, its columns show where the basis arrows land.', 'The determinant ad - bc is the area scale, 0 means flattened and not invertible.', 'Eigenvectors are directions that are only stretched, A v = lambda v.'],
    hints: ['Identity is 1, 0, 0, 1.', 'det = ad - bc.', 'A diagonal matrix has the axes as eigenvectors.'],
    build(ctx) {
      const { h, ns } = ctx; Object.assign(MX, { a: 2, b: 1, c: 0, d: 1, eig: false })
      const svg = box(ctx, 460, 260, 'max-height:360px'), g = ns('g'), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'mx-tag' }); svg.append(g)
      const S = 50, O = [150, 200], P = (x, y) => [O[0] + x * S, O[1] - y * S]
      const draw = () => { const { a, b, c, d } = MX, det = a * d - b * c, q = [[0, 0], [1, 0], [1, 1], [0, 1]].map(([x, y]) => P(a * x + b * y, c * x + d * y))
        g.replaceChildren(ns('line', { x1: 0, x2: 460, y1: O[1], y2: O[1], stroke: DIM }), ns('line', { x1: O[0], x2: O[0], y1: 0, y2: 260, stroke: DIM }), ns('polygon', { points: [[0, 0], [1, 0], [1, 1], [0, 1]].map(([x, y]) => P(x, y)).join(' '), fill: 'none', stroke: MUTE, 'stroke-dasharray': '4 3' }), ns('polygon', { points: q.join(' '), fill: det === 0 ? 'rgba(255,122,144,.3)' : 'rgba(255,107,61,.3)', stroke: det === 0 ? RO : OR, 'stroke-width': 3 }))
        const tr = a + d, disc = tr * tr - 4 * det; let eigTxt = 'no real eigenvectors (this matrix rotates)'
        if (disc >= 0) { const l1 = (tr + Math.sqrt(disc)) / 2, l2 = (tr - Math.sqrt(disc)) / 2; eigTxt = `eigenvalues ${l1.toFixed(2)} and ${l2.toFixed(2)}`; if (MX.eig) [l1, l2].forEach((l, i) => { let vx, vy; if (b !== 0) { vx = b; vy = l - a } else if (c !== 0) { vx = l - d; vy = c } else { vx = Math.abs(l - a) < 1e-9 ? 1 : 0; vy = Math.abs(l - d) < 1e-9 ? 1 : 0; if (!vx && !vy) vx = 1 } const n = Math.hypot(vx, vy) || 1; g.append(ns('line', { x1: O[0] - vx / n * 140, y1: O[1] + vy / n * 140, x2: O[0] + vx / n * 140, y2: O[1] - vy / n * 140, stroke: i ? VI : MI, 'stroke-width': 2.5, 'stroke-dasharray': '6 3' })) }) }
        tag.textContent = `[[${a}, ${b}], [${c}, ${d}]] | determinant = ${det} (area scale)${det === 0 ? ' SINGULAR: squashed flat' : ''} | ${eigTxt}`
        if (a === 1 && b === 0 && c === 0 && d === 1) ctx.mark('id'); if (det === 4) ctx.mark('big'); if (det === 0 && (a || b || c || d)) ctx.mark('flat'); if (MX.eig && disc >= 0) ctx.mark('eig'); ctx.refresh() }
      const eg = h('button', { class: 'gk-btn ghost', 'data-testid': 'mx-eig', onclick: () => { MX.eig = !MX.eig; draw() } }, 'Show eigenvectors')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), h('div', { class: 'gk-row' }, sl(h, 'a', 'mx-a', -2, 3, 1, MX.a, v => { MX.a = v; draw() }), sl(h, 'b', 'mx-b', -2, 3, 1, MX.b, v => { MX.b = v; draw() }), sl(h, 'c', 'mx-c', -2, 3, 1, MX.c, v => { MX.c = v; draw() }), sl(h, 'd', 'mx-d', -2, 3, 1, MX.d, v => { MX.d = v; draw() }), eg)), quizBox); draw()
      ctx.quiz(quizBox, [{ q: 'The matrix [[2, 4], [1, 2]] has determinant 2 x 2 - 4 x 1 = 0. What does that mean?', correct: 1, options: [{ text: 'It doubles all areas', why: 'That would be det 2.' }, { text: 'It squashes the plane onto a line and has no inverse', why: 'Yes. A zero determinant is a singular matrix.' }, { text: 'It rotates by 0 degrees', why: 'A rotation has determinant 1.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Zero area means flattened.') })
      ctx.result('idle', 'Shear matrix', 'Set the identity first.')
    }
  })

  /* DERIVATIVE */
  const DR = { x0: 1, hh: 1 }
  M1({
    id: 'deriv', title: 'Zoom in on the slope', goal: 'Limits, the derivative as a slope, and the power rule.', teaches: 'Secant and tangent slopes, limit as h goes to 0, derivative of x^2 is 2x, power rule',
    job: 'Order up: on the curve y = x squared, shrink the gap h until the secant line becomes the tangent, and watch its slope become 2x.',
    intro: `Okay so calculus is the math of change. How steep is a curve at one exact point? A slope needs two points, so draw a line through the point and another one a small distance h away (a secant). Shrink h toward zero and the secant becomes the tangent, touching at just one point. The slope it settles on is the derivative, and for x squared it is 2x.`,
    concepts: ['limits-rates', 'derivatives'],
    steps: [{ id: 'wide', text: 'Use a big gap (h = 2) and read the rough slope', how: 'Slide h up to 2.' }, { id: 'zoom', text: 'Shrink h to 0.1 or less and see the slope settle at 2x (here 2)', how: 'Slide h down.' }, { id: 'move', text: 'Move the point to x = 3 and see the slope become 6', how: 'Slide x to 3 and h small.' }, { id: 'quiz', text: 'Answer the question', how: 'Power rule: d/dx x^n = n x^(n-1).' }],
    tea: [
      { title: 'Secant to tangent', text: `The slope between x and x + h is (f(x + h) - f(x)) / h. For f = x squared at x = 1 with h = 2 that is (9 - 1) / 2 = 4, a poor guess. With h = 0.1 it is 2.1, and with h = 0.001 it is 2.001. As h shrinks the slope approaches 2. That limit is the derivative.` },
      { title: 'Limits', text: `A limit is the value you approach as something gets closer to a point, without having to reach it. (x squared - 1) / (x - 1) is undefined at x = 1 but approaches 2 as x gets near. Newton and Leibniz built calculus on exactly this idea of a limit. Current is the derivative of charge, I = dQ/dt, speed is the derivative of position.` },
      { title: 'The power rule', text: `The derivative of x to the n is n times x to the (n - 1). So x squared gives 2x, x cubed gives 3 x squared, and x to the 5 gives 5 x to the 4. A few more to remember: e to the x stays e to the x, sin x gives cos x, ln x gives 1/x. Where the derivative is zero the graph is flat, a peak or a valley.` },
      { title: 'Why it matters', text: `Derivatives measure rates: how fast a signal changes, how steep an error surface is, how quickly a drug clears. Gradient descent, the training method for machine learning, is just following derivatives downhill. The next lessons use it to find the best and add up slices.` },
    ],
    learned: ['The derivative is the slope of the tangent, the limit of secant slopes as h goes to 0.', 'Power rule: d/dx x^n = n x^(n-1).', 'A zero derivative marks a flat spot.'],
    hints: ['Smaller h, better slope.', 'At x = 3 the slope is 6.', 'x squared becomes 2x.'],
    build(ctx) {
      const { h, ns } = ctx; Object.assign(DR, { x0: 1, hh: 1 })
      const svg = box(ctx, 460, 260, 'max-height:340px'), g = ns('g'), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'dr-tag' }); svg.append(g)
      const X = x => 40 + x * 70, Y = y => 240 - y * 20
      const draw = () => { const x0 = DR.x0, hh = DR.hh, f = x => x * x, sec = (f(x0 + hh) - f(x0)) / hh
        g.replaceChildren(ns('line', { x1: 0, x2: 460, y1: 240, y2: 240, stroke: DIM }), ns('polyline', { fill: 'none', stroke: OR, 'stroke-width': 3, points: Array.from({ length: 61 }, (_, i) => { const x = i / 10; return `${X(x)},${Y(f(x))}` }).join(' ') }))
        const sx1 = x0 - 1.2, sx2 = x0 + hh + 1.2; g.append(ns('line', { x1: X(sx1), y1: Y(f(x0) + sec * (sx1 - x0)), x2: X(sx2), y2: Y(f(x0) + sec * (sx2 - x0)), stroke: CY, 'stroke-width': 2 }), ns('circle', { cx: X(x0), cy: Y(f(x0)), r: 5, fill: MI }), ns('circle', { cx: X(x0 + hh), cy: Y(f(x0 + hh)), r: 5, fill: AM }))
        tag.textContent = `x = ${x0}, h = ${hh} | secant slope = ${sec.toFixed(3)} | the derivative (limit) 2x = ${2 * x0}`
        if (hh >= 2) ctx.mark('wide'); if (hh <= .1 && Math.abs(sec - 2 * x0) < .15) ctx.mark('zoom'); if (x0 === 3 && hh <= .1) ctx.mark('move'); ctx.refresh() }
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), h('div', { class: 'gk-row' }, sl(h, 'Point x', 'dr-x', 0, 4, 1, DR.x0, v => { DR.x0 = v; draw() }), sl(h, 'Gap h', 'dr-h', .01, 2, .01, DR.hh, v => { DR.hh = v; draw() }))), quizBox); draw()
      ctx.quiz(quizBox, [{ q: 'What is the derivative of x cubed (x^3)?', correct: 2, options: [{ text: 'x squared', why: 'You must multiply by the exponent too.' }, { text: '3x', why: 'The exponent drops to 2.' }, { text: '3 x squared', why: 'Yes. n x^(n-1) with n = 3.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Bring the power down, then reduce it by 1.') })
      draw(); ctx.result('idle', 'Wide secant', 'Shrink h.')
    }
  })

  /* OPTIM */
  const OP = { w: 10 }
  M1({
    id: 'optim', title: 'Fence the biggest field', goal: 'Optimization: use the derivative to find the maximum.', teaches: 'Optimization, setting f prime to zero, maximum vs minimum, checking endpoints',
    job: 'Order up: 100 meters of fence makes a rectangle. Which width gives the biggest area? Find it by sliding, then see why the derivative is zero there.',
    intro: `Okay so a farmer has 100 m of fence for a rectangular field. If the width is w, the length is 50 - w, so the area is w x (50 - w). Too thin and the area is tiny, too fat and it is tiny again. Somewhere in the middle is a peak. At the top of a hill the slope is zero, which is how calculus finds it exactly.`,
    concepts: ['optimization'],
    steps: [{ id: 'try', text: 'Slide the width and watch the area change', how: 'Move w around.' }, { id: 'max', text: 'Find the biggest area (within 1 m of the best width)', how: 'Slide until the area stops growing.' }, { id: 'ends', text: 'Check the endpoints: width near 0 or near 50 gives almost no area', how: 'Slide to 2 or 48.' }, { id: 'quiz', text: 'Answer the question', how: 'Set the derivative to zero.' }],
    tea: [
      { title: 'The area curve', text: `Area A(w) = w (50 - w) = 50 w - w squared is an upside-down parabola. At w = 25 the area is 625 square meters, the best possible, a perfect square. At w = 5 it is 225 and at w = 45 it is also 225. The curve rises then falls, with a peak in the middle.` },
      { title: 'Derivative equals zero', text: `At the top of a hill the tangent is flat, so the derivative is zero. A prime(w) = 50 - 2w = 0 gives w = 25. To tell a maximum from a minimum, look at the second derivative: A double-prime = -2 is negative, a hill, so it is a maximum. And always check the endpoints too, where the area dropped to almost nothing.` },
      { title: 'Everywhere in science', text: `Cells, engineers and algorithms all optimize. Least squares (fitting a line) sets a derivative to zero. Machine learning trains by gradient descent, walking downhill along the derivative of the error. Choosing a trading position size to maximize growth is an optimization too.` },
      { title: 'Not every optimum is global', text: `A curve can have several peaks, and the highest one is the global maximum. Gradient methods can get stuck on a smaller hill. That is why the endpoint check and sometimes many random starts matter.` },
    ],
    learned: ['Optimization looks for where the derivative is zero.', 'A second derivative below zero marks a maximum.', 'Always check the endpoints.'],
    hints: ['Area = w (50 - w).', 'The best width is 25.', 'Edges give tiny areas.'],
    build(ctx) {
      const { h, ns } = ctx; OP.w = 10
      const svg = box(ctx, 460, 200), g = ns('g'), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'op-tag' }); svg.append(g)
      const draw = () => { const w = OP.w, A = w * (50 - w); g.replaceChildren(ns('line', { x1: 20, x2: 440, y1: 170, y2: 170, stroke: DIM }), ns('polyline', { fill: 'none', stroke: OR, 'stroke-width': 3, points: Array.from({ length: 51 }, (_, i) => `${20 + i * 8.4},${170 - i * (50 - i) / 625 * 140}`).join(' ') }), ns('circle', { cx: 20 + w * 8.4, cy: 170 - A / 625 * 140, r: 7, fill: A >= 624 ? MI : AM }), txt(ns, 160, 18, 'area as the width changes'))
        tag.textContent = `width ${w} m, length ${50 - w} m | area = ${A} square meters | slope of the curve: 50 - 2w = ${50 - 2 * w}${w === 25 ? '  (zero, the top of the hill)' : ''}`
        ctx.mark('try'); if (Math.abs(w - 25) <= 1) ctx.mark('max'); if (w <= 2 || w >= 48) ctx.mark('ends'); ctx.refresh() }
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), h('div', { class: 'gk-row' }, sl(h, 'Width w (m)', 'op-w', 1, 49, 1, OP.w, v => { OP.w = v; draw() }))), quizBox); draw()
      ctx.quiz(quizBox, [{ q: 'How do you find the top of a smooth hill with calculus?', correct: 0, options: [{ text: 'Solve f prime of x equals 0 and check it is a maximum', why: 'Yes. The tangent is flat at the peak.' }, { text: 'Find where f of x equals 0', why: 'That finds crossings of the axis, not peaks.' }, { text: 'Pick the largest x', why: 'The endpoint is rarely the peak.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Flat tangent means slope zero.') })
      ctx.result('idle', 'Width 10 m', 'Slide the width.')
    }
  })

  /* INTEGRAL */
  const IN = { n: 3 }
  M1({
    id: 'integral', title: 'Add up the slices', goal: 'Integrals as area under a curve, by slicing and by the fundamental theorem.', teaches: 'Riemann sums, area under a curve, fundamental theorem of calculus, antiderivative of x^2',
    job: 'Order up: find the area under y = x squared from 0 to 3. Slice it into thin rectangles, add them up, and see the answer settle at 9.',
    intro: `Okay so the integral adds up infinitely many thin slices to get the total, usually an area under a curve. Chop the area from x = 0 to 3 under y = x squared into n rectangles and add their areas. Few slices give a rough answer, more slices get closer, and the limit is the exact integral. Then there is a shortcut that connects it all to derivatives.`,
    concepts: ['integrals'],
    steps: [{ id: 'few', text: 'Use only 3 slices and read the estimate', how: 'Leave n at 3.' }, { id: 'many', text: 'Use 30 or more slices and see it approach 9', how: 'Slide n up.' }, { id: 'ftc', text: 'Press "Use the shortcut" to get exactly F(3) - F(0)', how: 'Press the button.' }, { id: 'quiz', text: 'Answer the question', how: 'The antiderivative of x^2 is x^3 / 3.' }],
    tea: [
      { title: 'Slices add up', text: `With 3 slices (using the right edge of each) the estimate is 1 x 1 + 1 x 4 + 1 x 9 = 14, too high. With 30 slices it is much closer to 9, and as the slices get infinitely thin the sum becomes exactly 9. The integral sign is a stretched S for "sum", and dx is the thickness of a slice.` },
      { title: 'The fundamental theorem', text: `Antiderivative F of f is a function whose derivative is f. Then the area from a to b is F(b) - F(a). For x squared, F = x cubed / 3, so the area is 27/3 - 0 = 9. Slicing (adding) and slopes (derivatives) are inverse operations, which is the fundamental theorem of calculus.` },
      { title: 'The reverse power rule', text: `The integral of x to the n is x to the (n + 1) divided by (n + 1). Power over time gives energy (integrate watts to get joules), speed over time gives distance, and in probability the area under a density curve between two points is the probability of landing there.` },
      { title: 'Numerical integration', text: `Computers use slicing all the time when no neat formula exists, with smarter slices (trapezoids, Simpson's rule). Adding up sampled EEG power over a band is a discrete integral.` },
    ],
    learned: ['An integral is the area under a curve as a limit of thin slices.', 'Fundamental theorem: area = F(b) - F(a), where F is the antiderivative.', 'The integral of x^n is x^(n+1) / (n+1).'],
    hints: ['More slices, better estimate.', 'The answer is 9.', 'x^3 / 3 at 3 is 9.'],
    build(ctx) {
      const { h, ns } = ctx; IN.n = 3
      const svg = box(ctx, 460, 240, 'max-height:320px'), g = ns('g'), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'in-tag' }), msg = h('div', { class: 'gk-ed-msg', 'data-testid': 'in-msg' }); svg.append(g)
      const X = x => 40 + x * 130, Y = y => 210 - y * 18
      const draw = () => { const n = IN.n, dx = 3 / n; let s = 0; g.replaceChildren(ns('line', { x1: 20, x2: 440, y1: 210, y2: 210, stroke: DIM }))
        for (let i = 1; i <= n; i++) { const x = i * dx, y = x * x; s += y * dx; g.append(ns('rect', { x: X(x - dx), y: Y(y), width: dx * 130, height: y * 18, fill: 'rgba(255,107,61,.3)', stroke: OR })) }
        g.append(ns('polyline', { fill: 'none', stroke: CY, 'stroke-width': 3, points: Array.from({ length: 61 }, (_, i) => { const x = i / 20; return `${X(x)},${Y(x * x)}` }).join(' ') }))
        tag.textContent = `${n} slices | sum of rectangles = ${s.toFixed(3)} | exact area = 9 | error ${(s - 9).toFixed(2)}`; ctx.mark('few'); if (n >= 30 && Math.abs(s - 9) < .4) ctx.mark('many'); ctx.refresh() }
      const sc = h('button', { class: 'gk-btn ghost', 'data-testid': 'in-ftc', onclick: () => { msg.className = 'gk-ed-msg good'; msg.textContent = 'F(x) = x^3 / 3. Area = F(3) - F(0) = 27/3 - 0 = 9. Exactly 9, no slicing needed.'; ctx.mark('ftc') } }, 'Use the shortcut')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), h('div', { class: 'gk-row' }, sl(h, 'Number of slices', 'in-n', 1, 60, 1, IN.n, v => { IN.n = v; draw() }), sc), msg), quizBox); draw()
      ctx.quiz(quizBox, [{ q: 'What is the area under y = 2x from 0 to 3?', correct: 1, options: [{ text: '6', why: 'That is 2 times 3, not the area.' }, { text: '9', why: 'Yes. F = x^2, so F(3) - F(0) = 9 (a triangle: half x 3 x 6 = 9).' }, { text: '18', why: 'Too big.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Antiderivative of 2x is x squared.') })
      ctx.result('idle', '3 slices', 'Slide the number of slices.')
    }
  })

  /* BIOSEQ */
  const BS = { k: 4, g: 6, q: 10 }
  M1({
    id: 'bioseq', title: 'Count the genome', goal: 'Counting DNA words, how many random matches to expect, and Phred quality scores.', teaches: '4^k DNA words, expected random matches G / 4^k, Phred Q = -10 log10(P), logs in bioinformatics',
    job: 'Order up: how many different DNA words of length k exist, and how long must a search word be to be unique in a genome? Then read a sequencer quality score.',
    intro: `Okay so DNA has 4 letters, so there are 4^k different words of length k. A 10-letter word has 4^10 = 1,048,576 possibilities. If you search a genome of length G for a specific word of length k, you expect G / 4^k random matches. Make the word long enough and a match is no longer luck. And sequencers rate each letter with a Phred score: Q = -10 log10(error chance).`,
    concepts: ['sequence-counting', 'bio-logs-scores'],
    steps: [{ id: 'words', text: 'Set the word length to 10 and read the number of possible words', how: 'Slide k to 10: 1,048,576.' }, { id: 'match', text: 'Search a 4.2 million letter genome with a 12-letter word and read the expected random matches (about 0.25)', how: 'Set k = 12 and the genome to 4.2 million.' }, { id: 'phred', text: 'Set the Phred score to 30 and read the accuracy (99.9%)', how: 'Slide Q to 30.' }, { id: 'quiz', text: 'Answer the question', how: 'Q = -10 log10(P).' }],
    tea: [
      { title: 'Words multiply', text: `Each extra letter multiplies the possibilities by 4: 4 for one letter, 16 for two, 1,048,576 for ten, about 16.8 million for twelve. For proteins with 20 amino acids it is 20^k, even faster. Counting words is the first step in designing probes, primers and BLAST searches.` },
      { title: 'Expected random matches', text: `In a genome of G letters there are about G places to start a word, each with chance 1 / 4^k of matching a given word by luck. The expected number of random hits is G / 4^k. For a 12-letter word in 4.2 million letters (E. coli): 4.2 million / 16.8 million, about 0.25. A hit that rare is meaningful, while a 6-letter word would match thousands of times by accident.` },
      { title: 'Phred scores', text: `A sequencer attaches a Phred quality Q to each base: Q = -10 log10(P), where P is the chance the call is wrong. Q10 means a 10 percent error chance, Q20 means 1 percent, Q30 means 0.1 percent (99.9 percent accurate), Q40 means 0.01 percent. Each +10 is a tenfold drop in error, a log scale doing its job.` },
      { title: 'Other bio logs', text: `Log fold change makes ratios symmetrical: log2 of 4 is +2, a quarter is -2. An E-value is the expected number of random hits in a search. And information is measured in bits: a random DNA letter is 2 bits, a perfectly conserved position is 0 bits of surprise.` },
    ],
    learned: ['There are 4^k DNA words of length k.', 'Expected random matches = G / 4^k.', 'Phred Q = -10 log10(P), and Q30 is 99.9% accurate.'],
    hints: ['4^10 is 1,048,576.', '4.2 million over 16.8 million is 0.25.', 'Q30 means 1 error in 1,000.'],
    build(ctx) {
      const { h } = ctx; Object.assign(BS, { k: 4, g: 5, q: 10 })
      const tag = h('span', { class: 'gk-tag hot', 'data-testid': 'bs-tag' }), tag2 = h('span', { class: 'gk-tag hot', 'data-testid': 'bs-tag2' }), tag3 = h('span', { class: 'gk-tag hot', 'data-testid': 'bs-tag3' })
      const draw = () => { const w = Math.pow(4, BS.k), G = Math.pow(10, BS.g * 1), exp = G / w, P = Math.pow(10, -BS.q / 10)
        tag.textContent = `Word length ${BS.k}: 4^${BS.k} = ${w.toLocaleString()} possible DNA words`; if (BS.k === 10) ctx.mark('words')
        tag2.textContent = `Genome ${G >= 1e6 ? (G / 1e6).toFixed(1) + ' million' : G.toLocaleString()} letters: expect ${exp.toFixed(exp < 10 ? 2 : 0)} random matches of one ${BS.k}-letter word`; if (BS.k === 12 && Math.abs(Math.log10(G) - 6.62) < .1) ctx.mark('match')
        tag3.textContent = `Phred Q${BS.q}: error chance ${(P * 100).toPrecision(2)}%, accuracy ${((1 - P) * 100).toFixed(2)}%`; if (BS.q === 30) ctx.mark('phred'); ctx.refresh() }
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, tag, h('div', { class: 'gk-row' }, sl(h, 'Word length k', 'bs-k', 2, 16, 1, BS.k, v => { BS.k = v; draw() })), tag2, h('div', { class: 'gk-row' }, sl(h, 'Genome size (log10 letters, 6.6 is 4.2 million)', 'bs-g', 3, 9, .1, BS.g, v => { BS.g = Math.round(v * 10) / 10; draw() })), tag3, h('div', { class: 'gk-row' }, sl(h, 'Phred score Q', 'bs-q', 0, 50, 10, BS.q, v => { BS.q = v; draw() }))), quizBox); draw()
      ctx.quiz(quizBox, [{ q: 'A base has Phred quality Q20. What is the chance that the call is wrong?', correct: 1, options: [{ text: '10 percent', why: 'That is Q10.' }, { text: '1 percent', why: 'Yes. P = 10^(-20/10) = 0.01.' }, { text: '0.1 percent', why: 'That is Q30.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'P = 10^(-Q/10).') })
      ctx.result('idle', '4-letter words', 'Slide k up to 10.')
    }
  })

  /* KINETICS */
  const KN = { S: 1, Km: 1, n: 1 }
  M1({
    id: 'kinetics', title: 'Enzymes, binding and switches', goal: 'Michaelis-Menten, Kd and fraction bound, and Hill curves for switch-like behavior.', teaches: 'v = Vmax S / (Km + S), half-max at S = Km, fraction bound L / (Kd + L), Hill exponent n',
    job: 'Order up: speed up an enzyme by adding substrate, find the half-way point, then turn the Hill dial up to get a sharp biological switch.',
    intro: `Okay so enzymes get faster with more substrate S, but only up to a limit Vmax, when every enzyme is busy. Michaelis-Menten says v = Vmax x S / (Km + S). Km is the substrate level at which the enzyme runs at half speed. Binding works the same way with Kd. And a Hill exponent n makes the curve steeper, a switch, which is what genes need to flip.`,
    concepts: ['michaelis-menten', 'binding-kd-gibbs', 'hill-toggle-dilution'],
    steps: [{ id: 'half', text: 'Set the substrate equal to Km and read half of Vmax', how: 'Make S = Km.' }, { id: 'sat', text: 'Set S to 9 times Km and see about 90% of Vmax', how: 'Km = 1, S = 9.' }, { id: 'hill', text: 'Raise the Hill exponent to 4 and see a sharp, switch-like curve', how: 'Slide n to 4.' }, { id: 'quiz', text: 'Answer the question', how: 'At S = Km, v = Vmax / 2.' }],
    tea: [
      { title: 'Michaelis-Menten', text: `At low substrate, doubling S doubles the speed. At high S the enzymes are saturated, all busy, and the speed levels off at Vmax. The curve v = Vmax S / (Km + S) is a rational function that flattens. At S = Km, v = Vmax / 2 exactly. At S = 9 Km it reaches 90 percent of Vmax.` },
      { title: 'Binding is the same shape', text: `A ligand L binding a protein: fraction bound = L / (Kd + L). Kd is the concentration giving half bound, so a SMALL Kd means TIGHT binding. At L = 10 Kd about 91 percent is bound. The free energy of binding is dG = -RT ln K, so every tenfold tighter binding is worth about 5.7 kJ/mol at room temperature. Competitive inhibitors raise the apparent Km.` },
      { title: 'Hill curves make switches', text: `A gradual curve (n = 1) goes from 10 to 90 percent over an 81-fold change in concentration. With n = 4 it takes only about a 3-fold change: a sharp switch. Cooperative binding, like hemoglobin grabbing oxygen, makes n bigger than 1. For a genetic toggle switch to hold two stable states you need n of 2 or more, which is the condition behind the Acheron bit.` },
      { title: 'Dilution keeps it honest', text: `Cells also dilute proteins by growing: the loss rate from growth is mu = ln 2 / doubling time. At steady state, level = production / (decay + mu). Combine a Hill switch with production and dilution and you get bistability, the math behind the finale of the first game.` },
    ],
    learned: ['v = Vmax S / (Km + S), with half-speed at S = Km.', 'Fraction bound = L / (Kd + L), small Kd means tight binding.', 'A Hill exponent above 1 makes a sharp switch.'],
    hints: ['S = Km gives half.', '9 x Km gives 90%.', 'n = 4 is much sharper.'],
    build(ctx) {
      const { h, ns } = ctx; Object.assign(KN, { S: 2, Km: 1, n: 1 })
      const svg = box(ctx, 460, 230, 'max-height:320px'), g = ns('g'), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'kn-tag' }); svg.append(g)
      const frac = (S, Km, n) => Math.pow(S, n) / (Math.pow(Km, n) + Math.pow(S, n)), X = s => 30 + s * 40, Y = v => 200 - v * 170
      const draw = () => { const v = frac(KN.S, KN.Km, KN.n); g.replaceChildren(ns('line', { x1: 30, x2: 440, y1: 200, y2: 200, stroke: DIM }), ns('line', { x1: 30, x2: 440, y1: Y(1), y2: Y(1), stroke: DIM, 'stroke-dasharray': '3 3' }), txt(ns, 34, Y(1) - 4, 'Vmax'), ns('polyline', { fill: 'none', stroke: OR, 'stroke-width': 3, points: Array.from({ length: 103 }, (_, i) => { const s = i / 10; return `${X(s)},${Y(frac(s, KN.Km, KN.n))}` }).join(' ') }), ns('circle', { cx: X(KN.S), cy: Y(v), r: 7, fill: MI }), txt(ns, X(KN.S) - 10, 218, `S = ${KN.S}`))
        tag.textContent = `S = ${KN.S}, Km = ${KN.Km}, n = ${KN.n} | speed = ${(v * 100).toFixed(0)}% of Vmax`
        if (KN.S === KN.Km && KN.n === 1) ctx.mark('half'); if (KN.S === 9 * KN.Km && KN.n === 1) ctx.mark('sat'); if (KN.n >= 4) ctx.mark('hill'); ctx.refresh() }
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), h('div', { class: 'gk-row' }, sl(h, 'Substrate S', 'kn-s', 0, 10, 1, KN.S, v => { KN.S = v; draw() }), sl(h, 'Km (or Kd)', 'kn-km', 1, 5, 1, KN.Km, v => { KN.Km = v; draw() }), sl(h, 'Hill exponent n', 'kn-n', 1, 6, 1, KN.n, v => { KN.n = v; draw() }))), quizBox); draw()
      ctx.quiz(quizBox, [{ q: 'In Michaelis-Menten kinetics, what is the speed when the substrate concentration equals Km?', correct: 0, options: [{ text: 'Half of Vmax', why: 'Yes. That is the definition of Km.' }, { text: 'Vmax', why: 'Vmax is only approached at very high S.' }, { text: 'Zero', why: 'Zero substrate gives zero speed, not S = Km.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'S = Km, put it in the formula.') })
      draw(); ctx.result('idle', 'S = 2, Km = 1', 'Slide the substrate.')
    }
  })

  return M
})()
