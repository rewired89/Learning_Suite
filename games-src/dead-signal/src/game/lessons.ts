/** Orientation Bench: 7 short missions, taught in the gossip voice. Content only, no logic. */

export interface Card { title: string; text: string }
export interface QuizOption { text: string; why: string }
export interface QuizQuestion { q: string; options: QuizOption[]; correct: number }
export interface Lesson {
  id: string
  no: number
  title: string
  kicker: string
  goal: string
  teaches: string
  /** Plain-words pass condition shown before and during the mission. */
  pass: string
  /** What the player can do after finishing. */
  learned: string[]
  cards: Card[]
}

type BaseLesson = Omit<Lesson, 'pass' | 'learned'>
const base: BaseLesson[] = [
  {
    id: 'circuit', no: 1, title: 'Meet the loop', kicker: 'MISSION 1 / WHAT IS A CIRCUIT',
    goal: 'Light a lamp by building one closed loop.', teaches: 'Circuit, voltage, current, short circuit',
    cards: [
      { title: 'Okay, so what IS a circuit?', text: 'A circuit is a loop. That is the whole secret. Electricity leaves the + side of the battery, goes through something that uses it (the lamp), and has to come back to the − side. No loop, no party. Break the loop anywhere and everything stops, which is literally what a light switch does.' },
      { title: 'Meet the cast', text: 'The battery is the gossip source: it has a + side and a − side with a push of 5 volts between them. Voltage is pressure, like water pushing in a pipe. Current is the flow itself, how much stuff actually moves. The lamp is the nosy neighbor that uses up energy as the electrons walk by.' },
      { title: 'A wire is just a road', text: 'A wire is a road for electrons, and it has two ends. Both ends matter. A wire with one loose end goes nowhere, like a road that stops at a missing bridge. Every wire you place must start on one terminal and end on another.' },
      { title: 'The three golden rules', text: 'Rule 1: the loop must be closed. Rule 2: the lamp sits BETWEEN + and −, never beside them. Rule 3: never join + straight to −. That is a shortcut called a short circuit, and it is the number one way to cook a battery.' },
    ],
  },
  {
    id: 'conductors', no: 2, title: 'Wires and what must touch what', kicker: 'MISSION 2 / CONDUCTORS',
    goal: 'Make six calls about what conducts and what connects.', teaches: 'Conductor, insulator, connection, node',
    cards: [
      { title: 'Conductors vs insulators', text: 'Metals let electrons slide through: copper, aluminum, steel, gold. Rubber, plastic, dry wood and air say no. That is why wires are copper inside and plastic outside: the road in the middle, the guard rails around it.' },
      { title: 'Touching is everything', text: 'Electricity only passes where metal truly touches metal. Two bare wires touching are connected. Two wires with plastic between them are not. A screw terminal that is not tight? Also not connected, even if it looks perfect. Most beginner bugs are a connection that looks right and is not.' },
      { title: 'Same wire, same level', text: 'Everything joined by plain wire counts as one point, called a node. All of it sits at the same voltage. Remember this one, it is how you read circuit diagrams and how the multimeter will behave later.' },
    ],
  },
  {
    id: 'led', no: 3, title: 'Protect the LED', kicker: 'MISSION 3 / RESISTOR + LED',
    goal: 'Light an LED safely: battery + → resistor → LED A, then LED K → battery −.', teaches: 'LED polarity, resistor, Ohm\'s law, series',
    cards: [
      { title: 'The LED is a one-way door', text: 'An LED (light emitting diode) only lets current go one way: in at the A leg (anode, the longer leg), out at the K leg (cathode, the flat side). Backwards, it just sits there dark and offended.' },
      { title: 'The LED is greedy', text: 'An LED has almost no resistance of its own. Plug it straight into 5 V and it grabs way too much current, flashes once and dies. It is the friend who eats the whole buffet.' },
      { title: 'Hire a bouncer: the resistor', text: 'A resistor limits current. Ohm\'s law: V = I × R. Our 5 V supply minus the LED\'s 2 V leaves 3 V across the resistor. 3 V ÷ 220 Ω is about 0.014 A, so 14 mA. Safe and bright.' },
      { title: 'Order does not matter, LED direction does', text: 'The resistor can sit before or after the LED, they are in the same single loop (that is called series). The resistor has no front or back. Only the LED cares which way is which.' },
    ],
  },
  {
    id: 'meter', no: 4, title: 'Measure like a pro', kicker: 'MISSION 4 / THE MULTIMETER',
    goal: 'Measure voltage across parts and test a wire with continuity.', teaches: 'Multimeter, voltage across, continuity, OL',
    cards: [
      { title: 'The multimeter is a lie detector', text: 'It has two probes: red and black. It does not guess, it tells you what is really there. Golden habit: never trust a circuit until you have measured it.' },
      { title: 'Voltage: measure ACROSS', text: 'To measure voltage, put the two probes on two points while the circuit is ON. You measure across the part, like holding a ruler next to it. Red goes on the higher point, black on the lower. Swapped them? You just get a minus sign, nothing breaks.' },
      { title: 'Continuity: is there a road?', text: 'Continuity mode asks: is there an unbroken metal road between these two points? A good wire beeps. A break shows OL (over limit, meaning basically infinite). The golden rule: power OFF first. The meter sends its own tiny test current, so the circuit must be dead.' },
      { title: 'The voltage budget', text: 'Here is a juicy fact: the battery\'s 5 V gets spent across the parts in the loop. Measure each part and the pieces always add back up to the whole. If they do not, something is lying to you.' },
    ],
  },
  {
    id: 'pins', no: 5, title: 'Meet the pins', kicker: 'MISSION 5 / WHAT IS A PIN',
    goal: 'Find four pins on the board and know what each one does.', teaches: 'Pin, 5V, GND, digital pin, INPUT/OUTPUT, HIGH/LOW',
    cards: [
      { title: 'What the heck is a pin?', text: 'A pin is a tiny metal socket on the controller board. It is the board\'s front door to the outside world. Each pin has a name, and the name tells you what it does. The board only talks to LEDs, buttons and sensors through its pins.' },
      { title: 'The pin types', text: 'Power pins (5V, 3.3V) always give steady voltage. GND (ground) is the return road, 0 V. Digital pins (D2, D8 and friends) are the ones your program controls. Analog pins (A0 and friends) read in-between voltages. Today we use D2, D8, 5V and GND.' },
      { title: 'Speak or listen', text: 'Every digital pin is either an OUTPUT (it speaks, pushing 5 V or 0 V out) or an INPUT (it listens, reading HIGH or LOW from outside). You choose with pinMode in your code. Wrong direction is the classic first bug.' },
      { title: 'HIGH and LOW', text: 'HIGH means about 5 V on the pin. LOW means about 0 V. That is it. Ones and zeros are just voltages, which is why the same board talks to LEDs and buttons.' },
    ],
  },
  {
    id: 'blink', no: 6, title: 'Your first code: blink', kicker: 'MISSION 6 / PROGRAM A PIN',
    goal: 'Make D8 blink the LED with pinMode and digitalWrite.', teaches: 'setup/loop, pinMode, digitalWrite, delay',
    cards: [
      { title: 'Code is instructions in order', text: 'The board reads a tiny program. setup() runs once, loop() repeats forever. Like putting your shoes on once, then walking forever.' },
      { title: 'pinMode(pin, mode)', text: 'This tells the board how a pin behaves. pinMode(8, OUTPUT) means: pin 8, you will be speaking. Without it, the pin stays quiet.' },
      { title: 'digitalWrite(pin, state)', text: 'This sets the voltage. digitalWrite(8, HIGH) means: push 5 V out of pin 8. LOW means 0 V. This line is what actually lights the LED.' },
      { title: 'delay(ms)', text: 'Waits. delay(500) waits half a second. Without delays the LED flips so fast your eyes just see a steady dim glow.' },
    ],
  },
  {
    id: 'button', no: 7, title: 'Read a button', kicker: 'MISSION 7 / INPUT_PULLUP',
    goal: 'Understand why a pressed button reads LOW.', teaches: 'digitalRead, floating input, INPUT_PULLUP',
    cards: [
      { title: 'A button is just a gap', text: 'Released: a gap in the road. Pressed: the gap closes. In our build the button joins pin D2 to GND when pressed.' },
      { title: 'The floating pin problem', text: 'A pin set to plain INPUT with nothing attached is like an unplugged microphone: it picks up random noise and flips between HIGH and LOW. We call that floating. Nobody can trust it.' },
      { title: 'INPUT_PULLUP: the steady hand', text: 'Inside the board there is a resistor (around 20k to 50k Ω) that gently pulls the pin up to 5 V. So released means HIGH. Pressed joins it to GND, so it reads LOW. It feels backwards, and it is: LOW means pressed.' },
      { title: 'Reading it in code', text: 'int button = digitalRead(2); then if (button == LOW) { ...it is pressed... }. Read the pin, compare to LOW, react. That is the whole pattern.' },
    ],
  },
  {
    id: 'bugs', no: 8, title: 'Bug hunt', kicker: 'MISSION 8 / FIND THE FAULT',
    goal: 'Be the detective: find and fix the fault in four sabotaged circuits.', teaches: 'Debugging, tracing a loop, the usual faults',
    cards: [
      { title: 'The Signal sabotaged your circuits', text: 'Okay, so plot twist: the Signal broke four circuits and swears it was "a glitch". Your job is to be the detective. Every broken circuit has a symptom (what you see) and a cause (what is actually wrong).' },
      { title: 'The detective method', text: 'Step 1: press TEST and read the symptom. Step 2: trace the loop with your finger: battery + → resistor → LED A, then LED K → battery −. Step 3: find the ONE wire or part that breaks the rule. Step 4: fix only that, then TEST again. Never change five things at once, you will not know which one worked.' },
      { title: 'The usual suspects', text: 'Missing resistor: the LED pops. Backwards LED: it stays dark. Missing return wire: half a loop, nothing happens. A wire across the resistor: the bouncer is bypassed and the LED pops. Four crimes, four culprits, and now you know their faces.' },
    ],
  },
]
const extra: Record<string, { pass: string; learned: string[] }> = {
  circuit: { pass: 'Light the lamp. Then break it on purpose twice: leave the loop open, and make a short circuit. Seeing both is how it sticks.', learned: ['A circuit is a closed loop from + to − through a part.', 'An open loop stops everything.', '+ joined straight to − is a short circuit, never do that for real.'] },
  conductors: { pass: 'Get all 6 questions green. Wrong answers are fine, you just pick again and read why.', learned: ['Metals conduct, plastic and dry wood insulate.', 'Current only passes where metal truly touches metal.', 'Points joined by plain wire share the same voltage.'] },
  led: { pass: 'Light the LED with a resistor. Then break it on purpose twice: remove the resistor (watch it pop), and put the LED in backwards.', learned: ['An LED is a one-way door: A in, K out.', 'An LED needs a resistor to limit current.', 'Resistor value: (supply − LED drop) ÷ current, about 3 V ÷ 220 Ω ≈ 14 mA.'] },
  meter: { pass: 'Finish the 4 measurement goals in the list. Bonus star: make a mistake on purpose (swap the probes, or test continuity with power ON).', learned: ['Voltage is measured ACROSS a part with power ON.', 'Continuity is tested with power OFF, a beep means a good wire.', 'The parts of a loop spend the battery voltage and the pieces add back up.'] },
  pins: { pass: 'Click the four pins when asked, then answer two quick questions.', learned: ['A pin is the board socket to the outside world.', '5V and GND are power, D2 and D8 are digital pins your code controls.', 'OUTPUT speaks, INPUT listens, HIGH is about 5 V, LOW is about 0 V.'] },
  blink: { pass: 'Pick the four blanks so the program is right, then press Upload. If it fails, read why and fix it. The LED must blink.', learned: ['setup() runs once, loop() repeats forever.', 'pinMode picks speak or listen, digitalWrite sets HIGH or LOW.', 'The pin number in code is the same as the D label on the board.'] },
  button: { pass: 'Try all three readings (INPUT released, INPUT_PULLUP released, INPUT_PULLUP pressed), then answer two questions.', learned: ['A plain INPUT with nothing attached floats and flickers.', 'INPUT_PULLUP holds the pin HIGH until pressed.', 'With a pull-up, LOW means pressed.'] },
  bugs: { pass: 'Fix all four broken circuits so each LED lights safely.', learned: ['Read the symptom first, then trace the loop.', 'The usual faults: no resistor, backwards LED, missing return wire, bypassed resistor.', 'Change one thing at a time and TEST after each fix.'] },
}
export const lessons: Lesson[] = base.map(l => ({ ...l, ...extra[l.id] }))

