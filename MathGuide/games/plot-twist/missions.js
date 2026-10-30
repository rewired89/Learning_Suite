/* PLOT TWIST: math missions for MathGuide. Gossip voice, no em dashes, beginner first. */
const MATH_MISSIONS = (() => {
  const M = []
  const OR = '#ff6b3d', CY = '#35e2ff', AM = '#ffb454', VI = '#a78bfa', MI = '#2ee6a6', DIM = '#4a3128', MUTE = '#b59c92'
  const txt = (ns, x, y, s, a) => { const t = ns('text', { x, y, 'font-size': 11, fill: MUTE, ...(a || {}) }); t.textContent = s; return t }
  const slider = (h, id, min, max, step, val, onIn) => h('input', { type: 'range', min, max, step, value: val, class: 'gk-range', 'data-testid': id, oninput: e => onIn(+e.target.value) })
  const tick = (ctx, ms, fn) => { const iv = setInterval(() => { if (!ctx.el.isConnected) { clearInterval(iv); return } fn() }, ms); return iv }
  const fmt = n => n.toLocaleString('en-US', { maximumFractionDigits: 2 })
  const gcd = (a, b) => (b ? gcd(b, a % b) : a)

  /* 1. ORDER OF OPERATIONS */
  const PUZ = [
    { t: ['3', '+', '4', '×', '2'], why: 'Multiplication goes before addition, so do 4 × 2 first.' },
    { t: ['(', '3', '+', '4', ')', '×', '2'], why: 'Brackets go first, so do the 3 + 4 inside them.' },
    { t: ['2', '+', '3', '^', '2'], why: 'The little ^ means "to the power of", and powers go before adding. 3^2 means 3 × 3.' },
    { t: ['10', '−', '4', '÷', '2'], why: 'Division goes before subtraction, so do 4 ÷ 2 first.' },
  ]
  const nextOp = t => {
    let lo = 0, hi = t.length
    const o = t.lastIndexOf('('); if (o >= 0) { lo = o + 1; hi = t.indexOf(')', o) }
    const idx = (set) => { for (let i = lo; i < hi; i++) if (set.includes(t[i])) return i; return -1 }
    let i = idx(['^']); if (i < 0) i = idx(['×', '÷']); if (i < 0) i = idx(['+', '−']); return i
  }
  const calc = (a, op, b) => (op === '+' ? a + b : op === '−' ? a - b : op === '×' ? a * b : op === '÷' ? a / b : Math.pow(a, b))
  M.push({
    id: 'order', title: 'Do it in the right order', goal: 'Order of operations: brackets, powers, times and divide, then add and subtract.', teaches: 'Order of operations (PEMDAS)',
    job: 'Order up: four little sums. Click the operation that has to happen FIRST, and watch the answer build up.',
    intro: 'Okay so math has a grammar rule, and it is not just left to right. 3 + 4 × 2 is 11, not 14. Why? Because everybody agreed that some operations bind tighter than others.',
    concepts: ['order-of-operations', 'number-types', 'fractions-percent'],
    steps: [
      { id: 'p0', text: 'Solve 3 + 4 × 2', how: 'Click the sign (+ or ×) that must happen first.' },
      { id: 'p1', text: 'Solve (3 + 4) × 2', how: 'The brackets change the story. Click the sign that goes first.' },
      { id: 'p2', text: 'Solve 2 + 3^2', how: '^ means power. Click the sign that goes first.' },
      { id: 'p3', text: 'Solve 10 − 4 ÷ 2', how: 'Click the sign that goes first.' },
    ],
    tea: [
      { title: 'The rule of the road', text: 'Brackets first. Then powers (3^2 means 3 × 3). Then multiply and divide, left to right. Then add and subtract, left to right. People remember it as PEMDAS: Parentheses (brackets), Exponents (powers), Multiply, Divide, Add, Subtract.' },
      { title: 'Why 11 and not 14', text: '3 + 4 × 2: multiply first gives 3 + 8 = 11. If you went left to right you would get 7 × 2 = 14, which is a different answer. Calculators follow the rule, so should you.' },
      { title: 'Brackets override everything', text: '(3 + 4) × 2 is 14 because the brackets force the addition to happen first. Brackets are the "do this first, I said so" tool, and you will use them in every formula from now on.' },
      { title: 'Why this matters later', text: 'Every formula in algebra, physics and code relies on this order. A missing bracket is the number one reason a correct-looking formula gives the wrong answer.' },
    ],
    learned: ['Brackets, then powers, then multiply and divide, then add and subtract.', 'Brackets change the order.', 'Going strictly left to right gives wrong answers.'],
    hints: ['Multiply and divide beat add and subtract.', 'Powers beat everything except brackets.', 'Inside brackets first.'],
    build(ctx) {
      const { h } = ctx
      let pi = 0, tk = PUZ[0].t.slice(), wrongOnce = false
      const box = h('div', { class: 'gk-row', style: 'font:800 34px var(--mono);gap:6px;justify-content:center;min-height:70px' }), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'qlabel' })
      const draw = () => {
        tag.textContent = `Sum ${pi + 1} of 4`
        box.replaceChildren(...tk.map((x, i) => (['+', '−', '×', '÷', '^'].includes(x)
          ? h('button', { class: 'gk-pill', style: 'width:auto;min-width:48px;height:48px;font-size:26px;color:var(--accent)', 'data-testid': 'op-' + i, onclick: () => click(i) }, x)
          : h('span', { style: 'padding:0 4px' }, x))))
      }
      function click(i) {
        const need = nextOp(tk)
        if (i !== need) { ctx.mistake('ord' + pi, `Not yet! ${PUZ[pi].why}`); return }
        const v = calc(parseFloat(tk[i - 1]), tk[i], parseFloat(tk[i + 1])); tk.splice(i - 1, 3, String(v))
        for (let j = 1; j < tk.length - 1; j++) if (tk[j - 1] === '(' && tk[j + 1] === ')') { tk.splice(j - 1, 3, tk[j]); break }
        if (tk.length === 1) {
          ctx.mark('p' + pi); ctx.result('success', `= ${tk[0]}`, PUZ[pi].why); draw()
          if (pi < 3) setTimeout(() => { if (!ctx.el.isConnected) return; pi++; tk = PUZ[pi].t.slice(); draw() }, 900)
        } else { ctx.result('idle', 'Good, keep going', PUZ[pi].why); draw() }
      }
      ctx.el.append(h('div', { class: 'gk-lab' }, tag, box)); draw(); ctx.result('idle', 'Four sums to crack', 'Click the sign that goes first.')
    }
  })

  /* 2. FRACTIONS (PIZZA) */
  M.push({
    id: 'pizza', title: 'Slice the pizza', goal: 'Fractions, decimals and percentages are three ways to say the same thing.', teaches: 'Fractions, equivalent fractions, percent, adding fractions',
    job: 'Order up: cut a pizza into slices, shade some, and watch the fraction, decimal and percent change together.',
    intro: 'A fraction like 3/8 means "3 slices out of 8 equal slices". The bottom number (denominator) is how many slices in total, the top number (numerator) is how many you have.',
    concepts: ['fractions-percent', 'ratios-variation', 'number-types'],
    steps: [
      { id: 'f38', text: 'Make 3/8: cut into 8 slices and shade 3', how: 'Set the slider to 8 slices, then click 3 slices to shade them.' },
      { id: 'equiv', text: 'Show the same amount as 1/2 using a different number of slices', how: 'Try 6 slices and shade 3, or 4 slices and shade 2. Compare the percent.' },
      { id: 'pct', text: 'Make exactly 75%', how: 'Try 4 slices with 3 shaded, or 8 with 6.' },
      { id: 'quiz', text: 'Answer the question', how: 'What is 1/2 + 1/4?' },
    ],
    tea: [
      { title: 'Three costumes, one number', text: '3/8 is the same quantity as 0.375 and as 37.5%. A fraction is a division: 3 ÷ 8 = 0.375. A percent is a fraction out of 100, so 0.375 is 37.5 out of 100. Different costumes, same number.' },
      { title: 'Equivalent fractions', text: '1/2, 2/4, 3/6 and 4/8 all showed 50%. You cut the pizza into smaller slices but shaded the same amount of pizza. To make an equivalent fraction, multiply top and bottom by the same number: 1/2 = (1 × 3)/(2 × 3) = 3/6.' },
      { title: 'Adding needs matching slices', text: '1/2 + 1/4: you can only add slices of the same size. Turn 1/2 into 2/4, then 2/4 + 1/4 = 3/4. Never add the bottoms together, that is the classic beginner mistake (it would give 2/6, which is less than 1/2, impossible).' },
      { title: 'Why this matters later', text: 'Probabilities, percentages in finance, ratios in chemistry and scaling in graphics are all fractions. Getting comfortable now pays off everywhere.' },
    ],
    learned: ['A fraction is parts out of a total, and it is also a division.', 'Equivalent fractions show the same amount with different slice sizes.', 'To add fractions, first match the slice sizes.'],
    hints: ['Numerator is the shaded part, denominator is the total slices.', '3/6 is the same as 1/2.', '3/4 is 75%.'],
    build(ctx) {
      const { h, ns } = ctx
      let n = 8; let sh = new Set()
      const svg = ns('svg', { viewBox: '0 0 220 220', class: 'gk-svg', style: 'max-height:260px' }), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'frac' }), lab = h('span', { class: 'gk-tag' })
      const draw = () => {
        svg.replaceChildren()
        for (let i = 0; i < n; i++) {
          const a0 = i / n * 2 * Math.PI - Math.PI / 2, a1 = (i + 1) / n * 2 * Math.PI - Math.PI / 2, P = a => [110 + 95 * Math.cos(a), 110 + 95 * Math.sin(a)], A = P(a0), B = P(a1)
          const w = ns('path', { d: `M110 110 L${A[0]} ${A[1]} A95 95 0 ${1 / n > .5 ? 1 : 0} 1 ${B[0]} ${B[1]} Z`, fill: sh.has(i) ? OR : '#2a1a14', stroke: '#0a0605', 'stroke-width': 3 }); w.setAttribute('data-testid', 'slice-' + i); w.style.cursor = 'pointer'
          w.addEventListener('click', () => { sh.has(i) ? sh.delete(i) : sh.add(i); draw() }); svg.append(w)
        }
        const k = sh.size, v = k / n
        tag.textContent = `${k}/${n} = ${fmt(v)} = ${fmt(v * 100)}%`; lab.textContent = `${n} slices`
        if (n === 8 && k === 3) { ctx.mark('f38'); ctx.result('success', '3/8 = 0.375 = 37.5%', 'Three slices out of eight equal slices.') }
        if (k > 0 && k * 2 === n && n !== 2) { ctx.mark('equiv'); ctx.result('success', 'That is exactly half', `${k}/${n} is the same amount as 1/2. Different slices, same pizza.`) }
        if (k > 0 && Math.abs(v - .75) < 1e-9) { ctx.mark('pct'); ctx.result('success', '75%', `${k}/${n} is three quarters of the pizza.`) }
        ctx.refresh()
      }
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, h('div', { style: 'display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:14px;align-items:center' }, svg, h('div', {}, h('div', { class: 'gk-row' }, tag), h('div', { class: 'gk-row' }, lab), h('div', { class: 'gk-tag' }, 'Number of slices'), slider(h, 'slices', 2, 12, 1, n, v => { n = v; sh = new Set(); draw() })))), quizBox)
      ctx.quiz(quizBox, [{ q: 'What is 1/2 + 1/4?', correct: 1, options: [
        { text: '2/6', why: 'That is the classic mistake of adding the tops and the bottoms. It is smaller than 1/2, so it cannot be right.' },
        { text: '3/4', why: 'Yes. 1/2 is 2/4, and 2/4 + 1/4 = 3/4.' },
        { text: '2/4', why: 'That is just 1/2. You forgot to add the quarter.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Match the slice sizes first, then add.') })
      draw(); ctx.result('idle', 'An uncut pizza', 'Set the slices, then click wedges to shade them.')
    }
  })

  /* 3. BALANCE (algebra) */
  const EQ = [{ a: 1, b: 3, c: 8 }, { a: 2, b: 0, c: 14 }, { a: 2, b: 3, c: 11 }]
  M.push({
    id: 'balance', title: 'Solve for x', goal: 'Algebra: treat an equation like a balanced scale.', teaches: 'Variables, equations, inverse operations, keeping balance',
    job: 'Order up: three equations. Your job is to find x by doing the same thing to BOTH sides. Then break it on purpose.',
    intro: 'x is just a mystery number. An equation like x + 3 = 8 is a balanced scale: whatever you do to one side, you must do to the other, or it tips. Your goal is to get x alone.',
    concepts: ['solving-equations', 'number-types', 'order-of-operations'],
    steps: [
      { id: 'e0', text: 'Solve x + 3 = 8', how: 'Press "Subtract 3 from BOTH sides".' },
      { id: 'e1', text: 'Solve 2x = 14', how: 'Press "Divide BOTH sides by 2". (2x means 2 times x.)' },
      { id: 'e2', text: 'Solve 2x + 3 = 11', how: 'Two moves: first take away the 3, then divide by 2.' },
      { id: 'tip', text: 'Break it: do an operation to ONE side only', how: 'Press the "only on the left" button and watch the scale tip. Then press Undo.' },
    ],
    tea: [
      { title: 'The scale rule', text: 'An equation says "this side equals that side". If you add or subtract or multiply or divide only one side, they are no longer equal, and the scale tips. To keep it true, do the exact same thing to both sides.' },
      { title: 'Undo with the opposite', text: 'To get x alone you undo what was done to it, with the opposite operation. x + 3 was undone by subtracting 3. 2x (2 times x) was undone by dividing by 2. Plus and minus are opposites, and so are times and divide.' },
      { title: 'Undo in reverse order', text: 'In 2x + 3 = 11 the 3 was added last, so you take it away first. Then the 2x is left and you divide by 2. Like unwrapping a present: take off the outer layer first.' },
      { title: 'Check your answer', text: 'You can always check: put x = 4 back into 2x + 3. 2 × 4 + 3 = 11. It matches, so x = 4 is right. This is your free safety net.' },
    ],
    learned: ['An equation is a balanced scale: do the same thing to both sides.', 'Undo operations with their opposites.', 'Undo in reverse order, and check by plugging x back in.'],
    hints: ['Remove the number added to x first.', 'Then remove the number multiplying x.', 'The tip button breaks the balance on purpose.'],
    build(ctx) {
      const { h, ns } = ctx
      let pi = 0, e = { ...EQ[0] }, tilt = 0, undo = null
      const svg = ns('svg', { viewBox: '0 0 440 190', class: 'gk-svg', style: 'max-height:240px' }), eqEl = h('div', { class: 'gk-big', style: 'text-align:center', 'data-testid': 'eq' }), row = h('div', { class: 'gk-row' })
      const show = () => `${e.a === 1 ? '' : e.a}x${e.b ? ' + ' + e.b : ''} = ${fmt(e.c)}`
      const draw = () => {
        eqEl.textContent = (e.a === 1 && e.b === 0) ? `x = ${fmt(e.c)}` : show()
        svg.replaceChildren(ns('polygon', { points: '220,170 195,185 245,185', fill: '#5a3a2a' }), ns('line', { x1: 220, y1: 170, x2: 220, y2: 110, stroke: '#5a3a2a', 'stroke-width': 5 }))
        const g = ns('g', { transform: `rotate(${tilt} 220 110)` }); g.style.transition = 'transform .4s'
        g.append(ns('line', { x1: 90, y1: 110, x2: 350, y2: 110, stroke: AM, 'stroke-width': 6, 'stroke-linecap': 'round' }), ns('rect', { x: 55, y: 120, width: 90, height: 26, rx: 6, fill: OR }), txt(ns, 100, 138, (e.a === 1 ? '' : e.a) + 'x' + (e.b ? ' + ' + e.b : ''), { 'text-anchor': 'middle', fill: '#1a0a04', 'font-size': 13, 'font-weight': 800 }), ns('rect', { x: 295, y: 120, width: 90, height: 26, rx: 6, fill: CY }), txt(ns, 340, 138, fmt(e.c), { 'text-anchor': 'middle', fill: '#04101f', 'font-size': 13, 'font-weight': 800 }))
        svg.append(g)
        row.replaceChildren(
          e.b ? h('button', { class: 'gk-btn', 'data-testid': 'sub', onclick: () => { if (tilt) return; e.c -= e.b; const b = e.b; e.b = 0; ctx.result('idle', `Subtracted ${b} from both sides`, 'Still balanced. The scale stays level.'); done(); draw() } }, `Subtract ${e.b} from BOTH sides`) : null,
          e.a > 1 ? h('button', { class: 'gk-btn', 'data-testid': 'div', onclick: () => { if (tilt) return; e.c = e.c / e.a; const a = e.a; e.a = 1; ctx.result('idle', `Divided both sides by ${a}`, 'Still balanced.'); done(); draw() } }, `Divide BOTH sides by ${e.a}`) : null,
          e.b ? h('button', { class: 'gk-btn ghost', 'data-testid': 'one', onclick: () => { if (tilt) return; undo = { ...e }; e.c = e.c; e.b = 0; tilt = -14; ctx.mark('tip'); ctx.mistake('onesided', 'Whoa, the scale tipped! You removed the 3 from the left side only, so the two sides are no longer equal. Press Undo.', 'sass'); draw() } }, `Subtract ${e.b} only on the left`) : null,
          tilt ? h('button', { class: 'gk-btn', 'data-testid': 'undo', onclick: () => { e = { ...undo }; tilt = 0; draw() } }, 'Undo') : null)
        ctx.refresh()
      }
      function done() {
        if (e.a === 1 && e.b === 0) {
          ctx.mark('e' + pi); ctx.result('success', `x = ${fmt(e.c)}`, `Check it: put ${fmt(e.c)} back in for x and the left side equals the right side.`)
          if (pi < 2) setTimeout(() => { if (!ctx.el.isConnected) return; pi++; e = { ...EQ[pi] }; tilt = 0; draw() }, 1000)
        }
      }
      ctx.el.append(h('div', { class: 'gk-lab' }, eqEl, svg, row)); draw(); ctx.result('idle', 'A balanced equation', 'Keep both sides equal.')
    }
  })

  /* 4. LINES */
  M.push({
    id: 'line', title: 'Draw a line', goal: 'Graphs of lines: y = m x + b, slope and intercept.', teaches: 'Linear functions, slope, intercept, graphs',
    job: 'Order up: make a line pass through two gold points by tuning its slope and its starting height.',
    intro: 'A graph is just a picture of an equation. The line y = m x + b has two dials: the slope m (how steep) and the intercept b (where it crosses the vertical axis). Turn them and watch.',
    concepts: ['linear-functions', 'what-is-function', 'transformations-inverse'],
    steps: [
      { id: 'slope', text: 'Set the slope to 2 (up 2 for every 1 across)', how: 'Slide "slope" to 2.' },
      { id: 'neg', text: 'Make a line that goes DOWN to the right', how: 'Slide the slope below zero.' },
      { id: 'hit', text: 'Make the line pass through both gold points (0, 1) and (2, 5)', how: 'Think: it starts at height 1 (the intercept), and rises 4 across 2, so the slope is 2.' },
      { id: 'quiz', text: 'Answer the question', how: 'One question about the intercept.' },
    ],
    tea: [
      { title: 'Slope is steepness', text: 'Slope is rise over run: how far up for each step across. Slope 2 means up 2 for every 1 to the right. Slope 0 is flat. A negative slope goes downhill. The bigger the number, the steeper the line.' },
      { title: 'Intercept is the starting height', text: 'The intercept b is where the line crosses the vertical (y) axis, at x = 0. In y = 2x + 1, when x is 0, y is 1. That is where the line begins.' },
      { title: 'Two points pin down a line', text: 'Your gold points were (0, 1) and (2, 5). From 1 to 5 is up 4 over 2 across, so slope = 4 ÷ 2 = 2, and the line starts at 1: y = 2x + 1. Any two points give exactly one straight line.' },
      { title: 'Why this matters later', text: 'Lines model anything that changes at a steady rate: a taxi fare (starting fee plus per-km price), a phone plan, a falling temperature. Learn y = m x + b and you can predict them all.' },
    ],
    learned: ['Slope m is rise over run, intercept b is the starting height.', 'Negative slope goes down to the right.', 'Two points determine a straight line.'],
    hints: ['Intercept first: it should start at height 1.', 'Slope is rise over run.', 'The answer is y = 2x + 1.'],
    build(ctx) {
      const { h, ns } = ctx
      let m = 1, b = 0
      const svg = ns('svg', { viewBox: '0 0 360 320', class: 'gk-svg', style: 'max-height:320px' }), line = ns('line', { stroke: OR, 'stroke-width': 3 }), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'eqn' })
      const X = x => 180 + x * 30, Y = y => 260 - y * 30
      for (let i = -6; i <= 6; i++) svg.append(ns('line', { x1: X(i), x2: X(i), y1: 20, y2: 300, stroke: i ? '#241611' : '#7a5a4a' }), ns('line', { x1: 0, x2: 360, y1: Y(i + 2), y2: Y(i + 2), stroke: i + 2 ? '#241611' : '#7a5a4a' }))
      svg.append(txt(ns, 186, 16, 'y'), txt(ns, 346, Y(0) - 6, 'x'), line); for (const [px, py] of [[0, 1], [2, 5]]) svg.append(ns('circle', { cx: X(px), cy: Y(py), r: 7, fill: AM, stroke: '#fff' }), txt(ns, X(px) + 10, Y(py) - 8, `(${px}, ${py})`, { fill: AM }))
      const draw = () => {
        line.setAttribute('x1', X(-6)); line.setAttribute('y1', Y(m * -6 + b)); line.setAttribute('x2', X(6)); line.setAttribute('y2', Y(m * 6 + b))
        tag.textContent = `y = ${m} x ${b < 0 ? '- ' + Math.abs(b) : '+ ' + b}`; ctx.refresh()
      }
      const check = () => {
        if (m === 2) ctx.mark('slope'); if (m < 0) ctx.mark('neg')
        if (m === 2 && b === 1) { ctx.mark('hit'); ctx.result('success', 'Through both points', 'y = 2x + 1: starts at 1 and climbs 2 for every 1 across.') }
        else ctx.result('idle', `Slope ${m}, intercept ${b}`, m > 0 ? 'The line climbs to the right.' : m < 0 ? 'The line falls to the right.' : 'A flat line.')
      }
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), h('div', { class: 'gk-row' }, h('div', { style: 'flex:1;min-width:180px' }, h('div', { class: 'gk-tag' }, 'Slope m'), slider(h, 'slope', -3, 3, .5, m, v => { m = v; draw(); check() })), h('div', { style: 'flex:1;min-width:180px' }, h('div', { class: 'gk-tag' }, 'Intercept b'), slider(h, 'icpt', -3, 5, 1, b, v => { b = v; draw(); check() })))), quizBox)
      ctx.quiz(quizBox, [{ q: 'In y = 2x + 3, what does the 3 tell you?', correct: 0, options: [
        { text: 'The line crosses the y axis at 3', why: 'Yes. When x is 0, y = 3. That is the intercept.' },
        { text: 'The line goes up 3 for each step across', why: 'That would be the slope. Here the slope is the 2.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Put x = 0 into the equation and see what y is.') })
      draw(); ctx.result('idle', 'y = 1x + 0', 'Move the sliders to change the line.')
    }
  })

  /* 5. PARABOLA */
  M.push({
    id: 'parab', title: 'Throw a curve', goal: 'Quadratics: parabolas, roots and the peak.', teaches: 'Quadratic functions, parabolas, roots, vertex',
    job: 'Order up: shape the curve y = a x² + c. Make it a frown, land it on x = -2 and x = 2, then lift its peak to 9.',
    intro: 'Square the x (x times x) and the straight line bends into a curve called a parabola. It looks like a ball flying through the air, a bridge arch or a satellite dish.',
    concepts: ['parabolas', 'quadratics-factoring', 'roots-and-factors'],
    steps: [
      { id: 'frown', text: 'Make the curve open downward (a frown)', how: 'Slide "a" below zero.' },
      { id: 'roots', text: 'Make the curve cross the x axis at x = -2 and x = 2', how: 'Try a = -1 and c = 4. The crossings are called roots.' },
      { id: 'peak', text: 'Lift the peak to height 9', how: 'Keep a negative and set c to 9.' },
      { id: 'quiz', text: 'Answer the question', how: 'One question about the ball.' },
    ],
    tea: [
      { title: 'The dial a', text: 'In y = a x² + c, the number a decides the direction. Positive a makes a smile (opens up), negative a makes a frown (opens down). A bigger number makes the curve narrower.' },
      { title: 'The dial c lifts it', text: 'c is the height of the peak or the bottom point, called the vertex, because at x = 0 the x² term vanishes and y = c. It slides the whole curve up and down.' },
      { title: 'Roots are where it hits zero', text: 'The places where the curve crosses the x axis (y = 0) are the roots. For y = -x² + 4, solve 0 = -x² + 4, so x² = 4, so x = 2 or x = -2. Two answers, because both +2 and -2 give 4 when squared.' },
      { title: 'Why this matters later', text: 'If you throw a ball, its height over time is a parabola, and the roots tell you when it lands. The same math finds break-even points in business and the best price to maximize profit.' },
    ],
    learned: ['The sign of a decides if the curve opens up or down.', 'c is the height of the vertex when the curve is centered.', 'Roots are where the curve crosses y = 0.'],
    hints: ['a negative gives a frown.', 'Roots at plus and minus 2 means x squared equals 4.', 'The peak height is c.'],
    build(ctx) {
      const { h, ns } = ctx
      let a = 1, c = 0
      const svg = ns('svg', { viewBox: '0 0 360 300', class: 'gk-svg', style: 'max-height:320px' }), curve = ns('polyline', { fill: 'none', stroke: OR, 'stroke-width': 3 }), dots = ns('g'), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'parab' })
      const X = x => 180 + x * 30, Y = y => 250 - y * 20
      for (let i = -6; i <= 6; i++) svg.append(ns('line', { x1: X(i), x2: X(i), y1: 10, y2: 290, stroke: i ? '#241611' : '#7a5a4a' }))
      for (let i = -3; i <= 12; i++) svg.append(ns('line', { x1: 0, x2: 360, y1: Y(i), y2: Y(i), stroke: i ? '#241611' : '#7a5a4a' }))
      svg.append(curve, dots)
      const draw = () => {
        curve.setAttribute('points', Array.from({ length: 121 }, (_, i) => { const x = -6 + i * .1; return `${X(x)},${Y(a * x * x + c)}` }).join(' '))
        dots.replaceChildren(ns('circle', { cx: X(0), cy: Y(c), r: 6, fill: AM }), txt(ns, X(0) + 10, Y(c) - 8, `vertex (0, ${c})`, { fill: AM }))
        const r = a !== 0 ? -c / a : NaN; let rootTxt = 'no roots'
        if (r > 0) { const s = Math.sqrt(r); rootTxt = `roots at x = -${fmt(s)} and ${fmt(s)}`; [-s, s].forEach(x => dots.append(ns('circle', { cx: X(x), cy: Y(0), r: 6, fill: CY }))) } else if (r === 0) rootTxt = 'touches x axis at 0'
        tag.textContent = `y = ${a} x² ${c < 0 ? '- ' + Math.abs(c) : '+ ' + c}   |   ${rootTxt}`
        if (a < 0) ctx.mark('frown')
        if (a !== 0 && Math.abs(-c / a - 4) < 1e-9) { ctx.mark('roots'); ctx.result('success', 'Roots at -2 and 2', 'The curve crosses y = 0 exactly at the places where x squared equals 4.') }
        if (a < 0 && c === 9) { ctx.mark('peak'); ctx.result('success', 'Peak at 9', 'The top of the arch is at height c = 9.') }
        ctx.refresh()
      }
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), h('div', { class: 'gk-row' }, h('div', { style: 'flex:1;min-width:180px' }, h('div', { class: 'gk-tag' }, 'a (direction and width)'), slider(h, 'qa', -2, 2, .5, a, v => { a = v; draw() })), h('div', { style: 'flex:1;min-width:180px' }, h('div', { class: 'gk-tag' }, 'c (height)'), slider(h, 'qc', -4, 9, 1, c, v => { c = v; draw() })))), quizBox)
      ctx.quiz(quizBox, [{ q: 'A ball follows y = -x² + 4 (height in meters). At what positive x does it hit the ground (y = 0)?', correct: 1, options: [
        { text: 'x = 4', why: 'That is the starting height. At x = 4 the height would be -12, deep underground.' },
        { text: 'x = 2', why: 'Yes. 0 = -x² + 4 means x² = 4, so x = 2.' },
        { text: 'x = 0', why: 'At x = 0 the ball is at its highest point, 4.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Set y to 0 and solve for x.') })
      draw(); ctx.result('idle', 'y = 1 x² + 0', 'Move the sliders.')
    }
  })

  /* 6. GROWTH */
  M.push({
    id: 'growth', title: 'The doubling trap', goal: 'Exponential growth vs steady growth.', teaches: 'Exponential growth, doubling, compound growth, linear vs exponential',
    job: 'Order up: two offers. A) $10 a day. B) One penny that doubles every day. Slide through the days and decide who wins.',
    intro: 'Most people say "obviously take the $10 a day". Let us run the numbers. Doubling is the sneakiest idea in math.',
    concepts: ['growth-decay', 'exponent-rules', 'logarithms'],
    steps: [
      { id: 'early', text: 'Slide to day 7 and look at both offers', how: 'Drag the day slider to 7. Offer B will look pathetic.' },
      { id: 'cross', text: 'Find the day when the penny finally beats $10 a day', how: 'Slide forward to day 14 and watch.' },
      { id: 'wow', text: 'Slide to day 30 and read offer B', how: 'Drag all the way to the right.' },
      { id: 'quiz', text: 'Answer the question', how: 'One question about ten doublings.' },
    ],
    tea: [
      { title: 'Linear is steady, exponential explodes', text: 'Offer A adds the same amount every day (steady growth, a straight line). Offer B multiplies by 2 every day, and each day\'s growth is bigger than the last, because you are doubling an ever larger amount. This is exponential growth.' },
      { title: 'Early on, doubling looks weak', text: 'On day 7, A had $70 and B only $1.28. The penny barely moved. That is the trap: exponential growth looks boring, then it overtakes everything. It crossed at about day 14 and then left A in the dust.' },
      { title: 'Day 30: over ten million dollars', text: 'A penny doubled 30 times is about $10.7 million. Ten doublings is about a thousand times bigger (2^10 = 1,024), and 30 doublings is a billion times bigger than the start. Our brains are bad at feeling this.' },
      { title: 'Where this shows up', text: 'Bacteria, viruses, compound interest, social media spread, and Moore\'s law are all exponential. It also works backwards: radioactive decay and drug half-lives are halving instead of doubling.' },
    ],
    learned: ['Steady growth adds, exponential growth multiplies.', 'Exponential growth starts slow and then explodes.', 'Ten doublings is about a thousand times.'],
    hints: ['Offer B is 0.01 x 2^day dollars.', 'It crosses at day 14.', '2^10 is 1,024.'],
    build(ctx) {
      const { h, ns } = ctx
      let d = 0
      const svg = ns('svg', { viewBox: '0 0 440 190', class: 'gk-svg' }), la = ns('polyline', { fill: 'none', stroke: CY, 'stroke-width': 3 }), lb = ns('polyline', { fill: 'none', stroke: OR, 'stroke-width': 3 }), tag = h('div', { class: 'gk-big', 'data-testid': 'offers' })
      svg.append(ns('line', { x1: 20, x2: 20, y1: 10, y2: 175, stroke: DIM }), ns('line', { x1: 20, x2: 430, y1: 175, y2: 175, stroke: DIM }), la, lb, txt(ns, 30, 20, 'blue: A ($10 a day)', { fill: CY }), txt(ns, 30, 34, 'orange: B (penny, doubling)', { fill: OR }))
      const A = x => 10 * x, B = x => .01 * 2 ** x
      const draw = () => {
        const mx = Math.max(A(d), B(d), 1), pts = f => Array.from({ length: d + 1 }, (_, i) => `${20 + i / Math.max(1, d) * 400},${175 - f(i) / mx * 160}`).join(' ')
        la.setAttribute('points', pts(A)); lb.setAttribute('points', pts(B))
        tag.textContent = `Day ${d}:  A = $${fmt(A(d))}   |   B = $${fmt(B(d))}`
        if (d === 7) ctx.mark('early'); if (d >= 14 && B(d) > A(d)) { ctx.mark('cross') } if (d === 30) ctx.mark('wow')
        ctx.result(B(d) > A(d) ? 'success' : 'idle', B(d) > A(d) ? 'B is ahead!' : 'A is ahead', B(d) > A(d) ? `The doubling penny passed the steady offer. Day 30 would be $${fmt(B(30))}.` : `The steady offer leads by $${fmt(A(d) - B(d))}. Be patient.`); ctx.refresh()
      }
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, tag, h('div', { class: 'gk-row' }, h('div', { style: 'flex:1' }, h('div', { class: 'gk-tag' }, 'Day'), slider(h, 'day', 0, 30, 1, d, v => { d = v; draw() })))), quizBox)
      ctx.quiz(quizBox, [{ q: 'Something doubles 10 times. About how much bigger is it than at the start?', correct: 1, options: [
        { text: 'About 20 times', why: 'That adds 2 ten times. Doubling multiplies: 2 × 2 × 2 ... ten times.' },
        { text: 'About 1,000 times', why: 'Yes. 2^10 = 1,024. That is the handy rule: ten doublings is about a thousand times.' },
        { text: 'About 100 times', why: 'Close, but a bit low. Ten doublings is 1,024.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Multiply 2 by itself ten times.') })
      draw(); ctx.result('idle', 'Day 0', 'Drag the day slider.')
    }
  })

  /* 7. LOGS */
  M.push({
    id: 'logs', title: 'Count the zeros', goal: 'Logarithms: how many times do you multiply by 10?', teaches: 'Exponents, powers of ten, logarithms, log scales (pH)',
    job: 'Order up: build powers of ten, read off their logarithm, and then use a log scale on the pH of lemon juice vs water.',
    intro: 'A logarithm answers a very simple question: how many times do you multiply by 10 to get this number? That is all. It squeezes huge ranges onto a small scale.',
    concepts: ['logarithms', 'log-scales', 'exponent-rules'],
    steps: [
      { id: 'k3', text: 'Build 1,000', how: () => `Press + until the number has 3 zeros. Now: 10^${LG.k}.` },
      { id: 'k6', text: 'Build 1,000,000 (a million)', how: 'Keep pressing + until you reach 10^6.' },
      { id: 'ph', text: 'Compare lemon juice (pH 2) to water (pH 7)', how: 'Press the "Compare" button.' },
      { id: 'quiz', text: 'Answer the question', how: 'One question about log of 100.' },
    ],
    tea: [
      { title: 'Powers of ten', text: '10^3 means 10 × 10 × 10 = 1,000. The little raised number (the exponent) counts the zeros. The logarithm (base 10) is the reverse: log of 1,000 is 3, because you multiply by 10 three times to get there.' },
      { title: 'Why bother', text: 'Some things span huge ranges: earthquakes, sound, acidity, stock growth. On a normal scale the small ones vanish. On a log scale each step is a ×10, so everything fits on one page.' },
      { title: 'pH is a log scale', text: 'pH 2 and pH 7 differ by 5 steps, so lemon juice is 10^5 = 100,000 times more acidic (more H+ ions) than pure water. Each pH step is a tenfold change, so a difference of 1 pH is NOT small. This is the same pH from the chemistry game.' },
      { title: 'Rules worth knowing', text: 'log(100) = 2, log(10) = 1, log(1) = 0. And log of a product is the sum of logs: log(100 × 1000) = 2 + 3 = 5. Multiplying becomes adding, which is why slide rules and decibels work.' },
    ],
    learned: ['The log (base 10) counts how many times you multiply by 10.', 'A log scale turns multiplying into adding.', 'Each pH step is a tenfold change.'],
    hints: ['10^3 = 1,000.', 'A million has 6 zeros.', 'pH 2 vs 7 is 5 steps of ten.'],
    build(ctx) {
      const { h } = ctx
      LG.k = 0
      const big = h('div', { class: 'gk-big', style: 'text-align:center;word-break:break-all', 'data-testid': 'num' }), line = h('div', { class: 'gk-row', style: 'justify-content:center' }), bar = h('div', { class: 'gk-progress', style: 'flex:none;width:100%;height:14px;margin:8px 0' }, h('i'))
      const draw = () => {
        const v = 10 ** LG.k; big.textContent = fmt(v); line.replaceChildren(h('span', { class: 'gk-tag hot' }, `10^${LG.k} = ${fmt(v)}`), h('span', { class: 'gk-tag' }, `log10(${fmt(v)}) = ${LG.k}`), h('span', { class: 'gk-tag' }, `${LG.k} zero${LG.k === 1 ? '' : 's'}`))
        bar.firstChild.style.width = (LG.k / 9 * 100) + '%'; if (LG.k === 3) ctx.mark('k3'); if (LG.k === 6) ctx.mark('k6'); ctx.refresh()
      }
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, big, line, bar, h('div', { class: 'gk-row' }, h('button', { class: 'gk-btn', 'data-testid': 'kplus', onclick: () => { LG.k = Math.min(9, LG.k + 1); draw() } }, '+ one zero (x10)'), h('button', { class: 'gk-btn ghost', 'data-testid': 'kminus', onclick: () => { LG.k = Math.max(0, LG.k - 1); draw() } }, '- one zero (÷10)'), h('button', { class: 'gk-btn ghost', 'data-testid': 'cmp', onclick: () => { ctx.mark('ph'); ctx.result('success', 'Lemon juice is 100,000 times more acidic', 'pH 2 vs pH 7 is 5 steps, and each step is a factor of 10: 10 × 10 × 10 × 10 × 10 = 100,000.') } }, 'Compare lemon juice (pH 2) to water (pH 7)'))), quizBox)
      ctx.quiz(quizBox, [{ q: 'What is log10(100)?', correct: 1, options: [
        { text: '10', why: 'That would be log of 10 billion. Count the zeros in 100.' },
        { text: '2', why: 'Yes. 100 is 10 × 10, two tens, so the log is 2.' },
        { text: '100', why: 'The log is the count of tens, not the number itself.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Count how many times you multiply 10 to get 100.') })
      draw(); ctx.result('idle', '10^0 = 1', 'Press + to add a zero.')
    }
  })
  var LG = { k: 0 }

  /* 8. DICE */
  const DC = { two: false, rolls: [], tot1: 0, tot2: 0, c1: Array(7).fill(0), c2: Array(13).fill(0) }
  M.push({
    id: 'dice', title: 'Roll the dice', goal: 'Probability: chance, long-run frequencies and the law of large numbers.', teaches: 'Probability, random experiments, law of large numbers, sums of two dice',
    job: 'Order up: roll dice many, many times, and watch randomness turn into a pattern.',
    intro: 'Probability is a number between 0 (never happens) and 1 (always happens) that says how likely something is. For a fair die, each face has a probability of 1/6, about 16.7%.',
    concepts: ['probability-basics', 'counting-permutations', 'expected-binomial'],
    steps: [
      { id: 'few', text: 'Roll one die 10 times and see how lumpy it is', how: 'Press "Roll 10".' },
      { id: 'many', text: 'Roll one die at least 600 times in total', how: () => `Press "Roll 100" a few times. Total so far: ${DC.tot1}.` },
      { id: 'two', text: 'Switch to TWO dice and roll at least 300 times', how: () => `Press "Two dice", then "Roll 100". Rolls so far: ${DC.tot2}.` },
      { id: 'quiz', text: 'Answer the question', how: 'What is the chance of two sixes?' },
    ],
    tea: [
      { title: 'Short runs are messy', text: 'After 10 rolls the bars looked random and lopsided, maybe no 4s at all. That does not mean the die is broken. A small sample is noisy.' },
      { title: 'Long runs smooth out', text: 'After hundreds of rolls each face got close to 16.7%. This is the law of large numbers: the more you repeat, the closer the percentages get to the true probability. Casinos rely on it, and so do insurance companies.' },
      { title: 'Seven is the king', text: 'With two dice, the sum 7 showed up most. There are 6 ways to make 7 (1+6, 2+5, 3+4, 4+3, 5+2, 6+1) out of 36 total combinations, so the chance is 6/36 = 1/6. A 2 can only happen one way (1+1), so it is 1/36.' },
      { title: 'Multiplying chances', text: 'Chance of two sixes: 1/6 × 1/6 = 1/36. When two events are independent, you multiply their probabilities. Counting the ways is how all of probability starts.' },
    ],
    learned: ['Probability is a number from 0 to 1.', 'Small samples are noisy, large ones settle near the true probability.', 'Independent chances multiply.'],
    hints: ['Roll 100 six times for the 600.', 'The two-dice sum 7 has six ways to happen.', '1/6 x 1/6.'],
    build(ctx) {
      const { h, ns } = ctx
      Object.assign(DC, { two: false, tot1: 0, tot2: 0, c1: Array(7).fill(0), c2: Array(13).fill(0) })
      const svg = ns('svg', { viewBox: '0 0 460 200', class: 'gk-svg' }), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'dtag' })
      const draw = () => {
        svg.replaceChildren(); const faces = DC.two ? [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] : [1, 2, 3, 4, 5, 6], c = DC.two ? DC.c2 : DC.c1, tot = DC.two ? DC.tot2 : DC.tot1, w = 400 / faces.length
        const exp = f => (DC.two ? (6 - Math.abs(f - 7)) / 36 : 1 / 6)
        faces.forEach((f, i) => { const hgt = tot ? c[f] / tot * 300 : 0, x = 30 + i * w; svg.append(ns('rect', { x: x + 4, y: 175 - hgt, width: w - 8, height: hgt, fill: OR, rx: 3 }), ns('line', { x1: x, x2: x + w, y1: 175 - exp(f) * 300, y2: 175 - exp(f) * 300, stroke: CY, 'stroke-width': 2, 'stroke-dasharray': '4 3' }), txt(ns, x + w / 2, 192, f, { 'text-anchor': 'middle' }), txt(ns, x + w / 2, 170 - hgt, tot ? Math.round(c[f] / tot * 100) + '%' : '', { 'text-anchor': 'middle', 'font-size': 9 })) })
        svg.append(txt(ns, 30, 14, 'orange bars: your results   |   cyan dashes: what the math predicts', { fill: CY })); tag.textContent = `${DC.two ? 'Two dice' : 'One die'}: ${tot} rolls`
        if (!DC.two && DC.tot1 >= 10) ctx.mark('few'); if (!DC.two && DC.tot1 >= 600) ctx.mark('many'); if (DC.tot2 >= 300) ctx.mark('two'); ctx.refresh()
      }
      const roll = n => () => { for (let i = 0; i < n; i++) { if (DC.two) { const s = 2 + Math.floor(Math.random() * 6) + Math.floor(Math.random() * 6); DC.c2[s]++; DC.tot2++ } else { DC.c1[1 + Math.floor(Math.random() * 6)]++; DC.tot1++ } } draw(); ctx.result('idle', `${DC.two ? DC.tot2 : DC.tot1} rolls`, (DC.two ? DC.tot2 : DC.tot1) < 100 ? 'Small sample: bars are lumpy.' : 'See how the bars hug the dashed lines now?') }
      const sw = h('button', { class: 'gk-btn ghost', 'data-testid': 'two', onclick: () => { DC.two = !DC.two; sw.textContent = DC.two ? 'One die' : 'Two dice'; draw() } }, 'Two dice')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), h('div', { class: 'gk-row' }, h('button', { class: 'gk-btn', 'data-testid': 'roll10', onclick: roll(10) }, 'Roll 10'), h('button', { class: 'gk-btn', 'data-testid': 'roll100', onclick: roll(100) }, 'Roll 100'), sw)), quizBox)
      ctx.quiz(quizBox, [{ q: 'What is the probability of rolling two sixes with two fair dice?', correct: 2, options: [
        { text: '1/6', why: 'That is the chance for one six. You need both dice to be six.' },
        { text: '2/6', why: 'Adding is the common mistake. For "and" with independent events, you multiply.' },
        { text: '1/36', why: 'Yes. 1/6 × 1/6 = 1/36, about 2.8%.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Both must happen, so multiply the chances.') })
      draw(); ctx.result('idle', 'A fair die', 'Press Roll 10.')
    }
  })

  /* 9. STATS */
  const ST = { vals: [4, 5, 5, 6, 7], ceo: false, shown: false }
  M.push({
    id: 'stats', title: 'The CEO walks in', goal: 'Mean vs median, and how outliers fool the average.', teaches: 'Mean, median, outliers, summary statistics',
    job: 'Order up: five employees, their monthly pay, then the CEO joins the party and the numbers start lying.',
    intro: 'The mean (average) is the total divided by how many there are. The median is the middle value when you line everyone up in order. They sound alike, but they react very differently to extreme values.',
    concepts: ['center-spread', 'normal-distribution', 'sampling-confidence'],
    steps: [
      { id: 'calc', text: 'Show the mean and the median of the five salaries', how: 'Press "Show mean and median".' },
      { id: 'ceo', text: 'Add the CEO (pays $100k a month) and compare', how: 'Press "Add the CEO". Watch the mean and the median.' },
      { id: 'quiz', text: 'Answer the question', how: 'Which number describes a typical employee?' },
    ],
    tea: [
      { title: 'How each one is calculated', text: 'Mean = add everything up, divide by the count: (4 + 5 + 5 + 6 + 7) / 5 = 5.4. Median = line them up and take the middle: 4, 5, 5, 6, 7, the middle is 5. They were close, as they usually are when the data is tidy.' },
      { title: 'An outlier changes everything', text: 'An outlier is a value far from the rest. When the CEO joined, the mean jumped from 5.4 to about 21.2, higher than everyone except the CEO. The median only moved from 5 to 5.5. The middle does not care how extreme the extreme is.' },
      { title: 'Which one to trust', text: 'For lopsided data like salaries, house prices or website load times, the median describes a typical case better. The mean is great for tidy, symmetric data. When someone quotes an "average salary", ask which average.' },
      { title: 'Where this goes next', text: 'Next stop in the course is spread (how scattered the data is) and the normal distribution, the bell curve where mean and median happen to coincide.' },
    ],
    learned: ['Mean is the total divided by the count, median is the middle value.', 'Outliers drag the mean but barely move the median.', 'For skewed data, the median is the better typical value.'],
    hints: ['Sort the numbers and take the middle one.', 'The CEO makes the mean jump to about 21.', 'The median is the sturdy one.'],
    build(ctx) {
      const { h, ns } = ctx
      ST.vals = [4, 5, 5, 6, 7]; ST.ceo = false; ST.shown = false
      const svg = ns('svg', { viewBox: '0 0 460 140', class: 'gk-svg' }), res = h('div', { class: 'gk-row' }), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'stat' })
      const vals = () => (ST.ceo ? [...ST.vals, 100] : ST.vals).slice().sort((a, b) => a - b)
      const mean = () => vals().reduce((a, b) => a + b, 0) / vals().length, med = () => { const v = vals(), m = v.length >> 1; return v.length % 2 ? v[m] : (v[m - 1] + v[m]) / 2 }
      const draw = () => {
        svg.replaceChildren(ns('line', { x1: 20, x2: 440, y1: 100, y2: 100, stroke: DIM })); const X = v => 20 + v / 105 * 420
        for (let t = 0; t <= 100; t += 20) svg.append(txt(ns, X(t), 118, '$' + t + 'k', { 'text-anchor': 'middle', 'font-size': 9 }))
        vals().forEach((v, i) => svg.append(ns('circle', { cx: X(v), cy: 85 - (vals().slice(0, i).filter(x => x === v).length) * 14, r: 6, fill: v >= 100 ? AM : OR })))
        if (ST.shown) svg.append(ns('line', { x1: X(mean()), x2: X(mean()), y1: 20, y2: 100, stroke: CY, 'stroke-width': 3 }), txt(ns, X(mean()), 14, `mean ${fmt(mean())}`, { fill: CY, 'text-anchor': 'middle' }), ns('line', { x1: X(med()), x2: X(med()), y1: 30, y2: 100, stroke: MI, 'stroke-width': 3, 'stroke-dasharray': '4 3' }), txt(ns, X(med()), 38 - 14 + 14, `median ${fmt(med())}`, { fill: MI, 'text-anchor': 'middle', 'font-size': 10 }))
        tag.textContent = `Pay (thousand $ a month): ${vals().join(', ')}`
        if (ST.shown) res.replaceChildren(h('span', { class: 'gk-tag hot' }, `Mean = ${fmt(mean())}`), h('span', { class: 'gk-tag' }, `Median = ${fmt(med())}`)); else res.replaceChildren(); ctx.refresh()
      }
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), res, h('div', { class: 'gk-row' }, h('button', { class: 'gk-btn', 'data-testid': 'showms', onclick: () => { ST.shown = true; ctx.mark('calc'); draw(); ctx.result('success', 'Mean 5.4, median 5', 'Close together because the data is tidy.') } }, 'Show mean and median'), h('button', { class: 'gk-btn ghost', 'data-testid': 'ceo', onclick: () => { ST.ceo = !ST.ceo; ST.shown = true; if (ST.ceo) { ctx.mark('ceo'); ctx.result('fault', 'The mean is lying', `The mean shot up to ${fmt(mean())}, but the median only moved to ${fmt(med())}. One extreme value fooled the average.`); ctx.say('Plot twist: the "average" employee now makes more than almost everyone. That is the CEO effect.', 'sass') } draw() } }, 'Add / remove the CEO'))), quizBox)
      ctx.quiz(quizBox, [{ q: 'With the CEO in the room, which number better describes a typical employee?', correct: 1, options: [
        { text: 'The mean', why: 'The mean was pulled way up by one extreme salary, so it matches nobody.' },
        { text: 'The median', why: 'Yes. The middle value barely moved and still describes a typical employee.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Which number barely moved when the CEO arrived?') })
      draw(); ctx.result('idle', 'Five employees', 'Show the mean and median first.')
    }
  })

  /* 10. TRIG */
  const deg2pi = d => { if (d === 0) return '0'; const g = gcd(d, 180), n = d / g, den = 180 / g; return (n === 1 ? '' : n) + 'π' + (den === 1 ? '' : '/' + den) }
  M.push({
    id: 'trig', title: 'Spin the circle', goal: 'Sine and cosine from the unit circle, and radians.', teaches: 'Unit circle, sine, cosine, radians, sine wave',
    job: 'Order up: spin a point around a circle and read its height (sine) and width (cosine), then see how a wave appears.',
    intro: 'Picture a circle of radius 1. Put a point on it and spin it by an angle. The point\'s height is called sine and its sideways position is called cosine. That is trigonometry, no triangles required to start.',
    concepts: ['unit-circle-radians', 'sine-waves-trig', 'right-triangle-trig'],
    steps: [
      { id: 'a90', text: 'Spin to 90 degrees (straight up)', how: 'Slide the angle to 90. The height should be 1.' },
      { id: 'a180', text: 'Spin to 180 degrees (all the way left)', how: 'Slide to 180. Cosine should be -1.' },
      { id: 'a270', text: 'Spin to 270 degrees (straight down)', how: 'Slide to 270. The height is now -1.' },
      { id: 'a30', text: 'Spin to 30 degrees and read the sine', how: 'Slide to 30. Sine is exactly one half.' },
      { id: 'quiz', text: 'Answer the question', how: 'One question about the height at the top.' },
    ],
    tea: [
      { title: 'Sine is the height, cosine is the width', text: 'On the unit circle (radius 1), a point at angle θ has coordinates (cos θ, sin θ). At 90 degrees you are at the top: cos 0, sin 1. At 180 degrees you are on the left: cos -1, sin 0. At 270 you are at the bottom: sin -1. After 360 degrees you are back at the start.' },
      { title: 'Radians, the grown-up unit', text: 'Mathematicians measure angles in radians. A full circle is 360 degrees, which is 2π radians (about 6.28). So 180 degrees is π, 90 degrees is π/2. Radians count how far around the circle you walked, in units of the radius. That is why they make the formulas cleaner.' },
      { title: 'The wave appears by itself', text: 'Plot the height against the angle as you spin and you get the sine wave: smooth, repeating, between -1 and 1. Sound, light, radio and brain waves all follow this shape, which is why the Physics game used it.' },
      { title: 'The 30 degree gem', text: 'sin 30° = 1/2 exactly. Together with sin 45° ≈ 0.707 and sin 60° ≈ 0.866, these are the angles worth memorizing for triangles.' },
    ],
    learned: ['Sine is the height and cosine is the sideways position on the unit circle.', 'A full circle is 360 degrees, or 2π radians.', 'Sine traced over time gives a repeating wave.'],
    hints: ['Straight up is 90 degrees.', 'Cosine is the left-right position.', 'Sine of 30 degrees is 0.5.'],
    build(ctx) {
      const { h, ns } = ctx
      let ang = 0
      const svg = ns('svg', { viewBox: '0 0 460 220', class: 'gk-svg' }), rd = ns('g'), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'trig' })
      svg.append(ns('circle', { cx: 100, cy: 110, r: 70, fill: 'none', stroke: MUTE }), ns('line', { x1: 20, x2: 180, y1: 110, y2: 110, stroke: DIM }), ns('line', { x1: 100, x2: 100, y1: 30, y2: 190, stroke: DIM }), ns('line', { x1: 220, x2: 450, y1: 110, y2: 110, stroke: DIM }), rd)
      const draw = () => {
        const t = ang * Math.PI / 180, px = 100 + 70 * Math.cos(t), py = 110 - 70 * Math.sin(t); rd.replaceChildren(ns('line', { x1: 100, y1: 110, x2: px, y2: py, stroke: OR, 'stroke-width': 3 }), ns('line', { x1: px, y1: 110, x2: px, y2: py, stroke: CY, 'stroke-width': 3 }), ns('circle', { cx: px, cy: py, r: 7, fill: AM }))
        const pts = Array.from({ length: Math.floor(ang / 2) + 1 }, (_, i) => `${230 + i * 220 / 180},${110 - 70 * Math.sin(i * 2 * Math.PI / 180)}`).join(' '); rd.append(ns('polyline', { fill: 'none', stroke: CY, 'stroke-width': 2.5, points: pts }), ns('circle', { cx: 230 + ang * 220 / 360, cy: py, r: 5, fill: AM }), ns('line', { x1: px, y1: py, x2: 230 + ang * 220 / 360, y2: py, stroke: AM, 'stroke-dasharray': '3 3', opacity: .6 }))
        const s = Math.sin(t), c = Math.cos(t), R = v => String((Math.round(v * 1000) / 1000) || 0); tag.textContent = `angle ${ang} deg = ${deg2pi(ang)} rad   |   sin = ${R(s)}   |   cos = ${R(c)}`
        if (ang === 90) ctx.mark('a90'); if (ang === 180) ctx.mark('a180'); if (ang === 270) ctx.mark('a270'); if (ang === 30) ctx.mark('a30'); ctx.refresh()
      }
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), h('div', { class: 'gk-row' }, h('div', { style: 'flex:1' }, h('div', { class: 'gk-tag' }, 'Angle (degrees)'), slider(h, 'angle', 0, 360, 15, ang, v => { ang = v; draw() })))), quizBox)
      ctx.quiz(quizBox, [{ q: 'What is the sine of 90 degrees?', correct: 2, options: [
        { text: '0', why: 'Zero is the height at 0 and 180 degrees. At 90 you are at the very top.' },
        { text: '90', why: 'Sine never goes above 1 on the unit circle. The 90 is the angle, not the height.' },
        { text: '1', why: 'Yes. At the top of a radius-1 circle the height is exactly 1.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Sine is the height. How high is the top of the circle?') })
      draw(); ctx.result('idle', 'The point starts on the right', 'Slide the angle. 30 and 90 degrees are special.')
    }
  })

  /* 11. CIPHER */
  const MSG = { hello: ['HELLO', 'enc'], zebra: ['ZEBRA', 'enc'], myst: ['WKLV LV PDWK', 'dec'] }
  M.push({
    id: 'cipher', title: 'Crack the clock cipher', goal: 'Modular (clock) arithmetic and a Caesar cipher.', teaches: 'Modular arithmetic, wrap-around, Caesar cipher, brute force',
    job: 'Order up: shift the letters of a message around the alphabet like numbers on a clock, then crack a mystery message by trying all the shifts.',
    intro: 'On a clock, 7 + 8 does not make 15, it makes 3, because after 12 you wrap around. That is modular arithmetic. The alphabet is a 26-hour clock, and shifting letters on it is the Caesar cipher, an ancient secret code.',
    concepts: ['modular-arithmetic', 'rsa-toy', 'entropy-passwords-birthday'],
    steps: [
      { id: 'enc', text: 'Encrypt HELLO with a shift of 3', how: 'Pick HELLO, slide the shift to 3. A becomes D, so H becomes K.' },
      { id: 'wrap', text: 'Encrypt ZEBRA with a shift of 3 and watch Z wrap around', how: 'Pick ZEBRA and slide to 3. After Z the alphabet starts over at A.' },
      { id: 'crack', text: 'Crack the mystery message by finding the right shift', how: 'Pick Mystery, then slide the decoding shift until English appears.' },
      { id: 'quiz', text: 'Answer the question', how: 'A clock question.' },
    ],
    tea: [
      { title: 'Clock arithmetic', text: 'Modular arithmetic means counting in a circle. On a 12-hour clock, 7 + 8 = 15, and 15 wraps to 3. We write it 15 mod 12 = 3. The mod just means "the remainder after dividing". The alphabet with 26 letters is the same idea, with mod 26.' },
      { title: 'The Caesar cipher', text: 'Julius Caesar reportedly shifted every letter by 3: A becomes D, B becomes E, and Z wraps to C. To decode, shift back by 3. The shift number is the secret key.' },
      { title: 'It is easy to crack', text: 'There are only 25 possible shifts, so you can try them all in seconds, which is called brute force. That is why this cipher is a toy. Modern encryption uses the same modular ideas, but with keys so huge that trying them all would take longer than the age of the universe.' },
      { title: 'Where it goes next', text: 'Real encryption like RSA is built from modular arithmetic with giant prime numbers. The CyberGuide course picks up exactly here. This classroom-only cipher is harmless and meant for learning.' },
    ],
    learned: ['Modular arithmetic wraps around like a clock.', 'A Caesar cipher shifts letters, and the shift is the key.', 'With few possible keys, brute force cracks a cipher.'],
    hints: ['H + 3 letters is K.', 'Z + 3 wraps to C.', 'The mystery shift is a small number.'],
    build(ctx) {
      const { h } = ctx
      let sel = 'hello', sh = 0
      const enc = (s, k) => s.replace(/[A-Z]/g, ch => String.fromCharCode((ch.charCodeAt(0) - 65 + k + 26) % 26 + 65))
      const big = h('div', { class: 'gk-big', style: 'text-align:center;letter-spacing:4px', 'data-testid': 'cipher' }), lbl = h('div', { class: 'gk-row' }), tag = h('span', { class: 'gk-tag hot' })
      const draw = () => {
        const [plain, mode] = MSG[sel], out = mode === 'enc' ? enc(plain, sh) : enc(plain, -sh)
        big.textContent = out; tag.textContent = mode === 'enc' ? `${plain}  ->  shift ${sh}  ->  ${out}` : `Mystery message: ${plain}   decoded with shift ${sh}  ->  ${out}`
        if (sel === 'hello' && sh === 3) ctx.mark('enc'); if (sel === 'zebra' && sh === 3) { ctx.mark('wrap'); ctx.result('success', 'Z wrapped to C', 'After Z the alphabet starts again at A. Z + 3 = 25 + 3 = 28, and 28 mod 26 = 2, which is the letter C.') }
        if (sel === 'myst' && out === 'THIS IS MATH') { ctx.mark('crack'); ctx.result('success', 'Cracked: THIS IS MATH', 'The secret shift was 3. Only 25 options to try, so brute force wins.'); ctx.cheer('Message cracked. This is why real encryption needs enormous keys.') }
        ctx.refresh()
      }
      const pickBtn = (id, label) => h('button', { class: 'gk-btn ghost', 'data-testid': 'msg-' + id, onclick: () => { sel = id; sh = 0; document.querySelector('[data-testid=shift]').value = 0; draw() } }, label)
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, big, h('div', { class: 'gk-row', style: 'justify-content:center' }, tag), h('div', { class: 'gk-row' }, pickBtn('hello', 'HELLO'), pickBtn('zebra', 'ZEBRA'), pickBtn('myst', 'Mystery message')), h('div', { class: 'gk-row' }, h('div', { style: 'flex:1' }, h('div', { class: 'gk-tag' }, 'Shift (the key)'), slider(h, 'shift', 0, 25, 1, sh, v => { sh = v; draw() })))), quizBox)
      ctx.quiz(quizBox, [{ q: 'It is 7 o\'clock. What time is it 8 hours later on a 12-hour clock?', correct: 0, options: [
        { text: '3 o\'clock', why: 'Yes. 7 + 8 = 15, and 15 wraps around the 12 to give 3.' },
        { text: '15 o\'clock', why: 'A 12-hour clock has no 15. After 12 it starts again at 1.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Count past 12 and wrap around.') })
      draw(); ctx.result('idle', 'A message and a shift of 0', 'Pick a message and slide the shift.')
    }
  })

  return M
})()
