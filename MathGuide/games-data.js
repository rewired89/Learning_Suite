/* Games for MathGuide. Add a game here and it shows up on games.html. */
const GAMES = [
  {
    id: 'plot-twist',
    title: 'PLOT TWIST',
    tag: 'Math lab adventure',
    icon: 'π',
    blurb: 'Learn the basics of math by playing. You are the new intern at a math lab, from pizza fractions to cracking a secret code. Eleven short missions, narrated by a talkative pi. Every mistake gets explained.',
    href: 'games/plot-twist/index.html',
    saveKey: 'plot-twist-save-v1',
    controls: 'Mouse only. Press H any time for "what do I do now?". Esc closes pop-ups. A Words button explains the jargon.',
    missions: [
      { id: 'order', no: 1, title: 'Do it in the right order', goal: 'Order of operations (PEMDAS).', concepts: ['order-of-operations', 'number-types', 'fractions-percent'] },
      { id: 'pizza', no: 2, title: 'Slice the pizza', goal: 'Fractions, decimals, percentages and equivalent fractions.', concepts: ['fractions-percent', 'ratios-variation', 'number-types'] },
      { id: 'balance', no: 3, title: 'Solve for x', goal: 'Equations as a balanced scale.', concepts: ['solving-equations', 'number-types', 'order-of-operations'] },
      { id: 'line', no: 4, title: 'Draw a line', goal: 'Slope, intercept and y = m x + b.', concepts: ['linear-functions', 'what-is-function', 'transformations-inverse'] },
      { id: 'parab', no: 5, title: 'Throw a curve', goal: 'Parabolas, roots and the vertex.', concepts: ['parabolas', 'quadratics-factoring', 'roots-and-factors'] },
      { id: 'growth', no: 6, title: 'The doubling trap', goal: 'Exponential vs steady growth.', concepts: ['growth-decay', 'exponent-rules', 'logarithms'] },
      { id: 'logs', no: 7, title: 'Count the zeros', goal: 'Powers of ten, logarithms and pH.', concepts: ['logarithms', 'log-scales', 'exponent-rules'] },
      { id: 'dice', no: 8, title: 'Roll the dice', goal: 'Probability and the law of large numbers.', concepts: ['probability-basics', 'counting-permutations', 'expected-binomial'] },
      { id: 'stats', no: 9, title: 'The CEO walks in', goal: 'Mean, median and outliers.', concepts: ['center-spread', 'normal-distribution', 'sampling-confidence'] },
      { id: 'trig', no: 10, title: 'Spin the circle', goal: 'Sine, cosine and radians on the unit circle.', concepts: ['unit-circle-radians', 'sine-waves-trig', 'right-triangle-trig'] },
      { id: 'cipher', no: 11, title: 'Crack the clock cipher', goal: 'Modular arithmetic and a Caesar cipher.', concepts: ['modular-arithmetic', 'rsa-toy', 'entropy-passwords-birthday'] },
    ],
  },
]