export const lessonById = (id: string) => lessons.find(l => l.id === id)

export const conductorQuiz: QuizQuestion[] = [
  { q: 'Which of these is the best conductor?', correct: 1, options: [
    { text: 'A rubber band', why: 'Rubber is an insulator, it blocks electrons. That is why it coats wires.' },
    { text: 'A copper wire', why: 'Yes. Copper is cheap and conducts very well, which is why wires are made of it.' },
    { text: 'A plastic ruler', why: 'Plastic is an insulator. It will not carry current.' },
  ] },
  { q: 'A wire has one end on the battery + and the other end hanging in the air. Does current flow?', correct: 1, options: [
    { text: 'Yes, a little bit', why: 'Nope. Current needs a complete loop, and a loose end leads nowhere.' },
    { text: 'No, a loop needs both ends connected', why: 'Right. A loose end is a road to nowhere, so nothing moves.' },
    { text: 'Only if the battery is big', why: 'Battery size does not fix a broken loop. No loop, no current.' },
  ] },
  { q: 'Two bare copper wires are twisted together and wrapped with plastic tape. Connected?', correct: 0, options: [
    { text: 'Yes, copper touches copper', why: 'Correct. The tape only insulates the outside, the copper-to-copper contact still conducts.' },
    { text: 'No, the tape blocks it', why: 'The tape covers the outside. Inside, metal still touches metal, so they are connected.' },
  ] },
  { q: 'Both ends of one wire are screwed into the same terminal. What does it do?', correct: 2, options: [
    { text: 'It powers the part twice as hard', why: 'There is no such thing. A wire does not amplify anything.' },
    { text: 'It makes a shortcut', why: 'A shortcut needs two different points. Here both ends are on the same spot.' },
    { text: 'Nothing, it connects a point to itself', why: 'Exactly. Same point on both ends changes nothing.' },
  ] },
  { q: 'Which one is an insulator?', correct: 1, options: [
    { text: 'Pencil lead (graphite)', why: 'Plot twist: graphite is carbon and it conducts. Pencil lead is a weak conductor.' },
    { text: 'Dry wood', why: 'Yes. Dry wood does not carry current, though wet wood can be risky.' },
    { text: 'Salt water', why: 'Salt water conducts. It is the reason water and electronics are enemies.' },
  ] },
  { q: 'A plain wire joins two points. What can you say about their voltage?', correct: 0, options: [
    { text: 'They are about the same', why: 'Right. Wire joins them into one node, so they sit at the same level.' },
    { text: 'The one near the battery is always higher', why: 'A good wire has almost no drop, so both ends are essentially the same voltage.' },
    { text: 'It depends on the wire color', why: 'Color is just decoration. It tells you nothing electrically.' },
  ] },
]

