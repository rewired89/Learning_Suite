/* MIND THE GAP quiz bank: 5 questions per lesson. Gossip voice, no em dashes. */
const GAME_QUIZ = (() => {
  const Q = (q, o, a, w) => ({ q, o, a, w })
  return {
    neuron: [
      Q('Which part of a neuron RECEIVES signals?', ['Dendrites', 'Axon', 'Myelin'], 0, 'Dendrites are the inbox.'),
      Q('The axon...', ['Sends the signal away from the cell body', 'Receives signals', 'Stores DNA only'], 0, 'It is the outgoing cable.'),
      Q('What does myelin do?', ['Speeds up the signal', 'Slows it down', 'Makes the neuron bigger'], 0, 'Fatty insulation lets the spike jump quickly.'),
      Q('Where does the neuron add up its inputs?', ['The soma (cell body)', 'The terminals', 'The myelin'], 0, 'The soma integrates.'),
      Q('Axon terminals...', ['Pass the message to the next cell', 'Collect signals', 'Make myelin'], 0, 'They release the chemical message.'),
    ],
    ions: [
      Q('An ion is...', ['An atom with a charge', 'A tiny neuron', 'A protein'], 0, 'Lose or gain electrons and you get a charge.'),
      Q('K+ is the symbol for...', ['Potassium', 'Calcium', 'Chloride'], 0, 'K comes from the Latin kalium.'),
      Q('Voltage is...', ['A difference in charge between two places', 'A kind of ion', 'A speed'], 0, 'Measured in millivolts (mV) in neurons.'),
      Q('Why is the inside of a resting neuron negative?', ['K+ leaks out, taking positive charge with it', 'Chloride floods in', 'It has no ions'], 0, 'Positive leaves, negative stays behind.'),
      Q('Which ion is the calcium one?', ['Ca2+', 'Cl-', 'Na+'], 0, 'Ca2+ has two positive charges and triggers neurotransmitter release.'),
    ],
    rest: [
      Q('About what voltage is the resting potential?', ['-70 mV', '+70 mV', '0 mV'], 0, 'Negative inside compared with outside.'),
      Q('The sodium-potassium pump...', ['Moves 3 Na+ out and 2 K+ in, keeping the inside negative', 'Makes ATP', 'Stops spikes'], 0, 'It spends energy to keep the gradients.'),
      Q('If the pump stops, the voltage...', ['Drifts toward zero', 'Gets more negative', 'Stays the same forever'], 0, 'The gradients fade without maintenance.'),
      Q('Why does a neuron need a resting potential?', ['It is the charged battery that spikes use', 'To stay asleep', 'To make myelin'], 0, 'No stored charge, no signal.'),
      Q('Resting potential is measured...', ['Across the cell membrane', 'Across the axon length', 'Between two neurons'], 0, 'Inside versus outside the membrane.'),
    ],
    spike: [
      Q('A spike (action potential) starts only when voltage reaches about...', ['-55 mV', '-90 mV', '+40 mV'], 0, 'That is the threshold.'),
      Q('Spikes are...', ['All or none, always the same size', 'Bigger for bigger inputs', 'Random'], 0, 'Information is in how often, not how big.'),
      Q('Right after a spike the neuron...', ['Cannot fire for a moment (refractory period)', 'Fires faster', 'Dies'], 0, 'It needs a brief reset.'),
      Q('What rushes in during the rising phase of a spike?', ['Na+', 'K+ out', 'Cl-'], 0, 'Sodium channels open and positive charge floods in.'),
      Q('If inputs only reach -60 mV, the neuron...', ['Does not fire', 'Fires a small spike', 'Fires twice'], 0, 'Below threshold means nothing happens.'),
    ],
    synapse: [
      Q('What triggers neurotransmitter release at a terminal?', ['Calcium entering', 'Sodium leaving', 'Myelin'], 0, 'Ca2+ rushes in and vesicles dump their cargo.'),
      Q('Receptors on the next cell...', ['Turn the chemical message back into an electrical one', 'Destroy the neurotransmitter', 'Make myelin'], 0, 'Chemical to electrical.'),
      Q('How is the message ended?', ['Reuptake and enzymes clear the neurotransmitter', 'It dissolves itself', 'The axon shrinks'], 0, 'Otherwise the signal would never stop.'),
      Q('The synaptic cleft is...', ['The tiny gap between two neurons', 'A part of the nucleus', 'A kind of ion'], 0, 'Mind the gap.'),
      Q('Neurotransmitters are...', ['Chemicals that carry the message across the gap', 'Electric wires', 'Proteins in myelin'], 0, 'Like dopamine and glutamate.'),
    ],
    sum: [
      Q('A neuron adds up...', ['GO (excitatory) and STOP (inhibitory) inputs', 'Only GO inputs', 'Only the loudest input'], 0, 'It tallies both.'),
      Q('The neuron fires only if...', ['The total reaches the threshold', 'Any single input arrives', 'It is asked twice'], 0, 'Sum above threshold or silence.'),
      Q('What does inhibition do?', ['Pushes the neuron away from firing', 'Makes spikes bigger', 'Builds myelin'], 0, 'It keeps the brain from over-firing.'),
      Q('Too little inhibition in the brain can lead to...', ['Over-firing like a seizure', 'Better memory', 'Faster growth'], 0, 'Brakes matter.'),
      Q('Three small GO inputs arrive together and reach the threshold. Result?', ['A spike', 'Nothing', 'Two spikes'], 0, 'Summation turns many small pushes into one decision.'),
    ],
    plasticity: [
      Q('"Neurons that fire together..."', ['Wire together', 'Burn out together', 'Sleep together'], 0, 'Hebb\'s rule in one line.'),
      Q('Without practice, connections...', ['Fade', 'Grow forever', 'Stay unchanged'], 0, 'Use it or lose it.'),
      Q('Plasticity means the brain...', ['Can change its connections', 'Is made of plastic', 'Never changes'], 0, 'It rewires with experience.'),
      Q('Why can people learn to control a BCI?', ['Plasticity lets the brain adapt to the device', 'The device reads minds perfectly', 'It needs no practice'], 0, 'The brain learns the interface.'),
      Q('Which helps strengthen a connection?', ['Repeated practice', 'Doing it once', 'Avoiding it'], 0, 'Repetition builds the path.'),
    ],
    regions: [
      Q('Vision is processed mainly in the...', ['Occipital lobe', 'Parietal lobe', 'Frontal lobe'], 0, 'Back of the head.'),
      Q('Touch is mainly handled in the...', ['Parietal lobe', 'Occipital lobe', 'Temporal lobe'], 0, 'The somatosensory strip.'),
      Q('The hippocampus...', ['Writes new memories', 'Controls breathing', 'Processes vision'], 0, 'Damage it and new memories fail.'),
      Q('Planning and decisions are linked to the...', ['Frontal lobe', 'Occipital lobe', 'Cerebellum'], 0, 'The boss at the front.'),
      Q('Why do different regions matter for BCIs?', ['You place the sensors where the useful signal lives', 'They are all identical', 'Only one region exists'], 0, 'Motor cortex for movement, for example.'),
    ],
    bci: [
      Q('A neuron\'s preferred direction means...', ['It fires most for movement in one direction', 'It points at the skull', 'It never fires'], 0, 'This is called tuning.'),
      Q('A simple decoder...', ['Reads the loudest neurons to guess intent', 'Reads minds in full words', 'Turns neurons off'], 0, 'Signal in, intent out.'),
      Q('Why do implants need recalibration?', ['Noise and scar tissue change the signals over time', 'The brain gets bigger', 'The battery is slow'], 0, 'Signals drift, decoders must re-learn.'),
      Q('The BCI loop is...', ['Record, decode, act, feedback', 'Sleep, eat, repeat', 'Cut, paste, save'], 0, 'The user sees the result and adapts.'),
      Q('Which is a realistic BCI use today?', ['Moving a cursor or robotic arm', 'Reading private thoughts', 'Uploading memories'], 0, 'Intent to movement, not telepathy.'),
    ],
  }
})()
