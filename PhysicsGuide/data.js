/* PhysicsGuide content. Style rule: best-gossip-in-town. Do not change the teaching voice. */
const COURSE = {
  name: 'Physics',
  key: 'physicsguide_learned',
  ytSuffix: 'physics explained',
  insightLabel: 'The juicy part (key insight)',
  searchHint: 'Search: torque, entropy, Doppler, Snell, quantum…',
  heroTitle: 'Physics<span>Guide</span>',
  heroText: 'Motion, energy, waves, fields, light and quantum, told like the best gossip in town. Start with a falling apple, finish with a particle that is in two places at once (allegedly). Includes a whole section on how physics explains brainwaves and BCIs.',
  footer: 'Educational only. Constants are rounded for learning. Check a reference table before using a value in real engineering.'
};

const TAGS = {
  basics:  { label: 'Basics',        color: '#8bd3ff' },
  mech:    { label: 'Mechanics',     color: '#3b82f6' },
  energy:  { label: 'Energy',        color: '#ffb454' },
  wave:    { label: 'Waves',         color: '#22d3ee' },
  bci:     { label: 'BCI',           color: '#2ee6a6' },
  em:      { label: 'E and M',       color: '#c58bff' },
  light:   { label: 'Light',         color: '#ffe066' },
  thermo:  { label: 'Thermo',        color: '#ff7a5c' },
  modern:  { label: 'Modern',        color: '#7c9cff' },
  quantum: { label: 'Quantum',       color: '#ff6fb1' },
  ref:     { label: 'Cheat sheet',   color: '#9fb0cc' }
};

