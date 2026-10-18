/* CircuitGuide content. Style rule: best-gossip-in-town. Do not change the teaching voice. */
const COURSE = {
  name: 'Circuit',
  key: 'circuitguide_learned',
  ytSuffix: 'electronics explained',
  insightLabel: 'The juicy part (key insight)',
  searchHint: 'Search: resistor, PWM, I2C, PID, MOSFET…',
  heroTitle: 'Circuit<span>Guide</span>',
  heroText: 'Electronics, microcontrollers, robotics and control, told like the best gossip in town. Start with a battery and an LED, end with a robot that corrects its own mistakes. Hands-on tips on most cards.',
  footer: 'Educational only. Low-voltage battery projects only. Never open or modify mains-powered equipment, and treat LiPo batteries with respect.'
};

const TAGS = {
  basics:  { label: 'Basics',       color: '#6d8dff' },
  comp:    { label: 'Components',   color: '#ffb454' },
  circuit: { label: 'Circuits',     color: '#c58bff' },
  signal:  { label: 'Signals',      color: '#22d3ee' },
  mcu:     { label: 'Microcontrollers', color: '#2ee6a6' },
  robot:   { label: 'Robotics',     color: '#ff7a90' },
  control: { label: 'Control',      color: '#ffe066' },
  build:   { label: 'Build',        color: '#ff8a5c' },
  ref:     { label: 'Cheat sheet',  color: '#9fa8d4' }
};

