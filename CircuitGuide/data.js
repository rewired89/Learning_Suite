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
      blurb: 'Three words that sound alike and mean different things. Get them straight and the rest of electronics stops being mysterious.',
      detail: `Okay, so picture water in a pipe.
• <strong>Charge</strong> (coulombs): the stuff that moves. Electrons carry -1.6 x 10^-19 C each.
• <strong>Voltage</strong> (volts, V): the <em>push</em>, the pressure. It is a difference between two points, never a thing at one point.
• <strong>Current</strong> (amps, A): how much charge flows per second. 1 A = 1 coulomb per second, about 6 x 10^18 electrons.

A circuit needs a <strong>complete loop</strong>: a source (battery), a path (wire), and a load (LED, motor). Break the loop anywhere and the current stops, which is all a switch does.

Conventional current points from + to -. Electrons actually flow the other way (Benjamin Franklin guessed wrong and we are stuck with it). Your math works either way, just be consistent.

Typical numbers:
• AA battery 1.5 V. USB 5 V. Car 12 V. Wall socket 120 or 230 V (do NOT touch).
• LED: about 10 to 20 mA. Phone charging: 1 to 3 A. Microcontroller pin: up to 20 mA.

Danger is mostly about <strong>current through your body</strong>. Around 10 mA across the chest starts to hurt, about 100 mA can stop the heart. Wet skin is a much better conductor. Batteries up to 12 V are safe to touch. Mains is not.

Voltage does not "go through" a wire. It is measured across things. Current goes through things.`,
      memory: 'Voltage = pressure across, Current = flow through, Resistance = pinch. V is Across, I is Through, "I = flow, V = push".',
      examTip: 'Always say "voltage ACROSS the resistor" and "current THROUGH the resistor". That single habit prevents half the beginner errors.',
      tryTip: 'Grab a coin cell (3 V) and an LED. Touch the long leg to + and the short leg to -. Flip it around and it stays dark. Polarity matters for diodes.',
      facts: ["1 A = 1 C/s", "Voltage is a difference", "Complete loop needed", "LED about 10 to 20 mA", "AA = 1.5 V, USB = 5 V", "10 mA across the chest hurts"]
    },
    {
      id: 'ohms-law-power', title: 'Ohm\'s Law and Power', tags: ['basics'],
      chain: ["V = I x R", "P = V x I", "Pick the resistor for an LED", "Power turns into heat", "Check the resistor's watt rating"],
      blurb: 'One equation designs 80% of beginner circuits. And power is why things get hot.',
      detail: `<strong>Ohm's law: V = I x R</strong>. Any two give you the third.
• 5 V across 1 kOhm: I = 5 mA.
• 12 V and 0.5 A: R = 24 Ohm.

<strong>Power: P = V x I = I^2 R = V^2 / R</strong> (watts).

<strong>The LED resistor recipe</strong> (you will do this a hundred times):
• Supply 5 V, LED drop 2 V, wanted current 20 mA.
• R = (5 - 2) / 0.02 = <strong>150 Ohm</strong>. A 220 Ohm resistor is fine too (13.6 mA, a bit dimmer, longer life).
• Power in the resistor: I^2 R = 0.02^2 x 150 = 0.06 W. A 1/4 W (0.25 W) resistor has loads of margin.

Why an LED needs a resistor: an LED has almost no resistance once it conducts, so the current is limited by whatever is in series. No resistor, and it burns out in a flash.

Heat check: a 100 Ohm resistor with 0.5 A: P = 0.25 x 100 = 25 W. That is an iron, not a resistor. Always check the watts.

Ohm's law only holds for <strong>ohmic</strong> parts (resistors). Diodes, LEDs and transistors are non-linear: double the voltage does not double the current.

Quick scale: 1 mA through 1 kOhm = 1 V. That is a very handy mental anchor for sensors and microcontrollers.`,
      memory: 'The magic triangle: V on top, I and R below. Cover the one you want.',
      examTip: 'Convert units first. 20 mA is 0.02 A. Using 20 in the formula gives a resistor 1,000 times too small.',
      tryTip: 'Calculate the resistor for a red LED (2 V) on a 3.3 V pin at 10 mA: (3.3 - 2) / 0.01 = 130 Ohm. Grab the nearest value you have, and test.',
      facts: ["V = I R", "P = V I = I^2 R", "LED at 5 V, 20 mA: 150 Ohm", "1 mA x 1 kOhm = 1 V", "1/4 W resistors are common", "Check power before heat"]
    },
    {
      id: 'series-parallel', title: 'Series and Parallel', tags: ['basics'],
      chain: ["Series: one path", "Same current everywhere", "Parallel: branches", "Same voltage on each", "Combine to simplify"],
      blurb: 'Two ways to connect parts. Choose the wrong one and your whole string of lights dies when one bulb does.',
      detail: `<strong>Series</strong> (head to tail): same current through all. Resistances add: <strong>R = R1 + R2</strong>. Voltages divide in proportion.

<strong>Parallel</strong> (side by side): same voltage across each. Resistance falls: <strong>1/R = 1/R1 + 1/R2</strong>. For two: R = (R1 R2) / (R1 + R2).
• Two 1 kOhm in parallel = 500 Ohm. A 1 kOhm with a 100 Ohm = 91 Ohm (always less than the smallest one).

<strong>Voltage divider</strong>: two resistors in series split the voltage. <strong>Vout = Vin x R2 / (R1 + R2)</strong>.
• 5 V with 10 kOhm and 10 kOhm: 2.5 V. With 10 kOhm and 20 kOhm (R2 = 20k): 3.33 V.
• Used to scale a battery voltage down for a microcontroller's input.

<strong>Current divider</strong>: parallel branches share current, more through the smaller resistance.

Where you see it:
• House wiring is parallel, so each socket gets full voltage and one device off does not stop the others.
• Batteries in series add voltage (4 x 1.5 V = 6 V). In parallel they add capacity (mAh) and keep the voltage.
• LEDs in parallel need their OWN resistor each. Sharing one resistor makes them steal current from each other.

Tip: simplify step by step. Combine the parallel groups, then the series ones, until one resistor remains, then expand back.`,
      memory: 'Series = one lane road, parallel = many roads between two towns. More roads, less resistance.',
      examTip: 'Parallel resistance is ALWAYS smaller than the smallest branch. If your answer is bigger, you added when you should have flipped.',
      tryTip: 'Build a divider from 10 kOhm and 4.7 kOhm on a 5 V supply. Predict the middle voltage (5 x 4.7 / 14.7 = 1.6 V when the 4.7k is the bottom resistor), then measure with a meter.',
      facts: ["Series: R adds", "Parallel: 1/R adds", "Divider: Vout = Vin R2/(R1+R2)", "Batteries in series add volts", "Each parallel LED needs its own resistor", "Parallel < smallest branch"]
    },
    {
      id: 'kirchhoff', title: 'Kirchhoff\'s Laws', tags: ['basics'],
      chain: ["Current in = current out", "Voltages round a loop sum to 0", "Write equations", "Solve for unknowns", "Check with simulation"],
      blurb: 'Two accounting rules that work on every circuit ever built: charge does not vanish, and energy does not appear from nowhere.',
      detail: `<strong>KCL (current law)</strong>: at any junction, the currents flowing in equal the currents flowing out. Charge cannot pile up at a point.

<strong>KVL (voltage law)</strong>: going around any closed loop, the voltage rises and drops add up to zero. Energy is conserved.

Example loop: 9 V battery, then R1 = 100 Ohm, then R2 = 200 Ohm, back to the battery.
• KVL: 9 - I(100) - I(200) = 0, so I = 9 / 300 = <strong>30 mA</strong>.
• Drop across R1: 3 V. Across R2: 6 V. Total 9 V.

Example junction: 5 mA comes in, 2 mA leaves down one branch, so <strong>3 mA</strong> must leave down the other.

Method for bigger circuits:
1. Label currents with guessed directions.
2. Write KCL at junctions and KVL for each loop.
3. Solve the equations (substitution, or matrices from the Math course).
4. A negative answer just means your guessed direction was backwards.

<strong>Nodal analysis</strong>: pick a ground, let unknown voltages be at each node, write KCL at each. It is what circuit simulators do.

<strong>Superposition</strong>: in a linear circuit with several sources, solve with one source at a time (others zeroed: voltage sources become wires, current sources become opens) and add the results.

<strong>Thevenin</strong>: any messy linear circuit, seen from two terminals, acts like one voltage source with one resistor. Great for thinking about a sensor and its load.

Free software: LTspice, Falstad's online simulator (circuitjs), and KiCad's ngspice let you check your math visually.`,
      memory: 'KCL = what flows into a node must flow out (no pile-ups). KVL = a round trip ends where it started, so the net voltage change is zero.',
      examTip: 'A negative current just means the real direction is opposite your guess. Do not redo the problem, just flip the arrow.',
      tryTip: 'Download LTspice or open Falstad\'s circuit simulator and recreate the 9 V, 100 Ohm, 200 Ohm loop. Compare the simulated 30 mA to your math.',
      facts: ["KCL: sum of currents at a node = 0", "KVL: sum of voltages in a loop = 0", "9 V, 100 + 200 Ohm: 30 mA", "Negative result = flipped direction", "Superposition for linear circuits", "Thevenin equivalent"]
    },
    {
      id: 'dc-vs-ac', title: 'DC vs AC', tags: ['basics'],
      chain: ["DC: steady one direction", "AC: swings back and forth", "Frequency and amplitude", "RMS = effective value", "Why the grid uses AC"],
      blurb: 'Batteries give DC. Walls give AC. Same electricity, very different behavior around coils and capacitors.',
      detail: `<strong>DC</strong> (direct current): voltage stays one polarity. Batteries, USB, solar panels, your microcontroller.

<strong>AC</strong> (alternating current): voltage swings sinusoidally. Mains is <strong>50 Hz</strong> (Europe, most of the world) or <strong>60 Hz</strong> (Americas, parts of Asia).

For a sine wave: V(t) = V_peak sin(2 pi f t).
• <strong>RMS</strong> = peak / sqrt(2) = 0.707 x peak. It is the DC value that would heat a resistor equally.
• "230 V" mains is RMS. The peak is 230 x 1.414 = <strong>325 V</strong>. Peak to peak is 650 V.
• "120 V" mains peaks at 170 V.

Why AC for the grid: transformers step AC voltage up for long-distance lines (less current, less loss) and down for homes. DC could not do that cheaply in the 1880s (the "War of the Currents": Edison versus Tesla and Westinghouse). Modern high-voltage DC lines now exist for very long routes.

Behavior difference: capacitors block DC but pass AC. Inductors pass DC but resist AC. That is how filters work.

Other waveforms: square waves (digital clocks), triangles, pulses (PWM), noise. All repeating ones are sums of sines.

Safety note: this course is for low-voltage DC projects. Mains AC can kill. Use ready-made, certified power adapters and never open them.

<strong>AC mains hum</strong> at 50 or 60 Hz is the nemesis of sensitive measurements like EEG, and the reason clean battery power matters.

Handy: a wall adapter labeled "12 V DC 1 A" gives 12 W max.`,
      memory: 'RMS = the "honest average" of a wave for power. Peak = RMS x 1.414. Say it with your mains number: 230 x 1.414 = 325.',
      examTip: 'Meters read RMS for AC. If you view 325 V peaks on a scope, a meter will read 230 V. Both are right.',
      tryTip: 'Measure a 9 V battery with a multimeter in DC mode. Then look up what AC mode does: it ignores steady voltage. Do NOT probe mains.',
      facts: ["Mains 50 or 60 Hz", "RMS = peak / sqrt(2)", "230 V RMS peaks at 325 V", "Capacitors pass AC, block DC", "Transformers need AC", "Mains is dangerous"]
    },
    {
      id: 'ground-reference', title: 'Ground and Reference Points', tags: ['basics'],
      chain: ["Voltage needs a reference", "Pick one node as 0 V", "That is 'ground'", "Everything returns there", "Bad ground, strange bugs"],
      blurb: 'Ground is not magic and not always the Earth. It is just the point everyone agrees to call zero, and the road every current takes home.',
      detail: `A voltage is always measured <em>between two points</em>. In a circuit we pick one point as the reference and call it <strong>ground (0 V)</strong>. All other voltages are quoted relative to it.

Kinds of ground:
• <strong>Signal ground / circuit common</strong>: the 0 V rail on your board. The battery's negative terminal, usually.
• <strong>Chassis ground</strong>: the metal case.
• <strong>Earth ground</strong>: a real connection to the planet via a rod or the building's wiring. Only matters for mains-powered gear and lightning safety.

A battery-powered circuit has no earth connection at all, and works fine. "Ground" there is just its negative rail.

Golden rules:
• <strong>Connect the grounds</strong> of everything that talks together. Two boards sharing a signal wire but not a ground = the signal has no reference, so nonsense or nothing.
• Every current has to <strong>return</strong> to its source. Think of the return path as half the circuit.
• Keep high-current return paths away from sensitive ones. A motor's return current flowing in a thin ground wire creates a voltage drop (V = I R), which shifts the "zero" for your sensor. Fix: <strong>star ground</strong>, where power and sensitive grounds meet at a single point.
• Ground loops: two ground paths between devices form a loop that picks up hum.

Handy: 5 A of motor current through 0.1 Ohm of wire drops 0.5 V. That is plenty to confuse a 3.3 V logic input.

Multimeter tip: put the black probe on circuit ground and red on the point to measure. If the readings seem weird, you are probably not on the ground you think you are.`,
      memory: 'Ground = sea level for voltage. Every height is "above sea level". Two islands with different sea levels cannot compare heights.',
      examTip: 'When two devices misbehave when connected, check the shared ground FIRST. It is the number one hidden cause in hobby electronics.',
      tryTip: 'Power an LED from a pin of one board but give it the ground of another board that is NOT connected to the first. It will not light. Join the grounds and it does.',
      facts: ["Ground = 0 V reference", "Battery circuits need no earth", "Connect grounds of linked devices", "Star ground for clean measurements", "5 A over 0.1 Ohm = 0.5 V drop", "Return path matters"]
    },
    {
      id: 'reading-schematics', title: 'Reading Schematics and Datasheets', tags: ['basics', 'build'],
      chain: ["Schematic = a map of connections", "Symbols for parts", "Names like R1, C2, U1", "Nets connect pins", "Datasheet is the manual"],
      blurb: 'A schematic is a subway map for electrons. It shows connections, not physical layout. And every chip comes with a rulebook called the datasheet.',
      detail: `A <strong>schematic</strong> shows how parts connect, not where they sit.

Symbols you will see:
• Resistor: zig-zag (US) or box (IEC). Capacitor: two parallel lines (polarized one has a +). Inductor: coils.
• Diode: triangle and bar (current goes the triangle way). LED: diode with arrows.
• Transistors: BJT has base, collector, emitter. MOSFET has gate, drain, source.
• Ground: three lines or a downward triangle. Power rails: labeled +5V, +3V3, VCC.
• Op-amp: triangle with + and - inputs.

<strong>Reference designators</strong>: R = resistor, C = capacitor, L = inductor, D = diode, Q = transistor, U = integrated circuit, J = connector, SW = switch, Y = crystal. Numbers identify the instance: R1, R2, U1.

<strong>Nets</strong>: wires that touch are one net. Labels with the same name are connected even without a drawn line. Dots show a junction. Crossing wires without a dot do NOT connect.

<strong>Datasheet</strong>: the gold-mine PDF for each chip. Read these first:
1. <strong>Absolute maximum ratings</strong>: exceed and it dies.
2. <strong>Recommended operating conditions</strong>: where it works properly.
3. <strong>Pinout</strong> and pin 1 marking (a dot or notch).
4. <strong>Typical application circuit</strong>: a free starting design.
5. Electrical characteristics: noise, speed, current.

Rules of thumb: pin numbers go counter-clockwise from the notch when viewed from above. Always confirm by looking at the datasheet's pinout, not memory.

Tools: KiCad (free) draws schematics and turns them into circuit boards.`,
      memory: 'Schematic = subway map (connections only). Layout = the real street map. Datasheet = the manual that tells you what the stops are for.',
      examTip: 'Absolute maximum ratings are NOT operating values. Staying just below them is still unsafe over time.',
      tryTip: 'Download the datasheet for a 555 timer or an ATmega328P. Find the pinout, the supply voltage range, and the maximum current per pin. Write them down.',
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
      blurb: 'The humble workhorse. Every circuit has dozens of them and they quietly keep everything else from burning up.',
      detail: `A resistor opposes current: <strong>V = I R</strong>. Units: ohms (Ohm), kOhm (10^3), MOhm (10^6).

<strong>Color code</strong> (digits): <strong>black 0, brown 1, red 2, orange 3, yellow 4, green 5, blue 6, violet 7, grey 8, white 9</strong>.
• 4-band: first two bands = digits, third = multiplier (number of zeros), fourth = tolerance (gold 5%, silver 10%).
• Brown-black-red-gold = 1, 0, x100 = <strong>1 kOhm, 5%</strong>.
• Yellow-violet-orange = 4, 7, x1000 = 47 kOhm.
• 5-band (precision) has three digits, a multiplier, then tolerance (brown 1%).

<strong>Standard values (E12 series)</strong>: 10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82 (times powers of 10). Each is about 20% above the last. E24 and E96 have more steps for precision work.

<strong>Power rating</strong>: common through-hole parts are 1/4 W (0.25 W), SMD 0402 about 1/16 W, 0603 about 1/10 W. Keep actual dissipation to half the rating.

Common jobs:
• <strong>Current limiting</strong> (LEDs).
• <strong>Pull-up / pull-down</strong>: 4.7 to 10 kOhm to hold a pin at a known level.
• <strong>Voltage dividers</strong>.
• <strong>Series damping</strong> on fast signals (33 to 100 Ohm).
• <strong>Gate resistors</strong> on MOSFETs.

Real-world quirks: tolerance (a 5% 1 kOhm can be 950 to 1,050), temperature drift, and the noise they make: <strong>thermal noise V = sqrt(4 k T R B)</strong>, which is why precision analog uses low-value or metal film resistors.

Variable ones: <strong>potentiometers</strong> (knobs, 3 terminals, act as dividers) and <strong>trimmers</strong>.

Sensor resistors: thermistors (temperature), LDRs (light).`,
      memory: 'Color code: "Bad Boys Run Over Yellow Gardens But Violet Gets Wet": Black, Brown, Red, Orange, Yellow, Green, Blue, Violet, Grey, White. 0 to 9.',
      examTip: 'Use the third band as "number of zeros". Orange means three zeros, not "3 ohms".',
      tryTip: 'Pick 5 resistors from a mixed bag. Read the color code, predict the value, then measure with a multimeter. Within tolerance? If not, check the band order.',
      facts: ["Black 0 to white 9", "Brown-black-red = 1 kOhm", "E12: 10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82", "Gold = 5%, brown = 1%", "1/4 W typical", "Pull-ups: 4.7 to 10 kOhm"]
    },
    {
      id: 'capacitors', title: 'Capacitors', tags: ['comp'],
      chain: ["Stores charge", "Blocks DC, passes AC", "Decoupling keeps rails steady", "Filtering and timing", "Watch the polarity"],
      blurb: 'The tiny energy bucket that smooths power, filters noise and sets timing. Place one wrong and your chip resets randomly.',
      detail: `<strong>C = Q / V</strong> (farads). Real parts: pF (10^-12), nF (10^-9), uF (10^-6).

Types:
• <strong>Ceramic</strong> (MLCC): small, non-polar, 1 pF to 100 uF. Great for decoupling. Beware: high-value ceramics lose much of their capacity at their rated DC voltage.
• <strong>Electrolytic</strong>: big values (1 uF to thousands), <strong>polarized</strong>. Reverse it and it can pop or vent. The stripe marks the negative side.
• <strong>Tantalum</strong>: compact, polarized, dislikes surges.
• <strong>Film</strong>: precise, stable, for audio and timing.
• <strong>Supercapacitors</strong>: farads of capacity at low voltage.

<strong>Impedance</strong>: X_c = 1 / (2 pi f C). A 100 nF cap at 1 kHz: 1,592 Ohm. At 1 MHz: 1.6 Ohm. High frequency sees it as nearly a short.

<strong>Decoupling (bypass) capacitors</strong>: put <strong>100 nF</strong> (0.1 uF) as close as possible to every IC's power pin. They supply quick bursts of current so the supply voltage does not dip when the chip switches. Add 10 uF nearby for bigger bumps.

Other jobs:
• <strong>Smoothing</strong> in power supplies (big electrolytics).
• <strong>Coupling</strong>: pass AC signals, block DC offset (like an audio input).
• <strong>Timing</strong>: RC delays, oscillators (tau = R C).
• <strong>Energy</strong>: E = (1/2) C V^2. 1,000 uF at 12 V stores 0.072 J.

Safety: big charged capacitors (camera flashes, power supplies) can hold lethal charge for a while. Discharge before touching.

Voltage rating: choose at least 1.5 to 2 times the real voltage.`,
      memory: 'Capacitor = a tiny bucket that fills and empties fast. Next to a chip, it is the water tank that keeps the tap steady.',
      examTip: 'Always check the stripe on an electrolytic cap and the voltage rating. A reversed or underrated cap can fail loudly.',
      tryTip: 'Charge a 1000 uF cap from a 5 V supply through a 10 kOhm resistor while watching a meter. Time to about 3.2 V (63%) is tau = 10 s.',
      facts: ["C = Q / V", "Xc = 1 / (2 pi f C)", "100 nF decoupling at each IC", "Electrolytics are polarized", "Energy = (1/2) C V^2", "Rated voltage 1.5 to 2x"]
    },
    {
      id: 'inductors', title: 'Inductors and Coils', tags: ['comp'],
      chain: ["Coil stores energy in a field", "Resists change in current", "V = L di/dt", "Back-EMF spikes", "Flyback diode tames it"],
      blurb: 'The capacitor\'s mirror twin. It hates sudden current changes, and when you cut its current abruptly it bites back with a voltage spike.',
      detail: `An <strong>inductor</strong> is a coil. Current makes a magnetic field and the field stores energy: <strong>E = (1/2) L I^2</strong>. Inductance L in henries (H, usually mH or uH).

Key rule: <strong>V = L x di/dt</strong>. It opposes <em>changes</em> in current.
• Steady current: it acts like a plain wire (just the wire's resistance).
• Fast-changing current: it resists strongly. <strong>X_L = 2 pi f L</strong>. A 10 mH coil at 1 kHz: 63 Ohm. At 100 kHz: 6.3 kOhm.

Opposite of capacitors: inductors pass DC and block fast AC.

<strong>Back-EMF and flyback</strong>: suddenly switch off a coil carrying current (relay, motor, solenoid) and di/dt is huge, so the voltage spikes high (hundreds of volts) in the opposite direction. It can kill a transistor.
• Fix: a <strong>flyback (freewheel) diode</strong> across the coil, reverse-biased in normal use. It gives the current a safe path.

Uses:
• <strong>Switching power supplies</strong>: inductor stores energy then releases it (buck and boost converters).
• <strong>Filters</strong> and <strong>chokes</strong> to block high-frequency noise on power lines.
• <strong>Resonant circuits</strong> with a capacitor (radio tuners).
• <strong>Transformers</strong>: two coils sharing a core.
• <strong>Motors and relays</strong> are big inductors.
• <strong>Wireless charging</strong> and antennas.

Real-world: inductors saturate (lose inductance) if current exceeds their rating, and have resistance and parasitic capacitance. Ferrite beads are lossy inductors that absorb noise as heat.

Time constant of an RL circuit: tau = L / R.`,
      memory: 'Inductor = a heavy flywheel for current. Hard to speed up, hard to stop, and it complains with a spike if you slam the brakes.',
      examTip: 'Every relay, motor or solenoid driven by a transistor needs a flyback diode. No exceptions, unless the driver chip has one built in.',
      tryTip: 'Look at a relay module: find the little diode across the coil terminals. That is the flyback diode. Check that the stripe faces the + side.',
      facts: ["E = (1/2) L I^2", "V = L di/dt", "X_L = 2 pi f L", "Passes DC, blocks fast AC", "Flyback diode protects switches", "Saturates above rated current"]
    },
    {
      id: 'diodes-leds', title: 'Diodes, LEDs and Zeners', tags: ['comp'],
      chain: ["One-way valve for current", "Forward drop about 0.7 V", "LEDs make light", "Zener clamps voltage", "Schottky is fast and low-drop"],
      blurb: 'A diode lets current through in one direction only. Stack that trick and you get rectifiers, protection and light.',
      detail: `A <strong>diode</strong> conducts when the anode is more positive than the cathode (the stripe side), and blocks the other way.

<strong>Forward voltage drop (Vf)</strong>:
• Silicon (1N4148, 1N4007): about <strong>0.6 to 0.7 V</strong>.
• <strong>Schottky</strong> (1N5819): about 0.2 to 0.4 V. Faster, lower loss, but leaks more in reverse.
• <strong>LEDs</strong>: red about 1.8 to 2.0 V, yellow/green 2.0 to 2.2 V, blue/white about 3.0 to 3.3 V.

The current is exponential in voltage: a tiny extra voltage means a big current jump. That is why you control LEDs by <strong>current</strong> (a resistor), not voltage.

<strong>Reverse breakdown</strong>: a normal diode blocks up to its rated reverse voltage (1N4007: 1,000 V, 1N4148: 100 V).

<strong>Zener diode</strong>: designed to break down at a set voltage (3.3 V, 5.1 V...) and hold it. Use it as a simple voltage reference or to clamp inputs.

Jobs:
• <strong>Rectifier</strong> (AC to DC).
• <strong>Reverse-polarity protection</strong>: a diode in series with the supply (loses 0.7 V), or better a P-MOSFET.
• <strong>Flyback</strong> across coils.
• <strong>ESD / overvoltage clamps</strong> (TVS diodes).
• <strong>OR-ing</strong> two power sources.
• <strong>Photodiodes</strong> turn light into current. <strong>Laser diodes</strong> for light emission.

LED tips:
• Brightness follows current: 1 to 20 mA is plenty indoors.
• The longer leg is the anode (+).
• Always a series resistor. Many LEDs on a microcontroller each get their own.
• Current-driven: constant-current drivers beat resistors for precise lighting.

Laser safety: even small laser diodes can blind. Never point at anyone.`,
      memory: 'Diode = a one-way turnstile. The triangle points the way current may go, the bar is the wall that stops it coming back.',
      examTip: 'The stripe marks the CATHODE on a diode, and the flat side or shorter leg on an LED. When in doubt, check the datasheet or test with a meter\'s diode mode.',
      tryTip: 'Set a multimeter to diode mode and touch the probes across a 1N4148. One direction reads about 0.6 V, the other shows OL (open). You just found its polarity.',
      facts: ["Silicon Vf about 0.7 V", "Schottky Vf about 0.3 V", "Red LED about 2 V, blue about 3.2 V", "Stripe = cathode", "Zener holds a set voltage", "Always use a series resistor with LEDs"]
    },
    {
      id: 'bjt-transistors', title: 'Bipolar Transistors (BJT)', tags: ['comp'],
      chain: ["Small base current", "Controls big collector current", "Gain beta about 100", "As a switch: saturate it", "Base resistor is a must"],
      blurb: 'The little amplifier that started the digital age. A trickle of current into the base opens a big tap between collector and emitter.',
      detail: `A <strong>BJT</strong> has three legs: <strong>B</strong>ase, <strong>C</strong>ollector, <strong>E</strong>mitter. NPN (like 2N2222, BC547) is the common kind: current flows from C to E when the base gets enough current.

<strong>Current gain</strong>: I_C = beta x I_B, with beta (hFE) typically 100 to 300 (varies a lot!). The base-emitter junction is a diode, so V_BE is about <strong>0.7 V</strong>.

<strong>As an amplifier</strong>: small signal at the base becomes a bigger one at the collector.

<strong>As a switch</strong> (the main use for microcontroller projects):
• Drive the base hard enough to <strong>saturate</strong> it: V_CE drops to about 0.2 V, like a closed switch.
• Rule: use a "forced beta" of about <strong>10</strong>. I_B = I_C / 10.

Example: switch a 100 mA relay or LED strip from a 5 V pin.
• I_B = 100 mA / 10 = 10 mA.
• R_B = (5 - 0.7) / 0.01 = <strong>430 Ohm</strong>. Use 470 Ohm (about 9 mA).
• Put the load between +V and the collector, emitter to ground (low-side switch). Add a flyback diode for coils.

Limit check: a microcontroller pin gives maybe 20 mA, so a BJT lets it control currents up to several hundred mA (2N2222: 600 mA max, BC547: 100 mA).

Power: P = V_CE x I_C. Saturated: 0.2 V x 0.1 A = 20 mW. Cool.

PNP transistors are the mirror image (switch the high side).

BJT vs MOSFET: BJTs are current-controlled and need a base current. MOSFETs are voltage-controlled and draw almost none, so they dominate in power switching.

Darlington pairs (like TIP120, ULN2003) give huge gain but drop about 1 V.`,
      memory: 'BJT = a tap whose handle is turned by a little current. The collector current is beta times the base trickle.',
      examTip: 'Never connect a BJT base straight to a pin without a resistor. The B-E diode will happily pull huge current, and the pin or transistor fails.',
      tryTip: 'Breadboard an NPN switch: 470 Ohm from a 5 V pin to base, LED + 330 Ohm from 5 V to collector, emitter to ground. Toggle the pin to blink the LED.',
      facts: ["Ic = beta x Ib", "VBE about 0.7 V", "Forced beta about 10 for switching", "Saturated VCE about 0.2 V", "2N2222 up to 600 mA", "Flyback diode for coils"]
    },
    {
      id: 'mosfets', title: 'MOSFETs: The Power Switch', tags: ['comp'],
      chain: ["Gate voltage opens the channel", "Almost no gate current", "Vgs threshold", "Rds(on) sets the loss", "Logic-level types for 3.3 or 5 V"],
      blurb: 'The workhorse of modern power electronics. A voltage on the gate turns it on, and it can have a resistance of a few milliohms.',
      detail: `A <strong>MOSFET</strong> has <strong>G</strong>ate, <strong>D</strong>rain, <strong>S</strong>ource. Voltage on the gate creates a conducting channel between drain and source. No steady gate current (just charging a tiny capacitor).

N-channel is the common one: gate higher than source turns it on.

Key specs:
• <strong>V_GS(th)</strong>: the gate voltage where it STARTS to conduct. Not the voltage where it is fully on.
• <strong>R_DS(on)</strong>: the on-resistance, measured at a specified V_GS. Smaller is better.
• <strong>I_D</strong>, <strong>V_DS(max)</strong>: current and voltage limits.

<strong>Logic-level MOSFETs</strong> (IRLZ44N, AO3400, many SOT-23 parts) are fully on at 4.5 V or even 2.5 to 3.3 V gate. Regular ones (like IRF540) need about 10 V and will NOT switch properly from a 3.3 V pin.

Loss: <strong>P = I^2 x R_DS(on)</strong>.
• 10 A through 10 mOhm = <strong>1 W</strong>. Fine with a small heatsink.
• 10 A through a half-on MOSFET with 0.5 Ohm: 50 W, instant smoke. So drive the gate fully on or fully off.

Good habits:
• A <strong>gate resistor</strong> (100 Ohm) to calm ringing.
• A <strong>pull-down</strong> (10 kOhm gate to source) so it is off when the pin floats at boot.
• <strong>Flyback diode</strong> for coil loads.
• Body diode: MOSFETs have a built-in diode from source to drain. It conducts when reversed.

Typical jobs: motor drivers, LED strips, battery switches, buck converters, <strong>H-bridges</strong>.

High-side switching needs a P-channel or a gate driver. Low-side (load between supply and drain) with an N-channel is the beginner-friendly option.

Static: MOSFET gates are fragile to ESD. Handle with care.`,
      memory: 'MOSFET = a valve operated by voltage, not by current. No current to hold it open, so it sips almost no power to stay on.',
      examTip: 'Check R_DS(on) at YOUR gate voltage. A part rated "10 mOhm at 10 V" may be 100 times worse at 3.3 V, or not on at all.',
      tryTip: 'Use a logic-level N-MOSFET (like an IRLZ44N or AO3400 breakout) to switch a 12 V LED strip from a 3.3 V pin. Add a 10 kOhm pull-down on the gate.',
      facts: ["Gate voltage controls the channel", "Rds(on) in milliohms", "Logic-level: on at 3.3 to 5 V", "P = I^2 Rds(on)", "Pull-down on the gate", "Body diode inside"]
    },
    {
      id: 'op-amp-circuits', title: 'Op-Amp Circuits', tags: ['comp', 'signal'],
      chain: ["Two inputs, high gain", "Negative feedback sets gain", "Buffer: gain of 1", "Amplifier: 1 + Rf/Rg", "Comparator: no feedback"],
      blurb: 'A chip with a simple personality: it adjusts its output until the two inputs match. Add resistors and it becomes an amplifier, filter, buffer or comparator.',
      detail: `<strong>Ideal rules</strong> (with negative feedback): inputs draw no current, and the output moves until <strong>V+ = V-</strong>.

<strong>Circuits</strong>:
• <strong>Voltage follower (buffer)</strong>: output wired to the - input, signal into +. Gain 1. Great for isolating a high-impedance sensor from a load.
• <strong>Non-inverting amplifier</strong>: gain <strong>1 + Rf / Rg</strong>. 90 kOhm and 10 kOhm: gain 10.
• <strong>Inverting amplifier</strong>: gain <strong>-Rf / Rin</strong>. Flips the sign.
• <strong>Summing amplifier</strong>: adds several signals (audio mixers, DACs).
• <strong>Difference amplifier / in-amp</strong>: amplifies the difference of two inputs. The EEG hero (see the Neuro course).
• <strong>Integrator and differentiator</strong> with a capacitor.
• <strong>Active filters</strong>: filters with gain and a sharp slope (Sallen-Key).
• <strong>Comparator</strong>: NO feedback. Output swings to the positive or negative rail depending on which input is bigger. 1-bit ADC. Add feedback to a comparator for hysteresis (<strong>Schmitt trigger</strong>) to stop chatter.

Real limits to remember:
• <strong>Supply rails</strong>: output cannot exceed them. A 3.3 V op-amp can't output 5 V. Rail-to-rail types come close.
• <strong>Gain-bandwidth product</strong>: gain x bandwidth is about constant. 1 MHz GBW and gain 100 gives about 10 kHz bandwidth.
• <strong>Slew rate</strong> (V per microsecond) limits how fast big signals can change.
• <strong>Input offset</strong> and <strong>noise</strong> matter for tiny signals.
• Single-supply designs bias the signal at half supply (a virtual ground).

Popular parts: LM358, MCP6002, TL072, OPA2340. For precision, pick low-offset parts.`,
      memory: 'Op-amp = an eager employee: it keeps adjusting the output until the two inputs agree. Resistors tell the employee how much of the output to listen to.',
      examTip: 'Check the supply and rail limits first. If your output is "stuck" at the top or bottom, the amplifier is saturated, usually because gain is too high or the offset is wrong.',
      tryTip: 'Build a non-inverting amplifier with an LM358 and a 9 V battery: Rf = 10 kOhm, Rg = 1 kOhm (gain 11). Feed 0.1 V from a divider and measure about 1.1 V out.',
      facts: ["V+ = V- with feedback", "Non-inverting: 1 + Rf/Rg", "Inverting: -Rf/Rin", "Buffer: gain 1", "Comparator: no feedback", "GBW limits bandwidth"]
    },
    {
      id: 'sensors-actuators', title: 'Sensors and Actuators', tags: ['comp'],
      chain: ["Sensors turn the world into voltage", "Thermistor, LDR, Hall", "Digital sensors speak I2C or SPI", "Actuators turn signals into motion", "Motors, servos, relays, buzzers"],
      blurb: 'Eyes, ears and muscles of every gadget. Pick the right ones and a bare microcontroller becomes a thermostat, a robot or a plant waterer.',
      detail: `<strong>Sensors</strong> (input)
• <strong>Thermistor (NTC)</strong>: resistance falls as temperature rises. Use in a divider. 10 kOhm at 25 C is common.
• <strong>LDR</strong> (photoresistor): resistance falls in light. Cheap light sensing (slow, not precise).
• <strong>Hall sensor</strong>: detects magnetic fields (speed sensing, position).
• <strong>Ultrasonic (HC-SR04)</strong>: send a ping, time the echo. <strong>Distance = (343 m/s x time) / 2</strong>. 5.8 ms echo = 1 m. Range about 2 cm to 4 m.
• <strong>IR distance / line sensors</strong>: reflection-based.
• <strong>IMU</strong> (accelerometer and gyro, e.g. MPU-6050): motion and tilt, via I2C.
• <strong>Temperature/humidity</strong> digital (DHT22, BME280).
• <strong>Strain gauge, pressure, gas, pulse oximeter</strong>, and more.
• <strong>Electrodes</strong> for biosignals (needs a precision front end).

<strong>Actuators</strong> (output)
• <strong>LEDs, buzzers, displays</strong>.
• <strong>DC motors</strong>, <strong>servos</strong>, <strong>stepper motors</strong>.
• <strong>Relays</strong>: an electromagnet flips a switch, isolating low and high power. Click means it is working.
• <strong>Solenoids</strong>, <strong>pumps</strong>, <strong>heaters</strong>.

<strong>Interfaces</strong>:
• <strong>Analog</strong> (voltage): read with an ADC.
• <strong>Digital</strong>: I2C, SPI, UART, one-wire.
• <strong>Pulse/PWM</strong>: servos, ultrasonic timing.

Choosing: needed range, accuracy, speed, supply voltage (3.3 V vs 5 V), interface, and power draw.

Calibration: raw readings need converting to units. Measure two known points (cold and hot) and fit a line (see Math: linear functions).

Check datasheets for the supply voltage. Plugging a 3.3 V sensor into 5 V logic can destroy it.`,
      memory: 'Sensor = ear and eye, converts the world to a voltage. Actuator = hand and leg, converts a command into motion.',
      examTip: 'Sensor output is rarely in the units you want. Plan for calibration, and for noise filtering (averaging).',
      tryTip: 'Wire an LDR and a 10 kOhm resistor as a divider and read it with an analog pin. Print values in light and in shadow. Plot the two readings and decide a threshold.',
      facts: ["NTC: resistance falls with heat", "HC-SR04: d = 343 t / 2", "Relay isolates power", "IMU = accel + gyro", "Check 3.3 V vs 5 V", "Calibrate with two known points"]
    },
    {
      id: 'regulators-batteries', title: 'Regulators and Batteries', tags: ['comp', 'build'],
      chain: ["Batteries sag as they drain", "Regulators hold a steady voltage", "Linear (LDO): simple, wasteful", "Buck: efficient, noisier", "Size for current and heat"],
      blurb: 'Where the power comes from, and how to get exactly 3.3 V out of a battery that insists on changing its mind.',
      detail: `<strong>Battery basics</strong>
• <strong>Alkaline AA</strong>: 1.5 V (falls to about 1.0 V), about 2,500 mAh.
• <strong>NiMH</strong>: 1.2 V, rechargeable, 1,500 to 2,500 mAh.
• <strong>LiPo / Li-ion</strong>: <strong>3.7 V nominal, 4.2 V full, protect at about 3.0 V</strong>. High energy, but can catch fire if punctured, overcharged or shorted. Always use a protection circuit and a proper charger.
• <strong>Coin cell</strong> (CR2032): 3 V, about 220 mAh, tiny current only.

Battery life estimate: <strong>hours = capacity (mAh) / current (mA)</strong>. 1,000 mAh at 50 mA = 20 h. Add a 20% safety margin for aging.

<strong>C-rate</strong>: a 1,000 mAh battery rated "2C" can supply 2 A.

<strong>Linear regulators (LDO)</strong>: 7805 (5 V), AMS1117-3.3, MCP1700. Simple and quiet, but the extra voltage becomes <strong>heat</strong>: <strong>P = (Vin - Vout) x I</strong>.
• 12 V to 5 V at 200 mA: 7 V x 0.2 A = <strong>1.4 W</strong>. It gets very hot.
• <strong>Dropout</strong>: minimum Vin - Vout. 7805 needs about 2 V. LDOs need 0.1 to 0.3 V.

<strong>Buck (step-down) switching regulators</strong>: 85 to 95% efficient. Same 12 V to 5 V at 200 mA wastes only about 0.1 W. Noisier (switching ripple at 100 kHz to 2 MHz), so filter before sensitive analog parts, or follow with an LDO.
<strong>Boost</strong> steps up. <strong>Buck-boost</strong> does both (battery sags below the target).

Design checklist:
1. Total current of everything (add a 50% margin).
2. Range of input voltage the battery gives.
3. Heat (linear) or noise (switching).
4. Reverse-polarity protection.
5. A fuse or current limit for safety.

For sensitive biosignal work: battery, then a low-noise LDO. Power cleanliness is part of signal quality.`,
      memory: 'Linear regulator = a valve that burns the extra pressure as heat. Buck converter = a clever pump that only takes what is needed.',
      examTip: 'The 7805 is wasteful from high inputs. If the drop is more than a few volts and current more than 100 mA, use a buck module instead.',
      tryTip: 'Compute heat before wiring: Vin = 9 V, Vout = 5 V, I = 150 mA through a 7805. Heat = 4 x 0.15 = 0.6 W. Feel the part after a minute: warm, as predicted.',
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
      blurb: 'The first circuit that does something clever. Two cheap parts, and you have a timer, a filter and a smoothing tool.',
      detail: `<strong>Time constant</strong>: <strong>tau = R x C</strong>. A capacitor charging through R reaches 63% in 1 tau and about 99% in 5 tau.
• 10 kOhm x 100 uF = 1 s.

<strong>Cutoff frequency</strong>: <strong>f_c = 1 / (2 pi R C)</strong>, where the output drops to 70.7% (-3 dB).
• R = 1.6 kOhm, C = 100 nF: f_c = 1 / (2 x 3.1416 x 1600 x 0.0000001) = <strong>995 Hz</strong>.

<strong>Low-pass</strong>: R in series, C to ground. Lets low frequencies through, blocks high. Used to remove noise, smooth PWM into a DC level, and anti-alias before an ADC.

<strong>High-pass</strong>: C in series, R to ground. Blocks DC and slow drift, passes fast changes. Used for AC coupling and removing offset.

Slope: a single RC rolls off at <strong>20 dB per decade</strong> (the output halves each time frequency doubles, far past cutoff). Chain stages or use active filters for steeper roll-off.

<strong>Band-pass</strong>: combine a high-pass and a low-pass (EEG: 0.5 to 40 Hz). <strong>Notch</strong>: kills one frequency (50 or 60 Hz).

<strong>PWM to analog</strong>: PWM at 490 Hz through R = 10 kOhm, C = 10 uF (f_c = 1.6 Hz) gives a steady DC voltage equal to the duty cycle times Vcc. Ripple is small because 490 Hz is far above cutoff.

<strong>Switch debouncing</strong>: an RC of about 10 ms smooths contact bounce.

<strong>Choosing values</strong>: pick C first (standard values), compute R. Keep R between 1 kOhm and 100 kOhm for general use. Mind the load: the next stage should have a much higher input impedance than R.

Tip: filters also delay signals. The phase lag at cutoff is 45 degrees.`,
      memory: 'Low-pass = a slow-moving crowd gets through the door while fast jittery ones bounce off. High-pass is the reverse.',
      examTip: 'Cutoff is where the signal is down by 3 dB (70.7%), not where it is completely gone. Plan for the gentle slope.',
      tryTip: 'Build an RC low-pass with 1.6 kOhm and 100 nF. Drive it with an audio tone generator on your phone at 200 Hz then 5 kHz, and listen or scope the difference.',
      facts: ["tau = R C", "fc = 1 / (2 pi R C)", "1.6k and 100 nF: 995 Hz", "-3 dB at cutoff", "20 dB per decade slope", "5 tau: about 99%"]
    },
    {
      id: 'rlc-resonance', title: 'RLC Resonance', tags: ['circuit'],
      chain: ["Inductor and capacitor trade energy", "They ring at f0", "f0 = 1 / (2 pi sqrt(LC))", "Q sets the sharpness", "Radio tuning uses it"],
      blurb: 'An inductor and capacitor passing energy back and forth like a swing. Tune the swing and you get a radio station.',
      detail: `A coil stores energy in a magnetic field. A capacitor stores it in an electric field. Hook them up and the energy sloshes back and forth at a natural frequency, like a pendulum.

<strong>Resonant frequency</strong>: <strong>f_0 = 1 / (2 pi sqrt(L C))</strong>.
• L = 10 mH, C = 1 uF: sqrt(LC) = 1e-4, f_0 = 1 / (2 pi x 1e-4) = <strong>1,592 Hz</strong>.
• Radio: 200 uH and 150 pF resonates near 920 kHz (AM band).

<strong>Q factor</strong> ("quality"): how sharp and low-loss the resonance is. Q = f_0 / bandwidth (for a series RLC, Q = (1/R) sqrt(L/C)). High Q = narrow, strong peak; low resistance.
• Q = 100 at 1 MHz: bandwidth 10 kHz.

At resonance:
• <strong>Series RLC</strong>: impedance is lowest (just R), current is maximum. Acts like a band-pass.
• <strong>Parallel RLC</strong> (tank circuit): impedance is highest. Used to select a frequency.

Uses:
• <strong>Radio tuning</strong>: vary C (the old dial) to pick a station.
• <strong>Oscillators</strong> (crystal oscillators resonate mechanically with a Q of 10,000+).
• <strong>Wireless charging</strong> and RFID, NFC.
• <strong>Band-pass and notch filters</strong>.
• <strong>Metal detectors</strong>.

Caution: resonance can cause voltage spikes much larger than the supply (Q times larger across L or C). It also explains why long cables with bad connections ring on fast signals.

Related physics: the same equation as a mass on a spring or a pendulum. Resonance in the Physics course.`,
      memory: 'L and C are two kids on a see-saw passing energy back and forth. The right rhythm (f0) makes the see-saw swing high with a tiny push.',
      examTip: 'Doubling L or C lowers f0 by only a factor of 1.41. Resonance goes with the square root. To halve f0, you need 4 times the L or C.',
      tryTip: 'Use a free simulator (Falstad) to build a series RLC with L = 10 mH, C = 1 uF, R = 10 Ohm. Sweep the source frequency and watch the current peak at 1.6 kHz.',
      facts: ["f0 = 1 / (2 pi sqrt(LC))", "10 mH, 1 uF: 1.59 kHz", "Q = f0 / bandwidth", "Series RLC: low impedance at f0", "Parallel RLC: high impedance at f0", "To halve f0, quadruple L or C"]
    },
    {
      id: 'rectifier-supply', title: 'Rectifiers and Linear Supplies', tags: ['circuit'],
      chain: ["Transformer lowers AC", "Diodes flip the negative half", "Capacitor smooths", "Regulator cleans up", "Ripple = I / (f C)"],
      blurb: 'How an AC wall plug becomes the clean DC your gadget needs. It is four diodes, a capacitor and a regulator, and it has not changed in 70 years.',
      detail: `Stages of a classic linear supply:
1. <strong>Transformer</strong>: steps 230 V AC down (say to 12 V RMS) and isolates you from mains.
2. <strong>Rectifier</strong>: diodes turn AC into pulsing DC.
3. <strong>Smoothing capacitor</strong>: fills the gaps.
4. <strong>Regulator</strong>: gives a fixed clean voltage.

<strong>Half-wave</strong>: one diode, passes only positive halves. Wasteful.
<strong>Full-wave bridge</strong>: four diodes, uses both halves. Two diodes conduct at a time, so you lose about <strong>1.4 V</strong>.

Example: 12 V RMS transformer. Peak = 12 x 1.414 = 17 V. After the bridge: 17 - 1.4 = <strong>15.6 V</strong> peak DC.

<strong>Ripple</strong>: voltage sag between peaks. <strong>dV = I / (f_ripple x C)</strong>. Full-wave doubles the frequency (100 Hz on 50 Hz mains, 120 Hz on 60 Hz).
• 0.5 A load, 4,700 uF, 100 Hz: dV = 0.5 / (100 x 0.0047) = <strong>1.06 V</strong>.
• Bigger C or smaller load, less ripple.

A 7805 regulator then needs input above about 7 V at all times, so with ripple, the valley must stay above 7 V.

Heat check: 15 V to 5 V at 0.5 A in a 7805: (15 - 5) x 0.5 = 5 W. That needs a heatsink.

Why linear supplies survive: very low noise. Great for sensitive analog work. Why they lose: heavy, hot and inefficient compared with switching ones (next).

Safety: the primary side of a transformer is mains. In practice, use certified plug-in adapters and build only on the safe low-voltage side.`,
      memory: 'Bridge rectifier = a revolving door that makes everyone walk the same way. The capacitor is a reservoir that fills at the peaks and sips between.',
      examTip: 'Two diode drops in a bridge (about 1.4 V) matter on low-voltage supplies. At 5 V in, it hurts. At 170 V peaks, nobody cares.',
      tryTip: 'Simulate a bridge rectifier in Falstad with a 12 V AC source, 1,000 uF and a 100 Ohm load. Change C to 100 uF and watch the ripple grow ten times.',
      facts: ["Bridge loses about 1.4 V", "12 V RMS peaks at 17 V", "dV = I / (f C)", "Full-wave ripple is 2x mains frequency", "0.5 A, 4700 uF: 1.06 V ripple", "Linear supplies are quiet but hot"]
    },
    {
      id: 'transistor-switching', title: 'Switching Loads with Transistors', tags: ['circuit'],
      chain: ["Pin is too weak", "Transistor does the lifting", "Low-side switch", "Flyback diode on coils", "H-bridge reverses motors"],
      blurb: 'Your microcontroller pin can give 20 mA. Your motor wants 2 A. The transistor is the middleman.',
      detail: `Microcontroller pins supply tiny currents (about 20 mA). To drive motors, relays, LED strips, buzzers or solenoids, use a <strong>transistor as a switch</strong>.

<strong>Low-side switch</strong> (load to +V, transistor between load and ground):
• N-MOSFET or NPN BJT. Easiest, most common.
• Pin high = transistor on = current flows = load on.

<strong>Parts of a good switch circuit</strong>:
1. <strong>Gate/base resistor</strong>: BJT: (V - 0.7) / (Ic/10). MOSFET: 100 Ohm to limit gate ringing.
2. <strong>Pull-down</strong> (10 kOhm from gate to ground) so it stays off at boot.
3. <strong>Flyback diode</strong> across inductive loads.
4. <strong>Shared ground</strong> between the load supply and the microcontroller.
5. Decoupling capacitor near the load for motor noise.

Example: 12 V LED strip at 1 A from a 3.3 V ESP32 pin. Use a logic-level MOSFET (like AO3400 or IRLZ44N). Gate to the pin through 100 Ohm, 10 kOhm pull-down, strip between +12 V and drain, source to ground. Loss: 1 A^2 x 0.03 Ohm = 30 mW. Barely warm.

<strong>High-side</strong> (switch the positive): needs a P-MOSFET or a driver. Handy when the load must have a ground at all times.

<strong>H-bridge</strong>: four switches in an H arrangement around a motor. Close two diagonal ones, the motor spins forward. Close the other pair, backward. Never close both on one side (shoot-through, a short circuit). Use ready chips: L298N (old, lossy), <strong>DRV8833, TB6612</strong> (efficient, modern).

<strong>Relays</strong>: great for mains or big loads, with isolation. Use a module with an optocoupler and a flyback diode. (Only for low-voltage loads in this course. Mains is for qualified people.)

<strong>Driver ICs</strong>: ULN2003 packs 7 Darlington switches with flyback diodes in one chip. Perfect for stepper motors and relays.

Rule: match the switch to the load current with at least 2x margin.`,
      memory: 'Pin = a whisper. Transistor = a megaphone. The load hears the megaphone, the pin only has to whisper.',
      examTip: 'Never drive a motor or relay directly from a pin. Back-EMF and current draw can kill the pin or the whole chip.',
      tryTip: 'Switch a small 5 V DC motor with an NPN (2N2222 + 470 Ohm base resistor) and a 1N4007 flyback diode across the motor. Blink it from a pin.',
      facts: ["Low-side switch is simplest", "Gate resistor + pull-down", "Flyback diode on coils", "H-bridge reverses a motor", "Avoid shoot-through", "ULN2003 has 7 drivers"]
    },
    {
      id: 'amplifier-basics', title: 'Amplifiers: Gain, dB and Classes', tags: ['circuit', 'signal'],
      chain: ["Small signal in", "Bigger copy out", "Gain in dB", "Bandwidth limits", "Power amps trade quality for efficiency"],
      blurb: 'Make a quiet signal louder without changing its shape. Easy to say, and the whole field of analog design.',
      detail: `<strong>Gain</strong> = output / input. Often in decibels:
• Voltage gain: <strong>dB = 20 log10(Vout / Vin)</strong>.
• Power gain: dB = 10 log10(Pout / Pin).
• Gain of 10 = 20 dB. 100 = 40 dB. 1,000 = 60 dB. Gain of 2 = about 6 dB. Gain of 1.41 = 3 dB.

<strong>Bandwidth</strong>: the frequency range where gain holds up (down -3 dB at the edges). An op-amp with 1 MHz gain-bandwidth gives only 100 kHz bandwidth at gain 10, and 10 kHz at gain 100. <strong>More gain costs bandwidth.</strong>

<strong>Input and output impedance</strong>: a good voltage amplifier has high input impedance (does not load the source) and low output impedance (drives the next stage). A buffer is all about that.

<strong>Distortion and clipping</strong>: output cannot exceed the supply rails. Push too far and the waveform gets flat tops.

<strong>Power amplifier classes</strong> (audio):
• <strong>Class A</strong>: transistor always conducting. Best sound, about 25 to 30% efficient, hot.
• <strong>Class B / AB</strong>: two transistors share the halves. About 50 to 70% efficient.
• <strong>Class D</strong>: switching (PWM-like), 85 to 95% efficient. Tiny, cool. Most modern speakers and phones.

<strong>Noise figure</strong>: how much noise an amplifier adds. Matters for tiny signals like EEG (use low-noise in-amps) and radio (LNA).

<strong>Cascading stages</strong>: gains multiply (or add in dB): 20 dB + 20 dB + 20 dB = 60 dB = 1,000x. But noise and bandwidth cascade too.

<strong>Feedback</strong> trades gain for stability, accuracy and bandwidth. Almost every real amplifier uses negative feedback.

Practical tip: do not use more gain than you need. If you amplify 50 uV EEG by 1,000x you get 50 mV. Another 100x and you hit the rails.`,
      memory: 'Every +20 dB is 10x in voltage. Every +6 dB is 2x. Keep these two and you can read any datasheet.',
      examTip: 'Gain-bandwidth product is a budget. Spend gain, lose bandwidth. Plan the signal chain with both in mind.',
      tryTip: 'Make an amplifier with gain 11 (Rf = 10 kOhm, Rg = 1 kOhm). Compute dB: 20 log 11 = 20.8 dB. Check the datasheet\'s GBW to find the bandwidth.',
      facts: ["dB = 20 log10(Vout/Vin)", "10x = 20 dB", "2x = 6 dB", "Gain x bandwidth about constant", "Class D: 85 to 95% efficient", "Clipping at the rails"]
    },
    {
      id: 'switching-supplies', title: 'Switch-Mode Supplies (Buck Converters)', tags: ['circuit'],
      chain: ["Switch on and off very fast", "Inductor stores and releases", "Duty cycle sets output", "D = Vout / Vin", "Efficient but noisy"],
      blurb: 'How a tiny module turns 12 V into 5 V without burning off the difference as heat. It is a very fast, very clever on-off switch.',
      detail: `Instead of wasting extra voltage as heat (like a linear regulator), a <strong>buck converter</strong> chops the input on and off hundreds of thousands of times a second, and uses an inductor and capacitor to average it.

How it works (step-down):
1. Switch ON: current flows through the inductor to the load, the inductor stores energy.
2. Switch OFF: the inductor keeps pushing current (through a diode or a second switch).
3. The output capacitor smooths the pulses.

<strong>Duty cycle D</strong> = on-time / period. In steady state, <strong>Vout = D x Vin</strong>.
• 12 V to 5 V: D = 0.42 (42% on).
• 5 V to 3.3 V: D = 0.66.

Switching frequencies: 100 kHz to 2 MHz. Higher frequency allows a smaller inductor but more switching loss.

<strong>Efficiency</strong>: 85 to 95%. 12 V to 5 V at 1 A: output 5 W. Input about 5.5 W. Loss about 0.5 W, instead of 7 W with a linear regulator.

Other topologies:
• <strong>Boost</strong>: steps up (3.7 V LiPo to 5 V). Vout = Vin / (1 - D).
• <strong>Buck-boost</strong>: either direction. <strong>SEPIC</strong> for in-between.
• <strong>Flyback</strong>: with a transformer, isolated supplies (phone chargers).

Trade-offs:
• <strong>Ripple and EMI</strong>: switching creates high-frequency noise. Needs good layout, short loops and filtering.
• Layout matters: keep the high-current loop (switch, diode, input capacitor) tiny.
• Sensitive analog: either filter the output (LC filter) or follow with an LDO.

In practice: use ready buck modules (LM2596 style, or small MP1584, TPS62 series) for hobby work.

Safety: isolated mains converters are professional territory.`,
      memory: 'Buck = a very fast water-wheel that only draws the amount you need. The linear regulator is a tap that dumps the rest down the drain.',
      examTip: 'For EEG and other sensitive analog circuits, switchers can inject noise at their switching frequency. Keep them far away, or post-filter with an LDO.',
      tryTip: 'Compare two 12 V to 5 V converters on the same 300 mA load: a 7805 and a buck module. Touch them after a minute. The 7805 is hot (2.1 W), the buck is barely warm.',
      facts: ["Vout = D x Vin (buck)", "12 to 5 V: D = 0.42", "Efficiency 85 to 95%", "Switching 100 kHz to 2 MHz", "Boost: Vout = Vin / (1 - D)", "Layout and EMI matter"]
    },
    {
      id: 'logic-gates', title: 'Logic Gates and Digital Levels', tags: ['circuit'],
      chain: ["Digital = 0 or 1", "AND, OR, NOT", "NAND is universal", "Voltage thresholds define 0 and 1", "3.3 V vs 5 V compatibility"],
      blurb: 'The language of computers: 1s and 0s combined by a handful of simple gates. All of computing is gates stacked on gates.',
      detail: `A digital signal has two states: <strong>low (0)</strong> and <strong>high (1)</strong>.

<strong>Basic gates</strong> (truth tables):
• <strong>NOT</strong>: flips. 0 to 1, 1 to 0.
• <strong>AND</strong>: 1 only if both inputs are 1.
• <strong>OR</strong>: 1 if either input is 1.
• <strong>NAND</strong>: NOT-AND. 0 only if both are 1.
• <strong>NOR</strong>: NOT-OR.
• <strong>XOR</strong>: 1 if inputs differ. (Used in adders and error checks.)

<strong>NAND (or NOR) is universal</strong>: any logic can be built from NAND gates alone.

<strong>Binary numbers</strong>: 1 bit = 0 or 1. 8 bits = a byte, values 0 to 255. 1011 binary = 8 + 2 + 1 = 11. <strong>Hex</strong>: 4 bits per digit. 0xFF = 255.

<strong>Voltage levels</strong> (what counts as high and low):
• 5 V TTL: low under 0.8 V, high above 2.0 V.
• 5 V CMOS: low under about 1.5 V, high above about 3.5 V.
• <strong>3.3 V logic</strong>: low under about 0.8 V, high above about 2.0 V.
Between the thresholds is a forbidden zone. Do not leave inputs floating there.

<strong>Mixing 3.3 V and 5 V</strong>: a 5 V output into a 3.3 V input can damage it. Use a <strong>level shifter</strong> or a resistor divider (like 1 kOhm and 2 kOhm: 5 V becomes 3.3 V). A 3.3 V output into a 5 V TTL input usually works, but check.

<strong>Adders</strong>: a half adder is an XOR (sum) and an AND (carry). Chain them to add numbers. That is how a CPU adds.

<strong>Families</strong>: 74HC (CMOS, 2 to 6 V, popular), 74LVC (low voltage, 1.65 to 5.5 V).

<strong>Open-drain</strong> outputs (I2C) only pull low. A pull-up resistor does the high.

Floating inputs pick up noise and chatter. Tie unused inputs high or low.`,
      memory: 'NAND = "NOT both". NOR = "neither". XOR = "one or the other but not both". Build anything from NAND, like Lego from one brick.',
      examTip: 'Never leave a digital input floating. It can read randomly and even draw extra current. Use a pull-up or pull-down.',
      tryTip: 'Wire two push buttons and a 74HC08 (AND) so an LED lights only when both are pressed. Swap to a 74HC32 (OR) and note how the rule changes.',
      facts: ["NAND is universal", "Byte = 8 bits = 0 to 255", "5 V TTL: high above 2.0 V", "3.3 V needs level shifting from 5 V", "74HC family", "Do not float inputs"]
    },
    {
      id: 'latches-555', title: 'Latches, Flip-Flops and the 555 Timer', tags: ['circuit'],
      chain: ["Feedback gives memory", "Cross-coupled gates = a latch", "Flip-flop stores 1 bit", "Counters and shift registers", "555 makes pulses"],
      blurb: 'How circuits remember. Two gates that argue with each other hold a bit, the same trick as the genetic toggle switch in the BioChem course.',
      detail: `<strong>SR latch</strong>: two NOR gates (or NAND), each output feeding the other's input. Two stable states: Q = 1 or Q = 0. A pulse on <strong>S</strong>et or <strong>R</strong>eset flips it, and it <strong>stays</strong> after the pulse. That is a bit of memory built from pure feedback.

Same idea as the <strong>genetic toggle switch</strong> (BioChem course): two genes that mute each other, with two stable states. Silicon and biology found the same trick: <strong>mutual inhibition = positive feedback = memory</strong>.

<strong>D flip-flop</strong>: copies input D to output Q on a clock edge. Stores 1 bit between clock ticks. Eight of them make a byte register.

<strong>Counters</strong>: flip-flops chained, each dividing frequency by 2. 10 stages divide by 1,024 (a 1 MHz clock becomes about 977 Hz).
<strong>Shift registers</strong> (74HC595): turn serial data into parallel outputs. Control 8 LEDs with 3 pins.

Metastability: if a signal changes right at the clock edge, a flip-flop may hover between states for a moment. Synchronizers (two flip-flops in series) handle signals from outside.

<strong>The 555 timer</strong> (1972, still sold by the billions): a comparator pair and a latch.
• <strong>Astable</strong> (oscillator): <strong>f = 1.44 / ((R1 + 2 R2) x C)</strong>. R1 = 1 kOhm, R2 = 10 kOhm, C = 10 uF: f = 1.44 / (21,000 x 0.00001) = <strong>6.9 Hz</strong>. Blink an LED.
• <strong>Monostable</strong> (one-shot): pulse width <strong>T = 1.1 x R x C</strong>. 100 kOhm, 10 uF: 1.1 s.
• Makes PWM, delays, debouncing, tone generation.

<strong>Microcontrollers</strong> have all this built in as timers and registers, but understanding the logic helps debug them.

Real-world: SRAM cells are latches (6 transistors each). A 1 MB cache has 8 million of them.`,
      memory: 'Latch = two people each holding the other\'s mouth shut. Whoever is winning keeps winning, until someone pushes the reset.',
      examTip: 'Memory needs feedback. Gates without feedback only know the present. A loop gives them a past.',
      tryTip: 'Build a 555 astable with R1 = 1 kOhm, R2 = 10 kOhm, C = 10 uF driving an LED. Compute the frequency first (6.9 Hz), then count blinks per 10 seconds.',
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
      blurb: 'The world is analog. Computers are digital. Every sensor and every speaker is a translator between them.',
      detail: `<strong>Analog</strong>: a quantity that can take any value in a range, like a thermometer or a voltage varying smoothly. Natural world signals: temperature, sound, light, brainwaves.

<strong>Digital</strong>: values from a finite set (usually 0 and 1). Computers, logic gates and data buses.

Why go digital?
• <strong>Noise immunity</strong>: a digital signal only needs to be recognized as high or low. A 5 V signal with 0.5 V of noise is still obviously a 1. Analog noise adds directly to the value.
• <strong>Perfect copying</strong>: a copy of a digital file is identical. Copying an analog tape loses quality each time.
• <strong>Processing</strong>: filters, compression, error correction in software.
• <strong>Storage and transmission</strong>: reliable and cheap.

Why analog still matters:
• Real-world sensors and actuators are analog.
• Power electronics, RF, and low-noise amplifiers are analog.
• The first stage of any measurement (like EEG) must be analog, since noise there ruins everything later.

<strong>The chain</strong>: analog sensor, amplifier and filter, ADC (analog to digital), microcontroller, DAC or PWM (digital to analog), driver, actuator.

<strong>Quantization</strong>: an N-bit ADC splits the range into 2^N steps. More bits, finer detail, but never perfect. 8-bit: 256 levels, 10-bit: 1,024, 12-bit: 4,096, 16-bit: 65,536.

Data rates: 16-bit audio at 44.1 kHz is 705 kbit per second per channel.

Error correction: digital systems add redundancy (parity bits, CRC checksums) to detect and fix errors. A CRC-32 catches nearly all corruption in a packet.

Gossip: when people say "digital is better than analog", it is mostly about noise and copying. Not about "smoother" or "warmer".`,
      memory: 'Analog = a dimmer knob (any position). Digital = a light switch (on or off). The switch survives a bumpy road much better.',
      examTip: 'The first analog stage sets the noise limit for the whole chain. A 24-bit ADC after a noisy amplifier gives you very detailed noise.',
      tryTip: 'Feed a slow sine wave from a function generator into an analog pin. Print values over serial and plot them. You are looking at your first sampled signal.',
      facts: ["Analog: continuous values", "Digital: discrete values", "N bits = 2^N levels", "Digital resists noise", "CRC detects errors", "CD audio: 44.1 kHz, 16 bit"]
    },
    {
      id: 'sampling-adc-dac', title: 'ADC, DAC and Sampling', tags: ['signal'],
      chain: ["ADC measures voltage", "Resolution = bits", "LSB = Vref / 2^N", "Sample faster than 2 x f", "DAC goes the other way"],
      blurb: 'The bridge between volts and numbers. Resolution and speed decide what you can see.',
      detail: `An <strong>ADC</strong> measures a voltage and returns an integer.

<strong>Resolution</strong>: <strong>LSB = V_ref / 2^N</strong>.
• Arduino Uno: 10-bit, 5 V: 5 / 1024 = <strong>4.88 mV</strong> per step. analogRead returns 0 to 1023.
• ESP32: 12-bit, about 3.3 V: 0.8 mV per step (and noisy, non-linear at the edges).
• ADS1115: 16-bit, great for precision.
• ADS1299: 24-bit, for EEG (Neuro course).

Convert reading to volts: <strong>V = reading x Vref / 2^N</strong>. 512 on a 10-bit 5 V ADC = 2.5 V.

<strong>Sampling rate</strong>: <strong>Nyquist: sample at more than 2 x the highest frequency</strong>. To capture 1 kHz you need over 2 kS/s. In practice 5 to 10 times. Slower sampling creates <strong>aliasing</strong> (fake slow signals), fixed by an <strong>anti-aliasing low-pass filter</strong> before the ADC.

ADC types: SAR (the usual, 1 kS/s to 5 MS/s), sigma-delta (high resolution, slower: biosignals and audio), flash (very fast).

<strong>Making ADC better</strong>: average multiple readings (noise falls by sqrt(N): 16 samples cut noise 4 times), use a stable reference, keep wires short, filter the input.

<strong>Impedance matching</strong>: a SAR ADC input needs a source with low impedance (under about 10 kOhm on an Arduino). A high-resistance sensor needs a buffer (op-amp follower).

<strong>DAC</strong>: number to voltage. 8-bit DACs (ESP32), 12-bit (many STM32), or external (MCP4725).
<strong>PWM + RC filter</strong> works as a cheap DAC.

Rule: the ADC range should match the signal range. A 0 to 0.5 V sensor on a 5 V ADC uses only 10% of the steps. Amplify it first.`,
      memory: 'ADC = a ruler with 2^N tick marks. Fewer marks, coarser reading. Faster sampling = taking more photos per second.',
      examTip: 'Always check what the ADC reference is. Wrong Vref gives wrong voltage conversions, even if the raw numbers look fine.',
      tryTip: 'Connect a potentiometer to A0, print analogRead values, and convert to volts. Turn to the middle: you should see about 512, which is 2.5 V on a 5 V board.',
      facts: ["LSB = Vref / 2^N", "Uno: 4.88 mV per step", "Nyquist: fs > 2 fmax", "Averaging N cuts noise by sqrt(N)", "Sigma-delta for biosignals", "Use a buffer for high-impedance sources"]
    },
    {
      id: 'pwm', title: 'PWM: Faking Analog with Switching', tags: ['signal'],
      chain: ["Switch on and off fast", "Duty cycle = fraction on", "Average = D x Vcc", "Dim LEDs, control motors", "Servos use pulse width"],
      blurb: 'How a pin that can only be on or off dims lights, controls motor speed and plays tones. It flickers faster than anything can notice.',
      detail: `<strong>PWM</strong> (pulse-width modulation): a square wave with fixed frequency and variable <strong>duty cycle</strong> D = time high / period.

<strong>Average voltage = D x V_high.</strong>
• 5 V at 50% duty: average 2.5 V.
• 25%: 1.25 V.
• Motors and LEDs respond to the average because of inertia (motor) or persistence of vision (LED).

Typical settings:
• <strong>Arduino</strong>: analogWrite(pin, 0 to 255). 127 = about 50%. Default frequency about 490 Hz (pins 5, 6: about 980 Hz).
• <strong>LED dimming</strong>: above about 200 Hz looks steady. Cameras may see flicker.
• <strong>Motors</strong>: 1 to 20 kHz. Above 20 kHz is silent to humans (no whine).
• <strong>Switching supplies</strong>: 100 kHz and up.

<strong>Servo control</strong> uses a special PWM: 50 Hz (20 ms period), pulse width <strong>1.0 to 2.0 ms</strong> sets the angle: 1.0 ms = 0 degrees, 1.5 ms = 90 degrees (center), 2.0 ms = 180 degrees.

<strong>PWM as DAC</strong>: add an RC low-pass (R = 10 kOhm, C = 10 uF) to get a steady analog voltage from a PWM pin.

<strong>Audio</strong>: PWM at a high frequency with a filter makes class D amplifiers.

Cautions:
• PWM through a transistor: choose a MOSFET with fast switching, and add a flyback diode on motors.
• PWM noise: switching edges radiate. Keep wires short and away from sensitive analog.
• Resolution: 8-bit gives 256 levels. 10 to 16 bit timers allow fine control.
• LED brightness is not linear: our eyes see log-like brightness, so use a gamma curve. 50% duty looks about 75% as bright.

Handy: duty cycle is also how you read pulse sensors, like an RC receiver or a fan tachometer.`,
      memory: 'PWM = flicking a light switch so fast that the bulb only shows the average. Longer ON time per flick means brighter.',
      examTip: 'Average voltage is duty x supply, but a MOTOR sees it with the supply on during the ON part. Peak torque and stall current depend on the full voltage, not just the average.',
      tryTip: 'Fade an LED with analogWrite in a loop from 0 to 255. Then try the gamma trick: use (i*i)/255 to make the fade look smoother to your eyes.',
      facts: ["Average = D x Vhigh", "analogWrite 0 to 255", "Arduino about 490 Hz", "Servo: 50 Hz, 1 to 2 ms pulse", "Above 20 kHz is silent", "RC filter makes a DAC"]
    },
    {
      id: 'uart-serial', title: 'Serial and UART', tags: ['signal'],
      chain: ["Two wires: TX and RX", "Agree on a baud rate", "Start bit, 8 data bits, stop bit", "TX goes to RX", "Used for debug and modules"],
      blurb: 'The oldest and simplest way for two chips to talk. And the first tool you will use to see what your code is doing.',
      detail: `<strong>UART</strong> (universal asynchronous receiver-transmitter): sends bytes one bit at a time over a single wire, with no shared clock. Both sides must agree on the speed.

<strong>Baud rate</strong>: bits per second. Common: 9,600 and 115,200.

<strong>Frame (8N1)</strong>: 1 start bit (low), 8 data bits (least significant first), no parity, 1 stop bit (high). That is <strong>10 bits per byte</strong>.
• 9,600 baud: 960 bytes per second.
• 115,200 baud: 11,520 bytes per second (about 11 KB/s).

Wiring: <strong>TX of one goes to RX of the other</strong> (crossover), and the <strong>grounds must be connected</strong>.

Voltage levels: microcontroller UART is 3.3 V or 5 V logic. RS-232 (old PC serial port) uses +/-12 V, which needs a converter (MAX232). RS-485 handles long distances (up to 1.2 km) with differential signaling.

Where you use it:
• <strong>Serial monitor</strong>: Serial.begin(115200); Serial.println(value); Your best debugging tool.
• <strong>GPS modules</strong>, <strong>Bluetooth modules</strong> (HC-05), <strong>ESP8266 AT</strong> commands, some sensors and displays.
• <strong>USB-serial chips</strong> (CH340, CP2102, FTDI) turn USB into UART for programming.

Common bugs:
• Wrong baud rate = garbage characters.
• TX wired to TX instead of RX.
• Missing ground.
• 5 V into a 3.3 V RX pin (use a divider or level shifter).
• Overflowing the buffer (sending faster than the receiver reads).

Throughput check: sending 8 channels of 24-bit EEG at 250 SPS = 6,000 bytes/s. At 115,200 baud (11,520 B/s) it fits with overhead. At 9,600 baud (960 B/s) it does not.

Data format tip: send CSV text for debugging (easy to read, plot with serial plotter) and binary packets for speed.`,
      memory: 'UART = two people on a walkie-talkie with no clock. They must agree on how fast to talk (baud), and your TX connects to their RX.',
      examTip: 'Garbage characters almost always mean a baud-rate mismatch. Check both ends before suspecting the hardware.',
      tryTip: 'Print a counter once per second at 115200 baud. Then change the monitor to 9600 and see garbage. That is a baud mismatch, one of the most common beginner bugs.',
      facts: ["8N1 = 10 bits per byte", "115200 baud = 11.5 KB/s", "TX to RX, share ground", "RS-232 uses +/-12 V", "Mismatch = garbage", "CH340 and CP2102 are USB-serial chips"]
    },
    {
      id: 'i2c-spi', title: 'I2C and SPI Buses', tags: ['signal'],
      chain: ["I2C: 2 wires, many devices", "Address picks the device", "SPI: 4 wires, fast", "Chip-select picks the device", "Choose by speed and pin count"],
      blurb: 'Two ways a microcontroller talks to chips. I2C is the neighborhood party line. SPI is the fast private phone call.',
      detail: `<strong>I2C</strong> (IIC, "two-wire")
• <strong>SDA</strong> (data) and <strong>SCL</strong> (clock), plus ground and power. Up to 100+ devices on the same two wires.
• Each device has a <strong>7-bit address</strong> (like 0x3C for an OLED, 0x68 for an MPU-6050).
• Speeds: 100 kHz (standard), 400 kHz (fast), 1 MHz.
• Needs <strong>pull-up resistors</strong> (typically 4.7 kOhm to 3.3 V or 5 V) because lines are open-drain. Many breakout boards include them.
• Simple, slower, great for sensors, displays, small ICs.

<strong>SPI</strong>
• 4 wires: <strong>MOSI</strong> (master out), <strong>MISO</strong> (master in), <strong>SCK</strong> (clock), <strong>CS</strong> (chip select, one per device).
• Fast: 1 to 50+ MHz. No addressing. Pull CS low to talk to a device.
• Full duplex (send and receive at once).
• Used for ADCs (ADS1299 in the Neuro course), SD cards, displays, flash memory.

<strong>Choosing</strong>:
• Few pins, slow, many devices: I2C.
• Speed or streaming data: SPI.
• Long distance: RS-485 or CAN.

Data rate example: 8-channel 24-bit EEG at 250 SPS = 48 kbit/s. Trivial for SPI at 1 MHz. I2C at 400 kHz also works but with less margin.

Debugging I2C:
• <strong>I2C scanner</strong> sketch: loops over addresses 1 to 127 and tells you which respond. First thing to run on a new sensor.
• No response? Check wiring (SDA/SCL swapped), pull-ups, 3.3 V vs 5 V, and address.

Other buses: <strong>1-Wire</strong> (DS18B20 temperature sensors, one data pin), <strong>CAN</strong> (cars, robust), <strong>USB</strong>, <strong>I2S</strong> (audio).

Remember: devices on the same bus need compatible voltage levels, shared ground, and unique addresses.`,
      memory: 'I2C = a group chat (everyone hears everyone, address says who it is for). SPI = a private line to each device, selected with CS.',
      examTip: 'Two I2C devices with the same address will clash. Check the datasheet for an address jumper, or use a multiplexer (TCA9548A).',
      tryTip: 'Run an I2C scanner sketch with a sensor attached. You should see its address (like 0x68 for an MPU-6050). Then unplug a wire and watch it disappear.',
      facts: ["I2C: SDA + SCL", "7-bit addresses", "Pull-ups about 4.7 kOhm", "SPI: MOSI, MISO, SCK, CS", "SPI is much faster", "Run an I2C scanner first"]
    },
    {
      id: 'wireless', title: 'Wireless: BLE, Wi-Fi and Radio', tags: ['signal'],
      chain: ["Radio waves carry data", "2.4 GHz is crowded", "Wi-Fi fast, hungry", "BLE slower, sips power", "Choose by range, speed, battery"],
      blurb: 'Cutting the cord. Every wireless choice is a trade between speed, range and battery life.',
      detail: `All wireless links use electromagnetic waves (see the Physics course). Frequency and power decide range and speed.

<strong>Wi-Fi</strong> (2.4 GHz and 5 GHz): fast (tens of Mbit/s), range 30 to 100 m, uses a lot of power (about 100 to 300 mA when transmitting). Good for streaming, cameras, IoT with mains or big batteries. ESP32 and ESP8266 have it built in.

<strong>Bluetooth Classic</strong>: audio, serial links (HC-05). About 10 m.

<strong>BLE</strong> (Bluetooth Low Energy): lower speed (up to about 1 to 2 Mbit/s raw, real throughput often 100 to 700 kbit/s), range 10 to 50 m, and very low power. A sensor can run for months on a coin cell by sleeping between bursts. Perfect for wearables, including a wireless EEG headband.

<strong>LoRa</strong>: very long range (km), very low data rate (0.3 to 50 kbit/s), tiny power. Remote sensors.

<strong>Zigbee / Thread</strong>: mesh networking for home automation.

<strong>NFC / RFID</strong>: tap-range, powers passive tags.

<strong>Simple RF modules</strong> (433 MHz, nRF24L01 at 2.4 GHz): cheap, short range.

Numbers:
• Antenna length about lambda / 4. At 2.4 GHz: lambda = 12.5 cm, so about <strong>3 cm</strong>.
• Range falls with distance squared (free space) and drops quickly with walls and water (the human body absorbs 2.4 GHz well).
• Power: transmit power of 0 to 20 dBm (1 to 100 mW) for hobby gear.

Design tips for wearables:
• BLE with batched packets saves power.
• Keep the antenna away from metal, batteries and your head if possible.
• Radios generate noise. Put them far from analog front ends, and power them from a separate regulator branch.
• Check regulations: use certified modules to avoid your own radio approval process.

Security: encrypt, and never trust an open wireless link with sensitive data.`,
      memory: 'Wi-Fi = a fire hose (fast but thirsty). BLE = a drip (slow but efficient). LoRa = a smoke signal (slow but visible from miles away).',
      examTip: 'Real data rate is far lower than the headline number. Plan for 30 to 50% of the quoted speed, less with obstacles or crowded bands.',
      tryTip: 'Make an ESP32 advertise a BLE name, then find it on your phone with a scanner app (nRF Connect). Watch the signal strength (RSSI) change as you walk away.',
      facts: ["Wi-Fi: fast, 100+ mA", "BLE: low power, 10 to 50 m", "LoRa: km range, kbit/s", "2.4 GHz antenna about 3 cm", "Body absorbs 2.4 GHz", "Use certified modules"]
    },
    {
      id: 'noise-emi', title: 'Noise, Interference and Shielding', tags: ['signal', 'build'],
      chain: ["Noise comes from many places", "Couples in three ways", "Twist, shield, filter", "Decouple the supply", "Fix the layout first"],
      blurb: 'Why your reading jumps when someone turns on a light. Noise is not bad luck, it has causes, and each one has a cure.',
      detail: `<strong>Sources</strong>:
• <strong>Mains hum</strong> (50 or 60 Hz) from wiring, lamps, chargers.
• <strong>Switching supplies</strong> and motor drivers (kHz to MHz).
• <strong>Radio</strong> (phones, Wi-Fi, FM).
• <strong>Motors and relays</strong> making spikes.
• <strong>ESD</strong> (static zaps).
• <strong>Thermal noise</strong> in the parts themselves.

<strong>Coupling paths</strong>:
• <strong>Conductive</strong>: shared power or ground wires.
• <strong>Capacitive</strong>: voltage changes couple across a gap (two wires side by side).
• <strong>Inductive</strong>: current loops pick up magnetic fields (Faraday: bigger loop area, more pickup).
• <strong>Radiated</strong>: antennas (any long wire).

<strong>Cures</strong>:
1. <strong>Twist wire pairs</strong>: the loop area shrinks, and pickup cancels.
2. <strong>Shield cables</strong> and ground the shield at ONE end.
3. <strong>Decoupling capacitors</strong> (100 nF at each IC) plus bulk capacitors (10 to 100 uF).
4. <strong>Filter</strong> inputs (RC low-pass, ferrite bead).
5. <strong>Short wires</strong> and keep analog away from digital and motor wires.
6. <strong>Solid ground plane</strong> on a PCB, and star-ground the power return.
7. <strong>Separate supplies</strong> for motors and logic (or add a big capacitor).
8. <strong>Differential signaling</strong> (in-amps, RS-485): noise is common to both wires and cancels.
9. <strong>Battery power</strong> for sensitive measurements.
10. <strong>Snubbers</strong> and flyback diodes across motors and relays.

<strong>Ground loops</strong>: two devices connected by ground at two places make a loop that picks up mains hum. Break the loop, or use an isolated link.

Measure noise first: short the input of your amplifier and record. If the noise floor is high even then, the problem is inside, not out in the world.

Rule: <strong>fix the cause, then shield, then filter</strong>. Software filtering is the last resort.`,
      memory: 'Noise needs a source, a path and a victim. Break any one of the three and it goes away. Start with the path: shorter wires, smaller loops.',
      examTip: 'Ground a cable shield at ONE end only. Grounding both ends creates a ground loop that can inject noise into the signal.',
      tryTip: 'Touch an unconnected analog input pin and watch the readings jump: your body is an antenna for mains hum. Add a 100 nF capacitor to ground and see the noise shrink.',
      facts: ["Noise: source, path, victim", "Twist pairs to cancel loops", "Shield grounded at one end", "100 nF at each IC", "Separate motor and logic supplies", "Differential signals reject noise"]
    },
    {
      id: 'debounce-pullups', title: 'Switch Bounce, Pull-ups and Floating Pins', tags: ['signal', 'mcu'],
      chain: ["Switch contacts bounce", "Many fake presses", "Pull-up holds a default", "Debounce in hardware or code", "Schmitt trigger cleans edges"],
      blurb: 'You pressed the button once. Your code saw it fifteen times. Welcome to the physical world.',
      detail: `<strong>Switch bounce</strong>: when a mechanical contact closes, it vibrates and makes and breaks many times over about <strong>5 to 20 ms</strong>. A fast microcontroller counts each bounce as a separate press.

<strong>Fixes</strong>
• <strong>Software debounce</strong>: ignore changes for about 20 to 50 ms after the first edge. Use millis() timing, not delay().
• <strong>Hardware debounce</strong>: RC filter (10 kOhm and 1 uF = 10 ms) plus a Schmitt-trigger input (like a 74HC14).
• Some libraries (Bounce2) do this for you.

<strong>Floating inputs</strong>: a pin connected to nothing picks up noise and reads random 0s and 1s. Always give it a default.
• <strong>Pull-up resistor</strong> (4.7 to 10 kOhm to Vcc): default high, button pulls it to ground. Pressed = LOW.
• <strong>Pull-down resistor</strong> (to ground): default low, button connects to Vcc.
• Microcontrollers have <strong>internal pull-ups</strong> (20 to 50 kOhm). In Arduino: pinMode(pin, INPUT_PULLUP). No extra parts needed, but the logic is inverted (pressed = LOW).

Why a resistor and not a wire straight to Vcc: when the button closes to ground, a direct wire would short the supply.

<strong>Schmitt trigger</strong>: a comparator with hysteresis, with different thresholds for rising and falling (like 2.2 V up, 1.0 V down). It turns slow, noisy edges into clean ones and stops chatter around a single threshold. A thermostat is the same idea.

<strong>Long wires to switches</strong> pick up noise. Use smaller pull-up values (1 to 2.2 kOhm), twisted pairs, and RC filters.

<strong>Interrupt tip</strong>: attaching an interrupt to a bouncing button triggers many times. Debounce inside the handler (compare timestamps) or in hardware.

<strong>Edge detection</strong>: act on the transition (up or down), not the level, so one press equals one action.`,
      memory: 'Bounce = a ball dropped on a table. It hits, jumps and hits again. Pull-up = a spring that keeps the button at rest in a known position.',
      examTip: 'With INPUT_PULLUP the logic is flipped: the button reads LOW when pressed. Many "my button is backwards" questions come from this.',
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
      blurb: 'A computer the size of a fingernail that costs less than a coffee. It has no screen and no keyboard, but it talks to the real world through its pins.',
      detail: `A <strong>microcontroller (MCU)</strong> puts a processor, memory and peripherals (timers, ADC, serial ports) on one chip. It is built to run one program forever and talk to sensors and motors.

Numbers for typical boards:
• <strong>Arduino Uno</strong> (ATmega328P): 8-bit, <strong>16 MHz</strong>, 32 KB flash (program), <strong>2 KB RAM</strong>, 1 KB EEPROM. 14 digital pins, 6 analog inputs. 5 V logic.
• <strong>ESP32</strong>: 32-bit dual core, up to <strong>240 MHz</strong>, 520 KB RAM, Wi-Fi and Bluetooth built in. 3.3 V logic.
• <strong>Raspberry Pi Pico (RP2040)</strong>: dual core ARM, 133 MHz, 264 KB RAM, programmable I/O.
• <strong>STM32, nRF52</strong>: pro-grade ARM Cortex-M chips, power efficient, rich peripherals.

Compare with your laptop: 3 GHz and 16 GB RAM, which is more than 1,000,000 times the memory of an Uno. But the Uno draws 50 mA and boots in a blink, and runs a loop 100,000 times per second with predictable timing.

MCU vs <strong>microprocessor / single-board computer</strong> (Raspberry Pi): the Pi runs Linux, is more powerful, and uses 1 to 5 W. An MCU runs bare code (or a small RTOS), with exact timing and microamp sleep. For real-time sensing and control, MCUs win. For video or machine learning, a Pi (or an MCU with an accelerator) helps.

Typical program: <strong>setup()</strong> once, then <strong>loop()</strong> forever. Written in C/C++ (Arduino), MicroPython, or Rust.

What is inside the chip:
• CPU core and clock.
• <strong>Flash</strong>: stores the program (survives power off).
• <strong>SRAM</strong>: working memory (lost at power off).
• <strong>Peripherals</strong>: GPIO, ADC, DAC, timers, PWM, UART, SPI, I2C.
• <strong>Interrupt controller</strong>, watchdog timer, sleep modes.

Choosing your first one: Arduino Uno or Nano is gentle and well-documented. ESP32 when you need wireless.`,
      memory: 'MCU = a pocket brain. Little memory, tiny power, big talent for talking to pins. Your laptop is a library, an MCU is a very reliable butler.',
      examTip: 'Flash is for code and constants, RAM is for variables. Running out of RAM on a 2 KB chip is far easier than you think (long strings and big arrays).',
      tryTip: 'Install the Arduino IDE, plug in a board, open File, Examples, Basics, Blink, and upload. You just programmed a computer. Change the delay to 100 ms and re-upload.',
      facts: ["Uno: 16 MHz, 2 KB RAM, 32 KB flash", "ESP32: 240 MHz, Wi-Fi and BT", "Pico RP2040: 133 MHz dual core", "Flash keeps the program", "SRAM is lost at power off", "setup() once, loop() forever"]
    },
    {
      id: 'gpio', title: 'GPIO: Digital Pins In and Out', tags: ['mcu'],
      chain: ["Pin = input or output", "Output drives HIGH or LOW", "Input reads a level", "Respect the current limit", "3.3 V vs 5 V matters"],
      blurb: 'The most basic skill: set a pin high to turn something on, read a pin to know if a button is pressed.',
      detail: `A <strong>GPIO</strong> (general-purpose input/output) pin can be configured in code.

Arduino basics:
• <code>pinMode(pin, OUTPUT)</code>, then <code>digitalWrite(pin, HIGH)</code> to set 5 V (or 3.3 V), <code>LOW</code> for 0 V.
• <code>pinMode(pin, INPUT_PULLUP)</code>, then <code>digitalRead(pin)</code> returns HIGH or LOW.

<strong>Current limits</strong> (ATmega328P):
• About <strong>20 mA</strong> recommended per pin (40 mA absolute maximum).
• About 200 mA total for the whole chip.
• ESP32: about 12 to 20 mA per pin. RP2040: about 12 mA (configurable up to 12).
Enough for an LED with a resistor. NOT enough for motors, relays, strips or buzzers. Use a transistor or driver.

<strong>Logic level</strong>: Uno is 5 V, most modern boards (ESP32, Pico, Arduino Nano 33, STM32) are <strong>3.3 V and NOT 5 V tolerant</strong>. Feeding 5 V into a 3.3 V pin can kill it. Use a divider or level shifter.

Inputs:
• <strong>Floating</strong> inputs read garbage. Use a pull-up or pull-down.
• <strong>Pins have capacitance</strong> and limited speed. digitalWrite on an Uno takes about 4 us (about 125 kHz max toggling), direct port writes are 10 times faster.

Special pins: some pins are tied to boot modes (ESP32 GPIO0, 2, 12, 15), flash, or serial. Check the pinout before choosing.

Typical uses: LEDs, buttons, switching a transistor, chip-select lines, reading digital sensors.

Safety: never short an output pin to ground (when HIGH) or to supply (when LOW). The chip tries to push the full current and can fail.

Good habit: label your wires and keep a pin table (pin, function, voltage, notes). Most "mystery bugs" are two things on the same pin.`,
      memory: 'A GPIO pin is a tiny switch that can say "high" or listen for "high". It has a small voice, so it can tell a transistor what to do, not a motor.',
      examTip: 'A pin\'s 20 mA limit is for LEDs and signals. For anything bigger, the pin tells a transistor or driver chip what to do.',
      tryTip: 'Connect a button between pin 2 and ground, use INPUT_PULLUP, and turn the LED on pin 13 on when it is pressed. Print the state to the Serial Monitor.',
      facts: ["About 20 mA per pin (Uno)", "200 mA total (Uno)", "INPUT_PULLUP removes the external resistor", "ESP32 and Pico are 3.3 V only", "Floating pins read garbage", "Check boot-mode pins"]
    },
    {
      id: 'analog-input', title: 'Reading Analog Sensors', tags: ['mcu', 'signal'],
      chain: ["Sensor outputs a voltage", "analogRead gives 0 to 1023", "Convert to real units", "Average to reduce noise", "Match range to the ADC"],
      blurb: 'Turn a wiggling voltage into numbers you can use. Light, temperature, a knob, a battery level.',
      detail: `<code>analogRead(pin)</code> returns a number proportional to the voltage:
• Uno: 0 to 1023 for 0 to 5 V (10 bits).
• ESP32: 0 to 4095 for roughly 0 to 3.3 V (12 bits, with attenuation settings).

<strong>Convert</strong>: <strong>V = reading x Vref / maxvalue</strong>. 512 reads 2.5 V on an Uno.

<strong>Scale to units</strong> with a line (see Math: linear functions). Example: a sensor gives 0.5 V at 0 and 2.5 V at 100 units. Units = (V - 0.5) x 50.
• Arduino's <code>map(x, in_min, in_max, out_min, out_max)</code> does it with integers.

<strong>Voltage dividers</strong> measure higher voltages. To measure a 12 V battery with an Uno: R1 = 20 kOhm, R2 = 10 kOhm gives Vout = 12 x 10 / 30 = 4 V. Multiply the reading back by 3.

<strong>Thermistor</strong>: divider with a fixed resistor. Convert resistance to temperature with the Steinhart-Hart (or the simpler Beta) equation.

<strong>Noise reduction</strong>
• <strong>Average</strong> 8 to 64 readings. Noise drops by sqrt(N).
• Add a 100 nF capacitor from the pin to ground.
• Keep wires short. Use a stable reference.
• For very small signals, amplify first (op-amp), so the ADC steps are small compared to the signal.

<strong>Source impedance</strong>: Uno ADC wants less than 10 kOhm. A 1 MOhm sensor would give wrong readings, so buffer it.

<strong>ESP32 caveat</strong>: its ADC is nonlinear near 0 and 3.3 V, and Wi-Fi activity adds noise on ADC2 pins. Calibrate, or use an external ADC (ADS1115) for accuracy.

<strong>Sampling timing</strong>: <code>analogRead</code> takes about 100 us on an Uno (about 10 kS/s max). For fast signals use timers and direct register reads.

Exercise: log a light sensor for 10 minutes. Is the noise random or does it follow a pattern (like 50 Hz flicker from lamps)?`,
      memory: 'ADC reading to volts: multiply by Vref, divide by the max count. Do the same trip backwards to go from volts to counts.',
      examTip: 'Divider math or ADC range wrong gives plausible but wrong numbers. Always sanity check with a multimeter at a known point.',
      tryTip: 'Read a potentiometer, print the raw value and the volts side by side. Compare with a multimeter. If they differ by more than 1 to 2%, check your Vref.',
      facts: ["Uno: 0 to 1023 for 0 to 5 V", "V = reading x Vref / max", "Averaging N cuts noise by sqrt(N)", "Divider scales a 12 V battery to 4 V", "Source impedance under 10 kOhm", "ESP32 ADC is nonlinear"]
    },
    {
      id: 'timers-interrupts', title: 'Timers, millis() and Interrupts', tags: ['mcu'],
      chain: ["delay() freezes everything", "millis() tracks time", "Timers count clock ticks", "Interrupts react instantly", "Keep handlers tiny"],
      blurb: 'How to do many things at once on a chip with one brain. Stop using delay and learn to check the clock instead.',
      detail: `<strong>The delay() trap</strong>: <code>delay(1000)</code> halts the program for a second. Nothing else can happen: no button reads, no sensor updates. Fine for Blink, terrible for anything real.

<strong>Non-blocking with millis()</strong>:
<code>if (millis() - last >= 1000) { last = millis(); toggleLED(); }</code>
The loop keeps spinning and checks the clock. You can run many "timers" in parallel.

<strong>Hardware timers</strong>: counters driven by the clock. The Uno runs at 16 MHz. Divide by a prescaler, and count to an overflow value for a precise period.
• 16 MHz / 64 (prescaler) / 256 counts = 976 Hz overflow rate (that is how millis() ticks).
• Timers also generate <strong>PWM</strong>, measure pulse widths, and trigger ADC reads.

<strong>Interrupts</strong>: hardware tells the CPU "stop what you are doing, handle this". Triggers: a pin edge, a timer match, a UART byte.
• <code>attachInterrupt(digitalPinToInterrupt(2), isr, FALLING);</code>
• The <strong>ISR</strong> (interrupt service routine) runs, then the main program resumes.

<strong>ISR rules</strong>:
1. <strong>Keep it short</strong> (microseconds). Set a flag, copy a value, and return.
2. No delay(), no Serial.print, no heavy math.
3. Variables shared with main code must be <code>volatile</code>.
4. Multi-byte variables may need protection (disable interrupts briefly when reading).

<strong>Examples</strong>
• Count pulses from a wheel encoder at kHz rates. Polling would miss them.
• Wake from sleep when a button is pressed.
• Take ADC samples at an exact rate (250 Hz for EEG) from a timer ISR. Jitter in sampling time shows up as noise.

<strong>Timing accuracy</strong>: ceramic resonator clocks are about 0.5% accurate. Crystals about 20 ppm. Real-time clocks (DS3231) about 2 ppm (a minute per year).

<strong>Overflow</strong>: millis() wraps after about 49.7 days. Write comparisons as <code>millis() - last >= interval</code> and unsigned math handles the wrap correctly.`,
      memory: 'delay() = standing still staring at the oven. millis() = glancing at a clock now and then while you do other things. Interrupt = the doorbell.',
      examTip: 'Do the minimum in an ISR: set a flag. Do the real work in loop(). Long ISRs miss other events and break timing.',
      tryTip: 'Blink one LED every 500 ms and another every 130 ms using millis() only. Add a button that toggles a third LED without delaying either one.',
      facts: ["delay() blocks everything", "millis() wraps at about 49.7 days", "Keep ISRs tiny", "volatile for shared variables", "Timers make PWM and exact sampling", "Crystal about 20 ppm"]
    },
    {
      id: 'firmware-structure', title: 'Firmware Structure: State Machines and Watchdogs', tags: ['mcu'],
      chain: ["Messy if-else grows", "Use states", "Events trigger transitions", "Non-blocking steps", "Watchdog restarts stuck code"],
      blurb: 'How to keep code from turning into spaghetti. A state machine plus a watchdog makes small devices robust.',
      detail: `A device usually has <strong>modes</strong>: IDLE, MEASURING, SENDING, ERROR. A <strong>finite state machine (FSM)</strong> makes this explicit.

<code>enum State { IDLE, MEASURE, SEND };</code>
<code>switch (state) { case IDLE: if (button) state = MEASURE; break; ... }</code>

Rules:
• Each state does a small, non-blocking job.
• Transitions are triggered by events (button, timer, data ready).
• Draw the states and arrows on paper first. It reveals missing cases.

<strong>Program structure habits</strong>
• Split code into functions: readSensors(), updateControl(), sendData().
• Use constants and <code>#define</code> for pins and settings, not "magic numbers".
• Avoid <code>delay()</code> inside states.
• Keep a <strong>main loop with a fixed period</strong> (for control: 100 Hz, 1 kHz).
• Comment WHY, not what.

<strong>Watchdog timer (WDT)</strong>: a hardware timer that resets the chip if your code does not "pet" it regularly. If the program hangs (a sensor never answers, an infinite loop), the WDT reboots it. Essential for devices that run unattended: set it to 1 to 8 seconds, and pet it in the main loop.

<strong>Brown-out detection</strong>: resets the MCU if the supply dips too low, preventing corrupted behavior.

<strong>Defensive coding</strong>
• Timeouts on every wait (sensor reads, serial responses).
• Validate sensor values (range checks) and use a safe default.
• Fail safe: motors off if communication is lost.
• Limit actions: clamp outputs to safe ranges.

<strong>Version control</strong>: use git, even for 100 lines. Tag releases. Save wiring diagrams in the repo.

<strong>Libraries</strong>: great for speed, but read the source once. Many cause blocking delays.

<strong>RTOS</strong> (FreeRTOS on ESP32): multiple tasks with priorities. Powerful but adds complexity. Start with a state machine.

Testing: write small test sketches for each sensor and actuator before combining.`,
      memory: 'State machine = a board game: at any moment you are on exactly one square, and the dice (events) decide where you go next.',
      examTip: 'A device that works for an hour and hangs on day three needs a watchdog and timeouts. Unattended devices fail in ways you never saw at the desk.',
      tryTip: 'Make a 3-state traffic light FSM (GREEN, YELLOW, RED) driven by millis(). Add a button that forces a pedestrian crossing state.',
      facts: ["FSM: states and transitions", "No delay() inside states", "Watchdog resets a hung chip", "Timeouts on every wait", "Fail safe on lost signal", "Use git"]
    },
    {
      id: 'memory-power-sleep', title: 'Memory, Power and Sleep', tags: ['mcu', 'build'],
      chain: ["Flash, RAM, EEPROM", "Run out of RAM easily", "Power = voltage x current", "Sleep saves 1000x", "Battery life = capacity / average current"],
      blurb: 'How to fit in a tiny chip and last for months on a coin cell. The trick is mostly sleeping.',
      detail: `<strong>Memory types</strong>
• <strong>Flash</strong>: stores code and constants. 10,000 to 100,000 write cycles. Uno: 32 KB.
• <strong>SRAM</strong>: variables, stack. Uno: 2 KB. ESP32: 520 KB.
• <strong>EEPROM / NVS</strong>: small settings that survive power-off. Wears out after about 100,000 writes. Do not write in a fast loop.

<strong>Saving RAM</strong>: use <code>F("text")</code> or PROGMEM for strings (kept in flash), choose the smallest types (uint8_t instead of int), avoid String objects that fragment memory.

<strong>Power budget</strong>: P = V x I. A 3.3 V MCU at 20 mA = 66 mW.

<strong>Sleep modes</strong> cut current dramatically:
• Active (ATmega328P at 16 MHz): about 10 to 15 mA (an Uno board with LED and regulator: about 45 mA).
• Power-down sleep: about <strong>0.1 uA</strong> (bare chip), with a wake-up timer or pin.
• ESP32: active with Wi-Fi 100 to 240 mA, light sleep about 0.8 mA, deep sleep <strong>about 10 uA</strong> (board dependent, many dev boards waste more in their regulators and LEDs).
• nRF52 and STM32L are designed for low power: microamps.

<strong>Battery life with duty cycling</strong>:
• Average current = (I_active x t_active + I_sleep x t_sleep) / period.
• Example: 40 mA for 0.5 s, then 20 uA for 59.5 s: average = (40 x 0.5 + 0.02 x 59.5) / 60 = (20 + 1.19) / 60 = <strong>0.35 mA</strong>.
• A 1,000 mAh battery lasts 1,000 / 0.35 = about <strong>2,860 h = 119 days</strong>.
• Without sleeping (40 mA constant): 25 hours.

<strong>Tips for low power</strong>
• Lower the clock if speed is not needed.
• Turn off unused peripherals (ADC, radio, LEDs).
• Remove the power LED and regulator losses on a hobby board (or design your own).
• Use interrupts to wake instead of polling.
• Batch radio transmissions (BLE bursts, not constant streams).
• Measure! Use a multimeter in series or a power profiler. Datasheet numbers are best-case.

For a wearable EEG: the amplifier chip (ADS1299 about 5 mA per few channels) and the radio dominate, so the MCU sleep matters less than sensible radio batching.`,
      memory: 'Battery life = bucket size divided by leak rate. Cut the leak with sleep, and the bucket lasts months instead of hours.',
      examTip: 'Average current, not peak current, sets battery life. Short active bursts and long sleeps give huge savings, as long as the sleep current is really tiny.',
      tryTip: 'Measure your board current with a multimeter in series (mA range). Note it while idle, then when Wi-Fi or an LED is on. Compute battery life for a 1,000 mAh pack.',
      facts: ["Flash: code", "SRAM: variables", "EEPROM wears out after about 100k writes", "Deep sleep: microamps", "Average current sets life", "1000 mAh at 0.35 mA: about 119 days"]
    },
    {
      id: 'choosing-board', title: 'Choosing a Board', tags: ['mcu'],
      chain: ["List what you need", "Pins and peripherals", "Wireless or not", "Power and size", "Ecosystem and community"],
      blurb: 'A quick guide to picking the right chip so you do not rebuild the project three times.',
      detail: `<strong>Ask first</strong>
1. How many pins and what kind (ADC, PWM, I2C, SPI)?
2. Wireless needed (Wi-Fi, BLE)?
3. Battery life vs power?
4. Speed and memory (audio, signal processing, camera)?
5. Size and cost? Quantity?
6. Software and community?

<strong>Quick comparison</strong>
• <strong>Arduino Uno / Nano (ATmega328P)</strong>: easiest, huge community, 5 V, no wireless, low speed. Learning, simple sensors and actuators.
• <strong>ESP32</strong>: cheap, fast, Wi-Fi and BLE, many pins. 3.3 V. Great default for IoT and wearables. Noisy ADC.
• <strong>ESP8266</strong>: older Wi-Fi chip. Fewer pins.
• <strong>Raspberry Pi Pico (RP2040)</strong>: cheap, fast dual core, flexible PIO state machines, good MicroPython support. No built-in radio (Pico W has Wi-Fi).
• <strong>STM32</strong>: wide family, professional, many peripherals, steep learning curve.
• <strong>nRF52 (Nordic)</strong>: best-in-class BLE and low power. Ideal for wearables.
• <strong>Teensy 4.x</strong>: 600 MHz, great for audio and fast data.
• <strong>Raspberry Pi (Linux)</strong>: when you need a full OS, cameras, networking, or ML.

<strong>Languages</strong>: Arduino C/C++ (most examples), MicroPython/CircuitPython (fast to try), PlatformIO (professional workflow), Rust (modern, safe).

<strong>Rules of thumb</strong>
• Start with what has tutorials for your sensors. Time saved beats a better chip.
• Choose 3.3 V parts when mixing with modern sensors.
• For a battery wearable with BLE: nRF52 or ESP32 with sleep.
• For a robot with several motors and sensors: ESP32 or a Pico, plus drivers.
• For a custom product: pick a module with pre-approved radio (FCC/CE) to skip lab testing.

<strong>Dev boards vs bare chips</strong>: use dev boards for prototypes. Go to a custom PCB once the design is stable.

Stock and price vary. Check current availability and datasheets.`,
      memory: 'Pick the tool for the job, not the fanciest. A hammer is perfect, until the job needs a screwdriver.',
      examTip: 'Voltage compatibility is a silent killer. Check 3.3 V vs 5 V on every sensor and module before wiring.',
      tryTip: 'Write down your next project\'s needs on paper (number of ADC inputs, wireless?, battery?). Match each requirement to a board in the list above.',
      facts: ["Uno: 5 V, simple", "ESP32: Wi-Fi + BLE, 3.3 V", "Pico: cheap and fast", "nRF52: best for BLE wearables", "Teensy 4: 600 MHz", "Use certified radio modules"]
    },
    {
      id: 'debugging-mcu', title: 'Debugging Hardware and Code', tags: ['mcu', 'build'],
      chain: ["Reproduce the bug", "Print and blink", "Measure with a meter", "Split the problem", "Fix one thing at a time"],
      blurb: 'Half of electronics is debugging. A calm, step-by-step method beats panic and random changes.',
      detail: `<strong>The mindset</strong>: change ONE thing at a time. Write down what you tried.

<strong>Tools, cheapest first</strong>
1. <strong>Serial prints</strong>: print values, states, timestamps. Your best friend.
2. <strong>LED on a spare pin</strong>: blink to show that code reached a point.
3. <strong>Multimeter</strong>: check supply voltage at the chip pins, continuity of wires, and voltage on the signal pins.
4. <strong>Logic analyzer</strong> (cheap USB 8-channel clones, with free software like PulseView/sigrok): see I2C, SPI, UART timing. Priceless.
5. <strong>Oscilloscope</strong>: see analog waveforms, noise, PWM, ringing.
6. <strong>Debugger</strong> (SWD, on ARM chips): breakpoints and inspection.

<strong>The top 10 causes</strong>
1. <strong>No common ground</strong>.
2. Wrong voltage (3.3 vs 5 V) or a sagging supply (brown-out resets).
3. <strong>Floating inputs</strong>.
4. Wrong baud rate or wiring (TX to TX).
5. Wrong I2C address or missing pull-ups.
6. Pin conflicts (two functions on one pin, or boot-strapping pins).
7. <strong>Blocking code</strong> (delay) or missed interrupts.
8. Integer overflow / wrong types. (A 16-bit int overflows at 32,767.)
9. Loose breadboard contacts. (Wiggle test.)
10. Using a library without reading its notes.

<strong>Divide and conquer</strong>: disconnect everything except the failing part. Test the sensor alone with a minimal sketch. Add parts back one at a time.

<strong>Check power first</strong>: measure the voltage at the chip pins WHILE it runs. A motor starting can drop the supply and reset the board.

<strong>Smoke test</strong>: first power-up with a current-limited supply. Watch current. A short circuit shows as maximum current immediately. Smell for hot parts.

<strong>Rubber duck</strong>: explain the problem aloud, step by step. Often the answer pops out.

<strong>Keep a log</strong>: date, change, result. Photos of wiring.`,
      memory: 'Power, ground, signal, code, in that order. If the lights are off, do not debug the software.',
      examTip: 'Measure before you theorize. A 10-second multimeter check beats an hour of guessing about code.',
      tryTip: 'Deliberately break a working circuit in three ways (swap SDA/SCL, remove ground, wrong baud). Learn what each failure looks like, so you recognize them later.',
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
      blurb: 'Every robot is a loop: look at the world, decide, move, look again. The hardware is just whatever makes that loop run.',
      detail: `A robot is a <strong>sense-think-act</strong> loop:
1. <strong>Sense</strong>: sensors measure the world and the robot's own state.
2. <strong>Think</strong>: a controller (MCU or computer) decides.
3. <strong>Act</strong>: actuators move something.
4. Repeat, 10 to 1,000 times per second.

The parts:
• <strong>Chassis / frame</strong>: structure. 3D printed, acrylic, aluminium.
• <strong>Actuators</strong>: DC motors with gearboxes, servos, steppers.
• <strong>Motor drivers</strong>: H-bridges (TB6612, DRV8833) that deliver current.
• <strong>Sensors</strong>: encoders (wheel rotation), ultrasonic/IR/LIDAR (distance), IMU (tilt, turn), line sensors, cameras, bumpers.
• <strong>Controller</strong>: ESP32, Pico, Arduino, or a Raspberry Pi for vision.
• <strong>Power</strong>: LiPo or NiMH battery, regulators, fuse, switch.
• <strong>Communication</strong>: Bluetooth or Wi-Fi for remote control and telemetry.

<strong>Levels of control</strong>
1. <strong>Low-level</strong>: motor speed loops (PID), at 100 Hz to 1 kHz.
2. <strong>Mid-level</strong>: behaviors (follow line, avoid obstacle).
3. <strong>High-level</strong>: planning, mapping, goals.

<strong>Reactive vs deliberative</strong>: reactive robots respond directly to sensors (simple, robust). Deliberative ones build a model and plan (smarter, more compute). Most good robots mix both.

<strong>Degrees of freedom (DOF)</strong>: independent ways a body can move. A wheeled robot on a floor: 3 (x, y, heading), though it can control only 2 directly (non-holonomic, it cannot slide sideways). A human arm: 7.

Design rules:
• Start with a simple wheeled base.
• Get each subsystem working alone (motors, then sensors, then control).
• Plan the power budget early (motors dominate).
• Add an emergency stop and a safe default (motors off if the controller resets).

Robotics is the meeting point of everything in this course: electronics, code, control theory, mechanics.`,
      memory: 'Sense, think, act, repeat. Same as you crossing the road: look, decide, step, look again.',
      examTip: 'Do not start with the cool arm or the AI. Start with a base that drives straight and stops reliably. Everything else rides on that.',
      tryTip: 'Sketch a block diagram of a robot you would like to build: boxes for sensors, controller, drivers, motors, battery. Draw arrows for signals and for power.',
      facts: ["Sense, think, act", "Drivers deliver motor current", "Encoders measure wheel rotation", "Non-holonomic: cannot slide sideways", "Reactive vs deliberative", "Add an emergency stop"]
    },
    {
      id: 'dc-motors-drivers', title: 'DC Motors and Drivers', tags: ['robot'],
      chain: ["Current makes torque", "Voltage sets speed", "Gearbox trades speed for torque", "Stall current is huge", "H-bridge reverses direction"],
      blurb: 'The muscle of most robots. Cheap, simple, and full of surprises like stall current and back-EMF.',
      detail: `A <strong>brushed DC motor</strong>: voltage makes it spin, current makes torque.
• Speed is roughly proportional to <strong>voltage</strong>.
• Torque is roughly proportional to <strong>current</strong>.
• As it speeds up, it generates <strong>back-EMF</strong> that opposes the supply, limiting current.

<strong>Stall current</strong>: when the shaft is blocked, back-EMF is zero and current is V / R_winding. A small 6 V hobby motor with 2 Ohm winding: <strong>3 A stall</strong>. Size your driver and supply for stall, or add current limiting.

<strong>Gearboxes</strong>: motors spin fast with little torque (thousands of rpm). A gear ratio of 100:1 gives 1/100 the speed and about 100 times the torque (minus losses). Typical robot gearmotors: 100 to 300 rpm at the wheel.

<strong>Speed control</strong>: PWM on the driver (1 to 20 kHz). 50% duty gives about half speed.

<strong>H-bridge drivers</strong> reverse direction by swapping polarity:
• <strong>TB6612FNG</strong>: 1.2 A per channel, efficient. Great for small robots.
• <strong>DRV8833</strong>: low voltage, 1.5 A.
• <strong>L298N</strong>: old, drops about 2 V per channel as heat, bulky. Avoid for battery robots.
• <strong>BTS7960</strong>: 40 A class for big motors.

<strong>Wiring tips</strong>
• <strong>Flyback diodes</strong> are built into the good drivers.
• Put a 100 nF ceramic across the motor terminals, and a bulk capacitor (100 to 470 uF) on the driver supply, to suppress noise.
• Separate motor and logic ground paths until they meet at one point.

<strong>Feedback</strong>: add an <strong>encoder</strong> (magnetic or optical) to count rotation: 12 pulses per motor-shaft turn x 50:1 gearbox = 600 counts per wheel revolution. Needed for straight driving and speed control (PID).

<strong>Power math</strong>: mechanical power = torque x angular speed. Motor efficiency 50 to 80%.

<strong>Brushless (BLDC)</strong> motors: more efficient, need ESCs (drones, gimbals).`,
      memory: 'Voltage sets speed, current sets torque. Block the shaft and the current rockets, because the motor has nothing pushing back.',
      examTip: 'Always budget for stall current. A robot that works on the table and resets when it hits a wall is a classic brown-out from stall current dipping the supply.',
      tryTip: 'Measure your motor winding resistance with a meter, then compute stall current at your battery voltage. Compare with your driver\'s rating.',
      facts: ["Speed ~ voltage", "Torque ~ current", "Stall current = V / R", "Gear 100:1: slower, 100x torque", "TB6612: 1.2 A per channel", "Encoders count rotation"]
    },
    {
      id: 'servos-steppers', title: 'Servos and Stepper Motors', tags: ['robot'],
      chain: ["Servo: position by pulse width", "Stepper: move in fixed steps", "Open-loop vs closed-loop", "Holding torque", "Choose by need"],
      blurb: 'Two motors that know where they are. One takes a pulse-width order, the other counts steps.',
      detail: `<strong>Hobby servo</strong> (SG90, MG996R): a motor, gears, a potentiometer and a control board in one case. You tell it an <strong>angle</strong>, and it goes there and holds.
• Control signal: <strong>50 Hz</strong>, pulse width <strong>1 to 2 ms</strong> (1.5 ms = center). In Arduino: <code>servo.write(angle)</code>.
• Range: usually 0 to 180 degrees (continuous-rotation servos turn it into speed control).
• Power: 5 to 6 V, with <strong>stall current of 0.5 to 2 A</strong>. Do NOT power from the microcontroller 5 V pin when several servos run. Use a separate supply with a shared ground, plus a 470 uF capacitor.
• Jitter often means noisy power or too weak a supply.
• Use: robot arms, grippers, steering, camera pan/tilt.

<strong>Stepper motor</strong>: rotates in <strong>fixed steps</strong>. A typical one has 200 steps per revolution (<strong>1.8 degrees</strong> per step).
• Driver (A4988, DRV8825, TMC2209) takes STEP and DIR pins. Each pulse = one step.
• <strong>Microstepping</strong> (1/16 etc.) smooths motion and gives 3,200 steps per turn.
• Run <strong>open-loop</strong>: no sensor needed, if the load is within torque, it never loses steps. Overload and it skips silently.
• Has <strong>holding torque</strong> (it resists when stopped), but draws current all the time (warm).
• Set the driver's current limit to the motor rating (e.g. 1.0 A). Wrong limit = hot or weak.
• Use: 3D printers, CNC, camera sliders, precise positioning.

<strong>Choosing</strong>:
• Need an angle and a cheap solution: servo.
• Need precise, repeatable positioning with continuous rotation or long travel: stepper.
• Need speed and efficiency with feedback: DC gearmotor + encoder.
• Heavy loads, accuracy: industrial servo (BLDC with encoder).

<strong>Calculation</strong>: stepper with a lead screw of 8 mm per revolution, 200 steps x 16 microsteps = 3,200: resolution = 8 / 3,200 = <strong>2.5 micrometers</strong> per microstep (though real accuracy is lower).`,
      memory: 'Servo = "go to 90 degrees and stay there". Stepper = "take 200 small steps, no sensors needed". DC motor = "spin, and I will tell you how fast".',
      examTip: 'Powering servos from the MCU 5 V pin is the top reason for resets and jitter. Give them their own supply and tie the grounds together.',
      tryTip: 'Sweep a servo from 0 to 180 degrees slowly. Add a 470 uF capacitor across its power pins and see if the jitter at the end of travel disappears.',
      facts: ["Servo: 50 Hz, 1 to 2 ms", "Servo stall 0.5 to 2 A", "Stepper: 200 steps = 1.8 degrees", "Microstepping smooths motion", "Steppers can lose steps when overloaded", "Common drivers: A4988, TMC2209"]
    },
    {
      id: 'diff-drive-kinematics', title: 'Differential Drive and Odometry', tags: ['robot', 'control'],
      chain: ["Two wheels, two speeds", "v = (vL + vR) / 2", "omega = (vR - vL) / L", "Integrate to track position", "Errors drift"],
      blurb: 'How a two-wheeled robot turns and how it estimates where it is by counting wheel clicks.',
      detail: `A <strong>differential-drive</strong> robot has two independent drive wheels (plus a caster). Speed and steering come from the two wheel speeds, v_L and v_R. L = distance between wheels.

<strong>Forward speed</strong>: <strong>v = (v_R + v_L) / 2</strong>.
<strong>Turn rate</strong>: <strong>omega = (v_R - v_L) / L</strong> (rad/s, counter-clockwise positive).
• Both equal: straight line.
• Opposite speeds: spin in place.
• One stopped: pivot around that wheel.

Wheel speed from RPM: v = 2 pi r x (rpm / 60).
• Wheel radius 3 cm, 100 rpm: v = 2 x 3.1416 x 0.03 x 1.667 = <strong>0.314 m/s</strong>.

<strong>Odometry</strong> (dead reckoning): estimate position by integrating wheel motion.
• Each encoder tick moves a wheel by distance d = (2 pi r) / (counts per revolution).
• Every small step: delta_s = (d_R + d_L) / 2; delta_theta = (d_R - d_L) / L.
• x += delta_s cos(theta), y += delta_s sin(theta), theta += delta_theta.

<strong>Problems</strong>: wheel slip, different wheel diameters, floor bumps, and encoder resolution. Errors <strong>accumulate</strong> (drift). After 10 m, a 1% error is 10 cm, and heading errors grow worse. Fix by fusing with other sensors: IMU gyro for heading, line markers, vision, GPS, or LIDAR localization. That is <strong>sensor fusion</strong>.

<strong>Driving straight</strong>: two motors never match. Use encoder feedback and a PID (next section) on the speed difference.

<strong>Alternatives</strong>: car-like (Ackermann) steering for outdoor robots, omni or mecanum wheels (sideways motion, holonomic), tracked robots (tank), legs.

<strong>Turning angle math</strong>: to spin 90 degrees in place with wheel spacing L = 0.15 m: each wheel travels an arc of (L/2) x (pi/2) = 0.075 x 1.571 = <strong>0.118 m</strong> in opposite directions. Count encoder ticks to match.

Trig and calculus from the Math course: this is integrating velocity into position, with sine and cosine for the heading.`,
      memory: 'Differential drive = steering a shopping trolley by pushing one side more. The difference between the wheels is the turn.',
      examTip: 'Odometry drifts, always. Treat it as a short-term estimate and correct it with an absolute reference (a wall, a line, a gyro, a marker).',
      tryTip: 'Drive your robot 1 m forward using only encoder counts, then measure the real distance. Compute the correction factor and put it in your code.',
      facts: ["v = (vR + vL)/2", "omega = (vR - vL)/L", "v = 2 pi r rpm/60", "Odometry integrates wheel motion", "Errors accumulate", "Fuse with a gyro"]
    },
    {
      id: 'robot-sensing', title: 'Robot Sensors and Fusion', tags: ['robot', 'signal'],
      chain: ["Distance: ultrasonic, IR, LIDAR", "Motion: IMU, encoders", "Vision: camera", "Each sensor is noisy", "Fuse them for a better answer"],
      blurb: 'No single sensor tells the truth. Combining a few imperfect ones gets you very close.',
      detail: `<strong>Distance sensors</strong>
• <strong>Ultrasonic (HC-SR04)</strong>: 2 cm to 4 m, wide beam, struggles with soft or angled surfaces. Distance = 343 x t / 2.
• <strong>IR (Sharp GP2Y0A21)</strong>: analog, non-linear, 10 to 80 cm. Sunlight affects it.
• <strong>Time-of-flight (VL53L0X)</strong>: laser, up to about 2 m, I2C, accurate.
• <strong>LIDAR</strong>: spinning laser, 2D map of the room (RPLIDAR, cheap ones around 8 to 12 m).

<strong>Motion and orientation</strong>
• <strong>Wheel encoders</strong>: rotation counts.
• <strong>IMU</strong> (accelerometer + gyroscope, MPU-6050, BNO055): tilt, rotation rate.
  • Gyro: rate of turning. Integrate for angle, but it <strong>drifts</strong>.
  • Accelerometer: gravity direction gives tilt. Noisy with motion.
• <strong>Magnetometer</strong>: compass (disturbed by motors).
• <strong>GPS</strong>: outdoors, 2 to 5 m accuracy (cm with RTK).

<strong>Line and contact</strong>: IR reflectance arrays, bump switches, limit switches.

<strong>Vision</strong>: camera + Raspberry Pi or ESP32-CAM. Color tracking with OpenCV, AprilTags for position.

<strong>Fusion: the complementary filter</strong> (simple, effective): combine a gyro (good short term, drifts) and an accelerometer (noisy, no drift).
<strong>angle = 0.98 x (angle + gyro x dt) + 0.02 x accel_angle</strong>
It trusts the gyro for fast changes and the accelerometer for slow corrections. Self-balancing robots use exactly this.

<strong>Kalman filter</strong>: the optimal version for linear systems with Gaussian noise. It tracks the estimate AND its uncertainty, and weighs sensors by trust. Intuition is more important than the math at first.

<strong>Filtering noise</strong>
• Moving average (N samples).
• Exponential smoothing: y = alpha x new + (1 - alpha) x y_old.
• Median filter for spikes (great for ultrasonic outliers).

<strong>Calibrate</strong>: offsets (gyro bias at rest), scales, and mounting orientation.

Mind the sampling rates: IMU at 100 to 1,000 Hz, distance at 10 to 50 Hz.`,
      memory: 'Gyro is a friend with a short, accurate memory but a bad sense of direction over time. The accelerometer is a friend who is noisy but never loses the way. Combine them.',
      examTip: 'Always calibrate gyro bias by averaging readings while stationary at startup. A tiny offset integrates into a large angle error in seconds.',
      tryTip: 'Read an MPU-6050 and compute tilt angle three ways: accel only, gyro only, and complementary. Shake it and tilt it slowly, then compare the three plots.',
      facts: ["HC-SR04: 2 cm to 4 m", "VL53L0X: laser, I2C, about 2 m", "Gyro drifts, accel is noisy", "Complementary: 0.98 gyro + 0.02 accel", "Median filter kills spikes", "Calibrate gyro bias at rest"]
    },
    {
      id: 'robot-power', title: 'Power Design for Robots', tags: ['robot', 'build'],
      chain: ["Motors are hungry", "Budget the current", "Separate motor and logic power", "Bulk capacitors help", "Protect with a fuse"],
      blurb: 'Most mysterious robot behavior (resets, jitter, weird sensor values) is a power problem in disguise.',
      detail: `<strong>Power budget</strong>: list every consumer and its peak current.
• MCU + sensors: 100 to 300 mA.
• Wi-Fi/BLE bursts: up to 200+ mA.
• Servos: 0.2 A moving, up to 2 A stalled each.
• DC gearmotors: 0.2 to 1 A running, 2 to 5 A stalled each.
Add up with margin (50%). Choose a battery with enough capacity and discharge rate.

<strong>Battery capacity</strong>: runtime = capacity (mAh) / average current (mA). Example: robot averaging 700 mA with a 2,000 mAh pack: 2.9 hours (less with aging and cold).

<strong>Battery choices</strong>
• <strong>NiMH AA x 6</strong> (7.2 V nominal): safe, easy, heavier.
• <strong>2S LiPo</strong> (7.4 V, 8.4 V full): light, high current. Needs balance charging and protection.
• <strong>1S Li-ion</strong> with boost: small robots.

<strong>Separate supplies</strong>
• Motors and servos take power directly from the battery (or a strong regulator), through the driver.
• Logic (MCU, sensors) gets its own regulated 5 V or 3.3 V, preferably through a buck regulator and a filtering LDO for analog sensors.
• Tie the grounds at a single point.

<strong>Noise and brown-outs</strong>
• Motors start with a current surge that makes the battery voltage dip. If the dip hits the MCU rail, it resets.
• Fix: bulk capacitor (470 to 2,200 uF) at the motor driver, 100 nF across motor terminals, diode isolation or a separate regulator for logic, and thicker wires from the battery.
• Measure the logic rail with a scope while the motors start.

<strong>Protection</strong>
• <strong>Fuse</strong> or polyfuse in the battery line.
• <strong>Reverse-polarity</strong> protection (a P-MOSFET or a diode).
• <strong>Low-voltage cutoff</strong>: LiPo cells must not go below about 3.0 V each.
• <strong>Power switch</strong>, sized for the current.
• An <strong>emergency stop</strong> that cuts motor power.

<strong>Wire sizing</strong>: thin wire resistance causes voltage drops: 1 m of 22 AWG (0.054 Ohm/m x 2 for the loop = about 0.1 Ohm) at 3 A drops 0.3 V. Use short, thick wires for motor power (18 to 20 AWG).

<strong>Safety</strong>: LiPo packs can ignite if punctured, shorted or overcharged. Charge on a non-flammable surface, never unattended, and use a LiPo bag.`,
      memory: 'Motors are the loud, hungry roommates. Give them their own kitchen (supply), and keep the quiet MCU on a separate fridge.',
      examTip: 'If the robot resets only when the motors start, it is almost certainly the supply dipping. Add capacitance and separate the rails before touching code.',
      tryTip: 'Probe the MCU supply with a scope (or a fast meter min/max mode) as motors start. If it dips below the minimum (like 4.5 V for 5 V logic), add capacitors or a separate regulator.',
      facts: ["Budget peak currents", "Separate motor and logic rails", "470 to 2200 uF at the driver", "LiPo cutoff about 3.0 V per cell", "Fuse and reverse protection", "Short, thick motor wires"]
    },
    {
      id: 'arms-inverse-kinematics', title: 'Arms and Inverse Kinematics', tags: ['robot', 'control'],
      chain: ["Joints and links", "Forward: angles to position", "Inverse: position to angles", "Law of cosines solves 2-link", "Limits and singularities"],
      blurb: 'You know where the hand should go. Which angles should the joints take? That reverse puzzle is inverse kinematics, and it is pure trigonometry.',
      detail: `A robot arm is links connected by joints (revolute = rotating, prismatic = sliding). The <strong>end effector</strong> is the hand or tool.

<strong>Forward kinematics</strong>: given joint angles, find the hand position. Easy: sum up the link vectors.
For a 2-link planar arm with link lengths L1, L2 and angles theta1 (shoulder), theta2 (elbow, relative):
• x = L1 cos(theta1) + L2 cos(theta1 + theta2)
• y = L1 sin(theta1) + L2 sin(theta1 + theta2)

<strong>Inverse kinematics (IK)</strong>: given a target (x, y), find the angles.
1. Distance to target: r^2 = x^2 + y^2.
2. <strong>Law of cosines</strong> for the elbow: cos(theta2) = (r^2 - L1^2 - L2^2) / (2 L1 L2).
3. Shoulder: theta1 = atan2(y, x) - atan2(L2 sin(theta2), L1 + L2 cos(theta2)).

Example: L1 = L2 = 10 cm, target (10, 10): r^2 = 200, cos(theta2) = (200 - 200) / 200 = 0, so theta2 = <strong>90 degrees</strong>. theta1 = atan2(10, 10) - atan2(10, 10) = 45 - 45 = 0. (Shoulder flat, elbow bent 90. Check: x = 10 + 0 = 10, y = 0 + 10 = 10.)

Facts:
• <strong>Two solutions</strong> (elbow up or down). Pick one.
• <strong>Reach limits</strong>: the target must be within |L1 - L2| and L1 + L2 of the base. Beyond that, no solution.
• <strong>Singularities</strong>: arm fully stretched, where small hand moves need huge joint speeds.
• <strong>Degrees of freedom</strong>: 6 DOF are needed to place a tool at any position and orientation in 3D.

<strong>Practical issues</strong>
• Servo resolution and backlash limit accuracy (about 1 degree = 0.17 cm at 10 cm reach).
• Joint torque: lifting a payload at full reach needs torque = weight x distance. 0.5 kg at 20 cm = 0.98 N m. A hobby servo gives about 1.5 to 15 kg-cm (0.15 to 1.5 N m). Check the numbers.
• <strong>Smooth motion</strong>: interpolate between positions, with limited speed and acceleration, so servos do not jerk.

<strong>Libraries</strong>: for bigger arms use ROS MoveIt, or numerical IK solvers.

This is the trig section of the Math course in action: atan2, cosine law, and rotation matrices (matrices section).`,
      memory: 'Forward = "I bent my arm this much, where is my hand?" Inverse = "I want my hand there, how much should I bend?" The second one has the puzzle.',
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
      blurb: 'A thermostat does not know how to heat a house. It just keeps checking and correcting. That humble idea runs everything from cruise control to rockets.',
      detail: `<strong>Open loop</strong>: you command and hope. Set a motor to 50% PWM and assume it runs at the right speed. A heavier load or a lower battery and it is wrong, and you never know.

<strong>Closed loop (feedback)</strong>: you <em>measure</em> the result, compare with the goal, and correct.
• <strong>Setpoint (r)</strong>: where you want to be.
• <strong>Measurement (y)</strong>: where you are (from a sensor).
• <strong>Error: e = r - y</strong>.
• <strong>Controller</strong> turns error into a command (u).
• <strong>Plant</strong>: the thing being controlled (motor, heater).

Loop: sense, compute error, control, actuate, repeat.

<strong>Example: thermostat (on/off control)</strong>
• Target 21 C. Turn heater ON below 20.5 C, OFF above 21.5 C. The gap is <strong>hysteresis</strong>, preventing rapid clicking. Simple and robust.

<strong>Why feedback is magic</strong>
• Handles <strong>disturbances</strong> (door opened, load changed).
• Handles <strong>uncertainty</strong> (you do not need a perfect model).
• Can make a sloppy plant behave accurately.

<strong>Costs</strong>
• Needs a sensor (and sensors have noise and delay).
• Can become <strong>unstable</strong> (oscillate or run away) if gain is too high or delay too long.

<strong>Cruise control</strong>: measure speed, compare with set speed, adjust throttle. Uphill, speed drops, error grows, throttle rises. That is a feedback loop at work.

<strong>Biology uses it too</strong>: body temperature (37 C), blood sugar, pupil size, and gene circuits (negative feedback keeps protein levels steady, as in the BioChem and Math courses).

Terms: <strong>steady-state error</strong> (final leftover error), <strong>rise time</strong>, <strong>overshoot</strong>, <strong>settling time</strong>.

Rule: if you can measure it, you can control it. If you cannot measure it, you can only guess.`,
      memory: 'Feedback = steering a car. You do not set the wheel once and hope. You look, nudge, look, nudge, all the time.',
      examTip: 'On/off control needs hysteresis, or noise makes the output chatter rapidly and wear out relays and heaters.',
      tryTip: 'Build a thermostat: a thermistor, an MCU and a small heater (or an LED as a stand-in). Add hysteresis of 0.5 degrees and watch it cycle around the target.',
      facts: ["Error = setpoint - measurement", "Open vs closed loop", "Hysteresis stops chatter", "Feedback fights disturbances", "Too much gain can oscillate", "Cannot control what you cannot measure"]
    },
    {
      id: 'pid-control', title: 'PID Control', tags: ['control'],
      chain: ["P: react to the error now", "I: remove leftover error", "D: slow down before overshoot", "Sum the three", "Tune the gains"],
      blurb: 'The most used controller on Earth. Three simple ideas (now, past, future) add up to a controller that runs most of industry.',
      detail: `<strong>u = Kp x e + Ki x (integral of e) + Kd x (de/dt)</strong>

• <strong>P (proportional)</strong>: push in proportion to the current error. Big error, big push. Alone, it leaves a <strong>steady-state error</strong> (when error is small, the push is too small to finish the job).
• <strong>I (integral)</strong>: add up the error over time. Any leftover error keeps growing the push until it vanishes. Removes steady-state error, but too much makes overshoot and oscillation. Watch for <strong>integral windup</strong> (the sum grows huge while the actuator is saturated): clamp it.
• <strong>D (derivative)</strong>: react to how fast the error is changing. Brakes the response before overshooting. But it amplifies noise, so filter it.

<strong>Digital version</strong> (run every dt seconds):
<code>error = setpoint - measurement;</code>
<code>integral += error * dt;</code>
<code>derivative = (error - prevError) / dt;</code>
<code>output = Kp*error + Ki*integral + Kd*derivative;</code>
<code>prevError = error;</code>

<strong>Tuning by hand</strong>
1. Set Ki = Kd = 0. Raise Kp until the system responds fast but starts to oscillate. Back off to about half.
2. Add Kd to damp the overshoot.
3. Add a small Ki to remove the leftover error.
4. Test with disturbances (push the robot, load the motor).

<strong>Ziegler-Nichols</strong>: raise Kp until it just sustains oscillation (Ku, with period Tu), then Kp = 0.6 Ku, Ki = 1.2 Ku / Tu, Kd = 0.075 Ku Tu. A starting point, usually too aggressive.

<strong>Practical tips</strong>
• Clamp the output to the actuator range and stop integrating when saturated (anti-windup).
• Use a <strong>fixed, steady loop time</strong> (dt).
• Filter the measurement before the D term.
• Many systems need only PI (speed control) or PD (balancing).

Where it lives: motor speed, drone attitude, temperature control (3D printer hot end), line-following robots, self-balancing robots, insulin pumps (with care).

Quick effect table:
• Raise Kp: faster, more overshoot.
• Raise Ki: kills steady error, more overshoot, slower to settle.
• Raise Kd: less overshoot, more noise sensitivity.`,
      memory: 'P = present, I = past, D = future. Proportional looks at now, integral adds up history, derivative predicts what is coming.',
      examTip: 'Integral windup is the classic bug: a stuck actuator makes the integral explode, and then the system overshoots wildly for seconds after it frees up. Clamp it.',
      tryTip: 'Control the speed of a small DC motor with an encoder. Start with P only. Plot setpoint and measured speed over serial. Then add I and see the final error vanish.',
      facts: ["u = Kp e + Ki integral(e) + Kd de/dt", "P: speed, I: accuracy, D: damping", "Windup: clamp the integral", "Tune P first", "Filter the D term", "Fixed dt matters"]
    },
    {
      id: 'stability-response', title: 'Stability and Step Response', tags: ['control'],
      chain: ["Apply a step to the setpoint", "Watch the response", "Rise time and overshoot", "Settling time", "Too much gain: unstable"],
      blurb: 'How to judge a controller: kick it with a step and watch how it settles. Does it creep, snap, wobble, or run away?',
      detail: `The standard test: <strong>change the setpoint suddenly</strong> (a step) and plot the response.

Key numbers:
• <strong>Rise time</strong>: time to go from 10% to 90% of the final value.
• <strong>Overshoot</strong>: how far past the target it goes, in percent. 10 to 20% is common for fast systems. 0% for delicate ones.
• <strong>Settling time</strong>: time to stay within 2 to 5% of the final value.
• <strong>Steady-state error</strong>: leftover difference at the end.

<strong>Damping</strong>:
• <strong>Underdamped</strong>: overshoots and rings.
• <strong>Critically damped</strong>: fastest without overshoot.
• <strong>Overdamped</strong>: slow and smooth.

<strong>Instability</strong>: increase gain far enough and the loop amplifies its own errors, and the output oscillates with growing amplitude (or hits limits). Causes: <strong>too much gain</strong>, <strong>delay</strong> (sensor latency, slow loops), and <strong>lag</strong> in the plant.
• Rule: the more delay, the lower the gain you can use.

<strong>First-order system</strong> (a heater, an RC filter, a motor's speed): step response = 1 - e^(-t / tau). 63% at 1 tau, 95% at 3 tau, 99% at 5 tau.
• A motor with tau = 0.2 s reaches 95% in 0.6 s.

<strong>Second-order</strong> systems (mass-spring-damper, position control) can ring, with a natural frequency and damping ratio.

<strong>Stability margins</strong>: how far from instability you are. Reading <strong>Bode plots</strong>: phase margin above about 45 degrees is comfortable.

<strong>Poles (intuition)</strong>: the system's built-in time constants. Poles on the left side of the complex plane mean a stable response that decays. On the right: growing. On the imaginary axis: sustained oscillation.

<strong>Practical test</strong>: after tuning, poke the system. Does it return smoothly? If it hums or buzzes, reduce Kd or filter the noise.

<strong>Saturation and limits</strong>: real actuators have maximum values. A "step" that asks for more than the actuator can give turns the loop non-linear and slow.`,
      memory: 'Rise, overshoot, settle. Fast, wobbly or lazy? A good controller is quick to arrive and calm when it gets there.',
      examTip: 'Delay is the enemy of stability. If you slow your loop from 1 kHz to 10 Hz, gains that worked fine will make it oscillate.',
      tryTip: 'Plot a step response of your motor controller. Measure rise time and overshoot, then change Kp and see the trade-off.',
      facts: ["Rise time: 10% to 90%", "Overshoot in percent", "First order: 63% at 1 tau", "More delay = less allowed gain", "Phase margin above about 45 degrees", "Poles on the right: unstable"]
    },
    {
      id: 'transfer-function-intuition', title: 'Transfer Functions and Frequency Response (Intuition)', tags: ['control', 'signal'],
      chain: ["Describe a system by input to output", "G(s) = K / (tau s + 1)", "Frequency response", "Bode plot: gain vs frequency", "Bandwidth = how fast it follows"],
      blurb: 'A system is a machine that turns inputs into outputs. A transfer function is its recipe, and the Bode plot is its personality profile.',
      detail: `A <strong>transfer function</strong> G(s) tells you how a linear system turns an input into an output, as a function of frequency (s = j x omega). You do not need the full Laplace theory to use the intuition.

<strong>First-order lag</strong> (RC filter, heater, motor speed): <strong>G(s) = K / (tau s + 1)</strong>.
• K = DC gain (steady output for steady input).
• tau = time constant. Corner frequency f = 1 / (2 pi tau).

<strong>Frequency response</strong>: feed in a sine of frequency f and see what comes out: amplitude ratio (gain) and delay (phase).
• Below the corner: gain flat, phase near 0.
• At the corner: gain 0.707 (-3 dB), phase -45 degrees.
• Far above: gain falls at 20 dB per decade, phase approaches -90 degrees.

<strong>Bode plot</strong>: gain (dB) and phase (degrees) against frequency on a log axis. A quick portrait of any filter, amplifier or controller.

<strong>Bandwidth</strong>: the frequency up to which the system follows its input well. A control loop's bandwidth tells how fast it can react. Rule of thumb: <strong>sample the loop at 10 to 20 times the desired bandwidth</strong>, and keep sensor noise filters well above it.

<strong>Series blocks multiply</strong> (or add in dB). A sensor, controller, and motor chain: multiply their transfer functions.

<strong>Feedback loop</strong>: closed-loop transfer = G / (1 + G x C...). When the loop gain at the frequency where phase reaches -180 degrees is below 1 (0 dB), the loop is stable.

Why this matters across the course:
• Same math as RC filters and RLC resonance.
• Same math as the neuron membrane (RC with tau about 10 ms).
• The way an EEG amplifier's high-pass and low-pass shape the signal.
• Same Fourier thinking as the Physics course: any signal is a sum of sines, and the system treats each sine separately.

You can measure a transfer function without any theory: apply sine waves at several frequencies and record gain and phase. That is what a network analyzer does.`,
      memory: 'Bode plot = a system\'s fingerprint: at each frequency, how much does it let through, and how late does it arrive?',
      examTip: 'A first-order system has gain -3 dB and phase -45 degrees at its corner frequency. Memorize these two facts and you can read most filter plots.',
      tryTip: 'Drive an RC low-pass with sine waves at 0.1x, 1x, and 10x its corner frequency. Record the amplitude. You should see about 1.0, 0.71, and 0.1.',
      facts: ["G(s) = K/(tau s + 1)", "Corner f = 1/(2 pi tau)", "-3 dB and -45 degrees at the corner", "20 dB/decade roll-off", "Sample at 10 to 20 x bandwidth", "Series blocks multiply"]
    },
    {
      id: 'state-estimation-filters', title: 'Filtering and State Estimation', tags: ['control', 'signal'],
      chain: ["Sensors are noisy", "Average over time", "Exponential smoothing", "Complementary filter", "Kalman filter weighs trust"],
      blurb: 'Raw sensor data jitters. Filters make it usable, and fancier ones fuse several noisy sources into one good estimate.',
      detail: `<strong>Moving average</strong>: average the last N samples. Simple. Cuts random noise by sqrt(N), but adds delay of about N/2 samples.

<strong>Exponential smoothing (a one-line low-pass)</strong>:
<code>y = alpha * x + (1 - alpha) * y;</code>
• alpha near 1: little smoothing, fast. alpha near 0: heavy smoothing, slow.
• Equivalent to an RC filter with tau = dt (1 - alpha) / alpha. At dt = 10 ms, alpha = 0.1: tau about 90 ms.

<strong>Median filter</strong>: take the median of the last 3 to 7 samples. Superb at killing spikes (ultrasonic glitches) without blurring edges.

<strong>Digital low-pass/high-pass/notch</strong>: biquad filters (Butterworth) and notch filters for 50 or 60 Hz. Libraries make it easy. Causal filters add delay.

<strong>Complementary filter</strong>: blend a fast-but-drifting source (gyro) with a slow-but-stable one (accelerometer): angle = 0.98 x (angle + gyro x dt) + 0.02 x accel.

<strong>Kalman filter</strong>: a recipe in two steps:
1. <strong>Predict</strong>: use a model (like "position changes by velocity x dt") to guess the next state, and how uncertain it is.
2. <strong>Update</strong>: when a measurement arrives, blend it with the prediction. The blend weight (the <strong>Kalman gain</strong>) depends on which one is more reliable.
• Noisy sensor, good model: trust the model. Noisy model, good sensor: trust the sensor.
• Outputs an estimate plus its uncertainty.
• Used in GPS, aircraft, phones, and robot localization.

<strong>Intuition example</strong>: tracking a ball's position with a noisy camera. Prediction says 10.0 m (uncertainty 0.5). Camera says 10.6 m (uncertainty 1.0). The estimate lands closer to the more certain one: about 10.12.

<strong>Which one to pick</strong>
• Spikes: median.
• Random noise on a slow signal: moving average or exponential.
• Two sensors that complement each other: complementary filter.
• Several sensors, a known model, and uncertainty matter: Kalman.

<strong>Trade-off</strong>: every filter that smooths also delays. In control loops, that delay can destabilize things. Filter just enough.

<strong>Biosignals</strong>: EEG uses band-pass filters (0.5 to 40 Hz), notch, and averaging (see the Neuro course).`,
      memory: 'Filtering = squinting at a jittery picture to see the shape. Squint too much and you miss fast changes (delay).',
      examTip: 'Smoothing is not free. Each bit of smoothing adds lag. In a control loop, extra lag can turn a stable system into an oscillating one.',
      tryTip: 'Read an ultrasonic sensor. Print raw, moving average (N = 5), exponential (alpha = 0.2), and median (N = 5) side by side. Wave a hand quickly and see the lag of each.',
      facts: ["Moving average cuts noise by sqrt(N)", "Exponential: y = a x + (1-a) y", "Median kills spikes", "Complementary: gyro + accel", "Kalman: predict then update", "Smoothing adds delay"]
    },
    {
      id: 'sampling-delay-control', title: 'Digital Control: Loop Rate, Delay and Jitter', tags: ['control', 'mcu'],
      chain: ["Control runs in discrete steps", "Loop rate vs bandwidth", "Delays hurt stability", "Jitter adds noise", "Use timers, not delay()"],
      blurb: 'A digital controller only looks at the world every dt seconds. Choose dt badly and a perfect design falls apart.',
      detail: `Microcontroller code runs the control loop at discrete times: every dt = 1 / f_loop seconds.

<strong>Choosing the loop rate</strong>
• At least <strong>10 times the closed-loop bandwidth</strong> you want (20 times is better).
• Motor speed loop: 100 Hz to 1 kHz.
• Balancing robot: 100 to 500 Hz.
• Temperature: 1 to 10 Hz (thermal systems are slow).
• Drone attitude: 500 Hz to 4 kHz.

<strong>Delays</strong>: every step adds lag: sensor read, filter, computation, driver, actuator. Total delay lowers the phase margin: delay T at frequency f costs 360 x f x T degrees. A 10 ms delay at 10 Hz is 36 degrees of phase lost.

<strong>Jitter</strong>: irregular loop timing. PID math assumes a steady dt. If dt varies, the D and I terms get noisy. Fixes:
• Run the loop from a <strong>hardware timer interrupt</strong> or a fixed-period millis() / micros() schedule.
• Measure actual dt each cycle and use it in the math.
• Keep work inside the loop short (no blocking calls, no Serial.print at high rates).

<strong>Computation time</strong>: floating-point on an 8-bit AVR is slow (about 50 to 100 us per multiply). On ESP32 or ARM it is trivial. Integer math or fixed-point can save time on small chips.

<strong>Quantization</strong>: the ADC resolution and PWM resolution limit accuracy. A 10-bit PWM (1,024 steps) is smoother than 8-bit (256).

<strong>Aliasing in control</strong>: sampling a vibrating sensor too slowly can fake slow oscillations. Add an anti-alias filter or sample faster.

<strong>Discretizing the PID</strong>: Ki x dt for the integral, Kd / dt for the derivative. If you change the loop rate, recompute the gains.

<strong>Test timing</strong>: toggle a spare pin each loop and look with a scope or logic analyzer: you see the true period and jitter.

<strong>Rule of the game</strong>: slow and steady beats fast and uneven. A consistent 100 Hz loop beats an erratic 1 kHz one.`,
      memory: 'Digital control = taking a photo of the world every dt seconds. Too few photos, and you miss the action. Uneven timing, and your math gets seasick.',
      examTip: 'When tuning works on the bench and breaks in the full program, check loop timing. Adding Serial.print or a Wi-Fi call can stretch dt by 10 times and destabilize the loop.',
      tryTip: 'Toggle a pin once per loop and measure the period with a scope. Add a Serial.print and see the jitter. Move the control loop into a timer interrupt and compare.',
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
      blurb: 'Every product started on a breadboard. Here is how to get from a spaghetti of jumpers to a real circuit board.',
      detail: `<strong>Stage 1: Breadboard</strong>. Fast, no soldering. Limits: loose contacts, about 2 to 5 pF stray capacitance, and noise pickup. Poor for high speed (above a few MHz) and microvolt signals. Great for learning and quick tests.

<strong>Stage 2: Perfboard / stripboard</strong>. Solder parts onto a grid. Permanent, but wiring is messy.

<strong>Stage 3: Custom PCB</strong>. Compact, reliable, low noise.

<strong>PCB workflow (KiCad is free and professional)</strong>
1. <strong>Schematic</strong>: draw the circuit, assign footprints, and run the electrical rules check.
2. <strong>Layout</strong>: place parts, route traces, add ground plane.
3. <strong>Design rules check</strong> (DRC) against the manufacturer's limits.
4. <strong>Gerber files</strong> (and drill file, plus a bill of materials and pick-and-place file).
5. <strong>Order</strong> from a board house (JLCPCB, PCBWay, OSH Park). 5 boards of 2-layer small PCB: a few dollars. Assembly services available.
6. <strong>Solder</strong> and test.

<strong>Layout basics</strong>
• <strong>Decoupling capacitors</strong> right at every IC power pin.
• A solid <strong>ground plane</strong> on one layer.
• <strong>Short, direct traces</strong> for sensitive signals. Keep analog away from digital and switching parts.
• <strong>Trace width</strong> by current: as a starting guess, 0.3 mm per amp on outer 1 oz copper, wider is better. Use a trace-width calculator (IPC-2221) for real designs.
• <strong>Via sizes</strong>, clearances (0.15 mm common), and a keepout under antennas.
• <strong>Test points</strong> for key signals and power.
• <strong>Silkscreen</strong> labels for polarity, pin 1, and connectors.
• Leave room for rework: mounting holes, a way to program.

<strong>Footprints</strong>: choose parts you can solder: 0805 or 0603 SMD resistors are comfortable by hand. 0402 or QFN needs practice or assembly services. Through-hole is friendliest.

<strong>Version your boards</strong>: write "rev A" on the silk and keep notes. First boards almost always have a mistake, so plan for a rev B.

<strong>Check before ordering</strong>: print the layout 1:1 on paper and place real parts on it. Catches wrong footprints.

Cost tip: 2-layer boards are cheap. Go to 4 layers for fast, dense or noise-sensitive designs.`,
      memory: 'Breadboard for ideas, perfboard for proof, PCB for product. Skipping steps costs more time than it saves.',
      examTip: 'Always print the PCB 1:1 on paper and place the real components on it before ordering. It catches wrong footprints in two minutes.',
      tryTip: 'Install KiCad and redo the LED + resistor + battery circuit as a schematic, then lay it out as a tiny board. Export Gerbers and view them in a Gerber viewer.',
      facts: ["Breadboards add stray capacitance", "KiCad is free", "Gerber files go to the manufacturer", "About 0.3 mm per amp (rough start)", "Decouple every IC", "Expect a rev B"]
    },
    {
      id: 'soldering-tools', title: 'Soldering and Basic Tools', tags: ['build'],
      chain: ["Heat the joint, not the solder", "Flux helps it flow", "Shiny cone-shaped joint", "Right temperature", "Ventilate and be safe"],
      blurb: 'Soldering is a physical skill, like riding a bike. Ten bad joints later you will wonder why it ever seemed hard.',
      detail: `<strong>Tools</strong>
• <strong>Soldering iron</strong> with temperature control (about 25 to 60 W). A good tip matters.
• <strong>Solder</strong>: leaded 60/40 melts at about 183 C (easier, but toxic: wash hands). Lead-free (SAC305) melts at about 217 to 227 C. Use <strong>flux-core</strong> wire, 0.5 to 0.8 mm.
• <strong>Flux</strong> (pen or paste), <strong>solder wick</strong> and a <strong>pump</strong> for removal.
• <strong>Helping hands</strong>, tweezers, flush cutters, wire strippers.
• <strong>Multimeter</strong> (continuity beeper), and eventually an oscilloscope and a bench supply.

<strong>Temperature</strong>: about 320 to 350 C for leaded, 350 to 380 C for lead-free, tip on the work for 1 to 3 seconds. Too hot damages pads and parts.

<strong>Technique</strong>
1. Clean, tinned tip (add a bit of solder, wipe on brass wool).
2. Touch the iron to BOTH the pad and the lead at once for 1 second.
3. Feed solder to the joint (not to the iron). It should flow around.
4. Remove solder, then the iron. Do not move the part for 2 to 3 seconds.
5. A good joint is <strong>shiny and concave</strong>, like a small volcano.

<strong>Bad joints</strong>
• <strong>Cold joint</strong>: dull, grainy, blobby. Reheat with fresh flux.
• <strong>Bridge</strong>: solder joining two pins. Fix with wick.
• <strong>Too little</strong>: not covering the pad.

<strong>SMD tips</strong>: tin one pad, hold the part with tweezers, solder one end, then the other. For fine-pitch ICs: drag soldering with lots of flux, or hot air / reflow.

<strong>Safety</strong>
• <strong>Ventilation</strong> (fan or fume extractor). Flux fumes are irritating.
• The iron is 350 C. Use a stand. Never leave it on unattended.
• Eye protection (solder spits, wire clippings fly).
• Wash hands after leaded solder.
• Keep a small fire safety plan.

<strong>Practice</strong>: solder 20 joints on a scrap board before touching something you care about.

<strong>Inspect</strong>: with a magnifier or phone macro. Then test continuity, and check for shorts between power and ground BEFORE connecting power.`,
      memory: 'Heat the metal, not the solder. If the joint is hot enough, it pulls the solder in like a magnet.',
      examTip: 'Always check for a power-to-ground short with the meter in continuity mode before the first power-up. It saves chips.',
      tryTip: 'Practice on a cheap through-hole kit (like a simple blinker). Solder all joints, then check them with a magnifier. Aim for shiny cones, not dull blobs.',
      facts: ["Leaded 60/40 melts about 183 C", "Lead-free about 217 to 227 C", "Iron at 320 to 380 C", "Shiny concave joint = good", "Flux-core solder", "Check for shorts before power"]
    },
    {
      id: 'safe-lab-practice', title: 'Safe Lab Practice', tags: ['build'],
      chain: ["Know the hazards", "Low voltage only", "Protect with fuses and limits", "Treat batteries with respect", "Static kills chips"],
      blurb: 'The boring chapter that keeps your fingers, eyes, lungs and projects safe.',
      detail: `<strong>Electrical</strong>
• <strong>No mains work.</strong> Build only from low-voltage batteries or certified plug-in supplies. Mains can kill, and homemade mains equipment starts fires.
• <strong>Current-limited bench supply</strong> for first power-ups: set the limit to your expected current plus a little. A short shows up instantly as the limit hits.
• <strong>Fuses</strong> in battery lines.
• Check polarity twice. Reversed power kills chips and electrolytic capacitors can burst.
• Discharge large capacitors before touching.
• Do not wear metal jewelry on the bench (shorts).

<strong>Batteries</strong>
• <strong>LiPo/Li-ion</strong>: can ignite if punctured, shorted, overcharged or over-discharged. Use protected cells or a protection board, a proper balance charger, never charge unattended, charge in a LiPo bag or on a non-flammable surface, and never use a swollen pack.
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
• Robots can pinch. Motors and props injure. Use guards, stay clear while testing, put the robot on blocks with wheels off the ground for the first run.
• An easy-to-reach <strong>emergency stop</strong>.

<strong>Lasers and bright LEDs</strong>: never point at eyes. Use goggles for stronger ones.

<strong>ESD (static discharge)</strong>: a spark you cannot feel (under 3 kV) can destroy a chip. Touch a grounded metal object before handling parts, store in antistatic bags, use a wrist strap for sensitive work.

<strong>Habits</strong>
• Work in a tidy space with a clear power switch.
• Never work tired.
• Know where the fire extinguisher is.
• Work with someone nearby when doing anything risky.
• Read warnings on datasheets and modules.

If something smells hot or smokes: <strong>unplug first</strong>, then investigate.`,
      memory: 'Low voltage, battery power, fuse in line, eyes protected, hands washed. Five habits that prevent almost every accident.',
      examTip: 'The first power-up is the most dangerous. Use a current limit and watch the meter. If the current hits the limit immediately, switch off and look for a short.',
      tryTip: 'Make a checklist card for your bench: polarity, shorts check, current limit, fuse, ventilation, eyes. Tape it above your desk and use it every time.',
      facts: ["No mains work", "Current-limited first power-up", "Fuses in battery lines", "LiPo: protect, charge safely", "Battery only for body-contact devices", "ESD can silently kill chips"]
    },
    {
      id: 'testing-measurement', title: 'Testing and Measurement', tags: ['build', 'signal'],
      chain: ["Multimeter first", "Scope shows the waveform", "Logic analyzer decodes buses", "Test one block at a time", "Write down results"],
      blurb: 'You cannot fix what you cannot see. A multimeter and a scope turn guessing into knowing.',
      detail: `<strong>Multimeter</strong> (the first tool to buy)
• <strong>DC voltage</strong>: check supply rails, signal levels.
• <strong>Continuity</strong> (beeper): check wires, solder joints, shorts.
• <strong>Resistance</strong>: with the circuit unpowered.
• <strong>Current</strong>: in series (switch to the mA/A jack!). Wrong setup blows the fuse.
• <strong>Diode mode</strong>: test diodes, LEDs, transistor junctions.
• Typical input impedance 10 MOhm. It loads high-impedance nodes slightly.

<strong>Oscilloscope</strong>: voltage vs time.
• Bandwidth: pick at least 5 times the highest signal frequency. Hobby: 20 to 100 MHz.
• <strong>Probe</strong>: use 10x. Connect the ground clip near the point you measure (a long ground lead rings and distorts fast edges).
• Adjust <strong>volts/div</strong> and <strong>time/div</strong>, use <strong>trigger</strong> to stabilize.
• Use it to see PWM, noise, ripple, rise times, startup glitches.
• Cheap USB or handheld scopes and the Analog Discovery-class tools are great for learning.

<strong>Logic analyzer</strong> (8 to 16 channels, cheap): captures digital lines and decodes I2C, SPI, UART. Finding wrong addresses and timing errors becomes easy.

<strong>Bench power supply</strong>: adjustable voltage and current limit.

<strong>Function generator</strong>: injects known signals (sine, square) for testing filters and amplifiers.

<strong>Test method</strong>
1. <strong>Power check</strong>: right voltages at the right pins, with the circuit running.
2. <strong>Block by block</strong>: supply, then clock/MCU, then each sensor, then outputs.
3. <strong>Known inputs</strong>: feed a known signal and check the output matches the math.
4. <strong>Worst case</strong>: low battery, high load, hot, cold.
5. <strong>Soak test</strong>: run for hours. Watch for resets and drift.
6. <strong>Write down</strong> measured values so you can compare later.

<strong>Noise floor test</strong> for amplifiers: short the inputs and record. The RMS tells the baseline.

<strong>Calibration</strong>: compare your sensor with a trusted reference at two or more points.

Habit: before assuming a part is broken, measure its pins. Most "dead chips" are wiring or power issues.`,
      memory: 'Meter for "is it there?", scope for "what does it look like?", logic analyzer for "what are they saying?". Three questions, three tools.',
      examTip: 'A scope\'s ground clip lead acts as an antenna. For fast signals, use a short ground spring on the probe tip, not the long alligator lead.',
      tryTip: 'Measure the 5 V pin of your board with a meter, then with a scope in AC-coupled mode at 10 mV/div. The ripple you see is the quality of your power supply.',
      facts: ["Current: meter in series", "Continuity beeper finds shorts", "Scope bandwidth 5x signal", "Use 10x probes", "Logic analyzer decodes I2C, SPI, UART", "Test block by block"]
    },
    {
      id: 'project-roadmap', title: 'Project Roadmap and Documentation', tags: ['build', 'robot'],
      chain: ["Blink an LED", "Read a sensor", "Drive a motor", "Close the loop", "Design your own board"],
      blurb: 'A ladder of projects from beginner to a finished device, with the habits that make each one actually finish.',
      detail: `<strong>Project ladder</strong> (each step builds on the last)
1. <strong>Blink</strong>: LED + resistor, then code. Learn the toolchain.
2. <strong>Button + LED</strong>: inputs, pull-ups, debouncing.
3. <strong>Sensor to serial</strong>: analog (LDR, thermistor), then I2C (IMU, BME280). Plot the data.
4. <strong>PWM + motor</strong>: fade LEDs, spin a motor with a transistor and diode.
5. <strong>Servo and display</strong>: move something, show something.
6. <strong>Closed loop</strong>: thermostat or motor speed with PID.
7. <strong>Wireless</strong>: send data over BLE or Wi-Fi to a phone or laptop.
8. <strong>Robot</strong>: two-wheeled with ultrasonic and line sensors.
9. <strong>Custom PCB</strong>: take a working breadboard design and lay it out.
10. <strong>Product thinking</strong>: enclosure, battery life, safety, documentation.

For biosignals (Neuro course): alpha test with a ready EEG board, then your own front end, then streaming and a BCI.

<strong>How to finish projects</strong>
• Define a <strong>minimum version</strong> first, and a "done" test (e.g. robot follows a line for 2 minutes).
• Build in small steps. Test after each.
• Make the <strong>riskiest part</strong> work first (the one thing you have never done).
• Cut features, not corners on safety.

<strong>Documentation habits</strong>
• <strong>Git</strong> for code and design files.
• <strong>Wiring diagram</strong> (photo or Fritzing drawing) and a <strong>pin table</strong>.
• <strong>Bill of materials</strong> with part numbers.
• <strong>Lab notebook</strong>: date, what you changed, what happened, measurements.
• A README with how to build, flash and use it.
• Save datasheets with the project.

<strong>Learning loop</strong>: build, break, measure, explain. The most valuable step is explaining, to a friend or a rubber duck. If you can explain why it works, you understand it.

<strong>Community</strong>: forums, Discord groups and open hardware projects. Share failures too. Debugging stories teach the most.

<strong>Next steps in this suite</strong>: Math for the formulas, Physics for the waves and fields, Neuro for the BCI project, and Cyber for securing your devices.`,
      memory: 'Climb the ladder one rung at a time. Skipping rungs does not make you faster, it makes you fall.',
      examTip: 'Write the "done" test before you start: one sentence that tells you when the project works. Without it, projects never end.',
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
      blurb: 'Every formula from the course, one number each.',
      detail: `<strong>DC basics</strong>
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
      memory: 'Three to carry in your pocket: V = I R, fc = 1 / (2 pi R C), LSB = Vref / 2^N.',
      examTip: 'Check units and prefixes on every formula. mA vs A and uF vs nF cause most wrong answers.',
      facts: ["V = I R", "fc = 1/(2 pi R C)", "f0 = 1/(2 pi sqrt(LC))", "Buck: Vout = D Vin", "LSB = Vref/2^N", "PID: Kp, Ki, Kd"]
    },
    {
      id: 'ref-values-pinouts', title: 'Cheat Sheet: Values, Levels and Common Parts', tags: ['ref'],
      chain: ["Resistor code", "E12 values", "Logic levels", "Bus speeds", "Common chips"],
      blurb: 'The tables you keep looking up, on one card.',
      detail: `<strong>Resistor color code</strong>: black 0, brown 1, red 2, orange 3, yellow 4, green 5, blue 6, violet 7, grey 8, white 9. Third band = zeros. Gold 5%, silver 10%, brown 1%.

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

<strong>Common chips</strong>
• 555 timer. LM358 / MCP6002 op-amps. 7805 / AMS1117-3.3 regulators.
• 2N2222 / BC547 NPN. IRLZ44N / AO3400 logic MOSFETs. 1N4007 / 1N4148 / 1N5819 diodes.
• TB6612 / DRV8833 motor drivers. ULN2003 driver array. 74HC595 shift register.
• ATmega328P (Uno), ESP32, RP2040, nRF52.
• ADS1115 (16-bit ADC), ADS1299 (EEG), MPU-6050 (IMU), HC-SR04 (ultrasonic).

<strong>Prefixes</strong>: p 10^-12, n 10^-9, u 10^-6, m 10^-3, k 10^3, M 10^6, G 10^9.`,
      memory: 'Keep this tab open while building. Looking things up is a skill, not a weakness.',
      examTip: 'Capacitor code "104" means 10 followed by 4 zeros in picofarads: 100,000 pF = 100 nF. Many beginners read it as 104 pF.',
      facts: ["Black 0 to white 9", "104 = 100 nF", "LiPo 3.0 / 3.7 / 4.2 V", "I2C: 100 or 400 kHz", "MCU pin about 20 mA", "ADS1299 for EEG"]
    },
    {
      id: 'ref-troubleshooting', title: 'Cheat Sheet: Troubleshooting Checklist', tags: ['ref'],
      chain: ["Power", "Ground", "Wiring", "Code", "Environment"],
      blurb: 'When nothing works, go down this list in order. It fixes most problems before you open a datasheet.',
      detail: `<strong>1. Power</strong>
• Is it plugged in and switched on? Is the LED lit?
• Measure the supply AT the chip pins, under load. Brown-outs reset boards.
• Right voltage for each part (3.3 V vs 5 V)?
• Any part getting hot or smelling hot? Unplug.

<strong>2. Ground</strong>
• Common ground between every board, sensor and power supply?
• Motor return currents flowing through signal grounds?

<strong>3. Wiring</strong>
• Compare every connection to the schematic, wire by wire.
• Wiggle test on breadboard contacts and jumpers.
• TX to RX. SDA to SDA. Pin 1 orientation of chips. Polarity of caps and LEDs.
• Continuity-check suspicious wires. Check for shorts between power and ground.

<strong>4. Inputs and outputs</strong>
• Floating input pins? Add pull-ups.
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
• Does it fail only when something else turns on?

<strong>8. Rest</strong>
• Take a break and explain the problem aloud. The answer often appears.

<strong>Golden rules</strong>
• Change one thing at a time.
• Measure before guessing.
• Keep notes.
• If it smokes, unplug first, think later.

Between every attempt, ask: "What does the simplest possible version of this look like?" Go there, make it work, and add things back one at a time.`,
      memory: 'P-G-W-I-C-S-E: Power, Ground, Wiring, Inputs and outputs, Code, Signals, Environment. Work down the list, and do not skip.',
      examTip: 'When stuck for over 30 minutes, you are probably looking in the wrong place. Go back to step 1 and re-measure the basics.',
      facts: ["Check power at the chip pins", "Common ground", "Wiggle test", "Minimal test sketch", "One change at a time", "Unplug if it smokes"]
    }
  ]
}
];

const ALL_CONCEPTS = SECTIONS.flatMap(s => s.concepts);
