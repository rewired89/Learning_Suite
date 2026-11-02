/* ESCAPE VELOCITY gap lessons, part 1: toolkit, motion, forces, energy, rotation, waves. Gossip voice, no em dashes. */
const PHYS_G1 = (() => {
  const M = []
  const CYAN = '#22d3ee', BLUE = '#3b82f6', GOLD = '#ffd166', MINT = '#2ee6a6', VIO = '#a78bfa', ROSE = '#ff7a90', DIM = '#26405e', MUTE = '#8c9fc0'
  const txt = (ns, x, y, s, a) => { const t = ns('text', { x, y, 'font-size': 11, fill: MUTE, ...(a || {}) }); t.textContent = s; return t }
  const slider = (h, id, min, max, step, val, onIn) => h('input', { type: 'range', min, max, step, value: val, class: 'gk-range', 'data-testid': id, oninput: e => onIn(+e.target.value) })
  const grp = (ns, a, ...k) => { const e = ns('g', a); k.forEach(x => e.append(x)); return e }
  const tick = (ctx, ms, fn) => { const iv = setInterval(() => { if (!ctx.el.isConnected) { clearInterval(iv); return } fn() }, ms); return iv }
  /* generic lab: sliders + buttons + optional svg + one quiz question */
  const sim = (ctx, o) => {
    const { h, ns } = ctx; const v = {}; o.sl.forEach(s => { v[s[0]] = s[5] }); let init = true
    const mark = id => { if (!init) ctx.mark(id) }
    const svg = o.svg ? ns('svg', { viewBox: `0 0 460 ${o.svg}`, class: 'gk-svg' }) : null, g = svg && ns('g'); if (svg) svg.append(g)
    const tag = h('span', { class: 'gk-tag hot', 'data-testid': 'lab-tag' }), out = h('pre', { class: 'gk-ed-out', 'data-testid': 'lab-out' })
    const draw = () => { if (g) g.replaceChildren(); tag.textContent = o.draw(v, g, ns, out, mark) || ''; ctx.refresh() }
    const sls = o.sl.map(s => h('div', { style: 'flex:1;min-width:150px' }, h('div', { class: 'gk-tag' }, s[1]), slider(h, s[0], s[2], s[3], s[4], s[5], x => { v[s[0]] = x; draw() })))
    const bts = (o.btns || []).map(b => h('button', { class: 'gk-btn ghost', 'data-testid': b[0], onclick: () => { b[2](v, out, mark, draw); draw() } }, b[1]))
    const qbox = h('div')
    ctx.el.append(h('div', { class: 'gk-lab' }, svg || '', tag, h('div', { class: 'gk-row' }, ...sls), bts.length ? h('div', { class: 'gk-row' }, ...bts) : '', out), qbox)
    const Q = o.quiz
    ctx.quiz(qbox, [{ q: Q[0], correct: Q[1], options: Q[2].map(a => ({ text: a[0], why: a[1] })) }], { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', o.wrong || 'Look at the numbers again.') })
    draw(); init = false; ctx.result('idle', o.idle[0], o.idle[1]); return { v, draw, mark: id => ctx.mark(id), out, tag, g, ns, h }
  }

  /* UNITS */
  M.push({
    id: 'units', title: 'Meters, powers of ten and honest numbers', goal: 'SI units, scientific notation, dimensional analysis and uncertainty.', teaches: 'SI base units, scientific notation, sig figs, checking an equation by its units, measurement spread',
    job: 'Order up: write huge and tiny numbers the physicist way, catch a bad equation by its units, then measure something five times and see why one reading is never the truth.',
    intro: 'Okay so physics is the science of measuring stuff, and every number needs a unit, because "5" alone means nothing (5 meters? 5 seconds? 5 elephants?). Scientists agree on the SI system: meter for length, kilogram for mass, second for time. Big and tiny numbers get written in scientific notation, like 3.8 x 10^5 meters. Let us practice.',
    concepts: ['what-is-physics', 'units-si', 'sci-notation-sig-figs', 'dimensional-analysis', 'measurement-uncertainty'],
    steps: [{ id: 'sci', text: 'Press all three number buttons and read their scientific notation', how: 'Moon distance, a hair and the speed of light. Count the zeros, that is the power of ten.' }, { id: 'dim', text: 'Pick the one equation whose units work out', how: 'Distance must come out in meters. Speed is m/s, time is s.' }, { id: 'meas', text: 'Measure the table five times and read the spread', how: 'Press "Measure x5". Real readings wobble a little.' }, { id: 'quiz', text: 'Answer the question', how: 'Count the powers of ten.' }],
    tea: [
      { title: 'Seven base units rule everything', text: 'Meter (length), kilogram (mass), second (time), plus ampere, kelvin, mole and candela for the rest. Everything else is built from them: speed is m/s, force is kg m/s2 (called a newton), energy is kg m2/s2 (a joule). That is why a unit is a free error-checker.' },
      { title: 'Scientific notation is zero counting', text: 'The Moon is 384,400,000 meters away, which is 3.844 x 10^8 m. A hair is 0.00007 m, which is 7 x 10^-5 m. Positive power means big, negative means tiny. The speed of light is about 3 x 10^8 m/s. Sig figs just mean: do not write more digits than your measurement honestly has.' },
      { title: 'Dimensional analysis: the unit police', text: 'If you claim distance = speed x time, units give (m/s) x s = m. Works. If you claim distance = speed / time you get m/s2, which is an acceleration. Busted without touching a single number. Units cannot prove an equation right, but they catch a lot of wrong ones fast.' },
      { title: 'Every measurement wobbles', text: 'Accuracy is how close you are to the truth, precision is how tightly repeated readings cluster. Measure five times, report the average plus a spread, like 120.3 cm give or take 0.2. A single reading hides the wobble, which is why experiments repeat.' },
    ],
    learned: ['SI base units: meter, kilogram, second.', 'Scientific notation: a x 10^n, the power n counts the zeros.', 'Units can expose a wrong equation, and repeated readings reveal uncertainty.'],
    hints: ['3.844 x 10^8 m is the Moon.', 'Speed times time gives meters.', 'Press Measure a few times, the mean stays near 120.'],
    build(ctx) {
      const { h } = ctx; const seen = new Set(); let n = 0
      const out = h('pre', { class: 'gk-ed-out', 'data-testid': 'u-out' }), msg = h('div', { class: 'gk-ed-msg', 'data-testid': 'u-msg' }), qbox = h('div')
      const nb = (id, l, t) => h('button', { class: 'gk-btn ghost', 'data-testid': id, onclick: () => { out.textContent = t; seen.add(id); if (seen.size === 3) ctx.mark('sci') } }, l)
      const eqs = [['d = v x t', 1], ['d = v / t', 0], ['d = v x t x t', 0]]
      const meas = h('button', { class: 'gk-btn ghost', 'data-testid': 'u-meas', onclick: () => { let s = 0, rd = []; for (let i = 0; i < 5; i++) { n++; const r = 120 + Math.sin(n * 12.9898) * 0.45; rd.push(r); s += r } const m = s / 5, sd = Math.sqrt(rd.reduce((a, r) => a + (r - m) ** 2, 0) / 4); out.textContent = `Readings (cm): ${rd.map(x => x.toFixed(1)).join(', ')}\nMean ${m.toFixed(1)} cm, spread about ${sd.toFixed(1)} cm. Report: ${m.toFixed(1)} +/- ${sd.toFixed(1)} cm`; ctx.mark('meas') } }, 'Measure x5')
      ctx.el.append(h('div', { class: 'gk-lab' }, h('div', { class: 'gk-tag hot' }, 'Big and tiny numbers'), h('div', { class: 'gk-row' }, nb('u-moon', 'Earth to Moon', 'Earth to Moon: 384,400,000 m = 3.844 x 10^8 m'), nb('u-hair', 'Width of a hair', 'A hair: 0.00007 m = 7 x 10^-5 m'), nb('u-c', 'Speed of light', 'Light: 300,000,000 m/s = 3 x 10^8 m/s')), h('div', { class: 'gk-tag hot', style: 'margin-top:8px' }, 'Which equation has the right units for distance?'), h('div', { class: 'gk-row' }, ...eqs.map(([t, ok], i) => h('button', { class: 'gk-btn ghost', 'data-testid': 'u-eq' + i, onclick: () => { if (ok) { msg.className = 'gk-ed-msg good'; msg.textContent = '(m/s) x s = m. The seconds cancel.'; ctx.mark('dim') } else { msg.className = 'gk-ed-msg bad'; msg.textContent = 'Work the units: that gives m/s2 or m s, not meters.'; ctx.mistake('u', undefined, 'sass') } } }, t))), msg, h('div', { class: 'gk-row', style: 'margin-top:8px' }, meas), out), qbox)
      ctx.quiz(qbox, [{ q: 'What is 0.0004 m in scientific notation?', correct: 1, options: [{ text: '4 x 10^4 m', why: 'A positive power makes it huge.' }, { text: '4 x 10^-4 m', why: 'Yes. Move the decimal four places right, so the power is -4.' }, { text: '0.4 x 10^3 m', why: 'That would be 400 m.' }] }], { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Tiny numbers get negative powers.') })
      ctx.result('idle', 'A toolbox', 'Press the number buttons.')
    }
  })

  /* RELATIVE MOTION */
  M.push({
    id: 'relmotion', title: 'Row the boat across the river', goal: 'Relative motion: speeds are always measured against something.', teaches: 'Relative velocity, adding and subtracting velocities, frames of reference',
    job: 'Order up: a boat rows at 5 m/s through water in a river with a current. See your speed against the ground change and get swept backwards.',
    intro: 'Okay so "how fast" always secretly means "how fast compared to what". On a train going 60 km/h you sit still compared to the seat, but you fly past the trees. Your velocity against the ground is your velocity in the water PLUS the water\'s velocity. Row the boat and watch the numbers add.',
    concepts: ['relative-motion'],
    steps: [{ id: 'down', text: 'Row downstream with a current of 3 m/s or more and read the ground speed', how: 'Raise the current, press Downstream. Speeds add.' }, { id: 'up', text: 'Row upstream and see the ground speed shrink', how: 'Press Upstream with a current of 2 or 3.' }, { id: 'swept', text: 'Make the current stronger than your rowing so you drift backwards', how: 'Current 6 or 7, press Upstream. Negative ground speed.' }, { id: 'quiz', text: 'Answer the question', how: 'Same direction: subtract.' }],
    tea: [
      { title: 'Velocities add as vectors', text: 'Rowing 5 m/s downstream in a 3 m/s current gives 8 m/s over the ground. Rowing upstream gives 5 - 3 = 2 m/s. Rowing across, the two velocities are at right angles, so you add them like a triangle: sqrt(5 squared + 3 squared) = 5.8 m/s, and you drift sideways while you cross.' },
      { title: 'Frames of reference', text: 'A frame of reference is just "the thing you call standing still". The water is one frame, the riverbank is another. Both are fine, as long as you say which. Physics laws work the same in any frame that moves at steady speed, which sets up Einstein later.' },
      { title: 'Everyday uses', text: 'Planes fly through air that is itself moving (wind), so ground speed = airspeed + wind. Two cars at 100 and 90 km/h in the same direction close at only 10 km/h, which is why highway merges feel slow. Head-on, the same cars close at 190 km/h.' },
    ],
    learned: ['Ground velocity = velocity in the medium + velocity of the medium.', 'Same direction subtracts, opposite directions add.', 'Always say compared to what.'],
    hints: ['Downstream adds.', 'Upstream subtracts.', 'If current > 5 the answer is negative.'],
    build(ctx) { sim(ctx, { sl: [['cur', 'River current (m/s)', 0, 7, 1, 1]], svg: 120, draw: (v, g, ns, out) => { const gs = v.dir === 'up' ? 5 - v.cur : v.dir === 'across' ? Math.sqrt(25 + v.cur * v.cur) : 5 + v.cur; if (v.dir) { const x = 230 + Math.max(-200, Math.min(200, gs * 25)); g.append(ns('line', { x1: 230, y1: 60, x2: x, y2: 60, stroke: v.dir === 'across' ? GOLD : CYAN, 'stroke-width': 5 }), txt(ns, 10, 20, `Rowing 5 m/s ${v.dir === 'up' ? 'upstream' : v.dir === 'across' ? 'across' : 'downstream'} with a ${v.cur} m/s current`), txt(ns, 10, 105, `Ground speed ${gs.toFixed(1)} m/s ${gs < 0 ? '(drifting backwards!)' : ''}`, { fill: gs < 0 ? ROSE : MINT })); if (v.dir === 'down' && v.cur >= 3) ctx.mark('down'); if (v.dir === 'up' && v.cur >= 2 && gs > 0) ctx.mark('up'); if (v.dir === 'up' && gs < 0) ctx.mark('swept') } else g.append(txt(ns, 10, 20, 'Press a direction')); return `Rowing speed 5 m/s | current ${v.cur} m/s | ground speed ${v.dir ? gs.toFixed(1) : '?'} m/s` }, btns: [['down', 'Downstream', v => { v.dir = 'down' }], ['up', 'Upstream', v => { v.dir = 'up' }], ['across', 'Straight across', v => { v.dir = 'across' }]], quiz: ['Two cars drive in the same direction, at 100 and 90 km/h. How fast does the faster one close in?', 0, [['10 km/h', 'Same direction: subtract.'], ['190 km/h', 'That is for head-on.'], ['100 km/h', 'You need the difference.']]], idle: ['Boat on a river', 'Press a direction.'] }) }
  })

  /* WEIGHT AND NORMAL */
  M.push({
    id: 'weight', title: 'Weigh yourself on other planets', goal: 'Mass versus weight, and what a scale really reads in an elevator.', teaches: 'Weight = m g, mass stays constant, normal force, apparent weight, weightlessness',
    job: 'Order up: stand on a scale on the Moon, Earth and Jupiter, then ride an elevator and watch the scale lie.',
    intro: 'Okay so plot twist: mass and weight are NOT the same thing. Mass is how much stuff you are made of, in kilograms, and it never changes. Weight is gravity\'s pull on that stuff, in newtons: W = m x g. A scale does not read your weight, it reads the push of the floor back on you (the normal force). That is why an elevator can fool it.',
    concepts: ['weight-normal'],
    steps: [{ id: 'moon', text: 'Go to the Moon and see your weight drop while your mass stays at 70 kg', how: 'Press Moon.' }, { id: 'up', text: 'Ride an elevator accelerating up and see the scale read MORE', how: 'On Earth, slide the elevator acceleration to +4 or more.' }, { id: 'free', text: 'Cut the cable: accelerate downward at g and see the scale read zero', how: 'Slide the acceleration to -10.' }, { id: 'quiz', text: 'Answer the question', how: 'Mass is stuff, weight is pull.' }],
    tea: [
      { title: 'Mass is stuff, weight is pull', text: 'You are 70 kg everywhere. On Earth g is 9.8 m/s2, so your weight is 70 x 9.8 = 686 newtons. On the Moon g is 1.6, so you weigh 112 N and can bounce like an astronaut. On Jupiter g is 24.8, so you weigh 1,736 N and your legs file a complaint.' },
      { title: 'The scale reads the normal force', text: 'The floor pushes up on you with a normal force N. In an elevator accelerating up at a, Newton\'s second law gives N - mg = ma, so N = m(g + a). With a = +4, N = 70 x 13.8 = 966 N: you feel heavy. Going down with a = -4, N = 406 N: you feel light.' },
      { title: 'Weightless does not mean gravity-less', text: 'In free fall a = -g, so N = 0 and the scale reads zero. Astronauts on the space station are not out of gravity (it is still about 90 percent of Earth\'s), they are falling around the planet together with their ship, so nothing pushes on them. Weightless means no normal force.' },
    ],
    learned: ['Weight = m x g in newtons, mass in kilograms never changes.', 'A scale reads the normal force N = m(g + a).', 'Free fall gives N = 0, which feels weightless.'],
    hints: ['Moon g is 1.6.', 'Up acceleration adds to g.', 'a = -10 beats g = 9.8.'],
    build(ctx) { sim(ctx, { sl: [['a', 'Elevator acceleration (m/s2, up positive)', -10, 8, 1, 0]], svg: 70, draw: (v, g, ns, out, mark) => { const gg = v.g || 9.8, N = Math.max(0, 70 * (gg + v.a)); if (v.g && v.g < 5) mark('moon'); if (gg === 9.8 && v.a >= 4) mark('up'); if (gg === 9.8 && v.a <= -10) mark('free'); g.append(ns('rect', { x: 10, y: 12, width: Math.min(440, N / 2200 * 440 + 4), height: 22, fill: N > 700 ? ROSE : CYAN }), txt(ns, 12, 56, `Scale reads ${N.toFixed(0)} N (${(N / 9.8).toFixed(0)} kg-equivalent)`)); return `Mass 70 kg (never changes) | g = ${gg} | true weight ${(70 * gg).toFixed(0)} N | scale (normal force) ${N.toFixed(0)} N` }, btns: [['moon', 'Moon (g 1.6)', v => { v.g = 1.6 }], ['earth', 'Earth (g 9.8)', v => { v.g = 9.8 }], ['jup', 'Jupiter (g 24.8)', v => { v.g = 24.8 }]], quiz: ['An astronaut weighs 700 N on Earth. On the Moon, her mass is...', 1, [['About 117 kg less', 'Mass does not change with place.'], ['The same as on Earth', 'Yes. Weight changes, mass does not.'], ['Zero', 'She still has all her stuff.']]], idle: ['A bathroom scale', 'Press Moon.'] }) }
  })

  /* WORK AND POWER */
  M.push({
    id: 'work', title: 'Push the crate, get paid in joules', goal: 'Work, energy transfer and power.', teaches: 'W = F d cos(theta), joules, power = work / time, watts',
    job: 'Order up: push a crate with sliders for force, distance and angle, then time how fast you finish to get power.',
    intro: 'Okay so physicists have a weirdly strict meaning of "work". Work is force times the distance you push it along the direction of the push: W = F x d. Measured in joules. Hold a heavy bag still and you do ZERO work, no matter how tired you feel, because nothing moved. And power is how fast you do the work: watts = joules per second.',
    concepts: ['work', 'power'],
    steps: [{ id: 'w', text: 'Push with 50 N over 4 m in a straight line and get 200 J', how: 'Force 50, distance 4, angle 0, then read the work.' }, { id: 'ang', text: 'Push at 90 degrees (straight sideways) and watch the work vanish', how: 'Slide the angle to 90.' }, { id: 'pow', text: 'Do 200 J in 2 seconds or less to reach 100 watts', how: 'Angle back to 0, force 50, distance 4, time 2.' }, { id: 'quiz', text: 'Answer the question', how: 'Work needs movement along the force.' }],
    tea: [
      { title: 'Work moves energy', text: 'Work is the energy you transfer by pushing something over a distance. 50 N for 4 m is 200 J. That 200 J ends up as the crate\'s speed, or heat in the floor through friction. Same energy bookkeeping as the pendulum.' },
      { title: 'Angle matters', text: 'Only the part of the force along the motion counts: W = F d cos(angle). At 0 degrees all of it counts, at 60 degrees half, at 90 degrees none. That is why carrying a bag across a room does zero work on the bag in physics terms, even though your body burns calories.' },
      { title: 'Power is speed of work', text: 'Power = work / time. 200 J in 2 s is 100 W, the same as a bright old light bulb. A person can sustain about 100 W for hours, and sprint several hundred W for seconds. A car engine is 100,000 W or more. One horsepower is about 746 W.' },
    ],
    learned: ['Work = force x distance x cos(angle), in joules.', 'A force at 90 degrees to the motion does no work.', 'Power = work / time, in watts.'],
    hints: ['50 x 4 = 200.', 'cos(90) = 0.', 'Power = 200 / 2.'],
    build(ctx) { sim(ctx, { sl: [['F', 'Force (N)', 0, 100, 10, 10], ['d', 'Distance (m)', 0, 10, 1, 1], ['ang', 'Angle of the push (degrees)', 0, 90, 15, 0], ['t', 'Time taken (s)', 1, 20, 1, 10]], draw: (v, g, ns, out, mark) => { const W = v.F * v.d * Math.cos(v.ang * Math.PI / 180), P = W / v.t; if (v.F === 50 && v.d === 4 && v.ang === 0) mark('w'); if (v.ang === 90 && v.F > 0 && v.d > 0) mark('ang'); if (v.ang === 0 && W >= 200 && P >= 100) mark('pow'); out.textContent = `Work = ${v.F} x ${v.d} x cos(${v.ang}) = ${W.toFixed(0)} J\nPower = ${W.toFixed(0)} J / ${v.t} s = ${P.toFixed(1)} W`; return `Work ${W.toFixed(0)} J | power ${P.toFixed(1)} W` }, quiz: ['You hold a 20 kg box still for a minute. The work you do on the box is...', 0, [['Zero joules, nothing moves', 'Yes. No distance, no work.'], ['Large, because your arms hurt', 'Muscle fatigue is not mechanical work on the box.'], ['20 joules', 'Joules need a force and a distance.']]], idle: ['A crate on the floor', 'Move the sliders.'] }) }
  })

  /* ROCKET */
  M.push({
    id: 'rocket', title: 'Why rockets are mostly fuel', goal: 'The rocket equation: delta v = exhaust speed x ln(mass ratio).', teaches: 'Momentum conservation for rockets, Tsiolkovsky equation, mass ratio',
    job: 'Order up: reach orbital speed (7,800 m/s) by choosing an exhaust speed and a mass ratio. Learn why you need so much fuel.',
    intro: 'Okay so a rocket pushes exhaust backward to go forward, conservation of momentum again. The gossip: the fuel has to carry its own fuel. The Tsiolkovsky equation says your speed gain delta v = (exhaust speed) x ln(start mass / end mass). That natural log is brutal: doubling the speed gain needs the mass ratio SQUARED.',
    concepts: ['rocket-equation'],
    steps: [{ id: 'orbit', text: 'Get delta v to 7,800 m/s or more (low orbit speed)', how: 'Raise the exhaust speed and the mass ratio.' }, { id: 'eff', text: 'Do it with a mass ratio of 6 or less by using the best exhaust speed (4,500 m/s)', how: 'Exhaust 4500, ratio 6.' }, { id: 'quiz', text: 'Answer the question', how: 'ln(10) is about 2.3.' }],
    tea: [
      { title: 'Throw stuff backward', text: 'A rocket is skating-on-ice again: throw mass one way, you go the other. Faster exhaust and more of it both help. Chemical rockets shoot gas out at about 3,000 to 4,500 m/s. Ion engines hit 30,000 m/s but with a tiny push.' },
      { title: 'The log is the villain', text: 'delta v = ve x ln(m0 / mf). With ve = 4,500 and mass ratio 6, delta v = 4,500 x 1.79 = 8,060 m/s: enough for low orbit (before drag and gravity losses). Ratio 6 means 5/6 of the rocket on the pad is fuel. A ratio of 36 would only give 4,500 x 3.58 = 16,100, double for the square.' },
      { title: 'Stages to the rescue', text: 'Dropping empty tanks as you go means you stop paying to lift dead weight. That is why real rockets have stages, and why reusable boosters landing themselves is such a big deal for cost.' },
    ],
    learned: ['delta v = ve x ln(m0 / mf).', 'Most of a rocket at launch is fuel.', 'Stages drop dead weight to save fuel.'],
    hints: ['ln(6) is 1.79.', 'Higher exhaust speed helps linearly.', 'Mass ratio helps only logarithmically.'],
    build(ctx) { sim(ctx, { sl: [['ve', 'Exhaust speed (m/s)', 2000, 4500, 500, 3000], ['r', 'Mass ratio (start mass / end mass)', 1, 30, 1, 2]], svg: 60, draw: (v, g, ns, out, mark) => { const dv = v.ve * Math.log(v.r); if (dv >= 7800) mark('orbit'); if (dv >= 7800 && v.r <= 6) mark('eff'); g.append(ns('rect', { x: 10, y: 10, width: Math.min(440, dv / 12000 * 440), height: 22, fill: dv >= 7800 ? MINT : CYAN }), ns('line', { x1: 10 + 7800 / 12000 * 440, x2: 10 + 7800 / 12000 * 440, y1: 4, y2: 40, stroke: GOLD }), txt(ns, 10 + 7800 / 12000 * 440 + 4, 52, 'orbit 7,800')); return `delta v = ${v.ve} x ln(${v.r}) = ${dv.toFixed(0)} m/s | fuel is ${((1 - 1 / v.r) * 100).toFixed(0)}% of the launch mass` }, quiz: ['A rocket has mass ratio 10. About what share of its launch mass is fuel?', 1, [['10 percent', 'That is the inverse.'], ['90 percent', 'Yes. 1 - 1/10 is 90 percent.'], ['50 percent', 'Ratio 2 would give that.']]], idle: ['Rocket on the pad', 'Raise the exhaust speed.'] }) }
  })

  /* CENTER OF MASS */
  M.push({
    id: 'com', title: 'Balance the plank', goal: 'The center of mass is the balance point of any object.', teaches: 'Center of mass formula, balance, weighted average of positions',
    job: 'Order up: a plank with two weights on it. Slide the pivot until the plank balances, and see how a heavier weight pulls the balance point.',
    intro: 'Okay so every object has one special point where you can treat all its mass as concentrated: the center of mass. Balance a ruler on your finger and your finger sits right under it. For weights on a plank it is just a weighted average of positions: COM = (m1 x1 + m2 x2) / (m1 + m2).',
    concepts: ['center-of-mass'],
    steps: [{ id: 'bal', text: 'Balance equal masses (4 kg at 2 m and 4 kg at 8 m) with the pivot at 5 m', how: 'Mass 2 = 4, position 2 = 8, pivot 5.' }, { id: 'shift', text: 'Make the right weight 8 kg or more and rebalance, the pivot slides toward it', how: 'Raise the right mass, then move the pivot until the plank is level.' }, { id: 'quiz', text: 'Answer the question', how: 'The heavier side is closer to the balance point.' }],
    tea: [
      { title: 'A weighted average', text: 'Left 4 kg at 2 m, right 4 kg at 8 m: COM = (4x2 + 4x8) / 8 = 5 m, exactly the middle. Make the right weight 8 kg: COM = (8 + 64) / 12 = 6 m. The balance point moves toward the heavy side, just like a seesaw child who sits closer when the other kid is heavy.' },
      { title: 'Why it matters', text: 'You can treat any object as a single point at its COM when pushing it as a whole. A thrown hammer spins around its COM while the COM follows a clean parabola. The COM of a rocket shifts as fuel burns, a design headache. The COM of you plus the Earth barely moves when you jump.' },
      { title: 'Stable or tippy', text: 'An object stays upright if the COM is above its base. That is why trucks with a low load are stable, why you lean back when carrying a heavy bag, and why a tall bus tips more easily around a corner.' },
    ],
    learned: ['COM = (m1x1 + m2x2) / (m1 + m2).', 'The balance point moves toward the heavier mass.', 'Objects tip when the COM leaves the base.'],
    hints: ['Equal masses balance in the middle.', 'Heavier right side pulls the pivot right.', 'Pivot near 6 for 8 kg and 4 kg.'],
    build(ctx) { sim(ctx, { sl: [['m2', 'Right mass (kg)', 1, 12, 1, 2], ['x2', 'Right position (m)', 4, 10, 1, 8], ['p', 'Pivot position (m)', 0, 10, 0.5, 3]], svg: 100, draw: (v, g, ns, out, mark) => { const com = (4 * 2 + v.m2 * v.x2) / (4 + v.m2), bal = Math.abs(v.p - com) <= 0.3, tilt = Math.max(-12, Math.min(12, (com - v.p) * 6)), X = x => 20 + x * 42; if (bal && v.m2 === 4 && v.x2 === 8) mark('bal'); if (bal && v.m2 >= 8) mark('shift'); g.append(ns('polygon', { points: `${X(v.p) - 12},95 ${X(v.p) + 12},95 ${X(v.p)},70`, fill: DIM }), grp(ns, { transform: `rotate(${tilt} ${X(v.p)} 70)` }, ns('rect', { x: 20, y: 62, width: 420, height: 8, fill: GOLD }), ns('rect', { x: X(2) - 10, y: 62 - 4 * 4, width: 20, height: 4 * 4, fill: CYAN }), ns('rect', { x: X(v.x2) - 10, y: 62 - v.m2 * 4, width: 20, height: v.m2 * 4, fill: ROSE })), txt(ns, 10, 14, bal ? 'Balanced!' : 'Tipping...', { fill: bal ? MINT : ROSE })); return `Left 4 kg at 2 m | right ${v.m2} kg at ${v.x2} m | center of mass at ${com.toFixed(2)} m | pivot at ${v.p} m` }, quiz: ['A 2 kg weight at 0 m and a 6 kg weight at 4 m. Where is the center of mass?', 2, [['2 m, the middle', 'Not with unequal masses.'], ['1 m', 'It sits closer to the heavy one.'], ['3 m', 'Yes. (0 + 24) / 8 = 3 m.']]], idle: ['A plank with two weights', 'Slide the pivot.'] }) }
  })

  /* TORQUE */
  M.push({
    id: 'torque', title: 'The seesaw and the wrench', goal: 'Torque: how force at a distance turns things, and equilibrium.', teaches: 'torque = force x lever arm, balance of torques, levers and mechanical advantage',
    job: 'Order up: a seesaw with a 30 kg kid sitting 2 m from the middle. Balance it with other weights and distances.',
    intro: 'Okay so a force makes things move, but a TORQUE makes things TURN. Torque = force x distance from the pivot (the lever arm). That is why a door handle is far from the hinge, and why a long wrench loosens a stuck bolt. A seesaw balances when the torques on both sides match.',
    concepts: ['torque', 'equilibrium-levers'],
    steps: [{ id: 'bal', text: 'Balance the seesaw with the right mass and distance', how: 'You need mass x distance = 60. Try 20 kg at 3 m.' }, { id: 'lever', text: 'Balance it with a light mass of 17 kg or less at 3.5 m or more', how: 'Light but far out also works.' }, { id: 'quiz', text: 'Answer the question', how: 'Torque = force x distance.' }],
    tea: [
      { title: 'Force times distance', text: 'The kid on the left has 30 kg at 2 m: mass x distance = 60 kg m (multiply by g for newton meters, 588 N m). Put 20 kg at 3 m on the right: 60 again. Balanced! Equal torques, no turning.' },
      { title: 'The lever trick', text: 'A tiny mass far from the pivot balances a big mass close to it. 17 kg at 3.5 m balances 30 kg at 2 m. That is a lever: a small force over a long arm beats a large force over a short arm. Crowbars, scissors, wheelbarrows, even your forearm are levers.' },
      { title: 'Equilibrium has two rules', text: 'For something to sit perfectly still, the forces must add to zero AND the torques must add to zero. Satisfy only the first and it may spin. This is why a ladder against a wall needs friction at the floor, and why engineers calculate every beam of a bridge.' },
    ],
    learned: ['Torque = force x lever arm.', 'Balance when clockwise and counterclockwise torques match.', 'Long lever arms multiply your force.'],
    hints: ['Left side is 30 x 2 = 60.', '20 x 3 = 60.', 'Light mass, long arm.'],
    build(ctx) { sim(ctx, { sl: [['m', 'Right mass (kg)', 1, 40, 1, 10], ['d', 'Right distance (m)', 0.5, 4, 0.5, 2]], svg: 100, draw: (v, g, ns, out, mark) => { const L = 60, R = v.m * v.d, bal = Math.abs(L - R) <= 2, tilt = Math.max(-12, Math.min(12, (L - R) / 6)); if (bal) mark('bal'); if (bal && v.m <= 17 && v.d >= 3.5) mark('lever'); g.append(ns('polygon', { points: '215,95 245,95 230,70', fill: DIM }), grp(ns, { transform: `rotate(${tilt} 230 70)` }, ns('rect', { x: 30, y: 66, width: 400, height: 8, fill: GOLD }), ns('rect', { x: 230 - 2 * 45 - 14, y: 66 - 30, width: 28, height: 30, fill: CYAN }), ns('rect', { x: 230 + v.d * 45 - 10, y: 66 - v.m * 0.75, width: 20, height: v.m * 0.75, fill: ROSE })), txt(ns, 10, 14, bal ? 'Balanced!' : 'Tilting', { fill: bal ? MINT : ROSE })); return `Left: 30 kg x 2 m = 60 | right: ${v.m} kg x ${v.d} m = ${R.toFixed(1)}` }, quiz: ['A long wrench loosens a bolt more easily than a short one because...', 1, [['It is heavier', 'Weight is not the point.'], ['A longer lever arm gives more torque for the same force', 'Yes. Torque = force x distance.'], ['It has more friction', 'Friction would make it harder.']]], idle: ['A seesaw', 'Slide mass and distance.'] }) }
  })

  /* SPIN */
  M.push({
    id: 'spin', title: 'The skater pulls her arms in', goal: 'Angular motion, moment of inertia and conservation of angular momentum.', teaches: 'angular speed, moment of inertia I = m r^2, angular momentum L = I w conserved',
    job: 'Order up: a spinning skater on ice. Pull her arms in and out, and watch her spin speed change while her angular momentum stays constant.',
    intro: 'Okay so spinning things have their own versions of everything. Angular speed is how fast you turn (radians per second). Moment of inertia I is how hard something is to spin, and it depends on how far the mass sits from the axis: I = m x r squared. And angular momentum L = I x w is CONSERVED, like linear momentum. Shrink I and w must grow.',
    concepts: ['angular-motion', 'moment-inertia-angular-momentum'],
    steps: [{ id: 'in', text: 'Pull the arms in to a radius of 0.3 m or less and see the spin jump', how: 'Slide the arm radius down.' }, { id: 'out', text: 'Stretch them back out to 0.9 m or more and see her slow down', how: 'Slide the radius up again.' }, { id: 'quiz', text: 'Answer the question', how: 'L stays constant.' }],
    tea: [
      { title: 'Distance from the axis is everything', text: 'Mass close to the axis is easy to spin, mass far out is hard. That is why I = m r squared grows with the square of the radius. Our skater has I = 1 + 4 x r squared (a simple model): arms out at r = 1.0 gives I = 5, arms in at r = 0.2 gives I = 1.16.' },
      { title: 'Conserved L means a trade', text: 'On ice there is almost no outside torque, so L = I x w stays at 10. With I = 5 she spins at w = 2 rad/s (one turn every 3 seconds). Pull in to I = 1.16 and w = 8.6 rad/s: more than four times faster. Nothing added energy from outside, she did work pulling her arms in.' },
      { title: 'Seen everywhere', text: 'Divers tuck to spin faster and open up to land. Cats twist in the air using the same trick. A collapsing star spins up into a pulsar rotating hundreds of times per second. And gyroscopes in your phone use it to know which way is up.' },
    ],
    learned: ['I = m r squared: far mass is hard to spin.', 'L = I x w is conserved without outside torque.', 'Shrinking I makes the spin faster.'],
    hints: ['Arms in means small r.', 'L stays 10 here.', 'w = L / I.'],
    build(ctx) { let ang = 0; const st = { w: 2 }; const api = sim(ctx, { sl: [['r', 'Arm radius (m)', 0.2, 1, 0.1, 1]], svg: 130, draw: (v, g, ns, out, mark) => { const I = 1 + 4 * v.r * v.r, w = 10 / I; st.w = w; if (v.r <= 0.3) { mark('in'); st.inDone = true } if (v.r >= 0.9 && st.inDone) mark('out'); g.append(grp(ns, { class: 'sp' }), txt(ns, 10, 18, `Spin ${w.toFixed(1)} rad/s | I = ${I.toFixed(2)}`)); st.g = g; st.ns = ns; st.v = v; return `Arm radius ${v.r} m | I = ${I.toFixed(2)} | angular speed ${w.toFixed(1)} rad/s | L = I x w = ${(I * w).toFixed(1)} (always)` }, quiz: ['A spinning skater pulls her arms in. Her spin speed...', 0, [['Increases, because I shrinks and L is conserved', 'Yes. Smaller I needs bigger w.'], ['Decreases', 'It is the other way around.'], ['Stays the same', 'Only L stays the same.']]], idle: ['A skater on ice', 'Slide the arm radius.'] })
      let outDone = false; const orig = ctx.mark; tick(ctx, 60, () => { ang += st.w * 0.06; const g = st.g; if (!g || !g.isConnected) return; const old = g.querySelector('.sk'); if (old) old.remove(); const ns = st.ns, r = (st.v ? st.v.r : 1) * 90, a = ang, s = grp(ns, { class: 'sk' }, ns('circle', { cx: 230, cy: 70, r: 12, fill: CYAN }), ns('line', { x1: 230 - Math.cos(a) * r, y1: 70 - Math.sin(a) * r * 0.4, x2: 230 + Math.cos(a) * r, y2: 70 + Math.sin(a) * r * 0.4, stroke: GOLD, 'stroke-width': 5 }), ns('circle', { cx: 230 + Math.cos(a) * r, cy: 70 + Math.sin(a) * r * 0.4, r: 6, fill: ROSE }), ns('circle', { cx: 230 - Math.cos(a) * r, cy: 70 - Math.sin(a) * r * 0.4, r: 6, fill: ROSE })); g.append(s) }) }
  })

  /* SOUND */
  M.push({
    id: 'sound', title: 'Count the seconds after the flash', goal: 'Sound speed, distance by thunder, and why decibels are weird.', teaches: 'speed of sound 343 m/s, distance = speed x time, decibels as a log scale',
    job: 'Order up: time the gap between lightning and thunder to find the storm, then stack up loudspeakers and see how little the decibels grow.',
    intro: 'Okay so sound is a pressure wave through air, and it is slow compared to light: about 343 m/s. Lightning arrives instantly, thunder a few seconds later, and the gap tells you how far away it struck. And loudness uses decibels (dB), a log scale where every 10 dB is ten times the power, because ears handle a crazy range.',
    concepts: ['sound-waves', 'intensity-decibels'],
    steps: [{ id: 'dist', text: 'Wait 3 seconds after the flash: how far is the storm?', how: 'Set the delay to 3 s. Distance = 343 x time.' }, { id: 'db', text: 'Add speakers until you double ten times (1,024 speakers) and read the level', how: 'Slide the doublings to 10.' }, { id: 'quiz', text: 'Answer the question', how: '10 dB = ten times the power.' }],
    tea: [
      { title: 'A slow wave', text: 'Sound needs a medium: air, water or solid. It goes 343 m/s in air (about 1 km every 3 seconds), 1,480 in water and 5,000 in steel. Light covers a kilometer in 3 microseconds, so we see the flash first. 3 seconds of delay means about 1 km away.' },
      { title: 'Decibels compress huge ranges', text: 'The quietest sound you hear and the loudest you can bear differ by a factor of a trillion in power. The dB scale squeezes that to 0 through 120: level = 10 x log10(power ratio). +10 dB means 10 times the power, +3 dB about doubles it, +20 dB is 100 times.' },
      { title: 'Why 1,000 speakers is only +30 dB', text: 'One speaker at 60 dB. Two speakers: 63 dB. Ten doublings (1,024 speakers) is 60 + 30 = 90 dB, loud but not deafening. Your ear hears loudness roughly on this log scale, so a crowd of a thousand is not a thousand times as loud. Sustained 85 dB and above damages hearing over time.' },
    ],
    learned: ['Sound travels about 343 m/s in air.', 'Distance of a storm = 343 x delay.', 'Every +10 dB is 10 times the power, +3 dB about doubles it.'],
    hints: ['3 s is about 1 km.', 'Each doubling adds 3 dB.', '10 dB is a factor of 10.'],
    build(ctx) { sim(ctx, { sl: [['t', 'Seconds between flash and thunder', 0, 20, 1, 1], ['k', 'Doublings of speaker count', 0, 10, 1, 0]], draw: (v, g, ns, out, mark) => { const d = 343 * v.t, db = 60 + 3 * v.k; if (v.t === 3) mark('dist'); if (v.k === 10) mark('db'); out.textContent = `Storm distance = 343 x ${v.t} = ${d} m (${(d / 1000).toFixed(2)} km)\nSpeakers: ${2 ** v.k} | level about ${db} dB`; return `Delay ${v.t} s | ${(d / 1000).toFixed(2)} km away | ${2 ** v.k} speakers at ${db} dB` }, quiz: ['One speaker is 60 dB. A second identical speaker is added. The level is about...', 1, [['120 dB', 'Decibels do not add like that.'], ['63 dB', 'Yes. Double the power adds about 3 dB.'], ['61 dB', 'A little low, doubling is +3.']]], idle: ['A thunderstorm', 'Set the delay to 3 seconds.'] }) }
  })

  /* RESONANCE */
  M.push({
    id: 'resonance', title: 'Shake the string at just the right pitch', goal: 'Standing waves, harmonics and resonance.', teaches: 'standing waves, f = n v / 2L, harmonics, resonance when the driving frequency matches',
    job: 'Order up: a vibrating string of length L. Find its fundamental note, its harmonics, and the driving frequency that makes it ring.',
    intro: 'Okay so a wave on a string bounces off both ends and meets itself. Only certain wavelengths fit neatly, making standing waves with still points (nodes) and big wiggle points (antinodes). Each fits at a frequency f = n x v / (2L). And if you push the string at one of those frequencies, it rings big. That is resonance.',
    concepts: ['resonance-standing-waves'],
    steps: [{ id: 'f1', text: 'Set a 0.5 m string to its fundamental (n = 1) and read 100 Hz', how: 'L = 0.5, n = 1. Wave speed is 100 m/s.' }, { id: 'n3', text: 'Switch to harmonic 3 and count the nodes in between', how: 'Slide n to 3.' }, { id: 'peak', text: 'Drive the string at its own frequency to make it ring big', how: 'Match the driving frequency to the number shown.' }, { id: 'quiz', text: 'Answer the question', how: 'Shorter string, higher note.' }],
    tea: [
      { title: 'Only some waves fit', text: 'A string pinned at both ends must have a node at each end. So half-wavelengths must fit exactly: L = n x wavelength / 2. With wave speed 100 m/s, L = 0.5 m gives wavelength 1 m, f = 100 Hz. That is the fundamental, also called the first harmonic.' },
      { title: 'Harmonics are the overtones', text: 'n = 2 gives 200 Hz with one node in the middle, n = 3 gives 300 Hz with two nodes. A guitar string vibrates in a mix of these at once, and the blend of harmonics is what makes a guitar sound different from a flute playing the same note: its timbre. Shorter strings (fingers on the fret) give higher notes.' },
      { title: 'Resonance can break bridges', text: 'Push a system at its natural frequency and every push adds to the last, like pushing a swing at the right moment. The amplitude grows huge. It tunes your radio, shakes a wine glass to pieces with the right pitch, and wrecked a bridge in 1940 when wind matched its natural wobble. Engineers add damping to avoid it.' },
    ],
    learned: ['Standing waves: f = n x v / (2L).', 'Higher harmonics have more nodes.', 'Driving at the natural frequency gives resonance.'],
    hints: ['100 m/s over 1 m is 100 Hz.', 'n = 3 means 2 inner nodes.', 'Drive at the displayed natural frequency.'],
    build(ctx) { sim(ctx, { sl: [['L', 'String length (m)', 0.2, 2, 0.1, 1], ['n', 'Harmonic number n', 1, 6, 1, 2], ['dr', 'Driving frequency (Hz)', 50, 400, 10, 50]], svg: 110, draw: (v, g, ns, out, mark) => { const f = v.n * 100 / (2 * v.L), amp = 1 / (1 + ((v.dr - f) / 15) ** 2); if (Math.abs(v.L - 0.5) < 0.01 && v.n === 1) mark('f1'); if (v.n === 3) mark('n3'); if (amp > 0.9) mark('peak'); const pts = []; for (let i = 0; i <= 120; i++) { const x = i / 120; pts.push(`${20 + x * 420},${55 - Math.sin(Math.PI * v.n * x) * 40 * amp}`) } g.append(ns('polyline', { points: pts.join(' '), fill: 'none', stroke: CYAN, 'stroke-width': 3 }), txt(ns, 10, 104, `ring size ${(amp * 100).toFixed(0)}% ${amp > 0.9 ? '(RESONANCE!)' : ''}`, { fill: amp > 0.9 ? MINT : MUTE })); return `Natural frequency f = ${v.n} x 100 / (2 x ${v.L}) = ${f.toFixed(0)} Hz | you drive at ${v.dr} Hz | nodes between the ends: ${v.n - 1}` }, quiz: ['You shorten a guitar string by pressing a fret. The note gets...', 0, [['Higher, since f = v / 2L grows as L shrinks', 'Yes. Shorter means higher pitch.'], ['Lower', 'The other way around.'], ['The same', 'Length sets the pitch.']]], idle: ['A vibrating string', 'Set L = 0.5 and n = 1.'] }) }
  })

  /* DOPPLER */
  M.push({
    id: 'doppler', title: 'The ambulance changes its tune', goal: 'The Doppler effect for moving sources.', teaches: 'Doppler shift f_obs = f v / (v - vs), pitch up approaching, down receding, sonic boom limit',
    job: 'Order up: an ambulance siren at 500 Hz drives past you. Dial its speed and hear the pitch shift in numbers.',
    intro: 'Okay so you know the "neeeeeow" as an ambulance flies by? The siren never changed, YOUR ears did. When a source comes toward you, it chases its own sound waves and crowds them closer together, so the pitch goes up. Going away stretches them out and the pitch drops. Same trick works for light, radar and speed cameras.',
    concepts: ['doppler-effect', 'fields-concept'],
    steps: [{ id: 'toward', text: 'Drive toward the listener at 50 m/s and see the pitch climb', how: 'Slide the speed to +50.' }, { id: 'away', text: 'Drive away at 50 m/s and see it fall', how: 'Slide the speed to -50.' }, { id: 'near', text: 'Approach near the speed of sound (330 m/s) and watch the pitch explode', how: 'Slide the speed to the top.' }, { id: 'quiz', text: 'Answer the question', how: 'Waves crowd up in front.' }],
    tea: [
      { title: 'Squeezed and stretched waves', text: 'The siren makes 500 pressure peaks every second. Moving toward you at 50 m/s it keeps stepping forward between peaks, so they arrive closer together: f = 500 x 343 / (343 - 50) = 585 Hz. Away at 50 m/s: 500 x 343 / (343 + 50) = 436 Hz. A jump of about two musical notes.' },
      { title: 'The sound barrier', text: 'As the source nears 343 m/s the formula blows up: the waves pile in front of it. At exactly the speed of sound they stack into one huge shock wave, the sonic boom. A supersonic jet keeps dragging that boom behind it as a cone.' },
      { title: 'Doppler is everywhere', text: 'Police radar sends radio waves at your car and measures the shifted echo to get speed. Doctors use ultrasound Doppler to watch blood flow. Astronomers see distant galaxies\' light shifted to red, which showed the universe is expanding. A field is just the thing that carries the wave, which links to the electric and magnetic field lessons coming up.' },
    ],
    learned: ['Approaching sources sound higher, receding ones lower.', 'f_obs = f x v / (v - vs).', 'Radar, ultrasound and redshift all use the Doppler shift.'],
    hints: ['Toward is positive.', 'Away is negative.', 'Near 343 m/s the pitch explodes.'],
    build(ctx) { sim(ctx, { sl: [['vs', 'Ambulance speed toward you (m/s, negative = away)', -100, 330, 10, 0]], draw: (v, g, ns, out, mark) => { const f = 500 * 343 / (343 - v.vs); if (v.vs === 50) mark('toward'); if (v.vs === -50) mark('away'); if (v.vs >= 330) mark('near'); out.textContent = `Siren makes 500 Hz. You hear ${f.toFixed(0)} Hz ${v.vs > 0 ? '(higher, waves crowded together)' : v.vs < 0 ? '(lower, waves stretched out)' : '(no shift)'}`; return `Speed ${v.vs} m/s | heard pitch ${f.toFixed(0)} Hz` }, quiz: ['An ambulance passes you. As it moves away, the pitch you hear...', 1, [['Rises', 'That is when it approaches.'], ['Drops', 'Yes. The waves get stretched.'], ['Stays the same', 'Relative motion changes the pitch.']]], idle: ['An ambulance siren', 'Slide the speed to +50.'] }) }
  })

  return M
})()