const SECTIONS = [
{
  id: 'foundations', icon: '⚡', title: 'Electronics Foundations',
  subtitle: 'Voltage, current, resistance and the golden rules every circuit follows.',
  concepts: [
    {
      id: 'voltage-current-charge', title: 'Charge, Voltage and Current', tags: ['basics'],
      chain: ["Charge is the stuff", "Voltage is the push", "Current is the flow", "Circuit must be a loop", "Source, path, load"],
      blurb: 'Okay, so three words sound like triplets and are actually three totally different personalities. Charge is the gossip, voltage is the pressure to spill it, current is how fast it spreads. Get them straight and the rest of electronics stops being mysterious.',
      detail: `Okay, so picture water in a pipe. Everyone in this story is a plumbing drama queen.
• <strong>Charge</strong> (coulombs): the stuff that moves. The actual tea. Electrons carry -1.6 x 10^-19 C each, tiny little gossip packets.
• <strong>Voltage</strong> (volts, V): the <em>push</em>, the pressure. Plot twist: it is a difference between two points, never a thing at one point. It is the tension between two rivals, not a trait of one person.
• <strong>Current</strong> (amps, A): how much charge flows per second, aka how fast the rumor spreads. 1 A = 1 coulomb per second, about 6 x 10^18 electrons. That is a LOT of gossipers per second.

A circuit needs a <strong>complete loop</strong>: a source (battery), a path (wire), and a load (LED, motor). The tea has to go all the way around town and come back. Break the loop anywhere and the current stops, which is literally all a switch does. It just ghosts the conversation.

Here is a juicy bit of history. Conventional current points from + to -. Electrons actually flow the other way (Benjamin Franklin guessed wrong and we are stuck with it, the original bad call). Your math works either way, just be consistent.

Typical numbers, so you can sound smart at parties:
• AA battery 1.5 V. USB 5 V. Car 12 V. Wall socket 120 or 230 V (do NOT touch, that one bites).
• LED: about 10 to 20 mA. Phone charging: 1 to 3 A. Microcontroller pin: up to 20 mA.

Now the scary tea. Danger is mostly about <strong>current through your body</strong>. Around 10 mA across the chest starts to hurt, about 100 mA can stop the heart. Wet skin is a much better conductor, so it makes things worse. Batteries up to 12 V are safe to touch. Mains is not.

One more thing people get wrong all the time. Voltage does not "go through" a wire. It is measured across things. Current goes through things. Voltage sits there with its arms crossed, current does the running.`,
      memory: 'Voltage = pressure across, Current = flow through, Resistance = pinch. V is Across, I is Through, "I = flow, V = push". Voltage is the boss yelling, current is the intern running.',
      examTip: 'Always say "voltage ACROSS the resistor" and "current THROUGH the resistor". That single habit prevents half the beginner errors. Say it wrong and the examiner will notice, trust me.',
      tryTip: 'Grab a coin cell (3 V) and an LED. Touch the long leg to + and the short leg to -. Flip it around and it stays dark, the LED is a diva and only accepts one direction. Polarity matters for diodes.',
      facts: ["1 A = 1 C/s", "Voltage is a difference", "Complete loop needed", "LED about 10 to 20 mA", "AA = 1.5 V, USB = 5 V", "10 mA across the chest hurts"]
    },
    {
      id: 'ohms-law-power', title: 'Ohm\'s Law and Power', tags: ['basics'],
      chain: ["V = I x R", "P = V x I", "Pick the resistor for an LED", "Power turns into heat", "Check the resistor's watt rating"],
      blurb: 'Okay, so one tiny equation designs about 80% of beginner circuits. Plot twist: power is the reason your stuff gets hot, and heat is where all the drama ends up.',
      detail: `<strong>Ohm's law: V = I x R</strong>. The most famous triangle of gossip in electronics. Know any two and you get the third for free.
• 5 V across 1 kOhm: I = 5 mA.
• 12 V and 0.5 A: R = 24 Ohm.

<strong>Power: P = V x I = I^2 R = V^2 / R</strong> (watts). Power is how much energy gets burned per second, aka how fast the drama is happening.

<strong>The LED resistor recipe</strong> (you will do this a hundred times, so memorize the tea):
• Supply 5 V, LED drop 2 V, wanted current 20 mA.
• R = (5 - 2) / 0.02 = <strong>150 Ohm</strong>. A 220 Ohm resistor is fine too (13.6 mA, a bit dimmer, longer life, the chill roommate option).
• Power in the resistor: I^2 R = 0.02^2 x 150 = 0.06 W. A 1/4 W (0.25 W) resistor has loads of margin. Barely breaking a sweat.

Why an LED needs a resistor: an LED has almost no resistance once it conducts, so it is a bottomless pit that will take whatever you throw at it. The current is limited only by whatever is in series with it. No resistor, and it burns out in a flash. Gone. Dramatic exit.

Heat check: a 100 Ohm resistor with 0.5 A: P = 0.25 x 100 = 25 W. That is an iron, not a resistor. It will cook itself and probably your table. Always check the watts.

Another twist. Ohm's law only holds for <strong>ohmic</strong> parts (resistors), the well-behaved ones. Diodes, LEDs and transistors are non-linear divas: double the voltage does not double the current.

Quick scale to stash in your brain: 1 mA through 1 kOhm = 1 V. That is a very handy mental anchor for sensors and microcontrollers.`,
      memory: 'The magic triangle: V on top, I and R below. Cover the one you want and the other two tell you the answer. Instant gossip decoder.',
      examTip: 'Convert units first. 20 mA is 0.02 A. Using 20 in the formula gives a resistor 1,000 times too small, and a very dead LED.',
      tryTip: 'Calculate the resistor for a red LED (2 V) on a 3.3 V pin at 10 mA: (3.3 - 2) / 0.01 = 130 Ohm. Grab the nearest value you have, and test. Bonus points if you feel the resistor afterward to see if it is warm.',
      facts: ["V = I R", "P = V I = I^2 R", "LED at 5 V, 20 mA: 150 Ohm", "1 mA x 1 kOhm = 1 V", "1/4 W resistors are common", "Check power before heat"]
    },
    {
      id: 'series-parallel', title: 'Series and Parallel', tags: ['basics'],
      chain: ["Series: one path", "Same current everywhere", "Parallel: branches", "Same voltage on each", "Combine to simplify"],
      blurb: 'Okay, so there are two ways to hook parts together. Choose the wrong one and your whole string of holiday lights dies when one bulb does. The tea: it is all about who shares a road and who gets their own.',
      detail: `<strong>Series</strong> (head to tail): everyone is stuck in one single-lane road, so the same current goes through all. Resistances add: <strong>R = R1 + R2</strong>. Voltages divide in proportion, the bigger resistor grabs the bigger slice.

<strong>Parallel</strong> (side by side): same voltage across each, since everyone is plugged into the same two towns. Resistance falls: <strong>1/R = 1/R1 + 1/R2</strong>. For two: R = (R1 R2) / (R1 + R2).
• Two 1 kOhm in parallel = 500 Ohm. A 1 kOhm with a 100 Ohm = 91 Ohm (always less than the smallest one, because more roads can only help traffic).

<strong>Voltage divider</strong>: two resistors in series split the voltage like roommates splitting a pizza. <strong>Vout = Vin x R2 / (R1 + R2)</strong>.
• 5 V with 10 kOhm and 10 kOhm: 2.5 V. With 10 kOhm and 20 kOhm (R2 = 20k): 3.33 V.
• Used to scale a battery voltage down for a microcontroller's input, so it does not get overwhelmed.

<strong>Current divider</strong>: parallel branches share current, and more of it sneaks through the smaller resistance. Current is lazy, it takes the easy road.

Where you see it in real life:
• House wiring is parallel, so each socket gets full voltage and one device off does not stop the others.
• Batteries in series add voltage (4 x 1.5 V = 6 V). In parallel they add capacity (mAh) and keep the voltage.
• LEDs in parallel need their OWN resistor each. Sharing one resistor makes them steal current from each other, total roommate fight.

Tip: simplify step by step. Combine the parallel groups, then the series ones, until one resistor remains, then expand back out to see who got what.`,
      memory: 'Series = one lane road, parallel = many roads between two towns. More roads, less resistance. Traffic jam gossip, basically.',
      examTip: 'Parallel resistance is ALWAYS smaller than the smallest branch. If your answer is bigger, you added when you should have flipped. Instant red flag.',
      tryTip: 'Build a divider from 10 kOhm and 4.7 kOhm on a 5 V supply. Predict the middle voltage (5 x 4.7 / 14.7 = 1.6 V when the 4.7k is the bottom resistor), then measure with a meter. Nothing feels better than being right.',
      facts: ["Series: R adds", "Parallel: 1/R adds", "Divider: Vout = Vin R2/(R1+R2)", "Batteries in series add volts", "Each parallel LED needs its own resistor", "Parallel < smallest branch"]
    },
    {
      id: 'kirchhoff', title: 'Kirchhoff\'s Laws', tags: ['basics'],
      chain: ["Current in = current out", "Voltages round a loop sum to 0", "Write equations", "Solve for unknowns", "Check with simulation"],
      blurb: 'Okay, so Kirchhoff is the accountant of electronics. Two rules work on every circuit ever built: charge does not vanish, and energy does not appear from nowhere. No cooking the books.',
      detail: `<strong>KCL (current law)</strong>: at any junction, the currents flowing in equal the currents flowing out. Charge cannot pile up at a point. Think of a busy intersection where nobody is allowed to just disappear.

<strong>KVL (voltage law)</strong>: going around any closed loop, the voltage rises and drops add up to zero. Energy is conserved. You take a walk around the block, you end up where you started, so the net change in height is zero. Simple.

Example loop: 9 V battery, then R1 = 100 Ohm, then R2 = 200 Ohm, back to the battery.
• KVL: 9 - I(100) - I(200) = 0, so I = 9 / 300 = <strong>30 mA</strong>.
• Drop across R1: 3 V. Across R2: 6 V. Total 9 V. The books balance.

Example junction: 5 mA comes in, 2 mA leaves down one branch, so <strong>3 mA</strong> must leave down the other. The math always snitches.

Method for bigger circuits:
1. Label currents with guessed directions (guess boldly, nobody is judging).
2. Write KCL at junctions and KVL for each loop.
3. Solve the equations (substitution, or matrices from the Math course, hello neighbor).
4. A negative answer just means your guessed direction was backwards. No big deal.

<strong>Nodal analysis</strong>: pick a ground, let unknown voltages be at each node, write KCL at each. It is what circuit simulators do behind your back.

<strong>Superposition</strong>: in a linear circuit with several sources, solve with one source at a time (others zeroed: voltage sources become wires, current sources become opens) and add the results. Hear each witness separately, then combine the stories.

<strong>Thevenin</strong>: any messy linear circuit, seen from two terminals, acts like one voltage source with one resistor. All the chaos inside gets hidden behind one polite face. Great for thinking about a sensor and its load.

Free software: LTspice, Falstad's online simulator (circuitjs), and KiCad's ngspice let you check your math visually.`,
      memory: 'KCL = what flows into a node must flow out (no pile-ups). KVL = a round trip ends where it started, so the net voltage change is zero. The accountant never loses a penny.',
      examTip: 'A negative current just means the real direction is opposite your guess. Do not redo the problem, just flip the arrow and move on with your life.',
      tryTip: 'Download LTspice or open Falstad\'s circuit simulator and recreate the 9 V, 100 Ohm, 200 Ohm loop. Compare the simulated 30 mA to your math. Watch them agree, it is weirdly satisfying.',
      facts: ["KCL: sum of currents at a node = 0", "KVL: sum of voltages in a loop = 0", "9 V, 100 + 200 Ohm: 30 mA", "Negative result = flipped direction", "Superposition for linear circuits", "Thevenin equivalent"]
    },
    {
      id: 'dc-vs-ac', title: 'DC vs AC', tags: ['basics'],
      chain: ["DC: steady one direction", "AC: swings back and forth", "Frequency and amplitude", "RMS = effective value", "Why the grid uses AC"],
      blurb: 'Okay, so batteries give DC and walls give AC. Same electricity, totally different personalities. One walks in a straight line, the other cannot stop dancing back and forth, and coils and capacitors have strong opinions about both.',
      detail: `<strong>DC</strong> (direct current): voltage stays one polarity. The steady, boring, reliable one. Batteries, USB, solar panels, your microcontroller.

<strong>AC</strong> (alternating current): voltage swings sinusoidally, back and forth like a drama queen who cannot decide. Mains is <strong>50 Hz</strong> (Europe, most of the world) or <strong>60 Hz</strong> (Americas, parts of Asia). Hz just means swings per second.

For a sine wave: V(t) = V_peak sin(2 pi f t).
• <strong>RMS</strong> = peak / sqrt(2) = 0.707 x peak. It is the DC value that would heat a resistor equally, the honest average.
• "230 V" mains is RMS. Plot twist: the peak is 230 x 1.414 = <strong>325 V</strong>. Peak to peak is 650 V. The label undersells it.
• "120 V" mains peaks at 170 V.

Why AC for the grid, the juiciest bit of history: transformers step AC voltage up for long-distance lines (less current, less loss) and down for homes. DC could not do that cheaply in the 1880s, which sparked the "War of the Currents": Edison versus Tesla and Westinghouse. Real feud, real drama. Modern high-voltage DC lines now exist for very long routes, so Edison gets a small comeback.

Behavior difference, and this is the neighbor gossip: capacitors block DC but pass AC. Inductors pass DC but resist AC. That is exactly how filters work.

Other waveforms: square waves (digital clocks), triangles, pulses (PWM), noise. All repeating ones are sums of sines. Sines are the building blocks of everything.

Safety note: this course is for low-voltage DC projects. Mains AC can kill. Use ready-made, certified power adapters and never open them.

<strong>AC mains hum</strong> at 50 or 60 Hz is the nemesis of sensitive measurements like EEG, and the reason clean battery power matters. The wall is always whispering in your signal.

Handy: a wall adapter labeled "12 V DC 1 A" gives 12 W max.`,
      memory: 'RMS = the "honest average" of a wave for power. Peak = RMS x 1.414. Say it with your mains number: 230 x 1.414 = 325.',
      examTip: 'Meters read RMS for AC. If you view 325 V peaks on a scope, a meter will read 230 V. Both are right, they are just telling the same story from different angles.',
      tryTip: 'Measure a 9 V battery with a multimeter in DC mode. Then look up what AC mode does: it ignores steady voltage. Do NOT probe mains, ever.',
      facts: ["Mains 50 or 60 Hz", "RMS = peak / sqrt(2)", "230 V RMS peaks at 325 V", "Capacitors pass AC, block DC", "Transformers need AC", "Mains is dangerous"]
    },
    {
      id: 'ground-reference', title: 'Ground and Reference Points', tags: ['basics'],
      chain: ["Voltage needs a reference", "Pick one node as 0 V", "That is 'ground'", "Everything returns there", "Bad ground, strange bugs"],
      blurb: 'Okay, so ground is not magic and not always the Earth. It is just the point everyone agrees to call zero, and the road every current takes home. Plot twist: most weird bugs are a ground gossip problem.',
      detail: `A voltage is always measured <em>between two points</em>. In a circuit we pick one point as the reference and call it <strong>ground (0 V)</strong>. All other voltages are quoted relative to it. It is the "sea level" everyone agrees on so nobody argues about heights.

Kinds of ground, they all sound alike but gossip differently:
• <strong>Signal ground / circuit common</strong>: the 0 V rail on your board. The battery's negative terminal, usually.
• <strong>Chassis ground</strong>: the metal case.
• <strong>Earth ground</strong>: a real connection to the planet via a rod or the building's wiring. Only matters for mains-powered gear and lightning safety.

Here is the shock: a battery-powered circuit has no earth connection at all, and works fine. "Ground" there is just its negative rail.

Golden rules:
• <strong>Connect the grounds</strong> of everything that talks together. Two boards sharing a signal wire but not a ground = the signal has no reference, so nonsense or nothing. It is two people shouting in different time zones.
• Every current has to <strong>return</strong> to its source. Think of the return path as half the circuit. Nobody gets to leave town and never come back.
• Keep high-current return paths away from sensitive ones. A motor's return current flowing in a thin ground wire creates a voltage drop (V = I R), which shifts the "zero" for your sensor. The loud neighbor shakes the whole floor. Fix: <strong>star ground</strong>, where power and sensitive grounds meet at a single point.
• Ground loops: two ground paths between devices form a loop that picks up hum, like a gossip antenna.

Handy numbers: 5 A of motor current through 0.1 Ohm of wire drops 0.5 V. That is plenty to confuse a 3.3 V logic input.

Multimeter tip: put the black probe on circuit ground and red on the point to measure. If the readings seem weird, you are probably not on the ground you think you are.`,
      memory: 'Ground = sea level for voltage. Every height is "above sea level". Two islands with different sea levels cannot compare heights, and they will gossip nonsense about each other.',
      examTip: 'When two devices misbehave when connected, check the shared ground FIRST. It is the number one hidden cause in hobby electronics. The usual suspect.',
      tryTip: 'Power an LED from a pin of one board but give it the ground of another board that is NOT connected to the first. It will not light. Join the grounds and it does. Instant lesson.',
      facts: ["Ground = 0 V reference", "Battery circuits need no earth", "Connect grounds of linked devices", "Star ground for clean measurements", "5 A over 0.1 Ohm = 0.5 V drop", "Return path matters"]
    },
    {
      id: 'reading-schematics', title: 'Reading Schematics and Datasheets', tags: ['basics', 'build'],
      chain: ["Schematic = a map of connections", "Symbols for parts", "Names like R1, C2, U1", "Nets connect pins", "Datasheet is the manual"],
      blurb: 'Okay, so a schematic is a subway map for electrons. It shows who connects to whom, not where anyone lives. And every chip comes with its own rulebook called the datasheet, which is where all the real tea is hiding.',
      detail: `A <strong>schematic</strong> shows how parts connect, not where they sit. It is the group chat diagram, not the seating chart.

Symbols you will see:
• Resistor: zig-zag (US) or box (IEC). Capacitor: two parallel lines (polarized one has a +). Inductor: coils.
• Diode: triangle and bar (current goes the triangle way). LED: diode with arrows, because it is the one that shines.
• Transistors: BJT has base, collector, emitter. MOSFET has gate, drain, source.
• Ground: three lines or a downward triangle. Power rails: labeled +5V, +3V3, VCC.
• Op-amp: triangle with + and - inputs.

<strong>Reference designators</strong>, the name tags at the party: R = resistor, C = capacitor, L = inductor, D = diode, Q = transistor, U = integrated circuit, J = connector, SW = switch, Y = crystal. Numbers identify the instance: R1, R2, U1.

<strong>Nets</strong>: wires that touch are one net, one friend group. Labels with the same name are connected even without a drawn line. Dots show a junction. Crossing wires without a dot do NOT connect, they just walk past each other awkwardly.

<strong>Datasheet</strong>: the gold-mine PDF for each chip. Read these first:
1. <strong>Absolute maximum ratings</strong>: exceed and it dies. This is the "do not push me" line.
2. <strong>Recommended operating conditions</strong>: where it works properly and stays happy.
3. <strong>Pinout</strong> and pin 1 marking (a dot or notch).
4. <strong>Typical application circuit</strong>: a free starting design, basically the cheat sheet.
5. Electrical characteristics: noise, speed, current.

Rules of thumb: pin numbers go counter-clockwise from the notch when viewed from above. Always confirm by looking at the datasheet's pinout, not memory. Memory lies.

Tools: KiCad (free) draws schematics and turns them into circuit boards.`,
      memory: 'Schematic = subway map (connections only). Layout = the real street map. Datasheet = the manual that tells you what the stops are for.',
      examTip: 'Absolute maximum ratings are NOT operating values. Staying just below them is still unsafe over time. Living on the edge shortens your chip\'s life.',
      tryTip: 'Download the datasheet for a 555 timer or an ATmega328P. Find the pinout, the supply voltage range, and the maximum current per pin. Write them down. Congrats, you now read chip gossip.',
      facts: ["R, C, L, D, Q, U, J, SW", "Dot = junction", "Crossing without a dot: not connected", "Read absolute max ratings", "Pin 1 has a dot or notch", "KiCad is free"]
    }
  ]
},
{
  id: 'components', icon: '🔩', title: 'Components',
  subtitle: 'The parts bin: what each one does, how to size it, and where it bites.',
  concepts: [
    {
      id: 'resistors', title: 'Resistors', tags: ['comp'],
      chain: ["Limits current", "Color bands show value", "Standard E12 values", "Tolerance and wattage", "Pull-ups and dividers"],
      blurb: 'Okay, so the resistor is the bouncer of every circuit. There are dozens on your board, they never get credit, and without them everything else fries itself. Quiet heroes, total gossip magnets.',
      detail: `Okay, so here is the tea on the resistor. It opposes current, and the law of the land is <strong>V = I R</strong>. Units: ohms (Ohm), kOhm (10^3, a thousand), MOhm (10^6, a million). Think of it as a narrow hallway at a party: the more narrow, the fewer electrons squeeze through per second.

<strong>The color code</strong> (resistors are too tiny to print numbers on, so they wear stripes like a gossip magazine cover). Digits: <strong>black 0, brown 1, red 2, orange 3, yellow 4, green 5, blue 6, violet 7, grey 8, white 9</strong>.
• 4-band: the first two bands are digits, the third is the multiplier (it literally tells you how many zeros to tack on), the fourth is tolerance (gold 5%, silver 10%).
• Brown-black-red-gold = 1, 0, x100 = <strong>1 kOhm, 5%</strong>. Easy.
• Yellow-violet-orange = 4, 7, x1000 = 47 kOhm. Plot twist: orange does not mean "3 ohms", it means three zeros.
• 5-band (the precision snob) has three digits, a multiplier, then tolerance (brown 1%).

<strong>Standard values (E12 series)</strong>: 10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82 (times powers of 10). Each one is about 20% above the last, because factories refuse to make every number under the sun. E24 and E96 are the fancier menus with more steps for precision work.

<strong>Power rating</strong>: the common through-hole part is 1/4 W (0.25 W), SMD 0402 is about 1/16 W, 0603 about 1/10 W. House rule: keep the real dissipation to half the rating, unless you enjoy the smell of burnt resistor.

What they do all day (the juicy résumé):
• <strong>Current limiting</strong> (babysitting LEDs so they do not burn out from excitement).
• <strong>Pull-up / pull-down</strong>: 4.7 to 10 kOhm to hold a pin at a known level, so it stops daydreaming.
• <strong>Voltage dividers</strong>.
• <strong>Series damping</strong> on fast signals (33 to 100 Ohm), a chill pill for jumpy edges.
• <strong>Gate resistors</strong> on MOSFETs.

Real-world drama: tolerance (a 5% 1 kOhm can be anywhere from 950 to 1,050, nobody is perfect), temperature drift, and the noise they make: <strong>thermal noise V = sqrt(4 k T R B)</strong>. Even a resistor sitting still mutters under its breath. That is why precision analog picks low-value or metal film resistors.

The variable ones: <strong>potentiometers</strong> (knobs, 3 terminals, they act as dividers) and <strong>trimmers</strong> (tiny pots you set once with a screwdriver and never speak of again).

The sensor cousins: thermistors (temperature) and LDRs (light), which are resistors that gossip about the weather.`,
      memory: 'Color code: "Bad Boys Run Over Yellow Gardens But Violet Gets Wet": Black, Brown, Red, Orange, Yellow, Green, Blue, Violet, Grey, White. 0 to 9. And the third band is just a count of zeros, nothing fancier.',
      examTip: 'Okay, the classic trap: read the third band as "number of zeros". Orange means three zeros, not "3 ohms". Examiners love this one, do not give them the satisfaction.',
      tryTip: 'Grab 5 resistors from a mixed bag. Read the stripes, call your shot on the value, then check with a multimeter. Inside tolerance? If not, you probably read the bands backwards, and honestly, we have all been there.',
      facts: ["Black 0 to white 9", "Brown-black-red = 1 kOhm", "E12: 10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82", "Gold = 5%, brown = 1%", "1/4 W typical", "Pull-ups: 4.7 to 10 kOhm"]
    },
    {
      id: 'capacitors', title: 'Capacitors', tags: ['comp'],
      chain: ["Stores charge", "Blocks DC, passes AC", "Decoupling keeps rails steady", "Filtering and timing", "Watch the polarity"],
      blurb: 'Okay, so the capacitor is a tiny emotional-support water tank for your circuit. It smooths power, eats noise and sets timing. Put one in the wrong spot and your chip resets at random like it saw a ghost.',
      detail: `Okay, so <strong>C = Q / V</strong> (farads). It stores charge like a bucket stores water. Real parts live in pF (10^-12), nF (10^-9) and uF (10^-6), because a full farad is absurdly huge.

Meet the cast:
• <strong>Ceramic</strong> (MLCC): small, non-polar, 1 pF to 100 uF. The decoupling darling. The tea: high-value ceramics quietly lose much of their capacity when they sit at their rated DC voltage. They advertise one number and deliver another.
• <strong>Electrolytic</strong>: big values (1 uF to thousands), <strong>polarized</strong>. Plug it in backwards and it can pop or vent. The stripe marks the negative side. Drama queen with a pressure valve.
• <strong>Tantalum</strong>: compact, polarized, and it absolutely hates surges.
• <strong>Film</strong>: precise, stable, the audio and timing snob.
• <strong>Supercapacitors</strong>: farads of capacity at low voltage. The bucket that thinks it is a battery.

<strong>Impedance</strong> (how hard it resists AC): X_c = 1 / (2 pi f C). A 100 nF cap at 1 kHz: 1,592 Ohm. At 1 MHz: 1.6 Ohm. Plot twist: the faster the signal wiggles, the more the cap just waves it through like a short.

<strong>Decoupling (bypass) capacitors</strong>: this is the big one. Put <strong>100 nF</strong> (0.1 uF) as close as you can to every IC's power pin. When the chip switches it gulps current in a sudden burst, and without a nearby cap the supply voltage dips and the chip panics. The cap hands over the gulp instantly. Add 10 uF nearby for the bigger bumps.

Side hustles:
• <strong>Smoothing</strong> in power supplies (big electrolytics).
• <strong>Coupling</strong>: lets AC signals through and blocks the DC offset (like an audio input).
• <strong>Timing</strong>: RC delays, oscillators (tau = R C).
• <strong>Energy</strong>: E = (1/2) C V^2. 1,000 uF at 12 V stores 0.072 J.

Safety, no jokes here: big charged capacitors (camera flashes, power supplies) can hold lethal charge long after the power is off. Discharge before touching.

Voltage rating: pick at least 1.5 to 2 times the real voltage, so it is never running at its limit.`,
      memory: 'Capacitor = a tiny bucket that fills and empties fast. Parked next to a chip, it is the water tank that keeps the tap from sputtering when everyone flushes at once.',
      examTip: 'Always check the stripe on an electrolytic and the voltage rating. A reversed or underrated cap does not fail quietly, it fails loudly and everybody hears about it.',
      tryTip: 'Charge a 1000 uF cap from a 5 V supply through a 10 kOhm resistor while you watch a meter. The time to reach about 3.2 V (63%) is tau = 10 s. Watch the gossip spread slowly.',
      facts: ["C = Q / V", "Xc = 1 / (2 pi f C)", "100 nF decoupling at each IC", "Electrolytics are polarized", "Energy = (1/2) C V^2", "Rated voltage 1.5 to 2x"]
    },
    {
      id: 'inductors', title: 'Inductors and Coils', tags: ['comp'],
      chain: ["Coil stores energy in a field", "Resists change in current", "V = L di/dt", "Back-EMF spikes", "Flyback diode tames it"],
      blurb: 'Okay, so the inductor is the capacitor\'s moody twin. It hates sudden changes in current, and if you cut its current abruptly it bites back with a voltage spike. Holds grudges, loudly.',
      detail: `Okay, so an <strong>inductor</strong> is just a coil of wire. Current makes a magnetic field, and the field stores energy: <strong>E = (1/2) L I^2</strong>. Inductance L is in henries (H, usually mH or uH).

The golden rule: <strong>V = L x di/dt</strong>. Translation: it opposes <em>changes</em> in current. It does not care about the current, it cares about the drama.
• Steady current: it acts like a plain wire (just the wire's own resistance). Boring day, no complaints.
• Fast-changing current: it pushes back hard. <strong>X_L = 2 pi f L</strong>. A 10 mH coil at 1 kHz: 63 Ohm. At 100 kHz: 6.3 kOhm.

Plot twist, the mirror of the capacitor: inductors pass DC and block fast AC.

<strong>Back-EMF and flyback</strong> (the revenge arc): suddenly switch off a coil that was carrying current (relay, motor, solenoid) and di/dt becomes enormous, so the voltage spikes to hundreds of volts in the opposite direction. That spike can murder a transistor in one go.
• The fix: a <strong>flyback (freewheel) diode</strong> across the coil, reverse-biased in normal use. It hands the angry current a safe path to vent.

Where inductors work for a living:
• <strong>Switching power supplies</strong>: the inductor stores energy then releases it (buck and boost converters).
• <strong>Filters</strong> and <strong>chokes</strong> that block high-frequency noise on power lines.
• <strong>Resonant circuits</strong> with a capacitor (radio tuners).
• <strong>Transformers</strong>: two coils sharing a core, whispering across the gap.
• <strong>Motors and relays</strong> are secretly big inductors.
• <strong>Wireless charging</strong> and antennas.

Real-world drama: inductors saturate (lose their inductance) if current goes past their rating, and they come with their own resistance and parasitic capacitance. Ferrite beads are lossy inductors that soak up noise and turn it into heat.

Time constant of an RL circuit: tau = L / R.`,
      memory: 'Inductor = a heavy flywheel for current. Hard to speed up, hard to stop, and it throws a tantrum with a spike if you slam the brakes.',
      examTip: 'Every relay, motor or solenoid driven by a transistor needs a flyback diode. No exceptions, unless the driver chip already has one built in. Skip it and the coil will take its revenge on your transistor.',
      tryTip: 'Look at a relay module and find the tiny diode across the coil terminals. That is the flyback diode, the unsung bodyguard. Check that the stripe faces the + side.',
      facts: ["E = (1/2) L I^2", "V = L di/dt", "X_L = 2 pi f L", "Passes DC, blocks fast AC", "Flyback diode protects switches", "Saturates above rated current"]
    },
    {
      id: 'diodes-leds', title: 'Diodes, LEDs and Zeners', tags: ['comp'],
      chain: ["One-way valve for current", "Forward drop about 0.7 V", "LEDs make light", "Zener clamps voltage", "Schottky is fast and low-drop"],
      blurb: 'Okay, so a diode is a one-way street for current. Stack that single trick and you get rectifiers, protection and light. Not bad for something that only knows one direction.',
      detail: `Okay, so a <strong>diode</strong> conducts when the anode is more positive than the cathode (the stripe side) and blocks the other way. A bouncer with a very strict guest list.

<strong>Forward voltage drop (Vf)</strong>, the toll you pay to get through:
• Silicon (1N4148, 1N4007): about <strong>0.6 to 0.7 V</strong>.
• <strong>Schottky</strong> (1N5819): about 0.2 to 0.4 V. Faster, lower loss, but the tea is it leaks more in reverse.
• <strong>LEDs</strong>: red about 1.8 to 2.0 V, yellow/green 2.0 to 2.2 V, blue/white about 3.0 to 3.3 V.

Juicy bit: the current is exponential in voltage. A tiny extra bit of voltage means a giant jump in current. That is exactly why you control LEDs by <strong>current</strong> (with a resistor), never by voltage.

<strong>Reverse breakdown</strong>: a normal diode holds the line up to its rated reverse voltage (1N4007: 1,000 V, 1N4148: 100 V), then it gives up.

<strong>Zener diode</strong>: built to break down on purpose at a set voltage (3.3 V, 5.1 V...) and hold it there. Use it as a simple voltage reference or to clamp inputs. A diode that cracks exactly where you tell it to.

Jobs on the résumé:
• <strong>Rectifier</strong> (AC to DC).
• <strong>Reverse-polarity protection</strong>: a diode in series with the supply (costs you 0.7 V), or better a P-MOSFET.
• <strong>Flyback</strong> across coils (hello again, inductors).
• <strong>ESD / overvoltage clamps</strong> (TVS diodes).
• <strong>OR-ing</strong> two power sources.
• <strong>Photodiodes</strong> turn light into current. <strong>Laser diodes</strong> go the other way and emit light.

LED gossip:
• Brightness follows current: 1 to 20 mA is plenty indoors.
• The longer leg is the anode (+).
• Always a series resistor. Many LEDs on a microcontroller each get their own, no sharing.
• They are current-driven, so constant-current drivers beat resistors for precise lighting.

Laser safety, serious face: even small laser diodes can blind. Never point at anyone.`,
      memory: 'Diode = a one-way turnstile. The triangle points the way current may go, the bar is the wall that stops it coming back.',
      examTip: 'The stripe marks the CATHODE on a diode, and the flat side or shorter leg on an LED. When in doubt, check the datasheet or test with the meter\'s diode mode before you guess.',
      tryTip: 'Set a multimeter to diode mode and touch the probes across a 1N4148. One direction reads about 0.6 V, the other shows OL (open). Congrats, you just outed its polarity.',
      facts: ["Silicon Vf about 0.7 V", "Schottky Vf about 0.3 V", "Red LED about 2 V, blue about 3.2 V", "Stripe = cathode", "Zener holds a set voltage", "Always use a series resistor with LEDs"]
    },
    {
      id: 'bjt-transistors', title: 'Bipolar Transistors (BJT)', tags: ['comp'],
      chain: ["Small base current", "Controls big collector current", "Gain beta about 100", "As a switch: saturate it", "Base resistor is a must"],
      blurb: 'Okay, so the BJT is the little amplifier that started the digital age. A trickle of current into the base opens a big tap between collector and emitter. Small whisper, big shout.',
      detail: `Okay, so a <strong>BJT</strong> has three legs: <strong>B</strong>ase, <strong>C</strong>ollector, <strong>E</strong>mitter. NPN (like 2N2222, BC547) is the common kind: current flows from C to E when the base gets enough current.

<strong>Current gain</strong>: I_C = beta x I_B, with beta (hFE) typically 100 to 300. The tea: it varies a lot from part to part, so never trust it too much. The base-emitter junction is secretly a diode, so V_BE is about <strong>0.7 V</strong>.

<strong>As an amplifier</strong>: a small signal at the base becomes a bigger copy at the collector. The rumor gets louder every time it is retold.

<strong>As a switch</strong> (the main gig for microcontroller projects):
• Drive the base hard enough to <strong>saturate</strong> it: V_CE drops to about 0.2 V, like a closed switch.
• House rule: use a "forced beta" of about <strong>10</strong>. I_B = I_C / 10.

Worked example: switch a 100 mA relay or LED strip from a 5 V pin.
• I_B = 100 mA / 10 = 10 mA.
• R_B = (5 - 0.7) / 0.01 = <strong>430 Ohm</strong>. Use 470 Ohm (about 9 mA).
• Put the load between +V and the collector, emitter to ground (low-side switch). Add a flyback diode for coils.

Reality check: a microcontroller pin gives maybe 20 mA, so a BJT lets that tiny pin boss around currents up to several hundred mA (2N2222: 600 mA max, BC547: 100 mA).

Power: P = V_CE x I_C. Saturated: 0.2 V x 0.1 A = 20 mW. Barely warm, nobody sweats.

PNP transistors are the mirror image (they switch the high side).

BJT vs MOSFET, the rivalry: BJTs are current-controlled and need a base current to stay on. MOSFETs are voltage-controlled and draw almost none, so they dominate in power switching.

Darlington pairs (like TIP120, ULN2003) give huge gain, but the plot twist is they drop about 1 V.`,
      memory: 'BJT = a tap whose handle is turned by a little current. The collector current is beta times the base trickle.',
      examTip: 'Never wire a BJT base straight to a pin without a resistor. The B-E diode will happily gulp huge current, and then either the pin or the transistor dies. Resistor, always.',
      tryTip: 'Breadboard an NPN switch: 470 Ohm from a 5 V pin to the base, LED + 330 Ohm from 5 V to the collector, emitter to ground. Toggle the pin and watch the LED blink on a trickle of current.',
      facts: ["Ic = beta x Ib", "VBE about 0.7 V", "Forced beta about 10 for switching", "Saturated VCE about 0.2 V", "2N2222 up to 600 mA", "Flyback diode for coils"]
    },
    {
      id: 'mosfets', title: 'MOSFETs: The Power Switch', tags: ['comp'],
      chain: ["Gate voltage opens the channel", "Almost no gate current", "Vgs threshold", "Rds(on) sets the loss", "Logic-level types for 3.3 or 5 V"],
      blurb: 'Okay, so the MOSFET is the workhorse of modern power electronics. A voltage on the gate flips it on, and it can have a resistance of a few milliohms. Basically a bouncer that works for free.',
      detail: `Okay, so a <strong>MOSFET</strong> has <strong>G</strong>ate, <strong>D</strong>rain, <strong>S</strong>ource. Put voltage on the gate and it builds a conducting channel between drain and source. No steady gate current at all (just a tiny capacitor charging up). It sips, it does not gulp.

N-channel is the common one: gate higher than source turns it on.

Key specs, read these before you fall in love:
• <strong>V_GS(th)</strong>: the gate voltage where it STARTS to conduct. Plot twist: this is NOT the voltage where it is fully on. Rookies mix this up constantly.
• <strong>R_DS(on)</strong>: the on-resistance, measured at a specified V_GS. Smaller is better.
• <strong>I_D</strong>, <strong>V_DS(max)</strong>: the current and voltage limits.

<strong>Logic-level MOSFETs</strong> (IRLZ44N, AO3400, many SOT-23 parts) are fully on at a 4.5 V or even 2.5 to 3.3 V gate. Regular ones (like the IRF540) need about 10 V and will NOT switch properly from a 3.3 V pin. They just sit there half on, sweating.

Loss: <strong>P = I^2 x R_DS(on)</strong>.
• 10 A through 10 mOhm = <strong>1 W</strong>. Fine with a small heatsink.
• 10 A through a half-on MOSFET at 0.5 Ohm: 50 W, instant smoke. Moral of the story: drive the gate fully on or fully off, no lukewarm commitments.

Good habits:
• A <strong>gate resistor</strong> (100 Ohm) to calm ringing.
• A <strong>pull-down</strong> (10 kOhm gate to source) so it stays off when the pin floats at boot.
• <strong>Flyback diode</strong> for coil loads.
• Body diode: MOSFETs have a built-in diode from source to drain. It conducts when things go backwards, whether you invited it or not.

Typical jobs: motor drivers, LED strips, battery switches, buck converters, <strong>H-bridges</strong>.

High-side switching needs a P-channel or a gate driver. Low-side (load between supply and drain) with an N-channel is the beginner-friendly option.

Static warning: MOSFET gates are fragile to ESD. Handle with care, they faint easily.`,
      memory: 'MOSFET = a valve operated by voltage, not by current. Nobody has to keep pushing to hold it open, so it sips almost no power to stay on.',
      examTip: 'Check R_DS(on) at YOUR gate voltage. A part rated "10 mOhm at 10 V" may be 100 times worse at 3.3 V, or not really on at all. The datasheet headline lies by omission.',
      tryTip: 'Use a logic-level N-MOSFET (like an IRLZ44N or AO3400 breakout) to switch a 12 V LED strip from a 3.3 V pin. Add a 10 kOhm pull-down on the gate so it behaves at boot.',
      facts: ["Gate voltage controls the channel", "Rds(on) in milliohms", "Logic-level: on at 3.3 to 5 V", "P = I^2 Rds(on)", "Pull-down on the gate", "Body diode inside"]
    },
    {
      id: 'op-amp-circuits', title: 'Op-Amp Circuits', tags: ['comp', 'signal'],
      chain: ["Two inputs, high gain", "Negative feedback sets gain", "Buffer: gain of 1", "Amplifier: 1 + Rf/Rg", "Comparator: no feedback"],
      blurb: 'Okay, so the op-amp is a chip with one obsession: it adjusts its output until its two inputs match. Add a few resistors and it turns into an amplifier, filter, buffer or comparator. One personality, many costumes.',
      detail: `Okay, so here are the <strong>ideal rules</strong> (with negative feedback): the inputs draw no current, and the output moves until <strong>V+ = V-</strong>. That is the whole personality. It cannot stand disagreement between its inputs.

<strong>The costume changes</strong>:
• <strong>Voltage follower (buffer)</strong>: output wired to the - input, signal into +. Gain 1. Great for shielding a high-impedance sensor from a pushy load.
• <strong>Non-inverting amplifier</strong>: gain <strong>1 + Rf / Rg</strong>. 90 kOhm and 10 kOhm: gain 10.
• <strong>Inverting amplifier</strong>: gain <strong>-Rf / Rin</strong>. Flips the sign, a total contrarian.
• <strong>Summing amplifier</strong>: adds several signals (audio mixers, DACs).
• <strong>Difference amplifier / in-amp</strong>: amplifies the difference between two inputs. The EEG hero (see the Neuro course, it is the star there).
• <strong>Integrator and differentiator</strong> with a capacitor.
• <strong>Active filters</strong>: filters with gain and a sharp slope (Sallen-Key).
• <strong>Comparator</strong>: NO feedback. The output swings to the positive or negative rail depending on which input is bigger. That is a 1-bit ADC. Add feedback to a comparator for hysteresis (<strong>Schmitt trigger</strong>) and it stops chattering like a nervous gossip.

Real limits, the fine print:
• <strong>Supply rails</strong>: the output cannot exceed them. A 3.3 V op-amp can't output 5 V, no matter how hard it believes in itself. Rail-to-rail types come close.
• <strong>Gain-bandwidth product</strong>: gain x bandwidth is about constant. 1 MHz GBW and a gain of 100 gives about 10 kHz of bandwidth. Plot twist: more gain, less speed.
• <strong>Slew rate</strong> (V per microsecond) limits how fast big signals can change.
• <strong>Input offset</strong> and <strong>noise</strong> matter when the signals are tiny.
• Single-supply designs bias the signal at half supply (a virtual ground).

Popular parts: LM358, MCP6002, TL072, OPA2340. For precision, pick low-offset parts.`,
      memory: 'Op-amp = an eager employee: it keeps adjusting the output until the two inputs agree. Resistors tell the employee how much of the output to listen to.',
      examTip: 'Check the supply and rail limits first. If your output is "stuck" at the top or bottom, the amplifier is saturated, usually because the gain is too high or the offset is off. It is not broken, it is just maxed out.',
      tryTip: 'Build a non-inverting amplifier with an LM358 and a 9 V battery: Rf = 10 kOhm, Rg = 1 kOhm (gain 11). Feed 0.1 V from a divider and measure about 1.1 V out. Small whisper in, loud shout out.',
      facts: ["V+ = V- with feedback", "Non-inverting: 1 + Rf/Rg", "Inverting: -Rf/Rin", "Buffer: gain 1", "Comparator: no feedback", "GBW limits bandwidth"]
    },
    {
      id: 'sensors-actuators', title: 'Sensors and Actuators', tags: ['comp'],
      chain: ["Sensors turn the world into voltage", "Thermistor, LDR, Hall", "Digital sensors speak I2C or SPI", "Actuators turn signals into motion", "Motors, servos, relays, buzzers"],
      blurb: 'Okay, so sensors are the eyes and ears and actuators are the muscles. Pick the right ones and a bare microcontroller turns into a thermostat, a robot or a plant waterer. Nosy and strong, a great combo.',
      detail: `<strong>Sensors</strong> (the nosy input crowd)
• <strong>Thermistor (NTC)</strong>: resistance falls as temperature rises. Use it in a divider. 10 kOhm at 25 C is common.
• <strong>LDR</strong> (photoresistor): resistance falls in light. Cheap light sensing (slow, not precise, but it gets the gist).
• <strong>Hall sensor</strong>: detects magnetic fields (speed sensing, position).
• <strong>Ultrasonic (HC-SR04)</strong>: shouts a ping, times the echo. <strong>Distance = (343 m/s x time) / 2</strong>. The divide by 2 is because the sound goes there AND back. A 5.8 ms echo = 1 m. Range about 2 cm to 4 m.
• <strong>IR distance / line sensors</strong>: reflection-based.
• <strong>IMU</strong> (accelerometer and gyro, e.g. MPU-6050): motion and tilt, via I2C.
• <strong>Temperature/humidity</strong> digital (DHT22, BME280).
• <strong>Strain gauge, pressure, gas, pulse oximeter</strong>, and more.
• <strong>Electrodes</strong> for biosignals (needs a precision front end).

<strong>Actuators</strong> (the doers)
• <strong>LEDs, buzzers, displays</strong>.
• <strong>DC motors</strong>, <strong>servos</strong>, <strong>stepper motors</strong>.
• <strong>Relays</strong>: an electromagnet flips a switch, keeping low power and high power apart. The click means it is working, and also that it is dramatic.
• <strong>Solenoids</strong>, <strong>pumps</strong>, <strong>heaters</strong>.

<strong>How they talk (interfaces)</strong>:
• <strong>Analog</strong> (voltage): read it with an ADC.
• <strong>Digital</strong>: I2C, SPI, UART, one-wire.
• <strong>Pulse/PWM</strong>: servos, ultrasonic timing.

Choosing one, the checklist: needed range, accuracy, speed, supply voltage (3.3 V vs 5 V), interface, and power draw.

Calibration, the reality check: raw readings need converting into units. Measure two known points (cold and hot) and fit a line (see Math: linear functions).

Check datasheets for the supply voltage. Plugging a 3.3 V sensor into 5 V logic can destroy it. Sensors are sensitive, who knew.`,
      memory: 'Sensor = ear and eye, turns the world into a voltage. Actuator = hand and leg, turns a command into motion.',
      examTip: 'Sensor output is almost never in the units you want. Plan for calibration, and for noise filtering (averaging), because raw readings gossip a lot of nonsense.',
      tryTip: 'Wire an LDR and a 10 kOhm resistor as a divider and read it with an analog pin. Print values in light and in shadow. Plot the two readings and pick a threshold between them.',
      facts: ["NTC: resistance falls with heat", "HC-SR04: d = 343 t / 2", "Relay isolates power", "IMU = accel + gyro", "Check 3.3 V vs 5 V", "Calibrate with two known points"]
    },
    {
      id: 'regulators-batteries', title: 'Regulators and Batteries', tags: ['comp', 'build'],
      chain: ["Batteries sag as they drain", "Regulators hold a steady voltage", "Linear (LDO): simple, wasteful", "Buck: efficient, noisier", "Size for current and heat"],
      blurb: 'Okay, so this is where the power comes from, and how you squeeze exactly 3.3 V out of a battery that keeps changing its mind. Batteries are flaky. Regulators are the friend who keeps them in line.',
      detail: `<strong>Battery basics</strong> (meet the flaky ones)
• <strong>Alkaline AA</strong>: 1.5 V (it slides down to about 1.0 V), about 2,500 mAh.
• <strong>NiMH</strong>: 1.2 V, rechargeable, 1,500 to 2,500 mAh.
• <strong>LiPo / Li-ion</strong>: <strong>3.7 V nominal, 4.2 V full, protect at about 3.0 V</strong>. Lots of energy, but the tea is it can catch fire if punctured, overcharged or shorted. Always use a protection circuit and a proper charger. No shortcuts here.
• <strong>Coin cell</strong> (CR2032): 3 V, about 220 mAh, tiny current only.

Battery life estimate: <strong>hours = capacity (mAh) / current (mA)</strong>. 1,000 mAh at 50 mA = 20 h. Add a 20% safety margin for aging, because batteries get old and cranky.

<strong>C-rate</strong>: a 1,000 mAh battery rated "2C" can supply 2 A.

<strong>Linear regulators (LDO)</strong>: 7805 (5 V), AMS1117-3.3, MCP1700. Simple and quiet, but the juicy catch is that every extra volt becomes <strong>heat</strong>: <strong>P = (Vin - Vout) x I</strong>.
• 12 V to 5 V at 200 mA: 7 V x 0.2 A = <strong>1.4 W</strong>. It gets very hot. Burn notice.
• <strong>Dropout</strong>: the minimum Vin - Vout it needs to work. A 7805 needs about 2 V. LDOs only need 0.1 to 0.3 V.

<strong>Buck (step-down) switching regulators</strong>: 85 to 95% efficient. The same 12 V to 5 V at 200 mA wastes only about 0.1 W. The drama: they are noisier (switching ripple at 100 kHz to 2 MHz), so filter before sensitive analog parts, or follow with an LDO.
<strong>Boost</strong> steps up. <strong>Buck-boost</strong> does both (handy when the battery sags below the target).

Design checklist:
1. Total current of everything (add a 50% margin).
2. Range of input voltage the battery gives.
3. Heat (linear) or noise (switching).
4. Reverse-polarity protection.
5. A fuse or current limit for safety.

For sensitive biosignal work: battery, then a low-noise LDO. Power cleanliness is part of signal quality, so dirty power means dirty data.`,
      memory: 'Linear regulator = a valve that burns the extra pressure as heat. Buck converter = a clever pump that only takes what is needed.',
      examTip: 'The 7805 is wasteful from high inputs. If the drop is more than a few volts and the current is over 100 mA, skip it and use a buck module instead.',
      tryTip: 'Compute the heat before wiring: Vin = 9 V, Vout = 5 V, I = 150 mA through a 7805. Heat = 4 x 0.15 = 0.6 W. Feel the part after a minute: warm, exactly as predicted. Math called it.',
      facts: ["LiPo: 3.7 V nominal, 4.2 V full", "Protect at about 3.0 V", "Hours = mAh / mA", "Linear loss = (Vin - Vout) x I", "Buck: 85 to 95% efficient", "7805 dropout about 2 V"]
    }
  ]
},
{
  id: 'circuits', icon: '🔌', title: 'Circuits',
  subtitle: 'Putting parts together: filters, resonance, rectifiers, switches, supplies and logic.',
  concepts: [
    {
      id: 'rc-filters', title: 'RC Circuits and Filters', tags: ['circuit'],
      chain: ["Resistor plus capacitor", "tau = R x C", "Cutoff = 1 / (2 pi R C)", "Low-pass keeps the slow", "High-pass keeps the fast"],
      blurb: 'Okay, so this is the first circuit that actually does something clever. Two cheap parts, one resistor and one capacitor, and suddenly you have a timer, a filter and a smoothing tool. Plot twist: the resistor is the bouncer and the capacitor is the moody sponge.',
      detail: `Okay, so the tea on the <strong>time constant</strong>: <strong>tau = R x C</strong>. The capacitor is a sponge, the resistor is how narrow the tap is. A capacitor charging through R hits 63% in 1 tau and about 99% in 5 tau. Slow filler, but it always finishes.
• 10 kOhm x 100 uF = 1 s. Easy gossip math.

<strong>Cutoff frequency</strong> (the party door where the signal gets judged): <strong>f_c = 1 / (2 pi R C)</strong>. Right there the output drops to 70.7% (-3 dB). Not dead, just side-eyed.
• R = 1.6 kOhm, C = 100 nF: f_c = 1 / (2 x 3.1416 x 1600 x 0.0000001) = <strong>995 Hz</strong>.

<strong>Low-pass</strong>: R in series, C to ground. The slow, chill signals stroll through. The fast, jittery ones get dumped to ground. Used to remove noise, smooth PWM (pulse-width modulation, a fast on-off signal) into a DC level, and anti-alias before an ADC (the chip that turns voltage into numbers).

<strong>High-pass</strong>: C in series, R to ground. Blocks DC and slow drift, the lazy stuff, and only lets fast changes gossip through. Used for AC coupling and removing offset.

The slope, aka how fast the bouncer gets strict: a single RC rolls off at <strong>20 dB per decade</strong> (the output halves each time frequency doubles, far past cutoff). Want a harsher bouncer? Chain stages or use active filters for steeper roll-off.

<strong>Band-pass</strong>: mash a high-pass and a low-pass together and only the middle crowd gets in (EEG: 0.5 to 40 Hz). <strong>Notch</strong>: kicks out exactly one frequency, the annoying one (50 or 60 Hz mains hum).

<strong>PWM to analog</strong>: PWM at 490 Hz through R = 10 kOhm, C = 10 uF (f_c = 1.6 Hz) gives a steady DC voltage equal to the duty cycle times Vcc. Ripple is tiny because 490 Hz is way above the cutoff, so the capacitor basically ignores the drama.

<strong>Switch debouncing</strong>: a button does not click cleanly, it bounces like a nervous gossip. An RC of about 10 ms calms the contact bounce down.

<strong>Choosing values</strong>: pick C first (standard values are limited), then compute R. Keep R between 1 kOhm and 100 kOhm for general use. Mind the load: the next stage should have a much higher input impedance (how much it resists current draw) than R, or it steals the show.

Tip: filters also delay signals. The phase lag at cutoff is 45 degrees. Nothing is free in this town.`,
      memory: 'Low-pass is a bouncer who lets the slow, chill crowd in while the fast jittery ones bounce off the door. High-pass is the same bouncer in a bad mood, reversed.',
      examTip: 'Okay, trap alert. Cutoff is where the signal is down by 3 dB (70.7%), not where it is completely gone. The slope is gentle, so do not expect a brick wall.',
      tryTip: 'Build an RC low-pass with 1.6 kOhm and 100 nF. Drive it with an audio tone generator on your phone at 200 Hz then 5 kHz, and listen or scope the difference. Watch the high note get muffled. The tea is in the ears.',
      facts: ["tau = R C", "fc = 1 / (2 pi R C)", "1.6k and 100 nF: 995 Hz", "-3 dB at cutoff", "20 dB per decade slope", "5 tau: about 99%"]
    },
    {
      id: 'rlc-resonance', title: 'RLC Resonance', tags: ['circuit'],
      chain: ["Inductor and capacitor trade energy", "They ring at f0", "f0 = 1 / (2 pi sqrt(LC))", "Q sets the sharpness", "Radio tuning uses it"],
      blurb: 'Okay, so an inductor and a capacitor are basically two gossips who keep passing the same secret back and forth like a swing. Find the right rhythm and the swing goes huge. Tune that rhythm and you get a radio station.',
      detail: `Okay, so here is the setup. A coil (inductor) stores energy in a magnetic field. A capacitor stores it in an electric field. Hook them together and the energy sloshes back and forth at a natural frequency, like a pendulum that never gets bored.

<strong>Resonant frequency</strong> (the rhythm they both love): <strong>f_0 = 1 / (2 pi sqrt(L C))</strong>.
• L = 10 mH, C = 1 uF: sqrt(LC) = 1e-4, f_0 = 1 / (2 pi x 1e-4) = <strong>1,592 Hz</strong>.
• Radio: 200 uH and 150 pF resonates near 920 kHz (AM band). That is your favorite talk station, folks.

<strong>Q factor</strong> ("quality"): how sharp and low-loss the resonance is. Think of it as how long the gossip keeps ringing before somebody forgets it. Q = f_0 / bandwidth (for a series RLC, Q = (1/R) sqrt(L/C)). High Q means a narrow, strong peak and low resistance.
• Q = 100 at 1 MHz: bandwidth 10 kHz.

At resonance, the plot twists:
• <strong>Series RLC</strong>: impedance is lowest (just R), so current is maximum. Acts like a band-pass, the door opens only for one frequency.
• <strong>Parallel RLC</strong> (tank circuit): impedance is highest. Used to select a frequency, the pickiest guest list in town.

Where the drama shows up:
• <strong>Radio tuning</strong>: vary C (the old dial) to pick a station.
• <strong>Oscillators</strong> (crystal oscillators resonate mechanically with a Q of 10,000+, the ultimate drama queens).
• <strong>Wireless charging</strong> and RFID, NFC.
• <strong>Band-pass and notch filters</strong>, your RC buddies from before, now with sharper elbows.
• <strong>Metal detectors</strong>.

Caution: resonance can cause voltage spikes much larger than the supply (Q times larger across L or C). Yes, the gossip gets exaggerated every time it is retold. It also explains why long cables with bad connections ring on fast signals.

Related physics: the same equation as a mass on a spring or a pendulum. Resonance in the Physics course. Same gossip, different cast.`,
      memory: 'L and C are two kids on a see-saw passing energy back and forth. Hit the right rhythm (f0) and the see-saw swings sky high from one tiny push.',
      examTip: 'Plot twist: doubling L or C lowers f0 by only a factor of 1.41. Resonance goes with the square root. To halve f0, you need 4 times the L or C.',
      tryTip: 'Use a free simulator (Falstad) to build a series RLC with L = 10 mH, C = 1 uF, R = 10 Ohm. Sweep the source frequency and watch the current peak at 1.6 kHz. That peak is the swing going wild.',
      facts: ["f0 = 1 / (2 pi sqrt(LC))", "10 mH, 1 uF: 1.59 kHz", "Q = f0 / bandwidth", "Series RLC: low impedance at f0", "Parallel RLC: high impedance at f0", "To halve f0, quadruple L or C"]
    },
    {
      id: 'rectifier-supply', title: 'Rectifiers and Linear Supplies', tags: ['circuit'],
      chain: ["Transformer lowers AC", "Diodes flip the negative half", "Capacitor smooths", "Regulator cleans up", "Ripple = I / (f C)"],
      blurb: 'Okay, so how does the wild AC from your wall become the calm DC your gadget wants? Four diodes, a capacitor and a regulator. Plot twist: this recipe has not changed in 70 years and it still works.',
      detail: `Okay, so the cast of a classic linear supply, in order:
1. <strong>Transformer</strong>: the bodyguard. Steps 230 V AC down (say to 12 V RMS) and isolates you from mains.
2. <strong>Rectifier</strong>: the bouncer with a one-way policy. Diodes turn AC into pulsing DC.
3. <strong>Smoothing capacitor</strong>: fills the gaps between pulses like a little reservoir.
4. <strong>Regulator</strong>: the perfectionist. Gives a fixed clean voltage.

<strong>Half-wave</strong>: one diode, passes only positive halves. Throws away half the show. Wasteful.
<strong>Full-wave bridge</strong>: four diodes, uses both halves. Two diodes conduct at a time, so you lose about <strong>1.4 V</strong> in tolls.

Example: 12 V RMS transformer. Peak = 12 x 1.414 = 17 V. After the bridge: 17 - 1.4 = <strong>15.6 V</strong> peak DC.

<strong>Ripple</strong>: the voltage sag between peaks, the capacitor getting thirsty. <strong>dV = I / (f_ripple x C)</strong>. Full-wave doubles the frequency (100 Hz on 50 Hz mains, 120 Hz on 60 Hz), so the capacitor gets refilled twice as often.
• 0.5 A load, 4,700 uF, 100 Hz: dV = 0.5 / (100 x 0.0047) = <strong>1.06 V</strong>.
• Bigger C or smaller load, less ripple. Easy.

Now the picky one: a 7805 regulator needs input above about 7 V at all times, so with ripple, the valley must stay above 7 V. No dipping allowed.

Heat check, and this is the juicy part: 15 V to 5 V at 0.5 A in a 7805 means (15 - 5) x 0.5 = 5 W. All that extra voltage gets burned off as heat. That needs a heatsink.

Why linear supplies survive: very low noise. Great for sensitive analog work. Why they lose: heavy, hot and inefficient compared with switching ones (next).

Safety: the primary side of a transformer is mains. In practice, use certified plug-in adapters and build only on the safe low-voltage side.`,
      memory: 'Bridge rectifier is a revolving door that makes everyone walk the same direction. The capacitor is a reservoir that fills at the peaks and sips in between.',
      examTip: 'Two diode drops in a bridge (about 1.4 V) matter on low-voltage supplies. At 5 V in, it hurts. At 170 V peaks, nobody cares.',
      tryTip: 'Simulate a bridge rectifier in Falstad with a 12 V AC source, 1,000 uF and a 100 Ohm load. Change C to 100 uF and watch the ripple grow ten times. The reservoir ran dry, and everyone noticed.',
      facts: ["Bridge loses about 1.4 V", "12 V RMS peaks at 17 V", "dV = I / (f C)", "Full-wave ripple is 2x mains frequency", "0.5 A, 4700 uF: 1.06 V ripple", "Linear supplies are quiet but hot"]
    },
    {
      id: 'transistor-switching', title: 'Switching Loads with Transistors', tags: ['circuit'],
      chain: ["Pin is too weak", "Transistor does the lifting", "Low-side switch", "Flyback diode on coils", "H-bridge reverses motors"],
      blurb: 'Okay, so your microcontroller pin can give about 20 mA. Your motor wants 2 A. Awkward. Enter the transistor, the middleman who takes a whisper and turns it into a shout.',
      detail: `Okay, so microcontroller pins supply tiny currents (about 20 mA). They are the intern. To drive motors, relays, LED strips, buzzers or solenoids, you hire a <strong>transistor as a switch</strong> to do the heavy lifting.

<strong>Low-side switch</strong> (load to +V, transistor between load and ground):
• N-MOSFET or NPN BJT. Easiest, most common.
• Pin high = transistor on = current flows = load on.

<strong>Parts of a good switch circuit</strong>, the full entourage:
1. <strong>Gate/base resistor</strong>: BJT: (V - 0.7) / (Ic/10). MOSFET: 100 Ohm to limit gate ringing.
2. <strong>Pull-down</strong> (10 kOhm from gate to ground) so it stays off at boot instead of twitching.
3. <strong>Flyback diode</strong> across inductive loads. A coil hates being cut off and screams a voltage spike. The diode catches it.
4. <strong>Shared ground</strong> between the load supply and the microcontroller. Everyone needs the same floor to stand on.
5. Decoupling capacitor near the load for motor noise.

Example: 12 V LED strip at 1 A from a 3.3 V ESP32 pin. Use a logic-level MOSFET (like AO3400 or IRLZ44N). Gate to the pin through 100 Ohm, 10 kOhm pull-down, strip between +12 V and drain, source to ground. Loss: 1 A^2 x 0.03 Ohm = 30 mW. Barely warm. Chef's kiss.

<strong>High-side</strong> (switch the positive): needs a P-MOSFET or a driver. Handy when the load must have a ground at all times.

<strong>H-bridge</strong>: four switches in an H arrangement around a motor. Close two diagonal ones, the motor spins forward. Close the other pair, backward. Plot twist: never close both on one side (shoot-through, a short circuit, the fireworks nobody wanted). Use ready chips: L298N (old, lossy), <strong>DRV8833, TB6612</strong> (efficient, modern).

<strong>Relays</strong>: great for mains or big loads, with isolation. Use a module with an optocoupler and a flyback diode. (Only for low-voltage loads in this course. Mains is for qualified people.)

<strong>Driver ICs</strong>: ULN2003 packs 7 Darlington switches with flyback diodes in one chip. Perfect for stepper motors and relays.

Rule: match the switch to the load current with at least 2x margin.`,
      memory: 'The pin is a whisper. The transistor is a megaphone. The load hears the megaphone, and the pin only has to whisper.',
      examTip: 'Never drive a motor or relay directly from a pin. Back-EMF (the voltage kick from a coil) and current draw can kill the pin or the whole chip.',
      tryTip: 'Switch a small 5 V DC motor with an NPN (2N2222 + 470 Ohm base resistor) and a 1N4007 flyback diode across the motor. Blink it from a pin. Tiny whisper, loud motor.',
      facts: ["Low-side switch is simplest", "Gate resistor + pull-down", "Flyback diode on coils", "H-bridge reverses a motor", "Avoid shoot-through", "ULN2003 has 7 drivers"]
    },
    {
      id: 'amplifier-basics', title: 'Amplifiers: Gain, dB and Classes', tags: ['circuit', 'signal'],
      chain: ["Small signal in", "Bigger copy out", "Gain in dB", "Bandwidth limits", "Power amps trade quality for efficiency"],
      blurb: 'Okay, so an amplifier takes a quiet rumor and shouts it louder without changing a word. Easy to say. It is also the whole field of analog design, and yes, it has drama.',
      detail: `Okay, <strong>gain</strong> = output / input. How many times louder the gossip got. Often written in decibels:
• Voltage gain: <strong>dB = 20 log10(Vout / Vin)</strong>.
• Power gain: dB = 10 log10(Pout / Pin).
• Gain of 10 = 20 dB. 100 = 40 dB. 1,000 = 60 dB. Gain of 2 = about 6 dB. Gain of 1.41 = 3 dB.

<strong>Bandwidth</strong>: the frequency range where gain holds up (down -3 dB at the edges). Here is the tea: an op-amp with 1 MHz gain-bandwidth gives only 100 kHz bandwidth at gain 10, and 10 kHz at gain 100. <strong>More gain costs bandwidth.</strong> You cannot be loud and fast. Pick one, or pay.

<strong>Input and output impedance</strong>: a good voltage amplifier has high input impedance (does not load the source, a great listener) and low output impedance (drives the next stage, a strong speaker). A buffer is all about that.

<strong>Distortion and clipping</strong>: output cannot exceed the supply rails. Push too far and the waveform gets flat tops, like a shout that cracks your voice.

<strong>Power amplifier classes</strong> (audio):
• <strong>Class A</strong>: transistor always conducting. Best sound, about 25 to 30% efficient, runs hot. The diva.
• <strong>Class B / AB</strong>: two transistors share the halves. About 50 to 70% efficient. The tag team.
• <strong>Class D</strong>: switching (PWM-like), 85 to 95% efficient. Tiny, cool. Most modern speakers and phones. The overachiever.

<strong>Noise figure</strong>: how much noise an amplifier adds. Basically, how many rumors it invents itself. Matters for tiny signals like EEG (use low-noise in-amps) and radio (LNA, low-noise amplifier).

<strong>Cascading stages</strong>: gains multiply (or add in dB): 20 dB + 20 dB + 20 dB = 60 dB = 1,000x. But noise and bandwidth cascade too. The telephone game strikes again.

<strong>Feedback</strong> trades gain for stability, accuracy and bandwidth. Almost every real amplifier uses negative feedback, the friend who keeps it honest.

Practical tip: do not use more gain than you need. If you amplify 50 uV EEG by 1,000x you get 50 mV. Another 100x and you hit the rails.`,
      memory: 'Every +20 dB is 10x in voltage. Every +6 dB is 2x. Keep these two and you can read any datasheet like gossip.',
      examTip: 'Gain-bandwidth product is a budget. Spend gain, lose bandwidth. Plan the signal chain with both in mind.',
      tryTip: 'Make an amplifier with gain 11 (Rf = 10 kOhm, Rg = 1 kOhm). Compute dB: 20 log 11 = 20.8 dB. Check the datasheet\'s GBW to find the bandwidth, and see how much speed your volume cost you.',
      facts: ["dB = 20 log10(Vout/Vin)", "10x = 20 dB", "2x = 6 dB", "Gain x bandwidth about constant", "Class D: 85 to 95% efficient", "Clipping at the rails"]
    },
    {
      id: 'switching-supplies', title: 'Switch-Mode Supplies (Buck Converters)', tags: ['circuit'],
      chain: ["Switch on and off very fast", "Inductor stores and releases", "Duty cycle sets output", "D = Vout / Vin", "Efficient but noisy"],
      blurb: 'Okay, so how does a tiny module turn 12 V into 5 V without burning off the difference as heat? It flicks a switch on and off hundreds of thousands of times a second. Very fast, very clever, very twitchy.',
      detail: `Okay, so the linear regulator wastes extra voltage as heat, like pouring good wine down the sink. A <strong>buck converter</strong> is smarter. It chops the input on and off hundreds of thousands of times a second, and uses an inductor and capacitor to average the result.

How it works (step-down):
1. Switch ON: current flows through the inductor to the load, and the inductor stores energy.
2. Switch OFF: the inductor refuses to stop and keeps pushing current (through a diode or a second switch). Inductors hate change, remember?
3. The output capacitor smooths the pulses.

<strong>Duty cycle D</strong> = on-time / period, the share of time the switch is on. In steady state, <strong>Vout = D x Vin</strong>.
• 12 V to 5 V: D = 0.42 (42% on).
• 5 V to 3.3 V: D = 0.66.

Switching frequencies: 100 kHz to 2 MHz. Higher frequency allows a smaller inductor but more switching loss.

<strong>Efficiency</strong>: 85 to 95%. 12 V to 5 V at 1 A: output 5 W. Input about 5.5 W. Loss about 0.5 W, instead of 7 W with a linear regulator. That is the juicy comparison.

Other topologies (the cousins):
• <strong>Boost</strong>: steps up (3.7 V LiPo to 5 V). Vout = Vin / (1 - D).
• <strong>Buck-boost</strong>: either direction. <strong>SEPIC</strong> for in-between.
• <strong>Flyback</strong>: with a transformer, isolated supplies (phone chargers).

Trade-offs, because nothing is free:
• <strong>Ripple and EMI</strong>: switching creates high-frequency noise, the neighbors complain. Needs good layout, short loops and filtering.
• Layout matters: keep the high-current loop (switch, diode, input capacitor) tiny.
• Sensitive analog: either filter the output (LC filter) or follow with an LDO (a quiet linear regulator).

In practice: use ready buck modules (LM2596 style, or small MP1584, TPS62 series) for hobby work.

Safety: isolated mains converters are professional territory.`,
      memory: 'A buck converter is a super fast water wheel that only draws the amount you need. The linear regulator is a tap that dumps the rest down the drain.',
      examTip: 'For EEG and other sensitive analog circuits, switchers can inject noise at their switching frequency. Keep them far away, or post-filter with an LDO.',
      tryTip: 'Compare two 12 V to 5 V converters on the same 300 mA load: a 7805 and a buck module. Touch them after a minute. The 7805 is hot (2.1 W), the buck is barely warm. One is a drama queen, the other is chill.',
      facts: ["Vout = D x Vin (buck)", "12 to 5 V: D = 0.42", "Efficiency 85 to 95%", "Switching 100 kHz to 2 MHz", "Boost: Vout = Vin / (1 - D)", "Layout and EMI matter"]
    },
    {
      id: 'logic-gates', title: 'Logic Gates and Digital Levels', tags: ['circuit'],
      chain: ["Digital = 0 or 1", "AND, OR, NOT", "NAND is universal", "Voltage thresholds define 0 and 1", "3.3 V vs 5 V compatibility"],
      blurb: 'Okay, so every computer ever speaks one language: 1s and 0s, combined by a handful of dead simple gates. Plot twist: all of computing is just gates stacked on gates stacked on gates.',
      detail: `Okay, so a digital signal has only two moods: <strong>low (0)</strong> and <strong>high (1)</strong>. No in-between feelings.

<strong>Basic gates</strong> (truth tables, aka who says yes to what):
• <strong>NOT</strong>: the contrarian. 0 to 1, 1 to 0.
• <strong>AND</strong>: 1 only if both inputs are 1. Needs full agreement.
• <strong>OR</strong>: 1 if either input is 1. Easy to please.
• <strong>NAND</strong>: NOT-AND. 0 only if both are 1.
• <strong>NOR</strong>: NOT-OR.
• <strong>XOR</strong>: 1 if inputs differ. The one who only cares when you disagree. (Used in adders and error checks.)

<strong>NAND (or NOR) is universal</strong>: any logic can be built from NAND gates alone. The tea: one gate to rule them all.

<strong>Binary numbers</strong>: 1 bit = 0 or 1. 8 bits = a byte, values 0 to 255. 1011 binary = 8 + 2 + 1 = 11. <strong>Hex</strong>: 4 bits per digit. 0xFF = 255.

<strong>Voltage levels</strong> (what counts as high and low):
• 5 V TTL: low under 0.8 V, high above 2.0 V.
• 5 V CMOS: low under about 1.5 V, high above about 3.5 V.
• <strong>3.3 V logic</strong>: low under about 0.8 V, high above about 2.0 V.
Between the thresholds is a forbidden zone, the gray area where nobody knows what the chip will do. Do not leave inputs floating there.

<strong>Mixing 3.3 V and 5 V</strong>: a 5 V output into a 3.3 V input can damage it. Awkward and expensive. Use a <strong>level shifter</strong> or a resistor divider (like 1 kOhm and 2 kOhm: 5 V becomes 3.3 V). A 3.3 V output into a 5 V TTL input usually works, but check.

<strong>Adders</strong>: a half adder is an XOR (sum) and an AND (carry). Chain them to add numbers. That is how a CPU adds, and yes, it really is that simple.

<strong>Families</strong>: 74HC (CMOS, 2 to 6 V, popular), 74LVC (low voltage, 1.65 to 5.5 V).

<strong>Open-drain</strong> outputs (I2C) only pull low. They are shy and never push high. A pull-up resistor does the high.

Floating inputs pick up noise and chatter like a gossip with no filter. Tie unused inputs high or low.`,
      memory: 'NAND is "NOT both". NOR is "neither". XOR is "one or the other but not both". Build anything from NAND, like Lego from one brick.',
      examTip: 'Never leave a digital input floating. It can read randomly and even draw extra current. Use a pull-up or pull-down.',
      tryTip: 'Wire two push buttons and a 74HC08 (AND) so an LED lights only when both are pressed. Swap to a 74HC32 (OR) and note how the rule changes. Same buttons, totally different attitude.',
      facts: ["NAND is universal", "Byte = 8 bits = 0 to 255", "5 V TTL: high above 2.0 V", "3.3 V needs level shifting from 5 V", "74HC family", "Do not float inputs"]
    },
    {
      id: 'latches-555', title: 'Latches, Flip-Flops and the 555 Timer', tags: ['circuit'],
      chain: ["Feedback gives memory", "Cross-coupled gates = a latch", "Flip-flop stores 1 bit", "Counters and shift registers", "555 makes pulses"],
      blurb: 'Okay, so how do circuits remember anything? Two gates that argue with each other forever. Plot twist: it is the exact same trick as the genetic toggle switch in the BioChem course.',
      detail: `Okay, the <strong>SR latch</strong>: two NOR gates (or NAND), each output feeding the other's input. Two stable states: Q = 1 or Q = 0. A pulse on <strong>S</strong>et or <strong>R</strong>eset flips it, and here is the juicy part, it <strong>stays</strong> flipped after the pulse. That is a bit of memory built from pure feedback. A grudge, basically.

Same idea as the <strong>genetic toggle switch</strong> (BioChem course): two genes that mute each other, with two stable states. Silicon and biology found the same trick: <strong>mutual inhibition = positive feedback = memory</strong>. Two rivals, one winner at a time, and the winner is remembered.

<strong>D flip-flop</strong>: copies input D to output Q on a clock edge. Stores 1 bit between clock ticks. Eight of them make a byte register.

<strong>Counters</strong>: flip-flops chained, each dividing frequency by 2. 10 stages divide by 1,024 (a 1 MHz clock becomes about 977 Hz).
<strong>Shift registers</strong> (74HC595): turn serial data into parallel outputs. Control 8 LEDs with 3 pins. Pin budget saved.

Metastability: if a signal changes right at the clock edge, a flip-flop may hover between states for a moment, like someone who cannot pick a side in an argument. Synchronizers (two flip-flops in series) handle signals from outside.

<strong>The 555 timer</strong> (1972, still sold by the billions): a comparator pair and a latch. The cockroach of electronics. It will outlive us all.
• <strong>Astable</strong> (oscillator): <strong>f = 1.44 / ((R1 + 2 R2) x C)</strong>. R1 = 1 kOhm, R2 = 10 kOhm, C = 10 uF: f = 1.44 / (21,000 x 0.00001) = <strong>6.9 Hz</strong>. Blink an LED.
• <strong>Monostable</strong> (one-shot): pulse width <strong>T = 1.1 x R x C</strong>. 100 kOhm, 10 uF: 1.1 s.
• Makes PWM, delays, debouncing, tone generation.

<strong>Microcontrollers</strong> have all this built in as timers and registers, but understanding the logic helps debug them.

Real-world: SRAM cells are latches (6 transistors each). A 1 MB cache has 8 million of them. That is a lot of tiny grudges.`,
      memory: 'A latch is two people each holding the other\'s mouth shut. Whoever is winning keeps winning, until someone pushes the reset.',
      examTip: 'Memory needs feedback. Gates without feedback only know the present. A loop gives them a past.',
      tryTip: 'Build a 555 astable with R1 = 1 kOhm, R2 = 10 kOhm, C = 10 uF driving an LED. Compute the frequency first (6.9 Hz), then count blinks per 10 seconds. Math called it, the LED confirms it.',
      facts: ["SR latch holds a bit", "Same idea as the toggle switch", "D flip-flop: 1 bit per clock", "555 astable: 1.44/((R1+2R2)C)", "555 monostable: 1.1 R C", "74HC595 shift register"]
    }
  ]
},
{
  id: 'signals', icon: '📡', title: 'Signals & Communication',
  subtitle: 'How devices talk: analog, digital, PWM, serial buses and radio.',
  concepts: [
    {
      id: 'analog-vs-digital', title: 'Analog vs Digital Signals', tags: ['signal'],
      chain: ["Analog: any value", "Digital: discrete steps", "Noise hurts analog more", "Digital can be restored", "Convert at the edges"],
      blurb: 'Okay, so the real world is a smooth, messy analog drama queen, and computers only speak in 0s and 1s. Plot twist: every sensor and every speaker is a translator keeping these two from fighting.',
      detail: `Okay, so the tea on signals starts with two rival camps.

<strong>Analog</strong> is the free spirit. It can take ANY value in a range, like a thermometer or a voltage sliding around smoothly. Natural world signals are all analog: temperature, sound, light, brainwaves.

<strong>Digital</strong> is the strict rule follower. Values come from a finite set (usually 0 and 1). Computers, logic gates and data buses all live here.

So why did the whole world go digital? The juicy reasons:
• <strong>Noise immunity</strong>: a digital signal only needs to be recognized as high or low. A 5 V signal with 0.5 V of noise? Still obviously a 1. Analog noise, on the other hand, adds straight onto the value and never leaves.
• <strong>Perfect copying</strong>: a copy of a digital file is identical. Copy an analog tape and it loses quality every single time, like a rumor getting worse each retelling.
• <strong>Processing</strong>: filters, compression and error correction all become software.
• <strong>Storage and transmission</strong>: reliable and cheap.

But analog is not dead, gossip fans:
• Real-world sensors and actuators are analog. Nature does not send you ones and zeros.
• Power electronics, RF, and low-noise amplifiers are analog.
• The first stage of any measurement (like EEG) MUST be analog, since noise there ruins everything downstream.

<strong>The chain</strong> (the whole love triangle in one line): analog sensor, amplifier and filter, ADC (analog to digital), microcontroller, DAC or PWM (digital to analog), driver, actuator.

<strong>Quantization</strong>: an N-bit ADC chops the range into 2^N steps. More bits, finer detail, but never perfect. 8-bit: 256 levels, 10-bit: 1,024, 12-bit: 4,096, 16-bit: 65,536.

Data rates: 16-bit audio at 44.1 kHz is 705 kbit per second per channel.

Error correction: digital systems add redundancy (parity bits, CRC checksums) to detect and fix errors. A CRC-32 catches nearly all corruption in a packet. Basically a nosy neighbor double checking the story.

The real gossip: when people say "digital is better than analog", it is mostly about noise and copying. Not about "smoother" or "warmer". Sorry, vinyl fans.`,
      memory: 'Analog is a dimmer knob (any position, very dramatic). Digital is a light switch (on or off, zero feelings). The switch survives a bumpy road way better.',
      examTip: 'The first analog stage sets the noise limit for the whole chain. A 24-bit ADC after a noisy amplifier just gives you a very detailed picture of the noise. Expensive gossip about nothing.',
      tryTip: 'Feed a slow sine wave from a function generator into an analog pin. Print values over serial and plot them. Congrats, you are looking at your first sampled signal.',
      facts: ["Analog: continuous values", "Digital: discrete values", "N bits = 2^N levels", "Digital resists noise", "CRC detects errors", "CD audio: 44.1 kHz, 16 bit"]
    },
    {
      id: 'sampling-adc-dac', title: 'ADC, DAC and Sampling', tags: ['signal'],
      chain: ["ADC measures voltage", "Resolution = bits", "LSB = Vref / 2^N", "Sample faster than 2 x f", "DAC goes the other way"],
      blurb: 'Okay, so the ADC is the translator that turns volts into numbers. Its resolution and speed decide how much of the story you actually hear.',
      detail: `Okay, so an <strong>ADC</strong> measures a voltage and hands you back an integer. That is the whole job. Tiny gossip courier, volts in, number out.

<strong>Resolution</strong> (how fine the ruler is): <strong>LSB = V_ref / 2^N</strong>. LSB means "least significant bit", the smallest step the ADC can see.
• Arduino Uno: 10-bit, 5 V: 5 / 1024 = <strong>4.88 mV</strong> per step. analogRead returns 0 to 1023.
• ESP32: 12-bit, about 3.3 V: 0.8 mV per step (and plot twist, it is noisy and non-linear at the edges. Drama.)
• ADS1115: 16-bit, great for precision.
• ADS1299: 24-bit, the fancy one for EEG (Neuro course).

Convert reading to volts: <strong>V = reading x Vref / 2^N</strong>. 512 on a 10-bit 5 V ADC = 2.5 V.

<strong>Sampling rate</strong> (how often you peek): <strong>Nyquist says sample at more than 2 x the highest frequency</strong>. To capture 1 kHz you need over 2 kS/s. In practice, go 5 to 10 times. Peek too slowly and you get <strong>aliasing</strong>, which is fake slow signals that never existed. It is like a wagon wheel looking like it spins backwards in a movie. The fix is an <strong>anti-aliasing low-pass filter</strong> before the ADC, a bouncer that kicks out the fast frequencies at the door.

ADC types: SAR (the usual, 1 kS/s to 5 MS/s), sigma-delta (high resolution, slower: biosignals and audio), flash (very fast, very show-off).

<strong>Making your ADC better</strong>: average multiple readings (noise falls by sqrt(N), so 16 samples cut noise 4 times), use a stable reference, keep wires short, filter the input.

<strong>Impedance matching</strong>: a SAR ADC input is picky. It needs a source with low impedance (under about 10 kOhm on an Arduino). A high-resistance sensor needs a buffer (op-amp follower) or the reading is a lie.

<strong>DAC</strong>: the reverse, number to voltage. 8-bit DACs (ESP32), 12-bit (many STM32), or external (MCP4725).
<strong>PWM + RC filter</strong> works as a cheap DAC. Budget version, same vibes.

The rule: the ADC range should match the signal range. A 0 to 0.5 V sensor on a 5 V ADC uses only 10% of the steps. You paid for the whole ruler and used one tenth. Amplify it first.`,
      memory: 'ADC is a ruler with 2^N tick marks. Fewer marks, blurrier reading. Faster sampling is just taking more photos per second so you do not miss the action.',
      examTip: 'Always check what the ADC reference is. Wrong Vref gives wrong voltage conversions, even when the raw numbers look totally fine. Sneaky.',
      tryTip: 'Connect a potentiometer to A0, print analogRead values, and convert to volts. Turn it to the middle: you should see about 512, which is 2.5 V on a 5 V board.',
      facts: ["LSB = Vref / 2^N", "Uno: 4.88 mV per step", "Nyquist: fs > 2 fmax", "Averaging N cuts noise by sqrt(N)", "Sigma-delta for biosignals", "Use a buffer for high-impedance sources"]
    },
    {
      id: 'pwm', title: 'PWM: Faking Analog with Switching', tags: ['signal'],
      chain: ["Switch on and off fast", "Duty cycle = fraction on", "Average = D x Vcc", "Dim LEDs, control motors", "Servos use pulse width"],
      blurb: 'Okay, so a pin can only be ON or OFF, but it flicks so fast that LEDs dim, motors slow down and tones play. The trick is faster than anyone can notice. Total con artist.',
      detail: `Okay, so here is the scam. <strong>PWM</strong> (pulse-width modulation) is a square wave with a fixed frequency and a variable <strong>duty cycle</strong>, where D = time high / period. The pin never actually outputs "half power". It just flicks on and off and lets everyone believe it.

<strong>Average voltage = D x V_high.</strong>
• 5 V at 50% duty: average 2.5 V.
• 25%: 1.25 V.
• Motors and LEDs only feel the average because of inertia (the motor is too heavy to keep up) or persistence of vision (your eye is too slow to catch the flicker).

Typical settings:
• <strong>Arduino</strong>: analogWrite(pin, 0 to 255). 127 = about 50%. Default frequency about 490 Hz (pins 5, 6: about 980 Hz).
• <strong>LED dimming</strong>: above about 200 Hz looks steady to you. Cameras are the snitches and may still see flicker.
• <strong>Motors</strong>: 1 to 20 kHz. Above 20 kHz is silent to humans (no whine, no complaints).
• <strong>Switching supplies</strong>: 100 kHz and up.

<strong>Servo control</strong> uses a special flavor of PWM: 50 Hz (20 ms period), and the pulse width <strong>1.0 to 2.0 ms</strong> sets the angle: 1.0 ms = 0 degrees, 1.5 ms = 90 degrees (center), 2.0 ms = 180 degrees. The width of the pulse is the message.

<strong>PWM as DAC</strong>: add an RC low-pass (R = 10 kOhm, C = 10 uF) to smooth the flicker into a steady analog voltage from a PWM pin.

<strong>Audio</strong>: PWM at a high frequency with a filter makes class D amplifiers. Yes, that tiny speaker amp is basically this trick.

Cautions (the not-so-fun gossip):
• PWM through a transistor: choose a MOSFET with fast switching, and add a flyback diode on motors.
• PWM noise: those switching edges radiate like a loud neighbor. Keep wires short and away from sensitive analog.
• Resolution: 8-bit gives 256 levels. 10 to 16 bit timers allow fine control.
• LED brightness is not linear: our eyes see log-like brightness, so use a gamma curve. 50% duty looks about 75% as bright. Your eyes are biased.

Handy: duty cycle is also how you READ pulse sensors, like an RC receiver or a fan tachometer.`,
      memory: 'PWM is flicking a light switch so fast that the bulb only shows the average. Longer ON time per flick means brighter. The bulb is too polite to call you out.',
      examTip: 'Average voltage is duty x supply, but a MOTOR sees the full supply during the ON part. Peak torque and stall current depend on the full voltage, not just the average. Do not get fooled by the average.',
      tryTip: 'Fade an LED with analogWrite in a loop from 0 to 255. Then try the gamma trick: use (i*i)/255 to make the fade look smoother to your eyes.',
      facts: ["Average = D x Vhigh", "analogWrite 0 to 255", "Arduino about 490 Hz", "Servo: 50 Hz, 1 to 2 ms pulse", "Above 20 kHz is silent", "RC filter makes a DAC"]
    },
    {
      id: 'uart-serial', title: 'Serial and UART', tags: ['signal'],
      chain: ["Two wires: TX and RX", "Agree on a baud rate", "Start bit, 8 data bits, stop bit", "TX goes to RX", "Used for debug and modules"],
      blurb: 'Okay, so UART is the oldest, simplest way for two chips to chat. It is also the first tool you will use to spy on what your own code is doing.',
      detail: `Okay, so <strong>UART</strong> (universal asynchronous receiver-transmitter) sends bytes one bit at a time over a single wire, with NO shared clock. Nobody is counting the beat for you. Both sides just have to agree on the speed beforehand, like two gossips who promise to talk at the same pace.

<strong>Baud rate</strong>: bits per second. Common ones: 9,600 and 115,200.

<strong>Frame (8N1)</strong>: 1 start bit (low), 8 data bits (least significant first), no parity, 1 stop bit (high). That is <strong>10 bits per byte</strong>, because the framing eats two.
• 9,600 baud: 960 bytes per second.
• 115,200 baud: 11,520 bytes per second (about 11 KB/s).

Wiring, and this is where everyone messes up: <strong>TX of one goes to RX of the other</strong> (crossover, because my mouth goes to your ear), and the <strong>grounds must be connected</strong>.

Voltage levels: microcontroller UART is 3.3 V or 5 V logic. RS-232 (the old PC serial port) uses +/-12 V, which needs a converter (MAX232). RS-485 handles long distances (up to 1.2 km) with differential signaling.

Where the gossip happens:
• <strong>Serial monitor</strong>: Serial.begin(115200); Serial.println(value); Your best debugging tool, your code finally talks back.
• <strong>GPS modules</strong>, <strong>Bluetooth modules</strong> (HC-05), <strong>ESP8266 AT</strong> commands, some sensors and displays.
• <strong>USB-serial chips</strong> (CH340, CP2102, FTDI) turn USB into UART for programming.

Common bugs (the greatest hits):
• Wrong baud rate = garbage characters.
• TX wired to TX instead of RX. Two people talking, nobody listening.
• Missing ground.
• 5 V into a 3.3 V RX pin (use a divider or level shifter).
• Overflowing the buffer (sending faster than the receiver reads).

Throughput check: sending 8 channels of 24-bit EEG at 250 SPS = 6,000 bytes/s. At 115,200 baud (11,520 B/s) it fits with overhead. At 9,600 baud (960 B/s) it absolutely does not.

Data format tip: send CSV text for debugging (easy to read, plot with serial plotter) and binary packets for speed.`,
      memory: 'UART is two people on walkie-talkies with no clock. They must agree on how fast to talk (baud), and your TX connects to their RX.',
      examTip: 'Garbage characters almost always mean a baud-rate mismatch. Check both ends before blaming the hardware.',
      tryTip: 'Print a counter once per second at 115200 baud. Then change the monitor to 9600 and watch it turn into garbage. That is a baud mismatch, one of the most common beginner bugs.',
      facts: ["8N1 = 10 bits per byte", "115200 baud = 11.5 KB/s", "TX to RX, share ground", "RS-232 uses +/-12 V", "Mismatch = garbage", "CH340 and CP2102 are USB-serial chips"]
    },
    {
      id: 'i2c-spi', title: 'I2C and SPI Buses', tags: ['signal'],
      chain: ["I2C: 2 wires, many devices", "Address picks the device", "SPI: 4 wires, fast", "Chip-select picks the device", "Choose by speed and pin count"],
      blurb: 'Okay, so there are two ways a microcontroller talks to chips. I2C is the neighborhood party line where everyone hears everything. SPI is the fast private phone call.',
      detail: `Okay, so here are the two big gossip networks.

<strong>I2C</strong> (IIC, "two-wire") is the party line.
• <strong>SDA</strong> (data) and <strong>SCL</strong> (clock), plus ground and power. Up to 100+ devices on the same two wires. Everyone is on the line, everyone hears everything.
• Each device has a <strong>7-bit address</strong> (like 0x3C for an OLED, 0x68 for an MPU-6050), so you can say "hey, YOU, not the others".
• Speeds: 100 kHz (standard), 400 kHz (fast), 1 MHz.
• Needs <strong>pull-up resistors</strong> (typically 4.7 kOhm to 3.3 V or 5 V) because the lines are open-drain (devices can only pull LOW, nobody pushes high). Many breakout boards include them already.
• Simple, slower, great for sensors, displays, small ICs.

<strong>SPI</strong> is the private hotline.
• 4 wires: <strong>MOSI</strong> (master out), <strong>MISO</strong> (master in), <strong>SCK</strong> (clock), <strong>CS</strong> (chip select, one per device).
• Fast: 1 to 50+ MHz. No addressing. You pull CS low to talk to a device, like dialing their number.
• Full duplex (send and receive at once, talking over each other on purpose).
• Used for ADCs (ADS1299 in the Neuro course), SD cards, displays, flash memory.

<strong>Choosing</strong> your drama:
• Few pins, slow, many devices: I2C.
• Speed or streaming data: SPI.
• Long distance: RS-485 or CAN.

Data rate example: 8-channel 24-bit EEG at 250 SPS = 48 kbit/s. Trivial for SPI at 1 MHz. I2C at 400 kHz also works but with less margin.

Debugging I2C, the juicy part:
• <strong>I2C scanner</strong> sketch: loops over addresses 1 to 127 and tells you which ones answer. First thing to run on a new sensor. Roll call time.
• No response? Check wiring (SDA/SCL swapped), pull-ups, 3.3 V vs 5 V, and the address.

Other buses in the neighborhood: <strong>1-Wire</strong> (DS18B20 temperature sensors, one data pin), <strong>CAN</strong> (cars, robust), <strong>USB</strong>, <strong>I2S</strong> (audio).

Remember: devices on the same bus need compatible voltage levels, shared ground, and unique addresses. No identical twins on the party line.`,
      memory: 'I2C is a group chat (everyone hears everyone, the address says who it is for). SPI is a private line to each device, selected with CS.',
      examTip: 'Two I2C devices with the same address will clash like two people answering to the same name. Check the datasheet for an address jumper, or use a multiplexer (TCA9548A).',
      tryTip: 'Run an I2C scanner sketch with a sensor attached. You should see its address (like 0x68 for an MPU-6050). Then unplug a wire and watch it vanish from the roll call.',
      facts: ["I2C: SDA + SCL", "7-bit addresses", "Pull-ups about 4.7 kOhm", "SPI: MOSI, MISO, SCK, CS", "SPI is much faster", "Run an I2C scanner first"]
    },
    {
      id: 'wireless', title: 'Wireless: BLE, Wi-Fi and Radio', tags: ['signal'],
      chain: ["Radio waves carry data", "2.4 GHz is crowded", "Wi-Fi fast, hungry", "BLE slower, sips power", "Choose by range, speed, battery"],
      blurb: 'Okay, so cutting the cord means every wireless choice is a love triangle between speed, range and battery life. You never get all three.',
      detail: `Okay, so all wireless links use electromagnetic waves (see the Physics course). Frequency and power decide range and speed. Now meet the cast.

<strong>Wi-Fi</strong> (2.4 GHz and 5 GHz): the fast, thirsty diva. Tens of Mbit/s, range 30 to 100 m, and it burns a lot of power (about 100 to 300 mA when transmitting). Good for streaming, cameras, IoT with mains or big batteries. ESP32 and ESP8266 have it built in.

<strong>Bluetooth Classic</strong>: audio, serial links (HC-05). About 10 m.

<strong>BLE</strong> (Bluetooth Low Energy): the introvert who sips power. Lower speed (up to about 1 to 2 Mbit/s raw, and real throughput is often 100 to 700 kbit/s), range 10 to 50 m, very low power. A sensor can run for months on a coin cell by sleeping between bursts of gossip. Perfect for wearables, including a wireless EEG headband.

<strong>LoRa</strong>: the long-distance whisperer. Very long range (km), very low data rate (0.3 to 50 kbit/s), tiny power. Remote sensors.

<strong>Zigbee / Thread</strong>: mesh networking for home automation, devices passing messages along like a rumor chain.

<strong>NFC / RFID</strong>: tap-range only, and it powers passive tags. No battery, just vibes.

<strong>Simple RF modules</strong> (433 MHz, nRF24L01 at 2.4 GHz): cheap, short range.

Real numbers:
• Antenna length about lambda / 4. At 2.4 GHz: lambda = 12.5 cm, so about <strong>3 cm</strong>.
• Range falls with distance squared (free space) and drops fast with walls and water (plot twist: the human body absorbs 2.4 GHz well, so you are a signal blocker).
• Power: transmit power of 0 to 20 dBm (1 to 100 mW) for hobby gear.

Design tips for wearables:
• BLE with batched packets saves power.
• Keep the antenna away from metal, batteries and your head if possible.
• Radios are noisy gossips. Put them far from analog front ends, and power them from a separate regulator branch.
• Check regulations: use certified modules to avoid your own radio approval process.

Security: encrypt, and never trust an open wireless link with sensitive data. Anyone can listen in.`,
      memory: 'Wi-Fi is a fire hose (fast but thirsty). BLE is a drip (slow but efficient). LoRa is a smoke signal (slow but visible from miles away).',
      examTip: 'Real data rate is far lower than the headline number. Plan for 30 to 50% of the quoted speed, and less with obstacles or crowded bands. The brochure always lies a little.',
      tryTip: 'Make an ESP32 advertise a BLE name, then find it on your phone with a scanner app (nRF Connect). Watch the signal strength (RSSI) drop as you walk away.',
      facts: ["Wi-Fi: fast, 100+ mA", "BLE: low power, 10 to 50 m", "LoRa: km range, kbit/s", "2.4 GHz antenna about 3 cm", "Body absorbs 2.4 GHz", "Use certified modules"]
    },
    {
      id: 'noise-emi', title: 'Noise, Interference and Shielding', tags: ['signal', 'build'],
      chain: ["Noise comes from many places", "Couples in three ways", "Twist, shield, filter", "Decouple the supply", "Fix the layout first"],
      blurb: 'Okay, so why does your reading jump when someone flips a light? Plot twist: noise is not bad luck. It has causes, and every cause has a cure.',
      detail: `Okay, so noise is the rumor mill of electronics. Here is who is spreading it.

<strong>Sources</strong> (the usual suspects):
• <strong>Mains hum</strong> (50 or 60 Hz) from wiring, lamps, chargers.
• <strong>Switching supplies</strong> and motor drivers (kHz to MHz).
• <strong>Radio</strong> (phones, Wi-Fi, FM).
• <strong>Motors and relays</strong> making spikes.
• <strong>ESD</strong> (static zaps).
• <strong>Thermal noise</strong> in the parts themselves. Even the gossips fidget.

<strong>Coupling paths</strong> (how the rumor travels):
• <strong>Conductive</strong>: shared power or ground wires.
• <strong>Capacitive</strong>: voltage changes couple across a gap (two wires side by side, whispering through the air).
• <strong>Inductive</strong>: current loops pick up magnetic fields (Faraday: bigger loop area, more pickup).
• <strong>Radiated</strong>: antennas (any long wire is a secret antenna).

<strong>Cures</strong> (shutting the gossip down):
1. <strong>Twist wire pairs</strong>: the loop area shrinks, and pickup cancels.
2. <strong>Shield cables</strong> and ground the shield at ONE end.
3. <strong>Decoupling capacitors</strong> (100 nF at each IC) plus bulk capacitors (10 to 100 uF).
4. <strong>Filter</strong> inputs (RC low-pass, ferrite bead).
5. <strong>Short wires</strong> and keep analog away from digital and motor wires.
6. <strong>Solid ground plane</strong> on a PCB, and star-ground the power return.
7. <strong>Separate supplies</strong> for motors and logic (or add a big capacitor).
8. <strong>Differential signaling</strong> (in-amps, RS-485): noise hits both wires equally and cancels.
9. <strong>Battery power</strong> for sensitive measurements.
10. <strong>Snubbers</strong> and flyback diodes across motors and relays.

<strong>Ground loops</strong>: two devices connected by ground at two places make a loop that picks up mains hum. Break the loop, or use an isolated link.

Measure noise first: short the input of your amplifier and record. If the noise floor is high even then, the problem is inside the house, not out in the world.

The rule: <strong>fix the cause, then shield, then filter</strong>. Software filtering is the last resort.`,
      memory: 'Noise needs a source, a path and a victim. Break any one of the three and the gossip dies. Start with the path: shorter wires, smaller loops.',
      examTip: 'Ground a cable shield at ONE end only. Ground both ends and you build a ground loop that injects noise right into the signal. Self-sabotage.',
      tryTip: 'Touch an unconnected analog input pin and watch the readings jump: your body is an antenna for mains hum. Add a 100 nF capacitor to ground and see the noise shrink.',
      facts: ["Noise: source, path, victim", "Twist pairs to cancel loops", "Shield grounded at one end", "100 nF at each IC", "Separate motor and logic supplies", "Differential signals reject noise"]
    },
    {
      id: 'debounce-pullups', title: 'Switch Bounce, Pull-ups and Floating Pins', tags: ['signal', 'mcu'],
      chain: ["Switch contacts bounce", "Many fake presses", "Pull-up holds a default", "Debounce in hardware or code", "Schmitt trigger cleans edges"],
      blurb: 'Okay, so you pressed the button once. Your code saw it fifteen times. Welcome to the physical world, where nothing is as clean as it looks.',
      detail: `Okay, so <strong>switch bounce</strong> is the drama. When a mechanical contact closes, it vibrates and makes and breaks contact many times over about <strong>5 to 20 ms</strong>. A fast microcontroller counts every single bounce as a separate press. Your chip is a gossip who believes every twitch.

<strong>Fixes</strong>
• <strong>Software debounce</strong>: ignore changes for about 20 to 50 ms after the first edge. Use millis() timing, not delay().
• <strong>Hardware debounce</strong>: RC filter (10 kOhm and 1 uF = 10 ms) plus a Schmitt-trigger input (like a 74HC14).
• Some libraries (Bounce2) do the dirty work for you.

<strong>Floating inputs</strong>: a pin connected to nothing is a lonely pin. It picks up noise and reads random 0s and 1s, making things up. Always give it a default.
• <strong>Pull-up resistor</strong> (4.7 to 10 kOhm to Vcc): default high, button pulls it to ground. Pressed = LOW.
• <strong>Pull-down resistor</strong> (to ground): default low, button connects to Vcc.
• Microcontrollers have <strong>internal pull-ups</strong> (20 to 50 kOhm). In Arduino: pinMode(pin, INPUT_PULLUP). No extra parts needed, but the logic is inverted (pressed = LOW).

Why a resistor and not a wire straight to Vcc? Because when the button closes to ground, a direct wire would short the supply. Instant disaster.

<strong>Schmitt trigger</strong>: a comparator with hysteresis, meaning different thresholds for rising and falling (like 2.2 V up, 1.0 V down). It is stubborn on purpose. It turns slow, noisy edges into clean ones and stops chatter around a single threshold. A thermostat works the same way.

<strong>Long wires to switches</strong> pick up noise. Use smaller pull-up values (1 to 2.2 kOhm), twisted pairs, and RC filters.

<strong>Interrupt tip</strong>: attach an interrupt to a bouncing button and it fires many times. Debounce inside the handler (compare timestamps) or in hardware.

<strong>Edge detection</strong>: act on the transition (up or down), not the level, so one press equals one action.`,
      memory: 'Bounce is a ball dropped on a table. It hits, jumps and hits again. A pull-up is a spring that keeps the button at rest in a known position.',
      examTip: 'With INPUT_PULLUP the logic is flipped: the button reads LOW when pressed. Many "my button is backwards" questions come from exactly this.',
      tryTip: 'Count presses of a button with a plain interrupt and no debounce. Press once and see 2 to 10 counts. Add a 30 ms timestamp check and you get exactly one.',
      facts: ["Bounce lasts about 5 to 20 ms", "Pull-up 4.7 to 10 kOhm", "INPUT_PULLUP: pressed = LOW", "Schmitt trigger has hysteresis", "Debounce about 20 to 50 ms", "Never leave inputs floating"]
    }
  ]
},
{
  id: 'mcu', icon: '🧠', title: 'Microcontrollers',
  subtitle: 'A whole tiny computer on one chip, and how to make it blink, read and decide.',
  concepts: [
    {
      id: 'what-is-mcu', title: 'What a Microcontroller Is', tags: ['mcu'],
      chain: ["CPU on a chip", "Memory on board", "Pins and peripherals", "Runs your program forever", "Brain of small gadgets"],
      blurb: 'Okay, so there is a whole computer hiding on a chip the size of a fingernail, and it costs less than your coffee. Plot twist: no screen, no keyboard, nothing to look at. It gossips with the real world entirely through its pins.',
      detail: `Okay, so a <strong>microcontroller (MCU)</strong> is a processor, memory and a bunch of helpers (timers, ADC, serial ports) all crammed onto one chip. Its whole personality is "give me one job and I will do it forever." It listens to sensors and bosses motors around. That is it. That is the life.

Here is the tea on the popular boards:
• <strong>Arduino Uno</strong> (ATmega328P): 8-bit, <strong>16 MHz</strong>, 32 KB flash (where your program lives), <strong>2 KB RAM</strong>, 1 KB EEPROM. 14 digital pins, 6 analog inputs. 5 V logic. The friendly classic.
• <strong>ESP32</strong>: 32-bit dual core, up to <strong>240 MHz</strong>, 520 KB RAM, Wi-Fi and Bluetooth built in. 3.3 V logic. The social butterfly that talks to everybody.
• <strong>Raspberry Pi Pico (RP2040)</strong>: dual core ARM, 133 MHz, 264 KB RAM, programmable I/O. The cheap overachiever.
• <strong>STM32, nRF52</strong>: pro-grade ARM Cortex-M chips, power efficient, loaded with peripherals. The ones the grown-ups use.

Now compare with your laptop. 3 GHz and 16 GB RAM, which is more than 1,000,000 times the memory of an Uno. Sounds like a blowout, right? But the Uno sips 50 mA, boots in a blink, and runs a loop 100,000 times per second with timing you can bet your life on. Your laptop cannot promise that. It is busy checking email.

MCU vs <strong>microprocessor / single-board computer</strong> (like the Raspberry Pi). The Pi runs Linux, has real muscle, and eats 1 to 5 W. An MCU runs bare code (or a small RTOS, a real-time operating system), has exact timing, and can nap on microamps. For real-time sensing and control, MCUs win. For video or machine learning, call the Pi (or an MCU with an accelerator).

The classic program has two acts: <strong>setup()</strong> runs once, then <strong>loop()</strong> runs forever. You write it in C/C++ (Arduino), MicroPython, or Rust.

What is actually living inside the chip:
• CPU core and clock, the brain and its heartbeat.
• <strong>Flash</strong>: stores the program, and remembers it after power off.
• <strong>SRAM</strong>: working memory, forgets everything at power off. Goldfish energy.
• <strong>Peripherals</strong>: GPIO, ADC, DAC, timers, PWM, UART, SPI, I2C. The little helpers that do the actual talking.
• <strong>Interrupt controller</strong>, watchdog timer, sleep modes. The doorbell, the babysitter and the nap schedule.

Picking your first one? Arduino Uno or Nano is gentle and super well documented. Grab an ESP32 when you need wireless.`,
      memory: 'An MCU is a pocket butler. Tiny memory, tiny appetite, ridiculous talent for talking to pins. Your laptop is a giant library. The butler just shows up every single day and does the job.',
      examTip: 'Flash holds code and constants, RAM holds variables. Running out of RAM on a 2 KB chip is way easier than you think (long strings and big arrays are the usual culprits).',
      tryTip: 'Install the Arduino IDE, plug in a board, open File, Examples, Basics, Blink, and upload. Congrats, you just programmed a computer. Now change the delay to 100 ms and re-upload to watch it panic.',
      facts: ["Uno: 16 MHz, 2 KB RAM, 32 KB flash", "ESP32: 240 MHz, Wi-Fi and BT", "Pico RP2040: 133 MHz dual core", "Flash keeps the program", "SRAM is lost at power off", "setup() once, loop() forever"]
    },
    {
      id: 'gpio', title: 'GPIO: Digital Pins In and Out', tags: ['mcu'],
      chain: ["Pin = input or output", "Output drives HIGH or LOW", "Input reads a level", "Respect the current limit", "3.3 V vs 5 V matters"],
      blurb: 'The first real skill, and the whole reason MCUs exist: shout HIGH to turn something on, or listen to a pin to find out if a button got pressed.',
      detail: `Okay, so a <strong>GPIO</strong> (general-purpose input/output) pin is the chip\'s little social outlet. In code, you decide if it talks or listens.

Arduino basics:
• <code>pinMode(pin, OUTPUT)</code>, then <code>digitalWrite(pin, HIGH)</code> to push 5 V (or 3.3 V), <code>LOW</code> for 0 V. The pin is talking.
• <code>pinMode(pin, INPUT_PULLUP)</code>, then <code>digitalRead(pin)</code> returns HIGH or LOW. The pin is eavesdropping.

<strong>Current limits</strong> (ATmega328P). Here is the juicy part, these pins are weak:
• About <strong>20 mA</strong> recommended per pin (40 mA absolute maximum, and that is begging for trouble).
• About 200 mA total for the whole chip.
• ESP32: about 12 to 20 mA per pin. RP2040: about 12 mA (configurable up to 12).
That is plenty for an LED with a resistor. It is NOT enough for motors, relays, strips or buzzers. For those, the pin whispers to a transistor or driver, and the transistor does the heavy lifting.

<strong>Logic level</strong> is the drama of the decade. Uno is 5 V. Most modern boards (ESP32, Pico, Arduino Nano 33, STM32) are <strong>3.3 V and NOT 5 V tolerant</strong>. Plot twist: feeding 5 V into a 3.3 V pin can kill it. Use a divider or a level shifter.

Inputs:
• <strong>Floating</strong> inputs read garbage. A pin connected to nothing hears random rumors from the air. Give it a pull-up or pull-down so it has an opinion.
• <strong>Pins have capacitance</strong> and limited speed. digitalWrite on an Uno takes about 4 us (about 125 kHz max toggling), and direct port writes are 10 times faster.

Special pins: some are secretly tied to boot modes (ESP32 GPIO0, 2, 12, 15), flash, or serial. They have side gigs. Check the pinout before choosing.

Typical uses: LEDs, buttons, switching a transistor, chip-select lines, reading digital sensors.

Safety: never short an output pin to ground (when HIGH) or to supply (when LOW). The chip tries to push its full current into the short and can die on the spot.

Good habit: label your wires and keep a pin table (pin, function, voltage, notes). Most "mystery bugs" are two things gossiping on the same pin.`,
      memory: 'A GPIO pin is a tiny switch that can shout "high" or listen for "high". It has a small voice, so it can boss a transistor around, but it cannot boss a motor.',
      examTip: 'A pin\'s 20 mA limit is for LEDs and signals. For anything bigger, the pin tells a transistor or driver chip what to do and lets it do the work.',
      tryTip: 'Connect a button between pin 2 and ground, use INPUT_PULLUP, and turn the LED on pin 13 on when it is pressed. Print the state to the Serial Monitor so you can watch the pin spill.',
      facts: ["About 20 mA per pin (Uno)", "200 mA total (Uno)", "INPUT_PULLUP removes the external resistor", "ESP32 and Pico are 3.3 V only", "Floating pins read garbage", "Check boot-mode pins"]
    },
    {
      id: 'analog-input', title: 'Reading Analog Sensors', tags: ['mcu', 'signal'],
      chain: ["Sensor outputs a voltage", "analogRead gives 0 to 1023", "Convert to real units", "Average to reduce noise", "Match range to the ADC"],
      blurb: 'Okay, so the real world does not speak in ones and zeros, it wiggles. The ADC turns that wiggling voltage into numbers you can use. Light, temperature, a knob, a battery level, all of it.',
      detail: `<code>analogRead(pin)</code> is the translator. It hands you a number proportional to the voltage:
• Uno: 0 to 1023 for 0 to 5 V (10 bits).
• ESP32: 0 to 4095 for roughly 0 to 3.3 V (12 bits, with attenuation settings).

<strong>Convert</strong>: <strong>V = reading x Vref / maxvalue</strong>. A reading of 512 on an Uno means 2.5 V. Halfway up the scale, halfway up the voltage. Easy.

<strong>Scale to units</strong> with a straight line (see Math: linear functions). Example: a sensor gives 0.5 V at 0 and 2.5 V at 100 units. Units = (V - 0.5) x 50.
• Arduino\'s <code>map(x, in_min, in_max, out_min, out_max)</code> does the same thing with integers.

<strong>Voltage dividers</strong> are how you measure voltages bigger than the chip can take. Want to read a 12 V battery with an Uno? R1 = 20 kOhm, R2 = 10 kOhm gives Vout = 12 x 10 / 30 = 4 V. Safe. Then multiply the reading back by 3 to get the real answer.

<strong>Thermistor</strong>: a divider with a fixed resistor, where one resistor changes with temperature. Convert resistance to temperature with the Steinhart-Hart (or the simpler Beta) equation.

<strong>Noise reduction</strong>, because the signal is a gossip and gossip is noisy
• <strong>Average</strong> 8 to 64 readings. Noise drops by sqrt(N).
• Add a 100 nF capacitor from the pin to ground.
• Keep wires short. Use a stable reference.
• For very small signals, amplify first (op-amp), so the ADC steps are small compared to the signal.

<strong>Source impedance</strong>: the Uno ADC is picky and wants a source under 10 kOhm. A 1 MOhm sensor will give wrong readings, because the ADC cannot pull enough charge from it. Buffer it.

<strong>ESP32 caveat</strong>: its ADC is nonlinear near 0 and 3.3 V, and Wi-Fi activity adds noise on ADC2 pins. Drama! Calibrate, or use an external ADC (ADS1115) for accuracy.

<strong>Sampling timing</strong>: <code>analogRead</code> takes about 100 us on an Uno (about 10 kS/s max). For fast signals use timers and direct register reads.

Exercise: log a light sensor for 10 minutes. Is the noise random, or does it follow a pattern (like 50 Hz flicker from lamps)? The lamps are snitching.`,
      memory: 'ADC reading to volts: multiply by Vref, divide by the max count. Volts back to counts? Same trip in reverse.',
      examTip: 'A wrong divider or wrong ADC range gives numbers that look believable but are wrong. Sneaky. Always sanity check with a multimeter at a known point.',
      tryTip: 'Read a potentiometer, print the raw value and the volts side by side. Compare with a multimeter. If they differ by more than 1 to 2%, go interrogate your Vref.',
      facts: ["Uno: 0 to 1023 for 0 to 5 V", "V = reading x Vref / max", "Averaging N cuts noise by sqrt(N)", "Divider scales a 12 V battery to 4 V", "Source impedance under 10 kOhm", "ESP32 ADC is nonlinear"]
    },
    {
      id: 'timers-interrupts', title: 'Timers, millis() and Interrupts', tags: ['mcu'],
      chain: ["delay() freezes everything", "millis() tracks time", "Timers count clock ticks", "Interrupts react instantly", "Keep handlers tiny"],
      blurb: 'Okay, so how does a chip with ONE brain do many things at once? It stops staring at the oven (delay) and starts glancing at the clock instead.',
      detail: `<strong>The delay() trap</strong>: <code>delay(1000)</code> freezes the program for a full second. Nothing else happens. No button reads, no sensor updates. The chip is just standing there, arms crossed. Fine for Blink, terrible for anything real.

<strong>Non-blocking with millis()</strong>:
<code>if (millis() - last >= 1000) { last = millis(); toggleLED(); }</code>
The loop keeps spinning, peeks at the clock, and acts only when it is time. Bonus: you can run many "timers" in parallel.

<strong>Hardware timers</strong> are counters driven by the clock. The Uno runs at 16 MHz. Divide by a prescaler (a clock slow-down knob), and count up to an overflow value for a precise period.
• 16 MHz / 64 (prescaler) / 256 counts = 976 Hz overflow rate. Fun fact, that is how millis() ticks behind your back.
• Timers also generate <strong>PWM</strong>, measure pulse widths, and trigger ADC reads.

<strong>Interrupts</strong>: the hardware barges in and yells "stop what you are doing, handle this NOW." Triggers include a pin edge, a timer match, a UART byte.
• <code>attachInterrupt(digitalPinToInterrupt(2), isr, FALLING);</code>
• The <strong>ISR</strong> (interrupt service routine) runs, then the main program picks up right where it left off.

<strong>ISR rules</strong>. Break these and the chip has a meltdown:
1. <strong>Keep it short</strong> (microseconds). Set a flag, copy a value, and get out.
2. No delay(), no Serial.print, no heavy math.
3. Variables shared with main code must be <code>volatile</code> (tells the compiler "this can change behind your back").
4. Multi-byte variables may need protection (disable interrupts briefly when reading).

<strong>Examples</strong>
• Count pulses from a wheel encoder at kHz rates. Polling would miss them.
• Wake from sleep when a button is pressed.
• Take ADC samples at an exact rate (250 Hz for EEG) from a timer ISR. Jitter in sampling time shows up as noise.

<strong>Timing accuracy</strong>, who keeps the best time: ceramic resonator clocks are about 0.5% accurate. Crystals about 20 ppm. Real-time clocks (DS3231) about 2 ppm (a minute per year).

<strong>Overflow</strong>: plot twist, millis() wraps back to zero after about 49.7 days. Write comparisons as <code>millis() - last >= interval</code> and unsigned math handles the wrap correctly.`,
      memory: 'delay() = standing there staring at the oven. millis() = glancing at the clock while you do other things. Interrupt = the doorbell.',
      examTip: 'Do the bare minimum in an ISR: set a flag. Do the real work in loop(). Long ISRs miss other events and wreck timing.',
      tryTip: 'Blink one LED every 500 ms and another every 130 ms using millis() only. Then add a button that toggles a third LED without delaying either one. Multitasking unlocked.',
      facts: ["delay() blocks everything", "millis() wraps at about 49.7 days", "Keep ISRs tiny", "volatile for shared variables", "Timers make PWM and exact sampling", "Crystal about 20 ppm"]
    },
    {
      id: 'firmware-structure', title: 'Firmware Structure: State Machines and Watchdogs', tags: ['mcu'],
      chain: ["Messy if-else grows", "Use states", "Events trigger transitions", "Non-blocking steps", "Watchdog restarts stuck code"],
      blurb: 'Okay, so your code is about to turn into spaghetti. A state machine keeps it tidy, and a watchdog is the babysitter who reboots it when it freezes.',
      detail: `Most devices have <strong>modes</strong>: IDLE, MEASURING, SENDING, ERROR. A <strong>finite state machine (FSM)</strong> just says them out loud, so the code knows exactly what mood it is in.

<code>enum State { IDLE, MEASURE, SEND };</code>
<code>switch (state) { case IDLE: if (button) state = MEASURE; break; ... }</code>

Rules of the game:
• Each state does one small, non-blocking job.
• Transitions are triggered by events (button, timer, data ready).
• Draw the states and arrows on paper first. It exposes the cases you forgot, and there are always some.

<strong>Program structure habits</strong>
• Split code into functions: readSensors(), updateControl(), sendData().
• Use constants and <code>#define</code> for pins and settings, not "magic numbers" nobody can explain later.
• Avoid <code>delay()</code> inside states.
• Keep a <strong>main loop with a fixed period</strong> (for control: 100 Hz, 1 kHz).
• Comment WHY, not what. The code already says what.

<strong>Watchdog timer (WDT)</strong>: a hardware timer with trust issues. If your code does not "pet" it regularly, it assumes you froze and resets the whole chip. If the program hangs (a sensor never answers, an infinite loop), the WDT reboots it. Essential for devices that run unattended: set it to 1 to 8 seconds, and pet it in the main loop.

<strong>Brown-out detection</strong>: resets the MCU if the supply dips too low, so it does not act weird on a half-dead battery.

<strong>Defensive coding</strong>
• Timeouts on every wait (sensor reads, serial responses). Never wait forever for somebody who might not show up.
• Validate sensor values (range checks) and use a safe default.
• Fail safe: motors off if communication is lost.
• Limit actions: clamp outputs to safe ranges.

<strong>Version control</strong>: use git, even for 100 lines. Tag releases. Save wiring diagrams in the repo.

<strong>Libraries</strong>: great for speed, but read the source once. Many of them sneak in blocking delays.

<strong>RTOS</strong> (FreeRTOS on ESP32): multiple tasks with priorities. Powerful, but it brings extra complexity. Start with a state machine.

Testing: write small test sketches for each sensor and actuator before putting them all together.`,
      memory: 'A state machine is a board game: at any moment you sit on exactly one square, and the dice (events) decide where you move next.',
      examTip: 'A device that works for an hour and hangs on day three needs a watchdog and timeouts. Unattended devices fail in ways you will never see at your desk.',
      tryTip: 'Build a 3-state traffic light FSM (GREEN, YELLOW, RED) driven by millis(). Then add a button that forces a pedestrian crossing state.',
      facts: ["FSM: states and transitions", "No delay() inside states", "Watchdog resets a hung chip", "Timeouts on every wait", "Fail safe on lost signal", "Use git"]
    },
    {
      id: 'memory-power-sleep', title: 'Memory, Power and Sleep', tags: ['mcu', 'build'],
      chain: ["Flash, RAM, EEPROM", "Run out of RAM easily", "Power = voltage x current", "Sleep saves 1000x", "Battery life = capacity / average current"],
      blurb: 'Okay, so how do you squeeze into a tiny chip and last for months on a coin cell? The secret is boring. You mostly sleep.',
      detail: `<strong>Memory types</strong>, meet the three roommates
• <strong>Flash</strong>: stores code and constants. 10,000 to 100,000 write cycles. Uno: 32 KB.
• <strong>SRAM</strong>: variables and the stack. Uno: 2 KB. ESP32: 520 KB.
• <strong>EEPROM / NVS</strong>: small settings that survive power-off. It wears out after about 100,000 writes, so do not write to it in a fast loop. You will literally kill it.

<strong>Saving RAM</strong>: use <code>F("text")</code> or PROGMEM for strings (they stay in flash), pick the smallest types (uint8_t instead of int), and avoid String objects that fragment memory like a messy closet.

<strong>Power budget</strong>: P = V x I. A 3.3 V MCU at 20 mA = 66 mW.

<strong>Sleep modes</strong> cut the current dramatically:
• Active (ATmega328P at 16 MHz): about 10 to 15 mA (an Uno board with LED and regulator: about 45 mA).
• Power-down sleep: about <strong>0.1 uA</strong> (bare chip), with a wake-up timer or pin to rouse it.
• ESP32: active with Wi-Fi 100 to 240 mA, light sleep about 0.8 mA, deep sleep <strong>about 10 uA</strong> (board dependent, many dev boards waste more in their regulators and LEDs).
• nRF52 and STM32L are built for low power: microamps.

<strong>Battery life with duty cycling</strong>, aka work hard for a second, nap for a minute:
• Average current = (I_active x t_active + I_sleep x t_sleep) / period.
• Example: 40 mA for 0.5 s, then 20 uA for 59.5 s: average = (40 x 0.5 + 0.02 x 59.5) / 60 = (20 + 1.19) / 60 = <strong>0.35 mA</strong>.
• A 1,000 mAh battery lasts 1,000 / 0.35 = about <strong>2,860 h = 119 days</strong>.
• Without sleeping (40 mA constant): 25 hours. Same chip, same battery. Napping wins.

<strong>Tips for low power</strong>
• Lower the clock if you do not need the speed.
• Turn off unused peripherals (ADC, radio, LEDs).
• Remove the power LED and regulator losses on a hobby board (or design your own).
• Use interrupts to wake up instead of polling.
• Batch radio transmissions (BLE bursts, not constant streams).
• Measure! Use a multimeter in series or a power profiler. Datasheet numbers are best-case, the brochure version.

For a wearable EEG: the amplifier chip (ADS1299 about 5 mA per few channels) and the radio hog the budget, so MCU sleep matters less than sensible radio batching.`,
      memory: 'Battery life = bucket size divided by leak rate. Plug the leak with sleep, and the bucket lasts months instead of hours.',
      examTip: 'Average current, not peak current, sets battery life. Short bursts of activity and long sleeps give huge savings, as long as the sleep current is really tiny.',
      tryTip: 'Measure your board current with a multimeter in series (mA range). Note it while idle, then again with Wi-Fi or an LED on. Then work out the battery life for a 1,000 mAh pack and be shocked.',
      facts: ["Flash: code", "SRAM: variables", "EEPROM wears out after about 100k writes", "Deep sleep: microamps", "Average current sets life", "1000 mAh at 0.35 mA: about 119 days"]
    },
    {
      id: 'choosing-board', title: 'Choosing a Board', tags: ['mcu'],
      chain: ["List what you need", "Pins and peripherals", "Wireless or not", "Power and size", "Ecosystem and community"],
      blurb: 'Okay, so the board aisle is a popularity contest. Here is the quick gossip on who is who, so you do not rebuild your project three times.',
      detail: `<strong>Ask yourself first</strong>
1. How many pins and what kind (ADC, PWM, I2C, SPI)?
2. Wireless needed (Wi-Fi, BLE)?
3. Battery life vs power?
4. Speed and memory (audio, signal processing, camera)?
5. Size and cost? Quantity?
6. Software and community?

<strong>Quick comparison</strong>, the lineup:
• <strong>Arduino Uno / Nano (ATmega328P)</strong>: the easy one, huge community, 5 V, no wireless, low speed. Great for learning, simple sensors and actuators.
• <strong>ESP32</strong>: cheap, fast, Wi-Fi and BLE, lots of pins. 3.3 V. The great default for IoT and wearables. Catch: noisy ADC.
• <strong>ESP8266</strong>: the older Wi-Fi chip. Fewer pins. Yesterday\'s news, but still around.
• <strong>Raspberry Pi Pico (RP2040)</strong>: cheap, fast dual core, flexible PIO state machines, great MicroPython support. No built-in radio (Pico W has Wi-Fi).
• <strong>STM32</strong>: huge family, professional, many peripherals, steep learning curve.
• <strong>nRF52 (Nordic)</strong>: best-in-class BLE and low power. Ideal for wearables.
• <strong>Teensy 4.x</strong>: 600 MHz speed demon, great for audio and fast data.
• <strong>Raspberry Pi (Linux)</strong>: when you need a full OS, cameras, networking, or ML.

<strong>Languages</strong>: Arduino C/C++ (most examples), MicroPython/CircuitPython (fast to try), PlatformIO (professional workflow), Rust (modern, safe).

<strong>Rules of thumb</strong>
• Start with whatever has tutorials for your sensors. Time saved beats a fancier chip.
• Choose 3.3 V parts when mixing with modern sensors.
• For a battery wearable with BLE: nRF52 or ESP32 with sleep.
• For a robot with several motors and sensors: ESP32 or a Pico, plus drivers.
• For a custom product: pick a module with pre-approved radio (FCC/CE) to skip the lab testing headache.

<strong>Dev boards vs bare chips</strong>: use dev boards for prototypes. Go to a custom PCB once the design stops changing.

Stock and price swing around. Check current availability and datasheets.`,
      memory: 'Pick the tool for the job, not the flashiest one. A hammer is perfect, right up until the job needs a screwdriver.',
      examTip: 'Voltage compatibility is a silent killer. Check 3.3 V vs 5 V on every sensor and module before wiring anything.',
      tryTip: 'Write your next project\'s needs on paper (number of ADC inputs, wireless?, battery?). Then match each requirement to a board in the list above.',
      facts: ["Uno: 5 V, simple", "ESP32: Wi-Fi + BLE, 3.3 V", "Pico: cheap and fast", "nRF52: best for BLE wearables", "Teensy 4: 600 MHz", "Use certified radio modules"]
    },
    {
      id: 'debugging-mcu', title: 'Debugging Hardware and Code', tags: ['mcu', 'build'],
      chain: ["Reproduce the bug", "Print and blink", "Measure with a meter", "Split the problem", "Fix one thing at a time"],
      blurb: 'Okay, real talk: half of electronics is debugging. A calm, step-by-step detective routine beats panic and random changes every single time.',
      detail: `<strong>The mindset</strong>: change ONE thing at a time. Write down what you tried. Changing five things at once is how you lose the culprit.

<strong>Tools, cheapest first</strong>
1. <strong>Serial prints</strong>: print values, states, timestamps. Your best friend and your first witness.
2. <strong>LED on a spare pin</strong>: blink it to prove the code actually reached a point.
3. <strong>Multimeter</strong>: check supply voltage at the chip pins, continuity of wires, and voltage on the signal pins.
4. <strong>Logic analyzer</strong> (cheap USB 8-channel clones, with free software like PulseView/sigrok): see I2C, SPI, UART timing. Priceless. It reads the chip\'s private conversations.
5. <strong>Oscilloscope</strong>: see analog waveforms, noise, PWM, ringing.
6. <strong>Debugger</strong> (SWD, on ARM chips): breakpoints and full inspection. The interrogation room.

<strong>The top 10 usual suspects</strong>
1. <strong>No common ground</strong>. Number one, always.
2. Wrong voltage (3.3 vs 5 V) or a sagging supply (brown-out resets).
3. <strong>Floating inputs</strong>.
4. Wrong baud rate or wiring (TX to TX, two people both talking and nobody listening).
5. Wrong I2C address or missing pull-ups.
6. Pin conflicts (two functions on one pin, or boot-strapping pins).
7. <strong>Blocking code</strong> (delay) or missed interrupts.
8. Integer overflow / wrong types. (A 16-bit int overflows at 32,767.)
9. Loose breadboard contacts. (Do the wiggle test.)
10. Using a library without reading its notes.

<strong>Divide and conquer</strong>: disconnect everything except the failing part. Test the sensor alone with a minimal sketch. Add parts back one at a time until the bad one blows its cover.

<strong>Check power first</strong>: measure the voltage at the chip pins WHILE it runs. Plot twist: a motor starting can drop the supply and reset the board.

<strong>Smoke test</strong>: first power-up with a current-limited supply. Watch the current. A short circuit shows up as maximum current immediately. Sniff for hot parts.

<strong>Rubber duck</strong>: explain the problem aloud, step by step, to a literal duck. Often the answer just pops out mid-sentence.

<strong>Keep a log</strong>: date, change, result. Photos of wiring.`,
      memory: 'Power, ground, signal, code, in that order. If the lights are off, do not go debug the software.',
      examTip: 'Measure before you theorize. A 10-second multimeter check beats an hour of guessing about code.',
      tryTip: 'Deliberately break a working circuit in three ways (swap SDA/SCL, remove ground, wrong baud). Learn what each failure looks like, so you spot them instantly later.',
      facts: ["Change one thing at a time", "Serial prints first", "Check supply at the chip pins", "Logic analyzers decode buses", "Common ground issues are #1", "Keep a debug log"]
    }
  ]
},
{
  id: 'robotics', icon: '🤖', title: 'Robotics Foundations',
  subtitle: 'Sense, think, act. Wheels, motors, kinematics and keeping the power clean.',
  concepts: [
    {
      id: 'robot-anatomy', title: 'Anatomy of a Robot', tags: ['robot'],
      chain: ["Sensors perceive", "Controller thinks", "Actuators act", "Power feeds all", "Chassis holds it together"],
      blurb: 'Okay, so every robot is secretly a nosy neighbor on a loop: peek out the window, gossip with yourself about what you saw, do something dramatic, peek again. The hardware is just whatever keeps that loop spinning.',
      detail: `Okay, so a robot is a <strong>sense-think-act</strong> loop, and it never gets bored of it:
1. <strong>Sense</strong>: sensors measure the world and the robot's own state. The eyes and ears of the operation.
2. <strong>Think</strong>: a controller (MCU or computer) decides what to do. The gossip brain.
3. <strong>Act</strong>: actuators move something. The drama.
4. Repeat, 10 to 1,000 times per second. Yes, per second. This thing never sleeps.

Meet the cast:
• <strong>Chassis / frame</strong>: the body. 3D printed, acrylic, aluminium.
• <strong>Actuators</strong>: the muscles. DC motors with gearboxes, servos, steppers.
• <strong>Motor drivers</strong>: H-bridges (TB6612, DRV8833) that deliver the current the little controller cannot. The bouncer-meets-bodyguard of the group.
• <strong>Sensors</strong>: encoders (wheel rotation), ultrasonic/IR/LIDAR (distance), IMU (tilt, turn), line sensors, cameras, bumpers. The informants.
• <strong>Controller</strong>: ESP32, Pico, Arduino, or a Raspberry Pi for vision. The one who decides what is true.
• <strong>Power</strong>: LiPo or NiMH battery, regulators, fuse, switch. Pays the bills, gets blamed for everything.
• <strong>Communication</strong>: Bluetooth or Wi-Fi for remote control and telemetry. The group chat.

<strong>Levels of control</strong> (the chain of command)
1. <strong>Low-level</strong>: motor speed loops (PID), at 100 Hz to 1 kHz. The reflexes.
2. <strong>Mid-level</strong>: behaviors (follow line, avoid obstacle). The habits.
3. <strong>High-level</strong>: planning, mapping, goals. The big dreams.

<strong>Reactive vs deliberative</strong>: plot twist, there are two personalities. Reactive robots respond directly to sensors (simple, robust, no overthinking). Deliberative ones build a model and plan (smarter, more compute, more drama). Most good robots mix both.

<strong>Degrees of freedom (DOF)</strong>: the independent ways a body can move. A wheeled robot on a floor has 3 (x, y, heading), but it can control only 2 directly. It is <strong>non-holonomic</strong>, which is a fancy way of saying it cannot slide sideways like a crab. A human arm: 7. Show off.

Design rules (the tea on not crying later):
• Start with a simple wheeled base.
• Get each subsystem working alone (motors, then sensors, then control).
• Plan the power budget early (motors dominate, they are the greedy ones).
• Add an emergency stop and a safe default (motors off if the controller resets).

Robotics is where every gossip thread in this course meets: electronics, code, control theory, mechanics. Everybody is invited to this party.`,
      memory: 'Sense, think, act, repeat. Same as you crossing the road: look, decide, step, look again, and judge the driver a little.',
      examTip: 'Do not start with the cool arm or the AI. Start with a base that drives straight and stops reliably. Everything else is gossip built on that foundation.',
      tryTip: 'Sketch a block diagram of a robot you would like to build: boxes for sensors, controller, drivers, motors, battery. Draw arrows for signals and for power. Who talks to whom? That is the whole story.',
      facts: ["Sense, think, act", "Drivers deliver motor current", "Encoders measure wheel rotation", "Non-holonomic: cannot slide sideways", "Reactive vs deliberative", "Add an emergency stop"]
    },
    {
      id: 'dc-motors-drivers', title: 'DC Motors and Drivers', tags: ['robot'],
      chain: ["Current makes torque", "Voltage sets speed", "Gearbox trades speed for torque", "Stall current is huge", "H-bridge reverses direction"],
      blurb: 'The muscle of most robots. Cheap, simple, and full of juicy surprises like stall current and back-EMF.',
      detail: `Okay, so a <strong>brushed DC motor</strong> is dead simple: voltage makes it spin, current makes torque.
• Speed is roughly proportional to <strong>voltage</strong>.
• Torque is roughly proportional to <strong>current</strong>.
• Plot twist: as it speeds up, it generates <strong>back-EMF</strong> (a voltage that fights the supply), which limits current. The motor is basically arguing with the battery.

<strong>Stall current</strong>: the scandal. When the shaft is blocked, back-EMF is zero, nobody is pushing back, and current is V / R_winding. A small 6 V hobby motor with 2 Ohm winding: <strong>3 A stall</strong>. Size your driver and supply for stall, or add current limiting, or watch things burn.

<strong>Gearboxes</strong>: motors spin fast with the strength of a toddler (thousands of rpm, little torque). A gear ratio of 100:1 gives 1/100 the speed and about 100 times the torque (minus losses). You trade speed for muscle. Typical robot gearmotors: 100 to 300 rpm at the wheel.

<strong>Speed control</strong>: PWM on the driver (1 to 20 kHz). Flicker the power on and off really fast. 50% duty gives about half speed.

<strong>H-bridge drivers</strong> reverse direction by swapping polarity, like flipping the battery around really quickly:
• <strong>TB6612FNG</strong>: 1.2 A per channel, efficient. Great for small robots.
• <strong>DRV8833</strong>: low voltage, 1.5 A.
• <strong>L298N</strong>: old, drops about 2 V per channel as heat, bulky. The gas-guzzler. Avoid for battery robots.
• <strong>BTS7960</strong>: 40 A class for big motors.

<strong>Wiring tips</strong>
• <strong>Flyback diodes</strong> (they catch the voltage spike when a coil stops being fed) are built into the good drivers.
• Put a 100 nF ceramic across the motor terminals, and a bulk capacitor (100 to 470 uF) on the driver supply, to suppress noise.
• Separate motor and logic ground paths until they meet at one point.

<strong>Feedback</strong>: add an <strong>encoder</strong> (magnetic or optical) to count rotation: 12 pulses per motor-shaft turn x 50:1 gearbox = 600 counts per wheel revolution. Needed for straight driving and speed control (PID). Without it, the motor is just spinning and hoping.

<strong>Power math</strong>: mechanical power = torque x angular speed. Motor efficiency 50 to 80%. The rest leaves as heat. Gossip about wasted energy.

<strong>Brushless (BLDC)</strong> motors: the fancy cousin, more efficient, need ESCs (drones, gimbals).`,
      memory: 'Voltage sets speed, current sets torque. Block the shaft and the current rockets, because the motor has nothing pushing back. Like a bouncer who suddenly stopped saying no.',
      examTip: 'Always budget for stall current. A robot that works on the table and resets when it hits a wall is a classic brown-out: stall current yanks the supply down and the MCU faints.',
      tryTip: 'Measure your motor winding resistance with a meter, then compute stall current at your battery voltage. Compare with your driver\'s rating. If the driver loses, you just found a future smoke signal.',
      facts: ["Speed ~ voltage", "Torque ~ current", "Stall current = V / R", "Gear 100:1: slower, 100x torque", "TB6612: 1.2 A per channel", "Encoders count rotation"]
    },
    {
      id: 'servos-steppers', title: 'Servos and Stepper Motors', tags: ['robot'],
      chain: ["Servo: position by pulse width", "Stepper: move in fixed steps", "Open-loop vs closed-loop", "Holding torque", "Choose by need"],
      blurb: 'Two motors that actually know where they are. One takes a pulse-width order, the other just counts its steps like a gym bro.',
      detail: `<strong>Hobby servo</strong> (SG90, MG996R): a motor, gears, a potentiometer and a control board in one little case. You tell it an <strong>angle</strong>, and it goes there and holds. Obedient.
• Control signal: <strong>50 Hz</strong>, pulse width <strong>1 to 2 ms</strong> (1.5 ms = center). The length of the pulse is the order. In Arduino: <code>servo.write(angle)</code>.
• Range: usually 0 to 180 degrees (continuous-rotation servos turn it into speed control, plot twist).
• Power: 5 to 6 V, with <strong>stall current of 0.5 to 2 A</strong>. Do NOT power from the microcontroller 5 V pin when several servos run. Use a separate supply with a shared ground, plus a 470 uF capacitor.
• Jitter often means noisy power or too weak a supply. The servo is shaking from hunger.
• Use: robot arms, grippers, steering, camera pan/tilt.

<strong>Stepper motor</strong>: rotates in <strong>fixed steps</strong>, like walking with a pedometer. A typical one has 200 steps per revolution (<strong>1.8 degrees</strong> per step).
• Driver (A4988, DRV8825, TMC2209) takes STEP and DIR pins. Each pulse = one step. Simple.
• <strong>Microstepping</strong> (1/16 etc.) smooths motion and gives 3,200 steps per turn.
• Run <strong>open-loop</strong>: no sensor needed, if the load is within torque, it never loses steps. Overload and it skips silently. No error message, just quiet betrayal.
• Has <strong>holding torque</strong> (it resists when stopped), but draws current all the time (warm). Stubborn and a bit of a heater.
• Set the driver\'s current limit to the motor rating (e.g. 1.0 A). Wrong limit = hot or weak.
• Use: 3D printers, CNC, camera sliders, precise positioning.

<strong>Choosing</strong> (who gets invited):
• Need an angle and a cheap solution: servo.
• Need precise, repeatable positioning with continuous rotation or long travel: stepper.
• Need speed and efficiency with feedback: DC gearmotor + encoder.
• Heavy loads, accuracy: industrial servo (BLDC with encoder).

<strong>Calculation</strong>: stepper with a lead screw of 8 mm per revolution, 200 steps x 16 microsteps = 3,200: resolution = 8 / 3,200 = <strong>2.5 micrometers</strong> per microstep (though real accuracy is lower, brochures love to flatter).`,
      memory: 'Servo = "go to 90 degrees and stay there". Stepper = "take 200 small steps, no sensors needed". DC motor = "spin, and I will tell you how fast".',
      examTip: 'Powering servos from the MCU 5 V pin is the top reason for resets and jitter. Give them their own supply and tie the grounds together. Servos are divas, they need their own dressing room.',
      tryTip: 'Sweep a servo from 0 to 180 degrees slowly. Add a 470 uF capacitor across its power pins and see if the jitter at the end of travel disappears.',
      facts: ["Servo: 50 Hz, 1 to 2 ms", "Servo stall 0.5 to 2 A", "Stepper: 200 steps = 1.8 degrees", "Microstepping smooths motion", "Steppers can lose steps when overloaded", "Common drivers: A4988, TMC2209"]
    },
    {
      id: 'diff-drive-kinematics', title: 'Differential Drive and Odometry', tags: ['robot', 'control'],
      chain: ["Two wheels, two speeds", "v = (vL + vR) / 2", "omega = (vR - vL) / L", "Integrate to track position", "Errors drift"],
      blurb: 'How a two-wheeled robot turns, and how it guesses where it is by counting wheel clicks. Spoiler: the guess gets worse the longer it goes.',
      detail: `Okay, so a <strong>differential-drive</strong> robot has two independent drive wheels (plus a caster to keep it from tipping). Speed and steering come from the two wheel speeds, v_L and v_R. L = distance between wheels. The whole trick is that the wheels disagree on purpose.

<strong>Forward speed</strong>: <strong>v = (v_R + v_L) / 2</strong>. Average the two.
<strong>Turn rate</strong>: <strong>omega = (v_R - v_L) / L</strong> (rad/s, counter-clockwise positive). The gap between them is the turn.
• Both equal: straight line.
• Opposite speeds: spin in place. Dramatic exit.
• One stopped: pivot around that wheel.

Wheel speed from RPM: v = 2 pi r x (rpm / 60).
• Wheel radius 3 cm, 100 rpm: v = 2 x 3.1416 x 0.03 x 1.667 = <strong>0.314 m/s</strong>.

<strong>Odometry</strong> (dead reckoning): estimate position by adding up wheel motion. Basically, "I walked this many steps, so I must be about here."
• Each encoder tick moves a wheel by distance d = (2 pi r) / (counts per revolution).
• Every small step: delta_s = (d_R + d_L) / 2; delta_theta = (d_R - d_L) / L.
• x += delta_s cos(theta), y += delta_s sin(theta), theta += delta_theta.

<strong>Problems</strong>, aka the tea: wheel slip, different wheel diameters, floor bumps, and encoder resolution. Errors <strong>accumulate</strong> (drift). After 10 m, a 1% error is 10 cm, and heading errors grow worse. Little lies compound into big lies. Fix by fusing with other sensors: IMU gyro for heading, line markers, vision, GPS, or LIDAR localization. That is <strong>sensor fusion</strong>, getting a second source to check the first one\'s story.

<strong>Driving straight</strong>: two motors never match, they are rivals. Use encoder feedback and a PID (next section) on the speed difference.

<strong>Alternatives</strong>: car-like (Ackermann) steering for outdoor robots, omni or mecanum wheels (sideways motion, holonomic), tracked robots (tank), legs.

<strong>Turning angle math</strong>: to spin 90 degrees in place with wheel spacing L = 0.15 m: each wheel travels an arc of (L/2) x (pi/2) = 0.075 x 1.571 = <strong>0.118 m</strong> in opposite directions. Count encoder ticks to match.

Trig and calculus from the Math course show up here: this is integrating velocity into position, with sine and cosine for the heading. Old friends, new party.`,
      memory: 'Differential drive = steering a shopping trolley by pushing one side more. The difference between the wheels is the turn.',
      examTip: 'Odometry drifts, always. Treat it as a short-term estimate and correct it with an absolute reference (a wall, a line, a gyro, a marker). Never trust a story that has no second witness.',
      tryTip: 'Drive your robot 1 m forward using only encoder counts, then measure the real distance. Compute the correction factor and put it in your code.',
      facts: ["v = (vR + vL)/2", "omega = (vR - vL)/L", "v = 2 pi r rpm/60", "Odometry integrates wheel motion", "Errors accumulate", "Fuse with a gyro"]
    },
    {
      id: 'robot-sensing', title: 'Robot Sensors and Fusion', tags: ['robot', 'signal'],
      chain: ["Distance: ultrasonic, IR, LIDAR", "Motion: IMU, encoders", "Vision: camera", "Each sensor is noisy", "Fuse them for a better answer"],
      blurb: 'No single sensor tells the whole truth. Every one of them has a bias and a bad habit. Combine a few unreliable witnesses and you get very close to the real story.',
      detail: `<strong>Distance sensors</strong> (the nosy ones)
• <strong>Ultrasonic (HC-SR04)</strong>: 2 cm to 4 m, wide beam, struggles with soft or angled surfaces. Shouts and listens for the echo. Distance = 343 x t / 2.
• <strong>IR (Sharp GP2Y0A21)</strong>: analog, non-linear, 10 to 80 cm. Sunlight messes with it. Diva.
• <strong>Time-of-flight (VL53L0X)</strong>: laser, up to about 2 m, I2C, accurate. The reliable one.
• <strong>LIDAR</strong>: spinning laser, 2D map of the room (RPLIDAR, cheap ones around 8 to 12 m). The one who sees everything.

<strong>Motion and orientation</strong>
• <strong>Wheel encoders</strong>: rotation counts.
• <strong>IMU</strong> (accelerometer + gyroscope, MPU-6050, BNO055): tilt, rotation rate.
  • Gyro: rate of turning. Integrate for angle, but it <strong>drifts</strong>.
  • Accelerometer: gravity direction gives tilt. Noisy with motion.
• <strong>Magnetometer</strong>: compass (disturbed by motors, they are always causing trouble).
• <strong>GPS</strong>: outdoors, 2 to 5 m accuracy (cm with RTK).

<strong>Line and contact</strong>: IR reflectance arrays, bump switches, limit switches.

<strong>Vision</strong>: camera + Raspberry Pi or ESP32-CAM. Color tracking with OpenCV, AprilTags for position.

<strong>Fusion: the complementary filter</strong> (simple, effective): combine a gyro (good short term, drifts) and an accelerometer (noisy, no drift).
<strong>angle = 0.98 x (angle + gyro x dt) + 0.02 x accel_angle</strong>
It trusts the gyro for fast changes and the accelerometer for slow corrections. Two witnesses, each covering for the other. Self-balancing robots use exactly this.

<strong>Kalman filter</strong>: the optimal version for linear systems with Gaussian noise. It tracks the estimate AND its uncertainty, and weighs sensors by how much it trusts them. Basically a detective who knows which witness lies more. Intuition is more important than the math at first.

<strong>Filtering noise</strong>
• Moving average (N samples).
• Exponential smoothing: y = alpha x new + (1 - alpha) x y_old.
• Median filter for spikes (great for ultrasonic outliers).

<strong>Calibrate</strong>: offsets (gyro bias at rest), scales, and mounting orientation.

Mind the sampling rates: IMU at 100 to 1,000 Hz, distance at 10 to 50 Hz.`,
      memory: 'Gyro is a friend with a short, accurate memory but a bad sense of direction over time. The accelerometer is a friend who is noisy but never loses the way. Combine them and you finally get a reliable story.',
      examTip: 'Always calibrate gyro bias by averaging readings while stationary at startup. A tiny offset integrates into a large angle error in seconds. Small lies, big scandal.',
      tryTip: 'Read an MPU-6050 and compute tilt angle three ways: accel only, gyro only, and complementary. Shake it and tilt it slowly, then compare the three plots.',
      facts: ["HC-SR04: 2 cm to 4 m", "VL53L0X: laser, I2C, about 2 m", "Gyro drifts, accel is noisy", "Complementary: 0.98 gyro + 0.02 accel", "Median filter kills spikes", "Calibrate gyro bias at rest"]
    },
    {
      id: 'robot-power', title: 'Power Design for Robots', tags: ['robot', 'build'],
      chain: ["Motors are hungry", "Budget the current", "Separate motor and logic power", "Bulk capacitors help", "Protect with a fuse"],
      blurb: 'Plot twist: most mysterious robot behavior (resets, jitter, weird sensor values) is a power problem in disguise. The code is innocent. Check the battery first.',
      detail: `<strong>Power budget</strong>: list every consumer and its peak current. Who is eating what?
• MCU + sensors: 100 to 300 mA.
• Wi-Fi/BLE bursts: up to 200+ mA.
• Servos: 0.2 A moving, up to 2 A stalled each.
• DC gearmotors: 0.2 to 1 A running, 2 to 5 A stalled each.
Add up with margin (50%). Choose a battery with enough capacity and discharge rate.

<strong>Battery capacity</strong>: runtime = capacity (mAh) / average current (mA). Example: robot averaging 700 mA with a 2,000 mAh pack: 2.9 hours (less with aging and cold, batteries hate the cold).

<strong>Battery choices</strong>
• <strong>NiMH AA x 6</strong> (7.2 V nominal): safe, easy, heavier.
• <strong>2S LiPo</strong> (7.4 V, 8.4 V full): light, high current. Needs balance charging and protection. High-maintenance, high-performance.
• <strong>1S Li-ion</strong> with boost: small robots.

<strong>Separate supplies</strong> (keep the roommates apart)
• Motors and servos take power directly from the battery (or a strong regulator), through the driver.
• Logic (MCU, sensors) gets its own regulated 5 V or 3.3 V, preferably through a buck regulator and a filtering LDO for analog sensors.
• Tie the grounds at a single point.

<strong>Noise and brown-outs</strong>: the real scandal.
• Motors start with a current surge that makes the battery voltage dip. If the dip hits the MCU rail, it resets. The brain faints every time the muscles flex.
• Fix: bulk capacitor (470 to 2,200 uF) at the motor driver, 100 nF across motor terminals, diode isolation or a separate regulator for logic, and thicker wires from the battery.
• Measure the logic rail with a scope while the motors start. Catch the culprit red-handed.

<strong>Protection</strong>
• <strong>Fuse</strong> or polyfuse in the battery line.
• <strong>Reverse-polarity</strong> protection (a P-MOSFET or a diode).
• <strong>Low-voltage cutoff</strong>: LiPo cells must not go below about 3.0 V each.
• <strong>Power switch</strong>, sized for the current.
• An <strong>emergency stop</strong> that cuts motor power.

<strong>Wire sizing</strong>: thin wire has resistance, and resistance steals voltage. 1 m of 22 AWG (0.054 Ohm/m x 2 for the loop = about 0.1 Ohm) at 3 A drops 0.3 V. Use short, thick wires for motor power (18 to 20 AWG).

<strong>Safety</strong>: LiPo packs can ignite if punctured, shorted or overcharged. Not a joke. Charge on a non-flammable surface, never unattended, and use a LiPo bag.`,
      memory: 'Motors are the loud, hungry roommates. Give them their own kitchen (supply), and keep the quiet MCU on a separate fridge.',
      examTip: 'If the robot resets only when the motors start, it is almost certainly the supply dipping. Add capacitance and separate the rails before touching code. Do not blame the innocent software.',
      tryTip: 'Probe the MCU supply with a scope (or a fast meter min/max mode) as motors start. If it dips below the minimum (like 4.5 V for 5 V logic), add capacitors or a separate regulator.',
      facts: ["Budget peak currents", "Separate motor and logic rails", "470 to 2200 uF at the driver", "LiPo cutoff about 3.0 V per cell", "Fuse and reverse protection", "Short, thick motor wires"]
    },
    {
      id: 'arms-inverse-kinematics', title: 'Arms and Inverse Kinematics', tags: ['robot', 'control'],
      chain: ["Joints and links", "Forward: angles to position", "Inverse: position to angles", "Law of cosines solves 2-link", "Limits and singularities"],
      blurb: 'Okay, so you know where the hand should go. Which angles should the joints take? That reverse puzzle is inverse kinematics, and it is secretly just trigonometry in a trench coat.',
      detail: `A robot arm is links connected by joints (revolute = rotating, prismatic = sliding). The <strong>end effector</strong> is the hand or tool, the part that actually does the gossiping with the world.

<strong>Forward kinematics</strong>: given joint angles, find the hand position. Easy: sum up the link vectors.
For a 2-link planar arm with link lengths L1, L2 and angles theta1 (shoulder), theta2 (elbow, relative):
• x = L1 cos(theta1) + L2 cos(theta1 + theta2)
• y = L1 sin(theta1) + L2 sin(theta1 + theta2)

<strong>Inverse kinematics (IK)</strong>: the hard direction. Given a target (x, y), find the angles.
1. Distance to target: r^2 = x^2 + y^2.
2. <strong>Law of cosines</strong> for the elbow: cos(theta2) = (r^2 - L1^2 - L2^2) / (2 L1 L2).
3. Shoulder: theta1 = atan2(y, x) - atan2(L2 sin(theta2), L1 + L2 cos(theta2)).

Example: L1 = L2 = 10 cm, target (10, 10): r^2 = 200, cos(theta2) = (200 - 200) / 200 = 0, so theta2 = <strong>90 degrees</strong>. theta1 = atan2(10, 10) - atan2(10, 10) = 45 - 45 = 0. (Shoulder flat, elbow bent 90. Check: x = 10 + 0 = 10, y = 0 + 10 = 10. The receipts match.)

The tea on the fine print:
• <strong>Two solutions</strong> (elbow up or down). Pick one, the arm does not care about your feelings.
• <strong>Reach limits</strong>: the target must be within |L1 - L2| and L1 + L2 of the base. Beyond that, no solution. You cannot grab what you cannot reach.
• <strong>Singularities</strong>: arm fully stretched, where small hand moves need huge joint speeds. The arm panics.
• <strong>Degrees of freedom</strong>: 6 DOF are needed to place a tool at any position and orientation in 3D.

<strong>Practical issues</strong>
• Servo resolution and backlash (gear slop) limit accuracy (about 1 degree = 0.17 cm at 10 cm reach).
• Joint torque: lifting a payload at full reach needs torque = weight x distance. 0.5 kg at 20 cm = 0.98 N m. A hobby servo gives about 1.5 to 15 kg-cm (0.15 to 1.5 N m). Check the numbers, servos love to overpromise.
• <strong>Smooth motion</strong>: interpolate between positions, with limited speed and acceleration, so servos do not jerk.

<strong>Libraries</strong>: for bigger arms use ROS MoveIt, or numerical IK solvers.

This is the trig section of the Math course in action: atan2, cosine law, and rotation matrices (matrices section). Everything you learned finally gets a job.`,
      memory: 'Forward = "I bent my arm this much, where is my hand?" Inverse = "I want my hand there, how much should I bend?" The second one has the puzzle, and the drama.',
      examTip: 'Always check reachability first: if the target is farther than L1 + L2, there is no solution, and your code must handle that instead of returning NaN.',
      tryTip: 'Draw a 2-link arm on graph paper with L1 = L2 = 10 cm. Compute IK for (15, 5) with the formulas, then check with a ruler and protractor.',
      facts: ["Forward kinematics is easy", "IK uses the law of cosines", "Two solutions: elbow up or down", "Reach: |L1 - L2| to L1 + L2", "6 DOF for full 3D pose", "Check torque: weight x distance"]
    }
  ]
},
{
  id: 'control', icon: '🎛️', title: 'Control Systems',
  subtitle: 'How machines correct themselves: feedback, PID, stability and filtering.',
  concepts: [
    {
      id: 'feedback-basics', title: 'Feedback and Closed-Loop Control', tags: ['control'],
      chain: ["Set a target", "Measure the result", "Error = target - measured", "Act to shrink the error", "Repeat"],
      blurb: 'Okay, so your thermostat has no clue how to heat a house. Plot twist: it does not need one. It just keeps nosing around, checking and correcting, like the neighbor who cannot stop peeking through the curtains. That nosy little habit runs everything from cruise control to rockets.',
      detail: `Okay, so there are two ways to run a machine, and one of them is pure wishful thinking.

<strong>Open loop</strong>: you command and hope. Set a motor to 50% PWM and just assume it spins at the right speed. Then a heavier load shows up, or the battery sags, and the speed is wrong. The worst part? You never find out. It is the friend who says "I'm on my way!" and never checks the map.

<strong>Closed loop (feedback)</strong>: now we are talking. You <em>measure</em> the result, compare it with the goal, and correct. Meet the cast:
• <strong>Setpoint (r)</strong>: where you want to be. The dream.
• <strong>Measurement (y)</strong>: where you actually are (the sensor spills this tea).
• <strong>Error: e = r - y</strong>. The gap between dream and reality. Every drama starts here.
• <strong>Controller</strong>: the gossip in the middle who turns the error into a command (u).
• <strong>Plant</strong>: the poor thing being controlled (motor, heater). Yes, engineers really call it "the plant."

The loop never stops: sense, compute error, control, actuate, repeat. Forever. Nosy and relentless.

<strong>Example: thermostat (on/off control)</strong>
• Target 21 C. Turn the heater ON below 20.5 C, OFF above 21.5 C. That one-degree gap is called <strong>hysteresis</strong>, and it is there so the heater does not click on and off like a nervous twitch. Simple and tough as nails.

<strong>Why feedback is magic</strong>
• It handles <strong>disturbances</strong> (door opened, load changed) without panicking.
• It handles <strong>uncertainty</strong>: you do not need a perfect model of the world.
• It can make a sloppy plant behave accurately. Total glow-up.

<strong>The costs (nothing is free, honey)</strong>
• You need a sensor, and sensors have noise and delay. Unreliable narrators.
• It can become <strong>unstable</strong> (oscillate or run away) if the gain is too high or the delay too long. Basically a rumor that gets louder every time it is repeated.

<strong>Cruise control</strong>: measure speed, compare with set speed, adjust throttle. Uphill, speed drops, error grows, throttle rises. Feedback loop, caught red-handed.

<strong>Biology does it too</strong>: body temperature (37 C), blood sugar, pupil size, and gene circuits (negative feedback keeps protein levels steady, as in the BioChem and Math courses). Your body has been gossiping with itself since before you were born.

Vocabulary drop: <strong>steady-state error</strong> (the leftover error at the end), <strong>rise time</strong> (how fast it gets going), <strong>overshoot</strong> (how far it goes past the target), <strong>settling time</strong> (how long until it calms down).

The golden rule: if you can measure it, you can control it. If you cannot measure it, you are just guessing, and guessing is not control.`,
      memory: 'Feedback is driving a car. You do not set the wheel once and pray. You look, nudge, look, nudge, nonstop, like a nervous driver on a first date.',
      examTip: 'On/off control needs hysteresis, or noise makes the output chatter like crazy and chews through your relays and heaters.',
      tryTip: 'Build a thermostat: a thermistor, an MCU and a small heater (or an LED as a stand-in). Add hysteresis of 0.5 degrees and watch it cycle around the target like a dog circling its bed.',
      facts: ["Error = setpoint - measurement", "Open vs closed loop", "Hysteresis stops chatter", "Feedback fights disturbances", "Too much gain can oscillate", "Cannot control what you cannot measure"]
    },
    {
      id: 'pid-control', title: 'PID Control', tags: ['control'],
      chain: ["P: react to the error now", "I: remove leftover error", "D: slow down before overshoot", "Sum the three", "Tune the gains"],
      blurb: 'The most used controller on Earth, and the tea is that it is just three gossips in a trench coat: one cares about now, one holds grudges about the past, one predicts the future. Add them up and they run most of industry.',
      detail: `Okay, so here is the formula, and then we meet the three personalities: <strong>u = Kp x e + Ki x (integral of e) + Kd x (de/dt)</strong>

• <strong>P (proportional)</strong>, the drama queen of the present: pushes in proportion to the current error. Big error, big push. Alone, it leaves a <strong>steady-state error</strong>, because when the error gets small the push gets too small to finish the job. It gives up right before the finish line.
• <strong>I (integral)</strong>, the one who holds grudges: adds up the error over time. Any leftover error keeps growing the push until it vanishes. That kills steady-state error, but too much makes overshoot and oscillation (grudges get out of hand). Watch for <strong>integral windup</strong>: the sum grows huge while the actuator is saturated (maxed out), like a grudge stewing for years. Clamp it.
• <strong>D (derivative)</strong>, the fortune teller: reacts to how fast the error is changing, and brakes before you overshoot. Plot twist: it also amplifies noise, because it reacts to every little twitch. So filter it.

<strong>Digital version</strong> (run every dt seconds):
<code>error = setpoint - measurement;</code>
<code>integral += error * dt;</code>
<code>derivative = (error - prevError) / dt;</code>
<code>output = Kp*error + Ki*integral + Kd*derivative;</code>
<code>prevError = error;</code>

<strong>Tuning by hand</strong> (the juicy recipe)
1. Set Ki = Kd = 0. Raise Kp until the system responds fast but starts to oscillate. Back off to about half.
2. Add Kd to damp the overshoot.
3. Add a small Ki to remove the leftover error.
4. Test with disturbances (push the robot, load the motor). Poke it and see if it keeps its cool.

<strong>Ziegler-Nichols</strong>: raise Kp until it just sustains oscillation (that is Ku, with period Tu), then Kp = 0.6 Ku, Ki = 1.2 Ku / Tu, Kd = 0.075 Ku Tu. A starting point only, and it is usually too aggressive. Think of it as the overeager intern.

<strong>Practical tips</strong>
• Clamp the output to the actuator range and stop integrating when saturated (anti-windup).
• Use a <strong>fixed, steady loop time</strong> (dt).
• Filter the measurement before the D term.
• Many systems need only PI (speed control) or PD (balancing). You do not always need the full trio.

Where it lives: motor speed, drone attitude, temperature control (3D printer hot end), line-following robots, self-balancing robots, insulin pumps (with care, because real bodies are involved).

Quick cheat table of who does what:
• Raise Kp: faster, more overshoot.
• Raise Ki: kills steady error, more overshoot, slower to settle.
• Raise Kd: less overshoot, more noise sensitivity.`,
      memory: 'P = present, I = past, D = future. Proportional gossips about right now, integral keeps a diary of every grudge, derivative reads tea leaves about what is coming.',
      examTip: 'Integral windup is the classic bug: a stuck actuator makes the integral explode, and then the system overshoots wildly for seconds after it frees up, like a grudge finally boiling over. Clamp it.',
      tryTip: 'Control the speed of a small DC motor with an encoder. Start with P only. Plot setpoint and measured speed over serial. Then add I and watch the final error vanish like a rumor being denied.',
      facts: ["u = Kp e + Ki integral(e) + Kd de/dt", "P: speed, I: accuracy, D: damping", "Windup: clamp the integral", "Tune P first", "Filter the D term", "Fixed dt matters"]
    },
    {
      id: 'stability-response', title: 'Stability and Step Response', tags: ['control'],
      chain: ["Apply a step to the setpoint", "Watch the response", "Rise time and overshoot", "Settling time", "Too much gain: unstable"],
      blurb: 'How do you judge a controller? You kick it and watch the reaction. Does it creep, snap, wobble, or have a full meltdown? The step response is the group chat where everyone shows their true colors.',
      detail: `Okay, so the standard test is simple: <strong>change the setpoint suddenly</strong> (that is a step) and plot how the system reacts. Sudden news, real reactions.

The numbers everyone gossips about:
• <strong>Rise time</strong>: time to go from 10% to 90% of the final value. How fast it jumps on the bandwagon.
• <strong>Overshoot</strong>: how far past the target it goes, in percent. 10 to 20% is common for fast systems. 0% for delicate ones (nobody wants a surgical robot that overreacts).
• <strong>Settling time</strong>: time to stay within 2 to 5% of the final value. How long until it stops fussing.
• <strong>Steady-state error</strong>: the leftover difference at the end. The grudge that never died.

<strong>Damping</strong> (three personalities):
• <strong>Underdamped</strong>: overshoots and rings. A drama queen who keeps reacting.
• <strong>Critically damped</strong>: fastest without overshoot. The cool, composed one.
• <strong>Overdamped</strong>: slow and smooth. Takes forever to respond but never makes a scene.

<strong>Instability</strong> is where it all goes wrong. Increase the gain far enough and the loop amplifies its own errors, so the output oscillates with growing amplitude (or slams into limits). Basically a rumor that grows with every retelling. Causes: <strong>too much gain</strong>, <strong>delay</strong> (sensor latency, slow loops), and <strong>lag</strong> in the plant.
• The rule: the more delay, the lower the gain you can afford.

<strong>First-order system</strong> (a heater, an RC filter, a motor's speed): the step response is 1 - e^(-t / tau). It hits 63% at 1 tau, 95% at 3 tau, 99% at 5 tau.
• Example: a motor with tau = 0.2 s reaches 95% in 0.6 s.

<strong>Second-order</strong> systems (mass-spring-damper, position control) can ring, with a natural frequency and a damping ratio. These are the ones with real personality.

<strong>Stability margins</strong>: how far you are from the cliff edge. Reading <strong>Bode plots</strong>: a phase margin above about 45 degrees is comfortable.

<strong>Poles (intuition)</strong>: the system's built-in time constants, its DNA. Poles on the left side of the complex plane mean a stable response that decays (calm). On the right: growing (chaos). On the imaginary axis: sustained oscillation (a broken record).

<strong>Practical test</strong>: after tuning, poke the system. Does it return smoothly? If it hums or buzzes, reduce Kd or filter the noise.

<strong>Saturation and limits</strong>: real actuators have maximum values. Ask for a "step" bigger than the actuator can give and the loop turns non-linear and slow. You can demand the moon, but the motor only has so much.`,
      memory: 'Rise, overshoot, settle. Is it fast, wobbly or lazy? A good controller shows up quickly and stays calm once it arrives.',
      examTip: 'Delay is the enemy of stability. Slow your loop from 1 kHz to 10 Hz and gains that worked fine will suddenly make it oscillate.',
      tryTip: 'Plot a step response of your motor controller. Measure rise time and overshoot, then change Kp and watch the trade-off play out like a soap opera.',
      facts: ["Rise time: 10% to 90%", "Overshoot in percent", "First order: 63% at 1 tau", "More delay = less allowed gain", "Phase margin above about 45 degrees", "Poles on the right: unstable"]
    },
    {
      id: 'transfer-function-intuition', title: 'Transfer Functions and Frequency Response (Intuition)', tags: ['control', 'signal'],
      chain: ["Describe a system by input to output", "G(s) = K / (tau s + 1)", "Frequency response", "Bode plot: gain vs frequency", "Bandwidth = how fast it follows"],
      blurb: 'Every system is a machine that turns inputs into outputs. The transfer function is its recipe, and the Bode plot is its personality profile: who it listens to, who it ignores, and how late it replies.',
      detail: `Okay, so a <strong>transfer function</strong> G(s) tells you how a linear system turns an input into an output, as a function of frequency (s = j x omega). Do you need the full Laplace theory? Nope. The intuition is where the gossip lives.

<strong>First-order lag</strong> (RC filter, heater, motor speed): <strong>G(s) = K / (tau s + 1)</strong>.
• K = DC gain (the steady output for a steady input).
• tau = time constant, how slow the system is to react. Corner frequency f = 1 / (2 pi tau).

<strong>Frequency response</strong>: feed in a sine wave of frequency f and watch what comes out: the amplitude ratio (gain) and the delay (phase). Like testing how a friend reacts to news told slowly versus yelled quickly.
• Below the corner: gain flat, phase near 0. Fully listening.
• At the corner: gain 0.707 (-3 dB), phase -45 degrees. Starting to tune out.
• Far above: gain falls at 20 dB per decade, phase approaches -90 degrees. Basically ghosting you.

<strong>Bode plot</strong>: gain (dB) and phase (degrees) against frequency on a log axis. A quick portrait of any filter, amplifier or controller. Its whole personality on one page.

<strong>Bandwidth</strong>: the frequency up to which the system follows its input well. For a control loop, it tells you how fast it can react. Rule of thumb: <strong>sample the loop at 10 to 20 times the desired bandwidth</strong>, and keep sensor noise filters well above it.

<strong>Series blocks multiply</strong> (or add in dB). A sensor, controller, and motor in a chain? Multiply their transfer functions. The rumor passes through each person and gets scaled each time.

<strong>Feedback loop</strong>: closed-loop transfer = G / (1 + G x C...). When the loop gain at the frequency where the phase reaches -180 degrees is below 1 (0 dB), the loop is stable. Translation: if the echo comes back weaker than the original, nobody screams.

Why this matters across the course (everything is connected, honey):
• Same math as RC filters and RLC resonance.
• Same math as the neuron membrane (RC with tau about 10 ms).
• It is the way an EEG amplifier's high-pass and low-pass shape the signal.
• Same Fourier thinking as the Physics course: any signal is a sum of sines, and the system treats each sine separately, like a bouncer with a different rule for every guest.

Plot twist: you can measure a transfer function with zero theory. Apply sine waves at several frequencies and record gain and phase. That is exactly what a network analyzer does.`,
      memory: 'A Bode plot is a system\'s fingerprint: at each frequency, how much does it let through, and how late does it show up?',
      examTip: 'A first-order system has gain -3 dB and phase -45 degrees at its corner frequency. Memorize these two facts and you can read most filter plots.',
      tryTip: 'Drive an RC low-pass with sine waves at 0.1x, 1x, and 10x its corner frequency. Record the amplitude. You should see about 1.0, 0.71, and 0.1. The filter is visibly losing interest.',
      facts: ["G(s) = K/(tau s + 1)", "Corner f = 1/(2 pi tau)", "-3 dB and -45 degrees at the corner", "20 dB/decade roll-off", "Sample at 10 to 20 x bandwidth", "Series blocks multiply"]
    },
    {
      id: 'state-estimation-filters', title: 'Filtering and State Estimation', tags: ['control', 'signal'],
      chain: ["Sensors are noisy", "Average over time", "Exponential smoothing", "Complementary filter", "Kalman filter weighs trust"],
      blurb: 'Raw sensor data is a jittery liar. Filters calm it down, and the fancy ones play detective: they cross-check several shaky witnesses and decide who to believe.',
      detail: `Okay, so sensors are noisy. Every single one. Here is how we clean up the gossip.

<strong>Moving average</strong>: average the last N samples. Simple. It cuts random noise by sqrt(N), but adds a delay of about N/2 samples. You get calm, but you get the news late.

<strong>Exponential smoothing (a one-line low-pass)</strong>:
<code>y = alpha * x + (1 - alpha) * y;</code>
• alpha near 1: little smoothing, fast. alpha near 0: heavy smoothing, slow.
• It is equivalent to an RC filter with tau = dt (1 - alpha) / alpha. At dt = 10 ms and alpha = 0.1, tau is about 90 ms.

<strong>Median filter</strong>: take the median of the last 3 to 7 samples. Superb at killing spikes (those ultrasonic glitches) without blurring edges. It ignores the one attention-seeker screaming in the corner.

<strong>Digital low-pass/high-pass/notch</strong>: biquad filters (Butterworth) and notch filters to kill the 50 or 60 Hz mains hum. Libraries make it easy. Fine print: causal filters add delay.

<strong>Complementary filter</strong>: two witnesses, each with a flaw. The gyro is fast but drifts. The accelerometer is slow but stable. Blend them: angle = 0.98 x (angle + gyro x dt) + 0.02 x accel. Best of both, like a power couple.

<strong>Kalman filter</strong>: the master detective, and it works in two steps:
1. <strong>Predict</strong>: use a model (like "position changes by velocity x dt") to guess the next state, and how unsure you are about it.
2. <strong>Update</strong>: when a measurement arrives, blend it with the prediction. The blend weight (the <strong>Kalman gain</strong>) depends on which source is more reliable.
• Noisy sensor, good model: trust the model. Noisy model, good sensor: trust the sensor. Believe the credible gossip.
• It outputs an estimate plus its uncertainty. It even admits how sure it is.
• Used in GPS, aircraft, phones, and robot localization.

<strong>Intuition example</strong>: tracking a ball's position with a noisy camera. The prediction says 10.0 m (uncertainty 0.5). The camera says 10.6 m (uncertainty 1.0). The estimate lands closer to the more certain one: about 10.12.

<strong>Which one to pick</strong>
• Spikes: median.
• Random noise on a slow signal: moving average or exponential.
• Two sensors that complement each other: complementary filter.
• Several sensors, a known model, and uncertainty matters: Kalman.

<strong>The trade-off (here is the tea)</strong>: every filter that smooths also delays. In control loops, that delay can destabilize things. Filter just enough, no more.

<strong>Biosignals</strong>: EEG uses band-pass filters (0.5 to 40 Hz), notch, and averaging (see the Neuro course). Brain gossip needs cleanup too.`,
      memory: 'Filtering is squinting at a jittery picture to see the shape. Squint too hard and you miss the fast stuff (delay). Squint too little and you are staring at static.',
      examTip: 'Smoothing is not free. Every bit of it adds lag. In a control loop, extra lag can turn a stable system into an oscillating mess.',
      tryTip: 'Read an ultrasonic sensor. Print raw, moving average (N = 5), exponential (alpha = 0.2), and median (N = 5) side by side. Wave a hand quickly and see which filter is the slowest to catch on.',
      facts: ["Moving average cuts noise by sqrt(N)", "Exponential: y = a x + (1-a) y", "Median kills spikes", "Complementary: gyro + accel", "Kalman: predict then update", "Smoothing adds delay"]
    },
    {
      id: 'sampling-delay-control', title: 'Digital Control: Loop Rate, Delay and Jitter', tags: ['control', 'mcu'],
      chain: ["Control runs in discrete steps", "Loop rate vs bandwidth", "Delays hurt stability", "Jitter adds noise", "Use timers, not delay()"],
      blurb: 'A digital controller only peeks at the world every dt seconds. Pick dt badly and your perfect design falls apart, because it missed the juicy part of the story.',
      detail: `Okay, so microcontroller code runs the control loop at discrete times: every dt = 1 / f_loop seconds. It is not watching constantly. It is checking in, like someone who only reads the group chat twice a day.

<strong>Choosing the loop rate</strong>
• At least <strong>10 times the closed-loop bandwidth</strong> you want (20 times is better).
• Motor speed loop: 100 Hz to 1 kHz.
• Balancing robot: 100 to 500 Hz.
• Temperature: 1 to 10 Hz (thermal systems are slow, they gossip at a snail's pace).
• Drone attitude: 500 Hz to 4 kHz (one wrong move and it is a pile of parts).

<strong>Delays</strong>: every step adds lag: sensor read, filter, computation, driver, actuator. Everyone in the chain takes a little time to pass the message along. Total delay lowers the phase margin: delay T at frequency f costs 360 x f x T degrees. Real numbers: a 10 ms delay at 10 Hz is 36 degrees of phase lost.

<strong>Jitter</strong>: irregular loop timing. PID math assumes a steady dt, so if dt wobbles, the D and I terms get noisy. Fixes:
• Run the loop from a <strong>hardware timer interrupt</strong> or a fixed-period millis() / micros() schedule.
• Measure the actual dt each cycle and use it in the math.
• Keep the work inside the loop short (no blocking calls, no Serial.print at high rates).

<strong>Computation time</strong>: floating-point on an 8-bit AVR is slow (about 50 to 100 us per multiply). On an ESP32 or ARM chip it is trivial. Integer math or fixed-point can save time on small chips.

<strong>Quantization</strong>: the ADC resolution and PWM resolution limit accuracy. A 10-bit PWM (1,024 steps) is smoother than 8-bit (256).

<strong>Aliasing in control</strong>: sample a vibrating sensor too slowly and it can fake slow oscillations that are not even real. A fake rumor! Add an anti-alias filter or sample faster.

<strong>Discretizing the PID</strong>: use Ki x dt for the integral and Kd / dt for the derivative. Change the loop rate and you must recompute the gains.

<strong>Test timing</strong>: toggle a spare pin each loop and look with a scope or logic analyzer. You see the true period and the jitter. Receipts, finally.

<strong>Rule of the game</strong>: slow and steady beats fast and uneven. A consistent 100 Hz loop beats an erratic 1 kHz one.`,
      memory: 'Digital control is taking a photo of the world every dt seconds. Too few photos and you miss the action. Uneven timing and your math gets seasick.',
      examTip: 'When tuning works on the bench and breaks in the full program, check the loop timing. Adding Serial.print or a Wi-Fi call can stretch dt by 10 times and push the loop into a tantrum.',
      tryTip: 'Toggle a pin once per loop and measure the period with a scope. Add a Serial.print and watch the jitter show up. Move the control loop into a timer interrupt and compare the receipts.',
      facts: ["Loop rate at least 10 x bandwidth", "Motor speed: 100 Hz to 1 kHz", "Delay costs 360 x f x T degrees", "Use a fixed dt", "Jitter adds noise", "Measure the loop with a spare pin"]
    }
  ]
},
{
  id: 'prototypes', icon: '🛠️', title: 'Building Prototypes',
  subtitle: 'From breadboard to a board you can hold: tools, soldering, safe practice and testing.',
  concepts: [
    {
      id: 'breadboard-to-pcb', title: 'From Breadboard to PCB', tags: ['build'],
      chain: ["Breadboard to try ideas", "Perfboard to make it sturdy", "Schematic in KiCad", "Layout and gerbers", "Order, solder, test"],
      blurb: 'Okay, so every shiny product you own started life as an ugly spaghetti of jumper wires on a breadboard. The tea: nobody is born with a clean circuit board. Here is the glow-up, step by step.',
      detail: `Okay, so here is the glow-up story. Every gadget has the same three-act career.

<strong>Stage 1: Breadboard</strong>. The messy first draft. Fast, zero soldering, total freedom. But it is a drama queen: loose contacts that wiggle at the worst moment, about 2 to 5 pF of stray capacitance (sneaky little hidden capacitors that nobody invited), and noise pickup like a gossip with a megaphone. Poor for high speed (above a few MHz) and for microvolt signals. Still great for learning and quick tests.

<strong>Stage 2: Perfboard / stripboard</strong>. The "I'm serious now" phase. You solder parts onto a grid. Permanent, no more wiggling, but the wiring turns into a bird's nest.

<strong>Stage 3: Custom PCB</strong>. The final form. Compact, reliable, low noise. The circuit finally gets a proper home.

<strong>PCB workflow (KiCad is free and professional, plot twist: the pros use it too)</strong>
1. <strong>Schematic</strong>: draw the circuit, assign footprints (the little pad outlines each part sits on), and run the electrical rules check, which is basically a nosy friend who spots your mistakes.
2. <strong>Layout</strong>: place parts, route traces (the copper wires), add a ground plane.
3. <strong>Design rules check</strong> (DRC) against the manufacturer's limits. The factory has rules, and breaking them gets your order bounced.
4. <strong>Gerber files</strong> (and a drill file, plus a bill of materials and a pick-and-place file). Think of Gerbers as the blueprint you mail to the factory.
5. <strong>Order</strong> from a board house (JLCPCB, PCBWay, OSH Park). 5 boards of a small 2-layer PCB: a few dollars. Yes, dollars. Assembly services are available too.
6. <strong>Solder</strong> and test. Moment of truth.

<strong>Layout basics (the unwritten rules of board gossip)</strong>
• <strong>Decoupling capacitors</strong> right at every IC power pin. Each chip needs its own tiny snack bar of charge next to it.
• A solid <strong>ground plane</strong> on one layer. Everybody needs a calm, shared floor to stand on.
• <strong>Short, direct traces</strong> for sensitive signals. Keep analog away from digital and switching parts, because noisy neighbors ruin quiet signals.
• <strong>Trace width</strong> by current: as a starting guess, 0.3 mm per amp on outer 1 oz copper, wider is better. Use a trace-width calculator (IPC-2221) for real designs.
• <strong>Via sizes</strong> (the little holes that hop a trace between layers), clearances (0.15 mm common), and a keepout under antennas.
• <strong>Test points</strong> for key signals and power, so your probe has somewhere to hang out.
• <strong>Silkscreen</strong> labels for polarity, pin 1, and connectors. Future you will be grateful.
• Leave room for rework: mounting holes, a way to program.

<strong>Footprints</strong>: choose parts you can actually solder. 0805 or 0603 SMD resistors are comfortable by hand. 0402 or QFN needs practice or assembly services. Through-hole is the friendliest.

<strong>Version your boards</strong>: write "rev A" on the silk and keep notes. Plot twist: first boards almost always have a mistake, so plan for a rev B.

<strong>Check before ordering</strong>: print the layout 1:1 on paper and place real parts on it. Catches wrong footprints.

Cost tip: 2-layer boards are cheap. Go to 4 layers for fast, dense or noise-sensitive designs.`,
      memory: 'Breadboard is the rough draft, perfboard is the proofread, PCB is the published book. Skip a draft and the editor (your wallet) charges you more.',
      examTip: 'Okay, so the cheapest trick in the book: print the PCB 1:1 on paper and place the real components on it before ordering. Two minutes, and it catches the wrong footprints that would have wrecked your board.',
      tryTip: 'Install KiCad and redo the LED + resistor + battery circuit as a schematic, then lay it out as a tiny board. Export Gerbers and view them in a Gerber viewer. Congrats, you just made the same files the factory reads.',
      facts: ["Breadboards add stray capacitance", "KiCad is free", "Gerber files go to the manufacturer", "About 0.3 mm per amp (rough start)", "Decouple every IC", "Expect a rev B"]
    },
    {
      id: 'soldering-tools', title: 'Soldering and Basic Tools', tags: ['build'],
      chain: ["Heat the joint, not the solder", "Flux helps it flow", "Shiny cone-shaped joint", "Right temperature", "Ventilate and be safe"],
      blurb: 'Okay, so soldering is a physical skill, like riding a bike. Ten bad joints later you will wonder why it ever seemed scary. The tea: everyone starts with ugly blobs.',
      detail: `Okay, so soldering is basically hot-metal glue with a very dramatic personality. Here is the toolkit and the technique.

<strong>Tools</strong>
• <strong>Soldering iron</strong> with temperature control (about 25 to 60 W). A good tip matters, the tip is the whole star of the show.
• <strong>Solder</strong>: leaded 60/40 melts at about 183 C (easier, but toxic: wash hands). Lead-free (SAC305) melts at about 217 to 227 C and is a bit of a diva. Use <strong>flux-core</strong> wire, 0.5 to 0.8 mm. Flux is the built-in cleaner that helps the solder flow.
• <strong>Flux</strong> (pen or paste), <strong>solder wick</strong> and a <strong>pump</strong> for removal. These are your undo buttons.
• <strong>Helping hands</strong>, tweezers, flush cutters, wire strippers.
• <strong>Multimeter</strong> (continuity beeper), and eventually an oscilloscope and a bench supply.

<strong>Temperature</strong>: about 320 to 350 C for leaded, 350 to 380 C for lead-free, tip on the work for 1 to 3 seconds. Too hot and the pads peel off and parts cook. Nobody wants a burnt pad.

<strong>Technique (the recipe)</strong>
1. Clean, tinned tip (add a bit of solder, wipe on brass wool). A dirty tip is like a dirty spoon, nothing sticks right.
2. Touch the iron to BOTH the pad and the lead at once for 1 second.
3. Feed solder to the joint (not to the iron). It should flow around.
4. Remove solder, then the iron. Do not move the part for 2 to 3 seconds. Hands off, the joint is setting.
5. A good joint is <strong>shiny and concave</strong>, like a small volcano.

<strong>Bad joints (the walk of shame)</strong>
• <strong>Cold joint</strong>: dull, grainy, blobby. The solder never really melted properly. Reheat with fresh flux.
• <strong>Bridge</strong>: solder joining two pins that should not be friends. Fix with wick.
• <strong>Too little</strong>: not covering the pad.

<strong>SMD tips</strong>: tin one pad, hold the part with tweezers, solder one end, then the other. For fine-pitch ICs: drag soldering with lots of flux, or hot air / reflow.

<strong>Safety (do not skip, this is the serious bit)</strong>
• <strong>Ventilation</strong> (fan or fume extractor). Flux fumes are irritating.
• The iron is 350 C. Use a stand. Never leave it on unattended.
• Eye protection (solder spits, wire clippings fly).
• Wash hands after leaded solder.
• Keep a small fire safety plan.

<strong>Practice</strong>: solder 20 joints on a scrap board before touching something you care about.

<strong>Inspect</strong>: with a magnifier or phone macro. Then test continuity, and check for shorts between power and ground BEFORE connecting power.`,
      memory: 'Heat the metal, not the solder. If the joint is hot enough, it pulls the solder in like a magnet, like gossip pulling a crowd.',
      examTip: 'Okay, so before the very first power-up, always check for a power-to-ground short with the meter in continuity mode. One quick beep test saves your chips.',
      tryTip: 'Practice on a cheap through-hole kit (like a simple blinker). Solder all joints, then check them with a magnifier. Aim for shiny cones, not dull blobs.',
      facts: ["Leaded 60/40 melts about 183 C", "Lead-free about 217 to 227 C", "Iron at 320 to 380 C", "Shiny concave joint = good", "Flux-core solder", "Check for shorts before power"]
    },
    {
      id: 'safe-lab-practice', title: 'Safe Lab Practice', tags: ['build'],
      chain: ["Know the hazards", "Low voltage only", "Protect with fuses and limits", "Treat batteries with respect", "Static kills chips"],
      blurb: 'Okay, so this is the boring chapter. Plot twist: it is the one that keeps your fingers, eyes, lungs and projects alive. Read it. Seriously.',
      detail: `Okay, so nobody gossips about safety, and that is exactly why people get hurt. Here is the juicy-but-serious version.

<strong>Electrical</strong>
• <strong>No mains work.</strong> Build only from low-voltage batteries or certified plug-in supplies. Mains can kill, and homemade mains equipment starts fires. This is the one rule with zero wiggle room.
• <strong>Current-limited bench supply</strong> for first power-ups: set the limit to your expected current plus a little. A short shows up instantly as the limit hits. It is a bouncer for your circuit.
• <strong>Fuses</strong> in battery lines. The fuse is the dramatic one that sacrifices itself so everything else lives.
• Check polarity twice. Reversed power kills chips and electrolytic capacitors can burst.
• Discharge large capacitors before touching. They hold grudges (and charge).
• Do not wear metal jewelry on the bench (shorts).

<strong>Batteries</strong>
• <strong>LiPo/Li-ion</strong>: the diva of batteries. They can ignite if punctured, shorted, overcharged or over-discharged. Use protected cells or a protection board, a proper balance charger, never charge unattended, charge in a LiPo bag or on a non-flammable surface, and never use a swollen pack.
• Never mix old and new batteries.
• Dispose of at recycling points.

<strong>Body-contact electronics</strong> (EEG and other biosignals):
• Battery power only, no mains connection while worn.
• Current-limited electrodes.
• Not for use near the heart or on people with implants. Educational use only.

<strong>Soldering and heat</strong>
• Iron stand, ventilation, eye protection.
• Hot glue and heat guns burn.

<strong>Mechanical</strong>
• Robots can pinch. Motors and props injure. Use guards, stay clear while testing, put the robot on blocks with wheels off the ground for the first run. A robot that runs away on day one is not a cute story.
• An easy-to-reach <strong>emergency stop</strong>.

<strong>Lasers and bright LEDs</strong>: never point at eyes. Use goggles for stronger ones.

<strong>ESD (static discharge)</strong>: the silent assassin. A spark you cannot feel (under 3 kV) can destroy a chip. Touch a grounded metal object before handling parts, store in antistatic bags, use a wrist strap for sensitive work.

<strong>Habits</strong>
• Work in a tidy space with a clear power switch.
• Never work tired.
• Know where the fire extinguisher is.
• Work with someone nearby when doing anything risky.
• Read warnings on datasheets and modules.

If something smells hot or smokes: <strong>unplug first</strong>, then investigate.`,
      memory: 'Low voltage, battery power, fuse in line, eyes protected, hands washed. Five habits that stop almost every accident before it becomes a story.',
      examTip: 'The tea: the first power-up is the most dangerous moment of any build. Use a current limit and watch the meter. If the current slams into the limit immediately, switch off and hunt for a short.',
      tryTip: 'Make a checklist card for your bench: polarity, shorts check, current limit, fuse, ventilation, eyes. Tape it above your desk and use it every time.',
      facts: ["No mains work", "Current-limited first power-up", "Fuses in battery lines", "LiPo: protect, charge safely", "Battery only for body-contact devices", "ESD can silently kill chips"]
    },
    {
      id: 'testing-measurement', title: 'Testing and Measurement', tags: ['build', 'signal'],
      chain: ["Multimeter first", "Scope shows the waveform", "Logic analyzer decodes buses", "Test one block at a time", "Write down results"],
      blurb: 'Okay, so you cannot fix what you cannot see. A multimeter and a scope turn "I think it is broken" into "I know exactly where the drama is".',
      detail: `Okay, so debugging by guessing is like solving a mystery by yelling at the suspects. Measuring is how you get actual evidence.

<strong>Multimeter</strong> (the first tool to buy, the detective's notepad)
• <strong>DC voltage</strong>: check supply rails, signal levels.
• <strong>Continuity</strong> (beeper): check wires, solder joints, shorts. A beep means "these two are connected".
• <strong>Resistance</strong>: with the circuit unpowered.
• <strong>Current</strong>: in series (switch to the mA/A jack!). Wrong setup blows the fuse, and the meter holds a grudge.
• <strong>Diode mode</strong>: test diodes, LEDs, transistor junctions.
• Typical input impedance 10 MOhm. It loads high-impedance nodes slightly, so even the spy changes the scene a little.

<strong>Oscilloscope</strong>: voltage vs time. It is the security camera footage of your circuit.
• Bandwidth: pick at least 5 times the highest signal frequency. Hobby: 20 to 100 MHz.
• <strong>Probe</strong>: use 10x. Connect the ground clip near the point you measure (a long ground lead rings and distorts fast edges).
• Adjust <strong>volts/div</strong> and <strong>time/div</strong>, use <strong>trigger</strong> to freeze the picture so it stops swimming around.
• Use it to see PWM, noise, ripple, rise times, startup glitches.
• Cheap USB or handheld scopes and the Analog Discovery-class tools are great for learning.

<strong>Logic analyzer</strong> (8 to 16 channels, cheap): captures digital lines and decodes I2C, SPI, UART. It eavesdrops on the chips chatting. Finding wrong addresses and timing errors becomes easy.

<strong>Bench power supply</strong>: adjustable voltage and current limit.

<strong>Function generator</strong>: injects known signals (sine, square) for testing filters and amplifiers.

<strong>Test method (the investigation plan)</strong>
1. <strong>Power check</strong>: right voltages at the right pins, with the circuit running.
2. <strong>Block by block</strong>: supply, then clock/MCU, then each sensor, then outputs.
3. <strong>Known inputs</strong>: feed a known signal and check the output matches the math.
4. <strong>Worst case</strong>: low battery, high load, hot, cold. Stress the gossip out of it.
5. <strong>Soak test</strong>: run for hours. Watch for resets and drift.
6. <strong>Write down</strong> measured values so you can compare later.

<strong>Noise floor test</strong> for amplifiers: short the inputs and record. The RMS tells the baseline.

<strong>Calibration</strong>: compare your sensor with a trusted reference at two or more points.

Habit: before assuming a part is broken, measure its pins. Plot twist: most "dead chips" are wiring or power issues.`,
      memory: 'Meter for "is it there?", scope for "what does it look like?", logic analyzer for "what are they saying?". Three questions, three tools, zero guessing.',
      examTip: 'Okay, so a scope\'s long ground clip lead acts like an antenna and gossips noise into your picture. For fast signals, use a short ground spring on the probe tip, not the long alligator lead.',
      tryTip: 'Measure the 5 V pin of your board with a meter, then with a scope in AC-coupled mode at 10 mV/div. The ripple you see is the quality of your power supply, and it is usually more dramatic than you expected.',
      facts: ["Current: meter in series", "Continuity beeper finds shorts", "Scope bandwidth 5x signal", "Use 10x probes", "Logic analyzer decodes I2C, SPI, UART", "Test block by block"]
    },
    {
      id: 'project-roadmap', title: 'Project Roadmap and Documentation', tags: ['build', 'robot'],
      chain: ["Blink an LED", "Read a sensor", "Drive a motor", "Close the loop", "Design your own board"],
      blurb: 'Okay, so here is a ladder of projects from "blink an LED" to a finished device, plus the habits that make projects actually get finished. The tea: most projects die at 80 percent.',
      detail: `Okay, so most people start ten projects and finish zero. Let us fix that. Here is the ladder.

<strong>Project ladder</strong> (each step builds on the last, like a season of a show)
1. <strong>Blink</strong>: LED + resistor, then code. Learn the toolchain. This is your "hello world".
2. <strong>Button + LED</strong>: inputs, pull-ups, debouncing (a button bounces like a nervous ping-pong ball, so you filter it).
3. <strong>Sensor to serial</strong>: analog (LDR, thermistor), then I2C (IMU, BME280). Plot the data.
4. <strong>PWM + motor</strong>: fade LEDs, spin a motor with a transistor and diode.
5. <strong>Servo and display</strong>: move something, show something.
6. <strong>Closed loop</strong>: thermostat or motor speed with PID. Now the circuit has opinions and corrects itself.
7. <strong>Wireless</strong>: send data over BLE or Wi-Fi to a phone or laptop.
8. <strong>Robot</strong>: two-wheeled with ultrasonic and line sensors.
9. <strong>Custom PCB</strong>: take a working breadboard design and lay it out.
10. <strong>Product thinking</strong>: enclosure, battery life, safety, documentation.

For biosignals (Neuro course): alpha test with a ready EEG board, then your own front end, then streaming and a BCI. Yes, this ladder connects straight to brain stuff.

<strong>How to finish projects</strong>
• Define a <strong>minimum version</strong> first, and a "done" test (e.g. robot follows a line for 2 minutes).
• Build in small steps. Test after each.
• Make the <strong>riskiest part</strong> work first (the one thing you have never done). Do not save the scary bit for last.
• Cut features, not corners on safety.

<strong>Documentation habits (future you is a stranger who forgot everything)</strong>
• <strong>Git</strong> for code and design files.
• <strong>Wiring diagram</strong> (photo or Fritzing drawing) and a <strong>pin table</strong>.
• <strong>Bill of materials</strong> with part numbers.
• <strong>Lab notebook</strong>: date, what you changed, what happened, measurements.
• A README with how to build, flash and use it.
• Save datasheets with the project.

<strong>Learning loop</strong>: build, break, measure, explain. The most valuable step is explaining, to a friend or a rubber duck. If you can explain why it works, you understand it.

<strong>Community</strong>: forums, Discord groups and open hardware projects. Share failures too. Debugging stories are the best gossip and they teach the most.

<strong>Next steps in this suite</strong>: Math for the formulas, Physics for the waves and fields, Neuro for the BCI project, and Cyber for securing your devices.`,
      memory: 'Climb the ladder one rung at a time. Skipping rungs does not make you faster, it makes you fall, and everyone hears about it.',
      examTip: 'Write the "done" test before you start: one sentence that tells you when the project works. Without it, projects never end, they just haunt you.',
      tryTip: 'Pick your next project from the ladder. Write a one-sentence "done" test, a parts list, and a pin table before buying anything.',
      facts: ["Start with Blink", "Minimum version first", "Risky part first", "Use git and a lab notebook", "Pin table and BOM", "Explaining proves understanding"]
    }
  ]
},
{
  id: 'quickref', icon: '⚡', title: 'Quick Reference',
  subtitle: 'Formulas, standard values and a troubleshooting checklist for your bench.',
  concepts: [
    {
      id: 'ref-formulas', title: 'Cheat Sheet: Circuit Formulas', tags: ['ref'],
      chain: ["DC", "AC and filters", "Transistors and op-amps", "Power", "Digital"],
      blurb: 'Okay, so this is the whole course gossip column in one place: every formula, one line each. Screenshot-worthy.',
      detail: `Okay, so here is every juicy formula from the course, no storytelling, just the receipts.

<strong>DC basics</strong>
• V = I R. P = V I = I^2 R = V^2 / R.
• Series: R = R1 + R2. Parallel: 1/R = 1/R1 + 1/R2.
• Divider: Vout = Vin R2 / (R1 + R2).
• LED resistor: R = (Vsupply - Vf) / I. (5 V, 2 V, 20 mA: 150 Ohm.)
• KCL: currents at a node sum to 0. KVL: loop voltages sum to 0.

<strong>AC, filters, resonance</strong>
• RMS = peak / 1.414. 230 V RMS peaks at 325 V.
• Xc = 1 / (2 pi f C). XL = 2 pi f L.
• tau = R C. fc = 1 / (2 pi R C).
• f0 = 1 / (2 pi sqrt(L C)).
• dB = 20 log10(Vout / Vin): 2x = 6 dB, 10x = 20 dB.

<strong>Parts</strong>
• Capacitor energy: (1/2) C V^2. Inductor: (1/2) L I^2. V = L di/dt.
• BJT: Ic = beta Ib, VBE = 0.7 V. Switch with forced beta 10: Rb = (V - 0.7) / (Ic / 10).
• MOSFET loss: I^2 Rds(on).
• Op-amp non-inverting gain: 1 + Rf/Rg. Inverting: -Rf/Rin.

<strong>Power supplies</strong>
• Linear loss: (Vin - Vout) x I.
• Buck: Vout = D x Vin. Boost: Vout = Vin / (1 - D).
• Ripple: dV = I / (f C). Bridge drop 1.4 V.
• Battery life: hours = mAh / mA.

<strong>Timing and data</strong>
• 555 astable: f = 1.44 / ((R1 + 2 R2) C). Monostable: 1.1 R C.
• ADC LSB = Vref / 2^N. Nyquist: fs > 2 fmax.
• PWM average = duty x Vhigh. Servo: 50 Hz, 1 to 2 ms.
• UART 8N1: 10 bits per byte. 115200 baud = 11.5 KB/s.
• Ultrasonic distance = 343 t / 2.

<strong>Control</strong>
• PID: u = Kp e + Ki integral(e) + Kd de/dt.
• Loop rate at least 10x bandwidth.
• Differential drive: v = (vR + vL)/2, omega = (vR - vL)/L.`,
      memory: 'Three to carry in your pocket like secrets: V = I R, fc = 1 / (2 pi R C), LSB = Vref / 2^N.',
      examTip: 'The tea on wrong answers: it is almost always units. Check prefixes on every formula, because mA vs A and uF vs nF cause most of the disasters.',
      facts: ["V = I R", "fc = 1/(2 pi R C)", "f0 = 1/(2 pi sqrt(LC))", "Buck: Vout = D Vin", "LSB = Vref/2^N", "PID: Kp, Ki, Kd"]
    },
    {
      id: 'ref-values-pinouts', title: 'Cheat Sheet: Values, Levels and Common Parts', tags: ['ref'],
      chain: ["Resistor code", "E12 values", "Logic levels", "Bus speeds", "Common chips"],
      blurb: 'Okay, so these are the tables you keep googling at 2 a.m. Now they live on one card. You are welcome.',
      detail: `Okay, so this is the "I know I looked this up yesterday" card. Everything you keep forgetting, in one spot.

<strong>Resistor color code</strong>: black 0, brown 1, red 2, orange 3, yellow 4, green 5, blue 6, violet 7, grey 8, white 9. Third band = zeros. Gold 5%, silver 10%, brown 1%.

<strong>E12 values</strong>: 10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82 (x 10^n).

<strong>Capacitor codes</strong>: 104 = 10 x 10^4 pF = 100 nF. 103 = 10 nF. 102 = 1 nF. 475 = 4.7 uF.

<strong>Voltage and logic</strong>
• Si diode 0.7 V. Schottky 0.3 V. Red LED about 2 V. White/blue LED about 3.2 V.
• 5 V logic: high above about 2.0 to 3.5 V depending on the family. 3.3 V logic: high above about 2.0 V.
• LiPo: 3.0 V empty, 3.7 V nominal, 4.2 V full.
• USB: 5 V, 500 mA (USB 2.0), 900 mA (USB 3.0), more with negotiation.
• Mains: 230 V / 50 Hz or 120 V / 60 Hz. Do not touch.

<strong>Current limits</strong>: MCU pin about 20 mA. Uno total 200 mA. Servo stall 0.5 to 2 A. Small motor stall 1 to 3 A. 22 AWG wire about 3 A (conservative chassis wiring), 18 AWG about 10 A.

<strong>Bus speeds</strong>
• UART: 9,600 to 115,200 baud. I2C: 100 / 400 kHz. SPI: 1 to 50 MHz. USB 2.0: 480 Mbit/s.
• I2C addresses: 0x3C OLED, 0x68 MPU-6050, 0x76/0x77 BME280, 0x48 ADS1115.

<strong>Common chips (the usual suspects)</strong>
• 555 timer. LM358 / MCP6002 op-amps. 7805 / AMS1117-3.3 regulators.
• 2N2222 / BC547 NPN. IRLZ44N / AO3400 logic MOSFETs. 1N4007 / 1N4148 / 1N5819 diodes.
• TB6612 / DRV8833 motor drivers. ULN2003 driver array. 74HC595 shift register.
• ATmega328P (Uno), ESP32, RP2040, nRF52.
• ADS1115 (16-bit ADC), ADS1299 (EEG), MPU-6050 (IMU), HC-SR04 (ultrasonic).

<strong>Prefixes</strong>: p 10^-12, n 10^-9, u 10^-6, m 10^-3, k 10^3, M 10^6, G 10^9.`,
      memory: 'Keep this tab open while building. Looking things up is a skill, not a weakness. Even the pros peek.',
      examTip: 'Plot twist that fools everyone: capacitor code "104" means 10 followed by 4 zeros in picofarads, so 100,000 pF = 100 nF. Beginners read it as 104 pF and wonder why nothing works.',
      facts: ["Black 0 to white 9", "104 = 100 nF", "LiPo 3.0 / 3.7 / 4.2 V", "I2C: 100 or 400 kHz", "MCU pin about 20 mA", "ADS1299 for EEG"]
    },
    {
      id: 'ref-troubleshooting', title: 'Cheat Sheet: Troubleshooting Checklist', tags: ['ref'],
      chain: ["Power", "Ground", "Wiring", "Code", "Environment"],
      blurb: 'Okay, so when nothing works, do not panic. Go down this list in order. It fixes most problems before you ever open a datasheet.',
      detail: `Okay, so your circuit is being dramatic and refuses to work. Breathe. Interrogate the suspects in this order.

<strong>1. Power</strong>
• Is it plugged in and switched on? Is the LED lit? (Yes, people forget. No judgment.)
• Measure the supply AT the chip pins, under load. Brown-outs (the voltage sags and the chip faints) reset boards.
• Right voltage for each part (3.3 V vs 5 V)?
• Any part getting hot or smelling hot? Unplug.

<strong>2. Ground</strong>
• Common ground between every board, sensor and power supply? Everybody needs to agree on what "zero" means.
• Motor return currents flowing through signal grounds?

<strong>3. Wiring</strong>
• Compare every connection to the schematic, wire by wire.
• Wiggle test on breadboard contacts and jumpers.
• TX to RX. SDA to SDA. Pin 1 orientation of chips. Polarity of caps and LEDs.
• Continuity-check suspicious wires. Check for shorts between power and ground.

<strong>4. Inputs and outputs</strong>
• Floating input pins? Add pull-ups. A floating pin is a rumor mill, it reads whatever noise it hears.
• Pin is the right one? Not a boot-strap or reserved pin?
• Current within limits? Use a transistor for loads.
• Pull-down on MOSFET gates?

<strong>5. Code</strong>
• Minimal test sketch for the failing part alone.
• Serial prints to see where it gets stuck.
• Correct baud rate, address, pin numbers, library version.
• Blocking delay() or an overflow? Variable types?
• Watchdog resets? Check the reset reason.

<strong>6. Signals</strong>
• Scope or logic analyzer on the bus. Is anything moving? Right levels? Right speed?
• Noise: add decoupling, shorten wires, twist pairs, separate grounds.

<strong>7. Environment</strong>
• Temperature, loose connectors, battery state, nearby motors or radios.
• Does it fail only when something else turns on? That is your culprit leaving fingerprints.

<strong>8. Rest</strong>
• Take a break and explain the problem aloud. The answer often appears.

<strong>Golden rules</strong>
• Change one thing at a time.
• Measure before guessing.
• Keep notes.
• If it smokes, unplug first, think later.

Between every attempt, ask: "What does the simplest possible version of this look like?" Go there, make it work, and add things back one at a time.`,
      memory: 'P-G-W-I-C-S-E: Power, Ground, Wiring, Inputs and outputs, Code, Signals, Environment. Work down the list like a detective, and do not skip a suspect.',
      examTip: 'The tea: if you have been stuck for over 30 minutes, you are probably looking in the wrong place. Go back to step 1 and re-measure the basics.',
      facts: ["Check power at the chip pins", "Common ground", "Wiggle test", "Minimal test sketch", "One change at a time", "Unplug if it smokes"]
    }
  ]
}
];

const ALL_CONCEPTS = SECTIONS.flatMap(s => s.concepts);

