/* Games for BioChemGuide. Add a game here and it shows up on games.html. */
const GAMES = [
  {
    id: 'bit-in-a-bug',
    title: 'BIT IN A BUG',
    tag: 'Lab intern adventure',
    icon: '🦠',
    blurb: 'You are the new intern at the Acheron lab and your mission is to store a 0 or a 1 in a living bacterium. Eight short missions take you from atoms to a genetic toggle switch, narrated by a talkative lab rat. Every mistake gets explained, and nothing can die (well, a simulated switch can).',
    href: 'games/bit-in-a-bug/index.html',
    saveKey: 'bit-in-a-bug-save-v1',
    controls: 'Mouse only. Press H any time for "what do I do now?". Esc closes pop-ups.',
    missions: [
      { id: 'atom', no: 1, title: 'Build an atom', goal: 'Protons, neutrons, electrons, element and ion.', concepts: ['atoms-and-elements', 'electron-shells', 'ions-and-charge'] },
      { id: 'bonds', no: 2, title: 'Make molecules', goal: 'Valence and covalent bonds: water, ammonia, methane.', concepts: ['chemical-bonds', 'molecules-and-formulas', 'electronegativity-polarity'] },
      { id: 'ph', no: 3, title: 'The pH lab', goal: 'The pH scale, H+ ions and why blood is picky.', concepts: ['acids-bases-ph', 'buffers', 'water-universal-solvent'] },
      { id: 'polymer', no: 4, title: 'Link and cut', goal: 'Condensation and hydrolysis build and cut chains.', concepts: ['condensation-hydrolysis', 'carbohydrates-sugars', 'peptide-bonds'] },
      { id: 'dna', no: 5, title: 'Pair the DNA', goal: 'A-T, G-C, hydrogen bonds and mismatches.', concepts: ['nucleotides', 'double-helix', 'dna-damage-repair'] },
      { id: 'dogma', no: 6, title: 'DNA to protein', goal: 'Transcription, translation, codons and mutations.', concepts: ['central-dogma', 'transcription', 'translation', 'mutations'] },
      { id: 'fold', no: 7, title: 'Fold the protein', goal: 'The hydrophobic core, shape is function, denaturation.', concepts: ['protein-structure', 'folding-chaperones', 'amino-acids'] },
      { id: 'toggle', no: 8, title: 'Store a bit in a bug', goal: 'Build the Acheron toggle switch and kill it with a promoter mismatch.', concepts: ['genetic-toggle-switch', 'promoter-mismatch', 'promoters-rbs', 'bistability-hysteresis'] },
    ],
  },
]