const SECTIONS = [
{
  id: 'basics', icon: '🔭', title: 'The Basics',
  subtitle: 'The ground rules: what physics is, how we measure, and why units can sink a spaceship.',
  concepts: [
    {
      id: 'what-is-physics', title: 'What Physics Actually Is', tags: ['basics'],
      chain: ["Notice something odd", "Guess a rule", "Predict a number", "Test it hard", "Keep it or bin it"],
      blurb: 'Okay, so physics is just the universe\'s biggest gossip hunt: you guess how it behaves, then spend your whole life trying to catch your own guess lying.',
      detail: `Okay, so here is the tea: physics is not a pile of formulas. It is a <strong>habit</strong>, and it goes like this:
1. <strong>Observe</strong>: an apple falls, a planet loops. You notice something weird going on.
2. <strong>Model</strong>: you write a rule that matches the weirdness (often as an equation).
3. <strong>Predict</strong>: you use the rule to call your shot in a brand new case, with an actual number. No hedging.
4. <strong>Test</strong>: you measure. You try your hardest to break your own rule.
5. <strong>Revise</strong>: if it fails, the rule is wrong, not the universe. The universe never apologizes.

A good theory is <strong>falsifiable</strong>, which is a fancy way of saying there is an experiment that could prove it wrong. If nothing could ever embarrass your theory, it is not science, it is a vibe. Plot twist: even the legends got caught. Newton's gravity predicted planet paths perfectly for 200 years, until Mercury's orbit drifted a teeny bit (43 arcseconds per century) and the whole thing needed Einstein to come rescue it.

Physics also lives in big neighborhoods:
• <strong>Classical</strong>: motion, forces, waves, heat, electricity, light. The everyday stuff.
• <strong>Modern</strong>: relativity (very fast or very heavy) and quantum (very small). The weird stuff.

And every model has a <strong>range of validity</strong>, aka the zone where it behaves. Newton is perfect for cars and totally useless near light speed. Knowing exactly where a rule stops working is half of being good at this.`,
      memory: 'Physics is detective work. A theory is a suspect. An experiment is the interrogation room. Survive enough rounds of grilling and you finally get promoted to "law".',
      examTip: 'Plot twist: a model is never "true", it just "works within a range". Always ask the gossip question: when does this rule stop working?',
      facts: ["Observe, model, predict, test, revise", "Falsifiable = can be proven wrong", "Mercury's orbit needed relativity", "Classical vs modern", "Every model has a limit"]
    },
    {
      id: 'units-si', title: 'Units and the SI System', tags: ['basics'],
      chain: ["Numbers need units", "SI = shared language", "7 base units", "Everything else is derived", "Mix them up and rockets die"],
      blurb: 'A number without a unit is gossip with no source. Units are the receipts, and the universe always asks for receipts.',
      detail: `Okay, so first, everybody on Earth agreed on one shared language for measuring things. It is called the <strong>SI system</strong>, and it has a main cast of three you will use constantly:
• <strong>Meter (m)</strong>: length.
• <strong>Kilogram (kg)</strong>: mass.
• <strong>Second (s)</strong>: time.
The supporting cast: the ampere (A, current), kelvin (K, temperature), mole (mol, amount of stuff) and candela (cd, brightness). They show up less, but they still get credits.

Everything else is a <strong>derived unit</strong>, meaning it is just the main cast wearing a costume:
• Force: <strong>newton</strong> = 1 kg x m/s^2.
• Energy: <strong>joule</strong> = 1 N x m = 1 kg x m^2/s^2.
• Power: <strong>watt</strong> = 1 J/s.
• Pressure: <strong>pascal</strong> = 1 N/m^2.
• Frequency: <strong>hertz</strong> = 1/s.

Prefixes are the shorthand for big and tiny: kilo (k) = 10^3, mega (M) = 10^6, giga (G) = 10^9, milli (m) = 10^-3, micro (u) = 10^-6, nano (n) = 10^-9, pico (p) = 10^-12.

Now the juiciest scandal in unit history. In 1999 NASA's <strong>Mars Climate Orbiter</strong> was lost because one team sent thrust data in pound-force seconds while another team expected newton-seconds. Nobody said "wait, which units?" A mission worth well over 100 million dollars, killed by a unit mismatch. Brutal.`,
      memory: 'MKS = Meter, Kilogram, Second. Whatever you calculate, convert to MKS first and the formulas stop throwing tantrums.',
      examTip: 'Always convert to base units BEFORE plugging in. 72 km/h is 20 m/s, not 72. (Divide km/h by 3.6. Yes, every time. No, it will not forgive you.)',
      facts: ["Base: m, kg, s, A, K, mol, cd", "1 N = 1 kg m/s^2", "1 J = 1 N m", "1 W = 1 J/s", "km/h divided by 3.6 = m/s", "Mars Climate Orbiter lost in 1999"]
    },
    {
      id: 'sci-notation-sig-figs', title: 'Scientific Notation and Sig Figs', tags: ['basics'],
      chain: ["Numbers get huge or tiny", "Write a x 10^n", "Count the real digits", "Do not fake precision", "Round at the end"],
      blurb: 'The speed of light has nine digits and zero chill. Writing it as 3 x 10^8 saves your fingers and your sanity.',
      detail: `Okay, so physics numbers are dramatic. Either gigantic or microscopic, never normal. <strong>Scientific notation</strong> is the fix: a number between 1 and 10 times a power of ten.
• Speed of light: 300,000,000 m/s = <strong>3 x 10^8</strong> m/s.
• Electron charge: 0.00000000000000000016 C = <strong>1.6 x 10^-19</strong> C. Count those zeros once and you will never want to again.

Multiply: add the exponents. (2 x 10^3)(3 x 10^4) = 6 x 10^7.
Divide: subtract them. (6 x 10^7) / (2 x 10^3) = 3 x 10^4.

Now the honesty part. <strong>Significant figures</strong> (sig figs) are the digits you actually trust, the ones you would swear to.
• 3.20 m has 3 sig figs. 3.2 m has 2. That trailing zero is a flex, it says "I measured this well".
• Your answer cannot be more precise than your worst measurement. A chain is only as strong as its weakest gossip.
• Multiply or divide: keep the fewest sig figs from the inputs.
• Add or subtract: keep the fewest decimal places.

The golden rule of the tea: <strong>do not round in the middle</strong>. Carry extra digits through the whole calculation and round once at the end, or your little errors snowball into a big lie.

Also build a quick sanity habit called <strong>order of magnitude</strong>, a gut check on roughly how big the answer should be. If a person's walking speed comes out as 500 m/s, something broke.`,
      memory: 'Sig figs are how many digits you can swear to in court. Every digit after that is just gossip.',
      examTip: 'Your calculator happily spits out 12 digits. Your ruler did not earn them. Report only what your measurements justify.',
      facts: ["Speed of light about 3 x 10^8 m/s", "Electron charge about 1.6 x 10^-19 C", "Multiply: add exponents", "Divide: subtract exponents", "Keep fewest sig figs", "Round at the end"]
    },
    {
      id: 'dimensional-analysis', title: 'Dimensional Analysis', tags: ['basics'],
      chain: ["Every quantity has dimensions", "Both sides must match", "Units are a free error check", "Derive the form of a formula", "Catch mistakes before the exam"],
      blurb: 'The cheapest lie detector in physics: if the units on both sides of an equation do not match, that equation is lying to your face.',
      detail: `Okay, so every physical quantity has <strong>dimensions</strong>, its basic flavor: length [L], mass [M], time [T]. And here is the rule: you can only add or equate things with the <strong>same</strong> dimensions. You cannot add apples to Tuesdays.

Check a formula. Is d = v t + (1/2) a t^2 sensible?
• v t = (m/s)(s) = m. OK.
• a t^2 = (m/s^2)(s^2) = m. OK.
Everything is meters, so the formula passes the lie detector.

Now catch a liar. Someone claims KE = m v. Units: kg x m/s. But energy is kg x m^2/s^2. Mismatch, so busted (the real one is (1/2) m v^2).

Here is the wild part, you can even guess formulas. How long does a pendulum of length L take to swing? Only L [m], g [m/s^2] and m [kg] are at the party. To end up in seconds, T must be proportional to sqrt(L/g). Mass cannot appear, it gets no invite. (Real answer: T = 2 pi sqrt(L/g). The 2 pi needs actual physics, but the shape came free.)

Unit conversion trick: multiply by fractions that equal 1, so you change the costume but not the person.
• 90 km/h x (1000 m / 1 km) x (1 h / 3600 s) = <strong>25 m/s</strong>.

Warning, the detector has a blind spot: it cannot catch missing plain numbers like 1/2 or 2 pi.`,
      memory: 'Units are a lie detector. If the units on the left do not match the units on the right, somebody is lying, and it is not the units.',
      examTip: 'Run a units check on every answer. It is the fastest way to find a slip, and it takes ten seconds. Free gossip, zero cost.',
      facts: ["Dimensions: L, M, T", "Only add like units", "KE = (1/2) m v^2 passes the check", "Pendulum T goes as sqrt(L/g)", "Convert with fractions equal to 1", "Cannot catch missing constants"]
    },
    {
      id: 'vectors-scalars', title: 'Vectors and Scalars', tags: ['basics', 'mech'],
      chain: ["Scalar = just a size", "Vector = size and direction", "Break into x and y", "Add the components", "Rebuild with Pythagoras"],
      blurb: 'Some quantities need a direction to mean anything. "Walk 5 km" is gossip. "Walk 5 km north" is actual information.',
      detail: `Okay, so quantities come in two types, and one of them is way more dramatic.
<strong>Scalar</strong>: just a size. Mass, time, speed, energy, temperature. Low drama.
<strong>Vector</strong>: size AND direction. Displacement, velocity, acceleration, force, momentum. High drama, always pointing somewhere.

Plot twist: adding vectors is NOT adding the numbers.
• Walk 3 m east then 4 m north. Distance walked = 7 m. But you ended up <strong>5 m</strong> from the start (the famous 3-4-5 triangle, Pythagoras: sqrt(3^2 + 4^2) = 5). Your legs lied, the map did not.

The recipe (always works, never fails):
1. Split each vector into <strong>components</strong> (its x shadow and y shadow): Vx = V cos(theta), Vy = V sin(theta).
2. Add all the x parts. Add all the y parts.
3. Magnitude = sqrt(Rx^2 + Ry^2). Direction = arctan(Ry / Rx).

Example: a 10 N force at 30 degrees above the x-axis has components Fx = 10 cos 30 = <strong>8.66 N</strong> and Fy = 10 sin 30 = <strong>5.0 N</strong>.

Opposite directions subtract: two people pulling a rope with 100 N each in opposite directions give net force 0. Nobody moves. Total tug of war stalemate.

Speed is the size of velocity, with the direction gossip removed. Run a lap of a track and your average speed is positive, but your average velocity is <strong>zero</strong>, since you finished exactly where you started. All that effort and you went nowhere.`,
      memory: 'A vector is a GPS instruction ("5 km north"). A scalar is a number on a sign ("speed limit 50"). One tells you where to go, the other just yells a number.',
      examTip: 'Always split into x and y components first. Vector problems almost never go wrong that way. Shadows never lie.',
      facts: ["Scalar: size only", "Vector: size and direction", "Vx = V cos(theta)", "Vy = V sin(theta)", "Magnitude = sqrt(x^2 + y^2)", "3-4-5 triangle"]
    },
    {
      id: 'measurement-uncertainty', title: 'Accuracy, Precision and Uncertainty', tags: ['basics'],
      chain: ["Every measurement is a bit off", "Accuracy = close to true", "Precision = repeatable", "Quote a number plus uncertainty", "Percent error compares"],
      blurb: 'You never measure the exact truth. The honest scientists are the ones who tell you how wrong they probably are.',
      detail: `Okay, so two words everybody mixes up. Time to separate them.
<strong>Accuracy</strong>: how close you are to the true value.
<strong>Precision</strong>: how tightly your repeated readings cluster together.

Darts make it easy. All darts bunched in the corner of the board = precise but not accurate (consistent, but consistently wrong, sad). Spread evenly around the bullseye = accurate on average but not precise (right by luck, honestly).

Report a result as <strong>value +/- uncertainty</strong>: 9.8 +/- 0.2 m/s^2. That is you admitting how wrong you might be, which is weirdly the most trustworthy thing you can do.

Errors come in two flavors:
• <strong>Random</strong>: jitter from reading a scale or timing with a stopwatch. It averages out with more readings.
• <strong>Systematic</strong>: a consistent bias (a scale that always reads 2 g high). More readings do NOT fix it. The liar keeps lying. You have to calibrate.

Percent error = |measured - true| / true x 100.
• Measured g = 9.6, true = 9.81: error = 0.21 / 9.81 x 100 = <strong>2.1%</strong>.

Averaging N independent readings shrinks random error by about 1 / sqrt(N). Take 100 readings and the random noise drops 10 times. (Hello, EEG averaging, same trick.)

Rule of thumb: the uncertainty should have 1 or 2 sig figs, and the result should end at the same decimal place.`,
      memory: 'Accuracy = hit the bullseye. Precision = hit the same spot every single time. The dream is both. The reality is a dart stuck in the wall.',
      examTip: 'Systematic errors are the sneaky ones. A hundred readings from a broken ruler just give you a very confident wrong answer.',
      facts: ["Accuracy vs precision", "Random vs systematic error", "Percent error = |m - t| / t x 100", "Averaging N cuts noise by sqrt(N)", "Quote value +/- uncertainty"]
    }
  ]
},
{
  id: 'kinematics', icon: '🏃', title: 'Kinematics',
  subtitle: 'Describing motion without asking why. Position, speed, acceleration, and things in the air.',
  concepts: [
    {
      id: 'speed-velocity-acceleration', title: 'Speed, Velocity, Acceleration', tags: ['mech'],
      chain: ["Position changes over time", "Rate of change = velocity", "Rate of change of velocity = acceleration", "Units: m, m/s, m/s^2", "Sign shows direction"],
      blurb: 'Three words people mix up constantly. Where you are, how fast that changes, and how fast THAT changes. It is gossip about gossip about gossip.',
      detail: `Okay, so here is the family tree. Each one is the "rate of change" of the one before it:
• <strong>Position (x)</strong>: where you are.
• <strong>Velocity (v)</strong>: how fast position changes, with direction. v = change in x / change in t.
• <strong>Acceleration (a)</strong>: how fast velocity changes. a = change in v / change in t.

A car from 0 to 100 km/h in 3.0 s:
• 100 km/h = 27.8 m/s. a = 27.8 / 3.0 = <strong>9.3 m/s^2</strong>. That is about 0.95 g. Your stomach files a complaint.

Important tea: acceleration is <strong>any</strong> change in velocity. Any.
• Speeding up: acceleration.
• Slowing down (braking): acceleration too, just pointing backwards.
• Turning at constant speed: acceleration as well, since the direction changes. Yes, the speedometer sits still while you accelerate. Scandalous.

Average vs instantaneous: your 100 km trip in 2 hours averages 50 km/h, but your speedometer showed a whole lot of other numbers along the way. The average hides the drama.

Gossip trap: "zero velocity" does not mean "zero acceleration". A ball thrown straight up has zero velocity at the very top, but gravity is still pulling it with 9.8 m/s^2 downwards. That is exactly why it turns around. It is not stuck, it is just changing its mind.`,
      memory: 'Position is where you are. Velocity is your speedometer with a compass. Acceleration is the gas pedal, the brake and the steering wheel all in one, and it is the drama queen of the trio.',
      examTip: 'At the top of a throw, v = 0 but a = g (still 9.8 m/s^2 down). Velocity and acceleration are independent ideas, they do not gossip with each other.',
      facts: ["v = change in x / change in t", "a = change in v / change in t", "100 km/h = 27.8 m/s", "Braking is acceleration", "Turning is acceleration", "At the top of a throw, a is still g"]
    },
    {
      id: 'constant-acceleration', title: 'The Constant-Acceleration Equations', tags: ['mech'],
      chain: ["Acceleration stays steady", "v = v0 + a t", "x = x0 + v0 t + (1/2) a t^2", "v^2 = v0^2 + 2 a dx", "Pick the one missing the unknown"],
      blurb: 'Three equations solve most motion problems. The whole trick is picking the one that does not mention the thing you do not care about.',
      detail: `Okay, so when acceleration stays constant (no mood swings), you get three golden equations:
1. <strong>v = v0 + a t</strong> (no displacement in it)
2. <strong>x = x0 + v0 t + (1/2) a t^2</strong> (no final speed in it)
3. <strong>v^2 = v0^2 + 2 a (x - x0)</strong> (no time in it)

How to pick: list what you know, mark what you want, then choose the equation that is missing the unknown you do not need. Basically, ghost the variable that is not invited.

Example: a car moving at 30 m/s brakes at 6 m/s^2 until stopping. How far?
• Known: v0 = 30, v = 0, a = -6. Want: distance. No time given, so use #3.
• 0 = 900 + 2(-6)d, so d = 900 / 12 = <strong>75 m</strong>.

Now look at that squared speed, because here is the scary part. Double your speed to 60 m/s and stopping distance becomes 300 m, which is <strong>4 times</strong> longer, not 2. That is why speeding kills.

And it gets worse. Add reaction time: at 30 m/s with a 1 s delay you travel 30 m before the brakes even bite, so the total is 105 m. You are already losing before you start.

Big disclaimer: these only work for constant acceleration. If acceleration changes (like a car with the gas pedal wobbling), you need calculus or numbers.`,
      memory: 'The SUVAT crew: s (displacement), u (initial v), v (final v), a, t. Five variables, three equations, always know three and find one.',
      examTip: 'Stopping distance goes with speed SQUARED. Double the speed, 4x the distance. Remember this next time you drive and feel brave.',
      tryTip: 'Time a ball dropped from a known height with your phone camera at 120 fps, count frames, and check d = (1/2) g t^2 with g = 9.8. Catch physics red-handed.',
      facts: ["v = v0 + a t", "x = x0 + v0 t + (1/2) a t^2", "v^2 = v0^2 + 2 a dx", "30 m/s, a = -6: stops in 75 m", "Double speed = 4x distance", "Only for constant a"]
    },
    {
      id: 'free-fall', title: 'Free Fall', tags: ['mech'],
      chain: ["Drop something", "Gravity gives g = 9.81 m/s^2", "Speed grows 9.81 m/s each second", "Mass does not matter", "Air drag sets terminal speed"],
      blurb: 'Galileo\'s big secret: in a vacuum, a feather and a hammer fall together. The astronauts on the Moon proved it on camera, and the whole world watched.',
      detail: `Okay, so near Earth's surface everything in free fall (meaning only gravity is pulling) accelerates at <strong>g = 9.81 m/s^2</strong> (about 10, if you are rounding and feeling lazy).

After 1 s: 9.8 m/s. After 2 s: 19.6 m/s. After 3 s: 29.4 m/s. Faster by 9.8 m/s every single second.

Drop from a 5 m height:
• t = sqrt(2h / g) = sqrt(10 / 9.81) = <strong>1.01 s</strong>.
• v = g t = <strong>9.9 m/s</strong>, about 36 km/h.

Plot twist: mass does not appear anywhere. A heavy object has more gravity pulling it, but also more inertia (stubbornness) resisting, and they cancel exactly. Galileo is said to have tested this from the Leaning Tower of Pisa. Then in 1971 Apollo 15 astronaut David Scott dropped a hammer and a feather on the Moon. They hit the ground at the same time. Mic drop, literally.

So why do feathers float down slowly on Earth? <strong>Air resistance</strong>, the party crasher. Drag grows with speed. Eventually drag equals weight and the net force is zero. That steady top speed is <strong>terminal velocity</strong>.
• Skydiver belly-down: about 55 m/s (200 km/h).
• Raindrop: about 9 m/s.

Other worlds, other gossip: Moon g = 1.62 m/s^2 (about 1/6 of Earth). Jupiter about 24.8 m/s^2.`,
      memory: 'g is "ten" for rough math, "9.81" for real math. Heavy and light fall together; air is the only thing cheating.',
      examTip: 'Do not say "heavier things fall faster". Air drag does that, not gravity. Remove the air and everybody falls together.',
      facts: ["g = 9.81 m/s^2", "Drop 5 m: 1.01 s, 9.9 m/s", "Mass cancels out", "Skydiver terminal about 55 m/s", "Moon g = 1.62 m/s^2", "Apollo 15 hammer and feather"]
    },
    {
      id: 'projectile-motion', title: 'Projectile Motion', tags: ['mech'],
      chain: ["Split motion into x and y", "x: constant speed", "y: free fall", "They are independent", "Path is a parabola"],
      blurb: 'Two independent movies playing at once: one sideways at a steady pace, one up and down under gravity. They never talk to each other.',
      detail: `Okay, so the key idea: <strong>horizontal and vertical motion do not affect each other</strong>. They are two roommates who never speak.
• Horizontal: no force (ignore drag), so constant speed. x = vx t.
• Vertical: gravity only, so free fall. y = vy0 t - (1/2) g t^2.

The classic demo, and it is juicy: shoot a bullet horizontally and drop another bullet from the same height at the same instant. They hit the ground together. The sideways speed is irrelevant to the falling.

Launch speed v at angle theta above horizontal:
• vx = v cos(theta), vy0 = v sin(theta).
• Time in the air (level ground): T = 2 vy0 / g.
• <strong>Range R = v^2 sin(2 theta) / g</strong>.

Example: 20 m/s at 45 degrees: R = 400 x 1 / 9.81 = <strong>40.8 m</strong>.

Best angle for range is <strong>45 degrees</strong> (sin 90 = 1, the max). And a fun twin fact: angles that add to 90 give the same range. 30 and 60 land in the same place. The 60 degree one is just the show-off, it takes longer and goes higher.

Max height: H = vy0^2 / (2g) = (14.1)^2 / 19.6 = 10.2 m for the shot above.

Reality check: in air, drag shortens everything and the best angle drops to about 35 to 40 degrees for fast balls.`,
      memory: 'Two movies at once: x is a cruise-control road trip, y is a ball thrown up in a lift. Run them together and you get an arc.',
      examTip: 'Time is the only thing shared by the x and y stories. Find time from one, use it in the other. It is the mutual friend that connects the gossip.',
      tryTip: 'Use a hose or a water bottle squirt at 30, 45 and 60 degrees. Mark where each lands. 30 and 60 should land close together, twins separated at birth.',
      facts: ["x: constant speed", "y: free fall", "R = v^2 sin(2 theta) / g", "45 degrees gives max range", "30 and 60 give equal range", "20 m/s at 45 degrees: 40.8 m"]
    },
    {
      id: 'motion-graphs', title: 'Reading Motion Graphs', tags: ['mech'],
      chain: ["Plot x against t", "Slope = velocity", "Plot v against t", "Slope = acceleration", "Area = displacement"],
      blurb: 'A graph is a movie frozen on paper. The slope spills how fast, the area spills how far. Read it like a group chat.',
      detail: `Okay, so three graphs, three moves, and each one hides secrets in its shape:

<strong>Position vs time (x-t)</strong>
• Flat line: standing still. Doing nothing, judging everyone.
• Straight slanted line: constant velocity. The <strong>slope is the velocity</strong>.
• Curved up: speeding up.

<strong>Velocity vs time (v-t)</strong>
• The <strong>slope is the acceleration</strong>.
• The <strong>area under the curve is the displacement</strong>.

<strong>Acceleration vs time (a-t)</strong>
• Area under the curve = change in velocity.

Worked example: a v-t graph rises in a straight line from 0 to 20 m/s over 10 s, then stays flat for 5 s.
• Acceleration (slope): 20 / 10 = 2 m/s^2.
• Distance in the ramp (triangle): (1/2)(10)(20) = 100 m.
• Distance in the flat part (rectangle): 20 x 5 = 100 m.
• Total = <strong>200 m</strong>.

Common slip, and everyone does it: a v-t graph that goes below zero means moving backwards, not "slowing down". And a downward slope means negative acceleration, which could be braking OR speeding up in the negative direction. Confusing, I know.

Secret weapon: when a formula scares you, sketch the graph first. The picture usually spills the answer.`,
      memory: 'Slope is "how steep", which means rate. Area is "how much piled up", which means total. Slope takes you down a level, area takes you up a level.',
      examTip: 'On a v-t graph, area below the axis counts as negative displacement. Add signs, not just sizes.',
      facts: ["x-t slope = velocity", "v-t slope = acceleration", "v-t area = displacement", "a-t area = change in v", "Flat x-t = at rest", "Below zero on v-t = moving backwards"]
    },
    {
      id: 'relative-motion', title: 'Relative Motion and Frames', tags: ['mech', 'modern'],
      chain: ["Speed depends on the observer", "Pick a reference frame", "Add or subtract velocities", "Inertial frames are equal", "Prelude to relativity"],
      blurb: 'There is no such thing as "the" speed. Only speed relative to something. Passing a truck on the motorway is the gossip proof.',
      detail: `Okay, so a velocity is always secretly asking a question: <strong>reference frame</strong>, aka "relative to what?"

• You drive at 100 km/h, a truck ahead goes 80 km/h. Relative to the truck you approach at <strong>20 km/h</strong>. Overtaking takes forever because the relative speed is tiny.
• Head-on: 100 + 80 = <strong>180 km/h</strong> closing speed. That is why head-on crashes are so much worse.

The rule: v(A relative to C) = v(A relative to B) + v(B relative to C). Chain the "relative to" tags like a friend-of-a-friend.

Walk at 1.5 m/s along the aisle of a train moving at 30 m/s. To a person on the platform you move at 31.5 m/s. (Just for ordinary speeds, hold that thought.)

Rowing across a river: aim straight across at 2 m/s while the current pushes 1.5 m/s sideways. The river has other plans for you. You drift downstream, and your speed over the ground is sqrt(2^2 + 1.5^2) = <strong>2.5 m/s</strong> at an angle.

Inertial frames (frames moving at constant velocity relative to each other) are all equally good. Inside a smoothly moving airplane, a coin falls the same as on the ground. You cannot tell you are moving without peeking outside. Galileo knew this centuries ago.

The tease: this "just add the speeds" rule breaks at extreme speeds. Light does not obey it, light just laughs. Einstein fixed it, in the Modern Physics section. Stay tuned.`,
      memory: 'Every speed has a "relative to" tag attached. If you cannot say what it is relative to, you have not finished the sentence.',
      examTip: 'Draw the frames. Write "A rel B" next to every velocity before adding anything. Most sign errors disappear.',
      facts: ["Velocity needs a reference frame", "Overtaking: subtract speeds", "Head-on: add speeds", "Inertial frames are equivalent", "Rule: vAC = vAB + vBC", "Breaks near light speed"]
    }
  ]
},
{
  id: 'dynamics', icon: '🎯', title: 'Dynamics',
  subtitle: 'Why things move. Newton\'s laws, forces, friction and gravity.',
  concepts: [
    {
      id: 'newton-first', title: 'Newton\'s First Law: Inertia', tags: ['mech'],
      chain: ["Objects are stubborn", "At rest stays at rest", "Moving stays moving", "Unless a net force acts", "Mass measures the stubbornness"],
      blurb: 'Okay, so here is the tea: everything in the universe is stubborn. Your couch, your car, you. Not out of laziness, out of physics. Nobody changes what they are doing unless something forces them to.',
      detail: `Okay, so let's start with the drama queen of physics. <strong>Newton's first law</strong>: an object keeps its state of motion (at rest, or moving in a straight line at constant speed) unless a <strong>net force</strong> acts on it. Translation: nobody changes unless they get pushed.

That stubbornness has a name, <strong>inertia</strong>, and <strong>mass</strong> is just how much of it you have. Big mass, big attitude.

Everyday proof, the receipts:
• The car brakes and your body lurches forward. The car slowed down, but you did not get the memo. You wanted to keep going.
• Yank the tablecloth fast and the dishes stay put. The force on them is too brief to convince them to move.

Plot twist: people believed the wrong story for 2,000 years. Aristotle watched things slow down and concluded that motion needs a constant push. Reasonable, but wrong. The hidden culprit was friction, the sneaky gossip nobody noticed. On ice or in space, things keep gliding for a long time.

Juicy detail: net force zero does <strong>not</strong> mean no forces. A book on a table has gravity pulling down and the table pushing up. They cancel out, so the book stays put. Two forces, total drama, zero result.

Equilibrium = net force zero. That covers both "at rest" and "moving at constant velocity". A plane cruising along is in equilibrium: thrust = drag, lift = weight. Everybody is fighting, nobody is winning.

And the heavy ones? Harder to start and harder to stop. A 40 tonne truck needs a way bigger force than a bike to change speed in the same time. Big mass, big ego.

Next up: Newton's second law, where we finally put a number on how much force it takes to move a stubborn object.`,
      memory: 'Inertia is the couch potato law. Sitting? Keeps sitting. Moving? Keeps moving. Only a push (net force) can talk them out of it.',
      examTip: 'The classic trap: no net force does NOT mean no motion. It means no CHANGE in motion. Constant velocity is perfectly fine with zero net force, so do not fall for it.',
      facts: ["Inertia = resists change in motion", "Mass measures inertia", "Net force zero: constant velocity", "Aristotle was wrong about friction", "Equilibrium = net force zero"]
    },
    {
      id: 'newton-second', title: 'Newton\'s Second Law: F = ma', tags: ['mech'],
      chain: ["Net force pushes", "Mass resists", "Acceleration results", "a = F / m", "Same force, lighter object, bigger a"],
      blurb: 'Okay, so this is THE equation of classical physics. Force is the boss shoving, mass is the employee dragging their feet, and acceleration is how much actually gets done.',
      detail: `Okay, so the first law told us objects are stubborn. The second law tells us <em>how</em> stubborn, with actual numbers. Ready?

<strong>F_net = m x a</strong>

• Force in newtons (N), mass in kg, acceleration in m/s^2 (that is "how much your speed changes each second").
• 1 N = the force that gives 1 kg an acceleration of 1 m/s^2. That is roughly the weight of a small apple. Yes, the newton is basically one apple pushing on your hand.

Rearranged, the gossip version: <strong>a = F / m</strong>. Double the force, double the acceleration. Double the mass, halve the acceleration. The boss pushes harder, things move faster. The employee gets heavier, things move slower.

Example: a 1,000 kg car with a net forward force of 3,000 N: a = 3,000 / 1,000 = <strong>3 m/s^2</strong>. Going from 0 to 27 m/s (about 100 km/h) takes 27 / 3 = 9 s.

The tea: it is all about the NET force, the vector sum of every force in the room. The engine pushes with 3,000 N but drag fights back with 500 N? Net force is 2,500 N, so a = 2.5 m/s^2. The rivals always take their cut.

The problem recipe, no panic:
1. Draw the object alone (a free-body diagram) with every force as an arrow. Think of it as a guest list.
2. Pick axes. Split slanted forces into components.
3. Write F_net = m a along each axis.
4. Solve.

Example: pushing a 20 kg crate with 100 N against 30 N friction: a = (100 - 30) / 20 = <strong>3.5 m/s^2</strong>.

Plot twist: F = ma secretly contains the first law (F = 0 gives a = 0), and it defines what mass even means. One equation, two stories.`,
      memory: 'Net force is the boss, mass is the stubborn employee, acceleration is how fast the employee actually moves. a = F / m.',
      examTip: 'Always use the NET force. Add up all the forces as vectors first. Forgetting friction or drag is the #1 mistake, and examiners know it.',
      tryTip: 'Pull a toy cart with a spring scale at a steady reading, time it over 1 m, and check that a goes up when you add more force and down when you add mass. Watch the boss and the employee in action.',
      facts: ["F_net = m a", "1 N = 1 kg m/s^2", "a = F / m", "Use NET force", "1000 kg, 3000 N: a = 3 m/s^2", "Draw a free-body diagram first"]
    },
    {
      id: 'newton-third', title: 'Newton\'s Third Law: Pairs', tags: ['mech'],
      chain: ["Forces come in pairs", "A pushes B", "B pushes A back, equally", "On different objects", "So they do not cancel"],
      blurb: 'Okay, so you cannot shove anything without it shoving you right back. Same size, opposite direction, and always on the OTHER object. The universe keeps receipts.',
      detail: `Okay, so <strong>Newton's third law</strong>: if A pushes on B with a force F, then B pushes on A with force <strong>-F</strong> (equal size, opposite direction). You never get to push for free. The universe always sends the bill.

Examples, the juicy ones:
• Walking: your foot pushes the ground backwards, the ground pushes you forwards. (Ice makes it fail, which is why you slip and look ridiculous.)
• A rocket pushes gas down, gas pushes the rocket up. It does not need air to push against. That is why rockets work in vacuum. The gas is the rocket's dance partner, not the air.
• You sit on a chair: you push down on it, it pushes up on you.
• A bug hits a windscreen: the force on the bug equals the force on the car. Plot twist: the bug just has far less mass, so a = F / m is huge for the bug. Same shove, very different outcome.

Now the big confusion everyone gossips about: "if forces are equal and opposite, how does anything ever move?" Because the pair acts on <strong>different objects</strong>. They never get to cancel each other. For a body to be in equilibrium you need forces on the SAME body to cancel.

Example: a horse pulls a cart. The cart pulls back on the horse equally. The horse still moves because it also pushes on the ground, and the ground's forward push on the horse beats the cart's backwards pull. The ground is the secret MVP.

Spotting pairs: the pair always uses the same wording flipped. "Earth pulls the Moon" and "Moon pulls the Earth". Same type of force, same size, two different victims.`,
      memory: 'Third law = no free pushes. "Action" and "reaction" are a team on different boards, not a tug of war on one board.',
      examTip: 'A third-law pair always acts on two different bodies. If both forces are on the same body, they are NOT a pair, no matter how tempting it looks.',
      facts: ["F(A on B) = -F(B on A)", "Pairs act on different objects", "Rockets work in vacuum", "Walking uses friction", "Same type of force in a pair", "Pairs never cancel each other"]
    },
    {
      id: 'weight-normal', title: 'Weight, Mass and the Normal Force', tags: ['mech'],
      chain: ["Mass = how much stuff", "Weight = gravity's pull", "W = m g", "Surface pushes back: normal force", "Scale reads the normal force"],
      blurb: 'Okay, so you do not weigh what you think you weigh. Mass is stuff, weight is a force, and plot twist, your bathroom scale is actually measuring something else entirely.',
      detail: `Okay, so first the two things everyone mixes up.

<strong>Mass</strong> (kg): how much matter you are made of, how much inertia you carry. Same everywhere. You are always you.
<strong>Weight</strong> (N): the gravitational force on you, basically how hard the planet is hugging you. <strong>W = m g</strong>.

The tea on a 70 kg person:
• On Earth: 70 x 9.81 = <strong>687 N</strong>.
• On the Moon (g = 1.62): 70 x 1.62 = <strong>113 N</strong>. Same mass, weight is a sixth. Free diet, no gym needed.

The <strong>normal force (N)</strong> is the push back from a surface, always perpendicular to it ("normal" is math slang for "at 90 degrees"). Standing still, N = W. The floor hugs you back with exactly the same energy.
On a slope (angle theta): N = m g cos(theta), and the part pulling you downhill is m g sin(theta). The slope is trying to get you to slide.

Here is the juicy part: your bathroom scale really measures the normal force you press on it with. It has been lying to you your whole life.
• Elevator accelerating UP at 2 m/s^2: N - mg = ma gives N = 70(9.81 + 2) = 827 N. You feel heavier.
• Elevator in free fall (cable cut, do not try this): N = 0. You feel weightless, even though gravity is still very much there.

That is the truth about astronauts: they float because they are in continuous free fall around Earth, not because gravity vanished. At the ISS height, g is still about 8.7 m/s^2. They are basically permanently falling and permanently missing.

Daily-life slip: "I weigh 70 kg". Strictly you have a mass of 70 kg and a weight of about 687 N. Your physics teacher heard that and just winced.`,
      memory: 'Mass is who you are. Weight is how hard the planet is hugging you. The scale only measures the floor hugging back.',
      examTip: 'Feeling weightless = no normal force, not no gravity. Astronauts are falling around the Earth, all the time. Say that in the exam and collect the marks.',
      facts: ["W = m g", "70 kg: 687 N on Earth", "70 kg: 113 N on the Moon", "Slope: N = m g cos(theta)", "Scale reads the normal force", "ISS g about 8.7 m/s^2"]
    },
    {
      id: 'friction', title: 'Friction', tags: ['mech'],
      chain: ["Surfaces are rough up close", "Resists sliding", "f = mu x N", "Static is stronger than kinetic", "Turns motion into heat"],
      blurb: 'Okay, so friction is the party pooper that also keeps you alive. It is why you can walk, drive and hold a coffee. It is also why machines get hot and wear out. Love it and hate it.',
      detail: `Okay, so friction is a force that opposes sliding between surfaces. Plot twist: even smooth things are rough up close. Zoom in and every surface is a mountain range, and the bumps catch on each other. Gossip level: they are literally snagging on each other.

<strong>f = mu x N</strong>, where mu is the <strong>coefficient of friction</strong> (a number that says how clingy the two surfaces are) and N is the normal force.

Two kinds, two personalities:
• <strong>Static</strong>: holds things that are not sliding yet. Can be anything up to f_max = mu_s N. The stubborn friend who refuses to move.
• <strong>Kinetic</strong>: acts once sliding. Usually smaller: mu_k less than mu_s. That is why it is easier to keep a box moving than to start it. Getting off the couch is the hard part.

Typical mu values (approximate), the receipts:
• Rubber on dry road: 0.7 to 0.9. Wet road: about 0.4. Ice: about 0.1 for rubber, about 0.03 for steel. Ice is basically the ex who refuses to hold on to anything.

Example: a 20 kg box on a floor, mu_k = 0.3: f = 0.3 x 20 x 9.81 = <strong>59 N</strong>.

Why ABS brakes help: a rolling tire grips with STATIC friction, a locked skidding tire only gets the weaker KINETIC friction. ABS keeps the tire rolling so you stop shorter. The brakes literally stop you from throwing a tantrum.

Juicy detail: friction does not depend much on contact area. A wide tire does not grip better in the simple model, only the force pressing the surfaces together matters. Racing fans hate this one.

Where does the energy go? Heat. Rub your hands together and feel the gossip getting hot.`,
      memory: 'Static friction = a stubborn friend who is hard to get moving. Kinetic = the same friend once they are on a roll and slightly easier.',
      examTip: 'Friction depends on the normal force, not the weight directly. On a slope or with a pull, N changes and friction changes right along with it.',
      facts: ["f = mu N", "Static greater than kinetic", "Rubber on dry road: mu about 0.7 to 0.9", "Steel on ice: about 0.03", "Box 20 kg, mu 0.3: 59 N", "ABS keeps static friction"]
    },
    {
      id: 'gravity-orbits', title: 'Gravity and Orbits', tags: ['mech'],
      chain: ["Every mass pulls every mass", "F = G m1 m2 / r^2", "Weaker with distance squared", "Orbit = falling and missing", "Weightless in orbit"],
      blurb: 'Okay, so here is Newton\'s big aha: the apple and the Moon are doing the exact same thing. The Moon is just falling sideways so fast it never lands. Plot twist of the century.',
      detail: `Okay, so <strong>Newton's law of gravitation</strong>: every mass pulls on every other mass. <strong>F = G m1 m2 / r^2</strong>
• G = 6.674 x 10^-11 N m^2/kg^2. Tiny, so gravity only matters when one body is huge. You and your friend are not attracting each other, sorry.
• Double the distance, force is a quarter (inverse square). Gravity gets distant fast.

Surface gravity: g = G M / R^2 = 9.81 m/s^2 for Earth (M = 5.97 x 10^24 kg, R = 6.37 x 10^6 m).

<strong>Orbits</strong>, the juicy part. Newton's cannonball: fire a ball sideways from a mountain. Fast enough, and the ground curves away as fast as the ball falls. It never lands. That is an orbit: falling and missing, forever.

Orbital speed (circular): <strong>v = sqrt(G M / r)</strong>.
• Near the Earth's surface: about 7.9 km/s (28,000 km/h). Fast.
• <strong>ISS</strong> at about 400 km up: about 7.66 km/s, one lap in roughly 92 minutes (16 sunrises a day). Astronauts see more sunrises before lunch than you do all year.
• Geostationary orbit: about 35,786 km up, period = 24 h, so a satellite hovers over one spot. It is basically stalking the same patch of ground.

Kepler's third law: T^2 is proportional to r^3. Farther planets take longer, and move slower. Far out, everyone is lazy.

Escape speed from Earth: v = sqrt(2 G M / R) = <strong>11.2 km/s</strong>. That is the speed you need to dump Earth for good.

Everyday size check: the pull between two 70 kg people 1 m apart is about 3 x 10^-7 N. Gravity is the weakest of the four forces, but it is always attractive and it adds up, so over planet-size masses it wins. Weak but persistent. The ultimate slow-burn rival.`,
      memory: 'Orbiting = falling with style. You are always falling toward the Earth but moving sideways so fast you keep missing it.',
      examTip: 'Heavier satellites orbit at the SAME speed as light ones at the same height. Orbital speed depends on the central mass and the radius, not on the satellite\'s mass. Classic trick question.',
      facts: ["F = G m1 m2 / r^2", "G = 6.674 x 10^-11", "ISS speed about 7.66 km/s", "ISS lap about 92 min", "Escape speed 11.2 km/s", "Geostationary about 35,786 km"]
    }
  ]
},
{
  id: 'energy', icon: '⚡', title: 'Energy & Work',
  subtitle: 'The universe\'s bank account: it never creates or destroys money, it only moves it around.',
  concepts: [
    {
      id: 'work', title: 'Work', tags: ['energy'],
      chain: ["A force acts", "Object moves", "Only the parallel part counts", "W = F d cos(theta)", "Work transfers energy"],
      blurb: 'Okay, so physics has a very snobby definition of "work". Holding a heavy bag still is exhausting for you, but it does zero work on the bag. Physics does not care about your feelings.',
      detail: `Okay, so <strong>work (W)</strong> = force x distance moved along the force: <strong>W = F d cos(theta)</strong>. Unit: <strong>joule (J)</strong>, 1 J = 1 N x 1 m. If the thing does not move, you did not work. Rude, but true.

The receipts:
• Push a crate 5 m with 40 N: W = 200 J.
• Pull with a rope at 30 degrees above the ground: only the horizontal part helps. The rest is wasted drama. W = F d cos 30.
• Carry a bag horizontally at constant height: the force (up) is perpendicular to the motion (sideways), cos 90 = 0, so <strong>zero work</strong>. Plot twist: your muscles burn energy anyway, since they keep tensing and relaxing, but the bag gets nothing.
• Friction does <strong>negative work</strong>: it takes energy away (as heat). The thief of the group.

Work transfers energy. The <strong>work-energy theorem</strong>: net work = change in kinetic energy. Do work on something, it speeds up. Simple.
• Push a 10 kg cart from rest with a net 20 N over 5 m: W = 100 J, so KE = 100 J and v = sqrt(2 x 100 / 10) = <strong>4.5 m/s</strong>.

Juicy detail: gravity's work depends only on height change, not the path. Lifting 1 kg by 1 m costs about 9.8 J however you wiggle it up. Gravity does not care about your route.

Reference: climbing a flight of stairs (3 m) with 70 kg: W = 70 x 9.81 x 3 = about 2,060 J.

Next stop: kinetic energy, where the work actually ends up.`,
      memory: 'Work = effort that actually moves the thing in the direction you push. Standing and straining is exhausting but pays zero joules.',
      examTip: 'Force perpendicular to motion does no work. That is why circular orbits and carrying bags sideways cost nothing in energy terms.',
      facts: ["W = F d cos(theta)", "1 J = 1 N m", "Perpendicular force: zero work", "Friction does negative work", "Net work = change in KE", "Gravity work depends on height only"]
    },
    {
      id: 'kinetic-energy', title: 'Kinetic Energy', tags: ['energy'],
      chain: ["Moving things carry energy", "KE = (1/2) m v^2", "Speed is squared", "Double speed = 4x energy", "Crashes follow the math"],
      blurb: 'Okay, so this is the energy of motion. And the reason a crash at 120 km/h is NOT "twice as bad" as one at 60. It is way worse. Speed is a drama queen here.',
      detail: `Okay, so <strong>KE = (1/2) m v^2</strong>. Unit: joule. Anything moving is carrying energy around like a loaded bag.

Example: a 1,000 kg car at 30 m/s (108 km/h): KE = 0.5 x 1000 x 900 = <strong>450,000 J</strong> (450 kJ).

The square is the juicy bit, so listen up:
• 60 km/h to 120 km/h: speed x2, energy x4.
• That energy must go somewhere in a crash: bending metal, heat, breaking things. 4x the energy means about 4x the damage.
• Brakes must also turn it into heat, so stopping distance also goes up 4 times. Your brakes are working overtime and still losing.

Comparisons, for scale:
• A 0.145 kg baseball at 40 m/s: 116 J.
• A 7 g bullet at 400 m/s: 560 J.
• A person walking (70 kg, 1.4 m/s): about 69 J.

Same energy, different packaging: bullets are small and fast, trucks are big and slow. Same tea, different cup.

KE is always positive (v is squared), and a scalar (just a number, no direction). Energy has no sense of direction. It does not gossip about where it is going.

Work-energy link: to reach KE you need that much net work. That is why going faster burns exponentially more fuel against air drag (drag force goes with v^2, power with v^3). The air gets more and more offended the faster you go.`,
      memory: 'Speed is the VIP in KE: it gets squared. Mass is just a plain multiplier waiting in line.',
      examTip: 'Do not mix up KE and momentum. KE uses v squared and is a scalar. Momentum uses v and has a direction.',
      facts: ["KE = (1/2) m v^2", "Double speed = 4x KE", "1000 kg at 30 m/s = 450 kJ", "Baseball 40 m/s = 116 J", "KE is a scalar", "Drag power goes as v^3"]
    },
    {
      id: 'potential-energy', title: 'Potential Energy', tags: ['energy'],
      chain: ["Position stores energy", "Gravity: U = m g h", "Spring: U = (1/2) k x^2", "Stored work, ready to release", "Zero point is your choice"],
      blurb: 'Okay, so this is energy in waiting. A lifted rock or a squished spring is a loaded gun, just sitting there looking innocent.',
      detail: `Okay, so <strong>gravitational potential energy</strong> near Earth: <strong>U = m g h</strong>. The higher you hold a thing, the more drama it can cause when you let go.
• Lift 1 kg by 10 m: U = 1 x 9.81 x 10 = <strong>98 J</strong>.
• The zero of height is your choice (floor, table, sea level). Only changes in U matter. You get to pick where "zero" lives. Easy gig.

<strong>Spring (elastic) energy</strong>: <strong>U = (1/2) k x^2</strong>, where k is the spring constant (N/m, basically how stiff the spring is) and x is the stretch.
• A spring with k = 200 N/m stretched 0.1 m: U = 0.5 x 200 x 0.01 = <strong>1 J</strong>.
• Double the stretch, 4x the energy. The square strikes again.

Other types of stored energy: chemical (bonds in food and fuel), electrical, nuclear.

Now the real tea: where do you store energy best? Per kilogram:
• Lifting 1 kg by 100 m: about 1 kJ.
• Gasoline: about 46 MJ per kg. <strong>46,000 times more</strong>. Yes, really.
• Li-ion battery: about 0.7 to 0.9 MJ/kg.
• Fat: about 38 MJ/kg. (So 1 g of fat is 9 kcal.) Your body figured out the best storage plan ages ago.

That is why we burn gas and not lift rocks. And plot twist, why electric flight is hard: a kilogram of battery holds roughly 50 times less energy than a kilogram of fuel.`,
      memory: 'Potential energy = money in the bank. It does nothing until you spend it (let it fall, release the spring).',
      examTip: 'You only ever use DIFFERENCES in potential energy. The place you call "zero" is a convenience, so pick the one that makes your math easy.',
      facts: ["U = m g h", "Spring U = (1/2) k x^2", "1 kg lifted 10 m = 98 J", "Gasoline about 46 MJ/kg", "Li-ion about 0.7 to 0.9 MJ/kg", "Zero point is arbitrary"]
    },
    {
      id: 'conservation-energy', title: 'Conservation of Energy', tags: ['energy'],
      chain: ["Energy is never created or destroyed", "It changes form", "KE + PE + heat = constant", "Roller coaster trades height for speed", "Friction turns it into heat"],
      blurb: 'Okay, so this is the one law the universe has never once broken. The books always balance. Nobody gets away with cooking the accounts.',
      detail: `Okay, so here is the big one. <strong>Energy cannot be created or destroyed, only transformed or moved.</strong> The total of an isolated system stays constant. Zero exceptions, ever.

Ball falling: PE turns into KE. At any moment KE + PE = same total. It is just swapping outfits.

Speed from a drop: m g h = (1/2) m v^2, so <strong>v = sqrt(2 g h)</strong>. Plot twist: mass cancels, so a feather and a bowling ball agree (without air).
• A roller coaster starting at rest on a 20 m hill (no friction): v = sqrt(2 x 9.81 x 20) = <strong>19.8 m/s</strong> (71 km/h) at the bottom.

Pendulum: swings between all-PE at the ends and all-KE at the bottom. Back and forth, same gossip, different outfit.

With friction, mechanical energy "disappears", but not really. It turns into <strong>heat</strong> (thermal energy of the surfaces). The energy did not vanish, it just went undercover. Total energy is still conserved.

Energy chain of a lamp: coal chemical energy to heat to steam KE to generator electrical to light and heat in the room. Every step wastes some as heat. Everyone takes a cut.

Why perpetual motion machines fail: they claim to make more energy than they take in, which breaks this law. Patent offices have a standing rule to ask for a working model. Spoiler: nobody has one.

Juicy history: Emmy Noether proved in 1915 that conservation of energy exists because the laws of physics do not change over time. A deep reason for a simple rule.`,
      memory: 'Energy is like money: you can change currencies (KE, PE, heat) but you cannot print or burn it. Check the bank statement and it adds up.',
      examTip: 'Energy methods skip the path. If you only need speed at the bottom of a messy slide, use energy, not forces. Lazy and smart.',
      facts: ["Total energy is constant", "v = sqrt(2 g h)", "20 m drop: 19.8 m/s", "Friction becomes heat", "Noether: from time symmetry", "Perpetual motion is impossible"]
    },
    {
      id: 'power', title: 'Power', tags: ['energy'],
      chain: ["Energy takes time to deliver", "Power = work / time", "Unit: watt (J/s)", "P = F v", "Bills are in kilowatt-hours"],
      blurb: 'Okay, so energy is HOW MUCH. Power is HOW FAST. A candle and an explosion can release the same energy, just in very different amounts of time. One is chill, one is a diva.',
      detail: `Okay, so <strong>power (P)</strong> = energy transferred per second. <strong>P = W / t</strong>. Unit: <strong>watt</strong> (1 W = 1 J/s). Same energy, shorter time, more power. It is the impatient cousin of energy.

Also: <strong>P = F v</strong> (force times velocity).

Reference points, the tea:
• Resting human body: about 80 to 100 W (the same as a bright bulb). You are a walking lamp.
• Human brain: about <strong>20 W</strong>. All that thinking on the budget of a dim bulb.
• A sprinter bursts at over 1,000 W for a few seconds. A fit cyclist holds 200 to 300 W for an hour.
• 1 horsepower = 746 W.
• A car at 100 km/h on a motorway: about 15 to 25 kW against drag and friction.

Plot twist for your wallet: your electricity bill uses <strong>kilowatt-hours (kWh)</strong> = energy, not power. They sneakily named it like a power unit.
• 1 kWh = 1,000 W x 3,600 s = <strong>3.6 MJ</strong>.
• A 2 kW kettle running for 3 minutes (0.05 h) uses 0.1 kWh.

Lift 70 kg up 3 m of stairs in 5 s: P = 2,060 J / 5 s = 410 W. You can sprint up stairs, but you cannot sustain it. Your legs file a complaint after about 30 seconds.

Why it matters elsewhere: a headband EEG might use 100 mW, so a 500 mAh, 3.7 V battery (1.85 Wh) lasts 18 hours.`,
      memory: 'Energy = the amount of water. Power = how wide the pipe is. Same lake, but a fire hose empties it a lot faster.',
      examTip: 'kWh is energy, not power. Watts are power. A "1 kW per hour" phrase is a red flag, so avoid it.',
      facts: ["P = W / t", "1 W = 1 J/s", "P = F v", "1 hp = 746 W", "Brain about 20 W", "1 kWh = 3.6 MJ"]
    },
    {
      id: 'efficiency-heat', title: 'Efficiency and Waste Heat', tags: ['energy', 'thermo'],
      chain: ["Useful energy out / total in", "Every machine wastes some", "Waste ends as heat", "Heat spreads and is hard to reuse", "Efficiency is always under 100%"],
      blurb: 'Okay, so no machine turns all its fuel into the thing you actually want. Most of the energy sneaks out as heat. That is the universe\'s tax, and nobody dodges it.',
      detail: `Okay, so <strong>efficiency = useful output energy / total input energy</strong> (often as a percentage). Basically: how much of what you paid for did you actually get?

Typical values, and some of these are embarrassing:
• Petrol car engine: about <strong>25 to 30%</strong>. The other 70% is hot exhaust and a hot engine. Your car is mostly a heater that also moves.
• Diesel: about 35 to 40%.
• Electric motor: about <strong>90 to 95%</strong>. The overachiever.
• Old filament bulb: about 5% as visible light. LED: about 30 to 50%.
• Human muscle: about 20 to 25%. That is why you get hot exercising.
• Large power station: 35 to 60% (combined-cycle gas plants top out near 60%).
• Solar panel: about 18 to 23% for typical ones.

Example: a 100 W bulb with 5% efficiency gives 5 W of light and 95 W of heat. It is mostly a heater with a side hustle in lighting.

Juicy detail: stacking losses multiply. 90% x 90% x 90% = 73%. A long chain of small losses adds up fast. (Coal power, then grid, then charger, then battery, then motor.) Every middleman takes a cut.

Why can't we reach 100%? The second law of thermodynamics (later): turning heat into work always needs a temperature difference and always dumps some heat. The universe's tax collector is relentless.

Practical angle: in electronics, waste heat sets how long a device can run and how hot it gets on your head. Low power design is not just battery life, it is comfort.`,
      memory: 'Every machine is a leaky bucket. The leak is called heat, and it is not a bug, it is a law.',
      examTip: 'Efficiency of chained steps MULTIPLIES. A 4-step chain at 80% each gives only 41%.',
      facts: ["Efficiency = useful out / total in", "Petrol car about 25 to 30%", "Electric motor about 90 to 95%", "Filament bulb about 5% as light", "Muscle about 20 to 25%", "Chain efficiencies multiply"]
    }
  ]
},
{
  id: 'momentum', icon: '🎱', title: 'Momentum & Collisions',
  subtitle: 'Why trucks are hard to stop, and why airbags exist.',
  concepts: [
    {
      id: 'momentum-impulse', title: 'Momentum and Impulse', tags: ['mech'],
      chain: ["Momentum p = m v", "Change it with a force", "Impulse = F x time", "Impulse = change in p", "Longer time, softer force"],
      blurb: 'Okay, so momentum is "how much this thing does NOT want to stop". Impulse is the push, over time, that finally changes its mind. Plot twist: an airbag is not magic, it just stretches the time. Same stop, way less drama.',
      detail: `Okay, so here is the tea on <strong>momentum: p = m v</strong> (kg m/s). It is a vector, so direction matters. Heavy and fast? Big momentum. Light and slow? Basically nobody cares.
• A 1,000 kg car at 20 m/s: 20,000 kg m/s. Big presence.
• A 0.05 kg bullet at 400 m/s: 20 kg m/s. Tiny, but fast. Small person, huge attitude.

Now the juicy bit. Newton's second law is secretly this: <strong>F = change in p / change in t</strong>. Force is just how fast momentum gets gossiped away.

Rearrange it and you get the star of the show: <strong>Impulse J = F x t = change in p</strong>. Impulse is the push multiplied by how long the push lasts.

The airbag scandal: a 70 kg person at 15 m/s has p = 1,050 kg m/s that must go to zero. The universe demands it. You only get to pick HOW LONG it takes.
• Smack a hard dash in 0.01 s: F = 1,050 / 0.01 = <strong>105,000 N</strong>. Fatal. Ouch.
• Airbag and crumple zone stretch it to 0.1 s: F = 10,500 N. Survivable. Same change in momentum, 10x the time, one tenth the force. Same stop, wildly different gossip at the hospital.

You do this all day without noticing: bending your knees when you land, pulling your hands back to catch a ball, boxers rolling with a punch, padded gym floors. Everybody is secretly stretching time.

Plot twist on bouncing: if a ball rebounds, its p goes from +p to -p, a change of 2p. Double the change, double the shove. That is why a ball that bounces off a wall pushes harder than one that just sticks and sulks.

Golf and tennis follow-through: longer contact time means bigger impulse, which means more speed. Your coach yelling "follow through" is literally impulse math.`,
      memory: 'Same stop, different time. Short stop = a rude slap. Long stop = a gentle hug. The airbag is the hug friend.',
      examTip: 'Here is the tea: you cannot change the momentum that has to disappear, so you change the time. Make it longer and the force shrinks. That is every single safety device on the planet.',
      facts: ["p = m v", "J = F t = change in p", "F = dp/dt", "Longer time = smaller force", "A bounce doubles the impulse", "Airbag: 10x time, 1/10 force"]
    },
    {
      id: 'conservation-momentum', title: 'Conservation of Momentum', tags: ['mech'],
      chain: ["No outside force", "Internal pushes cancel", "Total p stays the same", "Recoil appears", "Works for any collision"],
      blurb: 'Okay, so in a closed system momentum never goes missing. It just gets passed around like a rumor, and the universe is the strictest accountant you have ever met. Nobody cooks the books.',
      detail: `Okay, so here is the rule. If no <strong>external</strong> net force acts on a system, its total momentum stays put: <strong>p_before = p_after</strong>. Nobody leaves the party with extra, nobody loses any.

Why does it work? Newton's third law. Internal forces come in equal and opposite pairs, like two gossips shoving each other in the hallway. In the total, they cancel out.

<strong>Recoil</strong> is the best drama. A 3 kg rifle fires a 0.01 kg bullet at 600 m/s.
• Bullet p = 6 kg m/s forward. The total started at zero, so the rifle MUST get 6 kg m/s backward. The books have to balance.
• Rifle speed = 6 / 3 = <strong>2 m/s</strong> backward. That is the kick in your shoulder.

Same math: a person on a frictionless skateboard throws a heavy ball forward and rolls backwards. They did not choose that. Physics chose it for them.

Rockets are the ultimate version. They throw mass backwards (exhaust at about 3,000 to 4,500 m/s), so they gain forward momentum. No air needed. Plot twist: rockets do not "push on the air", which is why they work in space.

Vector rule: conservation works along each direction separately. In a 2D crash, x and y momentum are both conserved, two separate ledgers, both balanced.

Careful, because this is where people get tricked: conservation only holds if you pick the <strong>system</strong> well. Drop a ball toward Earth. Pick only the ball and its momentum changes (gravity is an outside force). Pick ball + Earth and the total p is conserved. Earth moves up by a tiny, tiny amount, about 10^-25 m/s for a 1 kg ball. Earth is basically the quiet friend who absorbs everything and says nothing.`,
      memory: 'Momentum is a closed wallet. You can swap coins inside all day, but the total never changes unless someone from outside steals or adds.',
      examTip: 'Define the system FIRST. If the question says "system of both carts", the internal forces vanish like gossip at a funeral and you only need initial and final momentum.',
      facts: ["p_total constant without external force", "From Newton's third law", "Rifle recoil: 2 m/s", "Rocket exhaust about 3 to 4.5 km/s", "Conserved in x and y separately", "Pick the system carefully"]
    },
    {
      id: 'elastic-inelastic', title: 'Elastic and Inelastic Collisions', tags: ['mech', 'energy'],
      chain: ["Momentum is always conserved", "Elastic: KE also conserved", "Inelastic: KE lost to heat", "Perfectly inelastic: stick together", "Most real crashes are inelastic"],
      blurb: 'Okay, so two cars collide. Momentum is safe, it is the loyal friend. But kinetic energy? Plot twist: it usually vanishes into noise, heat and crumpled metal. The tea is that energy is a dramatic ghoster.',
      detail: `Okay, so in EVERY collision, total <strong>momentum</strong> is conserved. No exceptions. The drama is all about <strong>kinetic energy</strong> (KE, the energy of motion).

• <strong>Elastic</strong>: KE conserved too. A clean breakup, nobody loses anything. Think billiard balls, or atoms bouncing.
• <strong>Inelastic</strong>: some KE turns into heat, sound and deformation. Messy.
• <strong>Perfectly inelastic</strong>: the objects stick together and move as one. Clingy.

Perfectly inelastic: <strong>v = (m1 v1 + m2 v2) / (m1 + m2)</strong>.
• A 1,000 kg car at 20 m/s hits a stationary 1,000 kg car and they lock: v = 20,000 / 2,000 = <strong>10 m/s</strong>.
• KE before = 0.5 x 1000 x 400 = 200 kJ. After = 0.5 x 2000 x 100 = 100 kJ. <strong>Half is lost</strong> to damage and heat. Where did it go? Crunched metal, a loud bang, warm bumpers. The energy did not die, it just left the room.

Elastic head-on, equal masses: they swap velocities. That is Newton's cradle, the desk toy that swaps gossip perfectly. Elastic with different masses: a light ball hitting a heavy one bounces back like it hit a wall; a heavy one hitting a light one barely slows down, a bulldozer ignoring a pigeon.

Rough measure of bounciness: the <strong>coefficient of restitution</strong> e = speed of separation / speed of approach. e = 1 is elastic, e = 0 is perfectly inelastic. A good basketball: about 0.8.

Ballistic pendulum trick: shoot a bullet into a block and measure how high the block swings. Two steps. Momentum for the collision (inelastic, because the bullet sticks), then energy for the swing. Use the right tool for each act.`,
      memory: 'Momentum is the unbreakable rule. Kinetic energy is the one that sneaks off as heat and noise unless the collision is bouncy.',
      examTip: 'Never use KE conservation when objects stick or deform, that is a trap. Use momentum first, then check how much KE vanished. The missing KE is the juicy part.',
      facts: ["Momentum always conserved", "Elastic: KE conserved", "Perfectly inelastic: stick together", "1000 kg at 20 hits 1000 kg: 10 m/s", "Half the KE lost in that crash", "e = 1 elastic, e = 0 sticky"]
    },
    {
      id: 'rocket-equation', title: 'Rockets and the Tsiolkovsky Equation', tags: ['mech'],
      chain: ["Throw mass backwards", "Rocket speeds up", "Fuel is most of the rocket", "dv = ve ln(m0/mf)", "Tyranny of the rocket equation"],
      blurb: 'Okay, so to go faster you carry fuel to push the fuel that pushes the fuel. Plot twist: rockets are mostly gas tank with a tiny passenger seat. The universe charges rent on every kilogram.',
      detail: `Okay, so a rocket speeds up by throwing exhaust backward. That is it. Pure conservation of momentum, the previous concept's best student.

Now the equation that ruins everyone's budget, the <strong>Tsiolkovsky rocket equation</strong>: <strong>delta v = v_e x ln(m0 / mf)</strong>
• v_e = exhaust speed relative to the rocket.
• m0 = starting mass (with fuel), mf = final mass (empty).
• ln = natural log, the "how many times did it e-fold" function. Define it once and move on.

Example: v_e = 3,000 m/s, m0 / mf = 10: delta v = 3000 x ln 10 = 3000 x 2.30 = <strong>6,900 m/s</strong>.

The tea on getting to space: to reach low Earth orbit you need about <strong>9.4 km/s</strong> of delta v (7.8 km/s orbital speed plus losses to gravity and drag). With v_e of about 3,000 to 4,400 m/s you need a mass ratio of roughly 10 to 20 in a single stage. So 90 to 95% of the rocket at launch is fuel. The rocket you see is a gas tank wearing a nose cone.

The log is cruel. To double delta v you must SQUARE the mass ratio. That is the tyranny. This is why we use <strong>stages</strong> (drop the empty tanks, ditch the dead weight) and why reusability (Falcon 9 landing) is such a big deal.

Better exhaust speed helps directly: hydrogen/oxygen engines reach about 4,400 m/s. Ion engines reach 20,000+ m/s but have tiny thrust, so they only work in space, and slowly. Fast gossip, but whispered.

Konstantin Tsiolkovsky published this in 1903, long before any rocket flew into space. He wrote the script before the movie existed.`,
      memory: 'The rocket equation is a diet plan in reverse. To lift 1 kg of payload you also have to lift tons of fuel, and that fuel needs fuel too.',
      examTip: 'The relationship is logarithmic, so small gains in exhaust speed are worth way more than huge gains in fuel mass. Work on the exhaust, not the tank.',
      facts: ["dv = ve ln(m0/mf)", "Exhaust 3000 m/s, ratio 10: 6.9 km/s", "LEO needs about 9.4 km/s", "H2/O2 exhaust about 4.4 km/s", "Staging drops dead weight", "Tsiolkovsky, 1903"]
    },
    {
      id: 'center-of-mass', title: 'Center of Mass', tags: ['mech'],
      chain: ["Every body has a balance point", "Mass-weighted average position", "Acts like all mass is there", "Thrown objects spin around it", "Stability = CM over the base"],
      blurb: 'Okay, so there is one special point where you can pretend the whole object lives. It explains why things tip, balance and flip through the air. It is the object\'s true home address.',
      detail: `Okay, so the <strong>center of mass (CM)</strong> is the mass-weighted average position. Heavier parts get a louder vote:
<strong>x_cm = (m1 x1 + m2 x2 + ...) / (m1 + m2 + ...)</strong>

Example: a 2 kg ball at x = 0 and a 6 kg ball at x = 4 m: x_cm = (0 + 24) / 8 = <strong>3 m</strong>. Closer to the heavy one, because the heavy one bullied the average.

Why it is pure magic:
• The whole object moves under outside forces as if ALL the mass were sitting at the CM. Throw a wrench spinning wildly and the wrench looks chaotic, but the CM follows a clean parabola. The CM is the calm one in the middle of the mess.
• In a collision or explosion with no external force, the CM keeps its velocity. A firework bursts into pieces, but the CM keeps flying on the original arc like nothing happened.

Stability gossip:
• Stable if the CM is above the base of support. Tilt until the CM passes over the edge and it falls. Busted.
• Low CM = more stable: sports cars. High CM = tippy: loaded trucks, SUVs, people on stilts.
• That is why you stand with legs apart on a bus: you widen the base.

Sport trick, and this one is sneaky: in the <strong>Fosbury flop</strong> high jump, the athlete arches over the bar so the CM actually passes <em>under</em> the bar while the body goes over it. The body clears it. The CM cheats.

Human body: the CM is roughly 55% of the standing height, near the navel.`,
      memory: 'CM is the "handle" of an object. Pick up a ruler at its CM and it stays level. Pick anywhere else and it tips and complains.',
      examTip: 'Plot twist the exam loves: the CM does not need to be inside the object. A boomerang or a doughnut has its CM floating in empty space.',
      facts: ["x_cm = sum(m x) / sum(m)", "Moves like a point mass", "Fireworks: CM keeps its path", "Low CM = stable", "Fosbury flop trick", "CM can be outside the body"]
    }
  ]
},
{
  id: 'rotation', icon: '🌀', title: 'Rotation & Torque',
  subtitle: 'Everything that spins: wheels, planets, ice skaters and your wrench.',
  concepts: [
    {
      id: 'angular-motion', title: 'Angular Motion', tags: ['mech'],
      chain: ["Angles in radians", "Angular speed omega", "v = omega r", "Period and frequency", "Same ideas as straight-line motion"],
      blurb: 'Okay, so rotation is straight-line motion wearing a disguise. Every x, v and a has a spinning twin, and they follow the exact same script.',
      detail: `Okay, so first the angle gossip. Measure angles in <strong>radians</strong>: angle = arc length / radius. A full turn = <strong>2 pi radians</strong> = 360 degrees. 1 rad is about 57.3 degrees. Radians are how angles look when math is allowed to be itself.

<strong>Angular velocity (omega)</strong> is just radians per second, how fast you are spinning.
• omega = 2 pi f = 2 pi / T (f in Hz, T in seconds).
• A wheel at 600 rpm: f = 10 Hz, omega = <strong>62.8 rad/s</strong>.

Now the link to straight-line speed: <strong>v = omega r</strong>.
• A point 0.3 m from the axle of that wheel moves at 18.8 m/s. A point near the center moves slower. Plot twist: every point shares the same omega, but the outer ones have the biggest v. Same spin, bigger distance to cover. The kid on the edge of the merry-go-round is going the fastest.

The twins (copy-paste physics):
• Straight: x, v, a. Rotation: theta, omega, alpha (angular acceleration, how fast the spin speeds up).
• Same equations: omega = omega0 + alpha t, theta = omega0 t + (1/2) alpha t^2.

Everyday numbers:
• Earth spins at omega = 2 pi / 86,164 s = 7.29 x 10^-5 rad/s. At the equator that is v = 465 m/s (about 1,670 km/h), and you do not notice a thing. Smooth operator.
• Hard drive: 7,200 rpm = 120 Hz.
• Brain rhythm in a rotating phasor picture: a 10 Hz alpha wave is omega = 62.8 rad/s. Same math as the wheel, which is why sine waves and circles are cousins. Neurons and tires, secretly related.`,
      memory: 'Radians are the natural way to measure angle: arc divided by radius. That is why pi keeps showing up uninvited everywhere.',
      examTip: 'Convert rpm to rad/s by multiplying by 2 pi / 60. Rotation formulas only behave when you feed them radians, so do the conversion first.',
      facts: ["2 pi rad = 360 degrees", "omega = 2 pi f", "v = omega r", "600 rpm = 62.8 rad/s", "Earth's equator: 465 m/s", "Rotation has the same equations as linear"]
    },
    {
      id: 'centripetal-force', title: 'Centripetal Force', tags: ['mech'],
      chain: ["Turning needs acceleration", "Acceleration points to the center", "a = v^2 / r", "Something must supply the force", "Centrifugal force is a feeling"],
      blurb: 'Okay, so to go around a curve, something has to pull you inward. The "outward force" you feel is just your inertia throwing a tantrum. Plot twist: there is no outward force at all.',
      detail: `Okay, so moving in a circle means your velocity direction keeps changing, and changing velocity means acceleration. Here it points toward the center: <strong>a = v^2 / r</strong> = omega^2 r. Even at constant speed. Yes, really. Direction counts.

The net inward force: <strong>F = m v^2 / r</strong>. Here is the tea, it is NOT a new kind of force. It is a job title. Something real has to do the job:
• Car on a bend: friction from the tires.
• Planet orbit: gravity.
• Ball on a string: tension.
• Roller coaster loop: normal force plus gravity.

Example: a 1,000 kg car takes a 50 m radius curve at 20 m/s: a = 400 / 50 = 8 m/s^2, F = <strong>8,000 N</strong> needed from friction. Max friction on dry road: mu m g = 0.8 x 1000 x 9.81 = 7,850 N. Just short! The car slides. Speed squared is the killer: going from 20 m/s to 25 m/s needs 56% more force. Tiny speed bump, giant consequence.

<strong>Centrifugal force</strong> is the villain people blame. It is what you <em>feel</em> in a non-inertial (turning) frame. From outside, there is no outward force. Your body just wants to go straight (first law, inertia, the lazy friend) while the car turns into you. You are not thrown outward, the door is thrown at you.

Banked curves and race tracks tilt the road so the normal force helps provide the inward push, reducing reliance on friction.

Centrifuges: spin a tube so fast that the "outward" effect separates blood or DNA by density. Typical lab ones hit about 10,000 to 100,000 times g. Heavy stuff gets sorted to the bottom, like drama sinking to the group chat's lowest level.`,
      memory: 'Centripetal means "center-seeking". It is a job title, not a force type. Whatever is doing the pulling gets the job.',
      examTip: 'On the exam do NOT draw a centripetal force arrow in the free-body diagram, that is a classic mistake. Draw the real forces, and their inward sum IS the centripetal force.',
      facts: ["a = v^2 / r", "F = m v^2 / r", "Provided by friction, gravity or tension", "Needs 8000 N for the car example", "Centrifugal is a frame effect", "Banking reduces friction need"]
    },
    {
      id: 'torque', title: 'Torque', tags: ['mech'],
      chain: ["Forces can twist", "Torque = r x F x sin(theta)", "Longer lever, bigger twist", "Net torque gives angular acceleration", "Unit: N m"],
      blurb: 'Okay, so a force pushes. A torque twists. That is why a long wrench loosens a bolt your fingers cannot even budge. Leverage is basically cheating, legally.',
      detail: `Okay, so <strong>torque (tau) = r x F x sin(theta)</strong>. Here r is the distance from the pivot to where you push, and theta is the angle between r and F. Unit: newton-metre (N m).

• Maximum when you push perpendicular (theta = 90 degrees). Push like you mean it, sideways.
• Push along the lever (straight toward or away from the pivot): zero torque. You are just yelling at the door.

Example: a 0.3 m wrench, 100 N push at 90 degrees: tau = 30 N m. Use a 0.6 m cheater pipe: 60 N m. Same arms, double the twist. Door handles sit far from the hinge for the exact same reason. Ever tried opening a door by pushing near the hinge? Exactly.

Rotation's version of F = ma: <strong>tau_net = I x alpha</strong> (I = moment of inertia, the next concept, spoiler: it is the stubbornness).

Sign convention: counterclockwise positive, clockwise negative (a common convention).

Real numbers:
• Car wheel nuts: about 100 to 130 N m.
• A strong car engine: 300 to 600 N m of torque.
• Power link: P = tau x omega. A motor making 200 N m at 300 rad/s (about 2,900 rpm) delivers 60 kW.

Torque is why you hold a heavy plank near your end and not at the far tip, and why carrying a long pole across your shoulder gets way harder when the weight shifts to one side.`,
      memory: 'Torque = push x lever. Long lever, small push, big twist. Archimedes said give me a lever and I will move the world, and he was not even joking.',
      examTip: 'Only the perpendicular part of the force makes torque. Pushing a door right at its hinge does nothing, no matter how hard you shove.',
      facts: ["tau = r F sin(theta)", "Unit: N m", "Max at 90 degrees", "tau_net = I alpha", "P = tau x omega", "Wheel nuts about 100 to 130 N m"]
    },
    {
      id: 'moment-inertia-angular-momentum', title: 'Moment of Inertia and Angular Momentum', tags: ['mech'],
      chain: ["Rotational inertia I", "Mass far from the axis = big I", "L = I omega", "No outside torque: L constant", "Skater pulls arms in, spins faster"],
      blurb: 'Okay, so this is inertia for spinning things. It is the reason a figure skater can speed up just by tucking her arms in. No push, no help, pure drama.',
      detail: `Okay, so <strong>moment of inertia (I)</strong> is how stubborn a body is about changing its rotation. It depends on mass AND where that mass sits: <strong>I = sum of m r^2</strong>.
• Mass far from the axis counts a LOT (r squared). Distance is the loudest voice in the room.
• Point mass: I = m r^2. Solid disk: (1/2) m r^2. Solid sphere: (2/5) m r^2. Hoop: m r^2.

Race down a slope and watch the plot twist: a solid sphere beats a solid disk beats a hoop, even though they all have the same mass and radius. Smaller I means less energy tied up in spinning and more left for going down the hill. The hoop wastes energy on being dramatic.

<strong>Angular momentum: L = I omega</strong> (kg m^2/s). It is the spin version of momentum.
With no outside torque, <strong>L is conserved</strong>. Same strict accountant as before.

The skater, the star of the show: arms out, I = 3 kg m^2 at 2 rev/s. Pull arms in, I = 1 kg m^2. L is conserved so omega triples to <strong>6 rev/s</strong>. She did not push anything. She just rearranged her mass.

More tales:
• A cat dropped upside down twists its body, changing I of parts, and lands on its feet. Smug.
• Gyroscopes and bicycles stay up because spinning wheels resist tilting.
• Earth's spin holds because of L conservation, and tides slowly steal it (days get about 2 ms longer per century).
• Neutron stars spin hundreds of times per second because they shrank from big stars with the same L. Squish a spinning star and it spins like crazy.

Rotational KE: (1/2) I omega^2.`,
      memory: 'I = how far your mass is from the hub. Spread out = lazy to spin. Tucked in = eager to spin. L = I omega stays the same, so when one goes up the other goes down.',
      examTip: 'When a spinning thing changes shape with no outside torque, use L = I1 w1 = I2 w2. Never reach for forces in that situation, they have nothing to do with it.',
      facts: ["I = sum m r^2", "L = I omega", "No torque: L conserved", "Skater: I down 3x, omega up 3x", "Sphere beats disk beats hoop down a slope", "Rotational KE = (1/2) I omega^2"]
    },
    {
      id: 'equilibrium-levers', title: 'Equilibrium and Levers', tags: ['mech'],
      chain: ["Net force zero", "Net torque zero", "Pick a pivot", "Torques balance", "Levers trade force for distance"],
      blurb: 'Okay, so for something to sit perfectly still, forces AND twists must cancel. That is how see-saws, bridges and cranes stay up instead of making the evening news.',
      detail: `Okay, so static equilibrium (nothing moving, nothing about to) needs two things:
1. <strong>Net force = 0</strong> (no linear acceleration).
2. <strong>Net torque = 0</strong> (no spinning).

Pick any pivot you like. Pro tip: choose the point where an unknown force acts, so its torque disappears. You just made the mystery guest irrelevant.

See-saw: a 40 kg child sits 2 m from the pivot. Where does a 20 kg child sit to balance?
• 40 x 9.81 x 2 = 20 x 9.81 x d, so d = <strong>4 m</strong>. The light kid has to sit far out. Distance is power.

Lever: effort x effort arm = load x load arm.
• A 2 m crowbar pivoting 0.2 m from the load end: to lift a 500 N rock, effort = 500 x 0.2 / 1.8 = <strong>56 N</strong>. Mechanical advantage = 9. You lift a rock with one hand. Suspicious.

Here is the catch, because nothing is free: you push with less force but over a longer distance. Work in = work out. The load moves 9 times less than your hand does. The universe always collects its fee.

Your body is full of levers, and the design is a bit shady. Your forearm is a lever with the biceps attached just 4 to 5 cm from the elbow. Holding a 5 kg weight in your hand at 35 cm needs a biceps force of about 5 x 9.81 x 0.35 / 0.045 = <strong>380 N</strong>. Plot twist: muscles are designed for speed and range, not force. Your arm is a bad deal for strength and a great deal for flinging things.

Bridges and cranes: engineers check that the net torque on every joint is zero, or the structure rotates, which is a polite word for falls down.`,
      memory: 'Balance is two kids on a see-saw. The light kid sits far out, the heavy kid sits close in. Weight x distance is equal on both sides.',
      examTip: 'Choose the pivot at an unknown force. That force then has zero lever arm and quietly drops out of your torque equation. Free simplification.',
      facts: ["Net force = 0 and net torque = 0", "Torque balance: m1 d1 = m2 d2", "Lever: work in = work out", "40 kg at 2 m balances 20 kg at 4 m", "Muscles trade force for speed", "Pivot at an unknown force"]
    }
  ]
},
{
  id: 'waves', icon: '🌊', title: 'Waves & Sound',
  subtitle: 'How energy travels without anything actually going anywhere.',
  concepts: [
    {
      id: 'what-is-wave', title: 'What a Wave Is', tags: ['wave'],
      chain: ["A disturbance starts", "Neighbors pass it on", "Energy travels, matter stays", "Transverse or longitudinal", "v = f x lambda"],
      blurb: 'Okay, so a wave is gossip passing down a line of people. The juicy message travels all the way to the end, but nobody leaves their seat. Plot twist: the tea moves, the people do not.',
      detail: `Okay, so a <strong>wave</strong> is a disturbance that carries <strong>energy</strong> from place to place without hauling any matter along. The rumor travels. The gossipers stay put.

Think of the stadium wave. Each person just stands up and sits down, super boring job, yet the wave zooms around the whole arena. Same in water: that bottle bobbing out at sea does not ride the wave to shore. It just wiggles in place like it is minding its own business.

Two main flavors of drama:
• <strong>Transverse</strong>: the wiggle is perpendicular (sideways) to the direction of travel. Think a wave on a rope, light, ripples on a pond.
• <strong>Longitudinal</strong>: the wiggle is along the direction of travel, like a squeeze and stretch. Sound in air, or a pulse down a slinky.

Here is the tea on who needs a ride. Mechanical waves need a medium (water, air, rope), because they are gossip that needs a crowd to pass it through. Electromagnetic waves (light, radio) do not need anyone. They are the diva who travels alone. That is why sunlight reaches us across empty space but you cannot hear explosions in space.

The key equation: <strong>v = f x lambda</strong>
• v = wave speed (set by the medium, the road conditions), f = frequency (Hz, set by the source, the person starting the rumor), lambda = wavelength (m, the length of one full cycle).
• Radio at 100 MHz: lambda = 3 x 10^8 / 10^8 = <strong>3 m</strong>.
• Sound at 440 Hz in air: lambda = 343 / 440 = <strong>0.78 m</strong>.

Plot twist when a wave crosses from one medium to another: the frequency stays the same (the source decides that), but speed and wavelength both change. The rumor keeps its beat, it just walks differently on a new floor.

Waves are everywhere: sound, light, earthquakes (P and S waves), the signals in your brain's EEG, and, in quantum physics, matter itself. Yes, even you are secretly a wave. Rude.`,
      memory: 'A wave is a rumor in a crowd. The rumor races through the whole room while every person just wiggles in place, totally innocent.',
      examTip: 'The tea: frequency is set by the SOURCE and does not change when a wave enters a new medium. Speed and wavelength are the ones that change, and they change together.',
      facts: ["Wave carries energy, not matter", "Transverse vs longitudinal", "v = f lambda", "100 MHz radio: 3 m", "440 Hz sound: 0.78 m", "Frequency set by the source"]
    },
    {
      id: 'wave-properties', title: 'Amplitude, Frequency, Period, Phase', tags: ['wave'],
      chain: ["Amplitude = height", "Wavelength = repeat length", "Frequency = cycles per second", "Period = 1 / f", "Phase = where in the cycle"],
      blurb: 'Okay, so these are the five numbers that describe literally any wiggle. Learn this friend group once and you can read sound, light, and EEG like a group chat.',
      detail: `Okay, so here is a pure sine wave (the smoothest, most well-behaved wiggle in town): y = A sin(2 pi f t + phi). Five characters, five personalities.

• <strong>Amplitude (A)</strong>: the maximum displacement from the middle. This is the drama queen. Bigger A, more energy, and energy goes as A squared, so she gets loud fast.
• <strong>Wavelength (lambda)</strong>: the distance for one full cycle. How long before the story repeats.
• <strong>Frequency (f)</strong>: cycles per second (Hz). How often the story repeats.
• <strong>Period (T)</strong>: the time for one cycle. Frequency's mirror twin: <strong>T = 1 / f</strong>.
• <strong>Phase (phi)</strong>: how far along the cycle you started. Two waves 180 degrees apart are total opposites, like rivals who never agree.

Real numbers, because the receipts matter:
• 10 Hz alpha brainwave: T = 0.1 s = 100 ms.
• 50 Hz mains hum: T = 20 ms.
• Concert pitch A4 = 440 Hz: T = 2.27 ms.
• Visible light, 5 x 10^14 Hz: T = 2 femtoseconds. Blink and you miss quadrillions of them.

Two kinds of speed that people love to mix up: the wave speed v (how fast the pattern moves) versus the speed of a single point in the medium (it just bobs up and down). Rumor speed is not the same as how fast any one gossiper nods.

Energy and amplitude, the juicy bit: double the amplitude and you get 4x the energy and intensity. That is why a bigger ocean swell is MUCH more dangerous than it looks.

Phase is where the real drama starts when waves meet. Two identical waves in phase add up (double amplitude). In opposite phase they cancel. Hold that thought, interference is coming and it is spicy.

Angular frequency omega = 2 pi f links waves to circles: a point going around a circle, seen from the side, is a sine wave. A merry-go-round, filmed from the edge, is secretly a wave.`,
      memory: 'A, lambda, f, T, phi: Amplitude is the height (the drama), wavelength is the distance, frequency is how often, period is how long, phase is where you walked in on the story.',
      examTip: 'The tea: T = 1 / f is the single most used wave conversion. Keep it at your fingertips, especially when you flip between the time picture and the frequency picture.',
      facts: ["y = A sin(2 pi f t + phi)", "T = 1 / f", "Energy goes as A^2", "10 Hz = 100 ms period", "50 Hz = 20 ms period", "A4 = 440 Hz"]
    },
    {
      id: 'sound-waves', title: 'Sound', tags: ['wave'],
      chain: ["Vibration squeezes the air", "Pressure pulses travel", "Longitudinal wave", "Speed set by the medium", "Ear turns it into signals"],
      blurb: 'Okay, so sound is just air getting squished and stretched in a pattern that travels, like a very crowded subway car shoving each other. And it cannot cross a vacuum, because gossip needs people.',
      detail: `Okay, so something vibrates (a speaker cone, your vocal cords) and shoves the air around. It makes regions of high pressure (<strong>compressions</strong>, everyone packed in tight) and low pressure (<strong>rarefactions</strong>, everyone spread out). That pattern travels outward. It is a <strong>longitudinal</strong> wave, the squeeze and stretch kind we just met.

Speed of sound, aka how fast the rumor moves:
• Air at 20 C: <strong>343 m/s</strong> (about 1,235 km/h). Rises about 0.6 m/s per degree C.
• Water: about 1,480 m/s.
• Steel: about 5,000 to 6,000 m/s.
Plot twist: sound is faster in stiffer, less dense things. Steel beats air by a mile. And in a vacuum? Nobody to pass the gossip, so no sound at all.

Thunder trick: count the seconds between lightning and thunder, divide by 3, and you get kilometers. 6 s = 2 km. Free gossip radar.

Human hearing: about <strong>20 Hz to 20,000 Hz</strong>, best around 2 to 5 kHz. The range shrinks with age (and loud music, sorry).
• Below 20 Hz: infrasound (elephants, earthquakes). Above 20 kHz: ultrasound (bats, medical imaging at 2 to 15 MHz).

The three-person cast of a sound: Pitch = frequency. Loudness = amplitude. Timbre = the mix of harmonics (the reason a violin and a flute playing the same A sound totally different).

Echo is just sound coming back with the news. Sonar and ultrasound scans time the echo: distance = v x t / 2 (divide by 2 because it went there AND back). Medical ultrasound in tissue: v is about 1,540 m/s, so an echo returning after 65 us came from 5 cm deep.`,
      memory: 'Sound = a rumor in the air. It needs air (or water, or steel) to spread. In space, nobody can hear you gossip.',
      examTip: 'The tea: sound is FASTER in water and steel than in air, the opposite of what people guess. Stiffness beats density.',
      facts: ["Air: 343 m/s at 20 C", "Water: about 1480 m/s", "Hearing: 20 Hz to 20 kHz", "Pitch = frequency", "Needs a medium", "Echo distance = v t / 2"]
    },
    {
      id: 'intensity-decibels', title: 'Intensity and Decibels', tags: ['wave'],
      chain: ["Intensity = power per area", "Ear spans a huge range", "Use a log scale", "dB = 10 log10(I / I0)", "+10 dB = 10x the intensity"],
      blurb: 'Okay, so your ear handles a trillion-fold range of loudness, which is wild, so we use a log scale to keep the numbers from getting out of hand. Every +10 dB is a sound ten times stronger.',
      detail: `Okay, so <strong>intensity (I)</strong> = sound power per unit area (W/m^2). The further you stand from the source, the weaker it gets, like a rumor thinning out as it spreads. It drops like <strong>1 / r^2</strong>: double the distance, one quarter of the intensity.

The quietest sound a good ear can detect: I0 = <strong>10^-12 W/m^2</strong>. The pain threshold: about 1 W/m^2. That is a factor of 10^12. A trillion. Your ear is a ridiculously talented eavesdropper.

Nobody wants to write twelve zeros, so we use <strong>decibels</strong>: <strong>dB = 10 log10(I / I0)</strong>.
• 0 dB: threshold of hearing.
• 30 dB: whisper. 60 dB: conversation. 85 dB: heavy traffic. 110 dB: rock concert. 120 dB: pain threshold. 140 dB: jet at close range.

Rules of thumb, the cheat codes:
• <strong>+10 dB = 10x intensity</strong>. +3 dB is about double. +20 dB = 100x.
• People hear +10 dB as about twice as loud.
• Plot twist: two identical 60 dB sources together make 63 dB, not 120. Logs are sneaky like that.

Safety, no joke: prolonged exposure to about 85 dB or more can damage hearing over time. Every +3 dB halves the safe time (about 8 hours at 85 dB, 4 h at 88 dB, 2 h at 91 dB). Your ears do not grow back.

Doubling the distance: intensity falls to 1/4, which is -6 dB.

Decibels also gossip their way into electronics: gain in dB = 20 log10(V_out / V_in) for voltage. An amplifier with a gain of 1,000 is 60 dB. A CMRR of 100 dB means rejecting by a factor of 100,000.`,
      memory: 'Decibels = counting zeros. Every 10 dB adds one more zero to the intensity ratio, like another digit on a very exaggerated rumor.',
      examTip: 'The tea: dB is a ratio, not a unit with absolute meaning. And power uses 10 log, while voltage or amplitude uses 20 log (because power goes with the square).',
      facts: ["dB = 10 log10(I/I0)", "I0 = 10^-12 W/m^2", "+10 dB = 10x intensity", "+3 dB about double", "Doubling distance = -6 dB", "85 dB for 8 h is the safe limit"]
    },
    {
      id: 'superposition-interference', title: 'Superposition and Interference', tags: ['wave'],
      chain: ["Waves just add up", "In phase: bigger", "Opposite phase: cancel", "Two close pitches: beats", "Noise-cancelling uses it"],
      blurb: 'Okay, so waves do not fight when they meet, they just walk straight through each other like polite ghosts. While they overlap, you simply add the heights. Then the drama begins.',
      detail: `Okay, so <strong>superposition</strong>: when two waves meet, the result at each point is the sum of both. And here is the polite part: after they pass, each one carries on completely unchanged. No grudges.

• <strong>Constructive</strong>: peaks meet peaks, the two rumors team up and the amplitude adds. Path difference = a whole number of wavelengths.
• <strong>Destructive</strong>: peak meets trough and they cancel. Path difference = a half-wavelength (or 1.5, 2.5...). Total rivalry, total silence.

Noise-cancelling headphones are the juiciest application. A microphone hears the outside rumble, then a chip creates the <strong>opposite</strong> wave and plays it into your ear. Peak plus trough equals silence. It works best on steady low-frequency noise, like engines.

<strong>Beats</strong>: two tones close in frequency, say 440 Hz and 444 Hz, drift in and out of phase like two friends walking at slightly different speeds. You hear a throbbing at the difference: <strong>444 - 440 = 4 beats per second</strong>. Piano tuners listen for beats to tune strings. The throbbing slows to zero when the strings match, and then everyone agrees.

Two speakers playing the same tone: walk around the room and you find loud spots and quiet spots (dead spots). Concert halls are designed to avoid those, because nobody pays to sit in the dead zone.

In EEG and signals: two sine waves near the same frequency add up into a waxing and waning shape (an envelope). That is the spindle look in sleep EEG, and also why a band-pass filter output shows "bursts".

Thin soap bubbles show rainbow colors because light reflecting from the front and back surfaces interferes, with the thickness picking which color gets cancelled. A bubble is basically a very pretty feud.`,
      memory: 'Waves overlapping = two voices singing. Same note, same timing: loud. Same note, opposite timing: silence, awkward.',
      examTip: 'The tea: interference is not waves destroying energy. The energy is redistributed. Dark places have less, bright places have more, and the total is conserved. Nothing vanishes, it just gossips elsewhere.',
      facts: ["Add the displacements", "Constructive: whole wavelengths apart", "Destructive: half wavelength apart", "Beats = |f1 - f2|", "444 vs 440 Hz = 4 beats/s", "Noise cancelling = anti-phase"]
    },
    {
      id: 'resonance-standing-waves', title: 'Resonance and Standing Waves', tags: ['wave'],
      chain: ["Everything has natural frequencies", "Push at that rate", "Amplitude builds up", "Waves reflect and overlap", "Standing waves fit the string"],
      blurb: 'Okay, so push a swing at just the right rhythm and a tiny shove builds into a giant arc. That is resonance, the ultimate hype man, and every instrument depends on it.',
      detail: `Okay, so everything has a favorite rhythm. That is its <strong>natural frequency</strong>: the rate at which it likes to oscillate. A pendulum of length L: f = (1 / 2 pi) sqrt(g / L). A 1 m pendulum: T = 2 pi sqrt(1/9.81) = <strong>2.0 s</strong>.

<strong>Resonance</strong>: drive a system at its natural frequency and the amplitude grows enormously. Each push adds to the motion instead of fighting it. It is the gossip equivalent of everyone yelling the same rumor at exactly the right beat.
• Pushing a swing, a wine glass shattering from a loud sung note, a radio dial tuning in a station, MRI machines (nuclei resonate in a magnetic field).

<strong>Standing waves</strong>: reflected waves overlap to create a pattern that does not travel at all. It just stands there and vibrates, like a rumor stuck in a loop. Points that never move are <strong>nodes</strong> (the calm ones), points of maximum motion are <strong>antinodes</strong> (the drama queens).

A string fixed at both ends (length L, wave speed v) only supports certain frequencies, because only certain shapes fit:
<strong>f_n = n v / (2 L)</strong>, n = 1, 2, 3...
• n = 1 is the <strong>fundamental</strong>. n = 2, 3, ... are the harmonics (overtones).
• A guitar string, L = 0.65 m, v = 286 m/s: f1 = 286 / 1.3 = <strong>220 Hz</strong> (an A). Press a finger to shorten L and the pitch goes up.

Tubes: an organ pipe open at both ends has the same family. Plot twist: a pipe closed at one end only has odd harmonics, which is why clarinets sound hollow.

A myth correction, because the internet lies: the 1940 Tacoma Narrows Bridge collapse is often blamed on simple resonance. It was actually wind-driven <strong>aerodynamic flutter</strong>, a related feedback effect.

Why does it matter? Anything with a resonance can ring: buildings in earthquakes, wing flutter, microphones, and electronic filters (RLC circuits).`,
      memory: 'Resonance = pushing a kid on a swing at the right rhythm. Standing wave = a rope shaken so only the perfect shapes survive and everything else gets voted off.',
      examTip: 'The tea: standing wave pitches go as 1 / L. Halve the string length and you double the frequency (go up an octave).',
      facts: ["f_n = n v / (2L)", "Nodes and antinodes", "Guitar string 220 Hz example", "Resonance builds amplitude", "Closed pipe: odd harmonics only", "Tacoma was flutter"]
    }
  ]
},
{
  id: 'wff', icon: '📡', title: 'Waves, Fields & Frequency (Deeper Layer)',
  subtitle: 'Doppler, fields, Fourier and the frequency ladder. The same ideas show up in radio, light and brainwaves.',
  concepts: [
    {
      id: 'doppler-effect', title: 'The Doppler Effect', tags: ['wave'],
      chain: ["Source moves toward you", "Waves get squeezed", "Frequency goes up", "Moving away: it drops", "Radar and ultrasound use it"],
      blurb: 'Okay, so why does an ambulance go "neeee-ooowww" as it passes? Same siren the whole time. Plot twist: the siren never changed, only what reaches your ear did.',
      detail: `Okay, so when a source moves toward you, each wave crest is emitted a little closer than the last one, so the crests arrive bunched up: <strong>higher frequency</strong>. Moving away: stretched out, <strong>lower frequency</strong>. The gossip arrives in a rush, then trails off.

For a moving source and a still listener: <strong>f' = f x v / (v +/- v_s)</strong> (minus when approaching).

Example: siren at 700 Hz, ambulance at 30 m/s, sound at 343 m/s:
• Approaching: f' = 700 x 343 / (343 - 30) = <strong>767 Hz</strong>.
• Receding: f' = 700 x 343 / (343 + 30) = <strong>644 Hz</strong>.
The pitch drops by 123 Hz at the moment it passes. That is the "ooowww".

Light does it too (redshift and blueshift). Distant galaxies are red-shifted, meaning they are moving away from us. The universe is basically ghosting us. This is how Edwin Hubble found the universe is expanding (1929).

Where the Doppler tea gets used:
• <strong>Police radar</strong>: bounces a microwave off your car and measures the shift to get your speed. Busted.
• <strong>Doppler ultrasound</strong>: blood flow speed in vessels and fetal heart checks.
• <strong>Weather radar</strong>: wind speed in storms.
• <strong>Exoplanet hunting</strong>: a star wobbles slightly because of its planet, shifting its color by tiny amounts. The planet cannot hide its tugging.

Rule for small speeds: fractional shift = v / c (light) or v / v_sound. A car at 30 m/s shifts light by only 10^-7, so you need delicate instruments to catch it.`,
      memory: 'Doppler = a crowd squeezing together as they run at you (high pitch), spreading out as they run away (low pitch).',
      examTip: 'The tea: the source\'s own pitch does not change. Only what the listener receives does. The driver on the ambulance hears the true 700 Hz.',
      facts: ["Approaching: higher frequency", "Receding: lower frequency", "700 Hz at 30 m/s: 767 and 644 Hz", "Hubble 1929: redshift", "Radar and ultrasound use it", "Shift = v / c for light"]
    },
    {
      id: 'fields-concept', title: 'What a Field Is', tags: ['em', 'mech'],
      chain: ["Forces act at a distance", "Invent a map of influence", "A field has a value everywhere", "Charges and masses read the map", "Field carries energy"],
      blurb: 'Okay, so how does the Sun pull the Earth through empty space with no rope? The physicist answer: space itself carries a map of forces, and objects just follow the map like obedient gossips.',
      detail: `Okay, so Newton's gravity worked great, but it felt spooky: how does one thing tug on another without touching? Action at a distance, no strings attached. The modern answer is a <strong>field</strong>: a number (or arrow) assigned to every point in space that tells you what force a test object would feel there.

The three big ones:
• <strong>Gravitational field</strong> g = F / m (N/kg, same as m/s^2). Near Earth: 9.81 N/kg pointing down.
• <strong>Electric field</strong> E = F / q (N/C or V/m). Points the way a positive charge would be pushed.
• <strong>Magnetic field</strong> B (tesla, T). Acts on moving charges only. It ignores the lazy ones.

Picture field lines: arrows showing direction, and closer lines mean a stronger field. Electric field lines start on + and end on -. Magnetic field lines form closed loops, no beginning, no end.

Why bother with this map idea?
• Fields have energy and can <strong>carry waves</strong>. Shake a charge and a ripple of E and B spreads out at the speed of light: that is radio and light. Remember waves? Same gossip, new medium.
• Plot twist: fields obey a speed limit. If the Sun vanished, Earth would keep orbiting for 8 minutes before the gravity change arrived, since gravity propagates at c too (and gravity waves were measured in 2015).

Real numbers on field strength: Earth's magnetic field is about 25 to 65 microtesla (50 uT typical). A fridge magnet: about 5 mT. An MRI: 1.5 to 3 T. Your brain's magnetic field (MEG): about 100 femtotesla, around a billion times weaker than Earth's. Your thoughts whisper.

Superposition holds here too: fields from many sources simply add (as vectors). Everybody's influence stacks up.`,
      memory: 'A field is a weather map for forces. Every spot has a number. Drop a charge or a mass there and it reads the local weather and reacts.',
      examTip: 'The tea: field = force per unit (mass, charge). Always divide the force by the thing you tested with. That is how you get a property of space, not of the test object.',
      facts: ["g = F/m", "E = F/q", "B measured in tesla", "Earth's B about 50 uT", "MRI 1.5 to 3 T", "Brain MEG about 100 fT"]
    },
    {
      id: 'fourier-physics', title: 'Fourier: Every Wave Is a Chord', tags: ['wave', 'bci'],
      chain: ["Any wiggle", "Equals many sines added", "Each has its own frequency", "Spectrum lists them", "Timbre, color and brainwaves all fit"],
      blurb: 'Okay, so Fourier\'s big reveal: any complicated wave is just a recipe of pure sine waves. Physics, music and EEG all run on this one secret ingredient list.',
      detail: `Okay, so <strong>Fourier's theorem</strong> says any reasonably behaved repeating signal equals a sum of sine waves at multiples of a base frequency:
<strong>signal = sum of A_n sin(2 pi n f t + phi_n)</strong>.

Listing how big each A_n is = the <strong>spectrum</strong>. It is the ingredient label on the smoothie.

Music: a violin and a flute both play A4 = 440 Hz, but with different harmonic recipes (880, 1320 Hz... in different amounts). Same pitch, different <strong>timbre</strong>. Same headline, different gossip style.

Shapes, aka the famous recipes:
• Square wave = odd harmonics only, amplitudes 1, 1/3, 1/5, ... Add 5 to 10 of them and it already looks like a square.
• Sawtooth = all harmonics with 1/n amplitudes.
• A short click or spike = a wide smear of all frequencies. Plot twist: the quick gossip needs the biggest crowd.

Non-repeating signals use the <strong>Fourier transform</strong> (the FFT is the fast way on computers, the speed-gossip version).

Why physics cares:
• Light through a prism: the spectrum of colors.
• Radio: stations sit on different frequencies, a tuner picks one.
• Circuits: filters act on frequencies one at a time. Waves of different frequencies do not mix in linear systems, so you can handle each separately, like interviewing witnesses one by one.
• EEG: a messy trace is a sum of delta, theta, alpha, beta waves, and the spectrum shows them separately.

Key link to time: a signal that is short in time must be spread out in frequency. A long pure tone has a thin spike. That is the next concept, and it is a good one.`,
      memory: 'A smoothie can be unmixed into its fruits. Fourier is the lab test that lists every fruit and how much of each went in.',
      examTip: 'The tea: sharp corners and spikes need lots of high frequencies. A smooth signal needs only a few low ones. That is why filtering "rounds" edges.',
      facts: ["Any wave = sum of sines", "Spectrum = amplitude per frequency", "Square wave: odd harmonics, 1/n", "Timbre = harmonic recipe", "FFT = fast Fourier transform", "Spikes need wide spectra"]
    },
    {
      id: 'time-frequency-tradeoff', title: 'The Time-Frequency Trade-off', tags: ['wave', 'bci', 'quantum'],
      chain: ["Short burst in time", "Wide spread in frequency", "Long wave train", "Narrow frequency", "Cannot have both"],
      blurb: 'Okay, so you cannot know exactly WHEN a wave happened and EXACTLY what frequency it had. Plot twist: this is not a tech problem, it is just math being rude.',
      detail: `Okay, so here is the catch. A wave that lasts a short time <strong>cannot</strong> have a very sharp frequency. The product is bounded:

<strong>delta f x delta t is at least about 1 / (4 pi)</strong> (in the right units; for practical use, delta f is about 1 / delta t).

Real numbers:
• A 1-second tone: frequency uncertain by about 1 Hz.
• A 0.1-second burst: about 10 Hz.
• A 0.01-second click: about 100 Hz, smeared widely.

To tell 9 Hz from 11 Hz you need a time window of at least 0.5 s. That is exactly the EEG window length rule, <strong>df = 1 / T</strong>. Want finer detail? Listen longer.

Examples of the trade-off in the wild:
• A radio station needs bandwidth. A faster data rate means a wider spread of frequencies.
• A musical note held longer sounds more "pure" than a staccato blip.
• A pulsed laser with femtosecond bursts has a huge range of colors.

The deep connection, and this is the juicy part: it is the same math as Heisenberg's <strong>uncertainty principle</strong> in quantum mechanics. Position and momentum are linked by waves in just the same way as time and frequency. Quantum particles ARE waves, so they inherit the trade-off. The universe is not hiding things, it just cannot give you both.

Brain interface angle: if you want an alpha-power estimate updated every 0.25 s, you can only resolve frequencies to about 4 Hz, which blurs alpha (8 to 12) into its neighbors. You must choose: speed or sharpness. Pick your gossip: fast or accurate.`,
      memory: 'Like a photo: a fast shutter freezes the moment but blurs the colors; a slow shutter gets true colors but blurs the motion.',
      examTip: 'The tea: zero-padding an FFT does not fix this. Better resolution only comes from longer recordings. No clever math beats the trade-off.',
      facts: ["delta f is about 1 / delta t", "1 s gives about 1 Hz resolution", "0.25 s gives about 4 Hz", "Same math as Heisenberg", "Radio data rate needs bandwidth", "Cannot cheat it with padding"]
    },
    {
      id: 'frequency-ladder', title: 'The Frequency Ladder', tags: ['wave', 'light'],
      chain: ["Brainwaves: 1 to 40 Hz", "Sound: 20 to 20,000 Hz", "Radio: kHz to GHz", "Light: about 10^14 Hz", "Gamma: 10^19+ Hz"],
      blurb: 'Okay, so every wave in the universe sits on one big ladder, from a slow brain ripple all the way to gamma rays. The rungs are just frequency, and c = f x lambda ties each one to its size.',
      detail: `Okay, so all electromagnetic waves travel at <strong>c = 3 x 10^8 m/s</strong> in vacuum, so <strong>lambda = c / f</strong>. Let us climb the ladder and see who lives on each rung:

• <strong>EEG rhythms</strong>: 0.5 to 100 Hz. (Not EM radiation, just electrical activity, but the same math.)
• <strong>Mains power</strong>: 50 or 60 Hz. Wavelength 5,000 to 6,000 km! Your wall socket is a wave the size of a continent.
• <strong>Audio</strong>: 20 Hz to 20 kHz (sound waves, not EM).
• <strong>AM radio</strong>: about 0.5 to 1.7 MHz. lambda about 200 to 600 m.
• <strong>FM radio</strong>: 88 to 108 MHz. lambda about 3 m.
• <strong>Wi-Fi and microwave ovens</strong>: 2.4 GHz. lambda = 12.5 cm. (Ovens: 2.45 GHz is chosen because it excites water molecules. Your leftovers are being shaken to death, nicely.)
• <strong>Infrared</strong>: about 10^12 to 4 x 10^14 Hz. The heat you feel.
• <strong>Visible light</strong>: 4 to 7.5 x 10^14 Hz (lambda 750 nm red to 400 nm violet). The tiny slice we actually get to see.
• <strong>Ultraviolet</strong>: sunburn. <strong>X-rays</strong>: 10^17 to 10^19 Hz. <strong>Gamma</strong>: above that.

Plot twist on why higher means scarier: energy per photon rises with frequency, <strong>E = h f</strong>. That is why UV burns you and radio does not. A UV photon has enough energy to break chemical bonds, a radio photon has about a billion times less. Radio is a gentle whisper, UV is a slap.

Antenna rule of thumb: a good antenna is about lambda / 4 long. A 2.4 GHz Wi-Fi antenna: about 3 cm. An FM antenna: about 75 cm.

Remember this ladder and a lot of strange technologies suddenly make sense.`,
      memory: 'Low frequency = long and gentle (radio). High frequency = short and punchy (gamma). The rungs are the same wave dressed for different parties.',
      examTip: 'The tea: frequency stays fixed when a wave changes medium. So use frequency to label a wave, not wavelength.',
      facts: ["lambda = c / f", "FM: 88 to 108 MHz", "Wi-Fi 2.4 GHz: lambda 12.5 cm", "Visible: 400 to 750 nm", "E = h f", "Antenna about lambda/4"]
    }
  ]
},
{
  id: 'bci', icon: '🧠', title: 'BCI & Neural Encoding',
  subtitle: 'Physics of the brain: why neurons are circuits, why EEG is weak, and how many bits can come out.',
  concepts: [
    {
      id: 'neuron-circuit-nernst', title: 'The Neuron as a Circuit', tags: ['bci', 'em'],
      chain: ["Membrane = capacitor", "Ion channels = resistors", "Ion gradients = batteries", "Nernst sets each battery", "RC time constant about 10 ms"],
      blurb: 'Okay, so plot twist: your fancy brain cell is just a tiny wet circuit. Everything you learned in the electronics section? The neuron has been doing it the whole time, no credit given.',
      detail: `Okay, so here is the tea on the cell membrane. It is a thin insulator (about 5 nm) sandwiched between two conducting fluids. Two conductors, one insulator in the middle? That is literally a <strong>capacitor</strong>. Typical: about <strong>1 uF per cm^2</strong>.

Ion channels are the gossips of the membrane, letting stuff through or not. In circuit terms they are <strong>resistors</strong> (conductances). And the ion concentration differences? Those are <strong>batteries</strong>, each one charged up and holding a grudge.

Every ion has its own battery voltage, called the <strong>Nernst potential</strong> (jargon alert: it is the voltage where an ion's urge to diffuse is exactly balanced by the electric pull back):
<strong>E = (R T / z F) ln([out] / [in])</strong>. At body temperature (37 C), R T / F = 26.7 mV.
• Potassium, the homebody: z = 1, [out] = 5 mM, [in] = 140 mM: E_K = 26.7 x ln(5/140) = 26.7 x (-3.33) = <strong>-89 mV</strong>.
• Sodium, the one who wants IN: [out] = 145, [in] = 12: E_Na = 26.7 x ln(12.1) = <strong>+67 mV</strong>.

At rest the membrane is mostly leaky to K+, so the voltage hangs out near -70 mV (a bit above E_K). Then comes the spike. Na+ channels fly open and the voltage lunges toward E_Na. Drama!

Now the passive response, aka how fast the cell reacts to gossip: the membrane has a time constant <strong>tau = R_m x C_m</strong>, typically about 10 to 20 ms. Inputs get smoothed and summed over that window. It is an RC low-pass filter, same equation as in electronics: fc = 1 / (2 pi tau) = about 10 to 15 Hz for tau = 10 to 16 ms.

History time: Hodgkin and Huxley turned this circuit view into equations in 1952 (squid giant axon, yes, a squid) and shared the 1963 Nobel prize. Every neuron simulator today is a descendant of their model.`,
      memory: 'A neuron is a leaky capacitor with a few grumpy batteries attached. Physics 101 circuits, wearing a biological costume to the party.',
      examTip: 'The Nernst potential tells you where each ion WANTS the membrane voltage to go. The channel resistances decide how loud each battery gets to shout in the vote.',
      facts: ["Membrane about 1 uF/cm^2", "E_K about -89 mV", "E_Na about +67 mV", "RT/F = 26.7 mV at 37 C", "tau about 10 to 20 ms", "Hodgkin-Huxley 1952"]
    },
    {
      id: 'dipoles-volume-conduction', title: 'Dipoles and Volume Conduction', tags: ['bci', 'em'],
      chain: ["Active synapse = current source", "Return current = sink", "Pair = dipole", "Field falls fast with distance", "Head tissue smears it"],
      blurb: 'Why is EEG so weak and blurry? Because every active patch of brain is a tiny battery with two poles whispering from far away, and the head is a terrible place to whisper through.',
      detail: `Okay, so picture a synapse getting excited. Current pours into a dendrite there, then has to flow back out somewhere else along the cell. A source and a sink, right next to each other, like a couple who cannot stop arguing in the same room. That pair is an <strong>electric dipole</strong> (jargon: two opposite charges or currents close together).

The physics of a dipole:
• The potential falls as <strong>1 / r^2</strong> (a lonely single charge only falls as 1 / r). Move twice as far, get one quarter of the signal. Gossip fades fast.
• Dipoles pointing the same way add up. Opposite ones cancel each other out. That is why aligned pyramidal cells (the tall, neat, all-facing-one-direction neurons) matter, and why you need tens of thousands of them firing in sync before the scalp hears anything.

Then the signal has to run the gauntlet through layers that blur it:
• Brain, then cerebrospinal fluid (very conductive, a smooth talker), then the <strong>skull</strong>, a terrible conductor (conductivity roughly 0.01 S/m, many times lower than the brain or scalp), then the scalp.
• Plot twist: the skull spreads current sideways, smearing sources over several centimeters. So spatial resolution is poor, but time resolution is superb.

Real numbers: a cortical patch of a few cm^2 gives about 10 to 100 uV at the scalp. Muscle (EMG) can scream at 1,000 uV. Eye blinks come in at 100 to 200 uV, the loud neighbors of the whole party.

Now the juicy puzzle, the inverse problem: given the voltages on the scalp, which sources caused them? There are infinite answers. EEG "source localization" needs extra assumptions, and accuracy is typically around 1 to 3 cm.

Hardware consequence: the amplifier must have an input noise below about 1 uV, a high input impedance, and great common-mode rejection (ignoring whatever hits both electrodes equally), because the signal is tiny and everything else is huge.`,
      memory: 'A dipole is a battery with two ends. From far away you only catch the weak leftover field of the pair, and the skull is frosted glass standing in front of it.',
      examTip: 'Time resolution is good because electricity moves instantly. Spatial resolution is bad because the head is a lumpy, leaky conductor. Remember BOTH halves of the gossip.',
      facts: ["Dipole potential falls as 1/r^2", "Aligned dipoles add up", "Skull is a poor conductor", "Scalp EEG about 10 to 100 uV", "Source localization is ill-posed", "Accuracy about 1 to 3 cm"]
    },
    {
      id: 'eeg-lowpass-physics', title: 'Why EEG Is Slow and 1/f', tags: ['bci', 'wave'],
      chain: ["Dendrites smooth spikes", "Tissue acts as low-pass", "Fast activity cancels", "Power falls roughly as 1/f", "Rhythms ride on top"],
      blurb: 'Your head is a bouncer that only lets the slow stuff through. That is why the scalp hears lazy rhythms and almost nothing above about 100 Hz.',
      detail: `Okay, so why does EEG look so slow and sleepy? Let us go through the suspects.
• Individual spikes last 1 ms and are scattered all over in time. They never line up, so they average out and cancel before reaching the scalp.
• Synaptic potentials (the slower voltage bumps at synapses) last tens of milliseconds, overlap, and stack up. They are the loud ones, and they dominate what EEG sees.
• Dendrites and tissue behave like RC networks that smooth fast changes. That is low-pass filtering, same as in electronics.
• Distance and the skull squash high frequencies even harder.

The tea: scalp power falls with frequency roughly as <strong>1 / f</strong> (the "pink noise" spectrum, with an exponent often between 1 and 2). Every doubling of frequency costs you a chunk of power. On a log-log plot it is a falling straight line, and rhythms like alpha show up as <strong>bumps above the line</strong>, like someone standing on a chair at the party.

Practical numbers:
• Most useful EEG is under 40 Hz. Gamma (30 to 100 Hz) is tiny, a few uV or less.
• Muscle activity (EMG) lives at 20 to 300 Hz and has a flat-ish spectrum. So above about 30 Hz it basically drowns out the weak 1/f brain signal, the loudmouth at the table.
• Intracranial electrodes (inside the skull, no bouncer) see strong gamma and high-frequency activity that scalp EEG cannot.

Design consequences for your hardware:
• Sampling 250 Hz is usually enough.
• The noise floor above 40 Hz does not matter much, so a low-pass at 40 to 100 Hz is fine.
• Plot twist at the other end: slow drift near 0 Hz is large, so you need a high-pass at 0.1 to 1 Hz.

Easy picture: the head is a thick wall. Bass (low frequencies) passes through, treble does not.`,
      memory: 'The skull is the wall at a party. You hear the bass thumping through, but never the lyrics.',
      examTip: 'When judging a peak in an EEG spectrum, look above the 1/f background, not at the raw value. Alpha is a bump, not a mountain.',
      facts: ["Spectrum about 1/f", "Spikes cancel at the scalp", "Synaptic potentials dominate", "EMG swamps above about 30 Hz", "Most EEG under 40 Hz", "Scalp is a low-pass filter"]
    },
    {
      id: 'meg-squid', title: 'MEG: Listening to Magnetic Brain Fields', tags: ['bci', 'em'],
      chain: ["Currents make magnetic fields", "Fields pass through the skull", "Ultra-sensitive sensors", "SQUIDs or OPMs", "Needs shielding"],
      blurb: 'Every electric current makes a magnetic field, even in your brain. Plot twist: it is about a billion times weaker than the Earth\'s, and we can STILL eavesdrop on it.',
      detail: `Okay, so remember: a current makes a magnetic field (Ampere, Biot-Savart). Neural currents leak tiny fields outside the head, about <strong>10 to 1,000 femtotesla</strong> (jargon: 1 fT = 10^-15 T, which is absurdly small).

For scale:
• Earth's field: about 50 microtesla = 5 x 10^-5 T. The brain's MEG signal is around 5 x 10^8 (hundreds of millions) times weaker. Whisper next to a jet engine.
• A passing truck or elevator makes magnetic noise millions of times larger than the brain. Rude.

So <strong>MEG</strong> (magnetoencephalography, listening to the brain's magnetic fields) needs a fancy setup:
• <strong>SQUIDs</strong> (superconducting quantum interference devices) cooled to about 4 K with liquid helium. They can detect flux changes of a fraction of a flux quantum. Diva sensors, but they work.
• A <strong>magnetically shielded room</strong> (layers of mu-metal and aluminum), costing many thousands to millions of euros. A silent library for magnets.
• Newer <strong>OPMs</strong> (optically pumped magnetometers) work at room temperature and can be worn in a helmet, cutting cost. The budget-friendly cousin.

Why bother, if EEG is cheap?
• Magnetic fields are <strong>not smeared by the skull</strong> the way electric potentials are, so spatial resolution is better (about 5 to 10 mm for good sources).
• MEG mostly sees currents tangential to the scalp (sulci walls, the folds of the brain), while EEG sees both radial and tangential. They gossip about different things, so they complement each other.

Both measure the same neurons, so both need synchronized crowds: about 50,000 to 100,000 neurons in a patch of a few mm^2 to make a detectable signal.`,
      memory: 'Electric signals are like hearing through the wall. Magnetic is a hyper-sensitive microphone the wall barely affects, but you need a dead-silent library to use it.',
      examTip: 'MEG is not "better EEG". It is a different view: less blur from the skull, but costly and sensitive to tangential sources only.',
      facts: ["Brain fields about 10 to 1000 fT", "Earth's field about 50 uT", "SQUID at about 4 K", "OPM works at room temperature", "Needs magnetic shielding", "Skull does not blur magnetic fields"]
    },
    {
      id: 'shannon-bci-bits', title: 'Shannon: How Many Bits Can a Brain Send?', tags: ['bci', 'wave'],
      chain: ["Channel has bandwidth B", "And a signal-to-noise ratio", "C = B log2(1 + SNR)", "EEG gives a few bits/s at best", "Real BCIs get far less"]
,
      blurb: 'Shannon\'s formula is the speed limit of any noisy channel, and nobody gets to cheat it. The gap between that limit and today\'s BCIs? That is the whole drama of the field.',
      detail: `Okay, so Claude Shannon (1948) proved the ultimate cap. A channel with bandwidth B (Hz, how wide the pipe is) and signal-to-noise ratio SNR (as a power ratio, signal vs the background chatter) can carry at most:
<strong>C = B x log2(1 + SNR)</strong> bits per second.

Example: a telephone line, B = 3,000 Hz, SNR = 1,000 (30 dB): C = 3000 x log2(1001) = <strong>about 30,000 bits/s</strong>. Dial-up modems hit exactly that wall and just sat there screaming.

Now apply it to EEG:
• B about 40 Hz of useful brain bandwidth.
• SNR near 1 (signal about as strong as the noise, the best case for a single sample): log2(2) = 1.
• C = 40 x 1 = <strong>about 40 bits/s</strong> at most. A theoretical ceiling.

And what do BCIs actually deliver? Brace yourself:
• Motor imagery: roughly 0.1 to 0.5 bits/s (a few to 20 bits/min).
• P300 speller: about 0.2 to 0.5 bits/s.
• SSVEP in lab conditions: about 1 to 2 bits/s (often 50 to over 100 bits/min).
• Implanted arrays, with many neurons: tens of bits per second, up to the equivalent of about 90 characters/min handwriting decoding.

So scalp BCIs run at 1 to 5% of the theoretical channel limit. Where did the rest go? Plot twist: the brain is not trying to send us clean digital symbols. We are guessing what it means, and each trial needs time, repetition and averaging.

Lesson from the tea: more SNR (better hardware) or more bandwidth (more electrodes, more invasive) raises the ceiling. A smarter decoder gets you closer to it. Nothing breaks the formula.`,
      memory: 'The Shannon limit is the speed limit on a noisy road. You can drive well below it, but never above it, and no cop is needed because physics enforces it.',
      examTip: 'SNR in the formula is a POWER ratio, not dB. Convert: SNR = 10^(dB/10). 30 dB is 1,000.',
      facts: ["C = B log2(1 + SNR)", "Shannon, 1948", "30 dB SNR = 1000", "EEG ceiling about 40 bits/s", "SSVEP about 1 to 2 bits/s", "Motor imagery about 0.1 to 0.5 bits/s"]
    }
  ]
},
{
  id: 'em', icon: '🧲', title: 'Electricity & Magnetism',
  subtitle: 'Charges, fields, circuits and the unification that gave us light.',
  concepts: [
    {
      id: 'charge-coulomb', title: 'Electric Charge and Coulomb\'s Law', tags: ['em'],
      chain: ["Two kinds: + and -", "Like repels, unlike attracts", "Charge comes in lumps (e)", "F = k q1 q2 / r^2", "Inverse square again"],
      blurb: 'Charge is matter\'s second personality, and it is the dramatic one. Gravity only pulls, but charge can attract AND repel, and it is about 10^36 times stronger.',
      detail: `Okay, so there are two types of charge: positive and negative. And the rule is pure high school drama: <strong>like charges repel, unlike attract.</strong>

Charge is <strong>quantized</strong> (jargon: it comes in whole chunks, no half-portions), whole multiples of the elementary charge <strong>e = 1.602 x 10^-19 C</strong>. Electron: -e. Proton: +e. (Quarks carry 1/3 and 2/3, but they are never seen alone, they only hang out in groups.)

Here comes <strong>Coulomb's law</strong>: <strong>F = k q1 q2 / r^2</strong>, with k = 8.99 x 10^9 N m^2/C^2.

Example: two 1 microcoulomb charges 10 cm apart: F = 8.99 x 10^9 x 10^-12 / 0.01 = <strong>0.9 N</strong>. About the weight of a small apple, from a pinch of charge. Tiny charge, real shove.

Now the juicy comparison with gravity between a proton and an electron in hydrogen: the electric force is about <strong>10^39 times</strong> stronger. So why does gravity win at large scale? Because big objects are neutral (positive and negative cancel). Charge fights, then everybody makes up and nets zero.

Conservation: net charge is never created or destroyed. Rub a balloon on your hair: electrons move from hair to balloon. It goes negative, the hair goes positive, and they cling to each other.

Conductors let charge flow (metals, salty water, you). Insulators do not (glass, plastic, dry air).

Static shock: shuffling in socks can build 3,000 to 10,000 V. You feel it from about 3 kV. Tiny charge, big voltage, harmless energy (millijoules). All bark, no bite.

Plot twist on units: a coulomb is HUGE. It is the charge of 6.24 x 10^18 electrons. And 1 A means 1 C per second.`,
      memory: 'Opposites attract, likes repel, and total charge is a closed bank account: it moves around between people but never appears from nothing.',
      examTip: 'Coulomb\'s law has the same shape as gravity (1 / r^2), but charge has two signs. So the force can push or pull, and it can cancel out.',
      facts: ["e = 1.602 x 10^-19 C", "k = 8.99 x 10^9", "F = k q1 q2 / r^2", "Electric force about 10^39 x gravity in H", "1 C = 6.24 x 10^18 electrons", "Charge is conserved"]
    },
    {
      id: 'field-potential-voltage', title: 'Electric Field and Voltage', tags: ['em'],
      chain: ["Field E = F / q", "Moving a charge costs energy", "Voltage = energy per charge", "V = U / q", "Field = voltage change per meter"],
      blurb: 'Voltage is the "height" of an electrical hill. Charges roll downhill, and the field is just how steep the gossip slope is.',
      detail: `Okay, so first the <strong>electric field E</strong>: it is the force per unit charge (N/C = V/m). Think of it as the "vibe" of a region of space, ready to shove any charge that walks in.

Then <strong>electric potential (voltage V)</strong> = potential energy per unit charge: <strong>V = U / q</strong>. Unit: volt, 1 V = 1 J/C.

Gravity analogy, because you already know that one:
• Height is voltage. Slope of the hill is the electric field. Ball is the charge.
• A uniform field E across a gap d gives a voltage difference <strong>V = E x d</strong>.

Real numbers:
• AA battery: 1.5 V. Wall outlet: 120 or 230 V. Lightning: about 10^8 V.
• Air breaks down (sparks) at about 3 x 10^6 V/m. A 1 cm gap sparks at about 30,000 V.
• Plot twist: across a neuron's membrane, 70 mV over 5 nm = 1.4 x 10^7 V/m. That is <strong>more than air can survive</strong>, and the cell handles it all day without a spark.

Energy: moving charge q through voltage V gives energy <strong>q V</strong>.
• An electron through 1 V gains 1.6 x 10^-19 J = 1 <strong>electronvolt (eV)</strong>. Handy unit for atoms and photons.
• A 1,000 V electron beam has electrons with 1 keV energy.

The tea about voltage: it is always a DIFFERENCE between two points (just like height needs a reference). The "ground" is the point we all agree to call zero.

EEG measures tens of microvolts between two scalp points. That is a field of only a few V/m inside the head, tiny but measurable.`,
      memory: 'Voltage is electrical altitude. Charges slide downhill from high V to low V, and the steeper the hill, the stronger the field.',
      examTip: 'Positive charges move toward LOWER voltage, negative charges toward HIGHER. Never forget the sign of the charge, it is the whole twist.',
      facts: ["V = U / q", "V = E d for a uniform field", "1 eV = 1.6 x 10^-19 J", "Air breakdown about 3 x 10^6 V/m", "Neuron membrane about 1.4 x 10^7 V/m", "Voltage is a difference"]
    },
    {
      id: 'current-resistivity', title: 'Current, Resistance and Resistivity', tags: ['em'],
      chain: ["Moving charge = current", "I = dQ / dt", "Resistance opposes it", "V = I R", "R = rho L / A"],
      blurb: 'Ohm\'s law is the backbone of electronics, and resistivity is the reason copper gets the wire job while glass gets stuck holding the window.',
      detail: `Okay, so <strong>current (I)</strong> = charge flow per second. 1 A = 1 C/s. Conventional current points the way + charges would go, which is opposite to the actual electron flow, because Franklin guessed wrong and we have all been stuck with it ever since.

Now <strong>Ohm's law: V = I R.</strong> Resistance R is in ohms (Ohm). Pressure, flow, narrowness, you know the drill.

For a wire: <strong>R = rho x L / A</strong>
• rho = resistivity (the material's personality), L = length, A = cross-section.
• Copper: rho = 1.7 x 10^-8 Ohm m. Aluminium: 2.8 x 10^-8. Glass: about 10^12 or more (a total snob). Human body (wet, salty): about 1 to 5 Ohm m for tissue.
• 10 m of 1 mm^2 copper wire: R = 1.7e-8 x 10 / 1e-6 = <strong>0.17 Ohm</strong>.

Power: <strong>P = I V = I^2 R = V^2 / R</strong>.
• A 230 V kettle at 2,300 W draws I = 10 A, so R = 23 Ohm.
• Plot twist on power lines: they run at high voltage (100 kV+) so the current is low, so the I^2 R loss is small. A 1,000x higher voltage means a million times less wire heating for the same power. Sneaky.

Current safety (rough guide, not medical advice): a few mA is felt, about 10 to 20 mA can make muscles lock so you cannot let go, and about 100 mA across the chest can be fatal. Current matters more than voltage, but voltage drives the current. Dry skin has 100 kOhm or more. Wet skin much less.

Juicy detail on why electrons crawl: in a copper wire carrying a few amps, the drift speed is just about 0.1 mm/s. Slower than a snail. Yet the signal travels near light speed, because the whole field sets all electrons moving together, like water in a full pipe. Push one end, the other end moves right away.`,
      memory: 'The pipe picture again: voltage is pressure, current is flow, resistance is narrowness. Long thin pipes complain more (R = rho L / A).',
      examTip: 'Heat loss is I squared R, so doubling the current QUADRUPLES the heating. That is why we send electricity at high voltage.',
      facts: ["I = dQ/dt", "V = I R", "R = rho L / A", "Copper: 1.7 x 10^-8 Ohm m", "P = I^2 R", "Electron drift about 0.1 mm/s"]
    },
    {
      id: 'dc-circuits', title: 'DC Circuits: Series, Parallel, Kirchhoff', tags: ['em'],
      chain: ["Series: same current", "Parallel: same voltage", "R_series = sum", "1/R_par = sum of 1/R", "Kirchhoff checks the books"],
      blurb: 'Two ways to hook things up. Series is a single road where one jam ruins everyone\'s day. Parallel gives the traffic extra lanes.',
      detail: `Okay, so <strong>series</strong> (one path): the same current flows through every part, everybody shares the same gossip chain. Resistances add: <strong>R = R1 + R2 + ...</strong>. If one part breaks, everything stops (old Christmas lights, the worst).

<strong>Parallel</strong> (branches): every branch sees the same voltage. <strong>1/R = 1/R1 + 1/R2 + ...</strong>. Plot twist: total resistance drops below the smallest branch. More roads, less jam. Two 100 Ohm resistors in parallel: <strong>50 Ohm</strong>. House sockets are in parallel so each device gets full voltage.

Two rules by Gustav Kirchhoff, the accountant of circuits:
• <strong>KCL (current law)</strong>: current in = current out at any junction (charge is conserved, nobody disappears).
• <strong>KVL (voltage law)</strong>: voltages around any closed loop sum to zero (energy is conserved, the books must balance).

Example: 12 V battery, 100 Ohm in series with a parallel pair of 100 Ohm and 100 Ohm (50 Ohm). Total R = 150 Ohm. I = 12 / 150 = <strong>0.08 A</strong>. Voltage across the 100 Ohm in series: 8 V. Across the parallel pair: 4 V. Each parallel branch carries 0.04 A.

Quick cameo from the Neuro course, the voltage divider: Vout = Vin R2 / (R1 + R2). It falls straight out of the series rules.

More tea: real batteries have an <strong>internal resistance</strong>, so voltage sags when you pull big current. A phone battery with 0.1 Ohm internal resistance delivering 2 A loses 0.2 V.

Tip: simplify in steps. Combine parallels, then series, until one resistor remains, then expand back out.`,
      memory: 'Series is a single-lane road, one jam blocks everyone. Parallel is many roads between the same two towns: more roads, less resistance.',
      examTip: 'Parallel resistance is always smaller than the smallest branch. If your answer is bigger, you added when you should have used reciprocals.',
      tryTip: 'Grab two bulbs and a battery and wire them in series, then in parallel. Parallel bulbs are brighter, and unscrewing one in parallel leaves the other still lit. Series? Lights out for both, drama.',
      facts: ["Series: R = R1 + R2", "Parallel: 1/R = 1/R1 + 1/R2", "Two 100 Ohm parallel = 50 Ohm", "KCL: current in = out", "KVL: loop sums to zero", "Batteries have internal resistance"]
    },
    {
      id: 'capacitors-physics', title: 'Capacitors and Stored Field Energy', tags: ['em'],
      chain: ["Two plates, a gap", "Charge builds up", "C = Q / V", "Energy = (1/2) C V^2", "Time constant tau = R C"],
      blurb: 'A capacitor stashes energy in the electric field between two plates. Your neuron\'s membrane is one, and so is your touchscreen. Small, quiet, everywhere.',
      detail: `Okay, so <strong>capacitance C = Q / V</strong> (farads, F). It is how much charge you can store per volt. Bigger C, bigger bucket.

Parallel plates: <strong>C = epsilon0 x A / d</strong>, epsilon0 = 8.85 x 10^-12 F/m.
• Bigger plates (A) or a smaller gap (d) means a larger C. Slip an insulator (a <strong>dielectric</strong>) between them and C rises by a factor kappa.

Energy stored: <strong>U = (1/2) C V^2</strong>.
• A 1,000 uF capacitor at 12 V: U = 0.5 x 0.001 x 144 = 0.072 J. A small energy, but released FAST, like a camera flash. Small tea, big splash.

Charging through a resistor: V(t) = V0 (1 - e^(-t / RC)). The <strong>time constant tau = R x C</strong>: after 1 tau, 63%; after 5 tau, 99%.
• 10 kOhm and 100 uF: tau = 1 s.

Plot twist for anyone who just learned resistors: capacitors in parallel add (C = C1 + C2). In series: 1/C = 1/C1 + 1/C2. Opposite of resistors. Rivals.

Where you find them:
• Power supply smoothing (big electrolytics).
• Filters, timing and radio tuning.
• Touchscreens: a finger changes the local capacitance, and your phone gossips about it.
• Neuron membranes: about 1 uF/cm^2 and the core of the cell's response time.
• Supercapacitors: farads of capacity, used for quick bursts.

The big secret: capacitors block DC and pass AC. A steady voltage stops the current once charged (bucket full, nothing more to say), while a changing voltage keeps pushing charge back and forth.`,
      memory: 'A capacitor is a tiny rechargeable bucket of charge. Fast to fill, fast to empty, bored by steady DC but obsessed with wiggles.',
      examTip: 'For capacitors, the rules are the reverse of resistors: parallel ADDS, series uses reciprocals.',
      facts: ["C = Q / V", "C = epsilon0 A / d", "U = (1/2) C V^2", "tau = R C", "Parallel adds", "Blocks DC, passes AC"]
    },
    {
      id: 'magnetism-force', title: 'Magnetism and the Magnetic Force', tags: ['em'],
      chain: ["Moving charge makes B", "B pushes moving charge", "F = q v B sin(theta)", "Force is sideways", "Wires and motors use it"],
      blurb: 'Magnetism is what electricity looks like when it is on the move. And the shove it delivers is always sideways, never along. A true backhanded push.',
      detail: `Okay, so magnets have two poles. Like poles repel, opposite attract, and <strong>you cannot cut a magnet to isolate one pole</strong>. Snap it in half and you just get two smaller magnets (no magnetic monopoles have ever been found, and people have looked hard).

Moving charges make magnetic fields. A current in a wire makes circular field lines around it (right-hand rule: thumb along current, fingers curl with the field).

Now the force on a moving charge: <strong>F = q v B sin(theta)</strong>. The direction is <strong>perpendicular</strong> to both v and B. Plot twist: the magnetic force does <strong>no work</strong>. It turns the charge, it never speeds it up.

A charge in a uniform field moves in a circle of radius <strong>r = m v / (q B)</strong>.
• Electron at 10^7 m/s in 1 mT: r = 9.1e-31 x 1e7 / (1.6e-19 x 1e-3) = <strong>5.7 cm</strong>. This is how old CRT TVs steered their beam, and how mass spectrometers sort ions.

Force on a current-carrying wire: <strong>F = B I L</strong>.
• 0.5 T, 2 A, 0.1 m of wire: F = 0.1 N. Stack up coils and you get an <strong>electric motor</strong>.

Numbers: Earth about 50 uT. Fridge magnet 5 mT. Neodymium magnet surface about 0.5 T. MRI 1.5 to 3 T. Neutron star: 10^8 T and beyond. Yes, the fridge magnet is the shy one.

Compasses line up with Earth's field because the planet's liquid iron core acts like a giant dynamo. The field shields us from the solar wind, and flips every few hundred thousand years on average (irregularly, because Earth is moody).

Since the magnetic force only changes direction, <strong>cyclotrons</strong> and the Large Hadron Collider use magnets to bend particles around a ring.`,
      memory: 'Magnetic force is a sideways shove. It can steer a charge but never speed it up, like a bumper car wall that only changes your direction.',
      examTip: 'Magnetic force does no work (F is always perpendicular to v), so it cannot change a charge\'s kinetic energy.',
      facts: ["F = q v B sin(theta)", "Perpendicular to v and B", "r = m v / (q B)", "F = B I L on a wire", "Earth's field about 50 uT", "No magnetic monopoles found"]
    },
    {
      id: 'induction-faraday', title: 'Electromagnetic Induction', tags: ['em'],
      chain: ["Changing magnetic flux", "Induces a voltage", "EMF = -d(flux)/dt", "Lenz: it opposes the change", "Generators and transformers"],
      blurb: 'Wiggle a magnetic field near a wire and electricity just shows up. This is how almost all the world\'s electricity gets made. Nature really hates change.',
      detail: `Okay, so <strong>Faraday's law</strong> (1831): a changing magnetic flux (jargon: how much field passes through a loop) induces an <strong>EMF</strong> (a voltage):
<strong>EMF = -N x d(Phi) / dt</strong>, with N turns and flux Phi = B A cos(theta).

Ways to change flux: move a magnet, change the field strength, change the loop's area, or rotate the loop.

Now the minus sign, aka <strong>Lenz's law</strong>: the induced current makes a field that <strong>opposes</strong> the change. Nature is a drama queen that refuses to be disturbed. It is also just energy conservation: you have to work to push a magnet into a coil.

Where it shows up:
• <strong>Generators</strong>: a coil spins in a magnetic field. Output is sinusoidal AC: 50 or 60 Hz = a coil making 50 or 60 turns per second.
• <strong>Transformers</strong>: two coils on iron. V2 / V1 = N2 / N1. A 230 V to 12 V adapter has about a 19:1 turn ratio. Only works with AC.
• <strong>Induction cooktops</strong>, <strong>wireless charging</strong>, <strong>guitar pickups</strong>, <strong>metal detectors</strong>.
• <strong>Eddy-current brakes</strong>: a magnet near a moving metal sheet slows it with no contact. Ghost brakes.

Example: a 100-turn coil of area 0.01 m^2 in a 0.5 T field, spinning at 50 Hz: peak EMF = N B A omega = 100 x 0.5 x 0.01 x 314 = <strong>157 V</strong>.

Unwanted induction, the gossip you did not ask for: a loop of wire near mains cables picks up 50 or 60 Hz hum. A big loop area means big pickup. That is why EEG electrode leads are <strong>twisted together</strong>, to cut the loop area, and why long dangling cables are bad news.

Why AC rules the grid: transformers can step voltage up for long-distance transmission and down for homes, and transformers need changing flux. DC could not join the party.`,
      memory: 'Induction: nature hates a change in magnetic flux and fights back with a current. That fight is the electricity you get at the socket.',
      examTip: 'Only CHANGING flux makes voltage. A magnet sitting still inside a coil makes nothing. The faster the change, the bigger the EMF.',
      facts: ["EMF = -N dPhi/dt", "Lenz: opposes the change", "Generators spin coils", "Transformers: V2/V1 = N2/N1", "Hum pickup grows with loop area", "Twist leads to cut pickup"]
    },
    {
      id: 'maxwell-em-waves', title: 'Maxwell and Electromagnetic Waves', tags: ['em', 'light'],
      chain: ["Charges make E fields", "Currents make B fields", "Changing B makes E", "Changing E makes B", "Self-sustaining wave at c"],
      blurb: 'Maxwell crammed electricity and magnetism into four equations and found that they predict light itself. One of the greatest "wait, WHAT?" moments in all of science.',
      detail: `Okay, so in the 1860s James Clerk Maxwell gathered everything known about electricity and magnetism into <strong>four equations</strong>. In plain gossip:
1. <strong>Gauss (electric)</strong>: electric charges make electric fields.
2. <strong>Gauss (magnetic)</strong>: no magnetic monopoles. Field lines are closed loops.
3. <strong>Faraday</strong>: a changing magnetic field makes an electric field.
4. <strong>Ampere-Maxwell</strong>: currents AND changing electric fields make magnetic fields.

Plot twist: that last part of #4 was Maxwell's own addition, and it was the key. A changing E creates a B, which creates a changing E again... Each one keeps feeding the other, and you get a wave that sustains itself and runs off at

<strong>c = 1 / sqrt(mu0 x epsilon0)</strong> = 1 / sqrt(1.257e-6 x 8.854e-12) = <strong>2.998 x 10^8 m/s</strong>.

And THAT is exactly the measured speed of light. Maxwell's jaw dropped: <strong>light is an electromagnetic wave.</strong> Heinrich Hertz made radio waves in 1887 and proved it.

What EM waves are like:
• Transverse: E and B perpendicular to each other and to the travel direction. In phase, with E / B = c.
• They need no medium. They travel through empty space.
• They carry energy (the Sun delivers about 1,360 W/m^2 above the atmosphere), and momentum (radiation pressure, about 5 microNewtons per m^2 on a perfect absorber at Earth's distance, used by solar sails).
• They are made by accelerating charges: an antenna drives electrons back and forth.

The whole electromagnetic spectrum, radio to gamma, is the same thing at different frequencies. And every phone, Wi-Fi router, microwave oven and TV runs on Maxwell.

Fun twist at the end: Maxwell's equations never mention a reference frame, and they contradicted Newtonian relativity. That tension led Einstein to special relativity in 1905. One equation set, one scandal, one revolution.`,
      memory: 'Four equations, one punchline: wiggle a charge and a ripple of E and B runs away at 300,000 km/s. We call it light.',
      examTip: 'Light is not special. Radio, microwaves, X-rays are all EM waves. The only difference is frequency, and therefore photon energy.',
      facts: ["Four Maxwell equations", "c = 1/sqrt(mu0 eps0)", "c = 2.998 x 10^8 m/s", "Hertz made radio waves in 1887", "Sunlight about 1360 W/m^2", "EM waves come from accelerating charges"]
    }
  ]
},
{
  id: 'light', icon: '🔆', title: 'Light & Optics',
  subtitle: 'How light bends, bounces, focuses and splits into rainbows.',
  concepts: [
    {
      id: 'nature-of-light', title: 'What Light Is and How Fast', tags: ['light'],
      chain: ["Light is an EM wave", "Also arrives in photons", "Speed c in vacuum", "Slower in glass and water", "Nothing goes faster"],
      blurb: 'Okay, so light is a double agent: a wave AND a particle. It also drives at the universe\'s speed limit, and plot twist, the Sun\'s light is already 8 minutes old when it hits your face. You are always reading old news.',
      detail: `Okay, so <strong>light</strong> is an electromagnetic wave (Maxwell figured that out) AND it shows up in little packets called <strong>photons</strong> (Einstein's tea). Which one is "true"? Both. It depends on what you ask it to do. Ask it to travel or interfere, it acts like a wave. Ask it to get absorbed or emitted, it acts like a particle. Light is a drama queen with two personalities.

<strong>Speed of light in vacuum: c = 299,792,458 m/s</strong> (about 3 x 10^8). That number is defined exactly. Plot twist: the meter is now defined FROM it, so light basically owns the ruler.

The juicy distances:
• Moon to Earth: 1.28 light-seconds. Your call with an astronaut has a built-in awkward pause.
• Sun to Earth: 1 AU = 1.496 x 10^8 km, about <strong>499 s (8 min 19 s)</strong>. If the Sun vanished, you would keep tanning for 8 more minutes, blissfully clueless.
• Nearest star (Proxima Centauri): 4.24 light-years. 1 light-year = 9.46 x 10^12 km. (A light-year is a distance, not a time. Yes, the name is a trap.)
• In 1 nanosecond, light travels about 30 cm. That is why processors are tiny: signals need time to gossip across the chip.

In a medium, light slows down: <strong>v = c / n</strong>, where n is the <strong>refractive index</strong> (a number that says how much a material drags light's feet).
• Air: n = 1.0003. Water: 1.33. Glass: about 1.5. Diamond: 2.42, the most dramatic of the bunch.
• In glass light moves at 2 x 10^8 m/s. In fiber optic cable, signals take about 5 microseconds per km.

Wave stats: frequency 4 to 7.5 x 10^14 Hz for visible light, wavelength 400 to 750 nm.

The speed limit is not a suggestion: nothing with mass can reach c, and no information can go faster. (Relativity, coming up, is where this gets spicy.)

One more bit of tea: light from a point source fades with 1 / r^2, just like sound. Double the distance from a lamp and you get a quarter of the brightness.`,
      memory: 'Light is a rumor that travels at the max speed the universe allows. Looking at stars is just reading very, very old gossip.',
      examTip: 'When light walks into glass, its frequency stays the same, but its speed and wavelength shrink by n. Color is tied to frequency, so a red beam stays red under water. Frequency is the loyal one.',
      facts: ["c = 299,792,458 m/s", "Sun to Earth: about 8 min 19 s", "1 light-year = 9.46 x 10^12 km", "v = c / n", "n water 1.33, glass 1.5, diamond 2.42", "Light travels 30 cm per ns"]
    },
    {
      id: 'reflection-refraction', title: 'Reflection and Refraction', tags: ['light'],
      chain: ["Light hits a surface", "Reflects: angle in = angle out", "Or enters and bends", "Snell: n1 sin t1 = n2 sin t2", "Slower medium bends toward normal"],
      blurb: 'Why does a straw look broken in a glass of water? Why do pools look shallower than they are? Okay, so light is lying to you, and it has a very good reason.',
      detail: `Okay, so when light hits a surface it has two options: bounce or sneak in.

<strong>Reflection</strong>: angle of incidence = angle of reflection. These are measured from the perpendicular line called the "normal" (a line sticking straight out of the surface, not along it). Smooth surfaces (mirrors) bounce everything neatly, so you get a clear image. Rough surfaces scatter light every which way, and that is literally how you see most objects. Rumors spread when things are rough.

<strong>Refraction</strong>: when light sneaks into a new material it changes speed, and that makes it bend. Snell's law is the receipt:
<strong>n1 sin(theta1) = n2 sin(theta2)</strong>

• Going into a slower medium (higher n), light bends <strong>toward</strong> the normal.
• Going into a faster medium, it bends <strong>away</strong> from it.

Example: air (n = 1) into water (n = 1.33) at 45 degrees:
sin(theta2) = sin 45 / 1.33 = 0.707 / 1.33 = 0.532, so theta2 = <strong>32.1 degrees</strong>.

Where this causes drama in real life:
• A swimming pool looks about 25% shallower than it is (apparent depth is real depth / 1.33). Do not jump in the deep end based on what your eyes say.
• A straw looks broken at the water line. It is fine. Light is just bending the story.
• Mirage: hot air near the road has a lower n, so light curves and you see the "sky" on the ground. Looks like a puddle. Total fake.
• Prisms split white light, because n depends slightly on color (blue bends more than red). That is <strong>dispersion</strong>, and a rainbow is dispersion in raindrops, with one reflection thrown in the middle.

Glasses and cameras all run on refraction: curved surfaces and carefully chosen n values.

Plot twist: even clear glass reflects about 4% of light at each surface. That is the ghostly window reflection at night. Anti-reflective coatings cancel it using interference (that is coming up, it is a whole thing).`,
      memory: 'Refraction is a marching band hitting mud at an angle: the wheel that hits the slow mud first slows down, and the whole line swings around.',
      examTip: 'Measure angles from the NORMAL (the line perpendicular to the surface), not from the surface itself. Most Snell mistakes start right there. Do not be that person.',
      facts: ["Reflection: angle in = angle out", "n1 sin t1 = n2 sin t2", "Air to water at 45 degrees: 32.1 degrees", "Pools look about 25% shallower", "Dispersion makes rainbows", "Glass reflects about 4% per surface"]
    },
    {
      id: 'total-internal-reflection', title: 'Total Internal Reflection and Fiber Optics', tags: ['light'],
      chain: ["Light goes dense to less dense", "Bends away from the normal", "Past the critical angle", "All of it reflects", "Fiber optics trap it"],
      blurb: 'Past a certain angle, light cannot escape from glass or water at all. That bouncer effect carries the whole internet under the oceans. Wild, right?',
      detail: `Okay, so light going from a dense medium (high n) into a less dense one (low n) bends <strong>away</strong> from the normal. Crank up the angle and eventually the refracted ray would be skimming at 90 degrees. Push past that and plot twist: nothing gets out. The light bounces back inside. That is <strong>total internal reflection (TIR)</strong>. Zero leaks.

The cutoff angle, the <strong>critical angle</strong>: <strong>theta_c = arcsin(n2 / n1)</strong>.
• Water to air: arcsin(1 / 1.33) = <strong>48.6 degrees</strong>. Look up from underwater at a shallow angle and the surface turns into a mirror.
• Glass to air: arcsin(1 / 1.5) = 41.8 degrees.
• Diamond to air: arcsin(1 / 2.42) = 24.4 degrees. That tiny angle traps light like a gossip who will not stop talking. Jewelers cut facets so the light bounces around inside and exits through the top. That is the sparkle.

<strong>Optical fiber</strong> is TIR as a business model. A glass core (n about 1.48) sits inside a cladding with slightly lower n (about 1.46). Light enters at a shallow angle and bounces down the core by TIR for many kilometers.
• Loss in modern fiber: about 0.2 dB/km at 1550 nm. After 100 km it has lost 20 dB (1% left), so repeaters or amplifiers give it a pep talk along the way.
• One fiber carries many terabits per second by using many wavelengths (colors) in parallel. Same pipe, a hundred conversations.
• Immune to electrical interference, which is great in medical and industrial settings. Fiber-optic isolation is even used for electrically safe links in sensitive biosensing equipment.

Medical tea: endoscopes use bundles of fibers to see inside the body.

Binocular prisms use TIR instead of mirrors, so the reflections are lossless. No gossip lost.`,
      memory: 'TIR is a bouncer so strict that past a certain angle, nobody gets out. The light has to stay in the club.',
      examTip: 'TIR only happens going from HIGH n to LOW n. Light going from air into glass never gets total internal reflection. The bouncer only guards one door.',
      facts: ["theta_c = arcsin(n2/n1)", "Water to air: 48.6 degrees", "Glass to air: 41.8 degrees", "Diamond to air: 24.4 degrees", "Fiber loss about 0.2 dB/km", "Only from high n to low n"]
    },
    {
      id: 'lenses-mirrors', title: 'Lenses, Mirrors and Imaging', tags: ['light'],
      chain: ["Curved surface bends rays", "Parallel rays meet at focus", "1/f = 1/do + 1/di", "Magnification m = -di/do", "Eye, camera and telescope"],
      blurb: 'A lens is a refraction machine with a plan. Light spreads out from a point, the lens herds it back into a point. Congrats, that is a picture.',
      detail: `Okay, so a <strong>converging (convex) lens</strong> takes parallel rays and bends them all to one spot, the <strong>focal point</strong>, a distance f away (the focal length). A <strong>diverging (concave) lens</strong> does the opposite and spreads them out like a rumor going viral.

<strong>Thin lens equation</strong>: <strong>1/f = 1/d_o + 1/d_i</strong>
• d_o = object distance, d_i = image distance.
<strong>Magnification</strong>: m = -d_i / d_o (negative = upside-down image).

Example: f = 10 cm, object at 30 cm: 1/d_i = 1/10 - 1/30 = 2/30, so d_i = <strong>15 cm</strong>, m = -0.5. That is a real, inverted, half-size image. Congrats, you just built a camera.
• Move the object inside the focal point (say 5 cm) and plot twist: d_i goes negative, and you get a magnified upright virtual image. That is a <strong>magnifying glass</strong>.

Lens power is measured in <strong>diopters</strong> = 1 / f (in meters). Glasses at -2.0 D have f = -0.5 m.

Now the juiciest lens of all, your eye:
• The cornea does most of the bending (about 40 D). The lens just fine-tunes focus (adds 10 to 15 D when you are young).
• The image on your retina is upside-down, and your brain quietly flips it. Nobody told you.
• Nearsighted (myopia): the eyeball is too long, so the image lands in front of the retina. Fix: a diverging lens.
• Farsighted: eyeball too short. Fix: a converging lens.
• Presbyopia: the lens stiffens with age, usually starting in the 40s. Reading glasses arrive, uninvited.

Mirrors follow the same math (f = R / 2 for a curved mirror). Big telescopes use mirrors because big mirrors are way easier to build than big lenses.

Camera tea: aperture (the f-number) sets brightness, where f-number = focal length / aperture diameter. f/2 lets in 4x more light than f/4. Smaller number, bigger hole, more light.`,
      memory: 'A lens is a funnel for light. 1/f = 1/do + 1/di: add the reciprocals, then flip. Practice it five times and it is muscle memory.',
      examTip: 'Follow the signs carefully: real images have positive d_i (on the far side), virtual images negative. A negative m means inverted. Signs are where points go to die.',
      facts: ["1/f = 1/do + 1/di", "m = -di/do", "f = 10, do = 30: di = 15 cm", "Power in diopters = 1/f", "Cornea about 40 D", "f/2 lets in 4x the light of f/4"]
    },
    {
      id: 'diffraction-interference-light', title: 'Diffraction and Young\'s Double Slit', tags: ['light', 'wave'],
      chain: ["Waves bend around edges", "Two slits make two sources", "Waves overlap", "Bright and dark fringes", "Proof that light is a wave"],
      blurb: 'In 1801 Thomas Young shone light through two slits and saw stripes. Particles could not have made that pattern. Light is a wave, case closed (for about a century, until it got messy again).',
      detail: `Okay, so <strong>diffraction</strong> is what waves do when they squeeze through an opening or around an edge: they spread out. It is strongest when the opening is about the same size as the wavelength. Sound (wavelength about 1 m) bends around corners easily, so you can hear gossip through a door you cannot see through. Light (about 500 nm) only bends through microscopic openings, so it keeps its secrets better.

<strong>Double slit</strong> is the big reveal. Light goes through two narrow slits and the two beams overlap on a screen:
• Bright fringe where the path difference = a whole number of wavelengths (the waves agree, constructive).
• Dark fringe where the path difference = half a wavelength (the waves cancel each other out, destructive).

Where the bright fringes land: <strong>d sin(theta) = m lambda</strong> (d = slit spacing). On a screen far away at distance L, the fringe spacing is: <strong>delta y = lambda L / d</strong>.

Example: green laser, lambda = 532 nm, slits d = 0.1 mm apart, screen L = 2 m: delta y = 532e-9 x 2 / 1e-4 = <strong>10.6 mm</strong>. Easy to see on a wall. You can try this with a hair or two scratches on blackened glass.

Where this drama shows up:
• <strong>Diffraction gratings</strong> (thousands of slits): that rainbow on a CD's surface (track spacing 1.6 micrometers). Spectrometers use them to split light into colors.
• <strong>Thin films</strong>: soap bubbles and oil slicks get their swirly colors this way. Same trick as anti-reflection coatings.
• <strong>Resolution limit</strong>: a lens can never focus light to a perfect point. The smallest detail you can see is about lambda / (2 NA), roughly 200 nm for an optical microscope. That is why we use electron microscopes (much shorter wavelength) to see viruses.

Quantum plot twist: send photons, or even electrons, through the slits <strong>one at a time</strong>, and the stripes STILL build up. Each particle seems to go through both slits at once. Yes, really. More in the quantum section.`,
      memory: 'Two slits are two people clapping from slightly different spots. Where the claps meet in step, it is loud (bright). Out of step, silence (dark).',
      examTip: 'Fringe spacing grows with wavelength and distance, and shrinks with slit spacing. Red light makes wider stripes than blue.',
      tryTip: 'Shine a laser pointer through a single hair (stretched across a card). You will see a row of dots from diffraction. Thicker hair, tighter spacing. Never look into a laser beam.',
      facts: ["d sin(theta) = m lambda", "delta y = lambda L / d", "532 nm, 0.1 mm, 2 m: 10.6 mm", "CD tracks 1.6 um act as a grating", "Microscope limit about 200 nm", "Works with single photons too"]
    },
    {
      id: 'color-polarization', title: 'Color, Polarization and the Spectrum', tags: ['light'],
      chain: ["Color = frequency", "Eye has 3 cone types", "Objects absorb some colors", "Polarization = E-field direction", "Filters can select it"],
      blurb: 'Plot twist: color is not "out there" in light. It is a story your three kinds of cones make up from frequencies. And polarized sunglasses are doing something sneaky.',
      detail: `Okay, so the <strong>visible spectrum</strong> runs from about 380 to 750 nm. Red is about 650 nm, green about 530 nm, blue about 470 nm.

Here is the tea: your retina has three cone types (roughly tuned to red, green, blue light). Every color you have ever seen is just a mix of those three signals. That is why screens only need 3 colored subpixels. The screen never makes "yellow" light. It fires red and green, and your brain goes "oh, yellow." Your screen is gaslighting you, and you love it.

Objects get their color by <strong>absorbing</strong> some wavelengths and reflecting the rest. A red apple swallows blue and green and throws red back at you. Under pure green light, it looks black. Nothing to reflect, nothing to show.

<strong>Mixing</strong> has two rule books. Light (additive): R + G + B = white. Paint (subtractive): C + M + Y = muddy dark. Different recipe, because paint removes colors while light adds them.

Why is the sky blue? <strong>Rayleigh scattering</strong>: air molecules scatter short wavelengths way more (intensity goes as 1 / lambda^4, so blue scatters about 5 to 6 times more than red). Blue gets sprayed all over the sky. Sunsets are red because the light travels through a long air path, and the blue has already been scattered out before it reaches you.

<strong>Polarization</strong> time. Light is a transverse wave, so its electric field can wiggle in a particular direction. A polarizing filter is a velvet rope that only lets one direction through.
• Light bouncing off water or roads is mostly horizontally polarized. Polarized sunglasses block horizontal, which kills glare.
• <strong>Malus's law</strong>: two filters at angle theta transmit cos^2(theta). Crossed at 90 degrees: black. Total blackout.
• LCD screens are polarizer sandwiches, with liquid crystals that twist polarization to switch pixels on and off.
• Bees see polarization patterns in the sky to navigate. Built-in GPS, no data plan.

Beyond what we see: infrared cameras, the UV flower patterns that bees see, and radio waves all run on the same physics. Same family, different frequencies.`,
      memory: 'Color is a story told by your cones. Physics only supplies the frequency, your brain invents "red".',
      examTip: 'Do not mix up additive (light) and subtractive (pigment) mixing. Red + green light gives yellow, but red + green paint gives brown.',
      facts: ["Visible: about 380 to 750 nm", "3 cone types", "Sky blue: Rayleigh scattering about 1/lambda^4", "Malus: I = I0 cos^2(theta)", "Crossed polarizers block all light", "LCDs use polarizers"]
    }
  ]
},
{
  id: 'thermo', icon: '🔥', title: 'Thermodynamics',
  subtitle: 'Heat, temperature, entropy, and why you cannot get a free lunch.',
  concepts: [
    {
      id: 'temperature-heat', title: 'Temperature vs Heat', tags: ['thermo'],
      chain: ["Temperature = average jiggle", "Heat = energy that flows", "Hot to cold", "Q = m c dT", "Water holds a lot"],
      blurb: 'Okay, so temperature is how hot. Heat is how much energy moves. A spark is hot, but a bathtub holds way more heat. Everybody mixes these two up.',
      detail: `Okay, so these two sound like twins but they are not.

<strong>Temperature</strong>: a measure of the average kinetic energy of the random jiggling of atoms. How wild is the party, on average. <strong>Heat (Q)</strong>: energy that FLOWS because of a temperature difference (measured in joules). It is the gossip moving from the hot room to the cold room.

Scales:
• <strong>Kelvin</strong> (K) is the SI scale. K = C + 273.15. Absolute zero = 0 K = -273.15 C, where atomic motion nearly stops. The party is over, everyone went home.
• Body: 37 C = 310 K. Room: 20 C = 293 K. Sun's surface: about 5,800 K. The Sun is having the best party in the solar system.

<strong>Q = m c delta T</strong>, where c = <strong>specific heat</strong> (how much energy a kilogram needs to warm up by one degree, in J/kg K).
• Water: <strong>4,186 J/kg K</strong>, unusually high. Heating 1 kg by 1 degree needs 4,186 J. Water is a hoarder.
• Aluminium: 900. Iron: 450. Air: about 1,005. Copper: 385. These warm up fast and cool fast.

Example: heating 1 L of water from 20 to 100 C: Q = 1 x 4186 x 80 = <strong>335 kJ</strong>. A 2 kW kettle: 335,000 / 2000 = 167 s. Nearly three minutes of waiting.

Why does the high c matter? Oceans store huge amounts of heat and calm down the climate. Your body (about 60% water) resists temperature swings. A hot metal spoon cools in a flash, but a bowl of soup stays hot for ages.

Thermal equilibrium: two things in contact end up at the same temperature, no exceptions. Mix 1 kg of 80 C water with 1 kg of 20 C water and you get 50 C.

Zeroth law (yes, they called it zeroth because they forgot it): if A and B are each in equilibrium with C, they are in equilibrium with each other. That is the only reason thermometers work.

Plot twist on the sparkler: a spark at 1,000 C barely burns your skin, because tiny mass means tiny heat. Hot is not the same as a lot of heat.`,
      memory: 'Temperature is how fast the crowd is dancing. Heat is how many dancers walk from one club to another.',
      examTip: 'Always use kelvin in gas laws and radiation formulas. For temperature DIFFERENCES, a Celsius change equals a kelvin change.',
      facts: ["K = C + 273.15", "Q = m c dT", "Water c = 4186 J/kg K", "Heating 1 L by 80 C: 335 kJ", "Body 37 C = 310 K", "Zeroth law defines temperature"]
    },
    {
      id: 'heat-transfer', title: 'Heat Transfer: Conduction, Convection, Radiation', tags: ['thermo'],
      chain: ["Conduction: touching", "Convection: moving fluid", "Radiation: light and infrared", "Insulate against all three", "Radiation goes as T^4"],
      blurb: 'Three ways heat travels, and a hot cup of tea uses all three at once. Heat is the ultimate gossip: it will find a way out.',
      detail: `Okay, so heat has three ways to spread the news.

<strong>Conduction</strong>: heat passes through direct contact, atom to atom, like a whisper chain. Rate: <strong>P = k A dT / L</strong> (k = thermal conductivity, how good a material is at passing the whisper).
• Copper k about 400 W/m K. Aluminium 235. Glass 1. Water 0.6. Air 0.026. Wood 0.1.
• Metal feels cold because it yanks heat out of your hand fast, not because it is actually colder. Foam and air pockets insulate because air barely conducts (down jackets, double glazing). Air is the worst gossip.

<strong>Convection</strong>: heat carried by a moving fluid. Hot air rises (less dense), cold air sinks. That drives breezes, ocean currents, boiling pots and even the mantle of Earth. Forced convection (a fan) speeds it up. That is wind chill.

<strong>Radiation</strong>: heat as electromagnetic waves. It needs no medium, which is how the Sun warms us across empty space. Every object glows according to its temperature: <strong>Stefan-Boltzmann law: P = sigma A T^4</strong> (for a perfect emitter), sigma = 5.67 x 10^-8 W/m^2 K^4.
• A person (A = 1.8 m^2, skin 305 K): 5.67e-8 x 1.8 x 305^4 = about 880 W emitted. Room walls radiate back at you, so the net loss is about 100 W.
• Double the absolute temperature and you get 16 times the radiation. T to the fourth is dramatic.
• Peak wavelength: <strong>Wien's law lambda_max = 2.9 x 10^-3 / T</strong> (m, K). Body at 310 K: 9.4 micrometers (infrared, which is why thermal cameras see you). Sun at 5,800 K: 500 nm (green-yellow).

Thermos flask: vacuum between the walls stops conduction and convection, and shiny walls cut radiation. It blocks all three leaks.

Greenhouse effect: gases that absorb outgoing infrared slow Earth's heat loss. Without it Earth's average would be about -18 C instead of +15 C. A little greenhouse is good. Too much is the problem.

Wearable design tea: a headband holds heat in and sweat changes contact, both of which shift electrode behavior.`,
      memory: 'Conduction is passing a hot potato. Convection is carrying it across the room. Radiation is it glowing at you from across the room.',
      examTip: 'Radiation depends on T to the FOURTH power, with T in kelvin. That is why hot things shine so much more than warm ones.',
      facts: ["Conduction: P = k A dT / L", "Air k = 0.026 W/m K", "Stefan-Boltzmann: sigma T^4", "sigma = 5.67 x 10^-8", "Wien: lambda_max = 2.9e-3 / T", "Body peaks at about 9.4 um"]
    },
    {
      id: 'gas-laws-kinetic', title: 'Gas Laws and Kinetic Theory', tags: ['thermo'],
      chain: ["Gas = molecules bouncing", "Pressure = their impacts", "PV = nRT", "Temperature = average KE", "Heat it, it pushes harder"],
      blurb: 'A gas is a swarm of tiny billiard balls, and every "law" comes from counting how hard they smack the walls. That is it. That is the whole drama.',
      detail: `Okay, so here is the big one: <strong>Ideal gas law: P V = n R T</strong>
• P pressure (Pa), V volume (m^3), n moles (a mole is just a giant counting number of molecules), T kelvin, R = <strong>8.314 J/mol K</strong>.
• Also P V = N k_B T with Boltzmann's constant k_B = 1.381 x 10^-23 J/K.

At 0 C and 1 atm (101,325 Pa), 1 mole takes up <strong>22.4 L</strong>. At room temperature about 24 L.

The special cases are just the same law with one thing frozen:
• Constant T (Boyle): P V constant. Squeeze the volume to half, pressure doubles. The molecules are cramped and cranky.
• Constant P (Charles): V / T constant. Heat it, it expands.
• Constant V (Gay-Lussac): P / T constant. A sealed can in a fire builds pressure and explodes. Do not do that.

<strong>Kinetic theory</strong> is the gossip behind the scenes: pressure comes from molecules hitting the walls. Temperature is average kinetic energy: <strong>(1/2) m v^2 = (3/2) k_B T</strong> per molecule.
• Air molecules at 300 K: nitrogen zips along at about 500 m/s on average. That is faster than sound, which makes sense, because sound is carried by these very collisions.
• Light molecules move faster: hydrogen about 1,900 m/s. Plot twist: that is why Earth could not hold on to its hydrogen. It just left.

Example: a car tire at 20 C reads 2.2 bar (gauge, about 3.2 bar absolute). After a drive it warms to 50 C (323 K vs 293 K): P rises by 10%, to about 3.5 bar absolute. Check your tires when they are cold.

Atmospheric pressure: 101,325 Pa = 1 atm = about 760 mmHg. It supports about 10 m of water in a column, which is why a straw cannot work from 10 m depth or more. The atmosphere can only push so hard.

Real gases cheat at high pressure and low temperature, but the ideal law is accurate for most normal conditions.`,
      memory: 'Gas is a room full of hyper bees. Squeeze the room (less V) and they hit the walls more often (more P). Heat them and they hit harder.',
      examTip: 'Always use ABSOLUTE temperature (kelvin) and ABSOLUTE pressure in gas law math. A tire gauge reads relative to the atmosphere.',
      facts: ["PV = nRT", "R = 8.314 J/mol K", "k_B = 1.381 x 10^-23 J/K", "1 mol at STP = 22.4 L", "KE per molecule = (3/2) k_B T", "N2 at 300 K: about 500 m/s"]
    },
    {
      id: 'first-law-thermo', title: 'The First Law of Thermodynamics', tags: ['thermo', 'energy'],
      chain: ["Energy is conserved", "Heat in raises internal energy", "Work out uses some of it", "dU = Q - W", "Engines and fridges obey it"],
      blurb: 'Conservation of energy, thermodynamics edition. Okay, so you can only spend the heat you put in. The universe keeps very strict books.',
      detail: `Okay, so the <strong>First law: delta U = Q - W</strong>
• U = internal energy (the total random energy of all the molecules, the whole party's budget).
• Q = heat added TO the system.
• W = work done BY the system.

What it means in plain gossip:
• Add heat and do no work: U goes up, so it warms.
• A gas expands and pushes a piston (positive W): it spends its internal energy, so it cools.
• Squeeze a gas (negative W): it warms. Pump up a bicycle tyre and the pump gets hot. Now you know why.

For an ideal gas, U = (3/2) n R T (monatomic). So a given temperature change needs a known amount of energy. No haggling.

Special processes, aka the four flavors of drama:
• <strong>Isothermal</strong> (constant T): delta U = 0, so Q = W. Heat in becomes work out, one for one.
• <strong>Adiabatic</strong> (no heat exchange, Q = 0): delta U = -W. Rapid compression heats. Plot twist: this is how diesel engines ignite fuel with no spark. They squeeze air by 15 to 20 times so it blasts past 500 C. It is also why clouds form as air rises and cools.
• <strong>Isochoric</strong> (constant V): W = 0, all the heat goes into U.

Work done by an expanding gas at constant pressure: <strong>W = P delta V</strong>. At 1 atm, expanding by 1 L: 101 J.

Example: add 500 J of heat to a gas that does 200 J of work: delta U = 300 J. The books balance.

No machine can output more energy than it takes in. A "free energy" or perpetual motion machine of the first kind violates this law, which is why nobody has ever built one that works. Anyone selling you one is selling you a story.`,
      memory: 'Energy bank rules again: what you put in as heat is either spent as work or saved as internal energy. No third option.',
      examTip: 'Watch your sign conventions: W is work done BY the gas. A textbook that uses work done ON the gas flips the sign. Check which one before writing dU.',
      facts: ["dU = Q - W", "Isothermal: dU = 0", "Adiabatic: Q = 0", "Constant P: W = P dV", "Compression heats gas", "No free energy"]
    },
    {
      id: 'entropy-second-law', title: 'The Second Law and Entropy', tags: ['thermo'],
      chain: ["Heat flows hot to cold", "Disorder tends to grow", "Entropy S = k ln W", "Engines need a cold side", "Carnot sets the ceiling"],
      blurb: 'The law that explains why eggs scramble but never unscramble, and why time only runs one way. This is the juiciest law in all of physics.',
      detail: `Okay, so the first law says energy is conserved. Cool. But it does not say which way things GO. The <strong>second law</strong> does:
• Heat flows spontaneously from hot to cold, never the reverse.
• Total <strong>entropy</strong> of an isolated system never decreases.

<strong>Entropy (S)</strong> counts how many microscopic arrangements match what you see: <strong>S = k_B ln W</strong> (Boltzmann, and yes, it is carved on his gravestone). Ordered states (all the gas in one corner) have very few arrangements. Spread-out states have astronomically many. Systems drift to the likely state simply because it is overwhelmingly more probable. Nobody forces it. It is just math and bad odds.

How bad? A gas in a box has 10^23 molecules. The chance they all gather in the left half is about 2^(-10^23). Never, in the lifetime of the universe.

Everyday proof: ice melts in a drink, perfume spreads across a room, hot coffee cools, a messy room does not tidy itself. All entropy going up.

<strong>Heat engines</strong> (car, power plant) take heat from a hot source, turn part of it into work, and MUST dump the rest to a cold sink. Plot twist: there is a hard speed limit on how good they can be. Maximum possible efficiency (Carnot):
<strong>efficiency = 1 - T_cold / T_hot</strong> (kelvin).
• Hot 600 K, cold 300 K: efficiency = 1 - 0.5 = <strong>50%</strong>.
• A car engine at about 2,000 K burn, 300 K exhaust: Carnot limit about 85%. Real engines get 25 to 30%. Ouch.

No engine reaches 100%, since that would need a cold sink at absolute zero. The universe always takes its cut.

<strong>Refrigerators</strong> run the arrow backwards, using work to push heat from cold to hot. The back of your fridge is warm for exactly this reason. It is dumping the gossip out the back.

Does life break this law? Nope. Living things stay ordered by exporting heat and waste. Total entropy (cell plus environment) still goes up. You are tidy, the universe pays for it.

The "arrow of time": the laws of motion are reversible, but entropy gives time its direction. That is why movies played backwards look so wrong.`,
      memory: 'Entropy is the universe\'s tendency toward a messy room. There are far more messy arrangements than tidy ones, so messy always wins eventually.',
      examTip: 'Entropy can DROP locally (a fridge, a living cell) as long as it rises MORE elsewhere. The second law is about the total.',
      facts: ["Heat flows hot to cold", "S = k_B ln W", "Carnot: 1 - Tc/Th", "600 K and 300 K: 50% max", "Car engine real: 25 to 30%", "Entropy gives time its arrow"]
    },
    {
      id: 'phase-changes-latent', title: 'Phase Changes and Latent Heat', tags: ['thermo'],
      chain: ["Add heat to ice", "Temperature stalls at 0 C", "Energy breaks bonds", "Latent heat Q = m L", "Boiling needs far more"],
      blurb: 'Plot twist: when ice melts, the temperature stops rising even though you keep heating. All the energy goes into breaking bonds, not warming. It is a tax, and the ice pays it first.',
      detail: `Okay, so a substance changes <strong>phase</strong> (solid, liquid, gas) at a fixed temperature, and while it does, the temperature just sits there. Flat. Energy goes into breaking the bonds between molecules, not into speeding them up. The heat is paying off a debt.

<strong>Q = m L</strong>, where L is the <strong>latent heat</strong> (the hidden energy cost of switching phase).
• Water melting: L_f = <strong>334 kJ/kg</strong>.
• Water boiling: L_v = <strong>2,260 kJ/kg</strong>. That is 6.8 times more than melting, because pulling molecules completely apart into a gas costs way more than loosening them.

Compare: heating 1 kg of water from 0 to 100 C needs 419 kJ. Boiling it away needs 2,260 kJ, more than 5 times that. Boiling is the expensive part.

Why you should care:
• <strong>Sweating</strong>: evaporating 1 g of sweat pulls about 2.4 kJ off your skin (at skin temperature), so a liter cools you with about 2,400 kJ. At 100 W of resting heat, that is a lot of cooling. That is how you shed heat on a 40 C day when the air is hotter than you are.
• Steam burns are worse than boiling water burns: condensing steam dumps 2,260 kJ/kg onto your skin. Steam carries a nasty secret.
• Ice cools drinks really well: melting 100 g of ice absorbs 33.4 kJ, about the same as cooling 1 kg of water by 8 C.
• Humidity slows evaporation, so humid days feel hotter. Your sweat cannot leave the party.
• Fridges and air-conditioners boil a refrigerant in the cold part and condense it in the warm part. The latent heat does all the hauling.

More phase tea:
• Boiling point drops with lower pressure. At 3,000 m altitude water boils at about 90 C, so pasta takes longer.
• Pressure cookers raise it above 100 C, cooking faster.
• Ice is a rebel: it is LESS dense than water (0.92 g/cm^3), so it floats. Lakes freeze from the top and life survives below. Most solids sink in their own liquid. Ice did not get the memo.

Sublimation (solid straight to gas, skipping liquid): dry ice (solid CO2) does it at -78.5 C at ordinary pressure.`,
      memory: 'A phase change is the bond-breaking tax. The temperature will not budge until the tax is paid in full.',
      examTip: 'During melting or boiling, temperature stays CONSTANT while you add heat. Use Q = m L there, and Q = m c dT everywhere else.',
      facts: ["Q = m L", "Melting water: 334 kJ/kg", "Boiling water: 2260 kJ/kg", "Temperature flat during change", "Steam burns are worse", "Ice density 0.92 g/cm^3"]
    }
  ]
},
{
  id: 'modern', icon: '🚀', title: 'Modern Physics',
  subtitle: 'What happens when things get very fast, very heavy or very small.',
  concepts: [
    {
      id: 'special-relativity', title: 'Special Relativity', tags: ['modern'],
      chain: ["Physics is the same in all inertial frames", "Light speed is the same for everyone", "Time stretches", "Lengths shrink", "gamma = 1/sqrt(1 - v^2/c^2)"],
      blurb: 'Okay, so Einstein, 1905, drops a bombshell: light refuses to be clocked at different speeds by different people. Plot twist, the universe would rather stretch time and squish space than let light slip up.',
      detail: `Okay, so here is the tea. Einstein showed up with just two rules:
1. The laws of physics are the same in every inertial frame (a frame that is coasting, not accelerating). Nobody gets special rules.
2. The speed of light in vacuum, c, is the <strong>same for all observers</strong>, whatever their motion. Light is the one gossip who tells everyone the exact same story.

Rule 2 wrecks the old "just add speeds" habit. Shine a torch from a car at 0.5c: light still moves at c for you AND for the roadside observer. Both of you clock it at the same speed. So who pays the price? Plot twist: <strong>time and distance are not absolute</strong>. They bend so light can keep its story straight.

Meet the <strong>Lorentz factor</strong> (the drama meter): <strong>gamma = 1 / sqrt(1 - v^2 / c^2)</strong>.
• At 0.1c: gamma = 1.005 (barely a ripple).
• At 0.5c: 1.155.
• At 0.9c: <strong>2.29</strong> (now it is getting spicy).
• At 0.99c: 7.09.
• At c: infinite. Full meltdown. That is why nothing with mass can ever reach c.

The juicy effects (as seen by a stationary observer watching something zoom by):
• <strong>Time dilation</strong>: moving clocks run slow. t = gamma x t0. A ship at 0.9c: 1 year on board is 2.29 years on Earth. The astronaut ages slower, rude.
• <strong>Length contraction</strong>: moving lengths shrink along the motion. L = L0 / gamma. Speed makes you look thinner, a diet nobody asked for.
• <strong>Relativity of simultaneity</strong>: "at the same time" depends on who you ask. Two witnesses, two different timelines of the same event.

And no, this is not just a rumor. It is real and measured:
• <strong>Muons</strong> (heavy cousins of the electron) made in the upper atmosphere live only 2.2 microseconds, so they should travel about 660 m and die. Instead they reach the ground (15 km) because their clocks run slow at 0.998c. They live longer from our point of view.
• <strong>GPS</strong> satellites: their clocks run slow by about 7 microseconds/day from speed, but FAST by about 45 microseconds/day from weaker gravity (that is general relativity, the next gossip). Net +38 microseconds/day. Skip the correction and your position error would grow by roughly 10 km every day. Your maps app is running on Einstein.
• Particle accelerators only work with relativity included. The engineers just do not get to argue.

Everyday speeds: at 100 km/h, gamma - 1 is about 4 x 10^-15. Nobody notices. Relativity is a drama queen that only shows up near c.`,
      memory: 'Light speed is the one fixed gossip, so time and space stretch to make the books balance. Moving clocks tick slower, always, but only dramatically near c.',
      examTip: 'Okay, the twin paradox trap: in a naive view time dilation looks symmetrical, but the one who changes frames (accelerates) is the one who ages less. That is how the paradox gets solved.',
      facts: ["c is the same for everyone", "gamma = 1/sqrt(1 - v^2/c^2)", "0.9c: gamma 2.29", "Muons reach the ground thanks to dilation", "GPS net +38 us/day correction", "Nothing with mass reaches c"]
    },
    {
      id: 'mass-energy', title: 'E = mc^2', tags: ['modern', 'energy'],
      chain: ["Mass is frozen energy", "E = m c^2", "c^2 is a huge number", "Tiny mass, giant energy", "Stars and bombs run on it"],
      blurb: 'The most famous equation on the planet, and here is the juicy part: mass and energy are the same thing wearing different outfits, and the exchange rate is absolutely bonkers.',
      detail: `Okay, so <strong>E = m c^2</strong> says an object just sitting there has energy purely because it has mass. Here c^2 = 9 x 10^16 m^2/s^2. That is a ridiculous number, which is the whole point.

• 1 gram of matter: E = 0.001 x 9e16 = <strong>9 x 10^13 J</strong> = about 21 kilotons of TNT. (That is roughly the Hiroshima bomb, but only about 0.7 g was actually converted there. Yes, less than a paperclip's worth.)
• A 1 kg mass: 9 x 10^16 J, about the world's total electricity use for several hours. One bag of sugar, the whole planet's lights on.

The full relativistic energy (the grown-up version): <strong>E^2 = (p c)^2 + (m c^2)^2</strong>. For a photon (m = 0) E = p c. No mass, still has energy, still gossips.

Particle physicists get lazy and quote masses in energy units:
• Electron: 0.511 MeV/c^2. Proton: 938 MeV/c^2.

How it plays out in the real world:
• <strong>The Sun</strong> fuses hydrogen into helium and loses about 4.3 million tonnes of mass every second as radiation, giving 3.8 x 10^26 W. It has been burning for 4.6 billion years and has used only a small fraction. Longest diet in history.
• <strong>Nuclear power</strong>: fission of uranium converts about 0.1% of the fuel mass to energy. About 1 kg of U-235 fully fissioned gives about 8 x 10^13 J, equal to 2.7 million kg of coal.
• <strong>Matter and antimatter</strong>: annihilation converts 100% of mass to energy. The ultimate breakup. A tiny amount is used in PET scans (positron emission tomography).
• Chemical reactions also change mass, but by a few parts in a billion, impossible to weigh. Gossip too small to hear.

Plot twist on the wording: mass is not "converted" into energy in some magic trick. Energy carries mass. A hot cup of tea is actually very slightly heavier than a cold one (by about 10^-14 of its mass, immeasurable). Your tea is literally carrying the weight of its drama.

The rule that keeps everyone honest: total energy (including rest mass energy) is conserved, not mass alone.`,
      memory: 'Mass is a tightly packed bank vault of energy. c-squared is the exchange rate, and it is a very, very good rate.',
      examTip: 'Careful, E = mc^2 is only the REST energy, the energy of something sitting still. For moving things use E = gamma m c^2. And for light (no mass) use E = p c.',
      facts: ["E = m c^2", "1 g = 9 x 10^13 J (about 21 kt TNT)", "Electron: 0.511 MeV", "Proton: 938 MeV", "Sun loses about 4.3 million t/s", "Fission converts about 0.1% of mass"]
    },
    {
      id: 'general-relativity', title: 'General Relativity and Black Holes', tags: ['modern'],
      chain: ["Gravity = curved spacetime", "Mass tells space how to bend", "Space tells mass how to move", "Time runs slower in gravity", "Extreme case: black hole"],
      blurb: 'Einstein\'s second act, and it is a plot twist: gravity is not a pull at all. It is the shape of space and time, and the apple is just taking the straightest path on a bent surface.',
      detail: `Okay, so <strong>general relativity (1915)</strong> is Einstein's follow-up, and it is wild. Mass and energy curve <strong>spacetime</strong> (space and time stitched into one fabric). Objects in free fall follow the straightest possible paths (called geodesics) through this curved geometry. We call that gravity. Nobody is pulling anybody. Everyone is just following the dents.

The receipts, the famous test results:
• <strong>Mercury's orbit</strong> precesses (slowly twists) by an extra 43 arcseconds per century, matching Einstein, not Newton. Newton's math had a small leak and Einstein plugged it.
• <strong>1919 eclipse</strong>: starlight bent by the Sun by 1.75 arcseconds, as predicted. Einstein became a celebrity overnight.
• <strong>Gravitational time dilation</strong>: clocks run slower deeper in a gravity well. On Earth, a clock on a 1 km mountain gains a few nanoseconds per day versus sea level. (GPS must correct this, remember the gossip from last time.)
• <strong>Gravitational waves</strong>: ripples in spacetime from merging black holes. LIGO detected the first on 14 September 2015 (announced February 2016, Nobel prize 2017). It stretched 4 km arms by 10^-18 m, a thousandth of a proton width. They heard a whisper from a billion light-years away.
• <strong>Gravitational lensing</strong>: galaxies bend light, forming arcs and rings. Space itself is a funhouse mirror.

Now the main villain, <strong>black holes</strong>: if mass M is squeezed inside its <strong>Schwarzschild radius r_s = 2 G M / c^2</strong>, not even light escapes. The ultimate secret keeper.
• Sun: r_s = 2.95 km. Earth: 8.9 mm (a marble).
• The first image of a black hole's shadow (M87*, 2019) came from the Event Horizon Telescope. Mass about 6.5 billion Suns. In 2022 they imaged Sagittarius A* in our galaxy.

Time near a black hole: seen from far away, clocks at the horizon appear to freeze. Time basically ghosts you.

Expanding universe: GR also predicts the universe can expand, confirmed by Hubble in 1929. Add cosmic observations and you reach the Big Bang about 13.8 billion years ago.

The tea nobody wants to spill: GR and quantum physics have not yet been combined in a complete theory. They are the feuding relatives of physics. That is the big open problem.`,
      memory: 'Spacetime is a trampoline. A heavy ball (mass) makes a dent, and a marble (planet) rolling nearby curves toward it. No pull required, just gossip rolling downhill.',
      examTip: 'Newton\'s gravity is not "wrong", it is a very good approximation to GR for weak gravity and slow speeds. We still use it to send probes to Mars. Do not trash the old guy.',
      facts: ["Gravity = curved spacetime", "Mercury: 43 arcsec/century", "r_s = 2GM/c^2", "Sun r_s = 2.95 km", "LIGO detection 14 Sep 2015", "Event Horizon image 2019"]
    },
    {
      id: 'nuclear-physics', title: 'Nuclear Physics and Radioactivity', tags: ['modern'],
      chain: ["Nucleus: protons + neutrons", "Strong force holds it", "Some nuclei are unstable", "Decay with a half-life", "Fission and fusion release energy"],
      blurb: 'Inside the atom\'s nucleus, the strong force is in a cage fight with electric repulsion. Sometimes the nucleus loses, and that, my friend, is radioactivity.',
      detail: `Okay, so the <strong>nucleus</strong> holds protons and neutrons (together called nucleons), only about 10^-15 m across, 100,000 times smaller than the atom, yet it has 99.9% of the mass. Tiny house, huge landlord. The protons all have a positive charge, so they hate each other electrically. Something has to keep the peace, and that is the <strong>strong force</strong>, which glues everything together with much greater strength but at very short range. Strong, but nearsighted.

<strong>Isotopes</strong>: same protons, different neutrons. Carbon-12 (6p, 6n) is stable, carbon-14 (6p, 8n) is not. Same family name, one of them is a mess.

<strong>Radioactive decay</strong>: unstable nuclei change by themselves. Three flavors of drama:
• <strong>Alpha</strong>: emits a helium nucleus (2p, 2n). A big heavy throw, but stopped by paper or skin.
• <strong>Beta</strong>: a neutron becomes a proton (or the reverse) and emits an electron (or positron). Stopped by a few mm of aluminium.
• <strong>Gamma</strong>: high-energy photon. The sneaky one. Needs thick lead or concrete.

Decay is random for each nucleus (nobody knows who is next), but predictable for large numbers: <strong>N = N0 x (1/2)^(t / t_half)</strong>.
• Carbon-14: half-life 5,730 years. Archaeologists date bones and wood by measuring remaining C-14 (good to about 50,000 years).
• Iodine-131: 8 days. Uranium-238: 4.5 billion years. Technetium-99m (medical imaging): 6 hours.

<strong>Binding energy</strong>: the energy that holds a nucleus together. It peaks at <strong>iron-56</strong>, the most stable nucleus, the best-bonded fighter in the ring.
• <strong>Fission</strong>: split a heavy nucleus (uranium-235) into medium pieces, releasing energy (about 200 MeV per fission). A messy breakup with a huge payout.
• <strong>Fusion</strong>: join light nuclei (hydrogen into helium), releasing energy. The Sun does it at 15 million K in its core. Fusion reactors (like ITER) try to copy it.

Radiation reality check: background radiation is about 2.4 mSv per year on average. A chest X-ray: about 0.1 mSv. A flight from London to New York: about 0.04 to 0.08 mSv. Dose limits for radiation workers: 20 mSv/year (averaged). So no, your flight is not a nuclear event.

Uses: cancer treatment, smoke detectors, PET and CT imaging, power, dating and sterilizing food and equipment.`,
      memory: 'Nucleus = a cage fight where the strong force holds back electric repulsion. Iron is the best-bonded fighter, so heavier ones can gain by splitting and lighter ones by joining.',
      examTip: 'Half-life does not mean "half gone, then all gone". It keeps halving. After two half-lives a quarter is left. After 10, about 0.1%. The gossip never fully dies.',
      facts: ["Nucleus about 10^-15 m", "Alpha, beta, gamma", "N = N0 (1/2)^(t / t_half)", "C-14 half-life: 5,730 years", "Binding energy peaks at Fe-56", "Fission about 200 MeV"]
    },
    {
      id: 'standard-model', title: 'Particles and the Standard Model', tags: ['modern'],
      chain: ["Matter: quarks and leptons", "Forces: carried by bosons", "Protons = up, up, down", "Higgs gives mass", "Gravity is missing"],
      blurb: 'The periodic table of the very small: one short guest list that builds everything we have ever measured. Everything, except gravity, who did not get an invite.',
      detail: `Okay, so the <strong>Standard Model</strong> is the official guest list of the fundamental particles. Here is who is at the party.

<strong>Matter (fermions)</strong>, the stuff that builds things:
• <strong>Quarks</strong> (6 flavors): up, down, strange, charm, bottom, top. Never found alone, always glued into groups. Total clingy friends.
  • Proton = <strong>up, up, down</strong> (charge +2/3 + 2/3 - 1/3 = +1).
  • Neutron = <strong>up, down, down</strong> (charge 0).
• <strong>Leptons</strong> (6): electron, muon, tau, and a neutrino for each. Neutrinos are the ghosts of the party, they barely interact. About 60 billion solar neutrinos pass through each cm^2 of your body every second. They never even say hi.

Plot twist: ordinary matter needs just three: up quark, down quark, electron. That is the whole cast of your body, your phone, your cat.

<strong>Forces (bosons)</strong>, the messengers who carry the gossip between particles:
• <strong>Photon</strong>: electromagnetism.
• <strong>Gluons</strong>: the strong force.
• <strong>W and Z bosons</strong>: the weak force (radioactive decay).
• <strong>Higgs boson</strong>: tied to the field that gives other particles mass. Discovered at CERN in July 2012, mass about 125 GeV.

Four fundamental forces compared (relative strength, roughly): strong 1, electromagnetic 1/137, weak 10^-6, gravity 10^-39. Gravity is the quiet one at the back. It only looks big because it adds up over whole planets.

Antimatter: every particle has an antiparticle with the same mass and opposite charge. Meet and they annihilate to energy. Evil twins who explode on contact. The universe is almost entirely matter, and why is an open question.

What the Standard Model leaves out (the missing chapters):
• Gravity.
• <strong>Dark matter</strong> (about 27% of the universe's energy budget) and <strong>dark energy</strong> (about 68%). Ordinary matter is only about 5%. We are the minority in our own universe.
• Neutrino masses, and the matter-antimatter imbalance.

Tools for snooping: particle accelerators like the LHC (27 km ring, protons collided at 13.6 TeV) smash particles together and watch what falls out. Basically investigating by car crash.`,
      memory: 'Everything you touch = up quarks, down quarks and electrons. The rest are exotic cousins who only show up in cosmic rays and colliders.',
      examTip: 'Quarks carry fractional charges (+2/3, -1/3), but you never see a free fractional charge. Quarks are confined inside bigger particles. They never go out alone.',
      facts: ["Proton = uud", "Neutron = udd", "6 quarks, 6 leptons", "Higgs found in 2012 at about 125 GeV", "Gravity is not in the Standard Model", "Ordinary matter about 5% of the universe"]
    }
  ]
},
{
  id: 'quantum', icon: '🎲', title: 'Quantum Physics',
  subtitle: 'The universe at small scales: lumpy energy, fuzzy positions and particles that behave like waves.',
  concepts: [
    {
      id: 'quantization-photoelectric', title: 'Quanta and the Photoelectric Effect', tags: ['quantum'],
      chain: ["Light comes in packets", "Photon energy E = h f", "Shine on metal", "Electrons pop out only above a frequency", "Intensity does not matter"],
      blurb: 'Plot twist: Einstein\'s Nobel prize wasn\'t for relativity. It was for showing that light arrives in lumps, and that a dim blue light can do what a bright red one cannot.',
      detail: `Okay, so in 1900 Planck found that hot objects only radiate energy in lumps (called quanta): <strong>E = h f</strong>, <strong>h = 6.626 x 10^-34 J s</strong>. Energy comes in coins, never loose change. In 1905 Einstein took it further: light itself is made of such packets (<strong>photons</strong>).

Photon energy: <strong>E = h f = h c / lambda</strong>. Handy form: <strong>E (eV) = 1240 / lambda (nm)</strong>. (An eV, electron-volt, is just a tiny energy unit that fits atoms.)
• Green light, 550 nm: E = 1240 / 550 = <strong>2.25 eV</strong>.
• Red 700 nm: 1.77 eV. Violet 400 nm: 3.1 eV.
• UV 250 nm: about 5 eV, enough to break chemical bonds (hello, sunburn).
• Radio (100 MHz): 4 x 10^-7 eV. No chemical damage. Loud but harmless.

Now the juicy part, the <strong>photoelectric effect</strong>: shine light on a metal and electrons come out, but only if the photon energy beats the metal's <strong>work function (phi)</strong>, the cover charge to get an electron out the door:
<strong>KE_max = h f - phi</strong>.
• Sodium: phi = 2.3 eV. Green light (2.25 eV) is just under, so no electrons. Blue (2.6 eV) works, electrons leave with 0.3 eV.
• A weak blue lamp frees electrons at once. A powerful red lamp frees none. It is the photon energy, not the brightness, that matters.
• Brighter light = more photons = more electrons, not faster ones.

Classical wave theory predicted the opposite, a long delay and a brightness dependence. The old guard was wrong. Experiments (Millikan 1916) backed Einstein.

Uses: solar panels, digital camera sensors, light meters, night-vision. Your camera counts photons one by one.

Also in the brain-electronics world: photodiodes in pulse oximeters, and some optical fiber links, count photons.`,
      memory: 'Light is a vending machine that only accepts coins of one size. One big coin (a UV photon) can buy something. A thousand tiny coins (red photons) buy nothing.',
      examTip: 'Brightness changes the NUMBER of electrons, color (frequency) changes their ENERGY. The two are independent, and that shocked everyone.',
      facts: ["E = h f", "h = 6.626 x 10^-34 J s", "E(eV) = 1240 / lambda(nm)", "KE_max = h f - phi", "Sodium phi = 2.3 eV", "Einstein 1905, Millikan 1916"]
    },
    {
      id: 'de-broglie-duality', title: 'Wave-Particle Duality', tags: ['quantum'],
      chain: ["Light acts like particles", "Particles act like waves", "lambda = h / p", "Electrons diffract", "Big things have tiny waves"],
      blurb: 'Light is a wave and a particle. So, said de Broglie in 1924, are electrons. Yes, and so are you, but your wave is way too small to notice. Identity crisis for everything.',
      detail: `Okay, so <strong>de Broglie</strong> drops the hot take: every particle has a wavelength: <strong>lambda = h / p = h / (m v)</strong>. (p is momentum, mass times speed.)

• Electron accelerated through 100 V: speed about 5.9 x 10^6 m/s, lambda = <strong>0.123 nm</strong>, about the size of an atom. Perfect for probing crystals.
• A 0.15 kg baseball at 40 m/s: lambda = 6.6e-34 / (0.15 x 40) = <strong>1.1 x 10^-34 m</strong>. Impossibly small, so no wave effects. The baseball is a wave, it just never shows it.
• You walking: about 10^-35 m. Your inner wave is shy.

The receipts: in 1927 Davisson and Germer fired electrons at a nickel crystal and got diffraction patterns, as for X-rays. Since then, interference has been seen with neutrons, atoms and even large molecules (C60 buckyballs, and molecules with over 2,000 atoms).

Now the one everybody whispers about, the <strong>double-slit experiment with single particles</strong>: send electrons through two slits <strong>one at a time</strong>. Each lands as a single dot, but after thousands, the dots build an interference stripe pattern. Each electron seems to interfere with itself, as if it went through both slits. Nosy much? Put a detector at the slits to find out which way, and the stripes vanish. Watch them and they behave.

How to hold it in your head: the quantum object is neither a tiny ball nor a plain wave. It is something else that shows <strong>wave behavior while traveling</strong> (interference) and <strong>particle behavior when detected</strong> (one dot at a time). It is described by a wavefunction, whose squared size gives probabilities.

Why it matters:
• <strong>Electron microscopes</strong> resolve atoms, since electron wavelengths are far below 1 nm.
• Atoms are stable because electrons are waves that must "fit" around the nucleus.
• Semiconductors and all chips depend on wave behavior of electrons in crystals.`,
      memory: 'Small things travel like waves and land like particles. Large things are waves too, but their wavelength is so tiny that you never see it.',
      examTip: 'Big momentum means short wavelength. That is why electron microscopes beat light microscopes: fast electrons have much shorter wavelengths than visible light.',
      facts: ["lambda = h / p", "Electron at 100 V: 0.123 nm", "Baseball: 10^-34 m", "Davisson-Germer 1927", "Single electrons still make stripes", "Detecting the path kills the stripes"]
    },
    {
      id: 'uncertainty-principle', title: 'The Uncertainty Principle', tags: ['quantum'],
      chain: ["Particles are waves", "Narrow wave = unknown wavelength", "Position and momentum trade off", "dx x dp >= h-bar / 2", "A law of nature, not a clumsy tool"],
      blurb: 'You cannot know exactly where a particle is and exactly how fast it is moving at the same time. And no, your instruments are not bad. Nature simply does not keep both secrets on file.',
      detail: `Okay, so Heisenberg (1927) says: <strong>delta x x delta p is at least h-bar / 2</strong>, with <strong>h-bar = h / 2 pi = 1.055 x 10^-34 J s</strong>. (delta x is the fuzziness in position, delta p the fuzziness in momentum.) Squeeze one, the other blows up.

Why? Because particles are waves. A wave localized to a tiny region needs lots of different wavelengths mixed (that is the Fourier time-frequency trade-off from earlier). A pure single wavelength is spread everywhere. You cannot be a tight little blip and a single clean note at the same time.

The numbers, with receipts:
• An electron confined to an atom (delta x = 10^-10 m): delta p is at least 5.3 x 10^-25 kg m/s, so delta v is at least about 580,000 m/s. That motion is why atoms have a size at all: squeezing the electron to the nucleus costs huge kinetic energy. The electron refuses to be cornered.
• A 1 mg dust grain located to 1 micrometer: delta v at least 5 x 10^-26 m/s. Utterly negligible. Big stuff gets away with it.

Also in energy-time: <strong>delta E x delta t is about h-bar / 2</strong>. Short-lived states have fuzzy energies, which explains why unstable particles have a measurable "width".

Common rumors that are wrong:
• It is not "measuring disturbs the system" (though it does). Even a perfect measurement cannot beat the bound.
• It does not say that everything is vague. It sets a precise limit on combos.
• It does not allow "free will" or "consciousness causes collapse" magic.

Practical consequences:
• Zero-point energy: even at absolute zero atoms jiggle. They can never fully chill.
• Quantum tunneling (next).
• Limits on how small a transistor channel can be before electrons stop behaving.
• Helium stays liquid at absolute zero at normal pressure, because the zero-point motion is too big to freeze.`,
      memory: 'Pin the particle down (small delta x) and its momentum goes wild. Let momentum be exact and the particle is smeared all over. Like a guitar string: a short pluck has no pure tone.',
      examTip: 'Uncertainty is built into the wave nature of matter. The math is the same as the time-frequency trade-off. That connection explains most of it.',
      facts: ["dx dp >= h-bar / 2", "h-bar = 1.055 x 10^-34 J s", "Electron in atom: dv about 580,000 m/s", "dE dt is about h-bar/2", "Zero-point energy exists", "Same math as time-frequency"]
    },
    {
      id: 'schrodinger-wavefunction', title: 'The Wavefunction and Energy Levels', tags: ['quantum'],
      chain: ["Particle described by psi", "|psi|^2 = probability", "Confinement quantizes energy", "Only certain levels fit", "Atoms have energy ladders"],
      blurb: 'Okay, so a confined wave can only vibrate in certain patterns, like a guitar string. That one fact is why atoms have colors and why chemistry exists. Yes, really.',
      detail: `In 1926 Schrodinger wrote the wave equation for matter. The <strong>wavefunction psi</strong> contains everything we can know about a particle, and <strong>|psi|^2</strong> is the <strong>probability density</strong> of finding the particle at each place. (Max Born's rule.) It is not where the particle is, it is the betting odds on where you will catch it.

The big consequence: waves that are confined can only exist in patterns that <strong>fit</strong>, like standing waves on a string. Trap a wave and it gets picky. So the energy is <strong>quantized</strong> (only certain values allowed).

<strong>Particle in a box</strong> (width L): <strong>E_n = n^2 h^2 / (8 m L^2)</strong>, n = 1, 2, 3...
• An electron in a 1 nm box: E1 = 0.38 eV, E2 = 1.5 eV, E3 = 3.4 eV. The gaps grow with n^2. Each rung of the ladder is further apart than the last.
• Smaller box means bigger energies (that is how <strong>quantum dots</strong> get tuned to different colors by size).

<strong>Hydrogen atom</strong>: energy levels E_n = <strong>-13.6 eV / n^2</strong>.
• Ground state n = 1: -13.6 eV (ionization energy, the cost to kick the electron out).
• n = 2: -3.4 eV.
• Jump n = 3 to n = 2: emits a photon of 1.89 eV, <strong>656 nm, red</strong> (the H-alpha line). Each element has its own set of lines, a barcode. That is how we know what stars are made of. We read their gossip from light years away.

Atoms stay stable because the lowest level has finite energy, and the electron cannot spiral into the nucleus. No dramatic crash landing.

The Pauli exclusion principle: no two electrons can share the same quantum state. No roommates in the same bed. They stack up in levels, which creates the periodic table and the whole structure of chemistry.

In solids, the levels merge into <strong>bands</strong> separated by a <strong>gap</strong>. Metals have no gap, insulators have large gaps, semiconductors (silicon: 1.12 eV) have small ones. That is the base of electronics.`,
      memory: 'Confined wave = guitar string. Only certain notes fit between the ends, and those are the energy levels.',
      examTip: 'Energy levels come from CONFINEMENT. A free particle can have any energy. Trap it and the allowed values become discrete.',
      facts: ["|psi|^2 = probability density", "Box: E_n = n^2 h^2 / (8 m L^2)", "Hydrogen: -13.6 eV / n^2", "H-alpha: 656 nm", "Pauli exclusion", "Silicon gap 1.12 eV"]
    },
    {
      id: 'superposition-entanglement', title: 'Superposition, Measurement and Entanglement', tags: ['quantum'],
      chain: ["System can be in a blend of states", "Measurement picks one", "Probabilities follow |psi|^2", "Entangled pairs share fate", "Bell tests rule out hidden scripts"],
      blurb: 'Before you look, the particle is in a mix of possibilities. After you look, it picks one. And entanglement ties two particles so tightly that Einstein called it "spooky". The man was shook.',
      detail: `<strong>Superposition</strong>: okay, so a quantum system can be in a combination of states at once. An electron's spin can be a mix of "up" and "down". The math just adds the waves. It has not made up its mind yet.

<strong>Measurement</strong>: when you measure, you get ONE definite result with probability given by the squared amplitudes. Repeat on identical systems and you see the statistics. Whether anything "collapses" is still debated (interpretations: Copenhagen, many-worlds, and others). The predictions are identical, the story differs. Same gossip, different narrators.

Schrodinger's cat (1935) was a thought experiment to show how absurd it would be if this applied to cats. Not an endorsement. He was roasting the idea, not backing it.

<strong>Entanglement</strong>: two particles prepared together can have correlated outcomes. Measure one electron's spin as up, and the other is found down, however far apart. Best friends who always say opposite things.
• Einstein, Podolsky and Rosen (1935) argued there must be "hidden variables" that decide the results in advance. The scripts were written before the show.
• <strong>Bell's theorem</strong> (1964) turned this into a testable inequality. Experiments by Clauser, Freedman, Aspect (1982) and later Zeilinger violated it, ruling out local hidden variables. The 2022 Nobel prize in physics went to Aspect, Clauser and Zeilinger. No pre-written script. Einstein lost this one.

What entanglement does NOT do: send messages faster than light. Each side sees random-looking results, and the correlation only shows when comparing notes by normal means. No secret hotline.

Uses:
• <strong>Quantum key distribution</strong>: secure key exchange where eavesdropping disturbs the system. Snoopers get caught.
• <strong>Quantum computers</strong>: qubits in superposition and entangled, processing many amplitudes at once. Useful for specific problems (factoring, simulating molecules), not a general speed-up.
• Atomic clocks, MRI, and ultra-sensitive sensors (SQUID magnetometers for MEG) rely on quantum states.

Decoherence: real superpositions get destroyed fast by interaction with the environment (heat, air, light). Too many nosy neighbors. That is why quantum computers need extreme cold and isolation, and why we do not see superposed cats.`,
      memory: 'Superposition = a spinning coin before it lands. Measurement = slapping it flat. Entanglement = two coins that always land opposite, with no signal between them.',
      examTip: 'Entanglement does not transmit information. You cannot use it to chat faster than light. Correlation is not communication.',
      facts: ["Superposition = blend of states", "Measurement gives probabilities", "Bell 1964", "Aspect, Clauser, Zeilinger: Nobel 2022", "No faster-than-light messages", "Decoherence destroys superpositions"]
    },
    {
      id: 'tunneling-quantum-tech', title: 'Tunneling and Quantum Technology', tags: ['quantum', 'modern'],
      chain: ["Wave leaks into a barrier", "Can appear on the other side", "Probability falls fast with thickness", "Powers the Sun and flash memory", "Qubits promise new machines"],
      blurb: 'A particle can pop through a wall it does not have the energy to climb. Plot twist: your phone, the Sun and your scanning microscope all depend on this cheat code.',
      detail: `Okay, so a wave does not stop dead at a barrier. It fades inside it, and if the barrier is thin, some wave leaks out the other side. So there is a chance a particle <strong>tunnels</strong> through a barrier that classical physics says it can never cross. The bouncer says no, the particle walks through the wall anyway.

The chance falls <strong>exponentially</strong> with thickness and with barrier height and particle mass. Light electrons through 1 nm barriers: common. A ball through a wall: effectively never. So no, you will not phase through your door.

Where tunneling is the hero:
• <strong>The Sun</strong>: protons in the core do not have enough energy to overcome their repulsion. Tunneling lets fusion happen anyway at 15 million K. Without it, the Sun would not shine. Our whole daylight runs on a loophole.
• <strong>Alpha decay</strong>: the alpha particle tunnels out of the nucleus. Explains the huge range of half-lives.
• <strong>Flash memory (USB sticks, SSDs)</strong>: electrons tunnel through a thin insulator to be stored or erased.
• <strong>Scanning tunneling microscope (STM)</strong>: a sharp tip a nanometer above a surface. The tunneling current changes 10 times for every 0.1 nm of gap, so it maps individual atoms. Invented 1981, Nobel prize 1986.
• <strong>Tunnel diodes</strong> and transistor leakage, which is a big nuisance as chips shrink below about 5 nm. Electrons sneaking through walls where they should not.
• Enzymes in cells sometimes use proton or electron tunneling to speed reactions.

Quantum technology in practice today:
• <strong>Lasers</strong>, LEDs, solar cells, transistors, MRI, atomic clocks (accuracy about 1 second in 10 billion years).
• <strong>Quantum computers</strong>: qubits (superconducting loops, trapped ions). Machines of 50 to 1,000+ noisy qubits exist. Useful for specific tasks; error correction is the big challenge. They are divas, the slightest noise ruins everything.
• <strong>Quantum sensors</strong>: ultra-sensitive magnetic detectors, including the SQUIDs and newer OPMs used to read brain fields.

The tea in one line: almost all modern electronics is applied quantum mechanics.`,
      memory: 'Tunneling = a ghost walking through a thin wall. Very thin wall, plausible. Brick wall, never. The odds crash as the wall gets thicker.',
      examTip: 'Tunneling probability depends exponentially on barrier width. Change the width by a little and the current changes by a lot. That is the trick behind the STM.',
      facts: ["Probability falls exponentially with width", "Sun fusion relies on tunneling", "Flash memory uses tunneling", "STM invented 1981", "Atomic clocks: 1 s in billions of years", "Qubits are noisy today"]
    }
  ]
},
{
  id: 'quickref', icon: '⚡', title: 'Quick Reference',
  subtitle: 'Formulas, constants and unit tricks. Keep this tab open during problems.',
  concepts: [
    {
      id: 'ref-mechanics', title: 'Cheat Sheet: Mechanics', tags: ['ref'],
      chain: ["Kinematics", "Dynamics", "Energy", "Momentum", "Rotation"],
      blurb: 'Okay, so this is the entire mechanics group chat in one screenshot. Every formula from the course, all in one place, no scrolling through five chapters.',
      detail: `<strong>Kinematics (constant a)</strong>, the "where is it and how fast" gossip
• v = v0 + a t (speed now = speed before + acceleration times time)
• x = x0 + v0 t + (1/2) a t^2
• v^2 = v0^2 + 2 a dx (the sneaky one that skips time entirely)
• Free fall: g = 9.81 m/s^2. Everything falls at the same rate, drop a feather and a bowling ball in a vacuum and they hit together. Projectile range R = v^2 sin(2 theta) / g.

<strong>Dynamics</strong>, aka who is pushing who
• F_net = m a. Weight W = m g. Friction f = mu N. Friction is the clingy ex that always opposes your motion.
• Gravity: F = G m1 m2 / r^2. Orbit speed v = sqrt(G M / r). Escape speed sqrt(2 G M / R) (Earth 11.2 km/s). That is the speed you need to ghost Earth for good.

<strong>Energy</strong>, the currency everyone is fighting over
• W = F d cos(theta). KE = (1/2) m v^2. PE = m g h. Spring: (1/2) k x^2.
• Power P = W / t = F v. Efficiency = useful out / total in. Basically, how much of your paycheck survives rent.
• Speed from height: v = sqrt(2 g h).

<strong>Momentum</strong>, the "I will not stop" quantity
• p = m v. Impulse J = F t = dp. Conserved without external forces. Nobody outside is meddling, so the books balance.
• Perfectly inelastic: v = (m1 v1 + m2 v2) / (m1 + m2). They collide, they stick, they leave as a couple.
• Rocket: dv = v_e ln(m0 / mf).

<strong>Rotation</strong>, the spinning drama
• omega = 2 pi f. v = omega r. a_c = v^2 / r = omega^2 r.
• Torque tau = r F sin(theta) = I alpha. L = I omega (conserved). P = tau omega.
• I (how stubborn something is about spinning): point m r^2, disk (1/2) m r^2, sphere (2/5) m r^2, hoop m r^2.

<strong>Reminders</strong>, the tea you will forget at 2 a.m.
• Stopping distance goes with v^2. KE goes with v^2. Double your speed, quadruple the damage. Plot twist: this is why highways are scary.
• Convert to SI first. km/h / 3.6 = m/s.`,
      memory: 'If you only remember one: F = m a. It is the main character. Everything else is that plus bookkeeping and a few side characters.',
      examTip: 'Okay, so the move is: write down knowns and unknowns, pick the formula that has exactly one unknown (the one that is the mystery guest), then do a units check. Units never lie, they are the snitch of physics.',
      facts: ["F = m a", "KE = (1/2) m v^2", "p = m v", "tau = I alpha", "v = sqrt(2 g h)", "km/h / 3.6 = m/s"]
    },
    {
      id: 'ref-waves-em-light', title: 'Cheat Sheet: Waves, E&M and Light', tags: ['ref'],
      chain: ["Waves", "Sound", "Electricity", "Magnetism", "Optics"],
      blurb: 'The wave, circuit, field and light gossip, all on one page. These four are secretly one big family, and this page is the family tree.',
      detail: `<strong>Waves</strong>, the messengers that carry energy without moving the furniture
• v = f lambda. T = 1 / f. Energy goes as amplitude squared. Double the height, quadruple the juice.
• String: f_n = n v / (2 L). Beats: |f1 - f2|. Two slightly off notes arguing, and the wobble you hear is the fight.
• Doppler (source approaching): f' = f v / (v - v_s). That ambulance siren going eeee-oooo.
• Time-frequency: df about 1 / dt. Squeeze it in time and it spreads in frequency. Nature has a trade-off for everything.

<strong>Sound</strong>
• Air 343 m/s at 20 C. dB = 10 log10(I / 10^-12). +10 dB = 10x intensity. Yes, a "slightly louder" sound is ten times the power. Your ears are dramatic.

<strong>Electricity</strong>, charges being nosy about each other
• Coulomb F = k q1 q2 / r^2 (k = 8.99 x 10^9). E = F / q. V = E d.
• V = I R. P = I V = I^2 R. R = rho L / A. The resistor is the bouncer, it slows the crowd and turns the rest into heat.
• Series: R = sum. Parallel: 1/R = sum of 1/R. Parallel gives the current extra doors, so total resistance drops.
• C = Q / V. U = (1/2) C V^2. tau = R C. fc = 1 / (2 pi R C).

<strong>Magnetism and induction</strong>, electricity's mysterious twin
• F = q v B sin(theta). F = B I L. r = m v / (q B).
• EMF = -N d(Phi) / dt. Change the magnetic flux and a voltage shows up uninvited. Transformer V2 / V1 = N2 / N1.
• c = 1 / sqrt(mu0 eps0) = 3 x 10^8 m/s. Plot twist: light's speed falls out of two electric and magnetic constants. Electricity and magnetism literally cooked up light.

<strong>Light</strong>, the fastest gossip in the universe
• n = c / v. Snell: n1 sin t1 = n2 sin t2. Critical angle arcsin(n2 / n1).
• Lens: 1/f = 1/do + 1/di. m = -di / do.
• Double slit: d sin(theta) = m lambda. Fringe spacing lambda L / d.
• E (eV) = 1240 / lambda (nm).
• Visible 380 to 750 nm. Frequency 4 to 7.5 x 10^14 Hz. A tiny sliver of the whole spectrum, your eyes are missing most of the party.

<strong>Handy</strong>
• EM wave: lambda = c / f. Antenna about lambda / 4.
• 20 log10 for amplitudes, 10 log10 for powers.`,
      memory: 'Waves: v = f lambda. Circuits: V = I R. Light: n1 sin t1 = n2 sin t2. Three one-liners cover half the course, so basically the holy trinity of gossip.',
      examTip: 'In optics, measure angles from the normal (the imaginary line sticking straight out of the surface), never from the surface itself. In circuits, label the current direction before writing equations, or the signs will betray you.',
      facts: ["v = f lambda", "V = I R", "tau = R C", "Snell: n1 sin t1 = n2 sin t2", "1/f = 1/do + 1/di", "E(eV) = 1240/lambda(nm)"]
    },
    {
      id: 'ref-thermo-modern-quantum', title: 'Cheat Sheet: Thermo, Modern and Quantum', tags: ['ref'],
      chain: ["Heat", "Gases", "Entropy", "Relativity", "Quantum"],
      blurb: 'The last third of the course, in formulas. This is where physics stops being polite and gets weird, so here is the juicy cheat sheet.',
      detail: `<strong>Thermodynamics</strong>, the study of who is hot and who is not
• K = C + 273.15. Q = m c dT. Water c = 4186 J/kg K. Water is a heat hoarder, it takes a ton of energy to warm up.
• Latent heat Q = m L (melt 334 kJ/kg, boil 2260 kJ/kg). Changing state costs extra, like a surcharge for drama.
• Conduction P = k A dT / L. Radiation P = sigma A T^4 (sigma = 5.67 x 10^-8). That T^4 means hot things shout, very loudly.
• Wien: lambda_max = 2.9 x 10^-3 / T.
• PV = nRT (R = 8.314). First law dU = Q - W. Carnot efficiency 1 - Tc / Th. Even a perfect engine cannot escape the tax collector.
• S = k_B ln W. Entropy is just counting how many ways the mess can happen.

<strong>Relativity</strong>, where nothing beats c and time gets petty
• gamma = 1 / sqrt(1 - v^2 / c^2). Time dilation t = gamma t0. Length L = L0 / gamma. Go fast and your clock slows and you get squished.
• E = m c^2. E^2 = (p c)^2 + (m c^2)^2.
• Schwarzschild radius r_s = 2 G M / c^2. The point of no return, the black hole's "do not enter" sign.

<strong>Nuclear</strong>, the atom's explosive secrets
• N = N0 (1/2)^(t / t_half). Fission about 200 MeV. Binding energy peaks at Fe-56. Iron is the most content atom in town, everyone else is trying to get closer to it.

<strong>Quantum</strong>, the "it depends who is watching" chapter
• E = h f. KE_max = h f - phi. lambda = h / p.
• dx dp >= h-bar / 2. You cannot pin down position and momentum together, the universe keeps some secrets. Box: E_n = n^2 h^2 / (8 m L^2). Hydrogen: -13.6 eV / n^2.
• 1 eV = 1.602 x 10^-19 J.

<strong>Shannon (signals and BCI)</strong>, how much gossip fits down the wire
• C = B log2(1 + SNR). Bandwidth and signal-to-noise ratio decide the maximum chatter.`,
      memory: 'Heat flows hot to cold, like gossip flows to whoever is bored. Nothing beats c. Energy comes in lumps of h f. Three sentences, three chapters.',
      examTip: 'Okay, so: temperature in kelvin for gases and radiation, always, no exceptions, or the numbers go nuts. Relativity effects only matter when v is a decent fraction of c, so do not drag Einstein into your car commute.',
      facts: ["PV = nRT", "gamma = 1/sqrt(1 - v^2/c^2)", "E = m c^2", "E = h f", "dx dp >= h-bar/2", "Carnot: 1 - Tc/Th"]
    },
    {
      id: 'ref-constants', title: 'Cheat Sheet: Constants and Numbers', tags: ['ref'],
      chain: ["Fundamental", "Earth and Sun", "Particles", "Electromagnetic", "Handy"],
      blurb: 'The numbers you will keep looking up, like that one contact you always have to scroll for. Rounded for learning.',
      detail: `<strong>Fundamental</strong>, the universe's settings menu
• c = 2.998 x 10^8 m/s
• G = 6.674 x 10^-11 N m^2/kg^2 (gravity is weirdly weak, that tiny number is why you can lift a pencil against a whole planet)
• h = 6.626 x 10^-34 J s. h-bar = 1.055 x 10^-34 J s
• k_B = 1.381 x 10^-23 J/K. N_A = 6.022 x 10^23 /mol. R = 8.314 J/mol K
• sigma = 5.67 x 10^-8 W/m^2 K^4

<strong>Electromagnetic</strong>
• e = 1.602 x 10^-19 C
• k = 8.99 x 10^9 N m^2/C^2. epsilon0 = 8.854 x 10^-12 F/m
• mu0 = 1.257 x 10^-6 T m/A

<strong>Particles</strong>, the tiny celebrities
• Electron mass 9.109 x 10^-31 kg (0.511 MeV). Proton mass 1.673 x 10^-27 kg (938 MeV). The proton is about 1,836 times heavier. The electron is the lightweight drama queen.
• 1 eV = 1.602 x 10^-19 J. 1 u = 1.661 x 10^-27 kg.

<strong>Earth, Sun, space</strong>, the neighborhood
• g = 9.81 m/s^2. Earth radius 6.37 x 10^6 m. Earth mass 5.97 x 10^24 kg.
• Moon mass 7.35 x 10^22 kg. Sun mass 1.99 x 10^30 kg.
• Earth to Sun 1.496 x 10^11 m. Earth to Moon 3.84 x 10^8 m.
• 1 light-year 9.46 x 10^15 m.
• Escape speed (Earth) 11.2 km/s. Orbital speed (low orbit) 7.9 km/s.

<strong>Everyday</strong>, the stuff you can actually feel
• Sound in air 343 m/s. 1 atm = 101,325 Pa. Water density 1,000 kg/m^3.
• Water c = 4186 J/kg K. Latent heat of vaporization 2.26 MJ/kg.
• Brain power about 20 W. Resting body about 80 to 100 W. Your brain runs on a dim light bulb and still overthinks everything.
• Mains: 50 or 60 Hz.
• Scalp EEG: 10 to 100 microvolts. Whispers, basically. Brain gossip is quiet.

<strong>Prefix reminder</strong>, the zeros police
• p 10^-12, n 10^-9, u 10^-6, m 10^-3, k 10^3, M 10^6, G 10^9, T 10^12.`,
      memory: 'You do not memorize all of these. You memorize where this tab is. Think of it as the group chat pin.',
      examTip: 'If your final answer is off by exactly a power of ten, a prefix snitched on you, check it. If it is off by a factor close to 2 pi, check radians versus hertz, that is the classic mix-up.',
      facts: ["c = 2.998 x 10^8", "G = 6.674 x 10^-11", "h = 6.626 x 10^-34", "e = 1.602 x 10^-19", "k_B = 1.381 x 10^-23", "g = 9.81"]
    }
  ]
}
];

const ALL_CONCEPTS = SECTIONS.flatMap(s => s.concepts);

