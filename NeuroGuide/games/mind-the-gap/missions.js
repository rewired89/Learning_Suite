/* MIND THE GAP: neuroscience missions for NeuroGuide. Gossip voice, no em dashes. */
const NEURO_MISSIONS = (() => {
  const M = []
  const BLUE = '#4d9bff', VIO = '#8b7bff', CYAN = '#22d3ee', MINT = '#2ee6a6', ROSE = '#ff7a90', DIM = '#2a3a5c', GOLD = '#ffd166'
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

  /* ============ CHAPTER 4: BRAINWAVES AND EEG ============ */
  const rnd = () => Math.random()
  const tick = (ctx, ms, fn) => { const iv = setInterval(() => { if (!ctx.el.isConnected) { clearInterval(iv); return } fn() }, ms); return iv }
  const slider = (h, id, min, max, step, val, onIn) => h('input', { type: 'range', min, max, step, value: val, class: 'gk-range', 'data-testid': id, oninput: e => onIn(+e.target.value) })
  const trace = (fn, n, w, y0, k) => Array.from({ length: n + 1 }, (_, i) => `${(i / n) * w},${y0 - fn(i / n) * k}`).join(' ')
  const goertzel = (sig, fs, f) => { const w = 2 * Math.PI * f / fs, c = 2 * Math.cos(w); let s1 = 0, s2 = 0; for (const x of sig) { const s = x + c * s1 - s2; s2 = s1; s1 = s } return Math.sqrt(s1 * s1 + s2 * s2 - c * s1 * s2) * 2 / sig.length }

  /* 10. WHAT EEG MEASURES */
  const EW = { n: 1, skull: false, big: false, blur: false, tried: false }
  M.push({
    id: 'eegwhat', title: 'What EEG really sees', goal: 'EEG is millions of neurons shouting in sync, heard through the skull.', teaches: 'EEG, microvolts, pyramidal neurons, synchrony, volume conduction',
    job: 'Order up: record from the scalp. One neuron is invisible. A crowd firing together is not. Then add the skull and see why EEG is blurry.',
    intro: `Okay so EEG stands for electroencephalography, a long word for "writing down the brain's electricity". Electrodes on the scalp pick up tiny voltages measured in microvolts (µV), a millionth of a volt. Your phone battery is millions of times stronger. So how does EEG see anything at all? Let us find out.`,
    concepts: ['what-eeg-measures', 'eeg-vs-other-methods', 'frequency-bands'],
    steps: [
      { id: 'one', text: 'Record from just 1 neuron and see what the electrode gets', how: 'Leave the slider at 1 neuron and press "Record". The trace is basically flat.' },
      { id: 'crowd', text: 'Raise the crowd to 10,000 neurons firing together and record again', how: 'Slide up to 10,000 and press "Record". Now a real wave appears.' },
      { id: 'mess', text: 'Make the crowd fire out of sync and record', how: 'Press "Fire out of sync" and record. The waves cancel each other out.' },
      { id: 'skull', text: 'Add the skull and see the signal smear', how: 'Press "Add the skull and scalp" and look at how soft the wave gets.' },
      { id: 'quiz', text: 'Answer the question', how: 'Why does EEG need many neurons?' },
    ],
    tea: [
      { title: 'One neuron whispers, a crowd shouts', text: `A single neuron creates a voltage far too tiny to be seen from outside the head. EEG only sees what thousands to millions of neurons do at the same time. The big ones that count are pyramidal neurons, tall cells lined up side by side like trees in a forest, all pointing the same way, so their tiny electric fields add up instead of cancel.` },
      { title: 'Sync is everything', text: `When you made the crowd fire out of sync, the waves cancelled and the trace went flat again. Same number of neurons, no signal. EEG is a measure of synchrony, not of how many spikes happen. That is why brain rhythms (slow waves like alpha) are so visible: they are big crowds ticking together.` },
      { title: 'The skull is a blurry window', text: `Between the neurons and the electrode sit fluid, bone and skin. They smear the signal, so one electrode hears a wide area (this is called volume conduction). Also, the bone weakens it a lot: real EEG is only about 10 to 100 µV. That is why EEG is great at timing (milliseconds) but bad at telling you exactly where something happened.` },
      { title: 'Where EEG sits in the family', text: `EEG is cheap, safe and fast, but blurry. MEG hears magnetic fields, fMRI watches blood flow (slow), and an implant touching the brain is sharp but needs surgery. A wearable BCI uses EEG because you can put it on in a minute. Next, the language of brainwaves: the bands.` },
    ],
    learned: ['EEG measures microvolts from millions of neurons firing in sync.', 'Out-of-sync neurons cancel out, so EEG measures synchrony.', 'The skull smears the signal, so EEG is fast but blurry.'],
    hints: ['One neuron is far too small to see.', 'Sync matters more than the count.', 'The skull smooths and shrinks the wave.'],
    build(ctx) {
      const { h, ns } = ctx
      Object.assign(EW, { n: 1, skull: false, sync: true, t: 0 })
      const svg = ns('svg', { viewBox: '0 0 460 190', class: 'gk-svg' }), line = ns('polyline', { fill: 'none', stroke: CYAN, 'stroke-width': 2.5 }), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'ew-tag' })
      svg.append(ns('line', { x1: 0, x2: 460, y1: 95, y2: 95, stroke: DIM }), txt(ns, 6, 14, 'scalp electrode (scale: +/- 100 microvolts)'), line)
      const amp = () => { const gain = EW.sync ? EW.n : Math.sqrt(EW.n); return Math.min(80, gain * 0.012 * (EW.skull ? 0.55 : 1) * 3 + 0.4) }
      let rec = false
      const draw = () => {
        const a = amp(), blur = EW.skull ? 0.0 : 1
        line.setAttribute('points', trace(t => a * (Math.sin(2 * Math.PI * (4 + (EW.skull ? 0 : 1)) * t + EW.t) + (EW.skull ? 0 : .35 * Math.sin(2 * Math.PI * 17 * t + EW.t * 2))) + (rec ? (rnd() - .5) * .8 : 0), 230, 460, 95, 1))
        tag.textContent = `${EW.n.toLocaleString()} neurons, ${EW.sync ? 'in sync' : 'out of sync'} | skull: ${EW.skull ? 'ON' : 'OFF'} | signal size: ${a.toFixed(1)} µV`
        ctx.refresh()
      }
      tick(ctx, 80, () => { EW.t += .35; draw() })
      const recBtn = h('button', { class: 'gk-btn', 'data-testid': 'ew-rec', onclick: () => {
        rec = true; setTimeout(() => { rec = false }, 600); const a = amp()
        if (EW.sync && EW.n <= 1) { ctx.mark('one'); ctx.result('fault', 'Practically nothing', 'One neuron makes about 0.4 µV at the scalp. The noise is bigger than that.') }
        if (EW.sync && EW.n >= 10000) { ctx.mark('crowd'); ctx.result('success', `A clear wave: ${a.toFixed(1)} µV`, 'Thousands of neurons shouting together finally add up to something visible.') }
        if (!EW.sync && EW.n >= 10000) { ctx.mark('mess'); ctx.result('fault', 'Cancelled out', 'Same crowd, but out of sync. Their tiny fields cancel and the trace is nearly flat.') } } }, 'Record')
      const sync = h('button', { class: 'gk-btn ghost', 'data-testid': 'ew-sync', onclick: () => { EW.sync = !EW.sync; sync.textContent = EW.sync ? 'Fire out of sync' : 'Fire in sync again'; draw() } }, 'Fire out of sync')
      const skull = h('button', { class: 'gk-btn ghost', 'data-testid': 'ew-skull', onclick: () => { EW.skull = !EW.skull; if (EW.skull) ctx.mark('skull'); skull.textContent = EW.skull ? 'Take the skull off' : 'Add the skull and scalp'; draw() } }, 'Add the skull and scalp')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), h('div', { class: 'gk-row' }, h('div', { style: 'flex:1;min-width:220px' }, h('div', { class: 'gk-tag' }, 'How many neurons'), slider(h, 'ew-n', 0, 4, .25, 0, v => { EW.n = Math.round(10 ** v); draw() })), recBtn, sync, skull)), quizBox)
      ctx.quiz(quizBox, [{ q: 'Why can EEG not see a single neuron?', correct: 1, options: [{ text: 'Neurons are not electrical', why: 'They are. Each one makes a voltage.' }, { text: 'One neuron makes a voltage far too small after the skull, only big synchronized crowds add up enough', why: 'Yes. EEG sees summed activity of many neurons, and only when they fire together.' }, { text: 'The electrodes are too heavy', why: 'It is about signal size, not weight.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Think about the size of one neuron voltage compared with a crowd.') })
      draw(); ctx.result('idle', 'Scalp electrode on', 'Press Record with 1 neuron.')
    }
  })

  /* 11. THE FIVE BANDS */
  const BD = { f: 10, seen: new Set() }
  const BANDS = [['Delta', .5, 4, 'deep sleep', ROSE], ['Theta', 4, 8, 'drowsy, daydreaming, memory', VIO], ['Alpha', 8, 13, 'relaxed, eyes closed', CYAN], ['Beta', 13, 30, 'awake, focused, thinking', MINT], ['Gamma', 30, 100, 'fast local processing', BLUE]]
  const bandOf = f => BANDS.find(b => f >= b[1] && f < b[2]) || BANDS[4]
  M.push({
    id: 'bands', title: 'Tune the five bands', goal: 'Delta, theta, alpha, beta and gamma, by frequency.', teaches: 'Frequency in Hz, the five EEG bands, brain states',
    job: 'Order up: turn a frequency dial and learn which brainwave band each speed belongs to, and what state of mind it usually matches.',
    intro: `Okay so frequency means how many wave humps happen each second, measured in hertz (Hz). 10 Hz is ten humps per second. EEG people sorted brain waves into five bands by speed, and gave them Greek letters. Slow means sleepy, fast means busy. Turn the dial.`,
    concepts: ['frequency-bands', 'delta-theta', 'alpha-rhythm'],
    steps: [
      { id: 'delta', text: 'Find delta, the slowest band (under 4 Hz)', how: 'Slide the frequency down to 2 Hz or below.' },
      { id: 'alpha', text: 'Find alpha (8 to 13 Hz)', how: 'Slide to 10 Hz.' },
      { id: 'beta', text: 'Find beta (13 to 30 Hz)', how: 'Slide to 20 Hz.' },
      { id: 'gamma', text: 'Find gamma, the fastest band (above 30 Hz)', how: 'Slide to 40 Hz or higher.' },
      { id: 'quiz', text: 'Answer the question', how: 'Which band for deep sleep?' },
    ],
    tea: [
      { title: 'Frequency decides the band', text: `Delta is under 4 Hz, theta 4 to 8, alpha 8 to 13, beta 13 to 30 and gamma above 30. Remember the order with "Don't Tell Anyone Brain Gossip", or just remember: slower is sleepier. A real EEG is a mix of all of them at once, with different ones louder at different times.` },
      { title: 'What each band is linked to', text: `Delta: deep, dreamless sleep. Theta: drowsiness, daydreaming and memory work. Alpha: relaxed and awake, especially with eyes closed. Beta: alert, focused, thinking and also movement planning. Gamma: very fast local activity, popular in headlines and easy to confuse with muscle noise.` },
      { title: 'Careful with the horoscope version', text: `Bands are loose labels, not mind-reading. Alpha does not mean "calm" in every situation, and one band is never one feeling. They are tendencies measured over seconds, in particular brain areas, and they change from person to person.` },
      { title: 'Why BCI people love them', text: `A BCI picks a band at a place and watches its power rise and fall. Alpha is easy to control, and mu and beta over the motor area change when you imagine moving. You will do both in the next lessons.` },
    ],
    learned: ['Delta under 4 Hz, theta 4 to 8, alpha 8 to 13, beta 13 to 30, gamma above 30.', 'Slower waves tend to go with sleep, faster with alert thinking.', 'Bands are tendencies, not mind-reading.'],
    hints: ['Under 4 Hz is delta.', 'Alpha is right around 10 Hz.', 'Gamma starts at 30 Hz.'],
    build(ctx) {
      const { h, ns } = ctx
      BD.f = 10
      const svg = ns('svg', { viewBox: '0 0 460 150', class: 'gk-svg' }), line = ns('polyline', { fill: 'none', stroke: CYAN, 'stroke-width': 2.5 }), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'bd-tag' }), row = h('div', { class: 'gk-row' })
      svg.append(ns('line', { x1: 0, x2: 460, y1: 75, y2: 75, stroke: DIM }), txt(ns, 6, 14, 'one second of EEG'), line)
      const draw = () => {
        const b = bandOf(BD.f); line.setAttribute('points', trace(t => Math.sin(2 * Math.PI * BD.f * t), 460, 460, 75, 48)); line.setAttribute('stroke', b[4])
        tag.textContent = `${BD.f} Hz | band: ${b[0]} | usually: ${b[3]}`
        row.replaceChildren(...BANDS.map(x => h('span', { class: 'gk-tag', style: `border-color:${x[4]};${x === b ? 'background:' + x[4] + '33' : ''}` }, `${x[0]} ${x[1]}-${x[2] > 90 ? '+' : x[2]}`)))
        if (BD.f <= 2) ctx.mark('delta'); if (BD.f >= 9 && BD.f <= 12) ctx.mark('alpha'); if (BD.f >= 14 && BD.f <= 28) ctx.mark('beta'); if (BD.f >= 31) ctx.mark('gamma'); ctx.refresh()
      }
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), row, h('div', { class: 'gk-row' }, h('div', { style: 'flex:1;min-width:240px' }, h('div', { class: 'gk-tag' }, 'Frequency (Hz)'), slider(h, 'bd-f', 1, 45, 1, BD.f, v => { BD.f = v; draw() })))), quizBox)
      ctx.quiz(quizBox, [{ q: 'Which band do you mostly see in deep, dreamless sleep?', correct: 0, options: [{ text: 'Delta (under 4 Hz)', why: 'Yes. Slow, big, lazy waves.' }, { text: 'Beta (13 to 30 Hz)', why: 'Beta goes with being alert and busy.' }, { text: 'Gamma (above 30 Hz)', why: 'Gamma is fast, local activity, the opposite of sleep.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Slower is sleepier.') })
      draw(); ctx.result('idle', '10 Hz, alpha', 'Slide the dial.')
    }
  })

  /* 12. ALPHA: CLOSE YOUR EYES */
  const AL = { closed: false, t: 0, buf: [], open0: 0, closed0: 0 }
  M.push({
    id: 'alpha', title: 'Close your eyes', goal: 'Alpha rises when you close your eyes. The oldest EEG trick.', teaches: 'Alpha rhythm, Berger effect, band power, baseline vs state',
    job: 'Order up: record from the back of the head with eyes open, then eyes closed, and measure how much 10 Hz power appears.',
    intro: `Okay so in 1929 a German psychiatrist named Hans Berger noticed a funny thing: close your eyes and a big 10 Hz wave appears at the back of your head. That is alpha. It is the easiest brain rhythm to see, which makes it the "hello world" of EEG. The meter below measures the 10 Hz power, which is just how strong that wave is.`,
    concepts: ['alpha-rhythm', 'frequency-bands', 'ten-twenty-system'],
    steps: [
      { id: 'base', text: 'Record 3 seconds with eyes OPEN to get a baseline', how: 'Leave eyes open and wait until the baseline says it is saved.' },
      { id: 'closed', text: 'Close your eyes and watch the alpha power rise', how: 'Press "Close eyes" and wait a few seconds. Power should at least double.' },
      { id: 'again', text: 'Open your eyes again and watch it drop', how: 'Press "Open eyes".' },
      { id: 'quiz', text: 'Answer the question', how: 'Where does alpha show up strongest?' },
    ],
    tea: [
      { title: 'The oldest trick in EEG', text: `With eyes open, the visual part of your brain is busy processing what you see, so its neurons fire in messy, independent patterns. Close your eyes and that part of the brain goes idle, and starts ticking together at about 10 Hz. A crowd in sync is exactly what EEG can see, so alpha jumps up.` },
      { title: 'Baseline matters', text: `You first recorded a baseline, the power with eyes open. Everything in EEG is compared against a baseline, because every person and every electrode has different sizes of signal. The rise (here two to five times) is the meaningful part, not the raw number.` },
      { title: 'Power is just wave strength', text: `The meter used a calculation that picks out how much 10 Hz is in the signal (the Fourier idea you will meet in signal processing). More alpha means a taller 10 Hz wave. It is the same thing as band power, the main feature a simple BCI uses.` },
      { title: 'Why it is a perfect first BCI', text: `You can control it on purpose by closing your eyes, so many beginner projects turn alpha into a switch: eyes closed, light on. It is also the test everyone uses to check that an EEG amplifier is working. Alpha mostly shows at the back of the head (occipital).` },
    ],
    learned: ['Alpha (about 10 Hz) grows when you close your eyes.', 'Always compare against a baseline.', 'Band power is how strong a certain frequency is.'],
    hints: ['Baseline first, with eyes open.', 'Eyes closed gives the big rise.', 'Alpha lives at the back of the head.'],
    build(ctx) {
      const { h, ns } = ctx
      Object.assign(AL, { closed: false, t: 0, buf: [], base: 0, held: 0, ch: 0, up: false })
      const svg = ns('svg', { viewBox: '0 0 460 150', class: 'gk-svg' }), line = ns('polyline', { fill: 'none', stroke: CYAN, 'stroke-width': 2 }), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'al-tag' }), bar = h('div', { style: 'height:16px;background:#0a101c;border:1px solid var(--border);border-radius:8px;overflow:hidden' }, h('div', { 'data-testid': 'al-bar', style: 'height:100%;width:0;background:linear-gradient(90deg,#22d3ee,#4d9bff)' }))
      svg.append(ns('line', { x1: 0, x2: 460, y1: 75, y2: 75, stroke: DIM }), txt(ns, 6, 14, 'back of the head (occipital), last 1.5 seconds'), line)
      const FS = 100; let k = 0
      tick(ctx, 50, () => {
        for (let i = 0; i < 5; i++) { const t = k++ / FS, a = AL.closed ? (AL.ch < 20 ? 1.2 + AL.ch * .1 : 3.2) : .8; AL.buf.push(a * Math.sin(2 * Math.PI * 10 * t) + 1.1 * (rnd() - .5) + .7 * Math.sin(2 * Math.PI * 4 * t + 1)); if (AL.buf.length > 150) AL.buf.shift() }
        if (AL.closed && AL.ch < 20) AL.ch++; if (!AL.closed && AL.ch > 0) AL.ch = Math.max(0, AL.ch - 2)
        const power = goertzel(AL.buf.slice(-100), FS, 10)
        line.setAttribute('points', AL.buf.map((v, i) => `${i / 150 * 460},${75 - v * 14}`).join(' '))
        bar.firstChild.style.width = Math.min(100, power / 3.5 * 100) + '%'
        tag.textContent = `Eyes ${AL.closed ? 'CLOSED' : 'open'} | 10 Hz power: ${power.toFixed(2)}${AL.base ? ` | baseline ${AL.base.toFixed(2)} | ratio ${(power / AL.base).toFixed(1)}x` : ''}`
        if (!AL.closed) { AL.held += .05; if (!AL.base && AL.held > 3) { AL.base = Math.max(.3, power); ctx.mark('base'); ctx.result('success', 'Baseline saved', 'That is the 10 Hz power with eyes open. Now close your eyes.') } }
        if (AL.closed && AL.base && power > AL.base * 2) { ctx.mark('closed'); if (!AL.up) { AL.up = true; ctx.result('success', 'Alpha is up', `${(power / AL.base).toFixed(1)} times the baseline. Berger noticed this in 1929.`) } }
        if (!AL.closed && AL.up && AL.base && power < AL.base * 1.6) ctx.mark('again')
        ctx.refresh()
      })
      const tog = h('button', { class: 'gk-btn', 'data-testid': 'al-eyes', onclick: () => { AL.closed = !AL.closed; tog.textContent = AL.closed ? 'Open eyes' : 'Close eyes'; if (AL.closed && !AL.base) ctx.mistake('al', 'Record your eyes-open baseline first, then close them.', 'help') } }, 'Close eyes')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), bar, h('div', { class: 'gk-row' }, tog)), quizBox)
      ctx.quiz(quizBox, [{ q: 'Alpha is strongest over which part of the head, and when?', correct: 1, options: [{ text: 'Front of the head, when concentrating hard', why: 'Close, but that is more like beta or frontal theta.' }, { text: 'Back of the head (occipital), with eyes closed and relaxed', why: 'Yes. The visual areas idle together at about 10 Hz.' }, { text: 'Over the ears during sleep', why: 'Sleep is mostly slower waves like delta.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Which brain area is idle when your eyes are shut?') })
      ctx.result('idle', 'Recording, eyes open', 'Wait 3 seconds for the baseline.')
    }
  })

  /* 13. MU RHYTHM: IMAGINE MOVING */
  const MU = { c3: 1, c4: 1, mode: 'rest', done: new Set() }
  M.push({
    id: 'mu', title: 'Imagine a movement', goal: 'The mu rhythm drops when you move or imagine moving. The heart of motor BCIs.', teaches: 'Mu rhythm, ERD, contralateral control, C3 and C4, motor imagery',
    job: 'Order up: two electrodes sit over the motor cortex, C3 on the left and C4 on the right. Imagine squeezing a hand and see which electrode reacts.',
    intro: `Okay so over the motor area there is a rhythm like alpha called mu, around 8 to 13 Hz, that hums while your hand is resting. When you move, or even just imagine moving, the mu power drops. That drop has an acronym, ERD (event-related desynchronization), and it is the main signal behind movement BCIs. And twist: your LEFT brain controls your RIGHT hand.`,
    concepts: ['mu-beta-rhythm', 'ten-twenty-system', 'band-power-features'],
    steps: [
      { id: 'rest', text: 'Watch both electrodes at rest first (baseline)', how: 'Leave it on Rest for a couple of seconds. Both mu bars are tall.' },
      { id: 'right', text: 'Imagine squeezing your RIGHT hand', how: 'Press "Imagine RIGHT hand" and watch which bar drops.' },
      { id: 'left', text: 'Imagine squeezing your LEFT hand', how: 'Press "Imagine LEFT hand" and watch which bar drops.' },
      { id: 'quiz', text: 'Answer the question', how: 'Which electrode drops for the right hand?' },
    ],
    tea: [
      { title: 'A resting hum that breaks', text: `When the hand area is idle, its neurons tick together at 8 to 13 Hz, a tall mu wave. The moment the area gets busy (planning, moving or just imagining a move), the neurons stop ticking together and the mu power drops. That drop is ERD, "desynchronization". It is a fall in power, which is why we measure it against a baseline.` },
      { title: 'Left controls right', text: `Imagining the RIGHT hand dropped the mu bar at C3, on the LEFT side. Imagining the LEFT hand dropped C4, on the right. Each side of the motor cortex runs the opposite hand. This is contralateral control, and it is why two electrodes are enough for a left versus right decision.` },
      { title: 'Imagining is enough', text: `You never moved a muscle, which is the whole point for people who cannot move. Motor imagery BCIs turn "imagine squeezing the right hand" into a command, like moving a cursor right. It takes practice, and the brain is plastic enough to get better at it.` },
      { title: 'What can go wrong', text: `Some people produce a weak mu, called BCI illiteracy (really just needing more training). Tight muscles, blinks and electrode noise can fake a drop. The next lesson is about those impostors.` },
    ],
    learned: ['Mu (8 to 13 Hz) drops when you move or imagine moving (ERD).', 'The left side of the brain controls the right hand and the other way round.', 'Imagining a movement is enough for a BCI.'],
    hints: ['Rest first for the baseline.', 'Right hand shows up on C3, the LEFT electrode.', 'Left hand shows up on C4.'],
    build(ctx) {
      const { h, ns } = ctx
      Object.assign(MU, { c3: 1, c4: 1, mode: 'rest', t: 0, held: 0 })
      const svg = ns('svg', { viewBox: '0 0 460 190', class: 'gk-svg' }), g = ns('g'), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'mu-tag' })
      svg.append(g)
      tick(ctx, 80, () => {
        MU.t += .5; const tgt3 = MU.mode === 'right' ? .3 : 1, tgt4 = MU.mode === 'left' ? .3 : 1
        MU.c3 += (tgt3 - MU.c3) * .2; MU.c4 += (tgt4 - MU.c4) * .2
        g.replaceChildren()
        ;[[MU.c3, 'C3 (left side)', 40, '#4d9bff'], [MU.c4, 'C4 (right side)', 250, '#ff7a90']].forEach(([p, lab, x0, col]) => {
          g.append(ns('rect', { x: x0 + 40, y: 150 - p * 90, width: 70, height: p * 90, fill: col, opacity: .75 }), txt(ns, x0 + 10, 172, lab + `: mu power ${(p * 100).toFixed(0)}%`), ns('polyline', { fill: 'none', stroke: col, 'stroke-width': 2, points: trace(t => (.2 + p * .8) * Math.sin(2 * Math.PI * 10 * t + MU.t), 100, 150, 24, 14) .split(' ').map(s => { const [a, b] = s.split(','); return `${+a + x0 + 5},${b}` }).join(' ') }))
        })
        tag.textContent = `Doing: ${MU.mode === 'rest' ? 'resting' : 'imagining ' + MU.mode.toUpperCase() + ' hand'}`
        if (MU.mode === 'rest') { MU.held += .08; if (MU.held > 2) ctx.mark('rest') }
        if (MU.mode === 'right' && MU.c3 < .45) { ctx.mark('right'); ctx.result('success', 'C3 dropped', 'Right hand, left brain. The mu power at C3 fell: that is ERD.') }
        if (MU.mode === 'left' && MU.c4 < .45) { ctx.mark('left'); ctx.result('success', 'C4 dropped', 'Left hand, right brain. Left versus right is a two-electrode job.') }
        ctx.refresh()
      })
      const mk = (mode, label, cls) => h('button', { class: 'gk-btn ' + (cls || ''), 'data-testid': 'mu-' + mode, onclick: () => { MU.mode = mode } }, label)
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), h('div', { class: 'gk-row' }, mk('rest', 'Rest', 'ghost'), mk('right', 'Imagine RIGHT hand'), mk('left', 'Imagine LEFT hand'))), quizBox)
      ctx.quiz(quizBox, [{ q: 'You imagine squeezing your RIGHT hand. Which electrode shows the mu power drop?', correct: 0, options: [{ text: 'C3, over the left motor cortex', why: 'Yes. The left brain controls the right hand.' }, { text: 'C4, over the right motor cortex', why: 'That one reacts to the LEFT hand. Control crosses over.' }, { text: 'Both drop the same amount', why: 'Mostly the opposite side drops, which is what makes left versus right decodable.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Each side of the brain controls the opposite hand.') })
      ctx.result('idle', 'Resting', 'Wait a moment, then imagine a hand.')
    }
  })

  /* 14. ARTIFACTS */
  const AR = { sel: {}, dirty: false, clean: false, rejected: false }
  const ARTS = [['A', 'blink', 'a big smooth bump right when you blink, strongest at the forehead'], ['B', 'jaw', 'a fuzzy burst of very fast jagged noise when you clench your jaw'], ['C', 'hum', 'a steady buzz exactly at 50 or 60 Hz from the wall outlet'], ['D', 'pop', 'a sudden jump and slow slide when an electrode loses contact']]
  M.push({
    id: 'artifacts', title: 'Spot the impostors', goal: 'Blinks, jaw clenches, mains hum and electrode pops, and how they fool you.', teaches: 'EEG artifacts, muscle (EMG), eye blinks (EOG), mains interference, bad electrode contact',
    job: 'Order up: four recordings, four kinds of non-brain noise. Name each one, then see how an artifact fools a brain meter.',
    intro: `Okay so EEG picks up anything electrical, not just the brain. Those fake signals are called artifacts. A blink is stronger than most brainwaves, your jaw muscles shout compared to neurons, and the wall outlet hums. Learn their faces and you will not mistake them for thoughts.`,
    concepts: ['eeg-artifacts', 'electrodes-contact', 'artifact-removal'],
    steps: [
      { id: 'name', text: 'Name all four artifacts correctly (A to D)', how: 'Pick a name for each trace in its drop-down, then press Check my labels.' },
      { id: 'fooled', text: 'Measure "alpha power" on the dirty recording', how: 'Press "Measure alpha (dirty)". Notice the huge number.' },
      { id: 'cleaned', text: 'Reject the bad stretch and measure again', how: 'Press "Reject the artifact", then "Measure alpha (clean)".' },
      { id: 'quiz', text: 'Answer the question', how: 'What fixes bad electrode contact?' },
    ],
    tea: [
      { title: 'Each impostor has a face', text: `Blink (EOG, the eye's own voltage): a big, smooth, slow bump, strongest at the forehead. Jaw clench (EMG, muscle electricity): a burst of fast, jagged, fuzzy noise. Mains hum: a perfect steady buzz at 50 or 60 Hz depending on your country. Electrode pop: a sudden jump followed by a slow slide, because contact was lost.` },
      { title: 'Artifacts are louder than brains', text: `A blink is hundreds of microvolts, while alpha is tens. In the demo, a single blink made the "alpha power" shoot up, a fake result. This is how beginners fool themselves, and how a BCI starts moving the cursor because you blinked, not because you thought.` },
      { title: 'Ways to deal with them', text: `Prevention first: good electrode contact, relaxed jaw and neck, batteries or a shielded setup to cut the hum. Then detection and removal: reject the bad stretches, filter (a notch filter kills 50 or 60 Hz), or use methods like ICA to subtract blinks. Never trust a "brain" result until you ruled out artifacts.` },
      { title: 'Check with the eyes first', text: `The best habit: look at the raw trace before any fancy math. If you can see a blink or a pop by eye, the algorithm will happily treat it as signal. Raw data first, always.` },
    ],
    learned: ['Blinks, jaw clenches, mains hum and electrode pops are the big four artifacts.', 'Artifacts are bigger than brain signals and fake results.', 'Prevent them, then reject, filter or subtract them.'],
    hints: ['Hum is a perfect steady buzz.', 'A pop jumps and slides back slowly.', 'Jaw looks like fuzzy fast noise.'],
    build(ctx) {
      const { h, ns } = ctx
      Object.assign(AR, { sel: {}, dirty: false, clean: false, rejected: false })
      const gen = k => t => { const brain = .5 * Math.sin(2 * Math.PI * 10 * t) + .3 * Math.sin(2 * Math.PI * 6 * t + 1)
        if (k === 'blink') return brain + 3.2 * Math.exp(-Math.pow((t - .5) / .06, 2))
        if (k === 'jaw') return brain + (t > .4 && t < .75 ? 1.1 * Math.sin(2 * Math.PI * 87 * t) * Math.sin(2 * Math.PI * 130 * t + 1) : 0)
        if (k === 'hum') return brain + .9 * Math.sin(2 * Math.PI * 50 * t)
        return brain + (t > .45 ? 3 * Math.exp(-(t - .45) * 5) : 0) }
      const order = ['hum', 'pop', 'blink', 'jaw']
      const panels = order.map((k, i) => { const svg = ns('svg', { viewBox: '0 0 460 70', class: 'gk-svg', style: 'max-height:80px' }); svg.append(ns('line', { x1: 0, x2: 460, y1: 35, y2: 35, stroke: DIM }), ns('polyline', { fill: 'none', stroke: CYAN, 'stroke-width': 1.5, points: trace(gen(k), 460, 440, 35, 8).split(' ').map(s => { const [a, b] = s.split(','); return `${+a + 10},${b}` }).join(' ') })); const sel = h('select', { 'data-testid': 'ar-sel-' + 'ABCD'[i], style: 'padding:6px;background:#02060a;color:#eafcff;border:1px solid var(--border);border-radius:8px', onchange: e => { AR.sel[k] = e.target.value } }, h('option', { value: '' }, 'what is it?'), ...['blink', 'jaw', 'hum', 'pop'].map(o => h('option', { value: o }, { blink: 'Eye blink', jaw: 'Jaw clench (muscle)', hum: 'Mains hum', pop: 'Electrode pop' }[o]))); return h('div', {}, h('div', { class: 'gk-row' }, h('b', {}, 'ABCD'[i]), sel), svg) })
      const msg = h('div', { class: 'gk-ed-msg', 'data-testid': 'ar-msg' }), out = h('pre', { class: 'gk-ed-out', 'data-testid': 'ar-out' })
      const chk = h('button', { class: 'gk-btn', 'data-testid': 'ar-check', onclick: () => { const bad = order.filter(k => AR.sel[k] !== k); if (bad.length) { msg.className = 'gk-ed-msg bad'; msg.textContent = `${bad.length} of 4 are wrong or empty. Hum is a perfect steady buzz, a pop jumps then slides, jaw is fuzzy noise, a blink is one smooth bump.`; ctx.mistake('ar', undefined, 'sass') } else { msg.className = 'gk-ed-msg good'; msg.textContent = 'All four correct.'; ctx.mark('name') } } }, 'Check my labels')
      const meas = (clean) => h('button', { class: 'gk-btn ghost', 'data-testid': clean ? 'ar-clean' : 'ar-dirty', onclick: () => { if (clean) { if (!AR.rejected) { out.textContent = 'Press "Reject the artifact" first.'; return } out.textContent = 'Alpha power (clean): 0.5 units. Plausible for a resting brain.'; ctx.mark('cleaned'); ctx.result('success', 'Honest number', 'With the blink removed, alpha power is back to a believable size.') } else { out.textContent = 'Alpha power (dirty): 3.9 units. Whoa, 8 times bigger! ...but it is just a blink, not alpha.'; ctx.mark('fooled'); ctx.mistake('ar-fool', 'A blink faked a huge alpha result. Artifacts are louder than brains.', 'sass') } } }, clean ? 'Measure alpha (clean)' : 'Measure alpha (dirty)')
      const rej = h('button', { class: 'gk-btn ghost', 'data-testid': 'ar-reject', onclick: () => { AR.rejected = true; out.textContent = 'Rejected the stretch with the blink (0.4 to 0.6 s).' } }, 'Reject the artifact')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, ...panels, h('div', { class: 'gk-row' }, chk), msg), h('div', { class: 'gk-lab', style: 'margin-top:8px' }, h('div', { class: 'gk-row' }, meas(false), rej, meas(true)), out), quizBox)
      ctx.quiz(quizBox, [{ q: 'One electrode keeps popping and jumping. What is the first fix?', correct: 0, options: [{ text: 'Improve the contact: clean the skin, use gel, press it firmly', why: 'Yes. Pops are usually a contact problem, so fix it at the source.' }, { text: 'Turn up the amplifier gain', why: 'That makes the pops even bigger.' }, { text: 'Ignore it, the algorithm will sort it out', why: 'Algorithms believe whatever you feed them.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Fix the cause before the math.') })
      ctx.result('idle', 'Four mystery traces', 'Label each one.')
    }
  })

  /* 15. THE 10-20 SYSTEM */
  const SITES = { Fp1: [-.28, -.88], Fp2: [.28, -.88], F7: [-.8, -.5], F3: [-.38, -.48], Fz: [0, -.42], F4: [.38, -.48], F8: [.8, -.5], T7: [-.9, 0], C3: [-.45, 0], Cz: [0, 0], C4: [.45, 0], T8: [.9, 0], P7: [-.8, .5], P3: [-.38, .48], Pz: [0, .42], P4: [.38, .48], P8: [.8, .5], O1: [-.28, .88], Oz: [0, .9], O2: [.28, .88] }
  const TW = { done: new Set(), picked: null }
  M.push({
    id: 'tentwenty', title: 'Place the electrodes', goal: 'The 10-20 system: names and places for EEG electrodes.', teaches: '10-20 system, letters and numbers, left odd and right even, motor, visual and frontal sites',
    job: 'Order up: a head seen from above. Click the right electrode for each job. You will learn the naming code on the way.',
    intro: `Okay so scientists needed one map so everybody puts electrodes in the same places. It is called the 10-20 system, because spacing steps are 10 and 20 percent of the head size. Each site has a letter for the brain area (F frontal, C central, P parietal, T temporal, O occipital) and a number: odd on the left, even on the right, and z for zero on the middle line. The nose is at the top.`,
    concepts: ['ten-twenty-system', 'electrodes-contact', 'mu-beta-rhythm'],
    steps: [
      { id: 'hand', text: 'Click the electrode for the RIGHT hand motor area', how: 'Right hand means left brain. Central row, left side: C3.' },
      { id: 'eyes', text: 'Click the electrode for the visual cortex (centre back)', how: 'The very back of the head on the midline: Oz.' },
      { id: 'blink', text: 'Click the forehead electrode on the LEFT, where blinks are strongest', how: 'Frontal pole, left: Fp1.' },
      { id: 'cz', text: 'Click the dead centre of the head', how: 'z means zero, the midline. Centre of the head: Cz.' },
      { id: 'quiz', text: 'Answer the question', how: 'Odd numbers sit on one side.' },
    ],
    tea: [
      { title: 'A language for places', text: `Letters tell you the brain lobe underneath: Fp frontal pole, F frontal, T temporal, C central, P parietal, O occipital. Numbers tell the side: odd on the LEFT, even on the RIGHT, and z (zero) on the middle line. So C3 is central-left, C4 is central-right, Cz is dead centre.` },
      { title: 'Why those you clicked matter', text: `C3 and C4 sit over the hand motor area, which is why every motor imagery BCI starts there (you used them for mu). Oz and O1 and O2 are over the visual cortex, the best place for alpha with eyes closed. Fp1 and Fp2 sit right above the eyes, so they are blink detectors and blink troublemakers at once.` },
      { title: 'Why the 10 and 20', text: `Distances are measured as percentages of the head size, starting from the nose bridge (nasion) and the bump at the back (inion). That way a baby, an adult and a giant all get electrodes in the same relative places, and papers from different labs can be compared.` },
      { title: 'And a wearable?', text: `A cheap wearable BCI may use only 4 to 8 electrodes. You choose the sites by the job: 2 over motor area for movement, 1 or 2 at the back for alpha. Fewer electrodes means less setup but a blurrier picture. A reference electrode (often an earlobe or the mastoid bone behind the ear) completes the circuit.` },
    ],
    learned: ['Letters give the brain area, odd numbers are left, even are right, z is the midline.', 'C3 and C4 are the hand motor sites, O1, Oz and O2 the visual ones.', 'Positions are percentages of head size, so maps are comparable.'],
    hints: ['Right hand, left brain: C3.', 'z is the middle line.', 'Fp is at the forehead near the nose.'],
    build(ctx) {
      const { h, ns } = ctx
      TW.done = new Set()
      const svg = ns('svg', { viewBox: '-1.3 -1.3 2.6 2.6', class: 'gk-svg', style: 'max-height:420px' }), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'tw-tag' }, 'Click an electrode')
      svg.append(ns('circle', { cx: 0, cy: 0, r: 1, fill: '#0b1627', stroke: BLUE, 'stroke-width': .03 }), ns('polygon', { points: '-.12,-1 0,-1.12 .12,-1', fill: BLUE }), txt(ns, -.07, -1.17, 'nose', { 'font-size': .08 }), ns('line', { x1: -1, x2: 1, y1: 0, y2: 0, stroke: DIM, 'stroke-width': .01 }), ns('line', { x1: 0, x2: 0, y1: -1, y2: 1, stroke: DIM, 'stroke-width': .01 }), txt(ns, -1.25, -.03, 'left', { 'font-size': .08 }), txt(ns, 1.07, -.03, 'right', { 'font-size': .08 }))
      const want = { hand: 'C3', eyes: 'Oz', blink: 'Fp1', cz: 'Cz' }
      Object.entries(SITES).forEach(([n, [x, y]]) => { const g = ns('g', { 'data-testid': 'site-' + n, style: 'cursor:pointer' }); g.append(ns('circle', { cx: x, cy: y, r: .075, fill: '#1c2a4a', stroke: CYAN, 'stroke-width': .02 }), txt(ns, x - .06, y + .025, n, { 'font-size': .065, fill: '#e0ebff', 'pointer-events': 'none' })); g.addEventListener('click', () => {
        tag.textContent = `${n}: ${n.endsWith('z') ? 'midline' : (+n.replace(/\D/g, '')) % 2 ? 'left side' : 'right side'}, ${{ Fp: 'forehead (frontal pole)', F: 'frontal', C: 'central (motor strip)', T: 'temporal', P: 'parietal', O: 'occipital (visual)' }[n.replace(/[0-9z]/g, '')]}`
        const next = ['hand', 'eyes', 'blink', 'cz'].find(s => !TW.done.has(s))
        if (next && n === want[next]) { TW.done.add(next); ctx.mark(next); ctx.result('success', `${n} is right`, { hand: 'C3 sits over the right-hand motor area.', eyes: 'Oz is over the visual cortex.', blink: 'Fp1 sits right above the left eye.', cz: 'Cz is the centre, the usual vertex electrode.' }[next]); g.firstChild.setAttribute('fill', '#2ee6a6') }
        else if (next) { ctx.mistake('tw', `${n} is not the one for this step. Re-read the step and the naming code.`, 'sass') } })
        svg.append(g) })
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag)), quizBox)
      ctx.quiz(quizBox, [{ q: 'In 10-20 names, which side of the head do odd numbers (like F3, C3, P3) sit on?', correct: 0, options: [{ text: 'The left side', why: 'Yes. Odd is left, even is right, z is the middle line.' }, { text: 'The right side', why: 'Right is even: F4, C4, P4.' }, { text: 'The back only', why: 'The letters tell front to back, the numbers tell left from right.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Compare C3 and C4, which is the left hand motor?') })
      ctx.result('idle', 'Head from above', 'Do the steps in order.')
    }
  })

  /* ============ CHAPTER 5: SIGNAL PROCESSING ============ */
  const ampAt = (sig, fs, f) => { let re = 0, im = 0; const w = 2 * Math.PI * f / fs; for (let i = 0; i < sig.length; i++) { re += sig[i] * Math.cos(w * i); im -= sig[i] * Math.sin(w * i) } return Math.sqrt(re * re + im * im) * 2 / sig.length }
  const mulberry = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 }
  const gauss2 = r => { let u = 0; while (!u) u = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r()) }
  const pts2 = (arr, w, y0, k, x0 = 0) => arr.map((v, i) => `${x0 + i / (arr.length - 1) * w},${y0 - v * k}`).join(' ')

  /* 16. SAMPLING AND ALIASING */
  const SM = { f: 10, fs: 100, alias: false, good: false }
  M.push({
    id: 'sampling', title: 'Sample a wave, meet aliasing', goal: 'Sampling rate, the Nyquist limit and the ghost waves that appear when you sample too slowly.', teaches: 'Sampling rate, Nyquist limit, aliasing, why EEG uses 250 Hz or more',
    job: 'Order up: a computer cannot record a wave continuously, it takes snapshots. Take them too slowly and a fake, slower wave appears. Find it.',
    intro: `Okay so a computer cannot record a smooth wave, it takes snapshots, called samples. The sampling rate (fs, in hertz) is how many snapshots per second. The rule from Mr. Nyquist: you must take more than TWICE as many snapshots per second as the fastest wave you care about. Slower than that, and a fake wave sneaks in. Slide and see.`,
    concepts: ['sampling-nyquist', 'time-vs-frequency', 'adc-resolution'],
    steps: [
      { id: 'good', text: 'Set the wave to 30 Hz and sample at 100 Hz or more: it is captured fine', how: 'Slide the signal to 30 Hz, the sampling rate to 100 or more, and check that the dotted line matches.' },
      { id: 'alias', text: 'Now push the wave ABOVE half the sampling rate and watch a fake slow wave appear', how: 'Raise the signal frequency until it passes the Nyquist limit shown. The dotted wave becomes slower than the real one.' },
      { id: 'fix', text: 'Fix it by raising the sampling rate above twice the signal', how: 'Slide the sampling rate up until the dots follow the real wave again.' },
      { id: 'quiz', text: 'Answer the question', how: 'EEG goes up to about 40 Hz. What sampling rate is the bare minimum?' },
    ],
    tea: [
      { title: 'Snapshots, not film', text: `A sample is the signal's value at one instant. At 100 Hz you get 100 values every second. The computer then connects the dots. If there are enough dots per wiggle, connecting them rebuilds the wave perfectly. If not, there are many different waves that pass through the same dots, and the computer picks the slowest one.` },
      { title: 'The Nyquist rule', text: `You need fs bigger than 2 times the highest frequency in the signal. Half the sampling rate (fs / 2) is called the Nyquist limit. With fs = 100 Hz, anything above 50 Hz gets folded back into the 0 to 50 Hz range. A 90 Hz wave pretends to be a 10 Hz wave. That fake is called an alias, like a wagon wheel that looks like it spins backwards in old films.` },
      { title: 'Aliasing cannot be undone', text: `Once sampled, a fake 10 Hz wave from a real 90 Hz one looks exactly like a real 10 Hz brain rhythm. You can never tell afterwards. So you must remove frequencies above the limit BEFORE sampling, with an analog anti-aliasing filter. EEG amplifiers do this in hardware.` },
      { title: 'What BCI boards use', text: `The interesting EEG goes up to about 40 to 100 Hz, so the bare minimum is 80 to 200 Hz. Most boards sample at 250 Hz or more to leave a safety margin. More samples per second cost more battery, memory and radio time, so you choose the lowest comfortable rate.` },
    ],
    learned: ['Sampling takes snapshots, and you need fs above twice the top frequency.', 'Above fs / 2, waves fold back as fake slow waves (aliasing).', 'Filter before sampling, and use 250 Hz or more for EEG.'],
    hints: ['Nyquist limit is fs divided by 2.', 'Alias shows up when the wave is above the limit.', 'Raise fs above twice the signal to fix it.'],
    build(ctx) {
      const { h, ns } = ctx
      Object.assign(SM, { f: 10, fs: 100, alias: false })
      const svg = ns('svg', { viewBox: '0 0 460 190', class: 'gk-svg' }), g = ns('g'), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'sm-tag' })
      svg.append(txt(ns, 6, 14, 'cyan: the real wave | gold dots: the samples | rose line: what the computer rebuilds'), g)
      const T = .25
      const draw = () => {
        g.replaceChildren(); const Y = 100, K = 70
        g.append(ns('line', { x1: 0, x2: 460, y1: Y, y2: Y, stroke: DIM }), ns('polyline', { fill: 'none', stroke: CYAN, 'stroke-width': 2, points: Array.from({ length: 461 }, (_, i) => `${i},${Y - Math.sin(2 * Math.PI * SM.f * i / 460 * T) * K}`).join(' ') }))
        const n = Math.round(SM.fs * T), sp = Array.from({ length: n + 1 }, (_, i) => Math.sin(2 * Math.PI * SM.f * i / SM.fs))
        const fa = Math.abs(SM.f - Math.round(SM.f / SM.fs) * SM.fs)
        // rebuilt wave: the lowest-frequency wave through the dots
        g.append(ns('polyline', { fill: 'none', stroke: ROSE, 'stroke-width': 2, points: Array.from({ length: 461 }, (_, i) => `${i},${Y - (SM.f <= SM.fs / 2 ? Math.sin(2 * Math.PI * SM.f * i / 460 * T) : Math.sin(2 * Math.PI * ((SM.f / SM.fs - Math.round(SM.f / SM.fs)) * SM.fs) * i / 460 * T)) * K}`).join(' '), 'stroke-dasharray': '5 3' }))
        sp.forEach((v, i) => g.append(ns('circle', { cx: i / n * 460, cy: Y - v * K, r: 3.5, fill: GOLD })))
        const ok = SM.f < SM.fs / 2, apparent = ok ? SM.f : fa
        tag.textContent = `Wave ${SM.f} Hz | sampling ${SM.fs} Hz | Nyquist limit ${SM.fs / 2} Hz | ${ok ? 'captured correctly' : `ALIAS: the computer sees a fake ${apparent.toFixed(0)} Hz wave`}`
        if (ok && SM.f >= 30 && SM.fs >= 100) ctx.mark('good'); if (!ok && apparent < SM.f - 1) { SM.alias = true; ctx.mark('alias') } if (SM.alias && ok && SM.fs >= 2 * SM.f + 1) ctx.mark('fix'); ctx.refresh()
      }
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), h('div', { class: 'gk-row' }, h('div', { style: 'flex:1;min-width:200px' }, h('div', { class: 'gk-tag' }, 'Signal frequency (Hz)'), slider(h, 'sm-f', 1, 120, 1, SM.f, v => { SM.f = v; draw() })), h('div', { style: 'flex:1;min-width:200px' }, h('div', { class: 'gk-tag' }, 'Sampling rate (Hz)'), slider(h, 'sm-fs', 20, 300, 10, SM.fs, v => { SM.fs = v; draw() })))), quizBox)
      ctx.quiz(quizBox, [{ q: 'You want to record EEG up to 40 Hz. What is the bare minimum sampling rate?', correct: 1, options: [{ text: '40 Hz', why: 'That is only one sample per wiggle at 40 Hz, and it aliases.' }, { text: 'More than 80 Hz (and in practice 250 Hz for margin)', why: 'Yes. You need more than twice the highest frequency, plus a safety margin.' }, { text: '20 Hz', why: 'That would alias a lot of real EEG.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'The rule says more than TWICE the top frequency.') })
      draw(); ctx.result('idle', '10 Hz sampled at 100 Hz', 'Slide the wave above the Nyquist limit.')
    }
  })

  /* 17. FOURIER: TIME VS FREQUENCY */
  const FO = { a: [0, 0, 0, 0], T: 1 }
  M.push({
    id: 'fourier', title: 'Unmix a signal with Fourier', goal: 'Any messy signal is a sum of sine waves, and the spectrum shows which ones.', teaches: 'Fourier transform, spectrum, frequency resolution, record length',
    job: 'Order up: mix three waves into one messy signal, then look at its spectrum, a bar chart of how much of each frequency is inside.',
    intro: `Okay so the Fourier transform (FFT is the fast version) is the big trick of signal processing. It takes a messy wiggle over time and tells you which pure sine waves are hidden inside, and how strong each one is. The bar chart of that is the spectrum. Mix a signal below and watch the spectrum read it back.`,
    concepts: ['time-vs-frequency', 'fft-psd', 'frequency-bands'],
    steps: [
      { id: 'one', text: 'Use only the 10 Hz alpha wave and read its spectrum', how: 'Slide the alpha up, keep beta and hum at zero. One bar at 10 Hz.' },
      { id: 'three', text: 'Mix in beta (20 Hz) and hum (50 Hz) and see three bars', how: 'Raise all three sliders above zero. The time trace gets messy, but the spectrum stays clean.' },
      { id: 'twin', text: 'Add a twin wave at 11 Hz, then record long enough (2 seconds or more) to split it from 10 Hz', how: 'Press "Add a twin at 11 Hz". With a short record the two bars merge. Slide the record length up.' },
      { id: 'quiz', text: 'Answer the question', how: 'What does a longer recording buy you?' },
    ],
    tea: [
      { title: 'Messy in time, simple in frequency', text: `The trace in time looked like a tangle, but the spectrum showed three neat bars: 10 Hz, 20 Hz and 50 Hz. Same information, two views. Time view: what happened when. Frequency view: how much of each rhythm. For brain rhythms the frequency view is usually the clearer one.` },
      { title: 'Height of a bar is strength', text: `Each bar is the amplitude of one sine wave. The height of the 10 Hz bar is the alpha strength, which is exactly the band power meter you used with eyes open and closed. That is the Fourier trick behind it. Power is amplitude squared, and plotting that is called a power spectral density (PSD).` },
      { title: 'Resolution costs time', text: `With a 0.5 second recording, 10 Hz and 11 Hz blurred into one hump. With 2 seconds they split. The rule: frequency resolution is 1 divided by the record length in seconds. 1 second gives 1 Hz detail, 4 seconds gives 0.25 Hz. You cannot have fast reaction and fine frequency detail at the same time.` },
      { title: 'FFT in real life', text: `The FFT is a fast way to compute this, and it is in every EEG toolbox (NumPy, MNE, BrainFlow). For noisy data people average the spectrum over many short chunks, called Welch's method, trading some resolution for a calmer picture.` },
    ],
    learned: ['The spectrum shows which sine waves hide in a signal, and how strong.', 'A bar height is the strength of that rhythm, which is band power.', 'Frequency detail is 1 over the recording length.'],
    hints: ['Alpha is 10, beta 20, hum 50.', 'The twin is 11 Hz.', 'You need about 2 seconds to separate 10 from 11 Hz.'],
    build(ctx) {
      const { h, ns } = ctx
      Object.assign(FO, { a: [0, 0, 0, 0], T: .5 })
      const FREQS = [10, 20, 50, 11], NAMES = ['alpha 10 Hz', 'beta 20 Hz', 'hum 50 Hz', 'twin 11 Hz'], COLS = [CYAN, MINT, ROSE, VIO]
      const svg = ns('svg', { viewBox: '0 0 460 290', class: 'gk-svg', style: 'max-height:420px' }), tr = ns('polyline', { fill: 'none', stroke: '#fff', 'stroke-width': 1.8 }), sp = ns('polyline', { fill: 'rgba(34,211,238,.25)', stroke: CYAN, 'stroke-width': 2 }), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'fo-tag' })
      svg.append(txt(ns, 6, 14, 'THE SIGNAL IN TIME (first half second)'), ns('line', { x1: 0, x2: 460, y1: 75, y2: 75, stroke: DIM }), tr, txt(ns, 6, 160, 'ITS SPECTRUM (how much of each frequency)'), ns('line', { x1: 0, x2: 460, y1: 270, y2: 270, stroke: DIM }), sp)
      ;[0, 10, 20, 30, 40, 50, 60].forEach(f => svg.append(txt(ns, f / 60 * 440 - 4, 284, f + '', { 'font-size': 9 })))
      let twin = false
      const draw = () => {
        const FS = 200, N = Math.round(FS * FO.T), sig = Array.from({ length: N }, (_, i) => { const t = i / FS; return FO.a.reduce((s, a, k) => s + (k === 3 && !twin ? 0 : a * Math.sin(2 * Math.PI * FREQS[k] * t)), 0) })
        tr.setAttribute('points', Array.from({ length: 231 }, (_, i) => { const t = i / 230 * .5; return `${i / 230 * 460},${75 - FO.a.reduce((s, a, k) => s + (k === 3 && !twin ? 0 : a * Math.sin(2 * Math.PI * FREQS[k] * t)), 0) * 14}` }).join(' '))
        const fr = Array.from({ length: 241 }, (_, i) => i / 4), am = fr.map(f => ampAt(sig, FS, f))
        sp.setAttribute('points', fr.map((f, i) => `${f / 60 * 440},${270 - Math.min(100, am[i] * 40)}`).join(' '))
        const peak = f => Math.max(...fr.map((x, i) => Math.abs(x - f) < .6 ? am[i] : 0)), mid = am[fr.indexOf(10.5)]
        tag.textContent = `Record length ${FO.T} s | frequency detail about ${(1 / FO.T).toFixed(2)} Hz | ${FO.a.map((a, k) => (k === 3 && !twin ? '' : `${NAMES[k]}: ${a.toFixed(1)}`)).filter(Boolean).join(', ')}`
        if (FO.a[0] > 0 && FO.a[1] === 0 && FO.a[2] === 0 && !twin) ctx.mark('one'); if (FO.a[0] > 0 && FO.a[1] > 0 && FO.a[2] > 0) ctx.mark('three')
        if (twin && FO.a[0] > 0 && FO.a[3] > 0 && FO.T >= 2 && mid < .75 * Math.min(peak(10), peak(11))) ctx.mark('twin'); ctx.refresh()
      }
      const sl3 = (k, lab) => h('div', { style: 'flex:1;min-width:130px' }, h('div', { class: 'gk-tag' }, lab), slider(h, 'fo-a' + k, 0, 2, .5, 0, v => { FO.a[k] = v; draw() }))
      const tw = h('button', { class: 'gk-btn ghost', 'data-testid': 'fo-twin', onclick: () => { twin = !twin; if (twin && !FO.a[3]) { FO.a[3] = 1; } tw.textContent = twin ? 'Remove the twin' : 'Add a twin at 11 Hz'; draw() } }, 'Add a twin at 11 Hz')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), h('div', { class: 'gk-row' }, sl3(0, 'Alpha 10 Hz'), sl3(1, 'Beta 20 Hz'), sl3(2, 'Hum 50 Hz')), h('div', { class: 'gk-row' }, h('div', { style: 'flex:1;min-width:200px' }, h('div', { class: 'gk-tag' }, 'Record length (seconds)'), slider(h, 'fo-T', .5, 4, .5, FO.T, v => { FO.T = v; draw() })), tw)), quizBox)
      ctx.quiz(quizBox, [{ q: 'What do you gain by recording for longer before taking the FFT?', correct: 0, options: [{ text: 'Finer frequency detail, so close frequencies like 10 and 11 Hz separate', why: 'Yes. Resolution is 1 divided by the record length, at the price of slower updates.' }, { text: 'A louder signal', why: 'Longer recordings do not make the brain louder.' }, { text: 'A higher sampling rate', why: 'The sampling rate is set by the hardware, not the record length.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Think about 10 Hz versus 11 Hz with a short and a long recording.') })
      draw(); ctx.result('idle', 'Nothing mixed in yet', 'Raise the alpha slider.')
    }
  })

  /* 18. SPECTROGRAM */
  const SG = { w: 1 }
  M.push({
    id: 'spectro', title: 'Watch frequency change over time', goal: 'Spectrograms and the window length trade-off.', teaches: 'Spectrogram, short-time Fourier transform, window length, time vs frequency detail',
    job: 'Order up: a brain rhythm switches from alpha to beta at 4 seconds. Pick a window length that shows the switch clearly in both time and frequency.',
    intro: `Okay so one spectrum is a still photo of frequencies. A spectrogram is a film: a spectrum for each little slice of time, stacked side by side. Time runs left to right, frequency bottom to top, and brightness is power. The window length sets how big each slice is. Try short and long, and see what breaks.`,
    concepts: ['spectrogram', 'windowing-leakage', 'time-vs-frequency'],
    steps: [
      { id: 'short', text: 'Use a very short window (0.25 s or less)', how: 'Slide the window length down. The switch time is sharp, but the bands are smeared tall.' },
      { id: 'long', text: 'Use a very long window (2 s or more)', how: 'Slide it up. Now the frequencies are sharp lines, but the switch smears across time.' },
      { id: 'good', text: 'Find the sweet spot, around 1 second', how: 'Slide to between 0.75 and 1.25 seconds. Both the switch and the rhythms look clear.' },
      { id: 'quiz', text: 'Answer the question', how: 'Which window gives better time detail?' },
    ],
    tea: [
      { title: 'A film of spectra', text: `The signal was 10 Hz alpha for 4 seconds and then 22 Hz beta. The spectrogram shows a bright stripe low on the left, then a bright stripe higher on the right. This is exactly the picture of a brain changing state, and how sleep stages and motor imagery are visualized. This method is the short-time Fourier transform (STFT).` },
      { title: 'The trade-off again', text: `A short window sees fast changes (good time detail) but has poor frequency detail, so stripes are fat. A long window has sharp frequency stripes but blurs when things change. It is the same rule as before: frequency detail is 1 over the window length. You cannot have both sharp, which is a cousin of the uncertainty principle from physics.` },
      { title: 'Leakage and windows', text: `Cutting a signal into slices makes sharp edges, and edges smear energy across neighboring frequencies, called spectral leakage. The cure is to fade each slice in and out with a smooth curve (a Hann window) before the Fourier step. Almost every spectrogram tool does this for you.` },
      { title: 'Using it in a BCI', text: `A real-time BCI computes band power over sliding windows of about 0.5 to 2 seconds. Shorter windows react faster but are noisier, longer ones are steady but slow. Choosing the window is choosing how twitchy your interface feels.` },
    ],
    learned: ['A spectrogram shows how the spectrum changes over time.', 'Short windows give time detail, long windows give frequency detail.', 'Smooth windows reduce spectral leakage.'],
    hints: ['Short window means smeared frequencies.', 'Long window means smeared time.', 'Around 1 second is a good compromise.'],
    build(ctx) {
      const { h, ns } = ctx
      SG.w = 1.5
      const FS = 100, DUR = 8, sig = Array.from({ length: FS * DUR }, (_, i) => { const t = i / FS; return t < 4 ? Math.sin(2 * Math.PI * 10 * t) : Math.sin(2 * Math.PI * 22 * t) })
      const svg = ns('svg', { viewBox: '0 0 460 240', class: 'gk-svg' }), g = ns('g'), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'sg-tag' })
      svg.append(g, txt(ns, 6, 12, 'frequency (Hz, up) over time (seconds, right)'))
      const COLS = 40, ROWS = 20, X0 = 30, W = 420, Y0 = 20, HH = 190
      const draw = () => {
        g.replaceChildren(); const win = Math.round(SG.w * FS)
        for (let c = 0; c < COLS; c++) { const tc = (c + .5) / COLS * DUR, i0 = Math.round(tc * FS - win / 2), seg = []
          for (let i = 0; i < win; i++) { const j = i0 + i; const hann = .5 - .5 * Math.cos(2 * Math.PI * i / (win - 1)); seg.push(j >= 0 && j < sig.length ? sig[j] * hann : 0) }
          for (let r = 0; r < ROWS; r++) { const f = (r + .5) * 2, a = Math.min(1, ampAt(seg, FS, f) * 2.2); g.append(ns('rect', { x: X0 + c * W / COLS, y: Y0 + (ROWS - 1 - r) * HH / ROWS, width: W / COLS + .5, height: HH / ROWS + .5, fill: `hsl(${240 - a * 200} 85% ${10 + a * 55}%)` })) } }
        ;[0, 10, 20, 30, 40].forEach(f => g.append(txt(ns, 4, Y0 + HH - f / 40 * HH + 3, f + '', { 'font-size': 9 }))); [0, 2, 4, 6, 8].forEach(t => g.append(txt(ns, X0 + t / DUR * W - 3, 232, t + 's', { 'font-size': 9 })))
        tag.textContent = `Window ${SG.w.toFixed(2)} s | time detail ${SG.w.toFixed(2)} s | frequency detail ${(1 / SG.w).toFixed(1)} Hz`
        if (SG.w <= .25) ctx.mark('short'); if (SG.w >= 2) ctx.mark('long'); if (SG.w >= .75 && SG.w <= 1.25) ctx.mark('good'); ctx.refresh()
      }
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), h('div', { class: 'gk-row' }, h('div', { style: 'flex:1;min-width:220px' }, h('div', { class: 'gk-tag' }, 'Window length (seconds)'), slider(h, 'sg-w', .25, 3, .25, SG.w, v => { SG.w = v; draw() })))), quizBox)
      ctx.quiz(quizBox, [{ q: 'You want to catch a rhythm that changes quickly. Which window do you prefer, and what do you pay?', correct: 0, options: [{ text: 'A short window, paying blurry frequency detail', why: 'Yes. Short windows track fast changes but smear the frequency.' }, { text: 'A long window, paying slow reaction', why: 'Long windows are better for sharp frequencies, not for fast changes.' }, { text: 'No window at all', why: 'You always need a window to slice the signal.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Fast changes need short slices.') })
      draw(); ctx.result('idle', '2 second window', 'Slide the window length.')
    }
  })

  /* 19. DIGITAL FILTERS */
  const DF = { type: 'none', fc: 20 }
  const COMP = [['drift 0.5 Hz', .5, 2, ROSE], ['alpha 10 Hz', 10, 1, CYAN], ['hum 50 Hz', 50, 1.4, GOLD], ['muscle 80 Hz', 80, .9, VIO]]
  const gainF = (type, fc, f) => {
    const lp = (f, c) => 1 / Math.sqrt(1 + Math.pow(f / c, 8)), hp = (f, c) => 1 / Math.sqrt(1 + Math.pow(c / f, 8))
    if (type === 'low') return lp(f, fc); if (type === 'high') return hp(f, fc); if (type === 'band') return hp(f, 8) * lp(f, 13); if (type === 'notch') return 1 - Math.exp(-Math.pow((f - 50) / 2.5, 2)); return 1
  }
  M.push({
    id: 'dfilter', title: 'Clean it with digital filters', goal: 'Low-pass, high-pass, band-pass and notch filters on a dirty EEG.', teaches: 'Digital filters, cutoff, band-pass, notch, filter order, what filters can break',
    job: 'Order up: an EEG recording has slow drift, alpha, 50 Hz hum and muscle fuzz. Pick the right filter for each problem, then break it on purpose.',
    intro: `Okay so a filter lets some frequencies through and blocks others. Low-pass keeps the slow stuff, high-pass keeps the fast stuff, band-pass keeps a slice, and a notch cuts a single frequency. The cutoff is where it starts blocking. The brain wave you want here is the 10 Hz alpha. Everything else is dirt.`,
    concepts: ['digital-filters', 'passive-filters', 'artifact-removal'],
    steps: [
      { id: 'hp', text: 'Kill the slow drift with a high-pass filter at about 1 Hz', how: 'Pick High-pass and slide the cutoff to 1 to 3 Hz. The drift gain should fall, alpha stays.' },
      { id: 'notch', text: 'Kill the 50 Hz hum with a notch filter', how: 'Pick Notch. It sits on 50 Hz and removes just that.' },
      { id: 'band', text: 'Keep ONLY alpha with a band-pass 8 to 13 Hz', how: 'Pick Band-pass. Everything except alpha drops to nearly zero.' },
      { id: 'break', text: 'Break it: a low-pass at 5 Hz or lower kills the alpha too', how: 'Pick Low-pass and slide the cutoff to 5 Hz or lower.' },
      { id: 'quiz', text: 'Answer the question', how: 'Which filter removes slow drift?' },
    ],
    tea: [
      { title: 'Four filters, four jobs', text: `High-pass blocks the slow stuff (drift from sweat and movement). Low-pass blocks the fast stuff (muscle fuzz). Band-pass keeps one slice (like alpha, 8 to 13 Hz). Notch deletes a single frequency (the 50 or 60 Hz hum from the wall). Always pick by the dirt you want to remove, and the gold you want to keep.` },
      { title: 'The gain table is the truth', text: `Each component showed a gain: 100 percent passes untouched, 0 percent is gone. Filters never cut perfectly, there is a slope around the cutoff. A higher order (steeper) filter, like the 4th-order Butterworth used here, cuts sharper but costs more computing and can ring.` },
      { title: 'FIR versus IIR', text: `FIR filters use only past input values, are always stable and can have a perfect, delay-the-same-for-all behavior (linear phase), but need many calculations. IIR filters (such as Butterworth) feed their own output back, so they are cheap and sharp, but they delay different frequencies by different amounts (phase shift). Offline you can run them forward and backward to cancel the delay.` },
      { title: 'Filters can lie', text: `Your 5 Hz low-pass destroyed the alpha you wanted. A filter has no idea what is brain and what is noise, it only knows frequencies. Too aggressive a filter also creates fake wiggles and delays your real-time BCI. Typical EEG: high-pass 1 Hz, notch 50 or 60 Hz, band-pass what you need, and no more.` },
    ],
    learned: ['High-pass removes drift, low-pass removes fast noise, band-pass keeps a slice, notch removes one frequency.', 'A filter only knows frequency, not which wave is the brain.', 'Higher order is sharper but costs computing and can add delay.'],
    hints: ['Drift is the very slow one.', 'Hum is exactly 50 Hz.', 'Alpha is 8 to 13 Hz.'],
    build(ctx) {
      const { h, ns } = ctx
      Object.assign(DF, { type: 'none', fc: 20 })
      const svg = ns('svg', { viewBox: '0 0 460 250', class: 'gk-svg', style: 'max-height:380px' }), raw = ns('polyline', { fill: 'none', stroke: '#8c9fc0', 'stroke-width': 1.6 }), out = ns('polyline', { fill: 'none', stroke: MINT, 'stroke-width': 2.4 }), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'df-tag' }), tbl = h('div', { class: 'gk-row', 'data-testid': 'df-tbl' })
      svg.append(txt(ns, 6, 12, 'RAW (grey)'), txt(ns, 6, 140, 'FILTERED', { fill: MINT }), raw, out)
      const comps = COMP.map(([n, f, a]) => [f, a])
      const val = (t, filt) => comps.reduce((s, [f, a]) => s + a * (filt ? gainF(DF.type, DF.fc, f) : 1) * Math.sin(2 * Math.PI * f * t + f), 0)
      const draw = () => {
        raw.setAttribute('points', Array.from({ length: 301 }, (_, i) => `${i / 300 * 460},${68 - val(i / 300, false) * 11}`).join(' ')); out.setAttribute('points', Array.from({ length: 301 }, (_, i) => `${i / 300 * 460},${190 - val(i / 300, true) * 11}`).join(' '))
        const G = COMP.map(([n, f]) => gainF(DF.type, DF.fc, f))
        tbl.replaceChildren(...COMP.map(([n, f, a, col], i) => h('span', { class: 'gk-tag', style: `border-color:${col}` }, `${n}: ${(G[i] * 100).toFixed(0)}% passes`)))
        tag.textContent = `Filter: ${{ none: 'none', low: 'low-pass', high: 'high-pass', band: 'band-pass 8 to 13 Hz', notch: 'notch at 50 Hz' }[DF.type]}${['low', 'high'].includes(DF.type) ? `, cutoff ${DF.fc} Hz` : ''}`
        if (DF.type === 'high' && G[0] < .2 && G[1] > .9) ctx.mark('hp'); if (DF.type === 'notch' && G[2] < .1 && G[1] > .9) ctx.mark('notch'); if (DF.type === 'band' && G[1] > .85 && G[0] < .15 && G[2] < .15 && G[3] < .15) ctx.mark('band')
        if (DF.type === 'low' && G[1] < .3) { ctx.mark('break'); ctx.result('fault', 'You killed alpha', 'A low-pass at that cutoff blocks the 10 Hz wave you wanted.') } ctx.refresh()
      }
      const mk = (type, label) => h('button', { class: 'gk-btn ghost', 'data-testid': 'df-' + type, onclick: () => { DF.type = type; draw() } }, label)
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), tbl, h('div', { class: 'gk-row' }, mk('none', 'No filter'), mk('low', 'Low-pass'), mk('high', 'High-pass'), mk('band', 'Band-pass'), mk('notch', 'Notch')), h('div', { class: 'gk-row' }, h('div', { style: 'flex:1;min-width:220px' }, h('div', { class: 'gk-tag' }, 'Cutoff (Hz) for low-pass and high-pass'), slider(h, 'df-fc', 1, 60, 1, DF.fc, v => { DF.fc = v; draw() })))), quizBox)
      ctx.quiz(quizBox, [{ q: 'The recording slowly wanders up and down because of sweat and movement. Which filter fixes it?', correct: 1, options: [{ text: 'A low-pass filter', why: 'Low-pass removes fast stuff, and drift is slow.' }, { text: 'A high-pass filter at about 1 Hz', why: 'Yes. Drift is a very slow wave, so block the slow end.' }, { text: 'A notch at 50 Hz', why: 'That removes mains hum, not slow drift.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Drift is very slow, so block the slow end.') })
      draw(); ctx.result('idle', 'Dirty recording', 'Pick a filter.')
    }
  })

  /* 20. EPOCHS AND AVERAGING */
  const EP = { n: 1, trials: [], seed: 5 }
  M.push({
    id: 'epoch', title: 'Average out the noise', goal: 'Epochs and averaging: a tiny response hidden under huge noise appears when you average many trials.', teaches: 'Epochs, event-locked averaging, evoked response, signal-to-noise gain of square root of N',
    job: 'Order up: a brain responds to a beep with a small bump, buried in noise ten times bigger. Average more and more trials until it pops out.',
    intro: `Okay so sometimes the brain's reaction to something, like a beep, is tiny compared with the background noise. The trick: cut the recording into slices around each beep, called epochs, line them up and add them. The response happens the same every time, so it adds up. The noise is random, so it cancels. This is event-related averaging.`,
    concepts: ['epoching-averaging', 'noise-snr', 'band-power-features'],
    steps: [
      { id: 'single', text: 'Look at a single trial (1 trial) and try to spot the bump', how: 'Leave the slider at 1 and press "Average". You cannot see the response.' },
      { id: 'few', text: 'Average 25 trials', how: 'Slide to 25 and press "Average". The bump starts to show.' },
      { id: 'many', text: 'Average 100 trials and compare the noise to a single trial', how: 'Slide to 100. The noise shrinks to a tenth, and the bump is clear.' },
      { id: 'quiz', text: 'Answer the question', how: 'How does noise shrink with the number of trials?' },
    ],
    tea: [
      { title: 'Epochs: slice around the event', text: `An epoch is a short chunk of the recording cut around a marker, like 0.2 s before to 0.8 s after each beep. You stack all the epochs so that the beep moment lines up. Without markers (a trigger signal from the stimulus program), you cannot do this, which is why good BCI experiments always record event timestamps.` },
      { title: 'Signal repeats, noise does not', text: `The 5 µV bump at 300 ms appears in every trial in the same place, so averaging keeps it. The noise has random ups and downs that get cancelled. Averaging N trials cuts the noise by the square root of N: 100 trials give 10 times less noise, 25 give 5 times less. Four times the trials only halves the noise, so it gets expensive.` },
      { title: 'What it is used for', text: `This is how researchers measure event-related potentials (ERPs), such as the P300 wave that appears about 300 ms after a surprising or important stimulus. A P300 speller BCI lets people choose letters from a flashing grid using exactly this kind of averaging.` },
      { title: 'Limits', text: `You must average only clean, well-aligned trials. A blink or a trial where your reaction timing was off adds junk. Reject bad epochs first, and remember that averaging only helps for things that are locked to the event, not for random rhythms that wander in time.` },
    ],
    learned: ['An epoch is a slice of data around an event.', 'Averaging N epochs shrinks random noise by the square root of N.', 'It only works for responses locked in time to the event.'],
    hints: ['Noise falls by the square root of N.', 'The bump is at 300 ms.', 'You need markers to line epochs up.'],
    build(ctx) {
      const { h, ns } = ctx
      Object.assign(EP, { n: 1 })
      const r = mulberry(EP.seed), P = 100, SIG = 10; const trials = Array.from({ length: 100 }, () => Array.from({ length: P }, (_, i) => { const t = i / P; return 5 * Math.exp(-Math.pow((t - .3) / .06, 2)) * 1 + gauss2(r) * SIG }))
      const svg = ns('svg', { viewBox: '0 0 460 230', class: 'gk-svg', style: 'max-height:360px' }), g = ns('g'), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'ep-tag' })
      svg.append(g, txt(ns, 6, 12, 'average of the trials (microvolts), beep at 0, true response in gold'))
      let shown = 1
      const draw = () => {
        const N = EP.n, avg = Array.from({ length: P }, (_, i) => trials.slice(0, N).reduce((s, tr) => s + tr[i], 0) / N)
        g.replaceChildren(ns('line', { x1: 0, x2: 460, y1: 115, y2: 115, stroke: DIM }), ns('polyline', { fill: 'none', stroke: GOLD, 'stroke-width': 2, 'stroke-dasharray': '4 3', points: Array.from({ length: P }, (_, i) => `${i / (P - 1) * 460},${115 - 5 * Math.exp(-Math.pow((i / P - .3) / .06, 2)) * 6}`).join(' ') }), ns('polyline', { fill: 'none', stroke: CYAN, 'stroke-width': 2, points: pts2(avg, 460, 115, 6) }))
        const sd = Math.sqrt(avg.filter((_, i) => Math.abs(i / P - .3) > .2).reduce((s, v) => s + v * v, 0) / avg.filter((_, i) => Math.abs(i / P - .3) > .2).length)
        tag.textContent = `${N} trial${N > 1 ? 's' : ''} averaged | measured noise about ${sd.toFixed(1)} µV | expected 10 / sqrt(${N}) = ${(10 / Math.sqrt(N)).toFixed(1)} µV | bump 5 µV`
        ctx.refresh()
      }
      const av = h('button', { class: 'gk-btn', 'data-testid': 'ep-avg', onclick: () => { draw(); const N = EP.n; if (N <= 1) { ctx.mark('single'); ctx.result('fault', 'Just noise', 'One trial is 10 µV of noise on top of a 5 µV bump. No chance.') } if (N >= 25) ctx.mark('few'); if (N >= 100) { ctx.mark('many'); ctx.result('success', 'The bump pops out', 'Noise down to about 1 µV, so the 5 µV response is clear.') } } }, 'Average')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), h('div', { class: 'gk-row' }, h('div', { style: 'flex:1;min-width:220px' }, h('div', { class: 'gk-tag' }, 'Trials to average'), slider(h, 'ep-n', 1, 100, 1, EP.n, v => { EP.n = v; draw() })), av)), quizBox)
      ctx.quiz(quizBox, [{ q: 'You average 100 trials instead of 25. By how much does the random noise shrink?', correct: 0, options: [{ text: 'By half (4 times the trials gives 2 times less noise)', why: 'Yes. Noise falls by the square root of the trial count.' }, { text: 'By 4 times', why: 'That would be if noise fell linearly. It falls with the square root.' }, { text: 'It does not change', why: 'Random noise averages out, that is the point.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Square root of 100 over square root of 25: 10 over 5.') })
      draw(); ctx.result('idle', '1 trial', 'Press Average.')
    }
  })

  /* 21. CLASSIFY */
  const CL = { th: 0 }
  M.push({
    id: 'classify', title: 'Teach a computer left from right', goal: 'Band power features, a simple classifier and why you must test on unseen data.', teaches: 'Features, decision boundary, accuracy, train vs test, overfitting',
    job: 'Order up: each dot is one imagined movement, described by the mu power at two electrodes. Draw a line that separates left from right, then see how a memorizing classifier fools you.',
    intro: `Okay so the final BCI step: turn numbers into a decision. Each trial becomes a short list of numbers called features, here the mu power at C3 and at C4. Right-hand imagery lowers C3, left-hand imagery lowers C4. A classifier is a rule that looks at those two numbers and says left or right. You build the rule, then test it on trials it has never seen.`,
    concepts: ['classification', 'band-power-features', 'motor-imagery'],
    steps: [
      { id: 'line', text: 'Slide the decision threshold to get at least 80% accuracy on the UNSEEN test dots', how: 'The line splits dots by C3 minus C4. Slide it until the test accuracy is 80% or more.' },
      { id: 'memo', text: 'Press "Memorize the training dots" and compare train and test accuracy', how: 'Press it. Train accuracy hits 100%, but check the test accuracy.' },
      { id: 'quiz', text: 'Answer the question', how: 'Why test on dots the classifier never saw?' },
    ],
    tea: [
      { title: 'Features turn waves into dots', text: `Each trial was boiled down to two numbers: mu power at C3 and at C4. Right-hand imagery (blue) sits low on C3 and high on C4, left-hand imagery (rose) the opposite. Choosing good features, like band power at the right electrode, is most of the work in a BCI. The classifier itself can be as simple as a straight line (this is what LDA does).` },
      { title: 'The line and the accuracy', text: `Your threshold on the difference C3 minus C4 is a decision line. Dots on one side become "left", the other side "right". Accuracy is the fraction of trials that are right. With noisy brains, 80 to 90 percent for two classes is already good, and 50 percent is just guessing.` },
      { title: 'Memorizing is not learning', text: `The memorizer remembered every training dot and scored 100 percent on them. On new dots it dropped. That is overfitting: it learned the noise of the training set, not the real pattern. The only honest number is accuracy on data the classifier never saw during training, the test set. Many published BCI results died on this point.` },
      { title: 'Your real BCI checklist', text: `Collect training trials, extract features, train, then evaluate on separate trials, ideally from a different session or day. Brains drift and electrodes move, so expect to recalibrate. Keep the model simple until you have lots of data. A simple line that you can understand beats a clever model that memorized.` },
    ],
    learned: ['A feature is a number computed from a signal, like band power at an electrode.', 'A classifier draws a boundary between classes, and accuracy is the share right.', 'Only accuracy on unseen test data is honest, memorizing is overfitting.'],
    hints: ['Right hand lowers C3.', 'Try thresholds near 0.', 'Compare train accuracy with test accuracy.'],
    build(ctx) {
      const { h, ns } = ctx
      CL.th = .9
      const r = mulberry(11), mk = (cls, n) => Array.from({ length: n }, () => ({ cls, x: (cls ? .32 : .68) + gauss2(r) * .17, y: (cls ? .68 : .32) + gauss2(r) * .17 })) // cls 1 = right hand (C3 low, C4 high)
      const train = [...mk(0, 8), ...mk(1, 8)], test = [...mk(0, 30), ...mk(1, 30)]
      const svg = ns('svg', { viewBox: '0 0 460 300', class: 'gk-svg', style: 'max-height:400px' }), g = ns('g'), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'cl-tag' }), tag2 = h('span', { class: 'gk-tag', 'data-testid': 'cl-tag2' })
      svg.append(g)
      let memo = false
      const px = v => 40 + v * 400, py = v => 270 - v * 240
      const predict = d => (memo ? train.reduce((b, t) => (Math.hypot(t.x - d.x, t.y - d.y) < Math.hypot(b.x - d.x, b.y - d.y) ? t : b), train[0]).cls : (d.y - d.x > (CL.th - .5) * 2 ? 1 : 0))
      const acc = set => set.filter(d => predict(d) === d.cls).length / set.length
      const draw = () => {
        g.replaceChildren(ns('rect', { x: 40, y: 30, width: 400, height: 240, fill: 'none', stroke: DIM }), txt(ns, 150, 292, 'mu power at C3 (left electrode)'), txt(ns, 2, 24, 'mu power at C4 (right)'))
        if (!memo) { const off = (CL.th - .5) * 2; g.append(ns('line', { x1: px(0), y1: py(off), x2: px(1), y2: py(1 + off), stroke: GOLD, 'stroke-width': 2.5 })) }
        test.forEach(d => g.append(ns('circle', { cx: px(Math.max(0, Math.min(1, d.x))), cy: py(Math.max(0, Math.min(1, d.y))), r: 3.2, fill: d.cls ? BLUE : ROSE, opacity: .55 })))
        train.forEach(d => g.append(ns('circle', { cx: px(Math.max(0, Math.min(1, d.x))), cy: py(Math.max(0, Math.min(1, d.y))), r: 5.5, fill: d.cls ? BLUE : ROSE, stroke: '#fff', 'stroke-width': 1.5 })))
        const tr = acc(train), te = acc(test)
        tag.textContent = `Training dots (big, white ring): ${(tr * 100).toFixed(0)}% right | UNSEEN test dots (small): ${(te * 100).toFixed(0)}% right`
        tag2.textContent = memo ? 'Classifier: memorizer (copies the nearest training dot)' : 'Classifier: a straight line, blue = right hand, rose = left hand'
        if (!memo && te >= .8) ctx.mark('line'); ctx.refresh(); return [tr, te]
      }
      const mem = h('button', { class: 'gk-btn ghost', 'data-testid': 'cl-memo', onclick: () => { memo = !memo; mem.textContent = memo ? 'Go back to the straight line' : 'Memorize the training dots'; const [tr, te] = draw(); if (memo) { ctx.mark('memo'); ctx.result('fault', `Train ${(tr * 100).toFixed(0)}%, test ${(te * 100).toFixed(0)}%`, 'Perfect on dots it has seen, worse on new ones. That gap is overfitting.'); ctx.mistake('cl-over', 'The memorizer looks perfect on its training data and is worse on new data.', 'sass') } } }, 'Memorize the training dots')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), h('div', { class: 'gk-row' }, tag2), h('div', { class: 'gk-row' }, h('div', { style: 'flex:1;min-width:220px' }, h('div', { class: 'gk-tag' }, 'Decision line position'), slider(h, 'cl-th', .1, .9, .05, CL.th, v => { CL.th = v; draw() })), mem)), quizBox)
      ctx.quiz(quizBox, [{ q: 'Why must you measure a classifier on data it never saw in training?', correct: 1, options: [{ text: 'Because new data is cheaper', why: 'It is about honesty, not cost.' }, { text: 'Because it can memorize its training data and look perfect while failing on new trials', why: 'Yes. Only unseen data tells you how it will work for real.' }, { text: 'Because training data is always wrong', why: 'It is fine, you just cannot grade yourself on it.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Remember the memorizer.') })
      draw(); ctx.result('idle', 'Two clouds of dots', 'Slide the line.')
    }
  })

  return M
})()
