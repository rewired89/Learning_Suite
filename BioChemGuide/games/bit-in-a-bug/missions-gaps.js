/* BIT IN A BUG: gap-closing lessons (solutions, equilibrium, free energy, organic, lipids, energy, replication, CRISPR, marbles, redundancy). Gossip voice, no em dashes. */
const BIO_GAPS = (() => {
  const M = []
  const GREEN = '#2ee6a6', CY = '#22d3ee', GOLD = '#ffd166', ROSE = '#ff7a90', VIO = '#a78bfa', BLU = '#4d9bff', DIM = '#2a4a3a'
  const txt = (ns, x, y, s, a) => { const t = ns('text', { x, y, 'font-size': 11, fill: '#9fc4b2', ...(a || {}) }); t.textContent = s; return t }
  const slider = (h, id, min, max, step, val, onIn) => h('input', { type: 'range', min, max, step, value: val, class: 'gk-range', 'data-testid': id, oninput: e => onIn(+e.target.value) })
  const tick = (ctx, ms, fn) => { const iv = setInterval(() => { if (!ctx.el.isConnected) { clearInterval(iv); return } fn() }, ms); return iv }
  const seeded = a => { let s = a >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296 } }
  const sel2 = (h, id, opts, fn) => h('select', { 'data-testid': id, style: 'padding:6px;background:#02060a;color:#eafcff;border:1px solid var(--border);border-radius:8px;max-width:100%', onchange: e => fn(e.target.value) }, h('option', { value: '' }, 'choose...'), ...opts.map(([v, l]) => h('option', { value: v }, l)))
  const fmtM = c => (c >= 1 ? c.toFixed(2) + ' M' : c >= 1e-3 ? (c * 1e3).toPrecision(3) + ' mM' : c >= 1e-6 ? (c * 1e6).toPrecision(3) + ' µM' : (c * 1e9).toPrecision(3) + ' nM')

  /* SOLUTIONS */
  const SO = { mol: .5, vol: 1, stock: 50, serial: 0 }
  M.push({
    id: 'solutions', title: 'Mix a solution', goal: 'Molarity, dilution with C1V1 = C2V2, and diluting a million-fold.', teaches: 'Molarity (mol/L), mM, uM, nM, dilution, serial dilution',
    job: 'Order up: make a 1 molar solution, then use a stock bottle to make a weaker one, and dilute a millimolar solution down to nanomolar like real labs do.',
    intro: `Okay so a solution is a solute (like salt) dissolved in a solvent (like water). Chemists measure how strong it is with molarity: moles of stuff per liter, written M. A mole is just a counting number, 6 x 10^23 molecules, like a "dozen" for atoms. 1 M is strong, 1 mM (millimolar) is a thousand times weaker, and 1 nM (nanomolar) is a trillion times weaker than 1 M.`,
    concepts: ['solutions-concentration'],
    steps: [
      { id: 'one', text: 'Make exactly 1 M: 1 mole in 1 liter', how: 'Slide moles and liters until the concentration reads 1.00 M.' },
      { id: 'dilute', text: 'You have a 1 M stock. Make 100 mL of 0.1 M by taking the right amount of stock (C1V1 = C2V2)', how: 'The stock volume should be 10 mL, and the rest is water.' },
      { id: 'serial', text: 'Start at 1 mM and press "Dilute 10 times" until you reach 1 nM', how: 'Each press is a ten-fold dilution. How many presses?' },
      { id: 'quiz', text: 'Answer the question', how: 'Molarity is moles per liter.' },
    ],
    tea: [
      { title: 'Moles per liter', text: `Molarity (M) = moles of solute divided by liters of solution. 1 mole in 1 liter is 1 M. 0.5 mole in 1 liter is 0.5 M. Put the same 0.5 mole into 0.5 liter and you get 1 M. More stuff or less liquid, stronger solution. Cells live in the millimolar range for most things, and signaling molecules sit down in the nanomolar range.` },
      { title: 'Dilution: C1V1 = C2V2', text: `When you add water, the amount of solute does not change, only the volume. So concentration times volume stays the same before and after: C1 x V1 = C2 x V2. For 100 mL of 0.1 M from a 1 M stock: 1 x V1 = 0.1 x 100, so V1 = 10 mL. Take 10 mL of stock, add water to 100 mL. Done.` },
      { title: 'Serial dilutions', text: `Making a nanomolar solution straight from a bottle is impractical, so labs do many ten-fold steps. From 1 mM to 1 nM is a million-fold, which is six ten-fold steps (10^-3 down to 10^-9). Prefixes: milli is 10^-3, micro 10^-6, nano 10^-9.` },
      { title: 'Inside a real cell', text: `The cytoplasm is jam-packed with protein, so it is not a clean, ideal solution, and ideas like "1 mM" are averages. Still, molarity is the language of every lab recipe and every enzyme, and the pH lesson was already one: pH is just a log of the H+ molarity.` },
    ],
    learned: ['Molarity = moles of solute per liter of solution.', 'C1 x V1 = C2 x V2 for dilutions.', 'Milli is 10^-3, micro 10^-6, nano 10^-9.'],
    hints: ['1 mol in 1 L is 1 M.', 'V1 is 10 mL.', 'Six ten-fold steps.'],
    build(ctx) {
      const { h } = ctx
      Object.assign(SO, { mol: .5, vol: 1, stock: 50, serial: 0 })
      const tag = h('span', { class: 'gk-tag hot', 'data-testid': 'so-tag' }), tag2 = h('span', { class: 'gk-tag hot', 'data-testid': 'so-tag2' }), tag3 = h('span', { class: 'gk-tag hot', 'data-testid': 'so-tag3' })
      const draw = () => {
        const M1 = SO.mol / SO.vol; tag.textContent = `${SO.mol.toFixed(2)} mol in ${SO.vol.toFixed(2)} L = ${M1.toFixed(2)} M`; if (Math.abs(M1 - 1) < .02) ctx.mark('one')
        const c2 = 1 * SO.stock / 100; tag2.textContent = `Take ${SO.stock} mL of 1 M stock, fill to 100 mL: concentration ${c2.toFixed(2)} M`; if (SO.stock === 10) ctx.mark('dilute')
        const c3 = 1e-3 / Math.pow(10, SO.serial); tag3.textContent = `After ${SO.serial} ten-fold dilutions: ${fmtM(c3)}`; if (SO.serial === 6) ctx.mark('serial'); ctx.refresh() }
      const dil = h('button', { class: 'gk-btn ghost', 'data-testid': 'so-dil', onclick: () => { SO.serial++; draw() } }, 'Dilute 10 times'), rst = h('button', { class: 'gk-link', onclick: () => { SO.serial = 0; draw() } }, 'Start over at 1 mM')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, h('div', { class: 'gk-tag' }, 'Step 1: build 1 M'), tag, h('div', { class: 'gk-row' }, h('div', { style: 'flex:1;min-width:180px' }, h('div', { class: 'gk-tag' }, 'Moles of salt'), slider(h, 'so-mol', .1, 2, .05, SO.mol, v => { SO.mol = v; draw() })), h('div', { style: 'flex:1;min-width:180px' }, h('div', { class: 'gk-tag' }, 'Liters of water'), slider(h, 'so-vol', .25, 2, .05, SO.vol, v => { SO.vol = v; draw() })))), h('div', { class: 'gk-lab', style: 'margin-top:8px' }, h('div', { class: 'gk-tag' }, 'Step 2: dilute a 1 M stock to 100 mL'), tag2, h('div', { class: 'gk-row' }, h('div', { style: 'flex:1;min-width:240px' }, h('div', { class: 'gk-tag' }, 'Stock volume (mL)'), slider(h, 'so-stock', 1, 100, 1, SO.stock, v => { SO.stock = v; draw() })))), h('div', { class: 'gk-lab', style: 'margin-top:8px' }, h('div', { class: 'gk-tag' }, 'Step 3: serial dilution'), tag3, h('div', { class: 'gk-row' }, dil, rst)), quizBox)
      ctx.quiz(quizBox, [{ q: 'You put 2 moles of salt in 4 liters of solution. What is the molarity?', correct: 1, options: [{ text: '2 M', why: 'That would be 2 moles in 1 liter.' }, { text: '0.5 M', why: 'Yes. 2 divided by 4.' }, { text: '8 M', why: 'You multiplied instead of dividing.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Molarity = moles / liters.') })
      draw(); ctx.result('idle', 'Mixing bench', 'Slide moles and liters.')
    }
  })

  /* EQUILIBRIUM */
  const EQ = { A: 100, B: 0, kf: .5, kr: .25, t: 0, steady: 0, add: false, rem: false }
  M.push({
    id: 'equilibrium', title: 'Watch a reaction settle', goal: 'Chemical equilibrium, K and Le Chatelier\'s push-back.', teaches: 'Equilibrium as equal rates, K = products / reactants, Le Chatelier\'s principle',
    job: 'Order up: a reaction A turns into B and B turns back into A. Watch it settle, then poke it and see it push back.',
    intro: `Okay so reactions do not just run to the end. A turns into B, but B also turns back into A. Equilibrium is when both directions run at the same speed, so the amounts stop changing, even though molecules keep reacting. The ratio of products to reactants at that point is the equilibrium constant, K. And if you disturb it, it pushes back, which is Le Chatelier's principle.`,
    concepts: ['equilibrium'],
    steps: [
      { id: 'eq', text: 'Let it settle until the amounts stop changing', how: 'Wait about 10 seconds. The net flow drops to zero.' },
      { id: 'add', text: 'Add 30 more A and watch B go up', how: 'Press "Add 30 A".' },
      { id: 'rem', text: 'Remove 20 B and watch it make more B', how: 'Press "Remove 20 B".' },
      { id: 'quiz', text: 'Answer the question', how: 'Equilibrium means equal rates, not equal amounts.' },
    ],
    tea: [
      { title: 'Equal speeds, not equal amounts', text: `At first A turned into B fast (lots of A, no B). As B built up, the reverse reaction sped up, until both rates matched. Then the amounts froze at about 67 B and 33 A. That is dynamic equilibrium: still reacting, nothing changing. Equal rates, NOT equal amounts.` },
      { title: 'K tells where it settles', text: `K = [B] / [A] at equilibrium. Here K = 2, so B is twice A. A big K means products win, a small K means reactants win. K depends on temperature but not on how much you started with.` },
      { title: 'Le Chatelier: the system pushes back', text: `When you added A, the system used some of it up making more B. When you removed B, it made more B from A. Any disturbance gets partly undone. Cells use this all the time: pull a product away and the reaction keeps going forward.` },
      { title: 'Living cells cheat', text: `A cell at true equilibrium would be dead, because nothing would flow. Cells keep reactions away from equilibrium by constantly feeding in reactants and removing products, using energy. That connects to free energy and ATP, coming up.` },
    ],
    learned: ['Equilibrium is equal forward and reverse rates, not equal amounts.', 'K = products / reactants at equilibrium.', 'Le Chatelier: the system pushes back against a disturbance.'],
    hints: ['Wait for the bars to stop.', 'Adding A makes more B.', 'Removing B makes more B again.'],
    build(ctx) {
      const { h, ns } = ctx
      Object.assign(EQ, { A: 100, B: 0, t: 0, steady: 0, add: false, rem: false })
      const svg = ns('svg', { viewBox: '0 0 460 190', class: 'gk-svg' }), g = ns('g'), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'eq-tag' }); svg.append(g)
      tick(ctx, 100, () => {
        const f = EQ.kf * EQ.A * .1, r = EQ.kr * EQ.B * .1, net = f - r; EQ.A -= net; EQ.B += net
        g.replaceChildren(txt(ns, 40, 14, 'A (reactant)'), txt(ns, 270, 14, 'B (product)'), ns('rect', { x: 40, y: 170 - EQ.A * 1.4, width: 120, height: EQ.A * 1.4, fill: BLU, opacity: .85 }), ns('rect', { x: 270, y: 170 - EQ.B * 1.4, width: 120, height: EQ.B * 1.4, fill: GREEN, opacity: .85 }))
        tag.textContent = `A ${EQ.A.toFixed(0)} | B ${EQ.B.toFixed(0)} | forward ${f.toFixed(1)} | reverse ${r.toFixed(1)} | K = B / A = ${(EQ.B / Math.max(1, EQ.A)).toFixed(2)}`
        if (Math.abs(net) < .15 && EQ.B > 30) { EQ.steady += .1; if (EQ.steady > 1.5) ctx.mark('eq') } else EQ.steady = 0
        if (EQ.add && net > .4) ctx.mark('add'); if (EQ.rem && net > .4) ctx.mark('rem'); ctx.refresh() })
      const ad = h('button', { class: 'gk-btn ghost', 'data-testid': 'eq-add', onclick: () => { EQ.A += 30; EQ.add = true; ctx.result('idle', 'Added A', 'Watch the system shift toward B.') } }, 'Add 30 A'), rm = h('button', { class: 'gk-btn ghost', 'data-testid': 'eq-rem', onclick: () => { EQ.B = Math.max(0, EQ.B - 20); EQ.rem = true; ctx.result('idle', 'Removed B', 'It makes more B to replace it.') } }, 'Remove 20 B')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), h('div', { class: 'gk-row' }, ad, rm)), quizBox)
      ctx.quiz(quizBox, [{ q: 'At chemical equilibrium...', correct: 0, options: [{ text: 'Forward and reverse reactions run at the same speed', why: 'Yes. They keep going, but the amounts stay put.' }, { text: 'The reaction has stopped', why: 'It never stops, it is dynamic.' }, { text: 'There is exactly as much product as reactant', why: 'Amounts depend on K, they are rarely equal.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Think about rates, not amounts.') })
      ctx.result('idle', 'All A, no B', 'Wait for it to settle.')
    }
  })

  /* GIBBS */
  const GB = { dh: -60, ds: -200, T: 300 }
  M.push({
    id: 'gibbs', title: 'Will it happen by itself?', goal: 'Gibbs free energy: enthalpy, entropy and temperature decide if a reaction is spontaneous.', teaches: 'dG = dH - T dS, spontaneous, temperature in kelvin, spontaneous is not fast',
    job: 'Order up: three sliders (heat released, disorder change, temperature). Find the combos where a reaction goes by itself, and where heat flips the answer.',
    intro: `Okay so will a reaction happen on its own? Free energy decides: dG = dH - T x dS. dH is the heat change (negative means heat released, which nature likes), dS is the change in disorder, called entropy (more disorder, nature likes that too), and T is temperature in kelvin. If dG is negative, the reaction is spontaneous. That does not mean fast, only that it is allowed.`,
    concepts: ['gibbs-free-energy'],
    steps: [
      { id: 'spont', text: 'Find any setting where dG is negative (spontaneous)', how: 'Make dH very negative, or dS positive.' },
      { id: 'flip', text: 'Heat flips it: make an exothermic reaction (dH negative, dS negative) non-spontaneous by raising the temperature', how: 'Try dH = -60, dS = -200, and slide T up.' },
      { id: 'ent', text: 'Entropy wins: make an endothermic reaction (dH positive) spontaneous', how: 'Try dH = +40 and dS = +150 at a high enough temperature.' },
      { id: 'quiz', text: 'Answer the question', how: 'Spontaneous does not mean fast.' },
    ],
    tea: [
      { title: 'Two things nature likes', text: `Releasing heat (dH negative) and increasing disorder (dS positive) both push a reaction forward. The temperature T decides how much the disorder term counts. Free energy dG = dH - T x dS combines them into one verdict: negative means spontaneous, positive means it will not go by itself, zero is equilibrium.` },
      { title: 'Heat can flip the answer', text: `A reaction that releases heat but lowers disorder (dH = -60 kJ/mol, dS = -200 J/mol/K) is spontaneous when cold, but at high temperature the T x dS term grows and flips dG positive. Same chemistry, different temperature, different verdict. Remember T is in kelvin (about 273 + degrees C), and watch kJ versus J.` },
      { title: 'Entropy-driven reactions', text: `Some reactions absorb heat yet still go, because they create a lot of disorder, like a solid dissolving or a big molecule breaking into many. Cells use this too, and the hydrophobic effect that folds proteins and builds membranes is entropy-driven.` },
      { title: 'ATP and spontaneous is not fast', text: `ATP hydrolysis has dG of about -30.5 kJ/mol, strongly spontaneous, and cells couple it to reactions that would be uphill on their own. But spontaneous says nothing about speed: a diamond turning into graphite is spontaneous and takes forever. Speed is the job of enzymes.` },
    ],
    learned: ['dG = dH - T dS, and negative dG means spontaneous.', 'Temperature can flip a reaction, and T is in kelvin.', 'Spontaneous does not mean fast, enzymes control speed.'],
    hints: ['Negative dH helps.', 'Positive dS gets stronger when hot.', 'T is in kelvin, 300 K is about 27 degrees C.'],
    build(ctx) {
      const { h } = ctx
      Object.assign(GB, { dh: 0, ds: 0, T: 300 })
      const tag = h('span', { class: 'gk-tag hot', 'data-testid': 'gb-tag' }), bar = h('div', { style: 'height:16px;background:#0a1410;border:1px solid var(--border);border-radius:8px;position:relative;overflow:hidden' }, h('div', { 'data-testid': 'gb-bar', style: 'position:absolute;top:0;bottom:0;left:50%;width:0;background:#2ee6a6' }))
      const draw = () => { const dg = GB.dh - GB.T * GB.ds / 1000, sp = dg < 0
        tag.textContent = `dG = ${GB.dh} - ${GB.T} x ${(GB.ds / 1000).toFixed(3)} = ${dg.toFixed(1)} kJ/mol | ${sp ? 'SPONTANEOUS' : 'NOT spontaneous'} | ${(GB.T - 273).toFixed(0)} degrees C`
        const w = Math.min(50, Math.abs(dg) / 2); bar.firstChild.style.left = sp ? (50 - w) + '%' : '50%'; bar.firstChild.style.width = w + '%'; bar.firstChild.style.background = sp ? '#2ee6a6' : '#ff7a90'
        if (sp) ctx.mark('spont'); if (GB.dh < 0 && GB.ds < 0 && !sp && GB.dh <= -40) ctx.mark('flip'); if (GB.dh > 0 && sp) ctx.mark('ent'); ctx.refresh() }
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, tag, bar, h('div', { class: 'gk-row' }, h('div', { style: 'flex:1;min-width:180px' }, h('div', { class: 'gk-tag' }, 'dH (kJ/mol, negative = heat released)'), slider(h, 'gb-dh', -100, 100, 5, GB.dh, v => { GB.dh = v; draw() })), h('div', { style: 'flex:1;min-width:180px' }, h('div', { class: 'gk-tag' }, 'dS (J/mol/K, positive = more disorder)'), slider(h, 'gb-ds', -200, 200, 10, GB.ds, v => { GB.ds = v; draw() })), h('div', { style: 'flex:1;min-width:180px' }, h('div', { class: 'gk-tag' }, 'Temperature (K)'), slider(h, 'gb-T', 270, 400, 5, GB.T, v => { GB.T = v; draw() })))), quizBox)
      ctx.quiz(quizBox, [{ q: 'A reaction has a negative dG. What can you conclude?', correct: 1, options: [{ text: 'It is fast', why: 'Speed depends on activation energy and enzymes, not dG.' }, { text: 'It is spontaneous, allowed to run by itself', why: 'Yes. Whether it is fast is a separate question.' }, { text: 'It must be exothermic', why: 'An endothermic reaction can still be spontaneous if entropy wins.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Negative dG is about direction, not speed.') })
      draw(); ctx.result('idle', 'dG = 0', 'Move the sliders.')
    }
  })

  /* ORGANIC */
  M.push({
    id: 'organic', title: 'Decorate a carbon chain', goal: 'Carbon backbones, functional groups and chirality.', teaches: 'Carbon forms 4 bonds, hydrocarbons, functional groups (OH, COOH, NH2, PO4, CH3, SH), isomers, chiral carbons',
    job: 'Order up: carbon is the backbone of life. Stick functional groups on it and see what each does, then build a chiral carbon and an ordinary one.',
    intro: `Okay so carbon makes 4 bonds, which makes it the perfect backbone: chains, rings, branches. A chain with only carbon and hydrogen is a hydrocarbon, and it is greasy (nonpolar). The magic is the functional groups you stick on, little groups of atoms that give the molecule its personality: -OH loves water, -COOH is an acid, -NH2 is a base, -PO4 carries a charge, -SH makes bridges.`,
    concepts: ['carbon-backbone', 'functional-groups', 'isomers-chirality'],
    steps: [
      { id: 'groups', text: 'Click all six functional groups and read what each does', how: 'Press each group button.' },
      { id: 'tasks', text: 'Answer the three property questions with the right group', how: 'Read the question, press the group that fits.' },
      { id: 'chiral', text: 'Build a chiral carbon: four DIFFERENT groups', how: 'Pick four different groups in the four drop-downs.' },
      { id: 'gly', text: 'Now make an ordinary, non-chiral carbon (like glycine) with two identical groups', how: 'Make two of the four groups the same.' },
    ],
    tea: [
      { title: 'Carbon, the 4-bond backbone', text: `Carbon can bond four ways, to other carbons and to H, O, N, so it builds long chains and rings, and about half the dry weight of a cell is carbon. A pure hydrocarbon (only C and H) is nonpolar and does not mix with water, like oil.` },
      { title: 'Functional groups, the personality', text: `-OH is polar and water-loving (alcohols, sugars). -COOH is acidic and carries a negative charge at body pH. -NH2 is basic and carries a positive charge. -PO4 (phosphate) is negative and the energy handle of ATP. -CH3 is nonpolar. -SH can join into disulfide bridges that lock proteins. An amino acid has both -COOH and -NH2, which is why it is called that.` },
      { title: 'Isomers and chirality', text: `Isomers have the same formula but a different structure. A carbon with four DIFFERENT groups is chiral: it exists as a left and right-handed mirror image that cannot be stacked on each other, like hands. Glycine has two hydrogens on its center carbon, so it is not chiral.` },
      { title: 'Life picked a hand', text: `Proteins use only L-amino acids and natural sugars are mostly D, so enzymes, which fit like a glove, usually work with one hand only. That is why a drug can have one version that works and its mirror image that does nothing, or even harms.` },
    ],
    learned: ['Carbon forms four bonds, so it builds chains and rings.', 'Functional groups (OH, COOH, NH2, PO4, CH3, SH) give molecules their behavior.', 'A carbon with four different groups is chiral, like a left and right hand.'],
    hints: ['COOH is the acid.', 'NH2 is the base.', 'Chiral needs four different groups.'],
    build(ctx) {
      const { h } = ctx
      const GR = { CH3: 'Methyl: nonpolar, greasy, like oil', OH: 'Hydroxyl: polar, loves water, found in alcohols and sugars', COOH: 'Carboxyl: acidic, negatively charged at pH 7', NH2: 'Amino: basic, positively charged at pH 7', PO4: 'Phosphate: negatively charged, the energy handle of ATP', SH: 'Sulfhydryl: forms disulfide bridges that lock proteins' }
      const seen = new Set(); const tag = h('span', { class: 'gk-tag hot', 'data-testid': 'og-tag' }, 'Press a group'), msg = h('div', { class: 'gk-ed-msg', 'data-testid': 'og-msg' })
      const TASKS = [['Which group is acidic and carries a NEGATIVE charge at pH 7?', 'COOH'], ['Which group is basic and carries a POSITIVE charge at pH 7?', 'NH2'], ['Which group makes disulfide bridges in proteins?', 'SH']]
      let ti = 0; const taskEl = h('div', { class: 'gk-tag hot', 'data-testid': 'og-task' }, TASKS[0][0])
      const gbtn = k => h('button', { class: 'gk-btn ghost', 'data-testid': 'og-g-' + k, onclick: () => { seen.add(k); tag.textContent = `-${k}: ${GR[k]}`; if (seen.size === 6) ctx.mark('groups'); if (ti < TASKS.length) { if (TASKS[ti][1] === k) { ti++; if (ti === TASKS.length) { taskEl.textContent = 'All three questions answered.'; ctx.mark('tasks') } else taskEl.textContent = TASKS[ti][0]; msg.className = 'gk-ed-msg good'; msg.textContent = 'Right.' } else if (seen.size >= 6) { msg.className = 'gk-ed-msg bad'; msg.textContent = 'Not that one for this question.'; ctx.mistake('og', undefined, 'sass') } } } }, k === 'PO4' ? '-PO4' : '-' + k)
      const sel = Array.from({ length: 4 }, () => 'H'); const OPT = ['H', 'CH3', 'OH', 'NH2', 'COOH']
      const cinfo = h('span', { class: 'gk-tag hot', 'data-testid': 'og-chiral' }, 'Pick four groups')
      const updC = () => { const u = new Set(sel).size; cinfo.textContent = u === 4 ? 'Four different groups: CHIRAL (left and right hands exist)' : `Only ${u} different groups: NOT chiral`; if (u === 4) ctx.mark('chiral'); if (u <= 3 && sel.filter(x => x === 'H').length === 2 && sel.includes('NH2') && sel.includes('COOH')) { ctx.mark('gly') } else if (u < 4 && sel.some((x, i) => sel.indexOf(x) !== i)) ctx.mark('gly') }
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, h('div', { class: 'gk-row' }, ...Object.keys(GR).map(gbtn)), tag, taskEl, msg), h('div', { class: 'gk-lab', style: 'margin-top:8px' }, h('div', { class: 'gk-tag' }, 'Center carbon: choose its four attached groups'), h('div', { class: 'gk-row' }, ...sel.map((v, i) => h('select', { 'data-testid': 'og-c' + i, style: 'padding:6px;background:#02060a;color:#eafcff;border:1px solid var(--border);border-radius:8px', onchange: e => { sel[i] = e.target.value; updC() } }, ...OPT.map(o => h('option', { value: o, selected: o === 'H' }, o))))), cinfo), quizBox)
      ctx.quiz(quizBox, [{ q: 'What makes a carbon atom chiral?', correct: 0, options: [{ text: 'Four different groups attached to it', why: 'Yes. Then a mirror image exists that cannot be rotated onto the original.' }, { text: 'Having a double bond', why: 'Double bonds are a different matter.' }, { text: 'Being attached to hydrogen', why: 'Hydrogen is fine, you just need four different groups.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Think about your two hands.') })
      ctx.result('idle', 'Carbon backbone', 'Press the groups.')
    }
  })

  /* LIPIDS */
  M.push({
    id: 'lipids', title: 'Let a membrane build itself', goal: 'Phospholipids, the bilayer, fluid membranes and why fat stores more energy than sugar.', teaches: 'Phospholipid head and tails, hydrophobic effect, bilayer about 5 nm, unsaturated fats, 9 vs 4 kcal per gram',
    job: 'Order up: throw a pile of lipids into water and watch them organize into a membrane all by themselves. Then kink the tails and compare fat with sugar as fuel.',
    intro: `Okay so a phospholipid is a molecule with two personalities: a water-loving head (polar) and two water-hating tails (nonpolar). Put a pile of them in water and the tails run away from the water, hiding together, while the heads face the water. The result is a two-layer sheet, the bilayer, about 5 nm thick, which is the cell membrane. Nobody tells them to do it.`,
    concepts: ['lipids-fats'],
    steps: [
      { id: 'water', text: 'Add water and watch the lipids assemble a bilayer', how: 'Press "Add water".' },
      { id: 'kink', text: 'Make the tails unsaturated (kinked) and see the membrane get fluid', how: 'Press "Unsaturated tails".' },
      { id: 'fuel', text: 'Burn 10 g of fat and 10 g of sugar and compare the energy', how: 'Press both fuel buttons.' },
      { id: 'quiz', text: 'Answer the question', how: 'Which part faces the water?' },
    ],
    tea: [
      { title: 'Hydrophobic effect', text: `Water molecules like each other, so they push away oily tails and force them together. This is the hydrophobic effect, and it is driven by entropy, the water gets more freedom when the tails clump. So lipids self-assemble: heads out to the water, tails hidden inside. A closed bilayer sphere is a little bubble, the ancestor of every cell.` },
      { title: 'Fluid, not solid', text: `The membrane is a liquid-like sheet where lipids slide around. Saturated tails are straight and pack tightly, making a stiffer membrane. Unsaturated tails have a kink (a double bond), which keeps lipids from packing, making the membrane more fluid. Cells tune this to the temperature, and it is why butter is solid and olive oil is liquid.` },
      { title: 'Fat is dense fuel', text: `Fat holds about 9 kcal per gram while sugar has about 4. Fat chains are mostly C-H bonds, fully reduced, so oxidizing them releases more energy per gram. That is why animals store energy as fat and plants store seeds as oil, and why a gram of fat beats a gram of sugar for a long trip.` },
      { title: 'Membranes in the Acheron story', text: `The membrane is the boundary that keeps a bacterium's DNA, plasmid and switch inside, and it is where respiration machinery sits in bacteria. A membrane is also impermeable to ions, which sets up the voltages you saw in the neuroscience lessons.` },
    ],
    learned: ['Phospholipids have a polar head and nonpolar tails and self-assemble into a bilayer in water.', 'Unsaturated (kinked) tails make a more fluid membrane.', 'Fat stores about 9 kcal per gram, sugar about 4.'],
    hints: ['Heads face the water.', 'Kinks stop tight packing.', 'Fat is 9, sugar is 4 kcal per gram.'],
    build(ctx) {
      const { h, ns } = ctx
      const svg = ns('svg', { viewBox: '0 0 460 200', class: 'gk-svg' }), g = ns('g'), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'lp-tag' }), out = h('pre', { class: 'gk-ed-out', 'data-testid': 'lp-out' })
      svg.append(g)
      const r = seeded(5), N = 16, L = Array.from({ length: N }, (_, i) => ({ x: 30 + r() * 400, y: 30 + r() * 140, tx: 30 + (i % 8) * 52 + 14 + (i < 8 ? 0 : 26), ty: i < 8 ? 68 : 132, up: i < 8, wob: r() * 6 }))
      let water = false, unsat = false, t = 0
      tick(ctx, 60, () => { t += .3
        L.forEach(l => { if (water) { l.x += (l.tx - l.x) * .12; l.y += (l.ty - l.y) * .12 } else { l.x += Math.sin(t + l.wob) * .8; l.y += Math.cos(t * 1.3 + l.wob) * .8 } })
        g.replaceChildren(); if (water) g.append(ns('rect', { x: 0, y: 0, width: 460, height: 60, fill: 'rgba(77,155,255,.18)' }), ns('rect', { x: 0, y: 142, width: 460, height: 58, fill: 'rgba(77,155,255,.18)' }), txt(ns, 8, 14, 'water'), txt(ns, 8, 194, 'water'))
        L.forEach(l => { const settled = water, dir = settled ? (l.up ? 1 : -1) : 0, k = unsat ? Math.sin(t) * 3 : 0
          g.append(ns('circle', { cx: l.x, cy: l.y, r: 8, fill: ROSE }), ns('polyline', { fill: 'none', stroke: GOLD, 'stroke-width': 2.2, points: `${l.x - 3},${l.y + 8 * dir} ${l.x - 3 + (unsat ? k : 0)},${l.y + 22 * dir} ${l.x - 3},${l.y + 38 * dir}` }), ns('polyline', { fill: 'none', stroke: GOLD, 'stroke-width': 2.2, points: `${l.x + 3},${l.y + 8 * dir} ${l.x + 3 + (unsat ? -k : 0)},${l.y + 22 * dir} ${l.x + 3},${l.y + 38 * dir}` })) })
        tag.textContent = `${water ? 'In water: a bilayer formed (heads out, tails in), about 5 nm thick' : 'Dry lipids drifting around'} | tails: ${unsat ? 'unsaturated, kinked, FLUID membrane' : 'saturated, straight, stiff membrane'}`; ctx.refresh() })
      const w = h('button', { class: 'gk-btn', 'data-testid': 'lp-water', onclick: () => { water = true; ctx.mark('water'); ctx.result('success', 'A membrane appears', 'The tails ran from the water and hid together. No instructions needed.') } }, 'Add water')
      const u = h('button', { class: 'gk-btn ghost', 'data-testid': 'lp-unsat', onclick: () => { unsat = !unsat; if (unsat) ctx.mark('kink') } }, 'Unsaturated tails')
      const seenF = {}; const fuel = (k, lab, kc) => h('button', { class: 'gk-btn ghost', 'data-testid': 'lp-' + k, onclick: () => { seenF[k] = kc; out.textContent = Object.entries(seenF).map(([a, v]) => `10 g of ${a}: ${v} kcal`).join('\n'); if (seenF.fat && seenF.sugar) ctx.mark('fuel') } }, lab)
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), h('div', { class: 'gk-row' }, w, u, fuel('fat', 'Burn 10 g of fat', 90), fuel('sugar', 'Burn 10 g of sugar', 40)), out), quizBox)
      ctx.quiz(quizBox, [{ q: 'In a cell membrane bilayer, which part of the phospholipid faces the water?', correct: 1, options: [{ text: 'The nonpolar tails', why: 'The tails hide inside, away from water.' }, { text: 'The polar heads', why: 'Yes. Heads are water-loving, tails hide in the middle.' }, { text: 'Both equally', why: 'The two ends have opposite preferences.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Polar loves water.') })
      ctx.result('idle', 'Dry lipids', 'Press Add water.')
    }
  })

  /* ENERGY */
  const EN = { atp: 5, glu: 3, work: 0 }
  M.push({
    id: 'energy', title: 'Run the cell\'s power plant', goal: 'ATP as energy currency, and glycolysis versus respiration.', teaches: 'ATP, hydrolysis releases about 30.5 kJ/mol, glycolysis nets 2 ATP, respiration about 30 ATP per glucose',
    job: 'Order up: a cell has a few ATP and some glucose. Spend ATP to do work, then burn glucose with and without oxygen and compare the payout.',
    intro: `Okay so ATP is the cell's energy currency, like cash. It is adenine plus ribose plus three phosphates. Breaking off the last phosphate (hydrolysis) releases about 30.5 kJ per mole, which powers muscles, pumps and building jobs. The cell only holds a few millimolar of ATP, so it recycles it in seconds by burning food. Glucose is the paycheck.`,
    concepts: ['atp-energy-currency', 'metabolism-respiration'],
    steps: [
      { id: 'spend', text: 'Spend 3 ATP to do some work', how: 'Press "Spend ATP" three times.' },
      { id: 'anaer', text: 'Burn glucose WITHOUT oxygen and count the ATP you get', how: 'Press "Burn glucose, no oxygen".' },
      { id: 'aer', text: 'Burn glucose WITH oxygen and compare', how: 'Press "Burn glucose with oxygen".' },
      { id: 'quiz', text: 'Answer the question', how: 'How much more ATP does oxygen give?' },
    ],
    tea: [
      { title: 'ATP, the rechargeable battery', text: `ATP is not a stored fuel, it is a fast-turnover currency. The cell spends ATP (making ADP plus a phosphate), then recharges ADP back into ATP with energy from food. Each ATP is recycled thousands of times a day, so you use roughly your body weight in ATP daily even though you hold only a few grams at any time.` },
      { title: 'Glycolysis: a small payout, no oxygen needed', text: `Glycolysis splits one glucose in the cytoplasm and nets 2 ATP. It needs no oxygen, which is why it is ancient and why muscles can sprint without enough air (making lactic acid). It is fast but stingy.` },
      { title: 'Respiration: the big payout', text: `With oxygen, the pieces go on to the citric acid cycle and the electron transport chain, where ATP synthase, a tiny rotary motor, makes about 30 ATP per glucose. That is 15 times more than glycolysis alone. In bacteria all of this happens at the cell membrane.` },
      { title: 'Why this matters for the bug', text: `Every gene you switch on, every protein you make, costs ATP. A burdened bacterium that makes too much protein runs short and slows down, which is the same idea as the dials lesson. Energy is the budget behind every circuit.` },
    ],
    learned: ['ATP hydrolysis releases about 30.5 kJ/mol and powers cell work.', 'Glycolysis nets 2 ATP without oxygen.', 'Respiration makes about 30 ATP per glucose, about 15 times more.'],
    hints: ['Spend ATP three times.', 'No oxygen gives 2.', 'Oxygen gives about 30.'],
    build(ctx) {
      const { h } = ctx
      Object.assign(EN, { atp: 5, glu: 6, work: 0 })
      const tag = h('span', { class: 'gk-tag hot', 'data-testid': 'en-tag' }), bar = h('div', { style: 'height:18px;background:#0a1410;border:1px solid var(--border);border-radius:8px;overflow:hidden' }, h('div', { 'data-testid': 'en-bar', style: 'height:100%;width:0;background:linear-gradient(90deg,#2ee6a6,#ffd166)' })), out = h('pre', { class: 'gk-ed-out', 'data-testid': 'en-out' })
      const draw = () => { tag.textContent = `ATP in the cell: ${EN.atp} | glucose left: ${EN.glu} | work done: ${EN.work}`; bar.firstChild.style.width = Math.min(100, EN.atp / 40 * 100) + '%'; ctx.refresh() }
      const spend = h('button', { class: 'gk-btn', 'data-testid': 'en-spend', onclick: () => { if (EN.atp < 1) { out.textContent = 'Out of ATP. The cell cannot work. Burn some glucose.'; ctx.mistake('en', 'No ATP means no work. Recharge it from glucose.', 'sass'); return } EN.atp--; EN.work++; out.textContent = 'ATP to ADP + phosphate: released about 30.5 kJ/mol, used for work.'; if (EN.work >= 3) ctx.mark('spend'); draw() } }, 'Spend ATP')
      const burn = (o2) => h('button', { class: 'gk-btn ghost', 'data-testid': 'en-' + (o2 ? 'aer' : 'anaer'), onclick: () => { if (EN.glu < 1) { out.textContent = 'No glucose left.'; return } EN.glu--; const gain = o2 ? 30 : 2; EN.atp += gain; out.textContent = `Glucose ${o2 ? 'WITH' : 'WITHOUT'} oxygen: +${gain} ATP`; ctx.mark(o2 ? 'aer' : 'anaer'); draw() } }, o2 ? 'Burn glucose with oxygen' : 'Burn glucose, no oxygen')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, tag, bar, h('div', { class: 'gk-row' }, spend, burn(false), burn(true)), out), quizBox)
      ctx.quiz(quizBox, [{ q: 'About how much more ATP does a glucose give with oxygen (respiration) than without (glycolysis alone)?', correct: 2, options: [{ text: 'Twice as much', why: 'Much more than that.' }, { text: '5 times as much', why: 'Still too small.' }, { text: 'About 15 times, 30 versus 2', why: 'Yes. Oxygen unlocks the big payout.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Compare 30 with 2.') })
      draw(); ctx.result('idle', '5 ATP, 6 glucose', 'Spend some ATP.')
    }
  })

  /* REPLICATE + RNA */
  M.push({
    id: 'replicate', title: 'Copy the strand', goal: 'DNA replication (semi-conservative) and how RNA differs from DNA.', teaches: 'Complementary pairing, helicase, semi-conservative replication, Okazaki fragments, RNA vs DNA',
    job: 'Order up: copy a DNA strand base by base, then sort six features into DNA or RNA.',
    intro: `Okay so before a cell divides it has to copy its DNA. Helicase unzips the double helix, and then each old strand acts as a template: for every base, the matching partner is added (A with T, C with G). Each new double helix keeps ONE old strand and gets one new strand, which is called semi-conservative. And RNA is DNA's single-stranded cousin with a few swaps.`,
    concepts: ['dna-replication', 'rna-vs-dna'],
    steps: [
      { id: 'copy', text: 'Copy the template strand by clicking the matching base for each position', how: 'A pairs with T, C pairs with G.' },
      { id: 'sort', text: 'Sort all six features into DNA or RNA', how: 'Pick DNA or RNA for each feature, then Check.' },
      { id: 'quiz', text: 'Answer the question', how: 'Semi-conservative means each new helix has one old strand.' },
    ],
    tea: [
      { title: 'Template and partner', text: `Each old strand tells the cell what to add: wherever it has A, put T; where it has C, put G. This pairing rule is why DNA copies so well, with about 1 mistake in a billion bases after proofreading and repair. Helicase unzips, polymerase builds, and in bacteria it runs about 1,000 bases per second, copying a whole chromosome in around 40 minutes.` },
      { title: 'Semi-conservative', text: `Each daughter helix is half old (kept template) and half new. Meselson and Stahl showed this in 1958 with heavy nitrogen. One strand is built smoothly (the leading strand), the other in short pieces called Okazaki fragments (the lagging strand), because polymerase only builds in one direction.` },
      { title: 'RNA vs DNA', text: `RNA has ribose (DNA has deoxyribose, missing one oxygen), uses uracil U in place of thymine T, and is usually single-stranded. That makes it shorter-lived, mRNA lasts only minutes in bacteria, which is great for a message. Types: mRNA carries the recipe, tRNA brings amino acids, rRNA builds ribosomes.` },
      { title: 'Why it matters for the bug', text: `Dividing cells copy their DNA, and the plasmid with your gene too, but plasmids are copied on their own schedule, which is why the next lessons are about counts per cell and what happens when the cell splits.` },
    ],
    learned: ['Replication copies each strand by pairing A with T and C with G.', 'Semi-conservative: each new helix keeps one old strand.', 'RNA has ribose and U, and is usually single-stranded.'],
    hints: ['A goes with T.', 'Helicase unzips the helix.', 'U replaces T in RNA.'],
    build(ctx) {
      const { h } = ctx
      const TP = 'ATGCCGTA'.split(''), PAIR = { A: 'T', T: 'A', C: 'G', G: 'C' }; let pos = 0
      const strand = h('div', { class: 'gk-row', 'data-testid': 'rp-strand', style: 'font-family:var(--mono)' }), newS = h('div', { class: 'gk-row', 'data-testid': 'rp-new', style: 'font-family:var(--mono)' })
      const draw = () => { strand.replaceChildren(...TP.map(b => h('span', { class: 'gk-tag', style: 'border-color:#4d9bff' }, b))); newS.replaceChildren(...TP.map((b, i) => h('span', { class: 'gk-tag', style: i < pos ? 'border-color:#ffd166;background:rgba(255,209,102,.2)' : 'opacity:.35' }, i < pos ? PAIR[b] : '?'))) }
      const baseBtn = b => h('button', { class: 'gk-btn ghost', 'data-testid': 'rp-b' + b, onclick: () => { if (pos >= TP.length) return; if (PAIR[TP[pos]] === b) { pos++; draw(); if (pos === TP.length) { ctx.mark('copy'); ctx.result('success', 'Strand copied', 'Every base found its partner. That is replication.') } } else ctx.mistake('rp', `${TP[pos]} pairs with ${PAIR[TP[pos]]}, not ${b}.`, 'sass') } }, b)
      const F = [['deoxyribose sugar', 'DNA'], ['ribose sugar', 'RNA'], ['thymine (T)', 'DNA'], ['uracil (U)', 'RNA'], ['usually double-stranded', 'DNA'], ['usually single-stranded', 'RNA']], pick = {}
      const msg = h('div', { class: 'gk-ed-msg', 'data-testid': 'rp-msg' })
      const rows = F.map(([f], i) => h('div', { class: 'gk-row' }, h('span', { style: 'flex:1;min-width:180px' }, f), sel2(h, 'rp-sel-' + i, [['DNA', 'DNA'], ['RNA', 'RNA']], v => { pick[i] = v })))
      const chk = h('button', { class: 'gk-btn', 'data-testid': 'rp-check', onclick: () => { const bad = F.filter((f, i) => pick[i] !== f[1]).length; if (bad) { msg.className = 'gk-ed-msg bad'; msg.textContent = `${bad} wrong or empty. Remember: RNA has U and ribose, DNA has T and deoxyribose.`; ctx.mistake('rp2', undefined, 'sass') } else { msg.className = 'gk-ed-msg good'; msg.textContent = 'All six sorted.'; ctx.mark('sort') } } }, 'Check')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, h('div', { class: 'gk-tag hot' }, 'Template strand'), strand, h('div', { class: 'gk-tag hot' }, 'New strand'), newS, h('div', { class: 'gk-row' }, ...['A', 'T', 'G', 'C'].map(baseBtn))), h('div', { class: 'gk-lab', style: 'margin-top:8px' }, ...rows, h('div', { class: 'gk-row' }, chk), msg), quizBox); draw()
      ctx.quiz(quizBox, [{ q: 'Semi-conservative replication means each new DNA helix contains...', correct: 1, options: [{ text: 'Two brand new strands', why: 'That would be fully non-conservative.' }, { text: 'One old strand and one new strand', why: 'Yes. Half old, half new.' }, { text: 'Two old strands', why: 'Then nothing new would be made.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Semi means half.') })
      ctx.result('idle', 'Template ready', 'Click the matching bases.')
    }
  })

  /* CRISPR */
  M.push({
    id: 'crispr', title: 'Guide the molecular scissors', goal: 'CRISPR-Cas9 cutting by a guide RNA, off-target risk, and recombinase flips as rewritable memory.', teaches: 'Guide RNA, PAM, off-target cuts, recombinase flipping DNA, memory in DNA',
    job: 'Order up: pick a guide RNA so Cas9 cuts exactly one place in a genome, then flip a DNA segment with a recombinase.',
    intro: `Okay so CRISPR-Cas9 is a pair of molecular scissors (Cas9) that follows a guide RNA, a short RNA sequence that matches the DNA spot you want to cut. Cas9 finds the DNA where the guide matches, next to a short tag called PAM, and cuts. Recombinases are a different tool: they flip or cut-and-paste a marked piece of DNA, which can store a bit as the segment's direction.`,
    concepts: ['recombinases-crispr'],
    steps: [
      { id: 'cut', text: 'Pick the guide that matches the target exactly and cut only there', how: 'Choose the 20-letter guide that is identical to the target.' },
      { id: 'off', text: 'Pick the SHORT guide and see it cut in the wrong places too', how: 'Choose the 8-letter guide.' },
      { id: 'flip', text: 'Add a recombinase to flip the marked DNA segment, then flip it back', how: 'Press the flip button twice. The arrow direction stores a bit.' },
      { id: 'quiz', text: 'Answer the question', how: 'What gives Cas9 its aim?' },
    ],
    tea: [
      { title: 'A guide gives the scissors aim', text: `Cas9 on its own cuts nothing in particular. The guide RNA matches about 20 letters of the target, and Cas9 only cuts where the guide pairs with the DNA right next to a PAM tag (for the common Cas9, NGG). Change the guide and you retarget the cut. That is why CRISPR rewrote genetics so fast.` },
      { title: 'Short guides cut everywhere', text: `A short guide matches by chance at many places in a long genome, so it cuts in several spots, the off-target problem. The 20-letter exact guide matched only the intended place. Real designs check the whole genome for near-matches, and newer versions are more picky.` },
      { title: 'Recombinases flip memory', text: `A recombinase recognizes two marker sites and flips or removes the DNA between them. In 2012 Bonnet and colleagues used this to build rewritable memory in bacteria: the segment's orientation is the stored bit. A flipped promoter, for example, switches a gene on or off permanently, without a constant input.` },
      { title: 'Permanent versus toggling', text: `DNA-based memory such as a recombinase flip or CRISPR recording is permanent and survives cell division, but changing it needs another enzyme. A toggle switch (our finale) holds its state in protein levels, which is easier to reverse but must be actively maintained. That is the key trade-off in the Acheron bit.` },
    ],
    learned: ['Guide RNA tells Cas9 where to cut.', 'Short or loose guides cause off-target cuts.', 'A recombinase can flip a DNA segment, storing a bit as its orientation.'],
    hints: ['Exact 20-letter match.', 'Short guides match many places.', 'Flip twice to return.'],
    build(ctx) {
      const { h, ns } = ctx
      const T = 'GATTACAGGCTAACTGCCAT', GUIDES = { perfect: T, short: 'GATTACAG', wrong: 'TTGGCCAATTGGCCAATTGG' }
      const out = h('pre', { class: 'gk-ed-out', 'data-testid': 'cr-out' }), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'cr-tag' }, `Target (before the PAM): ${T}  PAM: AGG`)
      const gbtn = (k, l) => h('button', { class: 'gk-btn ghost', 'data-testid': 'cr-g-' + k, onclick: () => { const g = GUIDES[k]
        if (k === 'perfect') { out.textContent = `Guide ${g}\nMatches the target exactly, next to the PAM.\nCas9 cuts: 1 site (the right one).`; ctx.mark('cut'); ctx.result('success', 'One clean cut', 'The long exact guide found only the intended spot.') }
        else if (k === 'short') { out.textContent = `Guide ${g} (only 8 letters)\nMatches the target AND 3 other places in the genome by chance.\nCas9 cuts: 4 sites. Off-target damage!`; ctx.mark('off'); ctx.mistake('cr', 'A short guide matches by chance at many places. Off-target cuts are the big CRISPR risk.', 'sass') }
        else out.textContent = `Guide ${g}\nNo match next to a PAM.\nCas9 cuts: nothing. The scissors stay shut.` } }, l)
      let dir = 1, flips = 0; const svg = ns('svg', { viewBox: '0 0 460 80', class: 'gk-svg', style: 'max-height:90px' }), seg = ns('g'); svg.append(seg)
      const drawSeg = () => { seg.replaceChildren(ns('line', { x1: 10, x2: 450, y1: 40, y2: 40, stroke: DIM, 'stroke-width': 4 }), ns('rect', { x: 150, y: 24, width: 160, height: 32, rx: 6, fill: 'rgba(46,230,166,.2)', stroke: GREEN }), ns('polygon', { points: dir > 0 ? '170,32 290,40 170,48' : '290,32 170,40 290,48', fill: GOLD }), txt(ns, 150, 18, 'recombinase sites mark the segment'), txt(ns, 10, 74, `Bit stored in orientation: ${dir > 0 ? '0 (forward)' : '1 (flipped)'}`)) }
      const flip = h('button', { class: 'gk-btn', 'data-testid': 'cr-flip', onclick: () => { dir = -dir; flips++; drawSeg(); if (flips >= 2) ctx.mark('flip') } }, 'Add recombinase (flip)')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, tag, h('div', { class: 'gk-row' }, gbtn('perfect', 'Guide: the exact 20 letters'), gbtn('short', 'Guide: short 8 letters'), gbtn('wrong', 'Guide: a different sequence')), out), h('div', { class: 'gk-lab', style: 'margin-top:8px' }, svg, h('div', { class: 'gk-row' }, flip)), quizBox); drawSeg()
      ctx.quiz(quizBox, [{ q: 'What tells Cas9 where to cut?', correct: 0, options: [{ text: 'The guide RNA that matches the target DNA', why: 'Yes. Change the guide and you change the target.' }, { text: 'The temperature', why: 'Temperature does not aim anything.' }, { text: 'Random chance only', why: 'The guide makes it specific.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'What does the guide match?') })
      ctx.result('idle', 'Pick a guide', 'Choose the exact guide first.')
    }
  })

  /* MARBLES */
  const MB = { n: 100, hist: Array(41).fill(0), runs: 0 }
  M.push({
    id: 'marbles', title: 'Split the marbles at division', goal: 'How plasmid copies are shared when a cell divides, and how a bottleneck regrows.', teaches: 'Binomial split, spread of about sqrt(N)/2, bottleneck survivors, regrowth in doublings',
    job: 'Order up: a cell holds N plasmid copies and divides in two. Each copy picks a daughter at random. See how uneven it gets, then let two survivors regrow a population.',
    intro: `Okay so when a bacterium divides, its plasmid copies are shared out by chance, like tossing marbles into two cups. With 100 copies you expect 50 each, but not exactly 50. The wobble is about the square root of N divided by two, so 100 copies gives 50 plus or minus 5. This matters for Acheron: if daughters get unequal bits, memory can be lost. Simulation only, real counts are still unknown.`,
    concepts: ['partitioning-at-division', 'bottleneck-regrowth'],
    steps: [
      { id: 'one', text: 'Divide one cell with 100 copies and see the split', how: 'Press "Divide once".' },
      { id: 'hist', text: 'Run 200 divisions and look at the spread (it should be about 5)', how: 'Press "Run 200 divisions".' },
      { id: 'bottle', text: 'Run a bottleneck: only 2 of 100 cells survive, and see how many doublings it takes to regrow to 100', how: 'Press "Bottleneck and regrow".' },
      { id: 'quiz', text: 'Answer the question', how: 'More copies means a smaller relative wobble.' },
    ],
    tea: [
      { title: 'A binomial split', text: `Each of the N copies independently ends up in daughter A or B with a 50 percent chance. That is a binomial split. The average is N/2 and the typical wobble (standard deviation) is the square root of N divided by two: for 100 copies it is 5. Most divisions land between 45 and 55, but some are 40 versus 60.` },
      { title: 'Bigger N, smaller relative error', text: `The wobble is sqrt(N)/2, which grows slower than N. With 1,000 copies the spread is about 16, only 3 percent of 500, compared with 10 percent at N = 100. So more copies make sharing fairer. With only 2 copies one daughter often gets none.` },
      { title: 'Bottleneck and regrowth', text: `If only 2 of 100 cells survive (a harsh event), the population can regrow, because 2 cells doubling take log2(100/2), about 5.6 doublings to return to 100. But it works only if the survivors still carry the correct memory. In the simulation 98 to 100 percent were correct, but that is a simulation, not lab data.` },
      { title: 'Why it is the weak spot', text: `Memory in a bug has to survive division noise, so designs use plenty of copies or a switch that rebuilds itself (feedback), which you built in the feedback lesson. Real plasmid counts per cell are not known precisely, so honest labs measure them.` },
    ],
    learned: ['Copies split binomially with a spread of about sqrt(N)/2.', 'Larger N means a smaller relative error.', 'A 2% survivor bottleneck regrows in about 5.6 doublings, if survivors are correct.'],
    hints: ['100 copies: 50 plus or minus 5.', 'Press run 200 divisions.', 'log2(50) is about 5.6.'],
    build(ctx) {
      const { h, ns } = ctx
      Object.assign(MB, { n: 100, hist: Array(41).fill(0), runs: 0 })
      const svg = ns('svg', { viewBox: '0 0 460 170', class: 'gk-svg' }), g = ns('g'), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'mb-tag' }), out = h('pre', { class: 'gk-ed-out', 'data-testid': 'mb-out' }); svg.append(g)
      const r = seeded(77); const split = n => { let a = 0; for (let i = 0; i < n; i++) if (r() < .5) a++; return a }
      const draw = () => { g.replaceChildren(txt(ns, 6, 12, 'how many copies daughter A got (left to right: fewer to more)')); const mx = Math.max(5, ...MB.hist); MB.hist.forEach((v, i) => g.append(ns('rect', { x: 10 + i * 10.8, y: 150 - v / mx * 120, width: 9, height: v / mx * 120, fill: GREEN, opacity: .8 }))); g.append(ns('line', { x1: 230, x2: 230, y1: 20, y2: 150, stroke: GOLD, 'stroke-dasharray': '3 3' }))
        const tot = MB.hist.reduce((a, b) => a + b, 0); tag.textContent = `${MB.n} copies | divisions run: ${MB.runs} | expected spread sqrt(N)/2 = ${(Math.sqrt(MB.n) / 2).toFixed(1)}`; ctx.refresh() }
      const bin = a => Math.max(0, Math.min(40, Math.round((a - MB.n / 2) / (Math.sqrt(MB.n) / 2) * 4 + 20)))
      const once = h('button', { class: 'gk-btn ghost', 'data-testid': 'mb-one', onclick: () => { const a = split(MB.n); MB.hist[bin(a)]++; MB.runs++; out.textContent = `Daughter A got ${a}, daughter B got ${MB.n - a}.`; ctx.mark('one'); draw() } }, 'Divide once')
      const many = h('button', { class: 'gk-btn', 'data-testid': 'mb-many', onclick: () => { const vals = []; for (let i = 0; i < 200; i++) { const a = split(MB.n); vals.push(a); MB.hist[bin(a)]++; MB.runs++ } const mean = vals.reduce((a, b) => a + b, 0) / vals.length, sd = Math.sqrt(vals.reduce((a, b) => a + (b - mean) ** 2, 0) / vals.length); out.textContent = `200 divisions: mean ${mean.toFixed(1)} copies, spread (std dev) ${sd.toFixed(1)}. Theory: ${(Math.sqrt(MB.n) / 2).toFixed(1)}.`; if (MB.n === 100) ctx.mark('hist'); draw() } }, 'Run 200 divisions')
      const bot = h('button', { class: 'gk-btn ghost', 'data-testid': 'mb-bottle', onclick: () => { const d = Math.log2(100 / 2); out.textContent = `Bottleneck: 2 of 100 cells survive.\nRegrowth to 100 cells: log2(100 / 2) = ${d.toFixed(1)} doublings.\nOnly works if the survivors still carry the right memory (simulation: 98 to 100% did).`; ctx.mark('bottle') } }, 'Bottleneck and regrow')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), h('div', { class: 'gk-row' }, h('div', { style: 'flex:1;min-width:200px' }, h('div', { class: 'gk-tag' }, 'Plasmid copies per cell (N)'), slider(h, 'mb-n', 10, 1000, 10, MB.n, v => { MB.n = v; MB.hist.fill(0); MB.runs = 0; draw() })), once, many, bot), out), quizBox)
      ctx.quiz(quizBox, [{ q: 'A cell has 100 plasmid copies and divides. About how uneven is the split, typically?', correct: 1, options: [{ text: 'Exactly 50 and 50 every time', why: 'Random sharing wobbles.' }, { text: 'About 50 plus or minus 5', why: 'Yes. sqrt(100) / 2 = 5.' }, { text: 'About 50 plus or minus 50', why: 'Far too wild for a binomial split.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'sqrt(N) / 2.') })
      draw(); ctx.result('idle', '100 copies', 'Press Divide once.')
    }
  })

  /* REDUNDANCY */
  const RD = { p: .0006, copies: 1, rewrite: 0, res: null }
  M.push({
    id: 'redundancy', title: 'Keep the bits alive', goal: 'Spare copies, majority vote and rewriting to keep 8 stored bits safe from random flips.', teaches: 'Redundancy, majority vote, refresh (rewrite), random errors vs systematic crosstalk',
    job: 'Order up: 8 bits sit in cells and each copy can randomly flip. Add spare copies and rewrite every few hours, and find out how long the memory lives in the simulation.',
    intro: `Okay so one stored bit can be flipped by noise. Real memory fights back in three ways: keep several copies and take a majority vote, rewrite (refresh) the bits regularly so errors never pile up, and avoid crosstalk, where one switch leaks into another. Below, 8 bits live for up to 60 days. Tune the copies and the rewrite period and press Run. Simulation numbers, not lab data.`,
    concepts: ['redundancy-crosstalk'],
    steps: [
      { id: 'bad', text: 'Run with 1 copy and no rewriting', how: 'Set copies to 1, rewrite to Never, press Run. It dies in days.' },
      { id: 'copies', text: 'Use 5 copies with majority vote and no rewriting, and run', how: 'Copies 5, rewrite Never, Run.' },
      { id: 'rewrite', text: 'Rewrite every few hours (6 h or less) with 5 copies and survive the full 60 days', how: 'Set rewrite to 6 hours, copies 5, Run.' },
      { id: 'quiz', text: 'Answer the question', how: 'Majority vote only fixes random errors.' },
    ],
    tea: [
      { title: 'Alone, a bit dies fast', text: `With one copy and 8 bits, any single flip ruins the memory. In this simulation the median lifetime was only about a week, and it gets worse with more bits, because you need every one right. More bits means more ways to fail.` },
      { title: 'Spare copies and majority vote', text: `With 5 copies per bit and a majority vote, a bit is only lost if 3 or more copies flip, which takes far longer. The memory lasted a few weeks. Errors still pile up slowly because nothing repairs the flipped copies, so eventually the vote fails.` },
      { title: 'Refresh, the real winner', text: `If every few hours the system rewrites all copies to the majority value, flipped copies are repaired before a second and third flip pile on. To lose a bit now you need 3 flips inside one short window, which almost never happens: the memory survived the full 60 days. This is exactly how computer memory (DRAM) and many biological systems stay accurate.` },
      { title: 'Limits to be honest about', text: `Majority vote only handles random, independent errors. A systematic problem, like 1 percent crosstalk leaking from a neighbor, hits all copies the same way and the vote fails. Real cells also grow, divide and burden each other, so these are idealized numbers. Always test the real thing.` },
    ],
    learned: ['More copies plus a majority vote makes random errors rare.', 'Rewriting regularly stops errors from accumulating.', 'Majority vote cannot fix systematic crosstalk.'],
    hints: ['5 copies beats 1.', 'Refresh every 6 hours.', 'Crosstalk hits all copies equally.'],
    build(ctx) {
      const { h } = ctx
      Object.assign(RD, { p: .0006, copies: 1, rewrite: 0, res: null })
      const tag = h('span', { class: 'gk-tag hot', 'data-testid': 'rd-tag' }), out = h('pre', { class: 'gk-ed-out', 'data-testid': 'rd-out' })
      const info = () => { tag.textContent = `8 bits | ${RD.copies} copy/copies per bit | rewrite: ${RD.rewrite ? 'every ' + RD.rewrite + ' h' : 'never'} | flip chance per copy per hour: ${(RD.p * 100).toFixed(2)}%`; ctx.refresh() }
      const run = h('button', { class: 'gk-btn', 'data-testid': 'rd-run', onclick: () => {
        const r = seeded(500 + RD.copies * 7 + RD.rewrite), HRS = 1440, TR = 30, life = []
        for (let t = 0; t < TR; t++) { const bits = Array.from({ length: 8 }, () => Array(RD.copies).fill(0)); let died = HRS
          for (let hh = 1; hh <= HRS && died === HRS; hh++) { for (const b of bits) for (let c = 0; c < b.length; c++) if (r() < RD.p) b[c] ^= 1
            const bad = b => b.reduce((a, x) => a + x, 0) * 2 > b.length
            if (bits.some(bad)) { died = hh; break }
            if (RD.rewrite && hh % RD.rewrite === 0) for (const b of bits) { const maj = b.reduce((a, x) => a + x, 0) * 2 > b.length ? 1 : 0; b.fill(maj) } }
          life.push(died) }
        life.sort((a, b) => a - b); const med = life[Math.floor(TR / 2)], days = med / 24
        out.textContent = `Median lifetime over ${TR} simulated runs: ${med >= HRS ? 'more than 60 days (survived the whole run)' : days.toFixed(1) + ' days'}`
        if (RD.copies === 1 && !RD.rewrite) ctx.mark('bad'); if (RD.copies >= 5 && !RD.rewrite) ctx.mark('copies'); if (RD.copies >= 5 && RD.rewrite && RD.rewrite <= 6 && med >= HRS) { ctx.mark('rewrite'); ctx.result('success', 'The memory lives', 'Spare copies plus regular rewriting kept all 8 bits for 60 days in the simulation.') } } }, 'Run')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, tag, h('div', { class: 'gk-row' }, h('div', { style: 'flex:1;min-width:170px' }, h('div', { class: 'gk-tag' }, 'Copies per bit'), slider(h, 'rd-c', 1, 9, 2, RD.copies, v => { RD.copies = v; info() })), h('div', { style: 'flex:1;min-width:170px' }, h('div', { class: 'gk-tag' }, 'Rewrite every (hours, 0 = never)'), slider(h, 'rd-r', 0, 24, 6, RD.rewrite, v => { RD.rewrite = v; info() })), run), out), quizBox); info()
      ctx.quiz(quizBox, [{ q: 'Why can a majority vote NOT fix a systematic problem like crosstalk?', correct: 0, options: [{ text: 'All copies are wrong in the same way, so the majority is wrong too', why: 'Yes. Voting only fixes independent random errors.' }, { text: 'Voting needs too much energy', why: 'The issue is correlation.' }, { text: 'More copies always make it worse', why: 'They help for random errors.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Think about errors that hit every copy together.') })
      ctx.result('idle', 'One fragile copy', 'Press Run.')
    }
  })

  return M
})()
