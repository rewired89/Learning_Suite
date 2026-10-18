/* BioChemGuide content. Style rule: best-gossip-in-town. Do not change the teaching voice. */
const COURSE = {
  name: 'BioChem',
  key: 'bioguide_learned',
  ytSuffix: 'explained simple',
  insightLabel: 'The juicy part (key insight)',
  searchHint: 'Search: ATP, pH, promoter, toggle switch…',
  heroTitle: 'BioChem<span>Guide</span>',
  heroText: 'Chemistry and biology, told like the best gossip in town. Built for the Acheron project: if you can follow the tea here, you can follow the lab. Start at atoms, end at a bacterium that remembers a 0 or a 1.',
  footer: 'Educational only. Acheron results mentioned here are simulations from the project\'s own audit, not lab results. Nothing here has been tested in a living cell yet.'
};

const TAGS = {
  chem:     { label: 'Chemistry', color: '#39ff6a' },
  organic:  { label: 'Organic',   color: '#e6ff3c' },
  cell:     { label: 'Cell',      color: '#22d3a5' },
  dna:      { label: 'DNA/RNA',   color: '#5ec8ff' },
  protein:  { label: 'Protein',   color: '#ff8a5c' },
  genetics: { label: 'Genetics',  color: '#c58bff' },
  molbio:   { label: 'Mol Bio',   color: '#ff6fb1' },
  bridge:   { label: 'Acheron',   color: '#ffd24d' },
  ref:      { label: 'Cheat sheet', color: '#9fb3a6' }
};

