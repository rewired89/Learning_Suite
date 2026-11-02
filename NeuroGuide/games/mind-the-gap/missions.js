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

  /* ============ CHAPTER 6: ELECTRONICS FOR BCI ============ */
  const fmtR = r => (r >= 1e6 ? (r / 1e6).toFixed(r >= 1e7 ? 0 : 1) + ' MΩ' : r >= 1e3 ? (r / 1e3).toFixed(r >= 1e4 ? 0 : 1) + ' kΩ' : r.toFixed(0) + ' Ω')
  const fmtC = c => (c >= 1e-6 ? (c * 1e6).toFixed(2) + ' µF' : c >= 1e-9 ? (c * 1e9).toFixed(0) + ' nF' : (c * 1e12).toFixed(0) + ' pF')
  const E10 = e => Math.pow(10, e)

  /* 22. OHM */
  const OH = { v: 5, e: 2.5 }
  M.push({
    id: 'ohm', title: 'Light an LED without burning it', goal: 'Voltage, current, resistance and Ohm\'s law.', teaches: 'Voltage (V), current (A), resistance (Ω), Ohm\'s law I = V / R, power',
    job: 'Order up: power an LED from a battery. Pick the voltage and the resistor so the current is right. Too little is dim, too much is a small funeral.',
    intro: `Okay so electricity has three characters. Voltage (volts, V) is the push, like water pressure. Current (amps, A) is the flow, like liters per second. Resistance (ohms, Ω) is how hard the path squeezes, like a narrow pipe. Ohm's law ties them: current = voltage divided by resistance. An LED wants about 10 to 20 milliamps (mA, a thousandth of an amp) and no more than 30.`,
    concepts: ['voltage-current-resistance', 'voltage-divider', 'battery-safety'],
    steps: [
      { id: 'ok', text: 'Make the LED glow safely: current between 5 and 25 mA', how: 'Try 5 V and about 330 Ω. Read the current number.' },
      { id: 'ten', text: 'Hit 10 mA (give or take 1), the classic microcontroller pin level', how: 'Try 3.3 V and about 330 Ω.' },
      { id: 'pop', text: 'Break it: push the current above 40 mA and watch the LED die', how: 'Lower the resistor a lot, or raise the voltage.' },
      { id: 'quiz', text: 'Answer the question', how: 'Current = voltage divided by resistance.' },
    ],
    tea: [
      { title: 'I = V / R', text: `With 5 V and 330 Ω the current is about 15 mA (5 divided by 330). Double the voltage and the current doubles. Double the resistance and it halves. The resistor in series with the LED is not a decoration, it is the thing that sets the current, because an LED on its own has almost no resistance once it lights.` },
      { title: 'Power turns into heat', text: `Power is voltage times current, in watts. The resistor soaked up most of the 5 V and turned it into a little heat. When you pushed the current past 40 mA the LED got more power than it can shed, and it burned out. Parts have maximum currents for exactly this reason.` },
      { title: 'Why EEG people care', text: `Everything in a BCI amplifier is this same law at tiny scales: microvolts and microamps. And the safety rule is also Ohm's law: the current through the body is the voltage divided by the body's resistance, so you keep voltages low and limit current. You will see this in the last lesson of the chapter.` },
      { title: 'Next up', text: `One resistor sets a current. Two resistors in a row split a voltage. That is the voltage divider, and it explains a huge thing about electrodes.` },
    ],
    learned: ['Ohm\'s law: current = voltage / resistance.', 'A series resistor sets the LED current.', 'Too much current means too much power and a dead part.'],
    hints: ['5 divided by 330 is about 0.015 A, 15 mA.', '3.3 divided by 330 is 10 mA.', 'Small resistor plus high voltage burns it.'],
    build(ctx) {
      const { h, ns } = ctx
      Object.assign(OH, { v: 1, e: 4 })
      const svg = ns('svg', { viewBox: '0 0 460 170', class: 'gk-svg' }), g = ns('g'), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'oh-tag' })
      svg.append(g)
      const draw = () => {
        const R = E10(OH.e), I = OH.v / R, mA = I * 1000, P = OH.v * I, burnt = mA > 40, br = Math.max(.12, Math.min(1, mA / 20))
        g.replaceChildren(ns('rect', { x: 20, y: 30, width: 420, height: 110, rx: 10, fill: 'none', stroke: '#3a4c70', 'stroke-width': 3 }), ns('rect', { x: 30, y: 15, width: 50, height: 32, rx: 6, fill: '#101828', stroke: GOLD, 'stroke-width': 2 }), txt(ns, 36, 35, OH.v.toFixed(1) + ' V', { fill: GOLD, 'font-size': 13 }),
          ns('rect', { x: 170, y: 20, width: 90, height: 22, rx: 4, fill: '#1c2a4a', stroke: CYAN, 'stroke-width': 2 }), txt(ns, 178, 36, fmtR(R), { fill: CYAN, 'font-size': 12 }),
          ns('circle', { cx: 370, cy: 135, r: 20, fill: burnt ? '#333' : `rgba(255,90,90,${br})`, stroke: burnt ? '#666' : '#ff5a5a', 'stroke-width': 3, filter: '' }), txt(ns, 340, 168, burnt ? 'LED dead' : 'LED', { 'font-size': 12 }))
        if (!burnt) for (let i = 0; i < 6; i++) g.append(ns('line', { x1: 370 + Math.cos(i * 1.05) * 26, y1: 135 + Math.sin(i * 1.05) * 26, x2: 370 + Math.cos(i * 1.05) * (26 + 14 * br), y2: 135 + Math.sin(i * 1.05) * (26 + 14 * br), stroke: '#ff9a9a', 'stroke-width': 2 }))
        tag.textContent = `${OH.v.toFixed(1)} V across ${fmtR(R)} gives ${mA.toFixed(1)} mA | power ${(P * 1000).toFixed(0)} mW | ${burnt ? 'TOO MUCH, LED burnt' : mA < 5 ? 'dim' : mA > 25 ? 'hot, risky' : 'happy'}`
        if (mA >= 5 && mA <= 25) ctx.mark('ok'); if (mA >= 9 && mA <= 11) ctx.mark('ten'); if (burnt) { ctx.mark('pop'); ctx.result('fault', 'Pop', 'More than 40 mA fried the LED. Increase the resistor or lower the voltage.') } ctx.refresh()
      }
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), h('div', { class: 'gk-row' }, h('div', { style: 'flex:1;min-width:200px' }, h('div', { class: 'gk-tag' }, 'Battery voltage (V)'), slider(h, 'oh-v', 1, 12, .1, OH.v, v => { OH.v = v; draw() })), h('div', { style: 'flex:1;min-width:200px' }, h('div', { class: 'gk-tag' }, 'Resistor (100 Ω to 100 kΩ)'), slider(h, 'oh-r', 2, 5, .05, OH.e, v => { OH.e = v; draw() })))), quizBox)
      ctx.quiz(quizBox, [{ q: 'A 5 V supply pushes through a 1 kΩ resistor (1000 Ω). What is the current?', correct: 1, options: [{ text: '50 mA', why: 'That would be 5 volts over 100 ohms.' }, { text: '5 mA', why: 'Yes. 5 divided by 1000 is 0.005 A, which is 5 mA.' }, { text: '0.5 mA', why: 'That would be 5 volts over 10 kΩ.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'I = V / R, and 1 kΩ is 1000 Ω.') })
      draw(); ctx.result('idle', '5 V and 316 Ω', 'Slide the voltage and the resistor.')
    }
  })

  /* 23. DIVIDER AND ELECTRODE IMPEDANCE */
  const DV = { e1: 3, e2: 3, rin: 4 }
  M.push({
    id: 'divider', title: 'Split a voltage, lose a signal', goal: 'The voltage divider, and why the amplifier input must have high resistance.', teaches: 'Voltage divider, loading, electrode impedance, input impedance',
    job: 'Order up: build a divider to get exactly the voltage you want, then see how the same maths silently eats an EEG signal at the electrode.',
    intro: `Okay so put two resistors in a row across a battery and the voltage in the middle is a slice of the total: Vout = Vin x R2 / (R1 + R2). The bigger R2 is compared with R1, the bigger the slice. This same maths decides how much of your brain signal survives the trip from the skin to the amplifier.`,
    concepts: ['voltage-divider', 'voltage-current-resistance', 'electrodes-contact'],
    steps: [
      { id: 'half', text: 'Make Vout exactly half of 3.3 V (1.65 V, within 0.05)', how: 'Make R1 and R2 the same value.' },
      { id: 'one', text: 'Make Vout about 1.0 V (within 0.05)', how: 'R2 about 0.43 times R1 gives 1 V from 3.3 V.' },
      { id: 'load', text: 'Connect the EEG amplifier with a LOW input resistance (10 kΩ) and see most of the signal vanish', how: 'Press the 10 kΩ button.' },
      { id: 'fix', text: 'Switch to a very HIGH input resistance (100 MΩ or more) and recover the signal', how: 'Press the 100 MΩ button.' },
      { id: 'quiz', text: 'Answer the question', how: 'High or low input resistance for EEG?' },
    ],
    tea: [
      { title: 'A slice of the voltage', text: `With R1 = R2, half of the 3.3 V appears in the middle. Make R2 smaller and the slice shrinks. This little circuit shows up everywhere: reading a battery level with a microcontroller, setting a bias voltage, and converting a sensor into a voltage a chip can read.` },
      { title: 'The skin is a resistor', text: `A dry electrode on skin has a resistance (really impedance) of around 100 kΩ, sometimes much more. That is R1 in a divider! The amplifier's input resistance is R2. If the amplifier input is only 10 kΩ, then only about 10 divided by 110, 9 percent, of the brain signal arrives. The rest is lost on the way.` },
      { title: 'Why EEG chips have huge input resistance', text: `A 100 MΩ input leaves 99.9 percent of the signal. That is why EEG amplifiers are designed with input impedance of tens or hundreds of megaohms. It is also why a bad electrode with very high contact resistance is a problem even with a good amp, and why gel (which lowers the skin resistance) helps so much.` },
      { title: 'Loading, the general idea', text: `Any time you connect something to a circuit, it draws a little current and changes the voltage you were measuring. That effect is called loading. Divider math lets you predict it. Next: what happens when the resistor is joined by a capacitor?` },
    ],
    learned: ['Vout = Vin x R2 / (R1 + R2).', 'Skin contact acts as the top resistor of a divider with the amplifier input.', 'EEG amplifiers need very high input resistance so they do not load the signal.'],
    hints: ['Equal resistors give half.', 'Vout 1.0 needs R2 / (R1 + R2) = 0.3.', 'Signal kept = Rin / (Rin + Rskin).'],
    build(ctx) {
      const { h, ns } = ctx
      Object.assign(DV, { e1: 3, e2: 2, rin: 0 })
      const svg = ns('svg', { viewBox: '0 0 460 120', class: 'gk-svg', style: 'max-height:150px' }), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'dv-tag' }), tag2 = h('span', { class: 'gk-tag', 'data-testid': 'dv-tag2' }), bar = h('div', { style: 'height:14px;background:#0a101c;border:1px solid var(--border);border-radius:8px;overflow:hidden' }, h('div', { 'data-testid': 'dv-bar', style: 'height:100%;width:0;background:linear-gradient(90deg,#22d3ee,#4d9bff)' }))
      const gnd = svg
      const draw = () => {
        const R1 = E10(DV.e1), R2 = E10(DV.e2), Vo = 3.3 * R2 / (R1 + R2)
        svg.replaceChildren(ns('rect', { x: 20, y: 20, width: 90, height: 28, rx: 5, fill: '#1c2a4a', stroke: CYAN }), txt(ns, 30, 39, 'R1 ' + fmtR(R1), { fill: CYAN, 'font-size': 12 }), ns('rect', { x: 20, y: 70, width: 90, height: 28, rx: 5, fill: '#1c2a4a', stroke: GOLD }), txt(ns, 30, 89, 'R2 ' + fmtR(R2), { fill: GOLD, 'font-size': 12 }), txt(ns, 150, 62, `Vout = ${Vo.toFixed(2)} V  (of 3.3 V)`, { 'font-size': 16, fill: '#e0ebff' }))
        tag.textContent = `Divider: Vout = ${Vo.toFixed(2)} V`
        if (Math.abs(Vo - 1.65) < .05) ctx.mark('half'); if (Math.abs(Vo - 1.0) < .05) ctx.mark('one')
        const Rs = 100e3, passed = DV.rin ? DV.rin / (DV.rin + Rs) : 0
        tag2.textContent = DV.rin ? `Electrode 100 kΩ, amplifier input ${fmtR(DV.rin)}: ${(passed * 100).toFixed(1)}% of the brain signal arrives` : 'Press an amplifier input button below'
        bar.firstChild.style.width = passed * 100 + '%'
        if (DV.rin && DV.rin <= 1e4) ctx.mark('load'); if (DV.rin >= 1e8) ctx.mark('fix'); ctx.refresh()
      }
      const rb = (r, label) => h('button', { class: 'gk-btn ghost', 'data-testid': 'dv-rin-' + label, onclick: () => { DV.rin = r; draw(); if (r <= 1e4) ctx.result('fault', 'Signal mostly lost', 'Only about 9 percent of the brain signal reaches the chip. The electrode and the input formed a divider.') ; else if (r >= 1e8) ctx.result('success', 'Signal kept', 'With 100 MΩ almost nothing is lost. This is why EEG chips have huge input resistance.') } }, label)
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), h('div', { class: 'gk-row' }, h('div', { style: 'flex:1;min-width:200px' }, h('div', { class: 'gk-tag' }, 'R1 (100 Ω to 100 kΩ)'), slider(h, 'dv-r1', 2, 5, .05, DV.e1, v => { DV.e1 = v; draw() })), h('div', { style: 'flex:1;min-width:200px' }, h('div', { class: 'gk-tag' }, 'R2 (100 Ω to 100 kΩ)'), slider(h, 'dv-r2', 2, 5, .05, DV.e2, v => { DV.e2 = v; draw() })))), h('div', { class: 'gk-lab', style: 'margin-top:8px' }, h('div', { class: 'gk-tag hot' }, 'The same maths at the electrode'), h('div', { class: 'gk-row' }, rb(1e4, '10k'), rb(1e6, '1M'), rb(1e8, '100M')), tag2, bar), quizBox)
      ctx.quiz(quizBox, [{ q: 'Why should an EEG amplifier have a very HIGH input resistance?', correct: 0, options: [{ text: 'So it does not load the electrode and the signal is not lost in the divider', why: 'Yes. Skin resistance is large, so the input must be far larger.' }, { text: 'So it draws a lot of current', why: 'Drawing current is exactly the loading problem.' }, { text: 'To get more noise', why: 'Noise is never a goal.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Think of the electrode as the top resistor of a divider.') })
      draw(); ctx.result('idle', 'Equal resistors', 'Make Vout half of 3.3 V.')
    }
  })

  /* 24. RC FILTER */
  const RC = { er: 4, ec: -6 }
  M.push({
    id: 'rc', title: 'A resistor and a capacitor make a filter', goal: 'The RC time constant and the first-order low-pass filter.', teaches: 'Capacitor, time constant tau = RC, cutoff frequency fc = 1 / (2 pi RC), passive filter',
    job: 'Order up: charge a capacitor through a resistor, then build an analog low-pass filter that keeps 10 Hz brain waves and crushes 150 Hz noise.',
    intro: `Okay so a capacitor is a tiny rechargeable bucket for electric charge, measured in farads (F). A resistor in front slows the filling. How slow is set by the time constant, tau = R x C. After one tau the bucket is about 63 percent full. And that slowness is a filter: fast wiggles cannot fill the bucket before they reverse, so they get squashed.`,
    concepts: ['capacitors-rc', 'passive-filters', 'digital-filters'],
    steps: [
      { id: 'tau', text: 'Set tau to about 10 ms (between 7 and 14 ms)', how: 'Try 10 kΩ and 1 µF. Tau = R x C.' },
      { id: 'design', text: 'Design the filter: pass 10 Hz at 90% or more, cut 150 Hz to 40% or less', how: 'A cutoff (fc) between about 30 and 60 Hz does it.' },
      { id: 'break', text: 'Break it: a cutoff below 5 Hz kills alpha too', how: 'Raise R or C a lot until fc falls below 5 Hz.' },
      { id: 'quiz', text: 'Answer the question', how: 'Bigger R or C means what?' },
    ],
    tea: [
      { title: 'The bucket and the 63 percent', text: `The curve is the capacitor charging toward the battery voltage. It starts fast and slows down. After one time constant (tau = R x C) it is at 63 percent, after three taus about 95 percent. Bigger R or bigger C means a slower fill.` },
      { title: 'Slow means filter', text: `A fast wiggle reverses before the bucket can fill much, so only a small swing appears at the output. A slow wave gets through almost fully. The cutoff frequency, where the gain drops to 71 percent, is fc = 1 divided by (2 x pi x R x C). With 10 kΩ and 0.4 µF, fc is about 40 Hz.` },
      { title: 'Gentle, not sharp', text: `A single R and C is a first-order filter: it rolls off slowly, only halving the gain for each doubling of frequency far above the cutoff. At 150 Hz our filter still let a quarter through. For sharper cuts you chain stages or use active filters with op-amps, or do the rest in software.` },
      { title: 'Why this is in every EEG board', text: `Before the signal is sampled, an analog low-pass (anti-aliasing) filter removes everything above half the sampling rate, exactly the aliasing lesson. A high-pass (swap R and C) removes the slow electrode drift. These are the humble parts that make the digital side possible.` },
    ],
    learned: ['Time constant tau = R x C, about 63% charged after one tau.', 'Cutoff fc = 1 / (2 pi R C).', 'A first-order RC filter is gentle, so real boards use several stages.'],
    hints: ['10 kΩ times 1 µF is 10 ms.', 'fc of 40 Hz keeps 10 Hz and trims 150 Hz.', 'Higher R or C lowers fc.'],
    build(ctx) {
      const { h, ns } = ctx
      Object.assign(RC, { er: 3.5, ec: -6.5 })
      const svg = ns('svg', { viewBox: '0 0 460 230', class: 'gk-svg', style: 'max-height:350px' }), g = ns('g'), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'rc-tag' })
      svg.append(g)
      const draw = () => {
        const R = E10(RC.er), C = E10(RC.ec), tau = R * C, fc = 1 / (2 * Math.PI * tau), gain = f => 1 / Math.sqrt(1 + Math.pow(f / fc, 2)), tmax = Math.max(tau * 5, 1e-4)
        g.replaceChildren(txt(ns, 6, 12, `capacitor charging: tau = ${(tau * 1000).toFixed(1)} ms (after 1 tau: 63%)`), ns('polyline', { fill: 'none', stroke: CYAN, 'stroke-width': 2.5, points: Array.from({ length: 101 }, (_, i) => `${10 + i / 100 * 440},${100 - (1 - Math.exp(-i / 100 * 5)) * 70}`).join(' ') }), ns('line', { x1: 10 + 440 / 5, x2: 10 + 440 / 5, y1: 30, y2: 100, stroke: GOLD, 'stroke-dasharray': '3 3' }), txt(ns, 10 + 440 / 5 + 4, 44, '1 tau', { fill: GOLD }),
          txt(ns, 6, 128, `gain through the filter (cutoff ${fc.toFixed(1)} Hz)`))
        ;[[10, 'alpha 10 Hz', CYAN], [150, 'noise 150 Hz', ROSE]].forEach(([f, n, col], i) => { const gn = gain(f); g.append(ns('rect', { x: 20, y: 140 + i * 38, width: 400 * gn, height: 24, fill: col, opacity: .75 }), txt(ns, 26, 157 + i * 38, `${n}: ${(gn * 100).toFixed(0)}% passes`, { fill: '#04101f', 'font-size': 13 })) })
        tag.textContent = `R = ${fmtR(R)}, C = ${fmtC(C)} | tau = ${(tau * 1000).toFixed(1)} ms | cutoff = ${fc.toFixed(1)} Hz`
        if (tau >= .007 && tau <= .014) ctx.mark('tau'); if (gain(10) >= .9 && gain(150) <= .4) ctx.mark('design'); if (fc < 5) { ctx.mark('break'); ctx.result('fault', 'Alpha is gone', 'A cutoff under 5 Hz squashes the 10 Hz brain wave along with the noise.') } ctx.refresh()
      }
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), h('div', { class: 'gk-row' }, h('div', { style: 'flex:1;min-width:200px' }, h('div', { class: 'gk-tag' }, 'Resistor R'), slider(h, 'rc-r', 2, 6, .05, RC.er, v => { RC.er = v; draw() })), h('div', { style: 'flex:1;min-width:200px' }, h('div', { class: 'gk-tag' }, 'Capacitor C'), slider(h, 'rc-c', -8, -4, .05, RC.ec, v => { RC.ec = v; draw() })))), quizBox)
      ctx.quiz(quizBox, [{ q: 'You make the resistor bigger in an RC low-pass filter. What happens to the cutoff frequency?', correct: 1, options: [{ text: 'It goes up', why: 'Bigger R means a slower bucket, so a lower cutoff.' }, { text: 'It goes down', why: 'Yes. fc = 1 / (2 pi R C), so bigger R gives smaller fc.' }, { text: 'It stays the same', why: 'R is in the formula.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Look at fc = 1 / (2 pi R C).') })
      draw(); ctx.result('idle', '10 kΩ and 100 nF', 'Slide R and C.')
    }
  })

  /* 25. OP-AMP */
  const OP = { erf: 3, erg: 2, follow: false }
  M.push({
    id: 'opamp', title: 'Make a tiny signal bigger', goal: 'The op-amp: gain from two resistors, and what happens when you ask for too much.', teaches: 'Op-amp, non-inverting gain = 1 + Rf / Rg, voltage follower, saturation (clipping)',
    job: 'Order up: a 10 millivolt signal needs to become about 1 volt. Set the gain with two resistors, then ask for way too much and watch the top get chopped.',
    intro: `Okay so an op-amp (operational amplifier) is a little chip with two inputs and one output that makes a signal bigger. Two resistors set how much bigger: the gain. For the non-inverting setup, gain = 1 + Rf / Rg. But an op-amp cannot output more than its power supply, here +/- 4 V. Ask for more and the wave gets clipped flat, which is called saturation.`,
    concepts: ['op-amps', 'instrumentation-amp', 'noise-snr'],
    steps: [
      { id: 'g100', text: 'Set the gain to about 100 (between 90 and 110) so 10 mV becomes about 1 V', how: 'Gain = 1 + Rf / Rg. Try Rf = 100 kΩ and Rg = 1 kΩ.' },
      { id: 'clip', text: 'Push the gain above 500 and watch the output clip at the supply', how: 'Raise Rf or lower Rg until the top and bottom of the wave go flat.' },
      { id: 'follow', text: 'Press "Voltage follower" (gain exactly 1)', how: 'Press the button. Gain 1 sounds useless, but it is a buffer.' },
      { id: 'quiz', text: 'Answer the question', how: 'Rf = 9 kΩ and Rg = 1 kΩ.' },
    ],
    tea: [
      { title: 'Gain from two resistors', text: `The op-amp compares its two inputs and pushes its output until they match. Feeding part of the output back to the input through Rf and Rg makes the gain exactly 1 + Rf / Rg, no matter how wild the chip's own gain is. With 100 kΩ and 1 kΩ you got 101, and the 10 mV wave became about 1 V.` },
      { title: 'Rails and clipping', text: `The output can never go beyond the supply voltages (the rails), here +/- 4 V. At gain 500 the output would want 5 V, so the peaks were chopped flat. Clipping destroys the signal shape and the information in it. Always leave headroom, and in EEG leave room for big blink artifacts too.` },
      { title: 'The voltage follower', text: `Gain 1, output copies input. It sounds pointless, but the op-amp input draws almost no current while the output can drive heavy loads. So a follower is a buffer: it lets a weak source drive something without being loaded, like the divider problem you saw. EEG chips use a buffer at each electrode input.` },
      { title: 'Why not one huge gain?', text: `EEG is microvolts, so you need gain of thousands. But one stage cannot do it, because of noise, offsets and bandwidth, and because of the hum on both wires. That is why EEG uses a special kind of amplifier, built from three op-amps. That is next.` },
    ],
    learned: ['Non-inverting gain = 1 + Rf / Rg.', 'The output cannot exceed the supply rails, so large gain causes clipping.', 'A voltage follower buffers a weak source.'],
    hints: ['100 kΩ over 1 kΩ plus 1 is 101.', 'Output rails are 4 V.', 'Follower means gain 1.'],
    build(ctx) {
      const { h, ns } = ctx
      Object.assign(OP, { erf: 4, erg: 3, follow: false })
      const svg = ns('svg', { viewBox: '0 0 460 210', class: 'gk-svg' }), g = ns('g'), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'op-tag' })
      svg.append(g)
      const draw = () => {
        const Rf = OP.follow ? 0 : E10(OP.erf), Rg = E10(OP.erg), G = OP.follow ? 1 : 1 + Rf / Rg, vin = .01, vmax = 4, clipped = G * vin > vmax
        g.replaceChildren(txt(ns, 6, 12, 'cyan: input (10 mV peak, scaled x50 to see) | white: output (volts)'), ns('line', { x1: 0, x2: 460, y1: 110, y2: 110, stroke: DIM }), ns('line', { x1: 0, x2: 460, y1: 110 - vmax * 22, y2: 110 - vmax * 22, stroke: ROSE, 'stroke-dasharray': '4 3' }), ns('line', { x1: 0, x2: 460, y1: 110 + vmax * 22, y2: 110 + vmax * 22, stroke: ROSE, 'stroke-dasharray': '4 3' }), txt(ns, 400, 110 - vmax * 22 - 3, '+4 V rail', { fill: ROSE }),
          ns('polyline', { fill: 'none', stroke: CYAN, 'stroke-width': 1.5, opacity: .7, points: Array.from({ length: 231 }, (_, i) => `${i * 2},${110 - vin * 50 * 22 * Math.sin(i / 230 * 4 * Math.PI * 2)}`).join(' ') }),
          ns('polyline', { fill: 'none', stroke: '#fff', 'stroke-width': 2.5, points: Array.from({ length: 231 }, (_, i) => `${i * 2},${110 - Math.max(-vmax, Math.min(vmax, G * vin * Math.sin(i / 230 * 4 * Math.PI * 2))) * 22}`).join(' ') }))
        tag.textContent = OP.follow ? 'Voltage follower | gain 1 | output follows input' : `Rf = ${fmtR(Rf)}, Rg = ${fmtR(Rg)} | gain = ${G.toFixed(1)} | output peak ${(Math.min(vmax, G * vin)).toFixed(2)} V${clipped ? ' (CLIPPED)' : ''}`
        if (!OP.follow && G >= 90 && G <= 110) ctx.mark('g100'); if (G > 500 && clipped) { ctx.mark('clip'); ctx.result('fault', 'Clipped', 'The output wanted more than 4 V, so the peaks went flat.') } if (OP.follow) ctx.mark('follow'); ctx.refresh()
      }
      const fol = h('button', { class: 'gk-btn ghost', 'data-testid': 'op-follow', onclick: () => { OP.follow = !OP.follow; fol.textContent = OP.follow ? 'Back to the amplifier' : 'Voltage follower'; draw() } }, 'Voltage follower')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), h('div', { class: 'gk-row' }, h('div', { style: 'flex:1;min-width:180px' }, h('div', { class: 'gk-tag' }, 'Rf (1 kΩ to 1 MΩ)'), slider(h, 'op-rf', 3, 6, .05, OP.erf, v => { OP.erf = v; draw() })), h('div', { style: 'flex:1;min-width:180px' }, h('div', { class: 'gk-tag' }, 'Rg (100 Ω to 100 kΩ)'), slider(h, 'op-rg', 2, 5, .05, OP.erg, v => { OP.erg = v; draw() })), fol)), quizBox)
      ctx.quiz(quizBox, [{ q: 'A non-inverting op-amp has Rf = 9 kΩ and Rg = 1 kΩ. What is the gain?', correct: 0, options: [{ text: '10', why: 'Yes. 1 + 9 / 1 = 10.' }, { text: '9', why: 'Do not forget the 1 in 1 + Rf / Rg.' }, { text: '90', why: 'That multiplies instead of dividing.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Gain = 1 + Rf / Rg.') })
      draw(); ctx.result('idle', 'Gain about 100', 'Change the resistors.')
    }
  })

  /* 26. INSTRUMENTATION AMP + CMR + DRL */
  const IA = { type: 'single', g: 100, drl: false }
  M.push({
    id: 'inamp', title: 'Beat the mains hum', goal: 'The instrumentation amplifier, common-mode rejection and the driven right leg.', teaches: 'Differential signal, common-mode hum, CMRR, instrumentation amp, driven right leg (DRL)',
    job: 'Order up: both electrodes pick up 1 volt of wall-outlet hum, while the brain adds only 100 microvolts of difference. Compare a normal amplifier with an instrumentation amplifier and add the driven right leg.',
    intro: `Okay so your body acts like an antenna for the 50 or 60 Hz hum of the wall wiring. Both electrodes get roughly the SAME hum, called common-mode, and it can be a thousand times bigger than the brain. But the brain signal is different between the two electrodes. An instrumentation amplifier amplifies only the difference and ignores what is common. That is the whole trick of EEG hardware.`,
    concepts: ['instrumentation-amp', 'common-mode-drl', 'op-amps'],
    steps: [
      { id: 'single', text: 'Try an ordinary single-ended amplifier at gain 100 or more and see the hum swamp the brain', how: 'Leave "Ordinary amplifier" selected and set gain to 100 or more.' },
      { id: 'ina', text: 'Switch to the instrumentation amplifier at gain 500 or more and see the brain signal appear', how: 'Press "Instrumentation amplifier" and slide gain up.' },
      { id: 'drl', text: 'Turn on the driven right leg (DRL) and watch the leftover hum fall again', how: 'Press the DRL button.' },
      { id: 'quiz', text: 'Answer the question', how: 'Which part of the signal does an instrumentation amplifier amplify?' },
    ],
    tea: [
      { title: 'Difference versus common', text: `Hum arrives on both electrode wires at the same size: 1 V common-mode. The EEG is +50 µV on one and -50 µV on the other, a 100 µV difference. An ordinary amplifier on one wire amplifies the 1 V hum 100 times, to 100 V in theory, which clips at the rails. The brain is lost. The instrumentation amplifier subtracts the two inputs first, so the hum cancels almost completely.` },
      { title: 'CMRR is the score', text: `How well the amplifier ignores common-mode is the common-mode rejection ratio (CMRR). 100 dB means 100,000 times less. A good instrumentation amp (like the INA128 with gain G = 1 + 50k / RG, or the EEG chip ADS1299) has about 100 dB, so 1 V of hum acts like only 10 µV of fake signal. That is still a lot compared with 100 µV of brain, so we need more.` },
      { title: 'The driven right leg', text: `The DRL circuit measures the common-mode hum, flips it upside down and feeds it back into the body through an extra electrode (usually on the earlobe or mastoid). The body hum is canceled at its source, like noise-canceling headphones for your skull. It uses a tiny, limited current for safety. It reduced the leftover hum by about ten times here.` },
      { title: 'Practical rules', text: `Battery power cuts hum the most, so start there. Keep electrode wires short and twisted, use similar electrode contacts (mismatched impedance turns common-mode into difference), and shield if needed. Hum is the number one EEG enemy, and these tricks are why it is solvable.` },
    ],
    learned: ['An instrumentation amplifier amplifies only the difference between its inputs.', 'CMRR measures how well hum is ignored, 100 dB is 100,000 times.', 'The driven right leg cancels body hum by feeding it back inverted.'],
    hints: ['Hum is the same on both wires.', 'You need a gain of 500 or more to see 100 µV well.', 'DRL cuts the leftover hum further.'],
    build(ctx) {
      const { h, ns } = ctx
      Object.assign(IA, { type: 'single', g: 10, drl: false })
      const svg = ns('svg', { viewBox: '0 0 460 200', class: 'gk-svg' }), g = ns('g'), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'ia-tag' })
      svg.append(g)
      const draw = () => {
        const G = IA.g, rail = 3.3, hum = IA.type === 'single' ? 1 : 1e-5 * (IA.drl ? .1 : 1), sig = IA.type === 'single' ? 50e-6 : 100e-6
        const out = t => Math.max(-rail, Math.min(rail, G * (hum * Math.sin(2 * Math.PI * 50 * t) + sig * Math.sin(2 * Math.PI * 10 * t))))
        const humOut = G * hum, sigOut = G * sig, clipped = humOut + sigOut > rail
        const pk = Math.max(1e-9, ...Array.from({ length: 461 }, (_, i) => Math.abs(out(i / 460 * .2)))), K = clipped ? 26 : 85 / pk
        g.replaceChildren(txt(ns, 6, 12, clipped ? 'amplifier output over 0.2 seconds (CLIPPED at the +/- 3.3 V rails)' : `amplifier output over 0.2 seconds (auto-scaled, biggest swing ${pk >= 1 ? pk.toFixed(2) + ' V' : (pk * 1000).toFixed(1) + ' mV'})`), ns('line', { x1: 0, x2: 460, y1: 100, y2: 100, stroke: DIM }),
          ...(clipped ? [ns('line', { x1: 0, x2: 460, y1: 100 - rail * 26, y2: 100 - rail * 26, stroke: ROSE, 'stroke-dasharray': '4 3' }), ns('line', { x1: 0, x2: 460, y1: 100 + rail * 26, y2: 100 + rail * 26, stroke: ROSE, 'stroke-dasharray': '4 3' })] : []),
          ns('polyline', { fill: 'none', stroke: clipped ? ROSE : MINT, 'stroke-width': 2, points: Array.from({ length: 461 }, (_, i) => `${i},${100 - out(i / 460 * .2) * K}`).join(' ') }))
        const snr = sigOut > 0 ? 20 * Math.log10(sigOut / Math.max(1e-9, humOut)) : 0
        tag.textContent = `${IA.type === 'single' ? 'Ordinary amplifier' : 'Instrumentation amplifier'}${IA.drl ? ' + DRL' : ''} | gain ${G} | brain at output ${(sigOut * 1000).toFixed(1)} mV, hum at output ${(humOut * 1000).toFixed(1)} mV | brain / hum: ${snr.toFixed(0)} dB${clipped ? ' | CLIPPED' : ''}`
        if (IA.type === 'single' && G >= 100) ctx.mark('single'); if (IA.type === 'ina' && G >= 500 && snr > 10) ctx.mark('ina'); if (IA.type === 'ina' && IA.drl && IA.g >= 100) ctx.mark('drl'); ctx.refresh()
      }
      const ty = (k, label) => h('button', { class: 'gk-btn ghost', 'data-testid': 'ia-' + k, onclick: () => { IA.type = k; draw(); if (k === 'single') ctx.result('fault', 'Hum wins', 'One electrode wire carries 1 V of hum and 50 µV of brain. Amplifying it just makes a big buzzing mess.') ; else ctx.result('success', 'Hum cancelled', 'The difference between the electrodes is the brain. The common hum is nearly gone.') } }, label)
      const drl = h('button', { class: 'gk-btn ghost', 'data-testid': 'ia-drl', onclick: () => { IA.drl = !IA.drl; drl.textContent = IA.drl ? 'Driven right leg: ON' : 'Driven right leg: OFF'; draw() } }, 'Driven right leg: OFF')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), h('div', { class: 'gk-row' }, ty('single', 'Ordinary amplifier'), ty('ina', 'Instrumentation amplifier'), drl), h('div', { class: 'gk-row' }, h('div', { style: 'flex:1;min-width:220px' }, h('div', { class: 'gk-tag' }, 'Gain'), slider(h, 'ia-g', 1, 2000, 1, IA.g, v => { IA.g = v; draw() })))), quizBox)
      ctx.quiz(quizBox, [{ q: 'An instrumentation amplifier mostly amplifies...', correct: 1, options: [{ text: 'The signal common to both electrodes, like hum', why: 'That is exactly what it rejects.' }, { text: 'The difference between the two electrodes', why: 'Yes. EEG lives in the difference, hum is common to both.' }, { text: 'Only DC voltages', why: 'It amplifies tiny AC signals too.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Hum is the same on both wires.') })
      draw(); ctx.result('idle', 'Ordinary amplifier, gain 100', 'Raise the gain.')
    }
  })

  /* 27. ADC */
  const AD = { bits: 8, g: 1 }
  M.push({
    id: 'adc', title: 'Turn volts into numbers', goal: 'ADC bits, the least significant bit and why EEG chips have 24 bits and gain.', teaches: 'ADC, resolution in bits, LSB = range / 2^N, input-referred resolution, gain before conversion',
    job: 'Order up: a computer only understands numbers. Choose the number of bits and the gain so an EEG of +/- 100 microvolts is captured with fine steps.',
    intro: `Okay so an ADC (analog to digital converter) chops the voltage range into 2^N steps, where N is the number of bits. 8 bits is 256 steps, 24 bits is 16.7 million. The size of one step is the LSB (least significant bit). If a step is bigger than your signal, your signal turns into a flat line. So you give the signal gain before the ADC, to make it big enough to measure.`,
    concepts: ['adc-resolution', 'noise-snr', 'sampling-nyquist'],
    steps: [
      { id: 'flat', text: 'With 8 bits and gain 1, see the brain signal vanish into one step', how: 'Set bits to 8 and gain to 1. The staircase is flat.' },
      { id: 'good', text: 'Get a step smaller than 1 µV measured at the input', how: 'Raise bits and gain. Try 24 bits and gain 24.' },
      { id: 'cheap', text: 'Find a CHEAPER setup: 16 bits or fewer that still gives a step of 5 µV or smaller', how: 'Try 16 bits and gain 24, or raise the gain.' },
      { id: 'quiz', text: 'Answer the question', how: 'What does the gain do for the ADC?' },
    ],
    tea: [
      { title: 'Steps, not slopes', text: `An N-bit ADC over a 3.3 V range has steps of 3.3 / 2^N volts. At 8 bits that is 12.9 mV per step. Your 100 µV EEG is a hundred times smaller than a single step, so the ADC outputs the same number forever. The brain is invisible, not because it is too weak but because the ruler is too coarse.` },
      { title: 'Input-referred resolution', text: `What really matters is the step measured back at the electrode: step / gain. With 24 bits and gain 24 the step at the input is only about 0.008 µV, because both the bits and the gain help. The ADS1299 EEG chip works this way: gain 24, 24 bits, 0.02 µV or so per step, 250 samples per second.` },
      { title: 'Nominal versus real bits', text: `Noise in the chip means the lowest few bits just wiggle randomly. A 24-bit ADC might only deliver 19 or 20 useful (effective) bits. More bits also cost more power and bandwidth. You pick the least you need: 16 bits at gain 24 gave a 2 µV step, which is already fine for a 100 µV signal.` },
      { title: 'Order of operations', text: `Amplify first (with the instrumentation amp), filter before sampling (anti-aliasing), then convert. Each stage protects the next one: gain makes the signal bigger than the ADC steps, and the filter prevents aliases. This is the full analog front end of a BCI.` },
    ],
    learned: ['An N-bit ADC has 2^N steps, with LSB = range / 2^N.', 'Gain makes small signals bigger than the step size.', 'Real (effective) bits are fewer than nominal.'],
    hints: ['8 bits over 3.3 V is 12.9 mV a step.', 'Gain 24 divides the input-referred step by 24.', '16 bits with gain 24 is about 2 µV a step.'],
    build(ctx) {
      const { h, ns } = ctx
      Object.assign(AD, { bits: 12, g: 2 })
      const svg = ns('svg', { viewBox: '0 0 460 190', class: 'gk-svg' }), g = ns('g'), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'ad-tag' })
      svg.append(g)
      const draw = () => {
        const lsb = 3.3 / Math.pow(2, AD.bits) / AD.g * 1e6, amp = 100
        const q = v => Math.round(v / lsb) * lsb
        g.replaceChildren(txt(ns, 6, 12, 'brain signal +/- 100 µV: smooth (cyan) and what the ADC records (white)'), ns('line', { x1: 0, x2: 460, y1: 100, y2: 100, stroke: DIM }),
          ns('polyline', { fill: 'none', stroke: CYAN, 'stroke-width': 1.5, opacity: .7, points: Array.from({ length: 231 }, (_, i) => `${i * 2},${100 - amp * Math.sin(i / 230 * 6 * Math.PI) * .75}`).join(' ') }),
          ns('polyline', { fill: 'none', stroke: '#fff', 'stroke-width': 2.2, points: Array.from({ length: 231 }, (_, i) => `${i * 2},${100 - Math.max(-130, Math.min(130, q(amp * Math.sin(i / 230 * 6 * Math.PI)))) * .75}`).join(' ') }))
        tag.textContent = `${AD.bits} bits (${Math.pow(2, AD.bits).toLocaleString()} steps), gain ${AD.g} | one step = ${lsb >= 1000 ? (lsb / 1000).toFixed(1) + ' mV' : lsb.toFixed(lsb < 1 ? 3 : 1) + ' µV'} at the electrode`
        if (AD.bits <= 8 && AD.g <= 1) ctx.mark('flat'); if (lsb <= 1) ctx.mark('good'); if (AD.bits <= 16 && lsb <= 5) ctx.mark('cheap'); ctx.refresh()
      }
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), h('div', { class: 'gk-row' }, h('div', { style: 'flex:1;min-width:200px' }, h('div', { class: 'gk-tag' }, 'Bits (4 to 24)'), slider(h, 'ad-b', 4, 24, 1, AD.bits, v => { AD.bits = v; draw() })), h('div', { style: 'flex:1;min-width:200px' }, h('div', { class: 'gk-tag' }, 'Gain before the ADC (1 to 100)'), slider(h, 'ad-g', 1, 100, 1, AD.g, v => { AD.g = v; draw() })))), quizBox)
      ctx.quiz(quizBox, [{ q: 'A brain signal is far smaller than one ADC step. What is the best first fix?', correct: 0, options: [{ text: 'Add gain before the ADC so the signal spans many steps', why: 'Yes. Gain divides the input-referred step, and more bits help too.' }, { text: 'Lower the sampling rate', why: 'That changes timing, not step size.' }, { text: 'Use a bigger battery', why: 'The battery does not change the steps.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'The ruler is too coarse, so make the signal bigger.') })
      draw(); ctx.result('idle', '8 bits, gain 1', 'Raise the bits and the gain.')
    }
  })

  /* 28. NOISE AND SNR */
  const NZ = { er: 5, eb: 2 }
  M.push({
    id: 'noise', title: 'How quiet is quiet enough?', goal: 'Thermal noise, bandwidth and signal-to-noise ratio in decibels.', teaches: 'Thermal noise sqrt(4kTRB), bandwidth, SNR in dB, good electrode contact',
    job: 'Order up: every resistor makes a little random noise of its own. Lower the electrode resistance and narrow the bandwidth until the 20 µV alpha rises above the noise with 30 dB to spare.',
    intro: `Okay so every resistor jiggles with random heat noise, called thermal or Johnson noise: V = sqrt(4 x k x T x R x B), where R is resistance, B is the bandwidth you measure over (Hz) and kT is the thermal energy. Bigger resistance and wider bandwidth mean more noise. The SNR (signal-to-noise ratio) in decibels is 20 x log10(signal / noise). Every 20 dB means 10 times.`,
    concepts: ['noise-snr', 'electrodes-contact', 'voltage-divider'],
    steps: [
      { id: 'lowR', text: 'Lower the electrode resistance to 10 kΩ or less (gel and good contact)', how: 'Slide the electrode resistance down.' },
      { id: 'narrow', text: 'Narrow the bandwidth to 40 Hz or less', how: 'Slide the bandwidth down. Why measure more than you need?' },
      { id: 'snr', text: 'Reach an SNR of 30 dB or better for the 20 µV alpha', how: 'Low resistance plus narrow bandwidth does it.' },
      { id: 'quiz', text: 'Answer the question', how: 'What does 20 dB mean?' },
    ],
    tea: [
      { title: 'Noise you cannot buy away', text: `Even a perfect resistor at room temperature makes noise, because its electrons jiggle with heat. A 10 kΩ resistor over 100 Hz makes about 0.13 µV. A dry electrode of 1 MΩ makes about ten times more. That noise is random, it has no pattern to filter out, which is why good contact matters.` },
      { title: 'Bandwidth is what you pay for', text: `Noise adds up across every frequency you let in. Cutting the bandwidth from 500 Hz to 40 Hz cut the noise by about a factor of 3.5 (the square root of the ratio). For alpha you only need about 0 to 40 Hz. Lazy wide bandwidth is just inviting noise in. That is another reason to filter.` },
      { title: 'Decibels, the lazy way to say ratios', text: `SNR in dB = 20 x log10(signal / noise). 20 dB is a ratio of 10, 40 dB is 100, and 30 dB is about 32. Chips also add their own noise. A good EEG amplifier gets under about 1 µV peak-to-peak, so with a 20 µV alpha you can reach 26 to 30 dB.` },
      { title: 'Your design checklist', text: `Low electrode resistance (clean skin, gel, firm contact), a narrow bandwidth, a low-noise amplifier, short wires and a battery. Averaging many trials also helps by the square root of N. Noise is not fixed by clever code later, it is fixed at the front end, where you have the most control.` },
    ],
    learned: ['Thermal noise is sqrt(4 k T R B).', 'Lower resistance and narrower bandwidth mean less noise.', 'SNR in dB = 20 log10(signal / noise), and 20 dB is 10 times.'],
    hints: ['Gel lowers the contact resistance.', 'Noise falls with the square root of the bandwidth.', '30 dB is about a 32 to 1 ratio.'],
    build(ctx) {
      const { h, ns } = ctx
      Object.assign(NZ, { er: 6, eb: 2.7 })
      const svg = ns('svg', { viewBox: '0 0 460 180', class: 'gk-svg' }), g = ns('g'), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'nz-tag' })
      svg.append(g)
      const rr = mulberry(3), noise = Array.from({ length: 231 }, () => gauss2(rr))
      const draw = () => {
        const R = E10(NZ.er), B = E10(NZ.eb), th = Math.sqrt(4 * 1.38e-23 * 300 * R * B) * 1e6, amp = .5, tot = Math.sqrt(th * th + amp * amp), snr = 20 * Math.log10(20 / tot)
        g.replaceChildren(txt(ns, 6, 12, 'alpha (20 µV, cyan) buried in noise (white)'), ns('line', { x1: 0, x2: 460, y1: 100, y2: 100, stroke: DIM }), ns('polyline', { fill: 'none', stroke: '#fff', 'stroke-width': 1.3, points: noise.map((n, i) => `${i * 2},${100 - (20 * Math.sin(i / 230 * 5 * Math.PI * 2) + n * tot) * 2}`).join(' ') }), ns('polyline', { fill: 'none', stroke: CYAN, 'stroke-width': 2.5, points: Array.from({ length: 231 }, (_, i) => `${i * 2},${100 - 20 * Math.sin(i / 230 * 5 * Math.PI * 2) * 2}`).join(' ') }))
        tag.textContent = `Electrode ${fmtR(R)}, bandwidth ${B.toFixed(0)} Hz | thermal noise ${th.toFixed(2)} µV, plus amplifier 0.5 µV = ${tot.toFixed(2)} µV | SNR ${snr.toFixed(1)} dB`
        if (R <= 1.05e4) ctx.mark('lowR'); if (B <= 41) ctx.mark('narrow'); if (snr >= 30) { ctx.mark('snr'); ctx.result('success', `SNR ${snr.toFixed(0)} dB`, 'Quiet enough: the alpha wave is more than 30 times bigger than the noise.') } ctx.refresh()
      }
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), h('div', { class: 'gk-row' }, h('div', { style: 'flex:1;min-width:200px' }, h('div', { class: 'gk-tag' }, 'Electrode resistance (1 kΩ to 1 MΩ)'), slider(h, 'nz-r', 3, 6, .05, NZ.er, v => { NZ.er = v; draw() })), h('div', { style: 'flex:1;min-width:200px' }, h('div', { class: 'gk-tag' }, 'Bandwidth (10 to 500 Hz)'), slider(h, 'nz-b', 1, 2.7, .05, NZ.eb, v => { NZ.eb = v; draw() })))), quizBox)
      ctx.quiz(quizBox, [{ q: 'An SNR of 20 dB means the signal is how many times bigger than the noise?', correct: 2, options: [{ text: '2 times', why: '6 dB is about 2 times.' }, { text: '20 times', why: '26 dB is about 20 times.' }, { text: '10 times', why: 'Yes. 20 dB is a factor of 10 in amplitude, 40 dB is 100.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'SNR in dB is 20 x log10(ratio).') })
      draw(); ctx.result('idle', 'Dry electrode, wide band', 'Lower the resistance and the bandwidth.')
    }
  })

  /* 29. SAFETY */
  const SF = { src: 'usb', er: 2.7, fault: false }
  M.push({
    id: 'safety', title: 'Keep the head safe', goal: 'Battery power, limiting current and why this is not a medical device.', teaches: 'Body safety, series current limiting, battery-only operation, isolation, patient leakage in microamps',
    job: 'Order up: an electrode touches a head, so a fault must never push real current through it. Limit the current with a resistor, then pick the right power source.',
    intro: `Okay so this is the serious lesson. A head-worn amplifier is wired to the human body, so a fault, like a broken part touching a supply rail, must not push a harmful current through the skin and head. Ohm's law again: current = voltage / total resistance. Our design target is under 10 microamps (µA), a millionth of an amp. Worn devices run on a small battery only, never plugged into the wall.`,
    concepts: ['battery-safety', 'voltage-current-resistance', 'common-mode-drl'],
    steps: [
      { id: 'fault', text: 'Short the 5 V rail to the electrode with NO protection resistor and read the current', how: 'Leave the protection resistor at its lowest and press "Cause a fault".' },
      { id: 'limit', text: 'Add a series resistor so a fault gives under 10 µA (about 500 kΩ or more)', how: 'Slide the protection resistor up and press "Cause a fault" again.' },
      { id: 'battery', text: 'Choose the safest power source: a battery', how: 'Press the battery button. Compare what a wall adapter fault could do.' },
      { id: 'quiz', text: 'Answer the question', how: 'Why not run a worn EEG from the wall?' },
    ],
    tea: [
      { title: 'A fault is just Ohm\'s law', text: `The body can have a resistance as low as about 1 kΩ in a bad case (wet skin). With 5 V and no protection, the fault current is 5 V / 1 kΩ = 5 mA, which you could feel and which is far above a safe level for something touching the head. A 500 kΩ resistor in series cuts it to about 10 µA, because 5 V over 501 kΩ is about 0.00001 A.` },
      { title: 'Why the power source matters most', text: `A wall adapter or a laptop USB connection links your body to mains wiring or a big shared ground. A single fault there could put hundreds of volts or large currents across you. A small battery (like 3.7 V lithium) simply cannot deliver a dangerous current through high-resistance skin. This is why DIY EEG guides say: battery only while worn.` },
      { title: 'If you must connect to a computer', text: `Use isolation: an opto-isolated or isolated USB link, or send data over Bluetooth so there is no wire at all. Medical standards (the IEC 60601 family) set strict leakage limits, in the range of microamps, which is why real medical EEG is expensive.` },
      { title: 'The honest disclaimer', text: `Everything in this course is education, not a certified medical device. Never use homemade electronics near the chest or heart, never on someone with an implant or heart condition, and when in doubt do not wire it to a person. That is the most important lesson of this whole electronics chapter.` },
    ],
    learned: ['Fault current = voltage / (body resistance + series resistor).', 'A big series resistor and a battery-only supply keep fault current at microamps.', 'Homemade EEG is not a medical device.'],
    hints: ['5 V over 1 kΩ is 5 mA.', '5 V over 500 kΩ is 10 µA.', 'Batteries cannot push big currents.'],
    build(ctx) {
      const { h, ns } = ctx
      Object.assign(SF, { src: 'usb', er: 2.7, fault: false, seenFault: false })
      const tag = h('span', { class: 'gk-tag hot', 'data-testid': 'sf-tag' }), out = h('pre', { class: 'gk-ed-out', 'data-testid': 'sf-out' })
      const body = 1000
      const cur = () => 5 / (body + E10(SF.er))
      const upd = () => { const R = E10(SF.er); tag.textContent = `5 V rail, protection resistor ${fmtR(R)}, worst-case body 1 kΩ | a fault would push ${(cur() * 1e6).toLocaleString(undefined, { maximumFractionDigits: 0 })} µA` + ` | power source: ${{ usb: 'laptop USB (shared ground)', wall: 'wall adapter', batt: 'battery' }[SF.src]}`; ctx.refresh() }
      const fault = h('button', { class: 'gk-btn', style: 'background:#ff4d6d;border-color:#ff4d6d', 'data-testid': 'sf-fault', onclick: () => {
        const i = cur() * 1e6; SF.seenFault = true
        if (i >= 1000) { out.textContent = `FAULT: ${(i / 1000).toFixed(1)} mA flows through the head. DANGEROUS (a milliamp is already felt, several are painful).`; ctx.mark('fault'); ctx.mistake('sf', 'That is thousands of times too much. Limit the current with a series resistor.', 'sass') }
        else if (i > 10) out.textContent = `FAULT: ${i.toFixed(0)} µA. Better, but above our 10 µA target. Raise the resistor.`
        else { out.textContent = `FAULT: ${i.toFixed(1)} µA. Under the 10 µA target. Safe by this measure.`; ctx.mark('limit'); ctx.result('success', 'Current limited', 'A big series resistor keeps even a worst-case fault at microamps.') } } }, 'Cause a fault')
      const pw = (k, label) => h('button', { class: 'gk-btn ghost', 'data-testid': 'sf-' + k, onclick: () => { SF.src = k; upd(); out.textContent = { usb: 'Laptop USB: shares ground with mains-powered gear. A fault elsewhere can reach you. Use an isolated USB link or Bluetooth.', wall: 'Wall adapter: a failure inside could place mains voltage near you. Hundreds of mA are possible. Never wear this.', batt: 'Battery: a 3.7 V cell cannot push a dangerous current through skin. This is the standard for worn EEG.' }[k]; if (k === 'batt') { ctx.mark('battery'); ctx.result('success', 'Right call', 'Battery only while worn.') } else ctx.mistake('sf-pw', 'That source can couple to the mains. Choose the battery.', 'sass') } }, label)
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, tag, h('div', { class: 'gk-row' }, h('div', { style: 'flex:1;min-width:220px' }, h('div', { class: 'gk-tag' }, 'Protection resistor in series (100 Ω to 10 MΩ)'), slider(h, 'sf-r', 2, 7, .05, SF.er, v => { SF.er = v; upd() })), fault), h('div', { class: 'gk-row' }, pw('usb', 'Laptop USB'), pw('wall', 'Wall adapter'), pw('batt', 'Battery')), out), quizBox)
      ctx.quiz(quizBox, [{ q: 'Why should a head-worn EEG device run only from a small battery?', correct: 1, options: [{ text: 'Batteries are cheaper', why: 'The reason is safety, not price.' }, { text: 'A battery cannot push a dangerous current through the body, while mains-connected supplies can fail badly', why: 'Yes. It is also the best fix for hum.' }, { text: 'Batteries make the signal bigger', why: 'They have no effect on signal size.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Think about the worst case failure.') })
      upd(); ctx.result('idle', 'Protection: very small resistor', 'Cause a fault and read the current.')
    }
  })

  /* ============ CHAPTER 7: BUILD YOUR WEARABLE BCI ============ */
  const selBox = (h, id, opts, onchange) => h('select', { 'data-testid': id, style: 'padding:6px;background:#02060a;color:#eafcff;border:1px solid var(--border);border-radius:8px;max-width:100%', onchange: e => onchange(e.target.value) }, h('option', { value: '' }, 'choose...'), ...opts.map(([v, l]) => h('option', { value: v }, l)))

  /* 30. BLUEPRINT */
  M.push({
    id: 'blueprint', title: 'Draw the five blocks', goal: 'The whole wearable BCI on one page: electrodes, AFE, ADC, MCU and host.', teaches: 'System blueprint, signal flow, debugging one block at a time',
    job: 'Order up: put the five blocks of a BCI in order, then play detective: five symptoms, each one hiding in exactly one block.',
    intro: `Okay so here is the whole machine on one page. Electrodes touch the skin. The analog front end (AFE) amplifies and filters. The ADC turns volts into numbers. The microcontroller (MCU) packs the numbers into packets. The host, your laptop or phone, shows and decodes them. Every bug you will ever have lives in exactly one of these five blocks. Your job is to find which one is lying.`,
    concepts: ['bci-blueprint', 'choosing-chips', 'testing-validation'],
    steps: [
      { id: 'flow', text: 'Click the five blocks in the order the signal travels', how: 'Start at the skin: Electrodes, AFE, ADC, MCU, Host.' },
      { id: 'map', text: 'Match each symptom to the block that causes it, then press Check', how: 'Pick a block in each drop-down.' },
      { id: 'quiz', text: 'Answer the question', how: 'How do you debug a chain?' },
    ],
    tea: [
      { title: 'A chain with five links', text: `Brain voltage goes: electrodes, analog front end (amplify, filter, reject hum), ADC (numbers), microcontroller (packets and radio), host (plots, filters, decoding). A weak link anywhere ruins everything after it, and nothing downstream can fix a lie told upstream.` },
      { title: 'Where each symptom lives', text: `Pops and slow slides are electrode contact. A signal flat against the rail is too much gain in the front end. Coarse stairs are too few ADC bits or too little gain. Jumping packet numbers are firmware or radio trouble in the MCU. Wrong units or odd filters are host software. Learn these five fingerprints and most debugging gets short.` },
      { title: 'Test one block at a time', text: `Do not plug the whole thing into a head on day one. Test the ADC and front end with a known sine wave first. Then test the link. Then electrodes on yourself. When a block passes alone, you can trust it when the others are added. Raw data first, fancy decoding last.` },
      { title: 'Start small', text: `Two to four channels are enough to learn nearly everything in this course: alpha at the back (O1, O2) and mu at the motor strip (C3, C4). Every extra channel costs more power, more wires and more places for noise to sneak in.` },
    ],
    learned: ['Five blocks: electrodes, AFE, ADC, MCU, host.', 'Each symptom has a fingerprint pointing at one block.', 'Test one block at a time with a known signal.'],
    hints: ['The signal starts at the skin.', 'Out of order packets mean the MCU.', 'Pops mean contact.'],
    build(ctx) {
      const { h } = ctx
      const BLK = [['electrodes', 'Electrodes'], ['afe', 'Analog front end (AFE)'], ['adc', 'ADC'], ['mcu', 'Microcontroller (MCU)'], ['host', 'Host computer']]
      let pos = 0; const picks = {}
      const bar = h('div', { class: 'gk-row' }), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'bp-tag' }, 'Click the blocks in order')
      const draw = () => bar.replaceChildren(...BLK.map(([k, l], i) => h('button', { class: 'gk-btn' + (i < pos ? '' : ' ghost'), 'data-testid': 'bp-b-' + k, onclick: () => { if (BLK[pos] && BLK[pos][0] === k) { pos++; draw(); if (pos === BLK.length) { ctx.mark('flow'); ctx.result('success', 'Signal path complete', 'Skin, amplifier, numbers, packets, laptop.') } } else ctx.mistake('bp-flow', 'Follow the signal: it starts at the skin.', 'sass') } }, (i < pos ? '✓ ' : '') + l)))
      const SY = [['The trace pops and then slowly slides back', 'electrodes'], ['The output sits flat against the supply rail', 'afe'], ['Only a few coarse steps, the wave looks like stairs', 'adc'], ['Packet numbers jump: 41, 42, 44, 47', 'mcu'], ['The plot shows the wrong units and an odd filter', 'host']]
      const msg = h('div', { class: 'gk-ed-msg', 'data-testid': 'bp-msg' })
      const rows = SY.map(([s, k], i) => h('div', { class: 'gk-row' }, h('span', { style: 'flex:1;min-width:230px' }, (i + 1) + '. ' + s), selBox(h, 'bp-sel-' + i, BLK.map(([v, l]) => [v, l]), v => { picks[i] = v })))
      const chk = h('button', { class: 'gk-btn', 'data-testid': 'bp-check', onclick: () => { const bad = SY.filter((s, i) => picks[i] !== s[1]).length; if (bad) { msg.className = 'gk-ed-msg bad'; msg.textContent = `${bad} of 5 are wrong or empty. Think about which block can cause each one.`; ctx.mistake('bp', undefined, 'sass') } else { msg.className = 'gk-ed-msg good'; msg.textContent = 'All five match.'; ctx.mark('map') } } }, 'Check')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, h('div', { class: 'gk-tag hot' }, 'Step 1: the signal path'), bar), h('div', { class: 'gk-lab', style: 'margin-top:8px' }, h('div', { class: 'gk-tag hot' }, 'Step 2: which block is lying?'), ...rows, h('div', { class: 'gk-row' }, chk), msg), quizBox); draw()
      ctx.quiz(quizBox, [{ q: 'A new homemade amplifier gives garbage. What is the smartest first move?', correct: 1, options: [{ text: 'Plug it into a head and see', why: 'Too many unknowns at once, and a person is attached.' }, { text: 'Test one block at a time with a known test signal like a sine wave', why: 'Yes. A passed block can then be trusted when the rest is added.' }, { text: 'Rewrite all the software', why: 'You do not know that the software is the problem.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Isolate the unknown.') })
      ctx.result('idle', 'Five blocks', 'Start with the electrodes.')
    }
  })

  /* 31. CHOOSING CHIPS */
  M.push({
    id: 'chips', title: 'Pick the chips', goal: 'Choose an EEG front end and a microcontroller for an all-day wearable.', teaches: 'ADS1299, ESP32, nRF52, SPI, Bluetooth Low Energy vs Wi-Fi, build vs reuse',
    job: 'Order up: your wearable needs 4 clean channels, 24 bits and a battery that lasts all day. Choose the front end and the brain chip, then read your build sheet.',
    intro: `Okay so you do not design an amplifier from scratch. Proven chips already did the hard part. The ADS1299 is an 8 channel, 24-bit EEG chip with gain 1 to 24 and a built-in driven right leg, talking over SPI. For the brain of the board you need a microcontroller: an ESP32 has Wi-Fi and Bluetooth but drinks power, an nRF52 sips power for Bluetooth Low Energy (BLE). OpenBCI is a ready-made reference design.`,
    concepts: ['choosing-chips', 'bci-blueprint', 'power-design'],
    steps: [
      { id: 'afe', text: 'Choose the front end: a dedicated EEG chip', how: 'Pick the ADS1299 in the front-end drop-down.' },
      { id: 'mcu', text: 'Choose the microcontroller for an all-day Bluetooth wearable', how: 'Pick the low-power one: nRF52.' },
      { id: 'sheet', text: 'Press "Build it" with the right choices and read the sheet', how: 'Check the noise floor and battery hours.' },
      { id: 'quiz', text: 'Answer the question', how: 'Why not just use the sound card?' },
    ],
    tea: [
      { title: 'Use the chip that was born for it', text: `The ADS1299 puts the instrumentation amplifiers, a 24-bit converter, a driven right leg drive and a clean 250 samples per second output into one chip, built for EEG. A DIY op-amp chain with a 10-bit microcontroller ADC could not get below tens of microvolts of noise, so the brain signal would sit under the noise. A sound card cuts off the slow frequencies EEG lives in and has no hum protection.` },
      { title: 'Match the brain chip to the job', text: `A Wi-Fi ESP32 is great on a desk with a wall socket, and it can stream much more data, but its radio swallows tens of milliamps. An nRF52 is built for Bluetooth Low Energy and sips a few milliamps, so a small battery lasts all day. An Arduino Uno has no radio at all and a clunky ADC, so it would need wires to a computer, a bad idea on a head.` },
      { title: 'SPI, in one line', text: `The microcontroller talks to the ADS1299 over SPI, a simple four-wire bus: a clock, data in, data out and a chip-select. A DRDY (data ready) line tells the microcontroller when a fresh sample is waiting. You will see this in the firmware lesson.` },
      { title: 'Reuse before you reinvent', text: `OpenBCI Cyton and Ganglion are open designs built on the same chips. Studying their schematics is the fastest way to learn what a working EEG board looks like, and starting from a reference board saves months. Understand it, then change it.` },
    ],
    learned: ['The ADS1299 is a ready-made 8 channel, 24-bit EEG front end with a driven right leg.', 'nRF52 suits all-day Bluetooth, ESP32 suits desk Wi-Fi.', 'Start from an open reference design.'],
    hints: ['ADS1299 for the front end.', 'nRF52 for all-day battery.', 'Check hours on the build sheet.'],
    build(ctx) {
      const { h } = ctx; const S = { afe: '', mcu: '' }
      const AFE = { ads: { l: 'ADS1299 (8 channels, 24-bit, built-in DRL)', bits: 24, noise: 1.0, mA: 6 }, diy: { l: 'DIY op-amp chain plus the microcontroller 10-bit ADC', bits: 10, noise: 25, mA: 4 }, snd: { l: 'A computer sound card line input', bits: 16, noise: 40, mA: 0 } }
      const MCU = { nrf: { l: 'nRF52 (low-power Bluetooth)', mA: 5 }, esp: { l: 'ESP32 (Wi-Fi and Bluetooth)', mA: 80 }, uno: { l: 'Arduino Uno (no radio)', mA: 45 } }
      const out = h('pre', { class: 'gk-ed-out', 'data-testid': 'ch-out' }), msg = h('div', { class: 'gk-ed-msg', 'data-testid': 'ch-msg' })
      const chk = () => { if (S.afe === 'ads') ctx.mark('afe'); if (S.mcu === 'nrf') ctx.mark('mcu') }
      const build = h('button', { class: 'gk-btn', 'data-testid': 'ch-build', onclick: () => {
        if (!S.afe || !S.mcu) { msg.className = 'gk-ed-msg bad'; msg.textContent = 'Pick both chips first.'; return }
        const a = AFE[S.afe], m = MCU[S.mcu], hrs = 400 / (a.mA + m.mA)
        out.textContent = `BUILD SHEET\nFront end: ${a.l}\nBrain: ${m.l}\nResolution: ${a.bits} bits | noise floor about ${a.noise} µV rms\nRuntime on a 400 mAh battery: ${hrs.toFixed(1)} hours\n` + (S.afe === 'ads' && S.mcu === 'nrf' ? '\nVerdict: clean EEG and an all-day battery. This is the recipe.' : '\nVerdict: ' + (S.afe !== 'ads' ? 'noise is far above a 20 µV alpha rhythm. ' : '') + (S.mcu !== 'nrf' ? 'the battery will not last the day or there is no radio. ' : ''))
        if (S.afe === 'ads' && S.mcu === 'nrf') { ctx.mark('sheet'); msg.className = 'gk-ed-msg good'; msg.textContent = 'Great combination.' } else { msg.className = 'gk-ed-msg bad'; msg.textContent = 'Not the best combination for an all-day wearable. Read the verdict.'; ctx.mistake('ch', undefined, 'sass') } } }, 'Build it')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, h('div', { class: 'gk-row' }, h('b', {}, 'Front end'), selBox(h, 'ch-afe', Object.entries(AFE).map(([k, v]) => [k, v.l]), v => { S.afe = v; chk() })), h('div', { class: 'gk-row' }, h('b', {}, 'Brain chip'), selBox(h, 'ch-mcu', Object.entries(MCU).map(([k, v]) => [k, v.l]), v => { S.mcu = v; chk() })), h('div', { class: 'gk-row' }, build), out, msg), quizBox)
      ctx.quiz(quizBox, [{ q: 'Why is a normal sound card input a poor EEG front end?', correct: 0, options: [{ text: 'It blocks the slow frequencies EEG lives in and has no hum protection', why: 'Yes. Audio inputs filter out the low end and are not built for microvolts.' }, { text: 'It has too many bits', why: 'Bits are not the problem.' }, { text: 'It is too cheap to work', why: 'Price is not the reason.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Think about what frequencies EEG uses.') })
      ctx.result('idle', 'Pick two chips', 'Choose from the drop-downs.')
    }
  })

  /* 32. PLACEMENT */
  const PLE = { alpha: ['O1', 'O2'], motor: ['C3', 'Cz', 'C4'], p300: ['Pz', 'Cz'], focus: ['Fp1', 'Fp2'] }
  M.push({
    id: 'placement', title: 'Place electrodes for the experiment', goal: 'Choose electrode sites by what you want to measure, and see what a headband cannot reach.', teaches: 'Sites for alpha, motor imagery, P300, focus and blinks, reference electrode, headband limits',
    job: 'Order up: for each experiment, click the right electrodes on the head. Then put a headband on and see how limited it is.',
    intro: `Okay so where you stick the electrodes decides what your device can do. Pick the spot for the experiment, not the other way round. You already know the naming code: letters for the lobe, odd left, even right, z the middle. Now use it. Pick an experiment, click its sites, press Check.`,
    concepts: ['electrode-placement-diy', 'ten-twenty-system', 'mu-beta-rhythm'],
    steps: [
      { id: 'alpha', text: 'Alpha with eyes closed: click O1 and O2, then Check', how: 'Pick the Alpha experiment, click the two back-of-the-head sites.' },
      { id: 'motor', text: 'Motor imagery: click C3, Cz and C4, then Check', how: 'Pick Motor imagery, click the three central sites.' },
      { id: 'band', text: 'Put on the headband, then try the motor experiment and see what is reachable', how: 'Press "Headband mode", pick Motor imagery, press Check.' },
      { id: 'quiz', text: 'Answer the question', how: 'What is the reference electrode for?' },
    ],
    tea: [
      { title: 'Experiment picks the sites', text: `Alpha with eyes closed is strongest at the back: O1 and O2. Motor imagery needs the hand motor strip: C3 and C4, with Cz on the midline. A P300 (the surprise response from the epoch lesson) is biggest at Pz and Cz. Focus and blinks show best at the forehead, Fp1 and Fp2. The same hardware can do all of them, if the electrodes are in the right place.` },
      { title: 'The reference completes the circuit', text: `EEG measures a voltage difference, so every channel needs a reference to compare with, often an earlobe or the mastoid bone behind the ear (a quiet place with no brain activity under it). Together with the driven right leg electrode, that is two more wires, which is why a "4 channel" system really has about 6 electrodes.` },
      { title: 'The headband compromise', text: `A headband is easy and comfortable, but it only reaches the forehead, so it can do blinks, focus and some frontal rhythms. It cannot see alpha at the back or mu at the motor strip. When a headband toy claims to read your movement thoughts, ask which electrode sees the motor cortex. It does not.` },
      { title: 'Practicalities', text: `Hair blocks contact, so dry electrodes work best on the forehead and worse at the scalp, where gel or spiky dry electrodes help. Mark positions with a measured cap rather than guessing, and check contact before every session. Good contact beats clever code.` },
    ],
    learned: ['Alpha at O1, O2; motor imagery at C3, Cz, C4; P300 at Pz, Cz; focus at Fp1, Fp2.', 'Every channel needs a reference, often earlobe or mastoid.', 'A headband only reaches the forehead.'],
    hints: ['O is occipital, at the back.', 'C is central, across the top.', 'A headband stays in front.'],
    build(ctx) {
      const { h, ns } = ctx
      let exp = 'alpha', sel = new Set(), band = false; const done = new Set()
      const svg = ns('svg', { viewBox: '-1.3 -1.3 2.6 2.6', class: 'gk-svg', style: 'max-height:380px' }), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'pl-tag' }), msg = h('div', { class: 'gk-ed-msg', 'data-testid': 'pl-msg' })
      const NAME = { alpha: 'Alpha with eyes closed', motor: 'Motor imagery', p300: 'P300 response', focus: 'Focus and blinks' }
      const draw = () => {
        svg.replaceChildren(ns('circle', { cx: 0, cy: 0, r: 1, fill: '#0b1627', stroke: BLUE, 'stroke-width': .03 }), ns('polygon', { points: '-.12,-1 0,-1.12 .12,-1', fill: BLUE }), txt(ns, -.07, -1.17, 'nose', { 'font-size': .08 }))
        if (band) svg.append(ns('rect', { x: -1.02, y: -.95, width: 2.04, height: .32, rx: .08, fill: 'rgba(255,209,102,.25)', stroke: GOLD, 'stroke-width': .015 }))
        Object.entries(SITES).forEach(([n, [x, y]]) => { const g = ns('g', { 'data-testid': 'pl-site-' + n, style: 'cursor:pointer' }), on = sel.has(n); g.append(ns('circle', { cx: x, cy: y, r: .075, fill: on ? '#2ee6a6' : '#1c2a4a', stroke: CYAN, 'stroke-width': .02 }), txt(ns, x - .06, y + .025, n, { 'font-size': .065, fill: on ? '#04101f' : '#e0ebff', 'pointer-events': 'none' })); g.addEventListener('click', () => { if (band && !['Fp1', 'Fp2'].includes(n)) { msg.className = 'gk-ed-msg bad'; msg.textContent = 'The headband cannot reach that site.'; return } sel.has(n) ? sel.delete(n) : sel.add(n); draw() }); svg.append(g) })
        tag.textContent = `Experiment: ${NAME[exp]} | selected: ${[...sel].join(', ') || 'none'} | headband: ${band ? 'ON' : 'off'}`
      }
      const expBtn = k => h('button', { class: 'gk-btn ghost', 'data-testid': 'pl-exp-' + k, onclick: () => { exp = k; sel = new Set(); msg.textContent = ''; msg.className = 'gk-ed-msg'; draw() } }, NAME[k])
      const chk = h('button', { class: 'gk-btn', 'data-testid': 'pl-check', onclick: () => {
        const need = PLE[exp], ok = need.length === sel.size && need.every(s => sel.has(s))
        if (band && ['alpha', 'motor', 'p300'].includes(exp)) { msg.className = 'gk-ed-msg bad'; msg.textContent = `A headband only reaches the forehead. It cannot see ${exp === 'motor' ? 'C3, Cz and C4 over the motor strip' : exp === 'alpha' ? 'O1 and O2 at the back' : 'Pz and Cz'}.`; if (exp === 'motor') ctx.mark('band'); ctx.result('fault', 'Out of reach', 'Choose the experiment to fit the hardware, or the hardware to fit the experiment.'); return }
        if (ok) { msg.className = 'gk-ed-msg good'; msg.textContent = `Correct: ${need.join(', ')}.`; if (exp === 'alpha') ctx.mark('alpha'); if (exp === 'motor') ctx.mark('motor') } else { msg.className = 'gk-ed-msg bad'; msg.textContent = `Not quite. Think about which lobe the signal comes from. You picked: ${[...sel].join(', ') || 'nothing'}.`; ctx.mistake('pl', undefined, 'sass') } } }, 'Check')
      const bandBtn = h('button', { class: 'gk-btn ghost', 'data-testid': 'pl-band', onclick: () => { band = !band; sel = new Set(); bandBtn.textContent = band ? 'Take the headband off' : 'Headband mode'; draw() } }, 'Headband mode')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), h('div', { class: 'gk-row' }, expBtn('alpha'), expBtn('motor'), expBtn('p300'), expBtn('focus')), h('div', { class: 'gk-row' }, chk, bandBtn), msg), quizBox); draw()
      ctx.quiz(quizBox, [{ q: 'What does the reference electrode (earlobe or mastoid) do?', correct: 1, options: [{ text: 'It reads the brain at the motor strip', why: 'That job belongs to C3, Cz and C4.' }, { text: 'It gives every channel a quiet point to compare against, since EEG is a voltage difference', why: 'Yes. Pick a spot with little brain activity beneath it.' }, { text: 'It powers the amplifier', why: 'Power comes from the battery.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'EEG is a difference between two points.') })
      ctx.result('idle', 'Alpha with eyes closed', 'Click the right sites, then Check.')
    }
  })

  /* 33. POWER */
  const PW = { mAh: 200, radio: 'wifi', reg: 'sw', caps: false }
  M.push({
    id: 'power', title: 'Power it quietly', goal: 'Battery life as mAh over mA, and why a noisy regulator ruins a microvolt signal.', teaches: 'LiPo battery, runtime = mAh / mA, LDO vs switching regulator, decoupling capacitors, radio current',
    job: 'Order up: pick the battery size and the radio so it lasts a full day, then pick a quiet regulator so the power supply does not drown the brain signal.',
    intro: `Okay so a noisy power supply goes straight into your brain signal. No filter, no mercy. Two jobs: make the battery last, and keep the supply quiet. Battery hours = capacity in milliamp-hours (mAh) divided by current draw in milliamps (mA). And the radio is a hungry, bursty guest. A LiPo battery is 3.7 V nominal.`,
    concepts: ['power-design', 'battery-safety', 'noise-snr'],
    steps: [
      { id: 'hours', text: 'Reach at least 10 hours of runtime', how: 'Raise the battery size or choose the Bluetooth Low Energy radio.' },
      { id: 'ldo', text: 'Switch the analog supply to a low-noise LDO regulator and watch the noise floor drop', how: 'Press the regulator button to change from switching to LDO.' },
      { id: 'caps', text: 'Add 0.1 µF decoupling at each supply pin and push the noise under 1 µV', how: 'Press "Add decoupling capacitors".' },
      { id: 'quiz', text: 'Answer the question', how: 'Which regulator is quieter?' },
    ],
    tea: [
      { title: 'Hours = mAh / mA', text: `A 200 mAh battery feeding a board that draws 100 mA lasts 2 hours. With Bluetooth Low Energy the draw dropped to about 20 mA and it lasted 10. The radio was the big current hog: Wi-Fi or Bluetooth bursts can pull hundreds of milliamps for a moment, so a battery must also handle peaks without its voltage sagging.` },
      { title: 'Why the regulator matters for noise', text: `A switching regulator is efficient but spits out ripple, tiny fast voltage jumps, that leak into the amplifier as hundreds of microvolts of fake signal. A low-dropout (LDO) regulator is lazier and a bit wasteful, but very quiet. The standard trick: efficient switcher up front for the bulk, then an LDO for the analog rail that feeds the amplifier.` },
      { title: 'Separate and decouple', text: `Keep the analog supply separate from the digital one, so the microcontroller's switching does not ride into the amplifier. Put a 0.1 µF ceramic capacitor right at every supply pin: it is a tiny local bucket that absorbs fast spikes before they spread. It cost almost nothing and saved most of the remaining noise here.` },
      { title: 'Safety link', text: `A small lithium battery also cuts mains pickup and keeps worst-case currents low. Treat LiPo cells with respect though: do not short them, do not puncture them, charge them with a proper charger, and never leave one charging unattended.` },
    ],
    learned: ['Runtime in hours = capacity in mAh / current in mA.', 'Switching regulators add noise, LDOs are quiet, so use an LDO on the analog rail.', 'Decouple every supply pin with 0.1 µF.'],
    hints: ['BLE draws far less than Wi-Fi.', 'LDO is quieter than a switcher.', '0.1 µF at each supply pin.'],
    build(ctx) {
      const { h } = ctx
      Object.assign(PW, { mAh: 200, radio: 'wifi', reg: 'sw', caps: false })
      const tag = h('span', { class: 'gk-tag hot', 'data-testid': 'pw-tag' }), tag2 = h('span', { class: 'gk-tag hot', 'data-testid': 'pw-tag2' })
      const draw = () => {
        const I = 12 + 4 + (PW.radio === 'wifi' ? 90 : 8), hrs = PW.mAh / I, noise = (PW.reg === 'sw' ? 120 : 3) * (PW.caps ? .25 : 1)
        tag.textContent = `${PW.mAh} mAh battery | AFE 12 mA + MCU 4 mA + radio ${PW.radio === 'wifi' ? 90 : 8} mA = ${I} mA | runtime ${hrs.toFixed(1)} hours`
        tag2.textContent = `Analog regulator: ${PW.reg === 'sw' ? 'switching (noisy)' : 'LDO (quiet)'}${PW.caps ? ' + decoupling' : ''} | supply noise reaching the signal: ${noise.toFixed(noise < 10 ? 2 : 0)} µV`
        if (hrs >= 10) ctx.mark('hours'); if (PW.reg === 'ldo') ctx.mark('ldo'); if (PW.reg === 'ldo' && PW.caps && noise < 1) ctx.mark('caps'); ctx.refresh()
      }
      const rad = h('button', { class: 'gk-btn ghost', 'data-testid': 'pw-radio', onclick: () => { PW.radio = PW.radio === 'wifi' ? 'ble' : 'wifi'; rad.textContent = 'Radio: ' + (PW.radio === 'wifi' ? 'Wi-Fi (90 mA)' : 'Bluetooth Low Energy (8 mA)'); draw() } }, 'Radio: Wi-Fi (90 mA)')
      const reg = h('button', { class: 'gk-btn ghost', 'data-testid': 'pw-reg', onclick: () => { PW.reg = PW.reg === 'sw' ? 'ldo' : 'sw'; reg.textContent = 'Analog regulator: ' + (PW.reg === 'sw' ? 'switching' : 'LDO'); draw(); if (PW.reg === 'sw') ctx.result('fault', 'Noisy rail', 'The switching ripple lands right in the EEG band.') } }, 'Analog regulator: switching')
      const cap = h('button', { class: 'gk-btn ghost', 'data-testid': 'pw-caps', onclick: () => { PW.caps = !PW.caps; cap.textContent = PW.caps ? 'Remove decoupling' : 'Add decoupling capacitors'; draw() } }, 'Add decoupling capacitors')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, tag, tag2, h('div', { class: 'gk-row' }, h('div', { style: 'flex:1;min-width:220px' }, h('div', { class: 'gk-tag' }, 'Battery size (mAh)'), slider(h, 'pw-mah', 100, 1000, 50, PW.mAh, v => { PW.mAh = v; draw() })), rad), h('div', { class: 'gk-row' }, reg, cap)), quizBox)
      ctx.quiz(quizBox, [{ q: 'Which regulator should feed the analog amplifier supply?', correct: 0, options: [{ text: 'A low-noise LDO', why: 'Yes. Quiet matters more than efficiency on the analog rail.' }, { text: 'A switching regulator, it is more efficient', why: 'Its ripple lands in the EEG band.' }, { text: 'Straight from the radio supply', why: 'Radio bursts are the loudest noise of all.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Quiet wins on the analog rail.') })
      draw(); ctx.result('idle', '200 mAh, Wi-Fi', 'Choose the radio, the regulator and the capacitors.')
    }
  })

  /* 34. LAYOUT */
  M.push({
    id: 'layout', title: 'Lay out the board', goal: 'PCB layout rules that keep hum and noise out of a microvolt amplifier.', teaches: 'Short symmetric differential traces, ground plane, analog and digital separation, shielding, antenna placement',
    job: 'Order up: a freshly drawn board picks up 400 microvolts of hum and noise. Apply the layout rules one at a time and watch the pickup fall.',
    intro: `Okay so on a board with microvolt signals, where you put a wire matters as much as which chip you chose. Placement is everything, just like at a dinner party. Every long wire is an antenna and every shared ground is a gossip line. Apply the five rules below and watch the noise meter drop.`,
    concepts: ['pcb-layout', 'common-mode-drl', 'power-design'],
    steps: [
      { id: 'three', text: 'Apply at least three rules to get the pickup under 20 µV', how: 'Press the rule buttons. Each one multiplies the noise down.' },
      { id: 'all', text: 'Apply all five rules to get the pickup under 2 µV', how: 'Do not forget to move the antenna away.' },
      { id: 'break', text: 'Break it: put the antenna right next to the inputs again', how: 'Press the antenna button back to "next to inputs" after fixing the others.' },
      { id: 'quiz', text: 'Answer the question', how: 'Why a solid ground plane?' },
    ],
    tea: [
      { title: 'Short and symmetric', text: `The two electrode inputs should travel the same short path, side by side, so any interference lands on both equally (common-mode) and the instrumentation amplifier cancels it. A long, uneven pair turns hum into a fake difference signal that the amplifier happily amplifies. This single rule cut the noise by about 4 times.` },
      { title: 'A solid ground plane', text: `One unbroken sheet of copper under the board gives every signal a short, low-resistance return path, and shields the layers above. Chopped-up grounds make return currents wander and pick up noise. It is cheap, and it helped by roughly 3 times.` },
      { title: 'Keep digital away from analog', text: `The microcontroller switches millions of times a second, and that clatter sneaks into the amplifier through shared traces and ground. Put the analog parts in their own corner, and let the digital return current have its own path. Together with a shielded cable (grounded at one end only) and twisted pairs on the electrode leads, hum pickup falls another 10 times.` },
      { title: 'The antenna is a loudspeaker', text: `The radio antenna sends strong signals, so keep it far from the inputs. Put it right next to the amplifier and the noise jumped back up. Layout is the art of keeping loud things away from quiet things. Check the datasheet's example layout before you invent your own.` },
    ],
    learned: ['Short symmetric input traces turn hum into common-mode noise that cancels.', 'A solid ground plane and separate analog and digital areas cut noise.', 'Keep the antenna far from the amplifier inputs.'],
    hints: ['Three rules are enough for under 20 µV.', 'All five give under 2 µV.', 'Antenna near the inputs spoils everything.'],
    build(ctx) {
      const { h } = ctx
      const R = { diff: { l: 'Short, symmetric input traces', f: .25 }, plane: { l: 'Solid ground plane', f: .3 }, split: { l: 'Analog and digital kept apart', f: .4 }, shield: { l: 'Shielded, twisted electrode cable', f: .3 }, ant: { l: 'Antenna far from the inputs', f: .25 } }
      const on = {}; let seenFar = false; const tag = h('span', { class: 'gk-tag hot', 'data-testid': 'ly-tag' }), bar = h('div', { style: 'height:16px;background:#0a101c;border:1px solid var(--border);border-radius:8px;overflow:hidden' }, h('div', { 'data-testid': 'ly-bar', style: 'height:100%;width:100%;background:linear-gradient(90deg,#2ee6a6,#ffd166,#ff7a90)' }))
      const btns = {}
      const draw = () => {
        const pick = Object.keys(R).reduce((p, k) => p * (on[k] ? R[k].f : 1), 400), n = Object.values(on).filter(Boolean).length
        tag.textContent = `Rules applied: ${n} of 5 | noise and hum picked up: ${pick.toFixed(pick < 10 ? 1 : 0)} µV`
        bar.firstChild.style.width = Math.min(100, pick / 400 * 100) + '%'
        Object.entries(btns).forEach(([k, b]) => { b.className = 'gk-btn' + (on[k] ? '' : ' ghost'); b.textContent = (k === 'ant' ? (on[k] ? 'Antenna far from the inputs' : 'Antenna next to the inputs') : (on[k] ? '✓ ' : '') + R[k].l) })
        if (n >= 3 && pick <= 20) ctx.mark('three'); if (n === 5 && pick <= 2) { ctx.mark('all'); ctx.result('success', 'Quiet board', 'Under 2 µV of pickup. Now a 20 µV alpha rhythm is easy to see.') }
        if (on.ant) seenFar = true; if (seenFar && !on.ant && ['diff', 'plane', 'split', 'shield'].every(k => on[k])) { ctx.mark('break'); ctx.result('fault', 'Antenna spike', 'With the antenna next to the inputs, the radio bursts pour straight into the amplifier.') } ctx.refresh()
      }
      const mk = k => (btns[k] = h('button', { class: 'gk-btn ghost', 'data-testid': 'ly-' + k, onclick: () => { on[k] = !on[k]; draw() } }, R[k].l))
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, tag, bar, h('div', { class: 'gk-row' }, mk('diff'), mk('plane'), mk('split')), h('div', { class: 'gk-row' }, mk('shield'), mk('ant'))), quizBox)
      ctx.quiz(quizBox, [{ q: 'Why should the two electrode input traces be short and symmetric?', correct: 1, options: [{ text: 'To make the board look neat', why: 'Looks do not matter, noise does.' }, { text: 'So interference hits both equally and the instrumentation amplifier cancels it as common-mode', why: 'Yes. Uneven traces turn hum into a fake difference signal.' }, { text: 'To save copper', why: 'The reason is noise.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Think about common-mode versus difference.') })
      draw(); ctx.result('idle', '400 µV of pickup', 'Apply the layout rules.')
    }
  })

  /* 35. FIRMWARE AND STREAMING */
  const FW = { ch: 4, sps: 250 }
  M.push({
    id: 'firmware', title: 'Move the numbers without losing any', goal: 'Data rate, radio limits and packet counters in the firmware.', teaches: '24 bits = 3 bytes, data rate = channels x bytes x samples per second, radio throughput, packet counters, DRDY',
    job: 'Order up: the firmware is a courier. Work out how many bytes per second it must deliver, find the radio limit, and then catch the packets that went missing.',
    intro: `Okay so the firmware has exactly one job: move numbers from the ADC to the laptop without dropping or reordering any. Each 24-bit sample is 3 bytes. Eight channels at 250 samples per second (SPS) is 8 x 3 x 250 = 6,000 bytes every second. A radio can only carry so much, so you must check the math. Every packet also carries a counter, so the laptop can spot gaps.`,
    concepts: ['firmware-streaming', 'sampling-nyquist', 'adc-resolution'],
    steps: [
      { id: 'rate', text: 'Set 8 channels at 250 SPS and read the data rate (6,000 bytes per second)', how: 'Slide channels to 8 and samples per second to 250.' },
      { id: 'over', text: 'Push the settings above the radio limit and watch packets get dropped', how: 'Raise samples per second until the bar goes red.' },
      { id: 'gap', text: 'Find the missing packet numbers in the stream and type them', how: 'Look at the counter list, find the skipped numbers, type them separated by commas, press Check.' },
      { id: 'quiz', text: 'Answer the question', how: 'Why a counter in every packet?' },
    ],
    tea: [
      { title: 'Count the bytes', text: `Data rate = channels x 3 bytes x samples per second. 4 channels at 250 SPS is 3,000 bytes per second, 8 channels is 6,000, and 8 channels at 1,000 SPS is 24,000. Add a few bytes of header per packet. Always do this sum before you pick the radio, not after.` },
      { title: 'Radios have limits', text: `Bluetooth Low Energy carries only a few kilobytes per second in practice (we used 10,000 as a round number), while Wi-Fi can carry far more but costs a lot of battery. When the data rate beats the radio limit, the buffer overflows and samples are simply lost. The fixes: fewer channels, a lower sample rate, bigger packets sent less often, or smarter packing.` },
      { title: 'Counters expose the gaps', text: `Each packet carries a number that goes up by one. The laptop sees 105, 106, 108 and instantly knows 107 never arrived. You can then log it, interpolate a tiny gap, or throw away that epoch. Without a counter, dropped samples silently shift your timing and ruin filters, spectra and every timing-based analysis.` },
      { title: 'The courier workflow', text: `The ADS1299 pulls a DRDY (data ready) line low when a fresh sample is ready. The microcontroller reads it over SPI, stamps a counter, packs bytes and hands the packet to the radio. On the laptop side, tools like BrainFlow, Lab Streaming Layer (LSL) and MNE in Python receive the stream. Always log the raw data to a file, and process a copy.` },
    ],
    learned: ['Data rate = channels x 3 bytes x samples per second.', 'If data beats the radio limit, samples drop.', 'A counter in every packet exposes missing data.'],
    hints: ['8 x 3 x 250 = 6,000.', 'The radio limit here is about 10,000 bytes per second.', 'Missing numbers are 107 and 113.'],
    build(ctx) {
      const { h } = ctx
      Object.assign(FW, { ch: 4, sps: 250 })
      const tag = h('span', { class: 'gk-tag hot', 'data-testid': 'fw-tag' }), bar = h('div', { style: 'height:16px;background:#0a101c;border:1px solid var(--border);border-radius:8px;overflow:hidden' }, h('div', { 'data-testid': 'fw-bar', style: 'height:100%;width:0;background:#2ee6a6' }))
      const draw = () => { const B = FW.ch * 3 * FW.sps, lim = 10000, over = B > lim; bar.firstChild.style.width = Math.min(100, B / lim * 100) + '%'; bar.firstChild.style.background = over ? '#ff4d6d' : '#2ee6a6'
        tag.textContent = `${FW.ch} channels x 3 bytes x ${FW.sps} SPS = ${B.toLocaleString()} bytes per second | radio limit about ${lim.toLocaleString()} | ${over ? `OVER by ${(B - lim).toLocaleString()}: packets are being dropped` : 'fits'}`
        if (FW.ch === 8 && FW.sps === 250) ctx.mark('rate'); if (over) { ctx.mark('over'); ctx.result('fault', 'Dropping packets', 'The radio cannot carry that much. Reduce channels or sample rate.') } ctx.refresh() }
      const SEQ = [101, 102, 103, 104, 105, 106, 108, 109, 110, 111, 112, 114, 115, 116], inp = h('input', { 'data-testid': 'fw-gap', placeholder: 'e.g. 150, 160', style: 'padding:8px;background:#02060a;color:#eafcff;border:1px solid var(--border);border-radius:8px;font-family:var(--mono)' }), msg = h('div', { class: 'gk-ed-msg', 'data-testid': 'fw-msg' })
      const chk = h('button', { class: 'gk-btn', 'data-testid': 'fw-check', onclick: () => { const v = inp.value.split(/[ ,]+/).filter(Boolean).map(Number).sort((a, b) => a - b).join(','); if (v === '107,113') { msg.className = 'gk-ed-msg good'; msg.textContent = '107 and 113 never arrived. That is exactly what the counter is for.'; ctx.mark('gap') } else { msg.className = 'gk-ed-msg bad'; msg.textContent = 'Look for numbers that are skipped in the list.'; ctx.mistake('fw', undefined, 'sass') } } }, 'Check')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, tag, bar, h('div', { class: 'gk-row' }, h('div', { style: 'flex:1;min-width:180px' }, h('div', { class: 'gk-tag' }, 'Channels'), slider(h, 'fw-ch', 1, 8, 1, FW.ch, v => { FW.ch = v; draw() })), h('div', { style: 'flex:1;min-width:180px' }, h('div', { class: 'gk-tag' }, 'Samples per second'), slider(h, 'fw-sps', 125, 1000, 125, FW.sps, v => { FW.sps = v; draw() })))), h('div', { class: 'gk-lab', style: 'margin-top:8px' }, h('div', { class: 'gk-tag hot' }, 'Packet counters received by the laptop'), h('pre', { class: 'gk-ed-out' }, SEQ.join(', ')), h('div', { class: 'gk-row' }, inp, chk), msg), quizBox)
      ctx.quiz(quizBox, [{ q: 'Why does every packet carry an increasing counter number?', correct: 0, options: [{ text: 'So the laptop can detect dropped or reordered packets', why: 'Yes. A gap in the counter shows data went missing.' }, { text: 'To make packets heavier', why: 'It is only a byte or two.' }, { text: 'To encrypt the data', why: 'A counter is not encryption.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Think about what a missing number tells you.') })
      draw(); ctx.result('idle', '4 channels at 250 SPS', 'Slide the channels and samples per second.')
    }
  })

  /* 36. TESTING AND VALIDATION */
  M.push({
    id: 'testing', title: 'Prove your build tells the truth', goal: 'A validation checklist: noise floor, known sine, calibration, alpha test and a reference.', teaches: 'Noise floor, known test signal, gain calibration, alpha eyes-closed test, comparing with a reference, lab notebook',
    job: 'Order up: you built a board. Before trusting it with a brain, run the fact-checking checklist from easy to convincing. One test will catch a hidden gain error.',
    intro: `Okay so how do you know your homemade amplifier is telling the truth and not just making stuff up? Run the checks from easiest to most convincing: short the inputs and measure the noise floor, feed it a known sine wave through a divider, then the human tests: blinks, jaw clenches, and the alpha eyes-closed test. Press the tests in order.`,
    concepts: ['testing-validation', 'noise-snr', 'alpha-rhythm'],
    steps: [
      { id: 'noise', text: 'Run the noise floor test (inputs shorted)', how: 'Press "Noise floor". Under about 2 µV rms is good.' },
      { id: 'sine', text: 'Run the known-sine test and spot the hidden gain error', how: 'Press "Known sine". It should read 100 µV.' },
      { id: 'calib', text: 'Apply the calibration, then repeat the sine test', how: 'Press "Apply calibration", then run the sine test again.' },
      { id: 'alpha', text: 'Run the alpha eyes-closed test and compare with a reference device', how: 'Press "Alpha test", then "Compare with a reference".' },
      { id: 'quiz', text: 'Answer the question', how: 'Why a known signal first?' },
    ],
    tea: [
      { title: 'Noise floor first', text: `Short the inputs together (or to the reference) and record. Whatever you see is the noise of your own board, with no brain involved. Under about 1 to 2 µV rms is a decent number; ours read 1.4. If it is 20 µV, no amount of clever software will rescue a 10 µV signal.` },
      { title: 'A known signal catches lies', text: `A signal generator through a 1000:1 divider gives a precise 100 µV test sine. Our board read only 80 µV, a 20 percent gain error hidden in the front end (a slightly wrong resistor). Without a known input you would have trusted every number forever. The fix is a calibration factor of 1.25 applied in software or a corrected resistor, and then the test passed.` },
      { title: 'Then the human tests', text: `Blinks should show a big smooth bump at the forehead, a jaw clench noisy bursts, and closing your eyes should lift alpha at O1 and O2 to two or three times the baseline, the Berger effect from earlier. If the alpha test passes, that is proof of life: the whole chain, electrodes to host, works.` },
      { title: 'The convincing finale', text: `The strongest test is comparing your board against a reference device (a commercial EEG, even a trusted OpenBCI) recording the same thing at the same time. A correlation near 1 means your numbers agree. And always keep a lab notebook: settings, dates, photos, results. You will thank yourself in a week. Remember: this is a learning project, not a medical device.` },
    ],
    learned: ['Measure the noise floor with shorted inputs first.', 'A known test signal reveals hidden gain errors, then you calibrate.', 'The alpha test and a reference device are the convincing checks.'],
    hints: ['Noise floor with inputs shorted.', 'Expect 100 µV from the known sine.', 'Alpha should be 2 to 3 times higher with eyes closed.'],
    build(ctx) {
      const { h } = ctx; const S = { calib: false, sineBad: false, afterCal: false }
      const out = h('pre', { class: 'gk-ed-out', 'data-testid': 'ts-out' })
      const log = t => { out.textContent += t + '\n' }
      const btn = (id, label, fn, cls) => h('button', { class: 'gk-btn ' + (cls || ''), 'data-testid': 'ts-' + id, onclick: fn }, label)
      const noise = () => { log('NOISE FLOOR (inputs shorted): 1.4 µV rms. Good, under 2 µV.'); ctx.mark('noise') }
      const sine = () => { const v = S.calib ? 100 : 80; log(`KNOWN SINE: expected 100 µV, board reads ${v} µV` + (S.calib ? '. Calibrated, matches.' : '. 20 percent low! A hidden gain error.')); if (!S.calib) { S.sineBad = true; ctx.mark('sine'); ctx.mistake('ts', 'The board reads 80 µV for a 100 µV input. That would have fooled you forever without a known signal.', 'sass') } else if (S.sineBad) ctx.mark('calib') }
      const cal = () => { S.calib = true; log('CALIBRATION: multiplied all channels by 1.25 (80 x 1.25 = 100). Run the known sine again.') }
      let alphaDone = false
      const alpha = () => { log('ALPHA TEST: eyes open 0.8, eyes closed 2.6 (3.3x). Berger effect seen at O1 and O2.'); alphaDone = true }
      const ref = () => { log('REFERENCE COMPARISON: correlation with the commercial device 0.97' + (S.calib ? '' : ', but your amplitude is 20% low, calibrate!')); if (alphaDone && S.calib) ctx.mark('alpha') }
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, h('div', { class: 'gk-row' }, btn('noise', 'Noise floor', noise), btn('sine', 'Known sine', sine), btn('cal', 'Apply calibration', cal, 'ghost')), h('div', { class: 'gk-row' }, btn('alpha', 'Alpha test', alpha, 'ghost'), btn('ref', 'Compare with a reference', ref, 'ghost')), out), quizBox)
      ctx.quiz(quizBox, [{ q: 'Why test a new amplifier with a known test signal before using it on a person?', correct: 1, options: [{ text: 'It makes the board run faster', why: 'Testing does not change speed.' }, { text: 'Because you can compare what it reads with the true value and catch hidden errors such as wrong gain', why: 'Yes. With no known input you cannot tell a lie from the truth.' }, { text: 'Because people dislike testing', why: 'The point is safety and truth.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'A known input has a known right answer.') })
      ctx.result('idle', 'Checklist ready', 'Start with the noise floor.')
    }
  })

  /* ============ EXTRA LESSONS: close the gaps ============ */
  const seeded = a => { let s = a >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296 } }
  const gz = r => { let u = 0; while (!u) u = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r()) }
  const sel2 = (h, id, opts, fn) => h('select', { 'data-testid': id, style: 'padding:6px;background:#02060a;color:#eafcff;border:1px solid var(--border);border-radius:8px;max-width:100%', onchange: e => fn(e.target.value) }, h('option', { value: '' }, 'choose...'), ...opts.map(([v, l]) => h('option', { value: v }, l)))

  /* TRANSMITTERS */
  M.push({
    id: 'transmitters', title: 'Meet the brain chemicals', goal: 'Dopamine, serotonin, acetylcholine, noradrenaline, and how caffeine and alcohol nudge an EEG.', teaches: 'Neurotransmitter roles, effects of caffeine and alcohol on EEG bands',
    job: 'Order up: match four chemical messengers to their jobs, then see what a coffee and a drink do to the brainwave bands.',
    intro: `Okay so you know neurons talk across the gap with chemicals. Different chemicals do different jobs, like different departments in a gossip network. Dopamine is the hype man, serotonin the mood dial, acetylcholine runs muscles and attention, and noradrenaline is the alarm bell. And because your EEG depends on the brain state, what you drink can shift your bands.`,
    concepts: ['dopamine', 'serotonin', 'acetylcholine', 'noradrenaline', 'drugs-and-eeg'],
    steps: [
      { id: 'match', text: 'Match all four chemicals to their jobs, then press Check', how: 'Dopamine wants and rewards, serotonin mood, acetylcholine muscles and attention, noradrenaline alarm.' },
      { id: 'coffee', text: 'Give the brain a coffee and read the bands', how: 'Press Caffeine. Watch alpha and beta.' },
      { id: 'drink', text: 'Now try alcohol and compare', how: 'Press Alcohol. Notice the slow bands.' },
      { id: 'quiz', text: 'Answer the question', how: 'What should you do before recording?' },
    ],
    tea: [
      { title: 'Four messengers, four jobs', text: `Dopamine is about wanting, motivation and reward prediction, the "this will be good" chemical, not simply pleasure. Serotonin helps regulate mood, sleep and appetite. Acetylcholine drives muscles at the neuromuscular junction and helps attention and learning. Noradrenaline is the alarm bell: alertness, arousal and stress. Real brains use them in overlapping ways, so these are labels for main themes, not rigid boxes.` },
      { title: 'Chemistry reshapes the EEG', text: `Caffeine tends to make you more alert, and in EEG you often see less alpha and a bit more beta. Alcohol tends to slow the brain: more slow activity such as theta, and changes in alpha. These are general tendencies, they vary by person, dose and timing. Many medicines change EEG too, and that is why clinics ask what you took.` },
      { title: 'Why BCI builders care', text: `If you calibrate a BCI after a double espresso and use it after a sleepless night, the bands moved and your decoder is wrong. Track caffeine, sleep and time of day in your lab notebook, record at similar times, and recalibrate when conditions change. Alertness changes everything about your baseline.` },
      { title: 'A safe attitude', text: `This is education, not a guide to taking substances. Do not self-experiment with drugs to alter your EEG. If medication or health is involved, ask a doctor. And remember the take-home: your brain chemistry is part of your signal.` },
    ],
    learned: ['Dopamine is reward and motivation, serotonin mood and sleep, acetylcholine muscles and attention, noradrenaline alarm.', 'Caffeine and alcohol shift EEG bands in typical directions.', 'Record conditions in your notebook and recalibrate when they change.'],
    hints: ['Noradrenaline is the alarm bell.', 'Caffeine lowers alpha, raises beta.', 'Alcohol adds slow activity.'],
    build(ctx) {
      const { h, ns } = ctx; const pick = {}
      const JOBS = [['rew', 'Reward, wanting and motivation'], ['mood', 'Mood, sleep and appetite'], ['mus', 'Muscles and attention'], ['alarm', 'Alarm and alertness']]
      const TX = [['Dopamine', 'rew'], ['Serotonin', 'mood'], ['Acetylcholine', 'mus'], ['Noradrenaline', 'alarm']]
      const msg = h('div', { class: 'gk-ed-msg', 'data-testid': 'tr-msg' })
      const rows = TX.map(([n, k], i) => h('div', { class: 'gk-row' }, h('b', { style: 'min-width:120px' }, n), sel2(h, 'tr-sel-' + i, JOBS, v => { pick[i] = v })))
      const chk = h('button', { class: 'gk-btn', 'data-testid': 'tr-check', onclick: () => { const bad = TX.filter((t, i) => pick[i] !== t[1]).length; if (bad) { msg.className = 'gk-ed-msg bad'; msg.textContent = `${bad} wrong or empty. Alarm bell: noradrenaline. Hype man: dopamine.`; ctx.mistake('tr', undefined, 'sass') } else { msg.className = 'gk-ed-msg good'; msg.textContent = 'All four match.'; ctx.mark('match') } } }, 'Check')
      const svg = ns('svg', { viewBox: '0 0 460 150', class: 'gk-svg', style: 'max-height:200px' }), g = ns('g'), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'tr-tag' })
      svg.append(g)
      const base = { delta: 1, theta: 1, alpha: 2, beta: 1.2 }, eff = { none: [1, 1, 1, 1], coffee: [.9, .8, .6, 1.6], alcohol: [1.3, 1.8, 1.5, .8] }
      let cur = 'none'
      const draw = () => { g.replaceChildren(); Object.keys(base).forEach((b, i) => { const v = base[b] * eff[cur][i]; g.append(ns('rect', { x: 30 + i * 105, y: 125 - v * 38, width: 70, height: v * 38, fill: [ROSE, VIO, CYAN, MINT][i], opacity: .8 }), txt(ns, 40 + i * 105, 143, b + ' ' + v.toFixed(1))) }); tag.textContent = { none: 'Sober baseline', coffee: 'After caffeine: alpha down, beta up', alcohol: 'After alcohol: slow bands up, beta down' }[cur] }
      const mk = (k, l) => h('button', { class: 'gk-btn ghost', 'data-testid': 'tr-' + k, onclick: () => { cur = k; draw(); if (k === 'coffee') ctx.mark('coffee'); if (k === 'alcohol') ctx.mark('drink') } }, l)
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, ...rows, h('div', { class: 'gk-row' }, chk), msg), h('div', { class: 'gk-lab', style: 'margin-top:8px' }, svg, tag, h('div', { class: 'gk-row' }, mk('none', 'Sober'), mk('coffee', 'Caffeine'), mk('alcohol', 'Alcohol'))), quizBox); draw()
      ctx.quiz(quizBox, [{ q: 'Why note caffeine and sleep in your EEG lab notebook?', correct: 1, options: [{ text: 'So the notebook looks serious', why: 'It is practical, not decoration.' }, { text: 'They shift your bands, so your baseline and decoder may change between sessions', why: 'Yes. Alertness and substances move the baseline.' }, { text: 'Because EEG cannot be recorded after coffee', why: 'It can, the bands just move.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Think about calibrating on one day and using on another.') })
      ctx.result('idle', 'Four messengers', 'Match them to their jobs.')
    }
  })

  /* SLEEP STAGES */
  M.push({
    id: 'sleep', title: 'Read a night of sleep', goal: 'Sleep stages from EEG: wake, N1, N2, N3 and REM.', teaches: 'Sleep stages, delta waves, theta, spindles, REM',
    job: 'Order up: five 30 second slices of an overnight EEG are mixed up. Name each stage by the shape of its brainwaves.',
    intro: `Okay so sleep is not one state, it cycles. Awake you see fast, small waves with alpha. Light sleep slows to theta. Deeper sleep adds little bursts called spindles. Deep sleep is dominated by huge slow delta waves. And REM, where you dream, looks surprisingly like being awake. Doctors read exactly these shapes to score a night.`,
    concepts: ['sleep-stages-eeg', 'frequency-bands', 'delta-theta'],
    steps: [{ id: 'label', text: 'Name all five traces, then press Check', how: 'Slow and huge is deep sleep. Fast and small is wake or REM.' }, { id: 'quiz', text: 'Answer the question', how: 'Where do you find the biggest, slowest waves?' }],
    tea: [
      { title: 'Wake: small and fast', text: `Awake, especially eyes closed, you see alpha at about 10 Hz mixed with faster beta, in small amplitudes. Many different brain areas are busy, so nothing is perfectly in sync and the waves stay small.` },
      { title: 'N1 and N2: slowing down', text: `N1 is light drowsiness, with theta (4 to 8 Hz) taking over. N2 is real light sleep, with a theta background plus sleep spindles (short bursts around 12 to 15 Hz) and K-complexes. Spindles are believed to help protect sleep and store memories.` },
      { title: 'N3: the big slow waves', text: `Deep or slow wave sleep is dominated by large delta waves under 4 Hz. Neurons fire in giant synchronized swings, so the EEG amplitude is the biggest of the night. It is the hardest stage to wake from, and important for recovery.` },
      { title: 'REM: the trickster', text: `In REM the brain is active again and the EEG looks like wake, small and mixed fast, but the body muscles are switched off and the eyes dart. Dreams are most vivid here. Wearable sleep trackers guess stages from movement and heart rate, EEG is the real reference, and a BCI can read sleep stages with a couple of electrodes.` },
    ],
    learned: ['Wake has fast, small waves with alpha, N1 has theta, N2 has spindles, N3 has large delta, REM looks like wake.', 'Deep sleep has the biggest amplitudes because neurons sync in slow swings.', 'EEG is the gold standard for sleep staging.'],
    hints: ['N3 has the biggest slowest waves.', 'N2 has short fast bursts called spindles.', 'REM looks a lot like wake.'],
    build(ctx) {
      const { h, ns } = ctx; const r = seeded(4); const pick = {}
      const order = ['n3', 'wake', 'rem', 'n2', 'n1']
      const gen = k => i => { const t = i / 300 * 2, n = (r() - .5)
        if (k === 'wake') return .5 * Math.sin(2 * Math.PI * 10 * t) + .5 * Math.sin(2 * Math.PI * 20 * t + 1) + n * .6
        if (k === 'n1') return .8 * Math.sin(2 * Math.PI * 6 * t) + n * .4
        if (k === 'n2') return .6 * Math.sin(2 * Math.PI * 5 * t) + (t > .8 && t < 1.2 ? 1.1 * Math.sin(2 * Math.PI * 13 * t) * Math.sin(Math.PI * (t - .8) / .4) : 0) + n * .3
        if (k === 'n3') return 2.8 * Math.sin(2 * Math.PI * 1.1 * t) + .6 * Math.sin(2 * Math.PI * 2.4 * t) + n * .3
        return .45 * Math.sin(2 * Math.PI * 9 * t) + .5 * Math.sin(2 * Math.PI * 17 * t + 2) + n * .7 }
      const rows = order.map((k, i) => { const svg = ns('svg', { viewBox: '0 0 460 80', class: 'gk-svg', style: 'max-height:90px' }); svg.append(ns('line', { x1: 0, x2: 460, y1: 40, y2: 40, stroke: DIM }), ns('polyline', { fill: 'none', stroke: CYAN, 'stroke-width': 1.5, points: Array.from({ length: 301 }, (_, j) => `${j / 300 * 450 + 5},${40 - gen(k)(j) * 10}`).join(' ') }))
        return h('div', {}, h('div', { class: 'gk-row' }, h('b', {}, 'ABCDE'[i]), sel2(h, 'sl-sel-' + 'ABCDE'[i], [['wake', 'Wake'], ['n1', 'N1 (drowsy)'], ['n2', 'N2 (light sleep)'], ['n3', 'N3 (deep sleep)'], ['rem', 'REM (dreaming)']], v => { pick[k] = v })), svg) })
      const msg = h('div', { class: 'gk-ed-msg', 'data-testid': 'sl-msg' })
      const chk = h('button', { class: 'gk-btn', 'data-testid': 'sl-check', onclick: () => { const bad = order.filter(k => pick[k] !== k).length; if (bad) { msg.className = 'gk-ed-msg bad'; msg.textContent = `${bad} wrong or empty. Biggest and slowest is N3. Short bursts mean N2. Wake and REM are both small and fast, REM is a bit more jumbled.`; ctx.mistake('sl', undefined, 'sass') } else { msg.className = 'gk-ed-msg good'; msg.textContent = 'All five staged correctly.'; ctx.mark('label') } } }, 'Check')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, ...rows, h('div', { class: 'gk-row' }, chk), msg), quizBox)
      ctx.quiz(quizBox, [{ q: 'In which sleep stage do you see the largest, slowest EEG waves?', correct: 1, options: [{ text: 'REM', why: 'REM looks like being awake.' }, { text: 'N3, deep slow wave sleep', why: 'Yes. Huge synchronized delta swings under 4 Hz.' }, { text: 'Wake with eyes open', why: 'That one is fast and small.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Delta is under 4 Hz.') })
      ctx.result('idle', 'Five sleep slices', 'Name each one.')
    }
  })

  /* SPATIAL FILTERS */
  M.push({
    id: 'spatial', title: 'Filter in space, not time', goal: 'Common average reference, Laplacian and CSP: use many electrodes to cancel noise and sharpen a source.', teaches: 'CAR, Laplacian, CSP, common noise vs local signal',
    job: 'Order up: eight electrodes share one big drifting noise, but the brain rhythm under C3 is local. Combine the channels to clean it.',
    intro: `Okay so so far we filtered each channel over time. Spatial filters mix channels together instead. Common average reference (CAR) subtracts the average of all channels, so noise that hits every channel the same way disappears. A Laplacian subtracts the nearby neighbors, so only the local source remains. CSP goes further and learns the best mix for telling two tasks apart.`,
    concepts: ['spatial-filters', 'artifact-removal', 'mu-beta-rhythm'],
    steps: [
      { id: 'car', text: 'Apply CAR and watch the common noise at C3 collapse', how: 'Press "CAR". Look at the common noise number.' },
      { id: 'lap', text: 'Apply the Laplacian and watch leakage from far away shrink', how: 'Press "Laplacian at C3". Look at the leakage number.' },
      { id: 'csp', text: 'Press "Learn a CSP filter" and compare how well it separates left from right', how: 'Compare the variance bars.' },
      { id: 'quiz', text: 'Answer the question', how: 'What does CAR remove?' },
    ],
    tea: [
      { title: 'Same noise everywhere: subtract it', text: `Drift, hum and a shaky reference electrode hit all channels together. The average of all channels is mostly that common noise, so subtracting it (CAR) removes it, and the local rhythm stays. Common noise at C3 fell from 30 to about 1.5 µV. Careful: if one channel is very noisy it pollutes the average and spreads to all the others.` },
      { title: 'Laplacian: only the neighbors', text: `Subtract the average of the four nearest neighbors from C3 and you cancel everything that is broad and smooth, including signals from far away that spread through the skull by volume conduction. What remains is the narrow local source under C3. That is why motor imagery BCIs love small Laplacian derivations.` },
      { title: 'CSP: learn the best mix', text: `Common Spatial Patterns is a smart spatial filter learned from labeled trials. It finds a mix of channels whose variance (band power) is highest for left-hand imagery and lowest for right-hand imagery. The bars show the raw channel separating the classes weakly (1.0 vs 0.6) and the CSP component strongly (1.0 vs 0.15). It is a classic tool for motor imagery.` },
      { title: 'More channels, more power', text: `Spatial filtering is why more electrodes help even when you only care about one spot: the extra channels let you cancel noise and isolate sources. With only one or two channels you cannot do any of this, which is a limit of headband-style devices.` },
    ],
    learned: ['CAR subtracts the average of all channels to remove common noise.', 'A Laplacian subtracts neighbors to isolate the local source.', 'CSP learns the channel mix that best separates two tasks.'],
    hints: ['Common noise is the same on every channel.', 'Far-away leakage is broad.', 'CSP uses labeled trials.'],
    build(ctx) {
      const { h, ns } = ctx; let mode = 'raw'; const seen = {}
      const svg = ns('svg', { viewBox: '0 0 460 180', class: 'gk-svg', style: 'max-height:260px' }), line = ns('polyline', { fill: 'none', stroke: CYAN, 'stroke-width': 2.2 }), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'sp-tag' }), tag2 = h('span', { class: 'gk-tag', 'data-testid': 'sp-tag2' }), csp = h('div', { class: 'gk-row', 'data-testid': 'sp-csp' })
      svg.append(txt(ns, 6, 12, 'signal at C3'), ns('line', { x1: 0, x2: 460, y1: 95, y2: 95, stroke: DIM }), line)
      const common = { raw: 30, car: 1.5, lap: 1 }, leak = { raw: 40, car: 40, lap: 5 }
      const draw = () => { const k = mode, amp = k === 'raw' ? 30 : 5
        line.setAttribute('points', Array.from({ length: 231 }, (_, i) => { const t = i / 230; return `${i * 2},${95 - (k === 'raw' ? 30 * Math.sin(2 * Math.PI * .8 * t + 1) * .9 : 0) - 5 * Math.sin(2 * Math.PI * 10 * t * 1.0 * 1.5) * 4 - (k === 'car' ? 3 : 0) * Math.sin(2 * Math.PI * 3 * t)}` }).join(' '))
        tag.textContent = `View: ${{ raw: 'raw channel', car: 'after CAR', lap: 'after Laplacian' }[k]} | common noise at C3: ${common[k]} µV | leakage from far sources: ${leak[k]}%`
        tag2.textContent = 'Local mu rhythm (5 µV, 10 Hz) is what we want to keep' }
      const mk = (k, l) => h('button', { class: 'gk-btn ghost', 'data-testid': 'sp-' + k, onclick: () => { mode = k; draw(); if (k === 'car') ctx.mark('car'); if (k === 'lap') ctx.mark('lap') } }, l)
      const cspBtn = h('button', { class: 'gk-btn', 'data-testid': 'sp-csp-btn', onclick: () => { csp.replaceChildren(h('span', { class: 'gk-tag', style: 'border-color:#ff7a90' }, 'Raw C3 variance: left 1.0, right 0.6 (weak difference)'), h('span', { class: 'gk-tag', style: 'border-color:#2ee6a6' }, 'CSP component variance: left 1.0, right 0.15 (strong difference)')); ctx.mark('csp') } }, 'Learn a CSP filter')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), tag2, h('div', { class: 'gk-row' }, mk('raw', 'Raw'), mk('car', 'CAR'), mk('lap', 'Laplacian at C3'), cspBtn), csp), quizBox); draw()
      ctx.quiz(quizBox, [{ q: 'Which noise does a common average reference (CAR) remove best?', correct: 0, options: [{ text: 'Noise that hits every channel about equally, like a drifting reference', why: 'Yes. It is in the average, so subtracting the average removes it.' }, { text: 'Noise on one electrode only', why: 'That noise stays, and even leaks into the average.' }, { text: 'The 10 Hz brain rhythm', why: 'The local rhythm is what we want to keep.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Common means the same on all channels.') })
      ctx.result('idle', 'Raw channel', 'Press CAR.')
    }
  })

  /* REAL-TIME LOOP */
  const RT = { win: 1000, proc: 20, radio: 60, disp: 16 }
  M.push({
    id: 'realtime', title: 'Beat the latency budget', goal: 'The real-time BCI loop: window, processing, radio and display add up to feedback delay.', teaches: 'Latency budget, window length vs accuracy, real-time loop',
    job: 'Order up: a cursor must feel instant, under about 300 ms. Tune the window, the processing, the radio and the display, and watch the accuracy trade-off.',
    intro: `Okay so a real BCI is a loop: record, window, process, decode, send, draw, repeat. The user sees the result only after all of that, and feedback that arrives late feels sluggish and makes the brain harder to train. Latency (delay) is the budget you must spend carefully. Short windows react fast but decode worse, long windows decode well but feel slow.`,
    concepts: ['realtime-loop', 'classification', 'firmware-streaming'],
    steps: [
      { id: 'fast', text: 'Get total latency at or under 300 ms while keeping accuracy at 80% or more', how: 'Window around 400 ms, with small processing, radio and display times.' },
      { id: 'slow', text: 'Break it: push the latency over 1,000 ms and feel the lag', how: 'Raise the window, processing or radio time.' },
      { id: 'short', text: 'Squeeze the window under 200 ms and watch the accuracy fall', how: 'Slide the window down.' },
      { id: 'quiz', text: 'Answer the question', how: 'What is the trade-off in window length?' },
    ],
    tea: [
      { title: 'Everything adds up', text: `Total delay is about half the window (the newest sample is already half a window old on average) plus the time to compute, the radio hop, and the screen update. With a 400 ms window, 20 ms of processing, 30 ms of radio and 16 ms of display, you land near 266 ms. Every stage matters, even a laggy screen.` },
      { title: 'Accuracy needs data', text: `A longer window averages more signal and noise, so the decoder is more accurate. At 400 ms accuracy was around 80 percent, at 100 ms much lower, and it approaches the ceiling near 1 second. So the trade-off: fast and twitchy, or slow and sure. Games and cursors choose speed, spellers choose accuracy.` },
      { title: 'Why latency hurts learning', text: `The brain learns from feedback, and feedback that arrives hundreds of milliseconds late is hard to link to the thought that caused it. That is why neurofeedback and cursor control aim for well under half a second. Jitter, when the delay changes randomly, is even worse than a steady delay.` },
      { title: 'Practical tricks', text: `Use overlapping windows (update every 100 ms with a 500 ms window), keep the processing light, use a fast radio mode, avoid heavy graphics, and measure the real end-to-end delay with a test pulse. You cannot improve what you do not measure.` },
    ],
    learned: ['Latency is about half a window plus processing, radio and display time.', 'Longer windows give better accuracy but more lag.', 'Late feedback makes the brain harder to train.'],
    hints: ['400 ms window gives around 80 percent.', 'Over 1,000 ms feels laggy.', 'Under 200 ms the accuracy drops.'],
    build(ctx) {
      const { h } = ctx
      Object.assign(RT, { win: 1000, proc: 20, radio: 60, disp: 16 })
      const tag = h('span', { class: 'gk-tag hot', 'data-testid': 'rt-tag' }), tag2 = h('span', { class: 'gk-tag hot', 'data-testid': 'rt-tag2' }), bar = h('div', { style: 'height:16px;background:#0a101c;border:1px solid var(--border);border-radius:8px;overflow:hidden' }, h('div', { 'data-testid': 'rt-bar', style: 'height:100%;width:0;background:#2ee6a6' }))
      const draw = () => { const lat = RT.win / 2 + RT.proc + RT.radio + RT.disp, acc = 50 + 45 * (1 - Math.exp(-RT.win / 350))
        tag.textContent = `Latency = ${RT.win / 2} (half window) + ${RT.proc} (processing) + ${RT.radio} (radio) + ${RT.disp} (display) = ${lat.toFixed(0)} ms | ${lat <= 300 ? 'feels instant' : lat <= 600 ? 'noticeable lag' : 'sluggish'}`
        tag2.textContent = `Decoder accuracy with a ${RT.win} ms window: ${acc.toFixed(0)}%`
        bar.firstChild.style.width = Math.min(100, lat / 1200 * 100) + '%'; bar.firstChild.style.background = lat <= 300 ? '#2ee6a6' : lat <= 600 ? '#ffd166' : '#ff4d6d'
        if (lat <= 300 && acc >= 80) ctx.mark('fast'); if (lat >= 1000) ctx.mark('slow'); if (RT.win < 200) ctx.mark('short'); ctx.refresh() }
      const sl4 = (id, lab, min, max, step, k) => h('div', { style: 'flex:1;min-width:180px' }, h('div', { class: 'gk-tag' }, lab), slider(h, id, min, max, step, RT[k], v => { RT[k] = v; draw() }))
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, tag, bar, tag2, h('div', { class: 'gk-row' }, sl4('rt-win', 'Window length (ms)', 100, 2000, 50, 'win'), sl4('rt-proc', 'Processing (ms)', 5, 400, 5, 'proc')), h('div', { class: 'gk-row' }, sl4('rt-radio', 'Radio hop (ms)', 10, 400, 10, 'radio'), sl4('rt-disp', 'Display (ms)', 8, 120, 2, 'disp'))), quizBox)
      ctx.quiz(quizBox, [{ q: 'You shorten the analysis window from 1 second to 200 ms. What do you trade?', correct: 1, options: [{ text: 'Lower latency and higher accuracy', why: 'Less data means less accuracy, not more.' }, { text: 'Lower latency, but lower decoder accuracy', why: 'Yes. Short windows react fast but have less signal to work with.' }, { text: 'Nothing, it is free', why: 'There is always a price.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Less data per decision.') })
      draw(); ctx.result('idle', '1 second window', 'Slide the window down.')
    }
  })

  /* P300 SPELLER */
  let P3N = 0
  M.push({
    id: 'p300', title: 'Spell with your brain (P300)', goal: 'The P300 speller: flash rows and columns, average the response, pick the letter.', teaches: 'P300, oddball, averaging flashes, accuracy vs speed',
    job: 'Order up: you stare at a letter while rows and columns flash. The brain gives a P300 bump when YOUR letter flashes. Choose how many repeats to average, and see accuracy against speed.',
    intro: `Okay so the P300 speller is a famous BCI. A 6 by 6 grid of letters flashes row by row and column by column. You focus on one letter. When your letter's row or column flashes, it is a rare, important event for you, so about 300 ms later your EEG shows a small bump, the P300. The computer averages the responses of every row and column and picks the biggest. That is the epoch averaging you already know.`,
    concepts: ['p300-speller', 'epoching-averaging', 'information-transfer-rate'],
    steps: [
      { id: 'few', text: 'Spell the target letter with only 1 repeat and see how reliable it is', how: 'Leave repeats at 1 and press "Spell". It often guesses wrong.' },
      { id: 'many', text: 'Raise the repeats to 10 or more and spell a letter correctly', how: 'Slide repeats to 10, press "Spell" until you get it right.' },
      { id: 'speed', text: 'Read how long one letter takes at high repeats', how: 'Look at the seconds per letter.' },
      { id: 'quiz', text: 'Answer the question', how: 'Why average?' },
    ],
    tea: [
      { title: 'The oddball effect', text: `A rare event you care about triggers a P300, a positive bump about 300 ms after the stimulus. Out of six rows, only one contains your letter, so that flash is the rare, meaningful one. Every other flash is boring. The brain's response difference is what the decoder looks for.` },
      { title: 'Averaging rescues a tiny bump', text: `A single P300 is only a few microvolts under much bigger noise, just like the lesson on averaging. With 1 repeat the winner is often wrong. With 10 repeats, noise dropped by over 3 times and the right row and column win most of the time. Each flash is an epoch, and you average the epochs belonging to the same row or column.` },
      { title: 'Accuracy costs time', text: `A full pass flashes 12 times (6 rows and 6 columns), about 2 seconds with typical timing. Ten repeats is about 20 seconds for a single letter. That is the speed versus accuracy trade-off. Spellers help people who cannot speak or move, for whom even a few letters a minute is a huge win.` },
      { title: 'Honest limits', text: `Tired, distracted or movement-impaired users produce weaker P300s, so accuracy varies a lot between people and days. Good systems adapt the number of repeats on the fly, stopping early when one choice clearly wins. It is the same classifier honesty lesson: test on new sessions.` },
    ],
    learned: ['A P300 is a bump about 300 ms after a rare, important flash.', 'Averaging more repeats makes the choice more accurate but slower.', 'A speller picks the row and column with the biggest response.'],
    hints: ['Raise the repeats.', 'Press Spell several times.', 'Each repeat adds 12 flashes.'],
    build(ctx) {
      const { h } = ctx; let reps = 1; const target = 'N'
      const GRID = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ123456789_'.slice(0, 36).split('')
      const tag = h('span', { class: 'gk-tag hot', 'data-testid': 'p3-tag' }), out = h('pre', { class: 'gk-ed-out', 'data-testid': 'p3-out' }), grid = h('div', { style: 'display:grid;grid-template-columns:repeat(6,34px);gap:4px' })
      const tIdx = GRID.indexOf(target), tr = Math.floor(tIdx / 6), tc = tIdx % 6
      GRID.forEach((c, i) => grid.append(h('div', { style: `text-align:center;padding:6px 0;border:1px solid ${i === tIdx ? '#ffd166' : 'var(--border)'};border-radius:6px;${i === tIdx ? 'background:rgba(255,209,102,.25)' : ''}` }, c)))
      const info = () => { tag.textContent = `Target letter: ${target} (gold) | repeats averaged: ${reps} | flashes: ${reps * 12} | time per letter about ${(reps * 12 * .175).toFixed(0)} seconds`; ctx.refresh(); if (reps >= 10 && reps * 12 * .175 >= 20) ctx.mark('speed') }
      const spell = h('button', { class: 'gk-btn', 'data-testid': 'p3-spell', onclick: () => {
        P3N++; const r = seeded(31 + P3N * 7), score = n => { let s = 0; for (let i = 0; i < reps; i++) s += gz(r) * 1.0 + (n ? .8 : 0); return s / reps }
        const rows = Array.from({ length: 6 }, (_, i) => score(i === tr)), cols = Array.from({ length: 6 }, (_, i) => score(i === tc))
        const br = rows.indexOf(Math.max(...rows)), bc = cols.indexOf(Math.max(...cols)), got = GRID[br * 6 + bc], okk = got === target
        out.textContent = `Row scores: ${rows.map(v => v.toFixed(1)).join(' ')}\nColumn scores: ${cols.map(v => v.toFixed(1)).join(' ')}\nThe computer picks ${got}. ${okk ? 'Correct!' : 'Wrong, the target was ' + target + '.'}`
        if (reps <= 1) ctx.mark('few'); if (reps >= 10 && okk) { ctx.mark('many'); ctx.result('success', 'Letter ' + target, 'Ten averaged repeats found the P300 reliably.') } else if (!okk) ctx.mistake('p3', undefined, 'sass'); info() } }, 'Spell')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, grid, tag, h('div', { class: 'gk-row' }, h('div', { style: 'flex:1;min-width:200px' }, h('div', { class: 'gk-tag' }, 'Repeats averaged (1 to 15)'), slider(h, 'p3-n', 1, 15, 1, 1, v => { reps = v; info() })), spell), out), quizBox); info()
      ctx.quiz(quizBox, [{ q: 'Why does a P300 speller average several repeats of each row and column?', correct: 0, options: [{ text: 'One P300 is tiny under big noise, averaging makes it stand out', why: 'Yes. Signal repeats, noise cancels.' }, { text: 'To make flashes brighter', why: 'Brightness is not the point.' }, { text: 'To slow the user down', why: 'It costs time, it is not a goal.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Remember the epoch averaging lesson.') })
      ctx.result('idle', 'Target N', 'Press Spell with 1 repeat.')
    }
  })

  /* SSVEP */
  M.push({
    id: 'ssvep', title: 'Flicker your way to control (SSVEP)', goal: 'Steady-state visual evoked potentials: staring at a flickering light shows its frequency in your EEG.', teaches: 'SSVEP, flicker frequency in the spectrum, window length vs reliability',
    job: 'Order up: four buttons flicker at different speeds. Stare at one and the same frequency appears in the back of your head. Decode which one, then fight noise with a longer window.',
    intro: `Okay so here is a BCI that works almost too well. If you stare at a light flickering at 12 Hz, your visual cortex (at O1, Oz, O2) starts to oscillate at 12 Hz too, plus its harmonics. Give each button a different flicker rate and the one with the biggest peak in your spectrum is the one you are looking at. This is the Fourier lesson used as a button.`,
    concepts: ['ssvep', 'fft-psd', 'alpha-rhythm'],
    steps: [
      { id: 'look', text: 'Look at the 12 Hz button and record 2 seconds', how: 'Press "Look at 12 Hz", then "Record". The 12 Hz bar wins.' },
      { id: 'noisy', text: 'Turn the noise up and use a short window to see the decoder fail', how: 'Move the noise slider to high and the window to 1 second, then Record several times.' },
      { id: 'long', text: 'Use a window of 4 seconds or more to make it reliable again', how: 'Raise the window length, and Record.' },
      { id: 'quiz', text: 'Answer the question', how: 'Where on the head do you place electrodes?' },
    ],
    tea: [
      { title: 'The brain follows the flicker', text: `The visual cortex responds to a flickering light at the same frequency, so a 12 Hz flicker gives a clear 12 Hz peak in the EEG, plus some at 24 Hz. Different targets get different rates (here 8, 10, 12 and 15 Hz), and the decoder just checks which of those four frequencies has the biggest power. No training to speak of, which is why SSVEP is the fastest BCI.` },
      { title: 'Why the window matters', text: `Frequency detail is 1 over the record length, so a longer window has a sharper peak and averages more noise. At high noise with a 1 second window the decoder confused neighbors. With 4 seconds the right peak won nearly every time. Speed against reliability, again.` },
      { title: 'Where to place electrodes', text: `The response is strongest over the visual cortex at the back: O1, Oz, O2, with Pz as a backup, from the placement lesson. A forehead headband cannot do SSVEP well. Use a good reference and keep contact low-impedance.` },
      { title: 'Watch out', text: `Flicker at certain rates can trigger seizures in people with photosensitive epilepsy, and prolonged staring is tiring. Use safe frequencies, short sessions, screen-based stimuli with proper timing, and never test it on someone with a history of seizures. Also remember SSVEP only works if the user can look at things, it needs eye control.` },
    ],
    learned: ['Staring at a flicker puts that frequency into the visual cortex EEG.', 'The decoder picks the target frequency with the biggest power.', 'Longer windows make SSVEP decoding more reliable.'],
    hints: ['Choose 12 Hz then Record.', 'High noise and 1 second breaks it.', 'Four seconds or more fixes it.'],
    build(ctx) {
      const { h, ns } = ctx; let target = 12, noise = 1, T = 2, run = 0
      const F = [8, 10, 12, 15]
      const svg = ns('svg', { viewBox: '0 0 460 190', class: 'gk-svg', style: 'max-height:260px' }), g = ns('g'), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'ss-tag' }), msg = h('div', { class: 'gk-ed-msg', 'data-testid': 'ss-msg' })
      svg.append(g)
      const show = (amps, win) => { g.replaceChildren(txt(ns, 6, 12, 'power at each target frequency')); F.forEach((f, i) => { const v = amps ? amps[i] : 0, hh = Math.min(140, v * 70); g.append(ns('rect', { x: 40 + i * 105, y: 165 - hh, width: 60, height: hh, fill: amps && win === i ? '#2ee6a6' : '#4d9bff', opacity: .85 }), txt(ns, 50 + i * 105, 182, f + ' Hz')) }) }
      const upd = () => { tag.textContent = `Looking at ${target} Hz | noise ${noise.toFixed(1)} | window ${T} s`; ctx.refresh() }
      const rec = h('button', { class: 'gk-btn', 'data-testid': 'ss-rec', onclick: () => {
        run++; const r = seeded(100 + run * 13), amps = F.map(f => Math.abs((f === target ? 1.4 : 0) + gz(r) * noise / T) + .1), best = amps.indexOf(Math.max(...amps)), ok = F[best] === target
        show(amps, best); msg.className = 'gk-ed-msg ' + (ok ? 'good' : 'bad'); msg.textContent = `Decoded: ${F[best]} Hz. ${ok ? 'Correct.' : 'Wrong, you were looking at ' + target + ' Hz.'}`
        if (target === 12 && ok && T >= 2 && noise < 1.5) ctx.mark('look'); if (noise >= 2.5 && T <= 1 && !ok) { ctx.mark('noisy'); ctx.mistake('ss', 'Short window and high noise: the right peak did not win.', 'sass') } if (T >= 4 && ok) ctx.mark('long') } }, 'Record')
      const tg = f => h('button', { class: 'gk-btn ghost', 'data-testid': 'ss-t' + f, onclick: () => { target = f; upd() } }, `Look at ${f} Hz`)
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, tag, h('div', { class: 'gk-row' }, ...F.map(tg)), h('div', { class: 'gk-row' }, h('div', { style: 'flex:1;min-width:160px' }, h('div', { class: 'gk-tag' }, 'Noise'), slider(h, 'ss-noise', .5, 4, .5, noise, v => { noise = v; upd() })), h('div', { style: 'flex:1;min-width:160px' }, h('div', { class: 'gk-tag' }, 'Window (seconds)'), slider(h, 'ss-T', 1, 6, 1, T, v => { T = v; upd() })), rec), msg), quizBox); show(null); upd()
      ctx.quiz(quizBox, [{ q: 'Where do you put electrodes for SSVEP?', correct: 1, options: [{ text: 'Over the motor strip, C3 and C4', why: 'That is for motor imagery.' }, { text: 'At the back, over the visual cortex (O1, Oz, O2)', why: 'Yes. The flicker response lives in the visual cortex.' }, { text: 'On the forehead only', why: 'A forehead headband barely sees the visual cortex.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Which lobe handles vision?') })
      ctx.result('idle', 'Four flickering targets', 'Look at 12 Hz and Record.')
    }
  })

  /* NEUROFEEDBACK */
  M.push({
    id: 'neurofeedback', title: 'Train your own waves', goal: 'Neurofeedback: a reward when a brain rhythm crosses a threshold, and the honesty questions around it.', teaches: 'Neurofeedback, thresholds, reward, controls and placebo, honest expectations',
    job: 'Order up: a bar follows your alpha power and you earn a point whenever it beats a threshold. Raise the bar, then see what a fake feedback does.',
    intro: `Okay so neurofeedback shows you a live measure of your own brain activity, like alpha power, and rewards you when it moves the way you want. The idea is that the brain learns, through plasticity, to produce that state more often. People use it for relaxation and attention training, though the science is mixed. Let us see how the loop works, and where the cheating can sneak in.`,
    concepts: ['neurofeedback', 'alpha-rhythm', 'plasticity'],
    steps: [
      { id: 'reward', text: 'Earn 10 rewards by relaxing (raise the Relax slider) with the threshold at its default', how: 'Slide Relax up and wait. Each time the bar beats the line you score.' },
      { id: 'hard', text: 'Raise the threshold and earn 5 more rewards at the harder level', how: 'Move the threshold up and keep relaxing.' },
      { id: 'fake', text: 'Switch on FAKE feedback and notice the rewards no longer depend on you', how: 'Press the Fake feedback button and watch.' },
      { id: 'quiz', text: 'Answer the question', how: 'Why a placebo control?' },
    ],
    tea: [
      { title: 'The training loop', text: `Measure alpha power, compare it with a threshold, and give a reward (a tone or a brighter screen) when it is above. The user cannot say how they do it, but the brain explores until the reward comes more often. This is operant conditioning on your own brainwaves, and it needs fast, honest feedback, as in the latency lesson.` },
      { title: 'Adaptive thresholds', text: `If the threshold is too low you get rewarded for nothing, too high and you give up. Good systems keep the reward rate around 60 to 70 percent by moving the threshold gently. You raised it and earned fewer points, which is exactly why it is raised gradually.` },
      { title: 'The honesty problem', text: `When the feedback was random (fake), you still scored points, and still felt good. Placebo effects, relaxation, and expectation are strong, so a trial must compare real feedback against sham feedback, ideally double-blind. Many neurofeedback claims have not survived that test, so be careful about large promises.` },
      { title: 'A sensible use', text: `For learning, play and curiosity, neurofeedback is a fun way to feel your own brain states and to test a homemade BCI. For health conditions, talk to a clinician and do not replace treatment. Record your baseline and compare, and be skeptical, including of your own improvement.` },
    ],
    learned: ['Neurofeedback rewards you when a rhythm crosses a threshold.', 'Adaptive thresholds keep it challenging but possible.', 'Sham feedback controls are needed to separate real effects from placebo.'],
    hints: ['Raise the Relax slider.', 'A higher threshold earns fewer rewards.', 'Fake mode pays regardless of your brain.'],
    build(ctx) {
      const { h, ns } = ctx; const st = { relax: 20, thr: 2.0, fake: false, rew: 0, hard: 0, fakeRew: 0 }
      const svg = ns('svg', { viewBox: '0 0 460 150', class: 'gk-svg', style: 'max-height:210px' }), g = ns('g'), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'nf-tag' }); svg.append(g)
      const hist = []; const r = seeded(9)
      tick(ctx, 400, () => {
        const alpha = Math.max(0, .8 + st.relax / 25 + (r() - .5) * 1.2), rewarded = st.fake ? r() < .55 : alpha > st.thr
        hist.push([alpha, rewarded]); if (hist.length > 30) hist.shift()
        if (rewarded) { if (st.fake) st.fakeRew++; else { st.rew++; if (st.thr >= 3) st.hard++ } }
        g.replaceChildren(ns('line', { x1: 0, x2: 460, y1: 140 - st.thr * 26, y2: 140 - st.thr * 26, stroke: GOLD, 'stroke-dasharray': '4 3' }), txt(ns, 6, 140 - st.thr * 26 - 3, 'threshold', { fill: GOLD }))
        hist.forEach(([a, rw], i) => g.append(ns('rect', { x: 8 + i * 14.5, y: 140 - a * 26, width: 11, height: a * 26, fill: rw ? '#2ee6a6' : '#4d9bff', opacity: .85 })))
        tag.textContent = `Relax ${st.relax} | threshold ${st.thr.toFixed(1)} | feedback: ${st.fake ? 'FAKE (random)' : 'real'} | rewards: ${st.rew} real, ${st.fakeRew} fake`
        if (st.rew >= 10) ctx.mark('reward'); if (st.hard >= 5) ctx.mark('hard'); if (st.fake && st.fakeRew >= 5) { ctx.mark('fake'); ctx.result('fault', 'Rewards from nothing', 'You are getting points no matter what your brain does. Sham feedback is how studies catch placebo.') } ctx.refresh() })
      const fk = h('button', { class: 'gk-btn ghost', 'data-testid': 'nf-fake', onclick: () => { st.fake = !st.fake; fk.textContent = st.fake ? 'Back to real feedback' : 'Fake feedback' } }, 'Fake feedback')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, tag, h('div', { class: 'gk-row' }, h('div', { style: 'flex:1;min-width:170px' }, h('div', { class: 'gk-tag' }, 'Relax (your effort)'), slider(h, 'nf-relax', 0, 100, 5, st.relax, v => { st.relax = v })), h('div', { style: 'flex:1;min-width:170px' }, h('div', { class: 'gk-tag' }, 'Threshold'), slider(h, 'nf-thr', 1, 5, .5, st.thr, v => { st.thr = v })), fk)), quizBox)
      ctx.quiz(quizBox, [{ q: 'Why do neurofeedback studies need a sham (fake feedback) control group?', correct: 1, options: [{ text: 'To save electrodes', why: 'The reason is scientific honesty.' }, { text: 'To separate real learning from placebo and expectation effects', why: 'Yes. People improve when they believe in a treatment, so you must compare.' }, { text: 'Fake feedback is more accurate', why: 'It is random by definition.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Think about the rewards you got in fake mode.') })
      ctx.result('idle', 'Alpha bar', 'Raise the Relax slider.')
    }
  })

  /* ITR */
  const IT = { n: 4, p: .8, t: 4 }
  M.push({
    id: 'itr', title: 'How fast is a BCI?', goal: 'Information transfer rate in bits per minute: targets, accuracy and trial time.', teaches: 'Bits, information transfer rate (Wolpaw), targets, accuracy, chance level',
    job: 'Order up: score a BCI in bits per minute. Change the number of targets, the accuracy and the time per selection and see what really buys speed.',
    intro: `Okay so how do you compare a 2 target motor imagery BCI with a 36 letter speller? Use information transfer rate, ITR, in bits per minute. A bit is one yes or no answer. Bits per selection = log2(N) + P x log2(P) + (1 - P) x log2((1 - P) / (N - 1)), where N is the number of targets and P the accuracy. Multiply by selections per minute. Calculator below.`,
    concepts: ['information-transfer-rate', 'classification', 'p300-speller'],
    steps: [
      { id: 'base', text: 'Read the ITR for 4 targets at 80% accuracy and 4 seconds per selection', how: 'Leave the settings and read the bits per minute.' },
      { id: 'beat', text: 'Reach 30 bits per minute or more', how: 'Add targets, raise accuracy, or shorten the time per selection.' },
      { id: 'chance', text: 'Find chance level: 2 targets at 50% accuracy gives exactly zero bits', how: 'Set targets 2 and accuracy 50%.' },
      { id: 'quiz', text: 'Answer the question', how: 'What does 100% accuracy on 2 targets give per selection?' },
    ],
    tea: [
      { title: 'A fair scoreboard', text: `Accuracy alone is misleading: 90 percent on 2 targets is much less impressive than 90 percent on 36. ITR combines the number of choices, the accuracy and the speed into one fair number, in bits per minute. A bit is the information in one fair coin flip.` },
      { title: 'The formula', text: `Bits per selection B = log2(N) + P log2(P) + (1 - P) log2((1 - P) / (N - 1)). With N = 4 and P = 0.8 that is about 1.0 bit. At 4 seconds per selection (15 per minute) that is about 15 bits per minute. 100 percent on 2 targets is exactly 1 bit. And 50 percent on 2 targets is a coin toss, 0 bits.` },
      { title: 'Three ways to go faster', text: `More targets raise log2(N), higher accuracy raises the bits, and shorter selection time raises the number of selections per minute. But they fight each other: more targets are harder to tell apart, and faster decisions lower accuracy. SSVEP spellers have reached over 100 bits per minute in labs, P300 spellers far less, motor imagery BCIs with 2 or 3 classes less still.` },
      { title: 'Look beyond the number', text: `ITR ignores the cost of errors, fatigue, setup time and the need for correction. A slower, very reliable system can be better for a person than a fast, error-prone one. Use ITR to compare, then ask who will use it and for what.` },
    ],
    learned: ['Information transfer rate (bits per minute) combines targets, accuracy and speed.', 'Chance level gives zero bits.', 'More targets, higher accuracy and shorter time all raise ITR, but they trade off.'],
    hints: ['2 targets at 50% is a coin flip.', 'Try 8 targets at 85% and 3 seconds.', 'B = log2(N) at 100% accuracy.'],
    build(ctx) {
      const { h } = ctx
      Object.assign(IT, { n: 4, p: .8, t: 4 })
      const tag = h('span', { class: 'gk-tag hot', 'data-testid': 'it-tag' })
      const bits = (N, P) => (P >= 1 ? Math.log2(N) : Math.log2(N) + P * Math.log2(P) + (1 - P) * Math.log2((1 - P) / (N - 1)))
      const draw = () => { const b = Math.max(0, bits(IT.n, IT.p)), bpm = b * 60 / IT.t
        tag.textContent = `${IT.n} targets, ${(IT.p * 100).toFixed(0)}% accuracy, ${IT.t} s per selection | ${b.toFixed(2)} bits per selection | ${bpm.toFixed(1)} bits per minute`
        if (IT.n === 4 && Math.abs(IT.p - .8) < .01 && IT.t === 4) ctx.mark('base'); if (bpm >= 30) ctx.mark('beat'); if (IT.n === 2 && Math.abs(IT.p - .5) < .01) { ctx.mark('chance'); ctx.result('fault', 'Chance level', 'Two targets at 50 percent is just a coin flip: zero bits of information.') } ctx.refresh() }
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, tag, h('div', { class: 'gk-row' }, h('div', { style: 'flex:1;min-width:150px' }, h('div', { class: 'gk-tag' }, 'Targets'), slider(h, 'it-n', 2, 36, 1, IT.n, v => { IT.n = v; draw() })), h('div', { style: 'flex:1;min-width:150px' }, h('div', { class: 'gk-tag' }, 'Accuracy'), slider(h, 'it-p', .5, 1, .05, IT.p, v => { IT.p = v; draw() })), h('div', { style: 'flex:1;min-width:150px' }, h('div', { class: 'gk-tag' }, 'Seconds per selection'), slider(h, 'it-t', 1, 10, 1, IT.t, v => { IT.t = v; draw() })))), quizBox)
      ctx.quiz(quizBox, [{ q: 'A BCI with 2 targets is 100% accurate. How many bits does each selection carry?', correct: 1, options: [{ text: '2 bits', why: 'log2 of 2 is 1, not 2.' }, { text: '1 bit', why: 'Yes. One perfect yes or no answer is exactly one bit.' }, { text: '0 bits', why: 'Zero bits is what a coin flip gives.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'log2(2) = 1.') })
      draw(); ctx.result('idle', '4 targets at 80%', 'Slide the settings.')
    }
  })

  /* ETHICS AND REALITY */
  M.push({
    id: 'ethics', title: 'Hype, privacy and honesty', goal: 'What BCIs are really good for, and the ethics of brain data.', teaches: 'Realistic BCI uses, hype detection, neural privacy, consent, data handling',
    job: 'Order up: four real situations a BCI builder will face. Pick the honest, careful choice each time.',
    intro: `Okay so you now know how a brain-computer interface really works, which makes you the person who gets asked the awkward questions. Can it read my thoughts? Can I sell this data? Is the headband company telling the truth? Honest builders need honest answers. Choose the best answer in each situation.`,
    concepts: ['neuroethics-privacy', 'applications-reality', 'testing-validation'],
    steps: [
      { id: 's1', text: 'A friend says your EEG headset reads thoughts. Pick the honest reply', how: 'Think about what an EEG at the scalp can actually decode.' },
      { id: 's2', text: 'A company wants to store raw EEG from users. Pick the careful approach', how: 'Brain data is sensitive.' },
      { id: 's3', text: 'A tester feels dizzy during a session. What do you do?', how: 'Safety first.' },
      { id: 's4', text: 'A product claims it cures a disease. What do you do?', how: 'Ask for evidence.' },
    ],
    tea: [
      { title: 'What BCIs are really good for', text: `Real, proven uses: letting severely paralyzed people communicate, move a cursor or a prosthetic arm, rehabilitation after stroke, research, and sleep and seizure monitoring. EEG can detect states like attention, drowsiness, a motor imagery choice or a P300, within limits. It cannot read private thoughts, words or images from the scalp.` },
      { title: 'Brain data is personal', text: `EEG can reveal things about health, attention and emotional state, even if it cannot read thoughts. So treat it like medical data: get informed consent, collect the minimum, store it encrypted, strip names, let people delete it, and do not sell it or share it quietly. Laws on neural data are still catching up, so set a higher standard than the minimum.` },
      { title: 'Stop when someone is unwell', text: `Participant welfare beats any experiment. If a tester feels dizzy, anxious or sees flashing lights causing trouble, stop right away, remove the electrodes, and let them recover. Obtain consent before, and let people quit at any time with no pressure.` },
      { title: 'Be the honest voice', text: `Medical claims need clinical evidence and regulation. Ask how a product was tested, whether there was a control group, who funded it, and what the error rates were. You learned about overfitting, sham controls and noise floors, so you can see through most hype. Be honest about what your own project can and cannot do.` },
    ],
    learned: ['Real BCI uses: communication, control, rehabilitation, research and monitoring, not mind reading.', 'Treat brain data as sensitive: consent, minimal data, encryption, deletion.', 'Participant welfare comes first, and big claims need evidence.'],
    hints: ['EEG cannot read private thoughts.', 'Collect the minimum and protect it.', 'Stop the session and check on the person.'],
    build(ctx) {
      const { h } = ctx
      const SC = [['s1', 'A friend says: "so your headset can read my thoughts?"', [['No, it detects a few brain states like attention or a movement choice, not private thoughts', 1], ['Yes, give it a few years and it can read everything', 0], ['Yes, I can already read your memories', 0]], 'Honest and specific: EEG decodes a few states, not thoughts.'], ['s2', 'Your app wants to save raw EEG from users.', [['Ask clear consent, store the minimum encrypted, allow deletion, never sell it', 1], ['Save everything forever, data is valuable', 0], ['Share it with advertisers to pay the bills', 0]], 'Brain data is sensitive health-like data.'], ['s3', 'During a test, the participant says they feel dizzy.', [['Stop immediately, remove the electrodes and check on them', 1], ['Ask them to push through, we are almost done', 0], ['Increase the flicker speed', 0]], 'Welfare beats the experiment.'], ['s4', 'A headband company claims its device cures a disease.', [['Ask for clinical evidence, controls and regulation, and be skeptical', 1], ['Believe it, it is on the website', 0], ['Buy it for your family right away', 0]], 'Medical claims need real evidence.']]
      const rows = SC.map(([id, q, opts, why]) => { const box = h('div', { class: 'gk-q' }), fb = h('p', { class: 'why' }); box.append(h('p', {}, q), h('div', { class: 'gk-opts' }, opts.map((o, i) => [o, i]).sort(() => Math.random() - .5).map(([[t, ok], i]) => h('button', { 'data-testid': `es-${id}-${ok ? 'ok' : 'bad' + i}`, onclick: () => { if (ok) { fb.textContent = '✅ ' + why; box.className = 'gk-q ok'; ctx.mark(id) } else { fb.textContent = '❌ Not the careful choice. ' + why; box.className = 'gk-q bad'; ctx.mistake('es-' + id, undefined, 'sass') } } }, t))), fb); return box })
      ctx.el.append(h('div', { class: 'gk-lab' }, ...rows)); ctx.result('idle', 'Four situations', 'Pick the honest, careful choice in each.')
    }
  })

  return M
})()
