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
      blurb: 'Okay, so a neuron is a cell that exists purely for gossip. Ears on one end, a long cable in the middle, a megaphone on the other. That is the whole personality.',
      detail: `Okay, so your brain has about <strong>86 billion neurons</strong>, and every single one is built like the same tiny drama machine. Four parts, no more:
• <strong>Dendrites</strong>: branching "ears" that hoover up gossip from other neurons. Nosy by design.
• <strong>Soma</strong> (cell body): the office where all the incoming tea gets added up and someone finally decides "do we say something or not?"
• <strong>Axon</strong>: the long cable that carries the reply. Most are tiny, but plot twist, the one running from your spinal cord to your foot can be about 1 meter long. That is one cell. One!
• <strong>Axon terminals</strong>: the "megaphone" end that hands the message to the next cell.

Here is the juicy part. One neuron can listen to thousands of others and talk to thousands more. Add it all up and you get roughly 100 trillion connections (synapses, the handoff spots, more on those soon). Nobody has ever fully mapped that group chat. Not even close.

And one more tea: neurons do not divide the way skin cells do. Lose them and they mostly do not come back, which is why brain injuries are so hard to fix.`,
      memory: 'Dendrites = "Drink in" the news. Axon = "Away" it goes. Soma = the Summing office. Listen, add, shout. Same order, every time.',
      examTip: 'The gossip only flows ONE way through a neuron: dendrites to soma to axon to terminals. Mix that up and everything after it turns into a confusing mess, so lock it in now.',
      facts: ["About 86 billion neurons", "About 100 trillion synapses", "Dendrites receive", "Axon sends", "Axon can reach about 1 m", "Direction: dendrite to terminal"]
    },
    {
      id: 'resting-potential', title: 'The Resting Potential', tags: ['neuro', 'chem'],
      chain: ["Ions are unevenly spread", "K+ inside, Na+ outside", "Pump keeps it that way", "Membrane is mostly leaky to K+", "Inside sits at about -70 mV"],
      blurb: 'Okay, so a resting neuron is NOT chilling. It is a charged battery sitting there, vibrating, waiting for gossip. The inside is about 70 millivolts more negative than the outside.',
      detail: `Okay, so a neuron at rest is not "off". It is a loaded spring. A drama queen holding her breath before the big reveal.

The setup (ions are just charged atoms, the gossip currency here):
• <strong>Inside</strong>: tons of potassium (K+), about 140 mM. Plus big negative proteins that are stuck in there and cannot leave. Rude, but true.
• <strong>Outside</strong>: tons of sodium (Na+), about 145 mM, while K+ out there is only about 5 mM.

Two things keep this lopsided setup alive:
• The <strong>sodium-potassium pump</strong> is the bouncer. It burns ATP (the cell's cash) to throw <strong>3 Na+ out</strong> and drag <strong>2 K+ in</strong>, every cycle. It eats a big chunk of the brain's energy budget. Maintaining drama is expensive.
• At rest the membrane has leaky K+ channels, so K+ keeps sneaking OUT, and every K+ that leaves makes the inside a bit more negative.

The result: the inside sits at about <strong>-70 mV</strong> compared to the outside. Tiny number, right? Plot twist: the membrane is only about 5 nm thick, so that voltage across it is a gigantic electric field, roughly 14 million volts per meter. The neuron is tense.

The BCI link (BCI = brain-computer interface, tea for later): every signal you will ever record starts as ions moving across membranes. No ions moving, no EEG. Zero. Nothing.`,
      memory: 'Potassium wants OUT (K for "Kick-out"). Sodium wants IN, like a crowd rushing a free party. The membrane is the velvet rope, and the pump is the bouncer keeping the line fair.',
      examTip: 'The resting potential is set mostly by K+ leaking OUT, not by the pump directly. The pump is just the stock manager keeping K+ and Na+ topped up so the leak can keep happening.',
      facts: ["Rest about -70 mV", "K+ inside about 140 mM", "Na+ outside about 145 mM", "Pump: 3 Na+ out, 2 K+ in", "Pump burns ATP", "Membrane about 5 nm thick"]
    },
    {
      id: 'action-potential', title: 'The Action Potential (the Spike)', tags: ['neuro'],
      chain: ["Input pushes voltage up", "Hits threshold (about -55 mV)", "Na+ channels fly open", "Na+ rushes in, then K+ rushes out", "A 1 ms spike travels down"],
      blurb: 'The spike is the neuron SHOUTING. And it is all-or-nothing: no whispering, no half-shouts. Either it screams or it stays quiet. Zero middle ground.',
      detail: `Okay, so when the voltage at the start of the axon climbs from -70 mV up to about <strong>-55 mV (the threshold)</strong>, voltage-gated sodium channels (little doors that open at a certain voltage) slam open. And the gossip goes public.

The play-by-play:
1. <strong>Rising</strong>: Na+ pours in like a mob. The inside rockets up to about <strong>+30 to +40 mV</strong>.
2. <strong>Falling</strong>: the sodium doors slam shut. Potassium doors swing open. K+ rushes out. Voltage crashes back down.
3. <strong>Undershoot</strong>: it dips below -70 mV for a moment, sulking, before settling.

The tea, key facts:
• <strong>All-or-nothing</strong>: the spike is the same size every time. A stronger input does not make a bigger spike, it makes MORE spikes per second. Louder gossip means more frequent shouting, not a bigger voice.
• It lasts only about <strong>1 millisecond</strong>. Blink and you missed it.
• <strong>Refractory period</strong>: right after a spike the neuron needs a breather and cannot fire again for about 1 to 2 ms. That is what keeps the spike moving forward only, never backwards.
• Firing rates run from 1 Hz (once a second) to a few hundred Hz.

Each spike moves only a tiny amount of Na+ and K+, so the cell can fire many, many times before the pump has to catch up.

Wait, so why does EEG show waves and not spikes? Plot twist: EEG mostly hears the slower <em>synaptic</em> currents, not these quick shouts. The next concepts spill that tea.`,
      memory: 'Spike = a toilet flush. Push the handle lightly, nothing. Push past the threshold, the WHOLE flush happens, same every time. No half flushes in neuron land.',
      examTip: 'Strength is coded by FREQUENCY, not height. Harder stimulus means more spikes per second, never a taller spike. If an answer says "bigger spike", it is lying to you.',
      facts: ["Threshold about -55 mV", "Peak about +30 to +40 mV", "Duration about 1 ms", "All-or-nothing", "Refractory period about 1 to 2 ms", "Rate = strength"]
    },
    {
      id: 'myelin-conduction', title: 'Myelin and Speed', tags: ['neuro'],
      chain: ["Naked axons are slow", "Glia wrap them in myelin", "Gaps (nodes) stay open", "Spike jumps node to node", "Up to about 100+ m/s"],
      blurb: 'Okay, so insulation makes the gossip travel faster. Myelin turns a slow jog into a bullet train. Wrapped cables are the fast cables.',
      detail: `Okay, so picture an unwrapped axon. It passes a spike along by rebuilding it at every single step, like a game of telephone where everyone has to re-type the message. Slow: roughly <strong>1 m/s</strong>.

Enter <strong>myelin</strong>: fatty insulation wrapped around axons by glial cells (the support crew, they get their own tea soon). It is not a solid sleeve though. There are small gaps called <strong>nodes of Ranvier</strong>, and the spike jumps from node to node, skipping the wrapped parts. That jumping is <strong>saltatory conduction</strong> ("saltatory" = jumping). Fancy name, simple move.

The speeds, because numbers are juicy:
• Thin, unmyelinated pain fibers: about 0.5 to 2 m/s. A slow walk.
• Thick, myelinated motor fibers: up to about <strong>100 to 120 m/s</strong>, which is around 400 km/h. Bullet train.

Why you should care: when myelin breaks down (as in multiple sclerosis) signals slow down or just fail. The insulation goes, and the gossip dies mid-hallway.

Gossip tidbit you can use at parties: this is why stubbing your toe gives a "sharp" pain first (fast fibers shouting) and a dull ache later (slow fibers finally arriving with the same news, late).

For BCI: white matter (the myelinated cables) is the wiring between brain regions. EEG does not see it directly, but timing delays between regions depend on it.`,
      memory: 'Myelin = the insulated express lane. Nodes of Ranvier = the toll booths where the spike gets a boost and keeps going.',
      examTip: 'Myelin does NOT make the spike bigger. It stops the signal from leaking and lets it skip along, so it travels faster. Same spike, faster ride.',
      facts: ["Unmyelinated about 1 m/s", "Myelinated up to about 100+ m/s", "Gaps = nodes of Ranvier", "Saltatory = jumping", "Multiple sclerosis damages myelin"]
    },
    {
      id: 'synapse', title: 'The Synapse', tags: ['neuro', 'chem'],
      chain: ["Spike reaches terminal", "Ca2+ floods in", "Vesicles dump transmitter", "Transmitter crosses a 20 nm gap", "Next cell's receptors react"],
      blurb: 'Okay, so this is where one neuron hands the gossip to the next. A tiny gap, a chemical message, and a delay of about a millisecond. Neurons never actually touch.',
      detail: `Okay, so here is a plot twist: neurons do not touch. There is a gap of roughly <strong>20 nanometers</strong> between them (the synaptic cleft). They are leaning across a fence to whisper.

How the message crosses (a chemical synapse):
1. A spike arrives at the terminal. Sirens.
2. <strong>Calcium channels</strong> open. Ca2+ rushes in. Calcium is the trigger, remember that.
3. Calcium makes <strong>vesicles</strong> (little bubbles stuffed with neurotransmitter, the actual gossip molecules) fuse with the membrane and dump their contents into the gap.
4. The transmitter drifts across in microseconds.
5. It locks onto <strong>receptors</strong> on the other cell, like a key into a lock.
6. Then it gets cleaned up (broken down or sucked back up) so the gossip does not echo forever.

The whole thing takes about <strong>0.5 to 1 ms</strong>. Slow compared to electricity, but that delay is a feature, because it gives the brain a place to add, subtract and tune the message.

Chemical synapses are one-way streets. There are also a few <strong>electrical synapses</strong> (gap junctions) that are faster and two-way, basically a direct phone line instead of a note.

The BCI link: EEG mainly picks up what happens on the RECEIVING side of synapses, the postsynaptic currents. Full tea in the EEG section.`,
      memory: 'Synapse = passing a note in class. Written down (chemical), across a gap, takes a moment, and the other kid can totally ignore it.',
      examTip: 'Calcium is the trigger. No Ca2+ entry, no vesicle release, no message. This is exactly how a lot of toxins and drugs mess with things.',
      facts: ["Gap about 20 nm", "Ca2+ triggers release", "Vesicles hold transmitter", "Delay about 0.5 to 1 ms", "Chemical synapses are one-way", "Gap junctions are electrical"]
    },
    {
      id: 'postsynaptic-potentials', title: 'EPSPs, IPSPs and Summation', tags: ['neuro', 'eeg'],
      chain: ["Transmitter binds receptor", "Small voltage change appears", "Excitatory pushes up (EPSP)", "Inhibitory pushes down (IPSP)", "Soma adds them all up"],
      blurb: 'Okay, so most gossip does NOT make a neuron shout. It just nudges. The neuron adds up hundreds of nudges, and plot twist, EEG listens to the nudges, not the shouts.',
      detail: `Okay, so a single synapse barely does anything. One friend whispering "you should totally fire" is not enough. The receiving cell just gets a small voltage blip:
• <strong>EPSP</strong> (excitatory postsynaptic potential): a "yes!" nudge. Pushes the voltage UP toward threshold. Often about 1 mV or less.
• <strong>IPSP</strong> (inhibitory): a "nope" nudge. Pushes it DOWN, away from threshold.

The neuron is basically a nosy accountant adding everything together:
• <strong>Spatial summation</strong>: lots of inputs at the same time from different places. A crowd yelling at once.
• <strong>Temporal summation</strong>: repeated inputs close together in time. One person nagging over and over.

If the total at the start of the axon reaches about -55 mV, the neuron fires. If not, nothing. The gossip dies quietly.

Why this is the heart of EEG: these postsynaptic potentials are slow (tens of milliseconds) and happen in dendrites. When thousands of neighboring neurons do it together, their currents add up and actually reach the scalp. Spikes are too quick and too scattered to pile up like that.

So the brain's electrical "chatter" you see in EEG is mostly the <strong>sum of dendrite nudges</strong>, not spikes. The mumbling, not the shouting. Wild, right?`,
      memory: 'Neuron = a judge. Hundreds of people yell "yes" (EPSP) or "no" (IPSP). Only when the yes pile beats the threshold does the judge bang the gavel (spike).',
      examTip: 'EEG = synaptic potentials, NOT action potentials. That is why EEG waves are slow (under about 100 Hz) and need lots of neurons doing the same thing at the same time.',
      facts: ["EPSP up, IPSP down", "About 1 mV per EPSP", "Spatial and temporal summation", "Threshold decides firing", "EEG mostly sees synaptic potentials"]
    },
    {
      id: 'glia', title: 'Glia, the Support Crew', tags: ['neuro'],
      chain: ["Neurons get the fame", "Glia do the work", "Astrocytes feed and clean", "Oligodendrocytes make myelin", "Microglia are the cleanup cops"],
      blurb: 'Okay, so neurons get all the credit. Glia are the roommates doing the dishes, cooking the food and calling the cops. Nobody thanks them.',
      detail: `For decades scientists figured glia were just "glue" (the name literally means glue). Rude. Plot twist: they are everywhere, and the count is roughly one glial cell for every neuron (about 85 billion glia vs 86 billion neurons).

Meet the crew:
• <strong>Astrocytes</strong>: star-shaped caretakers. They feed neurons, mop up excess K+ and glutamate (a major "yes" transmitter, too much of it is toxic), and help steer blood flow to busy areas.
• <strong>Oligodendrocytes</strong>: the ones wrapping axons in myelin (in the brain and spinal cord). Yes, the insulation from the last card. These guys did that.
• <strong>Microglia</strong>: the brain's immune cells. They clear debris and prune synapses. Part janitor, part hitman.
• <strong>Ependymal cells</strong>: line the fluid-filled spaces and help make cerebrospinal fluid.

Why a BCI builder cares:
• The brain's scar tissue (glial scarring) is one reason implanted electrodes lose signal over months to years. The roommates wall off the new guest.
• Astrocytes help link neural activity to blood flow, which is exactly what fMRI actually measures. So fMRI is secretly listening to the support crew.`,
      memory: 'Glia = "Good Little Insulators and Attendants" (silly, but it sticks). They keep the neurons alive and talking, and never get a thank-you.',
      examTip: 'The old claim "10 times more glia than neurons" is a myth. Modern counts show roughly 1 to 1. If you see 10:1, someone is repeating old gossip.',
      facts: ["About 1:1 glia to neurons", "Astrocytes feed and clean", "Oligodendrocytes make myelin", "Microglia are immune cells", "Scarring hurts implants"]
    },
    {
      id: 'brain-regions', title: 'Brain Map: Who Lives Where', tags: ['neuro'],
      chain: ["Cortex thinks and plans", "Cerebellum fine-tunes movement", "Thalamus is the relay hub", "Hippocampus makes memories", "Brainstem keeps you alive"],
      blurb: 'Okay, so the brain is a neighborhood. Learn who lives where, because every EEG electrode sits over one of these addresses.',
      detail: `Okay, so first the energy tea. The brain weighs about 1.4 kg (2% of your body weight) but burns about <strong>20% of your energy</strong>, roughly 20 watts, like a dim light bulb. Small roommate, huge power bill.

Meet the neighbors:
• <strong>Frontal lobe</strong>: the boss. Planning, decisions, personality, and the motor cortex (movement).
• <strong>Parietal lobe</strong>: touch and body sense, spatial awareness. Knows where your limbs are.
• <strong>Temporal lobe</strong>: hearing, language, memory (the hippocampus lives inside).
• <strong>Occipital lobe</strong>: vision. Tucked at the very back, so a punch to the back of the head literally makes you see stars.
• <strong>Cerebellum</strong>: balance and smooth movement. Plot twist, it holds more than half of all neurons (about 69 billion of 86 billion). Tiny house, giant crowd.
• <strong>Thalamus</strong>: the relay hub, the gossip switchboard. Nearly all senses pass through here on the way to cortex.
• <strong>Hippocampus</strong>: forms new memories. The diary keeper.
• <strong>Amygdala</strong>: emotion, especially fear. The drama queen of the neighborhood.
• <strong>Brainstem</strong>: breathing, heartbeat, wakefulness. The boring, essential one that keeps the lights on.

Where BCI electrodes go:
• Motor cortex (strip across the top): imagined movement.
• Occipital: visual stimuli, alpha waves.
• Frontal: attention, workload.`,
      memory: 'Occipital = "Optics at the back" (vision). Frontal = "Future planning" up front. Cerebellum = "Cute little brain" at the back bottom, running the smooth moves.',
      examTip: 'The cerebellum is small by volume (about 10%) but has most of the neurons. Size is NOT neuron count. Classic trick question.',
      facts: ["Brain about 1.4 kg", "Uses about 20% of body energy", "About 20 W", "Occipital = vision", "Motor cortex in frontal lobe", "Cerebellum holds most neurons"]
    },
    {
      id: 'cortex-pyramidal', title: 'The Cortex and Pyramidal Cells', tags: ['neuro', 'eeg'],
      chain: ["Cortex = 6 layers", "About 2 to 4 mm thick", "Pyramidal cells point upright", "Aligned cells make dipoles", "Dipoles add up to EEG"],
      blurb: 'Okay, so here is why EEG works at all: the cortex is built like a field of corn, all the stalks pointing the same way. Neat rows, big signal.',
      detail: `Okay, so the <strong>cortex</strong> is the folded outer layer of the brain. Only about 2 to 4 mm thick (a stack of a few coins), organized into <strong>6 layers</strong>. Thin, wrinkly, and where the big thinking lives.

The star cell is the <strong>pyramidal neuron</strong>, about 70 to 80% of cortical neurons. And its shape is the whole secret:
• A long main dendrite points toward the surface.
• All the pyramidal cells in a patch point the SAME way, perpendicular to the cortex surface. Corn stalks, remember?

When a synapse fires on the top of one of these cells, current flows along the cell. That makes a tiny <strong>dipole</strong>, meaning positive at one end and negative at the other, like a teeny battery.

Now the juicy bit. Because the neighbors are all lined up, their dipoles ADD up instead of cancelling each other out. That is the requirement for EEG: you need roughly <strong>tens of thousands to millions of neurons</strong> acting together to get a signal strong enough to reach the scalp.

Why you cannot see deep structures well: the farther the source, the weaker the signal. EEG sees the cortex surface nicely. The hippocampus and thalamus? Essentially hidden, whispering behind a wall.`,
      memory: 'Pyramidal cells = a stadium wave. One person standing up means nothing. A thousand in sync, you can see it from space.',
      examTip: 'EEG needs SYNCHRONY. 10,000 neurons firing at random cancel out. 10,000 firing together can reach the scalp. That is exactly why brainwaves are rhythms.',
      facts: ["Cortex 2 to 4 mm thick", "6 layers", "Pyramidal = about 70 to 80% of cortical neurons", "Aligned dipoles add up", "Deep sources are hard to see"]
    },
    {
      id: 'plasticity', title: 'Plasticity: Fire Together, Wire Together', tags: ['neuro'],
      chain: ["Neurons that fire together", "Strengthen their synapse", "Long-term potentiation (LTP)", "Unused links fade", "Practice rewires the brain"],
      blurb: 'Okay, so the brain rewires itself with practice. That is how you learn to ride a bike, and how you learn to control a BCI. Your neurons are always gossiping their way into new friendships.',
      detail: `Donald Hebb called it back in 1949: when neuron A repeatedly helps neuron B fire, their connection gets stronger. The short version, and the tea you will remember forever: <strong>cells that fire together, wire together</strong>. Spend time together, become besties.

The mechanism is called <strong>long-term potentiation (LTP)</strong>, and it goes like this:
• It needs the NMDA receptor, a picky door that only opens when the receiving cell is already active AND glutamate arrives. A coincidence detector, basically a bouncer that needs two IDs.
• Calcium flows in, and the cell inserts more receptors. The synapse is now stronger for hours, days, or longer.
• The opposite is <strong>long-term depression (LTD)</strong>, which weakens unused connections. Stop talking and the friendship fades.

Why BCI people are obsessed with this:
• Controlling a BCI is a <em>skill</em>. The brain learns it, just like a sport.
• Users get better with practice (weeks). Good systems adapt to the user, and the user adapts to the system. Two learners at once, both trying to figure each other out.
• But plot twist, it also means the signal drifts from day to day, so you need recalibration.`,
      memory: 'Plasticity = a path through grass. The more people walk it, the clearer it gets. Stop walking, the grass grows back.',
      examTip: 'In a BCI, the brain is part of the system. Both sides adapt. If your classifier keeps changing, the user cannot learn it. Stability helps learning.',
      facts: ["Hebb 1949", "LTP strengthens synapses", "LTD weakens them", "NMDA receptor = coincidence detector", "BCI use is a learned skill"]
    },
    {
      id: 'neural-code', title: 'The Neural Code', tags: ['neuro', 'bci'],
      chain: ["Brain talks in spikes", "Rate code: how many", "Temporal code: when", "Population code: who together", "Decoders read the crowd"],
      blurb: 'Okay, so how does a pile of identical spikes carry meaning? By who fires, how often, and when. A BCI is just a translator for that code.',
      detail: `Okay, so every spike looks exactly the same. Identical. So where does the meaning come from? Patterns, babe:
• <strong>Rate code</strong>: how many spikes per second. Harder stimulus, higher rate.
• <strong>Temporal code</strong>: the exact timing of spikes, down to milliseconds. It is not just what you say, it is when.
• <strong>Population code</strong>: the pattern across MANY neurons. This is where the real power is.

The classic example: in the motor cortex, each neuron has a "preferred direction" for arm movement. One neuron is vague and kind of useless. But combine 100 neurons and the average points straight to where the hand is going (the <strong>population vector</strong>, Georgopoulos, 1980s). Crowd wisdom, but make it neurons.

That is exactly what invasive BCIs do: record from dozens to hundreds of neurons, then decode the intended movement.

Meanwhile, scalp EEG cannot see single neurons at all. It sees population-level <strong>rhythms</strong> (alpha, mu, beta). So non-invasive BCIs decode much coarser stuff: "left or right hand", "attending or not", "this flashing letter".

The honest tea: invasive = high detail, but surgery. Non-invasive = low detail, but safe and cheap.`,
      memory: 'One person in a crowd shouting means nothing. Listen to the whole stadium and you know who scored.',
      examTip: 'Do NOT expect EEG to read thoughts. It reads broad states and rhythms. Anyone claiming otherwise is selling something.',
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
      blurb: 'Okay, so EEG is basically eavesdropping on a packed stadium from the parking lot, through a thick wall. You hear the roar of the crowd. You do NOT hear a single word anyone says. Plot twist: that roar is still incredibly useful gossip.',
      detail: `Okay, so <strong>EEG (electroencephalography)</strong> is just a fancy name for "record the tiny voltage differences on the scalp". Hans Berger recorded the first human EEG in 1924, and honestly the man was a legend for trying it.

Here is how the tea travels:
1. Thousands of aligned pyramidal neurons (the tall, tidy cells that all point the same way) fire their postsynaptic currents at the same moment. One neuron whispering is useless. Thousands gossiping in unison? That is a roar.
2. The voltage leaks out through brain, fluid, skull and skin. This is called <strong>volume conduction</strong>, which is a fancy way of saying "the rumor gets passed through a lot of middlemen".
3. By the time it reaches your scalp, it is smeared and weak. Classic game of telephone.

The juicy numbers:
• Scalp EEG amplitude: about <strong>10 to 100 microvolts (uV)</strong>. One microvolt is a millionth of a volt.
• Your phone battery is about 4 million microvolts. EEG is a whisper next to a megaphone.
• Frequency range of interest: about 0.5 to 40 Hz (up to about 100 Hz in some research).

The skull is a drama queen that blurs everything:
• <strong>Time resolution</strong>: excellent, milliseconds. EEG hears the gossip the instant it happens.
• <strong>Spatial resolution</strong>: poor, about centimeters. The skull smears sources like frosted glass, so you know SOMEONE is talking, just not exactly who.

One more twist: EEG always measures a <strong>difference</strong> between two points (an electrode and a reference). A voltage on its own means nothing. It is always "compared to something", like asking "is this person tall?" with no one to stand next to.`,
      memory: 'EEG is listening to a concert from outside the building. You catch the rhythm and the volume, but you will never pick out the individual singers.',
      examTip: 'Every EEG channel is a DIFFERENCE between an active electrode and a reference. Change the reference and the whole picture changes, like switching who you compare yourself to.',
      facts: ["Berger, 1924", "Scalp EEG about 10 to 100 uV", "Useful range about 0.5 to 40 Hz", "Milliseconds time resolution", "Centimeters spatial resolution", "Always a voltage difference"]
    },
    {
      id: 'frequency-bands', title: 'The Five Brainwave Bands', tags: ['eeg'],
      chain: ["Delta: 0.5 to 4 Hz", "Theta: 4 to 8 Hz", "Alpha: 8 to 13 Hz", "Beta: 13 to 30 Hz", "Gamma: above 30 Hz"],
      blurb: 'Okay, so your brain broadcasts on five radio channels, sorted by speed. Slow channels are sleepy and idle. Fast channels are busy and buzzing. The tea is that all five play at once.',
      detail: `First, jargon. A "Hz" (hertz) is cycles per second. Alpha at 10 Hz means the wave goes up and down 10 times every second. Fast little gossip, that one.

Meet the five channels:
• <strong>Delta (0.5 to 4 Hz)</strong>: deep sleep. Big, slow, lazy waves. The brain on a couch.
• <strong>Theta (4 to 8 Hz)</strong>: drowsy, daydreaming, some memory work. The brain staring out the window.
• <strong>Alpha (8 to 13 Hz)</strong>: relaxed and awake, especially with eyes closed. The brain sipping tea.
• <strong>Beta (13 to 30 Hz)</strong>: alert, thinking, active. The brain on its third coffee.
• <strong>Gamma (30+ Hz)</strong>: fast local processing. Tiny, and super easy to contaminate with muscle noise. Total diva.

Plot twist: the boundaries are fuzzy and vary by paper (some say alpha is 8 to 12). Do not treat them like hard walls. They are more like neighborhood borders that everyone argues about.

And here is a big, honest warning. "Alpha = relaxed, beta = focused" is a rough story, not the whole truth. The same band can mean different things in different brain areas. Frontal theta and occipital alpha are not the same animal, even if they share a name.

Also, the brain ALWAYS runs all bands at once. Nobody is ever "in alpha" the way you are "in Paris". What you are really looking at is <strong>how much power</strong> each band has, compared to normal.`,
      memory: 'Dumb Teachers Always Bore Gen-Z: Delta, Theta, Alpha, Beta, Gamma. Slow to fast, couch potato to caffeine addict.',
      examTip: 'Band edges are conventions, not biology. Always check which edges a paper or device uses before comparing numbers, because two sources can name the same wave differently and both think they are right.',
      facts: ["Delta 0.5 to 4 Hz", "Theta 4 to 8 Hz", "Alpha 8 to 13 Hz", "Beta 13 to 30 Hz", "Gamma above 30 Hz", "All bands exist at once"]
    },
    {
      id: 'delta-theta', title: 'Delta and Theta: The Sleepy Channels', tags: ['eeg'],
      chain: ["Brain slows down", "Delta in deep sleep", "Theta in drowsy states", "Frontal midline theta in effort", "Too much while awake = flag"],
      blurb: 'Okay, so these are the slow, sleepy channels. They run your deep sleep, and they also show up when you are drifting off or straining your brain really hard. Plot twist: your DIY setup will fake delta all the time.',
      detail: `<strong>Delta (0.5 to 4 Hz)</strong>
• Dominant in deep (slow-wave) sleep. Large amplitude, often over 100 uV. These are the big lazy waves of a brain that has fully clocked out.
• Big delta while AWAKE in an adult can signal brain injury. But the juicy, much more common truth in a DIY setup? It is an artifact (blinks, sweat drift, cable movement). Fake news.

<strong>Theta (4 to 8 Hz)</strong>
• Shows up when you are drowsy, in light sleep, and during meditation.
• <strong>Frontal midline theta</strong> rises during focused mental effort (like doing arithmetic). Your brain sweating over a math problem.
• In the hippocampus (the memory hub), theta helps organize memory. The catch: scalp EEG cannot see that directly. It is gossip from deep inside the building.

Practical tea for builders:
• Slow drifts in your recording usually come from sweat, electrode movement, or poor contact. They land in the delta range and LOOK like brain activity. Impostors, all of them.
• Good habit: look at the raw trace before you trust any band-power number. Never believe a rumor without seeing the source.

Drowsiness detection is a real use: theta and alpha rise while beta falls as you get sleepy. Some driver-monitoring research uses exactly this to catch you nodding off at the wheel.`,
      memory: 'Delta = Deep sleep. Theta = Thinking hard or drifting off (the "T" for Tired and Trying). Same channel, two very different moods.',
      examTip: 'In DIY EEG, "delta" is often just your electrode moving. Always rule out artifacts before announcing that the brain did it.',
      facts: ["Delta 0.5 to 4 Hz", "Deep sleep dominant", "Theta 4 to 8 Hz", "Frontal midline theta = effort", "Sweat and motion fake delta", "Drowsiness raises theta and alpha"]
    },
    {
      id: 'alpha-rhythm', title: 'Alpha: The Closed-Eyes Rhythm', tags: ['eeg', 'bci'],
      chain: ["Close your eyes", "Visual cortex idles", "Neurons sync at about 10 Hz", "Alpha power jumps", "Open your eyes: it vanishes"],
      blurb: 'Okay, so alpha is the easiest brainwave to catch and the best first test for any homemade EEG. Close your eyes and a 10 Hz bump shows up like it was waiting for you. Open them and it vanishes. Very dramatic.',
      detail: `Hans Berger spotted it first, so it is also called the <strong>Berger rhythm</strong>. The man got a wave named after him. Goals.

The juicy facts:
• Strongest at the <strong>back of the head</strong> (occipital, electrodes O1 and O2).
• Frequency about <strong>8 to 12 Hz</strong>, and most adults peak near 10 Hz.
• Amplitude about 10 to 50 uV, which is huge by EEG standards.
• Appears when you are relaxed with <strong>eyes closed</strong>. It drops sharply when you open your eyes or focus on a visual task. This drop is called <strong>alpha blocking</strong> (or desynchronization). Translation: the party stops the second someone turns on the lights.

Why does it happen? With no visual input, the visual cortex has nothing to do, so its neurons fall into a shared, lazy rhythm. They are basically all humming the same tune. Visual input breaks the rhythm, because now everyone has actual work.

Why you care:
• It is the classic <strong>sanity test</strong> for a DIY EEG. If your device cannot show alpha rising when you close your eyes, something is wrong (electrode contact, gain, filter). Alpha is your lie detector for the hardware.
• It is the simplest BCI: control something by opening and closing your eyes. No fancy training needed.

A caveat, because we are honest around here: a few percent of people have very weak alpha. That does not mean your device is broken. Some brains are just quiet.`,
      memory: 'Alpha = "All is Peaceful, Heads Absent" (eyes closed, mind idle). Open your eyes and the party stops.',
      examTip: 'Your first test, always: eyes open 10 seconds, eyes closed 10 seconds, watch for a 10 Hz bump at O1 or O2. No bump? Fix your setup before blaming your brain.',
      tryTip: 'Record 10 s eyes open, then 10 s eyes closed, at O1 or O2. Compute the power at 8 to 12 Hz for both. A ratio above about 2 is a good sign that your setup is hearing real gossip.',
      facts: ["Berger rhythm", "8 to 12 Hz", "Occipital (O1, O2)", "Eyes closed = alpha up", "Alpha blocking when eyes open", "Best first test for DIY EEG"]
    },
    {
      id: 'mu-beta-rhythm', title: 'Mu and Beta: The Movement Channels', tags: ['eeg', 'bci'],
      chain: ["Motor cortex idles at rest", "Rhythm at about 8 to 13 Hz (mu)", "You move or imagine moving", "Power drops (ERD)", "Beta bounces back afterward"],
      blurb: 'Okay, so mu looks just like alpha, but it lives over the motor strip. Plot twist: it disappears when you move, and also when you only THINK about moving. That sneaky trick powers a ton of BCIs.',
      detail: `<strong>Mu rhythm</strong>: about 8 to 13 Hz, sitting over the <strong>sensorimotor cortex</strong> (electrodes C3, Cz, C4). It is strong when your body is at rest. Think of it as the motor area idling at a red light.

What happens when you move:
• Mu and beta power <strong>drop</strong>. This is <strong>event-related desynchronization (ERD)</strong>. Fancy words for "the light turned green and everyone stopped humming".
• After the movement ends, beta power <strong>jumps above normal</strong>. That is the <strong>beta rebound</strong> (event-related synchronization, ERS). The brain exhaling after the effort.

Now the real tea, the magic trick: it ALSO happens when you only <strong>imagine</strong> the movement. No muscles needed. Your brain gossips about moving even when your hand never twitches. That is the base of <strong>motor imagery BCIs</strong>.

And it is lateralized (one side per hand):
• Imagine moving your RIGHT hand: ERD at C3 (left side of the brain).
• Imagine your LEFT hand: ERD at C4 (right side).
• The wiring crosses over. Left brain runs the right body, because nature loves a plot twist.

Formula: <strong>ERD% = (A - R) / R x 100</strong>, where A is power during the task and R is power at rest. Negative = ERD. A drop of 30 to 50% is typical.`,
      memory: 'Mu = Motor area, Move it and it goes away. C3 and C4: "Contra" side. Right hand, Left brain, C3.',
      examTip: 'Left hand imagery shows up at C4 (right). Contralateral, not same-side. Mix the sides up and you flip every single result.',
      tryTip: 'Sit still 5 s (rest), then imagine squeezing your right hand 5 s. Compare 8 to 13 Hz power at C3 between the two. Expect a modest drop, not a huge one. Brains are subtle gossips.',
      facts: ["Mu about 8 to 13 Hz", "Over C3, Cz, C4", "ERD = power drop with movement", "ERS = beta rebound", "Works with imagined movement", "Contralateral: right hand, C3"]
    },
    {
      id: 'gamma-waves', title: 'Gamma: Tiny and Overhyped', tags: ['eeg'],
      chain: ["Fast rhythm above 30 Hz", "Local neurons sync", "Linked to attention and binding", "Very small amplitude", "Muscles drown it out"],
      blurb: 'Okay, so gamma gets the most hype and delivers the least reliability. Tiny signal, noisy channel, and you can fake it by clenching your jaw. It is the influencer of brainwaves.',
      detail: `<strong>Gamma</strong> is roughly 30 to 100 Hz. In research it is linked to attention, perception, and "binding", which means gluing features together (the color and the shape of one object become ONE thing in your head).

Why it is a headache for hobby builders:
• Very small amplitude, often under a few microvolts at the scalp. A whisper inside a whisper.
• <strong>Muscle activity (EMG)</strong> lives in the same frequencies and is hundreds of times larger. Clench your jaw or tense your forehead and it looks like a gamma burst. The loud kid in class drowning out the quiet genius.
• Plot twist: many "gamma" claims in consumer EEG products are really just muscle. Marketing tea, served hot.

How to stay honest:
• Look at where it appears. Real brain gamma is local. Muscle gamma shows up near temples, forehead and neck, and it is broadband (a wide smear across frequencies).
• Keep your jaw relaxed.
• Treat gamma as a research topic, not a first BCI feature.

And one more insult: 50 or 60 Hz mains hum (the buzz from wall wiring) sits right inside the gamma range, which makes things worse. A notch filter helps, but it also cuts real signal there. You cannot win them all.`,
      memory: 'Gamma = the tiny fast whisper that a loud muscle can always drown out. Treat any "gamma" claim like a rumor: verify before you share.',
      examTip: 'If it looks like gamma and you clenched your teeth, it is EMG. Do the jaw test before believing any high-frequency signal.',
      facts: ["About 30 to 100 Hz", "Linked to attention and binding", "Tiny at the scalp", "EMG contaminates it", "Mains hum sits in the range", "Not a beginner feature"]
    },
    {
      id: 'ten-twenty-system', title: 'The 10-20 System', tags: ['eeg'],
      chain: ["Measure nasion to inion", "Mark points at 10% and 20%", "Letters name the lobe", "Odd = left, even = right", "z = midline"],
      blurb: 'Okay, so this is the universal street address system for your scalp. Everyone uses it, so you can say "C3" and any lab on Earth knows exactly where you mean. No more "uh, kinda near the top, left-ish".',
      detail: `Electrodes go at positions you find by measuring the head. The name comes from the spacing: <strong>10% and 20%</strong> of the total distance front to back (nasion, the dip at the top of your nose, to inion, the bump at the back of your skull) and left to right.

How the names work (this is the decoder ring):
• <strong>Letters</strong> = region: <strong>F</strong> frontal, <strong>C</strong> central, <strong>P</strong> parietal, <strong>O</strong> occipital, <strong>T</strong> temporal. <strong>Fp</strong> = frontal pole (forehead).
• <strong>Numbers</strong>: <strong>odd</strong> = LEFT side, <strong>even</strong> = RIGHT side. Higher number = farther from the midline.
• <strong>z</strong> = midline ("zero"): Fz, Cz, Pz.

The hot spots you will use constantly:
• <strong>Fp1, Fp2</strong>: forehead. Easy, no hair. Blinks show up loud and proud here.
• <strong>C3, Cz, C4</strong>: over the motor cortex. Motor imagery territory (hello, mu rhythm).
• <strong>O1, O2</strong>: back of the head. Alpha and visual BCIs live here.
• <strong>A1, A2</strong>: earlobes (common reference) and <strong>mastoids</strong> (the bone behind the ear).

The standard cap has 19 electrodes. Denser versions (10-10) go up to about 64 or more. But a hobby build with 4 to 8 channels is perfectly fine for learning. You do not need the whole neighborhood to hear the good gossip.`,
      memory: 'Odd = Left, Even = Right: "Left is Odd, Right is Even, both are Fine". And z is the Zero line, down the middle.',
      examTip: 'C3 is the LEFT motor area (odd = left). It reads the RIGHT hand. Both facts are true at once, and yes, that confuses everyone at first.',
      facts: ["Spacing 10% and 20%", "Odd = left, even = right", "z = midline", "Fp = forehead", "C3, Cz, C4 = motor", "O1, O2 = visual cortex"]
    },
    {
      id: 'electrodes-contact', title: 'Electrodes, Gel and Impedance', tags: ['eeg', 'elec'],
      chain: ["Skin is a bad conductor", "Gel bridges the gap", "Ag/AgCl electrode converts ions to electrons", "Low impedance = clean signal", "Dry electrodes trade quality for ease"],
      blurb: 'Okay, so the electrode is your microphone. A bad microphone makes everything downstream pointless, so contact quality is gossip item number one. Fix it first, brag later.',
      detail: `Here is the translation problem. Your scalp carries current with ions (charged particles floating in fluid). Your wires carry it with electrons. The electrode is the interpreter standing between two people who speak different languages.

The types:
• <strong>Wet (gel) electrodes</strong>: <strong>Ag/AgCl</strong> (silver / silver chloride) with conductive gel. Best quality, stable, and messy. The gel is basically a conductive handshake.
• <strong>Dry electrodes</strong>: spikes or metal pads that push through hair. Fast to put on, but higher noise and more sensitive to motion. Convenient, but kind of a gossip with a bad connection.

<strong>Impedance</strong> is the resistance-like opposition to the signal at the skin-electrode contact (measured in ohms at about 10 Hz or so). Lower is better.
• Wet, well-prepared skin: aim for <strong>below about 5 to 10 kOhm</strong>.
• Dry electrodes: often hundreds of kOhm up to a few MOhm. This needs an amplifier with very high input impedance.

Why it matters: the electrode impedance and the amplifier input form a voltage divider. If the amplifier input is not much bigger than the electrode impedance, you lose signal. And mismatched electrodes make mains hum much worse. Plot twist: bad contact does not just quiet the brain, it invites the noise to the party.

Tips:
• Gently clean the skin with alcohol, and part the hair.
• Make sure all electrodes have similar impedance.
• Do not use metal that corrodes or irritates skin. Your scalp deserves better.`,
      memory: 'Gel = a conductive handshake. Without it, the electrode is trying to hear you through a thick winter coat.',
      examTip: 'Poor contact does not just make less signal. It makes MORE noise, especially 50 or 60 Hz hum. Fix contact before touching software.',
      tryTip: 'Use a cheap multimeter to check resistance between two electrodes on your forehead. Rubbing skin gently with an alcohol wipe should lower it noticeably. Watch the number drop like a bad rumor.',
      facts: ["Ag/AgCl is the standard", "Wet: aim below about 5 to 10 kOhm", "Dry: hundreds of kOhm or more", "Impedance at amplifier input matters", "Match electrodes", "Contact causes mains hum"]
    },
    {
      id: 'eeg-artifacts', title: 'Artifacts: The Impostors', tags: ['eeg'],
      chain: ["Eyes blink", "Jaw clenches", "Cable swings", "Mains hum creeps in", "Impostors fake brainwaves"],
      blurb: 'Okay, so here is the awkward truth: most of what a cheap EEG shows is NOT your brain. It is your eyes, your jaw, your cables and the wall outlet, all pretending to be brainwaves. Learn the impostors.',
      detail: `An <strong>artifact</strong> is any signal in the recording that is not brain activity. They are often 10 times bigger than the brain. The impostors are LOUDER than the real celebrity.

Meet the usual suspects:
• <strong>Blinks and eye movements</strong>: the eye is a tiny battery (cornea positive). Blinks make slow, big spikes at the forehead, around 100 to 200 uV. They look like delta, sneaky.
• <strong>Muscle (EMG)</strong>: jaw, forehead, neck. Broadband noise that smears across beta and gamma.
• <strong>Mains hum (50 or 60 Hz)</strong>: from nearby wiring. Shows as a sharp spike at exactly 50 or 60 Hz. The wall outlet gossiping nonstop.
• <strong>Movement and cable sway</strong>: slow drifts and jumps.
• <strong>Sweat and skin potentials</strong>: very slow drifts under 1 Hz.
• <strong>Heartbeat (ECG)</strong>: regular blips, especially with ear references. Your heart wants a cameo.

How to deal with them:
• <strong>Prevent</strong> first: good contact, relaxed face, short secured cables, battery power.
• <strong>Detect</strong>: reject any epoch (a short slice of recording) with amplitude above about 100 uV.
• <strong>Correct</strong>: filters, regression, or ICA (later in Signals).

Plot twist: blinks are not always the enemy. A blink is a loud, reliable signal, and some of the simplest "BCIs" use it on purpose. One person's impostor is another person's button.`,
      memory: 'Impostors, loudest first: Blink (big, slow), Bite (jaw, fast, broad), Buzz (50/60 Hz), Bump (cable). The 4 B\'s.',
      examTip: 'If your "brain signal" is bigger than about 100 uV, assume artifact first. Brain activity at the scalp is small, so a giant signal is probably an impostor.',
      tryTip: 'On purpose, blink 5 times, clench your jaw 5 times, and swing a cable. Record each. Learn what each impostor looks like so you can spot them later in a lineup.',
      facts: ["Artifacts can be 10x the brain", "Blinks about 100 to 200 uV", "EMG is broadband", "Mains = sharp 50 or 60 Hz", "Reject epochs above about 100 uV", "Prevention beats correction"]
    },
    {
      id: 'sleep-stages-eeg', title: 'Sleep Stages in EEG', tags: ['eeg'],
      chain: ["Awake: alpha and beta", "N1: drifting, theta", "N2: spindles and K-complexes", "N3: big slow delta", "REM: fast, dreamy, muscles off"],
      blurb: 'Okay, so every night your brain cycles through five wildly different EEG looks. Sleep is the best free demo of the whole band chart, and the plot twist is that REM looks awake.',
      detail: `A full night is made of cycles of about <strong>90 minutes</strong>, repeating 4 to 6 times. Your brain runs the same show over and over, with the cast changing a bit each round.

The stages:
• <strong>Awake</strong>: alpha (eyes closed) and beta (eyes open, thinking).
• <strong>N1</strong>: light sleep, just a few minutes. Alpha fades, theta appears. You are barely out the door.
• <strong>N2</strong>: about half the night. Theta background plus two signature shapes: <strong>sleep spindles</strong> (short bursts at about 12 to 15 Hz) and <strong>K-complexes</strong> (one big sharp wave). Both are like the brain doing a little housekeeping.
• <strong>N3</strong> (deep, slow-wave sleep): big, slow <strong>delta</strong> waves, often above 75 uV. Mostly in the first half of the night. Hardest to wake from. Do not disturb sign is up.
• <strong>REM</strong>: the EEG looks almost like being awake (fast, low amplitude), but your muscles are switched off. Vivid dreams, rapid eye movements. The brain is throwing a party while the body is told to stay put.

Why this matters for you:
• It shows how the same brain makes totally different rhythms depending on its state, which is exactly why BCI baselines drift.
• Drowsiness detection and sleep-staging are real EEG applications, and sleep datasets (like PhysioNet Sleep-EDF) are free.
• Do not trust consumer sleep "scores" blindly. Proper staging uses EEG, eye and muscle signals together, not one wristband's hot take.`,
      memory: 'Sleep goes down the stairs and back up: light (N1), medium (N2), deep (N3), then dreaming (REM), and repeat. Delta is the deep end of the pool.',
      examTip: 'REM looks like wakefulness in EEG. That is why it is also called "paradoxical sleep". The giveaway is the missing muscle tone.',
      facts: ["Cycle about 90 min", "N3 = big delta", "N2 has spindles about 12 to 15 Hz", "K-complex in N2", "REM looks like waking EEG", "Sleep-EDF is a free dataset"]
    },
    {
      id: 'eeg-vs-other-methods', title: 'EEG vs the Other Brain Scanners', tags: ['eeg', 'bci'],
      chain: ["EEG: fast, cheap, blurry", "MEG: fast, costly, sharper", "fMRI: slow, detailed", "ECoG: on the brain surface", "Implants: single neurons"],
      blurb: 'Okay, so every brain-scanning method is a trade between speed, detail, cost and risk. EEG wins on cheap and safe, and loses on detail. Nobody gets everything, not even the fancy machines.',
      detail: `Here is the cheat-sheet of the whole rivalry:
• <strong>EEG</strong>: scalp voltage. Time resolution about 1 ms, space about cm. Cheap, portable, safe. Weak signal. This is the one you will build.
• <strong>MEG</strong>: magnetic fields from the same currents. Better spatial detail, but it needs a shielded room and expensive sensors (the fields are about a billion times weaker than Earth's). Fancy and high maintenance.
• <strong>fMRI</strong>: blood-oxygen changes (BOLD). Excellent detail (about 1 to 3 mm) but slow (seconds) and a huge machine. Great at WHERE, bad at WHEN.
• <strong>ECoG</strong>: electrodes placed on the brain surface under the skull. Much stronger signal, but it requires surgery.
• <strong>Intracortical arrays</strong> (e.g. Utah array): needles that record single neurons. Best detail, most invasive. Front-row seat, serious price.
• <strong>fNIRS</strong>: near-infrared light measures blood oxygen. Portable, slow like fMRI.

The rule of the whole tea party: <strong>closer to the neurons = better signal = more risk</strong>.

Why EEG for a wearable? Because you cannot put a hobbyist near anyone's cortex with a drill. EEG is safe, cheap, mobile, and fast enough for real-time feedback. It is the friendly neighbor of the brain-scanning world.`,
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
      blurb: 'Okay, so neurotransmitters are the actual words in the brain gossip. Different molecules, different meanings, and here is the juicy part: the listener decides what the word means, not the speaker.',
      detail: `Okay, so a <strong>neurotransmitter</strong> is a small chemical a neuron releases to whisper to the next cell. Here is the whole gossip life cycle:
1. <strong>Made</strong> in the neuron (from food-derived building blocks, like amino acids). The rumor gets cooked up at home.
2. <strong>Packed</strong> into vesicles. Little bubbles, like sealed envelopes.
3. <strong>Released</strong> when a spike brings in calcium. The spike kicks the door open and the envelopes spill out.
4. <strong>Binds</strong> to receptors on the receiving cell. The listener grabs the message.
5. <strong>Cleaned up</strong>: either broken down by enzymes, or vacuumed back in (<strong>reuptake</strong>). Nobody wants yesterday's gossip clogging the hallway.

Plot twist, big idea: the molecule is NOT excitatory or inhibitory by itself. The <strong>receptor</strong> decides. The same molecule (like acetylcholine) can hype up one cell and calm down another. Same words, different ears.

The main cast (the tea on each comes in the next concepts):
• <strong>Glutamate</strong>: the main excitatory one, the loudmouth.
• <strong>GABA</strong>: the main inhibitory one, the "shhh" friend.
• <strong>Dopamine, serotonin, noradrenaline, acetylcholine</strong>: modulators. They do not carry the message, they set the mood of the whole network, like the DJ changing the lighting.

Why a BCI builder cares: these chemicals change EEG patterns. Coffee, a sedative, or a bad night's sleep all change your brainwaves. So your signals are never "just the brain's electricity". It is chemistry gossip too.`,
      memory: 'Neurotransmitter = a word. Receptor = the listener who decides what the word means. Same word, different ears, totally different reactions. Classic group chat.',
      examTip: 'The transmitter does not decide excitatory vs inhibitory. The RECEPTOR does. And cleanup (reuptake or breakdown) is how the message ends, no cleanup, no end to the drama.',
      facts: ["Released with Ca2+ entry", "Receptor decides the effect", "Reuptake cleans up", "Glutamate = main excite", "GABA = main inhibit", "Modulators tune networks"]
    },
    {
      id: 'glutamate-gaba', title: 'Glutamate vs GABA: The Gas and the Brake', tags: ['chem', 'eeg'],
      chain: ["Glutamate = gas pedal", "GABA = brake pedal", "Balance keeps things stable", "Too much gas = seizure", "Too much brake = sedation"],
      blurb: 'Okay, so meet the two biggest gossips in the brain. One screams "GO!", the other screams "chill!", and your EEG rhythms are basically the record of their tug-of-war.',
      detail: `<strong>Glutamate</strong> is the main <strong>excitatory</strong> transmitter. Roughly 80 to 90% of brain synapses use it. It is the friend who says "just text them!" and pushes neurons toward firing.

<strong>GABA</strong> is the main <strong>inhibitory</strong> transmitter. It makes neurons less likely to fire. It is the friend who says "do NOT text them". Plot twist: GABA is made from glutamate, one enzyme step away. The brake is literally the gas pedal in a disguise.

The two must stay balanced (<strong>E/I balance</strong>, excitation vs inhibition).
• Too much excitation or too little inhibition: runaway firing, a group chat with no one stopping the chaos. A <strong>seizure</strong> looks like huge, rhythmic, spiking EEG.
• Too much inhibition: everyone goes quiet. Sedation, anesthesia.

Everyday examples, aka who is meddling:
• <strong>Benzodiazepines</strong> (like diazepam) boost GABA-A receptors and calm you down. EEG shows more beta.
• <strong>Alcohol</strong> boosts GABA and also blocks some glutamate receptors (NMDA). Double calming, hit from both sides.
• <strong>Ketamine</strong> blocks NMDA receptors. Different gossip circle entirely.

Link to EEG rhythms: interacting excitatory and inhibitory neurons are a main source of brain oscillations. GABA cells set the beat, and glutamate cells follow it, like a drummer and a very eager dance floor. Gamma rhythms in particular come from this push and pull.`,
      memory: 'Glutamate = Go. GABA = "Gotta Be Alright" calm. Gas and Brake, and the brake is secretly made from the gas.',
      examTip: 'The brain is never "just excited". It runs at a balance. Epilepsy, anesthesia and many drugs are essentially E/I balance changes. See imbalance, think gas vs brake.',
      facts: ["Glutamate = main excitatory", "GABA = main inhibitory", "About 80 to 90% of synapses use glutamate", "Seizure = E/I imbalance", "Benzodiazepines boost GABA-A", "Alcohol boosts GABA, blocks NMDA"]
    },
    {
      id: 'dopamine', title: 'Dopamine: The Hype Man', tags: ['chem'],
      chain: ["Surprise good thing happens", "Dopamine neurons burst", "Brain flags it as worth repeating", "Motivation goes up", "Predictions get updated"],
      blurb: 'Okay, so dopamine is NOT the pleasure chemical, sorry internet. It is the "wait, that was better than expected, do that again!" chemical. Pure hype man energy.',
      detail: `Dopamine neurons live mainly in the midbrain (substantia nigra and ventral tegmental area) and send branches practically everywhere. Small crew, giant reach.

What it really does, the actual tea:
• <strong>Reward prediction error</strong> (Wolfram Schultz, 1990s): dopamine neurons fire MORE for a better-than-expected reward, stay steady for an expected one, and DIP for a worse-than-expected one. So it is a teaching signal, not "pleasure". It is the gossip who only perks up when the story is new.
• <strong>Motivation and drive</strong>: wanting, not just liking. It is the pull toward the cookie, not the cookie itself.
• <strong>Movement</strong>: dopamine in the basal ganglia helps start movements. No hype man, no first step.

When it breaks, and it gets dramatic:
• <strong>Parkinson's disease</strong>: dopamine neurons in the substantia nigra die. By the time symptoms appear, a large share (often cited as around 60 to 80%) of those neurons are already gone. The brain hid the problem for ages. Then: tremor, stiffness, slow movement.
• Many addictive drugs hijack the system and push dopamine very high. They fake the "better than expected!" alarm over and over.

Link to BCI: <strong>feedback and reward</strong> make training stick. A good BCI game that gives a small, reliable "win" keeps the hype man cheering, and the user keeps learning.`,
      memory: 'Dopamine = the hype man who screams "do that again!" when something goes better than expected. Not the party itself, just the guy yelling about it.',
      examTip: 'Dopamine = prediction error and motivation, not simply "pleasure". It spikes for the surprise, then goes quiet when the reward is fully expected. Old news, no hype.',
      facts: ["Reward prediction error", "Schultz, 1990s", "Substantia nigra loss = Parkinson's", "About 60 to 80% loss at symptom onset (often cited)", "Drives motivation", "Helps BCI feedback loops"]
    },
    {
      id: 'serotonin', title: 'Serotonin: The Mood Dial', tags: ['chem'],
      chain: ["Made from tryptophan", "Mostly lives in the gut", "Brain cells in the raphe nuclei", "Tunes mood, sleep, appetite", "SSRIs block its cleanup"],
      blurb: 'Okay, so plot twist: serotonin mostly lives in your gut, not your head. The small brain share tunes mood, sleep and appetite, and the story is way messier than "the happy chemical".',
      detail: `<strong>Serotonin (5-HT)</strong> is made from the amino acid <strong>tryptophan</strong>, which comes from food. Yes, your mood is partly a dinner order.

Plot twist: about <strong>90%</strong> of the body's serotonin is in the <strong>gut</strong>, where it helps control digestion. The brain makes its own, in the <strong>raphe nuclei</strong> of the brainstem, and those few neurons send long branches almost everywhere. Tiny office, giant mailing list.

What it does in the brain: tunes mood, sleep-wake cycles, appetite, and impulse control. There are at least 14 receptor types, which is why its effects are messy. Same rumor, fourteen different listeners, fourteen different reactions.

<strong>SSRIs</strong> (selective serotonin reuptake inhibitors) block the pump that cleans up serotonin, so it hangs around longer. They often take weeks to help, which tells us the story is not simple. If it were just "more serotonin = happy", it would work in an hour.

Honest note, the juicy correction: the "low serotonin causes depression" idea is now widely considered too simple. The brain's mood system involves many chemicals and brain networks, and nobody has the full story yet.

Why a BCI person cares: mood and arousal change EEG baselines (for example, alpha and beta patterns). Your "baseline" shifts with sleep, stress and medication, so yesterday's calibration may be gossiping about a different person.`,
      memory: 'Serotonin = the thermostat dial on mood, mostly installed in the basement (gut) with a smaller control panel upstairs (brain).',
      examTip: 'Do not repeat "serotonin = happiness" as a fact. It is a mood and body-state modulator with many receptors, and the simple story is outdated. Say that and look smart.',
      facts: ["Made from tryptophan", "About 90% is in the gut", "Raphe nuclei make brain serotonin", "SSRIs block reuptake", "At least 14 receptor types", "Shifts EEG baseline"]
    },
    {
      id: 'acetylcholine', title: 'Acetylcholine: Muscles and Attention', tags: ['chem'],
      chain: ["Nerve fires at a muscle", "ACh crosses the junction", "Muscle receptors open", "Muscle contracts", "Enzyme cleans up fast"],
      blurb: 'Okay, so this is the OG, the first neurotransmitter ever discovered. It moves your muscles and, up in the brain, makes you actually pay attention.',
      detail: `<strong>Acetylcholine (ACh)</strong> has two big jobs. Busy celebrity.

<strong>1. Muscle control.</strong> At the <strong>neuromuscular junction</strong> (the meeting spot between nerve and muscle), motor neurons release ACh onto muscle. The muscle contracts. Message delivered, muscle obeys.
• The cleanup enzyme <strong>acetylcholinesterase</strong> breaks ACh down within milliseconds. Fast cleaner, no lingering gossip.
• <strong>Botulinum toxin (Botox)</strong> blocks ACh release: the message never gets sent, so the muscle stops moving.
• <strong>Nerve agents</strong> block acetylcholinesterase: ACh piles up, nobody cleans, the muscle gets the same order nonstop and locks. A deadly failure. (Educational context only.)

<strong>2. Brain attention and learning.</strong> ACh neurons in the basal forebrain boost attention and memory formation. This is the friend who taps your shoulder and says "listen, this part matters".
• In <strong>Alzheimer's disease</strong> these cholinergic neurons degrade. Some drugs (cholinesterase inhibitors) keep ACh around longer to help, basically slowing down the cleaner.

Why you care for BCI:
• Every muscle you contract (jaw, eyes) is driven by ACh and shows up as EMG (muscle electrical noise), an artifact in your EEG. Your clenched jaw is gossiping loudly into your recording.
• Attention levels (cholinergic) change brainwave patterns in a way BCIs try to exploit.`,
      memory: 'ACh = "A-See-Hold": it tells muscles to contract and the brain to pay attention. Too little, and things go limp or foggy.',
      examTip: 'Cleanup matters as much as release. Block the cleanup enzyme and you get overstimulation. Block the release and you get paralysis. Same story, opposite ends.',
      facts: ["First neurotransmitter discovered", "Drives muscle at the NMJ", "Acetylcholinesterase cleans it up", "Botulinum toxin blocks release", "Lost in Alzheimer's", "Boosts attention and learning"]
    },
    {
      id: 'noradrenaline', title: 'Noradrenaline: The Alarm Bell', tags: ['chem', 'eeg'],
      chain: ["Something important happens", "Locus coeruleus fires", "Noradrenaline floods the brain", "Arousal and alertness up", "Heart races, focus sharpens"],
      blurb: 'Okay, so a tiny cluster of about 30,000 neurons rings the alarm for the ENTIRE brain. It is why a loud noise suddenly makes everything feel razor sharp.',
      detail: `<strong>Noradrenaline</strong> (norepinephrine) is made by a very small brainstem nucleus, the <strong>locus coeruleus</strong>. It has only about 30,000 neurons in humans, but they reach almost the entire brain. Think of one tiny gossip with a megaphone and everyone's phone number.

What it does:
• Raises <strong>arousal and alertness</strong>. Wake up, something is happening.
• Sharpens focus on important things, and helps decide what to learn. "Write this down, this one matters."
• Part of the "fight or flight" system. Its sister molecule, <strong>adrenaline</strong>, comes from the adrenal glands and speeds the heart. The brain sibling and the body sibling, same family drama.

How it shows up in EEG:
• More arousal tends to <strong>lower alpha</strong> and increase faster activity.
• Sudden surprise triggers a late positive wave in the EEG called the <strong>P300</strong> (more in BCI Paradigms). Locus coeruleus activity is thought to contribute. The brain's "WAIT, what was that?!" reaction.

Practical angle: <strong>stress changes your baseline</strong>. If a user is anxious, their alpha and beta change. A BCI calibrated while calm may perform worse under stress, because the alarm bell keeps ringing in the background.`,
      memory: 'Noradrenaline = the fire alarm. One small button, and every room in the building wakes up.',
      examTip: 'Arousal is an inverted U: too little, you are drowsy. Too much, you are jittery. Best performance is in the middle, the Goldilocks zone. BCI users fit this too.',
      facts: ["Made in the locus coeruleus", "About 30,000 neurons", "Raises arousal", "Adrenaline comes from adrenal glands", "Stress shifts EEG baseline", "Arousal is an inverted U"]
    },
    {
      id: 'receptors-channels', title: 'Receptors: Fast Doors and Slow Dials', tags: ['chem'],
      chain: ["Transmitter binds receptor", "Ionotropic: opens a channel", "Metabotropic: starts a chain reaction", "Fast = milliseconds", "Slow = seconds or longer"],
      blurb: 'Okay, so a receptor is the lock the neurotransmitter key fits. Some locks swing a door open instantly. Others quietly turn a dial and the room vibe changes for seconds.',
      detail: `Two families, two personalities:

<strong>Ionotropic receptors</strong> (ligand-gated ion channels, "ligand" just means the key molecule that binds)
• The receptor IS an ion channel. Transmitter binds, the door swings open in about a millisecond. Knock and it opens, no questions.
• Examples: <strong>AMPA</strong> and <strong>NMDA</strong> (glutamate, excitatory, let Na+ and Ca2+ in), <strong>GABA-A</strong> (lets Cl- in, inhibitory), <strong>nicotinic ACh</strong> (muscle).
• Fast. This is the "carry the message" machinery, the courier.

<strong>Metabotropic receptors</strong> (GPCRs)
• Bind transmitter, then trigger a chain of reactions inside the cell (second messengers). The message gets passed along like a rumor inside the cell.
• Slower (hundreds of ms to seconds) and long-lasting, and can change many cell properties.
• Examples: most dopamine and serotonin receptors, and muscarinic ACh.
• This is the "tune the mood" machinery, the dimmer switch.

The special case, <strong>NMDA</strong>, the drama queen with a bouncer: it is plugged by a magnesium ion (Mg2+) until the cell is already depolarized (already excited). So it opens only when glutamate arrives AND the cell is already active. That coincidence detection is the basis of plasticity. Two things have to happen together or the door stays shut.

Why it matters for EEG: fast and slow receptors set the time scale of the rhythms. GABA-A timing (about 10 to 30 ms) fits the beta and gamma bands.`,
      memory: 'Ionotropic = a door (opens right away). Metabotropic = a dimmer dial (changes the mood of the room over time).',
      examTip: 'NMDA needs two things at once: glutamate AND a depolarized cell. That "and gate" behavior is why it underlies learning. Two witnesses needed before the gossip sticks.',
      facts: ["Ionotropic = fast channel", "Metabotropic = slower GPCR", "AMPA and NMDA = glutamate", "GABA-A lets Cl- in", "NMDA blocked by Mg2+ at rest", "Most DA and 5-HT receptors are metabotropic"]
    },
    {
      id: 'drugs-and-eeg', title: 'Caffeine, Alcohol and Your Signal', tags: ['chem', 'eeg'],
      chain: ["Drug hits a receptor or pump", "Network balance shifts", "Rhythms change", "Baseline drifts", "Your calibration breaks"],
      blurb: 'Okay, so your morning coffee changes your EEG. So do sleep, alcohol and meds. Ignore the chemistry and your BCI will quietly stop working, and it will not even tell you why.',
      detail: `Common substances and what they roughly do (educational, not advice):
• <strong>Caffeine</strong>: blocks <strong>adenosine</strong> receptors. Adenosine builds up during the day and makes you sleepy, like a slow "you should really go to bed" notification. Caffeine just hides the notification. It does not remove it. EEG tends toward <strong>lower alpha, more beta</strong>. Half-life in the body is about 5 hours, so that 3 pm coffee is still half there at 8 pm.
• <strong>Alcohol</strong>: boosts GABA, blocks NMDA. EEG often shows more slow activity and altered alpha.
• <strong>Benzodiazepines</strong> (for anxiety): boost GABA-A. Typical EEG effect: <strong>more beta</strong>.
• <strong>Stimulants</strong> (like amphetamine): raise dopamine and noradrenaline. Increase arousal and alter beta.
• <strong>Sleep deprivation</strong>: more theta and slow waves intrude while awake. The brain starts nodding off mid-sentence.
• <strong>Anesthetics</strong>: huge changes in EEG, which is why anesthesiologists use EEG to monitor depth.

Why this is important for a BCI, the practical gossip:
• Rhythms depend on the user's state. A user who had three coffees performs differently from one who did not.
• For data collection, <strong>record the conditions</strong>: sleep, caffeine, time of day. Keep a diary, like a detective.
• For fair tests, keep conditions similar across sessions.`,
      memory: 'Brainwaves are weather, not climate. Coffee, sleep and stress change the weather every single day.',
      examTip: 'When your classifier suddenly gets worse, ask first: did the USER change (sleep, caffeine, mood), or did the HARDWARE change (contact, battery)? Find the culprit before blaming the code.',
      facts: ["Caffeine blocks adenosine", "Caffeine half-life about 5 h", "Benzos raise beta", "Sleep loss adds slow waves", "Anesthesia changes EEG a lot", "Log user state with recordings"]
    },
    {
      id: 'brain-energy', title: 'The Brain\'s Power Bill', tags: ['chem', 'neuro'],
      chain: ["Brain is 2% of body weight", "Uses about 20% of energy", "Runs on glucose and oxygen", "ATP fuels the Na/K pump", "Busy areas get more blood"],
      blurb: 'Okay, so thinking is cheap. Staying ready to think is the expensive part. The brain burns about the power of a dim light bulb, around the clock, and it is a total energy hog for its size.',
      detail: `The numbers, because the receipts are wild:
• Power: about <strong>20 watts</strong>. A laptop easily uses more. Your whole genius runs on less than a lamp.
• About <strong>20% of the body's oxygen and glucose</strong>, from just 2% of its weight. Tiny tenant, giant electric bill.
• Roughly <strong>100 to 120 grams of glucose per day</strong>.

Where the energy goes, the plot twist: most of it pays for <strong>ion pumps</strong> (the sodium-potassium pump) restoring the gradients after synaptic activity and spikes. It is the cleanup crew after every party. Learning something hard costs only a small extra on top of the baseline.

<strong>Neurovascular coupling</strong>: when a region becomes active, blood flow to it rises within about 1 to 2 seconds, bringing more oxygen. The area basically orders delivery. That blood-oxygen change (<strong>BOLD</strong>) is what fMRI measures. Also what fNIRS measures with light.

Why it matters for BCI:
• Energy is a constraint for the brain, which is why brain codes are sparse and efficient. The brain gossips with as few words as possible to save money.
• Fatigue is real. BCI sessions of more than 20 to 30 minutes drop in performance because the user gets tired.
• Blood flow is slow (seconds), so it is a poor choice for fast real-time control, whereas EEG is fast. The delivery guy is late, the electric signal is instant.`,
      memory: 'The brain is a 20-watt bulb that never switches off. Most of the bill is the standby power (pumps), not the thinking.',
      examTip: 'The brain is not much more expensive when you "think hard". The big cost is just staying ready. Fatigue comes from many small things adding up, not one big drain.',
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
      blurb: 'Okay, so every circuit is a three-person soap opera. Voltage is the pushy one, current is the one who actually moves, and resistance is the grumpy gatekeeper who says "not so fast".',
      detail: `Okay, so picture water in a pipe. That is the whole cast:
• <strong>Voltage (V)</strong>, in volts: the pressure doing the pushing. The loud one in the group chat.
• <strong>Current (I)</strong>, in amps: how much actually flows. Liters per second, basically. The one who does the work.
• <strong>Resistance (R)</strong>, in ohms: how narrow the pipe is. The gatekeeper. The drama queen who pinches everything.

<strong>Ohm's law: V = I x R</strong>. The tea is that these three can never lie to each other.
• 5 V across 1,000 ohms (1 kOhm): I = 5 / 1000 = 0.005 A = 5 mA.
• Double the resistance, half the current. The gatekeeper gets pickier, less traffic gets through.

<strong>Power: P = V x I</strong> (watts). That is how much energy the drama burns per second.
• 5 V at 5 mA: 25 mW.

Units you will see in every single gossip thread:
• milli (m) = 10^-3, micro (u) = 10^-6, nano (n) = 10^-9. And k = 1,000, M = 1,000,000.

Plot twist for EEG: your signal is only 10 to 100 microvolts. Your circuit has to cope with a million-fold range between your whisper of a signal and everything else screaming in the room. One tiny stray current or one sloppy resistor and the secret is gone.

Bonus gossip: in the body, current is carried by ions, and in wires by electrons. Different messengers, same law. Ohm does not play favorites.`,
      memory: 'It is a pipe with a bully in it: pressure (V) shoves the flow (I) through a pinch (R). Remember the triangle: V sits on top like a boss, I and R below as the staff.',
      examTip: 'Watch your units, that is where everyone gets caught. 5 mV across 10 kOhm is 0.5 uA, not 0.5 mA. Most circuit disasters are just decimal-point scandals.',
      facts: ["V = I x R", "P = V x I", "m = 10^-3", "u = 10^-6", "n = 10^-9", "EEG is 10 to 100 uV"]
    },
    {
      id: 'voltage-divider', title: 'The Voltage Divider', tags: ['elec'],
      chain: ["Two resistors in series", "Same current through both", "Voltage splits in proportion", "Vout = Vin x R2 / (R1 + R2)", "Used everywhere"],
      blurb: 'Okay, so two resistors split a voltage like two roommates splitting a pizza, and the greedy one gets the bigger slice. It is the simplest trick in the book, and it explains why your EEG amp needs to be a pie hog.',
      detail: `Put two resistors in a row between a voltage source and ground. The voltage in the middle is a fraction of the input. Same current through both, so the bigger resistor grabs the bigger share of the voltage. Greedy.

<strong>Vout = Vin x R2 / (R1 + R2)</strong>

Example: Vin = 5 V, R1 = R2 = 10 kOhm: Vout = 2.5 V. Fair split, no drama. Now make R2 30 kOhm: Vout = 5 x 30 / 40 = 3.75 V. R2 got greedy and took more.

<strong>The EEG version (the juicy part).</strong> Your skin and electrode have an impedance (Z_skin), which is just resistance's cooler cousin that cares about frequency too. Your amplifier input has its own (Z_in). Together they form a divider, and your precious signal is the pizza:

Signal seen by the amp = Signal x Z_in / (Z_in + Z_skin)

• Z_skin = 10 kOhm, Z_in = 1 MOhm: you keep 1,000,000 / 1,010,000 = <strong>99%</strong> of the signal. Almost nothing lost to gossip.
• Z_skin = 500 kOhm (dry electrode), Z_in = 1 MOhm: you keep only 67%. Worse, the loss differs between electrodes, which wrecks common-mode rejection (the amp's noise-cancelling talent, coming up soon).

Rule of thumb: the amplifier's input impedance should be at least <strong>100 times</strong> larger than the electrode impedance. Let the amp be the huge one.

Good amplifier chips (like the ADS1299 or INA128) have input impedance in the hundreds of MOhm to GOhm range, which handles even moody dry electrodes with no problem.`,
      memory: 'A divider is a pie. The bigger resistor eats the bigger slice of the voltage. For EEG, you want the amplifier to eat nearly the whole pie and leave the skin with crumbs.',
      examTip: 'Always ask who is loading your source. An amplifier with low input impedance will "load down" a high-impedance electrode and shrink the signal. Rude, and a classic exam trap.',
      tryTip: 'Build a 1 MOhm + 1 MOhm divider from a 3.3 V supply and measure the midpoint with a cheap meter (10 MOhm input). It will read lower than 1.65 V. Plot twist: your meter is a third roommate stealing pizza. That is loading in action.',
      facts: ["Vout = Vin x R2/(R1+R2)", "Keep Z_in at least 100x Z_skin", "10k vs 1M keeps about 99%", "500k vs 1M keeps about 67%", "ADS1299 input impedance is very high"]
    },
    {
      id: 'capacitors-rc', title: 'Capacitors and the RC Time Constant', tags: ['elec'],
      chain: ["Capacitor stores charge", "Fast changes pass through", "Slow changes get blocked", "Time constant = R x C", "Cutoff = 1 / (2 pi R C)"],
      blurb: 'Okay, so a capacitor is a tiny bucket with a snobby attitude: it ignores anything boring and steady, but gossip that changes fast? It lets that right through. Add a resistor and boom, you have a filter.',
      detail: `A <strong>capacitor</strong> stores charge between two plates. Unit: farad (F). Real parts are in uF, nF or pF, because a full farad is gigantic.

Its whole personality:
• Steady DC: after it charges up, no more current flows. It <strong>blocks DC</strong>. Old news does not interest it.
• Fast-changing signal: current flows easily. It <strong>passes AC</strong>. Fresh gossip gets in immediately.

Charging through a resistor takes time, because the resistor is the slow doorman. The <strong>time constant</strong> is how long that takes: <strong>tau = R x C</strong>.
• R = 10 kOhm, C = 1 uF: tau = 10 ms.
• After 1 tau the capacitor is at about 63% of its final value. After 5 tau, about 99%. Basically done.

The cutoff frequency of an RC filter, where the bouncer starts turning people away: <strong>fc = 1 / (2 x pi x R x C)</strong>.
• Same numbers: fc = 1 / (2 x 3.1416 x 10,000 x 0.000001) = <strong>15.9 Hz</strong>.

Why EEG cares: electrodes have a DC offset (up to a few hundred mV) caused by chemistry at the skin. The tea is that this offset is thousands of times bigger than the EEG. A capacitor acting as a high-pass blocks it, so the tiny signal does not get drowned and the amplifier does not saturate (max out and go deaf).`,
      memory: 'Capacitor = a bucket with a leaky wall. Steady water fills it and then it stops caring (DC blocked). Splashes jump right over (AC passes).',
      examTip: 'Time constant and cutoff are the same story told two ways. fc = 1 / (2 pi tau). Slow tau means low cutoff, and the other way round.',
      facts: ["tau = R x C", "fc = 1/(2 pi R C)", "1 tau = 63% charged", "5 tau = about 99%", "Blocks DC, passes AC", "10k and 1 uF give 15.9 Hz"]
    },
    {
      id: 'passive-filters', title: 'Analog Filters', tags: ['elec', 'dsp'],
      chain: ["Pick frequencies to keep", "High-pass drops drift", "Low-pass drops hiss", "Notch kills 50 or 60 Hz", "Band-pass keeps a window"],
      blurb: 'Okay, so filters are bouncers for frequencies. EEG needs one bouncer to throw out the slow drift, another to stop the fast junk before the ADC, and a few more rules at the door.',
      detail: `Meet the bouncers:
• <strong>Low-pass</strong>: lets low frequencies in, blocks high ones.
• <strong>High-pass</strong>: lets high in, blocks low. Removes DC offset and slow drift (the sleepy guests).
• <strong>Band-pass</strong>: keeps a window (for EEG, often 0.5 to 40 Hz). VIP list only.
• <strong>Notch</strong>: kills one narrow frequency (50 or 60 Hz mains). A bouncer with exactly one enemy.

A single RC gives a gentle slope of <strong>20 dB per decade</strong> (first-order). That is a bouncer who just frowns at you. Stack stages (or use op-amps) for steeper slopes, e.g. 2nd-order = 40 dB/decade, now he really blocks the door.

Designing a high-pass for EEG at about 0.5 Hz:
• fc = 1 / (2 pi R C). Try R = 1 MOhm, C = 0.33 uF: fc = 1 / (2 x 3.1416 x 1,000,000 x 0.00000033) = <strong>0.48 Hz</strong>.

Now the anti-aliasing low-pass in front of the ADC. If you sample at 250 Hz, the highest frequency you can see is 125 Hz (that limit is called Nyquist). Plot twist: anything above it does not just vanish, it folds back and shows up as a fake signal wearing a disguise. So you kill it first with a low-pass. Modern ADCs like the ADS1299 oversample heavily and have digital filters, so the analog part can stay simple.

A warning about notch filters: a hard notch at 50 or 60 Hz also nukes a bit of the real brain signal around it, and can make things ring (keep buzzing after the party ends). Prefer prevention first: good contact, shielding, battery power.`,
      memory: 'High-pass = "let the Highs Pass". Low-pass = "let the Lows Pass". Notch = a tiny bouncer with a grudge against one single frequency.',
      examTip: 'The analog filter protects the ADC from out-of-band junk. Digital filtering later cleans the rest. Do both, in that order, like locking the front door before checking the windows.',
      facts: ["Low, high, band, notch", "1st-order: 20 dB/decade", "1M + 0.33 uF gives 0.48 Hz", "EEG band about 0.5 to 40 Hz", "Anti-alias before ADC", "Prevent mains hum first"]
    },
    {
      id: 'op-amps', title: 'Op-Amps: The Gain Machines', tags: ['elec'],
      chain: ["Two inputs, one output", "Huge open-loop gain", "Feedback tames it", "Inputs match: V+ = V-", "Gain set by resistors"],
      blurb: 'Okay, so an op-amp is a chip with one obsession: make its two inputs agree, no matter what. Add a couple of resistors and that obsession turns into any gain you want.',
      detail: `An <strong>operational amplifier</strong> (op-amp) has two inputs (+ and -) and one output. On its own it multiplies the difference between the inputs by a gigantic number (often over 100,000). Alone it is a drama queen, way too extreme to be useful. Give it <strong>negative feedback</strong> (part of the output wired back to the input to calm it down) and it becomes brilliant.

The two golden rules (ideal op-amp with negative feedback). Learn these and you can solve almost anything:
1. The inputs draw <strong>no current</strong> (very high input impedance). They listen, they never touch.
2. The output moves until <strong>V+ = V-</strong>. It keeps adjusting until both inputs agree.

Two common setups:
• <strong>Non-inverting</strong>: gain = <strong>1 + Rf / Rg</strong>. Rf = 99 kOhm, Rg = 1 kOhm: gain 100.
• <strong>Inverting</strong>: gain = <strong>-Rf / Rin</strong>. Flips the sign, the contrarian of the family.

Real-world limits (the tea nobody puts on the poster):
• <strong>Gain-bandwidth product</strong>: gain x bandwidth is about constant. A 1 MHz GBW chip at gain 100 only works up to about 10 kHz. You cannot have it all.
• Input noise and offset voltage. For EEG you want <strong>low noise</strong> (nanovolts per root hertz) and low offset.
• Power: single supply (like 3.3 V) or dual (plus/minus). Wearables use single supply.

EEG signal about 50 uV x gain 1000 = 50 mV. The next stage (ADC) wants volts. That is exactly why amplification comes before conversion.`,
      memory: 'Op-amp = a boss who keeps shouting adjustments until both inputs agree. The resistors tell the boss how much of his own output to listen to.',
      examTip: 'The two rules (no input current, V+ = V-) solve almost every op-amp problem. Memorize those and ignore the transistor-level gossip.',
      facts: ["Non-inverting gain = 1 + Rf/Rg", "Inverting gain = -Rf/Rin", "Inputs: V+ = V- with feedback", "Gain x bandwidth about constant", "EEG needs low noise", "Wearables: single supply"]
    },
    {
      id: 'instrumentation-amp', title: 'The Instrumentation Amplifier', tags: ['elec', 'eeg'],
      chain: ["Brain signal is a tiny difference", "Both electrodes carry big hum", "In-amp amplifies only the difference", "One resistor sets gain", "High CMRR rejects the rest"],
      blurb: 'Okay, so this is the hero of every EEG front end. It only cares where two electrodes disagree, and it completely ignores the gossip they both already heard.',
      detail: `Here is the problem. Your scalp picks up a ton of 50 or 60 Hz hum and other junk, and it shows up on BOTH electrodes at the same time. That shared junk is called <strong>common-mode</strong>. The brain signal is the tiny DIFFERENCE between the two, called <strong>differential-mode</strong>. The tea is in the disagreement.

A plain op-amp difference stage is bad at this. So meet the <strong>instrumentation amplifier (in-amp)</strong>: three op-amps working as a team, with high input impedance on both inputs and very good matching.

Gain is set by <strong>one external resistor</strong> (R_G). For the classic INA128: <strong>G = 1 + 50 kOhm / R_G</strong>.
• R_G = 50 Ohm: G = 1,001.

The star spec is <strong>CMRR</strong> (common-mode rejection ratio): how much better it amplifies the difference than the shared signal. Good in-amps hit <strong>100 dB or more</strong> (a factor of 100,000).

Example: 1 V of common-mode hum with CMRR 100 dB shows up at the output as if only 10 uV of real signal were there. Plot twist: that is the same size as your EEG! So more CMRR is better, and electrode matching matters a lot, because mismatched electrodes turn common-mode hum into fake differential signal. Sneaky.

Chip choices: <strong>INA128</strong>, <strong>AD620</strong> (classic analog in-amps), or an all-in-one EEG chip like the <strong>ADS1299</strong> (8 channels with in-amp, ADC and bias drive in a single chip).`,
      memory: 'In-amp = noise-cancelling headphones for electrodes. It only plays the part where the two sides disagree and mutes the rest.',
      examTip: 'CMRR only works if both inputs hear the same hum. Different electrode impedances break the match and the hum sneaks back in. Match your electrodes.',
      facts: ["3 op-amps inside", "INA128: G = 1 + 50k/RG", "CMRR 100 dB = 100,000 x", "Amplifies difference only", "ADS1299 is an 8-channel EEG chip", "Matching electrodes matters"]
    },
    {
      id: 'common-mode-drl', title: 'Mains Hum and the Driven Right Leg', tags: ['elec', 'eeg'],
      chain: ["Your body is an antenna", "50 or 60 Hz couples in", "Hum rides on every electrode", "DRL senses the hum", "Feeds back an opposite signal"],
      blurb: 'Okay, so you are a walking antenna for the wall outlet, and it will not stop talking. The DRL circuit is the trick that shouts the exact opposite back, so the hum cannot drown your brain.',
      detail: `Plot twist: your body picks up mains hum from nearby wires by capacitive coupling (invisible electric fields reaching across the air). The result: your whole body floats at tens of millivolts or more of 50 or 60 Hz, which is hundreds of times larger than the EEG. You are basically a gossip magnet.

Fixes, in order of importance:
1. <strong>Battery power</strong>: no direct mains connection. Also a safety must.
2. <strong>Shielded cables</strong> and short leads.
3. <strong>Matched, low-impedance electrodes</strong>.
4. A <strong>Driven Right Leg (DRL)</strong> circuit.

How DRL works, the juicy version: it takes the average of the common-mode voltage from your inputs, <strong>inverts</strong> it (flips it upside down), amplifies it, and feeds it back to the body through a reference electrode (traditionally the right leg, nowadays usually an earlobe or mastoid, the bone behind the ear). It is negative feedback applied to YOU. The body's hum gets actively cancelled.

The feedback current is tiny and passes through a large resistor for safety. The ADS1299 has this built in (called the "bias" output).

An analogy: noise-cancelling headphones listen to the outside, then play the opposite. DRL listens to your body's hum and "plays" the opposite right back.

Check your result: look at the spectrum. A sharp 50 or 60 Hz spike taller than the alpha peak says your DRL, contact or shielding needs work.`,
      memory: 'DRL = a bouncer who listens to the crowd noise and shouts the exact opposite to cancel it. Body hum goes in, anti-hum comes out.',
      examTip: 'The DRL electrode is NOT a ground. It actively drives the body. It needs a reliable contact, and the current is limited to microamps by design.',
      tryTip: 'Record with the device plugged into a laptop on mains charger, then on battery only. Compare the 50 or 60 Hz peak in the spectrum. The difference is usually dramatic, the wall outlet really does gossip loudly.',
      facts: ["Mains 50 or 60 Hz", "Battery power is the first fix", "DRL inverts and feeds back the hum", "Current limited to microamps", "ADS1299 has bias drive", "Shield and keep leads short"]
    },
    {
      id: 'noise-snr', title: 'Noise and Signal-to-Noise Ratio', tags: ['elec', 'dsp'],
      chain: ["Every resistor makes noise", "Thermal noise scales with sqrt(R x B)", "Amplifier adds its own", "SNR = signal / noise", "Averaging beats noise down"],
      blurb: 'Okay, so your brain signal is whispering at a microvolt in a noisy party. The question is never "is there noise" (always yes), it is "how much quieter is my whisper than the crowd".',
      detail: `<strong>Thermal (Johnson) noise</strong>: every resistor makes random voltage, because its electrons never stop jiggling. Nobody sits still.
<strong>V_noise = sqrt(4 x k x T x R x B)</strong>
• k = 1.38 x 10^-23, T in kelvin (about 300 K), R in ohms, B = bandwidth in Hz.
• 10 kOhm over 100 Hz at room temperature: about <strong>0.13 uV rms</strong>.
• Quadruple the resistance or bandwidth, double the noise (it is a square root, so it creeps).

So <strong>high-impedance electrodes add more noise</strong>, and <strong>wider bandwidth adds more noise</strong>. Do not record wider than you need. Do not invite the whole town to the party.

<strong>Signal-to-noise ratio (SNR)</strong> is how loud your whisper is versus the crowd:
• SNR (dB) = 20 x log10(V_signal / V_noise).
• Signal 10 uV, noise 1 uV: 20 dB.

A decent EEG amplifier has input noise of about <strong>1 uV peak-to-peak</strong> (or less than 0.5 uV rms) in the 0.5 to 100 Hz band.

How to beat the noise:
• Lower bandwidth to what you need.
• <strong>Average</strong>: averaging N repeated trials improves SNR by sqrt(N). 100 trials = 10x. Repeat the whisper enough times and the random crowd noise cancels itself out.
• Good electrodes, shielding, and a clean power supply.`,
      memory: 'Noise = the hiss of a quiet room. A louder room (higher R, wider B) means more hiss. Your signal is a whisper, so keep the room quiet.',
      examTip: 'Always compute your noise floor first. If the amplifier noise is 1 uV and your signal is 5 uV, you will struggle even with perfect software. No code can fix a gossip you never heard.',
      tryTip: 'Short the amplifier inputs together (or tie them to ground through the same resistors). Record 30 s. The standard deviation of that trace is your noise floor in uV. That is the amp gossiping to itself.',
      facts: ["V = sqrt(4 k T R B)", "10k over 100 Hz about 0.13 uV", "SNR dB = 20 log(Vs/Vn)", "Averaging gains sqrt(N)", "Good amp: under about 1 uV p-p", "Narrow the bandwidth"]
    },
    {
      id: 'adc-resolution', title: 'The ADC: Turning Volts into Numbers', tags: ['elec', 'dsp'],
      chain: ["Analog voltage goes in", "ADC slices the range into 2^N steps", "Each step = 1 LSB", "LSB = range / 2^N", "More bits = finer steps"],
      blurb: 'Okay, so the ADC is the translator between the analog world and your computer. Its resolution decides the smallest wiggle it can even notice, and a cheap one is basically deaf.',
      detail: `An <strong>analog-to-digital converter (ADC)</strong> measures a voltage and reports it as a number. It is the translator who turns voltage gossip into a language your computer speaks.

An N-bit ADC splits its voltage range into <strong>2^N steps</strong>:
• 10-bit: 1,024 steps. 12-bit: 4,096. 16-bit: 65,536. 24-bit: about 16.8 million.

The smallest change it can see (<strong>LSB</strong>, least significant bit, aka one step on the staircase) = full-scale range / 2^N.

Example 1: a 10-bit microcontroller ADC with 3.3 V range: LSB = 3.3 / 1024 = <strong>3.2 mV</strong>. Your 50 uV EEG is 60 times smaller than one step. Invisible! It literally cannot hear you.

Example 2: the <strong>ADS1299</strong> (24-bit). Range = +/- Vref / gain. With Vref = 4.5 V and gain = 24: range = 2 x 4.5 / 24 = 0.375 V. LSB = 0.375 / 2^24 = about <strong>0.022 uV</strong>. Now the ADC is far finer than the noise. It hears everything, even the boring bits.

Two lessons:
• A plain Arduino ADC cannot read EEG without a big amplifier first.
• Past a point, more bits do not help, because noise dominates. Plot twist: a 24-bit ADC does not mean 24 clean bits (real effective resolution is lower).

Typical EEG sampling rate: <strong>250 samples per second (SPS)</strong>, sometimes 500 or 1000.`,
      memory: 'ADC = a ruler. A coarse ruler (10-bit) cannot see a hair. A fine ruler (24-bit) can, but if the table is shaking (noise), it does not matter.',
      examTip: 'Check LSB against your signal. If one step is bigger than the smallest signal you care about, add gain before the ADC, or pick a better ADC.',
      facts: ["Steps = 2^N", "LSB = range / 2^N", "10-bit at 3.3 V: 3.2 mV/step", "ADS1299: about 0.022 uV/LSB at gain 24", "EEG sampled about 250 SPS", "Real bits are fewer than nominal"]
    },
    {
      id: 'battery-safety', title: 'Battery Power and Body Safety', tags: ['elec', 'build'],
      chain: ["Electrodes touch skin", "Mains can hurt or kill", "Run on a battery only", "Limit current to microamps", "Never skip this"],
      blurb: 'Okay, so this is the least fun and most important gossip in the whole course. Anything that touches your body must never, ever be connected to the wall. No exceptions, no "just this once".',
      detail: `<strong>The non-negotiable rule</strong>: a device that touches your skin must run on <strong>batteries</strong>. Do not power it from a wall adapter, and do not leave it connected to a mains-powered laptop through USB while worn, unless it is properly <strong>isolated</strong> (electrically separated so a fault cannot reach you).

Why this is not drama, it is real:
• A fault in a mains-connected device can put a dangerous current through the electrodes, and through your head and chest.
• Medical devices follow standards (the IEC 60601 family) that limit patient leakage current to the order of <strong>microamps</strong> for parts that touch the body, along with isolation barriers.

Safe design habits:
• Battery supply, such as a small <strong>LiPo (3.7 V)</strong> cell, with a protection circuit.
• Wireless link (Bluetooth or Wi-Fi) between the device and the computer, so there is no cable running from your head to mains equipment.
• If you MUST use USB while wearing it, use a <strong>USB isolator</strong> rated for it.
• Limit current from any electrode driver through a large series resistor.
• Never use electrodes near the heart or across the chest. Stay on the head.
• No use on people with implants (pacemakers, etc.) or epilepsy without professional guidance.

The disclaimer, straight up: this is educational DIY, not a medical device. It is not for diagnosing or treating anything.`,
      memory: 'Skin + wall power = no. Skin + battery = yes. Burn this into your brain. It is the one part of the course where being wrong can actually hurt someone.',
      examTip: 'The safe design is "boring" on purpose: battery, wireless, current-limited. Any shortcut that adds a wire to the wall is a bad idea, full stop.',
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
      blurb: 'Okay, so sample too slowly and a fast signal shows up wearing a fake mustache, pretending to be a slow one. Nyquist is the bouncer who keeps the disguises out.',
      detail: `Okay, so here is the tea: your ADC (the chip that turns voltage into numbers) is not watching the signal live. It takes snapshots, <strong>fs</strong> times per second. Like a paparazzo who only shows up on a schedule.

<strong>Nyquist theorem</strong>: to catch a frequency, you must snap photos at more than <strong>twice</strong> that frequency. Miss that and you are blind to the drama.
• Sample at 250 Hz: you can faithfully see up to <strong>125 Hz</strong> (the Nyquist frequency, half of fs).
• The EEG gossip we care about lives up to about 40 Hz, so 250 Hz is plenty comfortable.

Plot twist, <strong>aliasing</strong>: a frequency above fs/2 gets folded back and shows up as a lower, totally fake one. An imposter.
• Example: sample at 100 Hz, input a 60 Hz hum. The folded-back frequency is |100 - 60| = <strong>40 Hz</strong>. A fake 40 Hz signal sitting in your "gamma" band, acting like it belongs there!

The cure: an <strong>anti-aliasing low-pass filter</strong> BEFORE sampling. Once the imposter is in, you cannot un-alias. The mustache is glued on.

What people actually pick:
• 250 SPS (samples per second): standard for hobby EEG.
• 500 to 1000 SPS: if you care about fast events or EMG (muscle noise, the loud neighbor).
• More samples = more data, more power, more bandwidth. Pick what you need, not what sounds fancy.

Easy memory: if you want to see 40 Hz, sample at least at 100 Hz. In practice 4 to 5 times higher is better, because real filters are not brick walls, they are more like bouncers who sort of wave people through.`,
      memory: 'Aliasing is the wagon-wheel effect in movies. A fast wheel looks like it is spinning slowly backwards because the camera frame rate is too low to keep up with the gossip.',
      examTip: 'Filter first, then sample. Aliasing cannot be fixed afterward, because the fake frequency looks exactly like a real one. No lineup will ever expose the imposter.',
      facts: ["Nyquist: fs > 2 x fmax", "250 Hz sampling sees up to 125 Hz", "Alias = |fs - f|", "Anti-alias filter before ADC", "Hobby EEG: 250 SPS", "Aliased 60 Hz at 100 Hz sampling shows as 40 Hz"]
    },
    {
      id: 'time-vs-frequency', title: 'Time vs Frequency (Fourier)', tags: ['dsp'],
      chain: ["Signal wiggles over time", "Any wiggle = sum of sine waves", "Fourier finds the ingredients", "Spectrum shows power per Hz", "Bands become visible"],
      blurb: 'Okay, so any messy signal is secretly a mix of pure tones. Fourier is the ear that hears the whole chord instead of one blurry noise.',
      detail: `Okay, so Jean-Baptiste Fourier dropped a bombshell in the 1800s: any signal can be built by adding sine waves of different frequencies, heights and shifts. Everything is a remix.

Two views of the SAME data, same story told two ways:
• <strong>Time domain</strong>: voltage vs time. The raw squiggle, the chaotic group chat.
• <strong>Frequency domain</strong>: how much of each frequency is in it. A <strong>spectrum</strong>, basically the guest list with headcounts.

In EEG:
• A raw trace of alpha plus noise looks like mush. Nobody can read that.
• In the spectrum you see a clear bump at 10 Hz. Suddenly the gossip makes sense.

Notation you will see (jargon, defined once):
• <strong>Amplitude</strong>: size in uV (microvolts).
• <strong>Power</strong>: amplitude squared (uV^2). Loud gets extra loud.
• <strong>Power spectral density (PSD)</strong>: power per Hz (uV^2/Hz).
• Often shown on a <strong>log scale</strong>, because EEG power falls off with frequency, roughly like <strong>1/f</strong> (more power at low frequencies, less at high). The "alpha bump" sits above that falling line, like a celebrity standing on a hill.

Trade-off, and it is a nasty one: the longer the window, the finer the frequency detail, but the worse the time detail. You cannot have both. Nobody gets everything.`,
      memory: 'Fourier is unmixing a smoothie into its fruits. You get the ingredient list and how much of each went in.',
      examTip: 'EEG power falls roughly as 1/f. An alpha peak is a bump on top of that slope, so always look at the peak above the curve, not just the raw height. Height alone is gossip, the bump is the truth.',
      facts: ["Any signal = sum of sines", "Time domain vs frequency domain", "Power = amplitude squared", "PSD = uV^2/Hz", "EEG roughly 1/f", "Long windows = fine frequency detail"]
    },
    {
      id: 'fft-psd', title: 'FFT, Resolution and Welch', tags: ['dsp'],
      chain: ["FFT = fast Fourier transform", "N samples in", "N/2 frequency bins out", "Resolution = fs / N", "Welch averages for smoothness"],
      blurb: 'The FFT is the algorithm that hands you the spectrum, fast. The window length decides how sharp the picture is.',
      detail: `Okay, so the <strong>FFT</strong> (fast Fourier transform) is the speedy shortcut for computing the Fourier transform of N samples. Same answer, way less waiting.

Key numbers, the receipts:
• Frequency resolution: <strong>df = fs / N</strong> = 1 / (window length in seconds).
• Example: fs = 250 Hz, N = 500 samples (2 seconds): df = <strong>0.5 Hz</strong>.
• Highest frequency: fs/2 (Nyquist, our old friend).

Want to tell 9 Hz from 11 Hz? You need resolution better than 2 Hz, so a window of at least 0.5 s. To tell 10.0 from 10.5 Hz you need 2 s. Close rivals need a longer look.

Plot twist, <strong>Welch's method</strong>: a single FFT is noisy, like one witness with a shaky memory. Welch splits the data into overlapping chunks, takes the FFT of each, and <strong>averages</strong> them. Interview many witnesses, get a smoother, more trustworthy spectrum. Standard in libraries (scipy.signal.welch).

<strong>Band power</strong>: add up the PSD inside a band (e.g. 8 to 12 Hz for alpha). This one number is the workhorse feature of many BCIs. Remember it, it comes back.

Real-time trade: a 2-second window gives fine resolution but a 2-second delay (old news). A 0.5-second window responds quickly but is blurry. Choose by application.`,
      memory: 'Window length is shutter time. Long exposure: sharp frequencies but old news. Short exposure: fresh news but blurry.',
      examTip: 'Resolution is 1 / window length in seconds. Nothing else changes it. Padding zeros only interpolates, it does not add real detail, it is just makeup.',
      tryTip: 'Generate a 10 Hz sine plus noise in Python, compute Welch with window lengths 0.5 s and 4 s, and compare how sharp the peak is. Seeing it once makes it stick.',
      facts: ["df = fs / N", "250 Hz, 500 samples: 0.5 Hz", "Max frequency = fs/2", "Welch = averaged FFTs", "Band power = sum of PSD", "Long window = slower response"]
    },
    {
      id: 'spectrogram', title: 'Spectrograms: Frequency Over Time', tags: ['dsp'],
      chain: ["Slide a window along the signal", "FFT in each window", "Stack the spectra", "Color shows power", "See rhythms come and go"],
      blurb: 'A spectrogram is a movie of the spectrum. It shows when alpha shows up, when it ghosts you, and when a blink slams through the door.',
      detail: `Okay, so a single spectrum averages over the whole recording. But brain rhythms come and go in seconds, they are not a one-note personality. A <strong>spectrogram</strong> fixes this:
1. Slide a short window (for example 1 to 2 s) along the recording, moving 0.1 to 0.5 s each step.
2. Take the (windowed) FFT or PSD of each chunk.
3. Stack the results: <strong>time on the x-axis, frequency on the y-axis, color = power</strong>.

What you will spot instantly, the juicy part:
• <strong>Alpha</strong> as a bright horizontal band near 10 Hz that switches on when you close your eyes.
• <strong>Blinks</strong> as vertical stripes at low frequencies. Dramatic entrances.
• <strong>Jaw clenches</strong> as vertical bright smears across high frequencies. Very loud, very rude.
• <strong>Mains hum</strong> as a thin steady line at 50 or 60 Hz. The one who never stops talking.

The trade-off again (it follows you everywhere): a longer window gives sharper frequency but blurrier time. Pick the window that matches the rhythm you are after (alpha changes in about a second, so 1 to 2 s works).

Tools: scipy.signal.spectrogram, MNE's time-frequency functions, or plain Matplotlib specgram.

Debugging tip: before building any classifier, plot the spectrogram of a recording with markers. If you cannot see the effect by eye, the classifier will struggle too. It is not a magician.`,
      memory: 'A spectrogram is sheet music for your brain. Time runs left to right, pitch runs up and down, and brighter means louder.',
      examTip: 'When something goes wrong in a BCI, look at the spectrogram first. Stripes mean artifacts, steady lines mean interference, patches mean real rhythms. Read the room before blaming the algorithm.',
      tryTip: 'Record 60 s alternating 10 s eyes open and closed. Plot a 1 to 40 Hz spectrogram. You should see the alpha band flash on and off in time with your eyes.',
      facts: ["Sliding-window FFT", "x = time, y = frequency, color = power", "Alpha = band near 10 Hz", "Blinks = vertical stripes", "Mains = thin horizontal line", "Window trades time vs frequency detail"]
    },
    {
      id: 'windowing-leakage', title: 'Windowing and Spectral Leakage', tags: ['dsp'],
      chain: ["FFT assumes the data repeats", "Chopped sine has jumps at edges", "Jumps smear energy sideways", "Window tapers the edges", "Leakage shrinks"],
      blurb: 'Cutting out a chunk of signal creates fake edges and the spectrum gets smeared. A window function softens the cut so the gossip does not leak.',
      detail: `Okay, so the FFT pretends your chunk repeats forever. If the chunk does not end where it started, there is an abrupt jump at the seam. That jump contains ALL frequencies, and energy from your real peak <strong>leaks</strong> into the neighbors. Spectral gossip, literally.

The fix: multiply the chunk by a <strong>window function</strong> that fades to zero at the edges.
• <strong>Rectangular</strong> (no window): narrowest peak but the most leakage. All mouth, no filter.
• <strong>Hann</strong>: the standard all-rounder for EEG. Good leakage control.
• <strong>Hamming</strong>: similar, slightly different trade.

Welch's method uses Hann by default in common libraries, so you usually get this for free. Lucky you.

Why you care:
• A strong 50 or 60 Hz hum leaks into nearby bins and can pollute the gamma or beta band measurements.
• A strong alpha peak can leak and fake power in theta or beta if you do not window.

Rule: always apply a window before taking an FFT of a short chunk.`,
      memory: 'A window is a dimmer on the stage lights. Instead of snapping lights on and off (loud flash), fade in and fade out so the audience (the spectrum) does not get a jolt.',
      examTip: 'Leakage is the reason for "my 10 Hz peak looks wide and has weird skirts". Use Hann, and use windows that fit several full cycles of the slowest frequency of interest.',
      facts: ["FFT assumes repetition", "Edges cause leakage", "Hann is the default choice", "Rectangular = most leakage", "Window before FFT", "Mains hum leaks into bands"]
    },
    {
      id: 'digital-filters', title: 'Digital Filters: FIR, IIR, Butterworth', tags: ['dsp'],
      chain: ["Pick a band to keep", "FIR: stable, linear phase", "IIR: efficient, can ring", "Butterworth: smooth passband", "Zero-phase vs real-time delay"],
      blurb: 'Software filters clean up what hardware could not. The big choice: look-ahead filtering for offline, causal filtering for live. Spoiler, live is harder.',
      detail: `Okay, so a <strong>digital filter</strong> is just a recipe that mixes the current sample with past samples. A bit of now, a bit of yesterday's gossip.

Two families, two personalities:
• <strong>FIR</strong> (finite impulse response): uses only inputs. Always stable, the reliable friend. Can have <strong>linear phase</strong> (no distortion of timing). Needs many taps (it is long and slow).
• <strong>IIR</strong> (infinite impulse response): uses past outputs too. Much shorter for the same sharpness, but can be unstable and distorts phase. The fast one who sometimes spirals.

Common IIR design: <strong>Butterworth</strong>: maximally flat passband, gentle roll-off. Order 4 is a typical choice for EEG band-pass (for example 1 to 40 Hz).

The phase problem, the real tea:
• <strong>Offline</strong>: filter forward then backward (<strong>filtfilt</strong>, zero-phase). No delay, but it needs the future data, so it cannot run live. Reading the ending before the show airs.
• <strong>Real-time</strong>: only <strong>causal</strong> filtering is possible (past only). It adds delay and phase distortion. Higher order and sharper edges mean more delay.

Typical EEG chain:
1. High-pass at 0.5 or 1 Hz (remove drift).
2. Notch at 50 or 60 Hz (only if needed).
3. Low-pass at 40 Hz or so.

Common gotcha: filtering a small epoch causes edge artifacts (ringing at the start). Filter the long continuous recording, THEN cut epochs.`,
      memory: 'FIR is safe and slow, like a careful driver. IIR is fast and efficient, but can spin out. filtfilt is watching the replay, which the live game never gets.',
      examTip: 'If a paper used zero-phase filtering and your BCI runs live, your results will be worse than theirs. Filtering matters for deployment, not only for analysis. The paper got to see the future, you do not.',
      facts: ["FIR always stable", "IIR needs fewer taps", "Butterworth = flat passband", "Order 4 common", "filtfilt = zero phase, offline only", "Filter before cutting epochs"]
    },
    {
      id: 'artifact-removal', title: 'Artifact Removal: Reject, Regress, ICA', tags: ['dsp', 'eeg'],
      chain: ["Spot the bad stretch", "Reject epochs above the limit", "Regress out the eye channel", "ICA splits mixed sources", "Drop the blink component"],
      blurb: 'Three levels of cleanup, from tossing the bad piece out to unmixing the brain from the blink. Escalating drama.',
      detail: `<strong>Level 1: Reject.</strong> The easiest. Throw out any short window where the signal exceeds a threshold (commonly about <strong>100 uV peak-to-peak</strong> for scalp EEG), or is flat (disconnected). Simple and safe. Costs data. Cancel culture for bad epochs.

<strong>Level 2: Regress.</strong> If you have an eye channel (EOG) or just the forehead channels (Fp1/Fp2), estimate how much blink leaks into each other channel and subtract it. Works if you have a clean reference for the artifact, a snitch who saw the blink happen.

<strong>Level 3: ICA</strong> (independent component analysis). With several channels, ICA separates the recording into independent sources. One component looks like a blink (strong at the front, big slow spikes), one like heartbeat, one like alpha. Remove the artifact component, rebuild the data. Needs at least a handful of channels (8 or more is better) and a few minutes of data.

For real-time BCIs:
• Reject is easy and fast.
• Regression is cheap and works live.
• ICA is heavier, but can be pre-trained and applied online.

Honest advice: don't over-clean. Aggressive correction can remove real brain signal, and then you scrubbed away the whole story. And always keep a note of how much data you removed.`,
      memory: 'Reject is throwing out the spoiled apple. Regress is cutting out the bruise. ICA is unmixing the juice into apple and orange so you can drop only the orange.',
      examTip: 'Cleaning cannot invent signal that was never recorded. A bad recording stays bad. Time spent on electrode contact beats time spent on algorithms.',
      facts: ["Reject above about 100 uV p-p", "Flat channel = disconnected", "Regression needs an artifact reference", "ICA needs several channels", "Blink components are frontal", "Do not over-clean"]
    },
    {
      id: 'spatial-filters', title: 'Spatial Filters: CAR, Laplacian, CSP', tags: ['dsp', 'bci'],
      chain: ["Each channel is a mix", "Subtract the shared part", "CAR: minus the average", "Laplacian: minus the neighbors", "CSP: learn the best mix"],
      blurb: 'EEG channels smear into each other through the skull, like rumors in a small town. Spatial filters sharpen the picture by combining channels on purpose.',
      detail: `Okay, so each scalp electrode records a blur of many sources. The skull is a terrible gossip, it mumbles everything together. Spatial filters combine channels to focus on what you actually want.

• <strong>Reference choice</strong>: the signal is always "electrode minus reference". A bad reference (like a noisy earlobe) adds its noise to every channel. One liar poisons the whole group.
• <strong>Common Average Reference (CAR)</strong>: subtract the average of ALL channels from each one. Removes shared noise (like a global drift). Needs many channels to work well.
• <strong>Laplacian</strong>: subtract the average of the nearest neighbors. Sharpens local activity. For example, C3 minus the average of its 4 neighbors. Good for motor imagery.
• <strong>CSP (common spatial patterns)</strong>: a learned filter. For two classes (left vs right hand), it finds channel combinations that make the variance (band power) as different as possible between the classes. A classic for <strong>motor imagery BCI</strong>.

For a 2 to 8 channel hobby device:
• Use a clean, simple reference (mastoid or earlobe).
• Bipolar pairs (like C3 minus Cz) are cheap and effective.
• CSP needs more channels (8 or more) and training data to pay off.

Reminder: spatial filters make the data more specific, but also less intuitive. Always sanity check against a plain channel.`,
      memory: 'CAR is subtracting what everyone in the room is saying. Laplacian is subtracting what your neighbors are saying. CSP is hiring a coach to find the best mixes.',
      examTip: 'CAR with only 2 to 4 channels can inject noise from each channel into all the others. It needs enough channels (roughly 16 or more) to behave well.',
      facts: ["CAR subtracts the average", "Laplacian subtracts neighbors", "CSP learns a filter from labeled data", "Good for motor imagery", "Bipolar pairs are cheap", "CSP wants 8+ channels"]
    },
    {
      id: 'epoching-averaging', title: 'Epochs and Averaging', tags: ['dsp', 'bci'],
      chain: ["Mark each event in time", "Cut a window around it", "Line the windows up", "Average them", "Noise shrinks, signal stays"],
      blurb: 'One trial is too noisy to see anything. Average a hundred and the brain\'s response pops out of the fuzz like a star from the crowd.',
      detail: `Okay, so many BCIs react to <strong>events</strong>: a letter flashes, a cue appears, a button is pressed. Something happens, the brain gasps.

<strong>Epoching</strong>: cut a window of data around each event. For example, -200 ms to +800 ms relative to the stimulus.
• The pre-stimulus part is the <strong>baseline</strong>. Subtract its average from the whole epoch so every trial starts at zero. Fair start for everyone.

<strong>Averaging</strong>: stack the epochs and average across trials.
• The brain response that is locked in time to the stimulus is the same each time, so it stays. It is consistent, like a good alibi.
• Random noise has no fixed timing, so it cancels. Everyone's stories disagree and fade out.
• SNR (signal-to-noise ratio) improves by <strong>sqrt(N)</strong>. 4 trials = 2x better. <strong>100 trials = 10x</strong>. 400 trials = 20x.

The result is an <strong>ERP</strong> (event-related potential). A single ERP component might be 5 to 10 uV on top of 20 to 50 uV of background EEG. It only appears after averaging. Single trials? Hopeless.

Requirements:
• <strong>Accurate event timestamps</strong> (jitter of 10 ms smears the average).
• Many repetitions (tens to hundreds).
• Short, clean epochs.

Price: averaging costs time. Ten flashes per letter means your speller needs ten rounds. Patience is the tax.`,
      memory: 'Averaging is taking 100 blurry photos with a shaky hand, aligning them, and finding the sharp picture underneath.',
      examTip: 'Timing is everything. If your stimulus marker is 50 ms late, the "average" is a smear. Hardware-timed triggers beat software-timed ones.',
      facts: ["Epoch = window around an event", "Baseline subtraction", "SNR improves by sqrt(N)", "100 trials = 10x", "ERP = averaged response", "Event timing must be accurate"]
    },
    {
      id: 'band-power-features', title: 'Features: Band Power and ERD', tags: ['dsp', 'bci'],
      chain: ["Pick a band", "Compute its power in a window", "Take the log", "Compare to baseline", "Feed it to the classifier"],
      blurb: 'A feature is a number that carries the answer. For many BCIs, the whole answer is just "how much power is in this band, right now".',
      detail: `Okay, so a <strong>feature</strong> is a number you compute from the raw signal that makes classification easier. It is the juicy summary of a very long rant.

The workhorse: <strong>band power</strong>.
1. Take a short window (0.5 to 2 s).
2. Band-pass or take the PSD.
3. Sum the power in the band (e.g. 8 to 13 Hz for mu).
4. Take the <strong>log</strong>. Band power is skewed (a few huge values bully the rest), and log makes it behave nicely (closer to a bell curve), which helps classifiers.

Examples:
• <strong>Alpha power at O1</strong>: eyes open vs closed.
• <strong>Mu and beta power at C3 and C4</strong>: left vs right imagery.

Relative measures:
• <strong>ERD%</strong> = (A - R) / R x 100 (task vs rest).
• <strong>Band ratio</strong>, like theta / beta, sometimes used for attention research (evidence is mixed, so take it with salt).
• <strong>Lateralization index</strong> = (C4 - C3) / (C4 + C3) for hand imagery.

For a hobby BCI, two or three well-chosen band-power features beat a hundred fancy ones. Fewer features means less overfitting and easier debugging.

Also remember <strong>individual differences</strong>: one person's alpha peak is at 9.5 Hz, another's at 11. Use the person's own peak, not the textbook band. Everyone gossips at their own pitch.`,
      memory: 'Features are the questions you ask the signal. "How much mu?" "How much alpha?" The classifier is just the judge reading your answers.',
      examTip: 'Take the log of band power before classification. It nearly always helps and costs one line of code.',
      tryTip: 'Compute log alpha power at O1 for 2-second windows over a 60 s recording where you alternate eyes open and closed every 10 s. Plot it. You just built a 1-bit BCI.',
      facts: ["Feature = a number from the signal", "Band power is the workhorse", "Use log band power", "ERD% = (A-R)/R x 100", "Individual alpha peak varies (about 8 to 13 Hz)", "Fewer good features beat many"]
    },
    {
      id: 'classification', title: 'Classification: LDA, SVM and Honest Testing', tags: ['dsp', 'bci'],
      chain: ["Collect labeled trials", "Extract features", "Train LDA or SVM", "Test on unseen data", "Compare to chance"],
      blurb: 'The judge that turns features into a decision. And the part where almost everyone fools themselves unless they test honestly.',
      detail: `Okay, so a <strong>classifier</strong> maps features to a label: left or right, attend or not, letter A or B. It is the judge reading the evidence.

Popular choices:
• <strong>LDA</strong> (linear discriminant analysis): fits a straight boundary between classes. Fast, simple, hard to overfit. The BCI standard, the reliable old judge.
• <strong>SVM</strong> (support vector machine): finds the widest-margin boundary. Can handle curved boundaries with a kernel.
• Neural networks: possible, but hungry for far more data than a hobbyist will collect.

The honest-testing rules, where the real drama lives:
• <strong>Train and test on different data.</strong> Always. A classifier tested on its own training data looks perfect and is worthless.
• Use <strong>cross-validation</strong> (split into folds, rotate).
• Do NOT shuffle trials from the same session randomly if the signal drifts. Test on later data than you trained on.
• Report accuracy against <strong>chance</strong>: for 2 balanced classes chance = 50%. With few trials, even 60% can be luck (with 40 test trials you need roughly 65% or more to beat chance reliably).
• A common practical target: about <strong>70% or better</strong> for a usable binary BCI.

Calibration: expect to record a training session (10 to 20 minutes) each day, because signals drift. Your brain does not hold still for anyone.`,
      memory: 'Training accuracy is how well a student does on the practice test they already saw the answers to. Test accuracy is the real exam.',
      examTip: 'Overfitting is the silent killer. With 100 features and 40 trials you can find "patterns" in pure noise. Keep features few, test honestly.',
      facts: ["LDA is the BCI standard", "SVM uses margins", "Never test on training data", "Cross-validate", "Chance = 50% for 2 classes", "About 70% is usable for binary BCI"]
    },
    {
      id: 'realtime-loop', title: 'The Real-Time Loop and Latency', tags: ['dsp', 'bci'],
      chain: ["Samples stream in", "Buffer fills a window", "Filter and compute features", "Classify and decide", "Feedback closes the loop"],
      blurb: 'A BCI is a conveyor belt. Every stage adds delay, and users feel anything slower than about a quarter of a second.',
      detail: `Okay, so an online BCI is a loop that runs forever, like a group chat that never sleeps:
1. <strong>Acquire</strong>: samples stream from the amplifier (say 250 per second).
2. <strong>Buffer</strong>: collect a window (for example the last 1 s), sliding forward every 100 to 250 ms.
3. <strong>Process</strong>: filter, features, classify.
4. <strong>Act</strong>: move a cursor, light an LED.
5. <strong>Feedback</strong>: the user sees the result, and the brain adapts. Yes, the brain learns the game too.

Latency budget (rough), who is slowing us down:
• Hardware and wireless: 10 to 50 ms.
• Filter delay (causal): 10 to 100 ms.
• Window length: the biggest chunk, often 500 to 1000 ms. The main culprit.
• Compute: usually a few ms.
• Display: 16 ms at 60 Hz.

Total: often <strong>0.5 to 1 second</strong>. Feedback that arrives later than about 250 to 300 ms already feels disconnected. For control tasks, shorter windows and smoother outputs (like a moving average of the classifier output) help.

Handy tool: <strong>Lab Streaming Layer (LSL)</strong>: a free library that timestamps and syncs data streams (EEG plus event markers) across devices. It keeps everyone's clocks telling the same story.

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
      blurb: 'Okay, so here is the whole machine on one page. Five blocks, and plot twist: every problem you will ever debug is hiding in exactly one of them. Your job is to figure out which one is lying to you.',
      detail: `Okay, so every EEG-based BCI is the same gossip chain, passing the secret from block to block until it reaches your laptop:
1. <strong>Electrodes</strong>: the nosy neighbors. They press against your scalp and pick up microvolts of brain chatter.
2. <strong>Analog front end (AFE)</strong>: the translator with a megaphone. In-amp, filter, gain, DRL. Makes the whisper big and clean.
3. <strong>ADC</strong>: the court stenographer. Turns volts into numbers (usually hiding inside the AFE chip, like the ADS1299).
4. <strong>Microcontroller + radio</strong>: the courier. Reads the ADC, packages the data, and sends it wirelessly (Bluetooth LE or Wi-Fi).
5. <strong>Host</strong> (laptop or phone): the editor. Filtering, features, classifier, display and feedback.
6. <strong>Output</strong>: whatever the BCI controls. The part everyone brags about at parties.

The debugging map (the tea on who to blame):
• No signal or flat line: electrodes or reference, or the AFE has no power. Somebody did not show up.
• Huge hum: contact, shielding, DRL. The mains wiring is gossiping louder than your brain.
• Noise even with inputs shorted: the AFE, power supply or layout. It is the amplifier itself, not your head.
• Gaps and glitches: wireless or firmware. The courier is dropping parcels.
• Good signal, bad results: processing or the user. Plot twist, sometimes it is you.

Golden rule: test one block at a time. Start by looking at raw data, THEN add filters, THEN classifiers. Skipping straight to machine learning on unverified data is the most common failure. That is like writing a tell-all book from a rumor you never checked.

Also decide early: <strong>8 channels or 2</strong>? Fewer channels = simpler, cheaper, easier to wear. Many first projects do fine with 2 to 4.`,
      memory: 'Block diagram = a relay race. If the first runner trips (electrodes), it does not matter how fast the last runner (classifier) is. The crowd already saw the faceplant.',
      examTip: 'Always inspect the raw signal first. Most "BCI is not working" dramas are contact or noise issues that no algorithm can fix. Machine learning cannot un-gossip a bad rumor.',
      facts: ["Electrodes, AFE, ADC, MCU, host", "ADS1299 combines AFE and ADC", "BLE or Wi-Fi link", "Test one block at a time", "2 to 4 channels are enough to start", "Raw data first"]
    },
    {
      id: 'choosing-chips', title: 'Choosing the Chips', tags: ['build', 'elec'],
      chain: ["Need low-noise multi-channel AFE", "ADS1299 is the standard", "MCU: ESP32 or nRF52", "Or start with OpenBCI", "Pick by effort and budget"],
      blurb: 'Okay, so you do not need to design an amplifier from scratch. A few proven chips already did the hard part, and they are very happy to take the credit.',
      detail: `<strong>The AFE and ADC</strong> (the ones who actually hear the whispers)
• <strong>ADS1299</strong> (Texas Instruments): the celebrity of EEG chips. Purpose-built for it. 8 channels, 24-bit, programmable gain (1 to 24), built-in bias (DRL) drive, low noise. Used by OpenBCI. Talks over SPI.
• <strong>ADS1298 / ADS1299-4 / -6</strong>: sibling parts with fewer channels or built for ECG. Same family, different drama.
• Discrete route: INA128 or AD620 in-amps plus an ADC. Great for learning, but getting low noise is a fight.

<strong>The microcontroller</strong> (the courier)
• <strong>ESP32</strong>: Wi-Fi and Bluetooth, cheap, plenty of power. The tea: its radio is a loud talker and can inject noise, so keep it far away from the analog section.
• <strong>nRF52</strong> (Nordic): excellent Bluetooth Low Energy and low power. Quiet, polite, great for wearables.
• <strong>Teensy or Arduino</strong>: easy for prototyping over USB (but see the safety rule about USB while worn).

<strong>The ready-made path</strong>
• <strong>OpenBCI</strong> boards (Ganglion with 4 channels, Cyton with 8) are open-source, use the ADS1299 family, and come with software. A great starting point and a reference to compare your own build against.

A sensible path: 1) experiment with a ready board, 2) then design your own PCB around the ADS1299 once you know what you want.