export interface BugRound { title: string; report: string; start: Array<{ a: string; b: string }>; how: string }
export const bugRounds: BugRound[] = [
  { title: 'Case 1', report: 'The LED glows for one second, then dies. Every single time.', start: [{ a: 'BAT+', b: 'LED_A' }, { a: 'LED_K', b: 'BAT-' }], how: 'There is no resistor in the loop. Remove the wire from BAT + to LED A, then rebuild: BAT + → R end 1, R end 2 → LED A.' },
  { title: 'Case 2', report: 'Resistor is in, wiring looks perfect, and the LED stays completely dark.', start: [{ a: 'BAT+', b: 'R_1' }, { a: 'R_2', b: 'LED_K' }, { a: 'LED_A', b: 'BAT-' }], how: 'The LED is backwards. Remove the two LED wires and reconnect so the + side reaches LED A and LED K goes to BAT −.' },
  { title: 'Case 3', report: 'Everything is wired, nothing is hot, nothing glows. Looks like half a loop.', start: [{ a: 'BAT+', b: 'R_1' }, { a: 'R_2', b: 'LED_A' }], how: 'The return trip is missing. Add one wire from LED K back to BAT −.' },
  { title: 'Case 4', report: 'The LED lights for a blink and pops. A suspicious wire sits across the resistor.', start: [{ a: 'BAT+', b: 'R_1' }, { a: 'R_1', b: 'R_2' }, { a: 'R_2', b: 'LED_A' }, { a: 'LED_K', b: 'BAT-' }], how: 'The wire between the two resistor ends bypasses the bouncer. Remove it (click its ✕ in the wire list).' },
]

