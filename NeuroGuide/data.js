/* NeuroGuide content. Style rule: best-gossip-in-town. Do not change the teaching voice. */
const COURSE = {
  name: 'Neuro',
  key: 'neuroguide_learned',
  ytSuffix: 'neuroscience explained',
  insightLabel: 'The juicy part (key insight)',
  searchHint: 'Search: alpha, action potential, op-amp, P300, EEG…',
  heroTitle: 'Neuro<span>Guide</span>',
  heroText: 'The brain, brainwaves, and how to build a wearable brain-computer interface, told like the best gossip in town. Start at one neuron, end at a headband that reads your mind (a little, honestly, and with a lot of noise).',
  footer: 'Educational only. Not medical advice. Never connect homemade electronics that touch your body to mains power. Use batteries.'
};

const TAGS = {
  neuro: { label: 'Neuro',       color: '#4d9bff' },
  eeg:   { label: 'EEG',         color: '#8b7bff' },
  chem:  { label: 'Brain chem',  color: '#2ee6a6' },
  elec:  { label: 'Electronics', color: '#ffb454' },
  dsp:   { label: 'Signals',     color: '#22d3ee' },
  build: { label: 'Build',       color: '#ff7a90' },
  bci:   { label: 'BCI',         color: '#c58bff' },
  ref:   { label: 'Cheat sheet', color: '#9fb0cc' }
};