Check current datasheets and prices before ordering parts, they change faster than office gossip.`,
      memory: 'Do not reinvent the wheel. The ADS1299 is the wheel. Spend your creativity on the bike (electrodes, comfort, software).',
      examTip: 'Pick the AFE first, then the MCU. The AFE decides noise performance (the real diva), the MCU only has to read SPI and send bytes.',
      facts: ["ADS1299: 8 ch, 24-bit, gain 1 to 24", "Has bias (DRL) drive", "Interface: SPI", "ESP32 for Wi-Fi and BLE", "nRF52 for low-power BLE", "OpenBCI = ready-made reference"]
    },
    {
      id: 'electrode-placement-diy', title: 'Where to Put Your Electrodes', tags: ['build', 'eeg'],
      chain: ["Forehead is easiest", "Back of head for alpha", "Top of head for motor", "Reference on earlobe or mastoid", "Place, fix, check impedance"],
      blurb: 'Okay, so location, location, location. Where you stick the electrodes decides what your device can do. Pick the spot for the experiment, not the other way round.',
      detail: `Match the neighborhood to the gossip you want:

• <strong>Eyes open / closed, alpha, visual BCI (SSVEP)</strong>: <strong>O1 / O2</strong> (back of the head, the vision district), with <strong>Oz</strong> for SSVEP.
• <strong>Motor imagery</strong>: <strong>C3, Cz, C4</strong> (over the motor strip, across the top of the head).
• <strong>P300</strong>: <strong>Pz</strong>, Cz, Fz, plus O1/O2.
• <strong>Attention or blinks, no hair</strong>: <strong>Fp1 / Fp2</strong> (forehead, easy access, no hair drama).