export const pinQuiz: QuizQuestion[] = [
  { q: 'The LED needs 5 V pushed OUT of a pin. What mode does that pin need?', correct: 1, options: [
    { text: 'INPUT', why: 'INPUT listens. It cannot push voltage out.' },
    { text: 'OUTPUT', why: 'Yes. OUTPUT means the pin speaks and can drive a part.' },
  ] },
  { q: 'A pin reads HIGH. What voltage is that, roughly?', correct: 0, options: [
    { text: 'About 5 V', why: 'Right. HIGH is about 5 V on this board.' },
    { text: 'About 0 V', why: 'That is LOW. HIGH is the opposite, about 5 V.' },
  ] },
]

export const buttonQuiz: QuizQuestion[] = [
  { q: 'With INPUT_PULLUP, what does digitalRead return while the button is pressed?', correct: 1, options: [
    { text: 'HIGH', why: 'Pressed joins the pin to GND, which is 0 V, so it is LOW, not HIGH.' },
    { text: 'LOW', why: 'Yes. Pressed connects D2 to GND, so it reads LOW.' },
  ] },
  { q: 'Why do we use INPUT_PULLUP instead of plain INPUT for a button?', correct: 0, options: [
    { text: 'It stops the pin floating, so released reads a steady HIGH', why: 'Exactly. The internal pull-up gives the pin a calm default.' },
    { text: 'It makes the LED brighter', why: 'The pull-up has nothing to do with brightness, it only steadies the input.' },
    { text: 'It turns the pin into an OUTPUT', why: 'It is still an input. It only adds a gentle pull toward 5 V.' },
  ] },
]

