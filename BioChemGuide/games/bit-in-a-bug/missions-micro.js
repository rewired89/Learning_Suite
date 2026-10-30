/* BIT IN A BUG: the microbiology chapter (growth, plasmids, operons, dials, feedback). Gossip voice, no em dashes. */
const BIO_MICRO = (() => {
  const M = []
  const fmt = n => n.toLocaleString('en-US')

  /* 1. GROWTH */
  const G = { n: 1, min: 0, starve: false, waited: 0 }
  M.push({
    id: 'grow', title: 'Watch a colony explode', goal: 'Binary fission: one cell becomes millions, and why food matters.', teaches: 'Binary fission, doubling, exponential growth, nutrients',
    job: 'Order up: grow a bacterial colony from one single cell. Then cut off the food and see what happens.',
    intro: 'Okay so bacteria do not do birthdays or babies. They just split in half. One becomes two, two become four, and the math gets unhinged fast.',
    concepts: ['binary-fission-growth', 'prokaryote-vs-eukaryote', 'b-subtilis-lab-rat'],
    steps: [
      { id: 'g64', text: 'Grow the colony to 64 cells', how: () => `Press "Wait 30 minutes". Right now there are ${fmt(G.n)} cell${G.n > 1 ? 's' : ''}. Each press doubles the colony.` },
      { id: 'g1000', text: 'Keep going past 1,000 cells', how: () => `Keep pressing. You are at ${fmt(G.n)}. Notice how few presses it takes now.` },
      { id: 'starve', text: 'Remove the food, then wait', how: () => G.starve ? 'The food is gone. Press "Wait 30 minutes" and watch the count.' : 'Press "Remove the food", then press "Wait 30 minutes".' },
      { id: 'quiz', text: 'Answer the two quick questions', how: 'Pick an answer for each. A wrong one explains itself.' },
    ],
    tea: [
      { title: 'Split in half, that is the whole trick', text: 'A bacterium copies its DNA, grows a bit, then pinches into two identical cells. That is binary fission. No partner, no drama. In a good dish, Bacillus subtilis (our lab rat) can do that every 20 to 30 minutes.' },
      { title: 'Doubling is sneaky', text: 'You did 1, 2, 4, 8, 16, 32, 64. After 3 hours that is only 64 cells, but 2 hours later you passed 1,000, and after 12 hours of non-stop doubling it would be about 16 million. Plot twist: the numbers feel slow, slow, slow, then BOOM. That curve is called exponential growth.' },
      { title: 'No food, no splitting', text: 'To copy itself, a cell needs raw materials: sugar for energy, nitrogen for proteins, phosphate for DNA. Cut the food and the doubling stops. The colony does not die instantly, it just sits there waiting. That waiting phase is why dishes in the lab get old and tired.' },
      { title: 'Why this matters for Acheron', text: 'A bit stored in a bacterium has to survive every single split. Each division hands a copy of the switch to both daughters, and the colony keeps doubling. If the memory is fragile, one bad division and the bit is gone. Keep that in mind for the finale.' },
    ],
    learned: ['Bacteria divide by binary fission: one cell becomes two identical cells.', 'Doubling feels slow and then explodes (exponential growth).', 'Cells need food to copy themselves, no food means no growth.'],
    hints: ['Each press doubles the count: 1, 2, 4, 8...', '64 is six doublings. More than 1,000 is ten doublings.', 'Press Remove the food first, and then wait.'],
    build(ctx) {
      const { h, ns } = ctx
      G.n = 1; G.min = 0; G.starve = false; G.waited = 0
      const svg = ns('svg', { viewBox: '0 0 300 210', class: 'gk-svg' }), count = h('div', { class: 'gk-big', 'data-testid': 'cells' }), clock = h('span', { class: 'gk-tag' })
      const dots = ns('g'); svg.append(ns('circle', { cx: 150, cy: 105, r: 98, fill: 'rgba(94,200,255,.05)', stroke: '#5ec8ff', 'stroke-opacity': .5, 'stroke-width': 2 }), dots)
      const draw = () => {
        dots.replaceChildren()
        const k = Math.min(G.n, 300)
        for (let i = 0; i < k; i++) { const r = Math.sqrt((i + .5) / 300) * 88, a = i * 2.39996; dots.append(ns('circle', { cx: 150 + Math.cos(a) * r, cy: 105 + Math.sin(a) * r, r: k > 120 ? 3 : 4.5, fill: G.starve ? '#71877a' : '#39ff6a', opacity: .9 })) }
        count.textContent = fmt(G.n) + (G.n > 300 ? ' cells (dish shows 300 dots)' : G.n === 1 ? ' cell' : ' cells')
        clock.textContent = `Time: ${Math.floor(G.min / 60)}h ${G.min % 60}m  |  Food: ${G.starve ? 'GONE' : 'plenty'}`
        ctx.refresh()
      }
      const wait = h('button', { class: 'gk-btn', 'data-testid': 'wait', onclick: () => {
        G.min += 30
        if (G.starve) { G.waited++; ctx.result('fault', 'Nothing happened', 'No food, no raw materials, so no new cells. The colony just sits there. Give the food back and growth restarts.'); ctx.mark('starve'); ctx.say('See? Splitting costs real building materials. Food is not a luxury, it is the whole budget.', 'sass') }
        else {
          G.n *= 2
          ctx.result('success', `${fmt(G.n)} cells`, G.n === 2 ? 'One cell split into two. That is binary fission.' : `Everyone split again, so ${fmt(G.n / 2)} became ${fmt(G.n)}.`)
          if (G.n >= 64) ctx.mark('g64'); if (G.n >= 1024) ctx.mark('g1000')
        }
        draw()
      } }, 'Wait 30 minutes')
      const food = h('button', { class: 'gk-btn ghost', 'data-testid': 'food', onclick: () => { G.starve = !G.starve; food.textContent = G.starve ? 'Give the food back' : 'Remove the food'; draw() } }, 'Remove the food')
      const reset = h('button', { class: 'gk-link', onclick: () => { G.n = 1; G.min = 0; G.starve = false; food.textContent = 'Remove the food'; draw() } }, 'Start over with one cell')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, count, clock), h('div', { class: 'gk-row' }, wait, food, reset)), quizBox)
      ctx.quiz(quizBox, [
        { q: 'You start with 1 cell that doubles every 30 minutes. How many cells after 3 hours?', correct: 1, options: [
          { text: '6 cells', why: 'That adds one per half hour. Doubling multiplies instead: 1, 2, 4, 8, 16, 32, 64.' },
          { text: '64 cells', why: 'Yes. Three hours is six doublings, and 2 to the power of 6 is 64.' },
          { text: '180 cells', why: 'That mixes up minutes and cells. Count the doublings: six of them, so 2 x 2 x 2 x 2 x 2 x 2.' }] },
        { q: 'Why did the colony stop growing when you removed the food?', correct: 0, options: [
          { text: 'A cell needs raw materials to build a full copy of itself before it splits', why: 'Exactly. Copying DNA, proteins and membrane costs building blocks and energy.' },
          { text: 'Bacteria can only split a limited number of times', why: 'Nope. Bacteria can split as long as they have food. Starving is what stops them.' },
          { text: 'The dish got too crowded', why: 'Crowding does matter later, but here the dish was nearly empty. The missing food was the problem.' }] },
      ], { onSolved: () => { ctx.mark('quiz'); ctx.cheer('Doubling is wild. Next stop: how do we get a new gene into these guys?') }, onWrong: () => ctx.mistake('quiz', 'Close, read why and try the next answer.') })
      draw(); ctx.result('idle', 'One cell in a dish', 'Press Wait 30 minutes to start the clock.')
    }
  })

  /* 2. PLASMIDS */
  const P = { gfp: false, resist: false, shocked: false, sprayed: false }
  const TAKERS = [1, 4, 7]
  M.push({
    id: 'plasmid', title: 'Slip a gene into a bug', goal: 'Plasmids: build a small DNA ring, push it in, and keep only the cells that took it.', teaches: 'Plasmids, transformation, antibiotic resistance as a filter, reporter genes',
    job: 'Order up: put a glow gene into bacteria. The plan is to load a plasmid, push it in, and spray antibiotic so only the winners survive.',
    intro: 'Bacteria keep spare DNA in small rings called plasmids. Scientists hijack them as delivery trucks for new genes. Your job: load the truck.',
    concepts: ['plasmids-gene-transfer', 'cloning-pcr', 'prokaryote-vs-eukaryote'],
    steps: [
      { id: 'gfp', text: 'Add the glow gene (GFP) to the plasmid', how: () => P.gfp ? 'The glow gene is in. Next step is the pass.' : 'Press "Add glow gene (GFP)". It turns the ring green.' },
      { id: 'resist', text: 'Add the antibiotic-resistance gene', how: () => P.resist ? 'Resistance gene is in.' : 'Press "Add resistance gene". Think of it as a bouncer pass.' },
      { id: 'shock', text: 'Heat shock the dish to push the plasmid in', how: () => P.gfp && P.resist ? 'Press "Heat shock". The cell walls get a tiny bit leaky for a moment.' : 'Load both genes onto the ring first, then heat shock.' },
      { id: 'spray', text: 'Spray antibiotic and keep the glowing survivors', how: () => P.shocked ? 'Press "Spray antibiotic". Only cells with the resistance gene survive.' : 'Heat shock the dish first, otherwise nobody has the pass.' },
      { id: 'oops', text: 'Break it: build a ring WITHOUT resistance, shock, spray', how: () => 'Press "Regrow a fresh dish", remove the resistance gene, heat shock and spray. Watch even the transformed cells die.', optional: true },
    ],
    tea: [
      { title: 'A plasmid is a spare DNA ring', text: 'Your bacterium has one big chromosome with the essential stuff. A plasmid is a small separate loop, usually a few thousand letters long, that copies itself on its own. Bacteria even trade them to each other. Scientists borrow this habit as a delivery system.' },
      { title: 'Heat shock is a rude door knock', text: 'Heat shock (or a zap of electricity) makes the cell membrane leaky for a moment so DNA can slip in. Even then, only a few cells take the plasmid up. You saw 3 out of 10. That is normal, and it is why the next step exists.' },
      { title: 'The resistance gene is a filter, not a feature', text: 'Spray antibiotic on everybody and the cells without the resistance gene die. So the survivors are the ones that definitely took your plasmid. Without the pass gene, the antibiotic kills the winners too, as you saw if you tried the break-it step.' },
      { title: 'The glow gene is your proof', text: 'GFP is a protein from jellyfish that glows green under blue light. It is a reporter: it makes a gene visible. In the finale, Acheron uses the exact same trick to read the bit out of a bacterium.' },
    ],
    learned: ['A plasmid is a small DNA ring that carries extra genes into a bacterium.', 'Only a few cells take the plasmid, so you filter with an antibiotic-resistance gene.', 'A reporter gene like GFP makes the result visible.'],
    hints: ['You need both genes on the ring before heat shock.', 'Heat shock first, spray second.', 'For the break-it step, press Regrow, click the resistance button again to remove it, then shock and spray.'],
    build(ctx) {
      const { h, ns } = ctx
      P.gfp = P.resist = P.shocked = P.sprayed = false
      const ring = ns('svg', { viewBox: '0 0 220 190', class: 'gk-svg' }), dish = ns('svg', { viewBox: '0 0 330 190', class: 'gk-svg' })
      const arc = (a0, a1, col) => { const R = 62, p = a => [110 + Math.cos(a * Math.PI / 180) * R, 95 + Math.sin(a * Math.PI / 180) * R], A = p(a0), B = p(a1); return ns('path', { d: `M${A[0]} ${A[1]} A${R} ${R} 0 0 1 ${B[0]} ${B[1]}`, stroke: col, 'stroke-width': 10, fill: 'none', 'stroke-linecap': 'round' }) }
      const state = { dead: new Set(), alive: new Set() }
      const bact = i => { const x = 18 + (i % 5) * 62, y = 40 + Math.floor(i / 5) * 80; return [x, y] }
      const drawRing = () => {
        ring.replaceChildren(ns('circle', { cx: 110, cy: 95, r: 62, fill: 'none', stroke: '#2c4636', 'stroke-width': 10 }), ns('text', { x: 110, y: 99, 'text-anchor': 'middle', fill: '#8ba192', 'font-size': 11 }, 'plasmid'))
        ring.lastChild.textContent = 'plasmid'
        if (P.gfp) ring.append(arc(-100, -10, '#39ff6a'), (() => { const t = ns('text', { x: 164, y: 38, fill: '#39ff6a', 'font-size': 11 }); t.textContent = 'GFP (glow)'; return t })())
        if (P.resist) ring.append(arc(20, 130, '#ff8a5c'), (() => { const t = ns('text', { x: 10, y: 178, fill: '#ff8a5c', 'font-size': 11 }); t.textContent = 'resistance (pass)'; return t })())
        ring.append((() => { const t = ns('text', { x: 6, y: 16, fill: '#5ec8ff', 'font-size': 10 }); t.textContent = 'ori = copy button'; return t })(), ns('circle', { cx: 110, cy: 33, r: 5, fill: '#5ec8ff' }))
      }
      const drawDish = () => {
        dish.replaceChildren()
        for (let i = 0; i < 10; i++) {
          const [x, y] = bact(i), took = P.shocked && TAKERS.includes(i), dead = state.dead.has(i), glow = P.sprayed && !dead && took && P.gfp
          dish.append(ns('rect', { x, y, width: 46, height: 20, rx: 10, fill: dead ? '#2b3a31' : glow ? '#39ff6a' : '#4b9a65', opacity: dead ? .4 : 1, stroke: glow ? '#e6ff3c' : 'none', 'stroke-width': 2, filter: glow ? 'drop-shadow(0 0 6px #39ff6a)' : '' }))
          if (took && !dead && !glow) dish.append(ns('circle', { cx: x + 23, cy: y + 10, r: 4, fill: 'none', stroke: '#ff8a5c', 'stroke-width': 2 }))
          if (dead) { const t = ns('text', { x: x + 16, y: y + 15, fill: '#ff6b6b', 'font-size': 14 }); t.textContent = '✕'; dish.append(t) }
        }
        const lg = ns('text', { x: 8, y: 182, fill: '#8ba192', 'font-size': 10 }); lg.textContent = 'small ring = took the plasmid'; dish.append(lg)
        ctx.refresh()
      }
      const toggle = (key, label, step, onText) => h('button', { class: 'gk-btn ghost', 'data-testid': 'gene-' + key, onclick: e => {
        if (P.sprayed) { ctx.result('idle', 'Dish is spent', 'Press "Regrow a fresh dish" before changing the plasmid.'); return }
        P[key] = !P[key]; e.target.textContent = (P[key] ? 'Remove ' : 'Add ') + label
        if (P[key]) { ctx.mark(step); ctx.result('success', onText[0], onText[1]) } else ctx.result('idle', `${label} removed`, 'The ring is lighter now.')
        drawRing(); drawDish()
      } }, 'Add ' + label)
      const shock = h('button', { class: 'gk-btn', 'data-testid': 'shock', onclick: () => {
        if (P.sprayed) { ctx.result('idle', 'Dish is spent', 'Press "Regrow a fresh dish" first.'); return }
        if (!P.gfp && !P.resist) { ctx.result('fault', 'The ring is empty', 'You would be delivering an empty truck.'); ctx.mistake('empty', 'That ring has no cargo. Add the glow gene and a resistance gene first.'); return }
        P.shocked = true; ctx.result('success', '3 of 10 cells took the plasmid', 'Heat shock opens a tiny door, but most cells still say no. Those 3 now carry your ring.')
        if (P.gfp && P.resist) ctx.mark('shock'); drawDish()
      } }, 'Heat shock')
      const spray = h('button', { class: 'gk-btn', 'data-testid': 'spray', onclick: () => {
        if (P.sprayed) { ctx.result('idle', 'Already sprayed', 'Press "Regrow a fresh dish" to try again.'); return }
        P.sprayed = true
        const winners = P.shocked && P.resist ? TAKERS : []
        state.dead = new Set([...Array(10).keys()].filter(i => !winners.includes(i)))
        if (!P.shocked) { ctx.result('fault', 'Everybody died', 'Nobody had taken up the plasmid yet, so nobody had the resistance gene. Heat shock first.'); ctx.mistake('noshock', 'You sprayed before any cell got the plasmid. No pass, no survivors.') }
        else if (!P.resist) { ctx.result('fault', 'Everybody died, even the transformed ones', 'Those 3 cells DID take your plasmid, but it had no resistance gene, so the antibiotic killed them too. The resistance gene is the pass.'); ctx.mark('oops'); ctx.mistake('noresist', 'The resistance gene is how you keep the winners alive. Without it the antibiotic does not care who took your plasmid.') }
        else if (!P.gfp) { ctx.result('fault', 'They survived but they do not glow', 'The 3 survivors have your plasmid, but with no GFP you cannot see them or prove it worked.'); ctx.mistake('noglow', 'No reporter gene, no proof. Add GFP so the survivors glow.') }
        else { ctx.result('success', '3 survivors, all glowing green', 'Only cells with the resistance pass lived, and the GFP shows you they took your plasmid.'); ctx.mark('spray'); ctx.cheer('Glowing bugs. You just did real molecular cloning, intern.') }
        drawDish()
      } }, 'Spray antibiotic')
      const regrow = h('button', { class: 'gk-link', 'data-testid': 'regrow', onclick: () => { P.shocked = P.sprayed = false; state.dead = new Set(); ctx.result('idle', 'Fresh dish', 'New cells, same plasmid design. Change the ring if you want.'); drawDish() } }, 'Regrow a fresh dish')
      ctx.el.append(h('div', { class: 'gk-lab' }, h('div', { style: 'display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:12px' }, ring, dish),
        h('div', { class: 'gk-row' }, toggle('gfp', 'glow gene (GFP)', 'gfp', ['GFP loaded', 'The ring now carries a jellyfish glow gene. Any cell with this ring will light up.']), toggle('resist', 'resistance gene', 'resist', ['Resistance loaded', 'The ring now carries a pass against the antibiotic.'])),
        h('div', { class: 'gk-row' }, shock, spray, regrow)))
      drawRing(); drawDish(); ctx.result('idle', 'Ten bacteria, one empty ring', 'Load the ring, then push it in.')
    }
  })

  /* 3. OPERON */
  const O = { lactose: false, repressor: true, enzyme: 0, busy: false, wasOn: false }
  M.push({
    id: 'operon', title: 'The lactose light switch', goal: 'The lac operon: a gene that turns on only when it is needed.', teaches: 'Operon, repressor, operator, inducer, gene regulation',
    job: 'Order up: figure out how a bacterium decides when to make a lactose-eating enzyme. You control the lactose and the RNA polymerase.',
    intro: 'Making proteins is expensive. Smart bacteria only build the lactose enzyme when lactose is actually on the menu. Here is the switch that decides.',
    concepts: ['lac-operon', 'repressors-activators', 'promoters-rbs', 'transcription'],
    steps: [
      { id: 'blocked', text: 'With no lactose, send the RNA polymerase', how: 'Press "Send RNA polymerase". Watch what stands in its way.' },
      { id: 'induce', text: 'Add lactose and watch the repressor let go', how: 'Press "Add lactose". The sugar grabs the repressor.' },
      { id: 'read', text: 'Send it again and make 3 copies of the enzyme', how: () => `Press "Send RNA polymerase". Enzyme copies so far: ${O.enzyme}.` },
      { id: 'off', text: 'Remove the lactose and send it once more', how: () => O.lactose ? 'Press "Remove lactose", then send the polymerase.' : 'Press "Send RNA polymerase". It should be blocked again.' },
      { id: 'quiz', text: 'Answer the question', how: 'Pick the best reason.' },
    ],
    tea: [
      { title: 'A gene with a bouncer', text: 'In the lac operon, the lactase gene sits behind a promoter (where RNA polymerase lands) and an operator (a docking spot). A protein called the repressor sits on the operator like a bouncer, and the polymerase bumps into it and cannot read the gene.' },
      { title: 'Lactose is the password', text: 'When lactose shows up, a form of it grabs the repressor and changes its shape. The repressor cannot hold on to the operator anymore and falls off. Now the polymerase walks right through and makes the enzyme that eats lactose. That molecule that flips the switch is called an inducer.' },
      { title: 'Gone sugar, back to sleep', text: 'When the lactose runs out, the repressor grabs the operator again and the gene turns off. The cell saves energy because it only builds the machine when the food is there. Gossip: this is one of the first gene switches ever discovered, and it won the Nobel Prize in 1965.' },
      { title: 'This is the toggle switch ancestor', text: 'A repressor blocking a gene is exactly the move our finale uses. Two repressors that each shut off the other is the toggle switch. Hold on to that picture.' },
    ],
    learned: ['A repressor sits on the operator and blocks RNA polymerase from reading a gene.', 'An inducer (like lactose) removes the repressor and turns the gene on.', 'Cells use switches like this to save energy.'],
    hints: ['The polymerase starts at the left and travels right.', 'Lactose is the password that kicks the repressor off.', 'After removing lactose, the repressor comes back by itself.'],
    build(ctx) {
      const { h, ns } = ctx
      O.lactose = false; O.repressor = true; O.enzyme = 0; O.busy = false; O.wasOn = false
      const svg = ns('svg', { viewBox: '0 0 440 190', class: 'gk-svg' }), enz = h('span', { class: 'gk-tag hot', 'data-testid': 'enzyme' }, 'Enzyme copies: 0')
      const rect = (x, w, col, label) => { const g = ns('g'); g.append(ns('rect', { x, y: 110, width: w, height: 26, fill: col, opacity: .85, rx: 4 })); const t = ns('text', { x: x + w / 2, y: 128, 'text-anchor': 'middle', fill: '#041008', 'font-size': 11, 'font-weight': 700 }); t.textContent = label; g.append(t); return g }
      const pol = ns('circle', { cx: 34, cy: 96, r: 12, fill: '#e6ff3c' }), polT = ns('text', { x: 34, y: 100, 'text-anchor': 'middle', 'font-size': 7, fill: '#041008', 'font-weight': 800 }); polT.textContent = 'RNAP'
      const rep = ns('g', { transform: 'translate(150 82)' }), lacs = ns('g')
      rep.append(ns('rect', { x: -34, y: -18, width: 68, height: 26, rx: 13, fill: '#ff8a5c' })); const rt = ns('text', { x: 0, y: 0, 'text-anchor': 'middle', fill: '#041008', 'font-size': 11, 'font-weight': 800 }); rt.textContent = 'REPRESSOR'; rt.setAttribute('font-size', 9); rep.append(rt)
      const status = ns('text', { x: 220, y: 172, 'text-anchor': 'middle', fill: '#8ba192', 'font-size': 12 })
      svg.append(rect(10, 100, '#5ec8ff', 'promoter'), rect(110, 70, '#ff8a5c', 'operator'), rect(180, 250, '#39ff6a', 'lactase gene'), lacs, rep, pol, polT, status)
      const place = () => {
        rep.setAttribute('transform', O.repressor ? 'translate(145 96)' : 'translate(145 36)'); rep.style.transition = 'transform .5s'; rep.style.opacity = O.repressor ? 1 : .55
        lacs.replaceChildren(); if (O.lactose) for (let i = 0; i < 4; i++) { const d = ns('path', { d: 'M0 -7 L7 0 L0 7 L-7 0Z', fill: '#e6ff3c', transform: `translate(${300 + i * 26} ${48 + (i % 2) * 18})` }); lacs.append(d) }
        status.textContent = O.lactose ? 'Lactose is here: the repressor lets go' : 'No lactose: the repressor holds the operator'
        enz.textContent = 'Enzyme copies: ' + O.enzyme; ctx.refresh()
      }
      const send = h('button', { class: 'gk-btn', 'data-testid': 'send', onclick: () => {
        if (O.busy) return; O.busy = true
        const stop = O.repressor ? 110 : 415, t0 = performance.now(), dur = O.repressor ? 700 : 1400
        const step = now => {
          const k = Math.min(1, (now - t0) / dur), x = 34 + (stop - 34) * k
          pol.setAttribute('cx', x); polT.setAttribute('x', x)
          if (k < 1) return requestAnimationFrame(step)
          O.busy = false
          if (O.repressor) {
            ctx.result('fault', 'BLOCKED', 'The polymerase bumped into the repressor on the operator and could not read the gene. No enzyme gets made.')
            ctx.say('Bonk! The bouncer said no. The gene stays off, and the cell saves its energy.', 'sass'); sfxShake()
            if (!O.lactose && !O.wasOn) ctx.mark('blocked'); if (O.wasOn && !O.lactose) ctx.mark('off')
          } else {
            O.enzyme++; ctx.result('success', 'Gene read!', 'With the repressor gone, the polymerase walked all the way through and the cell made a lactose-eating enzyme.')
            if (O.enzyme >= 3) ctx.mark('read'); O.wasOn = true
          }
          pol.setAttribute('cx', 34); polT.setAttribute('x', 34); place()
        }
        requestAnimationFrame(step)
      } }, 'Send RNA polymerase')
      const sfxShake = () => { ctx.sfx('hit') }
      const lac = h('button', { class: 'gk-btn ghost', 'data-testid': 'lactose', onclick: () => {
        if (O.busy) return; O.lactose = !O.lactose; O.repressor = !O.lactose; lac.textContent = O.lactose ? 'Remove lactose' : 'Add lactose'
        if (O.lactose) { ctx.mark('induce'); ctx.result('success', 'Repressor released', 'Lactose grabbed the repressor and changed its shape. It cannot hold the operator anymore.') } else ctx.result('idle', 'Lactose is gone', 'The repressor is back on the operator. The gene is off again.')
        place()
      } }, 'Add lactose')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, enz), h('div', { class: 'gk-row' }, send, lac)), quizBox)
      ctx.quiz(quizBox, [
        { q: 'Why is it smart for the bacterium to make the lactase enzyme only when lactose is around?', correct: 2, options: [
          { text: 'Lactase is poisonous without lactose', why: 'Not really. The enzyme is harmless, it just wastes energy when there is no sugar to eat.' },
          { text: 'The cell cannot make protein without a sugar', why: 'Cells can make protein any time they have energy. The problem is wasting it.' },
          { text: 'Making proteins costs energy and building blocks, so it saves them when the food is absent', why: 'Yes. Gene regulation is basically a budget: spend only on what you need right now.' }] },
      ], { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Think budget. Read the explanation, then try again.') })
      place(); ctx.result('idle', 'The gene is OFF', 'Press Send RNA polymerase to see why.')
    }
  })

  /* 4. DIALS */
  const D = { p: 3, r: 3, seen: new Set(), low: false, hi: false, sweet: false }
  M.push({
    id: 'dials', title: 'The two volume knobs', goal: 'Promoter and RBS: how a cell tunes how much protein a gene makes.', teaches: 'Promoter strength, RBS strength, protein level, metabolic burden',
    job: 'Order up: tune a gene. One knob is the promoter, the other is the ribosome binding site (RBS). Find the sweet spot without stressing the cell.',
    intro: 'Making a protein has two steps and each has its own volume knob. Twist them and watch the cell react.',
    concepts: ['promoters-rbs', 'transcription', 'translation', 'central-dogma'],
    steps: [
      { id: 'low', text: 'Turn both knobs to 1 (weak)', how: () => `Slide both to 1. Now: promoter ${D.p}, RBS ${D.r}.` },
      { id: 'max', text: 'Turn both knobs to 5 (max) and watch the cell', how: () => `Slide both to 5. Now: promoter ${D.p}, RBS ${D.r}.` },
      { id: 'sweet', text: 'Land in the green zone (8 to 15) with a happy cell', how: () => `Multiply the two knobs. Right now ${D.p} x ${D.r} = ${D.p * D.r}. Try 3 and 3, or 4 and 3.` },
      { id: 'swap', text: 'Show that both knobs matter: try 5 and 1, then 1 and 5', how: () => 'Set promoter 5 and RBS 1, then promoter 1 and RBS 5. Same protein, different knob.' },
      { id: 'quiz', text: 'Answer the two questions', how: 'Pick the best answer for each.' },
    ],
    tea: [
      { title: 'Two steps, two knobs', text: 'The promoter decides how many mRNA copies get made (transcription). The RBS, the ribosome binding site, decides how eagerly each mRNA gets read into protein (translation). More mRNA times better reading equals more protein.' },
      { title: '5 x 1 and 1 x 5 look the same', text: 'A strong promoter with a weak RBS makes lots of mRNA that are barely read. A weak promoter with a strong RBS makes few mRNA that are read like crazy. Same protein level, different recipe. That is why engineers have two dials to play with.' },
      { title: 'More is not better', text: 'When you pinned both knobs to 5, the cell slowed down. Making huge amounts of one protein eats ribosomes, energy and amino acids that the cell needs to live. That stress is called metabolic burden, and it is why synthetic biologists aim for the sweet spot, not the maximum.' },
      { title: 'Why this matters for the toggle', text: 'In the finale, the two promoters of the toggle switch have to be balanced. If one side shouts louder than the other, the quieter gene never gets a chance. Tuning the knobs is how you make that fair fight.' },
    ],
    learned: ['The promoter sets how much mRNA is made, the RBS sets how well it gets read.', 'Protein level is roughly promoter strength times RBS strength.', 'Too much protein burdens the cell, the goal is the sweet spot.'],
    hints: ['Protein = promoter x RBS. 3 x 3 = 9 is inside the zone.', 'Max protein is 25. Above about 15 the cell starts to suffer.', 'For the swap step, use the sliders to set 5 and 1, then 1 and 5.'],
    build(ctx) {
      const { h } = ctx
      D.p = 3; D.r = 3; D.seen = new Set(); D.low = D.hi = D.sweet = false
      const bar = (label, col) => { const v = h('u', { style: `display:block;height:100%;width:0;background:${col};transition:width .3s;text-decoration:none` }); return [h('div', { class: 'gk-tag' }, label), h('div', { class: 'gk-progress', style: 'flex:none;width:100%;height:14px;margin:4px 0 10px' }, v), v] }
      const [pl, pb, pv] = bar('Protein level', '#39ff6a'), [gl, gb, gv] = bar('Cell growth speed', '#5ec8ff')
      const zone = h('div', { class: 'gk-tag hot', 'data-testid': 'dial-tag' })
      let touched = false
      const upd = () => {
        const prot = D.p * D.r, burden = Math.max(0, (prot - 14) / 11), growth = Math.round((1 - burden * .8) * 100)
        pv.style.width = (prot / 25 * 100) + '%'; gv.style.width = growth + '%'; pv.style.background = prot >= 8 && prot <= 15 ? '#39ff6a' : '#ff8a5c'
        zone.textContent = `mRNA copies: ${D.p} | reads per mRNA: ${D.r} | protein: ${prot} / 25 | growth: ${growth}%`
        if (!touched) return ctx.refresh()
        if (D.p === 1 && D.r === 1) { D.low = true; ctx.mark('low'); ctx.result('idle', 'Almost silent', 'Barely any mRNA and barely any reading, so the cell makes next to nothing. Cell is relaxed but the gene is basically off.') }
        else if (D.p === 5 && D.r === 5) { D.hi = true; ctx.mark('max'); ctx.result('fault', 'The cell is drowning in protein', `Max protein (25) and growth falls to ${growth}%. The cell is spending everything on this one gene.`); ctx.say('Greedy! All the ribosomes are busy with your gene, so the cell is slow and grumpy.', 'sass') }
        else if (prot >= 8 && prot <= 15) { D.sweet = true; ctx.mark('sweet'); ctx.result('success', 'Sweet spot', `Protein ${prot}: plenty to work with and the cell stays at ${growth}% speed.`) }
        else ctx.result('idle', `Protein ${prot}`, prot < 8 ? 'A bit low. Nudge a knob up.' : 'Getting pricey for the cell. Nudge a knob down.')
        if ((D.p === 5 && D.r === 1) || (D.p === 1 && D.r === 5)) { D.seen.add(D.p + 'x' + D.r); if (D.seen.size >= 2) ctx.mark('swap') }
        ctx.refresh()
      }
      const slider = (id, label, key) => h('div', { style: 'flex:1;min-width:200px' }, h('div', { class: 'gk-tag' }, label), h('input', { type: 'range', min: 1, max: 5, step: 1, value: D[key], class: 'gk-range', 'data-testid': id, oninput: e => { touched = true; D[key] = +e.target.value; upd() } }))
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, h('div', { class: 'gk-row' }, slider('promoter', 'Promoter strength (more mRNA)', 'p'), slider('rbs', 'RBS strength (better reading)', 'r')), pl, pb, gl, gb, zone), quizBox)
      ctx.quiz(quizBox, [
        { q: 'Which knob controls how many mRNA copies get made?', correct: 0, options: [
          { text: 'The promoter', why: 'Yes. The promoter is where RNA polymerase lands, and a stronger one means more transcription.' },
          { text: 'The RBS', why: 'The RBS is on the mRNA itself and affects how well ribosomes read it, which is translation.' }] },
        { q: 'Why not just turn both knobs to max?', correct: 1, options: [
          { text: 'The protein would become toxic', why: 'Usually not. The real problem is that making so much of it drains the cell.' },
          { text: 'The cell spends its energy and ribosomes on it and grows slowly', why: 'Right. That stress is called metabolic burden.' }] },
      ], { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Read the explanation and try the other one.') })
      upd(); ctx.result('idle', 'Both knobs at 3', 'Try the extremes first, then the sweet spot.')
    }
  })

  /* 5. FEEDBACK */
  const F = { mode: 'neg', x: 1, hist: [], kicked: false, bigKick: false, hold: 0, small: false }
  M.push({
    id: 'feedback', title: 'Thermostat vs memory', goal: 'Negative feedback keeps a level steady, positive feedback remembers.', teaches: 'Negative feedback, positive feedback, threshold, memory, bistability',
    job: 'Order up: poke a gene that regulates itself. In one mode it behaves like a thermostat, in the other it becomes a memory.',
    intro: 'When a protein controls its own gene, magic happens. Push it down and it fights back, or push it up and it never comes down. You will see both.',
    concepts: ['feedback-loops', 'repressors-activators', 'bistability-hysteresis', 'noise-stochasticity'],
    steps: [
      { id: 'neg', text: 'Thermostat mode: kick it hard and watch it return', how: () => F.mode === 'neg' ? 'Press "Big kick" and watch the line. Wait for it to settle back.' : 'Press the "Thermostat" button first, then Big kick.' },
      { id: 'small', text: 'Memory mode: give a small kick and watch it fizzle', how: () => F.mode === 'pos' ? 'Press "Small kick". Wait a moment.' : 'Press the "Memory" button, then Small kick.' },
      { id: 'big', text: 'Memory mode: give a big kick and watch it lock ON', how: 'Press "Big kick". Wait until the line is up high and stays there.' },
      { id: 'quiz', text: 'Answer the question', how: 'Pick the best answer.' },
    ],
    tea: [
      { title: 'Negative feedback is a thermostat', text: 'In thermostat mode the protein shuts down its own gene. Too much protein means less production, too little means more. So no matter how hard you kick it, it drifts back to the same steady level. That is how cells keep things stable.' },
      { title: 'Positive feedback is a memory', text: 'In memory mode the protein switches ITS OWN gene on. Low level makes little protein so it stays low. High level makes lots of protein so it stays high. Two stable states, like a light switch.' },
      { title: 'The point of no return', text: 'The small kick did not make it, the big kick did. There is a threshold in the middle (about 0.44 on this chart). Below it the protein fades, above it the feedback takes over and runs to the top. Plot twist: noise and kicks do not matter once the cell is past that line. It remembers.' },
      { title: 'Now picture two genes doing this to each other', text: 'The toggle switch in the finale is mutual repression: A shuts down B and B shuts down A. Each side effectively turns itself on by silencing its opponent. That gives two stable states and a memory. You are one mission away from building it.' },
    ],
    learned: ['Negative feedback pulls a level back to a steady value.', 'Positive feedback can lock a gene ON or OFF, which is memory.', 'A threshold separates the two states, and past it the cell remembers.'],
    hints: ['Kicks add protein suddenly. Watch the line afterwards.', 'In memory mode the small kick should fizzle and the big kick should stick.', 'Press Reset if the line is already high before a small kick.'],
    build(ctx) {
      const { h, ns } = ctx
      F.mode = 'neg'; F.x = 1; F.hist = []; F.kicked = F.bigKick = F.small = false; F.hold = 0
      const svg = ns('svg', { viewBox: '0 0 440 200', class: 'gk-svg' }), line = ns('polyline', { fill: 'none', stroke: '#39ff6a', 'stroke-width': 2.5 }), thr = ns('line', { x1: 0, x2: 440, stroke: '#ff8a5c', 'stroke-dasharray': '5 4', opacity: .8 }), thrT = ns('text', { x: 6, fill: '#ff8a5c', 'font-size': 10 })
      thrT.textContent = 'point of no return'
      svg.append(thr, thrT, line)
      const Y = v => 190 - Math.max(0, Math.min(2.6, v)) / 2.6 * 180
      const tag = h('span', { class: 'gk-tag hot', 'data-testid': 'level' })
      const f = x => (F.mode === 'neg' ? 2 / (1 + x * x) : .05 + 2.4 * x * x / (1 + x * x))
      const draw = () => {
        line.setAttribute('points', F.hist.map((v, i) => `${i * 2.2},${Y(v)}`).join(' '))
        const showThr = F.mode === 'pos'; thr.style.display = thrT.style.display = showThr ? '' : 'none'
        thr.setAttribute('y1', Y(.44)); thr.setAttribute('y2', Y(.44)); thrT.setAttribute('y', Y(.44) - 4)
        tag.textContent = `Protein level: ${F.x.toFixed(2)}`
      }
      const tick = () => {
        if (!ctx.el.isConnected) { clearInterval(iv); return }
        for (let s = 0; s < 3; s++) F.x = Math.max(0, F.x + (f(F.x) - F.x) * .05)
        F.hist.push(F.x); if (F.hist.length > 200) F.hist.shift()
        if (F.mode === 'neg' && F.kicked && F.x < 1.1) { F.kicked = false; ctx.mark('neg'); ctx.result('success', 'Back to steady', 'It overshot, then the feedback pulled it back to the same level as before. Thermostat behavior.') }
        if (F.mode === 'pos' && F.small && F.x < .1) { F.small = false; ctx.mark('small'); ctx.result('success', 'It fizzled', 'The kick was below the point of no return, so the feedback never took over and the level faded.') }
        if (F.mode === 'pos' && F.bigKick) { if (F.x > 1.7) F.hold++; if (F.hold > 25) { F.bigKick = false; ctx.mark('big'); ctx.result('success', 'Locked ON', 'The kick passed the point of no return, so the protein now keeps itself ON. The kick is long gone, and the memory stays.'); ctx.cheer('That is a bit of memory in a gene. Remember this feeling for the finale.') } }
        draw()
      }
      const iv = setInterval(tick, 50)
      const mode = (m, label) => h('button', { class: 'gk-btn ghost', 'data-testid': 'mode-' + m, onclick: () => { F.mode = m; F.x = m === 'neg' ? 1 : .06; F.hist = []; F.kicked = F.bigKick = F.small = false; F.hold = 0; ctx.result('idle', label, m === 'neg' ? 'The protein shuts down its own gene. Kick it and see.' : 'The protein switches its own gene ON. Kick it and see.'); draw(); ctx.refresh() } }, label)
      const kick = (id, amt, label) => h('button', { class: 'gk-btn', 'data-testid': id, onclick: () => {
        F.x += amt
        if (F.mode === 'neg' && amt > 1) F.kicked = true
        if (F.mode === 'pos') { if (amt > 1) { F.bigKick = true; F.hold = 0 } else F.small = true }
      } }, label)
      const reset = h('button', { class: 'gk-link', 'data-testid': 'reset', onclick: () => { F.x = F.mode === 'neg' ? 1 : .06; F.hist = []; F.kicked = F.bigKick = F.small = false; F.hold = 0; draw() } }, 'Reset the level')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), h('div', { class: 'gk-row' }, mode('neg', 'Thermostat (negative feedback)'), mode('pos', 'Memory (positive feedback)')), h('div', { class: 'gk-row' }, kick('kick-small', .3, 'Small kick'), kick('kick-big', 1.2, 'Big kick'), reset)), quizBox)
      ctx.quiz(quizBox, [
        { q: 'Which kind of loop can make a gene remember that it was switched on?', correct: 1, options: [
          { text: 'Negative feedback', why: 'That is the thermostat. It pulls everything back to one steady level, so there is nothing to remember.' },
          { text: 'Positive feedback', why: 'Yes. It makes ON stay ON and OFF stay OFF, with a threshold between them.' }] },
      ], { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'One of them is a thermostat and one is a memory. Read why.') })
      draw(); ctx.result('idle', 'Thermostat mode', 'Start with a big kick, then switch to memory mode.')
    }
  })

  return M
})()