For a wearable <strong>headband</strong> the options are limited to the forehead and temples (Fp1, Fp2, AF7, AF8, and ears). Plot twist, that is the whole reason many headbands mostly do blink detection and crude "focus" numbers. They only live in the one neighborhood without hair. For visual or motor work you need electrodes on hair-covered areas.

Reference and ground (the quiet bystanders):
• <strong>Reference</strong>: an earlobe (A1/A2) or mastoid (bone behind the ear). Quiet and far from the brain's active parts.
• <strong>Bias/DRL (ground)</strong>: the other earlobe or mastoid.

Practical steps:
1. Clean the skin with alcohol, part the hair.
2. Apply gel (wet) or press the dry spikes.
3. Fix the electrodes so they don't move (headband, cap or elastic).
4. Check impedance or at least the raw trace. Fix the worst electrode first, it is always the one ruining the party.`,
      memory: 'Real estate rule: Back for sight (O), top for action (C), front for focus and blinks (Fp). Ears for the reference, they are the quiet neighbors.',
      examTip: 'A forehead-only headband cannot do motor imagery or SSVEP. Choose the form factor AFTER you choose the BCI paradigm, not before.',
      tryTip: 'Start with 2 channels: O1 and O2 with a mastoid reference. Your first goal: see alpha show up when you close your eyes. That is your first juicy win.',
      facts: ["O1, O2 for alpha and SSVEP", "C3, Cz, C4 for motor imagery", "Pz, Cz for P300", "Fp1, Fp2 for blinks and focus", "Reference: earlobe or mastoid", "Headbands only reach the forehead"]
    },
    {
      id: 'power-design', title: 'Power Design for a Quiet Amplifier', tags: ['build', 'elec'],
      chain: ["LiPo battery 3.7 V", "Regulate to clean rails", "LDOs beat switchers for noise", "Separate analog and digital", "Decouple everything"],
      blurb: 'Okay, so a noisy power supply goes straight into your brain signal. No filter, no mercy. Cheap switching regulators are the usual villain, and they never apologize.',
      detail: `The AFE sees the world through its power supply. Any ripple on the supply can leak into the readings. Dirty power, dirty gossip.

