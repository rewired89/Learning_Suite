/* Games for CircuitGuide. Add a game here and it shows up on games.html. */
const GAMES = [
  {
    id: 'dead-signal',
    title: 'DEAD SIGNAL',
    tag: 'Engineering escape adventure',
    icon: '📡',
    blurb: 'You wake up in a room that remembers you. To escape, you have to learn circuits the fun way: build loops, measure with a multimeter, find out what a pin is, and write your first code. Every mistake gets explained, nothing can break.',
    href: 'games/dead-signal/index.html',
    saveKey: 'dead-signal-save-v1',
    controls: 'WASD move, E interact, J journal, G field guide, Esc pause, M mute',
    missions: [
      { no: 1, title: 'Meet the loop', goal: 'Light a lamp with one closed loop.', concepts: ['voltage-current-charge', 'series-parallel', 'ground-reference'] },
      { no: 2, title: 'Wires and what must touch what', goal: 'Conductors, insulators and real connections.', concepts: ['voltage-current-charge'] },
      { no: 3, title: 'Protect the LED', goal: 'Resistor plus LED, the right way round.', concepts: ['resistors', 'diodes-leds', 'series-parallel'] },
      { no: 4, title: 'Measure like a pro', goal: 'Voltage across parts and continuity with a multimeter.', concepts: ['testing-measurement', 'voltage-current-charge'] },
      { no: 5, title: 'Meet the pins', goal: 'What a pin is, and which one does what.', concepts: ['what-is-mcu', 'gpio', 'ref-values-pinouts'] },
      { no: 6, title: 'Your first code: blink', goal: 'pinMode, digitalWrite and delay.', concepts: ['gpio'] },
      { no: 7, title: 'Read a button', goal: 'digitalRead, floating pins and INPUT_PULLUP.', concepts: ['debounce-pullups', 'gpio'] },
      { no: 8, title: 'Bug hunt', goal: 'Find and fix the fault in four sabotaged circuits.', concepts: ['resistors', 'diodes-leds', 'series-parallel', 'testing-measurement'] },
    ],
    story: [
      { title: 'Fix the dead terminal', goal: 'Find the broken cable with a multimeter, then repair it.', concepts: ['testing-measurement'] },
      { title: 'Build the door controller', goal: 'Wire LED + button on a board, then program it.', concepts: ['gpio', 'debounce-pullups', 'diodes-leds'] },
    ],
  },
]
