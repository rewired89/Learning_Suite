/* Games for NeuroGuide. Add a game here and it shows up on games.html. */
const GAMES = [
  {
    id: 'mind-the-gap',
    title: 'MIND THE GAP',
    tag: 'Brain lab adventure',
    icon: '⚡',
    blurb: 'Learn how neurons work by playing. You are the new intern at a brain lab, and the finale is a baby brain-computer interface that decodes neurons into cursor moves. Nine short missions, narrated by a talkative axon. Every mistake gets explained.',
    href: 'games/mind-the-gap/index.html',
    saveKey: 'mind-the-gap-save-v1',
    controls: 'Mouse only. Press H any time for "what do I do now?". Esc closes pop-ups.',
    missions: [
      { id: 'neuron', no: 1, title: 'Build a neuron', goal: 'Dendrites, soma, axon, myelin and terminals.', concepts: ['neuron-anatomy', 'myelin-conduction', 'glia'] },
      { id: 'ions', no: 2, title: 'Meet the ions', goal: 'Na+, K+, Ca2+, Cl-, charge, voltage and why a cell is negative inside.', concepts: ['resting-potential', 'receptors-channels', 'voltage-current-resistance'] },
      { id: 'rest', no: 3, title: 'Charge the battery', goal: 'The resting potential and the sodium-potassium pump.', concepts: ['resting-potential', 'receptors-channels', 'brain-energy'] },
      { id: 'spike', no: 4, title: 'Fire a spike', goal: 'Threshold, all-or-none and the refractory period.', concepts: ['action-potential', 'resting-potential', 'myelin-conduction'] },
      { id: 'synapse', no: 5, title: 'Mind the gap', goal: 'Calcium, vesicles, neurotransmitters, receptors and cleanup.', concepts: ['synapse', 'neurotransmitters-overview', 'glutamate-gaba', 'receptors-channels'] },
      { id: 'sum', no: 6, title: 'Yes votes and no votes', goal: 'Excitatory and inhibitory inputs add up to a decision.', concepts: ['postsynaptic-potentials', 'glutamate-gaba', 'neural-code'] },
      { id: 'plasticity', no: 7, title: 'Practice wires the brain', goal: 'Plasticity: practice strengthens, neglect weakens.', concepts: ['plasticity', 'neural-code', 'brain-regions'] },
      { id: 'regions', no: 8, title: 'Map the brain', goal: 'Lobes, cerebellum and hippocampus.', concepts: ['brain-regions', 'cortex-pyramidal', 'motor-imagery'] },
      { id: 'bci', no: 9, title: 'Read a mind', goal: 'Tuning, decoding, noise and recalibration in a baby BCI.', concepts: ['neural-code', 'motor-imagery', 'invasive-bci', 'bci-types'] },
    ],
  },
]