Good practice:
• Source: a single-cell <strong>LiPo</strong> (3.7 V nominal, 4.2 V full) with a protection circuit and a safe charger. Charge it when the device is NOT being worn. Safety first, always.
• <strong>LDO regulators</strong> (low-dropout linear) for the analog parts. They are quiet, unlike many switching regulators that create ripple at hundreds of kHz. Switchers are the loud neighbors with the subwoofer.
• If you need a switcher for efficiency, filter its output and use an LDO after it.
• Give the analog section its own supply (AVDD) and keep it separate from digital (DVDD) and the radio.
• <strong>Decoupling capacitors</strong>: a 0.1 uF ceramic right at each supply pin, plus 1 to 10 uF nearby. Tiny local batteries that calm down sudden demands.
• Keep the radio (ESP32 transmits in bursts up to hundreds of mA) far from the analog front end, and on a separate regulated branch. It is a drama queen with huge current spikes.

The ADS1299 wants AVDD/AVSS of about 5 V (or 3 V in some configurations) and DVDD of 1.8 or 3.3 V. Check the datasheet for the options you plan to use, as combos matter.

Battery life estimate: capacity (mAh) / current (mA) = hours. A 500 mAh LiPo at 50 mA average = about 10 hours.`,
      memory: 'Power supply = the water going into a perfume maker. If the water is dirty, it does not matter how good the formula is. Everyone can smell it.',
      examTip: 'If noise changes when the radio transmits, it is a power or layout problem, not a brain problem. Test with the radio off. Catch the loud talker red-handed.',
      facts: ["LiPo 3.7 V nominal", "LDOs are quieter than switchers", "Separate analog and digital rails", "0.1 uF at each supply pin", "Radio bursts can be hundreds of mA", "Hours = mAh / mA"]
    },
    {
      id: 'pcb-layout', title: 'Layout: Keeping the Hum Out', tags: ['build', 'elec'],
      chain: ["Short input traces", "Solid ground plane", "Analog zone, digital zone", "Guard and shield the inputs", "Twisted, shielded cables"],
      blurb: 'Okay, so on a board with microvolt signals, where you put a wire matters as much as which chip you chose. Placement is everything, just like at a dinner party.',
      detail: `Rules for a low-noise EEG board:
• <strong>Short, symmetric input traces</strong>. The two inputs of each differential pair should be the same length and run side by side, so noise hits both equally and gets rejected. Same rumor reaches both ears, so it cancels out.
• Keep the inputs <strong>far from digital lines</strong>, switching regulators and the radio antenna. Quiet guests, away from the loud ones.
• A solid <strong>ground plane</strong>. Do not cut it up with traces. Keep return paths short.
• <strong>Separate analog and digital sections</strong>, meeting at one point (the star ground, or the chip's single connection). They can talk, but only through one door.
• <strong>Decoupling capacitors</strong> as close as possible to supply pins.
• Place the antenna at the opposite end from the amplifier inputs, and keep copper off beneath it as the antenna datasheet says.

Cables (the long gossip lines, easy to tap):
• Use <strong>shielded cables</strong> to electrodes, with the shield connected at ONE end (usually the board's ground).
• Keep them short, and <strong>twist</strong> pairs together to reduce pickup.
• Active electrodes (a tiny buffer amp at the electrode) cut cable noise a lot, at the cost of complexity.

Mechanical:
• Strain-relieve the electrode connectors. A tugged cable creates huge motion artifacts, and the whole trace screams.
• Enclosure: nonconductive, with no exposed metal, safe against sweat.

Use the layout recommendation in the ADS1299 datasheet and the OpenBCI open designs as a starting point.`,
      memory: 'Layout = seating at a dinner party. Put the quiet guests (analog inputs) far from the loud drunk uncle (switching regulator and radio).',
      examTip: 'A great chip on a bad board performs like a bad chip. Copy a reference layout first, innovate later.',
      facts: ["Short symmetric differential traces", "Solid ground plane", "Separate analog and digital", "Shield grounded at one end", "Twist cable pairs", "Antenna far from inputs"]
    },
    {
      id: 'firmware-streaming', title: 'Firmware and Streaming', tags: ['build', 'dsp'],
      chain: ["MCU reads ADC over SPI", "Packs samples in a packet", "Adds counter and timestamp", "Sends via BLE or Wi-Fi", "Host unpacks and logs"],
      blurb: 'Okay, so the firmware has exactly one job: move numbers from the ADC to the laptop without dropping or reordering any. Basically a courier with a very strict delivery policy.',
      detail: `A typical EEG packet (the envelope the gossip travels in):
• Header byte(s) + <strong>sample counter</strong> (to detect lost packets).
• 8 channels x 3 bytes (24-bit) = 24 bytes of data per sample.
• Optional: accelerometer, marker, footer.

Data rate: 8 channels x 3 bytes x 250 SPS = <strong>6,000 bytes per second</strong> (48 kbps). Bluetooth LE can handle that if you batch several samples per packet. Wi-Fi handles it easily, it barely notices.

Firmware flow:
1. ADS1299 pulls its DRDY pin low when a sample is ready. That is the "ooh, I have news" signal.
2. MCU (interrupt) reads the data over SPI.
3. MCU puts samples in a buffer.
4. Radio sends the buffer in chunks.

Good habits:
• <strong>Counter in every packet</strong>. Missing numbers = dropped data. The receipts never lie.
• Batch samples to fit BLE connection intervals.
• Don't do heavy work inside the interrupt. The courier cannot stop to bake a cake mid-delivery.
• Offer a <strong>test mode</strong>: send a known signal (the ADS1299 can generate internal test signals).

On the host side:
• Python is perfect for a first system: read the stream, push into <strong>LSL</strong> (Lab Streaming Layer), plot with <strong>BrainFlow</strong> or <strong>MNE</strong>, process with NumPy and SciPy.
• Log raw data to a file (CSV or EDF) so any session can be replayed. Keep the tapes.`,
      memory: 'Firmware = a courier. It must never lose a parcel (counter), never reorder them (timestamps), and never get tired (no heavy tasks in the middle of delivery).',
      examTip: 'Always include a sample counter. A glitch that looks like a brain event may just be a lost packet. Plot twist: the brain was innocent.',
      tryTip: 'Run the ADS1299 internal square-wave test signal and check on the host that you see a clean square wave with the right amplitude and frequency. If yes, your whole data path works and the courier is legit.',
      facts: ["24 bits = 3 bytes per channel", "8 ch at 250 SPS = 6,000 B/s", "DRDY signals data ready", "Counter detects dropped packets", "Python + LSL + BrainFlow/MNE", "Log raw data"]
    },
    {
      id: 'testing-validation', title: 'Testing and Validating Your Build', tags: ['build', 'eeg'],
      chain: ["Short inputs: measure noise floor", "Feed a known sine", "Blink and jaw tests", "Eyes-closed alpha test", "Compare with a trusted device"],
      blurb: 'Okay, so how do you know your homemade amplifier is telling the truth and not just making stuff up? A fact-checking checklist, from easy to convincing.',
      detail: `Go from simple to convincing. Never trust a source you have not cross-checked:

<strong>1. Noise floor.</strong> Short all inputs (to the reference). Record 30 to 60 s. The RMS should be at or below about <strong>1 to 2 uV</strong> in the 0.5 to 40 Hz band. If it is much higher, the gossip is coming from your hardware, power or layout, not from any brain.

<strong>2. Known signal.</strong> Feed a sine from a function generator through a big resistor divider (for example 1000:1) to get something like 10 uV at 10 Hz. Check you see 10 uV at 10 Hz. Gain and frequency response confirmed. Doing this on battery power, with no mains connection to the body, of course. Safety first.

<strong>3. Body artifacts.</strong> Blinks (big, slow, forehead), jaw clench (broad noise), head turn. They should look as described in the Artifacts concept. The body is a chronic over-sharer.

<strong>4. Alpha test.</strong> Eyes open vs closed at O1/O2. You should see a clear 8 to 12 Hz increase with eyes closed. That is the headline.

<strong>5. Reference comparison.</strong> If you can, record at the same time with a commercial or OpenBCI device and compare spectra and alpha ratio. Two witnesses beat one.

<strong>6. Repeatability.</strong> Repeat on another day. If results change wildly, find out whether it is the person or the device.

Keep a lab notebook: electrode type, gel, impedance, supply, time of day, sleep, caffeine. Future-you will thank you.`,
      memory: 'Trust, but verify: noise first, known signal second, body third, brain last. Never start with the hardest test.',
      examTip: 'If your device cannot show alpha with eyes closed, do NOT go on to build a classifier. Fix the basics. Every later result depends on them, and a shaky source ruins the whole story.',
      tryTip: 'Make a "1000:1 divider" from 1 MOhm and 1 kOhm resistors and feed a 10 mV sine from a signal generator (or a phone tone generator with an attenuator). You should see about 10 uV out. If you do, the amplifier passed its lie detector test.',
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
      blurb: 'Okay, so a BCI is any system that turns brain signals into commands without touching a single muscle. The tea: there are three flavors, active, reactive and passive, and they have very different personalities.',
      detail: `Okay, so a <strong>brain-computer interface (BCI)</strong> is a system that eavesdrops on your brain, works out what it is saying, and then drives a device. And it always shows you what happened, so you can adjust. That feedback bit is the whole loop.

Here is the cast, known as Zander's taxonomy (a fancy word for "three boxes people sort BCIs into"):
• <strong>Active BCI</strong>: you CONSCIOUSLY change your brain activity to give a command. You are the director. Example: imagine moving your hand to move a cursor.
• <strong>Reactive BCI</strong>: the system pokes you with a stimulus and then reads how your brain reacts. You are the reaction shot. Example: P300 and SSVEP spellers (you attend to a flashing letter and your brain squeals).
• <strong>Passive BCI</strong>: the system just quietly watches your state while you do absolutely nothing on purpose. The creepy-but-useful one. Example: workload, drowsiness, or error detection in a game.

Another way to split the gossip:
• <strong>Non-invasive</strong> (EEG): safe, easy, but the signal is muffled like a party heard through a wall.
• <strong>Invasive</strong> (implants): surgery, but the signal is crystal clear because you are standing in the room.

The honest truth about consumer EEG (nobody puts this on the box):
• Info rates are low, usually a few bits per minute to a few dozen bits per minute.
• It needs calibration, and performance varies a lot from person to person. Some people (a sizeable minority for motor imagery) never reach good accuracy. That is called "BCI illiteracy", which is a rude name, because it is really about the method not working for them, not about them being bad at brains.

Plot twist for your first project: go for <strong>reactive or simple state detection</strong> (alpha, SSVEP). They work for almost everyone and need way less training. Easy wins first, drama later.`,
      memory: 'Active = you steer the car. Reactive = you answer when somebody pokes you. Passive = the system just watches you like a nosy neighbor.',
      examTip: 'Pick the BCI type by how reliable your user is and what hardware you have. SSVEP and alpha work for most people. Motor imagery can take weeks of practice for some, and a few never get there.',
      facts: ["Active, reactive, passive", "Non-invasive vs invasive", "EEG info rates are low", "SSVEP works for most users", "Motor imagery varies by person", "Always includes feedback"]
    },
    {
      id: 'motor-imagery', title: 'Motor Imagery BCI', tags: ['bci', 'eeg'],
      chain: ["Imagine moving a hand", "Mu and beta drop over C3 or C4", "ERD appears on the opposite side", "Classifier compares C3 vs C4", "Cursor goes left or right"],
      blurb: 'Okay, so you move a cursor just by imagining a movement. Super cool, totally trainable, and way slower and fussier than the YouTube demos want you to believe.',
      detail: `The idea, in gossip form: when you IMAGINE moving your hand, your motor cortex lights up almost like you really did it, but your muscles stay on the couch. Same brain, no movement. Sneaky.

Signal recipe:
• Electrodes at <strong>C3, Cz, C4</strong> (the spots sitting right over the motor strip).
• Band: <strong>mu (8 to 13 Hz)</strong> and <strong>beta (13 to 30 Hz)</strong>.
• <strong>Right-hand imagery</strong> causes ERD (event-related desynchronization, which just means "the rhythm goes quiet because that patch of cortex got busy") at <strong>C3</strong> (left side). <strong>Left-hand imagery</strong> does it at <strong>C4</strong>. Plot twist: the brain crosses its wires, so everything is on the opposite side.
• Feature: log band power at C3 and C4 (or CSP). Classify with LDA.

Typical trial: a cue flashes left or right, the user imagines the movement for about 4 seconds, then rests a few seconds. Think, rest, repeat.

Reality check, and brace yourself:
• Accuracy for 2 classes in healthy users is often <strong>70 to 85%</strong> after training. Some people never get past about 60%. Coin flip is 50%, so ouch.
• Training takes sessions over days or weeks. User and decoder learn together (that is plasticity, the brain rewiring itself on the job).
• Imagine the FEELING of the movement (kinesthetic), not watching yourself do it (visual). The tea: feeling beats watching.
• Don't tense your muscles, because EMG (muscle noise) crashes the party and corrupts the result.

Public datasets exist so you can practise without any hardware: <strong>BCI Competition IV 2a</strong> (4 classes, 22 channels) and <strong>PhysioNet EEG Motor Movement/Imagery</strong>.

Use cases: stroke rehabilitation (with feedback devices), wheelchair or cursor control research, gaming.`,
      memory: 'Motor imagery is shadow-boxing in your head. Your brain throws a ghost punch, and mu and beta go quiet on the opposite side of the stage.',
      examTip: 'Always check that your ERD is real by also recording an actual movement. Real movement gives a stronger ERD. Imagery is just the shy, weaker version of the same pattern.',
      tryTip: 'Download the BCI Competition IV 2a dataset, pick one subject, filter 8 to 30 Hz, take log variance at C3 and C4 for left vs right trials, and run LDA with cross-validation. Then watch the accuracy come out humble and learn how modest it really is.',
      facts: ["C3, Cz, C4", "Mu 8 to 13 and beta 13 to 30 Hz", "Contralateral ERD", "Accuracy often 70 to 85%", "Needs training sessions", "BCI Competition IV 2a dataset"]
    },
    {
      id: 'p300-speller', title: 'P300 and the Speller', tags: ['bci', 'eeg'],
      chain: ["Rows and columns flash", "You watch your target letter", "Target flash is a surprise", "Positive wave about 300 ms later", "Average across flashes picks the letter"],
      blurb: 'Okay, so the brain gasps at surprises. Flash a grid of letters, and the one you secretly care about makes your brain gasp every single time. Snitch.',
      detail: `The <strong>P300</strong> is a positive voltage bump about <strong>300 ms</strong> after a rare, relevant stimulus. It is the "oddball" effect: rare things that matter make your brain go "WAIT, what was THAT?" Strongest at <strong>Pz</strong> and Cz.

Meet the <strong>P300 speller</strong> (Farwell and Donchin, 1988):
• A 6 x 6 grid of letters.
• Rows and columns flash in random order, like a disco gone wrong.
• The user stares at the letter they want. When THEIR row or column flashes, that is the oddball, and a P300 pops up.
• The system finds the row and column with the biggest P300, and picks the letter at the intersection. Busted.

Why it needs averaging: a single P300 is only a few microvolts sitting on top of 20 to 50 uV of background EEG. That is a whisper in a noisy bar. After averaging 10 to 15 rounds of flashes (each round flashes every row and column), the whisper finally shows up.

Speed: typically about <strong>3 to 8 characters per minute</strong> for non-invasive systems. Slow, yes, but it works for many people, even those who cannot move (ALS patients have used it to talk to the world).

For a first build you need:
• Good timing: flashes timestamped to within a few ms, because the gasp is time-locked.
• 4+ channels (Fz, Cz, Pz, Oz or similar).
• A band-pass of about 0.5 to 20 Hz, epochs of 0 to 800 ms (an epoch is just a time slice cut out around each flash).
• LDA classifier.`,
      memory: 'P300 = "Hey, THAT was it!" The brain\'s little gasp, about 300 ms after you spot the thing you were waiting for.',
      examTip: 'The P300 depends on attention and on how rare the target is. Flash too often, or let the user look away, and the gasp vanishes. No surprise, no gasp.',
      facts: ["P300 peaks about 300 ms", "Strongest at Pz and Cz", "Farwell and Donchin, 1988", "Needs 10 to 15 averaging rounds", "About 3 to 8 characters/min", "Used by people with ALS"]
    },
    {
      id: 'ssvep', title: 'SSVEP: Flicker Your Way to Control', tags: ['bci', 'eeg'],
      chain: ["Targets flicker at different rates", "You stare at one", "Visual cortex locks to that rate", "Spectrum shows a peak at f and 2f", "Pick the strongest frequency"],
      blurb: 'Okay, so look at a light flashing at 10 Hz and your visual cortex starts flashing at 10 Hz too. Total copycat. The BCI just checks which frequency shows up.',
      detail: `<strong>SSVEP</strong> = steady-state visual evoked potential. Say that five times fast. All it means: when you look at something flickering at a constant rate (say 6 to 30 Hz), your visual cortex copies it and produces EEG at that same frequency, plus its <strong>harmonics</strong> (2x, 3x, the echoes).

How a BCI uses this gossip:
• Several buttons, each flickering at a different frequency (for example 8, 10, 12 and 15 Hz).
• The user stares at the one they want.
• Take the spectrum from <strong>O1, Oz, O2</strong> (the electrodes at the back of the head, right over the visual cortex). Find which frequency has the biggest peak (compared to neighboring bins).
• Select that button. Caught red-handed.

Why people love it:
• <strong>High reliability</strong>, works for most users with almost no training.
• <strong>Fast</strong>: a decision every 1 to 4 seconds, with some of the highest non-invasive information rates ever reported.

The not-so-fun part (read this):
• Eye fatigue, and flicker can trigger seizures in people with photosensitive epilepsy. <strong>Warn users and screen for this</strong>, and keep flicker rates away from the risky range for them. Safety first, always.
• You need a screen or LEDs with precise timing. A normal 60 Hz monitor can only render certain frequencies cleanly (those that divide into 60, like 6, 7.5, 10, 12, 15 Hz).
• The user has to actually look at the target. That makes it "gaze-dependent", so it is not a pure brain-only trick.

Algorithms: simple FFT peak picking, or <strong>CCA</strong> (canonical correlation analysis), which correlates the EEG with sine references at each target frequency and sees who matches best. CCA is the go-to method.`,
      memory: 'SSVEP is a tuning fork. Hold it near a string and the string hums the same note. Your visual cortex is the string, and it is very impressionable.',
      examTip: 'Safety first: flicker can trigger seizures in photosensitive people. Always ask, always warn, always let the user stop.',
      tryTip: 'Make a small LED flicker at exactly 10 Hz with a microcontroller timer. Put electrodes on Oz with a mastoid reference. Stare at it for 10 s and look for a 10 Hz peak (and a 20 Hz harmonic). Then look away and watch the peak ghost you.',
      facts: ["Flicker 6 to 30 Hz", "Peaks at f and harmonics", "Electrodes at O1, Oz, O2", "CCA is the standard decoder", "A 60 Hz screen: use 6, 7.5, 10, 12, 15 Hz", "Seizure risk for photosensitive people"]
    },
    {
      id: 'neurofeedback', title: 'Neurofeedback: Training Your Own Waves', tags: ['bci', 'eeg'],
      chain: ["Measure a brain rhythm", "Show it to the user live", "Reward the desired change", "Brain learns by feedback", "Evidence is still mixed"],
      blurb: 'Okay, so you show people their own brainwaves in real time and reward them for changing them. Lovely idea, shaky evidence, and a LOT of hype. The tea is lukewarm.',
      detail: `<strong>Neurofeedback</strong>: a passive-feel BCI loop where you see (or hear) a live version of your own EEG feature and try to change it. For example, a sound gets louder when your alpha power rises. You are basically playing a video game where the controller is your own head.

The pitch rests on plasticity (the brain rewiring itself) and reward (do the thing, get the treat). Common protocols:
• <strong>Alpha training</strong> for relaxation.
• <strong>SMR (sensorimotor rhythm, about 12 to 15 Hz)</strong> training for focus.
• <strong>Theta/beta ratio</strong> training for attention.

Now the honest evidence check, because the internet will not give you one:
• Some trials show benefits, particularly for relaxation and for some ADHD protocols. But well-controlled studies with <strong>sham feedback</strong> (fake feedback, the placebo version) often find big placebo effects, and the benefit over sham is small or disputed. Plot twist: the fake mirror helps almost as much as the real one.
• Many consumer claims ("boost your IQ", "cure anxiety") are not supported. Zero receipts.
• People CAN learn to change the feedback signal, and that is a real effect. Whether that changes real-life behavior is the debated bit, and the juicy bit.

Why it is still a great project:
• It is an <strong>excellent test of your hardware and pipeline</strong>: if alpha rises on eye closure and your feedback tracks it with less than half a second of delay, your system works. Gold star.
• A good teaching tool for how brain states shift.

Do NOT present it as medical treatment.`,
      memory: 'Neurofeedback is a mirror for your brainwaves. Seeing yourself helps you adjust, but a mirror alone has never made anybody taller.',
      examTip: 'Be skeptical: a result is only strong if it beats a SHAM control, where people think they get feedback but get a fake signal. Many claims fall apart the second they face that test.',
      facts: ["Live feedback of a brain feature", "Alpha for relaxation", "SMR about 12 to 15 Hz", "Sham controls matter", "Evidence is mixed", "Not a medical treatment"]
    },
    {
      id: 'invasive-bci', title: 'Invasive BCIs: The Big Leagues', tags: ['bci'],
      chain: ["Surgery places electrodes in or on cortex", "Record single neurons", "Decoders learn intent", "Paralyzed users move cursors", "Speech and handwriting decoded"],
      blurb: 'Okay, so put sensors inside the skull and the signal gets dramatically better. So do the risks, the cost and the paperwork. High reward, high drama.',
      detail: `The rule of the neighborhood: closer to the neurons = better gossip.
• <strong>ECoG</strong>: a grid laid on the brain surface (under the skull, over the dura or beneath it). Front-row seats.
• <strong>Intracortical arrays</strong>: tiny needles that record single neurons, such as the <strong>Utah array</strong> (96 electrodes, a few millimeters wide), used in the <strong>BrainGate</strong> clinical trials. This is eavesdropping on individual neurons.
• Newer designs: flexible thread electrodes (for example Neuralink's N1 with 1,024 electrodes on 64 threads, first human implant reported in January 2024), and other companies' endovascular or thin-film devices.

Landmark results (published, peer-reviewed, so these are real receipts):
• People with paralysis controlling a computer cursor and robotic arms directly from motor cortex.
• <strong>Willett et al., 2021</strong>: a participant "handwriting" imagined letters, decoded at about <strong>90 characters per minute</strong>. Imagine writing with a hand you cannot move. Wild.
• <strong>Speech decoding</strong> studies (2023) reached tens of words per minute from cortical signals, a big step toward giving a voice back to people who cannot speak.

The messy side:
• Surgery risks (infection, bleeding).
• The signal fades over months to years (scar tissue, electrodes drifting around like they own the place).
• Heavy regulation, high cost, long trials.
• Ethics: consent, data ownership, and who supports your implant if the company folds. Yes, that is a real worry.

This is the field where professional teams play. For a hobbyist, the learning path is non-invasive EEG plus public datasets from invasive studies.`,
      memory: 'Non-invasive is listening to the stadium from the car park. Invasive is sitting in the stands next to the crowd. Better sound, but you had to get through security first.',
      examTip: 'Do not confuse headlines with trials. Check whether a claim is peer-reviewed, how many participants it involved, and which task was measured.',
      facts: ["Utah array: 96 electrodes", "BrainGate trials", "Willett 2021: about 90 chars/min", "Neuralink first human implant: Jan 2024", "Risks: surgery and signal decay", "Strong ethical questions"]
    },
    {
      id: 'information-transfer-rate', title: 'Information Transfer Rate', tags: ['bci', 'dsp'],
      chain: ["Accuracy alone is misleading", "Count choices N and accuracy P", "Bits per selection formula", "Multiply by selections per minute", "Compare BCIs fairly"],
      blurb: 'Okay, so this is the scoreboard for BCIs. Bits per minute tells you way more than percent correct ever could, because percent correct is a liar.',
      detail: `Plot twist: percent correct hides the real story. 90% with 2 choices is less impressive than 80% with 36 choices. Getting a coin flip right is easy. Picking the right letter out of 36 is a flex. <strong>Information transfer rate (ITR)</strong> measures how much actual information gets through per selection.

Here is <strong>Wolpaw's formula</strong> (bits per selection):
<strong>B = log2(N) + P x log2(P) + (1 - P) x log2((1 - P) / (N - 1))</strong>
• N = number of choices, P = accuracy (0 to 1).

Example 1: N = 2, P = 0.8:
B = 1 + 0.8 x log2(0.8) + 0.2 x log2(0.2) = 1 - 0.258 - 0.464 = <strong>0.278 bits</strong> per selection.
If you make 10 selections per minute: about 2.8 bits/min. Sad little number.

Example 2: N = 4, P = 0.9:
B = 2 + 0.9 x log2(0.9) + 0.1 x log2(0.1/3) = 2 - 0.137 - 0.507 = <strong>1.36 bits</strong> per selection.

Then <strong>ITR (bits/min) = B x selections per minute</strong>. Speed matters, not just brains.

Typical numbers (the league table):
• Motor imagery: a few to about 20 bits/min.
• P300 speller: about 10 to 30 bits/min.
• SSVEP: often 50 to over 100 bits/min in lab conditions. The champ.

To raise ITR: more choices, higher accuracy, faster selections. The catch is there is often a trade-off between speed and accuracy. Rush and you make mistakes, relax and you are slow.

Caveat: ITR assumes equal probability of choices and no error correction. It is a fair yardstick, not the full story of how nice a BCI is to actually use.`,
      memory: 'ITR is like words per minute on a keyboard with typos. 100% correct but one letter an hour is useless. Fast but all wrong is useless too.',
      examTip: 'Always report N, accuracy AND selection time. A single accuracy number can make a bad BCI look like a genius.',
      facts: ["B = log2 N + P log2 P + (1-P) log2((1-P)/(N-1))", "N=2, P=0.8: 0.278 bits", "N=4, P=0.9: 1.36 bits", "ITR = B x selections/min", "SSVEP often highest", "Chance level gives 0 bits"]
    },
    {
      id: 'neuroethics-privacy', title: 'Ethics, Privacy and Honesty', tags: ['bci'],
      chain: ["Brain data is personal", "It can leak states and health", "Rules are catching up", "Hype misleads users", "Build honestly"],
      blurb: 'Okay, so your brain data says more about you than your browsing history ever could. Who owns it, and who gets to sell it? Awkward questions, big stakes.',
      detail: `The tea: neural data can reveal way more than you expect. Attention, fatigue, emotional reactions, possibly health conditions (sleep disorders, seizures) and, with enough data, even who you are (EEG patterns are individual enough to identify people in some studies). Your brain signs everything it says.

Things to lose sleep over:
• <strong>Privacy and consent</strong>: who gets the raw brain data? Can it be sold? Does the user even know what is being collected?
• <strong>Security</strong>: wireless EEG streams should be encrypted, and stored safely. Nobody wants their brain on a leaky server.
• <strong>Neurorights</strong>: in 2021, <strong>Chile</strong> amended its constitution to protect brain activity and the information derived from it, one of the first such moves in the world. Others, including some US states, have started adding neural-data protections to privacy law.
• <strong>Honest claims</strong>: do not say your headband "reads thoughts", "measures intelligence", or "treats" a condition unless there is evidence and regulatory approval. No receipts, no claim.
• <strong>Safety and fairness</strong>: screen for photosensitivity, avoid pressuring users, and do not use it for hidden monitoring (like secretly tracking worker attention). That is just creepy.

Good habits for your own project:
• Get explicit consent from anyone you record, and tell them exactly what you store.
• Anonymize files and store them securely.
• Describe limits and uncertainty plainly.
• Never promise medical outcomes.

Notice this matches how every other course in the suite works: say the honest thing first, then gossip.`,
      memory: 'Treat brain data like a medical record, not like a fitness step count.',
      examTip: 'If a product claim sounds like mind reading, check the evidence. Scalp EEG decodes coarse states, not private thoughts. Your secrets are safe from a headband, for now.',
      facts: ["Brain data is sensitive", "Chile amended its constitution in 2021", "EEG can identify individuals (in studies)", "Get explicit consent", "Encrypt wireless streams", "Never promise medical results"]
    },
    {
      id: 'applications-reality', title: 'What BCIs Are Actually Good For', tags: ['bci'],
      chain: ["Communication for paralysis", "Stroke rehabilitation", "Drowsiness and workload", "Games and art", "Research and education"],
      blurb: 'Okay, so here is the realistic list: what actually works, what looks promising, and what is mostly marketing in a trench coat.',
      detail: `<strong>Works and matters</strong> (the real deal)
• <strong>Assistive communication</strong>: P300 or SSVEP spellers, and implants, for people with ALS or locked-in syndrome. Slow, but life-changing.
• <strong>Rehabilitation</strong>: pairing motor-imagery feedback with robotic or electrical stimulation after stroke can help recovery in some trials.

<strong>Promising</strong> (watch this space)
• <strong>Drowsiness detection</strong>: EEG alpha/theta changes can flag a tired driver or pilot (EEG helmets are used in research; eye and steering metrics are more common in cars).
• <strong>Workload and attention monitoring</strong>: in training and research.
• <strong>Neurofeedback for relaxation</strong>: mixed, but real effects on state.

<strong>Fun and educational</strong>
• Brain-controlled games, music and art, and a hands-on way to learn signal processing.
• Citizen science with open hardware.

<strong>Mostly marketing</strong> (side-eye)
• "Read your emotions precisely", "measure your IQ", "boost memory". Not supported at consumer-EEG quality. Zero receipts.

A sane first project ladder, no skipping steps:
1. Alpha on eye closure (1-bit BCI).
2. SSVEP with 2 to 4 targets.
3. Motor imagery with public data, then live.
4. P300 speller once timing is solid.

Plot twist: every rung uses the same stack. Clean signal, good features, honest testing.`,
      memory: 'BCIs shine when someone has no other way to communicate. For everyone else, the keyboard is still faster, and that is totally okay.',
      examTip: 'Judge a BCI by whether it beats the alternative for its user. For a paralyzed person, 5 characters a minute is a miracle. For a gamer, it is painfully slow.',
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
      blurb: 'Okay, so here is the tea: six stages from zero to a working wearable BCI, and every single one ends with a clear win, so you never wander off into the woods wondering if you are doing it right.',
      detail: `Okay, so everybody wants to jump straight to the cool headband. Plot twist: the people who actually finish are the ones who climb the ladder one rung at a time. Here is the whole gossip chain, stage by stage.

<strong>Stage 0: no hardware.</strong> Yes, really, zero dollars. Read this course. Download public data (PhysioNet, BCI Competition IV 2a) and plot spectra in Python (MNE, SciPy). Somebody else already did the suffering of recording it for you, so enjoy. <em>Win: you can see alpha in a recording.</em>

<strong>Stage 1: use a ready device.</strong> OpenBCI or similar. This is where you meet the drama of electrode contact, artifacts (junk that is not brain) and the 10-20 map. <em>Win: eyes-closed alpha on your own head.</em> Nothing beats seeing your own brain hum.

<strong>Stage 2: build the analog front end.</strong> Now you get your hands dirty. Start from the ADS1299 evaluation or a breakout. Learn noise, shielding and DRL (the driven right leg trick that calms the noise). Battery power only, no wall plugs near your head, ever. <em>Win: noise floor under 2 uV rms, and a known sine measured correctly.</em>

<strong>Stage 3: real-time software.</strong> LSL streaming, filters, band power, live plots. The signal stops being a file and starts being alive. <em>Win: live alpha meter with under half a second of lag.</em>

<strong>Stage 4: a real BCI.</strong> SSVEP first (the easiest, the gossip-friendly one), then motor imagery or P300. Be honest with cross-validation and ITR (information transfer rate) reporting, because the numbers will tell on you. <em>Win: better-than-chance control on another day.</em>

<strong>Stage 5: wearable.</strong> Custom PCB, BLE firmware, headband or cap, battery, enclosure. This is the glow-up. <em>Win: record 30 minutes untethered.</em>

The timeline tea: a motivated beginner needs about 1 to 2 months per stage, working part-time. Skipping stages costs more time than it saves. Every shortcut comes back to bite you.

How to practice with this site: use the Today quiz daily, mark concepts as learned, and use the Connections graph to see who is secretly linked to whom.

Cross-links in the suite, because nothing here lives alone: the Math course covers the signals math, the Physics course covers waves and fields, and the Circuit course goes deeper on electronics.`,
      memory: 'Crawl (data), walk (ready device), jog (own amplifier), run (real-time BCI), sprint (wearable). Nobody sprints first, and the ones who try are the ones limping back to Stage 0.',
      examTip: 'Each stage has a "win" you can verify. Do not move on until you hit it. Debugging two stages at once is where projects go to die, and the gossip about it is never kind.',
      facts: ["Stage 0: public data", "Stage 1: ready device", "Stage 2: own front end", "Stage 3: real-time software", "Stage 4: real BCI", "Stage 5: wearable"]
    },
    {
      id: 'starter-kit', title: 'Starter Kit and Resources', tags: ['ref', 'build'],
      chain: ["Free data", "Free software", "Ready board", "Basic tools", "Community"],
      blurb: 'Okay, so what do you download, what do you buy, and what do you ignore on day one? Spoiler: most of the good stuff is free. Check current prices and availability yourself, they change faster than celebrity couples.',
      detail: `Okay, so the shopping cart is calling your name. Hold up. Here is the juicy version of what you actually need, and what can wait.

<strong>Free data (no hardware needed)</strong>
• <strong>PhysioNet</strong>: EEG Motor Movement/Imagery dataset, sleep EEG, and more. A giant free buffet of brain recordings.
• <strong>BCI Competition IV</strong>: dataset 2a (motor imagery, 22 channels) and others. This is the famous one everybody benchmarks against.
• <strong>MOABB</strong> (Python): downloads and benchmarks many public BCI datasets in a consistent way. Think of it as the referee that makes everyone play by the same rules.

<strong>Free software</strong>
• <strong>Python</strong>: NumPy, SciPy, Matplotlib. The holy trio.
• <strong>MNE-Python</strong>: the standard EEG analysis toolbox. The one everyone in the lab quietly uses.
• <strong>BrainFlow</strong>: one API for many EEG boards. A translator who speaks every board's language.
• <strong>Lab Streaming Layer (LSL)</strong>: syncs data and event markers. The group chat that keeps all your streams on the same page.
• <strong>PsychoPy</strong>: precise stimulus presentation (for P300 and SSVEP). Timing drama stops here.
• <strong>scikit-learn</strong>: LDA, SVM, cross-validation. Your honest judge.

<strong>Hardware (when ready)</strong>
• An <strong>OpenBCI</strong> board (Ganglion 4-ch or Cyton 8-ch), Ag/AgCl gel electrodes or a cap.
• For your own build: ADS1299 evaluation or breakout, an MCU board (ESP32 or nRF52), LiPo + charger, shielded cable, 3D-printed or fabric headband.
• Tools: a multimeter, a function generator or signal source, an oscilloscope if possible, soldering iron, USB isolator (it keeps your computer's mains-powered noise away from your head).

<strong>Read</strong>
• Open course materials and textbooks on EEG and BCI. Wolpaw and Wolpaw, <em>Brain-Computer Interfaces: Principles and Practice</em>, is a classic. The grandparent of the whole field.

Community, because gossip is better with friends: OpenBCI forum, MNE forum, and open hardware groups.`,
      memory: 'Software and data are free. Spend your money last, and only on things you have already tried to do without. Your wallet is the quiet one at the party, keep it that way.',
      examTip: 'Do Stage 0 with public data BEFORE buying hardware. If you cannot find alpha in a clean public dataset, a shiny new amplifier will not rescue you.',
      facts: ["PhysioNet and BCI Competition IV: free data", "MNE-Python for analysis", "BrainFlow + LSL for streaming", "PsychoPy for stimuli", "OpenBCI as a reference board", "Check current prices"]
    },
    {
      id: 'ref-eeg-bands', title: 'Cheat Sheet: EEG Bands and Sites', tags: ['ref', 'eeg'],
      chain: ["Bands", "Where", "What", "Test", "Watch out"],
      blurb: 'Okay, so this is the whole cast list on one card: every band, where it hangs out and what to expect from it.',
      detail: `Okay, so here is the guest list of the brain's party. Know who shows up where and you will never be confused again.

<strong>Delta 0.5 to 4 Hz</strong>: deep sleep, the snorer. Awake and big? That is an artifact (sweat, motion), not a sleepy brain.
<strong>Theta 4 to 8 Hz</strong>: drowsy, or working hard at frontal midline. The daydreamer.
<strong>Alpha 8 to 13 Hz</strong>: the occipital star. Eyes closed, 10 to 50 uV. <em>Best first test.</em> Close your eyes and it walks in like it owns the place.
<strong>Mu 8 to 13 Hz</strong>: alpha's motor cousin at C3, Cz, C4. Drops (ERD) with real or imagined movement. Same frequency, different neighborhood.
<strong>Beta 13 to 30 Hz</strong>: alert, motor. Rebounds after movement, like a proud comeback.
<strong>Gamma 30+ Hz</strong>: tiny. Usually EMG (muscle noise) in hobby setups. Plot twist: it is probably your jaw.

<strong>Event-related</strong>, the one-time guests:
• P300: about 300 ms, Pz and Cz. The "wait, that one is different!" gasp.
• SSVEP: peaks at the flicker f and 2f, O1/Oz/O2. Your visual cortex dancing to the beat of a blinking light.
• Blink: 100 to 200 uV, front, slow. The loudest gatecrasher of all.

<strong>10-20 quick key</strong>
• Fp = forehead, F = frontal, C = central, P = parietal, O = occipital, T = temporal.
• Odd = left, even = right, z = midline.
• Hand imagery: right hand = C3, left hand = C4. Yes, it is crossed. The brain loves a cross-wired secret.

<strong>Typical amplitudes</strong>, the volume knobs
• Scalp EEG: 10 to 100 uV. ERP components: 2 to 10 uV. Alpha: 10 to 50 uV.

<strong>Mains</strong>, the uninvited hum: 50 Hz (Europe and most of the world), 60 Hz (the Americas, parts of Asia).`,
      memory: 'Delta, Theta, Alpha, Beta, Gamma: slow to fast. Alpha = eyes closed. Mu = motor. Gamma = probably a jaw. Rhyme it, gossip it, never forget it.',
      examTip: 'Keep this card next to your bench. It answers 80% of "what am I looking at" questions before you even have to ask.',
      facts: ["Alpha 8 to 13 Hz at O1/O2", "Mu at C3, Cz, C4", "P300 at about 300 ms", "SSVEP at f and 2f", "Blink 100 to 200 uV", "Scalp EEG 10 to 100 uV"]
    },
    {
      id: 'ref-electronics', title: 'Cheat Sheet: Electronics Formulas', tags: ['ref', 'elec'],
      chain: ["Ohm", "Divider", "RC", "Gain", "Noise and bits"],
      blurb: 'Okay, so every formula from the electronics section, each with a worked number, because a formula without a number is just a rumor.',
      detail: `Okay, so here is the formula gossip column. Short, juicy, and every one comes with a real number so you can check the tea yourself.

• <strong>Ohm</strong>: V = I x R. The oldest rule in town. 5 V / 1 kOhm = 5 mA.
• <strong>Power</strong>: P = V x I. How much heat the drama produces.
• <strong>Divider</strong>: Vout = Vin x R2 / (R1 + R2). Two resistors splitting the voltage like roommates splitting rent.
• <strong>Input loading</strong>: keep Z_in at least 100x Z_electrode. Otherwise your amp steals the signal before it even gets in.
• <strong>RC time constant</strong>: tau = R x C. 10 kOhm x 1 uF = 10 ms.
• <strong>RC cutoff</strong>: fc = 1 / (2 pi R C). 1 MOhm and 0.33 uF = 0.48 Hz. That is the doorman deciding who gets in.
• <strong>Non-inverting gain</strong>: 1 + Rf / Rg.
• <strong>Inverting gain</strong>: -Rf / Rin. Flips the signal upside down, just because it can.
• <strong>INA128 gain</strong>: 1 + 50 kOhm / RG. One resistor sets the whole mood.
• <strong>CMRR</strong>: 100 dB = 100,000 x rejection. The amp's superpower of ignoring gossip everyone shares.
• <strong>dB (voltage)</strong>: 20 log10(ratio). 20 dB = 10x, 40 dB = 100x, 60 dB = 1,000x.
• <strong>Thermal noise</strong>: sqrt(4 k T R B). 10 kOhm, 100 Hz = 0.13 uV rms. Even a resistor whispers.
• <strong>SNR</strong>: 20 log10(Vs / Vn). Signal versus noise, who is louder at the party.
• <strong>ADC LSB</strong>: range / 2^N. 24-bit, 0.375 V = 0.022 uV. The smallest step the converter can notice.
• <strong>Battery life</strong>: hours = mAh / mA.
• <strong>Nyquist</strong>: fs > 2 fmax. Sample too slowly and the signal lies about who it is.

Prefixes: m = 10^-3, u = 10^-6, n = 10^-9, k = 10^3, M = 10^6.

Safety, and this one is not gossip: battery only when worn, never connect body-contact electronics to mains.`,
      memory: 'If you only remember three: V = I R, fc = 1 / (2 pi R C), LSB = range / 2^N. The holy trinity of the bench.',
      examTip: 'Units, units, units. Most mistakes are factors of 1000, and a missing "m" or "u" has ruined more evenings than any bad solder joint.',
      facts: ["V = I x R", "fc = 1/(2 pi R C)", "G = 1 + 50k/RG (INA128)", "20 dB = 10x", "LSB = range / 2^N", "fs > 2 fmax"]
    },
    {
      id: 'ref-dsp', title: 'Cheat Sheet: Signal Processing', tags: ['ref', 'dsp'],
      chain: ["Sample", "Window", "Filter", "Feature", "Classify"],
      blurb: 'Okay, so the whole processing pipeline and its key numbers in one place, from raw squiggle to final verdict.',
      detail: `Okay, so here is the full story of what happens to a poor little brain signal on its way to becoming a decision. It goes through a lot.

<strong>Pipeline</strong>: sample, anti-alias, high-pass (0.5 to 1 Hz), notch if needed, low-pass (about 40 Hz), spatial filter, epoch or window, band power or ERP feature, classifier, feedback. Every step is a bouncer checking IDs.

<strong>Numbers</strong>
• Sampling: 250 SPS typical. Nyquist = 125 Hz.
• Frequency resolution: df = fs / N = 1 / T. 2 s window: 0.5 Hz. Longer window, sharper gossip.
• Averaging: SNR improves by sqrt(N). Ask many witnesses and the truth rises out of the noise.
• Window: Hann before FFT. It smooths the edges so the spectrum does not get dramatic.
• Reject epochs above about 100 uV p-p. That is not a thought, that is a blink.
• Features: log band power. ERD% = (A - R) / R x 100.
• Classifier: LDA first. Cross-validate. Test on unseen data. Chance = 50% for 2 classes.
• Usable binary BCI: about 70% or better.
• ITR: B = log2 N + P log2 P + (1 - P) log2((1 - P) / (N - 1)). Bits per trial, the honest scoreboard.
• Latency: window length dominates. Feedback over about 250 to 300 ms feels slow, and users will notice.

<strong>Tools</strong>: NumPy, SciPy (welch, butter, filtfilt), MNE-Python, scikit-learn (LDA, SVM), LSL, BrainFlow.

<strong>Order of work</strong>: raw data first, then spectrum, then features, then classifier. Never skip the first. Never.`,
      memory: 'Sample it right, window it nicely, filter it sensibly, ask one good question (feature), let a simple judge (LDA) decide. No fancy courtroom needed.',
      examTip: 'The best upgrade to any BCI is better data, not a fancier algorithm. Garbage in, garbage out, no matter how expensive the gossip machine.',
      facts: ["fs 250 SPS, Nyquist 125 Hz", "df = fs/N", "SNR gain sqrt(N)", "Hann window", "LDA first", "Raw data first"]
    },
    {
      id: 'ref-mistakes', title: 'Top 10 Beginner Mistakes', tags: ['ref'],
      chain: ["Skip raw data", "Ignore contact", "Mains power", "Test on training data", "Trust the hype"],
      blurb: 'The gossip you wish someone had whispered before you wasted a month. Ten mistakes, ranked by how often they wreck projects.',
      detail: `Okay, so I am about to spill the tea on every way beginners sabotage themselves. Read it, wince, and learn for free.

1. <strong>Never looking at raw data.</strong> Always plot the trace and the spectrum first. The raw trace is the witness that never lies.
2. <strong>Bad electrode contact.</strong> Fix it before touching code. No algorithm can save a loose electrode.
3. <strong>Mains-powered while worn.</strong> Dangerous. Batteries only. This one is a hard rule, not gossip.
4. <strong>Blaming the brain for artifacts.</strong> Blinks, jaw and cable sway are impostors wearing a brain costume.
5. <strong>Testing on the training data.</strong> Shows 100% and means nothing. Grading your own homework.
6. <strong>Too many features, too few trials.</strong> You will "find" patterns in noise. Plot twist: they were never there.
7. <strong>Ignoring timing.</strong> Sloppy event markers smear averages and ruin ERPs.
8. <strong>Aliasing and wrong sampling.</strong> Anti-alias before the ADC, because after it the damage is permanent.
9. <strong>Forgetting the human.</strong> Sleep, caffeine, mood and fatigue change the signal, and long sessions tire people out.
10. <strong>Believing the hype.</strong> "Reads your thoughts" is marketing. Scalp EEG gives coarse states and small bits per minute. Juicy, but true.

Bonus: <strong>not logging conditions</strong>. Always note electrodes, gel, time, sleep and caffeine with each recording. Future you will thank present you.

The upside: fix those ten and you will be ahead of most people who have bought a headset.`,
      memory: 'Look first, listen to contact, power by battery, expect impostors, test honestly, keep it simple, time it well, filter before sampling, respect the human, doubt the hype. Ten rules, zero drama.',
      examTip: 'When anything is weird, go back to #1. The raw trace explains most mysteries, and it is usually the first thing people skipped.',
      facts: ["Look at raw data first", "Contact beats algorithms", "Battery only when worn", "Test on unseen data", "Log conditions", "Doubt the hype"]
    }
  ]
}
];

const ALL_CONCEPTS = SECTIONS.flatMap(s => s.concepts);