const SECTIONS = [
{
  id: 'foundations', icon: '⚛️', title: 'Chemistry Foundations',
  subtitle: 'Meet the cast. Atoms, electrons, and who wants what.',
  concepts: [
    {
      id: 'atoms-and-elements', title: 'Atoms and Elements', tags: ['chem'],
      chain: ["Everything is stuff", "Stuff is atoms", "Protons sit in the nucleus", "Electrons buzz outside", "Proton count = who you are"],
      blurb: 'Atoms are the LEGO bricks of literally everything. Meet the three-person cast and the rest of chemistry stops being scary, it just becomes group-chat drama.',
      detail: `Okay, so everything around you, your phone, your coffee, your cat, is built from atoms. And they are tiny. About 0.1 nanometers across. That is one ten-billionth of a meter. You could not see one if you tried.

Every single atom has the same three-person cast. Here is the guest list:
• <strong>Protons</strong>: the positive one (+1). They live in the center, which is called the nucleus. The number of protons is the atom's ID card. 6 protons = carbon. Always. No exceptions, no fake IDs.
• <strong>Neutrons</strong>: the neutral one, zero charge. They hang out next to the protons and add weight. Change the neutron count and you get an <strong>isotope</strong> (same element, different weight, like the same person after a holiday).
• <strong>Electrons</strong>: the negative one (-1). Super light, about 1/1836 of a proton. They zip around the outside and cause ALL the drama.

Plot twist: a normal atom has equal protons and electrons, so the charges cancel and it is neutral. Everybody is calm. For about five seconds. Chemistry is basically gossip about electrons. Who has too many, who wants more, who is willing to share.`,
      memory: 'An atom is a bad solar system: the "sun" has all the weight and the "planets" are the drama queens. Mnemonic: Protons = Positive, Neutrons = Neutral, Electrons = Elsewhere (outside, causing trouble).',
      examTip: 'The tea: protons decide the <strong>element</strong>. Electrons decide the <strong>behavior</strong>. Change electrons and you get an ion. Change neutrons and you get an isotope. Change protons and it is a totally different element, a whole new person.',
      facts: ["Proton = +1", "Electron = -1", "Neutron = 0", "Atomic number = protons", "Mass number = protons + neutrons", "Atom is about 0.1 nm wide"]
    },
    {
      id: 'periodic-table', title: 'The Periodic Table', tags: ['chem'],
      chain: ["Sort atoms by protons", "Rows = shells", "Columns = same outfit", "Same column, same behavior", "Predict the drama"],
      blurb: 'The periodic table is the cast list with a seating chart. Neighbors in a column act alike, so once you know the seat, you can predict the drama.',
      detail: `Okay, so the table lines atoms up by proton count (the atomic number), left to right, top to bottom. Cute. But the real juice is in the layout.

• <strong>Rows</strong> (called periods) tell you how many electron shells the atom has. Think floors in a building.
• <strong>Columns</strong> (called groups) tell you how many electrons sit in the outer shell. Same column = same personality. They are basically cousins.
• Group 1 (alkali metals, like sodium) have 1 spare electron and give it away eagerly. Drop sodium in water and it throws a full tantrum.
• Group 17 (halogens, like chlorine) are 1 electron short and want one badly. Desperate, honestly.
• Group 18 (noble gases) are already full. Calm, aloof, and they ignore everyone at the party.

Plot twist: life only needs a short guest list. Six elements make up about 97% of living stuff: <strong>C</strong>arbon (6), <strong>H</strong>ydrogen (1), <strong>N</strong>itrogen (7), <strong>O</strong>xygen (8), <strong>P</strong>hosphorus (15), <strong>S</strong>ulfur (16). Add Na, K, Ca, Mg, Fe and a few trace guests and boom, you have a cell.`,
      memory: 'CHNOPS: "See How Neatly Our Proteins Synthesize". Those are the six VIPs of biology, the only ones getting past the velvet rope.',
      examTip: 'The tea: you never memorize the whole table. You READ it like a gossip column. Column tells you the outer electrons (for main groups). Row tells you the shells.',
      facts: ["H = 1", "C = 6", "N = 7", "O = 8", "P = 15", "S = 16", "Noble gases are full and unreactive"]
    },
    {
      id: 'electron-shells', title: 'Electron Shells and Valence', tags: ['chem'],
      chain: ["Electrons live in shells", "Inner shells fill first", "Outer shell = valence", "Atoms want it full", "Wanting drives every reaction"],
      blurb: 'Every atom is secretly obsessed with filling its outer shell. That one obsession explains almost every bond you will ever meet.',
      detail: `Okay, so electrons do not float around randomly. They sit in shells, like seats in a theater that fill from the front row.

• Shell 1 holds <strong>2</strong> electrons. Tiny VIP booth.
• Shell 2 holds <strong>8</strong>.
• Shell 3 fills 8 first too (for the light elements we care about).

The outermost shell is the <strong>valence shell</strong>, and the electrons in it are the <strong>valence electrons</strong>. Those are the ones that gossip with the neighbors. Atoms with a full outer shell are happy and boring. Atoms with a half-empty one are desperate. This is the <strong>octet rule</strong>: most atoms want 8 in the outer shell. Eight is the magic number.

Real numbers, real desperation:
• Carbon: 2, 4. Needs 4 more. So it forms <strong>4</strong> bonds. Very social.
• Nitrogen: 2, 5. Needs 3 more. 3 bonds.
• Oxygen: 2, 6. Needs 2 more. 2 bonds.
• Hydrogen: 1. Needs 1 more (its shell is full at 2). 1 bond.
• Sodium: 2, 8, 1. Easier to dump 1 than to find 7. Chlorine: 2, 8, 7. Needs just 1. See where this is going? Match made in heaven.`,
      memory: 'HONC 1-2-3-4: Hydrogen makes 1 bond, Oxygen 2, Nitrogen 3, Carbon 4. Say it like a car horn and you will never forget it.',
      examTip: 'Plot twist: the octet rule has gossip-worthy exceptions. Hydrogen is happy with 2. Phosphorus and sulfur can hold more than 8 (that is how phosphate and sulfate work). Rule breakers.',
      facts: ["Shell 1 holds 2", "Shell 2 holds 8", "H makes 1 bond", "O makes 2 bonds", "N makes 3 bonds", "C makes 4 bonds"]
    },
    {
      id: 'chemical-bonds', title: 'Chemical Bonds', tags: ['chem'],
      chain: ["Atoms want full shells", "They share or transfer e-", "Covalent = sharing", "Ionic = transfer", "H-bond = weak pull"],
      blurb: 'Bonds are how atoms settle their electron drama. Sharing, stealing, or just flirting from across the room.',
      detail: `Okay, so atoms bond because it gets them closer to a full outer shell. Nobody does it for love. There are three flavors of relationship:

• <strong>Covalent bond</strong>: two atoms <em>share</em> electrons. Like a joint bank account. Strong, committed. A C-C bond takes about 346 kJ/mol to break. Single bond = 2 shared electrons, double = 4, triple = 6. More shared = more serious.
• <strong>Ionic bond</strong>: one atom <em>steals</em> an electron from another. Na hands one to Cl, you get Na+ and Cl-, and opposite charges stick like magnets. That is table salt. A theft that turned into a marriage.
• <strong>Hydrogen bond</strong>: not a true bond, honestly. Just a weak attraction between a slightly positive H and a slightly negative O or N nearby. About 5 to 30 kJ/mol. That is roughly 20 times weaker than a covalent bond. Flirting, not dating.

So why does the weak one matter? Plot twist: one H-bond is nothing, but millions together hold DNA's two strands, fold proteins, and make water act weird. Weak alone, dangerous in a crowd.`,
      memory: 'Covalent = Co-own (share). Ionic = I-own-it (steal). H-bond = a text message, not a marriage. Easy to send, easy to break, and you send thousands.',
      examTip: 'The tea: people call the H-bond a "bond" and then act confused. It is an attraction BETWEEN molecules (or parts of one). Weak individually, powerful in numbers. That is the whole DNA story.',
      facts: ["Covalent = sharing e-", "Ionic = transferring e-", "C-C is about 346 kJ/mol", "H-bond is about 5 to 30 kJ/mol", "Double bond = 4 shared e-", "Table salt (NaCl) is ionic"]
    },
    {
      id: 'ions-and-charge', title: 'Ions and Charge', tags: ['chem'],
      chain: ["Atom loses or gains e-", "Charge appears", "Cation is +, anion is -", "Opposites attract", "Salts and signals appear"],
      blurb: 'An ion is an atom that lost or gained electrons and now has a charge and an attitude. Your nerves, your muscles and your bacteria all run on them.',
      detail: `Okay, so take a neutral atom and steal one electron. Now it has one more proton than electrons, so it is +1. Congratulations, you made an <strong>ion</strong>. Also an enemy.

• Lose electrons = positive = <strong>cation</strong> (Na+, K+, Ca2+, Mg2+).
• Gain electrons = negative = <strong>anion</strong> (Cl-, HCO3-, PO4 3-).

Why you should care, the juicy version:
• Cells keep K+ high inside and Na+ high outside. That imbalance is a battery, and the cell is sitting on it like a loaded gun. Bacterial membranes sit at roughly -100 mV (inside negative).
• DNA's backbone is full of phosphate groups, so DNA is strongly <strong>negative</strong>. Positive ions like Mg2+ cling to it like groupies at a concert.
• ATP also needs Mg2+ to work. No magnesium, no energy. Rude but true.

Last bit of tea: salt dissolves in water because the polar water molecules wrap around each ion and pull the crystal apart, one gossipy hug at a time.`,
      memory: 'CATions are PAWsitive (the "t" in cation looks like a + sign). Anions are the A Negative Ions, the grumpy ones.',
      examTip: 'The number after the symbol is the charge, not the atom count. Ca2+ is one calcium atom missing two electrons, not two calciums.',
      facts: ["Cation = positive", "Anion = negative", "K+ high inside cells", "Na+ high outside cells", "Mg2+ stabilizes ATP and DNA", "DNA backbone is negative"]
    },
    {
      id: 'electronegativity-polarity', title: 'Electronegativity and Polarity', tags: ['chem'],
      chain: ["Atoms tug on shared e-", "Stronger tug = electronegative", "Unequal sharing", "Partial charges appear", "Polar molecule is born"],
      blurb: 'Sharing electrons is never fair. Some atoms hog them. That unfairness decides what mixes with water and what does not.',
      detail: `Okay, so even in a covalent bond, atoms pull on the shared electrons with different strength. That pull is <strong>electronegativity</strong> (Pauling scale). Think of it as how greedy each atom is:
• Fluorine 4.0, <strong>Oxygen 3.5</strong>, <strong>Nitrogen 3.0</strong>, <strong>Carbon 2.5</strong>, <strong>Hydrogen 2.1</strong>.

In water, oxygen (3.5) vs hydrogen (2.1) is a tug-of-war, and oxygen wins every time. The shared electrons spend more time near O, so O gets a slight negative charge (δ-) and each H gets a slight positive (δ+). That makes water <strong>polar</strong>. One side grumpy, one side deprived.

Rule of thumb on the difference:
• Under about 0.5: nonpolar, nobody hogs. Fair sharing, rare and suspicious.
• About 0.5 to 1.7: polar, somebody hogs.
• Above about 1.7: basically ionic, full theft.

Plot twist: carbon vs hydrogen differ by only 0.4. So hydrocarbons (fat, oil, gasoline) are nonpolar and refuse to mix with water. They are not rude, they just have nothing in common with it.`,
      memory: 'Oxygen is the clingy ex who kept your hoodie and will not give it back. FONC: the greedy atoms in order, Fluorine, Oxygen, Nitrogen, Carbon.',
      examTip: 'The tea: <strong>like dissolves like.</strong> Polar loves water (hydrophilic). Nonpolar hates water (hydrophobic). This one idea explains membranes, protein folding, and DNA in one shot.',
      facts: ["O = 3.5", "N = 3.0", "C = 2.5", "H = 2.1", "C-H bonds are nonpolar", "Polar = hydrophilic", "Nonpolar = hydrophobic"]
    },
    {
      id: 'molecules-and-formulas', title: 'Molecules and Formulas', tags: ['chem'],
      chain: ["Atoms bond", "Bonded group = molecule", "Formula counts the atoms", "Shape matters", "Shape decides function"],
      blurb: 'A molecule is a group of atoms stuck together. The formula is the guest list, the shape is the personality.',
      detail: `Okay, so a <strong>molecule</strong> is two or more atoms bonded together. The <strong>formula</strong> counts the guests:
• Water: H2O (2 H, 1 O)
• Carbon dioxide: CO2
• Oxygen gas: O2
• Glucose: C6H12O6 (6 C, 12 H, 6 O)

But the guest list is not enough. Plot twist: <strong>shape</strong> matters, a lot.
• Water is bent, about 104.5 degrees. That bend is why it is polar.
• CO2 is straight (180 degrees), so its two pulls cancel out like two people yanking a rope equally, and it is nonpolar.
• Methane (CH4) is a tetrahedron, about 109.5 degrees.

Molecular weight is just the sum of the parts. Glucose: 6x12 + 12x1 + 6x16 = <strong>180 g/mol</strong>.

Big idea for biology: small molecules (<strong>monomers</strong>) get chained into giant ones (<strong>polymers</strong>). Amino acids make proteins. Nucleotides make DNA. Sugars make starch. You will see this move on repeat, it is the plot of the whole show.`,
      memory: 'Formula = the ingredient list. Shape = the finished dish. Same ingredients, different cooking, totally different meal.',
      examTip: 'The tea: same formula does NOT mean same molecule. Glucose and fructose are both C6H12O6 and your body treats them very differently.',
      facts: ["Water is bent (104.5 deg)", "CO2 is linear", "Glucose = 180 g/mol", "Water = 18 g/mol", "Monomer + monomer = polymer", "Shape decides function"]
    }
  ]
},
{
  id: 'general-chem', icon: '🧪', title: 'General & Physical Chem',
  subtitle: 'Counting molecules, pH, energy, and why reactions go where they go.',
  concepts: [
    {
      id: 'the-mole', title: 'The Mole', tags: ['chem'],
      chain: ["Atoms are too tiny to count", "Count them in giant batches", "1 mole = 6.022 x 10^23", "Grams = moles x molar mass", "Grams, moles and particles convert"],
      blurb: 'A mole is a chemist\'s dozen. A very, very big dozen. And it is the reason one molecule in a cell counts as a measurable concentration.',
      detail: `Okay, so a dozen is 12. A <strong>mole</strong> is <strong>6.022 x 10^23</strong>. Same idea, wildly bigger number. Why so huge? Because atoms are so small that you need that many just to make something you can weigh on a scale.

The magic trick: one mole of any substance weighs its molar mass in grams.
• Carbon-12: 12 g = 1 mole of atoms.
• Water: 18 g = 1 mole = 6.022 x 10^23 molecules.

Formula: <strong>moles = grams / molar mass</strong>.
Example: 36 g of water = 36/18 = 2 mol = about 1.2 x 10^24 molecules. Yes, a splash of water is a stadium with a trillion trillion people in it.

Now the Acheron tea. A bacterium has a volume of roughly 1 femtoliter (10^-15 L). Do the math: 1 molecule in that volume = 1 / (6.022 x 10^23 x 10^-15 L) = about <strong>1.7 nanomolar</strong>. So when the project says "a few dozen repressor molecules", that is only tens of nM. Plot twist: tiny numbers mean random noise gets loud. One molecule more or less changes the whole vibe.`,
      memory: 'Mole Day is October 23rd at 6:02 (10/23 and 6.02). Chemists really celebrate this. No, they cannot be stopped.',
      examTip: 'The tea: always convert grams to moles FIRST. Reactions count molecules, not grams. Grams lie, moles tell the truth.',
      facts: ["1 mol = 6.022 x 10^23", "moles = grams / molar mass", "Water = 18 g/mol", "1 molecule in 1 fL = about 1.7 nM", "Avogadro's number"]
    },
    {
      id: 'solutions-concentration', title: 'Solutions and Concentration', tags: ['chem'],
      chain: ["Solute dissolves in solvent", "Mix = solution", "Molarity = moles per liter", "Dilute = spread thin", "Concentration drives reactions"],
      blurb: 'Concentration is how crowded the party is. Crowded parties have more collisions, and collisions are how chemistry happens.',
      detail: `Okay, so a <strong>solution</strong> is a <strong>solute</strong> (the thing getting dissolved) in a <strong>solvent</strong> (the thing doing the dissolving). In biology the solvent is nearly always water, the host of every party.

<strong>Molarity (M)</strong> = moles of solute per liter of solution. Guests per room.
• 1 M glucose = 180 g in enough water to make 1 L.
• Smaller units you will see constantly: mM (10^-3), uM (10^-6), nM (10^-9).

<strong>Dilution</strong> formula: C1 x V1 = C2 x V2. Same guests, bigger room.
• Take 10 mL of 1 M stock, add water up to 100 mL: C2 = (1 x 10) / 100 = 0.1 M.

Plot twist: the inside of a cell is not a thin soup. It is crowded, around 200 to 300 mg of protein per mL. Think subway at rush hour. Everything bumps into everything, and nobody apologizes.`,
      memory: 'Concentration = people per square meter at the party. Dilution = opening the doors so the crowd spreads out.',
      examTip: 'The tea: the volume in molarity is the whole SOLUTION, not just the water you added. People mess this up in the lab all the time.',
      facts: ["M = mol/L", "1 mM = 10^-3 M", "1 nM = 10^-9 M", "C1V1 = C2V2", "Cell cytoplasm is crowded with protein"]
    },
    {
      id: 'water-universal-solvent', title: 'Water, the Universal Solvent', tags: ['chem'],
      chain: ["O pulls e- off the H's", "Water is polar", "Water H-bonds to itself", "Dissolves polar, shuns oily", "Hydrophobic effect shapes life"],
      blurb: 'Water is not boring. It is the gossip hub of the cell: it dissolves some things, snubs others, and all that snubbing builds membranes.',
      detail: `Okay, so about <strong>70% of a bacterial cell is water</strong>. Water is bent and polar, so each molecule can make up to 4 hydrogen bonds with its neighbors. That makes it sticky, a total clinger, and it explains a lot:
• High heat capacity (4.18 J per g per degree C): it soaks up heat, so cells do not cook easily.
• Ice floats (0.92 g/mL vs 1.00 for liquid). Lakes freeze from the top, so life survives underneath. Water literally looks out for the fish.
• It dissolves salts and polar molecules by wrapping around them in a big gossipy hug.

Now the juicy part: the <strong>hydrophobic effect</strong>. Plot twist: oily molecules do not "hate" water. Water just prefers bonding with itself, so it shoves the oily stuff together into a clump, like a clique pushing out the new kid. That clumping builds:
• Cell membranes (fat tails hide from water).
• Folded proteins (oily amino acids hide in the core).

No rulebook told them where to go. Water's social circle did it.`,
      memory: 'Water is the popular kid who only hangs out with its own clique, and everyone outside the clique gets pushed together into their own corner.',
      examTip: 'The tea: the hydrophobic effect is driven by water\'s freedom, not by an attraction between oily molecules. Water gains disorder when oily things clump. Keep this for the entropy concept.',
      facts: ["Bent molecule, 104.5 deg", "Cell is about 70% water", "Up to 4 H-bonds per water", "Specific heat 4.18 J/g per C", "Ice density 0.92 g/mL"]
    },
    {
      id: 'acids-bases-ph', title: 'Acids, Bases and pH', tags: ['chem'],
      chain: ["Acid donates H+", "Base accepts H+", "More H+ = lower pH", "pH = -log[H+]", "Each pH step = 10x"],
      blurb: 'pH is a scoreboard for how many H+ ions are floating around. And the scale is sneaky, because every single step is 10 times.',
      detail: `Okay, so an <strong>acid</strong> donates H+ (a proton). A <strong>base</strong> accepts one. Giver and taker. Water itself can do both, which is why it is the main character.

<strong>pH = -log10 [H+]</strong>
• pH 7 means [H+] = 10^-7 M. Neutral.
• pH 3 means [H+] = 10^-3 M. Acid.
• Plot twist: pH 3 vs pH 6 is a <strong>1000x</strong> difference in H+, not "3 steps". The scale is lying to you with a straight face.

Where things sit:
• Stomach: about pH 1.5 to 2 (spicy)
• Blood: 7.4
• Inside most cells: about 7.2 to 7.6

Weak acids are commitment-phobes. They only partly let go of their H+. The pH at which half is released is the <strong>pKa</strong>. This matters because amino acids and DNA change their charge as pH changes, and charge decides how molecules behave.`,
      memory: 'pH is a golf score and also a log scale: lower is more acidic, and each point is a 10x jump in H+.',
      examTip: 'The tea: pH is logarithmic. Going from pH 7 to pH 6 is NOT "a little more acidic". It is 10 times more H+.',
      facts: ["pH 7 = neutral", "Blood is 7.4", "Cells about 7.2 to 7.6", "Each pH unit = 10x", "Acid donates H+", "pKa = half released"]
    },
    {
      id: 'buffers', title: 'Buffers', tags: ['chem'],
      chain: ["Add acid to a solution", "pH wants to crash", "Buffer = weak acid + its base", "Soaks up extra H+ or OH-", "pH barely moves"],
      blurb: 'A buffer is a bouncer for pH. When trouble walks in, it absorbs the hit so the party stays calm.',
      detail: `Okay, so life needs a steady pH, because proteins change shape when pH changes. A <strong>buffer</strong> is a weak acid (HA) plus its partner base (A-). Tag team:
• Extra acid shows up? The base (A-) grabs the H+.
• Extra base shows up? The acid (HA) donates H+.

The math is the <strong>Henderson-Hasselbalch</strong> equation: <strong>pH = pKa + log([A-]/[HA])</strong>.
• A buffer works best within about 1 pH unit of its pKa.
• Phosphate has a pKa near 7.2, which is why cells love it.
• Tris has a pKa near 8.1 and is the lab favorite, it sits in the TE buffer that stores DNA.
• Blood uses bicarbonate to hold 7.4.

Try it: if [A-] = [HA], then log(1) = 0, and pH = pKa. Perfect balance, zero drama.`,
      memory: 'Buffer = shock absorber on a car. You still hit the pothole, you just do not feel it.',
      examTip: 'Plot twist: a buffer has a limit. Dump in enough acid to use up all the base and the bouncer gets overwhelmed, and pH crashes fast.',
      facts: ["Weak acid + conjugate base", "pH = pKa + log(A-/HA)", "Best within +/- 1 of pKa", "Phosphate pKa about 7.2", "Tris pKa about 8.1", "Blood uses bicarbonate"]
    },
    {
      id: 'reaction-rates-catalysts', title: 'Reaction Rates and Catalysts', tags: ['chem'],
      chain: ["Molecules must collide", "Need enough energy (Ea)", "Heat = faster", "Catalyst lowers Ea", "Enzymes are biological catalysts"],
      blurb: 'Reactions need a collision and enough energy to climb a hill. A catalyst is the secret tunnel through the hill.',
      detail: `Okay, so for a reaction to happen, molecules need to:
• <strong>Collide</strong>. Bump into each other.
• Hit with enough energy to cross the <strong>activation energy (Ea)</strong>, the hill between reactants and products.
• Hit in the right orientation. Wrong angle, no spark.

Ways to speed up the gossip:
• More concentration = more collisions.
• More heat = faster molecules. Rule of thumb: many reactions roughly double or triple for every 10 degrees C.
• A <strong>catalyst</strong> = lowers the hill without being used up. The friend who introduces you and then leaves.

Enzymes are protein catalysts, and they are ridiculous. Typical speed-ups are 10^6 to 10^12 times. Plot twist: the record holder (orotidine decarboxylase) speeds a reaction up by about <strong>10^17</strong> times. Without it, that reaction takes millions of years. With it, milliseconds.`,
      memory: 'Activation energy is a hill. Catalyst = the tunnel. The cars at both ends are unchanged, the tunnel just saves time.',
      examTip: 'The tea: a catalyst changes the SPEED, not the destination. It does not change whether a reaction is favorable. It just gets there faster.',
      facts: ["Ea = activation energy", "Catalyst lowers Ea", "Not consumed by the reaction", "Heat speeds reactions up", "Enzymes speed up 10^6 to 10^17 x"]
    },
    {
      id: 'equilibrium', title: 'Chemical Equilibrium', tags: ['chem'],
      chain: ["Reactions run both ways", "Forward rate = reverse rate", "Amounts stop changing", "K = products / reactants", "Push it and it pushes back"],
      blurb: 'Equilibrium is not "nothing happening". It is two crowds walking through the same door in opposite directions at the same speed.',
      detail: `Okay, so most reactions run both ways: A + B &harr; C. At <strong>equilibrium</strong>, the forward and reverse rates match, so concentrations stop changing. Nothing is frozen. Everything is still busy, it just balances out.

<strong>K = [products] / [reactants]</strong>
• K much bigger than 1: lots of product.
• K much smaller than 1: mostly reactants.

<strong>Le Chatelier's principle</strong>: poke an equilibrium and it fights back. Add reactant and it makes more product. Remove product and it makes more. It hates being pushed around.

For binding there is a special K, the <strong>Kd (dissociation constant)</strong>. Lower Kd = tighter grip. A repressor sticking to DNA often has a Kd around 1 to 10 nM, which is a very tight hold. Clingy, in a good way.

The big secret, the real tea: a living cell is NOT at equilibrium. It burns energy to stay far from it. Equilibrium is what dead looks like. Keep this idea, it comes back when we talk about switches.`,
      memory: 'Equilibrium = a nightclub where people enter and leave at the same speed. The crowd size never changes but the people always do.',
      examTip: 'Plot twist: equilibrium does not mean equal amounts. It means equal RATES. You can have 99% product and still be at equilibrium.',
      facts: ["Equilibrium = equal rates", "K = products / reactants", "Le Chatelier: it pushes back", "Low Kd = tight binding", "Living cells are NOT at equilibrium"]
    },
    {
      id: 'gibbs-free-energy', title: 'Gibbs Free Energy and Entropy', tags: ['chem'],
      chain: ["Reactions want less energy", "And more disorder (entropy)", "dG = dH - T dS", "dG negative = spontaneous", "Cells pay with ATP to go uphill"],
      blurb: 'Gibbs free energy answers one question: will this reaction go on its own, or do I have to pay for it?',
      detail: `Okay, so two forces run all of chemistry: nature likes <strong>lower energy</strong> and <strong>more disorder</strong> (entropy, S). Lazy and messy. That is the universe.

Gibbs puts both in one equation: <strong>dG = dH - T x dS</strong>
• dH: heat released or absorbed.
• T: temperature in kelvin.
• dS: change in disorder.

The verdict:
• dG negative: spontaneous. It will go by itself.
• dG positive: not spontaneous. It needs a payment.
• dG = 0: equilibrium.

Plot twist: "spontaneous" does NOT mean "fast". Diamond turning into graphite is spontaneous and takes forever. Spontaneous just means allowed.

How cells pay: they <strong>couple</strong> an uphill reaction to ATP hydrolysis (dG about -30.5 kJ/mol standard, closer to -50 inside a real cell). Think of ATP as the pump that hauls water uphill so the ball can roll down on the other side.`,
      memory: 'dG is your bank balance for a reaction. Negative = it pays you. Positive = you owe. ATP is the credit card cells use for uphill purchases.',
      examTip: 'The tea: spontaneous means "allowed", not "fast". Speed comes from catalysts. Whether it is allowed comes from dG.',
      facts: ["dG = dH - T dS", "dG < 0 is spontaneous", "ATP hydrolysis about -30.5 kJ/mol", "Spontaneous does not mean fast", "T is in kelvin"]
    }
  ]
},
{
  id: 'organic', icon: '🔗', title: 'Organic Chem',
  subtitle: 'Carbon, the friend who gets along with everybody, and the molecules it builds.',
  concepts: [
    {
      id: 'carbon-backbone', title: 'Carbon, the Backbone', tags: ['organic'],
      chain: ["Carbon makes 4 bonds", "Bonds to C, H, O, N", "Builds chains and rings", "Stable but flexible", "Life is carbon scaffolding"],
      blurb: 'Okay, so carbon is the most popular atom in town. It can hold hands with four others at once, and it never gets stuck in a awkward conversation.',
      detail: `Okay, so carbon has 4 valence electrons (the outer-shell ones that do all the socializing), which means it forms <strong>4 bonds</strong>. Four is the sweet spot, and here is the tea:
• It bonds to itself, so it builds long chains, branches and rings. Carbon is its own best friend.
• It bonds to H, O, N, S and P too, so it is endlessly customizable. It gets along with the whole guest list.
• C-C bonds are strong (about 346 kJ/mol), so molecules last. But they are not so strong that cells cannot rearrange them. Stable, but still down to remodel.

<strong>Organic chemistry</strong> is just the chemistry of carbon compounds. Plot twist: around half of a cell\'s dry weight is carbon. You are basically a very busy carbon party.

A <strong>hydrocarbon</strong> is carbon and hydrogen only, no other drama. It is nonpolar, because C-H bonds barely tug at all (electronegativity, the greed for electrons, is 2.5 vs 2.1, almost a tie). So hydrocarbon chains, like fatty acid tails, are oily and hide from water.

Now the juicy rumor: why not silicon, sitting right under carbon on the table? Because silicon is way too clingy to oxygen, and silicon chains fall apart in water. Carbon wins the popularity contest, no recount needed.`,
      memory: 'Carbon is the friend with four hands. At any party, it is holding four conversations at once and nobody feels ignored.',
      examTip: 'Okay, here is the move: skeletons first. Every big biological molecule is a carbon skeleton wearing little functional groups. Learn the skeletons, then gossip about the outfits.',
      facts: ["Carbon forms 4 bonds", "C-C about 346 kJ/mol", "About half of cell dry weight is C", "Hydrocarbon = only C and H", "Hydrocarbons are nonpolar"]
    },
    {
      id: 'functional-groups', title: 'Functional Groups', tags: ['organic'],
      chain: ["Carbon skeleton is the body", "Add a small group of atoms", "Group = personality", "Hydroxyl, carboxyl, amino, phosphate", "Groups decide what reacts"],
      blurb: 'Okay, so the carbon skeleton is the body. The functional group is the outfit AND the personality. Swap the outfit, and the whole behavior changes.',
      detail: `Same skeleton, different little group stuck on, totally different molecule. It is the ultimate makeover show. Here is the cast you need to know:
• <strong>Hydroxyl (-OH)</strong>: polar, loves water, total social butterfly. Found in sugars and alcohols.
• <strong>Carboxyl (-COOH)</strong>: acts like an acid, gives away H+ (a bare proton) and becomes negative. The generous one. Found in amino acids and fatty acids.
• <strong>Amino (-NH2)</strong>: acts like a base, grabs H+ and becomes positive. The hoarder. Found in amino acids.
• <strong>Phosphate (-PO4)</strong>: carries negative charge, stores energy, forms the DNA backbone. ATP has three of them, so it is basically a drama queen trio.
• <strong>Methyl (-CH3)</strong>: nonpolar, the quiet one. Cells stick methyls on DNA to tag it, like a sticky note saying "do not touch".
• <strong>Sulfhydryl (-SH)</strong>: two of them can link up into a disulfide bridge, which locks proteins into shape. Think of it as a couple holding hands forever.
• <strong>Carbonyl (C=O)</strong>: in sugars and ketones, and often the reactive hot spot where the action starts.

Plot twist, real numbers: ethanol (CH3CH2-OH) vs ethane (CH3CH3). Just ONE OH added, and a gas turns into a liquid you can mix with water. One accessory, new life.`,
      memory: 'Skeleton = body. Group = outfit. Mnemonic list: "HC-A-P-M-S": Hydroxyl, Carboxyl, Amino, Phosphate, Methyl, Sulfhydryl. Dress code, in order.',
      examTip: 'Ask "what is the charge and polarity of this group at pH 7?" and half of biochemistry answers itself. The tea: carboxyl is negative, amino is positive, phosphate is negative.',
      facts: ["-OH polar", "-COOH acidic, negative at pH 7", "-NH2 basic, positive at pH 7", "-PO4 negative", "-CH3 nonpolar", "-SH makes disulfide bridges"]
    },
    {
      id: 'isomers-chirality', title: 'Isomers and Chirality', tags: ['organic'],
      chain: ["Same atoms", "Different arrangement", "Different shape", "Different behavior", "Life picks one hand"],
      blurb: 'Okay, so same ingredients, different arrangement, totally different molecule. And some molecules come in left and right hands. Life only accepts one. Picky, picky.',
      detail: `<strong>Isomers</strong> are molecules with the same formula but a different arrangement. Same cast, different seating chart.
• Glucose and fructose are both C6H12O6. Different structure, different taste, different metabolism. Twins with very different personalities.

The sneaky kind is <strong>chirality</strong> (say "ky-RAL-ity", from the Greek word for hand). If a carbon holds four DIFFERENT groups, it can exist in two mirror-image forms, like your left and right hand. They look the same, but try putting your right hand in a left glove. Awkward.

Life is super picky about hands:
• Amino acids in proteins are almost all <strong>L</strong> form.
• Sugars in nature are mostly <strong>D</strong> form.

Why it matters: enzymes are shaped for one hand, so the other hand often does nothing, or something very different. The textbook cautionary tale is thalidomide. One mirror form was the sedative, and the other was linked to birth defects. Same atoms, wildly different outcome.

And the juiciest part: nobody fully knows why life chose L amino acids and D sugars. It is one of the biggest open mysteries in the field. The universe is keeping secrets.`,
      memory: 'Handshake test: your right hand only fits a right-handed glove. Enzymes are gloves, and they are not flexible about it.',
      examTip: 'The rule: a carbon is chiral only when all four attached groups are different. Plot twist: glycine, the smallest amino acid, has two H\'s on its carbon, so it is NOT chiral. The boring one wins again.',
      facts: ["Isomers: same formula, different structure", "Chiral C has 4 different groups", "Proteins use L-amino acids", "Natural sugars are mostly D", "Glycine is not chiral"]
    },
    {
      id: 'condensation-hydrolysis', title: 'Condensation and Hydrolysis', tags: ['organic'],
      chain: ["Monomers are single bricks", "Join them: lose a water", "That is condensation", "Break them: add a water", "That is hydrolysis"],
      blurb: 'Okay, so every big biological molecule is built by kicking out a water and broken apart by putting one back. Two moves. That is the whole game.',
      detail: `This is the single most reused trick in biochemistry. Learn it once, see it everywhere.

<strong>Condensation (dehydration synthesis)</strong>: join two monomers (single bricks) and a water molecule gets kicked out. Rude, but effective.
• Amino acid + amino acid -> dipeptide + H2O
• Glucose + glucose -> maltose + H2O
• Build a protein with 100 amino acids and you kick out <strong>99 waters</strong>. That is a lot of evictions.

<strong>Hydrolysis</strong>: the reverse breakup. Add water to break a bond. "Hydro" = water, "lysis" = break. Literally "water breaks it".
• Digestion is hydrolysis. Your stomach is one big breakup machine.
• ATP + H2O -> ADP + phosphate + energy. That is how your cells spend their money.

The money tea: building costs energy (dG positive). Breaking releases it. So cells pay with ATP to build polymers and recover energy when breaking them. Nothing is free, and everything gets recycled.`,
      memory: 'Condensation = Cut out the water to Construct. Hydrolysis = Hydrate to Hack it apart. Water leaves to build, water returns to wreck.',
      examTip: 'Same two moves for proteins, DNA, starch and fats. Understand this once, and you understand it four times. Best deal on the exam.',
      facts: ["Condensation removes H2O", "Hydrolysis adds H2O", "100 aa protein = 99 waters released", "ATP hydrolysis powers cells", "Building polymers costs energy"]
    },
    {
      id: 'carbohydrates-sugars', title: 'Carbohydrates', tags: ['organic'],
      chain: ["Sugars are C, H and O", "Glucose is the fuel", "Chain sugars: starch, cellulose", "Ribose lives in RNA", "Sugar = energy and structure"],
      blurb: 'Okay, so sugars are the cell\'s fuel and its building material. Glucose is the superstar, and one tiny sugar swap separates DNA from RNA. Plot twist.',
      detail: `<strong>Carbohydrates</strong> have the general formula (CH2O)n. Count: 1 carbon for every water. The name literally means "watered carbon". Cute.

• <strong>Monosaccharides</strong> (single sugars): glucose C6H12O6, fructose, ribose C5H10O5. The solo acts.
• <strong>Disaccharides</strong>: two sugars joined, a couple (sucrose = glucose + fructose, lactose = glucose + galactose).
• <strong>Polysaccharides</strong>: long chains, a whole conga line (starch for storage, cellulose for plant structure, peptidoglycan in bacterial walls).

Glucose burned completely gives about 2,800 kJ/mol. That is the fuel for glycolysis and respiration, the main gossip engine of the cell.

Now the real tea: the DNA vs RNA secret is a sugar. Ribose has one more oxygen than <strong>deoxyribose</strong> (C5H10O4). "Deoxy" literally means "without oxygen". That one missing -OH makes DNA far more stable than RNA. One missing oxygen, a whole different lifestyle.

<em>B. subtilis</em> (the Acheron bacterium) eats glucose happily in the lab, and wraps itself in a thick peptidoglycan wall built from sugar chains. It is wearing its lunch as armor.`,
      memory: 'Sugar names end in "-ose": glucose, fructose, ribose, sucrose. Spot the -ose, spot the sugar. It is their signature.',
      examTip: 'DNA = DeoxyriboNucleic acid. The sugar is the "D". Missing one oxygen is the whole reason DNA can sit around for years while RNA falls apart in minutes.',
      facts: ["Glucose = C6H12O6", "Ribose = C5H10O5", "Deoxyribose = C5H10O4", "Starch stores energy", "Cellulose is structural", "Names end in -ose"]
    },
    {
      id: 'lipids-fats', title: 'Lipids and Fats', tags: ['organic'],
      chain: ["Lipids are oily", "Mostly C and H", "Head loves water, tail hates it", "They self-assemble", "Membranes appear"],
      blurb: 'Okay, so lipids are the oily crowd. Give a phospholipid some water and it builds a cell wall all by itself. Free of charge. No contractor needed.',
      detail: `<strong>Lipids</strong> are mostly C and H, so they are nonpolar and refuse to mix with water. Oil and water, the oldest feud in town.

The star is the <strong>phospholipid</strong>, and it is a split personality:
• A polar, charged <strong>head</strong> (contains phosphate) that adores water.
• Two long <strong>fatty acid tails</strong> that despise water.

Drop them in water and they self-assemble into a <strong>bilayer</strong>: heads face the water outside and inside, tails hide in the middle, away from the drama. That sandwich is about <strong>5 nm thick</strong> and it IS the cell membrane. No machinery, no instructions. Just a feud doing architecture.

Saturated vs unsaturated tails, the gossip on posture:
• Saturated = straight, packs tight, stiffer. The stiff one at the party.
• Unsaturated = has a kink from a double bond, packs loose, more fluid. The one who can dance.
Cells adjust this to stay fluid when temperatures change.

Energy tea: fat stores about 9 kcal/g, sugar about 4 kcal/g. Fat is the cell\'s long-term savings account, and sugar is the checking account.`,
      memory: 'Phospholipid = a lollipop with two tails. Heads on the outside love the crowd, tails in the middle want privacy.',
      examTip: 'Membranes are not built, they self-assemble. The hydrophobic effect (oil hiding from water) does the work. That is a recurring biology plot twist, so expect it again.',
      facts: ["Bilayer about 5 nm thick", "Head is polar, tails nonpolar", "Fat about 9 kcal/g", "Sugar about 4 kcal/g", "Unsaturated = kinked and fluid"]
    }
  ]
},
{
  id: 'cell', icon: '🦠', title: 'Cell Biology',
  subtitle: 'The tiny house where all the chemistry lives, with a bacterium as the main tenant.',
  concepts: [
    {
      id: 'prokaryote-vs-eukaryote', title: 'Prokaryotes vs Eukaryotes', tags: ['cell'],
      chain: ["All life is cells", "Prokaryote: no nucleus", "Eukaryote: nucleus + organelles", "Bacteria are prokaryotes", "Simple means fast and tough"],
      blurb: 'Okay, so there are two kinds of cells. The fancy one has rooms and a locked vault for its DNA. The simple one has an open-plan studio and lives fast.',
      detail: `Every living thing is made of cells. Two big neighborhoods:

• <strong>Prokaryotes</strong> (bacteria, archaea): no nucleus, no mitochondria. The DNA just floats in a messy region called the <strong>nucleoid</strong>. Think of a studio apartment with the documents on the kitchen table. Small, about 1 to 5 micrometers.
• <strong>Eukaryotes</strong> (animals, plants, fungi, yeast): DNA locked in a nucleus, plus organelles (tiny rooms with jobs) like mitochondria. The fancy penthouse. Bigger, often 10 to 30 micrometers or more.

Why bacteria are the lab\'s best friend, the tea:
• <strong>Speed</strong>: E. coli can double every 20 minutes in ideal conditions. Overachiever.
• <strong>Simplicity</strong>: no nucleus means transcription and translation (reading the gene and building the protein) happen in the same room, at the same time. No waiting for paperwork.
• <strong>Toughness</strong>: they survive things that would kill your cells.

Ribosomes (the protein-building machines) tell the two apart: bacteria have 70S ribosomes, eukaryotes have 80S. Plot twist, that is exactly why some antibiotics wreck bacteria and leave you alone. Same gadget, different model number, and the drug only fits one.`,
      memory: 'Prokaryote = "pro" before, "karyon" kernel. It came before the nucleus. Eukaryote = "true kernel". Pro = Plain, Eu = Elaborate.',
      examTip: 'No nucleus does NOT mean no DNA. Bacteria have plenty of DNA. They just do not keep it in a vault. Classic trick question.',
      facts: ["Bacteria 1 to 5 um", "No nucleus in prokaryotes", "70S vs 80S ribosomes", "E. coli doubles in about 20 min", "DNA sits in the nucleoid"]
    },
    {
      id: 'b-subtilis-lab-rat', title: 'B. subtilis, the Lab Rat', tags: ['cell', 'bridge'],
      chain: ["Soil bacterium", "Harmless and well studied", "Easy to edit", "Makes tough spores", "Acheron\'s chosen chassis"],
      blurb: 'Okay, so Bacillus subtilis is the boring, reliable bacterium that Acheron is betting on. Think of the dependable coworker who never causes drama, but has a secret survival mode.',
      detail: `<em>Bacillus subtilis</em> lives in dirt, is shaped like a rod, and does basically nothing scary. Here is why scientists are obsessed:
• <strong>Genome</strong>: about 4.2 million base pairs, around 4,100 genes. Fully sequenced since 1997. We have read its whole diary.
• <strong>Gram-positive</strong>: wrapped in a thick peptidoglycan wall. (Gram-positive just means it holds a purple stain, thanks to that thick wall.)
• <strong>Naturally competent</strong>: it can pick up DNA straight from its surroundings. Free editing. It literally snacks on loose genes.
• <strong>Doubling time</strong>: roughly 20 to 30 minutes in rich medium at 37 C.
• <strong>Safe</strong>: it is the bug in natto, the fermented soybeans. People eat it on purpose.

Now the juicy part, the secret survival mode. When starved, it makes an <strong>endospore</strong>, a hard shell around a copy of its DNA that survives heat, drying and radiation for years. It basically builds a bunker and naps through the apocalypse. Plot twist for Acheron: a cell deciding to sporulate is a big fate decision that could mess with a stored bit.

Why Acheron picked it: stable, well-mapped, and easy to engineer. The project\'s toggle switch is designed to run inside it.`,
      memory: 'B. subtilis = the Boy Scout of bacteria. Always prepared (spores), always helpful (natto), never causes trouble.',
      examTip: 'Do not confuse it with E. coli, the other lab favorite. The tea: E. coli is Gram-negative, B. subtilis is Gram-positive. Different walls, different tools, different quirks.',
      facts: ["Genome about 4.2 Mb", "About 4,100 genes", "Gram-positive", "Naturally competent", "Makes endospores when starved", "Doubles in about 20 to 30 min"]
    },
    {
      id: 'cell-membrane', title: 'The Cell Membrane', tags: ['cell'],
      chain: ["Lipid bilayer wraps the cell", "Oily core blocks charged stuff", "Proteins act as doors", "Pumps and channels", "Controlled gate = life"],
      blurb: 'Okay, so the membrane is the bouncer with a guest list. It decides who goes in, who goes out, and who gets thrown out on their ear.',
      detail: `The cell membrane is the phospholipid bilayer from the lipids concept, now decorated with proteins. Think of it as a <strong>fluid mosaic</strong>: lipids slide around like a crowd on a dance floor, and proteins float in them like boats.

Because the middle of the bilayer is oily, here is who gets in:
• Small nonpolar stuff (O2, CO2) slips through easily. No ID required.
• Charged stuff (ions) and big polar molecules are blocked. Not on the list.

So the cell installs doors:
• <strong>Channels</strong>: open tunnels for ions, no energy needed. The side door.
• <strong>Carrier proteins</strong>: grab a specific molecule and ferry it across. Personal escort service.
• <strong>Pumps</strong>: burn ATP to push things UPHILL against the crowd. The bouncers who physically carry people in.

Plot twist: all this control creates a voltage across the membrane (inside about -100 mV in bacteria). And since bacteria have no mitochondria, the membrane is also where the energy factory runs. The whole electron transport chain sits right in it. The bouncer is also the power plant.`,
      memory: 'Membrane = nightclub with a velvet rope. Channels are the side door for VIPs, pumps are the bouncers who physically carry people in.',
      examTip: 'Passive transport goes downhill (from crowded to empty) and costs nothing. Active transport goes uphill and costs ATP. That one distinction is half of cell biology, so tattoo it on your brain.',
      facts: ["Phospholipid bilayer", "Fluid mosaic model", "Channels = passive", "Pumps = active, use ATP", "Bacterial energy chain sits in the membrane"]
    },
    {
      id: 'diffusion-osmosis', title: 'Diffusion and Osmosis', tags: ['cell'],
      chain: ["Molecules jiggle randomly", "They spread out", "Crowded to empty, no energy", "Water does it too: osmosis", "Cells swell or shrink"],
      blurb: 'Okay, so nobody is steering. Molecules just jiggle randomly, and the result is that everything spreads out evenly. Chaos accidentally makes order.',
      detail: `<strong>Diffusion</strong> is random jiggling (Brownian motion) with a side effect: stuff drifts from crowded places to empty places. No energy, no plan. Like people leaving a packed elevator the second the door opens.

How fast, though? Typical distance covered scales with the square root of time. For a protein inside a bacterium (diffusion constant about 7 um squared per second), crossing 1 micrometer takes about <strong>0.07 seconds</strong>. That is why a bacterium\'s insides are well mixed: nothing is far away. Everybody lives next door.

<strong>Osmosis</strong> is diffusion of water across a membrane that blocks the solutes (the dissolved stuff). Water is the nosy neighbor:
• Water flows toward the side with MORE dissolved stuff.
• Put a cell in pure water and water rushes in, the cell swells and can burst. Pop.
• Put it in very salty water and water rushes out, the cell shrivels. Raisin mode.

Bacteria survive because their cell wall acts like a tough bag that stops them from bursting. Walls to the rescue.`,
      memory: 'Diffusion = a drop of food coloring in water. Osmosis = water sneaking toward whoever has more sugar, because it is nosy.',
      examTip: 'In osmosis it is the WATER that moves, not the solute (because the membrane blocks the solute). Water goes to the saltier side. Water follows the gossip.',
      facts: ["Diffusion needs no energy", "Water moves toward higher solute", "Protein crosses 1 um in about 0.07 s", "Cell wall stops bursting", "Brownian motion = random jiggle"]
    },
    {
      id: 'atp-energy-currency', title: 'ATP, the Energy Currency', tags: ['cell'],
      chain: ["Cells need energy", "Food gets burned slowly", "Energy recharges ADP to ATP", "ATP is spent back to ADP", "Constant recycling"],
      blurb: 'Okay, so ATP is the cash of the cell. Nobody pays at the store with gold bars (sugar). You exchange them for cash first.',
      detail: `<strong>ATP</strong> = adenosine triphosphate: an adenine base, a ribose sugar, and <strong>three phosphates</strong> in a row.

Here is the tea on why it stores energy: the three phosphates are all negative, so they repel each other like three people stuck in an elevator who really do not like each other. Snap off the last one (hydrolysis) and the tension releases about <strong>30.5 kJ/mol</strong> (more in real cells). Ahh, breathing room.

ATP + H2O -> ADP + Pi + energy
The reverse costs the same energy, and cells pay it by burning food. Food is the paycheck, ATP is the cash.

Numbers that shock people:
• A cell holds only about 1 to 5 mM of ATP. Tiny wallet. It is used and rebuilt within seconds to minutes.
• A human recycles roughly their own body weight in ATP every day. Plot twist: you do not store it, you just spend and refill nonstop.

ATP pays for: building polymers (proteins, DNA), running pumps, moving flagella (the little spinning tails). Even maintaining a stored bit in a living cell costs ATP. Memory is not free, even for bacteria.`,
      memory: 'ATP is a charged battery, ADP is the flat one. Food is the charger. And you do not stash batteries, you swap them constantly.',
      examTip: 'The energy is not "in the bond". It comes from the whole package of products being more stable than ATP. Breaking bonds always costs energy; the release comes from what forms afterward. Common myth, now you know the real tea.',
      facts: ["ATP = adenine + ribose + 3 phosphates", "Hydrolysis about -30.5 kJ/mol", "Cell holds about 1 to 5 mM", "Recycled in seconds to minutes", "Mg2+ needed"]
    },
    {
      id: 'metabolism-respiration', title: 'Metabolism: Glycolysis to Respiration', tags: ['cell'],
      chain: ["Glucose comes in", "Glycolysis splits it (2 ATP net)", "Krebs cycle strips electrons", "Electron transport pumps H+", "ATP synthase makes about 30 ATP"],
      blurb: 'Okay, so this is how a cell turns a sugar cube into ATP. A four-act drama with a spinning turbine at the end. Grab popcorn.',
      detail: `<strong>Metabolism</strong> = all the chemical reactions in a cell. The headline act is turning glucose into ATP.

<strong>Act 1, glycolysis</strong> (cytoplasm): one glucose (6 carbons) gets split into 2 pyruvate (3 carbons each). Net gain: <strong>2 ATP</strong> + 2 NADH. No oxygen needed. The opening act works without a stage.

<strong>Act 2, Krebs cycle</strong>: pyruvate is torn apart into CO2, and the high-energy electrons are collected onto carriers (NADH, FADH2). Think of it as pickpocketing the sparks.

<strong>Act 3, electron transport chain</strong>: those electrons run down a chain of proteins in the membrane, like a hot potato. Each step pumps H+ across the membrane, building up a gradient (like water piling up behind a dam).

<strong>Act 4, ATP synthase</strong>: H+ rushes back through this tiny rotary turbine and it spins, making ATP. Yes, a real spinning motor inside you. Total: about <strong>30 ATP per glucose</strong>.

Overall: C6H12O6 + 6 O2 -> 6 CO2 + 6 H2O + energy.

No oxygen? Plot twist: <strong>fermentation</strong> keeps glycolysis alive and gives only the 2 ATP. Survival mode, not luxury mode. B. subtilis can do both.`,
      memory: 'Glycolysis = chopping the log. Krebs = collecting the sparks. Electron transport = the dam. ATP synthase = the turbine that spins out the cash.',
      examTip: 'In bacteria there are no mitochondria. The electron transport chain and ATP synthase sit in the cell membrane instead. The membrane is doing double duty again.',
      facts: ["Glycolysis nets 2 ATP", "Respiration about 30 ATP per glucose", "Glycolysis needs no O2", "ATP synthase is a rotary motor", "Bacteria do it at the membrane"]
    },
    {
      id: 'binary-fission-growth', title: 'Cell Division and Growth', tags: ['cell'],
      chain: ["Copy the chromosome", "Cell grows longer", "A wall forms in the middle", "Two daughter cells", "Growth doubles each round"],
      blurb: 'Okay, so bacteria multiply by splitting in two. The math is exponential, and the sharing of molecules between daughters is anything but fair.',
      detail: `Bacteria divide by <strong>binary fission</strong>: copy the chromosome, grow longer, build a wall (septum) across the middle, split. Basically a very organized breakup where both sides keep the name.

Growth is exponential: <strong>N = N0 x 2^(t / td)</strong>.
• One cell, doubling every 20 minutes, for 10 hours: 30 doublings = 2^30 = about <strong>1 billion cells</strong>. From one cell. Overnight. Wild.
• Lose 98 out of 100 cells (only 2 survive)? It takes just log2(50) = about <strong>5.6 doublings</strong> to be back to 100. Roughly two hours at 20 min each. Bacteria bounce back fast.

Now the actual gossip: each division splits the contents of the mother cell between two daughters. DNA is copied precisely, but loose molecules (proteins, RNAs, plasmids, which are little extra DNA rings) are just divided by chance. One daughter may end up with a few more than the other. Sibling rivalry, built into the system. This noisy handing-down is a key challenge for storing a bit in a cell.

Plot twist on speed: in rich conditions, B. subtilis starts a new round of DNA copying before the last one finishes, so it can divide faster than it can copy its DNA once through. It starts the next chapter before finishing this one.`,
      memory: 'Binary fission = splitting a candy bar. Equal-ish halves, but one side always has slightly more peanuts.',
      examTip: 'Exponential growth is shocking. Do the powers of 2: 2^10 = 1024, 2^20 = about a million, 2^30 = about a billion. Ten doublings is a thousand-fold. Memorize these and impress everyone.',
      facts: ["N = N0 x 2^(t/td)", "2^10 = 1,024", "2^20 = about 1 million", "2^30 = about 1 billion", "Contents split by chance"]
    }
  ]
},
{
  id: 'nucleic', icon: '🧬', title: 'DNA & RNA',
  subtitle: 'The recipe book, the photocopier, and the sticky note.',
  concepts: [
    {
      id: 'nucleotides', title: 'Nucleotides, the Letters', tags: ['dna'],
      chain: ["Sugar + base + phosphate", "Four bases: A T G C", "Link into a strand", "Order = the message", "Backbone is negative"],
      blurb: 'Okay, so DNA is just a four-letter alphabet. That is it. Each letter is a tiny molecule with three parts, and plot twist: the ORDER of the letters is the entire story of you.',
      detail: `Okay, so let me introduce the cast. A <strong>nucleotide</strong> is one letter of DNA, and every single one has three parts:
• A <strong>sugar</strong> (deoxyribose in DNA), the body.
• A <strong>phosphate</strong>, the connector with the negative charge and the attitude.
• A <strong>base</strong>, the personality. Pick one of four: <strong>A</strong> (adenine), <strong>T</strong> (thymine), <strong>G</strong> (guanine), <strong>C</strong> (cytosine).

Now, the bases come in two families. Think of them as two cliques:
• <strong>Purines</strong> (A, G): two rings. The big kids.
• <strong>Pyrimidines</strong> (C, T): one ring. The small kids.

Here is how they hook up. Nucleotides link into a strand by condensation (a reaction where water gets kicked out): the phosphate of one grabs the sugar of the next. That link is a <strong>phosphodiester bond</strong>. The result is a sugar-phosphate backbone with the bases sticking out like gossipy neighbors leaning out of windows. And the strand has a direction: a <strong>5\' end</strong> and a <strong>3\' end</strong>. It is a one-way street.

Now the juicy math. Four letters means 2 bits per base (4 options = 2 bits). A million bases is 2 million bits. That is why DNA is such a tempting hard drive, and why Acheron\'s whole idea is not crazy.`,
      memory: 'Purines are PURe As Gold (A and G). Pyrimidines are CUT the PY (C, U, T). Say it with me: "Pure As Gold, Cut the Pie". Dramatic? Yes. Unforgettable? Also yes.',
      examTip: 'The strand has a direction, and it is not up for debate. 5\' to 3\' is the only way anything gets read or built. Forget this and replication and transcription make zero sense.',
      facts: ["Bases: A, T, G, C", "Purines: A, G", "Pyrimidines: C, T", "Phosphodiester backbone", "5' to 3' direction", "4 letters = 2 bits per base"]
    },
    {
      id: 'double-helix', title: 'The Double Helix', tags: ['dna'],
      chain: ["Two strands run opposite", "A pairs with T (2 H-bonds)", "G pairs with C (3 H-bonds)", "They twist into a helix", "Copy one, rebuild the other"],
      blurb: 'Okay, so two strands are basically hugging, held together by hundreds of weak hydrogen bonds. The tea: because of the pairing rule, each strand is a full backup of the other. Clingy, but useful.',
      detail: `So DNA is two strands wound into a helix, and plot twist, they run in <strong>opposite directions</strong> (antiparallel). Like two people walking toward each other on a spiral staircase.

The pairing rule, and it is strict, no matchmaking allowed:
• <strong>A pairs with T</strong> (2 hydrogen bonds). A casual couple.
• <strong>G pairs with C</strong> (3 hydrogen bonds). The committed couple.

So if one strand reads ATGC, the other reads TACG. Each strand is a perfect backup of the other. More G-C means more H-bonds and a tougher helix, so G-C rich DNA is the stubborn one at the party.

Numbers worth keeping (Watson and Crick, 1953, with crucial data from Rosalind Franklin\'s Photo 51. Yes, the credit drama is real, go look it up):
• Width: 2 nm
• Distance between base pairs: 0.34 nm
• About 10.5 base pairs per full turn

Now do the math on the B. subtilis genome: 4.2 million bp x 0.34 nm = about <strong>1.4 mm</strong> of DNA. Inside a cell a couple of micrometers long. That is like stuffing a 1000-meter rope into a 1-meter box. Cells fold it up super tight and it all still works. Absolute packing wizards.`,
      memory: 'A-T is "Apple Tree", G-C is "Grass Cow". Or: AT has 2 bonds (a short word), GC has 3. Weakest link in the gossip chain: A-T.',
      examTip: 'The bases pair across the middle with H-bonds (weak, can unzip). The backbone is covalent (strong). So it is easy to open for reading and hard to break by accident. Zipper in the middle, steel cables on the sides.',
      facts: ["A pairs with T (2 H-bonds)", "G pairs with C (3 H-bonds)", "2 nm wide", "0.34 nm per base pair", "10.5 bp per turn", "Antiparallel strands"]
    },
    {
      id: 'dna-replication', title: 'DNA Replication', tags: ['dna'],
      chain: ["Helicase unzips", "Primase drops a starter", "Polymerase builds the new strand", "It proofreads as it goes", "Two copies, each half old"],
      blurb: 'Okay, so this is the photocopier. It is fast, it checks its own work like a nervous intern, and it STILL slips up about once per billion letters.',
      detail: `Before a cell divides, it has to copy ALL of its DNA. No pressure.

Meet the crew, they each have a very specific attitude:
• <strong>Helicase</strong>: the zipper puller. Unzips the two strands.
• <strong>Primase</strong>: lays down a short RNA starter, because polymerase is a diva that cannot start from nothing.
• <strong>DNA polymerase</strong>: the star. Reads one strand and builds the partner, but ONLY in the 5\' to 3\' direction. Picky, picky.
• <strong>Ligase</strong>: the glue person. Seals the gaps.

Plot twist: because polymerase only goes one way, one new strand gets built smoothly (the <em>leading</em> strand) and the other gets built in short pieces called <strong>Okazaki fragments</strong> (the <em>lagging</em> strand). Same job, one of them is just a mess.

Result: each new double helix has one OLD strand and one NEW strand. This is <strong>semi-conservative</strong> replication (Meselson and Stahl proved it in 1958). Every copy keeps half of the original. Sentimental.

Numbers, because I know you love them:
• Speed: about 1,000 nucleotides per second in bacteria.
• Raw error rate: about 1 in 10^5. After proofreading and mismatch repair: about <strong>1 in 10^9 to 10^10</strong>. It checks, then it checks the check.
• Copying the whole B. subtilis chromosome takes roughly 40 minutes, starting from one origin and heading outward in two directions.`,
      memory: 'Replication = a zipper that gets unzipped and re-zipped with a fresh strand glued to each half. Each new zipper keeps half of the old one. Hand-me-down jacket, but make it genetic.',
      examTip: 'Polymerase can only add to the 3\' end. This ONE limit is why one strand gets built in pieces. It is a favorite quiz question, so tattoo it on your brain.',
      facts: ["Semi-conservative", "About 1,000 nt/s in bacteria", "Error rate about 1 in 10^9 after repair", "Helicase unzips", "Okazaki fragments on lagging strand", "Whole chromosome about 40 min"]
    },
    {
      id: 'rna-vs-dna', title: 'RNA vs DNA', tags: ['dna'],
      chain: ["DNA is the archive", "RNA is the working copy", "Ribose, not deoxyribose", "Uracil replaces T", "Short-lived and single-stranded"],
      blurb: 'Okay, so DNA is the vault where the master copy lives. RNA is the sticky note you carry to the kitchen, read once, and throw away.',
      detail: `Here is the rivalry. DNA and RNA are cousins, but they could not be more different in personality.
• <strong>Sugar</strong>: RNA has ribose (one extra -OH), DNA has deoxyribose. One tiny extra group, and it changes everything.
• <strong>Base</strong>: RNA uses <strong>U</strong> (uracil) instead of T. Same energy, different name tag.
• <strong>Strands</strong>: RNA is usually single-stranded. It folds into shapes instead, like a lone wolf doing origami.
• <strong>Lifetime</strong>: RNA is fragile. That extra -OH makes it easy to break. In bacteria, a typical mRNA lasts only a few minutes. Gone before the gossip gets cold.

Now meet the RNA family, all with different jobs:
• <strong>mRNA</strong>: the messenger. The message copied from a gene.
• <strong>tRNA</strong>: the delivery driver. The adapter that carries an amino acid to the ribosome.
• <strong>rRNA</strong>: the builder. Makes the ribosome itself. Most of the RNA in a cell.
• <strong>Small regulatory RNAs</strong>: the backseat drivers. They can block or tune other genes.

The tea on why a short life is a FEATURE: a quickly-decaying message means the cell can turn a gene OFF fast. But it also means anything built on RNA "memory" disappears quickly. For a long-term bit, the cell needs something steadier than RNA.`,
      memory: 'DNA = the original recipe locked in a safe. RNA = a photocopy you scribble on, use once, and bin.',
      examTip: 'In RNA, A pairs with U, not T. If a question has a U in it, congrats, you are looking at RNA.',
      facts: ["RNA has ribose", "U replaces T", "Usually single-stranded", "mRNA lasts minutes in bacteria", "tRNA carries amino acids", "rRNA builds ribosomes"]
    },
    {
      id: 'transcription', title: 'Transcription', tags: ['dna', 'molbio'],
      chain: ["RNA polymerase lands on promoter", "Unwinds the DNA", "Reads the template strand", "Builds mRNA 5' to 3'", "Stops at the terminator"],
      blurb: 'Okay, so this is copying a gene into RNA. A polymerase hops onto the DNA at just the right spot, reads, writes, and leaves. Quick in, quick out.',
      detail: `Transcription = DNA gene -> RNA copy. Somebody has to take notes from the vault, and this is how.

Here is how it goes in bacteria:
1. A <strong>sigma factor</strong> (the tour guide) helps <strong>RNA polymerase</strong> find the <strong>promoter</strong>, a landing strip upstream of the gene.
2. The DNA opens up locally into a "bubble".
3. RNA polymerase reads the template strand and builds a matching RNA, adding about <strong>40 to 80 nucleotides per second</strong>.
4. It hits a <strong>terminator</strong>, usually an RNA sequence that folds into a hairpin, and falls off. End of shift.

Now for the juicy part, the important gossip: it does NOT run smoothly. Genes tend to fire in <strong>bursts</strong>. A bunch of mRNAs, then silence. Then another bunch. That makes the number of proteins in a cell fluctuate randomly from cell to cell. We call that noise, and it ends up being the villain of the Acheron story.

And a fun detail: RNA polymerase is not a gentle reader. It is a motor that pulls DNA through itself while making RNA. Less librarian, more tiny angry conveyor belt.`,
      memory: 'Transcription = TRANScribe = copy in the SAME language (DNA to RNA are both nucleic acids). Translation = switch language (RNA to protein). Same-language note taking versus actual interpreter.',
      examTip: 'The promoter is NOT part of the RNA. It is the landing strip upstream. Promoter strength decides how often the polymerase lands, so a strong promoter is a busy airport.',
      facts: ["RNA pol reads the template", "Sigma factor finds the promoter", "About 40 to 80 nt/s", "Terminator stops it", "Genes fire in bursts"]
    },
    {
      id: 'translation', title: 'Translation', tags: ['dna', 'protein'],
      chain: ["Ribosome grabs mRNA", "Reads 3 letters at a time", "tRNA brings amino acids", "Peptide bonds link them", "A protein pops out"],
      blurb: 'Okay, so this is the factory floor. The ribosome reads the RNA message three letters at a time and builds a protein out of amino acids. Assembly line, but make it molecular.',
      detail: `Translation turns mRNA into protein. The message finally becomes a THING.

The code, in short:
• Every 3 bases = a <strong>codon</strong>. 4 letters taken 3 at a time = 4^3 = <strong>64 codons</strong>.
• 61 codons specify one of 20 amino acids. 3 are <strong>stop</strong> signals (UAA, UAG, UGA).
• <strong>AUG</strong> is the start codon and codes for methionine. The "action!" of the cell.
• Several codons code for the same amino acid. This is called <strong>redundancy</strong> (or degeneracy). The code has backups for its backups.

The process, step by step:
1. The ribosome binds the mRNA (in bacteria at a spot called the <strong>ribosome binding site</strong>, or Shine-Dalgarno).
2. Each <strong>tRNA</strong> carries one amino acid and matches its anticodon (its little name tag) to the mRNA codon.
3. The ribosome links the amino acids with peptide bonds.
4. At a stop codon, the protein is released. Order up!

Speed: about 15 to 20 amino acids per second in bacteria.

Plot twist, the bacteria shortcut: no nucleus means ribosomes start translating an mRNA while it is STILL being transcribed. The note is being read before the ink is dry.`,
      memory: 'Codon table cheat: AUG = Start, UAA / UAG / UGA = Stop (think "U Are Away", "U Are Gone", "U Go Away"). The stop codons are all rude.',
      examTip: 'Redundancy means a mutation in the third base of a codon is often "silent": it changes the DNA but not the protein. The gossip changed, the story did not.',
      facts: ["Codon = 3 bases", "64 codons, 20 amino acids", "AUG = start", "UAA, UAG, UGA = stop", "About 15 to 20 aa/s", "Bacteria translate while transcribing"]
    },
    {
      id: 'dna-damage-repair', title: 'DNA Damage and Repair', tags: ['dna'],
      chain: ["DNA gets hit", "UV, chemicals, copy errors", "Cell senses the damage", "Repair crews swarm", "Failure means mutation or death"],
      blurb: 'Okay, so DNA is under attack ALL day. Luckily the cell carries a whole emergency crew. This is the closest thing biology has to a self-healing hard drive.',
      detail: `DNA gets damaged constantly. It is basically the celebrity of the cell, and the paparazzi never stop:
• <strong>UV light</strong> welds neighboring T\'s together into <strong>thymine dimers</strong>. Sunburn, but molecular.
• <strong>Oxidation</strong> by reactive oxygen turns G into 8-oxoG.
• <strong>Deamination</strong>: C spontaneously turns into U. It just... changes its mind.
• <strong>Double-strand breaks</strong>: both strands snap. The worst one. Code red.

Now meet the repair crews:
• <strong>Mismatch repair</strong>: the proofreader. Fixes copy errors right after replication.
• <strong>Base excision repair</strong>: cuts out a single bad base. Tweezers.
• <strong>Nucleotide excision repair</strong>: cuts out a whole patch (fixes UV damage). Scissors.
• <strong>Homologous recombination</strong>: uses the sister copy as a template to fix breaks. Calling the backup.
• <strong>SOS response</strong> (bacteria): a panic mode that turns on repair genes. B. subtilis has one too. Everyone to their stations!

Gossip hall of fame: <em>Deinococcus radiodurans</em> survives about 5,000 Gy of radiation. A dose of about 5 Gy kills a human. This bacterium shatters its genome into pieces and stitches it back together like nothing happened. Unbothered.

And this is exactly why Acheron\'s "self-healing" pitch is interesting: the data lives in something that already fixes itself.`,
      memory: 'Repair crews, by speed: spellcheck (mismatch), eraser (base excision), cut and patch (nucleotide excision), call the backup copy (recombination).',
      examTip: 'Repair needs a template. With two strands, the intact one guides the fix. A double-strand break needs the sister chromosome. No backup = mutation. Always keep a backup, kids.',
      facts: ["UV makes thymine dimers", "C can become U by deamination", "SOS response in bacteria", "D. radiodurans survives 5,000 Gy", "Human dies at about 5 Gy", "Homologous recombination uses a template"]
    }
  ]
},
{
  id: 'proteins', icon: '🔩', title: 'Proteins',
  subtitle: 'The workers. They fold, they catch, they cut, they switch genes on and off.',
  concepts: [
    {
      id: 'amino-acids', title: 'Amino Acids', tags: ['protein'],
      chain: ["Same handle on every one", "Central carbon + NH2 + COOH + H", "Plus a unique R group", "R group sets personality", "20 standard types"],
      blurb: 'Okay, so there are twenty building blocks with the same handle and a different tool on the end. The tool decides everything. The handle is boring, the tool is the drama.',
      detail: `Every amino acid has the same basic frame around a central carbon. Same chassis, different paint job:
• an <strong>amino group</strong> (-NH2)
• a <strong>carboxyl group</strong> (-COOH)
• a hydrogen
• a variable <strong>R group</strong> (side chain)

The R group is the personality. Twenty versions, and we can sort them by their chemistry like a high school cafeteria:
• <strong>Nonpolar</strong> (hate water): leucine, valine, alanine... They hide in a protein\'s core like introverts avoiding the party.
• <strong>Polar</strong> (like water): serine, threonine... They sit on the surface and mingle.
• <strong>Charged</strong>: lysine and arginine (positive), aspartate and glutamate (negative). They grab DNA, bind ions, and make active sites. The social butterflies with strong opinions.
• <strong>Special</strong>: cysteine (-SH makes disulfide bridges), glycine (tiny, flexible), proline (kinks chains). The weirdos, and we love them.

Quick math: average mass is about 110 daltons each. So a 300-amino-acid protein weighs about 33,000 Da, or 33 kDa.`,
      memory: 'Amino acid = a Swiss-army handle. Same grip on every one, but swap the tool on the end (knife, saw, scissors).',
      examTip: 'Positive amino acids (lysine, arginine) are drawn to negative DNA. Opposites attract! That is how many DNA-binding proteins hold on.',
      facts: ["20 standard amino acids", "Backbone: NH2, COOH, H, R", "Average about 110 Da", "Lys and Arg are positive", "Asp and Glu are negative", "Cys makes disulfide bridges"]
    },
    {
      id: 'peptide-bonds', title: 'Peptide Bonds', tags: ['protein'],
      chain: ["Amino acid 1 + amino acid 2", "COOH meets NH2", "Water leaves (condensation)", "Peptide bond forms", "Chain grows from N to C"],
      blurb: 'Okay, so this is the glue between amino acids. It is a condensation reaction (water gets kicked out), and it is how the protein chain gets made.',
      detail: `A <strong>peptide bond</strong> connects the carboxyl group of one amino acid to the amino group of the next, and a water molecule gets evicted in the process (condensation). Goodbye, water.

How big is the chain?
• Two amino acids = dipeptide.
• A few = peptide.
• Many (50+) = polypeptide, which folds into a protein.

The tea on how this bond behaves:
• The chain has direction: it starts at the <strong>N-terminus</strong> (free amino end) and finishes at the <strong>C-terminus</strong> (free carboxyl end). Front door and back door.
• Plot twist: the peptide bond is <strong>rigid and flat</strong>, because of partial double-bond character. It does not flex. The chain can only bend at the other two joints around each carbon.
• Stable. It does not break on its own in water (that needs hydrolysis, helped by enzymes or acid). Loyal to the end.

And the ribosome? It forms about 15 to 20 of these every second. Tireless.`,
      memory: 'N-terminus to C-terminus = "North to Ciao". Proteins are always built starting at N and ending with C.',
      examTip: 'A protein is a chain of amino acids with DIRECTION. The sequence is always written from N to C. Never backwards.',
      facts: ["Condensation reaction", "N-terminus to C-terminus", "Rigid and planar", "Many peptide bonds = polypeptide", "Made by the ribosome"]
    },
    {
      id: 'protein-structure', title: 'Four Levels of Protein Structure', tags: ['protein'],
      chain: ["Primary: the sequence", "Secondary: helices and sheets", "Tertiary: full 3D fold", "Quaternary: multi-chain team", "Shape = function"],
      blurb: 'Okay, so a protein\'s shape IS its job. There are four levels, from a plain string of letters all the way to a fully assembled machine.',
      detail: `Same reason the shape of a key matters: a key with the wrong shape opens nothing. Here are the four layers, from boring to glamorous:

• <strong>Primary</strong>: the amino acid sequence. Just the string. The raw gossip.
• <strong>Secondary</strong>: local patterns held by hydrogen bonds. <strong>Alpha helices</strong> (spirals) and <strong>beta sheets</strong> (zig-zag pleats).
• <strong>Tertiary</strong>: the whole chain folds into one 3D blob. Held by:
  • the hydrophobic effect (oily residues bury in the core)
  • ionic bonds and H-bonds
  • disulfide bridges (S-S between cysteines)
• <strong>Quaternary</strong>: several chains assemble into a team. Hemoglobin = 4 chains.

Not every protein has all four levels. Many DNA-binding repressors work as dimers (two copies stuck together), which matters for switches later.

Now the scary part. A protein\'s function lives in the 3D shape. Change one amino acid and the whole fold can fail. Sickle-cell disease is ONE single swapped amino acid (a glutamate replaced by valine) in hemoglobin. One typo, whole different story.`,
      memory: '1-2-3-4: sequence (the String), local shapes (the Springs), full shape (the Sculpture), team of sculptures (the Squad).',
      examTip: 'The sequence alone determines the structure (Anfinsen\'s principle). That is why a gene sequence can predict a protein\'s shape. AlphaFold (2020 to 2021) made that practical, and honestly, it was a big deal.',
      facts: ["Primary = sequence", "Alpha helix and beta sheet", "Tertiary = 3D fold", "Quaternary = multiple chains", "Hemoglobin has 4 chains", "Sickle cell = one amino acid swap"]
    },
    {
      id: 'folding-chaperones', title: 'Folding, Denaturation and Chaperones', tags: ['protein'],
      chain: ["Chain leaves the ribosome", "Oily bits bury inside", "Folds in milliseconds to seconds", "Heat or acid unfolds it", "Chaperones rescue the stuck ones"],
      blurb: 'Okay, so folding is quick, fragile, and occasionally goes very wrong. Boil an egg and you are literally watching proteins unfold in real time.',
      detail: `A newly made protein chain folds all by itself, mostly driven by the hydrophobic effect (oily bits run away from water and hide inside). Typical time: <strong>milliseconds to seconds</strong>.

Here is the head-scratcher, <strong>Levinthal\'s paradox</strong>: a 100-amino-acid chain has an astronomical number of possible shapes. If it tried them one at a time it would take longer than the age of the universe. Yet it folds in a blink. The tea: folding follows a funnel downhill, not random guesses. It rolls toward the answer like a marble in a bowl.

<strong>Denaturation</strong>: heat, extreme pH or chemicals break the weak bonds and the protein unravels. Total meltdown.
• Cooking an egg: the clear white (albumin) becomes white and solid. Permanent. No take-backs.

Now enter the <strong>chaperones</strong> (like GroEL/GroES and DnaK in bacteria). These are the helpers that give a stuck protein a private room to try again. Many are called <strong>heat shock proteins</strong>, because the cell makes extra when it gets heated. Panic mode, activated.

Sad side plot: misfolded proteins can clump together. In people, that clumping is linked to diseases like Alzheimer\'s.`,
      memory: 'Fold = origami with no hands. Chaperone = the friend who holds the door while you try again.',
      examTip: 'Denaturation breaks the weak bonds (levels 2, 3, 4), NOT the strong peptide bonds (level 1). The chain stays, the shape goes. The string survives, the sculpture does not.',
      facts: ["Folds in ms to s", "Hydrophobic effect drives it", "Heat denatures", "Peptide bonds survive denaturation", "GroEL and DnaK are chaperones", "Levinthal's paradox"]
    },
    {
      id: 'enzymes', title: 'Enzymes', tags: ['protein'],
      chain: ["Substrate meets active site", "Fits like a flexible glove", "Strains the bond", "Product released", "Enzyme ready again"],
      blurb: 'Okay, so enzymes are the cell\'s speed-up crew. They do millions of jobs per second and never get used up. Overachievers.',
      detail: `An <strong>enzyme</strong> is a protein (sometimes RNA) that catalyzes a reaction, which is a fancy way of saying it makes things happen way faster. The molecule it works on is the <strong>substrate</strong>. It sits in the <strong>active site</strong>, a pocket that fits it.

How the fit works:
• Old model: <strong>lock and key</strong>. Rigid, very 1890s.
• Better model: <strong>induced fit</strong>. The enzyme bends to hug the substrate, like a handshake that turns into a hug.

Why it works: the active site strains the substrate toward the transition state (the awkward in-between moment of the reaction), so the activation energy drops. Basically, it pushes the reaction over the hill.

Speeds (turnover per second per enzyme), and these are wild:
• Typical: 10 to 1,000.
• Carbonic anhydrase: about 10^6.
• Catalase: about 4 x 10^7 per second. Yes, forty million. Per second.

Two key numbers to know:
• <strong>Km</strong>: the substrate concentration at half the top speed. Low Km = grabs substrate well. A clingy enzyme.
• <strong>Vmax</strong>: top speed when all enzymes are busy. Everyone clocked in.

Names usually end in <strong>-ase</strong> (polymerase, helicase, ligase, lactase). Each enzyme is picky: one job, one substrate. No side hustles.`,
      memory: 'Enzyme = a chef\'s knife. Cuts one thing perfectly, never gets used up, and works faster than any human.',
      examTip: 'Enzymes do not change the equilibrium or the direction. They only speed up how fast you get there. Same destination, faster Uber.',
      facts: ["Active site binds the substrate", "Induced fit", "Names end in -ase", "Catalase about 4 x 10^7 per s", "Km = half-max substrate", "Not used up"]
    },
    {
      id: 'enzyme-regulation', title: 'Enzyme Regulation and Feedback', tags: ['protein'],
      chain: ["Cell must control speed", "Inhibitor blocks the enzyme", "Allosteric site tweaks it", "End product shuts the first step", "Feedback inhibition"],
      blurb: 'Okay, so cells cannot run every enzyme flat out. They have dimmer switches, and the smartest one is when the product tells its own factory to stop. Self-control, finally.',
      detail: `There are a few ways to turn an enzyme down or up. Meet the saboteurs and the managers:
• <strong>Competitive inhibitor</strong>: looks like the substrate and fights for the active site. An impostor in your seat. Fix: add more substrate and crowd it out.
• <strong>Non-competitive inhibitor</strong>: binds somewhere else and bends the enzyme out of shape. More substrate does not help. The damage is already done.
• <strong>Allosteric regulation</strong>: a molecule binds a separate site and flips the enzyme between active and inactive. This is a switch. Click.
• <strong>Covalent modification</strong>: stick a phosphate on (phosphorylation) to turn it on or off. A little sticker that says "go" or "stop".

And the classic, the one everyone talks about: <strong>feedback inhibition</strong>. In a pathway A -> B -> C -> D, if D piles up it shuts off the enzyme at the first step. It is a thermostat made of molecules: enough product, stop making more. The factory reads its own inventory.

A little teaser of what comes later. Switches in genes work on the same logic: one thing turning another down, and loops that hold a state. Keep this in your back pocket.`,
      memory: 'Competitive = someone takes your seat. Non-competitive = someone breaks the chair. Allosteric = someone flips the light switch.',
      examTip: 'More substrate beats a competitive inhibitor but NOT a non-competitive one. Know this one, it is a frequent question.',
      facts: ["Competitive: fights for active site", "Non-competitive: binds elsewhere", "Allosteric: remote switch", "Feedback inhibition = thermostat", "Phosphorylation toggles activity"]
    }
  ]
},
{
  id: 'genetics', icon: '🧫', title: 'Genetics',
  subtitle: 'Genes, traits, typos, and how bacteria swap DNA like trading cards.',
  concepts: [
    {
      id: 'genes-and-alleles', title: 'Genes and Alleles', tags: ['genetics'],
      chain: ["DNA is a long string", "A gene is one useful stretch", "Gene codes for a protein or RNA", "Versions are alleles", "Genome = all the genes"],
      blurb: 'Okay, so a gene is one chapter of the recipe book. The genome is the whole book, gossip and all. And alleles? Those are the different editions of the same chapter, because apparently nobody can agree on one version of the story.',
      detail: `Okay, so the tea on <strong>genes</strong>. A gene is a stretch of DNA that codes for a functional product. Usually that is a protein, but sometimes it is a functional RNA that just does its own thing.

Plot twist: size is not what matters here. Packing is.
• <em>B. subtilis</em>: about 4,100 genes in 4.2 million base pairs. This bacterium is a minimalist. Roughly 88% of its DNA codes for something. Barely any filler.
• Humans: about 20,000 protein-coding genes in 3 billion base pairs. Most of it is NOT coding. We are basically a hoarder with a huge garage full of boxes nobody has labeled.

Now meet the cast. A bacterial gene has parts, and each one has a job:
• <strong>Promoter</strong>: the landing pad where the polymerase (the enzyme that copies DNA into RNA) shows up. No landing pad, no party.
• <strong>Ribosome binding site</strong>: the spot where the protein-making machine grabs the message and says "start here."
• <strong>Coding sequence</strong>: the actual recipe, from AUG (the start) to a stop signal. This is the juicy part.
• <strong>Terminator</strong>: the "okay, that is enough" sign. Where the gene ends.

Now, <strong>alleles</strong>. An allele is one version of a gene. A tiny change in the sequence can give a slightly different protein. Same chapter, different edition, a few words swapped. Bacteria mostly carry one copy of each gene (that is called <strong>haploid</strong>, "half a set"). Humans carry two (<strong>diploid</strong>), one from mom and one from dad, so we get two editions and have to live with whatever they say about each other.

And the <strong>genome</strong>? That is just all the DNA a cell carries. The entire library, every book, every embarrassing draft.`,
      memory: 'Genome = the whole library. Chromosome = one shelf. Gene = one book. Allele = a different edition of that book, with different gossip on page 40.',
      examTip: 'Do not mix up gene and protein, that is the classic trap. A gene is DNA. The protein is what the gene MAKES, after transcription and translation. The recipe is not the cake.',
      facts: ["B. subtilis about 4,100 genes", "Human about 20,000 coding genes", "Allele = version of a gene", "Bacteria are haploid", "Gene = promoter + RBS + CDS + terminator"]
    },
    {
      id: 'genotype-phenotype', title: 'Genotype vs Phenotype', tags: ['genetics'],
      chain: ["Genotype = the DNA", "Environment pokes it", "Expression is regulated", "Phenotype = what you see", "Reporters make it visible"],
      blurb: 'Okay, so genotype is what is written down. Phenotype is what actually shows up to the party. In between? A ton of regulation, some environmental drama, and plain old luck.',
      detail: `Okay, so two words that sound scary and are not.

<strong>Genotype</strong> = the actual DNA sequence. The script.
<strong>Phenotype</strong> = the observable result: color, shape, behavior, glow. The performance.

And here is the tea: the script and the performance do NOT always match. The gap comes from:
• Environment (temperature, food, stress). Same actor, bad day, different show.
• Regulation (which genes are ON). The director decides who gets screen time.
• Chance. Plot twist: even two <strong>genetically identical</strong> bacteria in the same dish can behave differently, because gene expression is noisy. Twins raised in the same house, one is a goth.

So how do scientists spy on a hidden phenotype? They use <strong>reporter genes</strong>, basically a tiny snitch you wire into the cell. The classic snitch is <strong>GFP</strong> (green fluorescent protein), stolen from a jellyfish. It is 238 amino acids long and glows green under blue light. Fuse it to a promoter and the cell glows whenever that promoter is ON. It won a Nobel prize in 2008, which is a lot of credit for something that started as jellyfish glitter.

For a bit-in-a-bacterium project, the question "is this cell reading 0 or 1?" is a phenotype question. And a fluorescent reporter is the obvious way to make the cell confess.`,
      memory: 'Genotype = the recipe. Phenotype = the cake. Same recipe, different oven, and suddenly the cake is a little lopsided and everyone is whispering.',
      examTip: 'Identical genotype does NOT guarantee identical phenotype. Noise and environment matter. That one fact is the whole reason a toggle switch needs special design, so keep it close.',
      facts: ["Genotype = DNA", "Phenotype = observable trait", "GFP has 238 amino acids", "GFP comes from a jellyfish", "Reporter makes expression visible"]
    },
    {
      id: 'mutations', title: 'Mutations', tags: ['genetics', 'dna'],
      chain: ["DNA copying slips", "Letter changes", "Protein may change", "Cell may break or improve", "Passed to all descendants"],
      blurb: 'Okay, so a mutation is a typo in the DNA. Most do nothing, some wreck the place, and a lucky few actually help. Plot twist: every single one gets passed down to the kids.',
      detail: `Okay, so the copy machine is fast but it is not perfect. Sometimes it slips. Here are the types of typo:
• <strong>Substitution</strong> (point mutation): one letter swapped for another.
  • <em>Silent</em>: same amino acid anyway, thanks to redundancy. The genetic code has backups. Nobody notices.
  • <em>Missense</em>: a different amino acid. Might be a small oops, might be a big one.
  • <em>Nonsense</em>: the typo turns into a STOP codon. The protein gets cut off mid-sentence. Rude.
• <strong>Insertion or deletion</strong> (called an indel): adds or removes letters. If the number is not a multiple of 3, you get a <strong>frameshift</strong>. The reader starts grouping letters wrong, and everything after the typo turns into nonsense.

How often does it happen? By <strong>Drake's rule</strong>, DNA-based microbes mutate about <strong>0.003 mutations per genome per replication</strong>. That is roughly 1 mutation per 300 cell divisions. Sounds tiny. But a flask has billions of cells, so somebody is always messing up. It adds up fast.

Why this matters for engineered circuits, and here is the juicy part: a mutation that breaks one piece of a switch can turn it into a dead switch. And cells with a broken circuit often grow faster than cells carrying the burden of a working one. Lazy cells win. They take over the population while the hardworking ones get outcompeted. Designers fight this drama all the time.`,
      memory: 'Substitution = a typo. Insertion or deletion = a missing or extra word. Frameshift = you start reading in the wrong place, and everything after it is gibberish.',
      examTip: 'Insertions and deletions of 3 (or multiples of 3) letters keep the reading frame. Anything else causes a frameshift, and that is usually much worse than a substitution.',
      facts: ["Silent, missense, nonsense", "Frameshift = indel not divisible by 3", "Drake's rule about 0.003 per genome per division", "Mutations are inherited", "Broken circuits can outgrow working ones"]
    },
    {
      id: 'inheritance-mendel', title: 'Inheritance (Mendel and Beyond)', tags: ['genetics'],
      chain: ["Traits come in pairs", "One allele from each parent", "Dominant masks recessive", "Ratio 3 to 1", "Bacteria just clone"],
      blurb: 'Okay, so these are the classic rules for how traits get handed down. Bacteria play the game a simpler way, but the logic is worth knowing, and there is a plot twist about what else gets inherited.',
      detail: `Okay, so meet Gregor Mendel. In the 1860s this monk sat in a garden counting pea plants. Seriously. And from that he worked out the rules:
• Each trait is controlled by <strong>two alleles</strong>, one from each parent.
• <strong>Dominant</strong> alleles show up if they are present. They are the loud kid. <strong>Recessive</strong> alleles only show if both copies are recessive. They are the quiet kid, and nobody hears them otherwise.
• Cross two hybrids (Aa x Aa) and you get 1 AA : 2 Aa : 1 aa, which shows up as a <strong>3 : 1</strong> dominant to recessive ratio. Three loud, one quiet.

Now, bacteria? They skip all that drama. They are mostly haploid and reproduce by splitting in half. The daughters are <strong>clones</strong>. Same genome, minus the occasional typo. No parents arguing over whose eyes the baby got.

But here is the plot twist: there is inheritance beyond DNA. A cell also passes on its <strong>state</strong>: which proteins are sitting inside, which genes are ON. If a gene circuit holds its state, the daughter wakes up already in that mode. It inherited the mood. This is called <strong>epigenetic</strong> or cellular memory, and it is the whole basis of storing a bit in a living cell.`,
      memory: 'Dominant = the loud kid, recessive = the quiet kid. The quiet one only gets heard when both parents were quiet too.',
      examTip: 'Heredity is not only in DNA. A cell hands its daughters its current STATE too. For a toggle switch, that is the whole point.',
      facts: ["Aa x Aa gives 3:1", "Dominant shows with one copy", "Bacteria clone themselves", "State can be inherited without DNA change", "Mendel used peas"]
    },
    {
      id: 'plasmids-gene-transfer', title: 'Plasmids and Gene Transfer', tags: ['genetics', 'molbio'],
      chain: ["Bacteria carry extra DNA rings", "Plasmids copy themselves", "Carry useful genes", "Swap between cells", "Engineers load circuits on them"],
      blurb: 'Okay, so plasmids are little circles of extra DNA that bacteria trade like trading cards. Engineers look at them and see USB sticks.',
      detail: `Okay, so the main chromosome is not the whole story. Bacteria also carry side gossip.

A <strong>plasmid</strong> is a small circular piece of DNA, separate from the main chromosome, usually 1 to 200 kb (kilobases, thousands of letters). It has:
• An <strong>origin of replication</strong>, so it copies itself. It does not wait for permission.
• Usually an <strong>antibiotic resistance gene</strong>, so you can select the cells that kept it. Kill everyone else with the drug, and only the plasmid holders survive.

<strong>Copy number</strong> varies: a few copies up to hundreds per cell. More copies means more gene product, sure, but also more variation between cells and more metabolic burden. Everyone is stressed and nobody has the same amount of stuff.

Now the fun part. Bacteria have three ways to share DNA, and they are all a little scandalous:
• <strong>Transformation</strong>: slurp up naked DNA floating around in the surroundings. <em>B. subtilis</em> does this on purpose when it is "competent" (ready and willing).
• <strong>Conjugation</strong>: direct cell-to-cell transfer through a little bridge. Basically a handoff in the hallway.
• <strong>Transduction</strong>: DNA delivered by a virus (a phage). The courier is a villain, but the package arrives.

For circuits, here is the choice. Put the design on a plasmid (easy, flexible, but can be lost at division, and the copy number swings around). Or insert it into the chromosome (stable, only 1 copy, much more even between cells). Chromosomal copies are far more consistent. Boring, but reliable.`,
      memory: 'Chromosome = your hard drive. Plasmid = a USB stick you can pass around, and also lose in a couch.',
      examTip: 'Plasmid loss and copy-number swings are a hidden source of cell-to-cell variation. A chromosomal copy is boring, and boring is exactly what you want for memory.',
      facts: ["Plasmid is circular DNA", "Has an origin of replication", "Copy number: few to hundreds", "Transformation, conjugation, transduction", "B. subtilis is naturally competent", "Chromosomal insertion is more stable"]
    }
  ]
},
{
  id: 'molbio', icon: '🔬', title: 'Molecular Biology',
  subtitle: 'How cells decide which genes to use, and how scientists edit them.',
  concepts: [
    {
      id: 'central-dogma', title: 'The Central Dogma', tags: ['molbio'],
      chain: ["DNA is the master copy", "Transcription makes RNA", "Translation makes protein", "Protein does the job", "Information flows one way"],
      blurb: 'Okay, so DNA to RNA to protein. The one-line summary of how a gene becomes something that actually does stuff. DNA is the boss, RNA is the messenger, and protein is the one who actually shows up to work.',
      detail: `Okay, so Francis Crick stated this in 1958, and it is the single most quoted line in biology: information flows <strong>DNA -> RNA -> protein</strong>.

Three moves to remember:
• <strong>Replication</strong>: DNA -> DNA. Copying the master file for the next generation.
• <strong>Transcription</strong>: DNA -> RNA. Somebody photocopies one page.
• <strong>Translation</strong>: RNA -> protein. The kitchen reads the page and cooks.

Plot twist: there are exceptions. Retroviruses (like HIV) use <strong>reverse transcription</strong> to turn RNA back into DNA. Rebels.

Now think about timing in a bacterium, because this is where it gets juicy:
• mRNA (messenger RNA) lives for minutes. It is gossip. It spreads fast and dies fast.
• Proteins last longer: either until they are actively chopped up (degraded) or until growth waters them down (dilution). In a fast-dividing cell, dilution alone halves the concentration every doubling time (say 20 to 30 min). The cell just keeps splitting and the protein gets spread thinner.

So a protein's concentration is a tug of war between making it and losing it (degradation plus dilution). This simple balance, <strong>production = loss</strong>, is the heart of every gene circuit model. Remember it. It keeps coming back.`,
      memory: 'DNA = the cookbook. mRNA = the recipe card you carry to the kitchen. Protein = the dish. The cookbook never leaves the shelf.',
      examTip: 'The dogma says protein cannot be turned back into DNA or RNA. Information does not flow backwards out of proteins. Retroviruses break the RNA to DNA direction, not the protein one.',
      facts: ["DNA to RNA to protein", "Crick, 1958", "Reverse transcription is an exception", "mRNA lives minutes", "Growth dilutes proteins"]
    },
    {
      id: 'promoters-rbs', title: 'Promoters and RBS: The Dials', tags: ['molbio'],
      chain: ["Promoter picks how often", "RBS picks how efficiently", "Both tune expression", "Mix and match", "Strength decides behavior"],
      blurb: 'Okay, so promoters and ribosome binding sites are the two volume dials on a gene. And plot twist: a dial mismatch will quietly ruin your switch while you stand there confused.',
      detail: `Okay, so two dials decide how much protein a gene makes:
• <strong>Promoter strength</strong>: how often RNA polymerase lands and starts. Strong promoter = lots of mRNAs. It is the bouncer who lets everybody in.
• <strong>RBS strength</strong> (ribosome binding site): how well the ribosome grabs the mRNA. Strong RBS = lots of proteins per mRNA. It is how many people snatch each ticket.

In bacteria, a promoter has two key boxes, about 35 and 10 bases before the start (the <strong>-35</strong> and <strong>-10</strong> regions). The closer they match the consensus sequence (TTGACA and TATAAT in E. coli), the stronger the promoter. Basically, the closer it looks like the textbook example, the more the polymerase loves it.

The typical part set is <strong>Promoter + RBS + coding sequence + terminator</strong>. Synthetic biologists treat these like LEGO. Pick parts from a library, mix, test, repeat.

Common switches to turn promoters ON or OFF:
• <strong>IPTG</strong>: a chemical that fakes being lactose. Total impostor.
• <strong>Heat or light</strong>, for special designs.

Now the Acheron-relevant gossip: if you build a switch from two promoters of very different strengths, one side always wins. Always. The loud one steamrolls the quiet one. So the PAIR must be balanced. More on that in the toggle concept.`,
      memory: 'Promoter = how many times the door opens. RBS = how many people grab each ticket. Total crowd = doors x grabbers.',
      examTip: 'Strength is relative and context-dependent. A promoter measured in one strain, on one plasmid, can behave differently in another. Gossip changes by room. Always measure in your own system.',
      facts: ["Promoter strength sets mRNA rate", "RBS strength sets protein per mRNA", "-35 and -10 boxes", "IPTG mimics lactose", "Part set: promoter, RBS, CDS, terminator"]
    },
    {
      id: 'lac-operon', title: 'The Lac Operon', tags: ['molbio'],
      chain: ["Cell eats glucose first", "Lactose appears", "Lactose frees the repressor", "Genes switch ON", "Lactose gets digested"],
      blurb: 'Okay, so this is the first gene switch anyone ever figured out. A bacterium that only builds its lactose-eating machinery when lactose is actually on the menu. Smart, thrifty, a little dramatic.',
      detail: `Okay, so an <strong>operon</strong> is a group of genes controlled together, like a friend group that all RSVPs at once. The <strong>lac operon</strong> in E. coli makes the three proteins needed to use lactose (milk sugar).

How it works:
• A <strong>repressor</strong> (called LacI) sits on the DNA near the promoter and blocks RNA polymerase. Genes OFF. It is the bouncer with arms crossed.
• Then lactose (or its lookalike <strong>IPTG</strong>) shows up, binds the repressor, and changes its shape. The bouncer suddenly cannot hold the door. The repressor falls off. Genes ON.

Second layer, because of course there is one: if glucose is around, the cell ignores lactose anyway. Glucose is easier fuel, so why bother? It is a basic logic gate: lactose present AND glucose absent = ON. The cell is picky.

Jacob and Monod worked all this out in 1961 and won the Nobel prize in 1965. Not bad for figuring out a bacterial lunch order.

Why you should care: the same idea (a repressor protein that grips DNA and gets released by a small molecule) shows up in nearly every engineered gene circuit, including toggle switches. B. subtilis labs often use an IPTG-controlled promoter (Pspac), built from the same trick. Same bouncer, new club.`,
      memory: 'Lac operon = a bouncer (the repressor) blocking the door. The password (lactose or IPTG) makes the bouncer walk away.',
      examTip: 'IPTG is a "gratuitous inducer": it turns the system on like lactose, but the cell cannot digest it, so its concentration stays constant. It is the guest who never eats the food. That is why labs love it.',
      facts: ["Operon = genes controlled together", "LacI is the repressor", "IPTG mimics lactose", "Jacob and Monod, 1961", "Acts as a logic gate", "Used in engineered circuits"]
    },
    {
      id: 'repressors-activators', title: 'Repressors, Activators and Cooperativity', tags: ['molbio'],
      chain: ["Repressor sits on DNA", "Blocks the polymerase", "Activator helps the polymerase", "Several bind together", "Cooperation makes a sharp switch"],
      blurb: 'Okay, so these are the regulatory proteins that read DNA and say yes or no. And the plot twist: when they team up, a mushy dial turns into a crisp switch.',
      detail: `Okay, so <strong>transcription factors</strong> are proteins that grab a specific DNA sequence and control a gene. They are the gatekeepers, and they come in two flavors:
• <strong>Repressor</strong>: binds at or near the promoter and blocks it. Gene OFF. The "absolutely not" person.
• <strong>Activator</strong>: binds nearby and helps the polymerase get going. Gene ON. The hype friend.

How tight is the grip? Many bind with a Kd in the nanomolar range (Kd is the concentration where half the sites are taken, so a lower Kd means a stickier grip). That means even a few dozen molecules in a cell can run a gene. A tiny crowd, a lot of power.

Now the key idea, and this is the juicy part: <strong>cooperativity</strong>. Often several repressor molecules must bind together. They gang up, and that makes the response steep, like a light switch instead of a dimmer.
• It is measured by the <strong>Hill coefficient (n)</strong>. n = 1 means a gentle slope. n = 2 or more means a steep, switch-like response.
• Dimers or tetramers (two or four molecules stuck together) binding multiple sites is how cells get n above 1.

Famous repressors in engineered circuits: <strong>LacI</strong>, <strong>TetR</strong> (released by the antibiotic tetracycline or its relative aTc), and <strong>cI</strong> from phage lambda.

Spoiler: for a bistable switch (one with two stable states), you need this steepness. No cooperativity, no memory.`,
      memory: 'Repressor = red light. Activator = green light. Cooperativity = a whole crowd standing on the gas pedal together.',
      examTip: 'Steepness is the secret of memory. A smooth dial can only hold one state. A steep switch can hold two. We pick that gossip up again at bistability.',
      facts: ["Repressor blocks, activator helps", "Kd often in nM", "Hill n > 1 = switch-like", "LacI, TetR, cI are common", "Cooperativity sharpens response"]
    },
    {
      id: 'feedback-loops', title: 'Feedback Loops', tags: ['molbio'],
      chain: ["Output feeds back to input", "Negative feedback stabilizes", "Positive feedback amplifies", "Double negative = positive", "Loops create memory"],
      blurb: 'Okay, so a feedback loop is when something affects itself. Negative loops keep the peace. Positive loops lock things in, and that is exactly how memory gets built.',
      detail: `Okay, so a <strong>feedback loop</strong> means the output influences its own production. The gene is basically talking about itself.

• <strong>Negative feedback</strong>: more output means less production. It calms things down, like a thermostat. Cells use it to hold a protein level steady and cut noise. The peacemaker.
• <strong>Positive feedback</strong>: more output means more production. It amplifies and can lock a state in place. Think of a microphone squeal. The drama queen.

Now the sneaky one, and this is the plot twist: <strong>double negative = positive</strong>.
• A represses B, and B represses A. Two rivals, each trash-talking the other.
• If A goes up, B goes down. That releases A even more. A wins and keeps winning.

This is the toggle switch: mutual repression is a positive feedback loop in disguise. Two enemies, one snowball.

Why this equals memory: positive feedback gives the system two "sticky" states (A winning or B winning). Once it lands in one, it stays there even after the original push is gone. The system remembers who won. That is literally the definition of memory.`,
      memory: 'Negative loop = a thermostat. Positive loop = a snowball. Two enemies who each push the other down = the same snowball seen from behind.',
      examTip: 'Two negatives make a positive. If two genes repress each other, count the signs. It is the same math as positive feedback.',
      facts: ["Negative feedback stabilizes", "Positive feedback amplifies", "Double negative = positive", "Mutual repression makes a toggle", "Loops create memory"]
    },
    {
      id: 'cloning-pcr', title: 'Cloning and PCR', tags: ['molbio'],
      chain: ["Cut DNA with enzymes", "Paste into a plasmid", "Insert into bacteria", "Select with antibiotic", "Copy more with PCR"],
      blurb: 'Okay, so these are the scissors, the glue, and the photocopier of molecular biology. Everything in a synthetic biology lab leans on this trio, so get to know them.',
      detail: `Okay, so <strong>cloning</strong> = move a piece of DNA into a plasmid and then into a host. Here is the whole gossip chain:
• <strong>Restriction enzymes</strong> cut DNA at specific sequences. Molecular scissors with very picky taste.
• <strong>Ligase</strong> glues pieces together. (Modern labs also use Gibson assembly or Golden Gate to join several pieces at once. Fancy glue.)
• <strong>Transformation</strong> puts the plasmid into bacteria.
• <strong>Selection</strong>: grow them on plates with antibiotic. Only cells that took the plasmid (with its resistance gene) survive. Everybody else gets eliminated.
• <strong>Sequencing</strong> checks you actually built what you meant to build. Trust, but verify.

Now <strong>PCR (polymerase chain reaction)</strong>, the photocopier. It copies DNA in a tube. Each cycle has 3 temperature steps:
1. <strong>Denature</strong> at about 95 C (the strands split up, drama)
2. <strong>Anneal</strong> at about 55 to 60 C (the primers, short starter pieces, stick on)
3. <strong>Extend</strong> at about 72 C (the polymerase builds the new strand)

Each cycle doubles the DNA. Real numbers: after 30 cycles, 2^30 = about <strong>1 billion copies</strong>. From one tiny scrap. That is how rumors spread.

Last piece: <strong>gel electrophoresis</strong> checks the result. DNA is negative, so it runs toward the positive end. Small pieces slip through the gel fastest, big ones lag behind.`,
      memory: 'Cloning = cut, paste, plate. PCR = a copy machine with 3 temperatures: hot, warm, medium (95, 55, 72).',
      examTip: 'DNA on a gel runs from the NEGATIVE end to the POSITIVE end, because DNA itself is negative. Run to Red (positive). Short pieces run farther.',
      facts: ["PCR: 95 C, 55 to 60 C, 72 C", "30 cycles = about 10^9 copies", "Ligase glues DNA", "Antibiotic selects for plasmid", "DNA runs toward the positive pole"]
    },
    {
      id: 'recombinases-crispr', title: 'Recombinases and CRISPR', tags: ['molbio'],
      chain: ["Enzymes can rewrite DNA", "Recombinase flips a segment", "Flip changes the output", "CRISPR cuts at a chosen spot", "Edits stay forever"],
      blurb: 'Okay, so these are the tools that physically edit the DNA instead of just switching genes on and off. One flips segments around, the other cuts anywhere you point it.',
      detail: `Okay, so there are two families of DNA editors, and they are very different personalities.

<strong>Recombinases</strong> (such as Cre and Bxb1 integrase) recognize specific short sites and rearrange the DNA between them. Think of them as the flippers.
• If the sites face each other, the segment <strong>flips</strong> around.
• A flipped segment can point a promoter the other way, changing which gene is on. That is a stored bit written into the DNA itself. Permanent ink.
• Bonnet and colleagues (2012) used the Bxb1 integrase and a partner protein to flip a segment forward and back. A rewritable DNA memory. Plot twist: you can erase it, if you bring the right helper.

<strong>CRISPR-Cas9</strong> is a protein guided by a short RNA to a matching DNA address. It is a pair of scissors with a GPS. It cuts there. Then the cell tries to fix the cut, and sometimes you slip in a custom edit while it is distracted.
• Variants without the cutting ability can just sit on the DNA and block genes (CRISPRi). A bodyguard instead of a hitman.
• In 2017, researchers stored a short GIF into E. coli DNA using CRISPR. A movie, inside a bacterium. Wild.

Here is the key difference from a toggle switch:
• <strong>DNA memory</strong>: permanent, a hard copy, survives losing the proteins.
• <strong>Protein-state memory</strong> (the toggle): lives in which proteins are present, no DNA change, but can drift over time.

Acheron is betting on the second kind.`,
      memory: 'Recombinase = flip a page in the book. CRISPR = a pair of scissors with a GPS. Toggle switch = remembering the page number in your head.',
      examTip: 'Recombinase flips are very stable but need machinery to reverse. A toggle is easy to flip back but needs constant upkeep. Each one has trade-offs, so do not crown a winner.',
      facts: ["Recombinases flip DNA segments", "Bonnet 2012: rewritable recombinase memory", "CRISPR-Cas9 cuts guided by RNA", "CRISPR GIF in E. coli, 2017", "DNA memory = permanent", "Toggle memory = protein state"]
    }
  ]
},
{
  id: 'bridge', icon: '🧷', title: 'Where Chemistry Meets Biology',
  subtitle: 'The Acheron story: every concept so far, put to work in one switch.',
  concepts: [
    {
      id: 'genetic-toggle-switch', title: 'The Genetic Toggle Switch', tags: ['bridge', 'molbio'],
      chain: ["Two genes, two repressors", "Each mutes the other", "Winner stays winning", "Winner A = 0, winner B = 1", "A bit lives in the cell"],
      blurb: 'Okay, so this is the star of the whole show. Two genes locked in a permanent arm-wrestling match, and whoever is winning decides the bit. Petty? Yes. Useful? Very.',
      detail: `Okay, so meet the <strong>toggle switch</strong> (Gardner, Cantor and Collins, 2000, in E. coli). Two genes, wired as sworn enemies:
• Gene A makes <strong>Protein A</strong>, which walks over and shuts gene B up.
• Gene B makes <strong>Protein B</strong>, which walks over and shuts gene A up.

Plot twist: the feud has exactly two endings.
• <strong>A winning</strong>: tons of A, B muted into silence. Call it <strong>0</strong>.
• <strong>B winning</strong>: tons of B, A muted into silence. Call it <strong>1</strong>.

Whoever is winning keeps the other one down, and the match stays frozen that way until someone flips it on purpose (a chemical pulse, for example, like a referee blowing the whistle). The juicy part: even after the push is gone, the cell stays in its state. It remembers who won. That is memory, and it is made of pure grudge.

Why this matters for Acheron, the tea: the bit lives in the <em>pattern of proteins</em>, not in a change to the DNA. When the cell divides, the daughters inherit the protein pattern, so the grudge gets passed down like a family feud. The bit passes on.

What can go wrong (the rest of this section is basically the drama log):
• Promoters not matched, so one side always wins. Rigged match.
• Noise flipping the state. The loud neighbor strikes.
• Unfair splits at division. Marble drama.
• Leaky neighbors if you stack several switches. Roommates and remotes.`,
      memory: 'Toggle = two roommates, each with a veto over the other\'s music. Whoever\'s playlist is on keeps the other\'s off, and neither is backing down.',
      examTip: 'The tea: the bit is a protein pattern, not a DNA change. That makes it easy to rewrite and also easy to lose. Which is exactly what the project is testing.',
      facts: ["Gardner, Cantor, Collins 2000", "Two mutually repressing genes", "A wins = 0, B wins = 1", "Chemical pulse flips it", "State is inherited by daughters"]
    },
    {
      id: 'promoter-mismatch', title: 'Promoter Mismatch (the Dead Switch)', tags: ['bridge'],
      chain: ["Arm-wrestlers must be equal", "One promoter is stronger", "Same side wins forever", "Switch is monostable", "Dead switch stores nothing"],
      blurb: 'The biggest design rule from the project, and it is brutal. The arm-wrestlers must be about equally strong, or the match is rigged and the switch dies.',
      detail: `Okay, so picture a <strong>promoter</strong> as the volume knob on a gene (it sets how loudly the gene gets read). If promoter A is much stronger than promoter B, gene A crushes gene B every single time. Same outcome, every time. The cell has only ONE stable state.

That is called <strong>monostable</strong>, or, in gossip terms, a <strong>dead switch</strong>. It cannot store a bit, because it has nothing to choose between. A coin that always lands heads is not a coin.

The project's headline design rule, the one they would tattoo on a wall: <strong>match your promoters or the switch dies.</strong>

How to picture it:
• Balanced strengths = two valleys of equal depth. A ball can rest in either one. Real drama, real choice.
• Mismatched strengths = one valley gets much deeper and the other one vanishes. The ball always rolls to the same spot. Boring. Dead.

Steepness matters too, and this links straight to the next concept: switch-like cooperativity (Hill n above 1, which means the proteins team up to act like a sharp on/off) widens the range of mismatch the switch can survive. With no cooperativity, even a slight mismatch kills it. No team spirit, no drama, no memory.

Practical advice for the bench: measure the strength of both promoters in your own strain before assembling the switch. Do not trust catalog numbers. Catalogs lie the way dating profiles do.`,
      memory: 'Promoter mismatch = an arm-wrestling match between a heavyweight and a toddler. Not a competition, just a result.',
      examTip: 'The tea: a switch that "works" in one test but always lands on the same side is NOT bistable. Always check that it can reach BOTH states.',
      facts: ["Mismatched promoters kill the switch", "Monostable = one stable state", "Match strengths in your own strain", "Cooperativity widens the working range", "Dead switch cannot store a bit"]
    },
    {
      id: 'bistability-hysteresis', title: 'Bistability and Hysteresis', tags: ['bridge', 'chem'],
      chain: ["Two stable states", "Valleys with a hill between", "Push over the hill to flip", "Past states still matter", "That is hysteresis"],
      blurb: 'The physics behind the grudge. Two valleys, one hill, and a system that remembers which valley it lives in. Yes, it holds grudges on purpose.',
      detail: `Okay, so <strong>bistable</strong> just means two stable states with an unstable middle between them. Picture a ball in a landscape with two valleys separated by a hill.

• The ball rests in the left valley (state 0) or the right valley (state 1).
• A small nudge: it rolls back. The state holds. It shrugs off the rumor.
• A big push over the hill: it flips. Now it lives in the other valley and acts like it was always there.

Now the fancy word. <strong>Hysteresis</strong> = the answer depends on history. Slowly raise the flip signal: the switch changes state at one level. Slowly lower it: it changes back at a DIFFERENT, lower level. In between, the state depends on where you came from. Plot twist, that gap is exactly what lets it remember. It is stubborn about changing its mind, and stubbornness is memory.

What it takes to get there:
• Positive feedback (mutual repression, which is the feud from the toggle switch).
• Steepness (Hill n above 1, so cooperativity, the proteins teaming up).
• Balance between the two sides (hello again, promoter mismatch).

Pen-and-paper check: draw the production and loss curves for both proteins. Where they cross is a steady state. Three crossings (two stable, one unstable) means bistable. The juicy bit: in the project, algebra of this kind agreed with the simulation at 16 out of 16 settings. Paper and computer told the same story. Rare.

Reminder from equilibrium: a living cell is not at equilibrium. It keeps burning energy just to hold itself in one valley. Memory is not free. The grudge has a power bill.`,
      memory: 'Bistability = a light switch. It rests up or down, never in the middle. Hysteresis = it takes a firmer push to switch off than it did to switch on, because it is stubborn.',
      examTip: 'The tea: the unstable middle point is the key. A system with only one crossing has one state. Three crossings gives you memory.',
      facts: ["Two stable states, one unstable", "Needs positive feedback", "Needs steepness (n above 1)", "Hysteresis = history-dependent", "Math agreed at 16 of 16 settings"]
    },
    {
      id: 'noise-stochasticity', title: 'Noise and Stochastic Gene Expression', tags: ['bridge', 'chem'],
      chain: ["Few molecules per cell", "Reactions happen at random", "Protein counts jump around", "A big jump can flip the switch", "Noise limits memory"],
      blurb: 'The loud neighbor. When a cell has only dozens of molecules, random events stop being small, and they can flip your bit just for fun.',
      detail: `Okay, so big chemistry (a beaker) averages out. Billions of molecules, nobody notices one weirdo. Small chemistry (one cell) does not average out. With 10 repressor molecules, losing or gaining 3 is a 30% swing. That is a scandal.

Rule of thumb: relative noise is about <strong>1 / square root of N</strong> (N is the molecule count).
• N = 100 molecules: about 10% noise.
• N = 10 molecules: about 32% noise.

The classic experiment, the receipts: Elowitz, Levine, Siggia and Swain (2002) showed genetically identical E. coli in the same dish differ in how much of a protein they make, just by chance. Identical twins, same house, different outcomes. Luck did it.

Now the real drama, the project's two noise models:
• The <strong>careful witness</strong> (Gillespie-style stochastic simulation): follows every single molecule event, one at a time, like a reporter with a notebook. Trustworthy even when counts are low.
• The <strong>drama queen</strong> (the simple Langevin approximation): treats molecules as a smooth fluid with noise sprinkled on top. When a gene is nearly off and counts approach zero, she gets the numbers wrong and makes the gene look leaky. She overreacts. Every time.

Plot twist: the project first got a scary answer (the switch fails with just a bit more noise) from the drama queen. The careful witness said the switch is much tougher. The scary headline was just theatrics.

Lesson: when a result matters, check it with a second, independent method. Never trust one source in a gossip circle.`,
      memory: 'Noise = flipping a coin. 1000 flips average out to 50/50. 4 flips could easily be 4 heads. A cell flips very few coins, so it gets the weird streaks.',
      examTip: 'The tea: noise is worst where counts are lowest, like a nearly-off gene. Simple approximations break exactly there, so trust the molecule-by-molecule version.',
      facts: ["Relative noise about 1/sqrt(N)", "100 molecules = about 10% noise", "10 molecules = about 32% noise", "Elowitz et al. 2002", "Gillespie = molecule by molecule", "Langevin breaks at near-zero counts"]
    },
    {
      id: 'partitioning-at-division', title: 'The Marble Split at Division', tags: ['bridge', 'cell'],
      chain: ["Cell is about to divide", "Molecules get shared out", "Each molecule flips a coin", "Daughters get unequal counts", "Memory must survive the split"],
      blurb: 'When a cell divides, its molecules get handed out like marbles by coin flip. Somebody always ends up with a few more. Does that wreck the memory? Let us find out.',
      detail: `Okay, so a mother cell with N molecules is about to divide into two daughters. Each molecule picks a daughter, roughly a coin flip. No fairness committee. No lawyers.

The math is a <strong>binomial split</strong> (fancy name for lots of coin flips): each daughter gets about N/2, give or take <strong>square root of N, divided by 2</strong>.
• N = 100: each gets 50, give or take about 5.
• N = 20: each gets 10, give or take about 2.2.

So every generation, the protein counts get a random kick, on top of the usual noise from the loud neighbor. Mom did not plan it. Mom never does.

For a toggle switch this is a big deal. If a daughter gets too few of the winning protein, the other side might take over, and the stored bit flips. Inheritance drama, the worst kind.

The project tested exactly this. Plot twist, the result in simulation: the switch <strong>survived</strong> the unfair splitting. The two sides are strong enough, and the feedback restores the balance quickly. The grudge held.

Caveat, because we do not oversell: this is a simulation with assumed molecule counts. The real number of molecules in a real cell is still unknown until somebody counts them in the lab.`,
      memory: 'Splitting marbles by coin flip. Kid A gets 53, kid B gets 47. Nobody cheated. It is just luck, and both kids still complain.',
      examTip: 'The tea: the fewer molecules, the bigger the unfairness. Doubling the copies shrinks relative noise by about 30%.',
      facts: ["Binomial split", "Error about sqrt(N)/2 per daughter", "N=100 gives 50 +/- 5", "Simulation: switch survived", "Real counts still unknown"]
    },
    {
      id: 'dna-memory-prior-art', title: 'Prior Art: Who Got There First', tags: ['bridge'],
      chain: ["Bits in living cells already exist", "Bonnet 2012: DNA flip memory", "Yang 2020: patterns via light", "Others: CRISPR records", "Acheron claims only the healing"],
      blurb: 'Plot twist, and the project says it out loud: Acheron is not the first to store information in a living cell. So what is actually new? Grab your popcorn.',
      detail: `Okay, so here is the honest map of the field, exes included:

• <strong>Gardner, Cantor and Collins (2000)</strong>: the original genetic toggle switch in E. coli. Memory in protein state. The OG.
• <strong>Bonnet, Subsoontorn and Endy (2012)</strong>: rewritable memory in the DNA itself, using recombinase (an enzyme that cuts and flips DNA pieces). It survives cell division and can flip back and forth. Serious competition.
• <strong>Yang and colleagues (2020)</strong>: wrote patterns into bacteria with light, using voltage. As the project's notes describe it, that memory is a temporary kind that gets lost when cells divide. Pretty, but it ghosts you.
• <strong>Shipman and colleagues (2017)</strong>: stored a short GIF in E. coli DNA with CRISPR. Yes, a GIF. In bacteria.
• <strong>Farzadfard and Lu (2014)</strong>: analog memory written into the genome of living cells.

What Acheron has NOT shown: any advantage over Bonnet's DNA memory. Ouch, but true.

What Acheron proposes as its edge, if there is one: <strong>self-healing</strong>. The organism notices damage and repairs the data itself. The tea: that part is still a <em>proposal</em>, not a result.

The project's personality: say the embarrassing thing first. Honest novelty claims beat inflated ones, and they make you far harder to gossip about.`,
      memory: 'Everyone arrived at the same party with a different dish. Acheron\'s dish might be the self-healing salad. The jury is still out on whether anyone orders it.',
      examTip: 'The tea: when someone asks "is this new?", the correct answer is "parts of it, maybe." Knowing the prior art is how you avoid reinventing something and calling it a discovery.',
      facts: ["Toggle: Gardner 2000", "DNA flip memory: Bonnet 2012", "Light and voltage: Yang 2020", "CRISPR GIF: Shipman 2017", "Self-healing is a proposal, not a result"]
    },
    {
      id: 'redundancy-crosstalk', title: 'Many Bits: Crosstalk and Spare Copies', tags: ['bridge'],
      chain: ["One bit is cute", "Many switches in one cell", "Leaks cause crosstalk", "Use one switch per cell", "Spare copies vote"],
      blurb: 'One bit is a toy. Real data needs many. But stack switches in one cell and you get roommates grabbing each other\'s remote. Chaos.',
      detail: `Okay, so there are two ways to scale up, and one of them is a disaster.

<strong>Idea 1: many switches in one cell.</strong> Plot twist: the number of molecules was not the main problem. The problem was <strong>leaking</strong>. If one switch's proteins land on a neighbor's controls even a little, the switches start muting each other by accident. That is crosstalk, roommates pressing the wrong remote. In the simulation, with eight switches, a leak of just <strong>1%</strong> left only about a third of the messages intact. One percent! Tiny gossip, huge damage.

<strong>Idea 2: one switch per cell, many cells, spare copies.</strong> Write each bit several times and take a <strong>majority vote</strong>, like writing each letter five times and trusting the version most people agree on.

The juicy numbers, simulated lifetimes at the setting the project tested:
• Short message, no protection: about <strong>3 days</strong> until it is a coin flip whether something changed.
• Five copies of every bit: about <strong>3 weeks</strong>.
• Whole message rewritten into fresh cells every few hours: <strong>a month or longer</strong>.

Fine print, because we do not oversell:
• Rewriting needs a machine that reads and rewrites every cell. Big job, and the numbers assume it makes no mistakes.
• Spare copies cannot save you from something that hits many cells at once, like contamination. If the whole friend group hears the same wrong rumor, the vote is useless.

All of this is simulation. Nothing is lab-proven yet.`,
      memory: 'Crosstalk = roommates using each other\'s remote. Spare copies = five friends all remembering the same phone number, and you trust the majority.',
      examTip: 'The tea: redundancy beats random errors but not correlated ones. Five copies in one contaminated dish are one copy as far as contamination goes.',
      facts: ["Leak of 1% hurts 8 switches badly", "Unprotected: about 3 days (sim)", "5 copies: about 3 weeks (sim)", "Rewrite every few hours: 1 month or more (sim)", "Majority vote handles random errors only"]
    },
    {
      id: 'bottleneck-regrowth', title: 'The 2% Survivors Headline', tags: ['bridge', 'cell'],
      chain: ["Damage the colony badly", "Only 2 of 100 survive", "Survivors regrow", "Daughters copy the survivors", "Colony remembers what survivors remember"],
      blurb: 'The big headline: knock the colony down to 2% and let it regrow. Almost every new cell still carries the right bit. Sounds amazing. With one huge catch.',
      detail: `Okay, so here is the scene. Damage a colony until only <strong>2 out of every 100 cells</strong> are left, then let it regrow. Disaster movie, basically.

The simulation result, the headline: almost every cell in the regrown colony still held the correct bit. About <strong>98 to 100 percent</strong>. Wow.

Why it works: each survivor passes its state to its descendants, like a family telling the same story at every reunion. If the survivors have the right bit, so do their descendants. Regrowth from 2% takes about <strong>5.6 doublings</strong> (log2 of 50), so roughly two hours at 20 minutes per doubling.

Now the catch, and it is a big one:
• It worked <strong>only if the survivors held the right bit to begin with</strong>.
• If the survivors are wrong, the whole colony inherits the wrong answer, loudly.
• A colony remembers exactly what its survivors remember. No better.

Plot twist: the colony does not repair errors by itself. It only preserves what survivors carry. It is a copier, not a fact-checker.

What would make it "self-healing" in the true sense: the organism noticing damage and repairing the data. The tea: that part is the least tested piece of the project.

And again: this is simulation. No bacteria were harmed, or tested.`,
      memory: 'Regrowth = a photocopier that copies the one remaining page. If the page is right, you get 1000 right pages. If wrong, 1000 wrong pages.',
      examTip: 'The tea: do not oversell a headline. "98 to 100 percent" is conditional on the survivors being correct. State the condition in the same breath as the number.',
      facts: ["2 of 100 survive", "98 to 100% correct in simulation", "About 5.6 doublings to regrow", "Works only if survivors are correct", "Simulation, not lab data"]
    }
  ]
},
{
  id: 'quickref', icon: '⚡', title: 'Quick Reference',
  subtitle: 'Cheat sheets. Formulas, numbers, and the Acheron cast list in one place.',
  concepts: [
    {
      id: 'ref-chem-formulas', title: 'Chemistry Formulas Cheat Sheet', tags: ['ref'],
      chain: ["Count with moles", "Measure with molarity", "Score acidity with pH", "Judge reactions with dG", "Bind with Kd"],
      blurb: 'Every formula from the chemistry sections, on one page. The greatest hits album.',
      detail: `Okay, so this is the cheat sheet, the screenshot you send to the group chat at 2 a.m. before the exam.

• <strong>Moles</strong>: n = mass / molar mass. 1 mol = 6.022 x 10^23. (A mole is just a giant counting number for tiny things.)
• <strong>Molarity</strong>: M = mol / L. How crowded the party is.
• <strong>Dilution</strong>: C1 x V1 = C2 x V2. Add water, same guest list, thinner crowd.
• <strong>pH</strong>: pH = -log10 [H+]. Each step is 10x. Tiny number, big drama.
• <strong>Buffer</strong>: pH = pKa + log([A-]/[HA]). The calm friend who absorbs the fight.
• <strong>Gibbs</strong>: dG = dH - T x dS. Negative = spontaneous. Negative means it happens on its own.
• <strong>Equilibrium</strong>: K = [products] / [reactants]. Who is winning the tug of war.
• <strong>Binding</strong>: lower Kd = tighter. Low Kd means clingy.
• <strong>Exponential growth</strong>: N = N0 x 2^(t / doubling time). Bacteria multiply like rumors.
• <strong>Noise</strong>: relative noise about 1 / sqrt(N). Fewer molecules, louder neighbor.

Electronegativity (who hogs electrons): F 4.0, O 3.5, N 3.0, C 2.5, H 2.1.
Valence bonds: H 1, O 2, N 3, C 4 (HONC 1-2-3-4).
Molar masses: H2O 18, CO2 44, glucose 180 g/mol.`,
      memory: 'If you only remember two: dG sign decides if it happens, and pH moves 10x per step. Everything else is gossip.',
      examTip: 'The tea: units first. Half the mistakes in chemistry are converting grams to moles, mL to L, or C to K.',
      facts: ["1 mol = 6.022 x 10^23", "M = mol/L", "pH = -log[H+]", "dG = dH - T dS", "Water = 18 g/mol", "Glucose = 180 g/mol"]
    },
    {
      id: 'ref-bio-numbers', title: 'Biology Numbers Cheat Sheet', tags: ['ref'],
      chain: ["Sizes", "Speeds", "Counts", "Times", "Keep these handy"],
      blurb: 'The numbers you will keep running into. Memorize the ballpark, not the digits. Nobody needs the exact digits.',
      detail: `Okay, so these are the numbers biology keeps dropping in conversation. Learn the vibe of each one.

<strong>Sizes</strong>
• Atom: about 0.1 nm. DNA width: 2 nm. Membrane: about 5 nm.
• Bacterium: 1 to 5 um. Human cell: 10 to 30 um. (Your cells are the big spenders.)
• 1 base pair = 0.34 nm. 10.5 bp per helix turn.

<strong>B. subtilis</strong>
• Genome about 4.2 Mb, about 4,100 genes. Doubling about 20 to 30 min.

<strong>Speeds (bacteria)</strong>
• DNA polymerase about 1,000 nt/s. RNA polymerase about 40 to 80 nt/s. Ribosome about 15 to 20 aa/s. The gossip gets slower each time it is retold.

<strong>Times</strong>
• mRNA: minutes. Proteins: hours, or until diluted by growth.
• Protein diffusion across 1 um: about 0.07 s.

<strong>Energy</strong>
• ATP hydrolysis about -30.5 kJ/mol (standard). Cell ATP 1 to 5 mM.
• Covalent bond about 350 kJ/mol. H-bond 5 to 30 kJ/mol. (Covalent is a marriage, H-bond is a situationship.)

<strong>Counts</strong>
• 1 molecule in a bacterium (about 1 fL) = about 1.7 nM.
• Error rate of DNA copying after repair: about 1 in 10^9. Plot twist, the copy editor is nearly perfect.

<strong>Genetic code</strong>
• 64 codons, 20 amino acids, start = AUG, stops = UAA, UAG, UGA.`,
      memory: 'Fast: DNA copying is 1,000 per second. RNA is 50. Protein is 20. Each step down is slower and sloppier, like a rumor passed along.',
      examTip: 'The tea: memorize orders of magnitude. If an answer is off by a factor of 1000, it is usually a unit mistake, not a biology mistake.',
      facts: ["Bacterium 1 to 5 um", "DNA 2 nm wide", "DNA pol about 1,000 nt/s", "RNA pol about 50 nt/s", "Ribosome about 20 aa/s", "1 molecule = 1.7 nM in a cell"]
    },
    {
      id: 'ref-acheron-cast', title: 'The Acheron Cast List', tags: ['ref', 'bridge'],
      chain: ["Project", "Toggle", "Noise", "Witnesses", "The lab"],
      blurb: 'Every character in the Acheron story, one line each. Use this when the project docs get dense and you lose track of who is feuding with whom.',
      detail: `Okay, so here is the cast list, the "previously on" recap:

• <strong>Acheron</strong>: the project. Wants to store a bit in something that heals.
• <strong>The toggle</strong>: two genes in an arm-wrestle. The star.
• <strong>Promoter mismatch</strong>: the rigged match that kills the star.
• <strong>Noise</strong>: the loud neighbor.
• <strong>The careful witness</strong>: the molecule-by-molecule model. Trustworthy.
• <strong>The drama queen</strong>: the simple noise model. Overreacts when a gene is almost off.
• <strong>Bonnet 2012 and Yang 2020</strong>: the exes who got there first.
• <strong>Spare copies</strong>: the same bit written several times, majority vote.
• <strong>Rewriting</strong>: copying the message into fresh cells before it fades.
• <strong>The lab</strong>: the only one who can end the gossip.

<strong>Next steps in order</strong> (each one can end the story, so no pressure):
1. Pilot, then Experiment 1: does the switch have two stable states in real bacteria?
2. A microbiologist reads the plan.
3. Count the molecules in real cells.
4. Damage and regrowth.
5. Self-detection of damage.

The tea: passing step 1 does not prove Acheron. Only steps 4 and 5 would.`,
      memory: 'Read this like a TV recap: who is the hero, who is the villain, who is the unreliable narrator.',
      examTip: 'The tea: all Acheron results quoted in this course are simulation. The big unknown is how fast a bit flips by itself in a real cell, and how many molecules a real cell holds.',
      facts: ["Toggle = star", "Noise = villain", "Gillespie = careful witness", "Langevin = drama queen", "Lab = the only judge", "Steps 4 and 5 would prove it"]
    }
  ]
}
];

const ALL_CONCEPTS = SECTIONS.flatMap(s => s.concepts);