const SECTIONS = [
{
  id: 'foundations', icon: '🧠', title: 'Foundations',
  subtitle: 'Meet the gossips. One neuron, one spark, one very crowded group chat.',
  concepts: [
    {
      id: 'neuron-anatomy', title: 'The Neuron', tags: ['neuro'],
      chain: ["Dendrites listen", "Cell body (soma) decides", "Axon carries the message", "Terminals pass it on", "86 billion of these"],
      blurb: 'A neuron is a cell built for gossip. Ears on one end, a long cable in the middle, a megaphone on the other.',
      detail: `Your brain has about <strong>86 billion neurons</strong>. Every one has the same four-part design:
• <strong>Dendrites</strong>: branching "ears" that collect messages from other neurons.
• <strong>Soma</strong> (cell body): the office where all the incoming gossip gets added up and a decision is made.
• <strong>Axon</strong>: the long cable that sends the reply. Most are tiny, but one running from your spinal cord to your foot can be about 1 meter long.
• <strong>Axon terminals</strong>: the "megaphone" end that hands the message to the next cell.

One neuron can listen to thousands of others and talk to thousands more. That gives you roughly 100 trillion connections (synapses) in total. Nobody has ever fully mapped that group chat.

Neurons also do not divide the way skin cells do, which is why brain injuries are so hard to fix.`,
      memory: 'Dendrites = "Drink in" the news. Axon = "Away" it goes. Soma = the Summing office.',
      examTip: 'Messages flow ONE way through a neuron: dendrites to soma to axon to terminals. Mixing that up makes everything else confusing.',
      facts: ["About 86 billion neurons", "About 100 trillion synapses", "Dendrites receive", "Axon sends", "Axon can reach about 1 m", "Direction: dendrite to terminal"]
    },
    {
      id: 'resting-potential', title: 'The Resting Potential', tags: ['neuro', 'chem'],
      chain: ["Ions are unevenly spread", "K+ inside, Na+ outside", "Pump keeps it that way", "Membrane is mostly leaky to K+", "Inside sits at about -70 mV"],
      blurb: 'A resting neuron is a charged battery waiting for gossip. Inside is about 70 millivolts more negative than outside.',
      detail: `A neuron at rest is not "off". It is a loaded spring.

The setup:
• <strong>Inside</strong>: lots of potassium (K+), about 140 mM. Plus big negative proteins that cannot leave.
• <strong>Outside</strong>: lots of sodium (Na+), about 145 mM, and K+ is only about 5 mM.

Two things keep it that way:
• The <strong>sodium-potassium pump</strong> burns ATP to throw <strong>3 Na+ out</strong> and pull <strong>2 K+ in</strong>, every cycle. It uses a big chunk of the brain's energy.
• At rest the membrane has leaky K+ channels, so K+ drifts OUT, leaving the inside more negative.

Result: inside sits at about <strong>-70 mV</strong> compared to outside. Tiny numbers, but the membrane is only about 5 nm thick, so that voltage across it is a huge electric field (roughly 14 million volts per meter).

The BCI link: every signal you will ever record starts as ions moving across membranes. No ions moving, no EEG.`,
      memory: 'Potassium wants OUT (K for "Kick-out"). Sodium wants IN (a crowd rushing a free party).',
      examTip: 'Resting potential is set mostly by K+ leaking out, not by the pump directly. The pump just keeps the K+ and Na+ stocks topped up.',
      facts: ["Rest about -70 mV", "K+ inside about 140 mM", "Na+ outside about 145 mM", "Pump: 3 Na+ out, 2 K+ in", "Pump burns ATP", "Membrane about 5 nm thick"]
    },
    {
      id: 'action-potential', title: 'The Action Potential (the Spike)', tags: ['neuro'],
      chain: ["Input pushes voltage up", "Hits threshold (about -55 mV)", "Na+ channels fly open", "Na+ rushes in, then K+ rushes out", "A 1 ms spike travels down"],
      blurb: 'The spike is the neuron shouting. It is all-or-nothing: no whispering, no half-shouts. Either it fires or it does not.',
      detail: `When the voltage at the start of the axon climbs from -70 mV to about <strong>-55 mV (threshold)</strong>, voltage-gated sodium channels slam open.

The play-by-play:
1. <strong>Rising</strong>: Na+ pours in. The inside shoots up to about <strong>+30 to +40 mV</strong>.
2. <strong>Falling</strong>: sodium channels shut. Potassium channels open. K+ rushes out. Voltage crashes back.
3. <strong>Undershoot</strong>: briefly goes below -70 mV before settling.

Key facts:
• <strong>All-or-nothing</strong>: the spike is the same size every time. A stronger input does not give a bigger spike, it gives MORE spikes per second.
• Lasts only about <strong>1 millisecond</strong>.
• <strong>Refractory period</strong>: right after a spike the neuron cannot fire again for a moment (about 1 to 2 ms). That keeps spikes moving forward only.
• Firing rates range from 1 Hz to a few hundred Hz.

Each spike moves only a tiny amount of Na+ and K+, so the cell can fire many times before the pump needs to catch up.

Wait, so why does EEG show waves and not spikes? Because EEG mostly sees slower <em>synaptic</em> currents, not these quick spikes. Next concepts explain that.`,
      memory: 'Spike = a toilet flush. Push the handle lightly, nothing. Push past the threshold, the whole flush happens, same every time.',
      examTip: 'Strength is coded by FREQUENCY, not height. Harder stimulus means more spikes per second, never a taller spike.',
      facts: ["Threshold about -55 mV", "Peak about +30 to +40 mV", "Duration about 1 ms", "All-or-nothing", "Refractory period about 1 to 2 ms", "Rate = strength"]
    },
    {
      id: 'myelin-conduction', title: 'Myelin and Speed', tags: ['neuro'],
      chain: ["Naked axons are slow", "Glia wrap them in myelin", "Gaps (nodes) stay open", "Spike jumps node to node", "Up to about 100+ m/s"],
      blurb: 'Insulation makes the gossip travel faster. Myelin turns a slow jog into a bullet train.',
      detail: `An unwrapped axon passes a spike by regenerating it all along the way. Slow: roughly <strong>1 m/s</strong>.

<strong>Myelin</strong> is a fatty insulation wrapped around axons by glial cells. There are small gaps called <strong>nodes of Ranvier</strong>. The spike jumps from node to node. This is <strong>saltatory conduction</strong> ("saltatory" = jumping).

Speeds:
• Thin, unmyelinated pain fibers: about 0.5 to 2 m/s.
• Thick, myelinated motor fibers: up to about <strong>100 to 120 m/s</strong>, which is around 400 km/h.

Why you should care: when myelin breaks down (as in multiple sclerosis) signals slow down or fail.

Gossip tidbit: this is why stubbing your toe gives a "sharp" pain first (fast fibers) and a dull ache later (slow fibers).

For BCI: white matter (myelinated cables) is the wiring between brain regions. EEG does not see it directly, but timing delays between regions depend on it.`,
      memory: 'Myelin = the insulated express lane. Nodes of Ranvier = the toll booths where the spike gets a boost.',
      examTip: 'Myelin does NOT make the spike bigger. It saves the signal from leaking and lets it skip along, so it travels faster.',
      facts: ["Unmyelinated about 1 m/s", "Myelinated up to about 100+ m/s", "Gaps = nodes of Ranvier", "Saltatory = jumping", "Multiple sclerosis damages myelin"]
    },
    {
      id: 'synapse', title: 'The Synapse', tags: ['neuro', 'chem'],
      chain: ["Spike reaches terminal", "Ca2+ floods in", "Vesicles dump transmitter", "Transmitter crosses a 20 nm gap", "Next cell's receptors react"],
      blurb: 'Where one neuron hands the gossip to the next. A tiny gap, a chemical message, and a delay of about a millisecond.',
      detail: `Neurons do not touch. There is a gap of roughly <strong>20 nanometers</strong> (the synaptic cleft).

How the message crosses (chemical synapse):
1. A spike arrives at the terminal.
2. <strong>Calcium channels</strong> open. Ca2+ rushes in.
3. Calcium makes <strong>vesicles</strong> (little bubbles full of neurotransmitter) fuse with the membrane and dump their contents.
4. The transmitter drifts across the gap in microseconds.
5. It locks onto <strong>receptors</strong> on the other cell.
6. It gets cleaned up (broken down or taken back up).

The whole thing takes about <strong>0.5 to 1 ms</strong>. Slow compared to electricity, but it gives the brain a place to add, subtract and tune.

Chemical synapses are one-way. A few <strong>electrical synapses</strong> (gap junctions) exist too. They are faster and two-way.

The BCI link: EEG mainly measures what happens at the RECEIVING side of synapses, the postsynaptic currents. More on that in the EEG section.`,
      memory: 'Synapse = passing a note in class. Written (chemical), across a gap, takes a moment, and the other kid can ignore it.',
      examTip: 'Calcium is the trigger. No Ca2+ entry, no vesicle release, no message. This is how many toxins and drugs act.',
      facts: ["Gap about 20 nm", "Ca2+ triggers release", "Vesicles hold transmitter", "Delay about 0.5 to 1 ms", "Chemical synapses are one-way", "Gap junctions are electrical"]
    },
    {
      id: 'postsynaptic-potentials', title: 'EPSPs, IPSPs and Summation', tags: ['neuro', 'eeg'],
      chain: ["Transmitter binds receptor", "Small voltage change appears", "Excitatory pushes up (EPSP)", "Inhibitory pushes down (IPSP)", "Soma adds them all up"],
      blurb: 'Most gossip does not make a neuron shout. It nudges. The neuron adds up hundreds of nudges, and EEG listens to those nudges.',
      detail: `A single synapse barely does anything. The receiving cell gets a small voltage blip:
• <strong>EPSP</strong> (excitatory postsynaptic potential): pushes the voltage UP toward threshold. Often about 1 mV or less.
• <strong>IPSP</strong> (inhibitory): pushes it DOWN, away from threshold.

The neuron adds everything together:
• <strong>Spatial summation</strong>: lots of inputs at the same time from different places.
• <strong>Temporal summation</strong>: repeated inputs close together in time.

If the total at the axon start reaches about -55 mV, the neuron fires. If not, nothing.

Why this is the heart of EEG: these postsynaptic potentials are slow (tens of milliseconds) and happen in dendrites. When thousands of neighboring neurons do it together, their currents add up and reach the scalp. Spikes are too quick and too scattered to add up that way.

So the brain's electrical "chatter" you see in EEG is mostly the <strong>sum of dendrite nudges</strong>, not spikes.`,
      memory: 'Neuron = a judge. Hundreds of people yell "yes" (EPSP) or "no" (IPSP). Only when the yes pile beats the threshold does the judge bang the gavel (spike).',
      examTip: 'EEG = synaptic potentials, not action potentials. That is why EEG waves are slow (under about 100 Hz) and need many neurons firing in sync.',
      facts: ["EPSP up, IPSP down", "About 1 mV per EPSP", "Spatial and temporal summation", "Threshold decides firing", "EEG mostly sees synaptic potentials"]
    },
    {
      id: 'glia', title: 'Glia, the Support Crew', tags: ['neuro'],
      chain: ["Neurons get the fame", "Glia do the work", "Astrocytes feed and clean", "Oligodendrocytes make myelin", "Microglia are the cleanup cops"],
      blurb: 'Neurons get all the credit. Glia are the roommates doing the dishes, cooking the food and calling the cops.',
      detail: `For decades glia were thought to be "glue" (the name literally means glue). The count is roughly one glial cell for every neuron (about 85 billion glia vs 86 billion neurons).

The crew:
• <strong>Astrocytes</strong>: star-shaped. Feed neurons, mop up excess K+ and glutamate, and help control blood flow to busy areas.
• <strong>Oligodendrocytes</strong>: wrap axons in myelin (in the brain and spinal cord).
• <strong>Microglia</strong>: the brain's immune cells. Clear debris and prune synapses.
• <strong>Ependymal cells</strong>: line the fluid-filled spaces and help make cerebrospinal fluid.

Why a BCI builder cares:
• The brain's scar tissue (glial scarring) is one reason implanted electrodes lose signal over months to years.
• Astrocytes help link neural activity to blood flow, which is what fMRI actually measures.`,
      memory: 'Glia = "Good Little Insulators and Attendants" (silly, but it sticks). They keep the neurons alive and talking.',
      examTip: 'The old claim "10 times more glia than neurons" is a myth. Modern counts show roughly 1 to 1.',
      facts: ["About 1:1 glia to neurons", "Astrocytes feed and clean", "Oligodendrocytes make myelin", "Microglia are immune cells", "Scarring hurts implants"]
    },
    {
      id: 'brain-regions', title: 'Brain Map: Who Lives Where', tags: ['neuro'],
      chain: ["Cortex thinks and plans", "Cerebellum fine-tunes movement", "Thalamus is the relay hub", "Hippocampus makes memories", "Brainstem keeps you alive"],
      blurb: 'The brain is a neighborhood. Learn who lives where, because every EEG electrode sits over one of these addresses.',
      detail: `The brain weighs about 1.4 kg (2% of body weight) but uses about <strong>20% of your energy</strong>, roughly 20 watts, like a dim light bulb.

The neighborhood:
• <strong>Frontal lobe</strong>: planning, decisions, personality, and the motor cortex (movement).
• <strong>Parietal lobe</strong>: touch and body sense, spatial awareness.
• <strong>Temporal lobe</strong>: hearing, language, memory (hippocampus sits inside).
• <strong>Occipital lobe</strong>: vision. At the very back.
• <strong>Cerebellum</strong>: balance and smooth movement. Holds more than half of all neurons (about 69 billion of 86 billion).
• <strong>Thalamus</strong>: the relay hub. Nearly all senses pass through here on the way to cortex.
• <strong>Hippocampus</strong>: forms new memories.
• <strong>Amygdala</strong>: emotion, especially fear.
• <strong>Brainstem</strong>: breathing, heartbeat, wakefulness.

Where BCI electrodes go:
• Motor cortex (strip across the top): imagined movement.
• Occipital: visual stimuli, alpha waves.
• Frontal: attention, workload.`,
      memory: 'Occipital = "Optics at the back" (vision). Frontal = "Future planning" in front. Cerebellum = "Cute little brain" at the back bottom, runs the smooth moves.',
      examTip: 'The cerebellum is small by volume (about 10%) but has most of the neurons. Size is not neuron count.',
      facts: ["Brain about 1.4 kg", "Uses about 20% of body energy", "About 20 W", "Occipital = vision", "Motor cortex in frontal lobe", "Cerebellum holds most neurons"]
    },
    {
      id: 'cortex-pyramidal', title: 'The Cortex and Pyramidal Cells', tags: ['neuro', 'eeg'],
      chain: ["Cortex = 6 layers", "About 2 to 4 mm thick", "Pyramidal cells point upright", "Aligned cells make dipoles", "Dipoles add up to EEG"],
      blurb: 'Why EEG works at all: the cortex is built like a field of corn, all the stalks pointing the same way.',
      detail: `The <strong>cortex</strong> is the folded outer layer of the brain, only about 2 to 4 mm thick, organized into <strong>6 layers</strong>.

The main cell type is the <strong>pyramidal neuron</strong>, about 70 to 80% of cortical neurons. Shape matters:
• A long main dendrite points toward the surface.
• All pyramidal cells in a patch point the SAME way, perpendicular to the cortex surface.

When a synapse fires on the top of one of these cells, current flows along the cell. That creates a tiny <strong>dipole</strong>, positive at one end and negative at the other.

Because neighbors are all aligned, their dipoles ADD up instead of cancelling. That is a requirement for EEG: you need roughly <strong>tens of thousands to millions of neurons</strong> firing together to get a signal strong enough to reach the scalp.

Why you cannot see deep structures well: the farther the source, the weaker the signal. EEG sees the cortex surface well. The hippocampus and thalamus are essentially hidden.`,
      memory: 'Pyramidal cells = a stadium wave. One person standing up means nothing. A thousand in sync, you see it from space.',
      examTip: 'EEG needs SYNCHRONY. 10,000 neurons firing at random cancel out. 10,000 firing together can reach the scalp. That is why brainwaves are rhythms.',
      facts: ["Cortex 2 to 4 mm thick", "6 layers", "Pyramidal = about 70 to 80% of cortical neurons", "Aligned dipoles add up", "Deep sources are hard to see"]
    },
    {
      id: 'plasticity', title: 'Plasticity: Fire Together, Wire Together', tags: ['neuro'],
      chain: ["Neurons that fire together", "Strengthen their synapse", "Long-term potentiation (LTP)", "Unused links fade", "Practice rewires the brain"],
      blurb: 'The brain rewires itself with practice. That is how you learn to ride a bike, and how you learn to control a BCI.',
      detail: `Donald Hebb proposed it in 1949: when neuron A repeatedly helps neuron B fire, the connection gets stronger. Short version: <strong>cells that fire together, wire together</strong>.

The mechanism, <strong>long-term potentiation (LTP)</strong>:
• Needs the NMDA receptor, which only opens when the receiving cell is already active AND glutamate arrives (a coincidence detector).
• Calcium flows in, and the cell inserts more receptors. The synapse is now stronger for hours, days, or longer.
• The opposite, <strong>long-term depression (LTD)</strong>, weakens unused connections.

Why BCI people love this:
• Controlling a BCI is a <em>skill</em>. The brain learns it, just like a sport.
• Users get better with practice (weeks). Good systems adapt to the user, and the user adapts to the system. Two learners at once.
• But it also means the signal changes day to day, so you need recalibration.`,
      memory: 'Plasticity = a path through grass. The more people walk it, the clearer it gets. Stop walking, the grass grows back.',
      examTip: 'In a BCI, the brain is part of the system. Both sides adapt. If your classifier keeps changing, the user cannot learn it. Stability helps learning.',
      facts: ["Hebb 1949", "LTP strengthens synapses", "LTD weakens them", "NMDA receptor = coincidence detector", "BCI use is a learned skill"]
    },
    {
      id: 'neural-code', title: 'The Neural Code', tags: ['neuro', 'bci'],
      chain: ["Brain talks in spikes", "Rate code: how many", "Temporal code: when", "Population code: who together", "Decoders read the crowd"],
      blurb: 'How does a bunch of identical spikes carry meaning? By who fires, how often, and when. A BCI is just a translator for that code.',
      detail: `Every spike looks the same. Meaning comes from patterns:
• <strong>Rate code</strong>: how many spikes per second. Harder stimulus, higher rate.
• <strong>Temporal code</strong>: the exact timing of spikes, down to milliseconds.
• <strong>Population code</strong>: the pattern across MANY neurons. This is where the real power is.

Classic example: in the motor cortex, each neuron has a "preferred direction" for arm movement. One neuron is vague. But combine 100 neurons and the average points where the hand is going (the <strong>population vector</strong>, Georgopoulos, 1980s).

That is exactly what invasive BCIs do: record from dozens to hundreds of neurons, then decode intended movement.

Scalp EEG cannot see single neurons. It sees population-level <strong>rhythms</strong> (alpha, mu, beta). So non-invasive BCIs decode much coarser things: "left or right hand", "attending or not", "this flashing letter".

Honest summary: invasive = high detail, surgery. Non-invasive = low detail, safe, cheap.`,
      memory: 'One person in a crowd shouting means nothing. Listen to the whole stadium and you know who scored.',
      examTip: 'Do not expect EEG to read thoughts. It reads broad states and rhythms. Anyone claiming otherwise is selling something.',
      facts: ["Rate, temporal, population codes", "Population vector (Georgopoulos)", "Invasive BCI = single neurons", "EEG = population rhythms", "Coarse but safe"]
    }
  ]
},
{
  id: 'eeg', icon: '🌊', title: 'Brainwaves & EEG',
  subtitle: 'What the headband actually hears, and the five gossip channels you can tune in to.',
  concepts: [
    {
      id: 'what-eeg-measures', title: 'What EEG Actually Measures', tags: ['eeg'],
      chain: ["Neurons sync up", "Dipoles add up", "Current spreads through brain and skull", "Weak voltage hits the scalp", "Electrodes pick up microvolts"],
      blurb: 'EEG is eavesdropping on a stadium crowd from the parking lot, through a thick wall. You hear the roar, not the words.',
      detail: `<strong>EEG (electroencephalography)</strong> records tiny voltage differences on the scalp. The first human EEG was recorded by Hans Berger in 1924.

The signal path:
1. Thousands of aligned pyramidal neurons have synchronized postsynaptic currents.
2. The voltage spreads through brain, fluid, skull and skin (<strong>volume conduction</strong>).
3. By the time it reaches the scalp it is smeared and weak.

Numbers:
• Scalp EEG amplitude: about <strong>10 to 100 microvolts (uV)</strong>. One microvolt is a millionth of a volt.
• Your phone battery is about 4 million microvolts. EEG is a whisper.
• Frequency range of interest: about 0.5 to 40 Hz (up to about 100 Hz in some research).

The skull blurs the picture:
• <strong>Time resolution</strong>: excellent, milliseconds.
• <strong>Spatial resolution</strong>: poor, about centimeters. The skull smears sources like frosted glass.

Also, EEG measures a <strong>difference</strong> between two points (an electrode and a reference). A voltage alone means nothing, it is always "compared to something".`,
      memory: 'EEG = listening to a concert from outside the building. You hear rhythm and volume, not individual singers.',
      examTip: 'Every EEG channel is a DIFFERENCE between an active electrode and a reference. Change the reference, change the picture.',
      facts: ["Berger, 1924", "Scalp EEG about 10 to 100 uV", "Useful range about 0.5 to 40 Hz", "Milliseconds time resolution", "Centimeters spatial resolution", "Always a voltage difference"]
    },
    {
      id: 'frequency-bands', title: 'The Five Brainwave Bands', tags: ['eeg'],
      chain: ["Delta: 0.5 to 4 Hz", "Theta: 4 to 8 Hz", "Alpha: 8 to 13 Hz", "Beta: 13 to 30 Hz", "Gamma: above 30 Hz"],
      blurb: 'Brainwaves come in five flavors, sorted by speed. Slow means sleepy or idle. Fast means busy.',
      detail: `A "Hz" is cycles per second. Alpha at 10 Hz means the wave goes up and down 10 times every second.

The bands:
• <strong>Delta (0.5 to 4 Hz)</strong>: deep sleep. Big and slow.
• <strong>Theta (4 to 8 Hz)</strong>: drowsy, daydreaming, some memory work.
• <strong>Alpha (8 to 13 Hz)</strong>: relaxed and awake, especially with eyes closed.
• <strong>Beta (13 to 30 Hz)</strong>: alert, thinking, active.
• <strong>Gamma (30+ Hz)</strong>: fast local processing. Tiny and easily contaminated by muscle noise.

Boundaries are fuzzy and vary by paper (some say alpha is 8 to 12). Do not treat them as hard walls.

A big, honest warning: "alpha = relaxed, beta = focused" is a rough story. The same band can mean different things in different brain areas. Frontal theta and occipital alpha are not the same animal.

Also, the brain always runs all bands at once. You are looking at <strong>how much power</strong> each band has, compared to normal.`,
      memory: 'Dumb Teachers Always Bore Gen-Z: Delta, Theta, Alpha, Beta, Gamma. Slow to fast.',
      examTip: 'Band edges are conventions, not biology. Always check which edges a paper or device uses before comparing numbers.',
      facts: ["Delta 0.5 to 4 Hz", "Theta 4 to 8 Hz", "Alpha 8 to 13 Hz", "Beta 13 to 30 Hz", "Gamma above 30 Hz", "All bands exist at once"]
    },
    {
      id: 'delta-theta', title: 'Delta and Theta: The Sleepy Channels', tags: ['eeg'],
      chain: ["Brain slows down", "Delta in deep sleep", "Theta in drowsy states", "Frontal midline theta in effort", "Too much while awake = flag"],
      blurb: 'The slow channels. They run your deep sleep and show up when you are drifting off or really straining your mind.',
      detail: `<strong>Delta (0.5 to 4 Hz)</strong>
• Dominant in deep (slow-wave) sleep. Large amplitude, often over 100 uV.
• Big delta while AWAKE in an adult can signal brain injury or, much more often in a DIY setup, an artifact (blinks, sweat drift, cable movement).

<strong>Theta (4 to 8 Hz)</strong>
• Appears when drowsy, in light sleep, and during meditation.
• <strong>Frontal midline theta</strong> rises during focused mental effort (like arithmetic).
• In the hippocampus, theta organizes memory. Scalp EEG cannot see that directly.

Practical gossip for builders:
• Slow drifts in your recording usually come from sweat, electrode movement, or poor contact. They land in the delta range and look like brain activity.
• A good habit: look at the raw trace before trusting a band-power number.

Drowsiness detection (a real use): theta and alpha rise while beta falls as you get sleepy. Some driver-monitoring research uses exactly this.`,
      memory: 'Delta = Deep sleep. Theta = Thinking hard or drifting off (the "T" for Tired and Trying).',
      examTip: 'In DIY EEG, "delta" is often just your electrode moving. Always rule out artifacts before saying the brain did it.',
      facts: ["Delta 0.5 to 4 Hz", "Deep sleep dominant", "Theta 4 to 8 Hz", "Frontal midline theta = effort", "Sweat and motion fake delta", "Drowsiness raises theta and alpha"]
    },
    {
      id: 'alpha-rhythm', title: 'Alpha: The Closed-Eyes Rhythm', tags: ['eeg', 'bci'],
      chain: ["Close your eyes", "Visual cortex idles", "Neurons sync at about 10 Hz", "Alpha power jumps", "Open your eyes: it vanishes"],
      blurb: 'The easiest brainwave to catch and the best first test for any homemade EEG. Close your eyes and watch the 10 Hz bump appear.',
      detail: `Hans Berger saw it first, so it is also called the <strong>Berger rhythm</strong>.

The facts:
• Strongest at the <strong>back of the head</strong> (occipital, electrodes O1 and O2).
• Frequency about <strong>8 to 12 Hz</strong>, most adults peak near 10 Hz.
• Amplitude about 10 to 50 uV, large for EEG.
• Appears when you are relaxed with <strong>eyes closed</strong>. It drops sharply when you open your eyes or focus on a visual task. This drop is called <strong>alpha blocking</strong> (or desynchronization).

Why it happens: with no visual input the visual cortex idles and its neurons fall into a shared rhythm. Visual input breaks the rhythm.

Why you care:
• It is the classic <strong>sanity test</strong> for a DIY EEG. If your device cannot show alpha rising when you close your eyes, something is wrong (electrode contact, gain, filter).
• It is the simplest BCI: control something by opening and closing your eyes.

A caveat: some people (a few percent) have very weak alpha. It does not mean the device is broken.`,
      memory: 'Alpha = "All is Peaceful, Heads Absent" (eyes closed, mind idle). Open your eyes and the party stops.',
      examTip: 'Your first test, always: eyes open 10 seconds, eyes closed 10 seconds, watch for a 10 Hz bump at O1 or O2. No bump, fix your setup.',
      tryTip: 'Record 10 s eyes open, then 10 s eyes closed, at O1 or O2. Compute the power at 8 to 12 Hz for both. A ratio above about 2 is a good sign.',
      facts: ["Berger rhythm", "8 to 12 Hz", "Occipital (O1, O2)", "Eyes closed = alpha up", "Alpha blocking when eyes open", "Best first test for DIY EEG"]
    },
    {
      id: 'mu-beta-rhythm', title: 'Mu and Beta: The Movement Channels', tags: ['eeg', 'bci'],
      chain: ["Motor cortex idles at rest", "Rhythm at about 8 to 13 Hz (mu)", "You move or imagine moving", "Power drops (ERD)", "Beta bounces back afterward"],
      blurb: 'Mu looks like alpha but lives over the motor strip. It disappears when you move, even if you only THINK about moving. That is the trick behind a lot of BCIs.',
      detail: `<strong>Mu rhythm</strong>: about 8 to 13 Hz, over the <strong>sensorimotor cortex</strong> (electrodes C3, Cz, C4). Strong when the body is at rest.

What happens when you move:
• Mu and beta power <strong>drop</strong>. This is <strong>event-related desynchronization (ERD)</strong>.
• After the movement ends, beta power <strong>jumps above normal</strong>: the <strong>beta rebound</strong> (event-related synchronization, ERS).

The magic trick: it also happens when you only <strong>imagine</strong> the movement. No muscles needed. That is the base of <strong>motor imagery BCIs</strong>.

It is also lateralized:
• Imagine moving your RIGHT hand: ERD at C3 (left side of the brain).
• Imagine your LEFT hand: ERD at C4 (right side).
• The brain's wiring crosses over (left brain controls right body).

Formula: <strong>ERD% = (A - R) / R x 100</strong>, where A is power during the task and R is power at rest. Negative = ERD. A drop of 30 to 50% is typical.`,
      memory: 'Mu = Motor area, Move it and it goes away. C3 and C4: "Contra" side. Right hand, Left brain, C3.',
      examTip: 'Left hand imagery shows up at C4 (right). Contralateral, not same-side. Mixing the sides up flips every result.',
      tryTip: 'Sit still 5 s (rest), then imagine squeezing your right hand 5 s. Compare 8 to 13 Hz power at C3 between the two. Expect a modest drop, not a huge one.',
      facts: ["Mu about 8 to 13 Hz", "Over C3, Cz, C4", "ERD = power drop with movement", "ERS = beta rebound", "Works with imagined movement", "Contralateral: right hand, C3"]
    },
    {
      id: 'gamma-waves', title: 'Gamma: Tiny and Overhyped', tags: ['eeg'],
      chain: ["Fast rhythm above 30 Hz", "Local neurons sync", "Linked to attention and binding", "Very small amplitude", "Muscles drown it out"],
      blurb: 'Gamma gets the most hype and the least reliability. Tiny signal, noisy channel, easy to fake with a clenched jaw.',
      detail: `<strong>Gamma</strong> is roughly 30 to 100 Hz. In research it is linked to attention, perception, and "binding" features together (color and shape of one object).

Problems for a hobby builder:
• Very small amplitude, often under a few microvolts at the scalp.
• <strong>Muscle activity (EMG)</strong> lives in the same frequencies and is hundreds of times larger. Clenching your jaw or tensing your forehead looks like a gamma burst.
• Many "gamma" claims in consumer EEG products are really muscle.

How to stay honest:
• Look at where it appears. Real brain gamma is local. Muscle gamma shows up near temples, forehead and neck and is broadband (a wide smear across frequencies).
• Keep the jaw relaxed.
• Treat gamma as a research topic, not a first BCI feature.

Also note: 50 or 60 Hz mains hum sits right inside the gamma range, which makes things worse. A notch filter helps but also cuts real signal there.`,
      memory: 'Gamma = the tiny fast whisper that a loud muscle can always drown out. Treat any "gamma" claim like a rumor: verify before you share.',
      examTip: 'If it looks like gamma and you clenched your teeth, it is EMG. Do the jaw test before believing any high-frequency signal.',
      facts: ["About 30 to 100 Hz", "Linked to attention and binding", "Tiny at the scalp", "EMG contaminates it", "Mains hum sits in the range", "Not a beginner feature"]
    },
    {
      id: 'ten-twenty-system', title: 'The 10-20 System', tags: ['eeg'],
      chain: ["Measure nasion to inion", "Mark points at 10% and 20%", "Letters name the lobe", "Odd = left, even = right", "z = midline"],
      blurb: 'The universal addressing system for the scalp. Everyone uses it, so you can say "C3" and any lab knows where you mean.',
      detail: `Electrodes are placed at positions found by measuring the head. The name comes from the spacing: <strong>10% and 20%</strong> of the total distance front to back (nasion to inion) and left to right.

The naming:
• <strong>Letters</strong> = region: <strong>F</strong> frontal, <strong>C</strong> central, <strong>P</strong> parietal, <strong>O</strong> occipital, <strong>T</strong> temporal. <strong>Fp</strong> = frontal pole (forehead).
• <strong>Numbers</strong>: <strong>odd</strong> = LEFT side, <strong>even</strong> = RIGHT side. Higher number = farther from the midline.
• <strong>z</strong> = midline ("zero"): Fz, Cz, Pz.

Spots you will use a lot:
• <strong>Fp1, Fp2</strong>: forehead. Easy, no hair. Blinks show up strong.
• <strong>C3, Cz, C4</strong>: over the motor cortex. Motor imagery.
• <strong>O1, O2</strong>: back of the head. Alpha and visual BCIs.
• <strong>A1, A2</strong>: earlobes (common reference) and <strong>mastoids</strong> (bone behind the ear).

The standard cap has 19 electrodes; denser versions (10-10) go up to about 64 or more. A hobby build with 4 to 8 channels is perfectly fine for learning.`,
      memory: 'Odd = Left, Even = Right: "Left is Odd, Right is Even, both are Fine". And z is the Zero line, down the middle.',
      examTip: 'C3 is the LEFT motor area (odd = left). It reads the RIGHT hand. Both facts are true at once.',
      facts: ["Spacing 10% and 20%", "Odd = left, even = right", "z = midline", "Fp = forehead", "C3, Cz, C4 = motor", "O1, O2 = visual cortex"]
    },
    {
      id: 'electrodes-contact', title: 'Electrodes, Gel and Impedance', tags: ['eeg', 'elec'],
      chain: ["Skin is a bad conductor", "Gel bridges the gap", "Ag/AgCl electrode converts ions to electrons", "Low impedance = clean signal", "Dry electrodes trade quality for ease"],
      blurb: 'The electrode is the microphone. A bad microphone makes everything else pointless, so contact quality is gossip item number one.',
      detail: `The scalp carries current with ions. Your wires carry it with electrons. The electrode converts one to the other.

Types:
• <strong>Wet (gel) electrodes</strong>: <strong>Ag/AgCl</strong> (silver / silver chloride) with conductive gel. Best quality, stable, messy.
• <strong>Dry electrodes</strong>: spikes or metal pads that push through hair. Fast to put on, but higher noise and motion sensitivity.

<strong>Impedance</strong> is the resistance-like opposition to the signal at the skin-electrode contact (measured in ohms at about 10 Hz or so).
• Wet, well-prepared skin: aim for <strong>below about 5 to 10 kOhm</strong>.
• Dry electrodes: often hundreds of kOhm up to a few MOhm. Needs an amplifier with very high input impedance.

Why it matters: the electrode impedance and the amplifier input form a voltage divider. If the amplifier input is not much bigger than the electrode impedance, you lose signal. Mismatched electrodes also make mains hum much worse.

Tips:
• Gently clean the skin with alcohol, and part the hair.
• Make sure all electrodes have similar impedance.
• Do not use metal that corrodes or irritates skin.`,
      memory: 'Gel = a conductive handshake. Without it, the electrode is trying to hear you through a thick winter coat.',
      examTip: 'Poor contact does not just make less signal. It makes MORE noise, especially 50 or 60 Hz hum. Fix contact before touching software.',
      tryTip: 'Use a cheap multimeter to check resistance between two electrodes on your forehead. Rubbing skin gently with an alcohol wipe should lower it noticeably.',
      facts: ["Ag/AgCl is the standard", "Wet: aim below about 5 to 10 kOhm", "Dry: hundreds of kOhm or more", "Impedance at amplifier input matters", "Match electrodes", "Contact causes mains hum"]
    },
    {
      id: 'eeg-artifacts', title: 'Artifacts: The Impostors', tags: ['eeg'],
      chain: ["Eyes blink", "Jaw clenches", "Cable swings", "Mains hum creeps in", "Impostors fake brainwaves"],
      blurb: 'Most of what a cheap EEG shows is not your brain. It is your eyes, your jaw, your cables and the wall outlet. Learn the impostors.',
      detail: `An <strong>artifact</strong> is any signal in the recording that is not brain activity. They are often 10 times bigger than the brain.

The usual suspects:
• <strong>Blinks and eye movements</strong>: the eye is a tiny battery (cornea positive). Blinks make slow, big spikes at the forehead, around 100 to 200 uV. Look like delta.
• <strong>Muscle (EMG)</strong>: jaw, forehead, neck. Broadband noise, hits beta and gamma.
• <strong>Mains hum (50 or 60 Hz)</strong>: from nearby wiring. Shows as a sharp spike at exactly 50 or 60 Hz.
• <strong>Movement and cable sway</strong>: slow drifts and jumps.
• <strong>Sweat and skin potentials</strong>: very slow drifts under 1 Hz.
• <strong>Heartbeat (ECG)</strong>: regular blips, especially with ear references.

Strategies:
• <strong>Prevent</strong> first: good contact, relaxed face, short secured cables, battery power.
• <strong>Detect</strong>: reject any epoch with amplitude above about 100 uV.
• <strong>Correct</strong>: filters, regression, or ICA (later in Signals).

Blinks are not always the enemy: a blink is a loud, reliable signal. Some of the simplest "BCIs" use it on purpose.`,
      memory: 'Impostors, loudest first: Blink (big, slow), Bite (jaw, fast, broad), Buzz (50/60 Hz), Bump (cable). The 4 B\'s.',
      examTip: 'If your "brain signal" is bigger than about 100 uV, assume artifact first. Brain activity at the scalp is small.',
      tryTip: 'On purpose, blink 5 times, clench your jaw 5 times, and swing a cable. Record each. Learn what each impostor looks like so you spot it later.',
      facts: ["Artifacts can be 10x the brain", "Blinks about 100 to 200 uV", "EMG is broadband", "Mains = sharp 50 or 60 Hz", "Reject epochs above about 100 uV", "Prevention beats correction"]
    },
    {
      id: 'sleep-stages-eeg', title: 'Sleep Stages in EEG', tags: ['eeg'],
      chain: ["Awake: alpha and beta", "N1: drifting, theta", "N2: spindles and K-complexes", "N3: big slow delta", "REM: fast, dreamy, muscles off"],
      blurb: 'Every night your brain cycles through five very different EEG looks. Sleep is the best free demo of the whole band chart.',
      detail: `A full night is made of cycles of about <strong>90 minutes</strong>, repeating 4 to 6 times.

The stages:
• <strong>Awake</strong>: alpha (eyes closed) and beta (eyes open, thinking).
• <strong>N1</strong>: light sleep, a few minutes. Alpha fades, theta appears.
• <strong>N2</strong>: about half the night. Theta background plus two signature shapes: <strong>sleep spindles</strong> (short bursts at about 12 to 15 Hz) and <strong>K-complexes</strong> (one big sharp wave).
• <strong>N3</strong> (deep, slow-wave sleep): big, slow <strong>delta</strong> waves, often above 75 uV. Mostly in the first half of the night. Hardest to wake from.
• <strong>REM</strong>: EEG looks almost like being awake (fast, low amplitude), but your muscles are switched off. Vivid dreams, rapid eye movements.

Why this matters for you:
• It shows how the same brain makes totally different rhythms depending on its state, which is why BCI baselines drift.
• Drowsiness detection and sleep-staging are real EEG applications, and sleep datasets (like PhysioNet Sleep-EDF) are free.
• Do not trust consumer sleep "scores" blindly: proper staging uses EEG, eye and muscle signals together.`,
      memory: 'Sleep goes down the stairs and back up: light (N1), medium (N2), deep (N3), then dreaming (REM), and repeat. Delta is the deep end of the pool.',
      examTip: 'REM looks like wakefulness in EEG. That is why it is also called "paradoxical sleep". The giveaway is the missing muscle tone.',
      facts: ["Cycle about 90 min", "N3 = big delta", "N2 has spindles about 12 to 15 Hz", "K-complex in N2", "REM looks like waking EEG", "Sleep-EDF is a free dataset"]
    },
    {
      id: 'eeg-vs-other-methods', title: 'EEG vs the Other Brain Scanners', tags: ['eeg', 'bci'],
      chain: ["EEG: fast, cheap, blurry", "MEG: fast, costly, sharper", "fMRI: slow, detailed", "ECoG: on the brain surface", "Implants: single neurons"],
      blurb: 'Every method trades speed, detail, cost and risk. EEG wins on cheap and safe, loses on detail.',
      detail: `A cheat-sheet of the field:
• <strong>EEG</strong>: scalp voltage. Time resolution about 1 ms, space about cm. Cheap, portable, safe. Weak signal. This is what you will build.
• <strong>MEG</strong>: magnetic fields from the same currents. Better spatial detail, but needs a shielded room and expensive sensors (the fields are about a billion times weaker than Earth's).
• <strong>fMRI</strong>: blood-oxygen changes (BOLD). Excellent detail (about 1 to 3 mm) but slow (seconds) and a huge machine.
• <strong>ECoG</strong>: electrodes placed on the brain surface under the skull. Much stronger signal, requires surgery.
• <strong>Intracortical arrays</strong> (e.g. Utah array): needles that record single neurons. Best detail, most invasive.
• <strong>fNIRS</strong>: near-infrared light measures blood oxygen. Portable, slow like fMRI.

The rule: <strong>closer to the neurons = better signal = more risk</strong>.

Why EEG for a wearable: you cannot put a hobbyist near anyone's cortex with a drill. Safe, cheap, mobile, and fast enough for real-time feedback.`,
      memory: 'Distance = clarity. Press your ear against the stadium wall (ECoG), stand outside (EEG), or watch from a satellite (fMRI).',
      examTip: 'There is no "best" method. EEG gives timing, fMRI gives location, implants give detail. Pick by the question you are asking.',
      facts: ["EEG: ms and cm", "fMRI: about 1 to 3 mm, seconds", "MEG needs shielding", "ECoG needs surgery", "Utah array records single neurons", "fNIRS = light and blood oxygen"]
    }
  ]
},
{
  id: 'brainchem', icon: '⚗️', title: 'Brain Biochemistry',
  subtitle: 'The chemical gossip. Who gets excited, who calms things down, and who makes you feel things.',
  concepts: [
    {
      id: 'neurotransmitters-overview', title: 'Neurotransmitters: The Messengers', tags: ['chem'],
      chain: ["Made inside the neuron", "Stored in vesicles", "Released on a spike", "Bind receptors", "Cleaned up fast"],
      blurb: 'Neurotransmitters are the actual words in the gossip. Different molecules, different meanings, and the receiver decides what they do.',
      detail: `A <strong>neurotransmitter</strong> is a small chemical a neuron releases to talk to the next cell. The life cycle:
1. <strong>Made</strong> in the neuron (from food-derived building blocks, like amino acids).
2. <strong>Packed</strong> into vesicles.
3. <strong>Released</strong> when a spike brings in calcium.
4. <strong>Binds</strong> to receptors on the receiving cell.
5. <strong>Cleaned up</strong>: either broken down by enzymes, or pulled back in (<strong>reuptake</strong>).

Big idea: the molecule is NOT excitatory or inhibitory by itself. The <strong>receptor</strong> decides. The same molecule (like acetylcholine) can excite one cell and calm another.

The main players (details in the next concepts):
• <strong>Glutamate</strong>: the main excitatory one.
• <strong>GABA</strong>: the main inhibitory one.
• <strong>Dopamine, serotonin, noradrenaline, acetylcholine</strong>: modulators that tune the mood of the whole network.

Why a BCI builder cares: these chemicals change EEG patterns. Coffee, a sedative, or a bad night's sleep all change your brainwaves. Your signals are never "just the brain's electricity", they are chemistry too.`,
      memory: 'Neurotransmitter = a word. Receptor = the listener who decides what the word means. Same word, different ears, different reactions.',
      examTip: 'The transmitter does not decide excitatory vs inhibitory. The RECEPTOR does. Cleanup (reuptake or breakdown) is how the message ends.',
      facts: ["Released with Ca2+ entry", "Receptor decides the effect", "Reuptake cleans up", "Glutamate = main excite", "GABA = main inhibit", "Modulators tune networks"]
    },
    {
      id: 'glutamate-gaba', title: 'Glutamate vs GABA: The Gas and the Brake', tags: ['chem', 'eeg'],
      chain: ["Glutamate = gas pedal", "GABA = brake pedal", "Balance keeps things stable", "Too much gas = seizure", "Too much brake = sedation"],
      blurb: 'The two biggest gossips in the brain. One yells "go!", the other yells "chill!", and EEG rhythms come from their tug-of-war.',
      detail: `<strong>Glutamate</strong> is the main <strong>excitatory</strong> transmitter. Roughly 80 to 90% of brain synapses use it. Pushes neurons toward firing.

<strong>GABA</strong> is the main <strong>inhibitory</strong> transmitter. It makes neurons less likely to fire. It is made from glutamate (one enzyme step away).

The two must stay balanced (<strong>E/I balance</strong>).
• Too much excitation or too little inhibition: runaway firing. A <strong>seizure</strong> looks like huge, rhythmic, spiking EEG.
• Too much inhibition: sedation, anesthesia.

Everyday examples:
• <strong>Benzodiazepines</strong> (like diazepam) boost GABA-A receptors and calm you. EEG shows more beta.
• <strong>Alcohol</strong> boosts GABA and also blocks some glutamate receptors (NMDA). Double calming.
• <strong>Ketamine</strong> blocks NMDA receptors.

Link to EEG rhythms: interacting excitatory and inhibitory neurons are a main source of brain oscillations. GABA cells set the beat, and glutamate cells follow it. Gamma rhythms in particular come from this push and pull.`,
      memory: 'Glutamate = Go. GABA = "Gotta Be Alright" calm. Gas and Brake.',
      examTip: 'The brain is never "just excited". It runs at a balance. Epilepsy, anesthesia and many drugs are essentially E/I balance changes.',
      facts: ["Glutamate = main excitatory", "GABA = main inhibitory", "About 80 to 90% of synapses use glutamate", "Seizure = E/I imbalance", "Benzodiazepines boost GABA-A", "Alcohol boosts GABA, blocks NMDA"]
    },
    {
      id: 'dopamine', title: 'Dopamine: The Hype Man', tags: ['chem'],
      chain: ["Surprise good thing happens", "Dopamine neurons burst", "Brain flags it as worth repeating", "Motivation goes up", "Predictions get updated"],
      blurb: 'Dopamine is not the pleasure chemical. It is the "wait, that was better than expected, do that again" chemical.',
      detail: `Dopamine neurons live mainly in the midbrain (substantia nigra and ventral tegmental area) and project widely.

What it really does:
• <strong>Reward prediction error</strong> (Wolfram Schultz, 1990s): dopamine neurons fire MORE for a better-than-expected reward, stay steady for an expected one, and DIP for a worse-than-expected one. It is a teaching signal, not "pleasure".
• <strong>Motivation and drive</strong>: wanting, not just liking.
• <strong>Movement</strong>: dopamine in the basal ganglia helps start movements.

When it breaks:
• <strong>Parkinson's disease</strong>: dopamine neurons in the substantia nigra die. By the time symptoms appear, a large share (often cited as around 60 to 80%) of those neurons are gone. Tremor, stiffness, slow movement.
• Many addictive drugs hijack the system and push dopamine very high.

Link to BCI: <strong>feedback and reward</strong> make training stick. A good BCI game that gives a small, reliable "win" helps the user keep learning.`,
      memory: 'Dopamine = the hype man who screams "do that again!" when something goes better than expected. Not the party itself.',
      examTip: 'Dopamine = prediction error and motivation, not simply "pleasure". It spikes for the surprise, then goes quiet when the reward is expected.',
      facts: ["Reward prediction error", "Schultz, 1990s", "Substantia nigra loss = Parkinson's", "About 60 to 80% loss at symptom onset (often cited)", "Drives motivation", "Helps BCI feedback loops"]
    },
    {
      id: 'serotonin', title: 'Serotonin: The Mood Dial', tags: ['chem'],
      chain: ["Made from tryptophan", "Mostly lives in the gut", "Brain cells in the raphe nuclei", "Tunes mood, sleep, appetite", "SSRIs block its cleanup"],
      blurb: 'Serotonin mostly lives in your gut, not your head. The small brain share tunes mood, sleep and appetite, and the story is more complicated than "happy chemical".',
      detail: `<strong>Serotonin (5-HT)</strong> is made from the amino acid <strong>tryptophan</strong>.

Plot twist: about <strong>90%</strong> of the body's serotonin is in the <strong>gut</strong>, where it helps control digestion. The brain makes its own, in the <strong>raphe nuclei</strong> of the brainstem, and those neurons send long branches almost everywhere.

What it does in the brain: tunes mood, sleep-wake cycles, appetite, and impulse control. There are at least 14 receptor types, which is why its effects are messy.

<strong>SSRIs</strong> (selective serotonin reuptake inhibitors) block the pump that cleans up serotonin, so it hangs around longer. They often take weeks to help, which tells us the story is not simple.

Honest note: the "low serotonin causes depression" idea is now widely considered too simple. The brain's mood system involves many chemicals and brain networks.

Why a BCI person cares: mood and arousal change EEG baselines (for example, alpha and beta patterns). Your "baseline" shifts with sleep, stress and medication.`,
      memory: 'Serotonin = the thermostat dial on mood, mostly installed in the basement (gut) with a smaller control panel upstairs (brain).',
      examTip: 'Do not repeat "serotonin = happiness" as a fact. It is a mood and body-state modulator with many receptors, and the simple story is outdated.',
      facts: ["Made from tryptophan", "About 90% is in the gut", "Raphe nuclei make brain serotonin", "SSRIs block reuptake", "At least 14 receptor types", "Shifts EEG baseline"]
    },
    {
      id: 'acetylcholine', title: 'Acetylcholine: Muscles and Attention', tags: ['chem'],
      chain: ["Nerve fires at a muscle", "ACh crosses the junction", "Muscle receptors open", "Muscle contracts", "Enzyme cleans up fast"],
      blurb: 'The first neurotransmitter ever discovered. It moves your muscles and, in the brain, sharpens attention.',
      detail: `<strong>Acetylcholine (ACh)</strong> has two big jobs.

<strong>1. Muscle control.</strong> At the <strong>neuromuscular junction</strong>, motor neurons release ACh onto muscle. The muscle contracts.
• The cleanup enzyme <strong>acetylcholinesterase</strong> breaks ACh down within milliseconds.
• <strong>Botulinum toxin (Botox)</strong> blocks ACh release: muscle stops moving.
• <strong>Nerve agents</strong> block acetylcholinesterase: ACh piles up and muscles lock, a deadly failure.

<strong>2. Brain attention and learning.</strong> ACh neurons in the basal forebrain boost attention and memory formation.
• In <strong>Alzheimer's disease</strong> these cholinergic neurons degrade. Some drugs (cholinesterase inhibitors) keep ACh around longer to help.

Why you care for BCI:
• Every muscle you contract (jaw, eyes) is driven by ACh and shows up as EMG, an artifact in your EEG.
• Attention levels (cholinergic) change brainwave patterns in a way BCIs try to exploit.`,
      memory: 'ACh = "A-See-Hold": it tells muscles to contract and the brain to pay attention. Too little, and things go limp or foggy.',
      examTip: 'Cleanup matters as much as release. Block the cleanup enzyme and you get overstimulation. Block the release and you get paralysis.',
      facts: ["First neurotransmitter discovered", "Drives muscle at the NMJ", "Acetylcholinesterase cleans it up", "Botulinum toxin blocks release", "Lost in Alzheimer's", "Boosts attention and learning"]
    },
    {
      id: 'noradrenaline', title: 'Noradrenaline: The Alarm Bell', tags: ['chem', 'eeg'],
      chain: ["Something important happens", "Locus coeruleus fires", "Noradrenaline floods the brain", "Arousal and alertness up", "Heart races, focus sharpens"],
      blurb: 'A tiny cluster of about 30,000 neurons rings the alarm for the whole brain. It is why a loud noise makes everything feel sharper.',
      detail: `<strong>Noradrenaline</strong> (norepinephrine) is made by a very small brainstem nucleus, the <strong>locus coeruleus</strong>. It has only about 30,000 neurons in humans, but they reach almost the entire brain.

What it does:
• Raises <strong>arousal and alertness</strong>.
• Sharpens focus on important things, and helps decide what to learn.
• Part of the "fight or flight" system. Its sister molecule, <strong>adrenaline</strong>, comes from the adrenal glands and speeds the heart.

How it shows up in EEG:
• More arousal tends to <strong>lower alpha</strong> and increase faster activity.
• Sudden surprise triggers a late positive wave in the EEG called the <strong>P300</strong> (more in BCI Paradigms). Locus coeruleus activity is thought to contribute.

Practical angle: <strong>stress changes your baseline</strong>. If a user is anxious, their alpha and beta change. A BCI calibrated while calm may perform worse under stress.`,
      memory: 'Noradrenaline = the fire alarm. One small button, and every room in the building wakes up.',
      examTip: 'Arousal is an inverted U: too little, you are drowsy. Too much, you are jittery. Best performance is in the middle. BCI users fit this too.',
      facts: ["Made in the locus coeruleus", "About 30,000 neurons", "Raises arousal", "Adrenaline comes from adrenal glands", "Stress shifts EEG baseline", "Arousal is an inverted U"]
    },
    {
      id: 'receptors-channels', title: 'Receptors: Fast Doors and Slow Dials', tags: ['chem'],
      chain: ["Transmitter binds receptor", "Ionotropic: opens a channel", "Metabotropic: starts a chain reaction", "Fast = milliseconds", "Slow = seconds or longer"],
      blurb: 'A receptor is the lock the neurotransmitter key fits. Some locks open a door instantly. Others quietly turn a dial for seconds.',
      detail: `Two families:

<strong>Ionotropic receptors</strong> (ligand-gated ion channels)
• The receptor IS an ion channel. Transmitter binds, the door opens in about a millisecond.
• Examples: <strong>AMPA</strong> and <strong>NMDA</strong> (glutamate, excitatory, let Na+ and Ca2+ in), <strong>GABA-A</strong> (lets Cl- in, inhibitory), <strong>nicotinic ACh</strong> (muscle).
• Fast. This is the "carry the message" machinery.

<strong>Metabotropic receptors</strong> (GPCRs)
• Bind transmitter, then trigger a chain of reactions inside the cell (second messengers).
• Slower (hundreds of ms to seconds) and long-lasting, and can change many cell properties.
• Examples: most dopamine and serotonin receptors, and muscarinic ACh.
• This is the "tune the mood" machinery.

The special case, <strong>NMDA</strong>: it is plugged by a magnesium ion (Mg2+) until the cell is already depolarized. So it opens only when glutamate arrives AND the cell is already active. That coincidence detection is the basis of plasticity.

Why it matters for EEG: fast and slow receptors set the time scale of the rhythms. GABA-A timing (about 10 to 30 ms) fits the beta and gamma bands.`,
      memory: 'Ionotropic = a door (opens right away). Metabotropic = a dimmer dial (changes the mood of the room over time).',
      examTip: 'NMDA needs two things at once: glutamate AND a depolarized cell. That "and gate" behavior is why it underlies learning.',
      facts: ["Ionotropic = fast channel", "Metabotropic = slower GPCR", "AMPA and NMDA = glutamate", "GABA-A lets Cl- in", "NMDA blocked by Mg2+ at rest", "Most DA and 5-HT receptors are metabotropic"]
    },
    {
      id: 'drugs-and-eeg', title: 'Caffeine, Alcohol and Your Signal', tags: ['chem', 'eeg'],
      chain: ["Drug hits a receptor or pump", "Network balance shifts", "Rhythms change", "Baseline drifts", "Your calibration breaks"],
      blurb: 'Your morning coffee changes your EEG. So do sleep, alcohol and meds. If you ignore chemistry, your BCI will quietly stop working.',
      detail: `Common substances and what they roughly do (educational, not advice):
• <strong>Caffeine</strong>: blocks <strong>adenosine</strong> receptors. Adenosine builds up during the day and makes you sleepy, so blocking it keeps you alert. EEG tends toward <strong>lower alpha, more beta</strong>. Half-life in the body is about 5 hours.
• <strong>Alcohol</strong>: boosts GABA, blocks NMDA. EEG often shows more slow activity and altered alpha.
• <strong>Benzodiazepines</strong> (for anxiety): boost GABA-A. Typical EEG effect: <strong>more beta</strong>.
• <strong>Stimulants</strong> (like amphetamine): raise dopamine and noradrenaline. Increase arousal and alter beta.
• <strong>Sleep deprivation</strong>: more theta and slow waves intrude while awake.
• <strong>Anesthetics</strong>: huge changes in EEG, which is why anesthesiologists use EEG to monitor depth.

Why this is important for a BCI:
• Rhythms depend on the user's state. A user who had three coffees performs differently from one who did not.
• For data collection, <strong>record the conditions</strong>: sleep, caffeine, time of day.
• For fair tests, keep conditions similar across sessions.`,
      memory: 'Brainwaves are weather, not climate. Coffee, sleep and stress change the weather every day.',
      examTip: 'When your classifier suddenly gets worse, ask first: did the USER change (sleep, caffeine, mood), or did the HARDWARE change (contact, battery)?',
      facts: ["Caffeine blocks adenosine", "Caffeine half-life about 5 h", "Benzos raise beta", "Sleep loss adds slow waves", "Anesthesia changes EEG a lot", "Log user state with recordings"]
    },
    {
      id: 'brain-energy', title: 'The Brain\'s Power Bill', tags: ['chem', 'neuro'],
      chain: ["Brain is 2% of body weight", "Uses about 20% of energy", "Runs on glucose and oxygen", "ATP fuels the Na/K pump", "Busy areas get more blood"],
      blurb: 'Thinking is cheap. Staying ready to think is expensive. The brain burns the same power as a dim light bulb, around the clock.',
      detail: `Numbers:
• Power: about <strong>20 watts</strong>. A laptop easily uses more.
• About <strong>20% of the body's oxygen and glucose</strong>, from just 2% of its weight.
• Roughly <strong>100 to 120 grams of glucose per day</strong>.

Where the energy goes: most of it pays for <strong>ion pumps</strong> (the sodium-potassium pump) restoring the gradients after synaptic activity and spikes. Learning something hard costs only a small extra on top of the baseline.

<strong>Neurovascular coupling</strong>: when a region becomes active, blood flow to it rises within about 1 to 2 seconds, bringing more oxygen. That blood-oxygen change (<strong>BOLD</strong>) is what fMRI measures. Also what fNIRS measures with light.

Why it matters for BCI:
• Energy is a constraint for the brain, which is why brain codes are sparse and efficient.
• Fatigue is real. BCI sessions of more than 20 to 30 minutes drop in performance because the user gets tired.
• Blood flow is slow (seconds), so it is a poor choice for fast real-time control, whereas EEG is fast.`,
      memory: 'The brain is a 20-watt bulb that never switches off. Most of the bill is the standby power (pumps), not the thinking.',
      examTip: 'The brain is not much more expensive when you "think hard". The big cost is just staying ready. Fatigue is from many small things adding up, not one big drain.',
      facts: ["About 20 W", "About 20% of body energy", "About 100 to 120 g glucose per day", "Most energy goes to ion pumps", "BOLD lags 1 to 2 s", "Sessions over 20 to 30 min tire users"]
    }
  ]
},
{
  id: 'electronics', icon: '🔌', title: 'Electronics for BCI',
  subtitle: 'Just enough circuit gossip to build an amplifier that can hear a microvolt.',
  concepts: [
    {
      id: 'voltage-current-resistance', title: 'Voltage, Current, Resistance', tags: ['elec'],
      chain: ["Voltage pushes", "Current flows", "Resistance resists", "V = I x R", "Power = V x I"],
      blurb: 'The three characters behind every circuit. Voltage is the pressure, current is the flow, resistance is the pinch.',
      detail: `Think of water in a pipe:
• <strong>Voltage (V)</strong>, in volts: the pressure pushing. Like water pressure.
• <strong>Current (I)</strong>, in amps: how much flows. Like liters per second.
• <strong>Resistance (R)</strong>, in ohms: how narrow the pipe is.

<strong>Ohm's law: V = I x R</strong>
• 5 V across 1,000 ohms (1 kOhm): I = 5 / 1000 = 0.005 A = 5 mA.
• Double the resistance, half the current.

<strong>Power: P = V x I</strong> (watts).
• 5 V at 5 mA: 25 mW.

Units you will need all the time:
• milli (m) = 10^-3, micro (u) = 10^-6, nano (n) = 10^-9. And k = 1,000, M = 1,000,000.

Why this matters for EEG: your signal is 10 to 100 microvolts. Your circuit has to handle a million-fold range between signal and everything else. Small errors from tiny currents or small resistors matter a lot.

In the body, current is carried by ions and in wires by electrons. Same law applies.`,
      memory: 'Pipe: pressure (V) pushes flow (I) through a pinch (R). Remember the triangle: V on top, I and R below.',
      examTip: 'Keep the units straight. 5 mV across 10 kOhm is 0.5 uA, not 0.5 mA. Most circuit mistakes are decimal-point mistakes.',
      facts: ["V = I x R", "P = V x I", "m = 10^-3", "u = 10^-6", "n = 10^-9", "EEG is 10 to 100 uV"]
    },
    {
      id: 'voltage-divider', title: 'The Voltage Divider', tags: ['elec'],
      chain: ["Two resistors in series", "Same current through both", "Voltage splits in proportion", "Vout = Vin x R2 / (R1 + R2)", "Used everywhere"],
      blurb: 'The simplest circuit trick, and the best way to understand why a high-impedance amplifier matters for EEG.',
      detail: `Put two resistors in a row between a voltage source and ground. The voltage in the middle is a fraction of the input:

<strong>Vout = Vin x R2 / (R1 + R2)</strong>

Example: Vin = 5 V, R1 = R2 = 10 kOhm: Vout = 2.5 V. If R2 is 30 kOhm: Vout = 5 x 30 / 40 = 3.75 V.

<strong>The EEG version.</strong> The skin and electrode have an impedance (Z_skin), and your amplifier input has its own (Z_in). Together they form a divider:

Signal seen by the amp = Signal x Z_in / (Z_in + Z_skin)

• Z_skin = 10 kOhm, Z_in = 1 MOhm: you keep 1,000,000 / 1,010,000 = <strong>99%</strong> of the signal.
• Z_skin = 500 kOhm (dry electrode), Z_in = 1 MOhm: you keep only 67%. Worse, the loss differs between electrodes, which hurts common-mode rejection.

Rule of thumb: the amplifier's input impedance should be at least <strong>100 times</strong> larger than the electrode impedance.

Good amplifier chips (like the ADS1299 or INA128) have input impedance in the hundreds of MOhm to GOhm range, which handles even dry electrodes.`,
      memory: 'A divider is a pie. The bigger resistor eats the bigger slice of the voltage. For EEG, you want the amplifier to eat nearly the whole pie.',
      examTip: 'Always check what loads your source. An amplifier with low input impedance will "load down" a high-impedance electrode and shrink the signal.',
      tryTip: 'Build a 1 MOhm + 1 MOhm divider from a 3.3 V supply and measure the midpoint with a cheap meter (10 MOhm input). It will read lower than 1.65 V. That is loading in action.',
      facts: ["Vout = Vin x R2/(R1+R2)", "Keep Z_in at least 100x Z_skin", "10k vs 1M keeps about 99%", "500k vs 1M keeps about 67%", "ADS1299 input impedance is very high"]
    },
    {
      id: 'capacitors-rc', title: 'Capacitors and the RC Time Constant', tags: ['elec'],
      chain: ["Capacitor stores charge", "Fast changes pass through", "Slow changes get blocked", "Time constant = R x C", "Cutoff = 1 / (2 pi R C)"],
      blurb: 'A capacitor is a tiny bucket that ignores steady voltage but lets changes through. Add a resistor and you have a filter.',
      detail: `A <strong>capacitor</strong> stores charge between two plates. Unit: farad (F). Typical parts are in uF, nF or pF.

Key behavior:
• Steady DC: after it charges, no current flows. It <strong>blocks DC</strong>.
• Fast-changing signal: current flows easily. It <strong>passes AC</strong>.

Charging through a resistor takes time. The <strong>time constant</strong>: <strong>tau = R x C</strong>.
• R = 10 kOhm, C = 1 uF: tau = 10 ms.
• After 1 tau the capacitor is at about 63% of its final value. After 5 tau, about 99%.

The cutoff frequency of an RC filter: <strong>fc = 1 / (2 x pi x R x C)</strong>.
• Same numbers: fc = 1 / (2 x 3.1416 x 10,000 x 0.000001) = <strong>15.9 Hz</strong>.

Real EEG use: electrodes have a DC offset (up to a few hundred mV) caused by chemistry at the skin. That offset is thousands of times bigger than the EEG. A capacitor (high-pass) blocks it so the tiny signal does not saturate the amplifier.`,
      memory: 'Capacitor = a bucket with a leaky wall. Steady water fills it and stops (DC blocked). Splashes pass right over (AC).',
      examTip: 'Time constant and cutoff are two views of the same thing. fc = 1 / (2 pi tau). Slow tau means low cutoff and the other way round.',
      facts: ["tau = R x C", "fc = 1/(2 pi R C)", "1 tau = 63% charged", "5 tau = about 99%", "Blocks DC, passes AC", "10k and 1 uF give 15.9 Hz"]
    },
    {
      id: 'passive-filters', title: 'Analog Filters', tags: ['elec', 'dsp'],
      chain: ["Pick frequencies to keep", "High-pass drops drift", "Low-pass drops hiss", "Notch kills 50 or 60 Hz", "Band-pass keeps a window"],
      blurb: 'Filters are bouncers for frequencies. EEG needs a high-pass to lose the drift, and a low-pass to stop aliasing before the ADC.',
      detail: `Types:
• <strong>Low-pass</strong>: lets low frequencies through, blocks high.
• <strong>High-pass</strong>: lets high through, blocks low. Removes DC offset and slow drift.
• <strong>Band-pass</strong>: keeps a window (for EEG, often 0.5 to 40 Hz).
• <strong>Notch</strong>: kills one narrow frequency (50 or 60 Hz mains).

A single RC gives a gentle slope of <strong>20 dB per decade</strong> (first-order). Stack stages (or use op-amps) for steeper slopes, e.g. 2nd-order = 40 dB/decade.

Designing a high-pass for EEG at about 0.5 Hz:
• fc = 1 / (2 pi R C). Try R = 1 MOhm, C = 0.33 uF: fc = 1 / (2 x 3.1416 x 1,000,000 x 0.00000033) = <strong>0.48 Hz</strong>.

An anti-aliasing low-pass in front of the ADC: if you sample at 250 Hz, the highest frequency you can see is 125 Hz (Nyquist). Anything above folds back as a fake signal, so you want a low-pass that kills it first. Modern ADCs like the ADS1299 oversample heavily and have digital filters, so the analog part can be simple.

A warning about notch filters: a hard notch at 50 or 60 Hz also nukes a bit of the real brain signal around it, and can make things ring. Prefer prevention (good contact, shielding, battery power) first.`,
      memory: 'High-pass = "let the Highs Pass". Low-pass = "let the Lows Pass". Notch = a tiny bouncer for one single frequency.',
      examTip: 'The analog filter protects the ADC from out-of-band junk. Digital filtering later cleans the rest. Do both, in that order.',
      facts: ["Low, high, band, notch", "1st-order: 20 dB/decade", "1M + 0.33 uF gives 0.48 Hz", "EEG band about 0.5 to 40 Hz", "Anti-alias before ADC", "Prevent mains hum first"]
    },
    {
      id: 'op-amps', title: 'Op-Amps: The Gain Machines', tags: ['elec'],
      chain: ["Two inputs, one output", "Huge open-loop gain", "Feedback tames it", "Inputs match: V+ = V-", "Gain set by resistors"],
      blurb: 'An op-amp is a chip with one trick: make the two inputs equal by moving the output. Add resistors and it becomes any gain you want.',
      detail: `An <strong>operational amplifier</strong> has two inputs (+ and -) and one output. By itself it multiplies the difference by a gigantic number (often over 100,000). Useless alone, brilliant with <strong>negative feedback</strong>.

The two golden rules (ideal op-amp with negative feedback):
1. The inputs draw <strong>no current</strong> (very high input impedance).
2. The output moves until <strong>V+ = V-</strong>.

Two common setups:
• <strong>Non-inverting</strong>: gain = <strong>1 + Rf / Rg</strong>. Rf = 99 kOhm, Rg = 1 kOhm: gain 100.
• <strong>Inverting</strong>: gain = <strong>-Rf / Rin</strong>. Flips the sign.

Real-world limits:
• <strong>Gain-bandwidth product</strong>: gain x bandwidth is about constant. A 1 MHz GBW chip at gain 100 only works up to about 10 kHz.
• Input noise and offset voltage. For EEG you want <strong>low noise</strong> (nanovolts per root hertz) and low offset.
• Power: single supply (like 3.3 V) or dual (plus/minus). Wearables use single supply.

EEG signal about 50 uV x gain 1000 = 50 mV. The next stage (ADC) wants volts. That is why amplification comes before conversion.`,
      memory: 'Op-amp = a boss who keeps shouting adjustments until both inputs agree. Resistors tell the boss how much of the output to listen to.',
      examTip: 'The two rules (no input current, V+ = V-) solve almost every op-amp problem. Memorize those and ignore the transistor-level detail.',
      facts: ["Non-inverting gain = 1 + Rf/Rg", "Inverting gain = -Rf/Rin", "Inputs: V+ = V- with feedback", "Gain x bandwidth about constant", "EEG needs low noise", "Wearables: single supply"]
    },
    {
      id: 'instrumentation-amp', title: 'The Instrumentation Amplifier', tags: ['elec', 'eeg'],
      chain: ["Brain signal is a tiny difference", "Both electrodes carry big hum", "In-amp amplifies only the difference", "One resistor sets gain", "High CMRR rejects the rest"],
      blurb: 'The hero of every EEG front end. It listens to the difference between two electrodes and ignores what they have in common.',
      detail: `The problem: the scalp picks up a lot of 50 or 60 Hz hum and other junk, all of it appearing on BOTH electrodes at once (<strong>common-mode</strong>). The brain signal is the tiny DIFFERENCE between them (<strong>differential-mode</strong>).

A plain op-amp difference stage is poor at this. The <strong>instrumentation amplifier (in-amp)</strong> uses three op-amps, with high input impedance on both inputs and very good matching.

Gain is set by <strong>one external resistor</strong> (R_G). For the classic INA128: <strong>G = 1 + 50 kOhm / R_G</strong>.
• R_G = 50 Ohm: G = 1,001.

The star spec is <strong>CMRR</strong> (common-mode rejection ratio): how much better it amplifies the difference than the common signal. Good in-amps are <strong>100 dB or more</strong> (a factor of 100,000).

Example: 1 V of common-mode hum with CMRR 100 dB: appears at the output as if only 10 uV of real signal. Comparable to your EEG! That is why more is better, and why electrode matching matters (mismatched electrodes turn common-mode into differential).

Chip choices: <strong>INA128</strong>, <strong>AD620</strong> (classic analog in-amps), or an all-in-one EEG chip like the <strong>ADS1299</strong> (8 channels with in-amp, ADC and bias drive in a single chip).`,
      memory: 'In-amp = a noise-cancelling headphone for electrodes. It only plays the part where the two sides disagree.',
      examTip: 'CMRR only works if both inputs see the same hum. Different electrode impedances break the match and bring the hum back. Match your electrodes.',
      facts: ["3 op-amps inside", "INA128: G = 1 + 50k/RG", "CMRR 100 dB = 100,000 x", "Amplifies difference only", "ADS1299 is an 8-channel EEG chip", "Matching electrodes matters"]
    },
    {
      id: 'common-mode-drl', title: 'Mains Hum and the Driven Right Leg', tags: ['elec', 'eeg'],
      chain: ["Your body is an antenna", "50 or 60 Hz couples in", "Hum rides on every electrode", "DRL senses the hum", "Feeds back an opposite signal"],
      blurb: 'You are a walking antenna for the wall outlet. The DRL circuit is the trick that stops that hum from drowning your brain.',
      detail: `The human body picks up mains hum from nearby wires by capacitive coupling. The result: the whole body floats at tens of millivolts or more of 50 or 60 Hz, which is hundreds of times larger than the EEG.

Fixes, in order of importance:
1. <strong>Battery power</strong>: no direct mains connection. Also a safety must.
2. <strong>Shielded cables</strong> and short leads.
3. <strong>Matched, low-impedance electrodes</strong>.
4. A <strong>Driven Right Leg (DRL)</strong> circuit.

How DRL works: it takes the average of the common-mode voltage from your inputs, <strong>inverts</strong> it, amplifies it, and feeds it back to the body through a reference electrode (traditionally the right leg, nowadays usually an earlobe or mastoid). It's negative feedback applied to YOU: the body's hum gets actively cancelled.

The feedback current is tiny and passes through a large resistor for safety. The ADS1299 has this built in (called the "bias" output).

An analogy: noise-cancelling headphones listen to the outside, then play the opposite. DRL listens to the body's hum and "plays" the opposite back.

Check your result: look at the spectrum. A sharp 50 or 60 Hz spike taller than the alpha peak says your DRL, contact or shielding needs work.`,
      memory: 'DRL = a bouncer who watches the crowd noise and shouts the exact opposite to cancel it. Body hum goes in, anti-hum comes out.',
      examTip: 'The DRL electrode is NOT a ground. It actively drives the body. It needs a reliable contact, and the current is limited to microamps by design.',
      tryTip: 'Record with the device plugged into a laptop on mains charger, then on battery only. Compare the 50 or 60 Hz peak in the spectrum. The difference is usually dramatic.',
      facts: ["Mains 50 or 60 Hz", "Battery power is the first fix", "DRL inverts and feeds back the hum", "Current limited to microamps", "ADS1299 has bias drive", "Shield and keep leads short"]
    },
    {
      id: 'noise-snr', title: 'Noise and Signal-to-Noise Ratio', tags: ['elec', 'dsp'],
      chain: ["Every resistor makes noise", "Thermal noise scales with sqrt(R x B)", "Amplifier adds its own", "SNR = signal / noise", "Averaging beats noise down"],
      blurb: 'Your brain signal is whispering at a microvolt. The question is never "is there noise" but "how much smaller is my signal than the noise".',
      detail: `<strong>Thermal (Johnson) noise</strong>: every resistor makes random voltage from jiggling electrons.
<strong>V_noise = sqrt(4 x k x T x R x B)</strong>
• k = 1.38 x 10^-23, T in kelvin (about 300 K), R in ohms, B = bandwidth in Hz.
• 10 kOhm over 100 Hz at room temperature: about <strong>0.13 uV rms</strong>.
• Quadruple the resistance or bandwidth, double the noise.

So <strong>high-impedance electrodes add more noise</strong>, and <strong>wider bandwidth adds more noise</strong>. Do not record wider than you need.

<strong>Signal-to-noise ratio (SNR)</strong>:
• SNR (dB) = 20 x log10(V_signal / V_noise).
• Signal 10 uV, noise 1 uV: 20 dB.

A decent EEG amplifier has input noise of about <strong>1 uV peak-to-peak</strong> (or less than 0.5 uV rms) in the 0.5 to 100 Hz band.

Beating noise:
• Lower bandwidth to what you need.
• <strong>Average</strong>: averaging N repeated trials improves SNR by sqrt(N). 100 trials = 10x.
• Good electrodes, shielding, and a clean power supply.`,
      memory: 'Noise = the hiss of a quiet room. Louder room (higher R, wider B) means more hiss. Your signal is a whisper, so keep the room quiet.',
      examTip: 'Always compute your noise floor first. If the amplifier noise is 1 uV and your signal is 5 uV, you will struggle even with perfect software.',
      tryTip: 'Short the amplifier inputs together (or tie them to ground through the same resistors). Record 30 s. The standard deviation of that trace is your noise floor in uV.',
      facts: ["V = sqrt(4 k T R B)", "10k over 100 Hz about 0.13 uV", "SNR dB = 20 log(Vs/Vn)", "Averaging gains sqrt(N)", "Good amp: under about 1 uV p-p", "Narrow the bandwidth"]
    },
    {
      id: 'adc-resolution', title: 'The ADC: Turning Volts into Numbers', tags: ['elec', 'dsp'],
      chain: ["Analog voltage goes in", "ADC slices the range into 2^N steps", "Each step = 1 LSB", "LSB = range / 2^N", "More bits = finer steps"],
      blurb: 'The ADC is the translator between the analog world and your computer. Resolution decides the smallest wiggle it can notice.',
      detail: `An <strong>analog-to-digital converter (ADC)</strong> measures a voltage and reports it as a number.

An N-bit ADC splits its voltage range into <strong>2^N steps</strong>:
• 10-bit: 1,024 steps. 12-bit: 4,096. 16-bit: 65,536. 24-bit: about 16.8 million.

The smallest change it can see (<strong>LSB</strong>) = full-scale range / 2^N.

Example 1: a 10-bit microcontroller ADC with 3.3 V range: LSB = 3.3 / 1024 = <strong>3.2 mV</strong>. Your 50 uV EEG is 60 times smaller than one step. Invisible!

Example 2: the <strong>ADS1299</strong> (24-bit). Range = +/- Vref / gain. With Vref = 4.5 V and gain = 24: range = 2 x 4.5 / 24 = 0.375 V. LSB = 0.375 / 2^24 = about <strong>0.022 uV</strong>. Now the ADC is far finer than the noise.

Two lessons:
• A plain Arduino ADC cannot read EEG without a big amplifier first.
• Past a point, more bits do not help, because noise dominates. A 24-bit ADC does not mean 24 clean bits (real effective resolution is lower).

Typical EEG sampling rate: <strong>250 samples per second (SPS)</strong>, sometimes 500 or 1000.`,
      memory: 'ADC = a ruler. A coarse ruler (10-bit) cannot see a hair. A fine ruler (24-bit) can, but if the table is shaking (noise), it does not matter.',
      examTip: 'Check LSB against your signal. If one step is bigger than the smallest signal you care about, add gain before the ADC, or pick a better ADC.',
      facts: ["Steps = 2^N", "LSB = range / 2^N", "10-bit at 3.3 V: 3.2 mV/step", "ADS1299: about 0.022 uV/LSB at gain 24", "EEG sampled about 250 SPS", "Real bits are fewer than nominal"]
    },
    {
      id: 'battery-safety', title: 'Battery Power and Body Safety', tags: ['elec', 'build'],
      chain: ["Electrodes touch skin", "Mains can hurt or kill", "Run on a battery only", "Limit current to microamps", "Never skip this"],
      blurb: 'The least fun and most important concept in the course. Anything that touches your body must never be connected to the wall.',
      detail: `<strong>The non-negotiable rule</strong>: a device that touches your skin must run on <strong>batteries</strong>. Do not power it from a wall adapter, and do not leave it connected to a mains-powered laptop through USB while worn, unless it is properly <strong>isolated</strong>.

Why:
• A fault in a mains-connected device can put a dangerous current through the electrodes, and through your head and chest.
• Medical devices follow standards (the IEC 60601 family) that limit patient leakage current to the order of <strong>microamps</strong> for parts that touch the body, along with isolation barriers.

Safe design habits:
• Battery supply, such as a small <strong>LiPo (3.7 V)</strong> cell, with a protection circuit.
• Wireless link (Bluetooth or Wi-Fi) between the device and the computer, so there is no cable from your head to mains equipment.
• If you MUST use USB while wearing it, use a <strong>USB isolator</strong> rated for it.
• Limit current from any electrode driver through a large series resistor.
• Never use electrodes near the heart or across the chest. Stay on the head.
• No use on people with implants (pacemakers, etc.) or epilepsy without professional guidance.

This is educational DIY, not a medical device. It is not for diagnosing or treating anything.`,
      memory: 'Skin + wall power = no. Skin + battery = yes. Burn this into your brain, the only part of the course where being wrong can hurt someone.',
      examTip: 'The safe design is "boring" on purpose: battery, wireless, current-limited. Any shortcut that adds a wire to the wall is a bad idea.',
      facts: ["Battery power only when worn", "Patient leakage: order of microamps", "IEC 60601 family for medical", "USB isolators exist", "Never near the chest or heart", "Not a medical device"]
    }
  ]
},
{
  id: 'signals', icon: '📈', title: 'Signal Processing for BCI',
  subtitle: 'Turning a hissing, drifting wiggle into something a computer can understand.',
  concepts: [
    {
      id: 'sampling-nyquist', title: 'Sampling, Nyquist and Aliasing', tags: ['dsp'],
      chain: ["Measure the voltage on a schedule", "Sampling rate fs = samples per second", "Need fs above 2 x fmax", "Too slow = aliasing", "Fake frequencies sneak in"],
      blurb: 'Sample too slowly and fast signals show up wearing a fake mustache as slow ones. The Nyquist rule keeps the disguises away.',
      detail: `An ADC does not watch the signal continuously. It takes snapshots, <strong>fs</strong> times per second.

<strong>Nyquist theorem</strong>: to capture a frequency, you must sample at more than <strong>twice</strong> that frequency.
• Sample at 250 Hz: you can faithfully see up to <strong>125 Hz</strong> (the Nyquist frequency).
• EEG of interest is up to about 40 Hz, so 250 Hz is comfortable.

<strong>Aliasing</strong>: a frequency above fs/2 gets folded back and appears as a lower, fake one.
• Example: sample at 100 Hz, input a 60 Hz hum. The folded-back frequency is |100 - 60| = <strong>40 Hz</strong>. A fake 40 Hz signal in your "gamma" band!

The cure: an <strong>anti-aliasing low-pass filter</strong> BEFORE sampling. Once aliased, you cannot un-alias.

Practical choices:
• 250 SPS: standard for hobby EEG.
• 500 to 1000 SPS: if you care about fast events or EMG.
• More samples = more data, more power, more bandwidth. Pick what you need.

Easy memory: if you want to see 40 Hz, sample at least at 100 Hz. In practice 4 to 5 times higher is better, because real filters are not brick walls.`,
      memory: 'Aliasing = the wagon-wheel effect in movies. A fast wheel looks like it spins slowly backwards because the camera frame rate is too low.',
      examTip: 'Filter first, then sample. Aliasing cannot be fixed afterward, since the fake frequency looks exactly like a real one.',
      facts: ["Nyquist: fs > 2 x fmax", "250 Hz sampling sees up to 125 Hz", "Alias = |fs - f|", "Anti-alias filter before ADC", "Hobby EEG: 250 SPS", "Aliased 60 Hz at 100 Hz sampling shows as 40 Hz"]
    },
    {
      id: 'time-vs-frequency', title: 'Time vs Frequency (Fourier)', tags: ['dsp'],
      chain: ["Signal wiggles over time", "Any wiggle = sum of sine waves", "Fourier finds the ingredients", "Spectrum shows power per Hz", "Bands become visible"],
      blurb: 'Any messy signal is a mix of pure tones. Fourier is the ear that hears the chord instead of one blurry sound.',
      detail: `Jean-Baptiste Fourier showed (1800s) that any signal can be built by adding sine waves of different frequencies, heights and shifts.

Two views of the SAME data:
• <strong>Time domain</strong>: voltage vs time. The raw squiggle.
• <strong>Frequency domain</strong>: how much of each frequency is in it. A <strong>spectrum</strong>.

In EEG:
• A raw trace of alpha plus noise looks like mush.
• In the spectrum you see a clear bump at 10 Hz.

Notation you will see:
• <strong>Amplitude</strong>: size in uV.
• <strong>Power</strong>: amplitude squared (uV^2).
• <strong>Power spectral density (PSD)</strong>: power per Hz (uV^2/Hz).
• Often shown on a <strong>log scale</strong>, because EEG power falls off with frequency, roughly like <strong>1/f</strong> (more power at low frequencies, less at high). The "alpha bump" sits above that falling line.

Trade-off: the longer the window, the finer the frequency detail, but the worse the time detail. You cannot have both.`,
      memory: 'Fourier = unmixing a smoothie into its fruits. You get the list of ingredients and the amount of each.',
      examTip: 'EEG power falls roughly as 1/f. An alpha peak is a bump on top of that slope, so always look at the peak above the curve, not just the raw height.',
      facts: ["Any signal = sum of sines", "Time domain vs frequency domain", "Power = amplitude squared", "PSD = uV^2/Hz", "EEG roughly 1/f", "Long windows = fine frequency detail"]
    },
    {
      id: 'fft-psd', title: 'FFT, Resolution and Welch', tags: ['dsp'],
      chain: ["FFT = fast Fourier transform", "N samples in", "N/2 frequency bins out", "Resolution = fs / N", "Welch averages for smoothness"],
      blurb: 'The FFT is the algorithm that gives you the spectrum. The window length decides how sharp it is.',
      detail: `The <strong>FFT</strong> is a fast way to compute the Fourier transform of N samples.

Key numbers:
• Frequency resolution: <strong>df = fs / N</strong> = 1 / (window length in seconds).
• Example: fs = 250 Hz, N = 500 samples (2 seconds): df = <strong>0.5 Hz</strong>.
• Highest frequency: fs/2 (Nyquist).

To tell 9 Hz from 11 Hz you need resolution better than 2 Hz, so a window of at least 0.5 s. To tell 10.0 from 10.5 Hz you need 2 s.

<strong>Welch's method</strong>: a single FFT is noisy. Welch splits the data into overlapping chunks, takes the FFT of each, and <strong>averages</strong> them. Smoother, more trustworthy spectrum. Standard in libraries (scipy.signal.welch).

<strong>Band power</strong>: add up the PSD inside a band (e.g. 8 to 12 Hz for alpha). This number is the workhorse feature of many BCIs.

Real-time trade: a 2-second window gives fine resolution but a 2-second delay. A 0.5-second window responds quickly but is blurry. Choose by application.`,
      memory: 'Window length = shutter time. Long exposure, sharp frequencies but old news. Short exposure, fresh news but blurry.',
      examTip: 'Resolution is 1 / window length in seconds. Nothing else changes it (padding zeros only interpolates, it does not add real detail).',
      tryTip: 'Generate a 10 Hz sine plus noise in Python, compute Welch with window lengths 0.5 s and 4 s, and compare how sharp the peak is. Seeing it once makes it stick.',
      facts: ["df = fs / N", "250 Hz, 500 samples: 0.5 Hz", "Max frequency = fs/2", "Welch = averaged FFTs", "Band power = sum of PSD", "Long window = slower response"]
    },
    {
      id: 'spectrogram', title: 'Spectrograms: Frequency Over Time', tags: ['dsp'],
      chain: ["Slide a window along the signal", "FFT in each window", "Stack the spectra", "Color shows power", "See rhythms come and go"],
      blurb: 'A spectrogram is a movie of the spectrum. It shows when alpha appears, when it fades, and when a blink slams through.',
      detail: `A single spectrum averages over the whole recording. But brain rhythms come and go in seconds. A <strong>spectrogram</strong> fixes this:
1. Slide a short window (for example 1 to 2 s) along the recording, moving 0.1 to 0.5 s each step.
2. Take the (windowed) FFT or PSD of each chunk.
3. Stack the results: <strong>time on the x-axis, frequency on the y-axis, color = power</strong>.

What you will spot instantly:
• <strong>Alpha</strong> as a bright horizontal band near 10 Hz that switches on when you close your eyes.
• <strong>Blinks</strong> as vertical stripes at low frequencies.
• <strong>Jaw clenches</strong> as vertical bright smears across high frequencies.
• <strong>Mains hum</strong> as a thin steady line at 50 or 60 Hz.

The trade-off again: a longer window gives sharper frequency but blurrier time. Pick the window that matches the rhythm you are after (alpha changes in about a second, so 1 to 2 s works).

Tools: scipy.signal.spectrogram, MNE's time-frequency functions, or plain Matplotlib specgram.

Debugging tip: before building any classifier, plot the spectrogram of a recording with markers. If you cannot see the effect by eye, the classifier will struggle too.`,
      memory: 'Spectrogram = sheet music for your brain. Time runs left to right, pitch runs up and down, and brighter means louder.',
      examTip: 'When something goes wrong in a BCI, look at the spectrogram first. Stripes mean artifacts, steady lines mean interference, patches mean real rhythms.',
      tryTip: 'Record 60 s alternating 10 s eyes open and closed. Plot a 1 to 40 Hz spectrogram. You should see the alpha band flash on and off in time with your eyes.',
      facts: ["Sliding-window FFT", "x = time, y = frequency, color = power", "Alpha = band near 10 Hz", "Blinks = vertical stripes", "Mains = thin horizontal line", "Window trades time vs frequency detail"]
    },
    {
      id: 'windowing-leakage', title: 'Windowing and Spectral Leakage', tags: ['dsp'],
      chain: ["FFT assumes the data repeats", "Chopped sine has jumps at edges", "Jumps smear energy sideways", "Window tapers the edges", "Leakage shrinks"],
      blurb: 'Cutting out a chunk of signal creates fake edges. A window function softens the cut so the spectrum is not smeared.',
      detail: `The FFT acts as if your chunk repeats forever. If the chunk does not end where it started, there is an abrupt jump at the seam. That jump contains all frequencies, and energy from your real peak <strong>leaks</strong> into neighbors.

The fix: multiply the chunk by a <strong>window function</strong> that fades to zero at the edges.
• <strong>Rectangular</strong> (no window): narrowest peak but the most leakage.
• <strong>Hann</strong>: the standard all-rounder for EEG. Good leakage control.
• <strong>Hamming</strong>: similar, slightly different trade.

Welch's method uses Hann by default in common libraries, so you usually get this for free.

Why you care:
• A strong 50 or 60 Hz hum leaks into nearby bins and can pollute the gamma or beta band measurements.
• A strong alpha peak can leak and fake power in theta or beta if you do not window.

Rule: always apply a window before taking an FFT of a short chunk.`,
      memory: 'Window = a dimmer on the stage lights. Instead of snapping lights on and off (loud flash), fade in and fade out so the audience (spectrum) does not get a jolt.',
      examTip: 'Leakage is the reason "my 10 Hz peak looks wide and has weird skirts". Use Hann, and use windows that fit several full cycles of the slowest frequency of interest.',
      facts: ["FFT assumes repetition", "Edges cause leakage", "Hann is the default choice", "Rectangular = most leakage", "Window before FFT", "Mains hum leaks into bands"]
    },
    {
      id: 'digital-filters', title: 'Digital Filters: FIR, IIR, Butterworth', tags: ['dsp'],
      chain: ["Pick a band to keep", "FIR: stable, linear phase", "IIR: efficient, can ring", "Butterworth: smooth passband", "Zero-phase vs real-time delay"],
      blurb: 'Software filters clean up what hardware could not. The big choice: look-ahead filtering for offline, causal filtering for live.',
      detail: `A <strong>digital filter</strong> is just a recipe that mixes the current sample with past samples.

Two families:
• <strong>FIR</strong> (finite impulse response): uses only inputs. Always stable. Can have <strong>linear phase</strong> (no distortion of timing). Needs many taps (long).
• <strong>IIR</strong> (infinite impulse response): uses past outputs too. Much shorter for the same sharpness, but can be unstable and distorts phase.

Common IIR design: <strong>Butterworth</strong>: maximally flat passband, gentle roll-off. Order 4 is a typical choice for EEG band-pass (for example 1 to 40 Hz).

The phase problem:
• <strong>Offline</strong>: filter forward then backward (<strong>filtfilt</strong>, zero-phase). No delay, but it needs the future data, so it cannot run live.
• <strong>Real-time</strong>: only <strong>causal</strong> filtering is possible. It adds delay and phase distortion. Higher order and sharper edges mean more delay.

Typical EEG chain:
1. High-pass at 0.5 or 1 Hz (remove drift).
2. Notch at 50 or 60 Hz (only if needed).
3. Low-pass at 40 Hz or so.

Common gotcha: filtering a small epoch causes edge artifacts (ringing at the start). Filter the long continuous recording, THEN cut epochs.`,
      memory: 'FIR = safe and slow, like a careful driver. IIR = fast and efficient, but can spin out. filtfilt = watching the replay, which the live game never gets.',
      examTip: 'If a paper used zero-phase filtering and your BCI runs live, your results will be worse than theirs. Filtering matters for deployment, not only for analysis.',
      facts: ["FIR always stable", "IIR needs fewer taps", "Butterworth = flat passband", "Order 4 common", "filtfilt = zero phase, offline only", "Filter before cutting epochs"]
    },
    {
      id: 'artifact-removal', title: 'Artifact Removal: Reject, Regress, ICA', tags: ['dsp', 'eeg'],
      chain: ["Spot the bad stretch", "Reject epochs above the limit", "Regress out the eye channel", "ICA splits mixed sources", "Drop the blink component"],
      blurb: 'Three levels of cleanup, from throwing the bad piece away to unmixing the brain from the blink.',
      detail: `<strong>Level 1: Reject.</strong> Easiest. Throw out any short window where the signal exceeds a threshold (commonly about <strong>100 uV peak-to-peak</strong> for scalp EEG), or is flat (disconnected). Simple and safe. Costs data.

<strong>Level 2: Regress.</strong> If you have an eye channel (EOG) or just the forehead channels (Fp1/Fp2), estimate how much blink leaks into each other channel and subtract it. Works if you have a clean reference for the artifact.

<strong>Level 3: ICA</strong> (independent component analysis). With several channels, ICA separates the recording into independent sources. One component looks like a blink (strong at the front, big slow spikes), one like heartbeat, one like alpha. Remove the artifact component, rebuild the data. Needs at least a handful of channels (8 or more is better) and a few minutes of data.

For real-time BCIs:
• Reject is easy and fast.
• Regression is cheap and works live.
• ICA is heavier, but can be pre-trained and applied online.

Honest advice: don't over-clean. Aggressive correction can remove real brain signal. And always keep a note of how much data you removed.`,
      memory: 'Reject = throw out the spoiled apple. Regress = cut out the bruise. ICA = unmix the juice into apple and orange so you can drop only the orange.',
      examTip: 'Cleaning cannot invent signal that was never recorded. A bad recording stays bad. Time spent on electrode contact beats time spent on algorithms.',
      facts: ["Reject above about 100 uV p-p", "Flat channel = disconnected", "Regression needs an artifact reference", "ICA needs several channels", "Blink components are frontal", "Do not over-clean"]
    },
    {
      id: 'spatial-filters', title: 'Spatial Filters: CAR, Laplacian, CSP', tags: ['dsp', 'bci'],
      chain: ["Each channel is a mix", "Subtract the shared part", "CAR: minus the average", "Laplacian: minus the neighbors", "CSP: learn the best mix"],
      blurb: 'EEG channels smear into each other through the skull. Spatial filters sharpen the picture by combining channels on purpose.',
      detail: `Each scalp electrode records a blur of many sources. Spatial filters combine channels to focus on what you want.

• <strong>Reference choice</strong>: the signal is always "electrode minus reference". A bad reference (like a noisy earlobe) adds its noise to every channel.
• <strong>Common Average Reference (CAR)</strong>: subtract the average of ALL channels from each one. Removes shared noise (like a global drift). Needs many channels to work well.
• <strong>Laplacian</strong>: subtract the average of the nearest neighbors. Sharpens local activity. For example, C3 minus the average of its 4 neighbors. Good for motor imagery.
• <strong>CSP (common spatial patterns)</strong>: a learned filter. For two classes (left vs right hand), it finds channel combinations that make the variance (band power) as different as possible between the classes. A classic for <strong>motor imagery BCI</strong>.

For a 2 to 8 channel hobby device:
• Use a clean, simple reference (mastoid or earlobe).
• Bipolar pairs (like C3 minus Cz) are cheap and effective.
• CSP needs more channels (8 or more) and training data to pay off.

Reminder: spatial filters make the data more specific, but also less intuitive. Always sanity check against a plain channel.`,
      memory: 'CAR = subtract what everyone in the room is saying. Laplacian = subtract what your neighbors are saying. CSP = hire a coach to find the best mixes.',
      examTip: 'CAR with only 2 to 4 channels can inject noise from each channel into all the others. It needs enough channels (roughly 16 or more) to behave well.',
      facts: ["CAR subtracts the average", "Laplacian subtracts neighbors", "CSP learns a filter from labeled data", "Good for motor imagery", "Bipolar pairs are cheap", "CSP wants 8+ channels"]
    },
    {
      id: 'epoching-averaging', title: 'Epochs and Averaging', tags: ['dsp', 'bci'],
      chain: ["Mark each event in time", "Cut a window around it", "Line the windows up", "Average them", "Noise shrinks, signal stays"],
      blurb: 'One trial is too noisy to see anything. Average a hundred and the brain\'s response pops out of the fuzz.',
      detail: `Many BCIs react to <strong>events</strong>: a letter flashes, a cue appears, a button is pressed.

<strong>Epoching</strong>: cut a window of data around each event. For example, -200 ms to +800 ms relative to the stimulus.
• The pre-stimulus part is the <strong>baseline</strong>. Subtract its average from the whole epoch so every trial starts at zero.

<strong>Averaging</strong>: stack the epochs and average across trials.
• The brain response that is locked in time to the stimulus is the same each time, so it stays.
• Random noise has no fixed timing, so it cancels.
• SNR improves by <strong>sqrt(N)</strong>. 4 trials = 2x better. <strong>100 trials = 10x</strong>. 400 trials = 20x.

The result is an <strong>ERP</strong> (event-related potential). A single ERP component might be 5 to 10 uV on top of 20 to 50 uV of background EEG. It only appears after averaging.

Requirements:
• <strong>Accurate event timestamps</strong> (jitter of 10 ms smears the average).
• Many repetitions (tens to hundreds).
• Short, clean epochs.

Price: averaging costs time. Ten flashes per letter means your speller needs ten rounds.`,
      memory: 'Averaging = taking 100 blurry photos with a shaking hand, aligning them, and finding the sharp picture underneath.',
      examTip: 'Timing is everything. If your stimulus marker is 50 ms late, the "average" is a smear. Hardware-timed triggers beat software-timed ones.',
      facts: ["Epoch = window around an event", "Baseline subtraction", "SNR improves by sqrt(N)", "100 trials = 10x", "ERP = averaged response", "Event timing must be accurate"]
    },
    {
      id: 'band-power-features', title: 'Features: Band Power and ERD', tags: ['dsp', 'bci'],
      chain: ["Pick a band", "Compute its power in a window", "Take the log", "Compare to baseline", "Feed it to the classifier"],
      blurb: 'A feature is a number that carries the answer. For many BCIs, the answer is just "how much power is in this band, right now".',
      detail: `A <strong>feature</strong> is a number you compute from the raw signal that makes classification easier.

The workhorse: <strong>band power</strong>.
1. Take a short window (0.5 to 2 s).
2. Band-pass or take the PSD.
3. Sum the power in the band (e.g. 8 to 13 Hz for mu).
4. Take the <strong>log</strong>. Band power is skewed, and log makes it behave nicely (closer to a bell curve), which helps classifiers.

Examples:
• <strong>Alpha power at O1</strong>: eyes open vs closed.
• <strong>Mu and beta power at C3 and C4</strong>: left vs right imagery.

Relative measures:
• <strong>ERD%</strong> = (A - R) / R x 100 (task vs rest).
• <strong>Band ratio</strong>, like theta / beta, sometimes used for attention research (evidence is mixed).
• <strong>Lateralization index</strong> = (C4 - C3) / (C4 + C3) for hand imagery.

For a hobby BCI, two or three well-chosen band-power features beat a hundred fancy ones. Fewer features means less overfitting and easier debugging.

Also remember <strong>individual differences</strong>: one person's alpha peak is at 9.5 Hz, another's at 11. Use the person's own peak, not the textbook band.`,
      memory: 'Features = the questions you ask the signal. "How much mu?" "How much alpha?" The classifier is just the judge reading your answers.',
      examTip: 'Take the log of band power before classification. It nearly always helps and costs one line of code.',
      tryTip: 'Compute log alpha power at O1 for 2-second windows over a 60 s recording where you alternate eyes open and closed every 10 s. Plot it. You just built a 1-bit BCI.',
      facts: ["Feature = a number from the signal", "Band power is the workhorse", "Use log band power", "ERD% = (A-R)/R x 100", "Individual alpha peak varies (about 8 to 13 Hz)", "Fewer good features beat many"]
    },
    {
      id: 'classification', title: 'Classification: LDA, SVM and Honest Testing', tags: ['dsp', 'bci'],
      chain: ["Collect labeled trials", "Extract features", "Train LDA or SVM", "Test on unseen data", "Compare to chance"],
      blurb: 'The judge that turns features into a decision. And the part where almost everyone fools themselves unless they test honestly.',
      detail: `A <strong>classifier</strong> maps features to a label: left or right, attend or not, letter A or B.

Popular choices:
• <strong>LDA</strong> (linear discriminant analysis): fits a straight boundary between classes. Fast, simple, hard to overfit. The BCI standard.
• <strong>SVM</strong> (support vector machine): finds the widest-margin boundary. Can handle curved boundaries with a kernel.
• Neural networks: possible, but need much more data than a hobbyist will collect.

The honest-testing rules:
• <strong>Train and test on different data.</strong> Always. A classifier tested on its own training data looks perfect and is worthless.
• Use <strong>cross-validation</strong> (split into folds, rotate).
• Do NOT shuffle trials from the same session randomly if the signal drifts. Test on later data than you trained on.
• Report accuracy against <strong>chance</strong>: for 2 balanced classes chance = 50%. With few trials, even 60% can be luck (with 40 test trials you need roughly 65% or more to beat chance reliably).
• A common practical target: about <strong>70% or better</strong> for a usable binary BCI.

Calibration: expect to record a training session (10 to 20 minutes) each day, because signals drift.`,
      memory: 'Training accuracy = how well a student does on the practice test they already saw the answers to. Test accuracy = the real exam.',
      examTip: 'Overfitting is the silent killer. With 100 features and 40 trials you can find "patterns" in pure noise. Keep features few, test honestly.',
      facts: ["LDA is the BCI standard", "SVM uses margins", "Never test on training data", "Cross-validate", "Chance = 50% for 2 classes", "About 70% is usable for binary BCI"]
    },
    {
      id: 'realtime-loop', title: 'The Real-Time Loop and Latency', tags: ['dsp', 'bci'],
      chain: ["Samples stream in", "Buffer fills a window", "Filter and compute features", "Classify and decide", "Feedback closes the loop"],
      blurb: 'A BCI is a conveyor belt. Every stage adds delay, and users feel anything slower than about a quarter of a second.',
      detail: `Online BCI = a loop that runs forever:
1. <strong>Acquire</strong>: samples stream from the amplifier (say 250 per second).
2. <strong>Buffer</strong>: collect a window (for example the last 1 s), sliding forward every 100 to 250 ms.
3. <strong>Process</strong>: filter, features, classify.
4. <strong>Act</strong>: move a cursor, light an LED.
5. <strong>Feedback</strong>: the user sees the result, and the brain adapts.

Latency budget (rough):
• Hardware and wireless: 10 to 50 ms.
• Filter delay (causal): 10 to 100 ms.
• Window length: the biggest chunk, often 500 to 1000 ms.
• Compute: usually a few ms.
• Display: 16 ms at 60 Hz.

Total: often <strong>0.5 to 1 second</strong>. Feedback that arrives later than about 250 to 300 ms already feels disconnected. For control tasks, shorter windows and smoother outputs (like a moving average of the classifier output) help.

Handy tool: <strong>Lab Streaming Layer (LSL)</strong>: a free library that timestamps and syncs data streams (EEG plus event markers) across devices.

Engineering tips:
• Keep processing per window well under the update interval.
• Timestamp everything.
• Log raw data so you can replay and debug offline.`,
      memory: 'The loop is a game of telephone with a clock on it. Every extra person in the chain (filter, window, display) adds delay.',
      examTip: 'The window length usually dominates the delay. A 2-second window is a 2-second lag no matter how fast your code is.',
      facts: ["Loop: acquire, buffer, process, act, feedback", "Window is the biggest delay", "Total often 0.5 to 1 s", "Feedback beyond about 250 to 300 ms feels slow", "LSL syncs streams", "Log raw data"]
    }
  ]
},
{
  id: 'build', icon: '🛠️', title: 'Building Your Wearable BCI',
  subtitle: 'From parts list to a headband that shows an alpha wave. With safety first.',
  concepts: [
    {
      id: 'bci-blueprint', title: 'The System Blueprint', tags: ['build'],
      chain: ["Electrodes", "Analog front end", "ADC", "Microcontroller + radio", "Laptop or phone"],
      blurb: 'The whole machine on one page. Five blocks, and every problem you will ever debug lives in one of them.',
      detail: `Every EEG-based BCI has the same chain:
1. <strong>Electrodes</strong>: pick up microvolts from the scalp.
2. <strong>Analog front end (AFE)</strong>: in-amp, filter, gain, DRL. Makes the signal big and clean.
3. <strong>ADC</strong>: turns volts into numbers (usually inside the AFE chip, like the ADS1299).
4. <strong>Microcontroller + radio</strong>: reads the ADC, packages data, sends wirelessly (Bluetooth LE or Wi-Fi).
5. <strong>Host</strong> (laptop or phone): filtering, features, classifier, display and feedback.
6. <strong>Output</strong>: whatever the BCI controls.

Debugging map:
• No signal or flat line: electrodes or reference, or AFE power.
• Huge hum: contact, shielding, DRL.
• Noise even with inputs shorted: the AFE, power supply or layout.
• Gaps and glitches: wireless or firmware.
• Good signal, bad results: processing or the user.

Golden rule: test one block at a time. Start by looking at raw data, THEN add filters, THEN classifiers. Skipping straight to machine learning on unverified data is the most common failure.

Also decide early: <strong>8 channels or 2</strong>? Fewer channels = simpler, cheaper, easier to wear. Many first projects do fine with 2 to 4.`,
      memory: 'Block diagram = a relay race. If the first runner trips (electrodes), it does not matter how fast the last runner (classifier) is.',
      examTip: 'Always inspect the raw signal first. Most "BCI is not working" problems are contact or noise issues that no algorithm can fix.',
      facts: ["Electrodes, AFE, ADC, MCU, host", "ADS1299 combines AFE and ADC", "BLE or Wi-Fi link", "Test one block at a time", "2 to 4 channels are enough to start", "Raw data first"]
    },
    {
      id: 'choosing-chips', title: 'Choosing the Chips', tags: ['build', 'elec'],
      chain: ["Need low-noise multi-channel AFE", "ADS1299 is the standard", "MCU: ESP32 or nRF52", "Or start with OpenBCI", "Pick by effort and budget"],
      blurb: 'You do not need to design an amplifier from scratch. A few proven chips do the hard part.',
      detail: `<strong>The AFE and ADC</strong>
• <strong>ADS1299</strong> (Texas Instruments): purpose-built for EEG. 8 channels, 24-bit, programmable gain (1 to 24), built-in bias (DRL) drive, low noise. Used by OpenBCI. Connects via SPI.
• <strong>ADS1298 / ADS1299-4 / -6</strong>: sibling parts with fewer channels or for ECG.
• Discrete route: INA128 or AD620 in-amps plus an ADC. Great for learning, harder to get low noise.

<strong>The microcontroller</strong>
• <strong>ESP32</strong>: Wi-Fi and Bluetooth, cheap, plenty of power. Beware its radio can inject noise, so keep it away from the analog section.
• <strong>nRF52</strong> (Nordic): excellent Bluetooth Low Energy and low power, good for wearables.
• <strong>Teensy or Arduino</strong>: easy for prototyping over USB (but see the safety rule about USB while worn).

<strong>The ready-made path</strong>
• <strong>OpenBCI</strong> boards (Ganglion with 4 channels, Cyton with 8) are open-source, use the ADS1299 family, and have software. A great starting point and a reference to compare your own build against.

A sensible path: 1) experiment with a ready board, 2) then design your own PCB around the ADS1299 once you know what you want.

Check current datasheets and prices before ordering parts, they change.`,
      memory: 'Do not invent the wheel. The ADS1299 is the wheel. Spend your creativity on the bike (electrodes, comfort, software).',
      examTip: 'Pick the AFE first, then the MCU. The AFE decides noise performance, the MCU only has to read SPI and send bytes.',
      facts: ["ADS1299: 8 ch, 24-bit, gain 1 to 24", "Has bias (DRL) drive", "Interface: SPI", "ESP32 for Wi-Fi and BLE", "nRF52 for low-power BLE", "OpenBCI = ready-made reference"]
    },
    {
      id: 'electrode-placement-diy', title: 'Where to Put Your Electrodes', tags: ['build', 'eeg'],
      chain: ["Forehead is easiest", "Back of head for alpha", "Top of head for motor", "Reference on earlobe or mastoid", "Place, fix, check impedance"],
      blurb: 'Where you put the electrodes decides what your device can do. Pick the spot for the experiment, not the other way round.',
      detail: `Match placement to the task:

• <strong>Eyes open / closed, alpha, visual BCI (SSVEP)</strong>: <strong>O1 / O2</strong> (back of the head), with <strong>Oz</strong> for SSVEP.
• <strong>Motor imagery</strong>: <strong>C3, Cz, C4</strong> (over the motor strip, across the top of the head).
• <strong>P300</strong>: <strong>Pz</strong>, Cz, Fz, plus O1/O2.
• <strong>Attention or blinks, no hair</strong>: <strong>Fp1 / Fp2</strong> (forehead).

For a wearable <strong>headband</strong> the options are limited to the forehead and temples (Fp1, Fp2, AF7, AF8, and ears). That is the reason many headbands mostly do blink detection and crude "focus" numbers. For visual or motor work you need electrodes on hair-covered areas.

Reference and ground:
• <strong>Reference</strong>: an earlobe (A1/A2) or mastoid (bone behind the ear). Quiet and far from the brain's active parts.
• <strong>Bias/DRL (ground)</strong>: the other earlobe or mastoid.

Practical steps:
1. Clean the skin with alcohol, part the hair.
2. Apply gel (wet) or press the dry spikes.
3. Fix the electrodes so they don't move (headband, cap or elastic).
4. Check impedance or at least the raw trace. Fix the worst electrode first.`,
      memory: 'Real estate rule: Back for sight (O), top for action (C), front for focus and blinks (Fp). Ears for the reference.',
      examTip: 'A forehead-only headband cannot do motor imagery or SSVEP. Choose the form factor AFTER you choose the BCI paradigm.',
      tryTip: 'Start with 2 channels: O1 and O2 with a mastoid reference. Your first goal: see alpha appear when you close your eyes.',
      facts: ["O1, O2 for alpha and SSVEP", "C3, Cz, C4 for motor imagery", "Pz, Cz for P300", "Fp1, Fp2 for blinks and focus", "Reference: earlobe or mastoid", "Headbands only reach the forehead"]
    },
    {
      id: 'power-design', title: 'Power Design for a Quiet Amplifier', tags: ['build', 'elec'],
      chain: ["LiPo battery 3.7 V", "Regulate to clean rails", "LDOs beat switchers for noise", "Separate analog and digital", "Decouple everything"],
      blurb: 'A noisy power supply goes straight into your brain signal. Cheap switching regulators are the usual villain.',
      detail: `The AFE sees the world through its power supply. Any ripple on the supply can leak into the readings.

Good practice:
• Source: a single-cell <strong>LiPo</strong> (3.7 V nominal, 4.2 V full) with a protection circuit and a safe charger. Charge it when the device is NOT being worn.
• <strong>LDO regulators</strong> (low-dropout linear) for the analog parts. They are quiet, unlike many switching regulators that create ripple at hundreds of kHz.
• If you need a switcher for efficiency, filter its output and use an LDO after it.
• Give the analog section its own supply (AVDD) and keep it separate from digital (DVDD) and the radio.
• <strong>Decoupling capacitors</strong>: a 0.1 uF ceramic right at each supply pin, plus 1 to 10 uF nearby.
• Keep the radio (ESP32 transmits in bursts up to hundreds of mA) far from the analog front end, and on a separate regulated branch.

The ADS1299 wants AVDD/AVSS of about 5 V (or 3 V in some configurations) and DVDD of 1.8 or 3.3 V. Check the datasheet for the options you plan to use, as combos matter.

Battery life estimate: capacity (mAh) / current (mA) = hours. A 500 mAh LiPo at 50 mA average = about 10 hours.`,
      memory: 'Power supply = the water going into a perfume maker. If the water is dirty, it does not matter how good the formula is.',
      examTip: 'If noise changes when the radio transmits, it is a power or layout problem, not a brain problem. Test with the radio off.',
      facts: ["LiPo 3.7 V nominal", "LDOs are quieter than switchers", "Separate analog and digital rails", "0.1 uF at each supply pin", "Radio bursts can be hundreds of mA", "Hours = mAh / mA"]
    },
    {
      id: 'pcb-layout', title: 'Layout: Keeping the Hum Out', tags: ['build', 'elec'],
      chain: ["Short input traces", "Solid ground plane", "Analog zone, digital zone", "Guard and shield the inputs", "Twisted, shielded cables"],
      blurb: 'On a board with microvolt signals, where you put a wire matters as much as which chip you chose.',
      detail: `Rules for a low-noise EEG board:
• <strong>Short, symmetric input traces</strong>. The two inputs of each differential pair should be the same length and run side by side, so noise hits both equally and gets rejected.
• Keep the inputs <strong>far from digital lines</strong>, switching regulators and the radio antenna.
• A solid <strong>ground plane</strong>. Do not cut it up with traces. Keep return paths short.
• <strong>Separate analog and digital sections</strong>, meeting at one point (the star ground, or the chip's single connection).
• <strong>Decoupling capacitors</strong> as close as possible to supply pins.
• Place the antenna at the opposite end from the amplifier inputs, and keep copper off beneath it as the antenna datasheet says.

Cables:
• Use <strong>shielded cables</strong> to electrodes, with the shield connected at ONE end (usually the board's ground).
• Keep them short, and <strong>twist</strong> pairs together to reduce pickup.
• Active electrodes (a tiny buffer amp at the electrode) cut cable noise a lot, at the cost of complexity.

Mechanical:
• Strain-relieve the electrode connectors. A tugged cable creates huge motion artifacts.
• Enclosure: nonconductive, with no exposed metal, safe against sweat.

Use the layout recommendation in the ADS1299 datasheet and the OpenBCI open designs as a starting point.`,
      memory: 'Layout = seating at a dinner party. Put the quiet guests (analog inputs) far from the loud drunk uncle (switching regulator and radio).',
      examTip: 'A great chip on a bad board performs like a bad chip. Copy a reference layout first, innovate later.',
      facts: ["Short symmetric differential traces", "Solid ground plane", "Separate analog and digital", "Shield grounded at one end", "Twist cable pairs", "Antenna far from inputs"]
    },
    {
      id: 'firmware-streaming', title: 'Firmware and Streaming', tags: ['build', 'dsp'],
      chain: ["MCU reads ADC over SPI", "Packs samples in a packet", "Adds counter and timestamp", "Sends via BLE or Wi-Fi", "Host unpacks and logs"],
      blurb: 'The firmware has one job: move numbers from the ADC to the laptop without dropping or reordering any.',
      detail: `A typical EEG packet:
• Header byte(s) + <strong>sample counter</strong> (to detect lost packets).
• 8 channels x 3 bytes (24-bit) = 24 bytes of data per sample.
• Optional: accelerometer, marker, footer.

Data rate: 8 channels x 3 bytes x 250 SPS = <strong>6,000 bytes per second</strong> (48 kbps). Bluetooth LE can handle that if you batch several samples per packet. Wi-Fi handles it easily.

Firmware flow:
1. ADS1299 pulls its DRDY pin low when a sample is ready.
2. MCU (interrupt) reads the data over SPI.
3. MCU puts samples in a buffer.
4. Radio sends the buffer in chunks.

Good habits:
• <strong>Counter in every packet</strong>. Missing numbers = dropped data.
• Batch samples to fit BLE connection intervals.
• Don't do heavy work inside the interrupt.
• Offer a <strong>test mode</strong>: send a known signal (the ADS1299 can generate internal test signals).

On the host side:
• Python is perfect for a first system: read the stream, push into <strong>LSL</strong> (Lab Streaming Layer), plot with <strong>BrainFlow</strong> or <strong>MNE</strong>, process with NumPy and SciPy.
• Log raw data to a file (CSV or EDF) so any session can be replayed.`,
      memory: 'Firmware = a courier. It must never lose a parcel (counter), never reorder them (timestamps), and never get tired (no heavy tasks in the middle of delivery).',
      examTip: 'Always include a sample counter. A glitch that looks like a brain event may just be a lost packet.',
      tryTip: 'Run the ADS1299 internal square-wave test signal and check on the host that you see a clean square wave with the right amplitude and frequency. If yes, your whole data path works.',
      facts: ["24 bits = 3 bytes per channel", "8 ch at 250 SPS = 6,000 B/s", "DRDY signals data ready", "Counter detects dropped packets", "Python + LSL + BrainFlow/MNE", "Log raw data"]
    },
    {
      id: 'testing-validation', title: 'Testing and Validating Your Build', tags: ['build', 'eeg'],
      chain: ["Short inputs: measure noise floor", "Feed a known sine", "Blink and jaw tests", "Eyes-closed alpha test", "Compare with a trusted device"],
      blurb: 'How to know your homemade amplifier is telling the truth, with a checklist that goes from easy to convincing.',
      detail: `Go from simple to convincing:

<strong>1. Noise floor.</strong> Short all inputs (to the reference). Record 30 to 60 s. The RMS should be at or below about <strong>1 to 2 uV</strong> in the 0.5 to 40 Hz band. If it's much higher, it's your hardware, power or layout.

<strong>2. Known signal.</strong> Feed a sine from a function generator through a big resistor divider (for example 1000:1) to get something like 10 uV at 10 Hz. Check you see 10 uV at 10 Hz. Gain and frequency response confirmed. Doing this on battery power, with no mains connection to the body, of course.

<strong>3. Body artifacts.</strong> Blinks (big, slow, forehead), jaw clench (broad noise), head turn. They should look as described in the Artifacts concept.

<strong>4. Alpha test.</strong> Eyes open vs closed at O1/O2. You should see a clear 8 to 12 Hz increase with eyes closed.

<strong>5. Reference comparison.</strong> If you can, record at the same time with a commercial or OpenBCI device and compare spectra and alpha ratio.

<strong>6. Repeatability.</strong> Repeat on another day. If results change wildly, find out whether it's the person or the device.

Keep a lab notebook: electrode type, gel, impedance, supply, time of day, sleep, caffeine. Future-you will thank you.`,
      memory: 'Trust, but verify: noise first, known signal second, body third, brain last. Never start with the hardest test.',
      examTip: 'If your device cannot show alpha with eyes closed, do NOT go on to build a classifier. Fix the basics. Every later result depends on them.',
      tryTip: 'Make a "1000:1 divider" from 1 MOhm and 1 kOhm resistors and feed a 10 mV sine from a signal generator (or a phone tone generator with an attenuator). You should see about 10 uV out.',
      facts: ["Noise floor about 1 to 2 uV rms or less", "Known sine through a divider", "Blink and jaw tests", "Alpha eyes-closed test", "Compare with a reference device", "Keep a lab notebook"]
    }
  ]
},
{
  id: 'paradigms', icon: '🎮', title: 'BCI Paradigms & Applications',
  subtitle: 'The actual tricks that let a brain control something, and what they honestly can and cannot do.',
  concepts: [
    {
      id: 'bci-types', title: 'What Counts as a BCI', tags: ['bci'],
      chain: ["Measure brain activity", "Decode intent or state", "Send a command", "Give feedback", "Close the loop"],
      blurb: 'A BCI is any system that turns brain signals into commands without using muscles. Three flavors: active, reactive and passive.',
      detail: `A <strong>brain-computer interface (BCI)</strong> reads brain activity, decodes something from it, and drives a device, with feedback to the user.

Three flavors (Zander's taxonomy):
• <strong>Active BCI</strong>: you CONSCIOUSLY change your brain activity to give a command. Example: imagine moving your hand to move a cursor.
• <strong>Reactive BCI</strong>: you respond to a stimulus the system provides, and the system reads your response. Example: P300 and SSVEP spellers (you attend to a flashing letter).
• <strong>Passive BCI</strong>: the system reads your state without you doing anything on purpose. Example: workload, drowsiness, or error detection in a game.

Another split:
• <strong>Non-invasive</strong> (EEG): safe, lower quality.
• <strong>Invasive</strong> (implants): surgery, high quality.

Honest limits of consumer EEG:
• Info rates are low: usually a few bits per minute to a few dozen bits per minute.
• Needs calibration, and performance varies from person to person. Some people (a sizeable minority for motor imagery) never reach good accuracy, called "BCI illiteracy" (a bad name, since it's more about the method than the person).

The sweet spot for a first project: <strong>reactive or simple state detection</strong> (alpha, SSVEP), because they work for almost everyone and need less training.`,
      memory: 'Active = you steer. Reactive = you answer when poked. Passive = the system just watches you.',
      examTip: 'Pick the BCI type by the user\'s reliability and your hardware. SSVEP and alpha work for most people. Motor imagery needs weeks of practice for some.',
      facts: ["Active, reactive, passive", "Non-invasive vs invasive", "EEG info rates are low", "SSVEP works for most users", "Motor imagery varies by person", "Always includes feedback"]
    },
    {
      id: 'motor-imagery', title: 'Motor Imagery BCI', tags: ['bci', 'eeg'],
      chain: ["Imagine moving a hand", "Mu and beta drop over C3 or C4", "ERD appears on the opposite side", "Classifier compares C3 vs C4", "Cursor goes left or right"],
      blurb: 'Control something just by imagining movement. It is cool, it is trainable, and it is slower and fussier than the demos suggest.',
      detail: `The idea: imagining a movement activates the motor cortex similarly to doing it, without muscles moving.

Signal recipe:
• Electrodes at <strong>C3, Cz, C4</strong>.
• Band: <strong>mu (8 to 13 Hz)</strong> and <strong>beta (13 to 30 Hz)</strong>.
• <strong>Right-hand imagery</strong> causes ERD at <strong>C3</strong> (left). <strong>Left-hand imagery</strong> at <strong>C4</strong>.
• Feature: log band power at C3 and C4 (or CSP). Classify with LDA.

Typical trial: a cue shows left or right, the user imagines the movement for about 4 seconds, then rests a few seconds.

Reality check:
• Accuracy for 2 classes in healthy users is often <strong>70 to 85%</strong> after training. Some people never get past about 60%.
• Training takes sessions over days or weeks. User and decoder learn together (plasticity).
• Imagine the FEELING of the movement (kinesthetic), not watching yourself (visual). It helps.
• Don't tense muscles, since EMG corrupts the result.

Public datasets exist so you can practise without hardware: <strong>BCI Competition IV 2a</strong> (4 classes, 22 channels) and <strong>PhysioNet EEG Motor Movement/Imagery</strong>.

Use cases: stroke rehabilitation (with feedback devices), wheelchair or cursor control research, gaming.`,
      memory: 'Motor imagery = shadow-boxing in your head. The brain does a ghost version of the movement, and mu and beta quiet down on the opposite side.',
      examTip: 'Always check that your ERD is real by also recording an actual movement. Real movement gives a stronger ERD. Imagery is a weaker version of the same pattern.',
      tryTip: 'Download the BCI Competition IV 2a dataset, pick one subject, filter 8 to 30 Hz, take log variance at C3 and C4 for left vs right trials, and run LDA with cross-validation. You will see how modest accuracy really is.',
      facts: ["C3, Cz, C4", "Mu 8 to 13 and beta 13 to 30 Hz", "Contralateral ERD", "Accuracy often 70 to 85%", "Needs training sessions", "BCI Competition IV 2a dataset"]
    },
    {
      id: 'p300-speller', title: 'P300 and the Speller', tags: ['bci', 'eeg'],
      chain: ["Rows and columns flash", "You watch your target letter", "Target flash is a surprise", "Positive wave about 300 ms later", "Average across flashes picks the letter"],
      blurb: 'The brain gasps at surprises. Flash a grid of letters, and the one you care about makes your brain gasp every time.',
      detail: `The <strong>P300</strong> is a positive voltage bump about <strong>300 ms</strong> after a rare, relevant stimulus. The "oddball" effect: rare things that matter trigger it. Strongest at <strong>Pz</strong> and Cz.

The <strong>P300 speller</strong> (Farwell and Donchin, 1988):
• A 6 x 6 grid of letters.
• Rows and columns flash in random order.
• The user focuses on the letter they want. When THEIR row or column flashes, that's the oddball, and a P300 appears.
• The system finds the row and column with the largest P300, and picks the letter at the intersection.

Why it needs averaging: a single P300 is only a few microvolts on top of 20 to 50 uV of background EEG. After averaging 10 to 15 rounds of flashes (each round flashes every row and column), it appears.

Speed: typically about <strong>3 to 8 characters per minute</strong> for non-invasive systems. Slow, but it works for many people, even those who cannot move (ALS patients have used it).

For a first build you need:
• Good timing: flashes timestamped to within a few ms.
• 4+ channels (Fz, Cz, Pz, Oz or similar).
• A band-pass of about 0.5 to 20 Hz, epochs of 0 to 800 ms.
• LDA classifier.`,
      memory: 'P300 = "Hey, THAT was it!" The brain\'s little gasp, about 300 ms after you spot the thing you were waiting for.',
      examTip: 'The P300 depends on attention and on how rare the target is. Flash too often, or let the user look away, and the signal vanishes.',
      facts: ["P300 peaks about 300 ms", "Strongest at Pz and Cz", "Farwell and Donchin, 1988", "Needs 10 to 15 averaging rounds", "About 3 to 8 characters/min", "Used by people with ALS"]
    },
    {
      id: 'ssvep', title: 'SSVEP: Flicker Your Way to Control', tags: ['bci', 'eeg'],
      chain: ["Targets flicker at different rates", "You stare at one", "Visual cortex locks to that rate", "Spectrum shows a peak at f and 2f", "Pick the strongest frequency"],
      blurb: 'Look at a light flashing at 10 Hz and your visual cortex starts flashing at 10 Hz too. A BCI just checks which frequency shows up.',
      detail: `<strong>SSVEP</strong> = steady-state visual evoked potential. When you look at something flickering at a constant rate (say 6 to 30 Hz), your visual cortex produces EEG at that same frequency, plus its <strong>harmonics</strong> (2x, 3x).

How a BCI uses it:
• Several buttons, each flickering at a different frequency (for example 8, 10, 12 and 15 Hz).
• The user stares at the one they want.
• Take the spectrum from <strong>O1, Oz, O2</strong>. Find which frequency has the largest peak (compared to neighboring bins).
• Select that button.

Why people love it:
• <strong>High reliability</strong>, works for most users with almost no training.
• <strong>Fast</strong>: a decision every 1 to 4 seconds, with some of the highest non-invasive information rates ever reported.

Gotchas:
• Eye fatigue, and flicker can trigger seizures in people with photosensitive epilepsy. <strong>Warn users and screen for this</strong>, and keep flicker rates away from the risky range for them.
• Needs a screen or LEDs with precise timing. A normal 60 Hz monitor can only render certain frequencies cleanly (those that divide into 60, like 6, 7.5, 10, 12, 15 Hz).
• The user has to look at the target (this is "gaze-dependent", not a pure brain-only method).

Algorithms: simple FFT peak picking, or <strong>CCA</strong> (canonical correlation analysis), which correlates the EEG with sine references at each target frequency. CCA is the go-to method.`,
      memory: 'SSVEP = a tuning fork. Hold it near a string, and the string hums at the same note. Your visual cortex is the string.',
      examTip: 'Safety first: flicker can trigger seizures in photosensitive people. Always ask, always warn, always let the user stop.',
      tryTip: 'Make a small LED flickering at exactly 10 Hz with a microcontroller timer. Put electrodes on Oz with a mastoid reference. Stare at it for 10 s and look for a 10 Hz peak (and a 20 Hz harmonic). Then look away and check it vanishes.',
      facts: ["Flicker 6 to 30 Hz", "Peaks at f and harmonics", "Electrodes at O1, Oz, O2", "CCA is the standard decoder", "A 60 Hz screen: use 6, 7.5, 10, 12, 15 Hz", "Seizure risk for photosensitive people"]
    },
    {
      id: 'neurofeedback', title: 'Neurofeedback: Training Your Own Waves', tags: ['bci', 'eeg'],
      chain: ["Measure a brain rhythm", "Show it to the user live", "Reward the desired change", "Brain learns by feedback", "Evidence is still mixed"],
      blurb: 'Show people their own brainwaves in real time and reward them for changing them. Appealing idea, shaky evidence, and a lot of hype.',
      detail: `<strong>Neurofeedback</strong>: a passive-feel BCI loop where the user sees (or hears) a live version of their own EEG feature and tries to change it. For example, a sound gets louder when alpha power rises.

The idea rests on plasticity and reward. Common protocols:
• <strong>Alpha training</strong> for relaxation.
• <strong>SMR (sensorimotor rhythm, about 12 to 15 Hz)</strong> training for focus.
• <strong>Theta/beta ratio</strong> training for attention.

Honest evidence check:
• Some trials show benefits, particularly for relaxation and for some ADHD protocols. But well-controlled studies with <strong>sham feedback</strong> often find big placebo effects, and the benefit over sham is small or disputed.
• Many consumer claims ("boost your IQ", "cure anxiety") are not supported.
• People can learn to change the feedback signal, which is a real effect. Whether that changes real-life behavior is the debated bit.

Why it's still a nice project:
• It's an <strong>excellent test of your hardware and pipeline</strong>: if alpha rises on eye closure and your feedback tracks it with less than half a second of delay, your system works.
• A good teaching tool for how brain states change.

Do NOT present it as medical treatment.`,
      memory: 'Neurofeedback = a mirror for your brainwaves. Seeing yourself helps you adjust, but a mirror alone does not make you taller.',
      examTip: 'Be skeptical: a result is only strong if it beats a SHAM control, where people think they get feedback but get a fake signal. Many claims never pass that test.',
      facts: ["Live feedback of a brain feature", "Alpha for relaxation", "SMR about 12 to 15 Hz", "Sham controls matter", "Evidence is mixed", "Not a medical treatment"]
    },
    {
      id: 'invasive-bci', title: 'Invasive BCIs: The Big Leagues', tags: ['bci'],
      chain: ["Surgery places electrodes in or on cortex", "Record single neurons", "Decoders learn intent", "Paralyzed users move cursors", "Speech and handwriting decoded"],
      blurb: 'Put sensors inside the skull and the signal gets dramatically better. So do the risks, the cost and the paperwork.',
      detail: `Closer to the neurons = better signals:
• <strong>ECoG</strong>: a grid on the brain surface (under the skull, over the dura or beneath it).
• <strong>Intracortical arrays</strong>: needles that record single neurons, such as the <strong>Utah array</strong> (96 electrodes, a few millimeters wide), used in the <strong>BrainGate</strong> clinical trials.
• Newer designs: flexible thread electrodes (for example Neuralink's N1 with 1,024 electrodes on 64 threads, first human implant reported in January 2024), and other companies' endovascular or thin-film devices.

Landmark results (published, peer-reviewed):
• People with paralysis controlling a computer cursor and robotic arms directly from motor cortex.
• <strong>Willett et al., 2021</strong>: a participant "handwriting" imagined letters decoded at about <strong>90 characters per minute</strong>.
• <strong>Speech decoding</strong> studies (2023) reached tens of words per minute from cortical signals, a big step toward restoring communication in people who cannot speak.

Challenges:
• Surgery risks (infection, bleeding).
• Signal degrades over months to years (scar tissue, electrode drift).
• Strong regulation, high cost, long trials.
• Ethics: consent, data ownership, and long-term support if a company folds.

This is a field where professional teams work. For a hobbyist, the learning path is non-invasive EEG plus public datasets from invasive studies.`,
      memory: 'Non-invasive = listening to the stadium from the car park. Invasive = sitting in the stands next to the crowd. Better sound, but you had to get in through security.',
      examTip: 'Do not confuse headlines with trials. Check whether a claim is peer-reviewed, how many participants it involved, and which task was measured.',
      facts: ["Utah array: 96 electrodes", "BrainGate trials", "Willett 2021: about 90 chars/min", "Neuralink first human implant: Jan 2024", "Risks: surgery and signal decay", "Strong ethical questions"]
    },
    {
      id: 'information-transfer-rate', title: 'Information Transfer Rate', tags: ['bci', 'dsp'],
      chain: ["Accuracy alone is misleading", "Count choices N and accuracy P", "Bits per selection formula", "Multiply by selections per minute", "Compare BCIs fairly"],
      blurb: 'The scoreboard for BCIs. Bits per minute tells you more than percent correct ever could.',
      detail: `Percent correct hides the real story. 90% with 2 choices is less impressive than 80% with 36 choices. <strong>Information transfer rate (ITR)</strong> measures how much information gets through per selection.

<strong>Wolpaw's formula</strong> (bits per selection):
<strong>B = log2(N) + P x log2(P) + (1 - P) x log2((1 - P) / (N - 1))</strong>
• N = number of choices, P = accuracy (0 to 1).

Example 1: N = 2, P = 0.8:
B = 1 + 0.8 x log2(0.8) + 0.2 x log2(0.2) = 1 - 0.258 - 0.464 = <strong>0.278 bits</strong> per selection.
If you make 10 selections per minute: about 2.8 bits/min.

Example 2: N = 4, P = 0.9:
B = 2 + 0.9 x log2(0.9) + 0.1 x log2(0.1/3) = 2 - 0.137 - 0.507 = <strong>1.36 bits</strong> per selection.

Then <strong>ITR (bits/min) = B x selections per minute</strong>.

Typical numbers:
• Motor imagery: a few to about 20 bits/min.
• P300 speller: about 10 to 30 bits/min.
• SSVEP: often 50 to over 100 bits/min in lab conditions.

To raise ITR: more choices, higher accuracy, faster selections. Often there is a trade-off between speed and accuracy.

Caveat: ITR assumes equal probability of choices and no error correction. It is a fair yardstick, not the full story of usability.`,
      memory: 'ITR = how many words per minute on a keyboard with typos. 100% correct but one letter an hour is useless. Fast but all wrong is useless too.',
      examTip: 'Always report N, accuracy AND selection time. A single accuracy number can make a bad BCI look good.',
      facts: ["B = log2 N + P log2 P + (1-P) log2((1-P)/(N-1))", "N=2, P=0.8: 0.278 bits", "N=4, P=0.9: 1.36 bits", "ITR = B x selections/min", "SSVEP often highest", "Chance level gives 0 bits"]
    },
    {
      id: 'neuroethics-privacy', title: 'Ethics, Privacy and Honesty', tags: ['bci'],
      chain: ["Brain data is personal", "It can leak states and health", "Rules are catching up", "Hype misleads users", "Build honestly"],
      blurb: 'Your brain data says more about you than your browsing history. Who owns it, and who is allowed to sell it?',
      detail: `Neural data can reveal more than you expect: attention, fatigue, emotional reactions, possibly health conditions (sleep disorders, seizures) and, with enough data, even identity (EEG patterns are individual enough to identify people in some studies).

Issues to think about:
• <strong>Privacy and consent</strong>: who gets raw brain data? Can it be sold? Does the user know what is collected?
• <strong>Security</strong>: wireless EEG streams should be encrypted, and stored safely.
• <strong>Neurorights</strong>: in 2021, <strong>Chile</strong> amended its constitution to protect brain activity and the information derived from it, one of the first such moves in the world. Others, including some US states, have started adding neural-data protections to privacy law.
• <strong>Honest claims</strong>: do not say your headband "reads thoughts", "measures intelligence", or "treats" a condition unless there is evidence and regulatory approval.
• <strong>Safety and fairness</strong>: screen for photosensitivity, avoid pressuring users, do not use for hidden monitoring (like secretly tracking worker attention).

Good practices for your project:
• Get explicit consent from anyone you record, and tell them exactly what you store.
• Anonymize files and store them securely.
• Describe limits and uncertainty plainly.
• Never promise medical outcomes.

Notice that this matches how we treat the other courses: say the honest thing first.`,
      memory: 'Treat brain data like a medical record, not like a fitness step count.',
      examTip: 'If a product claim sounds like mind reading, check the evidence. Scalp EEG decodes coarse states, not private thoughts.',
      facts: ["Brain data is sensitive", "Chile amended its constitution in 2021", "EEG can identify individuals (in studies)", "Get explicit consent", "Encrypt wireless streams", "Never promise medical results"]
    },
    {
      id: 'applications-reality', title: 'What BCIs Are Actually Good For', tags: ['bci'],
      chain: ["Communication for paralysis", "Stroke rehabilitation", "Drowsiness and workload", "Games and art", "Research and education"],
      blurb: 'A realistic list of what works, what is promising, and what is mostly marketing.',
      detail: `<strong>Works and matters</strong>
• <strong>Assistive communication</strong>: P300 or SSVEP spellers, and implants, for people with ALS or locked-in syndrome. Slow, but life-changing.
• <strong>Rehabilitation</strong>: pairing motor-imagery feedback with robotic or electrical stimulation after stroke can help recovery in some trials.

<strong>Promising</strong>
• <strong>Drowsiness detection</strong>: EEG alpha/theta changes can flag a tired driver or pilot (EEG helmets are used in research; eye and steering metrics are more common in cars).
• <strong>Workload and attention monitoring</strong>: in training and research.
• <strong>Neurofeedback for relaxation</strong>: mixed but real effects on state.

<strong>Fun and educational</strong>
• Brain-controlled games, music and art, and as a hands-on way to learn signal processing.
• Citizen science with open hardware.

<strong>Mostly marketing</strong>
• "Read your emotions precisely", "measure your IQ", "boost memory". Not supported at consumer-EEG quality.

A sane first project ladder:
1. Alpha on eye closure (1-bit BCI).
2. SSVEP with 2 to 4 targets.
3. Motor imagery with public data, then live.
4. P300 speller once timing is solid.

Every step uses the same stack: clean signal, good features, honest testing.`,
      memory: 'BCIs shine when someone has no other way to communicate. For everyone else, the keyboard is still faster, and that is okay.',
      examTip: 'Judge a BCI by whether it beats the alternative for its user. For a paralyzed person, 5 characters a minute is a miracle. For a gamer, it is slow.',
      facts: ["Spellers help people with ALS", "Rehab: motor imagery + feedback", "Drowsiness detection is promising", "Consumer 'emotion reading' is weak", "Start with alpha, then SSVEP", "Compare against alternatives"]
    }
  ]
},
{
  id: 'roadmap', icon: '⚡', title: 'Roadmap & Quick Reference',
  subtitle: 'The plan, the parts, the formulas and the mistakes everyone makes.',
  concepts: [
    {
      id: 'learning-roadmap', title: 'Your Learning Roadmap', tags: ['ref'],
      chain: ["Learn the brain basics", "Read and record EEG", "Build the front end", "Process and classify", "Make it wearable"],
      blurb: 'Six stages from zero to a working wearable BCI, with a clear win at each step so you never get lost.',
      detail: `<strong>Stage 0: no hardware.</strong> Read this course. Download public data (PhysioNet, BCI Competition IV 2a) and plot spectra in Python (MNE, SciPy). <em>Win: you can see alpha in a recording.</em>

<strong>Stage 1: use a ready device.</strong> OpenBCI or similar. Learn electrode contact, artifacts, 10-20. <em>Win: eyes-closed alpha on your own head.</em>

<strong>Stage 2: build the analog front end.</strong> Start from the ADS1299 evaluation or a breakout. Learn noise, shielding, DRL. Battery power only. <em>Win: noise floor under 2 uV rms, and a known sine measured correctly.</em>

<strong>Stage 3: real-time software.</strong> LSL streaming, filters, band power, live plots. <em>Win: live alpha meter with under half a second of lag.</em>

<strong>Stage 4: a real BCI.</strong> SSVEP first (easiest), then motor imagery or P300. Honest cross-validation and ITR reporting. <em>Win: better-than-chance control on another day.</em>

<strong>Stage 5: wearable.</strong> Custom PCB, BLE firmware, headband or cap, battery, enclosure. <em>Win: record 30 minutes untethered.</em>

Time guess for a motivated beginner: 1 to 2 months per stage, working part-time. Skipping stages costs more time than it saves.

How to practice with this site: use the Today quiz daily, mark concepts as learned, and use the Connections graph to see how things link.

Cross-links in the suite: the Math course covers the signals math, the Physics course covers waves and fields, and the Circuit course goes deeper on electronics.`,
      memory: 'Crawl (data), walk (ready device), jog (own amplifier), run (real-time BCI), sprint (wearable). Nobody sprints first.',
      examTip: 'Each stage has a "win" you can verify. Do not move on until you hit it. Debugging two stages at once is where projects die.',
      facts: ["Stage 0: public data", "Stage 1: ready device", "Stage 2: own front end", "Stage 3: real-time software", "Stage 4: real BCI", "Stage 5: wearable"]
    },
    {
      id: 'starter-kit', title: 'Starter Kit and Resources', tags: ['ref', 'build'],
      chain: ["Free data", "Free software", "Ready board", "Basic tools", "Community"],
      blurb: 'What to download, what to buy, and what to ignore on day one. Check current prices and availability yourself, they change.',
      detail: `<strong>Free data (no hardware needed)</strong>
• <strong>PhysioNet</strong>: EEG Motor Movement/Imagery dataset, sleep EEG, and more.
• <strong>BCI Competition IV</strong>: dataset 2a (motor imagery, 22 channels) and others.
• <strong>MOABB</strong> (Python): downloads and benchmarks many public BCI datasets in a consistent way.

<strong>Free software</strong>
• <strong>Python</strong>: NumPy, SciPy, Matplotlib.
• <strong>MNE-Python</strong>: the standard EEG analysis toolbox.
• <strong>BrainFlow</strong>: one API for many EEG boards.
• <strong>Lab Streaming Layer (LSL)</strong>: sync data and event markers.
• <strong>PsychoPy</strong>: precise stimulus presentation (for P300 and SSVEP).
• <strong>scikit-learn</strong>: LDA, SVM, cross-validation.

<strong>Hardware (when ready)</strong>
• An <strong>OpenBCI</strong> board (Ganglion 4-ch or Cyton 8-ch), Ag/AgCl gel electrodes or a cap.
• For your own build: ADS1299 evaluation or breakout, an MCU board (ESP32 or nRF52), LiPo + charger, shielded cable, 3D-printed or fabric headband.
• Tools: a multimeter, a function generator or signal source, an oscilloscope if possible, soldering iron, USB isolator.

<strong>Read</strong>
• Open course materials and textbooks on EEG and BCI. Wolpaw and Wolpaw, <em>Brain-Computer Interfaces: Principles and Practice</em>, is a classic.

Community: OpenBCI forum, MNE forum, and open hardware groups.`,
      memory: 'Software and data are free. Spend your money last, and only on things you have already tried to do without.',
      examTip: 'Do Stage 0 with public data BEFORE buying hardware. If you cannot find alpha in a clean public dataset, a new amplifier will not help.',
      facts: ["PhysioNet and BCI Competition IV: free data", "MNE-Python for analysis", "BrainFlow + LSL for streaming", "PsychoPy for stimuli", "OpenBCI as a reference board", "Check current prices"]
    },
    {
      id: 'ref-eeg-bands', title: 'Cheat Sheet: EEG Bands and Sites', tags: ['ref', 'eeg'],
      chain: ["Bands", "Where", "What", "Test", "Watch out"],
      blurb: 'Every band, where it lives and what to expect, on one card.',
      detail: `<strong>Delta 0.5 to 4 Hz</strong>: deep sleep. Awake + big = artifact (sweat, motion).
<strong>Theta 4 to 8 Hz</strong>: drowsy, effort at frontal midline.
<strong>Alpha 8 to 13 Hz</strong>: occipital, eyes closed, 10 to 50 uV. <em>Best first test.</em>
<strong>Mu 8 to 13 Hz</strong>: C3, Cz, C4. Drops (ERD) with real or imagined movement.
<strong>Beta 13 to 30 Hz</strong>: alert, motor. Rebounds after movement.
<strong>Gamma 30+ Hz</strong>: tiny. Usually EMG in hobby setups.

<strong>Event-related</strong>
• P300: about 300 ms, Pz and Cz.
• SSVEP: peaks at the flicker f and 2f, O1/Oz/O2.
• Blink: 100 to 200 uV, front, slow.

<strong>10-20 quick key</strong>
• Fp = forehead, F = frontal, C = central, P = parietal, O = occipital, T = temporal.
• Odd = left, even = right, z = midline.
• Hand imagery: right hand = C3, left hand = C4.

<strong>Typical amplitudes</strong>
• Scalp EEG: 10 to 100 uV. ERP components: 2 to 10 uV. Alpha: 10 to 50 uV.

<strong>Mains</strong>: 50 Hz (Europe and most of the world), 60 Hz (the Americas, parts of Asia).`,
      memory: 'Delta, Theta, Alpha, Beta, Gamma: slow to fast. Alpha = eyes closed. Mu = motor. Gamma = probably a jaw.',
      examTip: 'Keep this card next to your bench. It answers 80% of "what am I looking at" questions.',
      facts: ["Alpha 8 to 13 Hz at O1/O2", "Mu at C3, Cz, C4", "P300 at about 300 ms", "SSVEP at f and 2f", "Blink 100 to 200 uV", "Scalp EEG 10 to 100 uV"]
    },
    {
      id: 'ref-electronics', title: 'Cheat Sheet: Electronics Formulas', tags: ['ref', 'elec'],
      chain: ["Ohm", "Divider", "RC", "Gain", "Noise and bits"],
      blurb: 'Every formula from the electronics section, with a worked number each.',
      detail: `• <strong>Ohm</strong>: V = I x R. 5 V / 1 kOhm = 5 mA.
• <strong>Power</strong>: P = V x I.
• <strong>Divider</strong>: Vout = Vin x R2 / (R1 + R2).
• <strong>Input loading</strong>: keep Z_in at least 100x Z_electrode.
• <strong>RC time constant</strong>: tau = R x C. 10 kOhm x 1 uF = 10 ms.
• <strong>RC cutoff</strong>: fc = 1 / (2 pi R C). 1 MOhm and 0.33 uF = 0.48 Hz.
• <strong>Non-inverting gain</strong>: 1 + Rf / Rg.
• <strong>Inverting gain</strong>: -Rf / Rin.
• <strong>INA128 gain</strong>: 1 + 50 kOhm / RG.
• <strong>CMRR</strong>: 100 dB = 100,000 x rejection.
• <strong>dB (voltage)</strong>: 20 log10(ratio). 20 dB = 10x, 40 dB = 100x, 60 dB = 1,000x.
• <strong>Thermal noise</strong>: sqrt(4 k T R B). 10 kOhm, 100 Hz = 0.13 uV rms.
• <strong>SNR</strong>: 20 log10(Vs / Vn).
• <strong>ADC LSB</strong>: range / 2^N. 24-bit, 0.375 V = 0.022 uV.
• <strong>Battery life</strong>: hours = mAh / mA.
• <strong>Nyquist</strong>: fs > 2 fmax.

Prefixes: m = 10^-3, u = 10^-6, n = 10^-9, k = 10^3, M = 10^6.

Safety: battery only when worn, never connect body-contact electronics to mains.`,
      memory: 'If you only remember three: V = I R, fc = 1 / (2 pi R C), LSB = range / 2^N.',
      examTip: 'Units, units, units. Most mistakes are factors of 1000.',
      facts: ["V = I x R", "fc = 1/(2 pi R C)", "G = 1 + 50k/RG (INA128)", "20 dB = 10x", "LSB = range / 2^N", "fs > 2 fmax"]
    },
    {
      id: 'ref-dsp', title: 'Cheat Sheet: Signal Processing', tags: ['ref', 'dsp'],
      chain: ["Sample", "Window", "Filter", "Feature", "Classify"],
      blurb: 'The processing pipeline and its key numbers in one place.',
      detail: `<strong>Pipeline</strong>: sample, anti-alias, high-pass (0.5 to 1 Hz), notch if needed, low-pass (about 40 Hz), spatial filter, epoch or window, band power or ERP feature, classifier, feedback.

<strong>Numbers</strong>
• Sampling: 250 SPS typical. Nyquist = 125 Hz.
• Frequency resolution: df = fs / N = 1 / T. 2 s window: 0.5 Hz.
• Averaging: SNR improves by sqrt(N).
• Window: Hann before FFT.
• Reject epochs above about 100 uV p-p.
• Features: log band power. ERD% = (A - R) / R x 100.
• Classifier: LDA first. Cross-validate. Test on unseen data. Chance = 50% for 2 classes.
• Usable binary BCI: about 70% or better.
• ITR: B = log2 N + P log2 P + (1 - P) log2((1 - P) / (N - 1)).
• Latency: window length dominates. Feedback over about 250 to 300 ms feels slow.

<strong>Tools</strong>: NumPy, SciPy (welch, butter, filtfilt), MNE-Python, scikit-learn (LDA, SVM), LSL, BrainFlow.

<strong>Order of work</strong>: raw data first, then spectrum, then features, then classifier. Never skip the first.`,
      memory: 'Sample it right, window it nicely, filter it sensibly, ask one good question (feature), let a simple judge (LDA) decide.',
      examTip: 'The best upgrade to any BCI is better data, not a fancier algorithm.',
      facts: ["fs 250 SPS, Nyquist 125 Hz", "df = fs/N", "SNR gain sqrt(N)", "Hann window", "LDA first", "Raw data first"]
    },
    {
      id: 'ref-mistakes', title: 'Top 10 Beginner Mistakes', tags: ['ref'],
      chain: ["Skip raw data", "Ignore contact", "Mains power", "Test on training data", "Trust the hype"],
      blurb: 'The gossip you wish someone told you before you wasted a month. Ten mistakes, ranked by how often they ruin projects.',
      detail: `1. <strong>Never looking at raw data.</strong> Always plot the trace and the spectrum first.
2. <strong>Bad electrode contact.</strong> Fix it before touching code.
3. <strong>Mains-powered while worn.</strong> Dangerous. Batteries only.
4. <strong>Blaming the brain for artifacts.</strong> Blinks, jaw and cable sway are impostors.
5. <strong>Testing on the training data.</strong> Shows 100% and means nothing.
6. <strong>Too many features, too few trials.</strong> You will "find" patterns in noise.
7. <strong>Ignoring timing.</strong> Sloppy event markers smear averages and ruin ERPs.
8. <strong>Aliasing and wrong sampling.</strong> Anti-alias before the ADC.
9. <strong>Forgetting the human.</strong> Sleep, caffeine, mood and fatigue change the signal, and long sessions tire people.
10. <strong>Believing the hype.</strong> "Reads your thoughts" is marketing. Scalp EEG gives coarse states and small bits per minute.

Bonus: <strong>not logging conditions</strong>. Always note electrodes, gel, time, sleep and caffeine with each recording.

The upside: fix those ten and you will be ahead of most people who have bought a headset.`,
      memory: 'Look first, listen to contact, power by battery, expect impostors, test honestly, keep it simple, time it well, filter before sampling, respect the human, doubt the hype.',
      examTip: 'When anything is weird, go back to #1. The raw trace explains most mysteries.',
      facts: ["Look at raw data first", "Contact beats algorithms", "Battery only when worn", "Test on unseen data", "Log conditions", "Doubt the hype"]
    }
  ]
}
];

const ALL_CONCEPTS = SECTIONS.flatMap(s => s.concepts);
