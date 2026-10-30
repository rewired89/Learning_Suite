/* BIT IN A BUG: the general-basics missions (chemistry + biology), same gossip voice, no em dashes. */
const BIO_MORE = (() => {
  const M = []
  const seg = (h, opts, pick, on) => { const wrap = h('div', { class: 'gk-seg' }); const btns = opts.map(o => h('button', { class: o === on ? 'on' : '', onclick: () => { btns.forEach(b => b.classList.remove('on')); btns[opts.indexOf(o)].classList.add('on'); pick(o) } }, o)); wrap.append(...btns); return wrap }

  /* PERIODIC TABLE */
  const ELS = [
    ['H', 'Hydrogen', 1, 1, 1, 'nonmetal'], ['He', 'Helium', 2, 18, 1, 'noble'],
    ['Li', 'Lithium', 3, 1, 2, 'metal'], ['Be', 'Beryllium', 4, 2, 2, 'metal'], ['B', 'Boron', 5, 13, 2, 'metalloid'], ['C', 'Carbon', 6, 14, 2, 'nonmetal'], ['N', 'Nitrogen', 7, 15, 2, 'nonmetal'], ['O', 'Oxygen', 8, 16, 2, 'nonmetal'], ['F', 'Fluorine', 9, 17, 2, 'nonmetal'], ['Ne', 'Neon', 10, 18, 2, 'noble'],
    ['Na', 'Sodium', 11, 1, 3, 'metal'], ['Mg', 'Magnesium', 12, 2, 3, 'metal'], ['Al', 'Aluminum', 13, 13, 3, 'metal'], ['Si', 'Silicon', 14, 14, 3, 'metalloid'], ['P', 'Phosphorus', 15, 15, 3, 'nonmetal'], ['S', 'Sulfur', 16, 16, 3, 'nonmetal'], ['Cl', 'Chlorine', 17, 17, 3, 'nonmetal'], ['Ar', 'Argon', 18, 18, 3, 'noble'],
  ]
  const valence = e => (e[3] === 1 ? 1 : e[3] === 18 ? (e[2] === 2 || e[0] === 'He' ? 2 : 8) : e[3] - 10)
  M.push({
    id: 'periodic', title: 'Read the periodic table', goal: 'Find your way around the first 18 elements.', teaches: 'Periodic table, groups, metals, noble gases, CHON',
    job: 'Order up: answer four quick questions by clicking the right elements, then try a forbidden bond.',
    intro: 'The periodic table looks scary but it is just a seating chart. Elements in the same column act like family.',
    concepts: ['periodic-table', 'atoms-and-elements', 'electron-shells'],
    steps: [
      { id: 'q1', text: 'Click the lightest element in the universe', how: 'It has just 1 proton, the top left corner.' },
      { id: 'q2', text: 'Click the noble gas in the second row (it never reacts)', how: 'Noble gases are the far right column. Second row means the one after fluorine.' },
      { id: 'q3', text: 'Click the four elements life is mostly made of: C, H, O, N', how: 'Carbon, hydrogen, oxygen and nitrogen. Click all four, in any order.' },
      { id: 'q4', text: 'Click the element in the same column as oxygen', how: 'Go straight down from oxygen. Same column means same family.' },
      { id: 'bond', text: 'Break it: try to bond sodium (Na) with neon (Ne)', how: 'In the bond lab below, pick Na then Ne and press Try to bond. Watch what the noble gas does.' },
    ],
    tea: [
      { title: 'It is a seating chart', text: 'The periodic table lines elements up by number of protons, left to right, top to bottom. Hydrogen is 1, helium is 2, and so on. That number is the ID card you met in mission 1.' },
      { title: 'Same column, same family', text: 'You found sulfur under oxygen because columns share the same number of outer electrons, so the atoms behave alike. Chemistry is mostly about outer electrons, and the table shows them at a glance.' },
      { title: 'Noble gases refuse everything', text: 'Helium, neon and argon already have full outer shells, so they are calm and never bond. That is why neon said no to sodium. Everybody else is chasing what they have: a full shell. Life itself is mostly CHON: carbon, hydrogen, oxygen and nitrogen.' },
    ],
    learned: ['Elements are ordered by number of protons.', 'Elements in the same column act alike because they have the same outer electrons.', 'Noble gases have full shells and refuse to bond.'],
    hints: ['Hydrogen is atomic number 1.', 'Noble gases are the last column: He, Ne, Ar.', 'Oxygen sits above sulfur.'],
    build(ctx) {
      const { h } = ctx
      const info = h('div', { class: 'gk-result' }), grid = h('div', { style: 'display:grid;grid-template-columns:repeat(18,minmax(30px,1fr));gap:4px;min-width:640px' })
      const color = { metal: '#e6ff3c', nonmetal: '#39ff6a', noble: '#5ec8ff', metalloid: '#c58bff' }
      const life = new Set(), seq = ['H', 'Ne', 'life', 'S']
      let q = 0, pickA = null, pickB = null
      const labels = ['Q1: click the lightest element', 'Q2: click the noble gas in row 2', 'Q3: click C, H, O and N', 'Q4: click the element in oxygen\'s column', 'Done! Now the bond lab']
      const qEl = h('div', { class: 'gk-tag hot', 'data-testid': 'qlabel' }, labels[0])
      const showInfo = e => ctx.result('idle', `${e[1]} (${e[0]}), atomic number ${e[2]}`, `${valence(e)} outer electron${valence(e) > 1 ? 's' : ''}, ${e[5]}. Column ${e[3]}, row ${e[4]}.`)
      const cells = ELS.map(e => h('button', { class: 'gk-base', style: `grid-column:${e[3]};grid-row:${e[4]};height:44px;min-width:0;font-size:12px;border-color:${color[e[5]]}55;color:${color[e[5]]}`, 'data-testid': 'el-' + e[0], title: e[1], onclick: () => click(e) }, h('div', { style: 'font-size:9px;opacity:.7' }, e[2]), e[0]))
      grid.append(...cells)
      function click(e) {
        showInfo(e)
        if (q >= 4) { if (pickA === null || pickB !== null) { pickA = e; pickB = null } else pickB = e; bondTxt.textContent = `Bond lab: ${pickA ? pickA[0] : '?'} + ${pickB ? pickB[0] : '?'}`; return }
        const want = seq[q]
        if (want === 'life') {
          if (['C', 'H', 'O', 'N'].includes(e[0])) { life.add(e[0]); if (life.size === 4) { ctx.mark('q3'); next('Yes! CHON is most of every living thing.') } }
          else ctx.mistake('life-' + e[0], `${e[1]} is important, but it is not one of the big four. Life is mostly CHON: carbon, hydrogen, oxygen, nitrogen.`)
        } else if (e[0] === want || (q === 3 && e[0] === 'S')) { ctx.mark('q' + (q + 1)); next(q === 0 ? 'Hydrogen: 1 proton, the lightest of all.' : q === 1 ? 'Neon: full outer shell, so it never reacts.' : 'Sulfur sits right under oxygen: same outer electrons, same family.') }
        else ctx.mistake('q' + (q + 1) + '-' + e[0], `${e[1]} is not it. ${q === 0 ? 'Lightest means fewest protons: look for atomic number 1.' : q === 1 ? 'Noble gases live in the far right column, and row 2 is the one with atomic number 10.' : 'Look straight down from oxygen (column 16).'}`)
      }
      function next(msg) { q++; qEl.textContent = labels[q]; ctx.result('success', 'Correct!', msg); if (q === 4) bondLab.style.display = '' }
      const bondTxt = h('span', { class: 'gk-tag' }, 'Bond lab: ? + ?')
      const bondLab = h('div', { class: 'gk-row', style: 'display:none' }, bondTxt, h('button', { class: 'gk-btn', 'data-testid': 'try-bond', onclick: () => {
        if (!pickA || !pickB) { ctx.result('idle', 'Pick two elements', 'Click two elements in the table, then press Try to bond.'); return }
        const [a, b] = [pickA, pickB]
        if (a[5] === 'noble' || b[5] === 'noble') { const nb = a[5] === 'noble' ? a : b; ctx.result('fault', `${nb[1]} refuses!`, `${nb[1]} already has a full outer shell. It has no reason to share, steal or give electrons.`); if (a[0] + b[0] === 'NaNe' || a[0] + b[0] === 'NeNa') ctx.mark('bond'); ctx.mistake('noble', `${nb[1]} said no. Noble gases have full outer shells and are completely snobby about bonding. Plot twist: that is why they are called noble.`) }
        else if ((a[5] === 'metal') !== (b[5] === 'metal')) ctx.result('success', `${a[0]} + ${b[0]}: an ionic bond`, 'A metal hands electrons to a nonmetal. That is how salt forms, and you will build some soon.')
        else if (a[5] !== 'metal' && b[5] !== 'metal') ctx.result('success', `${a[0]} + ${b[0]}: a covalent bond`, 'Two nonmetals share electrons. That is how water and almost all of life are built.')
        else ctx.result('success', `${a[0]} + ${b[0]}: a metallic bond`, 'Metals pool their electrons into a shared sea.')
      } }, 'Try to bond'))
      ctx.el.append(h('div', { class: 'gk-lab', style: 'overflow-x:auto' }, qEl, h('div', { style: 'margin:8px 0' }, grid), bondLab, h('div', { class: 'gk-row' }, ...Object.entries(color).map(([k, c]) => h('span', { class: 'gk-tag', style: `color:${c};border-color:${c}66` }, k)))))
      ctx.result('idle', 'Click any element to peek at it', 'Then answer Q1 above.')
    }
  })

  /* IONIC */
  M.push({
    id: 'ionic', title: 'Make table salt', goal: 'Steal an electron, make two ions, and watch salt dissolve.', teaches: 'Ionic bonds, ions, charge, dissolving',
    job: 'Order up: sodium chloride, plain table salt. Give sodium\'s lonely outer electron to chlorine and see what happens.',
    intro: 'Last time atoms shared. Some atoms just straight up steal. This is how salt is made.',
    concepts: ['ions-and-charge', 'chemical-bonds', 'electronegativity-polarity'],
    steps: [
      { id: 'transfer', text: 'Give sodium\'s outer electron to chlorine', how: 'Press "Transfer the electron". Watch both atoms change.' },
      { id: 'stick', text: 'Let the opposite charges stick together', how: 'Press "Stick them together". Plus attracts minus.' },
      { id: 'dissolve', text: 'Dissolve the salt in water', how: 'Press "Add water" and watch the ions split apart.' },
      { id: 'second', text: 'Break it: try to take a second electron from sodium', how: 'After the transfer, press "Take a 2nd electron". Read why sodium says no.' },
    ],
    tea: [
      { title: 'Sodium is desperate to give, chlorine is desperate to take', text: 'Sodium has 1 lonely outer electron. Chlorine has 7 and needs just one more to fill its shell. So sodium hands its extra over and both are happy. You did that with one click.' },
      { title: 'Ions: charged atoms', text: 'After the swap sodium has one proton more than electrons, so it is Na⁺. Chlorine has one electron more than protons, so it is Cl⁻. Opposite charges attract like magnets, and that pull is an ionic bond. Salt is billions of them stacked in a crystal.' },
      { title: 'Why water splits salt, and why sodium refused', text: 'Water molecules are slightly charged on each end, so they tug the ions apart. Free ions can carry electricity, that is why salt water conducts and why your nerves work. And sodium refused a second electron because that one sits in a full inner shell, which takes a huge amount of energy to pull out.' },
    ],
    learned: ['An ionic bond is a transfer of electrons that makes opposite ions stick together.', 'Metals tend to give electrons, nonmetals tend to take them.', 'Dissolved ions carry electricity, which is how nerves and salt water work.'],
    hints: ['Press the buttons in the order they appear.', 'The 2nd-electron button only works after the transfer.', 'Sodium\'s second electron is deep in a full shell, so it refuses.'],
    build(ctx) {
      const { h, ns } = ctx
      let transferred = false, stuck = false, dissolved = false
      const svg = ns('svg', { viewBox: '0 0 460 220', class: 'gk-svg' }), tags = h('div', { class: 'gk-row' })
      const draw = () => {
        svg.replaceChildren()
        const atom = (cx, name, outer, charge, col) => {
          svg.append(ns('circle', { cx, cy: 100, r: 62, fill: 'none', stroke: '#2a3b30', 'stroke-dasharray': '3 4' }), ns('circle', { cx, cy: 100, r: 28, fill: '#1c3a2a', stroke: col, 'stroke-width': 2 }))
          const t = ns('text', { x: cx, y: 106, 'text-anchor': 'middle', fill: col, 'font-size': 16, 'font-weight': 700 }); t.textContent = name + (charge ? (charge > 0 ? '⁺' : '⁻') : ''); svg.append(t)
          for (let i = 0; i < outer; i++) { const a = (i / 8) * Math.PI * 2 - 1.2; svg.append(ns('circle', { cx: cx + Math.cos(a) * 62, cy: 100 + Math.sin(a) * 62, r: 6, fill: '#5ec8ff' })) }
        }
        const gap = stuck ? 70 : 190
        const x1 = 230 - gap / 2 - (stuck ? 0 : 0), x2 = 230 + gap / 2
        atom(stuck ? 185 : 105, 'Na', transferred ? 0 : 1, transferred ? 1 : 0, '#e6ff3c'); atom(stuck ? 275 : 355, 'Cl', transferred ? 8 : 7, transferred ? -1 : 0, '#39ff6a')
        if (dissolved) { svg.append(ns('rect', { x: 0, y: 170, width: 460, height: 50, fill: '#1b3a58', opacity: .5 })); const w = ns('text', { x: 230, y: 202, 'text-anchor': 'middle', fill: '#5ec8ff', 'font-size': 13 }); w.textContent = '💧 water 💧 ions floating free 💧 water 💧'; svg.append(w) }
        tags.replaceChildren(h('span', { class: 'gk-tag' }, `Na outer electrons: ${transferred ? 0 : 1}`), h('span', { class: 'gk-tag' }, `Cl outer electrons: ${transferred ? 8 : 7}`), transferred ? h('span', { class: 'gk-tag hot' }, 'Na⁺ and Cl⁻ are ions') : null, dissolved ? h('span', { class: 'gk-tag hot' }, '💡 salt water conducts electricity') : null)
      }
      const btn = (label, id, fn) => h('button', { class: 'gk-btn' + (id === 'second' ? ' ghost' : ''), 'data-testid': id, onclick: fn }, label)
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, tags, h('div', { class: 'gk-row' },
        btn('Transfer the electron', 'transfer', () => { if (transferred) return; transferred = true; ctx.mark('transfer'); ctx.result('success', 'Electron transferred', 'Sodium is now Na⁺ (one electron short) and chlorine is Cl⁻ (one extra). Both have full shells.'); draw() }),
        btn('Stick them together', 'stick', () => { if (!transferred) { ctx.mistake('stick-early', 'Hold on, nothing is charged yet. Transfer the electron first, then the opposite charges can attract.'); return } stuck = true; ctx.mark('stick'); ctx.result('success', 'Ionic bond!', 'Plus pulls minus. That attraction IS the bond. Table salt is a crystal of these pairs.'); draw() }),
        btn('Add water', 'dissolve', () => { if (!stuck) { ctx.mistake('dissolve-early', 'There is no salt yet. Stick the ions together first, then dissolve it.'); return } dissolved = true; stuck = false; ctx.mark('dissolve'); ctx.result('success', 'Salt dissolved', 'Water tugged the ions apart. Free ions carry electricity, so now the water conducts.'); draw() }),
        btn('Take a 2nd electron', 'second', () => { if (!transferred) { ctx.mistake('second-early', 'Sodium still has its 1 outer electron. Do the transfer first, then try to take another.'); return } ctx.mark('second'); ctx.result('fault', 'Sodium says no', 'The next electron sits in a full inner shell, very close to the nucleus. It would take a huge amount of energy, so ionic bonds stop at Na⁺.'); ctx.mistake('second', 'Denied! Sodium happily loses 1 electron but the second is locked in a full inner shell. That is why sodium is always +1.') }))))
      draw()
    }
  })

  /* BALANCE */
  M.push({
    id: 'balance', title: 'Balance the reaction', goal: 'Make atoms add up on both sides of a chemical equation.', teaches: 'Reactants, products, coefficients, conservation of atoms',
    job: 'Order up: balance three reactions. Atoms cannot appear or vanish, so both sides must match.',
    intro: 'Chemistry has one unbreakable rule: atoms are never created or destroyed. Let me show you the bookkeeping.',
    concepts: ['molecules-and-formulas', 'the-mole', 'reaction-rates-catalysts'],
    steps: [
      { id: 'water', text: 'Balance: H₂ + O₂ → H₂O', how: 'Use the number boxes. Make the H and O counts equal on both sides. Hint: water needs 2.' },
      { id: 'ammonia', text: 'Balance: N₂ + H₂ → NH₃', how: 'Nitrogen first, then hydrogen. You need 2 NH₃ to use both nitrogens.' },
      { id: 'methane', text: 'Balance: CH₄ + O₂ → CO₂ + H₂O', how: 'This is burning natural gas. Balance C, then H, then O last.' },
      { id: 'subscript', text: 'Break it: cheat by changing a subscript', how: 'Press the red "Cheat" button on the water reaction and read what happens.' },
    ],
    tea: [
      { title: 'Atoms are conserved', text: 'In a reaction atoms just rearrange partners, they are never created or destroyed. So the count of each atom has to be the same before and after. Balancing is just counting.' },
      { title: 'Change the coefficient, never the subscript', text: 'The big number in front (the coefficient) says how many molecules. The little number (subscript) is part of the molecule\'s identity. You tried to cheat: changing H₂O to H₂O₂ makes a totally different substance, hydrogen peroxide, which is bleach for your hair, not water.' },
      { title: 'Why you care', text: 'Your cells run balanced reactions all day. Burning sugar for energy is C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O, the same bookkeeping on a bigger scale. When you breathe out CO₂, those carbon atoms were in your last meal.' },
    ],
    learned: ['Atoms are conserved in every reaction.', 'Balance with coefficients, never by changing subscripts.', 'Count each element on both sides, one at a time.'],
    hints: ['Count each element on each side. If they differ, change a coefficient.', 'Fix the atom that appears in only one molecule on each side first.', 'Smallest whole numbers win. Water is 2, 1, 2.'],
    build(ctx) {
      const { h } = ctx
      const EQ = [
        { id: 'water', L: [['H₂', { H: 2 }], ['O₂', { O: 2 }]], R: [['H₂O', { H: 2, O: 1 }]] },
        { id: 'ammonia', L: [['N₂', { N: 2 }], ['H₂', { H: 2 }]], R: [['NH₃', { N: 1, H: 3 }]] },
        { id: 'methane', L: [['CH₄', { C: 1, H: 4 }], ['O₂', { O: 2 }]], R: [['CO₂', { C: 1, O: 2 }], ['H₂O', { H: 2, O: 1 }]] },
      ]
      const co = EQ.map(e => [...e.L, ...e.R].map(() => 1)), views = []
      const gcd = (a, b) => (b ? gcd(b, a % b) : a)
      EQ.forEach((eq, ei) => {
        const parts = [...eq.L, ...eq.R], box = h('div', { class: 'gk-lab', style: 'margin-bottom:10px' }), counts = h('div', { class: 'gk-row' }), eqRow = h('div', { class: 'gk-row' })
        const draw = () => {
          eqRow.replaceChildren(...parts.map((p, i) => [i === eq.L.length ? h('span', { class: 'gk-big' }, '→') : i ? h('span', { class: 'gk-big' }, '+') : null, h('div', { class: 'gk-counter' }, h('button', { 'data-testid': `${eq.id}-m${i}`, onclick: () => { if (co[ei][i] > 1) { co[ei][i]--; upd() } } }, '−'), h('b', {}, co[ei][i]), h('button', { 'data-testid': `${eq.id}-p${i}`, onclick: () => { if (co[ei][i] < 8) { co[ei][i]++; upd() } } }, '+'), h('span', { class: 'gk-big', style: 'font-size:20px' }, p[0]))]).flat())
          const els = [...new Set(parts.flatMap(p => Object.keys(p[1])))]
          counts.replaceChildren(...els.map(el => { const l = eq.L.reduce((s, p, i) => s + (p[1][el] || 0) * co[ei][i], 0), r = eq.R.reduce((s, p, i) => s + (p[1][el] || 0) * co[ei][eq.L.length + i], 0); return h('span', { class: 'gk-tag ' + (l === r ? 'hot' : ''), style: l === r ? '' : 'border-color:#ff6b6b;color:#ff6b6b' }, `${el}: ${l} vs ${r} ${l === r ? '✓' : '✗'}`) }))
        }
        function upd() {
          draw(); const els = [...new Set(parts.flatMap(p => Object.keys(p[1])))]
          const ok = els.every(el => eq.L.reduce((s, p, i) => s + (p[1][el] || 0) * co[ei][i], 0) === eq.R.reduce((s, p, i) => s + (p[1][el] || 0) * co[ei][eq.L.length + i], 0))
          if (!ok) return
          if (co[ei].reduce(gcd) > 1) { ctx.result('fault', 'Balanced, but not simplest', 'Divide every coefficient by the same number to get the smallest whole numbers.'); return }
          ctx.mark(eq.id); ctx.result('success', 'Balanced!', 'Every atom on the left shows up on the right. Nothing created, nothing destroyed.')
        }
        const extra = ei === 0 ? h('button', { class: 'gk-btn ghost', 'data-testid': 'cheat', onclick: () => { ctx.mark('subscript'); ctx.result('fault', 'You made a different molecule!', 'H₂O₂ is hydrogen peroxide, not water. Subscripts are part of the molecule\'s identity, only coefficients can change.'); ctx.mistake('subscript', 'Cheater! Changing H₂O to H₂O₂ turned water into hydrogen peroxide. You balance with the big numbers in front, never the little ones.') } }, 'Cheat: change H₂O to H₂O₂') : null
        box.append(eqRow, counts, extra); views.push(box); draw()
      })
      ctx.el.append(...views)
      ctx.result('idle', 'Use the + and − boxes', 'Green means that atom matches on both sides. Red means it does not.')
    }
  })

  /* CELL */
  M.push({
    id: 'cell', title: 'Build a cell', goal: 'Tell a bacterium apart from a human cell by what is inside.', teaches: 'Prokaryote vs eukaryote, membrane, nucleus, mitochondria',
    job: 'Order up: one bacterium (B. subtilis, the lab rat) and one human cell. Pick the right parts for each.',
    intro: 'Every living thing is made of cells. Mine is simple, yours is fancy. Spot the difference.',
    concepts: ['prokaryote-vs-eukaryote', 'b-subtilis-lab-rat', 'cell-membrane'],
    steps: [
      { id: 'bact', text: 'Build a bacterium: choose its parts and press Check', how: 'Pick Bacterium, toggle the parts it has, then press Check my cell.' },
      { id: 'human', text: 'Build a human cell the same way', how: 'Pick Human cell, toggle its parts and press Check my cell.' },
      { id: 'nucleus', text: 'Break it: give the bacterium a nucleus', how: 'Pick Bacterium, turn on Nucleus, press Check, and read what the lab says.' },
    ],
    tea: [
      { title: 'Two kinds of cells', text: 'Bacteria are prokaryotes: simple cells with no nucleus, so the DNA just floats in the middle (the nucleoid). Humans, plants and animals are eukaryotes: fancy cells with a nucleus that wraps the DNA and little organs called organelles.' },
      { title: 'The parts and their jobs', text: 'Every cell has a membrane (the skin and the bouncer), ribosomes (protein factories) and DNA. Bacteria also have a tough cell wall. Human cells have mitochondria, the power plants that make ATP, the energy currency.' },
      { title: 'Why Acheron uses a bacterium', text: 'You tried to give the bacterium a nucleus and it said no. Bacteria are simple, fast and easy to edit. They divide every 20 to 30 minutes and you can put a switch in them, which is exactly why the Acheron project uses B. subtilis.' },
    ],
    learned: ['Bacteria have no nucleus, their DNA floats free.', 'Human cells have a nucleus and mitochondria.', 'All cells have a membrane, ribosomes and DNA.'],
    hints: ['Everyone gets a membrane, ribosomes and DNA.', 'Bacteria have a cell wall. Human cells do not.', 'Only human cells have a nucleus and mitochondria.'],
    build(ctx) {
      const { h, ns } = ctx
      const PARTS = ['Cell membrane', 'Cell wall', 'Nucleus', 'Loose DNA (nucleoid)', 'Ribosomes', 'Mitochondria']
      const RULE = { Bacterium: { 'Cell membrane': 1, 'Cell wall': 1, Nucleus: 0, 'Loose DNA (nucleoid)': 1, Ribosomes: 1, Mitochondria: 0 }, 'Human cell': { 'Cell membrane': 1, 'Cell wall': 0, Nucleus: 1, 'Loose DNA (nucleoid)': 0, Ribosomes: 1, Mitochondria: 1 } }
      const WHY = { 'Cell membrane': 'Every cell has a membrane, it is the skin and the bouncer.', 'Cell wall': 'Bacteria have a tough wall for support. Human cells have none, only a soft membrane.', Nucleus: 'Only eukaryotes (like human cells) wrap their DNA in a nucleus.', 'Loose DNA (nucleoid)': 'Bacterial DNA floats free in a region called the nucleoid. In human cells the DNA is locked in the nucleus.', Ribosomes: 'Every cell needs ribosomes to build proteins.', Mitochondria: 'Mitochondria are the power plants of human cells. Bacteria make energy at their membrane instead.' }
      let type = 'Bacterium'; const on = {}, svg = ns('svg', { viewBox: '0 0 300 220', class: 'gk-svg' })
      const draw = () => {
        svg.replaceChildren()
        if (on['Cell wall']) svg.append(ns('rect', { x: 40, y: 30, width: 220, height: 160, rx: 50, fill: 'none', stroke: '#e6ff3c', 'stroke-width': 5 }))
        if (on['Cell membrane']) svg.append(ns('rect', { x: 50, y: 40, width: 200, height: 140, rx: 44, fill: '#10241a', stroke: '#39ff6a', 'stroke-width': 3 }))
        if (on['Nucleus']) svg.append(ns('circle', { cx: 150, cy: 110, r: 36, fill: '#1c3a58', stroke: '#5ec8ff', 'stroke-width': 3 }))
        if (on['Loose DNA (nucleoid)']) svg.append(ns('path', { d: 'M105 100 q15 -25 30 0 t30 0 t30 0 M105 125 q15 25 30 0 t30 0', fill: 'none', stroke: '#c58bff', 'stroke-width': 3 }))
        if (on['Ribosomes']) for (const [x, y] of [[80, 70], [200, 75], [90, 150], [210, 150], [150, 60]]) svg.append(ns('circle', { cx: x, cy: y, r: 5, fill: '#ff8a5c' }))
        if (on['Mitochondria']) { svg.append(ns('ellipse', { cx: 90, cy: 115, rx: 18, ry: 10, fill: '#5a2b20', stroke: '#ff8a5c', 'stroke-width': 2 }), ns('ellipse', { cx: 210, cy: 115, rx: 18, ry: 10, fill: '#5a2b20', stroke: '#ff8a5c', 'stroke-width': 2 })) }
      }
      const toggles = PARTS.map(p => { const b = h('button', { class: 'gk-pill', style: 'width:auto;padding:0 12px;height:34px', 'data-testid': 'part-' + PARTS.indexOf(p), onclick: () => { on[p] = !on[p]; b.style.background = on[p] ? 'var(--accent)' : ''; b.style.color = on[p] ? '#04120a' : ''; draw() } }, p); return b })
      const check = () => {
        const bad = PARTS.filter(p => !!on[p] !== !!RULE[type][p])
        if (!bad.length) { ctx.mark(type === 'Bacterium' ? 'bact' : 'human'); ctx.result('success', type + ' built correctly!', type === 'Bacterium' ? 'Simple and tough: wall, membrane, ribosomes and loose DNA. No nucleus, no mitochondria.' : 'Fancy: membrane, nucleus, ribosomes and mitochondria. No wall.') }
        else {
          if (type === 'Bacterium' && on.Nucleus) { ctx.mark('nucleus'); ctx.mistake('bact-nucleus', 'A bacterium with a nucleus? Nope. Bacteria are prokaryotes, they never wrap their DNA in a nucleus. It just floats free.') }
          else ctx.mistake('part-' + bad[0], WHY[bad[0]])
          ctx.result('fault', `${bad.length} part${bad.length > 1 ? 's are' : ' is'} off`, `${bad[0]}: ${WHY[bad[0]]}`)
        }
      }
      ctx.el.append(h('div', { class: 'gk-lab' }, h('div', { class: 'gk-row' }, seg(h, ['Bacterium', 'Human cell'], t => { type = t; PARTS.forEach(p => on[p] = false); toggles.forEach(b => { b.style.background = ''; b.style.color = '' }); draw() }, 'Bacterium')), svg, h('div', { class: 'gk-row' }, ...toggles), h('button', { class: 'gk-btn', 'data-testid': 'check-cell', onclick: check }, 'Check my cell'))); draw()
    }
  })

  /* OSMOSIS */
  M.push({
    id: 'osmosis', title: 'Salt and water drama', goal: 'Keep a cell alive by choosing the right salt level outside it.', teaches: 'Osmosis, tonicity, why water moves',
    job: 'Order up: one happy cell. Slide the salt level outside it and watch the water move.',
    intro: 'Water is a gossip: it always runs to wherever there is more going on. Watch what that does to a cell.',
    concepts: ['diffusion-osmosis', 'cell-membrane', 'water-universal-solvent'],
    steps: [
      { id: 'happy', text: 'Keep the cell happy: set the outside salt to 0.9%', how: 'Drag the slider to 0.9. That matches the salt inside, so no water moves.' },
      { id: 'burst', text: 'Break it #1: pure water (0%)', how: 'Drag the slider to 0 and watch the cell swell and burst.' },
      { id: 'shrink', text: 'Break it #2: very salty (2%)', how: 'Drag the slider to 2 and watch the cell shrivel.' },
      { id: 'quiz', text: 'Answer the water direction question', how: 'It appears after the first three steps.' },
    ],
    tea: [
      { title: 'Osmosis: water follows the salt', text: 'The cell membrane lets water through but blocks salt. So water moves toward the side with MORE salt, trying to even things out. That movement is osmosis. Same salt on both sides, no movement, happy cell.' },
      { title: 'What you saw', text: 'In pure water the cell had more salt inside, so water rushed in and it burst. In very salty water the cell had less salt, so water rushed out and it shrivelled. 0.9% salt is called isotonic, it is the same as inside human cells, which is why hospital drips use salty water, not plain water.' },
      { title: 'Why bacteria are different', text: 'Bacteria have a tough cell wall that resists bursting, so they survive in fresh water. That is also why salting meat works: salty surroundings pull water out of bacteria and they can not grow.' },
    ],
    learned: ['Water moves toward the side with more salt (osmosis).', 'Same salt on both sides is isotonic and keeps cells happy.', 'Too little salt outside bursts a cell, too much shrivels it.'],
    hints: ['The cell is 0.9% salt inside.', 'Water goes where the salt is higher.', 'Try the extremes: 0 and 2.'],
    build(ctx) {
      const { h, ns } = ctx
      const slider = h('input', { type: 'range', min: 0, max: 2, step: .1, value: 0.9, class: 'gk-range', 'data-testid': 'salt' }), svg = ns('svg', { viewBox: '0 0 360 220', class: 'gk-svg' }), read = h('div', { class: 'gk-big' }); let shown = false
      const upd = () => {
        const s = +slider.value; read.textContent = `Outside salt: ${s.toFixed(1)}%  (inside is 0.9%)`
        const r = s < .9 ? 60 + (.9 - s) * 55 : 60 - (s - .9) * 25, burst = s <= .1, shrivel = s >= 1.9
        svg.replaceChildren(ns('rect', { x: 0, y: 0, width: 360, height: 220, fill: `hsl(205 60% ${30 - s * 4}%)`, opacity: .35 }))
        if (burst) svg.append(ns('circle', { cx: 180, cy: 110, r: 105, fill: 'none', stroke: '#ff6b6b', 'stroke-dasharray': '8 8', 'stroke-width': 4 }))
        else svg.append(ns('circle', { cx: 180, cy: 110, r: Math.max(24, r), fill: '#1c3a2a', stroke: '#39ff6a', 'stroke-width': 4 }))
        const t = ns('text', { x: 180, y: 115, 'text-anchor': 'middle', fill: '#dff5e4', 'font-size': 15 }); t.textContent = burst ? '💥 BURST' : shrivel ? 'shriveled' : s === .9 ? 'happy' : s < .9 ? 'swelling' : 'shrinking'; svg.append(t)
        for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; svg.append(ns('text', { x: 180 + Math.cos(a) * 140, y: 114 + Math.sin(a) * 95, 'text-anchor': 'middle', fill: '#e6ff3c', 'font-size': 11, opacity: Math.min(1, s / 1.2) })); svg.lastChild.textContent = 'Na⁺' }
        if (Math.abs(s - .9) < .05) { ctx.mark('happy'); ctx.result('success', 'Isotonic: perfectly happy', 'Same salt inside and outside, so no net water movement.') }
        else if (burst) { ctx.mark('burst'); ctx.result('fault', 'BURST!', 'More salt inside, so water floods in until the membrane gives up.'); if (!shown) { shown = 'b'; ctx.mistake('burst', 'Boom. In pure water the salty cell sucks in water until it pops. Do not give a patient plain water through a vein.') } }
        else if (shrivel) { ctx.mark('shrink'); ctx.result('fault', 'Shriveled', 'More salt outside, so water leaves the cell and it shrinks.'); if (shown !== 's') { shown = 's'; ctx.mistake('shrink', 'Shriveled! Salty surroundings pull water out. That is why salting meat keeps bacteria from growing.') } }
        else ctx.result('idle', s < .9 ? 'Water is flowing IN' : 'Water is flowing OUT', s < .9 ? 'Outside is less salty, so water enters the cell.' : 'Outside is saltier, so water leaves the cell.')
      }
      slider.addEventListener('input', upd)
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, read, slider)); upd()
      const quizHost = h('div'); ctx.el.append(quizHost)
      const watch = setInterval(() => { if (ctx.has('happy') && ctx.has('burst') && ctx.has('shrink') && !quizHost.firstChild) { ctx.quiz(quizHost, [{ q: 'A cell sits in water that is saltier than its inside. Which way does water move?', correct: 1, options: [{ text: 'Into the cell', why: 'Water goes toward the saltier side, and here that is outside.' }, { text: 'Out of the cell', why: 'Yes. Water follows the salt, so it leaves the cell and the cell shrinks.' }, { text: 'It does not move', why: 'Water moves whenever the two sides differ in salt.' }] }], { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('dir', 'Water follows the salt. Saltier outside means water leaves.') }); clearInterval(watch) } if (!document.body.contains(slider)) clearInterval(watch) }, 400)
    }
  })

  /* ENZYMES */
  M.push({
    id: 'enzymes', title: 'The enzyme lock and key', goal: 'Fit the right substrate into an enzyme, then see what heat does to it.', teaches: 'Enzymes, active site, substrate specificity, temperature and pH',
    job: 'Order up: run a reaction. Pick the substrate that fits the enzyme, then find its best temperature.',
    intro: 'Enzymes are the cell\'s tiny machines. Each one only does one job, and I will show you why.',
    concepts: ['enzymes', 'enzyme-regulation', 'reaction-rates-catalysts'],
    steps: [
      { id: 'fit', text: 'Fit the right substrate into the enzyme', how: 'Pick the shape that matches the enzyme\'s pocket (the triangle), then press Try to fit.' },
      { id: 'wrong', text: 'Break it #1: force the wrong shape in', how: 'Pick the square or the circle and press Try to fit. Watch it bounce off.' },
      { id: 'best', text: 'Find the best temperature: set 37 °C', how: 'Drag the temperature slider to 37. The speed bar should peak.' },
      { id: 'cook', text: 'Break it #2: cook it above 60 °C', how: 'Drag the slider to 65 or higher and watch the speed crash.' },
    ],
    tea: [
      { title: 'Enzymes are speed machines', text: 'Enzymes are proteins that speed up reactions by a huge factor without being used up. Life would be too slow without them. Your digestion, DNA copying and energy making all depend on enzymes.' },
      { title: 'Lock and key', text: 'The substrate (the molecule being changed) has to fit the enzyme\'s pocket, the active site, like a key in a lock. The wrong shape just bounces off, which is why every enzyme does one very specific job.' },
      { title: 'Heat kills the speed', text: 'Warmth helps up to about body temperature because molecules move faster. Past that the enzyme is a protein, so it denatures (you saw this in the protein folding mission) and the pocket loses its shape. Same for the wrong pH. And that is also why fever matters.' },
    ],
    learned: ['An enzyme speeds up one specific reaction.', 'The substrate must fit the active site like a key in a lock.', 'Too hot or the wrong pH denatures the enzyme and kills its speed.'],
    hints: ['The pocket is a triangle, so the substrate must be a triangle.', 'The temperature sweet spot is body temperature, 37 °C.', 'Anything above about 60 °C denatures the enzyme.'],
    build(ctx) {
      const { h, ns } = ctx
      let shape = null; const svg = ns('svg', { viewBox: '0 0 360 160', class: 'gk-svg' }), speed = h('div', { style: 'height:16px;border-radius:99px;background:var(--bg3);border:1px solid var(--border);overflow:hidden' }, h('i', { style: 'display:block;height:100%;width:0;background:var(--accent);transition:width .3s' })), temp = h('input', { type: 'range', min: 0, max: 80, value: 20, class: 'gk-range', 'data-testid': 'etemp' }), tl = h('b', {}, '20 °C'), word = h('div', { class: 'gk-tag' })
      const S = { Triangle: '180,60 150,110 210,110', Square: '', Circle: '' }
      const drawSub = (fitted) => {
        svg.replaceChildren(ns('rect', { x: 20, y: 70, width: 200, height: 70, rx: 20, fill: '#1c3a58', stroke: '#5ec8ff', 'stroke-width': 3 }), ns('polygon', { points: '110,70 85,95 135,95', fill: '#060a07', stroke: '#5ec8ff' }))
        const t = ns('text', { x: 120, y: 128, 'text-anchor': 'middle', fill: '#5ec8ff', 'font-size': 13 }); t.textContent = 'enzyme (triangle pocket)'; svg.append(t)
        if (shape) { const x = fitted ? 110 : 280, y = fitted ? 90 : 90; if (shape === 'Triangle') svg.append(ns('polygon', { points: `${x},${y - 20} ${x - 25},${y + 5} ${x + 25},${y + 5}`, fill: '#e6ff3c' })); else if (shape === 'Square') svg.append(ns('rect', { x: x - 20, y: y - 20, width: 40, height: 40, fill: '#ff8a5c' })); else svg.append(ns('circle', { cx: x, cy: y, r: 22, fill: '#c58bff' })) }
        if (fitted) { const p = ns('text', { x: 280, y: 100, fill: '#39ff6a', 'font-size': 14 }); p.textContent = '✨ product!'; svg.append(p) }
      }
      const rate = T => (T > 60 ? 0 : Math.exp(-(((T - 37) / 14) ** 2)))
      const upd = () => {
        const T = +temp.value; tl.textContent = T + ' °C'; speed.firstChild.style.width = Math.round(rate(T) * 100) + '%'
        word.textContent = T > 60 ? 'DENATURED, speed 0%' : `Speed ${Math.round(rate(T) * 100)}%`
        if (T === 37) { ctx.mark('best'); ctx.result('success', 'Peak speed at 37 °C', 'Body temperature is where human enzymes work best.') }
        else if (T > 60) { ctx.mark('cook'); ctx.result('fault', 'The enzyme is cooked', 'Heat denatured the protein. The pocket lost its shape and the reaction stops.'); if (!upd.c) { upd.c = 1; ctx.mistake('cook', 'Cooked! Past about 60 °C the enzyme unfolds and the reaction stops. That is why a high fever is dangerous.') } }
        else ctx.result('idle', T < 37 ? 'Slower: too cold' : 'Slowing down: getting hot', 'Find the sweet spot near 37 °C.')
      }
      temp.addEventListener('input', upd)
      const pick = s => h('button', { class: 'gk-btn ghost', 'data-testid': 'sub-' + s, onclick: () => { shape = s; drawSub(false) } }, s)
      const fit = () => { if (!shape) { ctx.result('idle', 'Pick a shape first', 'Click Triangle, Square or Circle.'); return } if (shape === 'Triangle') { ctx.mark('fit'); drawSub(true); ctx.result('success', 'It fits!', 'The triangle slides into the triangle pocket and turns into a product. Lock and key.') } else { ctx.mark('wrong'); ctx.result('fault', 'It bounces off', `A ${shape.toLowerCase()} does not fit a triangle pocket.`); ctx.mistake('wrong-' + shape, `A ${shape.toLowerCase()} cannot fit a triangle pocket, so nothing happens. That is why every enzyme is so picky: one shape, one job.`) } }
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, pick('Triangle'), pick('Square'), pick('Circle'), h('button', { class: 'gk-btn', 'data-testid': 'fit', onclick: fit }, 'Try to fit')), h('div', { class: 'gk-row' }, h('span', {}, 'Temperature'), tl, word), temp, speed)); drawSub(false); upd()
    }
  })

  /* PUNNETT */
  M.push({
    id: 'punnett', title: 'Predict the baby', goal: 'Use a Punnett square to predict what the offspring look like.', teaches: 'Alleles, dominant and recessive, genotype, Punnett square',
    job: 'Order up: two crosses. Fill in the squares to predict the eye colors of the kids (B is brown and dominant, b is blue and recessive).',
    intro: 'Parents hand down genes in pairs. A Punnett square is just a cheat sheet for the odds.',
    concepts: ['genes-and-alleles', 'genotype-phenotype', 'inheritance-mendel'],
    steps: [
      { id: 'cross1', text: 'Cross Bb × Bb: fill all four squares', how: 'Click each square to cycle BB, Bb or bb. Each kid gets one allele from each parent.' },
      { id: 'share', text: 'Answer: what share of the kids show brown eyes?', how: 'It appears after the first cross.' },
      { id: 'cross2', text: 'Break it: cross bb × bb and fill the squares', how: 'Pick the second cross, fill the squares and see what is possible.' },
    ],
    tea: [
      { title: 'Alleles: two copies of every gene', text: 'You carry two copies of most genes, one from each parent. Each copy is an allele. B stands for the dominant allele (brown eyes) and b for the recessive one (blue). Genotype is the letters you carry (Bb), phenotype is what you see (brown eyes).' },
      { title: 'Dominant hides recessive', text: 'One dominant B is enough to show brown eyes, so BB and Bb both look brown. Only bb shows blue. That is why two brown-eyed parents who both carry b can have a blue-eyed kid: 1 in 4 chance.' },
      { title: 'The 3 to 1 pattern', text: 'Bb × Bb gives 1 BB, 2 Bb and 1 bb, so 3 out of 4 show brown and 1 shows blue. And bb × bb can only give bb, the dominant trait is simply not in the family. This is Mendel\'s peas, and the foundation of genetics.' },
    ],
    learned: ['Each parent passes one allele of each gene.', 'A dominant allele hides a recessive one.', 'Bb × Bb gives a 3 to 1 ratio of dominant to recessive looks.'],
    hints: ['Take one letter from the top parent and one from the side parent.', 'The grid for Bb × Bb is BB, Bb, Bb, bb.', 'For bb × bb every square is bb.'],
    build(ctx) {
      const { h } = ctx
      const CYC = ['', 'BB', 'Bb', 'bb']; let cross = 'Bb × Bb'; const P = { 'Bb × Bb': ['Bb', 'Bb'], 'bb × bb': ['bb', 'bb'] }
      let g = ['', '', '', '']; const cells = [0, 1, 2, 3].map(i => h('button', { class: 'gk-base', style: 'min-width:70px;height:56px;font-size:20px', 'data-testid': 'sq' + i, onclick: () => { g[i] = CYC[(CYC.indexOf(g[i]) + 1) % 4]; draw(); check() } }, ''))
      const grid = h('div', { style: 'display:grid;grid-template-columns:auto 80px 80px;gap:6px;align-items:center;justify-items:center' })
      const want = () => { const [a, b] = P[cross]; const out = []; for (const x of a) for (const y of b) out.push([x, y].sort().join('')); return out.map(s => (s === 'bB' ? 'Bb' : s)) }
      const draw = () => {
        const [a, b] = P[cross]
        grid.replaceChildren(h('span', {}, ''), h('b', {}, a[0]), h('b', {}, a[1]), h('b', {}, b[0]), cells[0], cells[1], h('b', {}, b[1]), cells[2], cells[3])
        cells.forEach((c, i) => { c.textContent = g[i] || '?'; const w = want()[i]; c.className = 'gk-base ' + (g[i] ? (g[i] === w ? 'ok' : 'bad') : '') })
      }
      function check() {
        const w = want(); g.forEach((v, i) => { if (v && v !== w[i]) { const [a, b] = P[cross]; ctx.mistake('sq-' + cross + i, `That square gets ${a[i % 2]} from one parent and ${b[Math.floor(i / 2)]} from the other, so it is ${w[i]}, not ${v}.`) } })
        if (g.every((v, i) => v === w[i])) {
          if (cross === 'Bb × Bb') { ctx.mark('cross1'); ctx.result('success', '1 BB, 2 Bb, 1 bb', 'Three squares carry a B, so 3 of 4 kids look brown-eyed. One bb kid is blue-eyed.'); showQuiz() }
          else { ctx.mark('cross2'); ctx.result('fault', 'Every kid is bb', 'Neither parent has a B to give, so brown eyes are impossible. A recessive trait can skip a generation, but it cannot invent a dominant allele.'); ctx.mistake('bbxbb', 'bb × bb can only make bb. Without a B in the family, no brown eyes, ever.') }
        }
      }
      const quizHost = h('div'); let shown = false
      function showQuiz() { if (shown) return; shown = true; ctx.quiz(quizHost, [{ q: 'In a Bb × Bb cross, what share of the kids show the dominant trait (brown eyes)?', correct: 1, options: [{ text: '1 in 4', why: 'Only 1 in 4 is bb (blue). The rest carry at least one B.' }, { text: '3 in 4', why: 'Yes. BB, Bb and Bb all look brown. Only bb is blue.' }, { text: 'All of them', why: 'The bb square gives a blue-eyed kid.' }] }], { onSolved: () => ctx.mark('share'), onWrong: () => ctx.mistake('share', 'Count the squares with at least one capital B.') }) }
      ctx.el.append(h('div', { class: 'gk-lab' }, h('div', { class: 'gk-row' }, seg(h, ['Bb × Bb', 'bb × bb'], c => { cross = c; g = ['', '', '', '']; draw() }, 'Bb × Bb')), grid, h('p', { style: 'color:var(--text-muted);font-size:13px' }, 'Top letters are one parent, side letters are the other.')), quizHost); draw()
    }
  })

  return M
})()
