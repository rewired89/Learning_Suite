/* Games for PhysicsGuide. Add a game here and it shows up on games.html. */
const GAMES = [
  {
    id: 'escape-velocity',
    title: 'ESCAPE VELOCITY',
    tag: 'Physics lab adventure',
    icon: '🚀',
    blurb: 'Learn the basics of physics by playing. You are the new intern at a physics lab, and the goal is to launch a satellite into orbit. Ten short missions from driving a car to cleaning a brain signal, narrated by a talkative apple. Every mistake gets explained.',
    href: 'games/escape-velocity/index.html',
    saveKey: 'escape-velocity-save-v1',
    controls: 'Mouse only. Press H any time for "what do I do now?". Esc closes pop-ups. A Words button explains the jargon.',
    missions: [
      { id: 'drive', no: 1, title: 'Drive the car', goal: 'Speed, velocity and acceleration.', concepts: ['speed-velocity-acceleration', 'vectors-scalars', 'motion-graphs'] },
      { id: 'fall', no: 2, title: 'Drop a ball and a feather', goal: 'Free fall, gravity and air resistance.', concepts: ['free-fall', 'constant-acceleration', 'gravity-orbits'] },
      { id: 'cannon', no: 3, title: 'Fire the cannon', goal: 'Projectiles, angle and range.', concepts: ['projectile-motion', 'free-fall', 'vectors-scalars'] },
      { id: 'push', no: 4, title: 'Push the block', goal: 'Force, mass and acceleration (F = m x a).', concepts: ['newton-second', 'newton-first', 'friction'] },
      { id: 'skate', no: 5, title: 'Push off on the ice', goal: 'Newton\'s third law and momentum.', concepts: ['newton-third', 'conservation-momentum', 'momentum'] },
      { id: 'orbit', no: 6, title: 'Launch a satellite', goal: 'Orbits and escape velocity.', concepts: ['gravity-orbits', 'centripetal-force', 'newton-second'] },
      { id: 'swing', no: 7, title: 'Swing the pendulum', goal: 'Kinetic, potential energy and heat.', concepts: ['conservation-energy', 'kinetic-energy', 'potential-energy', 'efficiency-heat'] },
      { id: 'crash', no: 8, title: 'Crash the carts', goal: 'Momentum and collisions.', concepts: ['conservation-momentum', 'elastic-inelastic', 'momentum-impulse'] },
      { id: 'waves', no: 9, title: 'Play with waves', goal: 'Frequency, amplitude and interference.', concepts: ['wave-properties', 'superposition-interference', 'what-is-wave'] },
      { id: 'filter', no: 10, title: 'Clean a brain signal', goal: 'Frequencies and low-pass filtering of an EEG.', concepts: ['eeg-lowpass-physics', 'fourier-physics', 'frequency-ladder'] },
    ],
  },
]
