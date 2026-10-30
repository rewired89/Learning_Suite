/* MIND THE GAP: neuroscience missions for NeuroGuide. Gossip voice, no em dashes. */
const NEURO_MISSIONS = (() => {
  const M = []
  const BLUE = '#4d9bff', VIO = '#8b7bff', CYAN = '#22d3ee', MINT = '#2ee6a6', ROSE = '#ff7a90', DIM = '#2a3a5c'
  const click = (el, fn) => { el.addEventListener('click', fn); el.style.cursor = 'pointer'; return el }
  const txt = (ns, x, y, s, attrs) => { const t = ns('text', { x, y, 'font-size': 11, fill: '#8c9ebf', ...(attrs || {}) }); t.textContent = s; return t }

  /* 1. NEURON ANATOMY */
  const PARTS = {
    dend: ['Dendrites', 'the branches that catch incoming messages'],
    soma: ['Cell body (soma)', 'the control center with the nucleus, it adds up all the incoming votes'],
    axon: ['Axon', 'the long cable that carries the spike away from the cell body'],
    myelin: ['Myelin', 'fatty insulation around the axon that makes the spike travel faster'],
    term: ['Axon terminals', 'the end buttons that pass the message to the next cell']
  }
  M.push({
    id: 'neuron', title: 'Build a neuron', goal: 'Dendrites, soma, axon, myelin and terminals.', teaches: 'Neuron anatomy',
    job: 'Order up: find the five parts of a neuron by clicking them on the diagram.',
    intro: 'Okay so a neuron is basically a gossip: it hears things on one end, thinks about it in the middle, and tells the next cell on the other end.',
    concepts: ['neuron-anatomy', 'myelin-conduction', 'glia'],
    steps: [
      { id: 'dend', text: 'Click where the signals come IN', how: 'Look for the many little branches on the left.' },
      { id: 'soma', text: 'Click the control center with the nucleus', how: 'The big round blob in the middle.' },
      { id: 'axon', text: 'Click the long cable that carries the signal OUT', how: 'The thin line running off to the right.' },
      { id: 'myelin', text: 'Click the fatty insulation wrapped on the cable', how: 'The sausage-shaped segments on the cable.' },
      { id: 'term', text: 'Click where the message is handed to the next cell', how: 'The little bulbs at the far right end.' },
    ],
    tea: [
      { title: 'Input, decision, output', text: 'A neuron has one job: take in messages, decide, pass it on. Dendrites listen, the soma adds everything up, and the axon sends the answer out. That is the whole machine.' },
      { title: 'Myelin is the express lane', text: 'Myelin wraps the axon in fatty segments. The spike jumps between the gaps (called nodes of Ranvier), so it travels up to about 100 meters per second instead of crawling at 1. Plot twist: when myelin gets damaged, like in multiple sclerosis, messages slow down or get lost.' },
      { title: 'Terminals hand it off', text: 'At the end the axon splits into terminals that release chemicals onto the next neuron. There is a tiny gap there, called the synapse. That gap is the star of two missions from now.' },
      { title: 'And the helpers', text: 'Glia are the support crew around neurons: they insulate, feed and clean up. There are about as many glia as neurons, and some of them make the myelin you just clicked.' },
    ],
    learned: ['Dendrites receive, the soma integrates, the axon sends.', 'Myelin speeds up the signal.', 'Terminals pass the message to the next cell.'],
    hints: ['Dendrites look like tree branches on the left.', 'The soma is the biggest circle.', 'Myelin is the segmented sleeve.'],
    build(ctx) {
      const { h, ns } = ctx
      const order = ['dend', 'soma', 'axon', 'myelin', 'term']; let q = 0
      const svg = ns('svg', { viewBox: '0 0 560 220', class: 'gk-svg' }), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'qlabel' }, 'Question 1 of 5')
      const g = { dend: ns('g'), soma: ns('g'), axon: ns('g'), myelin: ns('g'), term: ns('g') }
      const hit = (id, node) => { node.setAttribute('data-testid', 'part-' + id); click(node, () => pick(id)); return node }
      const line = (x1, y1, x2, y2, w, col) => ns('line', { x1, y1, x2, y2, stroke: col, 'stroke-width': w, 'stroke-linecap': 'round' })
      ;[[130, 110, 70, 50], [130, 110, 60, 105], [130, 110, 70, 165], [70, 50, 30, 30], [70, 50, 40, 75], [70, 165, 35, 150], [70, 165, 45, 195], [60, 105, 20, 100]].forEach(b => g.dend.append(line(b[0], b[1], b[2], b[3], 4, BLUE)))
      g.dend.append(ns('rect', { x: 10, y: 20, width: 130, height: 190, fill: 'transparent' }))
      g.soma.append(ns('circle', { cx: 150, cy: 110, r: 30, fill: '#14305c', stroke: BLUE, 'stroke-width': 3 }), ns('circle', { cx: 150, cy: 110, r: 10, fill: VIO }))
      g.axon.append(line(180, 110, 500, 110, 5, CYAN), ns('rect', { x: 180, y: 102, width: 330, height: 16, fill: 'transparent' }))
      for (let i = 0; i < 3; i++) g.myelin.append(ns('rect', { x: 230 + i * 80, y: 98, width: 66, height: 24, rx: 12, fill: '#1e4f9c', stroke: BLUE }))
      ;[[500, 110, 535, 85], [500, 110, 540, 110], [500, 110, 535, 135]].forEach(b => { g.term.append(line(b[0], b[1], b[2], b[3], 3, MINT), ns('circle', { cx: b[2], cy: b[3], r: 8, fill: MINT })) })
      svg.append(...order.map(id => hit(id, g[id])))
      const info = h('div', { class: 'gk-result' })
      function pick(id) {
        const [nm, job] = PARTS[id]
        if (q >= 5) { ctx.result('idle', nm, 'It is ' + job + '.'); return }
        if (id === order[q]) { ctx.mark(id); ctx.result('success', nm + ': correct', 'It is ' + job + '.'); q++; tag.textContent = q < 5 ? `Question ${q + 1} of 5` : 'All five found!' }
        else ctx.mistake('part-' + id, `That is the ${nm.toLowerCase()}: ${job}. Look for the part this question describes.`)
      }
      ctx.el.append(h('div', { class: 'gk-lab' }, tag, svg))
      ctx.result('idle', 'Click a part to start', 'Answer the glowing step on the right.')
    }
  })


  /* 1b. IONS PRIMER */
  const ION = { moved: 0, settled: false, cards: new Set(), running: false }
  const IONS = {
    na: ['Na+', 'Sodium', 'A sodium atom that gave away 1 electron, so it is positive. You know it from table salt (NaCl). Neurons keep lots of it OUTSIDE.'],
    k: ['K+', 'Potassium', 'A potassium atom that gave away 1 electron, so it is positive. Think bananas. Neurons keep lots of it INSIDE.'],
    ca: ['Ca2+', 'Calcium', 'A calcium atom that gave away 2 electrons, so it has a double positive charge. Neurons use it as a "go" signal at the synapse.'],
    cl: ['Cl-', 'Chloride', 'A chlorine atom that grabbed 1 extra electron, so it is negative. The other half of table salt. Negative ions help calm neurons down.']
  }
  M.push({
    id: 'ions', title: 'Meet the ions', goal: 'Ions, charge, voltage, and why the inside of a cell ends up negative.', teaches: 'Ions (Na+, K+, Ca2+, Cl-), charge, diffusion, voltage in millivolts',
    job: 'Order up: meet the four ions every neuron runs on, then let potassium leak out of a cell and watch a voltage appear.',
    intro: 'Quick refresher before we touch a neuron. An ion is an atom with a charge, because it lost or gained electrons. Neurons run entirely on ions moving around.',
    concepts: ['resting-potential', 'receptors-channels', 'voltage-current-resistance'],
    steps: [
      { id: 'cards', text: 'Click all four ion cards and read them', how: () => `Click Na+, K+, Ca2+ and Cl-. Read ${ION.cards.size} of 4 so far.` },
      { id: 'open', text: 'Open the potassium (K+) gate and watch the voltage', how: 'Press "Open the K+ gate". K+ starts leaking out of the cell.' },
      { id: 'balance', text: 'Wait until the leak stops by itself', how: 'Wait a few seconds. Watch the voltage settle.' },
      { id: 'quiz', text: 'Answer the question', how: 'One question about the negative charge.' },
    ],
    tea: [
      { title: 'Ions are atoms with a charge', text: 'Remember from the chemistry missions: an atom that loses an electron becomes positive, and one that gains an electron becomes negative. Those are ions. Na+ is sodium (salt), K+ is potassium (bananas), Ca2+ is calcium (bones, and also a signal), Cl- is chloride (the other half of salt). The little + or - is their charge, and 2+ means they lost two electrons.' },
      { title: 'Voltage is a charge difference', text: 'Voltage is the push you get when one side has more positive charge than the other, like the height difference that makes water flow downhill. It is measured in volts, and in neurons it is tiny, so we use millivolts (mV), thousandths of a volt. Your phone battery is about 4,000 mV. A neuron resting is about -70 mV.' },
      { title: 'Why the inside goes negative', text: 'A cell has K+ crowded inside, so K+ leaks out through special channels, the same way a smell spreads across a room (diffusion, like the osmosis mission). But each K+ that leaves takes a positive charge with it, and the big negative molecules inside cannot follow. So the inside becomes more and more negative.' },
      { title: 'The tug of war', text: 'That growing negative charge starts pulling K+ back in. The leak stops when the crowding push out equals the charge pull in. For potassium that balance is about -90 mV. The real resting value is about -70 mV because a little sodium leaks in too. You will see that next mission.' },
    ],
    learned: ['An ion is an atom with a charge: Na+ sodium, K+ potassium, Ca2+ calcium, Cl- chloride.', 'Voltage is a difference in charge, measured in millivolts (mV).', 'K+ leaking out makes the inside of a cell negative.'],
    hints: ['Each card gives the name and the story of an ion.', 'Press Open the K+ gate once, then just wait.', 'The negative charge is what is left behind.'],
    build(ctx) {
      const { h, ns } = ctx
      Object.assign(ION, { moved: 0, settled: false, cards: new Set(), running: false })
      const info = h('div', { class: 'gk-result', 'data-testid': 'ion-info' }, h('b', {}, 'Click an ion'), 'Tap a card to meet it.')
      const cards = h('div', { class: 'gk-row' }, ...Object.keys(IONS).map(id => h('button', { class: 'gk-btn ghost', 'data-testid': 'ion-' + id, onclick: () => {
        const [sym, name, txt2] = IONS[id]; ION.cards.add(id); info.replaceChildren(h('b', {}, `${sym} is ${name}`), txt2)
        if (ION.cards.size >= 4) ctx.mark('cards'); ctx.refresh()
      } }, `${IONS[id][0]}  ${IONS[id][1]}`)))
      const svg = ns('svg', { viewBox: '0 0 440 190', class: 'gk-svg' }), volt = h('div', { class: 'gk-big', 'data-testid': 'vm' })
      const draw = () => {
        svg.replaceChildren(ns('rect', { x: 20, y: 20, width: 190, height: 150, rx: 14, fill: 'rgba(77,155,255,.08)', stroke: BLUE, 'stroke-width': 2 }), ns('rect', { x: 230, y: 20, width: 190, height: 150, rx: 14, fill: 'rgba(139,123,255,.06)', stroke: DIM, 'stroke-width': 2 }),
          txt(ns, 28, 38, 'INSIDE THE CELL'), txt(ns, 238, 38, 'OUTSIDE THE CELL'), ns('rect', { x: 210, y: ION.running || ION.moved ? 70 : 20, width: 20, height: ION.running || ION.moved ? 50 : 150, fill: ION.running || ION.moved ? 'transparent' : '#1e4f9c' }))
        if (!(ION.running || ION.moved)) svg.append(ns('rect', { x: 210, y: 20, width: 20, height: 150, fill: '#1e4f9c' }), txt(ns, 220, 100, 'wall', { 'text-anchor': 'middle', fill: '#8c9ebf', 'font-size': 9, transform: 'rotate(-90 220 100)' }))
        else svg.append(ns('rect', { x: 210, y: 20, width: 20, height: 50, fill: '#1e4f9c' }), ns('rect', { x: 210, y: 120, width: 20, height: 50, fill: '#1e4f9c' }), txt(ns, 220, 100, 'gate', { 'text-anchor': 'middle', fill: CYAN, 'font-size': 10 }))
        for (let i = 0; i < 10; i++) { const out = i < ION.moved, x = out ? 255 + (i % 5) * 28 : 45 + (i % 5) * 28, y = 62 + Math.floor(i / 5) * 40 + (i % 3) * 8; svg.append(ns('circle', { cx: x, cy: y, r: 9, fill: VIO }), txt(ns, x, y + 3, 'K+', { 'text-anchor': 'middle', fill: '#fff', 'font-size': 8 })) }
        for (let i = 0; i < 4; i++) svg.append(txt(ns, 50 + i * 38, 150, 'A-', { fill: ROSE, 'font-size': 13 }))
        svg.append(txt(ns, 28, 166, 'A- = big negative molecules that cannot leave', { fill: ROSE, 'font-size': 9 }))
        const v = -15 * ION.moved
        volt.textContent = `Voltage inside vs outside: ${v} mV`; ctx.refresh()
      }
      const open = h('button', { class: 'gk-btn', 'data-testid': 'open-gate', onclick: () => {
        if (ION.running || ION.moved) return; ION.running = true; ctx.mark('open'); ctx.result('idle', 'Gate open', 'K+ is crowded inside, so it drifts out toward the empty side. Watch the voltage.'); draw()
        const iv = setInterval(() => {
          if (!ctx.el.isConnected) { clearInterval(iv); return }
          ION.moved++; draw()
          if (ION.moved >= 6) { clearInterval(iv); ION.running = false; ION.settled = true; ctx.mark('balance'); ctx.result('success', 'The leak stopped at about -90 mV', 'The negative charge left inside now pulls K+ back as hard as the crowding pushes it out. Push equals pull.') }
        }, 600)
      } }, 'Open the K+ gate')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, cards, info), h('div', { class: 'gk-lab', style: 'margin-top:12px' }, volt, svg, h('div', { class: 'gk-row' }, open)), quizBox)
      ctx.quiz(quizBox, [{ q: 'K+ leaves the cell. Why does the inside become negative?', correct: 1, options: [
        { text: 'K+ turns into a negative ion on the way out', why: 'No, K+ stays K+. Its charge does not flip.' },
        { text: 'Each K+ takes a positive charge with it, leaving the big negative molecules behind', why: 'Yes. Positive leaves, the negative stays, so the inside ends up negative.' },
        { text: 'The gate is negatively charged', why: 'The gate is just a hole. The voltage comes from the charges left behind.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Think of what is left behind after the positives leave.') })
      draw(); ctx.result('idle', 'A cell with K+ crowded inside', 'Meet the ions first, then open the gate.')
    }
  })

  /* 2. RESTING POTENTIAL */
  const R = { charge: 0, poison: false, poisoned: false }
  M.push({
    id: 'rest', title: 'Charge the battery', goal: 'The resting potential: why the inside of a neuron sits at about -70 mV.', teaches: 'Resting potential, sodium-potassium pump, membrane voltage',
    job: 'Order up: charge a neuron to its resting voltage of about -70 mV with the sodium-potassium pump. Then poison the pump and watch the battery die.',
    intro: 'Last mission K+ leaked out and made the inside negative. But a leaky cell would run out of K+ and slowly go flat, so cells have a pump that keeps putting things back. Na+ is sodium and K+ is potassium, and mV means thousandths of a volt.',
    concepts: ['resting-potential', 'receptors-channels', 'brain-energy'],
    steps: [
      { id: 'charge', text: 'Pump until the neuron reaches about -70 mV', how: () => `Press "Run the pump". Voltage now: ${(-(R.charge * .7)).toFixed(0)} mV.` },
      { id: 'poison', text: 'Poison the pump and watch the voltage collapse', how: () => R.poison ? 'Wait a couple of seconds and watch it drift toward 0 mV.' : 'Press "Poison the pump" and watch the meter.' },
      { id: 'quiz', text: 'Answer the question', how: 'One question, pick the best answer.' },
    ],
    tea: [
      { title: 'A battery made of ions', text: 'Outside the neuron there is lots of sodium (Na+, from salt). Inside there is lots of potassium (K+). The pump is a protein in the membrane that keeps shoving 3 sodium out for every 2 potassium it brings in. That uneven trade plus the K+ leak you saw is why the inside sits more negative than the outside.' },
      { title: 'Why -70 and not -90', text: 'Last mission K+ alone would settle at about -90 mV. But a little Na+ also sneaks in, which is positive, so the true resting value lands around -70 mV. It is called the resting potential because the neuron is not firing. That gap in charge is about -70 millivolts. It is tiny, 70 thousandths of a volt, but across a membrane just a few nanometers thick it is a big electric field. This stored voltage is what the spike will spend later.' },
      { title: 'It costs real energy', text: 'The pump burns ATP all day. Your brain is about 2 percent of your body weight but burns around 20 percent of your energy, and a lot of that is pumps. Poison the pump (like the drug ouabain does) and the battery runs flat, and the neuron goes silent.' },
      { title: 'Why this matters for EEG', text: 'Every EEG wave you will ever see comes from millions of these batteries changing voltage in sync. No resting potential, no signal to record.' },
    ],
    learned: ['The sodium-potassium pump makes the inside of the cell negative.', 'The resting potential is about -70 mV.', 'Stop the pump and the voltage drifts to zero.'],
    hints: ['Each press adds a bit of charge.', 'You need about 100 percent charge for -70 mV.', 'Poison only after you have charged it.'],
    build(ctx) {
      const { h, ns } = ctx
      R.charge = 0; R.poison = false
      const svg = ns('svg', { viewBox: '0 0 480 210', class: 'gk-svg' }), meter = h('div', { class: 'gk-big', 'data-testid': 'vm' })
      const dots = ns('g'), bar = ns('rect', { x: 330, y: 20, width: 24, height: 0, fill: BLUE }), pump = ns('g')
      svg.append(ns('rect', { x: 0, y: 100, width: 300, height: 10, fill: '#1e4f9c' }), txt(ns, 10, 18, 'OUTSIDE: lots of sodium (Na+)'), txt(ns, 10, 205, 'INSIDE: lots of potassium (K+)'), dots, ns('rect', { x: 330, y: 20, width: 24, height: 170, fill: 'none', stroke: DIM }), bar, txt(ns, 362, 36, '0 mV'), txt(ns, 362, 188, '-90 mV'), txt(ns, 362, 130, '-70 mV', { fill: CYAN }), ns('line', { x1: 326, x2: 358, y1: 192 - 170 * (20 / 90 * 0 + 70 / 90) + 0, y2: 192 - 170 * (70 / 90) + 0, stroke: CYAN, 'stroke-dasharray': '3 3' }), pump)
      pump.append(ns('rect', { x: 130, y: 90, width: 40, height: 30, rx: 8, fill: VIO }), txt(ns, 150, 109, 'PUMP', { fill: '#fff', 'text-anchor': 'middle', 'font-size': 10 }))
      const Y = v => 20 + (170 * (0 - v) / 90)
      const draw = () => {
        const vm = -(R.charge * .7)
        meter.textContent = vm.toFixed(0) + ' mV'
        bar.setAttribute('y', 20); bar.setAttribute('height', 170 * (-vm) / 90)
        dots.replaceChildren()
        const naOut = 6 + Math.round(R.charge / 12), kIn = 4 + Math.round(R.charge / 14)
        for (let i = 0; i < 16; i++) { dots.append(ns('circle', { cx: 20 + (i % 8) * 34, cy: 30 + Math.floor(i / 8) * 20 + (i % 3) * 6, r: 6, fill: i < naOut ? ROSE : 'transparent', stroke: i < naOut ? ROSE : DIM, 'stroke-dasharray': i < naOut ? '' : '2 2' })) }
        for (let i = 0; i < 16; i++) { dots.append(ns('circle', { cx: 20 + (i % 8) * 34, cy: 135 + Math.floor(i / 8) * 20 + (i % 3) * 6, r: 6, fill: i < kIn + 4 ? VIO : 'transparent', stroke: i < kIn + 4 ? VIO : DIM, 'stroke-dasharray': i < kIn + 4 ? '' : '2 2' })) }
        ctx.refresh()
      }
      const run = h('button', { class: 'gk-btn', 'data-testid': 'pump', onclick: () => {
        if (R.poison) { ctx.mistake('poisoned', 'The pump is poisoned, nothing is running. That is exactly the point: no pump, no battery.', 'sass'); return }
        R.charge = Math.min(100, R.charge + 20); draw()
        if (R.charge >= 100) { ctx.mark('charge'); ctx.result('success', 'Fully charged: -70 mV', 'Sodium is piled up outside, potassium inside, and the inside is negative. Ready to fire.') }
        else ctx.result('idle', `${(-(R.charge * .7)).toFixed(0)} mV`, 'Keep pumping. Each press moves a few more ions.')
      } }, 'Run the pump')
      const poison = h('button', { class: 'gk-btn ghost', 'data-testid': 'poison', onclick: () => { R.poison = true; R.poisoned = true; ctx.result('fault', 'Pump poisoned', 'Ions leak back down their gradients (from crowded to empty) and the voltage drifts toward 0 mV, which means no charge difference at all. Watch the meter.') } }, 'Poison the pump')
      const reset = h('button', { class: 'gk-link', onclick: () => { R.charge = 0; R.poison = false; draw() } }, 'Reset the cell')
      const iv = setInterval(() => {
        if (!ctx.el.isConnected) { clearInterval(iv); return }
        if (R.poison && R.charge > 0) { R.charge = Math.max(0, R.charge - 2.5); draw(); if (R.charge < 40) ctx.mark('poison') }
      }, 100)
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, meter, svg, h('div', { class: 'gk-row' }, run, poison, reset)), quizBox)
      ctx.quiz(quizBox, [{ q: 'What does the sodium-potassium pump do?', correct: 1, options: [
        { text: 'It lets all ions flow freely so the cell is at 0 mV', why: 'The opposite. It holds a difference between inside and outside, that is the battery.' },
        { text: 'It uses energy to keep sodium outside and potassium inside, leaving the inside negative', why: 'Yes, 3 Na+ out and 2 K+ in per cycle, and it burns ATP to do it.' },
        { text: 'It makes the spike', why: 'The spike comes from channels opening next mission. The pump just charges the battery.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Think battery charger. Read why and try again.') })
      draw(); ctx.result('idle', 'A flat neuron at 0 mV', 'Press Run the pump to start charging.')
    }
  })

  /* 3. ACTION POTENTIAL */
  const A = { v: -70, mode: 'rest', i: 0, hist: [], zaps: new Set(), ignored: false, peaks: [] }
  const WAVE = (() => { const w = []; for (let i = 1; i <= 6; i++) w.push(-55 + 95 * (i / 6) ** .6); for (let i = 1; i <= 8; i++) w.push(40 - 120 * (i / 8) ** .8); for (let i = 1; i <= 10; i++) w.push(-80 + 10 * (i / 10)); return w })()
  M.push({
    id: 'spike', title: 'Fire a spike', goal: 'The action potential: threshold, all-or-none and the refractory period.', teaches: 'Action potential, threshold, all-or-none, refractory period',
    job: 'Order up: zap a neuron with different strengths and learn the rules of the spike. Rest is -70 mV, and the spike needs a push up to -55 mV, the threshold.',
    intro: 'The spike is the neuron shouting. It has strict rules: either you shout or you do not, and after shouting you need a breather.',
    concepts: ['action-potential', 'resting-potential', 'myelin-conduction'],
    steps: [
      { id: 'weak', text: 'Give a weak zap (strength 5) and watch it fail', how: 'Keep the slider at 5 and press Zap.' },
      { id: 'fire', text: 'Raise the strength to 20 and zap, you should get a spike', how: 'Drag the slider to 20, then press Zap.' },
      { id: 'allnone', text: 'Fire a second spike at strength 30 and compare the heights', how: 'Wait for the line to settle, then set 30 and zap again.' },
      { id: 'refr', text: 'Zap twice quickly while a spike is happening', how: 'Press Zap, then press it again right away before the spike ends.' },
    ],
    tea: [
      { title: 'Threshold: a vote that must pass', text: 'Resting is -70 mV. The spike only starts if the voltage gets pushed up to about -55 mV, the threshold. A zap of 5 mV only got you to -65, so it faded. A zap of 20 got you to -50, past the line, and the neuron went off.' },
      { title: 'All or none', text: 'Strength 20 and strength 30 made the exact same spike, up to about +40 mV. There is no small spike and no big spike, like a gun, you either fire or you do not. Neurons share loudness by firing more often, not by firing harder.' },
      { title: 'How the spike happens', text: 'Past threshold, sodium (Na+) channels, tiny gates in the membrane, fly open and Na+ rushes in, pushing the voltage up to +40 mV. Then the sodium gates shut, the potassium (K+) gates open and K+ rushes out, dragging the voltage back down, even a bit below rest. Then the pump tidies up.' },
      { title: 'The refractory period', text: 'Right after a spike the sodium channels are locked for a moment, so a second zap does nothing. That is the refractory period. It makes the spike travel in one direction only and caps firing at roughly a few hundred times per second.' },
    ],
    learned: ['A spike starts only when the voltage reaches about -55 mV.', 'Spikes are all or none, always the same size.', 'Right after a spike the neuron cannot fire again for a moment.'],
    hints: ['A weak zap should do nothing.', 'You need about +15 mV or more to get past the threshold.', 'Wait for the line to settle before comparing, then try the double zap.'],
    build(ctx) {
      const { h, ns } = ctx
      Object.assign(A, { v: -70, mode: 'rest', i: 0, hist: [], zaps: new Set(), ignored: false, peaks: [] })
      const svg = ns('svg', { viewBox: '0 0 460 200', class: 'gk-svg' }), line = ns('polyline', { fill: 'none', stroke: CYAN, 'stroke-width': 2.5 })
      const Y = v => 180 - (v + 90) / 140 * 170
      svg.append(ns('line', { x1: 0, x2: 460, y1: Y(-55), y2: Y(-55), stroke: ROSE, 'stroke-dasharray': '5 4' }), txt(ns, 6, Y(-55) - 4, 'threshold (-55 mV)', { fill: ROSE }), ns('line', { x1: 0, x2: 460, y1: Y(-70), y2: Y(-70), stroke: DIM }), txt(ns, 6, Y(-70) + 14, 'rest (-70 mV)'), line)
      const tag = h('span', { class: 'gk-tag hot', 'data-testid': 'vm' }), slider = h('input', { type: 'range', min: 5, max: 30, step: 5, value: 5, class: 'gk-range', 'data-testid': 'strength' }), sv = h('span', { class: 'gk-tag' }, 'Zap strength: 5 mV')
      slider.addEventListener('input', () => { sv.textContent = `Zap strength: ${slider.value} mV` })
      const tick = () => {
        if (!ctx.el.isConnected) { clearInterval(iv); return }
        if (A.mode === 'spike') { A.v = WAVE[A.i++]; if (A.i >= WAVE.length) { A.mode = 'rest' } }
        else A.v += (-70 - A.v) * .18
        A.hist.push(A.v); if (A.hist.length > 115) A.hist.shift()
        line.setAttribute('points', A.hist.map((v, i) => `${i * 4},${Y(v)}`).join(' '))
        tag.textContent = `Membrane voltage: ${A.v.toFixed(0)} mV`
      }
      const iv = setInterval(tick, 60)
      const zap = h('button', { class: 'gk-btn', 'data-testid': 'zap', onclick: () => {
        const s = +slider.value
        if (A.mode === 'spike') { ctx.mark('refr'); ctx.result('fault', 'Ignored!', 'The neuron is in its refractory period: sodium channels are locked, so the second zap does nothing.'); ctx.say('Rude to interrupt a neuron mid-shout. It literally cannot hear you right now.', 'sass'); return }
        const target = A.v + s
        if (target >= -55) {
          A.mode = 'spike'; A.i = 0; A.zaps.add(s)
          ctx.result('success', 'SPIKE!', `Zap of ${s} mV pushed the voltage past -55 mV. Every spike peaks at about +40 mV.`)
          if (s >= 15 && A.zaps.size < 2) ctx.mark('fire')
          if (A.zaps.size >= 2 && A.zaps.has(30)) ctx.mark('allnone')
        } else {
          A.v = target; ctx.result('idle', 'No spike', `${s} mV only reaches ${target.toFixed(0)} mV, below the threshold. The voltage just fades back to rest.`)
          if (s <= 5) ctx.mark('weak')
        }
      } }, 'Zap')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), h('div', { class: 'gk-row' }, sv, h('div', { style: 'flex:1;min-width:160px' }, slider), zap)))
      ctx.result('idle', 'A calm neuron at -70 mV', 'Start with a weak zap.')
    }
  })

  /* 4. SYNAPSE */
  const SY = { stage: 0, ca: true, cleanup: true, busy: false, done: false, blockedTried: false }
  M.push({
    id: 'synapse', title: 'Mind the gap', goal: 'The synapse: calcium, vesicles, neurotransmitter and receptors.', teaches: 'Synaptic transmission, neurotransmitters, receptors, reuptake',
    job: 'Order up: send a spike to a synapse and follow the message across the gap. Then break it two different ways.',
    intro: 'Neurons do not touch. There is a tiny gap between them, and the spike cannot jump it. So the message goes chemical: calcium (Ca2+) ions trigger little bubbles (vesicles) full of messenger chemicals (neurotransmitters). Watch.',
    concepts: ['synapse', 'neurotransmitters-overview', 'glutamate-gaba', 'receptors-channels'],
    steps: [
      { id: 'full', text: 'Send a spike and watch the message cross the gap', how: 'Press "Send a spike" and wait until the receiving cell lights up.' },
      { id: 'block', text: 'Block the calcium (Ca2+) gate, then send another spike', how: 'Press "Block calcium" and then "Send a spike". See what stops.' },
      { id: 'linger', text: 'Unblock calcium, block cleanup, then send a spike', how: 'Press "Unblock calcium", then "Block cleanup", then "Send a spike".' },
      { id: 'quiz', text: 'Answer the question', how: 'One question about how the message ends.' },
    ],
    tea: [
      { title: 'The spike never crosses', text: 'When the spike reaches the terminal it opens calcium gates, and calcium ions (Ca2+) rush in. That calcium is the "go" signal. Block those gates (some toxins do) and the message dies right at the gap.' },
      { title: 'Packets of chemicals', text: 'Calcium makes little bubbles called vesicles fuse with the membrane and dump neurotransmitter into the gap. Common ones: glutamate (excites), GABA (calms down), dopamine, serotonin. Each one is a different gossip with a different tone.' },
      { title: 'Receptors are the ears', text: 'The next neuron has receptors that fit the neurotransmitter like a key. When enough keys turn, channels open and the receiving cell is pushed toward or away from its threshold. That is how a chemical message becomes an electrical one again.' },
      { title: 'Cleanup ends the message', text: 'The leftovers are pulled back into the sending cell (reuptake) or broken down by enzymes. When you blocked cleanup, the message lingered. That is basically how many antidepressants work: they block reuptake of serotonin so it hangs around longer.' },
    ],
    learned: ['Calcium entering the terminal triggers neurotransmitter release.', 'Receptors turn the chemical message back into an electrical one.', 'Reuptake and enzymes end the message.'],
    hints: ['Wait for the whole animation to finish before pressing again.', 'Blocked calcium means no release.', 'Blocked cleanup means the chemicals stay in the gap.'],
    build(ctx) {
      const { h, ns } = ctx
      Object.assign(SY, { stage: 0, ca: true, cleanup: true, busy: false, done: false })
      const svg = ns('svg', { viewBox: '0 0 460 250', class: 'gk-svg' }), st = h('div', { class: 'gk-tag hot', 'data-testid': 'stage' })
      const label = ['Waiting for a spike', 'Calcium rushes in', 'Vesicles dump neurotransmitter', 'Chemicals drift across the gap', 'Receptors bind: signal received!']
      const draw = () => {
        svg.replaceChildren(ns('rect', { x: 100, y: 10, width: 260, height: 70, rx: 22, fill: '#14305c', stroke: BLUE, 'stroke-width': 2 }), txt(ns, 110, 28, 'SENDING NEURON (terminal)'),
          ns('rect', { x: 100, y: 170, width: 260, height: 70, rx: 22, fill: SY.stage >= 4 ? '#1d4f9c' : '#101a30', stroke: SY.stage >= 4 ? CYAN : DIM, 'stroke-width': 2 }), txt(ns, 110, 232, 'RECEIVING NEURON'), txt(ns, 372, 135, 'the gap', { fill: '#8c9ebf' }))
        for (let i = 0; i < 5; i++) svg.append(ns('rect', { x: 130 + i * 50, y: 164, width: 20, height: 12, rx: 3, fill: SY.stage >= 4 ? CYAN : VIO }))
        svg.append(ns('rect', { x: 200, y: 74, width: 60, height: 10, rx: 4, fill: SY.ca ? CYAN : ROSE }), txt(ns, 266, 84, SY.ca ? 'calcium gate' : 'calcium gate BLOCKED', { fill: SY.ca ? CYAN : ROSE }))
        if (SY.stage >= 1) for (let i = 0; i < 4; i++) svg.append(ns('circle', { cx: 210 + i * 14, cy: 66 - (i % 2) * 8, r: 4, fill: CYAN }))
        for (let i = 0; i < 5; i++) svg.append(ns('circle', { cx: 130 + i * 50, cy: 52, r: 11, fill: SY.stage >= 2 ? 'transparent' : '#2a56a0', stroke: VIO }))
        if (SY.stage >= 2) for (let i = 0; i < 10; i++) svg.append(ns('circle', { cx: SY.stage === 2 ? 135 + i * 24 : SY.stage === 3 ? 140 + i * 22 : 140 + (i % 5) * 50, cy: SY.stage === 2 ? 95 + (i % 2) * 10 : SY.stage === 3 ? 120 + (i % 3) * 14 : 156 + (i % 2) * 4, r: 5, fill: MINT }))
        st.textContent = SY.done && !SY.cleanup ? 'Chemicals are still stuck in the gap: the signal lingers' : label[SY.stage]
        ctx.refresh()
      }
      const later = (fn, ms) => setTimeout(() => { if (ctx.el.isConnected) fn() }, ms)
      const send = h('button', { class: 'gk-btn', 'data-testid': 'send', onclick: () => {
        if (SY.busy) return; SY.busy = true; SY.done = false; SY.stage = 1; draw()
        later(() => {
          if (!SY.ca) { SY.busy = false; SY.stage = 1; ctx.mark('block'); ctx.result('fault', 'Message stopped at the gate', 'Calcium could not get in, so no vesicle fused and nothing was released. The receiving cell heard nothing.'); ctx.say('Silence. Without calcium the terminal never even opens its mouth.', 'sass'); draw(); return }
          SY.stage = 2; draw()
          later(() => { SY.stage = 3; draw(); later(() => { SY.stage = 4; SY.done = true; SY.busy = false; draw()
            ctx.result('success', 'Signal received', SY.cleanup ? 'Receptors caught the transmitter, the receiving neuron is nudged, then cleanup removes the leftovers.' : 'The transmitter is NOT being cleaned up, so it keeps stimulating the receiving cell. The signal lingers.')
            ctx.mark('full'); if (!SY.cleanup && SY.ca) ctx.mark('linger')
          }, 700) }, 700)
        }, 600)
      } }, 'Send a spike')
      const ca = h('button', { class: 'gk-btn ghost', 'data-testid': 'ca', onclick: () => { if (SY.busy) return; SY.ca = !SY.ca; ca.textContent = SY.ca ? 'Block calcium' : 'Unblock calcium'; draw() } }, 'Block calcium')
      const cl = h('button', { class: 'gk-btn ghost', 'data-testid': 'cleanup', onclick: () => { if (SY.busy) return; SY.cleanup = !SY.cleanup; cl.textContent = SY.cleanup ? 'Block cleanup' : 'Unblock cleanup'; draw() } }, 'Block cleanup')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, st, svg, h('div', { class: 'gk-row' }, send, ca, cl)), quizBox)
      ctx.quiz(quizBox, [{ q: 'What ends the message at a synapse?', correct: 2, options: [
        { text: 'The spike runs out of energy', why: 'The spike never crossed the gap at all. The chemicals carry the message.' },
        { text: 'The receiving neuron eats the sending neuron', why: 'No, nobody gets eaten. The cells stay separate.' },
        { text: 'The neurotransmitter is pulled back in or broken down', why: 'Yes. Reuptake pumps and enzymes clear the gap so the next message is clean.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Read why and try again. Think cleanup crew.') })
      draw(); ctx.result('idle', 'A quiet synapse', 'Press Send a spike.')
    }
  })

  /* 5. SUMMATION */
  const S = { e: [false, false, false], i: [false, false] }
  M.push({
    id: 'sum', title: 'Yes votes and no votes', goal: 'Excitatory and inhibitory inputs add up to decide if a neuron fires.', teaches: 'Integration, excitatory and inhibitory inputs, threshold',
    job: 'Order up: control a neuron by switching on its inputs. Some say GO, some say STOP.',
    intro: 'One neuron listens to thousands of others. Some shout "fire!" and some shout "chill!". The soma just does the math.',
    concepts: ['postsynaptic-potentials', 'glutamate-gaba', 'neural-code'],
    steps: [
      { id: 'fire', text: 'Make the neuron fire using only GO inputs', how: 'Switch on two GO (blue) inputs.' },
      { id: 'stop', text: 'Add STOP inputs until it stops firing', how: 'With it firing, switch on the STOP (rose) inputs.' },
      { id: 'math', text: 'Make it fire with 3 GO inputs and 1 STOP input', how: 'Reset, then switch on all 3 GO and 1 STOP.' },
      { id: 'quiz', text: 'Answer the question', how: 'One question about the math.' },
    ],
    tea: [
      { title: 'Each input is a small push', text: 'An excitatory input (glutamate) nudges the voltage up by about 8 mV. An inhibitory one (GABA) nudges it down by about 8 mV. Resting is -70, threshold is -55, so you need a net of about +2 pushes to fire.' },
      { title: 'It is just addition', text: '3 GO plus 1 STOP is net +2, so it fired. 2 GO plus 1 STOP is only net +1, so it did not. The soma sums everything and compares with the threshold. That is the whole decision.' },
      { title: 'Why inhibition is not a bug', text: 'Without STOP signals, a brain would spiral into a seizure, where everything fires together. Balance between excitation and inhibition is the secret of healthy brain activity, and many drugs work by tweaking that balance.' },
      { title: 'Link to EEG', text: 'EEG does not see single spikes. It sees these small summed voltages across thousands of neurons at once. That is why EEG waves look like slow rolling hills.' },
    ],
    learned: ['Neurons add up GO and STOP inputs.', 'The neuron fires only if the total reaches the threshold.', 'Inhibition keeps the brain from over-firing.'],
    hints: ['Each GO is +8 mV, each STOP is -8 mV.', 'Threshold is -55, rest is -70, so you need +2 net.', 'Three GO minus one STOP is net +2.'],
    build(ctx) {
      const { h, ns } = ctx
      S.e = [false, false, false]; S.i = [false, false]
      const svg = ns('svg', { viewBox: '0 0 460 210', class: 'gk-svg' }), vm = h('span', { class: 'gk-tag hot', 'data-testid': 'vm' })
      const net = () => S.e.filter(Boolean).length - S.i.filter(Boolean).length
      const draw = () => {
        const v = -70 + 8 * net(), fires = v >= -55
        svg.replaceChildren()
        const ins = [['GO 1', 0, 'e', 0], ['GO 2', 1, 'e', 1], ['GO 3', 2, 'e', 2], ['STOP 1', 3, 'i', 0], ['STOP 2', 4, 'i', 1]]
        ins.forEach(([nm, k, t, j]) => { const on = (t === 'e' ? S.e : S.i)[j], col = t === 'e' ? BLUE : ROSE, y = 30 + k * 36; svg.append(ns('line', { x1: 80, y1: y, x2: 280, y2: 105, stroke: on ? col : DIM, 'stroke-width': on ? 3 : 1.5 }), ns('circle', { cx: 60, cy: y, r: 16, fill: on ? col : '#101a30', stroke: col }), txt(ns, 60, y + 4, nm.replace(' ', ''), { 'text-anchor': 'middle', fill: on ? '#04101f' : col, 'font-size': 9 })) })
        svg.append(ns('circle', { cx: 300, cy: 105, r: 34, fill: fires ? CYAN : '#14305c', stroke: BLUE, 'stroke-width': 3, filter: fires ? 'drop-shadow(0 0 14px #22d3ee)' : '' }), txt(ns, 300, 109, fires ? 'FIRES!' : 'quiet', { 'text-anchor': 'middle', fill: fires ? '#04101f' : '#8c9ebf', 'font-size': 12 }))
        if (fires) svg.append(ns('line', { x1: 334, y1: 105, x2: 440, y2: 105, stroke: CYAN, 'stroke-width': 4 }))
        vm.textContent = `Voltage: ${v} mV   |   net inputs: ${net() >= 0 ? '+' : ''}${net()}   |   threshold: -55 mV`
        ctx.refresh()
      }
      const eval_ = () => {
        const f = -70 + 8 * net() >= -55
        if (f && S.i.every(x => !x) && S.e.filter(Boolean).length >= 2) ctx.mark('fire')
        if (f) { if (S.i.some(Boolean) && S.e.every(Boolean) && S.i.filter(Boolean).length === 1) ctx.mark('math') } else if (S.i.some(Boolean) && S.e.some(Boolean)) ctx.mark('stop')
        ctx.result(f ? 'success' : 'idle', f ? 'It fires' : 'It stays quiet', f ? 'The sum of inputs reached the threshold, so the spike goes out.' : 'The sum is below the threshold, so nothing leaves.')
      }
      const sw = (t, j, nm) => h('button', { class: 'gk-btn ghost', 'data-testid': `in-${t}${j}`, onclick: e => { const arr = t === 'e' ? S.e : S.i; arr[j] = !arr[j]; e.target.classList.toggle('on', arr[j]); e.target.style.background = arr[j] ? (t === 'e' ? BLUE : ROSE) : ''; e.target.style.color = arr[j] ? '#04101f' : ''; draw(); eval_() } }, nm)
      const reset = h('button', { class: 'gk-link', 'data-testid': 'sreset', onclick: () => { S.e = [false, false, false]; S.i = [false, false]; document.querySelectorAll('[data-testid^="in-"]').forEach(b => { b.style.background = ''; b.style.color = '' }); draw() } }, 'Switch everything off')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, vm), h('div', { class: 'gk-row' }, sw('e', 0, 'GO 1'), sw('e', 1, 'GO 2'), sw('e', 2, 'GO 3'), sw('i', 0, 'STOP 1'), sw('i', 1, 'STOP 2'), reset)), quizBox)
      ctx.quiz(quizBox, [{ q: 'A neuron gets 4 GO inputs and 3 STOP inputs. Does it fire?', correct: 0, options: [
        { text: 'No, the net is only +1, below the +2 needed', why: 'Right. 4 minus 3 is +1, so -70 + 8 = -62 mV, below the -55 threshold.' },
        { text: 'Yes, GO always wins', why: 'No. STOP inputs subtract. The soma just does the math.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Do the subtraction, then compare with +2.') })
      draw(); ctx.result('idle', 'All inputs are off', 'Switch on some GO inputs.')
    }
  })

  /* 6. PLASTICITY */
  const PL = { w: 1, alone: false }
  M.push({
    id: 'plasticity', title: 'Practice wires the brain', goal: 'Plasticity: connections strengthen with use and fade without it.', teaches: 'Synaptic plasticity, Hebbian learning, use it or lose it',
    job: 'Order up: train a connection between two neurons, then let it rot. This is literally how you learn.',
    intro: 'Your brain does not store memories like a hard drive. It re-wires. The more two neurons talk, the louder their connection gets.',
    concepts: ['plasticity', 'neural-code', 'brain-regions'],
    steps: [
      { id: 'train', text: 'Practice until the connection strength reaches 6', how: () => `Press "Practice together". Strength now: ${PL.w}.` },
      { id: 'alone', text: 'Make neuron A fire alone and see if it strengthens', how: 'Press "A fires alone". Watch the strength.' },
      { id: 'forget', text: 'Skip a few weeks until the strength drops under 3', how: () => `Press "Skip a week". Strength now: ${PL.w}.` },
      { id: 'quiz', text: 'Answer the question', how: 'One question about learning.' },
    ],
    tea: [
      { title: 'Fire together, wire together', text: 'When neuron A repeatedly helps make neuron B fire, the synapse between them gets stronger: more receptors, bigger terminals. Neuroscientists summarize it as "cells that fire together wire together". Every time you practiced, the line got thicker.' },
      { title: 'Alone does not count', text: 'When A fired without B, nothing was strengthened. The change needs both cells active around the same time. That is why random exposure teaches less than focused practice.' },
      { title: 'Use it or lose it', text: 'Skip the practice and the connection weakens. Connections you stop using get pruned. This is not a flaw, it is the brain clearing space for what you actually need.' },
      { title: 'Why BCI people care', text: 'Plasticity is why people can learn to control a cursor with their brain: the brain adapts to the decoder. It is also why BCI performance improves with practice, and why you need to recalibrate sometimes. You will see this in the finale.' },
    ],
    learned: ['Connections strengthen when two neurons fire together.', 'Without practice, connections fade.', 'Plasticity is why practice works and why BCIs can be learned.'],
    hints: ['Press Practice about five times.', 'A fires alone changes nothing.', 'Each skipped week removes strength.'],
    build(ctx) {
      const { h, ns } = ctx
      PL.w = 1
      const svg = ns('svg', { viewBox: '0 0 460 150', class: 'gk-svg' }), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'strength' })
      const draw = (pulseA, pulseB) => {
        svg.replaceChildren(ns('line', { x1: 100, y1: 75, x2: 360, y2: 75, stroke: CYAN, 'stroke-width': 1 + PL.w * 1.4, 'stroke-linecap': 'round', opacity: .4 + PL.w * .06 }),
          ns('circle', { cx: 80, cy: 75, r: 34, fill: pulseA ? CYAN : '#14305c', stroke: BLUE, 'stroke-width': 3 }), txt(ns, 80, 79, 'A', { 'text-anchor': 'middle', fill: pulseA ? '#04101f' : '#e0ebff', 'font-size': 14 }),
          ns('circle', { cx: 380, cy: 75, r: 34, fill: pulseB ? CYAN : '#14305c', stroke: VIO, 'stroke-width': 3 }), txt(ns, 380, 79, 'B', { 'text-anchor': 'middle', fill: pulseB ? '#04101f' : '#e0ebff', 'font-size': 14 }),
          txt(ns, 230, 60, 'connection strength ' + PL.w + ' / 10', { 'text-anchor': 'middle', fill: CYAN }))
        tag.textContent = `Strength: ${PL.w} / 10  |  When A fires, B responds ${Math.min(100, PL.w * 10)}% of the time`
        ctx.refresh()
      }
      const flash = (a, b) => { draw(a, b); setTimeout(() => { if (ctx.el.isConnected) draw(false, b && !a ? false : b) }, 350); setTimeout(() => { if (ctx.el.isConnected) draw(false, false) }, 700) }
      const train = h('button', { class: 'gk-btn', 'data-testid': 'train', onclick: () => { PL.w = Math.min(10, PL.w + 1); draw(true, true); setTimeout(() => ctx.el.isConnected && draw(false, false), 400); ctx.result('success', `Strength ${PL.w}`, 'Both cells fired together, so the synapse got stronger.'); if (PL.w >= 6) ctx.mark('train') } }, 'Practice together')
      const alone = h('button', { class: 'gk-btn ghost', 'data-testid': 'alone', onclick: () => { draw(true, false); setTimeout(() => ctx.el.isConnected && draw(false, false), 400); ctx.result('fault', 'Nothing changed', 'A fired but B did not, so there was nothing to link. The strength stayed at ' + PL.w + '.'); ctx.mark('alone') } }, 'A fires alone')
      const skip = h('button', { class: 'gk-btn ghost', 'data-testid': 'skip', onclick: () => { PL.w = Math.max(0, PL.w - 2); draw(false, false); ctx.result('idle', `Strength ${PL.w}`, 'A week without practice and the connection got weaker. Use it or lose it.'); if (PL.w < 3) ctx.mark('forget') } }, 'Skip a week')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), h('div', { class: 'gk-row' }, train, alone, skip)), quizBox)
      ctx.quiz(quizBox, [{ q: 'Why does practice make a skill easier?', correct: 1, options: [
        { text: 'You grow new neurons for every skill', why: 'Mostly not. Adults mainly re-wire the neurons they already have.' },
        { text: 'The connections between neurons that fire together get stronger', why: 'Yes. That is plasticity, and it is why spaced practice works.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Think thicker lines between cells that fire together.') })
      draw(false, false); ctx.result('idle', 'A weak connection', 'Practice to thicken it.')
    }
  })

  /* 7. BRAIN REGIONS */
  const REG = {
    frontal: ['Frontal lobe', 'planning, decisions, personality and starting movement'],
    parietal: ['Parietal lobe', 'touch, body position and spatial awareness'],
    temporal: ['Temporal lobe', 'hearing, language understanding and some memory'],
    occipital: ['Occipital lobe', 'vision'],
    cerebellum: ['Cerebellum', 'balance and smooth, practiced movement'],
    hippocampus: ['Hippocampus', 'forming new long-term memories']
  }
  M.push({
    id: 'regions', title: 'Map the brain', goal: 'Frontal, parietal, temporal, occipital, cerebellum, hippocampus.', teaches: 'Brain regions and their jobs',
    job: 'Order up: six clicks on a brain map. Each question gives a job, you click the region that does it.',
    intro: 'The brain is a team of specialists sharing one skull. Learn who does what and you can read most neuroscience headlines.',
    concepts: ['brain-regions', 'cortex-pyramidal', 'motor-imagery'],
    steps: [
      { id: 'frontal', text: 'Click the region for planning and decisions', how: 'Front of the head, behind the forehead.' },
      { id: 'parietal', text: 'Click the region for touch and body sense', how: 'Top and back of the brain.' },
      { id: 'temporal', text: 'Click the region for hearing and language', how: 'Near the ears, the lower middle lobe.' },
      { id: 'occipital', text: 'Click the region for vision', how: 'The very back of the head.' },
      { id: 'cerebellum', text: 'Click the region for balance and smooth movement', how: 'The little brain tucked under the back.' },
      { id: 'hippocampus', text: 'Click the region that forms new memories', how: 'The small seahorse shape deep in the temporal lobe.' },
    ],
    tea: [
      { title: 'Specialists, not a blob', text: 'Different regions handle different jobs. Vision lives at the back, in the occipital lobe, which is why a hit to the back of the head can make you see stars. Touch and body maps live in the parietal lobe, and planning lives up front.' },
      { title: 'The cerebellum is small but mighty', text: 'It is about 10 percent of the brain\'s volume but holds more than half of its neurons. It smooths out movements you have practiced, like riding a bike or typing.' },
      { title: 'The hippocampus is the memory writer', text: 'It does not store your memories forever, it files new ones. People with hippocampal damage can remember childhood but cannot form new memories. Plot twist: it is also one of the places where new neurons are born in adults.' },
      { title: 'Why BCI cares', text: 'Motor BCIs listen to the motor cortex at the back of the frontal lobe, and that is where "I want to move my hand" is written. Region choice is half of building a BCI.' },
    ],
    learned: ['Different regions do different jobs.', 'Vision is in the occipital lobe, touch in the parietal lobe.', 'The hippocampus writes new memories.'],
    hints: ['Occipital is the back, frontal is the front.', 'Temporal is near the ear.', 'The hippocampus is the small seahorse inside.'],
    build(ctx) {
      const { h, ns } = ctx
      const order = ['frontal', 'parietal', 'temporal', 'occipital', 'cerebellum', 'hippocampus']; let q = 0
      const svg = ns('svg', { viewBox: '0 0 420 270', class: 'gk-svg' }), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'qlabel' }, 'Question 1 of 6')
      const shape = { frontal: [120, 110, 90, 70, BLUE], parietal: [235, 85, 80, 58, VIO], occipital: [335, 125, 58, 58, CYAN], temporal: [210, 175, 100, 38, MINT], cerebellum: [335, 215, 52, 28, ROSE], hippocampus: [212, 160, 28, 12, '#ffd166'] }
      const found = new Set()
      const draw = () => {
        svg.replaceChildren(); order.forEach(id => { const [x, y, rx, ry, col] = shape[id], el = ns('ellipse', { cx: x, cy: y, rx, ry, fill: col, opacity: found.has(id) ? .75 : .3, stroke: col, 'stroke-width': 2 }); el.setAttribute('data-testid', 'reg-' + id); click(el, () => pick(id)); svg.append(el); if (found.has(id)) svg.append(txt(ns, x, y + 4, REG[id][0], { 'text-anchor': 'middle', fill: '#04101f', 'font-size': 10, 'pointer-events': 'none' })) })
      }
      function pick(id) {
        const [nm, job] = REG[id]
        if (q >= 6) { ctx.result('idle', nm, 'Does: ' + job + '.'); return }
        if (id === order[q]) { found.add(id); ctx.mark(id); ctx.result('success', nm + ': correct', 'It handles ' + job + '.'); q++; tag.textContent = q < 6 ? `Question ${q + 1} of 6` : 'All regions found!'; draw() }
        else ctx.mistake('reg-' + id, `That is the ${nm.toLowerCase()}, which handles ${job}. Look for the region that matches the question.`)
      }
      draw(); ctx.el.append(h('div', { class: 'gk-lab' }, tag, svg)); ctx.result('idle', 'Click a region', 'Answer the glowing step.')
    }
  })

  /* 8. BCI FINALE */
  const B = { x: 0, y: 2, noise: 0.15, drift: false, tried: new Set(), err: false, recal: false, steps: 0 }
  const DIRS = { up: [0, -1, 'Up'], right: [1, 0, 'Right'], down: [0, 1, 'Down'], left: [-1, 0, 'Left'] }
  M.push({
    id: 'bci', title: 'Read a mind', goal: 'A tiny brain-computer interface: decode neurons into cursor moves.', teaches: 'Neural tuning, decoding, noise, recalibration',
    job: 'Order up: build a baby BCI. Each neuron prefers one direction, you decode their firing to move a cursor, then watch the implant degrade.',
    intro: 'This is the real thing, simplified. Neurons in the motor cortex fire most for one preferred direction. If you can read who is shouting loudest, you can move a cursor with thoughts.',
    concepts: ['neural-code', 'motor-imagery', 'invasive-bci', 'bci-types'],
    steps: [
      { id: 'tune', text: 'Try all four intents and see which neuron fires most', how: () => `Press the four intent buttons. Tried: ${B.tried.size} / 4.` },
      { id: 'reach', text: 'Use your intent to move the cursor onto the target', how: 'Cursor is the blue square, target is the green square. Think Right until you reach it.' },
      { id: 'drift', text: 'Let scar tissue build up and watch decoding errors', how: 'Press "Let scar tissue build up", then keep pressing intents until it moves the wrong way.' },
      { id: 'recal', text: 'Recalibrate and get the clean signal back', how: 'Press "Recalibrate the decoder".' },
    ],
    tea: [
      { title: 'Neurons have favorite directions', text: 'In the motor cortex, each neuron fires most for one direction of movement and less for others, like a favorite song. That is called tuning. In your demo, 4 neurons preferred up, right, down and left. The loudest one tells you the intent.' },
      { title: 'Decoding is just reading the loudest voice', text: 'The decoder looks at all firing rates and picks the strongest. Real decoders are fancier (vectors, Kalman filters, neural networks), but the idea is the same. This is how people with paralysis have controlled cursors and robot arms with implanted electrode arrays.' },
      { title: 'Noise is the enemy', text: 'Firing is never exactly the same twice. When scar tissue builds up around an electrode, the signal gets weaker and noisier and the decoder starts making mistakes. That is a real problem for implants over months and years.' },
      { title: 'Recalibration and plasticity', text: 'Fixing it usually means retraining the decoder. Meanwhile the brain adapts too, remember plasticity? BCI use is a two-way learning loop between brain and software. For non-invasive EEG BCIs (see the NeuroGuide BCI section) the same ideas apply, only the signal is much blurrier.' },
    ],
    learned: ['Motor neurons have preferred directions (tuning).', 'A decoder reads the loudest neuron to guess intent.', 'Noise and scar tissue break decoders, so implants need recalibration.'],
    hints: ['Each neuron fires hardest for its own direction.', 'The target is to the right of the cursor.', 'In drift mode the decoder sometimes picks a neighbor, keep trying intents.'],
    build(ctx) {
      const { h, ns } = ctx
      Object.assign(B, { x: 0, y: 2, noise: 0.15, drift: false, tried: new Set(), err: false, recal: false })
      const bars = h('div', { class: 'gk-row', style: 'gap:14px' }), grid = ns('svg', { viewBox: '0 0 350 150', class: 'gk-svg' })
      const names = ['up', 'right', 'down', 'left']
      const rates = { up: 10, right: 10, down: 10, left: 10 }
      const drawBars = () => { bars.replaceChildren(...names.map(n => h('div', { style: 'flex:1;min-width:70px' }, h('div', { class: 'gk-tag' }, DIRS[n][2] + ' neuron: ' + Math.round(rates[n]) + ' Hz'), h('div', { class: 'gk-progress', style: 'flex:none;width:100%;height:12px;margin-top:4px' }, h('i', { style: `width:${Math.min(100, rates[n])}%;background:${CYAN}` }))))) }
      const target = [6, 2]
      const drawGrid = () => {
        grid.replaceChildren()
        for (let x = 0; x < 7; x++) for (let y = 0; y < 5; y++) grid.append(ns('rect', { x: 8 + x * 48, y: 6 + y * 28, width: 44, height: 24, rx: 4, fill: '#101a30', stroke: DIM }))
        grid.append(ns('rect', { x: 8 + target[0] * 48, y: 6 + target[1] * 28, width: 44, height: 24, rx: 4, fill: MINT, opacity: .8 }), ns('rect', { x: 14 + B.x * 48, y: 10 + B.y * 28, width: 32, height: 16, rx: 3, fill: BLUE, stroke: '#fff', 'data-testid': 'cursor' }))
      }
      const intent = d => h('button', { class: 'gk-btn', 'data-testid': 'intent-' + d, onclick: () => {
        B.tried.add(d)
        const sd = B.drift ? .5 : B.noise
        names.forEach(n => { rates[n] = Math.max(0, Math.min(100, 10 + (n === d ? 45 : 0) + (Math.random() - .5) * 2 * sd * 120 * (B.drift ? 1.2 : 1))) })
        drawBars()
        let pick = names.reduce((a, n) => (rates[n] > rates[a] ? n : a), names[0])
        const wrong = pick !== d
        if (wrong) { B.err = true; ctx.mistake('decode-' + d, `You thought ${DIRS[d][2]}, the decoder read ${DIRS[pick][2]}. Noise made the wrong neuron the loudest.`, 'sass'); if (B.drift) ctx.mark('drift') }
        const [dx, dy] = DIRS[pick]; B.x = Math.max(0, Math.min(6, B.x + dx)); B.y = Math.max(0, Math.min(4, B.y + dy)); drawGrid()
        if (B.tried.size >= 4) ctx.mark('tune')
        if (!wrong) ctx.result('success', `Decoded: ${DIRS[pick][2]}`, `The ${DIRS[pick][2].toLowerCase()} neuron fired loudest, so the cursor moved ${DIRS[pick][2].toLowerCase()}.`)
        if (B.x === target[0] && B.y === target[1]) { ctx.mark('reach'); ctx.cheer('You moved a cursor with simulated neurons. Welcome to the real field.') }
        ctx.refresh()
      } }, DIRS[d][2] === 'Up' ? '↑ Think Up' : DIRS[d][2] === 'Down' ? '↓ Think Down' : DIRS[d][2] === 'Left' ? '← Think Left' : '→ Think Right')
      const scar = h('button', { class: 'gk-btn ghost', 'data-testid': 'scar', onclick: () => { B.drift = true; ctx.result('fault', 'Scar tissue grew', 'The electrode signal is weaker and noisier. Keep sending intents and watch for wrong reads.') } }, 'Let scar tissue build up')
      const recal = h('button', { class: 'gk-btn ghost', 'data-testid': 'recal', onclick: () => { B.drift = false; B.noise = .15; ctx.result('success', 'Recalibrated', 'The decoder was retrained on fresh data and the neurons read cleanly again.'); if (B.err) ctx.mark('recal') } }, 'Recalibrate the decoder')
      const home = h('button', { class: 'gk-link', onclick: () => { B.x = 0; B.y = 2; drawGrid() } }, 'Move the cursor back to the start')
      ctx.el.append(h('div', { class: 'gk-lab' }, bars, grid, h('div', { class: 'gk-row' }, intent('up'), intent('right'), intent('down'), intent('left')), h('div', { class: 'gk-row' }, scar, recal, home)))
      drawBars(); drawGrid(); ctx.result('idle', 'Four neurons, one cursor', 'Press an intent and watch the neurons.')
    }
  })

  return M
})()
