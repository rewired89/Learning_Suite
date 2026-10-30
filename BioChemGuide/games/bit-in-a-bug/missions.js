/* BIT IN A BUG: 8 missions from atoms to a genetic toggle switch. Gossip voice, no em dashes. */
const BIO_MISSIONS = (() => {
  const T = ['T', 'C', 'A', 'G']
  const AA = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG'
  const N3 = { F: 'Phe', L: 'Leu', S: 'Ser', Y: 'Tyr', '*': 'Stop', C: 'Cys', W: 'Trp', P: 'Pro', H: 'His', Q: 'Gln', R: 'Arg', I: 'Ile', M: 'Met', T: 'Thr', N: 'Asn', K: 'Lys', V: 'Val', A: 'Ala', D: 'Asp', E: 'Glu', G: 'Gly' }
  const codon = c => N3[AA[T.indexOf(c[0]) * 16 + T.indexOf(c[1]) * 4 + T.indexOf(c[2])]]
  const protein = dna => { const out = []; for (let i = 0; i + 2 < dna.length; i += 3) { const a = codon(dna.slice(i, i + 3)); out.push(a); if (a === 'Stop') break } return out }
  const seg = (h, opts, pick, on) => { const wrap = h('div', { class: 'gk-seg' }); const btns = opts.map(o => h('button', { class: o === on ? 'on' : '', onclick: () => { btns.forEach(b => b.classList.remove('on')); btns[opts.indexOf(o)].classList.add('on'); pick(o) } }, o)); wrap.append(...btns); return wrap }

  const M = []

  /* 1 ATOM */
  M.push({
    id: 'atom', no: 1, title: 'Build an atom', goal: 'Build carbon from loose protons, neutrons and electrons.', pass: 'Build neutral carbon-12, then break it on purpose twice: change a proton, then steal an electron.', teaches: 'Protons, neutrons, electrons, element, ion',
    intro: 'Welcome to the Acheron lab, intern. I am Bacillus, the lab rat who talks. Before you touch a bacterium you have to know what everything is made of. Atoms. Ready?',
    concepts: ['atoms-and-elements', 'electron-shells', 'ions-and-charge'],
    cards: [
      { title: 'Okay, so everything is atoms', text: 'Your phone, your coffee, your cat, and me, a bacterium, are all built from atoms. They are about 0.1 nanometers wide. Every atom has the same three-person cast: protons, neutrons and electrons.' },
      { title: 'The ID card is the protons', text: 'Protons carry +1 charge and live in the center (the nucleus). The number of protons is the atom\'s ID card. 6 protons means carbon. Always. 7 protons means nitrogen. Change one proton and it is a totally different element.' },
      { title: 'Electrons cause the drama', text: 'Electrons carry −1 and zip around the outside. A normal atom has as many electrons as protons, so the charges cancel and it is neutral. Lose or gain an electron and you get an ion, a charged atom. Chemistry is basically gossip about electrons.' },
      { title: 'Neutrons are just weight', text: 'Neutrons have no charge. They add weight and glue the nucleus together. Change the neutron count and you get an isotope: same element, different weight. Carbon-12 has 6 neutrons, carbon-13 has 7.' },
    ],
    steps: [
      { id: 'p6', text: 'Build carbon: set PROTONS to 6', how: 'Click + on PROTONS until it shows 6. Watch the element name change by itself.' },
      { id: 'e6', text: 'Make it neutral: set ELECTRONS to 6', how: 'Click + on ELECTRONS until it matches the protons. Neutral means protons = electrons.' },
      { id: 'n6', text: 'Make carbon-12: set NEUTRONS to 6', how: 'Click + on NEUTRONS until it shows 6.' },
      { id: 'proton', text: 'Break it #1: add one more proton', how: 'Click + on PROTONS once and read what the atom turned into.' },
      { id: 'ion', text: 'Break it #2: steal an electron', how: 'Click − on PROTONS to get back to 6, then click − on ELECTRONS so it has fewer electrons than protons.' },
    ],
    learned: ['The number of protons decides the element.', 'Protons = electrons means neutral, otherwise it is an ion.', 'Neutrons change the weight (isotope) but not the identity.'],
    hints: ['Start with PROTONS only. The element name tells you when you have it right.', 'Neutral = same number of protons and electrons. Carbon-12 = 6 protons + 6 neutrons.', 'For the ion, keep 6 protons and change ELECTRONS to 5 or 7.'],
    build(ctx) {
      const { h, ns } = ctx
      const EL = ['', 'Hydrogen', 'Helium', 'Lithium', 'Beryllium', 'Boron', 'Carbon', 'Nitrogen', 'Oxygen', 'Fluorine', 'Neon', 'Sodium', 'Magnesium', 'Aluminum', 'Silicon', 'Phosphorus', 'Sulfur', 'Chlorine', 'Argon', 'Potassium', 'Calcium']
      let p = 1, n = 0, e = 1; const seen = {}
      const NEG = { PROTONS: 'Protons cannot go below zero. You are counting particles, and you cannot have minus three protons in a nucleus. (Antiprotons exist, but that is antimatter, a different particle.) What CAN be negative is the CHARGE: add more electrons than protons and the charge goes negative.', NEUTRONS: 'Neutrons cannot go below zero either, a count of particles never is. Zero neutrons is allowed though: plain hydrogen has none.', ELECTRONS: 'Electrons cannot go below zero. To get a negative number here, look at the CHARGE tag instead: add more electrons than protons and the charge turns negative.' }
      const svg = ns('svg', { viewBox: '0 0 360 230', class: 'gk-svg' }), tags = h('div', { class: 'gk-row' })
      const counter = (label, get, set, max) => { const v = h('b', { 'data-testid': 'val-' + label }, String(get())); return { v, el: h('div', { class: 'gk-counter' }, h('span', {}, label), h('button', { 'data-testid': label + '-minus', onclick: () => { if (get() > 0) { set(get() - 1); upd() } else { ctx.result('fault', label + ' cannot be negative', NEG[label]); if (!seen.neg) { seen.neg = 1; ctx.mistake('negative', NEG[label]) } } } }, '−'), v, h('button', { 'data-testid': label + '-plus', onclick: () => { if (get() < max) { set(get() + 1); upd() } } }, '+')) } }
      const cp = counter('PROTONS', () => p, v => p = v, 20), cn = counter('NEUTRONS', () => n, v => n = v, 24), ce = counter('ELECTRONS', () => e, v => e = v, 24)
      function draw() {
        svg.replaceChildren()
        svg.append(ns('circle', { cx: 180, cy: 115, r: 100, fill: 'none', stroke: '#2a3b30', 'stroke-dasharray': '3 4' }), ns('circle', { cx: 180, cy: 115, r: 58, fill: 'none', stroke: '#2a3b30', 'stroke-dasharray': '3 4' }))
        const nuc = ns('circle', { cx: 180, cy: 115, r: 34, fill: '#2b4a35', stroke: '#39ff6a' }); svg.append(nuc)
        const t1 = ns('text', { x: 180, y: 112, 'text-anchor': 'middle', fill: '#dff5e4', 'font-size': 13 }); t1.textContent = p + ' p+'; svg.append(t1)
        const t2 = ns('text', { x: 180, y: 130, 'text-anchor': 'middle', fill: '#8aa592', 'font-size': 12 }); t2.textContent = n + ' n'; svg.append(t2)
        const place = (count, r, off) => { for (let i = 0; i < count; i++) { const a = (i / Math.max(count, 1)) * Math.PI * 2 + off; svg.append(ns('circle', { cx: 180 + Math.cos(a) * r, cy: 115 + Math.sin(a) * r, r: 7, fill: '#5ec8ff' })) } }
        place(Math.min(e, 2), 58, 0); place(Math.max(0, e - 2), 100, .4)
      }
      function upd() {
        cp.v.textContent = p; cn.v.textContent = n; ce.v.textContent = e; draw()
        const charge = p - e, name = EL[p] || 'No element', mass = p + n
        tags.replaceChildren(h('span', { class: 'gk-tag hot' }, 'Element: ' + name), h('span', { class: 'gk-tag' }, 'Charge: ' + (charge > 0 ? '+' : '') + charge), h('span', { class: 'gk-tag' }, 'Mass number: ' + mass), p ? h('span', { class: 'gk-tag' }, name.toLowerCase() + '-' + mass) : null)
        let msg = [p ? `${name}, with ${p} proton${p > 1 ? 's' : ''}.` : 'With 0 protons there is no element at all, just a loose cloud of particles. The protons are the ID card, and this atom has none.']
        if (charge === 0) msg.push('Neutral: protons and electrons cancel.'); else msg.push(`It is an ION with charge ${charge > 0 ? '+' : ''}${charge}: ${charge > 0 ? 'it lost' : 'it gained'} ${Math.abs(charge)} electron${Math.abs(charge) > 1 ? 's' : ''}.` + (Math.abs(charge) >= 3 ? ' Plot twist: real atoms almost never hold a charge this big, because the first electron is easy to move and every extra one gets much harder. Charges of 1 or 2 are the normal ones.' : ''))
        ctx.result(p === 6 && e === 6 && n === 6 ? 'success' : 'idle', p === 6 && e === 6 && n === 6 ? 'Carbon-12, neutral and happy' : 'What you built', msg.join(' '))
        if (p === 6) ctx.mark('p6'); if (p === 6 && e === 6) ctx.mark('e6'); if (p === 6 && e === 6 && n === 6) ctx.mark('n6')
        if (ctx.has('p6') && p > 6 && !seen.proton) { seen.proton = 1; ctx.mark('proton'); ctx.mistake('proton', `Plot twist: you added one proton and carbon turned into ${name.toLowerCase()}. Protons are the ID card, so a new number is a new element. Chemists cannot do this at home, stars can.`) }
        if (ctx.has('e6') && p === 6 && e !== 6 && !seen.ion) { seen.ion = 1; ctx.mark('ion'); ctx.mistake('ion', `Charged! With ${p} protons and ${e} electrons it is an ion. Same element, but now it grabs or gives electrons very eagerly. That eagerness is how salts and nerves work.`) }
      }
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, cp.el, cn.el, ce.el), tags)); upd()
    }
  })

  /* 2 BONDS */
  M.push({
    id: 'bonds', no: 2, title: 'Make molecules', goal: 'Share electrons until every atom has a full outer shell.', pass: 'Build water, ammonia and methane. Then break it: overfill oxygen, and leave carbon unfinished.', teaches: 'Valence, covalent bonds, molecules',
    intro: 'Atoms are needy. Each one wants a full outer shell, and sharing electrons is how they get it. Time to play matchmaker.',
    concepts: ['chemical-bonds', 'molecules-and-formulas', 'electronegativity-polarity'],
    cards: [
      { title: 'Everybody wants a full shell', text: 'Atoms are like people at a party: nobody wants to be left with a half-empty outer shell. A full outer shell is stable, calm and boring. Atoms will do almost anything to get one.' },
      { title: 'Sharing is a covalent bond', text: 'When two atoms share a pair of electrons, that is a covalent bond. The number of bonds an atom likes to make is its valence. Hydrogen makes 1, oxygen 2, nitrogen 3, carbon 4. Memorize 1-2-3-4, it unlocks all of organic chemistry.' },
      { title: 'Count the open slots', text: 'Oxygen has 2 open slots, so it grabs 2 hydrogens and becomes H₂O, water. Nitrogen has 3 slots and makes NH₃. Carbon has 4 and makes CH₄, methane. When every slot is filled, the molecule is stable.' },
      { title: 'Too few or too many', text: 'Leave slots open and the molecule is a restless radical that attacks anything nearby. Try to add more atoms than there are slots and the extras simply cannot bond: the shell is full.' },
    ],
    steps: [
      { id: 'water', text: 'Build water: oxygen with 2 hydrogens', how: 'Pick Oxygen, then click Add H until both slots are filled.' },
      { id: 'ammonia', text: 'Build ammonia: nitrogen with 3 hydrogens', how: 'Pick Nitrogen and add 3 hydrogens.' },
      { id: 'methane', text: 'Build methane: carbon with 4 hydrogens', how: 'Pick Carbon and add 4 hydrogens.' },
      { id: 'overfull', text: 'Break it #1: try to give oxygen a 3rd hydrogen', how: 'Pick Oxygen, fill both slots, then click Add H once more.' },
      { id: 'radical', text: 'Break it #2: leave carbon with only 2 hydrogens', how: 'Pick Carbon and stop at 2 hydrogens. Read what the lab says.' },
    ],
    learned: ['Valence: H 1, O 2, N 3, C 4 bonds.', 'A covalent bond is a shared pair of electrons.', 'Unfilled slots make a reactive, unstable radical.'],
    hints: ['Think 1-2-3-4: hydrogen, oxygen, nitrogen, carbon.', 'The number of open slots must reach 0 for a stable molecule.', 'For the overfill, keep clicking Add H after the slots are full.'],
    build(ctx) {
      const { h, ns } = ctx
      const V = { Oxygen: 2, Nitrogen: 3, Carbon: 4 }, F = { Oxygen: 'H₂O (water)', Nitrogen: 'NH₃ (ammonia)', Carbon: 'CH₄ (methane)' }
      let atom = 'Oxygen', hs = 0; const seen = {}
      const svg = ns('svg', { viewBox: '0 0 360 230', class: 'gk-svg' }), count = h('b', { 'data-testid': 'hcount' }, '0')
      const draw = () => {
        svg.replaceChildren(); const v = V[atom]
        for (let i = 0; i < v; i++) {
          const a = (i / v) * Math.PI * 2 - Math.PI / 2, x = 180 + Math.cos(a) * 80, y = 115 + Math.sin(a) * 80, filled = i < hs
          svg.append(ns('line', { x1: 180, y1: 115, x2: x, y2: y, stroke: filled ? '#39ff6a' : '#2a3b30', 'stroke-width': 4, 'stroke-dasharray': filled ? '' : '4 4' }))
          svg.append(ns('circle', { cx: x, cy: y, r: 16, fill: filled ? '#2b4a35' : 'none', stroke: filled ? '#39ff6a' : '#2a3b30' }))
          if (filled) { const t = ns('text', { x, y: y + 5, 'text-anchor': 'middle', fill: '#dff5e4', 'font-size': 14 }); t.textContent = 'H'; svg.append(t) }
        }
        svg.append(ns('circle', { cx: 180, cy: 115, r: 28, fill: '#1c3a2a', stroke: '#e6ff3c', 'stroke-width': 2 }))
        const t = ns('text', { x: 180, y: 121, 'text-anchor': 'middle', fill: '#e6ff3c', 'font-size': 18, 'font-weight': 700 }); t.textContent = atom[0]; svg.append(t)
      }
      const upd = () => {
        count.textContent = hs; draw(); const open = V[atom] - hs
        if (open === 0) { ctx.result('success', 'Stable molecule: ' + F[atom], 'Every slot is filled, so every atom has a full outer shell. Calm, stable, boring. Exactly what atoms want.'); if (atom === 'Oxygen') ctx.mark('water'); if (atom === 'Nitrogen') ctx.mark('ammonia'); if (atom === 'Carbon') ctx.mark('methane') }
        else ctx.result('idle', `${open} open slot${open > 1 ? 's' : ''} left`, `${atom} wants ${V[atom]} bonds and has ${hs}. It is not stable yet.`)
        if (atom === 'Carbon' && hs === 2 && !seen.radical) { seen.radical = 1; ctx.mark('radical'); ctx.mistake('radical', 'Carbon with only 2 hydrogens (CH₂) has 2 empty slots. That is a radical: restless, reactive, desperate to grab electrons from anything nearby. In your body, radicals damage DNA. Finish the job with 4 hydrogens.') }
      }
      const pickAtom = a => { atom = a; hs = 0; upd() }
      ctx.el.append(h('div', { class: 'gk-lab' }, h('div', { class: 'gk-row' }, seg(h, ['Oxygen', 'Nitrogen', 'Carbon'], pickAtom, 'Oxygen')), svg,
        h('div', { class: 'gk-row' }, h('div', { class: 'gk-counter' }, h('span', {}, 'HYDROGENS'), h('button', { 'data-testid': 'h-minus', onclick: () => { if (hs > 0) { hs--; upd() } } }, '−'), count,
          h('button', { class: 'gk-pill', style: 'width:auto;padding:0 12px', 'data-testid': 'h-plus', onclick: () => {
            if (hs >= V[atom]) { if (!seen.over) { seen.over = 1; ctx.mark('overfull'); ctx.mistake('overfull', `No room! ${atom} only has ${V[atom]} slots and they are all taken. Its outer shell is full, so the extra hydrogen cannot bond. (Special charged forms like H₃O⁺ exist, but that is a story for later.)`) } ctx.result('fault', 'Shell is full', `${atom} cannot take another bond.`); return }
            hs++; upd() } }, 'Add H')))))
      upd()
    }
  })

  /* 3 pH */
  M.push({
    id: 'ph', no: 3, title: 'The pH lab', goal: 'Set the right pH for four samples, then see what happens to blood when pH slips.', pass: 'Lock in lemon juice, pure water, bleach and blood. Then push blood too acidic on purpose.', teaches: 'pH scale, H+ ions, acids and bases',
    intro: 'Water is where life happens, and pH is the mood of the water. Too sour or too soapy and everything in me stops working.',
    concepts: ['acids-bases-ph', 'buffers', 'water-universal-solvent'],
    cards: [
      { title: 'pH is a sourness score', text: 'pH measures how many free hydrogen ions (H⁺) are floating in water. More H⁺ means more acidic and a lower pH. pH 7 is neutral, below 7 is acid, above 7 is base (alkaline).' },
      { title: 'Each step is 10 times', text: 'Plot twist: the scale is logarithmic. pH 6 is 10 times more acidic than pH 7. pH 2 (lemon juice) is 100,000 times more acidic than pure water. A tiny number change is a huge chemical change.' },
      { title: 'Where things live', text: 'Stomach acid sits near pH 1.5, lemon juice around 2, pure water 7, blood 7.4, soap about 10, bleach about 13. Remember blood: its pH has to stay between 7.35 and 7.45. That is a razor-thin window.' },
      { title: 'Why cells panic', text: 'Proteins are shape-sensitive. Push the pH too far and their charges change, they unfold and stop working. That is why your body (and my cells) guard pH like a bouncer, using buffers.' },
    ],
    steps: [
      { id: 'lemon', text: 'Lemon juice: lock in pH 2', how: 'Pick Lemon juice, drag the slider to about 2, and press Lock it in.' },
      { id: 'water', text: 'Pure water: lock in pH 7', how: 'Pick Pure water and set the slider to 7.0.' },
      { id: 'bleach', text: 'Bleach: lock in pH 13', how: 'Pick Bleach and set the slider to about 13.' },
      { id: 'blood', text: 'Blood: lock in pH 7.4', how: 'Pick Blood. It is picky: the slider must read 7.4 (between 7.35 and 7.45).' },
      { id: 'acidosis', text: 'Break it: push blood down to 6.8 or lower and lock it', how: 'Keep Blood selected, drag the slider to 6.8 and press Lock it in. Watch what the cell does.' },
    ],
    learned: ['pH below 7 is acid, above 7 is base, 7 is neutral.', 'Each pH step is a 10 times change in H⁺.', 'Blood must stay at about 7.4, a small slip is dangerous.'],
    hints: ['Low numbers are acids (sour), high numbers are bases (soapy).', 'Blood needs 7.4 exactly, use small slider moves.', 'The last step wants blood at 6.8 or lower.'],
    build(ctx) {
      const { h } = ctx
      const S = { 'Lemon juice': [2, .6, 'lemon'], 'Pure water': [7, .2, 'water'], Bleach: [13, .6, 'bleach'], Blood: [7.4, .06, 'blood'] }
      let sample = 'Lemon juice'; const seen = {}
      const slider = h('input', { type: 'range', min: 0, max: 14, step: .1, value: 7, class: 'gk-range', 'data-testid': 'ph-slider' })
      const read = h('div', { class: 'gk-big', 'data-testid': 'ph-read' }), hplus = h('div', { class: 'gk-tag' }), tube = h('div', { style: 'height:46px;border-radius:12px;border:1px solid var(--border)' }), target = h('div', { class: 'gk-tag hot' })
      const color = v => `hsl(${Math.max(0, 120 - (v - 7) * 17 + (v < 7 ? 0 : 0))} 70% 45%)`
      const upd = () => {
        const v = +slider.value; read.textContent = 'pH ' + v.toFixed(1); hplus.textContent = 'H⁺ about ' + (10 ** -v).toExponential(1) + ' mol/L'
        tube.style.background = v < 7 ? `hsl(${v / 7 * 60} 85% 52%)` : `hsl(${180 + (v - 7) / 7 * 100} 70% 50%)`
        target.textContent = 'Sample: ' + sample + (sample === 'Blood' ? ' (needs 7.35 to 7.45)' : '')
      }
      slider.addEventListener('input', upd)
      const lock = () => {
        const v = +slider.value, [t, tol, id] = S[sample]
        if (sample === 'Blood' && v <= 6.8) { ctx.mark('acidosis'); if (!seen.acid) { seen.acid = 1; ctx.mistake('acidosis', 'Ouch. Blood at pH 6.8 or lower is life-threatening acidosis. Proteins lose their charge balance, unfold, and the cell shuts down. This is exactly why blood has buffers: they soak up extra H⁺ so the pH barely moves.', 'sass') } ctx.result('fault', 'ACIDOSIS: cells are in trouble', 'Too much H⁺. Enzymes unfold and stop working. Slide back to 7.4 to rescue it.'); return }
        if (Math.abs(v - t) <= tol) { ctx.mark(id); ctx.result('success', `${sample} locked at pH ${v.toFixed(1)}`, `Correct. ${sample === 'Lemon juice' ? 'Citric acid, lots of H⁺.' : sample === 'Pure water' ? 'Neutral: H⁺ and OH⁻ are perfectly balanced.' : sample === 'Bleach' ? 'A strong base, very few H⁺.' : 'Right in the thin safe window.'}`) }
        else {
          const dir = v > t ? 'too basic (too high)' : 'too acidic (too low)', factor = 10 ** Math.abs(v - t)
          ctx.mistake('ph-' + id, `Not quite. pH ${v.toFixed(1)} is ${dir} for ${sample.toLowerCase()} (about pH ${t}). That is a ${factor >= 100 ? Math.round(factor).toLocaleString() : factor.toFixed(1)} times difference in H⁺. Remember the scale is 10 times per step.`)
          ctx.result('fault', `Off by ${Math.abs(v - t).toFixed(1)} pH`, `Aim for about ${t}.`)
        }
      }
      ctx.el.append(h('div', { class: 'gk-lab' }, h('div', { class: 'gk-row' }, seg(h, Object.keys(S), s => { sample = s; upd() }, sample)), target, read, hplus, tube, slider,
        h('div', { class: 'gk-row' }, h('span', { class: 'gk-tag' }, '0 = very acidic'), h('span', { class: 'gk-tag' }, '7 = neutral'), h('span', { class: 'gk-tag' }, '14 = very basic')),
        h('button', { class: 'gk-btn full', 'data-testid': 'ph-lock', onclick: lock }, 'Lock it in'))); upd()
    }
  })

  /* 4 POLYMERS */
  M.push({
    id: 'polymer', no: 4, title: 'Link and cut', goal: 'Build a chain by condensation, then cut it by hydrolysis.', pass: 'Link 4 monomers, answer the water question, then cut the chain with water at least once.', teaches: 'Monomers, polymers, condensation, hydrolysis',
    intro: 'Life builds big things from small things. Proteins, DNA, starch: all chains. And I will tell you the one trick every chain uses.',
    concepts: ['condensation-hydrolysis', 'carbohydrates-sugars', 'peptide-bonds'],
    cards: [
      { title: 'Little blocks, big chains', text: 'Life loves chains. Small building blocks called monomers (amino acids, sugars, nucleotides) link up into huge chains called polymers (proteins, starch, DNA). Same trick every time.' },
      { title: 'Condensation: link and lose water', text: 'To link two monomers, the cell removes a water molecule (H₂O) between them. That is condensation, also called dehydration synthesis. Link 4 monomers and you release 3 waters, always one less than the number of monomers.' },
      { title: 'Hydrolysis: cut with water', text: 'Break a chain by adding a water back in. That is hydrolysis, "water splitting". It is how your stomach digests food: enzymes use water to cut chains into monomers.' },
      { title: 'One rule to remember', text: 'Build = lose water. Break = add water. Chain of N monomers has N − 1 links. Say it twice and you own the whole topic.' },
    ],
    steps: [
      { id: 'link', text: 'Link 4 monomers into a chain', how: 'Click "Link the next monomer" three times. Watch the water droplets appear.' },
      { id: 'count', text: 'Answer: how many waters were released?', how: 'Answer the question below the lab. Count your droplets if you are unsure.' },
      { id: 'cut', text: 'Cut the chain with water (hydrolysis)', how: 'Click "Cut with water" once and see a monomer come back.' },
    ],
    learned: ['Condensation joins monomers and releases H₂O.', 'Hydrolysis uses H₂O to cut a chain.', 'A chain of N monomers has N − 1 links.'],
    hints: ['Each link releases exactly one water.', '4 monomers have 3 links between them.', 'Hydrolysis is the opposite button: it spends a water.'],
    build(ctx) {
      const { h } = ctx
      let len = 1, water = 0; const chain = h('div', { class: 'gk-row', 'data-testid': 'chain' }), wl = h('b', { 'data-testid': 'water' }, '0')
      const upd = () => {
        chain.replaceChildren(...Array.from({ length: len }, (_, i) => [h('span', { class: 'gk-tag hot' }, 'AA' + (i + 1)), i < len - 1 ? h('span', { class: 'gk-tag' }, '=') : null]).flat().filter(Boolean))
        wl.textContent = water; if (len >= 4) ctx.mark('link')
      }
      const link = () => { if (len >= 5) { ctx.result('idle', 'Chain is long enough', 'That is plenty. Try the cut button.'); return } len++; water++; upd(); ctx.result('success', `Linked! Chain of ${len}`, `Condensation: one H₂O was kicked out. Waters released so far: ${water}.`) }
      const cut = () => { if (len < 2) { ctx.mistake('cut-empty', 'Nothing to cut: a single monomer has no links. Build a chain first.'); return } len--; water = Math.max(0, water - 1); upd(); ctx.mark('cut'); ctx.result('success', 'Hydrolysis!', 'A water molecule was spent to break one link, and a monomer popped free. Digestion works exactly like this.') }
      ctx.el.append(h('div', { class: 'gk-lab' }, h('div', { class: 'gk-row' }, h('button', { class: 'gk-btn', 'data-testid': 'link', onclick: link }, 'Link the next monomer'), h('button', { class: 'gk-btn ghost', 'data-testid': 'cut', onclick: cut }, 'Cut with water'), h('div', { class: 'gk-counter' }, h('span', {}, 'WATERS RELEASED 💧'), wl)), chain,
        h('p', { style: 'margin:12px 0 4px;font-weight:700' }, 'Question: 4 monomers are linked into one chain. How many waters were released in total?')))
      ctx.quiz(ctx.el, [{ q: 'How many H₂O molecules are released when 4 monomers join into one chain?', correct: 1, options: [{ text: '4', why: 'Each link releases one water, but 4 monomers only have 3 links between them.' }, { text: '3', why: 'Yes: 4 monomers, 3 links, 3 waters. A chain of N has N − 1 links.' }, { text: '0', why: 'Condensation always removes a water at each new link.' }] }], { onSolved: () => ctx.mark('count'), onWrong: q => ctx.mistake('count', 'Count the links, not the monomers. N monomers make N − 1 links, and each link releases one water.') })
      upd()
    }
  })

  /* 5 DNA PAIRING */
  M.push({
    id: 'dna', no: 5, title: 'Pair the DNA', goal: 'Complete the DNA ladder using the base pairing rules.', pass: 'Complete the bottom strand, make at least one wrong pair on purpose, and answer the hydrogen bond question.', teaches: 'Nucleotides, A-T and G-C pairing, mismatches',
    intro: 'DNA is the memory in my cells and, in the Acheron lab, the thing we want to write a 0 or a 1 into. But first: how does it even hold information?',
    concepts: ['nucleotides', 'double-helix', 'dna-damage-repair'],
    cards: [
      { title: 'Four letters, that is it', text: 'DNA is a long chain of four letters: A, C, G, T (adenine, cytosine, guanine, thymine). Each letter is a nucleotide, a sugar, a phosphate and one base. The order of letters is the information, like a very long word.' },
      { title: 'Two strands, one ladder', text: 'DNA comes in two strands that wind into a double helix, like a twisted ladder. The rungs are base pairs: A always pairs with T, and C always pairs with G. Never any other way, because the shapes only fit that way.' },
      { title: 'Hydrogen bonds hold the rungs', text: 'A-T is held by 2 hydrogen bonds. G-C is held by 3, so it is stronger. Weak hydrogen bonds are the point: the cell can unzip the ladder to read or copy it, then zip it back up.' },
      { title: 'A wrong pair is a typo', text: 'If a wrong letter sneaks in, the rung does not fit and the ladder bulges. Cells have a repair crew that spots mismatches and cuts them out. Unrepaired typos become mutations.' },
    ],
    steps: [
      { id: 'pair', text: 'Complete the bottom strand with the correct partners', how: 'For each top letter pick its partner underneath: A↔T and C↔G.' },
      { id: 'mismatch', text: 'Break it: pair one base wrongly on purpose', how: 'Pick a wrong partner for any letter (for example A with C) and read why it fails.' },
      { id: 'count', text: 'Answer: how many hydrogen bonds hold the whole ladder?', how: 'A-T = 2, G-C = 3. Add them up for the 8 rungs.' },
    ],
    learned: ['A pairs with T, C pairs with G.', 'A-T has 2 hydrogen bonds, G-C has 3.', 'A wrong pair is a mismatch that the repair crew removes.'],
    hints: ['Think A-T, C-G. The partner of A is T.', 'Wrong pairs show red and the lab tells you what fits instead.', 'Count: A or T rungs are 2, G or C rungs are 3.'],
    build(ctx) {
      const { h } = ctx
      const top = 'ATGCCGTA', pair = { A: 'T', T: 'A', C: 'G', G: 'C' }, got = Array(top.length).fill('')
      const bottom = h('div', { class: 'gk-row', style: 'gap:6px' })
      const cells = [...top].map((b, i) => {
        const btns = ['A', 'C', 'G', 'T'].map(x => h('button', { class: 'gk-base ' + x, 'data-testid': `b${i}-${x}`, onclick: () => choose(i, x) }, x))
        return { btns, col: h('div', { style: 'display:flex;flex-direction:column;gap:4px;align-items:center' }, h('button', { class: 'gk-base fixed ' + b }, b), h('span', { style: 'color:var(--accent3)' }, '│'), ...btns) }
      })
      bottom.append(...cells.map(c => c.col))
      function choose(i, x) {
        got[i] = x; const ok = pair[top[i]] === x
        cells[i].btns.forEach(b => { b.classList.remove('ok', 'bad'); if (b.textContent === x) b.classList.add(ok ? 'ok' : 'bad') })
        if (!ok) {
          ctx.mark('mismatch')
          ctx.mistake('pair-' + top[i] + x, `${top[i]} with ${x}? That rung does not fit. ${top[i]} only pairs with ${pair[top[i]]} (${'AT'.includes(top[i]) ? '2' : '3'} hydrogen bonds). A wrong pair makes the ladder bulge, and the repair crew would cut it out before it becomes a mutation.`)
          ctx.result('fault', `Mismatch at position ${i + 1}`, 'Pick the partner that fits the shape.')
        } else ctx.result('success', 'Rung fits', `${top[i]} and ${x} are a perfect pair.`)
        if (got.every((g, k) => g === pair[top[k]])) { ctx.mark('pair'); ctx.result('success', 'Ladder complete', 'Every rung fits. This strand pair now encodes the same information twice, once on each side, which is exactly why DNA copying works.') }
      }
      ctx.el.append(h('div', { class: 'gk-lab' }, h('p', { style: 'margin:0 0 8px;color:var(--text-muted)' }, 'Top strand (given), bottom strand (yours):'), bottom))
      ctx.quiz(ctx.el, [{ q: 'The ladder has A-T, T-A, G-C, C-G, C-G, G-C, T-A, A-T rungs. How many hydrogen bonds in total?', correct: 1, options: [{ text: '16', why: 'That treats every rung as 2 bonds. G-C rungs have 3.' }, { text: '20', why: 'Yes: 4 A-T rungs × 2 + 4 G-C rungs × 3 = 8 + 12 = 20.' }, { text: '24', why: 'That treats every rung as 3 bonds. A-T rungs only have 2.' }] }], { onSolved: () => ctx.mark('count'), onWrong: () => ctx.mistake('hbond', 'Count each rung: A-T is 2, G-C is 3. Four of each here.') })
    }
  })

  /* 6 CENTRAL DOGMA */
  M.push({
    id: 'dogma', no: 6, title: 'DNA to protein', goal: 'Transcribe DNA into RNA, translate it into a protein, then mutate it.', pass: 'Transcribe, translate, then cause a silent, a missense and a nonsense mutation.', teaches: 'Transcription, translation, codons, mutations',
    intro: 'DNA never leaves the cell\'s vault. To use it, the cell makes a copy (RNA) and builds something with it (protein). This is the central dogma, and it is the heart of the Acheron project.',
    concepts: ['central-dogma', 'transcription', 'translation', 'mutations'],
    cards: [
      { title: 'DNA → RNA → protein', text: 'The central dogma: DNA is copied into RNA (transcription), and RNA is read to build a protein (translation). DNA is the master cookbook in the vault. RNA is the photocopy you take to the kitchen.' },
      { title: 'RNA swaps T for U', text: 'RNA is nearly the same alphabet but uses U (uracil) instead of T. So when you copy a DNA template strand into RNA, A→U, T→A, G→C, C→G. A T in RNA is a typo.' },
      { title: 'Codons: three letters, one amino acid', text: 'The ribosome reads RNA three letters at a time. Each triplet is a codon and picks one amino acid. AUG means Met (and "start"). UAA, UAG and UGA mean STOP. A protein is a chain of amino acids in that order.' },
      { title: 'Mutations: silent, missense, nonsense', text: 'Change one letter and the protein might not change (silent, because several codons mean the same amino acid), might swap one amino acid (missense), or might hit a STOP early and chop the protein short (nonsense). Same typo, very different tea.' },
    ],
    steps: [
      { id: 'transcribe', text: 'Transcribe: copy the template strand into mRNA', how: 'Click each mRNA box to cycle its letter. Use A, C, G, U. Remember A→U, T→A, G→C, C→G.' },
      { id: 'translate', text: 'Translate: pick the amino acid for each codon', how: 'Use the codon table. AUG is Met. Pick the right name in each drop-down.' },
      { id: 'silent', text: 'Mutation lab #1: make a SILENT mutation', how: 'Click a DNA letter to change it so the protein stays exactly the same (try the third letter of a codon).' },
      { id: 'missense', text: 'Mutation lab #2: make a MISSENSE mutation', how: 'Change a letter so exactly one amino acid becomes a different one.' },
      { id: 'nonsense', text: 'Mutation lab #3: make a NONSENSE mutation', how: 'Change letters until a STOP codon (TAA, TAG or TGA) appears early. Hint: TTT to TAA.' },
    ],
    learned: ['Transcription copies DNA into RNA, with T replaced by U.', 'Translation reads RNA in codons of 3 letters, each picks an amino acid.', 'Mutations can be silent, missense or nonsense.'],
    hints: ['The template is the complement. T pairs with A, A with U, C with G, G with C.', 'Codons are read in groups of 3, starting with AUG.', 'Nonsense means a STOP appears early. TAA, TAG and TGA are the stops.'],
    build(ctx) {
      const { h } = ctx
      const tmpl = 'TACCCGAAACGGATT', want = 'AUGGGCUUUGCCUAA', comp = { T: 'A', A: 'U', C: 'G', G: 'C' }, wantAA = ['Met', 'Gly', 'Phe', 'Ala', 'Stop']
      const ORI = 'ATGGGCTTTGCCTAA', origP = protein(ORI)
      const m = Array(15).fill(''), cyc = ['A', 'C', 'G', 'U', 'T']
      const mRow = h('div', { class: 'gk-row', style: 'gap:4px' }), aaRow = h('div', { class: 'gk-row' }), dnaRow = h('div', { class: 'gk-row', style: 'gap:4px' }), prot = h('div', { class: 'gk-row', 'data-testid': 'prot' })
      const tRow = h('div', { class: 'gk-row', style: 'gap:4px' }, [...tmpl].map((b, i) => h('span', { class: 'gk-base fixed ' + b, style: 'display:inline-flex;align-items:center;justify-content:center' }, b)))
      const mCells = [...tmpl].map((b, i) => h('button', { class: 'gk-base', 'data-testid': 'm' + i, onclick: () => {
        const nx = cyc[(cyc.indexOf(m[i]) + 1) % cyc.length]; m[i] = nx; mCells[i].textContent = nx; mCells[i].className = 'gk-base ' + nx
        const right = comp[b] === nx
        mCells[i].classList.add(right ? 'ok' : 'bad')
        if (nx === 'T') ctx.mistake('rna-t', 'T in RNA? Nope. RNA uses U (uracil) instead of T (thymine). A T in an RNA strand is a typo. Cycle on to U.')
        else if (!right) ctx.mistake('pair-' + b + nx, `Template ${b} must pair with ${comp[b]} in the mRNA, not ${nx}. Remember: A→U, T→A, G→C, C→G.`)
        if (m.join('') === want) { ctx.mark('transcribe'); ctx.result('success', 'mRNA made: ' + want, 'That is the photocopy leaving the vault. Now it needs reading, three letters at a time.'); showTranslate() }
      } }, ''))
      mRow.append(...mCells)
      const aaOpts = ['', 'Met', 'Gly', 'Phe', 'Ala', 'Ser', 'Leu', 'Stop'], chosen = Array(5).fill('')
      function showTranslate() {
        aaRow.replaceChildren(...[0, 1, 2, 3, 4].map(i => h('div', { style: 'text-align:center' }, h('div', { class: 'gk-tag hot' }, want.slice(i * 3, i * 3 + 3)),
          h('select', { 'data-testid': 'aa' + i, style: 'display:block;margin-top:4px;padding:5px;background:var(--bg3);color:var(--text);border:1px solid var(--border);border-radius:8px', onchange: ev => {
            chosen[i] = ev.target.value
            if (chosen[i] && chosen[i] !== wantAA[i]) ctx.mistake('aa' + i, `${want.slice(i * 3, i * 3 + 3)} codes for ${wantAA[i]}, not ${chosen[i]}. Check the codon table: ${want.slice(i * 3, i * 3 + 3)} is a ${wantAA[i] === 'Stop' ? 'STOP signal' : 'real amino acid'}.`)
            if (chosen.join(',') === wantAA.join(',')) { ctx.mark('translate'); ctx.result('success', 'Protein: Met-Gly-Phe-Ala', 'The ribosome stops at the STOP codon. A tiny four-amino-acid protein, built from a recipe in the DNA. That is the central dogma, start to finish.'); showMut() }
          } }, aaOpts.map(o => h('option', { value: o }, o || '?'))))))
      }
      const dna = [...ORI]
      function showMut() {
        dnaRow.replaceChildren(...dna.map((b, i) => h('button', { class: 'gk-base ' + b, 'data-testid': 'd' + i, onclick: () => { dna[i] = 'ACGT'[('ACGT'.indexOf(dna[i]) + 1) % 4]; showMut() } }, b)))
        const p = protein(dna.join('')); prot.replaceChildren(...p.map(a => h('span', { class: 'gk-tag ' + (a === 'Stop' ? 'hot' : '') }, a)))
        const diff = dna.filter((b, i) => b !== ORI[i]).length
        if (!diff) return
        let kind = ''
        if (p.join() === origP.join()) kind = 'silent'
        else if (p.length < origP.length || (p.indexOf('Stop') > -1 && p.indexOf('Stop') < origP.indexOf('Stop'))) kind = 'nonsense'
        else if (p.length === origP.length && p.filter((a, i) => a !== origP[i]).length >= 1) kind = 'missense'
        const msg = { silent: 'SILENT: the DNA changed but the protein did not. Several codons mean the same amino acid, so some typos are harmless.', missense: 'MISSENSE: one amino acid got swapped. The protein might still work, or fold wrong. It depends which amino acid and where.', nonsense: 'NONSENSE: a STOP codon appeared early, so the protein is chopped short. Usually that means a broken, useless protein.' }
        if (kind) { ctx.mark(kind); ctx.result(kind === 'silent' ? 'success' : 'fault', kind.toUpperCase() + ' mutation', msg[kind]); if (kind !== 'silent') ctx.mistake('mut-' + kind, msg[kind]) }
      }
      const table = h('table', { class: 'gk-table' }, h('tr', {}, ...['AUG', 'GGC', 'UUU', 'GCC', 'UAA', 'UAG', 'UGA'].map(c => h('th', {}, c))), h('tr', {}, ...['Met (start)', 'Gly', 'Phe', 'Ala', 'Stop', 'Stop', 'Stop'].map(c => h('td', {}, c))))
      ctx.el.append(h('div', { class: 'gk-lab' }, h('p', { style: 'margin:0 0 6px;color:var(--text-muted)' }, 'DNA template strand (given):'), tRow, h('p', { style: 'margin:10px 0 6px;color:var(--text-muted)' }, 'Your mRNA (click each box to change the letter):'), mRow, h('p', { style: 'margin:10px 0 6px;color:var(--text-muted)' }, 'Codon table (partial):'), table, aaRow,
        h('p', { style: 'margin:14px 0 6px;color:var(--text-muted)' }, 'Mutation lab (unlocks after translating). Click a DNA letter to change it:'), dnaRow, prot))
    }
  })

  /* 7 PROTEIN FOLDING */
  M.push({
    id: 'fold', no: 7, title: 'Fold the protein', goal: 'Tuck oily amino acids inside and put water-loving ones outside.', pass: 'Fold the chain correctly, then break it on purpose: heat it up, and push an oily residue outside.', teaches: 'Amino acids, hydrophobic effect, folding, denaturation',
    intro: 'A protein is useless until it folds into the right shape. The shape is everything. And the folding trick is all about who likes water.',
    concepts: ['protein-structure', 'folding-chaperones', 'amino-acids'],
    cards: [
      { title: 'Shape is function', text: 'A protein is a chain of amino acids, but the chain is useless as a string. It folds into a precise 3D shape, and that shape is what lets an enzyme grab its target. Wrong shape, no function.' },
      { title: 'Oily vs water-loving', text: 'Some amino acids are hydrophobic ("water-fearing", oily, like Leu, Val, Ile, Phe). Others are polar or charged and love water (like Ser, Lys, Asp, Gln). Cells are full of water, so this difference drives the fold.' },
      { title: 'The oily core rule', text: 'Water pushes oily parts together away from it, so a folded protein hides its hydrophobic amino acids in the core and shows its water-loving ones on the surface. This is the hydrophobic effect, the biggest force behind folding.' },
      { title: 'Denaturation: unfolding', text: 'Heat, extreme pH or harsh chemicals break the weak bonds that hold the fold, and the protein unravels. That is denaturation. Cooking an egg does it, the clear white turns white and never goes back.' },
    ],
    steps: [
      { id: 'fold', text: 'Fold it: oily inside, water-loving outside', how: 'For each amino acid press Core (inside) or Surface (outside). Oily ones (Leu, Val, Ile, Phe) go in the core.' },
      { id: 'heat', text: 'Break it #1: heat the protein to 70 degrees or more', how: 'Drag the temperature slider to 70 or higher and watch the fold fall apart.' },
      { id: 'sticky', text: 'Break it #2: push an oily amino acid onto the surface', how: 'After folding, move one oily residue (like Leu) to Surface and read what happens.' },
    ],
    learned: ['Hydrophobic amino acids hide in the core, polar ones face the water.', 'Shape decides function.', 'Heat or extreme pH denatures a protein.'],
    hints: ['Oily residues: Leu, Val, Ile, Phe. They go in the core.', 'Polar residues: Ser, Lys, Asp, Gln. They go on the surface.', 'For the heat step, drag the slider to 70.'],
    build(ctx) {
      const { h } = ctx
      const res = [['Leu', 'H'], ['Ser', 'P'], ['Val', 'H'], ['Lys', 'P'], ['Ile', 'H'], ['Asp', 'P'], ['Phe', 'H'], ['Gln', 'P']], pos = res.map(() => 'surface')
      const status = h('div', { class: 'gk-tag hot' }), temp = h('input', { type: 'range', min: 20, max: 90, value: 37, class: 'gk-range', 'data-testid': 'temp' }), tl = h('b', {}, '37 °C'), core = h('div', { class: 'gk-row' }), surf = h('div', { class: 'gk-row' })
      let folded = false
      const render = () => {
        core.replaceChildren(); surf.replaceChildren()
        res.forEach((r, i) => { const chip = h('span', { class: 'gk-tag ' + (r[1] === 'H' ? 'hot' : '') }, r[0] + (r[1] === 'H' ? ' (oily)' : ' (polar)')); const btns = h('span', { style: 'display:inline-flex;gap:4px' }, h('button', { class: 'gk-pill', style: 'width:auto;padding:0 8px;font-size:12px', 'data-testid': `core-${i}`, onclick: () => place(i, 'core') }, 'Core'), h('button', { class: 'gk-pill', style: 'width:auto;padding:0 8px;font-size:12px', 'data-testid': `surf-${i}`, onclick: () => place(i, 'surface') }, 'Surface')); (pos[i] === 'core' ? core : surf).append(h('div', { class: 'gk-row', style: 'margin:2px 0' }, chip, btns)) })
      }
      function place(i, where) {
        pos[i] = where; render()
        if (where === 'surface' && res[i][1] === 'H' && folded && !ctx.has('sticky')) { ctx.mark('sticky'); ctx.mistake('sticky', `${res[i][0]} is oily and now sits on the surface, touching water. Water pushes it away, so it sticks to other oily patches instead. Proteins clump together (aggregate). That is how some diseases start, so cells use chaperones to prevent it.`, 'sass') }
        const ok = res.every((r, k) => pos[k] === (r[1] === 'H' ? 'core' : 'surface'))
        if (ok && !folded) { folded = true; ctx.mark('fold'); ctx.result('success', 'Folded', 'Oily amino acids tucked into the core, water-loving ones facing the water. A stable shape. That shape is the protein\'s whole job.') }
        else if (!ok) { if (where === 'core' && res[i][1] === 'P') ctx.mistake('polar-core', `${res[i][0]} loves water, but you buried it in the oily core. It will keep trying to reach water and make the fold unstable. Polar ones belong on the surface.`); ctx.result('idle', 'Not folded yet', 'Check each residue: oily in, water-loving out.') }
      }
      temp.addEventListener('input', () => {
        const t = +temp.value; tl.textContent = t + ' °C'
        if (t >= 70) { status.textContent = 'DENATURED: unfolded'; if (!ctx.has('heat')) { ctx.mark('heat'); ctx.mistake('heat', 'Too hot! The weak bonds that hold the fold break, and the protein unravels into a useless string. That is denaturation, like a cooking egg white. Most proteins do not refold.', 'sass') } ctx.result('fault', 'Protein denatured', 'Lower the temperature, but real proteins rarely recover.') }
        else status.textContent = folded ? 'Folded and happy' : 'Not folded yet'
      })
      ctx.el.append(h('div', { class: 'gk-lab' }, status, h('p', { style: 'margin:10px 0 4px;font-weight:700' }, 'INSIDE the protein (core, hides from water):'), core, h('p', { style: 'margin:10px 0 4px;font-weight:700' }, 'OUTSIDE (surface, touches water):'), surf, h('div', { class: 'gk-row' }, h('span', {}, 'Temperature'), tl), temp)); render(); status.textContent = 'Not folded yet'
    }
  })

  /* 8 TOGGLE SWITCH */
  M.push({
    id: 'toggle', no: 8, title: 'Store a bit in a bug', goal: 'Build a genetic toggle switch that remembers a 0 or a 1.', pass: 'Match the promoters, write a 1, survive noise, flip it to 0. Then mismatch the promoters on purpose and watch the switch forget.', teaches: 'Toggle switch, repression, bistability, promoter mismatch',
    intro: 'This is the whole Acheron idea. Two genes in an arm-wrestling match. Whoever is winning is your bit. Let me show you how to build it, and how to kill it.',
    concepts: ['genetic-toggle-switch', 'promoter-mismatch', 'promoters-rbs', 'bistability-hysteresis'],
    cards: [
      { title: 'Two genes in an arm-wrestling match', text: 'The toggle switch is two genes, A and B. Each makes a protein that mutes the other. If A is winning, B is muted, and A stays winning. If B wins, A is muted. Winner A means 0, winner B means 1.' },
      { title: 'That is a memory', text: 'The winner keeps itself in power, so the match stays that way even after whatever started it goes away. A pulse can flip it, then the cells hold the answer. That is bistability: two stable states, and it behaves like one bit of memory.' },
      { title: 'Promoters are the dials', text: 'A promoter is the dial that sets how strongly a gene is switched on. Here is the biggest tea of the project: the two arms have to be about equally strong. Match your promoters, or the switch dies.' },
      { title: 'The dead switch', text: 'If one arm is much stronger, the same gene wins every time no matter what you write. That is a monostable dead switch: it cannot store anything. If both are too weak, nobody wins either. You will see both.' },
    ],
    steps: [
      { id: 'match', text: 'Match the promoters: set both sliders equal and strong (4 and 4)', how: 'Drag Promoter A and Promoter B to the same strength, at least 3, for example 4 and 4.' },
      { id: 'write1', text: 'Write a 1: press the button and watch B win', how: 'Press Write a 1, then wait about a second after the pulse ends. The stored bit should read 1.' },
      { id: 'noise', text: 'Hurt it: press Add noise, and the 1 must survive', how: 'Press Add noise and wait. A good switch ignores the random jiggling and keeps its 1.' },
      { id: 'write0', text: 'Flip it: press Write a 0 and watch it change', how: 'Press Write a 0. The stored bit should flip from 1 to 0, proving the memory is rewritable.' },
      { id: 'forget', text: 'Break it: set A to 8 and B to 2, then Write a 1', how: 'Drag Promoter A to about 8 and Promoter B to about 2, press Write a 1, and watch the switch forget.' },
    ],
    learned: ['A toggle switch is two genes that mute each other, giving two stable states.', 'The winning gene is the stored bit, and it survives noise.', 'Mismatched promoters make a dead switch that cannot store anything.'],
    hints: ['Promoters must be about equal, and not too weak: 3 or more.', 'After pressing a write button, wait for the lines to settle before reading the bit.', 'For the dead switch, set Promoter A much stronger than Promoter B.'],
    build(ctx) {
      const { h } = ctx
      let a1 = 4, a2 = 4, A = 3.9, B = .2, t = 0, force = null, noiseUntil = -1, pending = null
      const hist = []
      const canvas = h('canvas', { width: 640, height: 220, class: 'gk-svg', 'data-testid': 'plot' }), cx = canvas.getContext('2d')
      const bit = h('div', { class: 'gk-big', 'data-testid': 'bit' }, '0'), s1 = h('input', { type: 'range', min: 1, max: 10, step: .5, value: 4, class: 'gk-range', 'data-testid': 'prA' }), s2 = h('input', { type: 'range', min: 1, max: 10, step: .5, value: 4, class: 'gk-range', 'data-testid': 'prB' }), l1 = h('b', {}, '4'), l2 = h('b', {}, '4')
      const read = () => (A > B + .5 ? '0' : B > A + .5 ? '1' : '?')
      const matched = () => Math.abs(a1 - a2) <= .5 && a1 >= 3
      const checkMatch = () => { if (matched()) ctx.mark('match') }
      s1.addEventListener('input', () => { a1 = +s1.value; l1.textContent = a1; checkMatch() }); s2.addEventListener('input', () => { a2 = +s2.value; l2.textContent = a2; checkMatch() })
      const stepSim = dt => {
        if (force && t < force.until) { A = force.A; B = force.B }
        else {
          const dA = a1 / (1 + B * B) - A, dB = a2 / (1 + A * A) - B; A += dA * dt; B += dB * dt
          if (noiseUntil > t) { A = Math.max(0, A + (Math.random() - .5) * .6); B = Math.max(0, B + (Math.random() - .5) * .6) }
        }
        t += dt; hist.push([A, B]); if (hist.length > 360) hist.shift()
      }
      function draw() {
        cx.clearRect(0, 0, 640, 220); cx.fillStyle = '#060a07'; cx.fillRect(0, 0, 640, 220); cx.strokeStyle = '#1d2e22'
        for (let y = 0; y <= 4; y++) { cx.beginPath(); cx.moveTo(0, 20 + y * 45); cx.lineTo(640, 20 + y * 45); cx.stroke() }
        const line = (k, col) => { cx.strokeStyle = col; cx.lineWidth = 3; cx.beginPath(); hist.forEach((p, i) => { const x = i / 360 * 640, y = 200 - Math.min(p[k], 4.4) / 4.4 * 180; i ? cx.lineTo(x, y) : cx.moveTo(x, y) }); cx.stroke() }
        line(0, '#39ff6a'); line(1, '#e6ff3c'); cx.fillStyle = '#39ff6a'; cx.font = '12px monospace'; cx.fillText('Gene A level (A wins = bit 0)', 10, 16); cx.fillStyle = '#e6ff3c'; cx.fillText('Gene B level (B wins = bit 1)', 300, 16)
        bit.textContent = read()
      }
      const finishPending = () => {
        const p = pending; pending = null; const r = read()
        if (p.kind === 'write1') {
          if (r === '1') { if (matched()) { ctx.mark('write1'); ctx.result('success', 'Stored: 1', 'The pulse is gone, but B stays on top and keeps A muted. The switch is remembering a 1 by itself.') } else ctx.result('success', 'Stored: 1', 'It held, though your promoters are not matched yet.') }
          else if (Math.abs(a1 - a2) >= 3) { ctx.mark('forget'); ctx.result('fault', 'DEAD SWITCH: it forgot', 'Promoter A is far stronger than B, so A wins the arm-wrestle no matter what you write. This is promoter mismatch: the biggest design rule of the project. Match your promoters or the switch dies.'); ctx.mistake('dead-switch', 'Dead switch! One arm is rigged, so the same gene always wins and the switch cannot store anything. That is exactly what promoter mismatch does, and it is the number one rule of the Acheron design: match your promoters.', 'sass') }
          else { ctx.result('fault', 'No memory', a1 < 3 ? 'Both promoters are too weak: neither gene is strong enough to silence the other, so nobody wins and nothing is stored. Make them stronger (3 or more).' : 'It slipped back. Make the promoters equal.'); ctx.mistake('weak-switch', 'Too weak or too uneven. For a toggle, the two arms need to be strong and about equal.') }
        } else if (p.kind === 'noise') { if (p.before === '1' && r === '1') { ctx.mark('noise'); ctx.result('success', 'The 1 survived the noise', 'Random jiggling shook both genes, but the winner stayed the winner. That robustness is why toggles make decent memories.') } else if (p.before === '1') { ctx.result('fault', 'The noise flipped it', 'The switch is too fragile. Stronger, matched promoters make it tougher.'); ctx.mistake('noise-flip', 'The noise knocked your bit over. A real toggle needs strong, equal promoters to resist it.') } }
        else if (p.kind === 'write0') { if (r === '0') { if (p.before === '1') ctx.mark('write0'); ctx.result('success', 'Stored: 0', 'Flipped. A new pulse made A the winner. That is a rewritable one-bit memory.') } else ctx.result('fault', 'It did not flip', 'Check your promoters.') }
      }
      const run = (kind, setup) => { pending = { kind, before: read(), until: t + 9 }; setup(); ctx.result('idle', 'Running…', 'Watch the two lines fight, and wait for them to settle.') }
      const tick = setInterval(() => { for (let i = 0; i < 4; i++) stepSim(.05); draw(); if (pending && t >= pending.until) finishPending() }, 30)
      const watch = setInterval(() => { if (!document.body.contains(canvas)) { clearInterval(tick); clearInterval(watch) } }, 500)
      const write = bitv => run(bitv ? 'write1' : 'write0', () => { force = bitv ? { A: .1, B: 3, until: t + 3 } : { A: 3, B: .1, until: t + 3 } })
      ctx.el.append(h('div', { class: 'gk-lab' }, canvas,
        h('div', { class: 'gk-row' }, h('span', { class: 'gk-tag' }, 'STORED BIT'), bit, h('span', { style: 'color:var(--text-muted);font-size:12px' }, '? means no clear winner')),
        h('div', { class: 'gk-row' }, h('div', { style: 'flex:1;min-width:200px' }, h('div', {}, 'Promoter A strength: ', l1), s1), h('div', { style: 'flex:1;min-width:200px' }, h('div', {}, 'Promoter B strength: ', l2), s2)),
        h('div', { class: 'gk-row' }, h('button', { class: 'gk-btn', 'data-testid': 'write1', onclick: () => write(1) }, 'Write a 1'), h('button', { class: 'gk-btn', 'data-testid': 'write0', onclick: () => write(0) }, 'Write a 0'), h('button', { class: 'gk-btn ghost', 'data-testid': 'noise', onclick: () => run('noise', () => { noiseUntil = t + 4 }) }, 'Add noise'))))
      checkMatch(); draw()
    }
  })

  return M
})()
