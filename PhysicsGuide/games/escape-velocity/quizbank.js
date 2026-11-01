/* ESCAPE VELOCITY quiz bank: 5 questions per lesson. Gossip voice, no em dashes. */
const GAME_QUIZ = (() => {
  const Q = (q, o, a, w) => ({ q, o, a, w })
  return {
    drive: [
      Q('Acceleration is...', ['How fast velocity changes', 'How far you went', 'Your speed at one moment'], 0, 'Measured in m/s2.'),
      Q('With no net push, an object...', ['Keeps the same motion', 'Slows down by itself', 'Speeds up'], 0, 'Inertia, Newton\'s first law.'),
      Q('Velocity is...', ['Speed plus a direction', 'Speed only', 'Distance only'], 0, 'So it can be negative.'),
      Q('A car speeds from 0 to 20 m/s in 4 seconds. Its acceleration is...', ['5 m/s2', '80 m/s2', '20 m/s2'], 0, '20 divided by 4.'),
      Q('A car going at constant speed has acceleration...', ['Zero', 'Equal to its speed', 'Negative'], 0, 'No change in velocity means zero acceleration.'),
    ],
    fall: [
      Q('Near Earth, gravity accelerates things at about...', ['9.8 m/s2', '98 m/s2', '1 m/s2'], 0, 'Every second, falling speed grows by about 9.8 m/s.'),
      Q('In a vacuum, a ball and a feather...', ['Land together', 'The ball lands first', 'The feather lands first'], 0, 'No air, no difference.'),
      Q('Why does a feather fall slowly on Earth?', ['Air resistance', 'It is not affected by gravity', 'It is lighter than air'], 0, 'Air pushes back.'),
      Q('A dropped object has fallen for 2 seconds. Roughly how fast is it going?', ['About 20 m/s', 'About 2 m/s', 'About 98 m/s'], 0, '9.8 times 2 is about 20.'),
      Q('Does a heavier ball fall faster in a vacuum?', ['No, same acceleration', 'Yes', 'Only on the Moon'], 0, 'Mass cancels out.'),
    ],
    cannon: [
      Q('A projectile moves sideways at constant speed while...', ['Falling with gravity at the same time', 'Stopping', 'Speeding up sideways'], 0, 'Two independent motions.'),
      Q('At the same speed, which angle gives the longest range?', ['45 degrees', '90 degrees', '10 degrees'], 0, 'Ignoring air.'),
      Q('Shooting straight up gives...', ['A tall flight but no range', 'The longest range', 'No height'], 0, 'All vertical, no sideways.'),
      Q('At the top of its arc, a cannonball\'s vertical speed is...', ['Zero for an instant', 'Maximum', 'Negative forever'], 0, 'It turns from rising to falling.'),
      Q('A flatter shot (low angle) compared with 45 degrees goes...', ['Shorter', 'Longer', 'Exactly the same'], 0, 'Less time in the air.'),
    ],
    push: [
      Q('Newton\'s second law says...', ['Acceleration = force / mass', 'Force = speed', 'Mass = force x time'], 0, 'F = ma rearranged.'),
      Q('Double the force on the same mass. Acceleration...', ['Doubles', 'Halves', 'Stays the same'], 0, 'Directly proportional.'),
      Q('Double the mass with the same force. Acceleration...', ['Halves', 'Doubles', 'Stays the same'], 0, 'Heavier means harder to move.'),
      Q('A 10 N push on a 2 kg crate with no friction gives...', ['5 m/s2', '20 m/s2', '12 m/s2'], 0, '10 divided by 2.'),
      Q('Friction...', ['Subtracts from the push', 'Adds to the push', 'Does nothing'], 0, 'Net force is what counts.'),
    ],
    skate: [
      Q('Forces come in...', ['Equal and opposite pairs', 'Single arrows', 'Pairs that always cancel on one object'], 0, 'Newton\'s third law, on two different objects.'),
      Q('Two skaters push apart. The lighter one ends up...', ['Moving faster', 'Moving slower', 'Not moving'], 0, 'Same force, less mass, more acceleration.'),
      Q('Total momentum of the two skaters stays...', ['The same', 'Bigger', 'Zero always'], 0, 'Conserved.'),
      Q('A rocket moves forward by...', ['Pushing exhaust backward', 'Pushing on the air', 'Magnetism'], 0, 'Action and reaction, it works in space too.'),
      Q('When you push a wall, the wall...', ['Pushes back on you equally', 'Does nothing', 'Pushes harder'], 0, 'Equal and opposite.'),
    ],
    orbit: [
      Q('An orbit is...', ['Falling around a planet and missing it', 'Floating without gravity', 'A circle drawn by a rocket engine'], 0, 'Fast sideways speed keeps missing the ground.'),
      Q('Circular orbit speed near Earth is about...', ['7.7 km/s', '1 km/s', '50 km/s'], 0, 'About 28,000 km/h.'),
      Q('Above about what speed can you escape Earth?', ['11 km/s', '3 km/s', '25 km/s'], 0, 'Escape velocity.'),
      Q('Astronauts float on the ISS because...', ['They are in constant free fall', 'There is no gravity', 'The station is far away'], 0, 'Gravity is still about 90 percent as strong.'),
      Q('If you go slower than orbit speed, you...', ['Fall back to the ground', 'Escape', 'Orbit anyway'], 0, 'Not enough sideways speed.'),
    ],
    swing: [
      Q('At the top of a swing, energy is mostly...', ['Potential', 'Kinetic', 'Heat'], 0, 'Height stores it.'),
      Q('At the bottom of the swing, energy is mostly...', ['Kinetic', 'Potential', 'Gone'], 0, 'Fastest point.'),
      Q('Friction turns motion energy into...', ['Heat', 'Nothing, it is deleted', 'Gravity'], 0, 'Energy is never deleted.'),
      Q('Start the pendulum higher. At the bottom it moves...', ['Faster', 'Slower', 'The same'], 0, 'More height, more energy.'),
      Q('Total energy of an ideal swing...', ['Stays constant', 'Increases', 'Decreases to zero at once'], 0, 'Potential and kinetic just trade.'),
    ],
    crash: [
      Q('Momentum equals...', ['Mass times velocity', 'Mass plus velocity', 'Force times time only'], 0, 'p = mv.'),
      Q('In a collision, total momentum...', ['Stays the same before and after', 'Doubles', 'Disappears'], 0, 'Conserved if no outside forces.'),
      Q('A sticky collision means the objects...', ['Move together afterward', 'Bounce apart', 'Stop'], 0, 'They share momentum.'),
      Q('A 2 kg cart at 3 m/s has momentum...', ['6 kg m/s', '5 kg m/s', '1.5 kg m/s'], 0, '2 times 3.'),
      Q('A bouncy collision between equal masses can...', ['Swap their velocities', 'Destroy momentum', 'Make them stop'], 0, 'Think Newton\'s cradle.'),
    ],
    waves: [
      Q('Frequency (Hz) is...', ['Wiggles per second', 'Wave height', 'Wave speed'], 0, '1 Hz is one wiggle per second.'),
      Q('Amplitude is...', ['How tall the wave is', 'How often it wiggles', 'Its color'], 0, 'Height of the wave.'),
      Q('Two waves meeting add together. This is called...', ['Superposition', 'Reflection', 'Resonance'], 0, 'They overlap and sum.'),
      Q('A mirror-image wave added to another gives...', ['Cancellation (destructive interference)', 'A bigger wave', 'A faster wave'], 0, 'Noise-canceling headphones use this.'),
      Q('A higher frequency means...', ['More wiggles per second', 'Taller waves', 'Slower waves'], 0, 'A higher pitch for sound.'),
    ],
    filter: [
      Q('A messy signal is...', ['A sum of waves at different frequencies', 'One single wave', 'Random only'], 0, 'Fourier\'s big idea.'),
      Q('A low-pass filter...', ['Blocks frequencies above its cutoff', 'Blocks low frequencies', 'Blocks everything'], 0, 'Lets the slow stuff pass.'),
      Q('Set the cutoff too low and you...', ['Lose part of the signal you wanted', 'Keep all the noise', 'Gain gain'], 0, 'A tradeoff.'),
      Q('Why filter an EEG?', ['To remove fast noise and keep the brain rhythms', 'To make it louder', 'To change the patient'], 0, 'Muscle and mains noise sit at high frequencies.'),
      Q('Power line hum at 50 or 60 Hz is...', ['A common noise source in recordings', 'A brain wave', 'Always harmless'], 0, 'Often removed with a notch filter.'),
    ],
  }
})()