/** Hint ladders (3 levels each), keyed by lesson id so the store hint system can reuse them. */
export const lessonHints: Record<string, string[]> = {
  circuit: [
    'You need two wires. One starts at BAT+ and the other ends at BAT−.',
    'Wire BAT+ to one lamp terminal. Then wire the other lamp terminal back to BAT−.',
    'Try BAT+ → LAMP A and LAMP B → BAT−. Then press TEST.',
  ],
  conductors: ['Think: does metal touch metal? Then it conducts.', 'Wood, plastic and rubber insulate. Metals and salt water conduct.', 'If a question says one end is loose, nothing flows.'],
  led: [
    'Chain: battery + → resistor → LED A, then LED K → battery −.',
    'The LED has a direction. Current enters at A and leaves at K.',
    'Wires: BAT+ → R_1, R_2 → LED_A, LED_K → BAT−.',
  ],
  meter: [
    'Switch POWER on, choose DC VOLTAGE, then pick red and black points. Start with P and N.',
    'Resistor: measure across it (A and M). LED: measure across it (M and K).',
    'For the continuity goal, switch power OFF, choose CONTINUITY, then test P and A.',
  ],
  pins: ['Hover the board and read the labels. The 5V and GND pins sit together on the power side.', 'D means digital, A means analog. Our LED is on D8 and our button on D2.', 'Click 5V, GND, D8 and D2 in order.'],
  blink: [
    'The LED is wired to D8. Both blanks that take a pin number must say 8.',
    'To push voltage out, the pin must be set to OUTPUT, and the state must be HIGH.',
    'Pick 8, OUTPUT, 8, HIGH, then press Upload.',
  ],
  bugs: ['Press TEST first and read what the symptom is.', 'Trace the loop: + → resistor → LED A, LED K → −. Which arrow is wrong?', 'Use the ✕ next to a wire to remove the bad one, then add the right one and TEST.'],
  button: [
    'Try both modes and press the button. Watch what digitalRead(2) says.',
    'INPUT floats when released. INPUT_PULLUP stays HIGH.',
    'Do all three: INPUT released, INPUT_PULLUP released, INPUT_PULLUP pressed.',
  ],
}
